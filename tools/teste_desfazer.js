#!/usr/bin/env node
/* Teste do "↶ desfazer" no jogo solo (ADR 0017). A parte online (só o autor desfaz, pedido como intenção ao
   anfitrião) está na tools/teste_rede.js. Confere: escolha de cena sem dado volta atrás; ação que rolou dado ou
   revelou algo não se desfaz; a janela de 6 s expira; a ação seguinte encerra a anterior; ações locais (abas,
   ficha, Biblioteca) não oferecem desfazer; compra na loja volta com o ouro; Esc cancela a escolha de alvo.
   Uso: node tools/teste_desfazer.js */
'use strict';
const { carregarJogo } = require('./sonda');

let falhas = 0, oks = 0;
const ok = (c, msg) => { if (c) oks++; else { falhas++; console.log('FALHA:', msg); } };
const secao = t => console.log('\n— ' + t);

const J = carregarJogo({ mudo: true });
const ev = J.ev;
const toasts = [];
J.ctx.__toast = (t, k) => toasts.push(String(t));
ev('UI.toast = function (t, k) { __toast(t, k); }');
/* relógio falso do DESFAZER (a janela de 6 s) */
let agora = 1700000000000; const timers = [];
J.ctx.__rel = { agora: () => agora, depois: (f, ms) => { timers.push({ f, quando: agora + ms }); return timers.length; }, cancelar: id => { if (timers[id - 1]) timers[id - 1].f = null; } };
ev('DESFAZER.relogio = __rel');
const avancar = ms => { agora += ms; for (const t of timers) if (t.f && t.quando <= agora) { const f = t.f; t.f = null; f(); } };
/* o Esc: guarda o ouvinte de teclado que o DESFAZER instala */
J.ctx.__teclas = [];
ev("document.addEventListener = (t, f) => { if (t === 'keydown') __teclas.push(f); }");
ev('DESFAZER.instalar()');

/* o despachante do ui.js: DESFAZER.rodar em volta da ação */
const clicar = (a, v) => ev(`DESFAZER.rodar(${JSON.stringify(a)}, () => (ACOES[${JSON.stringify(a)}] || ACOES2[${JSON.stringify(a)}])(${JSON.stringify(v == null ? '' : String(v))}, { dataset: {}, closest: () => null }, { preventDefault() {}, stopPropagation() {} }))`);
const oferta = () => ev('DESFAZER.oferta');

ev("novoJogo([CRI.aleatorio()], { nome: 'Teste do desfazer' }); UI.tela = 'jogo'; UI.aba = 'local'; G.cena = null;");
const cena = "CENA.dinamica('_desf', { t: 'Ponte velha', nos: { ini: { txt: 'A ponte range.', op: [{ t: 'Atravessar', ir: 'meio' }, { t: 'Forçar a corrente', teste: { atr: 'for', cd: 10 }, ok: 'meio', falha: 'meio' }, { t: 'Seguir', ir: 'meio', fx: [{ descobre: " + JSON.stringify(ev('Object.keys(LOCAIS).find(k => !G.descobertos[k] && !LOCAIS[k].ermo)')) + " }] }] }, meio: { txt: 'No meio da ponte.', op: [{ t: 'Voltar', ir: 'ini' }] } } }, {})";

secao('escolha de cena sem dado');
ev(cena);
clicar('opcao', '0');
ok(ev('G.cena.no') === 'meio', 'a escolha roda na hora (sem diálogo de confirmação)');
ok(oferta() && oferta().pode, 'logo depois aparece o "desfazer"');
toasts.length = 0;
clicar('desfazer', oferta().id);
ok(ev('G.cena.no') === 'ini' && toasts.includes('Desfeito.'), 'desfazer volta a cena para antes da escolha');
ok(!oferta(), 'e o botão some');

secao('dado rolado não se desfaz');
const dia0 = ev('G.dia');
clicar('opcao', '1');
ok(ev('G.cena.no') === 'meio', 'o teste de Força rolou e a cena andou');
ok(oferta() && !oferta().pode, 'o botão aparece apagado ("já rolou")');
toasts.length = 0;
ok(ev(`DESFAZER.desfazer('${ev('DESFAZER.topo().id')}', 'eu')`) === 'Os dados já rolaram: não dá para desfazer.' && ev('G.cena.no') === 'meio', 'e o pedido de desfazer é recusado');
ok(ev('G.dia') === dia0, 'nada mais mudou');
avancar(2300);
ok(!oferta(), 'o aviso apagado some sozinho, rápido');

secao('revelar não se desfaz');
ev(cena);
const descob0 = ev('Object.keys(G.descobertos || {}).length');
clicar('opcao', '2');
ok(ev('Object.keys(G.descobertos || {}).length') > descob0, 'a opção revelou um lugar no mapa');
ok(oferta() && !oferta().pode && ev('DESFAZER.topo().motivo') === 'já viu', 'descobrir um lugar não se desfaz ("já viu")');

secao('a janela expira');
ev(cena);
clicar('opcao', '0');
const id1 = oferta().id;
avancar(5000);
ok(oferta() && oferta().id === id1, 'aos 5 s o botão ainda está lá');
avancar(1200);
ok(!oferta(), 'aos 6 s ele some');
ok(ev(`DESFAZER.desfazer('${id1}', 'eu')`) === 'Passou o tempo de desfazer.' && ev('G.cena.no') === 'meio', 'e o desfazer não vale mais');

secao('a ação seguinte encerra a anterior');
clicar('opcao', '0');            // Voltar (meio → ini)
const idA = oferta().id;
clicar('opcao', '0');            // Atravessar (ini → meio)
const idB = oferta().id;
ok(idA !== idB && ev(`DESFAZER.desfazer('${idA}', 'eu')`) === 'Outra ação veio depois.', 'só a última ação se desfaz');
ok(ev(`DESFAZER.desfazer('${idB}', 'eu')`) === null && ev('G.cena.no') === 'ini', 'a última, sim');
for (let i = 0; i < 6; i++) clicar('opcao', '0');
ok(ev('DESFAZER.fila.length') === 3, 'a fila guarda só as 3 últimas fotos');

secao('ações locais não oferecem desfazer');
ev('G.cena = null; DESFAZER.esconder(); DESFAZER.fila = []');
for (const [a, v] of [['aba', 'mapa'], ['aba', 'grupo'], ['ficha', ev('G.herois[0].id')], ['biblioteca', ''], ['fechar_modal', '']]) {
  const fn = ev(`typeof (ACOES['${a}'] || ACOES2['${a}'])`);
  if (fn !== 'function') continue;
  clicar(a, v);
  ok(!oferta() && !ev('DESFAZER.fila.length'), `"${a}" não oferece desfazer`);
}
ok(['cri_nome', 'mesa_enviar', 'rede_painel', 'sv_pontos', 'mestre_abrir', 'bib_item', 'salvar', 'carregar'].every(a => !ev(`DESFAZER.vale('${a}')`)), 'chat, mesa online, saves, Biblioteca e modo do mestre ficam de fora');
ev("UI.modais = []; UI.aba = 'local'");

secao('compra na loja');
const loja = ev('LOCAIS[G.local].loja');
const h = ev('G.herois[0].id');
ev(`BOLSO.dar && BOLSO.dar(H.porId('${h}'), BOLSO.pc(5000))`);
const ouro0 = ev(`BOLSO.valor(H.porId('${h}'))`), rac0 = ev(`qtdItem(H.porId('${h}'), 'racao')`);
clicar('loja', loja);
ok(ev('UI.modais.length') === 1 && !oferta(), 'abrir a loja não é ação a desfazer');
clicar('comprar', 'racao:1');
ok(ev(`qtdItem(H.porId('${h}'), 'racao')`) === rac0 + 1 && ev(`BOLSO.valor(H.porId('${h}'))`) < ouro0, 'a compra sai do bolso');
ok(oferta() && oferta().pode, 'comprar oferece desfazer');
clicar('desfazer', oferta().id);
ok(ev(`qtdItem(H.porId('${h}'), 'racao')`) === rac0 && ev(`BOLSO.valor(H.porId('${h}'))`) === ouro0, 'desfazer devolve o ouro e tira o item');
ok(ev('UI.modais.length') === 1, 'e a loja continua aberta');
ev('UI.modais = []');

secao('combate: Esc cancela a escolha de alvo');
ev("BATALHA.iniciar({ inim: [['inquieto', 2]], semEscala: true, titulo: 'Teste do desfazer' })");
let n = 0;
while (n++ < 20 && ev('!!(G.combate && !G.combate.fim)') && !ev(`H.porId(G.combate.aguardando)`)) { ev("ACOES2.cb_acao ? ACOES2.cb_acao('fim') : ACOES.cb_acao('fim')"); }
if (ev('!!(G.combate && !G.combate.fim)')) {
  clicar('cb_acao', 'atacar');
  ok(!!ev('UI.cbSel'), 'Atacar abre a escolha de alvo');
  ok(!oferta(), 'escolher a ação ainda não é ação a desfazer');
  ev('__teclas.forEach(f => f({ key: "Escape", preventDefault() {} }))');
  ok(!ev('UI.cbSel'), 'Esc cancela a escolha de alvo');
  clicar('cb_acao', 'atacar');
  clicar('cb_alvo', ev('CB.inimAtivos()[0].uid'));
  ok(!oferta(), 'golpe dado (rolou) não mostra desfazer no combate (nem apagado, para não virar ruído)');
} else ok(false, 'o combate de teste não chegou à vez de um herói');
ev('BATALHA.sair()');

console.log(`\n${falhas ? 'FALHOU' : 'OK'} — ${oks} conferências, ${falhas} falha(s).`);
process.exit(falhas ? 1 : 0);
