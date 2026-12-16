/* Crônicas de Vaelmor — missões pessoais dos vínculos (parte 10: família). */
'use strict';
C.arquivo('pessoais');

/* ==================== FAMÍLIA: "Este grupo é a única família que me restou." ==================== */

C.missao('p_familia', {
  n: 'A Cadeira à Mesa', tipo: 'pessoal', vinculo: 'familia', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Um homem que devolve os mortos com a cabeça no lugar oferece ao herói a família que ele perdeu. O preço é a família que restou.',
  etapas: [
    'Em Vau-das-Lápides, passar a Noite das Cadeiras na estalagem O Caixão Sorridente.',
    'Procurar a tenda do Homem do Lampião Verde no Campo das Mil Espadas, na Planície Rubra (nível 4).',
    'Ir sem companhia ao Posto da Brasa, no Cinzal, ao amanhecer, onde Severo do Lampião espera (nível 6).',
    'Ir com o grupo aos Túmulos de Sal, em Sahrim, onde Severo guarda os mortos que lembram (nível 8).'
  ]
});

C.pnj('p_eulalia', { n: 'Dona Eulália Prego', desc: 'Dona da estalagem O Caixão Sorridente, em Vau-das-Lápides. Guarda os costumes velhos de Brumafunda.' });
C.pnj('p_severo_pnj', { n: 'Severo do Lampião', desc: 'Fazedor de retornos. Devolve os mortos com a cabeça no lugar e cobra sempre dos vivos.' });

C.monstro('p_severo', { n: 'Severo do Lampião', tipo: 'humanoide', nd: '5', ca: 13, pv: 60, m: [-1, 2, 1, 3, 2, 1], chefe: 1,
  ac: [{ n: 'Agulha de Prata', a: 6, d: '1d6+2', t: 'perf', x: [{ d: '2d6', t: 'necro' }] }, { n: 'Luz Verde', sv: 'sab', cd: 14, alvos: 2, c: ['amedrontado', 1], rec: 5, magia: 1 }, { n: 'Costura de Sal', cura: '2d8+3', alvo: 'aliado', rec: 4 }],
  ouro: '4d10', desc: 'Um homem magro de casaco comprido, com um lampião de vidro verde. Costura mortos com sal e agulha de prata.' });

C.item('p_cordao_nos', { n: 'Cordão de Nós', k: 'chave', $: 0, desc: 'Costume velho de Brumafunda: um nó para cada um que senta à sua mesa. Os mortos se desamarram. Os vivos, não.' });
C.item('p_cordao_vivo', { n: 'Cordão dos Vivos', k: 'acessorio', sv: 1, magico: 1, $: 0, desc: 'O cordão de Dona Eulália, só com os nós dos vivos. +1 nas salvaguardas.' });
C.efeito('p_frio_emprestado', { n: 'Frio Emprestado', d: 'Resistência a dano de frio. Você carrega o frio dos mortos de outra pessoa.', res: ['frio'] });

C.acao('vau_lapides', { t: 'Passar a Noite das Cadeiras no Caixão Sorridente', cena: 'p_familia_1', vinculo: 'familia', se: { pessoal: 0, nivel: 2 }, ico: 'fala' });
C.acao('campo_espadas', { t: 'Procurar a tenda do lampião verde entre as espadas', cena: 'p_familia_2', vinculo: 'familia', se: { pessoal: 1, nivel: 4 }, ico: 'porta' });
C.acao('posto_brasa', { t: 'Ir à vala dos queimados ao amanhecer', cena: 'p_familia_3', vinculo: 'familia', se: { pessoal: 2, nivel: 6 }, solo: true, ico: 'caveira' });
C.acao('tumulos_sal', { t: 'Descer ao salão da mesa de sal', cena: 'p_familia_4', vinculo: 'familia', se: { pessoal: 3, nivel: 8 }, ico: 'caveira' });
C.rumor({ reg: 'brumafunda', txt: 'Na Noite das Cadeiras, no Caixão Sorridente, apareceu um homem com um lampião verde que não olhava para as janelas. Olhava para quem chorava.' });

C.cena('p_familia_1', {
  t: 'A Noite das Cadeiras',
  nos: {
    ini: {
      txt: [
        'Uma vez por ano, Vau-das-Lápides passa a Noite das Cadeiras. Na estalagem O Caixão Sorridente, Dona Eulália Prego tira do salão todas as mesas menos uma, comprida, e enche a sala de cadeiras. Cada um que entra põe uma cadeira vazia para cada morto seu e senta ao lado. À meia-noite, os mortos de Vau vêm olhar pelas janelas gradeadas. Ninguém abre. Só se olha.',
        '{dono} conta as cadeiras de que precisa. São muitas. Todas as da família que se foi, e mais uma para a mesa de casa, que também se foi.',
        'Dona Eulália para ao lado com uma jarra de vinho quente. — E os vivos? — pergunta. — Aqui também se põe cadeira para os vivos que a gente não deixa. Senão a mesa fica torta.'
      ],
      extra: [
        { se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} já estão de pé, cada um com uma cadeira na mão, sem saber se é para os mortos deles ou para sentar ao lado de {dono}. Hoje a mesa é de {grupo}.' },
        { se: { grupo: [1, 1] }, txt: 'Hoje {dono} está sem os companheiros. As cadeiras vazias são muitas, e nenhuma é de vivo.' }
      ],
      fx: [{ missao: 'p_familia', etapa: 0 }],
      op: [
        { t: 'Pôr as cadeiras dos mortos e sentar no meio delas', fx: [{ flag: 'p_familia_mortos' }], ir: 'meianoite' },
        { t: 'Pôr as cadeiras dos mortos e, do outro lado, as dos companheiros', fx: [{ flag: 'p_familia_vivos' }], ir: 'meianoite' },
        { t: 'Recusar o costume e beber no balcão', ir: 'meianoite' },
        { t: 'Pedir que os companheiros ponham cadeiras uns para os outros, os vivos também', se: { grupo: [2, 6] }, fx: [{ flag: 'p_familia_vivos' }, { rep: 'povo', v: 1 }], ir: 'meianoite' }
      ]
    },
    meianoite: {
      txt: [
        'O sino da praça bate meia-noite. Lá fora a névoa sobe até os joelhos. Nas janelas gradeadas, um por um, os rostos aparecem: mortos de Vau, cinzentos, de olhos leitosos, encostados nas grades, olhando as cadeiras vazias que foram postas para eles. Uma velha acena para a filha. Um homem sem queixo encosta a testa no vidro.',
        'Numa janela do fundo, {dono} vê os seus. Não deveria: não morreram aqui, não estão enterrados aqui. Mas estão. Os rostos desbotados, as roupas de antes, o jeito de inclinar a cabeça. Um deles bate no vidro com o nó do dedo, três batidas e uma, a batida que só a família usava para dizer "sou eu, abre".',
        'Num canto do salão, um homem magro de casaco comprido, com um lampião de vidro verde no colo, olha para {dono}, não para a janela. Sorri.'
      ],
      extra: [{ se: [{ flag: 'p_familia_vivos' }, { grupo: [2, 6] }], txt: 'Do lado das cadeiras dos vivos, os companheiros de {dono} estão sentados juntos, como {dono} arrumou. Os mortos da janela olham para eles também, demorado.' }],
      op: [
        { t: 'Ir até a janela do fundo', ir: 'janela' },
        { t: 'Desviar os olhos, como manda o costume', ir: 'janela' }
      ]
    },
    janela: {
      txt: [
        'A grade de outra janela cede com um gemido de ferro velho. Não são os seus que entram: são os outros, os de Vau, empurrados pelos de trás, caindo para dentro do salão por cima das cadeiras vazias, de bocas abertas, com a fome de quem passou a noite olhando comida.',
        'Dona Eulália grita para ninguém abrir a porta. Os seus continuam do lado de fora, olhando.'
      ],
      op: [
        { t: 'Defender a mesa com a arma na mão', luta: { inim: [['inquieto', 4]], ok: 'lampiao' } },
        { t: 'Empurrar os mortos de volta com cadeiras e corpo', teste: { per: 'atletismo', cd: 12, quem: 'grupo' }, ok: 'lampiao', falha: 'lampiao', falhaFx: [{ dano: '1d6', t: 'cont' }] }
      ]
    },
    lampiao: {
      txt: [
        'Quando os mortos de Vau estão de novo do lado de fora, ou em pedaços no chão, os seus já foram embora da janela. Ficou a marca dos dedos no vidro sujo.',
        'O homem do lampião verde se aproxima e senta numa das cadeiras vazias de {dono}, sem pedir. — Severo — diz. — Me chamam de Severo do Lampião. Eu devolvo os mortos. Não do jeito que você viu aí fora, sem cabeça. Inteiros. Lembrando. Com o jeito de bater no vidro.',
        'Ele deixa um disco de vidro verde na mesa. — Os seus estão andando faz tempo. Eu posso achá-los antes que se desfaçam. Se quiser saber como, me procure no Campo das Mil Espadas, na Planície Rubra. É lá que eu trabalho. — Levanta, faz uma mesura para a cadeira vazia e sai.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} olham o disco verde e depois para {dono}. Ninguém fala. Tem coisa que a gente espera o outro decidir sozinho, e depois briga.' }],
      op: [
        { t: 'Guardar o disco verde', fx: [{ flag: 'p_familia_disco' }], ir: 'eulalia' },
        { t: 'Jogar o disco na lareira', fx: [{ flag: 'p_familia_jogou' }], ir: 'eulalia' }
      ]
    },
    eulalia: {
      txt: [
        'No fim da noite, Dona Eulália recolhe as cadeiras uma por uma, menos as de {dono}. Senta numa delas, cansada, e tira do avental um cordão trançado. — Costume velho de Brumafunda. Um nó para cada um que senta à sua mesa. Os mortos a gente desamarra um dia. Os vivos, não.',
        'Ela põe o cordão na mão de {dono} e fecha os dedos por cima. — Faça os nós de que precisar. E cuidado com o homem do lampião. Gente que devolve mortos sempre cobra dos vivos.'
      ],
      extra: [
        { se: { grupo: [2, 6] }, txt: '{dono} faz um nó para cada companheiro, ali mesmo, na frente deles. Cada nó aperta um pouco. É o que se espera de um nó.' },
        { se: { flag: 'p_familia_jogou' }, txt: 'O disco verde não derreteu na lareira. De manhã está em cima da mesa de novo, limpo e morno.' }
      ],
      fx: [{ item: 'p_cordao_nos', em: 'dono' }, { pessoal: 1 }, { missao: 'p_familia', etapa: 1 }, { xp: 200 }, { log: 'Severo do Lampião ofereceu a {dono} os seus mortos de volta. A tenda dele fica no Campo das Mil Espadas.' }],
      op: [
        { t: 'Amarrar o cordão no pulso', fim: true },
        { t: 'Ajudar Eulália a recolher as cadeiras', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ficar sentad{dono.o} até amanhecer', fim: true }
      ]
    }
  }
});

C.cena('p_familia_2', {
  t: 'A Tenda do Lampião',
  nos: {
    ini: {
      txt: [
        'O Campo das Mil Espadas é o centro da guerra: espadas fincadas no chão até onde a vista alcança, uma para cada soldado que caiu. Algumas ainda têm a mão agarrada no punho. Todo amanhecer, os que caíram ontem se levantam e voltam para a linha, porque ninguém mandou parar.',
        'Entre as espadas, num círculo limpo, há uma tenda de lona verde com um lampião aceso na porta, mesmo de dia. Do lado de fora, numa fila organizada, mortos esperam. Mortos de verdade, de uniforme rasgado, com feridas que não sangram. Mas esses olham em volta. Conversam baixinho. Um chora.',
        'Severo do Lampião sai da tenda enxugando as mãos num pano. — Você veio — diz, satisfeito como dono de loja. — Entre. Veja como se faz.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} ficam perto. Um deles segura o cordão no pulso de {dono} por um segundo, sem dizer nada, e solta.' }],
      op: [
        { t: 'Entrar na tenda', ir: 'oficina' },
        { t: 'Falar primeiro com o morto que chora', ir: 'soldado' }
      ]
    },
    soldado: {
      txt: [
        'O morto que chora é um soldado de Ferro de uns vinte anos, com um furo de lança no peito. — Eu lembro da minha mulher — diz a {dono}, como quem pede desculpa. — Lembro do cheiro do cabelo dela. Ele me devolveu a cabeça e me vendeu de novo para o meu capitão. Amanhã eu volto para a linha. Morto que lembra luta melhor, ele diz.',
        '— Sabe o que tem de ruim? Morto que lembra sabe que volta para a linha amanhã. E depois de amanhã. E depois.'
      ],
      op: [
        { t: 'Entrar na tenda', ir: 'oficina' },
        { t: 'Prometer ao soldado que vai fazer alguma coisa', fx: [{ flag: 'p_familia_soldado' }], ir: 'oficina' }
      ]
    },
    oficina: {
      txt: [
        'Dentro da tenda, numa mesa de açougueiro, um morto está aberto do pescoço ao umbigo. Severo trabalha com sal grosso, agulha de prata e um caldo verde que tira do lampião. Fala enquanto costura, sem nojo nenhum, com carinho até.',
        '— Os mortos voltam sem cabeça porque não têm onde se segurar. Eu dou onde se segurar. Um fio. Uma âncora. — Ele levanta os olhos. — Para os seus, a âncora tem de ser sangue de quem ama você. De quem senta à sua mesa. Um frasco de cada. Não mata. Mal dói.'
      ],
      extra: [
        { se: { grupo: [2, 6] }, txt: 'Ele aponta, com a agulha, os companheiros de {dono}.' },
        { se: { grupo: [1, 1] }, txt: '— E os seus companheiros? — pergunta. — Ficaram para trás? Eu espero. Tenho tempo. Os mortos também.' }
      ],
      op: [
        { t: 'Pedir aos companheiros que decidam, cada um', se: { grupo: [2, 6] }, ir: 'decisao' },
        { t: 'Prometer o sangue dos companheiros que não vieram', se: { grupo: [1, 1] }, fx: [{ trevas: 1, em: 'dono' }, { flag: 'p_familia_prometeu' }], ir: 'final' },
        { t: 'Virar a mesa de açougueiro e acabar com a oficina', luta: { inim: [['sepulcral', 2], ['inquieto', 3]], ok: 'destruida' } },
        { t: 'Recusar e sair da tenda', fx: [{ flag: 'p_familia_recusou' }], ir: 'final' }
      ]
    },
    decisao: {
      txt: [
        '{dono} pergunta. Não precisa explicar muito: todos ouviram. Por um momento ninguém se mexe. Severo espera, de agulha na mão, como quem já viu essa cena muitas vezes e sabe que o fim varia.',
        'Cada um decide por si. Não é coisa que {dono} possa pedir duas vezes.'
      ],
      op: [
        { t: 'Todos arregaçam a manga', ir: 'sangue' },
        { t: 'Alguém recusa, e então ninguém dá', fx: [{ flag: 'p_familia_recusou' }], ir: 'final' }
      ]
    },
    sangue: {
      txt: [
        'Um de cada vez, os companheiros de {dono} arregaçam a manga. Ninguém faz discurso. Severo enche os frascos com a agulha de prata e escreve um nome em cada etiqueta, com letra caprichada.',
        '— Pronto — diz. — Agora eu acho os seus. Mando recado.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Nas etiquetas, um por um, os nomes de {grupo}. O de {dono} Severo risca com cuidado: — O seu não serve. Você é a âncora, não a corda.' }],
      fx: [{ dano: '1d4', t: 'perf', em: 'todos' }, { flag: 'p_familia_sangue' }],
      op: [
        { t: 'Agradecer aos companheiros, um por um', ir: 'final' },
        { t: 'Não conseguir dizer nada', ir: 'final' }
      ]
    },
    destruida: {
      txt: [
        'A mesa de açougueiro tomba, o caldo verde se espalha na lona e pega fogo. Os mortos da fila, os que lembram, ficam parados olhando a tenda queimar. Alguns sorriem. Sem o caldo, amanhã vão acordar sem cabeça, como os outros. Sem saber que voltam para a linha. É o melhor que dá para fazer por eles.',
        'Severo sai pelos fundos com o lampião no braço, sem pressa. — Isso atrasa — diz, de longe. — Não impede. Os seus continuam andando. Eu continuo achando.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { flag: 'p_familia_queimou' }],
      op: [
        { t: 'Ficar até a tenda virar cinza', ir: 'final' },
        { t: 'Correr atrás de Severo entre as espadas', ir: 'final' }
      ]
    },
    final: {
      txt: [
        'Três dias depois, onde quer que {dono} esteja, um corvo pousa na janela com um disco de vidro verde amarrado no pé. Dentro do vidro, um bilhete enrolado, de letra caprichada: "Achei os seus. Estão comigo, no Posto da Brasa, no Cinzal. Venha sozinh{dono.o}, ao amanhecer. O que tenho a dizer é só para você. S."'
      ],
      extra: [
        { se: { flag: 'p_familia_sangue' }, txt: 'Os frascos de sangue foram com ele.' },
        { se: { flag: 'p_familia_recusou' }, txt: 'Ninguém deu sangue, e ele achou os seus assim mesmo. Talvez o sangue nunca tenha sido para achar.' },
        { se: { flag: 'p_familia_queimou' }, txt: 'O bilhete cheira a lona queimada.' }
      ],
      fx: [{ pessoal: 2 }, { missao: 'p_familia', etapa: 2 }, { xp: 400 }, { log: 'Severo do Lampião achou os mortos de {dono}. Espera no Posto da Brasa, ao amanhecer.' }],
      op: [
        { t: 'Mostrar o bilhete aos companheiros', fim: true },
        { t: 'Guardar o bilhete e não contar a ninguém', fim: true },
        { t: 'Soltar o corvo com o disco ainda no pé', fim: true }
      ]
    }
  }
});

C.cena('p_familia_3', {
  t: 'A Proposta na Vala',
  nos: {
    ini: {
      txt: [
        'No Posto da Brasa, os catadores com queimadura demais dormem do lado de fora, numa vala de cinza, e de manhã são mandados embora antes que levantem. Quando os outros acordam, a vala está sempre vazia. Ninguém pergunta para onde vão. Um homem de lampião verde paga bem pela vala.',
        'Você chega sozinh{dono.o} ao amanhecer, como o bilhete pediu. Severo está sentado na beira da vala, com o lampião aceso no colo. Atrás dele, de pé na cinza, em fila, estão os seus.',
        'Não com o olhar leitoso da janela de Vau. Olhando de verdade. Uma das vozes, a mais velha, diz o seu nome. Do jeito certo. Do jeito de casa.'
      ],
      op: [
        { t: 'Ir até eles', ir: 'familia' },
        { t: 'Ficar parad{dono.o} e encarar Severo', ir: 'severo' }
      ]
    },
    familia: {
      txt: [
        'De perto é pior e é melhor. São eles. Lembram. Perguntam onde estão, por que está tão frio, há quanto tempo. Um quer saber se você come direito. Outro pergunta pela casa, e você não tem coragem de dizer que ela não existe mais.',
        'E sentem. Você vê na cara deles: a dor surda de quem foi costurado com sal e agulha de prata, e o frio de quem passou tempo demais debaixo da terra. Estão inteiros. Estão sofrendo inteiros.'
      ],
      op: [
        { t: 'Perguntar a Severo por que dói', ir: 'severo' },
        { t: 'Abraçar o mais perto e não soltar', ir: 'severo' }
      ]
    },
    severo: {
      txt: [
        '— Falta a âncora — diz Severo, sem se levantar. — Com cabeça e sem âncora, eles doem. Para ficarem inteiros e em paz, eu amarro cada um em alguém vivo que ama você. Nos seus companheiros. Eles não morrem, fique tranquil{dono.o}. Só carregam. Um pouco do frio dos seus mortos vai morar neles: vão envelhecer mais depressa, sonhar com gente que não conheceram, sentir frio no verão. Para sempre.',
        '— Eles não estão aqui para dizer sim ou não. Por isso pedi que viesse só. Você decide pela sua família. Pelas duas.'
      ],
      extra: [{ se: { flag: 'p_familia_sangue' }, txt: '— O sangue eles já deram — lembra Severo. — Só falta você dizer.' }],
      op: [
        { t: 'Aceitar: amarrar os seus nos companheiros', ir: 'aceitar' },
        { t: 'Recusar', ir: 'recusar' },
        { t: 'Perguntar aos seus o que eles querem', ir: 'perguntar' },
        { t: 'Atacar Severo ali mesmo', fx: [{ flag: 'p_familia_atacou' }], luta: { inim: [['p_severo', 1], ['inquieto_chamas', 2]], ok: 'recusar' } }
      ]
    },
    aceitar: {
      txt: [
        '— Sim — você diz. A palavra sai fácil demais, e isso assusta.',
        'Severo ergue o lampião. A luz verde passa pela fila, toca cada um dos seus, e eles suspiram ao mesmo tempo, como quem tira uma bota apertada. A dor some dos rostos. O frio, não: o frio vai embora pela estrada, para longe, procurando alguém.',
        'Longe dali, onde os seus companheiros estão, alguém acorda no meio da noite tremendo de frio, sem saber por quê.',
        '— Feito — diz Severo. — Agora eles podem esperar com calma. Levo para a minha casa de sal, nos Túmulos de Sal, em Sahrim, até você ir buscar. Leve os outros. Eles vão querer conhecer quem carregam.'
      ],
      fx: [{ trevas: 2, em: 'dono' }, { flag: 'p_familia_aceitou' }],
      op: [
        { t: 'Olhar a estrada por onde o frio foi', ir: 'final' },
        { t: 'Não olhar', ir: 'final' }
      ]
    },
    recusar: {
      txt: [
        '— Não — você diz. Os seus não discutem. Talvez entendam. Talvez só doa demais para discutir.',
        'Severo suspira como comerciante que perdeu a venda. — Então ficam assim. Inteiros e doendo. Levo para a minha casa de sal, nos Túmulos de Sal, em Sahrim. Tem gente rica em Mil Espelhos que paga bem por morto que lembra. Para conversar. Para ouvir histórias. — Ele sorri. — Se mudar de ideia, me procure lá. Leve os outros.'
      ],
      extra: [{ se: { flag: 'p_familia_atacou' }, txt: 'Ferido, de casaco rasgado e lampião rachado, Severo some na cinza com a fila inteira atrás, como pata com os filhotes. Ninguém no posto levanta um dedo. Ele paga bem pela vala.' }],
      op: [
        { t: 'Gritar o nome de cada um enquanto vão', ir: 'final' },
        { t: 'Ficar em silêncio', ir: 'final' }
      ]
    },
    perguntar: {
      txt: [
        'Você pergunta. A voz mais velha demora a responder. Olha para os outros, que olham de volta, e há uma conversa ali, das antigas, de mesa de cozinha, sem palavras.',
        '— Não amarre ninguém na gente — diz, por fim. — A gente já deu trabalho demais vivo. Mas tem uma coisa. — Pela primeira vez, quase sorri. — A gente queria conhecer. Quem cuida de você agora. Quem senta à sua mesa. Só isso. Uma vez.',
        'Severo dá de ombros. — Então leve os outros aos Túmulos de Sal, em Sahrim. Eu levo os seus para lá e guardo. Lá a gente conversa de novo.'
      ],
      fx: [{ flag: 'p_familia_perguntou' }],
      op: [
        { t: 'Prometer que vai levar todos', ir: 'final' },
        { t: 'Perguntar se dói muito', ir: 'final' }
      ]
    },
    final: {
      txt: [
        'Severo some na estrada do leste com o lampião aceso e os seus atrás dele, em fila, como quem segue procissão. Os Túmulos de Sal ficam em Sahrim, além de Mil Espelhos: a necrópole dos reis que foram apagados da história, mas não das tumbas.',
        'Dessa vez você não vai sozinh{dono.o}. Não dá. Não deve.'
      ],
      fx: [{ descobre: 'tumulos_sal' }, { pessoal: 3 }, { missao: 'p_familia', etapa: 3 }, { xp: 600 }, { log: 'Os mortos de {dono} estão com Severo do Lampião nos Túmulos de Sal, em Sahrim.' }],
      op: [
        { t: 'Voltar para onde os companheiros esperam', fim: true },
        { t: 'Apertar os nós do cordão, um por um', fim: true },
        { t: 'Sentar na beira da vala vazia até o sol esquentar', fim: true }
      ]
    }
  }
});

C.cena('p_familia_4', {
  t: 'A Mesa de Sal',
  nos: {
    ini: {
      txt: [
        'Os Túmulos de Sal são uma cidade de mortos debaixo da areia: corredores de pedra branca, nichos cavados nas paredes e, em cada nicho, um rei de Sahrim de antes do Imperador, embalsamado em sal, com o nome raspado da placa. Foram apagados da história. Não das tumbas. Às vezes viram a cabeça.',
        'No fundo da necrópole, num salão de teto baixo, há uma mesa comprida de sal maciço, com cadeiras de sal em volta. Severo do Lampião está na cabeceira. Nas cadeiras, sentados, os seus. E nos nichos das paredes, dezenas de outros mortos de cabeça no lugar, olhando, esperando quem os compre.',
        '— Chegaram — diz Severo, abrindo os braços. — A família toda.'
      ],
      extra: [
        { se: { flag: 'p_familia_aceitou' }, txt: 'Os companheiros de {dono} sentem antes de entender. O frio que os acorda à noite faz semanas tem endereço: está sentado ali, à mesa de sal, e olha para eles com carinho.' },
        { se: { grupo: [2, 6] }, txt: '{grupo} param na porta do salão. Os mortos à mesa se viram, todos juntos, para olhar quem chegou.' }
      ],
      op: [
        { t: 'Falar com Severo', ir: 'severo' },
        { t: 'Ir direto para a mesa', ir: 'severo' }
      ]
    },
    severo: {
      txt: [
        '— Agora são do meu acervo — diz Severo. — Eu achei, eu costurei, eu carreguei. Morto que lembra vale muito em Mil Espelhos. Mas sou razoável: posso vender para você. Ou você pode tentar levar.',
        'Ele bate no lampião. Nos nichos, os reis de sal abrem os olhos.'
      ],
      op: [
        { t: 'Tentar levar', luta: { inim: [['p_severo', 1], ['mumia', 2], ['aparicao', 1]], ok: 'vitoria' } },
        { t: 'Arrancar o lampião verde da mão dele', teste: { per: 'prestidigitacao', cd: 16 }, ok: 'vitoria', falha: 'briga', okFx: [{ flag: 'p_familia_lampiao' }] },
        { t: 'Pagar o preço dele (50 po)', se: { ouro: 50 }, mostrar: 'Falta ouro para comprar os seus.', fx: [{ ouro: -50 }], ir: 'mesa' }
      ]
    },
    briga: {
      txt: 'O lampião escorrega dos dedos de {dono}. Severo grita uma palavra que não é língua de gente, e os reis de sal descem dos nichos, devagar, rangendo como porta velha.',
      op: [
        { t: 'Lutar no meio da necrópole', luta: { inim: [['p_severo', 1], ['mumia', 2], ['aparicao', 1]], ok: 'vitoria' } },
        { t: 'Recuar para a porta do salão e lutar lá, de costas para a parede', luta: { inim: [['p_severo', 1], ['mumia', 2]], ok: 'vitoria' } }
      ]
    },
    vitoria: {
      txt: [
        'Severo está caído contra a mesa de sal, com o lampião rachado no colo e a luz verde vazando como água. Os reis de sal voltaram para os nichos, de cabeça baixa. — Faça o que quiser comigo — diz. — Mas olhe para eles primeiro. Sem o lampião, vão começar a esquecer. Hoje à noite, talvez amanhã.'
      ],
      extra: [{ se: { flag: 'p_familia_lampiao' }, txt: 'O lampião está na mão de {dono}, morno, pesado como um coração. Severo não tem mais nada.' }],
      op: [
        { t: 'Deixar Severo para os reis de sal', fx: [{ trevas: 1, em: 'dono' }], ir: 'mesa' },
        { t: 'Quebrar o lampião e mandar Severo embora a pé, para o deserto', ir: 'mesa' }
      ]
    },
    mesa: {
      txt: [
        'Os seus estão sentados à mesa de sal, e há cadeiras vazias. Ninguém precisa dizer nada. Os vivos se sentam nas cadeiras vazias, entre os mortos, como na Noite das Cadeiras em Vau-das-Lápides, só que do lado certo da janela.',
        'Os mortos querem saber tudo. Quem cozinha. Quem ronca. Quem salvou quem, e quantas vezes. Por uma hora, a mesa é uma mesa.',
        'Depois a voz mais velha bate na mesa, três batidas e uma, e todos ficam quietos.'
      ],
      extra: [
        { se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} contam, uns mais, outros menos, e os mortos riem nos lugares certos, com as bocas costuradas de sal. Alguém conta a história da Noite das Cadeiras, e a voz mais velha pede para contar de novo.' },
        { se: { grupo: [1, 1] }, txt: 'Os companheiros de {dono} não vieram. As cadeiras vazias continuam vazias, e os mortos olham para elas com uma paciência que dói.' },
        { se: { grupo: [3, 6] }, txt: 'À mesa de sal, {grupo} e os mortos dividem o pão duro que sobrou da estrada. Os mortos não comem. Seguram o pão na mão, só para lembrar o peso.' },
        { se: { flag: 'p_familia_aceitou' }, txt: '— A gente sente vocês — diz a voz mais velha aos companheiros de {dono}. — O frio que a gente mandou. Desculpa.' }
      ],
      op: [
        { t: 'Enterrar os seus no sal, com o grupo inteiro, para que descansem', ir: 'sal' },
        { t: 'Manter o laço: os seus ficam inteiros, e os companheiros carregam o frio', se: { flag: 'p_familia_aceitou' }, ir: 'laco' },
        { t: 'Levar os seus pela estrada, inteiros e doendo, para não perder de novo', ir: 'estrada' }
      ]
    },
    sal: {
      txt: [
        'O sal da necrópole segura os mortos quietos: é por isso que os reis apagados ainda estão nos nichos e não andando por Sahrim. {grupo} cava{m}, no chão do salão, uma vala rasa e comprida, e enche{m} de sal grosso.',
        'Os seus deitam sozinhos, um ao lado do outro, como dormiam em casa no inverno quando faltava lenha. A voz mais velha segura a mão de {dono} até o último punhado de sal. — Agora tem quem cuide de você — diz. — Pode desamarrar a gente.',
        '{dono} desfaz os nós do cordão que eram dos mortos. Os nós dos vivos ficam. Quando o sal cobre o último rosto, a mesa fica em silêncio, e é um silêncio de casa depois que todo mundo foi dormir.'
      ],
      extra: [{ se: { flag: 'p_familia_aceitou' }, txt: 'O frio sai dos companheiros de {dono} na mesma hora, como febre que quebra. Alguém espirra. Alguém ri de nervoso.' }],
      fx: [{ tira: 'p_cordao_nos' }, { item: 'p_cordao_vivo', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_familia', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} enterrou os seus no sal, com a família que restou ao lado.' }],
      op: [
        { t: 'Ficar à mesa de sal com os companheiros até a lamparina apagar', fim: true },
        { t: 'Dizer o nome de cada um em voz alta, os vivos e os mortos', fim: true },
        { t: 'Sair sem olhar para trás, que é assim que se sai de um velório', fim: true }
      ]
    },
    laco: {
      txt: [
        '{dono} não desamarra. Olha para os companheiros e pede, sem palavras, e eles entendem. Alguns aceitam, alguns não, mas o laço já está feito e não pergunta.',
        'Os seus ficam: inteiros, em paz, sentados à mesa de sal, esperando a próxima visita. E os companheiros de {dono} vão carregar o frio deles pelo resto da vida. Vão sonhar com uma casa que não conheceram e acordar sabendo nomes de gente que nunca viram. Vão envelhecer um pouco mais depressa. É o preço de uma família que não acaba.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { dom: 'p_frio_emprestado', em: 'todos' }, { pessoal: 'fim' }, { missao: 'p_familia', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} manteve os seus à mesa de sal. Os companheiros carregam o frio deles.' }],
      op: [
        { t: 'Prometer aos mortos que volta todo ano', fim: true },
        { t: 'Pedir desculpas aos companheiros, um por um', fim: true }
      ]
    },
    estrada: {
      txt: [
        '{dono} não consegue. Nem enterrar, nem amarrar. Pega a mão da voz mais velha e levanta todos da mesa de sal. Vão junto.',
        'Sem o lampião, eles começam a esquecer pela estrada: primeiro os nomes das ruas, depois os nomes uns dos outros. Mas o de {dono} eles guardam até o fim, porque foi a última coisa que entrou. Doem o caminho inteiro. {dono} sabe. Carrega assim mesmo.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} andam ao lado sem dizer nada. Família é isso também: andar junto com quem fez a escolha errada.' }],
      fx: [{ trevas: 1, em: 'dono' }, { dom: 'teimosia', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_familia', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} levou os seus mortos pela estrada.' }],
      op: [
        { t: 'Contar a eles, toda noite, quem cada um foi', fim: true },
        { t: 'Andar na frente para não ver os rostos', fim: true }
      ]
    }
  }
});
