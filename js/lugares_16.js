/* Crônicas de Vaelmor — lugares do mundo aberto, parte 16: Marés Cinzentas, segunda leva.
   Chegadas, rumores e a missão dos lugares m2_ das ilhas acrescentados na segunda leva (js/mundo_2.js). Prefixo l_.
   Lugares: Ilha dos Salgadores, Cais do Coral, Ilha das Algas, Torre de Coral, Naufrágio do Rei,
   Ilha dos Cantos e Rochedo da Lua Nova.
   Missão: l_m_cais_coral (A Barca Branca), entre o Cais do Coral e a Ilha das Algas.
   O Tributo das Marés continua: a missão atrasa uma barca, não acaba com ele. */
'use strict';
C.arquivo('lugares');

/* ---------- Criaturas e coisas das Marés ---------- */
C.monstro('l_cais_coral_vigia', { n: 'Vigia do Véu', tipo: 'humanoide', nd: '4', ca: 15, pv: 66, m: [3, 2, 3, 0, 2, 1], res: ['frio'], cimu: ['afogando', 'amedrontado'],
  multi: ['Tridente de Coral', 'Tridente de Coral'],
  ac: [{ n: 'Tridente de Coral', a: 6, d: '1d8+3', t: 'perf' }, { n: 'Olhar de Água', sv: 'sab', cd: 14, alvos: 1, c: ['amedrontado', 1], rec: 5 }], ouro: '3d10',
  desc: 'Servo da Imperatriz com coral crescendo na pele e nas faces, e água parada no lugar dos olhos. Fez um juramento ao mar, e o mar cobra o juramento todo dia.' });
C.monstro('l_naufragio_rei_rei', { n: 'O Rei do Naufrágio', tipo: 'morto-vivo', nd: '8', ca: 17, pv: 150, m: [5, 1, 4, 2, 3, 4], res: ['frio'], imu: ['necro', 'ven'], cimu: ['envenenado', 'afogando', 'amedrontado'], chefe: 1,
  multi: ['Cetro de Ouro', 'Cetro de Ouro'],
  ac: [{ n: 'Cetro de Ouro', a: 9, d: '2d8+5', t: 'cont', x: [{ d: '2d6', t: 'frio' }] }, { n: 'Maré da Corte', sv: 'con', cd: 16, d: '5d6', t: 'frio', meia: 1, alvos: 4, rec: 5 },
    { n: 'Ordem Real', sv: 'sab', cd: 16, alvos: 2, c: ['amedrontado', 1], rec: 4 }],
  fases: [{ em: 0.5, txt: 'A água do porão sobe de uma vez até a cintura, e da água se levantam os cortesãos afogados, de chapéu na mão.', inv: [['afogado', 2]] }],
  ouro: '6d10', desc: 'Um rei de que ninguém lembra o nome, afundado com a corte e o tesouro. Ainda dá audiências no porão do próprio navio, e cobra de cada visitante o que perdeu.' });
C.item('l_cais_coral_breu', { n: 'Breu de Alga', k: 'chave', $: 0,
  desc: 'Uma cabaça de cola preta e grossa que os algueiros fazem com alga fervida. Gruda madeira como piche, e depois de uma noite inteira na água salgada se desfaz em lodo.' });

C.pnj('l_salgadores_silvestre', { n: 'Mestre Silvestre Salmoura', desc: 'Mestre dos salgadores da ilha. Sabe de cor o nome escrito em cada barril e quanto sal cada morto ainda tem.' });
C.pnj('l_salgadores_amparo', { n: 'Amparo Cordame', desc: 'Viúva da Ilha dos Salgadores. Vem de barco no aniversário bater na tampa do barril do marido e contar as novidades.' });
C.pnj('l_cais_coral_domingos', { n: 'Domingos Calafate', desc: 'Calafate das barcas do Tributo no Cais do Coral. Nasceu na Ilha das Algas e conserta, há trinta anos, as barcas que levam as crianças da ilha dele.' });
C.pnj('l_cais_coral_olavo', { n: 'Mestre de Barcas Olavo Preamar', desc: 'Comanda o Cais do Coral. Nunca entrou numa barca branca e nunca deixou uma sair atrasada.' });
C.pnj('l_algas_ventura', { n: 'Ventura Algueiro', desc: 'Moço da Ilha das Algas. A mãe dele se afogou há duas luas, e as melhores cordas de alga da ilha crescem por cima dela.' });
C.pnj('l_algas_dores', { n: 'Velha Dores Polvo', desc: 'A mais velha da Ilha das Algas. Decide onde cada corda é amarrada e o que a ilha come no inverno.' });
C.pnj('l_torre_hipolito', { n: 'Irmão-Escuta Hipólito Concheiro', desc: 'Sacerdote do Véu na Torre de Coral. Passa os dias com uma concha encostada na parede, escutando o outro lado.' });
C.pnj('l_torre_soledade', { n: 'Soledade Maresia', desc: 'Mãe da Ilha das Algas que remou um dia inteiro até a Torre de Coral para perguntar pelo filho que foi para as pedras.' });
C.pnj('l_naufragio_zeferino', { n: 'Zeferino Lapa', desc: 'Caçador de naufrágios. Entra no Navio do Rei toda maré baixa e já perdeu seis homens para a corte.' });
C.pnj('l_cantos_merces', { n: 'Mestra Mercês Espuma', desc: 'Mestra dos cantores da Ilha dos Cantos. Vende nos portos as canções que a ilha aprende com os afogados.' });
C.pnj('l_cantos_estela', { n: 'Estela Ressaca', desc: 'A melhor cantora da Ilha dos Cantos, filha de Mercês. Começou a beber água do mar escondida.' });
C.pnj('l_rochedo_iria', { n: 'Iria Gaivota', desc: 'Mãe de uma ilha pequena do sul. Vai de barco ao Rochedo da Lua Nova deixar flores nas argolas.' });
C.pnj('l_rochedo_gaudencio', { n: 'Gaudêncio, o Vigia', desc: 'Vigia do Véu do Rochedo da Lua Nova. Joga as flores no mar toda manhã, por ordem, há cinquenta anos.' });

/* ======================================================================
   Ilha dos Salgadores
   ====================================================================== */
C.chegada('m2_salgadores', { cena: 'l_salgadores', uma: 1 });
C.cena('l_salgadores', {
  t: 'Os Barris que Batem',
  nos: {
    ini: {
      txt: [
        'A Ilha dos Salgadores é uma fileira de galpões compridos de madeira escura, de costas para o vento, e dentro deles barris empilhados até o teto. Em cada tampa, um nome escrito a giz e uma data. Nas outras ilhas os afogados que o mar devolve são queimados na praia. Aqui, não: aqui eles são salgados, para que as famílias tenham onde bater.',
        'O Mestre Silvestre Salmoura recebe {voces} com as mãos brancas de sal e rachadas até sangrar. — Maré mansa — diz, e não espera a resposta. — O sal de Sahrim não chega há duas luas. O contrabandista não veio. Os barris com pouco sal começaram a bater. — Como se esperasse a deixa, de dentro de um dos galpões vem uma pancada surda, depois outra, de baixo para cima, contra uma tampa.',
        'Uma mulher de xale preto molhado está ajoelhada diante de um barril da fileira de baixo. É Amparo Cordame, e é o aniversário do marido. Ela bateu na tampa, como todo ano, para contar as novidades. Desta vez, a tampa bateu de volta.'
      ],
      fx: [{ flag: 'l_c_salgadores' }],
      op: [
        { t: 'Abrir os barris que batem e acabar com o que está dentro', ir: 'abertos' },
        { t: 'Ajudar a queimar os barris na praia, como fazem as outras ilhas', ir: 'queima' },
        { t: 'Comprar o sal de peixe da ilha para os barris (20 po)', se: { ouro: 20 }, mostrar: 'Falta ouro para o sal (20 po).', fx: [{ ouro: -20 }], ir: 'sal' },
        { t: 'Falar com Amparo antes de qualquer coisa', ir: 'amparo' }
      ]
    },
    amparo: {
      txt: [
        'Amparo não chora. Tem a mão aberta sobre a tampa, sentindo as pancadas. — Trinta anos de casada, doze de barril — diz. — Eu conto a ele quem casou, quem morreu, quanto deu a pesca. Ele nunca respondeu. Agora responde. — Ela olha para {voces}. — Eu quero ver o rosto dele uma vez. Só uma. Depois façam o que for preciso.',
        'Silvestre balança a cabeça. — Barril aberto não fecha. O que sai, sai com fome.'
      ],
      op: [
        { t: 'Abrir o barril do marido para ela, e estar pronto para o resto', ir: 'rosto' },
        { t: 'Convencê-la a deixar a tampa fechada', teste: { per: 'persuasao', cd: 15 }, ok: 'sal_pobre', falha: 'rosto' },
        { t: 'Ajudar a queimar os barris na praia', ir: 'queima' }
      ]
    },
    rosto: {
      txt: [
        'O prego da tampa sai rangendo. Dentro, curvado no sal grosso que já virou lama, está um homem de rosto cinzento e inteiro, de olhos abertos, de bigode. Por um instante ele só olha. Amparo encosta a mão na bochecha dele e diz: — O nosso neto saiu do pote. Tem nome agora. Chama-se Leonel.',
        'O homem abre a boca. O que sai dela não é palavra: é água do mar, e um gemido, e depois os dentes. Nos galpões, mais três tampas estalam ao mesmo tempo.'
      ],
      op: [
        { t: 'Lutar contra os afogados dos barris', luta: { inim: [['afogado', 3]], ok: 'depois', fuga: 'queima', titulo: 'Os barris abertos' } },
        { t: 'Tirar Amparo dali e trancar os galpões', teste: { per: 'atletismo', cd: 14 }, ok: 'queima', falha: 'depois', falhaFx: [{ dano: '2d6', t: 'cont', em: 'ator' }] }
      ]
    },
    abertos: {
      txt: 'Silvestre suspira e entrega a {voces} um gancho de barril e uma lanterna. — Os da fileira de baixo — diz. — Só os que batem. — Os galpões são escuros e cheiram a salmoura e a carne velha. A cada tampa arrancada, alguma coisa se levanta do sal, branca, inchada e lenta, e depois não tão lenta.',
      op: [
        { t: 'Lutar contra os afogados dos barris', luta: { inim: [['afogado', 3]], ok: 'depois', fuga: 'queima', titulo: 'Os barris abertos' } },
        { t: 'Desistir e ajudar a queimar tudo na praia', ir: 'queima' }
      ]
    },
    depois: {
      txt: [
        'Quando acaba, há sal e lama no chão dos galpões inteiros, e os corpos estão quietos de verdade. Silvestre manda queimá-los na praia, na maré vazante, com óleo de baleia e as próprias redes, como manda o costume das outras ilhas, e lava as mãos sete vezes em água de cisterna.',
        'Amparo fica com o anel de cobre do marido. Senta na areia e conta a ele, assim mesmo, o resto das novidades, enquanto o fogo pega.'
      ],
      fx: [{ xp: 300 }, { rep: 'povo', v: 1 }, { flag: 'l_salgadores_abertos' }],
      op: [
        { t: 'Ficar com Amparo até o fogo apagar', fim: true },
        { t: 'Ajudar Silvestre a reescrever os nomes das tampas que sobraram', fim: true }
      ]
    },
    queima: {
      txt: [
        'Os barris rolam pela praia, um atrás do outro, e são empilhados na areia molhada. Silvestre derrama o óleo de baleia com a mão tremendo. Quando o fogo pega, os barris batem mais forte, todos, e depois um por um param.',
        'As famílias que vieram de barco assistem da beira da água, de mãos dadas, em silêncio. Amparo não olha. Olha o mar, como quem cumprimenta um credor.'
      ],
      fx: [{ xp: 200 }, { flag: 'l_salgadores_queimados' }],
      op: [
        { t: 'Ficar até a última tampa parar de bater', fim: true },
        { t: 'Ir embora no primeiro barco, com o cheiro na roupa', fim: true }
      ]
    },
    sal: {
      txt: [
        'O sal de peixe da ilha é pouco, cinzento e caro, guardado para o bacalhau do inverno. Silvestre aceita as moedas sem olhar e abre o depósito. {Voces} passam a noite despejando sal pelas frestas das tampas que batem, com pás, até as pancadas ficarem fracas, depois espaçadas, depois nenhuma.',
        'Amparo dorme encostada no barril do marido. De manhã, conta a ele que forasteiros pagaram o sal, e acha que ele ficou contente.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 2 }, { flag: 'l_salgadores_salgados' }],
      op: [
        { t: 'Prometer avisar no continente que a ilha precisa de sal', fim: true },
        { t: 'Partir antes que Amparo acorde', fim: true }
      ]
    },
    sal_pobre: {
      txt: 'Amparo tira a mão da tampa, devagar, e a pancada lá dentro continua, mais fraca, como quem bate numa porta que ninguém vai abrir. Ela pega um punhado do pouco sal que resta no fundo do próprio balaio e o despeja na fresta. — Fica, homem — diz, do jeito que se diz a um cão. — Fica mais um ano.',
      fx: [{ xp: 150 }, { trevas: -1, em: 'ator' }],
      op: [
        { t: 'Ajudar Silvestre a queimar os outros barris na praia', ir: 'queima' },
        { t: 'Pagar o sal de peixe da ilha para todos os barris (20 po)', se: { ouro: 20 }, mostrar: 'Falta ouro para o sal (20 po).', fx: [{ ouro: -20 }], ir: 'sal' },
        { t: 'Ir embora e deixar a ilha com o problema dela', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Ilha das Algas
   ====================================================================== */
C.chegada('m2_ilha_algas', { cena: 'l_ilha_algas', uma: 1 });
C.cena('l_ilha_algas', {
  t: 'A Melhor Corda da Ilha',
  nos: {
    ini: {
      txt: [
        'A Ilha das Algas é tão baixa que, na preamar, as casas de pedra parecem boiar. Em volta dela, na água rasa, estacas e mais estacas, com cordas esticadas de uma a outra, e nas cordas a alga cresce em cortinas verde-escuras. A alga seca vira pão, sopa, telhado e remédio. É tudo o que a ilha tem.',
        'Na beira do cais, um moço de pernas finas e ombros largos discute com uma velha de xale. O moço é Ventura Algueiro. — Ela está ali embaixo — diz, apontando a fileira de cordas mais grossas, as mais verdes. — A minha mãe. Faz duas luas. Eu quero tirar ela e enterrar na encosta, de costas para a água, como se deve.',
        'A velha é Dores Polvo, e decide onde cada corda é amarrada. — A alga cresce melhor onde a água tem um corpo por baixo — diz, sem raiva. — Aquela fileira é o inverno da ilha inteira. Tira a tua mãe, e a ilha passa fome. Deixa, e a tua mãe alimenta a tua irmã.'
      ],
      fx: [{ flag: 'l_c_ilha_algas' }],
      op: [
        { t: 'Mergulhar com Ventura para tirar a mãe dele', teste: { per: 'atletismo', cd: 14 }, ok: 'tirada', falha: 'afundou' },
        { t: 'Propor mudar a fileira de cordas para outro lugar', teste: { per: 'persuasao', cd: 15 }, ok: 'acordo', falha: 'colheita' },
        { t: 'Dar razão à velha: o inverno vem antes', ir: 'colheita' }
      ]
    },
    afundou: {
      txt: 'A água rasa engana: debaixo das cordas o fundo é lodo mole, e o lodo agarra. {ator} afunda até a cintura no escuro, entre as algas que se enroscam nos braços como cabelo, e sai cuspindo, sem ar e sem nada nas mãos. Ventura volta à tona um pouco depois, sozinho, com os olhos vermelhos de sal.',
      fx: [{ dano: '2d6', t: 'cont', em: 'ator' }, { cond: 'envenenado', em: 'ator' }],
      op: [
        { t: 'Tentar de novo, com uma corda amarrada na cintura', teste: { sv: 'con', cd: 13 }, ok: 'tirada', falha: 'colheita' },
        { t: 'Desistir e dizer a Ventura que a velha tem razão', ir: 'colheita' }
      ]
    },
    tirada: {
      txt: [
        'Ela está deitada no lodo, enrolada em alga como numa mortalha verde, mais leve do que devia. Ventura a carrega nos braços até a encosta mais alta da ilha e a enterra de costas para a água, com uma pedra furada amarrada sobre o peito com corda nova, para o mar achar que já cobrou.',
        'Dores assiste de longe, de braços cruzados. Na semana seguinte, a fileira de cordas mais grossa amarela e cai. A ilha come menos naquele inverno, e alguém deixa na porta de Ventura um peixe seco e uma faca velha, de madrugada, sem bater.'
      ],
      fx: [{ xp: 250 }, { rep: 'povo', v: 1 }, { flag: 'l_ilha_algas_mae_tirada' }],
      op: [
        { t: 'Ajudar Ventura a fechar a cova', fim: true },
        { t: 'Deixar algumas moedas para o inverno da ilha (10 po)', se: { ouro: 10 }, mostrar: 'Falta ouro (10 po).', fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Partir antes que Dores venha cobrar', fim: true }
      ]
    },
    acordo: {
      txt: [
        'Dores escuta {ator} até o fim e cospe na água. — A oeste da ilha tem um casco velho no fundo, do naufrágio grande — admite. — Tem corpo de sobra lá. — Em três dias a ilha inteira arranca as estacas e as replanta por cima do casco, cantando baixinho para saber onde está cada um na água turva.',
        'Ventura enterra a mãe na encosta, de costas para o mar. A alga nova demora a pegar, e pega. Ninguém pergunta de quem eram os corpos do casco. Já não têm família para perguntar.'
      ],
      fx: [{ xp: 300 }, { rep: 'povo', v: 2 }, { flag: 'l_ilha_algas_mae_tirada' }, { flag: 'l_ilha_algas_acordo' }],
      op: [
        { t: 'Ajudar a replantar as estacas', fim: true },
        { t: 'Beber com Dores uma aguardente de alga e partir', fim: true }
      ]
    },
    colheita: {
      txt: [
        'Ventura olha para {voces} como quem olha um barco que não parou para ele. Naquela noite, pega o bote da família e rema para o continente, sem nada além da faca do pai. Ninguém da ilha tenta impedir.',
        'A fileira de cordas mais grossa dá a melhor colheita em dez anos. Dores manda separar a primeira braçada para a irmã de Ventura, que tem doze anos e acabou de sair do pote.'
      ],
      fx: [{ xp: 100 }, { flag: 'l_ilha_algas_colheita' }],
      op: [
        { t: 'Ver o bote de Ventura sumir no escuro', fim: true },
        { t: 'Comer o pão de alga que a ilha oferece', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Torre de Coral
   ====================================================================== */
C.chegada('m2_torre_coral', { cena: 'l_torre_coral', uma: 1 });
C.cena('l_torre_coral', {
  t: 'O que se Ouve do Outro Lado',
  nos: {
    ini: {
      txt: [
        'A Torre de Coral não foi construída: cresceu, branca e porosa, num rochedo a oeste do Palácio Afogado, em espirais que parecem dedos fechando. Por dentro, as paredes são cheias de buracos, e em cada buraco um sacerdote do Véu encosta uma concha e escuta. Ninguém fala acima de um sussurro. O mar, lá fora, fala por todos.',
        'Na escada da porta, uma mulher que remou o dia inteiro desde a Ilha das Algas grita com um sacerdote magro de rosto cheio de coral. — O nome dele era Robalo-Torto! Era o apelido! Ele ia ganhar o nome em três anos! Eu só quero saber se ele está com frio! — É Soledade Maresia. O sacerdote, o Irmão-Escuta Hipólito Concheiro, não responde. Nunca responde.',
        '— Se não me disser — diz Soledade, mais baixo —, eu desço essa pedra e vou perguntar a ele eu mesma. — Atrás dela, a água bate no rochedo, funda e cinzenta. Um noviço sussurra a {voces}, sem tirar a concha do ouvido: — Ela não é a primeira. A oeste, no recife, tem o navio do rei. Os que descem para perguntar costumam ir parar lá.'
      ],
      fx: [{ flag: 'l_c_torre_coral' }, { descobre: 'm2_naufragio_rei' }],
      op: [
        { t: 'Convencer Hipólito a dizer alguma coisa à mãe', teste: { per: 'persuasao', cd: 16 }, ok: 'resposta', falha: 'silencio' },
        { t: 'Encostar uma concha na parede e escutar', teste: { sv: 'sab', cd: 15 }, ok: 'concha', falha: 'eco' },
        { t: 'Segurar Soledade e levá-la de volta ao bote', ir: 'bote' }
      ]
    },
    resposta: {
      txt: [
        'Hipólito fica muito tempo calado. Depois se abaixa até a altura do rosto de Soledade e diz, num sussurro que só ela e {voces} ouvem: — Não faz frio lá. Nem calor. Ele não chora e não chama ninguém. Esqueceu o apelido de peixe. Tem o nome agora.',
        'Soledade fica de joelhos na escada. Não pergunta qual é o nome. Pela lei, a mãe não diz o nome do filho que foi para as pedras, e ela entende que também não pode ouvi-lo. Depois de um tempo, deixa que {voces} a levem até o bote.'
      ],
      fx: [{ xp: 250 }, { rep: 'veu', v: 1 }, { rep: 'povo', v: 1 }, { flag: 'l_torre_resposta' }],
      op: [
        { t: 'Remar com Soledade até a Ilha das Algas', fim: true },
        { t: 'Perguntar a Hipólito se aquilo era verdade', ir: 'verdade' }
      ]
    },
    verdade: {
      txt: 'Hipólito volta a encostar a concha na parede antes de responder. — O que se ouve do outro lado é verdade — diz. — O que se diz deste lado, nem sempre. — E não fala mais nada até {voces} irem embora.',
      op: [
        { t: 'Ir embora com a dúvida', fim: true },
        { t: 'Deixar uma mecha de cabelo no mar ao sair, como fazem os ilhéus', fim: true }
      ]
    },
    concha: {
      txt: [
        'A concha é fria. Primeiro, só o mar. Depois, por baixo do mar, uma maré que corre para o lado errado, e nela vozes, muitas, de longe, como numa praça vista do alto. {ator} não entende quase nada. Entende uma voz pequena dizendo um nome inteiro, devagar, com orgulho, como quem acabou de aprender: Simão.',
        'Quando tira a concha do ouvido, Soledade está olhando para {ator} com uma pergunta na boca que ela não tem coragem de fazer. Hipólito também olha, e pela primeira vez parece com medo.'
      ],
      fx: [{ xp: 250 }, { flag: 'l_torre_concha' }],
      op: [
        { t: 'Dizer a Soledade que ouviu uma criança falar o próprio nome, feliz', fx: [{ rep: 'povo', v: 1 }, { trevas: -1, em: 'ator' }], ir: 'contou' },
        { t: 'Não dizer nada: a lei da ilha manda não dizer o nome', fx: [{ rep: 'veu', v: 1 }], ir: 'bote' },
        { t: 'Mentir que não ouviu nada', ir: 'bote' }
      ]
    },
    contou: {
      txt: 'Soledade escuta sem chorar. Não pergunta qual era o nome. Fecha os olhos e mexe os lábios, como quem experimenta uma palavra nova, e depois os aperta. — Ele sempre quis ter um nome — diz. — Pronto. — Desce a escada até o bote sozinha, com as próprias pernas, e rema para casa sem olhar a água.',
      fx: [{ xp: 100 }, { flag: 'l_torre_soledade_volta' }],
      op: [
        { t: 'Ver o bote dela sumir na direção das Algas', fim: true },
        { t: 'Pedir aos sacerdotes que não punam {voces} pelo que foi dito', fim: true }
      ]
    },
    eco: {
      txt: 'A concha não traz o mar: traz um grito, de dentro da cabeça de {ator}, que não é de {ator}. Por um instante o mundo inteiro fica do lado de lá, frio e sem fundo, e {ator} sente a mão de alguém pequeno segurando o dedo. Quando volta a si, está de joelhos, sangrando pelo ouvido, e os sacerdotes fingem não ter visto.',
      fx: [{ dano: '3d6', t: 'psi', em: 'ator' }],
      op: [
        { t: 'Levantar e segurar Soledade antes que ela desça', ir: 'bote' },
        { t: 'Implorar a Hipólito que diga algo à mãe', teste: { per: 'persuasao', cd: 16 }, ok: 'resposta', falha: 'silencio' }
      ]
    },
    silencio: {
      txt: 'Hipólito vira as costas e encosta a concha na parede. Soledade solta um som que não é choro, e começa a descer o rochedo na direção da água funda, devagar, pedra por pedra, como quem desce a escada de casa.',
      op: [
        { t: 'Correr e segurá-la', teste: { per: 'atletismo', cd: 13 }, ok: 'bote', falha: 'agua' },
        { t: 'Gritar o apelido do filho dela, para que ela pare', ir: 'bote' }
      ]
    },
    agua: {
      txt: 'Ela chega à água antes. Não nada. Entra como quem entra numa casa conhecida, e a água fecha por cima, cinzenta e lisa. Os sacerdotes não se mexem. Um deles, mais novo, anota alguma coisa numa tábua de cera e encosta a concha na parede, à espera de ouvir a voz dela do outro lado.',
      fx: [{ flag: 'l_torre_soledade_afogada' }],
      op: [
        { t: 'Arrancar a tábua da mão do noviço e jogá-la no mar', fx: [{ rep: 'veu', v: -1 }], fim: true },
        { t: 'Remar de volta ao Mercado das Jangadas em silêncio', fim: true }
      ]
    },
    bote: {
      txt: 'Soledade se debate, morde, xinga {voces} de afogados e de patrões, e depois se cansa. No bote, encolhida debaixo do xale molhado, pergunta só uma coisa, sem levantar a cabeça: — Ele está com frio? — Ninguém sabe responder. Ela rema para casa ao amanhecer.',
      fx: [{ xp: 150 }, { flag: 'l_torre_soledade_volta' }],
      op: [
        { t: 'Dizer a ela que não, que ele não está com frio', fim: true },
        { t: 'Ficar calado e soltar o bote', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Naufrágio do Rei
   ====================================================================== */
C.chegada('m2_naufragio_rei', { cena: 'l_naufragio_rei', uma: 1 });
C.cena('l_naufragio_rei', {
  t: 'A Audiência no Porão',
  nos: {
    ini: {
      txt: [
        'Na maré baixa, o recife do sudoeste mostra o casco: um navio de três mastros deitado de lado, coberto de cracas, com a proa de ouro maciço voltada para cima como um queixo orgulhoso. Um buraco no costado deixa entrar. Por algumas horas.',
        'Um bote já está amarrado ao recife. Zeferino Lapa, caçador de naufrágios, de barba queimada de sol e olhos que contam as saídas de qualquer lugar, prepara três homens com cordas e sacos. — Seis eu já perdi aí dentro — diz, sem cerimônia. — O rei dá audiência. Pergunta o nome dele a quem entra. Ninguém sabe. Quem não sabe fica para a corte.',
        'Do porão, pela abertura, vem uma luz verde e o som de uma música de corte tocada debaixo da água, lenta, desafinada, com instrumentos que ninguém toca há séculos. Zeferino oferece metade do que sair dali. — Vocês distraem o rei. Meus homens enchem os sacos.'
      ],
      fx: [{ flag: 'l_c_naufragio_rei' }],
      op: [
        { t: 'Entrar e pedir audiência ao rei', ir: 'audiencia' },
        { t: 'Aceitar o trato de Zeferino e entrar primeiro', ir: 'audiencia' },
        { t: 'Dizer a Zeferino que seis homens bastam e ir embora', ir: 'embora' }
      ]
    },
    audiencia: {
      txt: [
        'O porão é um salão alagado até os joelhos, com tapeçarias apodrecidas, candelabros de coral e uma corte inteira de afogados de pé, de chapéu na mão, em fila. No fundo, num trono de ouro com algas no espaldar, um rei inchado e verde, de coroa ainda brilhante, levanta o cetro devagar.',
        '— Quem pede audiência — diz, com uma voz que borbulha — diz primeiro o nome do rei. — Entre os cortesãos, {voces} reconhecem roupas novas: os seis homens de Zeferino, de pé na fila, de olhos abertos debaixo da água rasa, esperando a vez.'
      ],
      op: [
        { t: 'Inventar um nome de rei, bem dito, como quem sabe', teste: { per: 'enganacao', cd: 16 }, ok: 'aceito', falha: 'ira' },
        { t: '[Bardo] Cantar a ele uma balada de um rei afogado e esquecido', se: { classe: 'bardo' }, teste: { per: 'atuacao', cd: 15 }, ok: 'aceito', falha: 'ira' },
        { t: 'Dizer a verdade: ninguém lembra o nome dele', ir: 'verdade' },
        { t: 'Atacar o rei no trono', luta: { inim: [['l_naufragio_rei_rei', 1], ['afogado', 2]], ok: 'vitoria', fuga: 'mare', titulo: 'O Rei do Naufrágio' } }
      ]
    },
    aceito: {
      txt: [
        'O rei repete o nome devagar, três vezes, provando o gosto. Os cortesãos repetem atrás dele, em coro, borbulhando. Depois o rei sorri, e a coroa escorrega um pouco na testa podre. — Assim me chamavam — diz. — Assim.',
        'Ele aponta o cetro para um baú aos pés do trono. — Um presente pela lembrança. E levem os novos da fila: ainda não aprenderam a reverência. — Os seis homens de Zeferino saem da fila, um por um, e caem na água rasa, finalmente mortos de verdade.'
      ],
      fx: [{ xp: 500 }, { ouro: 150 }, { item: 'pocao_superior' }, { flag: 'l_naufragio_nome_falso' }],
      op: [
        { t: 'Carregar os corpos dos homens de Zeferino para fora', fx: [{ rep: 'povo', v: 1 }], ir: 'saida' },
        { t: 'Sair depressa, antes que a maré e o rei mudem de ideia', ir: 'saida' }
      ]
    },
    verdade: {
      txt: 'O rei abaixa o cetro. A música para. Por um longo instante só se ouve a água pingando do teto. — Ninguém — repete o rei. — Então eu sou ninguém, e esta é a corte de ninguém. — A corte inteira vira o rosto para {voces}, devagar. A água do porão começa a subir.',
      op: [
        { t: 'Dizer a ele que ser lembrado não é o mesmo que ter sido rei', teste: { per: 'persuasao', cd: 17 }, ok: 'descanso', falha: 'ira' },
        { t: 'Lutar antes que a água suba mais', luta: { inim: [['l_naufragio_rei_rei', 1], ['afogado', 2]], ok: 'vitoria', fuga: 'mare', titulo: 'O Rei do Naufrágio' } },
        { t: 'Correr para a abertura', ir: 'mare' }
      ]
    },
    descanso: {
      txt: [
        'O rei pensa. Os afogados não se mexem. Depois ele tira a coroa e a põe no colo, e parece de repente um velho de bigode, cansado, num navio que afundou há tempo demais. — Ninguém — diz de novo, e desta vez parece alívio.',
        'Ele fecha os olhos. A luz verde dos candelabros se apaga um por um, e a corte cai na água como roupa que despenca do varal. Quando {voces} saem, a proa de ouro está mais baixa no recife, como se o navio, enfim, tivesse se deitado para dormir.'
      ],
      fx: [{ xp: 600 }, { ouro: 100 }, { rep: 'igreja', v: 1 }, { trevas: -1, em: 'ator' }, { flag: 'l_naufragio_descanso' }],
      op: [
        { t: 'Levar a coroa e deixar o resto', fx: [{ ouro: 150 }], fim: true },
        { t: 'Não levar nada de um rei que dormiu', fim: true }
      ]
    },
    ira: {
      txt: 'O rei se levanta do trono, e é muito maior de pé. — Mentira! — borbulha, e a palavra sai como uma onda. A água do porão sobe de uma vez até a cintura, os candelabros se acendem todos, e a corte larga os chapéus.',
      op: [
        { t: 'Lutar contra o rei e a corte', luta: { inim: [['l_naufragio_rei_rei', 1], ['afogado', 2]], ok: 'vitoria', fuga: 'mare', titulo: 'O Rei do Naufrágio' } },
        { t: 'Mergulhar para a abertura no escuro', ir: 'mare' }
      ]
    },
    vitoria: {
      txt: [
        'O rei cai do trono e se desfaz na água como pão molhado, e a coroa rola até os pés de {voces}. A corte para no meio do gesto e afunda. A música termina numa nota torta.',
        'O tesouro do baú é antigo e pesado, de moedas com a cara de um rei que nenhum cambista vai reconhecer. Debaixo das moedas, uma espada fina de coral rosado, que não enferrujou em trezentos anos de água.'
      ],
      fx: [{ xp: 400 }, { ouro: 300 }, { item: 'rapieira_coral' }, { flag: 'l_naufragio_rei_morto' }],
      op: [
        { t: 'Sair carregado antes que a maré feche a abertura', ir: 'saida' },
        { t: 'Dar a metade combinada a Zeferino lá fora', fx: [{ ouro: -150 }, { rep: 'povo', v: 1 }], ir: 'saida' }
      ]
    },
    mare: {
      txt: 'A maré não espera. A abertura do costado já está debaixo da água quando {voces} chegam a ela, e é preciso mergulhar no escuro, entre cracas que cortam como faca, com a música da corte tocando atrás.',
      op: [
        { t: 'Nadar com tudo o que der', teste: { sv: 'des', cd: 15, quem: 'todos' }, ok: 'saida', falhaFx: [{ dano: '3d6', t: 'cort' }, { cond: 'afogando' }] },
        { t: 'Agarrar a corda de Zeferino e deixar que puxem', teste: { per: 'atletismo', cd: 13, quem: 'grupo' }, ok: 'saida', falha: 'saida', falhaFx: [{ dano: '2d6', t: 'cont', em: 'todos' }] }
      ]
    },
    saida: {
      txt: 'No recife, ao sol, Zeferino Lapa ajuda {voces} a subir no bote e não pergunta nada por um tempo. Depois olha o casco, que a maré começa a cobrir de novo, e tira o chapéu, não se sabe se para o rei ou para os seis.',
      op: [
        { t: 'Remar de volta à Torre de Coral', fim: true },
        { t: 'Remar até o Mercado das Jangadas para vender o que der', fim: true }
      ]
    },
    embora: {
      txt: 'Zeferino dá de ombros. — Seis bastam para quem tem pouco — diz, e desce pelo buraco do costado com os três homens, de saco nas costas. A música lá dentro continua. A maré começa a subir. O bote dele fica amarrado ao recife até a noite, e depois a corda arrebenta.',
      fx: [{ flag: 'l_naufragio_zeferino' }],
      op: [
        { t: 'Voltar outra maré, sozinhos', fim: true },
        { t: 'Remar para longe sem olhar a proa de ouro', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Cais do Coral · missão A Barca Branca
   ====================================================================== */
C.missao('l_m_cais_coral', {
  n: 'A Barca Branca', tipo: 'secundaria', reg: 'mares_cinzentas', nv: 7, grupo: 'qualquer',
  desc: 'Um calafate do Cais do Coral quer que a barca do Tributo da ilha dele afunde no meio do caminho, só uma vez, para a ilha ter uma lua inteira sem ir para as pedras.',
  etapas: [
    'Buscar breu de alga com a Velha Dores Polvo, na Ilha das Algas.',
    'Entrar no Cais do Coral na véspera da lua nova e calafetar a barca branca da Ilha das Algas com o breu.',
    'Voltar ao Cais do Coral depois da lua nova e responder pelo que foi feito.'
  ]
});

C.chegada('m2_cais_coral', { cena: 'l_cais_coral', uma: 1 });
C.cena('l_cais_coral', {
  t: 'A Gaiola sobre a Água Funda',
  nos: {
    ini: {
      txt: [
        'O Cais do Coral é um braço de coral negro enfiado no mar do norte, liso como pedra polida. Ao longo dele, doze barcas de casco fundo, pintadas de branco e sem nenhuma lanterna, balançam amarradas. Calafates de mãos pretas de piche trabalham nos cascos em silêncio. Vigias do Véu andam entre eles, com coral crescendo nas faces e água parada no lugar dos olhos.',
        'Na ponta do cais, pendurada num guindaste sobre a água funda, há uma gaiola de ferro. Dentro dela, agarrado às barras, um rapaz de uns dezesseis anos, aprendiz de calafate, chamado Faustino. Acharam um furo de verruma no casco de uma das barcas brancas, e a verruma era dele.',
        'O Mestre de Barcas Olavo Preamar, de capa seca e botas que nunca entraram numa barca branca, anuncia com voz calma: — Ao amanhecer, a gaiola desce. — Ao lado do guindaste, um calafate velho, de mãos rachadas e piche até os cotovelos, não tira os olhos do rapaz.'
      ],
      fx: [{ flag: 'l_c_cais_coral' }],
      op: [
        { t: 'Pedir a Olavo uma prova de verdade antes de a gaiola descer', teste: { per: 'persuasao', cd: 15 }, ok: 'solto', falha: 'madrugada' },
        { t: 'Perguntar ao calafate velho por que não tira os olhos da gaiola', ir: 'domingos' },
        { t: 'Não se meter na lei do Coral', ir: 'madrugada' }
      ]
    },
    domingos: {
      txt: [
        'Ele se chama Domingos Calafate e fala olhando para a água, como fazem os ilhéus. — O furo fui eu que fiz. O menino viu e pegou a verruma da minha mão para eu não ser pego. — Cospe no mar. — Nasci na Ilha das Algas. Há trinta anos conserto as barcas que levam as crianças da minha ilha.',
        '— Furo se vê. Breu de alga, não. A velha Dores, lá na ilha, ferve uma cola de alga que segura madeira como piche por uma noite e depois, na água salgada, vira lodo. Se a barca da minha ilha sair perfeita na véspera da lua nova, afunda no meio do caminho. Não acaba com nada. O Coral manda outra na lua seguinte. Mas seria uma lua. Uma lua inteira sem ninguém da minha ilha ir para as pedras.'
      ],
      op: [
        { t: 'Tentar salvar o rapaz primeiro, falando com Olavo', teste: { per: 'persuasao', cd: 15 }, ok: 'solto', falha: 'madrugada' },
        { t: 'Aceitar ajudar Domingos', fx: [{ missao: 'l_m_cais_coral', etapa: 0 }], ir: 'madrugada' },
        { t: 'Entregar Domingos a Olavo no lugar do rapaz', ir: 'denuncia' }
      ]
    },
    solto: {
      txt: [
        'Olavo pesa a verruma na mão por um tempo. — Ferramenta de calafate passa de mão em mão — admite, sem mudar a voz. — Sem prova não desce ninguém. — Manda içar a gaiola e soltar o rapaz, e o despede do cais na mesma hora, com a roupa do corpo e uma ordem escrita de nunca mais pisar ali. Faustino vai embora de bote, sem olhar para trás.',
        'Mais tarde, na beira do cais, Domingos Calafate encontra {voces}. Fala baixo, olhando a água: breu de alga, a barca da Ilha das Algas, uma lua inteira sem pedra. — Não acaba com nada — diz. — Só atrasa. Às vezes atrasar é tudo o que um pobre consegue.'
      ],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { flag: 'l_cais_coral_faustino' }],
      op: [
        { t: 'Aceitar ajudar Domingos', se: { missao: 'l_m_cais_coral', estado: 'nova' }, fx: [{ missao: 'l_m_cais_coral', etapa: 0 }], fim: true },
        { t: 'Dizer a ele que já fizeram o bastante por um dia', fim: true },
        { t: 'Ir embora sem responder', fim: true }
      ]
    },
    madrugada: {
      txt: [
        'Ao amanhecer, sem cerimônia, o guindaste range e a gaiola desce. A água funda se fecha por cima dela, lisa e cinzenta. Os calafates não param de trabalhar. Quando a gaiola sobe, perto do meio-dia, Olavo já mandou pintar a barca furada.',
        'Domingos Calafate passa por {voces} com o balde de piche e diz, sem parar de andar: — Breu de alga. A velha Dores, na Ilha das Algas. A barca da minha ilha sai na véspera da próxima lua nova. Se quiserem que o menino tenha descido por alguma coisa.'
      ],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Aceitar ajudar Domingos', se: { missao: 'l_m_cais_coral', estado: 'nova' }, fx: [{ missao: 'l_m_cais_coral', etapa: 0 }], fim: true },
        { t: 'Encarar Olavo até ele desviar os olhos', fim: true },
        { t: 'Ir embora pelo primeiro barco', fim: true }
      ]
    },
    denuncia: {
      txt: [
        'Olavo escuta, acena, e dois Vigias levam Domingos sem que ele resista. O rapaz sai da gaiola com as pernas bambas e olha para {voces} sem saber se agradece. Domingos entra na gaiola sozinho, devagar, e se senta lá dentro como quem senta no banco de casa.',
        'Olavo paga a denúncia do próprio cofre, em moedas de prata com a cara da Imperatriz. — O mar agradece — diz. Ao amanhecer a gaiola desce, e desta vez ninguém olha.'
      ],
      fx: [{ ouro: 30 }, { rep: 'veu', v: 1 }, { rep: 'povo', v: -1 }, { trevas: 1, em: 'lider' }, { flag: 'l_cais_coral_denunciado' }],
      op: [
        { t: 'Ir embora antes do amanhecer', fim: true },
        { t: 'Ficar e assistir à gaiola descer', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    }
  }
});

C.acao('m2_cais_coral', { t: 'Procurar o calafate Domingos nos estaleiros', cena: 'l_cais_coral_aceitar', missao: 'l_m_cais_coral', ico: 'fala',
  se: [{ flag: 'l_c_cais_coral' }, { semFlag: 'l_cais_coral_denunciado' }, { missao: 'l_m_cais_coral', estado: 'nova' }] });
C.cena('l_cais_coral_aceitar', {
  t: 'O Calafate da Ilha das Algas',
  nos: {
    ini: {
      txt: [
        'Domingos Calafate está debaixo de uma barca branca, de costas no lodo, passando piche numa junta. Sai de lá quando vê {voces}, limpa as mãos na calça e não as limpa.',
        '— Breu de alga — repete, baixinho. — A velha Dores ferve na Ilha das Algas. Uma noite segurando, uma noite inteira, e depois lodo. A barca da minha ilha sai na véspera da lua nova. Não acaba com nada. É uma lua.'
      ],
      op: [
        { t: 'Aceitar o trato', fx: [{ missao: 'l_m_cais_coral', etapa: 0 }], ir: 'aceito' },
        { t: 'Dizer que não, por enquanto', fim: true }
      ]
    },
    aceito: {
      txt: 'Domingos acena uma vez e volta para debaixo da barca. — Ninguém da ilha pode ser visto aqui — diz, já de costas. — Se perguntarem, foram forasteiros. Forasteiro sempre leva a culpa nas ilhas.',
      op: [
        { t: 'Partir para a Ilha das Algas', fim: true },
        { t: 'Olhar bem a barca branca da ilha dele antes de ir', fim: true }
      ]
    }
  }
});

C.acao('m2_ilha_algas', { t: 'Pedir breu de alga à Velha Dores', cena: 'l_cais_coral_breu', missao: 'l_m_cais_coral', ico: 'fala',
  se: { missao: 'l_m_cais_coral', etapa: 0 } });
C.cena('l_cais_coral_breu', {
  t: 'O Caldeirão de Dores',
  nos: {
    ini: {
      txt: [
        'A Velha Dores Polvo ferve alga num caldeirão de ferro na porta de casa, mexendo com um remo quebrado. O cheiro é de mar podre e de pão queimado. Quando {voces} falam o nome de Domingos, ela para de mexer.',
        '— A barca branca vem buscar a nossa nesta lua — diz. Não diz de quem é a vez. Ninguém na ilha diz. — Se a barca não chegar, o Coral manda duas na lua seguinte. Ou não manda. Ninguém sabe o que o mar faz com uma conta atrasada.'
      ],
      extra: [{ se: { flag: 'l_ilha_algas_acordo' }, txt: 'Ela olha para {voces} mais demorado: foram {voces} que mudaram as estacas para cima do casco velho. Dores não esquece quem deu à ilha o inverno e devolveu a mãe a Ventura.' }],
      op: [
        { t: 'Pedir o breu em nome de Domingos', teste: { per: 'persuasao', cd: 13 }, ok: 'breu', falha: 'medo' },
        { t: 'Pagar pela alga e pelo fogo (10 po)', se: { ouro: 10 }, mostrar: 'Falta ouro (10 po).', fx: [{ ouro: -10 }], ir: 'breu' },
        { t: 'Ajudar a ferver a alga a noite inteira', fx: [{ dias: 1 }], ir: 'breu' }
      ]
    },
    medo: {
      txt: 'Dores volta a mexer o caldeirão, mais depressa. — Duas barcas — repete. — Ou nenhuma. Eu tenho neta. — Não olha para {voces}. O breu está ali, numa fileira de cabaças tampadas com cera, ao lado da porta.',
      op: [
        { t: 'Prometer que ninguém da ilha vai ser visto no Cais', ir: 'breu' },
        { t: 'Levar uma cabaça escondida enquanto ela mexe', teste: { per: 'furtividade', cd: 14 }, ok: 'breu', falha: 'pego' }
      ]
    },
    breu: {
      txt: 'Dores enche uma cabaça com o breu ainda morno e a tampa com cera, com as mãos firmes. — Uma noite inteira segura. Depois, lodo. — Entrega a cabaça a {ator} e volta para o caldeirão. — Eu não dei nada a ninguém. Eu estava fervendo sopa.',
      fx: [{ item: 'l_cais_coral_breu' }, { missao: 'l_m_cais_coral', etapa: 1 }, { xp: 200 }],
      op: [
        { t: 'Agradecer em silêncio e partir para o Cais do Coral', fim: true },
        { t: 'Prometer a ela que a neta vai ter uma lua', fim: true }
      ]
    },
    pego: {
      txt: 'A mão de Dores fecha no pulso de {ator} com uma força de quem puxa rede há setenta anos. Ela olha a cabaça, olha {ator}, e solta. — Leva — diz. — E não volta mais aqui. — Na ilha, quem vê a cena vira as costas. Por uma lua, ninguém ali vai vender peixe a {voces}.',
      fx: [{ item: 'l_cais_coral_breu' }, { missao: 'l_m_cais_coral', etapa: 1 }, { rep: 'povo', v: -1 }, { flag: 'l_cais_coral_dores_calou' }],
      op: [
        { t: 'Ir embora com a cabaça', fim: true },
        { t: 'Deixar umas moedas no degrau, de vergonha (5 po)', se: { ouro: 5 }, mostrar: 'Falta ouro (5 po).', fx: [{ ouro: -5 }], fim: true },
        { t: 'Pedir perdão de costas, já no bote', fim: true }
      ]
    }
  }
});

C.acao('m2_cais_coral', { t: 'Entrar nos estaleiros na véspera da lua nova', cena: 'l_cais_coral_noite', missao: 'l_m_cais_coral', ico: 'porta',
  se: { missao: 'l_m_cais_coral', etapa: 1 } });
C.cena('l_cais_coral_noite', {
  t: 'A Véspera da Lua Nova',
  nos: {
    ini: {
      txt: [
        'Na véspera da lua nova o Cais do Coral fica em silêncio. As doze barcas brancas estão prontas, com as velas dobradas e sem lanterna nenhuma. Os Vigias do Véu andam devagar pelo coral negro, de lança na mão, com a água dos olhos brilhando no escuro.',
        'Domingos está deitado debaixo da barca da Ilha das Algas, fingindo dormir, com o balde de piche ao lado. Faz um sinal curto com a mão: agora.'
      ],
      op: [
        { t: 'Entrar pela praia de lodo na maré baixa', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'barca', falha: 'vigias' },
        { t: 'Puxar briga com os barqueiros na outra ponta do cais, para distrair', teste: { per: 'enganacao', cd: 15 }, ok: 'barca', falha: 'vigias' },
        { t: '[Marujo] Entrar como calafate do turno da noite', se: { antecedente: 'marujo' }, ir: 'barca' }
      ]
    },
    vigias: {
      txt: 'Um Vigia vira o rosto de coral na direção de {voces}, depois outro. Não gritam. No Cais do Coral ninguém grita. Só vêm, devagar, e da água do lado do cais sobem formas escuras com dentes.',
      op: [
        { t: 'Lutar', luta: { inim: [['l_cais_coral_vigia', 2], ['sahuagin', 2]], ok: 'barca', fuga: 'fuga', titulo: 'Os Vigias do Cais' } },
        { t: 'Recuar para o lodo e tentar outra noite', ir: 'fuga' }
      ]
    },
    barca: {
      txt: 'A barca da Ilha das Algas é a terceira da fila, branca, de casco fundo, com uma corda grossa amarrada no banco do meio, onde nenhum remador senta. Domingos já soltou as juntas com a ponta da faca. Falta o que vai no lugar.',
      op: [
        { t: 'Calafetar as juntas com o breu de alga', se: { item: 'l_cais_coral_breu' }, mostrar: 'Sem o breu de alga.', ir: 'feito' },
        { t: 'Furar o casco com a verruma de Domingos, que é mais rápido', ir: 'furo' },
        { t: 'Desistir e sair antes que os Vigias voltem', ir: 'fuga' }
      ]
    },
    feito: {
      txt: [
        'O breu entra nas juntas como mel frio e endurece em poucos minutos, preto, liso, igual ao piche do Coral. Domingos passa a mão por cima e não sente diferença nenhuma. Ele fica muito tempo com a mão encostada no casco, como quem se despede de um animal.',
        'Ao amanhecer da lua nova, as doze barcas saem juntas, de vela cheia e sem luz. A terceira sai perfeita.'
      ],
      fx: [{ tira: 'l_cais_coral_breu' }, { missao: 'l_m_cais_coral', etapa: 2 }, { xp: 300 }],
      op: [
        { t: 'Esperar escondido na praia para ver as barcas voltarem', fim: true },
        { t: 'Ir embora e voltar ao Cais depois da lua nova', fim: true }
      ]
    },
    furo: {
      txt: [
        'A verruma morde a madeira com um barulho que parece altíssimo. O furo sai pequeno, limpo, escondido debaixo do banco. Ao amanhecer, antes da partida, Olavo Preamar passa pela fila com uma lanterna, como faz toda lua nova, e para na terceira barca. Encosta o dedo no furo. Olha para Domingos.',
        'A barca da Ilha das Algas é trocada pela barca de reserva. Sai no horário. Domingos é levado para a gaiola sem dizer uma palavra.'
      ],
      fx: [{ missao: 'l_m_cais_coral', fim: 'falhou' }, { flag: 'l_cais_coral_domingos_preso' }],
      op: [
        { t: 'Fugir pelo lodo antes de serem procurados', fim: true },
        { t: 'Olhar a gaiola até ela descer', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    },
    fuga: {
      txt: 'O lodo da praia gruda nas botas até a canela. As barcas brancas continuam ali, perfeitas. A lua nova ainda não chegou, e Domingos continua deitado debaixo da barca, de olhos abertos, esperando.',
      op: [
        { t: 'Tentar de novo antes do amanhecer', ir: 'ini' },
        { t: 'Ir embora e voltar em outra véspera', fim: true }
      ]
    }
  }
});

C.acao('m2_cais_coral', { t: 'Voltar ao cais depois da lua nova', cena: 'l_cais_coral_fim', missao: 'l_m_cais_coral', ico: 'caveira',
  se: { missao: 'l_m_cais_coral', etapa: 2 } });
C.cena('l_cais_coral_fim', {
  t: 'A Conta Atrasada',
  nos: {
    ini: {
      txt: [
        'Onze barcas voltaram mais leves. A terceira não voltou. Os dois Vigias que a tripulavam chegaram ao cais no dia seguinte andando pelo fundo, pingando, com algas no coral do rosto, e não souberam explicar nada. Nesta lua nova, a Ilha das Algas não entregou ninguém ao mar.',
        'Olavo Preamar mandou alinhar todos os calafates na ponta do cais, diante da gaiola. Encontrou lodo de alga preso nas juntas da barca de reserva, igual ao que boiou onde a terceira afundou, e sabe muito bem o que isso quer dizer. Domingos está na fila. Olha para a água.'
      ],
      op: [
        { t: 'Tirar Domingos do cais antes que Olavo chegue nele', teste: { per: 'furtividade', cd: 15 }, ok: 'levado', falha: 'cerco' },
        { t: 'Deixar Domingos assumir sozinho, como ele pediu', ir: 'assumiu' },
        { t: 'Pôr a culpa num calafate de outra ilha', teste: { per: 'enganacao', cd: 16 }, ok: 'outro', falha: 'cerco' }
      ]
    },
    cerco: {
      txt: 'Olavo vira o rosto para {voces} antes de qualquer outro. — Forasteiros — diz, sem surpresa. — Forasteiro sempre leva a culpa nas ilhas, e desta vez com razão. — Os Vigias fecham a ponta do cais.',
      op: [
        { t: 'Lutar para tirar Domingos dali', luta: { inim: [['l_cais_coral_vigia', 2], ['sahuagin', 3]], ok: 'levado', fuga: 'assumiu', titulo: 'O Cais do Coral' } },
        { t: 'Recuar e deixar Domingos para trás', ir: 'assumiu' }
      ]
    },
    levado: {
      txt: [
        'Domingos sai da fila sem pressa, como quem vai buscar água, e entra no bote de {voces} sem olhar para trás. Só fala quando o cais vira uma linha preta no horizonte. — Trinta anos — diz. — E nunca tinha entrado num barco que fosse para longe dele.',
        'Na Ilha das Algas, alguém deixa na porta de cada casa um peixe seco. Na lua seguinte o Coral manda outra barca, como sempre. Mas aquela lua foi da ilha, e ninguém lá vai esquecer.'
      ],
      fx: [{ missao: 'l_m_cais_coral', fim: 'concluida' }, { xp: 700 }, { ouro: 80 }, { rep: 'povo', v: 2 }, { rep: 'veu', v: -2 }, { flag: 'l_cais_coral_domingos_livre' }, { log: 'A barca branca da Ilha das Algas afundou no caminho, e a ilha teve uma lua sem Tributo. Domingos Calafate fugiu do Cais do Coral.' }],
      op: [
        { t: 'Deixar Domingos no Porto dos Ossos com algum dinheiro (10 po)', se: { ouro: 10 }, mostrar: 'Falta ouro (10 po).', fx: [{ ouro: -10 }, { trevas: -1, em: 'lider' }], fim: true },
        { t: 'Levá-lo de volta à ilha dele, de noite', fim: true },
        { t: 'Remar em silêncio até a primeira terra', fim: true }
      ]
    },
    assumiu: {
      txt: [
        'Domingos dá um passo à frente antes que Olavo chegue nele. — Fui eu — diz, alto o bastante para o cais inteiro ouvir. — Sozinho. — Entra na gaiola por conta própria e se senta lá dentro.',
        'Quando o guindaste range, ao amanhecer, ele olha para {voces} uma última vez. — Uma lua — diz. — Uma lua inteira eles tiveram. — A água funda se fecha por cima da gaiola. Na lua seguinte o Coral manda outra barca, como sempre.'
      ],
      fx: [{ missao: 'l_m_cais_coral', fim: 'concluida' }, { xp: 600 }, { rep: 'povo', v: 1 }, { rep: 'veu', v: -1 }, { flag: 'l_cais_coral_domingos_assumiu' }],
      op: [
        { t: 'Ficar até a gaiola subir', fim: true },
        { t: 'Levar a notícia à Ilha das Algas', fim: true }
      ]
    },
    outro: {
      txt: [
        'A mentira sai bem contada: um calafate novo, da Ilha dos Cantos, que trabalhou na barca de reserva na véspera e cantarola enquanto passa piche. Olavo escuta, confere a escala de turnos e acena. O rapaz é levado para a gaiola chorando e jurando pelo sal dos mortos dele.',
        'Domingos não diz nada. Volta para debaixo das barcas e passa o piche com as mãos tremendo. A Ilha das Algas teve a sua lua. Outra ilha teve um filho a menos, sem sorteio nenhum.'
      ],
      fx: [{ missao: 'l_m_cais_coral', fim: 'concluida' }, { xp: 500 }, { trevas: 2, em: 'ator' }, { rep: 'povo', v: -1 }, { flag: 'l_cais_coral_culpa_outro' }],
      op: [
        { t: 'Ir embora sem olhar para a gaiola', fim: true },
        { t: 'Voltar atrás e contar a verdade a Olavo', ir: 'assumiu' }
      ]
    }
  }
});

/* ======================================================================
   Ilha dos Cantos
   ====================================================================== */
C.chegada('m2_ilha_cantos', { cena: 'l_ilha_cantos', uma: 1 });
C.cena('l_ilha_cantos', {
  t: 'A Voz que Tem Sede',
  nos: {
    ini: {
      txt: [
        'A Ilha dos Cantos é um rochedo verde perto da Gruta da que Não Devolve, com casas penduradas na encosta e um cais comprido de tábuas que entra pelo mar. Durante o dia, a ilha é silenciosa como qualquer ilha das Marés. À noite, de baixo da água, sobe uma canção: lenta, bonita, de muitas vozes, sem palavras que se entendam. São os afogados que cantam. Os ilhéus aprendem as canções e as vendem nos portos.',
        'Na ponta do cais, à luz da lua, uma moça canta junto com o mar, de pés descalços na última tábua. Canta melhor que os afogados. Tem os lábios rachados e molhados, e a cada verso se abaixa, enche a concha da mão de água salgada e bebe. É Estela Ressaca, a melhor cantora da ilha.',
        'A mestra dos cantores, Mercês Espuma, mãe dela, assiste da porta de casa, de braços cruzados. — Todas as melhores começam assim — diz a {voces}, sem que ninguém pergunte. — A ilha vive das canções. Uma voz dessas paga o inverno de vinte casas.'
      ],
      fx: [{ flag: 'l_c_ilha_cantos' }],
      op: [
        { t: 'Sentar no cais ao lado de Estela e escutar o mar com ela', teste: { sv: 'sab', cd: 15 }, ok: 'cancao', falha: 'chamado' },
        { t: 'Perguntar a Mercês o que acontece com as melhores', ir: 'merces' },
        { t: 'Tirar Estela da ponta do cais à força', teste: { per: 'atletismo', cd: 14 }, ok: 'calada', falha: 'chamado' }
      ]
    },
    merces: {
      txt: [
        'Mercês demora para responder. — Vão para lá — diz, por fim, e aponta a água com o queixo. — Uma noite descem a escada do cais cantando, e na noite seguinte a voz delas está no meio das outras. As canções ficam mais bonitas. A ilha vende melhor.',
        '— Eu também cantava assim — acrescenta. — A minha mãe me amarrou na cama por um verão inteiro. Eu perdi a voz e fiquei. Às vezes acho que ela me roubou. — Na ponta do cais, Estela desce o primeiro degrau da escada, ainda cantando.'
      ],
      op: [
        { t: 'Convencer Mercês a proibir a filha de cantar no cais', teste: { per: 'persuasao', cd: 14 }, ok: 'calada', falha: 'chamado' },
        { t: 'Comprar de Mercês as canções que Estela ainda deve à ilha (15 po)', se: { ouro: 15 }, mostrar: 'Falta ouro (15 po).', fx: [{ ouro: -15 }], ir: 'calada' },
        { t: 'Deixar mãe e filha decidirem', ir: 'chamado' }
      ]
    },
    cancao: {
      txt: [
        'Com a cabeça encostada na tábua, {ator} entende a canção pela primeira vez. Não tem palavras. Tem uma pergunta, repetida em mil vozes: onde está a nossa? Os afogados não querem Estela. Querem de volta a canção que a ilha tirou deles e vendeu nos portos, verso por verso, por cem anos. Quem canta melhor é quem eles chamam para cobrar.',
        'Estela para de cantar e olha para {ator}. — Você ouviu — diz. — Eles estão com frio de tanto cantar para os outros.'
      ],
      fx: [{ flag: 'l_ilha_cantos_entendeu' }],
      op: [
        { t: 'Reunir a ilha no cais e cantar de volta para o mar a canção mais vendida', teste: { per: 'atuacao', cd: 14, quem: 'melhor' }, ok: 'devolvida', falha: 'chamado' },
        { t: 'Levar Estela para longe da ilha naquela mesma noite', ir: 'calada' }
      ]
    },
    chamado: {
      txt: 'Estela desce a escada do cais, degrau por degrau, cantando, com a água subindo pelas canelas, pelos joelhos, pela cintura. Da água em volta dela aparecem cabeças, muitas, de olhos abertos e bocas cantando, e mãos que se estendem para pegá-la pelos pulsos, com carinho.',
      op: [
        { t: 'Pular na água e arrancar Estela dos afogados', luta: { inim: [['afogado', 3]], ok: 'salva', fuga: 'foi', titulo: 'O coro debaixo do cais' } },
        { t: 'Deixá-la ir', ir: 'foi' }
      ]
    },
    salva: {
      txt: [
        'Os afogados soltam Estela quando os últimos deles param de se mexer, e ela é puxada para as tábuas tossindo água salgada, com os pulsos marcados de dedos. Tenta cantar e só sai um som rouco, rasgado, como um remo arrastado na pedra. A voz ficou lá embaixo.',
        'Mercês abraça a filha com tanta força que as duas caem sentadas no cais. Estela não chora. Olha a água com a cara de quem perdeu uma coisa que não sabia nomear.'
      ],
      fx: [{ xp: 300 }, { rep: 'povo', v: 1 }, { flag: 'l_ilha_cantos_estela_rouca' }],
      op: [
        { t: 'Dizer a Estela que viva é melhor que bonita', fim: true },
        { t: 'Deixar mãe e filha no cais e ir embora', fim: true }
      ]
    },
    foi: {
      txt: [
        'A cabeça de Estela some na água no meio de um verso, e o verso continua, lá embaixo, mais bonito. Mercês não grita. Fecha a porta de casa, devagar.',
        'Na noite seguinte, a ilha inteira se senta no cais para aprender a canção nova. Tem uma voz no meio das outras que todos reconhecem. A mestra a ensina aos aprendizes com a voz firme, e a vende no Porto dos Ossos pelo dobro do preço.'
      ],
      fx: [{ xp: 100 }, { flag: 'l_ilha_cantos_estela_foi' }],
      op: [
        { t: 'Ouvir a canção nova até o fim, uma vez', fim: true },
        { t: 'Ir embora antes que alguém comece a ensiná-la', fim: true }
      ]
    },
    calada: {
      txt: 'Estela é levada para dentro de casa, gritando as canções do mar com uma voz que faz as janelas da ilha se abrirem. Grita a noite inteira. De manhã, está rouca e calada, e olha para {voces} com ódio e alívio misturados. Mercês serve chá a todos e não diz obrigada. A ilha perdeu a melhor voz que tinha, e ganhou uma moça viva para remendar redes.',
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { flag: 'l_ilha_cantos_estela_calada' }],
      op: [
        { t: 'Prometer a Estela que um dia ela canta de novo, longe do mar', fim: true },
        { t: 'Ir embora no primeiro barco', fim: true }
      ]
    },
    devolvida: {
      txt: [
        'A ilha inteira desce ao cais com lanternas tapadas: os velhos, os aprendizes, Mercês. {ator} começa a canção mais vendida da ilha, a que paga o telhado de metade das casas, e os outros entram, voz por voz, cantando para a água o que tiraram dela.',
        'Lá embaixo, o coro para. Escuta. Depois a canção sobe de novo, mais baixa, mais lenta, sem a pergunta. As mãos somem da escada. Estela canta junto até a lua baixar, e quando para, a sede passou. A ilha nunca mais vai poder vender aquela canção. Ninguém reclama, naquela noite.'
      ],
      fx: [{ xp: 350 }, { rep: 'povo', v: 2 }, { rep: 'igreja', v: 1 }, { trevas: -1, em: 'ator' }, { flag: 'l_ilha_cantos_devolvida' }],
      op: [
        { t: 'Aceitar o peixe seco que deixam na porta de madrugada', fim: true },
        { t: 'Partir antes que acordem', fim: true },
        { t: 'Pedir a Estela que cante uma canção de terra', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Rochedo da Lua Nova
   ====================================================================== */
C.chegada('m2_rochedo_lua', { cena: 'l_rochedo_lua', uma: 1 });
C.cena('l_rochedo_lua', {
  t: 'As Flores nas Argolas',
  nos: {
    ini: {
      txt: [
        'O Rochedo da Lua Nova é uma pedra lisa e escura no mar ao sul de Brumafunda, do tamanho de uma praça, com argolas de ferro chumbadas na rocha em fileiras. Cada argola tem um pedaço de corda podre amarrado. Muitas têm flores secas presas no ferro.',
        'Um barco pequeno está encostado na pedra. Uma mulher de xale molhado, Iria Gaivota, amarra flores de urze numa argola, devagar, uma por uma. A cada lua ela vem da ilha dela, deixa flores, e vai embora. Hoje não vai. — Amanhã é lua nova — diz, sem levantar a cabeça. — Eu quero ficar a noite aqui. Para ele não estar sozinho quando a próxima vier.',
        'Do outro lado da pedra, um velho de coral nas faces e tridente na mão a observa. É Gaudêncio, o Vigia do Rochedo. Toda manhã, por ordem, há cinquenta anos, ele arranca as flores das argolas e as joga no mar. — Ninguém de fora fica na pedra na véspera — diz, cansado. — Nem mãe. Nem eu, depois do sol.'
      ],
      fx: [{ flag: 'l_c_rochedo_lua' }],
      op: [
        { t: 'Perguntar a Gaudêncio por que joga as flores fora', ir: 'gaudencio' },
        { t: 'Convencer Iria a voltar para casa antes do sol se pôr', teste: { per: 'persuasao', cd: 14 }, ok: 'levada', falha: 'noite' },
        { t: 'Ficar ao lado de Iria e enfrentar o Vigia', ir: 'luta' }
      ]
    },
    gaudencio: {
      txt: [
        '— Ordem — responde Gaudêncio. Depois de um tempo, mais baixo: — As flores lembram. O mar não gosta de ser lembrado do que cobra. — Olha as argolas como quem olha a própria casa. — Eu tive filha. Antes do coral. Antes dos olhos de água. Não lembro o apelido de peixe dela. Lembro das flores, que eu não trouxe.',
        'Iria parou de amarrar e escuta.'
      ],
      op: [
        { t: 'Pedir a Gaudêncio que deixe as flores desta vez', teste: { per: 'persuasao', cd: 15 }, ok: 'flores', falha: 'noite' },
        { t: '[Clérigo] Rezar com os dois pela filha de um e pelo filho da outra', se: { classe: 'clerigo' }, teste: { per: 'religiao', cd: 14 }, ok: 'flores', falha: 'noite' },
        { t: 'Levar Iria embora enquanto ainda há sol', ir: 'levada' }
      ]
    },
    flores: {
      txt: [
        'Gaudêncio fica muito tempo parado. Depois pega uma flor de urze do balaio de Iria e a amarra, ele mesmo, com os dedos duros de coral, numa argola vazia da fileira mais antiga. — Esta fica — diz. — Uma. Eu jogo as outras amanhã, que é ordem.',
        'Iria vai embora antes do pôr do sol, sem discutir, remando de costas para a pedra para não perder as argolas de vista. Gaudêncio a acompanha com os olhos de água até o barco sumir.'
      ],
      fx: [{ xp: 250 }, { rep: 'povo', v: 1 }, { trevas: -1, em: 'lider' }, { flag: 'l_rochedo_flor' }],
      op: [
        { t: 'Remar atrás de Iria até a ilha dela', fim: true },
        { t: 'Deixar também uma flor numa argola, antes de ir', fim: true }
      ]
    },
    levada: {
      txt: 'Iria deixa o balaio de urze na pedra e entra no barco de {voces} sem dizer mais nada. No caminho de volta, já de noite, olha para trás uma vez só. Não há luz nenhuma no rochedo, e é por isso que ela olha. — Amanhã ele joga as flores no mar — diz. — E eu volto com outras. É assim.',
      fx: [{ xp: 150 }, { flag: 'l_rochedo_iria_casa' }],
      op: [
        { t: 'Deixá-la na ilha dela e seguir viagem', fim: true },
        { t: 'Prometer voltar com ela na próxima lua', fim: true }
      ]
    },
    noite: {
      txt: [
        'O sol baixa. Iria não sai da pedra, e Gaudêncio não a tira à força: só vai embora no último bote, sem olhar para trás. A noite chega sem lua. No mar, sem nenhuma luz, uma vela branca se aproxima devagar.',
        'Pela lei das ilhas, quem é de fora não pode ver a entrega. Iria se encolhe ao pé das argolas, de olhos fechados. A vela branca está a um tiro de pedra.'
      ],
      op: [
        { t: 'Arrastar Iria para o barco e remar para longe antes que a vela encoste', teste: { per: 'atletismo', cd: 13 }, ok: 'levada', falha: 'olhou' },
        { t: 'Ficar na pedra e ver', ir: 'olhou' }
      ]
    },
    olhou: {
      txt: [
        'Ninguém conta o que aconteceu no Rochedo naquela noite, e {voces} também não vão contar. Lembram dos lampiões da barca se apagando todos ao mesmo tempo, do barulho de corda sendo puxada, e de Iria cantando baixinho uma cantiga de ninar errada. Quando o dia nasce, a pedra está vazia, e há uma argola com a corda nova.',
        'Nas ilhas do sul, quem soube que forasteiros ficaram na pedra na véspera passa a fechar a porta quando {voces} passam. O mar cobra de quem olha.'
      ],
      fx: [{ cond: 'amedrontado', em: 'todos' }, { rep: 'veu', v: -1 }, { rep: 'povo', v: -1 }, { trevas: 1, em: 'lider' }, { flag: 'l_rochedo_olhou' }],
      op: [
        { t: 'Levar Iria de volta à ilha dela em silêncio', fim: true },
        { t: 'Amarrar a flor que sobrou na argola da corda nova', fim: true }
      ]
    },
    luta: {
      txt: 'Gaudêncio levanta o tridente de coral, mas devagar, como quem levanta um peso velho. — Matar um Vigia é crime contra o mar — diz. — O mar cobra com juros. Eu não ligo mais. Vocês deviam ligar.',
      op: [
        { t: 'Lutar contra o Vigia', luta: { inim: [['l_cais_coral_vigia', 1]], ok: 'vigia_morto', fuga: 'levada', titulo: 'Gaudêncio, o Vigia' } },
        { t: 'Baixar as armas e conversar', ir: 'gaudencio' }
      ]
    },
    vigia_morto: {
      txt: 'Gaudêncio cai de costas entre as argolas, e a água dos olhos dele escorre pela pedra como se fosse maré. Não sai sangue: sai mar. Antes de parar, ele estende a mão para uma flor de urze caída e não a alcança. Iria a põe na mão dele, e fecha os dedos duros de coral por cima.',
      fx: [{ trevas: 1, em: 'lider' }, { rep: 'veu', v: -2 }, { xp: 200 }, { flag: 'l_rochedo_vigia_morto' }],
      op: [
        { t: 'Ficar com Iria na pedra até a noite', ir: 'noite' },
        { t: 'Levar Iria embora antes que o Coral mande outro Vigia', ir: 'levada' }
      ]
    }
  }
});

/* ======================================================================
   Rumores das Marés (segunda leva)
   ====================================================================== */
C.rumor({ reg: 'mares_cinzentas', txt: 'A oeste da Ilhota das Pedras Furadas há uma ilha que não queima os afogados: salga, em barris, com o nome escrito a giz na tampa. Desde que o sal de Sahrim parou de chegar, os barris de baixo começaram a bater.', se: { flag: 'l_c_pedreira_furos' }, descobre: 'm2_salgadores' });
C.rumor({ reg: ['mares_cinzentas', 'durnhal'], txt: 'Passando o Rochedo das Harpias fica o Cais do Coral, onde as barcas brancas do Tributo dormem amarradas. Saem todas juntas na véspera da lua nova, sem luz, e voltam mais leves. Há uma gaiola de ferro pendurada sobre a água funda para quem mexe nelas.', se: { flag: 'l_c_harpias' }, descobre: 'm2_cais_coral' });
C.rumor({ reg: ['mares_cinzentas', 'brumafunda'], txt: 'A meio caminho entre o Porto dos Ossos e o Recife há uma ilha tão baixa que boia na preamar. Vivem de alga, plantada em cordas na água rasa. Dizem que a alga cresce melhor onde tem um corpo por baixo, e que ninguém lá reclama quando o mar leva alguém para perto das cordas.', descobre: 'm2_ilha_algas' });
C.rumor({ reg: 'mares_cinzentas', txt: 'A oeste do Palácio Afogado cresceu uma torre de coral branco. Os sacerdotes do Véu escutam lá dentro, com conchas na parede, o que se diz do outro lado. Sabem o nome de todas as crianças que o mar levou. As mães remam até lá para perguntar, e eles nunca respondem.', se: { flag: 'l_c_jangadas' }, descobre: 'm2_torre_coral' });
C.rumor({ reg: 'mares_cinzentas', txt: 'Os noviços da Torre de Coral falam de um navio de proa de ouro num recife a sudoeste. Na maré baixa dá para entrar. Um rei afogado dá audiências no porão e pergunta o próprio nome a quem entra.', se: { flag: 'l_c_torre_coral' }, descobre: 'm2_naufragio_rei' });
C.rumor({ reg: ['mares_cinzentas', 'brumafunda'], txt: 'Perto da Gruta da que Não Devolve há uma ilha de cantores. As canções que se ouvem no Porto dos Ossos, as mais bonitas do mundo, eles aprendem de noite com os afogados. Quem as canta demais em terra começa a ter sede de água salgada.', descobre: 'm2_ilha_cantos' });
C.rumor({ reg: ['mares_cinzentas', 'brumafunda'], txt: 'Os carcereiros dos Cascos contam de uma pedra lisa ao sul, com argolas de ferro chumbadas na rocha, onde as ilhas pequenas entregam o Tributo. Entre uma lua e outra, as mães vão de barco deixar flores nas argolas. Um Vigia velho joga as flores no mar toda manhã.', se: { flag: 'l_c_cascos' }, descobre: 'm2_rochedo_lua' });
C.rumor({ reg: 'mares_cinzentas', txt: 'Nesta lua a barca branca da Ilha das Algas não chegou. Afundou no caminho. Na ilha, alguém deixou um peixe seco na porta de cada casa, e ninguém sabe quem foi.', se: { flag: 'l_cais_coral_domingos_livre' } });
C.rumor({ reg: 'mares_cinzentas', txt: 'No Rochedo da Lua Nova tem uma flor de urze amarrada numa argola velha que ninguém arranca. O Vigia passa por ela toda manhã e finge que não vê.', se: { flag: 'l_rochedo_flor' } });
C.rumor({ reg: ['mares_cinzentas', 'brumafunda'], txt: 'Na Ilha dos Cantos, numa noite só, a ilha inteira cantou para o mar a canção que mais vendia. Desde então os afogados cantam mais baixo, e ninguém consegue lembrar aquela canção para vendê-la de novo.', se: { flag: 'l_ilha_cantos_devolvida' } });
C.rumor({ reg: 'mares_cinzentas', txt: 'A proa de ouro do Navio do Rei afundou mais um palmo no recife. Os caçadores de naufrágio dizem que o rei parou de dar audiências.', se: { flag: 'l_naufragio_descanso' } });
