/* Crônicas de Vaelmor — combate por turnos (SRD 5.1, abstraído em duas linhas: frente e retaguarda). */
'use strict';

SRD.cond.exausto = { n: 'Exausto', d: 'Desvantagem em testes de atributo até o descanso longo (efeito do Frenesi).' };
SRD.cond.invisivel_maior = { n: 'Invisibilidade Maior', d: 'Invisível mesmo atacando ou conjurando.', bom: 1 };
const INCAP = ['atordoado', 'paralisado', 'adormecido', 'incapacitado', 'banido', 'expulso'];
const FISICO = ['cort', 'perf', 'cont'];

const CB = {
  st: null, // estado do combate (também em G.combate)
  /* ganchos que os módulos envolvem (cada um chama a versão anterior) */
  esperaComando: () => false,
  vantSv: () => false,

  /* ---------- Entidades ---------- */
  eHeroi: e => !!(e && e.classe),
  nome: e => (CB.eHeroi(e) ? e.nome : e.n),
  conds: e => (e.conds = e.conds || []),
  tem: (e, id) => CB.conds(e).some(c => c.id === id),
  tira(e, id) { e.conds = CB.conds(e).filter(c => c.id !== id); },
  vivo: e => (CB.eHeroi(e) ? !e.morto && !e.caiuMorto : e.pv > 0),
  depe: e => CB.vivo(e) && (CB.eHeroi(e) ? e.pv > 0 : true),
  incap: e => !CB.depe(e) || CB.conds(e).some(c => INCAP.includes(c.id)),
  lado: e => (CB.eHeroi(e) || e.lado === 'alia' ? 'grupo' : 'inim'),
  pvMax: e => (CB.eHeroi(e) ? H.pvMax(e) : e.pvMax),
  heroisCB: () => CB.st.herois.map(H.porId).filter(Boolean),
  grupoCB: () => [...CB.heroisCB(), ...CB.st.npc],
  inimCB: () => CB.st.inim,
  inimAtivos: () => CB.st.inim.filter(m => m.pv > 0 && !CB.tem(m, 'expulso') && !CB.tem(m, 'banido')),
  inimVivos: () => CB.st.inim.filter(m => m.pv > 0),
  aliadosDe: e => (CB.lado(e) === 'grupo' ? CB.grupoCB() : CB.inimCB()).filter(x => x !== e && CB.depe(x)),
  inimigosDe: e => (CB.lado(e) === 'grupo' ? CB.inimCB() : CB.grupoCB()).filter(x => CB.depe(x) && !CB.tem(x, 'banido')),
  porRef(ref) { return ref.k === 'h' ? H.porId(ref.id) : [...CB.st.inim, ...CB.st.npc].find(m => m.uid === ref.uid); },
  atual() { const r = CB.st.ordem[CB.st.idx]; return r ? CB.porRef(r) : null; },
  log(t, k = 'n') { CB.st.log.push({ t, k, r: CB.st.rodada }); if (CB.st.log.length > 400) CB.st.log.shift(); },

  addCond(e, id, dur, sv, cd, extra = {}) {
    if (!SRD.cond[id]) return false;
    if (CB.eHeroi(e)) {
      if (H.imuCond(e).has(id)) { CB.log(`${e.nome} é imune a ${SRD.cond[id].n.toLowerCase()}.`); return false; }
      if (id === 'amedrontado' && CB.st && CB.paladinoAura(e, 10)) { CB.log(`A Aura de Coragem protege ${e.nome}.`); return false; }
      if (id === 'dominado' && CB.st && CB.paladinoAura(e, 7)) { CB.log(`A Aura de Devoção protege ${e.nome}.`); return false; }
      if (id === 'adormecido' && SRD.racas[e.raca].vantCond && e.raca !== 'halfling') return false;
    } else if ((e.cimu || []).includes(id)) { CB.log(`${e.n} não é afetado.`); return false; }
    const c = CB.conds(e).find(x => x.id === id);
    if (c) { c.dur = Math.max(c.dur || 0, dur || 1); return true; }
    CB.conds(e).push(Object.assign({ id, dur: dur || 1, sv, cd, cb: 1 }, extra));
    return true;
  },

  /* ---------- Montagem ---------- */
  /* def: { inim: [['id', qtd]], titulo, fuga, semEscala, aliados: [], origem: {...} } */
  iniciar(def) {
    const herois = H.ativos();
    const n = herois.length + 0.5 * (G.aliados.length + (def.aliados || []).length);
    const fatorQtd = U.clamp(n / 4, 0.25, 1.5);
    const nivel = herois.length ? herois.reduce((s, h) => s + h.nivel, 0) / herois.length : 1;
    const st = CB.st = G.combate = {
      titulo: def.titulo || 'Combate', rodada: 1, idx: 0, ordem: [], inim: [], npc: [], log: [], fim: null,
      fuga: def.fuga !== false, origem: def.origem || { tipo: 'mapa' }, herois: herois.map(h => h.id),
      turno: null, xp: 0, ouro: 0, conc: {}, marcas: {}, armasEsp: {}, dots: [], auras: [], tamanho: n
    };
    let k = 0;
    const criar = (id, lado, escala) => {
      const b = BEST[id];
      const m = JSON.parse(JSON.stringify(b));
      Object.assign(m, { uid: 'm' + (k++), id, lado, pvMax: b.pv, pv: b.pv, conds: [], rec: {}, fasesFeitas: [], dmgB: 0, caB: 0, atkB: 0, cdB: 0, svB: 0, dmgF: 1, fogo: false });
      for (const a of m.ac) if (a.rec) m.rec[a.n] = true;
      if (escala) CB.escalar(m, herois.length, nivel, def.semEscala);
      if (G.dificuldade === 'narrativa' && lado === 'inim') { m.dmgF *= 0.7; m.pvMax = m.pv = Math.max(1, Math.round(m.pv * 0.85)); }
      if (G.dificuldade === 'implacavel' && lado === 'inim') { m.dmgF *= 1.15; m.pvMax = m.pv = Math.round(m.pv * 1.1); }
      m.lendRest = m.lend || 0;
      m.resistLend = m.chefe ? (m.lend || 1) : 0;
      return m;
    };
    for (const [id, qtd] of def.inim) {
      const b = BEST[id];
      const q = b.chefe || def.semEscala || def.orcado ? qtd : Math.max(1, Math.round(qtd * fatorQtd));
      for (let i = 0; i < q; i++) st.inim.push(criar(id, 'inim', true));
    }
    const nomes = {};
    st.inim.forEach(m => { nomes[m.n] = (nomes[m.n] || 0) + 1; });
    const cont = {};
    st.inim.forEach(m => { if (nomes[m.n] > 1) { cont[m.n] = (cont[m.n] || 0) + 1; m.n = `${m.n} ${String.fromCharCode(64 + cont[m.n])}`; } });
    for (const a of [...new Set([...G.aliados, ...(def.aliados || [])])]) if (BEST[a]) st.npc.push(criar(a, 'alia', false));
    /* posição inicial: quem usa arma à distância ou conjura começa atrás */
    for (const h of herois) {
      h.conds = (h.conds || []).filter(c => !c.cb);
      if (h.pos === undefined) h.pos = CB.preferePosicao(h);
      h.caiuMorto = false;
    }
    /* iniciativa */
    const ini = [];
    for (const h of herois) {
      const vant = h.classe === 'barbaro' && h.nivel >= 7;
      let v = vant ? Math.max(U.d20(), U.d20()) : U.d20();
      ini.push({ ref: { k: 'h', id: h.id }, v: v + H.mod(h, 'des') + 0.2, nome: h.nome });
    }
    for (const m of [...st.inim, ...st.npc]) {
      ini.push({ ref: { k: 'm', uid: m.uid }, v: U.d20() + m.m[1], nome: m.n });
      if (m.turnos === 2 && st.tamanho >= 4) ini.push({ ref: { k: 'm', uid: m.uid, extra: 1 }, v: U.d20() + m.m[1] - 5, nome: m.n });
    }
    ini.sort((a, b) => b.v - a.v);
    st.ordem = ini.map(i => i.ref);
    st.iniciativa = ini.map(i => ({ nome: i.nome, v: Math.floor(i.v) }));
    CB.log(`${st.titulo}. Iniciativa: ${ini.map(i => `${i.nome} ${Math.floor(i.v)}`).join(', ')}.`, 'sis');
    if (def.surpresa === 'inimigo') CB.log('Os inimigos pegaram vocês de surpresa!', 'mau');
    CB.iniciarTurno();
    return st;
  },
  preferePosicao(h) {
    const a = h.eq && h.eq.arma && SRD.itens[h.eq.arma];
    const base = a && (a.base ? SRD.itens[a.base] : a);
    if (['mago', 'feiticeiro', 'bruxo'].includes(h.classe)) return 'tras';
    if (base && base.p.includes('distancia')) return 'tras';
    return 'frente';
  },
  /* escala de chefes e de grupos pequenos */
  escalar(m, nHerois, nivel, semEscala) {
    const n = Math.max(1, Math.min(6, nHerois));
    if (m.chefe) {
      const hpF = [0.38, 0.58, 0.78, 0.95, 1.1, 1.25][n - 1];
      const dmgF = [0.55, 0.74, 0.88, 1, 1, 1.05][n - 1];
      m.dmgF = dmgF;
      if (n <= 2) m.lend = Math.floor((m.lend || 0) / 2);
      else if (n === 3) m.lend = Math.max(0, (m.lend || 0) - 1);
      let f = 1, d = 0;
      if (!semEscala && !m.semEscala) {
        const ref = U.clamp(Math.round(U.ndNum(m.nd) * 0.85), 1, 14);
        d = nivel - ref;
        f = U.clamp(1 + 0.1 * d, 0.55, 1.6);
      }
      m.pvMax = m.pv = Math.max(10, Math.round(m.pv * hpF * f));
      m.dmgF *= f;
      const ajuste = U.clamp(Math.round(d / 2), -3, 4);
      m.atkB = ajuste; m.cdB = ajuste; m.svB = ajuste; m.caB = U.clamp(Math.round(d / 3), -2, 3);
      m.xpF = Math.min(1, hpF * f);
    } else if (n === 1) {
      m.dmgF = 0.85; m.pvMax = m.pv = Math.max(1, Math.round(m.pv * 0.85));
    } else if (n === 2) {
      m.dmgF = 0.93;
    }
  },

  /* ---------- Turnos ---------- */
  iniciarTurno() {
    const st = CB.st;
    if (CB.verificarFim()) return;
    const ref = st.ordem[st.idx];
    const e = CB.porRef(ref);
    if (!e || !CB.vivo(e) || (!CB.eHeroi(e) && e.pv <= 0)) return CB.proximo();
    if (ref.extra && st.tamanho < 4) return CB.proximo();
    st.turno = { ref, acao: true, bonus: true, mov: true, ataques: 0, ataqueFeito: false, furtivo: false, colosso: false, golpeDivino: false, bonusMagia: false, acaoMagia: false, surto: false, descuidado: false, rajada: false, armas2: false };
    /* início do turno: auras, dots, condições */
    if (!CB.eHeroi(e)) {
      if (e.lend) e.lendRest = e.lend;
      if (e.regen && e.pv > 0) { if (!e.fogo) { const v = Math.min(e.regen, e.pvMax - e.pv); if (v > 0) { e.pv += v; CB.log(`${e.n} regenera ${v} PV.`); } } e.fogo = false; }
    }
    CB.inicioDeTurnoEfeitos(e);
    if (CB.verificarFim()) return;
    if (!CB.vivo(e)) return CB.proximo();
    /* concentrações do conjurador: dots */
    if (CB.eHeroi(e)) CB.dotsDoConjurador(e);
    if (CB.verificarFim()) return;
    /* herói a 0 PV: salvaguarda contra a morte */
    if (CB.eHeroi(e) && e.pv <= 0) {
      if (!e.estabilizado) CB.salvaguardaMorte(e);
      return CB.proximo();
    }
    if (CB.incap(e)) {
      CB.log(`${CB.nome(e)} não consegue agir (${CB.conds(e).filter(c => INCAP.includes(c.id)).map(c => SRD.cond[c.id].n.toLowerCase()).join(', ')}).`);
      CB.fimDeTurnoEfeitos(e);
      return CB.proximo();
    }
    if (CB.eHeroi(e) && CB.tem(e, 'dominado')) {
      CB.acaoDominado(e);
      CB.fimDeTurnoEfeitos(e);
      return CB.proximo();
    }
    if (CB.tem(e, 'caido')) { CB.tira(e, 'caido'); CB.log(`${CB.nome(e)} se levanta.`); }
    /* gancho: um aliado comandado pelo jogador (a sombra da necromante, js/necromante.js) espera a interface */
    if (!CB.eHeroi(e) && CB.esperaComando(e)) return;
    if (!CB.eHeroi(e)) {
      CB.turnoIA(e);
      if (CB.st.fim) return;
      CB.fimDeTurnoEfeitos(e);
      return CB.proximo();
    }
    /* herói: espera a interface */
    st.turno.ataques = 0;
    CB.st.aguardando = e.id;
  },
  proximo() {
    const st = CB.st;
    if (st.fim) return;
    st.aguardando = null;
    st.idx++;
    if (st.idx >= st.ordem.length) {
      st.idx = 0; st.rodada++;
      CB.log(`— Rodada ${st.rodada} —`, 'sis');
    }
    CB.iniciarTurno();
  },
  fimTurnoHeroi() {
    const h = CB.atual();
    if (h && CB.eHeroi(h)) CB.fimDeTurnoEfeitos(h);
    CB.acoesLendarias();
    if (CB.verificarFim()) return;
    CB.proximo();
  },
  inicioDeTurnoEfeitos(e) {
    /* condições que acabam no início do turno do portador */
    for (const c of [...CB.conds(e)]) {
      if (!c.cb) continue;
      if (['escudo', 'esquivando', 'descuidado'].includes(c.id)) { CB.tira(e, c.id); continue; }
    }
    if (CB.tem(e, 'queimando')) { CB.log(`${CB.nome(e)} queima.`, 'mau'); CB.dano(e, U.rolar('1d6').total, 'fogo', {}); }
    if (CB.tem(e, 'afogando')) { CB.log(`${CB.nome(e)} se afoga.`, 'mau'); CB.dano(e, U.rolar('2d6').total, 'cont', {}); }
    /* auras dos chefes inimigos atingem heróis no início do turno deles */
    if (CB.lado(e) === 'grupo' && CB.depe(e)) {
      for (const m of CB.inimVivos()) {
        if (!m.aura || CB.incap(m)) continue;
        const a = m.aura;
        if (a.d) { const v = Math.round(U.rolar(a.d).total * m.dmgF); CB.log(`${a.n}: ${CB.nome(e)} sofre ${v}.`, 'mau'); CB.dano(e, v, a.t, { fonte: m }); }
        if (a.sv) {
          const r = CB.salvaguarda(e, a.sv, a.cd + (m.cdB || 0), { magia: 1, fonte: m });
          if (!r.ok && a.c) CB.addCond(e, a.c[0], a.c[1] || 1);
        }
      }
    }
    /* espíritos guardiões e auras do grupo atingem inimigos no início do turno deles */
    if (CB.lado(e) === 'inim' && e.pv > 0) {
      for (const au of CB.st.auras) {
        const c = H.porId(au.dono);
        if (!c || !CB.depe(c)) continue;
        const r = CB.salvaguarda(e, au.sv, au.cd, { magia: 1 });
        let v = U.rolar(au.d).total;
        if (r.ok) v = au.meia ? Math.floor(v / 2) : 0;
        if (v) { CB.log(`${au.n} atinge ${e.n}: ${v}.`); CB.dano(e, v, au.t, { fonte: c, magia: 1 }); }
      }
    }
    /* ressurgir de fases para chefes */
  },
  fimDeTurnoEfeitos(e) {
    for (const c of [...CB.conds(e)]) {
      if (!c.cb) continue;
      if (c.sv && c.cd && CB.vivo(e)) {
        const r = CB.salvaguarda(e, c.sv, c.cd, { semIndomavel: 1 });
        if (r.ok) { CB.tira(e, c.id); CB.log(`${CB.nome(e)} se livra de ${SRD.cond[c.id].n.toLowerCase()}.`, 'bom'); continue; }
      }
      if (['escudo', 'esquivando', 'descuidado'].includes(c.id)) continue;
      c.dur--;
      if (c.dur <= 0) {
        CB.tira(e, c.id);
        if (c.id === 'furia') CB.log(`A fúria de ${CB.nome(e)} passa.`);
        if (c.id === 'banido') CB.log(`${CB.nome(e)} volta do banimento.`);
      }
    }
  },

  /* ---------- Morte ---------- */
  salvaguardaMorte(h) {
    const vant = (h.dons || []).includes('paz_tumulo');
    const d = vant ? Math.max(U.d20(), U.d20()) : U.d20();
    if (d === 20) { h.pv = 1; h.morte = { s: 0, f: 0 }; CB.log(`${h.nome} tira 20 e volta com 1 PV!`, 'bom'); return; }
    if (d === 1) h.morte.f += 2; else if (d >= 10) h.morte.s++; else h.morte.f++;
    CB.log(`${h.nome} luta contra a morte: ${d} (${h.morte.s} sucesso${h.morte.s !== 1 ? 's' : ''}, ${h.morte.f} falha${h.morte.f !== 1 ? 's' : ''}).`, d >= 10 ? 'n' : 'mau');
    if (h.morte.s >= 3) { h.estabilizado = true; CB.log(`${h.nome} está estável, inconsciente.`); }
    if (h.morte.f >= 3) CB.morreu(h);
  },
  morreu(h) {
    h.caiuMorto = true; h.pv = 0;
    CB.log(`${h.nome} morreu.`, 'morte');
  },

  /* ---------- Dano e cura ---------- */
  dano(alvo, valor, tipo, op = {}) {
    if (!alvo || valor <= 0) return 0;
    const heroi = CB.eHeroi(alvo);
    let v = Math.max(0, Math.round(valor));
    const fisico = FISICO.includes(tipo);
    if (heroi) {
      if (H.imunidades(alvo).has(tipo)) { CB.log(`${alvo.nome} é imune.`); return 0; }
      let res = H.resistencias(alvo).has(tipo);
      if (fisico && (CB.tem(alvo, 'furia') || CB.tem(alvo, 'pele_pedra'))) res = true;
      if (res) v = Math.floor(v / 2);
      if (alvo.forma) {
        const f = alvo.forma;
        const absorvido = Math.min(f.pv, v);
        f.pv -= absorvido; v -= absorvido;
        if (f.pv <= 0) { CB.log(`${alvo.nome} volta à forma normal.`); alvo.forma = null; }
        if (v <= 0) return absorvido;
      }
      if (alvo.pvTemp > 0) { const t = Math.min(alvo.pvTemp, v); alvo.pvTemp -= t; v -= t; }
      if (alvo.pv <= 0) {
        if (v > 0) { alvo.morte.f += op.crit ? 2 : 1; alvo.estabilizado = false; CB.log(`${alvo.nome} é ferido caído (${alvo.morte.f} falhas).`, 'mau'); if (alvo.morte.f >= 3) CB.morreu(alvo); }
        return v;
      }
      const antes = alvo.pv;
      alvo.pv -= v;
      if (CB.st.conc[alvo.id] && v > 0) CB.testeConcentracao(alvo, v);
      if (CB.tem(alvo, 'adormecido')) CB.tira(alvo, 'adormecido');
      if (alvo.pv <= 0) {
        const excesso = -alvo.pv;
        alvo.pv = 0;
        if (CB.tem(alvo, 'protecao_morte')) { CB.tira(alvo, 'protecao_morte'); alvo.pv = 1; CB.log(`A Proteção contra a Morte segura ${alvo.nome} com 1 PV.`, 'bom'); return v; }
        if (alvo.rec.implacavel) { alvo.rec.implacavel = 0; alvo.pv = 1; CB.log(`${alvo.nome} se recusa a cair (Resistência Implacável).`, 'bom'); return v; }
        if (alvo.rec.teimosia) { alvo.rec.teimosia = 0; alvo.pv = 1; CB.log(`${alvo.nome} já voltou uma vez. Volta de novo, com 1 PV.`, 'bom'); return v; }
        if (excesso >= H.pvMax(alvo) && G.dificuldade !== 'narrativa') { CB.log(`O golpe é brutal demais. ${alvo.nome} morre na hora.`, 'morte'); CB.morreu(alvo); return v; }
        alvo.morte = { s: 0, f: 0 }; alvo.estabilizado = false;
        CB.log(`${alvo.nome} cai inconsciente.`, 'mau');
        if (CB.st.conc[alvo.id]) CB.encerrarConcentracao(alvo);
        CB.tira(alvo, 'furia');
        alvo.forma = null;
      }
      void antes;
      return v;
    }
    /* monstro */
    if ((alvo.imu || []).includes(tipo)) { CB.log(`${alvo.n} é imune a ${SRD.dano[tipo]}.`); return 0; }
    if ((alvo.res || []).includes(tipo) && !(fisico && op.magico)) v = Math.floor(v / 2);
    if ((alvo.vul || []).includes(tipo)) v *= 2;
    if (tipo === 'fogo' || tipo === 'acido') alvo.fogo = true;
    if (CB.tem(alvo, 'adormecido')) CB.tira(alvo, 'adormecido');
    if (CB.tem(alvo, 'expulso')) CB.tira(alvo, 'expulso');
    if (CB.tem(alvo, 'incapacitado') && CB.conds(alvo).find(c => c.id === 'incapacitado' && c.ateDano)) CB.tira(alvo, 'incapacitado');
    alvo.pv -= v;
    if (alvo.lado === 'alia' && CB.st.conc[alvo.uid]) { /* aliados não concentram */ }
    if (alvo.pv <= 0) {
      if (alvo.fort && tipo !== 'rad' && !op.crit && alvo.pv > -v) {
        const cd = 5 + v;
        if (U.d20() + alvo.m[2] >= cd) { alvo.pv = 1; CB.log(`${alvo.n} se recusa a cair.`, 'mau'); return v; }
      }
      alvo.pv = 0;
      CB.log(`${alvo.n} cai.`, 'bom');
      if (alvo.lado === 'inim') {
        G.estat.monstros++;
        const f = op.fonte;
        if (f && CB.eHeroi(f)) {
          if ((f.dons || []).includes('frag_fome')) { const c = U.rolar('1d8').total; f.pv = Math.min(H.pvMax(f), f.pv + c); CB.log(`A Fome de ${f.nome} se alimenta: +${c} PV.`); }
          if (f.classe === 'bruxo') { const t = Math.max(1, H.mod(f, 'car') + f.nivel); f.pvTemp = Math.max(f.pvTemp || 0, t); CB.log(`Bênção do Obscuro: ${f.nome} ganha ${t} PV temporários.`); }
        }
        for (const [dono, mk] of Object.entries(CB.st.marcas)) if (mk.alvo === alvo.uid) mk.alvo = null;
      }
      return v;
    }
    CB.checarFases(alvo);
    return v;
  },
  curar(alvo, valor, fonte) {
    if (!alvo || !CB.vivo(alvo)) return 0;
    if (CB.tem(alvo, 'faminto')) { CB.log(`${CB.nome(alvo)} está faminto e não se cura.`); return 0; }
    const max = CB.pvMax(alvo);
    const antes = alvo.pv;
    alvo.pv = Math.min(max, Math.max(0, alvo.pv) + valor);
    if (CB.eHeroi(alvo) && antes <= 0 && alvo.pv > 0) { alvo.morte = { s: 0, f: 0 }; alvo.estabilizado = false; CB.log(`${alvo.nome} acorda.`, 'bom'); }
    void fonte;
    return alvo.pv - Math.max(0, antes);
  },
  checarFases(m) {
    for (const [i, f] of (m.fases || []).entries()) {
      if (m.fasesFeitas.includes(i) || m.pv / m.pvMax > f.em) continue;
      m.fasesFeitas.push(i);
      CB.log(f.txt, 'chefe');
      if (f.ca) m.caB += f.ca;
      if (f.dano) m.dmgB += f.dano;
      if (f.cura) { const c = Math.round(m.pvMax * f.cura); m.pv = Math.min(m.pvMax, m.pv + c); }
      if (f.aura) m.aura = f.aura;
      if (f.inv) CB.invocar(m, f.inv);
    }
  },
  invocar(m, lista) {
    for (const [id, q] of lista) {
      const n = Math.max(1, Math.round(q * U.clamp(CB.st.tamanho / 4, 0.5, 1.5)));
      for (let i = 0; i < n; i++) {
        const b = BEST[id];
        const nm = JSON.parse(JSON.stringify(b));
        Object.assign(nm, { uid: 'm' + Math.random().toString(36).slice(2, 7), id, lado: m.lado, pvMax: b.pv, pv: b.pv, conds: [], rec: {}, fasesFeitas: [], dmgB: 0, caB: 0, atkB: 0, cdB: 0, svB: 0, dmgF: CB.st.tamanho <= 2 ? 0.8 : 1, lendRest: 0, resistLend: 0, invocado: 1 });
        for (const a of nm.ac) if (a.rec) nm.rec[a.n] = true;
        (m.lado === 'inim' ? CB.st.inim : CB.st.npc).push(nm);
        CB.st.ordem.splice(CB.st.idx + 1, 0, { k: 'm', uid: nm.uid });
      }
      CB.log(`Surgem ${BEST[id].n.toLowerCase()}${n > 1 ? ` ×${n}` : ''}.`, 'mau');
    }
  },

  /* ---------- Concentração ---------- */
  iniciarConcentracao(h, magia, dados) {
    if (CB.st.conc[h.id]) CB.encerrarConcentracao(h, true);
    CB.st.conc[h.id] = Object.assign({ magia }, dados || {});
  },
  encerrarConcentracao(h, silencioso) {
    const c = CB.st.conc[h.id];
    if (!c) return;
    delete CB.st.conc[h.id];
    if (!silencioso) CB.log(`${h.nome} perde a concentração em ${SRD.magias[c.magia].n}.`, 'mau');
    const ef = c.efeito;
    for (const e of [...CB.grupoCB(), ...CB.inimCB()]) {
      CB.conds(e).forEach(x => { if (x.conc === h.id) x.dur = 0; });
      e.conds = CB.conds(e).filter(x => x.conc !== h.id);
    }
    delete CB.st.marcas[h.id];
    CB.st.dots = CB.st.dots.filter(d => d.dono !== h.id);
    CB.st.auras = CB.st.auras.filter(a => a.dono !== h.id);
    void ef;
  },
  testeConcentracao(h, dano) {
    const cd = Math.max(10, Math.floor(dano / 2));
    const r = CB.salvaguarda(h, 'con', cd, { semIndomavel: 1, quieto: 1 });
    if (!r.ok) CB.encerrarConcentracao(h);
  },

  /* ---------- Salvaguardas ---------- */
  paladinoAura(e, nivelMin) {
    return CB.grupoCB().some(p => CB.eHeroi(p) && p.classe === 'paladino' && p.nivel >= nivelMin && p.pv > 0 && !CB.incap(p)) && CB.eHeroi(e);
  },
  salvaguarda(e, atr, cd, op = {}) {
    let bonus, vant = false, desv = false;
    if (CB.eHeroi(e)) {
      bonus = H.svBonus(e, atr);
      const pal = CB.grupoCB().filter(p => CB.eHeroi(p) && p.classe === 'paladino' && p.nivel >= 6 && p.pv > 0 && !CB.incap(p));
      if (pal.length) bonus += Math.max(...pal.map(p => Math.max(1, H.mod(p, 'car'))));
      if (CB.tem(e, 'abencoado')) bonus += U.r(4);
      if (atr === 'des' && e.classe === 'barbaro' && e.nivel >= 2) vant = true;
      if (atr === 'des' && CB.tem(e, 'esquivando')) vant = true;
      if (atr === 'des' && CB.tem(e, 'contido')) desv = true;
      if (op.magia && e.raca === 'gnomo' && ['int', 'sab', 'car'].includes(atr)) vant = true;
      if (op.cond === 'amedrontado' && (e.raca === 'halfling' || (e.classe === 'patrulheiro' && e.nivel >= 7))) vant = true;
      if (op.cond === 'dominado' && SRD.racas[e.raca].vantCond && SRD.racas[e.raca].vantCond.includes('dominado')) vant = true;
      if (op.tipo === 'ven' && e.raca === 'anao') vant = true;
      if ((e.dons || []).includes('paz_tumulo') && op.morte) vant = true;
      if (CB.tem(e, 'furia') && atr === 'for') vant = true;
      if (['for', 'des'].includes(atr) && CB.conds(e).some(c => ['paralisado', 'atordoado'].includes(c.id))) { if (!op.quieto) CB.log(`${e.nome} falha automaticamente (${atr.toUpperCase()}).`, 'mau'); return { ok: false, total: 0 }; }
      if (CB.tem(e, 'envelhecido')) bonus -= 2;
      /* gancho: vantagem vinda de módulos (Contraencanto do bardo, js/aprimoramentos.js) */
      if (CB.vantSv(e, atr, op)) vant = true;
    } else {
      bonus = e.m[SRD.ATR.indexOf(atr)] + (e.svB || 0) + (e.chefe ? 2 + Math.floor((U.ndNum(e.nd) - 1) / 4) : 0);
      if (['for', 'des'].includes(atr) && CB.conds(e).some(c => ['paralisado', 'atordoado'].includes(c.id))) return { ok: false, total: 0 };
      if (atr === 'des' && CB.tem(e, 'contido')) desv = true;
    }
    const r = rolarD20(vant, desv, CB.eHeroi(e) && SRD.racas[e.raca].sortudo);
    let total = r.v + bonus;
    let ok = total >= cd;
    if (CB.eHeroi(e) && !ok) {
      if (e.inspirado && cd - total <= e.inspirado) { const d = U.r(e.inspirado); total += d; e.inspirado = 0; ok = total >= cd; if (!op.quieto) CB.log(`${e.nome} usa a inspiração (+${d}).`); }
      if (!ok && e.rec.sorte && cd - total <= 10) { const d = U.r(10); total += d; e.rec.sorte = 0; ok = total >= cd; if (!op.quieto) CB.log(`Sorte do Próprio Obscuro: +${d}.`); }
      if (!ok && e.rec.indomavel && !op.semIndomavel && cd - total > 0) { e.rec.indomavel = 0; const r2 = U.d20() + bonus; total = r2; ok = total >= cd; if (!op.quieto) CB.log(`${e.nome} é Indomável e rola de novo: ${r2}.`); }
    }
    if (!CB.eHeroi(e) && !ok && e.resistLend > 0 && op.grave) { e.resistLend--; ok = true; CB.log(`${e.n} usa resistência lendária e resiste.`, 'chefe'); }
    if (!op.quieto) CB.log(`${CB.nome(e)}: salvaguarda de ${SRD.ab[atr]} ${r.dados.join('/')} ${U.sinal(bonus)} = ${total} (CD ${cd}) — ${ok ? 'sucesso' : 'falha'}.`);
    return { ok, total, nat: r.v };
  },

  /* ---------- Ataques ---------- */
  vantAtaque(at, alvo, op) {
    let vant = false, desv = false;
    const ct = CB.conds(at), ca = CB.conds(alvo);
    if (ct.some(c => c.id === 'escondido')) { vant = true; if (!op.simular) CB.tira(at, 'escondido'); }
    if (ct.some(c => ['invisivel', 'invisivel_maior'].includes(c.id))) vant = true;
    if (ca.some(c => ['atordoado', 'paralisado', 'adormecido', 'contido', 'cego', 'iluminado', 'descuidado', 'incapacitado'].includes(c.id))) vant = true;
    if (CB.eHeroi(alvo) && alvo.pv <= 0) vant = true;
    if (ca.some(c => c.id === 'caido')) { if (op.dist) desv = true; else vant = true; }
    if (op.descuidado) vant = true;
    if (!CB.eHeroi(at) && at.matilha && CB.aliadosDe(at).length) vant = true;
    if (ct.some(c => ['envenenado', 'amedrontado', 'cego', 'caido', 'contido'].includes(c.id))) desv = true;
    if (ct.some(c => c.id === 'zombado')) { desv = true; if (!op.simular) CB.tira(at, 'zombado'); }
    if (ca.some(c => ['invisivel', 'invisivel_maior'].includes(c.id))) desv = true;
    if (ca.some(c => c.id === 'esquivando')) desv = true;
    if (op.dist && CB.eHeroi(at) && at.pos === 'frente' && CB.inimigosDe(at).some(x => !CB.eHeroi(x) && !x.invocado && x.ac.some(a => !a.dist && a.a !== undefined)) && !op.magiaToque) { /* à distância cercado */ }
    return { vant, desv };
  },
  caDe(e) {
    if (CB.eHeroi(e)) {
      if (e.forma) return e.forma.ca;
      let ca = H.ca(e);
      if (CB.tem(e, 'escudo')) ca += 5;
      if (CB.tem(e, 'escudo_fe')) ca += 2;
      if (CB.tem(e, 'pele_arvore')) ca = Math.max(ca, 16);
      if (CB.tem(e, 'envelhecido')) ca -= 2;
      return ca;
    }
    return e.ca + (e.caB || 0) - (CB.tem(e, 'envelhecido') ? 2 : 0);
  },
  /* rolagem de ataque genérica */
  rolarAtaque(at, alvo, bonus, op = {}) {
    const { vant, desv } = CB.vantAtaque(at, alvo, op);
    const r = rolarD20(vant, desv, CB.eHeroi(at) && SRD.racas[at.raca].sortudo);
    let b = bonus;
    if (CB.tem(at, 'abencoado')) b += U.r(4);
    if (CB.tem(at, 'envelhecido')) b -= 2;
    const ca = CB.caDe(alvo);
    let total = r.v + b;
    const critMin = op.critMin || 20;
    let crit = r.v >= critMin;
    let acerto = r.v !== 1 && (crit || total >= ca);
    if (!acerto && CB.eHeroi(at) && at.inspirado && r.v !== 1 && ca - total <= at.inspirado) {
      const d = U.r(at.inspirado); at.inspirado = 0; total += d; acerto = total >= ca;
      CB.log(`${at.nome} usa a inspiração (+${d}).`);
    }
    if (acerto && !op.dist && (CB.conds(alvo).some(c => ['paralisado', 'adormecido'].includes(c.id)) || (CB.eHeroi(alvo) && alvo.pv <= 0))) crit = true;
    return { acerto, crit, total, d20: r.v, dados: r.dados, modo: r.modo, ca, vant, desv };
  },
  /* informações da arma do herói */
  infoArma(h, slot) {
    let id = slot === 'desarmado' ? null : h.eq && h.eq[slot];
    if (h.forma) return { n: h.forma.n, forma: true, a: h.forma.a, d: h.forma.d, t: h.forma.t };
    const it = id ? SRD.itens[id] : null;
    const base = it ? (it.base ? SRD.itens[it.base] : it) : null;
    if (!base) {
      const monge = h.classe === 'monge';
      return { n: 'Golpe Desarmado', d: monge ? H.dadoArtesMarciais(h) : '1', t: 'cont', p: [], atr: monge ? (H.mod(h, 'des') > H.mod(h, 'for') ? 'des' : 'for') : 'for', prof: true, bonus: 0, magico: monge && h.nivel >= 6, desarmado: true };
    }
    const p = base.p || [];
    const dist = p.includes('distancia');
    const monge = h.classe === 'monge' && (base.cat === 'simples' && !p.includes('duas_maos') && !p.includes('pesada') || it.base === 'espada_curta' || id === 'espada_curta') && !dist;
    let atr = dist ? 'des' : 'for';
    if (p.includes('acuidade') || monge) atr = H.mod(h, 'des') > H.mod(h, 'for') ? 'des' : 'for';
    let d = base.d;
    const duasMaos = p.includes('duas_maos') || (p.includes('versatil') && !h.eq.escudo && slot === 'arma' && !CB.secCorpo(h));
    if (p.includes('versatil') && duasMaos) d = base.dv || d;
    if (monge && U.media(H.dadoArtesMarciais(h)) > U.media(d)) d = H.dadoArtesMarciais(h);
    if (CB.tem(h, 'bordao') && ['bordao', 'maca'].includes(it.base || id)) { atr = 'sab'; d = '1d8'; }
    return { n: it.n, id, d, t: base.t, p, dist, atr, prof: H.proficienteArma(h, id), bonus: it.bonus || 0, x: it.x, magico: !!it.magico || CB.tem(h, 'arma_magica') || (h.pacto === 'lamina' && slot === 'arma'), duasMaos, leve: p.includes('leve'), monge };
  },
  bonusAtaqueArma(h, w) {
    if (w.forma) return w.a;
    let b = H.mod(h, w.atr) + (w.prof ? H.prof(h) : 0) + w.bonus;
    if (w.dist && (h.estilos || []).includes('arquearia')) b += 2;
    if (CB.tem(h, 'arma_magica')) b += 1;
    if (CB.tem(h, 'arma_sagrada')) b += Math.max(1, H.mod(h, 'car'));
    for (const d of H.dons(h)) if (d.atk) b += d.atk;
    return b;
  },
  podeAtacarCorpo(h, alvo) {
    /* simplificação: qualquer um pode alcançar inimigos da linha de frente; a retaguarda inimiga só é alcançável se a frente inimiga cair */
    void h; void alvo; return true;
  },
  /* ataque com arma de herói. op: {descuidado, destruicao: círculo, atordoante} */
  ataqueArmaHeroi(h, slot, alvo, op = {}) {
    const st = CB.st;
    const w = CB.infoArma(h, slot);
    const bonus = CB.bonusAtaqueArma(h, w);
    const critMin = h.classe === 'guerreiro' && h.nivel >= 3 ? 19 : 20;
    const r = CB.rolarAtaque(h, alvo, bonus, { dist: w.dist, descuidado: op.descuidado && !w.dist && w.atr === 'for', critMin });
    const nomeAtk = w.forma ? w.n : w.n;
    if (CB.tem(h, 'invisivel')) CB.tira(h, 'invisivel');
    if (!r.acerto) { CB.log(`${h.nome} ataca ${CB.nome(alvo)} com ${nomeAtk}: ${r.dados.join('/')} ${U.sinal(bonus)} = ${r.total} contra CA ${r.ca} — erra.`); return { acerto: false }; }
    /* dano base */
    const opR = { crit: r.crit, rerrola: (h.estilos || []).includes('armas_grandes') && w.duasMaos };
    let dano = U.rolar(w.d, opR).total;
    if (r.crit && ((h.classe === 'barbaro' && h.nivel >= 9) || (h.raca === 'meioorc' && !w.dist))) dano += U.rolar(w.d.replace(/^\d*/, '1')).total;
    if (!w.forma) dano += (op.semMod ? Math.min(0, H.mod(h, w.atr)) : H.mod(h, w.atr)) + w.bonus;
    if (CB.tem(h, 'arma_magica')) dano += 1;
    if ((h.estilos || []).includes('duelo') && !w.dist && !w.duasMaos && !w.desarmado && !w.forma && !(slot === 'arma' && CB.secCorpo(h))) dano += 2;
    if (CB.tem(h, 'furia') && w.atr === 'for' && !w.dist) dano += h.nivel >= 9 ? 3 : 2;
    const extras = [];
    const add = (d, t, rotulo) => { const v = U.rolar(d, { crit: r.crit }).total; extras.push({ v, t, rotulo }); };
    if (w.x) add(w.x.d, w.x.t);
    for (const it of H.equipados(h)) if (it.xVs && alvo.tipo === it.xVs.tipo) add(it.xVs.d, it.xVs.t, it.n);
    const mk = Object.entries(st.marcas).find(([dono, m]) => dono === h.id && m.alvo === alvo.uid);
    if (mk) add(mk[1].d, mk[1].t, SRD.magias[mk[1].magia].n);
    if (h.classe === 'ladino' && !st.turno.furtivo && (w.dist || (w.p || []).includes('acuidade')) && (r.vant && !r.desv || (!r.desv && CB.aliadosDe(h).some(a => (CB.eHeroi(a) ? a.pos === 'frente' : true) && CB.depe(a))))) {
      st.turno.furtivo = true; add(`${H.furtivo(h)}d6`, w.t, 'Ataque Furtivo');
    }
    if (h.classe === 'patrulheiro' && h.nivel >= 3 && !st.turno.colosso && alvo.pv < CB.pvMax(alvo)) { st.turno.colosso = true; add('1d8', w.t, 'Matador de Colossos'); }
    if (h.classe === 'clerigo' && h.nivel >= 8 && !st.turno.golpeDivino) { st.turno.golpeDivino = true; add('1d8', 'rad', 'Golpe Divino'); }
    if (CB.tem(h, 'trovao') && !w.dist) { CB.tira(h, 'trovao'); add('2d6', 'trov', 'Destruição Trovejante'); const s = CB.salvaguarda(alvo, 'for', H.cdMagia(h), {}); if (!s.ok) CB.addCond(alvo, 'caido', 1); }
    if (op.destruicao && !w.dist && h.espacos[op.destruicao - 1] > 0) {
      h.espacos[op.destruicao - 1]--;
      const n = Math.min(5, 1 + op.destruicao) + (['morto-vivo', 'aspecto'].includes(alvo.tipo) ? 1 : 0);
      add(`${n}d8`, 'rad', 'Destruição Divina');
    }
    const magico = w.magico;
    let totalAplicado = CB.dano(alvo, dano, w.t, { crit: r.crit, fonte: h, magico });
    for (const x of extras) totalAplicado += CB.dano(alvo, x.v, x.t, { fonte: h, magico: true });
    CB.log(`${h.nome} ${r.crit ? 'acerta em CRÍTICO' : 'acerta'} ${CB.nome(alvo)} com ${nomeAtk} (${r.total} contra CA ${r.ca}): ${totalAplicado} de dano${extras.length ? ' [' + extras.map(x => `${x.rotulo || SRD.dano[x.t]} ${x.v}`).join(', ') + ']' : ''}.`, r.crit ? 'crit' : 'bom');
    if (w.forma && h.forma && h.forma.derruba && alvo.pv > 0) { const s = CB.salvaguarda(alvo, 'for', h.forma.derruba, {}); if (!s.ok) CB.addCond(alvo, 'caido', 1); }
    if (op.atordoante && h.rec.ki > 0 && alvo.pv > 0) {
      h.rec.ki--;
      const s = CB.salvaguarda(alvo, 'con', 8 + H.prof(h) + H.mod(h, 'sab'), { grave: 1 });
      if (!s.ok) { CB.addCond(alvo, 'atordoado', 1); CB.log(`${CB.nome(alvo)} fica atordoado.`, 'bom'); }
    }
    if (op.maoAberta && alvo.pv > 0) { const s = CB.salvaguarda(alvo, 'des', 8 + H.prof(h) + H.mod(h, 'sab'), {}); if (!s.ok) { CB.addCond(alvo, 'caido', 1); CB.log(`${CB.nome(alvo)} vai ao chão.`); } }
    return { acerto: true, dano: totalAplicado };
  },

  /* ---------- Ações do herói (chamadas pela interface) ---------- */
  acoes(h) {
    const st = CB.st, t = st.turno;
    const out = [];
    if (!t || st.aguardando !== h.id) return out;
    const temAcao = t.acao, temBonus = t.bonus;
    const emFuria = CB.tem(h, 'furia');
    const w = CB.infoArma(h, 'arma');
    const add = (o) => out.push(o);
    if (t.ataques > 0) add({ id: 'ataque_extra', n: `Atacar de novo (${t.ataques} restante${t.ataques > 1 ? 's' : ''})`, custo: 'livre', alvo: 'inimigo', grupo: 'atk' });
    if (temAcao) {
      add({ id: 'atacar', n: `Atacar com ${w.n}`, custo: 'ação', alvo: 'inimigo', grupo: 'atk', desc: `${U.sinal(CB.bonusAtaqueArma(h, w))} para acertar, ${w.d}${w.forma ? '' : U.sinal(H.mod(h, w.atr) + w.bonus)} ${SRD.dano[w.t]}` });
      if (h.eq && h.eq.arma2 && !h.forma) { const w2 = CB.infoArma(h, 'arma2'); add({ id: 'atacar2', n: `Atacar com ${w2.n}`, custo: 'ação', alvo: 'inimigo', grupo: 'atk', desc: `${U.sinal(CB.bonusAtaqueArma(h, w2))} para acertar, ${w2.d}${U.sinal(H.mod(h, w2.atr) + w2.bonus)} ${SRD.dano[w2.t]}` }); }
      if (!h.forma && !emFuria && H.magiasDisponiveis(h).length) add({ id: 'magia', n: 'Conjurar magia', custo: 'ação', grupo: 'mag' });
      add({ id: 'esquivar', n: 'Esquivar', custo: 'ação', grupo: 'def', desc: 'Ataques contra você têm desvantagem até seu próximo turno.' });
      add({ id: 'ajudar', n: 'Ajudar', custo: 'ação', alvo: 'inimigo', grupo: 'def', desc: 'O próximo ataque contra o alvo tem vantagem.' });
      if (Object.keys(h.mochila || {}).some(id => SRD.itens[id] && SRD.itens[id].k === 'consumivel')) add({ id: 'item', n: 'Usar item', custo: h.classe === 'ladino' && h.nivel >= 3 ? 'bônus' : 'ação', grupo: 'item' });
      if (st.fuga) add({ id: 'fugir', n: 'Fugir do combate', custo: 'ação', grupo: 'def', desc: 'O grupo tenta recuar. Todos rolam Atletismo ou Acrobacia.' });
      if (h.raca === 'draconato' && h.rec.sopro) add({ id: 'sopro', n: 'Arma de Sopro', custo: 'ação', grupo: 'hab', desc: `${h.nivel >= 6 ? 3 : 2}d6 ${SRD.dano[SRD.ancestrais[h.ancestral || 'vermelho'].t]} em até 3 inimigos` });
      if (h.classe === 'clerigo' && h.rec.canalizar) { add({ id: 'expulsar', n: 'Canalizar: Expulsar Mortos-Vivos', custo: 'ação', grupo: 'hab' }); add({ id: 'preservar', n: 'Canalizar: Preservar Vida', custo: 'ação', grupo: 'hab', desc: `Distribui ${5 * h.nivel} PV entre aliados feridos.` }); }
      if (h.classe === 'clerigo' && h.rec.intervencao) add({ id: 'intervencao', n: 'Intervenção Divina', custo: 'ação', grupo: 'hab', desc: `Chance de ${h.nivel}% de um milagre.` });
      if (h.classe === 'paladino' && h.rec.maos > 0) add({ id: 'maos', n: `Cura pelas Mãos (${h.rec.maos})`, custo: 'ação', alvo: 'aliado', grupo: 'hab' });
      if (h.classe === 'paladino' && h.rec.canalizar) add({ id: 'arma_sagrada', n: 'Canalizar: Arma Sagrada', custo: 'ação', grupo: 'hab' });
      if (h.classe === 'druida' && h.rec.forma && !h.forma) add({ id: 'forma', n: 'Forma Selvagem', custo: 'ação', grupo: 'hab' });
      if (h.classe === 'monge' && h.rec.integridade) add({ id: 'integridade', n: 'Integridade Corporal', custo: 'ação', grupo: 'hab', desc: `Recupera ${3 * h.nivel} PV.` });
    }
    if (temBonus) {
      if (h.classe === 'barbaro' && h.rec.furia && !emFuria) add({ id: 'furia', n: `Fúria (${h.rec.furia})`, custo: 'bônus', grupo: 'hab' });
      if (h.classe === 'barbaro' && emFuria && h.nivel >= 3 && t.ataqueFeito) add({ id: 'frenesi', n: 'Frenesi: ataque extra', custo: 'bônus', alvo: 'inimigo', grupo: 'atk' });
      if (h.classe === 'guerreiro' && h.rec.folego) add({ id: 'folego', n: 'Retomar o Fôlego', custo: 'bônus', grupo: 'hab', desc: `Recupera 1d10 + ${h.nivel} PV.` });
      if (h.classe === 'bardo' && h.rec.inspiracao > 0) add({ id: 'inspirar', n: `Inspiração de Bardo (${h.rec.inspiracao})`, custo: 'bônus', alvo: 'aliado', grupo: 'hab' });
      if (h.classe === 'ladino' && h.nivel >= 2) { add({ id: 'esconder', n: 'Ação Ardilosa: Esconder-se', custo: 'bônus', grupo: 'hab' }); }
      if (h.classe === 'monge' && t.ataqueFeito && !t.rajada) add({ id: 'golpe_bonus', n: 'Artes Marciais: golpe desarmado', custo: 'bônus', alvo: 'inimigo', grupo: 'atk' });
      if (h.classe === 'monge' && h.rec.ki > 0 && t.ataqueFeito) add({ id: 'rajada', n: `Rajada de Golpes (1 ki, ${h.rec.ki})`, custo: 'bônus', alvo: 'inimigo', grupo: 'atk' });
      if (h.classe === 'monge' && h.rec.ki > 0) add({ id: 'paciente', n: 'Defesa Paciente (1 ki)', custo: 'bônus', grupo: 'def' });
      if (t.ataqueFeito && !h.forma && CB.duasArmas(h)) add({ id: 'outra_mao', n: 'Ataque com a outra mão', custo: 'bônus', alvo: 'inimigo', grupo: 'atk' });
      if (h.forma) add({ id: 'sair_forma', n: 'Voltar à forma normal', custo: 'bônus', grupo: 'hab' });
      if (h.classe === 'feiticeiro' && h.nivel >= 2) add({ id: 'fonte', n: `Fonte de Magia (${h.rec.feiticaria} pontos)`, custo: 'bônus', grupo: 'mag' });
      if (!h.forma && !emFuria && H.magiasDisponiveis(h).some(m => SRD.magias[m].bonus)) add({ id: 'magia_bonus', n: 'Conjurar magia (bônus)', custo: 'bônus', grupo: 'mag' });
      const ae = st.armasEsp[h.id];
      if (ae) add({ id: 'arma_espiritual', n: 'Arma Espiritual ataca', custo: 'bônus', alvo: 'inimigo', grupo: 'mag' });
    }
    if (h.classe === 'guerreiro' && h.rec.surto && !t.acao) add({ id: 'surto', n: 'Surto de Ação', custo: 'livre', grupo: 'hab', desc: 'Ganha mais uma ação neste turno.' });
    if (t.mov) add({ id: 'posicao', n: h.pos === 'frente' ? 'Recuar para a retaguarda' : 'Avançar para a linha de frente', custo: 'movimento', grupo: 'def' });
    add({ id: 'fim', n: 'Encerrar o turno', custo: '', grupo: 'fim' });
    return out;
  },
  secCorpo(h) {
    const b = h.eq && h.eq.arma2 && SRD.itens[h.eq.arma2];
    if (!b) return false;
    const bb = b.base ? SRD.itens[b.base] : b;
    return !(bb.p || []).includes('distancia');
  },
  duasArmas(h) {
    const a = h.eq.arma && SRD.itens[h.eq.arma], b = h.eq.arma2 && SRD.itens[h.eq.arma2];
    if (!a || !b) return false;
    const ba = a.base ? SRD.itens[a.base] : a, bb = b.base ? SRD.itens[b.base] : b;
    return ba.p.includes('leve') && bb.p.includes('leve') && !ba.p.includes('distancia') && !bb.p.includes('distancia');
  },
  /* executa ação. a = {id, alvo (uid ou heroi id), magia, nivel, alvos:[], item, opc:{} } */
  executar(h, a) {
    const st = CB.st, t = st.turno;
    if (!t || st.aguardando !== h.id) return;
    const alvo = a.alvo ? CB.acharAlvo(a.alvo) : null;
    const op = a.opc || {};
    switch (a.id) {
      case 'atacar': case 'atacar2': {
        t.acao = false; t.ataqueFeito = true;
        const slot = a.id === 'atacar2' ? 'arma2' : 'arma';
        if (op.descuidado) { t.descuidado = true; CB.addCond(h, 'descuidado', 1); }
        t.ataques = (h.forma ? (h.forma.multi || 1) : H.ataqueExtra(h)) - 1;
        t.slot = slot;
        CB.ataqueArmaHeroi(h, slot, alvo, Object.assign({}, op, { descuidado: t.descuidado }));
        if (t.ataques > 0 && !CB.inimAtivos().length) t.ataques = 0;
        break;
      }
      case 'ataque_extra': t.ataques--; CB.ataqueArmaHeroi(h, t.slot || 'arma', alvo, Object.assign({}, op, { descuidado: t.descuidado })); break;
      case 'frenesi': t.bonus = false; CB.ataqueArmaHeroi(h, 'arma', alvo, { descuidado: t.descuidado }); h.frenesi = true; break;
      case 'golpe_bonus': t.bonus = false; CB.ataqueArmaHeroi(h, 'desarmado', alvo, op); break;
      case 'rajada': t.bonus = false; t.rajada = true; h.rec.ki--; for (let i = 0; i < 2; i++) { const al = alvo && alvo.pv > 0 ? alvo : CB.inimAtivos()[0]; if (al) CB.ataqueArmaHeroi(h, 'desarmado', al, Object.assign({}, op, { maoAberta: h.nivel >= 3 })); } break;
      case 'outra_mao': {
        t.bonus = false;
        CB.ataqueArmaHeroi(h, 'arma2', alvo, { semMod: true });
        break;
      }
      case 'paciente': t.bonus = false; h.rec.ki--; CB.addCond(h, 'esquivando', 1); CB.log(`${h.nome} assume uma defesa paciente.`); break;
      case 'esquivar': t.acao = false; CB.addCond(h, 'esquivando', 1); CB.log(`${h.nome} se concentra em esquivar.`); break;
      case 'ajudar': t.acao = false; CB.addCond(alvo, 'iluminado', 1); CB.log(`${h.nome} abre a guarda de ${CB.nome(alvo)} para os aliados.`); break;
      case 'posicao': t.mov = false; h.pos = h.pos === 'frente' ? 'tras' : 'frente'; CB.log(`${h.nome} vai para a ${h.pos === 'frente' ? 'linha de frente' : 'retaguarda'}.`); break;
      case 'fugir': t.acao = false; CB.tentarFuga(h); break;
      case 'furia': t.bonus = false; h.rec.furia--; CB.addCond(h, 'furia', 10); CB.log(`${h.nome} entra em fúria!`, 'bom'); break;
      case 'folego': { t.bonus = false; h.rec.folego = 0; const v = CB.curar(h, U.r(10) + h.nivel); CB.log(`${h.nome} retoma o fôlego: +${v} PV.`, 'bom'); break; }
      case 'surto': h.rec.surto = 0; t.acao = true; t.surto = true; CB.log(`${h.nome} usa o Surto de Ação!`, 'bom'); break;
      case 'inspirar': t.bonus = false; h.rec.inspiracao--; alvo.inspirado = H.inspiracaoDado(h); CB.log(`${h.nome} inspira ${CB.nome(alvo)} (d${alvo.inspirado}).`, 'bom'); break;
      case 'esconder': {
        t.bonus = false;
        const cd = 10 + Math.max(0, ...CB.inimAtivos().map(m => m.m[4]));
        const r = testeHeroi(h, { per: 'furtividade', cd });
        CB.log(`${h.nome} tenta se esconder. ${r.texto}.`);
        if (r.ok) CB.addCond(h, 'escondido', 2);
        break;
      }
      case 'sopro': {
        t.acao = false; h.rec.sopro = 0;
        const an = SRD.ancestrais[h.ancestral || 'vermelho'];
        const cd = 8 + H.mod(h, 'con') + H.prof(h);
        const dados = `${h.nivel >= 6 ? 3 : 2}d6`;
        const alvos = (a.alvos || []).map(CB.acharAlvo).filter(Boolean).slice(0, 3);
        CB.log(`${h.nome} solta o sopro de ${an.n.toLowerCase()}!`, 'bom');
        for (const al of alvos.length ? alvos : CB.inimAtivos().slice(0, 3)) { const s = CB.salvaguarda(al, an.sv, cd, {}); let v = U.rolar(dados).total; if (s.ok) v = Math.floor(v / 2); CB.dano(al, v, an.t, { fonte: h, magico: true }); CB.log(`${al.n}: ${v} de dano.`); }
        break;
      }
      case 'expulsar': {
        t.acao = false; h.rec.canalizar--;
        const cd = H.cdMagia(h);
        const lim = h.nivel >= 8 ? 1 : h.nivel >= 5 ? 0.5 : -1;
        CB.log(`${h.nome} ergue o símbolo sagrado contra os mortos.`, 'bom');
        for (const m of CB.inimAtivos().filter(x => x.tipo === 'morto-vivo')) {
          const s = CB.salvaguarda(m, 'sab', cd, { grave: 1 });
          if (!s.ok) {
            if (!m.chefe && U.ndNum(m.nd) <= lim) { m.pv = 0; CB.log(`${m.n} se desfaz em pó.`, 'bom'); }
            else CB.addCond(m, 'expulso', 10);
          }
        }
        break;
      }
      case 'preservar': {
        t.acao = false; h.rec.canalizar--;
        let pool = 5 * h.nivel;
        const feridos = CB.grupoCB().filter(x => CB.vivo(x)).sort((x, y) => x.pv / CB.pvMax(x) - y.pv / CB.pvMax(y));
        for (const al of feridos) {
          const lim = Math.floor(CB.pvMax(al) / 2);
          const precisa = Math.max(0, lim - Math.max(0, al.pv));
          const v = Math.min(precisa, pool);
          if (v > 0) { CB.curar(al, v, h); pool -= v; CB.log(`${CB.nome(al)} recupera ${v} PV.`, 'bom'); }
        }
        break;
      }
      case 'intervencao': {
        t.acao = false; h.rec.intervencao = 0;
        const d = U.r(100);
        if (d <= h.nivel) {
          CB.log(`Os deuses respondem! (${d})`, 'crit');
          for (const al of CB.grupoCB()) if (CB.vivo(al)) { CB.curar(al, CB.pvMax(al), h); al.conds = CB.conds(al).filter(c => !c.cb || SRD.cond[c.id].bom); }
          for (const m of CB.inimAtivos()) if (['morto-vivo', 'aspecto'].includes(m.tipo)) CB.dano(m, U.rolar('6d10').total, 'rad', { fonte: h, magico: true });
        } else { CB.log(`${h.nome} reza. O céu continua mudo. (${d})`); h.rec.intervencao = 1; h.intervencaoTentada = true; }
        if (h.intervencaoTentada) h.rec.intervencao = 0;
        break;
      }
      case 'maos': {
        t.acao = false;
        if (CB.tem(alvo, 'envenenado') && h.rec.maos >= 5 && op.removerVeneno) { h.rec.maos -= 5; CB.tira(alvo, 'envenenado'); CB.log(`${h.nome} purifica o veneno de ${CB.nome(alvo)}.`, 'bom'); break; }
        const precisa = CB.pvMax(alvo) - Math.max(0, alvo.pv);
        const v = Math.min(precisa, h.rec.maos, op.quantidade || precisa);
        h.rec.maos -= v; CB.curar(alvo, v, h);
        CB.log(`${h.nome} impõe as mãos sobre ${CB.nome(alvo)}: +${v} PV.`, 'bom');
        break;
      }
      case 'arma_sagrada': t.acao = false; h.rec.canalizar--; CB.addCond(h, 'arma_sagrada', 10); CB.log(`A arma de ${h.nome} brilha com luz sagrada.`, 'bom'); break;
      case 'forma': {
        t.acao = false; h.rec.forma--;
        const opcs = SRD.formas.filter(f => h.nivel >= f.nv);
        const f = opcs.find(x => x.n === op.forma) || opcs[opcs.length - 1];
        h.forma = { n: f.n, pv: f.pv, pvMax: f.pv, ca: f.ca, a: f.a, d: f.d, t: f.t, multi: f.multi, derruba: f.derruba };
        CB.log(`${h.nome} assume a forma de ${f.n.toLowerCase()}.`, 'bom');
        break;
      }
      case 'sair_forma': t.bonus = false; h.forma = null; CB.log(`${h.nome} volta à forma normal.`); break;
      case 'integridade': { t.acao = false; h.rec.integridade = 0; const v = CB.curar(h, 3 * h.nivel); CB.log(`${h.nome} recompõe o corpo: +${v} PV.`, 'bom'); break; }
      case 'fonte': {
        t.bonus = false;
        if (op.converter === 'ponto') { const nv = op.nivel; if (h.espacos[nv - 1] > 0) { h.espacos[nv - 1]--; h.rec.feiticaria = Math.min(h.nivel, h.rec.feiticaria + nv); CB.log(`${h.nome} transforma um espaço de ${nv}º círculo em ${nv} pontos.`); } }
        else { const custo = { 1: 2, 2: 3, 3: 5, 4: 6, 5: 7 }[op.nivel]; if (custo && h.rec.feiticaria >= custo && op.nivel <= Math.min(5, H.maxCirculo(h))) { h.rec.feiticaria -= custo; h.espacos[op.nivel - 1] = (h.espacos[op.nivel - 1] || 0) + 1; CB.log(`${h.nome} cria um espaço de ${op.nivel}º círculo.`); } }
        break;
      }
      case 'arma_espiritual': {
        t.bonus = false;
        const ae = st.armasEsp[h.id];
        const r = CB.rolarAtaque(h, alvo, H.atkMagia(h), { dist: 1 });
        if (r.acerto) { const v = U.rolar(ae.d, { crit: r.crit }).total + H.mod(h, 'sab'); CB.dano(alvo, v, 'ener', { fonte: h, magico: true }); CB.log(`A Arma Espiritual acerta ${CB.nome(alvo)}: ${v}.`, 'bom'); }
        else CB.log('A Arma Espiritual erra.');
        break;
      }
      case 'item': CB.usarItem(h, a.item, alvo, t); break;
      case 'magia': case 'magia_bonus': CB.conjurar(h, a.magia, a.nivel, a.alvos || (a.alvo ? [a.alvo] : []), op, t); break;
      case 'fim': return CB.fimTurnoHeroi();
      default: break;
    }
    if (st.fim) return;
    if (CB.verificarFim()) return;
  },
  acharAlvo(ref) {
    if (!ref) return null;
    return H.porId(ref) || [...CB.st.inim, ...CB.st.npc].find(m => m.uid === ref) || null;
  },
  usarItem(h, id, alvo, t) {
    const it = SRD.itens[id];
    if (!it || !tirarItem(id, 1, h)) return;
    if (h.classe === 'ladino' && h.nivel >= 3 && t.bonus) t.bonus = false; else t.acao = false;
    const al = alvo || h;
    if (it.cura) { const v = CB.curar(al, U.rolar(it.cura).total, h); CB.log(`${h.nome} usa ${it.n} em ${CB.nome(al)}: +${v} PV.`, 'bom'); }
    if (it.remove) { it.remove.forEach(c => CB.tira(al, c)); CB.log(`${CB.nome(al)} se livra de ${it.remove.map(c => SRD.cond[c].n.toLowerCase()).join(', ')}.`, 'bom'); }
    if (it.arremesso) {
      const r = CB.rolarAtaque(h, al, H.mod(h, 'des') + H.prof(h), { dist: 1 });
      if (r.acerto) {
        if (!it.arremesso.vs || al.tipo === it.arremesso.vs) { const v = U.rolar(it.arremesso.d).total; CB.dano(al, v, it.arremesso.t, { fonte: h, magico: true }); CB.log(`${it.n} atinge ${CB.nome(al)}: ${v}.`, 'bom'); }
        else CB.log(`${it.n} atinge ${CB.nome(al)}, sem efeito.`);
        if (it.arremesso.cond) CB.addCond(al, it.arremesso.cond, 3, 'des', 10);
      } else CB.log(`${h.nome} arremessa ${it.n} e erra.`);
    }
  },
  tentarFuga(h) {
    const her = CB.heroisCB().filter(x => x.pv > 0 && !CB.incap(x));
    const cd = 10 + Math.floor(CB.inimAtivos().length / 2) + (CB.inimAtivos().some(m => m.chefe) ? 3 : 0);
    let ok = 0;
    for (const x of her) { const r = testeHeroi(x, { per: H.periciaBonus(x, 'atletismo') >= H.periciaBonus(x, 'acrobacia') ? 'atletismo' : 'acrobacia', cd }); if (r.ok) ok++; CB.log(`${x.nome}: ${r.texto}.`); }
    if (ok * 2 >= her.length) { CB.log('O grupo foge, arrastando os feridos.', 'sis'); CB.encerrar('fuga'); }
    else { CB.log('A fuga falha! Os inimigos cercam o grupo.', 'mau'); CB.addCond(h, 'descuidado', 1); }
  },

  /* ---------- Magias ---------- */
  slotsLivres(h) { return (h.espacos || []).map((q, i) => ({ nv: i + 1, q: q || 0 })).filter(s => s.q > 0); },
  podeConjurar(h, id, bonusSomente) {
    const m = SRD.magias[id]; if (!m) return { ok: false };
    const t = CB.st && CB.st.turno;
    if (m.fora && m.combate === 0) return { ok: false, motivo: 'Só fora de combate.' };
    if (m.tipo === 'util' || m.tipo === 'cura_fora') return { ok: false, motivo: 'Só fora de combate.' };
    if (t && (bonusSomente ? !t.bonus : !t.acao)) return { ok: false, motivo: 'Sem ação disponível.' };
    if (bonusSomente && !m.bonus) return { ok: false, motivo: 'Não é ação bônus.' };
    if (!bonusSomente && m.bonus) return { ok: false, motivo: 'É ação bônus.' };
    if (t && t.bonusMagia && m.nv > 0 && !m.bonus) return { ok: false, motivo: 'Depois de magia bônus, só truques com a ação.' };
    if (m.comp && !temItem(m.comp)) return { ok: false, motivo: `Precisa de ${SRD.itens[m.comp].n}.` };
    if (m.nv > 0 && !CB.slotsLivres(h).some(s => s.nv >= m.nv)) return { ok: false, motivo: 'Sem espaços de magia.' };
    return { ok: true };
  },
  danoTruque(h, m) { const mult = h.nivel >= 5 ? 2 : 1; return [m.d[0] * mult, m.d[1]]; },
  conjurar(h, id, nivel, alvosIds, op, t) {
    const m = SRD.magias[id];
    if (!m) return;
    const acelerada = op.acelerada && h.classe === 'feiticeiro' && h.nivel >= 3 && h.rec.feiticaria >= 2 && t.bonus && !m.bonus;
    if (m.bonus || acelerada) { if (!t.bonus) return; t.bonus = false; if (m.nv > 0) t.bonusMagia = true; if (acelerada) h.rec.feiticaria -= 2; }
    else { if (!t.acao) return; t.acao = false; }
    let nv = m.nv;
    if (m.nv > 0) {
      const cls = SRD.classes[h.classe];
      nv = cls.slots === 'pacto' ? H.maxCirculo(h) : Math.max(m.nv, nivel || m.nv);
      if (!(h.espacos[nv - 1] > 0)) { const s = CB.slotsLivres(h).find(x => x.nv >= m.nv); if (!s) return; nv = s.nv; }
      h.espacos[nv - 1]--;
    }
    if (m.comp && m.tipo === 'reviver') tirarItem(m.comp, 1, temItem(m.comp, h) ? h : undefined);
    const acima = Math.max(0, nv - m.nv);
    const cd = H.cdMagia(h);
    const atk = H.atkMagia(h);
    const modC = H.mod(h, SRD.classes[h.classe].conj || 'int');
    const alvos = alvosIds.map(CB.acharAlvo).filter(Boolean);
    if (CB.tem(h, 'invisivel')) CB.tira(h, 'invisivel');
    const nome = m.n;
    const potencializada = op.potencializada && h.classe === 'feiticeiro' && h.nivel >= 3 && h.rec.feiticaria >= 1;
    if (potencializada) h.rec.feiticaria--;
    const dadosDano = (d, extraDados = 0) => {
      let [q, f] = d;
      if (m.nv === 0 && m.trq) [q, f] = CB.danoTruque(h, m);
      q += extraDados;
      return `${q}d${f}`;
    };
    const rolarDano = (expr, crit) => {
      let v = U.rolar(expr, { crit, rerrola: potencializada }).total;
      if (h.classe === 'feiticeiro' && h.nivel >= 6 && h.ancestral && SRD.ancestrais[h.ancestral].t === m.t) v += H.mod(h, 'car');
      if (h.classe === 'mago' && h.nivel >= 10 && m.ev) v += H.mod(h, 'int');
      return v;
    };
    const extraD = (m.up && m.up.d ? m.up.d * acima : 0);
    CB.log(`${h.nome} conjura ${nome}${nv > m.nv && m.nv > 0 ? ` (${nv}º círculo)` : ''}.`, 'magia');
    switch (m.tipo) {
      case 'ataque': {
        let qtd = (m.qtd || 1) + (m.up && m.up.qtd ? m.up.qtd * acima : 0);
        if (m.feixes) qtd = h.nivel >= 5 ? 2 : 1;
        for (let i = 0; i < qtd; i++) {
          const al = alvos[i % Math.max(1, alvos.length)] || CB.inimAtivos()[0];
          if (!al || al.pv <= 0) continue;
          const r = CB.rolarAtaque(h, al, atk, { dist: !m.corpo, magiaToque: m.corpo });
          if (!r.acerto) { CB.log(`${nome} erra ${CB.nome(al)} (${r.total} contra CA ${r.ca}).`); continue; }
          let d = m.feixes ? 0 : 0;
          const expr = m.feixes ? `1d${m.d[1]}` : dadosDano(m.d, extraD);
          d = rolarDano(expr, r.crit);
          if (m.feixes && h.nivel >= 2) d += H.mod(h, 'car');
          const ap = CB.dano(al, d, m.t, { crit: r.crit, fonte: h, magico: true });
          CB.log(`${nome} ${r.crit ? 'acerta em CRÍTICO' : 'acerta'} ${CB.nome(al)}: ${ap}.`, r.crit ? 'crit' : 'bom');
          if (m.cond && al.pv > 0) CB.addCond(al, m.cond[0], m.cond[1] + (m.cond[0] === 'iluminado' ? 0 : 0));
          if (m.drena) { const c = CB.curar(h, Math.floor(ap / 2), h); if (c) CB.log(`${h.nome} drena ${c} PV.`, 'bom'); }
        }
        break;
      }
      case 'save': {
        const maxAlvos = (m.alvos || 1) + (m.up && m.up.alvos ? m.up.alvos * acima : 0);
        let lista = (alvos.length ? alvos : CB.inimAtivos()).filter(x => x.lado === 'inim' || !CB.eHeroi(x) && x.lado === 'inim');
        if (m.alvos >= 99) lista = CB.inimAtivos();
        lista = lista.filter(x => x.pv > 0).slice(0, maxAlvos >= 99 ? 99 : maxAlvos);
        if (m.so) lista = lista.filter(x => x.tipo === m.so);
        if (!lista.length) { CB.log('A magia não encontra alvo válido.'); break; }
        if (m.conc) CB.iniciarConcentracao(h, id);
        for (const al of lista) {
          const grave = m.cond && ['paralisado', 'banido', 'atordoado', 'incapacitado', 'dominado'].includes(m.cond[0]);
          const s = CB.salvaguarda(al, m.sv, cd, { magia: 1, grave, cond: m.cond && m.cond[0] });
          if (m.d) {
            let v = rolarDano(dadosDano(m.d, extraD));
            if (m.d2) v += rolarDano(`${m.d2[0]}d${m.d2[1]}`);
            if (s.ok) v = (m.meia || (m.nv === 0 && h.classe === 'mago' && h.nivel >= 6)) ? Math.floor(v / 2) : 0;
            if (v) { const ap = CB.dano(al, v, m.t, { fonte: h, magico: true }); CB.log(`${CB.nome(al)} sofre ${ap}.`); }
          }
          if (m.cond && !s.ok && al.pv > 0) {
            const [cid, dur, svRep] = m.cond;
            const extra = m.conc ? { conc: h.id } : {};
            if (cid === 'banido' && al.chefe) { CB.log(`${al.n} é forte demais para ser banido.`); continue; }
            if (cid === 'incapacitado' && id === 'padrao_hipnotico') extra.ateDano = 1;
            if (CB.addCond(al, cid, dur, svRep, svRep ? cd : undefined, extra)) CB.log(`${CB.nome(al)}: ${SRD.cond[cid].n.toLowerCase()}.`, 'bom');
          }
        }
        break;
      }
      case 'auto': {
        const qtd = (m.qtd || 1) + (m.up && m.up.qtd ? m.up.qtd * acima : 0);
        const lista = alvos.length ? alvos : CB.inimAtivos();
        for (let i = 0; i < qtd; i++) {
          const al = op.espalhar ? CB.inimAtivos()[i % CB.inimAtivos().length] : (lista.find(x => x.pv > 0) || CB.inimAtivos()[0]);
          if (!al) break;
          const v = rolarDano(`1d${m.d[1]}`) + (m.b || 0);
          CB.dano(al, v, m.t, { fonte: h, magico: true });
          CB.log(`Um dardo atinge ${CB.nome(al)}: ${v}.`, 'bom');
        }
        break;
      }
      case 'cura': {
        const lista = m.alvo === 'aliados' ? CB.grupoCB().filter(x => CB.vivo(x)).slice(0, 6) : (alvos.length ? alvos : [h]);
        for (const al of lista) {
          let v = U.rolar(`${m.d[0] + extraD}d${m.d[1]}`).total + modC;
          if (h.classe === 'clerigo') v += 2 + nv;
          const c = CB.curar(al, v, h);
          CB.log(`${CB.nome(al)} recupera ${c} PV.`, 'bom');
          if (h.classe === 'clerigo' && h.nivel >= 6 && al !== h) CB.curar(h, 2 + nv, h);
        }
        break;
      }
      case 'buff': {
        const ef = m.efeito;
        const maxA = (m.alvos || 1) + (m.up && m.up.alvos ? m.up.alvos * acima : 0);
        let lista = m.alvo === 'si' ? [h] : (alvos.length ? alvos : [h]);
        if (m.alvo === 'aliados') lista = (alvos.length ? alvos : CB.grupoCB().filter(x => CB.depe(x))).slice(0, maxA);
        if (m.conc) CB.iniciarConcentracao(h, id);
        for (const al of lista) {
          if (ef === 'armadura_arcana') { if (CB.eHeroi(al)) al.armaduraArcana = true; CB.log(`${CB.nome(al)} fica protegido pela Armadura Arcana.`, 'bom'); continue; }
          const dur = ef === 'escudo' ? 1 : 10;
          CB.addCond(al, ef === 'invisivel_maior' ? 'invisivel_maior' : ef, dur, undefined, undefined, m.conc ? { conc: h.id } : {});
          if (!SRD.cond[ef] && ef === 'invisivel_maior') { /* coberto por invisivel */ }
          CB.log(`${CB.nome(al)}: ${(SRD.cond[ef] || { n: m.n }).n}.`, 'bom');
        }
        break;
      }
      case 'sono': {
        let pool = U.rolar(`${m.d[0] + (m.up ? m.up.d * acima : 0)}d${m.d[1]}`).total;
        CB.log(`Sono: ${pool} pontos de vida de inimigos.`);
        const lista = CB.inimAtivos().filter(x => !['morto-vivo', 'constructo', 'aspecto', 'imperador'].includes(x.tipo) && !(x.cimu || []).includes('adormecido') && !CB.tem(x, 'adormecido')).sort((a, b) => a.pv - b.pv);
        for (const al of lista) { if (al.pv > pool) break; pool -= al.pv; CB.addCond(al, 'adormecido', 10); CB.log(`${al.n} adormece.`, 'bom'); }
        break;
      }
      case 'marca': {
        const al = alvos[0] || CB.inimAtivos()[0];
        CB.iniciarConcentracao(h, id);
        CB.st.marcas[h.id] = { alvo: al ? al.uid : null, d: `${m.d[0]}d${m.d[1]}`, t: m.t, magia: id };
        if (al) { CB.addCond(al, 'marcado', 100, undefined, undefined, { conc: h.id }); CB.log(`${al.n} está marcado.`); }
        break;
      }
      case 'invocar': {
        const d = `${m.d[0] + Math.floor(acima / 2)}d${m.d[1]}`;
        CB.st.armasEsp[h.id] = { d };
        const al = alvos[0] || CB.inimAtivos()[0];
        if (al) {
          const r = CB.rolarAtaque(h, al, atk, { dist: 1 });
          if (r.acerto) { const v = U.rolar(d, { crit: r.crit }).total + modC; CB.dano(al, v, 'ener', { fonte: h, magico: true }); CB.log(`A Arma Espiritual acerta ${al.n}: ${v}.`, 'bom'); } else CB.log('A Arma Espiritual erra.');
        }
        break;
      }
      case 'dot': {
        CB.iniciarConcentracao(h, id);
        const dado = `${m.d[0] + extraD}d${m.d[1]}`;
        const dot = { dono: h.id, magia: id, sv: m.sv, cd, d: dado, t: m.t, meia: m.meia, aoe: m.aoe, alvo: (alvos[0] || CB.inimAtivos()[0] || {}).uid };
        CB.st.dots.push(dot);
        CB.aplicarDot(h, dot);
        break;
      }
      case 'aura': {
        CB.iniciarConcentracao(h, id);
        CB.st.auras.push({ dono: h.id, n: m.n, sv: m.sv, cd, d: `${m.d[0] + extraD}d${m.d[1]}`, t: m.t, meia: m.meia });
        CB.log('Espíritos envolvem o grupo como uma muralha de luz.', 'bom');
        break;
      }
      case 'estabilizar': {
        const al = alvos[0];
        if (al && CB.eHeroi(al) && al.pv <= 0 && !al.caiuMorto) { al.estabilizado = true; CB.log(`${al.nome} está estável.`, 'bom'); }
        break;
      }
      case 'restaurar': {
        const al = alvos[0] || h;
        const tira = ['envenenado', 'amedrontado', 'cego', 'faminto', 'envelhecido', 'paralisado'].filter(c => CB.tem(al, c));
        tira.forEach(c => CB.tira(al, c));
        CB.log(tira.length ? `${CB.nome(al)} se livra de ${tira.map(c => SRD.cond[c].n.toLowerCase()).join(', ')}.` : 'Nada a curar.', 'bom');
        break;
      }
      case 'reviver': {
        const al = alvos[0];
        if (al && CB.eHeroi(al) && al.caiuMorto) { al.caiuMorto = false; al.pv = 1; al.morte = { s: 0, f: 0 }; CB.log(`${al.nome} volta a respirar!`, 'crit'); }
        break;
      }
      default: CB.log('Nada acontece.'); break;
    }
  },
  aplicarDot(h, dot) {
    const m = SRD.magias[dot.magia];
    const lista = dot.aoe ? CB.inimAtivos() : [CB.acharAlvo(dot.alvo)].filter(x => x && x.pv > 0);
    if (!lista.length && !dot.aoe) { const novo = CB.inimAtivos()[0]; if (!novo) return; dot.alvo = novo.uid; lista.push(novo); }
    for (const al of lista) {
      const s = CB.salvaguarda(al, dot.sv, dot.cd, { magia: 1 });
      let v = U.rolar(dot.d).total;
      if (s.ok) v = dot.meia ? Math.floor(v / 2) : 0;
      if (v) { const ap = CB.dano(al, v, dot.t, { fonte: h, magico: true }); CB.log(`${m.n} atinge ${al.n}: ${ap}.`); }
    }
  },
  dotsDoConjurador(h) {
    for (const dot of CB.st.dots.filter(d => d.dono === h.id)) CB.aplicarDot(h, dot);
  },

  /* ---------- Inteligência dos inimigos e aliados ---------- */
  escolherAlvo(m, atk) {
    const inimigos = CB.inimigosDe(m).filter(x => CB.depe(x) && !CB.tem(x, 'banido'));
    if (!inimigos.length) return null;
    let cand = inimigos;
    if (m.lado === 'inim' && atk && !atk.dist && atk.a !== undefined) {
      const frente = inimigos.filter(x => !CB.eHeroi(x) || x.pos === 'frente');
      if (frente.length) cand = frente;
    }
    /* preferência: quem está mais ferido, com ruído; chefes gostam de conjuradores */
    const peso = x => {
      let p = 1 + Math.random() * 2;
      const fr = (x.pv || 0) / CB.pvMax(x);
      p += (1 - fr) * 2;
      if (m.chefe && CB.eHeroi(x) && SRD.classes[x.classe].conj) p += 1;
      if (CB.tem(x, 'descuidado')) p += 1.5;
      if (CB.tem(x, 'invisivel') || CB.tem(x, 'invisivel_maior')) p -= 1.5;
      return p;
    };
    return cand.slice().sort((a, b) => peso(b) - peso(a))[0];
  },
  turnoIA(m) {
    const st = CB.st;
    if (m.lado === 'alia' && !CB.inimAtivos().length) return;
    const inimigos = CB.inimigosDe(m);
    if (!inimigos.length) return;
    /* curar aliado ferido */
    const cura = m.ac.find(a => a.cura && (!a.rec || m.rec[a.n]));
    const aliadoFerido = [m, ...CB.aliadosDe(m)].filter(x => CB.vivo(x) && x.pv / CB.pvMax(x) < 0.45).sort((a, b) => a.pv / CB.pvMax(a) - b.pv / CB.pvMax(b))[0];
    const caidoAliado = m.lado === 'alia' ? CB.heroisCB().find(x => x.pv <= 0 && !x.caiuMorto) : null;
    if (cura && (caidoAliado || aliadoFerido) && (cura.si ? m.pv / m.pvMax < 0.45 : true)) {
      const al = cura.si ? m : (caidoAliado || aliadoFerido);
      if (cura.rec) m.rec[cura.n] = false;
      const v = CB.curar(al, U.rolar(cura.cura).total, m);
      CB.log(`${m.n} usa ${cura.n} em ${CB.nome(al)}: +${v} PV.`, m.lado === 'alia' ? 'bom' : 'mau');
      CB.recarregar(m);
      return;
    }
    /* habilidade de recarga disponível */
    const especiais = m.ac.filter(a => a.rec && m.rec[a.n] && !a.cura);
    const usarEspecial = especiais.length && (Math.random() < 0.75 || inimigos.length >= 3);
    if (usarEspecial) {
      const a = U.pick(especiais);
      m.rec[a.n] = false;
      CB.usarAtaqueMonstro(m, a);
    } else {
      const nomes = m.multi && m.multi.length ? m.multi : [m.ac.filter(a => !a.rec && !a.cura)[0] ? m.ac.filter(a => !a.rec && !a.cura)[0].n : m.ac[0].n];
      for (const n of nomes) {
        if (st.fim || !CB.inimigosDe(m).length) break;
        const a = m.ac.find(x => x.n === n) || m.ac[0];
        CB.usarAtaqueMonstro(m, a);
      }
    }
    CB.recarregar(m);
  },
  recarregar(m) {
    for (const a of m.ac) if (a.rec && !m.rec[a.n] && U.r(6) >= a.rec) m.rec[a.n] = true;
  },
  /* ação lendária: depois do turno de um herói, chefes com lendRest atacam uma vez */
  acoesLendarias() {
    for (const m of CB.inimAtivos()) {
      if (!m.lend || m.lendRest <= 0 || CB.incap(m)) continue;
      if (Math.random() < 0.6) {
        m.lendRest--;
        const a = (m.ac.find(x => x.n === (m.multi || [])[0]) || m.ac.find(x => x.a !== undefined)) || m.ac[0];
        CB.log(`Ação lendária de ${m.n}.`, 'chefe');
        CB.usarAtaqueMonstro(m, a);
        if (CB.st.fim) return;
      }
    }
  },
  usarAtaqueMonstro(m, a) {
    const dmgB = m.dmgB || 0;
    const escala = v => Math.max(1, Math.round((v + dmgB) * (m.dmgF || 1)));
    if (a.inv) { CB.invocar(m, a.inv); return; }
    if (a.cura) { const v = CB.curar(m, U.rolar(a.cura).total, m); CB.log(`${m.n} usa ${a.n}: +${v} PV.`, 'mau'); return; }
    if (a.auto) {
      const alvo = CB.escolherAlvo(m, a); if (!alvo) return;
      const v = escala(U.rolar(a.d).total);
      CB.log(`${m.n} usa ${a.n} em ${CB.nome(alvo)}.`, 'mau');
      CB.dano(alvo, v, a.t, { fonte: m });
      CB.log(`${CB.nome(alvo)} sofre ${v}.`, 'mau');
      return;
    }
    if (a.sv) {
      const n = a.alvos >= 99 ? 99 : (a.alvos || 1);
      let lista = CB.inimigosDe(m).filter(x => CB.depe(x));
      lista = U.embaralha(lista).slice(0, n);
      CB.log(`${m.n} usa ${a.n}!`, m.lado === 'inim' ? 'chefe' : 'bom');
      for (const alvo of lista) {
        const cd = a.cd + (m.cdB || 0);
        const s = CB.salvaguarda(alvo, a.sv, cd, { magia: a.magia, cond: a.c && a.c[0], tipo: a.t, grave: a.c && ['atordoado', 'paralisado'].includes(a.c[0]) });
        if (a.d) {
          let v = escala(U.rolar(a.d).total);
          const evasao = CB.eHeroi(alvo) && a.sv === 'des' && ((alvo.classe === 'monge' || alvo.classe === 'ladino') && alvo.nivel >= 7);
          if (s.ok) v = evasao ? 0 : (a.meia ? Math.floor(v / 2) : 0);
          else if (evasao && a.meia) v = Math.floor(v / 2);
          if (v) { const ap = CB.dano(alvo, v, a.t, { fonte: m }); CB.log(`${CB.nome(alvo)} sofre ${ap}.`, 'mau'); }
        }
        if (a.c && !s.ok && CB.vivo(alvo)) { if (CB.addCond(alvo, a.c[0], a.c[1] || 1, a.c[2], a.c[2] ? (a.c[3] || cd) : undefined)) CB.log(`${CB.nome(alvo)}: ${SRD.cond[a.c[0]].n.toLowerCase()}.`, 'mau'); }
      }
      return;
    }
    const alvo = CB.escolherAlvo(m, a);
    if (!alvo) return;
    const r = CB.rolarAtaque(m, alvo, a.a + (m.atkB || 0), { dist: a.dist });
    if (!r.acerto) { CB.log(`${m.n} ataca ${CB.nome(alvo)} com ${a.n}: ${r.total} contra CA ${r.ca} — erra.`); return; }
    let v = escala(U.rolar(a.d, { crit: r.crit }).total);
    if (CB.eHeroi(alvo) && alvo.classe === 'ladino' && alvo.nivel >= 5 && alvo.esquivaUsada !== CB.st.rodada && alvo.pv > 0) { alvo.esquivaUsada = CB.st.rodada; v = Math.floor(v / 2); CB.log(`${alvo.nome} usa a Esquiva Sobrenatural.`); }
    let ap = CB.dano(alvo, v, a.t, { crit: r.crit, fonte: m });
    for (const x of a.x || []) ap += CB.dano(alvo, escala(U.rolar(x.d, { crit: r.crit }).total), x.t, { fonte: m });
    if (a.vsDominado && CB.tem(alvo, 'dominado')) ap += CB.dano(alvo, escala(U.rolar(a.vsDominado).total), a.t, { fonte: m });
    if (m.drena && ap > 0) { const c = CB.curar(m, Math.round(ap * m.drena), m); if (c) CB.log(`${m.n} se alimenta: +${c} PV.`, 'mau'); }
    CB.log(`${m.n} ${r.crit ? 'acerta em CRÍTICO' : 'acerta'} ${CB.nome(alvo)} com ${a.n}: ${ap} de dano.`, m.lado === 'alia' ? 'bom' : (r.crit ? 'crit_mau' : 'mau'));
    if (a.c && CB.vivo(alvo) && CB.depe(alvo)) {
      const [cid, dur, sv, cd] = a.c;
      let aplica = true;
      if (sv) aplica = !CB.salvaguarda(alvo, sv, cd + (m.cdB || 0), { cond: cid, tipo: a.t }).ok;
      if (aplica && CB.addCond(alvo, cid, dur || 1, cid === 'paralisado' || cid === 'contido' || cid === 'afogando' ? sv : undefined, cd)) CB.log(`${CB.nome(alvo)}: ${SRD.cond[cid].n.toLowerCase()}.`, 'mau');
    }
  },
  acaoDominado(h) {
    const aliados = CB.heroisCB().filter(x => x !== h && CB.depe(x));
    const alvo = aliados.length ? U.pick(aliados) : null;
    CB.log(`${h.nome} está dominado e ataca os próprios companheiros!`, 'mau');
    if (alvo) {
      const w = CB.infoArma(h, 'arma');
      const r = CB.rolarAtaque(h, alvo, CB.bonusAtaqueArma(h, w), { dist: w.dist });
      if (r.acerto) { const v = U.rolar(w.d, { crit: r.crit }).total + (w.forma ? 0 : H.mod(h, w.atr)); CB.dano(alvo, v, w.t, { crit: r.crit }); CB.log(`${h.nome} fere ${alvo.nome}: ${v}.`, 'mau'); }
      else CB.log(`${h.nome} erra ${alvo.nome}.`);
    }
  },

  /* ---------- Fim ---------- */
  verificarFim() {
    const st = CB.st;
    if (!st || st.fim) return true;
    if (!CB.inimAtivos().length) { CB.encerrar('vitoria'); return true; }
    const de_pe = CB.heroisCB().filter(h => h.pv > 0 && !h.caiuMorto);
    const npcDePe = CB.st.npc.filter(m => m.pv > 0);
    if (!de_pe.length && !npcDePe.length) { CB.encerrar('derrota'); return true; }
    return false;
  },
  encerrar(res) {
    const st = CB.st;
    st.fim = res;
    st.aguardando = null;
    if (res === 'vitoria') {
      let xp = 0, ouro = 0;
      for (const m of st.inim) {
        if (m.invocado) continue;
        xp += Math.round((SRD.xpND[m.nd] || 0) * (m.xpF || 1));
        if (m.ouro) ouro += U.rolar(m.ouro, { mudo: 1 }).total;
      }
      const herois = CB.heroisCB().filter(h => !h.caiuMorto);
      st.xp = herois.length ? Math.round(xp / herois.length) : 0;
      st.ouro = ouro;
      darXP(st.xp, herois);
      G.estat.vitorias++;
      /* o Bestiário (js/biblioteca_2.js) anota cada inimigo que caiu nesta luta vencida */
      if (typeof BESTIARIO !== 'undefined') { try { BESTIARIO.registrar(st); } catch (e) { console.error(e); } }
      /* o saque fica nos corpos até o grupo decidir (dividir, um revista, queimar ou deixar) */
      const nds = st.inim.filter(m => !m.invocado).map(m => U.ndNum(m.nd));
      const tier = Math.max(...nds, 0) < 2 ? 1 : Math.max(...nds) < 5 ? 2 : Math.max(...nds) < 11 ? 3 : 4;
      if (typeof SAQUE !== 'undefined') SAQUE.preparar(st, BOLSO.pc(ouro), tier);
      else BOLSO.dividir(BOLSO.pc(ouro), herois);
      CB.log(`Vitória. ${st.xp} XP para cada herói.`, 'sis');
    } else if (res === 'fuga') CB.log('Vocês escaparam.', 'sis');
    else CB.log('O grupo caiu.', 'morte');
    /* limpeza */
    for (const h of CB.heroisCB()) {
      h.conds = (h.conds || []).filter(c => !c.cb);
      h.forma = null;
      if (h.frenesi) { h.frenesi = false; aplicarCondicao(h, 'exausto', 0); }
      h.esquivaUsada = false;
      if (res !== 'derrota' && h.pv <= 0 && !h.caiuMorto) { h.pv = 1; h.morte = { s: 0, f: 0 }; }
    }
    st.caidos = CB.heroisCB().filter(h => h.caiuMorto).map(h => h.id);
  }
};

/* Depois de cada ação do herói a interface chama isto para as ações lendárias */
function depoisDaAcaoHeroi() {
  if (!CB.st || CB.st.fim) return;
  CB.acoesLendarias();
  CB.verificarFim();
}
