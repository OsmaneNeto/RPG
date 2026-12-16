#!/usr/bin/env node
/* Teste do MASCATE (js/mascate.js e js/mascate_2.js): Fardel, o homem da mula manca.
   Confere, com o motor de verdade (sem navegador):
     1. estoque de grupos simulados dos níveis 1 a 20, de 1 a 6 heróis, em seis estados (bem, ferido sem cura,
        envenenado, herói morto, sem comida, terra de mortos-vivos): teto de raridade, nada de item de missão,
        lendário, imunidade ou +3 cedo, no máximo um item mágico, preços nas faixas, quantidade limitada,
        a necessidade atendida e as melhorias que alguém sabe usar;
     2. determinismo por semente (G.id + dia + lugar) e o estoque guardado no save;
     3. frequência: o primeiro encontro garantido, o intervalo mínimo, a média de dias fora entre encontros,
        e a chance maior em apuro;
     4. o fluxo real: viagem com paradas, travessia pelo campo e acampamento, com a cena dele no meio;
     5. a janela da loja: estoque dinâmico, quem paga, a baixa da quantidade, a venda a 40%, o preço escuro,
        o contrato com a Biblioteca (data-item, miniatura, "ⓘ", BIBLIOTECA.ver) e as lojas fixas como antes;
     6. as cenas: duas opções em todo nó, sempre uma saída, nada de spoiler, nome proibido, criança ou símbolo de fé;
     7. a economia: renda real por nível (lutas orçadas com o ouro do bestiário, contratos do gerador, missões com o
        ouro das cenas), a riqueza acumulada, o gasto típico por encontro e o preço do item mágico contra ela.
   Uso: node tools/teste_mascate.js [--rapido] [--tabela] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ORDEM = require('./ordem');

const args = process.argv.slice(2);
const RAPIDO = args.includes('--rapido');
const TABELA = args.includes('--tabela');

/* ---------- ambiente falso (o mesmo do teste da economia) ---------- */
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
  catch (e) { if (opc.has(n)) console.log(`aviso: módulo ${n} não carregou (${String(e.message).split('\n')[0]})`); else throw e; }
}
let falhas = 0, oks = 0;
const ok = (c, m) => { if (c) oks++; else { falhas++; console.log('FALHA:', m); } };
const ev = cod => vm.runInContext(cod, ctx);
const tenta = (rot, fn) => { try { return fn(); } catch (e) { falhas++; console.log(`EXCEÇÃO em ${rot}: ${String(e.stack).split('\n').slice(0, 5).join(' | ')}`); return undefined; } };

ev(`
  UI.render = function () {};
  UI.toast = function (t) { (UI._toasts = UI._toasts || []).push(t); };
  UI.modal = function (m) { UI.modais.push(m); if (typeof m.html === 'function') m.html(); };
  UI.escolherHeroi = function (t, te, cb, lista) { cb((lista || H.grupo())[0].id); };
`);
const R = ev('({ MASCATE, SRD, LOCAIS, REGIOES, ESTRADAS, LOJAS, C, H, U, BOLSO, LOJA, MOCHILA, CENA, VIAGEM, ESTRADA, COMIDA, GER, BEST, CRI, UI, Salvar, novoJogo, autoNivel, morrer, aplicarCondicao, darItem, tirarItem, qtdItem, equipados, precoItem, rota, mochilaDe, get G() { return G; }, set G(v) { G = v; } })');
const { MASCATE: M, SRD, LOCAIS, REGIOES } = R;
ok(!!M && !!R.LOJAS.mc_fardo && typeof R.LOJAS.mc_fardo.estoque === 'function', 'o módulo carregou e registrou a loja do fardo');
ok(['mc_m1', 'mc_m2', 'mc_m3', 'mc_m4', 'mc_m5', 'mc_de_novo'].every(id => R.C.cenas[id]), 'as seis cenas existem');
ok(!!R.C.pnjs.mc_fardel, 'o PNJ existe');

/* ---------- utilidades ---------- */
const PROIBIDOS = ['Guts', 'Griffith', 'Casca', 'Zodd', 'God Hand', 'Godhand', 'Mão de Deus', 'Behelit', 'Bando do Falcão', 'Apóstolo', 'Marca do Sacrifício', 'Matadragões', 'Mata-Dragões', 'Cavaleiro da Caveira', 'Femto', 'Forgotten Realms', 'Waterdeep', 'Drizzt', 'Beholder', 'Mind Flayer', 'Devorador de Mentes', 'Vecna', 'Faerûn', 'Baldur', 'Aslam', 'Aslan', 'Nárnia', 'Narnia', 'Tash', 'Calormen', 'Terra das Sombras'];
const SPOILER = [/cortad[ao]s? em dez/i, /dez pedaços/i, /dez partes/i, /dez fragmentos/i, /primeiro mundo/i, /mundo anterior/i, /mundo de antes/i, /sustent\w* o mundo/i, /segura[m]? o mundo/i, /adaga do primeiro corte/i, /morte una/i, /quatro de nós/i, /seraphim|serafim/i, /\bpilar(es)?\b/i, /\baspecto/i, /último sino/i, /\bcorvin\b/i, /morwenna/i, /\blimiar\b/i, /\bguia\b/i];
const CRIANCA = /\bcrian[çc]as?\b|\bmenin[oa]s?\b|\bfilh[oa]s? pequen|\bbeb[êe]s?\b|\bguri/i;
const FE = /\bcruz(es)?\b|crucifix|\bcristo\b|\bjesus\b|\bcordeiro\b|\bigreja\b|\bpadre\b|\bmissa\b|\bterço\b|\brosário\b/i;
const pc = po => Math.round(po * 100);
let semente = 12345;
const rnd = () => { semente = (semente * 1103515245 + 12345) & 0x7fffffff; return semente / 0x7fffffff; };
const regsDoNivel = L => { const r = Object.keys(REGIOES).filter(k => REGIOES[k].nv[0] <= Math.min(L, 10) && REGIOES[k].nv[1] >= Math.min(L, 10)); return r.length ? r : ['limiar']; };
const localDe = reg => Object.keys(LOCAIS).filter(id => LOCAIS[id].reg === reg && !LOCAIS[id].din && !R.COMIDA.povoado(id)).concat(Object.keys(LOCAIS).filter(id => LOCAIS[id].reg === reg && !LOCAIS[id].din))[0];
/* um grupo de n heróis no nível L (acima do 10, o motor para no 10 e o teste sobe o número) */
function grupo(n, L, reg) {
  const hs = [];
  for (let i = 0; i < n; i++) { const h = R.CRI.aleatorio(); R.autoNivel(h, Math.min(L, 10)); if (L > 10) h.nivel = L; hs.push(h); }
  R.novoJogo(hs, { nome: 'teste do mascate' });
  const G = R.G;
  G.flags.prologo_fim = true; G.flags.limiar_aberto = true;
  G.dia = 5 + Math.floor(rnd() * 300);
  const r = reg || regsDoNivel(L)[Math.floor(rnd() * regsDoNivel(L).length)];
  const loc = localDe(r);
  G.local = loc; for (const h of R.H.grupo()) h.local = loc; G.descobertos[loc] = 1;
  for (const h of R.H.grupo()) h.pv = R.H.pvMax(h);
  return hs;
}
const tirarTudo = (f) => { for (const h of R.H.grupo()) for (const [id, q] of Object.entries(R.mochilaDe(h))) if (SRD.itens[id] && f(SRD.itens[id], id)) delete h.mochila[id]; };
function estado(e) {
  const g = R.H.grupo();
  if (e === 'ferido') { tirarTudo(it => it.k === 'consumivel' && it.cura); g.forEach((h, i) => { if (i % 2 === 0 || g.length === 1) h.pv = Math.max(1, Math.floor(R.H.pvMax(h) * 0.2)); }); }
  if (e === 'veneno') { tirarTudo(it => (it.remove || []).includes('envenenado')); R.aplicarCondicao(g[0], 'envenenado', 0); }
  if (e === 'morto' && g.length > 1) { tirarTudo((it, id) => id === 'diamante'); R.morrer(g[g.length - 1], 'no teste'); }
  if (e === 'fome') { for (const h of g) delete h.mochila.racao; }
}
const est = () => M.gerarEstoque({ tipo: 'estrada' }, M.analisar());
const ehMagico = id => !!SRD.itens[id].magico;

/* ---------- 0. o PNJ: figura pelos traços ---------- */
tenta('traços do PNJ', () => {
  const RT = ev('typeof RETRATOS !== "undefined" ? RETRATOS : null');
  if (RT && RT._tracos) {
    const d = R.C.pnjs.mc_fardel, t = RT._tracos({ nome: d.n, desc: d.desc });
    ok(t.papel === 'mercador' && t.gen === 'm' && t.idade === 'velho', `traços do PNJ: mascate, homem, velho (${t.papel}, ${t.gen}, ${t.idade})`);
  } else console.log('aviso: RETRATOS não carregou; traços do PNJ não conferidos');
  const AC = ev('typeof ACERVO !== "undefined" ? ACERVO : null');
  if (AC && AC.pnj) ok(!!AC.pnj('mc_fardel'), 'ACERVO.pnj acha uma figura para ele pelos traços');
  for (const p of PROIBIDOS) ok(!(R.C.pnjs.mc_fardel.n + ' ' + R.C.pnjs.mc_fardel.desc).includes(p), `nome do PNJ sem termo proibido (${p})`);
});

/* ---------- 1. o estoque, níveis 1 a 20 ---------- */
const ESTADOS = ['bem', 'ferido', 'veneno', 'morto', 'fome', 'mortos'];
const stats = {};
const precos = { ruins: [], magicoFora: [] };
const REP = RAPIDO ? 2 : 4;
let nEst = 0;
for (let L = 1; L <= 20; L++) {
  stats[L] = { magico: 0, n: 0, itens: 0, escuro: 0, melhoria: 0, cesta: [], magicoPreco: [], curaUrg: 0, ferido: 0 };
  for (const n of [1, 2, 4, 6]) for (const e of ESTADOS) for (let r = 0; r < REP; r++) tenta(`estoque L${L} n${n} ${e}`, () => {
    const reg = e === 'mortos' ? ['brumafunda', 'planicie_rubra', 'mares_cinzentas', 'limiar'][r % 4] : null;
    grupo(n, L, reg);
    estado(e);
    const st = M.st(); st.n = r % 3; // do segundo encontro em diante entra o preço escuro
    const a = M.analisar();
    const s = est();
    nEst++;
    const S = stats[L]; S.n++; S.itens += s.itens.length;
    const teto = M.ordemRar(M.tetoRaridade(a.nv));
    const ids = s.itens.map(x => x.id);
    ok(new Set(ids).size === ids.length, `L${L} ${e}: sem item repetido no fardo`);
    ok(s.itens.length >= 2 && s.itens.length <= 10, `L${L} ${e}: fardo com 2 a 10 itens (${s.itens.length})`);
    let mag = 0, esc = 0;
    for (const x of s.itens) {
      const it = SRD.itens[x.id], rar = M.raridade(x.id);
      ok(it && it.k !== 'chave' && !it.chave && it.$ > 0, `L${L}: ${x.id} não é item de missão nem prêmio sem preço`);
      ok(rar !== 'lendario' && rar !== 'artefato', `L${L}: ${x.id} não é lendário nem artefato`);
      ok(M.ordemRar(rar) <= teto, `L${L}: ${x.id} (${rar}) dentro do teto ${M.tetoRaridade(a.nv)}`);
      ok(!it.imuDano && !it.imuCond, `L${L}: ${x.id} não dá imunidade`);
      ok(!((it.bonus || 0) >= 3 && a.nv < 17), `L${L}: ${x.id} não é +3 antes do 17`);
      ok(x.q >= 1 && x.q <= (it.k === 'comida' ? 12 : it.k === 'consumivel' ? 3 : 1), `L${L}: quantidade limitada de ${x.id} (${x.q})`);
      if (it.magico && it.k !== 'consumivel') mag++;
      if (x.escuro) { esc++; ok(!it.magico && it.k === 'consumivel' && it.$ <= M.CFG.ESCURO_MAX && st.n >= 1, `L${L}: preço escuro só em item barato e não mágico (${x.id})`); }
      /* preço: ágio de 25% a 50% sobre o SRD, e o mágico dentro da faixa da raridade */
      const base = pc(it.$), f = M.CFG.FAIXA[rar];
      const min = Math.max(Math.ceil(base * 1.25), f ? f[0] * 100 : 0), max = Math.max(Math.floor(base * 1.5), f ? f[0] * 100 : 0);
      const dentro = x.preco >= min && x.preco <= max && (!f || x.preco <= f[1] * 150);
      if (!dentro) precos.ruins.push(`${x.id} ${x.preco} pc (base ${base}, ${rar})`);
      ok(dentro, `L${L}: preço de ${x.id} na faixa (${x.preco} pc; base ${base} pc; ${rar})`);
      if (x.cat === 'magico') S.magicoPreco.push(x.preco);
      if (x.cat === 'melhoria') {
        S.melhoria++;
        ok(a.g.some(h => (it.k === 'arma' ? R.H.proficienteArma(h, x.id) : R.H.proficienteArmadura(h, x.id))), `L${L}: melhoria ${x.id} que alguém do grupo sabe usar`);
        ok(!M.possui(a.g, x.id), `L${L}: melhoria ${x.id} que ninguém tem ainda`);
      }
    }
    ok(mag <= 1, `L${L} ${e}: no máximo um item mágico (${mag})`);
    ok(esc <= 1, `L${L} ${e}: no máximo um preço escuro (${esc})`);
    S.magico += mag; S.escuro += esc;
    /* a necessidade atendida, e na frente */
    const tem = f => s.itens.some(x => f(SRD.itens[x.id], x.id, x));
    if (e === 'ferido') { S.ferido++; const urg = tem((it, id, x) => it.cura && x.cat === 'urgente'); if (urg) S.curaUrg++; ok(urg, `L${L} n${n}: ferido sem poção recebe oferta de cura`); ok(!!SRD.itens[s.itens[0].id].cura, `L${L}: a cura vem primeiro no fardo`); }
    /* (o monge do 10 e quem tem o fragmento da peste não se envenenam: aí não há o que atender) */
    if (e === 'veneno' && a.envenenados.length) ok(tem((it, id) => id === 'antidoto'), `L${L} n${n}: envenenado recebe antídoto`);
    if (e === 'morto' && n > 1) ok(tem((it, id) => id === 'diamante'), `L${L} n${n}: herói morto há pouco faz aparecer o diamante`);
    if (e === 'fome') ok(tem((it, id) => id === 'racao'), `L${L} n${n}: sem comida recebe ração`);
    if (e === 'mortos') ok(tem(it => it.arremesso && it.arremesso.vs === 'morto-vivo'), `L${L}: terra de mortos-vivos traz água benta ou sal`);
    /* gasto típico para sair do apuro: o jeito mais barato, no fardo dele, de resolver cada apuro comum
       (uma cura por ferido sem cura, um antídoto por envenenado, ração para três dias); o diamante vai à parte */
    const barato = f => { const l = s.itens.filter(x => f(SRD.itens[x.id], x.id)).map(x => x.preco); return l.length ? Math.min(...l) : 0; };
    if (['ferido', 'veneno', 'fome'].includes(e) && s.apuros.length) {
      let gasto = 0;
      if (s.apuros.includes('ferida')) gasto += barato(it => it.k === 'consumivel' && !!it.cura) * Math.max(1, a.feridos.length - a.curas);
      if (s.apuros.includes('veneno')) gasto += barato((it, id) => id === 'antidoto') * a.envenenados.length;
      if (s.apuros.includes('fome')) gasto += barato((it, id) => id === 'racao') * Math.max(0, a.n * 3 - a.totalRacoes);
      S.cesta.push(gasto);
    }
    if (e === 'morto' && n > 1) { S.diamante = S.diamante || []; S.diamante.push(barato((it, id) => id === 'diamante')); }
  });
}
console.log(`Estoques gerados: ${nEst} (níveis 1 a 20, grupos de 1, 2, 4 e 6, seis estados).`);
if (precos.ruins.length) console.log('Preços fora da faixa:', precos.ruins.slice(0, 8).join('; '));
/* o item mágico chega no ritmo do patamar */
const porPat = { 1: [0, 0], 2: [0, 0], 3: [0, 0], 4: [0, 0] };
for (let L = 1; L <= 20; L++) { const p = M.patamar(L); porPat[p][0] += stats[L].magico; porPat[p][1] += stats[L].n; }
const taxaMag = p => porPat[p][0] / Math.max(1, porPat[p][1]);
ok(taxaMag(1) > 0.05 && taxaMag(1) <= 0.3, `patamar 1: item mágico só às vezes (${(taxaMag(1) * 100).toFixed(0)}% dos encontros)`);
ok(taxaMag(2) > taxaMag(1) && taxaMag(2) <= 0.45, `patamar 2: item mágico em menos da metade dos encontros (${(taxaMag(2) * 100).toFixed(0)}%)`);
ok(stats[1].magicoPreco.every(p => p <= 75000) && stats[4].magicoPreco.every(p => p <= 75000), 'no patamar 1, nada acima de incomum (até 750 po)');
/* o teto de raridade com um item muito raro de mentira: só aparece do 11 em diante */
tenta('muito raro', () => {
  SRD.itens.zz_teste_muito_raro = { n: 'Teste', k: 'acessorio', ca: 2, sv: 2, magico: 1, $: 8000, desc: 'teste' };
  ok(M.raridade('zz_teste_muito_raro') === 'muito_raro', 'item de 8000 po com +2 na CA é muito raro');
  ok(!M.vendavel('zz_teste_muito_raro', 10) && M.vendavel('zz_teste_muito_raro', 11), 'muito raro só a partir do nível 11');
  SRD.itens.zz_teste_lendario = { n: 'Teste', k: 'arma', base: 'adaga', bonus: 3, magico: 1, $: 60000, desc: 'teste' };
  ok(!M.vendavel('zz_teste_lendario', 20), 'lendário nunca, nem no nível 20');
  delete SRD.itens.zz_teste_muito_raro; delete SRD.itens.zz_teste_lendario;
  ok(!M.vendavel('perola_lira', 10) && !M.vendavel('adaga_corte', 20) && !M.vendavel('p_bastao_mestre', 20), 'item de missão e prêmio de história nunca');
  ok(M.poolMagico().every(id => Object.values(R.LOJAS).some(L => (L.itens || []).includes(id))), 'o item mágico dele é sempre um que alguma loja do mundo já vende');
});

/* ---------- 2. determinismo ---------- */
tenta('determinismo', () => {
  grupo(4, 3, 'brumafunda'); estado('ferido');
  const copia = JSON.parse(JSON.stringify(R.G));
  const a = JSON.stringify(est().itens);
  R.G = JSON.parse(JSON.stringify(copia));
  const b = JSON.stringify(est().itens);
  ok(a === b, 'mesma crônica, mesmo dia e lugar: o mesmo estoque');
  const vistos = new Set();
  for (let d = 0; d < 20; d++) { R.G = JSON.parse(JSON.stringify(copia)); R.G.dia += d; vistos.add(JSON.stringify(est().itens.map(x => x.id))); }
  ok(vistos.size > 1, `dias diferentes sorteiam estoques diferentes (${vistos.size} de 20)`);
  R.G = JSON.parse(JSON.stringify(copia));
  const d1 = M.decidir({ tipo: 'estrada', dias: 1 }).aparece;
  R.G = JSON.parse(JSON.stringify(copia));
  ok(M.decidir({ tipo: 'estrada', dias: 1 }).aparece === d1, 'a decisão de aparecer também sai da semente');
  /* o estoque fica no save: carregar não sorteia outro */
  R.G = JSON.parse(JSON.stringify(copia));
  const st = M.st(); st.n = 2; st.atual = est();
  const antes = JSON.stringify(st.atual.itens);
  const cod = R.Salvar.exportar();
  ok(R.Salvar.importar(cod), 'exportar e importar o save');
  ok(JSON.stringify(R.G.mc.atual.itens) === antes, 'o estoque do encontro volta igual do save');
});

/* ---------- 3. frequência ---------- */
const trechos = R.ESTRADAS.filter(([, , , o]) => !(o && (o.mar || o.oculta))).map(([a, b, d]) => [a, b, d]);
function viajar(dias, apuro) {
  grupo(4, 3, 'terra_magra');
  const G = R.G; G.dia = 2; G.mc = null;
  if (apuro) estado('ferido');
  const gaps = [], cal = [], tr = [];
  let estrada = 0, ultimaEstrada = 0, ultimoDia = G.dia, primeiro = null, nTrecho = 0;
  while (estrada < dias) {
    const [a, b, d] = trechos[Math.floor(rnd() * trechos.length)];
    G.dia = Math.round((G.dia + d) * 2) / 2;
    G.local = rnd() < 0.5 ? a : b;
    estrada += d; nTrecho++;
    const sem = rnd() < Math.min(0.6, 0.16 * Math.max(1, d)); // outro acontecimento no trecho (a regra do VIAGEM.continuar)
    const r = M.decidir({ tipo: 'estrada', dias: d, cruz: M.encruzilhada(G.local), sem });
    if (r.aparece) {
      if (primeiro === null) primeiro = nTrecho;
      else { gaps.push(estrada - ultimaEstrada); cal.push(G.dia - ultimoDia); }
      M.registrarEncontro(); ultimaEstrada = estrada; ultimoDia = G.dia;
      if (apuro) estado('ferido');
    }
    tr.push(d);
  }
  return { gaps, cal, primeiro, media: gaps.reduce((s, x) => s + x, 0) / Math.max(1, gaps.length) };
}
tenta('frequência', () => {
  const D = RAPIDO ? 1500 : 4000;
  const n = viajar(D, false), a = viajar(D, true);
  ok(n.primeiro !== null && n.primeiro <= 3, `o primeiro encontro vem nos primeiros trechos depois do prólogo (trecho ${n.primeiro})`);
  ok(n.gaps.length > 20, `muitos encontros na simulação (${n.gaps.length})`);
  ok(n.media >= 5 && n.media <= 8, `um encontro a cada 5 a 8 dias de estrada (média ${n.media.toFixed(2)})`);
  ok(Math.min(...n.gaps) >= M.CFG.MIN_DIAS && Math.min(...n.cal) >= M.CFG.MIN_CALENDARIO, `intervalo mínimo respeitado (${Math.min(...n.gaps)} dias de estrada, ${Math.min(...n.cal)} de calendário)`);
  ok(a.media < n.media - 0.5, `em apuro ele vem mais cedo (média ${a.media.toFixed(2)} contra ${n.media.toFixed(2)})`);
  ok(Math.min(...a.gaps) >= M.CFG.MIN_DIAS, 'em apuro o intervalo mínimo continua valendo');
  console.log(`Frequência: ${n.gaps.length} encontros em ${D} dias de estrada; média ${n.media.toFixed(2)} dias (apuro: ${a.media.toFixed(2)}); mínimo ${Math.min(...n.gaps)}.`);
  module.exports.frequencia = { media: n.media, apuro: a.media, minimo: Math.min(...n.gaps) };
  /* sem prólogo, nunca */
  grupo(2, 1); R.G.flags.prologo_fim = false; R.G.mc = null;
  ok(!M.decidir({ tipo: 'estrada', dias: 3 }).aparece, 'antes do fim do prólogo ele não aparece');
  /* nunca em povoado: o acampamento só conta longe de vila */
  grupo(2, 2); R.G.local = 'vau_lapides'; R.G.mc = null;
  ok(!M.tentar('acampamento'), 'acampar em povoado não chama o mascate');
  ok(M.encruzilhada('encruzilhada') && !M.encruzilhada('vau_lapides') && !M.encruzilhada('abadia_ilvane'), 'a Encruzilhada da Forca conta como encruzilhada; a vila e a abadia, não');
  const cruzes = Object.keys(LOCAIS).filter(id => !LOCAIS[id].din && M.encruzilhada(id));
  ok(cruzes.length >= 5, `há encruzilhadas pelo mapa (${cruzes.length})`);
  module.exports.cruzes = cruzes.length;
});

/* ---------- 4. o fluxo real ---------- */
function andar(limite, porCena) {
  let passos = 0;
  while (passos++ < limite) {
    const G = R.G;
    if (G.combate) { ev('G.combate.inim.forEach(m => { m.pv = 0; }); CB.st = G.combate; CB.verificarFim(); SAQUE.escolher("nada");'); continue; }
    if (G.cena) {
      if (porCena) porCena(G.cena);
      if (!R.G.cena) continue;
      const ops = R.CENA.opcoes().filter(o => !o.desab && !o.op.luta && !o.op.loja && !(o.op.fx || []).some(f => f.trevas > 0));
      const o = ops.find(x => x.op.fx && x.op.fx.some(f => f._int === 'viagem_seguir')) || ops.find(x => x.op.fim) || ops[0];
      if (o) R.CENA.escolher(o.i); else R.CENA.fim();
      ev('UI.modais = []');
      continue;
    }
    if (R.UI.modais.some(m => /^De /.test(m.t))) { ev("ACOES.viagem_entrar('')"); continue; }
    if (G.viagem) { R.VIAGEM.continuar(); continue; }
    break;
  }
}
tenta('viagem real', () => {
  grupo(3, 2, 'brumafunda');
  const G = R.G; G.local = 'vau_lapides'; for (const h of R.H.grupo()) h.local = 'vau_lapides'; G.mc = null; G.dia = 3;
  for (const id of Object.keys(LOCAIS)) G.descobertos[id] = 1;
  const dest = Object.keys(LOCAIS).filter(id => { const r = R.rota(G.local, id); return r && r.passos.length >= 4 && !r.mar; })[0];
  let mascate = 0, comprou = false, viuLoja = false;
  R.VIAGEM.partir(dest);
  andar(120, cn => {
    if (!/^mc_/.test(cn.id)) return;
    mascate++;
    ok(cn.origem === 'viagem', 'na estrada, a cena dele vem como acontecimento da viagem (o fundo é a estrada)');
    ok(['mc_aqui_estrada', 'mc_aqui_cruz'].some(f => R.G.flags[f]), 'a cena sabe que é na estrada ou na encruzilhada');
    /* abre o fardo de verdade e compra o que der */
    const op = R.CENA.opcoes().find(o => o.op.loja === 'mc_fardo');
    if (op) {
      R.CENA.escolher(op.i);
      const m = R.UI.modais[R.UI.modais.length - 1];
      viuLoja = !!(m && /fardo/i.test(m.t));
      const x = R.G.mc.atual.itens.find(y => y.q > 0);
      const h = R.H.grupo()[0];
      R.UI.lojaHeroi = h.id; R.BOLSO.receber(h, x.preco);
      const antes = R.qtdItem(h, x.id);
      R.LOJA.comprar(`${x.id}:1`);
      comprou = R.qtdItem(h, x.id) === antes + 1;
      ev('UI.modais = []');
    }
  });
  ok(mascate >= 1, `o primeiro encontro aparece na primeira viagem depois do prólogo (${mascate})`);
  ok(viuLoja && comprou, 'o fardo abre pela cena e a compra funciona');
  ok(R.G.local === dest && !R.G.viagem, `a viagem segue e chega ao destino depois dele (${R.G.local} = ${dest})`);
  const v = (R.G.viagens || [])[R.G.viagens.length - 1];
  ok(v && v.diario.some(e => e.evento && /mula|Fardel|fogo|fardel|bolsa|plaquinha/i.test(e.evento)), 'o diário da viagem guarda o encontro com ele');
  ok(R.G.mc.n === 1 && R.G.mc.hist.length === 1 && R.G.mc.hist[0].cena === 'mc_m1', 'o primeiro encontro é o primeiro passo do arco');
});
tenta('travessia pelo campo', () => {
  grupo(2, 2, 'terra_magra');
  const G = R.G; G.mc = null;
  const A = LOCAIS[G.local]; let alvo = null;
  for (let i = 0; i < 300 && !alvo; i++) { const x = A.x + (rnd() - 0.5) * 0.2, y = A.y + (rnd() - 0.5) * 0.2; const pl = R.VIAGEM.planoCampo({ x, y }); if (pl && !pl.mar && !pl.proibido && pl.dias >= 1) alvo = { x, y }; }
  let mascate = 0;
  if (alvo) R.VIAGEM.partirCampo(alvo);
  andar(80, cn => { if (/^mc_/.test(cn.id)) mascate++; });
  ok(!!alvo && !R.G.viagem && !R.G.cena, 'a travessia termina depois do encontro');
  ok(mascate <= 1, 'no máximo um encontro na travessia');
  ok(!R.G.viagem && (LOCAIS[R.G.local] || {}).tipo === 'ermo', `a travessia termina no campo (${R.G.local})`);
});
tenta('acampamento', () => {
  grupo(3, 4, 'brumafunda');
  const G = R.G; G.mc = null; G.local = 'encruzilhada'; for (const h of R.H.grupo()) h.local = 'encruzilhada';
  estado('ferido');
  const dia0 = G.dia;
  R.ESTRADA.acampar();
  ok(R.G.cena && R.G.cena.id === 'mc_m1' && R.G.cena.origem === 'mascate', 'longe de povoado, no acampamento, a cena dele abre antes da noite');
  ok(R.G.flags.mc_aqui_fogo && R.G.flags.mc_ve_ferida, 'a cena sabe que é no fogo e vê a ferida');
  ok(R.G.mc.atual.itens.some(x => SRD.itens[x.id].cura && x.cat === 'urgente'), 'o fardo do acampamento traz cura para quem está ferido');
  const fim = R.CENA.opcoes().find(o => o.op.fim);
  R.CENA.escolher(fim.i);
  const emboscada = R.G.cena && /^_acamp_/.test(R.G.cena.id);
  ok(emboscada || R.G.dia > dia0, 'depois dele, a noite do acampamento acontece (descanso ou emboscada)');
  ok(!R.G.flags.mc_aqui_fogo, 'as marcas da cena são limpas quando ela acaba');
});
tenta('tomar à força', () => {
  grupo(2, 3, 'brumafunda');
  const G = R.G; G.mc = null;
  M.st(); M.registrarEncontro(); G.flags.mc_afrontado = true;
  const st = M.st(); st.desde = 20; G.dia += 5;
  ok(M.chance({ tipo: 'estrada', dias: 1 }) === 0, 'quem tentou tomar o fardo espera mais (intervalo triplo)');
  G.dia += 10; st.desde = 30;
  ok(M.chance({ tipo: 'estrada', dias: 1 }) > 0, 'e depois ele volta');
});

/* ---------- 5. a janela da loja ---------- */
tenta('loja', () => {
  grupo(3, 6, 'sahrim'); estado('ferido'); estado('veneno');
  const st = M.st(); st.n = 2; st.atual = est();
  const bib = ev('typeof BIBLIOTECA !== "undefined" ? BIBLIOTECA : null');
  let vistos = null;
  const ver0 = bib && bib.ver;
  if (bib) bib.ver = ids => { vistos = Array.from(ids); };
  ev('UI.modais = []');
  R.LOJA.abrir('mc_fardo');
  if (bib) bib.ver = ver0;
  const m = R.UI.modais[R.UI.modais.length - 1];
  ok(m && /fardo/i.test(m.t) && R.LOJA.est, 'LOJA.abrir("mc_fardo") abre o estoque dinâmico');
  if (bib) ok(vistos && st.atual.itens.every(x => vistos.includes(x.id)), 'ao mostrar o estoque, BIBLIOTECA.ver recebe os ids');
  let html = m.html();
  ok(st.atual.itens.every(x => html.includes(`data-item="${x.id}"`)), 'cada item do fardo tem data-item');
  const temInfo = ev('typeof ACOES !== "undefined" && !!ACOES.biblioteca_item');
  ok(!temInfo || html.includes('data-a="biblioteca_item"'), 'o botão ⓘ aparece quando a Biblioteca existe');
  /* sem a Biblioteca, nada de ⓘ (guarda typeof) */
  const bi = ev('ACOES.biblioteca_item'); ev('delete ACOES.biblioteca_item');
  ok(!m.html().includes('biblioteca_item'), 'sem a Biblioteca, sem ⓘ');
  ctx.__bi = bi; ev('if (globalThis.__bi) ACOES.biblioteca_item = globalThis.__bi; delete globalThis.__bi;');
  /* a miniatura do ITENS_IMG, quando existir */
  const temImg = ev('typeof ITENS_IMG !== "undefined"');
  if (!temImg) { ev('globalThis.ITENS_IMG = { html: (id, t) => "<img class=\\"it-p\\" data-mini=\\"" + id + "\\">", de: () => null };'); }
  html = m.html();
  ok(st.atual.itens.every(x => html.includes(temImg ? x.id : `data-mini="${x.id}"`)), 'cada item ganha a miniatura do ITENS_IMG');
  if (!temImg) ev('delete globalThis.ITENS_IMG');
  /* comprar: paga quem está na aba, a quantidade desce, acaba */
  const [h1, h2] = R.H.grupo();
  const x = st.atual.itens.find(y => y.q >= 2 && !y.escuro) || st.atual.itens.find(y => !y.escuro);
  R.UI.lojaHeroi = h1.id;
  h1.moedas = R.BOLSO.vazio(); R.BOLSO.receber(h1, x.preco * 10);
  const v2 = R.BOLSO.valor(h2), q0 = x.q, tinha = R.qtdItem(h1, x.id);
  R.LOJA.comprar(`${x.id}:1`);
  ok(R.BOLSO.valor(h1) === x.preco * 10 - x.preco && R.BOLSO.valor(h2) === v2, 'cada herói paga com a própria bolsa');
  ok(x.q === q0 - 1 && R.qtdItem(h1, x.id) === tinha + 1, 'a compra dá o item e a quantidade desce');
  ok(R.G.mc.atual.itens.find(y => y.id === x.id).q === q0 - 1, 'a baixa fica no estoque do save');
  for (let i = 0; i < 5; i++) R.LOJA.comprar(`${x.id}:1`);
  ok(x.q === 0 && m.html().includes('esgotado'), 'acaba: esgotado');
  /* vender a ele: 40%, abaixo da loja; item de missão ele não compra */
  R.darItem('espada_longa', 1, h1);
  const pv = R.BOLSO.valor(h1);
  R.LOJA.vender('espada_longa');
  const pago = R.BOLSO.valor(h1) - pv;
  ok(pago === Math.floor(pc(15) * 0.4) && pago < R.BOLSO.precoVenda('espada_longa'), `ele compra a 40% (${pago} pc), pior que a loja (${R.BOLSO.precoVenda('espada_longa')} pc)`);
  R.darItem('badalo', 1, h1);
  R.LOJA.vender('badalo');
  ok(R.qtdItem(h1, 'badalo') === 1, 'item de missão ele não compra');
  ok(!m.html().includes('data-v="badalo"'), 'e nem aparece na lista de venda');
  /* o preço escuro: opcional, trevas +1, uma vez */
  const e = st.atual.itens.find(y => y.escuro && y.q > 0);
  ok(!!e, 'do segundo encontro em diante há um preço escuro no fardo');
  if (e) {
    ok(m.html().includes('data-a="loja_escuro"'), 'o preço escuro aparece como botão à parte (o ouro continua valendo)');
    h2.trevas = 2; R.UI.lojaHeroi = h2.id;
    const q1 = e.q, it0 = R.qtdItem(h2, e.id);
    R.LOJA.escuro(e.id);
    ok(R.UI.modais[R.UI.modais.length - 1].t === 'O outro preço', 'o preço escuro pede confirmação');
    R.LOJA.escuroOk(e.id);
    ok(h2.trevas === 3 && R.qtdItem(h2, e.id) === it0 + 1 && e.q === q1 - 1 && e.escuro.usado, 'pagar com uma lembrança: trevas +1, o item, e uma unidade só');
    R.LOJA.escuroOk(e.id);
    ok(h2.trevas === 3, 'não se paga duas vezes assim');
    ok((R.G.log || []).some(l => /lembrança/.test(l.t)), 'a lembrança fica no diário');
    /* quem já tem trevas demais, não */
    const s2 = est(); const e2 = s2.itens.find(y => y.escuro);
    if (e2) { st.atual = s2; R.LOJA.abrir('mc_fardo'); h2.trevas = 8; R.LOJA.escuroOk(e2.id); ok(h2.trevas === 8 && !e2.escuro.usado, 'com trevas 8 ou mais ele não aceita lembrança'); }
  }
  /* a loja fixa: igual a antes, com o contrato da Biblioteca */
  ev('UI.modais = []');
  R.LOJA.abrir('vila');
  ok(!R.LOJA.est && R.LOJA.id === 'vila', 'a loja fixa abre como antes');
  const hv = R.UI.modais[R.UI.modais.length - 1].html();
  ok(hv.includes('data-item="pocao"') && hv.includes('bol_pechinchar'), 'a loja fixa tem data-item e a pechincha');
  R.UI.lojaHeroi = h1.id; h1.moedas = R.BOLSO.vazio(); R.BOLSO.receber(h1, 10000);
  const p = R.BOLSO.precoCompra('pocao', R.G.local, h1);
  R.LOJA.comprar('pocao:1');
  ok(R.BOLSO.valor(h1) === 10000 - p, 'na loja fixa o preço é o do SRD com o fator do lugar');
  R.darItem('maca', 1, h1); const pv2 = R.BOLSO.valor(h1); R.LOJA.vender('maca');
  ok(R.BOLSO.valor(h1) - pv2 === R.BOLSO.precoVenda('maca'), 'e a loja fixa compra a 50%');
  /* a mochila também */
  const hm = R.MOCHILA.html();
  ok(/data-item="[a-z_]+"/.test(hm), 'a mochila tem data-item em cada item');
  ev('UI.modais = []');
});

/* ---------- 6. as cenas ---------- */
tenta('cenas', () => {
  const textos = [];
  const pega = t => { if (typeof t === 'string') textos.push(t); else if (Array.isArray(t)) t.forEach(pega); };
  for (const id of ['mc_m1', 'mc_m2', 'mc_m3', 'mc_m4', 'mc_m5', 'mc_de_novo']) {
    const c = R.C.cenas[id];
    pega(c.t);
    let saida = false;
    for (const [nid, no] of Object.entries(c.nos)) {
      pega(no.txt); (no.extra || []).forEach(e => pega(e.txt));
      ok(Array.isArray(no.op) && no.op.filter(o => !o.se).length >= 2, `${id}.${nid}: pelo menos duas opções sem condição`);
      (no.op || []).forEach(o => { pega(o.t); if (o.fim) saida = true; });
    }
    ok(saida, `${id}: há como recusar e ir embora`);
    ok(c.nos.ini.op.some(o => o.fim || o.ir === 'embora' || o.ir === 'recusa'), `${id}: o primeiro nó já deixa recusar`);
    ok(JSON.stringify(c.retratos || []).includes('mc_fardel'), `${id}: a figura dele vai na cena`);
  }
  const tudo = textos.join('\n');
  for (const p of PROIBIDOS) ok(!tudo.includes(p), `cenas sem termo proibido (${p})`);
  for (const r of SPOILER) ok(!r.test(tudo), `cenas sem spoiler da trama (${r})`);
  ok(!CRIANCA.test(tudo), 'nenhuma criança nas cenas dele');
  ok(!FE.test(tudo), 'nenhum símbolo de fé nas cenas dele');
  const itens = Object.keys(R.C.itensNovos).filter(id => id.startsWith('mc_')).map(id => SRD.itens[id].n + ' ' + SRD.itens[id].desc).join('\n');
  ok(!CRIANCA.test(itens) && !FE.test(itens) && !SPOILER.some(r => r.test(itens)), 'os itens dele também');
  ok(M.LEMBRANCAS.every(l => !CRIANCA.test(l)), 'as lembranças do preço escuro não falam de criança');
  /* passeio pelas cenas com o estado de verdade (o fardo abre e fecha) */
  for (const id of ['mc_m1', 'mc_m2', 'mc_m3', 'mc_m4', 'mc_m5', 'mc_de_novo']) for (let r = 0; r < 4; r++) {
    grupo(1 + (r % 4), 1 + r * 2, 'brumafunda'); estado(['ferido', 'veneno', 'fome', 'bem'][r]);
    M.st().atual = est(); M.marcarFlags({ tipo: r % 2 ? 'acampamento' : 'estrada', cruz: r === 2 }, M.analisar(), M.st().atual, r === 3);
    R.CENA.abrir(id, { origem: 'viagem', ator: R.H.grupo()[0].id });
    let g = 0;
    /* (no fim, um gatilho de outro arquivo pode abrir outra cena: o passeio é só o da cena dele) */
    while (R.G.cena && /^mc_/.test(R.G.cena.id) && g++ < 60) {
      ev('UI.htmlCena()');
      const ops = R.CENA.opcoes().filter(o => !o.desab);
      const o = ops[Math.floor(rnd() * ops.length)];
      R.CENA.escolher(o.i);
      if (o.op.loja) { ok(R.LOJA.est && R.LOJA.est.itens === R.G.mc.atual.itens, `${id}: o fardo abre com o estoque do encontro`); ev('UI.modais = []'); if (rnd() < 0.5) { const f = R.CENA.opcoes().find(x => x.op.fim); if (f) R.CENA.escolher(f.i); } }
      ev('UI.modais = []');
    }
    ok(!R.G.cena || !/^mc_/.test(R.G.cena.id), `${id}: o passeio termina`);
    R.G.cena = null;
  }
});

/* ---------- 7. a economia ---------- */
const ECON = tenta('economia', () => {
  /* renda real por nível, grupo de 4: lutas orçadas (ouro médio do bestiário), contratos do gerador, missões (o
     maior pagamento das cenas de cada missão, pelo nível da missão), e o XP que cada fonte dá */
  const pagaMis = {};
  for (const c of Object.values(R.C.cenas)) {
    const mis = new Set(); let maior = 0;
    const ver = fx => (fx || []).forEach(f => { if (f.missao) mis.add(f.missao); if (f.ouro > 0) maior = Math.max(maior, f.ouro); });
    for (const no of Object.values(c.nos || {})) { ver(no.fx); for (const op of no.op || []) { ver(op.fx); ver(op.okFx); ver(op.falhaFx); } }
    for (const m of mis) pagaMis[m] = Math.max(pagaMis[m] || 0, maior);
  }
  const misNv = {};
  for (const [id, m] of Object.entries(R.C.missoes)) { const nv = Math.max(1, Math.min(10, m.nv || 1)); (misNv[nv] = misNv[nv] || []).push(pagaMis[id] || 0); }
  const XP = SRD.XP.concat([85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000]);
  const PARTE = { luta: 0.55, missao: 0.3, contrato: 0.15 };
  const linhas = [];
  const amostras = RAPIDO ? 80 : 200;
  for (let L = 1; L <= 10; L++) {
    grupo(4, L);
    const regs = regsDoNivel(L);
    let ouro = 0, xp = 0, n = 0, pag = 0, np = 0;
    for (let k = 0; k < amostras; k++) {
      const inim = R.GER.encontroOrcado(regs[k % regs.length]);
      if (!inim || !inim.length) continue;
      n++;
      for (const [id, q] of inim) { const b = R.BEST[id]; ouro += (b.ouro ? R.U.media(b.ouro) : 0) * q; xp += (SRD.xpND[b.nd] || 0) * q / 4; }
      const reg = regs[k % regs.length]; const loc = localDe(reg);
      const c = R.GER.gerarContrato(['cacada', 'cacada', 'cabeca', 'escolta', 'masmorra', 'exumacao'][k % 6], loc, reg, L, [loc]);
      if (c) { pag += c.pag; np++; }
    }
    const mis = (misNv[L] && misNv[L].length >= 3 ? misNv[L] : Object.entries(misNv).filter(([nv]) => Math.abs(nv - L) <= 1).flatMap(([, l]) => l));
    linhas.push({ L, luta: ouro / n, xpLuta: xp / n, contrato: pag / np, missao: mis.reduce((s, x) => s + x, 0) / Math.max(1, mis.length) });
  }
  /* renda de cada nível (o ouro ganho entre chegar ao nível L e chegar ao L+1) */
  const renda = {};
  for (const l of linhas) {
    const dXP = XP[l.L] - XP[l.L - 1];
    const lutas = PARTE.luta * dXP / l.xpLuta, missoes = PARTE.missao * dXP / (100 * l.L), contratos = PARTE.contrato * dXP / (40 * l.L + l.xpLuta);
    renda[l.L] = { lutas, missoes, contratos, ouro: lutas * l.luta + missoes * l.missao + contratos * l.contrato, dias: 3 * (missoes + contratos) };
  }
  /* do 11 ao 20 o jogo não vai (SRD.NIVEL_MAX = 10): a renda cresce na mesma razão dos níveis 8 a 10 */
  const razao = Math.min(1.3, Math.pow(renda[9].ouro / renda[7].ouro, 1 / 2));
  for (let L = 11; L <= 20; L++) renda[L] = { ouro: renda[L - 1].ouro * razao, dias: renda[10] ? renda[10].dias : renda[9].dias, extrapolado: 1 };
  if (!renda[10]) renda[10] = { ouro: renda[9].ouro * razao, dias: renda[9].dias };
  /* riqueza do grupo no meio do nível L: ouro inicial + renda dos níveis anteriores + metade da renda deste */
  const inicial = 4 * 13;
  const riqueza = {};
  let acum = inicial;
  for (let L = 1; L <= 20; L++) { riqueza[L] = acum + renda[L].ouro / 2; acum += renda[L].ouro; }
  const tabela = [];
  for (let L = 1; L <= 20; L++) {
    const S = stats[L];
    const med = l => { const a = l.slice().sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : 0; };
    const cesta = med(S.cesta) / 100, mag = med(S.magicoPreco) / 100, dia = med(S.diamante || []) / 100;
    const encNivel = renda[L].dias / (module.exports.frequencia ? module.exports.frequencia.media : 6.5);
    tabela.push({ L, renda: Math.round(renda[L].ouro), riqueza: Math.round(riqueza[L]), cesta: Math.round(cesta), pctCesta: +(100 * cesta / riqueza[L]).toFixed(1), magico: Math.round(mag), pctMagico: +(100 * mag / riqueza[L]).toFixed(0), pctDiamante: +(100 * dia / riqueza[L]).toFixed(0), magPorEnc: +(S.magico / S.n).toFixed(2), encNivel: +encNivel.toFixed(1), magPorNivel: +(encNivel * M.CFG.MAGICO[M.patamar(L)]).toFixed(2) });
  }
  if (TABELA || !RAPIDO) console.table(tabela);
  /* o que tem de valer */
  for (const t of tabela) {
    /* no nível 1 o grupo vive do ouro inicial (uma poção do SRD na loja da vila, 50 po, já é 40% do que ele tem):
       ali a folga é de 30%; do 2 em diante, 25% */
    const lim = t.L === 1 ? 30 : 25;
    ok(t.pctCesta <= lim, `nível ${t.L}: o gasto típico para sair do apuro (${t.cesta} po) cabe na riqueza do grupo (${t.pctCesta}% de ${t.riqueza} po; limite ${lim}%)`);
    /* e cabe mesmo se o grupo gastar metade do que ganha com estalagem, templo e loja (do nível 3 em diante) */
    if (t.L >= 3) ok(2 * t.pctCesta <= 25, `nível ${t.L}: o gasto típico cabe mesmo com metade da renda gasta (${(2 * t.pctCesta).toFixed(1)}%)`);
    if (t.magico) ok(t.L < 5 ? t.pctMagico <= 150 : t.pctMagico <= 110, `nível ${t.L}: o item mágico (${t.magico} po) custa no máximo ${t.L < 5 ? 'uma vez e meia' : 'o tanto da'} a riqueza do grupo (${t.pctMagico}%)`);
    /* o ritmo: a chance configurada vezes os encontros que um nível dá */
    const esperado = M.CFG.MAGICO[M.patamar(t.L)] * t.encNivel;
    t.magPorNivel = +esperado.toFixed(2);
    ok(esperado <= (t.L <= 4 ? 0.6 : t.L <= 10 ? 1.6 : 2), `nível ${t.L}: o item mágico chega devagar (${esperado.toFixed(2)} oferecido por nível)`);
  }
  /* a amostra de cada patamar fica perto da chance configurada (3,5 desvios da binomial) */
  for (const p of [1, 2, 3, 4]) {
    const P = M.CFG.MAGICO[p], N = porPat[p][1], tol = 3.5 * Math.sqrt(P * (1 - P) / N) + 0.02;
    ok(Math.abs(taxaMag(p) - P) <= tol, `patamar ${p}: item mágico em ${(taxaMag(p) * 100).toFixed(0)}% dos encontros (chance ${P * 100}%, ${N} estoques)`);
  }
  const ricos = tabela.filter(t => t.L >= 8 && t.L <= 10);
  ok(ricos.every(t => t.pctMagico <= 45), 'do nível 8 ao 10, o item mágico dele já é uma compra possível, não um sonho');
  return { linhas, renda, riqueza, tabela };
});
module.exports.economia = ECON;

console.log(`\n${oks} verificações ok, ${falhas} falha(s).`);
process.exit(falhas ? 1 : 0);
