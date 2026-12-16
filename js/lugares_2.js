/* Crônicas de Vaelmor — lugares do mundo aberto, parte 2: Terra Magra (o Cinzal está em lugares_6.js).
   Chegadas, rumores e missões dos lugares m2_ de js/mundo_2.js. Prefixo l_.
   Missões: l_m_moinho_ossos (nv 4), l_m_carcere (nv 5). */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   Criaturas e objetos desta parte
   ====================================================================== */
C.monstro('l_coletor_grao', { n: 'Coletor de Ferro', tipo: 'humanoide', nd: '1/2', ca: 13, pv: 16, m: [1, 0, 1, 0, 0, -1],
  ac: [{ n: 'Porrete', a: 3, d: '1d6+1', t: 'cont' }, { n: 'Besta Leve', a: 2, d: '1d8', t: 'perf', dist: 1 }], ouro: '2d6',
  desc: 'Gordo de pão do Rei, de farda com a insígnia do Celeiro. Anda em dupla, porque três já é patrulha.' });

/* ======================================================================
   TERRA MAGRA
   ====================================================================== */

/* ---------- Eira do Peso ---------- */
C.pnj('l_eira_ottmar', { n: 'Ottmar Grell', desc: 'Pesador do Império na Eira do Peso. Anota tudo num livro de capa de couro e nunca levanta os olhos.' });
C.pnj('l_eira_joaquina', { n: 'Joaquina Restolho', desc: 'Chefe do conselho de Sequeiro. Sobe no prato da balança sem que ninguém peça.' });

C.cena('l_eira', {
  t: 'O Prato Grande',
  nos: {
    ini: {
      txt: [
        'A Eira do Peso é uma laje de pedra do tamanho de uma praça, varrida até brilhar. No meio, sobre um cavalete de ferro, fica a balança do Império: um prato pequeno de bronze para o grão e outro largo, fundo, com argolas nas bordas. Ninguém precisa explicar para que servem as argolas.',
        'Hoje é dia de pesar Sequeiro. Trinta lavradores esperam em fila com os sacos nas costas, magros como as próprias foices. O pesador do Império, um homem gordo de Durnhal chamado Ottmar Grell, anota cada saco num livro e não levanta os olhos. Dois coletores comem pão branco encostados na carroça.',
        '— Faltam três sacas — ele diz, por fim. — Sequeiro conhece a lei. O que falta no prato pequeno vai no prato grande.',
        'Uma velha sai da fila, tira o chapéu de palha e começa a subir no prato largo sem que ninguém peça. É Joaquina Restolho, a chefe do conselho. O pesador ergue a mão sem olhar. — Velha não pesa nada. Quero o rapaz de trás. — O rapaz de trás se chama Juca Debulha e tem os braços mais grossos da aldeia. Ele não corre. Correr gasta.',
        'Na beira da eira, três monges de juta cinzenta esperam em silêncio, como corvos educados. Alguém cochicha que são do Mosteiro do Jejum, a leste, e que levam os que a balança não quer.'
      ],
      fx: [{ flag: 'l_c_eira' }, { descobre: 'm2_jejum' }],
      op: [
        { t: 'Pagar a falta de Sequeiro em moeda (20 po)', se: { ouro: 20 }, mostrar: 'O pesador quer 20 po pelas três sacas', fx: [{ ouro: -20 }], ir: 'pago' },
        { t: 'Mexer no contrapeso da balança enquanto ele escreve', teste: { per: 'prestidigitacao', cd: 14 }, ok: 'balanca', falha: 'pego' },
        { t: 'Encarar o pesador e mandar que ele refaça a conta, saco por saco', teste: { per: 'intimidacao', cd: 14 }, ok: 'medo', falha: 'pego' },
        { t: 'Não se meter na lei do Império', ir: 'deixou' }
      ]
    },
    pago: {
      txt: [
        'Ottmar morde cada moeda, conta duas vezes e só então risca a falta do livro. — O Império aceita o equivalente — diz, como quem faz um favor.',
        'Joaquina desce do prato devagar, põe o chapéu de volta e para diante de {voces}. Tira do pescoço um pano amarrado, com grão torrado dentro, e oferece. — Que a conta feche. A nossa fechou hoje por causa de gente de fora. Isso a gente não esquece.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 75 }, { flag: 'l_eira_pago' }],
      op: [
        { t: 'Aceitar o grão torrado e guardar para a estrada', fx: [{ item: 'racao', q: 1 }], fim: true },
        { t: 'Recusar o presente: Sequeiro precisa mais', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Perguntar a Joaquina o que acontece com quem vai no prato', ir: 'deixou_conta' }
      ]
    },
    balanca: {
      txt: [
        'Enquanto o pesador molha a pena no tinteiro, um dedo encontra o pino do contrapeso e o empurra meio furo. A balança suspira. O prato do grão desce, pesado, honesto, mentiroso.',
        'Ottmar olha, franze a testa, olha de novo e fecha o livro. — Sequeiro está quite. — Os lavradores não comemoram. Comemorar gasta. Mas Joaquina, ao passar, encosta a mão no braço de {ator} por um instante, e isso em Terra Magra é quase um abraço.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }, { flag: 'l_eira_balanca' }],
      op: [
        { t: 'Sair da eira antes que alguém pese o pino', fim: true },
        { t: 'Perguntar a Joaquina o que acontece com quem vai no prato', ir: 'deixou_conta' }
      ]
    },
    medo: {
      txt: [
        'O pesador levanta os olhos pela primeira vez. Vê as armas, vê as cicatrizes, faz a própria conta. Refaz a pesagem saco por saco, devagar, e no terceiro saco descobre que tinha contado errado. Que coisa. Sequeiro está quite.',
        '— Vou anotar o nome de vocês — ele diz, baixinho. — O Império gosta de saber quem ajuda nas contas. — Os coletores param de mastigar.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }, { xp: 100 }, { flag: 'l_eira_balanca' }],
      op: [
        { t: 'Dizer o nome em voz alta, para ele não escrever errado', fim: true },
        { t: 'Ir embora sem dizer nada', fim: true },
        { t: 'Perguntar a Joaquina o que acontece com quem vai no prato', ir: 'deixou_conta' }
      ]
    },
    pego: {
      txt: [
        '— Mão na balança do Rei é mão na forca — diz Ottmar, sem erguer a voz. Os dois coletores largam o pão e pegam os porretes. De trás da carroça sai um juramentado de cota escura, com a marca do Juramento aparecendo pela gola.',
        'Os lavradores de Sequeiro recuam um passo, todos juntos. Não vão ajudar. Também não vão olhar.'
      ],
      op: [
        { t: 'Lutar contra os homens do pesador', luta: { inim: [['l_coletor_grao', 2], ['juramentado', 1]], ok: 'briga', fuga: 'fuga' } },
        { t: 'Pagar a multa e a falta de Sequeiro (40 po)', se: { ouro: 40 }, mostrar: 'O pesador quer 40 po', fx: [{ ouro: -40 }, { rep: 'ferro', v: -1 }], ir: 'pago' },
        { t: 'Correr para o trigo morto antes que fechem o cerco', teste: { per: 'atletismo', cd: 13 }, ok: 'fuga', falha: 'cercados' }
      ]
    },
    cercados: {
      txt: 'A palha seca prende os pés e o cerco fecha. Não há mais para onde correr, só para onde bater.',
      op: [
        { t: 'Bater, então', luta: { inim: [['l_coletor_grao', 2], ['juramentado', 1]], ok: 'briga' } },
        { t: 'Largar as armas e pagar o que tiverem', fx: [{ ouro: -15 }, { rep: 'ferro', v: -1 }], ir: 'deixou' }
      ]
    },
    briga: {
      txt: [
        'O juramentado cai de joelhos com a marca do peito ainda fumegando, como se o ferro em brasa tivesse voltado a arder ali dentro. Os coletores fogem com o pão debaixo do braço. Ottmar abraça o livro como quem abraça um filho.',
        'Joaquina passa por cima de um porrete, sobe na balança vazia e diz, para a eira inteira ouvir: — Sequeiro está quite. — Os lavradores pegam os sacos e vão embora sem pressa. A próxima coleta vai ser pior. Todos sabem. Mas não é hoje.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { rep: 'ferro', v: -2 }, { flag: 'l_eira_briga' }],
      op: [
        { t: 'Rasgar a página de Sequeiro do livro do pesador', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixar o pesador ir embora com o livro', fim: true },
        { t: 'Perguntar a Joaquina o que acontece com quem vai no prato', ir: 'deixou_conta' }
      ]
    },
    fuga: {
      txt: 'O trigo cinzento engole {voces}, e os gritos ficam para trás. Quando a poeira assenta e a eira aparece de novo, ao longe, a carroça do Celeiro já vai pela estrada. Amarrado em cima dos sacos, de braços abertos, vai Juca Debulha.',
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Seguir a estrada para o outro lado', fim: true },
        { t: 'Ficar olhando a carroça até ela sumir', fim: true }
      ]
    },
    deixou: {
      txt: [
        'Juca Debulha sobe no prato grande. As argolas fecham nos tornozelos dele. A balança desce, sobe, para. Ottmar anota o peso, que é o peso de três sacas e um pouco mais, e a sobra fica de troco para a próxima coleta.',
        'Joaquina não chora. Olha para {voces} sem raiva nenhuma, e isso é pior do que raiva. Os monges de juta se aproximam da fila, examinam os que ficaram e levam embora um velho que mal para em pé.'
      ],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Seguir viagem sem olhar para trás', fim: true },
        { t: 'Perguntar aos monges para onde levam o velho', fim: true },
        { t: 'Perguntar a Joaquina o que acontece com quem vai no prato', ir: 'deixou_conta' }
      ]
    },
    deixou_conta: {
      txt: [
        '— Vai para o Celeiro do Rei, e de lá para onde o Rei quiser — diz Joaquina. — Para as minas, para a forca, para a guerra. Se for forte, volta em dez anos. Se for muito forte, não volta, porque aí ele vale.',
        'Ela aperta o pano de grão no pescoço. — Quem cai no prato não pertence mais à aldeia. A gente risca o nome da conta. É o único jeito de a conta fechar.'
      ],
      op: [
        { t: 'Dizer que é uma conta podre', fim: true },
        { t: 'Ficar em silêncio, como ela', fim: true }
      ]
    }
  }
});
C.chegada('m2_eira', { cena: 'l_eira', uma: 1 });

/* ---------- Mosteiro do Jejum ---------- */
C.pnj('l_jejum_leoncio', { n: 'Abade Leôncio Farelo', desc: 'Abade do Mosteiro do Jejum. Vende a fome dos noviços aos ricos e acredita no que vende.' });
C.pnj('l_jejum_zito', { n: 'Zito Palha', desc: 'Noviço de dezessete anos, de Sequeiro. Pegou um jejum de sessenta dias por um comerciante de sal.' });

C.cena('l_jejum', {
  t: 'A Fome Alugada',
  nos: {
    ini: {
      txt: [
        'O Mosteiro do Jejum é uma casa comprida de taipa caiada, sem horta e sem chaminé. Não há cozinha. No pátio, vinte monges de túnica de juta sentam em fileiras sobre esteiras, imóveis, com as costelas aparecendo pelas aberturas do pano. Um sino de madeira marca as horas em que eles não comem.',
        'O Abade Leôncio Farelo recebe {voces} de pé, apoiado num cajado, e explica o ofício com orgulho calmo. Os ricos de Ferrumgard e do Meio-Caminho pagam, e um monge jejua por eles: quarenta dias por um pecado de gula, cem por uma colheita confiscada. — A fome do mundo precisa pesar em algum prato. Melhor no nosso, que já está acostumado.',
        'No fim da fileira, um noviço agarra a manga de {lider} quando o abade se vira. Os olhos dele são grandes demais para o rosto. — Zito Palha. De Sequeiro. Me deram um jejum de sessenta dias, de um comerciante de sal. Estou no trigésimo. O último que pegou sessenta... — Ele aponta com o queixo para uma porta baixa, trancada por fora. Do outro lado, alguém arranha a madeira, devagar, sem pressa nenhuma.',
        '— Se eu sair, o contrato quebra, e o abade cobra de Sequeiro o que o comerciante pagou. Sequeiro não tem.'
      ],
      fx: [{ flag: 'l_c_jejum' }],
      op: [
        { t: 'Pagar ao abade o contrato de Zito (25 po)', se: { ouro: 25 }, mostrar: 'O contrato vale 25 po', fx: [{ ouro: -25 }], ir: 'comprado' },
        { t: 'Oferecer um de vocês para jejuar no lugar dele', ir: 'troca' },
        { t: 'Pegar Zito pelo braço e encarar o abade', teste: { per: 'intimidacao', cd: 14 }, ok: 'saida', falha: 'portao' },
        { t: 'Perguntar o que há atrás da porta trancada', ir: 'porta' },
        { t: 'Não é da conta de vocês: ir embora', fim: true }
      ]
    },
    porta: {
      txt: [
        'O abade abre a porta ele mesmo, com uma chave que traz no pescoço. A cela é escura e fresca. Dentro, acorrentados pelos tornozelos às paredes, há seis monges que morreram jejuando e levantaram. São pele, osso e dentes. Estendem as mãos para a luz, de palmas para cima, como mendigos numa porta.',
        '— Os santos magros — diz Leôncio, com ternura. — O jejum não acaba com a morte. Por isso cobramos adiantado. Um deles está jejuando há oito anos por um barão que nem lembra mais o que comeu.'
      ],
      op: [
        { t: 'Dar descanso aos santos magros', luta: { inim: [['carnical', 2], ['inquieto', 2]], ok: 'descanso' } },
        { t: 'Fechar a porta e voltar a falar de Zito', ir: 'ini' },
        { t: 'Sair do mosteiro com o estômago revirado', fim: true }
      ]
    },
    descanso: {
      txt: [
        'Os santos magros não se defendem direito: são fracos demais até para isso. Quando o último para de se mexer, a cela fica em silêncio pela primeira vez em oito anos.',
        'O abade está branco. — Vocês interromperam um jejum pago. Quem vai pesar por aqueles barões agora? — Atrás dele, no pátio, alguns noviços choram baixinho, sem barulho, para não gastar.'
      ],
      fx: [{ rep: 'igreja', v: 1 }, { xp: 100 }, { flag: 'l_jejum_santos' }],
      op: [
        { t: 'Dizer ao abade que os barões podem pesar sozinhos', ir: 'ini' },
        { t: 'Ir embora e deixar Zito com a escolha dele', fim: true }
      ]
    },
    comprado: {
      txt: [
        'O abade conta as moedas e faz uma reverência pequena, honesta. — O comerciante de sal vai receber os trinta dias que faltam com outro noviço. Sempre há outro.',
        'Zito come o pedaço de pão que {voces} oferecem e vomita no mesmo instante: o corpo esqueceu como se faz. Ele ri, chorando, e come de novo, devagar. Ao anoitecer, pega a estrada de Sequeiro, parando a cada cem passos para respirar.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }, { flag: 'l_jejum_zito' }],
      op: [
        { t: 'Dar a Zito uma ração para o caminho', se: { item: 'racao' }, mostrar: 'Ninguém tem ração', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Perguntar ao abade quem vai ser o outro noviço', fim: true },
        { t: 'Ir embora sem olhar para as fileiras', fim: true }
      ]
    },
    troca: {
      txt: [
        'O abade pensa, coçando o queixo. — O contrato diz "um monge", não diz qual. E a fome de quem nunca passou fome pesa mais. Três dias de um de vocês valem trinta de um noviço de Sequeiro. É a conta dos ricos, e os ricos pagam.',
        'Por três dias, {ator} veste juta e senta na esteira. A fome primeiro dói, depois fala, depois fica quieta, e a quietude é a parte pior. Na terceira noite, Zito já está longe, na estrada de casa.'
      ],
      fx: [{ cond: 'faminto', em: 'escolher' }, { dias: 3 }, { rep: 'povo', v: 1 }, { xp: 125 }, { flag: 'l_jejum_troca' }],
      op: [
        { t: 'Levantar da esteira e pedir a primeira tigela de água', fim: true },
        { t: 'Agradecer ao abade, com ironia ou sem ela', fim: true }
      ]
    },
    saida: {
      txt: [
        'O abade olha para as armas, para o rosto de {ator}, e dá um passo para o lado. — A conta vai para Sequeiro — diz, sem raiva. — O comerciante vai querer o dinheiro de volta, e Sequeiro vai pagar em gente. Vocês não salvaram ninguém. Só mudaram quem.',
        'Zito sai pelo portão sem olhar para trás. Talvez porque não aguente. Talvez porque não queira ver os outros noviços olhando para ele.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 75 }, { flag: 'l_jejum_zito_fugiu' }],
      op: [
        { t: 'Acompanhar Zito até a estrada', fim: true },
        { t: 'Dizer ao abade que, se Sequeiro pagar, vocês voltam', fim: true }
      ]
    },
    portao: {
      txt: 'Os vinte monges do pátio se levantam ao mesmo tempo, em silêncio, e fecham o portão com os próprios corpos. São esqueletos de juta. Uma criança derrubaria qualquer um deles. Nenhum deles se mexe.',
      op: [
        { t: 'Abrir caminho a empurrões entre os monges', fx: [{ trevas: 1, em: 'lider' }], ir: 'saida' },
        { t: 'Desistir e devolver Zito à esteira', fx: [{ rep: 'povo', v: -1 }], fim: true },
        { t: 'Pagar o contrato, então (25 po)', se: { ouro: 25 }, mostrar: 'O contrato vale 25 po', fx: [{ ouro: -25 }], ir: 'comprado' }
      ]
    }
  }
});
C.chegada('m2_jejum', { cena: 'l_jejum', uma: 1 });

/* ---------- Seara Negra ---------- */
C.pnj('l_seara_belarmina', { n: 'Belarmina Torrão', desc: 'Velha de chapéu de palha que organiza os famintos na colheita da Seara Negra.' });

C.cena('l_seara', {
  t: 'O Trigo que Puxa',
  nos: {
    ini: {
      txt: [
        'O trigo da Seara Negra é a coisa mais viva que {voces} viram em Terra Magra: alto até o peito, preto como piche, com espigas tão pesadas que vergam até o chão. Tem cheiro de pão e de terra revirada. Em volta do campo, a uma distância respeitosa, há uma fileira de cruzes baixas e nenhum espantalho.',
        'Ao anoitecer chegam os famintos. Duas dúzias, de três aldeias, com foices e sacos de juta. Os coletores de Ferro não tocam nesse trigo, porque foi plantado por ninguém sobre a vala do ano da grande fome. Os famintos tocam. Uma velha de chapéu de palha, Belarmina Torrão, distribui as fileiras com a voz baixa de quem economiza fôlego.',
        'Na terceira foiçada, a terra se mexe. Uma mão cinzenta sai entre as raízes e fecha no tornozelo de um ceifeiro. Depois outra. As raízes do trigo preto estão enroladas em dedos, e os dedos não soltam.',
        '— É sempre assim — diz Belarmina, sem largar a foice. — Eles não querem que a gente leve. Mas é nosso. Foi a gente que adubou. — Ela aponta o leste com o queixo. — O que sobra da vala, o moleiro dos ossos leva de carroça. E os que não aguentam a colheita vão bater no Mosteiro do Jejum.'
      ],
      fx: [{ flag: 'l_c_seara' }, { descobre: 'm2_moinho_ossos' }, { descobre: 'm2_jejum' }],
      op: [
        { t: 'Defender os ceifeiros enquanto colhem', luta: { inim: [['larva_fome', 3], ['carnical', 2]], ok: 'colhido', fuga: 'deixou' } },
        { t: 'Pôr um grão na boca de cada mão que sai, como manda o costume', teste: { per: 'religiao', cd: 14 }, ok: 'grao', falha: 'meio' },
        { t: 'Pôr fogo na seara antes que os mortos saiam todos', ir: 'fogo' },
        { t: 'Ficar fora do campo e deixar os magrenses com a conta deles', ir: 'deixou' }
      ]
    },
    colhido: {
      txt: [
        'Quando a última mão afunda de volta na terra, cortada no pulso, a seara fica quieta. Os ceifeiros enchem os sacos sem uma palavra e sem olhar para baixo. O trigo preto é pesado como pedra molhada.',
        'Belarmina põe nas mãos de {voces} três pães de casca escura, assados na pedra quente ali mesmo. — Come na estrada. Quem come desse pão sonha com a vala. Mas acorda de barriga cheia, e isso aqui vale mais que sonho bom.'
      ],
      fx: [{ item: 'racao', q: 3 }, { rep: 'povo', v: 1 }, { flag: 'l_seara_colhida' }],
      op: [
        { t: 'Comer um pedaço ali mesmo, por educação', fim: true },
        { t: 'Guardar os pães e seguir', fim: true },
        { t: 'Ajudar a carregar os sacos até a estrada', fx: [{ rep: 'povo', v: 1 }, { dias: 0.5 }], fim: true }
      ]
    },
    grao: {
      txt: [
        'Um grão torrado em cada palma cinzenta. As mãos param de puxar, fecham devagar sobre o grão, como quem guarda uma moeda, e afundam de novo na terra. Uma a uma. A seara inteira se acalma como um cão que reconheceu o dono.',
        'Belarmina tira o chapéu, coisa que magrense nenhum faz por gente de fora. — Fechou a conta deles — diz. — Faz trinta anos que ninguém lembra de fazer isso aqui. A gente só corta e corre.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 150 }, { item: 'racao', q: 2 }, { flag: 'l_seara_grao' }],
      op: [
        { t: 'Ensinar o gesto aos ceifeiros mais novos', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Aceitar o pão preto e ir embora antes do sono', fim: true }
      ]
    },
    meio: {
      txt: 'As mãos não querem o grão. Querem o tornozelo. Um ceifeiro é puxado até a cintura para dentro da terra e grita; os outros largam as foices e correm, com meio saco nas costas. Belarmina fica, de pé, segurando o rapaz pelos cabelos.',
      op: [
        { t: 'Lutar para tirar o rapaz da terra', luta: { inim: [['larva_fome', 3], ['carnical', 2]], ok: 'colhido', fuga: 'deixou' } },
        { t: 'Recuar com os que conseguiram sair', fx: [{ rep: 'povo', v: -1 }], ir: 'deixou' }
      ]
    },
    fogo: {
      txt: [
        'O trigo preto queima mal no começo, de tão úmido, e depois de repente, todo de uma vez, com um estalo de gordura. Na luz do fogo, as mãos saem da terra às dezenas, se contorcendo, e param quietas quando o calor chega nelas. O cheiro de pão vira cheiro de outra coisa.',
        'Os famintos assistem em silêncio ao próprio inverno virar fumaça. Belarmina chega perto de {lider} e pergunta, sem levantar a voz: — Fez a conta? — E vai embora antes da resposta.'
      ],
      fx: [{ rep: 'povo', v: -2 }, { trevas: 1, em: 'lider' }, { xp: 50 }, { flag: 'l_seara_queimada' }],
      op: [
        { t: 'Dizer, para quem quiser ouvir, que os mortos não levantam mais dali', fim: true },
        { t: 'Ficar até a última brasa apagar', fim: true }
      ]
    },
    deixou: {
      txt: 'De longe, a colheita parece uma dança lenta, de gente que se abaixa e se levanta e às vezes não se levanta. De manhã, menos famintos saem da seara do que entraram, e os sacos que saem estão cheios. Belarmina passa pela estrada sem olhar para {voces}.',
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Contar quantos saíram e guardar o número', fim: true }
      ]
    }
  }
});
C.chegada('m2_seara', { cena: 'l_seara', uma: 1 });

/* ---------- Rumores de Terra Magra ---------- */
C.rumor({ reg: 'terra_magra', txt: 'Na Eira do Peso, a meio dia do Meio-Caminho, a balança do Império tem um prato grande o bastante para uma pessoa. O que falta de grão, se paga em braço.', descobre: 'm2_eira' });
C.rumor({ reg: ['terra_magra', 'sahrim'], txt: 'Os ricos de Ferrumgard pagam para não passar fome: um monge do Mosteiro do Jejum passa por eles. Dizem que os que morrem jejuando continuam lá dentro, de mão estendida.', descobre: 'm2_jejum', se: { ou: [{ flag: 'l_c_eira' }, { flag: 'l_c_seara' }, { flag: 'l_c_caravancara' }] } });
C.rumor({ reg: 'terra_magra', txt: 'Perto do Celeiro do Rei existe um trigo que amadurece, preto e pesado. Cresce em cima da vala da grande fome, e os coletores não tocam nele. Os famintos colhem à noite, e nem todos voltam.', descobre: 'm2_seara' });

/* ---------- Moinho dos Ossos — missão: Pó Não Pergunta (nível 4) ---------- */
C.pnj('l_moinho_expedito', { n: 'Mestre Expedito Moega', desc: 'O moleiro dos ossos. Branco de pó da cabeça aos pés. Diz que mói por caridade, e cobra por ela.' });
C.pnj('l_moinho_dita', { n: 'Dita Sabugo', desc: 'Viúva de Restolhal. O conselho levou o marido dela ao moinho sem pedir licença.' });
C.pnj('l_moinho_quintino', { n: 'Velho Quintino Gravato', desc: 'Velho de Restolhal que chegou ao Moinho dos Ossos amarrado numa mortalha, ainda respirando.' });
C.pnj('l_moinho_herculano', { n: 'Herculano Joio', desc: 'Chefe do conselho de Restolhal. Faz a conta das quintas-feiras e não pede desculpas por ela.' });

C.missao('l_m_moinho_ossos', {
  n: 'Pó Não Pergunta', tipo: 'secundaria', reg: 'terra_magra', nv: 4, grupo: 'qualquer',
  desc: 'No Moinho dos Ossos, uma viúva quer de volta o corpo do marido antes que ele vire farinha.',
  etapas: ['Ouvir Dita Sabugo no Moinho dos Ossos.', 'Passar a noite de guarda no celeiro dos mortos do moinho.', 'Levar o velho Quintino ao conselho de Restolhal, na Feira dos Braços.', 'Voltar ao Moinho dos Ossos e acertar as contas com o moleiro.']
});

C.cena('l_moinho_ossos', {
  t: 'A Farinha de Osso',
  nos: {
    ini: {
      txt: [
        'O Moinho dos Ossos é de pedra, com uma roda de água que gira num riacho quase seco e range como dente em osso. Pelas frestas da porta sai um pó branco e fino que gruda na garganta. Na estrada, esperando a vez, há uma fila de carroças. Cada uma leva um ou dois corpos enrolados em juta.',
        'O moleiro, Mestre Expedito Moega, é branco da cabeça aos pés, como uma estátua de farinha. Explica sem que ninguém pergunte: — Morto moído não levanta. Pó não tem mão. E a farinha engrossa o pão de quem não tem trigo. Eu mói a fome de duas maneiras de uma vez. Vocês conhecem caridade maior?',
        'Uma mulher chega correndo pela estrada, coisa que magrense nenhum faz, e cai de joelhos na frente do moleiro. É Dita Sabugo, de Restolhal. — O conselho trouxe o meu Onofre enquanto eu estava no campo. Ele morreu há três dias. Eu ia pôr o grão na boca dele. Ia enterrar direito.',
        '— Quem traz é o conselho, não a viúva — diz Expedito, com paciência. — O conselho já levou a farinha adiantada. Onofre está na fila. A moenda dele é amanhã cedo.'
      ],
      fx: [{ flag: 'l_c_moinho_ossos' }],
      op: [
        { t: 'Prometer a Dita que o marido volta para ela', fx: [{ missao: 'l_m_moinho_ossos', etapa: 0 }], ir: 'aceito' },
        { t: 'Perguntar ao moleiro para onde vai a farinha', ir: 'moleiro' },
        { t: 'Dizer a Dita que a conta do conselho é a conta do conselho', fim: true }
      ]
    },
    moleiro: {
      txt: [
        'Expedito limpa as mãos no avental, o que só espalha mais pó. — Metade vai para as aldeias, a meio preço do grão. Um quarto vai para o Celeiro do Rei, que mistura no pão dos presos. E o resto sobe de caravana para Qasr-Velado, que paga em prata e não pergunta de quê.',
        'Ele sorri, sem dente nenhum de baixo. — Pó não pergunta, senhores. É por isso que é tão bom de vender.'
      ],
      op: [
        { t: 'Voltar a Dita e prometer ajuda', fx: [{ missao: 'l_m_moinho_ossos', etapa: 0 }], ir: 'aceito' },
        { t: 'Ir embora com o cheiro do pó na roupa', fim: true }
      ]
    },
    aceito: {
      txt: [
        'Expedito dá de ombros. — Quer tirar um morto da fila? Então ganhe ele. O celeiro dos que esperam precisa de guarda à noite: os de lá dentro acordam, e eu estou velho demais para martelo. Passem a noite de guarda, e de manhã eu penso no Onofre.',
        'Dita aperta a mão de {lider} entre as duas dela, rachadas e secas como palha. Não agradece. Agradecer gasta. Mas não larga a mão por um bom tempo.'
      ],
      fx: [{ missao: 'l_m_moinho_ossos', etapa: 1 }],
      op: [
        { t: 'Entrar no celeiro dos mortos agora mesmo', cena: 'l_moinho_ossos_noite' },
        { t: 'Voltar antes do anoitecer, com as armas prontas', fim: true }
      ]
    }
  }
});
C.chegada('m2_moinho_ossos', { cena: 'l_moinho_ossos', uma: 1 });

C.cena('l_moinho_ossos_retomar', {
  t: 'A Viúva na Porta',
  nos: {
    ini: {
      txt: [
        'Dita Sabugo continua sentada na soleira do celeiro dos mortos, de costas para a parede, com um grão de trigo fechado na mão. Não come, não dorme, não sai. A fila de carroças anda, e Onofre ainda não chegou à pedra.',
        '— O moleiro disse que, se alguém guardar o celeiro uma noite, ele pensa — ela diz. — Eu não sei bater em morto. Vocês sabem.'
      ],
      op: [
        { t: 'Prometer a Dita que o marido volta para ela', fx: [{ missao: 'l_m_moinho_ossos', etapa: 0 }, { missao: 'l_m_moinho_ossos', etapa: 1 }], fim: true },
        { t: 'Deixar Dita com a espera dela', fim: true }
      ]
    }
  }
});
C.acao('m2_moinho_ossos', { t: 'Falar com a viúva sentada na porta do celeiro', cena: 'l_moinho_ossos_retomar', se: [{ flag: 'l_c_moinho_ossos' }, { missao: 'l_m_moinho_ossos', estado: 'nova' }], missao: 'l_m_moinho_ossos', ico: 'fala' });

C.cena('l_moinho_ossos_noite', {
  t: 'O Celeiro dos que Esperam',
  nos: {
    ini: {
      txt: [
        'O celeiro dos mortos é comprido e frio, com o chão de terra batida e quarenta corpos enrolados em juta, deitados em fileiras como sacos de grão. Cada um tem uma tira de pano no pé, com o nome da aldeia escrito a carvão. A lanterna faz as sombras dos corpos subirem pelas paredes.',
        'Perto da meia-noite, a juta da segunda fileira se mexe. Depois a da quarta. Dedos rasgam o pano por dentro, devagar, como quem tem muito tempo. Os mortos de fome sentam, de boca aberta e mãos estendidas, e olham para a lanterna.'
      ],
      op: [
        { t: 'Segurar a porta e lutar', luta: { inim: [['inquieto', 4], ['carnical', 1]], ok: 'depois', fuga: 'fora' } },
        { t: 'Esfarelar uma ração no chão, como fazem os magrenses', se: { item: 'racao' }, mostrar: 'Precisa de uma ração para esfarelar', fx: [{ tira: 'racao' }], ir: 'grao' },
        { t: 'Sair do celeiro e trancar a porta por fora', ir: 'fora' }
      ]
    },
    grao: {
      txt: 'O grão cai no chão de terra. Os mortos se abaixam, um por um, e enfiam as mãos no grão, devagar, como quem lava o rosto. Mexem, remexem, e alguns deitam de novo de lado, com os punhos fechados. Os outros continuam procurando até o amanhecer, quietos, sem levantar os olhos.',
      fx: [{ xp: 150 }],
      op: [
        { t: 'Andar entre as fileiras com a lanterna, contando', ir: 'depois' },
        { t: 'Ficar perto da porta até a luz chegar', ir: 'depois' }
      ]
    },
    fora: {
      txt: 'Do lado de fora, a porta treme a noite inteira. De manhã, Expedito abre, conta os corpos, conta de novo e cospe no chão. — Guarda que fica do lado de fora não é guarda. — Onofre continua na fila.',
      op: [
        { t: 'Voltar outra noite', fim: true },
        { t: 'Pedir desculpas a Dita', fim: true }
      ]
    },
    depois: {
      txt: [
        'Na última fileira, um dos corpos não se mexeu a noite toda, mas a juta dele sobe e desce. Respira. Debaixo do pano, amarrado com três voltas de barbante, há um velho de olhos abertos, com os lábios rachados de sede.',
        '— Quintino Gravato. De Restolhal — ele sussurra. — O conselho me pôs no saco na sexta. Disseram que eu ia chegar morto. Eu demorei. — Ele ri, e o riso vira tosse. — Não contem para o moleiro. Ele sabe. Ele mói o que chegar. Pó não pergunta.',
        'Na terceira fileira, com a tira de Restolhal no pé, está Onofre Sabugo, quieto, de boca costurada com linha. Não levantou. Alguém, no caminho, teve pena dele.',
        'O conselho de Restolhal, diz Quintino, está nesta semana na Feira dos Braços, vendendo os moços fortes para o inverno passar.'
      ],
      fx: [{ missao: 'l_m_moinho_ossos', etapa: 2 }, { flag: 'l_moinho_quintino' }, { descobre: 'm2_feira_bracos' }],
      op: [
        { t: 'Esconder Quintino numa carroça e levá-lo à Feira dos Braços', fim: true },
        { t: 'Confrontar o moleiro com o velho vivo', ir: 'expedito' }
      ]
    },
    expedito: {
      txt: 'Expedito olha para o velho como quem olha para um saco furado. — O conselho pagou por um morto. Se chegou vivo, chega morto amanhã. Não sou eu que faço a conta, senhores. Eu só giro a pedra.',
      op: [
        { t: 'Avisar ao moleiro que, se tocar no velho, a pedra dele para de girar', fx: [{ flag: 'l_moinho_ameaca' }], fim: true },
        { t: 'Levar Quintino embora sem mais conversa', fim: true }
      ]
    }
  }
});
C.acao('m2_moinho_ossos', { t: 'Passar a noite de guarda no celeiro dos mortos', cena: 'l_moinho_ossos_noite', se: { missao: 'l_m_moinho_ossos', etapa: 1 }, missao: 'l_m_moinho_ossos', ico: 'luta' });

C.cena('l_moinho_ossos_conselho', {
  t: 'A Conta de Restolhal',
  nos: {
    ini: {
      txt: [
        'O conselho de Restolhal está sentado num banco no fim da fila da Feira dos Braços: três homens de chapéu de palha e um papel dobrado. Na frente deles, oito moços e moças de placa no pescoço esperam comprador. Herculano Joio, o chefe, vê Quintino descer da carroça e não muda de cara. Só tira o papel do bolso e olha.',
        '— Trinta e uma bocas — diz Herculano, sem que ninguém pergunte. — Grão para vinte e seis até o degelo. Eu fiz a conta na quinta, com a vela acesa. Quintino disse sim na quinta. Disse não na sexta, quando o saco fechou. A conta não muda porque a gente muda de ideia.',
        'Quintino não olha para ninguém. — Eu disse sim — admite. — Eu estava com fome. Com fome a gente diz sim para tudo.',
        '— Se ele voltar — continua Herculano —, alguém vai no lugar dele. A próxima da lista tem onze anos. Querem escolher vocês?'
      ]
    ,
      op: [
        { t: 'Pagar o inverno de Quintino em grão (30 po)', se: { ouro: 30 }, mostrar: 'Um inverno de grão custa 30 po', fx: [{ ouro: -30 }], ir: 'pago' },
        { t: 'Exigir que Restolhal receba o velho e refaça a conta', teste: { per: 'persuasao', cd: 14 }, ok: 'volta', falha: 'recusa' },
        { t: 'Levar Quintino ao Mosteiro do Jejum, que aceita velhos', ir: 'jejum' },
        { t: 'Entregar Quintino ao conselho e deixar a conta fechar', ir: 'entregue' }
      ]
    },
    pago: {
      txt: [
        'Herculano conta as moedas devagar, faz a conta de cabeça, tira um lápis de carvão do chapéu e risca um nome do papel. Depois queima o papel inteiro na brasa do fogareiro da feira. Na Terra Magra, queimar a lista é o único perdão que existe.',
        'Quintino sobe na carroça de Restolhal sem dizer nada. Quando ela começa a andar, ele levanta a mão aberta, uma vez, na direção de {voces}.'
      ],
      fx: [{ missao: 'l_m_moinho_ossos', etapa: 3 }, { flag: 'l_moinho_q_pago' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Responder ao aceno', fim: true },
        { t: 'Voltar ao moinho para acertar com Expedito', fim: true }
      ]
    },
    volta: {
      txt: [
        'Herculano escuta tudo com o chapéu na mão, e no fim diz a coisa mais difícil que um magrense diz: — Eu errei a conta. — Não errou. Mas a vergonha na frente da feira inteira pesa mais que cinco bocas, e ele sabe disso.',
        'Quintino volta para Restolhal. Ninguém de onze anos entra no saco este inverno. Alguém vai comer menos. Todos vão.'
      ],
      fx: [{ missao: 'l_m_moinho_ossos', etapa: 3 }, { flag: 'l_moinho_q_volta' }, { rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Deixar um pouco de comida com o conselho', se: { item: 'racao' }, mostrar: 'Ninguém tem ração', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Voltar ao moinho para acertar com Expedito', fim: true },
        { t: 'Apertar a mão de Herculano diante da feira', fim: true }
      ]
    },
    recusa: {
      txt: '— Bonito — diz Herculano. — Agora vão a Restolhal e digam isso para a menina de onze anos. — Os outros dois conselheiros cruzam os braços. A feira inteira está olhando, e a feira inteira concorda com eles.',
      op: [
        { t: 'Levar Quintino ao Mosteiro do Jejum', ir: 'jejum' },
        { t: 'Pagar o inverno dele, então (30 po)', se: { ouro: 30 }, mostrar: 'Um inverno de grão custa 30 po', fx: [{ ouro: -30 }], ir: 'pago' },
        { t: 'Deixar Quintino com o conselho', ir: 'entregue' }
      ]
    },
    jejum: {
      txt: [
        'O Mosteiro do Jejum aceita qualquer um que chegue andando: velho jejua barato, e os ricos não perguntam a idade de quem passa fome por eles. Quintino veste a juta na mesma tarde.',
        '— Pelo menos lá a fome tem horário — ele diz, e quase sorri. Restolhal fica com a conta fechada e a consciência também, que é o que Herculano queria.'
      ],
      fx: [{ missao: 'l_m_moinho_ossos', etapa: 3 }, { flag: 'l_moinho_q_jejum' }, { descobre: 'm2_jejum' }],
      op: [
        { t: 'Prometer a Quintino que alguém vai visitá-lo', fim: true },
        { t: 'Voltar ao moinho para acertar com Expedito', fim: true }
      ]
    },
    entregue: {
      txt: 'Herculano acena, uma vez, e dois moços de Restolhal põem Quintino de volta na carroça. O velho não resiste. Não tem força para isso, e nem vontade. A carroça vira para o lado do moinho, e não para o lado de Restolhal.',
      fx: [{ missao: 'l_m_moinho_ossos', etapa: 3 }, { flag: 'l_moinho_q_entregue' }, { trevas: 1, em: 'lider' }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Olhar a carroça até ela sumir', fim: true },
        { t: 'Virar as costas antes', fim: true }
      ]
    }
  }
});
C.acao('m2_feira_bracos', { t: 'Procurar o conselho de Restolhal com o velho Quintino', cena: 'l_moinho_ossos_conselho', se: { missao: 'l_m_moinho_ossos', etapa: 2 }, missao: 'l_m_moinho_ossos', ico: 'fala' });

C.cena('l_moinho_ossos_conta', {
  t: 'A Última Moenda de Onofre',
  nos: {
    ini: {
      txt: [
        'Expedito está na pedra, girando a manivela da comporta. Dita espera ao lado da porta do celeiro, de pé, com o grão na mão fechada. Onofre continua na terceira fileira, com a tira de Restolhal no pé.',
        '— O conselho pagou, a farinha já foi entregue — diz o moleiro, sem parar de girar. — Se eu solto um morto, fico devendo um saco. Alguém paga a diferença, ou a pedra paga.'
      ],
      extra: [{ se: { flag: 'l_moinho_q_entregue' }, txt: 'No canto do moinho, embrulhado em juta nova, há um volume do tamanho de um velho. Ninguém fala nele.' }],
      op: [
        { t: 'Pagar a Expedito a farinha que Onofre valia (15 po)', se: { ouro: 15 }, mostrar: 'O moleiro quer 15 po', fx: [{ ouro: -15 }], ir: 'enterro' },
        { t: 'Lembrar ao moleiro do velho que chegou vivo ao celeiro dele', teste: { per: 'intimidacao', cd: 15 }, ok: 'enterro', falha: 'teimoso' },
        { t: 'Quebrar a pedra de moer', ir: 'quebrada' }
      ]
    },
    teimoso: {
      txt: 'Expedito assobia, e dois filhos dele saem do depósito, largos de ombro, de porrete e pá na mão. — Aqui dentro a lei é a da pedra — ele diz. — Pó não pergunta, e eu também não.',
      op: [
        { t: 'Lutar contra o moleiro e os filhos', luta: { inim: [['capitao_bandido', 1], ['bandido', 3]], ok: 'briga' } },
        { t: 'Pagar a diferença, então (15 po)', se: { ouro: 15 }, mostrar: 'O moleiro quer 15 po', fx: [{ ouro: -15 }], ir: 'enterro' },
        { t: 'Quebrar a pedra de moer', ir: 'quebrada' }
      ]
    },
    briga: {
      txt: 'Os filhos estão no chão, gemendo no pó branco. Expedito sangra pelo nariz e continua segurando a manivela, como se a pedra fosse cair sem ele. — Levem — diz, com a boca vermelha. — Levem o morto. A conta vai para Restolhal, e Restolhal paga em gente.',
      op: [
        { t: 'Levar o corpo de Onofre para Dita', ir: 'enterro' },
        { t: 'Acabar com o moleiro ali mesmo', fx: [{ trevas: 1, em: 'escolher' }, { flag: 'l_moinho_morto' }], ir: 'enterro' }
      ]
    },
    enterro: {
      txt: [
        'Dita enterra Onofre na beira do campo de trigo cinzento, de costas para a estrada, com a cova rasa que dá para cavar com as mãos e uma pá emprestada. Põe o grão na boca dele, devagar, e fecha o queixo com a palma. Uma tigela de caldo fica no chão, perto da cova, como se deixa para um cão que não se quer perto demais.',
        'Depois ela tira do pescoço um pano amarrado, com grão torrado dentro, e põe nas mãos de {lider}. — Só come quando chegar — diz. É o presente de despedida da Terra Magra, e é tudo o que ela tem.'
      ],
      extra: [{ se: { flag: 'l_moinho_q_entregue' }, txt: 'Ela não pergunta pelo velho Quintino. Já sabe. Em Terra Magra, todo mundo sabe.' }],
      fx: [{ missao: 'l_m_moinho_ossos', fim: 'concluida' }, { xp: 450 }, { item: 'racao', q: 2 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Ficar até a tigela esfriar', fim: true },
        { t: 'Dizer a Dita que a terra segure Onofre', fim: true },
        { t: 'Ir embora antes que a próxima carroça chegue', fim: true }
      ]
    },
    quebrada: {
      txt: [
        'A pedra de moer é velha e racha com três golpes de martelo, de cima a baixo, com um estalo que se ouve na estrada. A roda de água continua girando no vazio. Expedito cai sentado no pó, de mãos abertas.',
        '— Agora vocês fazem a conta — ele diz, olhando para a fila de carroças. — Quarenta mortos esperando. Vão voltar para as aldeias deles de carroça, e as aldeias vão enterrar do jeito que der. E na primeira lua nova vão bater nas portas. Pó não tem mão. Morto inteiro tem duas.',
        'Dita pega o corpo de Onofre e vai embora sem esperar ninguém.'
      ],
      fx: [{ missao: 'l_m_moinho_ossos', fim: 'concluida' }, { flag: 'l_moinho_quebrado' }, { rep: 'povo', v: -1 }, { xp: 350 }],
      op: [
        { t: 'Ajudar a queimar os mortos da fila antes de ir', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir atrás de Dita pela estrada', fim: true }
      ]
    }
  }
});
C.acao('m2_moinho_ossos', { t: 'Acertar as contas com o moleiro Expedito', cena: 'l_moinho_ossos_conta', se: { missao: 'l_m_moinho_ossos', etapa: 3 }, missao: 'l_m_moinho_ossos', ico: 'mao' });

/* ---------- Feira dos Braços ---------- */
C.pnj('l_feira_rosaria', { n: 'Rosária Ceifeira', desc: 'Lavradora com placa no pescoço na Feira dos Braços. O irmão dela assinou com o feitor das minas.' });
C.pnj('l_feira_wendel', { n: 'Feitor Wendel Kreutz', desc: 'Compra braços para as Minas de Durn com contratos que valem pela vida inteira e pelo que vem depois.' });

C.cena('l_feira_bracos', {
  t: 'Um Inverno por um Saco',
  nos: {
    ini: {
      txt: [
        'A Feira dos Braços é uma estrada de terra com gente sentada dos dois lados. Cada um tem uma placa de tábua pendurada no pescoço, escrita a carvão por quem sabe escrever: "Ceifo e debulho. Um inverno por um saco." "Cozinho para vinte. Por comida." "Sei calar." Os compradores andam pelo meio devagar, apalpando braços, olhando dentes.',
        'O comprador mais cheio de gente em volta é um homem de Durnhal de casaco bom, o Feitor Wendel Kreutz, com uma carroça de correntes atrás e um escrivão do lado. Compra para as Minas de Durn. Paga em sacos de grão, empilhados à vista de todos, e os famintos olham para os sacos como se olha para um fogo.',
        'Uma moça de placa no pescoço segura a manga de {lider}. "Ceifo, debulho, calo. Um inverno por um saco." É Rosária Ceifeira. — Meu irmão Tonho assinou com o feitor agora há pouco. Ele não lê. Está escrito "pela vida inteira e pelo que vier depois". Nas minas de Durn, quem morre continua cavando. Ele vendeu o depois também.'
      ],
      fx: [{ flag: 'l_c_feira_bracos' }],
      op: [
        { t: 'Comprar o contrato de Tonho do feitor (25 po)', se: { ouro: 25 }, mostrar: 'O feitor quer 25 po', fx: [{ ouro: -25 }], ir: 'comprado' },
        { t: 'Pedir para ler o contrato com cuidado', teste: { per: 'investigacao', cd: 14 }, ok: 'clausula', falha: 'feitor_ri' },
        { t: 'Deixar a feira seguir o seu comércio', ir: 'deixou' }
      ]
    },
    comprado: {
      txt: [
        'O feitor conta as moedas com o escrivão, rasga o contrato em quatro e devolve os pedaços a {lider}, como quem dá troco. — Tem mais trinta aqui na fila iguaizinhos — diz, já olhando para outro.',
        'Tonho é um rapaz grande, de olhos de quem não entendeu nada. Rosária tira a placa do próprio pescoço e pendura no dele, do avesso, em branco. Na Terra Magra isso quer dizer: este não está à venda.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }, { flag: 'l_feira_tonho' }],
      op: [
        { t: 'Queimar os pedaços do contrato no fogareiro', fim: true },
        { t: 'Perguntar a Rosária se ela ainda está à venda', fim: true }
      ]
    },
    clausula: {
      txt: [
        'O contrato está bem escrito, com o selo do feitor e o número do Juramento dele. Mas a lei de Ferro é clara: contrato de servidão perpétua precisa de testemunha juramentada, e o escrivão do feitor não tem marca no peito. Ele é de fora. O contrato não vale nada.',
        'O feitor fica vermelho, depois branco, e faz a conta: chamar a Paliçada por causa de um lavrador é perder um mês. Ele rasga o papel e cospe no chão. Na fila inteira, trinta pessoas olham para o próprio contrato, que também não tem testemunha.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { xp: 150 }, { flag: 'l_feira_tonho' }, { flag: 'l_feira_clausula' }],
      op: [
        { t: 'Ler em voz alta, para a fila inteira, por que o contrato não vale', fx: [{ rep: 'povo', v: 1 }, { flag: 'l_feira_avisou' }], fim: true },
        { t: 'Deixar o feitor ir embora com o resto da fila', fim: true }
      ]
    },
    feitor_ri: {
      txt: 'O feitor deixa {ator} ler, e ri quando {ator.ele} gagueja no latim de cartório de Ferrumgard. — Assinou, está assinado. — Dois capatazes de corrente na mão se aproximam, e atrás deles um juramentado de folga, de cota aberta no peito.',
      op: [
        { t: 'Tirar Tonho da carroça à força', luta: { inim: [['juramentado', 1], ['bandido', 2]], ok: 'briga', fuga: 'deixou' } },
        { t: 'Pagar o contrato, então (25 po)', se: { ouro: 25 }, mostrar: 'O feitor quer 25 po', fx: [{ ouro: -25 }], ir: 'comprado' },
        { t: 'Ir embora antes que a corrente vire para o lado de vocês', ir: 'deixou' }
      ]
    },
    briga: {
      txt: 'A corrente da carroça abre com uma pancada de martelo, e Tonho sai, sem entender. A feira inteira assistiu. Ninguém ajudou. Ninguém atrapalhou. O feitor recolhe os capatazes e a carroça, e diz, de longe, que a Paliçada vai saber do nome de cada um.',
      fx: [{ rep: 'povo', v: 1 }, { rep: 'ferro', v: -2 }, { flag: 'l_feira_tonho' }, { flag: 'l_feira_briga' }],
      op: [
        { t: 'Mandar Tonho e Rosária para longe da estrada', fim: true },
        { t: 'Gritar o próprio nome para o feitor não errar', fim: true }
      ]
    },
    deixou: {
      txt: 'A carroça das correntes sai ao meio-dia, com Tonho sentado entre outros onze, de tornozelo preso numa corrente só. Rosária continua sentada na beira da estrada, com a placa no pescoço. Alguém para, apalpa o braço dela, olha os dentes e segue andando.',
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Deixar uma moeda no colo de Rosária', fx: [{ ouro: -1 }], fim: true }
      ]
    }
  }
});
C.chegada('m2_feira_bracos', { cena: 'l_feira_bracos', uma: 1 });

/* ---------- Cárcere do Grão — missão: O Trigo dos Malhada (nível 5) ---------- */
C.pnj('l_carcere_gerolt', { n: 'Alcaide Gerolt Sturm', desc: 'Alcaide do Cárcere do Grão. Educado, cansado, obediente. As mãos tremem quando chega carta do Celeiro.' });
C.pnj('l_carcere_petronilia', { n: 'Petronília Malhada', desc: 'Lavradora de Vale-Fundo presa no Cárcere do Grão por esconder trigo dos coletores.' });
C.pnj('l_carcere_januario', { n: 'Januário Malhada', desc: 'Pai de Petronília, preso na cela ao lado. Velho demais para a pena, e sabe disso.' });

C.missao('l_m_carcere', {
  n: 'O Trigo dos Malhada', tipo: 'secundaria', reg: 'terra_magra', nv: 5, grupo: 'qualquer',
  desc: 'No Cárcere do Grão, uma família presa sabe onde está o trigo do inverno de uma aldeia inteira. O alcaide também quer saber.',
  etapas: ['Ouvir o alcaide e os Malhada no Cárcere do Grão.', 'Achar o trigo escondido dos Malhada na Seara Negra.', 'Voltar ao Cárcere do Grão e cumprir a palavra dada.']
});

C.cena('l_carcere', {
  t: 'O Saco do Lado de Fora',
  nos: {
    ini: {
      txt: [
        'O Cárcere do Grão é uma fortaleza baixa de pedra cinzenta, comprida como um celeiro, com as celas viradas para a estrada para que todos vejam. Do lado de fora de cada grade pende um saco de trigo, pendurado num gancho, a um braço e meio das mãos dos presos. É a pena: olhar o trigo até confessar onde está o resto.',
        'O Alcaide Gerolt Sturm recebe {voces} com cortesia de Durnhal e uma caneca de água. Na mesa dele há uma pilha de cartas com o selo do Celeiro do Rei. — Os Malhada, de Vale-Fundo. Esconderam seis sacas na coleta. A mulher não fala, e o pai dela não aguenta outro mês. Achem o grão e eu solto os dois. A pena acaba quando o grão aparece. É a lei.',
        'Pela grade, quando o alcaide se afasta, Petronília Malhada fala baixo, sem tirar os olhos do saco pendurado. — Aquele trigo é o inverno de Vale-Fundo inteiro. Se ele achar, as crianças de lá morrem até o degelo. Se ele não achar, morremos eu e o pai aqui. Eu fiz a conta. Prefiro a minha.',
        'Na cela ao lado, Januário Malhada, de barba branca e pulsos finos, ri sem som. — Eu estou velho, filha. Mostra para eles.'
      ],
      fx: [{ flag: 'l_c_carcere' }, { descobre: 'm2_feira_bracos' }],
      op: [
        { t: 'Aceitar o trato do alcaide: achar o grão para o Rei', fx: [{ missao: 'l_m_carcere', etapa: 0 }, { flag: 'l_carcere_trato_rei' }], ir: 'trato' },
        { t: 'Prometer a Petronília que o grão fica com Vale-Fundo', fx: [{ missao: 'l_m_carcere', etapa: 0 }, { flag: 'l_carcere_trato_povo' }], ir: 'trato' },
        { t: 'Olhar bem o alcaide enquanto ele fala da lei', teste: { per: 'intuicao', cd: 14 }, ok: 'mentira', falha: 'nada' },
        { t: 'Não se meter entre o Rei e o grão', fim: true }
      ]
    },
    mentira: {
      txt: 'As mãos do alcaide tremem quando ele toca as cartas da mesa. A de cima está aberta, e dá para ler de cabeça para baixo: "O velho fica como exemplo, achado ou não o grão. Ordem do Comando do Celeiro." Gerolt percebe o olhar e vira a carta, sem pressa, com a vergonha de um homem honesto que obedece.',
      fx: [{ flag: 'l_carcere_carta' }],
      op: [
        { t: 'Prometer a Petronília que o grão fica com Vale-Fundo', fx: [{ missao: 'l_m_carcere', etapa: 0 }, { flag: 'l_carcere_trato_povo' }], ir: 'trato' },
        { t: 'Aceitar o trato do alcaide assim mesmo', fx: [{ missao: 'l_m_carcere', etapa: 0 }, { flag: 'l_carcere_trato_rei' }], ir: 'trato' },
        { t: 'Ir embora do Cárcere', fim: true }
      ]
    },
    nada: {
      txt: 'O alcaide parece só o que parece: um homem cansado, longe de casa, cuidando de uma fortaleza que cheira a trigo e a mijo. Ele espera a resposta enchendo de novo a caneca de água.',
      op: [
        { t: 'Aceitar o trato do alcaide', fx: [{ missao: 'l_m_carcere', etapa: 0 }, { flag: 'l_carcere_trato_rei' }], ir: 'trato' },
        { t: 'Prometer a Petronília que o grão fica com Vale-Fundo', fx: [{ missao: 'l_m_carcere', etapa: 0 }, { flag: 'l_carcere_trato_povo' }], ir: 'trato' },
        { t: 'Ir embora do Cárcere', fim: true }
      ]
    },
    trato: {
      txt: [
        'Petronília não diz nada. Quem diz é Januário, encostado na grade, quando o alcaide sai para o pátio. A voz dele é só um sopro. — Onde coletor nenhum pisa. Na Seara Negra, no meio dos mortos da grande fome. Seis sacas em pano encerado, a dois palmos. Os mortos guardam melhor que cachorro.',
        '— Pai! — sussurra Petronília. E depois, para {voces}, com uma raiva que gasta toda a força que ela não tem: — Lembrem do que prometeram.'
      ],
      fx: [{ missao: 'l_m_carcere', etapa: 1 }, { descobre: 'm2_seara' }],
      op: [
        { t: 'Partir para a Seara Negra', fim: true },
        { t: 'Prometer a Januário que ele sai dali', fim: true }
      ]
    }
  }
});
C.chegada('m2_carcere', { cena: 'l_carcere', uma: 1 });

C.cena('l_carcere_retomar', {
  t: 'As Grades dos Malhada',
  nos: {
    ini: {
      txt: 'Petronília e Januário continuam nas celas viradas para a estrada, olhando os sacos pendurados. O alcaide continua à mesa, com as cartas do Celeiro. Nada mudou, a não ser que o velho está mais magro.',
      op: [
        { t: 'Aceitar o trato do alcaide: achar o grão para o Rei', fx: [{ missao: 'l_m_carcere', etapa: 0 }, { flag: 'l_carcere_trato_rei' }], cena: 'l_carcere.trato' },
        { t: 'Prometer a Petronília que o grão fica com Vale-Fundo', fx: [{ missao: 'l_m_carcere', etapa: 0 }, { flag: 'l_carcere_trato_povo' }], cena: 'l_carcere.trato' },
        { t: 'Passar pelas grades sem parar', fim: true }
      ]
    }
  }
});
C.acao('m2_carcere', { t: 'Voltar às grades dos Malhada', cena: 'l_carcere_retomar', se: [{ flag: 'l_c_carcere' }, { missao: 'l_m_carcere', estado: 'nova' }], missao: 'l_m_carcere', ico: 'fala' });

C.cena('l_carcere_seara', {
  t: 'Seis Sacas no Meio dos Mortos',
  nos: {
    ini: {
      txt: [
        'Na Seara Negra, ao meio-dia, o trigo preto não se mexe nem com vento. {Voces} procura{m} no meio das fileiras, com uma vara, a dois palmos da terra, como disse o velho. No sétimo buraco, a vara bate em pano encerado.',
        'Para tirar as sacas é preciso cavar com as mãos. E debaixo das sacas, segurando o pano pelos cantos como quem segura um cobertor, há dedos. Muitos dedos. Os mortos da grande fome estão abraçados ao trigo dos Malhada.'
      ],
      extra: [{ se: { flag: 'l_seara_queimada' }, txt: 'O campo é um descampado de cinza e talos queimados. Mas a vala continua lá embaixo, e o que estava nela também.' }],
      op: [
        { t: 'Arrancar as sacas e enfrentar o que vier junto', luta: { inim: [['carnical', 3], ['larva_fome', 2]], ok: 'achado', fuga: 'recuo' } },
        { t: 'Cavar pela borda, onde as raízes são fracas', teste: { per: 'natureza', cd: 15 }, ok: 'achado', falha: 'agarrado' },
        { t: 'Desistir por hoje', ir: 'recuo' }
      ]
    },
    agarrado: {
      txt: 'Uma mão fecha no pulso de {ator} e puxa para baixo com a força de cem anos de fome. A pele rasga, e a terra em volta começa a se mexer em toda a fileira.',
      fx: [{ dano: '2d6', t: 'cont', em: 'ator' }],
      op: [
        { t: 'Lutar', luta: { inim: [['carnical', 3], ['larva_fome', 2]], ok: 'achado', fuga: 'recuo' } },
        { t: 'Soltar-se e recuar', ir: 'recuo' }
      ]
    },
    recuo: {
      txt: 'A terra da seara volta a ficar quieta, como se nada tivesse acontecido. As sacas continuam lá embaixo. Os mortos também.',
      op: [
        { t: 'Voltar mais tarde, com mais força', fim: true },
        { t: 'Sentar na beira do campo e tomar fôlego', fim: true }
      ]
    },
    achado: {
      txt: [
        'Seis sacas de trigo bom, quase dourado, de antes da coleta, guardadas em pano encerado. Cheiram a verão. Ninguém em Terra Magra vê trigo assim há anos, e ali, na beira do campo, meia dúzia de famintos parados olham para as sacas sem se mexer, fazendo uma conta que todos conhecem.',
        'O trato era um só. Agora são dois, e cada um tem um nome.'
      ],
      op: [
        { t: 'Levar as sacas para o alcaide, como combinado com ele', fx: [{ missao: 'l_m_carcere', etapa: 2 }, { flag: 'l_carcere_grao_rei' }], fim: true },
        { t: 'Levar as sacas para Vale-Fundo, como Petronília pediu', fx: [{ missao: 'l_m_carcere', etapa: 2 }, { flag: 'l_carcere_grao_povo' }, { rep: 'povo', v: 1 }, { dias: 1 }], fim: true },
        { t: 'Repartir ali mesmo com os famintos da seara', fx: [{ missao: 'l_m_carcere', etapa: 2 }, { flag: 'l_carcere_grao_povo' }, { flag: 'l_carcere_repartido' }, { rep: 'povo', v: 2 }], fim: true }
      ]
    }
  }
});
C.acao('m2_seara', { t: 'Procurar o trigo dos Malhada no meio da seara', cena: 'l_carcere_seara', se: { missao: 'l_m_carcere', etapa: 1 }, missao: 'l_m_carcere', ico: 'olho' });

C.cena('l_carcere_entrega', {
  t: 'O Exemplo',
  nos: {
    ini: {
      txt: [
        'O alcaide conta as sacas com o dedo, uma por uma, e manda abrir a cela de Petronília. Ela sai sem olhar para {voces}. Depois Gerolt se senta, pega a carta de cima da pilha e lê de novo, devagar, como se as letras pudessem ter mudado.',
        '— O velho fica — ele diz. — Ordem do Celeiro: um exemplo, achado ou não o grão. A forca é amanhã de manhã. Eu sinto muito. Não é desculpa. É só verdade.'
      ],
      op: [
        { t: 'Exigir que o alcaide cumpra a palavra inteira', teste: { per: 'persuasao', cd: 15 }, ok: 'cumpre', falha: 'forca' },
        { t: 'Tirar o velho da cela à força', luta: { inim: [['juramentado', 2], ['l_coletor_grao', 2]], ok: 'livres', fuga: 'fuga' } },
        { t: 'Aceitar: um dos dois sai', ir: 'forca' }
      ]
    },
    cumpre: {
      txt: [
        'Gerolt ouve tudo, olhando a caneca de água. Depois pega a pena e escreve, com letra bonita de escola de Durnhal: "O preso Januário Malhada morreu na cela, de velhice, antes da execução." Assina. A marca do Juramento no peito dele deve estar queimando, porque ele fecha os olhos.',
        'Januário sai andando, apoiado na filha. O alcaide paga a {voces} a recompensa que o Celeiro mandou para quem achasse o grão, e pede que vão embora antes que ele mude de ideia.'
      ],
      fx: [{ missao: 'l_m_carcere', fim: 'concluida' }, { xp: 650 }, { ouro: 120 }, { rep: 'povo', v: 1 }, { flag: 'l_carcere_fim_cumpre' }],
      op: [
        { t: 'Agradecer ao alcaide', fim: true },
        { t: 'Dizer a ele que a marca dele ainda vale alguma coisa', fim: true }
      ]
    },
    forca: {
      txt: [
        'Na manhã seguinte, Januário Malhada sobe na forca do pátio com a barba penteada. Não fala nada. Na Terra Magra a gente não gasta as últimas palavras. Petronília assiste da estrada, com as mãos fechadas, ao lado do saco que já não está pendurado em lugar nenhum.',
        'O alcaide paga a recompensa inteira, como manda a carta. Vale-Fundo vai passar o inverno sem as seis sacas.'
      ],
      fx: [{ missao: 'l_m_carcere', fim: 'concluida' }, { xp: 450 }, { ouro: 150 }, { rep: 'povo', v: -2 }, { rep: 'ferro', v: 1 }, { trevas: 1, em: 'lider' }, { flag: 'l_carcere_fim_forca' }],
      op: [
        { t: 'Ficar até o fim, por respeito', fim: true },
        { t: 'Ir embora antes do sol subir', fim: true }
      ]
    },
    livres: {
      txt: 'O pátio do Cárcere está cheio de trigo derramado e de coletores gemendo. Januário sai da cela nos braços de {ator}, leve como um feixe de palha. O grão fica com o Rei, a família fica com a vida, e o nome de {voces} fica no próximo relatório para o Celeiro.',
      fx: [{ missao: 'l_m_carcere', fim: 'concluida' }, { xp: 550 }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -2 }, { flag: 'l_carcere_fim_livres' }],
      op: [
        { t: 'Levar os Malhada até a estrada de Vale-Fundo', fim: true },
        { t: 'Rasgar as cartas do Celeiro na mesa do alcaide', fim: true }
      ]
    },
    fuga: {
      txt: 'Os juramentados fecham o portão, e {voces} sa{m} pela estrada com o sangue escorrendo. No pátio, o alcaide manda pendurar de volta o saco de trigo na grade de Januário.',
      fx: [{ missao: 'l_m_carcere', fim: 'falhou' }],
      op: [
        { t: 'Não olhar para trás', fim: true },
        { t: 'Jurar voltar, mesmo sabendo que amanhã é tarde', fim: true }
      ]
    }
  }
});
C.acao('m2_carcere', { t: 'Entregar o trigo dos Malhada ao alcaide', cena: 'l_carcere_entrega', se: [{ missao: 'l_m_carcere', etapa: 2 }, { flag: 'l_carcere_grao_rei' }], missao: 'l_m_carcere', ico: 'coroa' });

C.cena('l_carcere_fuga', {
  t: 'As Grades da Estrada',
  nos: {
    ini: {
      txt: [
        'É noite sem lua. As celas dos Malhada dão para a estrada, e a estrada está vazia. Lá dentro, o alcaide joga cartas com dois juramentados à luz de uma vela. O saco de trigo pendurado na grade de Petronília balança devagar no vento.',
        'Ela vê {voces} e não diz nada. Só estende a mão pela grade, de palma aberta, e espera.'
      ],
      extra: [{ se: { flag: 'l_carcere_repartido' }, txt: 'O trigo dos Malhada já virou pão na boca de gente que vocês nem sabem o nome. Petronília sabe disso. Não reclama.' }],
      op: [
        { t: 'Arrancar a grade com uma corrente e muita força', teste: { per: 'atletismo', cd: 15 }, ok: 'soltos', falha: 'alarme' },
        { t: 'Abrir os cadeados em silêncio', teste: { per: 'prestidigitacao', cd: 15 }, ok: 'soltos', falha: 'alarme' },
        { t: 'Atacar o portão de frente', luta: { inim: [['juramentado', 2], ['l_coletor_grao', 3]], ok: 'soltos', fuga: 'fuga' } },
        { t: 'Desistir por hoje', fim: true }
      ]
    },
    alarme: {
      txt: 'Um ferro range alto demais. A vela da sala apaga, e o pátio se enche de passos. Petronília já está com meio corpo para fora da grade; Januário, na outra cela, nem chegou a levantar.',
      op: [
        { t: 'Lutar até os dois estarem livres', luta: { inim: [['juramentado', 2], ['l_coletor_grao', 2]], ok: 'soltos', fuga: 'fuga' } },
        { t: 'Correr com quem já está solto', ir: 'meio' }
      ]
    },
    soltos: {
      txt: [
        'Os Malhada correm pela estrada no escuro, ou o que magrense chama de correr: um passo comprido, que gasta pouco. Januário vai nas costas de {ator}, rindo baixo, sem fôlego para rir alto.',
        'Na encruzilhada de Vale-Fundo, ele desce, tira uma moeda torta de dentro da bota, guardada não se sabe desde quando, e põe na mão de {lider}. — Para a conta de vocês fechar também.'
      ],
      fx: [{ missao: 'l_m_carcere', fim: 'concluida' }, { xp: 650 }, { ouro: 60 }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { flag: 'l_carcere_fim_soltos' }],
      op: [
        { t: 'Aceitar a moeda torta', fim: true },
        { t: 'Devolver a moeda e mandar que comam com ela', fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    meio: {
      txt: 'Petronília sai. Januário fica. De longe, na estrada, dá para ouvir o velho cantando a Canção da Panela, bem baixo, para os juramentados não pensarem que ele está com medo. Na manhã seguinte, o Cárcere tem um exemplo novo.',
      fx: [{ missao: 'l_m_carcere', fim: 'concluida' }, { xp: 450 }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }, { flag: 'l_carcere_fim_meio' }],
      op: [
        { t: 'Levar Petronília até Vale-Fundo', fim: true },
        { t: 'Ficar na estrada até a canção acabar', fim: true }
      ]
    },
    fuga: {
      txt: 'O portão aguenta, e os juramentados também. {Voces} recua{m} para a escuridão do trigo morto, contando os ferimentos. As grades continuam lá. Os Malhada também.',
      op: [
        { t: 'Voltar outra noite', fim: true },
        { t: 'Cuidar dos feridos antes de tudo', fim: true }
      ]
    }
  }
});
C.acao('m2_carcere', { t: 'Tirar os Malhada das celas', cena: 'l_carcere_fuga', se: [{ missao: 'l_m_carcere', etapa: 2 }, { flag: 'l_carcere_grao_povo' }], missao: 'l_m_carcere', ico: 'porta' });

C.rumor({ reg: ['terra_magra', 'sahrim'], txt: 'Tem um moinho a leste do Celeiro que mói osso de gente. O moleiro chama de caridade, e a farinha sai para as aldeias, para o pão dos presos e para as caravanas de Qasr-Velado.', descobre: 'm2_moinho_ossos', se: { ou: [{ flag: 'l_c_seara' }, { flag: 'l_c_qasr' }] } });
C.rumor({ reg: 'terra_magra', txt: 'Perto do Cárcere do Grão, os famintos sentam na beira da estrada com placa no pescoço e se vendem por um saco. O feitor das Minas de Durn compra os mais fortes, pela vida inteira e pelo que vier depois.', descobre: 'm2_feira_bracos', se: { flag: 'l_c_carcere' } });
C.rumor({ reg: ['terra_magra', 'cinzal'], txt: 'Ao norte do Posto da Brasa, o Império tranca as famílias que esconderam grão numa fortaleza baixa, com um saco de trigo pendurado do lado de fora de cada grade. Ninguém confessa. Morrem olhando.', descobre: 'm2_carcere' });
