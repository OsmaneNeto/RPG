/* Crônicas de Vaelmor — motor: estado, dados, ficha, testes, efeitos, condições, descanso, níveis e salvamento. */
'use strict';

let G = null;               // estado da campanha
const SAVE_PREFIXO = 'vaelmor.save.';
const VERSAO_SAVE = 1;

/* ---------- Utilidades ---------- */
const U = {
  r: n => Math.floor(Math.random() * n) + 1,
  d20: () => U.r(20),
  mod: v => Math.floor((v - 10) / 2),
  sinal: n => (n >= 0 ? '+' : '−') + Math.abs(n),
  clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
  esc: s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  uid: () => Math.random().toString(36).slice(2, 9),
  pick: a => a[Math.floor(Math.random() * a.length)],
  embaralha: a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; },
  peso: lista => { const tot = lista.reduce((s, x) => s + (x.p || 1), 0); let r = Math.random() * tot; for (const x of lista) { r -= (x.p || 1); if (r <= 0) return x; } return lista[lista.length - 1]; },
  /* rola "2d6+3", devolve {total, dados, texto} */
  rolar(expr, opts = {}) {
    const s = String(expr).replace(/\s/g, '');
    if (/^\d+$/.test(s)) return { total: +s, dados: [], texto: s };
    const m = s.match(/^(\d*)d(\d+)([+-]\d+)?$/);
    if (!m) return { total: 0, dados: [], texto: s };
    let n = +(m[1] || 1) * (opts.crit ? 2 : 1);
    const f = +m[2], b = +(m[3] || 0);
    const dados = [];
    for (let i = 0; i < n; i++) {
      let v = U.r(f);
      if (opts.rerrola && v <= 2) v = U.r(f);
      if (opts.minimo && v < opts.minimo) v = opts.minimo;
      dados.push(v);
    }
    const total = Math.max(0, dados.reduce((a, c) => a + c, 0) + b + (opts.soma || 0));
    return { total, dados, texto: `${n}d${f}${b ? U.sinal(b) : ''}` };
  },
  media(expr) { const m = String(expr).match(/^(\d*)d(\d+)([+-]\d+)?$/); if (!m) return +expr || 0; return Math.floor(+(m[1] || 1) * (+m[2] + 1) / 2 + +(m[3] || 0)); },
  /* "1/4" -> 0.25 sem eval (a Content-Security-Policy do index.html proíbe eval) */
  ndNum: nd => { const m = /^\s*(\d+)\s*\/\s*(\d+)\s*$/.exec(String(nd)); return m ? +m[1] / +m[2] : +nd; },
  lista: nomes => nomes.length <= 1 ? (nomes[0] || '') : nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1]
};

/* ---------- Estado inicial ---------- */
function novoJogo(herois, opcoes = {}) {
  G = {
    v: VERSAO_SAVE, id: U.uid(), criado: Date.now(), nome: opcoes.nome || 'Crônica sem nome',
    dificuldade: opcoes.dificuldade || 'padrao', // narrativa | padrao | implacavel
    dia: 1, herois, mortos: [], grupo: herois.map(h => h.id), local: 'vau_lapides',
    flags: {}, cont: {}, missoes: {}, rep: { ferro: 0, vida: 0, memoria: 0, veu: 0, sino: 0, povo: 0, igreja: 0 },
    aspectos: Object.fromEntries(Object.keys(C.ASPECTOS).map(k => [k, 'vivo'])),
    imperadores: Object.fromEntries(Object.keys(C.IMPERIOS).map(k => [k, 'reina'])),
    sino: 0, descobertos: {}, visitados: {}, usados: {}, eventosVistos: {}, rumoresOuvidos: {}, aliados: [],
    contratos: {}, contratoAtivo: [], masmorras: {}, log: [], cena: null, combate: null, masmorra: null, final: null,
    estat: { vitorias: 0, mortes: 0, dias: 0, ouroGanho: 0, monstros: 0 }
  };
  limparLocaisDin();
  for (const [id, l] of Object.entries(LOCAIS)) if (l.conhecido) G.descobertos[id] = 1;
  G.cenasDin = {}; G.locaisDin = {}; G.ciclo = opcoes.ciclo || 0;
  G.furtos = []; G.pedidos = []; G.descontos = {}; G.rastro = []; G.viagens = [];
  herois.forEach(h => { h.local = G.local; aprontarBagagem(h); });
  if (typeof ERMOS !== 'undefined' && ERMOS.gerar) { try { ERMOS.gerar(G.id); } catch (e) { console.error(e); } }
  registrar(`Dia 1. ${U.lista(herois.map(h => h.nome))} chega${herois.length > 1 ? 'm' : ''} a Vau-das-Lápides.`);
  return G;
}

function registrar(txt, tipo = 'n') {
  G.log.push({ d: G.dia, t: txt, k: tipo });
  if (G.log.length > 600) G.log.splice(0, G.log.length - 600);
}

/* ---------- Heróis e ficha ---------- */
const H = {
  porId: id => G.herois.find(h => h.id === id),
  grupo: () => G.grupo.map(H.porId).filter(h => h && !h.morto),
  ativos: () => H.grupo().filter(h => h.pv > 0),
  todos: () => G.herois.filter(h => !h.morto),
  prof: h => Math.ceil(h.nivel / 4) + 1,
  dons: h => (h.dons || []).map(id => SRD.efeitos[id]).filter(Boolean),
  equipados: h => Object.values(h.eq || {}).flat().filter(Boolean).map(id => SRD.itens[id]).filter(Boolean),
  atr(h, a) {
    let v = h.at[a];
    for (const fonte of [...H.dons(h), ...H.equipados(h)]) if (fonte.at && fonte.at[a]) v += fonte.at[a];
    const max = H.dons(h).some(d => d.coroa) ? 22 : 20;
    return Math.min(v, Math.max(max, h.at[a]));
  },
  mod: (h, a) => U.mod(H.atr(h, a)),
  pvMax(h) {
    const cls = SRD.classes[h.classe];
    const raca = SRD.racas[h.raca];
    let pv = h.pvBase + H.mod(h, 'con') * h.nivel;
    if (raca.pvNivel) pv += h.nivel;
    if (h.classe === 'feiticeiro') pv += h.nivel;
    pv = Math.max(h.nivel, pv) + (cls ? 0 : 0);
    /* exaustão 4 ou mais (SRD): PV máximos pela metade */
    return (h.exaustao || 0) >= 4 ? Math.max(1, Math.floor(pv / 2)) : pv;
  },
  temArmadura: h => !!(h.eq && h.eq.armadura),
  ca(h) {
    const des = H.mod(h, 'des');
    const arm = h.eq && h.eq.armadura ? SRD.itens[h.eq.armadura] : null;
    const esc = h.eq && h.eq.escudo ? SRD.itens[h.eq.escudo] : null;
    let ca;
    if (arm) {
      const dmax = arm.tipo === 'leve' ? 99 : arm.tipo === 'media' ? 2 : 0;
      ca = arm.ca + Math.min(des, dmax);
    } else {
      ca = 10 + des;
      if (h.classe === 'barbaro') ca = Math.max(ca, 10 + des + H.mod(h, 'con'));
      if (h.classe === 'monge' && !esc) ca = Math.max(ca, 10 + des + H.mod(h, 'sab'));
      if (h.classe === 'feiticeiro') ca = Math.max(ca, 13 + des);
      if (h.classe === 'bruxo' && h.nivel >= 2) ca = Math.max(ca, 13 + des);
      if (h.armaduraArcana) ca = Math.max(ca, 13 + des);
    }
    if (esc) ca += esc.ca;
    if (arm && h.estilos && h.estilos.includes('defesa')) ca += 1;
    for (const f of [...H.equipados(h).filter(i => i.k === 'acessorio'), ...H.dons(h)]) if (f.ca) ca += f.ca;
    return ca;
  },
  proficienteArma(h, id) {
    const it = SRD.itens[id]; if (!it) return false;
    const base = it.base ? SRD.itens[it.base] : it;
    const baseId = it.base || id;
    const cls = SRD.classes[h.classe], raca = SRD.racas[h.raca];
    return cls.armas.includes(base.cat) || cls.armas.includes(baseId) || (raca.armas || []).includes(baseId);
  },
  proficienteArmadura(h, id) {
    const it = SRD.itens[id]; if (!it) return true;
    const tipo = it.k === 'escudo' ? 'escudo' : it.tipo;
    return SRD.classes[h.classe].arm.includes(tipo);
  },
  periciaBonus(h, per) {
    const p = SRD.pericias[per];
    let b = H.mod(h, p.a);
    const prof = H.prof(h);
    if ((h.aptidao || []).includes(per)) b += prof * 2;
    else if ((h.pericias || []).includes(per)) b += prof;
    else if (h.classe === 'bardo' && h.nivel >= 2) b += Math.floor(prof / 2);
    else if (h.classe === 'guerreiro' && h.nivel >= 7 && ['for', 'des', 'con'].includes(p.a)) b += Math.ceil(prof / 2);
    /* efeitos permanentes que pesam em perícias (ex.: marca de ladrão) */
    for (const d of h.dons || []) { const e = SRD.efeitos[d]; if (e && e.penaPer && e.penaPer[per]) b += e.penaPer[per]; }
    return b;
  },
  svBonus(h, a) {
    let b = H.mod(h, a);
    if (SRD.classes[h.classe].sv.includes(a)) b += H.prof(h);
    for (const f of [...H.dons(h), ...H.equipados(h).filter(i => i.k === 'acessorio')]) {
      if (f.sv) b += f.sv;
      if (f.svAtr && f.svAtr[a]) b += f.svAtr[a];
    }
    return b;
  },
  vantPericia(h, per) {
    if ([...H.dons(h), ...H.equipados(h)].some(f => (f.vantPer || []).includes(per))) return true;
    if (per === 'sobrevivencia' && h.classe === 'patrulheiro') return true;
    if (per === 'furtividade' && h.classe === 'ladino' && h.nivel >= 9) return true;
    return false;
  },
  desvPericia(h, per) {
    if (per === 'furtividade' && h.eq && h.eq.armadura && SRD.itens[h.eq.armadura].furt) return true;
    return (h.conds || []).some(c => ['envenenado', 'amedrontado'].includes(c.id));
  },
  conjAtr: h => SRD.classes[h.classe].conj || (h.truqueRaca ? 'int' : null),
  cdMagia(h) {
    const a = SRD.classes[h.classe].conj || 'int';
    let cd = 8 + H.prof(h) + H.mod(h, a);
    for (const f of H.equipados(h)) if (f.cdMagia) cd += f.cdMagia;
    if (h.classe === 'feiticeiro' && h.nivel >= 10) cd += 1;
    return cd;
  },
  atkMagia(h) {
    const a = SRD.classes[h.classe].conj || 'int';
    let b = H.prof(h) + H.mod(h, a);
    for (const f of H.equipados(h)) if (f.atkMagia) b += f.atkMagia;
    return b;
  },
  resistencias(h) {
    const r = new Set(SRD.racas[h.raca].res || []);
    if (h.raca === 'draconato' && h.ancestral) r.add(SRD.ancestrais[h.ancestral].t);
    for (const f of [...H.dons(h), ...H.equipados(h)]) (f.res || []).forEach(t => r.add(t));
    if (h.classe === 'bruxo' && h.nivel >= 10) r.add('necro');
    return r;
  },
  imunidades(h) {
    const r = new Set();
    for (const f of H.dons(h)) (f.imuDano || []).forEach(t => r.add(t));
    if ((h.classe === 'monge' || h.classe === 'druida') && h.nivel >= 10) r.add('ven');
    return r;
  },
  imuCond(h) {
    const r = new Set();
    for (const f of H.dons(h)) (f.imuCond || []).forEach(t => r.add(t));
    if (h.classe === 'paladino' && h.nivel >= 7) r.add('dominado');
    if (h.classe === 'paladino' && h.nivel >= 10) r.add('amedrontado');
    if ((h.classe === 'monge' || h.classe === 'druida') && h.nivel >= 10) r.add('envenenado');
    return r;
  },
  slots(h) {
    const c = SRD.classes[h.classe];
    if (!c.slots) return [];
    const t = SRD.slots[c.slots][h.nivel - 1] || [];
    if (c.slots === 'pacto') return [t[0], t[1]]; // [quantidade, círculo]
    return t;
  },
  maxCirculo(h) {
    const c = SRD.classes[h.classe];
    if (!c.slots) return 0;
    if (c.slots === 'pacto') return H.slots(h)[1];
    return H.slots(h).length;
  },
  nPreparadas(h) {
    const c = SRD.classes[h.classe];
    if (c.tipoConj !== 'preparadas') return 0;
    const n = c.slots === 'meio' ? Math.floor(h.nivel / 2) : h.nivel;
    return Math.max(1, H.mod(h, c.conj) + n);
  },
  nConhecidas(h) { const t = SRD.conhecidas[h.classe]; return t ? t[h.nivel - 1] : 0; },
  nTruques(h) { const t = SRD.truques[h.classe]; return t ? t[h.nivel - 1] : 0; },
  magiasDisponiveis(h) {
    /* magias que o herói pode lançar agora: truques + preparadas/conhecidas + domínio */
    const ids = new Set([...(h.truques || []), ...(h.magias || [])]);
    const dom = SRD.classes[h.classe].dominio;
    if (dom) for (const [nv, lista] of Object.entries(dom)) if (h.nivel >= +nv) lista.forEach(m => ids.add(m));
    if (h.truqueRaca) ids.add(h.truqueRaca);
    if (h.raca === 'tiefling') ids.add('taumaturgia');
    return [...ids].filter(id => SRD.magias[id]);
  },
  listaMagiasClasse(h, nivelMax) {
    return Object.entries(SRD.magias).filter(([, m]) => m.cls.includes(h.classe) && m.nv >= 1 && m.nv <= nivelMax).map(([id]) => id);
  },
  armaPrincipal: h => (h.eq && h.eq.arma) || null,
  ataqueExtra(h) {
    const c = SRD.classes[h.classe];
    if (c.ataqueExtra && h.nivel >= c.ataqueExtra) return 2;
    if (h.classe === 'bruxo' && h.nivel >= 5 && h.pacto === 'lamina') return 2;
    return 1;
  },
  dadoArtesMarciais: h => (h.nivel >= 5 ? '1d6' : '1d4'),
  furtivo: h => Math.ceil(h.nivel / 2),
  inspiracaoDado: h => (h.nivel >= 10 ? 10 : h.nivel >= 5 ? 8 : 6),
  trevasTexto(t) {
    if (t >= 9) return 'Monstro';
    if (t >= 7) return 'Perdido';
    if (t >= 5) return 'Sombrio';
    if (t >= 3) return 'Manchado';
    if (t >= 1) return 'Marcado';
    return 'Íntegro';
  },
  xpProximo: h => SRD.XP[h.nivel] || null,
  podeSubir: h => h.nivel < SRD.NIVEL_MAX && h.xp >= SRD.XP[h.nivel],
  genero: (h, f) => ({ o: { m: 'o', f: 'a', n: 'e' }, ele: { m: 'ele', f: 'ela', n: 'elu' }, dele: { m: 'dele', f: 'dela', n: 'delu' } }[f] || {})[h.genero || 'n'] || ''
};

/* Recursos de classe por descanso */
function recursosMax(h) {
  const c = h.classe, n = h.nivel, r = {};
  if (c === 'barbaro') r.furia = n >= 6 ? 4 : n >= 3 ? 3 : 2;
  if (c === 'bardo') r.inspiracao = Math.max(1, H.mod(h, 'car'));
  if (c === 'clerigo' && n >= 2) r.canalizar = n >= 6 ? 2 : 1;
  if (c === 'clerigo' && n >= 10) r.intervencao = 1;
  if (c === 'druida' && n >= 2) r.forma = 2;
  if ((c === 'druida' || c === 'mago') && n >= 2) r.recuperacao = 1;
  if (c === 'guerreiro') { r.folego = 1; if (n >= 2) r.surto = 1; if (n >= 9) r.indomavel = 1; }
  if (c === 'monge' && n >= 2) r.ki = n;
  if (c === 'monge' && n >= 6) r.integridade = 1;
  if (c === 'paladino') { r.maos = 5 * n; if (n >= 3) r.canalizar = 1; }
  if (c === 'feiticeiro' && n >= 2) r.feiticaria = n;
  if (c === 'bruxo' && n >= 6) r.sorte = 1;
  if (h.raca === 'meioorc') r.implacavel = 1;
  if (h.raca === 'draconato') r.sopro = 1;
  if ((h.dons || []).includes('teimosia')) r.teimosia = 1;
  return r;
}
const RECARGA_CURTA = ['canalizar', 'forma', 'folego', 'surto', 'ki', 'sopro', 'sorte'];

function prepararHeroi(h) {
  h.pv = H.pvMax(h);
  h.pvTemp = 0;
  h.dv = h.nivel;
  h.rec = recursosMax(h);
  h.espacos = espacosMax(h);
  h.conds = h.conds || [];
  h.morte = { s: 0, f: 0 };
  return h;
}
function espacosMax(h) {
  const c = SRD.classes[h.classe];
  if (!c.slots) return [];
  if (c.slots === 'pacto') { const [q, nv] = H.slots(h); const arr = []; arr[nv - 1] = q; for (let i = 0; i < nv; i++) arr[i] = arr[i] || 0; return arr; }
  return H.slots(h).slice();
}

/* ---------- Condições fora de combate ---------- */
function aplicarCondicao(h, id, dur) {
  /* exaustão é em níveis (SRD): cada aplicação soma um */
  if (id === 'exausto') { h.exaustao = Math.min(6, (h.exaustao || 0) + 1); return true; }
  if (H.imuCond(h).has(id)) return false;
  if (id === 'dominado' && h.raca && SRD.racas[h.raca].vantCond && SRD.racas[h.raca].vantCond.includes('dominado') && U.d20() >= 11) return false;
  const atual = h.conds.find(c => c.id === id);
  if (atual) { atual.dur = Math.max(atual.dur || 0, dur || 0); return true; }
  h.conds.push({ id, dur: dur || 0 });
  return true;
}
const temCond = (h, id) => (h.conds || []).some(c => c.id === id);
const tiraCond = (h, id) => { h.conds = (h.conds || []).filter(c => c.id !== id); };

/* ---------- Testes ---------- */
function rolarD20(vant, desv, sortudo) {
  let a = U.d20(), b = U.d20();
  if (sortudo) { if (a === 1) a = U.d20(); if (b === 1) b = U.d20(); }
  if (vant && !desv) return { v: Math.max(a, b), dados: [a, b], modo: 'vant' };
  if (desv && !vant) return { v: Math.min(a, b), dados: [a, b], modo: 'desv' };
  return { v: a, dados: [a], modo: '' };
}

/* Teste de um herói: {per|atr|sv, cd, vant, desv}. Devolve {ok, total, d20, bonus, texto} */
function testeHeroi(h, te) {
  let bonus = 0, vant = !!te.vant, desv = !!te.desv, nome;
  if (te.per) {
    bonus = H.periciaBonus(h, te.per); nome = SRD.pericias[te.per].n;
    if (H.vantPericia(h, te.per)) vant = true;
    if (H.desvPericia(h, te.per)) desv = true;
  } else if (te.atr) {
    bonus = H.mod(h, te.atr); nome = 'Teste de ' + SRD.atr[te.atr];
    if (h.classe === 'barbaro' && te.atr === 'for' && temCond(h, 'furia')) vant = true;
    if ((h.conds || []).some(c => ['envenenado', 'amedrontado'].includes(c.id))) desv = true;
  } else {
    bonus = H.svBonus(h, te.sv); nome = 'Salvaguarda de ' + SRD.atr[te.sv];
    if (te.sv === 'des' && h.classe === 'barbaro' && h.nivel >= 2) vant = true;
    if (h.raca === 'gnomo' && ['int', 'sab', 'car'].includes(te.sv) && te.magia) vant = true;
  }
  if (G.flags._orientacao) { bonus += U.r(4); delete G.flags._orientacao; }
  if (G.flags._amizade && te.per && SRD.pericias[te.per].a === 'car') { vant = true; delete G.flags._amizade; }
  if (temCond(h, 'abencoado') && te.sv) bonus += U.r(4);
  /* exaustão (SRD): nível 1 dá desvantagem em testes de atributo; nível 3, também em salvaguardas */
  if ((h.exaustao || 0) >= (te.sv ? 3 : 1)) desv = true;
  /* inspiração dada por outro jogador na mesa: vantagem no próximo teste */
  let inspMesa = '';
  if (h.inspMesa && !te.semInsp && !(vant && !desv)) { vant = true; h.inspMesa = false; inspMesa = ' · inspiração da mesa'; }
  const r = rolarD20(vant, desv, SRD.racas[h.raca].sortudo);
  let total = r.v + bonus;
  let insp = '';
  if (total < te.cd && h.inspirado) { const d = U.r(h.inspirado); total += d; insp = ` + inspiração ${d}`; h.inspirado = 0; }
  const ok = te.cd ? total >= te.cd : true;
  return { ok, total, d20: r.v, dados: r.dados, modo: r.modo, bonus, nome, texto: `${nome}${inspMesa}: ${r.dados.join('/')}${r.modo === 'vant' ? ' (vantagem)' : r.modo === 'desv' ? ' (desvantagem)' : ''} ${U.sinal(bonus)}${insp} = ${total}${te.cd ? ` contra CD ${te.cd}` : ''}` };
}
function bonusTeste(h, te) {
  if (te.per) return H.periciaBonus(h, te.per);
  if (te.atr) return H.mod(h, te.atr);
  return H.svBonus(h, te.sv);
}

/* ---------- Condições narrativas ---------- */
function compara(a, op, b) {
  switch (op) { case '>=': return a >= b; case '<=': return a <= b; case '==': return a == b; case '>': return a > b; case '<': return a < b; default: return a >= b; } // eslint-disable-line eqeqeq
}
function estadoMissao(id) { const m = G.missoes[id]; return m ? m.estado : 'nova'; }
const pilaresCaidos = () => Object.values(G.imperadores).filter(v => v === 'morto').length;
const pilaresResolvidos = () => Object.values(G.imperadores).filter(v => v !== 'reina').length;
const aspectosResolvidos = () => Object.entries(G.aspectos).filter(([k, v]) => k !== 'esquecimento' && v !== 'vivo').length;

function cond(se, ctx = {}) {
  if (se == null) return true;
  if (Array.isArray(se)) return se.every(s => cond(s, ctx));
  const g = H.grupo();
  for (const [k, v] of Object.entries(se)) {
    switch (k) {
      case 'flag': if (!G.flags[v]) return false; break;
      case 'semFlag': if (G.flags[v]) return false; break;
      case 'cont': if (!compara(G.cont[v[0]] || 0, v[1], v[2])) return false; break;
      case 'missao':
        if (se.estado !== undefined && estadoMissao(v) !== se.estado) return false;
        if (se.etapa !== undefined && (!G.missoes[v] || G.missoes[v].etapa !== se.etapa || G.missoes[v].estado !== 'ativa')) return false;
        if (se.estado === undefined && se.etapa === undefined && estadoMissao(v) === 'nova') return false;
        break;
      case 'estado': case 'etapa': case 'v': break;
      case 'nivel': if (!g.some(h => h.nivel >= v)) return false; break;
      case 'ouro': if (BOLSO.grupoValor(g) < BOLSO.pc(v)) return false; break;
      case 'item': if (!temItem(v)) return false; break;
      case 'classe': if (!g.some(h => h.classe === v)) return false; break;
      case 'raca': if (!g.some(h => h.raca === v)) return false; break;
      case 'antecedente': if (!g.some(h => h.antecedente === v)) return false; break;
      case 'grupo': if (g.length < v[0] || g.length > v[1]) return false; break;
      case 'sino': if (G.sino < v) return false; break;
      case 'aspecto': if (se.v !== undefined ? G.aspectos[v] !== se.v : G.aspectos[v] === 'vivo') return false; break;
      case 'imp': if (se.v !== undefined ? G.imperadores[v] !== se.v : G.imperadores[v] === 'reina') return false; break;
      case 'rep': if (!compara(G.rep[v[0]] || 0, v[1], v[2])) return false; break;
      case 'trevas': if (!g.some(h => (h.trevas || 0) >= v)) return false; break;
      case 'aliado': if (!G.aliados.includes(v)) return false; break;
      case 'pessoal': { const d = ctx.dono ? H.porId(ctx.dono) : donoDoContexto(); if (!d || pessoalEtapa(d) !== v) return false; break; }
      case 'dia': if (G.dia < v) return false; break;
      case 'pilaresCaidos': if (pilaresCaidos() < v) return false; break;
      case 'aspectosResolvidos': if (aspectosResolvidos() < v) return false; break;
      case 'ou': if (!v.some(s => cond(s, ctx))) return false; break;
      case 'nao': if (cond(v, ctx)) return false; break;
      default: break;
    }
  }
  return true;
}
const pessoalEtapa = h => (h && typeof h.pessoalEtapa === 'number' ? h.pessoalEtapa : 0);
function donoDoContexto() { return G.cena && G.cena.dono ? H.porId(G.cena.dono) : null; }

/* ---------- Economia: moedas do SRD no bolso de cada herói ---------- */
/* 1 pl = 10 po; 1 po = 2 pe = 10 pp = 100 pc. Tudo é contado em peças de cobre (pc). */
const MOEDA = { pc: 1, pp: 10, pe: 50, po: 100, pl: 1000 };
const MOEDAS_ORDEM = ['pl', 'po', 'pe', 'pp', 'pc'];
const MOEDA_NOME = { pl: 'platina', po: 'ouro', pe: 'electro', pp: 'prata', pc: 'cobre' };
const BOLSO = {
  vazio: () => ({ pl: 0, po: 0, pe: 0, pp: 0, pc: 0 }),
  de(h) { if (!h.moedas) h.moedas = BOLSO.vazio(); return h.moedas; },
  pc: po => Math.round((+po || 0) * 100),
  valorMoedas: m => MOEDAS_ORDEM.reduce((s, k) => s + (m[k] || 0) * MOEDA[k], 0),
  valor: h => (h ? BOLSO.valorMoedas(BOLSO.de(h)) : 0),
  contagem: m => MOEDAS_ORDEM.reduce((s, k) => s + (m[k] || 0), 0),
  /* 50 moedas pesam 1 libra */
  peso: h => BOLSO.contagem(BOLSO.de(h)) / 50,
  /* "3 po, 5 pp e 2 pc" a partir de um valor em pc */
  texto(pc) {
    pc = Math.round(pc || 0);
    if (pc <= 0) return '0 pc';
    const po = Math.floor(pc / 100), pp = Math.floor((pc % 100) / 10), c = pc % 10;
    return U.lista([po ? po + ' po' : '', pp ? pp + ' pp' : '', c ? c + ' pc' : ''].filter(Boolean));
  },
  /* as moedas que a pessoa carrega, de verdade */
  moedasTexto(m) { const p = MOEDAS_ORDEM.filter(k => (m[k] || 0) > 0).map(k => `${m[k]} ${k}`); return p.length ? p.join(' · ') : 'bolso vazio'; },
  /* troco de comerciante: ouro, prata e cobre (ninguém dá platina ou electro de troco) */
  emMoedas(pc) { const m = BOLSO.vazio(); pc = Math.max(0, Math.round(pc)); m.po = Math.floor(pc / 100); pc %= 100; m.pp = Math.floor(pc / 10); m.pc = pc % 10; return m; },
  somar(h, m) { const b = BOLSO.de(h); for (const k of MOEDAS_ORDEM) b[k] = (b[k] || 0) + (m[k] || 0); },
  tirarMoedas(h, m) { const b = BOLSO.de(h); for (const k of MOEDAS_ORDEM) if ((b[k] || 0) < (m[k] || 0)) return false; for (const k of MOEDAS_ORDEM) b[k] -= (m[k] || 0); return true; },
  receber(h, pc) { if (h && pc > 0) BOLSO.somar(h, BOLSO.emMoedas(pc)); },
  /* paga com as moedas do bolso: primeiro as maiores que cabem na conta, depois a menor moeda que cobre o resto, e recebe o troco */
  pagar(h, pc) {
    pc = Math.round(pc);
    if (pc <= 0) return true;
    if (!h || BOLSO.valor(h) < pc) return false;
    const b = BOLSO.de(h);
    let resto = pc;
    for (const k of MOEDAS_ORDEM) { const n = Math.min(b[k] || 0, Math.floor(resto / MOEDA[k])); b[k] -= n; resto -= n * MOEDA[k]; }
    if (resto > 0) {
      for (const k of MOEDAS_ORDEM.slice().reverse()) if ((b[k] || 0) > 0 && MOEDA[k] >= resto) { b[k]--; BOLSO.receber(h, MOEDA[k] - resto); resto = 0; break; }
    }
    return resto === 0;
  },
  grupoValor: lista => (lista || H.grupo()).reduce((s, h) => s + BOLSO.valor(h), 0),
  /* ganho dividido em partes iguais; o que sobra vai moeda a moeda */
  dividir(pc, lista) {
    lista = (lista || H.grupo()).filter(Boolean);
    pc = Math.round(pc);
    if (!lista.length || pc <= 0) return [];
    const parte = Math.floor(pc / lista.length), resto = pc - parte * lista.length;
    return lista.map((h, i) => { const v = parte + (i < resto ? 1 : 0); BOLSO.receber(h, v); return { h, v }; });
  },
  /* moedas achadas (saque) divididas por tipo; as que sobram vão em rodízio */
  dividirMoedas(m, lista) {
    lista = (lista || H.grupo()).filter(Boolean);
    if (!lista.length) return [];
    const partes = lista.map(() => BOLSO.vazio());
    let giro = Math.floor(Math.random() * lista.length);
    for (const k of MOEDAS_ORDEM) {
      const n = m[k] || 0, base = Math.floor(n / lista.length);
      partes.forEach(p => { p[k] += base; });
      for (let i = 0; i < n - base * lista.length; i++) { partes[giro % lista.length][k]++; giro++; }
    }
    return lista.map((h, i) => { BOLSO.somar(h, partes[i]); return { h, m: partes[i], v: BOLSO.valorMoedas(partes[i]) }; });
  },
  /* cobra uma conta do grupo: primeiro de quem foi indicado, depois dos mais ricos */
  cobrar(pc, lista, primeiro) {
    lista = (lista || H.grupo()).filter(Boolean);
    pc = Math.round(pc);
    const ordem = (primeiro && lista.includes(primeiro) ? [primeiro] : []).concat(lista.filter(h => h !== primeiro).sort((a, b) => BOLSO.valor(b) - BOLSO.valor(a)));
    let falta = pc;
    const pagos = [];
    for (const h of ordem) {
      if (falta <= 0) break;
      const v = Math.min(falta, BOLSO.valor(h));
      if (v > 0 && BOLSO.pagar(h, v)) { falta -= v; pagos.push({ h, v }); }
    }
    return { pagos, falta };
  },
  /* racha a conta em partes iguais; quem não alcança a sua parte, os outros completam */
  rachar(pc, lista) {
    lista = (lista || H.grupo()).filter(Boolean);
    pc = Math.round(pc);
    if (!lista.length) return { pagos: [], falta: pc };
    const parte = Math.ceil(pc / lista.length);
    const pagos = [];
    let falta = pc;
    for (const h of lista) { const v = Math.min(parte, falta, BOLSO.valor(h)); if (v > 0 && BOLSO.pagar(h, v)) { falta -= v; pagos.push({ h, v }); } }
    if (falta > 0) { const r = BOLSO.cobrar(falta, lista); falta = r.falta; for (const p of r.pagos) { const j = pagos.find(x => x.h === p.h); if (j) j.v += p.v; else pagos.push(p); } }
    return { pagos, falta };
  },
  /* moedas de um saque: tesouro baixo vem em cobre e prata, alto vem em ouro e platina */
  saque(pc, tier) {
    const m = BOLSO.vazio();
    pc = Math.max(0, Math.round(pc));
    const t = tier || 1;
    const fatias = t <= 1 ? { pc: 0.25, pp: 0.45, pe: 0.05, po: 0.25, pl: 0 } : t === 2 ? { pc: 0.1, pp: 0.3, pe: 0.1, po: 0.5, pl: 0 } : t === 3 ? { pc: 0.02, pp: 0.15, pe: 0.08, po: 0.65, pl: 0.1 } : { pc: 0, pp: 0.05, pe: 0.05, po: 0.6, pl: 0.3 };
    let resto = pc;
    for (const k of ['pl', 'po', 'pe', 'pp']) { const n = Math.floor(pc * fatias[k] / MOEDA[k]); m[k] = n; resto -= n * MOEDA[k]; }
    m.pc = Math.max(0, resto);
    if (m.pc > 60) { const pp = Math.floor((m.pc - 20) / 10); m.pp += pp; m.pc -= pp * 10; }
    return m;
  },
  /* desconto ou acréscimo de preço no lugar (reputação, conversa, festa) */
  fatorPreco(local, h) {
    let pct = (G.rep.povo || 0) >= 3 ? -10 : 0;
    if (h) for (const d of h.dons || []) { const e = SRD.efeitos[d]; if (e && e.precos) pct += e.precos; }
    const d = (G.descontos || {})[local || G.local];
    if (d && (!d.ate || G.dia <= d.ate)) pct -= d.pct || 0;
    if (typeof FESTA !== 'undefined' && FESTA.hoje) { const f = FESTA.hoje(LOCAIS[local || G.local] && LOCAIS[local || G.local].reg); if (f && f.precos) pct += f.precos; }
    return Math.max(0.5, 1 + pct / 100);
  },
  precoCompra: (id, local, h) => Math.max(1, Math.ceil(BOLSO.pc(precoItem(id)) * BOLSO.fatorPreco(local, h))),
  precoVenda: id => Math.floor(BOLSO.pc(precoItem(id)) / 2)
};

/* ---------- Inventário: cada herói tem a sua mochila (h.mochila = {id: qtd}) e o que veste em h.eq ---------- */
function mochilaDe(h) { if (!h.mochila) h.mochila = {}; return h.mochila; }
function qtdItem(h, id) { return (h && h.mochila && h.mochila[id]) || 0; }
function equipados(h) { return Object.values(h.eq || {}).flat().filter(Boolean); }
/* sem herói: alguém do grupo presente tem (itens-chave da história valem para qualquer vivo) */
function temItem(id, h) {
  if (h) return qtdItem(h, id) > 0 || equipados(h).includes(id);
  const it = SRD.itens[id];
  const lista = it && it.chave ? H.todos() : H.grupo();
  return lista.some(x => temItem(id, x));
}
function quemTem(id, lista) { return (lista || H.grupo()).find(h => qtdItem(h, id) > 0) || null; }
/* quem recebe o que o grupo ganha: o herói que agiu na cena; senão, o líder */
function receptorPadrao() {
  const a = G.cena && G.cena.ator && H.porId(G.cena.ator);
  if (a && !a.morto && H.grupo().includes(a)) return a;
  return H.grupo()[0] || H.todos()[0] || null;
}
function darItem(id, q = 1, h) {
  h = h || receptorPadrao();
  if (!h || !id) return null;
  const m = mochilaDe(h);
  m[id] = (m[id] || 0) + q;
  return h;
}
/* tira da mochila (e, se preciso, do que está equipado). Com herói, só dele; sem herói, de quem agiu e depois do grupo */
function tirarItem(id, q = 1, h) {
  let ordem;
  if (h) ordem = [h];
  else {
    const a = receptorPadrao();
    const it = SRD.itens[id];
    const lista = it && it.chave ? H.todos() : H.grupo();
    ordem = (a ? [a] : []).concat(lista.filter(x => x !== a));
  }
  for (const x of ordem) { const m = mochilaDe(x); if ((m[id] || 0) >= q) { m[id] -= q; if (!m[id]) delete m[id]; return x; } }
  for (const x of ordem) for (const [slot, v] of Object.entries(x.eq || {})) {
    if (v === id) { x.eq[slot] = null; return x; }
    if (Array.isArray(v) && v.includes(id)) { v.splice(v.indexOf(id), 1); return x; }
  }
  return null;
}
function equipar(h, id) {
  const it = SRD.itens[id]; if (!it) return 'Item desconhecido.';
  if (!qtdItem(h, id)) return `O item não está na mochila de ${h.nome}.`;
  if (!['arma', 'armadura', 'escudo', 'acessorio'].includes(it.k)) return 'Esse item não se equipa.';
  tirarItem(id, 1, h);
  h.eq = h.eq || {};
  const devolve = x => { if (x) darItem(x, 1, h); };
  if (it.k === 'arma') {
    const base = it.base ? SRD.itens[it.base] : it;
    if (base.p.includes('distancia') && !base.p.includes('arremesso') && h.eq.arma && !h.eq.arma2) { h.eq.arma2 = id; }
    else { devolve(h.eq.arma); h.eq.arma = id; }
    if (base.p.includes('duas_maos') && h.eq.escudo && h.eq.arma === id) { devolve(h.eq.escudo); h.eq.escudo = null; }
  } else if (it.k === 'armadura') { devolve(h.eq.armadura); h.eq.armadura = id; }
  else if (it.k === 'escudo') {
    const a = h.eq.arma && SRD.itens[h.eq.arma];
    const ab = a && (a.base ? SRD.itens[a.base] : a);
    if (ab && ab.p.includes('duas_maos')) { devolve(id); return 'Não dá para usar escudo com uma arma de duas mãos.'; }
    devolve(h.eq.escudo); h.eq.escudo = id;
  } else if (it.k === 'acessorio') {
    h.eq.acess = h.eq.acess || [];
    if (h.eq.acess.length >= 3) devolve(h.eq.acess.shift());
    h.eq.acess.push(id);
  }
  return null;
}
function desequipar(h, slot, id) {
  if (!h || !h.eq) return;
  if (slot === 'acess') { if ((h.eq.acess || []).includes(id)) { h.eq.acess = h.eq.acess.filter(x => x !== id); darItem(id, 1, h); } return; }
  if (h.eq[slot]) { darItem(h.eq[slot], 1, h); h.eq[slot] = null; }
}
/* tira de LOCAIS os lugares dinâmicos de uma crônica anterior (nova crônica ou outro save) */
function limparLocaisDin() { for (const id of Object.keys(LOCAIS)) if (LOCAIS[id] && LOCAIS[id].din) delete LOCAIS[id]; }
/* lugares criados durante o jogo (ermos, paradas no campo): ficam no save e voltam ao carregar */
function registrarLocalDin(id, def) {
  def.din = 1;
  LOCAIS[id] = def;
  G.locaisDin = G.locaisDin || {};
  G.locaisDin[id] = def;
  return def;
}
function precoItem(id) { const it = SRD.itens[id]; return it ? it.$ : 0; }

/* ---------- XP e níveis ---------- */
function darXP(total, herois) {
  const lista = herois || H.grupo();
  if (!lista.length) return;
  const bonus = lista.length <= 2 ? 1.25 : 1; // poucos e audazes
  for (const h of lista) {
    h.xp += Math.round(total * bonus);
  }
}

/* ---------- Efeitos narrativos ---------- */
function alvosEfeito(em, ctx) {
  const g = H.grupo();
  switch (em) {
    case 'todos': return g;
    case 'dono': return [ctx.dono ? H.porId(ctx.dono) : null].filter(Boolean);
    case 'lider': return g.slice(0, 1);
    case 'aleatorio': return g.length ? [U.pick(g)] : [];
    case 'escolher': return ctx.escolhido ? [H.porId(ctx.escolhido)] : (ctx.ator ? [H.porId(ctx.ator)] : g.slice(0, 1));
    default: return ctx.ator ? [H.porId(ctx.ator)].filter(Boolean) : g.slice(0, 1);
  }
}
/* precisaEscolher: devolve true se algum efeito pede escolha de herói */
const precisaEscolher = fx => (fx || []).some(f => f.em === 'escolher' || (f.aspecto && f.v === 'acolhido' && !f.em) || (f.imp && f.v === 'coroado' && !f.em));

/* Ouro na DSL: valor positivo é dividido entre o grupo (ou vai para quem `em` indicar);
   negativo é cobrado de quem paga (ctx.pagador = id do herói ou '_rachar'), e o que faltar sai dos outros. */
function efeitoOuro(f, ctx, alvos) {
  const pc = BOLSO.pc(Math.abs(f.ouro));
  if (!pc) return [];
  const g = H.grupo();
  if (f.ouro > 0) {
    const lista = f.em ? alvos() : g;
    const r = BOLSO.dividir(pc, lista);
    G.estat.ouroGanho += pc / 100;
    if (r.length <= 1) return [{ k: 'bom', t: `+${BOLSO.texto(pc)}${r[0] && g.length > 1 ? ' para ' + r[0].h.nome : ''}` }];
    return [{ k: 'bom', t: `+${BOLSO.texto(pc)}, dividido: ${r.map(x => `${x.h.nome} ${BOLSO.texto(x.v)}`).join('; ')}` }];
  }
  const pag = ctx.pagador;
  const primeiro = pag && pag !== '_rachar' ? H.porId(pag) : (f.em ? alvos()[0] : (ctx.ator ? H.porId(ctx.ator) : null));
  const r = pag === '_rachar' ? BOLSO.rachar(pc, g) : BOLSO.cobrar(pc, g, primeiro);
  const pago = pc - r.falta;
  const quem = g.length > 1 ? r.pagos.map(x => `${x.h.nome} ${BOLSO.texto(x.v)}`) : [];
  return [{ k: 'mau', t: `−${BOLSO.texto(pago)}${quem.length ? ' (' + quem.join('; ') + ')' : ''}${r.falta ? `; faltou ${BOLSO.texto(r.falta)}` : ''}` }];
}
/* custo (em pc) que uma lista de efeitos cobra do grupo: serve para perguntar quem paga */
const custoEfeitos = fx => (fx || []).reduce((s, f) => s + (f.ouro < 0 ? BOLSO.pc(-f.ouro) : 0), 0);

/* bolso e mochila de quem chega: ouro inicial vira moedas, a bolsa vira a mochila, e todo mundo leva comida */
function aprontarBagagem(h) {
  h.mochila = h.mochila || {};
  h.moedas = h.moedas || BOLSO.vazio();
  if (h.ouroInicial) { BOLSO.receber(h, BOLSO.pc(h.ouroInicial)); delete h.ouroInicial; }
  for (const [id, q] of h.bolsa || []) darItem(id, q, h);
  delete h.bolsa;
  if (!h.mochila.racao) darItem('racao', 5, h);
  h.fome = h.fome || 0;
  h.exaustao = h.exaustao || 0;
}

function aplicarEfeitos(fx, ctx = {}) {
  const msgs = [];
  for (const f of fx || []) {
    const alvos = () => alvosEfeito(f.em, ctx);
    if (f._int) { if (typeof INTERNOS !== 'undefined' && INTERNOS[f._int]) msgs.push(...(INTERNOS[f._int](f, ctx) || [])); }
    else if (f.flag !== undefined) G.flags[f.flag] = f.v === undefined ? true : f.v;
    else if (f.limpa !== undefined) delete G.flags[f.limpa];
    else if (f.soma !== undefined) G.cont[f.soma] = (G.cont[f.soma] || 0) + (f.v === undefined ? 1 : f.v);
    else if (f.missao) {
      const m = C.missoes[f.missao];
      const reg = G.missoes[f.missao] = G.missoes[f.missao] || { estado: 'ativa', etapa: 0, dia: G.dia };
      if (f.fim) {
        if (reg.estado === 'ativa' || reg.estado === undefined) { reg.estado = f.fim; msgs.push({ k: f.fim === 'concluida' ? 'bom' : 'mau', t: `Missão ${f.fim === 'concluida' ? 'concluída' : 'fracassada'}: ${m ? m.n : f.missao}` }); registrar(`${f.fim === 'concluida' ? 'Concluída' : 'Fracassada'}: ${m ? m.n : f.missao}.`, 'missao'); }
      } else {
        const nova = reg.estado !== 'ativa' || (reg.etapa === 0 && f.etapa === 0 && !reg.vista);
        reg.estado = 'ativa'; reg.etapa = f.etapa; reg.vista = 1;
        if (nova && f.etapa === 0) { msgs.push({ k: 'missao', t: `Nova missão: ${m ? m.n : f.missao}`, missao: f.missao }); registrar(`Nova missão: ${m ? m.n : f.missao}.`, 'missao'); }
        else if (m && m.etapas && m.etapas[f.etapa]) msgs.push({ k: 'missao', t: `${m.n}: ${m.etapas[f.etapa]}` });
      }
    } else if (f.ouro !== undefined) {
      msgs.push(...efeitoOuro(f, ctx, alvos));
    } else if (f.xp !== undefined) { darXP(f.xp); msgs.push({ k: 'bom', t: `+${f.xp} XP para cada herói` }); }
    else if (f.item) {
      const quem = darItem(f.item, f.q || 1, f.em ? alvos()[0] : undefined);
      msgs.push({ k: 'bom', t: `Recebido${quem && H.grupo().length > 1 ? ' por ' + quem.nome : ''}: ${SRD.itens[f.item].n}${(f.q || 1) > 1 ? ' ×' + f.q : ''}` });
    }
    else if (f.tira) { const quem = tirarItem(f.tira, f.q || 1, f.em ? alvos()[0] : undefined); if (quem) msgs.push({ k: 'mau', t: `Perdido${H.grupo().length > 1 ? ' (' + quem.nome + ')' : ''}: ${SRD.itens[f.tira].n}` }); }
    else if (f.dano !== undefined) {
      for (const h of alvos()) { const r = danoHeroiFora(h, U.rolar(f.dano).total, f.t); msgs.push({ k: 'mau', t: `${h.nome} sofre ${r} de dano ${SRD.dano[f.t] || ''}` }); }
    } else if (f.cura !== undefined) {
      for (const h of alvos()) {
        if (temCond(h, 'faminto')) continue;
        const max = H.pvMax(h);
        const v = f.cura === 'tudo' ? max : U.rolar(f.cura).total;
        const antes = h.pv; h.pv = Math.min(max, h.pv + v); if (h.pv > 0) h.morte = { s: 0, f: 0 };
        msgs.push({ k: 'bom', t: `${h.nome} recupera ${h.pv - antes} PV` });
      }
    } else if (f.cond) {
      for (const h of alvos()) if (aplicarCondicao(h, f.cond, 0)) msgs.push({ k: 'mau', t: `${h.nome}: ${SRD.cond[f.cond].n}` });
    } else if (f.trevas !== undefined) {
      for (const h of alvos()) {
        const antes = h.trevas || 0;
        h.trevas = U.clamp(antes + f.trevas, 0, 10);
        if (h.trevas !== antes) {
          msgs.push({ k: f.trevas > 0 ? 'trevas' : 'bom', t: `${h.nome}: trevas ${h.trevas} (${H.trevasTexto(h.trevas)})` });
          if (f.trevas > 0) registrar(`${h.nome} afundou nas trevas (${h.trevas}).`, 'trevas');
        }
      }
    } else if (f.rep) { G.rep[f.rep] = (G.rep[f.rep] || 0) + f.v; msgs.push({ k: f.v >= 0 ? 'bom' : 'mau', t: `${C.FACCOES[f.rep]}: ${f.v >= 0 ? '+' : ''}${f.v}` }); }
    else if (f.sino !== undefined) {
      G.sino = U.clamp(G.sino + f.sino, 0, 10);
      msgs.push({ k: 'trevas', t: 'Um sino dobra ao longe.' });
      registrar('Um sino dobrou ao longe.', 'sino');
    } else if (f.descobre) {
      if (!G.descobertos[f.descobre]) { G.descobertos[f.descobre] = 1; msgs.push({ k: 'missao', t: `No mapa: ${LOCAIS[f.descobre].n}` }); registrar(`Descoberto: ${LOCAIS[f.descobre].n}.`, 'mapa'); }
    } else if (f.viajar) { moverGrupo(f.viajar); }
    else if (f.dias !== undefined) passarDias(f.dias);
    else if (f.dom) {
      for (const h of alvos()) if (!(h.dons || []).includes(f.dom)) {
        h.dons = h.dons || []; h.dons.push(f.dom);
        if (f.dom === 'teimosia') h.rec.teimosia = 1;
        msgs.push({ k: 'bom', t: `${h.nome} recebe: ${SRD.efeitos[f.dom].n}` });
        registrar(`${h.nome} recebeu ${SRD.efeitos[f.dom].n}.`, 'dom');
      }
    } else if (f.aspecto) {
      G.aspectos[f.aspecto] = f.v;
      G.flags[`asp_${f.aspecto}_${f.v}`] = true;
      const nome = C.ASPECTOS[f.aspecto];
      if (f.v === 'acolhido') {
        for (const h of alvosEfeito(f.em || 'escolher', ctx)) {
          const frag = 'frag_' + f.aspecto;
          h.dons = h.dons || []; if (SRD.efeitos[frag] && !h.dons.includes(frag)) h.dons.push(frag);
          h.trevas = U.clamp((h.trevas || 0) + 2, 0, 10);
          h.fragmentos = (h.fragmentos || []).concat(f.aspecto);
          msgs.push({ k: 'trevas', t: `${h.nome} acolhe o Fragmento da ${nome}. Trevas ${h.trevas}.` });
          registrar(`${h.nome} acolheu o Aspecto da ${nome}.`, 'aspecto');
        }
      } else {
        msgs.push({ k: 'missao', t: `Aspecto da ${nome}: ${f.v === 'destruido' ? 'destruído' : 'poupado'}` });
        registrar(`O Aspecto da ${nome} foi ${f.v === 'destruido' ? 'destruído' : 'poupado'}.`, 'aspecto');
      }
    } else if (f.imp) {
      G.imperadores[f.imp] = f.v;
      G.flags[`imp_${f.imp}_${f.v}`] = true;
      const nome = C.IMPERIOS[f.imp];
      if (f.v === 'coroado') {
        for (const h of alvosEfeito(f.em || 'escolher', ctx)) {
          const id = 'coroa_' + f.imp;
          h.dons = h.dons || []; if (!h.dons.includes(id)) h.dons.push(id);
          h.coroa = f.imp;
          msgs.push({ k: 'missao', t: `${h.nome} toma a coroa do Pilar ${nome}.` });
          registrar(`${h.nome} é o novo Pilar ${nome}.`, 'imperio');
        }
      } else {
        const txt = { morto: 'caiu', reformado: 'foi reformado', aliado: 'tem vocês como aliados' }[f.v];
        msgs.push({ k: f.v === 'morto' ? 'trevas' : 'missao', t: `O Pilar ${nome} ${txt}.` });
        registrar(`O Pilar ${nome} ${txt}.`, 'imperio');
        if (f.v === 'morto') { G.sino = U.clamp(G.sino + 1, 0, 10); msgs.push({ k: 'trevas', t: 'O chão treme. Muito longe, um sino dobra.' }); }
      }
    } else if (f.aliado) { if (!G.aliados.includes(f.aliado)) { G.aliados.push(f.aliado); msgs.push({ k: 'bom', t: `${BEST[f.aliado].n} se junta ao grupo` }); } }
    else if (f.semAliado) { G.aliados = G.aliados.filter(a => a !== f.semAliado); msgs.push({ k: 'mau', t: `${BEST[f.semAliado].n} deixa o grupo` }); }
    else if (f.pessoal !== undefined) {
      const d = ctx.dono ? H.porId(ctx.dono) : null;
      if (d) { d.pessoalEtapa = f.pessoal === 'fim' ? 99 : f.pessoal; if (f.pessoal === 'fim') registrar(`${d.nome} encerrou a própria história.`, 'missao'); }
    } else if (f.log) registrar(textoCena(f.log, ctx), 'n');
    else if (f.mata) { for (const h of alvosEfeito(f.mata === true ? 'ator' : f.mata, ctx)) { morrer(h, 'por escolha própria'); msgs.push({ k: 'mau', t: `${h.nome} se foi.` }); } }
    else if (f.descanso) { const r = f.descanso === 'longo' ? descansoLongo(true) : descansoCurto(); msgs.push(...r); }
    else if (f.final) { G.final = f.final; }
  }
  return msgs;
}

/* Dano fora de combate (armadilhas, efeitos de cena) */
function danoHeroiFora(h, valor, tipo) {
  if (H.imunidades(h).has(tipo)) return 0;
  if (H.resistencias(h).has(tipo)) valor = Math.floor(valor / 2);
  if (G.dificuldade === 'narrativa') valor = Math.ceil(valor * 0.6);
  h.pv = Math.max(0, h.pv - valor);
  if (h.pv === 0) { h.pv = 1; } // fora de combate o dano de cena deixa por um fio, nunca mata
  return valor;
}

/* ---------- Texto e marcadores ---------- */
function textoCena(txt, ctx = {}) {
  if (typeof txt === 'function') txt = txt(G, ctx);
  const g = H.grupo();
  const ator = ctx.ator ? H.porId(ctx.ator) : g[0];
  const dono = ctx.dono ? H.porId(ctx.dono) : null;
  const lider = g[0];
  const um = g.length <= 1;
  const pega = (h, campo) => {
    if (!h) return '';
    if (!campo) return h.nome;
    if (campo === 'classe') return SRD.classes[h.classe].n.toLowerCase();
    if (campo === 'raca') return SRD.racas[h.raca].n.toLowerCase();
    return H.genero(h, campo);
  };
  return String(txt).replace(/\{([^}]*)\}/g, (m, k) => {
    const [quem, campo] = k.split('.');
    if (quem === 'ator') return pega(ator, campo);
    if (quem === 'dono') return pega(dono || ator, campo);
    if (quem === 'lider') return pega(lider, campo);
    switch (k) {
      case 'grupo': return U.lista(g.map(h => h.nome));
      case 'n': return String(g.length);
      case 'voces': return um ? 'você' : 'vocês';
      case 'Voces': return um ? 'Você' : 'Vocês';
      case 'm': return um ? '' : 'm';
      case 's': return um ? '' : 's';
      case 'estao': return um ? 'está' : 'estão';
      case 'sao': return um ? 'é' : 'são';
      case 'tem': return um ? 'tem' : 'têm';
      case 'dia': return String(G.dia);
      case 'ouro': return BOLSO.texto(BOLSO.grupoValor(g));
      default: return m;
    }
  });
}

/* ---------- Tempo, viagem e descanso ---------- */
function passarDias(n) {
  const antes = Math.floor(G.dia);
  G.dia = Math.round((G.dia + n) * 2) / 2;
  G.estat.dias += n;
  for (let d = antes + 1; d <= Math.floor(G.dia); d++) aoNovoDia(d);
}
function aoNovoDia(d) {
  /* contratos expiram, lojas renovam a cada 10 dias */
  if (d % 10 === 0) G.contratos = {};
  /* condições narrativas com duração em dias */
  for (const h of H.todos()) h.conds = (h.conds || []).filter(c => !(c.dias && c.dias <= d));
  /* comida de cada um */
  const msgs = COMIDA.dia(d);
  G.avisos = (G.avisos || []).concat(msgs).slice(-40);
  if (typeof FURTO !== 'undefined' && FURTO.aoNovoDia) FURTO.aoNovoDia(d);
}

/* ---------- Comida (SRD): uma ração por dia; sem comer, a fome vira exaustão ---------- */
const COMIDA = {
  /* CD para forragear (SRD: 10 farto, 15 escasso, 20 quase nada) */
  CD: { brumafunda: 15, vale_putrido: 20, terra_magra: 20, cinzal: 20, sahrim: 20, durnhal: 15, aelvarin: 10, planicie_rubra: 15, ermo_branco: 15, mares_cinzentas: 15, limiar: 25 },
  REFEICAO: 6, // pc: refeição pobre do SRD
  povoado(local) {
    const L = LOCAIS[local];
    if (!L) return false;
    return ['cidade', 'vila', 'aldeia', 'porto', 'palacio'].includes(L.tipo) || !!L.capital || (L.serv || []).some(s => ['taverna', 'estalagem', 'loja'].includes(s));
  },
  limite: h => Math.max(1, 3 + H.mod(h, 'con')),
  /* um dia de comida para todos os vivos, onde quer que estejam. G._estrada: o grupo ativo está viajando (come do que carrega) */
  dia(d) {
    const msgs = [];
    const porLocal = {};
    for (const h of H.todos()) (porLocal[h.local] = porLocal[h.local] || []).push(h);
    for (const [loc, lista] of Object.entries(porLocal)) {
      const naEstrada = G._estrada && lista.some(h => G.grupo.includes(h.id));
      const naVila = !naEstrada && COMIDA.povoado(loc);
      const famintos = [];
      for (const h of lista) {
        if ((G._refeicaoPaga || []).includes(h.id)) { h.fome = 0; continue; }
        if (naVila && BOLSO.pagar(h, COMIDA.REFEICAO)) { h.fome = 0; continue; }
        if (tirarItem('racao', 1, h)) {
          h.fome = 0;
          if (!qtdItem(h, 'racao')) msgs.push({ k: 'mau', t: `${h.nome} comeu a última ração.` });
          continue;
        }
        famintos.push(h);
      }
      if (famintos.length && !naVila && LOCAIS[loc]) {
        const reg = LOCAIS[loc].reg;
        const cd = COMIDA.CD[reg] || 15;
        const cacador = lista.filter(h => h.pv > 0).sort((a, b) => H.periciaBonus(b, 'sobrevivencia') - H.periciaBonus(a, 'sobrevivencia'))[0];
        if (cacador) {
          const r = testeHeroi(cacador, { per: 'sobrevivencia', cd, semInsp: 1 });
          if (r.ok) {
            const lb = Math.max(1, U.r(6) + H.mod(cacador, 'sab'));
            const comem = famintos.splice(0, lb);
            comem.forEach(h => { h.fome = 0; });
            const sobra = Math.min(3, lb - comem.length);
            if (sobra > 0) darItem('racao', sobra, cacador);
            msgs.push({ k: 'bom', t: `${cacador.nome} forrageia (${r.total} contra CD ${cd}) e acha comida para ${lb}${sobra > 0 ? `; guarda ${sobra} ração${sobra > 1 ? 'ões' : ''}` : ''}.` });
          } else msgs.push({ k: 'mau', t: `${cacador.nome} procura o que comer (${r.total} contra CD ${cd}) e não acha nada.` });
        }
      }
      for (const h of famintos) {
        h.fome = (h.fome || 0) + 1;
        if (h.fome > COMIDA.limite(h)) {
          h.exaustao = Math.min(6, (h.exaustao || 0) + 1);
          msgs.push({ k: 'mau', t: `${h.nome} está sem comer há ${h.fome} dias: exaustão ${h.exaustao}.` });
          registrar(`${h.nome} passa fome (exaustão ${h.exaustao}).`, 'mau');
          if (h.exaustao >= 6) { morrer(h, 'de fome'); msgs.push({ k: 'mau', t: `${h.nome} morreu de fome.` }); }
        } else msgs.push({ k: 'mau', t: `${h.nome} passa o dia sem comer (${h.fome}º dia; aguenta ${COMIDA.limite(h)} sem cansar).` });
      }
    }
    return msgs;
  }
};
function moverGrupo(local) {
  G.local = local;
  for (const h of H.grupo()) h.local = local;
  G.descobertos[local] = 1;
  G.visitados[local] = (G.visitados[local] || 0) + 1;
}

/* Rotas: Dijkstra sobre as estradas conhecidas */
function estradasVisiveis() {
  return ESTRADAS.filter(([a, b, , o]) => (!o || !o.oculta || G.flags[o.oculta]) && G.descobertos[a] && G.descobertos[b]);
}
function vizinhos(id) {
  const out = [];
  for (const [a, b, dias, o] of estradasVisiveis()) {
    if (a === id) out.push({ id: b, dias, mar: !!(o && o.mar) });
    else if (b === id) out.push({ id: a, dias, mar: !!(o && o.mar) });
  }
  return out;
}
function rota(de, para) {
  const dist = { [de]: 0 }, prev = {}, feitos = new Set();
  const fila = [de];
  while (fila.length) {
    fila.sort((a, b) => dist[a] - dist[b]);
    const u = fila.shift();
    if (feitos.has(u)) continue;
    feitos.add(u);
    if (u === para) break;
    for (const v of vizinhos(u)) {
      const nd = dist[u] + v.dias;
      if (dist[v.id] === undefined || nd < dist[v.id]) { dist[v.id] = nd; prev[v.id] = { de: u, mar: v.mar, dias: v.dias }; fila.push(v.id); }
    }
  }
  if (dist[para] === undefined) return null;
  const passos = [];
  for (let c = para; c !== de; c = prev[c].de) passos.unshift({ id: c, de: prev[c].de, dias: prev[c].dias, mar: prev[c].mar });
  return { dias: dist[para], passos, mar: passos.some(p => p.mar) };
}
function custoBarco(r) {
  if (!r || !r.mar) return 0;
  if (G.aliados.includes('mara') || H.grupo().some(h => h.antecedente === 'marujo')) return 0;
  const diasMar = r.passos.filter(p => p.mar).reduce((s, p) => s + p.dias, 0);
  return Math.ceil(diasMar) * 5 * H.grupo().length;
}

/* Descansos */
function descansoCurto() {
  const msgs = [];
  for (const h of H.grupo()) {
    if (h.pv <= 0) continue;
    const cls = SRD.classes[h.classe];
    const max = H.pvMax(h);
    let gasto = 0;
    while (h.dv > 0 && h.pv < max * 0.7) {
      const v = Math.max(1, U.r(cls.dv) + H.mod(h, 'con'));
      h.pv = Math.min(max, h.pv + v); h.dv--; gasto++;
    }
    if (H.grupo().some(b => b.classe === 'bardo' && b.nivel >= 2 && b.pv > 0) && gasto) h.pv = Math.min(max, h.pv + U.r(H.grupo().find(b => b.classe === 'bardo').nivel >= 9 ? 8 : 6));
    const rm = recursosMax(h);
    for (const k of RECARGA_CURTA) if (rm[k] !== undefined) h.rec[k] = rm[k];
    if (h.classe === 'bardo' && h.nivel >= 5) h.rec.inspiracao = rm.inspiracao;
    if (SRD.classes[h.classe].slots === 'pacto') h.espacos = espacosMax(h);
    if (gasto) msgs.push({ k: 'bom', t: `${h.nome} gasta ${gasto} dado${gasto > 1 ? 's' : ''} de vida (${h.pv}/${max} PV)` });
  }
  passarDias(0.5);
  msgs.push({ k: 'n', t: 'Descanso curto: uma hora de silêncio, curativos e água.' });
  return msgs;
}
function descansoLongo(seguro) {
  const msgs = [];
  for (const h of H.grupo()) {
    if (h.morto) continue;
    const max = H.pvMax(h);
    if (!temCond(h, 'faminto')) h.pv = max;
    h.pvTemp = 0;
    h.dv = Math.min(h.nivel, h.dv + Math.max(1, Math.floor(h.nivel / 2)));
    h.rec = recursosMax(h);
    h.espacos = espacosMax(h);
    h.morte = { s: 0, f: 0 };
    h.conds = (h.conds || []).filter(c => c.perm);
    /* SRD: o descanso longo tira um nível de exaustão, desde que a pessoa tenha comido */
    if ((h.exaustao || 0) > 0 && !(h.fome > 0)) h.exaustao--;
    h.armaduraArcana = false;
    h.forma = null;
    if (h.estabilizado) delete h.estabilizado;
  }
  passarDias(1);
  msgs.push({ k: 'bom', t: seguro ? 'Descanso longo: todos recuperam PV, magias e forças.' : 'A noite passa. Vocês acordam inteiros, ou quase.' });
  return msgs;
}

/* ---------- Morte e o Limiar ---------- */
function morrer(h, causa) {
  h.morto = true; h.pv = 0;
  G.mortos.push({ id: h.id, nome: h.nome, dia: G.dia, causa, nivel: h.nivel, classe: h.classe });
  G.estat.mortes++;
  G.grupo = G.grupo.filter(id => id !== h.id);
  registrar(`${h.nome} morreu ${causa}. Dia ${G.dia}.`, 'morte');
}

/* ---------- Subida de nível ---------- */
function opcoesNivel(h) {
  const novo = h.nivel + 1;
  const cls = SRD.classes[h.classe];
  const asiNiveis = SRD.asi[h.classe] || SRD.asi.padrao;
  const r = {
    novo, dv: cls.dv, pvMedia: Math.floor(cls.dv / 2) + 1,
    asi: asiNiveis.includes(novo),
    carac: cls.carac[novo] || [],
    truques: 0, magias: 0, circulo: 0, aptidao: 0, estilo: false
  };
  if (cls.conj) {
    const hFut = Object.assign({}, h, { nivel: novo });
    r.truques = Math.max(0, H.nTruques(hFut) - H.nTruques(h));
    r.circulo = H.maxCirculo(hFut);
    if (cls.tipoConj === 'conhecidas') r.magias = Math.max(0, H.nConhecidas(hFut) - H.nConhecidas(h));
    if (h.classe === 'mago') r.magias = 2; /* o grimório ganha duas magias por nível */
  }
  if (h.classe === 'bardo' && (novo === 3 || novo === 10)) r.aptidao = 2;
  if (h.classe === 'ladino' && novo === 6) r.aptidao = 2;
  if (h.classe === 'bardo' && novo === 3) r.periciasExtras = 3;
  if (h.classe === 'paladino' && novo === 2) r.estilo = true;
  if (h.classe === 'patrulheiro' && novo === 2) r.estilo = true;
  if (h.classe === 'guerreiro' && novo === 10) r.estilo = true;
  if (h.classe === 'bruxo' && novo === 3) r.pacto = true;
  return r;
}
/* escolha: {pv: 'media'|'rolar', asi: {for:2} , truques:[], magias:[], aptidao:[], estilo, pericias:[], pacto} */
function subirNivel(h, esc) {
  const op = opcoesNivel(h);
  const ganho = esc.pv === 'rolar' ? U.r(op.dv) : op.pvMedia;
  h.pvBase += ganho;
  h.nivel = op.novo;
  if (esc.asi) for (const [a, v] of Object.entries(esc.asi)) h.at[a] = Math.min(20, h.at[a] + v);
  if (esc.truques) h.truques = [...(h.truques || []), ...esc.truques];
  if (esc.magias) {
    if (SRD.classes[h.classe].tipoConj === 'conhecidas' || h.classe === 'mago') h.magias = [...(h.magias || []), ...esc.magias];
    if (h.classe === 'mago') h.grimorio = [...(h.grimorio || []), ...esc.magias];
  }
  if (esc.troca && esc.troca.de && esc.troca.para) h.magias = (h.magias || []).map(m => (m === esc.troca.de ? esc.troca.para : m));
  if (esc.aptidao) h.aptidao = [...(h.aptidao || []), ...esc.aptidao];
  if (esc.pericias) h.pericias = [...new Set([...(h.pericias || []), ...esc.pericias])];
  if (esc.estilo) h.estilos = [...(h.estilos || []), esc.estilo];
  if (esc.pacto) h.pacto = esc.pacto;
  if (esc.pacto === 'tomo') h.truques = [...(h.truques || []), ...(esc.truquesTomo || [])];
  const antes = h.pv;
  const rmAntes = h.rec || {};
  h.rec = Object.assign({}, recursosMax(h), Object.fromEntries(Object.entries(rmAntes).filter(([k]) => k in recursosMax(h))));
  h.pv = Math.min(H.pvMax(h), antes + ganho + H.mod(h, 'con'));
  h.dv++;
  h.espacos = espacosMax(h);
  registrar(`${h.nome} alcançou o nível ${h.nivel}.`, 'nivel');
  return ganho;
}

/* Magias preparadas: clérigo, druida, paladino e mago escolhem após o descanso longo */
function prepararMagias(h, lista) {
  const max = H.nPreparadas(h);
  h.magias = lista.slice(0, max);
}

/* ---------- Salvamento ----------
   Com o ARMAZEM (js/guarda.js) ativo, os saves moram no IndexedDB (lista, gravar, carregar e apagar delegam para
   lá; carregar devolve uma Promise). Sem ele (Node, navegador sem IndexedDB), tudo segue no localStorage. */
const armazemAtivo = () => typeof ARMAZEM !== 'undefined' && ARMAZEM.ativo();
const IMAGEM_OK = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
const Salvar = {
  lista() {
    if (armazemAtivo()) return ARMAZEM.listaSaves();
    const out = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(SAVE_PREFIXO)) {
          try { const s = JSON.parse(localStorage.getItem(k)); out.push({ chave: k, nome: s.nome, dia: s.dia, herois: (s.herois || []).map(h => `${h.nome} (${SRD.classes[h.classe] ? SRD.classes[h.classe].n : '?'} ${h.nivel})`), quando: s.salvo || 0, final: s.final }); } catch (e) { /* ignora save corrompido */ }
        }
      }
    } catch (e) { /* armazenamento bloqueado */ }
    return out.sort((a, b) => b.quando - a.quando);
  },
  gravar() {
    if (!G) return false;
    G.salvo = Date.now();
    if (armazemAtivo()) return ARMAZEM.gravarJogo(G);
    try { localStorage.setItem(SAVE_PREFIXO + G.id, JSON.stringify(G)); return true; } catch (e) { if (typeof ARMAZEM !== 'undefined') ARMAZEM.avisarFalha(e); return false; }
  },
  carregar(chave) {
    if (armazemAtivo()) return ARMAZEM.ler(chave).then(json => { try { return Salvar.abrir(JSON.parse(json)); } catch (e) { return false; } }, () => false);
    try { const s = JSON.parse(localStorage.getItem(chave)); return Salvar.abrir(s); } catch (e) { return false; }
  },
  /* o mínimo para abrir sem quebrar o jogo nem a tela (save importado, ponto de restauração, cópia da mesa):
     devolve o motivo da recusa, ou null. A imagem de herói fora do formato seguro é retirada, não recusa o save. */
  validar(s) {
    if (!s || typeof s !== 'object' || Array.isArray(s)) return 'não é um save';
    if (!s.v || !Array.isArray(s.herois) || !s.herois.length || s.herois.length > 60) return 'sem heróis';
    for (const h of s.herois) {
      if (!h || typeof h !== 'object' || typeof h.id !== 'string' || h.id.length > 40) return 'herói sem identidade';
      if (typeof h.nome !== 'string' || h.nome.length > 200) return 'herói sem nome';
      if (h.imagem != null && !(typeof h.imagem === 'string' && h.imagem.length < 2200000 && IMAGEM_OK.test(h.imagem))) delete h.imagem;
    }
    if (s.grupo != null && !Array.isArray(s.grupo)) return 'grupo inválido';
    if (s.local != null && typeof s.local !== 'string') return 'lugar inválido';
    if (s.dia != null && typeof s.dia !== 'number') return 'dia inválido';
    return null;
  },
  abrir(s) {
    if (!s || !s.herois || !s.v) return false;
    if (Salvar.validar(s)) return false;
    G = s;
    limparLocaisDin();
    G.locaisDin = G.locaisDin || {};
    for (const [id, def] of Object.entries(G.locaisDin)) LOCAIS[id] = def;
    /* saves antigos: a mochila e o ouro eram do grupo; passam para o bolso de cada um */
    if (G.mochila || G.ouro !== undefined) {
      const vivos = G.herois.filter(h => !h.morto);
      const lider = H.grupo()[0] || vivos[0];
      if (lider) for (const [id, q] of Object.entries(G.mochila || {})) if (q > 0) darItem(id, q, lider);
      if (G.ouro > 0) BOLSO.dividir(BOLSO.pc(G.ouro), vivos);
      delete G.mochila; delete G.ouro;
    }
    for (const h of G.herois) {
      h.mochila = h.mochila || {}; h.moedas = h.moedas || BOLSO.vazio();
      if (h.fome === undefined) h.fome = 0;
      if (h.exaustao === undefined) h.exaustao = 0;
    }
    G.furtos = G.furtos || []; G.pedidos = G.pedidos || []; G.descontos = G.descontos || {};
    G.rastro = G.rastro || []; G.viagens = G.viagens || [];
    G.aliados = G.aliados || [];
    if (typeof ERMOS !== 'undefined' && ERMOS.restaurar) { try { ERMOS.restaurar((G.ermos && G.ermos.semente) || G.id); } catch (e) { console.error(e); } }
    if (typeof MISSOES !== 'undefined') for (const [id, r] of Object.entries(G.missoes || {})) if (r.estado === 'ativa' && C.missoes[id]) MISSOES.revelarInicio(id);
    G.cont = G.cont || {};
    G.cenasDin = G.cenasDin || {};
    for (const [id, def] of Object.entries(G.cenasDin)) C.cenas[id] = def;
    for (const k of Object.keys(C.ASPECTOS)) if (!G.aspectos[k]) G.aspectos[k] = 'vivo';
    return true;
  },
  apagar(chave) { if (armazemAtivo()) { ARMAZEM.apagarJogo(chave); return; } try { localStorage.removeItem(chave); } catch (e) { /* nada */ } },
  exportar() {
    const json = JSON.stringify(G);
    return 'VAELMOR1:' + btoa(unescape(encodeURIComponent(json)));
  },
  importar(txt) {
    txt = String(txt).trim();
    try {
      const json = txt.startsWith('VAELMOR1:') ? decodeURIComponent(escape(atob(txt.slice(9)))) : txt;
      const s = JSON.parse(json);
      return Salvar.abrir(s);
    } catch (e) { return false; }
  }
};
