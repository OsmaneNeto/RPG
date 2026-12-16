/* Crônicas de Vaelmor — AMBIENTES AUTORAIS DO REINO DA VIDA, parte 1 (docs/MUNDO.md §4).
   O macroambiente (reino:vida), as duas regiões, as treze comarcas e Coração-de-Seiva inteira:
   superfície, céu, alto, interior, subsolo, a Raiz que Bate e os bairros.
   Regra de camada: este arquivo só chama AMB.registrarMuitos. Flags escritas daqui começam com amb_. */
'use strict';

AMB.registrarMuitos({
  /* =====================================================================
     O REINO: a Roda que não gira
     ===================================================================== */
  'reino:vida': {
    n: 'O Império Verdejante',
    chamada: 'Entrar na Roda Verde',
    txt: {
      desc: 'A Roda Verde não gira. Desde a Noite das Tochas o fogo é o pior crime destas terras, e sem fogo não há cinza, e sem cinza o rio não leva ninguém: os mortos ficam pendurados nas árvores das praças, sussurrando o próprio nome. Aqui cada um nasce num galho, e o galho é o dever; o Dízimo se paga em anos, e os anos escorrem dourados pelos canais de Coração-de-Seiva. Os cantos dizem que esta é a Estação do Ferro, a última e a pior, e que ela termina numa dança.',
      clima: ['"Melhor cumprir mal o próprio galho do que bem o galho de outro."', 'Fumaça acima das copas é crime da aldeia inteira.', 'Nas encruzilhadas, uma bolinha de mel no chão, para Bhadu.', 'Muito longe, para o lado da Planície, um tambor que ninguém toca.'],
      sentidos: { cheiro: 'seiva, flor passada e, por baixo de tudo, ferro', som: 'folhas, o sussurro das cascas e o tambor que ninguém toca', luz: 'verde e lenta, coada por sete andares de copa' },
      gente: 'Elfos que não envelhecem no Galho Alto, Mordomos no Meio, clareiros de cabelo branco nas Raízes e, fora da árvore, os que a lei não conta. Saúda-se com "Que Bhadu te abra o caminho", e responde-se "Galho firme".'
    },
    pontos: [
      { id: 'batimento', t: 'Lembrar o Batimento do Mar de Seiva', txt: 'No começo, um ovo de ouro boiando no escuro, e debaixo dele, enrolada, a Serpente Sem-Fim. Deuses e Sem-Taça bateram juntos o Mar de Seiva; Kaelor bebeu o veneno e ficou de garganta preta, e Ishvel, disfarçado de dançarina, roubou a taça da Seiva Primeira. Desde então os deuses não morrem. Os elfos dizem que os humanos descendem dos que tentaram roubar; as avós dizem que a taça foi roubada deles.' },
      { id: 'estacoes', t: 'Lembrar as Quatro Estações do Mundo', txt: 'A Primavera da Roda, quando ninguém morria antes da hora; o Verão das Taças; o Outono das Folhas; e o Inverno, a Estação do Ferro, esta, em que o dever se esquece, os reis comem os povos e a guerra não acaba. Acaba, dizem, quando o Dançarino abrir o terceiro olho.' },
      { id: 'leis', t: 'Repassar as leis que todo forasteiro aprende', txt: 'A lei do galho: ninguém faz ofício de outra altura. A lei da fumaça: fumaça acima das copas, paga a aldeia inteira. A lei da cinza: guardar cinza de morto é crime de fogo. E o único fogo que a lei permite se chama Fogueira de Ensinar.' },
      { id: 'cantiga', t: 'Cantarolar a cantiga das parteiras', desc: 'Toda parteira de Aelvarin canta a mesma cantiga de ninar, e a cantiga tem um buraco no meio do refrão, onde as velhas só cantarolam.', teste: { per: 'atuacao', cd: 12 }, ok: { txt: 'Vocês acertam o compasso e param, sem querer, exatamente no buraco. Uma velha de vinte anos olha como quem reconhece um parente e diz, baixo, que ali havia um nome, e que ninguém mais sabe qual.', fx: [{ xp: 15 }] }, falha: { txt: 'Vocês enchem o buraco com uma palavra qualquer e a melodia desanda. Ninguém ri. Uma mulher cospe de lado, como quem afasta azar.' }, uma: 1 }
    ],
    musica: 'viagem'
  },

  'reg:aelvarin': {
    n: 'Aelvarin',
    txt: {
      desc: 'Floresta onde nada envelhece, porque os anos são cobrados de outros. As árvores são mais velhas que os reinos e algumas se lembram; as raízes mudam de lugar quando ninguém olha, e os pássaros cantam com voz de gente. Nas aldeias, as avós têm vinte anos. Nos galhos altos, os elfos têm quinhentos e não aparentam um dia.',
      clima: ['Folhas que brilham como pele molhada.', 'Um perfume enjoativo de flor e carne.', 'De madrugada, o chão inteiro pulsa uma vez, fundo.', 'Pétalas brancas caem de árvore nenhuma.'],
      sentidos: { cheiro: 'flor, mel e carne', som: 'pássaros de voz humana e o ranger das raízes', luz: 'dourada, vinda de dentro das árvores' },
      gente: 'Clareiros que contam a idade pela cor do cabelo, elfos da Seiva que contam a dos outros e caçadores do Dízimo que contam os que fogem.'
    },
    pontos: [
      { id: 'ler', t: 'Ler a floresta antes de entrar nela', desc: 'Na borda de Aelvarin as árvores parecem esperar, e o caminho de ontem nem sempre é o caminho de hoje.', teste: { per: 'sobrevivencia', cd: 13 }, ok: { txt: 'Vocês aprendem o truque dos guias: seguir o musgo morto, nunca o vivo, porque o vivo se mexe. A trilha deixa de mudar debaixo dos pés.', fx: [{ xp: 20 }] }, falha: { txt: 'Meia hora depois vocês passam pela mesma árvore pela terceira vez, e ela parece mais perto da trilha do que antes.' } },
      { id: 'dedos', t: 'Contar nos dedos os anos que restam, como fazem os clareiros', txt: 'Todo clareiro sabe fazer a conta: a idade da mãe quando nasceu, as colheitas que pagou, a cor do cabelo. Os dedos acabam antes da conta. Ninguém aqui diz o resultado em voz alta, porque dá azar e porque os Mordomos escutam.' },
      { id: 'desperta', t: 'Distinguir árvore desperta de árvore que só dorme', desc: 'Algumas árvores de Aelvarin acordam. Os lenhadores velhos dizem que a diferença está na casca, que respira.', teste: { per: 'natureza', cd: 14 }, ok: { txt: 'A casca de uma delas sobe e desce, muito devagar, como um peito dormindo. Vocês dão a volta larga, e o galho que ia cair não cai.', fx: [{ xp: 20 }] }, falha: { txt: 'Vocês encostam para descansar justo na que respira. Um galho desce como um braço e alguém sai com o ombro roxo.', fx: [{ dano: '1d6', t: 'cont' }] } }
    ],
    musica: 'explorar'
  },

  'reg:planicie_rubra': {
    n: 'A Planície Rubra',
    txt: {
      desc: 'Os cantos da Vida a chamam de Campo do Dever. A terra é vermelha até um palmo de fundura, e os soldados que caem levantam na manhã seguinte e voltam para a linha, porque ninguém mandou parar. Ferro e a Seiva pagam por dente na mesma mesa, há quatro gerações, por uma ofensa que ninguém lembra.',
      clima: ['Tambores de guerra que ninguém toca.', 'O cheiro de ferro na língua.', 'Abutres grandes demais, pacientes.', 'De manhã, uma espada fincada que não estava ali à noite.'],
      sentidos: { cheiro: 'ferro, lona molhada e carne passada', som: 'tambores sem tocador e, de madrugada, passos em fila', luz: 'avermelhada, como se a terra a devolvesse para o céu' },
      gente: 'Lonistas de fita no braço, lavadeiras de duas tinas, recolhedores de dente, mães de lenço branco e mortos de farda em fila, esperando a vez.'
    },
    pontos: [
      { id: 'tambor', t: 'Ouvir o tambor que ninguém toca', txt: 'Os velhos dizem que é o tambor de cintura do Dançarino, contando o tempo até o fim da estação. Os recrutas dizem que é o próprio coração. Depois de um dia na Planície, ninguém consegue andar fora do compasso.' },
      { id: 'dormem', t: 'Atravessar um trecho sem pisar em quem dorme', desc: 'No campo aberto, entre uma linha e outra, há corpos deitados que ainda não levantaram. Pisar num deles é acordá-lo.', teste: { per: 'furtividade', cd: 13 }, ok: { txt: 'Vocês passam na ponta dos pés, entre mãos abertas e fitas cortadas, e nenhum se mexe. Do outro lado, um recolhedor de dentes tira o chapéu para vocês, impressionado.', fx: [{ xp: 20 }] }, falha: { txt: 'Uma bota acha um ombro. O morto senta, olha para vocês sem olhos e pergunta, educado, para que lado fica a linha.', fx: [{ cond: 'amedrontado' }] } },
      { id: 'cocheiro', t: 'Lembrar o Canto do Cocheiro', txt: 'O Príncipe Varuth largou o arco no meio do campo, porque do outro lado estavam os primos. O cocheiro dele disse que um homem deve agir sem morder o fruto da ação, e abriu a boca, e o príncipe viu o mundo inteiro lá dentro. Uma vez por ano, o soldado mais velho de cada lado recita o canto num carro parado, e ninguém ataca até o fim.' }
    ],
    musica: 'explorar'
  },

  /* =====================================================================
     AS COMARCAS: o que se sente ao entrar
     ===================================================================== */
  'com:ael_orla_gaivotas': {
    n: 'Orla das Gaivotas',
    txt: {
      desc: 'O sal envelhece as árvores, e aqui elas envelhecem: é o único lugar de Aelvarin onde as folhas caem. Os elfos quase não vêm. Os barcos pequenos da praia saem de noite, sem lanterna, e nem todos levam peixe.',
      clima: ['Gaivotas gritando sobre um pinhal salgado.', 'Folhas secas no chão, coisa rara, e as pessoas pisam nelas devagar, para ouvir.'],
      sentidos: { cheiro: 'sal, resina e peixe de folha', som: 'gaivotas e corujas, umas de dia, outras de noite', luz: 'branca, de mar frio' }
    },
    pontos: [
      { id: 'folha', t: 'Pisar devagar nas folhas que caíram', txt: 'O estalo das folhas secas é o som mais raro de Aelvarin. Um orleiro velho para do lado de vocês, fecha os olhos e escuta junto, como quem escuta música de longe.' },
      { id: 'barco', t: 'Perguntar quanto custa um barco que sai de noite', desc: 'Na Orla todo mundo sabe que há barcos que atravessam para o norte com quem foge do Dízimo, e ninguém sabe nada.', teste: { per: 'persuasao', cd: 14 }, ok: { txt: 'Uma mulher remendando rede responde sem levantar os olhos: o preço é um ano, ou um nome de caçador. E que as corujas do Pouso descem quando a lua está cheia.', fx: [{ xp: 20 }] }, falha: { txt: 'A pergunta corre a praia mais depressa que vocês. Até a noite, ninguém mais vende nem um peixe ao grupo.' } }
    ]
  },
  'com:ael_raizal_ponte': {
    n: 'Raizal da Ponte',
    txt: {
      desc: 'Desfiladeiros sem fundo à vista cortam a terra como golpes de machado, e as aldeias ficam sempre na margem errada. Aqui a idade se conta em travessias, e os cabelos brancos chegam aos fios, um por ponte.',
      clima: ['Uma névoa verde sobe das fendas e volta, como respiração.', 'Fios de cabelo branco presos nos galhos, balançando.'],
      sentidos: { cheiro: 'pedra molhada e pinheiro escuro', som: 'o vento uivando nas fendas', luz: 'verde, rasante, sempre de lado' }
    },
    pontos: [
      { id: 'travessias', t: 'Perguntar a idade de um raizaleiro', txt: '— Sete travessias — responde o homem, e toca o cabelo, que é branco nas pontas e castanho na raiz. — A oitava é para o enterro da minha mãe. A nona eu guardo.' },
      { id: 'fenda', t: 'Jogar uma pedra na fenda e esperar o barulho', txt: 'A pedra cai, cai, e o barulho não vem. Um menino de recados que passava ri da cara de vocês e diz que lá embaixo não tem chão, tem só a névoa, e a névoa não devolve nada.' }
    ]
  },
  'com:ael_clareiras_machado': {
    n: 'Clareiras do Machado',
    txt: {
      desc: 'Aldeias abertas a machado, casas escuras viradas todas para a árvore da praça, e na árvore as cascas de quem pagou tudo, sussurrando ao anoitecer. Ninguém acende fogo grande. Ninguém anda depressa: aqui se vive devagar para gastar menos o pouco que sobra.',
      clima: ['A pena de ganso do Mordomo, vista de longe, faz a rua esvaziar.', 'Ao anoitecer, um sussurro de nomes vem de todas as praças ao mesmo tempo.'],
      sentidos: { cheiro: 'sopa de urtiga e madeira escura', som: 'machados longe e nomes sussurrados perto', luz: 'cinzenta, entre árvores cortadas' }
    },
    pontos: [
      { id: 'degraus', t: 'Procurar o terreno onde nada cresce', desc: 'Entre duas clareiras, dizem os lenhadores, há um quadrado de pedra lisa onde nem musgo pega.', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Vocês acham: um chão de pedra lisa, quadrado, limpo como se varrido, e numa ponta três degraus que sobem até lugar nenhum. As pedras das paredes sumiram faz tempo. Quem sobe os três degraus fica parado no alto, sem saber por quê, esperando uma porta.', fx: [{ xp: 30 }, { flag: 'amb_vida_degraus' }] }, falha: { txt: 'Vocês rodam a tarde inteira entre tocos e clareiras iguais. Um lenhador diz, sem parar de cortar, que o lugar só aparece para quem não procura.' }, uma: 1 },
      { id: 'machado', t: 'Ajudar um machadeiro a derrubar árvore morta', txt: 'Ele deixa vocês darem os golpes, mas conta cada um em voz alta, porque a licença do Mordomo é de vinte e não de vinte e um. Na hora de cair, a árvore range como gente velha, e o machadeiro faz o sinal de agradecer.' }
    ]
  },
  'com:ael_raizes_coracao': {
    n: 'Raízes do Coração',
    txt: {
      desc: 'Vista de cima, a terra mais bonita do mundo; vista de baixo, a mais escura. Em volta de Coração-de-Seiva a estrada vira raiz, a raiz vira túnel, e quem nasce aqui pode morrer sem ter visto o céu sem galho no meio.',
      clima: ['O tec, tec, tec de uma roda de fiar, vindo do leste, dia e noite.', 'Folhas douradas varridas por gente de coleira, que não levanta a cabeça.'],
      sentidos: { cheiro: 'seiva fermentada e terra úmida', som: 'a roda de fiar, longe, e a batida lenta da árvore', luz: 'dourada no alto, nenhuma embaixo' }
    },
    pontos: [
      { id: 'batida', t: 'Encostar a mão numa raiz grossa da estrada', txt: 'A raiz é morna, e bate. Uma batida a cada dez respirações, funda, que sobe pelo braço até os dentes. Um varredor que passa diz que é a árvore, e que desde que ele nasceu ela bate um pouco mais devagar.' },
      { id: 'roca', t: 'Contar as batidas da roda de fiar', desc: 'O som da roda de fiar não para nunca. Os servos dizem que quem conta as voltas perde a conta da própria idade.', teste: { sv: 'sab', cd: 12 }, ok: { txt: 'Vocês contam até perder o interesse e param a tempo. A cabeça fica leve, e por um momento a idade de cada um parece uma coisa que se pode largar no chão.', fx: [{ xp: 15 }] }, falha: { txt: 'Vocês contam até a noite. Quando param, ninguém do grupo sabe dizer, de cabeça, quantos anos tem, e leva um dia para lembrar.', fx: [{ cond: 'esquecido' }] }, uma: 1 }
    ]
  },
  'com:ael_cobre_verde': {
    n: 'Cobre Verde',
    txt: {
      desc: 'A fumaça das caldeiras do Alambique cheira a pão, a leite e a cabelo queimado, e cobre a costa leste como um cobertor doce. Toda estrada daqui é estrada de jarro, guardada, e todo mundo faz, carrega ou lava jarros. Ninguém abre um. Todo mundo sabe o que tem dentro.',
      clima: ['Carroças de jarros lacrados com cera verde, em fila, de dia e de noite.', 'Um gosto doce que gruda no fundo da boca e não sai.'],
      sentidos: { cheiro: 'pão quente, leite e cabelo queimado', som: 'o borbulhar distante das caldeiras', luz: 'esverdeada, de cobre velho' }
    },
    pontos: [
      { id: 'etiqueta', t: 'Ler as etiquetas de casca de uma carroça de jarros', txt: 'Nome da aldeia, estação, peso. Clareira do Dízimo, primavera, dez anos. Folhavelha, primavera, vinte. Uma etiqueta está escrita em letra de criança e diz só: mãe.' },
      { id: 'carroceiro', t: 'Oferecer ajuda a um carroceiro de jarros', desc: 'Um carroceiro humano tenta trocar a roda de uma carroça carregada, sozinho, porque se um jarro quebrar quem paga é ele.', teste: { per: 'atletismo', cd: 13 }, ok: { txt: 'Vocês seguram a carroça enquanto ele troca a roda. Ele agradece com metade do pão de bolota dele e com um aviso: no Alambique, não aceitem o copo que oferecem na entrada.', fx: [{ xp: 20 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'A carroça escorrega, um jarro trinca e escorre um fio dourado pelo chão. O carroceiro fica branco, e depois começa a lamber a terra.' } }
    ]
  },
  'com:ael_resinal_ambar': {
    n: 'Resinal do Âmbar',
    txt: {
      desc: 'Árvores de resina sangram em baldes pela costa morna, e os resineiros têm as mãos douradas e grudentas para sempre. Ao sul, a árvore morta da Prisão de Âmbar se vê de longe, cinzenta, sem uma folha. As famílias dos presos andam dias para sentar diante dela.',
      clima: ['Resina escorrendo devagar pelos troncos, como mel de pedra.', 'Mulheres sentadas em bancos de casca, olhando para o sul.'],
      sentidos: { cheiro: 'resina quente e mel', som: 'gotas grossas caindo em baldes', luz: 'cor de mel, mesmo ao meio-dia' }
    },
    pontos: [
      { id: 'maos', t: 'Apertar a mão de um resineiro', txt: 'A mão gruda. Ele ri e diz que é assim que se faz amizade no Resinal: depois de grudar, só soltando devagar. Depois conta que conhece de cor o rosto de cada preso que ajudou a cobrir de âmbar, e não consegue esquecer nenhum.' },
      { id: 'balde', t: 'Sangrar uma árvore de resina', desc: 'O corte tem de ser em espinha de peixe, fundo o bastante para a resina correr e raso o bastante para a árvore não acordar.', teste: { per: 'natureza', cd: 13 }, ok: { txt: 'A resina corre limpa. O resineiro dono da árvore paga em âmbar miúdo, que em Coração-de-Seiva vale como moeda.', fx: [{ ouro: 3 }] }, falha: { txt: 'O corte sai fundo demais. A árvore estremece inteira e solta um gemido baixo, e os resineiros em volta param de trabalhar até ela sossegar.' } }
    ]
  },
  'com:ael_doadores': {
    n: 'Terra dos Doadores',
    txt: {
      desc: 'Aqui a floresta eterna cede ao trigo cinzento, e as pessoas sorriem mais que em qualquer outro canto de Aelvarin. Pedem para pagar mais. Nas janelas há flores, nas paredes há retratos de gente moça que ninguém reconhece, e o sorriso de todo mundo é igual, como se tivesse sido ensinado.',
      clima: ['Sinos de madeira que não fazem barulho, balançando.', 'Bengalas encostadas nas portas de gente de vinte anos.'],
      sentidos: { cheiro: 'flor de janela e trigo seco', som: 'risos educados e passos lentos de bengala', luz: 'clara demais, de campo aberto' }
    },
    pontos: [
      { id: 'sorriso', t: 'Perguntar a um doador por que ele sorri', txt: '— Porque o que eu dou volta à raiz de todas as coisas — ele responde, como quem recita. Depois, mais baixo, sem o sorriso: — E porque se eu parar de sorrir minha mãe chora, e ela não tem mais ano para chorar.' },
      { id: 'retrato', t: 'Reconhecer alguém num retrato de parede', desc: 'Os retratos das casas dos Doadores mostram os que foram servir em Coração-de-Seiva. Os pais olham sem reconhecer.', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'Num retrato de moço de cabelo escuro vocês reconhecem o rosto de um criado que viram na capital, agora de cabelo branco. A mãe escuta, agradece, e passa o resto do dia na janela.', fx: [{ xp: 25 }] }, falha: { txt: 'Todos os rostos parecem o mesmo rosto, moço, bonito e de olhos ensinados.' }, uma: 1 }
    ]
  },
  'com:pla_trincheiras_velhas': {
    n: 'Trincheiras Velhas',
    txt: {
      desc: 'O norte da Planície é uma terra de valas cobertas de lona e mato, onde a guerra começou e de onde ninguém volta para a linha. Batata cresce em cima dos parapeitos, ossos estão encaixados nas paredes como tijolo, e cada colina mudou de bandeira tantas vezes que as bandeiras desistiram.',
      clima: ['Lona velha estalando ao vento sobre valas silenciosas.', 'Um aviso a carvão, repetido de vala em vala: daqui ninguém volta.'],
      sentidos: { cheiro: 'terra revirada e batata cozida', som: 'pás, cachorros e, às vezes, um corneta sem soldado', luz: 'baixa, rente ao chão' }
    },
    pontos: [
      { id: 'batata', t: 'Arrancar uma batata de parapeito', txt: 'A batata sai miúda e vermelha, com terra de quatro gerações grudada. O desertor dono da fileira deixa, desde que vocês levem também o osso que veio junto e o devolvam à parede, no mesmo buraco.' },
      { id: 'bandeira', t: 'Adivinhar de quem é a colina hoje', desc: 'Nas Trincheiras Velhas as colinas trocam de dono como camisa. Errar a bandeira é levar uma flecha de quem está lá.', teste: { per: 'percepcao', cd: 12 }, ok: { txt: 'O brasão do mastro foi repintado de manhã e ainda pinga: é da Seiva desde o almoço. Vocês dão a volta pelo lado certo.', fx: [{ xp: 15 }] }, falha: { txt: 'Vocês acenam para o lado errado. Uma flecha crava no chão entre as botas de alguém, de aviso.' } }
    ]
  },
  'com:pla_campos_tregua': {
    n: 'Campos da Trégua',
    txt: {
      desc: 'Muros brancos no meio do campo vermelho, vistos de longe como um osso. As aldeias destes campos vivem um dia por ano servindo a trégua e se escondem nos outros trezentos e cinquenta e nove. O pão daqui é rosado, e ninguém pergunta por quê.',
      clima: ['Um riacho que corre vermelho e devagar.', 'Pás encostadas nas portas, prontas para o dia dos enterros.'],
      sentidos: { cheiro: 'farinha, cal e água de ferro', som: 'a roda do moinho, pesada, e um sino branco ao longe', luz: 'clara, e o branco dos muros fere a vista' }
    },
    pontos: [
      { id: 'pao', t: 'Comer o pão rosado dos dois lados', txt: 'O pão de farinha do Moinho Vermelho tem gosto de pão, e um pouco de ferro no fim. Uma camponesa diz que quem come dele não escolhe lado, e que por isso os dois exércitos comem.' },
      { id: 'faca', t: 'Perguntar quem não entregou a faca na trégua', desc: 'O rumor anda por todos os campos: no último dia de trégua, alguém entrou no mosteiro armado.', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Ninguém sabe, e todo mundo tem um palpite. Os palpites apontam sempre para o lado que a pessoa odeia. Uma velha só diz que, se a trégua cair, os campos viram linha, e as aldeias viram trincheira.', fx: [{ xp: 15 }] }, falha: { txt: 'As portas fecham. Nos Campos da Trégua, pergunta demais é coisa de espião, e espião não tem trégua.' } }
    ]
  },
  'com:pla_campo_espadas': {
    n: 'Campo das Espadas',
    txt: {
      desc: 'Uma espada fincada para cada soldado que caiu, até onde a vista vai, e algumas ainda com a mão no punho. É o centro da guerra eterna e a borda de Aelvarin ao mesmo tempo: de um lado, aço; do outro, árvores com gente pendurada. Os colhedores andam entre as espadas de madrugada, antes dos corvos.',
      clima: ['O vento passa entre as espadas e assobia em mil notas.', 'Corvos esperando, sentados nos punhos.'],
      sentidos: { cheiro: 'ferrugem, couro podre e orvalho', som: 'o assobio das lâminas e o grasnar dos corvos', luz: 'refletida em aço, de todos os lados' }
    },
    pontos: [
      { id: 'assobio', t: 'Ficar quieto e ouvir as espadas assobiarem', txt: 'Cada lâmina dá uma nota, e o campo inteiro canta quando o vento vira. Um colhedor velho jura que dá para reconhecer a espada de um conhecido pela nota, e que a do irmão dele é a mais desafinada da Planície.' },
      { id: 'direito', t: 'Pegar uma espada boa do chão', desc: 'O direito de colher o Campo se ganha no Círculo do Acampamento. Quem colhe sem direito é ladrão para as duas bandeiras.', teste: { per: 'furtividade', cd: 15 }, ok: { txt: 'Vocês arrancam uma lâmina boa antes do sol e somem entre as fileiras. Ninguém viu, ou quem viu vendeu o silêncio barato.', fx: [{ ouro: 5 }, { trevas: 1 }] }, falha: { txt: 'Um apito, dois, três. A companhia que tem o direito desta temporada aparece de lanças baixas, e vocês largam a espada e o orgulho no chão.', fx: [{ rep: 'povo', v: -1 }] }, uma: 1 }
    ]
  },
  'com:pla_margem_vermelha': {
    n: 'Margem Vermelha',
    txt: {
      desc: 'O Rio Vermelho corre da cor do sangue até um palmo de fundura, e depois é água como qualquer outra, fria e escura. A ponte de pedra está partida há tanto tempo que ninguém lembra dela inteira. Os barqueiros atravessam feridos, desertores, mortos e recados, e são o povo de quem todos precisam e que ninguém respeita.',
      clima: ['Lenços brancos secando nas pedras da margem.', 'Barcas de fundo chato indo e vindo sem pressa.'],
      sentidos: { cheiro: 'água de ferro e lama', som: 'remos, e lavadeiras batendo roupa nos degraus', luz: 'vermelha no rio, cinzenta no céu' }
    },
    pontos: [
      { id: 'degraus', t: 'Descer os degraus de pedra até a água', txt: 'As escadarias da margem descem largas até o rio. Antes se queimavam os mortos aqui, ao amanhecer, e a cinza ia para a água com flores. Hoje as lavadeiras batem roupa nos mesmos degraus, e as pedras de baixo ainda estão pretas de fuligem velha.' },
      { id: 'barqueiro', t: 'Pechinchar uma travessia com um barqueiro', desc: 'A mestra das barcas marca o preço de cada travessia, e todo barqueiro jura que o preço dele é o dela.', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'O barqueiro cede metade do preço e de bônus conta que, do outro lado, a terra é a mesma, vermelha e cheia de ossos, mas que lá as pessoas falam baixo.', fx: [{ xp: 15 }] }, falha: { txt: 'O barqueiro cospe no rio e diz o preço de novo, mais alto, e mais caro.' } }
    ]
  },
  'com:pla_despojos': {
    n: 'Os Despojos',
    txt: {
      desc: 'Tudo aqui já foi de alguém. As casas são de lona e de tábua de carroça, as cadeiras são selas, as panelas são elmos, e as viúvas usam três alianças em cada mão. É a terra mais pobre da Planície e a mais bem calçada.',
      clima: ['Botas em pilhas, amarradas pelos cadarços.', 'Corvos grandes brigando com gente pequena por uma mochila.'],
      sentidos: { cheiro: 'couro velho e ensopado de ração', som: 'regateio, balanças e corvos', luz: 'empoeirada, de várzea seca' }
    },
    pontos: [
      { id: 'aliancas', t: 'Perguntar a uma viúva de quem são as alianças', txt: 'Ela tira uma por uma e diz o nome de cada marido. A terceira aliança ela não tira. — Essa não é de marido. É de um rapaz que eu despi no campo e que levantou no dia seguinte e me pediu de volta. Eu devolvo amanhã. Faz onze anos que eu devolvo amanhã.' },
      { id: 'bota', t: 'Achar um par de botas que sirva', desc: 'No Despojo se diz que toda bota tem dono certo, e que o morto escolhe quem vai calçar.', teste: { per: 'investigacao', cd: 12 }, ok: { txt: 'Um par de botas de oficial, quase novas, serve como se tivesse sido feito para o pé. A vendedora cobra pouco e pede só que vocês não andem para o leste com elas.', fx: [{ ouro: -1 }, { xp: 10 }] }, falha: { txt: 'Todas apertam, ou sobram, ou têm um furo no lugar exato do dedo. A vendedora diz que os mortos daqui são exigentes.' } }
    ]
  },
  'com:pla_lona_grande': {
    n: 'Lona Grande',
    txt: {
      desc: 'Uma cidade de lona e lama que cresce e encolhe com as temporadas, onde mercenários de todos os lados curam as feridas, bebem o soldo e esquecem de que lado lutaram. O Conselho julga com sete canecas, o Círculo resolve o resto, e o mastro da Tenda do Corte serve de forca.',
      clima: ['Uma canção de temporada cantada por três companhias, cada uma xingando a outra no refrão.', 'O som de serra, ritmado, vindo das tendas dos cirurgiões.'],
      sentidos: { cheiro: 'vinho barato, vinagre e cavalo cozido', som: 'apostas, serras e risadas', luz: 'de lampião sujo, à noite inteira' }
    },
    pontos: [
      { id: 'fita', t: 'Ver um mercenário trocar a fita da companhia', txt: 'Ele desamarra a fita vermelha do braço sem tirar os olhos da bolsa do novo pagador e amarra uma azul. Os antigos companheiros, do outro lado da rua, levantam as canecas para ele. Aqui ninguém pergunta de que exército alguém fugiu.' },
      { id: 'morno', t: 'Caminhar para o sudeste, onde os mapas ficam em branco', desc: 'Para lá da Lona Grande o chão fica morno como uma ferida, e os lonistas mudam de assunto quando alguém aponta.', teste: { per: 'sobrevivencia', cd: 14 }, ok: { txt: 'Vocês andam até onde a terra vermelha começa a soltar vapor e a lama borbulha devagar. Ali vocês param. O chão pulsa sob as botas, e vocês voltam com a certeza de que alguma coisa embaixo estava acordada.', fx: [{ xp: 25 }, { descobre: 'm2_pantano_sangue' }] }, falha: { txt: 'O vapor deixa a cabeça pesada, e vocês voltam sem saber direito quanto andaram.', fx: [{ dano: '1d4', t: 'ven' }] }, uma: 1 }
    ]
  },

  /* =====================================================================
     CORAÇÃO-DE-SEIVA: a capital dentro da árvore
     ===================================================================== */
  'lug:coracao_seiva': {
    n: 'Coração-de-Seiva',
    txt: {
      desc: 'Coração-de-Seiva não fica numa árvore: é uma árvore, do tamanho de uma montanha, e a estrada leva meio dia para contornar o tronco. A cidade sobe por dentro e por fora em galerias de madeira viva, pontes de raiz e janelas que se abrem e se fecham como poros. Pelos canais da casca escorre um líquido dourado que brilha mesmo à sombra, e os elfos que passam molham os dedos e lambem, distraídos.',
      clima: ['Uma folha dourada do tamanho de um escudo cai devagar, girando.', 'Criados de coleira de casca carregando cestos, de cabeça baixa.', 'Um elfo ri lá no alto, e todos os humanos da ponte se encolhem.', 'A árvore inteira bate uma vez, funda, e as janelas vibram.'],
      sentidos: { cheiro: 'flor, mel e pão quente, e por baixo um cheiro de quarto de doente', som: 'a batida lenta do tronco e o escorrer dos canais', luz: 'dourada, que vem de dentro da madeira' },
      gente: 'Elfos belos de um jeito que cansa os olhos, sem uma ruga; Mordomos de túnica verde com listas debaixo do braço; e criados humanos de coleira, com um bico de prata na nuca, que respondem a tudo com a cabeça.'
    },
    historia: {
      fundacao: 'Há mil anos, no Murchar, as sementes apodreciam e as feridas não fechavam. A Imperatriz desceu ao coração da árvore e saiu de lá segurando a Vida do mundo inteiro. A cidade cresceu em volta dela, e o Dízimo começou no dia seguinte.',
      ferida: 'Há quinhentos anos, na Noite das Tochas, os ascetas do Dançarino subiram o tronco com fogo para fazer a Roda girar. O lado leste ainda tem uma cicatriz preta do tamanho de um bairro, e desde então o fogo é o pior crime do reino.',
      agora: 'A Estação do Ferro: os banquetes não acabam, as listas do Dízimo ficam mais compridas a cada estação, a guerra da Planície come os rapazes das aldeias e os canais dourados nunca secam. Os Mordomos, no meio do tronco, contam tudo.',
      segredo: 'Os criados mais velhos juram que a árvore bate mais devagar do que batia quando eram moços, e que os relevos dos templos se mexem para longe de alguma coisa. Os Mordomos mandam cortar a língua de quem conta as batidas em voz alta.',
      quem: [
        { n: 'Lunwe Sempreflor', papel: 'guardiã élfica das jarras de vaga-lume', quer: 'encher a cidade de luz fria na Noite das Lamparinas, como na infância dela, há trezentos anos', teme: 'o dia em que uma jarra quebrar perto de um fogo de cozinha' },
        { n: 'Ezra Lenho', papel: 'mordomo das raízes, que subiu do fundo das galerias', quer: 'que nenhum servo das raízes saiba o quanto ele já esqueceu de onde veio', teme: 'descer de novo, de coleira' },
        { n: 'Quim Cortiça', papel: 'varredor de pontes, de vinte e dois anos e cabelo branco', quer: 'ver uma única vez o céu sem galho no meio', teme: 'que o bico de prata da nuca aperte de novo na próxima colheita' }
      ]
    },
    pontos: [
      { id: 'dedo', t: 'Molhar o dedo no canal dourado, como os elfos', txt: 'A seiva é morna e grossa, e na ponta da língua tem gosto de pão, de leite e de um dia de sol num campo. Por um instante, alguém do grupo lembra de uma mãe chamando da porta um nome que não é o dele. Um criado de cabelo branco viu, e abaixa a cabeça mais um pouco.', fx: [{ cura: '1d8' }, { trevas: 1 }] },
      { id: 'relevo', t: 'Ler as figuras talhadas na casca do tronco', desc: 'A casca da árvore é coberta de milhares de figuras em alto-relevo: deuses de muitos braços, dançarinas, mastodontes, serpentes. Os criados dizem que elas se mexem ao longo dos anos.', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Vocês acham o Batimento do Mar de Seiva inteiro, numa espiral em volta do tronco. E notam o que os criados notam: a serpente de baixo tem a cabeça um palmo mais alta do que a marca antiga na casca, como se estivesse subindo.', fx: [{ xp: 30 }] }, falha: { txt: 'São figuras demais. Depois de uma hora vocês só sabem que todas olham para cima, e que ficaram com torcicolo.' }, uma: 1 },
      { id: 'idade', t: 'Perguntar a idade de um criado', txt: '— Vinte e dois — diz o varredor, sem parar de varrer. — Vinte e dois de nascido. De conta, não sei. — Depois olha para o grupo e pergunta, com uma cortesia que dói, quantos anos vocês têm, como quem pergunta o preço de uma coisa bonita.' },
      { id: 'mastodonte', t: 'Fazer uma reverência ao selo do mastodonte nas jarras', desc: 'Toda jarra de seiva da capital leva o selo do mastodonte branco de sete trombas, o de Saelvan. Os humanos se curvam a ele na rua.', teste: { per: 'atuacao', cd: 11 }, ok: { txt: 'A reverência sai perfeita, com a mão no peito e a nuca à mostra, do jeito daqui. Um Mordomo que passava anota alguma coisa e sorri: gente de fora que sabe o lugar.', fx: [{ rep: 'vida', v: 1 }] }, falha: { txt: 'A reverência sai torta e para o lado errado. Dois elfos riem, bonito, e a cidade inteira parece ter ouvido.' }, uma: 1 }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },

  'lug:coracao_seiva/ceu': {
    n: 'A Copa dos Sete Céus',
    chamada: 'Olhar a copa',
    variante: 'mitico',
    txt: {
      desc: 'Daqui o céu não é céu: são os sete andares da copa, um acima do outro, e a luz desce de andar em andar até chegar verde e cansada. No mais alto, dizem os cantos, bebe Saelvan. As nuvens que passam entre os galhos têm forma de mastodonte, e uma delas, branca, tem sete trombas, e não se desfaz com o vento.',
      clima: ['Um fruto-estrela cai do sexto andar e apaga antes do chão.', 'As folhas lá de cima se fecham por um instante, como uma pálpebra.', 'Um pássaro canta, com voz de gente, um nome que ninguém conhece.'],
      sentidos: { cheiro: 'flor passada e chuva que não chega', som: 'vento nos andares de cima, como um mar longe', luz: 'verde, coada sete vezes' },
      gente: 'Ninguém olha para cima por muito tempo em Coração-de-Seiva. Os criados dizem que dá vontade de subir, e quem sobe sem ser chamado não desce.'
    },
    pontos: [
      { id: 'andares', t: 'Contar os sete andares da copa', desc: 'Os sábios da Seiva dizem que cada andar da copa é um céu, e que só os elfos de olhos bons chegam a ver o sétimo.', teste: { per: 'percepcao', cd: 16 }, ok: { txt: 'Seis andares, e depois, onde deveria estar o sétimo, um brilho dourado tão forte que parece líquido, descendo devagar, como mel de um favo partido. A Gota Dourada. Ela pinga uma vez por estação, e vocês viram.', fx: [{ xp: 40 }] }, falha: { txt: 'Lá pelo quinto andar a vista embaralha. Vocês descem os olhos com a nuca dura e a certeza de terem contado um andar a mais.' }, uma: 1 },
      { id: 'mastodonte', t: 'Seguir com os olhos a nuvem de sete trombas', txt: 'Ela anda contra o vento. Passa sobre o Bosque dos Brotos, para por um tempo sobre as Copas Altas, como quem fareja, e segue para o oeste, na direção da Planície. Os elfos dizem que é o mastodonte de Saelvan procurando chuva. Não chove.' },
      { id: 'dourado', t: 'Esperar o crepúsculo no lado do centro do mundo', desc: 'Os criados contam que, em certos crepúsculos, o céu do lado do centro do mundo fica dourado demais.', teste: { sv: 'sab', cd: 13 }, ok: { txt: 'O dourado vem, forte, e com ele um canto de três vozes que diz a mesma palavra três vezes. Vocês não entendem a palavra e não querem entender. Lá embaixo, os templos se enchem de gente correndo.', fx: [{ xp: 25 }] }, falha: { txt: 'O canto de três vozes chega por dentro dos ouvidos, bonito, e por um momento alguém do grupo quer muito ser visto por ele. A vontade passa. A vergonha, não.', fx: [{ trevas: 1 }] }, uma: 1 }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },

  'lug:coracao_seiva/alto': {
    n: 'As Pontes de Galho',
    chamada: 'Subir às pontes de galho',
    variante: 'telhado',
    txt: {
      desc: 'Pontes de galho vivo cruzam de galeria em galeria a cem braças do chão, sem corrimão, porque os elfos não caem. Os humanos que varrem as pontes andam amarrados pela cintura, e as cordas rangem. Daqui se vê Aelvarin inteira, dourada, e a fumaça doce do Alambique ao leste como uma mancha de dedo.',
      clima: ['Uma folha do tamanho de um escudo passa planando entre as pontes.', 'O vento empurra, e a ponte responde balançando.', 'Lá embaixo, um cesto caiu, e ninguém foi buscar.'],
      sentidos: { cheiro: 'seiva fresca e ar limpo', som: 'vento, cordas rangendo e risos élficos', luz: 'aberta, dourada' },
      gente: 'Varredores de cabelo branco amarrados pela cintura e elfos passeando de mãos dadas na beira das pontes, olhando o abismo como quem olha um jardim.'
    },
    pontos: [
      { id: 'travessia', t: 'Atravessar a ponte mais comprida sem corda', desc: 'A ponte mais longa liga as Copas Altas ao Bosque dos Brotos e balança como uma rede. Os elfos passam correndo.', teste: { per: 'acrobacia', cd: 14 }, ok: { txt: 'Vocês atravessam com os braços abertos, sem olhar para baixo. Do outro lado, um elfo jovem aplaude devagar, divertido, e diz que nunca viu humano fazer isso sem corda.', fx: [{ xp: 25 }, { rep: 'vida', v: 1 }] }, falha: { txt: 'O pé escorrega na casca e só a mão de um varredor, rápida, segura a manga de quem caía. Ele pede desculpas por ter tocado.', fx: [{ dano: '1d4', t: 'cont' }] }, uma: 1 },
      { id: 'longe', t: 'Procurar ao longe o salão onde a música não para', desc: 'Ao norte, dizem os varredores, há um salão de banquete onde a música começou há sessenta anos e nunca parou.', teste: { per: 'percepcao', cd: 12 }, ok: { txt: 'No meio das copas do norte, uma clareira coberta de galhos trançados, com lanternas de vaga-lume acesas de dia. O vento traz uma música, fina e incansável.', fx: [{ descobre: 'm2_salao_banquetes' }] }, falha: { txt: 'Copas e copas e copas, todas douradas, todas iguais.' } },
      { id: 'corda', t: 'Segurar a corda de um varredor enquanto ele trabalha', txt: 'Ele varre a ponte até a ponta, onde não há nada, e volta. Ao devolver a corda, conta baixinho que na colheita passada a corda de um primo arrebentou, e que a lista dele foi riscada no mesmo dia, sem desperdício.' }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },

  'lug:coracao_seiva/interior': {
    n: 'A Folha Eterna',
    chamada: 'Entrar na Folha Eterna',
    variante: 'taverna',
    txt: {
      desc: 'A estalagem da capital fica dentro de uma folha gigante dobrada sobre si mesma, com nervuras grossas como vigas e uma luz verde que atravessa as paredes. Os criados servem água de chuva aos humanos e seiva aos elfos, nos mesmos copos de cristal. A lareira é uma grade de pedra fechada, com uma brasa do tamanho de um punho, e ninguém chega perto dela.',
      clima: ['Um elfo pergunta a um viajante, educado, de que região é a safra dele.', 'Alguém diz "fogo" falando de cozinha, e a sala inteira olha para a porta.', 'Um criado limpa o mesmo copo pela décima vez, para ouvir uma conversa.'],
      sentidos: { cheiro: 'mel escuro, pão de trigo e cristal lavado', som: 'harpas de corda de seda e conversa em voz baixa', luz: 'verde, atravessando a folha' },
      gente: 'Viajantes ricos de fora, Mordomos jantando sozinhos e elfos curiosos que se sentam com humanos como quem se senta perto de um bicho manso.'
    },
    pontos: [
      { id: 'safra', t: 'Responder ao elfo que pergunta pela safra de vocês', desc: 'Um elfo de manto pratafolha se senta à mesa sem pedir licença e pergunta, com toda a educação, de que região é a safra de vocês, como quem fala de vinho.', teste: { per: 'enganacao', cd: 13 }, ok: { txt: 'Vocês respondem com uma região tão distante e uma colheita tão ruim que ele perde o interesse. Antes de ir, deixa pago o jantar, por pena, e um aviso de amigo: estrangeiros valem mais na lista.', fx: [{ ouro: 2 }, { xp: 15 }] }, falha: { txt: 'Vocês respondem a verdade, ou quase. Ele sorri, anota alguma coisa numa folha seca e vai embora. Na manhã seguinte um Mordomo pergunta pelo nome de vocês na porta.', fx: [{ rep: 'vida', v: -1 }] }, uma: 1 },
      { id: 'amora', t: 'Pedir baixinho o vinho de amora de baixo do balcão', txt: 'O criado olha para os lados e serve numa caneca de barro, não de cristal. O vinho é áspero, humano, e tem gosto de casa. Na mesa vizinha, um Mordomo finge não ver, porque também bebe.', fx: [{ ouro: -0.3 }] },
      { id: 'brasa', t: 'Sentar perto da brasa fechada', txt: 'O dono da estalagem toca no ombro de vocês, gentil, antes que cheguem a um braço da grade. — Aqui não — diz. — A brasa é para dizer que esta casa ainda é casa. Ninguém precisa dela para esquentar nada.' },
      { id: 'rumores', t: 'Ouvir os rumores das mesas', acao: 'rumores', desc: 'O que se fala aqui' },
      { id: 'quarto', t: 'Pedir um quarto na folha', acao: 'estalagem', desc: 'Descanso longo seguro' }
    ],
    substitui: ['pontos'],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },

  'lug:coracao_seiva/subsolo': {
    n: 'As Galerias de Raiz',
    chamada: 'Descer às galerias de raiz',
    variante: 'raizes',
    txt: {
      desc: 'Abaixo do tronco, a cidade dos criados: galerias de madeira viva onde a seiva corre em calhas pelas paredes e o ar cheira a pão quente até embrulhar o estômago. Fungos azuis dão a única luz. Mais fundo, as raízes ficam grossas como torres e mornas como pele, e todas descem para o mesmo lado, como se fossem atrás de alguma coisa.',
      clima: ['Uma calha dourada transborda, e três criados aparam o fio com as mãos.', 'A batida da árvore, aqui embaixo, faz tremer as tigelas.', 'Uma lanterna verde parada no fundo de um túnel, sem ninguém segurando.'],
      sentidos: { cheiro: 'pão quente, leite azedo e terra', som: 'a seiva escorrendo e a batida, funda, sempre', luz: 'azul de fungo, fraca' },
      gente: 'Criados de costas de velho e olhos moços, que passam curvados com baldes e não olham para os lados. Aqui embaixo ninguém diz o nome inteiro.'
    },
    pontos: [
      { id: 'calha', t: 'Seguir uma calha de seiva até onde ela vai', desc: 'As calhas descem por túneis estreitos, e os criados dizem que todas terminam numa porta sem fechadura, com um buraco do tamanho de um dedo.', teste: { per: 'furtividade', cd: 14 }, ok: { txt: 'Vocês seguem o fio dourado até ver, de longe, a porta: madeira viva, sem fechadura, com um único buraco do tamanho de um dedo, e dois guardiões dormindo de pé dos lados, enrolados nas próprias vinhas. Vocês voltam antes de acordar alguém.', fx: [{ xp: 30 }] }, falha: { txt: 'Uma vinha da parede se mexe quando vocês passam, e um assobio longo corre pelo túnel. Vocês voltam correndo, com a batida da árvore mais rápida do que antes.', fx: [{ dano: '1d6', t: 'perf' }] } },
      { id: 'ar', t: 'Encostar o ouvido na raiz mais grossa', desc: 'No fundo das galerias há uma raiz larga como uma casa, que não sobe para o tronco: desce.', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'A batida vem de dentro dela, e vem de baixo. Entre duas batidas, vocês ouvem outra coisa: água correndo longe, e vozes que sibilam em três tempos. Na casca há uma fenda, larga o bastante para uma pessoa de lado, e um ar morno sai dela.', fx: [{ xp: 30 }, { flag: 'amb_vida_raiz_funda' }] }, falha: { txt: 'A raiz é quente e bate, e só. Vocês ficam com a sensação de que ela também estava escutando vocês.' } },
      { id: 'balde', t: 'Carregar um balde para uma criada exausta', txt: 'Ela entrega o balde sem dizer nada, e anda ao lado de vocês até a curva, onde pega de volta, porque depois da curva tem Mordomo. Antes, sussurra que os moços de fora nunca devem aceitar dormir nas galerias, porque as raízes crescem à noite.' }
    ],
    encontros: [
      { p: 2, g: [['aranha_gigante', 2]] },
      { p: 1, g: [['guardiao_seiva', 1]], nv: [4, 10], se: { semFlag: 'imp_vida_morto' } },
      { p: 1, g: [['srd_enxame_insetos', 2]] },
      { p: 1, g: [['srd_fungo_violeta', 2], ['arvore_desperta', 1]] }
    ],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 1
  },

  'lug:coracao_seiva/subsolo/abismo': {
    n: 'A Raiz que Bate',
    chamada: 'Descer pela fenda da raiz que desce',
    variante: 'escadaria',
    txt: {
      desc: 'Por dentro da raiz maior há uma escadaria que ninguém talhou: anéis de madeira que descem em espiral, mornos, úmidos, pulsando. A cada batida o ar inteiro empurra para cima, e entre as batidas puxa para baixo, como uma garganta. Muito embaixo, através das frestas da casca, brilham pontinhos de luz de cores de joia, e se ouve água de lago e um sibilar que conversa.',
      clima: ['Uma batida, e a escadaria inteira sobe um palmo.', 'Uma gota de seiva cai para cima.', 'Uma voz, lá embaixo, conta até três e recomeça.'],
      sentidos: { cheiro: 'seiva quente, ovo e pedra molhada', som: 'a batida, enorme, por dentro dos ossos', luz: 'pontos de joia lá no fundo, e nenhuma aqui' },
      gente: 'Ninguém. Só, nas paredes, marcas de mãos de quem desceu agarrado, e nenhuma marca de quem subiu.'
    },
    acesso: {
      se: { flag: 'amb_vida_raiz_funda' },
      teste: { per: 'atletismo', cd: 16 },
      fechado: 'A raiz maior das galerias é só uma raiz, larga e morna, até que alguém encoste o ouvido nela e ache a fenda. E a fenda, achada, é estreita e escorrega: é preciso força para passar de lado sem cair.',
      revela: 'amb_vida_raiz_funda'
    },
    pontos: [
      { id: 'escutar', t: 'Contar as batidas sem perder a conta', desc: 'A cada batida, a escadaria inteira sobe e desce. Os poucos que voltaram daqui dizem que a raiz bate mais devagar a cada ano.', teste: { sv: 'con', cd: 15 }, ok: { txt: 'Cem batidas. Vocês aguentam o empurra e puxa até o corpo aprender o ritmo, e então entendem: a raiz não bate sozinha. Ela responde a outra batida, mais funda, mais lenta, que vem de muito mais embaixo.', fx: [{ xp: 50 }] }, falha: { txt: 'Na quadragésima batida alguém do grupo se ajoelha, com o coração batendo no compasso errado. Vocês sobem alguns anéis até ele voltar ao normal.', fx: [{ dano: '2d6', t: 'psi', em: 'aleatorio' }] }, uma: 1 },
      { id: 'joias', t: 'Espiar pelas frestas as luzes de joia lá embaixo', txt: 'Pelas frestas da casca, longe, muito longe, um palácio entalhado dentro de uma raiz oca, e pontinhos de luz que andam em fila, cada um na altura da testa de alguém. Uma das luzes para, sobe, e olha para cima. Vocês saem da fresta.' },
      { id: 'oferenda', t: 'Deixar uma oferenda no último anel que dá para alcançar', txt: 'Há outras oferendas ali: um doce de mel endurecido, uma fita de casca, uma pena de ganso partida ao meio. Quem desceu até aqui deixou o que tinha e voltou. Vocês deixam o que têm, e a raiz, na batida seguinte, parece um pouco menos fria.', fx: [{ ouro: -0.5 }, { xp: 15 }] },
      { id: 'ultimo', t: 'Descer até onde a raiz continua descendo', desc: 'A escadaria acaba num anel sem degrau seguinte. A raiz continua para baixo, lisa, no escuro.', teste: { sv: 'sab', cd: 16 }, ok: { txt: 'Vocês ficam na borda do último anel, de pé, até o medo cansar. Embaixo, a raiz entra num vão onde a madeira acaba e começa outra coisa, que brilha como escama ao lado da luz da tocha. Vocês voltam. Ninguém do grupo fala da escama por um dia inteiro.', fx: [{ xp: 60 }] }, falha: { txt: 'As pernas não querem. Alguém do grupo sobe de costas, sem tirar os olhos do fundo, e não dorme direito por dias.', fx: [{ cond: 'amedrontado' }] }, uma: 1 }
    ],
    encontros: [
      { p: 2, g: [['srd_dretch', 4]] },
      { p: 1, g: [['guardiao_seiva', 2]], nv: [5, 10], se: { semFlag: 'imp_vida_morto' } },
      { p: 1, g: [['srd_monte_rastejante', 1]], nv: [6, 10] }
    ],
    musica: 'abismo',
    luz: 'trevas',
    perigo: 3
  },

  /* ---------- os bairros de Coração-de-Seiva ---------- */
  'lug:coracao_seiva/b:mercado': {
    n: 'O Mercado das Seivas',
    chamada: 'Andar até o Mercado das Seivas',
    txt: {
      desc: 'Plataformas de raiz em volta do tronco, uma acima da outra, onde se vende o que Aelvarin tem de belo: frutas que não apodrecem, mel escuro, seda de aranha, remédios em frascos de cristal e jarras de seiva com o selo do mastodonte. Os preços são ditos em folha dourada, em folha branca e em bolota, e, para os humanos, em dias.',
      clima: ['Um vendedor élfico embrulha uma fruta em seda, como se fosse joia.', 'Um criado compra meio dia de seiva num dedal e bebe ali mesmo.', 'Uma balança de cristal pesando cabelo branco.'],
      sentidos: { cheiro: 'fruta madura demais, mel e cristal', som: 'regateio cortês e o tilintar de frascos', luz: 'dourada, rebatida nos vidros' },
      gente: 'Elfos que vendem sem pressa nenhuma, Mordomos que compram com a lista na mão e humanos que só olham.'
    },
    pontos: [
      { id: 'loja', t: 'Comprar e vender nas bancas da Seiva', loja: 'seiva', desc: 'Remédios, seda e frutas que não apodrecem' },
      { id: 'jarra', t: 'Descobrir qual jarra foi aberta e completada com mel', desc: 'Um vendedor humano jura que todas as jarras dele estão lacradas desde o Alambique. Uma delas brilha menos que as outras.', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Vocês apontam a jarra certa. O vendedor empalidece, depois ri, e paga o silêncio de vocês com um frasco de remédio de cristal. Quem abriu a jarra foi ele, para dar um gole à mãe.', fx: [{ item: 'pocao' }, { xp: 15 }] }, falha: { txt: 'Vocês apontam a jarra errada, em voz alta. Um Mordomo se aproxima para conferir, e o vendedor passa a tarde de joelhos explicando.' }, uma: 1 },
      { id: 'anos', t: 'Oferecer um ano de estrangeiro a um Mordomo', desc: 'Corre no mercado que anos de estrangeiro valem mais que os da terra, e que os Mordomos compram em segredo.', teste: { per: 'enganacao', cd: 15 }, ok: { txt: 'O Mordomo morde a isca, mede o pulso de vocês com um espinho e paga adiantado por um ano que nunca vai colher, porque vocês somem antes da colheita. Só que agora o nome de vocês está numa lista.', fx: [{ ouro: 8 }, { trevas: 1 }] }, falha: { txt: 'O Mordomo mede o pulso com o espinho, satisfeito, e colhe na hora, ali mesmo, só um mês, como amostra. A mão que deu o pulso fica com rugas até o cotovelo.', fx: [{ cond: 'envelhecido' }] }, uma: 1 },
      { id: 'fruta', t: 'Comprar uma fruta que não apodrece', txt: 'Ela é perfeita, lisa, fria, e não tem cheiro nenhum. Mordida, tem gosto de nada por um momento, e depois de tudo ao mesmo tempo. Um clareiro diz que a avó dele guardou uma no baú por cinquenta anos, e que a fruta continuou igual e a avó, não.', fx: [{ ouro: -0.5 }, { item: 'racao' }] }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },
  'lug:coracao_seiva/b:mercado/interior': {
    n: 'O Pavilhão das Jarras Lacradas',
    chamada: 'Entrar no pavilhão das jarras',
    variante: 'mercado',
    txt: {
      desc: 'Um pavilhão de raízes trançadas onde as jarras de seiva da corte esperam a vez, em fileiras até o teto, cada uma com o selo do mastodonte e uma etiqueta de casca. Guardiões dormem de pé nos cantos. O ar é tão doce que a cabeça pesa, e os criados que trabalham aqui usam um pano molhado na boca.',
      clima: ['Uma jarra estala sozinha, como gente que estala os dedos.', 'Um criado conta as fileiras, perde a conta, recomeça.'],
      sentidos: { cheiro: 'doce que gruda no fundo da garganta', som: 'o silêncio de um armazém e, às vezes, uma jarra estalando', luz: 'penumbra dourada' },
      gente: 'Um Mordomo de luvas brancas e três criados de pano na boca, que não conversam.'
    },
    pontos: [
      { id: 'etiquetas', t: 'Ler as etiquetas das jarras mais antigas', desc: 'Nas fileiras de cima estão as jarras mais velhas, de estações que ninguém mais lembra.', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Uma jarra da última fileira tem etiqueta da Noite das Tochas: nome de aldeia raspado, estação riscada, e embaixo, a carvão, uma roda de oito raios desenhada às pressas. Ninguém abriu essa jarra em quinhentos anos.', fx: [{ xp: 25 }] }, falha: { txt: 'O doce do ar sobe à cabeça e vocês leem a mesma etiqueta três vezes sem entender. Um criado tira vocês de lá pelo braço, com cuidado.', fx: [{ cond: 'envenenado' }] }, uma: 1 },
      { id: 'pano', t: 'Pedir um pano molhado a um criado', txt: 'Ele dá o próprio pano e prende a respiração enquanto vocês usam. Depois explica, pela fresta da boca, que quem respira o pavilhão por um ano fica com saudade da seiva para sempre, e que ele está no terceiro.' }
    ],
    musica: 'interior',
    luz: 'penumbra',
    perigo: 0
  },

  'lug:coracao_seiva/b:templos': {
    n: 'O Bosque dos Brotos',
    chamada: 'Andar até o Bosque dos Brotos',
    txt: {
      desc: 'Torres de madeira viva em forma de broto, estreitando em camadas como botões prestes a abrir, cobertas de milhares de figuras que se mexem muito devagar ao longo dos anos. Diante de cada torre, um salão de raízes, de colunas torcidas como corda. Os sacerdotes da Seiva andam com um olho aberto pintado sobre cada pálpebra, para que o deus os veja mesmo quando piscam.',
      clima: ['Uma figura de dançarina, numa torre, está com o pé um dedo mais alto do que ontem.', 'Cheiro de flor esmagada nos degraus.', 'Um sacerdote pisca devagar, e os olhos pintados ficam abertos.'],
      sentidos: { cheiro: 'flor esmagada e resina doce', som: 'cantos lentos que só os elfos podem cantar', luz: 'verde nas torres, dourada nos degraus' },
      gente: 'Sacerdotes élficos de olhos pintados, Mordomos com oferendas de jarra e, nas escadas, humanos que sabem os Cantos da Raiz de ouvido e não podem cantá-los.'
    },
    pontos: [
      { id: 'dancarino', t: 'Procurar o Dançarino nos relevos antigos', desc: 'Nas torres mais velhas, os relevos mostram Kaelor dançando dentro de um anel de chamas, sobre um anão.', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Em todos os relevos antigos o Dançarino dança com o braço esquerdo em volta de um vazio do tamanho de uma mulher, e a madeira ali foi raspada até ficar lisa. Em todos. O raspado é velho, e alguém voltou a raspar de novo, há pouco, porque o vazio estava crescendo de volta.', fx: [{ xp: 30 }, { flag: 'amb_vida_metade' }] }, falha: { txt: 'O Dançarino aparece pouco, quase sempre escondido atrás de outras figuras, como quem não foi convidado. Um sacerdote pergunta, sem sorrir, o que vocês tanto procuram.' }, uma: 1 },
      { id: 'hiranel', t: 'Bater na porta do deus que não tem templo', desc: 'Entre as torres há um único santuário de Hiranel, o de Quatro Rostos, fechado com tábuas pregadas por fora. Os sacerdotes passam sem olhar.', teste: { per: 'religiao', cd: 15 }, ok: { txt: 'Vocês batem quatro vezes, uma para cada rosto, como manda a lenda. De dentro, uma voz velha e cansada responde que está ocupado criando, e que mentiu uma vez só, e que já pagou. Depois, silêncio. As tábuas estão mais quentes do que a madeira em volta.', fx: [{ xp: 35 }] }, falha: { txt: 'Ninguém responde, e um sacerdote de olhos pintados anota o rosto de cada um de vocês.', fx: [{ rep: 'vida', v: -1 }] }, uma: 1 },
      { id: 'cantos', t: 'Ouvir os humanos da escada cantando sem voz', txt: 'Eles mexem a boca no ritmo dos Cantos da Raiz, sem som nenhum, porque a lei do galho tira a língua da isenção de quem canta em voz alta. São dezenas, sentados nos degraus, de olhos fechados, cantando calados. É o coro mais bonito do mundo, e ninguém ouve.' },
      { id: 'templo', t: 'Procurar os sacerdotes da Seiva', acao: 'templo', desc: 'Cura, purificação e os mortos' }
    ],
    musica: 'templo',
    luz: 'dia',
    perigo: 0
  },
  'lug:coracao_seiva/b:templos/alto': {
    n: 'O Botão do Broto de Saelvan',
    chamada: 'Subir ao botão da torre maior',
    variante: 'campanario',
    txt: {
      desc: 'A torre de Saelvan sobe estreitando até um botão fechado, do tamanho de uma casa, onde se entra por uma fresta entre duas pétalas de madeira. Lá dentro há um sino de seiva endurecida, que não toca: brilha. Pela fresta se vê a capital inteira e, do lado do centro do mundo, um horizonte que às vezes fica dourado demais.',
      clima: ['O botão range, como se fosse abrir.', 'O sino de seiva brilha mais forte quando alguém mente perto dele.'],
      sentidos: { cheiro: 'seiva velha e madeira morna', som: 'o vento passando entre as pétalas', luz: 'âmbar, vinda do sino' },
      gente: 'Um sacerdote velho, de olhos pintados, que sobe todo crepúsculo para olhar o horizonte e desce sem dizer o que viu.'
    },
    pontos: [
      { id: 'sino', t: 'Dizer uma verdade perto do sino de seiva', desc: 'O sacerdote do botão diz que o sino escurece com a verdade e brilha com a mentira.', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'Vocês dizem uma verdade pequena, sem importância, e o sino escurece um pouco. Depois uma verdade grande, e o sino escurece inteiro. O sacerdote fica pálido e pede que ninguém repita aquilo perto do sino de novo.', fx: [{ xp: 25 }] }, falha: { txt: 'A verdade sai torta, meio mentira, e o sino acende como um sol. O sacerdote ri pela primeira vez em anos.' }, uma: 1 },
      { id: 'horizonte', t: 'Esperar o crepúsculo com o sacerdote', txt: 'O horizonte fica dourado demais, para o lado do centro do mundo, e o sacerdote fecha os olhos de verdade, deixando abertos só os pintados. — Ele vê — sussurra, e espera uma resposta que vocês não sabem dar. Quando o dourado passa, ele desce a escada mais velho do que subiu.' }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:coracao_seiva/b:templos/interior': {
    n: 'O Salão de Raízes',
    chamada: 'Entrar no salão de raízes',
    variante: 'nave',
    txt: {
      desc: 'Colunas de raiz descem do teto até o chão, torcidas como cordas, e o chão é de raiz polida, onde os joelhos de quinhentos anos de fiéis cavaram duas covinhas diante de cada coluna. No fundo, Saelvan em madeira viva, de quatro braços, sentado no mastodonte de sete trombas, com a taça na primeira mão e a quarta mão aberta para receber.',
      clima: ['Uma jarra de seiva é derramada aos pés do deus, e o chão bebe.', 'As covinhas dos joelhos estão mornas, como se alguém tivesse acabado de sair.'],
      sentidos: { cheiro: 'seiva derramada e flor', som: 'cantos élficos, lentos, que fazem as raízes vibrarem', luz: 'verde, entre as colunas' },
      gente: 'Elfos ajoelhados nas covinhas, de olhos fechados e sorriso calmo, e um Mordomo que conta as jarras oferecidas.'
    },
    pontos: [
      { id: 'mao', t: 'Pôr alguma coisa na quarta mão de Saelvan', desc: 'A quarta mão do deus está aberta para receber. Os fiéis põem ali jarras pequenas, fitas e anéis.', teste: { per: 'religiao', cd: 12 }, ok: { txt: 'Vocês deixam uma moeda e uma prece curta, do jeito certo, com a nuca à mostra. A madeira da mão fecha um pouco, muito pouco, e quem rezou sai com a sensação de ter sido aceito em alguma coisa.', fx: [{ ouro: -1 }, { cond: 'abencoado' }] }, falha: { txt: 'A moeda escorrega da mão de madeira e cai no chão. Um elfo a devolve, com pena: o deus não aceita metal de quem não bebe.' }, uma: 1 },
      { id: 'covinhas', t: 'Ajoelhar numa covinha de quinhentos anos', txt: 'O joelho encaixa como numa forma. Dali, olhando para cima, o deus parece maior, e a quarta mão aberta parece não estar oferecendo nada: parece estar esperando o que ainda falta pagar.' },
      { id: 'templo', t: 'Procurar os sacerdotes da Seiva', acao: 'templo', desc: 'Cura, purificação e os mortos' }
    ],
    musica: 'templo',
    luz: 'penumbra',
    perigo: 0
  },

  'lug:coracao_seiva/b:nobre': {
    n: 'As Copas Altas',
    chamada: 'Subir às Copas Altas',
    txt: {
      desc: 'Galerias abertas nos galhos mais altos, onde os Senhores de Galho moram em casas que cresceram em volta deles ao longo dos séculos. Não há portas: há cortinas de folha que se abrem quando reconhecem quem chega. Ninguém aqui tem uma ruga, ninguém tem pressa e ninguém tem idade, e a gota dourada pintada na testa diz quem bebeu na última colheita.',
      clima: ['Uma música sem começo vem de alguma casa, todos os dias, à mesma hora.', 'Uma elfa rega um vaso de flores com seiva.', 'Uma cortina de folha se fecha na cara de um Mordomo.'],
      sentidos: { cheiro: 'flores que não murcham e um perfume de carne fina', som: 'harpas, risos lentos e água correndo em canais de cristal', luz: 'dourada, inteira, sem sombra' },
      gente: 'Senhores de Galho e as suas casas, com nomes compostos e lentos, e criados humanos que andam descalços para não fazer barulho.'
    },
    pontos: [
      { id: 'cortina', t: 'Pedir passagem a uma cortina de folha', desc: 'As cortinas das casas nobres reconhecem quem é da casa. As outras pessoas precisam ser anunciadas, ou convencer a folha.', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'A folha hesita, e um senhor de galho que passava acha graça e manda abrir. Lá dentro vocês são tratados como uma novidade, servidos de água de chuva em cristal e ouvidos com atenção distraída. Ao sair, a casa lembra o nome de vocês.', fx: [{ rep: 'vida', v: 1 }, { xp: 20 }] }, falha: { txt: 'A cortina se fecha com um estalo seco. Um criado descalço aparece de trás de vocês e, sem tocar, mostra o caminho de volta.' }, uma: 1 },
      { id: 'cantar', t: 'Cantar uma canção humana para um senhor de galho entediado', desc: 'Um elfo de manto dourado, deitado numa rede de seda, boceja e pede que alguém lhe diga uma coisa que ele ainda não saiba.', teste: { per: 'atuacao', cd: 14 }, ok: { txt: 'Vocês cantam o Ninar de Cabelo Branco, inteiro, com o buraco no refrão. O elfo para de bocejar no buraco, senta na rede e pede de novo. Na segunda vez, tampa os ouvidos no buraco, como quem tem medo de ouvir o que falta. Paga com um anel.', fx: [{ ouro: 6 }, { xp: 20 }] }, falha: { txt: 'O elfo dorme no segundo verso, e os criados pedem, por gestos, que vocês saiam sem acordá-lo.' }, uma: 1 },
      { id: 'gota', t: 'Contar quem tem a gota dourada pintada na testa', txt: 'Todos. Até os criados de cabelo branco que servem as casas têm a gota pintada, mas a deles é de tinta amarela comum, para combinar com a casa, e escorre quando eles suam.' }
    ],
    musica: 'palacio',
    luz: 'dia',
    perigo: 0
  },
  'lug:coracao_seiva/b:nobre/interior': {
    n: 'A Casa Auriflor',
    chamada: 'Entrar na Casa Auriflor',
    variante: 'salao',
    txt: {
      desc: 'Uma casa que cresceu em volta de uma família élfica durante oitocentos anos: as paredes são o tronco de um galho oco, as mesas brotam do chão, os bancos têm a forma de quem se senta neles há séculos. Num nicho, um retrato vivo, pintado em seiva, de uma senhora que sorri e pisca. Os criados da casa têm todos o mesmo sobrenome, de geração em geração.',
      clima: ['O retrato vivo pisca para quem entra.', 'Um criado de vinte anos serve vinho a um elfo que o viu nascer, e ao avô dele, e ao bisavô.'],
      sentidos: { cheiro: 'madeira encerada e flor', som: 'água de canal de cristal e passos descalços', luz: 'dourada, quente' },
      gente: 'Os Auriflor, que nunca envelhecem, e os Vimeiro, que os servem há cinco gerações.'
    },
    pontos: [
      { id: 'retrato', t: 'Olhar de perto o retrato que pisca', desc: 'O retrato vivo da senhora Auriflor foi pintado em seiva há quatrocentos anos e continua piscando.', teste: { per: 'arcanismo', cd: 14 }, ok: { txt: 'A seiva do retrato não é tinta: é tempo. Alguém deu anos para que a pintura não envelhecesse, e a pintura continua bebendo, devagar, da parede onde está pendurada. A parede, atrás da moldura, está seca e cinzenta como madeira morta.', fx: [{ xp: 25 }] }, falha: { txt: 'O retrato pisca para vocês, e vocês piscam de volta sem querer, e a senhora pintada parece achar muita graça.' }, uma: 1 },
      { id: 'vimeiro', t: 'Conversar com o criado Vimeiro mais velho', txt: 'Tem vinte e nove anos e o rosto de um avô. Conta que a família dele serve a casa desde a avó da avó, e que cada Vimeiro aprende a servir o primeiro prato aos seis anos e o último antes dos trinta. Diz isso com orgulho. Depois pergunta se é verdade que lá fora as pessoas morrem velhas.' },
      { id: 'bancos', t: 'Sentar num banco que tem a forma de outra pessoa', txt: 'O banco cresceu durante séculos em volta de um senhor Auriflor, e tem a forma exata dele, larga, macia, um pouco torta para a esquerda. Sentar ali é como vestir a roupa de alguém. Um criado pede, aflito, que vocês levantem antes que o banco se acostume.' }
    ],
    substitui: ['pontos'],
    musica: 'palacio',
    luz: 'penumbra',
    perigo: 0
  },

  'lug:coracao_seiva/b:cortico': {
    n: 'As Raízes de Baixo',
    chamada: 'Descer às Raízes de Baixo',
    txt: {
      desc: 'O bairro dos criados é um emaranhado de túneis e nichos entre as raízes, abaixo do chão da floresta, onde a luz é de fungo e a água pinga das paredes com gosto de mel azedo. Cada nicho é uma casa, cada casa tem uma bolinha de mel no batente para Bhadu, e cada pessoa tem uma coleira de casca com um bico de prata na nuca. Aqui ninguém passa fome sozinho.',
      clima: ['Uma mãe raspa a cabeça da filha de cabelo castanho e diz a todos que é por causa de piolho.', 'Alguém talha passarinhos de madeira e pendura um para cada parente que pagou tudo.', 'Uma panela serve três famílias, e ninguém conta as colheradas.'],
      sentidos: { cheiro: 'cogumelo de tronco, sopa de urtiga e gente demais', som: 'conversa baixa, tosses e uma cantiga de ninar', luz: 'azul de fungo' },
      gente: 'Criados de vinte anos com costas de setenta, que riem baixo e repartem tudo, e que param de falar quando passa uma túnica verde.'
    },
    pontos: [
      { id: 'pao', t: 'Dividir pão de bolota com uma família de nicho', txt: 'A avó, de vinte e três anos, aceita o pão, parte em quatro e devolve um pedaço, porque aqui ninguém come sozinho. Depois conta, de graça, qual Mordomo aceita ovos em troca de um nome a menos na lista, e qual entrega quem oferece.', fx: [{ ouro: -0.1 }, { rep: 'povo', v: 1 }] },
      { id: 'bico', t: 'Examinar a ferida da nuca de um criado', desc: 'O bico de prata das coleiras entra na nuca dos criados, e a ferida em volta nunca fecha direito.', teste: { per: 'medicina', cd: 13 }, ok: { txt: 'Vocês limpam a ferida com o que têm e enfaixam do jeito certo. O criado passa a mão na nuca, sem dor pela primeira vez em meses, e chora sem barulho. No dia seguinte, três vizinhos fazem fila diante de vocês.', fx: [{ xp: 25 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O bico é preso por dentro, numa raiz fina como cabelo. Mexer nele dói como arrancar um dente, e vocês param antes de fazer pior.' }, uma: 1 },
      { id: 'ninar', t: 'Ouvir o Ninar de Cabelo Branco', txt: '"Dorme, que a colheita é longe, / dorme, que o galho é seu, / dorme, que..." e um cantarolar no lugar do nome, e depois "...vem buscar quem a árvore esqueceu." A mãe canta baixo, para os vizinhos não ouvirem o buraco, porque dizem que o buraco dá azar.' }
    ],
    musica: 'cidade',
    luz: 'penumbra',
    perigo: 1,
    encontros: [
      { p: 2, g: [['n_cacador_dizimo', 2]] },
      { p: 1, g: [['srd_acolito', 2], ['sacerdote_seiva', 1]], se: { semFlag: 'imp_vida_morto' } }
    ]
  },
  'lug:coracao_seiva/b:cortico/interior': {
    n: 'A Tasca do Restolho',
    chamada: 'Entrar na Tasca do Restolho',
    variante: 'taverna',
    txt: {
      desc: 'Uma tasca num nicho de raiz tão baixo que os altos bebem sentados no chão. O dono serve aguardente de bolota em casca de noz e vinho de amora em canecas de barro escondidas, e a única luz é uma tigela de fungo azul no meio da roda. Na parede, um passarinho de madeira para cada freguês que pagou tudo. São muitos, e balançam quando alguém ri.',
      clima: ['Dois homens jogam dados de osso apostando dias.', 'Um menino de recados entra correndo, cochicha e some.', 'Alguém diz "fogo" e todo mundo olha a porta.'],
      sentidos: { cheiro: 'aguardente de bolota e terra molhada', som: 'risos que não sobem acima de um sussurro', luz: 'azul, da tigela de fungo' },
      gente: 'Varredores, carregadores, criadas de casas nobres no dia de folga e um velho de vinte e seis anos que conta histórias do Rei Sem Taça para quem paga a rodada.'
    },
    pontos: [
      { id: 'rei', t: 'Pagar a rodada para ouvir a história do Rei Sem Taça', txt: 'O velho bebe, limpa a boca e conta, baixo: Darvan era o melhor dos reis, e deu três passos de terra a um anão que pediu; o anão cresceu e, com o terceiro passo, pisou na cabeça dele e o mandou para baixo da terra. Darvan pediu só para voltar uma vez por ano, para ver o povo. — E volta — diz o velho. — Por isso a gente põe um prato a mais. Por isso os Mordomos anotam quem tinha comida demais.', fx: [{ ouro: -0.3 }] },
      { id: 'dados', t: 'Entrar no jogo de dados que se aposta em dias', desc: 'Os dados de osso decidem quem paga um dia da próxima colheita do outro. É crime, e todos jogam.', teste: { per: 'prestidigitacao', cd: 13 }, ok: { txt: 'Vocês ganham três dias de um carregador e devolvem na hora. A mesa inteira fica em silêncio, e depois o carregador dá a vocês o único bem que tem: a senha da Bodega da Seiva Roubada, que é pedir um copinho de casca.', fx: [{ xp: 20 }, { flag: 'amb_vida_copinho' }] }, falha: { txt: 'Vocês perdem. Ninguém cobra de estrangeiro, mas o homem do outro lado da mesa olha para o cabelo de vocês com uma fome educada.' }, uma: 1 },
      { id: 'passarinhos', t: 'Contar os passarinhos de madeira da parede', txt: 'Quarenta e um. O dono sabe o nome de cada um e diz, se vocês perguntarem, sem errar nenhum. Quando chega no último, para, e diz que o último é dele mesmo, que já talhou o seu para não dar trabalho a ninguém.' }
    ],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },

  'lug:coracao_seiva/b:execucao': {
    n: 'O Terreiro do Espinho',
    chamada: 'Andar até o Terreiro do Espinho',
    txt: {
      desc: 'Uma clareira de raiz batida ao pé do tronco, varrida todo dia por criados que não olham para o chão. No meio, um anel de pedra, a única pedra da capital, onde se acende a Fogueira de Ensinar quando há o que ensinar. Em volta, os galhos baixos onde os rebeldes são pendurados pelos pulsos, e o banco onde os Mordomos riscam com espinho a nuca de quem atrasou a fila.',
      clima: ['O anel de pedra está frio, e ainda assim ninguém pisa dentro dele.', 'Cordas de casca penduradas nos galhos baixos, vazias hoje.', 'Uma fila de nucas à mostra, esperando o espinho.'],
      sentidos: { cheiro: 'seiva derramada e, no anel de pedra, cinza muito velha', som: 'o raspar do espinho e ninguém gritando', luz: 'clara, sem piedade' },
      gente: 'Mordomos de luvas, um sacerdote que lê as sentenças com voz de canto e, em volta, humanos obrigados a assistir em fila.'
    },
    pontos: [
      { id: 'sentenca', t: 'Assistir à leitura das sentenças do dia', txt: 'O sacerdote canta as sentenças como quem canta um hino: atraso na fila, nuca riscada; fumaça acima das copas, anos dobrados para a aldeia de Cepa; cinza guardada num pote, a Fogueira de Ensinar no dia de lua cheia. A fila escuta de nuca à mostra. Ninguém chora alto. Chorar alto também está na lista.' },
      { id: 'anel', t: 'Entrar no anel de pedra da Fogueira de Ensinar', desc: 'Dentro do anel há uma cinza tão velha que virou pedra. Os criados dizem que quem pisa ali sente o que o fogo faz.', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'Vocês ficam de pé no anel, e o calor que não existe sobe pelas solas. Por um instante vocês veem, de dentro, a aldeia inteira em fila olhando, e entendem o que a Fogueira ensina: não é o fogo, é a fila. Saem de lá sabendo o caminho de volta a qualquer fila de Aelvarin.', fx: [{ xp: 30 }] }, falha: { txt: 'O calor que não existe sobe e queima de verdade. Alguém do grupo sai do anel com a sola da bota fumegando, e a praça inteira prende a respiração ao ver a fumaça.', fx: [{ dano: '1d6', t: 'fogo' }, { rep: 'vida', v: -1 }] }, uma: 1 },
      { id: 'pulsos', t: 'Afrouxar a corda de um pendurado pelos pulsos', desc: 'Um criado está pendurado pelos pulsos desde o amanhecer, por ter respondido a um Mordomo. Vai ficar até a noite.', teste: { per: 'prestidigitacao', cd: 15 }, ok: { txt: 'Vocês afrouxam o nó um dedo, só o bastante para o sangue voltar às mãos, sem que ninguém veja. O pendurado não agradece, não olha, não muda a cara. Mas à noite, quando o soltam, ele ainda tem as mãos.', fx: [{ xp: 25 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Um Mordomo vê. Não grita: anota. No fim da tarde, a corda do pendurado é trocada por uma mais curta.', fx: [{ rep: 'vida', v: -1 }, { trevas: 1 }] }, uma: 1 }
    ],
    musica: 'luto',
    luz: 'dia',
    perigo: 0
  },

  'lug:coracao_seiva/b:portao': {
    n: 'A Porta das Raízes',
    chamada: 'Andar até a Porta das Raízes',
    txt: {
      desc: 'A entrada da capital é um arco de duas raízes que se cruzaram há mil anos e nunca mais se soltaram. Por baixo dele passam as carroças de jarros, as filas de criados novos e as liteiras de quem bebe. Dois Mordomos registram cada nome num livro de casca, e no batente da direita há uma pilha de bolinhas de mel endurecido, para Bhadu, da altura de um homem.',
      clima: ['Uma liteira élfica passa sem parar, e a fila inteira se ajoelha.', 'Um carroceiro deixa uma bolinha de mel no batente antes de entrar.', 'Um nome é riscado do livro de casca, e alguém na fila suspira.'],
      sentidos: { cheiro: 'mel velho e couro de arreio', som: 'rodas, pregões de Mordomo e o arranhar da pena', luz: 'sombra verde, sob o arco' },
      gente: 'Carroceiros de Cobre Verde, criados escolhidos nas aldeias, guardas élficos imóveis e dois Mordomos que nunca levantam os olhos do livro.'
    },
    pontos: [
      { id: 'bhadu', t: 'Deixar um doce no batente para Bhadu', txt: 'Vocês deixam uma bolinha de mel na pilha. Um carroceiro sorri, satisfeito, e diz que agora o Abridor de Caminhos conhece vocês. Mais tarde, na primeira porta difícil do dia, a porta abre sem ninguém empurrar. Pode não ter sido o deus. Pode.', fx: [{ ouro: -0.1 }, { cond: 'abencoado' }] },
      { id: 'livro', t: 'Ler de relance o livro de casca dos Mordomos', desc: 'O livro de casca registra todo humano que entra e sai da capital, com o nome, a aldeia e a cor do espinho.', teste: { per: 'furtividade', cd: 14 }, ok: { txt: 'Vocês leem duas páginas por cima do ombro de um Mordomo. Na margem, ao lado de cada nome que não saiu, um ponto pequeno, verde. São muitos pontos verdes. Ninguém com ponto verde voltou para a aldeia.', fx: [{ xp: 25 }] }, falha: { txt: 'O Mordomo fecha o livro sem pressa, olha para vocês e escreve o nome de vocês no fim da página, com a pena de ganso, devagar.', fx: [{ rep: 'vida', v: -1 }] }, uma: 1 },
      { id: 'editos', t: 'Ler os editos pregados no arco', txt: 'Editos por cima de editos, em folha dourada. Fogo grande: a aldeia inteira paga em anos dobrados. Fuga do Dízimo: os pulsos, no Bosque. Isenção: papel de selo dourado, dez anos de estrangeiro tiram um nome da lista. E um edito novo, de tinta ainda fresca: quem souber de quem acende vela de madrugada ganha uma estação de isenção.' }
    ],
    musica: 'cidade',
    luz: 'dia',
    perigo: 0
  },

  'lug:coracao_seiva/b:pocos': {
    n: 'Os Poços em Degrau',
    chamada: 'Andar até os poços em degrau',
    txt: {
      desc: 'A leste do tronco, a floresta se abre em fendas quadradas que descem dez andares até a água, com escadarias de raiz em zigue-zague nas quatro paredes, galerias de arcos e nichos com estátuas antigas. São os lugares mais bonitos e mais frios de Aelvarin. À noite, cada degrau tem uma jarra de vaga-lumes, e os poços parecem cheios de estrelas até o fundo.',
      clima: ['Uma jarra de vaga-lumes apaga e alguém desce para trocar.', 'O ar frio sobe do fundo, mesmo no verão.', 'Um eco de passos que não combina com os de ninguém.'],
      sentidos: { cheiro: 'pedra molhada, musgo e água parada', som: 'eco, gotas e o zumbido de mil vaga-lumes presos', luz: 'fria, de vaga-lume' },
      gente: 'Namorados élficos, aguadeiros humanos de baldes nos ombros e a guardiã das jarras, que conhece cada vaga-lume pela cor.'
    },
    substitui: ['pontos'],
    pontos: [
      { id: 'jarras', t: 'Ajudar a guardiã a trocar as jarras de vaga-lume', desc: 'Na Noite das Lamparinas Frias e em toda noite comum, alguém precisa trocar as jarras dos poços antes que os vaga-lumes morram de sede de luz.', teste: { per: 'adestrar', cd: 12 }, ok: { txt: 'Vocês aprendem o assobio que faz os vaga-lumes subirem para a boca da jarra sem fugir. A guardiã ri, um riso de trezentos anos, e diz que vocês têm mão de quem cuida de coisa frágil. Dá a vocês uma jarra cheia, que alumia como uma tocha e não é fogo.', fx: [{ xp: 20 }, { flag: 'amb_vida_vagalume' }] }, falha: { txt: 'A tampa escapa e uma nuvem de vaga-lumes sobe pelo poço como uma chuva ao contrário. É lindo. A guardiã não acha.' }, uma: 1 },
      { id: 'contar', t: 'Contar os degraus até o primeiro patamar', txt: 'Cento e oito degraus até o primeiro patamar, e o eco conta junto com vocês, só que um número adiantado. No patamar, um nicho com uma estátua de mulher montada num crocodilo, com um jarro nas mãos. O rosto dela foi raspado a faca.' },
      { id: 'agua', t: 'Pedir água a um aguadeiro', txt: 'A água do fundo dos poços é a mais fria de Aelvarin e a única que não tem gosto de seiva. O aguadeiro diz que é por isso que os elfos não bebem dela. Diz também que, antes, a cinza dos mortos vinha parar aqui, no tempo em que havia cinza.' }
    ],
    musica: 'explorar',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:coracao_seiva/b:pocos/subsolo': {
    n: 'O Fundo do Décimo Andar',
    chamada: 'Descer os dez andares até a água',
    variante: 'cisterna',
    txt: {
      desc: 'No décimo andar a escadaria termina numa água negra, parada, tão fria que dói nos dentes só de olhar. As jarras de vaga-lume não chegam aqui. Nas galerias do fundo, os nichos guardam as estátuas mais velhas, de deuses que ninguém mais reza, e uma delas, de mulher sobre um crocodilo, tem o jarro virado para a água, como quem ainda derrama.',
      clima: ['Uma ondinha corre pela água parada, de parede a parede, sem vento.', 'O eco de uma gota demora demais para voltar.', 'Lá em cima, o quadrado de céu é do tamanho de uma moeda.'],
      sentidos: { cheiro: 'pedra fria e lodo', som: 'gotas, e às vezes uma coisa grande se ajeitando no fundo', luz: 'só a que vocês trouxerem' },
      gente: 'Ninguém desce até aqui, a não ser os aguadeiros que perderam a aposta e os namorados que querem ser esquecidos por uma noite.'
    },
    pontos: [
      { id: 'jalavi', t: 'Limpar o lodo da estátua da mulher do jarro', desc: 'A estátua é de Jalavi, a Que Desceu, a do rio dos mortos. O culto dela foi proibido junto com o fogo.', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Debaixo do lodo, nos pés de pedra, há uma inscrição de oferenda: uma linha para cada morto cuja cinza desceu por aqui, até o ano da Noite das Tochas. Depois, nada. Vocês limpam também o jarro, e a água em volta dos pés da estátua fica, por um momento, menos negra.', fx: [{ xp: 35 }, { cond: 'abencoado' }] }, falha: { txt: 'O lodo é mais velho que a estátua e não sai. Uma coisa no fundo da água se mexe quando vocês esfregam.' }, uma: 1 },
      { id: 'revirar', t: 'Mergulhar atrás do brilho no fundo da água', desc: 'Lá no fundo, alguma coisa brilha fraco: metal, ou olho.', teste: { per: 'atletismo', cd: 15 }, ok: { txt: 'O frio quase para o coração, mas a mão acha: uma tigela de cobre cheia de moedas de oferenda, de antes da proibição, e um anel de casamento de pedra verde.', fx: [{ ouro: 12 }] }, falha: { txt: 'O frio fecha o peito e alguma coisa lisa roça na perna de quem mergulhou. Ele sobe sem a tigela e sem fôlego.', fx: [{ dano: '1d8', t: 'frio' }] }, uma: 1 },
      { id: 'serpente', t: 'Enfrentar o que se ajeita no fundo', desc: 'Os aguadeiros falam de serpentes que sobem de lugares mais fundos para beber a água fria dos poços.', luta: { inim: [['srd_serpente_venenosa', 3]], ok: { txt: 'As serpentes afundam e a água volta a ficar lisa. Numa delas, uma escama tem um desenho que não é de serpente: um anel de três voltas, como um selo.', fx: [{ xp: 30 }] } } }
    ],
    encontros: [
      { p: 2, g: [['srd_serpente_venenosa', 2]] },
      { p: 1, g: [['srd_enxame_morcegos', 2]] }
    ],
    musica: 'subsolo',
    luz: 'trevas',
    perigo: 2
  }
});
