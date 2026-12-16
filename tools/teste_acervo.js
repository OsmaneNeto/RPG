#!/usr/bin/env node
/* Teste do acervo de imagens reais (js/acervo.js + assets/acervo/).
   Confere: cobertura total (BEST, C.pnjs, papéis do diálogo, regiões × tipos de lugar, obras-chave,
   figuras de combate), que cada arquivo existe, tem formato e tamanho razoáveis, e que toda imagem
   tem crédito completo com licença aceita (domínio público ou CC0).
   Uso: node tools/teste_acervo.js [--detalhe] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { carregarJogo } = require('./sonda');

const RAIZ = path.resolve(__dirname, '..');
const detalhe = process.argv.includes('--detalhe');
const J = carregarJogo({ mudo: true });
/* o acervo pode ainda não estar na ordem de carga: carrega à parte */
if (J.ev('typeof ACERVO') === 'undefined') vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', 'acervo.js'), 'utf8'), J.ctx, { filename: 'js/acervo.js' });
const A = J.ev('ACERVO');

let erros = 0, avisos = 0;
const falha = (m, l) => { erros++; console.log('FALHA ' + m + (l && l.length ? ` (${l.length}): ` + l.slice(0, detalhe ? 400 : 12).join(', ') + (l.length > (detalhe ? 400 : 12) ? ' ...' : '') : '')); };
const aviso = m => { avisos++; console.log('aviso ' + m); };
const ok = m => console.log('ok    ' + m);

/* ---------- dimensões a partir do cabeçalho ---------- */
function dims(buf) {
  if (buf[0] === 0x89 && buf[1] === 0x50) return { tipo: 'png', w: buf.readUInt32BE(16), h: buf.readUInt32BE(20), alfa: buf[25] === 6 || buf[25] === 4 || buf[25] === 3 };
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { tipo: 'jpg', h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return null;
}
const LIMITES = { retratos: { kb: 48, w: 320, h: 400 }, fundos: { kb: 180, w: 1280, h: 560 }, obras: { kb: 450, max: 1600 }, figuras: { kb: 130, h: 520 } };
const LIC_OK = /^(Domínio público|CC0)/;

/* ---------- arquivos e créditos ---------- */
const usados = new Set();
const junta = v => { if (!v) return; if (typeof v === 'string') usados.add(v); else if (Array.isArray(v)) v.forEach(junta); else Object.values(v).forEach(junta); };
junta(A.monstros); junta(A.pnjs); junta(A.pessoas); junta(A.fundos); junta(A.obras);
for (const [nome, g] of Object.entries(A.figuras)) for (const v of Object.values(g)) {
  if (nome === 'regras' || nome === 'reserva' || nome === 'familia_de' || nome === 'tipo_familia') continue; if (Array.isArray(v) && typeof v[0] === 'string') usados.add(v[0]); else if (Array.isArray(v)) v.forEach(x => usados.add(x[0])); }
const semArq = [], ruins = [], semCred = [], licRuim = [];
let total = 0;
for (const a of usados) {
  const f = path.join(RAIZ, 'assets', 'acervo', a);
  if (!fs.existsSync(f)) { semArq.push(a); continue; }
  const b = fs.readFileSync(f), d = dims(b), L = LIMITES[a.split('/')[0]], kb = b.length / 1024;
  total += b.length;
  if (!d || !L) { ruins.push(a + ' (formato)'); continue; }
  if (kb < 3 || kb > L.kb) ruins.push(`${a} (${kb.toFixed(0)} KB)`);
  if (L.w && (d.w !== L.w || d.h !== L.h)) ruins.push(`${a} (${d.w}x${d.h})`);
  if (L.max && Math.max(d.w, d.h) > L.max) ruins.push(`${a} (${d.w}x${d.h})`);
  if (L.h && !L.w && Math.abs(d.h - L.h) > 40) ruins.push(`${a} (altura ${d.h})`);
  if (a.startsWith('figuras/') && (d.tipo !== 'png' || !d.alfa)) ruins.push(a + ' (sem transparência)');
  const c = A.creditos[a];
  if (!c || !c.t || !c.autor || !c.fonte || !c.url || !c.licenca) semCred.push(a);
  else if (!LIC_OK.test(c.licenca)) licRuim.push(`${a}: ${c.licenca}`);
}
semArq.length ? falha('arquivos que não existem', semArq) : ok(`${usados.size} arquivos referenciados existem`);
ruins.length ? falha('arquivos com tamanho ou formato fora do padrão', ruins) : ok('tamanhos e formatos dentro do padrão');
semCred.length ? falha('imagens sem crédito completo', semCred) : ok('toda imagem tem crédito (título, autor, acervo, URL, licença)');
licRuim.length ? falha('licença não aceita', licRuim) : ok('todas as licenças são domínio público ou CC0');
const MB = total / 1048576;
MB > 60 ? falha(`acervo grande demais: ${MB.toFixed(1)} MB`) : ok(`tamanho total ${MB.toFixed(1)} MB`);
/* órfãos */
const naPasta = [];
const raizA = path.join(RAIZ, 'assets', 'acervo');
if (fs.existsSync(raizA)) for (const p of fs.readdirSync(raizA)) { const d = path.join(raizA, p); if (fs.statSync(d).isDirectory()) for (const f of fs.readdirSync(d)) naPasta.push(p + '/' + f); }
const orfaos = naPasta.filter(a => !usados.has(a));
if (orfaos.length) aviso(`${orfaos.length} arquivos em assets/acervo sem uso: ${orfaos.slice(0, 8).join(', ')}`);

/* ---------- cobertura ---------- */
const cob = J.ev('ACERVO.cobertura()').faltam;
const nomes = { monstros: 'monstros sem retrato', pnjs: 'PNJs sem retrato', pessoas: 'pessoas (papel|g|idade|região) sem retrato', fundos: 'região|tipo sem fundo', obras: 'obras-chave faltando', figuras: 'monstros sem figura de combate', figurasPessoa: 'pessoas sem figura de combate' };
/* as paisagens (região|tipo) passaram para js/paisagens.js (PAISAGENS_REAIS): aqui só avisam */
const OPCIONAL = ['fundos'];
for (const k of Object.keys(nomes)) {
  if (cob[k] && cob[k].length) { if (OPCIONAL.includes(k)) aviso(`${nomes[k]} (${cob[k].length}), não obrigatório: as paisagens ficam em js/paisagens.js`); else falha(nomes[k], cob[k]); }
  else ok(nomes[k].replace(/ sem .*| faltando/, '') + ': cobertura total');
}
/* PNJ que luta: todo PNJ tem figura (própria ou de gente do mesmo papel) */
const pnjSemFig = J.ev('Object.keys(C.pnjs).filter(id => !ACERVO.figuraPnj(id))');
pnjSemFig.length ? falha('PNJs sem figura de combate', pnjSemFig) : ok('PNJs: figura de combate para todos');
/* chefes com retrato próprio (não compartilhado com monstro comum) */
const chefes = J.ev('Object.keys(BEST).filter(id => BEST[id].chefe)');
const contagem = {};
for (const id of Object.keys(A.monstros)) contagem[A.monstros[id]] = (contagem[A.monstros[id]] || []).concat(id);
/* pode dividir com a versão não-chefe do mesmo personagem (Teodric aliado e Teodric inimigo) */
const mesmo = (a, b) => { const n = id => J.ev(`(BEST['${id}'] && BEST['${id}'].n) || ''`).toLowerCase().split(/[\s,]+/).filter(w => w.length >= 5); const x = n(a); return n(b).some(w => x.includes(w)); };
const chefeDividido = chefes.filter(id => A.monstros[id] && contagem[A.monstros[id]].some(o => !J.ev(`!!(BEST['${o}'] && BEST['${o}'].chefe)`) && !mesmo(id, o)));
chefeDividido.length ? falha('chefes que dividem retrato com monstro comum', chefeDividido.map(id => `${id}=${contagem[A.monstros[id]].join('/')}`)) : ok(`${chefes.length} chefes com retrato próprio`);
/* determinismo */
const p = { id: 'teste-1', papel: 'ferreiro', g: 'f', idade: 'velho', reg: 'durnhal' };
const a1 = J.ev(`JSON.stringify(ACERVO.pessoa(${JSON.stringify(p)}))`), a2 = J.ev(`JSON.stringify(ACERVO.pessoa(${JSON.stringify(p)}))`);
a1 === a2 && a1 !== 'null' ? ok('escolha determinística') : falha('pessoa() não é determinística');
/* cena sem repetição: 6 PNJs diferentes não podem sair com a mesma figura */
const rep = J.ev(`(() => { const ids = Object.keys(C.pnjs).slice(0, 6); const fs = ACERVO.figurasDistintas(ids.map(pnj => ({ pnj }))); const s = fs.filter(Boolean).map(f => f.src); return s.length - new Set(s).size; })()`);
rep === 0 ? ok('figurasDistintas: PNJs distintos numa cena não repetem figura') : falha(`figurasDistintas repetiu ${rep} figura(s)`);
const semArte = J.ev(`ACERVO.SEM_ARTE.filter(id => ACERVO.figura(id) || ACERVO.monstro(id))`);
semArte.length ? falha('o Serafim e as cabeças devem ficar sem arte (só vídeo)', semArte) : ok('Serafim e cabeças sem arte do acervo (só vídeo)');
const f1 = J.ev(`JSON.stringify(ACERVO.figura(Object.keys(BEST)[0]))`);
/altura/.test(f1) && /"olha":"[edf]"/.test(f1) && /"cor":(true|false)/.test(f1) ? ok('figura() devolve altura, olha e cor') : falha('figura() sem altura/olha/cor: ' + f1);
/* cada figura tem lado (olha) e marca de cor */
const semLado = Object.keys(A.figuras.olha || {}).length ? [...new Set(Object.values(A.figuras.familias).flat().map(p => p[0]).concat(Object.values(A.figuras.monstros).map(p => p[0])))].filter(a => !['e', 'd', 'f'].includes((A.figuras.olha || {})[a]) || typeof (A.figuras.cor || {})[a] !== 'boolean') : ['(sem mapa olha)'];
semLado.length ? falha('figuras sem olha (e|d|f) ou sem cor (true|false)', semLado) : ok('toda figura tem olha e cor');
const nCor = Object.values(A.figuras.cor || {}).filter(Boolean).length, nFig = Object.keys(A.figuras.cor || {}).length;
ok(`figuras em cor: ${nCor} de ${nFig}`);
/* cópias do mesmo inimigo alternam figura quando a família tem mais de uma */
const copias = J.ev(`(() => { const id = 'esqueleto'; const fs = ACERVO.figurasDistintas([{ monstro: id }, { monstro: id }, { monstro: id }]); return fs.map(f => f && f.src); })()`);
new Set(copias).size >= 2 ? ok('cópias do mesmo inimigo alternam figura (' + copias.map(s => s.split('/').pop()).join(', ') + ')') : falha('Esqueleto A e B saíram com a mesma figura', copias);
const posada = Object.keys(A.figuras.cor || {}).filter(a => /posada|gobbo/.test(a));
posada.length ? falha('figuras caricatas ainda no acervo', posada) : ok('sem calaveras de Posada nem Gobbi de Callot nas figuras');

console.log(`\n${erros ? 'REPROVADO' : 'APROVADO'}: ${erros} falha(s), ${avisos} aviso(s).`);
process.exit(erros ? 1 : 0);
