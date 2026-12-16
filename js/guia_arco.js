'use strict';
C.arquivo('guia_arco');

/* Crônicas de Vaelmor: o arco da Guia (prefixo guia_).
   A Guia é a narradora que anda com o grupo: uma morta de lanterna, cortês e antiga, que diz ter sido acompanhadeira
   de finados em Vau-das-Lápides e que pede para ser chamada de Guia. Aconselha, nunca escolhe, nunca luta.
   [Bastidor] É a deusa apagada dos cinco panteões (docs/REINOS.md, "Deuses apagados"): a primeira filha do Seraphim,
   a primeira a cair, a irmã mais velha de Aurex, Sahr, Saelvan, Aitheron e Huan-Ji, raspada das paredes pelos irmãos.
   O nome que ela dá, Irma, é o nome dela escrito como Jade escreve, sem o último traço: Irmã. Quer que os quatro
   Pilares caiam (cada um derruba o céu de um irmão), quer ver o pai cair e quer o lugar dela, o segundo trono de Jade.
   As falas do dia a dia (conselhos, chegadas, combate, mesa) moram em js/guia.js e js/guia_2.js; aqui ficam só os
   momentos do arco: o encontro, as cinco desconfianças (uma por reino), o pedido, a pista grande e a revelação
   (depois dos quatro Pilares, antes da subida ao Púlpito de js/chefes.js; ou, sem os quatro, ao pé da Torre do
   Último Sino). O que acontece com ela no epílogo do Triunfo está nos extras de ser_epilogo, em js/chefes.js.
   Este arquivo carrega depois de chefes.js (tools/ordem.js), para que as chegadas e ações dos outros não mudem de
   índice nos saves e para que o gatilho da revelação venha depois do de ser_queda. */

/* ---------- Gente e dons ---------- */
C.pnj('guia_irma', { n: 'A Guia', desc: 'Uma morta de lanterna, alta, descalça e cortês. Diz que foi acompanhadeira de finados em Vau-das-Lápides, há tempo demais para contar, e que anda com o grupo porque conhece o caminho.' });
C.efeito('guia_sem_sombra', { n: 'Sombra Emprestada', d: 'Vantagem em Furtividade. A sua sombra anda dobrada dentro do manto da Guia.', vantPer: ['furtividade'] });

/* condições reutilizadas */
const GUIA_ARCO_PERTO = [{ flag: 'guia_conhecida' }, { semFlag: 'guia_partiu' }, { semFlag: 'guia_revelada' }];

/* =====================================================================
   O ENCONTRO: logo depois do prólogo, na beira do Campo dos Sem-Lápide
   (save antigo, já longe do prólogo: o mesmo encontro, na estrada)
   ===================================================================== */
const GUIA_ARCO_ENC = {
  quem: {
    txt: [
      '— Uma morta, como vocês já repararam. Das antigas. — Ela não sorri, mas os cantos da boca cedem um pouco. — Eu era acompanhadeira, aqui em Brumafunda, quando ainda havia esse ofício. Quando alguém morria, eu ia buscar. Pegava pela mão, acendia a lanterna e levava até a beira do Campo, e ali o finado deitava. E ficava.',
      '— Depois eles pararam de deitar. Ninguém sabe dizer quando; eu também não. Fiquei sem ofício. Morri numa cheia, há tanto tempo que os anos não cabem na conta, e não levantei como os outros: fiquei de pé, por educação. E fui ficando.'
    ],
    op: [
      { t: 'Perguntar o que ela quer com vocês', ir: 'quer' },
      { t: 'Perguntar o nome dela', ir: 'nome' },
      { t: 'Dizer que ninguém mais lembra desse ofício', ir: 'oficio' }
    ]
  },
  nome: {
    txt: ['— Tive um nome comum, desses de mulher de aldeia, que se repetem em cada vila. Irma. — Ela diz como quem tira um sapato apertado. — Mas faz muito tempo que ninguém me chama por ele, e eu desacostumei. Me chamem de Guia, que é o que eu faço. Nome a gente deixa na cova, junto com os sapatos.'],
    op: [
      { t: 'Perguntar o que ela quer com vocês', ir: 'quer' },
      { t: 'Olhar para os pés descalços dela', ir: 'pes' }
    ]
  },
  pes: {
    txt: ['Os pés dela afundam na lama até o tornozelo, e estão limpos. Não limpos de quem lavou: limpos de quem a lama não toca. Ela percebe o olhar e não esconde os pés. — Morto não suja — diz, simplesmente. — É uma das poucas vantagens do estado.'],
    op: [
      { t: 'Perguntar o que ela quer com vocês', ir: 'quer' },
      { t: 'Não comentar nada', ir: 'quer' }
    ]
  },
  oficio: {
    txt: ['— Ninguém lembra — ela concorda. — Os coveiros contam que alguém vinha buscar os mortos e um dia parou de vir. Contam errado, mas contam. É assim que um ofício morre: primeiro vira lenda, depois vira piada de taverna, depois nada.'],
    op: [
      { t: 'Perguntar o que ela quer com vocês', ir: 'quer' },
      { t: 'Perguntar o nome dela', ir: 'nome' }
    ]
  },
  quer: {
    txt: [
      '— Que vocês cheguem — diz a Guia. — Só isso. A estrada sai daqui para todos os lados, e quase todas acabam num lugar pior do que este. Eu conheço o caminho de quase todas. Os mortos pagam as dívidas como podem, e vocês têm deitado os meus mortos. O que eles tinham para pagar era eu.',
      '— Eu não seguro espada: morta não segura espada, segura lanterna. Não escolho por ninguém, não carrego ninguém, não abro porta que vocês não queiram abrir. Ando ao lado. Quando quiserem saber o que eu acho, perguntem. Quando não quiserem, eu fico calada, que é coisa que os mortos fazem bem.'
    ],
    op: [
      { t: 'Aceitar a companhia dela', fx: [{ flag: 'guia_aceita' }], ir: 'aceita' },
      { t: 'Perguntar o que ela ganha com isso', ir: 'ganha' },
      { t: 'Dizer que não precisam de guia nenhuma', ir: 'recusa' },
      { t: '[Coveiro de Brumafunda] Perguntar em que cova ela foi enterrada', se: { antecedente: 'coveiro' }, ir: 'cova' }
    ]
  },
  ganha: {
    txt: ['— Ofício — responde ela, sem pressa. — Faz muito tempo que eu não levo ninguém a lugar nenhum. Vocês não imaginam o quanto isso cansa uma morta. — E depois, mais baixo, quase para a lanterna: — E há lugares que eu quero ver de novo. Sozinha, não me deixam entrar.'],
    op: [
      { t: 'Aceitar a companhia dela', fx: [{ flag: 'guia_aceita' }], ir: 'aceita' },
      { t: 'Dizer que não precisam de guia nenhuma', ir: 'recusa' }
    ]
  },
  cova: {
    txt: ['{ator} conhece cada cova de Brumafunda, as rasas e as fundas. — Em nenhuma que você tenha aberto — responde a Guia. — Os coveiros daquele tempo não marcavam a cova de acompanhadeira. Diziam que dava azar ter o nome de quem busca os mortos escrito perto dos mortos. — Ela olha o Campo, e por um instante o rosto dela é velho, muito mais velho que o Campo. — Tinham razão.'],
    fx: [{ soma: 'guia_pistas', v: 1 }],
    op: [
      { t: 'Aceitar a companhia dela', fx: [{ flag: 'guia_aceita' }], ir: 'aceita' },
      { t: 'Dizer que não precisam de guia nenhuma', ir: 'recusa' }
    ]
  },
  arma: {
    txt: ['A mão de {ator} vai à arma sem pedir licença. A mulher olha para a mão, depois para o rosto, sem medo e sem pressa. — Faz bem — diz. — Num lugar como este, quem não desconfia de uma morta de lanterna não dura até a próxima lua. Mas eu não vim brigar. Eu nunca briguei com ninguém. Nem quando era viva, e isso foi há tempo demais.'],
    op: [
      { t: 'Baixar a arma e perguntar quem ela é', ir: 'quem' },
      { t: 'Manter a mão na arma e perguntar o que ela quer', ir: 'quer' }
    ]
  },
  luz_ok: {
    txt: ['{ator} repara: a lanterna ilumina tudo em volta, a lama, as cruzes tortas, as mãos e os rostos de vocês. E nada deita sombra. Atrás de cada coisa que a luz toca, o chão continua só escuro, como se a luz viesse de todos os lados ao mesmo tempo. Quando a mulher percebe o olhar, ergue um pouco a lanterna. — Luz velha — diz. — Não pesa nas coisas.'],
    fx: [{ flag: 'guia_viu_sombra' }, { soma: 'guia_pistas', v: 1 }],
    op: [
      { t: 'Perguntar quem ela é', ir: 'quem' },
      { t: 'Perguntar o que ela quer', ir: 'quer' }
    ]
  },
  luz_falha: {
    txt: ['A luz da lanterna é amarela e fraca, cor de vela de cera velha. Ilumina pouco, e a névoa engole o resto.'],
    op: [
      { t: 'Perguntar quem ela é', ir: 'quem' },
      { t: 'Perguntar o que ela quer', ir: 'quer' }
    ]
  },
  calada: {
    txt: ['Vocês passam por ela sem responder. A mulher não insiste: abaixa a lanterna sobre o próximo corpo, confere o rosto e segue. Mas, quando vocês chegam ao fim do caminho, ela já está lá, um pouco à frente, esperando, com a lanterna acesa na névoa. — Eu não mordo — diz. — E vocês vão passar por aqui de qualquer jeito.'],
    op: [
      { t: 'Perguntar quem ela é', ir: 'quem' },
      { t: 'Dizer que não precisam de guia nenhuma', ir: 'recusa' }
    ]
  },
  recusa: {
    txt: ['A Guia inclina a cabeça, sem ofensa nenhuma. — Como quiserem. A estrada é de todos, e os mortos andam por onde andam. Eu vou estar um pouco atrás, ou um pouco à frente. Se um dia quiserem perguntar alguma coisa, é só chamar pelo que eu faço. Eu ouço. — Ela ergue a lanterna, e a luz passa por vocês sem deitar a sombra de ninguém no chão.'],
    fx: [{ flag: 'guia_atras' }],
    op: [
      { t: 'Seguir caminho', fim: true },
      { t: 'Olhar para trás uma vez', fim: true }
    ]
  },
  aceita: {
    txt: ['— Então vamos — diz ela, e dá o primeiro passo na lama sem fazer barulho nenhum. — Uma coisa só, antes. Há perguntas que eu não posso responder. Não é que eu não queira: há coisas que não cabem na boca de uma morta. Quando eu calar, não insistam. Não é desfeita.'],
    op: [
      { t: 'Prometer não insistir', fim: true },
      { t: 'Dizer que vão insistir, sim', fim: true },
      { t: 'Perguntar por que ela não pode', ir: 'naopode' }
    ]
  },
  naopode: {
    txt: ['— Se eu pudesse dizer por que não posso — responde, e pela primeira vez parece achar graça de alguma coisa —, já estaria dizendo. Vamos. O dia não espera, e os vivos cansam.'],
    op: [
      { t: 'Seguir com ela', fim: true },
      { t: 'Deixar que ela vá na frente', fim: true }
    ]
  }
};
const GUIA_ARCO_ENC_OP = [
  { t: 'Perguntar quem ela é', ir: 'quem' },
  { t: 'Pôr a mão na arma', ir: 'arma' },
  { t: 'Reparar na luz da lanterna', teste: { per: 'percepcao', cd: 13, quem: 'melhor' }, ok: 'luz_ok', falha: 'luz_falha' },
  { t: 'Seguir caminho sem responder', ir: 'calada' }
];

C.gatilho({ id: 'guia_g_encontro', se: [{ flag: 'prologo_fim' }, { semFlag: 'guia_conhecida' }, { nao: { dia: 6 } }], cena: 'guia_encontro', uma: true });
C.cena('guia_encontro', {
  t: 'A Lanterna no Campo',
  nos: Object.assign({
    ini: {
      txt: [
        'Antes de deixar Vau-das-Lápides, {voces} passa{m} uma última vez pela beira do Campo dos Sem-Lápide. A névoa voltou a subir até os joelhos. Os mortos da noite continuam onde caíram, e os coveiros, cansados, deixaram o resto para depois.',
        'No meio deles há uma luz parada. Uma lanterna de cobre velho, de vidro esverdeado, segura à altura do peito por uma mulher alta e magra, de manto pardo com a barra escurecida de água. Está descalça na lama, e os pés dela estão limpos.',
        'Ela anda entre os corpos devagar, sem pisar em nenhum, e a cada um que passa abaixa a lanterna um instante, como quem confere um rosto numa lista. De perto, vocês veem um rosto comprido e sereno, de idade nenhuma, e olhos claros demais para tão pouca luz.',
        '— Bom dia, ou boa noite, que a essa hora não se sabe — diz, numa voz baixa e firme, de quem nunca precisou repetir nada. — Vocês deitaram os meus mortos. Com licença: eu vim agradecer.'
      ],
      fx: [{ flag: 'guia_conhecida' }, { log: 'Uma morta de lanterna, que pede para ser chamada de Guia, apareceu na beira do Campo dos Sem-Lápide.' }],
      op: GUIA_ARCO_ENC_OP
    }
  }, GUIA_ARCO_ENC)
});

C.evento({ id: 'guia_ev_encontro', reg: '*', p: 6, se: [{ flag: 'prologo_fim' }, { semFlag: 'guia_conhecida' }, { dia: 6 }], cena: 'guia_encontro_estrada', uma: true });
C.cena('guia_encontro_estrada', {
  t: 'A Lanterna na Estrada',
  nos: Object.assign({
    ini: {
      txt: [
        'No fim da tarde, a estrada passa por uma vala onde alguém deixou três mortos de bruços, de tornozelos pregados, sem cruz nem pedra. A névoa sobe da vala devagar, como fumaça de panela.',
        'Na beira da vala há uma luz parada. Uma lanterna de cobre velho, de vidro esverdeado, segura à altura do peito por uma mulher alta e magra, de manto pardo com a barra escurecida de água. Está descalça na lama do caminho, e os pés dela estão limpos.',
        'Ela abaixa a lanterna sobre cada morto, um de cada vez, como quem confere um rosto numa lista. Quando vocês chegam perto, ela se vira sem susto, como se estivesse esperando. Tem um rosto comprido e sereno, de idade nenhuma, e olhos claros demais para tão pouca luz.',
        '— Boa tarde — diz, numa voz baixa e firme, de quem nunca precisou repetir nada. — Vocês têm deitado os meus mortos pelas estradas. Com licença: eu vim agradecer.'
      ],
      fx: [{ flag: 'guia_conhecida' }, { log: 'Uma morta de lanterna, que pede para ser chamada de Guia, apareceu na beira da estrada.' }],
      op: GUIA_ARCO_ENC_OP
    }
  }, GUIA_ARCO_ENC)
});

/* =====================================================================
   AS DESCONFIANÇAS: uma por reino, ao chegar ao lugar da lacuna
   ===================================================================== */

/* Ferro: o Pórtico dos Onze, e ela fica ao pé da escadaria */
C.chegada('ferrumgard', { cena: 'guia_ferro', se: GUIA_ARCO_PERTO.concat([{ semFlag: 'guia_p_ferro' }]), uma: true });
C.cena('guia_ferro', {
  t: 'O Pé da Escadaria',
  nos: {
    ini: {
      txt: [
        'No terraço mais alto antes do Monte fica o Pórtico dos Onze, o templo dos Fiadores, com a porta de bronze cravada de pregos, um por ano, do chão até a altura de um homem. Vocês sobem as escadarias retas de Ferrumgard, e só no último lance percebem que a Guia não veio.',
        'Ela ficou lá embaixo, ao pé da escadaria, com a lanterna acesa em pleno dia, olhando para cima. Não para a porta: para um ponto lá dentro, que daqui não se vê. Os juramentados que passam por ela não viram a cabeça. Talvez não a vejam.'
      ],
      fx: [{ flag: 'guia_p_ferro' }],
      op: [
        { t: 'Descer e perguntar por que ela parou', ir: 'pergunta' },
        { t: 'Entrar no Pórtico sem ela', ir: 'portico' },
        { t: 'Observar o rosto dela daqui de cima', teste: { per: 'intuicao', cd: 14, quem: 'melhor' }, ok: 'rosto_ok', falha: 'rosto_falha' }
      ]
    },
    pergunta: {
      txt: ['— Templo de Ferro não gosta de pé descalço — diz ela, e ergue um pouco a barra do manto, mostrando os pés limpos na laje. — Entrem vocês. Eu espero. Já vi esse lugar por dentro. — Quando? — Faz tempo. E vocês aprendem, ali, que quando ela diz "faz tempo" a conversa acabou.'],
      op: [
        { t: 'Subir e entrar no Pórtico', ir: 'portico' },
        { t: 'Ficar com ela embaixo', fim: true }
      ]
    },
    rosto_ok: {
      txt: ['{ator} vê: ela olha para o Pórtico do jeito que se olha uma casa onde se morou e de onde se foi posto para fora. Não é saudade. É uma coisa mais funda e mais fria, que dura um instante e some quando ela percebe que está sendo vista. Então sorri com um lado só da boca e faz sinal de que vocês podem subir.'],
      fx: [{ soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Entrar no Pórtico', ir: 'portico' },
        { t: 'Descer e perguntar o que ela viu', ir: 'pergunta' }
      ]
    },
    rosto_falha: {
      txt: ['Daqui de cima, ela é só uma mulher de manto pardo com uma lanterna acesa ao meio-dia, no meio do movimento da rua. Ninguém esbarra nela. Ninguém desvia dela, também.'],
      op: [
        { t: 'Entrar no Pórtico', ir: 'portico' },
        { t: 'Descer e perguntar por que ela parou', ir: 'pergunta' }
      ]
    },
    portico: {
      txt: [
        'Lá dentro, doze nichos em semicírculo. Onze têm estátua: o rei da pedra negra, a mãe da chave, o lanceiro, o ferreiro coxo e os outros, de olhos de pedra fixos no centro do templo. O décimo segundo está vazio. A placa debaixo dele foi raspada até ficar lisa, e no chão de pedra do nicho há a marca gasta de dois pés descalços.',
        'Alguém deixou ali um prego sem cabeça. E outro, e outro: uma pequena pilha de pregos sem cabeça, como esmola. Quando vocês saem, a Guia está exatamente onde estava, e pergunta, educada, se o templo ainda cheira a sebo.'
      ],
      fx: [{ soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Contar a ela dos pregos no nicho vazio', ir: 'pregos' },
        { t: 'Dizer só que cheira a sebo, sim', fim: true },
        { t: 'Não contar nada', fim: true }
      ]
    },
    pregos: {
      txt: ['A Guia escuta com atenção, como quem ouve notícia de uma parente distante. — Pregos sem cabeça — repete. — As viúvas de Durnhal sempre foram as mais espertas. Um prego sem cabeça não segura nada, mas também não fere ninguém. — E muda de assunto: o preço do pão no terraço de baixo, que está um roubo.'],
      op: [
        { t: 'Deixar o assunto morrer', fim: true },
        { t: 'Guardar aquilo bem guardado', fim: true }
      ]
    }
  }
});

/* Memória: os espelhos de Sahrim não a mostram, e ela lê a margem do calendário */
C.chegada('mil_espelhos', { cena: 'guia_memoria', se: GUIA_ARCO_PERTO.concat([{ semFlag: 'guia_p_memoria' }]), uma: true });
C.cena('guia_memoria', {
  t: 'O Calendário da Margem',
  nos: {
    ini: {
      txt: [
        'Na Cidade dos Mil Espelhos, tudo devolve a imagem: as paredes, as portas, as bacias de água nas esquinas, os escudos dos guardas. Vocês se veem cem vezes a cada rua. A Guia, não. Nos espelhos de Sahrim, onde ela passa, há só a luz da lanterna andando sozinha, à altura do peito de ninguém.',
        'Ninguém na rua parece notar. À porta de uma repartição, um escriba velho vende calendários usados, de papiro, a meio olho cada um.'
      ],
      fx: [{ flag: 'guia_p_memoria' }],
      op: [
        { t: 'Perguntar à Guia por que os espelhos não a mostram', ir: 'espelho' },
        { t: 'Olhar os calendários do escriba', ir: 'calendario' },
        { t: 'Fingir que não viram nada', fim: true }
      ]
    },
    espelho: {
      txt: ['— Espelho mostra o que tem peso — diz ela. — Eu paguei o meu tributo faz tempo, e paguei inteiro. — Ela olha para vocês nos espelhos, cem vezes. — Vocês ainda pesam bastante. Cuidem disso por aqui.'],
      op: [
        { t: 'Olhar os calendários do escriba', ir: 'calendario' },
        { t: 'Seguir em frente', fim: true }
      ]
    },
    calendario: {
      txt: [
        'Os calendários velhos têm, na margem, cinco dias a mais, escritos com tinta e cobertos com tinta mais escura. O escriba ri, mostrando a gengiva: — Os Dias que Faltam. Superstição de avó. Não vale meio olho, mas eu cobro meio olho.',
        'A Guia pega um dos calendários, passa o dedo pela margem e para no quinto dia sem precisar olhar. Lê alguma coisa ali, embaixo da tinta escura, mexendo os lábios sem som.'
      ],
      op: [
        { t: 'Perguntar o que ela leu', ir: 'leu' },
        { t: 'Comprar aquele calendário', fx: [{ ouro: -1 }], ir: 'compra' },
        { t: 'Deixar o calendário onde estava', fim: true }
      ]
    },
    leu: {
      txt: ['— Um aniversário — diz a Guia, e devolve o calendário ao escriba. — De ninguém que vocês conheçam. — Os olhos dela não fogem, mas a boca fecha como porta de cofre, e vocês começam a reconhecer o jeito: é assim que ela fica quando há coisa que não pode dizer.'],
      fx: [{ soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Não insistir', fim: true },
        { t: 'Insistir mesmo assim', ir: 'insiste' }
      ]
    },
    insiste: {
      txt: ['— Eu avisei, lá no começo — diz ela, sem aspereza. — Há coisas que não cabem na boca de uma morta. Essa é uma. — E vai andando na frente, e os espelhos mostram só a lanterna indo embora.'],
      op: [
        { t: 'Ir atrás dela', fim: true },
        { t: 'Ficar mais um pouco olhando os espelhos', fim: true }
      ]
    },
    compra: {
      txt: ['O escriba embrulha o papiro num trapo. Em casa, ou na estalagem, com a luz certa, dá para ver o que a tinta escura cobre no quinto dia: o fim de uma palavra que ninguém de vocês sabe ler e, ao lado, um desenho pequeno, de uma porta aberta.'],
      fx: [{ soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Guardar o calendário', fim: true },
        { t: 'Mostrar o desenho à Guia', ir: 'leu' }
      ]
    }
  }
});

/* Vida: o abraço raspado do Dançarino e a cantiga com buraco */
C.chegada('coracao_seiva', { cena: 'guia_vida', se: GUIA_ARCO_PERTO.concat([{ semFlag: 'guia_p_vida' }]), uma: true });
C.cena('guia_vida', {
  t: 'A Cantiga com Buraco',
  nos: {
    ini: {
      txt: [
        'Coração-de-Seiva é bonita de doer: pontes de raiz, casas nas copas, relevos de deuses dançando nas cascas mais velhas. Num dos relevos, enorme, o Dançarino da Cinza dança com o braço esquerdo em volta de um vazio do tamanho de uma mulher, e a madeira ali foi raspada até ficar lisa.',
        'Numa praça baixa, entre as raízes, uma parteira humana embala uma criança e canta uma cantiga de ninar. No meio do refrão ela para, cantarola no lugar de uma palavra, e continua.',
        'A Guia, ao lado de vocês, fecha os olhos por um instante quando a cantiga chega no buraco. E não olha para o relevo. Em momento nenhum ela olha para o relevo.'
      ],
      fx: [{ flag: 'guia_p_vida' }],
      op: [
        { t: 'Perguntar à Guia se ela conhece a cantiga', ir: 'cantiga' },
        { t: 'Perguntar à parteira que palavra falta', ir: 'parteira' },
        { t: 'Olhar o relevo de perto', teste: { per: 'investigacao', cd: 13, quem: 'melhor' }, ok: 'relevo_ok', falha: 'relevo_falha' }
      ]
    },
    cantiga: {
      txt: ['— Todo mundo conhece — diz ela. — É a cantiga mais velha que há. Já era velha quando eu era moça. — E a palavra que falta? — A Guia sorri com um lado da boca. — Cantiga de ninar tem buraco para a criança dormir dentro. Não é falta: é cama.'],
      op: [
        { t: 'Perguntar à parteira mesmo assim', ir: 'parteira' },
        { t: 'Deixar a cantiga em paz', fim: true }
      ]
    },
    parteira: {
      txt: ['A parteira dá de ombros sem parar de embalar. — Ninguém sabe. A minha avó cantava assim, e a avó dela. Dizem que é um nome que não se canta perto de criança, para ela não ir atrás. — Ela olha para o lado onde está a Guia, a dois passos, e não a vê: olha através. Depois olha para {ator}. — Você está bem? Ficou pálid{ator.o}.'],
      fx: [{ soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Dizer que foi o calor', fim: true },
        { t: 'Olhar para a Guia, que não está mais ali', fim: true }
      ]
    },
    relevo_ok: {
      txt: ['De perto, a madeira raspada ainda guarda um contorno, como a marca que uma moldura deixa na parede: uma mão pousada no ombro do Dançarino, de dedos compridos, e um pé descalço, muito leve, no meio do passo. Quando vocês se viram, a Guia está do outro lado da praça, de costas, com a lanterna baixa.'],
      fx: [{ soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Ir até ela e perguntar da cantiga', ir: 'cantiga' },
        { t: 'Não dizer nada a ela', fim: true }
      ]
    },
    relevo_falha: {
      txt: ['A madeira raspada é só madeira raspada. Formigas sobem por ela em fila, carregando migalhas de bolo de seiva.'],
      op: [
        { t: 'Perguntar à Guia se ela conhece a cantiga', ir: 'cantiga' },
        { t: 'Perguntar à parteira que palavra falta', ir: 'parteira' }
      ]
    }
  }
});

/* Véu: o casco raspado, a quarta e a tesourinha */
C.evento({ id: 'guia_ev_veu', reg: 'mares_cinzentas', p: 3, se: GUIA_ARCO_PERTO.concat([{ semFlag: 'guia_p_veu' }]), cena: 'guia_veu', uma: true });
C.cena('guia_veu', {
  t: 'O Casco Raspado',
  nos: {
    ini: {
      txt: [
        'O barco que leva vocês entre as ilhas é dos velhos, de proa alta, com uma figura de mulher entalhada na frente. O rosto da figura foi raspado a faca há muito tempo. O patrão, um ilhéu de barba de sal, conta histórias para passar o frio: das Três Redeiras do fundo, que dão o nó, medem e cortam.',
        '— Três e mais uma — diz, e cospe por cima da borda. — Mas dessa não se fala em barco.',
        'Na proa, a Guia apara o pavio da lanterna com uma tesourinha de ferro escuro, tão velha que as lâminas parecem gastas por mil anos de uso. O patrão não olha para ela. Ninguém no barco olha para ela.'
      ],
      fx: [{ flag: 'guia_p_veu' }],
      op: [
        { t: 'Perguntar ao patrão quem é a quarta', teste: { per: 'persuasao', cd: 13 }, ok: 'quarta_ok', falha: 'quarta_falha' },
        { t: 'Perguntar à Guia de onde é a tesoura', ir: 'tesoura' },
        { t: 'Ficar calado ouvindo o mar', fim: true }
      ]
    },
    quarta_ok: {
      txt: ['O patrão olha em volta e baixa a voz. — Diziam que era a que levava. As três faziam o fio, e a quarta pegava a ponta cortada e levava até a outra margem. Um dia sumiu, e a tesoura de Temna sumiu junto, e desde então os fios não se cortam: esgarçam. — Ele bate três vezes no casco. — Agora chega. Já falei demais num barco. Na proa, a tesourinha da Guia para no meio do corte.'],
      fx: [{ soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Olhar para a tesoura dela', ir: 'tesoura' },
        { t: 'Agradecer ao patrão e calar', fim: true }
      ]
    },
    quarta_falha: {
      txt: ['— Dessa não se fala em barco — repete o patrão, e fica de cara fechada o resto da travessia, raspando com a unha uma lasca do casco que não precisava de raspa nenhuma.'],
      op: [
        { t: 'Perguntar à Guia de onde é a tesoura', ir: 'tesoura' },
        { t: 'Deixar o patrão em paz', fim: true }
      ]
    },
    tesoura: {
      txt: ['— Achei — diz a Guia, sem levantar os olhos do pavio. — Os mortos acham muita coisa; vocês não imaginam o que fica no fundo da água. — Ela corta um fiapo de pavio, e o corte não faz barulho nenhum. — É boa para pavio. Para fio, já não serve. Cortou demais, uma vez.'],
      fx: [{ soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Não perguntar mais nada', fim: true },
        { t: 'Perguntar o que ela cortou demais', ir: 'demais' }
      ]
    },
    demais: {
      txt: ['A Guia fecha a tesourinha e a guarda no cinto, e por um tempo olha a água passando. — Um fio que não era meu — diz, enfim. — Há coisas que eu não posso dizer, e essa vem logo depois de todas as outras.'],
      op: [
        { t: 'Deixar o assunto no mar', fim: true },
        { t: 'Guardar a resposta para depois', fim: true }
      ]
    }
  }
});

/* Jade: a lanterna que fica apagada e o caractere sem o último traço */
C.evento({ id: 'guia_ev_jade', reg: 'ermo_branco', p: 3, se: GUIA_ARCO_PERTO.concat([{ semFlag: 'guia_p_jade' }]), cena: 'guia_jade', uma: true });
C.cena('guia_jade', {
  t: 'A Lanterna que Não Acende',
  nos: {
    ini: {
      txt: [
        'Acima da linha da neve, num abrigo de monges no caminho dos mosteiros, é a Noite das Lanternas. Os monges acendem lanternas de papel em fila, uma para cada ancestral que espera, e as penduram no beiral. Uma fica sem luz, sempre. É o costume, dizem: ninguém sabe de quem é.',
        'Um mandarim de barba congelada escreve num registro os nomes dos que passam a noite no abrigo, um caractere de cada vez, com pincel. Quando chega a vez da Guia, ele não ergue os olhos: não a vê. Mas o pincel para sozinho, por um instante, sobre o papel, como se alguém tivesse dito um nome que não se escreve inteiro.'
      ],
      fx: [{ flag: 'guia_p_jade' }],
      op: [
        { t: 'Perguntar ao mandarim de quem é a lanterna sem luz', ir: 'lanterna' },
        { t: 'Pedir à Guia que acenda a lanterna do beiral', ir: 'acender' },
        { t: 'Ler o que o pincel escreveu', teste: { per: 'historia', cd: 14, quem: 'melhor' }, ok: 'pincel_ok', falha: 'pincel_falha' }
      ]
    },
    lanterna: {
      txt: ['— É da Remendadora — diz o mandarim, e logo se arrepende de ter dito, e esfrega a boca com a manga. — A que remendou o céu quando a coluna quebrou. O nome não se diz. O caractere se escreve sem o último traço. Assim manda o tabu, e o tabu é mais velho que o registro. Ao lado de vocês, a Guia estende as mãos para o braseiro, que não as esquenta. — Tabu bom é tabu velho — comenta.'],
      fx: [{ soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Agradecer ao mandarim', fim: true },
        { t: 'Olhar a lanterna sem luz até os monges recolherem a fila', fim: true }
      ]
    },
    acender: {
      txt: ['A Guia olha para a lanterna sem luz no beiral, e depois para a dela, e não se mexe. — Essa não é minha — diz, com uma delicadeza estranha. — E acender a lanterna dos outros é desrespeito, aqui em cima. Os de Cima são muito sérios com o que é de quem. — Ela fica olhando para o beiral até os monges recolherem a fila.'],
      op: [
        { t: 'Perguntar ao mandarim de quem é', ir: 'lanterna' },
        { t: 'Ir dormir', fim: true }
      ]
    },
    pincel_ok: {
      txt: ['No registro, ao lado dos nomes de vocês, o mandarim deixou um caractere inacabado, sem o último traço, e uma gota de tinta caiu onde o traço devia estar. Ele percebe e cobre a página com a palma da mão, como quem esconde uma vergonha. A Guia, do outro lado do abrigo, está olhando para vocês.'],
      fx: [{ soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Perguntar à Guia o que aquilo quer dizer', ir: 'ela' },
        { t: 'Não dizer nada a ninguém', fim: true }
      ]
    },
    ela: {
      txt: ['— Quer dizer que o velho está cansado e errou a mão — responde ela. — Gente de registro erra pouco. Quando erra, erra bonito. — E não diz mais nada sobre isso, nem naquela noite, nem depois.'],
      op: [
        { t: 'Aceitar a resposta', fim: true },
        { t: 'Fingir que aceita', fim: true }
      ]
    },
    pincel_falha: {
      txt: ['O registro está escrito numa caligrafia apertada, de cima para baixo, e vocês não entendem nada além de que há muitos nomes e pouca tinta.'],
      op: [
        { t: 'Perguntar ao mandarim de quem é a lanterna sem luz', ir: 'lanterna' },
        { t: 'Pedir à Guia que acenda a lanterna do beiral', ir: 'acender' }
      ]
    }
  }
});

/* =====================================================================
   O PEDIDO: uma sombra emprestada
   ===================================================================== */
C.gatilho({ id: 'guia_g_pedido', se: GUIA_ARCO_PERTO.concat([{ semFlag: 'guia_pedido' }, { ou: [{ pilaresCaidos: 1 }, { aspectosResolvidos: 3 }, { nivel: 5 }] }]), cena: 'guia_pedido', uma: true });
C.cena('guia_pedido', {
  t: 'O Pedido da Guia',
  nos: {
    ini: {
      txt: [
        'Naquela noite, vocês acordam com a lanterna da Guia acesa perto do fogo. Ela está sentada do jeito de sempre, reta, com as mãos no colo, olhando a chama. Em volta do fogo, as sombras de vocês dançam no chão. A dela não está lá. Nunca esteve; vocês é que nunca tinham reparado tão de perto.',
        '— Desculpem acordar — diz. — Eu queria pedir uma coisa. Faz muito tempo que eu não peço nada a ninguém, então perdoem se eu pedir mal.',
        '— Me emprestem uma sombra. Uma só, de um de vocês. Os mortos de lanterna não têm sombra: a nossa fica na cova, com o nome e os sapatos. Há portas por onde quem não tem sombra não passa, e há lugares, mais adiante, onde eu preciso entrar com vocês. Eu devolvo. Eu sempre devolvo o que pego emprestado.'
      ],
      fx: [{ flag: 'guia_pedido' }],
      op: [
        { t: 'Emprestar a sombra', fx: [{ flag: 'guia_sombra' }, { dom: 'guia_sem_sombra', em: 'escolher' }], ir: 'emprestou' },
        { t: 'Perguntar que portas são essas', ir: 'portas' },
        { t: 'Recusar, com educação', ir: 'recusou' },
        { t: '[Bruxo] Reconhecer o tom de quem pede pouco', se: { classe: 'bruxo' }, ir: 'bruxo' }
      ]
    },
    portas: {
      txt: ['— Portas de templo, a maioria — responde. — Os templos dos deuses grandes são casas muito ciosas. Não deixam entrar quem não pesa. Uma sombra pesa pouco, mas pesa. — Ela ergue os olhos para vocês. — Eu não posso dizer mais do que isso. Não é que eu não queira.'],
      op: [
        { t: 'Emprestar a sombra', fx: [{ flag: 'guia_sombra' }, { dom: 'guia_sem_sombra', em: 'escolher' }], ir: 'emprestou' },
        { t: 'Recusar, com educação', ir: 'recusou' }
      ]
    },
    bruxo: {
      txt: ['{ator} conhece o tom. É o tom de quem pede pouco agora para cobrar depois; foi com esse tom que o patrono de {ator} começou, um dia. A Guia sustenta o olhar. — Você conhece pactos — diz. — Então sabe que o que eu pedi é pequeno. E sabe que é assim que começa. Escolham sabendo.'],
      op: [
        { t: 'Emprestar a sombra assim mesmo', fx: [{ flag: 'guia_sombra' }, { dom: 'guia_sem_sombra', em: 'escolher' }], ir: 'emprestou' },
        { t: 'Recusar, agora com menos educação', ir: 'recusou' }
      ]
    },
    emprestou: {
      txt: ['{ator} estende a mão para o fogo, e a sombra da mão, no chão, se solta dos dedos como um pano que escorrega. A Guia a apanha antes que toque a terra e a dobra com cuidado, do jeito que se dobra roupa de defunto, e guarda dentro do manto. {ator} sente frio num lugar onde nunca sentiu nada. — Obrigada — diz a Guia, e a palavra parece pesar na boca dela, como se fosse a primeira vez em muito tempo.'],
      fx: [{ log: 'Um herói emprestou a própria sombra à Guia.' }],
      op: [
        { t: 'Perguntar quando ela devolve', ir: 'devolve' },
        { t: 'Voltar a dormir', fim: true }
      ]
    },
    devolve: {
      txt: ['— Quando eu não precisar mais — diz ela. — Vai ser antes do que vocês pensam, e depois do que eu queria.'],
      op: [
        { t: 'Voltar a dormir', fim: true },
        { t: 'Ficar acordad{ator.o} olhando o chão sem sombra', fim: true }
      ]
    },
    recusou: {
      txt: ['A Guia assente devagar, sem mágoa nenhuma, ou com uma mágoa que ela sabe esconder. — Fizeram bem — diz. — Não se empresta a sombra a quem não se conhece. Eu diria a mesma coisa, se fosse viva. — E, depois de um tempo, com um lado da boca: — Eu dou um jeito.'],
      fx: [{ flag: 'guia_pedido_negado' }],
      op: [
        { t: 'Voltar a dormir', fim: true },
        { t: 'Perguntar que jeito é esse', ir: 'jeito' }
      ]
    },
    jeito: {
      txt: ['— O de sempre — responde. — Esperar na porta até alguém sair. Os templos sempre têm alguém saindo. — Ela apaga nada, acende nada; só fecha a portinhola da lanterna e fica olhando o escuro.'],
      op: [
        { t: 'Voltar a dormir', fim: true },
        { t: 'Ficar de vigia até o dia clarear', fim: true }
      ]
    }
  }
});

/* =====================================================================
   A PISTA GRANDE: a lanterna se apaga por um instante
   ===================================================================== */
C.gatilho({ id: 'guia_g_pista', se: GUIA_ARCO_PERTO.concat([{ flag: 'guia_pedido' }, { semFlag: 'guia_vista' }, { ou: [{ pilaresCaidos: 2 }, { flag: 'traicao_corvin' }, { nivel: 7 }] }]), cena: 'guia_pista', uma: true });
C.cena('guia_pista', {
  t: 'Um Instante sem Lanterna',
  nos: {
    ini: {
      txt: [
        'Venta forte naquela noite, um vento sem cheiro, que não vem de lado nenhum. A lanterna da Guia, que nunca tremeu, treme. E se apaga.',
        'Por um instante não há nada no lugar onde ela estava: nem mulher, nem manto, nem voz. Só a escuridão, e nela, tão grande que vocês não sabem onde começa, uma forma de pé, alta demais para caber debaixo do céu, com um braço aberto ao lado de alguma coisa que não está lá e a cabeça inclinada como quem escuta. No chão, onde ela pisava, duas marcas de pés descalços fumegam como ferro tirado da forja.',
        'Então a lanterna acende sozinha. A Guia está sentada onde sempre esteve, aparando o pavio com a tesourinha escura. — Pavio velho — diz. — Como eu.'
      ],
      fx: [{ flag: 'guia_vista' }],
      op: [
        { t: 'Perguntar o que vocês viram', ir: 'visto' },
        { t: 'Fingir que não viram nada', ir: 'fingir' },
        { t: 'Lembrar onde já viram pés descalços marcados em pedra', teste: { per: 'religiao', cd: 15, quem: 'melhor' }, ok: 'marcas_ok', falha: 'marcas_falha' },
        { t: 'Pôr a mão numa das marcas do chão', ir: 'marca' }
      ]
    },
    visto: {
      txt: ['— Vocês viram uma morta sem lanterna — responde ela. — É feio. Por isso a gente carrega lanterna. — Ela fecha a portinhola de vidro com um estalo. — Há coisas que eu não posso dizer, e essa é uma delas. Um dia vai ser a hora, e vocês vão saber sem que eu diga. Até lá, eu continuo segurando a luz.'],
      op: [
        { t: 'Aceitar a resposta', fim: true },
        { t: 'Dizer que não acreditam nela', ir: 'desconfia' }
      ]
    },
    desconfia: {
      txt: ['— Fazem bem — diz a Guia, e parece quase satisfeita. — Quem acredita em morta não chega longe. Desconfiem de mim à vontade; só não parem de andar. — Ela ergue a lanterna, e a luz cai sobre vocês sem deitar sombra.'],
      fx: [{ soma: 'guia_desconfia', v: 1 }],
      op: [
        { t: 'Desconfiar e seguir', fim: true },
        { t: 'Deixar a lanterna dela longe do próprio rosto', fim: true }
      ]
    },
    fingir: {
      txt: ['Vocês não dizem nada. A Guia também não. Ficam todos olhando o fogo, até o fogo baixar. Mas, de manhã, as marcas de pés queimados continuam no chão, e ela, quando passa por elas, dá a volta.'],
      op: [
        { t: 'Cobrir as marcas com terra', fim: true },
        { t: 'Deixar as marcas onde estão', fim: true }
      ]
    },
    marcas_ok: {
      txt: ['{ator} lembra: nos templos e altares mais velhos dos reinos, ao lado dos deuses que todo mundo conhece, há sempre um lugar vazio, raspado, liso. Num deles, em Ferrumgard, no chão do décimo segundo nicho do Pórtico dos Onze, há duas marcas gastas de pés descalços. Do mesmo tamanho destas.'],
      fx: [{ soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Perguntar a ela sobre os lugares vazios dos templos', ir: 'vazios' },
        { t: 'Guardar isso para si', fim: true }
      ]
    },
    vazios: {
      txt: ['A Guia olha para {ator} um tempo longo. — Os templos estão cheios de lugar vazio — diz, devagar. — Lugar vazio é o que mais tem neste mundo. — E é a única vez, em toda a estrada, que vocês a ouvem mentir mal.'],
      op: [
        { t: 'Deixar a mentira passar', fim: true },
        { t: 'Dizer a ela que mentiu mal', ir: 'mentiu' }
      ]
    },
    mentiu: {
      txt: ['— Menti — concorda ela, sem se ofender. — Faltou prática. Eu quase nunca minto: prefiro calar. — Ela guarda a tesourinha no cinto. — Lembrem disso quando chegar a hora. Eu quase nunca menti para vocês.'],
      op: [
        { t: 'Lembrar', fim: true },
        { t: 'Desconfiar mais ainda', fx: [{ soma: 'guia_desconfia', v: 1 }], fim: true }
      ]
    },
    marcas_falha: {
      txt: ['As marcas lembram alguma coisa, mas a lembrança escorrega como sabão. Pés descalços há em todo lugar.'],
      op: [
        { t: 'Perguntar o que vocês viram', ir: 'visto' },
        { t: 'Fingir que não viram nada', ir: 'fingir' }
      ]
    },
    marca: {
      txt: ['{ator} encosta a mão numa das marcas. Está quente como pedra ao sol do meio-dia, e por baixo do calor há outra coisa: um peso, como o de uma mão muito grande apoiada no ombro. Dói, e depois para. A Guia não diz nada, mas observa {ator} com uma atenção nova, de quem mede.'],
      fx: [{ dano: '1d4', t: 'fogo', em: 'ator' }, { soma: 'guia_pistas', v: 1 }],
      op: [
        { t: 'Perguntar o que vocês viram', ir: 'visto' },
        { t: 'Fingir que não viram nada', ir: 'fingir' }
      ]
    }
  }
});

/* =====================================================================
   A REVELAÇÃO (depois dos quatro Pilares, antes da subida ao Púlpito)
   ===================================================================== */
/* as escolhas sobre ela, iguais nas duas revelações; a do nome pede as pistas juntadas pela estrada */
const GUIA_ARCO_DECIDE = [
  { t: 'Mandá-la embora: daqui em diante, vocês seguem sem ela', fx: [{ flag: 'guia_recusada' }, { flag: 'guia_partiu' }], ir: 'recusa' },
  { t: 'Deixar que ela venha, sem promessa nenhuma, só para ver o fim', fx: [{ flag: 'guia_junto' }], ir: 'junto' },
  { t: 'Prometer a ela o lugar que ela quer', fx: [{ flag: 'guia_pacto' }, { trevas: 2, em: 'escolher' }], ir: 'pacto' },
  { t: 'Pegar a mão dela, como ela pegava a dos mortos', fx: [{ flag: 'guia_mao' }, { trevas: -1, em: 'escolher' }], ir: 'mao' },
  { t: '[Quem juntou os pedaços pela estrada] Chamá-la pelo nome inteiro', se: { cont: ['guia_pistas', '>=', 4] }, mostrar: 'Faltam pedaços do nome dela, espalhados pelos cinco reinos.', fx: [{ flag: 'guia_nomeada' }], ir: 'nome' },
  { t: 'Tentar apagar a lanterna dela', teste: { sv: 'sab', cd: 16, quem: 'grupo' }, ok: 'apaga', falha: 'apaga_falha' }
];
const GUIA_ARCO_FINS = {
  recusa: {
    txt: [
      'A Guia escuta a decisão de cabeça baixa, como escutou tudo ao longo da estrada. — Justo — diz. — Os vivos sempre mandam embora quem os trouxe até a porta. Eu também mandaria. — Ela fecha a portinhola da lanterna, e a sombra enorme se recolhe para dentro do vidro. — Eu vejo de longe, então. Ao lado. Como sempre.',
      'E vai pela estrada, sozinha, sem fazer barulho nenhum, e vocês percebem que é a primeira vez que a veem de costas, indo embora.'
    ],
    op: [
      { t: 'Vê-la sumir', fim: true },
      { t: 'Gritar o nome que ela deu', fim: true },
      { t: 'Virar o rosto antes dela', fim: true }
    ]
  },
  junto: {
    txt: ['— Sem promessa — repete ela. — É o acordo mais honesto que alguém já me fez. — Ela volta para o lado de vocês, onde sempre andou, e a sombra enorme encolhe até ser quase de mulher. — Eu vou até onde me deixarem ir. Quando for a hora da queda, eu quero ver. Só ver. Se eu pedir mais, lá adiante, não me deem.'],
    op: [
      { t: 'Seguir com ela ao lado', fim: true },
      { t: 'Seguir com ela atrás, onde dá para vigiar', fim: true }
    ]
  },
  pacto: {
    txt: ['{ator} diz a promessa em voz alta, e a palavra pesa no ar como juramento de Ferro: o lugar dela, ao lado do trono vazio, quando o que está embaixo cair. A Guia fecha os olhos. — Obrigada — diz, e agora a palavra não pesa nada, de tão fácil. — Vocês não imaginam há quanto tempo eu espero alguém dizer isso. — No peito de {ator}, alguma coisa se assenta, fria, como uma moeda debaixo da língua.'],
    op: [
      { t: 'Seguir em frente sem olhar para ela', fim: true },
      { t: 'Perguntar se a promessa tem volta', ir: 'pacto_volta' }
    ]
  },
  pacto_volta: {
    txt: ['— Tem — diz ela, gentil. — Promessa sempre tem volta: é só quebrar. Mas quem quebra promessa feita a mim fica sem palavra. Vocês viram o que a palavra vale em Ferro. Sem ela, vale menos ainda. — E sorri, com os dois lados da boca, pela primeira vez.'],
    op: [
      { t: 'Seguir em frente', fim: true },
      { t: 'Seguir em frente, calad{ator.o}', fim: true }
    ]
  },
  mao: {
    txt: ['{ator} estende a mão. A Guia olha para ela como se nunca tivesse visto uma. Depois, devagar, pousa a dela por cima, de dedos compridos e frios. — Era assim que eu fazia — diz, muito baixo. — Pegava, e levava. Nunca ninguém me levou. — Ela não solta logo. Quando solta, a sombra enorme no chão está menor, e treme como a chama de uma vela no fim.'],
    op: [
      { t: 'Seguir com ela, de mãos soltas', fim: true },
      { t: 'Não soltar ainda', fim: true }
    ]
  },
  nome: {
    txt: ['{ator} junta os pedaços que vocês recolheram pela estrada: os pés no nicho, a porta pequena, o abraço raspado, a quarta, o traço que falta. E diz o nome com o traço. A palavra sai da boca e fica no ar, e a Guia se ajoelha, não por vontade: como se ajoelha quem ouve o próprio nome pela primeira vez em mil anos. — Ninguém tinha dito assim — sussurra. — Nem eles. Agora eu não consigo mais mentir para vocês, nem calando. Perguntem.'],
    op: [
      { t: 'Perguntar se ela quer o mal dos irmãos', ir: 'nome_mal' },
      { t: 'Perguntar o que vai ser dela', ir: 'nome_destino' },
      { t: 'Não perguntar nada e seguir', fim: true }
    ]
  },
  nome_mal: {
    txt: ['— Quero — diz ela, sem poder fugir. — Quero que eles caiam como eu caí, e mais fundo. E quero sentar onde o meu pai sentava, e cobrar como ele cobrava. Só que eu ia cobrar dos deuses, e não de vocês. Vocês iam gostar de mim por um tempo. Depois, não.'],
    op: [
      { t: 'Perguntar o que vai ser dela', ir: 'nome_destino' },
      { t: 'Seguir em frente com isso no peito', fim: true }
    ]
  },
  nome_destino: {
    txt: ['— Não sei — diz ela, e é verdade, e é a primeira coisa que vocês a ouvem dizer com medo. — Ninguém nunca chegou tão perto do fim dele. Eu não sei o que acontece com quem está ao lado quando o centro cai.'],
    op: [
      { t: 'Ajudá-la a levantar', fim: true },
      { t: 'Deixá-la ajoelhada e seguir', fim: true }
    ]
  },
  apaga: {
    txt: ['Vocês fecham as mãos em volta da lanterna, todos juntos, como quem abafa uma vela. O vidro queima frio. A chama luta, se deita e morre. A sombra enorme some do chão. Sobra uma mulher alta e cansada, de manto pardo, com uma lanterna escura na mão. — Assim também — diz a Guia, e pela primeira vez a voz dela é só voz. — Eu vou com vocês no escuro, então. É justo. Foi assim que eu fiquei, embaixo, todo aquele tempo.'],
    fx: [{ flag: 'guia_lanterna_apagada' }, { flag: 'guia_junto' }],
    op: [
      { t: 'Seguir com ela no escuro', fim: true },
      { t: 'Acender uma tocha só para vocês', fim: true }
    ]
  },
  apaga_falha: {
    txt: ['A chama nem se mexe. A Guia espera, educada, que vocês soltem o vidro. — Essa luz eu trouxe lá de baixo — diz. — Não apaga com mão. — E espera de novo que vocês decidam.'],
    op: [
      { t: 'Mandá-la embora', fx: [{ flag: 'guia_recusada' }, { flag: 'guia_partiu' }], ir: 'recusa' },
      { t: 'Deixar que ela venha, sem promessa', fx: [{ flag: 'guia_junto' }], ir: 'junto' },
      { t: 'Prometer a ela o lugar que ela quer', fx: [{ flag: 'guia_pacto' }, { trevas: 2, em: 'escolher' }], ir: 'pacto' },
      { t: 'Pegar a mão dela', fx: [{ flag: 'guia_mao' }, { trevas: -1, em: 'escolher' }], ir: 'mao' }
    ]
  }
};

C.gatilho({ id: 'guia_g_revela', se: [{ flag: 'guia_conhecida' }, { semFlag: 'guia_revelada' }, { pilaresCaidos: 4 }], cena: 'guia_revelacao', uma: true });
C.cena('guia_revelacao', {
  t: 'A Que Ficava ao Lado',
  nos: Object.assign({
    ini: {
      txt: [
        'O hino de três vozes ainda treme no ar quando vocês percebem que a Guia não está ao lado de vocês. Está um pouco à frente, sozinha, de costas, com a lanterna erguida para o lado do centro do mundo, onde a luz dourada pousou.',
        'E a lanterna, pela primeira vez, faz sombra. A sombra dela se estende pelo chão até onde a vista alcança, e não é sombra de mulher: é alta demais, larga demais, com um braço aberto ao lado de alguma coisa que não está lá.',
        '— Quatro — diz ela, sem se virar. — Vocês contaram? Eu contei. Contei cada um. — A voz é a mesma de sempre, baixa e firme, mas agora há outra coisa embaixo dela, como água embaixo de gelo. — Agora eu posso dizer. Agora cabe na boca.'
      ],
      extra: [
        { se: { flag: 'guia_sombra' }, txt: 'No chão, a sombra emprestada se solta do manto dela e volta, rastejando devagar, para os pés de quem a deu. Está mais fria do que foi.' },
        { se: { flag: 'guia_atras' }, txt: 'Vocês nunca a aceitaram de verdade, e ela veio assim mesmo, a estrada inteira, um pouco atrás. Agora está na frente.' }
      ],
      fx: [{ flag: 'guia_revelada' }, { log: 'A Guia disse quem era.' }],
      op: [
        { t: 'Perguntar quem ela é', ir: 'quem' },
        { t: 'Perguntar o que é aquilo que desceu', ir: 'pai' },
        { t: 'Pôr a mão na arma', ir: 'arma' }
      ]
    },
    quem: {
      txt: [
        '— Em Ferro, eu sou o décimo segundo nicho, o que guarda a marca dos meus pés. Em Sahrim, a cartela raspada ao lado da de Henut, a que nasceu no quinto dos Dias que Faltam. Na Vida, a metade derrubada do abraço do Dançarino, e o buraco no meio da cantiga. Nas Marés, a Quarta, a que levava o fio cortado até a outra margem: a tesoura de Temna está aqui, no meu cinto. Em Jade, a Remendadora, a do caractere sem o último traço.',
        '— Eu disse a vocês um nome de mulher de aldeia: Irma. É o meu nome escrito como Jade escreve, sem o último traço. Com o traço, ele é o que eu sou. Irmã. A mais velha de todos eles: do rei da pedra jurada, do sol de cabeça de gavião, do bebedor da seiva, do rei das tempestades, do regente de ouro.',
        '— Eu estava sempre ao lado deles. Nunca no centro. Até que me rasparam das paredes, cada um da sua, para esquecer que um deus pode cair. Porque eu caí primeiro.'
      ],
      op: [
        { t: 'Perguntar quem a derrubou', ir: 'pai' },
        { t: 'Perguntar por que ela guiou vocês', ir: 'porque' }
      ]
    },
    pai: {
      txt: [
        '— Aquilo que pousou no Púlpito, que canta com três bocas e que os pintados chamam de Grande Rei, é o meu pai. — Ela diz a palavra com cuidado, como quem pega num ferro quente. — O Seraphim. Antes de haver céu nos reinos, antes dos meus irmãos, ele teve uma filha. E ela olhou para o lugar dele e quis. Ele me pôs para baixo. Fui a primeira coisa que ele enterrou, e fiquei lá, ao lado dele, tanto tempo que aprendi a forma exata de como um deus cai.',
        '— Os meus irmãos escaparam dele, subiram, fizeram cada um o seu céu, e o primeiro tijolo de cada céu foi o meu nome raspado. Depois quatro reis fizeram pacto com ele, e os céus dos meus irmãos ficaram de pé em cima dos quatro tronos. Vocês derrubaram os quatro.'
      ],
      op: [
        { t: 'Perguntar por que ela guiou vocês', ir: 'porque' },
        { t: 'Perguntar o que ela quer agora', ir: 'quer' }
      ]
    },
    porque: {
      txt: [
        '— Porque vocês iam, e eu sabia o caminho — diz. — Isso era verdade. Eu quase nunca menti para vocês: só não disse. — Um lado da boca se ergue. — Os meus conselhos eram bons, na maioria. Alguns eram meus. Vocês nunca perguntaram de quem era o conselho; perguntaram só se era bom.',
        '— Cada trono que caiu derrubou um céu. Os meus irmãos caíram na direção dele, um por um, como eu caí. Eu vi cada um passar. Vocês não sabem o que é ver isso depois de tanto tempo.'
      ],
      op: [
        { t: 'Perguntar o que ela quer agora', ir: 'quer' },
        { t: 'Dizer que ela usou vocês', ir: 'usou' }
      ]
    },
    usou: {
      txt: ['— Usei — concorda ela, sem vergonha. — E vocês me usaram: a lanterna, o caminho, as portas, os conselhos. Foi um bom acordo, para um acordo sem palavras. Não pesem isso agora. Agora pesem o que vem.'],
      op: [
        { t: 'Perguntar o que vem', ir: 'quer' },
        { t: 'Ficar calado e esperar', ir: 'quer' }
      ]
    },
    arma: {
      txt: ['— Contra mim? — Ela olha para a arma com uma coisa parecida com ternura. — Eu nunca segurei espada. Nem quando eu era o que eu sou. Guarde isso para ele; vai precisar. — E espera, paciente, que vocês perguntem.'],
      op: [
        { t: 'Perguntar quem ela é', ir: 'quem' },
        { t: 'Perguntar o que é aquilo que desceu', ir: 'pai' }
      ]
    },
    quer: {
      txt: [
        '— Ele subiu para ser o que nasce do que sobrar. Vai sentar no mundo novo como sentou neste, por baixo, cobrando. Eu quero que ele caia. Nisso, nós concordamos, vocês e eu. — Ela finalmente se vira, e o rosto é o de sempre, comprido e sereno, mas os olhos não são mais claros demais: são fundos como poço. — No resto, não.',
        '— Quando ele cair, a coroa cai junto: é o céu de Jade, que ele pegou com a cabeça do meio. Ao lado do trono vazio de Jade, no estrado, há a marca de um segundo trono arrancado. Era o meu. Eu quero o meu lugar. Ao lado, como sempre. Só que, desta vez, sem ninguém no centro.',
        '— Agora vocês escolhem o que fazer comigo. Eu não escolho por ninguém. Nunca escolhi.'
      ],
      op: GUIA_ARCO_DECIDE
    }
  }, GUIA_ARCO_FINS)
});

/* =====================================================================
   A REVELAÇÃO AO PÉ DA TORRE (quando os quatro Pilares não caíram)
   ===================================================================== */
C.chegada('torre_sino', { cena: 'guia_limiar', se: [{ flag: 'guia_conhecida' }, { semFlag: 'guia_revelada' }, { flag: 'ato3' }, { nao: { pilaresCaidos: 4 } }], uma: true });
C.cena('guia_limiar', {
  t: 'Ao Pé da Torre',
  nos: Object.assign({
    ini: {
      txt: [
        'A Torre do Último Sino sobe da cratera feita de ossos, e o vento que desce dela cheira a bronze. Na primeira vértebra da escada, a Guia para. Não sobe. Ergue a lanterna para o alto da torre, e a lanterna, pela primeira vez, faz sombra: uma sombra comprida demais, larga demais, com um braço aberto ao lado de alguma coisa que não está lá.',
        '— Daqui eu não passo — diz ela, sem se virar. — E não é por educação. — A voz é a mesma de sempre, baixa e firme, mas agora há outra coisa embaixo dela, como água embaixo de gelo. — Vocês chegaram ao fim da estrada. Então eu posso dizer o que nunca coube na boca.'
      ],
      extra: [
        { se: { flag: 'guia_sombra' }, txt: 'No chão de ossos, a sombra emprestada se solta do manto dela e volta, rastejando devagar, para os pés de quem a deu. Está mais fria do que foi.' },
        { se: { nao: { pilaresCaidos: 1 } }, txt: '— Vocês deixaram os quatro tronos de pé — diz, e não é uma pergunta. — Eu aconselhei, e vocês não quiseram. Fizeram bem, talvez. Fizeram, de todo jeito.' },
        { se: { pilaresCaidos: 1 }, txt: '— Nem todos os tronos caíram — diz, olhando os próprios pés. — Eu contei os que caíram. Contei cada um. Faltaram os outros.' }
      ],
      fx: [{ flag: 'guia_revelada' }, { flag: 'guia_limiar' }, { log: 'Ao pé da Torre do Último Sino, a Guia disse quem era.' }],
      op: [
        { t: 'Perguntar quem ela é', ir: 'quem' },
        { t: 'Perguntar por que ela não sobe', ir: 'porque' },
        { t: 'Pôr a mão na arma', ir: 'arma' }
      ]
    },
    quem: {
      txt: [
        '— Em Ferro, eu sou o décimo segundo nicho, o que guarda a marca dos meus pés. Em Sahrim, a cartela raspada ao lado da de Henut, a que nasceu no quinto dos Dias que Faltam. Na Vida, a metade derrubada do abraço do Dançarino, e o buraco no meio da cantiga. Nas Marés, a Quarta, a que levava o fio cortado até a outra margem: a tesoura de Temna está aqui, no meu cinto. Em Jade, a Remendadora, a do caractere sem o último traço.',
        '— Eu disse a vocês um nome de mulher de aldeia: Irma. É o meu nome escrito como Jade escreve, sem o último traço. Com o traço, ele é o que eu sou. Irmã. A mais velha de todos eles: do rei da pedra jurada, do sol de cabeça de gavião, do bebedor da seiva, do rei das tempestades, do regente de ouro. Eles me rasparam das paredes, cada um da sua, para esquecer que um deus pode cair. Porque eu caí primeiro.',
        '— O que me derrubou está embaixo de tudo, embaixo dos tronos, embaixo dos céus dos meus irmãos. É o meu pai. O nome dele eu não digo: ele ouve quando dizem.'
      ],
      op: [
        { t: 'Perguntar por que ela guiou vocês', ir: 'porque' },
        { t: 'Perguntar o que ela quer agora', ir: 'quer' }
      ]
    },
    porque: {
      txt: [
        '— Porque vocês iam, e eu sabia o caminho — diz. — Isso era verdade. Eu quase nunca menti para vocês: só não disse. Os meus conselhos eram bons, na maioria. Alguns eram meus. — Ela olha para o alto da torre. — E porque cada trono que cai derruba um céu, e cada céu que cai leva um irmão meu para baixo, na direção dele. Eu queria ver todos caindo. Isso vocês não me deram.',
        '— Lá em cima está o que vocês vieram buscar. O Sino, e quem toca. Isso não é coisa minha. Nunca foi. Eu não subo onde não fui chamada.'
      ],
      op: [
        { t: 'Perguntar o que ela quer agora', ir: 'quer' },
        { t: 'Dizer que ela usou vocês', ir: 'usou' }
      ]
    },
    usou: {
      txt: ['— Usei — concorda ela, sem vergonha. — E vocês me usaram: a lanterna, o caminho, as portas, os conselhos. Foi um bom acordo, para um acordo sem palavras. Não pesem isso agora. Agora pesem o que vem.'],
      op: [
        { t: 'Perguntar o que vem', ir: 'quer' },
        { t: 'Ficar calado e esperar', ir: 'quer' }
      ]
    },
    arma: {
      txt: ['— Contra mim? — Ela olha para a arma com uma coisa parecida com ternura. — Eu nunca segurei espada. Nem quando eu era o que eu sou. Guarde isso para o alto da torre; vai precisar. — E espera, paciente, que vocês perguntem.'],
      op: [
        { t: 'Perguntar quem ela é', ir: 'quem' },
        { t: 'Perguntar por que ela não sobe', ir: 'porque' }
      ]
    },
    quer: {
      txt: [
        '— O que eu queria vocês não me deram inteiro: os quatro tronos no chão, e o meu pai sem chão nenhum para segurar. Então eu quero o que sobra. Ao lado do trono vazio de Jade, no estrado, há a marca de um segundo trono arrancado. Era o meu. Um dia os tronos que ficaram de pé vão cair, porque tudo cai. Quando caírem, eu quero estar lá, ao lado, como sempre.',
        '— Agora vocês escolhem o que fazer comigo. Eu não escolho por ninguém. Nunca escolhi.'
      ],
      op: GUIA_ARCO_DECIDE
    }
  }, GUIA_ARCO_FINS)
});
