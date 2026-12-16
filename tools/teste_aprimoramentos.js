#!/usr/bin/env node
/* Teste dos aprimoramentos de classe e do que faltava do SRD 5.1 (js/aprimoramentos.js).
   Cobre: toda classe tem 2 ou 3 opções nos níveis 3, 6 e 9 (em qualquer caminho de escolhas); a escolha é aplicada e
   gravada; saves antigos recebem a escolha pendente (ficha e subida de nível); as características do SRD que faltavam;
   e o equilíbrio (com e sem aprimoramentos, nas lutas orçadas do GER, em jornadas de três lutas).
   Uso: node tools/teste_aprimoramentos.js [--rep N] [--classe-rep N] [--sem-equilibrio] [--niveis 3,6,9] */
'use strict';
const fs = require('fs');
const path = require('path');
const { carregarJogo } = require('./sonda');

const args = process.argv.slice(2);
const arg = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const J = carregarJogo();
const ev = s => J.ev(s);
const R = ev(`({ SRD, BEST, CB, CBUI, H, U, UI, NEC, APR, CRI, GER, FICHA, NIVEL, ACOES2, Salvar, novoJogo, autoNivel, prepararHeroi,
  descansoCurto: (...a) => descansoCurto(...a), descansoLongo: (...a) => descansoLongo(...a), recursosMax: h => recursosMax(h), espacosMax: h => espacosMax(h),
  get G() { return G; }, set G(v) { G = v; } })`);
R.novoJogo([R.CRI.aleatorio()], { nome: 'aquecer' });

let falhas = 0, checks = 0;
const ok = (c, msg) => { checks++; if (!c) { falhas++; console.log('FALHA:', msg); } };
const tenta = (rot, fn) => { try { return fn(); } catch (e) { falhas++; console.log(`EXCEÇÃO em ${rot}: ${String(e.stack).split('\n').slice(0, 6).join(' | ')}`); return undefined; } };
const secao = t => console.log(`\n== ${t} ==`);
const CLASSES = Object.keys(R.SRD.classes);
const clone = x => JSON.parse(JSON.stringify(x));

/* ---------- ajudantes ---------- */
function heroi(classe, nivel) {
  for (let i = 0; i < 6000; i++) {
    const h = R.CRI.aleatorio();
    if (classe && h.classe !== classe) continue;
    if (!classe && h.classe === 'necromante' && Math.random() < 0.5) continue;
    if (h.classe === 'necromante') h.truques = h.truques && h.truques.length ? h.truques : ['toque_arrepiante', 'raio_gelo'];
    if (nivel > 1) R.autoNivel(h, nivel);
    R.prepararHeroi(h);
    return h;
  }
  throw new Error('não saiu a classe ' + classe);
}
function noJogo(hs) { R.novoJogo(hs, { nome: 'teste aprimoramentos' }); R.G.flags.prologo_fim = true; return R.G.herois; }

/* ---------- 1. estrutura ---------- */
secao('Estrutura');
tenta('estrutura', () => {
  for (const cls of CLASSES) {
    const ts = R.APR.TRILHAS[cls];
    ok(Array.isArray(ts) && ts.length >= 2 && ts.length <= 3, `${cls}: 2 ou 3 trilhas`);
    if (!ts) continue;
    for (const t of ts) ok(t.n && t.d && !/\b(nao|voce|tambem|ate)\b/.test(t.n + t.d), `${cls}.${t.id}: nome e texto em pt-BR`);
    /* todos os caminhos de escolha: em cada marco, 2 ou 3 opções */
    const h = { classe: cls, nivel: 10, apr: {} };
    let caminhos = 0, ruins = 0;
    for (const a of R.APR.opcoes(h, 3)) {
      for (const b of R.APR.opcoes(Object.assign({}, h, { apr: { 3: a.v } }), 6)) {
        const o9 = R.APR.opcoes(Object.assign({}, h, { apr: { 3: a.v, 6: b.v } }), 9);
        caminhos++;
        if (o9.length < 2 || o9.length > 3) ruins++;
      }
    }
    const o3 = R.APR.opcoes(h, 3).length;
    const o6 = Math.min(...R.APR.opcoes(h, 3).map(a => R.APR.opcoes(Object.assign({}, h, { apr: { 3: a.v } }), 6).length));
    ok(o3 >= 2 && o3 <= 3 && o6 >= 2 && ruins === 0, `${cls}: opções em 3/6/9 sempre entre 2 e 3 (3º: ${o3}, 6º: mín ${o6}, ${caminhos} caminhos até o 9º, ${ruins} ruins)`);
  }
  /* termos proibidos (a mesma lista do validador) */
  const val = fs.readFileSync(path.join(__dirname, 'validar.js'), 'utf8');
  const lista = (val.match(/const PROIBIDOS = \[([\s\S]*?)\];/) || [])[1] || '';
  const proib = [...lista.matchAll(/'([^']+)'/g)].map(m => m[1]);
  const fonte = fs.readFileSync(path.join(__dirname, '..', 'js', 'aprimoramentos.js'), 'utf8');
  ok(proib.length > 10 && !proib.some(p => fonte.includes(p)), 'nenhum termo proibido nos aprimoramentos');
  /* a necromante continua sem chefes, Aspectos, Imperadores e crianças */
  ok(R.NEC.TETO[10] === 8 && R.NEC.PROIBIDOS.includes('s_recruta') && R.NEC.NUNCA.includes('aspecto'), 'TETO, NUNCA e PROIBIDOS da necromante intocados');
});

/* ---------- 2. a escolha é aplicada e gravada ---------- */
secao('Aplicação');
tenta('aplicação', () => {
  const efeitos = [];
  for (const cls of CLASSES) {
    const base = heroi(cls, 9);
    for (const t of R.APR.TRILHAS[cls] || []) {
      const marco = Math.max(3, t.min || 0);
      const sem = clone(base); sem.apr = {};
      const com = clone(base); com.apr = {};
      noJogo([sem, com]);
      const a = R.G.herois[0], b = R.G.herois[1];
      const okA = R.APR.aplicar(b, 'a' + marco, t.id);
      ok(okA && b.apr[marco] === t.id, `${cls}.${t.id}: aplicada no ${marco}º`);
      const ra = R.recursosMax(a), rb = R.recursosMax(b);
      const dif = [];
      for (const k of Object.keys(rb)) if (rb[k] !== ra[k]) dif.push(`${k} ${ra[k]}→${rb[k]}`);
      const ea = R.espacosMax(a), eb = R.espacosMax(b);
      if ((eb[0] || 0) !== (ea[0] || 0)) dif.push(`1º círculo ${ea[0]}→${eb[0]}`);
      if (R.H.pvMax(b) !== R.H.pvMax(a)) dif.push(`PV ${R.H.pvMax(a)}→${R.H.pvMax(b)}`);
      if (R.H.ca(b) !== R.H.ca(a)) dif.push(`CA ${R.H.ca(a)}→${R.H.ca(b)}`);
      for (const at of ['for', 'con']) if (R.H.svBonus(b, at) !== R.H.svBonus(a, at)) dif.push(`sv ${at} +${R.H.svBonus(b, at) - R.H.svBonus(a, at)}`);
      for (const p of ['furtividade', 'prestidigitacao']) if (R.H.periciaBonus(b, p) !== R.H.periciaBonus(a, p)) dif.push(`${p} +${R.H.periciaBonus(b, p) - R.H.periciaBonus(a, p)}`);
      if (cls === 'necromante') {
        if (R.NEC.orcamento(b) !== R.NEC.orcamento(a)) dif.push(`orçamento ${R.NEC.orcamento(a)}→${R.NEC.orcamento(b)}`);
        if (R.NEC.bonus(b) !== R.NEC.bonus(a)) dif.push(`colheita ${R.U.sinal(R.NEC.bonus(a))}→${R.U.sinal(R.NEC.bonus(b))}`);
        const pa = R.NEC.pvSombra(R.BEST.srd_cavaleiro, a), pb = R.NEC.pvSombra(R.BEST.srd_cavaleiro, b);
        if (pa !== pb) dif.push(`PV da sombra de cavaleiro ${pa}→${pb}`);
      }
      efeitos.push(`${cls}.${t.id}: ${dif.join(', ') || '(efeito em combate)'}`);
      const soCombate = ['rosnado', 'cancao', 'vida', 'expulsar', 'fera', 'mao', 'corpo', 'aura', 'marca', 'colosso', 'golpe', 'rajada', 'bencao', 'truques', 'recuperacao'];
      if (!soCombate.includes(t.id)) ok(dif.length > 0, `${cls}.${t.id}: o efeito aparece na ficha (${dif.join(', ') || 'nada'})`);
      /* aparece na ficha */
      ok(R.FICHA.html(b, {}).includes(t.n), `${cls}.${t.id}: a ficha mostra "${t.n}"`);
    }
  }
  console.log('  ' + efeitos.join('\n  '));
  /* a necromante: "+1 sombra em campo" só no 9º, e "+10% de PV" nas sombras já guardadas */
  const n9 = heroi('necromante', 9);
  noJogo([n9]);
  const nec = R.G.herois[0];
  nec.apr = {};
  const campo0 = R.NEC.campoMax(nec), orc0 = R.NEC.orcamento(nec);
  R.APR.aplicar(nec, 'a3', 'procissao');
  ok(R.NEC.orcamento(nec) === orc0 + 1 && R.NEC.campoMax(nec) === campo0, 'Procissão no 3º: +1 ND guardado, campo igual');
  R.APR.aplicar(nec, 'a9', 'procissao');
  ok(R.NEC.campoMax(nec) === campo0 + 1 && R.NEC.orcamento(nec) === orc0 + 1, 'Procissão no 9º: +1 sombra em campo');
  ok(R.NEC.teto(nec) === R.NEC.TETO[9], 'o teto da colheita não muda');
  const s = R.NEC.darSombra(nec, 'srd_cavaleiro', 'Aldren');
  const pv0 = s.pvMax;
  ok(R.APR.aplicar(nec, 'a6', 'firmes') && s.pvMax === Math.floor(R.BEST.srd_cavaleiro.pv * 0.5 * 1.1), `Sombras mais Firmes: a sombra já guardada cresce (${pv0}→${s.pvMax})`);
  ok(!R.APR.aplicar(nec, 'a6', 'colheita'), 'não dá para escolher de novo no mesmo marco');
  /* gravar e abrir */
  R.Salvar.gravar();
  ok(R.Salvar.importar(R.Salvar.exportar()), 'importar o save');
  const n2 = R.G.herois.find(h => h.classe === 'necromante');
  ok(n2 && n2.apr && n2.apr[3] === 'procissao' && n2.apr[6] === 'firmes' && n2.apr[9] === 'procissao', 'as escolhas sobrevivem ao save');
  ok(R.NEC.campoMax(n2) === campo0 + 1, 'e continuam valendo depois de abrir');
});

/* ---------- 3. saves antigos e a tela de subida de nível ---------- */
secao('Saves antigos');
tenta('saves antigos', () => {
  const b = heroi('barbaro', 8);
  delete b.apr;
  noJogo([b]);
  const h = R.G.herois[0];
  /* abrir um save antigo (sem h.apr) não quebra nada */
  const velho = clone(R.G);
  ok(R.Salvar.abrir(velho), 'abrir save sem aprimoramentos');
  const hv = R.G.herois[0];
  const p = R.APR.pendentes(hv, hv.nivel);
  ok(p.map(x => x.chave).join(',') === 'a3,a6', `herói do 8º sem escolhas: pendentes 3º e 6º (${p.map(x => x.chave).join(',')})`);
  const ficha = R.FICHA.html(hv, {});
  ok(ficha.includes('Escolha pendente') && (ficha.match(/data-a="apr_ficha"/g) || []).length >= 4, 'a ficha mostra a escolha pendente, com as opções');
  R.ACOES2.apr_ficha(`${hv.id}:a3:${p[0].ops[0].v}`);
  ok(hv.apr[3] === p[0].ops[0].v, 'escolher na ficha grava na hora');
  ok(R.APR.pendentes(hv, hv.nivel).length === 1, 'sobra uma pendente');
  /* subir de nível com a pendente do 6º e a nova do 9º */
  hv.xp = R.SRD.XP[hv.nivel];
  R.NIVEL.abrir(hv);
  let html = R.NIVEL.html();
  ok(html.includes('Aprimoramento do 6º nível') && html.includes('Aprimoramento do 9º nível'), 'a tela de nível mostra a pendente e a nova');
  ok(/disabled/.test(html.split('data-a="nv_ok"')[1].slice(0, 20)) && /Aprimoramento/.test(R.NIVEL.falta() || ''), 'sem escolher, não confirma');
  const o6 = R.APR.pendentes(hv, 9, {}).find(x => x.chave === 'a6').ops;
  ok(o6.length >= 2, 'pelo menos duas opções no 6º');
  R.ACOES2.apr_nv(`a6:${o6[0].v}`);
  const o9 = R.APR.pendentes(hv, 9, R.UI.nv.esc.apr).find(x => x.chave === 'a9').ops;
  ok(o9.length >= 2, `pelo menos duas opções no 9º (${o9.length})`);
  R.ACOES2.apr_nv(`a9:${o9[0].v}`);
  ok(!R.NIVEL.falta(), 'com tudo escolhido, confirma: ' + (R.NIVEL.falta() || 'ok'));
  R.NIVEL.confirmar();
  ok(hv.nivel === 9 && hv.apr[6] === o6[0].v && hv.apr[9] === o9[0].v && !R.APR.pendentes(hv, 9).length, 'subiu ao 9º com as escolhas gravadas');
  ok(R.FICHA.html(hv, {}).includes('Aprimoramentos e escolhas') && !R.FICHA.html(hv, {}).includes('Escolha pendente'), 'a ficha lista as escolhas e não tem mais pendência');
  void h;
  /* escolhas do SRD em saves antigos */
  const casos = [['druida', 4, ['dru_terra', 'truque']], ['bardo', 7, ['bdo_seg6']], ['patrulheiro', 6, ['pat_inim6']]];
  for (const [cls, nv, esperadas] of casos) {
    const x = heroi(cls, nv);
    delete x.apr; delete x.srdEsc;
    if (cls === 'druida') x.truques = x.truques.slice(0, 2);
    noJogo([x]);
    const hx = R.G.herois[0];
    const ch = R.APR.pendentes(hx, hx.nivel).map(q => q.chave);
    ok(esperadas.every(e => ch.includes(e)), `${cls} ${nv}º de save antigo: pendentes ${ch.join(', ')}`);
    ok(R.APR.pendentes(hx, hx.nivel).every(q => q.ops.length >= 2), `${cls}: toda pendência tem pelo menos duas opções`);
    R.APR.autoEscolher(hx);
    ok(!R.APR.temPendencia(hx), `${cls}: tudo resolvido`);
  }
  const bru = heroi('bruxo', 7);
  bru.pacto = 'tomo'; delete bru.srdEsc; delete bru.apr;
  noJogo([bru]);
  const ch = R.APR.pendentes(R.G.herois[0], 7).map(q => q.chave);
  ok(ch.includes('bru_inv5') && ch.includes('bru_inv7'), `bruxo do Tomo no 7º: duas invocações pendentes (${ch.join(', ')})`);
  R.APR.autoEscolher(R.G.herois[0]);
  const inv = R.G.herois[0].srdEsc;
  ok(inv.bru_inv5 && inv.bru_inv7 && inv.bru_inv5 !== inv.bru_inv7, 'invocações diferentes');
  const lam = heroi('bruxo', 7); lam.pacto = 'lamina'; delete lam.srdEsc;
  ok(!R.APR.pendentes(lam, 7).some(q => q.chave === 'bru_inv5'), 'com a Lâmina, a terceira invocação é a Lâmina Sedenta');
  /* heróis gerados e autoNivel não quebram com pendências */
  for (const cls of CLASSES) tenta('ficha ' + cls, () => R.FICHA.html(heroi(cls, 10), {}));
});

/* ---------- 4. o que faltava do SRD ---------- */
secao('SRD até o 10º');
tenta('srd', () => {
  const luta = (hs, inim) => { noJogo(hs); R.CB.iniciar({ inim, titulo: 'srd', semEscala: true }); return R.G.combate; };
  const vez = (h, lim = 60) => { let n = 0; while (!R.G.combate.fim && R.G.combate.aguardando !== h.id && n++ < lim) { const a = R.H.porId(R.G.combate.aguardando); if (!a) break; R.CB.executar(a, { id: 'fim' }); } return R.G.combate.aguardando === h.id && !R.G.combate.sombraVez; };
  /* Bárbaro 6: Fúria Irracional; 10: Presença Intimidante */
  let b = heroi('barbaro', 10);
  luta([b], [['srd_gigante_colina', 1]]);
  b = R.G.herois[0];
  if (vez(b)) {
    R.CB.executar(b, { id: 'furia' });
    ok(R.H.imuCond(b).has('amedrontado') && R.H.imuCond(b).has('dominado'), 'Fúria Irracional: imune a medo e domínio em fúria');
    ok(!R.CB.addCond(b, 'amedrontado', 2), 'em fúria, o medo não pega');
    ok(R.CB.acoes(b).some(a => a.id === 'apr_presenca'), 'Presença Intimidante no 10º');
    R.CB.executar(b, { id: 'apr_presenca', alvo: R.CB.inimAtivos()[0].uid });
    ok(R.G.combate.log.some(l => /fúria inteira/.test(l.t)), 'Presença Intimidante age');
  }
  R.G.combate = null; R.CB.st = null;
  /* Bardo 3: Palavras Cortantes; 6: Contraencanto */
  let bd = heroi('bardo', 6);
  const g1 = heroi('guerreiro', 6);
  luta([bd, g1], [['srd_gigante_colina', 1]]);
  bd = R.G.herois[0];
  let cort = 0;
  for (let i = 0; i < 300 && !cort; i++) { bd.rec.inspiracao = 3; R.G.combate.aprReacao = {}; R.CB.rolarAtaque(R.CB.inimAtivos()[0], R.G.herois[1], 4, {}); cort = R.G.combate.log.filter(l => /Palavras Cortantes/.test(l.t)).length; }
  ok(cort > 0, 'Palavras Cortantes corta um ataque que acertou por pouco');
  if (vez(bd)) {
    ok(R.CB.acoes(bd).some(a => a.id === 'apr_contraencanto'), 'Contraencanto no 6º');
    R.CB.executar(bd, { id: 'apr_contraencanto' });
    ok(R.CB.tem(bd, 'contraencanto') && R.CB.vantSv(R.G.herois[1], 'sab', { cond: 'amedrontado' }) && !R.CB.vantSv(R.G.herois[1], 'sab', {}), 'Contraencanto dá vantagem contra medo (e só contra medo e domínio)');
  }
  R.G.combate = null; R.CB.st = null;
  /* Druida: truque a mais e Magias do Círculo */
  const d1 = heroi('druida', 1);
  const op2 = ev('opcoesNivel')(d1);
  ok(op2.truques === 1, 'druida 1→2: um truque novo (Círculo da Terra)');
  const d5 = heroi('druida', 5);
  d5.srdEsc = { dru_terra: 'montanha' };
  ok(R.H.magiasDisponiveis(d5).includes('relampago') && !R.H.magiasDisponiveis(d5).includes('pele_pedra'), 'Montanha: Relâmpago no 5º, Pele de Pedra só no 7º');
  /* Mago: Recuperação Arcana no descanso curto */
  const m3 = heroi('mago', 3);
  noJogo([m3]);
  const mg = R.G.herois[0];
  mg.espacos = [0, 0];
  R.descansoCurto();
  ok(mg.espacos[1] === 1 && mg.rec.recuperacao === 0, `Recuperação Arcana: recupera um espaço de 2º no 3º nível (${mg.espacos.join('/')})`);
  R.descansoCurto();
  ok(mg.espacos[1] === 1, 'uma vez por descanso longo');
  const m1 = heroi('mago', 1);
  ok(R.recursosMax(m1).recuperacao === 1, 'Recuperação Arcana desde o 1º nível');
  /* Monge 3: Desviar Projéteis */
  let mo = heroi('monge', 3);
  luta([mo], [['esqueleto', 1]]);
  mo = R.G.herois[0];
  const esq = R.G.combate.inim[0];
  const arco = esq.ac.find(a => a.dist);
  let desv = 0;
  for (let i = 0; i < 60 && !desv; i++) { R.G.combate.aprReacao = {}; mo.pv = R.H.pvMax(mo); R.CB.usarAtaqueMonstro(esq, arco); desv = R.G.combate.log.filter(l => /Desviar Projéteis/.test(l.t)).length; }
  ok(desv > 0, 'Desviar Projéteis reduz um ataque à distância');
  R.G.combate = null; R.CB.st = null;
  /* Paladino 3: Expulsar o Profano */
  let pa = heroi('paladino', 3);
  luta([pa], [['esqueleto', 2]]);
  pa = R.G.herois[0];
  if (vez(pa)) {
    ok(R.CB.acoes(pa).some(a => a.id === 'apr_profano'), 'Expulsar o Profano contra mortos-vivos');
    R.CB.executar(pa, { id: 'apr_profano' });
    ok(pa.rec.canalizar === 0, 'gasta a Canalização');
  }
  ok(R.H.magiasDisponiveis(heroi('paladino', 5)).includes('restauracao_menor'), 'Magias do Juramento: Restauração Menor no 5º');
  R.G.combate = null; R.CB.st = null;
  /* Bruxo: Vigor Ínfero */
  let br = heroi('bruxo', 7);
  br.srdEsc = { bru_inv7: 'vigor' }; br.pvTemp = 0;
  luta([br], [['esqueleto', 1]]);
  br = R.G.herois[0];
  ok(br.pvTemp >= 5 || R.G.combate.log.some(l => /Vigor Ínfero/.test(l.t)), 'Vigor Ínfero: PV temporários no começo da luta');
  R.G.combate = null; R.CB.st = null;
  /* todas as classes, todas as trilhas: uma luta inteira sem exceção */
  for (const cls of CLASSES) {
    const hs = [heroi(cls, 9), heroi(null, 9)];
    for (const h of hs) { h.apr = {}; R.APR.autoEscolher(h); }
    tenta('luta ' + cls, () => { lutar(hs, [['srd_cavaleiro', 2], ['esqueleto', 2]]); });
    R.G.combate = null; R.CB.st = null;
  }
});

/* ---------- autoplay (o do smoke, mais a necromante e a Forma Selvagem) ---------- */
function autoTurno() {
  const st = R.G.combate;
  const h = R.H.porId(st.aguardando);
  const ids = R.CB.acoes(h).map(a => a.id);
  const inim = R.CB.inimAtivos();
  const alvo = inim[Math.floor(Math.random() * inim.length)];
  if (!alvo) return R.CB.executar(h, { id: 'fim' });
  if (h.classe === 'necromante' && !st.sombraVez) {
    if (ids.includes('nec_cortejo')) return R.CB.executar(h, { id: 'nec_cortejo' });
    if (ids.includes('nec_chamar')) return R.CB.executar(h, { id: 'nec_chamar', opc: {} });
    if (ids.includes('nec_apontar')) return R.CB.executar(h, { id: 'nec_apontar', alvo: alvo.uid });
  }
  if (ids.includes('ataque_extra')) return R.CB.executar(h, { id: 'ataque_extra', alvo: alvo.uid });
  if (ids.includes('furia')) return R.CB.executar(h, { id: 'furia' });
  if (ids.includes('forma') && Math.random() < 0.35) return R.CB.executar(h, { id: 'forma', opc: {} });
  const ferido = R.CB.heroisCB().filter(x => !x.caiuMorto && x.pv < R.H.pvMax(x) * 0.4).sort((a, b) => a.pv - b.pv)[0];
  const curas = st.sombraVez ? [] : R.H.magiasDisponiveis(h).filter(m => R.SRD.magias[m].tipo === 'cura' && R.CB.podeConjurar(h, m, !!R.SRD.magias[m].bonus).ok);
  if (ferido && curas.length) { const m = curas[0]; const sp = R.SRD.magias[m]; return R.CB.executar(h, { id: sp.bonus ? 'magia_bonus' : 'magia', magia: m, nivel: sp.nv, alvos: [ferido.id], alvo: ferido.id }); }
  if (ferido && ids.includes('maos')) return R.CB.executar(h, { id: 'maos', alvo: ferido.id });
  if (ids.includes('magia') && Math.random() < 0.8) {
    const dano = ['ataque', 'save', 'auto', 'dot', 'marca', 'invocar', 'sono', 'aura'];
    const ms = R.H.magiasDisponiveis(h).filter(m => dano.includes(R.SRD.magias[m].tipo) && R.CB.podeConjurar(h, m, false).ok);
    const lv = ms.filter(m => R.SRD.magias[m].nv > 0);
    const pool = lv.length && Math.random() < 0.6 ? lv : ms;
    if (pool.length) {
      const m = pool[Math.floor(Math.random() * pool.length)];
      const sp = R.SRD.magias[m];
      const nivel = sp.nv ? Math.max(sp.nv, ...R.CB.slotsLivres(h).map(s => s.nv)) : 0;
      return R.CB.executar(h, { id: 'magia', magia: m, nivel, alvos: [alvo.uid], alvo: alvo.uid });
    }
  }
  if (ids.includes('atacar')) return R.CB.executar(h, { id: 'atacar', alvo: alvo.uid, opc: { descuidado: h.classe === 'barbaro', destruicao: h.classe === 'paladino' && h.espacos && h.espacos[0] ? 1 : 0, atordoante: h.classe === 'monge' } });
  if (ids.includes('rajada')) return R.CB.executar(h, { id: 'rajada', alvo: alvo.uid });
  if (ids.includes('golpe_bonus')) return R.CB.executar(h, { id: 'golpe_bonus', alvo: alvo.uid });
  if (ids.includes('folego') && h.pv < R.H.pvMax(h) / 2) return R.CB.executar(h, { id: 'folego' });
  if (ids.includes('inspirar')) return R.CB.executar(h, { id: 'inspirar', alvo: R.H.grupo()[0].id });
  return R.CB.executar(h, { id: 'fim' });
}
/* dano causado na luta: por todo o grupo e por um herói (com as sombras dele) */
let DANO = null;
const dano0 = R.CB.dano;
R.CB.dano = function (alvo, valor, tipo, op) {
  const v = dano0.apply(this, arguments);
  try {
    const f = op && op.fonte;
    if (DANO && alvo && alvo.lado === 'inim' && f && v > 0) {
      const dono = R.CB.eHeroi(f) ? f.id : f.necSombra ? f.necSombra.dono : (f.lado === 'alia' ? '_aliado' : null);
      if (dono) { DANO.grupo += v; DANO.por[dono] = (DANO.por[dono] || 0) + v; }
    }
  } catch (e) { /* nada */ }
  return v;
};
function lutar(hs, inim, opts = {}) {
  if (hs) noJogo(hs);
  R.CB.iniciar(Object.assign({ inim, titulo: 'luta' }, opts));
  let n = 0;
  while (!R.G.combate.fim && n++ < 4000) {
    if (!R.G.combate.aguardando) { falhas++; console.log('combate travado sem ninguém aguardando'); break; }
    tenta('turno', autoTurno);
  }
  ok(R.G.combate.fim, 'combate terminou');
  return { fim: R.G.combate.fim, rodadas: R.G.combate.rodada };
}

/* ---------- 5. equilíbrio ---------- */
/* gerador com semente: as duas versões de cada jornada (sem e com aprimoramentos) rolam os mesmos dados até divergir */
function semente(s) { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const RANDOM = Math.random;
const REGS = { 3: ['vale_putrido', 'terra_magra', 'planicie_rubra'], 6: ['durnhal', 'aelvarin', 'ermo_branco', 'cinzal'], 9: ['mares_cinzentas', 'limiar', 'sahrim'], 10: ['limiar', 'mares_cinzentas'] };
const PROC = { 3: ['lobo_atroz'], 6: ['srd_cavaleiro', 'lobo_atroz'], 9: ['srd_gladiador', 'lobo_atroz', 'lobo', 'lobo'], 10: ['srd_dragao_verde_jovem', 'lobo_atroz'] };
/* uma jornada: três lutas orçadas seguidas, com descanso curto depois da segunda (o que se gasta por descanso longo pesa) */
function jornada(herois, encontros, nv, ligado, so) {
  R.APR.LIGADO = ligado;
  const hs = herois.map(clone);
  if (so) for (const h of hs) if (h.id !== so && !ligado) h.apr = {};
  noJogo(hs);
  for (const h of R.G.herois) { R.prepararHeroi(h); if (h.classe === 'necromante') { h.necSozinhas = true; h.procissao = []; for (const b of PROC[nv] || []) { const s = R.NEC.darSombra(h, b); if (s) R.NEC.alternarEscolta(h, s.id, true); } } }
  let venceu = 0, dano = 0, danoSo = 0, lutas = 0, rod = 0;
  for (let i = 0; i < encontros.length; i++) {
    DANO = { grupo: 0, por: {} };
    const r = lutar(null, encontros[i], { orcado: true });
    lutas++; dano += DANO.grupo; danoSo += so ? (DANO.por[so] || 0) : 0; rod += r.rodadas;
    DANO = null;
    R.G.combate = null; R.CB.st = null;
    if (r.fim !== 'vitoria') break;
    venceu++;
    for (const h of R.G.herois) if (h.caiuMorto) { h.morto = true; }
    if (i === 1) R.descansoCurto();
  }
  R.APR.LIGADO = true;
  const vivos = R.G.herois.filter(h => !h.morto);
  const pv = vivos.length ? vivos.reduce((s, h) => s + Math.max(0, h.pv) / R.H.pvMax(h), 0) / R.G.herois.length : 0;
  return { tudo: venceu === encontros.length, venceu, dano: dano / lutas, danoSo: danoSo / lutas, rod: rod / lutas, pv };
}
function preparar(nv, n, cls) {
  const hs = [];
  if (cls) hs.push(heroi(cls, nv));
  while (hs.length < n) hs.push(heroi(null, nv));
  for (const h of hs) { h.apr = {}; h.srdEsc = h.srdEsc || {}; R.APR.autoEscolher(h); }
  return hs;
}
function encontrosPara(hs, nv) {
  noJogo(hs.map(clone));
  const regs = REGS[nv];
  const out = [];
  for (let i = 0; i < 3; i++) { const e = R.GER.encontroOrcado(regs[Math.floor(Math.random() * regs.length)], nv); if (e && e.length) out.push(e); }
  return out;
}
const pct = x => `${(x * 100).toFixed(1)}%`;
const sinal = (x, casas = 1) => `${x >= 0 ? '+' : '−'}${Math.abs(x).toFixed(casas)}`;
const media = l => l.reduce((s, x) => s + x, 0) / Math.max(1, l.length);
/* erro-padrão da média (as diferenças de cada par) */
const ep = l => { const m = media(l); return l.length > 1 ? Math.sqrt(l.reduce((s, x) => s + (x - m) ** 2, 0) / (l.length - 1) / l.length) : 0; };
/* meta: até 6 pontos percentuais (ou 6% de dano) por aprimoramento; o teste só falha se o ganho medido passar da meta
   além do ruído (ganho − 2 erros-padrão > meta), porque as lutas variam muito de uma jornada para outra */
const META = 0.06;
const RESULTADO = { meta: META, niveis: [], classes: [] };
/* roda um par (sem e com) com a mesma semente; "mexe" prepara os heróis de cada lado */
function par(hs, enc, nv, sd, so) {
  const out = {};
  for (const k of ['sem', 'com']) {
    Math.random = semente(sd);
    const hh = hs.map(clone);
    if (so && k === 'sem') hh[0].apr = {};
    out[k] = so ? jornada(hh, enc, nv, true, hh[0].id) : jornada(hh, enc, nv, k === 'com');
  }
  Math.random = RANDOM;
  return out;
}
if (!args.includes('--sem-equilibrio')) {
  secao('Equilíbrio');
  tenta('equilíbrio', () => {
    R.NEC.MANUAL = false;
    const rep = +(arg('--rep') || 40);
    const repC = +(arg('--classe-rep') || 12);
    const niveis = arg('--niveis') ? arg('--niveis').split(',').map(Number) : [3, 6, 9];
    let s0 = +(arg('--semente') || 20261215);
    console.log(`  jornadas de 3 lutas orçadas (GER.encontroOrcado), 4 heróis sorteados (aprimoramentos sorteados), descanso curto depois da 2ª luta;`);
    console.log(`  ${rep} jornadas pareadas por nível: os mesmos heróis, encontros e semente, sem e com aprimoramentos.`);
    console.log('  Ganho por aprimoramento = a diferença do grupo ÷ os aprimoramentos do grupo (4 heróis × 1, 2 ou 3), ± 2 erros-padrão.');
    console.log('  nível  aprim.  jornadas vencidas   lutas vencidas   dano por luta     PV no fim       ganho por aprimoramento');
    for (const nv of niveis) {
      const nApr = 4 * (nv >= 9 ? 3 : nv >= 6 ? 2 : 1);
      const pares = [];
      for (let r = 0; r < rep; r++) {
        Math.random = RANDOM;
        const hs = preparar(nv, 4);
        const enc = encontrosPara(hs, nv);
        if (enc.length < 3) continue;
        pares.push(par(hs, enc, nv, s0++));
      }
      const col = (k, c) => media(pares.map(p => +p[k][c]));
      const vS = col('sem', 'tudo'), vC = col('com', 'tudo');
      const lS = col('sem', 'venceu'), lC = col('com', 'venceu');
      const dS = col('sem', 'dano'), dC = col('com', 'dano');
      const pS = col('sem', 'pv'), pC = col('com', 'pv');
      const dv = pares.map(p => (+p.com.tudo - +p.sem.tudo) / nApr);
      const dd = pares.map(p => (p.com.dano - p.sem.dano) / Math.max(1, dS) / nApr);
      const gV = media(dv), eV = ep(dv), gD = media(dd), eD = ep(dd);
      RESULTADO.niveis.push({ nv, nApr, n: pares.length, vS, vC, lS, lC, dS, dC, pS, pC, gV, eV, gD, eD });
      console.log(`  ${String(nv).padStart(3)}º  ${String(nApr).padStart(4)}    ${pct(vS).padStart(6)} → ${pct(vC).padEnd(6)}   ${lS.toFixed(2)} → ${lC.toFixed(2)}     ${dS.toFixed(0).padStart(4)} → ${dC.toFixed(0).padEnd(4)}     ${pct(pS).padStart(5)} → ${pct(pC).padEnd(5)}   ${sinal(gV * 100)} ± ${(2 * eV * 100).toFixed(1)} pp de vitória · ${sinal(gD * 100)}% ± ${(2 * eD * 100).toFixed(1)} de dano`);
      ok(gV - 2 * eV <= META, `${nv}º: vitória por aprimoramento dentro da meta (${sinal(gV * 100)} ± ${(2 * eV * 100).toFixed(1)} pp; meta ${META * 100})`);
      ok(gD - 2 * eD <= META, `${nv}º: dano por aprimoramento dentro da meta (${sinal(gD * 100)}% ± ${(2 * eD * 100).toFixed(1)}; meta ${META * 100}%)`);
    }
    /* por classe, no 9º (três aprimoramentos): só o herói da classe muda */
    console.log(`\n  por classe no 9º (três aprimoramentos sorteados), ${repC} jornadas pareadas: o herói da classe sem e com, os outros três sem`);
    console.log('  classe          jornadas vencidas    dano do herói por luta    por aprimoramento');
    for (const cls of CLASSES) {
      const pares = [];
      for (let r = 0; r < repC; r++) {
        Math.random = RANDOM;
        const hs = preparar(9, 4, cls);
        for (const h of hs.slice(1)) h.apr = {};
        const enc = encontrosPara(hs, 9);
        if (enc.length < 3) continue;
        pares.push(par(hs, enc, 9, s0++, true));
      }
      const col = (k, c) => media(pares.map(p => +p[k][c]));
      const vS = col('sem', 'tudo'), vC = col('com', 'tudo'), dS = col('sem', 'danoSo'), dC = col('com', 'danoSo');
      const dv = pares.map(p => (+p.com.tudo - +p.sem.tudo) / 3);
      const dd = pares.map(p => (p.com.danoSo - p.sem.danoSo) / Math.max(1, dS) / 3);
      const gV = media(dv), eV = ep(dv), gD = media(dd), eD = ep(dd);
      RESULTADO.classes.push({ cls, n: pares.length, vS, vC, dS, dC, gV, eV, gD, eD });
      console.log(`  ${cls.padEnd(14)}  ${pct(vS).padStart(6)} → ${pct(vC).padEnd(6)}     ${dS.toFixed(1).padStart(6)} → ${dC.toFixed(1).padEnd(6)}          ${sinal(gV * 100)} pp · ${sinal(gD * 100)}% ± ${(2 * eD * 100).toFixed(1)} de dano`);
    }
    const gDs = RESULTADO.classes.map(c => c.gD);
    const mGD = media(gDs), eGD = ep(gDs);
    console.log(`  dano a mais por aprimoramento, na média das classes: ${sinal(mGD * 100)}% (± ${(2 * eGD * 100).toFixed(1)}); maior: ${sinal(Math.max(...gDs) * 100)}%`);
    ok(mGD - 2 * eGD <= META, `dano a mais por aprimoramento, na média das classes, dentro da meta (${sinal(mGD * 100)}%)`);
    if (arg('--json')) fs.writeFileSync(arg('--json'), JSON.stringify(RESULTADO, null, 1));
  });
}

console.log(falhas ? `\n${falhas} falha(s) em ${checks} verificações.` : `\nOK — ${checks} verificações, nenhuma falha.`);
process.exit(falhas ? 1 : 0);
