#!/usr/bin/env node
/* Teste de arquitetura do motor de ambientes (docs/MUNDO.md §2, visão de desenvolvimento do 4+1).
   Lê os arquivos, tira comentários e strings (o código dentro de ${...} fica), monta o grafo de dependências
   (camada -> globais que ela referencia) e falha quando uma seta inverte ou sai do que a tabela permite.
   Também confere a ordem de carga em tools/ordem.js e se prova sozinho: roda as mesmas regras em fontes
   adulteradas e exige que elas sejam pegas.
   Uso: node tools/teste_arquitetura_mundo.js [--grafo] */
'use strict';
const fs = require('fs');
const path = require('path');
const ORDEM = require('./ordem');

const RAIZ = path.resolve(__dirname, '..');
const JS = path.join(RAIZ, 'js');
let falhas = 0, oks = 0;
const ok = (c, msg) => { if (c) oks++; else { falhas++; console.log('FALHA:', msg); } };

/* ---------- 1. tirar comentários e strings, mantendo o código dos ${...} ---------- */
const ANTES_DE_REGEX = new Set(['(', ',', '=', ':', '[', '!', '&', '|', '?', '{', '}', ';', '+', '-', '*', '%', '<', '>', '~', '^', '']);
const PALAVRAS_REGEX = /(?:^|[^\w$])(return|typeof|case|in|of|void|delete|throw|new)\s*$/;
function codigo(src) {
  let out = '';
  let i = 0;
  const pilha = []; /* profundidade de chaves de cada ${ aberto */
  const ultimo = () => { const t = out.replace(/\s+$/, ''); return t ? t[t.length - 1] : ''; };
  while (i < src.length) {
    const c = src[i], d = src[i + 1];
    if (c === '/' && d === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '/' && d === '*') { i = src.indexOf('*/', i + 2); i = i < 0 ? src.length : i + 2; out += ' '; continue; }
    if (c === "'" || c === '"') { i++; while (i < src.length && src[i] !== c) { if (src[i] === '\\') i++; i++; } i++; out += '""'; continue; }
    if (c === '`') { i++; out += '"'; i = template(src, i); continue; }
    if (c === '/' && (ANTES_DE_REGEX.has(ultimo()) || PALAVRAS_REGEX.test(out))) {
      i++; let classe = false;
      while (i < src.length) { const x = src[i]; if (x === '\\') { i += 2; continue; } if (x === '[') classe = true; else if (x === ']') classe = false; else if (x === '/' && !classe) break; else if (x === '\n') break; i++; }
      i++; while (i < src.length && /[a-z]/i.test(src[i])) i++;
      out += '/r/'; continue;
    }
    if (pilha.length) {
      if (c === '{') pilha[pilha.length - 1]++;
      else if (c === '}') { if (pilha[pilha.length - 1] === 0) { pilha.pop(); i++; out += ' "'; i = template(src, i); continue; } pilha[pilha.length - 1]--; }
    }
    out += c; i++;
  }
  return out;
  /* dentro de um template: pula o texto, e cada ${ devolve o controle para o código */
  function template(s, j) {
    while (j < s.length) {
      if (s[j] === '\\') { j += 2; continue; }
      if (s[j] === '`') { out += '"'; return j + 1; }
      if (s[j] === '$' && s[j + 1] === '{') { out += '" + ('; pilha.push(0); return j + 2; }
      j++;
    }
    return j;
  }
}

/* ---------- 2. referências livres (identificador que não vem depois de ponto) ---------- */
const PROP = /(?:^|[^.\w$])([A-Za-z_$][\w$]*)(?:\s*\.\s*([A-Za-z_$][\w$]*))?/g;
function referencias(cod) {
  const ids = new Set(), props = new Map();
  for (const m of cod.matchAll(PROP)) {
    /* chave de objeto literal ({ lugar: ... }) não é referência */
    const depois = cod.slice(m.index + m[0].length).match(/^\s*:/);
    if (depois && !m[2] && /[{,]\s*$/.test(cod.slice(0, m.index + m[0].indexOf(m[1])))) continue;
    ids.add(m[1]);
    if (m[2]) { if (!props.has(m[1])) props.set(m[1], new Set()); props.get(m[1]).add(m[2]); }
  }
  return { ids, props };
}

/* ---------- 3. a tabela do §2: quem pode o quê ---------- */
const DADOS_MUNDO = ['LOCAIS', 'REGIOES', 'COMARCAS', 'REINOS', 'REINOS_util', 'REINOS_BAIXO', 'REINOS_TRIUNFO', 'REINOS_MARTIRES', 'REINOS_ACRESCIMOS', 'CULTURAS', 'CULTURAS_util', 'ERMOS', 'BEST', 'LOJAS', 'ESTRADAS', 'TERRENO', 'SRD'];
const DETALHES = ['UI', 'G', 'document', 'window', 'localStorage', 'navigator', 'FUNDOS', 'AMBIENTE', 'TRILHA', 'PALCO', 'CENA', 'ACOES', 'ACOES2', 'C', 'H', 'U', 'MAPA', 'Salvar', 'INTERNOS', 'MAS', 'SERV', 'QUADRO', 'ESTRADA', 'LOJA', 'GER', 'IMPROVISO', 'DIALOGO', 'VIAGEM', 'FLUXO', 'BATALHA', 'novoJogo', 'cond', 'aplicarEfeitos', 'temItem'];
const prefixo = (lista, id) => lista.some(x => (x.endsWith('*') ? id.startsWith(x.slice(0, -1)) : id === x));
const CAMADAS = {
  nucleo: { arquivos: ['mundo_nucleo'], define: 'AMB', proibe: [...DETALHES, ...DADOS_MUNDO, 'REINOS*', 'ACOES*', 'CULTURAS*', 'AMB_FONTES', 'AMB_ADAPT', 'AMB_RAIZ'] },
  fontes: { arquivos: ['mundo_fontes'], define: 'AMB_FONTES', proibe: [...DETALHES, ...DADOS_MUNDO, 'REINOS*', 'CULTURAS*', 'AMB_ADAPT', 'AMB_RAIZ'] },
  adaptadores: { arquivos: ['mundo_adapt'], define: 'AMB_ADAPT', proibe: ['AMB_FONTES', 'AMB_RAIZ'] },
  raiz: { arquivos: ['mundo_raiz'], define: 'AMB_RAIZ', proibe: [] }
};
/* o conteúdo autoral: só AMB.registrar e AMB.registrarMuitos, e nenhum global do jogo */
const AUTORAL_PROPS = ['registrar', 'registrarMuitos'];
const globaisDoJogo = (() => {
  const s = new Set();
  for (const f of fs.readdirSync(JS).filter(x => x.endsWith('.js'))) {
    const t = fs.readFileSync(path.join(JS, f), 'utf8');
    for (const m of t.matchAll(/^(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/gm)) s.add(m[1]);
  }
  return s;
})();

function checarCamada(nome, cod, regra) {
  const { ids } = referencias(codigo(cod));
  return [...ids].filter(id => prefixo(regra.proibe, id)).map(id => `${nome} referencia ${id}`);
}
function checarAutoral(nome, cod) {
  const c = codigo(cod);
  const { ids, props } = referencias(c);
  const locais = new Set([...c.matchAll(/(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/g)].map(m => m[1]));
  const es = [];
  for (const id of ids) if (globaisDoJogo.has(id) && id !== 'AMB' && !locais.has(id)) es.push(`${nome} (conteúdo autoral) referencia ${id}`);
  for (const p of props.get('AMB') || []) if (!AUTORAL_PROPS.includes(p)) es.push(`${nome} (conteúdo autoral) usa AMB.${p} (só AMB.registrar e AMB.registrarMuitos)`);
  return es;
}

/* ---------- 4. o grafo real ---------- */
const grafo = {};
const ler = n => fs.readFileSync(path.join(JS, n + '.js'), 'utf8');
for (const [camada, r] of Object.entries(CAMADAS)) {
  for (const arq of r.arquivos) {
    const existe = fs.existsSync(path.join(JS, arq + '.js'));
    ok(existe, `arquivo da camada ${camada}: js/${arq}.js`);
    if (!existe) continue;
    const src = ler(arq);
    const es = checarCamada(`js/${arq}.js (${camada})`, src, r);
    es.forEach(e => ok(false, `seta proibida: ${e}`));
    if (!es.length) ok(true, '');
    ok(new RegExp(`^const ${r.define} = `, 'm').test(src), `js/${arq}.js define ${r.define}`);
    const { ids } = referencias(codigo(src));
    grafo[camada] = [...ids].filter(id => /^AMB/.test(id) || DADOS_MUNDO.includes(id) || DETALHES.includes(id) || /^REINOS|^CULTURAS/.test(id)).sort();
  }
}
const autorais = ORDEM.ambientes().filter(n => n !== ORDEM.AMB_NUCLEO);
for (const n of autorais) { const es = checarAutoral(`js/${n}.js`, ler(n)); es.forEach(e => ok(false, `seta proibida: ${e}`)); if (!es.length) ok(true, ''); }
/* nenhum outro módulo do jogo fala com as fontes ou com a raiz (só com AMB e AMB_ADAPT.ui) */
const camadaDe = new Set(Object.values(CAMADAS).flatMap(r => r.arquivos));
for (const f of fs.readdirSync(JS).filter(x => x.endsWith('.js'))) {
  const n = path.basename(f, '.js');
  if (camadaDe.has(n)) continue;
  const src = ler(n);
  if (!src.includes('AMB_')) continue; /* sem o texto, sem a seta: poupa o tokenizador nos arquivos grandes */
  const { ids, props } = referencias(codigo(src));
  for (const proib of ['AMB_FONTES', 'AMB_RAIZ']) ok(!ids.has(proib), `js/${f} referencia ${proib} (só a raiz liga as fontes)`);
  for (const p of props.get('AMB_ADAPT') || []) ok(p === 'ui', `js/${f} usa AMB_ADAPT.${p} (fora da camada, só AMB_ADAPT.ui)`);
}
/* a direção das setas: núcleo <- fontes <- raiz; núcleo <- adaptadores <- raiz */
ok(!(grafo.nucleo || []).some(x => x !== 'AMB'), 'o núcleo só referencia AMB: ' + (grafo.nucleo || []).join(', '));
ok((grafo.fontes || []).every(x => ['AMB', 'AMB_FONTES'].includes(x)), 'as fontes só referenciam AMB (dados pela porta): ' + (grafo.fontes || []).join(', '));
ok((grafo.adaptadores || []).includes('AMB') && !(grafo.adaptadores || []).includes('AMB_FONTES'), 'os adaptadores usam o núcleo, não as fontes');
ok(['AMB', 'AMB_FONTES', 'AMB_ADAPT'].every(x => (grafo.raiz || []).includes(x)), 'a raiz liga núcleo, fontes e adaptadores');

/* ---------- 5. ordem de carga ---------- */
const todos = ORDEM.todos();
const pos = n => todos.indexOf(n);
const base = ORDEM.base();
const ultDados = Math.max(...base.map(pos));
const primConteudo = Math.min(...ORDEM.conteudo().map(pos));
ok(pos('mundo_nucleo') > ultDados, 'o núcleo carrega depois dos dados base do mundo');
ok(pos('mundo_nucleo') < primConteudo, 'o núcleo carrega antes de todo arquivo de conteúdo');
ok(autorais.every(n => pos(n) > pos('mundo_nucleo') && pos(n) < primConteudo), 'os js/amb_*.js carregam logo depois do núcleo e antes do conteúdo');
const ultModulo = Math.max(...ORDEM.modulos().map(pos), ...ORDEM.motor().map(pos));
ok(pos('mundo_fontes') > ultModulo && pos('mundo_adapt') > pos('mundo_fontes') && pos('mundo_raiz') > pos('mundo_adapt'), 'fontes, adaptadores e raiz carregam depois dos módulos de UI, nesta ordem');
ok(pos('mundo_raiz') === todos.length - 1, 'a raiz de composição é o último script');
const idx = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
ok(['mundo_nucleo', 'mundo_fontes', 'mundo_adapt', 'mundo_raiz'].every(n => idx.includes(`<script src="js/${n}.js"></script>`)), 'index.html tem os scripts do motor (rode node tools/montar.js)');

/* ---------- 6. o teste se prova: adulterações têm de ser pegas ---------- */
const nucleo = ler('mundo_nucleo');
const mutantes = [
  ['núcleo lendo LOCAIS', nucleo.replace('const lugarDe = id =>', 'const _x = () => LOCAIS.x;\n  const lugarDe = id =>'), CAMADAS.nucleo],
  ['núcleo lendo G dentro de template', nucleo.replace('const lugarDe = id =>', 'const _x = () => `${G.dia}`;\n  const lugarDe = id =>'), CAMADAS.nucleo],
  ['núcleo usando a UI', nucleo + '\nUI.render();', CAMADAS.nucleo],
  ['núcleo chamando o adaptador', nucleo + '\nAMB_ADAPT.ligar();', CAMADAS.nucleo],
  ['fontes lendo REINOS_BAIXO direto', ler('mundo_fontes') + '\nconst _y = REINOS_BAIXO.cidades;', CAMADAS.fontes],
  ['fontes desenhando com FUNDOS', ler('mundo_fontes') + '\nFUNDOS.url({});', CAMADAS.fontes],
  ['adaptador falando com as fontes', ler('mundo_adapt') + '\nAMB_FONTES.gerada;', CAMADAS.adaptadores]
];
for (const [rot, src, r] of mutantes) ok(checarCamada('mutante', src, r).length > 0, `o teste pega: ${rot}`);
ok(checarCamada('limpo', "const AMB = (() => { const s = 'LOCAIS e UI dentro de string'; /* G no comentário */ return { lugar: 1, UI: 2 }; })();", CAMADAS.nucleo).length === 0, 'string, comentário e chave de objeto não contam como seta');
ok(checarAutoral('mutante', "AMB.registrar('lug:x', { n: LOCAIS.x.n });").length > 0, 'o teste pega: conteúdo autoral lendo LOCAIS');
ok(checarAutoral('mutante', "AMB.resolver('lug:x');").length > 0, 'o teste pega: conteúdo autoral usando AMB.resolver');
ok(checarAutoral('limpo', "const T = 'x'; AMB.registrar('lug:x', { n: T }); AMB.registrarMuitos({});").length === 0, 'conteúdo autoral com constante local passa');

if (process.argv.includes('--grafo')) for (const [k, v] of Object.entries(grafo)) console.log(`${k} -> ${v.join(', ')}`);
console.log(`\n${oks} ok, ${falhas} falha(s).`);
process.exit(falhas ? 1 : 0);
