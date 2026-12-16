/* Crônicas de Vaelmor — lugares do mundo aberto, parte 7: Marés Cinzentas.
   Chegadas, rumores e a missão dos lugares m2_ das ilhas (js/mundo_2.js). Prefixo l_.
   Missão: l_m_pedreira (A Pedra com Nome), entre a Ilhota das Pedras Furadas e a Ilha das Viúvas. */
'use strict';
C.arquivo('lugares');

/* ---------- Criaturas e coisas das Marés ---------- */
C.monstro('l_coletor_mares', { n: 'Coletor das Marés', tipo: 'humanoide', nd: '4', ca: 15, pv: 68, m: [3, 1, 3, 0, 1, 1], res: ['frio', 'necro'], cimu: ['afogando'],
  multi: ['Gancho de Coral', 'Gancho de Coral'],
  ac: [{ n: 'Gancho de Coral', a: 6, d: '1d10+3', t: 'perf', c: ['contido', 1, 'for', 14] }, { n: 'Abraço do Fundo', sv: 'con', cd: 14, d: '3d6', t: 'frio', meia: 1, rec: 5 }],
  ouro: '3d10', desc: 'Servo da Imperatriz Afogada que leva as pedras e as crianças do Tributo. Tem coral crescendo na pele e água parada no fundo dos olhos.' });
C.monstro('l_carcereiro_coral', { n: 'Carcereiro do Coral', tipo: 'humanoide', nd: '3', ca: 15, pv: 52, m: [3, 1, 2, 0, 1, 0], res: ['frio'], multi: ['Gancho de Ferro', 'Gancho de Ferro'],
  ac: [{ n: 'Gancho de Ferro', a: 5, d: '1d8+3', t: 'perf', c: ['contido', 1, 'for', 13] }], ouro: '2d10',
  desc: 'Guarda dos navios-prisão do Coral. Anda com água pela cintura e não tem pressa de nada.' });
C.item('l_pedra_rachada', { n: 'Pedra com Nome', k: 'chave', $: 0, desc: 'Uma pedra furada do Tributo com um nome talhado fundo: Rosa, neta de Graciete. Por dentro corre uma veia de sal que racha em uma hora de água do mar.' });

C.pnj('l_tome', { n: 'Tomé Vazante', desc: 'Barqueiro de Porto Grilhão. O filho dele se afogou perto do Rochedo das Harpias, e as harpias cantam com a voz do menino.' });
C.pnj('l_bastiao', { n: 'Mestre Bastião Cinzel', desc: 'Mestre dos canteiros da Ilhota das Pedras Furadas. Talhou quatro mil pedras do Tributo sem saber de quem era nenhuma.' });
C.pnj('l_graciete', { n: 'Mãe Graciete Rede', desc: 'A mais velha da Ilha das Viúvas. Recusou-se a vender peixe ao Coral na última estação.' });
C.pnj('l_rosa', { n: 'Rosa', desc: 'Neta de Graciete, seis anos. Conta as gaivotas em voz alta e erra de propósito.' });
C.pnj('l_ondina', { n: 'Comandante Ondina Abrolho', desc: 'Comandante de um navio negro do Coral. Conta as pedras do Tributo como quem conta moedas.' });
C.pnj('l_abel', { n: 'Velho Abel Sargo', desc: 'Faroleiro do Farol de Ossos. Acende a luz verde toda noite para a esposa afogada, Lurdes, achar o caminho.' });
C.pnj('l_lourenco', { n: 'Lourenço Taina', desc: 'Mercador do Mercado das Jangadas. Vende perguntas a um afogado preso numa gaiola de rede.' });
C.pnj('l_marisa', { n: 'Marisa', desc: 'Vendedora de jangada. O afogado da gaiola de Lourenço é o pai dela.' });
C.pnj('l_eloi', { n: 'Elói Sargaço', desc: 'Pescador velho preso nos Cascos por esconder o neto do Tributo. A pena dele é até o mar perdoar.' });
C.pnj('l_nuno', { n: 'Carcereiro Nuno Lodo', desc: 'Carcereiro dos Cascos. Vende solturas a sessenta peças e diz que a maré não lê sentença.' });

/* ======================================================================
   Rochedo das Harpias
   ====================================================================== */
C.chegada('m2_harpias', { cena: 'l_harpias', uma: 1 });
C.cena('l_harpias', {
  t: 'O Canto do Rochedo',
  nos: {
    ini: {
      txt: [
        'O Rochedo das Harpias aparece como um dente branco no meio do mar cinzento, sujo de excremento até a ponta. Em volta, as aves voam em círculos largos e preguiçosos, grandes demais para ser aves. O barqueiro, Tomé Vazante, distribui bolotas de cera para os ouvidos e enfia as dele antes de todo mundo.',
        'O canto começa quando o barco passa da primeira pedra. Não é canto de pássaro. É uma voz de menino, clara, bem perto: — Pai, estou com frio. Pai, vem me buscar. Tomé arranca a cera dos ouvidos com as duas mãos e vira o leme para as rochas.'
      ],
      fx: [{ flag: 'l_c_harpias' }],
      op: [
        { t: 'Amarrar o barqueiro ao banco antes que ele vire o barco', teste: { per: 'atletismo', cd: 14 }, ok: 'amarrado', falha: 'rochas' },
        { t: 'Tirar a cera e escutar o canto até o fim', teste: { sv: 'sab', cd: 15, quem: 'todos' }, ok: 'escutou', falha: 'rochas', falhaFx: [{ dano: '2d6', t: 'psi' }] },
        { t: '[Bardo] Cantar mais alto que as harpias', se: { classe: 'bardo' }, ir: 'amarrado' }
      ]
    },
    amarrado: {
      txt: 'Tomé se debate contra as cordas e depois chora, de cabeça baixa, enquanto {voces} levam o barco até a única enseada do rochedo. As harpias percebem que o canto não funcionou. Param de cantar ao mesmo tempo e mergulham, com as garras na frente e a boca aberta, que é uma boca de mulher.',
      op: [
        { t: 'Lutar contra as harpias na enseada', luta: { inim: [['harpia', 4]], ok: 'pouso', fuga: 'volta' } },
        { t: 'Dar meia-volta com o barco', ir: 'volta' }
      ]
    },
    escutou: {
      txt: 'Quem aguenta escutar até o fim descobre que o canto tem palavras por baixo da voz roubada: nomes de navios, um atrás do outro, e o que cada um levava. Sal de Tamar. Vinho de Ferro. Prata. Uma caixa de ferro com o selo do Coral. As harpias cantam o que guardam lá em cima, como quem conta tesouro para dormir.',
      op: [
        { t: 'Desembarcar no rochedo e enfrentar as aves', luta: { inim: [['harpia', 3]], ok: 'pouso', fuga: 'volta' } },
        { t: 'Dar meia-volta com o barco', ir: 'volta' }
      ]
    },
    rochas: {
      txt: 'O barco bate na pedra e o casco abre como uma fruta. A água gelada entra pelas roupas, e o canto agora vem de todo lado, debaixo e de cima. As harpias descem para pegar o que caiu na água.',
      op: [
        { t: 'Lutar com água pela cintura', luta: { inim: [['harpia', 4]], ok: 'pouso' } },
        { t: 'Nadar de volta para o barco virado', fx: [{ dano: '2d6', t: 'cont', em: 'todos' }], ir: 'volta' }
      ]
    },
    pouso: {
      txt: [
        'No alto do rochedo, entre ninhos feitos de corda, tábua e cabelo, há ossos de todos os tamanhos e uma arca de navio arrombada, com moedas grudadas umas nas outras pelo sal. Mais acima, uma boca de caverna escura de onde sopra um vento morno.',
        'Tomé sobe atrás de {voces} sem ninguém pedir. Para diante de um ninho pequeno, com um gorro de lã vermelha no meio, e fica ali, sem chorar, sem falar.'
      ],
      fx: [{ ouro: 40 }, { xp: 200 }],
      op: [
        { t: 'Subir até a boca da caverna para olhar', fim: true },
        { t: 'Voltar ao barco com o que acharam', fim: true },
        { t: 'Deixar Tomé sozinho um tempo com o gorro', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    volta: {
      txt: 'O barco se afasta, e as harpias voltam aos círculos preguiçosos. Tomé põe a cera de volta nos ouvidos e rema sem olhar para trás. O canto ainda chega, fraco, por cima da água: — Pai. Pai.',
      op: [
        { t: 'Remar junto, em silêncio', fim: true },
        { t: 'Prometer a Tomé voltar ao rochedo', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Ilhota das Pedras Furadas — chegada e A Pedra com Nome
   ====================================================================== */
C.missao('l_m_pedreira', {
  n: 'A Pedra com Nome', tipo: 'secundaria', reg: 'mares_cinzentas', nv: 7, grupo: 'qualquer',
  desc: 'Pela primeira vez o Coral mandou talhar uma pedra do Tributo com um nome: Rosa, neta de Graciete, da Ilha das Viúvas.',
  etapas: ['Decidir com Mestre Bastião, na oficina da ilhota, como a pedra com nome vai ser talhada.', 'Estar na praia da Ilha das Viúvas na noite de lua nova, quando o Coletor vier.', 'Responder ao navio do Coral quando ele vier contar as pedras.']
});

C.chegada('m2_pedreira_furos', { cena: 'l_pedreira_furos', uma: 1 });
C.cena('l_pedreira_furos', {
  t: 'Quem Não Talha, Afunda',
  nos: {
    ini: {
      txt: [
        'A Ilhota das Pedras Furadas é uma rocha cinza sem árvore nem sombra, coberta por um pó fino que entra nos dentes. O barulho dos cinzéis não para. Em fileiras, ao longo da praia, esperam as pedras do Tributo: todas do mesmo tamanho, todas com um furo para a corda, todas com o peso certo para não deixar subir.',
        'Os canteiros são velhos e velhas cinzentos de pó dos pés à cabeça. Não há criança nenhuma na ilhota, nem brinquedo, nem berço. O mestre, Bastião Cinzel, tem as mãos tão grossas de calo que segura o cinzel como quem segura um dedo.',
        'Hoje o barco do Coletor das Marés deixou uma ordem na praia, presa por uma pedra. Bastião a mostra a {voces} sem dizer nada. Pela primeira vez em quatrocentos anos, a ordem traz um nome para ser talhado na pedra: "Rosa, neta de Graciete, Ilha das Viúvas."'
      ],
      extra: [{ se: { imp: 'veu', v: 'morto' }, txt: 'A Imperatriz Afogada está morta, mas o barco do Coletor continua vindo, lua após lua. Ninguém mandou parar, e ninguém teve coragem de perguntar se pode.' }],
      fx: [{ flag: 'l_c_pedreira_furos' }],
      op: [
        { t: 'Perguntar por que, desta vez, veio um nome', ir: 'nome' },
        { t: 'Oferecer ajuda a Bastião', fx: [{ missao: 'l_m_pedreira', etapa: 0 }], ir: 'aceito' },
        { t: 'Ir embora: o Tributo não é assunto de quem é de fora', fim: true }
      ]
    },
    nome: {
      txt: [
        '— Porque Graciete, a velha das Viúvas, se recusou a vender peixe ao Coral na última estação — diz Bastião. — E a Imperatriz aprendeu a escrever. — Ele vira o cinzel na mão. — Eu talhei quatro mil pedras. Nunca soube de quem era nenhuma. Era isso que deixava a gente dormir.',
        '— Quem não talha, afunda. É a lei da ilhota desde o primeiro furo. Se eu não talhar a pedra da menina, o Coletor amarra a pedra em mim.'
      ],
      op: [
        { t: 'Oferecer ajuda a Bastião', fx: [{ missao: 'l_m_pedreira', etapa: 0 }], ir: 'aceito' },
        { t: 'Dizer que lei é lei', ir: 'lei' }
      ]
    },
    aceito: {
      txt: 'Bastião olha para {voces} demoradamente, como quem mede uma pedra. — Pedra se talha de muitos jeitos — diz, enfim. — Venham amanhã à oficina. Hoje eu preciso pensar com as mãos. — Os outros canteiros voltam aos cinzéis, um pouco mais devagar.',
      op: [
        { t: 'Combinar de voltar à oficina', fim: true },
        { t: 'Perguntar quando é a próxima lua nova', fim: true }
      ]
    },
    lei: {
      txt: 'Bastião concorda com a cabeça, como quem já sabia. Pega a pedra crua, ajeita na bancada e encosta o cinzel na primeira letra. — Então vão embora antes que eu termine — diz, sem levantar os olhos. — Não quero ninguém olhando.',
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Ficar e olhar assim mesmo', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    }
  }
});
C.acao('m2_pedreira_furos', { t: 'Procurar Mestre Bastião na oficina', cena: 'l_pedreira_aceitar', missao: 'l_m_pedreira', ico: 'fala',
  se: [{ flag: 'l_c_pedreira_furos' }, { missao: 'l_m_pedreira', estado: 'nova' }] });
C.cena('l_pedreira_aceitar', {
  t: 'A Bancada de Bastião',
  nos: {
    ini: {
      txt: 'A pedra crua da ordem continua na bancada, intocada, com a folha do Coletor presa embaixo. Bastião não talhou. — Achei que vocês voltariam — diz. — Ou achei que ninguém voltaria e eu ia ter de decidir sozinho. As duas coisas.',
      op: [
        { t: 'Oferecer ajuda a Bastião', fx: [{ missao: 'l_m_pedreira', etapa: 0 }], fim: true },
        { t: 'Dizer que não podem ajudar', fim: true }
      ]
    }
  }
});

C.acao('m2_pedreira_furos', { t: 'Ir à oficina decidir a pedra com nome', cena: 'l_pedreira_talho', missao: 'l_m_pedreira', ico: 'mao', se: { missao: 'l_m_pedreira', etapa: 0 } });
C.cena('l_pedreira_talho', {
  t: 'Pedra se Talha de Muitos Jeitos',
  nos: {
    ini: {
      txt: [
        'A oficina de Bastião é um telheiro aberto para o mar, com uma bancada de pedra e ferramentas penduradas por tamanho. A pedra crua da ordem está no meio. Bastião passa a mão nela como quem passa a mão num bicho.',
        '— Há uma rocha aqui na ilhota com veias de sal por dentro — diz. — Talhada do jeito certo, aguenta na praia e racha depois de uma hora de água do mar. Se o talho ficar mal feito, o Coletor vê na hora. Ou a gente talha a pedra inteira, honesta, e alguém desce atrás da corda com uma faca. Ou ninguém talha nada, e se espera o Coletor na praia.'
      ],
      op: [
        { t: 'Talhar com Bastião a pedra da veia de sal', teste: { per: 'natureza', cd: 14 }, ok: 'rachada', falha: 'mal' },
        { t: 'Talhar a pedra inteira e preparar uma faca para a corda', ir: 'corda' },
        { t: 'Pedir que ninguém talhe nada e enfrentar o Coletor na praia', ir: 'recusa' }
      ]
    },
    rachada: {
      txt: 'O cinzel de Bastião segue a linha que {ator} aponta na pedra, devagar, por uma tarde inteira. O nome sai fundo e bonito, mais bonito que qualquer letra que a ilhota já fez: Rosa, neta de Graciete. Por dentro, invisível, a veia de sal espera a água. — Uma hora — diz Bastião. — Depois ela solta.',
      fx: [{ item: 'l_pedra_rachada' }, { flag: 'l_pedreira_rachada' }, { xp: 150 }, { missao: 'l_m_pedreira', etapa: 1 }],
      op: [
        { t: 'Levar a pedra para a Ilha das Viúvas antes da lua nova', fim: true },
        { t: 'Ficar olhando o nome até o pó assentar', fim: true }
      ]
    },
    mal: {
      txt: 'A pedra estala na bancada, e uma rachadura fina aparece do lado do furo, à vista de qualquer um. Bastião suspira. — Assim o Coletor vê. Ele não sabe ler, mas sabe pedra. — Há outro bloco da mesma rocha atrás do telheiro, menor e mais difícil.',
      op: [
        { t: 'Tentar de novo com o bloco menor', teste: { per: 'natureza', cd: 13 }, ok: 'rachada', falha: 'corda' },
        { t: 'Desistir da pedra falsa e preparar uma faca para a corda', ir: 'corda' }
      ]
    },
    corda: {
      txt: 'Bastião talha a pedra inteira, honesta, com o nome fundo. Depois tira da parede um cinzel estreito, de fio de navalha, e o entrega a {lider}. — A corda é de cânhamo do Coral. Dura. Debaixo da água, mais dura ainda. Quem descer vai ter o tempo de um fôlego.',
      fx: [{ flag: 'l_pedreira_corda' }, { missao: 'l_m_pedreira', etapa: 1 }],
      op: [
        { t: 'Guardar o cinzel e partir para as Viúvas', fim: true },
        { t: 'Treinar o mergulho na enseada da ilhota', fx: [{ dano: '1d6', t: 'frio', em: 'todos' }], fim: true }
      ]
    },
    recusa: {
      txt: [
        'Os canteiros se juntam em volta do telheiro quando ouvem. Uma velha, Inês Pó, diz o que todos pensam: — Se a pedra não for, o Coletor leva um de nós no lugar. É a lei.',
        'Bastião bate o cinzel na bancada uma vez, para calar todo mundo. — Então que seja eu, se der errado. Mas não vai dar. — Ele pendura o cinzel na parede, com cuidado, como quem pendura a última coisa.'
      ],
      fx: [{ flag: 'l_pedreira_recusa' }, { missao: 'l_m_pedreira', etapa: 1 }],
      op: [
        { t: 'Prometer a Bastião que não vai dar errado', fim: true },
        { t: 'Partir para as Viúvas sem prometer nada', fim: true }
      ]
    }
  }
});

C.acao('m2_viuvas', { t: 'Esperar a lua nova na praia das Viúvas', cena: 'l_pedreira_lua', missao: 'l_m_pedreira', ico: 'caveira', se: { missao: 'l_m_pedreira', etapa: 1 } });
C.cena('l_pedreira_lua', {
  t: 'A Noite da Lua Nova',
  nos: {
    ini: {
      txt: [
        'Na noite sem lua, as viúvas descem à praia com lanternas tapadas e ficam em fila, em silêncio, como em todo Tributo. Mãe Graciete segura Rosa pela mão. A menina conta as gaivotas que não se veem e erra de propósito, para a avó corrigir.',
        'O barco do Coletor encosta sem barulho. Dois afogados remam. O Coletor das Marés desce na água rasa, alto, de pele crescida de coral, e lê o nome na pedra passando o dedo nas letras. Depois estende a mão para a menina.'
      ],
      extra: [
        { se: { flag: 'l_pedreira_rachada' }, txt: 'A pedra que ele segura é a de Bastião, com a veia de sal por dentro. Uma hora de água. Depois ela solta.' },
        { se: { flag: 'l_pedreira_corda' }, txt: 'O cinzel de fio de navalha pesa no cinto de {lider}. A corda é de cânhamo do Coral. Haverá o tempo de um fôlego.' },
        { se: { flag: 'l_pedreira_recusa' }, txt: 'O Coletor segura uma pedra qualquer, sem nome, tirada do próprio barco. Ele não precisa da ilhota para isso. Nunca precisou.' }
      ],
      op: [
        { t: 'Atacar o Coletor antes que a corda seja amarrada', luta: { inim: [['l_coletor_mares', 1], ['afogado', 2]], ok: 'salva' } },
        { t: 'Esperar a pedra rachar e mergulhar atrás da menina', se: { flag: 'l_pedreira_rachada' }, mostrar: 'Seria preciso uma pedra que rache.', teste: { per: 'atletismo', cd: 14, quem: 'melhor' }, ok: 'salva', falha: 'fundo', falhaFx: [{ dano: '2d6', t: 'cont' }] },
        { t: 'Mergulhar com o cinzel para cortar a corda', se: { flag: 'l_pedreira_corda' }, mostrar: 'Seria preciso uma lâmina para a corda.', teste: { per: 'atletismo', cd: 16, quem: 'melhor' }, ok: 'salva', falha: 'fundo', falhaFx: [{ dano: '3d6', t: 'cont' }] },
        { t: 'Ficar parado e deixar o Tributo seguir', ir: 'entregue' }
      ]
    },
    salva: {
      txt: [
        'Rosa sobe tossindo, viva, agarrada ao pescoço de {ator}, com a boca cheia de água salgada e os olhos enormes. As viúvas a enrolam em três xales ao mesmo tempo e somem com ela pela praia antes que alguém diga qualquer coisa.',
        'Graciete fica. Olha para o mar, depois para {voces}. — Agora eles vêm contar as pedras — diz. — Eles sempre contam.'
      ],
      fx: [{ xp: 400 }, { missao: 'l_m_pedreira', etapa: 2 }],
      op: [
        { t: 'Esperar o navio do Coral na praia', fim: true },
        { t: 'Ficar de vigia até o amanhecer', fim: true }
      ]
    },
    fundo: {
      txt: 'Quando {voces} sobem pela última vez, a água está lisa e preta, sem corda, sem nada. As lanternas da praia se apagam uma a uma. Graciete não chora: na Ilha das Viúvas ninguém chora de noite, para o mar não ouvir. — Vocês tentaram — diz. — O mar não aceita tentativa.',
      fx: [{ missao: 'l_m_pedreira', fim: 'falhou' }],
      op: [
        { t: 'Sentar na areia ao lado dela', fim: true },
        { t: 'Ir embora da ilha antes do sol', fim: true }
      ]
    },
    entregue: {
      txt: 'Vocês olham para o outro lado, como as viúvas olham. Quando olham de volta, há só a corda esticada entrando no mar, e depois nem ela. O barco do Coletor vai embora sem pressa. Graciete passa por {voces} de volta para casa e não diz nada, e o nada pesa mais que qualquer coisa que ela pudesse dizer.',
      fx: [{ trevas: 1, em: 'todos' }, { missao: 'l_m_pedreira', fim: 'falhou' }],
      op: [
        { t: 'Ir embora da ilha', fim: true },
        { t: 'Ficar na praia até o amanhecer', fim: true }
      ]
    }
  }
});

C.acao('m2_viuvas', { t: 'Receber o navio do Coral', cena: 'l_pedreira_navio', missao: 'l_m_pedreira', ico: 'luta', se: { missao: 'l_m_pedreira', etapa: 2 } });
C.cena('l_pedreira_navio', {
  t: 'A Conta das Pedras',
  nos: {
    ini: {
      txt: [
        'De manhã, um navio negro de coral ancora diante da Ilha das Viúvas. Desce um bote com seis marinheiros de pele cinzenta e uma mulher de casaco de escamas, a Comandante Ondina Abrolho, que traz um livro debaixo do braço. Ela abre o livro na areia, sobre um tambor.',
        '— Uma pedra com nome foi entregue ontem — lê. — A pedra voltou. O nome, não. — Levanta os olhos. — Quem responde?',
        'Antes que alguém fale, um bote pequeno encosta na praia. É Bastião, coberto de pó, vindo da ilhota. — Eu talhei mal — diz à comandante, calmo. — A culpa é do canteiro.'
      ],
      op: [
        { t: 'Deixar Bastião assumir a culpa', ir: 'bastiao' },
        { t: 'Assumir a culpa diante da comandante', ir: 'culpa' },
        { t: 'Dizer que a corda partiu e a menina foi para o fundo, como devia', teste: { per: 'enganacao', cd: 16 }, ok: 'enganada', falha: 'culpa' },
        { t: 'Atacar os marinheiros do Coral na praia', luta: { inim: [['sahuagin', 4], ['afogado_real', 1]], ok: 'vitoria' } }
      ]
    },
    culpa: {
      txt: 'Ondina ri, um riso curto, sem dentes à mostra. — Forasteiros. Sempre acham que podem pagar a conta dos outros. — Ela fecha o livro. — Pode. Do jeito que se paga aqui. — Os marinheiros sobem a praia, e o que vem atrás deles, saindo da água, não é marinheiro.',
      op: [
        { t: 'Lutar na beira do mar', luta: { inim: [['sahuagin', 4], ['afogado_real', 1]], ok: 'vitoria' } },
        { t: 'Recuar e deixar Bastião ir no lugar', ir: 'bastiao' }
      ]
    },
    vitoria: {
      txt: [
        'O bote volta ao navio com menos gente do que veio. Ondina, de pé na proa, anota alguma coisa no livro e não olha para trás. O navio negro levanta âncora antes do meio-dia. — O Coral não esquece — grita alguém do convés. As viúvas respondem cuspindo na água, todas juntas.',
        'Na areia, entre os mortos que o mar ainda não pegou de volta, fica um tridente de coral polido, com pontas que não enferrujam. Graciete o entrega a {lider} sem cerimônia. Rosa, escondida atrás da avó, conta os marinheiros caídos e erra de propósito.'
      ],
      fx: [{ item: 'tridente_mares' }, { xp: 900 }, { ouro: 120 }, { rep: 'veu', v: -2 }, { rep: 'povo', v: 2 }, { flag: 'l_pedreira_vitoria' }, { missao: 'l_m_pedreira', fim: 'concluida' }],
      op: [
        { t: 'Levar Bastião de volta à ilhota', fim: true },
        { t: 'Ficar na ilha mais um dia, de vigia', fx: [{ dias: 1 }], fim: true }
      ]
    },
    enganada: {
      txt: 'Ondina ouve {ator} até o fim, olhando a pedra rachada que o mar devolveu na praia. Depois escreve no livro, com letra miúda: "Tributo pago. Corda podre. Trocar o fornecedor de corda." Fecha o livro e volta ao bote sem se despedir. Graciete espera o navio sumir no horizonte para dar a {voces} as economias da ilha, num saco de pano que cheira a peixe.',
      fx: [{ xp: 800 }, { ouro: 80 }, { rep: 'povo', v: 2 }, { flag: 'l_pedreira_enganada' }, { missao: 'l_m_pedreira', fim: 'concluida' }],
      op: [
        { t: 'Aceitar o saco de pano', fim: true },
        { t: 'Devolver metade para as viúvas', fx: [{ ouro: -40 }, { trevas: -1, em: 'lider' }], fim: true }
      ]
    },
    bastiao: {
      txt: [
        'Bastião sobe no bote do Coral sozinho, sem ninguém empurrar. Leva o cinzel no cinto, por hábito. Antes de o bote sair, ele olha para a ilhota cinzenta do outro lado do estreito e diz, para ninguém: — Quatro mil e uma.',
        'O navio negro some no horizonte antes do meio-dia. Rosa está viva, escondida numa casa de rede. Na ilhota, os canteiros param os cinzéis pela primeira vez em quatrocentos anos, uma tarde inteira.'
      ],
      fx: [{ trevas: 1, em: 'lider' }, { xp: 600 }, { rep: 'povo', v: 1 }, { flag: 'l_pedreira_bastiao' }, { missao: 'l_m_pedreira', fim: 'concluida' }],
      op: [
        { t: 'Ir até a ilhota contar aos canteiros', fim: true },
        { t: 'Ficar na praia até não ver mais o navio', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Ilha das Viúvas
   ====================================================================== */
C.chegada('m2_viuvas', { cena: 'l_viuvas', uma: 1 });
C.cena('l_viuvas', {
  t: 'O Que o Mar Traz',
  nos: {
    ini: {
      txt: [
        'A Ilha das Viúvas é uma lombada de pedra e capim com um cais torto e uma aldeia de casas baixas de pedra seca. Por toda parte há redes estendidas, e mulheres de todas as idades consertando redes, com agulhas de osso, sem conversa. Do outro lado do estreito, ao norte, sobe o pó cinzento da ilhota onde se talham as pedras do Tributo.',
        'Hoje a praia está cheia. Na areia, amarrado pelos pulsos, está um homem que o mar trouxe vivo de madrugada: um remador do Coral, com a tatuagem de coral negro no pescoço que marca quem rema os barcos do Tributo. Ele levou crianças desta ilha até as pedras. Ele sabe disso, e as viúvas também.',
        'A mais velha, Mãe Graciete Rede, explica a {voces} o costume sem levantar a voz. — O que o mar traz, o mar leva de volta. Ao pôr do sol ele vai para a água, amarrado como chegou. — O homem chora e diz que remava porque o Coral tem a mãe dele presa. Graciete dá de ombros. — Todos eles têm uma mãe presa.'
      ],
      fx: [{ flag: 'l_c_viuvas' }, { descobre: 'm2_pedreira_furos' }],
      op: [
        { t: 'Pedir às viúvas que poupem o homem', teste: { per: 'persuasao', cd: 15 }, ok: 'poupado', falha: 'costume' },
        { t: 'Interrogar o remador antes do pôr do sol', ir: 'interroga' },
        { t: 'Ajudar as viúvas a levar o homem para a água', fx: [{ trevas: 1, em: 'escolher' }], ir: 'costume' },
        { t: 'Propor entregar o homem ao próximo barco do Coral, em troca de recompensa', ir: 'entregue' }
      ]
    },
    interroga: {
      txt: [
        'O remador fala depressa, como quem paga com palavras. O Coral cobra o Tributo de cada ilha pela lista do Palácio, e a lista é feita pelos patrões das próprias ilhas. Agora a Imperatriz mandou pôr nomes nas pedras, para as ilhas que desobedecem. As pedras vêm da ilhota ao norte, talhadas pelos canteiros.',
        '— Eu nunca escolhi ninguém — diz. — Eu só remava. — Graciete, atrás de {voces}, ri baixinho, um riso feio.'
      ],
      fx: [{ flag: 'l_viuvas_sabe' }],
      op: [
        { t: 'Pedir às viúvas que poupem o homem', teste: { per: 'persuasao', cd: 14 }, ok: 'poupado', falha: 'costume' },
        { t: 'Deixar o costume seguir', ir: 'costume' }
      ]
    },
    poupado: {
      txt: [
        'Graciete escuta {ator} até o fim e depois conversa com as outras, na língua de gestos que as mulheres de rede usam para não espantar peixe. Decidem: o homem fica. Fica para sempre, consertando redes com elas, e nunca mais põe o pé num barco. Se puser, o mar leva.',
        'O remador beija a areia. As viúvas cortam as cordas dos pulsos dele e lhe entregam uma agulha de osso. Ninguém sorri.'
      ],
      fx: [{ xp: 150 }, { rep: 'povo', v: 1 }, { flag: 'l_viuvas_poupado' }],
      op: [
        { t: 'Ver o homem dar o primeiro ponto numa rede', fim: true },
        { t: 'Perguntar a Graciete se ela acha que foi justo', fim: true }
      ]
    },
    costume: {
      txt: [
        'Ao pôr do sol, as viúvas enrolam o homem numa rede velha, com pedras comuns amarradas nas pontas, e o levam num bote até a água funda. Não cantam. Não rezam. Quando o bote volta, volta vazio, e a rede não volta.',
        '— O mar não devolveu nenhum dos nossos — diz Graciete. — A gente devolve os dele.'
      ],
      op: [
        { t: 'Ficar na praia até o bote voltar', fim: true },
        { t: 'Ir para a Rede Vazia e pedir alguma coisa forte', fim: true }
      ]
    },
    entregue: {
      txt: 'As viúvas ouvem a proposta em silêncio. Graciete pensa por um tempo e diz que sim, porque o Coral paga em peixe e em paz, e a ilha precisa das duas coisas. No dia seguinte um barco do Coral leva o remador e deixa quarenta peças na areia. Depois disso, nenhuma mulher da ilha olha {voces} nos olhos.',
      fx: [{ ouro: 40 }, { rep: 'veu', v: 1 }, { rep: 'povo', v: -2 }, { trevas: 1, em: 'lider' }, { flag: 'l_viuvas_entregue' }],
      op: [
        { t: 'Pegar as moedas da areia', fim: true },
        { t: 'Deixar as moedas para as viúvas e ir embora', fx: [{ ouro: -40 }], fim: true }
      ]
    }
  }
});

/* ======================================================================
   Farol de Ossos
   ====================================================================== */
C.chegada('m2_farol_ossos', { cena: 'l_farol_ossos', uma: 1 });
C.cena('l_farol_ossos', {
  t: 'A Luz Verde',
  nos: {
    ini: {
      txt: [
        'O Farol de Ossos é feito de costelas de baleia fincadas na rocha e amarradas no alto com corda de cabelo trançado. No topo, numa bacia de ferro, queima um fogo verde e frio que não aquece a mão. O faroleiro, o Velho Abel Sargo, mantém o fogo aceso com óleo de baleia e uma paciência de quarenta anos.',
        '— Lurdes, minha mulher, afogou-se no ano do naufrágio grande — diz, servindo caldo de peixe. — O fogo verde é para ela achar o caminho de casa. Para eles todos.',
        'Ao entardecer, um barco de pescadores do Porto dos Ossos encosta na rocha. Desce o Patrão Joaquim Rombo com quatro homens de machado. — Os afogados sobem as pedras atrás dessa luz e andam por cima da água até o Porto. Batem nas portas à noite. Ontem uma família abriu. Hoje a luz apaga, velho, com você ou sem você.'
      ],
      fx: [{ flag: 'l_c_farol_ossos' }],
      op: [
        { t: 'Ficar do lado do faroleiro', ir: 'noite' },
        { t: 'Ajudar os pescadores a apagar o farol', ir: 'apagar' },
        { t: 'Ler as marcas gravadas nas costelas do farol', teste: { per: 'religiao', cd: 15 }, ok: 'caminho', falha: 'noite' }
      ]
    },
    noite: {
      txt: 'Os pescadores hesitam diante de {voces}, e a noite cai enquanto hesitam. O fogo verde sobe. Da água, em volta da rocha, começam a sair mãos, depois cabeças, depois corpos inteiros, escorrendo, de olhos abertos na direção da luz. Joaquim recua com o machado na frente do peito.',
      op: [
        { t: 'Lutar contra os afogados nas pedras', luta: { inim: [['afogado', 3]], ok: 'amanhecer' } },
        { t: 'Deixar os afogados passarem pela rocha sem lutar', ir: 'passam' }
      ]
    },
    passam: {
      txt: [
        'Os afogados passam entre {voces} pingando, sem atacar, como gente que passa numa rua cheia. Uma mulher para diante de Abel. Tem algas no cabelo e um anel de cobre no dedo inchado. Encosta a mão molhada no rosto do velho, por um instante, e segue andando sobre a água, na direção do Porto.',
        '— Ela vem toda noite — diz Abel. — Nunca chega em casa. A casa não existe mais. Derrubaram para fazer o cais novo. — Os pescadores estão brancos como os mortos.'
      ],
      op: [
        { t: 'Dizer aos pescadores que os mortos não querem mal', teste: { per: 'persuasao', cd: 14 }, ok: 'acordo', falha: 'apagar' },
        { t: 'Ajudar a apagar o farol, agora que todos viram', ir: 'apagar' }
      ]
    },
    apagar: {
      txt: 'Os machados derrubam a bacia de ferro, e o fogo verde rola pelas pedras e se apaga no mar com um chiado longo. Abel não luta. Senta numa costela caída e chora como criança, de boca aberta. Naquela noite nenhum afogado sobe a rocha. Nem Lurdes.',
      fx: [{ xp: 150 }, { rep: 'povo', v: 1 }, { flag: 'l_farol_ossos_apagado' }],
      op: [
        { t: 'Ficar com Abel até o amanhecer', fim: true },
        { t: 'Voltar no barco dos pescadores', fim: true }
      ]
    },
    amanhecer: {
      txt: 'Ao amanhecer, os afogados que caíram nas pedras já foram puxados de volta pela maré, e não há o que enterrar. Os pescadores vão embora sem apagar nada, porque viram o que viram e não querem ver de novo. Abel reacende a bacia antes do meio-dia. — Ela volta hoje — diz. — Talvez hoje ela chegue.',
      fx: [{ xp: 200 }, { flag: 'l_farol_ossos_defendido' }],
      op: [
        { t: 'Ir embora deixando a luz acesa', fim: true },
        { t: 'Avisar o Porto dos Ossos que tranquem as portas à noite', fim: true }
      ]
    },
    caminho: {
      txt: [
        'As costelas mais antigas têm marcas talhadas a faca, de um faroleiro de antes de Abel. {ator} as lê devagar: o fogo verde chama para casa; o fogo queimado com sal e cinza chama para baixo, para o fundo, para o descanso. Quem acendeu primeiro queria que os mortos voltassem. Alguém depois escreveu embaixo, com letra pior: "Não voltam. Só andam."',
        'Abel escuta com o caldo esfriando na mão. — Se eu queimar sal, ela desce e não sobe mais — diz. — Eu nunca mais vejo Lurdes.'
      ],
      op: [
        { t: 'Convencer Abel a queimar sal na luz', teste: { per: 'persuasao', cd: 13 }, ok: 'descanso', falha: 'noite' },
        { t: 'Deixar a escolha com ele e esperar a noite', ir: 'noite' }
      ]
    },
    descanso: {
      txt: [
        'Abel joga na bacia um punhado de sal grosso e outro de cinza, e o fogo fica de uma cor sem nome, entre o cinza e o azul. Quando a noite cai, os afogados sobem as pedras como sempre, param, olham para a luz nova e se viram. Descem de volta para a água, devagar, um por um, como quem entra em casa.',
        'Lurdes desce por último. Antes de afundar, levanta a mão. Abel levanta a dele. Os pescadores tiram o chapéu, todos, sem ninguém mandar.'
      ],
      fx: [{ xp: 300 }, { rep: 'igreja', v: 1 }, { rep: 'povo', v: 1 }, { trevas: -1, em: 'escolher' }, { flag: 'l_farol_ossos_descanso' }],
      op: [
        { t: 'Ficar com Abel até a luz se apagar sozinha', fim: true },
        { t: 'Voltar no barco dos pescadores, em silêncio', fim: true }
      ]
    },
    acordo: {
      txt: 'Joaquim cospe na água, pensa, e acaba concordando: a luz fica, e o Porto tranca as portas e deixa um prato de peixe na soleira, por educação. Abel aperta a mão de cada pescador. Ninguém sabe se o acordo vai durar uma lua ou cem.',
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { flag: 'l_farol_ossos_acordo' }],
      op: [
        { t: 'Voltar com os pescadores para o Porto', fim: true },
        { t: 'Ficar uma noite no farol, para ver', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Mercado das Jangadas
   ====================================================================== */
C.chegada('m2_jangadas', { cena: 'l_jangadas', uma: 1 });
C.cena('l_jangadas', {
  t: 'O Afogado que Fala',
  nos: {
    ini: {
      txt: [
        'O Mercado das Jangadas sobe e desce com a onda: cem jangadas amarradas umas às outras, com passarelas de tábua entre elas, ancoradas num baixio à vista do Palácio Afogado, que daqui parece uma mão de coral negro saindo do mar. Vende-se madeira de naufrágio, anéis, botas boas, garrafas lacradas e pão que cheira a sal.',
        'Na jangada maior, o mercador Lourenço Taina mantém uma gaiola de rede dentro da água, e dentro da gaiola um afogado, inchado e paciente, com o queixo para fora. — Uma peça, uma pergunta — anuncia Lourenço. — Morto não mente: não tem mais nada a perder. — Ele aponta o sul. — Já me disse onde ficam os Cascos, a prisão do Coral, e quantos lá dentro ainda respiram.',
        'Numa jangada pequena ao lado, uma moça de pés descalços, Marisa, olha para a gaiola o tempo todo. O afogado é o pai dela, o capitão Aurélio Mareta. Ela quer comprá-lo para dar a ele um enterro de pedra no fundo, onde ele fique. Lourenço pede quarenta peças. Ela tem doze.'
      ],
      fx: [{ flag: 'l_c_jangadas' }, { descobre: 'm2_cascos' }],
      op: [
        { t: 'Pagar uma peça e fazer uma pergunta ao afogado', fx: [{ ouro: -1 }], ir: 'pergunta' },
        { t: 'Comprar o afogado para Marisa (40 po)', se: { ouro: 40 }, mostrar: 'Faltam 40 po.', fx: [{ ouro: -40 }], ir: 'comprado' },
        { t: 'Soltar a gaiola de rede à noite', teste: { per: 'furtividade', cd: 15 }, ok: 'solto', falha: 'pego' },
        { t: 'Deixar o mercado vender o que vende', fim: true }
      ]
    },
    pergunta: {
      txt: [
        'O afogado responde com uma voz molhada e calma, que borbulha nas pausas. Responde a verdade, inteira, sem enfeite, e a verdade é sempre um pouco pior do que a pergunta. Depois, sem que ninguém pague, diz mais uma coisa, olhando para a jangada ao lado:',
        '— Diz à minha filha que eu não sinto frio. É mentira. Mas diz.'
      ],
      op: [
        { t: 'Comprar o afogado para Marisa (40 po)', se: { ouro: 40 }, mostrar: 'Faltam 40 po.', fx: [{ ouro: -40 }], ir: 'comprado' },
        { t: 'Dar a Marisa o recado do pai', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora sem dizer nada a ela', fim: true }
      ]
    },
    comprado: {
      txt: 'Lourenço conta as moedas na frente de todo mundo, para ninguém dizer que ele foi enganado. Marisa amarra nos tornozelos do pai duas pedras furadas, das que sobram do Tributo e se vendem barato no mercado, e o empurra para fora da jangada com as duas mãos. O afogado afunda de olhos abertos, olhando para ela. — Agora ele fica — diz Marisa. — Agora ele é meu.',
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { flag: 'l_jangadas_comprou' }],
      op: [
        { t: 'Ficar com Marisa olhando a água', fim: true },
        { t: 'Perguntar a Lourenço quantos afogados ele já vendeu', fim: true }
      ]
    },
    solto: {
      txt: 'De madrugada, a gaiola de rede é cortada sem barulho, e o afogado escorrega para a jangada de Marisa como peixe grande. Ela já tem as pedras furadas prontas. Quando Lourenço acorda e grita, o capitão Aurélio está no fundo, onde fica, e no mercado das jangadas ninguém viu nada, como sempre.',
      fx: [{ xp: 200 }, { rep: 'povo', v: 1 }, { flag: 'l_jangadas_soltou' }],
      op: [
        { t: 'Sumir entre as jangadas antes do sol', fim: true },
        { t: 'Comprar pão de Lourenço de manhã, com cara de inocente', fim: true }
      ]
    },
    pego: {
      txt: 'Uma tábua range, e Lourenço acorda com uma faca de escamar na mão e dois capangas atrás, de pés descalços e braços cheios de cicatriz de anzol. — Ladrão de morto — diz, alto, para o mercado inteiro acordar. — No mar, isso é pior que ladrão de vivo.',
      op: [
        { t: 'Lutar nas passarelas', luta: { inim: [['bandido', 3]], ok: 'solto', fuga: 'fugiu' } },
        { t: 'Pular na água e sumir no escuro', fx: [{ dano: '1d6', t: 'frio', em: 'todos' }], ir: 'fugiu' }
      ]
    },
    fugiu: {
      txt: 'Vocês saem do mercado pela água fria, entre os cascos das jangadas, ouvindo Lourenço gritar o preço da cabeça de cada um. Marisa, na jangada pequena, não olha para {voces}. Olha para a gaiola, que continua fechada.',
      fx: [{ flag: 'l_jangadas_procurados' }],
      op: [
        { t: 'Nadar até o barco e partir', fim: true },
        { t: 'Prometer, de longe, voltar pelo capitão', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Os Cascos
   ====================================================================== */
C.chegada('m2_cascos', { cena: 'l_cascos', uma: 1 });
C.cena('l_cascos', {
  t: 'A Maré dos Condenados',
  nos: {
    ini: {
      txt: [
        'Os Cascos são três navios velhos encalhados num banco de areia, adernados uns contra os outros e presos por correntes grossas, cobertas de craca. Na maré baixa, dá para andar de um a outro pela areia. Na alta, a água entra pelos rombos e enche os porões até a altura do pescoço de um homem em pé.',
        'O Carcereiro Nuno Lodo recebe {voces} com água pela cintura e um molho de chaves na mão. — Visita paga duas peças. Soltura, sessenta. A maré não lê sentença: quem tem sessenta sai, quem não tem fica com ela. — Nos porões, os presos estão acorrentados às cavernas do casco. Alguns estão vivos. Outros não estão, e continuam presos do mesmo jeito, com a mesma paciência.',
        'Um velho de barba branca, no porão do meio, canta baixinho para os mortos acorrentados ao lado dele, e eles ficam quietos enquanto ele canta. É Elói Sargaço, pescador. A pena dele está pintada na viga: "Escondeu o neto do Tributo. Até o mar perdoar."'
      ],
      fx: [{ flag: 'l_c_cascos' }],
      op: [
        { t: 'Pagar a soltura de Elói (60 po)', se: { ouro: 60 }, mostrar: 'Faltam 60 po.', fx: [{ ouro: -60 }], ir: 'solto' },
        { t: 'Perguntar a Elói o que ele quer', ir: 'eloi' },
        { t: 'Soltar os presos à força', luta: { inim: [['l_carcereiro_coral', 2], ['afogado', 2]], ok: 'livres' } },
        { t: '[Ladino] Abrir os cadeados na maré alta, com a água no pescoço', se: { classe: 'ladino' }, teste: { per: 'prestidigitacao', cd: 15 }, ok: 'livres', falha: 'mare', falhaFx: [{ dano: '2d6', t: 'cont' }] }
      ]
    },
    eloi: {
      txt: [
        'Elói para de cantar só o tempo de responder, e os mortos ao lado começam a se mexer nas correntes. — Querer, eu quero sair. Mas o Coral me disse: enquanto o avô estiver nos Cascos, o neto fica em paz. Se o avô sai, o Tributo vai buscar o neto. Meu neto tem quatro anos. Está com a mãe na Ilha do Farol.',
        '— Então eu fico e canto. Os mortos gostam. — Volta a cantar, e as correntes param.'
      ],
      op: [
        { t: 'Respeitar a escolha dele e deixar comida', fx: [{ rep: 'povo', v: 1 }, { flag: 'l_cascos_eloi_fica' }], fim: true },
        { t: 'Soltar os presos mesmo assim, menos Elói', luta: { inim: [['l_carcereiro_coral', 2], ['afogado', 2]], ok: 'livres' } },
        { t: 'Ir embora sem prometer nada', fim: true }
      ]
    },
    solto: {
      txt: [
        'Nuno conta as moedas, morde uma, e abre o cadeado de Elói com uma chave enferrujada. O velho sai do porão devagar, piscando contra a luz, e não agradece. Atrás dele, os mortos acorrentados começam a puxar as correntes, a bater os dentes, a gemer, agora que ninguém canta.',
        'Semanas depois, chega ao Porto dos Ossos a notícia de que, na lua nova, o Tributo da Ilha do Farol levou o neto de um pescador que tinha fugido dos Cascos. Ninguém lembra de ter perguntado ao velho por que ele cantava.'
      ],
      fx: [{ xp: 150 }, { flag: 'l_cascos_eloi_solto' }],
      op: [
        { t: 'Levar Elói até o barco', fim: true },
        { t: 'Olhar para trás, para o porão que voltou a gemer', fim: true }
      ]
    },
    livres: {
      txt: [
        'As chaves de Nuno abrem quase tudo, e o que não abrem um machado abre. Os presos vivos saem pelos rombos na maré baixa e correm pela areia até os botes, alguns caindo de fraqueza e levantando de novo. Os mortos ficam: acorrentados, quietos, olhando os vivos irem embora.',
        'Se Elói ficou, continua cantando no porão do meio, mais alto agora, para os que ficaram.'
      ],
      fx: [{ xp: 300 }, { rep: 'veu', v: -2 }, { rep: 'povo', v: 2 }, { flag: 'l_cascos_livres' }],
      op: [
        { t: 'Levar os presos até o Palácio de longe, pelos botes', fim: true },
        { t: 'Deixar a última chave na mão de Elói', fim: true }
      ]
    },
    mare: {
      txt: 'A água sobe mais depressa do que o cadeado cede. Sal nos olhos, ferro nos dedos, e um morto acorrentado ao lado que de repente lembra que tem dentes. Nuno aparece na escotilha, com o gancho na mão, curioso.',
      op: [
        { t: 'Lutar no porão alagado', luta: { inim: [['l_carcereiro_coral', 2], ['afogado', 2]], ok: 'livres' } },
        { t: 'Sair da água e desistir', fim: true }
      ]
    }
  }
});

/* ======================================================================
   Rumores das Marés
   ====================================================================== */
C.rumor({ reg: ['mares_cinzentas', 'durnhal'], txt: 'Ao norte da Ilha dos Sinos Mudos há um rochedo branco onde as harpias cantam com a voz de quem afogaram. Os barqueiros de Porto Grilhão passam com cera nos ouvidos e não olham para cima.', se: { flag: 'l_c_porto_grilhao' }, descobre: 'm2_harpias' });
C.rumor({ reg: 'mares_cinzentas', txt: 'Na ilhota ao norte das Viúvas vivem os canteiros que talham as pedras do Tributo. Nenhum deles tem filho. Dizem que é a única promessa que todos cumprem.', se: { flag: 'l_c_viuvas' }, descobre: 'm2_pedreira_furos' });
C.rumor({ reg: ['mares_cinzentas', 'brumafunda'], txt: 'A oeste do Porto dos Ossos há uma ilha só de mulheres. Os maridos o mar levou, os filhos o Tributo levou. Elas vendem peixe barato a todo mundo e caro aos navios do Coral.', descobre: 'm2_viuvas' });
C.rumor({ reg: ['mares_cinzentas', 'brumafunda'], txt: 'Ao sul do Recife dos Afogados há um farol de costelas de baleia que acende verde toda noite. Os pescadores do Porto dos Ossos juram que é para os afogados acharem o caminho de casa, e trancam as portas.', descobre: 'm2_farol_ossos' });
C.rumor({ reg: ['mares_cinzentas', 'brumafunda'], txt: 'À vista do Palácio Afogado, um mercado de jangadas vende tudo o que o mar devolve. Por uma peça, um afogado preso numa gaiola responde a qualquer pergunta.', descobre: 'm2_jangadas' });
C.rumor({ reg: ['mares_cinzentas', 'brumafunda'], txt: 'Os condenados do Coral cumprem pena em três navios encalhados ao sul do Palácio. A maré sobe duas vezes por dia até o pescoço deles, e os que se afogam continuam lá.', descobre: 'm2_cascos' });
C.rumor({ reg: ['mares_cinzentas', 'brumafunda'], txt: 'Desde que apagaram o farol verde, os afogados não sobem mais as pedras. Agora batem nos cascos dos barcos, por baixo, à noite.', se: { flag: 'l_farol_ossos_apagado' } });
C.rumor({ reg: 'mares_cinzentas', txt: 'Contam que na Ilha das Viúvas um navio do Coral foi posto para correr por forasteiros. A Imperatriz mandou talhar mais pedras com nome. Os canteiros da ilhota pararam de dormir.', se: { flag: 'l_pedreira_vitoria' } });
