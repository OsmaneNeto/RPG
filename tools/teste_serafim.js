#!/usr/bin/env node
/* Teste do Seraphim (id serafim; js/bestiario_3.js + js/serafim.js + js/chefes.js).
   1. Regras: um combatente só, com m.cabecas; SER.alvos no formato do palco; a cabeça mirada (CA, dano, vantagem se
      cega); a cabeça caída perde o movimento e volta no fim da rodada com metade dos PV tirados do corpo; a cega não
      volta; o toco pode ser cegado; o golpe no toco acha o corpo; as três caídas matam; a cegueira das cabeças (qual
      cabeça, desvantagem, fim do turno); o olhar cego falha; o hino perde vozes; a Revelação de Luz; a fé (resistências
      lendárias que desfazem cegueira, regeneração por congregação); a ficha; o preparo da história; o aliado que mira
      os olhos; a Roda de Olhos; o covil; as sete congregações da Igreja da Luz Tripla.
   2. Interface: atacar o Seraphim pergunta onde mirar (ACOES2.ser_parte), o ataque extra repete a parte, ACOES2.ser_mira
      escolhe de antemão e, na seleção de alvo, vira o alvo.
   3. O caminho final inteiro (os quatro Pilares caídos abrem o gatilho, a luta, vitória ou derrota, o epílogo).
   4. Balanço: 4 heróis em N lutas, com 0, 3 e 7 congregações rezando, com o autoplay do smoke (só o corpo) e com um
      autoplay que usa a regra das cabeças (derruba uma cabeça e cega o toco com piche ou areia). E a luta da missão
      (2 Rodas de Olhos).
   Uso: node tools/teste_serafim.js [N] [--so-regras] [--piche N] [--ajuste arquivo.js] [-v]
     --piche N: bolas de Piche dos Cegos por herói no autoplay esperto (padrão 1; a história dá 4 + 4 ao grupo) */
'use strict';
const fs = require('fs');
const path = require('path');
const { carregarJogo } = require('./sonda');

const J = carregarJogo({ mudo: true });
const ev = J.ev;
const RAIZ = path.resolve(__dirname, '..');
const ORDEM = require('./ordem');
const carregados = new Set(ORDEM.todos());
for (const n of ['chefes', 'serafim']) if (!carregados.has(n) && fs.existsSync(path.join(RAIZ, 'js', n + '.js'))) ev(fs.readFileSync(path.join(RAIZ, 'js', n + '.js'), 'utf8'));
if (J.avisos.length) console.log('AVISOS DE CARGA:\n  ' + J.avisos.join('\n  '));

/* --ajuste arquivo.js: módulo que recebe BEST e muda números em memória (para calibrar) */
const iAj = process.argv.indexOf('--ajuste');
if (iAj > 0) require(path.resolve(process.argv[iAj + 1]))(ev('BEST'));
const R = ev('({ SRD, BEST, CB, H, U, C, IMAGEM, SER, CRI, CENA, BATALHA, LOCAIS, ESTRADAS, MAPA, autoNivel, novoJogo, darItem, cond, REINOS_BAIXO, get G() { return G; } })');
const CONG = ev('typeof SER_CONG !== "undefined" ? SER_CONG : {}');
const FLAGS = (R.BEST.serafim.fe || {}).flags || [];
const args = process.argv.slice(2);
const N = +(args.find(a => /^\d+$/.test(a)) || 30);
const PICHE = args.includes('--piche') ? +args[args.indexOf('--piche') + 1] : 1;
let falhas = 0;
const ok = (c, msg) => { if (!c) { falhas++; console.log('FALHA: ' + msg); } else if (args.includes('-v')) console.log('ok   ' + msg); };

function grupo(n, nivel) {
  if (!R.G) R.novoJogo([R.CRI.aleatorio()], { nome: 'teste' });
  const hs = [];
  for (let i = 0; i < n; i++) { const h = R.CRI.aleatorio(); if (nivel > 1) R.autoNivel(h, nivel); hs.push(h); }
  R.novoJogo(hs, { nome: 'teste' });
  return hs;
}
/* quantas congregações ainda rezam (as outras ficam quebradas) */
function fe(n) { FLAGS.forEach((f, i) => { if (i < FLAGS.length - n) R.G.flags[f] = true; else delete R.G.flags[f]; }); }
function iniciar(opc = {}) { R.CB.iniciar({ inim: [['serafim', 1]], titulo: 'teste', semEscala: true, aliados: opc.aliados || [] }); return R.G.combate; }
const ser = () => R.G.combate.inim.find(m => m.id === 'serafim');
const mira = (m, parte, f) => { R.SER._mira = { uid: m.uid, parte }; try { return f(); } finally { R.SER._mira = null; } };
const novos = (st, n0) => st.log.slice(n0).map(l => l.t);
function cheio(m) { for (const c of m.cabecas) { c.pv = c.pvMax; c.caida = c.cega = c.morta = c.volta = false; } m.pv = m.pvMax; }
/* passa a vez até um herói aguardar (o motor roda os turnos dos inimigos sozinho) */
function proximoHeroi() { const st = R.G.combate; let n = 0; while (st && !st.fim && n++ < 20) { if (st.aguardando && R.CB.st.turno && R.CB.st.turno.acao) return true; R.BATALHA.executar({ id: 'fim' }); } return !!(st && st.aguardando); }

/* ---------- 1. regras ---------- */
function regras() {
  grupo(4, 10); fe(0);
  let st = iniciar(), m = ser();
  ok(st.inim.length === 1 && m, `um combatente só na luta (${st.inim.map(x => x.id).join(', ')})`);
  ok(m.n === 'Seraphim' && R.BEST.serafim.n === 'Seraphim', 'o nome visível é Seraphim');
  ok(Array.isArray(m.cabecas) && m.cabecas.map(c => c.id).join() === 'canta,ve,devora', 'm.cabecas: canta, ve, devora');
  ok(!['ser_canta', 'ser_ve', 'ser_devora'].some(id => R.BEST[id]), 'as cabeças não são monstros à parte no bestiário');
  const al = R.SER.alvos(m);
  ok(al.length === 3 && al.every(c => ['canta', 've', 'devora'].includes(c.id) && c.n && isFinite(c.pv) && isFinite(c.pvMax) && typeof c.caida === 'boolean' && typeof c.cega === 'boolean' && c.alvo && c.alvo.acao === 'ser_mira' && c.alvo.v === `${m.uid}:${c.id}`), 'SER.alvos(m) no formato do palco: { id, n, pv, pvMax, caida, cega, alvo: { acao, v } }');
  ok(st.improv && st.improv.els.includes('areia'), 'o improviso desta luta oferece a areia');
  ok(m.resistLend === 0 && st.log.some(l => /mortal de verdade/.test(l.t)), 'sem congregação rezando: nenhuma resistência lendária, mortal de verdade');
  const [canta, ve, devora] = m.cabecas;
  cheio(m);
  ok(mira(m, 'canta', () => R.CB.caDe(m)) === canta.ca && R.CB.caDe(m) === m.ca + (m.caB || 0), `a cabeça mirada tem a CA dela (${canta.ca}), o corpo a dele (${m.ca})`);
  const pv0 = m.pv;
  mira(m, 'canta', () => R.CB.dano(m, 999, 'cort', {}));
  ok(canta.caida && canta.pv === 0 && m.pv === pv0, 'o dano na cabeça mirada sai dela; ela cai, e o corpo não perde nada');
  let n0 = st.log.length;
  R.SER.turno(m);
  let t = novos(st, n0);
  ok(!t.some(x => /^A Que Canta /.test(x)) && t.some(x => /^A Que Vê /.test(x)) && t.some(x => /^A Que Devora /.test(x)) && t.some(x => /^Seraphim /.test(x)), 'três movimentos: o corpo e as cabeças de pé agem, a caída perde o dela');
  cheio(m); canta.pv = 0; canta.caida = true;
  const pvA = m.pv;
  R.SER.fimDaRodada(st);
  ok(!canta.caida && canta.pv === Math.round(canta.pvMax * 0.5) && m.pv === pvA - canta.pv, `no fim da rodada a cabeça volta com metade dos PV (${canta.pv}), tirados do corpo`);
  mira(m, 've', () => R.CB.addCond(m, 'cego', 1));
  ok(ve.cega && !canta.cega, 'cegar mirando cega a cabeça mirada');
  mira(m, 've', () => R.CB.dano(m, 999, 'cort', {}));
  R.SER.fimDaRodada(st);
  ok(ve.caida && ve.morta && R.SER.alvos(m).find(c => c.id === 've').morta, 'a cabeça cega que cai não volta mais');
  mira(m, 'canta', () => R.CB.dano(m, 999, 'cort', {}));
  mira(m, 'canta', () => R.CB.addCond(m, 'cego', 1));
  ok(canta.caida && canta.cega && !canta.volta, 'dá para cegar o toco de uma cabeça caída antes do fim da rodada');
  const pvT = m.pv;
  mira(m, 'canta', () => R.CB.dano(m, 10, 'cort', {}));
  ok(m.pv === pvT - 10, 'golpe num toco acha o corpo');
  n0 = st.log.length;
  R.CB.usarAtaqueMonstro(m, m.ac.find(a => a.n === 'Triságio'));
  ok(novos(st, n0).some(x => /uma voz só de 3/.test(x)), 'o Triságio perde as vozes das cabeças caídas');
  mira(m, 'devora', () => R.CB.dano(m, 999, 'cort', {}));
  ok(m.pv === 0 && R.CB.verificarFim() && st.fim === 'vitoria', 'as três caídas ao mesmo tempo matam o Seraphim, e a luta acaba em vitória');

  /* cegueira, olhar, vantagem, desvantagem, Revelação */
  grupo(4, 10); fe(0);
  st = iniciar(); m = ser(); cheio(m);
  const [c2, v2] = m.cabecas;
  v2.pv = 5;
  R.CB.addCond(m, 'cego', 1);
  ok(v2.cega && !c2.cega, 'sem mira, a cegueira vai na cabeça aberta mais ferida');
  R.CB.fimDeTurnoEfeitos(m);
  ok(!v2.cega, 'a cegueira das cabeças acaba no fim do turno dele');
  v2.cega = true; n0 = st.log.length;
  R.SER.acaoDaCabeca(m, v2, m.ac.find(a => a.n === 'Olhar que Pesa'));
  ok(novos(st, n0).some(x => /não acha ninguém/.test(x)), 'cega, A Que Vê não usa o olhar');
  v2.cega = false; c2.cega = true;
  const h0 = R.CB.heroisCB()[0];
  ok(mira(m, 'canta', () => R.CB.vantAtaque(h0, m, { simular: 1 }).vant), 'atacar uma cabeça cega tem vantagem');
  c2.cega = false; m.resistLend = 0;
  let fC = 0, fO = 0;
  for (let i = 0; i < 400; i++) { if (!R.CB.salvaguarda(m, 'con', 22, { cond: 'cego', quieto: 1 }).ok) fC++; if (!R.CB.salvaguarda(m, 'con', 22, { cond: 'amedrontado', quieto: 1 }).ok) fO++; }
  ok(fC > fO * 1.15, `desvantagem na salvaguarda contra cegueira (falhas ${fC} contra ${fO})`);
  const vivos = R.CB.heroisCB().filter(x => x.pv > 0);
  vivos.forEach(x => { R.CB.tira(x, 'incapacitado'); R.CB.tira(x, 'dominado'); });
  R.SER.revelacao(m, { n: 'Revelação de Luz', sv: 'sab', cd: 99, alvos: 99 });
  ok(vivos.every(x => R.CB.tem(x, 'incapacitado') || R.CB.tem(x, 'dominado')), 'Revelação de Luz: quem falha se ajoelha ou luta do lado dele');
  ok(m.lendAc.some(a => a.c && a.c[0] === 'banido') && m.lendAc.some(a => a.puxa) && m.lendAc.some(a => a.c && a.c[0] === 'cego' && a.alvos >= 99), 'asas: Selo de Luz (banido), O Sol que Engole (puxa) e Falsa Aurora (cega)');

  /* fé e sangue */
  grupo(4, 10); fe(7);
  st = iniciar(); m = ser(); cheio(m);
  const cfg = m.fe, rlEsp = Math.ceil(7 / (cfg.resistPor || 1)), rgEsp = 7 * (cfg.regen || 3);
  ok(R.SER.fe(m) === 7 && m.resistLend === rlEsp, `com as sete congregações rezando: ${rlEsp} resistências lendárias (${m.resistLend})`);
  const r0 = m.resistLend;
  R.CB.addCond(m, 'cego', 1);
  ok(m.resistLend === r0 - 1 && !m.cabecas.some(c => c.cega), 'a fé desfaz uma cegueira e gasta uma resistência');
  m.pv = 80; n0 = st.log.length;
  st.idx = st.ordem.findIndex(r => r.uid === m.uid); st.aguardando = null; R.CB.iniciarTurno();
  ok(novos(st, n0).some(x => new RegExp(`névoa de sangue.*\\+${rgEsp} PV`).test(x)), `no começo do turno dele, ${cfg.regen || 3} PV por congregação (${rgEsp})`);
  fe(0);

  /* ficha */
  const html = R.IMAGEM.bloco('serafim');
  ok(/Três Movimentos/.test(html) && /A Que Canta/.test(html) && /a Voz que Anuncia/.test(html) && /o Olho que Pesa/.test(html) && /a Boca que Cura/.test(html), 'a ficha agrupa as ações por corpo e cabeça, com os epítetos');
  ok(/Ações Lendárias/.test(html) && /Selo de Luz/.test(html) && /custa 2 ações/.test(html) && /Fé e Sangue/.test(html) && /Classe de Armadura/.test(html) && /Nível de Desafio/.test(html), 'a ficha mostra as asas com custo, a fé e o bloco do SRD');

  /* preparo da história e o aliado */
  grupo(4, 10); fe(0);
  R.G.flags.ser_olhos_fechados = true;
  st = iniciar({ aliados: ['ser_martir'] }); m = ser();
  ok(st.log.some(l => /começa cega/.test(l.t)), 'com a flag ser_olhos_fechados, A Que Vê começa cega');
  const mt = st.npc.find(x => x.id === 'ser_martir');
  ok(mt && R.CB.escolherAlvo(mt, mt.ac[0]) === m, 'o Mártir que Volta mira o Seraphim enquanto houver cabeça que enxerga');
  delete R.G.flags.ser_olhos_fechados;

  /* a Roda de Olhos regenera, menos cega */
  grupo(4, 8);
  R.CB.iniciar({ inim: [['ser_roda', 1]], titulo: 'teste' });
  const st2 = R.G.combate, roda = st2.inim[0];
  const vezDaRoda = () => { st2.idx = st2.ordem.findIndex(r => r.uid === roda.uid); st2.aguardando = null; R.CB.iniciarTurno(); };
  roda.pv = 20; vezDaRoda();
  ok(roda.pv === 20 + roda.regenOlhos, `a Roda de Olhos regenera ${roda.regenOlhos} no começo do turno (${roda.pv})`);
  R.CB.addCond(roda, 'cego', 3, 'des', 10);
  roda.pv = 20; vezDaRoda();
  ok(roda.pv === 20, `a Roda de Olhos cega não regenera (${roda.pv})`);

  /* o covil */
  const L = R.LOCAIS.ser_pulpito;
  ok(L && L.reg === 'sahrim' && !L.conhecido, 'o Púlpito de Vidro existe, em Sahrim, escondido');
  ok(L && R.MAPA.terra(L.x, L.y) > 0 && R.MAPA.regiao(L.x, L.y) === 'sahrim', 'o Púlpito cai em terra, na região de Sahrim');
  let menor = 9, quem = '';
  for (const [id, o] of Object.entries(R.LOCAIS)) { if (id === 'ser_pulpito' || o.ermo || o.gerado) continue; const d = Math.hypot(o.x - L.x, o.y - L.y); if (d < menor) { menor = d; quem = id; } }
  ok(menor >= 0.025, `o Púlpito fica longe dos outros lugares (${menor.toFixed(3)}, ${quem})`);
  const est = R.ESTRADAS.filter(e => e[0] === 'ser_pulpito' || e[1] === 'ser_pulpito');
  ok(est.length === 1 && est.every(([a, b, d]) => { const o = R.LOCAIS[a === 'ser_pulpito' ? b : a]; const r = d / Math.hypot(o.x - L.x, o.y - L.y); return o.conhecido && r >= 5 && r <= 16; }), 'uma estrada só, até um lugar conhecido, na proporção de dias do mapa');
  const descobre = Object.values(R.C.cenas).filter(cn => JSON.stringify(cn.nos).includes('"descobre":"ser_pulpito"')).map(cn => cn.id);
  ok(descobre.length >= 2, `cenas que descobrem o Púlpito: ${descobre.join(', ')}`);
}

/* ---------- 1b. as congregações da Igreja da Luz Tripla ---------- */
function congregacoes() {
  const soc = R.REINOS_BAIXO && R.REINOS_BAIXO.sociedades && R.REINOS_BAIXO.sociedades.luz_tripla;
  const ids = Object.keys(CONG);
  ok(soc && ids.length === soc.cidades.length && soc.cidades.every(c => ids.includes(c)), `uma congregação por cidade secreta da luz_tripla (${ids.join(', ')})`);
  ok(FLAGS.length === ids.length && ids.every(c => FLAGS.includes('ser_quebrada_' + c)), 'a fé do Seraphim conta exatamente essas congregações');
  for (const c of ids) {
    const d = CONG[c], cid = R.REINOS_BAIXO.cidades[c];
    ok(R.LOCAIS[d.local] && R.LOCAIS[d.local].reg === d.reg && cid && (cid.entradas || []).some(e => e.local === d.local), `${c}: a entrada (${d.local}) é uma entrada da cidade, na região ${d.reg}`);
    const lista = Array.isArray(R.C.acoes) ? R.C.acoes : Object.values(R.C.acoes).flat();
    ok(R.C.cenas['ser_cong_' + c] && lista.some(a => a && a.cena === 'ser_cong_' + c), `${c}: a cena existe e abre por uma ação no lugar`);
  }
  /* uma congregação inteira: a luta e a flag */
  grupo(4, 8);
  R.G.local = 'minas_durn';
  R.CENA.abrir('ser_cong_antro');
  escolherOp(/Interromper/);
  const st = R.G.combate;
  ok(st && st.inim.some(m => m.id === 'ser_pesador'), 'interromper o rito começa a luta com os fiéis');
  if (st) { st.inim.forEach(m => { m.pv = 0; }); R.CB.verificarFim(); ev('UI.modais = []; BATALHA.sair()'); limiar(); }
  ok(R.G.flags.ser_quebrada_antro, 'vencida a luta, a congregação fica quebrada (ser_quebrada_antro)');
}

/* ---------- 2. interface ---------- */
function interface_() {
  grupo(4, 10); fe(0);
  const st = iniciar(), m = ser();
  ev('UI.modais = []; UI.cbSel = null');
  ok(proximoHeroi(), 'um herói aguarda');
  let h = R.H.porId(st.aguardando);
  R.BATALHA.executar({ id: 'atacar', alvo: m.uid, opc: {} });
  const md = ev('UI.modais[UI.modais.length - 1]');
  ok(md && md.t === 'Onde mirar?', 'atacar o Seraphim pergunta onde mirar');
  const hm = md && (typeof md.html === 'function' ? md.html() : md.html);
  ok(hm && /data-a="ser_parte"/.test(hm) && hm.includes(`${m.uid}:corpo`) && hm.includes(`${m.uid}:canta`) && hm.includes(`${m.uid}:devora`), 'a pergunta lista o corpo e as três cabeças');
  ev(`ACOES2.ser_parte(${JSON.stringify(m.uid + ':ve')})`);
  ok(R.SER._ult && R.SER._ult.parte === 've' && (st.fim || st.aguardando !== h.id || !st.turno.acao), 'a resposta faz a ação na cabeça escolhida');
  if (!st.fim && st.aguardando === h.id && R.CB.acoes(h).some(a => a.id === 'ataque_extra')) {
    const n = ev('UI.modais.length');
    R.BATALHA.executar({ id: 'ataque_extra', alvo: m.uid });
    ok(ev('UI.modais.length') === n && R.SER._ult.parte === 've', 'o ataque extra do mesmo turno vai na mesma parte, sem perguntar');
  }
  ev('UI.modais = []');
  if (!st.fim && proximoHeroi()) {
    h = R.H.porId(st.aguardando);
    ev(`ACOES2.ser_mira(${JSON.stringify(m.uid + ':devora')})`);
    ok(R.SER.mira() && R.SER.mira().parte === 'devora' && R.SER.alvos(m).find(c => c.id === 'devora').mirada, 'ser_mira fora da seleção escolhe a cabeça de antemão');
    R.BATALHA.executar({ id: 'atacar', alvo: m.uid, opc: {} });
    ok(ev('UI.modais.length') === 0 && R.SER._ult.parte === 'devora', 'com a cabeça escolhida de antemão, o ataque vai nela sem perguntar');
  }
  ev('UI.modais = []');
  if (!st.fim && proximoHeroi()) {
    ev(`UI.cbSel = { acao: { id: 'atacar', opc: {} }, precisa: 'inimigo', escolhidos: [], rotulo: 'Atacar' }; ACOES2.ser_mira(${JSON.stringify(m.uid + ':canta')})`);
    ok(R.SER._ult.parte === 'canta' && !ev('UI.cbSel'), 'ser_mira na seleção de alvo vira o alvo da ação');
  }
  ev('UI.modais = []; UI.cbSel = null');
}

/* ---------- 3. o caminho final ---------- */
function escolherOp(re) {
  const ops = R.CENA.opcoes().filter(o => !o.desab);
  const o = ops.find(x => re.test(x.op.t)) || ops[0];
  R.CENA.escolher(o.i);
  ev('UI.modais = []');
  return o.op.t;
}
function limiar() { ev('for (let i = 0; i < 12 && UI.modais.length; i++) { const m = UI.modais[UI.modais.length - 1]; if (m.k === "limiar") ACOES2.limiar_voltar(); else if (m.travado) ACOES2.limiar_seguir(); else UI.modais.pop(); }'); }
function caminhoFinal(vencer) {
  grupo(4, 10);
  for (const k of Object.keys(R.G.imperadores)) R.G.imperadores[k] = 'morto';
  const g = R.C.gatilhos.find(x => x.id === 'ser_g_queda');
  ok(g && R.cond(g.se), 'com os quatro Pilares caídos, o gatilho do Seraphim abre');
  R.CENA.abrir('ser_queda');
  ok(R.G.flags.ser_desceu && R.G.descobertos.ser_pulpito, 'a noite em que o céu desceu revela o Púlpito');
  escolherOp(/Partir/);
  R.G.local = 'ser_pulpito';
  R.CENA.abrir('ser_trono');
  escolherOp(/^Subir$/);
  escolherOp(/Atacar antes/);
  ok(R.G.combate && R.G.combate.inim.length === 1 && R.G.combate.inim[0].id === 'serafim', 'a luta final começa, com um combatente só');
  const st = R.G.combate;
  if (vencer) { R.CB.dano(ser(), 9999, 'rad', {}); R.CB.verificarFim(); }
  let n = 0;
  while (!st.fim && n++ < 4000) autoTurno(false);
  const res = st.fim;
  ev('UI.modais = []; BATALHA.sair()');
  limiar();
  let passos = 0;
  /* o epílogo agora passa pelo Retorno, pela Trombeta, pelo Leão e pelo Juízo (js/juizo_2.js): cabe em 30 passos */
  while (R.G.cena && !R.G.flags.ser_triunfo && passos++ < 30) escolherOp(/./);
  ok(R.G.flags.ser_triunfo, `depois da luta (${res}) o epílogo chega à Luz e marca ser_triunfo`);
  ok(res === 'vitoria' ? R.G.flags.ser_venceu : res === 'derrota' ? R.G.flags.ser_caiu_lutando : true, 'a flag do desfecho da luta fica marcada');
}

/* ---------- 4. balanço ---------- */
function autoTurno(esperto) {
  const st = R.G.combate;
  const h = R.H.porId(st.aguardando);
  const acoes = R.CB.acoes(h);
  const ids = acoes.map(a => a.id);
  const inim = R.CB.inimAtivos();
  const alvo = inim[Math.floor(Math.random() * inim.length)];
  if (!alvo) return R.CB.executar(h, { id: 'fim' });
  let ref = alvo.uid;
  const m = inim.find(x => R.SER.eSerafim(x));
  if (esperto && m) {
    const cs = m.cabecas;
    const piche = ((h.mochila || {}).ser_piche || 0) > 0;
    const e = st.improv;
    const el = e && ids.includes('improvisar') ? ['areia', 'poeira'].find(x => e.els.includes(x) && !e.usados[x]) : null;
    const toco = cs.find(c => c.caida && !c.cega && !c.morta);
    const cega = cs.filter(c => !c.caida && c.cega).sort((a, b) => a.pv - b.pv)[0];
    const aberta = cs.filter(c => !c.caida && !c.cega).sort((a, b) => a.pv - b.pv)[0];
    const temCegar = cs.some(() => piche || el) || R.CB.heroisCB().some(x => x.pv > 0 && ((x.mochila || {}).ser_piche || 0) > 0);
    if (toco && ids.includes('atacar') && (piche || el)) {
      const r = `${m.uid}:${toco.id}`;
      if (piche) return R.CB.executar(h, { id: 'item', item: 'ser_piche', alvo: r });
      return R.CB.executar(h, { id: 'improvisar', alvo: r, opc: { tipo: 'elemento', el } });
    }
    if (cega) ref = `${m.uid}:${cega.id}`;
    else if (aberta && temCegar) ref = `${m.uid}:${aberta.id}`;
    else ref = m.uid;
  }
  if (ids.includes('ataque_extra')) return R.CB.executar(h, { id: 'ataque_extra', alvo: ref });
  if (ids.includes('furia')) return R.CB.executar(h, { id: 'furia' });
  const ferido = R.CB.heroisCB().filter(x => !x.caiuMorto && x.pv < R.H.pvMax(x) * 0.4).sort((a, b) => a.pv - b.pv)[0];
  const curas = R.H.magiasDisponiveis(h).filter(x => R.SRD.magias[x].tipo === 'cura' && R.CB.podeConjurar(h, x, !!R.SRD.magias[x].bonus).ok);
  if (ferido && curas.length) {
    const sp = R.SRD.magias[curas[0]];
    return R.CB.executar(h, { id: sp.bonus ? 'magia_bonus' : 'magia', magia: curas[0], nivel: sp.nv, alvos: [ferido.id], alvo: ferido.id });
  }
  if (ferido && ids.includes('maos')) return R.CB.executar(h, { id: 'maos', alvo: ferido.id });
  if (ids.includes('magia') && Math.random() < 0.8) {
    const dano = ['ataque', 'save', 'auto', 'dot', 'marca', 'invocar', 'sono', 'aura'];
    const ms = R.H.magiasDisponiveis(h).filter(x => dano.includes(R.SRD.magias[x].tipo) && R.CB.podeConjurar(h, x, false).ok);
    const lv = ms.filter(x => R.SRD.magias[x].nv > 0);
    const pool = lv.length && Math.random() < 0.6 ? lv : ms;
    if (pool.length) {
      const mg = pool[Math.floor(Math.random() * pool.length)];
      const sp = R.SRD.magias[mg];
      const nivel = sp.nv ? Math.max(sp.nv, ...R.CB.slotsLivres(h).map(s => s.nv)) : 0;
      return R.CB.executar(h, { id: 'magia', magia: mg, nivel, alvos: [ref], alvo: ref });
    }
  }
  if (ids.includes('atacar')) return R.CB.executar(h, { id: 'atacar', alvo: ref, opc: { descuidado: h.classe === 'barbaro', destruicao: h.classe === 'paladino' && h.espacos && h.espacos[0] ? 1 : 0, atordoante: h.classe === 'monge' } });
  if (ids.includes('rajada')) return R.CB.executar(h, { id: 'rajada', alvo: ref });
  if (ids.includes('golpe_bonus')) return R.CB.executar(h, { id: 'golpe_bonus', alvo: ref });
  if (ids.includes('folego') && h.pv < R.H.pvMax(h) / 2) return R.CB.executar(h, { id: 'folego' });
  if (ids.includes('inspirar')) return R.CB.executar(h, { id: 'inspirar', alvo: R.H.grupo()[0].id });
  return R.CB.executar(h, { id: 'fim' });
}
function lutar(nivel, esperto, opc = {}) {
  const hs = grupo(4, nivel);
  fe(opc.fe || 0);
  if (esperto && opc.piche) hs.forEach(h => { R.darItem('ser_piche', opc.piche, h); });
  const st = iniciar({ aliados: opc.aliados });
  let n = 0;
  while (!st.fim && n++ < 4000) {
    if (!st.aguardando) { falhas++; console.log('combate travado sem herói aguardando'); break; }
    try { autoTurno(esperto); } catch (e) { falhas++; console.log('EXCEÇÃO: ' + e.stack.split('\n').slice(0, 4).join(' | ')); break; }
  }
  const m = ser();
  return {
    fim: st.fim, rodadas: st.rodada, mortas: m.cabecas.filter(c => c.morta || (c.caida && c.cega)).length, voltas: st.log.filter(l => /brotam olhos/.test(l.t)).length,
    pelasCabecas: st.log.some(l => /não tem com que anunciar/.test(l.t)), corpoPct: Math.round(100 * Math.max(0, m.pv) / m.pvMax),
    resist: st.log.filter(l => /resistência lendária/.test(l.t) && !/rezam|reza para/.test(l.t)).length,
    mortos: R.CB.heroisCB().filter(h => h.caiuMorto).length
  };
}
function balancoRodas() {
  for (const nv of [7, 8]) {
    let v = 0, rod = 0;
    for (let i = 0; i < N; i++) {
      grupo(4, nv);
      R.CB.iniciar({ inim: [['ser_roda', 2]], titulo: 'As Rodas de Olhos' });
      const st = R.G.combate; let n = 0;
      while (!st.fim && n++ < 4000) autoTurno(false);
      if (st.fim === 'vitoria') v++; rod += st.rodada;
    }
    console.log(`  missão: 4 heróis nv${nv} contra 2 Rodas de Olhos: vitórias ${v}/${N}, rodadas ≈ ${(rod / N).toFixed(1)}`);
  }
}
function balanco() {
  const M = ['ser_martir', 'ser_martir'];
  const casos = [[10, false, 0], [10, true, 0], [10, false, 3], [10, true, 3], [10, false, 7], [10, true, 7], [9, true, 0], [10, true, 0, M], [10, true, 7, M]];
  console.log(`Balanço do Seraphim (${N} lutas por linha, 4 heróis, piche ${PICHE} por herói no esperto):`);
  for (const [nv, esp, nfe, aliados] of casos) {
    const t = { vitoria: 0, derrota: 0, fuga: 0, rodadas: 0, mortas: 0, voltas: 0, pelas: 0, corpo: 0, mortos: 0, resist: 0 };
    for (let i = 0; i < N; i++) {
      const r = lutar(nv, esp, { piche: PICHE, aliados, fe: nfe });
      t[r.fim] = (t[r.fim] || 0) + 1; t.rodadas += r.rodadas; t.mortas += r.mortas; t.voltas += r.voltas; t.mortos += r.mortos; t.resist += r.resist;
      if (r.fim === 'vitoria' && r.pelasCabecas) t.pelas++;
      if (r.fim !== 'vitoria') t.corpo += r.corpoPct;
    }
    const perd = N - t.vitoria;
    console.log(`  nv${nv} fé ${nfe}${aliados ? ' + 2 mártires' : ''} ${esp ? 'esperto' : 'simples'}: vitórias ${t.vitoria}/${N} (${Math.round(100 * t.vitoria / N)}%), rodadas ≈ ${(t.rodadas / N).toFixed(1)}, voltas ≈ ${(t.voltas / N).toFixed(1)}, cabeças mortas de vez ≈ ${(t.mortas / N).toFixed(1)}, vitórias pelas cabeças ${t.pelas}, cegueiras desfeitas pela fé ≈ ${(t.resist / N).toFixed(1)}, corpo nas derrotas ≈ ${perd ? Math.round(t.corpo / perd) : 0}%, heróis mortos ≈ ${(t.mortos / N).toFixed(1)}`);
  }
}

regras();
congregacoes();
interface_();
caminhoFinal(true);
caminhoFinal(false);
if (!args.includes('--so-regras')) { balanco(); balancoRodas(); }
console.log(falhas ? `\n${falhas} falha(s).` : '\nOK — regras do Seraphim conferidas.');
process.exit(falhas ? 1 : 0);
