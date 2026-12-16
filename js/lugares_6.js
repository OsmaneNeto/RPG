/* Crônicas de Vaelmor — lugares do mundo aberto, parte 6: Cinzal.
   Chegadas, rumores e missões dos lugares m2_ de js/mundo_2.js. Prefixo l_.
   Missão: l_m_vigilia (nv 6). */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   Criaturas e objetos desta parte
   ====================================================================== */
C.monstro('l_vigia_quatro', { n: 'Vigia dos Quatro', tipo: 'humanoide', nd: '2', ca: 15, pv: 39, m: [2, 1, 2, 0, 1, 0], multi: ['Alabarda', 'Alabarda'],
  ac: [{ n: 'Alabarda', a: 4, d: '1d10+2', t: 'cort' }, { n: 'Besta Pesada', a: 3, d: '1d10+1', t: 'perf', dist: 1 }], ouro: '2d10',
  desc: 'Soldado de uma das quatro bandeiras, de rosto chamuscado e olhos de quem vigia fogo há tempo demais.' });
C.item('l_pote_brasa', { n: 'Pote de Brasa que Fala', k: 'chave', $: 0,
  desc: 'Um pote de barro grosso, morno, lacrado com argila. De dentro, uma voz rouca de mulher pede, de vez em quando, que alguém a apague.' });
C.item('l_ordem_vigilia', { n: 'A Ordem da Vigília', k: 'chave', $: 0,
  desc: 'Uma folha de couro cozido com quatro selos derretidos: ferro, folha, espelho e coral. A ordem original da guarnição da Vigília dos Quatro.' });

/* ======================================================================
   CINZAL
   ====================================================================== */

/* ---------- Carvoaria da Brasa Eterna ---------- */
C.pnj('l_carvoaria_zacarias', { n: 'Zacarias Fuligem', desc: 'Mestre da Carvoaria da Brasa Eterna. Conta os potes do dia, cobra adiantado e não escuta o que as brasas dizem.' });

C.cena('l_carvoaria', {
  t: 'A Brasa que Pede',
  nos: {
    ini: {
      txt: [
        'A Carvoaria é uma fileira de barracos de pedra preta ao longo de uma vala que desce de Qal-Vitra. Pela vala escorre, devagar, uma lama de brasa que nunca esfria. Os carvoeiros a recolhem com conchas de ferro de cabo comprido e despejam em potes de barro grosso, que lacram com argila molhada. Os potes vão para todo canto do mundo: forjas de Durnhal, lareiras de rico, as aldeias geladas do norte.',
        'Todo mundo aqui tem as sobrancelhas queimadas e as mãos enfaixadas em trapos encharcados. O mestre da carvoaria, um homem enorme chamado Zacarias Fuligem, conta os potes do dia e risca cada um numa tábua.',
        'No meio da contagem, um pote racha. A argila cai, a brasa de dentro rola na terra, do tamanho de um punho, e fala. É uma voz de mulher, rouca de três séculos, e repete sempre a mesma coisa: — Apaguem. Por favor. Apaguem.',
        'Zacarias pega a brasa com a concha e a enfia num pote novo, depressa, como quem esconde uma moeda. — Toda brasa boa fala um pouco — diz, sem olhar para {voces}. — É isso que faz ela durar. Esse pote vai para a forja de um barão de Ferrumgard. Já está pago.'
      ],
      fx: [{ flag: 'l_c_carvoaria' }],
      op: [
        { t: 'Comprar o pote antes que ele parta (30 po)', se: { ouro: 30 }, mostrar: 'O mestre quer 30 po pelo pote', fx: [{ ouro: -30 }], ir: 'comprado' },
        { t: 'Quebrar o pote e tentar apagar a brasa com uma prece', teste: { per: 'religiao', cd: 15 }, ok: 'apagada', falha: 'queima' },
        { t: 'Exigir que o mestre diga de quem é a voz', teste: { per: 'intimidacao', cd: 14 }, ok: 'segredo', falha: 'fechado' },
        { t: 'Não é da conta de vocês: deixar o pote seguir viagem', ir: 'deixou' }
      ]
    },
    segredo: {
      txt: [
        'Zacarias senta num caixote e tira o trapo molhado da cabeça. — Fogo comum apaga. O de Qal-Vitra não, porque ele come o que não morre. Brasa de vala apaga em uma semana. Para durar, precisa de alguém dentro.',
        '— A gente entra na beira da cidade com marretas e conchas. Os queimados das primeiras ruas são lentos. A gente quebra um pedaço, um braço, um pé, e põe no barro. Cada pote é alguém. Os que falam duram mais. — Ele dá de ombros. — O norte não passa o inverno sem a gente. Façam a conta.'
      ],
      fx: [{ flag: 'l_carvoaria_segredo' }],
      op: [
        { t: 'Comprar o pote da mulher (30 po)', se: { ouro: 30 }, mostrar: 'O mestre quer 30 po pelo pote', fx: [{ ouro: -30 }], ir: 'comprado' },
        { t: 'Quebrar o pote e tentar apagá-la com uma prece', teste: { per: 'religiao', cd: 15 }, ok: 'apagada', falha: 'queima' },
        { t: 'Ir embora sabendo o que vai em cada pote', fim: true }
      ]
    },
    fechado: {
      txt: 'Zacarias se levanta, e com ele seis carvoeiros de concha de ferro na mão, as pontas ainda brilhando de brasa. — Aqui ninguém pergunta o que vai no barro — diz o mestre. — Quem pergunta vai no barro.',
      op: [
        { t: 'Enfrentar os carvoeiros', luta: { inim: [['bandido', 5], ['capitao_bandido', 1]], ok: 'segredo', fuga: 'deixou' } },
        { t: 'Recuar com as mãos abertas', ir: 'deixou' }
      ]
    },
    comprado: {
      txt: [
        'O pote passa para as mãos de {lider}, morno como um animal dormindo. De dentro, a voz continua, baixinho, sem raiva. — Apaguem. — Zacarias risca o pote da tábua e escreve outro número no lugar: o barão vai receber outra pessoa.',
        'Um carvoeiro velho, quando o mestre se afasta, cochicha: — Os monges da Cinza Fria, a sudoeste da cidade, enterram o que ainda queima. Dizem que lá até brasa dorme.'
      ],
      fx: [{ item: 'l_pote_brasa' }, { flag: 'l_carvoaria_pote' }, { xp: 100 }, { descobre: 'm2_mosteiro_cinza' }],
      op: [
        { t: 'Prometer à voz que vai achar quem a apague', fim: true },
        { t: 'Guardar o pote no fundo da mochila e não ouvir mais', fim: true }
      ]
    },
    apagada: {
      txt: [
        'O barro quebra. A brasa rola na terra preta, e {ator} se ajoelha sobre ela com as mãos juntas e a reza que conhece. O calor sobe pelos braços, queima a pele dos pulsos. A voz para de pedir. Diz outra coisa, uma vez só: um nome, Hanna, e um obrigada.',
        'A brasa escurece, fica cinza, depois fria. Os carvoeiros param de trabalhar, um por um, e olham. Nenhum deles tinha visto o fogo de Qal-Vitra apagar. Zacarias cospe no chão. — Vocês me custaram um barão.'
      ],
      fx: [{ xp: 150 }, { rep: 'igreja', v: 1 }, { flag: 'l_carvoaria_apagada' }],
      op: [
        { t: 'Enterrar a cinza fria na beira da vala', fim: true },
        { t: 'Perguntar aos carvoeiros quantos potes ainda falam', fim: true }
      ]
    },
    queima: {
      txt: 'A brasa não quer reza. Ela se agarra às mãos de {ator} como quem se agarra a uma corda e queima até o osso aparecer branco na palma. O grito de {ator} e o da mulher saem juntos. Zacarias recolhe a brasa com a concha e a lacra num pote novo antes que alguém consiga pensar.',
      fx: [{ dano: '2d8', t: 'fogo', em: 'ator' }],
      op: [
        { t: 'Comprar o pote, então (30 po)', se: { ouro: 30 }, mostrar: 'O mestre quer 30 po pelo pote', fx: [{ ouro: -30 }], ir: 'comprado' },
        { t: 'Enrolar a mão num trapo molhado e sair dali', fim: true },
        { t: 'Perguntar a Zacarias, com a mão em carne viva, quem era ela', ir: 'segredo' }
      ]
    },
    deixou: {
      txt: 'O pote é amarrado no lombo de uma mula, entre outros vinte, e a mula pega a estrada do norte. Por muito tempo, enquanto a estrada é reta, dá para ouvir a voz de dentro do barro, cada vez mais longe, pedindo a mesma coisa.',
      op: [
        { t: 'Seguir para o outro lado', fim: true },
        { t: 'Ficar até não ouvir mais', fim: true }
      ]
    }
  }
});
C.chegada('m2_carvoaria', { cena: 'l_carvoaria', uma: 1 });

/* ---------- Vigília dos Quatro — missão: A Ordem do Muro (nível 6) ---------- */
C.pnj('l_vigilia_rask', { n: 'Sargento Holger Rask', desc: 'Sargento de Ferro na Vigília dos Quatro. Cumpre ordens que ninguém lembra de ter recebido.' });
C.pnj('l_vigilia_faelan', { n: 'Lanceiro Faelan', desc: 'Elfo da Seiva que serve na Vigília desde o primeiro turno. Pagou o tributo de lembranças tantas vezes que não sabe o que viu.' });
C.pnj('l_vigilia_samir', { n: 'Escrivão Samir Ahd', desc: 'Escrivão dos Espelhos na Vigília. Guarda os registros e sabe que alguém tirou páginas deles.' });
C.pnj('l_vigilia_ondina', { n: 'Marinheira Ondina Rocha', desc: 'Soldada do Coral na Vigília, de pele rachada de sal. Diz que o mar decide tudo, e que decide bem.' });

C.missao('l_m_vigilia', {
  n: 'A Ordem do Muro', tipo: 'secundaria', reg: 'cinzal', nv: 6, grupo: 'qualquer',
  desc: 'Na Vigília dos Quatro, ninguém lembra mais o que diz a ordem original da guarnição, e os queimados de Qal-Vitra pedem para sair.',
  etapas: ['Ouvir os quatro sargentos da Vigília dos Quatro.', 'Descer ao posto velho, ao pé do muro, e achar a ordem original.', 'Mostrar a ordem aos quatro sargentos e decidir o que fazer com ela.', 'Levar a coluna de queimados até o mar, em Porto Cinza.']
});

C.cena('l_vigilia', {
  t: 'Quatro Bandeiras num Mastro',
  nos: {
    ini: {
      txt: [
        'A Vigília dos Quatro é um forte de pedra enegrecida no alto de um morro de cinza, de frente para os muros de Qal-Vitra. No único mastro tremulam quatro bandeiras, uma embaixo da outra: o ferro cinzento de Durnhal, a folha verde da Seiva, o espelho de prata de Sahrim e o coral negro das Marés. É a única guarnição do mundo onde os quatro impérios servem juntos. Fazem isso há trezentos anos.',
        'No muro, quatro sargentos discutem sem levantar a voz, como gente que discute a mesma coisa todo mês. Holger Rask, de Ferro, com a marca do Juramento à mostra. Faelan, um elfo da Seiva de rosto liso e olhos muito velhos. Samir Ahd, escrivão dos Espelhos, com um livro de registros debaixo do braço. E Ondina Rocha, do Coral, de pele rachada de sal.',
        'Lá embaixo, saindo do portão em brasa da cidade, uma fila de queimados sobe a encosta. Trinta, quarenta. Andam devagar, ardendo, de mãos erguidas acima da cabeça, como quem pede alguma coisa ou se rende.',
        '— A ordem é atirar em quem sai — diz Rask. — A ordem é atirar em quem entra — diz Faelan, e não tem certeza. — A ordem está escrita — diz Samir. — O mar decide — diz Ondina. Os quatro olham para {voces}, como se estranhos de fora pudessem desempatar trezentos anos.'
      ],
      fx: [{ flag: 'l_c_vigilia' }, { descobre: 'm2_vidraria' }],
      op: [
        { t: 'Mandar atirar: a muralha existe para isso', ir: 'atirar' },
        { t: 'Descer até o portão e falar com os queimados', ir: 'portao' },
        { t: 'Perguntar aos quatro qual é a ordem, afinal', ir: 'ordem' },
        { t: 'Ficar fora disso e descer o morro', fim: true }
      ]
    },
    atirar: {
      txt: [
        'As bestas disparam juntas, das quatro bandeiras, com a precisão de quem treinou a vida inteira para isso e nada mais. Os virotes atravessam os queimados e saem do outro lado em chamas. Eles não caem. Continuam subindo, mais devagar, até desmancharem em brasa, um por um, a vinte passos do portão.',
        'Rask faz que sim com a cabeça. — Todo mês. Às vezes mais. — Ninguém comemora. Ondina cospe por cima do muro, e o cuspe chia na cinza.'
      ],
      fx: [{ rep: 'ferro', v: 1 }],
      op: [
        { t: 'Perguntar se sempre foi assim', ir: 'ordem' },
        { t: 'Ir embora antes do próximo mês', fim: true }
      ]
    },
    portao: {
      txt: [
        'O portão da Vigília abre só o bastante para uma pessoa. Do lado de fora, o calor bate no rosto como a porta de um forno. Os queimados param a dez passos, todos juntos, como se tivessem ensaiado.',
        'A da frente é uma mulher, ou foi. Metade do corpo é vidro escuro, e por dentro do vidro corre fogo como sangue numa veia. Ela abre a boca, e o que sai é uma palavra só, com voz de cinza: — Mar.',
        'Depois, sem esperar resposta, a fila inteira dá meia-volta e desce a encosta de volta para a cidade que queima.'
      ],
      fx: [{ flag: 'l_vigilia_mar_ouvido' }],
      op: [
        { t: 'Subir de volta e perguntar pela ordem verdadeira', ir: 'ordem' },
        { t: 'Gritar para eles que não há mar para eles', fim: true }
      ]
    },
    ordem: {
      txt: [
        'Samir abre o livro de registros na primeira página. Ela está em branco, com a marca de onde foi colada uma folha que não está mais lá. — A ordem original foi escrita e selada no posto velho, ao pé do muro, do lado de dentro da linha do fogo. Ninguém desce lá há duzentos anos.',
        '— E ninguém lembra o que ela diz — completa Faelan, baixinho. — Eu estava aqui quando ela foi escrita. Eu lembraria. Mas a cada década o escrivão do Império cobra o tributo de todos nós, e a primeira coisa que levam é a ordem.',
        'Rask cruza os braços. — Se alguém descer e ler, a gente fica sabendo para que lado atirar. Eu não desço. Tenho turno.'
      ],
      op: [
        { t: 'Prometer descer ao posto velho e trazer a ordem', fx: [{ missao: 'l_m_vigilia', etapa: 0 }, { missao: 'l_m_vigilia', etapa: 1 }], fim: true },
        { t: 'Perguntar a Faelan o que mais ele esqueceu', ir: 'faelan' },
        { t: 'Dizer que uma ordem que ninguém lembra é problema de quem obedece', fim: true }
      ]
    },
    faelan: {
      txt: 'O elfo pensa muito tempo, com a lança encostada no ombro. — Lembro do cheiro. Pão. A cidade cheirava a pão na noite do fogo, porque era véspera de festa e todos os fornos estavam acesos. Lembro que alguém nesta muralha chorou. Não lembro quem. Acho que fui eu.',
      op: [
        { t: 'Prometer descer ao posto velho e trazer a ordem', fx: [{ missao: 'l_m_vigilia', etapa: 0 }, { missao: 'l_m_vigilia', etapa: 1 }], fim: true },
        { t: 'Deixar o elfo com o que sobrou da memória dele', fim: true }
      ]
    }
  }
});
C.chegada('m2_vigilia', { cena: 'l_vigilia', uma: 1 });

C.cena('l_vigilia_retomar', {
  t: 'A Página em Branco',
  nos: {
    ini: {
      txt: 'Samir Ahd continua no muro com o livro aberto na primeira página em branco. Lá embaixo, na encosta, as brasas dos queimados do último mês ainda fumegam a vinte passos do portão.',
      op: [
        { t: 'Prometer descer ao posto velho e trazer a ordem', fx: [{ missao: 'l_m_vigilia', etapa: 0 }, { missao: 'l_m_vigilia', etapa: 1 }], fim: true },
        { t: 'Deixar a Vigília com a página em branco', fim: true }
      ]
    }
  }
});
C.acao('m2_vigilia', { t: 'Falar com o escrivão sobre a ordem perdida', cena: 'l_vigilia_retomar', se: [{ flag: 'l_c_vigilia' }, { missao: 'l_m_vigilia', estado: 'nova' }], missao: 'l_m_vigilia', ico: 'fala' });

C.cena('l_vigilia_posto', {
  t: 'O Posto Velho',
  nos: {
    ini: {
      txt: [
        'A corda desce pela face de dentro do muro, e a cada braça o ar fica mais quente, até que respirar dói nos dentes. Lá embaixo, entre o muro e as primeiras casas de Qal-Vitra, há uma faixa de chão de vidro derretido e, meio enterrado nela, um cubo de pedra com uma porta de ferro torta: o posto velho.',
        'Em volta dele, brasas do tamanho de cães rastejam devagar pelo chão, e dois queimados de armadura derretida montam guarda na porta, de pé, como se o turno deles nunca tivesse acabado.'
      ],
      op: [
        { t: 'Abrir caminho até a porta', luta: { inim: [['brasa_viva', 3], ['inquieto_chamas', 2]], ok: 'caixa', fuga: 'subir' } },
        { t: 'Passar pelas brasas em silêncio, pelo lado da sombra do muro', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'caixa', falha: 'acordam' },
        { t: 'Subir de volta antes de queimar as botas', ir: 'subir' }
      ]
    },
    acordam: {
      txt: 'Um pé escorrega no vidro, e o estalo corre pelo chão. As brasas se viram todas ao mesmo tempo. Os dois guardas da porta erguem as lanças derretidas.',
      op: [
        { t: 'Lutar', luta: { inim: [['brasa_viva', 3], ['inquieto_chamas', 2]], ok: 'caixa', fuga: 'subir' } },
        { t: 'Correr para a corda', ir: 'subir' }
      ]
    },
    subir: {
      txt: 'A corda sobe com {voces} pendurados, chamuscados, tossindo cinza. Lá de cima, Rask estende a mão e não pergunta nada. A ordem continua lá embaixo.',
      op: [
        { t: 'Tentar de novo outro dia', fim: true },
        { t: 'Cuidar das queimaduras antes de tudo', fim: true }
      ]
    },
    caixa: {
      txt: [
        'Dentro do posto há uma mesa e quatro cadeiras, e nas cadeiras quatro esqueletos de uniforme, um de cada bandeira, vidrados pelo calor no meio de uma conversa. Em cima da mesa, uma caixa de ferro com quatro fechaduras, e as quatro chaves ainda nas mãos dos mortos.',
        'Dentro, uma folha de couro cozido com quatro selos derretidos. A letra é antiga, mas clara: "Por ordem dos Quatro Tronos. A guarnição da Vigília não deixa ninguém sair da cidade, e não deixa ninguém entrar para tirar alguém de lá. Quando o fogo apagar, a guarnição está dispensada."',
        'Embaixo, numa letra diferente, mais apertada, alguém acrescentou: "Quem for de Qal-Vitra e pedir o mar, que seja levado ao mar. O fogo não passa da água. Que os deuses, se houver algum, nos perdoem pelo resto." E embaixo disso, só um dos quatro selos: o de coral.'
      ],
      fx: [{ item: 'l_ordem_vigilia' }, { missao: 'l_m_vigilia', etapa: 2 }, { xp: 200 }],
      op: [
        { t: 'Subir com a ordem', fim: true },
        { t: 'Fechar os olhos dos quatro mortos, se der, antes de subir', fim: true }
      ]
    }
  }
});
C.acao('m2_vigilia', { t: 'Descer pela corda até o posto velho', cena: 'l_vigilia_posto', se: { missao: 'l_m_vigilia', etapa: 1 }, missao: 'l_m_vigilia', ico: 'porta' });

C.cena('l_vigilia_ordem', {
  t: 'O Que Diz a Ordem',
  nos: {
    ini: {
      txt: [
        'Os quatro sargentos leem a ordem no muro, um de cada vez, segurando a folha pelas bordas. Rask lê duas vezes e devolve: — Ordem escrita vale mais que ordem lembrada. Está aí. Quem pedir o mar, vai para o mar.',
        'Samir fica branco. — Essa última linha foi apagada de todas as cópias. Alguém nos Espelhos decidiu que ela não existia. Se ela sair daqui, os Espelhos mandam outra guarnição. E esta, eles esquecem inteira, com nomes e tudo.',
        'Ondina sorri pela primeira vez. — O mar aceita. — Faelan não diz nada. Chora, sem barulho, sem saber direito por quê.',
        'Lá embaixo, na encosta, a fila de queimados já está subindo de novo, de mãos erguidas.'
      ],
      op: [
        { t: 'Abrir o portão para os que pedirem o mar', ir: 'samir' },
        { t: 'Entregar a ordem a Samir, para os Espelhos decidirem', fx: [{ tira: 'l_ordem_vigilia' }, { ouro: 150 }, { rep: 'memoria', v: 1 }, { flag: 'l_vigilia_samir' }], ir: 'calada' },
        { t: 'Queimar a ordem e deixar a Vigília como sempre esteve', fx: [{ tira: 'l_ordem_vigilia' }, { trevas: 1, em: 'lider' }, { flag: 'l_vigilia_queimou' }], ir: 'calada' }
      ]
    },
    samir: {
      txt: 'Samir se põe diante da alavanca do portão com dois guardas dos Espelhos, de alabarda baixa. — Não posso deixar. Não por mim: pela guarnição inteira. Vocês vão embora amanhã. Nós ficamos aqui para sempre. — Rask hesita. Ondina e Faelan se colocam ao lado de {voces}.',
      op: [
        { t: 'Convencer Samir de que esquecer não protege ninguém', teste: { per: 'persuasao', cd: 16 }, ok: 'coluna', falha: 'briga' },
        { t: 'Tirar Samir da frente da alavanca', luta: { inim: [['reflexo', 1], ['l_vigia_quatro', 2]], ok: 'coluna', fuga: 'recuo' } },
        { t: 'Desistir e entregar a ordem a ele', fx: [{ tira: 'l_ordem_vigilia' }, { ouro: 150 }, { rep: 'memoria', v: 1 }, { flag: 'l_vigilia_samir' }], ir: 'calada' }
      ]
    },
    briga: {
      txt: 'Samir balança a cabeça, triste, e os guardas dos Espelhos avançam. No espelho de prata do escudo de um deles, o reflexo de {voces} chega um instante antes.',
      op: [
        { t: 'Lutar pela alavanca', luta: { inim: [['reflexo', 1], ['l_vigia_quatro', 2]], ok: 'coluna', fuga: 'recuo' } },
        { t: 'Baixar as armas e entregar a ordem', fx: [{ tira: 'l_ordem_vigilia' }, { ouro: 150 }, { rep: 'memoria', v: 1 }, { flag: 'l_vigilia_samir' }], ir: 'calada' }
      ]
    },
    recuo: {
      txt: 'O pátio da Vigília fica dividido em dois, com as bandeiras do mesmo mastro apontando armas umas para as outras. Ninguém dá o próximo passo. A fila de queimados, lá embaixo, espera.',
      op: [
        { t: 'Voltar a falar quando os ânimos esfriarem', fim: true },
        { t: 'Descer o morro e pensar', fim: true }
      ]
    },
    coluna: {
      txt: [
        'A alavanca range, e o portão da Vigília abre todo, pela primeira vez em trezentos anos. Os queimados param, sem acreditar, e depois passam, um por um, sem tocar em ninguém, deixando pegadas de vidro na cinza do pátio.',
        'Ondina guarda a ordem dentro da camisa. — Porto Cinza fica a sudoeste. Eles não sabem o caminho. Alguém precisa ir na frente. — A mulher de vidro e fogo para diante de {lider} e espera.'
      ],
      fx: [{ tira: 'l_ordem_vigilia' }, { missao: 'l_m_vigilia', etapa: 3 }, { flag: 'l_vigilia_aberta' }, { descobre: 'm2_porto_cinza' }],
      op: [
        { t: 'Guiar a coluna até Porto Cinza', fim: true },
        { t: 'Ir na frente para avisar o porto', fim: true }
      ]
    },
    calada: {
      txt: [
        'A ordem some, ou no bolso do escrivão, ou numa brasa do pátio, e a Vigília volta a ser o que sempre foi. Lá embaixo, as bestas disparam. Rask volta para o turno dele. Ondina não fala mais com {voces}.',
        'Faelan pergunta, uma hora depois, o que foi que vocês encontraram no posto velho. Ele já não lembra que vocês desceram.'
      ],
      extra: [{ se: { flag: 'l_vigilia_samir' }, txt: 'Samir paga com moedas de prata de Sahrim, contadas duas vezes, e pede, educadamente, que vocês não voltem.' }],
      fx: [{ missao: 'l_m_vigilia', fim: 'concluida' }, { xp: 450 }],
      op: [
        { t: 'Descer o morro sem olhar o portão', fim: true },
        { t: 'Ficar para ver a próxima fila subir', fim: true }
      ]
    }
  }
});
C.acao('m2_vigilia', { t: 'Mostrar a ordem aos quatro sargentos', cena: 'l_vigilia_ordem', se: { missao: 'l_m_vigilia', etapa: 2 }, missao: 'l_m_vigilia', ico: 'coroa' });

C.cena('l_vigilia_mar', {
  t: 'O Fogo Não Passa da Água',
  nos: {
    ini: {
      txt: [
        'A coluna de queimados chega a Porto Cinza no meio da noite, iluminando a estrada como uma procissão de tochas. Os pescadores acordam e saem das casas de pau com arpões e baldes. Na praia, a nata cinzenta da cinza no mar brilha laranja.',
        'Leonor Nata, a patroa do cais, se planta na frente do píer com os braços abertos. — Pelo cais não! Os barcos são de piche e madeira seca. Se um deles encostar, Porto Cinza queima inteira, e a gente não tem trezentos anos para esperar.'
      ],
      op: [
        { t: 'Levar a coluna pelas pedras da ponta, longe do cais', teste: { per: 'sobrevivencia', cd: 15 }, ok: 'mar', falha: 'cais' },
        { t: 'Pagar a Leonor para afastar os barcos do píer (40 po)', se: { ouro: 40 }, mostrar: 'Leonor quer 40 po', fx: [{ ouro: -40 }], ir: 'mar' },
        { t: 'Mandar a coluna entrar pelo cais mesmo', ir: 'cais' }
      ]
    },
    mar: {
      txt: [
        'Pelas pedras da ponta, um de cada vez, os queimados entram no mar. A água ferve em volta das pernas deles, depois da cintura, e o vapor sobe como uma parede branca contra a noite. Cada um que afunda até o peito escurece, como uma brasa jogada num balde. Não gritam. Alguns levantam as mãos.',
        'A mulher de vidro é a última. Com a água no pescoço, ela se vira e diz, com uma voz quase humana: — Nasira. Meu nome era Nasira. — E afunda.',
        'De manhã, o mar de Porto Cinza está cinzento até onde a vista alcança, e manso. Os pescadores dizem que nunca pegaram tanto peixe quanto na semana seguinte, e não querem saber por quê. Um mensageiro da Vigília traz uma bolsa: o pagamento de quatro guarnições, mandado por Rask.'
      ],
      fx: [{ missao: 'l_m_vigilia', fim: 'concluida' }, { xp: 800 }, { ouro: 120 }, { rep: 'povo', v: 1 }, { trevas: -1, em: 'todos' }, { flag: 'l_vigilia_fim_mar' }],
      op: [
        { t: 'Repetir o nome de Nasira em voz alta', fim: true },
        { t: 'Ficar na praia até o vapor sumir', fim: true }
      ]
    },
    cais: {
      txt: [
        'A coluna passa pelo cais, e o cais pega fogo. Dois barcos ardem até a linha da água, e os pescadores batem nos queimados com remos e arpões, que se incendeiam nas mãos deles. Mas os queimados não param, e não revidam. Chegam à ponta do píer e caem no mar, um depois do outro, apagando como velas.',
        'De manhã, Porto Cinza conta os barcos perdidos e as mãos queimadas. Leonor não cobra nada de {voces}. Só pede que nunca mais tragam ninguém. Um mensageiro da Vigília traz a bolsa que Rask mandou.'
      ],
      fx: [{ missao: 'l_m_vigilia', fim: 'concluida' }, { xp: 700 }, { ouro: 120 }, { rep: 'povo', v: -1 }, { flag: 'l_vigilia_fim_cais' }],
      op: [
        { t: 'Dar parte da bolsa a Leonor, pelos barcos', fx: [{ ouro: -60 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora antes que os pescadores mudem de ideia', fim: true }
      ]
    }
  }
});
C.acao('m2_porto_cinza', { t: 'Levar a coluna de queimados até o mar', cena: 'l_vigilia_mar', se: { missao: 'l_m_vigilia', etapa: 3 }, missao: 'l_m_vigilia', ico: 'caveira' });

/* ---------- A Vidraria ---------- */
C.pnj('l_vidraria_aurora', { n: 'Mestra Aurora Bisel', desc: 'Mestra vidreira de lábios cicatrizados de tanto soprar fogo de Qal-Vitra. Quebra todo espelho que grita.' });
C.pnj('l_vidraria_tariq', { n: 'Tariq Vel-Sahar', desc: 'Mercador de Sahrim que compra, a peso de prata, os espelhos que a Vidraria quer quebrar.' });

C.cena('l_vidraria', {
  t: 'O Espelho que Grita',
  nos: {
    ini: {
      txt: [
        'As oficinas da Vidraria são galpões abertos de um lado, cheios de fornos de barro onde o fogo de Qal-Vitra arde em potes, sem lenha. Os vidreiros sopram por canudos de ferro compridos, e o vidro sai laranja, pesado, e fica morno para sempre. Nas prateleiras esfriam copos, contas, lanternas e, nos fundos, espelhos grandes para as casas ricas de Sahrim.',
        'A mestra, Aurora Bisel, tem os lábios em cicatriz de tanto soprar aquele fogo. Está diante de um espelho recém-polido, com um martelo na mão. No espelho não aparece a oficina. Aparece uma rua em chamas, de noite, e um homem de avental no meio dela, gritando sem som, com as mãos na cabeça.',
        '— Regra da casa — diz Aurora. — Espelho que grita, se quebra e se enterra. Dá azar e dá pesadelo. — Mas um homem de Sahrim, de túnica clara e anéis de prata, segura o braço dela com delicadeza. É Tariq Vel-Sahar, mercador. — Trezentas peças, mestra. Os espelhos que gritam valem mais que todos os outros juntos. Há quem os colecione.',
        'O aprendiz de Aurora, um rapaz chamado Benjamim, olha para as trezentas peças como quem olha para comida. A mãe dele tem as pernas queimadas até o joelho. Ao fundo, alguém comenta que o fogo mais forte não é o da cidade: é o do Poço das Brasas, a leste, onde ninguém da Vidraria vai buscar.'
      ],
      fx: [{ flag: 'l_c_vidraria' }, { descobre: 'm2_poco_brasas' }],
      op: [
        { t: 'Ficar do lado da mestra: o espelho se quebra', ir: 'quebrado' },
        { t: 'Convencer Aurora a vender, com uma parte para o aprendiz', ir: 'vendido' },
        { t: 'Olhar dentro do espelho e tentar ouvir o grito', teste: { per: 'arcanismo', cd: 15 }, ok: 'visao', falha: 'queimado' },
        { t: 'Não se meter na regra da casa', fim: true }
      ]
    },
    quebrado: {
      txt: [
        'O martelo desce. O espelho se parte em mil pedaços que, por um instante, mostram mil vezes a mesma rua em chamas. Depois mostram só a oficina, o teto, os rostos suados.',
        'Tariq solta o braço da mestra e faz uma reverência perfeita, gelada. — Os Espelhos lembram de quem quebra espelho — diz, e vai embora. Benjamim varre os cacos para um balde, chorando de raiva, e Aurora põe a mão no ombro dele sem dizer nada.'
      ],
      fx: [{ rep: 'memoria', v: -1 }, { xp: 100 }, { flag: 'l_vidraria_quebrado' }],
      op: [
        { t: 'Ajudar a enterrar os cacos atrás da oficina', fim: true },
        { t: 'Deixar algumas moedas para a mãe do aprendiz', se: { ouro: 10 }, mostrar: 'Falta ouro', fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora antes que o mercador volte com amigos', fim: true }
      ]
    },
    vendido: {
      txt: [
        'Aurora larga o martelo devagar. — Que o pesadelo vá para Sahrim, então. Lá eles já estão acostumados. — Tariq conta as moedas numa mesa, sem pressa, e embrulha o espelho em sete camadas de pano escuro, como quem embrulha um bebê.',
        'Benjamim recebe a parte dele com as duas mãos. Uma parte do dinheiro sobra para {voces}, por terem ajudado a conta a fechar. Na saída, de dentro dos panos, dá para jurar que se ouve, muito baixo, alguém gritando um nome.'
      ],
      fx: [{ ouro: 40 }, { rep: 'memoria', v: 1 }, { flag: 'l_vidraria_vendido' }],
      op: [
        { t: 'Perguntar a Tariq quem coleciona espelhos que gritam', fim: true },
        { t: 'Não perguntar nada', fim: true }
      ]
    },
    visao: {
      txt: [
        'O vidro é morno sob a testa de {ator}. O grito não tem som, mas tem palavras, e as palavras entram pelos olhos: um padeiro da Rua dos Fornos, na véspera da festa, com os fornos todos acesos, gritando os nomes dos três filhos que estavam do outro lado da rua quando o fogo caiu do céu. Ele grita os nomes até a garganta virar vidro.',
        'O nome dele era Idris. Ninguém o diz em voz alta há trezentos anos.'
      ],
      fx: [{ xp: 150 }, { flag: 'l_vidraria_idris' }],
      op: [
        { t: 'Dizer o nome de Idris em voz alta e deixar a mestra quebrar o espelho', fx: [{ rep: 'igreja', v: 1 }, { rep: 'memoria', v: -1 }], fim: true },
        { t: 'Vender assim mesmo: Idris já esperou trezentos anos', fx: [{ ouro: 40 }, { rep: 'memoria', v: 1 }], fim: true },
        { t: 'Guardar o nome e deixar a decisão com a mestra', fim: true }
      ]
    },
    queimado: {
      txt: 'O espelho fica quente de repente, como uma panela, e o grito entra todo de uma vez, sem palavra nenhuma, só dor. {ator} cai para trás com o nariz sangrando e os ouvidos zumbindo. Aurora levanta o martelo de novo. Tariq não solta o braço dela.',
      fx: [{ dano: '2d6', t: 'psi', em: 'ator' }],
      op: [
        { t: 'Ficar do lado da mestra: o espelho se quebra', ir: 'quebrado' },
        { t: 'Deixar o mercador levar o espelho', ir: 'vendido' }
      ]
    }
  }
});
C.chegada('m2_vidraria', { cena: 'l_vidraria', uma: 1 });

/* ---------- Poço das Brasas ---------- */
C.pnj('l_poco_ilda', { n: 'Ilda Tição', desc: 'Carvoeira condenada ao Poço das Brasas por vender fogo eterno a uma aldeia que ia morrer de frio.' });

C.cena('l_poco_brasas', {
  t: 'Lá Embaixo Ninguém Morre',
  nos: {
    ini: {
      txt: [
        'O Poço das Brasas é um buraco redondo na rocha negra, largo como uma praça, cercado por estacas de ferro tortas de calor. Lá do fundo sobe uma luz alaranjada e um som que demora a fazer sentido: gente. Muita gente. Gritando, gemendo, às vezes cantando, há tanto tempo que as vozes se misturaram num zumbido só.',
        'Uma carroça para na beira do poço. Quatro guardas, um de cada bandeira, trazem uma mulher de mãos amarradas e o rosto coberto de fuligem. Um escrivão lê a sentença em voz alta, para ninguém: Ilda Tição, carvoeira, por furto de fogo imperial. Vendeu potes de brasa eterna a uma aldeia do norte que não tinha como pagar o preço dos impérios.',
        '— Era a minha mãe, no pote — grita Ilda. — Era a minha mãe! Eu tinha direito! — Os guardas a levam até a borda. Ninguém neste mundo é morto aqui. Só jogado.'
      ],
      fx: [{ flag: 'l_c_poco_brasas' }],
      op: [
        { t: 'Pedir para ver a sentença antes que joguem a mulher', teste: { per: 'investigacao', cd: 15 }, ok: 'sentenca', falha: 'empurrada' },
        { t: 'Atacar a escolta', luta: { inim: [['l_vigia_quatro', 2], ['juramentado', 1]], ok: 'livre', fuga: 'fuga' } },
        { t: 'Oferecer à escolta uma bolsa para Ilda cair mais tarde, sozinha (50 po)', se: { ouro: 50 }, mostrar: 'A escolta quer 50 po', fx: [{ ouro: -50 }], ir: 'livre' },
        { t: 'Assistir', ir: 'empurrada' }
      ]
    },
    sentenca: {
      txt: 'A sentença tem três selos derretidos: ferro, folha e espelho. Falta o quarto, o do coral. Pela lei da Vigília, condenação ao Poço só vale com os quatro tronos de acordo. A guarda do Coral olha para o papel, olha para a mulher e dá um passo para trás. — Eu não assino o que não li — diz.',
      fx: [{ xp: 100 }],
      op: [
        { t: 'Tomar Ilda sob a palavra de vocês até o quarto selo chegar', ir: 'livre' },
        { t: 'Deixar a escolta decidir', ir: 'empurrada' }
      ]
    },
    livre: {
      txt: [
        'Ilda esfrega os pulsos e cospe fuligem. — Vocês não sabem o que fizeram. Eu também não. — Depois, sentada na beira da estrada, conta o que sabe: do lado norte do poço há uma escada estreita, de degraus de ferro, que os carrascos dos quatro impérios usam para descer e buscar brasa de condenado. É o fogo mais forte que existe. Vai para as forjas dos imperadores.',
        '— Os condenados lá embaixo não morrem — ela diz. — Mas também não param de ser gente. Eles sabem de onde vem o fogo que esquenta os palácios.'
      ],
      extra: [{ se: { flag: 'l_carvoaria_segredo' }, txt: 'Do mesmo jeito que cada pote da Carvoaria leva alguém, cada forja de palácio leva um condenado. A conta é a mesma, só muda o preço.' }],
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { flag: 'l_poco_ilda' }],
      op: [
        { t: 'Mandar Ilda para longe do Cinzal', fim: true },
        { t: 'Perguntar onde fica a escada do lado norte', fim: true }
      ]
    },
    empurrada: {
      txt: [
        'Dois guardas seguram Ilda pelos braços, um terceiro pelos tornozelos, e eles a balançam uma vez, duas, como quem joga um saco. Ela não grita na descida. Grita quando chega lá embaixo, e não para.',
        'A carroça vai embora. Muito tempo depois, quando o grito já virou parte do zumbido, uma voz começa a cantar lá do fundo, baixinho, uma canção de carvoeiro.'
      ],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Ir embora sem olhar para baixo', fim: true },
        { t: 'Jogar uma corda, mesmo sabendo que ela vai queimar', fim: true },
        { t: 'Procurar a escada do lado norte', fim: true }
      ]
    },
    fuga: {
      txt: 'A escolta é mais dura do que parece, e o calor da borda tira o fôlego. Quando {voces} recua{m}, Ilda já não está mais na beira do poço.',
      fx: [{ rep: 'ferro', v: -1 }],
      op: [
        { t: 'Recuar pela estrada', fim: true },
        { t: 'Ficar ouvindo o fundo', fim: true }
      ]
    }
  }
});
C.chegada('m2_poco_brasas', { cena: 'l_poco_brasas', uma: 1 });

/* ---------- Mosteiro da Cinza Fria ---------- */
C.pnj('l_mosteiro_serafim', { n: 'Irmão Serafim Peneira', desc: 'Abade do Mosteiro da Cinza Fria. Peneira cinza há sessenta anos e dá um nome a cada pitada.' });
C.pnj('l_mosteiro_rahel', { n: 'Inspetora Rahel Vel-Amira', desc: 'Inspetora dos Espelhos. Veio buscar o livro de nomes dos monges, porque os mortos de Qal-Vitra não podem ter nome.' });

C.cena('l_mosteiro_cinza', {
  t: 'Uma Pitada, Um Nome',
  nos: {
    ini: {
      txt: [
        'O Mosteiro da Cinza Fria é baixo, de pedra cinzenta, cercado por um campo enorme de covinhas do tamanho de uma mão. Milhares. Cada uma tem um caco de telha espetado, com um nome escrito a carvão. Os monges andam entre elas de vassoura e peneira, recolhendo a cinza que o vento traz de Qal-Vitra, separando o que é osso, e enterrando uma pitada de cada vez.',
        'O abade, Irmão Serafim Peneira, explica que a cinza de cada morto deve ter um nome, senão não descansa. Como os nomes de Qal-Vitra foram apagados, os monges os inventam, um por pitada, e escrevem tudo num livro grosso de capa de couro. — Ainda não terminamos a primeira rua — diz, com uma alegria tranquila.',
        'No pátio, uma mulher de túnica de prata espera com dois guardas de escudo espelhado. É a Inspetora Rahel Vel-Amira, dos Espelhos. — Os mortos de Qal-Vitra não têm nome, por decreto. Inventar nome é lembrar. Lembrar é crime. Vim buscar o livro. Os cacos, vamos quebrar aqui mesmo.',
        'Os monges continuam varrendo. Não vão resistir. Serafim só olha para {voces}. A oeste, dizem os irmãos, fica o Campo dos Vidrados, de onde vem a maior parte da cinza.'
      ],
      fx: [{ flag: 'l_c_mosteiro_cinza' }, { descobre: 'm2_vidrados' }],
      op: [
        { t: 'Ficar entre a inspetora e o livro', teste: { per: 'intimidacao', cd: 15 }, ok: 'recua', falha: 'briga' },
        { t: 'Esconder o livro enquanto ela quebra os cacos', teste: { per: 'furtividade', cd: 14 }, ok: 'escondido', falha: 'briga' },
        { t: 'Entregar o livro: não é briga de vocês', ir: 'entregue' },
        { t: 'Entregar aos monges o pote com a voz que pede para apagar', se: { item: 'l_pote_brasa' }, ir: 'pote' }
      ]
    },
    pote: {
      txt: [
        'Serafim pega o pote de brasa com as duas mãos e o encosta no ouvido. Escuta um bom tempo. Depois o leva até o fundo do campo, cava uma cova mais funda que as outras e enterra o pote inteiro em cinza fria, sem quebrar o barro.',
        'Ele ajoelha e diz um nome, o primeiro que lhe vem, que é Hanna. A terra fica morna por um instante e depois esfria. A voz não pede mais nada.'
      ],
      fx: [{ tira: 'l_pote_brasa' }, { xp: 150 }, { trevas: -1, em: 'todos' }, { rep: 'igreja', v: 1 }, { flag: 'l_mosteiro_pote' }],
      op: [
        { t: 'Voltar ao pátio, onde a inspetora espera', ir: 'ini' },
        { t: 'Ir embora deixando os monges com a inspetora', fim: true }
      ]
    },
    recua: {
      txt: [
        'Rahel mede {voces} com os olhos, conta as armas e faz a conta que os Espelhos ensinam: o livro não vale uma briga que alguém pode lembrar depois. — Os monges vão morrer, e o livro vai ficar — ela diz. — Eu volto quando houver menos gente olhando.',
        'Serafim agradece com uma reverência e volta a varrer. Escreve, à noite, um nome novo no livro, para ninguém em especial, e mostra a {lider}: é o nome de um de vocês, para quando precisarem.'
      ],
      fx: [{ rep: 'igreja', v: 1 }, { rep: 'memoria', v: -1 }, { xp: 150 }, { flag: 'l_mosteiro_livro' }],
      op: [
        { t: 'Agradecer o nome', fim: true },
        { t: 'Pedir que escrevam o nome de alguém que vocês perderam', fim: true }
      ]
    },
    escondido: {
      txt: 'Enquanto a inspetora e os guardas quebram cacos de telha com os calcanhares, o livro passa de mão em mão até o fundo de um poço seco, enrolado num manto. Rahel procura, revira o mosteiro, não acha e vai embora, deixando o campo coberto de cacos partidos. Os monges recolhem cada pedaço. Os nomes estão todos no livro. Eles vão escrever de novo.',
      fx: [{ rep: 'igreja', v: 1 }, { xp: 150 }, { flag: 'l_mosteiro_livro' }],
      op: [
        { t: 'Ajudar a escrever os nomes nos cacos novos', fx: [{ dias: 1 }], fim: true },
        { t: 'Partir antes que a inspetora volte', fim: true }
      ]
    },
    briga: {
      txt: 'Rahel suspira e faz um gesto. Os dois guardas levantam os escudos espelhados, e de dentro do espelho de um deles sai alguém que tem o rosto de {ator} e um sorriso que {ator} nunca deu.',
      op: [
        { t: 'Lutar pelo livro', luta: { inim: [['reflexo', 1], ['l_vigia_quatro', 1]], ok: 'recua', fuga: 'entregue' } },
        { t: 'Entregar o livro e acabar com isso', ir: 'entregue' }
      ]
    },
    entregue: {
      txt: [
        'O livro passa para as mãos da inspetora. Ela o folheia, com um interesse que parece sincero, e depois arranca as páginas uma por uma e as dá ao fogo do pátio. Os guardas quebram os cacos de telha do campo, fileira por fileira, enquanto os monges varrem atrás deles.',
        'Serafim não chora. — Vamos começar de novo — diz. — Da primeira pitada.'
      ],
      fx: [{ rep: 'memoria', v: 1 }, { rep: 'igreja', v: -1 }, { trevas: 1, em: 'lider' }, { flag: 'l_mosteiro_queimado' }],
      op: [
        { t: 'Ficar e ajudar a varrer', fim: true },
        { t: 'Ir embora com a fumaça do livro na roupa', fim: true }
      ]
    }
  }
});
C.chegada('m2_mosteiro_cinza', { cena: 'l_mosteiro_cinza', uma: 1 });

/* ---------- Campo dos Vidrados ---------- */
C.pnj('l_vidrados_clemencia', { n: 'Vó Clemência', desc: 'Velha do Posto da Brasa que vem toda semana sentar ao lado de uma estátua de vidro que ela diz ser da família.' });
C.pnj('l_vidrados_teodoro', { n: 'Teodoro Lasca', desc: 'Chefe dos catadores que quebram as estátuas do Campo dos Vidrados para vender o vidro à Vidraria.' });

C.cena('l_vidrados', {
  t: 'A Mulher que Carrega o Velho',
  nos: {
    ini: {
      txt: [
        'O Campo dos Vidrados começa de repente, como uma multidão parada. Centenas de estátuas de vidro escuro, de tamanho de gente, todas viradas para o mesmo lado, para longe da cidade, no meio de uma corrida que parou. Uma velha com a saia levantada. Um cão no meio do pulo. Um homem de braços abertos, como quem pede para alguém esperar. Por dentro do vidro, dá para ver a forma dos ossos.',
        'Metade do campo já foi quebrada. Os catadores de Teodoro Lasca andam com marretas e carroças, e o vidro sai em pedaços, vendido a peso para a Vidraria. Hoje eles cercam a maior estátua que sobrou: uma mulher carregando um velho nas costas, inclinada para a frente, com um pé no ar.',
        'Sentada na base da estátua, de braços cruzados, está uma velha do Posto da Brasa, a Vó Clemência. — É a minha tataravó — diz, para ninguém e para todos. — E o pai dela. Eu venho aqui toda semana. Não vão quebrar.',
        'Teodoro limpa o suor da testa com o antebraço. — Vó, é o maior pedaço do campo. A Vidraria paga trinta peças por ele. Vai ficar aqui para quê? Ela não sente nada.'
      ],
      fx: [{ flag: 'l_c_vidrados' }],
      op: [
        { t: 'Comprar a estátua dos catadores (30 po)', se: { ouro: 30 }, mostrar: 'Teodoro quer 30 po', fx: [{ ouro: -30 }], ir: 'comprada' },
        { t: 'Convencer Teodoro de que quebrar essa estátua dá azar', teste: { per: 'enganacao', cd: 14 }, ok: 'azar', falha: 'martelo' },
        { t: 'Expulsar os catadores do campo', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'expulsos', fuga: 'martelo' } },
        { t: 'Deixar a conta dos catadores fechar', ir: 'martelo' }
      ]
    },
    comprada: {
      txt: 'Teodoro conta as moedas, dá de ombros e leva os catadores para outra estátua, mais adiante: um homem de braços abertos, que ninguém defende. Vó Clemência não agradece. Abre a sacola, tira um pano úmido e começa a limpar a cinza do rosto de vidro da tataravó, devagar, como quem lava uma criança.',
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }, { flag: 'l_vidrados_salva' }],
      op: [
        { t: 'Ajudar a limpar a estátua', fim: true },
        { t: 'Ir ver o homem de braços abertos antes da marreta', fim: true }
      ]
    },
    azar: {
      txt: [
        '{ator} fala baixo, de perto, com cara de quem sabe das coisas: quem quebra quem carrega alguém leva o peso para casa. Os catadores se entreolham. Em Cinzal, todo mundo tem queimadura, e ninguém quer peso a mais.',
        'Teodoro cospe na cinza. — Lenda de velha. — Mas manda a carroça para o outro lado do campo, e nenhum catador chega mais perto daquela estátua.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 125 }, { flag: 'l_vidrados_salva' }],
      op: [
        { t: 'Piscar para a Vó Clemência', fim: true },
        { t: 'Seguir viagem antes que Teodoro pense melhor', fim: true }
      ]
    },
    expulsos: {
      txt: 'Os catadores fogem pela encosta com as marretas e o que conseguiram carregar. Na fuga, uma carroça tomba e espalha pedaços de vidro escuro pelo chão, braços, mãos, um pedaço de rosto. Vó Clemência se levanta, olha os cacos e começa a recolher, um por um, como se pudesse montar alguém de novo.',
      fx: [{ rep: 'povo', v: 1 }, { flag: 'l_vidrados_salva' }],
      op: [
        { t: 'Ajudar a recolher os cacos', fim: true },
        { t: 'Ir embora antes que Teodoro volte com mais gente', fim: true }
      ]
    },
    martelo: {
      txt: [
        'Dois catadores tiram a velha da base da estátua, sem violência, como quem tira um gato de uma cadeira. A marreta desce três vezes. Na terceira, a mulher de vidro se parte na cintura, e o velho que ela carregava cai e se espalha em pedaços pela cinza. Por dentro, o vidro guardava ossos pretos e uma fuligem fina que o vento leva na hora.',
        'Vó Clemência não grita. Junta os pedaços menores na saia e vai embora a pé, na direção do Posto. Teodoro conta o vidro pela balança da carroça.'
      ],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Ir atrás da velha', fim: true },
        { t: 'Ficar olhando os catadores trabalharem', fim: true }
      ]
    }
  }
});
C.chegada('m2_vidrados', { cena: 'l_vidrados', uma: 1 });

/* ---------- Porto Cinza ---------- */
C.pnj('l_porto_leonor', { n: 'Leonor Nata', desc: 'Patroa do cais de Porto Cinza. Manda nas barcas pretas, inclusive na barca da última água.' });
C.pnj('l_porto_abel', { n: 'Abel Cinzeiro', desc: 'Catador do Posto da Brasa com queimadura demais. A irmã pagou para a barca da última água levá-lo antes que ele levante.' });

C.cena('l_porto_cinza', {
  t: 'A Barca da Última Água',
  nos: {
    ini: {
      txt: [
        'Porto Cinza é um amontoado de casas de pau sobre pedras pretas, numa enseada onde a cinza que o vento traz cai no mar e forma uma nata cinzenta, grossa, que não afunda nunca. Os barcos são pintados de preto. As redes saem cinzentas da água. Os pescadores têm a pele cinzenta também, e os olhos vermelhos de sal e de fuligem.',
        'À noite, no fim do cais, uma barca espera com a vela abaixada. É a barca da última água: as famílias do Posto da Brasa pagam para que os seus, quando têm queimadura demais e estão perto de levantar, sejam levados para o fundo, perto da gruta onde o mar não devolve nada. Leonor Nata, a patroa do cais, cobra caro e não pergunta nada.',
        'Hoje o embarque não vai bem. Um homem enrolado em panos, com dois terços do corpo em carne viva, agarra-se a um poste do cais. É Abel Cinzeiro, e ainda está lúcido. — Ainda sou eu! Eu ainda não levantei! — O barqueiro, filho de Leonor, puxa os braços dele. Uma mulher chora na ponta do cais, com uma criança no colo. — Se ele levantar no Posto, queima os meus filhos. Eu paguei. Eu paguei.',
        'A oeste, dizem os pescadores, fica o Campo dos Vidrados, e é dele que vem quase toda a cinza da enseada.'
      ],
      fx: [{ flag: 'l_c_porto_cinza' }, { descobre: 'm2_vidrados' }],
      op: [
        { t: 'Segurar o barqueiro e deixar Abel falar', ir: 'abel' },
        { t: 'Pagar a Leonor para Abel ficar no porto até o fim (20 po)', se: { ouro: 20 }, mostrar: 'Leonor quer 20 po', fx: [{ ouro: -20 }], ir: 'amanhecer' },
        { t: 'Deixar a barca levar Abel, como a família pagou', ir: 'barca' }
      ]
    },
    abel: {
      txt: [
        'Abel respira em pedaços. — Eu sei que vou levantar. Sei. Não sou burro. — Ele olha para a irmã. — Só não quero ir amarrado, no escuro, com uma pedra no pé. Quero ver o sol nascer na água. Uma vez. Depois façam o que precisa, e eu não vou reclamar.',
        'Leonor cruza os braços. — Amanhecer é hora de pesca. A barca não espera. — A irmã de Abel aperta a criança e olha para o chão.'
      ],
      op: [
        { t: 'Ficar com Abel até o amanhecer, e responder por ele', ir: 'amanhecer' },
        { t: 'Levá-lo à barca, com cuidado, e ir junto até o fundo', ir: 'barca' },
        { t: 'Pagar a Leonor pela espera (20 po)', se: { ouro: 20 }, mostrar: 'Leonor quer 20 po', fx: [{ ouro: -20 }], ir: 'amanhecer' }
      ]
    },
    amanhecer: {
      txt: [
        'Abel passa a noite sentado na ponta do cais, enrolado num cobertor emprestado, com {voces} em volta. Fala pouco. Conta do primeiro anel de ouro derretido que achou nas sarjetas de Qal-Vitra, e de como gastou tudo numa noite só. A irmã não se aproxima, mas também não vai embora.',
        'O sol nasce sobre a nata cinzenta e a deixa cor de cobre. Abel olha até o fim. Depois para de respirar, simples assim, de olhos abertos. Agora é preciso que ele não acorde.'
      ],
      fx: [{ xp: 150 }, { rep: 'povo', v: 1 }, { flag: 'l_porto_abel' }],
      op: [
        { t: 'Rezar por ele do jeito que souber, antes que esfrie', fx: [{ rep: 'igreja', v: 1 }], fim: true },
        { t: 'Fazer o que precisa ser feito, rápido, com uma lâmina', fim: true },
        { t: 'Entregar o corpo à barca, já em paz', fim: true }
      ]
    },
    barca: {
      txt: [
        'A barca solta do cais com Abel amarrado no fundo, ao lado de uma pedra furada. Por um tempo, dá para ouvi-lo chamando o nome da irmã, cada vez mais longe, por cima do barulho dos remos. Depois a névoa cinzenta engole a barca, e o som também.',
        'A irmã fica no cais até a barca voltar, vazia, no meio da manhã. Paga o resto a Leonor, contado em moedas de cobre, e vai embora com a criança.'
      ],
      op: [
        { t: 'Ir embora do porto', fim: true },
        { t: 'Perguntar a Leonor quantos a barca leva por mês', fim: true }
      ]
    }
  }
});
C.chegada('m2_porto_cinza', { cena: 'l_porto_cinza', uma: 1 });

/* ---------- Rumores do Cinzal ---------- */
C.rumor({ reg: 'cinzal', txt: 'Ao lado de Qal-Vitra há uma aldeia de carvoeiros que vende o único fogo que nunca apaga. As lareiras do norte vivem disso. Dizem que algumas brasas falam, e que os carvoeiros não escutam.', descobre: 'm2_carvoaria' });
C.rumor({ reg: 'cinzal', txt: 'Na Vigília dos Quatro, soldados de Ferro, da Seiva, dos Espelhos e do Coral servem juntos há trezentos anos, de frente para o fogo. Ninguém lá lembra mais o que a ordem manda.', descobre: 'm2_vigilia' });
C.rumor({ reg: ['cinzal', 'sahrim'], txt: 'Os espelhos de Sahrim são soprados numa vidraria do Cinzal, com fogo de Qal-Vitra. Os que saem gritando, a mestra quebra. Os que escapam do martelo valem uma fortuna em Sahrim.', descobre: 'm2_vidraria', se: { ou: [{ flag: 'l_c_vigilia' }, { flag: 'l_c_feira_nomes' }] } });
C.rumor({ reg: 'cinzal', txt: 'A leste da Vidraria há um poço onde os quatro impérios jogam os condenados que não querem enforcar nem afogar. Lá embaixo ninguém morre, e o fogo dos condenados vai para as forjas dos palácios.', descobre: 'm2_poco_brasas', se: { flag: 'l_c_vidraria' } });
C.rumor({ reg: 'cinzal', txt: 'Ao sul de Qal-Vitra, monges varrem a cinza da cidade há trezentos anos, e dão um nome a cada pitada. Os Espelhos não gostam nada disso.', descobre: 'm2_mosteiro_cinza' });
C.rumor({ reg: 'cinzal', txt: 'No Campo dos Vidrados, os que fugiram do fogo de Qal-Vitra viraram vidro no meio da corrida. Os catadores quebram as estátuas a marreta e vendem a peso.', descobre: 'm2_vidrados', se: { ou: [{ flag: 'l_c_mosteiro_cinza' }, { flag: 'l_c_porto_cinza' }] } });
C.rumor({ reg: ['cinzal', 'mares_cinzentas'], txt: 'Em Porto Cinza os barcos são pretos e o mar tem nata de cinza. À noite sai de lá a barca da última água, que leva os queimados do Posto da Brasa para o fundo antes que eles levantem.', descobre: 'm2_porto_cinza' });
