'use strict';
/* comarcas (parte 5): Cinzal, Limiar e Marés Cinzentas. Formato descrito em comarcas.js. */
Object.assign(COMARCAS, {
  /* ======================================================================
     CINZAL
     ====================================================================== */
  cin_muros_brasa: {
    reg: 'cinzal', n: 'Muros da Brasa',
    centro: [0.621, 0.831],
    resumo: 'Os Muros da Brasa são o anel de terra queimada em volta de Qal-Vitra, onde a cidade que arde há trezentos anos esquenta a pele de quem chega a uma légua dela e o céu é laranja de dia e de noite. Ali ficam a Carvoaria da Brasa Eterna, cujos moradores vivem de roubar o fogo dos muros em potes de barro para vender no mundo inteiro, e a Vigília dos Quatro, onde soldados de quatro impérios inimigos vigiam o fogo lado a lado. Os carvoeiros sabem que cada brasa leva um pedaço de alguém que queimou e vendem assim mesmo, porque o resto do mundo paga bem por um fogo que não apaga. Ninguém aqui dorme no escuro, e ninguém consegue dormir direito.',
    senhor: { n: 'Dâmaso Quatro-Turnos', titulo: 'comandante da vigília', desc: 'Comandante da Vigília dos Quatro, aceito pelos quatro impérios porque nenhum deles confia nos outros, e senhor de fato da Carvoaria e dos arrabaldes em volta dos muros. Cobra um pingo por pote de brasa que sai, e depois de vinte anos de turno já não sabe para que lado do muro a ordem manda atirar.' },
    povo: 'carvoeiros (os que roubam o fogo dos muros)',
    fala: 'Falam alto, por cima do rugido do fogo, e tratam a cidade como uma velha doente da família. Chamam Qal-Vitra de "a velha" e a brasa no pote de "o vizinho": "A velha está gritando hoje, ninguém chega perto" e "Não sopra o vizinho, que ele acorda."',
    costumes: [
      'Os carvoeiros pedem licença em voz alta antes de tirar uma brasa do muro de Qal-Vitra, e agradecem depois, baixinho, porque sabem de quem é aquele fogo.',
      'Toda casa da Carvoaria tem um pote de brasa no meio da sala que nunca apaga, e a família janta em volta dele sem falar do que viu nos muros durante o dia.',
      'Os moradores aprenderam a adivinhar o humor da Vigília pela bandeira que sobe primeiro no mastro de manhã, e quando sobe a do Ferro ninguém leva pote para a estrada.'
    ],
    prato: { n: 'Caldo de pote', desc: 'Cevada, carne seca e cebola cozidas devagar dentro do próprio pote de brasa que vai ser vendido, num caco de barro posto por cima do fogo. É a comida dos carvoeiros de viagem, e tem gosto de fumaça até o fim.' },
    bebida: { n: 'Mistura dos Quatro', desc: 'Aguardente feita na Vigília com o que cada soldado recebe de casa, um pouco de cerveja de Durnhal, de licor de seiva, de vinho de Sahrim e de bebida de alga das ilhas, tudo no mesmo barril. Os soldados vendem o que sobra aos carvoeiros, e ninguém consegue dizer de que império é o gosto.' },
    santo: { n: 'O Carvoeiro Que Devolveu', desc: 'Um carvoeiro que, conta-se, entendeu numa noite de quem era o fogo que vendia e passou o resto da vida devolvendo ao muro, pote por pote, todas as brasas que tinha tirado. Morreu pobre, e os carvoeiros pedem a ele que o fogo que vendem não lembre de quem foi.', rito: 'Na Noite em que a Cidade Grita, cada casa da Carvoaria leva o pote da sala até o muro e devolve uma brasa ao fogo, e depois tira outra, pedindo licença de novo.' },
    lei: 'Nos Muros da Brasa, pote que sai sem o selo da Vigília é quebrado na estrada, e o carvoeiro paga um pingo por caco. Quem chega a menos de um tiro de pedra do muro sem licença leva tiro, e pode vir de qualquer um dos quatro lados.',
    conflito: 'Os quatro impérios mandaram ordens diferentes à Vigília no mesmo mês, um para dobrar a guarda nos muros e outro para recolher todos os potes da Carvoaria, e o comandante resolveu cumprir as duas. Os carvoeiros estão sem fogo para vender e com o dobro de soldados em casa, e já se fala em tirar brasa de noite, sem licença de ninguém.',
    marcos: [
      { n: 'Coroa de Fumo', tipo: 'serra', x: 0.619, y: 0.774, desc: 'Uma serra baixa ao norte da cidade, sempre coberta pela fumaça de Qal-Vitra, de onde os carvoeiros vigiam para que lado o vento vai virar. Lá em cima a fuligem cai como neve preta.' },
      { n: 'Vale dos Potes', tipo: 'vale', x: 0.619, y: 0.796, desc: 'O vale da Carvoaria, onde milhares de potes de barro esperam em fileiras para ser enchidos e os oleiros trabalham dia e noite. Os potes rachados viram cerca.' },
      { n: 'Dunas de Fuligem', tipo: 'deserto', x: 0.579, y: 0.829, desc: 'Dunas de cinza preta a oeste dos muros, que mancham quem passa e engolem as pegadas em minutos. Os catadores atravessam de lenço no rosto.' },
      { n: 'Ravina das Bandeiras', tipo: 'desfiladeiro', x: 0.661, y: 0.821, desc: 'Uma ravina funda ao lado da Vigília, onde os soldados jogam as bandeiras rasgadas dos quatro impérios e onde ninguém sabe mais de que cor era cada uma. O vento lá embaixo é quente como hálito.' },
      { n: 'Arrabalde Vidrado', tipo: 'ruina_antiga', x: 0.59, y: 0.85, desc: 'Casas do lado de fora dos muros que derreteram na noite do fogo e ficaram de pé em vidro escuro, com as portas ainda abertas. Os carvoeiros não entram, mas deixam pão nos batentes.' }
    ],
    toponimos: {
      prefixos: ['Brasa', 'Pote', 'Muro', 'Fuligem', 'Bandeira', 'Turno', 'Vizinho'],
      sufixos: [' da Vigília', ' do Muro', ' de Barro', ' dos Quatro', ' de Fogo', ' Laranja'],
      nomes: ['Pote Trincado', 'Quatro Bandeiras', 'Casal dos Carvoeiros', 'Sítio do Comandante', 'Noite Laranja', 'Muro Morno', 'Fila de Potes', 'Neve Preta', 'Vizinho Aceso', 'Porta de Vidro', 'Pão no Batente', 'Selo da Vigília', 'Tiro de Pedra', 'Chaleira Pendurada', 'Quinto Turno', 'Brasa Devolvida', 'Lenço Preto', 'Cerca de Potes', 'Fogo Que Não Dorme', 'Vento Virado', 'Três Línguas', 'Hálito Quente', 'Licença ao Muro', 'Oleiro da Brasa']
    },
    estrada: [
      'O céu é laranja de dia e de noite, e a fumaça cobre o sol como um pano sujo.',
      'Carvoeiros passam em fila com potes de barro nas costas, cada um brilhando por dentro.',
      'Um calor seco vem do leste, de onde a cidade arde atrás dos muros.',
      'Soldados de quatro uniformes diferentes dividem uma fogueira sem trocar uma palavra.',
      'A fuligem cai devagar e pinta de preto os ombros de todo mundo.',
      'Um pote quebrado na beira da estrada ainda solta uma brasa que não apaga.',
      'Do alto de um mastro, quatro bandeiras disputam o mesmo vento.',
      'Uma casa de vidro escuro, de porta aberta, tem um pão velho no batente.',
      'De dentro da cidade vem um rugido baixo, como de um animal enorme dormindo mal.',
      'Oleiros moldam potes à beira da estrada, com as mãos pretas até o cotovelo.',
      'Um carvoeiro para diante do muro, tira o chapéu e pede licença em voz alta.'
    ],
    pequenas: [
      'Um carvoeiro oferece ao grupo um pote de brasa que nunca apaga e não diz de onde vem o fogo.',
      'Um soldado de Durnhal e outro de Sahrim jogam dados sem falar a língua um do outro.',
      'Uma menina da Carvoaria pergunta se é verdade que em outros lugares a noite é escura.',
      'O comandante da vigília confere os selos dos potes com uma lupa e uma paciência infinita.',
      'Uma família janta em volta do pote da sala, e ninguém conta como foi o dia.',
      'Um oleiro jura que um pote rachou sozinho no forno e chorou um pouco antes.',
      'Dois carvoeiros discutem se a velha está mais brava este ano ou se eles estão mais velhos.',
      'Um soldado da Vigília pergunta ao grupo para que lado do muro ele deve apontar a besta.',
      'Uma velha leva uma brasa de volta ao muro e pede desculpas a alguém que ninguém vê.',
      'Um mercador de Aelvarin regateia um pote e desiste quando o carvoeiro lhe conta o que tem dentro.',
      'Um rapaz quer tirar brasa de noite, sem selo, e pede ao grupo que vigie a estrada.'
    ],
    lendas: [
      'Dizem que cada brasa de Qal-Vitra levada para longe guarda a voz de quem queimou, e que nas casas do mundo inteiro onde arde um pote da Carvoaria, nas noites quietas, o fogo chama baixinho por um nome. Os carvoeiros não vendem pote para quem tem o mesmo nome do chamado.',
      'Conta-se que a Vigília dos Quatro recebeu, na noite do fogo, uma ordem dos quatro impérios ao mesmo tempo, e que as quatro ordens diziam coisas diferentes. Os soldados cumprem até hoje a que chegou primeiro, e ninguém sabe qual foi.',
      'Os carvoeiros juram que, no dia em que o último pote for devolvido ao muro, o fogo de Qal-Vitra vai apagar sozinho, e os moradores vão sair pelas portas com a mesma cara que tinham naquela noite. Por isso ninguém tem pressa de devolver.'
    ]
  },

  cin_termo_selos: {
    reg: 'cinzal', n: 'Termo dos Selos',
    centro: [0.639, 0.919],
    resumo: 'O Termo dos Selos é a terra ao sul de Qal-Vitra, entre o Portão dos Quatro Selos e o mar, por onde escorre há trezentos anos, numa ravina de pedra, o fio de ouro derretido da cidade. As turmas de catadores que trabalham na Sarjeta de Ouro com luvas de couro molhado são as mais ricas e as mais violentas do Cinzal, e não aceitam estranho a menos de um tiro de pedra. Na costa, a Praia de Vidro corta os pés de quem não usa tamanco, e os pescadores catam ali os peixes que a água quente cozinha vivos na beira. No portão, que os quatro impérios selaram na noite do fogo, ainda se ouve bater do outro lado, e ninguém quer ser o primeiro a quebrar o selo do seu.',
    senhor: { n: 'Zaíra Luva-Molhada', titulo: 'chefe da sarjeta', desc: 'Chefe da turma que domina a Sarjeta de Ouro, escolhida pelos catadores numa noite e mantida por eles porque ninguém mais sabe pesar o fio sem roubar. Cobra a sua parte de cada pingo que endurece na pedra e de cada peixe da Praia de Vidro, e manda afogar na água quente quem tenta trabalhar sem a luva dela.' },
    povo: 'sarjeteiros (catadores do fio de ouro e pescadores de tamanco)',
    fala: 'Falam aos gritos curtos, de um lado a outro da ravina, e contam tudo em pancadas, como o portão. Chamam o ouro que escorre de "o fio" e o portão selado de "a porta que bate": "O fio engrossou de noite, desce todo mundo" e "Hoje a porta bateu três vezes, ninguém desce."',
    costumes: [
      'Os sarjeteiros molham as luvas de couro no mar antes de cada turno, numa fila, e a chefe confere uma por uma, porque luva seca gruda no ouro e não larga mais a mão.',
      'Quando o Portão dos Quatro Selos bate, o termo inteiro para o que está fazendo e conta as batidas em voz baixa, e o número vira a sorte do dia.',
      'Os pescadores da Praia de Vidro fazem os próprios tamancos de madeira grossa e os passam de pai para filho, e um tamanco gasto até o fim é pendurado na porta como troféu.'
    ],
    prato: { n: 'Peixe da beira', desc: 'Peixe catado já cozido na água quente da Praia de Vidro, comido ali mesmo, ainda morno, com sal grosso e limão seco trazido de Sahrim. Os pescadores dizem que é o único peixe do mundo que chega pronto.' },
    bebida: { n: 'Água de odre enterrado', desc: 'Água guardada em odres de couro enterrados na areia molhada da praia, a única água fria do termo, vendida aos sarjeteiros na saída do turno. Um odre custa um pingo, e a chefe da sarjeta bebe de graça.' },
    santo: { n: 'A Mão do Selo', desc: 'Uma menina que, dizem, encostou a mão no portão numa noite em que ele bateu e sentiu outra mão do outro lado, quente como febre, e passou a vida inteira sentada ali, respondendo às batidas. Os sarjeteiros pedem a ela que quem bate do lado de dentro não fique sozinho.', rito: 'Quando o portão bate, alguém do termo responde batendo uma vez com a palma da mão numa pedra, para que do outro lado saibam que ainda tem gente.' },
    lei: 'No Termo dos Selos, quem chega à Sarjeta sem a luva da turma é recebido a pedradas, e o ouro que cai da mão de alguém é de quem pisar nele primeiro. Quem toca num dos quatro selos do portão é entregue à Vigília, e a Vigília não devolve ninguém.',
    conflito: 'O fio de ouro da Sarjeta afinou este ano pela primeira vez em trezentos anos, e as turmas brigam pelo que sobrou com faca e pedra. Do outro lado do Portão dos Quatro Selos as batidas ficaram mais fortes, e a chefe da sarjeta jura que as duas coisas não têm nada a ver uma com a outra.',
    marcos: [
      { n: 'Encosta dos Selos', tipo: 'serra', x: 0.634, y: 0.891, desc: 'A encosta de pedra escura que desce dos muros até o portão sul, ainda morna ao toque depois de trezentos anos. Os sarjeteiros sobem por ela de tamanco, para não queimar os pés.' },
      { n: 'Costa da Louça', tipo: 'costa', x: 0.644, y: 0.954, desc: 'A costa ao sul da Praia de Vidro, onde as ondas quebram com barulho de louça caindo e a espuma sai morna. Ninguém nada ali.' },
      { n: 'Dunas Mornas', tipo: 'deserto', x: 0.604, y: 0.944, desc: 'Dunas de areia escura a oeste do portão, sempre mornas, onde os catadores enterram os odres e dormem nas noites frias. Cavando fundo, a areia queima.' },
      { n: 'Vale dos Tamancos', tipo: 'vale', x: 0.664, y: 0.891, desc: 'Um vale raso entre a Sarjeta e a praia, onde moram os pescadores, com tamancos gastos pendurados em todas as portas. De longe, as casas parecem cheias de gente parada.' },
      { n: 'Ponta Cortante', tipo: 'costa', x: 0.681, y: 0.944, desc: 'Uma ponta de vidro verde que avança no mar, afiada como lâmina, onde as gaivotas não pousam. Os barcos dão a volta larga.' }
    ],
    toponimos: {
      prefixos: ['Fio', 'Selo', 'Luva', 'Tamanco', 'Porta', 'Pingo', 'Batida'],
      sufixos: [' de Ouro', ' do Portão', ' da Sarjeta', ' de Vidro', ' da Turma', ' Morno'],
      nomes: ['Fio Grosso', 'Porta Que Bate', 'Luva Molhada', 'Casal dos Sarjeteiros', 'Tamanco Gasto', 'Sítio da Chefe', 'Batida Surda', 'Pingo Duro', 'Odre Enterrado', 'Peixe Pronto', 'Areia Morna', 'Palma na Pedra', 'Quatro Selos', 'Barulho de Louça', 'Turma da Noite', 'Limão Seco', 'Encosta Morna', 'Mão do Outro Lado', 'Vidro Verde', 'Fila das Luvas', 'Ouro na Pedra', 'Volta Larga', 'Sorte do Dia', 'Tiro de Pedra do Fio']
    },
    estrada: [
      'Um fio brilhante de ouro escorre devagar pelo fundo de uma ravina de pedra.',
      'Catadores de luvas de couro molhado gritam uns para os outros de um lado a outro da ravina.',
      'Ao longe, um portão de ferro com quatro selos de bronze brilha ao sol cinzento.',
      'Uma batida surda vem do portão, e todo mundo na estrada para e conta.',
      'Na praia, as ondas quebram sobre o vidro com barulho de louça.',
      'Peixes mortos boiam cozidos na beira da água, e pescadores de tamanco os recolhem.',
      'Tamancos gastos pendurados nas portas balançam com o vento quente.',
      'Uma turma armada de pedras vigia a beira da ravina e acompanha o grupo com os olhos.',
      'A areia está morna sob as botas, e mais quente a cada passo para o norte.',
      'Um sarjeteiro molha as luvas no mar e reza baixinho antes do turno.',
      'Uma ponta de vidro verde avança no mar como uma faca deitada.'
    ],
    pequenas: [
      'Um sarjeteiro mostra ao grupo uma luva que grudou no ouro e diz que o dono dela não quis largar.',
      'Uma criança conta as batidas do portão em voz alta e anuncia que hoje é dia de sorte.',
      'A chefe da sarjeta pesa um pingo de ouro na mão e diz o peso sem olhar a balança.',
      'Um pescador oferece ao grupo um peixe cozido catado na beira, ainda morno.',
      'Duas turmas se encaram em silêncio na beira da ravina, cada uma com uma pedra na mão.',
      'Uma velha bate com a palma da mão numa pedra depois que o portão bate, e depois volta a costurar.',
      'Um rapaz quer quebrar um dos selos para ver o que tem do outro lado e é segurado pelos amigos.',
      'Um vendedor de água desenterra um odre frio e cobra um pingo do grupo, sem desconto.',
      'Um soldado da Vigília leva embora um homem que tocou num selo, e ninguém pergunta para onde.',
      'Um pai ensina o filho a andar de tamanco na Praia de Vidro, devagar, segurando-o pelo braço.',
      'Uma sarjeteira jura que o fio de ouro tem gosto de sangue quando chove.'
    ],
    lendas: [
      'Dizem que o fio de ouro da Sarjeta é tudo o que os moradores de Qal-Vitra carregavam na noite do fogo, anéis, moedas e dentes, escorrendo devagar para fora da cidade, e que quando o fio acabar não vai sobrar ninguém lá dentro com nada de seu. Por isso o fio afinar assusta mais que qualquer briga.',
      'Conta-se que a Mão do Selo não morreu: um dia o portão bateu, ela respondeu, e na manhã seguinte não estava mais sentada ali, embora os quatro selos continuassem intactos. Desde então, dizem, as batidas do lado de dentro vêm em duas mãos.',
      'Os pescadores juram que a Praia de Vidro foi a última coisa que o fogo tocou antes de parar nos muros, e que nas noites sem vento se vê no vidro verde, por baixo da água, o reflexo da cidade como ela era antes. Quem vê não consegue mais olhar para os muros.'
    ]
  },

  cin_beira_poco: {
    reg: 'cinzal', n: 'Beira do Poço',
    centro: [0.729, 0.876],
    resumo: 'A Beira do Poço é a terra a leste de Qal-Vitra, onde ficam a Vidraria, que faz o vidro de todos os espelhos de Sahrim com o fogo da cidade trazido em potes, e o Poço das Brasas, onde os quatro impérios jogam os condenados que não querem enforcar, afogar, esquecer nem secar. Entre um e outro vive a Aldeia dos Apagadores, gente que há trezentos anos carrega baldes de água do mar para jogar no fogo e nunca apagou uma única brasa. Os vidreiros enriquecem, os apagadores carregam, e os condenados passam pela estrada em carroças fechadas, a caminho de um fundo onde ninguém morre. É a comarca mais trabalhadora do Cinzal, e a mais cansada.',
    senhor: { n: 'Quirino Sopro-Longo', titulo: 'vidreiro-mor', desc: 'Dono das maiores oficinas da Vidraria, que vende o vidro morno para Sahrim e para os quatro impérios e compra dos apagadores tudo o que eles têm para vender, inclusive os filhos, como aprendizes. Diz que é o único homem do Cinzal que fez o fogo trabalhar, e não gosta de ouvir de quem é o fogo.' },
    povo: 'vidreiros e apagadores (os da beira do Poço)',
    fala: 'Os vidreiros falam em frases longas, de um fôlego só, como quem sopra vidro, e os apagadores respondem a tudo com "ainda não", de tanto repetir. Chamam o fogo de "o serviço" e o vidro que geme de "vidro com gente": "Ainda não apagou, ainda não, amanhã a gente volta" e "Esse aí é vidro com gente, quebra antes que alguém compre."',
    costumes: [
      'Os apagadores saem em fila todas as madrugadas até o mar, com baldes de madeira, e jogam a água no muro mais próximo da cidade cantando a mesma canção de sempre, sem que nenhuma brasa tenha apagado em trezentos anos.',
      'Os vidreiros encostam o ouvido em cada peça pronta antes de vender, e o vidro que fica quieto segue para Sahrim, enquanto o que geme é quebrado e jogado no Poço.',
      'Quando uma carroça de condenados passa a caminho do Poço das Brasas, os apagadores largam os baldes e ficam calados na beira da estrada até ela sumir, a única pausa que se permitem no dia.'
    ],
    prato: { n: 'Pão de boca de forno', desc: 'Pão chato assado encostado na boca dos fornos de vidro, que sai com a casca dura e brilhante como se fosse vidrado. Os apagadores o comem molhado na água do balde, para amolecer.' },
    bebida: { n: 'Vinho de forno', desc: 'Vinho tinto de Sahrim deixado em jarras ao lado dos fornos até ficar morno e grosso, bebido no fim do turno pelos vidreiros. Os apagadores só o provam no casamento.' },
    santo: { n: 'O Primeiro Apagador', desc: 'O homem que, contam, jogou o primeiro balde de água no fogo na noite em que a cidade queimou e não parou de jogar até morrer, velho, com o balde na mão. O balde dele, de madeira preta, passa de família em família na aldeia, e os apagadores pedem a ele força para mais um dia.', rito: 'Aos sete anos, cada criança apagadora joga o primeiro balde da vida com o balde preto do Primeiro Apagador, e a aldeia inteira canta junto, mesmo sabendo que a brasa não vai apagar.' },
    lei: 'Na Beira do Poço, quem foge do Poço das Brasas é devolvido por quem o achar, e quem esconde um fugido desce junto com ele. Apagador que larga o balde antes de morrer perde a casa da família, que passa a outro apagador.',
    conflito: 'O vidreiro-mor começou a comprar os filhos dos apagadores para soprar vidro, porque fôlego de criança dá o vidro mais fino, e os pais vendem porque balde não põe comida na mesa. Os velhos apagadores dizem que, no dia em que as crianças pararem de carregar água, o fogo sai da cidade, e o vidreiro-mor responde que então o fogo vai sair para um mundo mais rico.',
    marcos: [
      { n: 'Serra da Fornalha Velha', tipo: 'serra', x: 0.72, y: 0.84, desc: 'Uma serra baixa atrás da Vidraria, furada de fornos antigos já abandonados, que ainda soltam um fio de fumaça. Os aprendizes dormem nas bocas frias.' },
      { n: 'Dunas Alaranjadas', tipo: 'deserto', x: 0.781, y: 0.869, desc: 'Dunas a leste do Poço, que refletem a luz alaranjada do fundo dele e brilham à noite como brasa espalhada. Quem anda nelas de noite se perde olhando para trás.' },
      { n: 'Vale dos Baldes', tipo: 'vale', x: 0.749, y: 0.896, desc: 'O caminho dos apagadores entre o mar e a cidade, um vale raso de terra batida onde três séculos de pés descalços abriram uma vala. A terra ali é sempre úmida.' },
      { n: 'Costa da Água Carregada', tipo: 'costa', x: 0.794, y: 0.876, desc: 'A costa de onde os apagadores tiram a água, cheia de baldes quebrados enterrados na areia. Na maré baixa, a fila deles anda até longe na lama.' },
      { n: 'Ravina Morna', tipo: 'desfiladeiro', x: 0.696, y: 0.879, desc: 'Uma ravina entre a Vidraria e a Sarjeta, de paredes mornas e brilhantes, por onde passam as carroças de condenados para não serem vistas da estrada. O eco ali repete gritos que ninguém deu.' }
    ],
    toponimos: {
      prefixos: ['Balde', 'Forno', 'Sopro', 'Vidro', 'Poço', 'Carroça', 'Fôlego'],
      sufixos: [' da Beira', ' do Apagador', ' de Sahrim', ' do Poço', ' de Madrugada', ' Morno'],
      nomes: ['Ainda Não', 'Balde do Primeiro', 'Vidro Quieto', 'Casal dos Apagadores', 'Fôlego Fino', 'Sítio do Vidreiro', 'Boca de Forno', 'Vala dos Pés', 'Carroça Fechada', 'Luz do Fundo', 'Fila do Mar', 'Vidro com Gente', 'Sete Anos de Balde', 'Água Jogada', 'Brasa Teimosa', 'Aprendiz', 'Jarra Morna', 'Lama da Maré', 'Canção do Balde', 'Forno Frio de Cima', 'Fundo Alaranjado', 'Casa do Balde', 'Trezentos Anos', 'Sopro Longo']
    },
    estrada: [
      'Uma fila de gente com baldes de madeira caminha do mar em direção ao fogo, cantando.',
      'Da Vidraria sai um calor seco e um cheiro de areia derretida.',
      'Uma carroça fechada passa devagar, e os apagadores na beira da estrada largam os baldes.',
      'Um poço largo como uma praça solta, do fundo, uma luz alaranjada.',
      'Um vidreiro encosta o ouvido numa jarra de vidro e franze a testa.',
      'Cacos de vidro que gemeram brilham na beira do Poço, jogados ali de manhã.',
      'Crianças sopram vidro na porta de uma oficina, com as bochechas vermelhas.',
      'A água jogada no muro vira vapor antes de tocar a pedra.',
      'Uma vala funda, aberta por pés descalços, corta o caminho entre o mar e a cidade.',
      'Uma velha apagadora carrega um balde quase vazio e diz "ainda não" para ninguém.',
      'Ao entardecer, as dunas a leste brilham como brasa espalhada.'
    ],
    pequenas: [
      'Um apagador pergunta ao grupo se eles acham que hoje o fogo apaga, e não espera resposta.',
      'O vidreiro-mor oferece um bom preço por um menino apagador, e o pai pede um dia para pensar.',
      'Uma aprendiz de nove anos sopra um frasco perfeito e chora quando o mestre o leva.',
      'Um vidreiro quebra uma jarra que gemia e jura que ouviu um nome dentro dela.',
      'Uma família apagadora mostra com orgulho o balde preto, que este ano está na casa deles.',
      'Um guarda de carroça pede água aos apagadores e eles dão, sem olhar para dentro da carroça.',
      'Uma velha conta que o avô dela jogou o balde até morrer e que ela vai fazer o mesmo.',
      'Um mercador de Sahrim compra uma carga de vidro morno e pede que só embalem as peças quietas.',
      'Um fugido do Poço bate à porta de uma casa da aldeia à noite, e a família apaga a luz.',
      'Dois apagadores discutem se a canção do balde tem um verso a mais que no tempo dos pais.',
      'Uma criança apagadora joga o primeiro balde da vida, e a aldeia inteira canta junto.'
    ],
    lendas: [
      'Dizem que o fundo do Poço das Brasas toca o mesmo fogo que queima Qal-Vitra, por baixo da terra, e que os condenados lá embaixo andam pelos túneis até a cidade e de volta, sem nunca morrer e sem nunca sair. Os apagadores jogam um balde no Poço por ano, para eles.',
      'Conta-se que um espelho de Sahrim feito com vidro que gemeu e não foi quebrado ainda existe em algum palácio, e que quem se olha nele vê a noite do fogo pelos olhos de alguém que estava lá dentro. O vidreiro que o vendeu enriqueceu e ficou mudo.',
      'Os apagadores juram que, se um dia a aldeia inteira jogar os baldes ao mesmo tempo, no mesmo muro, com todas as crianças juntas, uma brasa vai apagar, uma só, e que é por essa brasa que eles carregam há trezentos anos. Nunca conseguiram juntar todo mundo no mesmo dia.'
    ]
  },

  cin_cinza_fria: {
    reg: 'cinzal', n: 'Campos da Cinza Fria',
    centro: [0.544, 0.904],
    resumo: 'Os Campos da Cinza Fria são o oeste e o sul de Qal-Vitra, terra de cinza assentada onde o vento leva o pó da cidade e onde ficam o Posto da Brasa, o maior acampamento de catadores, o Mosteiro da Cinza Fria e o Campo dos Vidrados. Os monges do Mosteiro varrem há três séculos a cinza que o vento traz, separam os ossos e enterram cada pitada com uma oração e um nome, e ainda não terminaram a primeira rua. No Campo dos Vidrados, os moradores que fugiram na noite do fogo estão de pé em vidro escuro, no meio da corrida, e os catadores os quebram para vender, enquanto na Fornalha dos Ourives o ouro catado vira moeda falsa dos quatro impérios. Aqui se vive do que sobrou dos mortos, e se reza por eles na mesma tarde.',
    senhor: { n: 'Ximena Cadinho', titulo: 'mestra dos cunhos', desc: 'Dona da Fornalha dos Ourives, que esconde os cunhos falsos dos quatro impérios num lugar diferente a cada noite e paga em ouro a lealdade do Posto da Brasa. O chefe do Posto é eleito pela turma, mas é ela quem diz, de véspera, quem a turma vai eleger.' },
    povo: 'catadores e varredores (os da cinza fria)',
    fala: 'Falam de boca meio fechada, porque muitos guardam ouro na bochecha, e por isso a fala da comarca é abafada e lenta. Chamam as estátuas do Campo dos Vidrados de "os que correm" e os monges de "as vassouras": "Quebraram mais um dos que correm hoje, um velho" e "As vassouras já passaram, pode andar."',
    costumes: [
      'Os monges varredores passam pelas aldeias todas as manhãs recolhendo a cinza dos telhados, e cada casa entrega a sua num saco, com uma pitada de sal para o nome que vai junto.',
      'Os catadores só quebram as estátuas do Campo dos Vidrados com martelo de cabo comprido, para não encostar em quem foi gente, e nunca quebram a do homem que carrega outro nas costas.',
      'As crianças separadoras de vidro ganham uma pedra lisa no dia em que aprendem a distinguir, pelo peso na mão, o vidro da cidade do vidro dos que correm, e guardam a pedra no bolso a vida inteira.'
    ],
    prato: { n: 'Sopa do portão', desc: 'Caldo ralo de cevada, cebola e osso de cabra, servido de graça no portão do Mosteiro a quem varreu uma manhã com os monges. Os catadores mais duros fingem que vão pela sopa.' },
    bebida: { n: 'Chá frio de mosteiro', desc: 'Chá de ervas do deserto deixado a noite inteira numa jarra enterrada na cinza fria, a única bebida fria do Cinzal que não vem de um odre. Os monges o servem num copo só, que passa de mão em mão.' },
    santo: { n: 'O Varredor da Primeira Rua', desc: 'O abade que começou a varrer a cinza de Qal-Vitra na manhã seguinte ao fogo e que, dizem os catadores, ainda varre de noite a primeira rua da cidade, que nunca termina. Os da cinza fria pedem a ele que a pitada de cada parente seja achada um dia.', rito: 'Quando enterram uma pitada de cinza, os monges e quem estiver por perto dizem um nome em voz alta, e quando ninguém sabe o nome dizem "alguém", e todos respondem "alguém".' },
    lei: 'Nos Campos da Cinza Fria, quem quebra uma estátua do Campo dos Vidrados paga um quinto do vidro à mestra dos cunhos, e quem fala dos cunhos fora da comarca perde a língua. Quem rouba cinza dos monges varre com eles por uma estação inteira.',
    conflito: 'Os monges varredores pediram aos catadores que parem de quebrar as estátuas do Campo dos Vidrados antes que eles consigam enterrar quem está dentro, e a mestra dos cunhos precisa do vidro para esconder o ouro falso nas cargas. Metade do Posto da Brasa vive do vidro e metade reza com os monges, e as duas metades dormem no mesmo acampamento.',
    marcos: [
      { n: 'Colinas da Peneira', tipo: 'serra', x: 0.549, y: 0.859, desc: 'Colinas baixas de cinza assentada onde os monges peneiram o pó em grandes telas, separando os ossos miúdos. Nos dias de vento, a peneira levanta uma nuvem que se vê do Posto.' },
      { n: 'Dunas dos Fugitivos', tipo: 'deserto', x: 0.514, y: 0.869, desc: 'Dunas de cinza ao norte do Campo dos Vidrados, por onde os moradores de Qal-Vitra corriam na noite do fogo. Ainda se acham nelas sandálias, brinquedos e chaves de casa.' },
      { n: 'Vale da Corrida', tipo: 'vale', x: 0.526, y: 0.904, desc: 'O vale raso onde termina o Campo dos Vidrados, onde as estátuas de vidro escuro ficam mais raras e mais longe umas das outras, as que chegaram mais longe. Os catadores não quebram nenhuma ali.' },
      { n: 'Costa das Pitadas', tipo: 'costa', x: 0.541, y: 0.961, desc: 'Uma costa baixa onde o mar recebe a cinza que o vento não deixou os monges recolherem. Os varredores vêm até a beira e rezam para a espuma cinzenta.' },
      { n: 'Ravina dos Cunhos', tipo: 'desfiladeiro', x: 0.574, y: 0.93, desc: 'Uma ravina estreita de paredes furadas, onde dizem que a mestra dos cunhos esconde as matrizes falsas, cada noite num buraco diferente. Quem entra sem ser chamado não acha a saída.' }
    ],
    toponimos: {
      prefixos: ['Cinza', 'Pitada', 'Vassoura', 'Peneira', 'Cunho', 'Martelo', 'Sal'],
      sufixos: [' Fria', ' do Mosteiro', ' dos que Correm', ' da Mestra', ' do Posto', ' de Alguém'],
      nomes: ['Os que Correm', 'Primeira Rua', 'Pitada de Sal', 'Casal dos Varredores', 'Pedra do Peso', 'Sítio dos Cunhos', 'Martelo Comprido', 'Saco de Telhado', 'Sandália Perdida', 'Chave de Casa', 'Copo Só', 'Ouro na Bochecha', 'Moeda Falsa', 'Telas da Peneira', 'Homem nas Costas', 'Alguém', 'Cinza Assentada', 'Cadinho', 'Vidro dos Mortos', 'Portão da Sopa', 'Eleição de Véspera', 'Brinquedo de Vidro', 'Três Séculos', 'Varrida da Manhã']
    },
    estrada: [
      'Monges de vassoura de palha varrem a estrada à frente do grupo, devagar.',
      'Estátuas de vidro escuro aparecem no campo, gente parada no meio da corrida.',
      'Um catador ergue um martelo de cabo comprido diante de uma estátua e hesita.',
      'A cinza cobre tudo como neve suja, e as botas afundam até o tornozelo.',
      'No Posto da Brasa, gente queimada vigia o grupo de boca fechada.',
      'Uma criança separa vidro numa peneira e pesa cada caco na palma da mão.',
      'Uma fumaça fina sobe de uma fornalha escondida entre as dunas.',
      'Uma sandália pequena aparece na cinza, e ninguém a pega.',
      'Telas enormes de peneira tremem ao vento nas colinas.',
      'Um monge enterra uma pitada de cinza e diz "alguém" em voz alta.',
      'Uma estátua de um homem carregando outro nas costas está intacta no meio de cacos.'
    ],
    pequenas: [
      'Um monge pede ao grupo que varra com ele uma manhã e oferece sopa em troca.',
      'Um catador fala com o grupo sem abrir muito a boca, e alguma coisa brilha entre os dentes.',
      'A mestra dos cunhos paga uma moeda perfeita de Durnhal e sorri quando o grupo confere.',
      'Uma menina mostra a pedra lisa que ganhou e diz que agora sabe o peso dos mortos.',
      'Dois catadores discutem se vão quebrar uma estátua de mulher com uma trouxa nos braços.',
      'Um velho monge diz que a primeira rua já tem quarenta pitadas enterradas com nome.',
      'Um ourives tosse sem parar na porta da fornalha e ainda assim volta para o cadinho.',
      'O chefe do Posto da Brasa anuncia quem vai ser eleito amanhã, por engano, em voz alta.',
      'Uma família entrega aos monges o saco de cinza do telhado e diz o nome de uma tia.',
      'Um catador vende ao grupo um caco de vidro escuro e jura que é só vidro da cidade.',
      'Um menino pergunta a um monge quanto tempo falta para terminar a primeira rua.'
    ],
    lendas: [
      'Dizem que, no dia em que os monges terminarem de varrer a primeira rua de Qal-Vitra, o fogo da rua vai apagar e os moradores dela vão poder sair, e que é por isso que a mestra dos cunhos paga catadores para jogar cinza de volta à noite. Os monges sabem e continuam varrendo.',
      'Conta-se que o homem de vidro que carrega outro nas costas no Campo dos Vidrados dá um passo por ano, tão devagar que ninguém vê, e que já está mais perto do mar do que estava no tempo dos avós. Os catadores juram que, quando ele chegar à água, vai deitar o outro na areia.',
      'Os da cinza fria juram que as moedas falsas da Fornalha dos Ourives têm o rosto certo de cada imperador, menos num detalhe que só aparece à luz de Qal-Vitra: os olhos estão fechados. Quem tem uma dessas na bolsa não consegue dormir de olhos abertos de novo.'
    ]
  },

  cin_costa_nata: {
    reg: 'cinzal', n: 'Costa da Nata',
    centro: [0.451, 0.901],
    resumo: 'A Costa da Nata é a ponta oeste do Cinzal, onde a cinza que cai no mar forma uma nata cinzenta que nunca afunda e onde fica o Porto Cinza, de barcos pintados de preto para não mostrar a sujeira. Das barcas pretas sai o ouro de Qal-Vitra para quem pagar, e voltam coisas que ninguém quer em terra, que o porto recebe de janelas fechadas e sem perguntar. Na ponta do cabo, o Farol de Brasa arde com uma brasa da cidade que nunca apaga, a única luz que se vê do mar em toda a costa sul, e os navios do Coral têm ordem de não olhar para ela. Os pescadores daqui vivem de um mar que não se vê por baixo da cinza, e de um comércio que não se vê por baixo das lonas.',
    senhor: { n: 'Bartolomeu Negrume', titulo: 'patrão das barcas pretas', desc: 'Dono das barcas que levam o ouro catado para fora do Cinzal e trazem de volta o que os outros impérios mandam esconder ali, e senhor do Porto Cinza por isso. Paga bem a quem não olha e paga melhor ainda a quem esquece, e nunca disse a ninguém o que vem nos porões.' },
    povo: 'nateiros (pescadores do Porto Cinza)',
    fala: 'Falam devagar, cuspindo cinza a cada frase, e tudo o que não se pode dizer eles chamam de "a carga". Chamam a nata do mar de "o lençol" e as barcas do patrão de "as viúvas pretas": "O lençol engrossou, hoje não tem peixe" e "Voltou viúva preta, fecha a janela e não pergunta da carga."',
    costumes: [
      'Os nateiros pintam os barcos de preto todo ano, na mesma semana, e quem pinta de outra cor é tratado como quem tem alguma coisa a mostrar.',
      'Antes de sair para o mar, cada pescador abre um buraco na nata com o remo e espera ver a água por baixo, e se ela não aparece ninguém sai naquele dia.',
      'Quando uma viúva preta volta com carga, as casas do porto fecham as janelas e só abrem de novo depois que o patrão manda tocar a corneta de chifre.'
    ],
    prato: { n: 'Peixe de nata', desc: 'Peixe pescado por baixo da nata, cinzento por fora e branco por dentro, assado no espeto com sal grosso. Tem gosto de fumaça mesmo cru, e os nateiros dizem que é assim que se reconhece peixe do Cinzal.' },
    bebida: { n: 'Cerveja de porão', desc: 'Cerveja escura de Brumafunda trazida no porão das barcas pretas, misturada com água de cisterna para render, servida no cais em canecas de barro. Ninguém pergunta em que porão ela veio.' },
    santo: { n: 'O Que Viu Estrela', desc: 'Um pescador que caiu na nata numa noite de tempestade, não afundou e ficou boiando três dias, e voltou ao porto contando que tinha visto, por um buraco no céu, uma estrela de verdade. Os nateiros pedem a ele que os mortos do porto tenham virado estrela onde ele viu.', rito: 'Nas raras noites de vento limpo, os pescadores remam para além da nata, apagam as lanternas e ficam calados no escuro até alguém ver uma estrela, e então todos dizem o nome de um morto do porto.' },
    lei: 'Na Costa da Nata, o que a barca traz de volta não se olha nem se pergunta, e quem olha embarca na viagem seguinte. Quem rouba fogo do Farol de Brasa passa uma noite amarrado ao farol, de frente para o mar.',
    conflito: 'Os navios do Coral passaram a afundar os barcos do Cinzal que se aproximam da luz do Farol de Brasa, porque a ordem da Imperatriz é que ninguém a olhe. O patrão das barcas pretas quer apagar o farol para salvar o comércio, e o velho faroleiro diz que só sai de lá morto, porque alguém precisa ver o caminho.',
    marcos: [
      { n: 'Dunas Pretas', tipo: 'deserto', x: 0.436, y: 0.881, desc: 'Dunas de cinza preta atrás do porto, onde os nateiros secam as redes e onde a carga das barcas às vezes é enterrada de noite. De dia, ninguém cava ali.' },
      { n: 'Ponta do Farol', tipo: 'costa', x: 0.409, y: 0.911, desc: 'A ponta rochosa onde fica o Farol de Brasa, batida por ondas cinzentas e coberta de fuligem. A luz da brasa pinta as pedras de laranja a noite inteira.' },
      { n: 'Mar de Nata', tipo: 'costa', x: 0.441, y: 0.936, desc: 'A costa sul do porto, onde a nata de cinza boia grossa sobre o mar até onde a vista alcança, lisa como um lençol sujo. Um barco parado nela parece estar em terra.' },
      { n: 'Vale dos Barcos Pretos', tipo: 'vale', x: 0.476, y: 0.901, desc: 'O vale onde os nateiros puxam os barcos para pintar, cheio de cascos virados e de baldes de tinta preta. O cheiro de breu se sente de longe.' },
      { n: 'Serra Parda', tipo: 'serra', x: 0.42, y: 0.87, desc: 'Uma serra baixa a noroeste do porto, a última do Cinzal, de pedra parda que a cinza ainda não cobriu inteira. Do alto dela se vê o farol e, nos dias raros, o mar azul depois da nata.' }
    ],
    toponimos: {
      prefixos: ['Nata', 'Lençol', 'Barca', 'Breu', 'Farol', 'Carga', 'Remo'],
      sufixos: [' Preta', ' do Porto', ' da Nata', ' do Patrão', ' de Breu', ' Cinzenta'],
      nomes: ['Viúva Preta', 'Lençol Grosso', 'Buraco de Remo', 'Casal dos Nateiros', 'Janela Fechada da Carga', 'Sítio do Patrão', 'Corneta de Chifre', 'Casco Virado', 'Balde de Breu', 'Estrela Vista', 'Porão Calado', 'Rede Seca', 'Luz Proibida', 'Caneca de Barro', 'Noite Limpa', 'Três Dias Boiando', 'Carga Enterrada', 'Espuma Parda', 'Lanterna Apagada', 'Mar Azul Depois', 'Pedra Parda', 'Vigia do Cabo', 'Fumaça de Peixe', 'Pintura da Semana']
    },
    estrada: [
      'O mar está coberto por uma nata cinzenta e lisa, e os barcos parecem parados em terra.',
      'Barcos pretos secam de casco para cima na praia, cheirando a breu.',
      'Uma corneta de chifre soa no porto, e as janelas começam a se abrir.',
      'Na ponta do cabo, uma luz laranja arde e não pisca nunca.',
      'Um pescador abre um buraco na nata com o remo e espia a água por baixo.',
      'Redes cinzentas secam estendidas sobre dunas pretas.',
      'Homens descarregam caixas de uma barca preta sem olhar para elas.',
      'A cinza cai fina sobre o mar e se junta à nata, devagar.',
      'Um navio do Coral passa ao largo com todos os marinheiros de costas para o farol.',
      'Um vento salgado e sujo traz cheiro de peixe assado e de fumaça.',
      'Do alto da serra se vê, muito longe, uma faixa de mar azul depois da nata.'
    ],
    pequenas: [
      'Um nateiro conta ao grupo que hoje não tem peixe porque o lençol engrossou.',
      'O patrão das barcas pretas oferece uma passagem barata ao grupo, desde que não olhem o porão.',
      'Uma família fecha as janelas às pressas quando uma viúva preta entra no porto.',
      'O velho faroleiro pede ao grupo que leve uma brasa nova até o farol, porque ele não consegue mais descer.',
      'Um menino pinta de vermelho a borda do barco do pai, e o pai apaga com tinta preta, assustado.',
      'Dois pescadores discutem se a estrela que um deles viu era estrela mesmo ou brasa do farol.',
      'Um homem do patrão enterra uma caixa nas dunas à noite e pede ao grupo que não tenha visto.',
      'Uma viúva vende peixe de nata no cais e conta que o marido foi afundado por um navio do Coral.',
      'Um marinheiro do Coral, em terra, pergunta baixinho ao grupo como é a luz do farol.',
      'Uma velha rema sozinha para além da nata numa noite de vento limpo, para ver uma estrela.',
      'Um nateiro vende ao grupo um mapa da costa e avisa que o farol não está desenhado.'
    ],
    lendas: [
      'Dizem que por baixo da nata do Porto Cinza o mar é transparente como vidro e cheio de estrelas, e que os afogados do porto ficam lá, olhando para cima, sem conseguir atravessar o lençol para voltar. Os nateiros abrem buracos na nata para que eles respirem.',
      'Conta-se que a primeira viúva preta voltou ao porto numa noite sem lua com uma carga que respirava, e que o patrão daquele tempo abriu o porão e nunca mais falou. Desde então as janelas se fecham, e a carga de cada viagem é enterrada nas dunas antes do amanhecer.',
      'Os nateiros juram que o Farol de Brasa não foi aceso por ninguém: a brasa chegou sozinha, rolando de Qal-Vitra pela cinza, e subiu a torre de noite, procurando o mar. O velho faroleiro só cuida dela, e diz que um dia ela vai querer seguir viagem.'
    ]
  },

  /* ======================================================================
     LIMIAR (oculto: só aparece no mapa com G.flags.limiar_aberto)
     ====================================================================== */
  lim_borda_ferida: {
    reg: 'limiar', n: 'Borda da Ferida',
    centro: [0.494, 0.534],
    resumo: 'A Borda da Ferida é a beira oeste e interna da cratera, a parte mais perto do centro onde ainda mora alguém, entre as Pegadas de Ninguém e o sopé da Torre do Último Sino. Aqui se esquece mais depressa que em qualquer lugar da Borda, e os moradores escrevem o próprio nome na palma da mão e no peito, em letra grande, e leem tudo de novo a cada vez que acordam de um cochilo. Os guias de borda vivem de levar peregrinos amarrados por corda até a última pedra branca e trazê-los de volta, e de vez em quando a corda volta frouxa. Por cima de tudo isso passam os de capuz e sineta, a caminho da Torre, e a Borda inteira prende a respiração até o último deles sumir.',
    senhor: { n: 'Irmão Anselmo Cinzento', titulo: 'porteiro da torre', desc: 'Irmão da Ordem do Último Sino, de capuz cinzento e sineta no cinto, que guarda a subida da Torre e decide quais peregrinos podem subir. Os da Borda o alimentam e lhe emprestam os guias porque têm medo, e ele agradece tocando de leve a sineta, que é a única coisa que eles temem mais que esquecer.' },
    povo: 'os da Borda de dentro (guias e escrevedores da beira)',
    fala: 'Falam em frases curtas, sempre começando pelo nome de quem fala, para não perder o fio, e terminam cada conversa lendo em voz alta o que o outro escreveu no braço. Chamam a corda dos guias de "a volta" e a última pedra branca de "o fim da corda": "Anselma falando: segura a volta, que eu vou até o fim da corda" e "A volta veio frouxa hoje, alguém lê o braço dele para a mãe."',
    costumes: [
      'Os guias de borda amarram a corda na própria cintura e na do peregrino com o mesmo nó, e quem segura a outra ponta canta sem parar, para que quem desce tenha uma voz para seguir de volta.',
      'Os moradores da beira cochilam sentados, com uma tábua no colo onde está escrito quem são, e quem acorda lê a tábua antes de abrir os olhos de verdade.',
      'Quando passa um de capuz e sineta, todos os da Borda tapam os ouvidos com as mãos e ficam de costas para a estrada, e só se viram quando alguém bate três vezes no ombro de cada um.'
    ],
    prato: { n: 'Grão de peregrino', desc: 'Os grãos de oferenda que os peregrinos deixam nas pedras, cozidos com sal de pedra numa panela comum e comidos em silêncio. Cada um come uma colher por peregrino que não voltou naquele mês.' },
    bebida: { n: 'Água de corda', desc: 'Água de orvalho recolhida em panos pendurados nas cordas dos guias durante a noite e torcida de manhã numa tigela. É a primeira coisa que um guia bebe antes de descer, e a última que dá a quem volta.' },
    santo: { n: 'A Guia Que Voltou Duas Vezes', desc: 'Uma guia de borda que, contam, desceu além da última pedra branca duas vezes e voltou as duas, a primeira sem lembrar de nada e a segunda lembrando de uma coisa que nunca disse a ninguém. Os guias pedem a ela que a corda não fique frouxa.', rito: 'Antes de cada descida, o guia escreve na palma da mão do peregrino o nome de quem segura a outra ponta, para que ele tenha pelo menos um nome para chamar lá embaixo.' },
    lei: 'Na Borda da Ferida, ninguém desce além da última pedra branca sem corda e sem quem segure a outra ponta, e quem solta a ponta é expulso da Borda com o nome apagado do braço. Quem ajuda um de capuz e sineta a subir a Torre não é mais escrito por nenhum escrevedor.',
    conflito: 'O porteiro da torre passou a exigir que os guias levem peregrinos até o sopé da Torre, e não mais até a última pedra branca, e dos que foram nenhum voltou lembrando o caminho. Os guias querem parar, mas o porteiro toca a sineta na porta de quem recusa, e ninguém sabe o que acontece com quem ouve o toque inteiro.',
    marcos: [
      { n: 'Poça da Seiva', tipo: 'lago', x: 0.488, y: 0.51, desc: 'Uma poça escura na borda interna, onde a seiva que escorre nas noites de lua cheia se junta e não seca. Ninguém molha os dedos nela.' },
      { n: 'Encosta Lisa', tipo: 'deserto', x: 0.479, y: 0.549, desc: 'Uma encosta de terra lisa e sem pedra, onde nada cresce e onde o vento não deixa marca. Quem senta ali muito tempo esquece por que sentou.' },
      { n: 'Sopé da Torre', tipo: 'ruina_antiga', x: 0.501, y: 0.501, desc: 'A base da Torre do Último Sino, cercada de ossos miúdos e de cordas cortadas, onde o chão vibra baixinho como um sino que ainda não tocou. Os guias não chegam tão perto.' },
      { n: 'Encosta das Cordas', tipo: 'desfiladeiro', x: 0.514, y: 0.544, desc: 'Uma descida íngreme para dentro da cratera, com estacas cravadas na terra onde os guias amarram as cordas. Algumas estacas têm cordas que descem e não sobem mais.' },
      { n: 'Vale das Pedras Brancas', tipo: 'vale', x: 0.501, y: 0.566, desc: 'Um vale raso na borda sul, marcado por uma fileira de pedras brancas que mostra até onde ainda se lembra o próprio nome. Os guardas das pedras repintam todas com cal a cada lua.' }
    ],
    toponimos: {
      prefixos: ['Corda', 'Pedra', 'Volta', 'Palma', 'Tábua', 'Nó', 'Estaca'],
      sufixos: [' Branca', ' da Borda', ' de Dentro', ' do Guia', ' da Volta', ' Frouxa'],
      nomes: ['Fim da Corda', 'Volta Frouxa', 'Pedra Branca de Cal', 'Casal dos Guias', 'Palma Escrita', 'Sítio do Porteiro', 'Tábua no Colo', 'Três Batidas no Ombro', 'Estaca Sozinha', 'Corda Cantada', 'Grão de Oferenda', 'Pano de Orvalho', 'Nome Grande', 'Cochilo Sentado', 'Ossos Miúdos', 'Duas Voltas', 'Ouvidos Tapados', 'Chão Que Vibra', 'Última Pedra', 'Peregrino de Ontem', 'Colher por Ausente', 'Cal da Lua', 'Nó do Guia', 'Vento Sem Marca']
    },
    estrada: [
      'Uma fileira de pedras brancas, recém-pintadas de cal, corta o chão de um lado a outro.',
      'Um guia de borda volta puxando uma corda, e na ponta dela vem um homem que olha em volta como recém-nascido.',
      'Todo mundo aqui tem palavras escritas a carvão nas mãos, nos braços e no pescoço.',
      'Ao longe, uma torre de ossos sobe até as nuvens, e ninguém olha para ela muito tempo.',
      'O chão vibra levemente sob as botas, como um sino abafado.',
      'Estacas cravadas na beira da cratera seguram cordas que descem para dentro.',
      'Uma mulher canta sem parar, segurando a ponta de uma corda esticada.',
      'Um homem acorda de um cochilo, lê a tábua no colo e só então diz bom dia.',
      'Pegadas descem pela terra mole em direção ao centro, e nenhuma volta.',
      'Um de capuz cinzento passa pela estrada com uma sineta no cinto, e todos se viram de costas.',
      'Uma poça escura brilha na borda interna, sem refletir nada.'
    ],
    pequenas: [
      'Uma moradora se apresenta lendo o próprio nome na palma da mão, devagar, como quem confere.',
      'Um guia pede ao grupo que segure a outra ponta da corda enquanto ele desce com um peregrino.',
      'Um homem volta de além das pedras brancas e pergunta ao grupo se eles sabem quem ele é.',
      'Uma escrevedora escreve no braço de um viajante do grupo por que ele veio, e pede que ele confira.',
      'O porteiro da torre toca a sineta de leve, e uma criança começa a chorar sem saber por quê.',
      'Dois guias discutem se a corda de ontem voltou frouxa ou se quem segurava cochilou.',
      'Uma velha recolhe grãos de oferenda nas pedras e conta em voz alta quantos peregrinos não voltaram.',
      'Um peregrino tenta passar da última pedra branca sem corda e é segurado por três moradores.',
      'Uma guarda das pedras repinta de cal uma pedra branca e reza para ela não andar.',
      'Um homem pergunta ao grupo se o nome escrito no peito dele é mesmo o dele, porque a letra não parece a sua.',
      'Uma guia escreve na palma do peregrino o nome de quem segura a corda, e o peregrino lê em voz alta três vezes.'
    ],
    lendas: [
      'Dizem que a fileira de pedras brancas anda, um palmo por ano, em direção ao lado de fora, e que um dia vai passar pela Borda inteira e ninguém mais vai lembrar o próprio nome em lugar nenhum perto da cratera. Os guardas das pedras repintam a cal para ver se elas se mexem, e não contam o que veem.',
      'Conta-se que a Guia Que Voltou Duas Vezes lembrou, na segunda volta, o que existe no centro, e que decidiu não dizer porque viu que quem soubesse não ia querer mais descer nem ficar. Ela escreveu a coisa no próprio braço e cobriu com pano até morrer, e ninguém ousou levantar o pano.',
      'Os da Borda juram que a Torre do Último Sino cresce um osso por noite, e que os ossos são de quem tentou subir e de quem desceu além da corda. Quando a Torre chegar às nuvens de verdade, dizem, o sino lá em cima vai poder tocar, e os da Borda preferem não estar lá para ouvir.'
    ]
  },

  lim_encosta_ossos: {
    reg: 'limiar', n: 'Encosta dos Ossos',
    centro: [0.556, 0.511],
    resumo: 'A Encosta dos Ossos é a beira norte e leste da cratera, onde fica o Ossário dos que Subiram, uma colina de ossos arrumados com cuidado por alguém que ninguém nunca viu. Os da Borda que moram aqui vivem em abrigos de pedra cujas paredes estão cobertas, do chão ao teto, do que estava escrito nos corpos de quem morreu ali antes, e passam as noites lendo essas paredes como quem lê a história de uma família que não é a sua. A tinta e o carvão, sem os quais ninguém lembra de nada, saem de um único lugar, e quem manda nesse lugar manda em quem lembra. É a parte da Borda onde mais se escreve e onde menos se sabe.',
    senhor: { n: 'Brites Carvão', titulo: 'mestra da tinta', desc: 'Dona dos fornos de carvão e das panelas de tinta da Encosta, as únicas da Borda, que vende a cada morador o que ele precisa para continuar sabendo quem é. Quem não paga não é escrito, e quem não é escrito esquece, e ela diz que não obriga ninguém a nada.' },
    povo: 'os da Borda de cima (leitores de parede e coveiros)',
    fala: 'Falam citando as paredes, como se cada frase tivesse sido escrita por outro antes, e chamam qualquer coisa importante de "escrito". Chamam a tinta de "a lembrança" e a parede de um abrigo de "o avô": "Não tenho lembrança para escrever isso hoje" e "O avô do meu abrigo diz que choveu aqui uma vez."',
    costumes: [
      'Toda noite, antes de dormir, os moradores da Encosta leem em voz alta um trecho da parede do abrigo, deixado por quem morou ali antes, e terminam dizendo "obrigado, avô", sem saber o nome dele.',
      'Os coveiros de borda copiam na parede do abrigo o que estava escrito no corpo de quem morre, letra por letra, antes de enterrar, e não deixam ninguém ajudar, para não errar uma palavra.',
      'Quem não tem como pagar a tinta pede a um vizinho que lhe empreste um pouco da própria lembrança, e o vizinho escreve no braço do outro, com a própria tinta, a coisa mais importante que ele disser.'
    ],
    prato: { n: 'Pássaro de encosta', desc: 'Os pássaros cinzentos que voam baixo sobre a cratera, apanhados com laço e assados inteiros na brasa dos fornos de carvão. Dizem que quem come muito deles começa a sonhar com o centro.' },
    bebida: { n: 'Chá de tinta', desc: 'Chá preto forte feito com a água em que se lavam as panelas de tinta, escuro e amargo, que os leitores de parede tomam para ficar acordados. Mancha os dentes de preto, e os da Encosta riem com os lábios fechados.' },
    santo: { n: 'O Que Arruma', desc: 'Quem quer que seja que arruma, à noite, os ossos do Ossário dos que Subiram, crânios para um lado e mãos em montinhos, e que ninguém nunca viu. Os da Encosta acham que é alguém que esqueceu tudo, menos a arrumação, e pedem a ele que os ossos da família fiquem juntos.', rito: 'Quando um morador da Encosta morre longe e só um osso dele volta, a família o deixa no pé do Ossário com o nome escrito a carvão, e de manhã o osso está no monte certo.' },
    lei: 'Na Encosta dos Ossos, quem apaga o que está escrito numa parede de abrigo é escrito como apagador no rosto, e ninguém mais o lê. Tinta e carvão só se compram da mestra da tinta, e quem faz carvão escondido tem o braço lavado.',
    conflito: 'A mestra da tinta dobrou o preço do carvão depois que os de capuz e sineta compraram dela todo o estoque de uma estação, e metade da Encosta não tem mais com que se escrever. Os moradores começaram a escrever uns nos outros com sangue e com cinza, que saem com água, e a cada chuva alguém acorda sem saber quem é.',
    marcos: [
      { n: 'Pico do Céu Baixo', tipo: 'pico', x: 0.541, y: 0.499, desc: 'O ponto mais alto da borda, onde as nuvens passam tão baixas que se pode tocar nelas, e onde os pássaros cinzentos fazem ninho. Lá de cima se vê o centro da cratera, e ninguém olha muito.' },
      { n: 'Encosta dos Abrigos', tipo: 'vale', x: 0.579, y: 0.504, desc: 'Um vale raso cheio de abrigos de pedra sem porta, cada um com as paredes cobertas de escrita até o teto. À noite, de todos eles sai o murmúrio de gente lendo.' },
      { n: 'Paredes Escritas', tipo: 'ruina_antiga', x: 0.529, y: 0.491, desc: 'Abrigos tão velhos que o teto caiu, mas cujas paredes ainda estão de pé, cobertas de letras de muitas mãos e de línguas que ninguém mais lê. Os leitores de parede vêm copiar o que ainda se entende.' },
      { n: 'Chão Quente', tipo: 'deserto', x: 0.536, y: 0.521, desc: 'Uma faixa de terra nua e morna entre os abrigos e o Ossário, onde não nasce nada e onde os pés descalços sentem um calor que vem de baixo. Os da Borda dormem ali nas noites frias, e acordam esquecendo mais.' }
    ],
    toponimos: {
      prefixos: ['Parede', 'Abrigo', 'Tinta', 'Carvão', 'Osso', 'Avô', 'Escrito'],
      sufixos: [' de Cima', ' da Encosta', ' da Mestra', ' Arrumado', ' do Abrigo', ' de Carvão'],
      nomes: ['Obrigado Avô', 'Parede Cheia', 'Lembrança Emprestada da Encosta', 'Casal dos Leitores', 'Tinta Dobrada', 'Sítio da Mestra da Tinta', 'Monte das Mãos', 'Teto Caído', 'Braço Lavado', 'Letra de Outro', 'Ninho Baixo', 'Dente Preto', 'Murmúrio', 'Osso no Pé', 'Forno de Tinta', 'Nuvem na Mão', 'Escrito no Rosto', 'Chuva Que Apaga', 'Cinza no Braço', 'Laço de Pássaro', 'Avô Sem Nome', 'Coveiro Copista', 'Abrigo Sem Porta', 'Língua da Parede']
    },
    estrada: [
      'Uma colina de ossos arrumados com cuidado aparece na encosta, crânios de um lado e mãos em montinhos do outro.',
      'De dentro de um abrigo de pedra vem o murmúrio de alguém lendo a parede em voz alta.',
      'As nuvens passam tão baixas que roçam o alto da encosta.',
      'Um forno de carvão solta fumaça preta, e uma fila de gente espera diante dele com moedas e trocas.',
      'Pássaros cinzentos voam baixo sobre a cratera, sem fazer barulho.',
      'Um homem lava o braço numa poça e chora ao ver as palavras saírem.',
      'Paredes de abrigos sem teto estão cobertas de letras de muitas mãos.',
      'Um coveiro copia, letra por letra, o que está escrito no braço de um morto.',
      'O chão está morno sob as botas, e os pensamentos ficam lentos.',
      'Uma mulher escreve no braço da vizinha com a própria tinta, e as duas riem baixinho.',
      'Alguém deixou um osso no pé do Ossário, com um nome escrito a carvão.'
    ],
    pequenas: [
      'Um morador cita a parede do abrigo dele como se fosse um avô sábio e não sabe dizer quem a escreveu.',
      'A mestra da tinta oferece ao grupo carvão bom a preço dobrado e diz que é para o bem de todos.',
      'Uma menina pede ao grupo que leia para ela a parede do abrigo, porque ela ainda não aprendeu.',
      'Um homem escreve no braço com sangue, depois da chuva, e pergunta se alguém lembra o nome dele.',
      'Um coveiro pede silêncio absoluto enquanto copia um morto, e o grupo espera.',
      'Dois leitores discutem o sentido de uma frase da parede como se fosse uma lei antiga.',
      'Uma velha empresta tinta a um vizinho e escreve no braço dele, a pedido, o nome da filha morta.',
      'Um de capuz cinzento compra uma carga inteira de carvão e paga em ouro sem contar.',
      'Uma família deixa um osso no pé do Ossário à noite e volta de manhã para ver em que monte ele está.',
      'Um menino come um pássaro cinzento assado e conta, no dia seguinte, que sonhou com o centro.',
      'Um homem mostra ao grupo a palavra apagador escrita no rosto e pede que eles não o leiam.'
    ],
    lendas: [
      'Dizem que O Que Arruma é o primeiro dos que tentaram subir a Torre, que voltou sem lembrar de nada e só sabe fazer uma coisa, arrumar os que vieram depois dele. Os da Encosta deixam comida no pé do Ossário, e de manhã ela está arrumada também, mas não comida.',
      'Conta-se que, se todas as paredes da Encosta forem lidas em voz alta na ordem certa, numa só noite, elas contam uma história inteira, a de alguém que morou na Encosta muito tempo atrás e escreveu a primeira palavra numa parede. Ninguém sabe a ordem, e os leitores de parede brigam por ela há gerações.',
      'Os da Borda juram que a tinta da mestra é feita com a seiva escura que escorre das bordas nas noites de lua cheia, e que por isso o que se escreve com ela não sai nunca, nem depois da morte. Os coveiros dizem que os mortos escritos com essa tinta continuam lendo o próprio braço na cova.'
    ]
  },

  lim_encosta_esquecidos: {
    reg: 'limiar', n: 'Encosta dos Esquecidos',
    centro: [0.556, 0.569],
    resumo: 'A Encosta dos Esquecidos é a beira sul e leste da cratera, onde fica o Acampamento dos Esquecidos, barracas de peregrinos que vieram de longe com um motivo forte e esqueceram qual era, e o Campo dos Sinos Enterrados, centenas de sinos sem badalo enterrados até a boca. Os esquecidos cozinham, remendam e cantam canções sem letra, e perguntam a quem chega se por acaso alguém sabe o nome deles, e vivem de dever a uma única estalagem, a Lugar Nenhum. As dívidas, como tudo na Borda, são escritas no braço de quem deve, e quem não lembra de ter contraído uma dívida paga assim mesmo, porque está escrito. Nos dias em que o chão treme, os sinos soam todos ao mesmo tempo, uma nota só, e o acampamento inteiro para e chora sem saber por quê.',
    senhor: { n: 'Dona Ninguém', titulo: 'estalajadeira', desc: 'A dona da estalagem Lugar Nenhum, que dá cama, comida e um nome emprestado a cada esquecido que chega e escreve no braço dele, com tinta que não sai, quanto ele passou a lhe dever. Ninguém sabe quanto tempo faz que ela está ali, nem se ela mesma lembra de onde veio, e ela não deixa ninguém ler o braço dela.' },
    povo: 'os esquecidos (peregrinos que ficaram)',
    fala: 'Falam com uma cortesia vaga e doce, de quem não sabe com quem está falando, e repetem o que os outros dizem para ver se lembram depois. Chamam a dívida escrita de "a conta do braço" e o motivo esquecido da viagem de "o porquê": "Desculpe, o senhor sabe o meu porquê?" e "Não posso ir, tenho conta no braço com a Dona."',
    costumes: [
      'Os esquecidos penduram nas barracas, num varal, os cordões de nós de quem já morreu ali, e quem não tem cordão próprio escolhe um do varal e tenta adivinhar o que cada nó guardava.',
      'Toda noite, em volta da fogueira do acampamento, alguém canta uma canção sem letra que todos sabem a melodia, e cada um completa com as palavras que acha que eram, e ninguém completa igual.',
      'Quando chega um peregrino novo, os esquecidos se juntam em volta dele e perguntam, um por um, se ele sabe o nome deles, e agradecem com um abraço mesmo quando a resposta é não.'
    ],
    prato: { n: 'Panela da Dona', desc: 'Um ensopado grosso de raízes de fora e do que os peregrinos trazem, servido na Lugar Nenhum toda noite, e escrito no braço de quem come. É bom, é quente e é caro, e ninguém lembra quanto já comeu.' },
    bebida: { n: 'Aguardente sem nome', desc: 'Aguardente forte destilada pela Dona com os grãos que os peregrinos deixam nas pedras, servida em copinhos sem marca. Quem bebe dois esquece o que bebeu, e o terceiro é escrito no braço em dobro.' },
    santo: { n: 'O Peregrino Que Lembrou o Porquê', desc: 'Um esquecido que, conta-se, acordou um dia lembrando por que tinha vindo, desmontou a barraca e foi embora sem dizer a ninguém o motivo, e nunca mais voltou. Os esquecidos pedem a ele que o próprio porquê volte um dia, nem que seja só para ir embora.', rito: 'Quando um esquecido vai embora do acampamento, os outros desamarram um nó do próprio cordão e o dão a ele, para que leve um pouco de cada um e não chegue em lugar nenhum de mãos vazias.' },
    lei: 'Na Encosta dos Esquecidos, a dívida escrita no braço se paga em trabalho, e quem tenta ir embora devendo é trazido de volta pelos outros, que também devem. Quem cava no Campo dos Sinos Enterrados ou tira um sino da terra é expulso a pedradas, e quem toca um sino é expulso antes de terminar a nota.',
    conflito: 'Os de capuz cinzento começaram a pagar a Dona Ninguém para lhes ceder esquecidos que cavem no Campo dos Sinos Enterrados, e os esquecidos cavam sem saber o que estão fazendo, porque está escrito no braço. Os da Borda querem expulsar os cavadores a pedradas, mas os cavadores são os esquecidos que eles mesmos acolheram.',
    marcos: [
      { n: 'Varal dos Cordões', tipo: 'vale', x: 0.526, y: 0.579, desc: 'Um vale raso atrás do acampamento, cruzado por varais de corda onde pendem os cordões de nós dos que morreram ali. Quando venta, os nós batem uns nos outros como contas de reza.' },
      { n: 'Encosta do Bronze', tipo: 'serra', x: 0.581, y: 0.579, desc: 'A encosta acima do Campo dos Sinos Enterrados, de terra esverdeada pelo bronze, onde nada cresce e o chão tine sob os pés. Os de capuz cinzento acampam no alto.' },
      { n: 'Pedra da Lei', tipo: 'ruina_antiga', x: 0.551, y: 0.591, desc: 'A pedra grande da entrada da Borda, onde está escrita a lei que cada morador copia no braço ao chegar, em letras de muitas mãos e muitas épocas. As letras mais antigas estão gastas até quase sumir.' },
      { n: 'Fenda do Tremor', tipo: 'desfiladeiro', x: 0.595, y: 0.565, desc: 'Uma fenda estreita no chão ao leste dos sinos, de onde vem o tremor que os faz soar, e de onde sai um vento morno que cheira a metal. Os esquecidos não chegam perto, e não sabem por quê.' },
      { n: 'Campo do Orvalho', tipo: 'deserto', x: 0.566, y: 0.596, desc: 'Uma planície de terra nua onde os esquecidos estendem panos à noite para recolher a água de orvalho, a única água limpa da Borda. De madrugada, o campo parece coberto de lençóis.' }
    ],
    toponimos: {
      prefixos: ['Barraca', 'Varal', 'Sino', 'Conta', 'Porquê', 'Orvalho', 'Bronze'],
      sufixos: [' da Dona', ' de Ninguém', ' Enterrado', ' do Braço', ' dos Esquecidos', ' Sem Letra'],
      nomes: ['Conta do Braço', 'Porquê Perdido', 'Canção Sem Letra', 'Casal dos Esquecidos', 'Varal dos Nós', 'Sítio da Estalajadeira', 'Sino Sem Badalo', 'Nota Só', 'Abraço do Não', 'Nome Emprestado da Dona', 'Panela Cheia', 'Copinho Sem Marca', 'Lençol de Orvalho', 'Chão Que Tine', 'Barraca Remendada', 'Nó Dado', 'Fogueira das Palavras', 'Vento de Metal', 'Pedra das Muitas Mãos', 'Boca na Terra', 'Ida Sem Volta', 'Peregrino Novo', 'Lugar Algum', 'Cavador Sem Saber']
    },
    estrada: [
      'Barracas remendadas se espalham pela encosta, e gente sorridente acena para o grupo.',
      'Centenas de sinos de bronze aparecem enterrados até a boca na terra quente.',
      'Uma canção sem letra vem da fogueira do acampamento, e cada voz canta palavras diferentes.',
      'Varais cheios de cordões de nós balançam ao vento e batem como contas.',
      'Um homem de rosto gentil pergunta ao grupo se alguém sabe o nome dele.',
      'O chão treme de leve, e os sinos soam todos juntos, uma nota só, baixinho.',
      'Esquecidos cavam a terra em volta dos sinos, com pás novas e olhos vazios.',
      'Panos brancos estendidos no chão recolhem orvalho de madrugada.',
      'Uma pedra enorme na entrada tem letras de muitas mãos, umas por cima das outras.',
      'Um de capuz cinzento observa os cavadores do alto da encosta, sem tirar as mãos das mangas.',
      'De uma fenda no chão sai um vento morno com cheiro de metal.'
    ],
    pequenas: [
      'Uma esquecida pergunta ao grupo, com toda a educação, se por acaso eles sabem o porquê dela.',
      'A Dona Ninguém oferece cama e sopa ao grupo e já pega a tinta para escrever no braço.',
      'Um homem mostra ao grupo a conta do braço e jura que não lembra de ter comido tanto.',
      'Um esquecido escolhe um cordão no varal e tenta adivinhar o que cada nó guardava.',
      'Uma mulher cava em volta de um sino e, quando o grupo pergunta, lê no braço que é o trabalho dela.',
      'Um velho diz ao grupo que vai embora amanhã, como diz todo dia há anos.',
      'Os esquecidos abraçam um peregrino novo, um por um, depois que ele diz que não sabe o nome de ninguém.',
      'Um menino esquecido, sem lembrar de mãe nenhuma, pergunta ao grupo se eles são a família dele.',
      'Um cavador sente o chão tremer, larga a pá e chora sem saber por quê.',
      'Uma esquecida desamarra um nó do próprio cordão e o dá a um peregrino que vai embora.',
      'Um de capuz cinzento paga à Dona em moedas que ninguém reconhece e leva três esquecidos para cavar.'
    ],
    lendas: [
      'Dizem que cada sino enterrado no Campo foi trazido de uma cidade que acabou, e que quem ouve a nota que eles soam juntos quando o chão treme lembra, por um instante, o nome de todas essas cidades. Ninguém consegue guardar a lembrança, mas todos choram.',
      'Conta-se que a Dona Ninguém foi a primeira esquecida do acampamento e que escreveu a primeira conta no próprio braço, uma dívida enorme com alguém que ela não lembra, e que trabalha até hoje para pagá-la. Por isso, dizem, ela não deixa ninguém ler o braço dela.',
      'Os esquecidos juram que o porquê de cada um não se perdeu: desceu sozinho para o centro da cratera, como as pegadas, e espera lá embaixo, e que quem descer sem corda vai encontrar o próprio porquê esperando. Os guias de borda dizem que foi assim que muita gente desceu.'
    ]
  },

  /* ======================================================================
     MARÉS CINZENTAS (as comarcas ficam nas ilhas: TERRENO.ilhas)
     ====================================================================== */
  mar_sinos_mudos: {
    reg: 'mares_cinzentas', n: 'Mar dos Sinos Mudos',
    centro: [0.041, 0.344],
    resumo: 'O Mar dos Sinos Mudos é o norte das Marés Cinzentas, três ilhas frias entre o Cais do Coral, onde ficam as doze barcas brancas do Tributo, e a Ilha dos Sinos Mudos, cujos sinos tiveram o badalo arrancado por medo da Ordem do Último Sino. No meio do caminho fica o Rochedo das Harpias, que cantam com a voz de quem afogaram, e os pescadores passam por ele de ouvidos cheios de cera, remando de memória. Os homens destas ilhas são chamados para remar as barcas brancas na véspera da lua nova e voltam de manhã calados, com as mãos em carne viva, sem contar para onde foram. É o canto mais silencioso de um mar já calado, onde até os sinos aprenderam a não falar.',
    senhor: { n: 'Eirlys Casco-Branco', titulo: 'capitã das barcas', desc: 'Capitã das doze barcas brancas do Tributo, que saem do Cais do Coral sem luz na véspera de cada lua nova e voltam mais leves de manhã. Escolhe os remadores entre os pescadores das três ilhas, e nenhum deles pode recusar duas vezes.' },
    povo: 'nortenhos das Marés (pescadores e remadores do norte)',
    fala: 'Falam quase sem voz, num sussurro rouco de quem passou a vida de ouvido tapado, e leem os lábios uns dos outros melhor do que ouvem. Chamam a véspera da lua nova de "a noite de remo" e a cera dos ouvidos de "a tampa": "Põe a tampa, que estamos chegando nas harpias" e "O meu irmão foi chamado para a noite de remo, volta amanhã."',
    costumes: [
      'Os nortenhos guardam os badalos arrancados dos sinos da ilha enterrados no chão das casas, embaixo da cama dos velhos, e ninguém de fora sabe onde está cada um.',
      'Toda casa tem um pote de cera de abelha trazida do continente, e as crianças aprendem a amassar a tampa dos ouvidos antes de aprender a nadar.',
      'Quando um remador volta da noite de remo, a família lava as mãos dele em água doce e não pergunta nada, e ele dorme um dia inteiro de porta fechada.'
    ],
    prato: { n: 'Mexilhão de rochedo', desc: 'Mexilhões grandes arrancados do pé do Rochedo das Harpias, onde quase ninguém tem coragem de ir, cozidos no vapor de água do mar. São os melhores das Marés e os mais caros, porque quem os tira não ouve nada enquanto tira.' },
    bebida: { n: 'Copo da volta', desc: 'Aguardente de alga servida aos remadores na volta da noite de remo, por conta da capitã, num copo só por homem. Ninguém bebe o copo da volta em outro dia, nem que pague.' },
    santo: { n: 'O Sineiro Calado', desc: 'O último fundidor de sinos da ilha, que, contam, escondeu o menor dos badalos dentro da própria boca no dia em que vieram arrancá-los e nunca mais a abriu para falar, para que pelo menos um sino ainda tivesse voz guardada. Os nortenhos pedem a ele que a Ordem do Último Sino nunca ache os badalos enterrados.', rito: 'Na Noite das Toucas, cada casa desenterra o badalo que guarda, segura-o um instante na mão fechada, sem deixar que encoste em nada, e enterra de novo antes de a vela apagar.' },
    lei: 'No Mar dos Sinos Mudos, quem bate metal em metal depois do pôr do sol vai para a gaiola sobre a água funda, e quem é achado com um badalo inteiro é tratado como servo da Ordem. Remador chamado que não aparece manda o filho mais velho remar no lugar dele.',
    conflito: 'Um de capuz e sineta foi visto na Ilha dos Sinos Mudos perguntando onde estão os badalos arrancados, e a capitã das barcas mandou revirar o chão de todas as casas para achá-los primeiro. Os nortenhos sabem que, se os badalos forem achados, a Ordem vem atrás deles, e se forem entregues, a capitã também.',
    marcos: [
      { n: 'Ninhal Branco', tipo: 'pico', x: 0.047, y: 0.336, desc: 'O alto do Rochedo das Harpias, branco de excremento, onde as harpias fazem ninho e cantam ao entardecer. De baixo se veem os ninhos cheios de coisas que brilham.' },
      { n: 'Rochas da Cera', tipo: 'costa', x: 0.023, y: 0.324, desc: 'As rochas a oeste do rochedo, onde os barcos passam rente com a tripulação de ouvido tapado e onde a água vive cheia de bolinhas de cera perdidas. As crianças as recolhem para vender de novo.' },
      { n: 'Doca das Doze', tipo: 'costa', x: 0.072, y: 0.256, desc: 'A doca de coral negro onde as doze barcas brancas do Tributo ficam amarradas, de casco fundo, à espera da véspera da lua nova. Nenhum pescador amarra o barco perto delas.' },
      { n: 'Baixio do Norte', tipo: 'costa', x: 0.048, y: 0.238, desc: 'Um baixio de areia cinzenta ao norte do cais, onde a maré deixa conchas grandes e restos de corda. Os remadores esperam ali a chamada.' },
      { n: 'Enseada dos Badalos', tipo: 'costa', x: 0.027, y: 0.431, desc: 'A enseada da Ilha dos Sinos Mudos onde dizem que os badalos foram jogados no dia em que os arrancaram, embora todo mundo saiba que não foram. A água ali é funda e quieta.' }
    ],
    toponimos: {
      prefixos: ['Badalo', 'Cera', 'Barca', 'Remo', 'Ninho', 'Tampa', 'Sino'],
      sufixos: [' do Norte', ' Mudo', ' da Capitã', ' de Coral', ' das Harpias', ' Branca'],
      nomes: ['Badalo Enterrado', 'Noite de Remo', 'Tampa de Cera', 'Casal dos Remadores', 'Doze Barcas', 'Sítio das Barcas Brancas', 'Sino Sem Voz', 'Mãos de Remo', 'Ninho Brilhante', 'Cama do Velho', 'Lábio Lido', 'Porta de Um Dia', 'Copo Só da Volta', 'Coral Negro do Norte', 'Rocha Rente', 'Bolinha de Cera', 'Chamada', 'Casco Fundo', 'Vela Sem Luz', 'Volta Leve', 'Sussurro Rouco','Gaiola do Norte', 'Filho no Remo', 'Metal Calado']
    },
    estrada: [
      'Um sino sem badalo balança no alto de uma torre de pedra, sem fazer som nenhum.',
      'Pescadores passam remando em silêncio, com os ouvidos tapados de cera.',
      'Do rochedo branco vem um canto bonito com voz de gente, e ninguém no barco olha para lá.',
      'Doze barcas brancas de casco fundo estão amarradas numa doca de coral negro.',
      'Um homem de mãos enfaixadas dorme sentado na porta de casa, em pleno dia.',
      'Crianças recolhem bolinhas de cera na beira da água e as guardam num pote.',
      'Uma mulher fala com a vizinha só mexendo os lábios, e a vizinha responde do mesmo jeito.',
      'Gente cava o chão de uma casa enquanto guardas do Coral vigiam da porta.',
      'Um vento frio do norte traz cheiro de alga e de breu.',
      'Na véspera da lua nova, as barcas brancas saem do cais sem nenhuma luz acesa.',
      'Uma velha bate de leve com a unha numa panela e para, assustada, antes do segundo toque.'
    ],
    pequenas: [
      'Um pescador pede ao grupo que ponha cera nos ouvidos antes de passar pelo rochedo, e oferece a dele.',
      'Uma mulher lê nos lábios o que o grupo diz e responde num sussurro rouco.',
      'A capitã das barcas escolhe os remadores da lua nova na praça, e os homens olham para o chão.',
      'Um remador volta de manhã de mãos em carne viva e não responde a nenhuma pergunta.',
      'Um menino mostra ao grupo, escondido, um badalo enterrado embaixo da cama do avô.',
      'Um velho diz que lembra do som dos sinos da ilha e cantarola uma nota, baixinho.',
      'Um de capuz cinzento pergunta ao grupo se eles viram algum badalo, com uma sineta no cinto.',
      'Duas irmãs discutem quem vai remar no lugar do pai doente na próxima noite de remo.',
      'Uma família lava as mãos do filho em água doce, devagar, sem dizer uma palavra.',
      'Um pescador jura que ouviu, no meio do canto das harpias, a voz do irmão afogado.',
      'Um guarda do Coral revira o chão de uma casa e não acha nada, e a dona sorri sem querer.'
    ],
    lendas: [
      'Dizem que, se todos os badalos enterrados nas casas da ilha forem desenterrados na mesma noite e postos de volta nos sinos, os sinos vão tocar sozinhos, e que o toque vai ser ouvido do outro lado do Véu. Os nortenhos não sabem se isso seria bom, e por isso ninguém tenta.',
      'Conta-se que as harpias do rochedo eram mulheres das ilhas que esperaram demais os maridos na praia e acabaram aprendendo a voz de quem o mar levou. Elas cantam para chamar os afogados de volta, e quem escuta sem cera vai atrás, achando que é chamado.',
      'Os nortenhos juram que as barcas brancas não voltam mais leves só do que levaram, e que, nas manhãs depois da lua nova, a capitã conta os remadores duas vezes e uma das contas dá um a mais. Ninguém sabe quem é o que sobra, e ele desembarca com os outros.'
    ]
  },

  mar_ilhas_pedras: {
    reg: 'mares_cinzentas', n: 'Ilhas das Pedras',
    centro: [0.079, 0.559],
    resumo: 'As Ilhas das Pedras são o meio das Marés Cinzentas, em volta da Ilha do Farol, cujo farol nunca acende por ordem da Imperatriz, da ilhota onde os canteiros talham as pedras furadas do Tributo e da ilha de galpões onde os afogados que o mar devolve são salgados em barris. Toda a vida das três ilhas gira em torno da lua nova: os canteiros talham, os faroleiros guardam a chave da luz apagada e as famílias vêm de barco bater na tampa dos barris dos seus mortos no aniversário deles. O sal vem de Sahrim por contrabando e as pedras vêm da ilhota, cada uma com o peso certo para não deixar subir. É uma terra de trabalho exato e de olhos baixos, onde ninguém erra o peso de nada.',
    senhor: { n: 'Ifan Chave-Fria', titulo: 'faroleiro-mor', desc: 'Guarda da chave do farol que nunca acende e, por isso, senhor das três ilhas em nome da Imperatriz, porque a casa dele é a única com vista para todas. É ele quem tira a sorte da lua nova nas três ilhas, e nunca teve de tirar o seixo preto para a própria família, porque não tem família.' },
    povo: 'ilhéus das pedras (canteiros, faroleiros e salgadores)',
    fala: 'Falam medindo as palavras como os canteiros medem pedra, sem sobra, e dão o peso de tudo, até do tempo. Chamam a pedra do Tributo de "a medida" e o barril de um morto de "a casa de sal": "Essa medida está leve, refaz" e "Amanhã é dia de bater na casa de sal da minha avó."',
    costumes: [
      'Os canteiros da ilhota não têm filhos, por escolha de todos eles, e no dia em que um canteiro novo chega os velhos lhe dão um cinzel e perguntam se ele tem certeza.',
      'No aniversário de um morto salgado, a família vem de barco à Ilha dos Salgadores, bate três vezes na tampa do barril dele e conta em voz alta as novidades da casa, as boas primeiro.',
      'Os faroleiros sobem toda noite ao alto do farol apagado e passam a noite olhando o mar escuro, para que, se um barco se perder, alguém pelo menos saiba que ele passou.'
    ],
    prato: { n: 'Peixe de barril', desc: 'Peixe salgado no mesmo sal contrabandeado de Sahrim que salga os mortos, guardado em barris menores e servido com pão de alga. Os ilhéus não acham isso estranho, e os de fora acham.' },
    bebida: { n: 'Chá de farol', desc: 'Chá forte e muito doce servido aos faroleiros no alto do farol apagado, em canecas de lata que passam a noite em cima de um tijolo quente. É o único calor da noite inteira lá em cima.' },
    santo: { n: 'A Pedra Que Boiou', desc: 'Uma pedra do Tributo que, contam, voltou à praia na manhã seguinte a uma lua nova, boiando como cortiça, com a corda desamarrada e vazia, e ninguém soube dizer o que aconteceu com quem ia nela. Os canteiros a guardam numa caixa de madeira e pedem a ela que um dia todas as pedras boiem.', rito: 'Todo canteiro, ao terminar uma pedra, faz dentro do furo um risco pequeno que ninguém vê, para que a pedra saiba que foi feita contra a vontade de quem a fez.' },
    lei: 'Nas Ilhas das Pedras, canteiro que erra o peso de uma pedra para menos vai ao mar à moda das ilhas, e quem acende o farol paga ao Véu. Barril de salgado não se abre, e quem abre um salga os outros pelo resto da vida.',
    conflito: 'O sal de Sahrim parou de chegar porque os contrabandistas foram presos no caminho, e os barris da Ilha dos Salgadores começaram a bater por dentro. O faroleiro-mor quer queimar os barris na praia, e as famílias que vêm conversar com eles no aniversário juram que antes vão salgá-los com as próprias mãos e o sal da própria mesa.',
    marcos: [
      { n: 'Praia da Espera', tipo: 'costa', x: 0.069, y: 0.554, desc: 'A praia da Ilha do Farol onde as pedras furadas ficam enfileiradas à espera da próxima lua nova, cada uma com a corda já passada no furo. Ninguém senta nelas.' },
      { n: 'Ponta do Farol Cego', tipo: 'costa', x: 0.121, y: 0.565, desc: 'A ponta leste da ilha, onde o farol apagado se ergue sobre as rochas e o mar bate de noite sem luz nenhuma. Os barcos que se perdem costumam bater ali.' },
      { n: 'Talho dos Canteiros', tipo: 'serra', x: 0.039, y: 0.604, desc: 'O morro de rocha cinza da ilhota, cortado em degraus pelos canteiros, onde se ouve o cinzel o dia inteiro. Cada degrau é uma geração de pedras.' },
      { n: 'Praia dos Barris', tipo: 'costa', x: 0.014, y: 0.509, desc: 'A praia oeste da Ilha dos Salgadores, onde os barris novos esperam o sal e os velhos esperam o aniversário. Na maré alta, alguns boiam.' }
    ],
    toponimos: {
      prefixos: ['Pedra', 'Medida', 'Barril', 'Cinzel', 'Chave', 'Farol', 'Furo'],
      sufixos: [' de Sal', ' Cego', ' do Canteiro', ' das Ilhas', ' Pesada', ' do Meio'],
      nomes: ['Medida Certa', 'Casa de Sal', 'Chave Fria', 'Casal dos Canteiros', 'Cinzel Novo', 'Sítio do Faroleiro', 'Três Batidas na Tampa', 'Corda no Furo', 'Degrau Velho', 'Farol Cego', 'Galpão Comprido', 'Nome a Giz', 'Sal de Contrabando', 'Pedra em Fila', 'Risco no Furo', 'Caneca do Farol', 'Tijolo Quente', 'Noite de Vigia', 'Aniversário de Barril', 'Canteiro Sem Filho', 'Peso Exato', 'Barco Perdido', 'Caixa da Pedra', 'Ilhota Cinza']
    },
    estrada: [
      'Pedras furadas de tamanho igual estão enfileiradas na praia, cada uma com uma corda passada no furo.',
      'O som de cinzel vem do morro da ilhota, sem parar, como um relógio.',
      'Um farol alto e escuro se ergue na ponta da ilha, sem nenhuma luz.',
      'Galpões compridos guardam barris empilhados até o teto, com nomes escritos a giz.',
      'Uma família bate três vezes na tampa de um barril e começa a contar novidades.',
      'Um canteiro pesa uma pedra numa balança de ferro e a devolve para talhar mais.',
      'Barcos de contrabandistas passam ao largo, de vela baixa, carregados de sacos de sal.',
      'No alto do farol apagado, uma silhueta olha o mar a noite inteira.',
      'Um cheiro forte de sal e de peixe salgado vem dos galpões.',
      'Uma velha escreve de novo, com giz, um nome que a umidade apagou de um barril.',
      'Na maré alta, um barril boia perto da praia e alguém vai buscá-lo de barco.'
    ],
    pequenas: [
      'Um canteiro sem filhos mostra ao grupo como se mede o peso de uma pedra e muda de assunto.',
      'Uma família conta ao barril da avó que a neta saiu do pote este ano.',
      'O faroleiro-mor tira a sorte da lua nova e lê o resultado sem levantar os olhos.',
      'Um faroleiro pede ao grupo que suba com ele no farol apagado para ter companhia.',
      'Uma salgadora reclama que o sal acabou e que um barril bateu por dentro de madrugada.',
      'Um contrabandista oferece ao grupo sal de Sahrim por um preço que dá medo.',
      'Um canteiro novo recebe o cinzel e responde aos velhos que tem certeza, sem ter.',
      'Duas mulheres discutem de quem é o barril sem nome que a maré trouxe.',
      'Um menino desenha a lápis o farol aceso num pedaço de madeira e o esconde da mãe.',
      'Uma velha guarda numa caixa a pedra que boiou e só a mostra a quem perdeu alguém.',
      'Um homem pergunta ao grupo se no continente existe farol que acende.'
    ],
    lendas: [
      'Dizem que o farol da Ilha do Farol acendeu uma vez, numa lua nova, e que naquela noite nenhuma barca do Tributo achou o caminho de volta ao cais. A Imperatriz mandou apagá-lo para sempre, e os faroleiros juram que a chave dele não é de ferro, é de outra coisa.',
      'Conta-se que os canteiros não têm filhos porque o primeiro deles talhou a primeira pedra do Tributo com o peso exato da própria filha, e que cada canteiro desde então sente, ao terminar uma pedra, o peso de uma criança que não é dele.',
      'Os ilhéus juram que os barris da Ilha dos Salgadores escutam as novidades que as famílias contam, e que no dia em que o sal acabar de vez os mortos vão sair dos barris para ver com os próprios olhos o que mudou. Por isso contam primeiro as coisas boas.'
    ]
  },

  mar_ilhas_viuvas: {
    reg: 'mares_cinzentas', n: 'Ilhas das Viúvas',
    centro: [0.059, 0.734],
    resumo: 'As Ilhas das Viúvas são o sudoeste das Marés Cinzentas, três ilhas pobres e próximas: a Ilha das Viúvas, onde só ficaram mulheres, a Ilha das Algas, de gente que planta alga em cordas na água rasa, e entre elas o Recife dos Afogados, um coral que cresceu sobre os navios afundados e tem forma de dedos. As viúvas pescam, salgam e consertam as redes de barcos que não voltam, os algueiros vivem do que cresce nas cordas, e todos pagam ao Coral em peixe seco e em alga o que mal têm. Não há homem velho nestas ilhas, e quase não há homem novo. É a terra mais trabalhadora das Marés, e a única que cobra o dobro dos navios do Coral quando eles param para comprar.',
    senhor: { n: 'Rhodri Escama', titulo: 'coletor do Coral', desc: 'Coletor da Imperatriz nas três ilhas, que pesa o peixe seco das viúvas e a alga dos algueiros e leva a parte do Coral, e um pouco mais para ele. Vive num barco ancorado entre as ilhas, porque nenhuma delas o deixa dormir em terra.' },
    povo: 'viúvas e algueiros (os do sudoeste)',
    fala: 'As viúvas falam alto e depressa, interrompendo umas às outras, porque não há mais ninguém para mandar calar, e chamam qualquer homem de passagem de "moço", seja qual for a idade. Chamam o recife de "a mão" e o coletor de "a balança": "Não pesca perto da mão, que ela segura a rede" e "Esconde o peixe bom, que a balança vem amanhã."',
    costumes: [
      'As viúvas mantêm em cada casa a rede do marido consertada e pronta, pendurada na parede, e a consertam de novo toda vez que um fio apodrece, há anos.',
      'Os algueiros amarram nas estacas das cordas de alga uma fita para cada pessoa da ilha que o mar levou, e a alga que cresce perto de uma fita é colhida por último.',
      'Quando um navio do Coral para nas ilhas para comprar peixe, as viúvas sobem o preço para o dobro todas juntas, sem combinar, e o capitão paga porque nenhuma delas vende pelo preço velho.'
    ],
    prato: { n: 'Sopa de rede', desc: 'Caldo de peixe miúdo e alga cozido num caldeirão comum da ilha, onde cada viúva joga o que pescou de pequeno demais para vender. Come quem chegar, e ninguém conta quem trouxe mais.' },
    bebida: { n: 'Chá de alga', desc: 'Infusão escura de alga seca e casca de laranja do continente, servida quente nas casas das viúvas, salgada e amarga. Dizem que acalma quem passou a noite inteira esperando no cais.' },
    santo: { n: 'A Que Esperou de Pé', desc: 'Uma viúva que, dizem, esperou o marido de pé no cais da ilha, dia e noite, até virar uma pedra cinzenta com forma de gente, que ainda está lá, gasta pela maré. As viúvas pedem a ela paciência e, de vez em quando, um barco que volte.', rito: 'Toda viúva nova passa a primeira noite de viuvez de pé ao lado da pedra do cais, e as outras ficam de pé com ela até o sol nascer, sem dizer nada.' },
    lei: 'Nas Ilhas das Viúvas, quem rouba de uma viúva vai ao mar no bote sem remos, e a bolsa dele fica para as outras. Peixe que o coletor não pesou não se vende a navio, e quem vende escondido perde o barco para o Coral.',
    conflito: 'O coral do Recife dos Afogados cresceu este ano na direção das cordas da Ilha das Algas e já prende os barcos que passam, e os algueiros dizem que a mão está procurando alguém. O coletor do Coral quer que as viúvas paguem o dobro para compensar a alga perdida, e as viúvas responderam que já pagam o dobro de tudo.',
    marcos: [
      { n: 'Enseada das Redes', tipo: 'costa', x: 0.027, y: 0.662, desc: 'A enseada da Ilha das Viúvas onde as redes ficam estendidas em varas para secar, tantas que de longe parecem uma neblina presa na praia. As mulheres remendam ali sentadas na areia.' },
      { n: 'Morro das Viúvas', tipo: 'pico', x: 0.053, y: 0.682, desc: 'O alto da Ilha das Viúvas, de onde as mulheres vigiam o horizonte esperando velas que não vêm. No topo há uma fileira de pedras, uma por marido.' },
      { n: 'Coral dos Dedos', tipo: 'costa', x: 0.042, y: 0.746, desc: 'A borda oeste do recife, onde o coral se ergue da água em galhos finos e retorcidos, como dedos abertos. Os barcos passam longe.' },
      { n: 'Baixio do Recife', tipo: 'costa', x: 0.087, y: 0.728, desc: 'O canal raso entre o recife e a Ilha das Algas, cheio de destroços cobertos de coral, onde só se passa na maré alta e remando devagar.' },
      { n: 'Cordas de Alga', tipo: 'costa', x: 0.105, y: 0.725, desc: 'As plantações de alga da ilha, cordas esticadas entre estacas na água rasa, cheias de fitas desbotadas. Na maré baixa, parecem varais de roupa.' }
    ],
    toponimos: {
      prefixos: ['Rede', 'Alga', 'Fita', 'Estaca', 'Viúva', 'Cais', 'Escama'],
      sufixos: [' do Sudoeste', ' Remendada', ' das Viúvas', ' da Mão', ' de Alga', ' do Coletor'],
      nomes: ['Rede na Parede', 'Fita Desbotada', 'Moço de Passagem', 'Casal das Redes', 'Preço Dobrado', 'Sítio do Coletor', 'Caldeirão Comum', 'Pedra de Pé', 'Neblina de Rede', 'Corda de Alga', 'Barco Sem Volta', 'Fileira dos Maridos', 'A Mão', 'Escama Pesada', 'Varal na Água', 'Peixe Miúdo', 'Noite no Cais', 'Laranja do Continente', 'Algueiro Velho', 'Dedos Abertos', 'Barco Ancorado', 'Colheita Por Último', 'Ilha Sem Homem', 'Fio Apodrecido']
    },
    estrada: [
      'Redes estendidas em varas cobrem a praia inteira, como uma neblina presa no chão.',
      'Mulheres remendam redes sentadas na areia, conversando alto e todas ao mesmo tempo.',
      'Galhos de coral em forma de dedos saem da água a oeste, e os barcos passam longe.',
      'Cordas de alga esticadas entre estacas balançam na água rasa, cheias de fitas.',
      'Uma pedra cinzenta com forma de gente está de pé no fim do cais.',
      'Um barco ancorado entre as ilhas tem uma balança de ferro pendurada na proa.',
      'No alto do morro, uma fileira de pedras olha para o mar.',
      'Uma viúva grita "moço" para um homem do grupo e pede ajuda para puxar um barco.',
      'Algueiros colhem alga com água pela cintura, cantando baixo.',
      'Um cheiro de peixe seco, de alga e de laranja vem das casas.',
      'Um navio do Coral para ao largo, e as mulheres correm para esconder o peixe bom.'
    ],
    pequenas: [
      'Uma viúva conserta a rede do marido morto há dez anos e diz que é para quando ele voltar.',
      'O coletor do Coral pesa o peixe de uma velha e tira um a mais, achando que ela não viu.',
      'Uma algueira amarra uma fita nova numa estaca e não diz para quem é.',
      'Três viúvas cobram do grupo o dobro por um peixe seco e riem quando eles pagam.',
      'Uma menina pergunta ao grupo se é verdade que no continente há homens velhos.',
      'Um barco fica preso no coral do recife e os algueiros vão soltá-lo, rezando.',
      'Uma viúva nova passa a noite de pé ao lado da pedra do cais, cercada pelas outras.',
      'Duas mulheres brigam aos gritos por um lugar na praia para estender a rede, e depois dividem o almoço.',
      'Um algueiro diz que a alga perto da fita do filho cresce mais bonita que as outras.',
      'O coletor pede ao grupo que leve um recado ao Palácio, e as viúvas avisam baixinho para não levar.',
      'Uma velha mostra ao grupo, do alto do morro, a pedra do marido na fileira.'
    ],
    lendas: [
      'Dizem que os dedos do Recife dos Afogados são de verdade, de todos os que o mar levou naquelas águas, e que o coral cresce na direção de quem eles amavam. Os algueiros acham que é por isso que a mão está chegando às cordas.',
      'Conta-se que a pedra do cais vai voltar a ser mulher no dia em que o barco do marido entrar na enseada, e que ela vai descer do cais e ajudar a puxá-lo como se nada tivesse acontecido. As viúvas deixam sempre um lugar vazio na corda de puxar barco.',
      'As viúvas juram que, numa noite de lua cheia, todas as redes da ilha se mexeram sozinhas nas paredes, ao mesmo tempo, como se alguém estivesse puxando do outro lado. Desde então, nenhuma rede é pendurada com o nó apertado.'
    ]
  },

  mar_aguas_palacio: {
    reg: 'mares_cinzentas', n: 'Águas do Palácio',
    centro: [0.134, 0.874],
    resumo: 'As Águas do Palácio são o coração das Marés Cinzentas, a ilha do Palácio Afogado, de coral negro e meio submerso, onde Morwenna governa sentada num trono com água até o pescoço, e as águas rasas em volta dela. À vista do palácio fica o Mercado das Jangadas, onde se vende tudo o que o mar devolve, madeira, anéis, roupas boas e às vezes um afogado que ainda fala, e ao norte, num rochedo sem nome, o Farol de Ossos acende toda noite uma luz verde para os afogados acharem o caminho de casa. Os moradores destas águas vivem de servir o palácio e de comprar e vender no mercado, e aprenderam a não olhar para a água por tempo demais. Aqui o Tributo não é notícia que chega de longe: é o barulho da maré entrando nos salões.',
    senhor: { n: 'Bronwen Maré-Alta', titulo: 'camareira da maré', desc: 'Camareira do Palácio Afogado, que decide quem entra para pedir audiência à Imperatriz e quem espera na maré, e que vende a licença das jangadas do mercado. Dizem que ela já não sente frio na água e que fala com a Imperatriz sem abrir a boca.' },
    povo: 'os do Palácio (servos da maré e jangadeiros)',
    fala: 'Falam com uma reverência baixa, como quem está sempre dentro de um salão, e medem o tempo pela maré e não pelo sol. Chamam a Imperatriz de "a Senhora da Água" e o afogado que ainda fala de "o que responde": "Volta na maré seca, que agora a Senhora da Água não recebe" e "Tem um que responde na jangada do velho, mas é caro."',
    costumes: [
      'Os servos do Palácio entram nos salões alagados com água até o peito e nunca olham para baixo, porque o que passa entre as pernas deles na maré cheia não é peixe.',
      'No Mercado das Jangadas, toda venda de coisa achada no mar termina com o comprador jogando uma escama de volta na água, para pagar ao mar a parte dele.',
      'Os jangadeiros nunca dormem em terra, e quando um deles morre a jangada dele é solta à deriva, com a lanterna acesa, na direção do Farol de Ossos.'
    ],
    prato: { n: 'Ostra do palácio', desc: 'Ostras grandes e negras que crescem nas paredes de coral do Palácio Afogado, colhidas pelos servos na maré baixa e vendidas no mercado. São as melhores das Marés, e ninguém come uma sem pensar de que paredes ela saiu.' },
    bebida: { n: 'Água de maré seca', desc: 'Água de chuva recolhida nos telhados do palácio na maré seca e servida em conchas grandes a quem espera audiência. Diz-se que tem gosto de sal mesmo assim.' },
    santo: { n: 'O Jangadeiro da Lanterna', desc: 'Um jangadeiro que, contam, comprou no mercado um afogado que ainda falava só para lhe fazer uma pergunta sobre o próprio filho, e que, ouvida a resposta, soltou a jangada rumo ao Farol de Ossos com o afogado e foi junto. Os jangadeiros pedem a ele que as perguntas feitas aos afogados tenham resposta boa.', rito: 'Quando alguém compra uma pergunta a um afogado no mercado, os jangadeiros acendem uma lanterna verde na jangada até o fim da conversa, e depois a apagam com água do mar.' },
    lei: 'Nas Águas do Palácio, quem fala alto dentro dos salões alagados espera audiência por uma lua inteira com água até o pescoço. Quem vende no mercado sem a licença da camareira tem a jangada desamarrada das outras e empurrada para o mar aberto.',
    conflito: 'Apareceu no Mercado das Jangadas um afogado que responde perguntas sobre o próprio Palácio Afogado, e a camareira da maré quer comprá-lo e calá-lo antes que alguém pergunte o que não deve. Os jangadeiros o escondem de jangada em jangada, porque nunca um afogado rendeu tanto e porque têm medo do que ele sabe.',
    marcos: [
      { n: 'Salões Alagados', tipo: 'ruina_antiga', x: 0.145, y: 0.861, desc: 'A ala norte do Palácio Afogado, desabada há muito tempo, onde a maré entra e sai pelos salões de coral negro como se respirasse. Nas noites de maré cheia, as janelas ficam debaixo da água e acesas.' },
      { n: 'Rochedo Sem Nome', tipo: 'ilha', x: 0.123, y: 0.828, desc: 'O rochedo nu onde fica o Farol de Ossos, de pedra escura e sem nenhuma planta, cercado de água verde à noite. Os pescadores fazem a volta larga.' },
      { n: 'Baixio das Jangadas', tipo: 'costa', x: 0.113, y: 0.893, desc: 'O baixio de areia onde o Mercado das Jangadas fica ancorado, raso o bastante para que as jangadas nunca afundem de vez. Na maré seca, dá para andar de jangada em jangada sem molhar os pés.' },
      { n: 'Coral Negro', tipo: 'costa', x: 0.169, y: 0.909, desc: 'A costa sul da ilha do palácio, de coral negro e afiado que corta cascos e mãos, onde os servos colhem as ostras na maré baixa.' }
    ],
    toponimos: {
      prefixos: ['Maré', 'Jangada', 'Salão', 'Lanterna', 'Ostra', 'Trono', 'Concha'],
      sufixos: [' Alta', ' do Palácio', ' Verde', ' da Senhora', ' de Coral Negro', ' da Camareira'],
      nomes: ['Maré Seca', 'O Que Responde', 'Lanterna Verde', 'Casal dos Jangadeiros', 'Escama de Volta', 'Sítio da Camareira', 'Salão Alagado', 'Água até o Peito', 'Concha de Espera', 'Jangada Solta', 'Ostra Negra', 'Audiência Adiada', 'Senhora da Água', 'Licença do Mercado', 'Janela Debaixo da Água', 'Volta Larga do Farol', 'Pergunta Comprada', 'Anel do Fundo', 'Jangada do Velho', 'Maré Que Respira', 'Telhado de Chuva', 'Servo Calado', 'Corda de Jangada', 'Lua de Espera']
    },
    estrada: [
      'Um palácio de coral negro sai da água pela metade, e a maré entra pelas janelas.',
      'Jangadas amarradas umas às outras formam um mercado inteiro sobre o mar.',
      'Ao norte, num rochedo, um farol de ossos acende uma luz verde e fria.',
      'Servos com água até o peito atravessam um salão alagado, olhando sempre para a frente.',
      'Um jangadeiro vende anéis, roupas boas e madeira de naufrágio, tudo ainda molhado.',
      'Numa jangada fechada por panos, alguém faz perguntas em voz baixa a alguém que responde devagar.',
      'Uma fila de gente espera audiência sentada nos degraus que descem para a água.',
      'Um comprador joga uma escama na água depois de pagar por um anel.',
      'Uma jangada sem ninguém passa à deriva com uma lanterna acesa, rumo ao norte.',
      'O cheiro de sal, de ostra e de coral molhado não sai da roupa.',
      'De dentro do palácio vem o barulho da maré enchendo os salões, como respiração.'
    ],
    pequenas: [
      'Um servo do palácio pede ao grupo que não olhe para a água dentro dos salões, e não explica.',
      'A camareira da maré informa ao grupo que a audiência vai demorar uma lua, a menos que paguem.',
      'Um jangadeiro oferece ao grupo uma pergunta a um afogado, a preço de ostra.',
      'Uma mãe compra uma pergunta e sai da jangada fechada sem chorar, o que assusta mais.',
      'Um menino mergulha para buscar um anel e volta com uma chave que ninguém reconhece.',
      'Dois jangadeiros discutem quem fica com o afogado que responde nesta noite.',
      'Uma velha vende ostras do palácio e não come nenhuma.',
      'Um homem espera audiência há tantas marés que já sabe o nome de todos os servos.',
      'Uma jangadeira solta a jangada do pai morto com a lanterna acesa e a vê sumir.',
      'Um servo diz ao grupo, muito baixo, que a Senhora da Água às vezes chora, e que a água sobe.',
      'Um comprador esquece de jogar a escama na água e o mercado inteiro para de falar com ele.'
    ],
    lendas: [
      'Dizem que o Farol de Ossos não foi aceso por ninguém dos vivos, e que as costelas de baleia de que ele é feito se juntaram sozinhas numa noite de tempestade, amarradas por cabelo de afogado. Quem rema até ele na lua nova vê na luz verde os rostos de quem ainda não achou o caminho de casa.',
      'Conta-se que o trono do Palácio Afogado já esteve em terra seca, e que a maré começou a subir pelos salões no mesmo dia em que a Imperatriz exigiu o primeiro Tributo. Os servos dizem que, a cada lua nova, a água sobe um dedo, e que ela não se mexe.',
      'Os jangadeiros juram que os afogados que respondem não mentem nunca, mas só respondem a uma pergunta por pessoa a vida inteira, e que quem pergunta a mesma coisa duas vezes recebe a resposta do lado de lá da água. Ninguém que fez isso voltou ao mercado.'
    ]
  },

  mar_recifes_veu: {
    reg: 'mares_cinzentas', n: 'Recifes do Véu',
    centro: [0.034, 0.934],
    resumo: 'Os Recifes do Véu são o extremo sudoeste das Marés Cinzentas, duas ilhas pequenas cercadas de recife: a da Torre de Coral, que não foi construída mas cresceu, onde os sacerdotes do Véu escutam com conchas encostadas nas paredes o que se diz do outro lado, e a do Naufrágio do Rei, um navio de três mastros encalhado com a proa de ouro para cima, onde um rei de quem ninguém lembra o nome ainda dá audiências no porão. Os sacerdotes sabem o nome de todas as crianças que o mar levou e não dizem a ninguém, e as mães atravessam o recife de barco para pedir, todo ano, e voltam sem nada. Os poucos moradores das duas ilhas vivem de servir a Torre e de guiar barcos pelo recife, e são os únicos ilhéus que não entram na sorte da lua nova. Ninguém nas Marés sabe se isso é bênção ou castigo.',
    senhor: { n: 'Cadoc Concha-Funda', titulo: 'escutador-mor', desc: 'Sumo-sacerdote da Torre de Coral, que escuta o Véu com uma concha grande encostada na parede desde menino e que, dizem, já ouve melhor o outro lado que este. Guarda os nomes das crianças levadas num livro de coral que ninguém mais pode ler, e diz que é para o bem das mães.' },
    povo: 'os do Véu (sacerdotes, servos da Torre e guias de recife)',
    fala: 'Falam muito baixo e devagar, inclinando a cabeça como quem escuta outra coisa ao mesmo tempo, e às vezes param no meio da frase e não continuam. Chamam o outro lado de "a parede" e o rei do naufrágio de "o de ouro": "Psiu, a parede está falando" e "O de ouro deu audiência ontem, o recife estava baixo."',
    costumes: [
      'Os servos da Torre encostam o ouvido em qualquer parede antes de falar perto dela, por hábito, e as crianças das duas ilhas brincam de escutar pedras.',
      'As mães das Marés que vêm pedir o nome dos filhos deixam na porta da Torre uma touca bordada sem o nome, para que o sacerdote o borde se quiser, e os sacerdotes as guardam numa sala cheia delas, todas sem nome.',
      'Os guias de recife passam os barcos na maré baixa contando em voz alta os mastros do Naufrágio do Rei, e quem conta quatro em vez de três volta para casa sem desembarcar.'
    ],
    prato: { n: 'Polvo de recife', desc: 'Polvo pescado à mão nos buracos do recife, batido nas pedras e assado em brasa de madeira de naufrágio. Os servos da Torre o comem em silêncio, porque dizem que o polvo também escuta.' },
    bebida: { n: 'Água da Torre', desc: 'Água doce que escorre pelas paredes internas da Torre de Coral, recolhida gota a gota em tigelas e bebida só pelos sacerdotes e pelos guias. Tem um gosto que ninguém consegue descrever, e quem bebe muito sonha com vozes.' },
    santo: { n: 'A Mãe Que Ouviu', desc: 'Uma mãe que, conta-se, atravessou o recife a nado numa noite de lua nova e encostou o ouvido na parede da Torre por fora, sem concha, e ouviu o nome do filho dito por uma voz que não era de sacerdote. Ela voltou para casa sem contar o nome a ninguém, e as mães das Marés pedem a ela um pouco do que ouviu.', rito: 'Uma vez por ano, as mães que perderam filhos para o mar vão de barco até o pé da Torre de Coral e encostam o ouvido na parede por fora, todas juntas, em silêncio, até a maré subir.' },
    lei: 'Nos Recifes do Véu, quem diz em voz alta o nome de uma criança levada pelo mar é calado pela ilha por um ano, e quem rouba uma concha de escuta da Torre vai para a gaiola sobre a água funda. Quem desce ao porão do Naufrágio do Rei fora da maré baixa fica lá, e ninguém vai buscar.',
    conflito: 'As mães das Marés estão chegando à Torre em número cada vez maior para exigir os nomes dos filhos, e uma delas roubou uma concha de escuta e diz ter ouvido o outro lado responder. O escutador-mor quer mandá-la para a gaiola, e os servos da Torre, que também são filhos de alguém, não sabem se vão obedecer.',
    marcos: [
      { n: 'Espinha de Coral', tipo: 'pico', x: 0.028, y: 0.854, desc: 'O cume branco da ilha da Torre, uma crista de coral que cresceu como uma espinha dorsal e ainda cresce um pouco a cada ano. O vento assobia nos furos dela como se falasse.' },
      { n: 'Escolho dos Mastros', tipo: 'costa', x: 0.018, y: 0.938, desc: 'As rochas a oeste do naufrágio, onde a maré deixa à mostra pedaços de mastros e de cordame de outros navios afundados antes do rei. Os guias contam os mastros dali.' },
      { n: 'Recife do Rei', tipo: 'costa', x: 0.042, y: 0.962, desc: 'O recife onde o navio de três mastros encalhou, com a proa de ouro voltada para o céu e o casco aberto na maré baixa. O ouro nunca escurece.' },
      { n: 'Areal da Audiência', tipo: 'costa', x: 0.045, y: 0.945, desc: 'Uma língua de areia que só aparece na maré baixa, ligando a ilha ao porão aberto do Naufrágio do Rei, por onde se vai à audiência. Quando a maré começa a subir, ela some em minutos.' }
    ],
    toponimos: {
      prefixos: ['Concha', 'Parede', 'Touca', 'Mastro', 'Recife', 'Polvo', 'Escuta'],
      sufixos: [' do Véu', ' de Ouro', ' da Torre', ' do Rei', ' Sem Nome', ' do Sudoeste'],
      nomes: ['A Parede Fala', 'Touca Sem Nome', 'Concha Grande', 'Casal dos Escutadores', 'Três Mastros', 'Sítio do Escutador', 'Proa de Ouro', 'Livro de Coral', 'Sala das Toucas', 'Maré da Audiência', 'Quarto Mastro', 'Ouvido na Pedra', 'Polvo Que Escuta', 'Gota da Torre', 'Frase Pela Metade', 'O de Ouro', 'Porão Aberto', 'Mãe a Nado', 'Guia de Recife', 'Crista Branca', 'Sorte Sem Seixo', 'Areia de Minutos', 'Rei Sem Nome', 'Cordame Velho']
    },
    estrada: [
      'Uma torre branca de coral se ergue da ilha, sem uma junta, como se tivesse crescido.',
      'Um sacerdote encosta uma concha enorme na parede da Torre e fecha os olhos.',
      'Ao sul, a proa de ouro de um navio encalhado brilha virada para o céu.',
      'Um guia de recife conta mastros em voz alta enquanto o barco passa entre as pedras.',
      'Barcos de mães chegam à Torre um atrás do outro, todos em silêncio.',
      'Toucas bordadas sem nome se acumulam na soleira da porta da Torre.',
      'O vento assobia nos furos do coral como se alguém falasse do outro lado.',
      'Uma língua de areia aparece na maré baixa e leva até o casco aberto do navio.',
      'Crianças encostam o ouvido em pedras da praia e riem do que fingem ouvir.',
      'Um polvo é batido nas pedras do recife por um servo calado.',
      'Uma mulher grita um nome para o mar, e todos na praia se viram de costas para ela.'
    ],
    pequenas: [
      'Um servo da Torre para no meio da frase, inclina a cabeça e não termina o que dizia.',
      'Uma mãe pede ao grupo que leve uma touca até a porta da Torre por ela, porque não tem coragem.',
      'O escutador-mor diz ao grupo que sabe o nome que eles procuram e que não vai dizer.',
      'Um guia de recife conta quatro mastros, empalidece e manda o barco dar meia-volta.',
      'Uma menina da ilha pergunta ao grupo se no continente as paredes também falam.',
      'Um homem volta do porão do Naufrágio do Rei com uma moeda de ouro e sem lembrar da audiência.',
      'Duas mães encostam o ouvido na parede da Torre por fora e uma delas sorri de repente.',
      'Um sacerdote jovem confessa ao grupo que não ouve nada na concha há meses.',
      'Uma velha guia diz que o rei do naufrágio já lhe deu audiência três vezes e que sempre pergunta o mesmo.',
      'Um servo da Torre pergunta ao grupo, baixinho, se a mãe dele ainda está viva no continente.',
      'A mulher que roubou a concha de escuta pede ao grupo que a esconda até a maré baixa.'
    ],
    lendas: [
      'Dizem que a Torre de Coral começou a crescer na primeira noite em que uma criança foi entregue ao mar, e que cresce um pouco a cada lua nova desde então, e que, quando chegar às nuvens, o Véu vai ficar tão fino ali que as mães vão ouvir sem concha. Os sacerdotes podam o alto da Torre em segredo.',
      'Conta-se que o rei do Naufrágio do Rei dá audiência a quem desce ao porão e pergunta a cada um o próprio nome, porque o esqueceu, e que quem lhe disser o nome certo o liberta e ganha o ouro da proa. Muitos já tentaram nomes, e ele agradece a todos, educado, e continua lá.',
      'Os do Véu juram que o livro de coral do escutador-mor escreve sozinho, um nome novo a cada lua nova, e que os sacerdotes não precisam ouvir nada para saber. Dizem também que há no livro nomes de crianças que ainda não nasceram, e que é por isso que ninguém pode lê-lo.'
    ]
  },

  mar_argolas: {
    reg: 'mares_cinzentas', n: 'Mar das Argolas',
    centro: [0.266, 0.941],
    resumo: 'O Mar das Argolas é o sul das Marés Cinzentas, colado à costa de Brumafunda, um rosário de ilhas pequenas que entregam o Tributo no Rochedo da Lua Nova, onde argolas de ferro chumbadas na pedra recebem as flores que as mães deixam entre uma lua e outra. Aqui ficam a Gruta da que Não Devolve, onde vai parar tudo o que se perde no mar, a Ilha dos Cantos, de gente que aprende as canções dos afogados para vender nos portos, e os Cascos, três navios encalhados e presos por correntes que servem de prisão ao Coral. Os ilhéus do sul são pobres, cantores e supersticiosos, e não dizem o nome da gruta nem dentro de casa. Entre uma maré e outra, ouvem-se de longe os presos dos Cascos contando as horas até a água descer.',
    senhor: { n: 'Owain Corrente-Curta', titulo: 'carcereiro dos Cascos', desc: 'Carcereiro dos três navios-prisão e, por isso, senhor das ilhas do sul em nome do Coral, que decide quem vai para os porões e por quantas marés. Vende às famílias dos presos o direito de levar comida aos porões, e quem não pode pagar só sabe do parente pelo que se ouve na maré baixa.' },
    povo: 'sulistas das Marés (cantores e pescadores das ilhas pequenas)',
    fala: 'Falam cantando, num ritmo de maré, e quase toda conversa acaba virando um verso de canção de afogado. Chamam a gruta de "a outra" e a prisão de "os três": "Caiu na água e foi para a outra, não procura mais" e "O meu cunhado está nos três até a lua cheia."',
    costumes: [
      'Os sulistas não procuram nada que caiu no mar, nem anel nem barco, porque dizem que tudo o que cai vai para a outra, e procurar é pedir a ela que leve mais.',
      'Os cantores da Ilha dos Cantos aprendem as canções dos afogados de madrugada, deitados no fundo do barco com o ouvido na madeira, e pagam cada canção aprendida com um dia inteiro de silêncio.',
      'Entre uma lua nova e outra, as mães das ilhas pequenas vão de barco ao Rochedo da Lua Nova deixar flores nas argolas, e quem cruza com uma delas no caminho lhe dá passagem e para de remar até ela passar.'
    ],
    prato: { n: 'Lapa dos Cascos', desc: 'Lapas arrancadas das correntes e dos cascos dos navios-prisão na maré baixa, pelos filhos dos presos, e vendidas no porto a preço de nada. É a comida mais barata do sul, e quem é de fora não sabe de onde vem.' },
    bebida: { n: 'Aguardente de garganta', desc: 'Aguardente de alga que os cantores bebem antes de cantar nos portos, para que a voz não traga água salgada junto. Quem bebe muito canta melhor e acorda com sede de mar.' },
    santo: { n: 'O Cantor Que Calou', desc: 'Um cantor da Ilha dos Cantos que, dizem, aprendeu uma canção dos afogados tão bonita que se recusou a vendê-la e nunca mais cantou nada, para que ninguém a ouvisse em terra. Os sulistas pedem a ele que as canções vendidas não chamem ninguém para o mar.', rito: 'Quando um cantor da ilha morre, os outros cantam junto dele a primeira canção que ele aprendeu e depois ficam calados até a maré seguinte, para que a canção volte para a água.' },
    lei: 'No Mar das Argolas, ninguém mergulha atrás do que caiu na água, e quem tira uma flor das argolas do Rochedo da Lua Nova vai ao mar à moda das ilhas. Preso dos Cascos que se solta da corrente é devolvido pelas próprias ilhas, que pagam pelo que ele fez se não o devolverem.',
    conflito: 'As canções dos afogados que os cantores vendem nos portos começaram a ser cantadas em terra, nas tavernas de Brumafunda, e quem as canta demais anda para o mar de noite. O carcereiro dos Cascos recebeu ordem de prender os cantores, e as ilhas do sul vivem do que eles ganham.',
    marcos: [
      { n: 'Enseada Funda', tipo: 'costa', x: 0.285, y: 0.943, desc: 'Uma enseada estreita ao lado da gruta, de água tão escura e parada que os barcos param sozinhos quando entram. Na maré seca, a areia do fundo brilha de anéis.' },
      { n: 'Banco dos Cascos', tipo: 'costa', x: 0.202, y: 0.976, desc: 'O banco de areia onde os três navios-prisão estão encalhados, presos uns aos outros por correntes grossas. Na maré cheia, só os mastros e as vozes ficam acima da água.' },
      { n: 'Praia dos Cantores', tipo: 'costa', x: 0.251, y: 0.89, desc: 'A praia leste da Ilha dos Cantos, onde os cantores puxam os barcos de madrugada depois de escutar o mar. A areia é cheia de pegadas que vão até a água e voltam.' },
      { n: 'Laje das Flores', tipo: 'costa', x: 0.362, y: 0.982, desc: 'A laje lisa ao pé do Rochedo da Lua Nova, coberta de flores secas que o vento não leva. As argolas de ferro brilham no meio delas como se fossem polidas todos os dias.' }
    ],
    toponimos: {
      prefixos: ['Argola', 'Canção', 'Corrente', 'Flor', 'Laje', 'Lapa', 'Verso'],
      sufixos: [' do Sul', ' de Ferro', ' Seca', ' da Outra', ' dos Três', ' de Afogado'],
      nomes: ['Flor na Argola', 'A Outra', 'Os Três', 'Casal dos Cantores', 'Canção Vendida', 'Sítio do Carcereiro', 'Corrente Grossa', 'Verso de Maré', 'Ouvido na Madeira', 'Dia de Silêncio', 'Anel no Fundo', 'Lapa Barata', 'Sede de Mar', 'Laje das Mães', 'Mãe Que Rema', 'Maré do Pescoço', 'Hora Contada', 'Rosário de Ilhas', 'Taverna do Continente', 'Primeira Canção', 'Ferro Polido', 'Barco Que Para', 'Cunhado Preso', 'Ilha Pequena do Sul']
    },
    estrada: [
      'Ilhas pequenas se enfileiram no mar como contas de um rosário cinzento.',
      'Um rochedo liso tem argolas de ferro chumbadas na pedra, cobertas de flores secas.',
      'Três navios velhos encalhados num banco de areia estão presos uns aos outros por correntes.',
      'Da direção dos navios-prisão vem uma voz contando números em voz alta.',
      'Um cantor deitado no fundo de um barco escuta a madeira com o rosto colado nela.',
      'Uma mulher rema sozinha com um ramo de flores no colo, e os outros barcos param para ela passar.',
      'Na boca de uma gruta escura, a água fica parada como óleo.',
      'Crianças arrancam lapas das correntes dos navios na maré baixa.',
      'Uma canção bonita e triste vem de um barco, e ninguém consegue parar de ouvir.',
      'Um anel brilha na água rasa, e ninguém se abaixa para pegá-lo.',
      'O vento do sul traz cheiro de flor seca, de breu e de mar parado.'
    ],
    pequenas: [
      'Um cantor oferece ao grupo uma canção de afogado e avisa que não se deve cantá-la em terra por muito tempo.',
      'Uma mulher deixa cair um anel na água e não olha para trás.',
      'O carcereiro dos Cascos cobra de uma família o direito de levar pão ao porão do filho.',
      'Uma menina pergunta ao grupo se no continente as pessoas cantam as canções da ilha dela.',
      'Um preso dos Cascos grita da janela de um porão a hora certa, e acerta.',
      'Um cantor passa o dia inteiro em silêncio e responde ao grupo só com gestos.',
      'Uma mãe deixa flores nas argolas do rochedo e conversa com elas um tempo.',
      'Dois pescadores discutem se um barco perdido foi para a outra ou se só afundou.',
      'Um homem de Brumafunda chega procurando o irmão, que saiu de casa cantando e andou para o mar.',
      'Uma velha cantora diz que conhece a canção que o Cantor Que Calou nunca vendeu, e não a canta.',
      'Os filhos de um preso vendem lapas no porto e não dizem de onde elas vêm.'
    ],
    lendas: [
      'Dizem que a Gruta da que Não Devolve não guarda só coisas: guarda tudo o que alguém um dia perdeu no mar, inclusive o que não se pode segurar com a mão, e que quem entra nela encontra, numa prateleira de pedra, a coisa que mais perdeu na vida. Ninguém conta se consegue pegá-la.',
      'Conta-se que o Cantor Que Calou aprendeu a canção que os afogados cantam para a outra, e que, se ela for cantada em terra uma única vez, todos os que estão no fundo vão sair da água para ouvir de perto. Os cantores da ilha acham que ele calou por isso, e que fez bem.',
      'Os sulistas juram que as argolas do Rochedo da Lua Nova nunca enferrujam porque, entre uma lua e outra, alguém de baixo da água as segura por dentro da pedra, esperando. As mães deixam flores para esse alguém também, e não dizem o nome dele.'
    ]
  },

  /* @fim-parte-5 */
});
