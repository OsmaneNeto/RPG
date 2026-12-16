#!/usr/bin/env node
/* Teste da FORJA (js/forja.js e js/forja_2.js) e dos MATERIAIS (js/materiais.js, js/acervo_materiais.js).
   Confere, com o motor de verdade (sem navegador):
     1. todo material e toda base nova tem imagem própria e real (arquivo em assets/materiais, JPEG conferido pelos
        bytes, 600-900 px, até 250 KB), licença CC0 ou domínio público, crédito, fonte e linha em
        docs/CREDITOS_MATERIAIS.md; nomes e textos sem termo proibido, sem símbolo cristão e sem criança;
     2. sem imagem não se forja (a prévia, a ação e o botão da tela dizem o motivo);
     3. imagem inválida (bytes que não batem, svg, html, grande demais, lado fora de 16-1024 px) é recusada;
     4. o resultado respeita o teto por patamar (+1 e 1d4 até o 4º nível, +2 e 1d6 do 5º, +3 só do 9º, armadura +3
        nunca) e a raridade do SRD;
     5. a falha gasta metade do material e não cria o item; o ofício volta a quem pagou;
     6. o item criado entra em G.itensCriados e em SRD.itens com a imagem, aparece na mochila, na loja e na
        Biblioteca com a imagem, sobrevive a salvar e carregar, e um save adulterado não injeta nada;
     7. o saque passa a dar material pelo tipo do monstro; a coleta tem teste e limite por dia; lojas e mascate;
     8. a economia fica dentro da régua de docs/MASCATE.md: o material do saque não infla a renda, e o item forjado
        nunca sai mais barato e melhor que o mesmo item mágico da loja ou do mascate;
     9. a ação da mesa online (FORJA.criar) confere tudo e a prévia não mexe no jogo; os efeitos no combate.
   Uso: node tools/teste_forja.js [--rapido] [--tabela] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const ORDEM = require('./ordem');

const args = process.argv.slice(2);
const RAPIDO = args.includes('--rapido');
const TABELA = args.includes('--tabela');
const RAIZ = ORDEM.RAIZ;

/* ---------- ambiente falso (o mesmo do teste do mascate) ---------- */
const noop = () => {};
const ctx2d = new Proxy({}, { get: (t, k) => (k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : k === 'createRadialGradient' || k === 'createLinearGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 10 }) : k === 'getImageData' ? () => ({ data: new Uint8ClampedArray(4) }) : noop), set: () => true });
const elemento = () => ({ getContext: () => ctx2d, style: {}, dataset: {}, appendChild: noop, remove: noop, click: noop, insertAdjacentHTML: noop, addEventListener: noop, focus: noop, getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h || ''; } });
const mem = new Map();
const sandbox = {
  console, setTimeout: f => { f(); return 0; }, clearTimeout: noop, setInterval: () => 0, clearInterval: noop, Math, JSON, Date,
  document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, createElement: elemento, body: elemento(), head: elemento(), readyState: 'complete' },
  window: { addEventListener: noop, scrollTo: noop },
  localStorage: { get length() { return mem.size; }, key: i => [...mem.keys()][i], getItem: k => mem.get(k) || null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) },
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  btoa: s => Buffer.from(s, 'binary').toString('base64'), atob: s => Buffer.from(s, 'base64').toString('binary'),
  Blob: function () {}, URL: { createObjectURL: () => '' }, FileReader: function () {}
};
sandbox.window.document = sandbox.document;
const ctx = vm.createContext(sandbox);
const opc = new Set(ORDEM.modulos());
for (const n of ORDEM.todos()) {
  const f = path.join(ORDEM.JS, n + '.js');
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }); }
  catch (e) { if (opc.has(n)) { console.log(`aviso: módulo ${n} não carregou (${String(e.message).split('\n')[0]})`); if (['materiais', 'acervo_materiais', 'forja'].includes(ORDEM.nomeBase(n))) throw e; } else throw e; }
}
let falhas = 0, oks = 0;
const ok = (c, m, l) => { if (c) oks++; else { falhas++; console.log('FALHA:', m, l && l.length ? '· ' + l.slice(0, 12).join(', ') : ''); } };
const ev = cod => vm.runInContext(cod, ctx);
const tenta = (rot, fn) => { try { return fn(); } catch (e) { falhas++; console.log(`EXCEÇÃO em ${rot}: ${String(e.stack).split('\n').slice(0, 6).join(' | ')}`); return undefined; } };

ev(`
  UI.render = function () {};
  UI.toast = function (t) { (UI._toasts = UI._toasts || []).push(t); };
  UI.modal = function (m) { UI.modais.push(m); if (typeof m.html === 'function') m.html(); };
  UI.escolherHeroi = function (t, te, cb, lista) { cb((lista || H.grupo())[0].id); };
`);
const R = ev('({ FORJA, FORJA_UI, MATERIAIS, SRD, ITENS_IMG, BIBLIOTECA, LOJAS, LOJA, SAQUE, MASCATE, H, BOLSO, CB, LOCAIS, BEST, GER, REGIOES, C, U, MOCHILA, UI, Salvar, CRI, autoNivel, qtdItem, equipar, passarDias, get G() { return G; }, set G(v) { G = v; } })');
const { FORJA: F, MATERIAIS: M, SRD } = R;
ok(!!F && !!M && !!R.FORJA_UI, 'os módulos da forja carregaram');

const PROIBIDOS = ['Guts', 'Griffith', 'Casca', 'Zodd', 'God Hand', 'Godhand', 'Mão de Deus', 'Behelit', 'Bando do Falcão', 'Apóstolo', 'Marca do Sacrifício', 'Matadragões', 'Mata-Dragões', 'Cavaleiro da Caveira', 'Femto', 'Forgotten Realms', 'Waterdeep', 'Drizzt', 'Beholder', 'Mind Flayer', 'Devorador de Mentes', 'Vecna', 'Faerûn', 'Baldur', 'Aslam', 'Aslan', 'Nárnia', 'Narnia', 'Tash', 'Calormen', 'Terra das Sombras'];
const FE = /\bcruz(es)?\b|crucifix|\bcristo\b|\bjesus\b|\bcordeiro\b|\bigreja\b|\bpadre\b|\bmissa\b|\bterço\b|\brosário\b|\bsanto\b|\bsanta\b/i;
const CRIANCA = /\bcrian[çc]as?\b|\bmenin[oa]s?\b|\bfilh[oa]s? pequen|\bbeb[êe]s?\b|\bguri/i;
const pc = po => Math.round(po * 100);

/* ---------- imagens de teste: PNG de verdade, JPEG e WebP de cabeçalho ---------- */
const crcT = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc = b => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function chunk(tipo, dados) { const t = Buffer.from(tipo, 'latin1'); const l = Buffer.alloc(4); l.writeUInt32BE(dados.length); const c = Buffer.alloc(4); c.writeUInt32BE(crc(Buffer.concat([t, dados]))); return Buffer.concat([l, t, dados, c]); }
function png(w, h, ruido, hdr) {
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(hdr ? hdr[0] : w); ihdr.writeUInt32BE(hdr ? hdr[1] : h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const linha = Buffer.alloc(1 + w * 3);
  const linhas = [];
  for (let y = 0; y < h; y++) { const l = Buffer.from(linha); for (let x = 0; x < w; x++) { const i = 1 + x * 3; l[i] = ruido ? Math.random() * 256 : 40 + x; l[i + 1] = ruido ? Math.random() * 256 : 30 + y; l[i + 2] = 20; } linhas.push(l); }
  const idat = zlib.deflateSync(Buffer.concat(linhas), { level: ruido ? 0 : 6 });
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}
const jpegCab = (w, h) => Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0xff, 0xc0, 0, 17, 8, h >> 8, h & 255, w >> 8, w & 255, 3, 1, 0x22, 0, 2, 0x11, 1, 3, 0x11, 1, 0xff, 0xd9]);
const webpCab = (w, h) => { const b = Buffer.alloc(40); b.write('RIFF', 0, 'latin1'); b.writeUInt32LE(32, 4); b.write('WEBP', 8, 'latin1'); b.write('VP8X', 12, 'latin1'); b.writeUInt32LE(10, 16); b.writeUIntLE(w - 1, 24, 3); b.writeUIntLE(h - 1, 27, 3); return b; };
const url = (tipo, b) => `data:image/${tipo};base64,${b.toString('base64')}`;
const IMG = url('png', png(64, 64));

/* ---------- 1. os materiais, as bases e as imagens ---------- */
tenta('materiais e imagens', () => {
  const ids = M.ids();
  const porG = g => ids.filter(id => M.DEF[id].g === g);
  for (const g of ['metal', 'pedra', 'runa', 'mistico']) ok(porG(g).length >= 4, `quatro grupos de material: ${g} tem ${porG(g).length}`);
  ok(porG('metal').map(id => M.DEF[id].grau).sort().join() === '0,1,1,2,2,3,4', 'os metais vão do comum ao +3 (ferro, aço, prata, ferro-morto, mithral, ferro-do-céu, coração de estrela)');
  const ruins = ids.filter(id => { const it = SRD.itens[id]; return !it || it.k !== 'material' || !it.mat || !M.RAR.includes(it.mat.rar) || !(it.$ > 0) || !it.desc; });
  ok(!ruins.length, `todo material está em SRD.itens (k: 'material', raridade, preço e descrição): ${ids.length}`, ruins);
  const FAIXA = { comum: [1, 30], incomum: [40, 150], raro: [150, 1000], muito_raro: [1000, 10000] };
  const fora = ids.filter(id => { const f = FAIXA[M.DEF[id].rar]; return SRD.itens[id].$ < f[0] || SRD.itens[id].$ > f[1]; });
  ok(!fora.length, 'o preço de cada material cabe na faixa da raridade', fora);
  const semFonte = ids.filter(id => !M.fontes(id).length);
  ok(!semFonte.length, 'todo material tem onde se achar (saque, coleta, loja ou mascate)', semFonte);
  const bases = Object.keys(F.BASES);
  ok(bases.every(id => SRD.itens[id] && F.tipo(id)), `as bases novas entram como tipos da forja (${bases.length})`);
  const todos = ids.concat(bases);
  const doc = fs.existsSync(path.join(RAIZ, 'docs', 'CREDITOS_MATERIAIS.md')) ? fs.readFileSync(path.join(RAIZ, 'docs', 'CREDITOS_MATERIAIS.md'), 'utf8') : '';
  const LIC = /CC0|cc-zero|PD|dom[ií]nio p[uú]blico|public domain/i;
  const dims = b => { if (b[0] === 0xff && b[1] === 0xd8) { let i = 2; while (i < b.length - 9) { if (b[i] !== 0xff) return null; const m = b[i + 1]; if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) }; i += 2 + b.readUInt16BE(i + 2); } } return null; };
  const sem = [], herdada = [], arq = [], lic = [], cred = [], semDoc = [];
  for (const id of todos) {
    const d = ev(`ITENS_IMG.de(${JSON.stringify(id)})`);
    if (!d || !d.src) { sem.push(id); continue; }
    if (d.de) { herdada.push(id); continue; }
    const f = path.join(RAIZ, d.src);
    const b = d.src.startsWith('assets/materiais/') && fs.existsSync(f) ? fs.readFileSync(f) : null;
    const dm = b && dims(b);
    if (!b || !dm || Math.min(dm.w, dm.h) < 600 || Math.max(dm.w, dm.h) > 900 || b.length > 250 * 1024 || b.length < 8 * 1024) arq.push(id);
    if (!LIC.test(d.licenca || '')) lic.push(`${id} (${d.licenca})`);
    if (!d.credito || d.credito.length < 8 || !/^https?:\/\//.test(d.fonte || '')) cred.push(id);
    if (!doc.includes(`assets/materiais/${id}.jpg`)) semDoc.push(id);
  }
  ok(!sem.length, `todo material e toda base nova têm imagem (${todos.length})`, sem);
  ok(!herdada.length, 'nenhuma imagem é emprestada de um parente: todas são próprias', herdada);
  ok(!arq.length, 'toda imagem é um JPEG de verdade em assets/materiais, de 600 a 900 px e até 250 KB', arq);
  ok(!lic.length, 'toda imagem tem licença CC0 ou domínio público', lic);
  ok(!cred.length, 'toda imagem tem crédito e link da fonte', cred);
  ok(doc && !semDoc.length, 'docs/CREDITOS_MATERIAIS.md lista toda imagem', semDoc);
  const pasta = path.join(RAIZ, 'assets', 'materiais');
  const soltos = fs.existsSync(pasta) ? fs.readdirSync(pasta).filter(n => !todos.includes(n.replace(/\.jpg$/, ''))) : [];
  ok(!soltos.length, 'nenhum arquivo solto em assets/materiais', soltos);
  /* os textos */
  const textos = [];
  for (const id of todos) textos.push([id, `${SRD.itens[id].n} ${SRD.itens[id].desc || ''}`]);
  for (const [id, e] of Object.entries(F.ESP)) textos.push([id, `${e.n} ${e.papel} ${e.desc}`]);
  for (const [id, c] of Object.entries(M.COLETA)) textos.push([id, `${c.t} ${c.txt}`]);
  const ruim = textos.filter(([, t]) => PROIBIDOS.some(p => t.includes(p)) || FE.test(t) || CRIANCA.test(t)).map(([id]) => id);
  ok(!ruim.length, 'nomes e textos sem termo proibido, sem símbolo cristão e sem criança', ruim);
  const semPalavras = todos.filter(id => { const l = ev(`BIBLIOTECA.forcas(${JSON.stringify(id)})`); return !l.length || l.some(t => /\d/.test(t)); });
  ok(!semPalavras.length, 'a Biblioteca diz em palavras, sem número, o que cada material e cada base faz', semPalavras);
  ok(ev("BIBLIOTECA.GRUPOS.some(g => g[0] === 'material')") && ev("BIBLIOTECA.grupoDe(SRD.itens.mat_ferro)") === 'material', 'a Biblioteca tem o grupo "Materiais de forja"');
  /* os especialistas */
  for (const [id, e] of Object.entries(F.ESP)) ok(!!R.C.pnjs[id] && !!R.LOCAIS[e.local], `especialista ${e.n} existe em ${e.local}`);
  ok(new Set(Object.values(F.ESP).map(e => e.area)).size >= 4, 'há ferreiro, gravador de runas, alquimista e artífice');
  for (const l of Object.keys(M.COLETA)) ok(!!R.LOCAIS[l], `lugar de coleta existe: ${l}`);
});

/* ---------- utilidades do jogo ---------- */
let semente = 4242;
const rnd = () => { semente = (semente * 1103515245 + 12345) & 0x7fffffff; return semente / 0x7fffffff; };
const regsDoNivel = L => { const r = Object.keys(R.REGIOES).filter(k => R.REGIOES[k].nv[0] <= Math.min(L, 10) && R.REGIOES[k].nv[1] >= Math.min(L, 10)); return r.length ? r : ['limiar']; };
const localDe = reg => Object.keys(R.LOCAIS).filter(id => R.LOCAIS[id].reg === reg && !R.LOCAIS[id].din)[0];
function jogo(L, local, n) {
  const hs = [];
  for (let i = 0; i < (n || 4); i++) hs.push(R.CRI.aleatorio());
  if (!R.G) ev('novoJogo')([R.CRI.aleatorio()], { nome: 'antes do teste' });
  for (const h of hs) R.autoNivel(h, Math.min(L, 10));
  ev('novoJogo')(hs, { nome: 'teste da forja' });
  const G = R.G;
  G.flags.prologo_fim = true;
  G.local = local || 'm2_forja_funda';
  for (const h of ev('H.grupo()')) { h.local = G.local; h.pv = ev('H.pvMax')(h); }
  return ev('H.grupo()');
}
const dar = (h, id, q) => ev('darItem')(id, q, h);
const ouro = (h, po) => R.BOLSO.receber(h, pc(po));
const comRandom = (v, fn) => { const r0 = Math.random; Math.random = () => v; try { return fn(); } finally { Math.random = r0; } };

/* ---------- 2. sem imagem não se forja ---------- */
tenta('sem imagem', () => {
  const g = jogo(4);
  const h = g[0];
  dar(h, 'mat_aco', 3); ouro(h, 500);
  const d = { tipo: 'espada_longa', hid: h.id, modo: 'forja', metal: 'mat_aco', qMetal: 2, nome: 'Sem Rosto' };
  const antes = JSON.stringify(R.G);
  const pr = F.previa(d, null);
  ok(!pr.ok && pr.erros.some(e => /imagem/i.test(e)), `sem imagem a prévia recusa e diz o motivo (${pr.erros.join(' / ')})`);
  const r = F.criar(d, null);
  ok(!r.ok && /imagem/i.test(r.erro || ''), 'sem imagem FORJA.criar recusa');
  ok(JSON.stringify(R.G) === antes, 'e nada muda no jogo (material, ouro, dia)');
  ok(!Object.keys(R.G.itensCriados || {}).length, 'nenhum item criado');
  /* a tela: o botão Forjar bloqueado, com o motivo escrito */
  R.UI.forja = Object.assign(R.FORJA_UI.novo(), d, { img: null });
  const html = R.FORJA_UI.html();
  ok(/data-a="forja_forjar" disabled/.test(html), 'na tela, o botão "Forjar" fica bloqueado sem imagem');
  ok(/class="fj-motivo"[^>]*>[^<]*imagem/i.test(html), 'e a tela escreve o motivo (falta a imagem)');
  R.UI.forja.img = IMG;
  const html2 = R.FORJA_UI.html();
  ok(/data-a="forja_forjar" (?!disabled)/.test(html2), 'com a imagem e o resto em ordem, o botão "Forjar" libera');
  ok(html2.includes('data-forja-img') && /accept="image\/png,image\/jpeg,image\/webp"/.test(html2), 'o campo de imagem aceita PNG, JPEG e WebP');
});

/* ---------- 3. imagem inválida ---------- */
tenta('imagem inválida', () => {
  const v = u => F.validarImagem(u);
  ok(v(IMG).ok && v(IMG).w === 64, 'um PNG de verdade passa (64×64, lido do cabeçalho)');
  ok(v(url('jpeg', jpegCab(512, 384))).ok && v(url('jpeg', jpegCab(512, 384))).h === 384, 'um JPEG passa, com o tamanho lido do cabeçalho');
  ok(v(url('webp', webpCab(300, 200))).ok && v(url('webp', webpCab(300, 200))).w === 300, 'um WebP passa, com o tamanho lido do cabeçalho');
  const ruins = {
    'PNG que diz ser JPEG': url('jpeg', png(64, 64)),
    'JPEG que diz ser PNG': url('png', jpegCab(64, 64)),
    'bytes aleatórios': url('png', Buffer.from(Array.from({ length: 400 }, () => Math.floor(Math.random() * 256)))),
    'SVG': 'data:image/svg+xml;base64,' + Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>').toString('base64'),
    'HTML': 'data:text/html;base64,' + Buffer.from('<b>oi</b>').toString('base64'),
    'GIF': 'data:image/gif;base64,' + Buffer.from('GIF89a' + '\0'.repeat(40), 'latin1').toString('base64'),
    'javascript:': 'javascript:alert(1)',
    'link da rede': 'https://exemplo.com/espada.png',
    'grande demais (mais de 200 KB)': url('png', png(300, 300, true)),
    'lado de 2000 px': url('png', png(32, 32, false, [2000, 2000])),
    'pequena demais (8 px)': url('png', png(8, 8)),
    'base64 quebrado': 'data:image/png;base64,iVBORw0KGgo***',
    'cortada no meio': url('png', png(64, 64).slice(0, 20)),
    'objeto no lugar do texto': { src: IMG },
    'número': 42
  };
  const passou = Object.entries(ruins).filter(([, u]) => v(u).ok).map(([k]) => k);
  ok(!passou.length, `imagem inválida é recusada (${Object.keys(ruins).length} casos)`, passou);
  ok(png(300, 300, true).length > 200 * 1024, 'o caso "grande demais" tem mesmo mais de 200 KB');
  const g = jogo(4);
  dar(g[0], 'mat_aco', 2); ouro(g[0], 200);
  const d = { tipo: 'espada_longa', hid: g[0].id, modo: 'forja', metal: 'mat_aco', qMetal: 2, nome: 'Recusada' };
  const r = F.criar(d, ruins['PNG que diz ser JPEG']);
  ok(!r.ok && /não é a imagem/i.test(r.erro), `FORJA.criar recusa a imagem que não é o que diz (${r.erro})`);
  ok(!F.criar(d, ruins['grande demais (mais de 200 KB)']).ok, 'FORJA.criar recusa a imagem grande demais');
  ok(F.registrarItem('cr_x_1', { def: { n: 'x', k: 'arma', base: 'adaga' }, img: ruins.SVG }) === false, 'registrarItem recusa imagem inválida');
});

/* ---------- 4. o teto por patamar ---------- */
const metais = M.doGrupo('metal'), pedras = M.doGrupo('pedra'), runas = M.doGrupo('runa'), misticos = M.doGrupo('mistico');
const ORD = ['mundano', 'comum', 'incomum', 'raro', 'muito_raro', 'lendario'];
tenta('teto', () => {
  const tipos = F.tipos();
  ok(tipos.length >= 50, `tipos sem limite: ${tipos.length} (todas as armas e armaduras do SRD, escudo, focos e ferramentas)`);
  for (const g of ['simples', 'marciais', 'armadura', 'escudo', 'foco', 'ferramenta']) ok(tipos.some(t => t.grupo === g), `há tipo no grupo ${g}`);
  for (const id of ['espada_longa', 'espada_curta', 'espada_grande', 'rapieira', 'cimitarra', 'machado_batalha', 'machado_grande', 'machadinha', 'lanca', 'pique', 'alabarda', 'glaive', 'martelo_guerra', 'malho', 'maca', 'maca_estrela', 'arco_curto', 'arco_longo', 'besta_leve', 'besta_pesada', 'besta_mao', 'adaga', 'foice_curta', 'foice_guerra', 'chicote', 'bordao', 'escudo', 'placas', 'varinha', 'picareta', 'lanterna', 'gancho'])
    ok(tipos.some(t => t.id === id), `o tipo ${id} existe`);
  const viol = [];
  for (let L = 1; L <= 10; L++) {
    const t = F.teto(L);
    for (const tp of tipos) for (const m of metais) {
      const c = F.montar(F.normalizar({ tipo: tp.id, metal: m, qMetal: tp.massa }), L);
      if (c.erros.length) continue;
      if (c.bonus > t.bonus) viol.push(`L${L} ${tp.id} ${m} +${c.bonus}`);
      if (tp.cat === 'armadura' && c.bonus > 2) viol.push(`L${L} armadura +${c.bonus}`);
      if (L < 5 && tp.cat !== 'ferramenta' && c.bonus > 1) viol.push(`L${L} +${c.bonus} antes do 5º`);
      if (L < 9 && tp.cat !== 'ferramenta' && c.bonus > 2) viol.push(`L${L} +${c.bonus} antes do 9º`);
      if (ORD.indexOf(c.raridade) > ORD.indexOf(t.rar)) viol.push(`L${L} ${tp.id} ${m} ${c.raridade}`);
    }
  }
  ok(!viol.length, 'tipo × metal, níveis 1 a 10: nunca passa de +1 até o 4º, de +2 até o 8º, armadura nunca +3, raridade no teto', viol);
  /* combinações ao acaso com pedra, runa e coisa mística */
  const v2 = [];
  let n = 0, bloq = 0;
  for (let k = 0; k < (RAPIDO ? 3000 : 9000); k++) {
    const L = 1 + Math.floor(rnd() * 10), tp = tipos[Math.floor(rnd() * tipos.length)];
    const p = F.normalizar({ tipo: tp.id, metal: metais[Math.floor(rnd() * metais.length)], qMetal: tp.massa + Math.floor(rnd() * 3), pedra: rnd() < 0.5 ? pedras[Math.floor(rnd() * pedras.length)] : null, runa: rnd() < 0.5 ? runas[Math.floor(rnd() * runas.length)] : null, qRuna: 1 + Math.floor(rnd() * 2), runaModo: rnd() < 0.3 ? 'res' : 'dano', mistico: rnd() < 0.5 ? misticos[Math.floor(rnd() * misticos.length)] : null, qMistico: 1 + Math.floor(rnd() * 2), modo: ['forja', 'ajuda', 'encomenda', 'campo'][Math.floor(rnd() * 4)] });
    const c = F.ajustarCampo(p, L);
    if (c.erros.length) { bloq++; continue; }
    n++;
    const t = F.teto(L), d = c.def;
    if (c.poder > t.poder) v2.push(`L${L} ${tp.id} poder ${c.poder}`);
    if ((d.x && d.x.d === '1d6' || d.xVs && d.xVs.d === '1d6') && L < 5) v2.push(`L${L} 1d6 antes do 5º`);
    if (ORD.indexOf(c.raridade) > ORD.indexOf(t.rar)) v2.push(`L${L} ${c.raridade}`);
    if ((d.bonus || 0) > t.bonus || (d.cdMagia || 0) > t.bonus) v2.push(`L${L} bônus ${d.bonus || d.cdMagia}`);
  }
  ok(!v2.length && n > 500, `${n} combinações ao acaso dentro do teto (${bloq} recusadas por passar do teto ou faltar algo)`, v2);
  const c4 = F.montar(F.normalizar({ tipo: 'espada_longa', metal: 'mat_ferro_ceu', qMetal: 2 }), 4);
  ok(c4.bonus === 1 && c4.avisos.some(a => /\+2.*\+1/.test(a)), `ferro-do-céu no 4º nível sai +1, com o aviso (${c4.avisos[0]})`);
  const c3 = F.montar(F.normalizar({ tipo: 'espada_longa', metal: 'mat_coracao_estrela', qMetal: 2 }), 8);
  ok(c3.bonus === 2, 'coração de estrela no 8º nível sai +2');
  const c9 = F.montar(F.normalizar({ tipo: 'espada_longa', metal: 'mat_coracao_estrela', qMetal: 2 }), 9);
  ok(c9.bonus === 3 && c9.raridade === 'muito_raro', 'do 9º em diante, +3 (muito raro)');
  const ca = F.montar(F.normalizar({ tipo: 'placas', metal: 'mat_coracao_estrela', qMetal: 8 }), 10);
  ok(ca.bonus === 2, 'armadura de placas com coração de estrela no 10º: +2 (armadura +3 é lendária, nunca)');
  const cm = F.montar(F.normalizar({ tipo: 'cota_malha', metal: 'mat_mithral', qMetal: 6 }), 2);
  ok(!cm.erros.length && !cm.def.furt && !cm.def.forMin && cm.bonus === 0 && cm.raridade === 'incomum', 'mithral no 2º nível: cota de malha fina, sem barulho nem Força mínima (a armadura de mithral do SRD, incomum)');
  const cr = F.montar(F.normalizar({ tipo: 'espada_longa', metal: 'mat_ferro_morto', qMetal: 2, runa: 'mat_runa_brasa', qRuna: 2 }), 3);
  ok(cr.def.x && cr.def.x.d === '1d4' && cr.avisos.some(a => /1d4/.test(a)), 'duas runas no 3º nível: o dano extra fica em 1d4');
  const cx = F.montar(F.normalizar({ tipo: 'espada_longa', metal: 'mat_ferro_morto', qMetal: 2, runa: 'mat_runa_brasa', qRuna: 2, runaModo: 'res' }), 3);
  ok(cx.erros.some(e => /Poder demais/.test(e)), '+1 com resistência no 3º nível passa do poder do patamar e é recusado, com o motivo');
});

/* ---------- 5 e 6. falhar, criar, salvar e carregar ---------- */
let ID = null;
tenta('falha e criação', () => {
  const g = jogo(6, 'mil_espelhos');
  const h = g[0];
  h.raca = 'anao';
  dar(h, 'mat_mithral', 4); dar(h, 'mat_runa_brasa', 2); dar(g[1], 'mat_ambar', 1); ouro(h, 3000);
  const d = { tipo: 'espada_longa', hid: h.id, modo: 'ajuda', esp: 'fj_sefet', metal: 'mat_mithral', qMetal: 3, pedra: 'mat_ambar', runa: 'mat_runa_brasa', qRuna: 2, nome: 'Mordida de Brasa', desc: 'Para quem não tem medo do escuro.' };
  const pr = F.previa(d, IMG);
  ok(pr.ok, `a prévia passa (${pr.erros.join(' / ')})`);
  ok(pr.testes && pr.testes.runa && pr.testes.runa.vant, 'com a gravadora de runas, o teste de Arcanismo tem vantagem');
  const dia0 = R.G.dia;
  /* o que a forja cobra e o que devolve (passar os dias também gasta, com comida e pouso: isso fica de fora) */
  let cobrou = 0, voltou = 0;
  const cob0 = R.BOLSO.cobrar, rec0 = R.BOLSO.receber;
  const pd0 = ev('passarDias'), trocaPD = ev('f => { passarDias = f; }');
  trocaPD(n => { R.G.dia += n; });
  R.BOLSO.cobrar = function (v) { const x = cob0.apply(this, arguments); cobrou += v - x.falta; return x; };
  R.BOLSO.receber = function (hh, v) { voltou += v; return rec0.apply(this, arguments); };
  const r = comRandom(0.001, () => F.criar(d, IMG));
  R.BOLSO.cobrar = cob0; R.BOLSO.receber = rec0; trocaPD(pd0);
  ok(!r.ok && r.falhou, 'com o dado no chão, a peça não sai');
  ok(R.qtdItem(h, 'mat_mithral') === 4 - 2 && R.qtdItem(h, 'mat_runa_brasa') === 1 && R.qtdItem(g[1], 'mat_ambar') === 0, `a falha gasta metade (arredondada para cima) de cada material, inclusive o cedido (${JSON.stringify(r.perdeu)})`);
  ok(!Object.keys(R.G.itensCriados || {}).length, 'e não cria item nenhum');
  ok(R.G.dia - dia0 === pr.calc.dias, `os dias de trabalho passam mesmo assim (${pr.calc.dias})`);
  ok(cobrou === pc(pr.custo.ouro) && voltou === pc(pr.custo.oficio) && pr.custo.oficio > 0, `paga o aluguel e o especialista; o ofício volta (cobrou ${cobrou} de ${pc(pr.custo.ouro)} pc, devolveu ${voltou} de ${pc(pr.custo.oficio)} pc)`);
  /* de novo, com material reposto, e dá certo */
  dar(h, 'mat_mithral', 1); dar(h, 'mat_runa_brasa', 1); dar(h, 'mat_ambar', 1);
  const trevas0 = h.trevas || 0;
  const r2 = comRandom(0.999, () => F.criar(d, IMG));
  ok(r2.ok && r2.id, `com o dado bom, a peça sai (${r2.erro || r2.id})`);
  ID = r2.id;
  const it = SRD.itens[ID], reg = R.G.itensCriados[ID];
  ok(/^cr_espada_longa_\d+$/.test(ID), `id único no formato cr_<base>_<n> (${ID})`);
  ok(reg && reg.def && reg.img === IMG && reg.autor && reg.dia, 'G.itensCriados[id] = { def, img, autor, dia }');
  ok(it && it.n === 'Mordida de Brasa' && it.base === 'espada_longa' && it.bonus === 1 && it.x && it.x.t === 'fogo' && (it.vantPer || [])[0] === 'intuicao', 'o item calculado: espada longa +1, +1d4 de fogo e vantagem em Intuição');
  ok(it.img && it.img.src === IMG && it.img.autor, 'SRD.itens[id].img = { src, autor }');
  const im = ev(`ITENS_IMG.de(${JSON.stringify(ID)})`);
  ok(im && im.enviada && im.src === IMG && /enviada por/.test(im.credito), `ITENS_IMG mostra a imagem enviada (${im && im.credito})`);
  ok(R.qtdItem(h, ID) === 1, 'o item vai para a mochila de quem forjou');
  ok((h.trevas || 0) === trevas0, 'sem material sombrio, sem trevas');
  R.UI.bolsoSel = h.id;
  ok(R.MOCHILA.html().includes(IMG), 'a mochila mostra a imagem do item');
  R.UI.lojaHeroi = h.id; R.LOJA.id = 'espelhos'; R.LOJA.est = null;
  ok(R.LOJA.html().includes(IMG), 'a loja (vender) mostra a imagem do item');
  ok(ev(`BIBLIOTECA.teve(${JSON.stringify(ID)})`) && ev(`BIBLIOTECA.visivel(${JSON.stringify(ID)})`), 'na Biblioteca, o item criado é sempre conhecido');
  const fic = ev(`BIBLIOTECA.ficha(${JSON.stringify(ID)})`);
  ok(fic && fic.img && fic.img.src === IMG && ev(`BIBLIOTECA.htmlFicha(${JSON.stringify(ID)})`).includes(IMG), 'a ficha da Biblioteca mostra a imagem enviada');
  ok(R.BOLSO.precoVenda(ID) <= pc(pr.calc.valorMat) / 2 + 1 && R.BOLSO.precoVenda(ID) > 0, `vendido na loja, vale metade do material (${R.BOLSO.texto(R.BOLSO.precoVenda(ID))} de ${R.BOLSO.texto(pc(pr.calc.valorMat))})`);
  /* equipar e lutar */
  ok(!R.equipar(h, ID), 'dá para equipar');
  const w = R.CB.infoArma(h, 'arma');
  ok(w.bonus === 1 && w.x && w.x.t === 'fogo' && w.magico, 'no combate, a arma é +1, mágica e queima');
  ok(ev(`H.vantPericia(H.porId(${JSON.stringify(h.id)}), 'intuicao')`), 'e dá vantagem em Intuição a quem a empunha');
  /* sombrio cobra trevas */
  dar(h, 'mat_ferro_morto', 2); dar(h, 'mat_osso_sombra', 1); ouro(h, 2000);
  const t0 = h.trevas || 0;
  const r3 = comRandom(0.999, () => F.criar({ tipo: 'escudo', hid: h.id, modo: 'forja', metal: 'mat_ferro_morto', qMetal: 2, mistico: 'mat_osso_sombra', nome: 'Escudo dos Que Cavam' }, IMG));
  ok(r3.ok && (h.trevas || 0) === Math.min(10, t0 + 2), `ferro-morto e osso de sombra: trevas +2 para quem fica com o item (${t0} -> ${h.trevas})`);
  const esc = SRD.itens[r3.id];
  ok(esc && esc.ca === 3 && esc.caVs && esc.caVs.tipo === 'morto-vivo', 'escudo +1 com +1 de CA contra mortos-vivos');
  R.equipar(h, r3.id);
  const morto = { tipo: 'morto-vivo', n: 'Inquieto' }, fera = { tipo: 'fera', n: 'Lobo' };
  const caM = ev('(h, a) => { const s = FORJA._atk; FORJA._atk = a; try { return CB.caDe(h); } finally { FORJA._atk = s; } }');
  ok(caM(h, morto) === caM(h, fera) + 1, 'no combate, a CA contra um morto-vivo que ataca é 1 maior que contra uma fera');
  /* salvar e carregar */
  const txt = R.Salvar.exportar();
  jogo(2, 'vau_lapides');
  ok(!SRD.itens[ID], 'num jogo novo, o item criado do outro save sai de SRD.itens');
  ok(R.Salvar.importar(txt) === true, 'o save abre de novo');
  const it2 = SRD.itens[ID];
  ok(it2 && it2.img && it2.img.src === IMG && it2.bonus === 1 && it2.n === 'Mordida de Brasa', 'o item volta a SRD.itens com a imagem e os números');
  ok(ev(`BIBLIOTECA.visivel(${JSON.stringify(ID)})`) && ev(`(ITENS_IMG.de(${JSON.stringify(ID)}) || {}).src`) === IMG, 'e aparece na Biblioteca com a imagem depois de carregar');
  const h2 = ev('H.grupo()')[0];
  ok(R.qtdItem(h2, ID) === 1 || ev('equipados')(h2).includes(ID), 'quem forjou ainda tem o item');
  /* save adulterado: campo estranho some, imagem ruim derruba o item */
  const s = JSON.parse(Buffer.from(txt.slice(9), 'base64').toString('utf8'));
  s.itensCriados[ID].def.at = { for: 30 }; s.itensCriados[ID].def.bonus = 99; s.itensCriados[ID].def.onclick = 'alert(1)';
  s.itensCriados.cr_espada_longa_999 = { def: { n: 'Falsa', k: 'arma', base: 'espada_longa', bonus: 3 }, img: 'data:image/svg+xml;base64,PHN2Zz4=', autor: 'x', dia: 1 };
  ok(R.Salvar.abrir(s) === true, 'um save adulterado ainda abre');
  ok(!SRD.itens[ID].at && SRD.itens[ID].bonus === 3 && !SRD.itens[ID].onclick, 'campo que a forja não conhece some, e o bônus fica no limite (+3)');
  ok(!SRD.itens.cr_espada_longa_999 && !R.G.itensCriados.cr_espada_longa_999, 'item com imagem inválida não entra');
});

/* ---------- 7. saque, coleta, lojas e mascate ---------- */
tenta('saque', () => {
  const g = jogo(5, 'vau_lapides');
  const inst = id => Object.assign({}, R.BEST[id], { id, uid: 'm' + id });
  const tipos = (lista, vezes) => { const ach = {}; let com = 0; for (let k = 0; k < vezes; k++) { const st = { inim: lista.map(inst) }; R.SAQUE.preparar(st, 0, 1); if (st.saque.mat) { com++; for (const id of Object.keys(st.saque.mat)) ach[id] = (ach[id] || 0) + 1; } } return { com, ach }; };
  const cons = tipos(['srd_armadura_animada', 'srd_armadura_animada'], 300);
  ok(cons.com > 120 && Object.keys(cons.ach).every(id => M.DEF[id].g === 'metal'), `constructos dão metal (${cons.com} de 300 lutas; ${Object.keys(cons.ach).join(', ')})`);
  const mv = tipos(['esqueleto', 'carnical', 'sombra'], 300);
  ok(mv.com > 60 && Object.keys(mv.ach).every(id => M.DEF[id].g === 'mistico'), `mortos-vivos dão coisas místicas (${mv.com} de 300)`);
  const el = tipos(['gargula', 'srd_elemental_terra'], 200);
  ok(el.com > 60 && Object.keys(el.ach).every(id => M.DEF[id].g === 'pedra' || M.DEF[id].g === 'runa'), `elementais dão pedras (${el.com} de 200)`);
  const cu = tipos(['sineiro', 'mago_inimigo', 'sineiro'], 300);
  ok(cu.com > 60 && Object.keys(cu.ach).every(id => M.DEF[id].g === 'runa'), `cultistas dão runas (${cu.com} de 300)`);
  const asp = tipos(['asp_guerra'], 50);
  ok(asp.com === 50 && Object.keys(asp.ach).join() === 'mat_cinza_aspecto', 'um Aspecto derrotado sempre deixa Cinza de Aspecto');
  const fraco = tipos(['srd_espada_voadora', 'srd_espada_voadora'], 300);
  ok(Object.keys(fraco.ach).every(id => M.DEF[id].rar === 'comum'), `monstro fraco (ND 1/4) só dá material comum (${Object.keys(fraco.ach).join(', ')})`);
  /* a tela do fim da luta e a divisão */
  const st = { inim: [inst('srd_armadura_animada')], herois: g.map(h => h.id), npc: [], log: [], rodada: 1 };
  R.SAQUE.preparar(st, 0, 1);
  st.saque.mat = { mat_ferro: 2, mat_aco: 1 }; st.saque.m = R.BOLSO.vazio(); st.saque.pocao = false;
  R.G.combate = st; R.CB.st = st;
  const html = R.SAQUE.html(st);
  ok(/Material de forja/.test(html) && /data-v="dividir"/.test(html), 'sem moedas, o fim da luta ainda oferece recolher o material');
  const antes = g.reduce((s, h) => s + R.qtdItem(h, 'mat_ferro') + R.qtdItem(h, 'mat_aco'), 0);
  R.SAQUE.dividir(st, g);
  ok(g.reduce((s, h) => s + R.qtdItem(h, 'mat_ferro') + R.qtdItem(h, 'mat_aco'), 0) - antes === 3 && st.saque.feito, 'o material vai para as mochilas do grupo');
  R.G.combate = null; R.CB.st = null;
});
tenta('coleta', () => {
  const g = jogo(5, 'minas_durn');
  const ids = g.map(h => h.id);
  ok(R.UI.htmlLocal().includes('data-a="coleta_abrir"'), 'nas Minas de Durn, a tela do lugar oferece a coleta');
  const r = comRandom(0.95, () => M.coletar(ids, {}));
  ok(/Já reviraram hoje/.test(R.UI.htmlLocal()) && !R.UI.htmlLocal().includes('data-a="coleta_abrir"'), 'depois de coletar, a tela diz que o lugar já deu o que tinha hoje');
  ok(!r.erro && r.res.length === g.length && r.res.every(x => x.achado && M.COLETA.minas_durn.l.some(l => l[0] === x.achado.id)), `nas Minas de Durn, cada um que trabalha faz um teste e acha o que o lugar dá (${r.res.map(x => x.achado && x.achado.id).join(', ')})`);
  ok(/Atletismo/.test(r.res[0].r.texto), 'o teste é de perícia (Atletismo, para cavar)');
  const r2 = M.coletar(ids, {});
  ok(r2.erro && /hoje/.test(r2.erro), 'no mesmo dia, o lugar não dá de novo');
  R.passarDias(1);
  ok(!M.coletar(ids, {}).erro, 'no dia seguinte, sim');
  const ruim = comRandom(0.001, () => { R.passarDias(1); return M.coletar([g[0].id], {}); });
  ok(ruim.res[0].ferido > 0 && !ruim.res[0].achado, 'um 1 natural machuca e não acha nada');
  R.G.local = 'm2_forja_funda'; for (const h of g) h.local = R.G.local;
  ok(R.UI.htmlLocal().includes('Ofícios') && R.UI.htmlLocal().includes('Orlo Fole-Negro') && R.UI.htmlLocal().includes('forja_abrir'), 'na Forja Funda, a tela do lugar mostra os Ofícios: a forja e o ferreiro');
});
tenta('lojas e mascate', () => {
  ok(R.LOJA.itens('vila').includes('mat_ferro') && R.LOJA.itens('mercenario').includes('mat_aco') && R.LOJA.itens('mercenario').includes('ferramentas_ferreiro'), 'os comuns e as ferramentas à venda nas lojas');
  const incomuns = Object.values(R.LOJAS).flatMap(l => l.itens || []).filter(id => M.DEF[id] && M.ordemRar(M.DEF[id].rar) > 1);
  ok(!incomuns.length, 'loja nenhuma vende material raro', incomuns);
  jogo(3, 'encruzilhada');
  let com = 0, bons = 0;
  for (let k = 0; k < 120; k++) {
    R.G.dia = 10 + k; const est = R.MASCATE.gerarEstoque({ tipo: 'estrada' }, R.MASCATE.analisar());
    const x = est.itens.find(i => M.DEF[i.id]);
    if (!x) continue;
    com++;
    const base = pc(SRD.itens[x.id].$);
    if (x.q === 1 && x.preco >= Math.ceil(base * 1.25) && x.preco <= Math.floor(base * 1.5) && M.MASCATE.includes(x.id) && est.itens.length <= 10) bons++;
  }
  ok(com > 30 && com < 100 && bons === com, `o mascate às vezes traz um material comum, uma unidade, com o ágio dele (${com} de 120 encontros)`);
});

/* ---------- 8. a economia ---------- */
const ECON = tenta('economia', () => {
  /* a renda real por nível, grupo de 4: o mesmo método de tools/teste_mascate.js (seção 7) */
  const pagaMis = {};
  for (const c of Object.values(R.C.cenas)) {
    const mis = new Set(); let maior = 0;
    const ver = fx => (fx || []).forEach(f => { if (f.missao) mis.add(f.missao); if (f.ouro > 0) maior = Math.max(maior, f.ouro); });
    for (const no of Object.values(c.nos || {})) { ver(no.fx); for (const op of no.op || []) { ver(op.fx); ver(op.okFx); ver(op.falhaFx); } }
    for (const m of mis) pagaMis[m] = Math.max(pagaMis[m] || 0, maior);
  }
  const misNv = {};
  for (const [id, m] of Object.entries(R.C.missoes)) { const nv = Math.max(1, Math.min(10, m.nv || 1)); (misNv[nv] = misNv[nv] || []).push(pagaMis[id] || 0); }
  const XP = SRD.XP.concat([85000]);
  const PARTE = { luta: 0.55, missao: 0.3, contrato: 0.15 };
  const amostras = RAPIDO ? 80 : 200;
  const linhas = [];
  for (let L = 1; L <= 10; L++) {
    jogo(L, 'vau_lapides');
    const regs = regsDoNivel(L);
    let ouroL = 0, xp = 0, n = 0, pag = 0, np = 0, mat = 0;
    for (let k = 0; k < amostras; k++) {
      const inim = R.GER.encontroOrcado(regs[k % regs.length]);
      if (!inim || !inim.length) continue;
      n++;
      for (const [id, q] of inim) {
        const b = R.BEST[id];
        ouroL += (b.ouro ? R.U.media(b.ouro) : 0) * q; xp += (SRD.xpND[b.nd] || 0) * q / 4;
        /* o valor esperado do material que esse monstro deixa (a chance, a lista pela raridade, metade na venda) */
        mat += q * M.esperado(Object.assign({ id }, b));
      }
      const reg = regs[k % regs.length]; const loc = localDe(reg);
      const c = R.GER.gerarContrato(['cacada', 'cacada', 'cabeca', 'escolta', 'masmorra', 'exumacao'][k % 6], loc, reg, L, [loc]);
      if (c) { pag += c.pag; np++; }
    }
    const mis = (misNv[L] && misNv[L].length >= 3 ? misNv[L] : Object.entries(misNv).filter(([nv]) => Math.abs(nv - L) <= 1).flatMap(([, l]) => l));
    /* o material por XP sai de uma amostra maior de encontros (barata: só a conta do valor médio), porque um dragão
       raro numa amostra pequena muda muito a média */
    let mat2 = 0, xp2 = 0;
    for (let k = 0; k < (RAPIDO ? 1500 : 4000); k++) {
      const inim = R.GER.encontroOrcado(regs[k % regs.length]);
      for (const [id, q] of inim || []) { const b = R.BEST[id]; mat2 += q * M.esperado(Object.assign({ id }, b)); xp2 += (SRD.xpND[b.nd] || 0) * q / 4; }
    }
    if (xp2 > 0) mat = (mat2 / xp2) * xp;
    linhas.push({ L, luta: ouroL / n, mat: mat / n, xpLuta: xp / n, contrato: pag / np, missao: mis.reduce((s, x) => s + x, 0) / Math.max(1, mis.length) });
  }
  const renda = {}, riqueza = {};
  let acum = 4 * 13;
  for (const l of linhas) {
    const dXP = XP[l.L] - XP[l.L - 1];
    const lutas = PARTE.luta * dXP / l.xpLuta, missoes = PARTE.missao * dXP / (100 * l.L), contratos = PARTE.contrato * dXP / (40 * l.L + l.xpLuta);
    renda[l.L] = { ouro: lutas * l.luta + missoes * l.missao + contratos * l.contrato, mat: lutas * l.mat, lutas };
    riqueza[l.L] = acum + renda[l.L].ouro / 2; acum += renda[l.L].ouro;
  }
  /* o material do saque não infla a renda: vendido na loja (metade do preço) é uma fração pequena do que o grupo ganha */
  const pctMat = {};
  for (let L = 1; L <= 10; L++) {
    const pct = 100 * (renda[L].mat / 2) / renda[L].ouro;
    pctMat[L] = +pct.toFixed(1);
    ok(pct <= 25, `nível ${L}: o material do saque, vendido, soma ${pct.toFixed(1)}% da renda do nível (limite 25%)`);
  }
  /* e confere a conta do valor médio com o saque de verdade (SAQUE.preparar) num encontro de constructos */
  const amostra = { id: 'srd_armadura_animada' };
  Object.assign(amostra, R.BEST.srd_armadura_animada);
  let soma = 0;
  const N = 4000;
  for (let k = 0; k < N; k++) { const r = M.doMonstro(amostra); if (r) soma += SRD.itens[r.id].$ * r.q; }
  const esp = M.esperado(amostra);
  ok(Math.abs(soma / N - esp) <= Math.max(0.6, esp * 0.15), `o valor médio calculado (${esp.toFixed(2)} po) bate com o sorteado (${(soma / N).toFixed(2)} po)`);
  /* a forja típica de cada nível: a melhor espada longa que o nível alcança, na forja do lugar, sem especialista */
  const tabela = [];
  const melhor = L => (L >= 9 ? 'mat_coracao_estrela' : L >= 5 ? 'mat_ferro_ceu' : 'mat_ferro_morto');
  for (let L = 1; L <= 10; L++) {
    const p = F.normalizar({ tipo: 'espada_longa', metal: melhor(L), qMetal: 2, modo: 'forja' });
    const c = F.montar(p, L), cu = F.custo(c, p);
    const fino = F.montar(F.normalizar({ tipo: 'espada_longa', metal: 'mat_aco', qMetal: 2, modo: 'forja' }), L), cuF = F.custo(fino, F.normalizar({ modo: 'forja' }));
    const loja = (c.bonus === 1 ? 500 : c.bonus === 2 ? 1500 : 5000) * ev('MASCATE.CFG.AGIO.magico');
    tabela.push({ L, renda: Math.round(renda[L].ouro), pctMat: pctMat[L], riqueza: Math.round(riqueza[L]), fina: Math.round(cuF.total), pctFina: +(100 * cuF.total / riqueza[L]).toFixed(1), item: `+${c.bonus}`, forja: Math.round(cu.total), material: Math.round(c.valorMat), ouro: Math.round(cu.ouro), loja, pctRiqueza: +(100 * cu.total / riqueza[L]).toFixed(0), dias: c.dias, matSaque: Math.round(renda[L].mat) });
    ok(cu.total >= loja, `nível ${L}: a espada longa ${c.bonus > 0 ? '+' + c.bonus : ''} forjada (${Math.round(cu.total)} po) não sai mais barata que a da loja (${loja} po)`);
  }
  if (TABELA || !RAPIDO) console.table(tabela);
  ok(tabela[0].pctFina <= 100, `no 1º nível, uma espada de obra fina cabe na riqueza do grupo (${tabela[0].pctFina}%)`);
  ok(tabela.filter(t => t.L <= 3).every(t => t.pctRiqueza >= 50), 'até o 3º nível, um +1 forjado custa metade ou mais da riqueza do grupo (não é atalho)');
  ok(tabela.filter(t => t.L >= 5).every(t => t.pctRiqueza <= 110), 'do 5º em diante, o item do patamar cabe na riqueza do grupo');
  return { renda, riqueza, tabela, linhas };
});
module.exports.economia = ECON;

tenta('nunca mais barato e melhor', () => {
  /* cada item mágico de loja ou do mascate que a forja consegue fazer igual (ou melhor): o custo nunca fica abaixo */
  const casos = [
    ['espada_juramento', 4, { tipo: 'espada_longa', metal: 'mat_ferro_morto', qMetal: 2 }],
    ['espada_juramento', 4, { tipo: 'espada_longa', metal: 'mat_mithral', qMetal: 2 }],
    ['escudo_ferro', 4, { tipo: 'escudo', metal: 'mat_ferro_morto', qMetal: 2 }],
    ['arco_seiva', 4, { tipo: 'arco_longo', metal: 'mat_ferro_morto', qMetal: 2 }],
    ['machado_degelo', 6, { tipo: 'machado_grande', metal: 'mat_ferro_morto', qMetal: 3, runa: 'mat_runa_geada', qRuna: 2 }],
    ['cimitarra_brasa', 6, { tipo: 'cimitarra', metal: 'mat_ferro_morto', qMetal: 1, runa: 'mat_runa_brasa', qRuna: 2 }],
    ['rapieira_coral', 6, { tipo: 'rapieira', metal: 'mat_ferro_morto', qMetal: 2, mistico: 'mat_coral_negro', qMistico: 2 }],
    ['tridente_mares', 6, { tipo: 'tridente', metal: 'mat_ferro_ceu', qMetal: 2 }],
    ['placas_afogadas', 6, { tipo: 'placas', metal: 'mat_ferro_morto', qMetal: 8 }],
    ['lanterna_almas', 6, { tipo: 'lanterna', metal: 'mat_ferro', qMetal: 1, mistico: 'mat_lagrima', qMistico: 2 }],
    ['amuleto_ecos', 4, { tipo: 'varinha', metal: 'mat_ferro_morto', qMetal: 1 }],
    ['manto_degelo', 4, { tipo: 'gancho', metal: 'mat_ferro', qMetal: 1, runa: 'mat_runa_geada', qRuna: 2, runaModo: 'res' }],
    ['mc_olho_vidro', 6, { tipo: 'varinha', metal: 'mat_ferro', qMetal: 1, pedra: 'mat_perola_negra' }],
    ['manto_elfico', 6, null], ['espelho_bolso', 6, null], ['anel_protecao', 6, null], ['cinto_banquete', 6, null], ['cajado_raizes', 6, null]
  ];
  const lojas = new Set(Object.values(R.LOJAS).flatMap(l => l.itens || []));
  for (const [id, L, d] of casos) {
    const it = SRD.itens[id];
    if (!it) { ok(false, `o item ${id} existe`); continue; }
    const preco = lojas.has(id) ? it.$ : R.MASCATE.preco(id, R.MASCATE.CURIOSIDADES.magicas.includes(id) ? 'curiosidade' : 'magico') / 100;
    if (!d) { ok(true, `${it.n}: a forja não faz igual (nenhuma pedra, runa ou coisa mística dá o mesmo)`); continue; }
    for (const modo of ['forja', 'ajuda', 'encomenda']) {
      const p = F.normalizar(Object.assign({ modo, esp: 'fj_orlo' }, d));
      const c = F.montar(p, L);
      if (c.erros.length) { ok(false, `${it.n} (${modo}): a forja deveria conseguir (${c.erros[0]})`); continue; }
      const cu = F.custo(c, p);
      ok(cu.total >= preco, `${it.n} (${modo}): forjado sai por ${Math.round(cu.total)} po, a ${lojas.has(id) ? 'loja' : 'banca do mascate'} cobra ${Math.round(preco)}`);
    }
  }
  /* e a regra geral, em milhares de combinações: o que tem poder custa pelo menos o que o mascate cobra pelo mesmo
     poder (1,5 vez a tabela da loja, o ágio máximo dele) */
  ok(F.CFG.PISO_MAGICO >= ev('MASCATE.CFG.AGIO_MAX'), `o piso da forja (${F.CFG.PISO_MAGICO}) não fica abaixo do ágio máximo do mascate (${ev('MASCATE.CFG.AGIO_MAX')})`);
  const tipos = F.tipos();
  const v = [];
  let n = 0;
  for (let k = 0; k < (RAPIDO ? 3000 : 9000); k++) {
    const L = 1 + Math.floor(rnd() * 10), tp = tipos[Math.floor(rnd() * tipos.length)];
    const p = F.normalizar({ tipo: tp.id, metal: metais[Math.floor(rnd() * metais.length)], qMetal: tp.massa, pedra: rnd() < 0.4 ? pedras[Math.floor(rnd() * pedras.length)] : null, runa: rnd() < 0.4 ? runas[Math.floor(rnd() * runas.length)] : null, qRuna: 1 + Math.floor(rnd() * 2), mistico: rnd() < 0.4 ? misticos[Math.floor(rnd() * misticos.length)] : null, qMistico: 1 + Math.floor(rnd() * 2), modo: ['forja', 'ajuda', 'encomenda', 'campo'][Math.floor(rnd() * 4)], esp: 'fj_aulo' });
    const c = F.ajustarCampo(p, L);
    if (c.erros.length) continue;
    n++;
    const cu = F.custo(c, p);
    const piso = c.poder >= 1 ? Math.ceil(c.valor * F.CFG.PISO_MAGICO) : 0;
    if (p.modo === 'campo' ? c.valorMat < piso : cu.total < piso) v.push(`${tp.id} ${p.metal} ${p.modo} ${cu.total}<${piso}`);
    if (cu.total < c.valorMat) v.push(`${tp.id} sai mais barato que o material`);
  }
  ok(!v.length && n > 500, `${n} combinações: o item com poder nunca custa menos que o mesmo poder no mascate (no campo, o material paga)`, v);
});

/* ---------- 9. a mesa online e o resto ---------- */
tenta('mesa e prévia', () => {
  const g = jogo(4);
  dar(g[0], 'mat_aco', 2); ouro(g[0], 300);
  const antes = JSON.stringify(R.G);
  F.previa({ tipo: 'espada_longa', hid: g[0].id, modo: 'forja', metal: 'mat_aco', qMetal: 2, nome: 'Teste' }, IMG);
  F.previa({ tipo: 'machado_grande', hid: g[1].id, modo: 'campo', metal: 'mat_aco', qMetal: 3, nome: 'Teste' }, IMG);
  ok(JSON.stringify(R.G) === antes, 'a prévia não mexe em nada do jogo');
  const lixo = [null, 42, 'x', [], { tipo: { a: 1 } }, { tipo: 'espada_longa', hid: 'ninguem', metal: 'mat_aco' }, { __proto__: { tipo: 'espada_longa' } }, { tipo: 'espada_longa', hid: g[0].id, metal: 'mat_coracao_estrela', qMetal: 2, nome: 'Roubada' }, { tipo: 'espada_longa', hid: g[0].id, metal: 'mat_aco', qMetal: 2, modo: 'encomenda', esp: 'fj_aulo', nome: 'Longe' }];
  const passou = lixo.map((d, i) => { try { return F.criar(d, IMG).ok ? `caso ${i}` : null; } catch (e) { return `caso ${i}: ${e.message}`; } }).filter(Boolean);
  ok(!passou.length, `FORJA.criar recusa pedido malformado, herói que não existe, material que ninguém tem e especialista que não está ali (${lixo.length} casos)`, passou);
  ok(F.normalizar({ nome: '<b>Espada</b>' + String.fromCharCode(0x202e) }).nome === 'b Espada /b', 'o nome vem limpo de tag e caractere de direção');
  const depois = JSON.parse(JSON.stringify(R.G)), a0 = JSON.parse(antes);
  const mudou = Object.keys(Object.assign({}, a0, depois)).filter(k => JSON.stringify(a0[k]) !== JSON.stringify(depois[k]));
  ok(!mudou.length, 'e nada disso mexe no jogo', mudou);
  /* o pedido torto mas legível é limpo e atendido: quantidade que não é número vira a massa do tipo, o nome perde as tags */
  const rs = comRandom(0.999, () => F.criar({ tipo: 'adaga', hid: g[0].id, metal: 'mat_aco', qMetal: '1; alert(1)', nome: '<img src=x onerror=alert(1)>' }, IMG));
  ok(rs.ok && !/[<>]/.test(SRD.itens[rs.id].n) && R.qtdItem(g[0], 'mat_aco') === 1, `o pedido torto sai limpo e gasta só a massa do tipo (${rs.ok ? SRD.itens[rs.id].n : rs.erro})`);
  dar(g[0], 'mat_aco', 1);
  const r = comRandom(0.999, () => F.criar({ tipo: 'espada_longa', hid: g[0].id, modo: 'forja', metal: 'mat_aco', qMetal: 2, nome: 'Fina' }, IMG));
  ok(r.ok && SRD.itens[r.id].atkF && !SRD.itens[r.id].magico, `aço dá uma espada de obra fina (não mágica) ${r.erro || ''}`);
  R.equipar(g[0], r.id);
  const w = R.CB.infoArma(g[0], 'arma');
  ok(R.CB.bonusAtaqueArma(g[0], w) === ev('H.mod')(g[0], w.atr) + (w.prof ? ev('H.prof')(g[0]) : 0) + 1, 'a obra fina dá +1 no ataque');
  /* prata, luz e aprender o ofício */
  dar(g[1], 'mat_prata', 2); ouro(g[1], 600);
  const rp = comRandom(0.999, () => F.criar({ tipo: 'espada_curta', hid: g[1].id, modo: 'forja', metal: 'mat_prata', qMetal: 1, nome: 'Fio de Lua' }, IMG));
  ok(rp.ok && SRD.itens[rp.id].prata, 'prata de lei dá uma arma prateada');
  R.equipar(g[1], rp.id);
  ok(R.CB.infoArma(g[1], 'arma').magico === true, 'e a arma prateada fere como mágica');
  dar(g[2], 'mat_ferro', 1); dar(g[2], 'mat_vidro_morno', 1); ouro(g[2], 200);
  const rl = comRandom(0.999, () => F.criar({ tipo: 'varinha', hid: g[2].id, modo: 'forja', metal: 'mat_ferro', qMetal: 1, pedra: 'mat_vidro_morno', nome: 'Brasa Guardada' }, IMG));
  ok(rl.ok && SRD.itens[rl.id].luz && F.temLuz([g[2]]), 'vidro morno numa varinha: a varinha brilha, e o grupo tem luz');
  /* os ambientes escuros (js/mundo_adapt.js, PORTA.temLuz) contam o item que ilumina */
  if (ev("typeof AMB_ADAPT !== 'undefined' && !!AMB_ADAPT.PORTA")) {
    const md0 = ev('H.magiasDisponiveis'), raca0 = g.map(h => h.raca);
    ev('H').magiasDisponiveis = () => [];
    g.forEach(h => { h.raca = 'humano'; });
    const comLuz = ev('AMB_ADAPT.PORTA.temLuz()');
    const mochila = Object.assign({}, g[2].mochila), eq = JSON.stringify(g[2].eq || {});
    delete g[2].mochila[rl.id]; for (const [k, v] of Object.entries(g[2].eq || {})) if (v === rl.id) delete g[2].eq[k];
    const semLuz = ev('AMB_ADAPT.PORTA.temLuz()');
    g[2].mochila = mochila; g[2].eq = JSON.parse(eq);
    ev('H').magiasDisponiveis = md0; g.forEach((h, i) => { h.raca = raca0[i]; });
    ok(comLuz === true && semLuz === false, `nos ambientes escuros, o item que ilumina conta como luz (com: ${comLuz}, sem: ${semLuz})`);
  }
  const sem = g.find(h => !F.proficiente(h)) || g[3];
  sem.raca = 'humano'; sem.antecedente = 'nobre'; sem.oficios = [];
  ouro(sem, 100);
  const ap = F.aprender(sem.id, 'fj_orlo');
  ok(ap.ok && F.proficiente(sem), 'quem não sabe aprende o ofício com o ferreiro da Forja Funda (dias e ouro)');
});

console.log(`\n${oks} verificações ok, ${falhas} falha(s).`);
process.exit(falhas ? 1 : 0);
