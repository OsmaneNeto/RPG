#!/usr/bin/env node
/* Checa o mundo aberto (js/mundo_2.js) e o conteúdo dos lugares (js/lugares*.js).
   - todo lugar m2_ cai em terra (MAPA.terra > 0) e na própria região (MAPA.regiao === reg);
     as Marés Cinzentas não têm semente de região no mapa, então lá se exige estar numa ilha de TERRENO.ilhas;
   - distância mínima de 0,025 entre quaisquer dois lugares;
   - toda estrada nova liga ids existentes, sem repetir estrada; cada lugar novo tem de 1 a 3 estradas;
   - lojas novas só com itens de SRD.itens; masmorras com tema e monstros válidos;
   - todo lugar novo é alcançável a partir de Vau-das-Lápides e tem chegada; os escondidos têm um jeito de ser descobertos;
   - prefixo l_ em tudo o que lugares*.js registra.
   Uso: node tools/m2_checar.js [--lista] */
'use strict';
const { criar } = require('./m2_ambiente');
const A = criar();
const { R } = A;
const { LOCAIS, ESTRADAS, REGIOES, LOJAS, TERRENO, MAPA, SRD, BEST, C } = R;
R.G = { flags: { limiar_aberto: true } };
const lista = process.argv.includes('--lista');
/* --reg a,b: só cobra chegada e rumor dos lugares dessas regiões (útil enquanto as outras partes não existem) */
const iReg = process.argv.indexOf('--reg');
const soReg = iReg > 0 ? process.argv[iReg + 1].split(',') : null;

let falhas = 0;
const falha = m => { falhas++; console.log('FALHA: ' + m); };
const info = [];

if (!A.temM2) { console.log('js/mundo_2.js não encontrado.'); process.exit(1); }
const novos = Object.keys(LOCAIS).filter(id => id.startsWith('m2_'));
const originais = A.antes.locais;
for (const id of originais) if (!LOCAIS[id]) falha(`local original sumiu: ${id}`);
if (novos.some(id => originais.includes(id))) falha('id m2_ colidiu com local original');

/* 1. terra e região */
const naIlha = (x, y) => TERRENO.ilhas.some(([ix, iy, r]) => Math.hypot(x - ix, y - iy) < r);
for (const id of novos) {
  const L = LOCAIS[id];
  if (!REGIOES[L.reg]) { falha(`${id}: região inexistente ${L.reg}`); continue; }
  const t = MAPA.terra(L.x, L.y);
  if (!(t > 0)) falha(`${id}: cai no mar (terra ${t.toFixed(3)})`);
  const rg = MAPA.regiao(L.x, L.y);
  if (L.reg === 'mares_cinzentas') { if (!naIlha(L.x, L.y)) falha(`${id}: Marés Cinzentas fora de ilha`); }
  else if (rg !== L.reg) falha(`${id}: região do mapa é ${rg}, esperado ${L.reg}`);
  for (const k of ['n', 'reg', 'x', 'y', 'tipo', 'desc']) if (L[k] === undefined) falha(`${id}: falta ${k}`);
  if (!['cidade', 'vila', 'templo', 'ruina', 'masmorra', 'fortaleza', 'porto', 'marco', 'palacio'].includes(L.tipo)) falha(`${id}: tipo inválido ${L.tipo}`);
  for (const s of L.serv || []) if (!['taverna', 'templo', 'loja', 'ferreiro', 'quadro', 'porto'].includes(s)) falha(`${id}: serviço inválido ${s}`);
  if ((L.serv || []).includes('loja') && !LOJAS[L.loja]) falha(`${id}: loja inexistente ${L.loja}`);
  if (lista) info.push(`${id.padEnd(22)} ${L.reg.padEnd(16)} terra ${t.toFixed(2)} mapa=${rg}`);
}

/* 2. distância mínima */
const todos = Object.entries(LOCAIS);
let menor = 9, par = '';
for (let i = 0; i < todos.length; i++) for (let j = i + 1; j < todos.length; j++) {
  const [a, A1] = todos[i], [b, B1] = todos[j];
  if (!a.startsWith('m2_') && !b.startsWith('m2_')) continue;
  const d = Math.hypot(A1.x - B1.x, A1.y - B1.y);
  if (d < menor) { menor = d; par = `${a} e ${b}`; }
  if (d < 0.025) falha(`${a} e ${b} a ${d.toFixed(3)} (mínimo 0,025)`);
}

/* 3. estradas */
const novas = ESTRADAS.slice(A.antes.estradas);
const chave = (a, b) => [a, b].sort().join('|');
const vistas = new Set();
for (const [a, b] of ESTRADAS.slice(0, A.antes.estradas)) vistas.add(chave(a, b));
const grau = {};
for (const e of novas) {
  const [a, b, dias, o] = e;
  if (!LOCAIS[a] || !LOCAIS[b]) { falha(`estrada com id inexistente: ${a} - ${b}`); continue; }
  if (a === b) falha(`estrada de ${a} para ele mesmo`);
  if (!a.startsWith('m2_') && !b.startsWith('m2_')) falha(`estrada nova entre dois lugares antigos: ${a} - ${b}`);
  if (typeof dias !== 'number' || dias <= 0) falha(`estrada ${a} - ${b}: dias inválido`);
  if (o && Object.keys(o).some(k => !['mar', 'oculta'].includes(k))) falha(`estrada ${a} - ${b}: opção desconhecida`);
  const k = chave(a, b);
  if (vistas.has(k)) falha(`estrada repetida: ${a} - ${b}`);
  vistas.add(k);
  const d = Math.hypot(LOCAIS[a].x - LOCAIS[b].x, LOCAIS[a].y - LOCAIS[b].y);
  const razao = dias / d;
  if (!o || !o.mar) { if (razao < 5 || razao > 16) falha(`estrada ${a} - ${b}: ${dias} dias para distância ${d.toFixed(3)} (fora da proporção)`); }
  for (const x of [a, b]) grau[x] = (grau[x] || 0) + 1;
}
for (const id of novos) {
  const g = grau[id] || 0;
  if (g < 1 || g > 3) falha(`${id}: ${g} estradas (o pedido é de 1 a 3)`);
}
const ilhaMar = id => ESTRADAS.filter(([a, b, , o]) => (a === id || b === id)).every(([, , , o]) => o && o.mar);
for (const id of novos) if (LOCAIS[id].reg === 'mares_cinzentas' && !ilhaMar(id)) falha(`${id}: ilha com estrada por terra`);

/* 4. alcance a partir de Vau-das-Lápides (todas as estradas, inclusive as ocultas e as de barco) */
const viz = {};
for (const [a, b] of ESTRADAS) { (viz[a] = viz[a] || []).push(b); (viz[b] = viz[b] || []).push(a); }
const alc = new Set(['vau_lapides']); const fila = ['vau_lapides'];
while (fila.length) { const u = fila.shift(); for (const v of viz[u] || []) if (!alc.has(v)) { alc.add(v); fila.push(v); } }
for (const id of novos) if (!alc.has(id)) falha(`${id}: inalcançável a partir de Vau-das-Lápides`);
const encadeados = novos.filter(id => !(viz[id] || []).some(v => !v.startsWith('m2_')));

/* 5. lojas e masmorras */
for (const [k, l] of Object.entries(LOJAS)) if (!A.antes.lojas.includes(k)) {
  if (!k.startsWith('m2_')) falha(`loja nova sem prefixo m2_: ${k}`);
  for (const it of l.itens) if (!SRD.itens[it]) falha(`loja ${k}: item inexistente ${it}`);
}
const temas = A.run('Object.keys(GER.temas).filter(k => GER.temas[k])');
for (const id of novos) {
  const m = LOCAIS[id].mas;
  if (!m) continue;
  if (!temas.includes(m.tema)) falha(`${id}: tema de masmorra inválido ${m.tema}`);
  for (const grupo of [...m.inim, m.chefe || []]) for (const [mon, q] of grupo) if (!BEST[mon] || typeof q !== 'number') falha(`${id}: monstro inválido ${mon}`);
  if (!(m.nv >= 1 && m.salas >= 3)) falha(`${id}: masmorra com nv/salas inválidos`);
}

/* 6. conteúdo dos lugares (lugares*.js) */
const doLugares = o => o && o.origem === 'lugares';
const temConteudo = Object.values(C.cenas).some(doLugares);
let nMis = 0, nRum = 0, nCheg = 0;
if (temConteudo) {
  const descobertos = new Set();
  for (const r of C.rumores.filter(doLugares)) { nRum++; if (r.descobre) descobertos.add(r.descobre); }
  const varrerFx = fx => (fx || []).forEach(f => { if (f && f.descobre) descobertos.add(f.descobre); });
  for (const c of Object.values(C.cenas)) for (const no of Object.values(c.nos || {})) {
    varrerFx(no.fx);
    for (const op of no.op || []) { varrerFx(op.fx); varrerFx(op.okFx); varrerFx(op.falhaFx); }
  }
  for (const id of novos.filter(i => !soReg || soReg.includes(LOCAIS[i].reg))) {
    const ch = (C.chegadas[id] || []).filter(doLugares);
    if (!ch.length) falha(`${id}: sem chegada em lugares*.js`); else nCheg++;
    if (!LOCAIS[id].conhecido && !descobertos.has(id)) falha(`${id}: escondido e nada o descobre (rumor ou descobre)`);
    if (!C.rumores.some(r => doLugares(r) && r.descobre === id) && !LOCAIS[id].conhecido) falha(`${id}: sem rumor que aponte para ele`);
  }
  /* prefixo l_ */
  const pre = (id, tipo) => { if (!String(id).startsWith('l_')) falha(`${tipo} sem prefixo l_: ${id}`); };
  for (const [id, c] of Object.entries(C.cenas)) if (doLugares(c)) pre(id, 'cena');
  for (const [id, m] of Object.entries(C.missoes)) if (doLugares(m)) { pre(id, 'missão'); nMis++; }
  for (const e of C.eventos.filter(doLugares)) pre(e.id, 'evento');
  for (const g of C.gatilhos.filter(doLugares)) pre(g.id, 'gatilho');
  const fontes = require('fs').readdirSync(require('path').join(A.R && __dirname, '..', 'js')).filter(f => /^lugares(_\d+)?\.js$/.test(f))
    .map(f => require('fs').readFileSync(require('path').join(__dirname, '..', 'js', f), 'utf8')).join('\n');
  for (const id of Object.keys(C.pnjs)) if (fontes.includes(`C.pnj('${id}'`)) pre(id, 'pnj');
  for (const id of Object.keys(C.monstrosNovos)) if (fontes.includes(`C.monstro('${id}'`)) pre(id, 'monstro');
  for (const id of Object.keys(C.itensNovos)) if (fontes.includes(`C.item('${id}'`)) pre(id, 'item');
  for (const id of Object.keys(C.efeitosNovos)) if (fontes.includes(`C.efeito('${id}'`)) pre(id, 'efeito');
  const flagsEscritas = new Set();
  const varrerFlags = fx => (fx || []).forEach(f => { for (const k of ['flag', 'limpa', 'soma']) if (f && f[k] !== undefined) flagsEscritas.add(f[k]); });
  for (const c of Object.values(C.cenas)) if (doLugares(c)) for (const no of Object.values(c.nos || {})) {
    varrerFlags(no.fx);
    for (const op of no.op || []) { varrerFlags(op.fx); varrerFlags(op.okFx); varrerFlags(op.falhaFx); }
  }
  for (const f of flagsEscritas) pre(f, 'flag');
  /* palavras proibidas pela regra de spoiler */
  for (const p of ['Pilar', 'Pilares', 'Aspecto', 'Aspectos']) if (new RegExp('\\b' + p + '\\b').test(fontes)) falha(`termo de spoiler "${p}" em lugares*.js`);
}

/* ---------- Relatório ---------- */
const porReg = {};
for (const id of novos) porReg[LOCAIS[id].reg] = (porReg[LOCAIS[id].reg] || 0) + 1;
console.log(`Lugares novos: ${novos.length} (${Object.entries(porReg).map(([r, n]) => `${REGIOES[r].n} ${n}`).join(', ')})`);
console.log(`Conhecidos de início: ${novos.filter(id => LOCAIS[id].conhecido).join(', ')}`);
console.log(`Estradas novas: ${novas.length} (${novas.filter(e => e[3] && e[3].mar).length} de barco, ${novas.filter(e => e[3] && e[3].oculta).length} ocultas) · ilhas novas: ${TERRENO.ilhas.length - A.antes.ilhas}`);
console.log(`Lojas novas: ${Object.keys(LOJAS).filter(k => !A.antes.lojas.includes(k)).join(', ')}`);
console.log(`Menor distância envolvendo lugar novo: ${menor.toFixed(3)} (${par})`);
console.log(`Sem estrada para lugar antigo (rumor deve esperar o vizinho): ${encadeados.join(', ') || 'nenhum'}`);
if (temConteudo) console.log(`Conteúdo: ${nCheg} chegadas, ${nMis} missões, ${nRum} rumores.`);
if (lista) console.log(info.join('\n'));
console.log(falhas ? `\n${falhas} falha(s).` : '\nOK — nenhuma falha.');
process.exit(falhas ? 1 : 0);
