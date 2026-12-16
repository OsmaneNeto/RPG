#!/usr/bin/env node
/* Teste do acervo de música real (js/musica_acervo.js + assets/musica/).
   Confere: o módulo carrega no Node (vm) sem DOM; cada faixa tem os campos certos; cada arquivo existe,
   tem tamanho > 0 e cabeçalho Ogg ("OggS") ou MP3 (ID3 ou frame sync); a duração declarada bate com a do
   arquivo (Ogg Vorbis); a licença está no conjunto permitido; nenhuma faixa sacra sai do epílogo ('epilogo' e os momentos 'epilogo_*');
   todo contexto tem faixa (os principais, pelo menos 4; cada momento do epílogo, pelo menos 1); explorar e cidade
   têm faixa de cada reino; os campos novos (reinos, entradas, abertura, morte) são válidos; nenhuma obra de
   compositor protegido no Brasil (morte depois de 1955); e o total cabe no orçamento (560 MB).
   Uso: node tools/teste_musica_acervo.js [--detalhe] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const detalhe = process.argv.includes('--detalhe');
let erros = 0, avisos = 0;
const falha = (m, l) => { erros++; console.log('FALHA ' + m + (l && l.length ? ` (${l.length}): ` + l.slice(0, detalhe ? 400 : 12).join(', ') + (l.length > (detalhe ? 400 : 12) ? ' ...' : '') : '')); };
const aviso = m => { avisos++; console.log('aviso ' + m); };
const ok = m => console.log('ok    ' + m);

/* ---------- carga num contexto vazio (sem window, document, Audio) ---------- */
const ctx = vm.createContext({ console });
try {
  vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', 'musica_acervo.js'), 'utf8'), ctx, { filename: 'js/musica_acervo.js' });
  ok('js/musica_acervo.js carrega no Node sem DOM');
} catch (e) {
  falha('js/musica_acervo.js não carrega: ' + e.message);
  process.exit(1);
}
const A = vm.runInContext('typeof MUSICA_ACERVO !== "undefined" ? MUSICA_ACERVO : null', ctx);
const U = vm.runInContext('typeof MUSICA_ACERVO_util !== "undefined" ? MUSICA_ACERVO_util : null', ctx);
if (!Array.isArray(A) || !A.length) { falha('MUSICA_ACERVO não é uma lista com faixas'); process.exit(1); }
if (!U || typeof U.porContexto !== 'function' || typeof U.credito !== 'function') { falha('MUSICA_ACERVO_util sem porContexto/credito'); process.exit(1); }
ok(`${A.length} faixas no acervo`);

const MOMENTOS = ['epilogo_retorno', 'epilogo_trombeta', 'epilogo_leao', 'epilogo_juizo', 'epilogo_mundo_novo'];
const CONTEXTOS = ['explorar', 'cidade', 'taverna', 'conversa', 'viagem', 'masmorra', 'descanso', 'combate', 'combate_duro', 'combate_perdendo', 'vitoria', 'derrota', 'menu', 'luto', 'pilares', 'epilogo', ...MOMENTOS];
const PRINCIPAIS = ['explorar', 'cidade', 'taverna', 'conversa', 'viagem', 'masmorra', 'descanso', 'combate', 'combate_duro', 'combate_perdendo', 'vitoria', 'derrota', 'menu', 'luto', 'pilares'];
const REINOS = ['bruma', 'ferro', 'memoria', 'vida', 'jade', 'veu', 'limiar'];
const MB_MAX = 560;
/* compositores ainda protegidos no Brasil (vida + 70 anos), nomeados para nunca entrarem por engano */
const PROTEGIDOS = /\b(Orff|Khachaturian|Khatchaturian|Sibelius|Gli[eè]re|Ket[eè]lbey|Stravinsky|Shostakovich|Chostakovitch|Britten|Vaughan Williams|Copland|Bernstein|Williams, John|Zimmer|Horner|Shore)\b/i;
const LICENCAS = new Set(['PD', 'CC0', 'CC-BY']);
/* música sacra cristã cantada: só no epílogo (a era cristã começa no fim do jogo) */
const SACRO = /\b(missa|mass|requiem|r[ée]quiem|ave verum|ave maria|miserere|kyrie|gloria in|agnus dei|sanctus|benedictus|credo|lacrimosa|introit|dies ir|te deum|magnificat|stabat mater|salve regina|gregorian|gregoriano|cantochão|plainchant|c[aâ]ntico|hino sacro|motete|moteto|motet|psalm|salmo|vésperas|vespers|oratório|oratorio|cantata sacra|aleluia|alleluia|pater noster|confutatis|domine jesu|hostias|communio|offertorium|tuba mirum|recordare|rex tremend)/i;

/* ---------- campos ---------- */
const TIPOS = { id: 'string', arquivo: 'string', obra: 'string', compositor: 'string', interprete: 'string', licenca: 'string', fonte: 'string', energia: 'number', ganho: 'number', duracao: 'number' };
const ruins = [], ids = new Set(), dup = [];
for (const f of A) {
  for (const [k, t] of Object.entries(TIPOS)) if (typeof f[k] !== t || (t === 'string' && !f[k])) ruins.push(`${f.id || '?'}.${k}`);
  if (!Array.isArray(f.contextos) || !f.contextos.length) ruins.push(`${f.id}.contextos`);
  if (f.movimento !== undefined && typeof f.movimento !== 'string') ruins.push(`${f.id}.movimento`);
  if (f.ano !== undefined && typeof f.ano !== 'number' && typeof f.ano !== 'string') ruins.push(`${f.id}.ano`);
  if (!/^[a-z0-9_]+$/.test(f.id || '')) ruins.push(`${f.id} (id fora de [a-z0-9_])`);
  if (ids.has(f.id)) dup.push(f.id); ids.add(f.id);
  if (!/^assets\/musica\/[A-Za-z0-9_.-]+\.(ogg|mp3)$/.test(f.arquivo || '')) ruins.push(`${f.id}.arquivo (${f.arquivo})`);
  if (!/^https:\/\//.test(f.fonte || '')) ruins.push(`${f.id}.fonte`);
  if (!(f.energia >= 0 && f.energia <= 1)) ruins.push(`${f.id}.energia (${f.energia})`);
  if (!(Math.abs(f.ganho) <= 24)) ruins.push(`${f.id}.ganho (${f.ganho})`);
  if (f.inicio !== undefined || f.fim !== undefined) {
    const i = f.inicio || 0, e = f.fim === undefined ? f.duracao : f.fim;
    if (!(i >= 0 && e > i + 5 && e <= f.duracao + 0.5)) ruins.push(`${f.id} (trecho ${i}-${e} de ${f.duracao})`);
  }
}
ruins.length ? falha('campos ausentes ou inválidos', ruins) : ok('todas as faixas têm id, arquivo, obra, compositor, intérprete, licença, fonte, contextos, energia, ganho e duração válidos');
dup.length ? falha('ids repetidos', dup) : ok('ids únicos');

/* ---------- licenças ---------- */
const licRuim = A.filter(f => !LICENCAS.has(f.licenca)).map(f => `${f.id}: ${f.licenca}`);
licRuim.length ? falha('licença fora do conjunto PD | CC0 | CC-BY', licRuim) : ok('licenças no conjunto permitido (PD, CC0, CC-BY)');
const ccby = A.filter(f => f.licenca === 'CC-BY');
if (ccby.length) {
  const semCred = ccby.filter(f => !/CC[- ]BY|Attribution|atribui/i.test(U.credito(f)) || !U.credito(f).includes(f.interprete)).map(f => f.id);
  semCred.length ? falha('faixa CC-BY sem crédito completo (intérprete e licença)', semCred) : ok(`${ccby.length} faixa(s) CC-BY com crédito ao intérprete`);
}

/* ---------- regra do sacro ---------- */
const sacroFora = A.filter(f => (f.sacro || SACRO.test(`${f.obra} ${f.movimento || ''}`)) && !f.contextos.every(c => /^epilogo(_|$)/.test(c))).map(f => `${f.id} [${f.contextos}]`);
sacroFora.length ? falha('música sacra fora do epílogo', sacroFora) : ok('música sacra só no epílogo e nos momentos do epílogo');
const sacroSemMarca = A.filter(f => SACRO.test(`${f.obra} ${f.movimento || ''}`) && !f.sacro).map(f => f.id);
if (sacroSemMarca.length) aviso('faixas com cara de sacra sem sacro: true: ' + sacroSemMarca.join(', '));

/* ---------- contextos ---------- */
const desconhecidos = [...new Set(A.flatMap(f => f.contextos).filter(c => !CONTEXTOS.includes(c)))];
desconhecidos.length ? falha('contextos desconhecidos', desconhecidos) : ok('só contextos conhecidos');
const vazios = CONTEXTOS.filter(c => U.porContexto(c).length < 1);
vazios.length ? falha('contextos sem faixa', vazios) : ok('todo contexto tem pelo menos 1 faixa');
const poucos = PRINCIPAIS.filter(c => U.porContexto(c).length < 4).map(c => `${c} (${U.porContexto(c).length})`);
poucos.length ? falha('contextos principais com menos de 4 faixas', poucos) : ok('contextos principais com 4 faixas ou mais');
const momPoucos = MOMENTOS.filter(c => U.porContexto(c).length < 2).map(c => `${c} (${U.porContexto(c).length})`);
if (momPoucos.length) aviso('momentos do epílogo com menos de 2 faixas: ' + momPoucos.join(', '));
console.log('      ' + CONTEXTOS.map(c => `${c} ${U.porContexto(c).length}`).join(' · '));
const naoBate = CONTEXTOS.filter(c => U.porContexto(c).some(f => !f.contextos.includes(c)));
naoBate.length ? falha('porContexto devolve faixa de outro contexto', naoBate) : ok('porContexto filtra certo');
if (U.porContexto('inexistente').length !== 0) falha('porContexto de contexto inexistente não volta vazio');

/* ---------- reinos, entradas, abertura, compositor ---------- */
const campoRuim = [];
for (const f of A) {
  if (f.reinos !== undefined && (!Array.isArray(f.reinos) || !f.reinos.length || f.reinos.some(r => !REINOS.includes(r)))) campoRuim.push(`${f.id}.reinos`);
  if (f.entradas !== undefined) {
    const i = f.inicio || 0, e = f.fim === undefined ? f.duracao : f.fim;
    if (!Array.isArray(f.entradas) || f.entradas.some((x, k) => typeof x !== 'number' || !(x > i && x < e) || (k && x <= f.entradas[k - 1]))) campoRuim.push(`${f.id}.entradas`);
  }
  if (f.climax !== undefined && (typeof f.climax !== 'number' || !f.contextos.includes('vitoria') || !(f.climax >= (f.inicio || 0) && f.climax < (f.fim === undefined ? f.duracao : f.fim)))) campoRuim.push(`${f.id}.climax`);
  if (f.abertura !== undefined && (f.abertura !== true || !f.contextos.every(c => /^epilogo/.test(c)))) campoRuim.push(`${f.id}.abertura`);
  if (!(f.morte === null || (typeof f.morte === 'number' && f.morte <= 1955))) campoRuim.push(`${f.id}.morte (${f.morte})`);
  if (f.morte === null && f.licenca !== 'CC-BY') campoRuim.push(`${f.id}: obra licenciada pelo autor tem de ser CC BY`);
}
campoRuim.length ? falha('reinos, entradas, abertura ou morte inválidos', campoRuim) : ok('reinos, entradas, abertura e ano de morte do compositor válidos');
const protegido = A.filter(f => PROTEGIDOS.test(f.compositor) || PROTEGIDOS.test(f.obra)).map(f => f.id);
protegido.length ? falha('obra de compositor protegido no Brasil', protegido) : ok('nenhum compositor protegido no Brasil (morte até 1955, ou CC BY do próprio autor)');
const semReino = [];
for (const c of ['explorar', 'cidade']) for (const r of REINOS) { const n = U.porContexto(c).filter(f => (f.reinos || []).includes(r)).length; if (!n) semReino.push(`${c}/${r}`); else if (n < 2) aviso(`${c}/${r}: só ${n} faixa do reino`); }
semReino.length ? falha('explorar e cidade sem faixa de algum reino', semReino) : ok('explorar e cidade têm faixa de todos os reinos');
console.log('      ' + REINOS.map(r => `${r} ${A.filter(f => (f.reinos || []).includes(r)).length}`).join(' · ') + ` · universais ${A.filter(f => !f.reinos).length}`);
const km = A.filter(f => /incompetech\.com/.test(f.fonte));
const kmRuim = km.filter(f => !/Kevin MacLeod \(incompetech\.com\)/.test(U.credito(f) + ' ' + f.licenca_texto) || !/Attribution 4\.0/.test(f.licenca_texto) || !/creativecommons\.org\/licenses\/by\/4\.0/.test(f.licenca_texto) || !/index\.html\?isrc=USUAN/.test(f.fonte)).map(f => f.id);
if (km.length) kmRuim.length ? falha('faixa do incompetech sem o crédito CC BY 4.0 completo', kmRuim) : ok(`${km.length} faixas do Kevin MacLeod com o crédito CC BY 4.0 e a página da faixa`);

/* ---------- crédito ---------- */
const credRuim = A.filter(f => { const c = U.credito(f); return typeof c !== 'string' || !c.includes(f.compositor) || !c.includes(f.obra) || !/(domínio público|CC0|CC BY)/i.test(c); }).map(f => f.id);
credRuim.length ? falha('credito() incompleto (obra, compositor e licença)', credRuim) : ok('credito() traz obra, compositor e licença');

/* ---------- arquivos ---------- */
function cabecalho(b) {
  if (b.length >= 4 && b.toString('latin1', 0, 4) === 'OggS') return 'ogg';
  if (b.length >= 3 && b.toString('latin1', 0, 3) === 'ID3') return 'mp3';
  if (b.length >= 2 && b[0] === 0xff && (b[1] & 0xe0) === 0xe0) return 'mp3';
  return null;
}
/* duração de um Ogg Vorbis: granule da última página / taxa de amostragem do cabeçalho de identificação */
function duracaoOgg(b) {
  const id = b.indexOf(Buffer.from([0x01, 0x76, 0x6f, 0x72, 0x62, 0x69, 0x73])); /* \x01vorbis */
  if (id < 0 || id > 200) return null;
  const taxa = b.readUInt32LE(id + 12);
  const ini = Math.max(0, b.length - 70000);
  const fim = b.lastIndexOf(Buffer.from('OggS', 'latin1'));
  if (fim < ini || !taxa) return null;
  const g = Number(b.readBigUInt64LE(fim + 6));
  return g / taxa;
}
const semArq = [], vazio = [], semCab = [], durRuim = [], usados = new Set();
let total = 0;
for (const f of A) {
  const arq = path.join(RAIZ, f.arquivo);
  if (!fs.existsSync(arq)) { semArq.push(f.arquivo); continue; }
  const b = fs.readFileSync(arq);
  if (!b.length) { vazio.push(f.arquivo); continue; }
  if (!usados.has(f.arquivo)) total += b.length;
  usados.add(f.arquivo);
  const tipo = cabecalho(b);
  if (!tipo) { semCab.push(f.arquivo); continue; }
  if (tipo === 'ogg') {
    const d = duracaoOgg(b);
    if (d === null || Math.abs(d - f.duracao) > 1.5) durRuim.push(`${f.id} (${d === null ? '?' : d.toFixed(1)} s no arquivo, ${f.duracao} s no acervo)`);
  }
}
semArq.length ? falha('arquivos que não existem', semArq) : ok(`${usados.size} arquivos referenciados existem`);
vazio.length ? falha('arquivos vazios', vazio) : ok('nenhum arquivo vazio');
semCab.length ? falha('arquivos sem cabeçalho Ogg ou MP3', semCab) : ok('cabeçalhos Ogg/MP3 válidos');
durRuim.length ? falha('duração declarada não bate com o arquivo', durRuim) : ok('durações batem com os arquivos');
const MB = total / 1048576;
MB > MB_MAX ? falha(`acervo grande demais: ${MB.toFixed(1)} MB (limite ${MB_MAX})`) : ok(`tamanho total ${MB.toFixed(1)} MB (limite ${MB_MAX})`);
const pasta = path.join(RAIZ, 'assets', 'musica');
if (fs.existsSync(pasta)) {
  const orfaos = fs.readdirSync(pasta).filter(n => !usados.has('assets/musica/' + n));
  if (orfaos.length) aviso(`${orfaos.length} arquivo(s) em assets/musica sem uso: ${orfaos.slice(0, 8).join(', ')}`);
  const naoAscii = fs.readdirSync(pasta).filter(n => /[^\x20-\x7e]/.test(n));
  naoAscii.length ? falha('nomes de arquivo fora do ASCII', naoAscii) : ok('nomes de arquivo em ASCII');
}

console.log(`\n${erros ? 'FALHOU' : 'PASSOU'}: ${erros} falha(s), ${avisos} aviso(s)`);
process.exit(erros ? 1 : 0);
