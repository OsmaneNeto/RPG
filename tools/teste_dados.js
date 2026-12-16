#!/usr/bin/env node
/* Teste do módulo js/dados3d.js fora do navegador.
   1) vm totalmente vazio (sem console, document, window, timers, localStorage);
   2) vm com o DOM falso do tools/smoke.js (canvas com contexto de mentira, sem requestAnimationFrame);
   3) geometria interna: número de faces, numeração e orientação final (a face do valor fica de frente para a câmera).
   Uso: node tools/teste_dados.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const ARQ = path.join(RAIZ, 'js', 'dados3d.js');
const fonte = fs.readFileSync(ARQ, 'utf8');
let falhas = 0;
const ok = (c, msg) => { if (!c) { falhas++; console.log('FALHA:', msg); } };

/* bateria de chamadas: tudo deve ser síncrono e sem exceção */
function bateria(rot, ctx) {
  const run = code => vm.runInContext(code, ctx);
  try {
    run('var __log = [];');
    ok(run('typeof DADOS3D') === 'object', `${rot}: DADOS3D global`);
    ok(run('DADOS3D.modo') === 'completo', `${rot}: modo padrão completo`);
    run(`DADOS3D.lancar({ dados: [{ f: 20, v: 17, tom: 'osso' }, { f: 8, v: 3 }], legenda: 'Vasco ataca', destaque: 'crit', quem: 'heroi', depois: () => __log.push('a') });`);
    ok(run('__log.join()') === 'a', `${rot}: depois chamado na hora`);
    ok(run('DADOS3D.ocupado()') === false, `${rot}: ocupado() falso`);
    run(`DADOS3D.aoEsvaziar(() => __log.push('vazio'));`);
    ok(run('__log.join()') === 'a,vazio', `${rot}: aoEsvaziar com fila vazia chama na hora`);
    run('DADOS3D.pular(); DADOS3D.pular();');
    // entradas estranhas
    run(`DADOS3D.lancar(); DADOS3D.lancar(null); DADOS3D.lancar(42); DADOS3D.lancar({ dados: 'x' });
         DADOS3D.lancar({ dados: [null, 3, { f: 'abc', v: {} }, { f: 100, v: 100 }, { f: 7, v: 99 }], depois: () => __log.push('b') });
         DADOS3D.lancar({ dados: [{ f: 6, v: 6 }], depois: () => { throw new Error('depois quebrado'); } });
         DADOS3D.lancar({ dados: Array.from({ length: 30 }, () => ({ f: 6, v: 1 })), depois: () => __log.push('c') });`);
    ok(run('__log.join()') === 'a,vazio,b,c', `${rot}: ordem dos depois com entradas estranhas (${run('__log.join()')})`);
    // depois que relança (reentrância)
    run(`DADOS3D.lancar({ dados: [{ f: 4, v: 2 }], depois: () => { __log.push('d'); DADOS3D.lancar({ dados: [{ f: 4, v: 1 }], depois: () => __log.push('e') }); } });`);
    ok(run('__log.join()').endsWith('d,e'), `${rot}: reentrância em ordem`);
    // modos
    run(`DADOS3D.modo = 'herois';`);
    ok(run('DADOS3D.modo') === 'herois', `${rot}: setter de modo`);
    run(`DADOS3D.modo = 'bobagem';`);
    ok(run('DADOS3D.modo') === 'herois', `${rot}: modo inválido ignorado`);
    run(`DADOS3D.lancar({ dados: [{ f: 20, v: 1 }], quem: 'inimigo', destaque: 'falha', depois: () => __log.push('f') });`);
    run(`DADOS3D.modo = 'desligado'; DADOS3D.lancar({ dados: [{ f: 20, v: 20 }], depois: () => __log.push('g') });`);
    ok(run('__log.join()').endsWith('f,g'), `${rot}: modos herois/desligado`);
    run(`DADOS3D.modo = 'completo';`);
    ok(run('DADOS3D.ocupado()') === false, `${rot}: fila vazia no fim`);
  } catch (e) {
    falhas++;
    console.log(`EXCEÇÃO em ${rot}: ${e.stack.split('\n').slice(0, 4).join(' | ')}`);
  }
}

/* 1) vm vazio */
{
  const ctx = vm.createContext({});
  vm.runInContext(fonte, ctx, { filename: 'js/dados3d.js' });
  bateria('vm vazio', ctx);
}

/* 2) DOM falso igual ao do smoke.js */
{
  const noop = () => {};
  const ctx2d = new Proxy({}, { get: (t, k) => (k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : noop), set: () => true });
  const elemento = () => ({ getContext: () => ctx2d, style: {}, appendChild: noop, remove: noop, click: noop, insertAdjacentHTML: noop, addEventListener: noop, focus: noop, getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h || ''; } });
  const armazenamento = new Map();
  const consoleQuieto = { log: noop, warn: noop, error: (m, e) => { if (!String(e && e.message).includes('depois quebrado')) console.error(m, e); } };
  const sandbox = {
    console: consoleQuieto, setTimeout: (f) => { f(); return 0; }, clearTimeout: noop, Math, JSON, Date,
    document: { getElementById: () => elemento(), querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, createElement: elemento, body: elemento(), readyState: 'complete' },
    window: { addEventListener: noop, scrollTo: noop },
    localStorage: { get length() { return armazenamento.size; }, key: i => [...armazenamento.keys()][i], getItem: k => armazenamento.get(k) || null, setItem: (k, v) => armazenamento.set(k, String(v)), removeItem: k => armazenamento.delete(k) }
  };
  sandbox.window.document = sandbox.document;
  const ctx = vm.createContext(sandbox);
  vm.runInContext(fonte, ctx, { filename: 'js/dados3d.js' });
  bateria('DOM falso', ctx);
  ok(armazenamento.get('vaelmor_dados') === 'completo', 'DOM falso: modo persistido em localStorage');
  // com requestAnimationFrame presente o canvas falso ainda tem de ser recusado
  sandbox.window.requestAnimationFrame = noop;
  bateria('DOM falso + rAF', ctx);
}

/* 3) geometria interna (expõe funções privadas só neste teste) */
{
  const exp = fonte.replace(/return \{\s*lancar,/, 'return { _geo: geometria, _rot: rotularDado, _ori: orientacaoFinal, _pal: () => { PAL = { osso: {}, sangue: {} }; }, lancar,');
  const ctx = vm.createContext({ Math, console });
  vm.runInContext(exp, ctx);
  const D = vm.runInContext('DADOS3D', ctx);
  const esperado = { d4: [4, 3], d6: [6, 4], d8: [8, 3], d10: [10, 4], d12: [12, 5], d20: [20, 3] };
  for (const [tipo, [nf, nv]] of Object.entries(esperado)) {
    const geo = D._geo(tipo);
    ok(geo.faces.length === nf, `${tipo}: ${geo.faces.length} faces (esperado ${nf})`);
    ok(geo.faces.every(f => f.idx.length === nv), `${tipo}: faces com ${nv} vértices`);
    const vals = geo.faces.map(f => f.valor).sort((a, b) => a - b).join();
    ok(vals === Array.from({ length: nf }, (_, i) => i + 1).join(), `${tipo}: numeração 1..${nf} (${vals})`);
    ok(geo.faces.every(f => f.rIn > 0.05), `${tipo}: círculo inscrito positivo`);
    const f = Number(tipo.slice(1));
    for (let v = 1; v <= f; v++) {
      const { rot, frente } = D._rot({ f, v, parte: null }, geo);
      ok(rot[frente] === String(v), `${tipo}: face da frente rotulada ${v}`);
      const R = D._ori(geo, frente, tipo);
      const n = geo.faces[frente].n, cima = geo.faces[frente].cima;
      const nz = R[6] * n[0] + R[7] * n[1] + R[8] * n[2];
      const uy = R[3] * cima[0] + R[4] * cima[1] + R[5] * cima[2];
      ok(nz > (tipo === 'd4' ? 0.78 : 0.85), `${tipo} v=${v}: normal da frente para a câmera (${nz.toFixed(2)})`); // o d4 inclina mais de propósito
      ok(uy > 0.85, `${tipo} v=${v}: número de pé (${uy.toFixed(2)})`);
      // a face do resultado é a mais voltada para a câmera
      const outras = geo.faces.map((fc, i) => (i === frente ? -2 : R[6] * fc.n[0] + R[7] * fc.n[1] + R[8] * fc.n[2]));
      ok(Math.max(...outras) < nz, `${tipo} v=${v}: nenhuma outra face mais de frente`);
    }
  }
  // d100
  const g10 = D._geo('d10');
  for (const [v, dz, un] of [[37, '30', '7'], [100, '00', '0'], [5, '00', '5'], [10, '10', '0'], [91, '90', '1']]) {
    const a = D._rot({ f: 100, v, parte: 'dezena' }, g10), b = D._rot({ f: 100, v, parte: 'unidade' }, g10);
    ok(a.rot[a.frente] === dz && b.rot[b.frente] === un, `d100 ${v}: ${a.rot[a.frente]} + ${b.rot[b.frente]}`);
  }
  // dado fora do padrão
  const g6 = D._geo('d6');
  const x = D._rot({ f: 7, v: 5, parte: null }, g6);
  ok(x.rot[x.frente] === '5' && x.rot.filter(r => r === '5').length === 1, `d7 como d6: ${x.rot.join(' ')}`);
}

console.log(falhas ? `${falhas} falha(s).` : 'Dados 3D: tudo certo fora do navegador.');
process.exit(falhas ? 1 : 0);
