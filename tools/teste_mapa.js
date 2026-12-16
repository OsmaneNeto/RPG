#!/usr/bin/env node
/* Teste do mapa novo (js/mapa.js).
   1. Gera tools/teste_mapa.html: o index.html com os scripts na ordem de tools/ordem.js e o boot de teste
      (tools/teste_mapa_boot.js). Enquanto o MAPA antigo ainda estiver no ui2.js, usa uma cópia dele sem o
      bloco do mapa (tools/teste_mapa_ui2.js, gerada) e põe js/mapa.js logo depois.
   2. Roda o mapa no mesmo ambiente falso do tools/smoke.js (vm, sem DOM): montar/desenhar com 200 pontos de
      interesse, zoom, seleção e rastro não podem lançar exceção nem registrar erro.
   Uso: node tools/teste_mapa.js [--sem-vm] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEM = require('./ordem');

const RAIZ = ORDEM.RAIZ;
const AQUI = __dirname;
const ler = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');

/* ---- lista de scripts, com o mapa novo no lugar do antigo ---- */
function listaScripts() {
  const nomes = ORDEM.todos();
  const ui2 = ler('js/ui2.js');
  const i0 = ui2.indexOf('const MAPA = {');
  const lista = nomes.map(n => ({ nome: n, arq: 'js/' + n + '.js' }));
  if (i0 >= 0) {
    const i1 = ui2.indexOf('\n};\n', i0);
    if (i1 < 0) throw new Error('não achei o fim do MAPA antigo no ui2.js');
    const copia = '/* GERADO por tools/teste_mapa.js: js/ui2.js sem o MAPA antigo (só para testar js/mapa.js). Não editar. */\n'
      + ui2.slice(0, i0) + '/* (MAPA antigo removido nesta cópia) */\n' + ui2.slice(i1 + 4);
    fs.writeFileSync(path.join(AQUI, 'teste_mapa_ui2.js'), copia);
    const k = lista.findIndex(s => s.nome === 'ui2');
    lista[k] = { nome: 'ui2', arq: 'tools/teste_mapa_ui2.js' };
    if (!lista.some(s => s.nome === 'mapa')) lista.splice(k + 1, 0, { nome: 'mapa', arq: 'js/mapa.js' });
  } else if (fs.existsSync(path.join(AQUI, 'teste_mapa_ui2.js'))) fs.unlinkSync(path.join(AQUI, 'teste_mapa_ui2.js'));
  return lista;
}

/* ---- página de teste ---- */
function gerarPagina(lista) {
  const idx = ler('index.html');
  const corpo = idx.indexOf('<body>');
  const cabeca = idx.slice(0, corpo).replace(/<title>[^<]*<\/title>/, '<title>Teste do mapa · Vaelmor</title>');
  const tags = lista.map(s => `<script src="${path.relative(AQUI, path.join(RAIZ, s.arq)).split(path.sep).join('/')}"></script>`).join('\n');
  const html = `${cabeca}<body>
<!-- GERADO por tools/teste_mapa.js a partir do index.html. Parâmetros: ?n=200&z=1&cx=0.5&cy=0.5&sel=id&ponto=x,y&local=id&limiar=1&todos=1 -->
<div id="app"><p class="carregando">Abrindo o mapa de teste…</p></div>
${tags}
<script src="teste_mapa_boot.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(AQUI, 'teste_mapa.html'), html);
}

/* ---- ambiente falso do smoke.js ---- */
function rodarVm(lista) {
  const noop = () => {};
  const ctx2d = new Proxy({}, { get: (t, k) => (k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : noop), set: () => true });
  const elemento = () => ({ getContext: () => ctx2d, style: {}, appendChild: noop, remove: noop, click: noop, insertAdjacentHTML: noop, addEventListener: noop, focus: noop, getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h || ''; } });
  const armazenamento = new Map();
  const erros = [];
  const sandbox = {
    console: Object.assign({}, console, { error: (...a) => { erros.push(a.map(String).join(' ')); } }),
    setTimeout: (f) => { f(); return 0; }, clearTimeout: noop, Math, JSON, Date,
    document: { getElementById: () => elemento(), querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, createElement: elemento, body: elemento(), readyState: 'complete' },
    window: { addEventListener: noop, scrollTo: noop },
    localStorage: { get length() { return armazenamento.size; }, key: i => [...armazenamento.keys()][i], getItem: k => armazenamento.get(k) || null, setItem: (k, v) => armazenamento.set(k, String(v)), removeItem: k => armazenamento.delete(k) },
    navigator: { clipboard: { writeText: () => Promise.resolve() } },
    btoa: s => Buffer.from(s, 'binary').toString('base64'), atob: s => Buffer.from(s, 'base64').toString('binary'),
    Blob: function () {}, URL: { createObjectURL: () => '' }, FileReader: function () {}
  };
  sandbox.window.document = sandbox.document;
  const ctx = vm.createContext(sandbox);
  for (const s of lista) vm.runInContext(ler(s.arq), ctx, { filename: s.arq });
  vm.runInContext(fs.readFileSync(path.join(AQUI, 'teste_mapa_boot.js'), 'utf8'), ctx, { filename: 'tools/teste_mapa_boot.js' });
  const run = src => vm.runInContext(src, ctx);
  const t0 = Date.now();
  run(`
    UI.render = function () {}; UI.toast = function () {};
    novoJogo([CRI.aleatorio(), CRI.aleatorio()], { nome: 'teste do mapa' });
    G.cena = null;
    globalThis.__n = TESTE_MAPA.gerar(1500, 7);
    if (typeof COMARCAS === 'undefined') globalThis.COMARCAS = TESTE_MAPA.comarcasFalsas();
    G.rastro = TESTE_MAPA.rastro();
    G.local = '_t5';
    UI.tela = 'jogo'; UI.aba = 'mapa';
  `);
  console.log(`vm: ${run('__n')} pontos procedurais, ${run('Object.keys(G.descobertos).length')} descobertos, ${run('Object.keys(COMARCAS).length')} comarcas`);
  const casos = [
    () => run('MAPA.montar()'),
    () => run('MAPA.desenhar()'),
    () => run('MAPA.vista = { cx: 0.3, cy: 0.6, z: 6 }; MAPA.desenhar()'),
    () => run('MAPA.vista = { cx: 0.9, cy: 0.1, z: 8 }; UI.selMapa = "ferrumgard"; MAPA.desenhar()'),
    () => run('UI.selMapa = null; UI.selPonto = { x: 0.5, y: 0.4 }; MAPA.montar()'),
    () => run('G.flags.limiar_aberto = true; MAPA.vista = { cx: 0.5, cy: 0.5, z: 3 }; MAPA.desenhar()'),
    () => run('G.rastro = undefined; G.local = "vau_lapides"; MAPA.centralizar(); MAPA.aproximar(2); MAPA.desenhar()'),
    () => run('MAPA.vista = { cx: NaN, cy: "x", z: 99 }; MAPA.desenhar()'),
    () => run('const m = Object.values(COMARCAS)[0].marcos[0]; UI.selPonto = { x: m.x, y: m.y, marco: m.n }; MAPA.vista = { cx: m.x, cy: m.y, z: 5 }; MAPA.desenhar()'),
    () => run('COMARCAS.quebrada = { n: 5, centro: "x", marcos: [null, { n: "Sem posição" }] }; MAPA.desenhar(); delete COMARCAS.quebrada'),
    () => run('for (let z of [1, 1.5, 2, 3, 4, 6, 9, 12]) { MAPA.vista = { cx: 0.4, cy: 0.5, z }; MAPA.desenhar(); }'),
    () => run('UI.telaJogo()')
  ];
  let falhas = 0;
  casos.forEach((f, i) => { try { f(); } catch (e) { falhas++; console.log(`EXCEÇÃO no caso ${i + 1}: ${e.stack.split('\n').slice(0, 4).join(' | ')}`); } });
  /* as versões rápidas que o pintor usa têm de dar exatamente terra() e regiao() */
  const dif = run(`(() => { let d = 0, s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 6000; i++) { const u = r() * 1.4 - 0.2, v = r() * 1.4 - 0.2;
      if (MAPA._interno.terra(u, v) !== MAPA.terra(u, v)) d++; if (MAPA._interno.regiao(u, v) !== MAPA.regiao(u, v)) d++; } return d; })()`);
  if (dif) { falhas++; console.log(`terra/regiao rápidas divergem em ${dif} de 12000 comparações`); }
  else console.log('terra/regiao rápidas = originais em 6000 pontos (com o Limiar aberto)');
  const st = run('MAPA.stats');
  for (const [id, L] of Object.entries(run('LOCAIS'))) if (!(run('MAPA.terra')(L.x, L.y) > 0)) { falhas++; console.log('local no mar:', id); }
  if (erros.length) { falhas += erros.length; console.log('Erros registrados pelo mapa:\n  ' + erros.slice(0, 5).join('\n  ')); }
  if (st.erros) falhas++;
  console.log(`vm (stubs do smoke): ${casos.length} casos em ${Date.now() - t0} ms · base ${st.base.toFixed(0)} ms · erros ${st.erros} · vista ${JSON.stringify(run('MAPA.vista'))}`);
  return falhas;
}

const lista = listaScripts();
gerarPagina(lista);
console.log(`Página: tools/teste_mapa.html (${lista.length} scripts${lista.some(s => s.arq.startsWith('tools/')) ? ', com cópia do ui2.js sem o MAPA antigo' : ''})`);
const falhas = process.argv.includes('--sem-vm') ? 0 : rodarVm(lista);
console.log(falhas ? `\n${falhas} falha(s).` : '\nOK — nenhuma falha.');
process.exit(falhas ? 1 : 0);
