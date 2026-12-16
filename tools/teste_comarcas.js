#!/usr/bin/env node
/* Teste de js/comarcas*.js: carrega o mundo, o terreno do jogo (js/mapa.js, ou o MAPA de js/ui2.js) e as comarcas
   num vm e confere campos, tamanhos, coordenadas (terra, região e comarca de centros e marcos), cobertura das regiões,
   distâncias, repetições, termos proibidos, spoilers e palavras comuns sem acento.
   Uso: node tools/teste_comarcas.js [--parcial] [--lista]
     --parcial  não exige todas as regiões (para conferir enquanto o arquivo é escrito)
     --lista    imprime uma linha por comarca */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const JS = path.join(RAIZ, 'js');
const args = process.argv.slice(2);
const PARCIAL = args.includes('--parcial');
const LISTA = args.includes('--lista');
const existe = f => fs.existsSync(path.join(JS, f));
const ler = f => fs.readFileSync(path.join(JS, f), 'utf8');

/* partes de um arquivo (nome.js, nome_2.js...), na ordem */
const partes = nome => fs.readdirSync(JS).filter(f => new RegExp(`^${nome}(_\\d+)?\\.js$`).test(f))
  .sort((a, b) => (+(a.match(/_(\d+)\.js$/) || [0, 1])[1]) - (+(b.match(/_(\d+)\.js$/) || [0, 1])[1]));

/* ---------- ambiente ---------- */
const ctx = vm.createContext({ console, Math, G: { flags: {} } });
const roda = (codigo, nome) => vm.runInContext(codigo, ctx, { filename: nome });
roda(ler('mundo.js'), 'mundo.js');
for (const f of partes('mundo').filter(f => f !== 'mundo.js')) roda(ler(f), f);
for (const f of partes('culturas')) { try { roda(ler(f), f); } catch (e) { console.log(`AVISO: ${f} não carregou (${String(e.message).split('\n')[0]})`); } }
/* terreno: o mapa novo (js/mapa.js) ou o objeto MAPA do mapa antigo (js/ui2.js) */
let fonteMapa = '';
if (existe('mapa.js')) { try { roda(ler('mapa.js'), 'mapa.js'); fonteMapa = 'mapa.js'; } catch (e) { fonteMapa = ''; } }
if (!fonteMapa) {
  const u = ler('ui2.js'), i = u.indexOf('const MAPA = {'), j = u.indexOf('\n};', i);
  if (i < 0 || j < 0) { console.log('ERRO: não achei MAPA em js/mapa.js nem em js/ui2.js'); process.exit(1); }
  roda(u.slice(i, j + 3), 'ui2.js(MAPA)'); fonteMapa = 'ui2.js';
}
const arquivos = partes('comarcas');
if (!arquivos.length) { console.log('ERRO: js/comarcas.js não existe'); process.exit(1); }
for (const f of arquivos) roda(ler(f), f);
const { REGIOES, LOCAIS, TERRENO, MAPA, COMARCAS } = roda('({ REGIOES, LOCAIS, TERRENO, MAPA, COMARCAS })', 'teste');
const CULTURAS = roda('typeof CULTURAS !== "undefined" ? CULTURAS : {}', 'teste');
const G = roda('G', 'teste');

/* região de um ponto do jeito que o jogo classifica (como js/ermos.js): Limiar aberto, ilha = Marés Cinzentas */
const regiaoCom = (u, v, aberto) => { const a = G.flags.limiar_aberto; G.flags.limiar_aberto = aberto ? 1 : 0; try { return MAPA.regiao(u, v); } finally { G.flags.limiar_aberto = a; } };
const naIlha = (u, v) => (TERRENO.ilhas || []).some(([x, y, r]) => Math.hypot(u - x, v - y) < r * 1.25);
function classe(u, v) {
  if (!(MAPA.terra(u, v) > 0)) return null;
  const r1 = regiaoCom(u, v, true);
  if (r1 === 'limiar') return 'limiar';
  if (naIlha(u, v)) return 'mares_cinzentas';
  const r0 = regiaoCom(u, v, false);
  return r0 === r1 ? r0 : null;
}

const erros = [], avisos = [];
const erro = (id, m) => erros.push(`${id}: ${m}`);
const aviso = (id, m) => avisos.push(`${id}: ${m}`);

/* ---------- textos: proibidos, spoilers, acentos ---------- */
const validar = fs.readFileSync(path.join(RAIZ, 'tools', 'validar.js'), 'utf8');
const mP = validar.match(/const PROIBIDOS = \[([^\]]*)\]/);
const PROIBIDOS = mP ? mP[1].split(',').map(s => s.trim().replace(/^'|'$/g, '')).filter(Boolean) : [];
PROIBIDOS.push('Eclipse', 'Apóstolo', 'God Hand', 'Mão de Deus', 'Bando do Falcão', 'Marca do Sacrifício', 'Matadragões', 'Cavaleiro da Caveira');
const PROIB_CI = [/pilar/i, /aspecto/i, /eclipse/i, /behelit/i, /griffith/i];
const SPOILER = [/cortad[ao]s? em dez/i, /dez pedaços/i, /dez partes/i, /dez fragmentos/i, /primeiro mundo/i, /mundo anterior/i, /mundo de antes/i, /outro mundo antes/i,
  /sustent\w* o mundo/i, /seguram o mundo/i, /segura o mundo/i, /mant[eê]m o mundo de p[eé]/i, /adaga do primeiro corte/i, /morte una foi/i, /quatro de nós/i,
  /morte (foi )?partida/i, /cortaram a morte/i, /cortou a morte/i, /pedaços da morte/i, /(queda|morte) d[aoe]s? (imperador|imperatriz|imperadores)[^.]*mundo/i, /mundo (acaba|termina)[^.]*(imperador|imperatriz)/i];
const SEM_ACENTO = ['nao', 'voce', 'voces', 'entao', 'tambem', 'ja', 'so', 'ate', 'la', 'mae', 'maes', 'pao', 'paes', 'coracao', 'agua', 'ninguem', 'alguem', 'tres', 'chao', 'maos',
  'irmao', 'irmaos', 'familia', 'proximo', 'ultimo', 'unico', 'historia', 'memoria', 'sao', 'estao', 'porem', 'apos', 'facil', 'dificil', 'atras', 'alem', 'cafe', 'sera', 'tera', 'havera'];
const reSemAcento = new RegExp(`(^|[^\\p{L}\\-])(${SEM_ACENTO.join('|')})(?=$|[^\\p{L}])`, 'iu');
const textos = [];
function coleta(o, onde) {
  if (typeof o === 'string') textos.push([onde, o]);
  else if (Array.isArray(o)) o.forEach((x, i) => coleta(x, `${onde}[${i}]`));
  else if (o && typeof o === 'object') for (const k of Object.keys(o)) coleta(o[k], `${onde}.${k}`);
}

/* ---------- campos ---------- */
const PREFIXO = { brumafunda: 'bru', vale_putrido: 'val', terra_magra: 'ter', durnhal: 'dur', aelvarin: 'ael', planicie_rubra: 'pla', ermo_branco: 'erm', sahrim: 'sah', cinzal: 'cin', mares_cinzentas: 'mar', limiar: 'lim' };
const TIPOS = ['rio', 'lago', 'serra', 'pico', 'floresta', 'pantano', 'vale', 'desfiladeiro', 'costa', 'ilha', 'deserto', 'geleira', 'ruina_antiga'];
const AGUA = new Set(['rio', 'lago', 'costa']);
const frasesN = s => (String(s).replace(/"[^"]*"/g, 'x').match(/[.!?…](\s|$)/g) || []).length;
const txt = (id, o, campo, min, fmin, fmax) => {
  const v = o[campo];
  if (typeof v !== 'string' || !v.trim()) return erro(id, `${campo} vazio`);
  if (min && v.length < min) erro(id, `${campo} curto demais (${v.length} < ${min})`);
  if (fmin) { const n = frasesN(v); if (n < fmin || n > fmax) erro(id, `${campo}: ${n} frases (esperado ${fmin} a ${fmax})`); }
  if (!['n', 'povo'].includes(campo) && !/[.!?…"”)]$/.test(v.trim())) aviso(id, `${campo} sem pontuação final`);
};
const lst = (id, o, campo, min, tmin) => {
  const v = o[campo];
  if (!Array.isArray(v)) return erro(id, `${campo} não é lista`);
  if (v.length < min) erro(id, `${campo}: ${v.length} itens (mínimo ${min})`);
  v.forEach((x, i) => { if (typeof x !== 'string' || !x.trim()) erro(id, `${campo}[${i}] vazio`); else if (tmin && x.length < tmin) erro(id, `${campo}[${i}] curto (${x.length} < ${tmin}): ${x}`); });
  const dup = v.filter((x, i) => v.indexOf(x) !== i);
  if (dup.length) erro(id, `${campo} repetidos: ${JSON.stringify(dup)}`);
};
const obj = (id, o, campo, chaves, min) => {
  const v = o[campo];
  if (!v || typeof v !== 'object' || Array.isArray(v)) return erro(id, `${campo} não é objeto`);
  for (const k of chaves) if (typeof v[k] !== 'string' || !v[k].trim()) erro(id, `${campo}.${k} vazio`); else if (min && min[k] && v[k].length < min[k]) erro(id, `${campo}.${k} curto (${v[k].length} < ${min[k]})`);
};

const nomesComarca = new Map(), nomesMarco = new Map(), nomesTopo = new Map();
const globais = { estrada: new Map(), pequenas: new Map(), lendas: new Map(), costumes: new Map() };
const nomesLocais = new Set(Object.values(LOCAIS).map(l => l.n));
const porReg = {};
const ids = Object.keys(COMARCAS);

for (const id of ids) {
  const c = COMARCAS[id];
  if (!c || typeof c !== 'object') { erro(id, 'não é objeto'); continue; }
  if (!REGIOES[c.reg]) { erro(id, `região inexistente: ${c.reg}`); continue; }
  (porReg[c.reg] = porReg[c.reg] || []).push(id);
  if (!/^[a-z]{3}_[a-z0-9_]+$/.test(id)) erro(id, 'id fora do padrão (minúsculas ASCII, prefixo de 3 letras e _)');
  if (!id.startsWith(PREFIXO[c.reg] + '_')) erro(id, `id sem o prefixo da região (${PREFIXO[c.reg]}_)`);
  txt(id, c, 'n', 4);
  if (typeof c.n === 'string') { if (nomesComarca.has(c.n)) erro(id, `nome repetido com ${nomesComarca.get(c.n)}`); nomesComarca.set(c.n, id); if (nomesLocais.has(c.n)) aviso(id, `nome igual ao de um local: ${c.n}`); }
  txt(id, c, 'resumo', 280, 3, 4);
  obj(id, c, 'senhor', ['n', 'titulo', 'desc'], { desc: 80 });
  if (c.senhor && typeof c.senhor.desc === 'string') { const n = frasesN(c.senhor.desc); if (n !== 2) erro(id, `senhor.desc: ${n} frases (esperado 2)`); }
  if (c.senhor && typeof c.senhor.titulo === 'string' && /^[A-ZÀ-Ú]/.test(c.senhor.titulo)) aviso(id, 'senhor.titulo com maiúscula (o jogo escreve "obedece a <titulo> <nome>")');
  txt(id, c, 'povo', 8);
  txt(id, c, 'fala', 80);
  if (typeof c.fala === 'string' && (c.fala.match(/"[^"]{3,}"/g) || []).length < 2) erro(id, 'fala: menos de 2 exemplos entre aspas');
  lst(id, c, 'costumes', 3, 50);
  obj(id, c, 'prato', ['n', 'desc'], { desc: 50 });
  obj(id, c, 'bebida', ['n', 'desc'], { desc: 40 });
  obj(id, c, 'santo', ['n', 'desc', 'rito'], { desc: 60, rito: 50 });
  txt(id, c, 'lei', 60);
  txt(id, c, 'conflito', 100, 2, 2);
  if (!Array.isArray(c.marcos)) erro(id, 'marcos não é lista');
  else {
    if (c.marcos.length < 4 || c.marcos.length > 7) erro(id, `marcos: ${c.marcos.length} (4 a 7)`);
    c.marcos.forEach((m, i) => {
      const o = `marcos[${i}]`;
      if (!m || typeof m !== 'object') return erro(id, `${o} não é objeto`);
      if (typeof m.n !== 'string' || m.n.length < 3) erro(id, `${o}.n vazio`);
      else { if (nomesMarco.has(m.n)) erro(id, `${o}.n repetido com ${nomesMarco.get(m.n)}: ${m.n}`); nomesMarco.set(m.n, id); if (nomesLocais.has(m.n)) aviso(id, `${o}.n igual ao de um local: ${m.n}`); if (m.n.length > 34) aviso(id, `${o}.n comprido para o mapa: ${m.n}`); }
      if (!TIPOS.includes(m.tipo)) erro(id, `${o}.tipo inválido: ${m.tipo}`);
      if (typeof m.x !== 'number' || typeof m.y !== 'number' || !(m.x > 0 && m.x < 1 && m.y > 0 && m.y < 1)) erro(id, `${o} sem x/y válidos`);
      if (typeof m.desc !== 'string' || m.desc.length < 40) erro(id, `${o}.desc curto`); else { const n = frasesN(m.desc); if (n < 1 || n > 2) erro(id, `${o}.desc: ${n} frases (1 a 2)`); }
    });
  }
  const t = c.toponimos;
  if (!t || typeof t !== 'object') erro(id, 'sem toponimos');
  else {
    for (const [k, min] of [['prefixos', 4], ['sufixos', 4], ['nomes', 20]]) {
      const v = t[k];
      if (!Array.isArray(v) || v.length < min) { erro(id, `toponimos.${k}: ${v ? v.length : 0} (mínimo ${min})`); continue; }
      v.forEach((x, i) => { if (typeof x !== 'string' || !x.trim()) erro(id, `toponimos.${k}[${i}] vazio`); });
      const dup = v.filter((x, i) => v.indexOf(x) !== i); if (dup.length) erro(id, `toponimos.${k} repetidos: ${dup}`);
    }
    /* nome pronto que já virou lugar feito à mão (outros autores tiram nomes daqui) não serve mais ao gerador: aviso, e precisa sobrar 20 livres */
    const usados = [];
    for (const n of t.nomes || []) { if (nomesTopo.has(n)) erro(id, `toponimo repetido com ${nomesTopo.get(n)}: ${n}`); nomesTopo.set(n, id); if (nomesLocais.has(n)) usados.push(n); }
    if (usados.length) aviso(id, `toponimos já usados por lugares: ${usados.join(', ')}`);
    if (Array.isArray(t.nomes) && t.nomes.length - usados.length < 20) erro(id, `toponimos.nomes: só ${t.nomes.length - usados.length} livres (mínimo 20)`);
  }
  lst(id, c, 'estrada', 10, 30);
  lst(id, c, 'pequenas', 10, 40);
  lst(id, c, 'lendas', 3, 120);
  for (const g of Object.keys(globais)) for (const s of c[g] || []) { if (globais[g].has(s)) erro(id, `${g} repetida em ${globais[g].get(s)}: ${s.slice(0, 50)}`); else globais[g].set(s, id); }
  for (const k of ['estrada', 'pequenas', 'lendas']) for (const r of Object.keys(CULTURAS)) for (const s of (CULTURAS[r] && CULTURAS[r][k]) || []) if ((c[k] || []).includes(s)) erro(id, `${k} copiada da cultura de ${r}: ${s.slice(0, 50)}`);
  const extras = Object.keys(c).filter(k => !['reg', 'n', 'centro', 'resumo', 'senhor', 'povo', 'fala', 'costumes', 'prato', 'bebida', 'santo', 'lei', 'conflito', 'marcos', 'toponimos', 'estrada', 'pequenas', 'lendas'].includes(k));
  if (extras.length) aviso(id, `campos extras: ${extras.join(', ')}`);
  coleta(c, id);
}

/* ---------- geografia ---------- */
const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const centroOk = c => Array.isArray(c.centro) && c.centro.length === 2 && c.centro.every(v => typeof v === 'number' && v > 0 && v < 1);
/* a comarca de um ponto: a de centro mais perto entre as da região (como js/ermos.js) */
const comarcaDe = (reg, p) => { let m = null, dm = Infinity; for (const id of porReg[reg] || []) { const c = COMARCAS[id]; if (!centroOk(c)) continue; const dd = d(c.centro, p); if (dd < dm) { dm = dd; m = id; } } return m; };
const MARGEM = 0.015;
/* com a região incompleta (--parcial), as fatias ainda não são as finais: erro de fatia vira aviso */
const completa = reg => (porReg[reg] || []).length >= (reg === 'limiar' ? 2 : 5);
for (const reg of Object.keys(porReg)) {
  for (const id of porReg[reg]) {
    const c = COMARCAS[id];
    if (!centroOk(c)) { erro(id, 'centro inválido'); continue; }
    const [x, y] = c.centro, t = MAPA.terra(x, y), k = classe(x, y);
    if (!(t > MARGEM)) erro(id, `centro fora da terra (terra = ${t.toFixed(3)})`);
    if (k !== reg) erro(id, `centro em ${k || 'mar'}, não em ${reg}`);
    if (reg !== 'mares_cinzentas' && regiaoCom(x, y, reg === 'limiar') !== reg) erro(id, `MAPA.regiao(centro) = ${regiaoCom(x, y, reg === 'limiar')}`);
    for (const [i, m] of (c.marcos || []).entries()) {
      if (typeof m.x !== 'number' || typeof m.y !== 'number') continue;
      const p = [m.x, m.y], o = `marcos[${i}] ${m.n}`;
      const bom = q => MAPA.terra(q[0], q[1]) > 0.005 && classe(q[0], q[1]) === reg && comarcaDe(reg, q) === id;
      if (bom(p)) { if (!AGUA.has(m.tipo) && !(MAPA.terra(m.x, m.y) > MARGEM)) aviso(id, `${o}: muito na beira da água`); continue; }
      if (AGUA.has(m.tipo)) {
        let perto = false;
        for (let a = 0; a < 16 && !perto; a++) for (const r of [0.008, 0.016, 0.025]) { const q = [m.x + Math.cos(a * Math.PI / 8) * r, m.y + Math.sin(a * Math.PI / 8) * r]; if (bom(q)) { perto = true; break; } }
        if (!perto) (completa(reg) ? erro : aviso)(id, `${o}: (${m.x}, ${m.y}) longe da terra desta comarca`);
      } else {
        const k2 = classe(m.x, m.y);
        const onde = !(MAPA.terra(m.x, m.y) > 0) ? 'no mar' : k2 !== reg ? `em ${k2}` : `na comarca ${comarcaDe(reg, p)}`;
        (k2 === reg && MAPA.terra(m.x, m.y) > 0 && !completa(reg) ? aviso : erro)(id, `${o}: (${m.x}, ${m.y}) ${onde}`);
      }
      if (d(p, c.centro) > 0.15) aviso(id, `${o}: longe do centro (${d(p, c.centro).toFixed(3)})`);
    }
    const ms = c.marcos || [];
    for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) if (d([ms[i].x, ms[i].y], [ms[j].x, ms[j].y]) < 0.01) aviso(id, `marcos ${ms[i].n} e ${ms[j].n} quase no mesmo ponto`);
  }
  /* distâncias entre centros da mesma região */
  const lista = porReg[reg].filter(id => centroOk(COMARCAS[id]));
  for (let i = 0; i < lista.length; i++) for (let j = i + 1; j < lista.length; j++) {
    const dd = d(COMARCAS[lista[i]].centro, COMARCAS[lista[j]].centro);
    if (dd < 0.04) erro(`${lista[i]} × ${lista[j]}`, `centros a ${dd.toFixed(3)} (mínimo 0,04)`);
  }
}
/* cobertura: cada célula de terra da região está perto de algum centro, e cada comarca tem uma fatia razoável */
const cobertura = {};
{
  const N = 220, cel = {};
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = (i + 0.5) / N, v = (j + 0.5) / N; if (!(MAPA.terra(u, v) > 0.02)) continue; const k = classe(u, v); if (k) (cel[k] = cel[k] || []).push([u, v]); }
  for (const reg of Object.keys(REGIOES)) {
    const lista = (porReg[reg] || []).filter(id => centroOk(COMARCAS[id]));
    if (!lista.length || !cel[reg]) continue;
    let pior = 0; const fatia = Object.fromEntries(lista.map(id => [id, 0]));
    for (const p of cel[reg]) { const id = comarcaDe(reg, p); fatia[id]++; pior = Math.max(pior, d(COMARCAS[id].centro, p)); }
    const tot = cel[reg].length, menor = Math.min(...Object.values(fatia)) / tot;
    cobertura[reg] = { pior, menor, fatia };
    const ruim = completa(reg) ? erro : aviso;
    if (pior > 0.13) ruim(reg, `cobertura: há terra a ${pior.toFixed(3)} do centro mais perto (máximo 0,13)`);
    if (menor < 1 / lista.length / 3.5) ruim(reg, `cobertura desigual: a menor comarca tem ${(menor * 100).toFixed(1)}% da região`);
  }
}

/* ---------- contagem por região ---------- */
for (const reg of Object.keys(REGIOES)) {
  const n = (porReg[reg] || []).length;
  const [a, b] = reg === 'limiar' ? [2, 3] : [5, 7];
  if (n > b) erro(reg, `${n} comarcas (máximo ${b})`);
  if (n < a) (PARCIAL ? aviso : erro)(reg, `${n} comarcas (mínimo ${a})`);
}

/* ---------- textos ---------- */
for (const [onde, s] of textos) {
  for (const p of PROIBIDOS) if (s.includes(p)) erros.push(`${onde}: termo proibido "${p}"`);
  for (const p of PROIB_CI) if (p.test(s)) erros.push(`${onde}: termo vetado ${p}`);
  for (const p of SPOILER) if (p.test(s)) erros.push(`${onde}: possível spoiler ${p}`);
  const m = s.match(reSemAcento); if (m) erros.push(`${onde}: palavra sem acento "${m[2]}"`);
  if (/\{[a-z.]+\}/i.test(s)) erros.push(`${onde}: marcador de texto`);
  if (/\s{2,}/.test(s)) avisos.push(`${onde}: espaço duplo`);
  if (/[a-zà-ú][.!?][A-ZÀ-Ú]/.test(s)) avisos.push(`${onde}: falta espaço depois de ponto`);
  if ((s.match(/"/g) || []).length % 2) avisos.push(`${onde}: aspas desemparelhadas`);
  if (/[“”‘’]/.test(s)) avisos.push(`${onde}: aspas tipográficas (use ")`);
}

/* ---------- arquivos ---------- */
const tam = arquivos.map(f => { const kb = fs.statSync(path.join(JS, f)).size / 1024; if (kb > 160) erros.push(`${f}: ${kb.toFixed(0)} KB (divida em partes de até ~150 KB)`); else if (kb > 150) avisos.push(`${f}: ${kb.toFixed(0)} KB`); return `${f} ${kb.toFixed(0)} KB`; });

/* ---------- relatório ---------- */
console.log(`Comarcas: ${ids.length} (terreno de ${fonteMapa}) · ${tam.join(', ')}`);
for (const reg of Object.keys(REGIOES)) {
  const l = porReg[reg] || [], cb = cobertura[reg];
  console.log(`  ${reg}: ${l.length}${cb ? ` · terra até ${cb.pior.toFixed(3)} de um centro · menor fatia ${(cb.menor * 100).toFixed(0)}%` : ''}`);
  if (LISTA) for (const id of l) { const c = COMARCAS[id]; console.log(`     ${id} [${c.centro}] ${c.n} · ${c.senhor && c.senhor.titulo} ${c.senhor && c.senhor.n} · ${(c.marcos || []).length} marcos, ${((c.toponimos || {}).nomes || []).length} nomes, ${(c.estrada || []).length}/${(c.pequenas || []).length}/${(c.lendas || []).length}`); }
}
if (avisos.length) console.log(`Avisos (${avisos.length}):\n  ${avisos.slice(0, 40).join('\n  ')}`);
if (erros.length) { console.log(`ERROS (${erros.length}):\n  ${erros.slice(0, 120).join('\n  ')}`); process.exit(1); }
console.log('OK: nenhum erro.');
