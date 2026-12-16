/* Crônicas de Vaelmor — missões pessoais dos vínculos (parte 9: amor). */
'use strict';
C.arquivo('pessoais');

/* ==================== AMOR: "Amo alguém do outro lado da guerra." ==================== */

C.missao('p_amor', {
  n: 'Do Outro Lado', tipo: 'pessoal', vinculo: 'amor', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Encontrar Aren, que luta do outro lado da guerra da Planície Rubra, e descobrir quanto custa amar alguém de lá.',
  etapas: [
    'Na Encruzilhada da Forca, procurar o mensageiro que trazia cartas da Planície Rubra.',
    'Ir à Ponte Partida, na Planície Rubra, na lua cheia, como Aren pediu na carta (nível 4).',
    'Subir sem companhia a Escada do Monte Juramento, em Durnhal, onde os prisioneiros da Seiva juram o Ferro ou caem (nível 6).',
    'Ir ao tribunal de Coração-de-Seiva, em Aelvarin, onde Aren vai ser julgado (nível 8).'
  ]
});

C.pnj('p_aren', { n: 'Aren', desc: 'Soldado da Seiva que o herói conheceu numa trégua de três dias na Planície Rubra. Trocaram uma folha vermelha por um botão de casaco.' });
C.pnj('p_saul', { n: 'Saul Meia-Ponte', desc: 'Velho que cobra para contar o que vê do outro lado da Ponte Partida. Uma moeda, conta; duas, mente bonito.' });
C.pnj('p_aelith', { n: 'Juíza Aelith Raiz-Funda', desc: 'Juíza da Seiva em Coração-de-Seiva. Vive muito e vê pouca coisa nova.' });

C.item('p_folha_rubra', { n: 'Folha Rubra de Aelvarin', k: 'acessorio', res: ['necro'], vantPer: ['intuicao'], magico: 1, $: 0, desc: 'Uma folha vermelha que não seca nunca. Resistência a dano necrótico e vantagem em Intuição.' });
C.efeito('p_anos_por_aren', { n: 'Anos de Aren', d: 'Imune a envelhecer e +1 nas salvaguardas de Constituição. O tempo já cobrou o seu.', imuCond: ['envelhecido'], svAtr: { con: 1 } });
C.efeito('p_amor_preco', { n: 'O Preço Pago', d: 'Resistência a dano necrótico. Alguém pagou por você.', res: ['necro'] });
C.efeito('p_amor_estrada', { n: 'De Lado Nenhum', d: '+1 na CA e vantagem em Sobrevivência. Nenhum lado da guerra é o seu.', ca: 1, vantPer: ['sobrevivencia'] });
C.efeito('p_amor_tregua', { n: 'A Trégua', d: '+1 em Carisma e vantagem em Intuição. Uma juíza de Aelvarin lembra da sua história.', at: { car: 1 }, vantPer: ['intuicao'] });

C.acao('encruzilhada', { t: 'Procurar o mensageiro das cartas da Planície', cena: 'p_amor_1', vinculo: 'amor', se: { pessoal: 0, nivel: 2 }, ico: 'olho' });
C.acao('ponte_partida', { t: 'Esperar a lua cheia na ponta da ponte', cena: 'p_amor_2', vinculo: 'amor', se: { pessoal: 1, nivel: 4 }, ico: 'fala' });
C.acao('monte_juramento', { t: 'Subir a Escada do Juramento', cena: 'p_amor_3', vinculo: 'amor', se: { pessoal: 2, nivel: 6 }, solo: true, ico: 'coroa' });
C.acao('coracao_seiva', { t: 'Entrar no tribunal da Seiva', cena: 'p_amor_4', vinculo: 'amor', se: { pessoal: 3, nivel: 8 }, ico: 'coroa' });
C.rumor({ reg: 'brumafunda', txt: 'Na Encruzilhada da Forca, a patrulha de Ferro enforca mensageiro que traz carta do outro lado da guerra. Mesmo carta de amor.' });

C.cena('p_amor_1', {
  t: 'Cartas do Outro Lado',
  nos: {
    ini: {
      txt: [
        '{dono} e Aren se conheceram numa trégua de três dias, anos atrás, no meio da Planície Rubra, quando os dois lados pararam para enterrar os mortos que não ficavam enterrados. Três dias. Uma fogueira dividida, uma folha vermelha de Aelvarin trocada por um botão de casaco. Depois a trégua acabou, e cada um voltou para o seu lado da guerra.',
        'Desde então, as cartas chegam pela Encruzilhada da Forca, de mão em mão, de mensageiro em mensageiro, quando chegam. Faz meses que não chega nenhuma.',
        'Hoje há um mensageiro pendurado no braço de Aelvarin da forca de quatro braços, com a bolsa de couro aberta aos pés e as cartas espalhadas na lama. Três soldados de patrulha de Ferro catam os papéis e jogam numa fogueira. — Carta de inimigo é traição — diz o cabo a quem passa. — Quem pega carta de inimigo vai para o braço do lado.',
        'Num envelope ainda fechado na lama, uma folha vermelha prensada no lacre.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} veem a folha vermelha quase ao mesmo tempo, e veem a cara de {dono} ao vê-la.' }],
      fx: [{ missao: 'p_amor', etapa: 0 }],
      op: [
        { t: 'Pegar o envelope sem ninguém ver', teste: { per: 'prestidigitacao', cd: 12 }, ok: 'carta', falha: 'patrulha' },
        { t: 'Dizer ao cabo que a carta é sua, de alguém do lado certo', teste: { per: 'enganacao', cd: 13 }, ok: 'carta', falha: 'patrulha' },
        { t: 'Atacar a patrulha antes que queimem tudo', fx: [{ rep: 'ferro', v: -1 }], luta: { inim: [['bandido', 3]], ok: 'saco' } }
      ]
    },
    patrulha: {
      txt: 'O cabo pisa no envelope antes que {dono} o alcance. — Então é sua — diz, devagar, e saca a espada. — O braço do lado está vazio.',
      op: [
        { t: 'Lutar com a patrulha na lama', fx: [{ rep: 'ferro', v: -1 }], luta: { inim: [['bandido', 3]], ok: 'saco' } },
        { t: 'Largar a carta e jurar que se enganou', ir: 'queimada' }
      ]
    },
    saco: {
      txt: 'Os três soldados estão no chão. O mensageiro balança na corda. Na lama, dezenas de cartas: de soldados para mães, de mães para soldados, dos dois lados da guerra. Algumas já queimaram pela metade.',
      op: [
        { t: 'Recolher todas e levar para quem souber entregar', fx: [{ rep: 'povo', v: 1 }, { flag: 'p_amor_cartas' }], ir: 'carta' },
        { t: 'Pegar só a sua', ir: 'carta' },
        { t: 'Tirar o mensageiro da corda antes de qualquer coisa', fx: [{ rep: 'povo', v: 1 }], ir: 'carta' }
      ]
    },
    carta: {
      txt: [
        'A letra é de Aren: apertada, inclinada para a esquerda, de quem escreve de cócoras numa trincheira. "Ponte Partida, na lua cheia. Do lado de lá. Tenho uma coisa para dizer que não cabe em papel. Se não vier, vou entender. A."',
        'Dentro, prensada entre as dobras, uma folha vermelha de Aelvarin, igual à da trégua. Ainda tem cheiro.'
      ],
      op: [
        { t: 'Guardar a folha junto do peito', ir: 'final' },
        { t: 'Ler de novo, até decorar', ir: 'final' }
      ]
    },
    queimada: {
      txt: [
        'O cabo abre o envelope e lê em voz alta para os outros dois, rindo: — Ponte Partida, na lua cheia, do lado de lá. Se não vier, vou entender. Ai, que lindo. — E joga no fogo. A folha vermelha se enrola nas chamas como uma mão que fecha.',
        'Mas {dono} ouviu. Já sabe o que precisava saber.'
      ],
      op: [
        { t: 'Ir embora de cabeça baixa', ir: 'final' },
        { t: 'Guardar o rosto do cabo para depois', ir: 'final' }
      ]
    },
    final: {
      txt: [
        'Lua cheia, na Ponte Partida: a ponte de pedra partida ao meio sobre o rio vermelho, no meio da Planície Rubra. Do lado de lá, Aren. Do lado de cá, {dono}. E entre os dois, a guerra, que nunca parou por ninguém.'
      ],
      extra: [{ se: { flag: 'p_amor_cartas' }, txt: 'O saco de cartas pesa no ombro. Em algum lugar, cem pessoas esperam notícia.' }],
      fx: [{ pessoal: 1 }, { missao: 'p_amor', etapa: 1 }, { xp: 200 }, { log: 'Aren pediu que {dono} vá à Ponte Partida na lua cheia.' }],
      op: [
        { t: 'Partir para a Planície Rubra', fim: true },
        { t: 'Contar os dias até a lua cheia', fim: true },
        { t: 'Deixar uma moeda aos pés do mensageiro enforcado', fx: [{ ouro: -0.1 }], fim: true }
      ]
    }
  }
});

C.cena('p_amor_2', {
  t: 'A Ponte Partida',
  nos: {
    ini: {
      txt: [
        'A Ponte Partida é um arco de pedra que termina no ar, a meio caminho sobre o rio vermelho. Na metade que restou, alguém montou uma mesa com toalha remendada e uma lamparina: Saul Meia-Ponte, que cobra para contar o que vê do outro lado. — Uma moeda, eu conto. Duas, eu minto bonito.',
        'É lua cheia. A água lá embaixo tem cor de vinho velho e corre devagar, grossa, com coisas boiando que é melhor não olhar.'
      ],
      extra: [{ se: { flag: 'p_amor_cartas' }, txt: 'Saul vê o saco de cartas e arregala os olhos. — Tem alguma para mim aí? Meu filho está do lado de lá desde a outra ofensiva.' }],
      op: [
        { t: 'Pagar uma moeda a Saul para olhar o outro lado', fx: [{ ouro: -0.1 }], ir: 'lua' },
        { t: 'Esperar na beira da ponte, sem pagar nada', ir: 'lua' }
      ]
    },
    lua: {
      txt: [
        'Na outra metade da ponte, do outro lado do vão, uma lanterna acende. Depois aparece alguém de manto verde de Aelvarin, magro, de cabelo mais comprido do que {dono} lembrava e uma cicatriz nova no queixo. Aren.',
        'São doze metros de ar entre as duas pontas. Dá para ouvir. Não dá para tocar.',
        '— Você veio — diz Aren, e a voz falha no meio. — Escuta. Tenho pouco tempo. Se eu desertar, a Seiva cobra minha mãe na Clareira: dez anos por desertor da família. Ela já tem cabelo branco. Eu não posso atravessar. Mas precisava ver você uma vez. Só uma. Antes da próxima ofensiva. Dizem que vai ser a grande.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} se afastam até o começo da ponte, para dar espaço, e ficam de costas olhando a planície. Alguém precisa vigiar.' }],
      op: [
        { t: 'Atravessar o vão numa corda', teste: { per: 'atletismo', cd: 15 }, ok: 'travessia', falha: 'queda' },
        { t: 'Conversar a noite inteira, de uma ponta à outra', fx: [{ flag: 'p_amor_conversou' }], ir: 'madrugada' },
        { t: '[Patrulheiro ou Ladino] Achar o vau de pedras que os contrabandistas usam', se: { ou: [{ classe: 'patrulheiro' }, { classe: 'ladino' }] }, ir: 'travessia' }
      ]
    },
    travessia: {
      txt: [
        '{dono} chega ao outro lado com as mãos em carne viva. Aren não diz nada. Segura o rosto de {dono} com as duas mãos, como quem confere se é de verdade, e encosta a testa na testa. Ficam assim até a lanterna apagar.',
        'Antes do sol, Aren tira do pescoço um botão de casaco velho, o da trégua, e devolve. — Guarda você. Se eu não voltar da ofensiva, alguém tem de guardar.'
      ],
      fx: [{ flag: 'p_amor_tocou' }],
      op: [
        { t: 'Guardar o botão sem dizer nada', ir: 'madrugada' },
        { t: 'Dizer o que não cabia em papel', ir: 'madrugada' }
      ]
    },
    queda: {
      txt: 'A corda escorrega no meio do vão. {dono} cai no rio vermelho. A água é grossa e morna como sangue de bicho recém-abatido, e alguma coisa lá embaixo agarra o tornozelo. Quando {dono} consegue subir de volta pelo pilar, ensopad{dono.o} e tremendo, Aren está de joelhos na outra ponta, gritando o nome de {dono}.',
      fx: [{ dano: '2d6', t: 'necro', em: 'dono' }],
      op: [
        { t: 'Rir de nervoso, ainda pendurad{dono.o} no pilar', ir: 'madrugada' },
        { t: 'Gritar de volta que está tudo bem', ir: 'madrugada' }
      ]
    },
    madrugada: {
      txt: [
        'Antes do sol, a planície se mexe. Os soldados que morreram ontem se levantam na terra vermelha, pegam as armas de onde caíram e voltam para a linha, porque ninguém mandou parar. Nessa madrugada, a linha passa pela ponte.',
        'Dos dois lados do rio, esqueletos de armadura de Ferro e de armadura de Seiva sobem pelos pilares, sem escolher lado. Aren saca a espada na outra ponta.'
      ],
      op: [
        { t: 'Lutar na ponta da ponte', luta: { inim: [['esqueleto', 4], ['sepulcral', 1]], ok: 'saul' } },
        { t: 'Puxar Saul para trás da mesa e segurar a ponta da ponte', fx: [{ rep: 'povo', v: 1 }], luta: { inim: [['esqueleto', 3]], ok: 'saul' } }
      ]
    },
    saul: {
      txt: [
        'Quando o sol nasce, os mortos voltaram a deitar onde caíram, para levantar amanhã. A outra ponta da ponte está vazia. Só a lanterna de Aren, apagada, caída de lado.',
        'Saul Meia-Ponte conta, sem cobrar: — Vi do meu lado, que é o que eu faço. A pessoa de manto verde lutou até o pé da escada. Depois veio uma patrulha de Ferro pela margem, rio abaixo, catando quem sobrou. Levaram com corda no pescoço. Prisioneiro da Seiva vai para o Monte Juramento: lá em cima, ou jura o Ferro, ou é jogado lá de cima.',
        'Ele olha para {dono}. — Por essa eu não cobro.'
      ],
      op: [
        { t: 'Agradecer a Saul', ir: 'final' },
        { t: 'Pedir que ele minta bonito, só dessa vez', fx: [{ ouro: -0.2 }], ir: 'final' }
      ]
    },
    final: {
      txt: [
        'O Monte Juramento fica em Durnhal, acima de Ferrumgard: uma montanha talhada em forma de coluna, com uma forja acesa no topo que nunca apagou. A escada dos prisioneiros se sobe sozinho, e os últimos cem degraus de joelhos. É a lei.'
      ],
      extra: [{ se: { flag: 'p_amor_tocou' }, txt: 'O botão de casaco está no bolso de {dono}. Pesa como moeda de ouro.' }],
      fx: [{ pessoal: 2 }, { missao: 'p_amor', etapa: 2 }, { xp: 400 }, { log: 'Aren foi levado para o Monte Juramento como prisioneiro de guerra.' }],
      op: [
        { t: 'Partir para Durnhal', fim: true },
        { t: 'Pegar a lanterna apagada de Aren', fim: true },
        { t: 'Deixar as cartas do saco na mesa de Saul', se: { flag: 'p_amor_cartas' }, fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('p_amor_3', {
  t: 'A Escada do Juramento',
  nos: {
    ini: {
      txt: [
        'A Escada do Juramento sobe pela face do Monte, talhada na pedra, mil degraus até a forja. É a lei: sobe-se sozinho, e os últimos cem de joelhos. Você sobe sozinh{dono.o}. Os joelhos sangram no degrau oitocentos e pouco. O ar fica fino. Lá em cima, a forja ruge como bicho que nunca dormiu.',
        'No topo, numa plataforma de pedra preta, dez prisioneiros de manto verde estão ajoelhados em fila, de mãos amarradas. Diante deles, a forja e um ferreiro de avental de couro com um ferro em brasa na mão: o Mestre-Forja do Monte. Atrás dele, o abismo. Quem jura recebe a marca no peito e desce a escada como juramentado de Ferro. Quem não jura não desce a escada.',
        'Aren está em quarto lugar na fila.'
      ],
      op: [
        { t: 'Chamar Aren pelo nome', ir: 'aren' },
        { t: 'Falar primeiro com o Mestre-Forja', ir: 'mestre' }
      ]
    },
    mestre: {
      txt: [
        'O Mestre-Forja não para o trabalho. O terceiro da fila jura, e o cheiro de carne queimada sobe com a fumaça. — A lei permite fiador — diz, sem levantar os olhos. — Um livre pode jurar por um preso. Leva a marca no lugar dele e responde por ele para sempre. Se o preso quebrar a lei, quem sobe a forca é o fiador. Pouca gente faz. Ninguém ama tanto assim.'
      ],
      op: [
        { t: 'Ir até Aren', ir: 'aren' },
        { t: 'Perguntar se dói', ir: 'aren' }
      ]
    },
    aren: {
      txt: [
        'Aren olha para você como quem vê um fantasma, e depois como quem vê uma corda. — Não — diz. — Não faça nada. Se eu jurar o Ferro, a Seiva cobra minha mãe por traição. Se eu não jurar, eles me jogam. É uma conta só, e eu já fiz.',
        'O ferreiro chama o quarto da fila.'
      ],
      op: [
        { t: 'Jurar como fiador e levar a marca no lugar de Aren', ir: 'fiador' },
        { t: 'Arrebentar as cordas e fugir com Aren pela escada', luta: { inim: [['juramentado', 2]], ok: 'fuga' } },
        { t: 'Pedir a Aren que jure, viva, e deixe o resto para depois', teste: { per: 'persuasao', cd: 15 }, ok: 'jurou', falha: 'beira' }
      ]
    },
    beira: {
      txt: 'Aren se levanta antes que o ferreiro chegue e anda até a beira da plataforma, de mãos amarradas, sem pressa. O vento puxa o manto verde para o abismo. — Desculpa — diz. Os pés já estão na borda.',
      op: [
        { t: 'Gritar ao ferreiro: eu sou fiador!', ir: 'fiador' },
        { t: 'Correr, agarrar Aren pela corda e brigar com quem vier', luta: { inim: [['juramentado', 2]], ok: 'fuga' } }
      ]
    },
    fiador: {
      txt: [
        'O Mestre-Forja ergue as sobrancelhas, pela primeira vez interessado. — Ajoelha. — Você ajoelha. Ele abre a sua camisa com a ponta do ferro e diz as palavras, que você repete sem ouvir. Depois o ferro encosta. O mundo fica branco e com cheiro de você.',
        'Quando o mundo volta, há uma marca no seu peito em forma de juramento, e Aren está com as cordas cortadas, chorando sem som.',
        '— Agora você responde por essa pessoa — diz o ferreiro, já chamando o quinto. — Desçam. Os dois.'
      ],
      fx: [{ dano: '2d6', t: 'fogo', em: 'dono' }, { dom: 'escudo_juramento', em: 'dono' }, { rep: 'ferro', v: 1 }, { flag: 'p_amor_fiador' }],
      op: [
        { t: 'Descer a escada apoiad{dono.o} em Aren', ir: 'final' },
        { t: 'Descer sem deixar que Aren veja a dor', ir: 'final' }
      ]
    },
    fuga: {
      txt: 'A Escada do Juramento se desce mais depressa do que se sobe, principalmente com juramentados atrás. {dono} e Aren descem os mil degraus aos saltos, de mãos dadas em alguns trechos, sangrando em outros. No pé do Monte, um rio. Do outro lado do rio, a estrada.',
      fx: [{ rep: 'ferro', v: -2 }, { flag: 'p_amor_fuga' }],
      op: [
        { t: 'Atravessar o rio sem parar', ir: 'final' },
        { t: 'Olhar para cima uma vez, para a forja', ir: 'final' }
      ]
    },
    jurou: {
      txt: [
        'Aren olha para você por muito tempo. Depois se ajoelha diante do ferreiro e diz as palavras. O ferro encosta no peito. Aren não grita: morde o lábio até sangrar.',
        'Quando se levanta, tem o Juramento de Ferro marcado em cima do coração, e não olha para você. — Vivo — diz, baixinho. — Como você pediu.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { flag: 'p_amor_jurou' }],
      op: [
        { t: 'Pegar a mão de Aren na descida', ir: 'final' },
        { t: 'Descer na frente, em silêncio', ir: 'final' }
      ]
    },
    final: {
      txt: [
        'Na estrada, Aren conta o resto. A mãe mora na Clareira do Dízimo. Soldado da Seiva que volta vivo das mãos de Ferro é traidor, e traidor não é perdoado: a casa paga. A não ser que o próprio traidor se apresente no tribunal de Coração-de-Seiva e responda.',
        '— Eu vou — diz Aren. — Não tem outro jeito. Se eu não for, ela paga. Se eu for, eu pago. E você... — Aren não termina.',
        'Coração-de-Seiva, em Aelvarin. O tribunal fica dentro da árvore, onde a seiva corre dourada pelos canais.'
      ],
      extra: [
        { se: { flag: 'p_amor_fiador' }, txt: '— Você vai ter de vir — diz Aren, olhando a marca no seu peito. — Agora você responde por mim.' },
        { se: { flag: 'p_amor_fuga' }, txt: 'Vocês dois são procurados por Ferro agora. Pela Seiva, só Aren. Por enquanto.' },
        { se: { flag: 'p_amor_jurou' }, txt: 'A marca no peito de Aren ainda está em carne viva. A Seiva vai ver.' }
      ],
      fx: [{ pessoal: 3 }, { missao: 'p_amor', etapa: 3 }, { xp: 600 }, { log: 'Aren vai se apresentar ao tribunal de Coração-de-Seiva, em Aelvarin.' }],
      op: [
        { t: 'Prometer que vai estar lá', fim: true },
        { t: 'Pedir a Aren que fuja, só uma vez', fim: true },
        { t: 'Não dizer nada e andar ao lado', fim: true }
      ]
    }
  }
});

C.cena('p_amor_4', {
  t: 'O Julgamento na Árvore',
  nos: {
    ini: {
      txt: [
        'Coração-de-Seiva é uma cidade dentro de uma árvore do tamanho de uma montanha. A luz entra filtrada pelas folhas e fica verde em tudo, até nos rostos. Pelos canais dourados escorre a seiva, grossa, cheirando a mel e a outra coisa. Os elfos bebem nos banquetes. A seiva é feita de anos humanos.',
        'O tribunal fica numa sala oca no meio do tronco, de paredes vivas que respiram. A Juíza da Seiva, uma elfa de rosto sem idade chamada Aelith Raiz-Funda, ouve os casos sentada num trono de raiz. Hoje o caso é o de Aren, de pé no meio da sala, de mãos soltas, porque ninguém foge de dentro de uma árvore.',
        'Na primeira fila, uma mulher humana de cabelo branco e mãos de quarenta anos: a mãe de Aren, trazida da Clareira para ouvir a sentença.'
      ],
      extra: [
        { se: { ou: [{ flag: 'p_amor_fiador' }, { flag: 'p_amor_jurou' }] }, txt: 'A Juíza aponta com um dedo longo a marca de Ferro, e a sala inteira de elfos faz um som baixo de desagrado, como vento nas folhas.' },
        { se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} entram atrás, desarmados como manda a porta. Os guardiões de casca contam cada um deles.' }
      ],
      fx: [{ limpa: 'p_amor_tentou' }],
      op: [
        { t: 'Entrar e pedir a palavra', ir: 'tribunal' },
        { t: 'Ficar no fundo da sala, ouvindo', ir: 'tribunal' }
      ]
    },
    tribunal: {
      txt: [
        '— Traição — diz a Juíza Aelith, sem levantar a voz. — Soldado da Seiva que o inimigo devolve vivo é soldado do inimigo. A sentença é antiga: o traidor vai para o Bosque dos Enforcados, ou a casa dele paga a dívida em anos. Quarenta. Ela não tem quarenta.',
        '— Eu vou para o Bosque — diz Aren, antes que alguém pergunte. — Ela não paga mais nada.',
        'Então a Juíza olha para {dono}, e o rosto sem idade fica curioso. — E você. Do outro lado da guerra. Veio pedir? Os elfos vivem muito e veem pouca coisa nova. Ofereça alguma coisa, e eu escuto.'
      ],
      extra: [{ se: { flag: 'p_amor_tentou' }, txt: 'A Juíza já ouviu o que {dono} tinha a dizer. Não se comoveu. Espera outra coisa.' }],
      op: [
        { t: 'Oferecer os próprios anos pela dívida de Aren', ir: 'anos' },
        { t: 'Deixar que a mãe pague: Aren vive', ir: 'mae' },
        { t: 'Respeitar o que Aren pediu', ir: 'forca' },
        { t: 'Tirar Aren do tribunal à força', luta: { inim: [['guardiao_seiva', 2], ['sacerdote_seiva', 2], ['driade', 1]], ok: 'fuga' } },
        { t: 'Falar à Juíza do que só se aprende numa trégua', se: { semFlag: 'p_amor_tentou' }, teste: { per: 'persuasao', cd: 18 }, ok: 'comover', falha: 'tribunal', falhaFx: [{ flag: 'p_amor_tentou' }] }
      ]
    },
    anos: {
      txt: [
        '— Anos de inimigo — diz Aelith, e sorri pela primeira vez, um sorriso bonito e terrível. — Nunca bebi. Trinta bastam.',
        'Um sacerdote de túnica dourada encosta uma semente de âmbar no peito de {dono}. Não dói. É como ver uma janela escurecer devagar. Quando acaba, as mãos de {dono} estão manchadas, o cabelo tem cor de cinza, as costas pesam de um jeito novo. Trinta anos foram embora num minuto para um canal dourado, onde alguém vai bebê-los num banquete.',
        'Aren segura {dono} pelo braço quando {dono} cambaleia. Não chora. Segura. Daqui para a frente vai segurar muitas vezes.',
        'A sentença é anulada. A mãe de Aren volta para a Clareira sem dívida. E Aren sai de Coração-de-Seiva ao lado de {dono}, para nenhum dos dois lados.'
      ],
      fx: [{ dom: 'p_anos_por_aren', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_amor', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} pagou com trinta anos a dívida de Aren no tribunal da Seiva.' }],
      op: [
        { t: 'Sair do tribunal de braço dado', fim: true },
        { t: 'Olhar o próprio reflexo num canal dourado', fim: true },
        { t: 'Agradecer à mãe de Aren com um aceno', fim: true }
      ]
    },
    mae: {
      txt: [
        '{dono} diz que a mãe paga. Diz em voz alta, porque se não disser em voz alta não consegue.',
        'A mãe de Aren se levanta sozinha, antes que a chamem. Olha para Aren uma vez, com uma ternura sem fim, e vai até o sacerdote de túnica dourada. Ninguém vê o que acontece atrás da cortina de raízes. Leva pouco tempo. Quarenta anos levam pouco tempo quando se tem menos que isso.',
        'Aren sai do tribunal livre e não fala com ninguém por três dias. No quarto dia, fala com {dono}. Uma frase só. Depois disso as coisas continuam, porque continuam.'
      ],
      fx: [{ trevas: 2, em: 'dono' }, { dom: 'p_amor_preco', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_amor', fim: 'concluida' }, { xp: 1000 }, { log: 'A mãe de Aren pagou a dívida do tribunal da Seiva. Aren vive.' }],
      op: [
        { t: 'Esperar os três dias ao lado de Aren', fim: true },
        { t: 'Ir embora de Aelvarin o quanto antes', fim: true }
      ]
    },
    forca: {
      txt: [
        '— Eu vou para o Bosque — diz Aren de novo, e dessa vez olha para {dono}, pedindo. Não socorro: licença.',
        '{dono} dá a licença. É a coisa mais difícil que já fez, e não faz barulho nenhum.',
        'No Bosque dos Enforcados, os elfos penduram Aren num galho baixo, ao entardecer, perto da trilha, onde a árvore vai crescer em volta devagar, ao longo dos anos. A mãe volta para a Clareira sem dívida.',
        '{dono} fica até a noite. Antes de ir embora, uma folha vermelha cai do galho no ombro de {dono}, como na trégua. Talvez seja o vento.'
      ],
      fx: [{ item: 'p_folha_rubra', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_amor', fim: 'concluida' }, { xp: 1000 }, { log: 'Aren foi para o Bosque dos Enforcados para que a mãe não pagasse.' }],
      op: [
        { t: 'Guardar a folha junto do botão da trégua', fim: true },
        { t: 'Voltar todo ano, na mesma data', fim: true }
      ]
    },
    fuga: {
      txt: [
        'Os guardiões da Seiva caem como árvores cortadas, e a seiva dos canais respinga dourada nas paredes vivas. A Juíza não se levanta do trono. Só observa, interessada. — Isso também é novo — diz.',
        '{dono} e Aren saem de Coração-de-Seiva correndo pelos galhos, com metade da cidade atrás. Lá fora, a floresta; depois da floresta, a Planície; depois da Planície, nenhum lugar que seja de lado nenhum.',
        'Atrás, na Clareira do Dízimo, uma casa vai pagar quarenta anos por uma fuga. Aren sabe. Não fala disso. Vai saber para sempre.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { rep: 'vida', v: -3 }, { dom: 'p_amor_estrada', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_amor', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} arrancou Aren do tribunal da Seiva. A casa de Aren pagou.' }],
      op: [
        { t: 'Correr sem olhar para trás', fim: true },
        { t: 'Parar na borda da floresta e abraçar Aren', fim: true }
      ]
    },
    comover: {
      txt: [
        '{dono} fala de três dias numa trégua, de uma fogueira dividida entre dois lados, de uma folha vermelha trocada por um botão de casaco. Fala de quem enterrava os mortos do inimigo junto com os seus porque, depois de um tempo, não dava mais para saber quem era quem. Não é discurso. É só o que aconteceu.',
        'A sala inteira de elfos fica em silêncio. A Juíza Aelith ouve até o fim, de queixo apoiado na mão, como quem ouve uma música que não conhecia.',
        '— Exílio — diz, por fim. — Para a Planície. Nem Seiva, nem Ferro. A casa não paga. — Ela se levanta. — E eu vou lembrar dessa história por uns três séculos. É mais do que a maioria consegue de mim.'
      ],
      fx: [{ dom: 'p_amor_tregua', em: 'dono' }, { rep: 'vida', v: 1 }, { pessoal: 'fim' }, { missao: 'p_amor', fim: 'concluida' }, { xp: 1000 }, { log: 'A Juíza da Seiva comutou a pena de Aren em exílio, comovida pela história de {dono}.' }],
      op: [
        { t: 'Sair com Aren e com a mãe de Aren', fim: true },
        { t: 'Fazer uma reverência à Juíza', fim: true },
        { t: 'Não olhar para trás, para ela não mudar de ideia', fim: true }
      ]
    }
  }
});
