/* Crônicas de Vaelmor — lugares do mundo aberto, parte 9: Ermo Branco.
   Continuação de js/lugares_5.js (Aelvarin e o Limiar). Prefixo l_.
   Missão: l_m_degredo (A Contagem da Primavera). Usa o monstro l_degredado, registrado em lugares_5.js. */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   ERMO BRANCO
   ====================================================================== */

/* ---------- Aldeia da Mesa Posta ---------- */
C.cena('l_mesa_posta', {
  t: 'O Jantar de Quarenta Invernos',
  nos: {
    ini: {
      txt: [
        'A aldeia está inteira. Doze casas de tronco, um poço, um varal com roupa dura de gelo. Na casa comprida do meio, a porta está aberta, e lá dentro as famílias estão sentadas à mesa, de colher na mão, com tigelas cheias diante delas. O gelo cobre tudo como uma toalha de vidro: os pratos, as barbas, os olhos abertos.',
        'Na lareira, o fogo está aceso. Chamas amarelas, vivas, que dançam e não aquecem nada. Quem chega perto sente o rosto esfriar.',
        'Na ponta da mesa, um lugar vazio. Sentado nele, de capa de pele e gorro, um velho come pão duro em silêncio. Chama-se Torvald Geada. Tinha nove anos na noite em que a aldeia parou: tinha saído para buscar lenha. Quando voltou, não havia mais ninguém para quem levar.',
        '— Venho todo inverno — diz, sem se virar. — Sento no meu lugar. Minha mãe está ali, à direita. Este ano eu queria tirar ela da mesa e enterrar. Sozinho não consigo. O gelo é duro, e eles olham.'
      ],
      fx: [{ flag: 'l_c_mesa_posta' }],
      op: [
        { t: 'Ajudar Torvald a soltar a mãe do gelo', teste: { per: 'atletismo', cd: 13, quem: 'melhor' }, ok: 'solta', falha: 'racha' },
        { t: 'Perguntar o que eles comemoravam naquela noite', ir: 'festa' },
        { t: 'Sentar à mesa com ele, num dos lugares vagos', teste: { sv: 'sab', cd: 14, quem: 'todos' }, ok: 'visao', falha: 'frio', falhaFx: [{ dano: '2d6', t: 'frio' }] },
        { t: 'Sair da casa antes que o fogo frio pegue na roupa', fim: true }
      ]
    },
    festa: {
      txt: [
        '— Era a primeira vez em vinte anos que a aldeia passava o inverno sem dar ninguém ao frio — diz Torvald. — A lenha deu. Ninguém foi para o poste. Meu pai matou o boi. Todo mundo veio. — Ele mastiga devagar. — Eu era pequeno. Achei que era bom. Hoje acho que alguém não gostou de ficar sem a parte dele.'
      ],
      op: [
        { t: 'Ajudar Torvald a soltar a mãe', teste: { per: 'atletismo', cd: 13, quem: 'melhor' }, ok: 'solta', falha: 'racha' },
        { t: 'Sentar à mesa com ele', teste: { sv: 'sab', cd: 14, quem: 'todos' }, ok: 'visao', falha: 'frio', falhaFx: [{ dano: '2d6', t: 'frio' }] },
        { t: 'Dizer que é melhor deixar os mortos sentados', ir: 'deixar' }
      ]
    },
    solta: {
      txt: [
        'O gelo cede em placas, com um estalo de osso. A mãe de Torvald sai inteira, leve como lenha seca, ainda sentada, ainda de colher na mão. Torvald tira a colher dos dedos dela com muito cuidado.',
        'Na mesa, as outras cabeças se viram. Todas ao mesmo tempo. O gelo nos pescoços racha, e o fogo da lareira fica branco.'
      ],
      op: [
        { t: 'Ficar entre a mesa e Torvald', luta: { inim: [['espectro', 2], ['esqueleto', 2]], ok: 'enterro', fuga: 'fuga' } },
        { t: 'Correr para fora com a mãe nos braços', teste: { per: 'atletismo', cd: 14, quem: 'grupo' }, ok: 'enterro', falha: 'fuga' }
      ]
    },
    racha: {
      txt: [
        'O gelo racha no lugar errado. O braço da mãe de Torvald se parte no cotovelo e fica na mesa, com a colher. Torvald grita, a primeira vez em quarenta invernos, e o grito acorda a casa.',
        'Os sentados se levantam. Devagar. As cadeiras rangem como se tivessem esperado esse barulho a vida inteira.'
      ],
      op: [
        { t: 'Lutar com os mortos da mesa', luta: { inim: [['espectro', 2], ['esqueleto', 3]], ok: 'enterro', fuga: 'fuga' } },
        { t: 'Arrastar Torvald para fora', ir: 'fuga' }
      ]
    },
    enterro: {
      txt: [
        'Do lado de fora, a neve está funda e a terra embaixo dela é dura como ferro. Leva a tarde inteira. Torvald cava com as mãos de velho, sem aceitar ajuda até o fim, e põe a mãe na cova sentada, porque não há como deitá-la.',
        'Na casa comprida, o fogo da lareira voltou a ser amarelo. Os outros continuam à mesa. Um lugar a mais está vazio.',
        '— Obrigado — diz Torvald. — No ano que vem eu tiro o meu pai.'
      ],
      fx: [{ xp: 300 }, { rep: 'povo', v: 1 }, { flag: 'l_mesa_mae_enterrada' }],
      op: [
        { t: 'Prometer voltar para ajudar', fim: true },
        { t: 'Dizer a ele que não volte mais', fim: true },
        { t: 'Ficar em silêncio ao lado da cova até escurecer', fx: [{ trevas: -1, em: 'escolher' }], fim: true }
      ]
    },
    fuga: {
      txt: [
        'A porta da casa comprida se fecha sozinha atrás de {voces}, com um baque de gelo. Torvald está na neve, ofegante, de mãos vazias. Lá dentro, as cadeiras rangem mais um pouco e param. Quando o silêncio volta, todos estão sentados de novo. Ninguém sabe como.'
      ],
      op: [
        { t: 'Levar Torvald de volta até a Torre de Vigia', fim: true },
        { t: 'Olhar pela janela uma última vez', fim: true }
      ]
    },
    visao: {
      txt: [
        'O frio sobe pelas pernas como água. Por um instante a casa está quente: há riso, cheiro de boi assado, um cão debaixo da mesa, um menino de nove anos saindo pela porta com um machado pequeno. Alguém puxa uma canção. É o melhor jantar do mundo.',
        'Depois o vento muda. A lareira apaga e acende de novo, branca. E alguém, que não está na mesa, pergunta com muita paciência: e a minha parte?',
        'A visão acaba. Torvald olha para {voces} como quem já sabe o que apareceu na mesa.'
      ],
      fx: [{ xp: 250 }, { flag: 'l_mesa_visao' }],
      op: [
        { t: 'Ajudar Torvald com a mãe agora', teste: { per: 'atletismo', cd: 13, quem: 'melhor' }, ok: 'solta', falha: 'racha' },
        { t: 'Levantar da mesa e não voltar mais', fim: true }
      ]
    },
    frio: {
      txt: [
        'O frio entra e não sai. As mãos ficam brancas, a respiração vira pó, e por um momento sentar ali para sempre parece a coisa mais razoável do mundo. Torvald dá um tapa na mesa, forte, e o estalo traz {voces} de volta. — Não. Não se senta aqui sem ser da casa.'
      ],
      op: [
        { t: 'Ajudar Torvald com a mãe', teste: { per: 'atletismo', cd: 13, quem: 'melhor' }, ok: 'solta', falha: 'racha' },
        { t: 'Sair para a neve, que é mais quente', fim: true }
      ]
    },
    deixar: {
      txt: [
        'Torvald pensa nisso por muito tempo, com o pão na mão. — Pode ser — diz. — Quarenta invernos sentada. Talvez ela goste. — Ele não parece acreditar, mas termina o pão, se levanta e põe a cadeira dele de volta no lugar, com cuidado, para o próximo inverno.'
      ],
      op: [
        { t: 'Ir embora com ele', fim: true },
        { t: 'Deixar um pedaço de pão no prato vazio', fim: true }
      ]
    }
  }
});
C.chegada('m2_mesa_posta', { cena: 'l_mesa_posta', uma: 1 });
C.rumor({ reg: 'ermo_branco', txt: 'Ao norte da Torre de Vigia há uma aldeia sentada à mesa desde antes de eu nascer. Fogo aceso, comida no prato, todo mundo congelado de colher na mão. Um velho vai lá todo inverno jantar com eles.', descobre: 'm2_mesa_posta' });

/* ---------- Cabana dos Lobeiros ---------- */
C.cena('l_lobeiros', {
  t: 'O Primeiro Pelo',
  nos: {
    ini: {
      txt: [
        'O salão dos lobeiros é comprido e baixo, de troncos inteiros, e cheira a gordura, a fumaça e a bicho molhado. Peles de lobo cobrem o chão, as paredes, as camas, o teto. Algumas são grandes demais para lobo. Os caçadores comem em volta do fogo, calados, e dois deles têm os olhos amarelos.',
        'A chefe é uma mulher larga de cabelo grisalho trançado com dentes, a Mãe-Lobeira Brynja Pele-de-Lobo. Ela dá a {voces} um prato de carne e um canto perto do fogo, sem perguntar nada. No Ermo, pergunta se faz depois que a pessoa comeu.',
        'No meio da refeição, uma moça entra correndo com o irmão pela mão. Ele tem dezessete anos e as costas da camisa rasgadas. Por baixo, nas omoplatas, um pelo cinzento e grosso, novo, que não estava ali ontem.',
        'O salão para de mastigar. Brynja limpa a faca na calça. — Sölvi — diz, sem raiva nenhuma. — Chegou a tua vez de correr com os irmãos. Amanhã cedo a gente te leva para a neve.'
      ],
      fx: [{ flag: 'l_c_lobeiros' }],
      op: [
        { t: 'Pedir a Brynja que espere a primavera', teste: { per: 'persuasao', cd: 14 }, ok: 'espera', falha: 'costume' },
        { t: 'Perguntar o que acontece com quem corre com os irmãos', ir: 'explica' },
        { t: 'Ajudar Sölvi a fugir de noite, antes da neve', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'fuga_ok', falha: 'fuga_falha' },
        { t: 'Não se meter no costume da casa', ir: 'costume' }
      ]
    },
    explica: {
      txt: [
        '— Ninguém morre — diz Brynja. — Lobeiro que caça lobo demais vira lobo. Sempre foi assim. Começa pelas costas. Antes da lua cheia, o pelo chega nos olhos. Se fica na casa, come a casa. Na neve, corre com os outros, e os outros são nossos. A gente não caça os que têm o nosso cheiro.',
        'A irmã, Yrsa, segura a mão de Sölvi com força. — Ela teve um filho que correu — diz. — Ela não fala, mas teve.',
        'Brynja não nega.'
      ],
      op: [
        { t: 'Pedir que esperem a primavera', teste: { per: 'persuasao', cd: 13 }, ok: 'espera', falha: 'costume' },
        { t: 'Oferecer a Sölvi uma saída mais rápida, por misericórdia', ir: 'misericordia' },
        { t: 'Deixar a casa decidir', ir: 'costume' }
      ]
    },
    espera: {
      txt: [
        'Brynja olha para Sölvi muito tempo, e depois para o fogo. — Primavera — repete. — Na primavera a neve amolece e os irmãos descem. Ele vai achar o caminho sozinho. — Ela aponta a corrente pendurada na parede. — Até lá, dorme preso. Se morder alguém, quem pediu responde.',
        'Yrsa abraça o irmão. Sölvi não diz nada; só cheira o ar, como os lobos cheiram, e abaixa a cabeça.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { flag: 'l_lobeiros_sölvi_espera' }],
      op: [
        { t: 'Ajudar a prender a corrente com cuidado', fim: true },
        { t: 'Prometer a Yrsa voltar na primavera', fim: true }
      ]
    },
    costume: {
      txt: [
        'Ao amanhecer, os lobeiros levam Sölvi até a borda do bosque, todos juntos, sem armas. Ele tira a camisa sozinho. O pelo já chegou à nuca. Brynja põe a mão na cabeça dele, como quem abençoa, e diz uma palavra que não é de gente.',
        'Ele corre. Na colina, três lobos grandes demais esperam. Não atacam. Correm junto. Yrsa fica na neve até não ver mais nada, e depois volta para dentro e continua a comer.'
      ],
      op: [
        { t: 'Ficar ao lado de Yrsa', fim: true },
        { t: 'Partir antes que ela olhe para {voces}', fim: true },
        { t: 'Perguntar a Brynja se o filho dela ainda vem até a casa', fim: true }
      ]
    },
    fuga_ok: {
      txt: [
        'No escuro, {ator} leva Sölvi e a irmã por um caminho de pedra onde a neve não guarda pegada. Ao amanhecer estão longe, numa ravina abrigada, e Sölvi para de tremer. — Eu não quero correr com eles — diz. — Eu quero ser gente mais um pouco.',
        'Yrsa promete que vão para o sul, para Último Fogo, onde ninguém conhece o cheiro deles. Pode ser que dê tempo. Pode ser que não. Na colina atrás, um uivo comprido responde ao vento, e Sölvi vira a cabeça antes de conseguir não virar.'
      ],
      fx: [{ xp: 250 }, { rep: 'povo', v: 1 }, { flag: 'l_lobeiros_sölvi_fugiu' }],
      op: [
        { t: 'Desejar sorte aos dois', fim: true },
        { t: 'Dar a eles a comida que sobrar', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    fuga_falha: {
      txt: [
        'Os lobeiros caçam lobo há trinta anos. Caçar um menino na neve fresca é mais fácil. Brynja os alcança antes do amanhecer, sozinha, sem arco. — Volta — diz a Sölvi. E ele volta, porque a voz dela é a voz da casa.',
        'Ela não castiga ninguém. Só olha para {voces} e diz: — Vocês não sabem o que é isso. Comam e vão embora.'
      ],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Voltar com eles', ir: 'costume' },
        { t: 'Ir embora pela neve, como ela mandou', fim: true }
      ]
    },
    misericordia: {
      txt: [
        'Yrsa olha para {voces} como quem leva um tapa. Sölvi não. Sölvi pensa, de cabeça baixa, e depois olha para a irmã. — Eu prefiro correr — diz. — Correndo eu ainda sou alguma coisa.',
        'Brynja não diz nada, mas tira a faca do alcance da mão de {lider} com o pé, devagar.'
      ],
      op: [
        { t: 'Pedir desculpas e aceitar o costume', ir: 'costume' },
        { t: 'Pedir que, pelo menos, esperem a primavera', teste: { per: 'persuasao', cd: 15 }, ok: 'espera', falha: 'costume' }
      ]
    }
  }
});
C.chegada('m2_lobeiros', { cena: 'l_lobeiros', uma: 1 });
C.rumor({ reg: ['ermo_branco', 'durnhal'], txt: 'Na estrada do Monte Juramento para o norte tem um salão de lobeiros forrado de pele. Eles caçam o que os lobos viraram. Dizem que quem caça tempo demais vira a caça, e que eles não falam disso.', descobre: 'm2_lobeiros' });

/* ---------- Degredo Branco (e a missão A Contagem da Primavera) ---------- */
C.missao('l_m_degredo', {
  n: 'A Contagem da Primavera', tipo: 'secundaria', reg: 'ermo_branco', nv: 6, grupo: 'qualquer',
  desc: 'No Degredo Branco, os degredados guardam os próprios mortos em pé nas celas para não perder a ração. Os guardas de Ferro sobem para a contagem.',
  etapas: ['Descer pela estrada de Último Fogo até a Feira do Degelo e saber quando o trenó dos guardas sobe.', 'Voltar ao Degredo Branco e resolver o que fazer com os mortos das celas.', 'Estar no Degredo Branco quando o sargento fizer a contagem.']
});

C.cena('l_degredo', {
  t: 'O Muro de Frio',
  nos: {
    ini: {
      txt: [
        'Não há muro, não há portão, não há sentinela. Só a planície branca e, no meio dela, umas quarenta celas de gelo em fileira, construídas a mão, bloco por bloco, pelos próprios presos. Uma fogueira de turfa no meio. Fumaça fina. Gente encolhida em volta, de marca de Ferro no peito e trapos por cima.',
        'O frio é o muro. Quem foge, morre antes do passo do sul. Quem fica, espera a primavera, quando os guardas sobem com o trenó das rações e contam quantos sobraram.',
        'Um homem magro de óculos remendados com barbante vem receber {voces} com um caderno debaixo do braço. Lothar Kessel, ex-escrivão do Tribunal de Brasa, degredado por um erro de soma. Aqui ele é o Contador. — Visitantes. Não temos comida para vocês. Temos um problema.',
        'Atrás dele, uma mulher tenta arrancar a porta de gelo de uma cela com as unhas. Dentro, de pé, encostado na parede, está um homem morto há semanas, de olhos fechados e geada na barba. — É o meu marido — diz Irma Stahl, sem parar de cavar. — Eu quero enterrar. Eles não deixam.'
      ],
      fx: [{ flag: 'l_c_degredo' }, { descobre: 'm2_trincheira' }],
      op: [
        { t: 'Ouvir o problema do Contador', cena: 'l_degredo_contador' },
        { t: 'Ajudar Irma a tirar o marido da cela', ir: 'irma' },
        { t: 'Perguntar pelo passo do sul, por onde se foge', ir: 'passo' },
        { t: 'Ir embora, que aqui não há nada para ninguém', fim: true }
      ]
    },
    irma: {
      txt: [
        'O gelo da porta é duro, mas cede. O marido de Irma sai rígido como uma tábua. Ela o deita na neve e fecha o casaco dele até o queixo. Os outros degredados olham sem ajudar. Lothar fecha o caderno com um suspiro.',
        '— Agora são trinta e nove — diz. — Na contagem da primavera, o sargento vê trinta e nove, e o trenó desce com ração para trinta e nove. Esse morto em pé dava comida para alguém. Sabe para quem? Para ela.'
      ],
      fx: [{ flag: 'l_degredo_irma' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Ajudar Irma a queimar o corpo, para que não levante', fx: [{ trevas: -1, em: 'escolher' }], ir: 'queima' },
        { t: 'Ouvir o problema do Contador agora', cena: 'l_degredo_contador' },
        { t: 'Ir embora deixando os dois discutindo', fim: true }
      ]
    },
    queima: {
      txt: [
        'Usam a turfa da reserva comum. Ninguém protesta em voz alta. O fogo sobe torto no vento e Irma fica de pé diante dele, sem chorar, até não haver mais nada para ver. Depois volta para a fogueira e senta no lugar de sempre.',
        '— Ele levantava — diz, para Lothar. — Você sabe que levantava. Já tem três deles batendo na parede de noite.'
      ],
      op: [
        { t: 'Perguntar ao Contador sobre os que batem na parede', cena: 'l_degredo_contador' },
        { t: 'Partir antes da noite', fim: true }
      ]
    },
    passo: {
      txt: [
        'Um velho de mãos sem dedos aponta para o sul, onde a planície sobe até um corte escuro entre os morros. — Um dia de caminhada. Do outro lado tem uma trincheira velha da guerra, onde moram desertores. Eles aceitam qualquer um que não volte para a linha. — Ri, e o riso vira tosse. — O difícil é o dia de caminhada.'
      ],
      op: [
        { t: 'Ouvir o problema do Contador', cena: 'l_degredo_contador' },
        { t: 'Agradecer e partir', fim: true }
      ]
    }
  }
});
C.chegada('m2_degredo', { cena: 'l_degredo', uma: 1 });

C.cena('l_degredo_contador', {
  t: 'O Caderno do Contador',
  nos: {
    ini: {
      txt: [
        'Lothar leva {voces} pela fileira de celas e abre o caderno. Quarenta nomes. Ao lado de seis deles, uma cruzinha a lápis, bem pequena. — Seis mortos desde o outono. Estão nas celas, em pé, congelados. Na contagem, o sargento passa, olha pela porta, vê um homem de pé, risca o nome como vivo. Ração para quarenta.',
        '— Não é roubo. É soma. Com ração para trinta e quatro, morrem mais seis até o verão. — Ele fecha o caderno. — O problema é que os mortos começaram a bater nas paredes de noite. E o trenó dos guardas está para subir. Eu não sei quando.',
        '— Desçam até a Feira do Degelo, pela estrada de Último Fogo. O trenó para lá antes de subir. Descubram o dia. É só isso que eu peço. O resto a gente resolve.'
      ],
      op: [
        { t: 'Aceitar e descer até a Feira do Degelo', fx: [{ missao: 'l_m_degredo', etapa: 0 }, { descobre: 'm2_feira_degelo' }], ir: 'aceito' },
        { t: 'Dizer que vão contar a verdade ao sargento, se o encontrarem', ir: 'ameaca' },
        { t: 'Recusar', fim: true }
      ]
    },
    aceito: {
      txt: [
        'Lothar anota alguma coisa no caderno, pequena, ao lado dos nomes de {voces}: uma cruzinha diferente, que ele não explica. — Vão pelo sul até Último Fogo e de lá a leste. O sargento se chama Edmund Frey. Bebe. Gosta de conversar. Não gosta de mim.'
      ],
      op: [
        { t: 'Partir já', fim: true },
        { t: 'Perguntar o que significa a cruzinha', ir: 'cruz' }
      ]
    },
    cruz: {
      txt: [
        '— Quer dizer que vocês prometeram — diz Lothar. — No Tribunal eu marcava assim quem fazia juramento. A marca no peito queimava se a pessoa mentisse. A minha queima até hoje, por causa de uma soma. — Ele dá de ombros. — Aqui, ninguém queima. Eu só anoto.'
      ],
      op: [
        { t: 'Partir', fim: true },
        { t: 'Dizer a ele que a cruzinha é desnecessária', fim: true }
      ]
    },
    ameaca: {
      txt: [
        'Lothar não se assusta. Só parece mais cansado. — Contem. O sargento vai cortar seis rações e mandar o resto de nós carregar os mortos até a primavera seguinte. E vai me levar de volta para Ferrumgard, para a forca, por fraude na contagem. — Ele limpa os óculos no casaco. — Talvez seja justo. Eu era escrivão. Sei o que é justo. Não sei se é bom.'
      ],
      op: [
        { t: 'Mudar de ideia e aceitar ajudar', fx: [{ missao: 'l_m_degredo', etapa: 0 }, { descobre: 'm2_feira_degelo' }], ir: 'aceito' },
        { t: 'Ir embora sem prometer nada', fim: true }
      ]
    }
  }
});
C.acao('m2_degredo', { t: 'Falar com o Contador sobre a contagem', cena: 'l_degredo_contador', missao: 'l_m_degredo', ico: 'fala',
  se: [{ flag: 'l_c_degredo' }, { missao: 'l_m_degredo', estado: 'nova' }] });

C.cena('l_degredo_treno', {
  t: 'O Trenó das Rações',
  nos: {
    ini: {
      txt: [
        'O trenó de Ferro está parado atrás das tendas da feira, carregado de sacos de cevada e barris de toucinho, com quatro cavalos de pelo comprido cobertos de geada. Os guardas bebem na tenda grande. O sargento Edmund Frey é um homem vermelho de nariz quebrado, que ri alto e paga rodada para quem ouvir as histórias dele.',
        '— O Degredo? — Ele bate na mesa. — Subo em três dias. Conto os bichos, deixo a ração, desço antes de congelar o bigode. Aquele escrivão de óculos acha que eu não sei contar. Eu conto. Conto até os mortos, se eles estiverem de pé.'
      ],
      op: [
        { t: 'Beber com o sargento e descobrir o que ele sabe', teste: { per: 'intuicao', cd: 13 }, ok: 'sabe', falha: 'nao_sabe' },
        { t: 'Oferecer ouro para ele não olhar dentro das celas', se: { ouro: 40 }, mostrar: 'Falta ouro: quarenta peças.', fx: [{ ouro: -40 }], ir: 'comprado' },
        { t: 'Contar ao sargento sobre os mortos nas celas', ir: 'contou' },
        { t: 'Sair da tenda com a informação que já tem', fx: [{ missao: 'l_m_degredo', etapa: 1 }], ir: 'saida' }
      ]
    },
    sabe: {
      txt: [
        'Na quarta caneca, Frey baixa a voz. — Eu sei que tem morto em pé lá em cima. Sempre tem. Todo escrivão acha que inventou isso. — Ele sorri, torto. — Eu deixo passar dois ou três. Seis é demais. Se eu vir seis, levo o escrivão para a forca e a ração desce cortada. Ordem é ordem.'
      ],
      fx: [{ missao: 'l_m_degredo', etapa: 1 }, { flag: 'l_degredo_frey_sabe' }, { xp: 150 }],
      op: [
        { t: 'Agradecer a bebida e voltar ao Degredo', fim: true },
        { t: 'Pagar mais uma rodada, para o sargento lembrar de quem foi gentil', fx: [{ ouro: -2 }], fim: true },
        { t: 'Oferecer ouro para que ele não conte nenhum', se: { ouro: 40 }, mostrar: 'Falta ouro: quarenta peças.', fx: [{ ouro: -40 }], ir: 'comprado' }
      ]
    },
    nao_sabe: {
      txt: [
        'Frey conta três histórias de inverno, todas com ele de herói, e não diz mais nada que preste. No fim, dá um tapa nas costas de {lider}. — Três dias. Diz ao escrivão para pentear o cabelo dos mortos.'
      ],
      fx: [{ missao: 'l_m_degredo', etapa: 1 }],
      op: [
        { t: 'Voltar ao Degredo', fim: true },
        { t: 'Perguntar aos guardas da tenda o que o sargento não contou', fim: true },
        { t: 'Oferecer ouro para ele não olhar dentro das celas', se: { ouro: 40 }, mostrar: 'Falta ouro: quarenta peças.', fx: [{ ouro: -40 }], ir: 'comprado' }
      ]
    },
    comprado: {
      txt: [
        'Frey pesa as moedas na mão, conta duas vezes e guarda no peito, por baixo do casaco, onde fica a marca do Juramento. — Isso é presente — diz. — Juramento eu não faço por dinheiro. Mas eu tenho vista ruim no frio. Todo mundo sabe.'
      ],
      fx: [{ missao: 'l_m_degredo', etapa: 1 }, { flag: 'l_degredo_frey_comprado' }],
      op: [
        { t: 'Voltar ao Degredo com a notícia', fim: true },
        { t: 'Avisar que, se ele mentir, o Degredo inteiro vai saber', fim: true }
      ]
    },
    contou: {
      txt: [
        'Frey escuta tudo sem rir. Depois se levanta, devagar, e põe a mão no ombro de {lider}. — Obrigado. O Império agradece. — Chama os guardas da tenda. — Subimos amanhã, então. Com corda para o escrivão.'
      ],
      fx: [{ missao: 'l_m_degredo', etapa: 1 }, { flag: 'l_degredo_frey_avisado' }, { rep: 'ferro', v: 1 }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Voltar ao Degredo antes deles', fim: true },
        { t: 'Ficar bebendo na feira', fim: true }
      ]
    },
    saida: {
      txt: [
        'Três dias, disse o sargento, e todo mundo na tenda ouviu. Do lado de fora, os cavalos do trenó batem as patas na neve, e a cevada nos sacos dá para quarenta homens até o verão. Ou para trinta e quatro, com folga.'
      ],
      op: [
        { t: 'Voltar ao Degredo', fim: true },
        { t: 'Descansar uma noite na feira antes', fim: true }
      ]
    }
  }
});
C.acao('m2_feira_degelo', { t: 'Procurar o trenó dos guardas do Degredo', cena: 'l_degredo_treno', missao: 'l_m_degredo', ico: 'olho', se: { missao: 'l_m_degredo', etapa: 0 } });

C.cena('l_degredo_noite', {
  t: 'Os que Batem na Parede',
  nos: {
    ini: {
      txt: [
        'À noite, no Degredo, os vivos dormem amontoados em volta da fogueira, e nas celas dos fundos os mortos batem. Um baque, depois outro, devagar, como quem bate numa porta de vizinho. O gelo das portas já está rachado.',
        'Lothar está acordado, com o caderno no colo. — Se eles saírem antes da contagem, não tem conta que esconda — diz. — Se a gente queimar, vão faltar seis. Se ficar, eles saem. — Irma, do outro lado do fogo, não dorme também.'
      ],
      op: [
        { t: 'Abrir as celas e acabar com eles de uma vez', luta: { inim: [['l_degredado', 5]], ok: 'mortos', fuga: 'fuga' } },
        { t: 'Reforçar as portas com gelo novo até a contagem', teste: { per: 'atletismo', cd: 14, quem: 'grupo' }, ok: 'reforco', falha: 'rompem' },
        { t: 'Queimar as celas com a turfa da reserva', fx: [{ flag: 'l_degredo_queimou' }], ir: 'queimar' }
      ]
    },
    rompem: {
      txt: [
        'Os blocos novos ainda estão moles quando a primeira porta cai. O morto que sai tem geada nos olhos e anda como quem sabe o caminho da fogueira. Atrás dele, os outros.'
      ],
      op: [
        { t: 'Lutar', luta: { inim: [['l_degredado', 5]], ok: 'mortos', fuga: 'fuga' } },
        { t: 'Correr com os vivos para longe do fogo', ir: 'fuga' }
      ]
    },
    mortos: {
      txt: [
        'Os mortos caem na neve e não levantam mais. São seis corpos duros, que até ontem eram seis rações. Lothar risca as seis cruzinhas a lápis, devagar, transformando-as em cruzes inteiras. — Agora não tem mais o que esconder — diz. — Só o que dizer.'
      ],
      fx: [{ missao: 'l_m_degredo', etapa: 2 }, { flag: 'l_degredo_seis_mortos' }, { xp: 200 }],
      op: [
        { t: 'Esperar a contagem', fim: true },
        { t: 'Ajudar a enterrar os seis na neve', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    reforco: {
      txt: [
        'Blocos novos, água jogada por cima, mais blocos. As batidas ficam abafadas, longe, e depois de um tempo param. Os seis continuam de pé nas celas, de olhos fechados, prontos para a contagem. Lothar agradece com um aceno e não dorme o resto da noite.'
      ],
      fx: [{ missao: 'l_m_degredo', etapa: 2 }, { flag: 'l_degredo_seis_de_pe' }, { xp: 200 }],
      op: [
        { t: 'Esperar a contagem', fim: true },
        { t: 'Ficar de vigia nas celas até de manhã', fim: true }
      ]
    },
    queimar: {
      txt: [
        'A turfa da reserva pega devagar, e o gelo das celas derrete por dentro, chiando. As batidas param uma a uma. De manhã, sobram seis montes de cinza molhada e quarenta pessoas sem combustível para o resto do inverno. Ninguém reclama em voz alta.',
        'Irma é a primeira a ir buscar lenha de arbusto no meio da neve, sozinha.'
      ],
      fx: [{ missao: 'l_m_degredo', etapa: 2 }, { flag: 'l_degredo_seis_mortos' }, { xp: 200 }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Ajudar Irma com a lenha', fim: true },
        { t: 'Esperar a contagem perto do fogo que sobrou', fim: true }
      ]
    },
    fuga: {
      txt: [
        'Os vivos correm para a neve com o que conseguem carregar, e os mortos ficam com a fogueira. Ao amanhecer, eles voltam para as celas sozinhos, um por um, e ficam de pé, como se soubessem que é dia de contagem.'
      ],
      fx: [{ missao: 'l_m_degredo', etapa: 2 }, { flag: 'l_degredo_seis_de_pe' }],
      op: [
        { t: 'Voltar ao acampamento com os vivos', fim: true },
        { t: 'Esperar a contagem de longe', fim: true }
      ]
    }
  }
});
C.acao('m2_degredo', { t: 'Passar a noite no Degredo, perto das celas que batem', cena: 'l_degredo_noite', missao: 'l_m_degredo', ico: 'caveira', se: { missao: 'l_m_degredo', etapa: 1 } });

C.cena('l_degredo_contagem', {
  t: 'A Contagem',
  nos: {
    ini: {
      txt: [
        'O trenó sobe a planície com os quatro cavalos soltando fumaça pelo nariz. O sargento Frey desce com o livro de registro, seguido de dois juramentados de capa branca. Os degredados formam fila diante das celas, de peito à mostra, para a marca ser conferida.',
        '— Quarenta — diz Frey, abrindo o livro. — Vamos ver quantos de vocês o frio quis. — E começa a andar pela fila, devagar, contando em voz alta.'
      ],
      extra: [
        { se: { flag: 'l_degredo_frey_comprado' }, txt: 'Quando passa por {voces}, Frey pisca um olho. Vista ruim no frio.' },
        { se: { flag: 'l_degredo_frey_avisado' }, txt: 'Os juramentados trouxeram corda. Frey não olha para {voces}.' },
        { se: { flag: 'l_degredo_seis_mortos' }, txt: 'Seis celas estão vazias. Não há como esconder isso.' }
      ],
      op: [
        { t: 'Responder pelos mortos, cela por cela', se: { flag: 'l_degredo_seis_de_pe' }, teste: { per: 'enganacao', cd: 15 }, ok: 'mentira_ok', falha: 'mentira_falha' },
        { t: 'Lembrar ao sargento do presente que ele recebeu', se: { flag: 'l_degredo_frey_comprado' }, ir: 'mentira_ok' },
        { t: 'Contar a verdade e pedir que não cortem a ração', teste: { per: 'persuasao', cd: 15 }, ok: 'verdade_ok', falha: 'verdade_falha' },
        { t: 'Ficar entre os juramentados e o Contador', luta: { inim: [['juramentado', 2]], ok: 'luta', fuga: 'verdade_falha' } },
        { t: 'Deixar a contagem seguir sem dizer nada', ir: 'verdade_falha' }
      ]
    },
    mentira_ok: {
      txt: [
        'Frey olha dentro da primeira cela do fundo, vê um homem de pé com geada na barba, e risca o nome como vivo. Olha a segunda. Risca. Na sexta, para um pouco mais, e depois risca também. — Quarenta — diz, fechando o livro. — Gente resistente, esses.',
        'Os sacos de cevada descem do trenó. Lothar não respira até o trenó sumir na planície. Depois tira os óculos, limpa no casaco, e chora, sem barulho, pela primeira vez desde que chegou.'
      ],
      fx: [{ missao: 'l_m_degredo', fim: 'concluida' }, { xp: 600 }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { flag: 'l_degredo_racao_inteira' }],
      op: [
        { t: 'Aceitar a parte de toucinho que os degredados oferecem', fx: [{ item: 'racao', q: 3 }], fim: true },
        { t: 'Recusar a comida, que é deles', fx: [{ trevas: -1, em: 'todos' }], fim: true }
      ]
    },
    mentira_falha: {
      txt: [
        'Frey enfia a mão dentro da cela e toca o rosto do homem de pé. Tira a mão depressa, como de uma panela. — Frio como pedra. — Olha a próxima. A próxima. Na sexta, fecha o livro com força. — Escrivão.'
      ],
      op: [
        { t: 'Contar a verdade e pedir clemência', teste: { per: 'persuasao', cd: 16 }, ok: 'verdade_ok', falha: 'verdade_falha' },
        { t: 'Ficar entre os juramentados e o Contador', luta: { inim: [['juramentado', 2]], ok: 'luta', fuga: 'verdade_falha' } },
        { t: 'Deixar que levem Lothar', ir: 'verdade_falha' }
      ]
    },
    verdade_ok: {
      txt: [
        'Frey escuta, coçando o nariz quebrado. Olha a fila, olha as celas, olha o trenó. — Seis mortos em um inverno é pouco, para o Degredo — diz por fim. — Vou escrever que morreram na semana passada. A ração deste ano já estava calculada. Ano que vem, desce para trinta e quatro.',
        'Não leva Lothar. Talvez pelo pedido, talvez porque está frio demais para enforcar alguém. Ninguém pergunta.'
      ],
      fx: [{ missao: 'l_m_degredo', fim: 'concluida' }, { xp: 500 }, { rep: 'povo', v: 1 }, { flag: 'l_degredo_clemencia' }],
      op: [
        { t: 'Agradecer ao sargento', fim: true },
        { t: 'Ajudar a descarregar o trenó', fim: true }
      ]
    },
    verdade_falha: {
      txt: [
        'Frey fecha o livro e faz um sinal. Os juramentados pegam Lothar pelos braços, sem pressa, e ele não resiste; só entrega o caderno a Irma antes de subir no trenó. A ração desce cortada: trinta e quatro sacos onde deviam estar quarenta.',
        '— Ordem é ordem — diz Frey, para {voces}, quase se desculpando. E desce a planície.'
      ],
      fx: [{ missao: 'l_m_degredo', fim: 'falhou' }, { xp: 300 }, { rep: 'ferro', v: 1 }, { flag: 'l_degredo_lothar_levado' }],
      op: [
        { t: 'Ficar com Irma, que agora tem o caderno', fim: true },
        { t: 'Ir embora pelo passo do sul', fim: true }
      ]
    },
    luta: {
      txt: [
        'Os juramentados caem na neve, e a marca no peito deles fumega no frio. Frey levanta as mãos, sem espada, branco como a planície. — Vocês sabem o que fizeram? — diz. — Agora todos aqui vão para a forca. Todos.',
        'Os degredados não esperam ele terminar. Pegam os sacos do trenó, os cavalos, as capas dos mortos, e vão para o sul, para o passo, para a trincheira dos desertores. Lothar vai por último, com o caderno.'
      ],
      fx: [{ missao: 'l_m_degredo', fim: 'concluida' }, { xp: 500 }, { rep: 'ferro', v: -2 }, { rep: 'povo', v: 2 }, { flag: 'l_degredo_fuga_sul' }, { descobre: 'm2_trincheira' }],
      op: [
        { t: 'Deixar Frey ir embora a pé', fim: true },
        { t: 'Amarrar Frey numa cela de gelo, para a primavera contar ele', fx: [{ trevas: 1, em: 'escolher' }], fim: true },
        { t: 'Ir com os degredados até o passo', fim: true }
      ]
    }
  }
});
C.acao('m2_degredo', { t: 'Esperar o trenó dos guardas para a contagem', cena: 'l_degredo_contagem', missao: 'l_m_degredo', ico: 'coroa', se: { missao: 'l_m_degredo', etapa: 2 } });
C.rumor({ reg: ['ermo_branco', 'durnhal'], txt: 'O Império manda para o Degredo Branco, a leste de Último Fogo, quem não merece a forca. Lá não tem muro. Os presos fazem as celas de gelo com as próprias mãos e os guardas só sobem na primavera, para contar.', descobre: 'm2_degredo' });
C.rumor({ reg: 'ermo_branco', txt: 'Dizem que no Degredo Branco os presos deixam os mortos de pé nas celas para o sargento contar como vivos e mandar mais ração. Dizem também que os mortos já estão cansados de ficar de pé.', se: [{ flag: 'l_c_degredo' }, { missao: 'l_m_degredo', estado: 'nova' }] });

/* ---------- Feira do Degelo ---------- */
C.cena('l_feira_degelo', {
  t: 'O que o Frio Leva',
  nos: {
    ini: {
      txt: [
        'O lago está duro e branco, e a feira dorme em volta dele: tendas de couro meio enterradas na neve, trenós virados, um mastro com bandeiras de lã que o vento rasgou em fitas. Faltam meses para os três dias de degelo. Os que ficaram moram aqui assim mesmo, em volta de um fogo comum que nunca apaga.',
        'Quem cuida do fogo é Ingrid Sal-de-Pedra, uma mulher seca de olhos de gelo sujo. Ela dá a {voces} um lugar no círculo, uma caneca de caldo de peixe salgado e a notícia do dia: o mercador Ketil Cinza-Fria morreu ontem à noite na tenda dele, com o fogareiro apagado e as mercadorias todas em volta.',
        '— A lei do Ermo é velha — diz Ingrid. — O que o frio leva, o fogo herda. As coisas de Ketil são do fogo, quer dizer, de todos nós que mantemos o fogo. Vamos dividir.',
        'Do outro lado do círculo, uma moça de quinze anos, Ragna, aprendiz de Ketil, se levanta. — Ele prometeu tudo para mim. Prometeu na frente de vocês, no outono. Vocês lembram. — Ninguém no círculo lembra em voz alta.'
      ],
      fx: [{ flag: 'l_c_feira_degelo' }, { descobre: 'm2_ponte_gelo' }],
      op: [
        { t: 'Falar a favor de Ragna diante do fogo', teste: { per: 'persuasao', cd: 13 }, ok: 'ragna_ok', falha: 'ragna_falha' },
        { t: 'Respeitar a lei do Ermo e aceitar a divisão', ir: 'lei' },
        { t: 'Entrar na tenda de Ketil à noite, para ver se ele deixou alguma coisa escrita', ir: 'tenda' },
        { t: 'Ficar fora disso e só esquentar as mãos', fim: true }
      ]
    },
    ragna_ok: {
      txt: [
        '{ator} lembra ao círculo o que todo mundo do norte sabe: palavra dada perto do fogo vale tanto quanto a lei, porque foi o fogo que ouviu. Ingrid fica calada muito tempo, mexendo as brasas com um pau. Depois cospe no fogo, o jeito do Ermo de dar razão a alguém.',
        '— É dela, então. — Ragna não agradece em voz alta. Mais tarde, deixa ao lado das coisas de {voces} dois frascos da mercadoria de Ketil e um pedaço de pano com um desenho a carvão: uma ponte de gelo, a leste. — Ele queria atravessar na primavera. Eu vou no lugar dele.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { item: 'pocao', q: 2 }, { flag: 'l_feira_ragna' }],
      op: [
        { t: 'Desejar a ela boa travessia', fim: true },
        { t: 'Avisar que a ponte de gelo cobra de quem cai', fim: true }
      ]
    },
    ragna_falha: {
      txt: [
        'As palavras de {ator} batem no círculo e voltam. Um velho de barba congelada responde sem levantar os olhos: — Promessa de morto não aquece ninguém. — Os outros concordam, um por um, com a cabeça. Ragna senta de novo, de punhos fechados, e fica olhando a tenda do mestre a noite inteira.'
      ],
      op: [
        { t: 'Entrar na tenda de Ketil à noite', ir: 'tenda' },
        { t: 'Aceitar a divisão', ir: 'lei' }
      ]
    },
    lei: {
      txt: [
        'A divisão é feita de manhã, diante do fogo, com Ingrid apontando. Peles para uns, sal para outros, ferramentas para quem tem filho. A {voces}, como estrangeiros que comeram do caldo, cabe uma parte pequena, em moeda. Ragna recebe o que sobra: um casaco velho de Ketil.',
        'Ela veste o casaco sem dizer nada e sai da feira pela trilha do leste, sozinha, a pé.'
      ],
      fx: [{ ouro: 25 }],
      op: [
        { t: 'Ir atrás de Ragna com alguma comida', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Guardar a parte e ficar no fogo', fim: true }
      ]
    },
    tenda: {
      txt: [
        'A tenda de Ketil é escura e fria como um poço. O mercador está sentado no meio das mercadorias, de pernas cruzadas, com a mão direita fechada contra o peito, segurando alguma coisa. Tem geada nas pestanas.',
        'Quando {voces} se aproxima{m}, ele levanta a cabeça.'
      ],
      op: [
        { t: 'Lutar com o morto', luta: { inim: [['l_degredado', 1], ['espectro', 1]], ok: 'testamento', fuga: 'fugiu' } },
        { t: 'Falar com ele, devagar, como se fala com um velho', teste: { per: 'religiao', cd: 14 }, ok: 'conversa', falha: 'fugiu' }
      ]
    },
    conversa: {
      txt: [
        'Ketil não ataca. Fica olhando para {voces} com os olhos brancos, e a mão fechada no peito treme. Quando {ator} diz o nome de Ragna, a mão se abre sozinha. Dentro há um papel dobrado. Depois o mercador abaixa a cabeça e não se mexe mais, como quem terminou um último serviço.'
      ],
      fx: [{ xp: 150 }],
      op: [
        { t: 'Ler o papel', ir: 'testamento' },
        { t: 'Levar o papel fechado para o fogo', ir: 'testamento' }
      ]
    },
    testamento: {
      txt: [
        'É um testamento, escrito com letra torta e tinta congelada: Tudo o que é meu é de Ragna, que aprendeu a contar melhor do que eu. Ketil Cinza-Fria, diante do fogo. Na manhã seguinte, Ingrid lê o papel em voz alta para o círculo, e ninguém discute com um papel que o fogo ouviu.',
        'Ragna arruma as mercadorias num trenó pequeno. Antes de partir para o leste, rumo à ponte de gelo, deixa com {voces} dois frascos e um aceno de cabeça.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { item: 'pocao', q: 2 }, { flag: 'l_feira_ragna' }],
      op: [
        { t: 'Ajudar a empurrar o trenó até a trilha', fim: true },
        { t: 'Ficar no fogo e ver o lago dormir', fim: true }
      ]
    },
    fugiu: {
      txt: [
        'O morto se levanta, devagar, e a saída da tenda vira uma corrida aos tropeços na neve. Lá fora, Ingrid já está de pé com um tição na mão. — Eu falei que o frio leva. — Ela mesma entra na tenda com o fogo, e quando sai, Ketil queimou, as mercadorias queimaram, e o fogo herdou tudo, como diz a lei.'
      ],
      op: [
        { t: 'Consolar Ragna, que viu tudo', fim: true },
        { t: 'Voltar para o círculo, calado{s}', fim: true }
      ]
    }
  }
});
C.chegada('m2_feira_degelo', { cena: 'l_feira_degelo', uma: 1 });
C.rumor({ reg: 'ermo_branco', txt: 'A leste de Último Fogo tem um lago que derrete três dias por ano. Nesses três dias, o norte inteiro vai lá fazer feira. No resto do ano, fica quem não tem para onde ir, em volta de um fogo que é de todos.', descobre: 'm2_feira_degelo' });

/* ---------- Ponte de Gelo ---------- */
C.cena('l_ponte_gelo', {
  t: 'A Mão no Gelo',
  nos: {
    ini: {
      txt: [
        'A fenda corta a planície como um golpe de machado, funda, azul, sem fundo à vista. A ponte que a atravessa é de gelo grosso e transparente, e por baixo dela, presos à face de baixo como moscas num vidro, há gente. Braços estendidos, dedos agarrados nas bordas, rostos virados para cima. Quanto mais antigos, mais fundos dentro do gelo.',
        'No meio da ponte, uma corda de couro desce pela borda. Na ponta dela, pendurada sobre o abismo, uma mulher de capuz raspa o gelo com uma faca, tentando alcançar uma mão de homem que aparece logo abaixo da superfície. A corda range. O nó em volta da estaca já escorregou duas vezes.',
        '— É o meu pai! — grita ela, sem olhar para cima. — Caiu faz dois invernos. Eu só quero o anel dele. Só a mão, para enterrar!'
      ],
      fx: [{ flag: 'l_c_ponte_gelo' }, { descobre: 'm2_sono_frio' }, { descobre: 'm2_cova_elfo' }],
      op: [
        { t: 'Segurar a corda e puxar a mulher para cima', teste: { per: 'atletismo', cd: 14, quem: 'melhor' }, ok: 'puxou', falha: 'escorregou' },
        { t: 'Descer pela corda no lugar dela e soltar a mão', teste: { sv: 'des', cd: 14 }, ok: 'desceu', falha: 'preso', falhaFx: [{ dano: '3d6', t: 'frio' }] },
        { t: 'Firmar a estaca e deixar que ela termine sozinha', ir: 'sozinha' },
        { t: 'Atravessar a ponte sem olhar para baixo', fim: true }
      ]
    },
    puxou: {
      txt: [
        'A corda queima as mãos de {ator}, mas sobe. A mulher chega à borda ofegante, de faca na mão e sem o anel. Chama-se Eyra Mão-Branca. Olha a fenda por muito tempo. — Ele ainda está lá — diz. — No ano que vem ele vai estar mais fundo.',
        'Ela aponta a leste, onde uma torre baixa aparece entre a neve. — Os monges do Sono Frio dizem que sabem tirar gente do gelo. Nunca quis pedir. Eles cobram em sono.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Oferecer-se para descer e buscar o anel', teste: { sv: 'des', cd: 14 }, ok: 'desceu', falha: 'preso', falhaFx: [{ dano: '3d6', t: 'frio' }] },
        { t: 'Dizer a ela que deixe o pai em paz', fim: true },
        { t: 'Levá-la para longe da borda', fim: true }
      ]
    },
    escorregou: {
      txt: [
        'O nó escorrega de novo, e dessa vez não para. {ator} se joga em cima da corda e segura, com os braços estalando, e a mulher sobe aos trancos até a borda. Chegam os dois inteiros. As mãos de {ator} ficaram coladas no couro gelado, e soltá-las custa pele.'
      ],
      fx: [{ dano: '2d6', t: 'frio', em: 'ator' }, { xp: 150 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Perguntar o nome dela', ir: 'puxou' },
        { t: 'Mandar ela ir embora daqui antes que tente de novo', fim: true }
      ]
    },
    desceu: {
      txt: [
        'Lá embaixo o frio não é de ar: é de dentro do gelo, e sobe pelos ossos. A mão do pai de Eyra está a um palmo da superfície, com os dedos abertos e um anel de ferro no dedo do meio. {ator} raspa, raspa, e o gelo cede em lascas. O anel sai com a pele junto, mas sai.',
        'Quando {ator} sobe, Eyra segura o anel com as duas mãos, como um passarinho. Não chora. No Ermo, lágrima congela no rosto e corta.'
      ],
      fx: [{ xp: 300 }, { rep: 'povo', v: 1 }, { flag: 'l_ponte_gelo_anel' }],
      op: [
        { t: 'Ajudá-la a enterrar o anel na neve, ao lado da ponte', fim: true },
        { t: 'Olhar para baixo uma última vez', fim: true }
      ]
    },
    preso: {
      txt: [
        'O gelo morde. A perna de {ator} encosta na face de baixo da ponte e gruda, como língua em ferro no inverno, e a ponte parece puxar, devagar, querendo mais. Eyra grita lá de cima. Os outros puxam a corda com tudo.',
        'Sai. Sem a bota, com a canela branca de frio, mas sai. O anel ficou onde estava.'
      ],
      op: [
        { t: 'Tentar de novo, já que está aqui', teste: { sv: 'con', cd: 13 }, ok: 'desceu', falha: 'desiste', falhaFx: [{ dano: '2d6', t: 'frio' }] },
        { t: 'Desistir e subir de vez', ir: 'desiste' }
      ]
    },
    desiste: {
      txt: [
        'Eyra ajuda a esfregar a perna de {ator} com neve, que é o jeito do Ermo de devolver o sangue. — Chega — diz. — Ele não vai querer outro lá embaixo com ele. — Ela recolhe a corda e enrola devagar.'
      ],
      op: [
        { t: 'Atravessar a ponte com ela', fim: true },
        { t: 'Acompanhá-la de volta à feira', fim: true }
      ]
    },
    sozinha: {
      txt: [
        'Com a estaca firme, Eyra raspa até alcançar o anel e o arranca, rindo e chorando ao mesmo tempo. Quando tenta subir, as botas dela grudaram no gelo de baixo. A ponte engrossa em volta das pernas, devagar, como quem fecha a mão.'
      ],
      op: [
        { t: 'Puxar a corda com toda a força', teste: { per: 'atletismo', cd: 15, quem: 'grupo' }, ok: 'salva', falha: 'salva_cara' },
        { t: 'Descer e quebrar o gelo das botas', teste: { sv: 'des', cd: 14 }, ok: 'salva', falha: 'salva_cara', falhaFx: [{ dano: '3d6', t: 'frio' }] }
      ]
    },
    salva: {
      txt: [
        'O gelo solta as botas com um estalo. Eyra sobe com o anel apertado no punho. Sentada na neve, olha a mão vazia do pai lá embaixo, agora sem anel, e acena para ela, como se acena para alguém que fica no cais.'
      ],
      fx: [{ xp: 250 }, { rep: 'povo', v: 1 }, { flag: 'l_ponte_gelo_anel' }],
      op: [
        { t: 'Atravessar a ponte com ela', fim: true },
        { t: 'Deixá-la sozinha com o anel', fim: true }
      ]
    },
    salva_cara: {
      txt: [
        'Eyra sobe, mas as botas ficam no gelo, e um pedaço do calcanhar com elas. Ela não grita. Aperta o anel no punho e morde o capuz até a dor passar um pouco. A ponte, embaixo, parece um pouco mais grossa.'
      ],
      fx: [{ xp: 200 }, { flag: 'l_ponte_gelo_anel' }],
      op: [
        { t: 'Enfaixar o pé dela e carregá-la', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Dar a ela a sua bota extra e seguir', fim: true }
      ]
    }
  }
});
C.chegada('m2_ponte_gelo', { cena: 'l_ponte_gelo', uma: 1 });
C.rumor({ reg: ['ermo_branco', 'aelvarin'], txt: 'A leste da Feira do Degelo tem uma ponte de gelo que ninguém construiu. Quem cai na fenda congela agarrado por baixo, e a ponte engrossa. Os velhos dizem que no começo ela era um fio.', se: { flag: 'l_c_feira_degelo' }, descobre: 'm2_ponte_gelo' });

/* ---------- Mosteiro do Sono Frio ---------- */
C.cena('l_sono_frio', {
  t: 'O Espelho que Não Embaça',
  nos: {
    ini: {
      txt: [
        'O mosteiro é uma torre baixa de pedra, enterrada até a metade na neve, sem fogo nenhum. Lá dentro, em nichos cavados no gelo da parede, os monges dormem: deitados, de mãos cruzadas, cobertos de geada como pão de açúcar. Alguns dormem há meses. Outros há anos. Os acordados andam entre eles em silêncio, com espelhos pequenos na mão.',
        'Hoje há gente reunida diante do nicho mais antigo. Irmão Halfdan segura um espelho sob o nariz do monge mais velho, Asbjorn, que dorme há nove invernos. O vidro continua limpo. Não embaça.',
        '— Asbjorn foi para o vento — diz o Ancião Ottar, um homem sem cor nenhuma. — É a regra. Levem para fora.',
        'Uma noviça, Gyda, se põe na frente do nicho. — Eu vi a pálpebra dele tremer. Ontem à noite. Eu juro que vi.'
      ],
      fx: [{ flag: 'l_c_sono_frio' }, { descobre: 'm2_minas_brancas' }],
      op: [
        { t: 'Examinar o monge antes que o levem', teste: { per: 'medicina', cd: 14 }, ok: 'vivo', falha: 'duvida' },
        { t: '[Clérigo] Rezar sobre o monge e sentir se ainda há alguém ali', se: { classe: 'clerigo' }, ir: 'vivo' },
        { t: 'Respeitar a regra e ajudar a levar o monge para o vento', ir: 'vento' },
        { t: 'Deixar os monges com os seus mortos e partir', fim: true }
      ]
    },
    vivo: {
      txt: [
        'Há um coração ali dentro. Devagar, devagar demais: uma batida, e depois um tempo comprido, como quem espera alguém atender a porta, e depois outra. Asbjorn não está morto. Está muito longe.',
        'Gyda segura a mão de {voces} com força. O Ancião Ottar não se mexe. — Se está vivo, pode ser acordado — diz. — Mas ninguém aqui quer acordar. Viemos para chegar perto do inverno sem morrer. Ele chegou mais perto que todos.'
      ],
      fx: [{ xp: 200 }],
      op: [
        { t: 'Acordar Asbjorn, aquecendo as mãos e o peito dele', ir: 'acordar' },
        { t: 'Deixar que ele continue dormindo no nicho', ir: 'deixar' }
      ]
    },
    duvida: {
      txt: [
        'Talvez haja uma batida. Talvez seja o gelo estalando. {ator} não consegue ter certeza, e o Ancião Ottar não espera certezas. Dois monges já estão com as mãos no nicho, prontos para erguer o corpo.'
      ],
      op: [
        { t: 'Pedir mais uma noite, por causa da noviça', ir: 'deixar' },
        { t: 'Deixar que o levem para o vento', ir: 'vento' }
      ]
    },
    acordar: {
      txt: [
        'Leva uma hora. Panos aquecidos no corpo de {voces}, mãos esfregadas, respiração na boca dele. De repente Asbjorn inspira, fundo e rouco, como quem sai de dentro da água. Abre os olhos. São azuis e pálidos como o céu do Ermo.',
        'Ele olha os monges, a noviça, {voces}. E diz, com a voz de quem não fala há nove anos: — Ele não tem raiva. Eu achava que tinha. Ele só espera. Tem uma paciência que não acaba nunca.',
        'Depois pede, educado, que o deixem voltar a dormir.'
      ],
      fx: [{ xp: 300 }, { flag: 'l_sono_asbjorn_falou' }],
      op: [
        { t: 'Perguntar de quem ele está falando', ir: 'quem' },
        { t: 'Deixá-lo voltar para o nicho, como pede', ir: 'deixar' },
        { t: 'Mantê-lo acordado e levá-lo para perto do fogo de alguma aldeia', fx: [{ rep: 'igreja', v: 1 }], fim: true }
      ]
    },
    quem: {
      txt: [
        'Asbjorn sorri, cansado, como se a pergunta fosse de criança. — Do frio. De quem mais? — E fecha os olhos. Na manhã seguinte, o espelho embaça de novo sob o nariz dele, devagar, uma vez por hora. Gyda dorme ao lado do nicho, sentada, sem soltar a mão dele.'
      ],
      op: [
        { t: 'Partir antes de ter vontade de deitar num nicho também', fim: true },
        { t: 'Deixar uma oferta para os monges', fx: [{ ouro: -5 }], fim: true }
      ]
    },
    deixar: {
      txt: [
        'O Ancião Ottar inclina a cabeça, aceitando sem concordar. Asbjorn fica no nicho. Gyda passa a noite sentada ao lado dele, com o espelho na mão, e de vez em quando o vidro fica um pouco embaçado, ou parece ficar.',
        'Na hora da partida, um monge velho aponta para o leste: — As Minas Brancas. Lá também tem gente dormindo no gelo. Eles não escolheram.'
      ],
      op: [
        { t: 'Partir em silêncio', fim: true },
        { t: 'Agradecer a Gyda pela teimosia', fim: true }
      ]
    },
    vento: {
      txt: [
        'Os monges carregam Asbjorn para fora, deitado numa tábua, e o deixam na neve, de frente para o norte. O vento cobre o corpo em minutos. Gyda fica na porta até não ver mais nada.',
        'Na manhã seguinte, na hora da partida, o monte de neve onde Asbjorn foi deixado está mais alto do que ontem. E sentado. De rosto voltado para o norte, como quem espera alguém chegar.'
      ],
      fx: [{ trevas: 1, em: 'lider' }],
      op: [
        { t: 'Contar aos monges o que viu', fim: true },
        { t: 'Partir sem olhar de novo', fim: true }
      ]
    }
  }
});
C.chegada('m2_sono_frio', { cena: 'l_sono_frio', uma: 1 });
C.rumor({ reg: 'ermo_branco', txt: 'Do outro lado da Ponte de Gelo tem um mosteiro onde os monges dormem no gelo de propósito, anos a fio, para chegar perto do inverno sem morrer. Medem a respiração deles com espelho. Quem para de embaçar vai para o vento.', se: { flag: 'l_c_ponte_gelo' }, descobre: 'm2_sono_frio' });

/* ---------- Minas Brancas ---------- */
C.cena('l_minas_brancas', {
  t: 'As Picaretas Erguidas',
  nos: {
    ini: {
      txt: [
        'A boca da mina é um arco de pedra com o brasão de Ferro meio comido pelo gelo. Lá dentro, as galerias são de vidro azul. Dentro das paredes, a um palmo da superfície, há homens: de pé, de picareta erguida, de boca aberta num grito que nunca terminou. São dezenas. Alguns têm argola de condenado no pescoço.',
        'Na entrada, um homem de capa de Ferro desenrola um mapa sobre um caixote. Agrimensor Wendel Rask, com ordem escrita do Escrivão-Mor para reabrir as Minas Brancas: o Império precisa de ferro. Atrás dele, três condenados de marca recente no peito empilham lenha e turfa para acender fogueiras nas galerias e derreter o gelo.',
        '— Vocês chegaram em boa hora — diz Rask. — Estes três tremem demais para o serviço. Preciso de gente que não tenha medo de defunto congelado. Pago em moeda do Império.',
        'Um dos condenados, um rapaz chamado Mathis Kolb, olha para {voces} e balança a cabeça, quase sem mexer. Não.'
      ],
      fx: [{ flag: 'l_c_minas_brancas' }],
      op: [
        { t: 'Aceitar e ajudar a acender as fogueiras nas galerias', ir: 'degelo' },
        { t: 'Convencer Rask de que a mina está perdida', teste: { per: 'persuasao', cd: 14 }, ok: 'convenceu', falha: 'teimoso' },
        { t: 'Ajudar os três condenados a sumir na neve enquanto Rask olha o mapa', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'fuga_presos', falha: 'teimoso' },
        { t: 'Entrar nas galerias por conta própria e deixar o agrimensor com o mapa', fim: true }
      ]
    },
    degelo: {
      txt: [
        'As fogueiras pegam devagar, e o gelo das paredes começa a suar. A água escorre pelo chão, primeiro um fio, depois um riacho. Na parede mais próxima, a picareta de um mineiro se solta e cai. Depois a mão que a segurava se mexe.',
        'Mathis larga a lenha e corre. Rask não corre: abre o mapa e marca alguma coisa. — Anotem: veio de ferro na terceira galeria. E mortos.'
      ],
      op: [
        { t: 'Lutar com os mineiros que saem do gelo', luta: { inim: [['l_degredado', 3], ['sepulcral', 1]], ok: 'pago', fuga: 'fugiu' } },
        { t: 'Apagar as fogueiras antes que saiam mais', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'apagou', falha: 'luta_forcada' }
      ]
    },
    luta_forcada: {
      txt: [
        'A água já levou as fogueiras para dentro das galerias e o gelo cede por toda parte. Saem de três em três, com as argolas no pescoço tilintando, e o capataz deles vem atrás, de chicote congelado na mão.'
      ],
      op: [
        { t: 'Lutar', luta: { inim: [['l_degredado', 3], ['sepulcral', 1]], ok: 'pago', fuga: 'fugiu' } },
        { t: 'Correr para fora com os condenados', ir: 'fugiu' }
      ]
    },
    pago: {
      txt: [
        'Os mineiros caem na água de degelo e não levantam. A galeria está aberta, escura, com um veio de ferro brilhando fraco na parede do fundo. Rask enrola o mapa, satisfeito, e paga sem regatear. — O Império agradece. Na primavera vêm cinquenta condenados para cá.',
        'Mathis, na boca da mina, olha a galeria que acabou de ser aberta para ele. Não diz nada.'
      ],
      fx: [{ xp: 300 }, { ouro: 60 }, { rep: 'ferro', v: 1 }, { rep: 'povo', v: -1 }, { flag: 'l_minas_reabertas' }],
      op: [
        { t: 'Guardar o pagamento e partir', fim: true },
        { t: 'Dar a parte do pagamento a Mathis', fx: [{ ouro: -20 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    apagou: {
      txt: [
        'Neve nas fogueiras, turfa espalhada com os pés, e a água para de correr. O gelo volta a endurecer por cima da mão que se mexia. O mineiro na parede fecha a boca, devagar, e fica assim.',
        'Rask olha para {voces} como quem olha um mapa errado. — Isso vai no relatório — diz. Mas não insiste.'
      ],
      fx: [{ xp: 200 }],
      op: [
        { t: 'Convencer Rask a escrever que a mina está perdida', teste: { per: 'persuasao', cd: 12 }, ok: 'convenceu', falha: 'teimoso' },
        { t: 'Ir embora e deixar o relatório com ele', fim: true }
      ]
    },
    convenceu: {
      txt: [
        'Rask escuta, olha as paredes, olha os três condenados tremendo, olha o próprio mapa. Depois escreve, devagar, com a letra limpa dos escrivães de Ferrumgard: Minas Brancas. Gelo nas galerias até a rocha. Inviável. — Assina. — Se me perguntarem, eu nunca vi vocês.',
        'Os três condenados vão descer com ele para Durnhal, para outra mina, ou para a forca. Mas não para esta. Mathis aperta a mão de {lider} antes de ir, com força, o que em Durnhal é quase um juramento.'
      ],
      fx: [{ xp: 250 }, { rep: 'povo', v: 1 }, { flag: 'l_minas_inviavel' }],
      op: [
        { t: 'Acompanhar o grupo até a estrada', fim: true },
        { t: 'Ficar para explorar as galerias sozinho{s}', fim: true }
      ]
    },
    teimoso: {
      txt: [
        'Rask enrola o mapa com força. — Eu tenho ordem escrita. Vocês têm opinião. — Ele mesmo acende a primeira fogueira, na boca da galeria mais funda, e empurra Mathis lá para dentro com a lenha.'
      ],
      op: [
        { t: 'Entrar atrás do rapaz', ir: 'degelo' },
        { t: 'Arrancar Mathis da galeria e enfrentar o agrimensor', teste: { per: 'intimidacao', cd: 14 }, ok: 'convenceu', falha: 'degelo' }
      ]
    },
    fuga_presos: {
      txt: [
        'Enquanto Rask mede a boca da galeria, os três condenados largam a lenha e somem atrás de um monte de neve, guiados por {voces} até uma trilha de pedra que desce para o sul. Mathis se vira uma vez, toca o peito onde fica a marca, e corre.',
        'Quando Rask percebe, já é tarde. Ele fica parado na neve, de mapa na mão. — Três condenados perdidos — diz, para ninguém. — Sabem o que acontece com o agrimensor que perde três condenados?'
      ],
      fx: [{ xp: 250 }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { flag: 'l_minas_presos_soltos' }],
      op: [
        { t: 'Dizer a ele que fuja também', fim: true },
        { t: 'Deixá-lo com a pergunta e partir', fim: true }
      ]
    },
    fugiu: {
      txt: [
        'A boca da mina cospe {voces} para fora, junto com a água e os gritos. Lá dentro, os mineiros soltos ficam parados nas galerias, de picareta erguida, voltando a ser estátuas à medida que o frio volta. Rask está sentado na neve, sem mapa.'
      ],
      op: [
        { t: 'Ajudar o agrimensor a se levantar', fim: true },
        { t: 'Ir embora com os condenados', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});
C.chegada('m2_minas_brancas', { cena: 'l_minas_brancas', uma: 1 });
C.rumor({ reg: ['ermo_branco', 'aelvarin'], txt: 'A leste do Mosteiro do Sono Frio ficam as Minas Brancas, que o Império largou quando o gelo desceu pelas galerias. Os mineiros continuam lá dentro, de picareta erguida. Agora dizem que Ferrumgard quer o ferro de volta.', se: { flag: 'l_c_sono_frio' }, descobre: 'm2_minas_brancas' });
