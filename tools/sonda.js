#!/usr/bin/env node
/* Sonda: carrega o jogo inteiro (mesma ordem e ambiente falso do smoke) e avalia uma expressão.
   Uso: node tools/sonda.js "<expressão JS>"   ou   node tools/sonda.js -f arquivo.js
   Exporta também carregarJogo() para os testes. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function carregarJogo(opc = {}) {
  const RAIZ = path.resolve(__dirname, '..');
  const noop = () => {};
  const ctx2d = new Proxy({}, { get: (t, k) => (k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : k === 'createRadialGradient' || k === 'createLinearGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 10 }) : noop), set: () => true });
  const elemento = () => ({ getContext: () => ctx2d, style: {}, dataset: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, appendChild: noop, remove: noop, click: noop, insertAdjacentHTML: noop, addEventListener: noop, removeEventListener: noop, setAttribute: noop, querySelector: () => null, querySelectorAll: () => [], focus: noop, toDataURL: () => '', getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h || ''; } });
  const armazenamento = new Map();
  const sandbox = {
    console, setTimeout: (f) => { f(); return 0; }, clearTimeout: noop, setInterval: () => 0, clearInterval: noop, requestAnimationFrame: () => 0, cancelAnimationFrame: noop,
    Math, JSON, Date, Promise,
    document: { getElementById: () => elemento(), querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, removeEventListener: noop, createElement: elemento, body: elemento(), head: elemento(), documentElement: elemento(), readyState: 'complete', hidden: false },
    window: { addEventListener: noop, removeEventListener: noop, scrollTo: noop, matchMedia: () => ({ matches: false, addEventListener: noop }) },
    localStorage: { get length() { return armazenamento.size; }, key: i => [...armazenamento.keys()][i], getItem: k => armazenamento.get(k) || null, setItem: (k, v) => armazenamento.set(k, String(v)), removeItem: k => armazenamento.delete(k) },
    navigator: { clipboard: { writeText: () => Promise.resolve() } },
    btoa: s => Buffer.from(s, 'binary').toString('base64'), atob: s => Buffer.from(s, 'base64').toString('binary'),
    Blob: function () {}, URL: { createObjectURL: () => '' }, FileReader: function () {}, Image: function () {}
  };
  sandbox.window.document = sandbox.document;
  /* opc.extra: globais a mais (os testes da mesa online passam crypto, TextEncoder, CompressionStream e relógio de verdade) */
  if (opc.extra) Object.assign(sandbox, opc.extra);
  const ctx = vm.createContext(sandbox);
  const ORDEM = require('./ordem');
  const avisos = [];
  for (const n of ORDEM.todos()) {
    try { vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', n + '.js'), 'utf8'), ctx, { filename: 'js/' + n + '.js' }); }
    catch (e) { avisos.push(`js/${n}.js: ${String(e.message).split('\n')[0]}`); }
  }
  vm.runInContext(`
    UI.render = function () {};
    UI.toast = function () {};
    UI.modal = function (m) { UI.modais.push(m); if (typeof m.html === 'function') m.html(); };
    UI.escolherHeroi = function (t, te, cb, lista) { const g = lista || H.grupo(); cb(g[0].id); };
  `, ctx);
  if (!opc.mudo && avisos.length) console.log('AVISOS DE CARGA:\n  ' + avisos.join('\n  '));
  return { ctx, avisos, ev: s => vm.runInContext(s, ctx) };
}

if (require.main === module) {
  const a = process.argv.slice(2);
  const src = a[0] === '-f' ? fs.readFileSync(a[1], 'utf8') : a.join(' ');
  const J = carregarJogo();
  const r = J.ev(src);
  if (r !== undefined) console.log(typeof r === 'string' ? r : JSON.stringify(r, null, 1));
}
module.exports = { carregarJogo };
