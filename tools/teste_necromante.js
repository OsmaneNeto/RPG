#!/usr/bin/env node
/* Teste da classe Necromante (js/necromante.js e js/necromante_2.js).
   Cobre: criação, ficha, colheita permitida e negada, capacidade, sombras em combate (sem exceção e sem luta infinita),
   destruição e volta no descanso longo, save e load, e um mini-balanço de vitórias (grupo com necromante × sem).
   Uso: node tools/teste_necromante.js [--balanco] [--rep N] [--sem-escala] */
'use strict';
const { carregarJogo } = require('./sonda');

const args = process.argv.slice(2);
const J = carregarJogo();
const ev = s => J.ev(s);
const R = ev(`({ SRD, BEST, CB, CBUI, H, U, UI, NEC, NEC_UI, CRI, GER, FICHA, SAQUE, SERV, Salvar, ACOES2, novoJogo, autoNivel, prepararHeroi,
  descansoLongo: (...a) => descansoLongo(...a), descansoCurto: (...a) => descansoCurto(...a), recursosMax: h => recursosMax(h),
  get G() { return G; }, set G(v) { G = v; } })`);
if (args.includes('--sem-escala')) R.NEC.ESCALA = false;
/* ajustes para experimentar o balanço: --dano 0.6 --pv 0.4 --sem-mortalha --niveis 5,10 --so-balanco */
const arg = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
if (arg('--dano')) R.NEC.DANO_F = +arg('--dano');
if (arg('--pv')) R.NEC.PV_F = +arg('--pv');
const SEM_MORTALHA = args.includes('--sem-mortalha');
const NIVEIS = arg('--niveis') ? arg('--niveis').split(',').map(Number) : [1, 5, 10];
const SO_BALANCO = args.includes('--so-balanco');
R.novoJogo([R.CRI.aleatorio()], { nome: 'aquecer' });

let falhas = 0, checks = 0;
const ok = (c, msg) => { checks++; if (!c) { falhas++; console.log('FALHA:', msg); } };
const tenta = (rot, fn) => { try { return fn(); } catch (e) { falhas++; console.log(`EXCEÇÃO em ${rot}: ${String(e.stack).split('\n').slice(0, 6).join(' | ')}`); return undefined; } };
const secao = t => console.log(`\n== ${t} ==`);

/* ---------- ajudantes ---------- */
function heroi(classe) {
  for (let i = 0; i < 4000; i++) {
    const h = R.CRI.aleatorio();
    if (classe ? h.classe === classe : h.classe !== 'necromante') return h;
  }
  throw new Error('não saiu a classe ' + classe);
}
function necro(nivel) {
  const h = heroi('necromante');
  h.truques = ['toque_arrepiante', 'raio_gelo'];
  if (nivel > 1) R.autoNivel(h, nivel);
  R.prepararHeroi(h);
  return h;
}
function grupo(nivel, n, comNecro) {
  const hs = [];
  for (let i = 0; i < n - (comNecro ? 1 : 0); i++) { const h = heroi(null); if (nivel > 1) R.autoNivel(h, nivel); hs.push(h); }
  let nec = null;
  if (comNecro) { nec = necro(nivel); hs.push(nec); }
  R.novoJogo(hs, { nome: 'teste necromante' });
  R.G.flags.prologo_fim = true;
  return { hs, nec };
}
/* autoplay: o de tools/smoke.js mais as ações da necromante */
function autoTurno() {
  const st = R.G.combate;
  const h = R.H.porId(st.aguardando);
  const acoes = R.CB.acoes(h);
  const ids = acoes.map(a => a.id);
  const inim = R.CB.inimAtivos();
  const alvo = inim[Math.floor(Math.random() * inim.length)];
  if (!alvo) return R.CB.executar(h, { id: 'fim' });
  if (h.classe === 'necromante') {
    if (ids.includes('nec_cortejo')) return R.CB.executar(h, { id: 'nec_cortejo' });
    if (ids.includes('nec_chamar')) return R.CB.executar(h, { id: 'nec_chamar', opc: {} });
    if (ids.includes('nec_apontar')) return R.CB.executar(h, { id: 'nec_apontar', alvo: alvo.uid });
    if (ids.includes('nec_passo') && h.pv < R.H.pvMax(h) / 2) return R.CB.executar(h, { id: 'nec_passo', opc: {} });
  }
  if (ids.includes('ataque_extra')) return R.CB.executar(h, { id: 'ataque_extra', alvo: alvo.uid });
  if (ids.includes('furia')) return R.CB.executar(h, { id: 'furia' });
  const ferido = R.CB.heroisCB().filter(x => !x.caiuMorto && x.pv < R.H.pvMax(x) * 0.4).sort((a, b) => a.pv - b.pv)[0];
  const curas = R.H.magiasDisponiveis(h).filter(m => R.SRD.magias[m].tipo === 'cura' && R.CB.podeConjurar(h, m, !!R.SRD.magias[m].bonus).ok);
  if (ferido && curas.length) {
    const m = curas[0]; const sp = R.SRD.magias[m];
    return R.CB.executar(h, { id: sp.bonus ? 'magia_bonus' : 'magia', magia: m, nivel: sp.nv, alvos: [ferido.id], alvo: ferido.id });
  }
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
function lutar(inim, opts = {}) {
  R.CB.iniciar(Object.assign({ inim, titulo: 'teste' }, opts));
  let n = 0;
  while (!R.G.combate.fim && n++ < 4000) {
    if (!R.G.combate.aguardando) { falhas++; console.log('combate travado sem herói aguardando'); break; }
    tenta('turno', autoTurno);
    if (n % 7 === 0) tenta('CBUI.html', () => R.CBUI.html());
  }
  ok(R.G.combate.fim, 'combate terminou (' + inim.map(x => x[0]).join('+') + ')');
  return { fim: R.G.combate.fim, rodadas: R.G.combate.rodada, st: R.G.combate };
}
/* luta "de mentira": derruba todo mundo e encerra em vitória (para testar a colheita) */
function vitoria(inim, opts = {}) {
  const ia = R.CB.turnoIA;
  R.CB.turnoIA = () => {}; /* ninguém age antes do golpe final */
  try { R.CB.iniciar(Object.assign({ inim, titulo: 'colheita', semEscala: true }, opts)); } finally { R.CB.turnoIA = ia; }
  const st = R.G.combate;
  const quem = R.H.grupo().find(h => h.classe === 'necromante') || R.H.grupo()[0];
  for (const m of st.inim.slice()) if (m.pv > 0) R.CB.dano(m, 9999, 'cort', { fonte: quem });
  if (!st.fim) R.CB.verificarFim();
  return st;
}
const sombras = h => R.NEC.lista(h);
const dar = (h, base, nome) => { const s = R.NEC.darSombra(h, base, nome); ok(!!s, `darSombra ${base} para nível ${h.nivel}`); return s; };

/* ---------- 1. criação e ficha ---------- */
secao('Criação e ficha');
if (!SO_BALANCO) tenta('criação', () => {
  const h = necro(1);
  ok(h.classe === 'necromante' && h.nivel === 1, 'cria necromante de nível 1');
  ok(R.H.pvMax(h) >= 8 && h.pvBase === 8, 'dado de vida d8');
  ok(h.at.int >= 15, `INT é o atributo principal (${h.at.int})`);
  ok(h.truques.length === 2 && h.magias.length === 0, 'dois truques e nenhuma magia no 1º nível');
  ok(h.eq.arma === 'adaga' && h.eq.armadura === 'couro', 'kit: adaga, besta leve, couro');
  ok(R.CB.preferePosicao(h) === 'tras', 'começa na retaguarda');
  const fichaP = R.FICHA.html(h, { previa: true });
  ok(fichaP.includes('A Procissão') && fichaP.includes('Colher a Sombra'), 'ficha de prévia mostra a Procissão e as características');
  R.novoJogo([h], { nome: 'ficha' });
  const ficha = R.FICHA.html(h, {});
  ok(ficha.includes('Ninguém anda atrás'), 'ficha sem sombras');
  for (const nv of [2, 3, 5, 6, 9, 10]) {
    const x = necro(nv);
    ok(x.nivel === nv, 'autoNivel até ' + nv);
    const esperado = [0, 0, 1, 1, 1, 2, 2, 2, 2, 3, 3][nv];
    ok(R.H.maxCirculo(x) === esperado, `círculo máximo no ${nv}º = ${esperado} (deu ${R.H.maxCirculo(x)})`);
    ok((x.magias || []).length === R.SRD.conhecidas.necromante[nv - 1], `magias conhecidas no ${nv}º`);
    if (nv >= 6) ok(x.rec.passo === 1, 'Passo da Sombra no 6º');
    if (nv >= 10) ok(x.rec.cortejo === 1, 'Cortejo no 10º');
    tenta('ficha nível ' + nv, () => R.FICHA.html(x, {}));
  }
  /* aleatórios: a classe entra no sorteio da criação */
  let achou = 0; for (let i = 0; i < 300; i++) if (R.CRI.aleatorio().classe === 'necromante') achou++;
  ok(achou > 0, 'CRI.aleatorio sorteia a necromante');
  console.log(`  necromantes em 300 heróis aleatórios: ${achou}`);
});

/* ---------- 2. colheita permitida e negada ---------- */
secao('Colheita');
if (!SO_BALANCO) tenta('colheita', () => {
  const { nec } = grupo(1, 2, true);
  let st = vitoria([['esqueleto', 1], ['inquieto', 1], ['srd_armadura_animada', 1], ['lobo_atroz', 1], ['asp_guerra', 1]]);
  ok(st.fim === 'vitoria', 'vitória de mentira');
  let c = R.NEC.candidatos(nec);
  const por = id => c.find(x => x.m.id === id);
  ok(por('esqueleto') && por('esqueleto').ok, 'esqueleto (ND 1/4) pode no 1º nível');
  ok(por('srd_armadura_animada') && !por('srd_armadura_animada').ok, 'constructo não deixa sombra');
  ok(por('lobo_atroz') && !por('lobo_atroz').ok && /Pesada demais/.test(por('lobo_atroz').motivo), 'ND acima do teto é negado');
  ok(por('asp_guerra') && !por('asp_guerra').ok, 'Aspecto (chefe) é negado');
  ok(R.SAQUE.html(st).includes('Colher a Sombra'), 'painel de vitória oferece a colheita');
  tenta('modal da colheita', () => { R.NEC_UI.abrirColheita(nec.id); });
  /* tenta até colher o esqueleto ou virar cinza */
  const esq = por('esqueleto').m;
  const r = R.NEC_UI.colher(nec.id, esq.uid);
  ok(r && (esq.necColheita === 'colhida' || esq.necColheita === 'cinza'), 'tentativa marcada no corpo');
  ok(!R.NEC.motivo(nec, esq).ok, 'uma tentativa por corpo');
  if (r.ok) ok(sombras(nec).length === 1 && sombras(nec)[0].base === 'esqueleto', 'sombra guardada');
  else ok(sombras(nec).length === 0, 'falhou: nada guardado');
  ok(nec.necCinza > 0 || (nec.trevas || 0) > 0 || !r.ok, 'colheita custou cinza/trevas');
  R.UI.modais.length = 0;
  /* imperadores, invocados e crianças */
  grupo(10, 3, true);
  const n10 = R.H.grupo().find(h => h.classe === 'necromante');
  st = vitoria([['imp_ferro', 1], ['srd_dragao_verde_jovem', 1], ['srd_dragao_azul_jovem', 1], ['s_recruta', 1], ['srd_cavaleiro', 1], ['srd_elemental_fogo', 1]]);
  st.inim.push(Object.assign(JSON.parse(JSON.stringify(R.BEST.esqueleto)), { uid: 'inv1', id: 'esqueleto', lado: 'inim', pv: 0, pvMax: 13, invocado: 1, conds: [] }));
  c = R.NEC.candidatos(n10);
  ok(por('imp_ferro') && !por('imp_ferro').ok, 'Imperador é negado');
  ok(por('srd_dragao_verde_jovem') && por('srd_dragao_verde_jovem').ok, 'dragão verde jovem (ND 8) pode no 10º');
  ok(por('srd_dragao_azul_jovem') && !por('srd_dragao_azul_jovem').ok, 'dragão azul jovem (ND 9) não pode nem no 10º');
  ok(!por('s_recruta'), 'o recruta (um garoto) nem aparece como opção');
  ok(por('srd_cavaleiro') && por('srd_cavaleiro').ok, 'cavaleiro (general, ND 3) pode no 10º');
  ok(por('srd_elemental_fogo') && !por('srd_elemental_fogo').ok, 'elemental não deixa sombra');
  const inv = c.find(x => x.m.uid === 'inv1');
  ok(inv && !inv.ok, 'invocado é negado');
  /* teto por nível */
  const tetos = [1, 3, 5, 7, 8, 10].map(nv => `${nv}º: ND ${R.NEC.ndTxt(R.NEC.TETO[nv])}`);
  console.log('  teto: ' + tetos.join(' · '));
  ok(R.NEC.TETO[5] >= 3 && R.NEC.TETO[7] >= 5 && R.NEC.TETO[10] === 8, 'general (ND 3 a 5) no 5º a 7º; dragão jovem (ND 6 a 8) no 8º a 10º');
  /* sucesso médio do teste contra o teto */
  let suc = 0; const N = 400;
  for (let i = 0; i < N; i++) { const d = 1 + Math.floor(Math.random() * 20); if (d + R.NEC.bonus(n10) >= R.NEC.cd('8')) suc++; }
  console.log(`  chance contra ND 8 no 10º (bônus ${R.U.sinal(R.NEC.bonus(n10))}, CD ${R.NEC.cd('8')}): ≈${Math.round(suc / N * 100)}% sem vantagem`);
  R.UI.modais.length = 0;
});

/* ---------- 3. capacidade ---------- */
secao('Capacidade');
if (!SO_BALANCO) tenta('capacidade', () => {
  grupo(5, 2, true);
  const h = R.H.grupo().find(x => x.classe === 'necromante');
  ok(R.NEC.orcamento(h) === 5 && R.NEC.campoMax(h) === 2 && R.NEC.teto(h) === 3, 'tabela do 5º nível');
  dar(h, 'srd_cavaleiro', 'Sor Aldren');
  dar(h, 'capitao_bandido', 'Garro da Vala');
  ok(R.NEC.usado(h) === 5, 'orçamento cheio (3 + 2)');
  ok(!R.NEC.darSombra(h, 'lobo', 'Fuligem'), 'não cabe mais nada');
  const esc = R.NEC.escolta(h).map(s => s.nome);
  ok(esc.length === 1, `só cabe uma na escolta pelo ND somado (teto 3): ${esc.join(', ')}`);
  ok(!R.NEC.alternarEscolta(h, sombras(h)[1].id, true), 'a segunda não entra na escolta (3 + 2 > 3)');
  /* fluxo da Procissão cheia na vitória */
  const st = vitoria([['lobo', 1]]);
  const cand = R.NEC.candidatos(h).find(x => x.m.id === 'lobo');
  ok(cand && cand.ok && !cand.cabe, 'lobo pode ser colhido, mas não cabe');
  const lobo = cand.m;
  let r;
  for (let i = 0; i < 1; i++) r = R.NEC_UI.colher(h.id, lobo.uid);
  if (r && r.ok) {
    ok(st.necPendente && st.necPendente.s.base === 'lobo', 'sombra nova fica pendente');
    ok(R.SAQUE.html(st).includes('decidir'), 'painel avisa a decisão pendente');
    R.ACOES2.nec_cap_t(sombras(h)[1].id);
    R.ACOES2.nec_cap_ok(h.id);
    ok(!st.necPendente && sombras(h).some(s => s.base === 'lobo') && !sombras(h).some(s => s.base === 'capitao_bandido'), 'dispensou o capitão e guardou o lobo');
    R.ACOES2.nec_nome_ok(`${h.id}:${sombras(h).find(s => s.base === 'lobo').id}`);
  } else console.log('  (o lobo virou cinza; o fluxo de Procissão cheia fica para outra rodada)');
  R.UI.modais.length = 0;
  /* gerência pela ficha */
  const s0 = sombras(h)[0];
  R.ACOES2.nec_escolta(`${h.id}:${s0.id}:0`); ok(!s0.escolta, 'tirar da escolta');
  R.ACOES2.nec_escolta(`${h.id}:${s0.id}:1`); ok(s0.escolta, 'pôr na escolta');
  ok(R.NEC.renomear(h, s0.id, '  Sor <b>Aldren</b> o Calado  ') && !/[<>]/.test(s0.nome), 'renomear limpa o nome');
  ok(R.FICHA.html(h, {}).includes(s0.nome.split(' ')[0]), 'ficha lista a sombra');
  ok(R.UI.htmlHerois().includes('Procissão de'), 'lateral mostra a Procissão');
});

/* ---------- 4. sombras em combate ---------- */
secao('Sombras em combate');
if (!SO_BALANCO) tenta('combate', () => {
  const casos = [
    [1, 2, [['inquieto', 3], ['esqueleto', 2]], ['esqueleto']],
    [3, 3, [['carnical', 2], ['inquieto', 2]], ['lobo', 'inquieto']],
    [5, 3, [['juramentado', 3], ['inquisidor', 1]], ['srd_cavaleiro']],
    [5, 2, [['asp_guerra', 1]], ['capitao_bandido', 'lobo_atroz']],
    [7, 4, [['sacerdote_seiva', 2], ['srd_fantasma', 1], ['troll', 1]], ['srd_gladiador']],
    [9, 4, [['imp_memoria', 1]], ['srd_dragao_negro_jovem']],
    [10, 4, [['srd_gigante_fogo', 1], ['srd_cavaleiro', 2]], ['srd_dragao_verde_jovem']],
    [10, 1, [['corvin_inimigo', 1]], ['srd_gladiador', 'srd_cavaleiro']]
  ];
  let lutas = 0, entraram = 0, caidas = 0, desfeitas = 0, rodadasMax = 0;
  for (const [nv, n, inim, bases] of casos) {
    for (let rep = 0; rep < 4; rep++) {
      const { nec } = grupo(nv, n, true);
      for (const b of bases) dar(nec, b);
      for (const s of sombras(nec)) R.NEC.alternarEscolta(nec, s.id, true);
      const antes = sombras(nec).length;
      const res = lutar(inim);
      lutas++;
      rodadasMax = Math.max(rodadasMax, res.rodadas);
      const npc = res.st.npc.filter(m => m.necSombra).length;
      entraram += npc;
      ok(res.st.log.some(l => /Procissão de/.test(l.t)), `a Procissão entrou (${inim[0][0]})`);
      caidas += sombras(nec).filter(s => s.estado === 'caida').length;
      desfeitas += antes - sombras(nec).length;
      ok(sombras(nec).every(s => !s.campo), 'depois da luta nenhuma sombra fica marcada em campo');
      tenta('html fim', () => R.CBUI.html());
      if (res.fim === 'vitoria') tenta('painel', () => R.SAQUE.html(res.st));
      tenta('sair', () => ev('BATALHA.sair()'));
      ev('UI.modais = []');
    }
  }
  console.log(`  ${lutas} lutas, ${entraram} entradas de sombra, ${caidas} caídas, ${desfeitas} desfeitas pela luz, até ${rodadasMax} rodadas`);
  ok(rodadasMax < 200, 'nenhuma luta sem fim');
  /* a necromante cai: a Procissão se recolhe e a luta não fica eterna */
  const { nec } = grupo(5, 1, true);
  dar(nec, 'srd_cavaleiro');
  nec.necMortalha = false;
  R.CB.iniciar({ inim: [['srd_cao_morte', 1]], titulo: 'só a necromante', semEscala: true });
  const st = R.G.combate;
  ok(st.npc.some(m => m.necSombra), 'cavaleiro em campo');
  R.CB.dano(nec, 9999, 'cort', { fonte: st.inim[0] });
  ok(!st.npc.some(m => m.necSombra), 'necromante caída: as sombras saem de campo');
  ok(sombras(nec)[0].estado === 'pronta' && !sombras(nec)[0].campo, 'a sombra recolhida continua pronta');
  if (!st.fim) R.CB.verificarFim();
  ok(st.fim === 'derrota' || !R.H.ativos().length, 'sem ninguém de pé, a luta acaba');
  /* ações de combate com interface */
  const g = grupo(10, 2, true);
  dar(g.nec, 'srd_cavaleiro'); dar(g.nec, 'srd_gladiador');
  R.CB.iniciar({ inim: [['srd_gigante_colina', 2]], titulo: 'ações', semEscala: true });
  let guarda = 0;
  while (!R.G.combate.fim && (R.G.combate.aguardando !== g.nec.id || R.G.combate.sombraVez) && guarda++ < 80) tenta('turno', autoTurno);
  if (R.G.combate.aguardando === g.nec.id && !R.G.combate.sombraVez) {
    const ids = R.CB.acoes(g.nec).map(a => a.id);
    ok(ids.includes('nec_apontar') && ids.includes('nec_passo') && ids.includes('nec_cortejo'), 'ações da necromante no 10º: ' + ids.filter(i => i.startsWith('nec')).join(', '));
    tenta('painel combate', () => R.CBUI.painel(g.nec));
    tenta('menu chamar/passo', () => R.NEC_UI.menuCombate(g.nec, 'nec_passo'));
    R.UI.modais.length = 0;
    const alvo = R.CB.inimAtivos()[0];
    R.CB.executar(g.nec, { id: 'nec_apontar', alvo: alvo.uid });
    ok(R.G.combate.necMarca && R.G.combate.necMarca[g.nec.id], 'Apontar o Morto marcou');
    ok(R.CB.escolherAlvo(R.G.combate.npc.find(m => m.necSombra)) === alvo, 'sombra vai no alvo apontado');
    R.CB.executar(g.nec, { id: 'nec_cortejo' });
    ok(g.nec.rec.cortejo === 0, 'Cortejo gasto');
  }
  ev('G.combate = null; CB.st = null;');
});

/* ---------- 4b. o turno da sombra ---------- */
secao('Turno da sombra');
if (!SO_BALANCO) tenta('turno da sombra', () => {
  /* espião: quantas vezes a IA age por uma sombra */
  const ia0 = R.CB.turnoIA;
  let iaSombra = 0;
  /* conta só o turno da própria sombra (no Cortejo a dona está aguardando: aquilo é a habilidade dela) */
  let parar = false;
  R.CB.turnoIA = function (m) {
    if (parar && m && m.lado === 'inim') return undefined;
    if (m && m.necSombra && !(R.G.combate && R.G.combate.aguardando)) iaSombra++;
    return ia0.apply(this, arguments);
  };
  const ateSombra = (lim = 120) => {
    let n = 0;
    while (!R.G.combate.fim && !R.G.combate.sombraVez && R.G.combate.aguardando && n++ < lim) tenta('turno até a sombra', autoTurno);
    return R.G.combate.sombraVez ? R.NEC.vezSombra() : null;
  };
  const novaLuta = (nv, inim, bases, sozinhas) => {
    const g = grupo(nv, 3, true);
    for (const b of bases) dar(g.nec, b);
    for (const s of sombras(g.nec)) R.NEC.alternarEscolta(g.nec, s.id, true);
    g.nec.necSozinhas = !!sozinhas;
    iaSombra = 0;
    R.CB.iniciar({ inim, titulo: 'turno da sombra', semEscala: true });
    return g;
  };
  try {
    /* 1. turno próprio, com os comandos dela, e a IA parada */
    let g = novaLuta(5, [['srd_gigante_colina', 2]], ['srd_cavaleiro', 'lobo']);
    const st = R.G.combate;
    const refs = st.ordem.filter(r => r.k === 'm' && st.npc.some(m => m.necSombra && m.uid === r.uid));
    ok(refs.length >= 1, `a sombra tem lugar próprio na ordem de iniciativa (${refs.length})`);
    let m = ateSombra();
    ok(!!m, 'chegou o turno de uma sombra');
    if (m) {
      ok(st.turno && st.turno.ref.uid === m.uid, 'o turno é da sombra (st.turno.ref)');
      ok(st.aguardando === g.nec.id, 'quem aguarda é a dona da sombra');
      ok(R.NEC.donoDe(m) === g.nec.id, 'NEC.donoDe devolve a dona');
      ok(iaSombra === 0, 'no modo manual a IA não agiu pela sombra');
      const ids = R.CB.acoes(g.nec).map(a => a.id);
      ok(['atacar', 'esquivar', 'som_proteger', 'fim'].every(i => ids.includes(i)), 'comandos da sombra: ' + ids.join(', '));
      ok(!ids.includes('nec_chamar') && !ids.includes('magia'), 'no turno da sombra não aparecem as ações da necromante');
      const html = R.CBUI.html();
      ok(html.includes(`Turno de <b>${m.n}</b> (sombra de ${g.nec.nome})`), 'a tela mostra "Turno de <sombra> (sombra de <necromante>)"');
      ok((html.match(/data-a="cb_acao"/g) || []).length >= 3 && html.includes('data-a="nec_modo"'), 'a tela tem os botões de comando e a troca para "sozinhas"');
      /* só a dona comanda */
      const outro = g.hs.find(h => h.id !== g.nec.id);
      ok(R.CB.acoes(outro).length === 0, 'outro herói não recebe os comandos da sombra');
      R.CB.executar(outro, { id: 'atacar', alvo: R.CB.inimAtivos()[0].uid });
      ok(st.sombraVez === m.uid, 'outro herói não consegue comandar a sombra');
      /* atacar um alvo escolhido */
      const alvo = R.CB.inimAtivos()[R.CB.inimAtivos().length - 1];
      const nLog = st.log.length;
      R.CB.executar(g.nec, { id: 'atacar', alvo: alvo.uid });
      const linhas = st.log.slice(nLog).map(l => l.t).filter(t => t.startsWith(m.n) && / (ataca|acerta) /.test(t));
      /* se o alvo cair no meio da rotina, os golpes que sobram vão em outro: só o primeiro precisa ser nele */
      ok(linhas.length >= 1 && (alvo.pv <= 0 ? linhas[0].includes(alvo.n) : linhas.every(t => t.includes(alvo.n))), 'a sombra ataca o alvo escolhido: ' + (linhas[0] || '(nada)'));
      ok(st.sombraVez !== m.uid || st.turno.ref.uid !== m.uid, 'depois do comando o turno passa');
      ok(iaSombra === 0, 'a IA continua parada para essa sombra');
    }
    /* 2. Esquivar e Proteger (os inimigos ficam parados para o teste não depender dos dados deles) */
    parar = true;
    m = ateSombra();
    if (m) {
      R.CB.executar(g.nec, { id: 'esquivar' });
      ok(R.CB.tem(m, 'esquivando'), 'Esquivar: a sombra fica esquivando');
    }
    m = ateSombra();
    if (m) {
      R.CB.executar(g.nec, { id: 'som_proteger' });
      ok(R.CB.tem(m, 'protegendo'), 'Proteger: a sombra fica protegendo');
      const pvN = g.nec.pv, pvS = m.pv;
      g.nec.necMortalha = false;
      R.CB.dano(g.nec, 1, 'cort', { fonte: R.CB.inimAtivos()[0] });
      ok(g.nec.pv === pvN && m.pv < pvS && !R.CB.tem(m, 'protegendo'), 'Proteger: o golpe na necromante cai na sombra, uma vez');
      R.CB.dano(g.nec, 3, 'cort', { fonte: R.CB.inimAtivos()[R.CB.inimAtivos().length - 1] });
      ok(g.nec.pv < pvN, 'o golpe seguinte (outro inimigo) já chega nela');
    }
    parar = false;
    ev('G.combate = null; CB.st = null;');
    /* 3. Apontar o Morto continua valendo: o ataque vai no apontado, sem escolher alvo */
    g = novaLuta(5, [['srd_gigante_colina', 3]], ['srd_cavaleiro']);
    let n = 0;
    while (!R.G.combate.fim && (R.G.combate.aguardando !== g.nec.id || R.G.combate.sombraVez) && n++ < 80) tenta('turno', autoTurno);
    if (R.G.combate.aguardando === g.nec.id && !R.G.combate.sombraVez && R.CB.acoes(g.nec).some(a => a.id === 'nec_apontar')) {
      const al = R.CB.inimAtivos()[1] || R.CB.inimAtivos()[0];
      R.CB.executar(g.nec, { id: 'nec_apontar', alvo: al.uid });
      R.CB.executar(g.nec, { id: 'fim' });
      m = ateSombra();
      if (m && al.pv > 0) {
        const atk = R.CB.acoes(g.nec).find(a => a.id === 'atacar');
        ok(atk && !atk.alvo && /Apontar o Morto/.test(atk.desc), 'com alvo apontado, "Atacar" vai direto nele');
        const nLog = R.G.combate.log.length;
        R.CB.executar(g.nec, { id: 'atacar' });
        const l = R.G.combate.log.slice(nLog).map(x => x.t).filter(t => t.startsWith(m.n) && / (ataca|acerta) /.test(t));
        ok(l.length && (al.pv <= 0 ? l[0].includes(al.n) : l.every(t => t.includes(al.n))), `a sombra ataca o apontado (${al.n}): ${l.join(' / ')}`);
      }
    }
    ev('G.combate = null; CB.st = null;');
    /* 4. modo automático: a IA age, nunca espera */
    g = novaLuta(5, [['srd_gigante_colina', 2]], ['srd_cavaleiro', 'lobo'], true);
    let esperou = 0; n = 0;
    while (!R.G.combate.fim && n++ < 3000) { if (R.G.combate.sombraVez) esperou++; tenta('turno auto', autoTurno); }
    ok(!esperou && iaSombra > 0, `"Sombras agem sozinhas": a IA age (${iaSombra} turnos) e nada espera`);
    ev('G.combate = null; CB.st = null;');
    /* 5. trocar para "sozinhas" no meio do turno: a IA faz aquele turno */
    g = novaLuta(5, [['srd_gigante_colina', 2]], ['srd_cavaleiro']);
    m = ateSombra();
    if (m) {
      const antes = iaSombra;
      R.ACOES2.nec_modo(`${g.nec.id}:1`);
      ok(g.nec.necSozinhas === true && iaSombra === antes + 1 && R.G.combate.sombraVez !== m.uid, 'trocar no meio do turno: a IA age naquele turno');
      R.ACOES2.nec_modo(`${g.nec.id}:0`);
      ok(g.nec.necSozinhas === false, 'e volta ao comando manual');
    }
    ev('G.combate = null; CB.st = null;');
    /* 6. a necromante cai: a Procissão se recolhe, também com o turno de uma sombra esperando */
    g = novaLuta(5, [['srd_gigante_colina', 2]], ['srd_cavaleiro', 'lobo']);
    g.nec.necMortalha = false;
    m = ateSombra();
    if (m) {
      /* (meio-orc e Teimosia seguram com 1 PV: bate até cair) */
      for (let i = 0; i < 4 && g.nec.pv > 0; i++) R.CB.dano(g.nec, 9999, 'cort', { fonte: R.CB.inimAtivos()[0] });
      ok(!R.G.combate.npc.some(x => x.necSombra && x.pv > 0), 'necromante caída: as sombras saem de campo');
      const ids = R.CB.acoes(g.nec).map(a => a.id);
      ok(ids.length === 1 && ids[0] === 'fim', 'o turno que esperava vira só "Seguir"');
      tenta('painel da sombra que saiu', () => R.CBUI.html());
      R.CB.executar(g.nec, { id: 'fim' });
      ok(!R.G.combate.sombraVez, 'e o combate segue');
      n = 0; while (!R.G.combate.fim && n++ < 3000) tenta('turno', autoTurno);
      ok(R.G.combate.fim, 'a luta termina depois');
    }
    ev('G.combate = null; CB.st = null;');
    /* 7. lutas inteiras no modo manual (o autoplay comanda as sombras): sem exceção e sem luta infinita */
    let lutas = 0, turnos = 0;
    for (const [nv, inim, bases] of [[1, [['inquieto', 2]], ['esqueleto']], [5, [['juramentado', 3]], ['srd_cavaleiro', 'lobo_atroz']], [10, [['srd_gigante_fogo', 1], ['srd_cavaleiro', 2]], ['srd_dragao_verde_jovem', 'srd_gladiador', 'lobo']]]) {
      for (let r = 0; r < 3; r++) {
        novaLuta(nv, inim, bases);
        n = 0;
        while (!R.G.combate.fim && n++ < 4000) { if (R.G.combate.sombraVez) turnos++; tenta('turno manual', autoTurno); if (n % 9 === 0) tenta('html', () => R.CBUI.html()); }
        ok(R.G.combate.fim, 'luta manual termina');
        lutas++;
        ev('G.combate = null; CB.st = null;');
      }
    }
    console.log(`  ${lutas} lutas no modo manual, ${turnos} turnos de sombra comandados`);
    ok(turnos > 0 && iaSombra === 0, 'no modo manual a IA nunca agiu pelas sombras');
  } finally { R.CB.turnoIA = ia0; }
});

/* ---------- 5. destruição e volta ---------- */
secao('Destruição e descanso');
if (!SO_BALANCO) tenta('destruição', () => {
  const { nec } = grupo(6, 2, true);
  const a = dar(nec, 'srd_cavaleiro', 'Aldren');
  R.CB.iniciar({ inim: [['srd_cao_morte', 2]], titulo: 'queda', semEscala: true });
  const st = R.G.combate;
  const m = st.npc.find(x => x.necSombra && x.necSombra.sid === a.id);
  R.CB.dano(m, 999, 'cort', { fonte: st.inim[0] });
  ok(a.estado === 'caida' && a.pv === 0, 'sombra caída por dano comum');
  ok(R.NEC.chamaveis(nec).length === 0, 'caída não pode ser chamada');
  ev('G.combate.fim = "fuga"; G.combate = null; CB.st = null;');
  R.descansoLongo(true);
  ok(a.estado === 'pronta' && a.pv === a.pvMax, 'descanso longo traz a sombra de volta');
  /* radiante desfaz de vez (6º nível: sem Vigília) */
  R.CB.iniciar({ inim: [['srd_cao_morte', 1]], titulo: 'luz', semEscala: true });
  const m2 = R.G.combate.npc.find(x => x.necSombra);
  const vul = R.CB.dano(m2, 5, 'rad', { fonte: R.G.combate.inim[0] });
  ok(vul === 10, 'vulnerável a radiante (5 viram 10)');
  R.CB.dano(m2, 999, 'rad', { fonte: R.G.combate.inim[0] });
  ok(!sombras(nec).some(s => s.id === a.id), 'morta por radiante, se desfaz de vez');
  ev('G.combate = null; CB.st = null;');
  /* cura comum fecha só metade */
  dar(nec, 'srd_cavaleiro', 'Outro');
  R.CB.iniciar({ inim: [['srd_cao_morte', 1]], titulo: 'cura', semEscala: true });
  const m3 = R.G.combate.npc.find(x => x.necSombra);
  m3.pv = 5;
  const c = R.CB.curar(m3, 10, R.H.grupo()[0]);
  ok(c === 5, 'cura comum fecha só metade numa sombra');
  ev('G.combate = null; CB.st = null;');
  /* descanso curto com Vigília (7º) */
  const g7 = grupo(7, 1, true);
  const s7 = dar(g7.nec, 'srd_gladiador');
  s7.pv = 1;
  R.descansoCurto();
  ok(s7.pv === 1 + Math.ceil(s7.pvMax / 2), 'Vigília dos Cravos: metade no descanso curto');
});

/* ---------- 6. save e load ---------- */
secao('Save e load');
if (!SO_BALANCO) tenta('save', () => {
  const { nec } = grupo(5, 2, true);
  dar(nec, 'srd_cavaleiro', 'Sor Aldren');
  nec.necCinza = 2;
  R.Salvar.gravar();
  const cod = R.Salvar.exportar();
  ok(R.Salvar.importar(cod), 'importar');
  const h2 = R.G.herois.find(h => h.classe === 'necromante');
  ok(h2 && R.NEC.lista(h2).length === 1 && R.NEC.lista(h2)[0].nome === 'Sor Aldren' && h2.necCinza === 2, 'Procissão sobrevive ao save');
  /* save antigo: herói sem procissão, sombra quebrada, combate no meio */
  const velho = JSON.parse(JSON.stringify(R.G));
  const hv = velho.herois.find(h => h.classe === 'necromante');
  delete hv.necCinza;
  hv.procissao = [{ id: 'x1', base: 'nao_existe', nome: 'Fantasma' }, { id: 'x2', base: 'lobo', nome: 'Velho', campo: true }, null];
  ok(R.Salvar.abrir(velho), 'abrir save antigo');
  const hv2 = R.G.herois.find(h => h.classe === 'necromante');
  ok(R.NEC.lista(hv2).length === 1 && R.NEC.lista(hv2)[0].base === 'lobo' && !R.NEC.lista(hv2)[0].campo && R.NEC.lista(hv2)[0].pvMax === 5, 'migração limpa e completa a Procissão');
  /* combate salvo no meio */
  for (const s of R.NEC.lista(hv2)) R.NEC.alternarEscolta(hv2, s.id, true);
  const ia = R.CB.turnoIA;
  R.CB.turnoIA = () => {}; /* salva antes de qualquer golpe */
  try { R.CB.iniciar({ inim: [['srd_cao_morte', 2]], titulo: 'meio', semEscala: true }); } finally { R.CB.turnoIA = ia; }
  const meio = JSON.parse(JSON.stringify(R.G));
  ok(R.Salvar.abrir(meio), 'abrir save com luta em andamento');
  ev('CB.st = G.combate');
  const h3 = R.G.herois.find(h => h.classe === 'necromante');
  ok(R.NEC.lista(h3).some(s => s.campo), 'sombra continua em campo depois de carregar');
  let n = 0; while (!R.G.combate.fim && n++ < 3000) tenta('turno pós-load', autoTurno);
  ok(R.G.combate.fim && R.NEC.lista(h3).every(s => !s.campo), 'luta carregada termina e sincroniza');
  ev('G.combate = null; CB.st = null;');
  /* templo */
  tenta('templo', () => { R.SERV.templo(); const m = R.UI.modais[R.UI.modais.length - 1]; ok(m && m.html().includes('sinal dos pregos'), 'templo reage à Procissão'); });
  R.UI.modais.length = 0;
});

/* ---------- 6b. interface ---------- */
secao('Interface');
if (!SO_BALANCO) tenta('interface', () => {
  R.CBUI.html && ev('G.combate = null');
  ok(R.NEC_UI._feito, 'ganchos tardios (retrato e ficha da sombra) instalados');
  const { nec } = grupo(6, 2, true);
  const s = dar(nec, 'srd_cavaleiro', 'Sor Aldren');
  R.ACOES2.monstro_ficha('nec:srd_cavaleiro');
  let m = R.UI.modais[R.UI.modais.length - 1];
  ok(m && /Sombra de Cavaleiro/.test(m.t) && (m.html().match(/data-a="/g) || []).length >= 2, 'ficha da sombra no combate, com duas saídas');
  R.ACOES2.nec_ficha_viva('srd_cavaleiro');
  m = R.UI.modais[R.UI.modais.length - 1];
  ok(m && m.t === 'Cavaleiro', 'ficha de quem ela foi');
  R.UI.modais.length = 0;
  R.ACOES2.nec_renomear(`${nec.id}:${s.id}`);
  m = R.UI.modais[R.UI.modais.length - 1];
  ok(m && (m.html().match(/data-a="nec_nome/g) || []).length === 2, 'renomear: duas opções');
  R.ACOES2.nec_nome_outro(`${nec.id}:${s.id}`);
  R.ACOES2.nec_nome_ok(`${nec.id}:${s.id}`);
  ok(s.nome && s.nome !== '', 'nome novo aplicado: ' + s.nome);
  R.ACOES2.nec_dispensar(`${nec.id}:${s.id}`);
  m = R.UI.modais[R.UI.modais.length - 1];
  ok(m && (m.html.match(/data-a="/g) || []).length === 2, 'dispensar: duas opções');
  R.UI.modais.length = 0;
  R.ACOES2.nec_mortalha(`${nec.id}:0`); ok(nec.necMortalha === false, 'Mortalha desligada');
  R.ACOES2.nec_mortalha(`${nec.id}:1`); ok(nec.necMortalha === true, 'Mortalha ligada');
  /* templo: entregar uma sombra de gente alivia a alma */
  nec.trevas = 3;
  R.ACOES2.nec_templo();
  m = R.UI.modais[R.UI.modais.length - 1];
  ok(m && (m.html.match(/data-a="/g) || []).length >= 2, 'templo: pelo menos duas opções');
  R.ACOES2.nec_templo_ok(`${nec.id}:${s.id}`);
  ok(!R.NEC.lista(nec).length && nec.trevas === 2, 'as irmãs pregam a sombra de gente: −1 de trevas');
  R.UI.modais.length = 0;
  /* efeito interno para conteúdo de história */
  const fx = ev(`aplicarEfeitos([{ _int: 'nec_sombra', base: 'lobo', nome: 'Presente' }], {})`);
  ok(R.NEC.lista(nec).some(x => x.nome === 'Presente') && fx.length === 1, 'INTERNOS.nec_sombra dá uma sombra');
});

/* ---------- 7. mini-balanço ---------- */
secao('Mini-balanço');
/* o balanço mede a IA das sombras (o modo de antes), para comparar com os números já registrados */
if (!args.includes('--sem-balanco')) tenta('balanço', () => {
  R.NEC.MANUAL = false;
  const rep = +(args[args.indexOf('--rep') + 1]) || (args.includes('--balanco') ? 40 : 12);
  /* Procissão típica de cada nível: o que dá para colher pelo caminho, no teto */
  const PROC = { 1: ['esqueleto'], 5: ['srd_cavaleiro', 'lobo_atroz'], 10: ['srd_dragao_verde_jovem', 'srd_gladiador'] };
  const LUTAS = {
    1: [{ inim: [['inquieto', 3], ['esqueleto', 2]] }, { inim: [['cultista', 4], ['bandido', 2]] }, { reg: 'brumafunda' }],
    5: [{ inim: [['juramentado', 3], ['inquisidor', 1]] }, { inim: [['asp_guerra', 1]] }, { reg: 'durnhal' }, { reg: 'aelvarin' }],
    10: [{ inim: [['imp_memoria', 1]] }, { inim: [['srd_gigante_fogo', 1], ['srd_cavaleiro', 3]] }, { reg: 'limiar' }, { reg: 'mares_cinzentas' }]
  };
  /* pareado: os mesmos três heróis em cada rodada; o quarto é outra classe sorteada ("sem"), a necromante com a Procissão
     típica do nível ("com"), ou ninguém ("três") */
  const tipos = ['sem', 'com', 'tres'];
  const clone = h => JSON.parse(JSON.stringify(h));
  const tabela = [], soma = {};
  for (const nv of NIVEIS) {
    soma[nv] = { sem: [0, 0, 0], com: [0, 0, 0], tres: [0, 0, 0] };
    for (const luta of LUTAS[nv]) {
      const linha = { nv, luta: luta.reg || luta.inim.map(x => x[0]).join('+') };
      const acc = { sem: [0, 0, 0], com: [0, 0, 0], tres: [0, 0, 0] };
      for (let r = 0; r < rep; r++) {
        const base = [heroi(null), heroi(null), heroi(null)];
        if (nv > 1) base.forEach(h => R.autoNivel(h, nv));
        const quarto = heroi(null); if (nv > 1) R.autoNivel(quarto, nv);
        const nec = necro(nv);
        for (const k of tipos) {
          const hs = base.map(clone);
          if (k === 'sem') hs.push(clone(quarto));
          if (k === 'com') hs.push(clone(nec));
          R.novoJogo(hs, { nome: 'balanço' });
          R.G.flags.prologo_fim = true;
          if (k === 'com') { const n = R.G.herois.find(h => h.classe === 'necromante'); for (const b of PROC[nv]) dar(n, b); if (SEM_MORTALHA) n.necMortalha = false; }
          const inim = luta.reg ? R.GER.encontroOrcado(luta.reg, nv) : luta.inim;
          if (!inim || !inim.length) continue;
          const res = lutar(inim, luta.reg ? { orcado: true } : {});
          const g = R.H.grupo();
          acc[k][0] += res.fim === 'vitoria' ? 1 : 0;
          acc[k][1] += res.rodadas;
          acc[k][2] += g.reduce((s, h) => s + Math.max(0, h.pv) / R.H.pvMax(h), 0) / Math.max(1, g.length);
          ev('G.combate = null; CB.st = null;');
        }
      }
      for (const k of tipos) {
        for (let i = 0; i < 3; i++) soma[nv][k][i] += acc[k][i] / rep / LUTAS[nv].length;
        linha[k] = `${Math.round(acc[k][0] / rep * 100)}%`.padStart(4) + ` r${(acc[k][1] / rep).toFixed(1)} pv${Math.round(acc[k][2] / rep * 100)}%`;
      }
      tabela.push(linha);
    }
  }
  console.log(`  ${rep} lutas pareadas por célula · vitórias, rodadas médias, PV que sobram nos heróis · escalonamento das sombras: ${R.NEC.ESCALA ? 'ligado' : 'desligado'}`);
  console.log('  nível luta'.padEnd(46) + '3 + outra classe'.padEnd(22) + '3 + necromante'.padEnd(22) + '3 sozinhos');
  for (const l of tabela) console.log(`  ${String(l.nv).padStart(2)}º ${l.luta.padEnd(40)}${l.sem.padEnd(22)}${l.com.padEnd(22)}${l.tres}`);
  for (const nv of NIVEIS) {
    const f = k => `${Math.round(soma[nv][k][0] * 100)}% pv${Math.round(soma[nv][k][2] * 100)}%`;
    console.log(`  média no ${nv}º: outra classe ${f('sem')} · necromante ${f('com')} · três ${f('tres')}`);
  }
});

console.log(falhas ? `\n${falhas} falha(s) em ${checks} verificações.` : `\nOK — ${checks} verificações, nenhuma falha.`);
process.exit(falhas ? 1 : 0);
