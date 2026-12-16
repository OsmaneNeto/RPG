#!/usr/bin/env node
/* Teste dos ermos (js/ermos.js): pontos gerados por semente e acontecimentos do campo.
   Carrega o jogo num vm como o tools/smoke.js (mesma ordem, tools/ordem.js), acrescenta js/ermos.js se faltar,
   cria uma crônica e confere: terra e região certas, distâncias mínimas, JSON puro e save pequeno,
   determinismo de ERMOS.restaurar, regra das 2 opções em todo nó, destinos e efeitos válidos,
   visitas a todos os pontos (3 rodadas, com estados), 300 eventos de campo, explorar e ida e volta do save.
   Uso: node tools/teste_ermos.js [--rapido] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const RAPIDO = process.argv.includes('--rapido');

/* ---- ambiente falso (o mesmo do smoke, com um pouco mais de DOM para o mapa novo) ---- */
const noop = () => {};
const ctx2d = new Proxy({}, { get: (t, k) => (k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : k === 'createRadialGradient' || k === 'createLinearGradient' || k === 'createPattern' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 10 }) : k === 'getImageData' ? () => ({ data: new Uint8ClampedArray(4) }) : noop), set: () => true });
const elemento = () => ({ getContext: () => ctx2d, style: {}, dataset: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, appendChild: noop, remove: noop, click: noop, insertAdjacentHTML: noop, addEventListener: noop, removeEventListener: noop, setAttribute: noop, querySelector: () => null, querySelectorAll: () => [], focus: noop, getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h || ''; } });
const armazenamento = new Map();
const sandbox = {
  console, setTimeout: f => { f(); return 0; }, clearTimeout: noop, Math, JSON, Date,
  document: { getElementById: () => elemento(), querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, createElement: elemento, body: elemento(), readyState: 'complete' },
  window: { addEventListener: noop, scrollTo: noop, devicePixelRatio: 1 },
  localStorage: { get length() { return armazenamento.size; }, key: i => [...armazenamento.keys()][i], getItem: k => armazenamento.get(k) || null, setItem: (k, v) => armazenamento.set(k, String(v)), removeItem: k => armazenamento.delete(k) },
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  btoa: s => Buffer.from(s, 'binary').toString('base64'), atob: s => Buffer.from(s, 'base64').toString('binary'),
  Blob: function () {}, URL: { createObjectURL: () => '' }, FileReader: function () {}
};
sandbox.window.document = sandbox.document;
const ctx = vm.createContext(sandbox);
const carregar = f => vm.runInContext(fs.readFileSync(path.join(RAIZ, f), 'utf8'), ctx, { filename: f });
const ORDEM = require('./ordem');
const carregados = [];
for (const n of ORDEM.todos()) {
  try { carregar('js/' + n + '.js'); carregados.push(n); } catch (e) { console.log(`AVISO: js/${n}.js não carregou (${String(e.message).split('\n')[0]})`); }
}
if (!carregados.includes('ermos')) carregar('js/ermos.js');

let falhas = 0, avisos = 0;
const falha = msg => { falhas++; if (falhas <= 60) console.log('FALHA:', msg); };
const aviso = msg => { avisos++; if (avisos <= 30) console.log('AVISO:', msg); };
const ok = (c, msg) => { if (!c) falha(msg); };
const tenta = (rot, fn) => { try { return fn(); } catch (e) { falha(`exceção em ${rot}: ${String(e.stack).split('\n').slice(0, 4).join(' | ')}`); return undefined; } };

/* substitutos do que pode ainda não existir */
vm.runInContext(`
  if (typeof registrarLocalDin !== 'function') this.registrarLocalDin = function (id, def) { def.din = 1; LOCAIS[id] = def; G.locaisDin = G.locaisDin || {}; G.locaisDin[id] = def; return def; };
  if (!SRD.itens.racao) SRD.itens.racao = { n: 'Ração de viagem', k: 'consumivel', $: 0.5, desc: 'Comida seca para um dia.' };
  UI.render = function () {};
  UI.toast = function () {};
  UI.modal = function (m) { UI.modais.push(m); if (typeof m.html === 'function') m.html(); };
  UI.escolherHeroi = function (t, te, cb, lista) { const g = lista || H.grupo(); cb(g[Math.floor(Math.random() * g.length)].id); };
  if (typeof LOJA !== 'undefined') LOJA.abrir = function () {};
`, ctx);
const R = vm.runInContext('({ SRD, BEST, LOCAIS, REGIOES, TERRENO: typeof TERRENO !== "undefined" ? TERRENO : null, C, CRI, CB, GER, H, U, UI, CENA, MAPA, MAS, Salvar, ERMOS, novoJogo, moverGrupo, passarDias, autoNivel, get G() { return G; } })', ctx);
ok(R.ERMOS && typeof R.ERMOS.gerar === 'function', 'ERMOS carregado');

/* ---- combate automático (o mesmo do smoke, resumido) ---- */
function autoTurno() {
  const st = R.G.combate; const h = R.H.porId(st.aguardando); const ids = R.CB.acoes(h).map(a => a.id);
  const inim = R.CB.inimAtivos(); const alvo = inim[Math.floor(Math.random() * inim.length)];
  if (!alvo) return R.CB.executar(h, { id: 'fim' });
  if (ids.includes('ataque_extra')) return R.CB.executar(h, { id: 'ataque_extra', alvo: alvo.uid });
  if (ids.includes('atacar')) return R.CB.executar(h, { id: 'atacar', alvo: alvo.uid, opc: {} });
  if (ids.includes('rajada')) return R.CB.executar(h, { id: 'rajada', alvo: alvo.uid });
  if (ids.includes('magia')) { const ms = R.H.magiasDisponiveis(h).filter(m => ['ataque', 'save', 'auto'].includes(R.SRD.magias[m].tipo) && R.CB.podeConjurar(h, m, false).ok); if (ms.length) { const m = ms[0]; return R.CB.executar(h, { id: 'magia', magia: m, nivel: R.SRD.magias[m].nv, alvos: [alvo.uid], alvo: alvo.uid }); } }
  return R.CB.executar(h, { id: 'fim' });
}
function novoGrupo(n, nivel) {
  if (!R.G) R.novoJogo([R.CRI.aleatorio()], { nome: 'base' });   /* autoNivel registra no diário: precisa de uma crônica */
  const hs = [];
  for (let i = 0; i < n; i++) { const h = R.CRI.aleatorio(); if (nivel > 1 && R.autoNivel) R.autoNivel(h, nivel); hs.push(h); }
  R.novoJogo(hs, { nome: 'teste dos ermos' });
  return hs;
}

/* ---- regras das cenas (as do tools/validar.js, aplicadas às cenas dinâmicas) ---- */
const MARCADOR = /^(lider|ator|dono|grupo|n|voces|Voces|m|s|estao|sao|tem|dia|ouro)$|^(ator|dono|lider)\.(o|ele|dele|classe|raca)$/;
const PROIBIDOS = ['Pilar', 'Aspecto', 'Guts', 'Griffith', 'Casca', 'Zodd', 'God Hand', 'Mão de Deus', 'Behelit', 'Eclipse', 'Bando do Falcão', 'Apóstolo', 'Marca do Sacrifício', 'Matadragões', 'Cavaleiro da Caveira', 'Forgotten Realms', 'Waterdeep', 'Drizzt', 'Beholder', 'Mind Flayer', 'Vecna', 'undefined', 'NaN', '[object', 'null'];
const PRIM = ['flag', 'limpa', 'soma', 'missao', 'ouro', 'xp', 'item', 'tira', 'dano', 'cura', 'cond', 'trevas', 'rep', 'sino', 'descobre', 'viajar', 'dias', 'dom', 'aspecto', 'imp', 'aliado', 'semAliado', 'pessoal', 'log', 'mata', 'descanso', 'final', '_int'];
const INTS = ['ermos', 'ermos_descer', 'ermos_ver'];
const DADO = /^(\d+d\d+([+-]\d+)?|\d+)$/;
const vistas = new Set();
let nNos = 0, nOps = 0;
const textos = [];
function confereTexto(t, onde) {
  if (typeof t !== 'string') { falha(`${onde}: texto não é string`); return; }
  if (!t.trim()) falha(`${onde}: texto vazio`);
  for (const m of t.matchAll(/\{([^}]*)\}/g)) if (!MARCADOR.test(m[1])) falha(`${onde}: marcador desconhecido {${m[1]}}`);
  for (const p of PROIBIDOS) if (t.includes(p)) falha(`${onde}: termo proibido "${p}" em: ${t.slice(0, 90)}`);
  if (/\s[,.]/.test(t) || /\.\./.test(t.replace(/\.\.\./g, ''))) aviso(`${onde}: pontuação estranha: ${t.slice(0, 100)}`);
  textos.push(t);
}
function confereFx(fx, onde) {
  if (fx == null) return;
  if (!Array.isArray(fx)) { falha(`${onde}: fx não é lista`); return; }
  for (const f of fx) {
    const ks = Object.keys(f).filter(k => PRIM.includes(k));
    if (ks.length !== 1) falha(`${onde}: efeito com ${ks.length} campos principais: ${JSON.stringify(f)}`);
    if (f._int && !INTS.includes(f._int)) falha(`${onde}: _int desconhecido ${f._int}`);
    if ((f.item && !R.SRD.itens[f.item]) || (f.tira && !R.SRD.itens[f.tira])) falha(`${onde}: item inexistente ${f.item || f.tira}`);
    if (f.dano !== undefined && (!DADO.test(String(f.dano)) || !R.SRD.dano[f.t])) falha(`${onde}: dano inválido ${JSON.stringify(f)}`);
    if (f.cura !== undefined && f.cura !== 'tudo' && !DADO.test(String(f.cura))) falha(`${onde}: cura inválida`);
    if (f.cond && !R.SRD.cond[f.cond]) falha(`${onde}: condição inexistente ${f.cond}`);
    if (f.rep && (!R.C.FACCOES[f.rep] || typeof f.v !== 'number')) falha(`${onde}: rep inválida ${JSON.stringify(f)}`);
    if (f.descobre && !R.LOCAIS[f.descobre]) falha(`${onde}: descobre lugar inexistente ${f.descobre}`);
    for (const k of ['ouro', 'xp', 'trevas', 'dias']) if (f[k] !== undefined && (typeof f[k] !== 'number' || !isFinite(f[k]))) falha(`${onde}: ${k} não numérico`);
    if (f.em && !['ator', 'dono', 'lider', 'todos', 'escolher', 'aleatorio'].includes(f.em)) falha(`${onde}: em inválido ${f.em}`);
  }
}
function confereCena(def, rot) {
  if (!def || !def.nos || !def.nos.ini) { falha(`${rot}: cena sem nó ini`); return; }
  if (!def.t) falha(`${rot}: cena sem título`);
  else confereTexto(def.t, rot + '.t');
  for (const [nid, n] of Object.entries(def.nos)) {
    const o = `${rot}.${nid}`;
    nNos++;
    if (n.txt === undefined) falha(`${o}: nó sem txt`);
    (Array.isArray(n.txt) ? n.txt : [n.txt]).forEach((t, i) => confereTexto(t, `${o}.txt[${i}]`));
    (n.extra || []).forEach((e, i) => confereTexto(e.txt, `${o}.extra[${i}]`));
    confereFx(n.fx, o);
    if (!Array.isArray(n.op) || n.op.length < 2) { falha(`${o}: nó com ${Array.isArray(n.op) ? n.op.length : 0} opção(ões)`); continue; }
    if (n.op.filter(x => !x.se).length < 2) falha(`${o}: menos de 2 opções sem condição`);
    n.op.forEach((op, i) => {
      const oo = `${o}.op[${i}]`;
      nOps++;
      confereTexto(op.t, oo + '.t');
      confereFx(op.fx, oo); confereFx(op.okFx, oo + '.okFx'); confereFx(op.falhaFx, oo + '.falhaFx');
      const dest = ['ir', 'fim', 'cena', 'teste', 'luta', 'loja', 'descanso'].filter(k => op[k] !== undefined);
      if (dest.length !== 1) falha(`${oo}: ${dest.length} destinos (${dest.join(',')})`);
      for (const k of ['ir', 'ok', 'falha']) if (op[k] !== undefined && !def.nos[op[k]]) falha(`${oo}: nó inexistente "${op[k]}"`);
      if (op.teste) {
        const te = op.teste, q = ['per', 'atr', 'sv'].filter(k => te[k]);
        if (q.length !== 1) falha(`${oo}: teste sem per/atr/sv único`);
        if (te.per && !R.SRD.pericias[te.per]) falha(`${oo}: perícia inexistente ${te.per}`);
        if (te.sv && !R.SRD.ATR.includes(te.sv)) falha(`${oo}: salvaguarda inexistente ${te.sv}`);
        if (typeof te.cd !== 'number' || te.cd < 5 || te.cd > 30) falha(`${oo}: CD inválida ${te.cd}`);
        if (!op.ok || (!op.falha && te.quem !== 'todos')) falha(`${oo}: teste sem ok/falha`);
      }
      if (op.luta) {
        const l = op.luta;
        if (!Array.isArray(l.inim) || !l.inim.length || l.inim.some(e => !R.BEST[e[0]] || !(e[1] > 0))) falha(`${oo}: inimigos inválidos ${JSON.stringify(l.inim)}`);
        if (!l.orcado) falha(`${oo}: luta sem orcado`);
        for (const k of ['ok', 'fuga', 'derrota']) if (l[k] && !def.nos[l[k]]) falha(`${oo}: luta com nó inexistente ${l[k]}`);
        if (!l.ok) falha(`${oo}: luta sem ok`);
      }
      if (op.loja && !vm.runInContext(`!!LOJAS[${JSON.stringify(op.loja)}]`, ctx)) falha(`${oo}: loja inexistente`);
      if (op.se && op.se.item && !R.SRD.itens[op.se.item]) falha(`${oo}: condição com item inexistente`);
    });
  }
}
/* percorre a cena aberta com escolhas aleatórias */
let passos = 0, combates = 0, cenasAbertas = 0;
function percorrer(rot) {
  let guarda = 0;
  const escolhidas = new Set();
  while (R.G.cena && guarda++ < 80) {
    passos++;
    if (R.G.combate) {
      combates++;
      let n = 0;
      while (!R.G.combate.fim && n++ < 1500) tenta('turno ' + rot, autoTurno);
      tenta('sair do combate ' + rot, () => vm.runInContext('BATALHA.sair()', ctx));
      vm.runInContext('UI.modais = []', ctx);
      /* o grupo inteiro morreu de vez: o motor vai para o fim da crônica; o passeio para aqui */
      if (!R.H.grupo().length || R.UI.tela === 'final') { R.UI.tela = 'jogo'; R.G.cena = null; R.G.combate = null; break; }
      continue;
    }
    const id = R.G.cena.id, def = R.C.cenas[id];
    /* cenas do motor (resgate depois da derrota etc.) não são deste módulo: só fecha */
    if (!String(id).startsWith('_er_')) { R.G.cena = null; break; }
    if (!def) { falha(`${rot}: cena ${id} sumiu de C.cenas`); R.G.cena = null; break; }
    if (!vistas.has(id)) { vistas.add(id); confereCena(def, `${rot}(${def.t})`); ok(id.startsWith('_er_'), `${rot}: id de cena dinâmica ${id}`); }
    const no = def.nos[R.G.cena.no];
    if (!no) { falha(`${rot}: nó perdido ${R.G.cena.no}`); R.G.cena = null; break; }
    tenta('html ' + rot, () => R.UI.htmlCena());
    const ops = (tenta('opcoes ' + rot, () => R.CENA.opcoes()) || []).filter(o => !o.desab);
    if (ops.length < 2) falha(`${rot}: só ${ops.length} opção(ões) visível(is) em ${def.t}.${R.G.cena.no}`);
    if (!ops.length) { R.G.cena = null; break; }
    let livres = ops.filter(o => !((o.op.loja || o.op.descanso) && escolhidas.has(R.G.cena.no + o.i)));
    if (!livres.length) livres = ops;
    const o = livres[Math.floor(Math.random() * livres.length)];
    escolhidas.add(R.G.cena.no + o.i);
    tenta(`opção ${def.t}.${R.G.cena.no}[${o.i}]`, () => R.CENA.escolher(o.i));
    vm.runInContext('UI.modais = []', ctx);
    if (R.UI.tela === 'final') { R.UI.tela = 'jogo'; break; }
  }
  if (R.G.cena) { falha(`${rot}: cena não terminou em 80 passos`); R.G.cena = null; }
  if (R.G.masmorra) R.G.masmorra = null;
}
/* o passeio mata heróis de vez (Limiar, Implacável): entre uma cena e outra, todos voltam inteiros */
function reviver() {
  for (const h of R.G.herois) {
    h.morto = false; delete h.limiar; delete h.caiuMorto; h.exaustao = 0; h.conds = [];
    h.pv = R.H.pvMax(h); h.morte = { s: 0, f: 0 }; h.local = R.G.local;
    /* a fome do ermo (motor) também mata: comida e moedas para o passeio não acabar no meio */
    h.mochila = h.mochila || {}; h.mochila.racao = Math.max(h.mochila.racao || 0, 6);
    if (h.moedas && (h.moedas.po || 0) < 50) h.moedas.po = 200;
  }
  R.G.grupo = R.G.herois.map(h => h.id);
  R.G.mortos = [];
}
/* JSON puro: só objetos simples, listas, textos, números finitos, booleanos e null */
function jsonPuro(v, onde, prof = 0) {
  if (prof > 60) return falha(`${onde}: profundo demais`);
  if (v === null || typeof v === 'string' || typeof v === 'boolean') return;
  if (typeof v === 'number') { if (!isFinite(v)) falha(`${onde}: número não finito`); return; }
  if (Array.isArray(v)) { v.forEach((x, i) => jsonPuro(x, `${onde}[${i}]`, prof + 1)); return; }
  if (typeof v === 'object') {
    const pr = Object.getPrototypeOf(v);
    if (pr !== null && pr !== Object.prototype && Object.getPrototypeOf(pr) !== null) falha(`${onde}: objeto não simples`);
    for (const [k, x] of Object.entries(v)) { if (x === undefined) falha(`${onde}.${k}: undefined`); else jsonPuro(x, `${onde}.${k}`, prof + 1); }
    return;
  }
  falha(`${onde}: tipo ${typeof v}`);
}

/* ================= 1. geração ================= */
const t0 = Date.now();
tenta('crônica', () => novoGrupo(4, 3));
const tPrimeira = Date.now() - t0;
if (!R.ERMOS.ids().length) tenta('gerar', () => R.ERMOS.gerar(R.G.id));
const ids = R.ERMOS.ids();
const semente = R.G.ermos && R.G.ermos.semente;
const fixos = Object.values(R.LOCAIS).filter(l => !l.din && !l.ermo);
const porReg = {}, porTipo = {};
for (const id of ids) { const p = R.LOCAIS[id]; porReg[p.reg] = (porReg[p.reg] || 0) + 1; porTipo[p.tipo] = (porTipo[p.tipo] || 0) + 1; }
console.log(`Pontos: ${ids.length} · por região ${JSON.stringify(porReg)}`);
console.log(`Por tipo: ${JSON.stringify(porTipo)}`);
for (const reg of Object.keys(R.REGIOES)) {
  const n = porReg[reg] || 0;
  if (reg === 'limiar') { ok(n >= 2 && n <= 3, `limiar com ${n} pontos`); continue; }
  if (reg === 'mares_cinzentas') { ok(n >= 30, `marés com ${n} pontos`); if (n < 100) aviso(`Marés Cinzentas: só cabem ${n} pontos nas ilhas`); continue; }
  ok(n >= 60 && n <= 130, `${reg} com ${n} pontos (esperado 100 a 130; menos só onde não cabe)`);
  if (n < 100) aviso(`${reg}: ${n} pontos (região pequena ou cheia de lugares feitos à mão)`);
}
const ilha = (x, y) => (R.TERRENO && R.TERRENO.ilhas || []).some(([a, b, r]) => Math.hypot(x - a, y - b) < r * 1.25);
let dPt = 9, dLoc = 9;
const aberto = r => vm.runInContext(`(function(){ const a = G.flags.limiar_aberto; G.flags.limiar_aberto = ${r ? 'true' : 'false'}; return a; })()`, ctx);
const restaura = a => vm.runInContext(`(function(a){ if (a === undefined) delete G.flags.limiar_aberto; else G.flags.limiar_aberto = a; })`, ctx)(a);
for (const id of ids) {
  const p = R.LOCAIS[id];
  ok(id.startsWith('_e_'), `id ${id}`);
  ok(p.ermo === 1 && p.din === 1, `${id} sem ermo/din`);
  ok(R.MAPA.terra(p.x, p.y) > 0, `${id} (${p.n}) cai no mar`);
  let a = aberto(true); const rAb = R.MAPA.regiao(p.x, p.y); restaura(a);
  a = aberto(false); const rFe = R.MAPA.regiao(p.x, p.y); restaura(a);
  if (p.reg === 'mares_cinzentas') ok(rAb === 'mares_cinzentas' || ilha(p.x, p.y), `${id} (marés) fora das ilhas`);
  else if (p.reg === 'limiar') { ok(rAb === 'limiar', `${id} (limiar) fora do Limiar`); ok(p.oculta === 'limiar_aberto', `${id} do Limiar sem oculta`); }
  else ok(rAb === p.reg && rFe === p.reg, `${id} (${p.n}) na região errada: ${p.reg} × ${rAb}/${rFe}`);
  for (const l of fixos) dLoc = Math.min(dLoc, Math.hypot(l.x - p.x, l.y - p.y));
  ok(typeof p.n === 'string' && p.n && typeof p.desc === 'string' && p.desc, `${id} sem nome ou descrição`);
  ok(Array.isArray(p.serv), `${id} sem serv`);
  if (p.mas) { ok(p.mas.salas >= 3 && p.mas.inim.length && p.mas.inim.every(g => g.every(([m]) => R.BEST[m])), `${id} masmorra inválida`); ok(!!R.GER.temas[p.mas.tema], `${id} tema de masmorra ${p.mas.tema}`); }
  if (p.serv.includes('loja')) ok(!!p.loja, `${id} loja sem tipo`);
  confereTexto(p.n, id + '.n'); confereTexto(p.desc, id + '.desc');
}
for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { const a = R.LOCAIS[ids[i]], b = R.LOCAIS[ids[j]]; if (Math.abs(a.x - b.x) < 0.02 && Math.abs(a.y - b.y) < 0.02) dPt = Math.min(dPt, Math.hypot(a.x - b.x, a.y - b.y)); }
ok(dPt >= 0.0079, `dois pontos a ${dPt.toFixed(4)} um do outro`);
ok(dLoc >= 0.0199, `ponto a ${dLoc.toFixed(4)} de um lugar feito à mão`);
ok(new Set(ids.map(id => R.LOCAIS[id].n)).size === ids.length, 'nomes repetidos');
ok(!ids.some(id => R.G.descobertos[id]), 'algum ponto já nasceu descoberto');
ok(!Object.keys(R.G.locaisDin || {}).some(k => k.startsWith('_e_')), 'pontos dentro de G.locaisDin');
const tamErmos = JSON.stringify(R.G.ermos).length;
ok(tamErmos < 2000, `G.ermos grande demais no começo (${tamErmos} bytes)`);
console.log(`Distância mínima entre pontos ${dPt.toFixed(4)}, até lugares feitos à mão ${dLoc.toFixed(4)} · G.ermos ${tamErmos} bytes`);

/* tempo: crônica nova e restauração (a primeira inclui montar a grade da sessão) */
let t1 = Date.now(); tenta('segunda crônica', () => novoGrupo(3, 2)); const tSegunda = Date.now() - t1;
t1 = Date.now(); tenta('restaurar', () => R.ERMOS.restaurar(R.G.ermos.semente)); const tRest = Date.now() - t1;
console.log(`Tempo (vm): primeira crônica ${tPrimeira} ms (com a grade da sessão), seguinte ${tSegunda} ms, restaurar ${tRest} ms`);
if (tSegunda > 400) aviso(`gerar está lento no vm: ${tSegunda} ms`);

/* determinismo: a mesma semente dá os mesmos pontos com os mesmos ids */
tenta('determinismo', () => {
  const s2 = R.G.ermos.semente;
  const foto = R.ERMOS.ids().map(id => { const p = R.LOCAIS[id]; return [id, p.n, p.x, p.y, p.tipo, p.mod, p.desc0].join('|'); }).join('\n');
  R.ERMOS.restaurar(s2);
  const foto2 = R.ERMOS.ids().map(id => { const p = R.LOCAIS[id]; return [id, p.n, p.x, p.y, p.tipo, p.mod, p.desc0].join('|'); }).join('\n');
  ok(foto === foto2, 'restaurar não reproduz os mesmos pontos');
  const outra = R.ERMOS.ids()[5];
  R.ERMOS.gerar(12345);
  ok(R.ERMOS.ids()[5] === outra, 'gerar de novo na mesma crônica não deve refazer os pontos');
});

/* ================= 2. visitas a todos os pontos ================= */
tenta('crônica das visitas', () => novoGrupo(4, 4));
for (const h of R.G.herois) { h.moedas = { pl: 0, po: 300, pe: 0, pp: 0, pc: 0 }; h.mochila = Object.assign(h.mochila || {}, { racao: 6, pocao: 2, antidoto: 1 }); }
vm.runInContext('G.ouro = 2000', ctx);
const todos = R.ERMOS.ids();
const rodadas = RAPIDO ? 1 : 3;
let abriram = 0, semCena = 0;
const estados = {};
for (let r = 0; r < rodadas; r++) {
  for (const id of todos) {
    if (R.LOCAIS[id].oculta) continue;
    tenta('mover ' + id, () => R.moverGrupo(id));
    reviver();
    tenta('tela do lugar ' + id, () => R.UI.htmlLocal());
    const abriu = tenta('chegada ' + id, () => R.ERMOS.chegada(id));
    if (abriu) { abriram++; cenasAbertas++; percorrer(`visita ${id} r${r}`); } else semCena++;
    const e = (R.G.ermos.est[id] || {}).e || '';
    estados[R.LOCAIS[id].tipo + ':' + (e || '-')] = (estados[R.LOCAIS[id].tipo + ':' + (e || '-')] || 0) + 1;
  }
  tenta('passar dias', () => R.passarDias(3 + Math.floor(Math.random() * 12)));
}
console.log(`Visitas: ${abriram} cenas abertas, ${semCena} chegadas sem cena (${rodadas} rodada(s))`);
console.log(`Estados depois das visitas: ${Object.entries(estados).sort().map(([k, v]) => `${k} ${v}`).join(' · ')}`);
/* todos os estados de todos os tipos, conferidos sem jogar (cobre os ramos que o passeio não sorteou) */
tenta('estados forçados', () => {
  const ESTADOS = { aldeia: ['', 'aberta', 'grata', 'fechada', 'temida'], santuario: ['', 'abencoado', 'profanado'], acampamento: ['', 'aliado', 'hostil', 'sumiu', 'sumiu_bom', 'vazio'], cemiterio: ['', 'calmo', 'saqueado'], campo_batalha: ['', 'saqueado', 'limpo'], forca: ['', 'solto', 'enterrado', 'calado'], poco: ['', 'limpo', 'seco'], moinho: ['', 'livre', 'queimado', 'denunciado'], ponte: ['', 'livre', 'pago'], caverna: ['', 'visto'], ruina: ['', 'visto'], torre: ['', 'visto'], masmorra: ['', 'visto'] };
  let n = 0;
  for (const [tipo, lista] of Object.entries(ESTADOS)) {
    const pts = todos.filter(i => R.LOCAIS[i].tipo === tipo && !R.LOCAIS[i].oculta);
    for (const e of lista) for (const id of pts.slice(0, RAPIDO ? 4 : 12)) {
      const antes = R.G.ermos.est[id];
      R.G.ermos.est[id] = e ? { e, v: 1, u: R.G.dia - 20, c: 1 } : { v: 0 };
      const def = R.ERMOS.cenaDe(id);
      if (def) { confereCena(def, `${tipo}:${e || 'novo'} ${id}`); n++; }
      if (antes) R.G.ermos.est[id] = antes; else delete R.G.ermos.est[id];
    }
  }
  console.log(`Estados forçados: ${n} cenas conferidas sem jogar`);
});
/* o save logo depois das visitas: estado pequeno e reaplicado ao carregar */
tenta('save com pontos tocados', () => {
  jsonPuro(R.G, 'G');
  const tocados = Object.keys(R.G.ermos.est).length, tam = JSON.stringify(R.G.ermos).length;
  const maiores = Object.entries(R.G).map(([k, v]) => [k, JSON.stringify(v === undefined ? null : v).length]).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, n]) => `${k} ${(n / 1024).toFixed(0)} KB`).join(', ');
  const minhas = Object.keys(R.G.cenasDin || {}).filter(i => i.startsWith('_er_')).length;
  console.log(`Save depois das visitas: ${tocados} pontos tocados, G.ermos = ${tam} bytes, save inteiro ${(JSON.stringify(R.G).length / 1024).toFixed(0)} KB (maiores: ${maiores}; cenas _er_ sobrando: ${minhas})`);
  ok(minhas <= 1, `cenas dos ermos sobrando em G.cenasDin: ${minhas}`);
  ok(tam < tocados * 60 + 200, `G.ermos grande demais (${tam} bytes para ${tocados} pontos)`);
  const amostra = Object.keys(R.G.ermos.est).filter(i => R.G.ermos.est[i].e).slice(0, 40).map(i => [i, R.LOCAIS[i].desc, (R.LOCAIS[i].serv || []).join(',')]);
  R.Salvar.gravar();
  ok(R.Salvar.importar(R.Salvar.exportar()), 'importar save');
  for (const [i, d, sv] of amostra) { ok(R.LOCAIS[i] && R.LOCAIS[i].desc === d, `descrição de ${i} não voltou igual`); ok(R.LOCAIS[i] && (R.LOCAIS[i].serv || []).join(',') === sv, `serviços de ${i} não voltaram iguais`); }
  ok(R.ERMOS.ids().length === todos.length, 'quantidade de pontos depois de carregar');
});
/* o Limiar aberto */
tenta('limiar', () => {
  vm.runInContext('G.flags.limiar_aberto = true', ctx);
  for (const id of todos.filter(i => R.LOCAIS[i].oculta)) { R.moverGrupo(id); if (R.ERMOS.chegada(id)) percorrer('limiar ' + id); else falha('ponto do Limiar sem cena na primeira visita'); }
  delete R.G.flags.limiar_aberto;
});
/* masmorra de um ponto pelo motor existente */
tenta('masmorras', () => {
  let n = 0;
  for (const id of todos.filter(i => R.LOCAIS[i].mas).slice(0, 25)) { R.G.local = id; const m = R.GER.novaMasmorra(id); ok(m.salas.length === R.LOCAIS[id].mas.salas, 'salas da masmorra ' + id); n++; }
  const id = todos.find(i => R.LOCAIS[i].mas); R.moverGrupo(id); R.MAS.entrar(); ok(!!R.G.masmorra, 'MAS.entrar num ponto'); R.G.masmorra = null;
  console.log(`Masmorras geradas pelo motor em ${n} pontos`);
});
/* o efeito de descer: só depois que a cena fecha */
tenta('descer', () => {
  const id = todos.find(i => R.LOCAIS[i].mas && R.LOCAIS[i].tipo !== 'cemiterio');
  R.moverGrupo(id);
  vm.runInContext(`INTERNOS.ermos_descer({ id: ${JSON.stringify(id)} })`, ctx);
  ok(!!R.G.masmorra, 'ermos_descer com o grupo no lugar e sem cena');
  R.G.masmorra = null;
});

/* ================= 3. eventos de campo ================= */
tenta('crônica do campo', () => novoGrupo(3, 5));
for (const h of R.G.herois) { h.moedas = { pl: 0, po: 300, pe: 0, pp: 0, pc: 0 }; h.mochila = Object.assign(h.mochila || {}, { racao: 6 }); }
const regs = Object.keys(R.REGIOES).filter(r => r !== 'limiar');
let campoAbriu = 0, campoNao = 0;
const titulos = {};
const N_CAMPO = RAPIDO ? 80 : 300;
for (let i = 0; i < N_CAMPO; i++) {
  const reg = regs[i % regs.length];
  const daqui = R.ERMOS.ids().filter(id => R.LOCAIS[id].reg === reg);
  const base = R.LOCAIS[daqui[Math.floor(Math.random() * daqui.length)]];
  vm.runInContext(`(function(x, y, reg){ registrarLocalDin('_c_teste', { n: 'Campo aberto', reg, x, y, tipo: 'ermo', serv: [], desc: 'Campo.' }); moverGrupo('_c_teste'); })`, ctx)(base.x + 0.004, base.y, reg);
  reviver();
  const perto = Math.random() < 0.5 ? R.ERMOS.maisProximo(base.x, base.y, 'desconhecido') : null;
  const abriu = tenta('eventoCampo ' + reg, () => R.ERMOS.eventoCampo(reg, { dia: R.G.dia, onde: R.REGIOES[reg].n, perto }));
  if (abriu) { campoAbriu++; const t = R.C.cenas[R.G.cena.id].t; titulos[t] = (titulos[t] || 0) + 1; percorrer(`campo ${reg} #${i}`); } else campoNao++;
}
console.log(`Eventos de campo: ${campoAbriu} cenas, ${campoNao} sem cena · tipos: ${Object.entries(titulos).sort((a, b) => b[1] - a[1]).map(([t, n]) => `${t} ${n}`).join(' · ')}`);
ok(Object.keys(titulos).length >= 12, `pouca variedade nos eventos de campo (${Object.keys(titulos).length} tipos)`);
/* o Limiar e cada região pelo construtor direto */
tenta('campo direto', () => { vm.runInContext('G.flags.limiar_aberto = true', ctx); for (const reg of Object.keys(R.REGIOES)) for (let i = 0; i < 6; i++) { const d = R.ERMOS.campoDe(reg, {}); if (d) confereCena(d, `campoDe ${reg}`); } delete R.G.flags.limiar_aberto; });

/* ================= 4. explorar ================= */
let expAbriu = 0, expNao = 0, revelados = 0;
for (let i = 0; i < (RAPIDO ? 20 : 60); i++) {
  const id = R.ERMOS.ids()[Math.floor(Math.random() * R.ERMOS.ids().length)];
  const p = R.LOCAIS[id];
  if (p.oculta) continue;
  R.moverGrupo(id);
  reviver();
  const antes = R.ERMOS.ids().filter(x => R.G.descobertos[x]).length;
  const abriu = tenta('explorar', () => R.ERMOS.explorar(p.x + 0.003, p.y - 0.003));
  revelados += R.ERMOS.ids().filter(x => R.G.descobertos[x]).length - antes;
  if (abriu) { expAbriu++; percorrer('explorar #' + i); } else expNao++;
}
console.log(`Explorar: ${expAbriu} cenas, ${expNao} sem cena, ${revelados} pontos revelados`);
/* revelarPerto não revela o Limiar fechado */
tenta('revelar', () => {
  const lim = R.ERMOS.ids().filter(i => R.LOCAIS[i].oculta);
  for (const id of lim) { const p = R.LOCAIS[id]; const n = R.ERMOS.revelarPerto(p.x, p.y, 0.05); ok(!n.includes(id), 'revelou ponto do Limiar fechado'); }
  const novos = R.ERMOS.revelarPerto(0.3, 0.3, 0.2);
  ok(Array.isArray(novos), 'revelarPerto devolve lista');
});

/* ================= 5. save ================= */
tenta('save', () => {
  const tocados = Object.keys(R.G.ermos.est || {}).length;
  jsonPuro(JSON.parse(JSON.stringify(R.G)), 'G (cópia)');
  jsonPuro(R.G, 'G');
  ok(JSON.stringify(JSON.parse(JSON.stringify(R.G))) === JSON.stringify(R.G), 'G não é JSON puro');
  const est = JSON.stringify(R.G.ermos).length;
  console.log(`Save: G.ermos com ${tocados} pontos tocados = ${est} bytes; save inteiro ${(JSON.stringify(R.G).length / 1024).toFixed(0)} KB`);
  ok(est < 40000, `G.ermos grande demais (${est} bytes)`);
  const umId = Object.keys(R.G.ermos.est)[0];
  const descAntes = umId && R.LOCAIS[umId].desc;
  R.Salvar.gravar();
  const cod = R.Salvar.exportar();
  ok(R.Salvar.importar(cod), 'importar save');
  ok(R.ERMOS.ids().length === ids.length || R.ERMOS.ids().length > 900, 'pontos voltaram depois de carregar');
  if (umId) { ok(!!R.LOCAIS[umId] && R.LOCAIS[umId].ermo, 'ponto tocado voltou'); ok(R.LOCAIS[umId].desc === descAntes, `estado do ponto ${umId} não foi reaplicado`); }
});

/* ================= resumo ================= */
const rem = R.ERMOS.remendos();
if (rem) console.log('Remendos:', [...new Set(R.ERMOS.ondeRemendo())].slice(0, 20).join('\n  '));
console.log(`Cenas distintas conferidas: ${vistas.size} · nós ${nNos} · opções ${nOps} · passos ${passos} · combates ${combates} · nós remendados pela rede de segurança ${rem}`);
const palavras = textos.join(' ').split(/\s+/).length;
console.log(`Textos conferidos: ${textos.length} (${palavras} palavras)`);
console.log(falhas ? `\n${falhas} falha(s), ${avisos} aviso(s).` : `\nOK: nenhuma falha (${avisos} aviso(s)).`);
process.exit(falhas ? 1 : 0);
