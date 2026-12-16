/* Crônicas de Vaelmor — os Mártires da Alva (prefixo mr_). Parte 3: Avelã Bétula (Vida) e Estêvão Pedreiro
   (Véu). O comum (itens, dons, monstros, missões, mrFora) está em martires.js. */
'use strict';
C.arquivo('martires');

/* =====================================================================
   AVELÃ BÉTULA (Vida): o parto da vela, a Feira das Estações, o Asilo da Raiz, a Fogueira de Ensinar
   ===================================================================== */
const MR_AVE_VIVO = [{ semFlag: 'mr_avela_morto' }, { semFlag: 'mr_avela_salvo' }, { semFlag: 'mr_avela_preso' }];
const MR_AVE_LACO = [{ flag: 'mr_avela_conhecido' }, { semFlag: 'mr_avela_sinal' }].concat(MR_AVE_VIVO);
const MR_AVE_MORRE = [{ flag: 'mr_avela_morto' }, { flag: 'mr_avela_testemunha' }, { soma: 'mr_mortos', v: 1 }, { soma: 'mr_testemunhos', v: 1 }, { missao: 'mr_avela', etapa: 4 }];

/* --- conhecer: a vela do parto --- */
C.acao('clareira_dizimo', { t: 'Seguir a luz pequena que se acende numa cabana antes do amanhecer', cena: 'mr_avela_parto', se: [{ flag: 'prologo_fim' }, { nivel: 3 }, { semFlag: 'mr_avela_parto' }, { semFlag: 'mr_avela_sinal' }].concat(MR_AVE_VIVO), uma: true, ico: 'olho' });
C.cena('mr_avela_parto', {
  t: 'A Vela da Parteira',
  nos: {
    ini: {
      txt: [
        'Na Clareira do Dízimo, onde fogo é o pior crime e até a comida se come crua ou cozida em pedra de sol, uma luz pequena se acende numa cabana, antes do amanhecer. Uma vela. Lá dentro, uma mulher geme baixo, do jeito das mulheres que não podem gritar para não acordar os Mordomos.',
        'Pela fresta da porta, vocês veem a parteira: moça, de cabelo todo branco, ajoelhada no chão de terra, com a vela num pires ao lado e as mãos já dentro do serviço. Ela canta baixinho uma cantiga de ninar que tem um buraco no meio do refrão, um pedaço que ela não canta, e a mulher deitada canta o buraco, entre um gemido e outro.'
      ],
      extra: [{ se: { flag: 'mr_madrugada' }, txt: 'É a moça de cabelo branco da madrugada da Turfeira, a que enterrou um pedaço de casca na beira do brejo.' }],
      fx: [{ flag: 'mr_avela_parto' }],
      op: [
        { t: 'Vigiar o caminho dos Mordomos enquanto ela trabalha', teste: { per: 'percepcao', cd: 13 }, ok: 'vigia', falha: 'vigia_mal' },
        { t: 'Entrar e oferecer as mãos', teste: { per: 'medicina', cd: 12 }, ok: 'maos', falha: 'maos' },
        { t: 'Apagar a vela, antes que alguém veja', ir: 'apagar' }
      ]
    },
    apagar: {
      txt: 'Vocês mal se mexem e a parteira já diz, sem se virar: — Se apagar, eu não vejo o rosto dele quando chegar. E todo mundo tem direito de ser visto quando chega. — A voz é calma. As mãos também. Ninguém apaga a vela.',
      op: [
        { t: 'Vigiar o caminho, então', teste: { per: 'percepcao', cd: 13 }, ok: 'vigia', falha: 'vigia_mal' },
        { t: 'Entrar e ajudar', ir: 'maos' }
      ]
    },
    vigia: {
      txt: 'Dois caçadores do Dízimo passam na trilha de cima, com laços de cipó e lanterna de vagalume, e vocês os desviam com um galho quebrado do outro lado da clareira. Eles vão atrás do barulho. A vela continua acesa na cabana.',
      fx: [{ soma: 'mr_avela_laco', v: 1 }],
      op: [
        { t: 'Voltar para a porta da cabana', ir: 'nasce' },
        { t: 'Ficar vigiando até o fim', ir: 'nasce' }
      ]
    },
    vigia_mal: {
      txt: 'Vocês não veem os caçadores do Dízimo até a lanterna de vagalume estar quase na porta. A parteira, lá dentro, cobre a vela com a palma da mão. A luz some entre os dedos dela, que ficam vermelhos por dentro. Os caçadores olham, não veem nada e seguem. Ela não tira a mão até eles sumirem.',
      fx: [{ dano: '1d4', t: 'fogo', em: 'lider' }],
      op: [
        { t: 'Entrar e perguntar da mão queimada', ir: 'nasce' },
        { t: 'Esperar na porta, calado', ir: 'nasce' }
      ]
    },
    maos: {
      txt: 'A parteira olha para as mãos de quem entrou, uma vez só, e manda: — Segura aqui. Firme e quente. Não aperta. — E canta. O trabalho é longo e é simples, como são as coisas grandes. Ela cura um rasgo sem seiva nenhuma, só com uma agulha, linha fervida e uma folha amarga.',
      fx: [{ soma: 'mr_avela_laco', v: 1 }],
      op: [
        { t: 'Continuar segurando', ir: 'nasce' },
        { t: 'Cantar o buraco do refrão com a mãe', ir: 'nasce' }
      ]
    },
    nasce: {
      txt: [
        'Nasce um menino. Chora, com vontade. A parteira levanta a vela para ver o rosto dele, primeiro, antes de qualquer outra coisa. Depois sopra a vela, e a cabana fica no escuro, e no escuro ela ri baixinho. — Cabelo preto — diz. — Por enquanto.',
        'Lá fora, enquanto lava as mãos num balde, ela se apresenta. — Avelã Bétula. Parteira da Clareira. Os moços não gostam de mim. — Os moços? — Os elfos. Têm quinhentos anos e se comportam como se tivessem quinze. — Ela enxuga as mãos no avental. Tem vinte e quatro anos, diz. O cabelo branco é do Dízimo: a lista dos Mordomos colhe anos, e os anos saem pelo cabelo primeiro.'
      ],
      fx: [{ flag: 'mr_avela_conhecido' }, { descobre: 'm2_feira_estacoes' }, { descobre: 'm2_asilo_raiz' }, { xp: 40 }, { log: 'Avelã Bétula, parteira da Clareira do Dízimo, acende vela nos partos de madrugada, onde fogo é o pior crime.' }],
      op: [
        { t: 'Perguntar o que ela quer da vida', ir: 'desejo' },
        { t: 'Dizer que ela vai ser queimada por causa da vela', ir: 'vela' }
      ]
    },
    desejo: {
      txt: '— Ver uma criança da Clareira chegar aos vinte anos de cabelo escuro — diz Avelã, sem pensar. — Uma só. Nunca vi. Eu sou a mais moça de cabelo branco da aldeia, e não sou a mais velha de nada. — Ela sorri. — Estou na Feira das Estações quase toda lua, trocando cantiga por erva. Apareçam. Lá os moços não olham para baixo.',
      op: [
        { t: 'Prometer aparecer na Feira', fim: true },
        { t: 'Despedir-se e ir antes do sol', fim: true }
      ]
    },
    vela: {
      txt: '— Vou — diz Avelã, com toda a calma. — Um dia. A fogueira é o único fogo que a lei deixa acender, e eles acendem com gosto. — Ela olha para a cabana escura, onde o menino dorme. — Mas até lá todo mundo que nasce nas minhas mãos vai ser visto quando chegar. Não é pouca coisa.',
      op: [
        { t: 'Dizer que não é pouca coisa', fim: true },
        { t: 'Pedir que ela tome cuidado', fim: true }
      ]
    }
  }
});

/* --- o laço: a Feira das Estações e a cantiga com buraco --- */
C.acao('m2_feira_estacoes', { t: 'Procurar a moça de cabelo branco que troca cantiga por erva', cena: 'mr_avela_feira', se: MR_AVE_LACO.concat([{ semFlag: 'mr_avela_feira' }, { nivel: 3 }]), ico: 'fala' });
C.cena('mr_avela_feira', {
  t: 'Cantiga por Erva',
  nos: {
    ini: {
      txt: [
        'A Feira das Estações acontece debaixo das árvores grandes, em quatro círculos, um para cada estação, e cada barraca vende o que o seu círculo dá. No círculo do outono, sentada num tronco, Avelã troca cantigas por ervas com as velhas que vendem raiz: uma cantiga inteira por um maço de folha amarga, meia cantiga por um punhado de semente.',
        'Ela vê vocês e acena com a mão que não está segurando nada. — Os forasteiros da vela! Sentem. Hoje eu estou rica: troquei o inverno inteiro por casca de salgueiro. — Ela mostra o saco. — Dor de dente de três aldeias.'
      ],
      fx: [{ flag: 'mr_avela_feira' }, { flag: 'mr_avela_vinculo' }, { soma: 'mr_avela_laco', v: 1 }, { missao: 'mr_avela', etapa: 0 }],
      op: [
        { t: 'Perguntar pelo buraco da cantiga', ir: 'buraco' },
        { t: 'Trocar uma canção sua por uma erva para ela', teste: { per: 'atuacao', cd: 12 }, ok: 'troca', falha: 'troca_mal' }
      ]
    },
    troca: {
      txt: 'A velha da raiz escuta a canção de vocês de olhos fechados e, no fim, empurra para Avelã um maço de folha de febre sem dizer nada, que na Feira quer dizer que gostou. Avelã bate palmas. — Agora vocês me devem uma cantiga e eu devo a vocês uma febre. Estamos quites.',
      op: [
        { t: 'Perguntar pelo buraco da cantiga dela', ir: 'buraco' },
        { t: 'Rir da conta', ir: 'buraco' }
      ]
    },
    troca_mal: {
      txt: 'A velha da raiz escuta, franze a testa e devolve, por cima da canção de vocês, meia semente. Avelã morre de rir, de mão na boca, e depois troca ela mesma, por vocês, meia cantiga dela pelo resto. — Os moços também cantam assim — consola. — Por quinhentos anos.',
      op: [
        { t: 'Perguntar pelo buraco da cantiga dela', ir: 'buraco' },
        { t: 'Fingir ofensa', ir: 'buraco' }
      ]
    },
    buraco: {
      txt: [
        '— Minha avó deixava um buraco no refrão para a mãe dela cantar — conta Avelã. — A mãe dela foi na lista do Dízimo, e não voltou. A avó continuou deixando o buraco. Minha mãe também. Eu também. — Ela canta o refrão até o buraco e para. — É para quem estiver perto cantar junto. Quem faltar, a gente canta por ele.',
        'Enquanto ela fala, dois caçadores do Dízimo entram no círculo do outono, com laços de cipó, olhando os rostos. Procuram alguém. Um rapaz de coleira de casca, encolhido atrás da barraca da raiz, para de respirar.'
      ],
      op: [
        { t: 'Ajudar Avelã a esconder o rapaz', teste: { per: 'enganacao', cd: 13 }, ok: 'escondido', falha: 'achado' },
        { t: 'Distrair os caçadores com uma briga de feira', teste: { per: 'atuacao', cd: 13 }, ok: 'escondido', falha: 'achado' },
        { t: 'Não se meter', ir: 'achado' }
      ]
    },
    escondido: {
      txt: 'Avelã enfia o rapaz debaixo do saco de casca de salgueiro, senta em cima e começa a cantar, alto, a cantiga com o buraco. As velhas da raiz cantam o buraco. Os caçadores passam, olham para a moça de cabelo branco sentada num saco de casca cantando para velhas, acham ridículo e vão embora. Quando eles somem, Avelã levanta e diz ao rapaz: — Agora corre. Pela trilha das samambaias. Não para.',
      fx: [{ rep: 'povo', v: 1 }, { xp: 60 }],
      op: [
        { t: 'Perguntar se ela faz isso sempre', ir: 'despede' },
        { t: 'Cantar o buraco do refrão, agora que acabou', fx: [{ soma: 'mr_avela_laco', v: 1 }], ir: 'despede' }
      ]
    },
    achado: {
      txt: [
        'Os caçadores acham o rapaz. Laçam pelo pescoço, onde já está a coleira, e o levam sem pressa, de volta para a lista. Avelã se levanta do tronco e, diante da feira inteira, diz para o caçador mais velho, bem alto: — Os moços mandam você caçar rapaz porque eles têm preguiça de correr? — O caçador não responde. Escreve alguma coisa numa casca.',
        'Quando ele vai embora, Avelã senta de novo, branca de raiva, e só depois percebe o que fez. — Eu não sei ficar calada — diz. — É o meu pior defeito. O segundo é que eu não quero aprender.'
      ],
      fx: [{ flag: 'mr_avela_mordomo' }],
      op: [
        { t: 'Dizer que ela fez bem', ir: 'despede' },
        { t: 'Dizer que ela põe os outros em risco', ir: 'despede' }
      ]
    },
    despede: {
      txt: '— Sempre que dá — diz Avelã. — Quase nunca dá. — Ela fecha o saco de ervas. — Se quiserem me ajudar de verdade, vão ao Asilo da Raiz, onde a irmã Olga cuida dos velhos que venderam os anos. Ela não é da madrugada. Diz que eu ainda vou fazê-la ser queimada. — E ri.',
      fx: [{ descobre: 'm2_asilo_raiz' }],
      op: [
        { t: 'Prometer ir ao Asilo', fim: true },
        { t: 'Comprar ervas com ela antes de ir', fx: [{ ouro: -2 }, { cura: '1d8', em: 'todos' }], fim: true }
      ]
    }
  }
});

/* --- o vínculo das cinzas: o rito do fogo e do rio --- */
C.acao('m2_feira_estacoes', { t: 'Mostrar a Avelã as cinzas que carrega', cena: 'mr_avela_rito', vinculo: 'cinzas', se: [{ flag: 'mr_avela_feira' }, { semFlag: 'mr_avela_rito' }].concat(MR_AVE_VIVO), ico: 'mao' });
C.acao('clareira_dizimo', { t: 'Mostrar a Avelã as cinzas que carrega', cena: 'mr_avela_rito', vinculo: 'cinzas', se: [{ flag: 'mr_avela_feira' }, { semFlag: 'mr_avela_rito' }].concat(MR_AVE_VIVO), ico: 'mao' });
C.cena('mr_avela_rito', {
  t: 'O Fogo e o Rio',
  nos: {
    ini: {
      txt: [
        '{dono} mostra a urna. Avelã não toma nas mãos: põe a mão em cima da tampa, só, como quem sente se uma criança tem febre. — Cinza que não descansa — diz. — Em Aelvarin guardar cinza é crime de fogo. Vocês sabiam? Pela lei, eu devia denunciar você.',
        'Ela não denuncia. Senta e conta, baixinho, o rito antigo, de antes da lei: a cinza só morre inteira quando passa pelo fogo e depois pela água. Fogo de vela, que é o menor que existe. Água de rio que corre para o centro do mundo. Na Planície Rubra, ao pé da Ponte Partida, há uma escadaria velha que desce ao rio; é lá que as avós faziam.'
      ],
      fx: [{ flag: 'mr_avela_rito' }, { soma: 'mr_avela_laco', v: 1 }, { descobre: 'ponte_partida' }],
      op: [
        { t: 'Perguntar se ela faria o rito com {dono}', ir: 'faria' },
        { t: 'Perguntar se isso resolve a promessa de {dono}', ir: 'promessa' }
      ]
    },
    faria: {
      txt: '— Faria — diz Avelã. — Mas não sou eu quem decide quando. É quem prometeu. — Ela tira do avental um toco de vela, do tamanho de um dedo, e põe na mão de {dono}. — Quando for a hora, essa é a vela. É a menor que eu tenho. Rito velho não precisa de fogo grande.',
      op: [
        { t: 'Guardar a vela junto com a urna', fim: true },
        { t: 'Agradecer e pedir que ela esteja lá', fim: true }
      ]
    },
    promessa: {
      txt: '— Não — diz ela, honesta. — Resolve a cinza. A promessa é outra coisa, mais pesada, e não cabe numa urna. — Ela aperta a mão de {dono}. — Mas cinza descansada pesa menos para carregar o resto.',
      op: [
        { t: 'Aceitar o conselho', fim: true },
        { t: 'Ficar calado com a urna no colo', fim: true }
      ]
    }
  }
});

/* --- o Asilo da Raiz: Olga, os velhos de anos vendidos, o Mordomo --- */
C.acao('m2_asilo_raiz', { t: 'Ajudar no Asilo, onde a parteira de cabelo branco vem de madrugada', cena: 'mr_avela_asilo', se: MR_AVE_LACO.concat([{ flag: 'mr_avela_vinculo' }, { semFlag: 'mr_avela_asilo' }, { nivel: 4 }]), ico: 'fala' });
C.cena('mr_avela_asilo', {
  t: 'O Asilo da Raiz',
  nos: {
    ini: {
      txt: [
        'O Asilo da Raiz é uma casa de madeira viva no pé de uma árvore enorme, onde moram os velhos que venderam os anos ao Dízimo para pagar a lista dos filhos. Alguns têm trinta anos de idade e oitenta no rosto. A irmã Olga Azevinho, gorda, de avental sujo de sopa, os alimenta de colher um por um.',
        '— Avelã! — grita ela, quando vocês entram. — Você trouxe gente! Gente que vai me ver ser queimada junto com você! — E dá uma gargalhada. Avelã, ajoelhada ao lado de um velho que treme, ri também, e acende uma vela no pires, ali mesmo, no meio do Asilo, para ver os olhos dele.'
      ],
      fx: [{ flag: 'mr_avela_asilo' }, { soma: 'mr_avela_laco', v: 1 }, { missao: 'mr_avela', etapa: 1 }],
      op: [
        { t: 'Ajudar a irmã Olga a dar sopa aos velhos', fx: [{ rep: 'povo', v: 1 }], ir: 'sopa' },
        { t: 'Perguntar a Olga por que ela não é da madrugada', ir: 'olga' }
      ]
    },
    olga: {
      txt: '— Porque eu acredito nos deuses, minha filha — diz Olga, sem parar de servir. — Acredito que eles estão lá em cima, na copa, bebendo a seiva que a gente paga. Por isso mesmo não rezo para eles. — Ela aponta Avelã com a colher. — Essa aí acredita numa manhã. Eu acredito em sopa. Damo-nos bem.',
      op: [
        { t: 'Ajudar com a sopa', fx: [{ rep: 'povo', v: 1 }], ir: 'sopa' },
        { t: 'Rir com ela', ir: 'sopa' }
      ]
    },
    sopa: {
      txt: [
        'No meio da tarde, um Mordomo entra no Asilo sem bater. É meio-elfo, alto, de túnica verde e casca de lista debaixo do braço, e vem contar os velhos: quem morreu, quem ainda deve. Para na porta quando vê a vela acesa no pires.',
        'Avelã não apaga. Levanta, devagar, com o pires na mão, e olha para ele. — Os moços mandam você contar velho agora? — diz, alto. — Já não basta beber os anos? Querem conferir o troco?'
      ],
      op: [
        { t: 'Pôr-se entre os dois e acalmar o Mordomo', teste: { per: 'persuasao', cd: 15 }, ok: 'calmo', falha: 'nome' },
        { t: 'Apagar a vela da mão dela, depressa', ir: 'apaga' },
        { t: 'Deixar Avelã falar', ir: 'nome' }
      ]
    },
    calmo: {
      txt: 'Vocês falam com o Mordomo de lista, de contagem, de velhos que tremem, de vela de doente que a lei talvez perdoe. Ele escuta, de olho na vela, e no fim faz a conta que mais lhe convém: escreve "nenhuma ocorrência" e vai embora contar outro asilo. Olga solta o ar. Avelã não agradece. — Ele vai voltar — diz.',
      fx: [{ xp: 60 }],
      op: [
        { t: 'Dizer que ela devia ter ficado calada', ir: 'teimosa' },
        { t: 'Dizer que ela tem razão', ir: 'teimosa' }
      ]
    },
    apaga: {
      txt: 'Vocês sopram a vela antes que ela diga mais nada. O Mordomo olha a fumacinha subir do pires, olha para Avelã, e não diz nada. Escreve. Depois vai embora. Avelã fica olhando para vocês, vermelha. — Nunca mais apaguem a minha vela — diz, baixo. E depois, mais baixo ainda: — Obrigada.',
      fx: [{ flag: 'mr_avela_mordomo' }],
      op: [
        { t: 'Pedir desculpa', ir: 'teimosa' },
        { t: 'Não pedir', ir: 'teimosa' }
      ]
    },
    nome: {
      txt: 'O Mordomo escuta tudo sem mudar de cara, como quem ouve chuva. Depois abre a casca de lista e escreve, com cuidado, um nome. Não precisa perguntar qual. — Fumaça de vela é fumaça — diz, por fim. — E a lei da fumaça é clara. — E vai embora contar outro asilo.',
      fx: [{ flag: 'mr_avela_mordomo' }],
      op: [
        { t: 'Perguntar a Avelã por que ela fez isso', ir: 'teimosa' },
        { t: 'Ir atrás do Mordomo', ir: 'teimosa' }
      ]
    },
    teimosa: {
      txt: [
        '— Porque se eu ficar calada para eles, eles ganham sem nem precisar me queimar — diz Avelã. — Eu sei que ponho todo mundo em risco. A Olga, os velhos, vocês. Eu sei. — Ela acende a vela de novo, com as mãos tremendo um pouco. — Eu sou teimosa e orgulhosa, e eles são eternos. Alguém tem de ser teimosa perto de gente eterna.',
        'Olga dá um tapa leve na nuca dela, com carinho. — Ainda vai me fazer ser queimada — diz. — E eu vou levar sopa.'
      ],
      op: [
        { t: 'Ficar para a ceia do Asilo', fx: [{ cura: '1d8', em: 'todos' }], fim: true },
        { t: 'Dormir no Asilo, entre os velhos', descanso: 'longo' },
        { t: 'Despedir-se das duas', fim: true }
      ]
    }
  }
});

/* --- o sinal: a lista do fogo --- */
C.gatilho({ id: 'mr_avela_g_sinal', se: [{ flag: 'mr_avela_conhecido' }, { nivel: 5 }, { semFlag: 'mr_avela_sinal' }].concat(MR_AVE_VIVO), cena: 'mr_avela_sinal' });
C.cena('mr_avela_sinal', {
  t: 'A Lista do Fogo',
  nos: {
    ini: {
      txt: [
        'A carta vem numa folha de casca, dobrada, com a letra grande e torta de quem aprendeu a escrever tarde. "Aqui é a Olga, do Asilo. O Mordomo da Clareira escreveu o nome da Avelã na lista do fogo. Alguém viu a vela. Ela diz que não vai apagar. Eu disse que ela é uma burra. Ela riu. Venham. Tragam juízo, que aqui acabou."',
        'Mais embaixo, numa letra miúda, diferente, que só pode ser de Avelã: "Não venham. A Olga exagera. Mas, se vierem, tragam casca de salgueiro, que acabou."'
      ],
      extra: [{ se: { flag: 'mr_avela_mordomo' }, txt: 'Vocês sabem qual Mordomo foi. Vocês estavam lá quando ele escreveu.' }],
      fx: [{ flag: 'mr_avela_sinal' }, { missao: 'mr_avela', etapa: 2 }, { log: 'O Mordomo da Clareira do Dízimo escreveu o nome de Avelã Bétula na lista do fogo. Ela não vai apagar a vela.' }],
      op: [
        { t: 'Ir ao Asilo falar com Olga', ir: 'olga' },
        { t: 'Ir direto à Clareira falar com Avelã', ir: 'avela' }
      ]
    },
    avela: {
      txt: [
        'Avelã está fazendo um parto quando vocês chegam, de vela acesa, como sempre. Termina antes de olhar para vocês. Depois lava as mãos e escuta tudo: fugir, esconder-se, apagar a vela uma lua, só uma. — Se eu fugir, o Dízimo dobra os anos da Clareira inteira, porque a lei da fumaça cobra da aldeia. Se eu esconder, quem vai ver o rosto das crianças que nascem de madrugada?',
        '— Eu não quero morrer — diz ela, simples, e é a primeira vez que vocês a ouvem dizer uma coisa com medo. — Mas eu quero menos ainda que a Clareira pague por mim.'
      ],
      op: [
        { t: 'Ir ao Asilo, perguntar a Olga se há algum jeito', ir: 'olga' },
        { t: 'Ficar com ela até o fim do dia', ir: 'olga' }
      ]
    },
    olga: {
      txt: [
        'Olga Azevinho fecha a porta do Asilo e fala baixo, o que ela nunca faz. — Tem um jeito, e é um jeito podre. Na lei da Vida, dívida de fogo se paga em seiva. A Avelã deve o fogo dela, e a lei deixa pagar. Dez anos de seiva pagam qualquer fogo. — Ela ri sem graça. — E seiva de dez anos só existe na adega do Alambique, onde os moços guardam a que vão beber nas festas.',
        '— Roubar do Alambique é crime de seiva — diz Olga. — E o Mordomo, quando recebe seiva roubada, cobra a diferença de algum lugar. Sempre cobra. Eu não estou dizendo para vocês fazerem. Estou dizendo que existe.'
      ],
      fx: [{ flag: 'mr_avela_divida' }, { descobre: 'm2_alambique' }, { log: 'Na lei da Vida, dívida de fogo se paga em seiva: dez anos de seiva pagam qualquer fogo. Seiva de dez anos só existe na adega do Alambique.' }],
      op: [
        { t: 'Agradecer a Olga', fim: true },
        { t: 'Perguntar de que lugar o Mordomo cobra a diferença', ir: 'diferenca' }
      ]
    },
    diferenca: {
      txt: '— De outra aldeia — diz Olga. — Em anos. Os anos que faltarem na seiva, ele tira da lista de outra aldeia, dobrado. Ninguém sabe de qual. Ninguém nunca pergunta. — Ela abre a porta. — Agora vão, que eu tenho sopa no fogo. Fogo de pedra de sol, antes que alguém pergunte.',
      op: [
        { t: 'Partir', fim: true },
        { t: 'Ficar para a sopa', fx: [{ cura: '1d6', em: 'todos' }], fim: true }
      ]
    }
  }
});

/* --- o caminho raro: a seiva de dez anos do Alambique --- */
C.acao('m2_alambique', { t: 'Descer à adega dos barris que não acabam', cena: 'mr_avela_alambique', se: [{ flag: 'mr_avela_divida' }, { semFlag: 'mr_avela_seiva' }, { semFlag: 'mr_avela_morto' }, { semFlag: 'mr_avela_salvo' }], ico: 'porta' });
C.cena('mr_avela_alambique', {
  t: 'A Adega do Alambique',
  nos: {
    ini: {
      txt: [
        'O Alambique é uma torre de madeira e cobre onde os anos colhidos das aldeias viram seiva, gota a gota, em serpentinas que brilham. Cheira a mel queimado e a febre. Na adega, embaixo, os barris dormem em fileiras, e no fundo, atrás de uma grade de raiz trançada, ficam as garrafas de casca lacradas com cera verde: dez anos cada uma.',
        'Dois guardiões da seiva, de pele de casca e olhos de resina, andam entre os barris sem fazer barulho nenhum.'
      ],
      op: [
        { t: 'Passar pelos guardiões no escuro, sem barulho', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'garrafa', falha: 'guardioes' },
        { t: 'Abrir a grade de raiz à força', ir: 'guardioes' },
        { t: 'Desistir e subir', fim: true }
      ]
    },
    guardioes: {
      txt: 'Os guardiões viram a cabeça ao mesmo tempo, com um estalo de galho seco, e vêm.',
      op: [
        { t: 'Lutar contra os guardiões da seiva', luta: { inim: [['guardiao_seiva', 2]], ok: 'garrafa', fuga: 'fora', titulo: 'A Adega do Alambique' } },
        { t: 'Correr para a escada', ir: 'fora' }
      ]
    },
    garrafa: {
      txt: [
        'A garrafa de casca é morna na mão, e pesa mais do que devia. Lá dentro, contra a luz das serpentinas, a seiva é escura, quase preta. Dez anos de alguém. De uma aldeia. De muitas crianças que ficaram de cabelo branco mais cedo.',
        'Quem segura sente vontade de beber. Não bebe.'
      ],
      fx: [{ flag: 'mr_avela_seiva' }, { item: 'mr_seiva_dez' }, { rep: 'vida', v: -3 }, { log: 'Vocês roubaram da adega do Alambique uma garrafa de seiva de dez anos. Crime de seiva.' }],
      op: [
        { t: 'Sair pela adega dos barris, depressa', fim: true },
        { t: 'Sair devagar, como se fosse da casa', fim: true }
      ]
    },
    fora: {
      txt: 'Vocês sobem a escada com os guardiões atrás e saem pela porta da torre para a noite, sem a garrafa. Atrás, as serpentinas do Alambique continuam pingando, uma gota por vez, um dia de alguém por vez.',
      op: [
        { t: 'Voltar outra noite', fim: true },
        { t: 'Desistir da seiva', fim: true }
      ]
    }
  }
});
C.evento({ id: 'mr_avela_ev_dizimo', reg: ['aelvarin', 'planicie_rubra'], p: 3, se: [{ flag: 'mr_avela_seiva' }, { semFlag: 'mr_avela_cacados' }], cena: 'mr_avela_cacadores', uma: true });
C.cena('mr_avela_cacadores', {
  t: 'Os Caçadores da Seiva',
  nos: {
    ini: {
      txt: 'Na trilha, laços de cipó caem das árvores. Os caçadores do Dízimo descem dos galhos sem barulho, quatro, de arco na mão. O mais velho fareja o ar e sorri. — Cheiro de seiva de dez anos — diz. — Ninguém de baixo devia ter esse cheiro na roupa.',
      fx: [{ flag: 'mr_avela_cacados' }],
      op: [
        { t: 'Lutar', luta: { inim: [['mr_cacador_dizimo', 4]], ok: 'livres', fuga: 'fuga', titulo: 'Os Caçadores do Dízimo' } },
        { t: 'Fugir pelo mato fechado', teste: { per: 'sobrevivencia', cd: 14, quem: 'grupo' }, ok: 'fuga', falha: 'presos' }
      ]
    },
    presos: {
      txt: 'O mato não é fechado o bastante para quem caça há cem anos. Os laços pegam, e os caçadores levam o que acham nas bolsas como multa, sem perguntar de onde veio. Não acham tudo.',
      fx: [{ ouro: -20 }, { dano: '1d6', t: 'cont', em: 'todos' }],
      op: [
        { t: 'Seguir viagem, mais leves', fim: true },
        { t: 'Contar o que sobrou', fim: true }
      ]
    },
    livres: {
      txt: 'Os caçadores caem entre as samambaias. Os laços de cipó ficam pendurados nos galhos, balançando, esperando outro pescoço. Vocês os cortam todos antes de ir.',
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Levar os arcos deles', fim: true }
      ]
    },
    fuga: {
      txt: 'Vocês somem no mato antes do segundo laço. Atrás, o mais velho ri: — A Vida tem tempo. Mais que vocês.',
      op: [
        { t: 'Seguir por outro caminho', fim: true },
        { t: 'Esperar a noite', fim: true }
      ]
    }
  }
});

/* --- a prisão --- */
C.gatilho({ id: 'mr_avela_g_preso', se: [{ flag: 'mr_avela_sinal' }, { nivel: 6 }].concat(MR_AVE_VIVO), cena: 'mr_avela_preso' });
C.cena('mr_avela_preso', {
  t: 'A Véspera da Colheita',
  nos: {
    ini: {
      txt: [
        'Levaram Avelã de madrugada, de um parto, ainda de mãos molhadas. Contam que ela pediu para terminar primeiro, e que os caçadores esperaram, porque nem eles tinham coragem de tirar a parteira no meio. Ela terminou. Viu o rosto da criança. Soprou a vela. Saiu.',
        'Vão queimá-la na Clareira do Dízimo, na véspera da colheita: a Fogueira de Ensinar, o único fogo que a lei élfica permite, "para a aldeia aprender o que o fogo faz". A aldeia vai ter de assistir, em fila, de nuca à mostra.'
      ],
      fx: [{ flag: 'mr_avela_preso' }, { missao: 'mr_avela', etapa: 3 }, { log: 'Levaram Avelã Bétula de um parto. Vão queimá-la na Clareira do Dízimo, na Fogueira de Ensinar, na véspera da colheita.' }],
      op: [
        { t: 'Partir para a Clareira do Dízimo', fim: true },
        { t: 'Passar antes no Alambique', se: [{ flag: 'mr_avela_divida' }, { semFlag: 'mr_avela_seiva' }], fim: true },
        { t: 'Cantar o refrão até o buraco, e partir', fim: true }
      ]
    }
  }
});

/* --- o martírio: a Fogueira de Ensinar --- */
const MR_AVE_PEND = [{ flag: 'mr_avela_preso' }, { semFlag: 'mr_avela_morto' }, { semFlag: 'mr_avela_salvo' }, { semFlag: 'mr_avela_resgatado' }];
const MR_AVE_MAGO = { ou: [{ classe: 'druida' }, { classe: 'clerigo' }, { classe: 'mago' }, { classe: 'feiticeiro' }, { classe: 'bruxo' }, { classe: 'bardo' }] };
C.chegada('clareira_dizimo', { cena: 'mr_avela_fogueira', se: MR_AVE_PEND, uma: true });
C.acao('clareira_dizimo', { t: 'Ir para o meio da Clareira, onde a aldeia faz fila', cena: 'mr_avela_fogueira', se: MR_AVE_PEND, ico: 'caveira' });
C.cena('mr_avela_fogueira', {
  t: 'A Fogueira de Ensinar',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'Na véspera da colheita, a Clareira do Dízimo está em fila. A aldeia inteira, de pé, de cabeça baixa e nuca à mostra, do jeito que a lei manda: velhos de trinta anos, moças de cabelo branco, homens de coleira de casca. Ninguém pode virar o rosto. Os guardas do Mordomo andam atrás da fila e endireitam as cabeças com a ponta do arco.',
        'No meio da Clareira, sobre um monte de casca seca, está amarrada a um tronco morto Avelã Bétula, de avental de parteira e cabelo branco solto. Ao lado, de túnica verde, o Mordomo da Colheita segura a única tocha acesa de Aelvarin, a que a lei permite. — Para a aldeia aprender o que o fogo faz — diz, alto.',
        'Avelã olha a fila de nucas, uma por uma, como quem confere quem nasceu nas mãos dela. Depois começa a cantar, baixinho, a cantiga de ninar com o buraco no refrão.'
      ],
      extra: [
        { se: { flag: 'mr_avela_mordomo' }, txt: 'O Mordomo da tocha é o meio-elfo de túnica verde do Asilo da Raiz. Ele também os reconhece.' },
        { se: { imp: 'vida', v: 'morto' }, txt: 'A copa da árvore do mundo está aberta desde a Queda, e há folhas secas caindo no meio do verão. Os Mordomos dizem que a culpa é da vela. Queimam com mais pressa.' }
      ],
      op: [
        { t: 'Entrar na fila, de nuca à mostra, com a aldeia', ir: 'fila' },
        { t: 'Pedir ao Mordomo que deixe o rio decidir, como na lei velha', teste: { per: 'persuasao', cd: 16 }, ok: 'rio', falha: 'fila' },
        { t: '[Seiva de dez anos] Pagar ao Mordomo a dívida de fogo dela', se: { item: 'mr_seiva_dez' }, ir: 'seiva' },
        { t: '[Magia] Chamar a chuva sobre a Clareira', se: MR_AVE_MAGO, teste: { per: 'natureza', cd: 15, quem: 'melhor' }, ok: 'chuva', falha: 'fila' },
        { t: 'Tirá-la do tronco à força', ir: 'forca_bruta' },
        { t: 'Não ficar para ver', ir: 'longe' }
      ]
    },
    fila: {
      txt: [
        'Vocês entram na fila, entre um velho de trinta anos e uma moça de coleira, e baixam a cabeça como todos. Avelã os vê. Sorri, no meio da cantiga, e diz alto, para a fila inteira ouvir: — Os moços vão ficar com dor no pescoço de tanto olhar para baixo. — Alguém da fila ri, sem querer, e um guarda bate nele.',
        'O Mordomo encosta a tocha na casca seca.'
      ],
      op: [
        { t: 'Cantar com ela o buraco do refrão', ir: 'cantiga' },
        { t: 'Levantar a cabeça e olhar para ela até o fim, contra a lei', fx: [{ dano: '1d4', t: 'cont', em: 'lider' }], ir: 'olhar' },
        { t: 'Gritar contra o Mordomo, por ela', ir: 'furia' }
      ]
    },
    cantiga: {
      txt: [
        'Avelã canta o refrão até o buraco e para, como sempre para. E vocês cantam o buraco, baixinho, na fila. A moça de coleira ao lado ouve e canta também. Depois o velho. Depois a fila inteira, de nuca à mostra, de cabeça baixa, a aldeia inteira cantarolando o pedaço que falta, mais alto do que os guardas conseguem calar.',
        'Avelã sorri. Continua cantando, e a aldeia continua cantando o buraco para ela, cada vez que ela para. A fumaça sobe acima das copas, e a lei da fumaça vai cobrar da aldeia, e a aldeia canta. Vocês não olham para o fogo. Olham para as nucas da fila, que tremem e não param de cantar.',
        'Quando o canto dela acaba, a aldeia ainda canta o buraco mais uma vez, para ela, porque quem falta a gente canta por ele.'
      ],
      fx: MR_AVE_MORRE.concat([{ flag: 'mr_avela_paz' }, { flag: 'mr_avela_cantada' }, { log: 'Avelã Bétula morreu na Fogueira de Ensinar, na Clareira do Dízimo, cantando a cantiga de ninar. A aldeia inteira cantou o buraco do refrão para ela.' }]),
      op: [
        { t: 'Continuar cantando até a voz acabar', ir: 'mordomo' },
        { t: 'Calar e chorar, de cabeça baixa', ir: 'mordomo' }
      ]
    },
    olhar: {
      txt: [
        'Vocês levantam a cabeça. É contra a lei. Um guarda bate com o arco, e vocês levantam de novo. Avelã vê, e para de cantar por um instante, para olhar de volta. Os olhos dela estão calmos. Ela acena com a cabeça, uma vez, como quem agradece alguém que segurou firme e quente, sem apertar.',
        'Depois fecha os olhos e volta à cantiga. Vocês não olham para o fogo: olham para o rosto dela até a fumaça esconder, e depois para a fumaça.'
      ],
      fx: MR_AVE_MORRE.concat([{ flag: 'mr_avela_paz' }, { log: 'Avelã Bétula morreu na Fogueira de Ensinar, na Clareira do Dízimo, olhando para vocês, que levantaram a cabeça contra a lei.' }]),
      op: [
        { t: 'Ficar de cabeça erguida até o fim', ir: 'mordomo' },
        { t: 'Baixar a cabeça, afinal', ir: 'mordomo' }
      ]
    },
    furia: {
      txt: [
        'Vocês gritam contra o Mordomo, contra a lista, contra os moços eternos lá em cima, e Avelã, no tronco, ouve, e a raiva dela, a que ela nunca soube calar, acorda. Para de cantar. Grita também, para a copa da árvore, para os elfos que não vieram ver: — Vocês bebem as nossas crianças! Bebam isto também! — E grita os nomes de cada criança que nasceu nas mãos dela, todas, de cabelo preto, por enquanto.',
        'Os guardas batem na fila para ela não ouvir os gritos de vocês. Ela não para de gritar os nomes. Vocês olham para as nucas da fila, que choram.'
      ],
      fx: MR_AVE_MORRE.concat([{ flag: 'mr_avela_furia' }, { log: 'Avelã Bétula morreu na Fogueira de Ensinar, na Clareira do Dízimo, gritando para a copa os nomes das crianças que nasceram nas mãos dela.' }]),
      op: [
        { t: 'Gritar os nomes com ela', ir: 'mordomo' },
        { t: 'Calar, sem voz', ir: 'mordomo' }
      ]
    },
    mordomo: {
      txt: [
        'Quando acaba, o Mordomo da Colheita fica parado com a tocha na mão, olhando para a fila que não parou de cantar, ou de chorar, ou de olhar para ele. Depois apaga a tocha na terra. Tira a túnica verde, dobra com cuidado e põe no chão, ao lado da cinza. E entra na fila, no fim, de nuca à mostra, com a aldeia.',
        'Os guardas não sabem o que fazer. Ninguém sabe. A Clareira fica em fila, em silêncio, até escurecer.'
      ],
      op: [
        { t: 'Esperar a noite para recolher a cinza, contra a lei', cena: 'mr_avela_rio' },
        { t: 'Ir ao Asilo buscar a irmã Olga', cena: 'mr_avela_rio' }
      ]
    },
    rio: {
      txt: [
        'O Mordomo hesita. A lei velha existe, de antes do Galho Alto: o condenado por fogo pode ser entregue ao rio, e o rio decide. Ninguém pede isso há duzentos anos. Ele olha para a fila, para a fumaça que ainda não subiu, e decide pelo que lhe dá menos trabalho com a lei da fumaça. — Que o rio decida.',
        'Desamarram Avelã do tronco e a amarram a um tronco de bétula na escadaria do rio, ao pé da Clareira. Ela não resiste. Quando a água a pega, ela canta, e a correnteza a leva cantando, cada vez mais longe, até a curva. A aldeia, na beira, canta o buraco do refrão.',
        'Dois dias depois, uns pescadores da Planície a acham rio abaixo, presa num galho, de rosto em paz. O tronco de bétula ainda amarrado. A boca, entreaberta, como quem parou no meio da cantiga para alguém cantar o resto.'
      ],
      fx: MR_AVE_MORRE.concat([{ flag: 'mr_avela_paz' }, { flag: 'mr_avela_no_rio' }, { log: 'Avelã Bétula foi entregue ao rio pela lei velha, e o rio a levou cantando. Acharam-na rio abaixo, de rosto em paz.' }]),
      op: [
        { t: 'Ir até os pescadores buscar o corpo', cena: 'mr_avela_rio' },
        { t: 'Cantar o buraco do refrão na beira do rio', cena: 'mr_avela_rio' }
      ]
    },
    chuva: {
      txt: [
        'O céu sobre a Clareira escurece sem aviso, e cai uma chuva grossa, morna, de verão, que apaga a tocha na mão do Mordomo antes que ela encoste na casca. A casca molhada não pega. O Mordomo olha para cima, furioso, e depois para a fila, e depois para vocês. Não sabe o que viu. Sabe que a lei não deixa acender fogo duas vezes no mesmo dia.',
        '— Amanhã — diz. — Quando secar. — E deixa Avelã amarrada no tronco, na chuva, com dois guardas, a noite inteira.'
      ],
      op: [
        { t: 'Passar a noite com ela, na chuva', ir: 'noite' },
        { t: 'Tentar soltá-la de madrugada', teste: { per: 'furtividade', cd: 14, quem: 'melhor' }, ok: 'recusa', falha: 'noite' }
      ]
    },
    recusa: {
      txt: [
        'A corda cede. Avelã está livre, de pulsos vermelhos, na chuva. E não sai do tronco. — Se eu fugir, a Clareira paga dobrado — diz, com a voz cansada e firme. — Vinte anos de cada um. As crianças que eu vi nascer. Não. — Ela põe as mãos de volta atrás do tronco, sozinha. — Amarra de novo. Frouxo, por favor.',
        'É a coisa mais teimosa que vocês já viram alguém fazer.'
      ],
      op: [
        { t: 'Amarrar de novo, frouxo, e ficar com ela', ir: 'noite' },
        { t: 'Implorar que ela vá', ir: 'noite' }
      ]
    },
    noite: {
      txt: [
        'A noite é comprida e molhada. Os dois guardas dormem encostados numa árvore. Avelã fala o tempo todo, porque se calar tem medo: das crianças que fez nascer, cento e doze, de cada nome, de quais tinham chorado alto, de um menino que nasceu rindo. Da avó. Do buraco da cantiga. De que ela queria ter ficado velha de verdade, de rugas e não só de cabelo.',
        'Perto do amanhecer, a chuva para. Ela olha para o céu clareando, cinza por baixo, como clareava na Turfeira. — A manhã vem — diz. — Hoje vem cedo. — E pede que vocês cantem o buraco quando for a hora, que ela vai precisar.'
      ],
      op: [
        { t: 'Prometer cantar', ir: 'cantiga' },
        { t: '[Seiva de dez anos] Acordar o Mordomo e pagar a dívida agora', se: { item: 'mr_seiva_dez' }, ir: 'seiva' },
        { t: 'Ficar calado, segurando a mão dela atrás do tronco', ir: 'olhar' }
      ]
    },
    seiva: {
      txt: [
        'Vocês põem a garrafa de casca lacrada na mão do Mordomo. Ele a abre, cheira, e os olhos dele mudam: seiva de dez anos, da adega do Alambique. — Isto é roubado — diz, baixo. — E paga qualquer fogo. — A lei é clara nas duas coisas, e ele escolhe a que lhe convém. Guarda a garrafa na túnica.',
        '— Mas o fogo dela era grande — diz ele, a seguir, já com a casca de lista aberta. — Fumaça acima das copas, muitas vezes. Dez anos não cobrem. — Escreve. — A diferença vai para a lista da Aldeia do Musgo, dobrada. Eles nem sabem quem é ela. — Fecha a lista. — Soltem a parteira.',
        'Avelã ouve tudo, amarrada no tronco. Quando a soltam, não corre para vocês. Fica de pé no monte de casca seca, de pulsos vermelhos, olhando para vocês como nunca olhou.'
      ],
      fx: [{ tira: 'mr_seiva_dez' }, { trevas: 1, em: 'escolher' }, { flag: 'mr_avela_salvo' }, { flag: 'mr_avela_testemunha' }, { flag: 'mr_avela_musgo' }, { soma: 'mr_alva', v: 1 }, { missao: 'mr_avela', fim: 'concluida' }, { xp: 400 }, { log: 'Vocês pagaram a dívida de fogo de Avelã Bétula com seiva roubada do Alambique. O Mordomo cobrou a diferença da Aldeia do Musgo, em anos, dobrada.' }],
      op: [
        { t: 'Dizer a ela que valeu a pena', ir: 'nao_perdoa' },
        { t: 'Não dizer nada', ir: 'nao_perdoa' }
      ]
    },
    nao_perdoa: {
      txt: [
        '— Vocês compraram a minha vida com os anos de outra aldeia — diz Avelã. A voz não treme. — Crianças que eu nunca vi vão ficar de cabelo branco no meu lugar. — Ela desce do monte de casca. Passa por vocês sem tocar em ninguém. Na beira da fila, para e diz, sem se virar: — Obrigada por me quererem viva. Eu nunca vou perdoar vocês.',
        'E vai, de cabelo branco solto, pela trilha que leva à Aldeia do Musgo. Para fazer partos, diz a moça de coleira da fila. Para ver o rosto de cada criança que chegar, lá também.'
      ],
      op: [
        { t: 'Ir atrás dela', fim: true },
        { t: 'Deixá-la ir', fim: true },
        { t: 'Ficar na Clareira, olhando o monte de casca seca que não queimou', fim: true }
      ]
    },
    forca_bruta: {
      txt: 'Vocês saem da beira da fila e correm para o tronco. O Mordomo grita. Os guardas largam as nucas da aldeia e vêm de arco armado, e o sacerdote da seiva que veio abençoar a fogueira levanta as mãos verdes.',
      op: [
        { t: 'Lutar até o tronco', luta: { inim: [['mr_guarda_clareira', 3], ['sacerdote_seiva', 1]], ok: 'tirada', fuga: 'fila', derrota: 'derrubados', titulo: 'A Fogueira de Ensinar' } },
        { t: 'Recuar para a fila', ir: 'fila' }
      ]
    },
    tirada: {
      txt: [
        'Na luta, a tocha cai na casca seca, e a casca pega. Vocês cortam as cordas do tronco já no meio da fumaça e arrancam Avelã do fogo, com o avental queimando e as pernas queimadas. Ela não grita. Diz, entre os dentes: — O rio. Me levem para o rio.',
        'A aldeia abre a fila para vocês passarem, e fecha atrás, na frente dos guardas, de nuca à mostra, sem se mexer.'
      ],
      fx: [{ flag: 'mr_avela_resgatado' }, { flag: 'mr_avela_testemunha' }, { rep: 'vida', v: -2 }, { log: 'Vocês arrancaram Avelã Bétula da Fogueira de Ensinar, já queimada. Ela pediu o rio.' }],
      op: [
        { t: 'Correr com ela para o rio', cena: 'mr_avela_escadaria' },
        { t: 'Carregá-la pela trilha das samambaias até a água', cena: 'mr_avela_escadaria' }
      ]
    },
    derrubados: {
      txt: [
        'Vocês caem na terra da Clareira, e os guardas do Mordomo põem vocês de joelhos na fila, de nuca à mostra, com a ponta do arco no pescoço. Ninguém os mata. A lei quer que vocês aprendam também o que o fogo faz.',
        'Avelã vê vocês ali, ajoelhados entre os da aldeia, e canta mais alto, para vocês. Quando ela para no buraco do refrão, vocês cantam o buraco, de joelhos, com o arco no pescoço.'
      ],
      fx: MR_AVE_MORRE.concat([{ flag: 'mr_avela_paz' }, { flag: 'mr_avela_cantada' }, { log: 'Avelã Bétula morreu na Fogueira de Ensinar, na Clareira do Dízimo, cantando para vocês, de joelhos na fila.' }]),
      op: [
        { t: 'Continuar cantando', ir: 'mordomo' },
        { t: 'Ficar calado de joelhos', ir: 'mordomo' }
      ]
    },
    longe: {
      txt: 'Vocês saem da Clareira pela trilha das samambaias. Lá atrás, uma fumaça fina sobe acima das copas, a única que a lei permite. Depois, por baixo da fumaça, de longe, vem uma cantiga cantada por muita gente, com um pedaço que falta, e o pedaço que falta é cantado por mais gente ainda.',
      fx: [{ flag: 'mr_avela_morto' }, { soma: 'mr_mortos', v: 1 }, { missao: 'mr_avela', etapa: 4 }, { log: 'Avelã Bétula morreu na Fogueira de Ensinar, na Clareira do Dízimo. Vocês não ficaram para ver.' }],
      op: [
        { t: 'Voltar à noite pela cinza', cena: 'mr_avela_rio' },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* --- a tirada do fogo: a escadaria do rio --- */
C.cena('mr_avela_escadaria', {
  t: 'A Escadaria do Rio',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'A escadaria velha desce para o rio entre raízes, coberta de musgo, do tempo em que as avós faziam ali o rito. Vocês descem com Avelã nos braços. As queimaduras são grandes demais, e ela sabe antes de vocês. — Não tem seiva que feche isso — diz. — E eu não quero seiva.',
        'Ela pede que a ponham na água até a cintura, sentada no último degrau. A água fria alivia. Ela sorri, pela primeira vez desde o tronco. — Fogo e rio — diz. — O rito velho. Eu é que vou passar por ele inteira.'
      ],
      op: [
        { t: 'Ficar na água com ela', ir: 'manha' },
        { t: 'Cantar a cantiga para ela', ir: 'manha' }
      ]
    },
    manha: {
      txt: [
        'Ela canta com vocês até o buraco do refrão e deixa o buraco para vocês, que cantam. Fala da avó, do menino que nasceu rindo, de cento e doze rostos. Pede que vocês contem à Olga que ela não foi queimada inteira, que os moços não ganharam tudo.',
        'Quando o céu começa a clarear por baixo, cinza sobre preto, ela olha para cima. — A manhã vem — diz. E encosta a cabeça no ombro de quem está mais perto, de mãos quentes até o fim, e a água leva embora devagar a fuligem do avental.'
      ],
      fx: MR_AVE_MORRE.concat([{ flag: 'mr_avela_paz' }, { flag: 'mr_avela_no_rio' }, { log: 'Avelã Bétula morreu na escadaria velha do rio, ao amanhecer, nos braços de vocês, depois de tirada da fogueira.' }]),
      op: [
        { t: 'Ficar na água até o sol subir', cena: 'mr_avela_rio' },
        { t: 'Cantar o buraco do refrão mais uma vez, por ela', cena: 'mr_avela_rio' }
      ]
    }
  }
});

/* --- o salvo: a Aldeia do Musgo --- */
C.acao('clareira_dizimo', { t: 'Procurar Avelã, que agora faz os partos da Aldeia do Musgo', cena: 'mr_avela_outra_aldeia', se: [{ flag: 'mr_avela_salvo' }, { semFlag: 'mr_avela_visitada' }], ico: 'fala' });
C.cena('mr_avela_outra_aldeia', {
  t: 'A Outra Aldeia',
  nos: {
    ini: {
      txt: [
        'Avelã mora agora na Aldeia do Musgo, a que pagou a diferença dos anos dela, dobrada. Faz os partos de lá, de vela acesa. As mães de lá não sabem por que a parteira de cabelo branco veio de tão longe, nem por que chora sozinha depois de cada criança que nasce. Avelã não conta.',
        'Quando vê vocês, não sorri. Termina o que está fazendo, lava as mãos, e só então diz: — Vocês vieram ver se eu estou viva. Estou. Cada criança daqui que ficar de cabelo branco mais cedo, eu vou ver. Essa é a minha parte.'
      ],
      fx: [{ flag: 'mr_avela_visitada' }, { xp: 100 }],
      op: [
        { t: 'Pedir perdão', ir: 'perdao' },
        { t: 'Perguntar se ela ainda acende a vela', ir: 'vela' }
      ]
    },
    perdao: {
      txt: '— Não — diz Avelã. — Mas eu também não perdoo a mim mesma por estar viva, então vocês não estão sozinhos. — Ela quase ri. — Os moços iam adorar isso: três pessoas que não se perdoam, numa aldeia que paga por elas.',
      op: [
        { t: 'Aceitar e ir embora', fim: true },
        { t: 'Ficar e ajudar no próximo parto, calado', fx: [{ soma: 'mr_alva', v: 1 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    vela: {
      txt: '— Acendo — diz ela. — Toda madrugada. O Mordomo daqui já me viu. Fingiu que não viu. Sabe que eu sou cara demais para queimar duas vezes. — Ela olha para a vela no pires. — É o único jeito que eu sei de pagar.',
      op: [
        { t: 'Despedir-se', fim: true },
        { t: 'Deixar casca de salgueiro com ela', fx: [{ ouro: -2 }], fim: true }
      ]
    }
  }
});

/* --- depois: a cinza no rio, a Fila Vazia, o Ninho --- */
C.acao('ponte_partida', { t: 'Descer a escadaria velha do rio, ao pé da Ponte Partida', cena: 'mr_avela_rio', se: [{ flag: 'mr_avela_morto' }, { flag: 'mr_avela_conhecido' }, { semFlag: 'mr_avela_luto' }], ico: 'caveira' });
C.cena('mr_avela_rio', {
  t: 'A Cinza no Rio',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'A irmã Olga Azevinho chega com uma vela no bolso e uma panela de sopa que ninguém vai tomar. Pela lei da cinza, guardar cinza de morto é crime de fogo. Os da madrugada guardam assim mesmo: juntaram com as mãos, de noite, o que o fogo deixou, numa tigela de barro, ou trouxeram o corpo que o rio devolveu.',
        'Na escadaria velha do rio, ao pé da Ponte Partida, fazem o rito antigo que Avelã sabia: fogo de vela, o menor que existe, e depois a água que corre para o centro do mundo. Olga acende a vela com as mãos tremendo. — Eu disse que ela ia me fazer ser queimada — diz, e não consegue rir.'
      ],
      extra: [
        { se: { flag: 'mr_avela_no_rio' }, txt: 'O corpo que o rio devolveu está deitado no último degrau, de costas, de mãos cruzadas, de rosto em paz, e a água passa por cima dos pés dela devagar.' },
        { se: { flag: 'mr_avela_cantada' }, txt: 'Olga conta, entre uma colherada e outra que ninguém toma, que a Clareira inteira cantou o buraco do refrão na fogueira. — Até os velhos de trinta anos — diz. — Até os que não sabiam a letra.' },
        { se: { semFlag: 'mr_avela_testemunha' }, txt: 'Olga não pergunta por que vocês não estavam lá. Dá um tapa leve na nuca de quem estiver mais perto, com carinho, como dava nela.' }
      ],
      fx: [{ flag: 'mr_avela_luto' }, { missao: 'mr_avela', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Cantar a cantiga, e deixar o buraco para Olga', ir: 'reliquia' },
        { t: 'Segurar a vela enquanto Olga reza para os deuses em que não reza', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'reliquia' }
      ]
    },
    reliquia: {
      txt: [
        'Quando a água leva tudo, Olga tira do bolso um papel de casca dobrado e entrega a vocês. É a cantiga de ninar, escrita por Avelã com a letra miúda dela, inteira, verso por verso. No lugar do buraco do refrão, ela deixou o espaço em branco. Embaixo, escreveu: para quem estiver perto.',
        'Olga conta o que a Clareira decidiu: na colheita que vem, ninguém vai fazer a fila. Nenhuma nuca à mostra. A Fila Vazia, já estão chamando. O Mordomo novo vai ter de contar sozinho, numa clareira sem ninguém.'
      ],
      op: [
        { t: 'Aceitar a cantiga com buraco', fx: [{ dom: 'mr_dom_cantiga', em: 'escolher' }], ir: 'ninho' },
        { t: 'Pedir que Olga fique com ela', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'ninho' }
      ]
    },
    ninho: {
      txt: [
        'Na volta, na trilha das samambaias, esperam três pessoas de túnica clara e olhos de ouro pintados nas pálpebras. Uma delas carrega um ovo de barro dourado, oco, com uma tampa. — Viemos pela cinza da parteira — diz, com doçura. — O fogo dela subiu acima das copas, alto, alto, até o Grande Rei. Cinza assim choca ovos de ouro. Ela é nossa, sem saber.',
        'Olga Azevinho, que não é da madrugada e acredita em sopa, olha para os três de cima a baixo.'
      ],
      op: [
        { t: 'Dizer que a cinza já foi para o rio, e que o fogo dela não subiu para rei nenhum', teste: { per: 'religiao', cd: 14 }, ok: 'negado', falha: 'insistem' },
        { t: 'Deixar Olga responder', ir: 'olga' },
        { t: 'Mostrar o caminho do rio a eles: que procurem lá', fx: [{ flag: 'mr_avela_pintado' }], ir: 'rio_abaixo' }
      ]
    },
    negado: {
      txt: '— O fogo dela não subiu para ninguém — diz {ator}. — Ela acendeu vela para ver o rosto de quem chegava. Só isso. E a cinza é do rio. — Os três inclinam a cabeça, com pena, e se afastam pela trilha, abraçados ao ovo vazio. Um deles, o mais moço, olha para trás uma vez, como quem quer perguntar alguma coisa.',
      fx: [{ flag: 'mr_avela_negado' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Esperar o mais moço voltar', ir: 'fim' },
        { t: 'Seguir com Olga', ir: 'fim' }
      ]
    },
    insistem: {
      txt: 'Eles escutam, sorrindo, e não saem do caminho. Até Olga Azevinho passar no meio deles com a panela de sopa, sem pedir licença, como quem passa no meio de galinhas. Eles abrem caminho, ofendidos e gentis.',
      fx: [{ flag: 'mr_avela_negado' }],
      op: [
        { t: 'Passar atrás de Olga', ir: 'fim' },
        { t: 'Rir', ir: 'fim' }
      ]
    },
    olga: {
      txt: '— A cinza é do rio — diz Olga. — E vocês são uns abutres de olho pintado. Eu acredito nos deuses, e por isso mesmo não acredito em vocês. Saiam da trilha, que a sopa esfria. — Eles saem. Olga, depois, chora o caminho todo até o Asilo, de panela na mão.',
      fx: [{ flag: 'mr_avela_negado' }],
      op: [
        { t: 'Carregar a panela para ela', ir: 'fim' },
        { t: 'Ir ao lado dela, calado', ir: 'fim' }
      ]
    },
    rio_abaixo: {
      txt: 'Os três agradecem e descem para o rio com o ovo, felizes. Passam a noite na beira da água, tentando pegar a correnteza com as mãos, cantando três notas iguais. De manhã ainda estão lá, de ovo vazio, e o rio continua indo para o centro do mundo sem dar nada a ninguém.',
      op: [
        { t: 'Deixá-los lá', ir: 'fim' },
        { t: 'Voltar e dizer que o rio não devolve o que é dele', fx: [{ limpa: 'mr_avela_pintado' }, { flag: 'mr_avela_negado' }], ir: 'fim' }
      ]
    },
    fim: {
      txt: 'No Asilo da Raiz, naquela noite, a irmã Olga acende uma vela num pires, no meio da sala dos velhos, pela primeira vez na vida dela. Para ver os olhos de um velho que treme. Não reza. Canta, desafinada, a cantiga com o buraco, e os velhos de trinta anos cantam o buraco.',
      op: [
        { t: 'Cantar o buraco com eles', fim: true },
        { t: 'Ir embora antes que alguém veja a vela', fim: true },
        { t: 'Ficar vigiando a porta do Asilo a noite inteira', fx: [{ dias: 1 }], fim: true }
      ]
    }
  }
});

C.rumor({ reg: ['aelvarin', 'planicie_rubra'], txt: 'Na Clareira do Dízimo queimaram uma parteira de cabelo branco, e a aldeia, em fila, de nuca à mostra, cantou o pedaço que faltava da cantiga dela. O Mordomo que acendeu a fogueira tirou a túnica verde e entrou na fila.', se: [{ flag: 'mr_avela_morto' }, { flag: 'mr_avela_cantada' }] });
C.rumor({ reg: 'aelvarin', txt: 'Na colheita, a Clareira do Dízimo não fez a fila. Ninguém. Os Mordomos contaram os anos de uma clareira vazia, e dizem que a casca da lista rachou na mão do Mordomo novo. Chamam de a Fila Vazia.', se: [{ flag: 'mr_avela_morto' }, { flag: 'mr_avela_luto' }] });
C.rumor({ reg: 'aelvarin', txt: 'Na Aldeia do Musgo, a lista do Dízimo dobrou de repente, e ninguém sabe por quê. Uma parteira de cabelo branco chegou lá logo depois e acende vela nos partos. O Mordomo finge que não vê.', se: { flag: 'mr_avela_musgo' } });

mrFora('avela', {
  reg: 'aelvarin', prazo: 8, pron: 'ela', lugar_n: 'a escadaria do rio, ao pé da Ponte Partida',
  longe: [{ nivel: 7 }],
  longe_t: 'O Buraco do Refrão',
  longe_txt: [
    'Numa barraca de estrada, uma vendedora de raiz de Aelvarin cantarola uma cantiga de ninar e para no meio do refrão, num buraco. Quando vocês perguntam, ela conta: na Clareira do Dízimo, queimaram uma parteira na Fogueira de Ensinar, por acender vela de madrugada.',
    '— Ela cantava isso no fogo — diz a vendedora. — E parava aqui. E a aldeia, de nuca à mostra, cantava o pedaço que faltava. Agora todo mundo canta assim. Com o buraco.'
  ],
  longe_log: 'Contaram que na Clareira do Dízimo queimaram uma parteira que acendia vela, e que a aldeia cantou com ela o buraco do refrão.',
  noticia_t: 'A Carta de Olga',
  noticia_txt: [
    'A carta vem numa folha de casca, com a letra grande e torta de Olga Azevinho, e manchada de alguma coisa que pode ser sopa e pode ser choro.',
    '"Queimaram a burra. Na véspera da colheita. Ela procurou vocês na fila, nuca por nuca, antes de começar a cantar. Depois cantou. A Clareira cantou o buraco. Eu cantei também, eu que não sei cantar."'
  ],
  noticia_log: 'Avelã Bétula foi queimada na Fogueira de Ensinar, na Clareira do Dízimo. Vocês não chegaram a tempo.',
  depois_txt: 'Embaixo: "Guardei a cinza, contra a lei. Vou levar ao rio, na escadaria velha da Ponte Partida, como ela sabia. Se vierem, venham lá."',
  rumor: 'Em Aelvarin, as mães cantam agora uma cantiga de ninar com um buraco no refrão. Dizem que é de uma parteira que os Mordomos queimaram, e que quem estiver perto tem de cantar o pedaço que falta.'
});

/* =====================================================================
   ESTÊVÃO PEDREIRO (Véu): o cais, a Ilha dos Sinos, a Ilhota, o Oráculo e o Mar
   ===================================================================== */
const MR_EST_VIVO = [{ semFlag: 'mr_estevao_morto' }, { semFlag: 'mr_estevao_salvo' }, { semFlag: 'mr_estevao_preso' }];
const MR_EST_LACO = [{ flag: 'mr_estevao_conhecido' }, { semFlag: 'mr_estevao_sinal' }].concat(MR_EST_VIVO);
const MR_EST_MORRE = [{ flag: 'mr_estevao_morto' }, { flag: 'mr_estevao_testemunha' }, { soma: 'mr_mortos', v: 1 }, { soma: 'mr_testemunhos', v: 1 }, { missao: 'mr_estevao', etapa: 4 }];

/* --- conhecer: os nomes nas costas das pedras do cais --- */
C.acao('porto_ossos', { t: 'Ver o que o homem de mãos enormes grava nas pedras do quebra-mar', cena: 'mr_estevao_porto', se: [{ flag: 'prologo_fim' }, { nivel: 2 }, { semFlag: 'mr_estevao_porto' }, { semFlag: 'mr_estevao_sinal' }].concat(MR_EST_VIVO), uma: true, ico: 'olho' });
C.cena('mr_estevao_porto', {
  t: 'As Costas das Pedras',
  nos: {
    ini: {
      txt: [
        'No quebra-mar do Porto dos Ossos, onde as ondas batem cinzentas, um homem de mãos enormes e pó de pedra no cabelo está sentado numa pedra, com um cinzel e um martelinho, gravando alguma coisa nas costas de outra pedra, a que fica virada para a terra, onde o mar não bate.',
        'De perto, vocês leem: nomes. Miúdos, fundos, um embaixo do outro, cada um com o nome de uma ilha ao lado. Caetano, das Algas. Rosário, dos Sinos. Um nome de peixe, riscado, e o nome de gente escrito por cima. Ele grava devagar, conversando baixinho com a pedra. — Fica quieta. Você é teimosa. Vai ser um bom muro.'
      ],
      extra: [
        { se: { flag: 'mr_madrugada' }, txt: 'É o homem calado da madrugada da Turfeira, o da pedra sem furo. Ele sorri com os olhos quando os vê.' },
        { se: { flag: 'h_mara_conheceu' }, txt: 'Na ponta do cais, a Capitã Mara Cordasal olha para o homem do cinzel, olha para vocês e vira as costas, de propósito, como quem não viu nada.' }
      ],
      fx: [{ flag: 'mr_estevao_porto' }],
      op: [
        { t: 'Perguntar de quem são os nomes', ir: 'nomes' },
        { t: 'Ficar de olho no Vigia do cais enquanto ele grava', teste: { per: 'percepcao', cd: 12 }, ok: 'vigia', falha: 'nomes' }
      ]
    },
    vigia: {
      txt: 'Um Vigia do Véu de coral nos braços desce o cais, olhando as pedras. Vocês assobiam. O homem do cinzel vira a pedra de frente para o mar, sem pressa, e começa a conversar com ela sobre o tempo. O Vigia passa, não vê nada além de um canteiro maluco e segue.',
      fx: [{ soma: 'mr_estevao_laco', v: 1 }],
      op: [
        { t: 'Perguntar de quem são os nomes', ir: 'nomes' },
        { t: 'Rir do canteiro que conversa com pedra', ir: 'nomes' }
      ]
    },
    nomes: {
      txt: [
        'Ele não responde logo. Termina a letra. Depois diz, olhando para o mar: — Das crianças das pedras. As do Tributo. Ninguém pode dizer os nomes, nas ilhas. — Pausa comprida. — Eu talhei as pedras delas. Mil. Na Ilhota das Pedras Furadas. Um dia parei.',
        'Na ponta do cais, um barco de pesca sem bandeira espera com a vela baixa, e uma mulher, seus filhos e um velho descem a escada para ele, depressa, de trouxa na mão. Estêvão os ajuda a embarcar sem olhar para eles, de costas para a cidade. O barco solta e vai. — O Barco das Famílias — diz ele, baixo. — Leva quem foge do Tributo. Não pergunta para onde.'
      ],
      fx: [{ flag: 'mr_estevao_conhecido' }, { descobre: 'ilha_sinos' }, { descobre: 'm2_pedreira_furos' }, { xp: 30 }, { log: 'Estêvão Pedreiro, canteiro das Pedras Furadas, que talhou mil pedras do Tributo e parou, grava nas costas das pedras os nomes das crianças das pedras e ajuda o Barco das Famílias.' }],
      op: [
        { t: 'Perguntar o nome dele', ir: 'nome' },
        { t: 'Ajudar a gravar o último nome', fx: [{ soma: 'mr_estevao_laco', v: 1 }], ir: 'nome' }
      ]
    },
    nome: {
      txt: 'Ele limpa o pó da pedra com a palma enorme. — Estêvão. Pedreiro. — É tudo. Depois, sorrindo com os olhos, que é o jeito dele: — Na Ilha dos Sinos Mudos tem umas grutas onde a maré não entra. Se um dia precisarem sumir no mar, é lá. Eu estou sempre por lá, falando com as pedras. Elas respondem mais do que gente.',
      op: [
        { t: 'Prometer procurá-lo na Ilha dos Sinos', fim: true },
        { t: 'Perguntar o que as pedras respondem', ir: 'pedras' }
      ]
    },
    pedras: {
      txt: '— Que estão cansadas de levar gente para o fundo — diz Estêvão, simples, sem sorrir. — Pedra foi feita para muro. Para farol. Para soleira de casa. Não para isso. — E volta a gravar.',
      op: [
        { t: 'Ficar ao lado dele um tempo', fim: true },
        { t: 'Ir embora pelo cais', fim: true }
      ]
    }
  }
});

/* --- o laço: as grutas da Ilha dos Sinos --- */
C.acao('ilha_sinos', { t: 'Procurar o canteiro calado nas grutas da maré', cena: 'mr_estevao_sinos', se: MR_EST_LACO.concat([{ semFlag: 'mr_estevao_sinos' }, { nivel: 4 }]), ico: 'fala' });
C.cena('mr_estevao_sinos', {
  t: 'As Grutas onde a Maré Não Entra',
  trilha: 'conversa',
  nos: {
    ini: {
      txt: [
        'Na Ilha dos Sinos Mudos, os sinos da torre não tocam desde que alguém lhes tirou os badalos, e o silêncio da ilha tem um peso de coisa que espera. Estêvão está na praia, de joelhos, escolhendo pedras, uma por uma, e conversando com cada uma.',
        'Leva vocês por uma fenda no rochedo até as grutas: salas de pedra seca, altas, que a maré cheia rodeia e não entra. Nas paredes de uma delas, do chão até onde a mão alcança, há nomes. Os mesmos nomes do quebra-mar, e muitos mais. — Aqui o mar não leva — diz Estêvão.'
      ],
      fx: [{ flag: 'mr_estevao_sinos' }, { flag: 'mr_estevao_vinculo' }, { soma: 'mr_estevao_laco', v: 1 }, { missao: 'mr_estevao', etapa: 0 }],
      op: [
        { t: 'Ajudar a gravar um nome na parede', teste: { atr: 'for', cd: 12 }, ok: 'grava', falha: 'grava_mal' },
        { t: 'Perguntar quantos nomes são', ir: 'quantos' }
      ]
    },
    grava: {
      txt: 'O cinzel entra na pedra e a pedra deixa. Vocês gravam o nome que ele dita, letra por letra, de uma menina da Ilha das Algas. Quando acabam, Estêvão passa a mão por cima e diz para a parede: — Essa é a Clara. Cuida dela. — E sorri com os olhos para vocês.',
      op: [
        { t: 'Perguntar quantos nomes são', ir: 'quantos' },
        { t: 'Perguntar por que ele parou de talhar', ir: 'culpa' }
      ]
    },
    grava_mal: {
      txt: 'O cinzel escorrega e risca a pedra torta. Estêvão pega a mão de vocês, enorme em cima da de vocês, e guia o cinzel devagar. — Pedra não gosta de pressa — diz. — Nome também não.',
      op: [
        { t: 'Gravar de novo, com ele', ir: 'grava' },
        { t: 'Perguntar quantos nomes são', ir: 'quantos' }
      ]
    },
    quantos: {
      txt: '— Seiscentos e quarenta — diz ele. — Faltam trezentos e sessenta para mil. Os outros eu não sei o nome. — Ele toca uma parte lisa da parede, sem nada. — Esses ficam aqui. Sem nome. Mas aqui.',
      op: [
        { t: 'Perguntar por que ele parou de talhar', ir: 'culpa' },
        { t: 'Tocar a parede lisa também', ir: 'culpa' }
      ]
    },
    culpa: {
      txt: [
        '— Porque cada pedra que eu fazia tinha um furo do tamanho de um pulso pequeno — diz Estêvão, e é a frase mais comprida que vocês já o ouviram dizer. — Eu fazia bem. Eu era o melhor da Ilhota. Um dia eu vi na praia a pedra que eu tinha feito, amarrada. O resto eu não digo. — Ele para. Não diz mais.',
        'Depois: — Eu devo mil. Um dia eu pago. — E vocês entendem, pela primeira vez, que ele não está falando de dinheiro, e que é perigoso andar com alguém que quer pagar assim.'
      ],
      op: [
        { t: 'Dizer a ele que ninguém cobra essa dívida', ir: 'dorme' },
        { t: 'Ficar calado ao lado dele', ir: 'dorme' }
      ]
    },
    dorme: {
      txt: '— Eu cobro — diz Estêvão, com doçura. Depois aponta o fundo da gruta, onde há esteiras e uma moringa d’água. — Durmam aqui, se quiserem. A maré sobe, a gruta fica no meio do mar, e ninguém chega. Nem Vigia. Nem sonho ruim.',
      op: [
        { t: 'Dormir na gruta, cercados pelo mar', descanso: 'longo' },
        { t: 'Agradecer e voltar antes da maré', fim: true }
      ]
    }
  }
});

/* --- o vínculo do nome: a pedra que o mar não leva --- */
C.acao('ilha_sinos', { t: 'Pedir a Estêvão que grave o seu nome', cena: 'mr_estevao_pedra', vinculo: 'nome', se: [{ flag: 'mr_estevao_sinos' }, { semFlag: 'mr_estevao_pedra' }].concat(MR_EST_VIVO), ico: 'mao' });
C.cena('mr_estevao_pedra', {
  t: 'Uma Pedra que o Mar Não Leva',
  nos: {
    ini: {
      txt: [
        '{dono} diz a Estêvão o que quer: que o nome fique, depois. Ele escuta, olhando para o mar. Depois leva {dono} até o alto da ilha, acima da torre dos sinos mudos, onde há um rochedo que nenhuma maré do mundo alcança, nem a das tempestades grandes.',
        'Ali, sem pressa, a tarde inteira, ele talha o nome de {dono} no rochedo, fundo, em letra grande, de canteiro. Não pergunta por quê. Quando acaba, sopra o pó e diz: — Esse fica. Mais que eu. Mais que você. Mais que a ilha, talvez.'
      ],
      fx: [{ flag: 'mr_estevao_pedra' }, { soma: 'mr_estevao_laco', v: 1 }],
      op: [
        { t: 'Perguntar se ele gravaria o dele também', ir: 'dele' },
        { t: 'Passar a mão no nome, calado', ir: 'dele' }
      ]
    },
    dele: {
      txt: '— O meu não — diz Estêvão. — O meu fica com quem lembrar. — Ele guarda o cinzel. — Um nome gravado não é o feito. O feito é seu. Isso aqui só é a pedra dizendo que você passou.',
      op: [
        { t: 'Agradecer', fim: true },
        { t: 'Gravar, com a faca, um traço pequeno ao lado: por ele', fim: true }
      ]
    }
  }
});

/* --- a Ilhota das Pedras Furadas: os nomes na praça --- */
C.acao('m2_pedreira_furos', { t: 'Procurar Estêvão na Ilhota onde ele talhava', cena: 'mr_estevao_pedreira', se: MR_EST_LACO.concat([{ flag: 'mr_estevao_vinculo' }, { semFlag: 'mr_estevao_pedreira' }, { nivel: 5 }]), ico: 'fala' });
C.cena('mr_estevao_pedreira', {
  t: 'Os Nomes na Praça da Ilhota',
  nos: {
    ini: {
      txt: [
        'Na Ilhota das Pedras Furadas, o barulho dos cinzéis não para: pedras redondas, todas do mesmo tamanho, todas com um furo do tamanho de um pulso pequeno, empilhadas na praia como pão numa padaria. O Mestre Canteiro mede cada uma numa balança de bronze. Os canteiros não olham para o furo.',
        'Estêvão não está gravando. Está de pé no meio da praça da Ilhota, no dia do mercado, diante de todo mundo, lendo em voz alta, devagar, os nomes que ninguém pode dizer. Caetano, das Algas. Rosário, dos Sinos. Clara, das Algas. Os canteiros param os cinzéis. Ninguém respira.'
      ],
      fx: [{ flag: 'mr_estevao_pedreira' }, { soma: 'mr_estevao_laco', v: 1 }, { missao: 'mr_estevao', etapa: 1 }],
      op: [
        { t: 'Tirá-lo da praça antes que chegue o Vigia', teste: { per: 'persuasao', cd: 14 }, ok: 'tira', falha: 'vigia' },
        { t: 'Ficar ao lado dele, enquanto ele lê', ir: 'vigia' },
        { t: 'Puxá-lo à força', teste: { per: 'atletismo', cd: 16 }, ok: 'tira', falha: 'vigia' }
      ]
    },
    vigia: {
      txt: [
        'Um Vigia do Véu chega à praça, de coral nos braços, e para diante dele. Estêvão não para de ler. O Vigia espera o nome terminar, e anota o nome do canteiro num tablete de cera, com cuidado de escrivão. Não o leva: na lei das Marés, quem diz os nomes não é levado pelo Vigia. É declarado pela Sibila. — O oráculo vai saber de você — diz o Vigia, e vai embora.',
        'Estêvão termina a lista. Depois senta no chão da praça, cansado, como quem carregou pedra o dia inteiro.'
      ],
      fx: [{ flag: 'mr_estevao_anotado' }],
      op: [
        { t: 'Sentar ao lado dele', ir: 'farol' },
        { t: 'Perguntar se ele quer morrer', ir: 'farol' }
      ]
    },
    tira: {
      txt: 'Vocês o levam para fora da praça antes de o Vigia chegar, ele resistindo pouco, porque é grande e gentil demais para empurrar alguém. Na praia, ele olha para vocês com tristeza. — Faltavam doze — diz. — Eu leio amanhã. — E vocês entendem que ele vai ler.',
      op: [
        { t: 'Perguntar se ele quer morrer', ir: 'farol' },
        { t: 'Pedir que ele não leia amanhã', ir: 'farol' }
      ]
    },
    farol: {
      txt: [
        '— Não quero morrer — diz Estêvão, olhando o mar. — Quero pagar. É diferente, mas acaba no mesmo lugar, eu sei. — Ele aponta, longe, no horizonte, uma ilha com uma torre apagada. — A Ilha do Farol. O farol de lá não acende há muito tempo. É proibido. Eu queria acender. Para os barcos. E para os outros.',
        'Antes de vocês irem, ele procura na praia, demora, e acha: uma pedra lisa, cinzenta, sem furo nenhum. Põe na mão de vocês. — Essa não leva ninguém.'
      ],
      fx: [{ item: 'mr_pedra_sem_furo' }, { log: 'Estêvão Pedreiro leu em voz alta, na praça da Ilhota, os nomes das crianças das pedras. Ele quer acender o farol da Ilha do Farol, "para os barcos e para os outros".' }],
      op: [
        { t: 'Guardar a pedra sem furo', fim: true },
        { t: 'Dizer que um dia o farol acende', fim: true }
      ]
    }
  }
});

/* --- o sinal: devedor do mar --- */
C.gatilho({ id: 'mr_estevao_g_sinal', se: [{ flag: 'mr_estevao_conhecido' }, { nivel: 7 }, { semFlag: 'mr_estevao_sinal' }].concat(MR_EST_VIVO), cena: 'mr_estevao_sinal' });
C.cena('mr_estevao_sinal', {
  t: 'Devedor do Mar',
  nos: {
    ini: {
      txt: [
        'Nas Marés, as notícias vêm pelo mar, e esta vem num barco de pesca sem bandeira, o do Barco das Famílias. O barqueiro conta baixo: a Sibila da Concha falou. Do fundo do véu, na Torre de Coral, declarou o canteiro Estêvão devedor do mar, por talhar e dizer os nomes que não se dizem.',
        'Devedor do mar não é preso. Não precisa: o mar sabe onde ele está. Na lua nova seguinte, o que se deve ao mar se paga ao mar. E Estêvão, conta o barqueiro, não fugiu. Pegou um barco e foi para a Ilha do Farol, esperar a lua nova lá. — Disse que lá era o lugar dele — diz o barqueiro. — Que lá tem uma pedra que ele deixou por terminar.'
      ],
      extra: [{ se: { flag: 'mr_estevao_anotado' }, txt: 'Vocês lembram do Vigia na praça da Ilhota, escrevendo o nome dele num tablete de cera, com cuidado de escrivão.' }],
      fx: [{ flag: 'mr_estevao_sinal' }, { missao: 'mr_estevao', etapa: 2 }, { descobre: 'ilha_farol' }, { log: 'A Sibila da Concha declarou Estêvão Pedreiro devedor do mar. Ele foi para a Ilha do Farol esperar a lua nova.' }],
      op: [
        { t: 'Perguntar ao barqueiro o que acontece na lua nova da Ilha do Farol', ir: 'lua' },
        { t: 'Pedir ao barqueiro que leve vocês até lá', ir: 'lua' }
      ]
    },
    lua: {
      txt: [
        '— A lua nova é a do Tributo — diz o barqueiro, como quem fala de coisa sabida. — Na praia das pedras furadas, o patrão da ilha tira os seixos do pote. Um sai preto. A casa do seixo preto dá ao mar o que a lei manda. — Ele não diz o quê. Nas Marés ninguém precisa dizer.',
        '— Ele vai se oferecer — diz o barqueiro, olhando para o fundo do barco. — No lugar de quem sair. Vocês sabem que vai. Ele procura isso faz anos. — Pausa. — A gente do Barco podia avisar as mães da ilha. Podia juntar barco. Mas contra os Coletores e as barcas brancas do Cais do Coral, nunca ninguém fez nada. Nunca.'
      ],
      op: [
        { t: 'Pedir ao Barco das Famílias que avise as mães da ilha e junte os barcos', fx: [{ flag: 'mr_estevao_maes' }, { log: 'O Barco das Famílias vai avisar as mães da Ilha do Farol e juntar barcos para a lua nova.' }], ir: 'parte' },
        { t: 'Dizer que vão sozinhos, para não pôr mais ninguém em risco', ir: 'parte' }
      ]
    },
    parte: {
      txt: 'O barqueiro acena com a cabeça e solta a vela. — A lua nova não espera ninguém — diz. — E o mar também não.',
      op: [
        { t: 'Partir para a Ilha do Farol', fim: true },
        { t: 'Apertar na mão a pedra sem furo, e partir', se: { item: 'mr_pedra_sem_furo' }, fim: true },
        { t: 'Olhar para o mar um tempo antes de ir', fim: true }
      ]
    }
  }
});

C.gatilho({ id: 'mr_estevao_g_preso', se: [{ flag: 'mr_estevao_sinal' }, { nivel: 8 }].concat(MR_EST_VIVO), cena: 'mr_estevao_preso' });
C.cena('mr_estevao_preso', {
  t: 'A Lua Nova',
  nos: {
    ini: {
      txt: [
        'O céu de noite fica mais escuro a cada dia, e todo mundo nas Marés sabe contar quantos faltam. A lua nova está chegando. Na Ilha do Farol, contam os pescadores, um canteiro de mãos enormes passa os dias na praia das pedras furadas, terminando uma pedra que tinha deixado pela metade, e conversando com ela.',
        'Ele não se esconde. Ninguém o prende. O mar sabe onde ele está.'
      ],
      fx: [{ flag: 'mr_estevao_preso' }, { missao: 'mr_estevao', etapa: 3 }, { log: 'A lua nova está chegando. Estêvão Pedreiro espera na praia das pedras furadas da Ilha do Farol.' }],
      op: [
        { t: 'Partir para a Ilha do Farol', fim: true },
        { t: 'Contar os dias que faltam, e partir', fim: true }
      ]
    }
  }
});

/* --- o martírio: o Oráculo e o Mar --- */
const MR_EST_PEND = [{ flag: 'mr_estevao_preso' }, { semFlag: 'mr_estevao_morto' }, { semFlag: 'mr_estevao_salvo' }];
C.chegada('ilha_farol', { cena: 'mr_estevao_mar', se: MR_EST_PEND, uma: true });
C.acao('ilha_farol', { t: 'Descer à praia das pedras furadas na noite da lua nova', cena: 'mr_estevao_mar', se: MR_EST_PEND, ico: 'caveira' });
C.cena('mr_estevao_mar', {
  t: 'O Oráculo e o Mar',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'É noite de lua nova na Ilha do Farol, e não há luz nenhuma no céu nem na torre. Na praia das pedras furadas, as famílias da ilha estão de pé em silêncio, cada uma junto da sua porta de casa desenhada na areia. Os Coletores das Marés, de coral nos braços, seguram lanternas cobertas. No mar, perto da arrebentação, esperam as barcas brancas do Cais do Coral, de remos levantados.',
        'Na frente de todos, coberta por um véu que vai até a areia, está a Sibila da Concha, que veio da Torre de Coral para ver a dívida ser paga. O patrão da ilha põe a mão num pote de barro e tira um seixo. Branco. Outro. Branco. Outro. Preto.',
        'O seixo preto é da casa de Rosa Vazante. Rosa não grita. Fica branca como o véu da Sibila. A lei das Marés diz o que a casa do seixo preto dá ao mar, e diz também que, se não der, vai a mãe. Antes que qualquer Coletor dê um passo para a casa de Rosa, Estêvão sai do meio do povo, enorme, com pó de pedra no cabelo, e diz, alto: — Vou eu.'
      ],
      extra: [
        { se: { flag: 'h_farol_aceso' }, txt: 'No alto da torre, o farol que alguém acendeu contra a lei joga uma luz branca sobre o mar, varrendo a praia de tempos em tempos. Os Coletores não conseguem apagar.' },
        { se: { flag: 'mr_estevao_maes' }, txt: 'Na beira das dunas, vocês veem os barcos do Barco das Famílias, encostados, de vela baixa. E veem as mães da ilha olhando umas para as outras, com lampiões apagados na mão.' },
        { se: { imp: 'veu', v: 'morto' }, txt: 'A Imperatriz Afogada não está mais no Palácio, e o céu das Marés tem uma rachadura que brilha à noite. Os da Concha cobram assim mesmo: dizem que a culpa da Queda é de quem disse os nomes.' }
      ],
      op: [
        { t: 'Esperar a resposta da Sibila', ir: 'sibila' },
        { t: '[As mães e o Barco] Dar o sinal: nenhum Tributo esta noite', se: { flag: 'mr_estevao_maes' }, ir: 'levante' },
        { t: 'Não ficar para ver', ir: 'longe' }
      ]
    },
    sibila: {
      txt: [
        'A praia inteira olha para a Sibila. Em mil anos, a Sibila nunca aceitou outro. Ela fica parada debaixo do véu tanto tempo que as ondas trocam de lado. Depois fala, e a voz sai de muito longe, como de dentro de uma concha. — O que talhou mil pedras vai na pedra que ficou por talhar.',
        'Rosa Vazante pega a mão da filha e vai para casa. As duas sobem a duna sem olhar para trás, a porta da casa se fecha, e ninguém da praia as vê de novo naquela noite. A criança vive. Vai crescer sem saber o nome do homem que foi no lugar dela.',
        'Um Coletor traz a última pedra que Estêvão talhou, a que ele terminou nesses dias na praia: redonda, perfeita, com o furo do tamanho de um pulso. Estêvão estende o braço, ele mesmo. Enquanto o Coletor faz o nó de pescador, Estêvão conversa com a pedra, baixinho, como sempre. — Desculpa. Você ia ser muro.'
      ],
      op: [
        { t: 'Ficar na beira da água, onde ele possa ver vocês', ir: 'praia' },
        { t: 'Tentar ainda impedir, sozinhos', ir: 'sozinhos' }
      ]
    },
    sozinhos: {
      txt: 'Vocês avançam pela areia. Os Coletores se viram, de ganchos de coral na mão, e das barcas brancas saltam remadores para a água rasa. Estêvão, de braço amarrado, olha para vocês e balança a cabeça, devagar. — Não — diz. — Deixa eu pagar.',
      op: [
        { t: 'Lutar assim mesmo', luta: { inim: [['mr_coletor', 3], ['mr_remador', 2]], ok: 'sozinhos_vencem', fuga: 'praia', derrota: 'derrubados', titulo: 'Os Coletores do Tributo' } },
        { t: 'Parar, e ficar na beira da água', ir: 'praia' }
      ]
    },
    sozinhos_vencem: {
      txt: [
        'Os Coletores caem na areia, e os remadores fogem para as barcas. Vocês correm para Estêvão, mas ele já entrou na água. Anda para o fundo, sozinho, abraçado à pedra como a um irmão, sem ninguém empurrar. Vocês gritam. Ele não se vira.',
        '— Mil — diz, com a água no peito. — Esta é a última. — E a onda seguinte passa por cima dele.'
      ],
      op: [
        { t: 'Mergulhar e cortar a corda', teste: { per: 'atletismo', cd: 15, quem: 'melhor' }, ok: 'corta', falha: 'fundo' },
        { t: 'Ficar na beira, sem conseguir entrar', ir: 'fundo' }
      ]
    },
    praia: {
      txt: [
        'Estêvão anda para o mar com a pedra nos braços, sem ninguém empurrar, e procura vocês com os olhos na beira da água. Acha. Sorri com os olhos, do jeito dele. O mar sobe pelas pernas dele, pela cintura. A Sibila não se mexe. Os Coletores também não.',
        'Quando a água chega ao peito, ele para e olha para a torre apagada da ilha, uma vez.'
      ],
      op: [
        { t: 'Acender um lampião na praia, contra o costume', ir: 'lampioes' },
        { t: 'Mergulhar depois que ele afundar e cortar a corda', teste: { per: 'atletismo', cd: 15, quem: 'melhor' }, ok: 'corta', falha: 'fundo' },
        { t: 'Ficar em silêncio, olhando para ele até o fim', ir: 'fundo' },
        { t: '[O farol aceso] Olhar para onde ele olha', se: { flag: 'h_farol_aceso' }, ir: 'luz' }
      ]
    },
    lampioes: {
      txt: [
        'Na noite do Tributo é proibido acender luz na praia. Vocês acendem. Um lampião só, pequeno, na beira da água. E então, uma por uma, as mães da ilha, de pé ao lado das portas desenhadas na areia, destampam os lampiões que traziam apagados e acendem também. Dez, vinte, a praia inteira, contra o costume, contra os Coletores, contra a Sibila.',
        'Estêvão vê. A praia acesa, de ponta a ponta, como um farol deitado. Ele sorri, com os olhos e com a boca, pela primeira vez. E deixa o mar subir.',
        'Vocês não olham para a água. Olham para as mães, de lampião na mão, que não apagam, e para a Sibila debaixo do véu, que pela primeira vez em mil anos vira o rosto.'
      ],
      fx: MR_EST_MORRE.concat([{ flag: 'mr_estevao_paz' }, { flag: 'mr_estevao_luzes' }, { log: 'Estêvão Pedreiro foi entregue ao mar na Ilha do Farol, no lugar de quem o seixo preto escolheu. As mães da ilha acenderam lampiões na praia, contra o costume, e ele afundou olhando a luz.' }]),
      op: [
        { t: 'Ficar com o lampião aceso até o dia', ir: 'coletor' },
        { t: 'Entrar na água até a cintura, onde ele entrou', ir: 'coletor' }
      ]
    },
    luz: {
      txt: [
        'Ele olha para a torre. O farol que alguém acendeu contra a lei passa a luz branca sobre o mar, devagar, e a luz passa por ele uma vez, de cabelo cheio de pó de pedra, de olhos abertos. Ele queria acender aquele farol. Alguém acendeu. Ele vê.',
        'Na volta seguinte da luz, o mar está liso, e não há mais ninguém na água. Vocês olham para a torre, que não para de girar.'
      ],
      fx: MR_EST_MORRE.concat([{ flag: 'mr_estevao_paz' }, { flag: 'mr_estevao_luzes' }, { log: 'Estêvão Pedreiro foi entregue ao mar na Ilha do Farol, no lugar de quem o seixo preto escolheu. Afundou olhando a luz do farol aceso.' }]),
      op: [
        { t: 'Olhar a luz girar até o dia', ir: 'coletor' },
        { t: 'Fechar os olhos', ir: 'coletor' }
      ]
    },
    fundo: {
      txt: 'O mar sobe por cima dele sem barulho, como um lençol. Vocês ficam na beira da água, e a última coisa que veem é o pó de pedra do cabelo dele boiando um instante na espuma, branco, e sumindo. A praia fica em silêncio. Ninguém se mexe por muito tempo.',
      fx: MR_EST_MORRE.concat([{ flag: 'mr_estevao_paz' }, { log: 'Estêvão Pedreiro foi entregue ao mar na Ilha do Farol, amarrado à última pedra que talhou, no lugar de quem o seixo preto escolheu.' }]),
      op: [
        { t: 'Ficar na beira até o dia clarear', ir: 'coletor' },
        { t: 'Entrar na água até onde der', ir: 'coletor' }
      ]
    },
    corta: {
      txt: [
        'A água é preta e gelada. A pedra puxa para baixo como se tivesse fome. Vocês acham a corda pelo tato, o nó de pescador, e cortam, e o puxam pela gola, e sobem. Na praia, arrastam Estêvão para a areia, enorme, pesado, encharcado.',
        'Ele está vivo. Tosse água. Olha para quem cortou, e não diz nada de bravo. Mas o frio da lua nova já entrou, e o mar já entrou, e ele treme de um jeito que não para. Sabe antes de vocês. — Não deu para pagar — diz, baixinho, sorrindo. — Fica para outro.',
        'Morre ali, na areia das pedras furadas, de frio e de água, nos braços de quem cortou a corda, antes de o dia clarear. Os Coletores não chegam perto. A Sibila não diz nada.'
      ],
      fx: MR_EST_MORRE.concat([{ flag: 'mr_estevao_paz' }, { flag: 'mr_estevao_resgatado' }, { flag: 'mr_estevao_corpo' }, { log: 'Vocês cortaram a corda de Estêvão Pedreiro debaixo d’água. Ele voltou à tona e morreu na praia, de frio e de água, nos braços de quem cortou.' }]),
      op: [
        { t: 'Ficar com ele nos braços até o dia', ir: 'coletor' },
        { t: 'Fechar os olhos dele', ir: 'coletor' }
      ]
    },
    derrubados: {
      txt: 'Vocês caem na areia molhada, sob os ganchos de coral. Os Coletores os seguram, de cara para o mar, para que vejam. Estêvão já está dentro da água até o peito. Vira a cabeça uma vez para vocês, sorri com os olhos, e não se vira mais.',
      fx: MR_EST_MORRE.concat([{ flag: 'mr_estevao_paz' }, { log: 'Estêvão Pedreiro foi entregue ao mar na Ilha do Farol. Os Coletores derrubaram vocês na areia e os obrigaram a olhar.' }]),
      op: [
        { t: 'Olhar para o mar até soltarem vocês', ir: 'coletor' },
        { t: 'Fechar os olhos, contra a ordem', ir: 'coletor' }
      ]
    },
    coletor: {
      txt: [
        'Quando a praia começa a esvaziar, o Coletor que fez o nó de pescador fica. Senta na areia molhada, na beira da água, com as mãos de coral no colo. Os outros Coletores chamam. Ele não vai. As barcas brancas voltam para o Cais do Coral sem ele.',
        'De manhã ainda está lá, sentado, olhando o mar no lugar onde a pedra afundou. Diz a quem passa, sem levantar os olhos, um nome. Depois outro. Os nomes das pedras que ele amarrou.'
      ],
      op: [
        { t: 'Sentar ao lado do Coletor', cena: 'mr_estevao_praia' },
        { t: 'Ir procurar os canteiros que vieram da Ilhota', cena: 'mr_estevao_praia' }
      ]
    },
    levante: {
      txt: [
        'Vocês levantam o lampião, aceso, contra a lei. E as mães da ilha, uma por uma, destampam os lampiões. Dos barcos encostados nas dunas desce a gente do Barco das Famílias, pescadores, algueiros, canteiros da Ilhota. Ninguém entrega ninguém esta noite.',
        'A Sibila não se mexe. Os Coletores, sim. Das barcas brancas saltam os remadores para a água rasa, e os ganchos de coral sobem.'
      ],
      op: [
        { t: 'Enfrentar os Coletores e as barcas brancas', luta: { inim: [['mr_coletor', 4], ['mr_remador', 3]], ok: 'sem_tributo', derrota: 'derrubados', titulo: 'A Noite sem Tributo' } },
        { t: 'Ficar entre os Coletores e as casas, com as mães', luta: { inim: [['mr_coletor', 4], ['mr_remador', 3]], ok: 'sem_tributo', derrota: 'derrubados', titulo: 'A Noite sem Tributo' } }
      ]
    },
    sem_tributo: {
      txt: [
        'Quando o último Coletor cai na areia e as barcas brancas fogem de remos quebrados para o Cais do Coral, a praia das pedras furadas está iluminada de ponta a ponta. Ninguém foi ao mar. Pela primeira vez em mil anos, numa ilha das Marés, a lua nova passou sem Tributo.',
        'A Sibila da Concha levanta o véu um palmo, só um, e olha para vocês com olhos que ninguém via havia muito tempo. Não diz nada. Vira as costas e vai embora para a barca dela, sozinha.',
        'Estêvão está sentado na areia, ao lado da pedra que não levou ninguém, chorando de soluçar, sem barulho. — Eu não paguei — diz. — Ninguém pagou. — E não sabe se isso é a coisa mais terrível ou a mais bonita que já lhe aconteceu.'
      ],
      fx: [{ flag: 'mr_estevao_salvo' }, { flag: 'mr_estevao_testemunha' }, { flag: 'mr_tributo_dobro' }, { rep: 'veu', v: -3 }, { rep: 'povo', v: 2 }, { soma: 'mr_alva', v: 2 }, { missao: 'mr_estevao', fim: 'concluida' }, { xp: 500 }, { log: 'Na lua nova da Ilha do Farol, com as mães e o Barco das Famílias, vocês impediram o Tributo inteiro. Estêvão Pedreiro vive. A Imperatriz vai cobrar o dobro na lua seguinte.' }],
      op: [
        { t: 'Sentar ao lado de Estêvão', fim: true },
        { t: 'Ajudar as mães a apagar os lampiões, de madrugada', fim: true },
        { t: 'Olhar para o mar, para onde as barcas brancas fugiram', fim: true }
      ]
    },
    longe: {
      txt: 'Vocês voltam pela duna antes que a Sibila fale. Do alto, olhando para trás uma vez só, veem a praia escura, as lanternas cobertas dos Coletores, e um homem enorme andando para o mar com alguma coisa redonda nos braços, sozinho, sem ninguém empurrar.',
      fx: [{ flag: 'mr_estevao_morto' }, { soma: 'mr_mortos', v: 1 }, { missao: 'mr_estevao', etapa: 4 }, { log: 'Estêvão Pedreiro foi entregue ao mar na Ilha do Farol, no lugar de quem o seixo preto escolheu. Vocês não ficaram para ver.' }],
      op: [
        { t: 'Voltar à praia de manhã', cena: 'mr_estevao_praia' },
        { t: 'Ir embora da ilha', fim: true }
      ]
    }
  }
});

/* --- o salvo: o farol e o Tributo em dobro --- */
C.acao('ilha_farol', { t: 'Visitar Estêvão na casa do faroleiro', cena: 'mr_estevao_farol', se: [{ flag: 'mr_estevao_salvo' }, { semFlag: 'mr_estevao_visitado' }], ico: 'fala' });
C.cena('mr_estevao_farol', {
  t: 'A Casa do Faroleiro',
  nos: {
    ini: {
      txt: [
        'Estêvão mora agora na casa velha do faroleiro, no pé da torre, e não sai da Ilha do Farol. Diz que é o lugar dele. Passa os dias na praia das pedras furadas, tapando os furos das pedras velhas com argamassa, uma por uma, e empilhando-as num muro baixo na beira das dunas. Já tem trinta passos de muro.',
        'Toda noite sem lua, acende uma lamparina na janela de baixo da torre. Não é o farol. É uma lamparina. Os Vigias já vieram duas vezes mandar apagar. Ele apaga. Na noite seguinte acende de novo.'
      ],
      extra: [{ se: { flag: 'mr_tributo_dobro' }, txt: 'Na lua seguinte à noite sem Tributo, conta ele, a Imperatriz mandou cobrar o dobro em todas as ilhas. As mães esconderam o que puderam nos barcos das famílias, e as grutas da Ilha dos Sinos nunca estiveram tão cheias. Estêvão não sabe ainda quanto aquela noite custou. Diz que vai passar o resto da vida tentando saber.' }],
      fx: [{ flag: 'mr_estevao_visitado' }, { xp: 150 }],
      op: [
        { t: 'Ajudar a assentar pedras no muro', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'muro' },
        { t: 'Perguntar se ele ainda quer pagar', ir: 'pagar' }
      ]
    },
    muro: {
      txt: 'Vocês assentam pedras a tarde inteira, de argamassa nas mãos. Ao pôr do sol, Estêvão passa a mão por cima do muro e diz, para as pedras: — Viram? Muro. Eu disse. — E sorri com os olhos para vocês.',
      op: [
        { t: 'Despedir-se', fim: true },
        { t: 'Ficar para a lamparina da noite', fim: true }
      ]
    },
    pagar: {
      txt: '— Todo dia — diz ele. — Com argamassa. É mais devagar. — Ele olha o muro. — Mil pedras. Vou tapar as mil. Depois vejo o que sobra de mim.',
      op: [
        { t: 'Despedir-se', fim: true },
        { t: 'Deixar com ele a pedra sem furo', se: { item: 'mr_pedra_sem_furo' }, fx: [{ tira: 'mr_pedra_sem_furo' }], fim: true },
        { t: 'Prometer voltar', fim: true }
      ]
    }
  }
});
C.evento({ id: 'mr_estevao_ev_caca', reg: 'mares_cinzentas', p: 3, se: [{ flag: 'mr_estevao_salvo' }, { semFlag: 'mr_estevao_cacados' }], cena: 'mr_estevao_caca', uma: true });
C.cena('mr_estevao_caca', {
  t: 'As Barcas Brancas',
  nos: {
    ini: {
      txt: 'No meio do mar, uma barca branca do Cais do Coral sai de trás de um rochedo, de remos batendo juntos, e vem direto para o barco de vocês. Na proa, um Coletor de coral nos braços segura um gancho e um tablete de cera com os rostos de quem esteve na praia da Ilha do Farol na noite sem Tributo.',
      fx: [{ flag: 'mr_estevao_cacados' }],
      op: [
        { t: 'Lutar no convés', luta: { inim: [['mr_coletor', 2], ['mr_remador', 3]], ok: 'livres', fuga: 'fuga', titulo: 'As Barcas Brancas' } },
        { t: 'Fugir para o meio dos rochedos', teste: { per: 'sobrevivencia', cd: 15, quem: 'melhor' }, ok: 'fuga', falha: 'abordados' }
      ]
    },
    abordados: {
      txt: 'Os ganchos de coral prendem a borda, e a barca branca encosta.',
      op: [
        { t: 'Lutar', luta: { inim: [['mr_coletor', 2], ['mr_remador', 3]], ok: 'livres', titulo: 'As Barcas Brancas' } },
        { t: 'Cortar os ganchos e lutar na borda', luta: { inim: [['mr_coletor', 2], ['mr_remador', 3]], ok: 'livres', titulo: 'As Barcas Brancas' } }
      ]
    },
    livres: {
      txt: 'A barca branca fica à deriva, de remos soltos. No tablete de cera do Coletor, os rostos de vocês estão desenhados com cuidado. O mar das Marés não esquece quem passou uma lua nova sem pagar.',
      op: [
        { t: 'Jogar o tablete no mar', fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    fuga: {
      txt: 'Vocês somem entre os rochedos, onde a barca branca não passa. Atrás, os remos param, e o Coletor grita alguma coisa que o vento leva.',
      op: [
        { t: 'Esperar a noite para sair', fim: true },
        { t: 'Seguir por outro caminho', fim: true }
      ]
    }
  }
});

/* --- depois: a pedra que o mar não leva, o Cinzel, o Coro das Cantoras --- */
C.acao('ilha_farol', { t: 'Procurar, na praia, os canteiros que vieram talhar uma pedra', cena: 'mr_estevao_praia', se: [{ flag: 'mr_estevao_morto' }, { flag: 'mr_estevao_conhecido' }, { semFlag: 'mr_estevao_luto' }], ico: 'caveira' });
C.cena('mr_estevao_praia', {
  t: 'O Nome na Pedra',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'Os canteiros da Ilhota das Pedras Furadas vieram de barco, todos, no dia seguinte, e não trouxeram pedra de Tributo. Trouxeram um bloco de pedra cinzenta, grande, sem furo nenhum, e o assentaram no alto da duna da Ilha do Farol, acima de onde qualquer maré chega.',
        'Estão esperando vocês. Um deles, o mais velho, estende o cinzel. — Ele queria o nome dele com quem lembrasse — diz. — Vocês lembram.'
      ],
      extra: [
        { se: { flag: 'mr_estevao_corpo' }, txt: 'O corpo dele está deitado na areia ao lado do bloco, de costas, de mãos cruzadas sobre o peito, enorme, com o pó de pedra lavado do cabelo pelo mar. Vão enterrá-lo ali, na duna, sem prego.' },
        { se: { flag: 'mr_estevao_luzes' }, txt: 'As mães da ilha vieram também, de lampião apagado na mão. Dizem que vão acender de novo, todas as luas novas, na praia, contra o costume, até o costume cansar.' },
        { se: { semFlag: 'mr_estevao_testemunha' }, txt: 'Os canteiros não perguntam onde vocês estavam na noite da lua nova. O mais velho só diz: — Ele procurou vocês na praia.' }
      ],
      fx: [{ flag: 'mr_estevao_luto' }, { missao: 'mr_estevao', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Talhar o nome dele na pedra, devagar', teste: { atr: 'for', cd: 11 }, ok: 'nome', falha: 'nome', okFx: [{ soma: 'mr_alva', v: 1 }] },
        { t: 'Pedir ao canteiro velho que guie a mão de vocês', ir: 'nome' }
      ]
    },
    nome: {
      txt: [
        'A pedra deixa. Letra por letra, fundo, em letra grande de canteiro: Estêvão, pedreiro. E, embaixo, porque o canteiro velho pede, a frase que ele dizia: essa não leva ninguém.',
        'Os canteiros contam o que decidiram na Ilhota: não talham mais pedra de Tributo. Nenhuma. Na lua nova seguinte, não vai haver pedra para ninguém, em ilha nenhuma, e as ilhas vão ter de decidir o que fazem sem ela. O Mestre Canteiro quebrou a balança de bronze com o martelo.'
      ],
      op: [
        { t: 'Perguntar pelo cinzel dele', ir: 'cinzel' },
        { t: 'Sentar ao lado da pedra, em silêncio', ir: 'cinzel' }
      ]
    },
    cinzel: {
      txt: 'O Coletor que fez o nó, o que sentou na areia e não voltou para o Cais do Coral, sobe a duna devagar, de mãos de coral fechadas. Abre as mãos. Dentro está o cinzel de Estêvão, gasto de mil pedras e de mil nomes, que ele deixou na praia antes de entrar no mar. — Era para ficar com quem lembra — diz o Coletor. — Eu não mereço lembrar.',
      op: [
        { t: 'Aceitar o cinzel', fx: [{ dom: 'mr_dom_cinzel', em: 'escolher' }], ir: 'cantoras' },
        { t: 'Dizer ao Coletor que fique com o cinzel e lembre assim mesmo', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'cantoras' }
      ]
    },
    cantoras: {
      txt: [
        'Ao entardecer, um barco de vela dourada encosta na praia, e dele descem mulheres e homens de olhos de ouro pintados sobre as pálpebras, cantando três notas iguais. Vão até a beira da água, no lugar onde a pedra afundou, e cantam para o mar. — A oferenda mais doce de mil anos — diz uma delas, encantada. — Ele se deu sozinho. O Grande Rei, lá embaixo, provou.',
        'Os canteiros da Ilhota largam os martelos. As mães da ilha olham para vocês.'
      ],
      op: [
        { t: 'Dizer que ele não se deu a rei nenhum: foi no lugar de alguém', teste: { per: 'religiao', cd: 14 }, ok: 'negado', falha: 'cantam' },
        { t: 'Acender um lampião na praia e cantar outra coisa, mais alto', ir: 'negado' },
        { t: 'Deixar que cantem para o mar', fx: [{ flag: 'mr_estevao_pintado' }], ir: 'cantam' }
      ]
    },
    negado: {
      txt: '— Ele não se deu a ninguém lá embaixo — diz {ator}. — Foi no lugar de alguém, aqui em cima. É o contrário do que vocês cantam. — As mães acendem os lampiões, uma por uma, em volta da pedra com o nome. Os de olhos pintados param de cantar, sem saber por quê, e voltam para o barco dourado em silêncio.',
      fx: [{ flag: 'mr_estevao_negado' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Ficar com as mães até a noite', ir: 'fim' },
        { t: 'Ver o barco dourado sumir', ir: 'fim' }
      ]
    },
    cantam: {
      txt: 'Eles cantam até a noite, na beira do mar, e antes de ir pintam um olho de ouro na pedra com o nome, ao lado da frase. O Coletor de mãos de coral espera o barco sumir e raspa o ouro com uma concha, devagar, até não sobrar nada.',
      op: [
        { t: 'Agradecer ao Coletor', fx: [{ limpa: 'mr_estevao_pintado' }, { flag: 'mr_estevao_negado' }], ir: 'fim' },
        { t: 'Deixar que ele raspe sozinho', ir: 'fim' }
      ]
    },
    fim: {
      txt: 'Naquela noite, sem lua, alguém acende uma lamparina na janela de baixo da torre do farol. Não é o farol. É uma lamparina só, pequena. Os Vigias não vêm mandar apagar.',
      op: [
        { t: 'Olhar para a lamparina até dormir', fim: true },
        { t: 'Ir embora da ilha no barco da manhã', fim: true },
        { t: 'Subir à torre e ver quem acendeu', fim: true }
      ]
    }
  }
});

C.rumor({ reg: 'mares_cinzentas', txt: 'Na Ilha do Farol, numa noite de lua nova, um canteiro se ofereceu ao mar no lugar de quem o seixo preto escolheu, e a Sibila da Concha aceitou outro pela primeira vez em mil anos. O Coletor que amarrou a pedra ficou sentado na praia e não voltou para o Cais do Coral.', se: { flag: 'mr_estevao_morto' } });
C.rumor({ reg: 'mares_cinzentas', txt: 'Os canteiros da Ilhota das Pedras Furadas não talham mais pedra de Tributo. Na lua nova, não houve pedra para ninguém, e os patrões das ilhas brigaram a noite inteira sem saber o que fazer.', se: [{ flag: 'mr_estevao_morto' }, { flag: 'mr_estevao_luto' }] });
C.rumor({ reg: 'mares_cinzentas', txt: 'Dizem que na Ilha do Farol uma lua nova passou sem Tributo, e que as mães acenderam lampiões na praia inteira. A Imperatriz mandou cobrar o dobro na lua seguinte, e os barcos das famílias andam cheios como nunca.', se: { flag: 'mr_tributo_dobro' } });

mrFora('estevao', {
  reg: 'mares_cinzentas', prazo: 10, pron: 'ele', lugar_n: 'a Ilha do Farol',
  longe: [{ nivel: 9 }],
  longe_t: 'O Homem que Foi no Lugar',
  longe_txt: [
    'Num cais das Marés, um pescador de rede conta, sem levantar os olhos da rede, que na Ilha do Farol, na lua nova, o seixo preto saiu para uma casa, e antes que alguém se mexesse um canteiro enorme saiu do meio do povo e disse: vou eu.',
    '— E a Sibila aceitou — diz o pescador. — Em mil anos, nunca. A mãe foi para casa com quem era dela. Ele andou para o mar com a pedra nos braços, sozinho. Conversava com a pedra.'
  ],
  longe_log: 'Contaram que na Ilha do Farol um canteiro se ofereceu ao mar no lugar de quem o seixo preto escolheu, e que a Sibila aceitou.',
  noticia_t: 'O Pó de Pedra',
  noticia_txt: [
    'O barqueiro do Barco das Famílias os encontra num porto, de vela baixa, e não precisa dizer muito.',
    '— Foi na lua nova, na Ilha do Farol. O seixo preto saiu para a casa de Rosa Vazante, e ele disse: vou eu. A Sibila aceitou. Rosa foi para casa com a filha. Ele andou para o mar sozinho. Procurou vocês na praia antes de entrar na água. Depois olhou para a torre apagada.'
  ],
  noticia_log: 'Estêvão Pedreiro foi entregue ao mar na Ilha do Farol, no lugar de quem o seixo preto escolheu. Vocês não chegaram a tempo.',
  depois_txt: 'O barqueiro estende a mão: na palma, um pouco de pó de pedra, cinzento. — Os canteiros da Ilhota vão talhar o nome dele numa pedra, na duna da Ilha do Farol. Estão esperando quem lembre.',
  rumor: 'Nas Marés, contam de um canteiro que talhou mil pedras do Tributo e foi ao mar na milésima, no lugar de outro. Os canteiros da Ilhota dizem o nome dele em voz alta, e nenhum Vigia manda calar.'
});
