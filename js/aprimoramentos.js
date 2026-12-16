/* Crônicas de Vaelmor — Aprimoramentos de classe, e o que faltava do SRD 5.1 até o 10º nível.
   Base de regras: System Reference Document 5.1 (SRD 5.1), de Wizards of the Coast LLC, sob Creative Commons Attribution 4.0
   (CC BY 4.0). Os aprimoramentos, os nomes e os textos são deste mundo.
   Módulo autocontido: envolve funções do motor e da interface, sempre chamando a versão anterior. Números e medições em
   docs/APRIMORAMENTOS.md; teste em tools/teste_aprimoramentos.js.

   1. O que faltava do SRD (o "aprimoramento canônico", sempre ligado):
      - Bárbaro 6: Fúria Irracional (em fúria, imune a amedrontado e dominado). Bárbaro 10: Presença Intimidante (ação).
      - Bardo 3: Palavras Cortantes (reação: gasta uma Inspiração e tira o dado do ataque de um inimigo).
        Bardo 6: Contraencanto (ação: vantagem contra medo e domínio) e Segredos Mágicos Adicionais (duas magias de
        qualquer classe). Bardo 10: Segredos Mágicos (as duas magias novas podem ser de qualquer classe).
      - Druida 2: o truque a mais do Círculo da Terra e a Recuperação Natural (no descanso curto). Druida 3, 5, 7 e 9:
        Magias do Círculo (a terra escolhida no 3º; só as magias da lista que o jogo tem).
      - Mago 1: Recuperação Arcana desde o 1º nível, agora de fato recuperando espaços no descanso curto.
      - Monge 3: Desviar Projéteis (reação). Monge 7: Mente Tranquila (ação).
      - Paladino 3: Expulsar o Profano (Canalizar Divindade) e a Arma Sagrada contando como mágica. Paladino 5: Magias do
        Juramento (Restauração Menor sempre preparada, a única da lista de Devoção que o jogo tem).
      - Bruxo 5 (sem o Pacto da Lâmina), 7 e 9: as invocações que faltavam, à escolha.
      - Patrulheiro 6: mais um Inimigo Favorito, à escolha.
   2. Aprimoramentos: nos níveis 3, 6 e 9 o herói escolhe uma de duas ou três trilhas da classe. Cada trilha é um degrau
      pequeno (+1 uso, +1 espaço de 1º círculo, um pouco mais de cura, de PV ou de dano num efeito que já existe), nunca um
      poder novo; cada uma vale no máximo duas vezes (algumas, uma), então sempre sobram pelo menos duas opções.
      Ficam em h.apr = { 3: 'trilha', 6: 'trilha', 9: 'trilha' }; as escolhas do SRD em h.srdEsc.
   3. Saves antigos: quem já passou de um marco sem escolher vê a escolha pendente na ficha e na próxima subida de nível. */
'use strict';

const APR = {
  MARCOS: [3, 6, 9],
  MAX: 2,
  /* os testes de equilíbrio desligam para comparar com e sem */
  LIGADO: true,
  _conj: null, _atq: null, _mao: 0, _expulsar: null, _segredos: false, _sel: {},
  PROFANOS: ['morto-vivo', 'corruptor'],

  /* ---------- trilhas por classe ---------- */
  TRILHAS: {
    barbaro: [
      { id: 'furia', n: 'Fúria que Não Acaba', d: '+1 uso de Fúria por descanso longo.' },
      { id: 'couro', n: 'Couro de Cicatrizes', d: '+1 PV máximo por nível.' },
      { id: 'rosnado', n: 'Rosnado de Guerra', d: 'Ao entrar em Fúria, você ganha PV temporários iguais à metade do seu nível.' }
    ],
    bardo: [
      { id: 'inspiracao', n: 'Mais uma Inspiração', d: '+1 uso de Inspiração de Bardo.' },
      { id: 'cancao', n: 'Canção mais Farta', d: 'Na Canção de Descanso, cada aliado que gastar dado de vida recupera mais 2 PV.' },
      { id: 'espaco', n: 'Fôlego de Palco', d: '+1 espaço de magia de 1º círculo.' }
    ],
    clerigo: [
      { id: 'vida', n: 'Discípulo mais Fiel', d: 'Suas magias de cura restauram 1 PV a mais em cada alvo.' },
      { id: 'expulsar', n: 'Fé que Queima', d: '+1 na CD de Expulsar Mortos-Vivos.' },
      { id: 'espaco', n: 'Reza Guardada', d: '+1 espaço de magia de 1º círculo.' }
    ],
    druida: [
      { id: 'forma', n: 'Mais uma Forma', d: '+1 uso de Forma Selvagem por descanso curto.' },
      { id: 'fera', n: 'Fera mais Robusta', d: 'Suas formas selvagens ganham PV iguais à metade do seu nível.' },
      { id: 'espaco', n: 'Seiva Guardada', d: '+1 espaço de magia de 1º círculo.' }
    ],
    guerreiro: [
      { id: 'folego', n: 'Mais um Fôlego', d: '+1 uso de Retomar o Fôlego por descanso curto.' },
      { id: 'couro', n: 'Couro de Veterano', d: '+1 PV máximo por nível.' },
      { id: 'firme', n: 'Pé Firme', d: '+1 nas salvaguardas de Força e de Constituição.' }
    ],
    monge: [
      { id: 'ki', n: 'Mais Ki', d: '+1 ponto de ki.' },
      { id: 'mao', n: 'Mão mais Firme', d: '+1 na CD da Técnica da Mão Aberta e do Golpe Atordoante.' },
      { id: 'corpo', n: 'Corpo Inteiro', d: 'A Integridade Corporal recupera mais 1 × o seu nível em PV.', min: 6 }
    ],
    paladino: [
      { id: 'maos', n: 'Mãos mais Fundas', d: 'A reserva de Cura pelas Mãos cresce 1 × o seu nível.' },
      { id: 'espaco', n: 'Voto Guardado', d: '+1 espaço de magia de 1º círculo.' },
      { id: 'aura', n: 'Aura mais Firme', d: '+1 na Aura de Proteção (você e os aliados na luta).', min: 6, max: 1 }
    ],
    patrulheiro: [
      { id: 'marca', n: 'Marca mais Funda', d: 'A Marca do Caçador causa +1 de dano em cada acerto.' },
      { id: 'colosso', n: 'Olho no Ferido', d: 'O Matador de Colossos causa +2 de dano.' },
      { id: 'espaco', n: 'Trilha Guardada', d: '+1 espaço de magia de 1º círculo.' }
    ],
    ladino: [
      { id: 'golpe', n: 'Golpe Preciso', d: 'Quando o Ataque Furtivo acerta, causa +2 de dano.' },
      { id: 'sombra', n: 'Sombra Rápida', d: '+2 em Furtividade, também para se esconder em combate.' },
      { id: 'dedos', n: 'Dedos Leves', d: '+2 em Prestidigitação e em Enganação.' }
    ],
    feiticeiro: [
      { id: 'pontos', n: 'Sangue que Ferve', d: '+1 ponto de feitiçaria.' },
      { id: 'escamas', n: 'Escamas mais Duras', d: '+1 na CA sem armadura.', max: 1 },
      { id: 'espaco', n: 'Fonte Guardada', d: '+1 espaço de magia de 1º círculo.' }
    ],
    bruxo: [
      { id: 'rajada', n: 'Rajada mais Funda', d: 'Cada feixe da Rajada Mística causa +1 de dano.' },
      { id: 'bencao', n: 'Bênção mais Farta', d: 'A Bênção do Obscuro dá +2 PV temporários.' },
      { id: 'sorte', n: 'Sorte Dupla', d: '+1 uso de Sorte do Próprio Obscuro por descanso curto.', min: 6 }
    ],
    mago: [
      { id: 'truques', n: 'Truques Afiados', d: 'Seus truques de dano causam +1 de dano em cada alvo.' },
      { id: 'espaco', n: 'Caderno Extra', d: '+1 espaço de magia de 1º círculo.' },
      { id: 'recuperacao', n: 'Recuperação mais Funda', d: 'A Recuperação Arcana devolve 1 círculo a mais de espaços.' }
    ],
    necromante: [
      { id: 'procissao', n: 'Mais um Espaço na Procissão', d: '+1 de ND no que a Procissão guarda (o teto da colheita não muda).', dMarco: { 9: '+1 sombra em campo, uma vez (o ND somado em campo continua no seu teto).' } },
      { id: 'firmes', n: 'Sombras mais Firmes', d: 'Suas sombras têm +10% de PV.' },
      { id: 'colheita', n: 'Colheita mais Segura', d: '+2 no teste de Colher a Sombra.' }
    ]
  },
  /* recurso que cada trilha aumenta já na hora da escolha (e quanto) */
  RECURSO: { furia: ['furia', 1], inspiracao: ['inspiracao', 1], forma: ['forma', 1], folego: ['folego', 1], ki: ['ki', 1], pontos: ['feiticaria', 1], sorte: ['sorte', 1], maos: ['maos', 'nivel'] },

  /* ---------- escolhas do SRD ---------- */
  TERRAS: {
    artico: { n: 'Ártico', d: 'Imobilizar Pessoa no 3º, Tempestade de Gelo no 7º e Cone de Frio no 9º.', m: { 3: ['imobilizar'], 7: ['tempestade_gelo'], 9: ['cone_frio'] } },
    floresta: { n: 'Floresta', d: 'Pele de Árvore no 3º e Convocar Relâmpagos no 5º.', m: { 3: ['pele_arvore'], 5: ['convocar_relampagos'] } },
    montanha: { n: 'Montanha', d: 'Relâmpago no 5º e Pele de Pedra no 7º.', m: { 5: ['relampago'], 7: ['pele_pedra'] } },
    deserto: { n: 'Deserto', d: 'Malogro no 7º e Praga de Insetos no 9º.', m: { 7: ['malogro'], 9: ['praga_insetos'] } },
    pradaria: { n: 'Pradaria', d: 'Invisibilidade no 3º e Praga de Insetos no 9º.', m: { 3: ['invisibilidade'], 9: ['praga_insetos'] } }
  },
  INVOC: [
    { v: 'vigor', n: 'Vigor Ínfero', d: 'Você conjura Vida Falsa em si antes de cada luta: começa toda luta com 1d4 + 4 PV temporários.', min: 2 },
    { v: 'influencia', n: 'Influência Enganadora', d: 'Proficiência em Enganação e em Persuasão.', min: 2 },
    { v: 'runas', n: 'Olhos do Guardião das Runas', d: 'Você lê qualquer escrita.', min: 2 },
    { v: 'visao', n: 'Visão Mística', d: 'Você vê magia à vontade (Detectar Magia sem gastar espaço).', min: 2 },
    { v: 'sussurros', n: 'Sussurros do Túmulo', d: 'Você fala com os mortos à vontade (Falar com os Mortos sem gastar espaço).', min: 9 },
    { v: 'passo', n: 'Passo Ascendente', d: 'Você levita à vontade (Levitação sem gastar espaço).', min: 9 }
  ],
  SRD_ESC: [
    { id: 'dru_terra', classe: 'druida', nivel: 3, t: 'Círculo da Terra', d: 'A terra onde o seu círculo se formou. As magias dela ficam sempre preparadas, sem contar no limite.',
      ops: () => Object.entries(APR.TERRAS).map(([v, x]) => ({ v, n: x.n, d: x.d })) },
    { id: 'bdo_seg6', classe: 'bardo', nivel: 6, tipo: 'magias', qtd: 2, t: 'Segredos Mágicos Adicionais', d: 'Duas magias de qualquer classe, até o maior círculo que você conjura. Não contam no limite de magias conhecidas.',
      ops: h => Object.entries(SRD.magias).filter(([id, m]) => m.nv >= 1 && m.nv <= H.maxCirculo(h) && !(h.magias || []).includes(id)).map(([v, m]) => ({ v, n: `${m.n} (${m.nv}º)`, d: m.desc })) },
    { id: 'bru_inv5', classe: 'bruxo', nivel: 5, se: h => h.pacto !== 'lamina', t: 'Invocação Mística (a terceira)', d: 'Com a Lâmina, a terceira invocação é a Lâmina Sedenta; com o Tomo, você escolhe.', ops: (h, pend) => APR.invocacoes(h, 5, 'bru_inv5', pend) },
    { id: 'bru_inv7', classe: 'bruxo', nivel: 7, t: 'Invocação Mística (a quarta)', ops: (h, pend) => APR.invocacoes(h, 7, 'bru_inv7', pend) },
    { id: 'bru_inv9', classe: 'bruxo', nivel: 9, t: 'Invocação Mística (a quinta)', ops: (h, pend) => APR.invocacoes(h, 9, 'bru_inv9', pend) },
    { id: 'pat_inim6', classe: 'patrulheiro', nivel: 6, t: 'Mais um Inimigo Favorito', d: 'Vantagem para rastrear e para lembrar o que se sabe sobre eles.',
      ops: h => Object.entries(SRD.inimigosFav).filter(([v]) => v !== h.inimigoFav).map(([v, n]) => ({ v, n, d: `${n}: você conhece os hábitos e as fraquezas.` })) }
  ],
  invocacoes(h, nivel, chave, pend) {
    const usadas = new Set(Object.entries(Object.assign({}, h.srdEsc || {}, pend || {})).filter(([k]) => k !== chave && k.startsWith('bru_inv')).map(([, v]) => v));
    return APR.INVOC.filter(x => x.min <= nivel && !usadas.has(x.v)).map(x => ({ v: x.v, n: x.n, d: x.d }));
  },

  /* ---------- consultas ---------- */
  /* quantas vezes a trilha foi escolhida (nos marcos dados, se houver) */
  n(h, id, marcos) {
    if (!APR.LIGADO || !h || !h.apr) return 0;
    let k = 0;
    for (const [m, v] of Object.entries(h.apr)) if (v === id && +m <= (h.nivel || 1) && (!marcos || marcos.includes(+m))) k++;
    return k;
  },
  trilha: (cls, id) => (APR.TRILHAS[cls] || []).find(t => t.id === id) || null,
  texto: (t, marco) => (t.dMarco && t.dMarco[marco]) || t.d,
  /* as opções de um marco (pend: escolhas ainda não gravadas, { marco: trilha }) */
  opcoes(h, marco, pend) {
    const todas = Object.assign({}, h.apr || {}, pend || {});
    const vezes = id => Object.entries(todas).filter(([m, v]) => v === id && +m !== marco).length;
    return (APR.TRILHAS[h.classe] || []).filter(t => (t.min || 0) <= marco && vezes(t.id) < (t.max || APR.MAX)).map(t => ({ v: t.id, n: t.n, d: APR.texto(t, marco) }));
  },
  /* tudo o que falta escolher até o nível "ate" (pend: o que já foi marcado na tela de subida de nível) */
  pendentes(h, ate, pend) {
    const out = [];
    if (!h || !SRD.classes[h.classe]) return out;
    ate = ate || h.nivel;
    pend = pend || {};
    const apr = h.apr || {}, esc = h.srdEsc || {};
    const hFut = ate > h.nivel ? Object.assign({}, h, { nivel: ate }) : h;
    const pendApr = {};
    for (const [k, v] of Object.entries(pend)) { const m = /^a(\d+)$/.exec(k); if (m) pendApr[+m[1]] = v; }
    for (const m of APR.MARCOS) {
      if (m > ate || apr[m]) continue;
      const outros = Object.assign({}, pendApr); delete outros[m];
      const ops = APR.opcoes(h, m, outros);
      if (ops.length) out.push({ chave: 'a' + m, tipo: 'um', nivel: m, t: `Aprimoramento do ${m}º nível`, d: 'Um passo pequeno numa coisa que você já faz.', ops });
    }
    for (const def of APR.SRD_ESC) {
      if (def.classe !== h.classe || def.nivel > ate || esc[def.id] !== undefined) continue;
      if (def.se && !def.se(hFut)) continue;
      const outros = Object.assign({}, pend); delete outros[def.id];
      const ops = def.ops(hFut, outros);
      if (ops.length) out.push({ chave: def.id, tipo: def.tipo || 'um', qtd: def.qtd || 1, nivel: def.nivel, t: def.t, d: def.d || '', ops });
    }
    /* druida de save antigo: o truque a mais do Círculo da Terra */
    if (h.classe === 'druida') {
      const falta = H.nTruques(h) - (h.truques || []).length;
      const ops = Object.entries(SRD.magias).filter(([id, m]) => m.nv === 0 && m.cls.includes('druida') && !(h.truques || []).includes(id)).map(([v, m]) => ({ v, n: m.n, d: m.desc }));
      if (falta > 0 && ops.length) out.push({ chave: 'truque', tipo: 'magias', qtd: Math.min(falta, ops.length), nivel: 2, t: 'Truque Adicional do Círculo', d: 'O truque de druida que o Círculo da Terra ensina no 2º nível.', ops });
    }
    return out;
  },
  temPendencia: h => APR.pendentes(h, h.nivel).length > 0,

  /* ---------- aplicar ---------- */
  aplicar(h, chave, valor) {
    if (!h || valor == null) return false;
    h.apr = h.apr || {};
    h.srdEsc = h.srdEsc || {};
    const m = /^a(\d+)$/.exec(chave);
    if (m) {
      const marco = +m[1];
      if (h.apr[marco] || marco > h.nivel) return false;
      const op = APR.opcoes(h, marco).find(o => o.v === valor);
      if (!op) return false;
      h.apr[marco] = valor;
      APR.efeitoImediato(h, valor);
      if (typeof registrar === 'function' && typeof G !== 'undefined' && G) registrar(`${h.nome} escolheu um aprimoramento: ${op.n}.`, 'nivel');
      return true;
    }
    if (chave === 'truque') {
      const ids = [].concat(valor).filter(id => SRD.magias[id] && SRD.magias[id].nv === 0 && !(h.truques || []).includes(id));
      if (!ids.length) return false;
      h.truques = [...(h.truques || []), ...ids];
      return true;
    }
    const def = APR.SRD_ESC.find(x => x.id === chave);
    if (!def || def.classe !== h.classe || h.srdEsc[chave] !== undefined) return false;
    const ops = def.ops(h, {});
    if ((def.tipo || 'um') === 'magias') {
      const ids = [...new Set([].concat(valor))].filter(id => ops.some(o => o.v === id)).slice(0, def.qtd || 1);
      if (!ids.length && ops.length) return false;
      h.srdEsc[chave] = ids;
      h.magias = [...new Set([...(h.magias || []), ...ids])];
      return true;
    }
    if (!ops.some(o => o.v === valor)) return false;
    h.srdEsc[chave] = valor;
    if (valor === 'influencia') h.pericias = [...new Set([...(h.pericias || []), 'enganacao', 'persuasao'])];
    return true;
  },
  /* o que muda já na hora (o resto as regras leem pelo APR.n) */
  efeitoImediato(h, id) {
    const rc = APR.RECURSO[id];
    if (rc && h.rec && h.rec[rc[0]] !== undefined) h.rec[rc[0]] += rc[1] === 'nivel' ? h.nivel : rc[1];
    if (id === 'espaco' && Array.isArray(h.espacos) && h.espacos.length) h.espacos[0] = (h.espacos[0] || 0) + 1;
    if (id === 'couro') h.pv = Math.min(H.pvMax(h), (h.pv || 0) + h.nivel);
    if (id === 'firmes' && typeof NEC !== 'undefined') NEC.reajustarPV(h);
  },
  /* resolve tudo o que está pendente com escolhas sorteadas (heróis gerados, testes e simulações) */
  autoEscolher(h) {
    for (let g = 0; g < 12; g++) {
      const p = APR.pendentes(h, h.nivel)[0];
      if (!p) break;
      const ok = p.tipo === 'magias' ? APR.aplicar(h, p.chave, U.embaralha(p.ops.map(o => o.v)).slice(0, p.qtd)) : APR.aplicar(h, p.chave, U.pick(p.ops).v);
      if (!ok) break;
    }
  },
  /* uma reação por rodada por herói (Palavras Cortantes, Desviar Projéteis) */
  reagiu: h => !!(CB.st && CB.st.aprReacao && CB.st.aprReacao[h.id] === CB.st.rodada),
  gastarReacao(h) { CB.st.aprReacao = CB.st.aprReacao || {}; CB.st.aprReacao[h.id] = CB.st.rodada; },
  quemReage: filtro => (CB.st ? CB.heroisCB().find(h => filtro(h) && h.pv > 0 && !h.caiuMorto && !CB.incap(h) && !CB.tem(h, 'esquecido') && !APR.reagiu(h)) : null) || null,
  cdPresenca: h => 8 + H.prof(h) + H.mod(h, 'car'),
  /* Recuperação Arcana e Natural: círculos somados até metade do nível (para cima), nenhum acima do 5º */
  recuperar(h) {
    const max = espacosMax(h);
    if (!Array.isArray(h.espacos)) return [];
    let verba = Math.ceil(h.nivel / 2) + (h.classe === 'mago' ? APR.n(h, 'recuperacao') : 0);
    const volta = [];
    for (let c = Math.min(5, max.length); c >= 1 && verba > 0; c--) {
      while (verba >= c && (h.espacos[c - 1] || 0) < (max[c - 1] || 0)) { h.espacos[c - 1] = (h.espacos[c - 1] || 0) + 1; verba -= c; volta.push(c); }
    }
    return volta;
  },

  /* ---------- ações de combate novas ---------- */
  acoesExtra(h, t) {
    const extra = [];
    if (!t.acao || CB.tem(h, 'esquecido')) return extra;
    if (h.classe === 'barbaro' && h.nivel >= 10 && CB.inimAtivos().some(m => !m._presencaImune)) extra.push({ id: 'apr_presenca', n: 'Presença Intimidante', custo: 'ação', alvo: 'inimigo', grupo: 'hab', desc: `Um inimigo faz salvaguarda de SAB (CD ${APR.cdPresenca(h)}) ou fica amedrontado até o fim do seu próximo turno.` });
    if (h.classe === 'bardo' && h.nivel >= 6 && !CB.tem(h, 'contraencanto')) extra.push({ id: 'apr_contraencanto', n: 'Contraencanto', custo: 'ação', grupo: 'hab', desc: 'Até o fim do seu próximo turno, você e os aliados têm vantagem em salvaguardas contra medo e domínio.' });
    if (h.classe === 'monge' && h.nivel >= 7 && (CB.tem(h, 'amedrontado') || CB.tem(h, 'dominado'))) extra.push({ id: 'apr_mente', n: 'Mente Tranquila', custo: 'ação', grupo: 'hab', desc: 'Encerra o medo (ou o domínio) em você.' });
    if (h.classe === 'paladino' && h.nivel >= 3 && (h.rec.canalizar || 0) > 0 && CB.inimAtivos().some(m => APR.PROFANOS.includes(m.tipo))) extra.push({ id: 'apr_profano', n: 'Canalizar: Expulsar o Profano', custo: 'ação', grupo: 'hab', desc: `Mortos-vivos e corruptores fazem salvaguarda de SAB (CD ${H.cdMagia(h)}) ou ficam expulsos.` });
    return extra;
  },
  executar(h, a, t) {
    const st = CB.st;
    switch (a.id) {
      case 'apr_presenca': {
        t.acao = false;
        const al = CB.acharAlvo(a.alvo) || CB.inimAtivos().find(m => !m._presencaImune);
        if (!al || al.lado !== 'inim') return;
        if (al._presencaImune) { CB.log(`${al.n} já viu a fúria de ${h.nome} e não se assusta mais.`); return; }
        CB.log(`${h.nome} encara ${al.n} com a fúria inteira nos olhos.`, 'bom');
        const s = CB.salvaguarda(al, 'sab', APR.cdPresenca(h), { cond: 'amedrontado' });
        if (!s.ok && CB.addCond(al, 'amedrontado', 1)) CB.log(`${al.n}: amedrontado.`, 'bom');
        else al._presencaImune = 1;
        return;
      }
      case 'apr_contraencanto':
        t.acao = false;
        CB.addCond(h, 'contraencanto', 2);
        CB.log(`${h.nome} canta por cima do medo: o grupo segura a própria cabeça (Contraencanto).`, 'bom');
        return;
      case 'apr_mente':
        t.acao = false;
        CB.tira(h, 'amedrontado'); CB.tira(h, 'dominado');
        CB.log(`${h.nome} respira fundo e a mente volta ao lugar (Mente Tranquila).`, 'bom');
        return;
      case 'apr_profano': {
        t.acao = false;
        h.rec.canalizar--;
        const cd = H.cdMagia(h);
        CB.log(`${h.nome} ergue a arma e diz o juramento em voz alta: o que é profano recua.`, 'bom');
        for (const m of CB.inimAtivos().filter(x => APR.PROFANOS.includes(x.tipo))) {
          const s = CB.salvaguarda(m, 'sab', cd, { grave: 1 });
          if (!s.ok && CB.addCond(m, 'expulso', 10)) CB.log(`${m.n} foge do juramento.`, 'bom');
        }
        void st;
        return;
      }
      default: return;
    }
  },

  /* ---------- interface ---------- */
  htmlEscolhas(h, itens, modo, sel) {
    const sufixo = modo === 'ficha' ? `${h.id}:` : '';
    return itens.map(p => {
      const cab = `<h4>${U.esc(p.t)}</h4>${p.d ? `<p class="mini">${U.esc(p.d)}</p>` : ''}`;
      if (p.tipo === 'magias') {
        const ja = sel[p.chave] || [];
        const quer = Math.min(p.qtd, p.ops.length);
        const chips = p.ops.map(o => `<button class="chip${ja.includes(o.v) ? ' sel' : ''}" data-a="${modo === 'ficha' ? 'apr_ficha_m' : 'apr_nv_m'}" data-v="${sufixo}${p.chave}:${o.v}:${p.qtd}" title="${U.esc(o.d || '')}">${U.esc(o.n)}</button>`).join('');
        const conf = modo === 'ficha' ? `<div class="botoes"><button data-a="apr_ficha_ok" data-v="${h.id}:${p.chave}" ${ja.length === quer ? '' : 'disabled'}>Guardar a escolha</button><button class="sec" data-a="apr_ficha_sortear" data-v="${h.id}:${p.chave}">Sortear</button></div>` : '';
        return `<div class="apr-esc">${cab}<p class="mini">Escolhidas: ${ja.length}/${quer}</p><div class="chips">${chips}</div>${conf}</div>`;
      }
      const ops = p.ops.map(o => `<button class="cartao-esc pequeno${sel[p.chave] === o.v ? ' sel' : ''}" data-a="${modo === 'ficha' ? 'apr_ficha' : 'apr_nv'}" data-v="${sufixo}${p.chave}:${o.v}"><b>${U.esc(o.n)}</b><span>${U.esc(o.d)}</span></button>`).join('');
      return `<div class="apr-esc">${cab}<div class="grade-cartoes">${ops}</div></div>`;
    }).join('');
  },
  /* seção da tela de subida de nível */
  htmlNivel(h, s) {
    if (!h || !s) return '';
    s.esc.apr = s.esc.apr || {};
    const itens = APR.pendentes(h, s.op.novo, s.esc.apr);
    const segredos = h.classe === 'bardo' && s.op.novo === 10 && s.op.magias ? '<p class="mini apr-nota">Segredos Mágicos: as magias novas deste nível podem ser de qualquer classe.</p>' : '';
    if (!itens.length) return segredos;
    const antigas = itens.some(p => p.nivel < s.op.novo) ? '<p class="mini">Inclui escolhas de níveis anteriores que ficaram para trás.</p>' : '';
    return `<section class="apr-nivel">${segredos}${antigas}${APR.htmlEscolhas(h, itens, 'nivel', s.esc.apr)}</section>`;
  },
  faltaNivel() {
    const s = UI.nv;
    const h = s && H.porId(s.h);
    if (!h) return null;
    const esc = s.esc.apr || {};
    for (const p of APR.pendentes(h, s.op.novo, esc)) {
      if (p.tipo === 'magias') { if ((esc[p.chave] || []).length !== Math.min(p.qtd, p.ops.length)) return `Escolha: ${p.t}.`; }
      else if (!esc[p.chave] || !p.ops.some(o => o.v === esc[p.chave])) return `Escolha: ${p.t}.`;
    }
    return null;
  },
  /* na ficha: o que está pendente (em destaque, no topo) e o que já foi escolhido */
  htmlPendFicha(h) {
    const itens = APR.pendentes(h, h.nivel);
    if (!itens.length) return '';
    APR._sel[h.id] = APR._sel[h.id] || {};
    return `<section class="apr-pend"><h4>Escolha pendente</h4><p class="mini">${U.esc(h.nome)} já passou deste ponto e ainda não escolheu. Escolha agora (ou na próxima subida de nível).</p>${APR.htmlEscolhas(h, itens, 'ficha', APR._sel[h.id])}</section>`;
  },
  htmlFicha(h) {
    const li = [];
    for (const m of APR.MARCOS) {
      const id = h.apr && h.apr[m];
      const t = id && APR.trilha(h.classe, id);
      if (t) li.push(`<li><b>${U.esc(t.n)}</b> <small>${m}º</small> — ${U.esc(APR.texto(t, m))}</li>`);
    }
    for (const def of APR.SRD_ESC) {
      const v = h.srdEsc && h.srdEsc[def.id];
      if (v === undefined || def.classe !== h.classe) continue;
      let txt = '';
      if (Array.isArray(v)) txt = v.map(id => (SRD.magias[id] ? SRD.magias[id].n : id)).join(', ') || '—';
      else if (def.id === 'dru_terra') txt = APR.TERRAS[v] ? `${APR.TERRAS[v].n}: ${APR.TERRAS[v].d}` : v;
      else if (def.id.startsWith('bru_inv')) { const x = APR.INVOC.find(i => i.v === v); txt = x ? `${x.n}: ${x.d}` : v; }
      else if (def.id === 'pat_inim6') txt = SRD.inimigosFav[v] || v;
      li.push(`<li><b>${U.esc(def.t)}</b> <small>${def.nivel}º</small> — ${U.esc(txt)}</li>`);
    }
    return li.length ? `<section class="apr-ficha"><h4>Aprimoramentos e escolhas</h4><ul class="lista-ficha texto">${li.join('')}</ul></section>` : '';
  },
  css() {
    if (typeof document === 'undefined' || !document.createElement || !document.head || APR._css) return;
    APR._css = true;
    const s = document.createElement('style');
    s.textContent = `
.apr-pend{border-left:3px solid var(--ouro,#c9a24a);background:linear-gradient(90deg,rgba(201,162,74,.14),transparent 70%);padding:6px 10px;margin:6px 0 10px}
.apr-esc{margin:8px 0}
.apr-nivel{border-top:1px solid rgba(201,162,74,.35);margin-top:10px;padding-top:4px}
.apr-nota{font-style:italic}
`;
    document.head.appendChild(s);
  }
};

/* ---------- dados do SRD que faltavam ---------- */
SRD.cond.contraencanto = { n: 'Contraencanto', d: 'Você e os aliados têm vantagem em salvaguardas contra ser amedrontados ou dominados.', bom: 1 };
/* Círculo da Terra: um truque a mais a partir do 2º nível */
SRD.truques.druida = [2, 3, 3, 4, 4, 4, 4, 4, 4, 5];
/* Juramento de Devoção: das magias do juramento, o jogo tem a Restauração Menor (5º nível) */
if (!SRD.classes.paladino.dominio) SRD.classes.paladino.dominio = { 5: ['restauracao_menor'] };
(function () {
  const carac = (cls, nv, nome, d) => {
    const c = SRD.classes[cls];
    if (!c) return;
    c.carac[nv] = c.carac[nv] || [];
    const x = c.carac[nv].find(e => e[0] === nome);
    if (x) x[1] = d; else c.carac[nv].push([nome, d]);
  };
  carac('barbaro', 6, 'Fúria Irracional', 'Em fúria, você não pode ser amedrontado nem dominado; entrar em fúria encerra esses efeitos.');
  carac('barbaro', 10, 'Presença Intimidante', 'Ação: um inimigo faz salvaguarda de Sabedoria (CD 8 + proficiência + CAR) ou fica amedrontado até o fim do seu próximo turno. Quem resiste não se assusta mais com você nesta luta.');
  carac('bardo', 3, 'Palavras Cortantes', 'Reação, uma vez por rodada: quando um inimigo acerta você ou um aliado por pouco, você gasta uma Inspiração e tira o dado do ataque, que pode errar.');
  carac('bardo', 6, 'Contraencanto', 'Ação: até o fim do seu próximo turno, você e os aliados têm vantagem em salvaguardas contra ser amedrontados ou dominados.');
  carac('bardo', 6, 'Segredos Mágicos Adicionais', 'Duas magias de qualquer classe, que não contam no limite de magias conhecidas.');
  carac('bardo', 10, 'Segredos Mágicos', 'As duas magias novas deste nível podem ser de qualquer classe.');
  carac('druida', 2, 'Truque Adicional', 'O Círculo da Terra ensina mais um truque de druida.');
  carac('druida', 2, 'Recuperação Natural', 'Uma vez por descanso longo, no descanso curto, recupera espaços de magia com círculos somados até a metade do seu nível (arredondada para cima).');
  carac('druida', 3, 'Magias do Círculo', 'Escolha a terra do seu círculo: as magias dela ficam sempre preparadas, sem contar no limite (no 3º, 5º, 7º e 9º níveis).');
  carac('mago', 1, 'Recuperação Arcana', 'Uma vez por descanso longo, no descanso curto, recupera espaços de magia com círculos somados até a metade do seu nível (arredondada para cima), nenhum acima do 5º.');
  carac('monge', 3, 'Desviar Projéteis', 'Reação, uma vez por rodada: o dano de um ataque à distância com arma contra você cai 1d10 + DES + o seu nível.');
  carac('paladino', 3, 'Arma Sagrada', 'Canalizar Divindade: +CAR nos ataques com arma por 1 minuto, e a arma conta como mágica.');
  carac('paladino', 3, 'Expulsar o Profano', 'Canalizar Divindade: mortos-vivos e corruptores fazem salvaguarda de Sabedoria ou ficam expulsos (fogem e não agem até sofrer dano).');
  carac('paladino', 5, 'Magias do Juramento', 'Restauração Menor fica sempre preparada.');
  carac('bruxo', 5, 'Invocação Mística', 'A terceira invocação: com o Pacto da Lâmina, é a Lâmina Sedenta; com o Tomo, à escolha.');
  carac('bruxo', 7, 'Invocação Mística', 'A quarta invocação, à escolha.');
  carac('bruxo', 9, 'Invocação Mística', 'A quinta invocação, à escolha.');
  carac('patrulheiro', 6, 'Inimigo Favorito e Explorador Natural', 'Mais um tipo de inimigo favorito, à escolha, e mais um terreno favorito.');
  carac('patrulheiro', 10, 'Explorador Natural', 'Mais um terreno favorito.');
})();

/* ---------- ganchos no motor (cada um chama a versão anterior) ---------- */
(function () {
  const soma = (r, k, v) => { if (v && r[k] !== undefined) r[k] += v; };
  const rm0 = recursosMax;
  recursosMax = function (h) { // eslint-disable-line no-global-assign
    const r = rm0.apply(this, arguments);
    try {
      if (!h) return r;
      if (h.classe === 'mago') r.recuperacao = 1;
      switch (h.classe) {
        case 'barbaro': soma(r, 'furia', APR.n(h, 'furia')); break;
        case 'bardo': soma(r, 'inspiracao', APR.n(h, 'inspiracao')); break;
        case 'druida': soma(r, 'forma', APR.n(h, 'forma')); break;
        case 'guerreiro': soma(r, 'folego', APR.n(h, 'folego')); break;
        case 'monge': soma(r, 'ki', APR.n(h, 'ki')); break;
        case 'paladino': soma(r, 'maos', h.nivel * APR.n(h, 'maos')); break;
        case 'feiticeiro': soma(r, 'feiticaria', APR.n(h, 'pontos')); break;
        case 'bruxo': soma(r, 'sorte', APR.n(h, 'sorte')); break;
        default: break;
      }
    } catch (e) { console.error(e); }
    return r;
  };
  const em0 = espacosMax;
  espacosMax = function (h) { // eslint-disable-line no-global-assign
    const arr = em0.apply(this, arguments);
    try {
      const n = h ? APR.n(h, 'espaco') : 0;
      if (n && arr.length && SRD.classes[h.classe].slots !== 'pacto') arr[0] = (arr[0] || 0) + n;
    } catch (e) { console.error(e); }
    return arr;
  };
  const pv0 = H.pvMax;
  H.pvMax = function (h) {
    let pv = pv0.apply(this, arguments);
    try {
      const n = h && (h.classe === 'barbaro' || h.classe === 'guerreiro') ? APR.n(h, 'couro') : 0;
      if (n) pv += (h.exaustao || 0) >= 4 ? Math.floor(n * h.nivel / 2) : n * h.nivel;
    } catch (e) { console.error(e); }
    return pv;
  };
  const svb0 = H.svBonus;
  H.svBonus = function (h, a) {
    let b = svb0.apply(this, arguments);
    try {
      if (h.classe === 'guerreiro' && (a === 'for' || a === 'con')) b += APR.n(h, 'firme');
      /* Aura mais Firme: na luta, um paladino de pé (6º+) que escolheu a trilha soma +1 */
      const st = CB.st;
      if (st && !st.fim && Array.isArray(st.herois) && st.herois.includes(h.id)) {
        const pal = CB.heroisCB().filter(p => p.classe === 'paladino' && p.nivel >= 6 && p.pv > 0 && !CB.incap(p));
        if (pal.length) b += Math.max(0, ...pal.map(p => APR.n(p, 'aura')));
      }
    } catch (e) { console.error(e); }
    return b;
  };
  const ca0 = H.ca;
  H.ca = function (h) {
    let ca = ca0.apply(this, arguments);
    try { if (h.classe === 'feiticeiro' && !(h.eq && h.eq.armadura)) ca += APR.n(h, 'escamas'); } catch (e) { console.error(e); }
    return ca;
  };
  const per0 = H.periciaBonus;
  H.periciaBonus = function (h, per) {
    let b = per0.apply(this, arguments);
    try {
      if (h.classe === 'ladino') {
        if (per === 'furtividade') b += 2 * APR.n(h, 'sombra');
        if (per === 'prestidigitacao' || per === 'enganacao') b += 2 * APR.n(h, 'dedos');
      }
    } catch (e) { console.error(e); }
    return b;
  };
  /* Fúria Irracional */
  const imu0 = H.imuCond;
  H.imuCond = function (h) {
    const r = imu0.apply(this, arguments);
    try { if (h.classe === 'barbaro' && h.nivel >= 6 && temCond(h, 'furia')) { r.add('amedrontado'); r.add('dominado'); } } catch (e) { console.error(e); }
    return r;
  };
  const cdm0 = H.cdMagia;
  H.cdMagia = function (h) {
    let cd = cdm0.apply(this, arguments);
    if (APR._expulsar && APR._expulsar === h) cd += APR.n(h, 'expulsar');
    return cd;
  };
  /* Magias do Círculo: a terra do druida, sempre preparada */
  const md0 = H.magiasDisponiveis;
  H.magiasDisponiveis = function (h) {
    const r = md0.apply(this, arguments);
    try {
      const terra = h && h.classe === 'druida' && h.srdEsc && APR.TERRAS[h.srdEsc.dru_terra];
      if (terra) for (const [nv, l] of Object.entries(terra.m)) if (h.nivel >= +nv) for (const id of l) if (SRD.magias[id] && !r.includes(id)) r.push(id);
    } catch (e) { console.error(e); }
    return r;
  };
  /* Segredos Mágicos (bardo 10): na tela de subida de nível, a lista vem de todas as classes */
  const lmc0 = H.listaMagiasClasse;
  H.listaMagiasClasse = function (h, nivelMax) {
    if (APR._segredos) return Object.entries(SRD.magias).filter(([, m]) => m.nv >= 1 && m.nv <= nivelMax).map(([id]) => id);
    return lmc0.apply(this, arguments);
  };

  /* Contraencanto: vantagem contra medo e domínio */
  const vsv0 = CB.vantSv;
  CB.vantSv = function (e, atr, op) {
    try {
      if (op && (op.cond === 'amedrontado' || op.cond === 'dominado') && CB.st && CB.heroisCB().some(b => b.classe === 'bardo' && CB.tem(b, 'contraencanto') && b.pv > 0 && !CB.incap(b))) return true;
    } catch (err) { console.error(err); }
    return vsv0.apply(this, arguments);
  };
  /* Palavras Cortantes: o bardo tira o dado de um ataque que acertou por pouco */
  const ra0 = CB.rolarAtaque;
  CB.rolarAtaque = function (at, alvo, bonus, op) {
    const r = ra0.apply(this, arguments);
    try {
      if (!r || !r.acerto || r.crit || (op && op.simular) || !at || CB.eHeroi(at) || at.lado !== 'inim' || !alvo || CB.lado(alvo) !== 'grupo' || !CB.st) return r;
      const b = APR.quemReage(x => x.classe === 'bardo' && x.nivel >= 3 && (x.rec.inspiracao || 0) > 0);
      if (!b) return r;
      const dado = H.inspiracaoDado(b);
      if (r.total - r.ca > Math.floor(dado / 2)) return r;
      APR.gastarReacao(b);
      b.rec.inspiracao--;
      const d = U.r(dado);
      r.total -= d;
      r.acerto = r.total >= r.ca;
      CB.log(`${b.nome} corta com uma palavra (Palavras Cortantes, −${d}): o ataque de ${at.n} ${r.acerto ? 'ainda acerta' : 'erra'}.`, r.acerto ? 'n' : 'bom');
    } catch (e) { console.error(e); }
    return r;
  };
  /* o ataque de monstro em curso (para o Desviar Projéteis saber que é à distância e com arma) */
  const uam0 = CB.usarAtaqueMonstro;
  CB.usarAtaqueMonstro = function (m, a) {
    const ant = APR._atq;
    APR._atq = { m, a, primeiro: true };
    try { return uam0.apply(this, arguments); } finally { APR._atq = ant; }
  };
  const dano0 = CB.dano;
  CB.dano = function (alvo, valor, tipo, op) {
    op = op || {};
    try {
      if (alvo && valor > 0 && CB.st) {
        /* Desviar Projéteis */
        const q = APR._atq;
        if (q && q.primeiro && q.a && q.a.dist && q.a.a !== undefined && FISICO.includes(q.a.t) && op.fonte === q.m && CB.eHeroi(alvo) && alvo.classe === 'monge' && alvo.nivel >= 3 && alvo.pv > 0
          && !CB.incap(alvo) && !CB.tem(alvo, 'esquecido') && !APR.reagiu(alvo)) {
          q.primeiro = false;
          APR.gastarReacao(alvo);
          const red = Math.max(0, U.r(10) + H.mod(alvo, 'des') + alvo.nivel);
          CB.log(`${alvo.nome} desvia o projétil de ${q.m.n} com a mão (Desviar Projéteis, −${Math.min(valor, red)}).`, 'bom');
          valor = Math.max(0, valor - red);
          if (valor <= 0) return 0;
        }
        /* Rajada mais Funda e Truques Afiados */
        const c = APR._conj;
        if (c && op.fonte === c.h && !CB.eHeroi(alvo)) {
          if (c.id === 'rajada_mistica' && c.h.classe === 'bruxo') valor += APR.n(c.h, 'rajada');
          else if (c.nv === 0 && c.h.classe === 'mago') valor += APR.n(c.h, 'truques');
        }
      }
    } catch (e) { console.error(e); }
    const antes = alvo ? alvo.pv : 0;
    const r = dano0.call(this, alvo, valor, tipo, op);
    try {
      /* Bênção mais Farta */
      const f = op.fonte;
      if (alvo && !CB.eHeroi(alvo) && alvo.lado === 'inim' && antes > 0 && alvo.pv <= 0 && f && CB.eHeroi(f) && f.classe === 'bruxo') {
        const n = APR.n(f, 'bencao');
        if (n) f.pvTemp = Math.max(f.pvTemp || 0, Math.max(1, H.mod(f, 'car') + f.nivel) + 2 * n);
      }
    } catch (e) { console.error(e); }
    return r;
  };
  /* Discípulo mais Fiel */
  const curar0 = CB.curar;
  CB.curar = function (alvo, valor, fonte) {
    try {
      const c = APR._conj;
      if (c && c.cura && fonte && fonte === c.h && c.h.classe === 'clerigo' && valor > 0) {
        const n = APR.n(c.h, 'vida');
        if (n) { const a = [...arguments]; a[1] = valor + n; return curar0.apply(this, a); }
      }
    } catch (e) { console.error(e); }
    return curar0.apply(this, arguments);
  };
  /* a magia em curso (Rajada, truques, curas) e a Marca mais Funda */
  const conj0 = CB.conjurar;
  CB.conjurar = function (h, id) {
    const m = SRD.magias[id];
    const ant = APR._conj;
    APR._conj = m ? { h, id, nv: m.nv, cura: m.tipo === 'cura' } : null;
    try { return conj0.apply(this, arguments); } finally {
      APR._conj = ant;
      try {
        const mk = id === 'marca_cacador' && h && h.classe === 'patrulheiro' && CB.st && CB.st.marcas[h.id];
        const n = mk ? APR.n(h, 'marca') : 0;
        if (n && /^\d+d\d+$/.test(mk.d)) mk.d = `${mk.d}+${n}`;
      } catch (e) { console.error(e); }
    }
  };
  /* Golpe Preciso, Olho no Ferido e a Mão mais Firme */
  const aah0 = CB.ataqueArmaHeroi;
  CB.ataqueArmaHeroi = function (h, slot, alvo) {
    const t = CB.st && CB.st.turno;
    const fu = t ? t.furtivo : false, co = t ? t.colosso : false;
    const antM = APR._mao;
    APR._mao = h && h.classe === 'monge' ? APR.n(h, 'mao') : 0;
    let r;
    try { r = aah0.apply(this, arguments); } finally { APR._mao = antM; }
    try {
      if (r && r.acerto && alvo && t && alvo.pv > 0) {
        const w = CB.infoArma(h, slot);
        const extra = (n, rot) => { if (!n || alvo.pv <= 0) return; const v = CB.dano(alvo, n, w.t, { fonte: h, magico: w.magico }); CB.log(`${rot}: +${v} em ${CB.nome(alvo)}.`, 'bom'); };
        if (h.classe === 'ladino' && !fu && t.furtivo) extra(2 * APR.n(h, 'golpe'), 'Golpe Preciso');
        if (h.classe === 'patrulheiro' && !co && t.colosso) extra(2 * APR.n(h, 'colosso'), 'Olho no Ferido');
      }
    } catch (e) { console.error(e); }
    return r;
  };
  const sv0 = CB.salvaguarda;
  CB.salvaguarda = function (e, atr, cd) {
    if (APR._mao && e && !CB.eHeroi(e) && typeof cd === 'number') { const a = [...arguments]; a[2] = cd + APR._mao; return sv0.apply(this, a); }
    return sv0.apply(this, arguments);
  };
  /* Arma Sagrada conta como mágica */
  const ia0 = CB.infoArma;
  CB.infoArma = function (h) {
    const w = ia0.apply(this, arguments);
    try { if (w && h && CB.tem(h, 'arma_sagrada')) w.magico = true; } catch (e) { console.error(e); }
    return w;
  };

  /* ações novas e efeitos colados às ações do motor */
  const ac0 = CB.acoes;
  CB.acoes = function (h) {
    const out = ac0.apply(this, arguments);
    try {
      const st = CB.st, t = st && st.turno;
      if (!h || !t || st.aguardando !== h.id || (typeof NEC !== 'undefined' && NEC.vezPendente()) || !out.length) return out;
      const extra = APR.acoesExtra(h, t);
      if (extra.length) { const i = out.findIndex(a => a.id === 'fim'); out.splice(i >= 0 ? i : out.length, 0, ...extra); }
    } catch (e) { console.error(e); }
    return out;
  };
  const ex0 = CB.executar;
  CB.executar = function (h, a) {
    const st = CB.st, t = st && st.turno;
    const sombra = typeof NEC !== 'undefined' && NEC.vezPendente();
    if (a && typeof a.id === 'string' && a.id.startsWith('apr_')) {
      if (!t || !h || st.aguardando !== h.id || st.fim || sombra) return undefined;
      if (!CB.acoes(h).some(x => x.id === a.id)) return undefined;
      APR.executar(h, a, t);
      if (!st.fim) CB.verificarFim();
      return undefined;
    }
    const id = a && a.id;
    const vez = !!(t && h && st.aguardando === h.id && !sombra);
    const antes = vez ? { furia: CB.tem(h, 'furia'), forma: !!h.forma, integ: !!(h.rec && h.rec.integridade) } : null;
    const antExp = APR._expulsar;
    if (vez && id === 'expulsar') APR._expulsar = h;
    let r;
    try { r = ex0.apply(this, arguments); } finally { APR._expulsar = antExp; }
    try {
      if (antes && !st.fim) {
        if (id === 'furia' && !antes.furia && CB.tem(h, 'furia')) {
          if (h.nivel >= 6 && (CB.tem(h, 'amedrontado') || CB.tem(h, 'dominado'))) { CB.tira(h, 'amedrontado'); CB.tira(h, 'dominado'); CB.log(`A fúria de ${h.nome} afoga o medo (Fúria Irracional).`, 'bom'); }
          const n = APR.n(h, 'rosnado');
          if (n) { const v = n * Math.max(1, Math.floor(h.nivel / 2)); h.pvTemp = Math.max(h.pvTemp || 0, v); CB.log(`Rosnado de Guerra: ${h.nome} ganha ${v} PV temporários.`, 'bom'); }
        }
        if (id === 'forma' && !antes.forma && h.forma) {
          const n = APR.n(h, 'fera');
          if (n) { const v = n * Math.max(1, Math.floor(h.nivel / 2)); h.forma.pv += v; h.forma.pvMax += v; CB.log(`Fera mais Robusta: a forma de ${h.nome} ganha ${v} PV.`, 'bom'); }
        }
        if (id === 'integridade' && antes.integ && !h.rec.integridade) {
          const n = APR.n(h, 'corpo');
          if (n) { const v = CB.curar(h, n * h.nivel, h); if (v) CB.log(`Corpo Inteiro: +${v} PV.`, 'bom'); }
        }
      }
    } catch (e) { console.error(e); }
    return r;
  };
  /* Vigor Ínfero: PV temporários no começo de cada luta */
  const ini0 = CB.iniciar;
  CB.iniciar = function () {
    const st = ini0.apply(this, arguments);
    try {
      for (const h of CB.st ? CB.heroisCB() : []) {
        const inv = Object.entries(h.srdEsc || {}).some(([k, v]) => k.startsWith('bru_inv') && v === 'vigor');
        if (!inv || h.classe !== 'bruxo' || h.pv <= 0) continue;
        const v = U.rolar('1d4+4').total;
        if (v > (h.pvTemp || 0)) { h.pvTemp = v; CB.log(`Vigor Ínfero: ${h.nome} entra na luta com ${v} PV temporários.`, 'bom'); }
      }
    } catch (e) { console.error(e); }
    return st;
  };
  /* descanso curto: Canção mais Farta e Recuperação Arcana ou Natural */
  const dc0 = descansoCurto;
  descansoCurto = function () { // eslint-disable-line no-global-assign
    let antes = [];
    try { antes = H.grupo().map(h => [h, h.dv]); } catch (e) { antes = []; }
    const r = dc0.apply(this, arguments);
    try {
      const msgs = Array.isArray(r) ? r : [];
      const bardo = H.grupo().find(b => b.classe === 'bardo' && b.nivel >= 2 && b.pv > 0 && APR.n(b, 'cancao'));
      if (bardo) {
        const n = APR.n(bardo, 'cancao');
        let k = 0;
        for (const [h, dv] of antes) if (h.dv < dv && h.pv > 0) { h.pv = Math.min(H.pvMax(h), h.pv + 2 * n); k++; }
        if (k) msgs.push({ k: 'bom', t: `Canção mais Farta: a música de ${bardo.nome} fecha mais um pouco das feridas.` });
      }
      for (const h of H.grupo()) {
        if (h.pv <= 0 || !h.rec || !(h.rec.recuperacao > 0) || !['mago', 'druida'].includes(h.classe)) continue;
        const volta = APR.recuperar(h);
        if (!volta.length) continue;
        h.rec.recuperacao = 0;
        msgs.push({ k: 'bom', t: `${h.classe === 'mago' ? 'Recuperação Arcana' : 'Recuperação Natural'}: ${h.nome} recupera ${volta.length} espaço${volta.length > 1 ? 's' : ''} de magia (${volta.map(c => c + 'º').join(', ')}).` });
      }
    } catch (e) { console.error(e); }
    return r;
  };
  /* subida de nível: as escolhas marcadas na tela; quem tem Couro ganha o PV a mais do nível novo */
  const sub0 = subirNivel;
  subirNivel = function (h, esc) { // eslint-disable-line no-global-assign
    const couro = h ? APR.n(h, 'couro') : 0;
    const r = sub0.apply(this, arguments);
    try {
      if (couro && (h.classe === 'barbaro' || h.classe === 'guerreiro')) h.pv = Math.min(H.pvMax(h), h.pv + couro);
      if (esc && esc.apr) {
        const ordem = Object.keys(esc.apr).sort((a, b) => (/^a\d+$/.test(a) ? +a.slice(1) : 50) - (/^a\d+$/.test(b) ? +b.slice(1) : 50));
        for (const k of ordem) APR.aplicar(h, k, esc.apr[k]);
      }
    } catch (e) { console.error(e); }
    return r;
  };
})();

/* ---------- ganchos de interface ---------- */
(function () {
  if (typeof NIVEL !== 'undefined' && NIVEL.html) {
    const nh0 = NIVEL.html;
    NIVEL.html = function () {
      const s = UI.nv;
      const h = s && H.porId(s.h);
      const ant = APR._segredos;
      APR._segredos = !!(h && h.classe === 'bardo' && s.op.novo === 10 && s.op.magias);
      let html;
      try { html = nh0.apply(this, arguments); } finally { APR._segredos = ant; }
      try {
        const sec = APR.htmlNivel(h, s);
        if (sec) {
          const i = html.lastIndexOf('<div class="botoes"><button data-a="nv_ok"');
          html = i >= 0 ? html.slice(0, i) + sec + html.slice(i) : html + sec;
        }
      } catch (e) { console.error(e); }
      return html;
    };
    const nf0 = NIVEL.falta;
    NIVEL.falta = function () {
      const f = nf0.apply(this, arguments);
      if (f) return f;
      try { return APR.faltaNivel(); } catch (e) { console.error(e); return null; }
    };
  }
  if (typeof FICHA !== 'undefined' && FICHA.html) {
    const fh0 = FICHA.html;
    FICHA.html = function (h, op) {
      const corpo = fh0.apply(this, arguments);
      if (!h || (op && op.previa)) return corpo;
      try {
        let out = corpo;
        const lista = APR.htmlFicha(h);
        const marca = '<section><h4>Características de classe</h4>';
        if (lista && out.includes(marca)) out = out.replace(marca, lista + marca);
        const pend = APR.htmlPendFicha(h);
        if (pend) { const i = out.indexOf('</header>'); out = i >= 0 ? out.slice(0, i + 9) + pend + out.slice(i + 9) : pend + out; }
        return out;
      } catch (e) { console.error(e); return corpo; }
    };
  }
  APR.css();
})();

/* ---------- ações ---------- */
if (typeof ACOES2 !== 'undefined') {
  const corta = (v, n) => { const p = String(v || '').split(':'); return [...p.slice(0, n - 1), p.slice(n - 1).join(':')]; };
  const depois = (h, ok, txt) => {
    if (ok) { UI.toast(txt, 'bom'); if (typeof Salvar !== 'undefined') Salvar.gravar(); }
    else UI.toast('Essa escolha não vale mais.', 'mau');
    UI.render();
  };
  Object.assign(ACOES2, {
    /* tela de subida de nível: marca a escolha (grava junto com o resto, no Confirmar) */
    apr_nv(v) {
      if (!UI.nv) return;
      const [chave, val] = corta(v, 2);
      UI.nv.esc.apr = UI.nv.esc.apr || {};
      UI.nv.esc.apr[chave] = val;
      UI.render();
    },
    apr_nv_m(v) {
      if (!UI.nv) return;
      const [chave, id, qtd] = String(v || '').split(':');
      const esc = UI.nv.esc.apr = UI.nv.esc.apr || {};
      const l = esc[chave] = esc[chave] || [];
      const i = l.indexOf(id);
      if (i >= 0) l.splice(i, 1); else if (l.length < +qtd) l.push(id);
      UI.render();
    },
    /* ficha: escolha pendente de save antigo, gravada na hora */
    apr_ficha(v) {
      const [hid, chave, val] = corta(v, 3);
      const h = H.porId(hid);
      if (!h) return;
      const p = APR.pendentes(h, h.nivel).find(x => x.chave === chave);
      const o = p && p.ops.find(x => x.v === val);
      depois(h, !!o && APR.aplicar(h, chave, val), o ? `${h.nome}: ${o.n}.` : '');
    },
    apr_ficha_m(v) {
      const [hid, chave, id, qtd] = String(v || '').split(':');
      const sel = APR._sel[hid] = APR._sel[hid] || {};
      const l = sel[chave] = sel[chave] || [];
      const i = l.indexOf(id);
      if (i >= 0) l.splice(i, 1); else if (l.length < +qtd) l.push(id);
      UI.render();
    },
    apr_ficha_ok(v) {
      const [hid, chave] = String(v || '').split(':');
      const h = H.porId(hid);
      const l = ((APR._sel[hid] || {})[chave]) || [];
      if (!h || !l.length) return;
      const ok = APR.aplicar(h, chave, l.slice());
      if (ok) delete APR._sel[hid][chave];
      depois(h, ok, `${h.nome} guardou a escolha.`);
    },
    apr_ficha_sortear(v) {
      const [hid, chave] = String(v || '').split(':');
      const h = H.porId(hid);
      const p = h && APR.pendentes(h, h.nivel).find(x => x.chave === chave);
      if (!p) return;
      const ok = APR.aplicar(h, chave, U.embaralha(p.ops.map(o => o.v)).slice(0, p.qtd));
      if (ok && APR._sel[hid]) delete APR._sel[hid][chave];
      depois(h, ok, `${h.nome} guardou a escolha.`);
    }
  });
}
