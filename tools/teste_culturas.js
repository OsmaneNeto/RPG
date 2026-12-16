#!/usr/bin/env node
/* Teste de js/culturas.js (+ culturas_2.js): carrega mundo.js e as culturas num vm e confere campos, tamanhos,
   penas, datas de festa, termos proibidos, spoilers e palavras comuns sem acento.
   Uso: node tools/teste_culturas.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const ler = f => fs.readFileSync(path.join(RAIZ, 'js', f), 'utf8');
const ctx = vm.createContext({ console });
const numParte = f => { const m = f.match(/_(\d+)\.js$/); return m ? +m[1] : 1; };
const arquivos = fs.readdirSync(path.join(RAIZ, 'js')).filter(f => /^culturas(_\d+)?\.js$/.test(f)).sort((a, b) => numParte(a) - numParte(b));
vm.runInContext(ler('mundo.js'), ctx, { filename: 'mundo.js' });
for (const f of arquivos) vm.runInContext(ler(f), ctx, { filename: f });
const REGIOES = vm.runInContext('REGIOES', ctx);
const CULTURAS = vm.runInContext('CULTURAS', ctx);
const U = vm.runInContext('CULTURAS_util', ctx);

const erros = [];
const avisos = [];
const erro = (r, m) => erros.push(`${r}: ${m}`);

/* termos proibidos: os mesmos do validador (sensível a maiúsculas, como lá) e os do guia */
const validar = fs.readFileSync(path.join(RAIZ, 'tools', 'validar.js'), 'utf8');
const mP = validar.match(/const PROIBIDOS = \[([^\]]*)\]/);
const PROIBIDOS = mP ? mP[1].split(',').map(s => s.trim().replace(/^'|'$/g, '')).filter(Boolean) : [];
PROIBIDOS.push('Eclipse', 'Apóstolo');
const PROIB_CI = [/pilar/i, /aspecto/i, /eclipse/i];
/* spoilers: as verdades grandes não podem ser explicadas */
const SPOILER = [/cortad[ao]s? em dez/i, /dez pedaços/i, /dez partes/i, /primeiro mundo/i, /mundo anterior/i, /sustent\w* o mundo/i, /seguram o mundo/i, /adaga do primeiro corte/i, /morte una foi/i, /quatro de nós/i];
/* palavras comuns escritas sem acento */
const SEM_ACENTO = ['nao', 'voce', 'voces', 'entao', 'tambem', 'ja', 'so', 'ate', 'la', 'mae', 'maes', 'pao', 'paes', 'coracao', 'agua', 'ninguem', 'alguem', 'tres', 'chao', 'maos', 'irmao', 'irmaos', 'familia', 'proximo', 'ultimo', 'unico', 'historia', 'memoria', 'voce', 'esta', 'sao', 'estao', 'porem', 'apos', 'facil', 'dificil', 'tambem', 'atras', 'alem', 'cafe', 'po', 'pe', 'nos', 'avo'];
const reSemAcento = new RegExp(`(^|[^\\p{L}\\-])(${SEM_ACENTO.filter(w => !['esta', 'nos', 'po', 'pe', 'avo'].includes(w)).join('|')})(?=$|[^\\p{L}])`, 'iu');

const textos = [];
function coleta(o, onde) {
  if (typeof o === 'string') textos.push([onde, o]);
  else if (Array.isArray(o)) o.forEach((x, i) => coleta(x, `${onde}[${i}]`));
  else if (o && typeof o === 'object') for (const k of Object.keys(o)) { if (k !== 'id' && k !== 'pena') coleta(o[k], `${onde}.${k}`); }
}

const frasesN = s => (s.match(/[.!?](\s|$)/g) || []).length;
const lista = (r, c, campo, min) => {
  const v = c[campo];
  if (!Array.isArray(v)) return erro(r, `${campo} não é lista`);
  if (v.length < min) erro(r, `${campo}: ${v.length} itens (mínimo ${min})`);
  v.forEach((x, i) => { if (typeof x !== 'string' || !x.trim()) erro(r, `${campo}[${i}] vazio ou não é texto`); });
  const dup = v.filter((x, i) => v.indexOf(x) !== i);
  if (dup.length) erro(r, `${campo}: repetidos ${JSON.stringify(dup)}`);
};
const texto = (r, c, campo, fmin, fmax) => {
  const v = c[campo];
  if (typeof v !== 'string' || !v.trim()) return erro(r, `${campo} vazio`);
  if (fmin) { const n = frasesN(v); if (n < fmin || n > fmax) erro(r, `${campo}: ${n} frases (esperado ${fmin} a ${fmax})`); }
};

const idsFesta = new Set();
const globais = { estrada: new Map(), noite: new Map(), estalagem: new Map(), pequenas: new Map(), lendas: new Map() };

for (const r of Object.keys(REGIOES)) if (!CULTURAS[r]) erro(r, 'região sem cultura');
for (const r of Object.keys(CULTURAS)) if (!REGIOES[r]) erro(r, 'cultura de região que não existe em REGIOES');

for (const r of Object.keys(CULTURAS)) {
  const c = CULTURAS[r];
  texto(r, c, 'povo');
  texto(r, c, 'resumo', 3, 5);
  for (const k of ['valores', 'tabus', 'saudacoes', 'despedidas', 'expressoes', 'proverbios', 'juramentos']) lista(r, c, k, 4);
  texto(r, c, 'forasteiros', 2, 3);
  if (!c.nomes) erro(r, 'sem nomes');
  else for (const k of ['m', 'f', 'sobrenomes']) {
    const v = c.nomes[k];
    if (!Array.isArray(v) || v.length < 20) erro(r, `nomes.${k}: ${v ? v.length : 0} (mínimo 20)`);
    else { const d = v.filter((x, i) => v.indexOf(x) !== i); if (d.length) erro(r, `nomes.${k} repetidos ${d}`); }
  }
  lista(r, c, 'aparencia', 15);
  texto(r, c, 'roupas');
  texto(r, c, 'arquitetura');
  lista(r, c, 'oficios', 8);
  for (const [k, min] of [['comidas', 6], ['bebidas', 4]]) {
    const v = c[k];
    if (!Array.isArray(v) || v.length < min) erro(r, `${k}: ${v ? v.length : 0} (mínimo ${min})`);
    else v.forEach((x, i) => { if (!x || !x.n || !x.desc) erro(r, `${k}[${i}] sem n/desc`); });
  }
  if (!c.fe || !c.fe.n || !c.fe.desc || !Array.isArray(c.fe.ritos) || c.fe.ritos.length < 3) erro(r, 'fe incompleta (n, desc, 3+ ritos)');
  texto(r, c, 'mortos', 3, 5);
  lista(r, c, 'leis', 5);
  const k = c.castigo;
  if (!k || !k.furto || !k.furtoGrave) erro(r, 'castigo sem furto/furtoGrave');
  else {
    if (!U.PENAS.includes(k.pena)) erro(r, `castigo.pena inválida: ${k.pena}`);
    if (typeof k.multa !== 'number' || !(k.multa > 0)) erro(r, `castigo.multa inválida: ${k.multa}`);
  }
  texto(r, c, 'musica');
  if (!Array.isArray(c.cancoes) || c.cancoes.length < 2) erro(r, 'cancoes: mínimo 2');
  else c.cancoes.forEach((x, i) => { if (!x.n || !Array.isArray(x.versos) || x.versos.length < 2) erro(r, `cancoes[${i}] incompleta`); });
  if (!Array.isArray(c.festas) || c.festas.length < 2 || c.festas.length > 4) erro(r, `festas: ${c.festas ? c.festas.length : 0} (2 a 4)`);
  else c.festas.forEach((f, i) => {
    const o = `festas[${i}]`;
    if (!f.id || !f.id.startsWith(r.split('_')[0])) erro(r, `${o}.id sem prefixo da região: ${f.id}`);
    if (idsFesta.has(f.id)) erro(r, `${o}.id repetido: ${f.id}`); idsFesta.add(f.id);
    if (!f.n || !f.desc || !f.costume) erro(r, `${o} sem n/desc/costume`);
    if (!Number.isInteger(f.dia) || f.dia < 1 || f.dia > 360) erro(r, `${o}.dia fora de 1..360: ${f.dia}`);
    if (!Number.isInteger(f.dur) || f.dur < 1) erro(r, `${o}.dur inválido: ${f.dur}`);
    if (typeof f.precos !== 'number' || f.precos < -20 || f.precos > 30) erro(r, `${o}.precos fora de -20..30: ${f.precos}`);
    if (typeof f.perigo !== 'number' || f.perigo < -2 || f.perigo > 2) erro(r, `${o}.perigo fora de -2..2: ${f.perigo}`);
  });
  if (!c.moeda || !c.moeda.po || !c.moeda.pp || !c.moeda.pc || !c.moeda.nota) erro(r, 'moeda incompleta');
  lista(r, c, 'estrada', 25);
  lista(r, c, 'noite', 12);
  lista(r, c, 'estalagem', 12);
  lista(r, c, 'lendas', 6);
  lista(r, c, 'pequenas', 15);
  for (const g of Object.keys(globais)) (c[g] || []).forEach(s => { if (globais[g].has(s)) erro(r, `${g} repetida em ${globais[g].get(s)}: ${s.slice(0, 60)}`); else globais[g].set(s, r); });
  coleta(c, r);
}

for (const [onde, s] of textos) {
  for (const p of PROIBIDOS) if (s.includes(p)) erros.push(`${onde}: termo proibido "${p}"`);
  for (const p of PROIB_CI) if (p.test(s)) erros.push(`${onde}: termo vetado ${p}`);
  for (const p of SPOILER) if (p.test(s)) erros.push(`${onde}: possível spoiler ${p}`);
  const m = s.match(reSemAcento); if (m) erros.push(`${onde}: palavra sem acento "${m[2]}"`);
  if (/\{[a-z.]+\}/i.test(s)) erros.push(`${onde}: marcador de texto (as frases de cultura não passam pelo motor de marcadores)`);
  if (/\s{2,}/.test(s)) avisos.push(`${onde}: espaço duplo`);
  if (/[a-zà-ú]\.[A-ZÀ-Ú]/.test(s)) avisos.push(`${onde}: falta espaço depois de ponto`);
}

/* utilitários */
if (U.diaDoAno(361) !== 1 || U.diaDoAno(360) !== 360 || U.estacao(1) !== 'primavera' || U.estacao(271) !== 'inverno') erros.push('CULTURAS_util: calendário errado');
if (!U.nome('brumafunda', 'f', () => 0.3)) erros.push('CULTURAS_util.nome falhou');
const f0 = CULTURAS.brumafunda && CULTURAS.brumafunda.festas[0];
if (f0 && (U.festaDoDia('brumafunda', f0.dia) || {}).id !== f0.id) erros.push('CULTURAS_util.festaDoDia falhou');

const tam = arquivos.map(f => `${f} ${(fs.statSync(path.join(RAIZ, 'js', f)).size / 1024).toFixed(0)} KB`).join(', ');
const cont = Object.keys(CULTURAS).map(r => `${r}: ${['estrada', 'noite', 'estalagem', 'pequenas', 'lendas'].map(k => (CULTURAS[r][k] || []).length).join('/')}`).join('\n  ');
console.log(`Culturas: ${Object.keys(CULTURAS).length} de ${Object.keys(REGIOES).length} regiões · ${tam}`);
console.log(`  estrada/noite/estalagem/pequenas/lendas por região:\n  ${cont}`);
if (avisos.length) console.log(`Avisos (${avisos.length}):\n  ${avisos.slice(0, 30).join('\n  ')}`);
if (erros.length) { console.log(`ERROS (${erros.length}):\n  ${erros.join('\n  ')}`); process.exit(1); }
console.log('OK: nenhum erro.');
