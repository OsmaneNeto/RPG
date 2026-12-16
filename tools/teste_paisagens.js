#!/usr/bin/env node
/* Teste do acervo de paisagens reais (js/paisagens.js + assets/paisagens/).
   Confere:
   - que js/paisagens.js carrega sozinho no Node (vm), sem DOM;
   - que todo `src` existe e é JPEG válido, com tamanho e dimensões dentro do padrão;
   - que a licença de cada imagem está no conjunto permitido (domínio público ou CC0) e o crédito está completo;
   - que de() é determinística (na mesma carga e entre duas cargas) e varia entre sementes;
   - que toda região tem pelo menos 1 imagem própria por tipo principal;
   - que nenhuma imagem 'epilogo' sai para uma região;
   - no jogo inteiro: que todo lugar de LOCAIS e todo estrato têm paisagem.
   Uso: node tools/teste_paisagens.js [--detalhe] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const ARQ = path.join(RAIZ, 'js', 'paisagens.js');
const detalhe = process.argv.includes('--detalhe');
let erros = 0, avisos = 0;
const falha = (m, l) => { erros++; console.log('FALHA ' + m + (l && l.length ? ` (${l.length}): ` + l.slice(0, detalhe ? 500 : 12).join(', ') + (l.length > (detalhe ? 500 : 12) ? ' ...' : '') : '')); };
const aviso = (m, l) => { avisos++; console.log('aviso ' + m + (l && l.length ? ` (${l.length}): ` + l.slice(0, detalhe ? 500 : 8).join(', ') : '')); };
const ok = m => console.log('ok    ' + m);

/* ---------- 1. carga isolada, sem DOM ---------- */
function carregarSo() {
  const ctx = vm.createContext({ console });
  vm.runInContext(fs.readFileSync(ARQ, 'utf8'), ctx, { filename: 'js/paisagens.js' });
  return vm.runInContext('typeof PAISAGENS_REAIS === "undefined" ? null : PAISAGENS_REAIS', ctx);
}
let P;
try { P = carregarSo(); } catch (e) { falha('js/paisagens.js não carrega sozinho: ' + e.message); process.exit(1); }
if (!P || typeof P.de !== 'function' || typeof P.cobertura !== 'function') { falha('PAISAGENS_REAIS sem de() ou cobertura()'); process.exit(1); }
ok('js/paisagens.js carrega sozinho no Node, sem DOM');
const P2 = carregarSo();

/* ---------- 2. arquivos ---------- */
function jpeg(buf) {
  if (buf.length < 1000 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2, dim = null;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1];
    if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) { dim = { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) }; break; }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  /* termina com EOI (algumas gravações deixam bytes de enchimento depois) */
  const fim = buf.slice(-64);
  let eoi = false;
  for (let k = fim.length - 2; k >= 0; k--) if (fim[k] === 0xff && fim[k + 1] === 0xd9) { eoi = true; break; }
  return dim && eoi ? dim : null;
}
const lista = P.lista();
const semArq = [], ruins = [], pequenos = [], semCred = [], licRuim = [], camposRuins = [];
let total = 0;
const LIC_OK = /^(CC0|Domínio público \((PD-[A-Za-z0-9-]+)(\|PD-[A-Za-z0-9-]+)*\))$/;
const FONTE_OK = /^https:\/\/(commons\.wikimedia\.org|www\.metmuseum\.org|www\.artic\.edu|www\.rijksmuseum\.nl|(www\.)?clevelandart\.org|collections\.si\.edu|www\.nga\.gov|open\.smk\.dk|collection\.nationalmuseum\.se)\//;
const PARTS = new Set(['chuva', 'neve', 'cinza', 'brasas', 'vagalumes', 'poeira', 'areia', 'moscas', 'faiscas', 'motes', 'gotas', 'esporos', 'fogofatuo', 'vento', null]);
const usados = new Set();
for (const im of lista) {
  const rel = im.src.replace(/^assets\/paisagens\//, '');
  usados.add(rel);
  const f = path.join(RAIZ, im.src);
  if (!/^assets\/paisagens\/[a-z0-9_]+\.jpg$/.test(im.src)) ruins.push(im.src + ' (nome)');
  if (!fs.existsSync(f)) { semArq.push(im.src); continue; }
  const b = fs.readFileSync(f), d = jpeg(b), kb = b.length / 1024;
  total += b.length;
  if (!d) { ruins.push(rel + ' (não é JPEG válido)'); continue; }
  const lado = Math.max(d.w, d.h);
  if (lado < 1500 || lado > 2300) ruins.push(`${rel} (${d.w}x${d.h})`);
  if (kb > 760) ruins.push(`${rel} (${kb.toFixed(0)} KB)`);
  if (kb < 150) pequenos.push(`${rel} (${kb.toFixed(0)} KB)`);
  const c = im.credito || {};
  if (!c.autor || !c.obra || !c.ano || !c.fonte) semCred.push(rel);
  else if (!FONTE_OK.test(c.fonte)) semCred.push(rel + ' (fonte ' + c.fonte + ')');
  if (!LIC_OK.test(c.licenca || '')) licRuim.push(`${rel}: ${c.licenca}`);
  if (!Array.isArray(im.foco) || im.foco.length !== 2 || im.foco.some(v => typeof v !== 'number' || v < 0 || v > 1)) camposRuins.push(rel + ' (foco)');
  if (typeof im.nevoa !== 'number' || im.nevoa < 0 || im.nevoa > 1) camposRuins.push(rel + ' (névoa)');
  if (!['frio', 'quente', 'neutro'].includes(im.tom)) camposRuins.push(rel + ' (tom)');
  if (!PARTS.has(im.part)) camposRuins.push(rel + ' (partícula ' + im.part + ')');
}
semArq.length ? falha('src que não existe', semArq) : ok(`${lista.length} imagens: todo src existe`);
ruins.length ? falha('arquivo fora do padrão (JPEG, 1500 a 2300 px no lado maior, até 760 KB)', ruins) : ok('todo arquivo é JPEG válido, com tamanho e dimensões no padrão');
if (pequenos.length) aviso('imagens leves (abaixo de 150 KB; costuma ser gravura clara)', pequenos);
semCred.length ? falha('crédito incompleto ou fonte fora dos acervos aceitos', semCred) : ok('todo crédito tem autor, obra, ano e fonte');
licRuim.length ? falha('licença fora do conjunto permitido', licRuim) : ok('todas as licenças são domínio público (PD-Art, PD-old...) ou CC0');
camposRuins.length ? falha('campos fora do formato', camposRuins) : ok('foco, névoa, tom e partícula no formato');
const MB = total / 1048576;
MB > 260 ? falha(`acervo grande demais: ${MB.toFixed(1)} MB`) : ok(`tamanho total ${MB.toFixed(1)} MB`);
const pasta = path.join(RAIZ, 'assets', 'paisagens');
const orfaos = fs.existsSync(pasta) ? fs.readdirSync(pasta).filter(f => !usados.has(f)) : [];
if (orfaos.length) aviso('arquivos em assets/paisagens sem uso', orfaos);
const ids = lista.map(im => im.id);
const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
dup.length ? falha('ids repetidos', dup) : ok('ids únicos');

/* ---------- 3. pedidos de teste ---------- */
const TIPOS = Object.keys(P.ALIAS).concat(['qualquer_coisa']);
const VARS = { ceu: ['mitico', 'aereo', ''], alto: ['torre', 'campanario', 'muralha', 'telhado', ''], subsolo: ['catacumba', 'ossuario', 'esgoto', 'mina', 'cisterna', 'camara', 'raizes', 'gruta', 'gelo', 'masmorra', ''], abismo: ['cidade', 'templo', 'escadaria', ''], interior: ['salao', 'nave', 'taverna', 'mercado', 'biblioteca', 'oficina', 'porao', 'cripta', ''], bairro: ['porto', 'mercado', 'nobre', 'cortico', 'templos', 'execucao', 'portao', ''] };
const pedidos = [];
for (const reg of P.REGIOES.concat(['', 'inexistente'])) {
  for (const tipo of TIPOS) for (const s of ['a', 'b', 'vau', 'x1']) pedidos.push({ reg, tipo, semente: s, hora: 'dia' });
  for (const [est, vs] of Object.entries(VARS)) for (const v of vs) for (const s of ['a', 'q']) pedidos.push({ reg, tipo: 'vila', estrato: est, variante: v, semente: s });
}
/* determinismo: a mesma resposta duas vezes e numa segunda carga */
let difs = 0;
for (const p of pedidos) {
  const a = JSON.stringify(P.de(p)), b = JSON.stringify(P.de(Object.assign({}, p))), c = JSON.stringify(P2.de(Object.assign({}, p)));
  if (a !== b || a !== c) difs++;
}
difs ? falha(`de() não é determinística em ${difs} pedidos`) : ok(`de() determinística (${pedidos.length} pedidos, duas cargas)`);
const sem = [P.de(null), P.de(undefined), P.de('x'), P.de({})].filter(r => r !== null && (typeof r !== 'object' || !r.src));
sem.length ? falha('pedido vazio ou inválido devolveu coisa estranha') : ok('pedido vazio ou inválido devolve null ou uma imagem válida');

/* ---------- 4. cobertura dos tipos principais ---------- */
const cob = P.cobertura();
cob.faltam.length ? falha('região sem imagem própria de um tipo principal', cob.faltam) : ok(`toda região tem imagem própria dos ${P.PRINCIPAIS.length} tipos principais (${P.PRINCIPAIS.join(', ')})`);
const naoRegiao = [];
for (const reg of P.REGIOES) for (const t of P.PRINCIPAIS) { const r = P.de({ reg, tipo: t, semente: 's' }); if (!r || r.nivel !== 'regiao') naoRegiao.push(`${reg}|${t}=${r ? r.nivel : 'null'}`); }
naoRegiao.length ? falha('de() não devolve a imagem da própria região', naoRegiao) : ok('de({ reg, tipo principal }) devolve imagem da própria região');
const nulos = pedidos.filter(p => P.REGIOES.includes(p.reg) && !P.de(p)).map(p => `${p.reg}|${p.tipo}|${p.estrato || ''}:${p.variante || ''}`);
nulos.length ? falha('pedidos de região sem nenhuma imagem', [...new Set(nulos)]) : ok('todo tipo e todo estrato de toda região tem imagem');
/* variação: com duas ou mais candidatas, sementes (de dia e de noite) diferentes não dão sempre a mesma */
const repetem = [];
for (const reg of P.REGIOES) for (const t of P.PRINCIPAIS) {
  const n = ((cob.regioes[reg] || {})[t]) || 0;
  if (n < 2) continue;
  const vistos = new Set();
  for (let i = 0; i < 24; i++) for (const hora of ['dia', 'noite']) vistos.add(P.de({ reg, tipo: t, semente: 'viz' + i, hora }).id);
  if (vistos.size < 2) repetem.push(`${reg}|${t}`);
}
repetem.length ? falha('combinações com várias candidatas que sempre repetem a mesma', repetem) : ok('vizinhos variam entre as candidatas');
/* chaves de `em` com tipo ou estrato desconhecido (erro de digitação) */
const conhecidos = new Set(Object.keys(P.ALIAS).concat(...Object.values(P.ALIAS)).concat(P.ESTRATOS));
const chavesRuins = [];
for (const im of lista) for (const s of im.em) { const [escopo, ch] = [s.slice(0, s.indexOf(':')), s.slice(s.indexOf(':') + 1)]; const base = ch.split(/[:/]/)[0]; if (escopo !== 'local' && !conhecidos.has(base)) chavesRuins.push(`${im.id} ${s}`); }
chavesRuins.length ? falha('chaves com tipo ou estrato desconhecido', chavesRuins) : ok('todas as chaves usam tipos e estratos conhecidos');

/* ---------- 5. epílogo ---------- */
const src = fs.readFileSync(ARQ, 'utf8');
const epi = new Set();
for (const im of lista) if (im.tags.includes('epilogo')) { epi.add(im.id); if (im.em.length) falha(`imagem de epílogo com destino em região: ${im.id} (${im.em.join(' ')})`); }
const saiu = new Set();
for (const p of pedidos) { const r = P.de(p); if (r && epi.has(r.id)) saiu.add(r.id); }
saiu.size ? falha('imagem de epílogo saiu para uma região', [...saiu]) : ok(`nenhuma imagem de epílogo (${epi.size}) sai para uma região`);

/* ---------- 6. no jogo inteiro: todo lugar e todo estrato ---------- */
try {
  const { carregarJogo } = require('./sonda');
  const J = carregarJogo({ mudo: true });
  if (J.ev('typeof PAISAGENS_REAIS') === 'undefined') vm.runInContext(src, J.ctx, { filename: 'js/paisagens.js' });
  const r = J.ev(`(() => {
    const out = { sem: [], gen: [], est: [], n: 0 };
    for (const id of Object.keys(LOCAIS)) {
      const p = AMBIENTE.doLocal(id);
      const a = PAISAGENS_REAIS.de(p); out.n++;
      if (!a) out.sem.push(id); else if (a.nivel === 'generico') out.gen.push(id);
      for (const est of ['ceu', 'alto', 'interior', 'subsolo', 'abismo', 'bairro']) { const b = PAISAGENS_REAIS.de(Object.assign({}, p, { estrato: est })); if (!b) out.est.push(id + '/' + est); }
    }
    return out;
  })()`);
  r.sem.length ? falha('lugares sem paisagem', r.sem) : ok(`todos os ${r.n} lugares de LOCAIS têm paisagem`);
  if (r.gen.length) aviso('lugares que caem na imagem genérica', r.gen);
  r.est.length ? falha('estratos de lugar sem paisagem', r.est) : ok('todo estrato de todo lugar tem paisagem');
  /* chaves local:<id> que não existem em LOCAIS (erro de digitação: a imagem nunca sairia para esse lugar) */
  const ids = new Set(J.ev('Object.keys(LOCAIS)'));
  const mortos = [];
  for (const im of lista) for (const s of im.em) if (s.startsWith('local:') && !ids.has(s.slice(6).split(':')[0])) mortos.push(`${im.id} ${s}`);
  mortos.length ? falha('chaves local: que não existem em LOCAIS', mortos) : ok('toda chave local: aponta para um lugar de LOCAIS');
  const est = J.ev(`(() => { const e = []; const ds = (G && G.viagem) ? [] : []; for (const reg of Object.keys(REGIOES)) for (const t of ['estrada', 'mar', 'campo']) { const p = AMBIENTE.daEstrada({ reg, de: '', para: '', tipo: t === 'campo' ? 'campo' : 'trecho', mar: t === 'mar', dia: 3 }); if (!PAISAGENS_REAIS.de(p)) e.push(reg + '|' + t); } return e; })()`);
  est.length ? falha('estradas sem paisagem', est) : ok('estrada, campo e mar de toda região têm paisagem');
} catch (e) { aviso('não consegui carregar o jogo inteiro: ' + String(e.message).split('\n')[0]); }

console.log(`\nCobertura: ${cob.usadas} imagens nas regiões, ${cob.epilogo} só de epílogo; estratos ${JSON.stringify(cob.estratos)}`);
console.log(`\n${erros ? 'REPROVADO' : 'APROVADO'}: ${erros} falha(s), ${avisos} aviso(s).`);
process.exit(erros ? 1 : 0);
