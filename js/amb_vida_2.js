/* Crônicas de Vaelmor — AMBIENTES AUTORAIS DO REINO DA VIDA, parte 2: os lugares de Aelvarin.
   (Coração-de-Seiva está na parte 1; as entradas de Kundavar, subsolo e abismo, na parte 4.)
   Regra de camada: este arquivo só chama AMB.registrarMuitos. Flags escritas daqui começam com amb_. */
'use strict';

AMB.registrarMuitos({
  /* =====================================================================
     CLAREIRA DO DÍZIMO
     ===================================================================== */
  'lug:clareira_dizimo': {
    n: 'Clareira do Dízimo',
    txt: {
      desc: 'Uma aldeia de casas de madeira escura e telhado de musgo, todas viradas para a árvore da praça, como gente em fila. Na árvore estão penduradas pelos pulsos as cascas dos que pagaram tudo, secas, leves, cada uma com a fita da família. Ao anoitecer elas sussurram o próprio nome. Ninguém aqui tem a idade que aparenta.',
      clima: ['Uma avó de vinte e dois anos dá papa de bolota a um neto de quatro.', 'O vento mexe as cascas da praça, e todas viram para o mesmo lado.', 'A pena de ganso do Mordomo aparece numa janela, e a rua esvazia.'],
      sentidos: { cheiro: 'sopa de urtiga e madeira úmida', som: 'machado longe e, ao anoitecer, nomes sussurrados', luz: 'cinzenta, entre os tocos' },
      gente: 'Clareiros de cabelo branco e olhos moços, que andam devagar para gastar menos, e um Mordomo que todos cumprimentam sem olhar.'
    },
    historia: {
      fundacao: 'A clareira foi aberta a machado no primeiro ano do Pacto da Raiz, para que os sacerdotes da Seiva tivessem uma praça onde colher. A árvore do meio foi a única que não cortaram: plantaram-na já adulta, trazida de Coração-de-Seiva por vinte homens, e ela pegou na primeira noite.',
      ferida: 'Há uma geração, a Clareira fez a Fila Vazia: na manhã da colheita, ninguém foi para a praça. Ninguém gritou, ninguém fugiu. Os Mordomos dobraram a cota por dez anos, e a árvore da praça ganhou, naquele inverno, mais cascas do que folhas.',
      agora: 'A colheita vem a cada estação, a lista é escrita com a pena de ganso, e a Clareira inteira sabe de cor o lugar de cada um na fila, de nuca à mostra.',
      segredo: 'Contam baixo que atrás da aldeia, entre os tocos, há um quadrado de pedra lisa onde nada cresce e uma escada de três degraus que não leva a lugar nenhum, e que as pedras que faltam estão nos alicerces do Alambique.',
      quem: [
        { n: 'Faro Tojo', papel: 'estalajadeiro do Ano Perdido, de vinte e oito anos e barba branca', quer: 'juntar dias suficientes para comprar a isenção da irmã', teme: 'o dia em que contar os fregueses pela cor do cabelo deixar de ser só hábito' },
        { n: 'Lucinda Faia', papel: 'mordoma-maior das clareiras', quer: 'entregar a lista completa, sem falta e sem sobra, como a mãe dela entregava', teme: 'outra Fila Vazia' }
      ]
    },
    pontos: [
      { id: 'fitas', t: 'Ler as fitas das cascas da praça, de dia', txt: 'Fita azul, Musgo. Fita parda, Cepa. Fita verde-escura, três da mesma casa, Choupo, Choupo, Choupo. Uma viúva amarra uma fita nova na casca do marido e conversa com ele sobre o preço da lã, sem esperar resposta. De dia, as cascas não respondem.' },
      { id: 'fila', t: 'Ver as clareiras ensaiarem a fila', desc: 'Às vésperas da colheita, as famílias ensaiam a fila na praça, para que ninguém erre o lugar nem atrase a nuca.', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'Vocês percebem o que os Mordomos não percebem: na fila ensaiada, os mais velhos se põem sempre na frente dos mais moços, para que a cota acabe antes de chegar neles. Ninguém combinou. Todo mundo faz.', fx: [{ xp: 20 }] }, falha: { txt: 'É só uma fila, quieta e certinha, e é isso que dá medo.' }, uma: 1 },
      { id: 'degraus', t: 'Procurar o quadrado de pedra lisa atrás dos tocos', desc: 'Os velhos dizem que atrás da aldeia, entre os tocos, há um chão de pedra onde nada cresce.', teste: { per: 'investigacao', cd: 12 }, ok: { txt: 'Um quadrado de pedra lisa, limpo como se varrido, e numa ponta três degraus que sobem até o ar. Quem sobe fica parado lá em cima sem saber por quê, como quem esperou uma porta a vida inteira. No pé do primeiro degrau, alguém deixou uma bolinha de mel, e outra, e outra.', fx: [{ xp: 25 }, { flag: 'amb_vida_degraus' }] }, falha: { txt: 'Tocos, tocos, tocos. Um velho de vinte e sete anos ri de vocês e diz que o lugar só aparece para quem não procura.' }, uma: 1 },
      { id: 'mordomo', t: 'Cumprimentar o Mordomo olhando nos olhos', txt: 'O Mordomo para, surpreso, e por um momento parece alguém. Depois abre a lista, molha a pena de ganso na língua e pergunta o nome de vocês, com toda a educação, só para saber.' },
      /* Avelã Bétula (js/martires_3.js): enquanto vive, aparece pelos ganchos dos mártires; morta, fica a cabana */
      { id: 'cabana', t: 'Passar pela cabana da parteira de cabelo branco', se: { flag: 'mr_avela_morto' }, txt: 'A cabana da parteira está fechada, de tranca por fora. Na soleira, alguém deixa toda manhã um pires com um toco de vela apagado, e o Mordomo finge que não vê. As mães da Clareira, quando passam, baixam a voz.' }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },
  'lug:clareira_dizimo/ceu': {
    n: 'O Céu Sem Fumaça',
    chamada: 'Olhar o céu da Clareira',
    variante: 'mitico',
    txt: {
      desc: 'O céu sobre a Clareira é limpo como nenhum outro, porque nenhuma chaminé sobe dela: aqui o fogo de cozinha é num buraco com tampa, para a fumaça não ofender ninguém. Na época da colheita, baixa no horizonte, aparece a Foice Curta, quatro estrelas tortas, e as mães recolhem as fitas dos varais.',
      clima: ['A Foice Curta baixa sobre o Bosque dos Enforcados.', 'Um fio de fumaça, longe, fora da aldeia, e todos fingem não ver.'],
      sentidos: { cheiro: 'ar limpo, frio e sem fumaça', som: 'as cascas da praça, se o vento vira', luz: 'estrelas demais, porque não há fumaça nenhuma' },
      gente: 'Quase ninguém. Na Clareira, quem olha o céu de madrugada prefere não ser visto olhando.'
    },
    pontos: [
      { id: 'parteira_ceu', t: 'Esperar a parteira de cabelo branco que olha o céu antes de sair', se: [{ semFlag: 'mr_avela_morto' }, { semFlag: 'mr_avela_preso' }, { semFlag: 'mr_avela_salvo' }], txt: 'Ela aparece na porta da cabana antes do amanhecer, de xale, e olha o céu demorado, como quem confere se ainda está escuro o bastante. Só então sai, com uma vela apagada no bolso e as mãos debaixo dos braços, para esquentar.' },
      { id: 'foice', t: 'Medir com a mão a altura da Foice Curta', desc: 'Os clareiros medem a colheita pela altura da Foice Curta: quando ela encosta no bosque, os sacerdotes chegam.', teste: { per: 'sobrevivencia', cd: 12 }, ok: { txt: 'Dois dedos acima das copas do Bosque. Uma velha que mediu junto diz que é cedo, e sorri, e depois deixa de sorrir: na estação passada também era cedo, e os sacerdotes vieram antes.', fx: [{ xp: 15 }] }, falha: { txt: 'A mão treme e a conta não fecha. A velha do lado mede por vocês e não diz o resultado.' } },
      { id: 'fumaca', t: 'Seguir com os olhos o fio de fumaça fora da aldeia', txt: 'Fino, curto, longe, para o lado da mata, e logo some. Alguém queimou uma casca às escondidas e soprou a cinza para o lado do centro do mundo, como se fazia. Amanhã, os Mordomos vão perguntar. Ninguém vai saber.' }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },
  'lug:clareira_dizimo/alto': {
    n: 'A Copa da Árvore da Praça',
    chamada: 'Subir na árvore da praça',
    variante: 'torre',
    txt: {
      desc: 'A árvore da praça é a única da Clareira que ninguém pode cortar, e é fácil de subir: os galhos estão gastos de corda. Lá no alto, entre as cascas penduradas pelos pulsos, o vento faz um barulho de papel e a aldeia inteira cabe na mão. Daqui se vê a estrada para a capital, e a fila que se forma nela nos dias de colheita.',
      clima: ['Uma casca vira devagar e fica de frente para vocês.', 'Um passarinho de madeira, pendurado num galho alto, gira.'],
      sentidos: { cheiro: 'casca seca, como pão velho', som: 'papel ao vento e, ao anoitecer, nomes', luz: 'aberta, de copa rala' },
      gente: 'Nenhum vivo sobe aqui, a não ser os meninos de recados, que penduram as fitas novas.'
    },
    pontos: [
      { id: 'nome', t: 'Ficar até o anoitecer e ouvir as cascas', desc: 'Ao anoitecer, as cascas sussurram o próprio nome. Os clareiros dizem que quem ouve de perto aprende o nome e não esquece nunca.', teste: { sv: 'sab', cd: 13 }, ok: { txt: 'Os nomes vêm baixo, um de cada vez, e vocês aprendem três: Tobias Musgo, Linde Cepa, Hobe sem sobrenome. Quando descem, vocês os dizem em voz alta na praça, e uma mulher larga o balde e chora de alívio, porque achou que ninguém mais lembrava o Hobe.', fx: [{ xp: 30 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Os nomes vêm todos ao mesmo tempo, e não param quando vocês tampam os ouvidos. Vocês descem com um deles na cabeça, repetindo, e só ele, a noite inteira.', fx: [{ cond: 'esquecido' }] }, uma: 1 },
      { id: 'estrada', t: 'Vigiar a estrada da capital', txt: 'Uma carroça de jarros vazios vindo da capital, devagar, com a lona amarrada. Atrás dela, a pé, dois sacerdotes da Seiva de túnica clara, sem pressa nenhuma. Na praça, alguém vê também, e começa a recolher as fitas dos varais.' }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:clareira_dizimo/interior': {
    n: 'O Ano Perdido',
    chamada: 'Entrar no Ano Perdido',
    variante: 'taverna',
    txt: {
      desc: 'A estalagem da Clareira tem o teto baixo, o fogo numa grade de pedra fechada e um passarinho de madeira na parede para cada pessoa da casa que pagou tudo. São sete. O estalajadeiro, de vinte e oito anos e barba branca, limpa os copos e conta os anos dos fregueses pela cor do cabelo, por hábito, e pede desculpas quando percebe.',
      clima: ['Alguém pergunta a idade de um forasteiro, e a sala inteira espera.', 'Um caçador do Dízimo paga uma rodada para todos, e ninguém bebe.', 'A brasa da grade estala, e três pessoas olham para a porta.'],
      sentidos: { cheiro: 'aguardente de bolota e lã molhada', som: 'conversa baixa, colheres e uma cantiga sem um pedaço', luz: 'baixa, de brasa fechada' },
      gente: 'Lenhadores de licença, tecelãs de casca e uma velha de vinte anos que observa da mesa do canto.'
    },
    pontos: [
      { id: 'rodada', t: 'Beber a rodada que o caçador pagou', txt: 'A aguardente desce quente. A sala inteira olha para vocês, e depois para o caçador, que sorri como quem ganhou uma aposta. O estalajadeiro recolhe os outros copos cheios e despeja de volta no barril, devagar, sem dizer nada.', fx: [{ rep: 'povo', v: -1 }] },
      { id: 'idade', t: 'Responder em voz alta quantos anos vocês têm', desc: 'Na Clareira, perguntar a idade de um forasteiro é um costume e uma conta. A sala inteira espera a resposta.', teste: { per: 'persuasao', cd: 12 }, ok: { txt: 'Vocês respondem com a verdade e uma piada sobre ela, e a sala ri, aliviada. Uma tecelã diz que vocês ainda têm muito para dar e um pedreiro diz que vocês ainda têm muito para viver, e os dois brigam sobre qual dos dois quis dizer.', fx: [{ xp: 15 }] }, falha: { txt: 'A resposta sai seca, e a sala faz as contas de cabeça, em silêncio, e alguém assobia baixo. Dali a pouco um menino de recados sai correndo na direção da casa do Mordomo.', fx: [{ rep: 'vida', v: -1 }] }, uma: 1 },
      /* a parteira é Avelã Bétula (js/martires_3.js): presa, vai para a Fogueira; salva, mora na Aldeia do Musgo */
      { id: 'parteira', t: 'Esperar a parteira que chega antes do amanhecer', se: [{ semFlag: 'mr_avela_morto' }, { semFlag: 'mr_avela_preso' }, { semFlag: 'mr_avela_salvo' }], txt: 'Ela entra com o frio da madrugada no xale, pede um copo de água de chuva e esquenta as mãos na grade, sem medo da brasa. Tem cheiro de sebo nos dedos. Antes de sair, olha para vocês e diz, como quem diz bom-dia: — A manhã vem. — E espera um pouco, para ver se alguém responde.' },
      { id: 'parteira_copo', t: 'Reparar no copo de água de chuva na beira da grade', se: { flag: 'mr_avela_morto' }, txt: 'Antes do amanhecer, o estalajadeiro põe um copo de água de chuva na beira da grade, perto da brasa, e não deixa ninguém beber. Era o da parteira que chegava com o frio da madrugada no xale. Quando a brasa baixa, ele joga a água fora, devagar, e lava o copo.' }
    ],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:clareira_dizimo/subsolo': {
    n: 'As Raízes da Árvore da Praça',
    chamada: 'Descer entre as raízes da praça',
    variante: 'raizes',
    txt: {
      desc: 'As raízes da árvore da praça descem fundo, num emaranhado onde caem as cascas que se soltam dos pulsos com o tempo. Aqui embaixo elas não sussurram: dormem, empilhadas, leves como palha. Há fitas de famílias que já não existem na aldeia, e as raízes cresceram por dentro de algumas, devagar, como quem abraça.',
      clima: ['Uma fita desbotada se mexe sem vento.', 'Lá em cima, passos na praça, abafados.'],
      sentidos: { cheiro: 'casca seca e terra fria', som: 'quase nada, e o quase nada é pior', luz: 'só a que vocês trouxerem' },
      gente: 'Às vezes, de madrugada, alguém desce com um saco vazio e sobe com ele cheio, e ninguém pergunta para onde leva.'
    },
    pontos: [
      { id: 'saco', t: 'Seguir o rastro de quem desce com um saco vazio', desc: 'No chão de raiz há um caminho batido, de alguém que desce sempre pelo mesmo lugar, à noite.', teste: { per: 'sobrevivencia', cd: 14 }, ok: { txt: 'O rastro sai por uma raiz oca até a mata, longe da aldeia, e termina num círculo de terra preta onde nada cresce. Cinza velha, misturada com terra para não se ver. Alguém leva as cascas caídas para queimar aqui, às escondidas, e sopra a cinza para o centro do mundo. No meio do círculo, três traços de cinza riscados numa pedra.', fx: [{ xp: 30 }, { flag: 'amb_vida_queima' }] }, falha: { txt: 'O rastro se perde entre raízes iguais. Vocês voltam com as mãos sujas de uma coisa preta que não é terra e lavam depressa, sem saber por quê.' }, uma: 1 },
      { id: 'fita', t: 'Desenterrar uma fita de família que não existe mais', txt: 'Fita vermelha, bordada com um nome que nenhuma casa da Clareira usa: Espinheiro. Uma família inteira, de uma vez. Lá em cima, quando vocês perguntam, a velha da mesa do canto fica um tempo calada e depois diz que os Espinheiro fizeram a Fila Vazia primeiro, sozinhos, um ano antes de todo mundo.' },
      { id: 'raiz', t: 'Tirar uma casca do abraço de uma raiz', desc: 'Uma raiz cresceu por dentro de uma casca caída, e o rosto seco aparece entre os nós da madeira.', teste: { per: 'medicina', cd: 15 }, ok: { txt: 'Vocês soltam a casca sem quebrá-la, devagar, como quem tira um espinho. Por um instante, o rosto seco parece mais leve. Lá em cima, na praça, uma casca se cala ao anoitecer, pela primeira vez em anos.', fx: [{ xp: 30 }] }, falha: { txt: 'A casca se parte no meio, seca como folha. A raiz se fecha em volta do pedaço que ficou, mais apertada.', fx: [{ trevas: 1 }] }, uma: 1 }
    ],
    encontros: [
      { p: 2, g: [['aranha_gigante', 2]] },
      { p: 1, g: [['arvore_desperta', 1]] }
    ],
    musica: 'subsolo',
    luz: 'trevas',
    perigo: 1
  },

  /* =====================================================================
     ROCA DA FIANDEIRA (o subsolo e Kundavar estão na parte 4)
     ===================================================================== */
  'lug:roca_fiandeira': {
    n: 'Roca da Fiandeira',
    txt: {
      desc: 'Uma árvore viva que cresceu em espiral, como fio enrolado num fuso, sem porta: só uma fenda na casca à altura de um homem, de onde sai um ar morno. De dentro vem o barulho, dia e noite, de uma roda de fiar. Na entrada, as cascas que os sacerdotes deixaram estão empilhadas como lenha, e algumas se mexem com o vento, e outras sem vento.',
      clima: ['Tec, tec, tec, e uma pausa, e tec.', 'Um fio branco, fino como cabelo, sai da fenda e se perde no ar.', 'A pilha de cascas mudou de lugar desde a manhã.'],
      sentidos: { cheiro: 'lã velha e casca seca', som: 'a roda de fiar, sem parar', luz: 'a da floresta, que fica mais cinzenta perto da torre' },
      gente: 'Ninguém mora perto. Os servos das Raízes do Coração fazem a volta larga e não contam as voltas da roda.'
    },
    pontos: [
      { id: 'espiral', t: 'Contar as voltas da espiral do tronco', txt: 'Sete voltas da raiz até onde o olho alcança, e em cada volta a casca é de uma cor: castanha, cinza, branca. A última volta, lá em cima, é branca como cabelo de velho, e se mexe, devagar, como se ainda estivesse sendo enrolada.' },
      { id: 'cascas', t: 'Examinar a pilha de cascas da entrada', desc: 'Os sacerdotes deixam aqui as cascas que vêm das aldeias. Ninguém sabe dizer o que acontece com elas depois.', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'As cascas de baixo da pilha estão mais finas que as de cima, como se alguma coisa as tivesse desfiado, fio a fio. Nas bordas, pontas de fio branco, presas, puxadas para dentro da fenda.', fx: [{ xp: 25 }] }, falha: { txt: 'Uma casca se vira quando vocês encostam, e vocês desistem de examinar o resto.', fx: [{ cond: 'amedrontado' }] }, uma: 1 },
      { id: 'fio', t: 'Puxar o fio branco que sai da fenda', desc: 'Um fio branco, fino como cabelo, sai da fenda e balança no ar. Do outro lado, a roda não para.', teste: { sv: 'con', cd: 13 }, ok: { txt: 'O fio vem, e vem, e vocês param antes de ver o fim. Ele é morno, e cheira a gente. Lá dentro, a roda dá uma volta mais lenta, e depois volta ao ritmo. Vocês enrolam o pedaço que puxaram e ele fica leve na mão, como um dia que não se viveu.', fx: [{ xp: 20 }] }, falha: { txt: 'O fio puxa de volta. Quem segurava sente, de repente, as juntas da mão doerem como as de um velho, e solta.', fx: [{ cond: 'envelhecido' }] }, uma: 1 }
    ],
    musica: 'masmorra',
    luz: 'penumbra',
    perigo: 1,
    encontros: [
      { p: 2, g: [['driade', 2]] },
      { p: 1, g: [['arvore_desperta', 1], ['aranha_gigante', 1]] }
    ]
  },
  'lug:roca_fiandeira/ceu': {
    n: 'O Céu Fiado',
    chamada: 'Olhar o céu sobre a torre',
    variante: 'aereo',
    txt: {
      desc: 'Sobre a Roca, as nuvens não andam: são puxadas. Vêm de todos os lados, finas como lã cardada, e se torcem num fio branco que desce, girando, até o alto da espiral. O céu em volta fica ralo, gasto, como pano velho visto contra a luz.',
      clima: ['Uma nuvem inteira se desfia em menos de uma hora.', 'Pássaros voam em volta da torre e não pousam.'],
      sentidos: { cheiro: 'ar seco, sem cheiro de nada', som: 'a roda, até aqui, abafada', luz: 'gasta, sem sombra' }
    },
    pontos: [
      { id: 'nuvem', t: 'Escolher uma nuvem e ver quanto ela dura', txt: 'Vocês escolhem uma, grande, com forma de mastodonte. Ela chega devagar, se estica, perde as patas, depois a tromba, depois as costas, e entra no fio inteira. No lugar dela o céu fica com uma mancha clara, como roupa que perdeu a cor.' },
      { id: 'idade', t: 'Contar quanto tempo passou olhando', desc: 'Os servos dizem que quem olha muito o céu da Roca perde a conta do dia.', teste: { sv: 'sab', cd: 13 }, ok: { txt: 'Vocês desviam os olhos a tempo. O sol está onde estava. Foi só o céu que envelheceu um pouco, não vocês.', fx: [{ xp: 15 }] }, falha: { txt: 'Quando desviam os olhos, o sol já está do outro lado. Passou o dia. Ninguém do grupo sabe dizer como.', fx: [{ dias: 1 }] } }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     BOSQUE DOS ENFORCADOS (o subsolo e Kundavar estão na parte 4)
     ===================================================================== */
  'lug:bosque_enforcados': {
    n: 'Bosque dos Enforcados',
    txt: {
      desc: 'Na borda da floresta, onde Aelvarin encosta na Planície, os elfos penduram pelos pulsos os humanos que fogem do Dízimo. As árvores cresceram em volta dos corpos e agora eles fazem parte delas: um braço que é galho, um rosto que é nó, um pé que é raiz. O vento passa e o bosque inteiro range, como gente que muda de posição para dormir.',
      clima: ['Pétalas brancas caem de uma árvore que não está em flor.', 'Um rosto no tronco abre os olhos e fecha.', 'Ao longe, um berrante de caçador, e outro responde.'],
      sentidos: { cheiro: 'flor branca e madeira úmida', som: 'o rangido dos galhos e, às vezes, um nome', luz: 'cinza-esverdeada, entre pés pendurados' },
      gente: 'Caçadores do Dízimo de passagem, famílias que vêm reconhecer parentes pelo nó do tronco e, de noite, gente que não quer ser vista cortando corda.'
    },
    pontos: [
      { id: 'nome', t: 'Ler os nomes talhados na base dos troncos', txt: 'Em cada tronco, à altura do joelho, um nome talhado a faca, por alguém que veio depois: Davo, Jana, os dois Arrudo, Petra das Duas Margens. Alguns nomes foram talhados por cima de outros, e uns poucos têm uma bolinha de mel endurecida no pé, para Bhadu abrir o caminho de quem não chegou.' },
      { id: 'podadores', t: 'Procurar o sinal dos que queimam árvore', desc: 'Corre que os Podadores, que dizem que árvore é madeira e madeira queima, deixam sinais no Bosque para quem sabe ler.', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'Num tronco sem rosto, um corte de machado em forma de folha partida, e embaixo, raspado com unha, um verso: "árvore é madeira". A casca em volta do corte está preta, de fogo pequeno, apagado depressa.', fx: [{ xp: 25 }, { flag: 'amb_vida_podadores' }] }, falha: { txt: 'Só troncos, rostos e nomes. E um caçador encostado numa árvore, que observa vocês procurando.' }, uma: 1 },
      { id: 'conversar', t: 'Conversar com um rosto que virou nó', desc: 'Num tronco grosso, um rosto de homem, liso de casca, mexe os lábios quando ninguém olha.', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Vocês falam com ele como se fala com um morto da casa, baixo e sem pressa. Ele não responde, mas um galho que era o braço dele desce devagar e aponta para o leste, para a Clareira, e fica lá, apontando.', fx: [{ xp: 25 }] }, falha: { txt: 'O rosto abre a boca e de dentro sai uma pétala branca, só uma, e mais nada. Vocês ficam com vontade de fugir para algum lugar, sem saber qual.', fx: [{ cond: 'amedrontado' }] }, uma: 1 }
    ],
    musica: 'masmorra',
    luz: 'penumbra',
    perigo: 1,
    encontros: [
      { p: 2, g: [['l_cacador_dizimo', 1], ['n_cacador_dizimo', 2]] },
      { p: 2, g: [['driade', 2]] },
      { p: 1, g: [['arvore_desperta', 1]] },
      { p: 1, g: [['lobo_atroz', 2]] }
    ]
  },
  'lug:bosque_enforcados/ceu': {
    n: 'O Céu Entre os Pés',
    chamada: 'Olhar o céu entre os galhos',
    variante: 'aereo',
    txt: {
      desc: 'Deitado no chão do Bosque, o céu se vê por entre pés pendurados, alguns de bota, alguns descalços, alguns já raiz. Os corvos não pousam aqui: dão voltas, altos, como se esperassem uma autorização. À noite, entre os pés, as estrelas da Foice Curta aparecem mais perto do que em qualquer outro lugar.',
      clima: ['Um corvo dá a mesma volta pela décima vez.', 'Um pé balança, sozinho, sem vento.'],
      sentidos: { cheiro: 'flor e chuva que não cai', som: 'corvos altos e o ranger dos galhos', luz: 'recortada em formas de gente' }
    },
    pontos: [
      { id: 'corvos', t: 'Perguntar aos corvos por que não descem', txt: 'Um corvo velho, de penas brancas na cabeça, desce até o galho mais baixo e olha para vocês de lado. Depois olha para os pés pendurados, e para cima, e grasna uma vez, ofendido, como quem diz que aqui a carne é das árvores, e que isso é contra a lei dos corvos.' },
      { id: 'foice', t: 'Rezar para a Foice Curta não descer', desc: 'Os fugitivos rezam para a Foice Curta não tocar o Bosque, porque dizem que nessa noite os caçadores não erram.', teste: { per: 'religiao', cd: 12 }, ok: { txt: 'A reza é velha e simples, e a voz de vocês se junta a outras, longe, que rezam a mesma coisa no escuro do Bosque. Gente escondida. Ninguém se mostra. Mas, ao amanhecer, há uma bolinha de mel ao lado de cada um de vocês.', fx: [{ xp: 15 }, { cond: 'abencoado' }] }, falha: { txt: 'A reza ecoa alto demais. Um berrante responde, perto.' } }
    ],
    musica: 'ceu',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:bosque_enforcados/alto': {
    n: 'As Copas dos Pendurados',
    chamada: 'Subir nas copas do Bosque',
    variante: 'torre',
    txt: {
      desc: 'Subir no Bosque é subir por gente: os galhos baixos foram braços, os nós são joelhos. Lá no alto as copas se fecham num teto verde, e entre as folhas balançam as cordas mais novas, de casca trançada com espinho, ainda sem ninguém. Daqui se vê, para um lado, a floresta dourada; para o outro, a terra vermelha da Planície e o brilho das mil espadas.',
      clima: ['Uma corda nova balança, esperando.', 'O vento traz cheiro de ferro de um lado e de flor do outro.'],
      sentidos: { cheiro: 'flor e ferro, cada um de um lado', som: 'as cordas rangendo e, longe, tambores', luz: 'dourada a leste, vermelha a oeste' },
      gente: 'Ninguém, a não ser, de vez em quando, um caçador amarrando corda nova para a próxima temporada.'
    },
    pontos: [
      { id: 'cordas', t: 'Cortar as cordas novas, ainda vazias', desc: 'As cordas de casca trançada com espinho esperam, prontas, os próximos fugitivos. Cortá-las é crime contra a Seiva.', teste: { per: 'atletismo', cd: 14 }, ok: { txt: 'Vocês cortam todas as que alcançam, e elas caem no mato lá embaixo como cobras mortas. Amanhã os caçadores vão amarrar outras, mas amanhã é amanhã.', fx: [{ xp: 25 }, { rep: 'vida', v: -1 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O espinho da corda entra fundo na mão de quem cortava, e a corda não corta. O sangue pinga lá embaixo, e um rosto de tronco abre a boca para beber.', fx: [{ dano: '1d6', t: 'perf' }] }, uma: 1 },
      { id: 'longe', t: 'Procurar a bodega escondida entre o Bosque e a Clareira', desc: 'Os fugitivos falam de uma taverna de troncos, escondida, onde se vende um gole do que é nosso.', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Entre o Bosque e a Clareira, quase engolido pelas raízes, um telhado de troncos meio enterrado, sem fumaça nenhuma, e uma trilha batida demais para não ser segredo.', fx: [{ descobre: 'm2_bodega' }] }, falha: { txt: 'Só mata fechada. Se há uma bodega ali, ela sabe se esconder.' } }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 1,
    encontros: [{ p: 1, g: [['l_cacador_dizimo', 1]] }, { p: 1, g: [['aranha_gigante', 2]] }]
  },

  /* =====================================================================
     PONTE DE RAÍZES
     ===================================================================== */
  'lug:m2_ponte_raizes': {
    n: 'Ponte de Raízes',
    txt: {
      desc: 'A ponte nasce de um tronco grosso como uma torre e se lança sobre o desfiladeiro em raízes trançadas, vivas, que rangem com o vento. Lá embaixo não há fundo, só uma névoa verde que sobe e desce como um peito. O tronco do começo é liso e escuro, gasto de mãos humanas; quem encosta a mão nele dá um ano à ponte, e a ponte deixa passar.',
      clima: ['Um viajante chega do outro lado com fios brancos novos e passa a mão no cabelo.', 'A névoa verde sobe até o meio da ponte e desce.', 'Nos galhos em volta, fios de cabelo branco presos, balançando.'],
      sentidos: { cheiro: 'seiva fresca e névoa', som: 'as raízes rangendo e o vento nas fendas', luz: 'verde, vinda de baixo' },
      gente: 'Um guardião élfico que lê sem levantar os olhos, raizaleiros que contam a idade em travessias e, na beira da trilha, gente que espera há horas, contando nos dedos se ainda tem um ano.'
    },
    pontos: [
      { id: 'fios', t: 'Contar os fios brancos presos nos galhos', txt: 'Centenas. Os raizaleiros têm o costume de arrancar o primeiro fio branco que a ponte deixa e prender num galho da margem, para que a ponte saiba que eles notaram. Alguns galhos estão tão cheios que parecem nevados.' },
      { id: 'pedir', t: 'Pedir ao guardião que a ponte beba de um só por todos', desc: 'O guardião diz que a ponte bebe um ano de cada um. Mas a lei não diz que o ano tem de ser de quem passa.', teste: { per: 'persuasao', cd: 16 }, ok: { txt: 'O elfo levanta os olhos do livro pela primeira vez, interessado, como quem acha uma pergunta nova depois de duzentos anos. Pensa. Diz que sim, que a ponte não se importa de quem vem o ano, desde que venha inteiro. Alguém do grupo encosta a mão por todos, e o cabelo dele ganha uma mecha branca, larga, que nunca mais sai.', fx: [{ xp: 40 }, { cond: 'envelhecido', em: 'escolher' }] }, falha: { txt: '— Um de cada vez — repete o guardião, sem levantar os olhos. — Seiva clara.' }, uma: 1 },
      { id: 'enganar', t: 'Encostar uma luva cheia de palha no tronco', desc: 'Um raizaleiro jura que o avô atravessou uma vez enganando a ponte com uma mão falsa.', teste: { per: 'prestidigitacao', cd: 17 }, ok: { txt: 'A ponte bebe a palha, devagar, e a palha fica branca. O guardião vê, fecha o livro e ri pela primeira vez em um século, e diz que vai deixar passar porque a piada foi boa, mas que a ponte não vai esquecer o rosto de vocês.', fx: [{ xp: 35 }, { flag: 'amb_vida_ponte_enganada' }] }, falha: { txt: 'A ponte não bebe palha. As raízes se fecham em volta da luva e do pulso dentro dela, e bebem o pulso.', fx: [{ cond: 'envelhecido' }, { dano: '1d6', t: 'necro' }] }, uma: 1 }
    ],
    musica: 'explorar',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_ponte_raizes/alto': {
    n: 'O Topo do Tronco do Começo',
    chamada: 'Subir no tronco do começo',
    variante: 'torre',
    txt: {
      desc: 'O tronco de onde a ponte nasce é oco e tem uma escada de raiz por dentro, que o guardião usa para ver as duas margens. Lá de cima a ponte parece um fio jogado sobre a fenda, e as aldeias do Raizal aparecem todas do lado errado, longe dos campos que lavram.',
      clima: ['Um gavião dá voltas sobre a fenda e não desce.', 'A ponte, vista de cima, se mexe como uma coisa viva.'],
      sentidos: { cheiro: 'madeira oca e vento', som: 'o uivo da fenda, embaixo', luz: 'larga, de serra' },
      gente: 'O guardião sobe aqui ao amanhecer, sempre, e olha uma clareira escondida entre os pinheiros, ao norte, muito tempo.'
    },
    pontos: [
      { id: 'longe', t: 'Olhar o que o guardião olha ao norte', desc: 'Ao norte, entre pinheiros escuros, o guardião sempre olha o mesmo ponto.', teste: { per: 'percepcao', cd: 12 }, ok: { txt: 'Uma clareira pequena, silenciosa, cercada de pinheiros, e no meio uma pedra lisa coberta de alguma coisa branca que brilha ao sol, como geada. Fios de cabelo, milhares.', fx: [{ descobre: 'm2_cova_elfo' }, { xp: 15 }] }, falha: { txt: 'Pinheiros, pinheiros, e uma névoa. O guardião percebe que vocês olham e para de olhar.' } },
      { id: 'margens', t: 'Contar as aldeias do lado errado', txt: 'Seis aldeias do lado de cá, os campos todos do lado de lá. Cada colheita, cada ida ao campo, cada volta: dois anos por dia de trabalho. Os raizaleiros plantam pouco e morrem cedo, e os elfos dizem que é por preguiça.' }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_ponte_raizes/subsolo': {
    n: 'A Névoa Verde da Fenda',
    chamada: 'Descer pelas raízes da fenda',
    variante: 'raizes',
    txt: {
      desc: 'Por baixo da ponte, as raízes descem pela parede da fenda como cordas, e dá para descer por elas até onde a névoa verde começa. A névoa é morna e úmida e respira: sobe, para, desce. Dentro dela, mais embaixo, outras raízes, mais grossas, vindas de longe, de debaixo da floresta, atravessam a fenda de lado, como pontes que ninguém usa.',
      clima: ['A névoa sobe até a cintura e para, como quem decide.', 'Um fio branco desce na névoa, girando, e some.'],
      sentidos: { cheiro: 'seiva quente e pedra', som: 'a respiração da névoa, enorme', luz: 'verde, de dentro da névoa' },
      gente: 'Ninguém. Mas nas raízes de baixo há marcas de mãos, recentes, de quem descia para não pagar a ponte.'
    },
    pontos: [
      { id: 'travessia', t: 'Atravessar a fenda pelas raízes de baixo, sem pagar', desc: 'As raízes que cruzam a fenda dentro da névoa não bebem de ninguém. Mas a névoa esconde onde elas acabam.', teste: { per: 'atletismo', cd: 16 }, ok: { txt: 'Mão na raiz, pé na raiz, o vazio respirando embaixo. Vocês chegam do outro lado sem um fio branco a mais, cobertos de névoa e de orgulho. Lá em cima, o guardião não viu, ou fingiu.', fx: [{ xp: 40 }] }, falha: { txt: 'A raiz escorrega e alguém fica pendurado pelos braços sobre o nada, até que a névoa sobe, morna, e o empurra de volta para a parede, quase com carinho. Vocês voltam por onde vieram.', fx: [{ dano: '2d6', t: 'cont', em: 'aleatorio' }] }, uma: 1 },
      { id: 'respirar', t: 'Respirar fundo a névoa verde', txt: 'Ela tem gosto de seiva e de leite. Um formigamento sobe pelas pernas, quente, e as feridas antigas param de doer. Depois vem uma saudade sem dono, como se vocês tivessem sonhado com uma casa onde nunca moraram.', fx: [{ cura: '1d8', em: 'todos' }, { trevas: 1 }] },
      { id: 'marcas', t: 'Seguir as marcas de mão de quem descia', txt: 'As marcas terminam numa saliência de pedra, dentro da névoa, onde alguém deixou uma trouxa: pão de bolota mofado, uma fita de família e um bilhete dobrado, que diz só "do outro lado tem um barco". Quem deixou não voltou para buscar.' }
    ],
    encontros: [
      { p: 2, g: [['srd_enxame_morcegos', 2]] },
      { p: 1, g: [['aranha_gigante', 3]] },
      { p: 1, g: [['srd_estirge', 4]] }
    ],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 2
  },
  'lug:m2_ponte_raizes/ceu': {
    n: 'O Céu Sobre a Fenda',
    chamada: 'Olhar o céu da fenda',
    variante: 'aereo',
    txt: {
      desc: 'O céu sobre o Raizal é uma faixa estreita entre duas paredes de pedra, e de dentro da fenda parece um rio azul correndo lá em cima. Gaviões passam de margem a margem sem pagar nada a ninguém.',
      clima: ['Um gavião atravessa a fenda num só bater de asas.', 'A névoa verde sobe tanto que encosta no céu.'],
      sentidos: { cheiro: 'vento de serra', som: 'gaviões gritando', luz: 'uma faixa só, azul' }
    },
    pontos: [
      { id: 'gaviao', t: 'Invejar os gaviões que não pagam', txt: 'Um raizaleiro sentado do lado de vocês diz que, quando morrer, quer voltar gavião. A mulher dele diz que ele vai voltar ponte, de tanto que já deu a ela. Os dois riem, e depois ficam um tempo sem rir.' },
      { id: 'rio', t: 'Seguir com os olhos o rio de céu até o fim', desc: 'A faixa de céu corre entre as paredes da fenda até onde a vista alcança.', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'No fim da fenda, longe, a faixa de céu se abre sobre uma costa, e no mar há barcos pequenos, sem vela, saindo para o norte. A Orla das Gaivotas.', fx: [{ xp: 15 }] }, falha: { txt: 'A faixa de céu se estreita até virar um fio e some. O pescoço dói.' } }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     COVA DO VELHO ELFO
     ===================================================================== */
  'lug:m2_cova_elfo': {
    n: 'Cova do Velho Elfo',
    txt: {
      desc: 'Uma clareira pequena e silenciosa, cercada de pinheiros escuros, com uma cova de terra comum no meio e uma pedra lisa sem nome em cima. Sobre a pedra, centenas de fios de cabelo branco, presos com cera, com resina, com nós, tão finos que só se veem quando o vento passa. Os humanos vêm em segredo deixar mais. A Seiva manda arrancar toda lua.',
      clima: ['Um fio de cabelo branco se solta da pedra e voa para o norte.', 'Uma tesoura de poda brilha esquecida no musgo.', 'O silêncio aqui é diferente: parece velho.'],
      sentidos: { cheiro: 'pinheiro, cera e terra revirada', som: 'quase nada, e o vento nos fios', luz: 'cinzenta, de pinheiro' },
      gente: 'Clareiros e raizaleiros de passagem, de cabeça baixa, que deixam um fio e vão embora depressa, e às vezes alguém de manto élfico, ajoelhado, que esconde as mãos.'
    },
    pontos: [
      { id: 'fio', t: 'Deixar um fio de cabelo na pedra', txt: 'O fio de vocês fica preso na cera, entre os outros. É o único escuro. Dali a pouco, um raizaleiro que chega para deixar o dele vê, sorri e prende o dele bem ao lado, como quem põe uma flor perto de outra.' },
      { id: 'tesoura', t: 'Esconder a tesoura de poda do jardineiro da Seiva', desc: 'Toda lua um jardineiro da Seiva vem arrancar os fios da pedra com uma tesoura de prata. Hoje ele esqueceu a tesoura no musgo.', teste: { per: 'furtividade', cd: 13 }, ok: { txt: 'Vocês enterram a tesoura fundo, debaixo de um pinheiro, onde nenhuma raiz vai devolver. Na próxima lua, o jardineiro vai ter de arrancar os fios com os dedos, um por um, e vai demorar. Alguns vão ficar.', fx: [{ xp: 25 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Passos na trilha. O jardineiro voltou para buscar a tesoura e encontra a mão de vocês nela. Ele não diz nada, pega de volta e anota alguma coisa.', fx: [{ rep: 'vida', v: -1 }] }, uma: 1 },
      { id: 'avos', t: 'Perguntar às avós o que elas dizem dele', txt: 'Uma raizaleira de cabelo inteiro branco, de trinta anos, ri baixo. — Os clareiros dizem que ele foi o único que parou de beber. As avós dizem que ele foi o único que morreu. Não é a mesma coisa, moço. Não é a mesma coisa.' }
    ],
    musica: 'luto',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_cova_elfo/ceu': {
    n: 'O Céu do Que Envelheceu',
    chamada: 'Olhar o céu da cova',
    variante: 'mitico',
    txt: {
      desc: 'Sobre a cova as estrelas parecem menos firmes que no resto de Aelvarin, mais baças, como se aqui também o tempo passasse para elas. Uma delas, baixa sobre os pinheiros, é amarela como uma vela, e pisca devagar, como olho de velho cansado.',
      clima: ['A estrela amarela pisca, e um pinheiro range.', 'Uma estrela cai e ninguém pede nada.'],
      sentidos: { cheiro: 'pinheiro frio', som: 'nenhum', luz: 'baça, de estrela gasta' }
    },
    pontos: [
      { id: 'estrela', t: 'Observar a estrela amarela até ela piscar', desc: 'Os raizaleiros dizem que a estrela amarela sobre a cova só existe desde que o elfo morreu.', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Ela pisca uma vez por fôlego de velho, devagar, e a cada piscada fica um nada mais fraca. Vocês entendem por que os clareiros vêm aqui: é o único lugar de Aelvarin onde até uma estrela tem idade.', fx: [{ xp: 25 }] }, falha: { txt: 'A estrela não pisca enquanto vocês olham. Pisca, dizem os de perto, quando vocês desviam.' } },
      { id: 'pedido', t: 'Pedir à estrela cansada o que se pede às estrelas', txt: 'Não acontece nada, e é bom. Um raizaleiro diz que aqui não se pede nada a ninguém, porque o elfo não pediu nada a ninguém, e por isso morreu de velho e em paz, coisa que nenhum outro elfo conseguiu.' }
    ],
    musica: 'ceu',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_cova_elfo/subsolo': {
    n: 'Debaixo da Pedra Lisa',
    substitui: ['pontos'],
    chamada: 'Descer entre as raízes dos pinheiros',
    variante: 'raizes',
    txt: {
      desc: 'As raízes dos pinheiros em volta da cova descem e se fecham num nó largo, fundo, por baixo da pedra lisa, como dedos segurando alguma coisa. Os fios de cabelo branco que caem da pedra descem com a chuva e se enrolam nelas, e as raízes daqui são brancas na ponta. Não há seiva nenhuma. É a única terra seca de Aelvarin.',
      clima: ['Uma raiz branca se mexe, só um pouco.', 'Terra seca caindo devagar, sem barulho.'],
      sentidos: { cheiro: 'terra seca e cera', som: 'nada, absolutamente', luz: 'nenhuma' },
      gente: 'Ninguém. A terra daqui não deixa marca de pé.'
    },
    pontos: [
      { id: 'cavar', t: 'Cavar até a cova', desc: 'O nó de raízes guarda alguma coisa embaixo da pedra. Cavar é profanar, e é crime para as duas leis, a dos elfos e a dos clareiros.', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'Vocês param antes da primeira pá. A mão recusa. As raízes brancas, como se tivessem visto, afrouxam o nó um pouco, o bastante para mostrar, por entre os dedos de madeira, um pedaço de manto élfico cinzento, velho e remendado, como o de um homem pobre.', fx: [{ xp: 30 }] }, falha: { txt: 'Vocês cavam. A terra seca escorre de volta tão depressa quanto sai, e depois de uma hora o buraco é do mesmo tamanho, e alguém do grupo tem fios brancos novos no cabelo.', fx: [{ cond: 'envelhecido' }, { trevas: 1 }] }, uma: 1 },
      { id: 'raiz', t: 'Encostar a mão numa raiz de ponta branca', txt: 'A raiz é fria e seca, e não bate. Em toda Aelvarin as raízes batem; esta não. Quem encosta tem, por um instante, a sensação de estar velho e cansado e em paz, e não quer tirar a mão, e tira.' }
    ],
    musica: 'luto',
    luz: 'trevas',
    perigo: 0
  },

  /* =====================================================================
     O ALAMBIQUE (a adega e Kundavar estão na parte 4)
     ===================================================================== */
  'lug:m2_alambique': {
    n: 'O Alambique',
    txt: {
      desc: 'Um castelo de cobre verde e madeira viva, de chaminés de tronco e tubos que entram no chão e saem nos galhos, onde o Dízimo vira seiva. O cheiro chega antes: pão quente, leite morno, cabelo queimado, e por baixo de tudo um doce que gruda no fundo da boca. No pátio, carroças descarregam jarros lacrados com cera verde, e criados de coleira os carregam em fila, sem um cabelo escuro entre eles.',
      clima: ['Uma caldeira solta um suspiro de vapor, e o pátio inteiro cheira a leite.', 'Um elfo de avental boceja, coisa que nenhum outro elfo faz.', 'Um jarro cai, e todos param até ver se rachou.'],
      sentidos: { cheiro: 'pão, leite, cabelo queimado e doce', som: 'borbulhar de caldeiras e passos de fila', luz: 'esverdeada, de cobre e vapor' },
      gente: 'Destiladores élficos com olheiras, os únicos cansados da floresta; criados humanos de coleira; e guardas que ninguém vê piscar.'
    },
    pontos: [
      { id: 'copo', t: 'Recusar o copo que oferecem na entrada', desc: 'Na porta do Alambique, um criado oferece a cada visitante um copinho de cristal com um dedo de seiva, cortesia da casa.', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'Vocês recusam com educação. O criado sorri, aliviado, e sussurra que o copo é de boas-vindas e de medida: quem bebe na entrada fica com o gosto, e quem fica com o gosto volta. Ele volta todo dia. Está no quarto ano.', fx: [{ xp: 20 }] }, falha: { txt: 'Vocês bebem, por educação. O gosto é de casa, de mãe, de dia de sol, e não sai da boca por uma semana, e por uma semana vocês pensam no Alambique antes de dormir.', fx: [{ cura: '1d8' }, { trevas: 1 }] }, uma: 1 },
      { id: 'olheiras', t: 'Perguntar a um destilador por que ele parece cansado', txt: 'O elfo olha para vocês com uma surpresa sincera, depois com uma tristeza educada. — Porque eu vejo de onde vem — diz. — Os outros só bebem. — E volta para a caldeira, e não fala mais.' },
      { id: 'pedras', t: 'Procurar nos alicerces as pedras do templo derrubado', desc: 'Os velhos das Clareiras dizem que as pedras de um templo derrubado foram usadas nos alicerces do Alambique.', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'No canto norte do alicerce, entre pedras brutas, três pedras lisas e lavradas, de outra cor, com um pedaço de relevo: uma mão aberta, de mulher, segurando outra mão, e o resto quebrado. Alguém, há pouco, deixou na fresta uma bolinha de mel.', fx: [{ xp: 35 }, { flag: 'amb_vida_pedras' }] }, falha: { txt: 'Pedra, cobre e raiz. Um guarda se aproxima para saber o que vocês tanto olham no chão.' }, uma: 1 }
    ],
    musica: 'palacio',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_alambique/alto': {
    n: 'As Chaminés de Tronco',
    chamada: 'Subir às chaminés do Alambique',
    variante: 'muralha',
    txt: {
      desc: 'No alto do Alambique, as chaminés são troncos ocos que sobem da madeira viva e soltam um vapor doce, branco, que não é fumaça e por isso não é crime. As passarelas de cobre entre elas estão verdes de tempo e quentes de vapor. Daqui se vê a costa de Cobre Verde, os jarros em fila nas estradas e, ao leste, uma encosta inteira embrulhada em pano branco.',
      clima: ['O vapor doce sobe e as folhas das árvores em volta se fecham.', 'Uma passarela de cobre estala de calor.'],
      sentidos: { cheiro: 'leite fervido e cabelo queimado', som: 'o assobio do vapor', luz: 'branca de vapor, verde de cobre' },
      gente: 'Limpadores de chaminé humanos, presos por corda, de rosto vermelho do vapor e cabelo branco.'
    },
    pontos: [
      { id: 'longe', t: 'Olhar a encosta embrulhada em pano branco', desc: 'A leste, uma encosta inteira parece coberta por um pano branco e grosso, que brilha ao sol.', teste: { per: 'percepcao', cd: 12 }, ok: { txt: 'Não é pano: é teia, das raízes às copas, e lá no alto sombras do tamanho de bois se mexem devagar. A Sedaria das Aranhas.', fx: [{ descobre: 'm2_sedaria' }] }, falha: { txt: 'O vapor sobe, e a encosta some atrás dele.' } },
      { id: 'vapor', t: 'Pôr a mão no vapor doce', txt: 'É quente e pegajoso, e deixa na pele uma camada fina, dourada, que não sai com água. Um limpador de chaminé ri sem som e mostra os próprios braços, dourados até o ombro. — Doze anos aqui — diz. — Da cintura para cima, sou eterno.' },
      { id: 'tampa', t: 'Tampar uma chaminé com a capa, por um instante', desc: 'Um limpador conta que, quando uma chaminé entope, a caldeira de baixo chia e os destiladores correm.', teste: { per: 'atletismo', cd: 14 }, ok: { txt: 'A chaminé engasga, a caldeira de baixo chia como bicho, e lá no pátio os destiladores correm, pela primeira vez em séculos. Os limpadores assistem calados, com uma alegria que não podem mostrar. Vocês soltam antes que alguém olhe para cima.', fx: [{ xp: 25 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O vapor queima as mãos através da capa, e a capa fica dourada e dura como casca.', fx: [{ dano: '1d6', t: 'fogo' }] }, uma: 1 }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_alambique/interior': {
    n: 'O Galpão das Etiquetas',
    substitui: ['pontos'],
    chamada: 'Entrar no galpão das etiquetas',
    variante: 'oficina',
    txt: {
      desc: 'Um galpão comprido onde os jarros chegam das aldeias e são pesados, conferidos e etiquetados antes das caldeiras. Balanças de cobre, mesas de casca, pilhas de etiquetas em branco e um livro grande, aberto, onde um escrivão humano anota tudo com letra bonita. Cada jarro tem o nome de uma aldeia, a estação e o peso em anos, e um número pequeno a carvão, que é de uma pessoa.',
      clima: ['O escrivão sopra a tinta para secar, e a página voa um pouco.', 'Uma balança desce devagar, como quem pensa.'],
      sentidos: { cheiro: 'cera verde e tinta', som: 'balanças, pena e o borbulhar de longe', luz: 'clara, de janela alta' },
      gente: 'Um escrivão de letra bonita e mão que treme, e criados que trazem e levam jarros sem perguntar o que é o número a carvão.'
    },
    pontos: [
      { id: 'numero', t: 'Perguntar ao escrivão o que é o número a carvão', desc: 'O escrivão anota em cada jarro um número pequeno, a carvão, que não aparece na etiqueta.', teste: { per: 'persuasao', cd: 14 }, ok: { txt: 'Ele baixa a voz. O número é o lugar da pessoa na fila da colheita. Os Mordomos querem saber se os jarros dos primeiros da fila pesam mais que os dos últimos. Pesam. Os primeiros dão mais, e ninguém diz a eles.', fx: [{ xp: 25 }] }, falha: { txt: '— Contabilidade — diz ele, e vira a página.' }, uma: 1 },
      { id: 'etiqueta', t: 'Trocar a etiqueta de um jarro de aldeia pobre', desc: 'Um jarro com a etiqueta da Clareira do Dízimo está na balança, ao lado de um jarro de Folhavelha, mais pesado.', teste: { per: 'prestidigitacao', cd: 15 }, ok: { txt: 'Vocês trocam as etiquetas enquanto o escrivão sopra a tinta. Na conta desta estação, a Clareira pagou mais do que devia e vai ter crédito na próxima. O escrivão, se viu, não diz.', fx: [{ xp: 30 }, { rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }] }, falha: { txt: 'A etiqueta rasga na mão. O escrivão vê, empalidece e escreve uma etiqueta nova, igual à velha, e diz que vocês não estiveram aqui, e que ele também não.' }, uma: 1 }
    ],
    musica: 'interior',
    luz: 'penumbra',
    perigo: 0
  },

  /* =====================================================================
     POUSO DOS CAÇADORES
     ===================================================================== */
  'lug:m2_pouso_cacadores': {
    n: 'Pouso dos Caçadores',
    txt: {
      desc: 'Um pavilhão de madeira clara nas copas, a vinte braças do chão, crescido em volta de três troncos, sem um prego. Sobe-se por uma escada de raiz que se recolhe sozinha. Lá em cima, o salão é bonito como uma capela e silencioso como uma, e a parede do fundo é coberta de tranças de cabelo humano, em fileiras retas, cada uma com uma plaquinha: aldeia, estação, nome.',
      clima: ['Uma coruja branca pousa no parapeito e vira a cabeça para vocês.', 'A escada de raiz se recolhe depois que alguém sobe.', 'Um caçador encera uma rede de corda com espinho.'],
      sentidos: { cheiro: 'madeira clara, cera e pena', som: 'corujas e o silêncio de gente treinada', luz: 'clara, de copa aberta' },
      gente: 'Caçadores élficos que nunca correm e nunca erram, e um humano ou outro, de coleira, servindo água.'
    },
    pontos: [
      { id: 'corujas', t: 'Ver os caçadores soltarem as corujas ao anoitecer', txt: 'Uma a uma, as corujas brancas saem do pavilhão e somem no escuro da floresta, sem bater asa, sem barulho. Cada uma leva uma tira de pano no pé, com o cheiro de alguém que fugiu. Até de manhã, alguma vai voltar e pousar numa árvore, e ficar lá, olhando para baixo.' },
      { id: 'trabalho', t: 'Pedir trabalho de caçador do Dízimo', desc: 'O Pouso paga bem, em folha dourada e em isenção, a quem traz de volta um fugitivo. A chefe do Pouso olha para vocês como quem pesa.', teste: { per: 'enganacao', cd: 14 }, ok: { txt: 'Vocês fingem interesse o bastante para ver os mapas das rotas de fuga sobre a mesa: as trilhas do Bosque, os barcos da Orla, a passagem da Ponte. Memorizam o que dá, recusam o contrato com uma desculpa boa e descem a escada antes que ela se recolha.', fx: [{ xp: 30 }, { flag: 'amb_vida_rotas' }] }, falha: { txt: 'A chefe sorri e diz que gente de fora não engana coruja. A escada de raiz demora muito a descer.', fx: [{ rep: 'vida', v: -1 }] }, uma: 1 },
      { id: 'tranca', t: 'Tirar uma trança da parede para devolver à família', desc: 'Cada trança tem uma plaquinha com aldeia e nome. Algumas são muito curtas.', teste: { per: 'furtividade', cd: 16 }, ok: { txt: 'Vocês tiram uma trança castanha, de plaquinha da Clareira do Dízimo, e a escondem por dentro da roupa. Ninguém viu. Na parede fica um pino de prata vazio, que vai ser notado amanhã, e um lugar que ninguém vai conseguir encher de novo.', fx: [{ xp: 30 }, { flag: 'amb_vida_tranca' }, { rep: 'vida', v: -1 }] }, falha: { txt: 'Uma coruja grita. Todos os caçadores do salão viram a cabeça ao mesmo tempo, como as corujas.', fx: [{ rep: 'vida', v: -2 }] }, uma: 1 }
    ],
    musica: 'palacio',
    luz: 'dia',
    perigo: 1,
    encontros: [{ p: 2, g: [['l_cacador_dizimo', 2]] }, { p: 1, g: [['n_cacador_dizimo', 3]] }]
  },
  'lug:m2_pouso_cacadores/alto': {
    n: 'O Mirante das Corujas',
    chamada: 'Subir ao mirante das corujas',
    variante: 'torre',
    txt: {
      desc: 'Acima do pavilhão, um poleiro de galhos trançados onde as corujas brancas dormem de dia, de costas para o sol, em fileiras retas como as tranças lá de baixo. Daqui os caçadores veem a floresta inteira até o mar, e as trilhas de fuga se mostram como riscos mais claros entre as copas.',
      clima: ['Uma coruja abre um olho só e fecha.', 'Penas brancas presas na madeira, como neve.'],
      sentidos: { cheiro: 'pena e osso de rato', som: 'o sono das corujas, que é um ronronar', luz: 'forte, de cima da copa' },
      gente: 'Um caçador jovem de vigia, que conta as corujas e conta de novo.'
    },
    pontos: [
      { id: 'longe', t: 'Ler as trilhas de fuga entre as copas', desc: 'Do mirante, as trilhas que os fugitivos usam aparecem como riscos claros na mata.', teste: { per: 'sobrevivencia', cd: 14 }, ok: { txt: 'Três riscos claros: um para o Bosque, um para a Orla, e um terceiro, fraco, que vai para o norte e some numa casa de vidro verde pendurada nas copas. O caçador de vigia nunca olhou para esse lado.', fx: [{ descobre: 'm2_bercario' }, { xp: 20 }] }, falha: { txt: 'Copas, copas e a luz forte nos olhos.' } },
      { id: 'coruja', t: 'Acordar uma coruja de propósito', desc: 'Corujas acordadas de dia ficam confusas e voam para onde estava o último cheiro que levaram.', teste: { per: 'adestrar', cd: 15 }, ok: { txt: 'A coruja acorda, pisca, e sai voando direto para longe das trilhas de fuga, para o mar, levando metade das outras atrás dela. O caçador de vigia passa o resto do dia contando o que voltou.', fx: [{ xp: 25 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'A coruja acorda e crava as garras no braço de quem a acordou, e depois volta a dormir, satisfeita.', fx: [{ dano: '1d6', t: 'perf' }] }, uma: 1 }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_pouso_cacadores/interior': {
    n: 'A Sala das Redes',
    substitui: ['pontos'],
    chamada: 'Entrar na sala das redes',
    variante: 'biblioteca',
    txt: {
      desc: 'Atrás do salão das tranças, uma sala onde os caçadores guardam as redes de corda com espinho, as tesouras de prata e os mapas: folhas secas desenhadas a seiva, com cada trilha, cada barco e cada esconderijo que algum fugitivo, um dia, contou com medo. As folhas mais velhas se desfazem ao toque. As novas ainda cheiram a quem contou.',
      clima: ['Uma rede pendurada se mexe sozinha, procurando.', 'Uma folha de mapa cai e se parte.'],
      sentidos: { cheiro: 'cera, espinho e folha seca', som: 'o tilintar das tesouras penduradas', luz: 'filtrada, de janela de folha' },
      gente: 'Um caçador velho, que já foi fugitivo, encera as redes devagar e não olha para os mapas.'
    },
    pontos: [
      { id: 'mapa', t: 'Copiar o mapa mais novo', desc: 'O mapa mais novo da mesa mostra uma passagem pela Orla que nenhum fugitivo vivo conhece ainda.', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'Vocês copiam na memória: a enseada, os dois pinheiros, a hora da maré. Qualquer barco que saia por ali esta lua vai ser pego. Vocês sabem agora para que lado mandar os que fogem.', fx: [{ xp: 30 }, { flag: 'amb_vida_enseada' }] }, falha: { txt: 'A folha se parte nas mãos. O caçador velho levanta os olhos da rede.' }, uma: 1 },
      { id: 'velho', t: 'Perguntar ao caçador velho de onde ele fugiu', txt: 'Ele demora. Depois diz que fugiu da Clareira aos quinze, foi pego aos quinze e meio e, em vez dos pulsos, aceitou a coleira de caçador. — Cada fugitivo que eu trago é um ano a menos na lista da minha mãe. — Encera a rede mais um pouco. — Ela morreu faz dez anos. Eu continuo trazendo.' }
    ],
    musica: 'interior',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_pouso_cacadores/subsolo': {
    n: 'A Gaiola do Tronco',
    substitui: ['pontos'],
    chamada: 'Descer à gaiola do tronco',
    variante: 'masmorra',
    txt: {
      desc: 'Um dos três troncos que seguram o Pouso é oco até o chão, e no fundo dele, atrás de uma grade de raízes trançadas, ficam os que foram trazidos de volta, esperando o dia dos pulsos no Bosque. Não há corrente: as raízes crescem em volta dos tornozelos durante a noite, e de manhã um caçador as corta.',
      clima: ['Alguém lá dentro conta as horas batendo o dedo na madeira.', 'As raízes rangem, crescendo.'],
      sentidos: { cheiro: 'seiva e suor velho', som: 'respiração, e a madeira crescendo devagar', luz: 'uma réstia que desce do pavilhão' },
      gente: 'Hoje, um homem magro e uma mulher de lenço, de tornozelos presos, que não falam com ninguém e se dão as mãos pela grade.'
    },
    pontos: [
      { id: 'soltar', t: 'Abrir a grade de raízes', desc: 'A grade é trançada viva e se fecha quando alguém mexe. Mas há um jeito: as raízes dormem quando a seiva desce, no meio da noite.', teste: { per: 'natureza', cd: 16 }, ok: { txt: 'Vocês esperam a seiva descer, no meio da noite, e as raízes amolecem como cabelo molhado. Os dois saem sem uma palavra, de mãos dadas, e somem na escuridão do lado que vocês apontam. De manhã, a gaiola está vazia e as corujas não sabem para onde voar.', fx: [{ xp: 50 }, { rep: 'vida', v: -2 }, { rep: 'povo', v: 2 }] }, falha: { txt: 'As raízes acordam e se fecham, e acordam também os caçadores de cima. A grade aperta mais nos tornozelos dos presos.', fx: [{ rep: 'vida', v: -1 }] }, uma: 1 },
      { id: 'agua', t: 'Passar água pela grade', txt: 'A mulher bebe primeiro e passa para o homem, e depois os dois olham para vocês, e o homem pergunta, rouco, se o Bosque é longe. Vocês dizem que não. Ele agradece, como quem agradece uma notícia boa.' },
      { id: 'guarda', t: 'Enfrentar o caçador que guarda a gaiola', desc: 'Um caçador élfico desce pelo tronco toda manhã para cortar as raízes dos tornozelos. Hoje ele chegou mais cedo.', luta: { inim: [['l_cacador_dizimo', 1], ['n_cacador_dizimo', 2]], ok: { txt: 'O caçador cai entre as raízes, e as raízes, que bebem de tudo, se fecham em volta dele também.', fx: [{ xp: 40 }, { rep: 'vida', v: -1 }] } } }
    ],
    encontros: [{ p: 2, g: [['n_cacador_dizimo', 2]] }],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 1
  },

  /* =====================================================================
     PRISÃO DE ÂMBAR (as galerias de baixo e Kundavar estão na parte 4)
     ===================================================================== */
  'lug:m2_ambar': {
    n: 'Prisão de Âmbar',
    txt: {
      desc: 'Uma árvore morta do tamanho de uma colina, cinzenta, sem uma folha, com galerias que entram pelo tronco como veias. As paredes das galerias são de âmbar grosso, dourado e morno, com gente dentro: de pé, de braços abertos, de boca aberta no meio de uma palavra. Quase todos ainda piscam, devagar, um de cada vez, como quem acorda e volta a dormir.',
      clima: ['Um rosto no âmbar pisca, e a família sentada diante dele se inclina para a frente.', 'Uma placa de cobre: fogo, fogo, fuga, fogo.', 'O âmbar estala, morno, como gelo ao contrário.'],
      sentidos: { cheiro: 'resina quente e mel', som: 'quase nada, e às vezes um estalo de âmbar', luz: 'cor de mel, atravessando a resina' },
      gente: 'Famílias sentadas em bancos de casca diante das galerias, uma carcereira élfica que conhece cada rosto e resineiros de mãos douradas que trazem a resina de cada lua.'
    },
    pontos: [
      { id: 'placa', t: 'Ler a placa de cobre da entrada', txt: 'Galeria primeira: fogo. Segunda: fogo. Terceira: fuga. Quarta: fogo. Quinta: ofensa à Imperatriz. Sexta: fogo. Sétima: a placa foi arrancada, e no lugar dela alguém riscou com unha uma roda de oito raios, e um raio a mais, torto.' },
      { id: 'banco', t: 'Sentar num banco de casca com uma família', txt: 'Ninguém fala. A mãe segura a mão da filha e as duas olham o homem no âmbar, que pisca a cada tanto. Quando ele pisca, a filha pisca junto, de propósito, para ele ver que ela está ali. Ele pisca de novo. Depois de uma hora, vocês também estão piscando com eles.' },
      { id: 'piscar', t: 'Entender o que os que piscam estão dizendo', desc: 'Os presos não podem falar, mas piscam, e não piscam todos no mesmo ritmo.', teste: { per: 'intuicao', cd: 16 }, ok: { txt: 'É uma língua. Curta, longa, curta. Os mais antigos ensinaram aos mais novos, ao longo de séculos, de galeria em galeria. Um velho da terceira galeria pisca para vocês, devagar, a mesma coisa várias vezes, até vocês entenderem: embaixo, não.', fx: [{ xp: 40 }, { flag: 'amb_vida_piscar' }] }, falha: { txt: 'Os piscares parecem acaso, como chuva. Uma mulher do banco ao lado sorri com pena: ela também levou dez anos para entender o marido.' }, uma: 1 }
    ],
    musica: 'luto',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_ambar/alto': {
    n: 'A Copa Morta',
    chamada: 'Subir à copa da árvore morta',
    variante: 'torre',
    txt: {
      desc: 'Os galhos da árvore morta são cinzentos e lisos como osso, e sobem até uma copa sem uma folha, onde o vento passa sem barulho porque não há o que balançar. É o único lugar alto de Aelvarin de onde se vê o céu inteiro sem galho no meio. Os carcereiros não sobem: dizem que dá saudade de morrer.',
      clima: ['Nenhuma folha, nenhum pássaro, nenhum som.', 'O sol bate no osso cinzento dos galhos e não esquenta.'],
      sentidos: { cheiro: 'madeira morta, seca e limpa', som: 'nenhum', luz: 'o céu inteiro' },
      gente: 'Ninguém. Num galho alto, uma fita de família amarrada, desbotada pelo sol de muitos anos.'
    },
    pontos: [
      { id: 'ceu', t: 'Ficar deitado olhando o céu sem galho', txt: 'É azul de ponta a ponta, sem copa, sem folha, sem andar nenhum. Depois de um tempo, vocês percebem que nunca viram o céu assim desde que entraram em Aelvarin. Um varredor de Coração-de-Seiva daria um ano por isto. Vocês ganharam de graça, e isso pesa.' },
      { id: 'longe', t: 'Procurar ao longe a casa comprida dos que pagaram quase tudo', desc: 'Da copa morta, os resineiros dizem que se vê o Asilo da Raiz, onde ficam os que não aguentam mais trabalhar.', teste: { per: 'percepcao', cd: 11 }, ok: { txt: 'A oeste, perto da borda da floresta, uma casa comprida de madeira com uma varanda virada para o sol, e na varanda uma fileira de cadeiras, todas ocupadas, todas paradas.', fx: [{ descobre: 'm2_asilo_raiz' }] }, falha: { txt: 'O sol nos olhos, e a floresta toda igual.' } }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     MOSTEIRO DOS ANOS DOADOS
     ===================================================================== */
  'lug:m2_anos_doados': {
    n: 'Mosteiro dos Anos Doados',
    txt: {
      desc: 'Uma casa comprida de madeira escura, com um claustro de musgo e um sino de madeira que não faz barulho. Os monges andam de bengala, curvados, devagar; nenhum tem mais de trinta anos e todos têm cara de oitenta. Dão ao Dízimo mais do que devem, por fé, e os elfos os tratam com um carinho distraído, como se trata um cão fiel.',
      clima: ['Um monge de vinte e dois anos para no meio do claustro para recuperar o fôlego.', 'O sino de madeira balança, e ninguém ouve nada, e todos rezam.', 'Uma bengala esquecida encostada na parede, de alguém que não acordou.'],
      sentidos: { cheiro: 'musgo, cera e chá de casca', som: 'bengalas no chão de madeira e rezas murmuradas', luz: 'mansa, de claustro' },
      gente: 'Monges velhos de vinte anos, sorridentes e trêmulos, e às vezes um sacerdote da Seiva com o estojo de cânulas aberto.'
    },
    pontos: [
      { id: 'voto', t: 'Ouvir um monge explicar o voto', txt: '— A Seiva volta à raiz de todas as coisas — diz o monge, com a mão no peito, sorrindo. — O que eu dou não se perde. — Ele tem vinte e cinco anos. Pede desculpas por não levantar para cumprimentar, porque os joelhos não deixam mais.' },
      { id: 'sino', t: 'Tocar o sino que não faz barulho', desc: 'O sino de madeira do mosteiro balança e não soa. Os monges dizem que só os anos doados ouvem.', teste: { per: 'religiao', cd: 13 }, ok: { txt: 'Vocês puxam a corda e não ouvem nada. Mas todos os monges do claustro param, viram o rosto para o sino e sorriem, e um deles chora de alegria. Quem tocou sente, por um instante, a idade inteira pesando de um lado só, como um balde.', fx: [{ xp: 20 }] }, falha: { txt: 'A corda vem solta na mão, podre. Os monges riem baixinho, sem maldade, e um deles diz que o sino não quis.' }, uma: 1 },
      { id: 'templo', t: 'Pedir aos monges que cuidem das feridas', acao: 'templo', desc: 'Cura, purificação e os mortos' }
    ],
    musica: 'templo',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_anos_doados/alto': {
    n: 'O Campanário Mudo',
    chamada: 'Subir ao campanário mudo',
    variante: 'campanario',
    txt: {
      desc: 'O campanário é uma torre de madeira com o sino que não soa, e na escada há um banco a cada dez degraus, porque nenhum monge sobe de uma vez. No alto, gravados na trave, os nomes de todos os que tocaram o sino na manhã em que não acordaram mais. Há espaço sobrando na trave, e é a coisa mais bem cuidada do mosteiro.',
      clima: ['O sino balança com o vento e nada.', 'Um nome recém-gravado, com a madeira ainda clara.'],
      sentidos: { cheiro: 'madeira e cera de vela apagada', som: 'o vento, e o silêncio do sino', luz: 'larga, de campo de trigo' },
      gente: 'Um monge sentado no último banco da escada, que não consegue mais subir nem descer, e sorri.'
    },
    pontos: [
      { id: 'nomes', t: 'Ler os nomes gravados na trave', txt: 'Irmão Lenno, de vinte e um. Irmã Murta, de dezenove. Irmão Corin, de vinte e oito, o mais velho de todos, que tem uma estrela do lado do nome. O último nome, de madeira ainda clara, é de uma moça de dezesseis, e foi gravado com cuidado, por alguém que tremia.' },
      { id: 'monge', t: 'Ajudar o monge do último banco a descer', desc: 'O monge não consegue mais subir nem descer a escada do campanário, e não pede ajuda, porque pedir é tirar dos outros.', teste: { per: 'atletismo', cd: 11 }, ok: { txt: 'Vocês o carregam no colo, leve como uma criança grande, degrau por degrau. Lá embaixo, ele agradece, e diz que agora vai poder ver o claustro mais uma vez antes da primavera. Os outros monges olham vocês de um jeito que não é bem gratidão.', fx: [{ xp: 20 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O monge pede, educado, que vocês o deixem onde está. Diz que o banco é bom e que a vista é bonita.' }, uma: 1 }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_anos_doados/interior': {
    n: 'O Claustro de Musgo',
    chamada: 'Entrar no claustro',
    variante: 'nave',
    txt: {
      desc: 'Um claustro quadrado, de chão de musgo tão macio que os passos não fazem barulho, com bancos encostados nas colunas e, no meio, uma árvore pequena, jovem, viçosa, a única coisa nova do mosteiro. Os monges dizem que ela cresce com o que eles dão. As folhas dela são douradas na ponta.',
      clima: ['Uma folha dourada cai da árvore pequena, e um monge a guarda no bolso.', 'Uma reza sussurrada que é só uma lista de números.'],
      sentidos: { cheiro: 'musgo e chá de casca', som: 'rezas, bengalas e uma tosse', luz: 'verde, de musgo' },
      gente: 'Monges sentados nos bancos, sorrindo para a árvore pequena como quem olha um neto.'
    },
    pontos: [
      { id: 'arvore', t: 'Encostar a mão na árvore pequena', desc: 'Os monges dizem que a árvore do claustro cresce com os anos que eles doam.', teste: { per: 'natureza', cd: 14 }, ok: { txt: 'A árvore é morna e bate depressa, como um coração de bicho pequeno. E tem raízes que não descem: correm pelo chão do claustro, por baixo do musgo, até os pés de cada banco, de cada monge. Ela não cresce com o que eles dão. Ela bebe.', fx: [{ xp: 35 }] }, falha: { txt: 'É uma árvore bonita, só isso. Um monge sorri e diz que vocês têm mãos boas.' }, uma: 1 },
      { id: 'numeros', t: 'Escutar a reza dos números', txt: 'Vinte, dezenove, dezoito. Cada monge diz baixinho, de olhos fechados, quantos anos acha que ainda tem, e depois diz o mesmo número menos um, e menos um. É a reza deles. Quando chega no zero, eles sorriem e começam de novo, do número verdadeiro.' },
      { id: 'pausa', t: 'Sentar no musgo e não fazer nada', descanso: 'curto', desc: 'Descanso curto' }
    ],
    musica: 'templo',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_anos_doados/subsolo': {
    n: 'A Cripta dos Que Não Acordaram',
    chamada: 'Descer à cripta do mosteiro',
    variante: 'cripta',
    txt: {
      desc: 'Debaixo do claustro, uma cripta baixa onde os monges que não acordaram na primavera dormem em nichos de madeira, de costas, de mãos sobre o peito, com a bengala ao lado. Não viraram casca: viraram outra coisa, leve e dourada, como folha seca de ouro. E as raízes da árvore pequena do claustro descem até aqui e entram em todos os nichos.',
      clima: ['Um nicho range, e uma raiz se acomoda.', 'Poeira dourada no ar, quando alguém respira.'],
      sentidos: { cheiro: 'mel seco e terra', som: 'raízes, muito devagar', luz: 'só a que vocês trouxerem, e a poeira devolve dourada' },
      gente: 'Ninguém desce aqui, a não ser o irmão-ancião, uma vez por lua, para dizer o nome de cada um.'
    },
    pontos: [
      { id: 'raizes', t: 'Cortar as raízes que entram nos nichos', desc: 'As raízes da árvore do claustro entram nos nichos e continuam bebendo dos que dormem ali.', teste: { per: 'atletismo', cd: 14 }, ok: { txt: 'Vocês cortam as que alcançam. A seiva que sai delas é escura, quase preta. Lá em cima, no claustro, a árvore pequena perde três folhas de uma vez, e um monge sente, pela primeira vez em anos, uma tarde inteira sem cansaço.', fx: [{ xp: 35 }, { rep: 'vida', v: -1 }] }, falha: { txt: 'A raiz cortada sangra dourado e cresce de novo, enquanto vocês olham, um pouco mais grossa.', fx: [{ trevas: 1 }] }, uma: 1 },
      { id: 'nomes', t: 'Dizer o nome de cada um, como o irmão-ancião', txt: 'Os nomes estão gravados nos nichos. Vocês dizem um por um, em voz baixa. Na metade, o pó dourado no ar para de girar, como se escutasse, e no fim desce devagar, e fica.' }
    ],
    encontros: [{ p: 1, g: [['arvore_desperta', 1]] }, { p: 1, g: [['inquieto', 3]] }],
    musica: 'subsolo',
    luz: 'trevas',
    perigo: 1
  },

  /* =====================================================================
     FOLHAVELHA
     ===================================================================== */
  'lug:m2_folhavelha': {
    n: 'Folhavelha',
    txt: {
      desc: 'A aldeia mais bonita do sul de Aelvarin: flores na janela, ruas varridas, cercas pintadas, e nas paredes retratos de gente moça, os filhos que foram servir em Coração-de-Seiva. Os pais olham os retratos como quem olha por uma janela para outro país. Folhavelha paga ao Dízimo o dobro do que deve, por gosto, e sorri.',
      clima: ['Uma mãe pinta de novo, por cima, o rosto de um retrato que desbotou.', 'Pétalas varridas para fora da rua toda manhã.', 'Alguém pergunta se vocês vêm da capital, e se viram um rapaz assim e assim.'],
      sentidos: { cheiro: 'flor de janela e tinta fresca', som: 'vassouras, risos educados e um sino de feira', luz: 'clara, alegre demais' },
      gente: 'Pais de cabelo branco e roupa limpa, que sorriem com todos os dentes e perguntam por notícias que ninguém traz.'
    },
    historia: {
      fundacao: 'Folhavelha nasceu quando uma família de lenhadores, a primeira, pediu ao Mordomo para pagar mais, em troca de mandar o filho mais bonito servir na capital. O filho foi, o Mordomo gostou, e a aldeia inteira aprendeu.',
      ferida: 'Os filhos não voltam. Os que voltam, voltam de cabelo branco aos vinte anos, servindo outra coisa, e não reconhecem a rua. A aldeia aprendeu a não perguntar.',
      agora: 'O Dia da Graça escolhe a próxima leva, o Mordomo é gordo e rosado, e as famílias penteiam os filhos e esfregam as bochechas deles para dar cor. Quem aponta a casa do vizinho ganha a graça no lugar dele.',
      segredo: 'Contam baixo que os retratos são repintados toda primavera, porque se ninguém pinta, o rosto vai mudando sozinho na parede, ficando mais velho, e que alguns pais pararam de pintar para ver.',
      quem: [
        { n: 'Abner Medronho', papel: 'Mordomo da aldeia, gordo e rosado', quer: 'que Folhavelha continue a aldeia preferida da capital, e ele o Mordomo preferido', teme: 'uma casa que diga não no Dia da Graça' },
        { n: 'Amora Folhado', papel: 'madrinha dos doadores, que escolhe as levas da comarca', quer: 'que nenhum filho de Folhavelha volte, porque os que voltam estragam o sorriso dos outros', teme: 'o retrato da própria filha, que ela não pinta há três primaveras' },
        { n: 'Silo Toco', papel: 'pintor de retratos da aldeia, de cabelo castanho', quer: 'pintar um retrato só, verdadeiro, de alguém velho', teme: 'que a tinta dele seja a única coisa que mantém os rostos moços' }
      ]
    },
    pontos: [
      { id: 'retrato', t: 'Ver um retrato que ninguém repinta há anos', desc: 'Numa casa de janela fechada, um retrato de parede não é repintado há três primaveras.', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'O rosto pintado envelheceu. Não muito, só o bastante: uma linha no canto da boca, um fio branco na têmpora, um olhar mais cansado. É o rosto de quem está vivo em algum lugar, envelhecendo de verdade. A dona da casa está sentada diante dele, sem pincel, sorrindo de outro jeito.', fx: [{ xp: 25 }] }, falha: { txt: 'É um retrato bonito de uma moça bonita, como todos os outros.' }, uma: 1 },
      { id: 'noticia', t: 'Mentir que viram um filho da aldeia bem, na capital', txt: 'A mãe ouve com as mãos juntas, e acredita, e corre para contar à vizinha, que corre para contar a outra. Até a noite a aldeia inteira sabe que o filho dos Giestal está bem e engordou. Vocês nem sabiam que havia um filho dos Giestal.', fx: [{ trevas: 1 }, { rep: 'povo', v: 1 }] },
      { id: 'verdade', t: 'Contar a verdade sobre os criados da capital', desc: 'Os pais de Folhavelha não perguntam como vivem os filhos em Coração-de-Seiva. Contar é tirar deles o sorriso.', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'Vocês contam às poucas pessoas que querem ouvir, numa cozinha de porta fechada: as coleiras, o bico de prata, o cabelo branco aos vinte. Ninguém chora. Uma avó só diz, no fim, que já sabia, e que agradece por alguém ter dito em voz alta. No Dia da Graça seguinte, uma casa a mais fecha a porta.', fx: [{ xp: 40 }, { rep: 'vida', v: -1 }] }, falha: { txt: 'A primeira mãe tampa os ouvidos, a segunda grita, e o Mordomo Medronho aparece na porta, rosado e sorridente, perguntando se está tudo bem.', fx: [{ rep: 'vida', v: -1 }] }, uma: 1 }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_folhavelha/interior': {
    n: 'A Graça',
    chamada: 'Entrar na Graça',
    variante: 'taverna',
    txt: {
      desc: 'A estalagem de Folhavelha é limpa como uma casa de visita, com toalhas bordadas, flores em todas as mesas e, na parede atrás do balcão, o retrato do filho do dono, o mais bonito da aldeia, que foi servir há doze anos. O dono serve mel de flor de carne e vinho de amora sem esconder, porque Folhavelha pode. Ninguém aqui senta de costas para o retrato.',
      clima: ['O dono ajeita o retrato na parede, que não estava torto.', 'Uma conversa sobre a capital morre quando alguém pergunta demais.'],
      sentidos: { cheiro: 'flor, mel e toalha engomada', som: 'pratos, e risos que param no meio', luz: 'clara, de janela de flor' },
      gente: 'Famílias doadoras que vêm comer fora para comemorar a graça, viajantes da Feira e, num canto, um Mordomo de outra aldeia que veio aprender.'
    },
    pontos: [
      { id: 'comer', t: 'Provar o mel de flor de carne', txt: 'É escuro, grosso, doce de um jeito que pesa, e tem, no fundo, um gosto de sal. A flor de carne só cresce em Aelvarin, e só onde alguém foi enterrado ao pé da árvore. O dono conta isso com orgulho, como quem fala de vinho de safra boa.', fx: [{ ouro: -0.2 }] },
      { id: 'filho', t: 'Perguntar ao dono pelo filho do retrato', desc: 'O filho do dono foi servir na capital há doze anos. O dono fala dele como de um santo.', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'Ele fala e fala, e no meio da fala vocês percebem que ele não sabe a cor dos olhos do filho. Olha o retrato para lembrar, e o retrato tem olhos azuis, e ele diz azuis. Depois para, porque lembra que eram castanhos, e o pintor errou, e ele aceitou, e esqueceu.', fx: [{ xp: 20 }] }, falha: { txt: 'O filho é bonito, bom, trabalhador e feliz, e serve a melhor casa de Coração-de-Seiva. Ele diz isso três vezes, igual.' }, uma: 1 },
      { id: 'rumores', t: 'Ouvir os rumores das mesas', acao: 'rumores', desc: 'O que se fala aqui' }
    ],
    musica: 'taverna',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_folhavelha/alto': {
    n: 'Os Telhados de Flor',
    chamada: 'Subir aos telhados de Folhavelha',
    variante: 'telhado',
    txt: {
      desc: 'Os telhados de musgo de Folhavelha são plantados de flor, de propósito, para quem chega pela estrada ver a aldeia como um jardim. Lá em cima, entre as flores, há telhas soltas e ninhos de passarinho e, em todas as casas, uma telha pintada de branco, virada para o norte, para a capital: a telha de quem foi.',
      clima: ['Uma telha branca nova, ainda molhada de tinta.', 'Passarinhos de voz humana cantando nas flores.'],
      sentidos: { cheiro: 'flor e musgo', som: 'passarinhos que dizem nomes', luz: 'clara, colorida' },
      gente: 'Ninguém sobe, a não ser no dia de pintar a telha nova.'
    },
    pontos: [
      { id: 'telhas', t: 'Contar as telhas brancas da aldeia', txt: 'Cento e doze, em quarenta casas. Algumas casas têm cinco. Uma tem nove, todas na mesma fileira, e a última foi pintada com mão mais fraca. Da rua não se vê nenhuma: estão viradas para o norte, só para a capital ver.' },
      { id: 'passarinho', t: 'Ouvir o que os passarinhos repetem', desc: 'Os passarinhos de voz humana dos telhados repetem o que ouvem nas casas.', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Um deles repete, com a voz de uma mulher, uma frase que ela nunca diria na rua: não vai, não vai, não vai. E depois, com a voz de um homem: vai, sim. Os dois passarinhos brigam no telhado, e um deles voa para o norte.', fx: [{ xp: 20 }] }, falha: { txt: 'Os passarinhos repetem só os risos, os risos educados, de novo e de novo.' } }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_folhavelha/subsolo': {
    n: 'O Porão dos Retratos Velhos',
    substitui: ['pontos'],
    chamada: 'Descer ao porão da casa do pintor',
    variante: 'porao',
    txt: {
      desc: 'Debaixo da casa do pintor de Folhavelha, um porão de chão batido cheio de retratos de parede que foram tirados e guardados de rosto para a parede: os que ninguém mais repintou, os de famílias que se mudaram, os de quem voltou e ninguém quis pendurar. Uma lamparina fria de vaga-lume ilumina o canto onde o pintor trabalha à noite, sozinho.',
      clima: ['Um retrato virado para a parede cai, sozinho, de rosto para cima.', 'Tinta fresca num pincel, e ninguém por perto.'],
      sentidos: { cheiro: 'tinta, óleo de linhaça e terra', som: 'o raspar de um pincel seco', luz: 'fria, de vaga-lume' },
      gente: 'O pintor Silo Toco, de cabelo castanho e mãos manchadas, quando ninguém está olhando.'
    },
    pontos: [
      { id: 'virar', t: 'Virar os retratos de rosto para a luz', desc: 'Os retratos do porão foram virados para a parede. Ninguém sabe o que eles mostram agora.', teste: { sv: 'sab', cd: 13 }, ok: { txt: 'Rostos velhos. Todos. Moços que envelheceram na tela, ano a ano, sem ninguém para repintar: cabelos brancos, rugas, olhos cansados. Alguns estão mais velhos do que qualquer pessoa da aldeia. Um deles, de cabelo branco e coleira de casca pintada no pescoço, sorri. O pintor, atrás de vocês, diz baixinho que esse ele não pintou.', fx: [{ xp: 35 }] }, falha: { txt: 'Vocês viram o primeiro e veem um rosto que conhecem de algum lugar, e não conseguem virar o segundo.', fx: [{ cond: 'amedrontado' }] }, uma: 1 },
      { id: 'pintor', t: 'Pedir ao pintor um retrato do grupo', txt: 'Ele pinta à noite, depressa, com mão boa. O retrato fica parecido demais. Ele diz que vai guardar aqui embaixo, virado para a parede, e que se um dia vocês quiserem saber como estão, é só voltar e olhar.', fx: [{ ouro: -2 }, { xp: 15 }] }
    ],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 0
  },

  /* =====================================================================
     FEIRA DAS ESTAÇÕES
     ===================================================================== */
  'lug:m2_feira_estacoes': {
    n: 'Feira das Estações',
    txt: {
      desc: 'A feira fica no lugar exato onde a floresta acaba: de um lado, árvores douradas que nunca perdem as folhas; do outro, o trigo cinzento de Terra Magra até o horizonte. Barracas de lona de um lado, pavilhões de seda verde do outro, e no meio uma faixa de terra batida onde os dois povos se encontram sem se tocar. Uma vez por estação, troca-se tudo, até o que não devia ser trocado.',
      clima: ['Um elfo e uma mulher apertam a mão por cima da faixa de terra, e os dois limpam a mão depois.', 'Uma fila ao lado do pavilhão maior que não anda e não diminui.', 'Um vendedor de Terra Magra grita o preço do trigo para elfos que não comem.'],
      sentidos: { cheiro: 'fruta que não apodrece, lã e poeira de trigo', som: 'pregões, regateio e, no pavilhão, uma harpa', luz: 'dourada de um lado, cinza do outro' },
      gente: 'Humanos de Terra Magra e das aldeias do Dízimo, elfos de seda verde e uma fila de quem se oferece para servir.'
    },
    historia: {
      fundacao: 'A feira começou como uma trégua entre a floresta e o trigo: os elfos davam frutas que não apodrecem, os homens de Terra Magra davam lã e lenha. A faixa de terra do meio foi traçada por um elfo e um lavrador juntos, com o mesmo arado, e ninguém nunca a varreu.',
      ferida: 'Num inverno de fome, há três gerações, uma família ofereceu uma filha como criada em troca de um ano de Dízimo perdoado, e os elfos aceitaram. Desde então, a fila do pavilhão maior nunca mais ficou vazia.',
      agora: 'A feira é a mais rica da borda sul, as frutas élficas valem ouro em Terra Magra e a fila do pavilhão anda devagar, com um elfo escolhendo como quem escolhe frutas. Os anos perdoados são escritos num papel de selo dourado que as famílias guardam como relíquia.',
      segredo: 'Contam baixo que a faixa de terra do meio é o único chão da floresta onde as raízes não entram, e que quem se deita nela à noite ouve, por baixo, duas batidas: a da árvore e outra, mais funda.',
      quem: [
        { n: 'Orivel Douramel', papel: 'elfo do pavilhão maior, que escolhe os criados', quer: 'achar, um dia, um criado que não envelheça servindo', teme: 'que a feira acabe e ele tenha de voltar para a capital, onde ninguém o acha interessante' },
        { n: 'Urze Musgo', papel: 'avó de trinta anos e cara de setenta', quer: 'que o neto não entre na fila por causa dela', teme: 'não durar até a próxima estação para impedir' },
        { n: 'Bosco Rhee', papel: 'mascate de trigo de Terra Magra', quer: 'vender trigo para quem come trigo, só uma vez', teme: 'que a fila do pavilhão chegue um dia até as aldeias dele' }
      ]
    },
    pontos: [
      { id: 'faixa', t: 'Deitar na faixa de terra do meio, à noite', desc: 'A faixa de terra entre os dois povos nunca foi varrida. Os feirantes dizem que à noite se ouve alguma coisa embaixo dela.', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'Por baixo da terra batida, duas batidas. Uma, a da árvore do mundo, lenta e familiar. A outra, muito mais funda, mais lenta ainda, que a primeira parece seguir, como um filho segue o passo do pai.', fx: [{ xp: 35 }] }, falha: { txt: 'Só a terra fria e um elfo, no pavilhão, olhando vocês deitados no chão como quem olha uma excentricidade de humano.' }, uma: 1 },
      { id: 'cancao', t: 'Pagar uma canção com um ano de canção', desc: 'Um elfo do pavilhão compra canções humanas e paga em frutas que não apodrecem. Diz que nunca ouviu uma que não soubesse.', teste: { per: 'atuacao', cd: 14 }, ok: { txt: 'Vocês cantam uma canção de estrada, suja e engraçada, que ele não conhecia. Ele ri, de verdade, e paga com uma cesta de frutas e uma pergunta: se lá fora todas as canções são assim, tão curtas, por que ninguém lá fora parece ter pressa.', fx: [{ item: 'racao', q: 3 }, { xp: 20 }] }, falha: { txt: 'Ele conhecia. Conhecia até uma estrofe que vocês esqueceram, e canta para vocês, melhor.' }, uma: 1 },
      { id: 'loja', t: 'Comprar e vender nas barracas', loja: 'vila', desc: 'Lã, lenha, frutas e o que mais houver' }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_feira_estacoes/interior': {
    n: 'A Folha Caída',
    chamada: 'Entrar na Folha Caída',
    variante: 'taverna',
    txt: {
      desc: 'A estalagem da feira fica do lado humano da faixa, uma casa de taipa com telhado de palha, onde se pode acender fogo de verdade, pequeno, numa lareira aberta, porque ali a lei élfica fica de costas. É a única lareira acesa de Aelvarin, e os clareiros que passam sentam perto dela como quem senta perto de um parente.',
      clima: ['Um clareiro estende as mãos para o fogo e chora sem saber por quê.', 'O dono põe mais lenha, e todos prendem a respiração quando a chama sobe.'],
      sentidos: { cheiro: 'fumaça de lenha, cerveja de trigo e lã', som: 'o estalo do fogo, que aqui é música', luz: 'de chama, alaranjada, rara' },
      gente: 'Feirantes de Terra Magra, clareiros que vêm ver o fogo e um ou outro elfo, que fica na porta e não entra.'
    },
    pontos: [
      { id: 'fogo', t: 'Sentar perto da lareira acesa', txt: 'A chama é pequena e comum, de lenha de pinheiro, e todos os clareiros da sala estão virados para ela. Uma velha de vinte e seis anos estende as mãos e diz que a mãe dela tinha um fogo assim, antes, e que fazia pão nele, e que o pão tinha casca. Ninguém fala mais nada por um tempo.', fx: [{ cura: '1d6', em: 'todos' }] },
      { id: 'elfo', t: 'Convidar o elfo da porta a entrar', desc: 'Um elfo jovem fica sempre na porta da Folha Caída, olhando o fogo, sem entrar.', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'Ele entra, devagar, como quem entra num rio frio, e senta longe do fogo, e depois um pouco mais perto. Fica a noite inteira. Antes de ir, diz que nunca tinha visto, e que os cantos têm razão: é bonito, e é terrível. Ele vai voltar. Vai ter problemas.', fx: [{ xp: 30 }] }, falha: { txt: 'Ele dá um passo para trás e some. Na estação seguinte, o dono diz, não volta mais.' }, uma: 1 },
      { id: 'dormir', t: 'Pedir um quarto', acao: 'estalagem', desc: 'Descanso longo seguro' }
    ],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_feira_estacoes/ceu': {
    n: 'O Céu Partido da Feira',
    chamada: 'Olhar o céu da feira',
    variante: 'aereo',
    txt: {
      desc: 'Sobre a feira o céu se divide na mesma linha que a terra: ao norte, a copa dourada de Aelvarin se fecha como um teto de folha; ao sul, o céu cinzento de Terra Magra se abre sem fim, sem galho nenhum. Quem fica na faixa do meio tem metade do rosto verde e metade cinza.',
      clima: ['Uma nuvem atravessa a linha e muda de cor.', 'Os pássaros de voz humana não passam para o lado cinzento.'],
      sentidos: { cheiro: 'flor de um lado, poeira do outro', som: 'pássaros que falam de um lado, corvos do outro', luz: 'verde e cinza, ao mesmo tempo' }
    },
    pontos: [
      { id: 'linha', t: 'Ficar exatamente debaixo da linha', txt: 'Um lado do corpo esquenta, o outro esfria. Um feirante de Terra Magra diz que a feira dura porque cada povo fica debaixo do seu céu, e que no dia em que alguém atravessar a linha de céu, e não só a de terra, a feira acaba.' },
      { id: 'passaro', t: 'Levar um pássaro de voz humana para o lado cinzento', desc: 'Os pássaros que falam nunca voam para o céu de Terra Magra. Os clareiros dizem que lá eles perdem a voz.', teste: { per: 'adestrar', cd: 14 }, ok: { txt: 'Vocês levam um pássaro na mão até o lado cinzento. Ele treme, abre o bico, e em vez do nome que repetia, canta um canto de pássaro comum, de pássaro de verdade, e voa para o sul, e não volta.', fx: [{ xp: 25 }] }, falha: { txt: 'O pássaro bica a mão e foge para a copa, gritando com a voz de uma mulher velha.', fx: [{ dano: '1d4', t: 'perf' }] }, uma: 1 }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_feira_estacoes/subsolo': {
    n: 'A Adega das Frutas',
    substitui: ['pontos'],
    chamada: 'Descer à adega do pavilhão',
    variante: 'porao',
    txt: {
      desc: 'Debaixo do pavilhão de seda verde, uma adega de raiz onde os elfos guardam as frutas que não apodrecem, em cestos até o teto, frias, perfeitas, sem cheiro nenhum. No fundo, num cesto à parte, coberto com um pano, há frutas que apodreceram. Nenhum elfo sabe explicar.',
      clima: ['Um cheiro doce e podre, fraco, vindo do cesto coberto.', 'Moscas, as únicas da floresta, em volta do pano.'],
      sentidos: { cheiro: 'nada, e depois fruta podre', som: 'o zumbido de moscas', luz: 'penumbra verde, de seda' },
      gente: 'Um criado humano que conta os cestos e não se aproxima do cesto coberto.'
    },
    pontos: [
      { id: 'cesto', t: 'Levantar o pano do cesto das frutas podres', desc: 'As frutas que não apodrecem apodreceram. Os elfos esconderam o cesto e não falam disso.', teste: { per: 'natureza', cd: 14 }, ok: { txt: 'As frutas podres vieram todas da mesma árvore, a mais velha da borda, e todas apodreceram no mesmo dia, de dentro para fora, como se alguma coisa tivesse parado de mandar nelas. O criado diz que foi na noite em que o chão pulsou duas vezes.', fx: [{ xp: 30 }] }, falha: { txt: 'O cheiro sobe de uma vez, e alguém do grupo vomita no cesto de frutas perfeitas, o que é, dizem, um crime de seiva.', fx: [{ cond: 'envenenado' }] }, uma: 1 },
      { id: 'fruta', t: 'Comer uma fruta que apodreceu', txt: 'É mole, doce demais e azeda no fim. Tem gosto de fruta de verdade, de fruta que foi viva e morreu. O criado olha vocês comerem com uma inveja que ele não sabe esconder.', fx: [{ cura: '1d4' }] }
    ],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 0
  },

  /* =====================================================================
     BERÇÁRIO DE SEIVA (nenhum perigo: aqui só se cuida)
     ===================================================================== */
  'lug:m2_bercario': {
    n: 'Berçário de Seiva',
    txt: {
      desc: 'Uma casa de vidro verde no alto da floresta, presa aos galhos por cordas de seda, onde se criam os raros filhos dos elfos de Aelvarin. Faz calor úmido de estufa e cheira a leite e a resina. As amas são moças humanas das aldeias do Dízimo, escolhidas pela saúde: as da frente ainda têm o cabelo castanho; as do fundo, branco como linho.',
      clima: ['Uma ama do fundo ajeita uma manta com as mãos tremendo.', 'O vidro verde embaça e desembaça, como um peito.', 'Nenhum choro, nunca.'],
      sentidos: { cheiro: 'leite, resina e vidro quente', som: 'silêncio de estufa e cantigas muito baixas', luz: 'verde, de vidro' },
      gente: 'Amas humanas que falam baixo para não gastar, e uma senhora élfica que dá ordens sorrindo.'
    },
    pontos: [
      { id: 'ama', t: 'Perguntar a uma ama do fundo quanto tempo falta', txt: 'Ela conta nos dedos. Três anos de leite, prometeram, e a volta para casa. Já foram três e meio. A senhora diz que o menino não aceita outro leite. Ela fala baixo, sem raiva, e quando termina de contar, recolhe os dedos depressa, como quem esconde uma moeda.' },
      { id: 'cantiga', t: 'Ensinar às amas uma cantiga de fora', desc: 'As amas só podem cantar o Ninar de Cabelo Branco, porque a senhora diz que as outras cantigas agitam os pequenos.', teste: { per: 'atuacao', cd: 13 }, ok: { txt: 'Vocês ensinam uma cantiga de estrada, boba, de bicho e de chuva. As amas aprendem depressa, baixinho. Uma delas canta para o berço dela, e o pequeno élfico, que nunca chorava, ri. A senhora ouve o riso e fica parada um tempo, sem sorrir.', fx: [{ xp: 25 }] }, falha: { txt: 'A senhora élfica pede, com muita educação, que os visitantes não cantem.' }, uma: 1 },
      { id: 'ajudar', t: 'Carregar os baldes de água para as amas', txt: 'São muitos degraus de corda até o riacho. As amas agradecem com um pedaço de pão de bolota e um conselho: se algum dia mandarem alguém de vocês servir na capital, que seja um que não saiba cantar, porque quem canta não volta.' }
    ],
    musica: 'templo',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_bercario/interior': {
    n: 'A Estufa dos Berços',
    substitui: ['pontos'],
    chamada: 'Entrar na estufa',
    variante: 'nave',
    txt: {
      desc: 'Lá dentro, berços de madeira clara em fileira, cada um com uma criança élfica de pele luminosa e olhos abertos demais, que olha o teto de vidro sem piscar. Ao lado de cada berço, uma cadeira de ama, e na madeira de cada cadeira, riscos pequenos, um por dia, de muitas amas diferentes. Algumas cadeiras têm tantos riscos que parecem pintadas.',
      clima: ['Um par de olhos élficos segue vocês de berço em berço.', 'Uma ama dorme sentada, de mão no berço.'],
      sentidos: { cheiro: 'leite morno e resina', som: 'respiração de muita gente pequena e de algumas grandes', luz: 'verde, quente' },
      gente: 'Seis pequenos élficos que não choram e seis amas que não reclamam.'
    },
    pontos: [
      { id: 'riscos', t: 'Contar os riscos de uma cadeira de ama', txt: 'Mil e noventa e cinco riscos, em letra de três mãos diferentes. Três anos, três amas, a mesma cadeira. A ama de agora está no risco quatrocentos. Ela vê vocês contando e diz que não precisa, que ela sabe o número de cor.' },
      { id: 'olhar', t: 'Olhar nos olhos de um pequeno élfico', desc: 'As crianças élficas do berçário olham demais e não piscam.', teste: { sv: 'sab', cd: 12 }, ok: { txt: 'Os olhos dele são verdes e fundos, e não têm medo nenhum, nem curiosidade: só paciência, a paciência de quem vai durar quinhentos anos. E então, devagar, ele pisca, o primeiro piscar que a ama dele já viu, e ela ri baixinho, assustada, encantada.', fx: [{ xp: 20 }] }, falha: { txt: 'Vocês desviam primeiro. Ele continua olhando, sem pressa.' }, uma: 1 }
    ],
    musica: 'interior',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_bercario/alto': {
    n: 'As Cordas de Seda',
    chamada: 'Subir pelas cordas de seda',
    variante: 'torre',
    txt: {
      desc: 'A casa de vidro está pendurada nos galhos por cordas de seda de aranha, grossas como braço, que sobem até as copas mais altas da Orla. Subindo por elas se chega acima da floresta, onde o vento vem salgado do mar do norte e, lá embaixo, a praia mostra barcos pequenos puxados para a areia, sem vela, prontos para a noite.',
      clima: ['O vento do mar faz a casa de vidro balançar devagar, como berço.', 'Gaivotas brigam em volta das cordas.'],
      sentidos: { cheiro: 'sal e seda', som: 'gaivotas e o vidro rangendo', luz: 'branca, de mar' },
      gente: 'Ninguém sobe aqui, a não ser as amas, quando querem ver para que lado fica a casa delas.'
    },
    pontos: [
      { id: 'longe', t: 'Ajudar uma ama a achar a aldeia dela no horizonte', desc: 'Uma ama sobe às cordas uma vez por lua, para ver a aldeia dela. Este mês, a vista dela já não alcança.', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Lá, ao sul, depois das copas, uma clareira e uma árvore de praça. Vocês apontam. Ela olha muito tempo, mesmo sem enxergar, e agradece, e diz que agora vai conseguir dormir.', fx: [{ xp: 20 }] }, falha: { txt: 'Tudo é copa, verde e dourada. A ama diz que não faz mal, que a aldeia está lá, mesmo sem ver.' }, uma: 1 },
      { id: 'barcos', t: 'Contar os barcos da praia', txt: 'Sete barcos pequenos sem vela, puxados para a areia, de quilha para cima. De noite, dizem, saem para o norte com quem foge. Uma ama, ao lado de vocês, olha os barcos e não diz nada, e depois diz que é bonito o mar.' }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     SEDARIA DAS ARANHAS
     ===================================================================== */
  'lug:m2_sedaria': {
    n: 'Sedaria das Aranhas',
    txt: {
      desc: 'Uma encosta de árvores mortas embrulhadas em teia do chão às copas, um pano branco e grosso que brilha ao sol e cheira a mofo e a cobre. Lá no alto, sombras do tamanho de bois se movem devagar. Humanos endividados sobem pelas teias com facas curvas e cestos, cada um preso por uma corda à cintura, e outros seguram a outra ponta, embaixo, em fila.',
      clima: ['Uma corda dá um tranco, e a fila inteira finca os pés.', 'Fios de seda soltos flutuam no ar, brilhando.', 'Um cesto cheio desce devagar, puxado por uma corda.'],
      sentidos: { cheiro: 'mofo, cobre e seda nova', som: 'o roçar das patas lá em cima, e cordas rangendo', luz: 'branca, refletida na teia' },
      gente: 'Fiadores de seda humanos, presos pela cintura, e um capataz élfico de túnica cinzenta com uma roca de prata no cinto.'
    },
    pontos: [
      { id: 'corda', t: 'Segurar uma corda na fila', desc: 'Na fila de baixo, cada humano segura a corda de quem sobe. Quando dá um tranco, ou se puxa a tempo, ou não.', teste: { per: 'atletismo', cd: 13 }, ok: { txt: 'A corda dá o tranco e vocês puxam junto com a moça da corda, os pés fincados na terra. Lá de cima desce um rapaz embrulhado até a cintura em seda, vivo, e branco de medo. O capataz anota: um cesto perdido.', fx: [{ xp: 30 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'A corda escorrega nas mãos e queima as palmas. Outros da fila agarram, e o rapaz desce, mas a mão de vocês fica marcada de seda.', fx: [{ dano: '1d6', t: 'cort' }] }, uma: 1 },
      { id: 'casulo', t: 'Perguntar ao capataz quanto vale a seda mais fina', txt: '— A seda mais fina — diz o elfo, sem levantar a voz — é a que a mãe-aranha tece em volta de um corpo quente. Um casulo inteiro paga a dívida de uma casa inteira. — Ele anota alguma coisa. — Todos aqui sabem disso. Ninguém é obrigado.' },
      { id: 'seda', t: 'Recolher seda caída sem subir', desc: 'Fios soltos caem das copas e se acumulam no mato. Ninguém recolhe, porque é dos elfos.', teste: { per: 'prestidigitacao', cd: 12 }, ok: { txt: 'Vocês juntam um novelo de seda caída, fino como teia, forte como corda. Vale bem em qualquer mercado longe daqui.', fx: [{ ouro: 6 }, { rep: 'vida', v: -1 }] }, falha: { txt: 'A seda gruda nas mãos, nos braços, no cabelo, e o capataz ri pela primeira vez no dia.' }, uma: 1 }
    ],
    musica: 'masmorra',
    luz: 'dia',
    perigo: 1,
    encontros: [{ p: 3, g: [['aranha_gigante', 2]] }, { p: 1, g: [['aranha_gigante', 3]] }]
  },
  'lug:m2_sedaria/alto': {
    n: 'As Copas Embrulhadas',
    chamada: 'Subir pelas teias até as copas',
    variante: 'torre',
    txt: {
      desc: 'Lá em cima, a teia vira chão, parede e teto: corredores brancos entre galhos mortos, macios e pegajosos, onde a luz entra coada e cada passo afunda. Casulos pendem dos galhos como frutas, alguns do tamanho de um saco de grão, outros do tamanho de um homem. As mães-aranha dormem de dia, encolhidas, e o barulho que fazem dormindo é como de chuva.',
      clima: ['Um casulo grande balança, sozinho.', 'Uma pata do tamanho de um remo se estica e se recolhe.'],
      sentidos: { cheiro: 'mofo doce e cobre', som: 'chuva que não é chuva', luz: 'branca, coada pela teia' },
      gente: 'Fiadores de corda na cintura, de facas curvas, que trabalham em silêncio absoluto e se comunicam por puxões.'
    },
    pontos: [
      { id: 'casulo', t: 'Abrir um casulo do tamanho de um homem', desc: 'Um casulo grande balança sozinho entre os galhos. Os fiadores evitam olhar para ele.', teste: { per: 'atletismo', cd: 15 }, ok: { txt: 'Vocês cortam a seda e de dentro sai um fiador, vivo, enjoado, de cabelo inteiro branco, que tinha sido dado por perdido de manhã. Ele não diz nada; vomita, agarra a corda de vocês e desce. O capataz, lá embaixo, risca alguma coisa do rolo, contrariado.', fx: [{ xp: 45 }, { rep: 'povo', v: 2 }] }, falha: { txt: 'A seda é grossa demais, e o barulho de chuva para. Uma mãe-aranha acordou.', fx: [{ dano: '2d6', t: 'ven' }] }, uma: 1 },
      { id: 'mae', t: 'Enfrentar uma mãe-aranha acordada', desc: 'Uma mãe-aranha desce pelos corredores brancos, sem pressa, na direção de quem a acordou.', luta: { inim: [['aranha_gigante', 4]], ok: { txt: 'As aranhas recuam para o fundo da teia, e os corredores brancos ficam quietos. Os fiadores lá embaixo puxam as cordas duas vezes, que é como eles agradecem.', fx: [{ xp: 40 }] } } },
      { id: 'silencio', t: 'Aprender a língua dos puxões', txt: 'Um puxão, estou bem. Dois, agradeço. Três, mais corda. Quatro, puxe agora. Nenhum puxão: não puxe, não espere, me esqueça. Os fiadores ensinam em silêncio, segurando a mão de vocês na corda.' }
    ],
    encontros: [{ p: 3, g: [['aranha_gigante', 3]] }, { p: 1, g: [['aranha_gigante', 2], ['srd_enxame_insetos', 1]] }],
    musica: 'masmorra',
    luz: 'penumbra',
    perigo: 2
  },
  'lug:m2_sedaria/subsolo': {
    n: 'O Chão dos Casulos Velhos',
    chamada: 'Descer ao chão da encosta',
    variante: 'gruta',
    txt: {
      desc: 'Debaixo da encosta, entre as raízes das árvores mortas, o chão é uma camada funda de casulos velhos que caíram ao longo dos séculos, secos, vazios, empilhados como folhas. Pisar neles é afundar até o joelho. Há coisas dentro de alguns que não são de aranha: uma faca curva, um anel, um sapato.',
      clima: ['Um casulo velho se desfaz em pó com um suspiro.', 'Algo pequeno corre por baixo da camada de seda.'],
      sentidos: { cheiro: 'poeira de seda e mofo', som: 'casulos estalando sob os pés', luz: 'cinzenta, filtrada de cima' },
      gente: 'Ninguém. Os fiadores dizem que embaixo da encosta é onde a dívida termina.'
    },
    pontos: [
      { id: 'revirar', t: 'Revirar os casulos velhos', desc: 'Entre os casulos caídos ficaram as coisas de quem não desceu pela corda.', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Facas curvas, anéis de casamento de madeira, um amuleto de bolota com uma presa quebrada desenhada. E um caderninho de casca, com a letra de alguém que contava os dias da dívida da família, e que parou no dia trezentos e doze.', fx: [{ ouro: 8 }] }, falha: { txt: 'A camada cede e vocês afundam até a cintura em seda seca e no que corre por baixo dela.', fx: [{ dano: '1d6', t: 'ven' }] }, uma: 1 },
      { id: 'enterro', t: 'Juntar os objetos e fazer um enterro de lembrança', txt: 'Vocês juntam o que acharam numa cova rasa e dizem os nomes que conseguem ler. Lá em cima, sem saber de nada, alguém da fila de cordas para e olha para baixo, como se tivesse ouvido.' }
    ],
    encontros: [{ p: 2, g: [['aranha_gigante', 2]] }, { p: 1, g: [['srd_enxame_insetos', 2]] }],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 2
  },

  /* =====================================================================
     BODEGA DA SEIVA ROUBADA
     ===================================================================== */
  'lug:m2_bodega': {
    n: 'Bodega da Seiva Roubada',
    txt: {
      desc: 'Uma taverna de troncos meio enterrada entre as raízes, escondida entre o Bosque dos Enforcados e a Clareira, sem fumaça, sem placa e sem caminho que pareça caminho. Lá dentro se vende, num copinho de casca, a seiva roubada dos canais de Coração-de-Seiva: um gole devolve aos humanos uns dias dos anos que lhes tiraram. É o crime mais caro da floresta, e a bodega está sempre cheia.',
      clima: ['Alguém lá fora assobia três notas, e todo mundo para de beber.', 'Um freguês sai com o cabelo um pouco mais escuro na raiz.', 'Uma corda cheia de nós pendurada atrás do balcão.'],
      sentidos: { cheiro: 'pão quente, leite e raiz molhada', som: 'cochichos e copinhos de casca batendo', luz: 'de lanterna tapada, quase nenhuma' },
      gente: 'Humanos de cabelo branco que bebem um gole de cada vez e uma dona de trinta anos e cara de setenta, que anota o fiado com nós numa corda.'
    },
    historia: {
      fundacao: 'A bodega começou como um buraco entre raízes onde um criado fugido escondia os baldes que trazia dos canais. Os primeiros fregueses foram os vizinhos dele. Os segundos, os vizinhos dos vizinhos.',
      ferida: 'Os caçadores do Pouso sabem que a bodega existe. Não sabem onde. Toda lua levam um freguês do caminho de volta, e o freguês sabe o nome de todos os outros.',
      agora: 'A seiva vem dos canais pelas mãos de rapazes corajosos, e quando eles não voltam, vem de outro lugar, de baixo, por um preço que a dona não conta. O fiado é anotado com nós, e a corda está ficando comprida demais.',
      segredo: 'Contam baixo que, quando a seiva dos canais falta, quem enche o barril é uma senhora de cara de moça que vem de debaixo da terra, e que ela cobra em gente.',
      quem: [
        { n: 'Romã Silvado', papel: 'dona da bodega, de trinta anos e cara de setenta', quer: 'que nenhum freguês dela vire casca sem ter tomado, antes, um gole do que era dele', teme: 'o nome que vai faltar na corda de nós no dia em que tiver de pagar a senhora de baixo' },
        { n: 'Cidra Bolota', papel: 'senhora de cara de moça e mãos de velha, que vem quando o barril seca', quer: 'anos, ouro e fregueses que voltem', teme: 'ninguém, ou é o que diz' },
        { n: 'Mabo Urtiga', papel: 'freguês de vinte e um anos, o mais assíduo', quer: 'escurecer o cabelo até a raiz uma vez, para a noiva ver', teme: 'o assobio de três notas' }
      ]
    },
    pontos: [
      { id: 'copinho', t: 'Pedir um copinho de casca', desc: 'Na bodega, quem sabe a senha pede "um copinho de casca". Quem não sabe, pede o que quiser e recebe água.', teste: { per: 'enganacao', cd: 13 }, ok: { txt: 'A dona olha vocês, pesa, e serve. O gole tem gosto de pão quente, de leite e de um dia de sol num campo, e no fundo, bem no fundo, de suor. As feridas ardem e fecham um pouco.', fx: [{ cura: '2d8' }, { trevas: 1 }, { ouro: -5 }] }, falha: { txt: 'Água de chuva, num copinho de casca. A dona sorri pela primeira vez, sem graça nenhuma.' } },
      { id: 'assobio', t: 'Sair para ver quem assobia lá fora', desc: 'Toda noite, alguém assobia três notas no escuro das árvores, e a bodega inteira para de beber.', teste: { per: 'furtividade', cd: 15 }, ok: { txt: 'Um vigia da bodega, um menino de recados com um apito de osso, assobia toda vez que uma coruja branca passa. Hoje passou uma. Ela está pousada num galho, olhando a porta da bodega como quem decora. Vocês jogam uma pedra, e ela vai embora, por hoje.', fx: [{ xp: 25 }] }, falha: { txt: 'Lá fora, só escuro e o farfalhar de asas que não fazem barulho. Quando vocês voltam, metade dos fregueses foi embora.' }, uma: 1 },
      { id: 'corda', t: 'Pagar um nó da corda de fiado de alguém', txt: 'A dona desfaz um nó da corda, o de Mabo Urtiga, e Mabo, lá do canto, levanta o copinho para vocês sem entender. O nó desfeito fica com uma dobra na corda, uma marca de onde esteve, e a dona diz que é assim com toda dívida.', fx: [{ ouro: -3 }, { rep: 'povo', v: 1 }] }
    ],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_bodega/interior': {
    n: 'O Gole Torto',
    chamada: 'Entrar no Gole Torto',
    variante: 'taverna',
    txt: {
      desc: 'O salão da bodega é um galpão de troncos de teto baixo, meio debaixo da terra, com bancos de raiz e uma lanterna tapada que só deixa sair luz para baixo. Atrás do balcão, o barril, a corda de nós e um quadro de avisos feito de casca, onde se pregam pedidos que ninguém assina. Os fregueses bebem um gole de cada vez, e a cada gole o cabelo escurece um instante na raiz e volta.',
      clima: ['Um freguês segura o copinho vazio na mão, sem querer devolver.', 'Alguém ri baixo, de um jeito que ninguém imita.', 'O barril soa oco quando a dona bate nele.'],
      sentidos: { cheiro: 'seiva, terra e lã molhada', som: 'cochichos e o barril, oco', luz: 'para baixo, só para as mãos' },
      gente: 'Lenhadores, criadas de folga, fugitivos de passagem e uma velha de vinte e cinco que vem todo dia e só cheira o copo.'
    },
    pontos: [
      { id: 'quadro', t: 'Ler os pedidos pregados na casca', acao: 'quadro', desc: 'Pedidos sem assinatura' },
      { id: 'velha', t: 'Pagar um gole para a velha que só cheira o copo', desc: 'Uma mulher de vinte e cinco anos com corpo de noventa vem todo dia, pede um copinho vazio e cheira o fundo.', teste: { per: 'intuicao', cd: 12 }, ok: { txt: 'Ela recusa o gole com um sorriso. Diz que, se beber, vai querer de novo, e não tem mais anos para querer. Só cheira, para lembrar. Depois conta que o cheiro do fundo do copo, este mês, mudou: tem pedra e tem ovo, e não tem mais pão, e que isso quer dizer que a seiva não vem mais dos canais.', fx: [{ xp: 25 }] }, falha: { txt: 'Ela aceita, bebe, chora, e vai embora sem pagar a vocês nem com um olhar.' }, uma: 1 },
      { id: 'rumores', t: 'Escutar os cochichos das mesas', acao: 'rumores', desc: 'O que se fala aqui' }
    ],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_bodega/subsolo': {
    n: 'A Despensa Enterrada',
    substitui: ['pontos'],
    chamada: 'Descer à despensa da bodega',
    variante: 'porao',
    txt: {
      desc: 'Atrás do balcão, um alçapão de raiz dá numa despensa enterrada onde ficam os barris vazios, os baldes dos rapazes dos canais e, num canto, um barril que não é como os outros: de madeira escura, liso, com três serpentes entalhadas em volta de um ovo. No chão, uma laje de pedra que não é daqui, com marcas de ter sido arrastada muitas vezes.',
      clima: ['Um ar morno sobe pelas frestas da laje.', 'O barril escuro está cheio, e ninguém o encheu daqui.'],
      sentidos: { cheiro: 'ovo, pedra molhada e seiva', som: 'um sibilo muito baixo, por baixo da laje', luz: 'só a que vocês trouxerem' },
      gente: 'Ninguém. Romã desce sozinha, uma vez por lua, e sobe com o rosto de quem pagou alguma coisa.'
    },
    pontos: [
      { id: 'laje', t: 'Tentar levantar a laje de pedra', desc: 'A laje tem marcas de ter sido arrastada muitas vezes. Por baixo dela sobe um ar morno.', teste: { per: 'atletismo', cd: 18 }, ok: { txt: 'A laje se arrasta um palmo, e o ar morno vira um bafo de ovo e de flor, e lá de baixo, muito fundo, um sibilo de três tempos para no meio. Vocês empurram a laje de volta. Por aqui não é o caminho: é a porta de entrega de alguém, e alguém do outro lado agora sabe que vocês existem.', fx: [{ xp: 30 }, { rep: 'soc_taca', v: -1 }] }, falha: { txt: 'A laje não se mexe. Mas por baixo dela alguém bate três vezes, devagar, como quem responde.', fx: [{ cond: 'amedrontado' }] }, uma: 1 },
      { id: 'barril', t: 'Examinar o barril das três serpentes', txt: 'As três serpentes entalhadas se enrolam num ovo de ouro, de verdade, embutido na madeira. A seiva dentro dele tem cheiro de pedra e de ovo, e não de pão. Romã aparece no alto da escada e diz, cansada, que quando os canais secam, a seiva vem de baixo, e que de baixo ninguém pergunta o preço.' }
    ],
    musica: 'subsolo',
    luz: 'trevas',
    perigo: 0
  },

  /* =====================================================================
     ASILO DA RAIZ
     ===================================================================== */
  'lug:m2_asilo_raiz': {
    n: 'Asilo da Raiz',
    txt: {
      desc: 'Uma casa comprida de madeira, com uma varanda virada para o sol e uma fileira de cadeiras de vime, onde gente de vinte e poucos anos com corpo de noventa passa o dia sentada ao sol, contando o tempo que falta. Ninguém conversa. Contam. A irmã que cuida deles anda entre as cadeiras de avental de linho cru, com o cabelo mais escuro da casa.',
      clima: ['Uma mão de papel aperta a manga de quem passa.', 'O sol anda e as cadeiras são arrastadas atrás dele, uma a uma.', 'Alguém para de contar, e a irmã vai até a cadeira dele.'],
      sentidos: { cheiro: 'sabão de cinza, chá e pele velha', som: 'a contagem baixa e o vime rangendo', luz: 'de sol inteiro, a coisa mais bem cuidada da casa' },
      gente: 'Os que pagaram ao Dízimo quase tudo, que não conseguem mais trabalhar nem voltar para casa, e uma irmã humana que não paga Dízimo nenhum.'
    },
    pontos: [
      { id: 'cadeiras', t: 'Arrastar as cadeiras atrás do sol', txt: 'É o trabalho da casa: a cada hora, as cadeiras de vime andam um palmo atrás do sol, para que ninguém fique na sombra. Vocês arrastam a fileira inteira. Na última cadeira, um homem de vinte e seis anos agradece com um aceno de cabeça e continua a contar, sem perder o número.' },
      { id: 'contar', t: 'Perguntar a alguém o que ele está contando', desc: 'Todos na varanda contam baixinho, sem parar, de olhos no sol.', teste: { per: 'intuicao', cd: 12 }, ok: { txt: 'Não estão contando o tempo que falta. Estão contando o tempo que tiveram: os dias bons, um por um, os que lembram. Um homem está no dia quatrocentos e três, e o dia quatrocentos e três foi uma tarde de pesca com o pai. Ele sorri. Ainda tem uns cem para contar.', fx: [{ xp: 25 }] }, falha: { txt: 'O velho moço não responde. Só aumenta um pouco a voz, para não perder o número.' }, uma: 1 },
      { id: 'templo', t: 'Pedir à irmã que cuide das feridas', acao: 'templo', desc: 'Cura, e uma conversa sem pressa' }
    ],
    musica: 'templo',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_asilo_raiz/interior': {
    n: 'A Casa Comprida',
    substitui: ['pontos'],
    chamada: 'Entrar na casa comprida',
    variante: 'nave',
    txt: {
      desc: 'Por dentro, a casa é um corredor só, de camas baixas dos dois lados, cada uma com um nome talhado na cabeceira e um passarinho de madeira pendurado. Não há altar. Há uma mesa comprida no fim, onde a irmã reparte o pão, e na mesa, riscados a unha, dois gravetos amarrados com linha crua, apagados e redesenhados tantas vezes que a madeira afundou.',
      clima: ['A irmã troca os lençóis de uma cama vazia e não tira o passarinho.', 'Alguém respira alto à noite, e todo o corredor escuta junto.'],
      sentidos: { cheiro: 'sabão de cinza e pão', som: 'respirações e o vento na varanda', luz: 'de janela, mansa' },
      gente: 'Os que não aguentam mais nem a varanda, deitados, e a irmã, que passa a noite acordada e de manhã ainda ri.'
    },
    pontos: [
      { id: 'pao', t: 'Sentar à mesa comprida quando a irmã reparte o pão', txt: 'Ela reparte em pedaços iguais, até para quem não come mais, e deixa o pedaço na cabeceira. Antes, diz uma coisa baixa, que vocês não entendem inteira; termina com "a manhã vem". Alguns dos que estão deitados respondem, sem voz, só com a boca: já vem.' },
      { id: 'marca', t: 'Perguntar à irmã o que são os gravetos riscados na mesa', desc: 'Na mesa do pão há um desenho riscado a unha, apagado e refeito muitas vezes: dois gravetos amarrados.', teste: { per: 'persuasao', cd: 14 }, ok: { txt: 'A irmã olha vocês por muito tempo, decide alguma coisa e diz: — Aqui ninguém morre devendo. É só isso que quer dizer. — Depois apaga o desenho com a palma da mão, como sempre, e diz que se alguém de fora perguntar, foi um viajante qualquer que riscou.', fx: [{ xp: 25 }, { flag: 'amb_vida_asilo_alva' }] }, falha: { txt: 'A irmã ri, apaga o risco com a palma da mão e diz que é coisa de criança, de um tempo em que aqui ainda havia criança.' }, uma: 1 },
      { id: 'velar', t: 'Passar a noite acordado no corredor, para a irmã dormir', descanso: 'curto', desc: 'Descanso curto' }
    ],
    musica: 'templo',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_asilo_raiz/subsolo': {
    n: 'O Porão da Madrugada',
    substitui: ['pontos'],
    chamada: 'Descer ao porão da casa comprida',
    variante: 'porao',
    txt: {
      desc: 'Debaixo da casa comprida, um porão de chão batido onde se guardam a lenha, o sabão de cinza e as cadeiras quebradas. Num canto, atrás das cadeiras, uma esteira, três bancos, uma vela de sebo apagada num pires, e na parede, riscadas com carvão e mal apagadas, folhas de palavras copiadas à mão, sem assinatura.',
      clima: ['O pavio da vela ainda está morno.', 'Passos na escada, de madrugada, de três a sete pessoas.'],
      sentidos: { cheiro: 'sebo, lenha e terra', som: 'um sussurro de leitura, quando há', luz: 'nenhuma, a não ser a vela, que é crime' },
      gente: 'De madrugada, poucos. Gente que reparte um pão e lê em voz baixa, e que se despede com uma frase só.'
    },
    pontos: [
      { id: 'carta', t: 'Ler as palavras copiadas na parede', desc: 'As palavras na parede são de uma carta copiada à mão, sem assinatura, que passou de reino em reino.', teste: { per: 'investigacao', cd: 12 }, ok: { txt: '"Aos que estão em todos os reinos e em nenhum." O resto está meio apagado, mas fala de uma luz que não cobra nada, e de uma morte que não vai ser remendada, vai ser vencida. Embaixo, numa letra diferente, mais nova, alguém escreveu: "Avelã esteve aqui."', fx: [{ xp: 25 }, { flag: 'amb_vida_carta' }] }, falha: { txt: 'O carvão borrou, e o que dá para ler não faz sentido: manhã, luz, nenhum. A irmã, no alto da escada, pede que vocês subam.' }, uma: 1 },
      { id: 'vela', t: 'Esconder melhor a vela de sebo', desc: 'Em Aelvarin, uma vela acesa é crime de fogo. Esta foi deixada à vista, para quem descer.', teste: { per: 'prestidigitacao', cd: 11 }, ok: { txt: 'Vocês escondem a vela, o pires e o sebo dentro de uma cadeira quebrada, num oco do vime. Quem procurar não acha. Quem precisar, acha.', fx: [{ xp: 15 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O pires cai e quebra. O barulho sobe pela casa inteira, e lá em cima alguém para de contar.' }, uma: 1 },
      { id: 'madrugada', t: 'Esperar a madrugada no porão', txt: 'Lá pela última hora da noite, descem cinco: a irmã, dois velhos moços da varanda, uma criada de outra aldeia e um lenhador. Repartem um pão em seis, contando vocês sem perguntar. Ninguém diz o próprio nome. Na despedida, cada um diz a mesma coisa: — A manhã vem.' }
    ],
    musica: 'luto',
    luz: 'trevas',
    perigo: 0
  },
  'lug:m2_asilo_raiz/ceu': {
    n: 'O Sol da Varanda',
    chamada: 'Olhar o céu da varanda',
    variante: 'aereo',
    txt: {
      desc: 'O Asilo fica na borda da floresta, onde a copa se abre e o sol entra inteiro, e é por isso que foi construído aqui. O céu sobre a varanda é o mais simples de Aelvarin: azul, um sol e mais nada. Os que contam olham para ele o dia inteiro, e não dizem que é bonito, porque é óbvio.',
      clima: ['Uma nuvem cobre o sol e toda a varanda prende a respiração.', 'O sol sai de novo e alguém ri, uma vez.'],
      sentidos: { cheiro: 'ar morno', som: 'a contagem, da varanda', luz: 'de sol inteiro' }
    },
    pontos: [
      { id: 'nuvem', t: 'Torcer para a nuvem sair da frente do sol', txt: 'A varanda inteira torce junto, calada. Quando a nuvem passa, um homem diz "pronto", baixinho, e é a única palavra que ele diz no dia inteiro. A irmã, de dentro da casa, diz "pronto" também.' },
      { id: 'tempo', t: 'Medir pela sombra quanto falta para o pôr do sol', desc: 'No Asilo, saber a hora é saber quantas vezes ainda se vai arrastar as cadeiras.', teste: { per: 'sobrevivencia', cd: 10 }, ok: { txt: 'Seis vezes. Vocês dizem em voz alta, e a varanda inteira relaxa um pouco, como se seis fosse muito.', fx: [{ xp: 10 }] }, falha: { txt: 'Vocês dizem três, e o sol fica no céu muito mais tempo, e a varanda ri baixinho do erro, o que é bom.' } }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     PORTAL DE ESPINHOS
     ===================================================================== */
  'lug:m2_portal_espinhos': {
    n: 'Portal de Espinhos',
    txt: {
      desc: 'Um arco de espinheiros vivos trançados até a altura de três homens, com espinhos do comprimento de um dedo, na estrada do sul para Coração-de-Seiva. Debaixo dele, uma fila de humanos espera em silêncio para entrar na capital. Dois Mordomos examinam dentes, olhos e mãos, e um elfo encosta um espinho no pulso de cada um: verde, entra; amarelo, talvez; cinza, volta para casa.',
      clima: ['Um espinho fica cinza, e a fila inteira olha para o chão.', 'Dois jovens de mãos dadas, que não querem soltar.', 'Um espinho verde, e a família atrás comemora sem som.'],
      sentidos: { cheiro: 'flor de espinheiro e suor de fila', som: 'o silêncio da fila e o raspar de dentes conferidos', luz: 'recortada pelos espinhos' },
      gente: 'Moços e moças das aldeias que vieram servir, carregadores, criados e, de um lado, um banco onde sentam os que tiveram o espinho cinza e não sabem para onde ir.'
    },
    pontos: [
      { id: 'espinho', t: 'Oferecer o próprio pulso ao espinho', desc: 'O elfo do portal encosta um espinho no pulso de quem quer entrar. Gente de fora também pode pedir.', teste: { sv: 'con', cd: 12 }, ok: { txt: 'O espinho bebe uma gota e fica verde, muito verde, de um verde que ninguém da fila viu ainda. O elfo levanta os olhos, interessado, e anota o nome de vocês num livro à parte. A fila olha para vocês com uma pena que não sabe explicar.', fx: [{ xp: 15 }, { rep: 'vida', v: 1 }] }, falha: { txt: 'O espinho bebe e fica amarelo. O elfo diz que estrangeiro, amarelo, ainda vale mais que clareiro verde, e anota assim mesmo.', fx: [{ dano: '1d4', t: 'perf' }] }, uma: 1 },
      { id: 'banco', t: 'Sentar no banco dos que tiveram o espinho cinza', txt: 'Ninguém no banco fala. Um rapaz de dezenove anos e cabelo branco segura um bilhete de recomendação que não serviu para nada. Diz, depois de um tempo, que o espinho estava certo: ele tem poucos anos. Só não sabia que eram tão poucos.' },
      { id: 'pintar', t: 'Pintar de verde o espinho de alguém, por baixo da manga', desc: 'Corre na fila que dá para enganar o espinho com tinta de folha passada no pulso.', teste: { per: 'prestidigitacao', cd: 16 }, ok: { txt: 'Um moço de espinho cinza entra na capital com o pulso pintado. Ele vai ter trabalho, comida e coleira. Vocês não sabem se fizeram um bem. Ele sabe: abraça vocês antes de entrar.', fx: [{ xp: 30 }, { trevas: 1 }] }, falha: { txt: 'O elfo sente a tinta no espinho antes de encostar e sorri. O moço é mandado de volta, e vocês, para o fim da fila.', fx: [{ rep: 'vida', v: -1 }] }, uma: 1 }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_portal_espinhos/alto': {
    n: 'O Alto do Arco',
    chamada: 'Subir ao alto do arco de espinhos',
    variante: 'muralha',
    txt: {
      desc: 'Os espinheiros do arco são trançados grossos o bastante para se andar por cima, com cuidado, e lá em cima há um passadiço estreito por onde os guardas élficos vigiam a estrada. Daqui se vê a fila inteira, a estrada do sul até o trigo cinzento e, ao norte, o tronco de Coração-de-Seiva subindo até as nuvens como uma parede verde.',
      clima: ['Um espinho prende a manga de quem passa e não solta.', 'Ao norte, a capital pulsa, e o arco pulsa junto.'],
      sentidos: { cheiro: 'flor de espinheiro', som: 'a fila lá embaixo, quieta', luz: 'larga, de estrada' },
      gente: 'Um guarda élfico, imóvel, que conta a fila de cima e conta de novo.'
    },
    pontos: [
      { id: 'fila', t: 'Contar a fila de cima', txt: 'Cento e quarenta pessoas, e mais umas trinta chegando pela estrada. O guarda conta junto e diz que é pouco, que antes eram trezentas, e que as aldeias andam escondendo os moços. Diz isso sem raiva, como quem fala do tempo.' },
      { id: 'rosa', t: 'Arrancar uma flor do espinheiro vivo', desc: 'O espinheiro do arco floresce em flores pequenas, brancas, que os Mordomos usam para marcar os aprovados.', teste: { per: 'natureza', cd: 13 }, ok: { txt: 'A flor sai sem o espinheiro notar. Presa na roupa, ela faz os Mordomos lá embaixo acenarem para vocês como se vocês fossem aprovados de antemão. Vale para uma passagem.', fx: [{ xp: 15 }, { flag: 'amb_vida_flor_portal' }] }, falha: { txt: 'O espinheiro nota, e um espinho do comprimento de um dedo entra na palma da mão.', fx: [{ dano: '1d6', t: 'perf' }] }, uma: 1 }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_portal_espinhos/interior': {
    n: 'O Posto dos Mordomos',
    substitui: ['pontos'],
    chamada: 'Entrar no posto dos Mordomos',
    variante: 'salao',
    txt: {
      desc: 'Ao lado do arco, uma casa de madeira clara onde os Mordomos do portal guardam os livros de entrada, as luvas de examinar e os espinhos usados, cada um num tubinho de vidro com o nome de quem foi provado. Há prateleiras de tubinhos até o teto, verdes, amarelos e cinzas, e um Mordomo velho que passa o dia separando por cor.',
      clima: ['Um tubinho cinza cai e rola para debaixo da mesa.', 'Uma pena de ganso rabisca e para.'],
      sentidos: { cheiro: 'tinta e vidro', som: 'tubinhos de vidro tilintando', luz: 'clara, de escritório' },
      gente: 'Um Mordomo velho de cabelo ainda castanho, que nunca foi provado, e dois aprendizes.'
    },
    pontos: [
      { id: 'tubinhos', t: 'Perguntar para que servem os espinhos guardados', desc: 'Cada espinho que provou alguém fica guardado num tubinho de vidro com o nome.', teste: { per: 'persuasao', cd: 14 }, ok: { txt: 'O Mordomo velho explica com orgulho: os verdes vão para a capital, para os Senhores escolherem criados pela gota. Os cinzas vão para o Alambique, onde servem de medida. Os amarelos ficam aqui, esperando. — Ninguém se perde — diz. — Nem uma gota.', fx: [{ xp: 20 }] }, falha: { txt: '— Arquivo — diz o Mordomo, e não fala mais.' }, uma: 1 },
      { id: 'quebrar', t: 'Derrubar a prateleira dos tubinhos cinzas', desc: 'Na prateleira de baixo, centenas de tubinhos cinzas esperam a carroça do Alambique.', teste: { per: 'prestidigitacao', cd: 14 }, ok: { txt: 'A prateleira cai como se tivesse caído sozinha. Centenas de tubinhos se quebram, e os espinhos cinzas se misturam no chão, sem nome. O Mordomo velho chora de raiva, e os aprendizes, de costas para ele, sorriem.', fx: [{ xp: 30 }, { rep: 'vida', v: -1 }] }, falha: { txt: 'A prateleira balança, e um aprendiz a segura no último instante, e olha para vocês sem saber se agradece ou denuncia.' }, uma: 1 }
    ],
    musica: 'interior',
    luz: 'dia',
    perigo: 0
  },

  /* =====================================================================
     SALÃO DOS BANQUETES ETERNOS
     ===================================================================== */
  'lug:m2_salao_banquetes': {
    n: 'Salão dos Banquetes Eternos',
    txt: {
      desc: 'Uma clareira coberta por galhos trançados, com uma mesa que dá a volta numa árvore inteira e uma música que não parou desde o primeiro dia, há sessenta anos. Os convidados élficos se revezam, dormem nas almofadas, acordam e voltam a comer. Os criados humanos que serviram o primeiro prato estão mortos de velhice. Os netos deles servem agora.',
      clima: ['Um músico élfico dorme tocando e não erra uma nota.', 'Um prato chega, outro sai, um terceiro volta.', 'Uma criada de cabelo branco enche as taças sem fazer barulho.'],
      sentidos: { cheiro: 'banquete, flor e uma doçura cansada', som: 'a música que nunca parou e talheres', luz: 'de lanterna de vaga-lume acesa de dia' },
      gente: 'Senhores élficos à mesa, deitados, sorrindo; criados humanos que servem desde os seis anos; e o anfitrião, na cabeceira, comendo uvas que não apodrecem, uma por hora.'
    },
    pontos: [
      { id: 'sentar', t: 'Aceitar o convite para sentar à mesa', desc: 'O anfitrião élfico convida todo viajante a sentar e contar alguma coisa que ele ainda não saiba.', teste: { per: 'atuacao', cd: 15 }, ok: { txt: 'Vocês contam uma história que ele não sabia, de estrada, de lama, de gente que morre velha. Ele escuta com uma uva parada na mão por uma hora inteira, a primeira hora em sessenta anos sem uva. Depois agradece, e manda os criados encherem a bolsa de vocês com doces que não estragam.', fx: [{ xp: 35 }, { ouro: 5 }] }, falha: { txt: 'Ele já sabia. Ele sabia o fim antes de vocês chegarem ao meio. Sorri, gentil, e oferece uma uva, por consolo.' }, uma: 1 },
      { id: 'musica', t: 'Pedir aos músicos que parem por um instante', txt: 'O músico mais velho olha para vocês com horror, como se tivessem pedido que ele parasse de respirar. — Se parar — sussurra, sem parar de tocar —, o senhor pode notar que o tempo passou. — E toca mais alto.' },
      { id: 'criada', t: 'Encher as taças no lugar de uma criada, para ela descansar', txt: 'Ela entrega o jarro sem acreditar e senta no chão, atrás de uma coluna, pela primeira vez no dia. Fecha os olhos. Nenhum convidado percebe a troca. Quando vocês devolvem o jarro, ela diz que a avó dela serviu o primeiro prato, e a mãe, o segundo, e que ela não sabe qual é o número do prato dela.' }
    ],
    musica: 'palacio',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_salao_banquetes/interior': {
    n: 'A Mesa Que Dá a Volta',
    substitui: ['pontos'],
    chamada: 'Sentar à mesa que dá a volta',
    variante: 'salao',
    txt: {
      desc: 'A mesa é um anel de madeira viva em volta do tronco de uma árvore, comprida o bastante para que quem senta não veja quem está do outro lado. Em sessenta anos, ninguém a limpou inteira: num lado é o prato de hoje; no outro, se alguém der a volta, ainda há restos de pratos de décadas, endurecidos, intactos, porque nada apodrece aqui.',
      clima: ['Do outro lado da árvore, alguém ri de uma piada contada há quarenta anos.', 'Um prato de ontem, outro de dez anos, os dois iguais.'],
      sentidos: { cheiro: 'comida que não estraga e não cheira', som: 'a música, e conversas que recomeçam', luz: 'de vaga-lume, dourada' },
      gente: 'Convidados que nunca deram a volta na mesa e não pretendem.'
    },
    pontos: [
      { id: 'volta', t: 'Dar a volta inteira na mesa', desc: 'Ninguém em sessenta anos deu a volta na mesa inteira. Do outro lado do tronco estão os pratos mais antigos.', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Do outro lado, o primeiro prato do banquete, ainda servido, intacto, com um garfo de prata atravessado. E ao lado, a cadeira do primeiro convidado, vazia, com um papel dobrado em cima. No papel, em letra élfica antiga: "Volto já." Está ali há sessenta anos.', fx: [{ xp: 30 }] }, falha: { txt: 'A mesa é mais comprida do que parece, e depois de uma hora vocês estão de volta onde começaram, sem saber como.' }, uma: 1 },
      { id: 'uva', t: 'Roubar uma uva da cabeceira', txt: 'A uva não apodrece, não amassa, não tem cheiro. Na boca, estoura com gosto de verão e depois de nada. O anfitrião vê e ri, encantado: em sessenta anos, ninguém tinha roubado dele.' }
    ],
    musica: 'palacio',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_salao_banquetes/alto': {
    n: 'O Teto de Galhos Trançados',
    chamada: 'Subir ao teto de galhos do salão',
    variante: 'telhado',
    txt: {
      desc: 'O teto do salão é um trançado de galhos vivos onde ficam penduradas as lanternas de vaga-lume, centenas, trocadas toda noite por criados que andam lá em cima de pés descalços. Por entre os galhos se vê, embaixo, a mesa redonda inteira, como um relógio, e a música sobe e fica presa no trançado, zumbindo.',
      clima: ['Uma lanterna se apaga e um criado corre para trocar.', 'A música zumbe nos galhos como uma colmeia.'],
      sentidos: { cheiro: 'folha e banquete, de cima', som: 'a música, presa no teto', luz: 'de vaga-lume, de baixo para cima' },
      gente: 'Criados de teto, os mais leves da casa, que nunca descem enquanto há banquete, e há sempre banquete.'
    },
    pontos: [
      { id: 'relogio', t: 'Olhar a mesa de cima, como um relógio', txt: 'Do alto, a mesa é um anel, e os convidados se movem por ela devagar, num sentido só, como ponteiros. Um criado de teto diz que, se um dia todos chegarem ao mesmo tempo ao primeiro prato, o banquete acaba. Diz isso como quem conta uma história de ninar.' },
      { id: 'lanternas', t: 'Soltar os vaga-lumes de uma lanterna', desc: 'Os vaga-lumes das lanternas morrem presos em uma noite. Os criados trocam todos, todo dia.', teste: { per: 'adestrar', cd: 11 }, ok: { txt: 'Vocês abrem uma lanterna e os vaga-lumes saem pelo trançado, para o céu de verdade. Um criado de teto vê, e abre outra, e outra. Lá embaixo, o salão fica um pouco mais escuro e ninguém nota, porque ninguém olha para cima.', fx: [{ xp: 20 }] }, falha: { txt: 'Os vaga-lumes não saem. Ficam na boca da lanterna, piscando, como se não soubessem mais o que fazer com a porta aberta.' }, uma: 1 }
    ],
    musica: 'alto',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_salao_banquetes/subsolo': {
    n: 'As Cozinhas de Baixo',
    substitui: ['pontos'],
    chamada: 'Descer às cozinhas do banquete',
    variante: 'porao',
    txt: {
      desc: 'Debaixo da clareira, entre as raízes, as cozinhas que alimentam o banquete há sessenta anos: fornos de pedra fria onde nada se assa, porque fogo é crime, e mesas compridas onde se cortam frutas, se mexem cremes e se montam pratos que não precisam de fogo. Os cozinheiros são humanos, filhos e netos dos primeiros, e dormem embaixo das mesas, em turnos.',
      clima: ['Um cozinheiro dorme sentado com a faca na mão.', 'Um prato sobe pelo poço de corda, e outro desce vazio.', 'Ninguém aqui viu o salão de cima.'],
      sentidos: { cheiro: 'fruta cortada, creme e raiz úmida', som: 'facas, cordas e um ronco', luz: 'de vaga-lume velho, fraca' },
      gente: 'Cozinheiros de terceira geração, de cabelo branco aos vinte, que sabem fazer mil pratos e nunca comeram nenhum.'
    },
    pontos: [
      { id: 'prato', t: 'Comer um prato do banquete com os cozinheiros', desc: 'Os cozinheiros nunca provaram o que fazem. É lei da casa.', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'Vocês convencem a cozinheira-chefe a provar uma colherada do creme de flor, só uma, com vocês, escondidos atrás do forno frio. Ela come, fecha os olhos e ri como uma menina. Depois chora, e depois volta a mexer o creme, mais devagar, com outro cuidado.', fx: [{ xp: 25 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'A cozinheira-chefe recusa, ofendida: ela é cozinheira, não convidada.' }, uma: 1 },
      { id: 'forno', t: 'Acender um fogo de verdade num dos fornos frios', desc: 'Os fornos de pedra das cozinhas nunca foram acesos. Acender é crime de fogo, para a casa inteira.', teste: { per: 'sobrevivencia', cd: 15 }, ok: { txt: 'Uma chama pequena, de lenha de raiz seca, e um pão de trigo de verdade, assado, com casca. Os cozinheiros se juntam em volta do forno como em volta de um milagre. O pão é dividido em quarenta pedaços. O forno é apagado antes que a fumaça suba.', fx: [{ xp: 40 }, { rep: 'vida', v: -1 }, { trevas: 1 }] }, falha: { txt: 'A fumaça sobe pelo poço dos pratos e chega ao salão. Lá em cima a música, pela primeira vez em sessenta anos, desafina.', fx: [{ rep: 'vida', v: -2 }] }, uma: 1 },
      { id: 'ar', t: 'Seguir o ar frio que sai de trás do forno mais velho', desc: 'Atrás do forno mais velho das cozinhas sai um ar que não é das raízes: frio, parado, de pedra, e os cozinheiros põem ali as frutas para não amolecerem.', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Atrás do forno, uma laje solta, e embaixo dela uma escada de pedra que nenhum elfo fez, descendo reta para um frio de séculos. Os primeiros cozinheiros, há sessenta anos, já guardavam fruta no primeiro degrau. Ninguém desceu o segundo.', fx: [{ xp: 30 }, { flag: 'amb_rev_m2_salao_banquetes_abismo' }] }, falha: { txt: 'O ar frio some entre as pedras do forno, e a cozinheira-chefe pede que vocês saiam do caminho das frutas.' } }
    ],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 0
  }
});

