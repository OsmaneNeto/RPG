/* Crônicas de Vaelmor — o Bestiário, a segunda aba da Biblioteca (js/biblioteca.js).
   As criaturas de BEST (js/bestiario*.js e as que o conteúdo cria), com a figura do acervo (ACERVO.figura e
   ACERVO.monstro; o Seraphim só pela capa do vídeo, IMAGEM.capaVideo, nunca por desenho).

   Registro de vitória: G.vencidos[id] = { n, primeiro: dia, onde }, gravado por CB.encerrar('vitoria') (js/combate.js)
   para cada inimigo que caiu a 0 PV numa luta que o grupo venceu. Fuga e derrota não contam. Saves de antes do
   registro ganham, na primeira abertura, os aspectos destruídos e os imperadores mortos (sem dia nem lugar).

   Duas visões (o Modo do mestre fica em js/mestre.js):
     jogador  só as criaturas vencidas; as outras aparecem como "?" e "N criaturas ainda desconhecidas". A ficha mostra a
              figura, o nome, o tipo, o tamanho em palavras, uma descrição curta sem números, quantas vezes foi vencida
              (a primeira onde e em que dia) e o que o grupo aprendeu lutando, em palavras: na 1.ª vitória, a aparência
              e uma ou duas forças; na 3.ª, as defesas (resistências e imunidades); na 5.ª, o ponto fraco.
              Nunca CA, PV, atributos, bônus, dano em número, ND, XP, saque, fases de chefe nem onde aparece.
     mestre   todas, com a ficha inteira do SRD (IMAGEM.bloco), onde aparecem (tabelas de encontro das regiões,
              masmorras e as cenas que lutam com ela), o saque e se o grupo já a venceu. Filtros por tipo, ND, região
              e "só vencidas".

     BESTIARIO.registrar(st)      chamado no fim da luta vencida (st = CB.st)
     BESTIARIO.vencidos()         G.vencidos (com a migração dos saves antigos)
     BESTIARIO.nivel(id)          0 desconhecida, 1 vista, 2 defesas, 3 ponto fraco
     BESTIARIO.saber(id)          o que o jogador sabe: { forcas, defesas, fraquezas, proximo } (só palavras)
     BESTIARIO.fichaLuta(id)      a ficha do botão "ficha" do combate, na visão de jogador
     BESTIARIO.corpo()            o HTML da aba (topo + lista + ficha), dentro da janela da Biblioteca */
'use strict';

const BESTIARIO = {
  st: { tipo: 'todos', nd: 'todos', reg: '', vencidos: 0, sel: null },
  TIPOS: [['morto-vivo', 'Mortos-vivos'], ['humanoide', 'Humanoides'], ['fera', 'Feras'], ['monstruosidade', 'Monstruosidades'], ['aberracao', 'Aberrações'], ['gosma', 'Gosmas'], ['planta', 'Plantas'], ['fada', 'Fadas'], ['elemental', 'Elementais'], ['constructo', 'Constructos'], ['gigante', 'Gigantes'], ['dragao', 'Dragões'], ['corruptor', 'Corruptores'], ['celestial', 'Celestiais'], ['aspecto', 'Aspectos'], ['imperador', 'Imperadores'], ['outro', 'Outras']],
  TIPO_N: { 'morto-vivo': 'Morto-vivo', humanoide: 'Humanoide', fera: 'Fera', monstruosidade: 'Monstruosidade', aberracao: 'Aberração', gosma: 'Gosma', planta: 'Planta', fada: 'Fada', elemental: 'Elemental', constructo: 'Constructo', gigante: 'Gigante', dragao: 'Dragão', corruptor: 'Corruptor', celestial: 'Celestial', aspecto: 'Aspecto', imperador: 'Imperador' },
  TAM_P: { mi: 'miúdo', pe: 'pequeno', me: 'do tamanho de uma pessoa', gr: 'grande', en: 'enorme', ga: 'imenso' },
  /* descrição de reserva, para quem não traz uma (sem números) */
  TIPO_DESC: {
    'morto-vivo': 'Um morto que não ficou no chão.', humanoide: 'Gente, ou algo que já foi gente.', fera: 'Um bicho, tão perigoso quanto parece.',
    monstruosidade: 'Uma criatura que não devia existir, e existe.', aberracao: 'Algo que a mente não aceita olhar por muito tempo.',
    gosma: 'Uma massa viva que come o que encontra.', planta: 'Uma planta que se move e tem fome.', fada: 'Uma criatura das matas antigas, de regras próprias.',
    elemental: 'Um pedaço vivo do próprio mundo: fogo, água, pedra ou vento.', constructo: 'Uma coisa feita, que se move sem vida.',
    gigante: 'Um gigante, do tamanho das histórias.', dragao: 'Um dragão, e isso basta.', corruptor: 'Algo de fora do mundo, que apodrece o que toca.',
    celestial: 'Uma criatura de luz, e nem por isso amiga.', aspecto: 'Uma das coisas que o mundo teme, com corpo.', imperador: 'Um dos que reinam sobre Vaelmor.'
  },
  ND: [['todos', 'Qualquer ND'], ['0-1', 'ND até 1'], ['2-4', 'ND 2 a 4'], ['5-10', 'ND 5 a 10'], ['11+', 'ND 11 ou mais']],

  /* ---------- dados ---------- */
  esc: s => (typeof U !== 'undefined' ? U.esc(s == null ? '' : s) : String(s == null ? '' : s)),
  mestre: () => typeof MESTRE !== 'undefined' && !!MESTRE.ativo(),
  temG: () => typeof G !== 'undefined' && !!G,
  /* aliados de história (que lutam ao lado do grupo) não entram */
  ids: () => (typeof BEST === 'undefined' ? [] : Object.keys(BEST).filter(id => BEST[id] && !BEST[id].aliado)),
  vencidos() {
    if (!BESTIARIO.temG()) return {};
    if (!G.vencidos || typeof G.vencidos !== 'object') {
      G.vencidos = {};
      /* saves antigos: o que dá para saber sem o registro (sem dia nem lugar) */
      for (const id of BESTIARIO.ids()) {
        const m = BEST[id];
        if ((m.asp && G.aspectos && G.aspectos[m.asp] === 'destruido') || (m.imp && m.tipo === 'imperador' && G.imperadores && G.imperadores[m.imp] === 'morto')) G.vencidos[id] = { n: 1, primeiro: null, onde: null, antigo: 1 };
      }
    }
    return G.vencidos;
  },
  /* onde o grupo está agora, para o registro */
  lugar() {
    try {
      const L = typeof LOCAIS !== 'undefined' ? LOCAIS : {};
      if (G.masmorra) { const l = L[G.masmorra.local || G.local]; const n = G.masmorra.n || (l && l.mas && l.mas.n); if (n) return n; }
      if (G.viagem && G.viagem.destino && L[G.viagem.destino]) return `na estrada para ${L[G.viagem.destino].n}`;
      if (L[G.local]) return L[G.local].n;
    } catch (e) { /* segue */ }
    return null;
  },
  registrar(st) {
    if (!BESTIARIO.temG() || !st || !Array.isArray(st.inim)) return 0;
    const v = BESTIARIO.vencidos();
    let n = 0;
    for (const m of st.inim) {
      if (!m || m.pv > 0 || typeof BEST === 'undefined' || !BEST[m.id]) continue;
      const r = v[m.id] = v[m.id] || { n: 0, primeiro: Math.floor(G.dia || 1), onde: BESTIARIO.lugar() };
      r.n = (r.n || 0) + 1;
      n++;
    }
    return n;
  },
  vezes: id => ((BESTIARIO.vencidos()[id] || {}).n || 0),
  nivel(id) { const n = BESTIARIO.vezes(id); return n >= 5 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0; },
  conhecida: id => BESTIARIO.mestre() || BESTIARIO.vezes(id) > 0,
  faltam() { return BESTIARIO.ids().filter(id => !BESTIARIO.vezes(id)).length; },
  grupo(id) { const t = BEST[id].tipo; return BESTIARIO.TIPO_N[t] ? t : 'outro'; },
  tam(id) {
    const m = BEST[id], v = String(m.tamanho || m.tam || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    if (v) return /^mi/.test(v) ? 'mi' : /^pe/.test(v) ? 'pe' : /^gr/.test(v) ? 'gr' : /^en/.test(v) ? 'en' : /^(ime|col|ga)/.test(v) ? 'ga' : 'me';
    try { if (typeof RETRATOS !== 'undefined' && RETRATOS._classe) { const p = RETRATOS._classe(id); if (p && p.tam) return p.tam; } } catch (e) { /* sem retratos */ }
    return 'me';
  },
  /* a descrição sem número nem termo de regra; sem nenhuma frase que sirva, a do tipo */
  descCurta(id) {
    const m = BEST[id], frases = String(m.desc || '').match(/[^.!?]+[.!?]+/g) || (m.desc ? [m.desc] : []);
    const boas = frases.map(s => s.trim()).filter(s => s && !/\d|\b(PV|CA|ND|CD|XP|pontos de vida|classe de armadura|salvaguarda|vantagem|desvantagem|rodada|turno)\b/i.test(s));
    return boas.slice(0, 2).join(' ') || BESTIARIO.TIPO_DESC[m.tipo] || 'Uma criatura de Vaelmor.';
  },
  nd: id => (typeof U !== 'undefined' ? U.ndNum(BEST[id].nd) : +BEST[id].nd || 0),
  faixaNd(id) { const v = BESTIARIO.nd(id); return v <= 1 ? '0-1' : v <= 4 ? '2-4' : v <= 10 ? '5-10' : '11+'; },

  /* ---------- o que se aprende lutando (só palavras) ---------- */
  DANO_P: { cort: 'cortes', perf: 'estocadas e flechas', cont: 'pancadas', fogo: 'fogo', frio: 'frio', raio: 'raios', trov: 'trovão', acido: 'ácido', ven: 'veneno', necro: 'energia necrótica', rad: 'luz radiante', psi: 'ataques à mente', ener: 'energia mágica' },
  GOLPE_P: { fogo: 'os golpes queimam', frio: 'os golpes gelam', necro: 'os golpes murcham a carne', psi: 'fere a mente', rad: 'fere com luz', raio: 'os golpes dão choque', acido: 'os golpes corroem', trov: 'os golpes estrondam', ener: 'fere com magia pura' },
  COND_P: { paralisado: 'paralisa', envenenado: 'envenena', amedrontado: 'amedronta', queimando: 'põe fogo em quem acerta', afogando: 'afoga', caido: 'derruba', atordoado: 'atordoa', contido: 'prende e agarra', dominado: 'domina a mente', faminto: 'deixa com fome', incapacitado: 'deixa sem ação', envelhecido: 'envelhece quem toca', esquecido: 'rouba a memória', cego: 'cega', zombado: 'provoca e confunde', adormecido: 'faz dormir', banido: 'manda para longe' },
  CIMU_P: { envenenado: 'não pode ser envenenado', caido: 'não cai', contido: 'não se deixa prender', paralisado: 'não pode ser paralisado', amedrontado: 'não sente medo', dominado: 'não pode ser dominado', atordoado: 'não fica atordoado', afogando: 'não precisa respirar', cego: 'não precisa dos olhos', adormecido: 'não dorme', exausto: 'não se cansa', enfeiticado: 'não pode ser enfeitiçado' },
  FRACO_ATR: {
    for: 'é fraco de corpo: cede a quem o empurra ou agarra', des: 'é lento: não escapa do que se espalha, como fogo e explosões',
    con: 'é frágil: venenos e golpes que pegam o corpo o derrubam', int: 'tem a mente simples: cai em ilusões e truques',
    sab: 'distrai-se fácil: cede a feitiços que pegam a vontade', car: 'tem a vontade fraca: cede a quem o enfeitiça ou o expulsa'
  },
  VOA: /morceg|corvo|estirge|abutre|harpia|g[aá]rgula|mariposa|vespa|serpe|drag[aã]o|fantasma|espectro|apari[cç][aã]o|f[aá]tuo|asas|alad/i,
  voa(id) {
    const m = BEST[id];
    if (/voo|voa/i.test(String(m.desl || ''))) return true;
    if ((m.tracos || []).some(t => /asa|voo|voa/i.test(Array.isArray(t) ? t[0] : t))) return true;
    try { if (typeof RETRATOS !== 'undefined' && RETRATOS._classe) { const p = RETRATOS._classe(id); if (p && (['ave', 'enxame_ave', 'espectro', 'dragao'].includes(p.plano) || p.asas)) return true; } } catch (e) { /* sem retratos */ }
    return BESTIARIO.VOA.test(`${id} ${m.n}`);
  },
  tracos(id) {
    const m = BEST[id], ac = m.ac || [], forcas = [], defesas = [], fraquezas = [];
    const pus = (l, s) => { if (s && !l.includes(s)) l.push(s); };
    if (BESTIARIO.voa(id)) pus(forcas, 'voa');
    if (m.matilha) pus(forcas, 'ataca em bando');
    if (m.regen) pus(forcas, 'regenera as feridas');
    if (m.drena) pus(forcas, 'drena a vida de quem fere');
    if ((m.multi || []).length > 1) pus(forcas, 'ataca várias vezes seguidas');
    if (ac.some(a => a.dist)) pus(forcas, 'ataca de longe');
    if (ac.some(a => (a.alvos || 1) > 1)) pus(forcas, 'atinge vários de uma vez');
    if (ac.some(a => a.t === 'ven' || (a.x || []).some(x => x.t === 'ven'))) pus(forcas, 'envenena');
    for (const a of ac) if (a.c && BESTIARIO.COND_P[a.c[0]]) pus(forcas, BESTIARIO.COND_P[a.c[0]]);
    if (ac.some(a => a.magia)) pus(forcas, 'conjura magias');
    if (ac.some(a => a.inv)) pus(forcas, 'chama outros para a luta');
    if (ac.some(a => a.cura && !a.si)) pus(forcas, 'cura os aliados');
    if (ac.some(a => a.cura && a.si)) pus(forcas, 'fecha as próprias feridas');
    if (m.aura) pus(forcas, 'a presença dele já fere ou assusta quem está perto');
    if (m.turnos === 2) pus(forcas, 'age duas vezes quando cercado');
    if (m.lend) pus(forcas, 'reage entre os golpes de vocês');
    if (m.fort) pus(forcas, 'teimoso: às vezes se levanta de novo');
    for (const a of ac) { const t = BESTIARIO.GOLPE_P[a.t] || ((a.x || [])[0] && BESTIARIO.GOLPE_P[a.x[0].t]); if (t) pus(forcas, t); }
    /* nada fora do comum: o jeito de atacar, pelo nome do golpe */
    if (!forcas.length && ac[0] && ac[0].n) pus(forcas, `ataca com ${String(ac[0].n).toLowerCase()}`);
    /* defesas */
    const D = t => BESTIARIO.DANO_P[t] || t;
    if ((m.imu || []).length) pus(defesas, `imune a ${BESTIARIO.lista(m.imu.map(D))}`);
    const res = m.res || [], fis = ['cort', 'perf', 'cont'];
    if (fis.every(t => res.includes(t))) pus(defesas, 'resiste a golpes de arma');
    const resto = res.filter(t => !(fis.every(x => res.includes(x)) && fis.includes(t)));
    if (resto.length) pus(defesas, `resiste a ${BESTIARIO.lista(resto.map(D))}`);
    for (const c of m.cimu || []) pus(defesas, BESTIARIO.CIMU_P[c] || `não fica ${(typeof SRD !== 'undefined' && SRD.cond[c] ? SRD.cond[c].n : c).toLowerCase()}`);
    /* ponto fraco */
    for (const t of m.vul || []) pus(fraquezas, `sofre em dobro com ${D(t)}`);
    if (m.regen) pus(fraquezas, 'fogo ou ácido param a regeneração');
    if (m.fort) pus(fraquezas, 'luz radiante ou um golpe certeiro o derrubam de vez');
    const mods = m.m || [0, 0, 0, 0, 0, 0], at = ['for', 'des', 'con', 'int', 'sab', 'car'];
    let pior = 0; for (let i = 1; i < 6; i++) if ((mods[i] || 0) < (mods[pior] || 0)) pior = i;
    pus(fraquezas, BESTIARIO.FRACO_ATR[at[pior]]);
    return { forcas, defesas, fraquezas };
  },
  lista: l => (typeof U !== 'undefined' ? U.lista(l) : l.join(', ')),
  EXT: ['', 'uma', 'duas', 'três', 'quatro', 'cinco'],
  saber(id) {
    const nv = BESTIARIO.nivel(id), t = BESTIARIO.tracos(id), n = BESTIARIO.vezes(id);
    if (!nv) return null;
    const falta = k => `${BESTIARIO.EXT[k] || k} ${k === 1 ? 'vitória' : 'vitórias'}`;
    return {
      nivel: nv,
      forcas: nv === 1 ? t.forcas.slice(0, 2) : t.forcas,
      defesas: nv >= 2 ? (t.defesas.length ? t.defesas : ['nenhuma defesa fora do comum']) : null,
      fraquezas: nv >= 3 ? t.fraquezas : null,
      proximo: nv === 1 ? `Com mais ${falta(3 - n)}, vocês aprendem como ela se defende.` : nv === 2 ? `Com mais ${falta(5 - n)}, vocês descobrem o ponto fraco.` : 'Vocês já sabem tudo o que se aprende lutando.'
    };
  },
  registroTxt(id) {
    const r = BESTIARIO.vencidos()[id];
    if (!r || !r.n) return '';
    if (r.antigo && r.primeiro == null) return `Vencida ${r.n === 1 ? 'uma vez' : r.n + ' vezes'}, antes de este registro começar.`;
    const onde = r.onde ? `em ${r.onde}` : 'num lugar sem nome', dia = r.primeiro != null ? `, no dia ${r.primeiro}` : '';
    return r.n === 1 ? `Vencida uma vez, ${onde}${dia}.` : `Vencida ${r.n} vezes; a primeira ${onde}${dia}.`;
  },

  /* ---------- imagens ---------- */
  semDesenho: id => typeof IMAGEM !== 'undefined' && IMAGEM.semDesenho && IMAGEM.semDesenho(id),
  arte(id, modo) {
    if (typeof ACERVO === 'undefined') return null;
    try {
      const F = ACERVO.figuras || {}, figPropria = !!(F.monstros && F.monstros[id]), retPropio = !!(ACERVO.monstros && ACERVO.monstros[id]);
      const fig = () => { const f = ACERVO.figura(id); return f ? Object.assign({ fig: 1 }, f) : null; };
      const ret = () => ACERVO.monstro(id);
      if (modo === 'ficha') return (figPropria && fig()) || (retPropio && ret()) || fig() || ret();
      return (retPropio && ret()) || (figPropria && fig()) || ret() || fig();
    } catch (e) { return null; }
  },
  img(id, modo) {
    const m = BEST[id], E = BESTIARIO.esc;
    if (BESTIARIO.semDesenho(id)) return typeof IMAGEM !== 'undefined' && IMAGEM.capaVideo ? IMAGEM.capaVideo(modo === 'ficha' ? 'g' : 'm', 'bst-capa') : '';
    const a = BESTIARIO.arte(id, modo);
    if (a && a.src) return `<img class="${modo === 'ficha' ? 'bst-fig' : 'bst-ret'}${a.fig ? ' recorte' : ''}" src="${E(a.src)}" alt="${E(m.n)}" loading="lazy" decoding="async" draggable="false">`;
    return typeof IMAGEM !== 'undefined' ? IMAGEM.monstro(id, modo === 'ficha' ? 'g' : 'm', m.chefe ? 'chefe' : '') : '';
  },
  credito(id) {
    if (BESTIARIO.semDesenho(id)) return 'Imagem: capa do vídeo de Toolzilla (YouTube)';
    const a = BESTIARIO.arte(id, 'ficha'), c = a && a.credito;
    return c ? [c.autor, c.t, c.ano].filter(Boolean).join(', ') : '';
  },

  /* ---------- mestre: onde aparece e saque ---------- */
  onde(id) {
    const c = typeof BIBLIOTECA !== 'undefined' && BIBLIOTECA.conteudo ? BIBLIOTECA.conteudo().lutas[id] : null;
    return c ? c.txt : [];
  },
  regioes(id) {
    const c = typeof BIBLIOTECA !== 'undefined' && BIBLIOTECA.conteudo ? BIBLIOTECA.conteudo().lutas[id] : null;
    return c ? c.reg : [];
  },
  saque(id) {
    const m = BEST[id];
    const xp = typeof SRD !== 'undefined' && SRD.xpND ? SRD.xpND[m.nd] : null;
    return [m.ouro ? `Moedas nos corpos: ${m.ouro} po por criatura.` : 'Nenhuma moeda.',
      'Depois de qualquer luta vencida, às vezes um frasco de poção de cura.',
      xp != null ? `${xp.toLocaleString('pt-BR')} XP por criatura, divididos entre os heróis de pé.` : ''].filter(Boolean);
  },

  /* ---------- tela ---------- */
  passa(id) {
    const st = BESTIARIO.st, mestre = BESTIARIO.mestre();
    if (st.tipo !== 'todos' && BESTIARIO.grupo(id) !== st.tipo) return false;
    if (mestre && st.nd !== 'todos' && BESTIARIO.faixaNd(id) !== st.nd) return false;
    if (mestre && st.reg && !BESTIARIO.regioes(id).includes(st.reg)) return false;
    if (st.vencidos && !BESTIARIO.vezes(id)) return false;
    const q = typeof BIBLIOTECA !== 'undefined' ? BIBLIOTECA.st.busca : '';
    if (q && !BIBLIOTECA.norm(BEST[id].n).includes(BIBLIOTECA.norm(q))) return false;
    return true;
  },
  card(id) {
    const m = BEST[id], E = BESTIARIO.esc, mestre = BESTIARIO.mestre(), n = BESTIARIO.vezes(id);
    const sub = mestre ? `ND ${m.nd} · ${(BESTIARIO.TIPO_N[m.tipo] || m.tipo || '').toLowerCase()}` : (n === 1 ? 'vencida uma vez' : `vencida ${n} vezes`);
    return `<button class="bib-card bst-card${BESTIARIO.st.sel === id ? ' sel' : ''}${m.chefe ? ' chefe' : ''}" data-a="bst_sel" data-v="${id}" data-bn="${E(typeof BIBLIOTECA !== 'undefined' ? BIBLIOTECA.norm(m.n) : m.n)}">
      <span class="bib-mold bst-mold">${BESTIARIO.img(id, 'card')}${mestre && n ? '<i class="bib-teve" title="O grupo já venceu">●</i>' : ''}</span>
      <b>${E(m.n)}</b><small>${E(sub)}</small></button>`;
  },
  /* a ficha do jogador (sem nenhum número da ficha do monstro) */
  htmlJogador(id, op) {
    op = op || {};
    const m = BEST[id], E = BESTIARIO.esc, s = BESTIARIO.saber(id);
    const cab = `${op.semVolta ? '' : '<button class="sec bib-volta" data-a="bst_sel" data-v="">← Voltar à lista</button>'}
      <div class="bib-palco bst-palco">${BESTIARIO.img(id, 'ficha')}</div><p class="bib-cred">${E(BESTIARIO.credito(id))}</p>
      <p class="sobre">${E(BESTIARIO.TIPO_N[m.tipo] || 'Criatura')} · ${E(BESTIARIO.TAM_P[BESTIARIO.tam(id)])}</p>
      <h2 class="bib-nome">${E(m.n)}</h2>`;
    if (!s) return `<article class="bib-ficha-in">${cab}<p class="bib-desc bib-ainda">Vocês ainda não conhecem esta criatura.</p></article>`;
    const ul = l => `<ul class="bib-faz">${l.map(x => `<li>${E(x.charAt(0).toUpperCase() + x.slice(1))}.</li>`).join('')}</ul>`;
    return `<article class="bib-ficha-in">${cab}
      <p class="bib-desc">${E(BESTIARIO.descCurta(id))}</p>
      <p class="bst-reg">${E(BESTIARIO.registroTxt(id))}</p>
      <h4>O que vocês sabem</h4>${s.forcas.length ? ul(s.forcas) : '<p class="bib-onde">Nada fora do comum: morde, corta, bate.</p>'}
      ${s.defesas ? `<h4>Como se defende</h4>${ul(s.defesas)}` : ''}
      ${s.fraquezas ? `<h4>Ponto fraco</h4>${ul(s.fraquezas)}` : ''}
      <p class="mini bst-prox">${E(s.proximo)}</p></article>`;
  },
  htmlMestre(id, op) {
    op = op || {};
    const m = BEST[id], E = BESTIARIO.esc, r = BESTIARIO.vencidos()[id];
    const onde = BESTIARIO.onde(id), regs = BESTIARIO.regioes(id).map(x => (typeof REGIOES !== 'undefined' && REGIOES[x] ? REGIOES[x].n : x));
    const bloco = typeof IMAGEM !== 'undefined' && IMAGEM.bloco ? IMAGEM.bloco(id) : '';
    return `<article class="bib-ficha-in bst-mestre">
      ${op.semVolta ? '' : '<button class="sec bib-volta" data-a="bst_sel" data-v="">← Voltar à lista</button>'}
      <div class="bib-palco bst-palco">${BESTIARIO.img(id, 'ficha')}</div><p class="bib-cred">${E(BESTIARIO.credito(id))}</p>
      <p class="sobre">${E(BESTIARIO.TIPO_N[m.tipo] || m.tipo || 'Criatura')} · ${E(BESTIARIO.TAM_P[BESTIARIO.tam(id)])} · ND ${E(m.nd)}${m.chefe ? ' · <span class="bib-tag">chefe</span>' : ''}</p>
      ${bloco}
      <h4>Onde aparece</h4>${onde.length ? `<ul class="bib-faz">${onde.slice(0, 24).map(x => `<li>${E(x)}</li>`).join('')}${onde.length > 24 ? `<li>e mais ${onde.length - 24}</li>` : ''}</ul>` : '<p class="bib-onde">Em nenhuma tabela nem cena conhecida (invocada por outra criatura ou criada por um efeito).</p>'}
      ${regs.length ? `<p class="bib-onde"><b>Regiões:</b> ${E(BESTIARIO.lista(regs))}.</p>` : ''}
      <h4>Saque</h4><ul class="bib-faz">${BESTIARIO.saque(id).map(x => `<li>${E(x)}</li>`).join('')}</ul>
      <h4>O grupo</h4><p class="bib-onde">${r && r.n ? E(BESTIARIO.registroTxt(id)) + ` Na visão dos jogadores: ${['', 'aparência e primeiras forças', 'também as defesas', 'tudo, com o ponto fraco'][BESTIARIO.nivel(id)]}.` : 'Ainda não a venceu.'}</p>
    </article>`;
  },
  htmlFicha(id) {
    const mestre = BESTIARIO.mestre();
    if (id && BEST[id] && (mestre || BESTIARIO.vezes(id))) return mestre ? BESTIARIO.htmlMestre(id) : BESTIARIO.htmlJogador(id);
    const n = BESTIARIO.faltam(), total = BESTIARIO.ids().length;
    return `<div class="bib-intro"><p class="sobre">O bestiário</p><h2 class="bib-nome">O que anda por Vaelmor</h2>
      ${mestre ? '<p class="bib-desc">Modo do mestre: todas as criaturas, com a ficha inteira do SRD, onde aparecem e o saque.</p>'
      : '<p class="bib-desc">Cada criatura que o grupo derruba numa luta vencida entra aqui. Quanto mais vezes vocês a vencem, mais sabem dela: primeiro o jeito e as forças, depois como se defende, por fim o ponto fraco.</p>'}
      <p class="bib-falta">${n ? `${mestre ? 'O grupo ainda não venceu' : 'Faltam'} ${n} de ${total} criaturas.` : 'Vocês já venceram todas as criaturas que existem.'}</p>
      <p class="mini">Escolha uma criatura na lista para abrir a ficha.</p></div>`;
  },
  corpo() {
    BESTIARIO.css();
    const st = BESTIARIO.st, mestre = BESTIARIO.mestre(), E = BESTIARIO.esc;
    if (!mestre) { st.nd = 'todos'; st.reg = ''; }
    const ids = BESTIARIO.ids(), conhecidas = ids.filter(id => mestre || BESTIARIO.vezes(id));
    if (st.sel && !conhecidas.includes(st.sel)) st.sel = null;
    const ordem = id => [BESTIARIO.nd(id), BEST[id].n];
    const chip = (a, v, n, on) => `<button class="bib-chip${on ? ' on' : ''}" data-a="${a}" data-v="${v}" aria-pressed="${on ? 'true' : 'false'}">${n}</button>`;
    const tiposComuns = BESTIARIO.TIPOS.filter(([t]) => conhecidas.some(id => BESTIARIO.grupo(id) === t));
    const grupos = BESTIARIO.TIPOS.map(([t, n]) => {
      const lista = conhecidas.filter(id => BESTIARIO.grupo(id) === t && BESTIARIO.passa(id)).sort((a, b) => { const x = ordem(a), y = ordem(b); return x[0] - y[0] || String(x[1]).localeCompare(String(y[1]), 'pt-BR'); });
      if (!lista.length) return '';
      return `<section class="bib-grupo" data-g="${t}"><h3>${n} <small>${lista.length}</small></h3><div class="bib-grade bst-grade">${lista.map(BESTIARIO.card).join('')}</div></section>`;
    }).join('');
    const faltam = ids.length - conhecidas.length;
    const desconhecidas = !mestre && faltam ? `<section class="bib-grupo bst-descon"><h3>Ainda desconhecidas</h3><div class="bib-grade bst-grade"><div class="bib-card oculto bst-card" aria-label="Criaturas ainda desconhecidas"><span class="bib-vazio bst-vazio" aria-hidden="true">?</span><b>${faltam} ${faltam === 1 ? 'criatura ainda desconhecida' : 'criaturas ainda desconhecidas'}</b></div></div></section>` : '';
    const conta = mestre ? `<b>${ids.length}</b> criaturas · todas à vista`
      : `<b>${conhecidas.length}</b> ${conhecidas.length === 1 ? 'criatura conhecida' : 'criaturas conhecidas'}${faltam ? ` · <span class="bib-falta">${faltam} ${faltam === 1 ? 'criatura ainda desconhecida' : 'criaturas ainda desconhecidas'}</span>` : ''}`;
    const regs = mestre && typeof REGIOES !== 'undefined' ? Object.entries(REGIOES) : [];
    return `<div class="bib-topo">
        <p class="bib-conta">${conta}</p>
        <input type="search" id="bib_busca" class="bib-busca" placeholder="Buscar pelo nome" value="${E(typeof BIBLIOTECA !== 'undefined' ? BIBLIOTECA.st.busca : '')}" autocomplete="off" aria-label="Buscar criatura pelo nome">
        <nav class="bib-filtros" aria-label="Tipo de criatura">${chip('bst_tipo', 'todos', 'Todas', st.tipo === 'todos')}${tiposComuns.map(([t, n]) => chip('bst_tipo', t, n, st.tipo === t)).join('')}
          <span class="bib-sep"></span>${chip('bst_vencidos', '', 'Só vencidas', st.vencidos)}</nav>
        ${mestre ? `<nav class="bib-filtros" aria-label="Nível de desafio">${BESTIARIO.ND.map(([v, n]) => chip('bst_nd', v, n, st.nd === v)).join('')}</nav>
        <nav class="bib-filtros" aria-label="Região">${chip('bst_reg', '', 'Qualquer região', !st.reg)}${regs.map(([r, R]) => chip('bst_reg', r, E(R.n || r), st.reg === r)).join('')}</nav>` : ''}
      </div>
      <div class="bib-corpo">
        <div class="bib-lista">${grupos || (conhecidas.length ? '<p class="mini bib-nada">Nada com esse filtro.</p>' : '<p class="mini bib-nada">Nenhuma criatura vencida ainda.</p>')}${desconhecidas}<p class="mini bib-nada-busca" hidden>Nenhuma criatura conhecida com esse nome.</p></div>
        <aside class="bib-ficha" aria-live="polite">${BESTIARIO.htmlFicha(st.sel)}</aside>
      </div>`;
  },
  abrir(id) {
    if (id && BEST[id]) BESTIARIO.st.sel = id;
    if (typeof BIBLIOTECA !== 'undefined') BIBLIOTECA.abrir(null, 'bestiario');
  },
  /* o botão "ficha" do combate, na visão de jogador (o mestre vê a ficha inteira, em js/imagens.js) */
  fichaLuta(id) {
    const m = BEST[id];
    if (!m || typeof UI === 'undefined') return;
    BESTIARIO.css();
    UI.modal({ t: m.n, k: 'largo bst-luta', html: () => `${BESTIARIO.htmlJogador(id, { semVolta: 1 })}<div class="botoes"><button class="sec" data-a="fechar_modal">Voltar à luta</button></div>` });
  },
  css() {
    if (BESTIARIO._css || typeof document === 'undefined' || !document.createElement || !document.head) return;
    BESTIARIO._css = 1;
    const s = document.createElement('style');
    s.textContent = `
.bst-grade{grid-template-columns:repeat(auto-fill,minmax(132px,1fr))}
.bst-mold{aspect-ratio:4/5;overflow:hidden;border-radius:3px;background:radial-gradient(ellipse at 50% 40%,#231c18,#0c0a09 75%)}
.bst-mold .bst-ret{width:100%;height:100%;object-fit:cover;display:block}
.bst-mold .bst-ret.recorte{object-fit:contain;padding:6%;filter:drop-shadow(0 6px 8px rgba(0,0,0,.7))}
.bst-mold .retrato{width:100%;height:100%;display:block}
.bst-mold .retrato img{width:100%;height:100%;object-fit:cover}
.bst-mold .retrato.capa-video{width:100%;height:100%}
.bst-card.chefe{border-color:#4a3524}
.bst-vazio{aspect-ratio:4/5}
.bst-palco{min-height:240px;background:radial-gradient(ellipse at 50% 55%,rgba(110,35,27,.22),transparent 62%);border-radius:4px}
.bst-palco .bst-fig{display:block;max-width:100%;max-height:440px;width:auto;height:auto;margin:0 auto}
.bst-palco .bst-fig.recorte{filter:drop-shadow(0 18px 22px rgba(0,0,0,.85))}
.bst-palco .bst-fig:not(.recorte){max-height:400px;box-shadow:0 14px 44px rgba(0,0,0,.6);border-radius:4px}
.bst-palco .retrato.capa-video.g{width:300px;height:400px}
.bst-palco .retrato img{max-width:100%}
.bst-reg{font-family:var(--f-sc);letter-spacing:.04em;color:var(--latao);font-size:.92rem}
.bst-prox{color:var(--osso3);font-style:italic;margin-top:1.2em}
.bst-mestre .bloco-est{margin:.8em 0 1em}
.modal.bst-luta{width:min(640px,100%)}
.modal.bst-luta .bib-ficha-in{padding:.2em .2em .6em}
`;
    document.head.appendChild(s);
  }
};

/* ---------- ações ---------- */
ACOES.bestiario = function (id) { BESTIARIO.abrir(id); };
Object.assign(typeof ACOES2 !== 'undefined' ? ACOES2 : ACOES, {
  bst_sel(v) { BESTIARIO.st.sel = v || null; BIBLIOTECA.redesenhar(!!v); },
  bst_tipo(v) { BESTIARIO.st.tipo = v || 'todos'; BIBLIOTECA.redesenhar(false, true); },
  bst_nd(v) { BESTIARIO.st.nd = v || 'todos'; BIBLIOTECA.redesenhar(false, true); },
  bst_reg(v) { BESTIARIO.st.reg = v || ''; BIBLIOTECA.redesenhar(false, true); },
  bst_vencidos() { BESTIARIO.st.vencidos = BESTIARIO.st.vencidos ? 0 : 1; BIBLIOTECA.redesenhar(false, true); }
});
