#!/usr/bin/env node
/* Teste da economia individual, do furto e da viagem com paradas (sem navegador).
   Uso: node tools/teste_economia.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEM = require('./ordem');

const noop = () => {};
const ctx2d = new Proxy({}, { get: (t, k) => (k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) : k === 'createRadialGradient' || k === 'createLinearGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 10 }) : k === 'getImageData' ? () => ({ data: new Uint8ClampedArray(4) }) : noop), set: () => true });
const elemento = () => ({ getContext: () => ctx2d, style: {}, dataset: {}, appendChild: noop, remove: noop, click: noop, insertAdjacentHTML: noop, addEventListener: noop, focus: noop, getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }), set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h || ''; } });
const mem = new Map();
const sandbox = {
  console, setTimeout: f => { f(); return 0; }, clearTimeout: noop, Math, JSON, Date,
  document: { getElementById: () => elemento(), querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, createElement: elemento, body: elemento(), head: elemento(), readyState: 'complete' },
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
  catch (e) { if (opc.has(n)) console.log(`aviso: módulo ${n} não carregou`); else throw e; }
}
let falhas = 0, oks = 0;
const ok = (c, m) => { if (c) oks++; else { falhas++; console.log('FALHA:', m); } };
const roda = (rot, cod) => { try { return vm.runInContext(cod, ctx); } catch (e) { falhas++; console.log(`EXCEÇÃO em ${rot}: ${String(e.stack).split('\n').slice(0, 4).join(' | ')}`); return undefined; } };

/* interface automática: modais guardados, escolha de herói = o primeiro, sem render */
roda('stubs', `
  UI.render = function () {};
  UI.toast = function (t) { (UI._toasts = UI._toasts || []).push(t); };
  UI.modal = function (m) { UI.modais.push(m); if (typeof m.html === 'function') m.html(); };
  UI.escolherHeroi = function (t, te, cb, lista) { cb((lista || H.grupo())[0].id); };
`);

/* 1. crônica nova com 3 heróis */
roda('novoJogo', `
  var hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
  hs.forEach(function (h, i) { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés'][i]; h.ouroInicial = 15; });
  novoJogo(hs, { nome: 'Teste' });
  UI.tela = 'jogo';
`);
const G = () => vm.runInContext('G', ctx);
ok(G().ouro === undefined && G().mochila === undefined, 'não há mais ouro/mochila do grupo');
ok(roda('bolsos', 'H.grupo().every(h => BOLSO.valor(h) === 1500 && qtdItem(h, "racao") === 5)'), 'cada herói começa com 15 po e 5 rações');

/* 2. desequipar e equipar (o bug relatado: a arma sumia) */
const r2 = roda('equip', `
  var h = H.grupo()[0];
  var arma = h.eq.arma;
  desequipar(h, 'arma');
  var naMochila = qtdItem(h, arma) === 1 && !h.eq.arma;
  var erro = equipar(h, arma);
  ({ arma: arma, naMochila: naMochila, voltou: h.eq.arma === arma && !qtdItem(h, arma), erro: erro })
`);
ok(r2 && r2.arma, 'herói tem arma equipada no início');
ok(r2 && r2.naMochila, 'arma tirada vai para a mochila do próprio herói');
ok(r2 && r2.voltou && !r2.erro, 'arma volta ao ser equipada de novo');
const r2b = roda('ficha', `var h = H.grupo()[0]; desequipar(h, 'arma'); var html = FICHA.html(h, {}); equipar(h, Object.keys(h.mochila).find(function (id) { return SRD.itens[id].k === 'arma'; })); html`);
ok(typeof r2b === 'string' && r2b.includes('Mochila de') && r2b.includes('data-a="equipar"'), 'a ficha mostra a mochila do herói com botão de equipar');

/* 3. pagar com troco e dividir ganhos */
const r3 = roda('troco', `
  var h = H.grupo()[0]; h.moedas = BOLSO.vazio(); h.moedas.po = 1;
  var pagou = BOLSO.pagar(h, 37);
  ({ pagou: pagou, sobra: BOLSO.valor(h), moedas: JSON.stringify(h.moedas) })
`);
ok(r3 && r3.pagou && r3.sobra === 63, `troco certo: pagar 37 pc com 1 po deixa 63 pc (${r3 && r3.moedas})`);
const r3b = roda('dividir', `var antes = H.grupo().map(BOLSO.valor); aplicarEfeitos([{ ouro: 10 }], {}); H.grupo().map(function (h, i) { return BOLSO.valor(h) - antes[i]; })`);
ok(r3b && r3b.reduce((a, b) => a + b, 0) === 1000, 'ganho de 10 po dividido sem perder cobre');
const r3c = roda('cobrar', `var total0 = BOLSO.grupoValor(); var m = aplicarEfeitos([{ ouro: -2.5 }], { pagador: H.grupo()[1].id }); ({ diff: total0 - BOLSO.grupoValor(), m: m[0].t })`);
ok(r3c && r3c.diff === 250, 'cobrança de 2,5 po sai do bolso');

/* 4. loja: comprar e vender com o bolso de quem compra */
const r4 = roda('loja', `
  UI.modais = []; LOJA.abrir('vila'); UI.lojaHeroi = H.grupo()[2].id;
  var h = H.grupo()[2]; BOLSO.receber(h, 10000); var v0 = BOLSO.valor(h); var p = BOLSO.precoCompra('pocao', G.local, h);
  var q0 = qtdItem(h, 'pocao'); LOJA.comprar('pocao:1'); var comprou = qtdItem(h, 'pocao') - q0;
  LOJA.vender('pocao'); UI.modais = [];
  ({ pagou: v0 - BOLSO.valor(h), p: p, comprou: comprou })
`);
ok(r4 && r4.comprou >= 1, 'compra vai para a mochila de quem comprou');
ok(r4 && r4.pagou === r4.p - Math.floor(5000 / 2), 'compra e venda batem com os preços (meia venda)');

/* 5. comida: fome fora da vila, exaustão depois do limite */
const r5 = roda('comida', `
  var h = H.grupo()[0]; delete h.mochila.racao;
  var ermo = Object.keys(LOCAIS).find(function (id) { return !COMIDA.povoado(id) && LOCAIS[id].reg === 'cinzal'; });
  H.grupo().forEach(function (x) { x.local = ermo; }); G.local = ermo;
  COMIDA.CD.cinzal = 99;
  for (var i = 0; i < 9; i++) passarDias(1);
  COMIDA.CD.cinzal = 20;
  ({ fome: h.fome, exa: h.exaustao, morto: !!h.morto, outros: H.grupo().slice(1).map(function (x) { return qtdItem(x, 'racao'); }) })
`);
ok(r5 && (r5.fome >= 8 || r5.morto), 'sem ração e sem forragem a fome acumula');
ok(r5 && r5.exa >= 1, 'a fome vira exaustão depois do limite (3 + CON)');

/* 6. furto: sucesso registra; descoberta depois leva a julgamento */
const r6 = roda('furto', `
  G.local = 'vau_lapides'; H.todos().forEach(function (x) { x.local = 'vau_lapides'; x.morto = false; x.pv = Math.max(1, x.pv); x.exaustao = 0; x.fome = 0; });
  if (G.grupo.length < 3) G.grupo = H.todos().map(function (x) { return x.id; });
  var l = H.grupo()[0], v = H.grupo()[1];
  BOLSO.receber(v, 500);
  UI.modais = []; FURTO.abrir(l.id); UI.furtoSel.vit = v.id;
  var rr = Math.random; Math.random = function () { return 0.5; };
  var dado = U.r; U.r = function (n) { return n === 20 ? 20 : dado(n); };
  FURTO.tentar('moedas');
  U.r = dado; Math.random = rr;
  var f = G.furtos[G.furtos.length - 1];
  ({ registrado: !!f && f.ladrao === l.id, moedasLadrao: BOLSO.valor(l), tamanho: G.furtos.length })
`);
ok(r6 && r6.registrado, 'furto bem-sucedido fica registrado em segredo');
const r6b = roda('descoberta', `
  var f = G.furtos[G.furtos.length - 1]; f.rastro = 50;
  FURTO.aoNovoDia(); var pend = f.descoberto === 'pendente';
  UI.modais = []; FURTO.revelar(f.id);
  var julgando = UI.modais.some(function (m) { return m.t === 'O julgamento' || m.t === 'Falta alguma coisa'; });
  if (UI.modais.some(function (m) { return m.t === 'O julgamento'; })) FURTO.sentenca('marcar');
  ({ pend: pend, julgando: julgando, marcado: (H.porId(f.ladrao).dons || []).includes('marca_ladrao') || f.descoberto === 'suspeita' })
`);
ok(r6b && r6b.pend, 'furto pode ser descoberto num dia seguinte');
ok(r6b && r6b.julgando, 'descoberta abre julgamento ou desconfiança');
ok(r6b && r6b.marcado, 'castigo de marca aplicado (ou ficou só a suspeita)');

/* 7. saque depois da luta */
const r7 = roda('saque', `
  UI.modais = [];
  BATALHA.iniciar({ inim: [['inquieto', 1]], titulo: 'teste', orcado: true });
  var st = G.combate; st.inim.forEach(function (m) { m.pv = 0; }); CB.st = st;
  CB.verificarFim();
  var tem = !!st.saque;
  var total0 = BOLSO.grupoValor();
  var html = SAQUE.html(st);
  st.saque.m.pp += 30;
  SAQUE.escolher('dividir');
  ({ tem: tem, html: html, ganhou: BOLSO.grupoValor() - total0, fim: !G.combate })
`);
ok(r7 && r7.tem, 'vitória prepara o saque');
ok(r7 && (r7.html.match(/data-a="bol_saque"/g) || []).length >= 2, 'o painel do saque tem pelo menos 2 opções');
ok(r7 && r7.ganhou >= 300 && r7.fim, 'dividir o saque entrega as moedas e encerra a luta');

/* 8. viagem com paradas no caminho e diário */
const r8 = roda('viagem', `
  UI.modais = []; G.cena = null; G.combate = null;
  var dest = Object.keys(LOCAIS).filter(function (id) { var r = rota(G.local, id); return r && r.passos.length >= 3 && !r.mar; })[0];
  var r = rota(G.local, dest);
  var paradas = 0, eventos = 0, passos = 0;
  var rr = Math.random;
  VIAGEM.partir(dest);
  while (passos++ < 60) {
    if (G.cena) {
      if (G.cena.origem === 'parada') paradas++; else eventos++;
      var ops = CENA.opcoes().filter(function (o) { return !o.desab; });
      var pref = ops.find(function (o) { return o.op.fx && o.op.fx.some(function (f) { return f._int === 'viagem_seguir'; }); }) || ops.find(function (o) { return o.op.fim; }) || ops[0];
      if (G.combate) { G.combate.inim.forEach(function (m) { m.pv = 0; }); CB.verificarFim(); SAQUE.escolher('nada'); continue; }
      if (!pref) { CENA.fim(); continue; }
      CENA.escolher(pref.i);
      if (G.combate) { G.combate.inim.forEach(function (m) { m.pv = 0; }); CB.st = G.combate; CB.verificarFim(); SAQUE.escolher('nada'); }
      continue;
    }
    if (UI.modais.some(function (m) { return /^De /.test(m.t); })) { ACOES.viagem_entrar(''); continue; }
    if (G.viagem) { VIAGEM.continuar(); continue; }
    break;
  }
  var v = G.viagens[G.viagens.length - 1];
  ({ dest: dest, chegou: G.local === dest, paradas: paradas, eventos: eventos, diario: v ? v.diario.length : 0, html: v ? VIAGEM.htmlDiario(v).length : 0, nPassos: r.passos.length })
`);
ok(r8 && r8.chegou, `viagem chega ao destino (${r8 && r8.dest})`);
ok(r8 && r8.paradas >= 1, 'a viagem para nos lugares do meio do caminho');
ok(r8 && r8.diario >= r8.nPassos, 'o diário registra cada trecho e cada parada');

/* 9. travessia pelo campo até um ponto de terra */
const r9 = roda('campo', `
  UI.modais = []; G.cena = null;
  var A = LOCAIS[G.local]; var alvo = null;
  for (var i = 0; i < 200 && !alvo; i++) { var x = A.x + (Math.random() - 0.5) * 0.2, y = A.y + (Math.random() - 0.5) * 0.2; var pl = VIAGEM.planoCampo({ x: x, y: y }); if (pl && !pl.mar && !pl.proibido) alvo = { x: x, y: y, dias: pl.dias }; }
  var passos = 0;
  if (alvo) VIAGEM.partirCampo({ x: alvo.x, y: alvo.y });
  while (alvo && passos++ < 60) {
    if (G.combate) { G.combate.inim.forEach(function (m) { m.pv = 0; }); CB.st = G.combate; CB.verificarFim(); SAQUE.escolher('nada'); continue; }
    if (G.cena) { var ops = CENA.opcoes().filter(function (o) { return !o.desab && !o.op.luta; }); var o = ops.find(function (x) { return x.op.fim; }) || ops[0]; if (o) CENA.escolher(o.i); else CENA.fim(); continue; }
    if (UI.modais.some(function (m) { return /^De /.test(m.t); })) { ACOES.viagem_entrar(''); continue; }
    if (G.viagem) { VIAGEM.continuar(); continue; }
    break;
  }
  ({ alvo: !!alvo, local: G.local, ermo: LOCAIS[G.local] && LOCAIS[G.local].tipo, rastro: (G.rastro || []).length })
`);
ok(r9 && r9.alvo, 'achou um ponto de terra para atravessar');
ok(r9 && (r9.ermo === 'ermo' || (r9.local || '').indexOf('_c_') === 0), 'a travessia termina num lugar novo do campo');
ok(r9 && r9.rastro > 0, 'o rastro do grupo fica gravado para o mapa');

/* 10. salvar e carregar; save antigo com mochila e ouro do grupo */
const r10 = roda('save', `
  Salvar.gravar(); var chave = 'vaelmor_' + G.id; var ok1 = Salvar.carregar(Salvar.lista()[0].chave);
  var velho = JSON.parse(JSON.stringify(G)); velho.ouro = 77; velho.mochila = { pocao: 2 }; velho.herois.forEach(function (h) { delete h.mochila; delete h.moedas; });
  var ok2 = Salvar.abrir(velho);
  ({ ok1: ok1, ok2: ok2, semGrupo: G.ouro === undefined && !G.mochila, total: BOLSO.grupoValor(H.todos()), pocoes: H.todos().reduce(function (s, h) { return s + qtdItem(h, 'pocao'); }, 0), localOk: !!LOCAIS[G.local] })
`);
ok(r10 && r10.ok1 && r10.ok2, 'salvar e carregar funcionam');
ok(r10 && r10.semGrupo && r10.total === 7700 && r10.pocoes >= 2, 'save antigo migra ouro e mochila do grupo para os bolsos');
ok(r10 && r10.localOk, 'o lugar atual existe depois de carregar (mesmo se for do campo)');

console.log(`\n${oks} verificações ok, ${falhas} falha(s).`);
process.exit(falhas ? 1 : 0);
