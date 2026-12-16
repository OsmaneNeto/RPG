/* Crônicas de Vaelmor — O Juízo, parte 2: as cenas (jz_retorno, jz_trombeta, jz_leao, jz_juizo) e os textos
   montados na hora (JUIZO_FIM), que js/chefes.js também usa em ser_epilogo e no final ser_final_triunfo.
   Os nós com texto montado usam um getter (txt): no jogo, o texto sai do estado da campanha; fora dele (o
   validador, sem G), sai o texto fixo de reserva, que é também o que o validador confere.
   Os nomes dos lugares saem dos dados do mundo (LOCAIS, AMB, REINOS, REINOS_BAIXO), nunca inventados. */
'use strict';

const JUIZO_FIM = {
  f: k => JUIZO.flag(k),
  vivosNoGrupo() { try { return H.grupo(); } catch (e) { return []; } },
  conhece: id => typeof MARTIRES !== 'undefined' && MARTIRES._f && MARTIRES._f(id, 'conhecido'),

  /* o mal que o grupo viu e não impediu (ou fez): os fios com nome */
  fios() {
    const f = [], s = JUIZO_FIM.f;
    if (typeof SER_CONG !== 'undefined') for (const [cid, d] of Object.entries(SER_CONG)) if (!s('ser_quebrada_' + cid)) f.push(`o sangue ${JUIZO.de(d.n)}, ${JUIZO.em(d.cidade)}`);
    if (s('ser_entregues')) f.push('o canto dos onze do Oásis dos Vazios, que o conselho amarrou no vidro de frente para o leste');
    if (s('ser_hadrim_vendido')) f.push('a lembrança de Hadrim, o Contador, vendida à escrivã');
    if (s('i_ferro_vendeu')) f.push('o rapaz que os juramentados pegaram com a ajuda de vocês, pela recompensa');
    if (s('n_maes_vendidos')) f.push('os frascos de colo de mãe vendidos no Bazar, quatro peças cada');
    if (s('n_reis_vendidos')) f.push('os sete reis soterrados no sal, que a guarda dos espelhos pagou bem para achar');
    if (s('a_tra_vendido')) f.push('a bolsa de Varo, aceita na varanda sobre Ferrumgard');
    if (s('guia_pacto')) f.push('o trono que vocês prometeram à Guia');
    if (typeof MARTIRES !== 'undefined') for (const id of MARTIRES.ids) if (MARTIRES._f(id, 'pintado')) f.push(`o corpo de ${MARTIRES.nome(id)}, que vocês deixaram a Igreja pintar de ouro`);
    return f;
  },

  /* ---------- a montagem da trombeta ---------- */
  CAPITAIS: [
    ['ferrumgard', e => `${JUIZO.lugar('ferrumgard')}. ${e.ceu ? `${JUIZO.O(e.ceu)} ${JUIZO.vb(e.ceu, 'se parte', 'se partem')} de rebite em rebite e ${JUIZO.vb(e.ceu, 'cai', 'caem')} sem barulho nenhum` : 'O céu de ferro se parte de rebite em rebite'}${e.alto ? `; ${JUIZO.em(e.alto)}, os ferreiros largam o martelo no meio do golpe` : ''}.${e.sub ? ` Lá embaixo, ${JUIZO.em(e.sub)}, os mortos viram o rosto da pedra para o som` : ''}${e.abis ? `, e mais fundo ainda, ${JUIZO.em(e.abis)}, alguma coisa antiga encolhe as pernas, como bicho que ouve o dono` : ''}${e.sub || e.abis ? '.' : ''}`],
    ['mil_espelhos', e => `${JUIZO.lugar('mil_espelhos')}. ${e.ceu ? `${JUIZO.O(e.ceu)} se apaga como bafo num espelho` : 'O céu se apaga como bafo num espelho'}, e cada espelho da cidade para de refletir e mostra, pela primeira vez, o que estava atrás dele.${e.alto ? ` ${JUIZO.cap(JUIZO.em(e.alto))}, os escribas largam a pena.` : ''}${e.sub ? ` ${JUIZO.cap(JUIZO.em(e.sub))}, a água parada treme pela primeira vez em séculos.` : ''}${e.abis ? ` E ${JUIZO.em(e.abis)}, a poeira de mil anos levanta do chão para escutar.` : ''}`],
    ['coracao_seiva', e => `${JUIZO.lugar('coracao_seiva')}. ${e.ceu ? `${JUIZO.O(e.ceu)} ${JUIZO.vb(e.ceu, 'se abre', 'se abrem')} de andar em andar` : 'A copa se abre de andar em andar'}, e a luz desce até o chão sem pedir licença a folha nenhuma${e.alto ? `; ${JUIZO.em(e.alto)}, os criados amarrados param de varrer e olham para cima` : ''}${e.sub ? `; ${JUIZO.em(e.sub)}, a seiva para nas calhas` : ''}${e.abis ? `; e ${JUIZO.em(e.abis)}, o que batia para de bater, para ouvir` : ''}.`],
    ['palacio_afogado', e => `${JUIZO.lugar('palacio_afogado')}. ${e.ceu ? `${JUIZO.O(e.ceu)} ${JUIZO.vb(e.ceu, 'desaba', 'desabam')} de uma vez` : 'O céu de água desaba de uma vez'}, e por um instante ninguém se afoga em lugar nenhum${e.alto ? `; ${JUIZO.em(e.alto)}, o limo seca` : ''}${e.sub ? `; ${JUIZO.em(e.sub)}, a água para de balançar` : ''}${e.abis ? `; e ${JUIZO.em(e.abis)}, no ar velho como o mundo, alguém que esperava havia muito tempo levanta a cabeça` : ''}.`],
    ['ultimo_fogo', e => {
      let edito = 'Ninguém senta até eu voltar.';
      try { const d = typeof AMB !== 'undefined' ? AMB.resolver('reino:jade') : null; const m = d && d.txt && /"([^"]+)"/.exec(String(d.txt.desc || '')); if (m) edito = m[1]; } catch (x) { /* fica o de sempre */ }
      edito = edito.replace(/[.!]+$/, '');
      /* "o trono vazio de Shou-Lan, o Imperador que Subiu, ...": só até a primeira vírgula */
      const trono = typeof REINOS !== 'undefined' && REINOS.jade && REINOS.jade.soberano ? String(REINOS.jade.soberano.titulo).split(',')[0] : 'o trono vazio';
      return `${JUIZO.lugar('ultimo_fogo')}, no Ermo Branco. ${e.ceu ? `${JUIZO.O(e.ceu)} ${JUIZO.vb(e.ceu, 'estremece', 'estremecem')}` : 'O céu de jade estremece'}, e acima da neve os mandarins da Corte de Cima, vivos e mortos, largam o pincel e o carimbo ao mesmo tempo. Diante ${JUIZO.de(trono)}, alguém lê em voz alta o edito gravado sobre a porta, "${edito}", e chora: quem subiu para pedir socorro acima do nono céu foi ouvido.`;
    }]
  ],
  OUTROS: [
    (n, e) => `${n}. ${e.ceu ? `${JUIZO.O(e.ceu)} ${JUIZO.vb(e.ceu, 'se abre', 'se abrem')} como uma janela` : 'O céu se abre como uma janela'}, e quem estava na rua fica parado com a mão no ar${e.sub ? `; ${JUIZO.em(e.sub)}, até o escuro escuta` : ''}.`,
    (n, e) => `${n}. Os cães param de latir ao mesmo tempo${e.ceu ? `, e ${JUIZO.o(e.ceu)} se ${JUIZO.vb(e.ceu, 'enche', 'enchem')} de uma luz que não é do sol` : ''}${e.sub ? `; ${JUIZO.em(e.sub)}, quem se escondia sai para ver` : ''}.`,
    (n, e) => `${n}. Ninguém termina a frase que estava dizendo${e.ceu ? `; ${JUIZO.em(e.ceu)}, a trombeta passa como o vento passa por um trigal` : ''}${e.sub ? `, e ${JUIZO.em(e.sub)} a poeira levanta do chão` : ''}.`,
    (n, e) => `${n}. As velas se apagam e acendem de novo, sozinhas${e.ceu ? `, e ${JUIZO.o(e.ceu)} ${JUIZO.vb(e.ceu, 'treme', 'tremem')}` : ''}${e.sub ? `; ${JUIZO.em(e.sub)}, as paredes respondem` : ''}.`
  ],
  /* os lugares que o grupo conheceu (mais visitados primeiro), fora as capitais e o Púlpito */
  conhecidos(max) {
    const fora = new Set(['ferrumgard', 'mil_espelhos', 'coracao_seiva', 'palacio_afogado', 'ultimo_fogo', 'ser_pulpito', 'vau_lapides']);
    const vis = JUIZO.temJogo() && G.visitados ? G.visitados : {};
    return Object.keys(vis).filter(id => !fora.has(id) && typeof LOCAIS !== 'undefined' && LOCAIS[id] && !LOCAIS[id].ermo && !LOCAIS[id].din && !LOCAIS[id].gerado)
      .sort((a, b) => (vis[b] || 0) - (vis[a] || 0) || (a < b ? -1 : 1)).slice(0, max);
  },
  cidadesBaixo() {
    if (typeof REINOS_BAIXO === 'undefined' || !REINOS_BAIXO.cidades) return [];
    return Object.values(REINOS_BAIXO.cidades).map(c => JUIZO.o(String(c.n || '').split(',')[0].trim())).filter(Boolean);
  },

  /* ---------- os mortos que levantam ---------- */
  CAMPOS: [
    ['cemiterio_velho', n => `Do ${n}, onde ninguém tinha nome, cada um levanta com o seu.`],
    ['m2_placas', n => `Do ${n}, os condenados levantam sem placa de crime nenhuma.`],
    ['tumulos_sal', n => `Dos ${n}, os reis embalsamados sentam nos sarcófagos e piscam, sem saber o que fazer com tanto tempo.`],
    ['recife_afogados', n => `Do ${n}, o mar devolve o que levou, um por um, e os afogados sobem pela praia pingando, como quem volta da pesca.`],
    ['m2_camara_espera', n => `Na ${n}, a fila dos mortos de Jade, que não andava havia mil anos, anda.`],
    ['campo_espadas', n => `No ${n}, os soldados mortos largam as espadas na terra e se dão as mãos, os de um lado e os do outro.`],
    ['fossas', n => `${JUIZO.de(n).replace(/^./, c => c.toUpperCase())}, de debaixo da cal, levantam os que ninguém contou.`]
  ],

  txt: {
    'retorno.ini'() {
      const f = JUIZO_FIM.f, p = [];
      if (f('ser_ajoelhados')) p.push('Vocês continuam de joelhos, de olhos fechados, e ele já não olha para vocês. Não precisa. Os joelhos dobrados já são dele; o resto, ele vai buscar agora.');
      else if (f('ser_caiu_lutando') && !f('ser_venceu')) p.push('Ele já tem tudo de que precisa. Ergue-se no trono partido sem uma escama fora do lugar, e vocês ficam no vidro, esquecidos, como migalha debaixo da mesa.');
      else p.push('Por um instante, um só, o Púlpito fica em silêncio, e vocês quase acreditam. As três cabeças estão no vidro, de olhos fechados. O trono está partido de cima a baixo. Ninguém respira.');
      p.push('Então ele volta. Não se levanta: é devolvido. As cabeças sobem do vidro uma de cada vez, e cada uma sobe maior do que caiu; os olhos dos três pescoços se abrem de novo, e há mais olhos do que antes. As seis asas se desdobram até tapar o céu de Sahrim de uma ponta a outra, e o Púlpito, debaixo dele, já não parece um púlpito. Parece um degrau.');
      p.push('E vocês veem de onde vem a força. Sobe de todos os lados do mundo ao mesmo tempo, como a fumaça de mil fogueiras que o vento junta num ponto só, e não é névoa nem luz: é o mal que os homens fizeram uns aos outros e que ninguém desfez. Sobe das cem forcas de Ferrumgard e das marcas a brasa do Juramento; dos anos bebidos pelo Dízimo debaixo das copas de Aelvarin; das lembranças tomadas e dos massacres apagados nos espelhos de Sahrim; das pedras furadas que esperam na praia das Marés Cinzentas; da fila de mortos carimbados que não anda, no Ermo Branco. Sobe das mentiras de todo dia, das portas fechadas na cara de quem pedia, de cada mão que podia ajudar e ficou no bolso. Cada fio entra nele, e ele cresce.');
      const fios = JUIZO_FIM.fios();
      if (fios.length) p.push(`E sobem também, com nome, os fios que vocês podiam ter cortado: ${fios.length > 1 ? fios.slice(0, -1).join('; ') + '; e ' + fios[fios.length - 1] : fios[0]}.`);
      else p.push('Nenhum desses fios tem o nome de vocês: as congregações que vocês acharam foram quebradas, e o que vocês viram, não deixaram de pé. Não basta. O mundo é maior do que um grupo, e a fome dele é do tamanho do mundo.');
      const escuros = JUIZO_FIM.vivosNoGrupo().filter(h => (h.trevas || 0) >= 6).map(h => h.nome);
      if (escuros.length) p.push(`E um fio fino sai também do peito de ${JUIZO.lista(escuros)}. A Que Devora fareja esse fio devagar e reconhece.`);
      p.push('— Eu esperei — diz A Que Canta, e agora a voz vem de toda parte, como o hino. — Dei a eles tempo. Mil anos de manhãs. Bastava um dia de arrependimento de verdade, um só, e eu passaria fome. Não veio. Nunca vem. — A Que Vê pesa o mundo inteiro com os olhos e sorri com todos eles. — Eles me alimentam porque querem. Eu só abro a boca.');
      return p;
    },

    'trombeta.mundo'() {
      const p = ['A trombeta é ouvida em toda parte, e por um instante vocês veem toda parte, como se o rasgo no céu tivesse aberto também os olhos de vocês.'];
      const usados = new Set();
      for (const [id, fn] of JUIZO_FIM.CAPITAIS) if (JUIZO.lugar(id)) { const e = JUIZO.estratos(id); Object.values(e).forEach(n => n && usados.add(n)); p.push(fn(e)); }
      const cortes = [];
      if (JUIZO.lugar('vau_lapides')) cortes.push(`${JUIZO.lugar('vau_lapides')}, onde vocês chegaram no primeiro dia. O sino toca sozinho uma vez, e é a primeira vez em muito tempo que um sino toca ali sem anunciar morte.`);
      JUIZO_FIM.conhecidos(4).forEach((id, i) => {
        /* um nome de céu ou de subsolo que já apareceu (o gerado do reino repete o da capital) não se repete */
        const e = JUIZO.estratos(id);
        for (const k of ['ceu', 'sub']) { if (e[k] && usados.has(e[k])) e[k] = ''; else if (e[k]) usados.add(e[k]); }
        cortes.push(JUIZO_FIM.OUTROS[i % JUIZO_FIM.OUTROS.length](JUIZO.lugar(id), e));
      });
      if (cortes.length) p.push(cortes.join(' '));
      const baixo = JUIZO_FIM.cidadesBaixo();
      if (baixo.length) {
        const rezam = typeof SER_CONG !== 'undefined' && Object.keys(SER_CONG).some(cid => !JUIZO_FIM.f('ser_quebrada_' + cid));
        p.push(`Debaixo dos reinos, as cidades secretas também ouvem: ${JUIZO.lista(baixo)}. Lá embaixo nunca houve céu, e agora há um rasgo de luz no teto de cada uma.${rezam ? ' Nas congregações da Igreja da Luz Tripla que ainda rezavam, o hino de três notas engasga no meio, e ninguém consegue terminar.' : ''}`);
      }
      p.push('Ninguém, em lugar nenhum, acha que o som é para outro.');
      return p;
    },

    'trombeta.mortos'() {
      const f = JUIZO_FIM.f, p = ['E, num piscar de olhos, os mortos se levantam.'];
      const desc = JUIZO.temJogo() && G.descobertos ? G.descobertos : {};
      const campos = JUIZO_FIM.CAMPOS.filter(([id]) => JUIZO.lugar(id));
      const vistos = campos.filter(([id]) => desc[id]), resto = campos.filter(([id]) => !desc[id]);
      const usar = vistos.concat(resto).slice(0, Math.max(3, Math.min(5, vistos.length)));
      p.push('Levantam de todos os chãos ao mesmo tempo. ' + usar.map(([id, fn]) => fn(JUIZO.lugar(id))).join(' '));
      const mortos = JUIZO.temJogo() ? (G.herois || []).filter(h => h && h.morto) : [];
      for (const h of mortos) {
        const dia = JUIZO.diaDaMorte(h.id);
        p.push(`E levanta ${h.nome}, que a estrada levou${dia ? ` no ${dia}º dia` : ''}. Levanta do jeito que vocês lembram, sem a ferida que ${H.genero(h, 'o')} matou, e procura vocês com os olhos antes de procurar qualquer outra coisa.`);
      }
      if (typeof MARTIRES !== 'undefined') {
        const ms = MARTIRES.mortos();
        const nomeados = ms.filter(id => JUIZO_FIM.conhece(id)).map(id => MARTIRES.nome(id));
        if (nomeados.length) p.push(`Os mártires da Alva levantam primeiro, antes de todos, como quem tinha pressa: ${JUIZO.lista(nomeados)}.`);
        if (ms.some(id => !JUIZO_FIM.conhece(id)) && MARTIRES.semNome) p.push(MARTIRES.semNome);
      }
      if (f('ser_regra')) p.push(`No alto do Púlpito, entre os ossos velhos dos ladrões de vidro, levanta uma moça com um lampião quebrado na mão: Sefa, a mais nova dos sete, a que cegou a cabeça que não voltou. Olha em volta${f('ser_cabeca_velha') ? ', vê o ninho em silêncio' : ''} e ri, com o riso de quem acertou.`);
      p.push('Vivos e mortos ficam de pé no mesmo chão, e o chão, pela primeira vez, não cobra nada de ninguém.');
      return p;
    },

    'leao.luta'() {
      const f = JUIZO_FIM.f, p = ['O dragão ataca primeiro. Sempre atacou primeiro.'];
      p.push('A Que Canta abre a boca e canta o hino que desfaz, o que ia servir o mundo à mesa, e a nota bate no Leão e volta, e na volta já não é nota: é um gemido. A Que Vê derrama os mil olhos sobre ele, para pesar, como pesou cada um de vocês, e os olhos não acham o fundo dele; descem, descem, e se fecham sozinhos, um por um, como quem olha para o sol. A Que Devora morde. Morde com as duas bocas, a de fora e a de dentro, e os dentes não encontram nada que possam comer.');
      if (f('jz_ao_lado')) p.push('Vocês estão ao lado dele, de armas na mão, e ele não precisa delas, e deixa vocês ficarem mesmo assim. Quando a cauda do dragão varre o vidro, passa por cima de vocês sem tocar.');
      else if (f('jz_cobriu')) p.push('Vocês estão deitados sobre os feridos, de costas para a luta, e a luta passa por cima como uma tempestade passa por cima de uma casa bem fechada. Ninguém debaixo de vocês se machuca.');
      else p.push('Vocês olham. Não conseguem fazer outra coisa, e ninguém pede que façam.');
      p.push('O Leão não corre. Anda até o dragão como se anda até uma porta, e põe a pata sobre o pescoço do meio. Só isso. E o dragão, que segurou o mundo por baixo desde antes de haver chão, não consegue mais se mexer.');
      p.push('As três cabeças caem. A Que Canta cai calada. A Que Vê cai de olhos fechados, todos, para sempre. A Que Devora cai de boca vazia. O Leão empurra o que resta para baixo, para o fogo que não se apaga, no lugar de baixo de tudo, que estava pronto para ele desde antes do chão, e o dragão afunda nele de costas, com as asas rasgadas batendo contra nada. Desta vez não volta: não há mais fio que o puxe para cima. O Leão cortou todos com a mesma pata.');
      p.push('Em volta dele caem os filhos, grandes como nuvens, os deuses dos templos que vinham caindo desde as Quedas: um rei de barba de limalha com a pedra negra escapando da mão e a auréola partida em duas; um homem de cabeça de gavião de vidro agarrado a um sol com um prego no meio; um rei dourado de quatro braços tombando do lombo de um mastodonte branco; um gigante de barba de nuvem com o raio apagado na mão e a águia branca fugindo do punho; um senhor de túnica amarela com escamas de ouro na nuca, agarrado ao selo vermelho do céu. Caem atrás do pai.');
      let pacto = false;
      if (typeof GUIA !== 'undefined' && GUIA.queda) { try { const q = GUIA.queda(); if (q) p.push(q); const e = GUIA.estado ? GUIA.estado() : null; pacto = !!(e && e.escolha === 'pacto'); } catch (x) { /* sem a Guia */ } }
      if (!pacto) p.push('A coroa escorrega do pescoço do meio. De perto não é ouro: são nove terraços de jade, um em cima do outro, com telhados, escadas e lanternas, um céu inteiro usado como enfeite. Cai antes dele e some no escuro primeiro.');
      p.push('Depois, o silêncio. O Púlpito é só vidro.');
      return p;
    },

    'juizo.ini'() {
      JUIZO.selar();
      const f = JUIZO_FIM.f;
      const p = [
        'O Cordeiro é de novo o Leão, ou vocês é que conseguem ver de novo o Leão nele. Ele sobe no que sobrou do Púlpito, que agora é só uma pedra no meio do deserto, e fala.',
        '— Venham.',
        'Só isso. A voz não é alta, e é ouvida em toda parte, como a trombeta. E tudo o que tem nome vem.',
        'Vêm os vivos de todos os reinos e os mortos que a trombeta levantou, do Ferro e da Seiva, dos Espelhos e do Coral, do Ermo e das cidades debaixo do chão, e passam diante dele, um de cada vez, e mesmo assim ninguém espera. Não há tribunal, nem livro aberto na frente de ninguém, nem sentença. Há o olhar dele. Cada um que chega olha para o Leão, e o Leão olha de volta, e é só isso: o que cada um faz com aquele olhar já é o juízo.',
        'Os que o amam, ou descobrem ali que sempre o amaram, andam para a direita dele, onde a luz começa, e vão sem olhar para trás. Os que não suportam ser olhados desviam o rosto antes de chegar e andam para a esquerda, para a sombra comprida que ele faz no deserto, e somem nela. Ninguém os empurra. Ninguém grita. É sóbrio como o fim de um dia.',
        'As crianças passam primeiro, todas, sem que ninguém precise segurar a mão delas, e todas vão para a direita. Nenhuma, de nenhum reino, de nenhum tempo, desvia.'
      ];
      p.push(`Passam os fiéis da Igreja da Luz Tripla, de olhos pintados. Diante do Leão, para muitos deles o ouro cai das pálpebras como casca de ferida, e eles choram com os olhos de verdade e vão para a direita. Outros apertam o ouro com os dedos, para não cair, e desviam. Os Pesadores passam de faca na cintura e não olham. ${f('ser_quebrada_semdata') ? 'A Cantora de Três Vozes, a do Poço Quente de Sem-Data, a que sabia o nome do pai, abre a boca para cantar diante dele, e não sai voz nenhuma; ela vira as costas e vai para a esquerda, sozinha, com o hino inteiro preso na garganta.' : 'Os falsos profetas, os que sabiam o que alimentavam, abrem a boca para cantar diante dele, e não sai voz nenhuma; viram as costas e vão para a esquerda, cada um sozinho, com o hino preso na garganta.'}`);
      const pil = typeof REINOS !== 'undefined' ? ['ferro', 'vida', 'memoria', 'veu'].map(k => REINOS[k] && REINOS[k].soberano && REINOS[k].soberano.n).filter(Boolean) : [];
      if (pil.length) p.push(`Passam os quatro Pilares, ${JUIZO.lista(pil)}, que fizeram pacto com o que vivia debaixo do mundo, cada um achando que falava com outra coisa. Nenhum dos quatro aguenta o olhar. Desviam um depois do outro, devagar, como quem volta para uma casa que conhece.`);
      const g = JUIZO_FIM.conhecidosDoGrupo();
      if (g.length) p.push(g.join(' '));
      const guia = JUIZO_FIM.guia();
      if (guia.length) p.push(...guia);
      return p;
    },

    'juizo.herois'() {
      const vs = JUIZO.julgados();
      const p = ['E chega a vez de vocês.'];
      for (const v of vs) p.push(JUIZO_FIM.olhar(v));
      const dir = vs.filter(v => v.lado === 'direita'), esq = vs.filter(v => v.lado !== 'direita');
      if (!esq.length) p.push('Ninguém do grupo desvia. Vocês param do lado direito, juntos, e ficam olhando a fila que não acaba, e ninguém tem pressa.');
      else if (dir.length) p.push(`Do lado direito, vocês olham para a sombra onde ${JUIZO.lista(esq.map(v => v.nome))} ${esq.length > 1 ? 'entraram' : 'entrou'}. O Leão também olha, e não diz nada. Há no rosto dele uma tristeza que vocês não sabiam que um rosto podia ter.`);
      else p.push('Nenhum de vocês ficou do lado direito. A sombra à esquerda do Leão é comprida, fria e sem fundo, e não dói: só fica longe. Dali, de muito longe, ainda se vê a luz do outro lado.');
      return p;
    },

    /* ser_epilogo.ini (js/chefes.js): o mundo velho acaba */
    'fim.ini'() {
      JUIZO.selar();
      const algum = JUIZO_FIM.f('jz_passou_algum');
      const p = [algum ? 'Do lado direito do Leão, vocês olham para trás uma vez.' : 'Da sombra, à esquerda do Leão, vocês olham.'];
      p.push('As estrelas de Vaelmor caem. Não como fogo: como fruta madura que o vento derruba de uma árvore grande, uma depois da outra, e nenhuma faz barulho no chão.');
      const ceu = id => JUIZO.amb(`lug:${id}/ceu`);
      const fim = [
        ['ferrumgard', c => `${JUIZO.o(c)} ${JUIZO.vb(c, 'solta', 'soltam')} os rebites um por um`],
        ['mil_espelhos', c => `${JUIZO.o(c)} se ${JUIZO.vb(c, 'embaça', 'embaçam')} e não ${JUIZO.vb(c, 'desembaça', 'desembaçam')} mais`],
        ['coracao_seiva', c => `${JUIZO.o(c)} ${JUIZO.vb(c, 'perde', 'perdem')} as folhas de andar em andar`],
        ['palacio_afogado', c => `${JUIZO.o(c)} ${JUIZO.vb(c, 'escorre', 'escorrem')} de uma vez, e o mar vai junto`]
      ].map(([id, fn]) => (ceu(id) ? fn(ceu(id)) : '')).filter(Boolean);
      p.push(fim.length ? `Os céus dos reinos acabam um por um: ${fim.join('; ')}; e os nove terraços de Jade, que eram coroa, já não estão em lugar nenhum.` : 'Os céus dos reinos acabam um por um, e os nove terraços de Jade, que eram coroa, já não estão em lugar nenhum.');
      p.push('Depois, o sol. Não explode nem cai: se apaga, como uma lamparina quando alguém, com cuidado, aperta o pavio entre os dedos para não fazer fumaça. E o mundo velho, o dos Pilares e dos deuses de templo, do Tributo e do Dízimo, das forcas e dos espelhos, fica no escuro, vazio, como uma casa de onde todo mundo já saiu.');
      p.push('O Leão olha para o escuro um tempo, como quem olha a casa onde morou. Depois diz: — Está feito.');
      return p;
    },

    /* ser_epilogo.luz (js/chefes.js): céu novo e terra nova */
    'fim.luz'() {
      JUIZO.selar();
      const p = [];
      if (!JUIZO_FIM.f('jz_passou_algum')) {
        p.push('O céu novo e a terra nova se abrem do outro lado, longe. Vocês veem a grama, o rio, a gente que chega e não se cansa. Não dói. Só fica longe, e cada vez mais longe.');
        p.push('Dali, da sombra, ainda se vê o Leão andando entre os que chegaram e enxugando dos olhos deles a última lágrima. Lá não há morte, nem dor, nem choro. Aqui não há nada, nem dor: é isso que a sombra é.');
        p.push('Do outro lado, um leão de juba gasta se deita ao lado de um cordeiro, e o cordeiro dorme. Vocês olham até não conseguir mais distinguir os dois.');
        return p;
      }
      p.push('Vocês se viram para a frente, e há um céu novo e uma terra nova.');
      p.push('Não é outro mundo: é este, como devia ter sido, e é mais real do que o velho, como uma pedra é mais real que o desenho de uma pedra. A grama é mais verde e mais grama. As montanhas são as mesmas montanhas, só que de perto, e dá para subir nelas sem cansar. O mar que levava as coisas já não existe; os rios correm para onde querem e devolvem tudo.');
      p.push('Ali não há morte. Nem luto, nem choro, nem dor: essas coisas eram do mundo velho, e o mundo velho passou. O próprio Leão anda entre os que chegam e enxuga dos olhos de cada um a última lágrima, e ninguém vai precisar chorar de novo, nunca. — Olhem — diz ele. — Faço novas todas as coisas.');
      const dir = JUIZO.passaram();
      const mortos = dir.filter(v => v.morto).map(v => v.nome), vivos = dir.filter(v => !v.morto).map(v => v.nome);
      if (vivos.length) p.push(`${JUIZO.lista(vivos)} ${vivos.length > 1 ? 'andam' : 'anda'} pela grama nova sem cansaço nenhum, de mãos vazias, sem arma e sem bolsa, e não sente${vivos.length > 1 ? 'm' : ''} falta.${mortos.length ? ` E ${JUIZO.lista(mortos)}, que a estrada tinha levado, ${mortos.length > 1 ? 'vêm' : 'vem'} correndo ao encontro, rindo.` : ''}`);
      else if (mortos.length) p.push(`${JUIZO.lista(mortos)}, que a estrada tinha levado, ${mortos.length > 1 ? 'andam' : 'anda'} pela grama nova, rindo.`);
      p.push(...JUIZO_FIM.martiresNoMundoNovo());
      const al = JUIZO_FIM.aliados();
      if (al.length) p.push(`${JUIZO.lista(al)}, que andaram com vocês, também estão ali, e ninguém precisa dizer o que cada um deixou para trás.`);
      p.push('Na relva, perto de um riacho, um leão de juba gasta se deita ao lado de um cordeiro, e o cordeiro dorme encostado nele, sem medo nenhum. Um menino pequeno passa correndo entre os dois, e nenhum dos dois acorda.');
      return p;
    }
  },

  /* os PNJs que o grupo conheceu, diante do Leão */
  conhecidosDoGrupo() {
    const f = JUIZO_FIM.f, l = [];
    const al = id => JUIZO.temJogo() && (G.aliados || []).includes(id);
    if (typeof MARTIRES !== 'undefined') {
      const ms = MARTIRES.ids.filter(id => JUIZO_FIM.conhece(id)).map(id => MARTIRES.nome(id));
      if (ms.length) l.push(`Os mártires da Alva, ${JUIZO.lista(ms)}, passam na frente dos adultos e quase não precisam do olhar: já olhavam para ele desde a madrugada da Turfeira. Vão para a direita.`);
    }
    if (f('ser_hadrim_livre') || f('ser_hadrim_acordou')) l.push('Hadrim, o Contador, chega de olhos fechados, como aprendeu. — Pode abrir — diz o Leão, baixinho. Ele abre, e não conta nada: só olha. Vai para a direita.');
    else if (f('ser_hadrim_esvaziado') || f('ser_hadrim_vendido')) l.push('Hadrim, o Contador, que foi esvaziado e depois enchido de luz falsa, chega com os olhos pintados de ouro. O Leão sopra nas pálpebras dele, e o ouro voa como pó. Hadrim lembra de tudo de uma vez, e chora, e vai para a direita.');
    if (f('ser_cego_falou') || f('ser_conselho')) l.push('Ezen, o carregador de água, que nunca viu nada, vê o Leão antes de todo mundo e ri. Ibran do Poço vai atrás dele, de balde cheio. Os dois vão para a direita.');
    if (f('ser_onze_enterrados') || f('ser_soltos')) l.push(`Os onze do Oásis dos Vazios ${f('ser_onze_enterrados') ? 'levantam de rosto para cima, os que vocês enterraram de rosto para baixo,' : 'chegam juntos, de mãos dadas,'} e o ouro já não está nas pálpebras deles. Vão para a direita.`);
    if (f('h_corvin_redimido') || f('h_corvin_redimido_tarde')) l.push('Corvin Malachar, o sineiro, chega sem sino nenhum. Do lado direito do Leão, uma menina molhada do mar corre para ele, e ele cai de joelhos, e não precisa de mais nada.');
    if (al('mara')) l.push('A Capitã Mara Cordasal chega empurrada por uma fila de crianças das ilhas, as que ela tirou antes da lua nova. Elas a puxam pela mão para a direita, e ela vai reclamando do preço, e chorando.');
    if (al('teodric')) l.push('Teodric Hale, o Inquisidor, que nunca mentiu para quem queimou, chega diante do Leão e não consegue mentir agora também. Ajoelha. O Leão se abaixa até ele, e Teodric chora pela primeira vez na vida e vai para a direita, com o peso de cada fogueira nas costas, até que alguém o tira de lá.');
    if (al('ilvane')) l.push('A Irmã Ilvane passa de cabelo branco, como sempre teve, e o Leão diz o nome dela de um jeito que ninguém disse antes. Ela ri, pela primeira vez em muitos anos, e vai para a direita.');
    return l;
  },
  /* a Guia é chamada de volta do escuro onde os filhos caíram: o destino dela depende do que o grupo escolheu */
  GUIA_DESTINO: {
    mao: 'O Leão estende a pata, e ela põe a mão nela, como alguém já pôs a mão na dela uma vez. Vai para a direita, a mais velha dos filhos, sem lanterna, e não precisa mais de luz nenhuma.',
    nomeada: 'O Leão diz o nome inteiro dela, o mesmo que vocês disseram, Irmã, e ela cai de joelhos e chora como quem chega em casa. Vai para a direita.',
    junto: 'Ela fica muito tempo parada diante dele, com a lanterna erguida, sem saber o que fazer com as mãos. O Leão espera. Depois ela abaixa a lanterna, devagar, e vai para a direita, a última de todos, olhando para trás uma vez, para vocês.',
    apagada: 'Ela chega no escuro, de lanterna apagada, e o Leão não precisa de lanterna para vê-la. Vai para a direita devagar, no escuro, e o escuro, perto dele, já não é escuro.',
    pacto: 'Ela levanta o queixo e espera o trono. O Leão olha para ela com uma pena enorme, e é a pena que ela não aguenta. Desvia o rosto e vai para a esquerda, para a sombra, sem coroa nenhuma, sozinha.',
    recusada: 'Ela vem sozinha, como andou sozinha desde que vocês a mandaram embora. Olha para o Leão, e alguma coisa nela quase se dobra. Depois, não. Desvia o rosto, e a lanterna vai para a esquerda, cada vez menor, até sumir.',
    nunca: 'O Leão diz o nome inteiro dela, um nome que vocês só tinham ouvido pela metade: Irmã. Ela cobre o rosto com o manto, e vocês não veem para que lado ela vai. Quando olham de novo, só há a lanterna de cobre no chão, apagada, aos pés dele.'
  },
  guia() {
    if (typeof GUIA === 'undefined' || !GUIA.estado) return [];
    try {
      const e = GUIA.estado();
      if (!e || !e.conhecida) return [];
      const l = ['E do escuro onde os filhos caíram sobe uma lanterna pequena, de cobre: a Guia, chamada de volta ao centro para ser olhada como todos.'];
      const fr = GUIA.fraseJuizo ? GUIA.fraseJuizo() : '';
      if (fr) l.push(fr);
      l.push(JUIZO_FIM.GUIA_DESTINO[e.escolha || 'nunca'] || JUIZO_FIM.GUIA_DESTINO.nunca);
      return l;
    } catch (x) { return []; }
  },
  guiaLado() {
    try { const e = typeof GUIA !== 'undefined' && GUIA.estado ? GUIA.estado() : null; if (!e || !e.conhecida) return null; return ['pacto', 'recusada'].includes(e.escolha) ? 'esquerda' : e.escolha ? 'direita' : 'incerto'; } catch (x) { return null; }
  },
  aliados() {
    if (!JUIZO.temJogo() || typeof BEST === 'undefined') return [];
    return (G.aliados || []).filter(id => BEST[id] && id !== 'ser_martir').map(id => BEST[id].n);
  },
  martiresNoMundoNovo() {
    if (typeof MARTIRES === 'undefined' || !Array.isArray(MARTIRES.extras)) return [];
    try { return MARTIRES.extras.filter(e => cond(e.se)).map(e => (typeof e.txt === 'function' ? e.txt(G, {}) : e.txt)).filter(Boolean); } catch (x) { return []; }
  },

  /* o olhar do Leão sobre cada herói */
  olhar(v) {
    const ele = JUIZO.gen(v.id, 'ele'), dele = JUIZO.gen(v.id, 'dele'), o = JUIZO.gen(v.id, 'o');
    const Ele = ele.charAt(0).toUpperCase() + ele.slice(1);
    const dia = v.morto ? JUIZO.diaDaMorte(v.id) : null;
    const pre = v.morto ? `${v.nome}, que a estrada levou${dia ? ` no ${dia}º dia` : ''}, chega de pé, sem a ferida. ` : '';
    const n = v.morto ? Ele : v.nome;
    const lutou = !v.morto && JUIZO_FIM.f('ser_caiu_lutando') ? ' Caiu lutando no Púlpito, e não precisou ter vencido.' : '';
    switch (v.motivo) {
      case 'fiel': return `${pre}${n} chega diante do Leão e olha, e o olhar dele não pesa: reconhece, como se reconhece uma voz de casa no meio de uma multidão. ${Ele} vai para a direita sem precisar decidir.${lutou}`;
      case 'ferido': return `${pre}${n} chega carregando o que fez na estrada, e o Leão olha para tudo, uma coisa de cada vez, sem pressa. ${v.nome} não desvia. Não se defende, não explica: só fica. E o Leão inclina a cabeça para a direita, e ${ele} vai.${lutou}`;
      case 'arrependido': return `${pre}${n} chega com a queda antiga nas costas, a de quando o escuro tinha ganhado, e com o caminho de volta, que foi mais comprido que a queda. O Leão olha para as duas coisas e fica mais tempo na segunda. ${v.nome} vai para a direita e anda leve, pela primeira vez em muito tempo.${lutou}`;
      case 'dobrou': return `${pre}${n} chega com os joelhos ainda marcados do vidro, os joelhos que dobrou para o Seraphim. O Leão olha, e não há raiva nenhuma no olhar dele, e é isso que ${v.nome} não suporta: ser olhad${o} assim depois de ter ajoelhado para outro. ${Ele} desvia o rosto e anda para a esquerda, para a sombra comprida, e ninguém ${o} empurra.`;
      default: return `${pre}${n} chega carregando tanto escuro que já não sabe onde termina o escuro e onde começa ${ele} mesm${o}. O olhar do Leão é limpo como água, e ${v.nome} vê o próprio rosto nele e não aguenta. Desvia. Vai para a esquerda, devagar, e a sombra se fecha atrás ${dele} sem barulho.`;
    }
  },

  /* os epílogos do final do Triunfo (FINAL.epilogos, só neste final) */
  epilogos() {
    const e = s => (typeof U !== 'undefined' ? U.esc(s) : String(s));
    const out = ['<h3>Diante do Leão</h3>'];
    const curto = {
      fiel: n => `${n} passou para a direita sem precisar decidir. Atravessou o fim do mundo sem perder a fé.`,
      ferido: n => `${n} passou para a direita com as marcas da estrada, que no mundo novo viraram só lembrança.`,
      arrependido: n => `${n} passou para a direita. A queda antiga pesou; o caminho de volta pesou mais.`,
      dobrou: n => `${n} desviou o rosto e foi para a esquerda: tinha dobrado os joelhos para o Seraphim, no fim.`,
      escuro: n => `${n} desviou o rosto e foi para a esquerda, com o escuro que carregava e de onde nunca quis voltar.`
    };
    for (const v of JUIZO.julgados()) {
      const dia = v.morto ? JUIZO.diaDaMorte(v.id) : null;
      out.push(`<p>${e((curto[v.motivo] || curto.escuro)(v.nome) + (v.morto ? ` Tinha morrido${dia ? ` no ${dia}º dia` : ''} da estrada, e levantou para o juízo.` : ''))}</p>`);
    }
    const gente = [];
    const gl = JUIZO_FIM.guiaLado();
    if (gl) gente.push(gl === 'direita' ? 'A Guia, a primeira filha do Seraphim, a primeira a cair, foi chamada de volta do escuro e passou para a direita.' : gl === 'esquerda' ? 'A Guia, a primeira filha do Seraphim, foi chamada de volta do escuro, desviou o rosto e foi para a esquerda, com a lanterna.' : 'A Guia foi chamada de volta do escuro. Ninguém viu para que lado ela foi; ficou só a lanterna, apagada, aos pés do Leão.');
    if (typeof MARTIRES !== 'undefined') for (const id of MARTIRES.ids) {
      const est = MARTIRES.estado(id);
      if (est === 'morto' && JUIZO_FIM.conhece(id)) gente.push(`${MARTIRES.nome(id)} levantou no mundo novo com o desejo cumprido.`);
      else if (est === 'salvo') gente.push(`${MARTIRES.nome(id)} chegou com vida ao mundo novo, do jeito que a madrugada prometia.`);
    }
    const al = JUIZO_FIM.aliados();
    if (al.length) gente.push(`${JUIZO.lista(al)} passaram com vocês.`);
    if (gente.length) out.push('<h3>Os que vocês conheceram</h3>', ...gente.map(t => `<p>${e(t)}</p>`));
    out.push('<h3>O mundo velho</h3>');
    out.push(`<p>${e('Os quatro Pilares caíram antes do fim, e com eles os céus que se apoiavam neles. No juízo, nenhum dos quatro aguentou o olhar do Leão.')}</p>`);
    out.push(`<p>${e('Os Aspectos da Morte acabaram no mesmo instante que o mundo velho: onde não há morte, ela não tem onde morar.')}</p>`);
    for (const h of (JUIZO.temJogo() ? G.herois : []).filter(x => x && (x.fragmentos || []).length)) out.push(`<p>${e(`${h.nome} sentiu, diante do Leão, morrer por dentro o fragmento da Morte que tinha acolhido.`)}</p>`);
    return out.join('');
  }
};

/* um nó com texto montado na hora; fora do jogo, o texto fixo */
function jzNo(chave, fixo, resto) {
  const no = {
    get txt() {
      try { if (!JUIZO.temJogo()) return fixo; const r = JUIZO_FIM.txt[chave](); return r && r.length ? r : fixo; } catch (e) { if (typeof console !== 'undefined') console.error(e); return fixo; }
    }
  };
  return Object.assign(no, resto);
}

/* =====================================================================
   O RETORNO
   ===================================================================== */
C.cena('jz_retorno', {
  t: 'O Retorno',
  get fundo() { return JUIZO.fundo('jz_retorno'); },
  nos: {
    ini: jzNo('retorno.ini', [
      'Por um instante, um só, o Púlpito fica em silêncio. Então ele volta. Não se levanta: é devolvido, e cada cabeça sobe maior do que caiu.',
      'De todos os reinos sobe até ele o mal que os homens fizeram uns aos outros e que ninguém desfez, e ele cresce.'
    ], {
      pintura: 'capa', retratos: JZ_SEM_RETRATO,
      op: [
        { t: 'Levantar-se, mesmo assim', se: { semFlag: 'ser_ajoelhados' }, ir: 'golpe' },
        { t: 'Ficar na frente dos feridos', se: { semFlag: 'ser_ajoelhados' }, ir: 'golpe' },
        { t: 'Tentar levantar dos joelhos', se: { flag: 'ser_ajoelhados' }, ir: 'golpe' },
        { t: 'Continuar de joelhos, de olhos fechados', se: { flag: 'ser_ajoelhados' }, ir: 'golpe' },
        { t: 'Olhar para os fios que sobem', ir: 'golpe' }
      ]
    }),
    golpe: {
      pintura: 'capa', retratos: JZ_SEM_RETRATO,
      txt: [
        'Ele se prepara para o golpe.',
        'As três cabeças sobem juntas e, pela primeira vez, cantam uma nota só, as três, numa voz só. Não é o Triságio: é o avesso dele. Vocês entendem a música sem querer, como se entende uma ameaça numa língua estrangeira. É o último hino. Quando ele acabar, o mundo não vai morrer: vai ser servido. Cada reino uma mesa posta, cada criatura um olho pintado, cada dia uma refeição, para sempre, e a fome dele nunca acabando, porque a dos homens também não acaba.',
        'A nota cresce. O céu fica dourado de ponta a ponta. Em todas as cidades do mundo, os fiéis da Igreja da Luz Tripla erguem os braços ao mesmo tempo, de olhos pintados, chorando de alegria. — O Grande Rei — dizem. — O Anjo de Luz. — E os falsos profetas, no altar de cada congregação, anunciam que é a salvação que chega.',
        'Não há mais nada para jogar contra ele. Ninguém, em lugar nenhum, tem.'
      ],
      extra: [
        { se: { flag: 'ser_ajoelhados' }, txt: 'Os joelhos de vocês levantam, se vocês tentam. O que se dobrou por dentro, não.' },
        { se: { flag: 'ser_misericordia' }, txt: 'Ao pé do Púlpito, os de olhos fechados, os que voltaram, não fogem. Seguram as mãos uns dos outros e esperam, virados para o alto.' }
      ],
      op: [
        { t: 'Fechar os olhos', cena: 'jz_trombeta' },
        { t: 'Olhar para o alto até o fim', cena: 'jz_trombeta' },
        { t: 'Gritar para ele o nome certo: Falso Profeta', cena: 'jz_trombeta' }
      ]
    }
  }
});

/* =====================================================================
   A TROMBETA
   ===================================================================== */
C.cena('jz_trombeta', {
  t: 'A Trombeta',
  get fundo() { return JUIZO.fundo('jz_trombeta'); },
  nos: {
    ini: {
      pintura: 'grande_dia', retratos: JZ_SEM_RETRATO,
      txt: [
        'E então, antes que a nota chegue ao fim, o céu se rasga.',
        'Não racha como vidro nem se abre como nuvem: rasga, de ponta a ponta, de um horizonte ao outro, como um pano velho puxado de cima a baixo. E o céu rasgado se enrola para os dois lados, devagar, como se enrola um livro quando a leitura termina. Não só o céu de Sahrim. Todos os céus.',
        'Pelo rasgo entra um som, e o som é uma trombeta. Não vem de um lugar: vem de todos ao mesmo tempo, de cima e de baixo, do norte e do sul, de dentro das pedras e de dentro do peito de quem ouve. Não é alta. É inteira. Não é um aviso para vocês, nem para Sahrim, nem para Vaelmor: é para tudo o que existe, e tudo o que existe ouve.',
        'O último hino para no meio. As três cabeças se viram para o rasgo ao mesmo tempo, e os mil olhos dos pescoços se arregalam. Vocês nunca tinham visto aqueles olhos com medo.'
      ],
      op: [
        { t: 'Tapar os ouvidos', ir: 'mundo' },
        { t: 'Ouvir de pé, até o fim', ir: 'mundo' }
      ]
    },
    mundo: jzNo('trombeta.mundo', [
      'A trombeta é ouvida em toda parte: nas capitais dos reinos, com os seus céus, as suas torres, os seus subsolos e os seus abismos; nos lugares por onde vocês passaram; nas cidades secretas debaixo do chão.',
      'Ninguém, em lugar nenhum, acha que o som é para outro.'
    ], {
      pintura: 'trombetas', retratos: JZ_SEM_RETRATO,
      op: [
        { t: 'Procurar no meio do mundo o lugar de onde vocês vieram', ir: 'mortos' },
        { t: 'Olhar para baixo, para os mortos', ir: 'mortos' }
      ]
    }),
    mortos: jzNo('trombeta.mortos', [
      'E, num piscar de olhos, os mortos se levantam, de todos os chãos ao mesmo tempo.',
      'Vivos e mortos ficam de pé no mesmo chão, e o chão, pela primeira vez, não cobra nada de ninguém.'
    ], {
      pintura: 'juizo_martin', retratos: JZ_SEM_RETRATO,
      op: [
        { t: 'Correr para os mortos que vocês conhecem', cena: 'jz_leao' },
        { t: 'Ficar ao lado dos vivos', cena: 'jz_leao' }
      ]
    })
  }
});

/* =====================================================================
   O LEÃO
   ===================================================================== */
C.cena('jz_leao', {
  t: 'O Leão',
  get fundo() { return JUIZO.fundo('jz_leao'); },
  nos: {
    ini: {
      pintura: 'majestades', retratos: JZ_SEM_RETRATO,
      txt: [
        'Do rasgo no céu vem o rugido.',
        'Não é trovão: o trovão é que é o eco dele. O rugido desce sobre Sahrim e passa por cima de Vaelmor inteira, e o vidro do Púlpito canta debaixo dos pés de vocês, e o deserto deita de bruços, grão por grão. Não machuca ninguém. Mas nada que o ouve continua do mesmo tamanho: o que era grande descobre que era pequeno, e o que era pequeno descobre que era visto.',
        'Pelo rasgo desce um Leão. Desce como quem desce a escada da própria casa, sem pressa e sem barulho. Não é dourado como o Seraphim é dourado, como uma moeda: é da cor do pão quando sai do forno, da terra que dá trigo, do fogo de casa numa noite de frio. Ninguém consegue dizer o tamanho dele. Perto do dragão não parece maior, e mesmo assim o dragão inteiro cabe na sombra que ele faz.',
        'E o que estava no Púlpito para de fingir. As seis asas de luz caem dele como roupa emprestada que se devolve; a voz de três mensageiros racha; a coroa de terraços pende torta do pescoço do meio. Sobra o que ele sempre foi, por baixo do canto: o grande dragão, a antiga serpente, que enganava o mundo inteiro. Dourado, enorme, de três cabeças. E com medo.',
        'Ninguém precisa dizer a vocês quem é o Leão. Vocês sabem, como se sabe o próprio nome.'
      ],
      op: [
        { t: 'Ficar ao lado do Leão', fx: [{ flag: 'jz_ao_lado' }], ir: 'luta' },
        { t: 'Cobrir os feridos com o próprio corpo', fx: [{ flag: 'jz_cobriu' }], ir: 'luta' },
        { t: 'Só olhar', fx: [{ flag: 'jz_olhou' }], ir: 'luta' }
      ]
    },
    luta: jzNo('leao.luta', [
      'O dragão ataca primeiro, com as três cabeças, e nada do que ele tem encontra o Leão.',
      'O Leão põe a pata sobre o pescoço do meio, e as três cabeças caem. O dragão afunda no fogo que não se apaga, no lugar de baixo de tudo, e os filhos caem atrás do pai. Desta vez, não volta.'
    ], {
      pintura: 'majestades', retratos: JZ_SEM_RETRATO,
      op: [
        { t: 'Olhar até o fim', ir: 'cordeiro' },
        { t: 'Fechar os olhos, desta vez sem medo', ir: 'cordeiro' }
      ]
    }),
    cordeiro: {
      pintura: 'cordeiro', retratos: JZ_SEM_RETRATO,
      txt: [
        'O Leão se vira para vocês.',
        'E, onde o Leão está, está um Cordeiro de pé. Vocês não viram a troca, porque não houve troca: é o mesmo, e sempre foi. Um Cordeiro com as marcas de quem foi morto, nos pés, nas mãos, no lado, e de pé, vivo, ferido e sereno, olhando para vocês sem raiva nenhuma. As feridas não sangram mais. Ficaram, como fica a assinatura de quem pagou.',
        'No alto, no rasgo do céu, há uma cruz feita da própria luz, branca, que não queima e não faz sombra. Está vazia. Quem esteve nela está aqui embaixo, no vidro, ao lado de vocês.',
        'Em volta da cruz está a hoste: anjos sem conta, em fileiras que se perdem no branco, de asas abertas, cantando o hino que o Seraphim cantava. Inteiro. Numa voz só. Santo, santo, santo. Uma voz grande sai do meio deles e diz, para Vaelmor inteira ouvir: — Não chorem. Venceu o Leão da tribo de Judá.',
        'À frente da hoste vem o arcanjo Miguel, de armadura clara e espada na mão, e o grito dele é a pergunta que a hoste inteira repete: Quem como Deus? Ao lado dele descem mais dois. Gabriel, o que anuncia, de lírio na mão, que fala uma vez só, e a voz basta. Rafael, o que cura, de bordão de viajante, que se ajoelha no vidro ao lado dos feridos e os toca sem comer ninguém.',
        'Vocês entendem, então, o que as três cabeças eram. A Voz que Anuncia arremedava Gabriel; o Olho que Pesa, a balança de Miguel; a Boca que Cura, as mãos de Rafael. O Falso Profeta tinha juntado num corpo só a cópia de três mensageiros que nunca foram dele, e nenhum dos três era ele.'
      ],
      extra: [
        { se: { flag: 'ser_misericordia' }, txt: 'Os de olhos fechados abrem os olhos. As pálpebras ainda estão douradas, mas por baixo, agora, há olhos. Eles olham para o Cordeiro e choram, e o choro lava o ouro.' },
        { se: { trevas: 8 }, txt: 'Um de vocês, o que carrega mais escuro por dentro, não consegue olhar. Não por medo: por vergonha. O olhar do Cordeiro o acha mesmo assim, e não o queima.' },
        { se: { flag: 'ser_ajoelhados' }, txt: 'Os joelhos que se dobraram para o Seraphim continuam no chão. Ninguém manda levantar. Ninguém precisa.' }
      ],
      op: [
        { t: 'Ajoelhar diante do Cordeiro', cena: 'jz_juizo' },
        { t: 'Chorar', cena: 'jz_juizo' },
        { t: 'Olhar as feridas dele até não doer mais', cena: 'jz_juizo' }
      ]
    }
  }
});

/* =====================================================================
   O JUÍZO
   ===================================================================== */
C.cena('jz_juizo', {
  t: 'O Juízo',
  get fundo() { return JUIZO.fundo('jz_juizo'); },
  nos: {
    ini: jzNo('juizo.ini', [
      'O Leão sobe no que sobrou do Púlpito e fala: — Venham.',
      'Todo ser passa diante dele, vivos e mortos, e o juízo é um olhar. Os que o amam vão para a direita; os que não suportam ser olhados desviam o rosto e vão para a esquerda, para a sombra comprida que ele faz.'
    ], {
      pintura: 'angelico', retratos: JZ_SEM_RETRATO,
      op: [
        { t: 'Esperar a vez de vocês', ir: 'herois' },
        { t: 'Ir na frente, para acabar logo', ir: 'herois' }
      ]
    }),
    herois: jzNo('juizo.herois', [
      'E chega a vez de vocês. Cada um olha para o Leão, e o Leão olha de volta.'
    ], {
      pintura: 'angelico_direita', retratos: JZ_SEM_RETRATO,
      op: [
        { t: 'Seguir para a direita, para onde a luz começa', se: { flag: 'jz_passou_algum' }, cena: 'ser_epilogo' },
        { t: 'Olhar uma última vez para a esquerda', se: { flag: 'jz_desviou_algum' }, cena: 'ser_epilogo' },
        { t: 'Ficar de pé na sombra e olhar a luz de longe', se: { flag: 'jz_passou_nenhum' }, cena: 'ser_epilogo' },
        { t: 'Fechar os olhos', cena: 'ser_epilogo' },
        { t: 'Ficar em silêncio', cena: 'ser_epilogo' }
      ]
    })
  }
});
