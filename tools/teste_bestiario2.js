#!/usr/bin/env node
/* Teste do bestiário SRD de Crônicas de Vaelmor (js/bestiario_2.js).
   Carrega o jogo num vm na ordem de tools/ordem.js (bestiario_2.js entra logo depois de bestiario.js),
   confere o formato de cada monstro novo e das entradas novas de encontro, e roda combates automáticos:
   4 heróis de nível adequado contra cada monstro novo, e encontros orçados em todas as regiões.
   Uso: node tools/teste_bestiario2.js [--balanco] [--so=id1,id2] [--sem-regioes] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEM = require('./ordem');

const RAIZ = ORDEM.RAIZ;
const args = process.argv.slice(2);
const BALANCO = args.includes('--balanco');
const SO = (args.find(a => a.startsWith('--so=')) || '').slice(5).split(',').filter(Boolean);
const SEM_REGIOES = args.includes('--sem-regioes');
const REP_MONSTRO = BALANCO ? 10 : 3;
const REP_REGIAO = BALANCO ? 3 : 1;
const LIM_ACOES = 3000;
const LIM_RODADAS = 100;

let falhas = 0;
const avisos = [];
const excecoes = new Map();
const falha = msg => { falhas++; console.log('FALHA: ' + msg); };
const aviso = msg => avisos.push(msg);
const tenta = (rot, fn) => {
  try { fn(); return true; } catch (e) {
    falhas++;
    const chave = `${rot}: ${String(e && e.message).split('\n')[0]}`;
    if (!excecoes.has(chave)) { excecoes.set(chave, 1); console.log(`EXCEÇÃO em ${rot}: ${String(e && e.stack).split('\n').slice(0, 5).join(' | ')}`); } else excecoes.set(chave, excecoes.get(chave) + 1);
    return false;
  }
};

/* ---------- ambiente falso (o mesmo do tools/smoke.js) ---------- */
function ambiente(opc = {}) {
  const noop = () => {};
  const ctx2d = new Proxy({}, { get: (t, k) => (k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : noop), set: () => true });
  const elemento = () => ({ getContext: () => ctx2d, style: {}, appendChild: noop, remove: noop, click: noop, insertAdjacentHTML: noop, addEventListener: noop, focus: noop, getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h || ''; } });
  const armazenamento = new Map();
  const ouvintes = [];
  const sandbox = {
    console, setTimeout: f => { f(); return 0; }, clearTimeout: noop, Math, JSON, Date,
    document: { getElementById: () => elemento(), querySelector: () => null, querySelectorAll: () => [], addEventListener: (ev, f) => ouvintes.push([ev, f]), createElement: elemento, body: elemento(), readyState: opc.readyState || 'complete' },
    window: { addEventListener: noop, scrollTo: noop },
    localStorage: { get length() { return armazenamento.size; }, key: i => [...armazenamento.keys()][i], getItem: k => armazenamento.get(k) || null, setItem: (k, v) => armazenamento.set(k, String(v)), removeItem: k => armazenamento.delete(k) },
    navigator: { clipboard: { writeText: () => Promise.resolve() } },
    btoa: s => Buffer.from(s, 'binary').toString('base64'), atob: s => Buffer.from(s, 'base64').toString('binary'),
    Blob: function () {}, URL: { createObjectURL: () => '' }, FileReader: function () {}
  };
  sandbox.window.document = sandbox.document;
  if (opc.soConsole) for (const k of Object.keys(sandbox)) if (k !== 'console') delete sandbox[k];
  const ctx = vm.createContext(sandbox);
  /* cada contexto extra usa um nome de arquivo próprio: com o mesmo código e o mesmo nome, o cache de compilação do V8
     é compartilhado entre contextos e uma função compilada no primeiro passa a não enxergar, nos seguintes, um const
     global criado por um script carregado depois dela (o REGIOES de mundo.js). No navegador há um contexto só. */
  const carregar = n => vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', n + '.js'), 'utf8'), ctx, { filename: 'js/' + n + '.js' + (opc.sufixo || '') });
  const ev = expr => vm.runInContext(expr, ctx);
  return { ctx, carregar, ev, ouvintes };
}

/* ---------- 1. carga na ordem do jogo ---------- */
const todos = ORDEM.todos();
if (!todos.includes('bestiario_2')) { console.log('FALHA: tools/ordem.js não carrega js/bestiario_2.js'); process.exit(1); }
const A = ambiente();
const modulosOpc = new Set(ORDEM.modulos());
let antes = null, depois = null;
for (const n of todos) {
  if (n === 'bestiario_2') antes = A.ev('Object.assign({}, BEST)');
  if (modulosOpc.has(n)) { try { A.carregar(n); } catch (e) { aviso(`módulo js/${n}.js não carregou (${String(e.message).split('\n')[0]})`); } continue; }
  try { A.carregar(n); } catch (e) { console.log(`FALHA: js/${n}.js não carregou: ${String(e.stack).split('\n').slice(0, 4).join(' | ')}`); process.exit(1); }
  if (n === 'bestiario_2') depois = A.ev('Object.assign({}, BEST)');
}
A.ev(`
  UI.render = function () {};
  UI.toast = function () {};
  UI.modal = function (m) { UI.modais.push(m); if (typeof m.html === 'function') m.html(); };
  UI.escolherHeroi = function (t, te, cb, lista) { const g = lista || H.grupo(); cb(g[Math.floor(Math.random() * g.length)].id); };
  LOJA.abrir = function () {};
`);
const R = A.ev('({ SRD, BEST, REGIOES, CB, GER, H, U, CBUI, CRI, C, novoJogo, autoNivel, get G() { return G; } })');
const { SRD, BEST, REGIOES, CB, GER, H, U } = R;

const NOVOS = Object.keys(depois).filter(id => !(id in antes)).filter(id => !SO.length || SO.includes(id));
for (const [id, def] of Object.entries(antes)) if (BEST[id] !== def) falha(`bestiario_2.js sobrescreveu o monstro existente "${id}"`);
if (!SO.length && (NOVOS.length < 60 || NOVOS.length > 100)) aviso(`${NOVOS.length} monstros novos (o pedido é de 60 a 100)`);
(R.C.erros || []).forEach(e => falha('registro do conteúdo: ' + e));

/* ---------- 2. formato de cada monstro ---------- */
const DADO = /^(\d+d\d+([+-]\d+)?|\d+)$/;
const TIPOS = ['morto-vivo', 'humanoide', 'fera', 'monstruosidade', 'constructo', 'elemental', 'gigante', 'planta', 'aberracao', 'corruptor', 'dragao', 'fada', 'gosma'];
const CAMPOS_M = ['n', 'tipo', 'nd', 'ca', 'pv', 'm', 'ac', 'multi', 'res', 'imu', 'vul', 'cimu', 'fort', 'matilha', 'regen', 'drena', 'aura', 'lend', 'ouro', 'desc'];
const CAMPOS_A = ['n', 'a', 'd', 't', 'dist', 'x', 'c', 'sv', 'cd', 'alvos', 'meia', 'rec', 'magia', 'auto', 'cura', 'alvo', 'si', 'inv'];
const fonteValidar = fs.readFileSync(path.join(RAIZ, 'tools', 'validar.js'), 'utf8');
const mProib = fonteValidar.match(/const PROIBIDOS = (\[[^\]]*\]);/);
const PROIBIDOS = mProib ? vm.runInNewContext(mProib[1]) : [];
const SEM_ACENTO = /\b(nao|voce|voces|entao|tambem|ja|ate|sao|esta|estao|tres|ultimo|unico|proprio|mae|sera|tera|alem|apos|atras)\b/i;
const inteiro = (v, min) => Number.isInteger(v) && v >= min;
const normal = s => String(s).trim().toLowerCase();
const nomesOutros = new Map();
for (const [id, m] of Object.entries(BEST)) if (!NOVOS.includes(id) && m && m.n) nomesOutros.set(normal(m.n), id);
const nomesNovos = new Map();

function checarAtaque(id, m, a, i) {
  const o = `${id}.ac[${i}] ${a.n || ''}`;
  for (const k of Object.keys(a)) if (!CAMPOS_A.includes(k)) falha(`${o}: campo que o motor não usa "${k}"`);
  if (!a.n || typeof a.n !== 'string') falha(`${o}: ataque sem nome`);
  const modos = ['a', 'sv', 'cura', 'auto', 'inv'].filter(k => a[k] !== undefined);
  if (modos.length !== 1) falha(`${o}: precisa de exatamente um entre a, sv, cura, auto, inv (achei ${modos.join(', ') || 'nenhum'})`);
  if (a.a !== undefined && !Number.isInteger(a.a)) falha(`${o}: bônus de ataque inválido`);
  if ((a.a !== undefined || a.auto) && (!a.d || !a.t)) falha(`${o}: ataque sem dano ou sem tipo`);
  if (a.d !== undefined && !DADO.test(String(a.d))) falha(`${o}: dado inválido "${a.d}"`);
  if (a.t !== undefined && !SRD.dano[a.t]) falha(`${o}: tipo de dano inválido "${a.t}"`);
  if (a.d && !a.t) falha(`${o}: dano sem tipo`);
  if (a.sv !== undefined) {
    if (!SRD.ATR.includes(a.sv)) falha(`${o}: salvaguarda inválida "${a.sv}"`);
    if (!inteiro(a.cd, 8) || a.cd > 25) falha(`${o}: CD inválida`);
    if (!a.d && !a.c) falha(`${o}: salvaguarda sem dano nem condição`);
  }
  if (a.alvos !== undefined && !inteiro(a.alvos, 1)) falha(`${o}: alvos inválido`);
  if (a.rec !== undefined && (!inteiro(a.rec, 2) || a.rec > 7)) falha(`${o}: recarga inválida (2 a 7)`);
  if (a.cura !== undefined) { if (!DADO.test(String(a.cura))) falha(`${o}: cura inválida`); if (!a.si && a.alvo !== 'aliado') falha(`${o}: cura sem alvo (si ou alvo: 'aliado')`); }
  if (a.inv !== undefined) {
    if (!Array.isArray(a.inv) || !a.inv.length) falha(`${o}: inv deve ser lista`);
    else a.inv.forEach(([iid, q]) => { if (!BEST[iid]) falha(`${o}: invoca monstro inexistente "${iid}"`); if (!inteiro(q, 1)) falha(`${o}: quantidade inválida na invocação`); });
    if (!a.rec) falha(`${o}: invocação sem recarga`);
  }
  if (a.c !== undefined) {
    if (!Array.isArray(a.c) || !SRD.cond[a.c[0]]) falha(`${o}: condição inexistente ${JSON.stringify(a.c)}`);
    else {
      if (!inteiro(a.c[1], 1)) falha(`${o}: duração da condição inválida`);
      if (a.c[2] !== undefined && !SRD.ATR.includes(a.c[2])) falha(`${o}: salvaguarda da condição inválida`);
      if (a.c[2] !== undefined && !inteiro(a.c[3], 8) && a.sv === undefined) falha(`${o}: condição com salvaguarda sem CD`);
    }
  }
  (a.x || []).forEach(x => { if (!x || !DADO.test(String(x.d)) || !SRD.dano[x.t]) falha(`${o}: dano extra inválido ${JSON.stringify(x)}`); });
  for (const t of [a.n]) {
    if (SEM_ACENTO.test(t)) aviso(`${o}: nome parece sem acento: "${t}"`);
  }
}

for (const id of NOVOS) {
  const m = BEST[id];
  const o = `monstro ${id}`;
  if (!/^srd_[a-z0-9_]+$/.test(id)) falha(`${o}: id deve ter prefixo srd_ e só letras sem acento, números e _`);
  for (const k of Object.keys(m)) if (!CAMPOS_M.includes(k)) falha(`${o}: campo que o motor não usa (ou não é para monstro comum) "${k}"`);
  for (const k of ['n', 'tipo', 'nd', 'ca', 'pv', 'm', 'ac', 'ouro', 'desc']) if (m[k] === undefined) falha(`${o}: falta ${k}`);
  if (!TIPOS.includes(m.tipo)) falha(`${o}: tipo inválido "${m.tipo}"`);
  if (SRD.xpND[m.nd] === undefined) falha(`${o}: nd inválido "${m.nd}"`);
  if (!inteiro(m.ca, 1) || !inteiro(m.pv, 1)) falha(`${o}: ca ou pv inválidos`);
  if (!Array.isArray(m.m) || m.m.length !== 6 || !m.m.every(Number.isInteger)) falha(`${o}: m deve ter 6 modificadores inteiros`);
  if (!Array.isArray(m.ac) || !m.ac.length) { falha(`${o}: sem ações`); continue; }
  m.ac.forEach((a, i) => checarAtaque(id, m, a, i));
  const nomesAc = m.ac.map(a => a.n);
  if (new Set(nomesAc).size !== nomesAc.length) falha(`${o}: dois ataques com o mesmo nome`);
  (m.multi || []).forEach(n => { if (!nomesAc.includes(n)) falha(`${o}: multi cita ataque inexistente "${n}"`); const a = m.ac.find(x => x.n === n); if (a && (a.rec || a.cura || a.inv)) falha(`${o}: multi cita ataque de recarga, cura ou invocação "${n}"`); });
  const padrao = m.multi && m.multi.length ? m.multi : [(m.ac.find(a => !a.rec && !a.cura) || {}).n];
  if (!padrao[0]) falha(`${o}: nenhuma ação à vontade (o motor cairia na primeira ação de recarga)`);
  const usados = new Set([...padrao, ...m.ac.filter(a => a.rec || a.cura).map(a => a.n)]);
  for (const n of nomesAc) if (!usados.has(n)) aviso(`${o}: o ataque "${n}" nunca é escolhido pelo motor`);
  for (const k of ['res', 'imu', 'vul']) (m[k] || []).forEach(t => { if (!SRD.dano[t]) falha(`${o}: ${k} com tipo inválido "${t}"`); });
  const sob = (m.res || []).filter(t => (m.imu || []).includes(t) || (m.vul || []).includes(t));
  if (sob.length) falha(`${o}: tipo ao mesmo tempo em res e imu/vul: ${sob.join(', ')}`);
  (m.cimu || []).forEach(c => { if (!SRD.cond[c]) falha(`${o}: cimu com condição inexistente "${c}"`); });
  if (m.aura) {
    const au = m.aura;
    if (!au.n || !(au.d || au.sv)) falha(`${o}: aura precisa de n e de d ou sv`);
    if (au.d && (!DADO.test(au.d) || !SRD.dano[au.t])) falha(`${o}: aura com dano inválido`);
    if (au.sv && (!SRD.ATR.includes(au.sv) || !inteiro(au.cd, 8) || !au.c || !SRD.cond[au.c[0]])) falha(`${o}: aura com salvaguarda inválida`);
  }
  for (const k of ['regen', 'lend']) if (m[k] !== undefined && !inteiro(m[k], 1)) falha(`${o}: ${k} inválido`);
  if (m.drena !== undefined && !(m.drena > 0 && m.drena <= 1)) falha(`${o}: drena inválido`);
  if (!DADO.test(String(m.ouro))) falha(`${o}: ouro inválido`);
  if (typeof m.desc !== 'string' || m.desc.length < 20) falha(`${o}: desc curta demais ou ausente`);
  const k = normal(m.n);
  if (nomesOutros.has(k)) falha(`${o}: nome "${m.n}" já usado por "${nomesOutros.get(k)}"`);
  if (nomesNovos.has(k)) falha(`${o}: nome "${m.n}" repetido em "${nomesNovos.get(k)}"`);
  nomesNovos.set(k, id);
  for (const t of [m.n, m.desc, m.aura && m.aura.n].filter(Boolean)) {
    for (const p of PROIBIDOS) if (t.includes(p)) falha(`${o}: termo proibido "${p}"`);
    if (SEM_ACENTO.test(t)) aviso(`${o}: texto parece sem acento: "${t}"`);
  }
}
const textoArquivo = fs.readFileSync(path.join(RAIZ, 'js', 'bestiario_2.js'), 'utf8');
for (const p of PROIBIDOS) if (textoArquivo.includes(p)) falha(`bestiario_2.js: termo proibido "${p}"`);
if (!/SRD 5\.1/.test(textoArquivo) || !/CC BY 4\.0/.test(textoArquivo) || !/Wizards of the Coast/.test(textoArquivo)) falha('bestiario_2.js: falta a atribuição do SRD 5.1 (Wizards of the Coast, CC BY 4.0) no topo');

/* ---------- 3. encontros nas regiões ---------- */
const temEnc = A.ev('typeof ENC_SRD !== "undefined" && typeof aplicarEncSRD === "function"');
let ENC = {};
if (!temEnc) aviso('bestiario_2.js ainda não define ENC_SRD / aplicarEncSRD (bloco de encontros ausente)');
else {
  ENC = A.ev('ENC_SRD');
  const novasEntradas = new Set(Object.values(ENC).flat());
  /* na ordem do jogo REGIOES ainda não existe quando bestiario_2.js roda; no navegador entra no DOMContentLoaded */
  const jaAplicado = A.ev('!!aplicarEncSRD.feito');
  const original = Object.fromEntries(Object.entries(REGIOES).map(([k, r]) => [k, r.enc.filter(e => !novasEntradas.has(e))]));
  if (!jaAplicado) {
    for (const [reg, r] of Object.entries(REGIOES)) if (r.enc.some(e => novasEntradas.has(e))) falha(`${reg}: entradas novas apareceram antes de aplicarEncSRD()`);
    if (A.ev('aplicarEncSRD()') !== true) falha('aplicarEncSRD() não aplicou com REGIOES carregado');
  }
  const tam1 = Object.values(REGIOES).reduce((s, r) => s + r.enc.length, 0);
  A.ev('aplicarEncSRD()');
  if (Object.values(REGIOES).reduce((s, r) => s + r.enc.length, 0) !== tam1) falha('aplicarEncSRD() duplicou entradas ao ser chamada de novo');
  for (const [reg, r] of Object.entries(REGIOES)) {
    const orig = original[reg];
    orig.forEach((e, i) => { if (r.enc[i] !== e) falha(`${reg}: entrada original ${i} mudou de lugar ou sumiu`); });
    const extra = r.enc.slice(orig.length);
    const esperado = ENC[reg] || [];
    if (extra.length !== esperado.length || extra.some((e, i) => e !== esperado[i])) falha(`${reg}: as entradas novas não estão no fim da tabela`);
  }
  for (const reg of Object.keys(ENC)) if (!REGIOES[reg]) falha(`ENC_SRD: região inexistente "${reg}"`);

  /* caminho do navegador: carregando, aplica no DOMContentLoaded */
  const B = ambiente({ readyState: 'loading', sufixo: '#navegador' });
  tenta('carga dos dados com a página carregando', () => { for (const n of ORDEM.base()) B.carregar(n); });
  const encB = () => B.ev('Object.values(REGIOES).reduce((s, r) => s + r.enc.length, 0)');
  const n0 = encB();
  const doms = B.ouvintes.filter(([ev]) => ev === 'DOMContentLoaded');
  const novasB = () => B.ev(`(() => { const s = new Set(Object.values(ENC_SRD).flat()); return Object.values(REGIOES).reduce((n, r) => n + r.enc.filter(e => s.has(e)).length, 0); })()`);
  if (B.ev('!!aplicarEncSRD.feito')) {
    /* a ordem atual carrega bestiario_2.js depois do mundo: aplica na hora, uma vez só, sem precisar do evento */
    if (novasB() !== Object.values(ENC).flat().length) falha('no navegador, as entradas novas não entraram (ou entraram repetidas) na carga');
    doms.forEach(([, f]) => tenta('DOMContentLoaded', () => f()));
    if (encB() !== n0) falha('no navegador, o DOMContentLoaded duplicou entradas já aplicadas');
  } else {
    if (!doms.length) falha('no navegador, bestiario_2.js não se inscreveu no DOMContentLoaded');
    doms.forEach(([, f]) => tenta('DOMContentLoaded', () => f()));
    if (encB() - n0 !== Object.values(ENC).flat().length) falha('no navegador, o DOMContentLoaded não acrescentou as entradas novas');
  }
  /* caminho do validar.js: contexto só com console */
  const V = ambiente({ soConsole: true, sufixo: '#validar' });
  tenta('carga dos dados no contexto do validar.js', () => { for (const n of ORDEM.base()) V.carregar(n); });

  /* cada entrada: formato, nível e orçamento para 4 heróis */
  const XP = GER.XP_NIVEL;
  const xpAj = g => GER.xpAjustado(g);
  for (const [reg, lista] of Object.entries(ENC)) {
    const Rg = REGIOES[reg];
    if (!Rg) continue;
    lista.forEach((e, i) => {
      const o = `ENC_SRD.${reg}[${i}]`;
      for (const k of Object.keys(e)) if (!['p', 'g', 'nv', 'se'].includes(k)) falha(`${o}: campo desconhecido "${k}"`);
      if (!(e.p > 0)) falha(`${o}: peso inválido`);
      if (!Array.isArray(e.g) || !e.g.length) { falha(`${o}: g vazio`); return; }
      for (const [id, q] of e.g) { if (!BEST[id]) falha(`${o}: monstro inexistente "${id}"`); if (!inteiro(q, 1)) falha(`${o}: quantidade inválida`); }
      if (e.nv && (!Array.isArray(e.nv) || e.nv.length !== 2 || !inteiro(e.nv[0], 1) || e.nv[1] > 10 || e.nv[0] > e.nv[1])) falha(`${o}: nv inválido`);
      if (e.se) for (const k of Object.keys(e.se)) if (!['flag', 'semFlag'].includes(k)) falha(`${o}: condição inesperada "${k}"`);
      if (e.g.some(([id]) => !BEST[id])) return;
      const n0 = Math.max(e.nv ? e.nv[0] : Rg.nv[0], 1);
      const xp = xpAj(e.g);
      if (xp > XP[n0][3] * 4) falha(`${o}: ${xp} XP ajustado passa do mortal para 4 heróis de nível ${n0} (${XP[n0][3] * 4})`);
      const nvs = []; for (let L = n0; L <= (e.nv ? e.nv[1] : 10); L++) nvs.push(L);
      const minXp = Math.min(...e.g.map(([id]) => SRD.xpND[BEST[id].nd]));
      if (!nvs.some(L => minXp <= XP[L][3] * 4)) falha(`${o}: nunca cabe no orçamento de 4 heróis`);
      if (xp < XP[n0][0] * 4) aviso(`${o}: encontro fácil demais para 4 heróis de nível ${n0} (${xp} XP)`);
    });
  }
}
const naTabela = new Set(Object.values(ENC).flat().flatMap(e => e.g.map(([id]) => id)));
const foraDasTabelas = NOVOS.filter(id => !naTabela.has(id));

/* ---------- 4. combates automáticos ---------- */
function autoTurno() {
  const st = R.G.combate;
  const h = H.porId(st.aguardando);
  const acoes = CB.acoes(h);
  const ids = acoes.map(a => a.id);
  const inim = CB.inimAtivos();
  const alvo = inim[Math.floor(Math.random() * inim.length)];
  if (!alvo) return CB.executar(h, { id: 'fim' });
  if (ids.includes('ataque_extra')) return CB.executar(h, { id: 'ataque_extra', alvo: alvo.uid });
  if (ids.includes('furia')) return CB.executar(h, { id: 'furia' });
  const ferido = CB.heroisCB().filter(x => !x.caiuMorto && x.pv < H.pvMax(x) * 0.4).sort((a, b) => a.pv - b.pv)[0];
  const curas = H.magiasDisponiveis(h).filter(m => SRD.magias[m].tipo === 'cura' && CB.podeConjurar(h, m, !!SRD.magias[m].bonus).ok);
  if (ferido && curas.length) {
    const m = curas[0]; const sp = SRD.magias[m];
    return CB.executar(h, { id: sp.bonus ? 'magia_bonus' : 'magia', magia: m, nivel: sp.nv, alvos: [ferido.id], alvo: ferido.id });
  }
  if (ferido && ids.includes('maos')) return CB.executar(h, { id: 'maos', alvo: ferido.id });
  if (ids.includes('magia') && Math.random() < 0.8) {
    const dano = ['ataque', 'save', 'auto', 'dot', 'marca', 'invocar', 'sono', 'aura'];
    const ms = H.magiasDisponiveis(h).filter(m => dano.includes(SRD.magias[m].tipo) && CB.podeConjurar(h, m, false).ok);
    const lv = ms.filter(m => SRD.magias[m].nv > 0);
    const pool = lv.length && Math.random() < 0.6 ? lv : ms;
    if (pool.length) {
      const m = pool[Math.floor(Math.random() * pool.length)];
      const sp = SRD.magias[m];
      const nivel = sp.nv ? Math.max(sp.nv, ...CB.slotsLivres(h).map(s => s.nv)) : 0;
      return CB.executar(h, { id: 'magia', magia: m, nivel, alvos: [alvo.uid], alvo: alvo.uid });
    }
  }
  if (ids.includes('atacar')) return CB.executar(h, { id: 'atacar', alvo: alvo.uid, opc: { descuidado: h.classe === 'barbaro', destruicao: h.classe === 'paladino' && h.espacos && h.espacos[0] ? 1 : 0, atordoante: h.classe === 'monge' } });
  if (ids.includes('rajada')) return CB.executar(h, { id: 'rajada', alvo: alvo.uid });
  if (ids.includes('golpe_bonus')) return CB.executar(h, { id: 'golpe_bonus', alvo: alvo.uid });
  if (ids.includes('folego') && h.pv < H.pvMax(h) / 2) return CB.executar(h, { id: 'folego' });
  if (ids.includes('inspirar')) return CB.executar(h, { id: 'inspirar', alvo: H.grupo()[0].id });
  return CB.executar(h, { id: 'fim' });
}
/* o jogo é criado uma vez só (novoJogo gera o mundo todo e leva quase meio segundo); depois só troca o grupo */
A.ev(`function _trocarGrupo(hs) {
  G.herois = hs; G.grupo = hs.map(h => h.id); G.mortos = []; G.aliados = []; G.flags = {}; G.combate = null; G.log = [];
  hs.forEach(h => { h.local = G.local; aprontarBagagem(h); });
}`);
function novoGrupo(n, nivel) {
  if (!R.G) R.novoJogo([R.CRI.aleatorio()], { nome: 'teste' });
  const hs = [];
  for (let i = 0; i < n; i++) { const h = R.CRI.aleatorio(); if (nivel > 1) R.autoNivel(h, nivel); hs.push(h); }
  A.ctx._hs = hs;
  A.ev('_trocarGrupo(_hs)');
  return hs;
}
function lutar(inim, titulo) {
  const out = { fim: null, rodadas: 0, log: [] };
  if (!tenta(titulo + ' (início)', () => CB.iniciar({ inim, titulo, orcado: true }))) return out;
  let n = 0;
  while (!R.G.combate.fim && n++ < LIM_ACOES && R.G.combate.rodada <= LIM_RODADAS) {
    if (!R.G.combate.aguardando) { falha(`${titulo}: combate travado sem herói aguardando`); break; }
    if (!tenta(titulo + ' (turno)', autoTurno)) break;
    tenta(titulo + ' (tela)', () => R.CBUI.html());
  }
  const st = R.G.combate;
  if (!st.fim) falha(`${titulo}: combate sem fim (${st.rodada} rodadas, ${n} ações)`);
  return { fim: st.fim || 'infinito', rodadas: st.rodada, log: st.log.map(l => l.t) };
}
/* nível adequado: o menor nível em que o monstro sozinho não passa de "difícil" para 4 heróis */
function nivelAdequado(nd) { const xp = SRD.xpND[nd]; for (let L = 1; L <= 10; L++) if (xp <= GER.XP_NIVEL[L][2] * 4) return L; return 10; }
/* nível de teste: o menor nível em que o monstro entra numa tabela de encontro; fora das tabelas, o nível adequado */
function nivelTeste(id) {
  let L = 99;
  for (const [reg, lista] of Object.entries(ENC)) for (const e of lista) if (e.g.some(([x]) => x === id)) L = Math.min(L, e.nv ? e.nv[0] : REGIOES[reg].nv[0]);
  return L === 99 ? nivelAdequado(BEST[id].nd) : L;
}

/* 4a. cada ação de cada monstro, chamada direto no motor (recargas, invocações, auras e lendárias incluídas) */
for (const id of NOVOS) {
  const L = nivelAdequado(BEST[id].nd);
  tenta(`${id}: exercício das ações`, () => {
    novoGrupo(4, L);
    CB.iniciar({ inim: [[id, 1]], titulo: 'exercício ' + id, orcado: true });
    const st = R.G.combate;
    const m = st.inim.find(x => x.id === id);
    for (const a of m.ac) if (!st.fim) tenta(`${id}: ação ${a.n}`, () => CB.usarAtaqueMonstro(m, a));
    if (!st.fim) tenta(`${id}: turnoIA`, () => CB.turnoIA(m));
    if (!st.fim && m.lend) tenta(`${id}: lendárias`, () => CB.acoesLendarias());
    if (!st.fim) for (const h of CB.heroisCB()) tenta(`${id}: início de turno do herói (aura)`, () => CB.inicioDeTurnoEfeitos(h));
    if (!st.fim && m.regen) { m.pv = Math.max(1, m.pv - 30); m.fogo = false; const p0 = m.pv; st.ordem.unshift({ k: 'm', uid: m.uid }); st.idx = 0; tenta(`${id}: regeneração`, () => CB.iniciarTurno()); if (m.pv <= p0 && m.pv > 0 && !st.fim) aviso(`${id}: regeneração não curou no exercício`); }
  });
}

/* 4b. 4 heróis contra cada monstro novo, no nível em que ele aparece nas tabelas, com quantidade orçada pelo motor */
const resM = {};
for (const id of NOVOS) {
  const L = nivelTeste(id);
  const r = resM[id] = { L, q: 0, vit: 0, der: 0, inf: 0, rod: 0, vistos: new Set() };
  for (let k = 0; k < REP_MONSTRO; k++) {
    if (!tenta(`${id}: grupo`, () => novoGrupo(4, L))) continue;
    let inim = [[id, 1]];
    tenta(`${id}: orçar`, () => { inim = GER.orcar([[id, 1]], L); });
    r.q = inim.reduce((s, [, q]) => s + q, 0);
    const res = lutar(inim, `luta ${id} (nv ${L})`);
    if (res.fim === 'vitoria') r.vit++; else if (res.fim === 'derrota') r.der++; else if (res.fim === 'infinito') r.inf++;
    r.rod += res.rodadas;
    for (const a of BEST[id].ac) if (res.log.some(t => t.includes(a.n) || (a.inv && t.startsWith('Surgem')))) r.vistos.add(a.n);
  }
  r.rod = +(r.rod / REP_MONSTRO).toFixed(1);
}

/* 4c. encontros orçados e encontros crus (contratos) em todas as regiões, níveis 1 a 10, grupos de 1, 2, 4 e 6 */
const resR = {};
const sorteados = new Set();
if (!SEM_REGIOES) {
  for (const [reg, Rg] of Object.entries(REGIOES)) {
    const rr = resR[reg] = { lutas: 0, vit: 0, nv4: 0, vit4: 0 };
    for (let L = 1; L <= 10; L++) {
      for (const n of [1, 2, 4, 6]) {
        if (!tenta(`${reg}: grupo`, () => novoGrupo(n, L))) continue;
        Object.assign(R.G.flags, { prologo_fim: true, limiar_aberto: true, imp_ferro_morto: (L + n) % 2 === 0, imp_vida_morto: (L + n) % 3 === 0 });
        for (let k = 0; k < 4; k++) {
          tenta(`${reg}: encontro cru nv ${L}`, () => { const e = GER.encontroRegiao(reg); if (e) for (const [id, q] of e) { if (!BEST[id] || !inteiro(q, 1)) throw new Error(`encontro cru inválido ${JSON.stringify(e)}`); } });
        }
        for (let k = 0; k < REP_REGIAO; k++) {
          let inim = null;
          tenta(`${reg}: encontro orçado nv ${L} x${n}`, () => { inim = GER.encontroOrcado(reg); });
          if (!inim || !inim.length) continue;
          if (inim.some(([id, q]) => !BEST[id] || !inteiro(q, 1))) { falha(`${reg}: encontro orçado inválido ${JSON.stringify(inim)}`); continue; }
          inim.forEach(([id]) => sorteados.add(id));
          const res = lutar(inim, `${reg} nv ${L} x${n}: ${inim.map(([id, q]) => id + '×' + q).join(' ')}`);
          rr.lutas++; if (res.fim === 'vitoria') rr.vit++;
          if (n === 4 && L >= Rg.nv[0] && L <= Rg.nv[1]) { rr.nv4++; if (res.fim === 'vitoria') rr.vit4++; }
        }
      }
    }
  }
}
/* 4d. (--balanco) equilíbrio: 4 heróis na faixa de nível de cada região, com e sem as entradas novas */
const comparacao = {};
if (BALANCO && !SEM_REGIOES && temEnc) {
  const novas = new Set(Object.values(ENC).flat());
  const REP_CMP = 40;
  const rodada = () => {
    const out = {};
    for (const [reg, Rg] of Object.entries(REGIOES)) {
      const o = out[reg] = { lutas: 0, vit: 0, rod: 0, xp: 0, perdas: {} };
      for (let k = 0; k < REP_CMP; k++) {
        const L = Rg.nv[0] + (k % (Rg.nv[1] - Rg.nv[0] + 1));
        if (!tenta(`${reg}: grupo (comparação)`, () => novoGrupo(4, L))) continue;
        Object.assign(R.G.flags, { prologo_fim: true, limiar_aberto: true });
        let inim = null;
        tenta(`${reg}: encontro orçado (comparação)`, () => { inim = GER.encontroOrcado(reg); });
        if (!inim || !inim.length) continue;
        o.xp += GER.xpAjustado(inim) / (GER.XP_NIVEL[L][2] * 4);
        const res = lutar(inim, `${reg} comparação nv ${L}`);
        o.lutas++; o.rod += res.rodadas; if (res.fim === 'vitoria') o.vit++;
        else { const k = `nv ${L}: ${inim.map(([id, q]) => id + '×' + q).join(' ')}`; o.perdas[k] = (o.perdas[k] || 0) + 1; }
      }
    }
    return out;
  };
  const cheias = Object.fromEntries(Object.entries(REGIOES).map(([k, r]) => [k, r.enc]));
  for (const r of Object.values(REGIOES)) r.enc = r.enc.filter(e => !novas.has(e));
  comparacao.sem = rodada();
  for (const [k, r] of Object.entries(REGIOES)) r.enc = cheias[k];
  comparacao.com = rodada();
}

/* ---------- 5. relatório ---------- */
const faixa = nd => { const v = U.ndNum(nd); return v < 1 ? 'ND 1/8 a 1/2' : v <= 2 ? 'ND 1 a 2' : v <= 4 ? 'ND 3 a 4' : v <= 6 ? 'ND 5 a 6' : v <= 9 ? 'ND 7 a 9' : 'ND 10 ou mais'; };
const conta = f => NOVOS.reduce((o, id) => { const k = f(BEST[id]); o[k] = (o[k] || 0) + 1; return o; }, {});
console.log(`Monstros novos: ${NOVOS.length}`);
console.log('  por faixa: ' + Object.entries(conta(m => faixa(m.nd))).map(([k, v]) => `${k}: ${v}`).join(' · '));
console.log('  por ND:    ' + Object.entries(conta(m => m.nd)).sort((a, b) => U.ndNum(a[0]) - U.ndNum(b[0])).map(([k, v]) => `${k}: ${v}`).join(' · '));
console.log('  por tipo:  ' + Object.entries(conta(m => m.tipo)).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}: ${v}`).join(' · '));
if (temEnc) {
  console.log(`Entradas novas de encontro: ${Object.values(ENC).flat().length} em ${Object.keys(ENC).length} regiões (${Object.entries(ENC).map(([r, l]) => `${r} ${l.length}`).join(', ')})`);
  console.log(`Monstros novos fora das tabelas: ${foraDasTabelas.join(', ') || 'nenhum'}`);
}
console.log(`Combates contra cada monstro novo (4 heróis no nível em que ele entra nas tabelas, ${REP_MONSTRO} repetições, quantidade orçada pelo motor):`);
for (const [id, r] of Object.entries(resM)) {
  const nunca = BEST[id].ac.map(a => a.n).filter(n => !r.vistos.has(n));
  console.log(`  ${id.padEnd(28)} ND ${String(BEST[id].nd).padEnd(4)} nv ${String(r.L).padEnd(2)} ×${r.q}  vitórias ${r.vit}/${REP_MONSTRO}  rodadas ≈ ${r.rod}${r.inf ? `  SEM FIM ${r.inf}` : ''}${nunca.length ? `  (não usou: ${nunca.join(', ')})` : ''}`);
}
if (!SEM_REGIOES) {
  console.log('Encontros orçados por região (todos os níveis e grupos; e só 4 heróis na faixa da região):');
  for (const [reg, rr] of Object.entries(resR)) console.log(`  ${REGIOES[reg].n.padEnd(18)} ${rr.vit}/${rr.lutas} vitórias · 4 heróis nv ${REGIOES[reg].nv.join('–')}: ${rr.vit4}/${rr.nv4}`);
  if (comparacao.com) {
    console.log('Equilíbrio (4 heróis na faixa da região; vitórias, rodadas médias e XP ajustado / limiar difícil):');
    const fmt = o => `${String(o.vit).padStart(2)}/${o.lutas} vit · ${(o.rod / Math.max(1, o.lutas)).toFixed(1)} rod · ${(o.xp / Math.max(1, o.lutas)).toFixed(2)}× difícil`;
    for (const reg of Object.keys(comparacao.com)) console.log(`  ${REGIOES[reg].n.padEnd(18)} antes: ${fmt(comparacao.sem[reg])}   com SRD: ${fmt(comparacao.com[reg])}`);
    console.log('  derrotas com as tabelas novas:');
    for (const [reg, o] of Object.entries(comparacao.com)) { const p = Object.entries(o.perdas); if (p.length) console.log(`    ${REGIOES[reg].n}: ${p.map(([k, v]) => `${k}${v > 1 ? ` (${v})` : ''}`).join('; ')}`); }
  }
  const novosSorteados = NOVOS.filter(id => sorteados.has(id));
  console.log(`Monstros novos sorteados em encontros orçados: ${novosSorteados.length}/${NOVOS.length - foraDasTabelas.length} dos que estão nas tabelas`);
}
avisos.forEach(a => console.log('AVISO ' + a));
if (excecoes.size) console.log(`Exceções distintas: ${excecoes.size} (${[...excecoes.values()].reduce((s, v) => s + v, 0)} ocorrências)`);
console.log(falhas ? `\n${falhas} falha(s).` : `\nOK — nenhuma falha (${avisos.length} aviso(s)).`);
process.exit(falhas ? 1 : 0);
