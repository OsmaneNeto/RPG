#!/usr/bin/env node
/* Testes do motor de ambientes (docs/MUNDO.md).
   Parte 1, núcleo com um mundo falso de três lugares: ids e pai, resolver, merge, substitui, cache e LRU,
   queda graciosa, filhos, vizinhos verticais, navegação, validação, portas recusadas e estado.
   Parte 2, mundo real (o jogo inteiro carregado): todo LOCAIS resolve, todo lugar tem céu e subsolo,
   cidades e vilas têm história, nenhum ambiente com menos de 2 opções, save antigo carrega, ermos sob
   demanda e tempo médio de resolver abaixo de 2 ms.
   Uso: node tools/teste_ambientes.js [--so-nucleo] */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
let falhas = 0, oks = 0;
const ok = (c, msg) => { if (c) oks++; else { falhas++; console.log('FALHA:', msg); } };
const igual = (a, b, msg) => ok(JSON.stringify(a) === JSON.stringify(b), `${msg} (esperado ${JSON.stringify(b)}, veio ${JSON.stringify(a)})`);
const lanca = (fn, msg) => { let l = false; try { fn(); } catch (e) { l = !!e && e.name === 'TypeError'; } ok(l, msg); };
const secao = t => console.log(`\n== ${t}`);

/* ======================================================================
   Parte 1: núcleo isolado, mundo falso
   ====================================================================== */
function nucleoNovo() {
  const ctx = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js', 'mundo_nucleo.js'), 'utf8'), ctx, { filename: 'js/mundo_nucleo.js' });
  return vm.runInContext('AMB', ctx);
}
function mundoFalso() {
  const L = {
    vila_a: { n: 'Vila A', reg: 'r1', x: 0.1, y: 0.1, tipo: 'vila', serv: ['taverna'] },
    cidade_b: { n: 'Cidade B', reg: 'r1', x: 0.2, y: 0.2, tipo: 'cidade', capital: 'k1' },
    ermo_c: { n: 'Ermo C', reg: 'r2', x: 0.8, y: 0.8, tipo: 'aldeia', ermo: 1 }
  };
  const R = { r1: { n: 'Região Um', nv: [1, 3], desc: 'r1', clima: ['frio'] }, r2: { n: 'Região Dois', nv: [2, 4], desc: 'r2', clima: ['seco'] } };
  const CM = { c1: { n: 'Comarca Um', reg: 'r1', centro: [0.15, 0.15], resumo: 'c1' } };
  const K = { k1: { n: 'Reino Um', titulo: 'o Primeiro', regioes: ['r1'], capital: 'cidade_b' } };
  return {
    lugar: id => L[id] || null, lugares: () => Object.keys(L),
    regiao: id => R[id] || null, regioes: () => Object.keys(R),
    comarca: id => CM[id] || null, comarcas: () => Object.keys(CM),
    comarcaDe: (x, y, reg) => (reg === 'r1' ? 'c1' : null),
    reinoDeRegiao: reg => (reg === 'r1' ? 'k1' : null),
    reino: id => K[id] || null, reinos: () => Object.keys(K),
    cultura: () => null,
    _L: L
  };
}
const ESTRATOS_FALSOS = {
  ceu: { n: 'Céu', ordem: 3, verbo: 'Olhar o céu', cabe: () => true, gerar: () => ({}) },
  alto: { n: 'Alto', ordem: 2, verbo: 'Subir', cabe: L => L.tipo === 'cidade', gerar: () => ({}) },
  superficie: { n: 'Superfície', ordem: 0, verbo: 'Voltar', cabe: () => false, gerar: () => ({}) },
  interior: { n: 'Interior', ordem: 0, eixo: 'h', verbo: 'Entrar', cabe: L => (L.serv || []).includes('taverna'), gerar: () => ({}) },
  subsolo: { n: 'Subsolo', ordem: -1, verbo: 'Descer', cabe: () => true, gerar: () => ({}) },
  abismo: { n: 'Abismo', ordem: -2, dentro: 'subsolo', verbo: 'Descer mais', cabe: L => L.tipo === 'cidade', gerar: () => ({}) }
};
const GERADA_FALSA = {
  nome: 'gerada', prioridade: 10,
  de: id => ({ n: 'G:' + id, chamada: 'Ir a ' + id, txt: { desc: 'gerado ' + id, clima: ['vento'] }, pontos: [{ id: 'g1', t: 'gerado 1', txt: 'um' }, { id: 'g2', t: 'gerado 2', txt: 'dois' }], musica: 'explorar', fundo: { tipo: 'vila', estrato: 'superficie' } }),
  filhos: id => (id === 'lug:cidade_b' ? ['lug:cidade_b/b:porto', 'lug:cidade_b/b:templos'] : null)
};
function montarFalso() {
  const A = nucleoNovo();
  const D = mundoFalso();
  const st = { aqui: 'lug:vila_a', visitados: {}, abertos: {} };
  let dia = 5;
  A.configurar({ dados: D, estado: { obter: () => st, dia: () => dia }, semente: () => 42 });
  for (const [n, d] of Object.entries(ESTRATOS_FALSOS)) A.estrato(n, d);
  A.fonte(GERADA_FALSA);
  return { A, D, st, setDia: v => { dia = v; } };
}

secao('núcleo: ids e árvore');
{
  const { A } = montarFalso();
  for (const id of ['mundo', 'reino:k1', 'reg:r1', 'com:c1', 'lug:vila_a', 'lug:vila_a/ceu', 'lug:cidade_b/b:porto', 'lug:cidade_b/b:porto/alto', 'lug:cidade_b/subsolo/abismo', 'lug:_e_12/ceu'])
    ok(A.ids.valido(id), `id válido: ${id}`);
  for (const id of ['', 'Mundo', 'lug:', 'lug:Vila', 'lug:a//b', 'lug:a/b:x/b:y', 'reg:r1/ceu', 'xyz:a', 'lug:a/ceu/b:x', 42, null])
    ok(!A.ids.valido(id), `id inválido recusado: ${JSON.stringify(id)}`);
  igual(A.pai('lug:vila_a/subsolo'), 'lug:vila_a', 'pai do subsolo é o lugar');
  igual(A.pai('lug:vila_a'), 'com:c1', 'pai do lugar é a comarca');
  igual(A.pai('com:c1'), 'reg:r1', 'pai da comarca é a região');
  igual(A.pai('reg:r1'), 'reino:k1', 'pai da região é o reino');
  igual(A.pai('reino:k1'), 'mundo', 'pai do reino é o mundo');
  igual(A.pai('mundo'), null, 'o mundo não tem pai');
  igual(A.pai('lug:ermo_c'), 'reg:r2', 'lugar sem comarca: pai é a região');
  igual(A.pai('reg:r2'), 'reino:sem_reino', 'região sem reino: pai é "terras sem reino"');
  igual(A.pai('lug:cidade_b/subsolo/abismo'), 'lug:cidade_b/subsolo', 'abismo aninhado no subsolo');
  igual(A.caminho('lug:cidade_b/b:porto/alto'), ['mundo', 'reino:k1', 'reg:r1', 'com:c1', 'lug:cidade_b', 'lug:cidade_b/b:porto', 'lug:cidade_b/b:porto/alto'], 'caminho até a raiz');
  igual(A.reinoDe('lug:vila_a/ceu'), 'reino:k1', 'reino de um estrato');
  igual(A.reinoDe('lug:ermo_c'), 'reino:sem_reino', 'reino do ermo sem reino');
  igual(A.lugarDe('lug:cidade_b/b:porto/alto'), 'cidade_b', 'lugarDe');
}

secao('núcleo: filhos, existência e vizinhos verticais');
{
  const { A } = montarFalso();
  igual(A.filhos('mundo'), ['reino:k1', 'reino:sem_reino'], 'filhos do mundo: reinos e terras sem reino');
  igual(A.filhos('reino:k1'), ['reg:r1'], 'filhos do reino');
  igual(A.filhos('reino:sem_reino'), ['reg:r2'], 'filhos das terras sem reino');
  igual(A.filhos('reg:r1'), ['com:c1'], 'filhos da região');
  igual(A.filhos('reg:r2'), ['lug:ermo_c'], 'lugar sem comarca fica sob a região');
  igual(A.filhos('com:c1').sort(), ['lug:cidade_b', 'lug:vila_a'], 'filhos da comarca');
  const fb = A.filhos('lug:cidade_b');
  ok(['lug:cidade_b/ceu', 'lug:cidade_b/alto', 'lug:cidade_b/subsolo', 'lug:cidade_b/b:porto', 'lug:cidade_b/b:templos'].every(x => fb.includes(x)), 'cidade: céu, alto, subsolo e bairros: ' + fb.join(', '));
  ok(!fb.includes('lug:cidade_b/abismo'), 'abismo não nasce direto na superfície');
  ok(!fb.includes('lug:cidade_b/superficie'), 'superfície não é filho (é o próprio lugar)');
  igual(A.filhos('lug:cidade_b/subsolo'), ['lug:cidade_b/subsolo/abismo'], 'abismo dentro do subsolo da cidade');
  igual(A.filhos('lug:vila_a/subsolo'), [], 'vila não tem abismo (cabe = não)');
  ok(!A.filhos('lug:vila_a').includes('lug:vila_a/alto'), 'vila sem alto');
  ok(A.filhos('lug:vila_a').includes('lug:vila_a/interior'), 'vila com taverna tem interior');
  ok(A.existe('lug:cidade_b/b:porto/alto'), 'o bairro tem a sua coluna (alto)');
  ok(!A.existe('lug:vila_a/alto'), 'vila/alto não existe');
  ok(!A.existe('lug:xx'), 'lugar inexistente');
  ok(!A.existe('lug:vila_a/b:porto'), 'bairro de lugar sem bairros não existe');
  const v = A.vizinhos('lug:cidade_b');
  igual([v.acima, v.abaixo], ['lug:cidade_b/alto', 'lug:cidade_b/subsolo'], 'vizinhos da superfície da cidade');
  igual(v.eixo, ['lug:cidade_b/ceu', 'lug:cidade_b/alto', 'lug:cidade_b', 'lug:cidade_b/subsolo', 'lug:cidade_b/subsolo/abismo'], 'eixo vertical inteiro, pela ordem');
  igual([A.vizinhos('lug:cidade_b/alto').acima, A.vizinhos('lug:cidade_b/alto').abaixo], ['lug:cidade_b/ceu', 'lug:cidade_b'], 'vizinhos do alto');
  igual(A.vizinhos('lug:cidade_b/subsolo/abismo').acima, 'lug:cidade_b/subsolo', 'acima do abismo é o subsolo');
  igual([A.vizinhos('lug:vila_a').acima, A.vizinhos('lug:vila_a').abaixo], ['lug:vila_a/ceu', 'lug:vila_a/subsolo'], 'vila sem alto: acima é o céu');
  igual([A.vizinhos('lug:vila_a/interior').acima, A.vizinhos('lug:vila_a/interior').abaixo], [null, null], 'interior fica fora do eixo vertical');
  const nav = A.navegacao('lug:cidade_b');
  const por = id => nav.find(x => x.id === id) || {};
  igual(por('lug:cidade_b/alto').sentido, 'subir', 'navegação: subir ao alto');
  igual(por('lug:cidade_b/ceu').verbo, 'Olhar o céu', 'navegação: olhar o céu direto da superfície');
  igual(por('lug:cidade_b/subsolo').verbo, 'Descer', 'navegação: descer');
  igual(por('lug:cidade_b/b:porto').sentido, 'andar', 'navegação: andar até o bairro');
  igual(por('lug:cidade_b/alto').chamada, 'Ir a lug:cidade_b/alto', 'navegação usa a chamada do ambiente de destino');
  const navCeu = A.navegacao('lug:cidade_b/ceu');
  igual(navCeu.find(x => x.id === 'lug:cidade_b/alto').verbo, 'Descer para', 'do céu, descer para o alto (contra o sentido natural, sem chamada)');
  ok(navCeu.some(x => x.id === 'lug:cidade_b'), 'do céu dá para voltar ao lugar');
  const navB = A.navegacao('lug:cidade_b/b:porto');
  ok(navB.some(x => x.id === 'lug:cidade_b' && x.rel === 'pai'), 'do bairro, voltar ao centro');
  ok(navB.some(x => x.id === 'lug:cidade_b/b:templos' && x.rel === 'lado'), 'do bairro, andar ao bairro vizinho');
  ok(A.navegacao('lug:vila_a/interior').some(x => x.id === 'lug:vila_a' && x.sentido === 'sair'), 'do interior, sair');
}

secao('núcleo: resolver, merge, substitui, cache e queda graciosa');
{
  const { A } = montarFalso();
  const g = A.resolver('lug:vila_a/subsolo');
  igual(g.n, 'G:lug:vila_a/subsolo', 'só gerado: nome gerado');
  igual(g.fontes, ['gerada'], 'só a fonte gerada');
  ok(A.registrar('lug:vila_a/subsolo', { n: 'As Grades de Baixo', estrato: 'subsolo', variante: 'catacumba', txt: { desc: 'Escrito à mão.' }, pontos: [{ id: 'p1', t: 'Abrir o ossuário', txt: 'Pó e dentes.' }, { id: 'g2', t: 'troca o gerado 2', txt: 'novo' }], luz: 'trevas', perigo: 2 }), 'registrar válido');
  const a = A.resolver('lug:vila_a/subsolo');
  igual(a.n, 'As Grades de Baixo', 'o autoral vence o gerado (n)');
  igual(a.txt.desc, 'Escrito à mão.', 'o autoral vence (txt.desc)');
  igual(a.txt.clima, ['vento'], 'txt junta um nível: o clima gerado fica');
  igual(a.pontos.map(p => p.id), ['p1', 'g2', 'g1'], 'pontos concatenados, o autoral na frente, o de mesmo id trocado');
  igual(a.pontos.find(p => p.id === 'g2').t, 'troca o gerado 2', 'ponto de mesmo id: vale o autoral');
  igual(a.fontes, ['gerada', 'autoral'], 'fontes da menor para a maior prioridade');
  ok(a.autoral === true && a.luz === 'trevas' && a.perigo === 2, 'campos autorais simples');
  ok(A.registrar('lug:vila_a/ceu', { n: 'Céu escrito', substitui: ['pontos'], pontos: [{ id: 's1', t: 'Ler as estrelas', txt: 'x' }, { id: 's2', t: 'Contar os corvos', txt: 'y' }] }), 'registrar com substitui');
  igual(A.resolver('lug:vila_a/ceu').pontos.map(p => p.id), ['s1', 's2'], 'substitui descarta os pontos gerados');
  ok(A.resolver('lug:vila_a/ceu') === A.resolver('lug:vila_a/ceu'), 'cache: o mesmo objeto na segunda chamada');
  const v0 = A.versao, antes = A.resolver('lug:vila_a/ceu');
  A.registrar('lug:vila_a/interior', { n: 'A Taverna' });
  ok(A.versao > v0 && A.resolver('lug:vila_a/ceu') !== antes, 'registrar muda a versão e invalida o cache');
  /* queda graciosa */
  const q1 = A.resolver('lug:vila_a/xyz');
  igual([q1.id, q1.queda], ['lug:vila_a', 'lug:vila_a/xyz'], 'estrato desconhecido cai no lugar');
  igual(A.resolver('lug:sumiu/ceu').id, 'mundo', 'lugar apagado cai no mundo');
  igual(A.resolver('qualquer coisa!').id, 'mundo', 'id quebrado cai no mundo');
  igual(A.resolver('lug:cidade_b/subsolo/abismo/zz').id, 'lug:cidade_b/subsolo/abismo', 'cai no ancestral mais próximo');
  igual(A.resolver('lug:vila_a/subsolo/abismo').id, 'lug:vila_a/subsolo', 'abismo que não cabe cai no subsolo');
  ok(A.resolver(undefined).id === 'mundo', 'undefined não derruba');
  /* autoral acrescenta filho que a estratégia não daria */
  ok(A.registrar('lug:vila_a/subsolo/abismo', { n: 'O Poço Sem Fundo', txt: { desc: 'Escrito.' } }), 'autoral cria abismo numa vila');
  ok(A.existe('lug:vila_a/subsolo/abismo') && A.filhos('lug:vila_a/subsolo').includes('lug:vila_a/subsolo/abismo'), 'o filho autoral aparece');
  /* LRU */
  for (let i = 0; i < 900; i++) A.resolver('lug:cidade_b/b:porto');
  ok(A.estatisticas().cache <= 400, 'cache LRU com limite');
}

secao('núcleo: validação e portas');
{
  const { A } = montarFalso();
  const n0 = A.erros.length;
  ok(!A.registrar('lug:Vila', { n: 'x' }), 'recusa id fora do formato');
  ok(!A.registrar('lug:vila_a/ceu', { nome: 'x' }), 'recusa campo desconhecido');
  ok(!A.registrar('lug:vila_a/ceu', { txt: { desc: '' } }), 'recusa texto vazio');
  ok(!A.registrar('lug:vila_a/ceu', { pontos: [{ txt: 'sem t' }] }), 'recusa ponto sem t');
  ok(!A.registrar('lug:vila_a/ceu', { pontos: [{ t: 'Tentar', teste: { per: 'atletismo', cd: 13 } }] }), 'recusa teste sem ok e falha');
  ok(!A.registrar('lug:vila_a/ceu', { pontos: [{ t: 'Dois destinos', ir: 'lug:vila_a', cena: 'x' }] }), 'recusa ponto com dois destinos');
  ok(!A.registrar('lug:vila_a/ceu', { perigo: 7 }), 'recusa perigo fora de 0..3');
  ok(!A.registrar('lug:vila_a/ceu', { luz: 'breu' }), 'recusa luz desconhecida');
  ok(!A.registrar('lug:vila_a/ceu', { acesso: { teste: { per: 'atletismo', cd: 12 } } }), 'recusa acesso sem texto de fechado');
  ok(!A.registrar('lug:vila_a/ceu', { estrato: 'subsolo', n: 'x' }), 'recusa estrato que não bate com o id');
  ok(!A.registrar('lug:vila_a/mar', { n: 'x' }), 'recusa estrato que não existe');
  ok(!A.registrar('lug:vila_a/ceu', { historia: { fundacao: 'a', ferida: 'b', agora: 'c' } }), 'recusa história incompleta');
  ok(A.erros.length > n0, 'os erros ficam em AMB.erros');
  ok(A.registrarMuitos({ 'lug:vila_a': { historia: { fundacao: 'f', ferida: 'fe', agora: 'ag', segredo: 'se', quem: [{ n: 'Ana', papel: 'coveira', quer: 'paz', teme: 'a névoa' }] } }, 'lug:cidade_b/b:mercado': { n: 'O Mercado' } }) === 2, 'registrarMuitos com objeto');
  ok(A.registrarMuitos([['lug:sumiu/ceu', { n: 'Céu de lugar apagado' }]]) === 1, 'registrarMuitos com lista (estrutura ok)');
  A.regra('teste', (id, def) => (def.n === 'Proibido' ? ['nome proibido'] : []));
  A.registrar('lug:cidade_b/alto', { n: 'Proibido' });
  const r = A.validar();
  ok(r.erros.some(e => e.includes('lug:sumiu/ceu') && e.includes('não existe')), 'validar: lugar inexistente');
  ok(r.erros.some(e => e.includes('[teste] nome proibido')), 'validar: regra registrada roda');
  ok(r.erros.some(e => e.startsWith('registro:')), 'validar: inclui os erros de registro');
  lanca(() => A.configurar({ dados: { lugar() {} } }), 'configurar recusa porta de dados incompleta');
  lanca(() => A.configurar({ estado: { obter() {} } }), 'configurar recusa porta de estado incompleta');
  lanca(() => A.fonte({ nome: 'x', prioridade: 1 }), 'fonte sem de é recusada');
  lanca(() => A.estrato('sonho', { n: 'Sonho', ordem: 5, verbo: 'Sonhar', cabe: () => true }), 'estrato sem gerar é recusado');
  ok(A.resolver('lug:vila_a').id === 'lug:vila_a', 'depois de recusar, a porta antiga continua');
  /* ordem repetida no eixo */
  A.estrato('torre2', { n: 'Torre', ordem: 2, verbo: 'Subir', cabe: () => false, gerar: () => ({}) });
  ok(A.validar().erros.some(e => e.includes('ordem 2 repetida')), 'validar: ordem vertical repetida');
  /* estrato novo entra sem mexer no núcleo (OCP) */
  const B = montarFalso().A;
  B.estrato('sonho', { n: 'Sonho', ordem: 5, verbo: 'Sonhar', cabe: L => L.tipo === 'vila', gerar: () => ({}) });
  ok(B.filhos('lug:vila_a').includes('lug:vila_a/sonho') && B.vizinhos('lug:vila_a/ceu').acima === 'lug:vila_a/sonho', 'estrato novo no eixo, sem tocar o resolvedor');
  /* fonte que lança não derruba */
  B.fonte({ nome: 'quebrada', prioridade: 50, de: () => { throw new Error('boom'); } });
  ok(B.resolver('lug:vila_a/ceu').n === 'G:lug:vila_a/ceu', 'fonte que lança é ignorada');
  ok(B.erros.some(e => e.includes('boom')), 'e o erro fica registrado');
}

secao('núcleo: estado, eventos, contexto e cobertura');
{
  const { A, st, setDia } = montarFalso();
  const evs = [];
  A.ouvir('entrou', e => evs.push('entrou:' + e.para));
  A.ouvir('reino', e => evs.push(`reino:${e.reinoDe}>${e.reinoPara}`));
  igual(A.aqui(), 'lug:vila_a', 'aqui lê a porta de estado');
  A.mover('lug:vila_a/subsolo');
  igual(st.aqui, 'lug:vila_a/subsolo', 'mover muda aqui');
  igual(st.visitados['lug:vila_a/subsolo'], 5, 'visitado marca o dia');
  setDia(9);
  A.mover('lug:vila_a/subsolo');
  igual(st.visitados['lug:vila_a/subsolo'], 5, 'a primeira visita fica');
  A.mover('lug:ermo_c');
  igual(evs, ['entrou:lug:vila_a/subsolo', 'entrou:lug:vila_a/subsolo', 'entrou:lug:ermo_c', 'reino:reino:k1>reino:sem_reino'], 'eventos de entrada e de troca de reino');
  A.mover('lug:sumiu/ceu');
  igual(st.aqui, 'mundo', 'mover para id desconhecido cai no ancestral que existe');
  ok(A.visitado('lug:ermo_c') && !A.visitado('lug:cidade_b'), 'visitado()');
  st.aqui = 'lug:vila_a';
  igual(A.contexto(), 'explorar', 'contexto musical do ambiente atual');
  const c = A.cobertura();
  ok(c.total > 10 && c.porEstrato.ceu.total >= 3 && c.porReino.k1 && c.porReino.sem_reino, 'cobertura por estrato e por reino');
  const vazio = nucleoNovo();
  igual(vazio.resolver('lug:qualquer').id, 'mundo', 'núcleo sem portas ligadas não quebra');
}

/* ======================================================================
   Parte 2: mundo real
   ====================================================================== */
if (!process.argv.includes('--so-nucleo') && fs.existsSync(path.join(RAIZ, 'js', 'mundo_fontes.js'))) {
  parteMundo();
}

function parteMundo() {
  const { carregarJogo } = require('./sonda');
  const J = carregarJogo({ mudo: true });
  const ev = s => J.ev(s);
  secao('mundo real: carga e composição');
  ok(!J.avisos.length, 'o jogo carrega sem aviso: ' + J.avisos.join(' | '));
  ok(ev('AMB_RAIZ.problemas.length') === 0, 'a raiz ligou tudo: ' + ev('JSON.stringify(AMB_RAIZ.problemas)'));
  const est = ev('AMB.estatisticas()');
  igual(est.estratos.slice().sort(), ['abismo', 'alto', 'ceu', 'interior', 'subsolo', 'superficie'], 'os seis estratos padrão');
  igual(est.fontes, ['gerada', 'autoral'], 'fontes gerada (10) e autoral (100)');
  ev('novoJogo([CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()], { nome: "Teste dos ambientes" })');
  ok(ev('!!G.amb && G.amb.aqui === "lug:" + G.local'), 'novo jogo cria G.amb na superfície do lugar inicial');
  const nErmos = ev('Object.keys(LOCAIS).filter(i => LOCAIS[i].ermo).length');
  ok(nErmos > 500, `os ermos nasceram (${nErmos})`);
  ok(ev('AMB.estatisticas().cache') < 60, 'ermos sob demanda: nada pré-gerado depois do novo jogo (cache ' + ev('AMB.estatisticas().cache') + ')');

  secao('mundo real: todo lugar resolve, com céu e subsolo');
  const r = ev(`(() => {
    const ids = Object.keys(LOCAIS); const ruins = [], semCeu = [], semSub = [], semHist = [], poucos = [], vazios = [];
    for (const id of ids) {
      const a = AMB.resolver('lug:' + id);
      if (a.queda || a.id !== 'lug:' + id) ruins.push(id);
      if (!AMB.existe('lug:' + id + '/ceu')) semCeu.push(id);
      if (!AMB.existe('lug:' + id + '/subsolo')) semSub.push(id);
      const L = LOCAIS[id], t = L.capital ? 'capital' : L.tipo;
      if (['cidade', 'vila', 'capital'].includes(t) && !(a.historia && a.historia.fundacao && a.historia.quem && a.historia.quem.length)) semHist.push(id);
    }
    let n = 0;
    AMB.percorrer(x => { n++; const a = AMB.resolver(x); if (a.pontos.length < 2) poucos.push(x); if (!a.txt.desc) vazios.push(x); });
    return { n: ids.length, ruins, semCeu, semSub, semHist, poucos: poucos.slice(0, 8), nPoucos: poucos.length, vazios: vazios.slice(0, 8), total: n };
  })()`);
  ok(!r.ruins.length, `todo LOCAIS resolve (${r.n} lugares): ${r.ruins.slice(0, 5)}`);
  ok(!r.semCeu.length, `todo lugar tem céu: ${r.semCeu.slice(0, 5)}`);
  ok(!r.semSub.length, `todo lugar tem subsolo: ${r.semSub.slice(0, 5)}`);
  ok(!r.semHist.length, `cidades, vilas e capitais têm história: ${r.semHist.slice(0, 5)}`);
  ok(!r.nPoucos, `nenhum ambiente com menos de 2 opções (${r.total} percorridos): ${r.poucos.join(', ')}`);
  ok(!r.vazios.length, `nenhum ambiente sem texto: ${r.vazios.join(', ')}`);
  /* o motor não pode ter erro; o conteúdo autoral em escrita é do tools/validar_ambientes.js (aqui vira aviso) */
  const val = ev('AMB.validar()');
  const autoraisIds = new Set(ev('AMB.autorais()'));
  const doAutoral = e => { const x = String(e).replace(/^registro: /, ''); const i = x.indexOf(': '); return i > 0 && (autoraisIds.has(x.slice(0, i)) || ev(`AMB.ids.valido(${JSON.stringify(x.slice(0, i))})`)); };
  const doMotor = val.erros.filter(e => !doAutoral(e));
  ok(!doMotor.length, 'AMB.validar() sem erro do motor: ' + doMotor.slice(0, 3).join(' | '));
  const nAut = val.erros.length - doMotor.length;
  if (nAut) console.log(`  aviso: ${nAut} erro(s) no conteúdo autoral em escrita (node tools/validar_ambientes.js --so-autoral)`);

  secao('mundo real: os cenários (o +1 do 4+1)');
  /* 1. Ferrumgard: a chegada ao reino, o bairro dos templos, a torre e o céu de ferro */
  ev('G.local = "vau_lapides"; AMB_ADAPT.SAVE.sincronizar(); G.local = "ferrumgard"; G.descobertos.ferrumgard = 1; UI.tela = "jogo"; UI.aba = "local"; UI.modais = []');
  const htmlF = ev('UI.htmlLocal()');
  const chamadas = ev('AMB.navegacao("lug:ferrumgard").filter(n => !["pai"].includes(n.rel)).map(n => n.chamada || n.verbo)');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  ok(htmlF.includes('Para onde') && chamadas.length >= 4 && chamadas.every(c => htmlF.includes(esc(c))), 'Ferrumgard: o painel "Para onde" com os verbos: ' + chamadas.slice(0, 4).join(' | '));
  ok(ev('AMB.navegacao("lug:ferrumgard").some(n => n.estrato === "alto" && n.sentido === "subir") && AMB.navegacao("lug:ferrumgard").some(n => n.estrato === "ceu") && AMB.navegacao("lug:ferrumgard").some(n => n.tipo === "bairro")'), 'Ferrumgard: subir, olhar o céu e andar até os bairros');
  ok(ev('G.amb.chegada') === 'reino:ferro', 'Ferrumgard: a chegada ao Império de Ferro fica pendente');
  ev('for (const f of UI.posRender) { try { f(); } catch (e) {} }');
  const cheg = ev('(UI.modais.find(m => /Império de Ferro/.test(String(m.html))) || {}).html || ""');
  ok(cheg && ev('G.amb.chegada') === null, 'a chegada ao reino aparece uma vez (modal)');
  ok(/Aurex/.test(cheg) && /leis/.test(cheg) && /Aqui se diz/.test(cheg), 'a chegada mostra deuses, leis e saudação');
  ev('UI.modais = []; for (const f of UI.posRender) { try { f(); } catch (e) {} }');
  ok(!ev('UI.modais.length'), 'a chegada não repete na mesma visita');
  ev('AMB_ADAPT.PORTA.entrar("lug:ferrumgard/b:templos")');
  ok(ev('G.amb.aqui') === 'lug:ferrumgard/b:templos' && ev('UI.htmlLocal()').includes(esc(ev('AMB.resolver("lug:ferrumgard/b:templos").n'))), 'andar até o bairro dos templos: ' + ev('AMB.resolver("lug:ferrumgard/b:templos").n'));
  ev('AMB_ADAPT.PORTA.entrar("lug:ferrumgard/alto")');
  ev('AMB_ADAPT.PORTA.entrar("lug:ferrumgard/ceu")');
  const ceu = ev('UI.htmlLocal()');
  ok(ev('G.amb.aqui') === 'lug:ferrumgard/ceu' && /[Aa]bóbada/.test(ceu) && /rebitad/.test(ceu), 'olhar o céu: a abóbada de ferro rebitada de estrelas');
  ok(ev('AMB.contexto()') === 'ceu', 'o contexto musical do céu é "ceu"');
  ok(ev('G.amb.visitados["lug:ferrumgard/alto"] !== undefined'), 'a torre ficou como visitada');
  /* 2. Brumafunda: descer às catacumbas, achar a entrada selada e chegar à cidade secreta */
  ev('G.local = "cemiterio_velho"; G.cena = null; AMB_ADAPT.SAVE.sincronizar()');
  ev('G.amb.abertos = {}; H.grupo().forEach(h => { h.raca = "anao"; })');
  ev('AMB_ADAPT.PORTA.entrar("lug:cemiterio_velho/subsolo")');
  ok(ev('G.amb.aqui') === 'lug:cemiterio_velho/subsolo' || ev('!!G.cena'), 'descer às catacumbas');
  ev('G.cena = null; G.combate = null; AMB.mover("lug:cemiterio_velho/subsolo")');
  const sub = ev('UI.htmlLocal()');
  ok(sub.includes('data-a="amb_ponto"') && /Catacumbas da Capela Afundada/.test(sub), 'o subsolo oferece a masmorra que já existe (ação masmorra)');
  ev('AMB_ADAPT.PORTA.entrar("lug:cemiterio_velho/subsolo/abismo")');
  ok(ev('!!G.cena && G.amb.aqui === "lug:cemiterio_velho/subsolo"'), 'a entrada do Mundo de Baixo pede o teste (acesso)');
  ok(ev('(() => { const ac = AMB.resolver("lug:cemiterio_velho/subsolo/abismo").acesso; const ini = CENA.def().nos.ini; return ac.teste ? ini.op.some(o => o.teste && JSON.stringify(o.teste) === JSON.stringify(ac.teste)) : ini.txt[0] === ac.fechado && ini.op.length >= 2; })()'), 'a entrada segue o acesso do ambiente (teste, ou o texto de fechado com duas saídas)');
  ev('G.cena = null; AMB_ADAPT.PORTA.entrarJa("lug:cemiterio_velho/subsolo/abismo", { abrir: 1, semEncontro: true })');
  const cova = ev('UI.htmlLocal()');
  ok(ev('G.amb.aqui') === 'lug:cemiterio_velho/subsolo/abismo' && /Cova dos Mil Pregos/.test(cova), 'chegar à cidade secreta (a Cova dos Mil Pregos)');
  ok(ev('!!REINOS_BAIXO.sociedades[AMB.resolver(G.amb.aqui).sociedade]') && ev('AMB.resolver(G.amb.aqui).pontos.length') >= 2, 'a cidade secreta tem sociedade e o que fazer: ' + ev('AMB.resolver(G.amb.aqui).sociedade'));
  ok(ev('G.amb.abertos["lug:cemiterio_velho/subsolo/abismo"]') === 1, 'a passagem fica aberta depois');
  ok(ev('AMB.contexto()') === 'abismo', 'o contexto musical do abismo é "abismo"');
  /* 3. um ponto qualquer do ermo tem céu e subsolo, sem ninguém ter escrito nada */
  const e = ev('Object.keys(LOCAIS).find(i => LOCAIS[i].ermo && LOCAIS[i].tipo === "poco")');
  ok(ev(`AMB.existe("lug:${e}/ceu") && AMB.existe("lug:${e}/subsolo") && AMB.resolver("lug:${e}/subsolo").pontos.length >= 2`), `o ermo ${e} tem céu e subsolo gerados`);
  ok(!ev('JSON.stringify(G)').includes(ev(`AMB.resolver("lug:${e}/subsolo").txt.desc`).slice(0, 40)), 'o gerado nunca vai para o save');
  /* 4. save antigo, sem G.amb */
  const s0 = ev('(() => { const s = JSON.parse(JSON.stringify(G)); delete s.amb; s.local = "lazareto"; return JSON.stringify(s); })()');
  ok(ev(`Salvar.abrir(JSON.parse(${JSON.stringify(s0)}))`), 'save antigo abre');
  ok(ev('G.amb && G.amb.aqui') === 'lug:lazareto', 'save antigo: o grupo está na superfície do lugar em que estava');
  ok(ev('G.amb.reino') === 'reino:ferro' && !ev('G.amb.chegada'), 'save antigo não dispara chegada ao reino ao abrir');
  const s1 = ev('(() => { const s = JSON.parse(JSON.stringify(G)); s.amb.aqui = "lug:lazareto/coisa_apagada/zz"; return JSON.stringify(s); })()');
  ev(`Salvar.abrir(JSON.parse(${JSON.stringify(s1)}))`);
  ok(ev('UI.htmlLocal()').includes(ev('LOCAIS.lazareto.n')), 'save com ambiente que sumiu cai no lugar');

  secao('mundo real: pontos, atlas e desempenho');
  ev('G.local = "vau_lapides"; AMB_ADAPT.SAVE.sincronizar(); AMB.mover("lug:vau_lapides/interior")');
  const tav = ev('UI.htmlLocal()');
  ok(/O Caixão Sorridente/.test(tav) && tav.includes('Ouvir os rumores'), 'o interior da vila é a taverna dela, com os serviços');
  const nPt = ev('AMB.resolver("lug:vau_lapides/interior").pontos.findIndex(p => p.txt && !p.fx)');
  ev(`AMB_ADAPT.PONTOS.executar("lug:vau_lapides/interior#${nPt}")`);
  ok(ev('UI.htmlLocal()').includes('amb-relato'), 'um ponto de olhar mostra o texto na própria tela');
  const nTe = ev('AMB.resolver("lug:vau_lapides/interior").pontos.findIndex(p => p.teste && p.uma)');
  ok(nTe >= 0, 'há um ponto de teste de uma vez só na taverna');
  ev(`AMB_ADAPT.PONTOS.executar("lug:vau_lapides/interior#${nTe}")`);
  ok(ev('!!G.cena && CENA.def().nos.ini.op.length >= 2'), 'um ponto de teste abre uma cena com duas opções');
  ev('G.cena = null');
  ok(ev(`G.amb.feitos["lug:vau_lapides/interior#" + AMB.resolver("lug:vau_lapides/interior").pontos[${nTe}].id] !== undefined`) && !ev('UI.htmlLocal()').includes(`#${nTe}"`), 'ponto de uma vez só some depois de feito');
  {
    ev('UI.aba = "diario"; UI.abaDiario = "atlas"');
    const at = ev('UI.htmlDiario()');
    ok(/Atlas/.test(at) && /Império de Ferro/.test(at) && /Vau-das-Lápides/.test(at) && at.includes('◆'), 'o Atlas mostra a árvore e o visitado');
    ev('UI.aba = "local"');
  }
  secao('mundo real: visibilidade (nada do que não foi descoberto aparece)');
  ev('UI.modais = []; G.cena = null; G.combate = null; G.masmorra = null; G.amb.feitos = {}; G.amb.visitados = {}; G.flags = G.flags || {}');
  /* numa partida nova, nenhum abismo aparece no "Para onde" de nenhum lugar (superfície e subsolo), nem no Atlas */
  const vaz = ev(`(() => {
    const ruins = [], nomes = [];
    for (const id of Object.keys(LOCAIS).filter(i => !LOCAIS[i].ermo)) {
      G.local = id; G.visitados[id] = 1; G.descobertos[id] = 1; AMB_ADAPT.SAVE.sincronizar(); G.amb.chegada = null; G.cena = null;
      if (UI.htmlLocal().includes('/subsolo/abismo')) ruins.push(id + ' (superfície)');
      if (AMB.existe('lug:' + id + '/subsolo')) {
        AMB.mover('lug:' + id + '/subsolo');
        if (UI.htmlLocal().includes('/subsolo/abismo')) ruins.push(id + ' (subsolo)');
      }
      if (AMB.existe('lug:' + id + '/subsolo/abismo')) nomes.push(AMB.resolver('lug:' + id + '/subsolo/abismo').n);
    }
    UI.aba = 'diario'; UI.abaDiario = 'atlas';
    const atlas = UI.htmlDiario(); UI.aba = 'local';
    return { ruins, nomes, noAtlas: nomes.filter(n => atlas.includes('◇ ' + n) || atlas.includes('◆ ' + n)), nAbismos: nomes.length };
  })()`);
  ok(!vaz.ruins.length, `nenhum abismo no "Para onde" de nenhum lugar, nem da superfície nem do subsolo (${vaz.nAbismos} abismos): ${vaz.ruins.slice(0, 5).join(', ')}`);
  ok(!vaz.noAtlas.length, `nenhum abismo no Atlas antes de descoberto: ${vaz.noAtlas.slice(0, 3).join(', ')}`);
  const atlasSub = ev('(() => { UI.aba = "diario"; UI.abaDiario = "atlas"; const h = UI.htmlDiario(); UI.aba = "local"; return h; })()');
  ok(atlasSub.includes('o que há embaixo') || atlasSub.includes('embaixo'), 'o subsolo não visitado aparece no Atlas só como "o que há embaixo"');
  /* a corrente de ar descobre o fundo (a flag de revelação do motor) */
  const lf = ev('(() => { const i = Object.keys(LOCAIS).find(i => LOCAIS[i].ermo && LOCAIS[i].tipo === "aldeia" && !AMB.existe("lug:" + i + "/subsolo/abismo")); AMB.registrar("lug:" + i + "/subsolo/abismo", { n: "O Poço Sem Fundo", txt: { desc: "Uma escada que não acaba." }, pontos: [{ id: "a", t: "Olhar para baixo", txt: "Escuro." }, { id: "b", t: "Escutar", txt: "Nada." }] }); return AMB.resolver("lug:" + i + "/subsolo").pontos.some(p => p.id === "ar" && p.teste) ? i : null; })()');
  ok(!!lf, `há abismo descoberto pela corrente de ar (${lf})`);
  if (lf) {
    const ab = `lug:${lf}/subsolo/abismo`;
    ev(`G.local = "${lf}"; AMB_ADAPT.SAVE.sincronizar(); AMB.mover("lug:${lf}/subsolo")`);
    ok(!ev(`AMB_ADAPT.TELA.caminhos("lug:${lf}/subsolo").some(n => n.id === "${ab}")`), 'antes da corrente de ar, o fundo não aparece');
    const pt = ev(`AMB.resolver("lug:${lf}/subsolo").pontos.find(p => p.id === "ar")`);
    ok(pt.ok.fx.some(f => f.flag === ev(`AMB.revelaDe("${ab}")`)), 'o sucesso do teste da corrente de ar acende a flag de revelação');
    ev(`G.flags[AMB.revelaDe("${ab}")] = true`);
    ok(ev(`AMB_ADAPT.TELA.caminhos("lug:${lf}/subsolo").some(n => n.id === "${ab}")`), 'depois de revelado, o fundo aparece no "Para onde"');
  }
  /* acesso.revela: escondido até a flag; depois, o se/teste/chave continuam valendo */
  ok(ev('AMB.registrar("lug:ferrumgard/b:teste_revela", { n: "O Beco Escondido", txt: { desc: "Um beco." }, acesso: { revela: "amb_teste_revela", teste: { per: "atletismo", cd: 10 }, fechado: "Uma grade emperrada." }, pontos: [{ id: "a", t: "Olhar", txt: "x" }, { id: "b", t: "Ouvir", txt: "y" }] })'), 'registrar um bairro com acesso.revela');
  ok(ev('AMB.registrar("lug:ferrumgard/b:teste_aberto", { n: "O Beco Trancado", txt: { desc: "Outro beco." }, acesso: { teste: { per: "atletismo", cd: 10 }, fechado: "Uma porta trancada." }, pontos: [{ id: "a", t: "Olhar", txt: "x" }, { id: "b", t: "Ouvir", txt: "y" }] })'), 'registrar um bairro com acesso sem revela');
  ev('G.local = "ferrumgard"; AMB_ADAPT.SAVE.sincronizar(); AMB.mover("lug:ferrumgard"); G.cena = null; delete G.flags.amb_teste_revela');
  const nav0 = ev('AMB_ADAPT.TELA.caminhos("lug:ferrumgard").map(n => n.id)');
  ok(!nav0.includes('lug:ferrumgard/b:teste_revela'), 'com revela e sem a flag: o caminho não aparece no "Para onde"');
  ok(nav0.includes('lug:ferrumgard/b:teste_aberto') && ev('UI.htmlLocal()').includes('é preciso achar a passagem'), 'sem revela: aparece, com o aviso de passagem fechada');
  ok(!ev('(() => { UI.aba = "diario"; UI.abaDiario = "atlas"; const h = UI.htmlDiario(); UI.aba = "local"; return h; })()').includes('O Beco Escondido'), 'com revela e sem a flag: também fora do Atlas');
  ev('G.flags.amb_teste_revela = true');
  ok(ev('AMB_ADAPT.TELA.caminhos("lug:ferrumgard").some(n => n.id === "lug:ferrumgard/b:teste_revela")'), 'com a flag: o caminho aparece');
  ev('AMB_ADAPT.PORTA.entrar("lug:ferrumgard/b:teste_revela")');
  ok(ev('!!G.cena && G.amb.aqui === "lug:ferrumgard" && CENA.def().nos.ini.op.some(o => o.teste && o.teste.per === "atletismo")'), 'com a flag, o teste do acesso continua valendo para entrar');
  ev('G.cena = null');

  secao('mundo real: pontos gerados pela variante efetiva');
  const vila = ev('Object.keys(LOCAIS).find(i => LOCAIS[i].ermo && LOCAIS[i].tipo === "aldeia" && !AMB.autorais().some(a => a.startsWith("lug:" + i + "/")) && AMB.existe("lug:" + i + "/interior") && AMB.existe("lug:" + i + "/subsolo"))');
  ok(!!vila, `uma aldeia sem texto autoral para o teste (${vila})`);
  const ger0 = ev(`AMB.resolver("lug:${vila}/interior").pontos.map(p => p.id)`);
  ok(ger0.includes('comer') && ger0.includes('dados'), 'sem variante declarada, a taverna da vila: ' + ger0.join(', '));
  ev(`AMB.registrar("lug:${vila}/interior", { n: "A Casa dos Livros", variante: "biblioteca", txt: { desc: "Estantes tortas e papel úmido." } })`);
  const bib = ev(`AMB.resolver("lug:${vila}/interior")`);
  ok(bib.variante === 'biblioteca' && bib.pontos.some(p => p.id === 'procurar' && p.teste && p.teste.per === 'historia') && !bib.pontos.some(p => ['comer', 'dados', 'cancao', 'sentencas'].includes(p.id)), 'variante declarada biblioteca: o gerado segue a biblioteca: ' + bib.pontos.map(p => p.id).join(', '));
  ev(`AMB.registrar("lug:${vila}/subsolo", { n: "Entre as Raízes Velhas", variante: "raizes", txt: { desc: "Raízes." } })`);
  const raiz = ev(`AMB.resolver("lug:${vila}/subsolo")`);
  ok(raiz.pontos.some(p => p.id === 'revirar' && /raízes/.test(p.t)) && raiz.pontos.some(p => p.id === 'escutar') && !raiz.pontos.some(p => p.id === 'oferenda') && raiz.pontos.some(p => p.id === 'ar'), 'variante declarada raizes: revirar e escutar das raízes, sem nichos nem oferenda: ' + raiz.pontos.map(p => p.t).join(' | '));
  ev(`AMB.registrar("lug:${vila}/interior", { n: "O Salão da Folha", variante: "salao", txt: { desc: "Um salão de festa." } })`);
  ok(!ev(`AMB.resolver("lug:${vila}/interior").pontos.some(p => p.id === "sentencas")`), 'salão fora de capital, palácio ou fortaleza não tem "sentenças do dia"');
  const capSal = ev('(() => { for (const id of Object.keys(LOCAIS)) { const L = LOCAIS[id]; if (!L.ermo && (L.tipo === "palacio" || L.tipo === "fortaleza") && AMB.existe("lug:" + id + "/interior")) { const a = AMB.resolver("lug:" + id + "/interior"); if (!a.autoral && a.variante === "salao") return a.pontos.map(p => p.id); } } return null; })()');
  ok(!capSal || capSal.includes('sentencas'), 'salão de palácio ou fortaleza tem as sentenças: ' + (capSal || []).join(', '));
  ok(ev('(() => { const ids = new Set(); AMB.percorrer(x => { const a = AMB.resolver(x); if (a.estrato === "subsolo" && !a.autoral) a.pontos.forEach(p => ids.add(p.id)); }); return ["revirar", "ar"].every(i => ids.has(i)) && (ids.has("oferenda") || ids.has("escutar")); })()'), 'os ids gerados que o conteúdo usa para trocar continuam (revirar, ar, oferenda ou escutar)');

  secao('mundo real: sociedades do Mundo de Baixo');
  const rep = ev('aplicarEfeitos([{ rep: "soc_corvos", v: 1 }])');
  ok(rep.some(m => /Corvos/.test(m.t) && !/undefined/.test(m.t)), 'a reputação de sociedade sai com o nome: ' + rep.map(m => m.t).join(' | '));
  /* a fonte gerada sozinha, em cada entrada do Mundo de Baixo (o autoral pode ter escrito por cima) */
  const velado = ev('(() => { const ruins = []; let veladas = 0, n = 0; for (const c of Object.values(REINOS_BAIXO.cidades)) for (const e of c.entradas || []) { const x = "lug:" + e.local + "/subsolo/abismo"; if (!AMB.existe(x)) continue; n++; const a = AMB_FONTES.gerada.de(x, AMB.base(x)) || {}; if (/Luz Tripla|Três Vozes/i.test(JSON.stringify(a))) ruins.push(x); if ((a.pontos || []).some(p => p.id === "velado")) veladas++; } return { ruins, veladas, n }; })()');
  ok(!velado.ruins.length, 'no gerado, a sociedade velada nunca aparece com o nome: ' + velado.ruins.slice(0, 3).join(', '));
  ok(velado.veladas > 0 && velado.veladas === velado.n, `a presença velada (rumor, marca, vigília) aparece em toda cidade secreta gerada (${velado.veladas} de ${velado.n})`);

  /* três rodadas de 2000 ids, cada uma com o cache do núcleo zerado (a frio); vale a melhor, para o ruído da máquina não decidir */
  const t = ev(`(() => {
    const ids = Object.keys(LOCAIS); const est = ['', '/ceu', '/alto', '/interior', '/subsolo', '/subsolo/abismo'];
    const rodadas = [];
    for (let r = 0; r < 3; r++) {
      AMB.renovar();
      const alvos = []; for (let i = 0; i < 2000; i++) { const l = ids[(i * 7919 + r * 131) % ids.length]; alvos.push('lug:' + l + est[(i + r) % est.length]); }
      const t0 = Date.now(); for (const a of alvos) AMB.resolver(a); rodadas.push((Date.now() - t0) / alvos.length);
    }
    const t1 = Date.now(); for (let i = 0; i < 2000; i++) AMB.resolver('lug:' + ids[(i * 7919) % ids.length]); const quente = (Date.now() - t1) / 2000;
    return { media: Math.min(...rodadas), rodadas, quente };
  })()`);
  ok(t.media < 2, `resolver a frio em menos de 2 ms em média (${t.media.toFixed(3)} ms; rodadas ${t.rodadas.map(x => x.toFixed(2)).join(', ')}; com cache ${t.quente.toFixed(3)} ms)`);
  console.log(`  desempenho: a frio ${t.media.toFixed(3)} ms por ambiente (rodadas ${t.rodadas.map(x => x.toFixed(2)).join(', ')}), com cache ${t.quente.toFixed(3)} ms`);
  const cob = ev('AMB.cobertura()');
  console.log(`  cobertura: ${cob.total} ambientes; por estrato ${Object.entries(cob.porEstrato).map(([k, v]) => `${k} ${v.total}`).join(', ')}; por reino ${Object.entries(cob.porReino).map(([k, v]) => `${k} ${v.total}`).join(', ')}; autorais ${cob.autorais}`);
}

console.log(`\n${oks} ok, ${falhas} falha(s).`);
process.exit(falhas ? 1 : 0);
