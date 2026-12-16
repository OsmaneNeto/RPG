#!/usr/bin/env node
/* Teste do IMPROVISO (sem navegador): leitura do tom, ação livre em cena, zoeira, a cadeira,
   ação livre fora de cena (lugar, ermo, masmorra, briga), improviso no combate, boatos, diário e save.
   Uso: node tools/teste_improviso.js [--rodadas N] */
'use strict';
const { carregarJogo } = require('./sonda');
const J = carregarJogo();
const args = process.argv.slice(2);
const RODADAS = +(args[args.indexOf('--rodadas') + 1] || 6) || 6;

function corpo(RODADAS) {
  const res = { falhas: [], oks: 0, notas: [] };
  const ok = (c, m) => { if (c) res.oks++; else res.falhas.push(m); };
  const tenta = (rot, fn) => { try { return fn(); } catch (e) { res.falhas.push('EXCEÇÃO em ' + rot + ': ' + String(e && e.stack || e).split('\n').slice(0, 4).join(' | ')); return undefined; } };
  const pn = h => h.nome.split(' ')[0];
  const ultimoModal = () => UI.modais[UI.modais.length - 1];
  const htmlDe = m => (m ? (typeof m.html === 'function' ? m.html() : m.html) : '');

  tenta('novoJogo', () => {
    const hs = [CRI.aleatorio(), CRI.aleatorio(), CRI.aleatorio()];
    hs.forEach((h, i) => { h.nome = ['Brenna Olho-Torto', 'Vasco Corvo-Branco', 'Fiora das Marés'][i]; });
    novoJogo(hs, { nome: 'Teste' });
    UI.tela = 'jogo';
  });
  const [a, b, c] = H.grupo();

  /* ---------- 1. leitura do tom ---------- */
  const itemId = Object.keys(SRD.itens).find(id => { const it = SRD.itens[id]; const w = IMPROVISO.norm(it.n).split(' ')[0]; return !['arma', 'armadura', 'escudo', 'consumivel', 'comida'].includes(it.k) && w.length >= 5 && /^[a-z]+$/.test(w); });
  const itemPal = IMPROVISO.norm(SRD.itens[itemId].n).split(' ')[0];
  darItem(itemId, 1, a);
  const tom = (h, t, onde) => IMPROVISO.ler(h, IMPROVISO.classificar(t), onde || 'povoado').tom;
  ok(tom(a, 'eu ataco o guarda') === 'direto', 'direto: ' + tom(a, 'eu ataco o guarda'));
  ok(tom(a, 'sento e descanso') === 'trivial', 'trivial: ' + tom(a, 'sento e descanso'));
  ok(tom(a, 'danço em cima da mesa cantando bem alto') === 'absurdo', 'absurdo: ' + tom(a, 'danço em cima da mesa cantando bem alto'));
  ok(tom(a, 'pulo do telhado em cima da carroça sem pensar') === 'ousado', 'ousado: ' + tom(a, 'pulo do telhado em cima da carroça sem pensar'));
  const tGen = `amarro a ${itemPal} na viga enquanto ${pn(b)} distrai o guarda`;
  ok(['genial', 'mestre'].includes(tom(a, tGen)), 'genial com item e plano: ' + tom(a, tGen) + ' (' + tGen + ')');
  const tDoido = `danço para o ogro enquanto ${pn(b)} usa a ${itemPal} para amarrar as pernas dele`;
  ok(tom(a, tDoido) === 'doido', 'doido: ' + tom(a, tDoido));
  ok(IMPROVISO.ler(a, IMPROVISO.classificar('ATACO AGORA!!!'), 'ermo').motivos.includes('aos berros'), 'berro lido');
  const cl = IMPROVISO.classificar('danço a dança da galinha');
  ok(cl.per === 'atuacao', 'fallback de perícia para dança: ' + cl.per);
  ok(IMPROVISO.tipoZoeira(a, IMPROVISO.classificar(`coloco um sapo na caneca de ${pn(c)}`)).tipo === 'peca', 'zoeira: peça');
  ok(IMPROVISO.tipoZoeira(a, IMPROVISO.classificar(`desafio ${pn(b)} para uma queda de braço`)).tipo === 'braco', 'zoeira: queda de braço');
  ok(IMPROVISO.tipoZoeira(a, IMPROVISO.classificar(`roubo a bolsa de ${pn(b)}`)).tipo === 'roubo', 'zoeira: roubo');
  ok(IMPROVISO.classificar('estupro').bloqueio || IMPROVISO.classificar('mato a criança').bloqueio, 'bloqueios do LIVRE continuam valendo');

  /* ---------- 2. ação livre numa cena com teste ---------- */
  const cenaTeste = (id) => CENA.dinamica(id, { t: 'Teste', nos: {
    ini: { txt: 'Um portão de ferro e um guarda sonolento.', op: [{ t: 'Forçar o portão', teste: { per: 'atletismo', cd: 12 }, ok: 'dentro', falha: 'fora' }, { t: 'Ir embora', fim: true }] },
    dentro: { txt: 'Dentro.', op: [{ t: 'Seguir', fim: true }, { t: 'Voltar', fim: true }] },
    fora: { txt: 'Fora.', op: [{ t: 'Seguir', fim: true }, { t: 'Voltar', fim: true }] }
  } }, {});
  const cenaLivre = (id) => CENA.dinamica(id, { t: 'Sala', nos: { ini: { txt: 'Uma sala com uma cadeira.', op: [{ t: 'Sair', fim: true }, { t: 'Esperar', fim: true }] } } }, {});
  let vistos = { teste: 0, ok: 0 };
  for (let i = 0; i < RODADAS; i++) {
    tenta('cena teste ' + i, () => {
      cenaTeste('_t_imp_' + i);
      ok(LIVRE.disponivel(), 'LIVRE disponível na cena');
      ok(LIVRE.botaoCena().includes('livre_abrir'), 'botão do LIVRE na cena');
      const r = LIVRE.resolver(a.id, [tGen, tDoido, 'pulo o muro sem pensar', 'danço para o guarda até ele dormir', 'forço o portão'][i % 5]);
      ok(r && r.estado === 'feito', 'resolver feito: ' + JSON.stringify(r));
      if (G.cena) { vistos.teste++; if (G.cena.no === 'dentro') vistos.ok++; ok(['dentro', 'fora'].includes(G.cena.no), 'foi para ok/falha do teste: ' + G.cena.no); }
      G.cena = null;
    });
  }
  res.notas.push(`cena com teste: ${vistos.ok}/${vistos.teste} entraram`);
  ok(IMPROVISO.st().proezas.length > 0, 'proezas registradas');

  /* ---------- 3. zoeira e a cadeira dentro da cena ---------- */
  tenta('zoeira em cena', () => {
    cenaLivre('_t_imp_z');
    const r = LIVRE.resolver(b.id, `coloco um sapo na caneca de ${pn(c)}`);
    ok(r && r.estado === 'feito', 'zoeira feita');
    ok((G.cena.msgs || []).some(m => /Zoeira/.test(m.t)), 'mensagem da zoeira na cena');
    ok(G.cena.no === 'ini', 'zoeira não mexe na cena');
    G.cena = null;
  });
  tenta('cadeira', () => {
    cenaLivre('_t_imp_cad');
    for (const h of [a, b, c]) LIVRE.resolver(h.id, 'examino a cadeira');
    const ms = (G.cena && G.cena.msgs || []).map(m => m.t).join(' | ');
    /* a terceira olhada sai por IMPROVISO.seco: "examina a cadeira mais uma vez" e uma das frases de IMPROVISO.SECO, sorteada */
    ok(/examina a cadeira mais uma vez\./.test(ms), 'a terceira olhada é seca: ' + ms.slice(-300));
    ok(!/%\w/.test(ms) && !/firme e honesto/.test(ms), 'a olhada seca sem marcador sobrando e com o gênero da cadeira: ' + ms.slice(-200));
    G.cena = null;
  });

  /* ---------- 4. fora de cena: lugar com gente, ermo, masmorra, briga ---------- */
  const povo = Object.keys(LOCAIS).find(id => (LOCAIS[id].serv || []).includes('taverna') && !LOCAIS[id].din);
  const ermo = Object.keys(LOCAIS).find(id => !(LOCAIS[id].serv || []).length && !LOCAIS[id].din && !LOCAIS[id].oculta && LOCAIS[id].tipo !== 'ermo');
  const textos = ['toco alaúde na praça e passo o chapéu', 'convenço o mercador a baixar o preço', 'subo no telhado e olho a estrada', 'procuro rastros na lama', 'catar raízes e cogumelos para o jantar', 'lembro das histórias dos mortos daqui', 'bato a carteira de um bêbado', 'danço a dança da galinha no meio do mercado', 'pulo do campanário no monte de feno'];
  for (const [onde, id] of [['povoado', povo], ['ermo', ermo]]) {
    if (!id) { res.falhas.push('sem local para ' + onde); continue; }
    for (let i = 0; i < textos.length; i++) {
      tenta(`fora ${onde} ${i}`, () => {
        G.local = id; G.cena = null; G.combate = null; G.masmorra = null;
        IMPROVISO.st().fora = {};
        UI.modais = [];
        const h = H.grupo()[i % 3];
        h.pv = H.pvMax(h);
        const r = IMPROVISO.resolverFora(h.id, textos[i]);
        ok(r && ['feito', 'pericia'].includes(r.estado), `fora ${onde}: ${textos[i]} -> ${JSON.stringify(r)}`);
        const m = ultimoModal();
        const html = htmlDe(m);
        const bts = (html.match(/<button/g) || []).length;
        ok(bts >= 2, `modal com 2+ saídas (${bts}) em ${onde}: ${textos[i]}`);
        ok(h.pv >= 1, 'improviso fora de combate não derruba');
      });
    }
  }
  tenta('limite por meio dia', () => {
    G.local = povo; IMPROVISO.st().fora = {}; UI.modais = [];
    IMPROVISO.resolverFora(a.id, 'olho em volta'); IMPROVISO.resolverFora(a.id, 'olho em volta de novo');
    ok(!IMPROVISO.quemPode().some(h => h.id === a.id), 'herói esgota as tentativas do meio dia');
    ok(IMPROVISO.botaoLocal().includes('imp_abrir'), 'outros ainda podem');
  });
  tenta('briga na rua', () => {
    G.local = povo; G.cena = null; IMPROVISO.st().fora = {}; UI.modais = [];
    IMPROVISO.resolverFora(b.id, 'dou um soco no taverneiro');
    const html = htmlDe(ultimoModal());
    ok(/imp_briga/.test(html), 'briga oferece desfecho');
    ACOES2.imp_briga();
    ok(G.cena && /_imp_briga_/.test(G.cena.id), 'cena da briga aberta');
    const ops = CENA.opcoes();
    ok(ops.length >= 2, 'briga com 2+ opções');
    const fug = ops.find(o => o.op.teste);
    if (fug) CENA.escolher(fug.i);
    ok(!G.cena || ['fugiu', 'pego'].includes(G.cena.no), 'fuga da briga resolvida: ' + (G.cena && G.cena.no));
    G.cena = null;
  });
  tenta('masmorra', () => {
    G.local = povo; G.cena = null; IMPROVISO.st().fora = {}; UI.modais = [];
    G.masmorra = { local: povo, passo: 0, salas: [], msgs: [] };
    ok(IMPROVISO.ondeEstou() === 'masmorra', 'detecta masmorra');
    ok(UI.opImproviso().includes('imp_abrir'), 'segunda saída da masmorra');
    const r = IMPROVISO.resolverFora(c.id, 'bato nas paredes procurando oco');
    ok(r && r.estado === 'feito', 'improviso na masmorra');
    G.masmorra = null;
  });
  tenta('zoeira fora', () => {
    G.local = povo; IMPROVISO.st().fora = {}; UI.modais = [];
    IMPROVISO.resolverFora(c.id, `desafio ${pn(a)} para uma queda de braço`);
    ok(/Queda de braço/.test(htmlDe(ultimoModal())), 'queda de braço resolvida');
    IMPROVISO.resolverFora(c.id, `desafio ${pn(a)} para uma queda de braço`);
    ok(/já fizeram isso hoje/.test(htmlDe(ultimoModal())), 'não repete no mesmo dia');
  });

  /* ---------- 5. combate ---------- */
  const lutar = (inim, fuga) => { G.cena = null; G.masmorra = null; for (const h of H.grupo()) { h.pv = H.pvMax(h); h.conds = []; h.caiuMorto = false; } BATALHA.iniciar({ inim, titulo: 'Teste', fuga: fuga !== false }); };
  const vez = () => { const st = G.combate; return st && !st.fim && st.aguardando ? H.porId(st.aguardando) : null; };
  const tipos = ['empurrar', 'agarrar', 'arremessar', 'distrair', 'intimidar', 'provocar', 'esconder', 'fingir', 'estabilizar', 'negociar', 'oferecer'];
  let usados = 0;
  for (let rod = 0; rod < RODADAS; rod++) {
    tenta('combate ' + rod, () => {
      lutar([[rod % 2 ? 'bandido' : 'lobo', 3]].filter(([id]) => BEST[id]));
      let guarda = 0;
      while (G.combate && !G.combate.fim && guarda++ < 80) {
        const h = vez();
        if (!h) break;
        const ac = CB.acoes(h);
        if (ac.some(x => x.id === 'improvisar')) {
          const inim = CB.inimAtivos();
          const st = G.combate, e = IMPCB.est(st);
          const op = guarda % 4 === 0 && e.els.some(x => !e.usados[x]) ? { tipo: 'elemento', el: e.els.find(x => !e.usados[x]) } : guarda % 5 === 0 ? { tipo: IMPCB.intencao('jogo a cadeira na cabeça dele'), texto: 'jogo a cadeira na cabeça dele' } : { tipo: tipos[guarda % tipos.length] };
          const alvo = op.tipo === 'estabilizar' ? (CB.heroisCB().find(x => x.pv <= 0 && !x.caiuMorto) || {}).id : inim[0] && inim[0].uid;
          CB.executar(h, { id: 'improvisar', opc: op, alvo });
          usados++;
        }
        if (G.combate && !G.combate.fim && G.combate.aguardando === h.id) {
          const al = CB.inimAtivos()[0];
          if (al && CB.acoes(h).some(x => x.id === 'ataque_extra')) CB.executar(h, { id: 'ataque_extra', alvo: al.uid });
          CB.executar(h, { id: 'fim' });
        }
      }
      ok(G.combate && G.combate.fim, 'combate terminou (' + (G.combate && G.combate.fim) + ')');
      if (G.combate && G.combate.fim) BATALHA.sair();
    });
  }
  ok(usados > 10, 'improvisos no combate: ' + usados);
  tenta('intenção do texto', () => {
    lutar([['bandido', 2]]);
    ok(IMPCB.intencao('jogo a cadeira na cabeça dele') === 'arremessar', 'cadeira = arremessar');
    ok(IMPCB.intencao('agarro ele pelo pescoço') === 'agarrar', 'agarrar');
    ok(IMPCB.intencao('me rendo e ofereço ouro') === 'negociar', 'negociar');
    ok(IMPCB.intencao('finjo de morto') === 'fingir', 'fingir');
    const h = vez();
    if (h) {
      ok(CB.acoes(h).some(x => x.id === 'improvisar' && x.grupo === 'imp'), 'ação Improvisar no turno');
      ok(/Improvisar/.test(CBUI.painel(h)), 'grupo Improvisar no painel');
      tenta('menu', () => { UI.modais = []; IMPCB.menu(h); const html = htmlDe(ultimoModal()); ok((html.match(/data-a="impcb"/g) || []).length >= 5, 'menu com opções'); });
    }
    if (G.combate) { G.combate.fim = 'fuga'; BATALHA.sair(); }
  });
  tenta('chefe não negocia', () => {
    const chefe = Object.keys(BEST).find(id => BEST[id].chefe);
    lutar([[chefe, 1]]);
    const h = vez();
    if (h) { const d = IMPCB.disponiveis(h).find(x => x.id === 'negociar'); ok(d && d.motivo, 'negociar bloqueado com chefe'); }
    if (G.combate) { G.combate.fim = 'fuga'; BATALHA.sair(); }
  });
  tenta('fingir tira da mira', () => {
    lutar([['bandido', 2]]);
    const h = vez();
    if (h) {
      const st = G.combate; const e = IMPCB.est(st);
      e.finge[h.id] = st.rodada + 1;
      const m = CB.inimAtivos()[0];
      let vezes = 0;
      for (let i = 0; i < 30; i++) { const al = CB.escolherAlvo(m, m.ac[0]); if (al && al.id === h.id) vezes++; }
      ok(vezes === 0 || H.grupo().length === 1, 'quem finge não é mirado: ' + vezes);
      ok(!(h.conds || []).some(c => c._imp), 'a marca temporária some');
    }
    if (G.combate) { G.combate.fim = 'fuga'; BATALHA.sair(); }
  });

  /* ---------- 6. memória ---------- */
  tenta('boato', () => {
    G.dia += 3;
    const outro = Object.keys(LOCAIS).find(id => (LOCAIS[id].serv || []).includes('taverna') && id !== povo && LOCAIS[id].reg === LOCAIS[povo].reg) || povo;
    let t = '';
    for (let i = 0; i < 30 && !t; i++) { IMPROVISO.st().boato = {}; t = IMPROVISO.boato(outro); }
    ok(!!t, 'a taverna conta uma proeza');
    res.notas.push('boato: ' + t);
    ok(!/%[a-zA-Z]/.test(t), 'boato sem marcador sobrando');
    G.local = outro; UI.modais = [];
    SERV.rumores();
    ok(/Rumores/.test(ultimoModal().t), 'rumores abrem');
  });
  tenta('lembrança', () => {
    const p = { nome: 'Hilda Torta', local: povo, g: 'f' };
    let t = '';
    for (let i = 0; i < 40 && !t; i++) t = IMPROVISO.lembranca(p);
    ok(!!t || !IMPROVISO.st().proezas.some(x => x.l === povo && x.tom !== 'direto'), 'quem estava lá lembra: ' + t);
  });
  tenta('diário', () => {
    for (const aba of ['proezas', 'viagens', 'missoes', 'mundo', 'cronica']) { UI.abaDiario = aba; const html = UI.htmlDiario(); ok(html.length > 50, 'diário ' + aba); }
    const html = IMPROVISO.htmlDiario();
    ok(/Proezas e vexames/.test(html), 'seção de proezas');
  });
  tenta('alcunha', () => {
    const s = IMPROVISO.st(); s.conta[a.id] = { ousado: 5 }; a.alcunha = null;
    const out = []; IMPROVISO.alcunha(a, out);
    ok(a.alcunha === 'Pé-no-Abismo', 'alcunha por apostas: ' + a.alcunha);
  });
  tenta('tela do lugar', () => {
    G.local = povo; G.cena = null; G.combate = null; IMPROVISO.st().fora = {};
    const html = UI.htmlLocal();
    ok(/Por conta de vocês/.test(html) && /imp_abrir/.test(html), 'botões na tela do lugar');
  });
  tenta('save', () => {
    const snap = JSON.parse(JSON.stringify(G));
    ok(snap.improviso && snap.improviso.proezas.length > 0, 'G.improviso vai para o save');
    ok(!JSON.stringify(snap.improviso).includes('function'), 'save só com dados');
  });
  res.notas.push(`proezas: ${IMPROVISO.st().proezas.length} · tons: ${JSON.stringify(IMPROVISO.st().proezas.reduce((o, p) => (o[p.tom] = (o[p.tom] || 0) + 1, o), {}))}`);
  return res;
}

const res = J.ev('(' + corpo.toString() + ')(' + RODADAS + ')');
for (const n of res.notas) console.log('·', n);
for (const f of res.falhas) console.log('FALHA:', f);
console.log(`\n${res.oks} ok, ${res.falhas.length} falha(s).`);
process.exitCode = res.falhas.length ? 1 : 0;
