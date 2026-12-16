#!/usr/bin/env node
/* Teste da Guia (js/guia.js, js/guia_2.js, js/guia_3.js e o arco em js/guia_arco.js).
   1. Segredo: nenhuma fala anterior à revelação diz o segredo dela (lista SEGREDO abaixo) nem os spoilers da trama
      (lista SPOILER, a mesma dos testes de cultura). Confere o banco inteiro (menos pos, queda, juizo e fim), as cenas
      do arco anteriores à revelação, o extra dela em ser_queda e os textos GERADOS: conselho e aparte em todos os nós
      de todas as cenas, chegadas por todo o mapa e estratos, combate de cada tipo e respostas da mesa.
   2. Variedade: tamanho mínimo de cada lista por contexto e por reino; nenhuma fala repetida no banco; o sorteio não
      repete a mesma fala antes de a lista acabar.
   3. Nunca uma opção só: em nó com menos de duas opções visíveis ela não fala nem mostra o botão; quando fala, a fala
      fica fora das opções e não muda a lista de opções.
   4. Fluxo: o encontro depois do prólogo, a revelação depois de ser_queda, a mesa, o combate, as chegadas, o final e
      a API do fim (GUIA.estado, GUIA.queda, GUIA.fraseJuizo).
   Uso: node tools/teste_guia.js [-v] */
'use strict';
const { carregarJogo } = require('./sonda');

const J = carregarJogo({ mudo: true });
const ev = J.ev;
const args = process.argv.slice(2);
let falhas = 0, oks = 0;
const ok = (c, msg) => { if (!c) { falhas++; console.log('FALHA: ' + msg); } else { oks++; if (args.includes('-v')) console.log('ok   ' + msg); } };
for (const a of J.avisos) if (/guia/.test(a)) ok(false, 'carga: ' + a);

/* ---------- as listas do teste ---------- */
/* o segredo dela: nenhuma fala anterior à revelação pode ter isto */
const SEGREDO = [
  /* "Irma", o nome que ela dá, é de propósito: é o nome sem o último traço. O segredo é "irmã", com o traço. */
  /deusa/i, /\bfilha/i, /\bPai\b/, /\bpai\b/i, /seraph/i, /serafim/i, /\birmã/i, /\birm[ãa]os\b/i,
  /apagad/i, /esquecid/i, /primeira a cair/i, /primog[êe]nit/i, /grande rei/i, /anjo de luz/i, /triságio|trisagio/i,
  /\bnicho/i, /cartela/i, /remendadora/i, /redeira/i, /\ba quarta\b/i, /dias que faltam/i, /tesoura de temna/i,
  /segundo trono/i, /trono arrancado/i, /\bpilares? (que )?(sustent|segur)/i
];
/* nas cenas do arco (narração e falas dos outros), só o núcleo do segredo */
const SEGREDO_CENA = [/deusa/i, /\bfilha/i, /\bpai\b/i, /seraph/i, /serafim/i, /\birmã/i, /\birm[ãa]os\b/i, /primeira a cair/i, /grande rei/i, /anjo de luz/i];
/* spoilers da trama (os mesmos de tools/teste_culturas.js e teste_comarcas.js) */
const SPOILER = [/cortad[ao]s? em dez/i, /dez pedaços/i, /dez partes/i, /dez fragmentos/i, /primeiro mundo/i, /mundo anterior/i, /mundo de antes/i, /sustent\w* o mundo/i, /seguram o mundo/i, /segura o mundo/i, /adaga do primeiro corte/i, /morte una foi/i, /quatro de nós/i];
const SEM_ACENTO = /\b(nao|voce|voces|entao|tambem|ja|ate|sao|esta|estao)\b/;
const achaSegredo = (t, lista) => (lista || SEGREDO).concat(SPOILER).find(rx => rx.test(String(t)));

const F = ev('GUIA.F');
const listas = ev('GUIA.listas()');
const texto = e => (typeof e === 'string' ? e : e && e.t) || '';
const POS = /^(pos|queda|juizo|fim)(\.|$)/;

/* ---------- 1a. o banco antes da revelação ---------- */
let nPre = 0, nTotal = 0;
const vistas = new Map();
for (const [cam, lista] of listas) {
  for (const e of lista) {
    const t = texto(e);
    nTotal++;
    ok(typeof t === 'string' && t.trim().length > 1, `fala vazia em ${cam}`);
    ok(!SEM_ACENTO.test(t.replace(/\{[^}]*\}/g, '')), `palavra sem acento em ${cam}: ${t.slice(0, 60)}`);
    const k = t.trim();
    if (!/^(combate\.quem)/.test(cam) && !/^(juizo)/.test(cam)) { ok(!vistas.has(k), `fala repetida em ${cam} e ${vistas.get(k)}: ${t.slice(0, 50)}`); vistas.set(k, cam); }
    if (POS.test(cam)) continue;
    nPre++;
    const rx = achaSegredo(t);
    ok(!rx, `segredo antes da revelação em ${cam} (${rx}): ${t.slice(0, 80)}`);
  }
}
console.log(`Banco: ${nTotal} falas (${nPre} de antes da revelação, ${nTotal - nPre} de depois e do fim).`);
ok(nTotal >= 600, `banco grande (${nTotal} >= 600)`);

/* ---------- 2. variedade por contexto ---------- */
const tam = cam => ev(`GUIA.linhas(${JSON.stringify(cam)}).length`);
const minimo = (cam, n) => ok(tam(cam) >= n, `variedade: ${cam} tem ${tam(cam)} (mínimo ${n})`);
minimo('gesto', 15);
for (const t of ['sabedoria', 'duvida', 'ironia']) minimo('fecho.' + t, 8);
const PRIOR = ev('GUIA.PRIORIDADE');
for (const tg of PRIOR) minimo('op.' + tg, ['luta', 'cruel', 'seguir', 'imp_morto', 'labia', 'falar', 'piedade'].includes(tg) ? 5 : 2);
for (const k of ['imp_morto', 'imp_outro', 'asp_acolhido', 'cruel', 'fogo', 'rezar']) minimo('puxa.' + k, 3);
for (const k of ['puxa', 'trama', 'trono', 'morte', 'pessoal', 'luz']) minimo('aparte.' + k, 4);
minimo('aparte.estrada', 8);
const REINOS7 = ['ferro', 'memoria', 'vida', 'veu', 'jade', 'marca', 'limiar'];
for (const r of REINOS7) { minimo(`aparte.reino.${r}`, 4); minimo(`chegada.reino.${r}.entra`, 4); minimo(`chegada.reino.${r}.volta`, 3); minimo(`chegada.sai.${r}`, 3); }
for (const r of ['ferro', 'memoria', 'vida', 'veu']) minimo('chegada.caiu.' + r, 3);
for (const e of ['ceu', 'alto', 'interior', 'subsolo', 'abismo']) minimo('chegada.estrato.' + e, 4);
for (const c of ev('Object.keys(REINOS_BAIXO.cidades)')) minimo('chegada.cidade.' + c, 3);
for (const t of ev('[...new Set(Object.values(LOCAIS).map(l => l.capital ? "capital" : l.tipo || "vila"))]')) minimo('chegada.tipo.' + t, 3);
minimo('memoria', 30);
for (const k of ['inicio', 'mortos', 'gente', 'fera', 'chefe', 'aspecto', 'imperador', 'ferido']) minimo('combate.' + k, 4);
minimo('combate.rodada', 10); minimo('combate.quem', 6);
minimo('mesa.chamada', 10);
for (const k of ev('GUIA.ASSUNTOS.map(a => a[0])')) minimo('mesa.' + k, 3);
minimo('mesa.combate', 3);
minimo('pos.gesto', 5); minimo('pos.fecho', 6); minimo('pos.aparte', 8); minimo('pos.chegada', 6); minimo('pos.combate', 5); minimo('pos.serafim', 6); minimo('pos.mesa.chamada', 5); minimo('pos.memoria', 5);
for (const k of ['recusada', 'junto', 'pacto', 'mao', 'nomeada', 'apagada', 'nunca']) { minimo('queda.' + k, 1); minimo('juizo.' + k, 1); minimo('fim.' + k, 1); }
/* cada lugar com fala própria existe */
for (const id of Object.keys(F.chegada.lugar)) ok(ev(`!!LOCAIS[${JSON.stringify(id)}]`), `chegada.lugar.${id}: o lugar existe`);
/* as falas condicionadas: memória com condição e lugar */
for (const e of F.memoria.concat(F.pos.memoria)) ok(e && (e.se || e.x) && Array.isArray(e.onde) && e.onde.length, `memória com condição e onde: ${texto(e).slice(0, 40)}`);

/* ---------- preparo ---------- */
const novo = (n = 3, nivel = 5) => ev(`(() => { const hs = []; for (let i = 0; i < ${n}; i++) hs.push(CRI.aleatorio()); novoJogo(hs, { nome: 'teste da Guia' }); hs.forEach(h => autoNivel(h, ${nivel})); G.flags.prologo_fim = true; G.flags.guia_conhecida = true; return G.id; })()`);
novo();
/* sorteio forçado (sempre fala) e devolvido */
ev('GUIA._rnd0 = GUIA.rnd');
const forcar = v => ev(v === null ? 'GUIA.rnd = GUIA._rnd0' : `GUIA.rnd = () => ${v}`);

/* ---------- 1b e 3. todas as cenas, todos os nós ---------- */
const cenas = ev('Object.keys(C.cenas).filter(id => !id.startsWith("_"))');
let nNos = 0, nFalas = 0, nBotao = 0, nUma = 0;
const nosDe = id => ev(`Object.keys(C.cenas[${JSON.stringify(id)}].nos)`);
function percorrer(revelada) {
  ev(`G.flags.guia_revelada = ${revelada}`);
  for (const id of cenas) {
    for (const no of nosDe(id)) {
      nNos++;
      const r = ev(`(() => {
        G.cena = { id: ${JSON.stringify(id)}, no: ${JSON.stringify(no)}, dono: H.grupo()[0].id, ator: H.grupo()[0].id, msgs: [], msgsNext: [] };
        const s = GUIA.st(); s.tick = (s.tick || 0) + 10; s.no = null;
        const vis = GUIA.visiveis().length;
        const antes = JSON.stringify(CENA.opcoes().map(o => o.i));
        const pode = GUIA.podeFalarNaCena();
        const bloco = GUIA.blocoCena();
        const html = UI.htmlCena();
        const depois = JSON.stringify(CENA.opcoes().map(o => o.i));
        let c = null, a = null;
        if (pode) { c = GUIA.conselho(); a = GUIA.aparte(); }
        const iOp = html.lastIndexOf('<div class="opcoes">'), iG = html.indexOf('guia-');
        return { vis, pode, bloco, temNoHtml: iG >= 0, antesDasOpcoes: iG < 0 || iG < iOp, mesmas: antes === depois, c: c && (c.gesto + ' ' + c.fala), a: a && (a.gesto + ' ' + a.fala) };
      })()`);
      if (r.vis < 2) {
        nUma++;
        ok(!r.pode && !r.bloco && !r.temNoHtml, `nó com ${r.vis} opção visível sem fala da Guia: ${id}.${no}`);
      }
      if (r.bloco) { nFalas++; if (/guia-btn/.test(r.bloco)) nBotao++; ok(r.vis >= 2, `fala só com 2+ opções: ${id}.${no}`); }
      ok(r.antesDasOpcoes, `a fala fica fora das opções: ${id}.${no}`);
      ok(r.mesmas, `a Guia não muda as opções: ${id}.${no}`);
      if (/^guia_|^ser_epilogo$/.test(id)) ok(!r.pode, `ela não comenta a própria cena nem o epílogo: ${id}.${no}`);
      if (!revelada) for (const t of [r.c, r.a, r.bloco]) if (t) { const rx = achaSegredo(t); ok(!rx, `segredo num texto gerado em ${id}.${no} (${rx}): ${String(t).slice(0, 90)}`); }
    }
  }
  ev('G.cena = null');
}
forcar(0);
percorrer(false);
const nNosPre = nNos;
percorrer(true);
console.log(`Cenas: ${cenas.length} cenas, ${nNosPre} nós por passada; ${nUma} nós com menos de 2 opções visíveis (sem fala); ${nFalas} blocos (${nBotao} com o botão).`);
forcar(null);

/* nó de teste com uma opção só e com uma opção escondida */
ev(`C.cenas.tg_guia_um = { id: 'tg_guia_um', t: 'Teste', nos: {
  ini: { txt: 'x', op: [{ t: 'Matar o Imperador', fx: [{ imp: 'ferro', v: 'morto' }, { trevas: 2 }], fim: true }] },
  esc: { txt: 'x', op: [{ t: 'Lutar', luta: { inim: [['inquieto', 1]], ok: 'ini' } }, { t: 'Escondida', se: { flag: 'nunca_tg' }, mostrar: 'não dá', fim: true }] },
  dois: { txt: 'x', op: [{ t: 'Matar o Imperador', fx: [{ imp: 'ferro', v: 'morto' }], fim: true }, { t: 'Coroar alguém', fx: [{ imp: 'ferro', v: 'coroado' }], fim: true }] } } }`);
forcar(0);
for (const no of ['ini', 'esc']) {
  const r = ev(`(() => { CENA.abrir('tg_guia_um.${no}'); const p = GUIA.podeFalarNaCena(); const pg = GUIA.perguntar(); const h = UI.htmlCena(); G.cena = null; return { p, pg: !!pg, h: h.includes('guia-') }; })()`);
  ok(!r.p && !r.pg && !r.h, `nó de teste "${no}" (uma opção visível): nem botão, nem conselho, nem aparte`);
}
const r2 = ev(`(() => { CENA.abrir('tg_guia_um.dois'); const h = UI.htmlCena(); const c = GUIA.perguntar(); const h2 = UI.htmlCena(); const ops = CENA.opcoes().length; G.cena = null; return { botao: h.includes('guia-btn') || h.includes('guia-aparte'), conselho: !!c && c.tipo === 'conselho', fala: h2.includes('g-conselho'), ops }; })()`);
ok(r2.botao && r2.conselho && r2.fala && r2.ops === 2, `nó de teste "dois": botão ou aparte, conselho ao perguntar, duas opções intactas (${JSON.stringify(r2)})`);
ev('delete C.cenas.tg_guia_um');
forcar(null);

/* sem repetir: a mesma lista não repete antes de acabar */
{
  const n = tam('fecho.ironia');
  const ids = ev(`(() => { const out = []; for (let i = 0; i < ${n}; i++) { const f = GUIA.pegar('fecho.ironia', 'rep' + i); out.push(f.id); GUIA.marcar(f); } return out; })()`);
  ok(new Set(ids).size === n, `sorteio sem repetir até a lista acabar (${new Set(ids).size}/${n})`);
  const prox = ev(`(() => { const f = GUIA.pegar('fecho.ironia', 'rep-fim'); return f && f.id; })()`);
  ok(prox && prox !== ids[ids.length - 1], 'depois de acabar, recomeça sem repetir a última');
}

/* ---------- 1c. chegadas pelo mapa (antes da revelação) ---------- */
novo();
forcar(0.1);
{
  const r = ev(`(() => {
    const out = []; const s = GUIA.st();
    const ids = Object.keys(LOCAIS).filter(id => !LOCAIS[id].din);
    for (const id of ids) {
      s.reino = null; s.dia = -9; s.aviso = null; delete s.ult['lug:' + id];
      GUIA.aoEntrar({ para: 'lug:' + id }); if (s.aviso) out.push(['lug:' + id, s.aviso.gesto + ' ' + s.aviso.fala]);
      for (const f of AMB.filhos('lug:' + id)) { s.aviso = null; GUIA.aoEntrar({ para: f }); if (s.aviso) out.push([f, s.aviso.gesto + ' ' + s.aviso.fala]); }
    }
    return out;
  })()`);
  let ruins = 0;
  for (const [id, t] of r) { const rx = achaSegredo(t); if (rx) { ruins++; ok(false, `segredo numa chegada a ${id} (${rx}): ${t.slice(0, 90)}`); } }
  ok(r.length > 100, `chegadas geradas pelo mapa (${r.length})`);
  console.log(`Chegadas: ${r.length} falas geradas pelo mapa e pelos estratos, ${ruins} com segredo.`);
  /* a fala aparece na tela do lugar, depois da descrição, e some ao sair */
  const tela = ev(`(() => { G.cena = null; G.combate = null; const s = GUIA.st(); s.aviso = null; s.reino = null; G.local = 'ferrumgard'; AMB.mover('lug:vau_lapides'); AMB.mover('lug:ferrumgard'); const tem = !!s.aviso; UI.aba = 'local'; const h = UI.htmlLocal(); const i = h.indexOf('guia-aparte'), d = h.indexOf('<p class="desc">'); return { tem, h: i >= 0, depois: i > d }; })()`);
  ok(tela.tem && tela.h && tela.depois, `chegada a Ferro: a fala aparece depois da descrição do lugar (${JSON.stringify(tela)})`);
}
forcar(null);

/* ---------- 1d. combate e mesa (antes da revelação) ---------- */
novo();
forcar(0);
{
  const lutas = [['inquieto', 3], ['juramentado', 2], ['lobo_atroz', 2], ['asp_guerra', 1], ['imp_ferro', 1], ['troll', 1]];
  const linhas = [];
  for (const l of lutas) {
    const r = ev(`(() => { if (!BEST[${JSON.stringify(l[0])}]) return null; CB.iniciar({ inim: [${JSON.stringify(l)}], titulo: 't' }); const st = G.combate; for (let i = 0; i < 6; i++) { st.rodada += 2; GUIA.falaLuta(st, 'rodada'); } const ls = st.log.filter(x => x.k === 'guia').map(x => x.t); G.combate = null; CB.st = null; return ls; })()`);
    if (r) linhas.push(...r);
  }
  ok(linhas.length >= 6, `falas no log de combate (${linhas.length})`);
  for (const t of linhas) { const rx = achaSegredo(t); ok(!rx, `segredo no combate (${rx}): ${t}`); ok(/^A Guia, /.test(t), `formato da fala de combate: ${t.slice(0, 40)}`); }
  const mec = ev(`(() => { CB.iniciar({ inim: [['inquieto', 2]], titulo: 't' }); const st = G.combate; const antes = JSON.stringify(st.inim.map(m => [m.pv, m.ca, m.conds.length])) + JSON.stringify(H.grupo().map(h => [h.pv, (h.conds || []).length])); for (let i = 0; i < 6; i++) { st.rodada += 2; GUIA.falaLuta(st, 'rodada'); } const depois = JSON.stringify(st.inim.map(m => [m.pv, m.ca, m.conds.length])) + JSON.stringify(H.grupo().map(h => [h.pv, (h.conds || []).length])); G.combate = null; CB.st = null; return antes === depois; })()`);
  ok(mec, 'no combate ela só fala: nada muda em PV, CA ou condições');
}
{
  const frases = ['Guia, quem é você?', 'guia, o que acha?', 'Guia, para onde vamos?', 'Guia você é uma deusa?', 'Obrigado, Guia', 'Cala a boca, guia', 'Guia, e essa lanterna?', 'Guia, cadê a sua sombra?', 'Irma, qual o seu nome?', 'Guia, você tem medo da morte?', 'oi guia', 'guia kkkk', 'Guia, quantos anos você tem?', 'Guia, por que anda descalça?', 'ei Guia', 'Guia, os deuses existem?'];
  const r = ev(`(() => { const h = H.grupo()[0]; G.mesa = []; const out = []; for (const f of ${JSON.stringify(frases)}) { MESA.interpretar(f, h.id, 'ic'); } return G.mesa.filter(m => m.modo === 'guia').map(m => m.txt); })()`);
  ok(r.length === frases.length, `a mesa: ela responde quando chamam pelo nome (${r.length}/${frases.length})`);
  for (const t of r) { const rx = achaSegredo(t); ok(!rx, `segredo na mesa (${rx}): ${t}`); }
  const nao = ev(`(() => { const h = H.grupo()[0]; G.mesa = []; MESA.interpretar('vamos pela estrada do norte', h.id, 'ic'); MESA.interpretar('/r 1d20', h.id, 'ic'); return G.mesa.filter(m => m.modo === 'guia').length; })()`);
  ok(nao === 0, 'a mesa: sem o nome dela, ela fica calada');
  const html = ev(`(() => { const m = G.mesa[0] || { id: 'x', t: Date.now(), modo: 'guia', txt: 'teste' }; return MESA.htmlMsg(Object.assign({}, m, { modo: 'guia', txt: 'teste' })); })()`);
  ok(/m-guia/.test(html) && /A Guia/.test(html), 'a mesa desenha a fala dela com nome próprio');
}
forcar(null);

/* ---------- 1e. as cenas do arco antes da revelação e o extra em ser_queda ---------- */
{
  const PRE = ['guia_encontro', 'guia_encontro_estrada', 'guia_ferro', 'guia_memoria', 'guia_vida', 'guia_veu', 'guia_jade', 'guia_pedido', 'guia_pista'];
  for (const id of PRE) {
    const ts = ev(`(() => { const c = C.cenas[${JSON.stringify(id)}]; const out = [c.t]; for (const n of Object.values(c.nos)) { out.push(...[].concat(n.txt)); for (const e of n.extra || []) out.push(...[].concat(e.txt)); for (const o of n.op || []) out.push(o.t, o.mostrar || ''); } return out; })()`);
    ok(ts.length > 3, `cena do arco existe: ${id}`);
    for (const t of ts) { const rx = achaSegredo(t, SEGREDO_CENA); ok(!rx, `segredo na cena ${id} (${rx}): ${String(t).slice(0, 80)}`); }
  }
  const ex = ev(`C.cenas.ser_queda.nos.ini.extra.filter(e => JSON.stringify(e.se || {}).includes('guia_')).map(e => e.txt)`);
  ok(ex.length === 1, 'ser_queda tem o extra da Guia');
  for (const t of ex) ok(!achaSegredo(t), `extra de ser_queda sem segredo: ${t}`);
  /* a revelação diz o segredo, inteiro */
  const rev = ev(`JSON.stringify(C.cenas.guia_revelacao.nos)`);
  ok(/Irmã/.test(rev) && /Seraphim/.test(rev) && /primeira coisa que ele enterrou|caí primeiro/.test(rev), 'a revelação diz quem ela é (Irmã, primeira filha do Seraphim)');
  const dec = ev(`C.cenas.guia_revelacao.nos.quer.op.length`);
  ok(dec >= 4, `escolhas sobre ela na revelação (${dec})`);
}

/* ---------- 4. fluxo ---------- */
{
  /* encontro logo depois do prólogo */
  novo(); ev('delete G.flags.guia_conhecida; G.cena = null');
  const enc = ev(`(() => { FLUXO.gatilhos(); return G.cena && G.cena.id; })()`);
  ok(enc === 'guia_encontro', `o encontro dispara depois do prólogo (${enc})`);
  ev('G.cena = null');
  /* antes do encontro, ela não fala */
  ev('delete G.flags.guia_conhecida');
  ok(!ev('GUIA.presente()'), 'antes do encontro ela não está');
  /* os quatro Pilares: ser_queda primeiro, a revelação logo depois */
  novo(); ev(`Object.keys(G.imperadores).forEach(k => G.imperadores[k] = 'morto'); G.cena = null`);
  /* os gatilhos disparam um por cena; a ordem conta (os da trama, que numa partida real já teriam passado, vêm antes) */
  const seq = ev(`(() => { const out = []; for (let i = 0; i < 20; i++) { G.cena = null; if (!FLUXO.gatilhos()) break; out.push(G.cena.id); } G.cena = null; return out; })()`);
  const iq = seq.indexOf('ser_queda'), ir = seq.indexOf('guia_revelacao');
  ok(iq >= 0 && ir > iq, `depois dos quatro Pilares: ser_queda e então a revelação (${seq.join(', ')})`);
  ok(ev('GUIA.revelada()'), 'a revelação marca guia_revelada');
  /* as escolhas e a API do fim */
  for (const [flags, esc] of [[['guia_recusada', 'guia_partiu'], 'recusada'], [['guia_junto'], 'junto'], [['guia_pacto'], 'pacto'], [['guia_mao'], 'mao'], [['guia_nomeada'], 'nomeada'], [['guia_lanterna_apagada', 'guia_junto'], 'apagada']]) {
    const r = ev(`(() => { for (const f of ['guia_recusada','guia_partiu','guia_junto','guia_pacto','guia_mao','guia_nomeada','guia_lanterna_apagada']) delete G.flags[f]; for (const f of ${JSON.stringify(flags)}) G.flags[f] = true; return { e: GUIA.estado(), q: GUIA.queda(), j: GUIA.fraseJuizo() }; })()`);
    ok(r.e.escolha === esc && r.e.revelada && r.q.length > 40 && r.j.length > 10, `API do fim com "${esc}": ${JSON.stringify(r.e)}`);
    ok(r.e.comGrupo === (esc !== 'recusada'), `comGrupo em "${esc}"`);
    ok(r.e.perdoada === (esc === 'mao' || esc === 'nomeada'), `perdoada em "${esc}"`);
  }
  const vazio = ev(`(() => { delete G.flags.guia_conhecida; return [GUIA.queda(), GUIA.fraseJuizo(), GUIA.estado().conhecida]; })()`);
  ok(vazio[0] === '' && vazio[1] === '' && vazio[2] === false, 'sem conhecê-la, a API do fim fica vazia');
  /* o ser_trono mostra onde ela está */
  ev(`G.flags.guia_conhecida = true; G.flags.guia_revelada = true; G.flags.guia_junto = true; delete G.flags.guia_partiu`);
  const tr = ev(`(() => { CENA.abrir('ser_trono'); const h = UI.htmlCena(); G.cena = null; return /primeiro sulco/.test(h); })()`);
  ok(tr, 'no Púlpito, a Guia sobe até o primeiro sulco');
  /* depois da revelação, fala aberta */
  forcar(0);
  const pos = ev(`(() => { G.flags.guia_revelada = true; CENA.abrir('ser_trono'); const c = GUIA.perguntar(); G.cena = null; return c && c.fala; })()`);
  ok(pos && pos.length > 20, 'depois da revelação ela ainda aconselha');
  forcar(null);
  /* o final fora do caminho do Seraphim ganha um parágrafo dela */
  novo(); ev(`G.flags.guia_revelada = true; G.flags.guia_limiar = true; G.flags.guia_mao = true; G.final = 'h_final_renascer'`);
  ok(/<h3>A Guia<\/h3>/.test(ev('FINAL.epilogos()')), 'o epílogo de outro final fala dela');
  ev(`G.flags.ser_desceu = true`);
  ok(!/<h3>A Guia<\/h3>/.test(ev('FINAL.epilogos()')), 'no caminho do Seraphim, o epílogo dela fica com o fim novo');
  /* save: G.guia é JSON puro */
  ok(ev(`(() => { try { return !!JSON.parse(JSON.stringify(G.guia || {})); } catch (e) { return false; } })()`), 'G.guia sobrevive a JSON');
}

console.log(falhas ? `\n${falhas} falha(s), ${oks} ok.` : `\nOK — ${oks} verificações.`);
process.exit(falhas ? 1 : 0);
