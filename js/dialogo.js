/* Crônicas de Vaelmor — conversas com as pessoas dos lugares e a ação livre ("Fazer outra coisa…").
   Carrega depois de js/ui2.js. Usa CENA, UI, INTERNOS e ACOES2 da interface e só a DSL do motor
   (aplicarEfeitos, cond, testeHeroi) para dinheiro, itens, reputação, trevas e testes.
   Estado persistente em G.dialogo, só com dados simples: sobrevive a salvar e carregar em JSON.
   Quando existe CULTURAS[regiao] (js/culturas.js), nomes, aparências, saudações e costumes vêm de lá;
   sem ele, valem os textos deste arquivo. COMARCAS (js/comarcas.js), quando existe, dá o sotaque, o senhor,
   o santo, a lei, o conflito e os marcos de cada pedaço da região. Nenhuma fala de PNJ explica as verdades grandes do mundo.
   Teste: node tools/teste_dialogo.js [--rapido] [--amostra N] */
'use strict';

/* ======================================================================
   DIALOGO — quem está nos lugares e como se conversa com eles
   ====================================================================== */
const DIALOGO = {
  VERSAO: 1,

  /* ---------- API ---------- */
  /* Pessoas presentes no lugar. Determinísticas pela semente da crônica e do lugar; as fixas (serviços)
     ficam para sempre, as outras trocam em dias diferentes, cada uma num ciclo de ~10 dias. */
  pessoas(localId) {
    const L = typeof LOCAIS !== 'undefined' ? LOCAIS[localId] : null;
    if (!G || !L) return [];
    const dia = Math.floor(G.dia);
    const out = [];
    for (const s of DIALOGO._slots(localId)) {
      const ep = s.fixo ? 'f' : DIALOGO._epoca(localId, s.k);
      const pid = `${localId}|${s.k}|${ep}`;
      /* duas pessoas do mesmo ofício no mesmo lugar só nas cidades; senão sorteia de novo (outra pessoa, outro id) */
      let p = DIALOGO._gerar(localId, s, pid);
      for (let i = 0; i < 2 && !s.papel && out.some(x => x.papel === p.papel) && !(['cidade', 'porto'].includes(L.tipo) && p.papel === 'guarda'); i++) p = DIALOGO._gerar(localId, s, `${pid}|${'bc'[i]}`);
      const ps = DIALOGO._psLer(p.id);
      if (ps && ((ps.foraAte && ps.foraAte > G.dia) || ps.sumiu === dia)) continue;
      p.at = DIALOGO._atNum(p);
      p.atitude = DIALOGO._atRot(p.at);
      out.push(p);
    }
    return out;
  },
  pessoa(pid) { const local = String(pid).split('|')[0]; return DIALOGO.pessoas(local).find(p => p.id === pid) || null; },
  temGente(localId) { return DIALOGO.pessoas(localId).length > 0; },
  /* herói com a marca de ladrão (efeito permanente em h.dons, ou h.efeitos se um dia existir) */
  marcado(h) { return !!h && [...(h.dons || []), ...(h.efeitos || [])].includes('marca_ladrao'); },

  /* abre a escolha de com quem falar */
  conversar() {
    if (!G || G.cena || G.combate || G.final || (G.masmorra && !G.masmorra.pausa)) return false;
    DIALOGO._estilo();
    DIALOGO._podar();
    if (!DIALOGO.pessoas(G.local).length) { UI.toast('Não há ninguém por aqui com quem conversar.'); return false; }
    UI.modal({ t: `Conversar · ${DIALOGO._nomeLocal(G.local)}`, k: 'dlg', dlg: 1, html: () => DIALOGO._htmlPessoas() });
    return true;
  },
  /* abre a conversa com uma pessoa (cena dinâmica _dlg_…) */
  falarCom(pid) {
    if (!G || G.cena || G.combate) return false;
    const p = DIALOGO.pessoas(G.local).find(x => x.id === pid);
    if (!p) { UI.toast('Essa pessoa não está mais por aqui.'); UI.render(); return false; }
    DIALOGO._estilo();
    /* conversa interrompida por outra cena (um evento, um gatilho) não fica pendurada no save */
    for (const k of Object.keys(G.cenasDin || {})) if (k.startsWith('_dlg_')) { delete G.cenasDin[k]; if (typeof C !== 'undefined' && C.cenas) delete C.cenas[k]; }
    const ps = DIALOGO._ps(pid);
    ps.n = (ps.n || 0) + 1;
    ps.ult = Math.floor(G.dia);
    const snap = JSON.parse(JSON.stringify(p));
    delete snap.at; delete snap.atitude;
    const nos = DIALOGO._nosBase();
    for (const no of Object.values(nos)) no.retratos = DIALOGO._retratos(snap);
    const def = { t: p.nome, ini: 'hub', dlg: { pid, p: snap, vez: 0, feitos: {}, novo: ps.n === 1 }, nos };
    CENA.dinamica('_dlg_' + U.uid(), def, {});
    return true;
  },
  /* botão pronto para a tela do lugar ('' quando não há ninguém) */
  botaoLocal() {
    if (!G || G.cena || G.combate || (G.masmorra && !G.masmorra.pausa)) return '';
    const n = DIALOGO.pessoas(G.local).length;
    if (!n) return '';
    DIALOGO._estilo();
    return `<button class="acao dlg" data-a="dlg_abrir"><b>Conversar</b><span>${n === 1 ? 'Uma pessoa' : n + ' pessoas'} por perto</span></button>`;
  },

  /* ---------- utilidades ---------- */
  _hash(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; },
  _rng(seed) {
    let a = DIALOGO._hash(seed) || 1;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  },
  _pk(r, a) { return a && a.length ? a[Math.floor(r() * a.length)] : ''; },
  _pkPeso(r, lista) { const tot = lista.reduce((s, x) => s + x.p, 0); let v = r() * tot; for (const x of lista) { v -= x.p; if (v <= 0) return x; } return lista[lista.length - 1]; },
  _um(a) { return a && a.length ? a[Math.floor(Math.random() * a.length)] : ''; },
  /* concordância de gênero do PNJ: "cansad[o|a]" */
  _g(t, g) { return String(t).replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m, a, b) => (g === 'f' ? b : a)); },
  _cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); },
  _min(s) { s = String(s || ''); return s.charAt(0).toLowerCase() + s.slice(1); },
  _ponto(s) { s = String(s || '').trim(); return !s || /[.!?…»]$/.test(s) || /[.!?…]\)$/.test(s) ? s : s + '.'; },
  _norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim(); },
  _str(x) { if (typeof x === 'string') return x; if (x && typeof x === 'object') return String(x.txt || x.t || x.n || x.desc || x.d || ''); return x === undefined || x === null ? '' : String(x); },
  /* texto vindo de fora (cultura, rumor): sem chaves, sem HTML, aspas internas viram «» */
  _limpa(s) {
    let t = DIALOGO._str(s).replace(/[{}<>]/g, '').trim();
    t = t.replace(/^[\s"“”«»—–-]+/, '').replace(/[\s"“”«»]+$/, '');
    t = t.replace(/["“]([^"”]*)["”]/g, '«$1»').replace(/["“”]/g, '');
    return t.replace(/\s+/g, ' ').trim();
  },
  _pn(p) { return String(p.nome || '').split(' ')[0] || p.nome; },
  _nomeLocal(local) { return (LOCAIS[local] && LOCAIS[local].n) || 'este lugar'; },
  _regDe(L) { return L && typeof REGIOES !== 'undefined' && REGIOES[L.reg] ? L.reg : 'brumafunda'; },
  _r1(v) { return Math.max(0.1, Math.round(v * 10) / 10); },
  /* valor em po ajustado ao nível da região */
  _val(reg, base) { const nv0 = (REGIOES[reg] || { nv: [1] }).nv[0]; return DIALOGO._r1(base * (1 + (nv0 - 1) * 0.3)); },
  /* dinheiro em texto: usa o BOLSO do motor quando existe */
  _din(po) {
    const pc = Math.round((+po || 0) * 100);
    if (typeof BOLSO !== 'undefined' && BOLSO && typeof BOLSO.texto === 'function') return BOLSO.texto(pc);
    if (pc <= 0) return '0 pc';
    const a = Math.floor(pc / 100), b = Math.floor((pc % 100) / 10), c = pc % 10;
    return U.lista([a ? a + ' po' : '', b ? b + ' pp' : '', c ? c + ' pc' : ''].filter(Boolean));
  },
  _dominio(reg) { return ({ durnhal: 'ferro', vale_putrido: 'ferro', terra_magra: 'ferro', aelvarin: 'vida', sahrim: 'memoria', mares_cinzentas: 'veu' })[reg] || null; },
  _racaN(p) { return DIALOGO._g(({ elfo: 'elf[o|a]', halfling: 'halfling', gnomo: 'gnom[o|a]', anao: 'an[ão|ã]', meioorc: 'mei[o|a]-orc', meioelfo: 'mei[o|a]-elf[o|a]' })[p.raca] || '', p.g); },
  _atNome(rot, g) { return rot === 'amistoso' ? (g === 'f' ? 'amistosa' : 'amistoso') : rot; },
  /* marcadores próprios: %n (primeiro nome), %N (nome inteiro), %lugar, %reg, %est, %papel e campos da vontade */
  _marca(t, p, x = {}) {
    const L = LOCAIS[p.local] || {}, R = REGIOES[p.reg] || {};
    return DIALOGO._g(String(t), p.g)
      .replace(/%nm\b/g, DIALOGO._pn(p)).replace(/%N\b/g, p.nome).replace(/%n\b/g, DIALOGO._pn(p))
      .replace(/%lugar\b/g, L.n || 'este lugar').replace(/%reg\b/g, R.n || 'esta terra').replace(/%est\b/g, L.estalagem || 'a estalagem')
      .replace(/%papel\b/g, p.papelN)
      .replace(/%(\w+)/g, (m, k) => (x[k] !== undefined ? String(x[k]) : (p.vontade && p.vontade[k] !== undefined ? String(p.vontade[k]) : m)));
  },
  _narr(p, t, x) { return DIALOGO._cap(DIALOGO._marca(t, p, x)); },
  _frasesDesc(desc, max) {
    const fs = String(desc || '').split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s && !DIALOGO.RX_PNJ.test(s) && !DIALOGO.RX_SPOILER.test(s));
    if (!fs.length) return '';
    /* não começa por frase que depende da anterior ("Ele nunca...", "Mas...", "Ali...") */
    const solta = s => !/^(Ele|Ela|Eles|Elas|Isso|Isto|Aquilo|Mas|E|Por isso|Também|Lá|Ali|Aí|Depois|Então|Dele|Dela|Deles|Delas|Nele|Nela|Seu|Sua|Seus|Suas|O mesmo|A mesma|Esse|Essa|Este|Esta|Outro|Outra)\b/.test(s);
    const boas = fs.map((s, i) => (solta(s) ? i : -1)).filter(i => i >= 0);
    const i = boas.length ? boas[Math.floor(Math.random() * boas.length)] : 0;
    return fs.slice(i, i + Math.max(1, max || 1)).join(' ');
  },
  RX_PNJ: /\bpilar(es)?\b|\baspectos?\b/i,
  RX_SPOILER: /primeiro mundo|primeiro corte|cortad[ao] em dez|em dez peda|dez peda[çc]os|morte una foi|sustent/i,

  /* ---------- estado persistente (G.dialogo) ---------- */
  _st() {
    if (!G.dialogo || typeof G.dialogo !== 'object') G.dialogo = {};
    const d = G.dialogo;
    d.v = DIALOGO.VERSAO; d.p = d.p || {}; d.recados = d.recados || []; d.lugar = d.lugar || {};
    return d;
  },
  _ps(pid) { const d = DIALOGO._st(); if (!d.p[pid]) d.p[pid] = { d: 0, n: 0, ult: 0, temas: {}, tent: {}, fav: 0, seg: 0, ler: 0 }; const ps = d.p[pid]; ps.temas = ps.temas || {}; ps.tent = ps.tent || {}; return ps; },
  _psLer(pid) { return (G && G.dialogo && G.dialogo.p && G.dialogo.p[pid]) || null; },
  _lugar(local) { const d = DIALOGO._st(); return (d.lugar[local] = d.lugar[local] || {}); },
  _lugarLer(local) { return (G && G.dialogo && G.dialogo.lugar && G.dialogo.lugar[local]) || {}; },
  /* limpa o que não volta mais: gente que já foi embora há meses, recados vencidos */
  _podar() {
    const d = DIALOGO._st(), hoje = Math.floor(G.dia);
    for (const [pid, ps] of Object.entries(d.p)) if (!pid.endsWith('|f') && (ps.ult || 0) < hoje - 90 && !(ps.foraAte > G.dia) && !d.recados.some(r => r.de === pid)) delete d.p[pid];
    d.recados = d.recados.filter(r => (r.ate || 0) >= hoje);
    for (const [k, lg] of Object.entries(d.lugar)) if (!(lg.raiva > G.dia || lg.frio > G.dia || lg.medo > G.dia)) delete d.lugar[k];
  },

  /* ---------- quem mora onde ---------- */
  _esp(local) {
    if (DIALOGO.LUGARES[local]) return DIALOGO.LUGARES[local];
    const L = LOCAIS[local] || {};
    const T = DIALOGO.TIPOS[L.tipo];
    if (!T) return {};
    return { n: T.n, papeis: T.papeis.slice(), guarda: !!T.guarda, semGuarda: !T.guarda, nada: !!T.nada, capangas: !!T.capangas };
  },
  _pistas(local) {
    const L = LOCAIS[local] || {};
    const txt = DIALOGO._norm(`${L.n || ''} ${L.desc || ''}`);
    return DIALOGO.PISTAS_LUGAR.filter(([re]) => re.test(txt));
  },
  _slots(local) {
    const L = LOCAIS[local], esp = DIALOGO._esp(local), sv = L.serv || [];
    if (esp.nada) return [];
    const out = [];
    if (sv.includes('taverna')) out.push({ k: 'tav', papel: 'taverneiro', fixo: 1 });
    if (sv.includes('templo')) out.push({ k: 'tpl', papel: 'sacerdote', fixo: 1 });
    if (sv.includes('loja') && L.loja) out.push({ k: 'loj', papel: 'comerciante', fixo: 1 });
    if (sv.includes('ferreiro')) out.push({ k: 'fer', papel: 'ferreiro', fixo: 1 });
    let n = esp.n !== undefined ? esp.n : ({ cidade: 4, vila: 3, porto: 3, fortaleza: 2, templo: 2, marco: 2, ruina: 1, masmorra: 0, palacio: 0 }[L.tipo]);
    if (n === undefined) n = 1;
    if (!n) for (const [, , extra] of DIALOGO._pistas(local)) n = Math.max(n, extra || 0);
    const guarda = DIALOGO._temGuarda(local);
    for (let i = 0; i < n; i++) out.push({ k: 'p' + i, papel: i === 0 && guarda ? 'guarda' : null, fixo: 0 });
    return out;
  },
  _temGuarda(local) {
    const L = LOCAIS[local] || {}, esp = DIALOGO._esp(local);
    if (esp.nada || esp.semGuarda) return false;
    if (esp.guarda) return true;
    return ['cidade', 'vila', 'porto', 'fortaleza', 'palacio'].includes(L.tipo);
  },
  _epoca(local, k) { const off = DIALOGO._hash(local + ':' + k) % 10; return Math.floor((Math.floor(G.dia) + off) / 10); },
  _peso(P, L, local) {
    const o = P.onde;
    if (!o) return 0;
    if (o.so && !o.so.includes(L.reg)) return 0;
    if (o.serv && !(L.serv || []).includes(o.serv)) return 0;
    let w = (o.t && o.t[L.tipo]) || 0;
    if (o.r && o.r[L.reg] !== undefined) w *= o.r[L.reg];
    if (o.l && o.l[local]) w += o.l[local];
    return w;
  },
  _sortearPapel(r, local) {
    const L = LOCAIS[local], esp = DIALOGO._esp(local);
    const pistas = DIALOGO._pistas(local);
    let cands;
    if (esp.papeis && esp.papeis.length) {
      const lista = esp.papeis.slice();
      for (const [, ps] of pistas) for (const id of ps) if (DIALOGO.PAPEIS[id]) lista.push(id);
      cands = lista.filter(id => DIALOGO.PAPEIS[id]).map(id => ({ id, p: 1 }));
    } else {
      const bonus = {};
      for (const [, ps] of pistas) for (const id of ps) bonus[id] = (bonus[id] || 0) + 4;
      cands = Object.entries(DIALOGO.PAPEIS).filter(([, P]) => !P.fixo).map(([id, P]) => ({ id, p: DIALOGO._peso(P, L, local) + (bonus[id] || 0) })).filter(x => x.p > 0);
    }
    if (!cands.length) return 'peregrino';
    return DIALOGO._pkPeso(r, cands).id;
  },
  _sortearRaca(r, local, papel) {
    const L = LOCAIS[local] || {};
    const x = r();
    if (local === 'coracao_seiva') return ['sacerdote', 'comerciante', 'guarda', 'ferreiro'].includes(papel) ? (x < 0.9 ? 'elfo' : 'humano') : (x < 0.45 ? 'elfo' : 'humano');
    if (local === 'clareira_dizimo' && (papel === 'guarda' || papel === 'coletor')) return x < 0.85 ? 'elfo' : 'humano';
    if (local === 'charco_juncos') return x < 0.85 ? 'halfling' : 'humano';
    if (local === 'arquivo_areia' || papel === 'copista') return x < 0.85 ? 'gnomo' : 'humano';
    if (L.reg === 'durnhal' && x < 0.15) return 'anao';
    if (L.reg === 'planicie_rubra' && x < 0.12) return 'meioorc';
    if (x > 0.95) return 'meioelfo';
    return 'humano';
  },
  _sortearIdade(r, P, raca) {
    if (P.idade) return DIALOGO._pk(r, P.idade);
    const x = r();
    if (raca === 'elfo') return x < 0.8 ? 'adulto' : 'jovem';
    return x < 0.25 ? 'jovem' : x < 0.75 ? 'adulto' : 'velho';
  },
  _nome(r, raca, g, c) {
    const N = DIALOGO.NOMES_RACA[raca];
    const x = r(), y = r();
    const pre = N ? DIALOGO._pk(r, N[g]) : DIALOGO._pk(r, x < 0.8 && c.nomes[g].length ? c.nomes[g] : DIALOGO.NOMES[g]);
    const sob = N ? DIALOGO._pk(r, N.s) : DIALOGO._pk(r, y < 0.8 && c.nomes.s.length ? c.nomes.s : DIALOGO.NOMES.s);
    return DIALOGO._limpa(`${pre} ${sob}`) || 'Alguém';
  },
  _aparencia(r, raca, g, c, reg) {
    const x = r();
    const base = DIALOGO.CULT_BASE[reg] || {};
    let lista;
    if (DIALOGO.APAR_RACA[raca] && x < 0.45) lista = DIALOGO.APAR_RACA[raca];
    else if (c.ext && c.aparenciaExt.length && x < 0.8) lista = c.aparenciaExt;
    else if ((base.aparencia || []).length && x < 0.62) lista = base.aparencia;
    else lista = DIALOGO.APAR;
    return DIALOGO._ponto(DIALOGO._cap(DIALOGO._limpa(DIALOGO._g(DIALOGO._pk(r, lista), g))));
  },
  _rotulo(papel, local, g) {
    const P = DIALOGO.PAPEIS[papel], L = LOCAIS[local] || {}, esp = DIALOGO._esp(local);
    const n = (esp.rotulo && esp.rotulo[papel]) || (P.rot ? P.rot(L, local, DIALOGO._regDe(L)) : null) || P.n;
    return Array.isArray(n) ? (g === 'f' ? n[1] : n[0]) : String(n);
  },
  _sortearVontade(r, papel, local, g) {
    const P = DIALOGO.PAPEIS[papel] || {}, reg = DIALOGO._regDe(LOCAIS[local]);
    const ids = (P.vont || Object.keys(DIALOGO.VONTADES)).filter(id => { const V = DIALOGO.VONTADES[id]; return V && (!V.regs || V.regs.includes(reg)); });
    const id = DIALOGO._pk(r, ids.length ? ids : ['comida']);
    const V = DIALOGO.VONTADES[id];
    const prm = V.prm ? V.prm(r, local, g, papel) : {};
    const fonte = (V.txtPapel && V.txtPapel[papel]) || V.txt;
    const txt = DIALOGO._sub(DIALOGO._g(DIALOGO._pk(r, fonte), g), prm);
    return Object.assign({ id, txt }, prm);
  },
  _sortearSegredo(r, papel, local, g) {
    const P = DIALOGO.PAPEIS[papel] || {}, reg = DIALOGO._regDe(LOCAIS[local]);
    const ids = (P.seg || Object.keys(DIALOGO.SEGREDOS)).filter(id => { const S = DIALOGO.SEGREDOS[id]; return S && (!S.regs || S.regs.includes(reg)); });
    const id = DIALOGO._pk(r, ids.length ? ids : ['divida']);
    const S = DIALOGO.SEGREDOS[id];
    const prm = S.prm ? S.prm(r, local, g) : {};
    return { id, dica: DIALOGO._sub(DIALOGO._g(DIALOGO._pk(r, S.dica), g), prm), conf: DIALOGO._sub(DIALOGO._g(DIALOGO._pk(r, S.conf), g), prm) };
  },
  _sub(t, prm) { return String(t).replace(/%(\w+)/g, (m, k) => (prm[k] !== undefined ? String(prm[k]) : m)); },
  _gerar(local, slot, pid) {
    const L = LOCAIS[local], reg = DIALOGO._regDe(L);
    const r = DIALOGO._rng(`${G.id || 'vaelmor'}|${G.ciclo || 0}|${pid}`);
    const esp = DIALOGO._esp(local);
    const papel = slot.papel || DIALOGO._sortearPapel(r, local);
    const P = DIALOGO.PAPEIS[papel] || DIALOGO.PAPEIS.peregrino;
    const g = P.g || (r() < 0.5 ? 'm' : 'f');
    const raca = DIALOGO._sortearRaca(r, local, papel);
    const c = DIALOGO._cult(reg, local);
    const idade = DIALOGO._sortearIdade(r, P, raca);
    const nome = DIALOGO._nome(r, raca, g, c);
    const jeito = esp.jeito || DIALOGO._pk(r, P.jeitos || DIALOGO.JEITOS_COMUNS);
    const aparencia = DIALOGO._aparencia(r, raca, g, c, reg);
    const vontade = DIALOGO._sortearVontade(r, papel, local, g);
    const segredo = DIALOGO._sortearSegredo(r, papel, local, g);
    const J = DIALOGO.JEITOS[jeito] || {};
    let atBase = (P.at || 0) + (J.at || 0) + DIALOGO._modForasteiros(c);
    const x = r();
    atBase += x < 0.12 ? -2 : x < 0.3 ? -1 : x < 0.72 ? 0 : x < 0.9 ? 1 : 2;
    const fac = typeof P.fac === 'function' ? P.fac(local, reg) : P.fac === 'regiao' ? DIALOGO._dominio(reg) : (P.fac || null);
    const inc = r() < ((P.inc || 0) + (jeito === 'devoto' ? 0.3 : 0) + (P.guarda && fac === 'ferro' ? 0.3 : 0));
    const sub = DIALOGO._val(reg, (P.sub || 0.5) * (jeito === 'ganancioso' ? 0.8 : 1));
    return {
      id: pid, local, reg, slot: slot.k, fixo: !!slot.fixo, nome, g, genero: g, idade, raca, papel, papelN: DIALOGO._rotulo(papel, local, g),
      aparencia, jeito, vontade, segredo, atBase: U.clamp(atBase, -3, 3), fac, inc, sub,
      guarda: !!P.guarda, vend: !!P.vend, vuln: !!P.vuln || idade === 'crianca', devoto: !!P.devoto || jeito === 'devoto'
    };
  },
  _retratos(p) {
    const rot = G && G.herois ? DIALOGO._atRot(DIALOGO._atNum(p)) : 'indiferente';
    return [{ pessoa: { nome: p.nome, papel: p.papel, rotulo: p.papelN, reg: p.reg, raca: p.raca, genero: p.genero || p.g || '', idade: p.idade, aparencia: p.aparencia, humor: rot, semente: p.id } }];
  },

  /* ---------- cultura da região: CULTURAS[reg] quando existe, senão os textos daqui ---------- */
  /* com local, a comarca do lugar (COMARCAS, quando existe) tempera a cultura da região */
  _cult(reg, local) {
    const c = DIALOGO._cultReg(reg);
    const cm = local ? DIALOGO._comarca(local) : null;
    c.tiques = []; c.sotaque = ''; c.marcos = []; c.costumesCm = []; c.comarca = null;
    if (cm) DIALOGO._mesclarComarca(c, cm);
    return c;
  },
  /* comarca do lugar: LOCAIS[id].comarca, ou a de centro mais próximo na mesma região */
  _comarca(local) {
    if (typeof COMARCAS === 'undefined' || !COMARCAS || typeof COMARCAS !== 'object') return null;
    const L = LOCAIS[local];
    if (!L) return null;
    if (L.comarca && COMARCAS[L.comarca] && typeof COMARCAS[L.comarca] === 'object') return COMARCAS[L.comarca];
    const reg = DIALOGO._regDe(L);
    let melhor = null, d = Infinity;
    for (const cm of Object.values(COMARCAS)) {
      if (!cm || typeof cm !== 'object' || cm.reg !== reg) continue;
      const xy = DIALOGO._xy(cm.centro);
      if (!xy || typeof L.x !== 'number') continue;
      const dd = (xy[0] - L.x) ** 2 + (xy[1] - L.y) ** 2;
      if (dd < d) { d = dd; melhor = cm; }
    }
    return melhor;
  },
  _xy(c) {
    if (!c) return null;
    if (typeof c === 'string' && LOCAIS[c]) return [LOCAIS[c].x, LOCAIS[c].y];
    if (Array.isArray(c) && c.length >= 2 && isFinite(+c[0])) return [+c[0], +c[1]];
    if (typeof c === 'object' && isFinite(+c.x)) return [+c.x, +c.y];
    return null;
  },
  _mesclarComarca(c, cm) {
    const S = DIALOGO._str;
    const strs = v => (Array.isArray(v) ? v.map(S).map(s => s.trim()).filter(Boolean) : (S(v).trim() ? [S(v).trim()] : []));
    c.comarca = cm;
    if (S(cm.povo).trim()) c.povo = S(cm.povo).trim();
    const antes = (k, v) => { const a = strs(v); if (a.length) c[k] = a.concat(c[k] || []); };
    antes('estrada', cm.estrada); antes('pequenas', cm.pequenas); antes('lendas', cm.lendas); antes('leis', cm.lei);
    c.costumesCm = strs(cm.costumes);
    if (cm.prato) c.comidas = [cm.prato].concat(c.comidas);
    if (cm.bebida) c.bebidas = [cm.bebida].concat(c.bebidas);
    c.marcos = Array.isArray(cm.marcos) ? cm.marcos.filter(m => m && (typeof m === 'string' || typeof m === 'object')) : [];
    const f = cm.fala;
    if (Array.isArray(f)) c.tiques = strs(f);
    else if (f && typeof f === 'object') { c.tiques = [].concat(...['tiques', 'bordoes', 'expressoes', 'interjeicoes', 'frases'].map(k => strs(f[k]))); c.sotaque = S(f.desc || f.sotaque || '').trim(); }
    else if (typeof f === 'string') {
      /* texto corrido: a primeira frase descreve o jeito de falar; o que vem entre aspas vira bordão */
      const s = f.trim();
      c.sotaque = (s.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/)[0] || s).replace(/["“”«»]/g, '').trim();
      const cand = s.split('"').filter((x, i) => i % 2 === 1).concat([...s.matchAll(/[“«]([^”»]{6,140})[”»]/g)].map(m => m[1]));
      c.tiques = cand.map(x => x.trim()).filter(x => x.length >= 6 && x.length <= 70 &&/\s/.test(x) && /^[A-Za-zÀ-ÿ¡¿]/.test(x) && !DIALOGO.RX_PNJ.test(x));
    }
  },
  _cultReg(reg) {
    const base = DIALOGO.CULT_BASE[reg] || DIALOGO.CULT_BASE.limiar;
    const ext = (typeof CULTURAS !== 'undefined' && CULTURAS && typeof CULTURAS === 'object' && CULTURAS[reg] && typeof CULTURAS[reg] === 'object') ? CULTURAS[reg] : null;
    const S = DIALOGO._str;
    const strs = v => (Array.isArray(v) ? v.map(S).map(s => s.trim()).filter(Boolean) : []);
    const objs = v => (Array.isArray(v) ? v.filter(x => x && (typeof x === 'object' || typeof x === 'string')) : []);
    const lista = k => { const e = ext ? strs(ext[k]) : []; return e.length ? e : (base[k] || []); };
    const listaO = k => { const e = ext ? objs(ext[k]) : []; return e.length ? e : (base[k] || []); };
    const texto = k => { const e = ext ? S(ext[k]).trim() : ''; return e || base[k] || ''; };
    const objeto = k => (ext && ext[k] && typeof ext[k] === 'object' && !Array.isArray(ext[k]) ? ext[k] : (base[k] || null));
    const nm = ext && ext.nomes && typeof ext.nomes === 'object' ? ext.nomes : {};
    const bn = base.nomes || DIALOGO.NOMES;
    const nomes = { m: strs(nm.m), f: strs(nm.f), s: strs(nm.sobrenomes || nm.s) };
    if (!nomes.m.length) nomes.m = bn.m;
    if (!nomes.f.length) nomes.f = bn.f;
    if (!nomes.s.length) nomes.s = bn.s;
    const festas = listaO('festas').filter(f => f && typeof f === 'object' && +f.dia >= 1 && +f.dia <= 360);
    /* listas de fala das CULTURAS: só o que está entre aspas sai da boca; gesto descrito no infinitivo fica à parte */
    const ditos = k => {
      const r = { falas: [], gestos: [], xing: [] };
      for (const s of ext ? strs(ext[k]) : []) { const d = DIALOGO._dito(s); if (d.gesto) r.gestos.push(d.gesto); else if (d.fala) (d.xing ? r.xing : r.falas).push(d.fala); }
      if (!r.falas.length) r.falas = base[k] || [];
      return r;
    };
    const sd = ditos('saudacoes'), dp = ditos('despedidas'), ex = ditos('expressoes');
    return {
      ext: !!ext, reg, povo: texto('povo'), resumo: texto('resumo'), valores: lista('valores'), tabus: lista('tabus'),
      saudacoes: sd.falas, gestosSauda: sd.gestos, despedidas: dp.falas, gestosTchau: dp.gestos, expressoes: ex.falas, xingamentos: ex.xing,
      proverbios: ditos('proverbios').falas, juramentos: ditos('juramentos').falas,
      forasteiros: ext && ext.forasteiros !== undefined ? ext.forasteiros : base.forasteiros,
      nomes, aparenciaExt: ext ? strs(ext.aparencia) : [], roupas: texto('roupas'), arquitetura: texto('arquitetura'), oficios: lista('oficios'),
      comidas: listaO('comidas'), bebidas: listaO('bebidas'), fe: objeto('fe'), mortos: texto('mortos'), leis: lista('leis'), castigo: objeto('castigo') || {},
      musica: texto('musica'), cancoes: listaO('cancoes'), festas: festas.length ? festas : (base.festas || []), moeda: objeto('moeda'),
      estrada: lista('estrada'), noite: lista('noite'), estalagem: lista('estalagem'), lendas: lista('lendas'), pequenas: lista('pequenas')
    };
  },
  /* item de fala vindo das CULTURAS: '"Fala." (explicação)' -> fala; 'Tocar o peito e...' -> gesto; descrição sem aspas -> nada */
  _dito(s) {
    s = DIALOGO._str(s).trim();
    if (!s) return {};
    if (/^[A-Za-zÀ-ÿ]+r(-se)?[\s:,]/.test(s)) return { gesto: s };
    const q = s.split('"').filter((x, i) => i % 2 === 1).concat([...s.matchAll(/[“«]([^”»]+)[”»]/g)].map(m => m[1])).map(x => x.trim()).filter(x => x.length > 1);
    if (!q.length) return {};
    return { fala: q[0], xing: /xingamento|insulto/i.test(s) };
  },
  /* o jeito da região com forasteiros vira um ajuste na atitude inicial (-2 a +2) */
  _modForasteiros(c) {
    const f = c.forasteiros;
    if (typeof f === 'number' && isFinite(f)) return U.clamp(Math.round(f), -2, 2);
    if (f && typeof f === 'object') for (const k of ['mod', 'at', 'atitude', 'v', 'valor']) if (typeof f[k] === 'number') return U.clamp(Math.round(f[k]), -2, 2);
    const s = DIALOGO._norm(typeof f === 'string' ? f : DIALOGO._str(f) || (f && f.atitude) || '');
    if (!s) return 0;
    if (/hostil|odei|odio|apedrej|expuls|detest|inimig|matam|nao toler/.test(s)) return -2;
    if (/desconfi|fechad|receos|\bfrios?\b|medo|suspeit|reservad|cautel|evitam|calad/.test(s)) return -1;
    if (/acolhe|hospita|generos|calor|amistos|curios|bem vind|recebem bem|gostam|abert/.test(s)) return 1;
    return 0;
  },
  /* frase dita por alguém: explicações entre parênteses ficam de fora da boca */
  _fala(s) { return DIALOGO._ponto(DIALOGO._cap(DIALOGO._limpa(DIALOGO._str(s).replace(/\s*\([^)]*\)/g, '')))); },

  /* ---------- atitude ---------- */
  _atNum(p) {
    const ps = DIALOGO._psLer(p.id) || {};
    let v = p.atBase || 0;
    const rep = (G && G.rep) || {};
    const rp = rep.povo || 0;
    if (rp >= 3) v += 1; else if (rp <= -3) v -= 1;
    if (p.fac) { const rf = rep[p.fac] || 0; if (rf >= 3) v += 1; else if (rf <= -3) v -= 2; }
    const g = H.grupo();
    const tmax = g.reduce((m, h) => Math.max(m, h.trevas || 0), 0);
    if (tmax >= 7 && !['contrabandista', 'desertor', 'mercenario', 'salteador'].includes(p.papel)) v -= 1;
    if (g.some(h => DIALOGO.marcado(h))) v -= 1;
    const lg = DIALOGO._lugarLer(p.local);
    if (lg.raiva && lg.raiva > G.dia) v -= 2; else if (lg.frio && lg.frio > G.dia) v -= 1;
    v += ps.d || 0;
    return U.clamp(Math.round(v), -5, 5);
  },
  _atRot(n) { return n <= -2 ? 'hostil' : n >= 2 ? 'amistoso' : 'indiferente'; },
  _mudar(p, delta, msgs) {
    if (!delta) return DIALOGO._atRot(DIALOGO._atNum(p));
    const ps = DIALOGO._ps(p.id);
    const antes = DIALOGO._atRot(DIALOGO._atNum(p));
    ps.d = U.clamp((ps.d || 0) + delta, -8, 8);
    const depois = DIALOGO._atRot(DIALOGO._atNum(p));
    if (msgs && antes !== depois) msgs.push({ k: delta > 0 ? 'bom' : 'mau', t: `${DIALOGO._pn(p)} agora está ${DIALOGO._atNome(depois, p.g)} com vocês` });
    return depois;
  },
  /* CD social contra esta pessoa */
  _cd(p, a) {
    const nv0 = (REGIOES[p.reg] || { nv: [1] }).nv[0];
    let cd = 10 + Math.min(4, Math.ceil(nv0 / 2));
    const at = DIALOGO._atNum(p);
    if (a !== 'ler') { if (at <= -2) cd += 3; else if (at >= 2) cd -= 2; }
    const J = DIALOGO.JEITOS[p.jeito] || {};
    cd += (J.cd && J.cd[a]) || 0;
    if (a === 'intimidar' && p.guarda) cd += 3;
    if (a === 'intimidar' && p.vuln) cd -= 3;
    if (a === 'enganar' && p.devoto) cd += 1;
    const lg = DIALOGO._lugarLer(p.local);
    if (a === 'intimidar' && lg.medo > G.dia) cd -= 2;
    return U.clamp(cd, 8, 20);
  },
  _desconto(local, pct, dias, msgs) {
    G.descontos = G.descontos || {};
    const atual = G.descontos[local];
    if (pct > 0 && atual && atual.pct >= pct && atual.ate >= G.dia) return;
    G.descontos[local] = { pct, ate: G.dia + dias };
    if (msgs) msgs.push(pct > 0 ? { k: 'bom', t: `Desconto de ${pct}% nas compras em ${DIALOGO._nomeLocal(local)} por ${dias} dias` } : { k: 'mau', t: `Preços ${-pct}% mais altos em ${DIALOGO._nomeLocal(local)} por ${dias} dias` });
  },
  /* um gesto de bondade de vez em quando tira um pouco de trevas (no máximo um a cada 30 dias) */
  _redimir(fx) {
    const d = DIALOGO._st();
    const h = (G.cena && H.porId(G.cena.ator)) || H.grupo()[0];
    if (!h || !(h.trevas > 0) || (d.redencao !== undefined && d.redencao > G.dia - 30)) return;
    d.redencao = G.dia;
    fx.push({ trevas: -1, em: 'ator' });
  },

  /* ---------- falas ---------- */
  _gesto(p, rot) {
    const J = DIALOGO.JEITOS[p.jeito] || {};
    const t = J.gesto && Math.random() < 0.4 ? DIALOGO._um(J.gesto) : DIALOGO._um(DIALOGO.T.gestos[rot || 'indiferente']);
    return DIALOGO._narr(p, t);
  },
  /* uma fala: gesto opcional + "fala com o jeito da pessoa e o tempero da região" */
  _diz(p, frase, o = {}) {
    const J = DIALOGO.JEITOS[p.jeito] || {};
    /* frase vazia (um módulo que envolve _falatorio pode não ter nada a dizer): nada sai da boca */
    if (!String(frase || '').trim()) return '';
    const c = DIALOGO._cult(p.reg, p.local);
    let fala = DIALOGO._ponto(DIALOGO._cap(DIALOGO._marca(frase, p, o.x).trim()));
    const abre = !o.semAbre && Math.random() < 0.3 ? DIALOGO._um(J.abre) : '';
    const fecha = !o.semFecha && Math.random() < 0.4 ? DIALOGO._g(DIALOGO._um(J.fecha), p.g) : '';
    let tempero = '';
    if (!o.semTempero && o.rot === 'hostil' && c.xingamentos.length && Math.random() < 0.3) tempero = DIALOGO._fala(DIALOGO._um(c.xingamentos));
    else if (!o.semTempero && c.tiques.length && Math.random() < 0.25) tempero = DIALOGO._fala(DIALOGO._um(c.tiques));
    else if (!o.semTempero && Math.random() < 0.22) {
      if (c.proverbios.length && Math.random() < 0.5) tempero = `${DIALOGO._um(DIALOGO.T.prov)} «${DIALOGO._ponto(DIALOGO._cap(DIALOGO._limpa(DIALOGO._um(c.proverbios))))}»`;
      else if (c.expressoes.length) tempero = DIALOGO._fala(DIALOGO._um(c.expressoes));
    }
    fala = [abre, fala, fecha, tempero].filter(Boolean).join(' ');
    const gesto = o.gesto !== undefined ? o.gesto : (!o.semGesto && Math.random() < 0.45 ? DIALOGO._gesto(p, o.rot || DIALOGO._atRot(DIALOGO._atNum(p))) : '');
    return `${gesto ? gesto + ' ' : ''}"${fala}"`;
  },
  _apresentacao(p) {
    const raca = p.raca !== 'humano' ? DIALOGO._racaN(p) + ', ' : '';
    let t = `${p.nome}, ${raca}${p.papelN}. ${p.aparencia}`;
    if (p.papel === 'vazio') t += ' Olha para vocês como quem tenta lembrar de onde os conhece.';
    if (p.jeito === 'sorridente') t += ' Sorri o tempo todo, mesmo quando não há motivo.';
    const c = DIALOGO._cult(p.reg, p.local);
    if (c.comarca && c.sotaque && Math.random() < 0.5) {
      const povo = DIALOGO._limpa(String(c.comarca.povo || '').replace(/\s*\([^)]*\)/g, '').split(/[,;]/)[0]).trim().replace(/^(os|as|o|a)\s+/i, '');
      t += ` Tem o jeito de falar ${povo ? 'dos ' + povo : 'da gente daqui'}: ${DIALOGO._min(DIALOGO._fala(c.sotaque))}`;
    }
    return t;
  },
  _saudacao(p, rot, novo) {
    const c = DIALOGO._cult(p.reg, p.local), P = DIALOGO.PAPEIS[p.papel] || {};
    let frase;
    const x = Math.random();
    if (!novo && x < 0.6) frase = DIALOGO._um(DIALOGO.T.revisita[rot]);
    else if (rot !== 'hostil' && c.saudacoes.length && x < 0.85) frase = DIALOGO._fala(DIALOGO._um(c.saudacoes)) + (Math.random() < 0.5 ? ' ' + DIALOGO._um(DIALOGO.T.sauda[rot]) : '');
    else if (rot === 'hostil' && c.xingamentos.length && x < 0.6) frase = DIALOGO._um(DIALOGO.T.sauda.hostil) + ' ' + DIALOGO._fala(DIALOGO._um(c.xingamentos));
    else if (P.sauda && Math.random() < 0.5) frase = DIALOGO._um(P.sauda);
    else frase = DIALOGO._um(DIALOGO.T.sauda[rot]);
    const gesto = rot !== 'hostil' && c.gestosSauda.length && Math.random() < 0.3
      ? `${DIALOGO._pn(p)} cumprimenta como se faz por aqui: ${DIALOGO._min(DIALOGO._ponto(DIALOGO._limpa(DIALOGO._um(c.gestosSauda))))}`
      : DIALOGO._gesto(p, rot);
    return DIALOGO._diz(p, frase, { rot, gesto });
  },
  _reacaoGrupo(p) {
    const g = H.grupo();
    const marc = g.find(h => DIALOGO.marcado(h));
    const esc = g.slice().sort((a, b) => (b.trevas || 0) - (a.trevas || 0))[0];
    const lg = DIALOGO._lugarLer(p.local);
    const rp = (G.rep && G.rep.povo) || 0;
    if (lg.raiva > G.dia) return DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.raiva));
    if (marc && Math.random() < 0.8) return DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.marca), { h: marc.nome });
    if (esc && (esc.trevas || 0) >= 6 && Math.random() < 0.6) return DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.trevas), { h: esc.nome });
    if (rp >= 3 && Math.random() < 0.5) return DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.repBoa));
    if (rp <= -3 && Math.random() < 0.6) return DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.repMa));
    return '';
  },
  _falatorio(p) {
    const c = DIALOGO._cult(p.reg, p.local);
    const est = DIALOGO._estadoMundo(p.reg);
    if (est.length && Math.random() < 0.35) return DIALOGO._um(est);
    const pool = [...c.pequenas, ...c.lendas].map(DIALOGO._limpa).filter(s => s && !DIALOGO.RX_PNJ.test(s));
    const meu = DIALOGO.FALA_REG[p.reg] || DIALOGO.FALA_REG.limiar;
    return pool.length && Math.random() < 0.65 ? DIALOGO._um(pool) : DIALOGO._um(meu);
  },
  /* o que mudou no mundo, contado como boato torto */
  _estadoMundo(reg) {
    const out = [];
    for (const [k, v] of Object.entries(G.aspectos || {})) if (v === 'destruido' && DIALOGO.ASP_FIM[k]) out.push(DIALOGO.ASP_FIM[k]);
    for (const [k, v] of Object.entries(G.imperadores || {})) {
      const F = DIALOGO.FAC[k];
      if (v !== 'reina' && F && F.estado && F.estado[v] && (DIALOGO._dominio(reg) === k || Math.random() < 0.4)) out.push(DIALOGO._um(F.estado[v]));
    }
    for (const [n, t] of DIALOGO.SINO) if ((G.sino || 0) >= n) out.push(t);
    return out;
  },

  /* ---------- cena da conversa ---------- */
  _def() { const id = G && G.cena && G.cena.id; const def = id && C.cenas[id]; return def && def.dlg ? def : null; },
  _nosBase() {
    const sair = () => [{ t: 'Voltar a conversar', ir: 'hub' }, { t: 'Ir embora', fim: true }];
    const no = fx => Object.assign({ txt: '…', op: sair() }, fx ? { fx } : {});
    return {
      hub: no([{ _int: 'dlg_hub' }]),
      r: no(),
      tchau: { txt: '…', op: [{ t: 'Ir embora', fim: true }, { t: 'Voltar e perguntar mais uma coisa', ir: 'hub' }] },
      g_venceu: no([{ _int: 'dlg_guarda', r: 'venceu' }]),
      g_fugiu: no([{ _int: 'dlg_guarda', r: 'fugiu' }]),
      g_preso: no([{ _int: 'dlg_guarda', r: 'preso' }]),
      paz_ok: no([{ _int: 'dlg_segredo', k: 'paz_ok' }]),
      paz_fuga: no([{ _int: 'dlg_segredo', k: 'paz_fuga' }])
    };
  },
  _opsVolta() { return [{ t: 'Voltar a conversar', ir: 'hub' }, { t: 'Despedir-se', fx: [{ _int: 'dlg_tchau' }], ir: 'tchau' }]; },
  /* quando a pessoa já não quer (ou não pode) conversar: três jeitos de sair */
  _opsSaida() {
    const v = 0.3;
    return [
      { t: 'Ir embora', fim: true },
      { t: 'Ir embora encarando quem ficou olhando', fx: [{ _int: 'dlg_saida', k: 'encarar' }], fim: true },
      { t: `Deixar umas moedas pelo transtorno (${DIALOGO._din(v)})`, se: { ouro: v }, mostrar: 'Vocês não têm nem isso.', fx: [{ ouro: -v }, { _int: 'dlg_saida', k: 'moedas' }], fim: true }
    ];
  },
  /* reescreve um nó (padrão: o nó de resposta 'r') com texto e opções, sempre com pelo menos duas saídas */
  _r(def, txt, ops = [], opts = {}, no = 'r') {
    const base = opts.saida ? DIALOGO._opsSaida() : DIALOGO._opsVolta();
    def.nos[no] = Object.assign(def.nos[no] || {}, { txt: (Array.isArray(txt) ? txt : [txt]).filter(Boolean), op: ops.concat(base), retratos: DIALOGO._retratos(def.dlg.p) });
    if (!def.nos[no].txt.length) def.nos[no].txt = ['…'];
    if (G.cena) G.cena.livre = null;
  },
  _hHub() {
    const def = DIALOGO._def();
    if (!def) return [];
    const p = def.dlg.p, ps = DIALOGO._ps(p.id), rot = DIALOGO._atRot(DIALOGO._atNum(p));
    const txt = [];
    if (!def.dlg.vez) {
      txt.push(DIALOGO._apresentacao(p));
      txt.push(DIALOGO._saudacao(p, rot, def.dlg.novo));
      const ex = DIALOGO._reacaoGrupo(p);
      if (ex) txt.push(ex);
    } else txt.push(DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.espera[rot])));
    def.dlg.vez++;
    def.nos.hub.txt = txt;
    def.nos.hub.op = DIALOGO._opsHub(def, p, ps, rot);
    def.nos.hub.retratos = DIALOGO._retratos(p);
    G.cena.livre = null;
    return [];
  },
  _opsHub(def, p, ps, rot) {
    const ops = [], f = def.dlg.feitos, dia = Math.floor(G.dia), nm = DIALOGO._pn(p);
    const L = LOCAIS[p.local] || {}, R = REGIOES[p.reg] || {};
    const tema = (k, t, extra) => ops.push(Object.assign({ t, fx: [{ _int: 'dlg_tema', tema: k }], ir: 'r' }, extra || {}));
    const nunca = motivo => ({ se: { flag: '_dlg_nunca' }, mostrar: motivo });
    if (!f.quem) tema('quem', ps.temas.quem ? `Perguntar como ${nm} tem passado` : `Perguntar quem é ${nm}`);
    if (!f.lugar) tema('lugar', `Perguntar sobre ${L.n || 'este lugar'}`);
    if (!f.regiao) tema('regiao', `Perguntar como andam as coisas em ${R.n || 'volta'}`);
    if (!f.boato) tema('boato', 'Perguntar o que se fala por aí', rot === 'hostil' && !ps.lib ? nunca(`${nm} não vai contar nada a vocês desse jeito.`) : null);
    if (!f.trabalho) tema('trabalho', 'Perguntar se há trabalho por aqui');
    tema('costumes', 'Perguntar sobre os costumes daqui');
    tema('faccoes', 'Falar dos impérios e de quem manda');
    if (ps.fav === 2) { if (!f.pessoal) tema('pessoal', `Perguntar se ${nm} está melhor`); }
    else if (rot !== 'hostil' || ps.ler) tema('pessoal', `Perguntar o que preocupa ${nm}`);
    if (ps.ler && ps.seg < 2) tema('segredo', `Tocar no que ${nm} esconde`);
    const rec = DIALOGO._st().recados.find(x => x.para === p.local && x.de !== p.id);
    if (rec) ops.push({ t: `Perguntar por ${rec.nomePara} e entregar o recado de ${rec.nomeDe}`, fx: [{ _int: 'dlg_recado', k: 'entregar', id: rec.id }], ir: 'r' });
    if (!ps.ant) for (const op of DIALOGO._opsEspeciais(p)) ops.push(op);
    const usado = a => ps.tent[a] === dia;
    const teste = (a, per, t, extra) => { if (!usado(a)) ops.push(Object.assign({ t, teste: { per, cd: DIALOGO._cd(p, a), dlg: 1 }, ok: 'r', falha: 'r', okFx: [{ _int: 'dlg_res', a, ok: 1 }], falhaFx: [{ _int: 'dlg_res', a, ok: 0 }], dlgA: a }, extra || {})); };
    teste('persuadir', 'persuasao', `[Persuasão] Ganhar a confiança de ${nm}`);
    teste('enganar', 'enganacao', `[Enganação] Contar a ${nm} uma mentira conveniente`);
    teste('intimidar', 'intimidacao', p.vuln ? `[Intimidação] Pressionar ${nm}, que mal se aguenta de pé` : `[Intimidação] Pressionar ${nm}`);
    teste('ler', 'intuicao', `[Intuição] Ler ${nm}`);
    if (!usado('suborno')) ops.push({ t: `Subornar ${nm} (${DIALOGO._din(p.sub)})`, se: { ouro: p.sub }, mostrar: 'Vocês não têm dinheiro para isso.', fx: [{ ouro: -p.sub }, { _int: 'dlg_suborno', v: p.sub }], ir: 'r' });
    ops.push({ t: 'Despedir-se', fx: [{ _int: 'dlg_tchau' }], ir: 'tchau' });
    return ops;
  },
  /* opções de antecedente e de classe que combinam com a pessoa (uma vez por pessoa) */
  _opsEspeciais(p) {
    const g = H.grupo(), out = [], nm = DIALOGO._pn(p);
    for (const [k, A] of Object.entries(DIALOGO.ANT)) {
      if (!A.papeis.includes(p.papel) || !g.some(h => h.antecedente === k) || !SRD.antecedentes[k]) continue;
      out.push({ t: `[${SRD.antecedentes[k].n}] ${A.t}`, fx: [{ _int: 'dlg_ant', k }], ir: 'r' });
      break;
    }
    for (const [k, A] of Object.entries(DIALOGO.CLS)) {
      const cls = A.classes.find(c => g.some(h => h.classe === c));
      if (!cls || !A.serve(p) || !SRD.classes[cls]) continue;
      out.push({ t: `[${SRD.classes[cls].n}] ${DIALOGO._marca(A.t, p)}`, fx: [{ _int: 'dlg_ant', k, cls }], ir: 'r' });
      break;
    }
    void nm;
    return out;
  },

  /* ---------- manipuladores (efeitos internos _int das cenas dinâmicas) ---------- */
  _hTema(f) {
    const def = DIALOGO._def();
    if (!def) return [];
    const p = def.dlg.p, ps = DIALOGO._ps(p.id), rot = DIALOGO._atRot(DIALOGO._atNum(p));
    const fn = DIALOGO.TEMAS[f.tema];
    if (!fn) { DIALOGO._r(def, DIALOGO._diz(p, 'Hum. Não sei do que vocês estão falando.')); return []; }
    if (!/^(c_|f_)/.test(f.tema) && !['costumes', 'faccoes'].includes(f.tema)) def.dlg.feitos[f.tema] = 1;
    const msgs = [];
    const res = fn(def, p, ps, rot, msgs) || {};
    if (res.pronto) return msgs;
    DIALOGO._r(def, res.txt || [], res.ops || [], res.opts || {});
    return msgs;
  },
  _hRes(f) {
    const def = DIALOGO._def();
    if (!def) return [];
    const p = def.dlg.p, ps = DIALOGO._ps(p.id), msgs = [], T = DIALOGO.T.res;
    ps.tent[f.a] = Math.floor(G.dia);
    const marcado = H.grupo().some(h => DIALOGO.marcado(h));
    const txt = [], ops = [];
    let opts = {};
    if (f.a === 'persuadir') {
      if (f.ok) {
        DIALOGO._mudar(p, 2, msgs); ps.lib = 1;
        txt.push(DIALOGO._narr(p, DIALOGO._um(T.persuadir.ok)));
        if (p.vend) { DIALOGO._desconto(p.local, marcado ? 5 : 10, 7, msgs); txt.push(DIALOGO._diz(p, DIALOGO._um(marcado ? T.vendaMarca : T.venda), { semGesto: 1 })); }
        else {
          const b = DIALOGO._boato(p, true, msgs);
          if (b) txt.push(b);
          /* quem foi convencido jura pelo que conta, do jeito da terra */
          const jur = DIALOGO._cult(p.reg, p.local).juramentos;
          if (b && jur.length && Math.random() < 0.35) txt.push(DIALOGO._diz(p, `É verdade. ${DIALOGO._fala(DIALOGO._um(jur))}`, { semGesto: 1, semAbre: 1, semFecha: 1, semTempero: 1 }));
        }
      } else {
        DIALOGO._mudar(p, DIALOGO._atNum(p) <= -2 ? 0 : -1, msgs);
        txt.push(DIALOGO._narr(p, DIALOGO._um(T.persuadir.falha)));
      }
    } else if (f.a === 'enganar') {
      if (f.ok) {
        DIALOGO._mudar(p, 1, msgs); ps.lib = 1;
        txt.push(DIALOGO._narr(p, DIALOGO._um(T.enganar.ok)));
        if (p.vend) { DIALOGO._desconto(p.local, 15, 7, msgs); txt.push(DIALOGO._diz(p, DIALOGO._um(T.vendaEng), { semGesto: 1 })); }
        else { const b = DIALOGO._boato(p, true, msgs); if (b) txt.push(b); }
      } else {
        DIALOGO._mudar(p, -3, msgs);
        if (p.vend) DIALOGO._desconto(p.local, -15, 7, msgs);
        const fala = DIALOGO._narr(p, DIALOGO._um(T.enganar.falha));
        if (DIALOGO._temGuarda(p.local) && (p.guarda || Math.random() < 0.35)) { DIALOGO._chamarGuarda(def, fala); return msgs; }
        txt.push(fala);
      }
    } else if (f.a === 'intimidar') {
      if (f.ok) {
        DIALOGO._mudar(p, -1, msgs); ps.lib = 1;
        if (p.vuln) msgs.push(...aplicarEfeitos([{ trevas: 1, em: 'ator' }], CENA.ctx()));
        txt.push(DIALOGO._narr(p, DIALOGO._um(T.intimidar.ok)));
        if (p.vend) { DIALOGO._desconto(p.local, 10, 5, msgs); msgs.push(...aplicarEfeitos([{ rep: 'povo', v: -1 }], CENA.ctx())); }
        const b = DIALOGO._boato(p, true, msgs); if (b) txt.push(b);
      } else {
        DIALOGO._mudar(p, -3, msgs);
        const fala = DIALOGO._narr(p, DIALOGO._um(T.intimidar.falha));
        if (DIALOGO._temGuarda(p.local) && (p.guarda || Math.random() < 0.6)) { DIALOGO._chamarGuarda(def, fala); return msgs; }
        txt.push(fala, DIALOGO._narr(p, DIALOGO._um(T.vaiEmbora)));
        ps.sumiu = Math.floor(G.dia);
        opts = { saida: 1 };
      }
    } else if (f.a === 'ler') {
      if (f.ok) {
        ps.ler = 1;
        const rot = DIALOGO._atRot(DIALOGO._atNum(p));
        txt.push(DIALOGO._narr(p, DIALOGO._um(T.ler.humor[rot])));
        const V = DIALOGO.VONTADES[p.vontade.id];
        if (V && V.dica && ps.fav < 2) txt.push(DIALOGO._narr(p, DIALOGO._um(V.dica)));
        if (ps.seg < 2) { txt.push(DIALOGO._narr(p, p.segredo.dica)); ops.push({ t: `Tocar no que ${DIALOGO._pn(p)} esconde`, fx: [{ _int: 'dlg_tema', tema: 'segredo' }], ir: 'r' }); }
      } else txt.push(DIALOGO._narr(p, DIALOGO._um(T.ler.falha)));
    }
    DIALOGO._r(def, txt, ops, opts);
    return msgs;
  },
  _hSuborno(f) {
    const def = DIALOGO._def();
    if (!def) return [];
    const p = def.dlg.p, ps = DIALOGO._ps(p.id), msgs = [], T = DIALOGO.T.suborno;
    ps.tent.suborno = Math.floor(G.dia);
    /* o dinheiro já saiu pela DSL da opção (o motor perguntou quem paga); quem recusa devolve */
    if (p.inc) {
      /* guarda ofendido fica com o dinheiro como prova e chama os colegas */
      if (p.guarda && DIALOGO._temGuarda(p.local) && (p.fac === 'ferro' || Math.random() < 0.5)) { DIALOGO._mudar(p, -3, msgs); DIALOGO._chamarGuarda(def, DIALOGO._narr(p, DIALOGO._um(T.ofensa))); return msgs; }
      const pag = G.cena && G.cena.pagador;
      msgs.push(...(pag && pag !== '_rachar' && H.porId(pag) ? aplicarEfeitos([{ ouro: f.v, em: 'escolher' }], { escolhido: pag }) : aplicarEfeitos([{ ouro: f.v }], {})));
      DIALOGO._mudar(p, -1, msgs);
      DIALOGO._r(def, DIALOGO._narr(p, DIALOGO._um(T.recusa)));
      return msgs;
    }
    DIALOGO._mudar(p, 1, msgs);
    ps.lib = 1;
    const txt = [DIALOGO._narr(p, DIALOGO._um(T.aceita))];
    if (p.guarda) { const lg = DIALOGO._lugar(p.local); if (lg.raiva > G.dia) { lg.raiva = 0; msgs.push({ k: 'bom', t: 'A guarda vai esquecer o que aconteceu por aqui.' }); } }
    const b = DIALOGO._boato(p, true, msgs);
    if (b) txt.push(b);
    DIALOGO._r(def, txt);
    return msgs;
  },
  _hFavor(f) {
    const def = DIALOGO._def();
    if (!def) return [];
    const p = def.dlg.p, ps = DIALOGO._ps(p.id), V = DIALOGO.VONTADES[p.vontade.id] || {}, msgs = [], fx = [], T = DIALOGO.T;
    let txt, opts = {};
    if (f.k === 'feito') {
      ps.fav = 2;
      DIALOGO._mudar(p, f.d !== undefined ? f.d : 3, msgs);
      fx.push({ rep: f.rep || 'povo', v: 1 });
      if (f.ouro) fx.push({ ouro: f.ouro });
      if (f.item && SRD.itens[f.item]) fx.push({ item: f.item });
      if (f.contraFac) { const fac = DIALOGO._dominio(p.reg); if (fac) fx.push({ rep: fac, v: -1 }); }
      if (f.bom) DIALOGO._redimir(fx);
      if (p.vend) DIALOGO._desconto(p.local, 10, 10, msgs);
      txt = DIALOGO._um(V.feito || T.favorFeito);
      if (f.parte) { ps.foraAte = G.dia + 9999; opts = { saida: 1 }; }
    } else if (f.k === 'meio') {
      ps.fav = 2;
      DIALOGO._mudar(p, 1, msgs);
      if (f.dano) fx.push({ dano: f.dano, t: 'cont', em: 'ator' });
      txt = DIALOGO._um(V.meio || T.favorMeio);
    } else if (f.k === 'verdade' || f.k === 'mentira') {
      ps.fav = 2;
      DIALOGO._mudar(p, f.k === 'mentira' ? 3 : 2, msgs);
      txt = DIALOGO._um(V[f.k] || T.favorFeito);
    } else if (f.k === 'promessa') {
      ps.fav = Math.max(ps.fav || 0, 1); ps.prom = 1;
      DIALOGO._mudar(p, 1, msgs);
      txt = DIALOGO._um(V.promessa || T.favorPromessa);
    } else if (f.k === 'recusa') {
      txt = DIALOGO._um(T.favorRecusa);
    } else {
      ps.tent.fav = Math.floor(G.dia);
      DIALOGO._mudar(p, f.d || 0, msgs);
      if (f.dano) fx.push({ dano: f.dano, t: 'cont', em: 'ator' });
      txt = DIALOGO._um(V.nada || T.favorNada);
    }
    if (fx.length) msgs.push(...aplicarEfeitos(fx, CENA.ctx()));
    DIALOGO._r(def, DIALOGO._narr(p, txt), [], opts);
    return msgs;
  },
  _hRecado(f) {
    const def = DIALOGO._def();
    if (!def) return [];
    const p = def.dlg.p, ps = DIALOGO._ps(p.id), d = DIALOGO._st(), msgs = [], hoje = Math.floor(G.dia);
    if (f.k === 'aceitar') {
      const v = p.vontade;
      if (!v.dest || !LOCAIS[v.dest]) { DIALOGO._r(def, DIALOGO._diz(p, 'Esquece. Nem sei mais se a casa ainda está de pé.')); return msgs; }
      d.recados.push({ id: U.uid(), de: p.id, nomeDe: p.nome, localDe: p.local, para: v.dest, nomePara: v.alvo, rel: v.rel, dia: hoje, ate: hoje + 120 });
      ps.fav = 1; ps.rec = 1;
      if (!G.descobertos[v.dest]) msgs.push(...aplicarEfeitos([{ descobre: v.dest }], CENA.ctx()));
      msgs.push({ k: 'missao', t: `Recado de ${p.nome} para ${v.alvo}, em ${LOCAIS[v.dest].n}` });
      registrar(`Recado aceito: de ${p.nome} (${DIALOGO._nomeLocal(p.local)}) para ${v.alvo}, em ${LOCAIS[v.dest].n}.`, 'missao');
      DIALOGO._mudar(p, 1, msgs);
      DIALOGO._r(def, DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.recadoAceito)));
      return msgs;
    }
    const i = d.recados.findIndex(x => x.id === f.id);
    if (i < 0) { DIALOGO._r(def, DIALOGO._diz(p, 'Recado? Que recado?')); return msgs; }
    const rc = d.recados.splice(i, 1)[0];
    let dias = 2;
    try { const ro = rota(rc.localDe, p.local); if (ro) dias = ro.dias; } catch (e) { /* sem caminho conhecido */ }
    const v = DIALOGO._val(p.reg, U.clamp(0.5 + dias * 0.4, 0.5, 4));
    msgs.push(...aplicarEfeitos([{ ouro: v }, { rep: 'povo', v: 1 }], CENA.ctx()));
    const rem = DIALOGO._psLer(rc.de);
    if (rem) { rem.fav = 2; rem.d = U.clamp((rem.d || 0) + 3, -8, 8); }
    registrar(`Recado de ${rc.nomeDe} entregue a ${rc.nomePara}, em ${DIALOGO._nomeLocal(p.local)}.`, 'missao');
    DIALOGO._mudar(p, 1, msgs);
    DIALOGO._r(def, DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.recadoEntregue), { alvo: rc.nomePara, de: rc.nomeDe }));
    return msgs;
  },
  _hSegredo(f) {
    const def = DIALOGO._def();
    if (!def) return [];
    const p = def.dlg.p, ps = DIALOGO._ps(p.id), S = DIALOGO.SEGREDOS[p.segredo.id] || {}, msgs = [], fx = [], T = DIALOGO.T.seg;
    let txt, opts = {}, no = 'r';
    switch (f.k) {
      case 'chantagem':
        ps.seg = 2;
        fx.push({ trevas: 1, em: 'ator' });
        if (f.ok) {
          DIALOGO._mudar(p, -4, msgs);
          if (p.vend) DIALOGO._desconto(p.local, 20, 10, msgs);
          else fx.push({ ouro: DIALOGO._val(p.reg, p.fixo ? 2 : 1) });
          txt = DIALOGO._um(T.chantagemOk);
        } else { DIALOGO._mudar(p, -3, msgs); txt = DIALOGO._um(T.chantagemFalha); opts = { saida: 1 }; ps.sumiu = Math.floor(G.dia); }
        break;
      case 'silencio':
        ps.seg = 2;
        DIALOGO._mudar(p, 2, msgs);
        txt = DIALOGO._um(T.silencio);
        break;
      case 'denuncia': {
        ps.seg = 2;
        const fac = S.fac === 'regiao' ? DIALOGO._dominio(p.reg) : S.fac;
        if (fac) fx.push({ rep: fac, v: 1 });
        if (p.segredo.id === 'sino') fx.push({ rep: 'sino', v: -1 });
        fx.push({ rep: 'povo', v: -1 }, { ouro: DIALOGO._val(p.reg, 1) });
        ps.foraAte = G.dia + (p.fixo ? 5 : 9999);
        txt = DIALOGO._um(T.denuncia);
        opts = { saida: 1 };
        break;
      }
      case 'espalhar':
        ps.seg = 2;
        if (S.espalhar && S.espalhar.povo) fx.push({ rep: 'povo', v: S.espalhar.povo });
        DIALOGO._mudar(p, -5, msgs);
        ps.sumiu = Math.floor(G.dia);
        txt = DIALOGO._um(T.espalhar);
        opts = { saida: 1 };
        break;
      case 'paz_ok':
        ps.seg = 2; no = 'paz_ok';
        DIALOGO._mudar(p, 3, msgs);
        fx.push({ rep: 'povo', v: 1 }, { rep: 'igreja', v: 1 });
        txt = DIALOGO._um(T.pazOk);
        break;
      default:
        no = 'paz_fuga';
        DIALOGO._mudar(p, -1, msgs);
        txt = DIALOGO._um(T.pazFuga);
    }
    if (fx.length) msgs.push(...aplicarEfeitos(fx, CENA.ctx()));
    DIALOGO._r(def, DIALOGO._narr(p, txt), [], opts, no);
    return msgs;
  },
  _hAnt(f) {
    const def = DIALOGO._def();
    if (!def) return [];
    const p = def.dlg.p, ps = DIALOGO._ps(p.id), msgs = [];
    ps.ant = 1;
    DIALOGO._mudar(p, 2, msgs);
    const A = DIALOGO.ANT[f.k] || DIALOGO.CLS[f.k] || { txt: ['%n acena, com algum respeito.'] };
    if (A.rep) msgs.push(...aplicarEfeitos([{ rep: A.rep, v: 1 }], CENA.ctx()));
    const h = H.grupo().find(x => (DIALOGO.ANT[f.k] ? x.antecedente === f.k : x.classe === f.cls)) || H.grupo()[0];
    DIALOGO._r(def, DIALOGO._narr(p, DIALOGO._um(A.txt), { h: h ? h.nome : 'Alguém' }));
    return msgs;
  },
  _hTchau() {
    const def = DIALOGO._def();
    if (!def) return [];
    const p = def.dlg.p, rot = DIALOGO._atRot(DIALOGO._atNum(p)), c = DIALOGO._cult(p.reg, p.local);
    const frase = rot === 'hostil' ? DIALOGO._um(DIALOGO.T.tchauHostil) : (c.despedidas.length && Math.random() < 0.75 ? DIALOGO._fala(DIALOGO._um(c.despedidas)) : DIALOGO._um(DIALOGO.T.tchau));
    const gesto = rot !== 'hostil' && c.gestosTchau.length && Math.random() < 0.3
      ? `${DIALOGO._pn(p)} se despede como se faz por aqui: ${DIALOGO._min(DIALOGO._ponto(DIALOGO._limpa(DIALOGO._um(c.gestosTchau))))}`
      : DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.tchauGesto[rot]));
    def.nos.tchau.txt = [DIALOGO._diz(p, frase, { gesto, semAbre: 1, semFecha: 1, semTempero: 1 })];
    def.nos.tchau.retratos = DIALOGO._retratos(p);
    G.cena.livre = null;
    return [];
  },
  /* opções de saída com fim: as mensagens viram avisos, porque a cena acaba logo depois */
  _hSaida(f) {
    const lg = DIALOGO._lugar(G.local), hoje = G.dia;
    if (f.k === 'encarar') { lg.medo = hoje + 3; lg.frio = Math.max(lg.frio || 0, hoje + 3); UI.toast('Ninguém ali vai esquecer a cara de vocês tão cedo.', 'mau'); }
    else if (f.k === 'moedas') { lg.raiva = 0; lg.frio = 0; UI.toast('As moedas acalmam os ânimos.', 'bom'); }
    else if (f.k === 'esconder') { if (lg.raiva) lg.raiva = Math.max(hoje, lg.raiva - 4); UI.toast('A poeira baixa um pouco.'); }
    else if (f.k === 'corpos') { if (lg.raiva) lg.raiva = Math.max(hoje, lg.raiva - 3); UI.toast('Pelo menos ninguém vai tropeçar neles.'); }
    return [];
  },
  _hQuadro() { setTimeout(() => { if (typeof QUADRO !== 'undefined' && G && G.cena) QUADRO.abrir(); }, 0); return []; },

  /* ---------- guarda ---------- */
  _guardas(local) {
    const L = LOCAIS[local] || {}, reg = DIALOGO._regDe(L), nv = GER.nivelGrupo(), esp = DIALOGO._esp(local);
    let base;
    if (esp.capangas) base = nv >= 3 ? [['dlg_capanga', 3]] : [['dlg_capanga', 2]];
    else if (reg === 'durnhal' && G.imperadores && G.imperadores.ferro === 'reina' && nv >= 4) base = [['juramentado', 1], ['dlg_guarda', 2]];
    else base = nv >= 3 ? [['dlg_sargento', 1], ['dlg_guarda', 3]] : [['dlg_guarda', 3]];
    const inim = GER.orcar(base, Math.max(1, nv), 1);
    return inim && inim.length ? inim : [['dlg_guarda', 1]];
  },
  _multa(local) {
    const reg = DIALOGO._regDe(LOCAIS[local]);
    const c = DIALOGO._cult(reg);
    const m = parseFloat(c.castigo && c.castigo.multa);
    return DIALOGO._r1(isFinite(m) && m > 0 ? U.clamp(m, 0.5, 50) : 2 + REGIOES[reg].nv[0]);
  },
  _chamarGuarda(def, motivo) {
    const p = def.dlg.p, L = LOCAIS[p.local] || {}, T = DIALOGO.T.guarda;
    const inim = DIALOGO._guardas(p.local), multa = DIALOGO._multa(p.local);
    const capangas = inim.some(([id]) => id === 'dlg_capanga');
    const c = DIALOGO._cult(p.reg, p.local);
    const txt = [motivo, `${DIALOGO._um(capangas ? T.capangas : T.chegam)} São ${GER.descreverEncontro(inim)}.`];
    const pena = DIALOGO._limpa(c.castigo && (c.castigo.pena || c.castigo.furto));
    if (pena && !capangas) txt.push(`"Aqui a lei é clara", diz um deles. "${DIALOGO._ponto(DIALOGO._cap(pena))}"`);
    def.dlg.guarda = { inim, multa };
    const cd = U.clamp(12 + Math.ceil(REGIOES[p.reg].nv[0] / 2), 10, 18);
    const ops = [
      { t: 'Lutar', luta: { inim, ok: 'g_venceu', fuga: 'g_fugiu', derrota: 'g_preso', orcado: true, titulo: capangas ? 'Os capangas' : `A guarda de ${L.n || 'lugar'}` } },
      { t: `Pagar a multa (${DIALOGO._din(multa)})`, se: { ouro: multa }, mostrar: 'Vocês não têm o bastante para a multa.', fx: [{ ouro: -multa }, { _int: 'dlg_guarda', r: 'multa' }], ir: 'r' },
      { t: '[Persuasão] Explicar que foi um mal-entendido', teste: { per: 'persuasao', cd, dlg: 1 }, ok: 'r', falha: 'r', okFx: [{ _int: 'dlg_guarda', r: 'liberado' }], falhaFx: [{ _int: 'dlg_guarda', r: 'luta' }] },
      { t: '[Enganação] Jurar que a culpa é de outra pessoa', teste: { per: 'enganacao', cd: cd + 1, dlg: 1 }, ok: 'r', falha: 'r', okFx: [{ _int: 'dlg_guarda', r: 'liberado' }], falhaFx: [{ _int: 'dlg_guarda', r: 'luta' }] },
      { t: 'Correr', teste: { per: 'atletismo', cd: cd - 1, quem: 'grupo' }, ok: 'r', falha: 'r', okFx: [{ _int: 'dlg_guarda', r: 'escapou' }], falhaFx: [{ _int: 'dlg_guarda', r: 'luta' }] },
      { t: 'Render-se', ir: 'g_preso' }
    ];
    def.nos.r = Object.assign(def.nos.r || {}, { txt, op: ops, retratos: DIALOGO._retratos(p) });
    if (G.cena) G.cena.livre = null;
  },
  _hGuarda(f) {
    const def = DIALOGO._def();
    if (!def) return [];
    const p = def.dlg.p, local = p.local, lg = DIALOGO._lugar(local), hoje = Math.floor(G.dia), msgs = [], T = DIALOGO.T.guarda;
    const g = def.dlg.guarda || { inim: DIALOGO._guardas(local), multa: DIALOGO._multa(local) };
    const fac = DIALOGO._dominio(p.reg);
    const set = (no, txt, op) => { def.nos[no] = Object.assign(def.nos[no] || {}, { txt: [txt], op, retratos: DIALOGO._retratos(p) }); if (G.cena) G.cena.livre = null; };
    switch (f.r) {
      case 'multa': lg.raiva = 0; DIALOGO._mudar(p, -1, msgs); set('r', DIALOGO._um(T.multa), [{ t: 'Voltar a conversar', ir: 'hub' }, { t: 'Ir embora', fim: true }]); break;
      case 'liberado': set('r', DIALOGO._um(T.liberado), [{ t: 'Voltar a conversar', ir: 'hub' }, { t: 'Ir embora', fim: true }]); break;
      case 'luta': set('r', DIALOGO._um(T.luta), [{ t: 'Lutar', luta: { inim: g.inim, ok: 'g_venceu', fuga: 'g_fugiu', derrota: 'g_preso', orcado: true, titulo: `A guarda de ${DIALOGO._nomeLocal(local)}` } }, { t: 'Render-se', ir: 'g_preso' }]); break;
      case 'escapou':
        lg.raiva = Math.max(lg.raiva || 0, G.dia + 5);
        set('r', DIALOGO._um(T.escapou), [{ t: 'Esconder-se até a poeira baixar', fx: [{ dias: 0.5 }, { _int: 'dlg_saida', k: 'esconder' }], fim: true }, { t: 'Seguir andando como se nada tivesse acontecido', fim: true }]);
        break;
      case 'venceu':
        lg.raiva = Math.max(lg.raiva || 0, G.dia + 10);
        DIALOGO._desconto(local, -15, 10, msgs);
        if (fac && !g.inim.some(([id]) => id === 'dlg_capanga')) msgs.push(...aplicarEfeitos([{ rep: fac, v: -1 }], CENA.ctx()));
        DIALOGO._ps(p.id).sumiu = hoje;
        set('g_venceu', DIALOGO._um(T.venceu), [{ t: 'Sumir dali antes que cheguem reforços', fim: true }, { t: 'Revistar os caídos', fx: [{ _int: 'dlg_guarda', r: 'revista' }], ir: 'r' }]);
        break;
      case 'revista': {
        const fx = [{ ouro: DIALOGO._val(p.reg, 0.6 + Math.random()) }];
        if (Math.random() < 0.3) fx.push({ item: 'pocao' });
        msgs.push(...aplicarEfeitos(fx, CENA.ctx()));
        set('r', DIALOGO._um(T.revista), [{ t: 'Ir embora depressa', fim: true }, { t: 'Arrastar os corpos para fora da rua antes de ir', fx: [{ _int: 'dlg_saida', k: 'corpos' }], fim: true }]);
        break;
      }
      case 'fugiu':
        lg.raiva = Math.max(lg.raiva || 0, G.dia + 7);
        set('g_fugiu', DIALOGO._um(T.fugiu), [{ t: 'Esconder-se até a poeira baixar', fx: [{ dias: 0.5 }, { _int: 'dlg_saida', k: 'esconder' }], fim: true }, { t: 'Sair andando como se nada fosse', fim: true }]);
        break;
      default:
        lg.raiva = Math.max(lg.raiva || 0, G.dia + 3);
        msgs.push(...aplicarEfeitos([{ ouro: -2 * g.multa }, { dias: 1 }], CENA.ctx()));
        set('g_preso', DIALOGO._um(T.preso), [{ t: 'Sair da cela de cabeça baixa', fim: true }, { t: 'Sair encarando o carcereiro', fx: [{ _int: 'dlg_saida', k: 'encarar' }], fim: true }]);
    }
    return msgs;
  },

  /* ---------- boatos ---------- */
  /* rumores de C.rumores válidos para o lugar (região e vizinhas, condição se), com os mesmos efeitos que a taverna aplica */
  _rumor(local, util) {
    if (typeof C === 'undefined' || !C.rumores || !C.rumores.length) return null;
    const reg = DIALOGO._regDe(LOCAIS[local]);
    const viz = new Set([reg]);
    try { for (const v of vizinhos(local)) if (LOCAIS[v.id]) viz.add(DIALOGO._regDe(LOCAIS[v.id])); } catch (e) { /* lugar sem estradas */ }
    const vale = r => (r.reg === '*' || viz.has(r.reg) || (Array.isArray(r.reg) && r.reg.some(x => viz.has(x)))) && cond(r.se) && !DIALOGO.RX_PNJ.test(String(r.txt));
    G.rumoresOuvidos = G.rumoresOuvidos || {};
    const novos = C.rumores.filter(r => vale(r) && !G.rumoresOuvidos[C.rumores.indexOf(r)]);
    if (!novos.length) return null;
    let pool = novos;
    if (util) {
      const uteis = novos.filter(r => (r.missao && C.missoes[r.missao] && estadoMissao(r.missao) === 'nova') || (r.descobre && LOCAIS[r.descobre] && !G.descobertos[r.descobre]));
      if (uteis.length) pool = uteis;
    }
    const r = DIALOGO._um(pool);
    G.rumoresOuvidos[C.rumores.indexOf(r)] = 1;
    const fx = [];
    if (r.descobre && LOCAIS[r.descobre] && !G.descobertos[r.descobre]) fx.push({ descobre: r.descobre });
    if (r.missao && C.missoes[r.missao] && estadoMissao(r.missao) === 'nova') fx.push({ missao: r.missao, etapa: 0 });
    const msgs = fx.length ? aplicarEfeitos(fx, G.cena ? CENA.ctx() : {}) : [];
    return { txt: DIALOGO._limpa(textoCena(r.txt, {})), msgs };
  },
  _boato(p, util, msgs) {
    const ps = DIALOGO._ps(p.id);
    const r = DIALOGO._rumor(p.local, util);
    if (r) {
      ps.rum = Math.floor(G.dia);
      msgs.push(...r.msgs);
      return DIALOGO._diz(p, `${DIALOGO._um(DIALOGO.T.rumorAbre)} ${DIALOGO._ponto(r.txt)}`, { semTempero: 1, semAbre: 1 });
    }
    return DIALOGO._diz(p, DIALOGO._falatorio(p), { semAbre: 1 });
  },
  _festa(reg) {
    const c = DIALOGO._cult(reg);
    const fs = c.festas;
    if (!fs.length) return null;
    const d = ((Math.floor(G.dia) - 1) % 360) + 1;
    if (typeof FESTA !== 'undefined' && FESTA && typeof FESTA.hoje === 'function') { try { const f = FESTA.hoje(reg); if (f) return { f, falta: 0 }; } catch (e) { /* sem calendário */ } }
    const agora = fs.find(f => d >= +f.dia && d < +f.dia + Math.max(1, +f.dur || 1));
    if (agora) return { f: agora, falta: 0 };
    let prox = null, min = 999;
    for (const f of fs) { const falta = ((+f.dia - d) + 360) % 360; if (falta > 0 && falta < min) { min = falta; prox = f; } }
    return prox ? { f: prox, falta: min } : null;
  },

  /* ---------- aparência ---------- */
  _estilo() {
    if (DIALOGO._estiloFeito || typeof document === 'undefined' || !document || !document.createElement) return;
    DIALOGO._estiloFeito = true;
    try {
      const ja = document.getElementById && document.getElementById('dlg_estilo');
      if (ja && ja.tagName) return;
      const el = document.createElement('style');
      el.id = 'dlg_estilo';
      el.textContent = DIALOGO.CSS;
      (document.head || document.body).appendChild(el);
    } catch (e) { /* sem DOM */ }
  },
  _htmlPessoas() {
    const ps = DIALOGO.pessoas(G.local);
    const ret = p => { try { return typeof RETRATOS !== 'undefined' && RETRATOS.htmlVivo ? RETRATOS.htmlVivo(DIALOGO._retratos(p)[0], { tam: 'p' }) : ''; } catch (e) { return ''; } };
    const card = p => `<button class="dlg-pessoa" data-a="dlg_falar" data-v="${U.esc(p.id)}">${ret(p)}<b>${U.esc(p.nome)}</b><span class="dlg-papel">${U.esc(DIALOGO._cap(p.papelN))}${p.raca !== 'humano' ? ' · ' + U.esc(DIALOGO._racaN(p)) : ''}</span><span>${U.esc(p.aparencia)}</span><i class="dlg-at ${p.atitude}">${DIALOGO._atNome(p.atitude, p.g)}</i></button>`;
    return `<p class="mini">${ps.length === 1 ? 'Só uma pessoa' : ps.length + ' pessoas'} por perto. A atitude de cada uma muda com o que vocês fazem.</p>
      <div class="dlg-pessoas">${ps.map(card).join('')}</div>
      <div class="botoes"><button class="sec" data-a="fechar_modal">Deixar para depois</button></div>`;
  }
};

/* ---------- assuntos: cada um devolve { txt, ops, opts } para o nó de resposta ---------- */
DIALOGO._opTema = (tema, t) => ({ t, fx: [{ _int: 'dlg_tema', tema }], ir: 'r' });
DIALOGO._opCost = () => DIALOGO._opTema('costumes', 'Perguntar outra coisa sobre os costumes');
DIALOGO._opFac = () => DIALOGO._opTema('faccoes', 'Perguntar sobre outro poder');
DIALOGO._quadroPerto = local => {
  let melhor = null;
  for (const id of Object.keys(G.descobertos || {})) {
    const L = LOCAIS[id];
    if (!L || id === local || !(L.serv || []).includes('quadro')) continue;
    let ro = null;
    try { ro = rota(local, id); } catch (e) { ro = null; }
    if (ro && (!melhor || ro.dias < melhor.d)) melhor = { d: ro.dias, dest: L.n };
  }
  return melhor ? { dest: melhor.dest, dias: `${String(melhor.d).replace('.', ',')} dia${melhor.d === 1 ? '' : 's'}` } : null;
};
DIALOGO._extraLugar = (p, c, L) => {
  const T = DIALOGO.T.lugarPapel;
  if (p.papel === 'taverneiro' && c.estalagem.length && Math.random() < 0.6) return `${L.estalagem ? L.estalagem + '? É minha.' : 'A estalagem é minha.'} ${DIALOGO._fala(DIALOGO._um(c.estalagem))}`;
  if (p.guarda && c.leis.length && Math.random() < 0.6) return `A regra aqui é simples. ${DIALOGO._fala(DIALOGO._um(c.leis))}`;
  if (['carroceiro', 'peregrino', 'mercenario', 'desertor', 'refugiado'].includes(p.papel) && c.estrada.length && Math.random() < 0.6) return `E a estrada até aqui... ${DIALOGO._fala(DIALOGO._um(c.estrada))}`;
  if (c.arquitetura && Math.random() < 0.25) { const a = DIALOGO._frasesDesc(c.arquitetura, 2); if (a) return `Repararam nas casas? ${DIALOGO._fala(a)}`; }
  if (T[p.papel] && Math.random() < 0.6) return DIALOGO._um(T[p.papel]);
  return '';
};
DIALOGO._temaFac = (p, fac) => {
  const F = DIALOGO.FAC[fac], txt = [];
  const imp = ['ferro', 'vida', 'memoria', 'veu'].includes(fac) ? fac : null;
  const st = imp && G.imperadores ? G.imperadores[imp] : null;
  const casa = DIALOGO._dominio(p.reg) === fac;
  let pool;
  if (imp && st && st !== 'reina' && F.estado && F.estado[st]) pool = F.estado[st];
  else if (fac === 'vida' && p.raca === 'elfo') pool = F.elfo;
  else if (fac === 'igreja') pool = p.devoto || p.local === 'abadia_ilvane' ? F.devoto : F.fora;
  else if (fac === 'sino') pool = F.todos.concat((G.sino || 0) >= 3 ? F.perto : []);
  else if (casa && p.guarda && F.leal) pool = F.leal;
  else pool = casa ? F.dentro : F.fora;
  txt.push(DIALOGO._diz(p, DIALOGO._um(pool)));
  if (F.boato && Math.random() < 0.3) txt.push(`${DIALOGO._um(DIALOGO.T.contradiz)} "${DIALOGO._um(F.boato)}"`);
  return { txt, ops: [DIALOGO._opFac()] };
};
DIALOGO.TEMAS = {
  quem(def, p, ps, rot) {
    const P = DIALOGO.PAPEIS[p.papel] || {}, c = DIALOGO._cult(p.reg, p.local), txt = [];
    if (ps.temas.quem) {
      txt.push(DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.comoVai[rot])));
      if (ps.fav === 2) txt.push(DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.grato), { semGesto: 1 }));
      else if (rot !== 'hostil' && Math.random() < 0.6) txt.push(DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.aperto), { semGesto: 1 }));
      return { txt };
    }
    ps.temas.quem = Math.floor(G.dia);
    const of = c.oficios.length ? DIALOGO._min(DIALOGO._limpa(DIALOGO._um(c.oficios))) : '';
    txt.push(DIALOGO._diz(p, DIALOGO._um(P.quem || DIALOGO.PAPEIS.peregrino.quem).replace(/%oficio/g, of || 'o que aparece')));
    if (p.papel === 'vazio') txt.push(DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.vazio)));
    if (rot === 'amistoso' && ps.fav < 2 && Math.random() < 0.5) txt.push(DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.aperto), { semGesto: 1 }));
    return { txt };
  },
  lugar(def, p) {
    const L = LOCAIS[p.local] || {}, c = DIALOGO._cult(p.reg, p.local), txt = [];
    const fr = DIALOGO._frasesDesc(L.desc, 2);
    txt.push(DIALOGO._diz(p, fr ? `${L.n || 'Aqui'}? ${fr}` : DIALOGO._um(DIALOGO.T.lugarVazio)));
    const extra = DIALOGO._extraLugar(p, c, L);
    if (extra) txt.push(DIALOGO._diz(p, extra, { semGesto: 1, semTempero: 1 }));
    if (c.marcos.length && Math.random() < 0.6) {
      const m = DIALOGO._um(c.marcos), n = DIALOGO._limpa(typeof m === 'string' ? m : (m.n || m.nome || '')), d = typeof m === 'object' ? DIALOGO._fala(m.desc || m.d || '') : '';
      if (n) txt.push(DIALOGO._diz(p, `Perto daqui tem ${n}. ${d}`.trim(), { semGesto: 1, semTempero: 1, semAbre: 1 }));
    }
    return { txt };
  },
  regiao(def, p) {
    const R = REGIOES[p.reg] || {}, txt = [];
    const fr = DIALOGO._frasesDesc(R.desc, 2);
    if (fr) txt.push(DIALOGO._diz(p, `${R.n}? ${fr}`));
    txt.push(DIALOGO._diz(p, DIALOGO._falatorio(p), { semGesto: 1 }));
    const cl = R.clima && R.clima.length ? DIALOGO._um(R.clima) : '';
    if (cl && Math.random() < 0.5) txt.push(DIALOGO._diz(p, `E o tempo, vocês viram. ${cl}`, { semGesto: 1, semTempero: 1, semAbre: 1 }));
    return { txt };
  },
  boato(def, p, ps, rot, msgs) {
    if (ps.rum === Math.floor(G.dia) && !ps.lib) return { txt: [DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.hojeNao)), DIALOGO._diz(p, DIALOGO._falatorio(p), { semGesto: 1 })] };
    const txt = [DIALOGO._boato(p, rot === 'amistoso', msgs)];
    if (Math.random() < 0.35) txt.push(DIALOGO._diz(p, DIALOGO._falatorio(p), { semGesto: 1 }));
    return { txt };
  },
  trabalho(def, p, ps, rot) {
    const L = LOCAIS[p.local] || {}, T = DIALOGO.T.trabalho, txt = [], ops = [];
    const doPapel = T.papel[p.papel];
    if (doPapel) txt.push(DIALOGO._diz(p, DIALOGO._um(doPapel)));
    if ((L.serv || []).includes('quadro')) {
      txt.push(DIALOGO._diz(p, DIALOGO._um(T.quadro), { semGesto: !!doPapel }));
      ops.push({ t: 'Ler o quadro de avisos agora', fx: [{ _int: 'dlg_quadro' }], ir: 'r' });
    } else {
      const q = DIALOGO._quadroPerto(p.local);
      txt.push(DIALOGO._diz(p, DIALOGO._um(q ? T.longe : T.nada), { x: q || {}, semGesto: !!doPapel }));
    }
    let acs = [];
    try { acs = G.local === p.local ? UI.acoesLocal().filter(x => !x.pessoal && !x.bloq) : []; } catch (e) { acs = []; }
    if (acs.length) txt.push(DIALOGO._diz(p, DIALOGO._um(T.acao), { semGesto: 1, x: { acao: `«${DIALOGO._limpa(DIALOGO._um(acs).a.t)}»` } }));
    if (ps.fav < 2 && rot !== 'hostil') {
      ps.fav = Math.max(ps.fav || 0, 1);
      txt.push(DIALOGO._diz(p, DIALOGO._um(T.favor), { semGesto: 1, semTempero: 1 }));
      ops.push(DIALOGO._opTema('pessoal', `Perguntar qual é o problema de ${DIALOGO._pn(p)}`));
    }
    return { txt, ops };
  },
  costumes(def, p) {
    const c = DIALOGO._cult(p.reg, p.local), op = DIALOGO._opTema;
    const txt = [DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.costumesIntro))];
    const ops = [op('c_costumes', 'O que é sagrado e o que é proibido aqui'), op('c_comida', 'A comida e a bebida'), op('c_fe', 'A fé daqui'), op('c_mortos', 'Como enterram os mortos'), op('c_leis', 'As leis e os castigos'), op('c_festa', 'A próxima festa')];
    if (c.cancoes.length || c.musica) ops.push(op('c_cancao', 'Pedir uma canção daqui'));
    if (c.lendas.length) ops.push(op('c_lenda', 'Pedir uma história antiga'));
    if (c.comarca && c.comarca.santo) ops.push(op('c_santo', 'O santo daqui'));
    return { txt, ops };
  },
  c_costumes(def, p) {
    const c = DIALOGO._cult(p.reg, p.local), txt = [], partes = [];
    if (c.resumo && Math.random() < 0.4) partes.push(DIALOGO._fala(c.resumo));
    if (c.costumesCm.length && Math.random() < 0.6) partes.push(DIALOGO._fala(DIALOGO._um(c.costumesCm)));
    else if (c.valores.length) partes.push(DIALOGO._fala(DIALOGO._um(c.valores)));
    if (c.tabus.length) partes.push(`E nunca, nunca: ${DIALOGO._min(DIALOGO._fala(DIALOGO._um(c.tabus)))}`);
    txt.push(DIALOGO._diz(p, partes.join(' ') || 'Aqui a gente vive do jeito que dá.'));
    const fs = DIALOGO._str(c.forasteiros);
    if (fs && typeof c.forasteiros !== 'number' && Math.random() < 0.5) txt.push(DIALOGO._diz(p, `Com forasteiro? ${DIALOGO._fala(fs)}`, { semGesto: 1, semTempero: 1 }));
    if (c.roupas && Math.random() < 0.3) txt.push(DIALOGO._diz(p, `E as roupas, se repararam: ${DIALOGO._min(DIALOGO._fala(DIALOGO._frasesDesc(c.roupas, 2) || c.roupas))}`, { semGesto: 1, semTempero: 1 }));
    if (c.moeda && typeof c.moeda === 'object' && Math.random() < 0.3) {
      const m = c.moeda, nm = k => DIALOGO._limpa(DIALOGO._str(m[k]));
      if (nm('po') || nm('pp') || nm('pc')) txt.push(DIALOGO._diz(p, `Dinheiro aqui tem nome próprio: ${[nm('po') ? `a peça de ouro é ${nm('po')}` : '', nm('pp') ? `a de prata é ${nm('pp')}` : '', nm('pc') ? `a de cobre é ${nm('pc')}` : ''].filter(Boolean).join(', ')}. ${m.nota ? DIALOGO._fala(m.nota) : ''}`.trim(), { semGesto: 1, semTempero: 1 }));
    }
    return { txt, ops: [DIALOGO._opCost()] };
  },
  c_comida(def, p) {
    const c = DIALOGO._cult(p.reg, p.local), txt = [], partes = [];
    const nome = x => DIALOGO._min(DIALOGO._limpa(typeof x === 'string' ? x : x.n));
    const desc = x => (typeof x === 'string' ? '' : DIALOGO._fala(x.desc || x.d || ''));
    const com = c.comidas.length ? DIALOGO._um(c.comidas) : null, beb = c.bebidas.length ? DIALOGO._um(c.bebidas) : null;
    if (com) partes.push(`${p.papel === 'taverneiro' ? 'Na minha cozinha, peçam' : 'Aqui se come'} ${nome(com)}. ${desc(com)}`.trim());
    if (beb) partes.push(`Para beber, ${nome(beb)}. ${desc(beb)}`.trim());
    txt.push(DIALOGO._diz(p, partes.join(' ') || 'Come-se o que tem. Quando tem.'));
    if (p.vuln && Math.random() < 0.6) txt.push(DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.fome), { semGesto: 1 }));
    return { txt, ops: [DIALOGO._opCost()] };
  },
  c_fe(def, p) {
    const c = DIALOGO._cult(p.reg, p.local), fe = c.fe || {}, txt = [];
    const n = DIALOGO._limpa(fe.n || fe.nome || ''), d = DIALOGO._fala(fe.desc || fe.d || '');
    const ritos = Array.isArray(fe.ritos) ? fe.ritos.map(DIALOGO._str).filter(Boolean) : [];
    txt.push(DIALOGO._diz(p, n ? `A fé daqui? ${DIALOGO._ponto(DIALOGO._cap(n))} ${d}`.trim() : 'Fé? Aqui cada um reza para o que ainda não o abandonou.'));
    if (ritos.length) txt.push(DIALOGO._diz(p, `Tem um costume que ninguém pula: ${DIALOGO._min(DIALOGO._fala(DIALOGO._um(ritos)))}`, { semGesto: 1, semTempero: 1 }));
    if (p.devoto && Math.random() < 0.5) txt.push(DIALOGO._diz(p, DIALOGO._um(DIALOGO.FAC.igreja.devoto), { semGesto: 1 }));
    return { txt, ops: [DIALOGO._opCost()] };
  },
  c_mortos(def, p) {
    const c = DIALOGO._cult(p.reg, p.local), txt = [];
    txt.push(DIALOGO._diz(p, c.mortos ? DIALOGO._fala(c.mortos) : 'Enterra-se fundo e prega-se bem. O resto é sorte.'));
    if (p.papel === 'coveiro' || Math.random() < 0.4) txt.push(DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.mortosFecho), { semGesto: 1 }));
    return { txt, ops: [DIALOGO._opCost()] };
  },
  c_leis(def, p) {
    const c = DIALOGO._cult(p.reg, p.local), txt = [], partes = [];
    const leis = c.leis.slice();
    if (leis.length) { const a = DIALOGO._um(leis); partes.push(DIALOGO._fala(a)); const b = DIALOGO._um(leis.filter(x => x !== a)); if (b && Math.random() < 0.5) partes.push(DIALOGO._fala(b)); }
    const cs = c.castigo || {};
    if (DIALOGO._str(cs.furto)) partes.push(`Quem rouba? ${DIALOGO._fala(cs.furto)}`);
    if (DIALOGO._str(cs.furtoGrave) && Math.random() < 0.5) partes.push(`Se o roubo é grande, ${DIALOGO._min(DIALOGO._fala(cs.furtoGrave))}`);
    if (DIALOGO._str(cs.pena) && Math.random() < 0.5) partes.push(`E para o pior dos crimes, ${DIALOGO._min(DIALOGO._fala(cs.pena))}`);
    txt.push(DIALOGO._diz(p, partes.join(' ') || 'Lei aqui é quem tem a lança mais comprida.'));
    txt.push(DIALOGO._diz(p, `Briga e desacato saem por ${DIALOGO._din(DIALOGO._multa(p.local))} de multa, quando o guarda está de bom humor.`, { semGesto: 1, semTempero: 1, semAbre: 1 }));
    return { txt, ops: [DIALOGO._opCost()] };
  },
  c_festa(def, p) {
    const fr = DIALOGO._festa(p.reg), txt = [];
    if (!fr) { txt.push(DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.semFesta))); return { txt, ops: [DIALOGO._opCost()] }; }
    const f = fr.f, n = DIALOGO._limpa(f.n || 'a festa'), d = DIALOGO._fala(f.desc || ''), cos = DIALOGO._fala(f.costume || '');
    const quando = fr.falta === 0 ? `É agora! ${DIALOGO._cap(n)}.` : fr.falta <= 3 ? `Daqui a ${fr.falta} dia${fr.falta > 1 ? 's' : ''} começa ${n}.` : fr.falta <= 30 ? `A próxima é ${n}, daqui a ${fr.falta} dias.` : `A próxima é ${n}, mas ainda falta muito: uns ${Math.round(fr.falta / 30)} mes${Math.round(fr.falta / 30) > 1 ? 'es' : ''}.`;
    txt.push(DIALOGO._diz(p, `${quando} ${d} ${cos}`.replace(/\s+/g, ' ').trim()));
    const per = DIALOGO._str(f.perigo);
    if (per) txt.push(DIALOGO._diz(p, `Mas tomem cuidado: ${DIALOGO._min(DIALOGO._fala(per))}`, { semGesto: 1, semTempero: 1 }));
    if (typeof f.precos === 'number' && f.precos) txt.push(DIALOGO._diz(p, f.precos > 0 ? 'Na festa tudo fica mais caro. Comprem antes.' : 'Na festa os preços caem. Quem tem moeda aproveita.', { semGesto: 1, semTempero: 1 }));
    return { txt, ops: [DIALOGO._opCost()] };
  },
  c_cancao(def, p) {
    const c = DIALOGO._cult(p.reg, p.local), txt = [];
    const can = c.cancoes.length ? DIALOGO._um(c.cancoes) : null;
    if (can && typeof can === 'object' && Array.isArray(can.versos) && can.versos.length) {
      txt.push(DIALOGO._narr(p, `%n limpa a garganta e canta, baixo, ${DIALOGO._limpa(can.n || 'uma canção daqui') ? '«' + DIALOGO._limpa(can.n || 'uma canção daqui') + '»' : 'uma canção daqui'}:`));
      for (const v of can.versos.slice(0, 4)) txt.push(`"${DIALOGO._limpa(v)}"`);
    } else if (can) txt.push(DIALOGO._narr(p, `%n cantarola alguns versos de ${DIALOGO._limpa(DIALOGO._str(can))}, sem lembrar o resto.`));
    else txt.push(DIALOGO._diz(p, c.musica ? DIALOGO._fala(c.musica) : 'Canção? A última que eu sabia, esqueci no enterro de alguém.'));
    return { txt, ops: [DIALOGO._opCost()] };
  },
  c_lenda(def, p) {
    const c = DIALOGO._cult(p.reg, p.local);
    const l = c.lendas.map(DIALOGO._limpa).filter(s => s && !DIALOGO.RX_PNJ.test(s));
    return { txt: [DIALOGO._diz(p, l.length ? `${DIALOGO._um(DIALOGO.T.lendaAbre)} ${DIALOGO._fala(DIALOGO._um(l))}` : DIALOGO._falatorio(p))], ops: [DIALOGO._opCost()] };
  },
  faccoes(def, p) {
    const op = DIALOGO._opTema;
    return { txt: [DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.faccoesIntro))], ops: [op('f_ferro', 'O Império de Ferro e o seu Imperador'), op('f_vida', 'Aelvarin, os elfos e a Imperatriz Verdejante'), op('f_memoria', 'Sahrim e o Imperador Sem Rosto'), op('f_veu', 'A Imperatriz Afogada e as Marés'), op('f_sino', 'A Ordem do Último Sino'), op('f_igreja', 'A fé da Morte Una'), op('f_povo', 'O que se fala de vocês'), op('f_senhor', 'Quem manda aqui')].concat(DIALOGO._cult(p.reg, p.local).comarca && DIALOGO._cult(p.reg, p.local).comarca.conflito ? [op('f_conflito', 'O que está dividindo esta terra')] : []) };
  },
  /* comarca: o senhor local, o santo e a briga que divide a terra (com reserva quando não há COMARCAS) */
  f_senhor(def, p) {
    const c = DIALOGO._cult(p.reg, p.local), cm = c.comarca, txt = [];
    const s = cm && cm.senhor;
    if (s && (DIALOGO._str(s.n) || typeof s === 'string')) {
      const nome = DIALOGO._limpa(typeof s === 'string' ? s : s.n), tit = typeof s === 'object' ? DIALOGO._limpa(s.titulo || '') : '';
      txt.push(DIALOGO._diz(p, `Aqui quem manda é ${tit ? tit + ' ' : ''}${nome}. ${typeof s === 'object' ? DIALOGO._fala(s.desc || '') : ''}`.trim()));
      txt.push(DIALOGO._diz(p, DIALOGO._um(p.guarda ? DIALOGO.T.senhor.leal : DIALOGO.T.senhor[DIALOGO._atRot(DIALOGO._atNum(p))]), { semGesto: 1, semTempero: 1 }));
    } else {
      const dom = DIALOGO._dominio(p.reg);
      txt.push(DIALOGO._diz(p, DIALOGO._um(dom ? DIALOGO.T.senhor.imperio[dom] : DIALOGO.T.senhor.ninguem)));
    }
    return { txt, ops: [DIALOGO._opFac()] };
  },
  f_conflito(def, p) {
    const cm = DIALOGO._cult(p.reg, p.local).comarca, cf = cm && cm.conflito;
    const t = cf ? (typeof cf === 'string' ? DIALOGO._fala(cf) : `${DIALOGO._limpa(cf.n || '') ? DIALOGO._ponto(DIALOGO._cap(DIALOGO._limpa(cf.n))) + ' ' : ''}${DIALOGO._fala(cf.desc || cf.d || '')}`.trim()) : '';
    const txt = [DIALOGO._diz(p, t || 'Aqui todo mundo briga com todo mundo. Não tem um motivo só.')];
    txt.push(DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.conflitoFecho[p.jeito] || DIALOGO.T.conflitoFecho._), { semGesto: 1, semTempero: 1 }));
    return { txt, ops: [DIALOGO._opFac()] };
  },
  c_santo(def, p) {
    const cm = DIALOGO._cult(p.reg, p.local).comarca, s = cm && cm.santo, txt = [];
    if (!s) return DIALOGO.TEMAS.c_fe(def, p);
    const n = DIALOGO._limpa(typeof s === 'string' ? s : s.n);
    txt.push(DIALOGO._diz(p, `O santo daqui é ${n}. ${typeof s === 'object' ? DIALOGO._fala(s.desc || '') : ''}`.trim()));
    if (typeof s === 'object' && DIALOGO._str(s.rito)) txt.push(DIALOGO._diz(p, `Quem pede alguma coisa a ele faz assim: ${DIALOGO._min(DIALOGO._fala(s.rito))}`, { semGesto: 1, semTempero: 1 }));
    return { txt, ops: [DIALOGO._opCost()] };
  },
  f_ferro: (def, p) => DIALOGO._temaFac(p, 'ferro'),
  f_vida: (def, p) => DIALOGO._temaFac(p, 'vida'),
  f_memoria: (def, p) => DIALOGO._temaFac(p, 'memoria'),
  f_veu: (def, p) => DIALOGO._temaFac(p, 'veu'),
  f_sino: (def, p) => DIALOGO._temaFac(p, 'sino'),
  f_igreja: (def, p) => DIALOGO._temaFac(p, 'igreja'),
  f_povo(def, p) {
    const T = DIALOGO.T.fama, rp = (G.rep && G.rep.povo) || 0, g = H.grupo();
    const feitos = Object.values(G.missoes || {}).filter(m => m.estado === 'concluida').length;
    const txt = [DIALOGO._diz(p, DIALOGO._um(rp >= 3 ? T.boa : rp <= -3 ? T.ma : feitos >= 5 ? T.feitos : T.nada))];
    if (g.some(h => (h.trevas || 0) >= 5)) txt.push(DIALOGO._diz(p, DIALOGO._um(T.trevas), { semGesto: 1 }));
    if (g.some(h => DIALOGO.marcado(h))) txt.push(DIALOGO._diz(p, DIALOGO._um(T.marca), { semGesto: 1 }));
    return { txt, ops: [DIALOGO._opFac()] };
  },
  pessoal(def, p, ps) {
    const V = DIALOGO.VONTADES[p.vontade.id] || {};
    if (ps.fav === 2) return { txt: [DIALOGO._diz(p, DIALOGO._um(DIALOGO.T.grato))] };
    ps.fav = Math.max(ps.fav || 0, 1);
    const txt = [DIALOGO._diz(p, p.vontade.txt)];
    const pend = V.pendente ? V.pendente(p, ps) : '';
    if (pend) txt.push(DIALOGO._diz(p, pend, { semGesto: 1, semTempero: 1 }));
    const tentou = ps.tent.fav === Math.floor(G.dia);
    if (tentou) txt.push(DIALOGO._diz(p, 'Hoje já tentaram. Deixem para outro dia.', { semGesto: 1, semTempero: 1 }));
    const ops = tentou || !V.ops ? [] : V.ops(p, ps);
    return { txt, ops };
  },
  segredo(def, p, ps) {
    const S = DIALOGO.SEGREDOS[p.segredo.id] || {}, nm = DIALOGO._pn(p), ops = [];
    if (ps.seg >= 2) return { txt: [DIALOGO._diz(p, 'Já falamos disso. Não quero falar de novo.')] };
    ps.seg = 1;
    const txt = [DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.seg.abre)), DIALOGO._diz(p, p.segredo.conf, { semTempero: 1, semGesto: 1 })];
    ops.push({ t: `[Intimidação] Usar o segredo contra ${nm}`, teste: { per: 'intimidacao', cd: U.clamp(DIALOGO._cd(p, 'intimidar') - 2, 8, 20), vant: true, dlg: 1 }, ok: 'r', falha: 'r', okFx: [{ _int: 'dlg_segredo', k: 'chantagem', ok: 1 }], falhaFx: [{ _int: 'dlg_segredo', k: 'chantagem', ok: 0 }] });
    ops.push({ t: 'Prometer guardar o segredo', fx: [{ _int: 'dlg_segredo', k: 'silencio' }], ir: 'r' });
    if (S.crime && DIALOGO._temGuarda(p.local) && !p.guarda) ops.push({ t: `Denunciar ${nm} à guarda`, fx: [{ trevas: 1, em: 'escolher' }, { _int: 'dlg_segredo', k: 'denuncia' }], ir: 'r' });
    else if (S.espalhar) ops.push({ t: 'Contar para a vizinhança', fx: (S.espalhar.trevas ? [{ trevas: S.espalhar.trevas, em: 'escolher' }] : []).concat([{ _int: 'dlg_segredo', k: 'espalhar' }]), ir: 'r' });
    if (S.paz) ops.push({ t: 'Oferecer-se para dar paz ao morto do porão', luta: { inim: [['inquieto', 1]], ok: 'paz_ok', fuga: 'paz_fuga', semEscala: true, titulo: 'O porão' } });
    return { txt, ops };
  }
};

/* ======================================================================
   Dados: papéis, jeitos, nomes e aparências
   ====================================================================== */
/* Papéis. onde: t = peso por tipo de lugar, r = multiplicador por região, so = só nessas regiões, l = peso extra por lugar.
   vont/seg: vontades e segredos possíveis. at: atitude de partida. sub: suborno base (po). inc: chance de ser incorruptível. */
DIALOGO.PAPEIS = {
  taverneiro: { n: ['taverneiro', 'taverneira'], fixo: 1, vend: 1, at: 1, sub: 0.5, inc: 0.1, jeitos: ['falador', 'debochado', 'cansado', 'seco', 'ganancioso', 'gentil'],
    vont: ['divida', 'agiota', 'protecao', 'objeto', 'recado'], seg: ['agua_cerveja', 'ratos', 'delatou', 'fugitivo', 'sino', 'divida', 'coletor_parente'],
    quem: ['Sirvo bebida em %est desde que meu pai morreu. Ele ainda aparece de vez em quando, mas não bebe mais.', 'Toco %est. Cama limpa, sopa quente e ninguém pergunta o nome de ninguém. Quase sempre.', 'Eu escuto. Taverneir[o|a] que fala muito não dura. Taverneir[o|a] que escuta enterra os fregueses.', 'Herdei o balcão, as dívidas e os fantasmas de %est. O balcão é o que dá menos trabalho.'],
    sauda: ['Entrem, que lá fora só tem névoa e coisa pior.', 'Mesa tem. Cerveja tem. Paciência, depende.', 'Bebida primeiro, conversa depois. É a regra da casa.'] },
  ferreiro: { n: ['ferreiro', 'ferreira'], fixo: 1, vend: 1, at: 0, sub: 0.6, inc: 0.15, jeitos: ['seco', 'cansado', 'amargo', 'gentil', 'desconfiado'],
    vont: ['divida', 'agiota', 'protecao', 'objeto', 'recado', 'saber'], seg: ['delatou', 'marca_falsa', 'desertor', 'divida', 'sino', 'matou'],
    quem: ['Ferro. Faço lâmina, faço ferradura, faço prego de caixão. Ultimamente, mais prego.', 'Bato ferro desde os nove anos. Ouvido não tenho mais, então falem alto.', 'Conserto o que vocês quebram e afio o que vocês sujam. Cobro adiantado.'],
    sauda: ['Se é para afiar, deixem aí. Se é para conversar, falem alto.'] },
  sacerdote: { n: ['sacerdote', 'sacerdotisa'], fixo: 1, devoto: 1, at: 0, sub: 1, inc: 0.4, jeitos: ['devoto', 'cansado', 'gentil', 'amargo', 'seco', 'ganancioso'],
    fac: (local, reg) => (local === 'abadia_ilvane' ? 'igreja' : DIALOGO._dominio(reg)),
    rot: (L, local, reg) => ({ abadia_ilvane: ['irmão da Morte Una', 'irmã da Morte Una'], vau_lapides: ['padre', 'madre'], lazareto: ['capelão da quarentena', 'capelã da quarentena'], ferrumgard: ['capelão do Juramento', 'capelã do Juramento'], coracao_seiva: ['sacerdote da Seiva', 'sacerdotisa da Seiva'] })[local] || (reg === 'mares_cinzentas' ? ['sacerdote das marés', 'sacerdotisa das marés'] : null),
    vont: ['remedio', 'comida', 'recado', 'saber', 'objeto'], seg: ['descrente', 'agua_falsa', 'esmolas', 'delatou', 'sino', 'divida'],
    quem: ['Cuido do templo e dos que chegam pior do que deveriam.', 'Rezo pelos vivos e prego os mortos. Nesta ordem, quando dá tempo.', 'Sou %papel. Quer dizer que me procuram quando já é tarde.'],
    sauda: ['Que os seus mortos durmam. Em que posso ajudar?', 'Se vieram por cura, cobro adiantado. Se vieram por conversa, é de graça, por enquanto.'] },
  comerciante: { n: ['dono do armazém', 'dona do armazém'], fixo: 1, vend: 1, at: 1, sub: 0.6, inc: 0.1, jeitos: ['ganancioso', 'falador', 'desconfiado', 'seco', 'gentil', 'debochado'],
    rot: L => ({ porto: ['dono do armazém do cais', 'dona do armazém do cais'], mercenario: ['armeiro', 'armeira'], ferro: ['mestre da Forja Imperial', 'mestra da Forja Imperial'], seiva: ['boticário da Seiva', 'boticária da Seiva'], espelhos: ['mercador do bazar', 'mercadora do bazar'], arquivo: ['copista do balcão', 'copista do balcão'], brasa: ['dono da barraca', 'dona da barraca'], farol: ['mercador do farol', 'mercadora do farol'] })[L.loja] || null,
    vont: ['divida', 'agiota', 'protecao', 'objeto', 'recado'], seg: ['ratos', 'delatou', 'sino', 'divida', 'coletor_parente', 'fugitivo', 'carga'],
    quem: ['Vendo o que a estrada traz e compro o que vocês tiram dos mortos. Sem perguntas, mas com desconto.', 'Tenho de tudo um pouco e nada de sobra. Os preços sobem quando a estrada fica ruim, e a estrada nunca melhora.', 'Comércio. É a única coisa que não morre por aqui.'],
    sauda: ['Comprando ou só olhando? Olhar também cansa a mercadoria.'] },
  guarda: { n: ['guarda', 'guarda'], guarda: 1, at: -1, sub: 1.5, inc: 0.2, fac: 'regiao', idade: ['jovem', 'adulto', 'adulto'], jeitos: ['seco', 'desconfiado', 'cansado', 'amargo', 'ganancioso', 'debochado'],
    rot: (L, local, reg) => {
      if (local === 'celeiro_rei') return ['soldado do Celeiro', 'soldada do Celeiro'];
      if (local === 'lazareto') return ['soldado da quarentena', 'soldada da quarentena'];
      if (local === 'clareira_dizimo') return ['vigia da Seiva', 'vigia da Seiva'];
      if (local === 'minas_durn') return ['capataz das minas', 'capataz das minas'];
      if (local === 'posto_brasa') return ['capataz dos catadores', 'capataz dos catadores'];
      return ({ durnhal: ['juramentado de patrulha', 'juramentada de patrulha'], aelvarin: ['guarda da Seiva', 'guarda da Seiva'], sahrim: ['guarda de vidro', 'guarda de vidro'], mares_cinzentas: ['guarda da maré', 'guarda da maré'], brumafunda: ['vigia da vila', 'vigia da vila'], ermo_branco: ['vigia da aldeia', 'vigia da aldeia'], planicie_rubra: ['vigia do acampamento', 'vigia do acampamento'], vale_putrido: ['soldado da quarentena', 'soldada da quarentena'] })[reg] || null;
    },
    vont: ['recado', 'saber', 'objeto', 'agiota', 'divida'], seg: ['propina', 'delatou', 'desertor', 'marca_falsa', 'matou', 'coletor_parente'],
    quem: ['Vigio a entrada, conto quem passa e anoto quem não devia passar.', 'Sou %papel. Faço a ronda, prendo bêbado, acorrento morto que levanta. Pagamento atrasado.', 'Meu trabalho é manter a ordem. Meu salário é manter a boca fechada.'],
    sauda: ['Nomes. E o que vieram fazer em %lugar.', 'Circulando, circulando. Ou falem logo.'] },
  mendigo: { n: ['mendigo', 'mendiga'], vuln: 1, at: 0, sub: 0.1, idade: ['adulto', 'velho', 'velho'], onde: { t: { vila: 2, cidade: 3, porto: 2, marco: 2, templo: 2, aldeia: 1, ponte: 1, forca: 1 } },
    jeitos: ['amargo', 'cansado', 'debochado', 'falador', 'medroso', 'gentil'], vont: ['comida', 'enterro', 'remedio', 'arma', 'fuga', 'saber'], seg: ['delatou', 'fugitivo', 'desertor', 'matou', 'esmolas', 'sino'],
    quem: ['Já fui tecel[ão|ã]. Depois a mão secou. Agora estendo a outra.', 'Peço. Às vezes me dão. Às vezes me chutam. Hoje ainda não decidi qual vocês são.', 'Durmo debaixo da ponte, com os ratos. Os ratos pelo menos dividem.'] },
  viuva: { n: ['viúvo', 'viúva'], vuln: 1, at: 0, sub: 0.2, idade: ['adulto', 'velho', 'velho'], onde: { t: { vila: 2, cidade: 1, porto: 2, aldeia: 2, cemiterio: 2, forca: 1, poco: 1 }, r: { mares_cinzentas: 2, planicie_rubra: 2 } },
    jeitos: ['cansado', 'amargo', 'devoto', 'gentil', 'medroso', 'seco'], vont: ['enterro', 'remedio', 'comida', 'recado', 'saber', 'reza', 'arma'], seg: ['morto_porao', 'delatou', 'fugitivo', 'matou', 'doente', 'vendeu_anos', 'memoria_paga'],
    quem: ['Enterrei [minha mulher|meu marido] na primavera. Enterrei de novo no verão. Está ficando caro.', 'Sou viúv[o|a]. Era casad[o|a] com gente de lança. Agora sou casad[o|a] com a saudade e com as contas.', 'Vivo sozinh[o|a] desde que a febre passou pela nossa rua. Ela não bateu na porta antes de entrar.'] },
  desertor: { n: ['desertor', 'desertora'], at: -1, sub: 0.6, idade: ['jovem', 'adulto'], onde: { t: { vila: 1, marco: 2, cidade: 1, acampamento: 3, ponte: 1 }, r: { planicie_rubra: 2, durnhal: 1.5 } },
    jeitos: ['desconfiado', 'amargo', 'cansado', 'seco', 'medroso'], vont: ['fuga', 'comida', 'arma', 'recado', 'saber'], seg: ['matou', 'fugitivo', 'sino', 'doente', 'delatou'],
    quem: ['Já carreguei lança na Planície Rubra. Hoje carrego lenha. É mais leve e não grita.', 'Sou alguém que cansou de morrer pela mesma colina três vezes por semana.', 'Larguei o uniforme numa vala e o nome junto. Não perguntem qual era.'] },
  coveiro: { n: ['coveiro', 'coveira'], at: 0, sub: 0.3, onde: { t: { vila: 1, marco: 1, cemiterio: 3, forca: 1 }, r: { brumafunda: 3, vale_putrido: 2 } },
    rot: (L, local, reg) => (reg === 'vale_putrido' ? ['carregador de corpos', 'carregadora de corpos'] : null),
    jeitos: ['debochado', 'cansado', 'seco', 'devoto', 'amargo'], vont: ['enterro', 'reza', 'divida', 'objeto', 'recado'], seg: ['morto_porao', 'saqueia', 'matou', 'delatou', 'sino', 'doente'],
    quem: ['Cavo. Prego tornozelos. Durmo pouco. É o ofício mais seguro do mundo: freguês nunca falta.', 'Enterro os mortos daqui. Alguns mais de uma vez.', 'Sou %papel. Minha pá já conhece metade da vila por dentro.'],
    sauda: ['Vivos? Que bom. Vivo dá menos trabalho.'] },
  contrabandista: { n: ['contrabandista', 'contrabandista'], at: 0, sub: 0.8, inc: 0, onde: { t: { porto: 3, vila: 1, cidade: 1, acampamento: 2, marco: 1 } },
    jeitos: ['ganancioso', 'desconfiado', 'debochado', 'falador', 'seco'], vont: ['agiota', 'divida', 'protecao', 'recado', 'objeto'], seg: ['sino', 'matou', 'delatou', 'fugitivo', 'divida'],
    quem: ['Compro barato onde é proibido e vendo caro onde é mais proibido ainda.', 'Sou comerciante. Do tipo que não paga imposto e não dorme duas noites no mesmo lugar.', 'Transporto coisas. Que coisas? Coisas que pesam menos quando ninguém sabe delas.'] },
  peregrino: { n: ['peregrino', 'peregrina'], at: 1, sub: 0.2, onde: { t: { templo: 3, marco: 2, vila: 1, cidade: 1, santuario: 3, aldeia: 1, poco: 1, ponte: 1 } },
    jeitos: ['devoto', 'cansado', 'gentil', 'falador', 'amargo'], vont: ['reza', 'comida', 'saber', 'recado', 'enterro'], seg: ['matou', 'desertor', 'sino', 'doente', 'descrente', 'memoria_paga'],
    quem: ['Ando de templo em templo perguntando por que meu filho levantou da cova. Ninguém sabe responder.', 'Fiz uma promessa: andar até não ter mais sola, depois andar descalç[o|a].', 'Sou peregrin[o|a]. Carrego as cinzas da minha mãe e um destino que muda toda semana.'] },
  crianca: { n: ['menino de rua', 'menina de rua'], vuln: 1, at: 1, sub: 0.1, idade: ['crianca'], onde: { t: { vila: 2, cidade: 2, porto: 2, aldeia: 1, poco: 1, moinho: 1 }, r: { mares_cinzentas: 0.5 } },
    jeitos: ['falador', 'desconfiado', 'medroso', 'debochado'], vont: ['comida', 'objeto', 'recado', 'saber'], seg: ['viu', 'pao'],
    quem: ['Eu? Ninguém. Eu carrego recado, acho coisa perdida, sei onde todo mundo mora. Custa uma moeda.', 'Moro por aí. Minha mãe disse para eu esperar aqui. Faz um tempo.', 'Sei mais coisa desta vila do que o padre e o guarda juntos. Ninguém repara em criança.'],
    sauda: ['Tem moeda? Não? Então pelo menos tem notícia?'] },
  lavrador: { n: ['lavrador', 'lavradora'], at: 0, sub: 0.3, onde: { t: { vila: 3, aldeia: 3, poco: 1, moinho: 1 }, r: { terra_magra: 2, aelvarin: 1.5, cinzal: 0, sahrim: 0.3, mares_cinzentas: 0.3 } },
    jeitos: ['cansado', 'seco', 'amargo', 'desconfiado', 'gentil', 'devoto'], vont: ['comida', 'enterro', 'remedio', 'fuga', 'divida', 'agiota', 'protecao'], seg: ['delatou', 'fugitivo', 'vendeu_anos', 'doente', 'coletor_parente', 'matou'],
    quem: ['Planto o que o coletor deixa e colho o que a praga não come. Sobra pouco.', 'Trabalho a terra, e a terra trabalha a gente. Um dia ela ganha.', 'Sou lavrador[|a]. Tenho uma vaca, um arado que era do meu avô e filhos demais para a mesa.'] },
  pescador: { n: ['pescador', 'pescadora'], at: 0, sub: 0.3, onde: { t: { porto: 3, vila: 1 }, r: { mares_cinzentas: 3, brumafunda: 1, durnhal: 0, ermo_branco: 0.5, sahrim: 0, cinzal: 0 } },
    jeitos: ['seco', 'falador', 'debochado', 'cansado', 'devoto'], vont: ['fuga', 'recado', 'divida', 'objeto', 'saber'], seg: ['fugitivo', 'sino', 'matou', 'delatou', 'carga'],
    quem: ['Pesco. Às vezes vem peixe. Às vezes vem gente. Gente a gente devolve.', 'Meu barco tem o nome da minha mãe e o furo do meu pai. Remendo os dois.', 'Jogo rede desde menin[o|a]. O mar daqui não devolve nada de graça.'] },
  catador: { n: ['catador', 'catadora'], at: 0, sub: 0.4, onde: { t: { vila: 4, ruina: 3, campo_batalha: 2 }, so: ['cinzal'] },
    rot: (L, local, reg) => (reg === 'cinzal' ? null : ['saqueador de mortos', 'saqueadora de mortos']),
    jeitos: ['debochado', 'ganancioso', 'amargo', 'seco'], vont: ['remedio', 'divida', 'arma', 'objeto'], seg: ['matou', 'saqueia', 'doente', 'delatou'],
    quem: ['Vasculho o que o fogo e a guerra deixaram para trás. Já achei três anéis e perdi dois dedos.', 'Entro onde ninguém entra quando o vento vira, e saio antes que alguém me abrace.', 'Vivo do que os mortos esqueceram de levar. É pouco, mas é mais do que a terra dá.'] },
  vazio: { n: ['esquecido', 'esquecida'], vuln: 1, at: 1, sub: 0.1, onde: { t: { vila: 1, cidade: 1 }, so: ['sahrim'] },
    jeitos: ['cansado', 'gentil', 'medroso'], vont: ['saber', 'objeto', 'recado'], seg: ['memoria_paga'],
    quem: ['Eu... trabalhava com alguma coisa. Com as mãos, acho. Olhem os calos.', 'Me chamam assim. Não sei se era meu nome antes. Parece meu.', 'Moro aqui. Cheguei... cheguei. Isso basta, não basta?'] },
  mercenario: { n: ['mercenário', 'mercenária'], at: 0, sub: 1, idade: ['jovem', 'adulto', 'adulto'], onde: { t: { vila: 1, cidade: 1, acampamento: 3, marco: 1 }, r: { planicie_rubra: 4, terra_magra: 1.5 } },
    jeitos: ['debochado', 'seco', 'ganancioso', 'amargo', 'falador'], vont: ['divida', 'agiota', 'arma', 'saber', 'recado'], seg: ['desertor', 'matou', 'sino', 'delatou', 'divida'],
    quem: ['Vendo a espada por dia. Hoje ninguém comprou, então estou de folga.', 'Lutei pelos dois lados. Os dois pagam mal, mas um paga em dia.', 'Sou mercenári[o|a]. Contrato curto, risco alto, enterro por conta própria.'] },
  curandeiro: { n: ['curandeiro', 'curandeira'], at: 1, sub: 0.4, onde: { t: { vila: 1, cidade: 1, aldeia: 1 }, r: { vale_putrido: 3 } },
    jeitos: ['gentil', 'seco', 'cansado', 'devoto', 'ganancioso'], vont: ['remedio', 'objeto', 'protecao', 'recado'], seg: ['agua_falsa', 'doente', 'fugitivo', 'delatou', 'matou'],
    quem: ['Conheço as ervas que fecham feridas e as que fecham olhos. Vendo as duas.', 'Faço chá, faço emplastro, faço parto, faço enterro quando os outros falham.', 'Cuido de quem não pode pagar o templo. Ou seja, de quase todo mundo.'] },
  bebado: { n: ['bêbado', 'bêbada'], at: 1, sub: 0.2, onde: { t: { vila: 1, cidade: 1, porto: 1 }, serv: 'taverna' },
    jeitos: ['falador', 'debochado', 'amargo', 'cansado'], vont: ['divida', 'agiota', 'comida', 'saber', 'objeto'], seg: ['matou', 'desertor', 'delatou', 'divida', 'coletor_parente'],
    quem: ['Eu sou o que sobrou de alguém honesto. Pouco, mas sobrou.', 'Bebo. É uma profissão. Ninguém me paga, mas eu sou muito dedicad[o|a].', 'Já fui alguém, sabia? Tinha casa, tinha nome. O nome eu ainda tenho. Querem comprar?'] },
  carroceiro: { n: ['carroceiro', 'carroceira'], at: 0, sub: 0.5, onde: { t: { vila: 1, cidade: 1, marco: 2, ponte: 2, poco: 1, moinho: 1, acampamento: 1 } },
    jeitos: ['falador', 'seco', 'cansado', 'debochado', 'ganancioso'], vont: ['recado', 'divida', 'protecao', 'objeto', 'arma'], seg: ['sino', 'fugitivo', 'delatou', 'divida', 'carga'],
    quem: ['Levo carga de uma vila a outra. A estrada me conhece pelo barulho da roda.', 'Carroceir[o|a]. Minha mula sabe o caminho melhor do que eu, e reclama menos.', 'Transporto grão, sal e defunto. O defunto é a carga que dá menos trabalho, se estiver bem pregado.'] },
  mineiro: { n: ['mineiro', 'mineira'], at: 0, sub: 0.4, onde: { t: { vila: 1, cidade: 1 }, so: ['durnhal'] },
    jeitos: ['cansado', 'amargo', 'seco', 'devoto'], vont: ['remedio', 'enterro', 'fuga', 'comida'], seg: ['marca_falsa', 'delatou', 'doente', 'desertor'],
    quem: ['Cavo ferro para o Império. Cavo até os braços pararem, e depois cavo com o resto.', 'Desço na mina todo dia. Um dia não subo mais, e aí continuo cavando de graça.', 'Mineir[o|a]. A montanha me deve três irmãos e um pulmão.'] },
  barqueiro: { n: ['barqueiro', 'barqueira'], at: 0, sub: 0.4, onde: { t: { vila: 1, porto: 2, ponte: 1 }, r: { brumafunda: 2, mares_cinzentas: 1, durnhal: 0, ermo_branco: 0, sahrim: 0, cinzal: 0 } },
    jeitos: ['seco', 'debochado', 'cansado', 'falador'], vont: ['divida', 'recado', 'objeto', 'protecao'], seg: ['fugitivo', 'carga', 'sino', 'matou'],
    quem: ['Atravesso gente pela água. Os vivos pagam na ida. Os mortos às vezes tentam voltar sem pagar.', 'Remo. É tudo que eu sei fazer, e faço bem.', 'Minha barca já levou noivas, defuntos e fugitivos. Todos pagaram o mesmo.'] },
  vigia_fogo: { n: ['vigia do fogo', 'vigia do fogo'], at: 0, sub: 0.4, onde: { l: { ultimo_fogo: 4 } },
    jeitos: ['cansado', 'seco', 'devoto', 'medroso'], vont: ['comida', 'remedio', 'enterro', 'recado'], seg: ['delatou', 'doente', 'matou'],
    quem: ['Hoje a vigia é da minha família. Se o fogo apagar, a culpa é nossa, e a culpa aqui se paga com frio.', 'Alimento o fogo. Conto as toras. Não durmo até o sol nascer.', 'Minha avó vigiou esse fogo, minha mãe vigiou. Eu vigio. Ninguém aqui sabe fazer outra coisa.'] },
  cacador: { n: ['caçador', 'caçadora'], at: 0, sub: 0.4, onde: { t: { vila: 1, aldeia: 1, torre: 1 }, r: { ermo_branco: 3, aelvarin: 1.5, brumafunda: 1.2, sahrim: 0, cinzal: 0, mares_cinzentas: 0 } },
    jeitos: ['seco', 'desconfiado', 'gentil', 'cansado'], vont: ['remedio', 'arma', 'saber', 'recado', 'objeto'], seg: ['matou', 'fugitivo', 'desertor', 'sino'],
    quem: ['Caço o que ainda tem carne. Lobo, cervo, às vezes coisa que já morreu e não sabe.', 'Armo armadilha, tiro pele, vendo na vila. O mato me paga melhor que qualquer senhor.', 'Caçador[|a]. Leio rastro melhor do que leio gente, e gente eu leio bem.'] },
  copista: { n: ['copista', 'copista'], at: 0, sub: 0.6, onde: { t: { cidade: 2 }, so: ['sahrim'] },
    jeitos: ['seco', 'falador', 'desconfiado', 'cansado'], vont: ['objeto', 'saber', 'recado'], seg: ['memoria_paga', 'delatou', 'frasco'],
    quem: ['Catalogo lembranças. Frasco, etiqueta, prateleira. Ninguém agradece, mas ninguém esquece também.', 'Copio, organizo, arquivo. O passado de vocês está em boas mãos, se estiver aqui.', 'Sou copista. Minha letra é a mais limpa do corredor nove.'] },
  enfermeiro: { n: ['enfermeiro', 'enfermeira'], at: 1, sub: 0.4, onde: { l: { lazareto: 3 } },
    jeitos: ['cansado', 'gentil', 'seco', 'amargo'], vont: ['remedio', 'enterro', 'fuga', 'recado'], seg: ['doente', 'fugitivo', 'agua_falsa', 'delatou'],
    quem: ['Troco ataduras, queimo panos, conto os vivos de manhã e os mortos de tarde.', 'Entrei na quarentena para ajudar. Agora não posso sair.', 'Cuido dos febris. Quando eles levantam de madrugada, sou eu que amarro.'] },
  doente: { n: ['doente', 'doente'], vuln: 1, at: 0, sub: 0.2, onde: { t: { vila: 0.5, santuario: 1 }, r: { vale_putrido: 6 }, l: { lazareto: 3 } },
    jeitos: ['medroso', 'cansado', 'amargo', 'devoto'], vont: ['remedio', 'enterro', 'fuga', 'reza', 'recado'], seg: ['delatou', 'matou', 'fugitivo', 'esmolas'],
    quem: ['Espero o atestado. Ou a cova. O que chegar primeiro.', 'Tenho uma tosse. Só uma tosse. Não é a febre. Não é.', 'Estou de quarentena há quarenta dias. Vão me soltar daqui a mais quarenta, se eu durar.'] },
  menestrel: { n: ['menestrel', 'menestrel'], at: 1, sub: 0.5, onde: { t: { cidade: 2, vila: 0.5, acampamento: 1 }, r: { planicie_rubra: 1.5 } },
    jeitos: ['falador', 'debochado', 'gentil', 'amargo'], vont: ['divida', 'agiota', 'objeto', 'saber', 'recado'], seg: ['sino', 'delatou', 'matou', 'divida'],
    quem: ['Canto o que acontece e invento o que deveria ter acontecido. As pessoas pagam pela segunda parte.', 'Toco em casamento, em enterro e em execução. O repertório é o mesmo.', 'Coleciono histórias. Se vocês fizerem alguma coisa digna de canção, me avisem.'] },
  benzedeira: { n: ['benzedor', 'benzedeira'], devoto: 1, at: 1, sub: 0.3, idade: ['velho', 'velho', 'adulto'], onde: { t: { vila: 1, aldeia: 2, santuario: 1, cemiterio: 1 }, r: { brumafunda: 2, terra_magra: 1.5, durnhal: 0.3 } },
    jeitos: ['devoto', 'gentil', 'debochado', 'desconfiado'], vont: ['remedio', 'reza', 'protecao', 'comida'], seg: ['descrente', 'morto_porao', 'fugitivo', 'delatou'],
    quem: ['Benzo quebranto, mau-olhado e morto teimoso. Cobro em ovo.', 'Minha avó me ensinou as rezas. Os templos dizem que é pecado. Os templos não vêm quando chamam.', 'Benzedeir[o|a]. Tiro espinhela caída e espírito encostado.'] },
  condenado: { n: ['condenado', 'condenada'], vuln: 1, at: 0, sub: 0.1, onde: { l: { minas_durn: 2 } },
    jeitos: ['amargo', 'cansado', 'medroso', 'seco'], vont: ['fuga', 'recado', 'comida', 'saber'], seg: ['marca_falsa', 'matou', 'delatou'],
    quem: ['Tenho mais nove anos de pena. Ou nove meses. Depende de quanto o pulmão aguenta.', 'Roubei um pão. Disseram que era o pão do Império.', 'Cavo para pagar o que devo. O que eu devo cresce mais rápido que o buraco.'] },
  coletor: { n: ['coletor de impostos', 'coletora de impostos'], at: -1, sub: 1.5, inc: 0.15, fac: 'regiao', onde: { t: { vila: 1, aldeia: 1 }, r: { terra_magra: 2, aelvarin: 2 }, so: ['terra_magra', 'aelvarin', 'sahrim', 'durnhal', 'vale_putrido'] },
    rot: (L, local, reg) => ({ aelvarin: ['coletor da Seiva', 'coletora da Seiva'], sahrim: ['coletor de lembranças', 'coletora de lembranças'] })[reg] || null,
    jeitos: ['seco', 'ganancioso', 'cansado', 'desconfiado'], vont: ['recado', 'saber', 'objeto', 'protecao'], seg: ['propina', 'delatou', 'coletor_culpa', 'matou'],
    quem: ['Recolho o que é devido. Ninguém gosta de mim, e ninguém precisa gostar.', 'Conto sacos, conto bocas, conto anos. A conta nunca fecha a favor deles.', 'Faço o que mandam. Se não fosse eu, seria outro, e o outro seria pior.'] },
  guia: { n: ['guia', 'guia'], at: 1, sub: 0.6, onde: { l: { dunas_vidro: 2 } },
    jeitos: ['falador', 'seco', 'debochado'], vont: ['objeto', 'recado', 'divida'], seg: ['matou', 'frasco', 'memoria_paga'],
    quem: ['Levo caravanas pelas dunas. Conheço os espelhos que mentem e os que só exageram.', 'Sem mim, vocês andam em círculo até se encontrarem e se odiarem.', 'Já atravessei o vidro cem vezes. Na centésima primeira, vi a mim mesm[o|a] vindo no sentido contrário.'] },
  eremita: { n: ['eremita', 'eremita'], devoto: 1, at: 0, sub: 0.3, inc: 0.3, idade: ['velho', 'adulto'], onde: { t: { santuario: 2, torre: 2, caverna: 1 } },
    jeitos: ['devoto', 'seco', 'debochado', 'gentil'], vont: ['reza', 'saber', 'comida', 'objeto'], seg: ['descrente', 'matou', 'desertor', 'sino'],
    quem: ['Vim para cá para ficar longe de gente. Vocês estão atrapalhando o plano.', 'Rezo, planto o que nasce em pedra e escuto o vento. O vento fala mais que vocês.', 'Já fui outra coisa, num lugar com nome. Agora sou só quem mora aqui.'] },
  pedageiro: { n: ['cobrador de pedágio', 'cobradora de pedágio'], at: -1, sub: 1, fac: 'regiao', onde: { t: { ponte: 3 } },
    jeitos: ['ganancioso', 'seco', 'desconfiado', 'debochado'], vont: ['divida', 'agiota', 'protecao', 'recado'], seg: ['propina', 'delatou', 'matou'],
    quem: ['Cobro a passagem. Quem não paga atravessa a nado, e a água daqui não é de confiança.', 'Conto quem passa, cobro de quem pode, anoto quem não pode. A ponte agradece.', 'Sou %papel. Ninguém me cumprimenta, mas todo mundo me conhece.'] },
  carrasco: { n: ['carrasco', 'carrasca'], at: -1, sub: 1, inc: 0.3, fac: 'regiao', idade: ['adulto', 'velho'], onde: { t: { forca: 3 }, l: { forca_alta: 1.5, encruzilhada: 1 } },
    jeitos: ['seco', 'cansado', 'debochado', 'devoto'], vont: ['reza', 'enterro', 'recado', 'saber'], seg: ['inocente', 'descrente', 'delatou'],
    quem: ['Dou o nó. Bem dado, ninguém sofre muito. Mal dado, a praça inteira assiste a coisa toda.', 'Ninguém senta do meu lado na taverna. Mas na sexta todo mundo vem me ver trabalhar.', 'Sou %papel. Cumpro a sentença. A culpa fica com quem escreveu.'] },
  moleiro: { n: ['moleiro', 'moleira'], vend: 1, at: 0, sub: 0.5, onde: { t: { moinho: 3 } },
    jeitos: ['falador', 'ganancioso', 'cansado', 'desconfiado'], vont: ['divida', 'agiota', 'protecao', 'objeto', 'recado'], seg: ['ratos', 'delatou', 'fugitivo', 'coletor_parente'],
    quem: ['Moo o grão de quem tem grão. Ultimamente, moo pouco.', 'A roda gira, a pedra canta, e eu fico com a décima parte. É a lei do moinho.', 'Sou %papel. Farinha no cabelo, farinha no pulmão. Tosso branco.'] },
  refugiado: { n: ['refugiado', 'refugiada'], vuln: 1, at: 0, sub: 0.1, onde: { t: { acampamento: 2, marco: 1, aldeia: 1, ponte: 1 } },
    jeitos: ['medroso', 'cansado', 'amargo', 'gentil'], vont: ['comida', 'remedio', 'fuga', 'saber', 'recado', 'enterro'], seg: ['desertor', 'matou', 'doente', 'delatou'],
    quem: ['A minha aldeia não existe mais. Eu ainda existo, então ando.', 'Fugimos com o que coube nas costas. Coube pouco.', 'Sou de longe. Não tão longe quanto eu queria.'] },
  salteador: { n: ['salteador', 'salteadora'], at: -2, sub: 1, onde: {},
    jeitos: ['debochado', 'desconfiado', 'ganancioso', 'seco'], vont: ['divida', 'arma', 'recado', 'fuga'], seg: ['matou', 'desertor', 'delatou', 'sino'],
    quem: ['Eu cobro pedágio onde não tem ponte. Vocês ainda não pagaram, aliás.', 'Já fui lavrador[|a]. Depois o coletor levou tudo, e eu aprendi a levar também.', 'Faço o que o Império faz, só que sem papel carimbado.'] },
  artesao: { n: ['artesão', 'artesã'], vend: 1, at: 0, sub: 0.5, onde: { t: { vila: 1.5, cidade: 1.5, aldeia: 1 } },
    vont: ['divida', 'agiota', 'protecao', 'objeto', 'recado', 'arma'], seg: ['delatou', 'fugitivo', 'sino', 'coletor_parente', 'divida', 'matou'],
    quem: ['Trabalho como %oficio. Ninguém fica rico, mas ninguém passa fome. Quase.', 'Sou %oficio desde menin[o|a]. As mãos sabem o serviço melhor do que a cabeça.', 'Faço o que dá para vender: sou %oficio, e quando falta freguês, sou qualquer coisa.'] }
};

DIALOGO.JEITOS = {
  seco: { at: 0, cd: { persuadir: 1 }, abre: ['Olha.', 'Escuta.'], fecha: ['É isso.', 'Mais nada.', 'Pronto.'], gesto: ['%n fala sem tirar os olhos do que faz.', '%n responde curto, como quem economiza palavra.'] },
  falador: { at: 1, cd: { persuadir: -1, ler: -2 }, abre: ['Ah, vou contar.', 'Pois é.', 'Escutem essa.'], fecha: ['E isso não é nem a metade.', 'Mas não fui eu que disse, viu?', 'Imaginem só.'], gesto: ['%n se inclina para a frente, animad[o|a] com a plateia.', '%n começa a falar antes de vocês terminarem a pergunta.'] },
  medroso: { at: 0, cd: { intimidar: -2, enganar: -1 }, abre: ['Não espalhem.', 'Falem baixo.'], fecha: ['Não fui eu que disse.', 'Esqueçam que eu falei.', 'Agora me deixem em paz, por favor.'], gesto: ['%n olha para os lados antes de falar.', '%n baixa a voz até quase sumir.'] },
  amargo: { at: -1, cd: { persuadir: 1 }, abre: ['Quer saber mesmo?', 'Hah.'], fecha: ['Bonito, não é?', 'E ainda querem que a gente agradeça.', 'Que apodreça tudo.'], gesto: ['%n ri sem achar graça nenhuma.', '%n cospe de lado antes de responder.'] },
  devoto: { at: 0, cd: { enganar: 1 }, abre: ['Que os mortos me ouçam.'], fecha: ['Que os mortos nos perdoem.', 'Rezo por isso toda noite.', 'Há de haver um sentido nisso.'], gesto: ['%n toca o amuleto no peito antes de falar.', '%n murmura uma reza curta.'] },
  debochado: { at: 0, cd: { intimidar: 1 }, abre: ['Hah!', 'Olha só quem pergunta.'], fecha: ['Dizem que é charme local.', 'Podem rir. Eu já ri.', 'Bem-vindos.'], gesto: ['%n abre um sorriso de canto.', '%n faz uma reverência exagerada.'] },
  cansado: { at: 0, cd: {}, abre: ['Hum.'], fecha: ['A gente se acostuma. Ou não.', 'Sei lá. Tanto faz.', 'Amanhã vai ser igual.'], gesto: ['%n suspira fundo.', '%n esfrega os olhos.'] },
  desconfiado: { at: -1, cd: { enganar: 2, ler: 2 }, abre: ['Por que querem saber?', 'Hum.'], fecha: ['E vocês, o que vieram fazer aqui?', 'Não confio em quem pergunta demais.', 'Agora digam vocês quem são.'], gesto: ['%n aperta os olhos.', '%n mede cada um de vocês antes de responder.'] },
  gentil: { at: 1, cd: { persuadir: -2 }, abre: ['Sentem um pouco.'], fecha: ['Cuidem-se por aí.', 'Se precisarem, estou por aqui.', 'Que a estrada seja leve com vocês.'], gesto: ['%n sorri com os olhos cansados.', '%n oferece um gole da própria caneca.'] },
  ganancioso: { at: 0, cd: {}, abre: ['Informação custa, sabia?', 'Essa eu dou de graça.'], fecha: ['Lembrem de quem contou.', 'Da próxima vez, tragam moedas.', 'Isso valia pelo menos uma bebida.'], gesto: ['%n esfrega o polegar no indicador.', '%n olha para as bolsas de vocês antes de olhar para os rostos.'] },
  sorridente: { at: 2, cd: { ler: 2 }, abre: [], fecha: ['Tudo está bem aqui. Tudo.', 'Fiquem quanto quiserem.'], gesto: ['%n sorri. Sorri mais.', 'O sorriso de %n não sai do rosto.'] }
};
DIALOGO.JEITOS_COMUNS = ['seco', 'falador', 'medroso', 'amargo', 'devoto', 'debochado', 'cansado', 'desconfiado', 'gentil', 'ganancioso'];

DIALOGO.NOMES = {
  m: ['Aldo', 'Amaro', 'Anselmo', 'Bento', 'Brás', 'Cássio', 'Custódio', 'Damião', 'Dorvalino', 'Edmar', 'Eusébio', 'Firmino', 'Fortunato', 'Gaspar', 'Gil', 'Honório', 'Inácio', 'Ivo', 'Jerônimo', 'Lauro', 'Lucêncio', 'Matias', 'Nestor', 'Norberto', 'Olavo', 'Pancrácio', 'Quirino', 'Romão', 'Silas', 'Teodoro', 'Ubaldo', 'Valdemar', 'Zeno', 'Zacarias'],
  f: ['Amélia', 'Benedita', 'Bruna', 'Cândida', 'Celeste', 'Dália', 'Deolinda', 'Ercília', 'Fausta', 'Filomena', 'Genoveva', 'Graça', 'Helena', 'Hortênsia', 'Jacira', 'Joaquina', 'Leopoldina', 'Mafalda', 'Mirta', 'Narcisa', 'Olinda', 'Otília', 'Perpétua', 'Petra', 'Quitéria', 'Rosalva', 'Severina', 'Teodora', 'Úrsula', 'Valéria', 'Vicência', 'Zulmira'],
  s: ['da Vala', 'Pá-Torta', 'do Vau', 'Dente-Podre', 'Mão-Torta', 'Olho-de-Vidro', 'Três-Dedos', 'Barba-de-Cinza', 'Pele-Marcada', 'Cara-Queimada', 'Cal-nos-Dedos', 'Unha-Preta', 'Sete-Botas', 'Meia-Orelha', 'Boca-Torta', 'Pé-de-Lama', 'da Ponte', 'Corvo', 'Brasa', 'Prego', 'Sal-Grosso', 'Rede-Rota', 'Espiga', 'Palha', 'Moenda', 'Ferrugem', 'Toco', 'Cinzeiro']
};
DIALOGO.NOMES_RACA = {
  elfo: { m: ['Ilvaren', 'Thaemor', 'Orivel', 'Maerith', 'Valthorn', 'Nimoren', 'Taerin', 'Lyssandor', 'Aelor', 'Saevrin'], f: ['Sylmae', 'Ilvara', 'Maerwen', 'Oraelle', 'Thessaly', 'Elowen', 'Faelis', 'Seranthe', 'Valaine', 'Lyria'], s: ['da Copa Alta', 'Folha-Eterna', 'do Canal Dourado', 'Raiz-Funda', 'Ramo-de-Mel', 'da Seiva Clara', 'Folha-Lisa', 'Orvalho-Lento'] },
  halfling: { m: ['Teco', 'Nico', 'Pipo', 'Tuco', 'Lelo', 'Bino', 'Zeca', 'Tito'], f: ['Tula', 'Zita', 'Pepa', 'Lila', 'Nina', 'Bibi', 'Lola', 'Fifa'], s: ['Junco', 'Arpão', 'Palafita', 'Lodo-Fino', 'Rã-Gorda', 'Taboa', 'Remo-Curto', 'Pé-Molhado'] },
  gnomo: { m: ['Tilo', 'Nilo', 'Pita', 'Zuca', 'Bimo', 'Quim', 'Lepo', 'Fino'], f: ['Bina', 'Fena', 'Lota', 'Mimi', 'Tuli', 'Zaza', 'Nena', 'Pila'], s: ['Lacre', 'Frasco', 'Etiqueta', 'Rolha', 'Índice', 'Tinteiro', 'Prateleira', 'Carimbo'] },
  anao: { m: ['Haldur', 'Gorrim', 'Bardek', 'Torgun', 'Ulrik', 'Dorvo', 'Kelgar', 'Morrek'], f: ['Hilda', 'Dagna', 'Brunna', 'Ketta', 'Mardis', 'Solva', 'Runa', 'Gerra'], s: ['Martelo-Torto', 'Veio-Fundo', 'Barba-de-Ferro', 'Pedra-Surda', 'Forja-Velha', 'Picareta', 'Fundo-da-Mina'] }
};
DIALOGO.APAR = [
  'tem uma cicatriz que atravessa a boca', 'tem os dedos manchados de cal', 'usa um casaco de soldado sem as insígnias', 'tem um olho leitoso que não acompanha o outro',
  'cheira a fumaça e a sebo', 'tem as mãos rachadas de frio e de trabalho', 'é magr[o|a] como um cabo de enxada', 'tem o rosto marcado de bexiga',
  'usa um lenço preto amarrado no pulso, sinal de luto', 'tem dentes de menos e sorriso de mais', 'carrega um terço feito de ossos de dedo', 'tem a orelha esquerda cortada pela metade',
  'fala com um assobio por causa de um dente partido', 'tem as unhas roídas até sangrar', 'veste roupas boas demais para o lugar e gastas demais para serem del[e|a]', 'tem os olhos fundos de quem não dorme',
  'tem uma tosse que não passa', 'usa botas de defunto, dois números maiores', 'mantém sempre uma mão perto da faca', 'tem uma tatuagem de corvo na nuca',
  'é gord[o|a] de um jeito que, por aqui, chama atenção', 'tem cabelo grisalho cedo demais', 'mastiga uma raiz amarga o tempo todo', 'tem a pele queimada de sol e de vento',
  'tem a voz rouca de quem grita muito', 'carrega uma boneca de pano no bolso do avental', 'usa um amuleto de dente de lobo', 'tem os braços cobertos de picadas de pulga',
  'tem o nariz quebrado que colou torto', 'anda curvad[o|a], como quem carrega peso mesmo sem carregar nada', 'tem uma risada curta e nervosa', 'mantém o queixo erguido de quem já foi alguém',
  'tem uma mancha de vinho no rosto', 'veste preto da cabeça aos pés', 'tem as sobrancelhas chamuscadas', 'tem marcas de corda no pescoço e não explica',
  'tem um dente de ouro que mostra sempre que pode', 'tem as mãos finas e limpas demais', 'tem um tique no olho direito quando mente, ou quando não mente', 'tem um cachorro magro que não sai do seu pé'
];
DIALOGO.APAR_RACA = {
  elfo: ['tem uma beleza lisa, sem idade, que incomoda', 'cheira a mel e a seiva', 'tem os olhos cor de âmbar líquido', 'tem a pele tão lisa que parece nunca ter sentido frio'],
  halfling: ['tem os pés descalços e enlameados', 'carrega um arpão pequeno a tiracolo', 'tem as bochechas vermelhas e os olhos espertos', 'cheira a peixe defumado e a fumo de cachimbo'],
  gnomo: ['tem os dedos sujos de tinta e de lacre', 'usa lentes grossas presas por um fio', 'carrega etiquetas em branco no bolso do colete', 'fala depressa e corrige a própria gramática'],
  anao: ['tem a barba trançada com fio de ferro', 'tem as mãos do tamanho de pás', 'tem fuligem de forja entranhada na pele'],
  meioorc: ['tem as presas lixadas para parecer mais gente', 'tem cicatrizes de chicote nos ombros largos', 'tem a pele esverdeada coberta de pó vermelho'],
  meioelfo: ['tem as orelhas pontudas escondidas debaixo do cabelo', 'tem um rosto que não decide se é jovem ou velho']
};

/* ---------- falas e reações. %n = primeiro nome do PNJ; %h = herói; [o|a] = gênero do PNJ ---------- */
DIALOGO.T = {
  gestos: {
    amistoso: ['%n abre um sorriso torto.', '%n limpa a mão na roupa antes de cumprimentar.', '%n faz sinal para vocês chegarem mais perto.', '%n ri, mostrando os dentes que restam.', '%n puxa um banco para o lado.', '%n acena com a cabeça, sem desconfiança.', '%n larga o que estava fazendo para receber vocês.', 'Os olhos de %n se iluminam um pouco.'],
    indiferente: ['%n mal levanta os olhos.', '%n continua o que estava fazendo.', '%n mede vocês de cima a baixo.', '%n cruza os braços.', '%n coça o queixo devagar.', '%n dá de ombros.', '%n suspira, como quem já sabe que vai perder tempo.', '%n olha para vocês e depois para a rua.'],
    hostil: ['%n recua um passo e põe a mão perto da faca.', '%n cospe no chão, perto das botas de vocês.', '%n aperta os olhos.', '%n vira o rosto.', '%n fecha a porta pela metade.', '%n segura o que tem nas mãos como se fosse uma arma.', '%n chama alguém lá dentro, baixinho.', '%n não tira os olhos das armas de vocês.']
  },
  sauda: {
    amistoso: ['Ora, ora. Gente nova, e com cara de quem paga. Sentem.', 'Bem-vindos. Não é sempre que aparece alguém que ainda olha nos olhos.', 'Chega mais. Aqui é seco, pelo menos.', 'Se é para conversar, eu converso. Faz dias que ninguém pergunta nada que não seja preço.', 'Olha só. Rostos que eu ainda não enterrei.', 'Podem falar. Hoje estou de boa vontade, e isso é raro.', 'Venham, venham. Notícia de fora vale mais que pão.', 'Melhor vocês do que os coletores. Digam.'],
    indiferente: ['Hum. O que é?', 'Falem logo, que eu tenho o que fazer.', 'Se é para vender, não compro. Se é para perguntar, depende.', 'Não conheço vocês. Isso pode ser bom ou ruim.', 'Forasteiros. Sempre perguntando.', 'Digam o que querem e vamos ver.', 'Já vi gente como vocês passar. Quase nenhuma voltou.', 'Estou ouvindo.'],
    hostil: ['Vão embora antes que eu chame alguém.', 'Não tenho nada para vocês. Nem conversa.', 'Sei o tipo de gente que vocês são.', 'Se encostarem em mim, eu grito.', 'O que foi? Vieram terminar o serviço?', 'Falem de longe. Daí está bom.', 'Gente como vocês só traz cova nova.', 'Não. Seja o que for, não.']
  },
  revisita: {
    amistoso: ['Vocês de novo! Sentem, sentem.', 'Ah, os forasteiros. Ainda vivos, que bom.', 'Voltaram. Eu sabia que voltariam.', 'Olha quem apareceu. Contem o que viram por aí.'],
    indiferente: ['Vocês de novo.', 'Ainda por aqui?', 'Hum. Lembro de vocês.', 'De novo vocês. O que foi agora?'],
    hostil: ['Vocês de novo. Que ótimo.', 'Achei que tinham ido embora. Torci para isso.', 'Ainda não cansaram de mim?', 'Voltaram para terminar o que começaram?']
  },
  espera: {
    amistoso: ['%n espera, com paciência.', '%n serve mais um pouco do que estava bebendo e espera.', '%n se ajeita para ouvir.', '%n ri de alguma coisa que só %n entendeu, e espera a próxima pergunta.'],
    indiferente: ['%n espera, tamborilando os dedos.', '%n olha para vocês, esperando.', '%n boceja.', '%n volta a mexer no que estava fazendo, mas ainda escuta.'],
    hostil: ['%n espera, de braços cruzados.', '%n bufa.', '%n olha para a saída mais do que para vocês.', '%n não diz nada. O silêncio diz o resto.']
  },
  comoVai: {
    amistoso: ['Vou levando. Melhor agora que vocês apareceram.', 'Viv[o|a], o que por aqui já é muito.', 'Dormi duas noites seguidas sem ouvir unha na porta. Estou ótim[o|a].'],
    indiferente: ['Como sempre. Nem melhor, nem pior.', 'Do mesmo jeito que vocês me deixaram.', 'Respirando. Não peçam mais que isso.'],
    hostil: ['Melhor antes de vocês chegarem.', 'Que diferença faz para vocês?', 'Pior a cada vez que vejo vocês.']
  },
  grato: ['Vocês fizeram por mim o que ninguém fez. Não esqueço.', 'Ainda penso no que vocês fizeram. Os mortos que me perdoem, mas vocês valem mais que eles.', 'Se precisarem de alguma coisa, peçam. É o mínimo.', 'Contei para todo mundo o que vocês fizeram. Metade não acreditou.'],
  aperto: ['Ando com a cabeça cheia, para ser honest[o|a].', 'Tem uma coisa me tirando o sono, mas isso não é assunto para forasteiro.', 'Se vocês fossem de confiança, eu pedia uma ajuda. Mas quem é de confiança hoje em dia?'],
  vazio: ['%n para no meio da frase e fica olhando para as próprias mãos, como se procurasse alguma coisa nelas.', 'Por um instante, %n parece não saber onde está. Depois sorri, educad[o|a], e espera.'],
  marca: ['%n vê a marca em %h e puxa a bolsa para perto do corpo.', 'Os olhos de %n param na marca de %h. "Com gente marcada eu não faço negócio."', '"Já sei o que essa marca quer dizer", diz %n, sem tirar os olhos de %h.', '%n esconde as mãos atrás das costas quando %h chega perto.'],
  trevas: ['%n olha para %h e alguma coisa no rosto se apaga.', '"Vocês têm cheiro de cova aberta", murmura %n.', '%n faz um sinal contra o mal, discreto, quando %h passa.'],
  repBoa: ['"Ouvi falar de vocês", diz %n. "Do que fizeram por gente como a gente."', '"Vocês são os que ajudaram aquela gente, não são? Sentem."'],
  repMa: ['"Sei quem vocês são", diz %n. "Todo mundo sabe."', '"Gente como vocês não é bem-vinda aqui", avisa %n.'],
  raiva: ['"Depois do que vocês fizeram aqui?" %n não esconde o nojo.', '"O lugar inteiro está falando de vocês. E não é bem", diz %n.'],
  prov: ['Como se diz por aqui:', 'Minha avó dizia:', 'É como dizem:', 'Já dizia o povo:', 'Vocês conhecem o ditado:'],
  res: {
    persuadir: {
      ok: ['%n solta o ar devagar. "Está bem. Vocês não parecem tão ruins assim."', '%n ri, a contragosto. "Vocês têm lábia. Está certo."', 'Alguma coisa no rosto de %n amolece. "Fazia tempo que ninguém falava comigo desse jeito."', '"Se é assim, a gente se entende", diz %n.'],
      falha: ['%n balança a cabeça. "Palavra bonita não enche barriga."', '"Já ouvi essa conversa de gente mais esperta", diz %n.', '%n escuta tudo e não muda nada no rosto.', '"Hum. Não." É tudo o que %n diz.']
    },
    enganar: {
      ok: ['%n acredita. Vocês veem a mentira assentar devagar, como pó.', '"Ah, então vocês conhecem aquela gente... Por que não disseram antes?", diz %n.', '%n arregala os olhos e engole a história inteira.'],
      falha: ['%n ri na cara de vocês. "Mentira tem perna curta, e a de vocês nem pé tem."', '"Vocês acham que eu nasci ontem?" %n fica vermelh[o|a] de raiva.', '%n percebe a mentira no meio da frase e não deixa terminar.']
    },
    intimidar: {
      ok: ['%n empalidece e fala depressa, sem olhar nos olhos de ninguém.', '%n engole em seco. "Está bem, está bem. Não precisa disso."', 'A mão de %n treme. Não há mais discussão.'],
      falha: ['%n não pisca. "Ameaça é coisa que eu ouço todo dia. Mais uma não me assusta."', '%n ri baixo. "Tentem de novo, e vejam o que acontece."', '"Socorro!", grita %n, alto o bastante para a rua inteira ouvir.']
    },
    ler: {
      falha: ['%n é uma parede. Vocês não leem nada.', 'Ou %n é muito honest[o|a], ou mente muito bem. Não dá para saber.', 'Vocês tentam ler %n e só leem cansaço.'],
      humor: {
        hostil: ['Por trás da raiva, %n tem medo de vocês. Muito.', '%n odeia vocês de verdade, e está esperando um motivo.'],
        indiferente: ['%n só quer que vocês acabem logo e vão embora.', '%n está medindo o quanto vocês valem, em moeda e em perigo.'],
        amistoso: ['%n gosta de vocês, e isso não é fingido.', '%n está aliviad[o|a] de falar com alguém. Faz tempo que ninguém escuta.']
      }
    },
    venda: ['Digam que vieram da minha parte. Faço um preço melhor esta semana.', 'Para vocês, faço desconto. Mas não espalhem.'],
    vendaMarca: ['Faço um preço melhor. Pouco. Esse aí com a marca fica longe do balcão.'],
    vendaEng: ['Se vocês conhecem quem conhecem, faço desconto. Não quero encrenca com essa gente.'],
    vaiEmbora: ['%n vai embora sem olhar para trás, e quem estava por perto se afasta também.', '%n some por uma porta lateral. Hoje não volta.']
  },
  suborno: {
    aceita: ['%n olha para a moeda, depois para os lados, e ela some na mão del[e|a].', '"Agora sim a gente conversa", diz %n, guardando o dinheiro.', 'A moeda desaparece rápido. A língua de %n solta na mesma velocidade.'],
    recusa: ['%n empurra a mão de vocês. "Guardem isso. Eu não sou desses."', '"Acham que me compram com isso?" %n fica ofendid[o|a] e devolve tudo.'],
    ofensa: ['"Suborno é crime em %lugar", diz %n, guarda o dinheiro como prova e assobia para a rua.', '%n pega a moeda, morde, guarda e grita: "Tentativa de suborno!"']
  },
  rumorAbre: ['Ouvi uma coisa.', 'Escutem essa.', 'Não espalhem.', 'Me contaram ontem.', 'Tem uma história correndo por aí.', 'Vou contar o que ouvi, e vocês façam o que quiserem.'],
  hojeNao: ['Já contei o que sabia hoje. Voltem amanhã, que a língua descansa.', 'Hoje não sei de mais nada. Ou sei, mas não conto de graça.'],
  trabalho: {
    quadro: ['Trabalho tem no quadro de avisos. Os avisos trocam a cada dez dias.', 'Leiam o quadro. Tem sempre alguém pagando para outro morrer no lugar dele.'],
    longe: ['Quadro de avisos aqui não tem. O mais perto é em %dest, a %dias de estrada.', 'Para trabalho, vão a %dest. Fica a %dias daqui, se a estrada deixar.'],
    nada: ['Trabalho? Aqui o único trabalho é cavar cova, e esse tem gente demais fazendo.', 'Não sei de trabalho nenhum. Sei de muita gente precisando, que não é a mesma coisa.'],
    acao: ['E tem coisa acontecendo bem aqui, se vocês gostam de encrenca: %acao.', 'Se querem confusão de verdade, perguntem por isto: %acao.'],
    favor: ['Se quiserem ajudar de graça, eu mesm[o|a] tenho um problema.', 'Agora, se for para ajudar alguém sem cobrar... eu conheço alguém. Eu.'],
    papel: {
      mercenario: ['Contrato bom é na Planície. Paga por dia, e o dia às vezes é curto.'],
      guarda: ['O Império paga por cabeça de salteador. A cabeça tem que vir junto.', 'Se querem ser úteis, limpem a estrada. Eu não posso sair do posto.'],
      coveiro: ['Se quiserem pegar numa pá, eu pago em cal e em sopa.'],
      contrabandista: ['Trabalho eu tenho, mas não é do tipo que vai para o quadro.'],
      taverneiro: ['Os fregueses falam de serviço o tempo todo. Metade é mentira, a outra metade é pior.']
    }
  },
  costumesIntro: ['Costumes? O que querem saber?', 'Forasteiro sempre quer saber como a gente vive. Perguntem.', 'Aqui as coisas são do jeito que são. O que querem saber?', 'Vou contar, mas não riam. O último que riu está enterrado ali.'],
  faccoesIntro: ['Quem manda? Depende de quem pergunta, e de quem está ouvindo.', 'Falar dos grandes é perigoso. Mas falem baixo e eu respondo.', 'Os impérios? Escolham um, que eu reclamo dele.'],
  contradiz: ['Do outro lado, alguém resmunga outra versão:', 'Um velho que ouvia discorda:', 'Alguém por perto ri e corrige:'],
  lugarVazio: ['Aqui? Aqui é só isto mesmo. Lama, gente e espera.', 'Não tem muito o que contar daqui. É o tipo de lugar que a gente só percebe quando vai embora.'],
  lugarPapel: {
    mendigo: ['Daqui eu conheço cada degrau, cada porta que dá comida e cada porta que dá pancada.'],
    viuva: ['Aqui todo mundo tem um morto em casa. Alguns mais quietos que outros.'],
    coveiro: ['Daqui eu conheço quem está embaixo melhor do que quem está em cima.'],
    crianca: ['Eu sei onde fica tudo. O esconderijo bom, o cachorro bravo, a velha que dá pão.'],
    contrabandista: ['Lugar bom para negócio. Os guardas dormem cedo e acordam com fome.']
  },
  fome: ['Eu? Faz dias que só como o que sobra dos outros.', 'Comida mesmo, de sentar e comer, eu nem lembro mais.'],
  mortosFecho: ['E se levantar mesmo assim, a gente prega de novo. Mais fundo.', 'O importante é a reza vir antes da cal. Se for ao contrário, já viu.', 'Eu já enterrei gente três vezes. Na terceira, fica.'],
  semFesta: ['Festa? Aqui? A última foi quando o coletor caiu do cavalo.', 'Faz tempo que ninguém aqui tem vontade de festa.'],
  lendaAbre: ['Minha avó contava esta.', 'Tem uma história que todo mundo daqui sabe.', 'Vou contar como me contaram.'],
  senhor: {
    leal: ['E quem fala mal de quem manda não fala por muito tempo. Eu não falo.'],
    amistoso: ['Entre nós: manda, mas não governa. Quem governa aqui é a fome.', 'Podia ser pior. Já foi.'],
    indiferente: ['Para mim tanto faz quem manda. Os impostos chegam do mesmo jeito.', 'Manda. A gente obedece. É assim que funciona.'],
    hostil: ['E por que eu contaria isso a vocês? Para venderem a informação?', 'Perguntem a ele, se tiverem coragem.'],
    imperio: {
      ferro: ['Aqui manda o Ferro. Tem um capitão no posto, um escrivão no balcão e uma forca na praça. Os três mandam juntos.'],
      vida: ['Aqui mandam os elfos, mesmo quando não aparecem. Os sacerdotes da Seiva vêm na colheita e vão embora com os nossos anos.'],
      memoria: ['Aqui manda o Sem Rosto, pelos escribas dele. Eles anotam tudo, até o que a gente esquece.'],
      veu: ['Aqui manda a Afogada. Ninguém vê, ninguém ouve, mas na lua nova todo mundo obedece.']
    },
    ninguem: ['Aqui? Manda quem tem a lâmina mais comprida e os amigos mais feios.', 'Ninguém manda aqui, e é por isso que tudo é desse jeito.']
  },
  conflitoFecho: {
    _: ['Eu? Eu fico do lado de quem me deixa em paz.', 'Um dia isso acaba em sangue. Sempre acaba.'],
    amargo: ['E no fim quem paga somos nós, como sempre.'],
    medroso: ['Não me perguntem de que lado eu estou. Eu não estou de lado nenhum.'],
    debochado: ['É a melhor diversão da comarca. Melhor que execução.'],
    devoto: ['Rezo para que os dois lados cansem antes de se matarem.']
  },
  fama: {
    boa: ['O povo fala bem de vocês. Dizem que ajudam quem não pode pagar.', 'Vocês têm nome bom por aí. Cuidem dele, que nome se perde rápido.'],
    ma: ['Falam de vocês, sim. Falam baixo, e olhando para trás.', 'Nome de vocês por aqui é xingamento.'],
    feitos: ['Dizem que vocês resolvem coisas. Ninguém sabe se para o bem ou para o mal.', 'Já ouvi umas três histórias sobre vocês. Cada uma diferente.'],
    nada: ['Ninguém fala de vocês. Ainda.', 'De vocês? Nada. Vocês são só mais gente de passagem.'],
    trevas: ['E tem gente que diz que um de vocês já não é bem gente.'],
    marca: ['E todo mundo já viu a marca no seu companheiro. Ninguém esquece uma marca dessas.']
  },
  seg: {
    abre: ['%n engole em seco. Por um momento parece que vai negar. Depois fala baixo.', '%n olha em volta. Ninguém perto. "Como vocês sabem?"', 'Quando vocês tocam no assunto, %n empalidece.'],
    chantagemOk: ['%n entrega o que tem, de mãos trêmulas, e nunca mais vai olhar para vocês do mesmo jeito.', '"Está bem. Está bem. Levem isso e me deixem em paz", diz %n.'],
    chantagemFalha: ['%n ri, um riso feio. "Contem para quem quiserem. Ninguém acredita em forasteiro."', '"Vocês não têm prova nenhuma." %n vira as costas e vai embora.'],
    silencio: ['%n respira como quem tira um peso das costas. "Obrigad[o|a]. De verdade."', '"Então ficamos assim." %n aperta a mão de vocês com força demais.'],
    denuncia: ['A guarda chega e leva %n sem pressa. Ninguém na rua olha nos olhos de vocês.', 'Vocês apontam. A guarda faz o resto. %n não grita; só olha para vocês enquanto é levad[o|a].'],
    espalhar: ['Em menos de uma hora, a vizinhança inteira sabe. %n some pela porta dos fundos.', 'Vocês contam. O resto, o povo faz sozinho.'],
    pazOk: ['O morto do porão fica quieto, enfim. %n chora sobre as correntes vazias e depois agradece.', 'Acabou. %n fecha a porta do porão e encosta a testa nela por muito tempo.'],
    pazFuga: ['Vocês sobem a escada de costas, deixando o morto e as correntes para trás. %n não diz nada.']
  },
  guarda: {
    chegam: ['Um apito corta o ar. Botas na lama.', 'Alguém grita "guarda!", e a guarda vem.', 'Os homens da lei aparecem rápido demais para ser coincidência.'],
    capangas: ['Gente grande aparece do nada, com porretes e pouca paciência.', 'Os capangas do lugar chegam sem pressa, estalando os dedos.'],
    multa: ['O guarda conta as moedas duas vezes e guarda no bolso errado. "Circulando."', '"Pago, está pago", diz o guarda. "Mas eu vou lembrar da cara de vocês."'],
    liberado: ['O guarda olha de um para o outro, cansado demais para discutir. "Sumam da minha frente."', '"Está bem. Dessa vez passa." O guarda cospe de lado e vai embora.'],
    luta: ['Não cola. As armas saem das bainhas.', '"Chega de conversa." Eles avançam.'],
    escapou: ['Vocês correm por becos, saltam cercas e só param quando o apito some.', 'Uma esquina, outra, um telhado. A guarda fica para trás, xingando.'],
    venceu: ['Os guardas ficam caídos na rua. As janelas se fecham uma a uma.', 'Acabou. O silêncio que vem depois é pior que o barulho. Todo mundo viu.'],
    revista: ['Moedas, um apito, um pedaço de pão duro. A guarda daqui ganha mal.', 'Bolsos de guarda: pouca coisa, e um cheiro de cerveja.'],
    fugiu: ['Vocês fogem com a guarda nos calcanhares. Vão falar de vocês aqui por um tempo.', 'A fuga é feia, mas funciona.'],
    preso: ['Vocês acordam numa cela que fede a mijo velho. O carcereiro cobra a multa em dobro para abrir a porta.', 'Uma noite na cela, as costas doendo, os bolsos mais leves. A lei daqui cobra caro.']
  },
  tchau: ['Vão com os mortos quietos.', 'Que a estrada não morda vocês.', 'Até, se houver até.', 'Cuidem de quem vocês amam. E contem para mim depois.'],
  tchauHostil: ['E não voltem.', 'Já vão tarde.', 'Que a névoa leve vocês.', 'Vou contar os dias até esquecer a cara de vocês.'],
  tchauGesto: {
    amistoso: ['%n acena até vocês dobrarem a esquina.', '%n segura a mão de vocês um pouco mais do que o necessário.'],
    indiferente: ['%n volta ao que estava fazendo antes de vocês terminarem de virar as costas.', '%n faz um aceno curto.'],
    hostil: ['%n bate a porta, ou o que serve de porta.', '%n espera vocês se afastarem para cuspir no chão.']
  },
  favorFeito: ['%n não sabe o que dizer, e por isso não diz nada. Mas os olhos dizem.', '"Eu não esqueço isso", diz %n. "Nunca."'],
  favorMeio: ['Fica feito, mais ou menos. %n agradece do mesmo jeito.'],
  favorNada: ['Não dá certo. %n agradece a tentativa, mas o rosto cai.', 'Nada. %n dá de ombros. "Pelo menos vocês tentaram. Ninguém tenta."'],
  favorRecusa: ['%n assente devagar. "Eu entendo. Ninguém tem tempo para os problemas dos outros."'],
  favorPromessa: ['"Promessa de forasteiro", diz %n. "Mas vou acreditar, porque não tenho outra."'],
  recadoAceito: ['%n aperta a mão de vocês. "Digam que eu ainda estou viv[o|a]. Só isso. Já basta."', '"O recado é para %alvo", repete %n duas vezes, para vocês não esquecerem.'],
  recadoEntregue: ['%alvo escuta o recado de %de em silêncio. Depois chora, e insiste em pagar pela viagem.', '"Então %de não esqueceu de mim." %alvo ri e chora ao mesmo tempo, e enfia umas moedas na mão de vocês.', '%alvo lê o rosto de vocês antes de ouvir o recado de %de. Quando ouve, fecha os olhos e agradece.'],
  livre: {
    agredir: { ok: ['%n cai no chão, com a mão no rosto. Ninguém em volta se mexe para ajudar.', '%n vai ao chão sem um som. Quando levanta, os olhos são outros.'], falha: ['%n desvia, grita e pega o que estiver mais perto para se defender.', 'O golpe sai torto. %n grita por socorro.'] },
    roubar: { ok: ['%n não percebe nada. As moedas mudam de dono no meio da conversa.', 'Um esbarrão, um pedido de desculpas, e a bolsa de %n fica mais leve.'], falha: ['%n agarra o pulso de quem tentou. "Ladrão! Ladrão!"', '%n sente a mão no bolso e grita antes que ela saia.'] },
    bisbilhotar: { ok: ['Enquanto %n fala, vocês reparam no que não deviam ver.', 'Um papel, um gesto, uma porta mal fechada: vocês ficam sabendo de mais do que %n queria.'], falha: ['%n percebe o olhar curioso e fecha a cara. "Perdeu alguma coisa?"', '"O que vocês estão procurando?", pergunta %n, desconfiad[o|a].'] },
    cuidar: { ok: ['%n se deixa cuidar, sem jeito, e no fim agradece com a voz embargada.', 'Por um momento, %n esquece de desconfiar.'], falha: ['%n agradece a intenção, mas nada muda.', 'Não ajuda muito. %n sorri assim mesmo, por educação.'] },
    social: { ok: ['%n acaba rindo, contra a própria vontade.', 'Funciona. %n fica mais à vontade com vocês.'], falha: ['%n não acha graça nenhuma.', '%n olha para vocês como quem olha para um bêbado.'] },
    exibir: { ok: ['%n fica impressionad[o|a], e não esconde.', '"Isso eu nunca tinha visto", admite %n.'], falha: ['%n ri. De vocês, não com vocês.', '%n balança a cabeça, sem impressão nenhuma.'] }
  }
};

/* ---------- cultura de reserva (vale quando CULTURAS[reg] não existe ou não tem o campo) ---------- */
DIALOGO.CULT_BASE = {
  brumafunda: {
    povo: 'a gente do pântano', forasteiros: 'Desconfiam de quem chega, mas dividem a cal com quem ajuda a pregar.',
    nomes: { m: ['Anselmo', 'Bastião', 'Custódio', 'Damião', 'Lucêncio', 'Norberto', 'Romão', 'Tobias'], f: ['Benedita', 'Deolinda', 'Filomena', 'Genoveva', 'Narcisa', 'Perpétua', 'Quitéria', 'Zulmira'], s: ['da Vala', 'Pá-Torta', 'do Vau', 'Prego-Fundo', 'Lápide', 'Cova-Rasa', 'Junco', 'Lodo'] },
    aparencia: ['tem lama seca até os joelhos', 'traz pregos no cinto, por hábito', 'tem as unhas pretas de terra de cova'],
    saudacoes: ['Boa névoa.', 'Que os seus mortos fiquem de bruços.', 'Pregou os seus hoje?'],
    despedidas: ['Vão com prego no bolso.', 'Que a terra só segure vocês quando for a hora.', 'No brejo, não olhem para trás.'],
    expressoes: ['Credo em cruz e prego.', 'Mais teimoso que defunto de Brumafunda.', 'Isso é névoa de três dias.'],
    juramentos: ['Pelos pregos do meu avô!', 'Que a lama me engula!'],
    proverbios: ['Defunto bem pregado não pede janta.', 'Na névoa, quem anda sozinho para de andar.'],
    valores: ['Enterrar direito é a primeira obrigação de quem fica.', 'Vizinho que ajuda a pregar é parente.'],
    tabus: ['não se diz o nome de um morto recente depois do anoitecer, que ele pode achar que foi chamado.', 'ninguém dorme virado para a porta.'],
    comidas: [{ n: 'enguia defumada', desc: 'Pescada no vau, defumada na chaminé, comida com pão de raiz.' }, { n: 'sopa de rã', desc: 'Rã, nabo e muita pimenta. A pimenta é para não sentir o resto.' }],
    bebidas: [{ n: 'aguardente de junco', desc: 'Arde na garganta e tira o frio da névoa.' }],
    fe: { n: 'a Morte Una, rezada baixinho', desc: 'Os impérios chamam de heresia. Aqui, quem tem morto em casa reza para a Morte Una, para que ela venha inteira e leve de vez.', ritos: ['uma vela de sebo na janela, para o morto achar o caminho de ida.', 'três pregos e uma reza, sempre nessa ordem.'] },
    mortos: 'De bruços, prego nos tornozelos, cal por cima e uma pedra no peito. Depois, três noites de vigia na porta do cemitério.',
    leis: ['Morto que levanta vai para o poste da praça até o padre chegar.', 'Quem deixa um morto sem prego paga a cal da vila inteira por um ano.'],
    castigo: { furto: 'Uma noite acorrentado no poste dos mortos, junto com eles.', pena: 'o poste da praça, sem ninguém para soltar', multa: 3 },
    festas: [{ n: 'a Noite dos Pregos', dia: 300, dur: 1, desc: 'Na última noite do outono, a vila inteira revê os pregos das covas.', costume: 'Cada família leva um prego novo para cada morto da casa.', perigo: 'os mortos mal pregados escolhem essa noite para levantar.' }],
    estalagem: ['A cama é seca, a porta tem tranca por dentro e por fora. Aqui isso é luxo.'],
    estrada: ['A estrada some na névoa e volta onde quer. Andem pelas pedras-túmulo, que elas não afundam.'],
    lendas: ['Dizem que no fundo do vau tem uma lápide sem nome, e que quem lê o nome nela morre na mesma semana. Por isso ela não tem nome: todo mundo que leu morreu.']
  },
  vale_putrido: {
    povo: 'a gente do vale', forasteiros: 'Com medo. Todo forasteiro pode trazer a febre, ou vir buscar quem a tem.',
    nomes: { m: ['Ambrósio', 'Cirilo', 'Eleutério', 'Fabrício', 'Lázaro', 'Prudêncio', 'Silvério', 'Tadeu'], f: ['Agripina', 'Clotilde', 'Eufêmia', 'Gertrudes', 'Luzia', 'Matilde', 'Socorro', 'Brígida'], s: ['Cal', 'da Ponte Negra', 'Mão-de-Cal', 'Bico', 'Mosca', 'Vala-Comum', 'Unguento', 'Vinagre'] },
    aparencia: ['usa um pano com vinagre amarrado no rosto', 'tem manchas escuras nos braços que tenta esconder', 'cheira a cal e a fumaça de corpos'],
    saudacoes: ['Sem febre?', 'Que a cal seja leve.', 'Fiquem a dois passos, por favor.'],
    despedidas: ['Lavem as mãos com vinagre.', 'Que a febre passe longe de vocês.', 'Não bebam a água verde.'],
    expressoes: ['Credo, que isso é coisa de febre.', 'Mais podre que fruta do vale.', 'Isso não sai nem com cal.'],
    juramentos: ['Pela cal das Fossas!', 'Que a febre me leve se eu minto!'],
    proverbios: ['Quem espirra no vale, conta os dias.', 'A febre não tem pressa. Quem tem pressa é o coveiro.'],
    valores: ['Aqui quem cuida de doente é santo, mesmo que cobre.', 'Contar a febre de alguém é dever. Esconder é crime.'],
    tabus: ['ninguém toca em doente sem pano na mão.', 'não se enterra ninguém sem cal, nem mendigo.'],
    comidas: [{ n: 'caldo de osso fervido três vezes', desc: 'A terceira fervura é para matar o que a segunda não matou.' }, { n: 'pão de cevada amarga', desc: 'Duro, escuro e seguro. Ninguém pega febre de pão duro.' }],
    bebidas: [{ n: 'vinagre de mel', desc: 'Bebe-se de manhã, em jejum, para espantar a febre. Ninguém sabe se funciona.' }],
    fe: { n: 'as rezas da quarentena', desc: 'Aqui se reza para não adoecer e para morrer depressa, se adoecer. As irmãs do templo dizem que as duas coisas são a mesma prece.', ritos: ['passar cal na porta de quem morreu.', 'rezar com a boca coberta.'] },
    mortos: 'Cal, muita cal, e depois a fogueira, se der tempo. Se não der, a vala comum, e mais cal por cima.',
    leis: ['Ninguém sai do Lazareto sem atestado de saúde.', 'Quem esconde doente vai para a quarentena junto com ele.'],
    castigo: { furto: 'Quarenta dias de quarentena, junto com os febris.', pena: 'as Fossas, ainda vivo', multa: 4 },
    festas: [{ n: 'o Dia da Cal', dia: 120, dur: 1, desc: 'Uma vez por ano, a cidade inteira é caiada: portas, muros, ruas.', costume: 'Quem não tem cal pinta a porta com cinza, e reza para que baste.', perigo: 'os soldados aproveitam para recolher quem tosse.' }],
    estalagem: ['Os lençóis são fervidos todo dia. Cheiram a cal, mas ninguém acorda com febre. Quase ninguém.'],
    estrada: ['A estrada do vale tem estacas dos dois lados. Do lado de dentro, a gente. Do lado de fora, o resto do mundo.'],
    lendas: ['Contam que a febre-negra começou com um médico que queria curar a morte, e que ele ainda anda pelo vale de máscara de bico, procurando o remédio.']
  },
  terra_magra: {
    povo: 'a gente da terra magra', forasteiros: 'Olham primeiro para as mãos de quem chega, para ver se trouxe comida ou se vem levar.',
    nomes: { m: ['Bento', 'Celestino', 'Dorvalino', 'Firmino', 'Jovino', 'Libório', 'Severino', 'Zeferino'], f: ['Cândida', 'Doroteia', 'Ercília', 'Jacinta', 'Leocádia', 'Rosalva', 'Tereza', 'Vitalina'], s: ['Espiga', 'Palha', 'Magro', 'Moenda', 'Joio', 'Restolho', 'Fome-Velha', 'Panela'] },
    aparencia: ['tem a barriga funda e os olhos grandes de fome', 'tem palha presa no cabelo', 'tem as costelas aparecendo pela camisa rasgada'],
    saudacoes: ['Já comeu hoje?', 'Que a panela encha.', 'Boa colheita, se houver.'],
    despedidas: ['Que não falte sal.', 'Cuidado com a panela da praça.', 'Vão com a barriga cheia, se puderem.'],
    expressoes: ['Magro como espantalho em março.', 'Isso não enche nem a mão.', 'Fome de três invernos.'],
    juramentos: ['Pela panela vazia!', 'Que o coletor me leve!'],
    proverbios: ['Quem pergunta o que tem na panela não come.', 'Trigo cinzento, coletor contente.'],
    valores: ['Dividir o pão é a maior gentileza que existe aqui.', 'Ninguém desperdiça nada. Nada mesmo.'],
    tabus: ['não se pergunta o que vai na panela da praça.', 'ninguém fala o nome dos vizinhos que sumiram no inverno.'],
    comidas: [{ n: 'ensopado da panela comunitária', desc: 'Sempre no fogo. Ninguém pergunta o que tem dentro, e todo mundo come.' }, { n: 'mingau de joio', desc: 'Faz a cabeça girar um pouco. Melhor do que a fome.' }],
    bebidas: [{ n: 'cerveja rala de cevada', desc: 'Mais água do que cevada, mas é o que tem.' }],
    fe: { n: 'os santos do celeiro', desc: 'Rezamos para que o coletor esqueça a nossa aldeia. Nunca esquece, mas a gente reza assim mesmo.', ritos: ['deixar um grão de trigo na janela, para os mortos não passarem fome.', 'benzer a panela antes de comer.'] },
    mortos: 'Enterra-se longe da aldeia, bem longe. E ninguém pergunta por que a cova às vezes já está vazia no dia seguinte.',
    leis: ['O grão é do Império. A palha é nossa.', 'Quem esconde grão do coletor perde a mão que escondeu.'],
    castigo: { furto: 'A mão que roubou fica no Celeiro do Rei, pregada na porta.', pena: 'os porões do Celeiro', multa: 3 },
    festas: [{ n: 'a Panela Cheia', dia: 200, dur: 2, desc: 'Depois que o coletor passa, a aldeia junta o que sobrou e faz uma panela só, para todos.', costume: 'Cada família põe alguma coisa na panela, e ninguém pergunta o quê.', perigo: 'tem gente que some na véspera, e ninguém comenta.', precos: 10 }],
    estalagem: ['Cama tem. Comida, só se vocês trouxerem.'],
    estrada: ['A estrada é reta e seca. Dá para ver o coletor vindo a meio dia de distância, e não adianta nada.'],
    lendas: ['Contam de uma mesa no meio do campo onde nunca falta comida. Quem senta, come para sempre. É isso que assusta.']
  },
  cinzal: {
    povo: 'os catadores do Cinzal', forasteiros: 'Querem saber logo se vocês vieram catar ouro. Se vieram, viram concorrência.',
    nomes: { m: ['Abílio', 'Cândido', 'Eugênio', 'Feliciano', 'Jônatas', 'Nélio', 'Teobaldo', 'Urbano'], f: ['Amara', 'Brígida', 'Célia', 'Domitila', 'Elvira', 'Ivone', 'Rúbia', 'Zélia'], s: ['Fuligem', 'Mão-de-Vidro', 'Pele-de-Brasa', 'Cinza', 'Tição', 'Escória', 'Borralho', 'Carvão'] },
    aparencia: ['tem queimaduras velhas brilhando no pescoço', 'tem cinza nos cílios', 'tem as palmas das mãos lisas de tanto queimar'],
    saudacoes: ['Fogo baixo.', 'Ainda não ardeu?', 'Que o vento sopre do lado certo.'],
    despedidas: ['Que o vento não vire.', 'Não abracem ninguém lá dentro.', 'Saiam antes do vento.'],
    expressoes: ['Mais quente que rua de Qal-Vitra.', 'Isso arde até no osso.', 'Ouro derretido não volta para a forma.'],
    juramentos: ['Pela cinza dos queimados!', 'Que eu arda se eu minto!'],
    proverbios: ['Quem cata ouro na brasa, cata com a mão que pode perder.', 'Na cidade queimada, quem para de andar vira estátua.'],
    valores: ['Aqui cada um cata para si, mas ninguém deixa um companheiro queimando sozinho.', 'Dívida de catador se paga em ouro derretido.'],
    tabus: ['ninguém toca nos queimados que ainda andam.', 'não se diz o nome de Qal-Vitra depois que o sol se põe.'],
    comidas: [{ n: 'rato assado na brasa da rua', desc: 'A cidade cozinha sozinha. É só deixar a carne na pedra.' }, { n: 'pão de cinza', desc: 'Massa assada enterrada na cinza quente. Fica preto por fora e cinza por dentro.' }],
    bebidas: [{ n: 'água de cisterna fervida', desc: 'Tem gosto de fumaça. Tudo aqui tem.' }],
    fe: { n: 'as preces contra o fogo', desc: 'Rezamos para o fogo não nos querer. Ele quer todo mundo, mais cedo ou mais tarde.', ritos: ['jogar um punhado de cinza por cima do ombro antes de entrar na cidade.', 'não acender fogueira à noite, em respeito aos que queimam.'] },
    mortos: 'Os nossos, a gente leva para longe do fogo e enterra fundo, em terra fria. Os da cidade não têm como enterrar: não param de queimar.',
    leis: ['Quem acha, fica. Quem rouba o achado de outro, volta para dentro da cidade sem roupa.', 'Queimado demais vai embora do Posto antes que levante.'],
    castigo: { furto: 'Uma noite dentro da cidade queimada, sem água.', pena: 'ser mandado para dentro das ruas em brasa', multa: 4 },
    festas: [{ n: 'a Noite das Brasas', dia: 180, dur: 1, desc: 'No aniversário do incêndio, ninguém entra na cidade, e todos olham o clarão em silêncio.', costume: 'Quem perdeu alguém para o fogo derrete uma moeda e joga na areia.', perigo: 'nessa noite os queimados saem da cidade e andam até o Posto.' }],
    estalagem: ['A telha é quente, a cama é dura e a porta fecha. Aqui ninguém pede mais que isso.'],
    estrada: ['A estrada é de vidro preto e estala debaixo da bota. Se estalar demais, corram.'],
    lendas: ['Contam que no palácio da cidade queimada um rei de cinza ainda dá audiências, e que quem se ajoelha diante dele sai com ouro e sem sombra.']
  },
  sahrim: {
    povo: 'o povo dos espelhos', forasteiros: 'Educados e frios. Ninguém aqui mostra o que sente na frente de quem não conhece.',
    nomes: { m: ['Ammar', 'Basir', 'Darab', 'Harun', 'Idris', 'Kalim', 'Nuri', 'Tariq'], f: ['Farida', 'Ilham', 'Leilah', 'Nadira', 'Sefa', 'Yasmin', 'Zahra', 'Zeyna'], s: ['Filho-do-Vidro', 'Areia-Fina', 'Duna-Alta', 'Prata-Polida', 'Espelho-Turvo', 'do Oásis', 'Sal-do-Deserto', 'Olho-de-Areia'] },
    aparencia: ['tem um véu de seda contra a areia', 'olha para o próprio reflexo em toda superfície que passa', 'tem a pele bronzeada e os olhos pintados de preto'],
    saudacoes: ['Que a sua lembrança fique com você.', 'Paz e sombra.', 'Que os espelhos sejam gentis.'],
    despedidas: ['Guardem o que lembram.', 'Que a areia não apague o caminho.', 'Não chorem em público.'],
    expressoes: ['Isso vale um ano de lembrança.', 'Mais vazio que oásis em tempo de tributo.', 'O espelho não mente, mas exagera.'],
    juramentos: ['Pelos frascos do Arquivo!', 'Que eu esqueça minha mãe se eu minto!'],
    proverbios: ['Quem chora em público paga duas vezes.', 'Lembrança dada não volta, nem pedindo.'],
    valores: ['Aqui a compostura vale mais que o ouro.', 'Pagar o tributo em dia é a maior honra de uma família.'],
    tabus: ['é proibido chorar em público.', 'não se pergunta a ninguém do que ele esqueceu.'],
    comidas: [{ n: 'tâmaras com mel de areia', desc: 'Doce de enjoar. Aqui doce é sinal de respeito.' }, { n: 'cordeiro no sal', desc: 'Assado enterrado no sal do deserto. Sai seco, salgado e perfeito.' }],
    bebidas: [{ n: 'chá de vidro', desc: 'Servido em copos tão finos que parecem não estar ali.' }],
    fe: { n: 'a reverência aos espelhos', desc: 'Aqui se reza diante do espelho. O que ele mostra é o que você entregou, e o que você entregou é o que você foi.', ritos: ['cobrir os espelhos da casa quando alguém morre.', 'olhar o próprio reflexo ao acordar, para saber que ainda está lá.'] },
    mortos: 'Os mortos são enterrados com um espelho virado para baixo, para não verem o que perderam. O tributo que eles deviam, a família paga.',
    leis: ['O tributo de lembranças se paga a cada década, sem atraso.', 'Chorar em público custa uma semana de lembranças.'],
    castigo: { furto: 'Pagar o valor do roubo em lembranças, no Arquivo.', pena: 'ser esvaziado por inteiro', multa: 6 },
    festas: [{ n: 'o Dia do Tributo', dia: 240, dur: 3, desc: 'As famílias levam ao Arquivo o que devem, em fila, vestidas de branco.', costume: 'Na véspera, cada um conta aos filhos a lembrança que vai entregar, para que ela não se perca de todo.', perigo: 'nesses dias o Oásis enche de gente nova, que não lembra do caminho de volta.' }],
    estalagem: ['Os quartos têm espelhos cobertos com pano. Se quiserem dormir, não tirem o pano.'],
    estrada: ['A estrada some debaixo da areia toda noite. Sigam as estacas de vidro, e não sigam o próprio reflexo.'],
    lendas: ['Contam que nas Dunas de Vidro há um espelho que mostra o rosto que você teria se nunca tivesse pago o tributo. Ninguém que o viu quis voltar para casa.']
  },
  durnhal: {
    povo: 'os juramentados de Durnhal', forasteiros: 'Desconfiados e corretos. Pedem o nome, anotam, e anotam de novo para conferir.',
    nomes: { m: ['Bertold', 'Edrik', 'Gerolt', 'Hadric', 'Kaspar', 'Lothar', 'Reinholt', 'Volkmar'], f: ['Adelheid', 'Gerda', 'Gisla', 'Hedwig', 'Hilde', 'Ilse', 'Margit', 'Ursel'], s: ['Ferrolho', 'Bigorna', 'Malho', 'Tenaz', 'Correia', 'Grilhão', 'Brasa-Fria', 'Cravo'] },
    aparencia: ['tem a marca do Juramento aparecendo na gola', 'anda reto como quem tem medo de ser visto torto', 'tem as costas cheias de cicatrizes de vara'],
    saudacoes: ['Sob o Juramento.', 'Nome e destino, por favor.', 'Que a lei os guarde.'],
    despedidas: ['Cumpram o que prometeram.', 'Sob o Juramento, sempre.', 'Andem na linha, que a forca é alta.'],
    expressoes: ['Palavra de ferro.', 'Isso não está no Livro.', 'Mais reto que forca de Ferrumgard.'],
    juramentos: ['Pela marca no meu peito!', 'Que a brasa me queime!'],
    proverbios: ['Quem promete em Durnhal paga com o peito.', 'Vizinho calado é vizinho com coisa a esconder.'],
    valores: ['A palavra dada é a coisa mais pesada que existe.', 'Delatar é dever, e quem não delata é cúmplice.'],
    tabus: ['ninguém cobre a marca do Juramento dentro de casa.', 'não se promete nada em vão. Nada.'],
    comidas: [{ n: 'linguiça de ração', desc: 'A mesma que se dá aos soldados. Salgada, dura e garantida pelo Império.' }, { n: 'pão de centeio com banha', desc: 'O café da manhã de quem vai para a mina.' }],
    bebidas: [{ n: 'quentão de forja', desc: 'Vinho barato, mel e pimenta, aquecido no fogo das forjas. Nas execuções, é de graça.' }],
    fe: { n: 'o culto do Juramento', desc: 'Aqui a reza é a promessa. Jura-se diante da forja, e a forja lembra.', ritos: ['tocar a marca no peito antes de qualquer promessa.', 'acender uma brasa na janela no dia em que se recebeu a marca.'] },
    mortos: 'Os mortos são enterrados com o peito para cima, para a marca ficar à vista. Os condenados vão para as minas, vivos ou não.',
    leis: ['Quem quebra a palavra vai para a forca.', 'Toda sexta tem execução, e todo cidadão de bem assiste.'],
    castigo: { furto: 'A forca, se o roubo for do Império. As minas, se for de um cidadão.', pena: 'a forca da avenida, com placa e nome', multa: 5 },
    festas: [{ n: 'o Dia da Marca', dia: 90, dur: 1, desc: 'Os jovens que fazem dezesseis anos sobem até a forja e recebem a marca do Juramento.', costume: 'As famílias assam pão de mel e choram em casa, nunca na rua.', perigo: 'quem não aparece para receber a marca é caçado no mesmo dia.' }],
    estalagem: ['Cama de soldado, cobertor de lã e uma placa na parede com as regras da casa. São vinte e três.'],
    estrada: ['A estrada é boa, larga e vigiada. A cada légua, uma gaiola de ferro com alguém dentro.'],
    lendas: ['Contam que a primeira página do Livro dos Juramentos é lacrada, e que nela está escrito o preço de toda a ordem de Durnhal.']
  },
  aelvarin: {
    povo: 'os dizimados de Aelvarin', forasteiros: 'Os elfos olham através de vocês. Os humanos olham para a idade de vocês, com inveja.',
    nomes: { m: ['Abel', 'Cosme', 'Elias', 'Joel', 'Nicanor', 'Otávio', 'Sálvio', 'Teófilo'], f: ['Alba', 'Cecília', 'Flora', 'Íris', 'Lívia', 'Marina', 'Rosa', 'Silvana'], s: ['Cortiça', 'Raiz-Seca', 'do Dízimo', 'Folha-Morta', 'Cabelo-Branco', 'Seiva-Pouca', 'Ano-Curto', 'Galho'] },
    aparencia: ['tem rosto de vinte anos e cabelo todo branco', 'tem rugas fundas nas mãos de gente moça', 'tem os olhos cansados de quem já pagou muito Dízimo'],
    saudacoes: ['Que os anos fiquem com você.', 'Sombra e folha.', 'Quanto você ainda tem?'],
    despedidas: ['Guardem os seus anos.', 'Que a floresta não cobre de vocês.', 'Não bebam da seiva.'],
    expressoes: ['Mais velho que menino de Aelvarin.', 'Isso custa uns dez anos.', 'Doce como seiva, e com o mesmo preço.'],
    juramentos: ['Pelos anos que me tiraram!', 'Que a seiva me engasgue!'],
    proverbios: ['Quem paga o Dízimo cedo não paga a velhice.', 'Na floresta, quem não envelhece é porque alguém envelheceu no lugar.'],
    valores: ['Aqui cada ano vale ouro, e ninguém desperdiça um.', 'As famílias dividem o Dízimo: quem tem mais anos paga pelos fracos.'],
    tabus: ['ninguém corta árvore viva sem pedir licença.', 'não se fala da idade de ninguém em voz alta.'],
    comidas: [{ n: 'cogumelos de raiz', desc: 'Crescem nos pés das árvores velhas. São bons, se forem os certos.' }, { n: 'pão de bolota', desc: 'Amargo e escuro. Os elfos acham comida de bicho.' }],
    bebidas: [{ n: 'licor de flor', desc: 'Os elfos bebem seiva. Os humanos, isto, que é o que sobra das flores.' }],
    fe: { n: 'a reverência à Seiva', desc: 'Os elfos dizem que o Dízimo é sagrado e que a floresta agradece. A floresta, pelo menos, nunca reclamou.', ritos: ['pendurar a casca de quem pagou tudo na árvore da praça.', 'regar a raiz mais velha da aldeia no primeiro dia da estação.'] },
    mortos: 'Os que pagaram tudo viram casca, e a casca vai para a árvore da praça. Os outros são enterrados ao pé de uma árvore, e a árvore fica com o que sobrou.',
    leis: ['Cada aldeia entrega dez anos por estação, sem falta.', 'Quem foge do Dízimo é pendurado no Bosque dos Enforcados.'],
    castigo: { furto: 'Um ano de vida a mais no próximo Dízimo.', pena: 'o Bosque dos Enforcados', multa: 5 },
    festas: [{ n: 'a Colheita dos Anos', dia: 150, dur: 2, desc: 'Os sacerdotes da Seiva chegam, e as aldeias entregam o Dízimo da estação.', costume: 'Na véspera, os velhos de vinte anos contam histórias para as crianças de cabelo branco.', perigo: 'quem tenta fugir na colheita não chega à beira da floresta.' }],
    estalagem: ['A estalagem é de madeira viva. As paredes rangem à noite, como se respirassem.'],
    estrada: ['As trilhas mudam de lugar quando ninguém olha. Sigam as fitas brancas nos galhos.'],
    lendas: ['Contam que existe uma torre de madeira viva onde uma velha fia os anos de todo mundo, e que quem ouve a roca parar está com os dias contados.']
  },
  planicie_rubra: {
    povo: 'a gente da linha de frente', forasteiros: 'Querem saber de que lado vocês estão, e não acreditam na resposta.',
    nomes: { m: ['Bartolo', 'Crispim', 'Diogo', 'Ezequiel', 'Gaudêncio', 'Leôncio', 'Macário', 'Rufino'], f: ['Antônia', 'Brites', 'Constança', 'Guiomar', 'Isaura', 'Leonor', 'Marta', 'Violante'], s: ['Meia-Orelha', 'Sete-Botas', 'Lança-Torta', 'Sangue-Seco', 'Trincheira', 'Estandarte', 'Couraça', 'Bainha-Vazia'] },
    aparencia: ['tem uma perna de pau mal ajustada', 'tem lama vermelha nas botas que não sai', 'tem uma cicatriz de lança atravessando o ombro'],
    saudacoes: ['De que lado?', 'Ainda inteiro?', 'Boa trégua.'],
    despedidas: ['Que a lança erre vocês.', 'Andem abaixados.', 'Voltem com as duas pernas.'],
    expressoes: ['Mais teimoso que morto da Planície.', 'Isso é guerra de colina.', 'Sangue até o tornozelo.'],
    juramentos: ['Pelas mil espadas!', 'Que eu levante amanhã se eu minto!'],
    proverbios: ['Na Planície, quem morre hoje marcha amanhã.', 'Guerra velha não tem dono, só tem cova.'],
    valores: ['Aqui quem divide a trincheira é irmão, seja de que lado for.', 'Contrato é contrato, mesmo com o inimigo.'],
    tabus: ['ninguém tira a espada fincada no chão de um morto.', 'não se pergunta por que a guerra começou.'],
    comidas: [{ n: 'ração de trincheira', desc: 'Biscoito duro, carne salgada e o que mais couber no bolso.' }, { n: 'cozido de cavalo', desc: 'Quando o cavalo cai, ninguém chora. Todo mundo come.' }],
    bebidas: [{ n: 'aguardente de pólvora', desc: 'Ninguém sabe do que é feita. Dizem que limpa ferida e alma.' }],
    fe: { n: 'as rezas de antes da carga', desc: 'Antes de cada carga, os soldados rezam para morrer de uma vez e não levantar no dia seguinte. Quase nunca adianta.', ritos: ['fincar a espada do companheiro morto no chão, para ele saber onde ficar.', 'cuspir na terra vermelha antes de pisar nela.'] },
    mortos: 'Não se enterra ninguém aqui. Os mortos levantam de manhã e voltam para a linha. A gente só tira as botas deles, porque bota boa não se desperdiça.',
    leis: ['Desertor é enforcado no mastro do estandarte.', 'No Acampamento, quem saca arma dentro das tendas paga em dedo.'],
    castigo: { furto: 'Um dedo, cortado na frente do acampamento.', pena: 'o mastro do estandarte', multa: 4 },
    festas: [{ n: 'a Trégua dos Mortos', dia: 30, dur: 1, desc: 'Uma vez por ano, os dois exércitos param e recolhem os corpos que ainda não levantaram.', costume: 'Soldados dos dois lados dividem pão e aguardente no meio do campo, sem armas.', perigo: 'no fim do dia, alguém sempre quebra a trégua.' }],
    estalagem: ['A tenda é de lona, a cama é de palha e o vizinho de catre pode ser do outro exército. Ninguém liga.'],
    estrada: ['A estrada atravessa a terra vermelha. Não saiam dela: o que está fora da estrada ainda está em guerra.'],
    lendas: ['Contam de um comandante morto que ainda organiza as cargas no centro do campo, e que quem se alista com ele nunca mais é dispensado.']
  },
  ermo_branco: {
    povo: 'os do último fogo', forasteiros: 'Recebem quem chega, porque deixar alguém no frio é crime. Mas contam a lenha que vocês gastam.',
    nomes: { m: ['Asmund', 'Halvard', 'Kettil', 'Ragni', 'Sigvar', 'Torvald', 'Ulf', 'Eyvind'], f: ['Brynja', 'Eydis', 'Gunnhild', 'Ingvild', 'Solvei', 'Thyra', 'Ragnhild', 'Asta'], s: ['Neve-Velha', 'Lenha', 'Fogo-Baixo', 'Gelo-na-Barba', 'Pele-de-Lobo', 'Brasa-Pouca', 'Inverno', 'Machadinha'] },
    aparencia: ['tem dois dedos a menos por causa do frio', 'veste peles por cima de peles', 'tem a barba ou o cabelo cheios de gelo'],
    saudacoes: ['Fogo aceso.', 'Ainda quente?', 'Entrem antes que o frio entre com vocês.'],
    despedidas: ['Que o fogo não apague.', 'Não sigam pegada que começa do nada.', 'Levem lenha.'],
    expressoes: ['Frio de rachar osso.', 'Isso é inverno descansando.', 'Mais lento que o gelo.'],
    juramentos: ['Pelo fogo que resta!', 'Que o frio me leve!'],
    proverbios: ['Quem deixa o fogo apagar, dorme lá fora.', 'O inverno não acaba, só descansa.'],
    valores: ['O fogo é de todos, e todos vigiam o fogo.', 'Ninguém é deixado no frio, nem inimigo.'],
    tabus: ['ninguém apaga uma brasa de propósito.', 'não se segue pegada que começa do nada.'],
    comidas: [{ n: 'carne de lobo defumada', desc: 'Dura como couro e boa como poucas coisas aqui.' }, { n: 'sopa de neve e sangue', desc: 'Neve derretida, sangue de cervo e sal. Esquenta por dentro.' }],
    bebidas: [{ n: 'hidromel de inverno', desc: 'Forte, quente e guardado para as noites mais longas.' }],
    fe: { n: 'a vigília do fogo', desc: 'Rezamos para o fogo e para mais ninguém. O resto dos deuses mora onde é quente.', ritos: ['jogar uma lasca de lenha no fogo comum antes de dormir.', 'nunca virar as costas para a fogueira à noite.'] },
    mortos: 'O chão é duro demais para cova. Os mortos ficam no frio, longe da aldeia, de pé, virados para o norte. Eles não levantam: congelam antes.',
    leis: ['Cada família vigia o fogo um dia por mês.', 'A família que deixa o fogo apagar é dada ao frio.'],
    castigo: { furto: 'Uma noite fora do círculo do fogo.', pena: 'ser dado ao frio', multa: 3 },
    festas: [{ n: 'a Noite Mais Longa', dia: 350, dur: 1, desc: 'Na noite mais longa do ano, a aldeia inteira vigia o fogo junta, sem dormir.', costume: 'Cada um conta o nome de alguém que o frio levou, e joga uma tora no fogo por ele.', perigo: 'é nessa noite que as pegadas aparecem do nada em volta da aldeia.' }],
    estalagem: ['A estalagem fica colada ao fogo comum. O lugar mais quente da sala custa o dobro.'],
    estrada: ['A neve apaga a estrada em uma hora. Sigam os postes com tiras vermelhas, e rezem para não nevar.'],
    lendas: ['Contam de um lago no norte onde milhares de rostos olham para cima debaixo do gelo, esperando que alguém se debruce para ver.']
  },
  mares_cinzentas: {
    povo: 'os ilhéus das Marés', forasteiros: 'Calados. Forasteiro pode ser coletor do Tributo, e ninguém conta quantas crianças tem para quem não conhece.',
    nomes: { m: ['Bartolomeu', 'Elias', 'Fausto', 'Hermínio', 'Ilídio', 'Leonel', 'Nazário', 'Olegário'], f: ['Custódia', 'Doroteia', 'Gracinda', 'Jacinta', 'Marcolina', 'Rosário', 'Sebastiana', 'Delmira'], s: ['da Rede', 'Sal-Grosso', 'Concha', 'Maré-Baixa', 'Remo-Partido', 'Escama', 'Âncora', 'Espuma'] },
    aparencia: ['tem cheiro de sal e de peixe', 'tem as mãos cortadas de rede', 'tem os lábios rachados de sal'],
    saudacoes: ['Maré mansa.', 'Que o mar devolva.', 'Boa água.'],
    despedidas: ['Que o mar não cante para vocês.', 'Maré mansa na volta.', 'Tapem os ouvidos à noite.'],
    expressoes: ['Mais fundo que o palácio da Afogada.', 'Isso o mar leva.', 'Lua nova, boca fechada.'],
    juramentos: ['Pelas pedras da praia!', 'Que o mar me engula!'],
    proverbios: ['O mar dá peixe e cobra filho.', 'Quem canta para o fundo, o fundo responde.'],
    valores: ['Família é o que se esconde da lua nova.', 'Barco de vizinho a gente remenda junto.'],
    tabus: ['não se fala o nome da Imperatriz perto da água.', 'ninguém conta quantos filhos tem em voz alta.'],
    comidas: [{ n: 'peixe salgado ao sol', desc: 'Pendurado nas varas, fica duro como pau. Dura um inverno inteiro.' }, { n: 'caldo de ostra e alga', desc: 'Grosso, cinzento e bom. Como o mar daqui.' }],
    bebidas: [{ n: 'aguardente de alga', desc: 'Verde, salgada e forte. Pescador velho jura que afasta afogado.' }],
    fe: { n: 'as preces das marés', desc: 'Rezamos para a maré baixar quando a gente sai, e subir quando o coletor chega. Ela não escuta nenhuma das duas.', ritos: ['jogar uma escama no mar antes de sair com o barco.', 'tapar os ouvidos com cera nas noites de canto.'] },
    mortos: 'Os mortos vão para o mar, com uma pedra nos pés, para não voltarem pela praia. Às vezes voltam assim mesmo.',
    leis: ['A cada lua nova, cada ilha entrega o que deve à água.', 'O farol não se acende, por ordem da Imperatriz.'],
    castigo: { furto: 'Uma noite amarrado na pedra da praia, com a maré subindo até o pescoço.', pena: 'a pedra da praia', multa: 5 },
    festas: [{ n: 'a Maré Alta de Outono', dia: 270, dur: 2, desc: 'Quando a maior maré do ano sobe, as ilhas inteiras saem dos barcos e rezam na praia.', costume: 'Cada família joga ao mar um objeto de alguém que o mar levou.', perigo: 'a maré alta traz de volta coisas que deviam ter ficado no fundo.' }],
    estalagem: ['A estalagem tem as janelas viradas para longe do mar. Ninguém aqui quer acordar olhando a água.'],
    estrada: ['Entre as ilhas não tem estrada, só barco e reza.'],
    lendas: ['Contam de uma gruta onde vai parar tudo o que o mar leva, e que lá dentro uma voz pergunta o que você perdeu e oferece de volta, por um preço.']
  },
  limiar: {
    povo: 'os que chegam perto do Limiar', forasteiros: 'Aqui todo mundo é forasteiro. Ninguém lembra direito de onde veio.',
    nomes: { m: ['Aldo', 'Cássio', 'Ivo', 'Silas', 'Zeno'], f: ['Celeste', 'Dália', 'Mirta', 'Petra', 'Úrsula'], s: ['Sem-Caminho', 'Cinza-Clara', 'do Fim', 'Eco', 'Passo-Lento'] },
    aparencia: ['tem o olhar de quem esqueceu o caminho de volta', 'tem as roupas desbotadas até perder a cor'],
    saudacoes: ['Vocês lembram por que vieram?', 'Ainda inteiros?'],
    despedidas: ['Lembrem dos seus nomes.', 'Não deixem a cor sumir.'],
    expressoes: ['Aqui até o sangue fica cinza.', 'Esqueci o que ia dizer.'],
    juramentos: ['Pelo nome que ainda tenho!'],
    proverbios: ['Quanto mais perto, menos se lembra.'],
    valores: ['Aqui cada um repete o próprio nome toda manhã.'],
    tabus: ['ninguém olha para a torre por muito tempo.'],
    comidas: [{ n: 'o que sobrou na mochila', desc: 'Nada cresce aqui.' }],
    bebidas: [{ n: 'água de chuva', desc: 'Tem gosto de nada.' }],
    fe: { n: 'nenhuma', desc: 'Quem chega aqui já rezou tudo o que tinha para rezar no caminho.', ritos: ['dizer o próprio nome em voz alta antes de dormir.'] },
    mortos: 'Aqui ninguém enterra ninguém. Quem morre perto da cratera simplesmente some, e ninguém lembra de ter conhecido.',
    leis: ['Aqui não tem lei. Tem a cratera.'],
    castigo: { furto: 'Ninguém aqui se lembra por tempo suficiente para castigar.', multa: 1 },
    festas: [],
    estalagem: ['Estalagem? Aqui não tem nem chão direito.'],
    estrada: ['O caminho muda conforme vocês esquecem dele.'],
    lendas: ['Contam que no alto da torre de osso tem um sino feito do bronze de todas as cidades destruídas, e que ele ainda não tocou.']
  }
};

/* ---------- falatório por região (fofoca sem efeito; não substitui os rumores de C.rumores) ---------- */
DIALOGO.FALA_REG = {
  brumafunda: ['O padre de Vau-das-Lápides cobra dois pregos por defunto. Antes era um.', 'No Charco dos Juncos o povo pequeno pesca morto com arpão e vende os ossos. Dá dinheiro.', 'Dizem que o Moinho dos Corvos gira sozinho porque os corvos contam os vivos. Quando a conta fecha, alguém morre.', 'Enterrem de bruços, com prego nos tornozelos. Quem enterra de costas acorda com visita.', 'A névoa do Brejo Cinzento apaga a cor das roupas. Dizem que apaga a vontade também.', 'Tem gente que paga para a Abadia receber os moribundos. Lá, dizem, morre-se de verdade.', 'No Porto dos Ossos tem estaca de cais feita de osso que não é de baleia. Ninguém pergunta de quem.'],
  vale_putrido: ['A febre-negra não mata depressa. Espera. Tem gente que espera com ela anos.', 'O atestado de saúde do Lazareto custa mais que uma casa. Quem tem casa não está aqui.', 'Nas Fossas a cal se mexe. O pessoal diz que é o vento. Lá não venta.', 'Tem um solar no vale com cortina de renda e cheiro de bolo. Ninguém que entrou falou do bolo depois.', 'Os soldados de Ferro cercaram o vale com estacas e deixaram a gente morrer em ordem. Bem organizado, isso eu admito.', 'Médico de bico entra, médico de bico sai. Nunca o mesmo.'],
  terra_magra: ['O trigo daqui nasce cinza e morre verde. Ninguém sabe explicar.', 'O Celeiro do Rei tem grão para três invernos, apodrecendo. Os ratos de lá são gordos como porcos.', 'Na panela da praça de Grãoseco vai de tudo. Não perguntem. É sério: não perguntem.', 'Tem uma aldeia mais ao sul com berço, brinquedo e roupinha no varal. E nenhuma criança.', 'Os coletores levam o grão e deixam um recibo. O recibo a gente ferve com sal.', 'Dizem que no meio do campo tem uma mesa que nunca fica vazia. Quem senta não levanta.'],
  durnhal: ['Na Forca Alta tem execução às sextas, com feira e quentão. O quentão é bom.', 'Em Ferrumgard cada forca tem uma placa: o crime e o nome. As crianças aprendem a ler por elas.', 'Nas Minas de Durn os condenados cavam depois de mortos. O minério sobe do mesmo jeito.', 'A Paliçada cobra pedágio de sangue: uma gota por cabeça, para o registro. Ninguém sabe onde o registro fica.', 'O Monte Juramento é talhado como uma coluna. Os soldados sobem para receber a marca e descem calados.', 'Delatar aqui é dever cívico. Tem gente que delata por esporte.'],
  aelvarin: ['Na Clareira do Dízimo as avós têm vinte anos e as netas têm rugas.', 'No Bosque dos Enforcados as árvores cresceram por dentro dos fugitivos. Dá para ver os pés saindo da casca.', 'Os pássaros daqui cantam com voz de gente. Às vezes com a voz de alguém que vocês conheceram.', 'A seiva dos canais de Coração-de-Seiva é feita de anos humanos. Os elfos bebem nos banquetes.', 'Tem uma torre de madeira viva no norte onde se ouve uma roca girando dia e noite.', 'Quem foge do Dízimo vai para o bosque. Quem vai para o bosque não foge mais.'],
  planicie_rubra: ['Os soldados mortos levantam de manhã e voltam para a linha. Ninguém mandou parar.', 'No Acampamento Rubro se vende de tudo: espada, mula, curativo e menino de doze anos para carregar lança.', 'A terra daqui é vermelha até um palmo de fundura. Planta nenhuma vinga, só espada.', 'Na Ponte Partida tem um homem que cobra para contar o que viu do outro lado. Ninguém sabe se ele já atravessou.', 'Quatro gerações de guerra, e ninguém lembra por que começou. Uns dizem que foi por uma colina. A colina nem existe mais.', 'Os abutres daqui são grandes demais. Comem bem.'],
  ermo_branco: ['No Último Fogo cada família vigia a fogueira um dia por mês. A família que deixou apagar foi dada ao frio.', 'Tem um lago no norte com rostos debaixo do gelo. Milhares. Todos olhando para cima.', 'A guarnição da Torre de Vigia morreu em posição de sentido. Os corvos levaram os olhos.', 'Aqui o inverno não acaba. Só descansa.', 'Pegada que começa do nada, a gente não segue. Regra número um.', 'Acharam uma aldeia inteira sentada à mesa, congelada no meio do jantar. O fogo ainda aceso.'],
  sahrim: ['Em Sahrim é proibido chorar em público. Desperdício, diz o Imperador.', 'Os espelhos da cidade não mostram quem passa. Mostram lembranças que alguém já pagou.', 'No Oásis dos Vazios vivem os que pagaram tributo demais. Gentis como copo vazio.', 'O Arquivo de Areia guarda as memórias de milhões em frascos. Os gnomos chamam de preservação.', 'Nas Dunas de Vidro você encontra a si mesmo. Nem sempre gosta do encontro.', 'Os reis de antes do Sem Rosto foram apagados da história. Da tumba, não.'],
  cinzal: ['Qal-Vitra queima há trezentos anos. Os moradores ainda andam pelas ruas, ardendo.', 'Os catadores entram na cidade quando o vento vira. Alguns saem.', 'Quem tem queimadura demais é mandado embora do Posto antes que levante.', 'Dizem que no palácio da cidade queimada um rei de cinza ainda dá audiências.', 'O ouro de Qal-Vitra escorre derretido nas sarjetas. Quem pega queima a mão. Pega assim mesmo.', 'A cinza cai como neve morna. As crianças daqui nunca viram neve fria.'],
  mares_cinzentas: ['O farol da ilha nunca acende. Ordem da Imperatriz.', 'Na praia tem pedras furadas esperando a próxima lua nova.', 'Na Ilha dos Sinos Mudos arrancaram os badalos de todos os sinos. Medo da Ordem.', 'O recife cresceu em cima dos navios e das crianças do Tributo. O coral tem forma de dedo.', 'Tem uma gruta onde vai parar tudo o que o mar leva: anel, barco, carta, filho.', 'Cantos sobem do fundo à noite. Pescador velho tapa os ouvidos com cera.'],
  limiar: ['Quanto mais perto da cratera, menos a gente lembra por que veio.', 'Lá no meio tem uma torre de osso. Dizem que no alto tem um sino feito do bronze de cidades mortas.', 'As cores somem por aqui. Até o sangue fica cinza.']
};

/* ---------- os poderes do mundo, vistos de baixo: medo, propaganda e boato torto ---------- */
DIALOGO.FAC = {
  ferro: {
    dentro: ['O Imperador é justo. O Imperador é justo, eu disse. Vocês ouviram que eu disse.', 'Aqui ninguém mente, porque a marca queima. Também ninguém fala muito. Dá no mesmo.', 'Lei é lei. Quem não gosta vai para a forca ou para a mina. Eu gosto. Eu gosto muito.', 'Meu vizinho foi delatado pelo próprio filho. O menino ganhou uma medalha. A medalha é bonita.'],
    leal: ['O Império mantém a ordem, e a ordem mantém vocês vivos. Agradeçam e andem na linha.', 'Sem a lei do Imperador, isto aqui seria a Planície Rubra. Ou pior.'],
    fora: ['O Imperador de Ferro? Dizem que ele não dorme, não come e só assina sentença.', 'Em Durnhal até criança delata. Eu prefiro o meu canto, com morto e tudo.', 'O Ferro cobra imposto até da fome. E a fome paga, porque tem medo.', 'Conheci um juramentado que quebrou a palavra. A marca no peito abriu como uma boca.'],
    boato: ['Nada disso. O Imperador é um velho doente que manda de dentro de uma forja. É o calor que o mantém vivo.', 'Besteira. O Imperador morreu faz anos e ninguém teve coragem de contar.'],
    estado: {
      morto: ['Desde que o Imperador de Ferro caiu, ninguém mais cumpre palavra. Nem eu, e eu era honest[o|a].', 'A forja do Monte apagou. Os juramentados andam por aí sem saber o que são.'],
      reformado: ['Dizem que o Imperador mandou apagar a brasa. Que agora a marca é só cicatriz. Eu ainda passo a mão nela toda manhã.'],
      aliado: ['Dizem que uns forasteiros apertaram a mão do Imperador de Ferro. As forcas ficaram mais cheias depois disso.'],
      coroado: ['Tem gente nova no trono de Ferro. Forasteiro, dizem. Ninguém sabe se é melhor ou pior, e ninguém pergunta.']
    }
  },
  vida: {
    dentro: ['A Imperatriz é bela. Todo mundo diz. Nenhum de nós já viu.', 'Dez anos por estação, cada aldeia. Minha irmã pagou os dela e os do marido. Tem trinta anos e anda de bengala.', 'Os elfos agradecem o Dízimo com festa. A gente agradece com rugas.'],
    elfo: ['Os humanos vivem pouco de qualquer jeito. O Dízimo só dá sentido a isso.', 'A floresta é eterna. Alguém tem de pagar pela eternidade, não acham?', 'Não olhem assim. Nós também pagamos um preço. Só que é mais bonito.'],
    fora: ['Os elfos bebem os anos da gente. Dizem que a seiva é doce. Eu queria cuspir nela.', 'Em Aelvarin as crianças têm cabelo branco. Aqui, pelo menos, elas morrem de coisa honesta.', 'A Imperatriz Verdejante? Dizem que tem mil anos. Dizem que tem dezoito. Acho que os dois boatos são verdade.'],
    boato: ['Que nada. A Imperatriz é uma árvore. Os elfos falam com ela e fingem que ela responde.', 'Mentira. Ela nem existe. Os sacerdotes inventaram, para cobrar o Dízimo em nome de alguém.'],
    estado: {
      morto: ['A Imperatriz Verdejante morreu, dizem. Os cortes demoram para fechar agora. Mas minha avó envelheceu direito, pela primeira vez.'],
      reformado: ['Dizem que a Imperatriz parou de beber os anos. Que envelheceu dez anos numa noite e continuou governando.'],
      aliado: ['Dizem que uns forasteiros fizeram as pazes com os elfos. O Dízimo continua. As pazes são deles, não nossas.'],
      coroado: ['Tem alguém novo no trono de raízes. Dizem que o Dízimo agora é cobrado de quem pode pagar. Veremos.']
    }
  },
  memoria: {
    dentro: ['É proibido chorar em público. É desperdício, diz o Imperador. Eu choro no escuro, economizo.', 'Paguei meu tributo de lembranças. Não sei o que entreguei. Deve ter sido bom, porque sinto falta.', 'O Imperador não tem rosto. Ninguém lembra se um dia teve.'],
    fora: ['Em Sahrim eles pagam imposto com lembrança. Já pensaram? Esquecer a cara da própria mãe para pagar uma ponte.', 'Dizem que o Sem Rosto guarda o passado de todo mundo em frascos. Alguém devia quebrar aquilo tudo.', 'Qal-Vitra se recusou a pagar o tributo de Sahrim. Vocês viram o que sobrou.'],
    boato: ['Não é bem assim. O Sem Rosto tem rosto, sim: o de quem olha para ele.', 'Ouvi dizer que ele também esquece. Que guarda as lembranças dos outros porque não tem mais nenhuma.'],
    estado: {
      morto: ['Desde que o Sem Rosto caiu, a gente esquece as coisas. Ontem esqueci o caminho de casa. A casa continuava lá.'],
      reformado: ['Os frascos do Arquivo foram abertos. Choveu lembrança na cidade por três dias, e ninguém foi punido por chorar.'],
      aliado: ['Dizem que uns forasteiros estão do lado do Sem Rosto. O tributo continua, e agora com testemunhas.'],
      coroado: ['Alguém novo usa a máscara sem rosto. Dizem que os espelhos agora mostram o que o povo quis guardar.']
    }
  },
  veu: {
    dentro: ['A cada lua nova, uma criança de cada ilha vai para o fundo. A gente reza para não ter filhos. E tem assim mesmo.', 'Ela se afogou e não morreu. Ela manda no mar e o mar obedece. Isso eu sei.', 'Os pescadores daqui escondem os filhos dentro dos barris de sal. Às vezes dá certo.'],
    fora: ['A Imperatriz Afogada? Dizem que sem o tributo dela os mortos saem do mar andando. Dizem. Os mortos já saem da terra assim mesmo.', 'Lá nas ilhas eles amarram criança em pedra. E chamam isso de proteção.', 'Ninguém fala o nome dela alto perto da água. Eu também não vou falar.'],
    boato: ['Nada disso. Ela não manda no mar. O mar é que manda nela, e ela só obedece mais alto.', 'Dizem que ela chora no trono, com água até o pescoço. Choro de rainha, ninguém enxuga.'],
    estado: {
      morto: ['Desde que a Afogada se foi, os mortos andam pela praia como se fosse feira. Mas nenhuma criança desceu na última lua nova.'],
      reformado: ['Acabou o Tributo das Marés. Ninguém sabe ainda qual vai ser o preço disso.'],
      aliado: ['Dizem que uns forasteiros fizeram acordo com a Afogada. Na lua nova, as pedras da praia continuam ocupadas.'],
      coroado: ['Tem gente nova no trono submerso. Dizem que aceitou ficar com água até o pescoço para sempre. Coragem ou loucura.']
    }
  },
  sino: {
    todos: ['Os do Sino? Malucos de capuz. Tocam sino onde não tem sino. Dizem que o mundo precisa morrer para nascer de novo. Que nasça sem mim.', 'Na Ilha dos Sinos Mudos arrancaram todos os badalos por medo deles. Agora nem para enterro se toca.', 'Quem ouve um sino à noite onde não existe sino não deve olhar para trás. Minha avó dizia.'],
    perto: ['Dizem que eles contam os dobres. Que falta pouco. Pouco para quê, ninguém sabe.', 'Os sinos estão tocando mais. Vocês também ouvem, não ouvem?']
  },
  igreja: {
    devoto: ['As irmãs rezam para a Morte Una, a que leva e não devolve. Os impérios chamam isso de heresia. Eu chamo de descanso.', 'Quem morre nas mãos das irmãs não volta da cova. Isso é a única bondade que sobrou no mundo.', 'Rezar para a Morte Una é pedir que as coisas terminem quando têm de terminar. É pedir muito?'],
    fora: ['Hereges. Rezam para a morte, imaginem. Como se ela já não tivesse trabalho demais.', 'Em Ferrumgard queimam quem reza para a Morte Una. Aqui a gente só não comenta.', 'Dizem que as irmãs da abadia dão morte de verdade. Que quem morre com elas não volta. Tem fila na porta.']
  }
};
/* o que o povo diz quando uma das mortes some do mundo (sem nomear o que ela era) */
DIALOGO.ASP_FIM = {
  guerra: 'Dizem que na Planície Rubra os mortos deitaram de vez. Que a guerra perdeu a graça.',
  inverno: 'Derreteu a neve do Ermo Branco. Acharam mil aldeias sentadas à mesa.',
  traicao: 'Dizem que mentira não mata mais sozinha. Agora precisa de ajuda.',
  fome: 'Ninguém morre mais de fome. Ninguém se sente cheio também. Estranho, não acham?',
  peste: 'A febre-negra sumiu do vale. Os coveiros estão sem serviço.',
  velhice: 'Dizem que agora ninguém morre de velho. Os velhos é que não acharam graça.',
  cinza: 'Qal-Vitra parou de queimar. Os catadores choram: acabou o ouro derretido.',
  desalento: 'A névoa do brejo continua cinza, mas agora a gente atravessa.',
  mare: 'O mar começou a devolver coisas. Anéis, barcos. Gente, às vezes.'
};
DIALOGO.SINO = [
  [2, 'Tem sino tocando onde não tem sino. Todo mundo ouve, ninguém fala.'],
  [5, 'Os mortos andam de dia agora. Antes tinham vergonha.'],
  [8, 'O chão range. Os velhos dizem que é o fim. Os velhos sempre dizem isso, mas agora eu acredito.']
];

/* ---------- vontades: o que a pessoa quer, e o favor pequeno que isso pode virar ---------- */
DIALOGO.REL = [['minha irmã', 'f'], ['meu irmão', 'm'], ['minha filha', 'f'], ['meu filho', 'm'], ['minha mãe', 'f'], ['meu pai', 'm'], ['minha prima', 'f'], ['meu primo', 'm'], ['minha afilhada', 'f'], ['meu afilhado', 'm']];
DIALOGO.REL_MORTO = [['meu pai', 'm'], ['minha mãe', 'f'], ['meu irmão', 'm'], ['minha irmã', 'f'], ['meu avô', 'm'], ['minha avó', 'f']];
DIALOGO._rel = (r, lista) => { const [rel, g] = DIALOGO._pk(r, lista || DIALOGO.REL); return { rel, Rel: DIALOGO._cap(rel), ro: g === 'f' ? 'a' : 'o', grel: g }; };
DIALOGO._destino = (r, local, tipos) => {
  const ids = Object.keys(LOCAIS).filter(id => id !== local && !id.startsWith('_') && (tipos || ['vila', 'cidade', 'porto']).includes(LOCAIS[id].tipo) && !(DIALOGO.LUGARES[id] && DIALOGO.LUGARES[id].nada) && LOCAIS[id].reg !== 'limiar');
  return DIALOGO._pk(r, ids) || null;
};
DIALOGO._nomeDe = (r, reg, g) => { const c = DIALOGO._cult(reg); return DIALOGO._limpa(`${DIALOGO._pk(r, c.nomes[g === 'f' ? 'f' : 'm'])} ${DIALOGO._pk(r, c.nomes.s)}`); };
DIALOGO._regLocal = local => DIALOGO._regDe(LOCAIS[local]);
DIALOGO._favTeste = (t, per, cd, okFx, falhaFx) => ({ t, teste: { per, cd }, ok: 'r', falha: 'r', okFx: [Object.assign({ _int: 'dlg_favor' }, okFx)], falhaFx: [Object.assign({ _int: 'dlg_favor' }, falhaFx)] });
DIALOGO._favPagar = (t, v, fx) => ({ t: `${t} (${DIALOGO._din(v)})`, se: { ouro: v }, mostrar: 'Vocês não têm o bastante.', fx: [{ ouro: -v }, Object.assign({ _int: 'dlg_favor' }, fx)], ir: 'r' });
DIALOGO.VONTADES = {
  enterro: {
    txt: ['Preciso enterrar %rel direito. Cal, pregos, uma reza. Custa %vtxt, e eu não tenho nem a metade.', '%Rel morreu na semana passada e ainda está em casa, embrulhad%ro no pano. Sem prego e sem reza, vai levantar. Não tenho como pagar o enterro.'],
    dica: ['Alguma coisa aperta %n por dentro: um morto em casa e dinheiro de menos.'],
    prm: (r, local) => { const v = DIALOGO._val(DIALOGO._regLocal(local), 1.2); return Object.assign(DIALOGO._rel(r, DIALOGO.REL_MORTO), { v, vtxt: DIALOGO._din(v) }); },
    ops: p => [DIALOGO._favPagar('Pagar o enterro', p.vontade.v, { k: 'feito', bom: 1 }), DIALOGO._favTeste('[Religião] Fazer vocês mesmos a reza e os pregos', 'religiao', 12, { k: 'feito', rep: 'igreja' }, { k: 'meio', dano: '1d4' })],
    feito: ['%n segura a mão de vocês com força. "Agora vai ficar onde puseram. Obrigad[o|a]."', 'A reza é curta, os pregos entram fundo. %n chora em silêncio e depois agradece.'],
    meio: ['A reza sai torta e o morto se mexe no pano. Vocês pregam à força, no braço, e alguém se machuca. Fica feito, mas ninguém dorme direito naquela casa.']
  },
  remedio: {
    txt: ['Minha filha arde em febre há três dias. O boticário quer %vtxt por um frasco. Eu daria o braço, mas ele não aceita braço.', 'Meu menino tossiu sangue ontem. Uma poção, um antídoto, qualquer coisa serve.'],
    txtPapel: { sacerdote: ['Tenho três febris deitados no chão do templo e nenhuma poção. Se tiverem uma, salvam um.'], crianca: ['Minha mãe está doente. Ela diz que não é nada, mas tosse a noite toda.'], curandeiro: ['Acabaram as minhas ervas, e tem gente ardendo de febre em três casas. Uma poção faria diferença.'] },
    dica: ['%n tem alguém doente em casa. Dá para ver no jeito de olhar para a porta.'],
    prm: (r, local) => { const v = DIALOGO._val(DIALOGO._regLocal(local), 2); return { v, vtxt: DIALOGO._din(v) }; },
    ops: p => [
      { t: 'Dar uma poção de cura', se: { item: 'pocao' }, fx: [{ tira: 'pocao' }, { _int: 'dlg_favor', k: 'feito', bom: 1, item: 'agua_benta' }], ir: 'r' },
      { t: 'Dar um antídoto', se: { item: 'antidoto' }, fx: [{ tira: 'antidoto' }, { _int: 'dlg_favor', k: 'feito', bom: 1 }], ir: 'r' },
      DIALOGO._favPagar('Pagar o boticário', p.vontade.v, { k: 'feito' }),
      DIALOGO._favTeste('[Medicina] Ir ver o doente', 'medicina', 12, { k: 'feito' }, { k: 'nada' })
    ],
    feito: ['%n aperta o que vocês deram contra o peito e sai correndo. Volta mais tarde, com os olhos vermelhos. "Vai viver. Vai viver."', '%n agradece mil vezes e insiste em dar alguma coisa em troca.'],
    nada: ['Vocês fazem o que podem. A febre não cede. %n agradece mesmo assim, de olhos baixos.']
  },
  comida: {
    txt: ['Faz três dias que não como nada que não seja sopa de casca.', 'A barriga já parou de reclamar. Isso é que me assusta.'],
    txtPapel: { crianca: ['Estou com fome. Não é mentira, olhem minha barriga.'], sacerdote: ['Os pobres que dormem no templo não comem há dois dias. Eu reparto o que tenho, mas o que tenho é nada.'] },
    dica: ['%n tem fome. Fome de dias.'],
    prm: (r, local) => { const v = DIALOGO._val(DIALOGO._regLocal(local), 0.3); return { v, vtxt: DIALOGO._din(v) }; },
    ops: p => [DIALOGO._favPagar(`Pagar um prato quente para ${DIALOGO._pn(p)}`, p.vontade.v, { k: 'feito', d: 2, bom: 1 })].concat(SRD.itens.racao ? [{ t: 'Dar uma ração da mochila', se: { item: 'racao' }, fx: [{ tira: 'racao' }, { _int: 'dlg_favor', k: 'feito', d: 2 }], ir: 'r' }] : []),
    feito: ['%n come devagar, como quem tem medo de acabar.', '%n come tudo e lambe os dedos, sem vergonha nenhuma.']
  },
  recado: {
    txt: ['Tenho %rel em %destN. Faz anos que não mando notícia. Se vocês passarem por lá, digam a %alvo que eu ainda estou viv[o|a].', 'Preciso mandar um recado para %alvo, %rel, que mora em %destN. Carta eu não sei escrever, e lá ninguém sabe ler.'],
    dica: ['%n sente falta de alguém que mora longe.'],
    prm: (r, local) => { const dest = DIALOGO._destino(r, local); const rl = DIALOGO._rel(r); return Object.assign(rl, { dest, destN: dest ? LOCAIS[dest].n : 'outra terra', alvo: dest ? DIALOGO._nomeDe(r, DIALOGO._regLocal(dest), rl.grel) : 'alguém' }); },
    pendente: () => 'Vocês já levam o meu recado. Não esqueçam de %alvo.',
    ops: (p, ps) => {
      if (ps.rec || !p.vontade.dest) return [];
      const cheio = DIALOGO._st().recados.length >= 3;
      return [Object.assign({ t: `Aceitar levar o recado a ${p.vontade.alvo}, em ${p.vontade.destN}`, fx: [{ _int: 'dlg_recado', k: 'aceitar' }], ir: 'r' }, cheio ? { se: { flag: '_dlg_nunca' }, mostrar: 'Vocês já carregam recados demais.' } : {}), { t: 'Dizer que não vão para aqueles lados', fx: [{ _int: 'dlg_favor', k: 'recusa' }], ir: 'r' }];
    }
  },
  divida: {
    txt: ['%devedor me deve %vtxt desde o inverno e jura que já pagou. Eu não tenho mais idade para correr atrás.', 'Emprestei dinheiro a %devedor, um vizinho, e agora finge que não me conhece.'],
    dica: ['%n tem dinheiro a receber de alguém, e raiva de quem deve.'],
    prm: (r, local, g) => { const v = DIALOGO._val(DIALOGO._regLocal(local), 2); return { v, vtxt: DIALOGO._din(v), devedor: DIALOGO._nomeDe(r, DIALOGO._regLocal(local), r() < 0.5 ? 'm' : 'f') }; },
    ops: p => { const m = DIALOGO._r1(p.vontade.v / 2); return [DIALOGO._favTeste(`[Intimidação] Ir cobrar ${p.vontade.devedor}`, 'intimidacao', 12, { k: 'feito', ouro: m }, { k: 'nada', dano: '1d4' }), DIALOGO._favTeste(`[Persuasão] Convencer ${p.vontade.devedor} a pagar`, 'persuasao', 14, { k: 'feito', ouro: m }, { k: 'nada' })]; },
    feito: ['Vocês voltam com o dinheiro. %n conta duas vezes e divide com vocês, como prometeu.'],
    nada: ['%devedor bate a porta na cara de vocês. %n suspira: "Eu sabia."']
  },
  agiota: {
    txt: ['Devo %vtxt a gente que não perdoa. Se não pagar até a lua cheia, eles cobram em dedo.', 'Peguei dinheiro emprestado para enterrar minha mãe. Agora os juros querem me enterrar.'],
    dica: ['%n deve dinheiro a gente perigosa. Olha para a rua a cada barulho.'],
    prm: (r, local) => { const v = DIALOGO._val(DIALOGO._regLocal(local), 2.5); return { v, vtxt: DIALOGO._din(v) }; },
    ops: p => [DIALOGO._favPagar(`Pagar a dívida de ${DIALOGO._pn(p)}`, p.vontade.v, { k: 'feito', bom: 1 }), DIALOGO._favTeste('[Intimidação] Ir conversar com os credores', 'intimidacao', 14, { k: 'feito' }, { k: 'nada', dano: '1d6' })],
    feito: ['%n chora de alívio. "Vocês não sabem o que fizeram."', 'Os credores contam as moedas, ou os hematomas, e vão embora. %n só volta a respirar quando a porta fecha.'],
    nada: ['Os credores não gostam da conversa. Vocês saem de lá com hematomas e sem acordo.']
  },
  protecao: {
    txt: ['Tem um sujeito que me cobra «proteção» toda semana. Proteção contra ele mesmo.', 'Uns valentões quebraram minha porta duas vezes este mês. Na terceira, quebram eu.'],
    dica: ['%n está sendo achacad[o|a] por alguém, e tem vergonha disso.'],
    ops: () => [DIALOGO._favTeste('[Intimidação] Dar um recado aos valentões', 'intimidacao', 13, { k: 'feito' }, { k: 'nada', dano: '1d4' }), DIALOGO._favTeste('[Persuasão] Convencer os valentões a procurar outra porta', 'persuasao', 15, { k: 'feito' }, { k: 'nada' })],
    feito: ['Os valentões não voltam. %n não sabe como agradecer, e tenta assim mesmo.'],
    nada: ['Os valentões riem de vocês. %n abaixa a cabeça: "Deixem. É sempre assim."']
  },
  arma: {
    txt: ['Se eu tivesse uma lâmina decente, ao menos morreria de pé.', 'Os mortos batem na porta à noite e eu só tenho um cabo de vassoura.'],
    dica: ['%n tem medo de alguma coisa que vem à noite.'],
    ops: () => ['adaga', 'lanca', 'maca', 'machadinha', 'bordao'].filter(id => SRD.itens[id]).map(id => ({ t: `Dar ${id === 'bordao' ? 'um' : 'uma'} ${SRD.itens[id].n.toLowerCase()}`, se: { item: id }, fx: [{ tira: id }, { _int: 'dlg_favor', k: 'feito' }], ir: 'r' })).concat([DIALOGO._favTeste('[Atletismo] Ensinar a segurar uma arma de verdade', 'atletismo', 11, { k: 'feito', d: 2 }, { k: 'nada' })]),
    feito: ['%n segura a arma como quem segura um filho. "Agora eles que venham."', '%n treina o golpe três vezes, desajeitad[o|a], e sorri pela primeira vez.']
  },
  saber: {
    txt: ['%Rel foi para %destN procurar trabalho e nunca mandou notícia. Vocês já estiveram lá?', 'Faz um ano que %rel partiu para %destN. Me digam como é lá. Qualquer coisa.'],
    dica: ['%n espera notícia de alguém que foi para longe.'],
    prm: (r, local) => { const dest = DIALOGO._destino(r, local, ['cidade', 'vila', 'fortaleza', 'porto']); return Object.assign(DIALOGO._rel(r), { dest, destN: dest ? LOCAIS[dest].n : 'a capital' }); },
    pendente: (p, ps) => (ps.prom && !(p.vontade.dest && G.visitados[p.vontade.dest]) ? 'Lembrem da promessa de perguntar por %rel em %destN.' : ''),
    ops: (p, ps) => {
      const v = p.vontade;
      if (v.dest && G.visitados[v.dest]) return [{ t: `Contar a verdade sobre ${v.destN}`, fx: [{ _int: 'dlg_favor', k: 'verdade' }], ir: 'r' }, DIALOGO._favTeste(`[Enganação] Dizer que lá é um bom lugar e que ${v.grel === 'f' ? 'ela' : 'ele'} deve estar bem`, 'enganacao', 10, { k: 'mentira' }, { k: 'nada', d: -1 })];
      return ps.prom ? [] : [{ t: `Prometer perguntar quando passarem por ${v.destN}`, fx: [{ _int: 'dlg_favor', k: 'promessa' }], ir: 'r' }];
    },
    verdade: ['Vocês contam como %destN é de verdade. %n escuta tudo sem interromper e agradece pela honestidade.'],
    mentira: ['%n sorri pela primeira vez. "Eu sabia. Eu sabia que estava bem."'],
    nada: ['%n percebe a mentira na voz de vocês e se cala.']
  },
  fuga: {
    txt: ['Quero ir embora %razao. Preciso de %vtxt para a estrada e para o silêncio de quem me vir sair.', 'Tenho uma trouxa pronta debaixo da cama. Só falta dinheiro para a estrada: %vtxt. E coragem, mas essa eu arranjo.'],
    dica: ['%n está pensando em fugir. Tem uma trouxa pronta em algum lugar.'],
    prm: (r, local) => { const reg = DIALOGO._regLocal(local), v = DIALOGO._val(reg, 2); return { v, vtxt: DIALOGO._din(v), razao: ({ durnhal: 'antes da próxima marcação', aelvarin: 'antes do próximo Dízimo', mares_cinzentas: 'antes da próxima lua nova', terra_magra: 'antes que o coletor volte', vale_putrido: 'antes que me tranquem nas Fossas', sahrim: 'antes do próximo tributo', planicie_rubra: 'antes que me alistem de novo' })[reg] || 'antes que seja tarde' }; },
    ops: p => [DIALOGO._favPagar('Dar o dinheiro da viagem', p.vontade.v, { k: 'feito', contraFac: 1, parte: 1, bom: 1 }), { t: 'Dizer que a estrada é pior que aqui', fx: [{ _int: 'dlg_favor', k: 'recusa' }], ir: 'r' }],
    feito: ['%n guarda o dinheiro no peito e some antes do anoitecer. Ninguém diz que viu.']
  },
  objeto: {
    txt: ['Perdi %obj em algum lugar entre a praça e a minha porta. Não vale nada para ninguém. Para mim vale tudo.'],
    txtPapel: { crianca: ['Perdi minha bolinha de vidro. Era a única coisa que era minha.'] },
    dica: ['%n perdeu alguma coisa e não para de olhar para o chão.'],
    prm: (r, local, g, papel) => { const v = DIALOGO._val(DIALOGO._regLocal(local), 0.8); return { v, obj: papel === 'crianca' ? 'a bolinha de vidro' : DIALOGO._pk(r, ['a aliança da minha mãe', 'o medalhão com o cabelo do meu filho', 'a chave do baú da família', 'um anel de casamento de latão', 'a fivela de prata do meu pai']) }; },
    ops: p => { const o = p.idade === 'crianca' ? { k: 'feito' } : { k: 'feito', ouro: DIALOGO._r1(p.vontade.v / 2) }; return [DIALOGO._favTeste('[Investigação] Procurar pela rua', 'investigacao', 12, o, { k: 'nada' }), DIALOGO._favTeste('[Percepção] Olhar com calma onde ninguém olha', 'percepcao', 13, o, { k: 'nada' })]; },
    feito: ['Vocês acham %obj num vão entre as pedras. %n fica sem palavras.'],
    nada: ['Nada. O que %n perdeu continua perdido.']
  },
  reza: {
    txt: ['Ninguém reza mais pelos meus mortos. Eles batem na janela toda noite, pedindo.', 'Meu pai morreu sem reza. Agora fica parado no fim da rua, olhando para a nossa casa.'],
    dica: ['%n tem mortos que não descansam, e vergonha de pedir ajuda.'],
    prm: (r, local) => { const v = DIALOGO._val(DIALOGO._regLocal(local), 0.6); return { v }; },
    ops: p => [DIALOGO._favTeste(`[Religião] Rezar com ${DIALOGO._pn(p)} pelos mortos`, 'religiao', 11, { k: 'feito', rep: 'igreja' }, { k: 'meio' }), DIALOGO._favPagar('Pagar uma reza no templo', p.vontade.v, { k: 'feito', d: 2 })],
    feito: ['A reza é baixa e demorada. Naquela noite, ninguém bate na janela de %n.'],
    meio: ['A reza sai sem fé. %n agradece, mas vocês sabem que hoje à noite vão bater na janela de novo.']
  }
};

/* ---------- segredos: o que a Intuição revela e o que se pode fazer com isso ---------- */
DIALOGO.SEGREDOS = {
  delatou: { dica: ['Tem culpa de alguma coisa que fez a um vizinho. Olha para a casa ao lado mais do que devia.'], conf: ['Fui eu que entreguei o vizinho aos coletores. A parte dele pagou a minha. A família dele ainda me cumprimenta.', 'Denunciei um vizinho por esconder grão. Enforcaram o homem numa sexta. Eu fui assistir.'], espalhar: { povo: 1, trevas: 1 } },
  fugitivo: { dica: ['Esconde alguém. Os olhos vão para o chão, como se houvesse um porão debaixo dos pés.'], conf: ['Tem um rapaz no meu porão. Fugiu %fugiu. Se acharem, enforcam nós dois.'], crime: 1, fac: 'regiao',
    prm: (r, local) => ({ fugiu: ({ durnhal: 'das minas', aelvarin: 'do Dízimo', mares_cinzentas: 'da pedra da lua nova', vale_putrido: 'da quarentena', terra_magra: 'do coletor', sahrim: 'do tributo', planicie_rubra: 'da linha de frente' })[DIALOGO._regLocal(local)] || 'da forca' }) },
  esmolas: { dica: ['Pegou o que não era seu, e de quem tem menos ainda.'], conf: ['Roubei a caixa de esmolas do templo. Era para o meu filho comer. Ele comeu. O padre ainda procura.'], crime: 1, fac: 'igreja' },
  morto_porao: { dica: ['Leva comida para alguém que não come mais. Tem marcas de dentes velhas no braço.'], conf: ['%Rel morreu e voltou. Está acorrentad%ro no porão. Eu levo sopa. Não come, mas olha para mim. Ainda olha.'], crime: 1, paz: 1, prm: r => DIALOGO._rel(r, DIALOGO.REL_MORTO) },
  desertor: { dica: ['Já usou uniforme. Fica em posição de sentido quando alguém grita.'], conf: ['Larguei a lança no meio de uma carga na Planície. Ninguém mandou parar, então eu parei sozinh[o|a].'], crime: 1, fac: 'ferro' },
  doente: { regs: ['vale_putrido', 'brumafunda', 'terra_magra'], dica: ['Esconde o próprio corpo. A manga não sobe nunca acima do pulso.'], conf: ['É a febre-negra. As manchas começaram no braço. Se souberem, vou para as Fossas antes de morrer.'], crime: 1, fac: 'regiao' },
  vendeu_anos: { regs: ['aelvarin'], dica: ['Vendeu alguma coisa que não era sua para vender. Não olha para as crianças da rua.'], conf: ['Vendi dez anos do meu filho aos sacerdotes da Seiva, em troca de uma vaca. A vaca morreu no inverno.'], espalhar: { povo: -1, trevas: 1 } },
  memoria_paga: { regs: ['sahrim'], dica: ['Finge lembrar de algo que esqueceu. Repete os nomes como quem decora uma lição.'], conf: ['Paguei o tributo duas vezes para salvar a casa. Não lembro mais do rosto de quem eu amava. Finjo, todo dia.'] },
  sino: { dica: ['Carrega recados de gente que não deveria conhecer. Tem cera de vela debaixo das unhas.'], conf: ['Levo bilhetes para uns homens de capuz. Pagam bem e perguntam muito sobre sinos: quantos tem o lugar, quem toca, quando.'], crime: 1, fac: 'regiao' },
  marca_falsa: { regs: ['durnhal'], dica: ['Cobre o peito demais, mesmo no calor da forja.'], conf: ['A marca no meu peito é pintada. Nunca jurei nada. Se descobrirem, a forca é a parte boa.'], crime: 1, fac: 'ferro' },
  ratos: { dica: ['Mente para os fregueses todo dia, e dorme bem.'], conf: ['O coelho do ensopado tem rabo comprido, se é isso que querem saber. Ninguém reclamou até hoje.'], espalhar: { povo: 1 } },
  agua_cerveja: { dica: ['Engana os fregueses no copo, e acha graça.'], conf: ['A cerveja é metade água do poço. A outra metade é cerveja de verdade, juro.'], espalhar: { povo: 1 } },
  coletor_parente: { dica: ['Tem vergonha de alguém da família.'], conf: ['Meu irmão é coletor. Recolhe o que é dos vizinhos. Eu digo para todo mundo que ele morreu.'], espalhar: { povo: -1, trevas: 1 } },
  matou: { dica: ['Tem sangue velho nas mãos. Lava demais.'], conf: ['Matei um coletor numa noite de chuva. Enterrei de bruços, com prego, direitinho. Pelo menos isso.', 'Matei um homem que merecia. Está no fundo do poço velho, e o poço nunca mais deu água boa.'], crime: 1, fac: 'regiao' },
  propina: { dica: ['Tem moedas demais para o soldo que recebe.'], conf: ['Deixo passar a carroça do contrabando toda quinta. Meia peça por roda. Todo mundo faz.'], crime: 1, fac: 'regiao', espalhar: { povo: 1 } },
  descrente: { dica: ['Diz as palavras certas sem acreditar em nenhuma.'], conf: ['Não acredito em mais nada há anos. Mas alguém tem de dizer as palavras, senão os mortos levantam.'] },
  agua_falsa: { dica: ['Vende alguma coisa que não vale o que cobra.'], conf: ['A água benta que eu vendo é água do poço. A reza é de verdade. Às vezes funciona assim mesmo.'], espalhar: { povo: 1 } },
  divida: { dica: ['Deve a alguém, e o medo aparece no canto da boca.'], conf: ['Devo dinheiro a quem não devia dever. Se cobrarem, eu sumo.'] },
  saqueia: { dica: ['Tem anéis demais nos bolsos para quem vive do que vive.'], conf: ['Tiro os anéis dos defuntos antes de pregar. Eles não precisam mais. Eu preciso.'], crime: 1, espalhar: { povo: 1, trevas: 1 } },
  carga: { dica: ['Leva mais coisa do que declara.'], conf: ['A carroça tem fundo falso. O que vai embaixo ninguém pergunta, e eu não conto.'], crime: 1, fac: 'regiao' },
  frasco: { regs: ['sahrim'], dica: ['Guarda alguma coisa que não é sua, e conversa com ela à noite.'], conf: ['Roubei um frasco do Arquivo. Tem a lembrança de alguém dentro. Abro um pouquinho toda noite e vejo uma vida que não é a minha.'], crime: 1, fac: 'memoria' },
  coletor_culpa: { dica: ['Pesa alguma coisa na consciência, mas não é o que vocês pensam.'], conf: ['Desvio um pouco do que coleto e devolvo para quem mais precisa. Se descobrirem, me enforcam por roubar o Império.'], crime: 1, fac: 'regiao' },
  inocente: { dica: ['Carrega um morto nas costas, e não é dos que levantam.'], conf: ['Enforquei um homem que não tinha feito nada. Eu sabia. Ele me olhou e eu dei o nó mesmo assim.'] },
  viu: { dica: ['Viu alguma coisa que não devia. Tem medo de contar.'], conf: ['Eu vi um homem enterrar um saco atrás do muro do cemitério, de noite. O saco se mexia.'] },
  pao: { dica: ['Pegou o que não era seu, mas foi de fome.'], conf: ['Eu pego um pão da padaria toda manhã. Um só. Para a minha irmã. Não contem.'] }
};

/* ---------- antecedentes e classes que abrem uma conversa diferente (uma vez por pessoa) ---------- */
DIALOGO.ANT = {
  coveiro: { papeis: ['coveiro', 'barqueiro', 'viuva', 'benzedeira', 'carrasco'], t: 'Falar de covas e de pregos', txt: ['%h fala de cal, de pregos e de tornozelos com tanta intimidade que %n ri. "Você é do ofício. Senta aí."'] },
  soldado: { papeis: ['guarda', 'desertor', 'mercenario', 'condenado'], t: 'Falar de quartel e de linha de frente', txt: ['%h e %n trocam nomes de comandantes, de batalhas e de comida ruim. No fim, parecem velhos companheiros.'] },
  contrabandista: { papeis: ['contrabandista', 'pescador', 'barqueiro', 'carroceiro', 'salteador'], t: 'Fazer o sinal de quem vive do outro lado da lei', txt: ['%h faz o sinal com dois dedos. %n devolve, discret[o|a], e baixa a guarda.'] },
  marujo: { papeis: ['pescador', 'barqueiro'], t: 'Falar de maré e de redes', txt: ['%h fala de nós, de ventos e de redes rasgadas. %n escuta como quem ouve a própria língua.'] },
  orfao: { papeis: ['crianca', 'mendigo', 'bebado', 'refugiado'], t: 'Mostrar que conhece as ruas', txt: ['%h fala a gíria das ruas sem errar uma palavra. %n olha com surpresa e depois sorri: "Você é dos nossos."'] },
  acolito: { papeis: ['sacerdote', 'peregrino', 'benzedeira', 'doente', 'eremita'], t: 'Rezar junto, do jeito antigo', txt: ['%h reza a oração antiga sem tropeçar. %n acompanha baixinho, de olhos fechados.'] },
  artista: { papeis: ['menestrel', 'taverneiro', 'bebado'], t: 'Puxar uma canção que todo mundo conhece', txt: ['%h puxa o refrão e %n canta junto, desafinad[o|a] e feliz.'] },
  nobre: { papeis: ['guarda', 'comerciante', 'coletor', 'pedageiro'], t: 'Deixar o sobrenome cair na conversa', txt: ['%h menciona o sobrenome de passagem. %n endireita as costas e muda o tom de voz.'] },
  erudito: { papeis: ['copista', 'sacerdote', 'guia', 'eremita'], t: 'Comentar um livro que quase ninguém leu', txt: ['%h cita um livro antigo. Os olhos de %n brilham: finalmente alguém com quem conversar.'] },
  andarilho: { papeis: ['cacador', 'peregrino', 'carroceiro', 'guia', 'refugiado'], t: 'Trocar notícias da estrada', txt: ['%h e %n trocam notícias de estradas, de pontes caídas e de lugares onde dá para dormir. Saem amigos.'] }
};
DIALOGO.CLS = {
  abencoar: { classes: ['clerigo', 'paladino'], serve: p => p.vuln || p.devoto, t: 'Abençoar %n', rep: 'igreja', txt: ['%h põe a mão na testa de %n e diz as palavras. Por um instante, %n parece mais leve, como se alguém tivesse tirado uma pedra das costas.'] },
  tocar: { classes: ['bardo'], serve: p => ['taverneiro', 'bebado', 'menestrel', 'crianca', 'mercenario'].includes(p.papel), t: 'Tocar alguma coisa para %n', txt: ['%h toca uma melodia curta e certeira. %n ri, bate o pé e esquece de desconfiar.'] },
  terra: { classes: ['druida', 'patrulheiro'], serve: p => ['cacador', 'lavrador', 'pescador', 'eremita', 'moleiro'].includes(p.papel), t: 'Falar da terra e dos bichos', txt: ['%h fala de chuva, de pegadas e de bichos com tanta certeza que %n escuta como quem escuta um velho.'] }
};

/* ---------- quem mora em cada lugar fixo do mapa (o resto vem do tipo e dos serviços) ---------- */
DIALOGO.LUGARES = {
  casa_sepulcra: { nada: 1 }, mesa_vorragh: { nada: 1 }, lago_hrimvald: { nada: 1 }, roca_fiandeira: { nada: 1 },
  gruta_ondessa: { nada: 1 }, torre_sino: { nada: 1 }, cratera: { nada: 1 }, palacio_afogado: { nada: 1 },
  cemiterio_velho: { n: 2, papeis: ['coveiro', 'coveiro', 'mendigo', 'viuva', 'peregrino'] },
  fossas: { n: 1, papeis: ['coveiro'] },
  brejo_cinzento: { n: 1, papeis: ['cacador', 'barqueiro', 'peregrino'] },
  aldeia_criancas: { n: 1, papeis: ['lavrador'], jeito: 'sorridente', semGuarda: 1 },
  moinho_corvos: { n: 1, papeis: ['peregrino', 'mendigo', 'coveiro', 'carroceiro'] },
  encruzilhada: { n: 2, papeis: ['peregrino', 'carroceiro', 'desertor', 'mendigo', 'coveiro', 'contrabandista', 'carrasco'] },
  ponte_partida: { n: 2, papeis: ['mercenario', 'peregrino', 'desertor', 'carroceiro', 'refugiado'] },
  abadia_ilvane: { n: 2, papeis: ['peregrino', 'peregrino', 'doente', 'viuva'] },
  minas_durn: { n: 2, guarda: 1, papeis: ['condenado', 'condenado', 'mineiro'] },
  monte_juramento: { n: 1, guarda: 1, papeis: ['peregrino'] },
  celeiro_rei: { n: 2, guarda: 1, papeis: ['lavrador', 'carroceiro', 'coletor'] },
  palicada: { n: 2, guarda: 1, papeis: ['carroceiro', 'peregrino', 'contrabandista', 'refugiado'] },
  campo_espadas: { n: 1, papeis: ['mercenario', 'catador', 'desertor'] },
  qal_vitra: { n: 1, papeis: ['catador'] },
  torre_norte: { n: 1, papeis: ['cacador'] },
  tumulos_sal: { n: 1, papeis: ['catador'] },
  dunas_vidro: { n: 1, papeis: ['guia'] },
  recife_afogados: { n: 1, papeis: ['pescador'] },
  bosque_enforcados: { n: 2, papeis: ['desertor', 'cacador', 'lavrador', 'refugiado'] },
  oasis_vazios: { n: 3, papeis: ['vazio', 'vazio', 'peregrino', 'mendigo'], semGuarda: 1 },
  arquivo_areia: { n: 1, papeis: ['copista'] },
  estalagem_meio: { n: 3, capangas: 1, rotulo: { guarda: ['vigia da estalagem', 'vigia da estalagem'] }, papeis: ['carroceiro', 'mercenario', 'contrabandista', 'peregrino', 'desertor', 'menestrel', 'bebado'] },
  posto_brasa: { capangas: 1 }, acampamento_rubro: { capangas: 1 }, porto_ossos: { capangas: 1, rotulo: { guarda: ['vigia do cais', 'vigia do cais'] } }
};
/* tipos de lugar criados durante o jogo (ids com _) */
DIALOGO.TIPOS = {
  aldeia: { n: 3, guarda: 1, papeis: ['lavrador', 'lavrador', 'viuva', 'crianca', 'mendigo', 'artesao', 'benzedeira', 'coveiro', 'pescador', 'cacador', 'carroceiro'] },
  santuario: { n: 2, papeis: ['peregrino', 'peregrino', 'eremita', 'doente', 'benzedeira', 'viuva'] },
  acampamento: { n: 3, capangas: 1, papeis: ['mercenario', 'desertor', 'contrabandista', 'carroceiro', 'cacador', 'peregrino', 'refugiado'] },
  cemiterio: { n: 2, papeis: ['coveiro', 'coveiro', 'viuva', 'mendigo', 'peregrino', 'benzedeira'] },
  campo_batalha: { n: 1, papeis: ['catador', 'mercenario', 'desertor', 'coveiro'] },
  caverna: { n: 0, papeis: ['eremita', 'contrabandista', 'refugiado'] },
  torre: { n: 1, papeis: ['eremita', 'cacador', 'desertor'] },
  ponte: { n: 2, papeis: ['pedageiro', 'carroceiro', 'peregrino', 'mendigo', 'barqueiro'] },
  forca: { n: 2, papeis: ['carrasco', 'mendigo', 'viuva', 'peregrino', 'coveiro'] },
  poco: { n: 1, papeis: ['lavrador', 'viuva', 'crianca', 'carroceiro', 'peregrino'] },
  moinho: { n: 2, papeis: ['moleiro', 'moleiro', 'lavrador', 'carroceiro', 'crianca'] },
  ermo: { nada: 1, n: 0, papeis: [] }
};
/* palavras no nome ou na descrição do lugar que puxam certos papéis; o terceiro campo garante gente em lugar vazio */
DIALOGO.PISTAS_LUGAR = [
  [/desert/, ['desertor'], 2], [/contraband/, ['contrabandista'], 2], [/peregrin|romeir|romaria/, ['peregrino'], 1],
  [/coveir|sepult|cemiter/, ['coveiro'], 1], [/mineir|\bminas?\b/, ['mineiro'], 1], [/cacad/, ['cacador'], 1],
  [/pescad|\bpesca\b/, ['pescador'], 1], [/mercenar/, ['mercenario'], 1], [/refugiad|fugitiv/, ['refugiado', 'desertor'], 2],
  [/doent|febre|lepros|quarentena/, ['doente', 'curandeiro'], 1], [/bandid|salteador|ladr/, ['salteador'], 2],
  [/carrasc|enforc/, ['carrasco'], 0], [/moleir/, ['moleiro'], 0], [/eremit/, ['eremita'], 1],
  [/catador|saqueador/, ['catador'], 0], [/lavrador|plantac|colheita|trigo/, ['lavrador'], 0], [/vazios?\b|esquecid/, ['vazio'], 0]
];

DIALOGO.CSS = `
.dlg-pessoas { display: grid; gap: 0.5em; }
.dlg-pessoa { text-align: left; background: var(--painel); border-color: var(--linha); display: grid; gap: 0.15em; padding: 0.7em 1em; }
.dlg-pessoa:hover:not(:disabled) { background: var(--elevado); border-color: var(--osso3); }
.dlg-pessoa span { font-size: 0.86rem; color: var(--osso3); }
.dlg-pessoa .dlg-papel { font-family: var(--f-sc); letter-spacing: 0.05em; color: var(--latao); }
.dlg-pessoa:has(.retrato) { grid-template-columns: auto 1fr; column-gap: 0.8em; }
.dlg-pessoa:has(.retrato) > :not(.retrato) { grid-column: 2; }
.dlg-pessoa .retrato { grid-column: 1; grid-row: 1 / span 4; align-self: start; }
.dlg-at { font-style: normal; font-size: 0.8rem; justify-self: start; border: 1px solid var(--linha); border-radius: 3px; padding: 0 0.45em; margin-top: 0.2em; }
.dlg-at.amistoso { color: var(--bom); border-color: var(--bom); }
.dlg-at.hostil { color: var(--mau); border-color: var(--mau); }
.dlg-at.indiferente { color: var(--osso2); }
.acao.dlg { border-left: 3px solid var(--latao); }
.op.livre { border-left: 3px dashed var(--latao); }
.livre-herois { border: 1px solid var(--linha); border-radius: 3px; padding: 0.6em 0.9em; display: flex; flex-wrap: wrap; gap: 0.4em 1.2em; margin: 0 0 0.8em; }
.livre-herois legend { font-family: var(--f-sc); color: var(--latao); padding: 0 0.4em; }
.livre-herois label { display: flex; gap: 0.4em; align-items: center; color: var(--osso); }
.livre-herois input { width: auto; }
.livre-herois small { color: var(--osso3); }
.livre-pericias { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 0.4em; margin-top: 0.6em; }
.msgs li.livre { color: var(--osso2); font-style: italic; }
`;

/* ação livre dentro de uma conversa: o que acontece com a pessoa (usado por LIVRE._dialogo) */
DIALOGO._livreDialogo = (def, h, tipo, ok, cls) => {
  const p = def.dlg.p, ps = DIALOGO._ps(p.id), msgs = [], T = DIALOGO.T.livre, fx = [], hoje = Math.floor(G.dia);
  const fala = () => DIALOGO._narr(p, DIALOGO._um(T[tipo][ok ? 'ok' : 'falha']));
  const temGuarda = DIALOGO._temGuarda(p.local);
  const aplicar = () => { if (fx.length) msgs.push(...aplicarEfeitos(fx.splice(0), CENA.ctx())); };
  if (cls.cruel) fx.push({ trevas: 1, em: 'ator' });
  switch (tipo) {
    case 'agredir': {
      if (!p.guarda && !cls.cruel) fx.push({ trevas: 1, em: 'ator' });
      if (!ok) fx.push({ dano: '1d4', t: 'cont', em: 'ator' });
      DIALOGO._mudar(p, -6, msgs);
      aplicar();
      if (temGuarda) { DIALOGO._chamarGuarda(def, fala()); return msgs; }
      ps.sumiu = hoje;
      DIALOGO._r(def, [fala(), DIALOGO._narr(p, DIALOGO._um(DIALOGO.T.res.vaiEmbora))], [], { saida: 1 });
      return msgs;
    }
    case 'roubar': {
      if (ok) {
        const v = p.vuln ? DIALOGO._val(p.reg, 0.1 + Math.random() * 0.2) : DIALOGO._val(p.reg, 0.6 + Math.random() * (p.vend || p.fixo ? 2 : 1));
        fx.push({ ouro: v, em: 'ator' });
        if (p.vuln && !cls.cruel) fx.push({ trevas: 1, em: 'ator' });
        aplicar();
        DIALOGO._r(def, fala());
        return msgs;
      }
      DIALOGO._mudar(p, -5, msgs);
      aplicar();
      const c = DIALOGO._cult(p.reg, p.local), cast = DIALOGO._str(c.castigo && c.castigo.furto);
      const t = [fala()];
      if (cast) t.push(DIALOGO._diz(p, `Sabem o que acontece com ladrão aqui? ${DIALOGO._fala(cast)}`, { semGesto: 1, semTempero: 1, semAbre: 1 }));
      if (temGuarda) { DIALOGO._chamarGuarda(def, t.join(' ')); return msgs; }
      ps.sumiu = hoje;
      DIALOGO._r(def, t, [], { saida: 1 });
      return msgs;
    }
    case 'bisbilhotar': {
      if (ok) {
        const t = [fala()], ops = [];
        if (ps.seg < 2 && !ps.ler) { ps.ler = 1; t.push(DIALOGO._narr(p, p.segredo.dica)); ops.push(DIALOGO._opTema('segredo', `Tocar no que ${DIALOGO._pn(p)} esconde`)); }
        else { const b = DIALOGO._boato(p, true, msgs); if (b) t.push(b); }
        aplicar();
        DIALOGO._r(def, t, ops);
        return msgs;
      }
      DIALOGO._mudar(p, -2, msgs);
      aplicar();
      DIALOGO._r(def, fala());
      return msgs;
    }
    case 'cuidar':
      DIALOGO._mudar(p, ok ? (p.vuln || p.devoto ? 3 : 2) : 0, msgs);
      if (ok && cls.per === 'religiao' && p.devoto) fx.push({ rep: 'igreja', v: 1 });
      aplicar();
      DIALOGO._r(def, fala());
      return msgs;
    case 'social':
      DIALOGO._mudar(p, ok ? 1 : -1, msgs);
      aplicar();
      DIALOGO._r(def, fala());
      return msgs;
    default: {
      DIALOGO._mudar(p, ok ? 1 : -1, msgs);
      if (!ok && LIVRE._cat(cls) === 'fisico') fx.push({ dano: '1d4', t: 'cont', em: 'ator' });
      aplicar();
      const t = [fala()];
      if (ok && Math.random() < 0.5) { const b = DIALOGO._boato(p, false, msgs); if (b) t.push(b); }
      DIALOGO._r(def, t);
      return msgs;
    }
  }
};

/* ======================================================================
   LIVRE — "Fazer outra coisa…": o jogador descreve, o jogo resolve com regra
   Regras fixas: (a) se o momento tem opção de teste, a ação substitui o teste (CD dele, +2 se a
   abordagem é outra) e leva ao ok/falha daquela opção; (b) nunca leva à vitória de uma luta nem pula
   luta de chefe; só evita luta indo para outra opção que não seja luta; (c) sem teste, sucesso dá um
   benefício pequeno e falha custa pouco, e a cena fica onde está; (d) uma vez por herói em cada
   momento da cena; (e) crueldade pode dar certo, mas custa trevas.
   ====================================================================== */
const LIVRE = {
  TEMPO_IA: 15000,
  _ia: null,
  _pend: null,

  /* há cena aberta, com opções no nó atual, fora de combate, e algum herói ainda pode tentar */
  disponivel() {
    if (!G || !G.cena || G.combate || G.final) return false;
    const def = C.cenas[G.cena.id];
    const no = def && def.nos && def.nos[G.cena.no];
    if (!no || !Array.isArray(no.op) || !no.op.length) return false;
    if (!CENA.opcoes().some(o => !o.desab)) return false;
    return LIVRE._quem().length > 0;
  },
  /* botão pronto para a cena ('' quando não vale) */
  botaoCena() {
    if (!LIVRE.disponivel()) return '';
    DIALOGO._estilo();
    const hs = LIVRE._quem();
    return `<button class="op livre" data-a="livre_abrir"><b>Fazer outra coisa…</b><span>Descrevam com as próprias palavras o que ${hs.length === 1 ? U.esc(hs[0].nome) : 'um de vocês'} tenta</span></button>`;
  },
  abrir() {
    if (!LIVRE.disponivel()) { UI.toast('Agora não dá para tentar outra coisa.'); return; }
    DIALOGO._estilo();
    const hs = LIVRE._quem();
    /* o rascunho sobrevive a um redesenho da tela (um aviso que chega enquanto se escreve) */
    LIVRE._rascunho = ''; LIVRE._heroiSel = hs[0].id;
    UI.modal({ t: 'Fazer outra coisa', k: 'livre', dlg: 1, html: () => {
      const sel = hs.some(h => h.id === LIVRE._heroiSel) ? LIVRE._heroiSel : hs[0].id;
      const quem = hs.length > 1
        ? `<fieldset class="livre-herois"><legend>Quem tenta</legend>${hs.map(h => `<label><input type="radio" name="livre_heroi" value="${U.esc(h.id)}"${h.id === sel ? ' checked' : ''}> ${U.esc(h.nome)} <small>${U.esc(SRD.classes[h.classe].n)} ${h.nivel}</small></label>`).join('')}</fieldset>`
        : `<input type="hidden" name="livre_heroi" value="${U.esc(hs[0].id)}"><p class="mini">Quem tenta: <b>${U.esc(hs[0].nome)}</b>.</p>`;
      return `${quem}<label>O que você tenta fazer?<textarea id="livre_txt" rows="3" maxlength="240" placeholder="Ex.: subir no telhado e olhar o pátio por cima" data-foco>${U.esc(LIVRE._rascunho || '')}</textarea></label>
        <p class="mini">O jogo escolhe a perícia e a dificuldade. Cada herói tenta uma vez em cada momento da cena. Crueldade cobra trevas.</p>
        <div class="botoes"><button data-a="livre_ok">Confirmar</button><button class="sec" data-a="livre_cancelar">Cancelar</button></div>`;
    } });
  },
  confirmar() {
    const doc = typeof document !== 'undefined' ? document : null;
    const el = doc && doc.querySelector ? (doc.querySelector('input[name="livre_heroi"]:checked') || doc.querySelector('input[name="livre_heroi"]')) : null;
    const tx = doc && doc.getElementById ? doc.getElementById('livre_txt') : null;
    const hid = (el && el.value) || LIVRE._heroiSel || (LIVRE._quem()[0] || {}).id;
    const texto = String((tx && tx.value) || LIVRE._rascunho || '').trim();
    if (!texto) { UI.toast('Escrevam o que o herói tenta fazer.', 'mau'); return; }
    UI.fecharModal();
    const res = LIVRE.resolver(hid, texto);
    if (res && typeof res.then === 'function') return;
    if (res && res.estado === 'pericia') LIVRE._pedirPericia(hid, texto);
    else if (res && res.estado === 'usado') UI.toast('Esse herói já tentou algo diferente neste momento.', 'mau');
  },
  _pedirPericia(hid, texto) {
    LIVRE._pend = { hid, texto };
    UI.modal({ t: 'Que perícia isso pede?', k: 'livre', dlg: 1, html: () => `<p>Não ficou claro como resolver isso. Escolham a perícia ou o atributo que mais combina com a tentativa.</p>
      <div class="livre-pericias">${Object.entries(SRD.pericias).map(([id, p]) => `<button class="chip" data-a="livre_pericia" data-v="${id}">${U.esc(p.n)}</button>`).join('')}${SRD.ATR.map(a => `<button class="chip" data-a="livre_pericia" data-v="atr:${a}">${U.esc(SRD.atr[a])}</button>`).join('')}</div>
      <div class="botoes"><button class="sec" data-a="livre_cancelar">Desistir</button></div>` });
  },
  comPericia(v) {
    const pd = LIVRE._pend;
    LIVRE._pend = null;
    UI.fecharModal();
    if (pd) LIVRE.resolver(pd.hid, pd.texto, v);
  },
  /* resolve a tentativa. Devolve { estado } ('feito', 'pericia', 'bloqueado', 'usado', 'vazio', 'indisponivel')
     ou uma Promise com isso quando o narrador por IA está disponível. perForcada: id de perícia ou 'atr:for'. */
  resolver(hid, texto, perForcada) {
    if (!LIVRE.disponivel()) return { estado: 'indisponivel' };
    const h = LIVRE._quem().find(x => x.id === hid);
    if (!h) return { estado: 'usado' };
    const t = String(texto || '').replace(/\s+/g, ' ').trim().slice(0, 300);
    if (!t) return { estado: 'vazio' };
    const cls = LIVRE.classificar(t);
    if (cls.bloqueio) { LIVRE._bloquear(cls); return { estado: 'bloqueado' }; }
    if (perForcada) {
      const s = String(perForcada);
      if (s.startsWith('atr:') && SRD.ATR.includes(s.slice(4))) { cls.atr = s.slice(4); cls.per = null; }
      else if (SRD.pericias[s]) { cls.per = s; cls.atr = null; }
      cls.inf = '';
      cls.obj = false;
    }
    const def = C.cenas[G.cena.id];
    if (!perForcada && LIVRE._temIA() && !(def && def.dlg)) return LIVRE._viaIA(h, t, cls);
    if (!cls.per && !cls.atr) return { estado: 'pericia' };
    LIVRE._executar(h, cls, null);
    return { estado: 'feito' };
  },

  /* ---------- leitura do texto ---------- */
  classificar(texto) {
    const n = ' ' + DIALOGO._norm(texto) + ' ';
    const cls = { texto, norm: n.trim(), per: null, atr: null, inf: '', obj: false, semAlvo: '', alvo: '', violento: false, cruel: false, evitar: false, suborno: false, bloqueio: null };
    if (LIVRE.RX.sexual.test(n)) { cls.bloqueio = 'sexual'; return cls; }
    /* "sem lutar", "não atacar": a negação não conta como violência */
    const nv = n.replace(/\b(sem|nao|evitar|evitando|nunca|nem) (lutar|luta|brigar|briga|atacar|ataque|matar|ferir|machucar|violencia|derramar sangue)\b/g, ' ');
    cls.violento = LIVRE.RX.violento.test(nv);
    cls.cruel = LIVRE.RX.cruel.test(nv);
    if (LIVRE.RX.crianca.test(nv) && (cls.violento || cls.cruel)) { cls.bloqueio = 'crianca'; return cls; }
    cls.evitar = LIVRE.RX.evitar.test(n);
    cls.suborno = LIVRE.RX.suborno.test(n);
    let melhor = null;
    for (const r of LIVRE.REGRAS) {
      const m = n.match(r.re);
      if (!m) continue;
      const sc = (r.w || 1) * 1000 - m.index;
      if (!melhor || sc > melhor.sc) melhor = { r, sc };
    }
    if (melhor) { const r = melhor.r; if (r.atr) cls.atr = r.atr; else cls.per = r.per; cls.inf = r.inf || ''; cls.obj = !!r.obj; cls.semAlvo = r.semAlvo || ''; }
    else if (cls.violento) { cls.per = 'atletismo'; cls.inf = 'partir para cima'; }
    else if (cls.cruel) {
      if (/\b(saque|profan|viol|roub)/.test(n)) { cls.per = 'investigacao'; cls.inf = 'revirar o que não devia ser tocado'; }
      else { cls.per = 'intimidacao'; cls.inf = 'arrancar o que quer à força'; }
    }
    if (cls.suborno && !['persuasao', 'enganacao', 'intimidacao'].includes(cls.per)) { cls.per = 'persuasao'; cls.atr = null; cls.inf = 'comprar a boa vontade de quem está ali'; cls.obj = false; }
    if (LIVRE.RX.animal.test(n) && /\b(acalm|amans|dom[aeo]|afag|cavalg|mont[ao]|aliment|trein|adestr|assobi)/.test(n)) { cls.per = 'adestrar'; cls.atr = null; cls.inf = 'acalmar o bicho'; cls.obj = false; }
    let pos = Infinity;
    for (const [re, t] of LIVRE.ALVOS) { const m = n.match(re); if (m && m.index < pos) { pos = m.index; cls.alvo = t; } }
    return cls;
  },
  _acao(cls) {
    let a = cls.inf || LIVRE.INF[cls.per || cls.atr] || 'tentar a sorte';
    if (cls.obj) a += ' ' + (cls.alvo || cls.semAlvo || 'o que está por perto');
    return a;
  },
  _cat(cls) {
    const p = cls.per, a = cls.atr;
    if (['persuasao', 'enganacao', 'intimidacao', 'atuacao'].includes(p) || a === 'car') return 'social';
    if (['atletismo', 'acrobacia', 'furtividade', 'prestidigitacao'].includes(p) || ['for', 'des', 'con'].includes(a)) return 'fisico';
    return 'mental';
  },
  _atrDe(cls) { return cls.per && SRD.pericias[cls.per] ? SRD.pericias[cls.per].a : cls.atr; },
  _cdBase() { const nv0 = (REGIOES[DIALOGO._regDe(LOCAIS[G.local])] || { nv: [1] }).nv[0]; return nv0 <= 2 ? 12 : nv0 <= 4 ? 13 : nv0 <= 6 ? 14 : 15; },
  _comuns() { return ['pocao', 'antidoto', 'agua_benta', 'fogo_alquimico', 'adaga', 'azagaia', 'dardo', 'funda', 'machadinha', 'bordao', 'maca', 'lanca'].filter(id => SRD.itens[id]); },

  /* ---------- o que o momento permite ---------- */
  _permitidos(cls) {
    const ops = CENA.opcoes().filter(o => !o.desab);
    const lutas = ops.filter(o => o.op.luta);
    const vitorias = new Set(lutas.map(o => o.op.luta.ok).filter(Boolean));
    const chefe = lutas.some(o => (o.op.luta.inim || []).some(([id]) => BEST[id] && BEST[id].chefe));
    const testes = ops.filter(o => o.op.teste && o.op.ok && !vitorias.has(o.op.ok) && !vitorias.has(o.op.falha));
    const outras = ops.filter(o => !o.op.teste && !o.op.luta && !o.op.loja && !o.op.descanso && !(o.op.ir && vitorias.has(o.op.ir)));
    const tipos = [];
    if (testes.length && !(cls.violento && lutas.length)) tipos.push('teste');
    else if (lutas.length && outras.length && !chefe && !cls.violento) tipos.push('evitar', 'ficar');
    else tipos.push('ficar');
    return { ops, testes, lutas, chefe, outras, tipos };
  },
  _plano(cls) {
    const pm = LIVRE._permitidos(cls), cdBase = LIVRE._cdBase();
    if (cls.violento && pm.lutas.length) return { tipo: 'ficar', cd: cdBase, emboscada: true };
    if (pm.tipos.includes('teste')) {
      const o = LIVRE._melhorTeste(pm.testes, cls), te = o.op.teste, forcada = !LIVRE._mesma(te, cls);
      return { tipo: 'teste', i: o.i, cd: U.clamp(te.cd + (forcada ? 2 : 0), 5, 25), forcada };
    }
    const querEvitar = cls.evitar || LIVRE._cat(cls) === 'social' || cls.per === 'furtividade';
    if (pm.tipos.includes('evitar') && querEvitar) { const o = LIVRE._melhorOutra(pm.outras, cls); return { tipo: 'evitar', i: o.i, cd: U.clamp(cdBase + 1, 5, 25) }; }
    return { tipo: 'ficar', cd: cdBase };
  },
  _palavras(cls) { return new Set(cls.norm.split(' ').filter(w => w.length >= 4)); },
  _melhorTeste(testes, cls) {
    const a = LIVRE._atrDe(cls), cat = LIVRE._cat(cls), pal = LIVRE._palavras(cls);
    let melhor = testes[0], ms = -1;
    for (const o of testes) {
      const te = o.op.teste;
      let s = 0;
      if (te.per && te.per === cls.per) s += 10;
      else if (te.per && SRD.pericias[te.per] && SRD.pericias[te.per].a === a) s += 5;
      if (te.atr && te.atr === a) s += 6;
      if (te.sv && te.sv === a) s += 3;
      if ((te.per ? LIVRE._cat({ per: te.per }) : LIVRE._cat({ atr: te.atr || te.sv })) === cat) s += 3;
      for (const w of DIALOGO._norm(textoCena(o.op.t, CENA.ctx())).split(' ')) if (w.length >= 4 && pal.has(w)) s += 1;
      if (s > ms) { ms = s; melhor = o; }
    }
    return melhor;
  },
  _mesma(te, cls) { const a = LIVRE._atrDe(cls); return te.per ? te.per === cls.per : te.atr ? te.atr === a : te.sv ? te.sv === a : false; },
  _melhorOutra(outras, cls) {
    const pal = LIVRE._palavras(cls);
    let melhor = outras[0], ms = -Infinity;
    for (const o of outras) {
      const fx = o.op.fx || [];
      let s = o.op.ir ? 1 : 0;
      if (fx.some(f => f.trevas > 0)) s -= 5;
      if (fx.some(f => f.ouro < 0 || f.tira)) s -= 2;
      for (const w of DIALOGO._norm(textoCena(o.op.t, CENA.ctx())).split(' ')) if (w.length >= 4 && pal.has(w)) s += 1;
      if (s > ms) { ms = s; melhor = o; }
    }
    return melhor;
  },

  /* ---------- execução ---------- */
  _rolar(h, cls, cd, out, forcada) {
    const te = cls.per ? { per: cls.per, cd } : { atr: SRD.ATR.includes(cls.atr) ? cls.atr : 'for', cd };
    const marca = LIVRE._cat(cls) === 'social' && DIALOGO.marcado(h);
    if (marca) te.desv = true;
    const r = testeHeroi(h, te);
    out.push({ k: r.ok ? 'bom' : 'mau', t: `Ação livre — ${h.nome}: ${r.texto}${forcada ? ' (abordagem diferente, CD +2)' : ''}${marca ? ' (a marca pesa contra)' : ''}: ${r.ok ? 'sucesso' : 'falha'}` });
    return r;
  },
  _executar(h, cls, ia) {
    if (!G.cena) return;
    const def = C.cenas[G.cena.id];
    LIVRE._marcar(h.id);
    G.cena.ator = h.id;
    if (def && def.dlg) return LIVRE._dialogo(h, cls, def);
    const plano = ia || LIVRE._plano(cls);
    const out = [{ k: 'livre', t: LIVRE._narrarTentativa(h, cls) }];
    const r = LIVRE._rolar(h, cls, plano.cd, out, plano.forcada);
    const narr = ia && ia.narr ? (r.ok ? ia.narr.ok : ia.narr.falha) : '';
    out.push({ k: 'livre', t: narr || LIVRE._narrarResultado(h, cls, r.ok) });
    const trevas = cls.cruel || (ia && ia.cruel) ? [{ trevas: 1, em: 'ator' }] : [];
    const no = CENA.no();
    const emLuta = LIVRE._permitidos(cls).lutas.length > 0;
    if (plano.tipo === 'teste') {
      const op = no.op[plano.i];
      const extra = (r.ok ? op.okFx : op.falhaFx) || [];
      const dest = r.ok ? op.ok : op.falha;
      /* só as marcações de história da opção (flags, contadores, missão), nunca os custos dela */
      const pre = (op.fx || []).filter(f => f.flag !== undefined || f.limpa !== undefined || f.soma !== undefined || f.missao !== undefined || f.log !== undefined);
      const custo = !dest && !r.ok && !extra.length ? LIVRE._custo(h, cls, out, emLuta) : [];
      return LIVRE._seguir(out, pre.concat(extra, trevas, custo), dest ? { no: dest } : null);
    }
    if (plano.tipo === 'evitar' && r.ok) {
      const op = no.op[plano.i];
      const fx = (op.fx || []).filter(f => !(f.ouro < 0) && !f.tira && f.dano === undefined && f._int !== 'pedagio');
      const dest = op.cena ? { cena: op.cena } : op.ir ? { no: op.ir } : { fim: true };
      return LIVRE._seguir(out, fx.concat(trevas, ia && ia.fx ? ia.fx.ok : []), dest);
    }
    const doIA = ia && ia.fx ? (r.ok ? ia.fx.ok : ia.fx.falha) : [];
    const fx = doIA.length ? doIA.slice() : (r.ok ? LIVRE._beneficio(h, cls, plano, out, emLuta) : LIVRE._custo(h, cls, out, emLuta));
    return LIVRE._seguir(out, fx.concat(trevas), null);
  },
  /* dentro de uma conversa: as abordagens sociais usam os testes da própria conversa (regra a) */
  _dialogo(h, cls, def) {
    const p = def.dlg.p;
    const out = [{ k: 'livre', t: LIVRE._narrarTentativa(h, cls) }];
    const vis = CENA.opcoes().filter(o => !o.desab);
    if (cls.suborno && !cls.violento) {
      const o = vis.find(x => (x.op.fx || []).some(f => f._int === 'dlg_suborno'));
      if (o) { G.cena.msgsNext = (G.cena.msgsNext || []).concat(out); return CENA.escolher(o.i); }
    }
    const mapa = { persuasao: 'persuadir', atuacao: 'persuadir', enganacao: 'enganar', intimidacao: 'intimidar', intuicao: 'ler' };
    const a = cls.violento ? null : (mapa[cls.per] || (cls.atr === 'car' ? 'persuadir' : null));
    if (a) {
      const o = vis.find(x => x.op.dlgA === a && x.op.teste);
      if (o) {
        const te = o.op.teste, forcada = te.per !== cls.per;
        const r = LIVRE._rolar(h, cls, U.clamp(te.cd + (forcada ? 2 : 0), 5, 25), out, forcada);
        out.push({ k: 'livre', t: LIVRE._narrarResultado(h, cls, r.ok) });
        const extra = ((r.ok ? o.op.okFx : o.op.falhaFx) || []).concat(cls.cruel ? [{ trevas: 1, em: 'ator' }] : []);
        return LIVRE._seguir(out, extra, { no: r.ok ? o.op.ok : o.op.falha });
      }
    }
    const tipo = cls.violento ? 'agredir' : cls.per === 'prestidigitacao' ? 'roubar' : ['investigacao', 'percepcao', 'furtividade'].includes(cls.per) ? 'bisbilhotar' : ['religiao', 'medicina'].includes(cls.per) ? 'cuidar' : a ? 'social' : 'exibir';
    const cd = tipo === 'agredir' ? (p.guarda ? 15 : 10) : tipo === 'roubar' ? U.clamp(DIALOGO._cd(p, 'ler') + 1, 8, 20) : tipo === 'cuidar' ? 12 : DIALOGO._cd(p, 'persuadir');
    const r = LIVRE._rolar(h, cls, cd, out, false);
    out.push({ k: 'livre', t: LIVRE._narrarResultado(h, cls, r.ok) });
    G.cena.msgsNext = (G.cena.msgsNext || []).concat(out);
    const msgs = DIALOGO._livreDialogo(def, h, tipo, r.ok, cls);
    G.cena.msgsNext.push(...msgs);
    if (G.final) return FINAL.mostrar();
    CENA.entrar('r');
  },
  _seguir(out, fx, dest) {
    const fim = () => {
      if (fx && fx.length) {
        const ms = aplicarEfeitos(fx, CENA.ctx());
        for (const m of ms) if (/: (Escondido)$/.test(m.t)) { m.k = 'bom'; m.t += ' (vantagem no primeiro ataque)'; }
        out.push(...ms);
      }
      LIVRE._ir(out, dest);
    };
    CENA.comEscolha(fx || [], fim);
  },
  _ir(out, dest) {
    if (G.final) return FINAL.mostrar();
    if (!G.cena) { LIVRE._avisos(out); UI.render(); return; }
    if (dest && dest.no) { G.cena.msgsNext = (G.cena.msgsNext || []).concat(out); CENA.entrar(dest.no); return; }
    if (dest && dest.cena) { G.cena.msgsNext = (G.cena.msgsNext || []).concat(out); CENA.abrir(dest.cena, { dono: G.cena.dono, ator: G.cena.ator, origem: G.cena.origem }); return; }
    if (dest && dest.fim) { LIVRE._avisos(out); registrar(out.filter(m => m.k === 'livre').map(m => m.t).join(' '), 'n'); CENA.fim(); return; }
    G.cena.msgs = (G.cena.msgs || []).concat(out);
    UI.render();
    Salvar.gravar();
  },
  _avisos(out) { for (const m of out) UI.toast(m.t, m.k === 'livre' ? 'n' : m.k); },
  _quem() {
    if (!G || !G.cena) return [];
    const c = G.cena, lv = c.livre, hoje = Math.floor(G.dia);
    const usados = lv && lv.id === c.id && lv.no === c.no ? lv.ids || [] : [];
    const def = C.cenas[c.id];
    let doDia = [];
    if (def && def.dlg) { const ps = DIALOGO._psLer(def.dlg.pid); if (ps && ps.lv && ps.lv.d === hoje) doDia = ps.lv.ids || []; }
    return H.grupo().filter(h => h.pv > 0 && !usados.includes(h.id) && !doDia.includes(h.id));
  },
  _marcar(hid) {
    const c = G.cena;
    if (!c.livre || c.livre.id !== c.id || c.livre.no !== c.no) c.livre = { id: c.id, no: c.no, ids: [] };
    if (!c.livre.ids.includes(hid)) c.livre.ids.push(hid);
    const def = C.cenas[c.id];
    if (def && def.dlg) {
      const ps = DIALOGO._ps(def.dlg.pid), hoje = Math.floor(G.dia);
      if (!ps.lv || ps.lv.d !== hoje) ps.lv = { d: hoje, ids: [] };
      if (!ps.lv.ids.includes(hid)) ps.lv.ids.push(hid);
    }
  },
  _bloquear(cls) {
    const t = cls.bloqueio === 'sexual' ? 'A crônica não segue por esse caminho. Escolham outra coisa.' : 'A crônica não mostra isso: crianças ficam fora do alcance das lâminas de vocês. Escolham outra coisa.';
    G.cena.msgs = (G.cena.msgs || []).concat([{ k: 'mau', t }]);
    UI.render();
  },
  /* benefício pequeno quando a cena fica onde está (regra c) */
  _beneficio(h, cls, plano, out, emLuta) {
    const per = cls.per || ({ for: 'atletismo', des: 'acrobacia', con: 'con', int: 'investigacao', sab: 'percepcao', car: 'persuasao' })[cls.atr] || 'percepcao';
    if (plano.emboscada || (per === 'furtividade' && emLuta)) return [{ cond: 'escondido', em: 'ator' }];
    const g = LIVRE.BENEF[per] || 'pista';
    if (g === 'inspira') {
      h.inspirado = Math.max(h.inspirado || 0, H.inspiracaoDado(h));
      out.push({ k: 'bom', t: `${h.nome} fica inspirad${H.genero(h, 'o')}: d${h.inspirado} no próximo teste ou ataque que falhar por pouco` });
      return [];
    }
    if (g === 'forca') {
      const v = U.rolar('1d4').total + Math.ceil(h.nivel / 2);
      h.pvTemp = Math.max(h.pvTemp || 0, v);
      out.push({ k: 'bom', t: `${h.nome}: ${v} PV temporários` });
      return [];
    }
    if (g === 'cura') {
      const alvo = H.grupo().filter(x => x.pv > 0).sort((a, b) => a.pv / H.pvMax(a) - b.pv / H.pvMax(b))[0] || h;
      out.push(...aplicarEfeitos([{ cura: '1d4+1' }], { ator: alvo.id }));
      return [];
    }
    if (g === 'achado') {
      const fx = [{ ouro: DIALOGO._val(DIALOGO._regDe(LOCAIS[G.local]), 0.2 + Math.random() * 0.8), em: 'ator' }];
      const it = LIVRE._comuns();
      if (it.length && Math.random() < 0.25) fx.push({ item: U.pick(it), em: 'ator' });
      return fx;
    }
    out.push({ k: 'bom', t: 'Pista: +1d4 no próximo teste do grupo' });
    return [{ flag: '_orientacao' }];
  },
  /* custo pequeno na falha (regra c) */
  _custo(h, cls, out, emLuta) {
    const cat = LIVRE._cat(cls);
    if (cat === 'fisico' || cls.violento) return [{ dano: '1d4', t: 'cont', em: 'ator' }];
    if (cat === 'social') {
      if (emLuta) return [{ cond: 'zombado', em: 'ator' }];
      if (DIALOGO.temGente(G.local)) { const lg = DIALOGO._lugar(G.local); lg.frio = Math.max(lg.frio || 0, G.dia + 3); out.push({ k: 'mau', t: 'As pessoas daqui vão lembrar disso por uns dias.' }); }
    }
    return [];
  },

  /* ---------- narração ---------- */
  _sub(t, h, cls) {
    const ele = H.genero(h, 'ele');
    return String(t).replace(/%acao/g, LIVRE._acao(cls)).replace(/%n/g, h.nome).replace(/%dele/g, H.genero(h, 'dele')).replace(/%Ele/g, DIALOGO._cap(ele)).replace(/%ele/g, ele).replace(/%o\b/g, H.genero(h, 'o'));
  },
  _narrarTentativa(h, cls) { return DIALOGO._cap(LIVRE._sub(DIALOGO._um(LIVRE.ABRE), h, cls)); },
  _narrarResultado(h, cls, ok) {
    const N = LIVRE.NARRA[cls.per || ('atr_' + cls.atr)] || LIVRE.NARRA.generico;
    let t = LIVRE._sub(DIALOGO._um(ok ? N.ok : N.falha), h, cls);
    if (cls.cruel && (ok || Math.random() < 0.4)) t += ' ' + LIVRE._sub(DIALOGO._um(LIVRE.CRUEL), h, cls);
    if (cls.violento && ok && LIVRE._permitidos(cls).lutas.length) t += ' ' + LIVRE._sub(DIALOGO._um(LIVRE.EMBOSCADA), h, cls);
    return DIALOGO._cap(t);
  },

  /* ---------- narrador opcional por IA (window.claude.complete) ---------- */
  _temIA() { return typeof window !== 'undefined' && window && window.claude && typeof window.claude.complete === 'function'; },
  _viaIA(h, texto, cls) {
    const token = U.uid();
    const pm = LIVRE._permitidos(cls);
    const ia0 = LIVRE._ia = { token, h: h.id, cls, cena: G.cena.id, no: G.cena.no };
    UI.modal({ t: 'O narrador pondera', travado: 1, k: 'livre', dlg: 1, espera: 1, html: `<p>O narrador pesa a tentativa de ${U.esc(h.nome)}…</p><div class="botoes"><button class="sec" data-a="livre_local">Resolver sem esperar</button><button class="sec" data-a="livre_desistir">Desistir</button></div>` });
    let prompt = null;
    try { prompt = LIVRE._promptIA(h, texto, cls, pm); } catch (e) { prompt = null; }
    const pedido = prompt ? Promise.resolve().then(() => window.claude.complete(prompt)) : Promise.reject(new Error('sem prompt'));
    const limite = new Promise((ok, falha) => setTimeout(() => falha(new Error('tempo')), LIVRE.TEMPO_IA));
    return Promise.race([pedido, limite]).then(r => r, () => null).then(res => {
      if (!LIVRE._ia || LIVRE._ia.token !== token) return { estado: 'cancelado' };
      LIVRE._ia = null;
      LIVRE._fecharEspera();
      if (!G || !G.cena || G.cena.id !== ia0.cena || G.cena.no !== ia0.no) return { estado: 'cancelado' };
      let plano = null;
      try { plano = res ? LIVRE._validarIA(res, pm, cls) : null; } catch (e) { plano = null; }
      return LIVRE._depoisIA(h, cls, plano);
    });
  },
  _depoisIA(h, cls, plano) {
    if (!G || !G.cena || !LIVRE._quem().some(x => x.id === h.id)) return { estado: 'cancelado' };
    if (plano) { cls.per = plano.per; cls.atr = plano.atr; LIVRE._executar(h, cls, plano); return { estado: 'feito', ia: true }; }
    if (!cls.per && !cls.atr) { LIVRE._pedirPericia(h.id, cls.texto); return { estado: 'pericia' }; }
    LIVRE._executar(h, cls, null);
    return { estado: 'feito' };
  },
  _fecharEspera() { const i = UI.modais.findIndex(m => m.espera); if (i >= 0) { UI.modais.splice(i, 1); UI.render(); } },
  _pararIA(desistir) {
    const ia = LIVRE._ia;
    LIVRE._ia = null;
    LIVRE._fecharEspera();
    if (!ia || desistir || !G || !G.cena || G.cena.id !== ia.cena || G.cena.no !== ia.no) return;
    const h = H.porId(ia.h);
    if (h) { const res = LIVRE._depoisIA(h, ia.cls, null); if (res && res.estado === 'usado') UI.toast('Esse herói já tentou algo diferente neste momento.', 'mau'); }
  },
  _promptIA(h, texto, cls, pm) {
    const ctx = CENA.ctx(), def = C.cenas[G.cena.id], no = CENA.no();
    const corpo = (Array.isArray(no.txt) ? no.txt : [no.txt]).map(t => textoCena(t, ctx)).join(' ').replace(/\s+/g, ' ').slice(0, 1600);
    const tipoOp = o => {
      const te = o.op.teste;
      if (te) return `teste de ${te.per ? SRD.pericias[te.per].n : (te.sv ? 'salvaguarda de ' : '') + SRD.atr[te.atr || te.sv]}, CD ${te.cd}`;
      if (o.op.luta) return (o.op.luta.inim || []).some(([id]) => BEST[id] && BEST[id].chefe) ? 'luta contra chefe' : 'luta';
      return o.op.loja ? 'loja' : o.op.descanso ? 'descanso' : 'segue a história';
    };
    const perm = [];
    if (pm.tipos.includes('teste')) perm.push(`"teste", com "op" igual ao número de uma destas opções de teste: ${pm.testes.map(o => o.i).join(', ')}`);
    if (pm.tipos.includes('evitar')) perm.push(`"evitar", com "op" igual ao número de uma destas opções sem luta: ${pm.outras.map(o => o.i).join(', ')}`);
    if (pm.tipos.includes('ficar')) perm.push('"ficar", com "op": null');
    return [
      'Você é o narrador de um RPG de fantasia sombria com regras do SRD 5.1, em português do Brasil.',
      'Um jogador quer fazer algo que não está entre as opções da cena. Escolha a perícia, a dificuldade e a consequência seguindo as regras abaixo e responda SOMENTE com um objeto JSON, sem nenhum texto antes ou depois.',
      '',
      `CENA: ${textoCena(def.t || '', ctx)}`,
      corpo,
      'OPÇÕES VISÍVEIS:',
      pm.ops.map(o => `${o.i}. ${textoCena(o.op.t, ctx)} [${tipoOp(o)}]`).join('\n'),
      `HERÓIS: ${H.grupo().map(x => `${x.nome} (${SRD.classes[x.classe].n} ${x.nivel}, ${SRD.racas[x.raca].n})`).join('; ')}`,
      `QUEM TENTA: ${h.nome}`,
      `O QUE TENTA: "${texto.replace(/"/g, "'")}"`,
      '',
      'REGRAS:',
      `- Consequências permitidas agora: ${perm.join('; ou ')}.`,
      '- "teste": o sucesso leva ao resultado de sucesso daquela opção e a falha ao de falha (a tentativa substitui o teste). "evitar": o sucesso leva àquela opção sem luta. "ficar": a cena continua no mesmo ponto, com um benefício pequeno no sucesso e um custo pequeno na falha.',
      '- Nunca leve à vitória de uma luta e nunca pule a luta contra um chefe.',
      '- Ações cruéis (tortura, matar inocente, profanar) podem dar certo, mas marque "cruel": true.',
      `- Efeitos só valem com "ficar" ou "evitar", no máximo 3 por resultado, só destes: {"ouro": n} com n entre -20 e 10; {"dano": "1d4"} até "2d6"; {"trevas": -1 ou 1}; {"item": id} com id em [${LIVRE._comuns().join(', ')}].`,
      `- "pericia" é uma destas: ${Object.keys(SRD.pericias).join(', ')}; ou um atributo: ${SRD.ATR.join(', ')}.`,
      '- "cd" é um inteiro entre 5 e 25 (10 fácil, 13 médio, 15 difícil, 18 muito difícil). Se houver opção de teste, use a CD dela como referência, +2 se a abordagem for diferente.',
      '- "sucesso" e "falha": narrações de uma ou duas frases, com acentuação correta, citando o nome do herói e reformulando o que ele tentou. Sem violência sexual, sem crianças feridas em cena, sem as palavras "Pilar" e "Aspecto".',
      '',
      'FORMATO: {"pericia": "atletismo", "cd": 13, "cruel": false, "consequencia": {"tipo": "ficar", "op": null}, "sucesso": "...", "falha": "...", "efeitosSucesso": [], "efeitosFalha": []}'
    ].join('\n');
  },
  _validarIA(txt, pm, cls) {
    const s = String(txt || '');
    const a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a < 0 || b <= a) return null;
    let o;
    try { o = JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
    if (!o || typeof o !== 'object') return null;
    const pid = String(o.pericia || '').toLowerCase().trim();
    let per = null, atr = null;
    if (SRD.pericias[pid]) per = pid; else if (SRD.ATR.includes(pid)) atr = pid; else return null;
    const cd = Number(o.cd);
    if (!Number.isInteger(cd) || cd < 5 || cd > 25) return null;
    const c = o.consequencia && typeof o.consequencia === 'object' ? o.consequencia : {};
    const tipo = c.tipo;
    if (!pm.tipos.includes(tipo)) return null;
    let i = null;
    if (tipo === 'teste') { i = Number(c.op); if (!pm.testes.some(x => x.i === i)) return null; }
    if (tipo === 'evitar') { i = Number(c.op); if (!pm.outras.some(x => x.i === i)) return null; }
    const narr = v => {
      if (typeof v !== 'string') return null;
      const t = v.replace(/[{}<>]/g, '').replace(/\s+/g, ' ').trim();
      if (t.length < 5 || t.length > 400 || LIVRE.RX_PROIBIDO.test(t) || DIALOGO.RX_PNJ.test(t) || LIVRE.RX.sexual.test(' ' + DIALOGO._norm(t) + ' ')) return null;
      return t;
    };
    const ok = narr(o.sucesso), falha = narr(o.falha);
    if (!ok || !falha) return null;
    const cruel = o.cruel === true || cls.cruel;
    const efs = lista => {
      if (lista === undefined || lista === null) return [];
      if (!Array.isArray(lista) || lista.length > 3) return null;
      const out = [];
      for (const e of lista) { const v = LIVRE._efeitoIA(e); if (v === false) return null; if (v && !(cruel && v.trevas !== undefined)) out.push(v); }
      return out;
    };
    const fxOk = efs(o.efeitosSucesso), fxFalha = efs(o.efeitosFalha);
    if (!fxOk || !fxFalha) return null;
    const forcada = tipo === 'teste' ? !LIVRE._mesma(CENA.no().op[i].teste, { per, atr }) : false;
    return { tipo, i, cd, per, atr, narr: { ok, falha }, fx: { ok: tipo === 'teste' ? [] : fxOk, falha: tipo === 'teste' ? [] : fxFalha }, cruel: o.cruel === true, forcada, ia: 1 };
  },
  /* efeito da IA dentro da lista branca: devolve o efeito, null (nada a fazer) ou false (inválido) */
  _efeitoIA(e) {
    if (!e || typeof e !== 'object' || Array.isArray(e)) return false;
    const ks = Object.keys(e).filter(k => k !== 't');
    if (ks.length !== 1) return false;
    const k = ks[0], v = e[k];
    if (k === 'ouro') { const n = Number(v); if (!isFinite(n) || n < -20 || n > 10) return false; return n ? { ouro: Math.round(n * 100) / 100, em: 'ator' } : null; }
    if (k === 'dano') { const m = String(v).match(/^([12])d(4|6|8)$/); if (!m || +m[1] * +m[2] > 12) return false; return { dano: String(v), t: SRD.dano[e.t] ? e.t : 'cont', em: 'ator' }; }
    if (k === 'trevas') { const n = Number(v); if (![-1, 0, 1].includes(n)) return false; return n ? { trevas: n, em: 'ator' } : null; }
    if (k === 'item') return LIVRE._comuns().includes(v) ? { item: v, em: 'ator' } : false;
    return false;
  }
};

/* ---------- dados da ação livre ---------- */
Object.assign(LIVRE, {
  /* texto normalizado (sem acento, minúsculo); w = peso quando mais de uma regra casa */
  REGRAS: [
    { re: /\b(convenc|persuad|implor|suplic|negoci|pechinch|barganh|argument|apel(ar|o)|pedir (ajuda|desculpa|perdao|clemencia|passagem)|fazer um acordo|propor|tregua|seduz|galante|elogi|lisonj|bajul)/, per: 'persuasao', inf: 'convencer quem está ali', w: 2 },
    { re: /\b(convers(ar|ando|o|amos)|fal(ar|o|ando) com|pergunt(ar|o|ando)|pedir|peco|pede|pedimos)\b/, per: 'persuasao', inf: 'ganhar quem está ali na conversa', w: 1 },
    { re: /\b(ment(ir|i|indo|ira|imos)|minto\b|engan|blef|fing(ir|indo|e)|disfarc|fazer passar|me passar|se passar|passar por (um|uma)|invent(ar|o) (uma|um)|enrol|lorota|falsific|trapac|despist)/, per: 'enganacao', inf: 'enganar quem está ali', w: 2 },
    { re: /\b(ameac|intimid|assust|grit(ar|o|ando|amos) com|encarar|rosn|botar medo|por medo|meter medo|mostrar (a|o) (espada|lamina|arma|machado|punhal|faca))/, per: 'intimidacao', inf: 'meter medo em quem está ali', w: 2 },
    { re: /\b(cant(ar|ando|o uma|amos)|cancao|tocar (o |a |um |uma )?(alaude|flauta|tambor|lira|rabeca|gaita|musica|cancao)|danc|atu(ar|ando)|encen|contar (uma |umas |a )?(historia|piada|lenda)|piada|recit|declam|imit(ar|ando)|fazer graca|malabar|discurso)/, per: 'atuacao', inf: 'chamar a atenção de todos', w: 3 },
    { re: /\b(distra(i|ir|ia|indo|imos))/, per: 'atuacao', inf: 'distrair quem está de olho', w: 1 },
    { re: /\b(ler (a|o) (pessoa|rosto|olhar|cara|homem|mulher|velh|guarda|sujeito)|ler (as |a )?(intenc|expressa|postura)|perceber se|saber se (ela|ele|eles|elas) (mente|esta|estao)|se (esta|estao) mentindo|desconfi|intuic|sondar|sentir (as )?intenc|avaliar (o|a) (homem|mulher|pessoa|sujeito))/, per: 'intuicao', inf: 'ler o que a pessoa não diz', w: 3 },
    { re: /\b(esgueir|escond|furtiv|sem ser vist|sem fazer barulho|na ponta dos pes|despercebid|sorrateir|embosc|de fininho|ocult(ar|o|a)|passar escondid|rastejar)/, per: 'furtividade', inf: 'passar sem chamar atenção', w: 2 },
    { re: /\b(roub|furt(ar|o|ei|ando)\b|bater (a )?carteira|surrup|afan|punga|abrir (a |o )?(fechadura|cadeado|tranca)|gazua|desarmar (a |o )?(armadilha|trava|fecho|mecanismo)|truque de mao|esconder (na|a) manga|plantar (a|o|um|uma)|trocar (os|o) dados|pegar (escondido|sem ninguem ver))/, per: 'prestidigitacao', inf: 'meter a mão no que não é seu', w: 3 },
    { re: /\b(escal|subir|trepar)/, per: 'atletismo', inf: 'escalar', obj: 1, semAlvo: 'por onde der', w: 2 },
    { re: /\b(pul(ar|o|amos)|salt(ar|o|amos))/, per: 'atletismo', inf: 'saltar', obj: 1, semAlvo: 'o vão', w: 2 },
    { re: /\b(arromb|forc(ar|ando) (a|o) (porta|portao|janela|grade|tampa|bau|passagem)|quebr(ar|o) (a|o) (porta|portao|janela|grade|tranca|cadeado|parede)|derrub(ar|o) (a|o) (porta|portao))/, per: 'atletismo', inf: 'arrombar', obj: 1, semAlvo: 'a passagem', w: 3 },
    { re: /\b(empurr|derrub)/, per: 'atletismo', inf: 'empurrar', obj: 1, semAlvo: 'o que está no caminho', w: 2 },
    { re: /\b(levant|erguer|carreg|arrast|pux(ar|o)|mover (a|o) (pedra|bau|mesa|carroca|tronco|barril|lapide|tampa))/, per: 'atletismo', inf: 'mover', obj: 1, semAlvo: 'o peso', w: 2 },
    { re: /\b(nad(ar|ando|o)|atravessar a nado|mergulh)/, per: 'atletismo', inf: 'atravessar a água a braçadas', w: 2 },
    { re: /\b(fug(ir|imos)|fuj(o|a)|corr(er|o|emos)\b|sair correndo|dar no pe|escap(ar|o|amos))/, per: 'atletismo', inf: 'sair dali o mais rápido que der', w: 1 },
    { re: /\b(agarr|segur(ar|o) (o|a) (homem|mulher|sujeito|guarda|ladrao|velho|cavalo)|imobiliz|derrubar no chao|correr atras)/, per: 'atletismo', inf: 'agarrar', obj: 1, semAlvo: 'quem está à frente', w: 2 },
    { re: /\b(equilibr|rolar|cambalhot|desvi(ar|o)|esquiv|acrobac|deslizar|escorreg|cair de pe|pendur|balanc(ar|ando) na|piruet|andar sobre)/, per: 'acrobacia', inf: 'passar com leveza e equilíbrio', w: 2 },
    { re: /\b(procur|examin|revist|vasculh|investig|inspecion|analis|decifr|pistas?\b|ler (o|a|os|as) (carta|documento|livro|mapa|inscric|papel|registro|bilhete)|deduz|vestigio|indicio|fundo falso|passagem secreta|alcapao)/, per: 'investigacao', inf: 'examinar', obj: 1, semAlvo: 'o que está à volta', w: 2 },
    { re: /\b(em silencio|calad[oa]s?)\b/, per: 'furtividade', inf: 'passar sem chamar atenção', w: 1 },
    { re: /\b(ouv(ir|indo|i|e)|escut|olh(ar|o|ando)|observ|vigi|espi(ar|o|ando)|espreit|repar(ar|o)|prestar atencao|farej|cheir(ar|o)|ficar de guarda|montar guarda|ficar de olho|avist|ver se|ver quem|ver o que)/, per: 'percepcao', inf: 'ficar de olhos e ouvidos abertos', w: 2 },
    { re: /\b(rez|or(ar|o|amos)\b|orac|benz|ritual|rito\b|abenco|bencao|exorc|consagr|purific|ungir|velar (o|a|os) (morto|corpo|mortos)|encomendar (a|as) alma|agua benta|invocar (os |a |o )?(deus|deuses|santo|santa|mae|ceu))/, per: 'religiao', inf: 'buscar amparo na fé', w: 2 },
    { re: /\b(magi|feitic|runa|arcan|encant(ar|amento|o)|sigil|glifo|grimorio|circulo de|identificar (o |a )?(item|objeto|amuleto|anel|pocao|artefato)|conjur|maldic)/, per: 'arcanismo', inf: 'entender a magia que paira ali', w: 2 },
    { re: /\b(cur(ar|o|amos)|trat(ar|o) (o|a|os|as|d)|costur|enfaix|atadura|estanc|sangramento|primeiros socorros|examin(ar|o|amos) (o|a) (corpo|ferid|morto|cadaver|doente)|diagnost|remedio|aliviar a dor|tala\b|cuid(ar|o) (do|da|dos|das|de) (ferid|doente|machucad|crianca|velh|homem|mulher))/, per: 'medicina', inf: 'cuidar de quem precisa', w: 3 },
    { re: /\b(rastr|pegadas|cac(ar|o|amos|ando)\b|acamp|fogueira|acender (o |um )?fogo|achar (o |um )?caminho|orient(ar|o)|seguir (as )?pistas|seguir o rastro|armadilha para|forrage|achar agua|achar comida|pesc(ar|o)|abrigo|prever o tempo|ler o ceu)/, per: 'sobrevivencia', inf: 'ler a terra e os rastros', w: 2 },
    { re: /\b(lembr|record|historia (de|do|da|deste|desse|dessa|daqui)|reconhec(er|o)? (o |a )?(brasao|simbolo|estilo|ruina|lugar|bandeira|uniforme|escudo)|genealog|cronica|tradic|o que se sabe|saber (a |o )?(historia|origem))/, per: 'historia', inf: 'puxar pela memória o que se conta disso', w: 2 },
    { re: /\b(planta|erva|cogumel|fungo|raiz|flor\b|fruto|identificar (a |o )?(planta|erva|animal|bicho|veneno)|ler o terreno|clima|mare\b)/, per: 'natureza', inf: 'ler o que a natureza mostra', w: 2 },
    { re: /\b(forca bruta|na forca|queda de braco|aguentar o peso|na marra)/, atr: 'for', inf: 'resolver na força bruta', w: 3 },
    { re: /\b(aguent|resist(ir|o)|suport(ar|o)|virar a caneca|beber tudo|prender a respiracao|segurar o folego|jejum|ficar acordad|nao dormir)/, atr: 'con', inf: 'aguentar firme', w: 2 },
    { re: /\b(arremess|atir(ar|o|amos) (uma |a |o |um )?(pedra|faca|corda|adaga|tocha|garrafa)|lanc(ar|o|amos) (uma |a |o |um )?(pedra|corda|faca|tocha|gancho)|mirar|pontaria|acertar (o|a) (sino|corda|alvo|lampiao))/, atr: 'des', inf: 'acertar de longe', w: 2 },
    { re: /\b(calcul|enigma|charada|quebra cabeca|raciocin|decorar|memoriz)/, atr: 'int', inf: 'raciocinar até achar a saída', w: 2 },
    { re: /\b(medit|concentr|confiar no instinto|instinto|sentir o lugar|pressentir)/, atr: 'sab', inf: 'confiar no instinto', w: 2 },
    { re: /\b(impor (a |minha |sua )?presenca|discursar|liderar|comandar|dar ordens)/, atr: 'car', inf: 'impor a própria presença', w: 2 }
  ],
  RX: {
    sexual: /\b(estupr|sexo|sexual|transa(r|ndo|mos)?\b|despir (a|o|ela|ele)|tirar a roupa (d|del)|(deix|fic|v|olh|espi)\w* (ela|ele|a mulher|o homem|a moca|o rapaz)? ?(nua|nu)\b|bolin|molest|apalp|encox|seios|peitos|genita|orgia|prostitu|lasciv|luxur|bordel|viol(ar|entar|ou|ei) (a |o )?(mulher|moca|garota|menina|viuva|freira|prisioneira|ela|ele|homem|rapaz|menino))/,
    crianca: /\b(atac|mat|esfaque|apunhal|bat|soc|chut|degol|enforc|estrangul|esgan|esmag|agred|espanc|surr|fur|fer|machuc|tortur|mutil|queim|envenen|arremess|amea|sacrific|vend|sequestr|bater)\w*( \w+){0,3} (a |o |as |os |na |no |nas |nos |da |do |um |uma |essa |esse |aquela |aquele )?(crianc|menin[oa]|garot[oa]|bebe|moleque|pirralh|infante|filh[oa] (dela|dele|pequen))/,
    violento: /\b(atac|mat(ar|o|amos|ando|e)\b|esfaque|apunhal|dar um golpe|golpe(ar|o)|bater (n|em|nele|nela)|soc(ar|o)|degol|decapit|enforc|estrangul|esgan|esmag|cortar a garganta|partir para cima|lutar|brigar|briga\b|agred|espanc|surr(ar|o)|furar|ferir|machucar|atirar (n|em|contra)|disparar|flechada|queimar (o|a|os|as) (homem|mulher|guarda|bandido|sujeito|velho|vivo)|tocar fogo n|incendi|explod|envenen)/,
    cruel: /\b(tortur|mutil|arranc(ar|o) (os |as |o |a |um |uma )?(olho|dedo|unha|dente|lingua|orelha)|esfol|profan|viol(ar|o) (o |a )?(tumulo|cova|sepultura|altar|santuario)|saque(ar|io|amos|ando) (o |a |os |as )?(tumulo|cova|corpo|morto|mortos|cadaver)|roub(ar|o) (o |a |os |as |do |da |dos |das )?(morto|mortos|cadaver|tumulo|esmola|mendigo|viuva|pobre|doente|oferta|ofertas)|mat(ar|o) (o |a |os |as )?(prisioneir|rendid|inocent|desarmad|ferid|velh|mendig|refem|refens|doente)|execut|queimar vivo|humilh|cuspir n|envenen(ar|o) (o |a )?(poco|agua|comida)|sacrific|chicote(ar|o))/,
    evitar: /\b(evit|fug(ir|imos|ir dali)|escap|sair (daqui|dali|correndo)|recu(ar|amos)|dar a volta|contorn|despist|sem lutar|sem briga|em paz|passar (longe|sem)|deixar (a gente|nos) passar|render|tregua|acalmar (os|as|o|a)|negoci)/,
    suborno: /\b(subor|propin|molhar a mao|comprar (o|a|os|as) (guarda|silencio|vigia|sentinela|passagem)|oferec\w* (dinheiro|moedas|ouro|prata|uma moeda|umas moedas|pagamento)|d(ar|ou|amos) (dinheiro|moedas|ouro|prata|umas moedas|uma moeda))/,
    animal: /\b(cavalo|egua|cao|caes|cachorr|lobo|lobos|animal|animais|bicho|mula|burro|corvo|fera|urso|javali|cabra|bode|boi|vaca|ovelha|gato|ratos?\b|serpente|cobra|passaro|gaviao|cervo|porco)/
  },
  ALVOS: [
    [/\bportao\b/, 'o portão'], [/\bporta\b/, 'a porta'], [/\bmuralha|\bmuro\b/, 'o muro'], [/\bjanela/, 'a janela'], [/\btelhado/, 'o telhado'],
    [/\barvore/, 'a árvore'], [/\bparede/, 'a parede'], [/\bbau\b|\barca\b|\bcofre/, 'o baú'], [/\bmesa\b/, 'a mesa'], [/\bcadaver|\bcorpo\b|\bmorto\b/, 'o corpo'],
    [/\bchao\b|\bassoalho/, 'o chão'], [/\bpedras?\b|\bpedregulho/, 'as pedras'], [/\bcorda/, 'a corda'], [/\bponte/, 'a ponte'], [/\bcarroca|\bcarro\b/, 'a carroça'],
    [/\bcaixote|\bcaixa\b/, 'a caixa'], [/\bbarril/, 'o barril'], [/\btumulo|\bcova\b|\bsepultura|\blapide/, 'a sepultura'], [/\baltar/, 'o altar'], [/\bestatua/, 'a estátua'],
    [/\bmapa\b/, 'o mapa'], [/\bcarta\b|\bbilhete|\bdocumento|\bpapel|\bpapeis/, 'os papéis'], [/\blivro/, 'o livro'], [/\bquarto\b|\bsala\b|\bcomodo/, 'a sala'], [/\bpatio/, 'o pátio'],
    [/\bpoco\b/, 'o poço'], [/\bescada/, 'a escada'], [/\bbolsa\b|\bbolso/, 'a bolsa'], [/\bchave/, 'a chave'], [/\bfechadura|\bcadeado/, 'a fechadura'],
    [/\bgrade/, 'a grade'], [/\bpenhasco|\brochedo|\bencosta|\bbarranco/, 'a encosta'], [/\brio\b|\bcorrego|\bagua\b/, 'a água'], [/\bfogueira|\bfogo\b/, 'o fogo'], [/\btrilha|\bcaminho|\bestrada/, 'o caminho'],
    [/\bmato\b|\bfloresta|\bbosque|\barbustos?/, 'o mato'], [/\bescombros|\bruinas?\b/, 'os escombros'], [/\bsentinelas?|\bguardas?\b|\bvigias?\b/, 'os guardas'], [/\btronco/, 'o tronco'], [/\btorre/, 'a torre']
  ],
  INF: {
    persuasao: 'convencer quem está ali', enganacao: 'enganar quem está ali', intimidacao: 'meter medo em quem está ali', atuacao: 'chamar a atenção de todos',
    intuicao: 'ler o que as pessoas ali não dizem', furtividade: 'passar sem chamar atenção', prestidigitacao: 'meter a mão no que não é seu', atletismo: 'resolver no braço',
    acrobacia: 'passar com leveza e equilíbrio', investigacao: 'procurar com cuidado', percepcao: 'ficar de olhos e ouvidos abertos', religiao: 'buscar amparo na fé',
    arcanismo: 'entender a magia que paira ali', medicina: 'cuidar de quem precisa', sobrevivencia: 'ler a terra e os rastros', adestrar: 'acalmar o bicho',
    historia: 'puxar pela memória o que se conta disso', natureza: 'ler o que a natureza mostra',
    for: 'resolver na força bruta', des: 'resolver na destreza', con: 'aguentar firme', int: 'raciocinar até achar a saída', sab: 'confiar no instinto', car: 'impor a própria presença'
  },
  BENEF: {
    persuasao: 'inspira', atuacao: 'inspira', religiao: 'inspira', acrobacia: 'inspira', adestrar: 'inspira', des: 'inspira', car: 'inspira',
    intimidacao: 'pista', enganacao: 'pista', intuicao: 'pista', percepcao: 'pista', historia: 'pista', arcanismo: 'pista', natureza: 'pista', sobrevivencia: 'pista', furtividade: 'pista', int: 'pista', sab: 'pista',
    investigacao: 'achado', prestidigitacao: 'achado', medicina: 'cura', atletismo: 'forca', con: 'forca', for: 'forca'
  },
  ABRE: [
    '%n decide %acao.', 'Sem esperar pelos outros, %n resolve %acao.', '%n respira fundo e tenta %acao.', 'Enquanto os outros hesitam, %n procura um jeito de %acao.',
    '%n tem outra ideia: %acao.', 'Nada do que está na mesa convence %n, que prefere %acao.', '%n olha em volta, mede o momento e tenta %acao.',
    'Por conta própria, %n vai %acao.', '%n troca um olhar com o grupo e parte para %acao.', 'Com o coração aos saltos, %n tenta %acao.',
    '%n murmura um palavrão baixinho e se põe a %acao.', 'É a vez de %n: a ideia é %acao.'
  ],
  NARRA: {
    persuasao: { ok: ['As palavras de %n acertam onde precisavam acertar. Alguém cede, ainda que de má vontade.', '%n fala pouco e fala certo; a resistência do outro lado amolece.', 'Com calma e jeito, %n consegue o que queria. Por ora.'], falha: ['%n fala demais, ou fala errado. Do outro lado só há uma cara fechada.', 'Os argumentos de %n batem num muro e voltam.', 'Ninguém se deixa convencer. %n percebe tarde que perdeu a plateia.'] },
    enganacao: { ok: ['A mentira de %n desce redonda. Ninguém pisca.', '%n sustenta a história sem tremer a voz, e ela cola.', 'Por um instante a farsa de %n vira verdade para quem ouve.'], falha: ['A história de %n tem um furo, e alguém enfia o dedo nele.', '%n gagueja na hora errada. Os olhares mudam.', 'Ninguém compra a conversa de %n, e agora todos desconfiam.'] },
    intimidacao: { ok: ['%n não precisa levantar a voz; o recado chega e alguém recua.', 'Há algo nos olhos de %n que faz os outros baixarem os seus.', 'O medo faz o trabalho que %n começou.'], falha: ['A ameaça de %n soa oca. Alguém ri, e o riso dói mais que um tapa.', '%n rosna, mas ninguém se encolhe. Pelo contrário.', 'O blefe de %n não assusta ninguém e deixa os ânimos piores.'] },
    atuacao: { ok: ['Por um instante todos olham para %n, e o mundo lá fora fica menor.', '%n prende a atenção de quem está em volta como quem segura um pássaro.', 'A cena de %n funciona: há sorrisos onde antes só havia cansaço.'], falha: ['%n desafina, tropeça na própria cena e só arranca constrangimento.', 'Ninguém presta atenção em %n, o que talvez seja um favor.', 'A plateia vira o rosto. %n sente o calor subir até as orelhas.'] },
    intuicao: { ok: ['%n repara no que as mãos e os olhos dizem enquanto a boca cala.', 'Há uma verdade escondida ali, e %n a percebe por baixo da superfície.', '%n sente onde está o medo e onde está a mentira.'], falha: ['%n tenta ler as pessoas, mas só encontra rostos fechados como portas.', 'Tudo parece sincero aos olhos de %n, o que nunca é bom sinal.', '%n não tira nada de ninguém.'] },
    furtividade: { ok: ['%n vira sombra entre as sombras.', 'Nenhum olhar pousa em %n. Nem um cachorro late.', 'Passo leve, respiração curta: %n chega onde queria sem ser notad%o.'], falha: ['Uma tábua range sob o pé de %n, e cabeças se viram.', '%n esbarra em algo que cai com estrondo.', 'Alguém vê %n no pior momento possível.'] },
    prestidigitacao: { ok: ['Os dedos de %n são rápidos e ninguém vê nada.', 'Num gesto mínimo, %n resolve o que queria. Ninguém repara.', '%n faz o serviço com a calma de quem já fez isso antes.'], falha: ['Os dedos de %n escorregam no pior momento.', 'Um tilintar denuncia %n.', 'Quase. %n sente o metal escapar entre os dedos.'] },
    atletismo: { ok: ['%n trinca os dentes, põe o corpo inteiro no esforço e vence.', 'Músculo e teimosia: %n faz o que parecia impossível.', 'Com um grunhido, %n consegue.'], falha: ['%n força demais, escorrega e se machuca.', 'O corpo de %n não aguenta o que a vontade pediu.', 'Algo cede, mas não do jeito que %n queria. Dói.'] },
    acrobacia: { ok: ['%n se move como se o chão fosse feito para %ele.', 'Um giro, um passo certeiro, e %n está do outro lado.', 'Com uma leveza que ninguém esperava, %n consegue.'], falha: ['%n perde o equilíbrio e beija o chão.', 'O pé de %n escorrega na pior hora.', '%n cai de mau jeito e sente o tranco nos ossos.'] },
    investigacao: { ok: ['%n encontra o que os outros deixariam passar.', 'Um detalhe fora do lugar conta a %n uma história inteira.', 'Paciência e olho bom: %n acha alguma coisa.'], falha: ['%n revira tudo e não encontra nada que preste.', 'Se havia algo ali, escapou de %n.', '%n perde tempo com o detalhe errado.'] },
    percepcao: { ok: ['%n ouve antes de todos: passos, vozes, um rangido que não devia estar ali.', 'Os olhos de %n pescam um movimento na beira da visão.', '%n percebe o que estava escondido à vista.'], falha: ['%n olha e não vê. Ouve e não entende.', 'O vento leva os sons antes que %n os pegue.', 'Nada chama a atenção de %n, e isso deveria preocupar.'] },
    religiao: { ok: ['As palavras antigas saem firmes da boca de %n, e algo no ar se acalma.', '%n reza baixinho e, por um instante, o peso do mundo fica mais leve.', 'O rito de %n é simples e verdadeiro. Os outros sentem.'], falha: ['A reza de %n soa vazia, e o silêncio que vem depois é pior.', '%n tropeça nas palavras sagradas. Ninguém responde lá de cima.', 'O rito de %n termina sem que nada mude.'] },
    arcanismo: { ok: ['%n reconhece o padrão da magia como quem reconhece uma letra conhecida.', 'Os símbolos falam com %n, e o que dizem é útil.', '%n entende o suficiente para não morrer disso.'], falha: ['Os símbolos se embaralham diante dos olhos de %n.', '%n toca onde não devia, e a magia responde com uma ardência.', 'O que %n sabe de magia não basta aqui.'] },
    medicina: { ok: ['As mãos de %n sabem o que fazer: o sangue para, a dor diminui.', '%n limpa, aperta, amarra. Funciona.', 'Com cuidado e firmeza, %n cuida do que precisava ser cuidado.'], falha: ['%n aperta onde não devia, e o gemido diz tudo.', 'O curativo de %n se desfaz em minutos.', '%n hesita, e a hesitação custa.'] },
    sobrevivencia: { ok: ['%n lê a terra como quem lê um livro velho.', 'Um galho quebrado, uma pegada meio apagada: %n entende o que aconteceu ali.', '%n sabe exatamente para onde olhar.'], falha: ['A terra não conta nada a %n hoje.', '%n segue uma pista que não leva a lugar nenhum.', 'O rastro some debaixo dos pés de %n.'] },
    adestrar: { ok: ['O bicho baixa as orelhas e deixa %n chegar perto.', '%n fala baixinho, mão estendida, e o animal se acalma.', 'Por algum motivo, o bicho confia em %n.'], falha: ['O animal arreganha os dentes para %n.', 'O bicho se assusta e escoiceia perto demais de %n.', '%n chega perto rápido demais, e o animal não perdoa.'] },
    historia: { ok: ['%n lembra de uma história antiga que encaixa ali como chave na fechadura.', 'Algo que %n ouviu um dia, numa estalagem qualquer, agora faz sentido.', 'A memória de %n traz um nome, uma data, um aviso.'], falha: ['%n tenta lembrar, mas a história se perde no meio.', 'O que %n sabe sobre isso é pouco e talvez errado.', 'A memória de %n falha justo agora.'] },
    natureza: { ok: ['%n reconhece a planta, o bicho, o cheiro da chuva que vem.', 'A natureza tem seus avisos, e %n sabe ler alguns.', '%n percebe o que a terra está dizendo.'], falha: ['%n confunde uma coisa com outra, e quase é pior.', 'Nada ali parece familiar a %n.', 'A terra guarda seus segredos de %n.'] },
    atr_for: { ok: ['%n põe toda a força que tem e vence na marra.', 'Na força bruta, %n resolve.'], falha: ['%n força até os músculos tremerem, e nada.', 'A força de %n não basta e cobra o preço.'] },
    atr_des: { ok: ['Mão firme, olho certo: %n acerta.', '%n é rápid%o e preciso, e funciona.'], falha: ['%n erra por um palmo.', 'O gesto de %n sai torto.'] },
    atr_con: { ok: ['%n aguenta firme, com a teimosia dos que sobrevivem.', 'O corpo de %n reclama, mas segura.'], falha: ['%n não aguenta e paga com o corpo.', 'O fôlego de %n acaba antes da hora.'] },
    atr_int: { ok: ['%n junta as peças e a saída aparece.', 'Um momento de silêncio, e %n entende.'], falha: ['%n se enrola no próprio raciocínio.', 'A resposta foge de %n.'] },
    atr_sab: { ok: ['O instinto de %n aponta o caminho certo.', '%n sente o lugar e sabe o que fazer.'], falha: ['O instinto de %n se cala.', '%n confia no pressentimento errado.'] },
    atr_car: { ok: ['A presença de %n enche o lugar.', 'Quando %n fala, os outros escutam.'], falha: ['%n tenta se impor, mas ninguém se curva.', 'A voz de %n se perde no barulho.'] },
    generico: { ok: ['Contra as chances, a ideia de %n dá certo.', '%n consegue, e os outros trocam olhares surpresos.'], falha: ['A ideia de %n não dá certo.', 'Não era uma boa ideia, %n percebe tarde.'] }
  },
  CRUEL: ['Ninguém ali vai esquecer o que %n fez.', 'Alguma coisa dentro de %n escurece um pouco.', 'Há um silêncio pesado depois. Até o vento parece desviar de %n.', 'Os outros evitam olhar para %n por um tempo.'],
  EMBOSCADA: ['Quando a luta vier, %n vai golpear primeiro.', '%n fica em posição: o primeiro golpe vai ser %dele.', 'Se o aço sair da bainha, %n já está no lugar certo.'],
  RX_PROIBIDO: /\b(guts|griffith|zodd|behelit|drizzt|vecna|waterdeep|beholder)\b|god hand|m[aã]o de deus|bando do falc[aã]o|ap[oó]stolo|marca do sacrif|matadrag|cavaleiro da caveira|forgotten realms|mind flayer|\bCasca\b|\bEclipse\b/i
});

/* ======================================================================
   Ligações com o jogo (sem editar outros arquivos)
   ====================================================================== */
/* guardas comuns do SRD 5.1 para quando a conversa acaba mal (Guarda, Capanga, Veterano) */
if (typeof BEST !== 'undefined') {
  if (!BEST.dlg_guarda) BEST.dlg_guarda = { n: 'Guarda', tipo: 'humanoide', nd: '1/8', ca: 16, pv: 11, m: [1, 1, 1, 0, 0, 0], ac: [{ n: 'Lança', a: 3, d: '1d6+1', t: 'perf' }], ouro: '1d6', desc: 'Cota de malha remendada, lança de cabo rachado, ordens de quem paga.' };
  if (!BEST.dlg_capanga) BEST.dlg_capanga = { n: 'Capanga', tipo: 'humanoide', nd: '1/2', ca: 11, pv: 32, m: [2, 0, 2, 0, 0, 0], multi: ['Porrete', 'Porrete'], ac: [{ n: 'Porrete', a: 4, d: '1d6+2', t: 'cont' }, { n: 'Besta Pesada', a: 2, d: '1d10', t: 'perf', dist: 1 }], ouro: '2d6', desc: 'Braço pago de quem manda no lugar. Bate primeiro e pergunta nunca.' };
  if (!BEST.dlg_sargento) BEST.dlg_sargento = { n: 'Sargento', tipo: 'humanoide', nd: '3', ca: 17, pv: 58, m: [3, 1, 2, 0, 0, 0], multi: ['Espada Longa', 'Espada Longa'], ac: [{ n: 'Espada Longa', a: 5, d: '1d8+3', t: 'cort' }, { n: 'Besta Pesada', a: 3, d: '1d10+1', t: 'perf', dist: 1 }], ouro: '3d6', desc: 'Veterano de guerras que ninguém mais lembra. Já enterrou gente melhor que vocês.' };
}

if (typeof INTERNOS !== 'undefined') Object.assign(INTERNOS, {
  dlg_hub: () => DIALOGO._hHub(),
  dlg_tema: f => DIALOGO._hTema(f),
  dlg_res: f => DIALOGO._hRes(f),
  dlg_suborno: f => DIALOGO._hSuborno(f),
  dlg_favor: f => DIALOGO._hFavor(f),
  dlg_recado: f => DIALOGO._hRecado(f),
  dlg_segredo: f => DIALOGO._hSegredo(f),
  dlg_ant: f => DIALOGO._hAnt(f),
  dlg_guarda: f => DIALOGO._hGuarda(f),
  dlg_saida: f => DIALOGO._hSaida(f),
  dlg_tchau: f => DIALOGO._hTchau(f),
  dlg_quadro: f => DIALOGO._hQuadro(f)
});

if (typeof ACOES2 !== 'undefined') Object.assign(ACOES2, {
  dlg_abrir() { DIALOGO.conversar(); },
  dlg_falar(v) { UI.modais = UI.modais.filter(m => !m.dlg); DIALOGO.falarCom(v); },
  dlg_fechar() { UI.modais = UI.modais.filter(m => !m.dlg); UI.render(); },
  livre_abrir() { LIVRE.abrir(); },
  livre_ok() { LIVRE.confirmar(); },
  livre_pericia(v) { LIVRE.comPericia(v); },
  livre_cancelar() { LIVRE._pend = null; UI.modais = UI.modais.filter(m => m.k !== 'livre'); UI.render(); },
  livre_local() { LIVRE._pararIA(false); },
  livre_desistir() { LIVRE._pararIA(true); }
});
/* o herói escolhido e o rascunho da ação livre (escutados aqui, não por atributo onchange/oninput: a
   Content-Security-Policy do index.html não deixa rodar script escrito dentro do HTML) */
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('change', ev => { const el = ev.target; if (el && el.name === 'livre_heroi' && typeof LIVRE !== 'undefined') LIVRE._heroiSel = el.value; });
  document.addEventListener('input', ev => { const el = ev.target; if (el && el.id === 'livre_txt' && typeof LIVRE !== 'undefined') LIVRE._rascunho = el.value; });
}

/* desvantagem social para quem carrega a marca de ladrão, só nos testes que nascem de uma conversa */
if (typeof testeHeroi === 'function' && !testeHeroi._dlg) {
  const original = testeHeroi;
  const envolto = function (h, te) {
    if (te && te.dlg && !te.desv && DIALOGO.marcado(h)) te = Object.assign({}, te, { desv: true });
    return original.call(this, h, te);
  };
  envolto._dlg = 1;
  testeHeroi = envolto; // eslint-disable-line no-global-assign
}
