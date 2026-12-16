/* Ambiente de teste do mundo aberto (mundo_2.js + lugares*.js): carrega o jogo inteiro num vm
   com um DOM falso, na ordem de tools/ordem.js (a mesma do jogo, do smoke e do validador).
   Guarda uma foto do mundo logo depois de js/mundo.js, para separar o que é novo.
   Usado por tools/m2_checar.js e tools/m2_plano.js. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEM = require('./ordem');

const RAIZ = path.resolve(__dirname, '..');

function criar(opts = {}) {
  const noop = () => {};
  const ctx2d = new Proxy({}, { get: (t, k) => (k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : k === 'createRadialGradient' || k === 'createLinearGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 10 }) : noop), set: () => true });
  const elemento = () => ({ getContext: () => ctx2d, style: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, dataset: {}, appendChild: noop, remove: noop, click: noop, insertAdjacentHTML: noop, addEventListener: noop, removeEventListener: noop, setAttribute: noop, focus: noop, querySelector: () => null, querySelectorAll: () => [], toDataURL: () => '', getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h || ''; } });
  const armazenamento = new Map();
  const sandbox = {
    console, setTimeout: (f) => { f(); return 0; }, clearTimeout: noop, setInterval: () => 0, clearInterval: noop, requestAnimationFrame: () => 0, Math, JSON, Date,
    document: { getElementById: () => elemento(), querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, createElement: elemento, body: elemento(), head: elemento(), documentElement: elemento(), readyState: 'complete' },
    window: { addEventListener: noop, scrollTo: noop, innerWidth: 1200, innerHeight: 800 },
    localStorage: { get length() { return armazenamento.size; }, key: i => [...armazenamento.keys()][i], getItem: k => armazenamento.get(k) || null, setItem: (k, v) => armazenamento.set(k, String(v)), removeItem: k => armazenamento.delete(k) },
    navigator: { clipboard: { writeText: () => Promise.resolve() } },
    btoa: s => Buffer.from(s, 'binary').toString('base64'), atob: s => Buffer.from(s, 'base64').toString('binary'),
    Blob: function () {}, URL: { createObjectURL: () => '' }, FileReader: function () {}, Image: function () {}
  };
  sandbox.window.document = sandbox.document;
  const ctx = vm.createContext(sandbox);
  const carregar = n => vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', n + '.js'), 'utf8'), ctx, { filename: n + '.js' });
  const conteudo = new Set(ORDEM.conteudo());
  let antes = null;
  const lista = ORDEM.todos();
  const modulos = new Set(ORDEM.modulos());
  for (const n of lista) {
    if (opts.conteudo === false && conteudo.has(n)) continue;
    /* módulos de interface de outros autores podem estar no meio da escrita: os que não compilam ficam de fora */
    if (modulos.has(n)) { try { carregar(n); } catch (e) { if (!opts.quieto) console.log(`(m2_ambiente: js/${n}.js não carregou agora: ${String(e.message).split('\n')[0]}; segue sem ele)`); } continue; }
    carregar(n);
    if (n === 'mundo') antes = vm.runInContext('({ locais: Object.keys(LOCAIS), estradas: ESTRADAS.length, lojas: Object.keys(LOJAS), ilhas: TERRENO.ilhas.length })', ctx);
  }
  const R = vm.runInContext('({ SRD, BEST, LOCAIS, ESTRADAS, REGIOES, LOJAS, TERRENO, C, MAPA, rota, cond, get G() { return G; }, set G(v) { G = v; } })', ctx);
  return { ctx, R, antes, temM2: lista.includes('mundo_2'), run: s => vm.runInContext(s, ctx) };
}

module.exports = { criar, RAIZ };
