/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império da Memória (1/4): o reino, as regiões, as comarcas
   e a Cidade dos Mil Espelhos (a capital: superfície, estratos e bairros).
   Contrato: docs/MUNDO.md §4. Só AMB.registrar e AMB.registrarMuitos; flags com prefixo amb_. */
'use strict';

(() => {
  /* encontros que se repetem nos subsolos da capital */
  const ENC_CISTERNA = [{ p: 2, g: [['srd_escorpiao_gigante', 1]] }, { p: 1, g: [['reflexo', 2]], nv: [5, 10] }, { p: 1, g: [['srd_crocodilo', 2]] }];
  const ENC_GUARDA = [{ p: 2, g: [['l_guarda_tributo', 2]] }, { p: 1, g: [['l_medidores_guarda', 2]], nv: [5, 10] }];

  AMB.registrarMuitos({
    /* ==================================================================
       O MACROAMBIENTE: o reino que arquiva os deuses e pesa os corações
       ================================================================== */
    'reino:memoria': {
      n: 'O Império da Memória',
      chamada: 'Entrar no Império da Memória',
      txt: {
        desc: 'A Casa do Espelho começa onde a areia passa a brilhar. Aqui os deuses não foram mortos nem proibidos: foram arquivados, cada um num frasco com etiqueta, e reza-se a eles com selo e taxa. O Imperador Sem Rosto cobra um ano de lembrança a cada década, e em trezentos anos ninguém levantou a mão contra ele, talvez porque ninguém lembre por quê. Debaixo da areia, dizem os escribas, a barca do sol atravessa doze portas toda noite e volta toda manhã.',
        clima: [
          'Um escrivão sentado na beira da estrada pergunta quantos anos você tem e anota a resposta.',
          'No horizonte, um farol de espelho pisca três vezes curto e uma vez longo.',
          'O vento traz uma areia tão fina que gruda nos cílios como pó de vidro.',
          'Passa uma caravana em silêncio; até os camelos têm o nome bordado na sela.'
        ],
        sentidos: { cheiro: 'linho lavado com areia, tinta de escriba e o doce de resina dos embalsamadores', som: 'frascos tilintando nas cestas das mulas e, longe, o canto grave das dunas', luz: 'branca, de prego: o sol daqui não esquenta, fere' },
        gente: 'Gente de linho branco com o nome bordado na manga esquerda e os olhos contornados de pó preto contra o sol. Cumprimentam com "Sahr te veja" e não olham muito tempo para nada que brilhe.'
      },
      pontos: [
        { id: 'saudacao', t: 'Responder à saudação de um escriba de estrada', txt: '"Que a pena te ache leve." Você responde, e ele anota a sua voz no livro: o tom, o sotaque, a hora. Diz que é para conferir na saída. Não diz saída de onde.' },
        { id: 'deuses', t: 'Perguntar a que deuses se reza nesta terra', txt: 'Ao Tributo, responde uma vendedora de tâmaras, e ri. Depois, mais baixo: Sahr tem festa, Henut tem lágrima, Ibesh tem tinta, e os outros têm frasco. Reza-se com selo. Sem selo, a reza é furto, e o escriba cobra em dobro.' },
        { id: 'cantil', t: 'Deixar um cantil cheio na beira da estrada, como fazem as caravanas', uma: 1, fx: [{ flag: 'amb_mem_cantil' }], txt: 'É para o Vermelho beber e não vir buscar. Um velho de turbante vê o gesto e baixa a cabeça, sério, como quem vê alguém pagar uma dívida que não era dele.' },
        { id: 'dias', t: 'Perguntar ao escriba quantos dias tem o ano', teste: { per: 'historia', cd: 14 }, ok: { txt: 'Trezentos e sessenta, ele diz, depressa demais. Na margem do calendário dele há cinco riscos cobertos com tinta mais escura, e ele vê que você viu. Fecha o livro com as duas mãos.', fx: [{ flag: 'amb_mem_dias' }, { xp: 20 }] }, falha: { txt: 'Trezentos e sessenta, diz o escriba, e pergunta por que alguém perguntaria uma coisa dessas. Anota a pergunta.' } }
      ]
    },

    /* ==================================================================
       AS REGIÕES
       ================================================================== */
    'reg:sahrim': {
      txt: {
        desc: 'Sahrim é o deserto que o vento poliu até virar espelho. As dunas de vidro devolvem o sol com o dobro da força, e os oásis guardam gente que pagou lembrança demais e não sabe mais o caminho de casa. Entre um e outro correm as estradas retas do Império, com uma esfinge de sal de rosto polido a cada légua, e todas levam à Cidade dos Mil Espelhos.',
        clima: [
          'O seu reflexo numa duna polida chega um passo atrasado.',
          'Uma esfinge de sal na beira da estrada tem o rosto liso como água parada.',
          'A areia escorre de uma crista como água de jarro.',
          'Um frasco vazio rola na estrada, sem etiqueta, e ninguém o apanha.'
        ],
        sentidos: { cheiro: 'pedra quente, cardamomo e o suor salgado dos camelos', som: 'o vento cantando nas dunas, grave, como sopro em boca de jarra', luz: 'branca demais ao meio-dia, dourada e comprida no fim da tarde' },
        gente: 'Escribas de lenço listrado, caravaneiros de turbante, polidoras de joelhos nas estradas, Vazios que perguntam o caminho duas vezes. Todo mundo tem um bordado ou uma etiqueta; quem não tem, tem um número.'
      },
      pontos: [
        { id: 'esfinge', t: 'Parar diante de uma esfinge de sal da estrada', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'No rosto polido, por um instante, não aparece você: aparece uma velha rindo numa cozinha que não existe mais. Lembrança paga. Cada esfinge da estrada é um recibo de pedra.' }, falha: { txt: 'Você só vê o próprio rosto, torto na curva do sal. Um guarda de estrada pergunta, educado, se você perdeu alguma coisa.' } },
        { id: 'farol', t: 'Ler os piscares de um farol de espelho no horizonte', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'Três curtas, uma longa, duas curtas. Você não sabe a língua, mas sabe o ritmo: é uma lista. Nomes, talvez. Alguém, em algum lugar do deserto, está sendo chamado.', fx: [{ xp: 20 }] }, falha: { txt: 'O brilho deixa uma mancha verde no olho que só some à tarde.' } }
      ]
    },
    'reg:cinzal': {
      txt: {
        desc: 'O Cinzal é a terra vermelha de Dashar, e há trezentos anos é também a terra de uma cidade que não para de queimar. A cinza cai como neve morna, as dunas são negras, e o céu do lado de Qal-Vitra fica laranja de dia e de noite. Quem vive aqui vive do que o fogo deixou: ouro derretido, vidro, brasas que não apagam e mortos que não deitam.',
        clima: [
          'A cinza assenta nos ombros como a mão de um conhecido.',
          'Um estalo debaixo da bota: vidro fino escondido na areia preta.',
          'No horizonte, a cidade pisca como brasa soprada.',
          'Alguém grita longe, e ninguém por perto vira a cabeça.'
        ],
        sentidos: { cheiro: 'fumaça velha, cabelo chamuscado e, por baixo de tudo, um doce de ouro quente', som: 'o chiado da cinza caindo e um crepitar distante que nunca para', luz: 'laranja e baixa, como forja vista pela fresta da porta' },
        gente: 'Catadores de mãos enfaixadas, que cumprimentam mostrando as mãos e guardam o ouro na boca. Soldados de quatro bandeiras. Monges de vassoura. Ninguém aqui tem a pele inteira, e quem tem é chamado de "pele inteira", que é xingamento.'
      },
      pontos: [
        { id: 'maos', t: 'Responder à saudação dos catadores mostrando as mãos', txt: '"Mãos?" Você mostra as duas. O catador olha, conta os dedos e só então diz "Voltou". Aqui isso é quase um abraço.' },
        { id: 'agua', t: 'Oferecer água do cantil a uma catadora', uma: 1, fx: [{ rep: 'povo', v: 1 }], txt: 'Ela recusa, como manda a cortesia. Depois aceita um gole só, de olhos fechados, e devolve o cantil com as duas mãos. Dividir água é o maior gesto que existe no Cinzal, e ela vai lembrar do seu rosto.' }
      ]
    },

    /* ==================================================================
       AS COMARCAS: o que se sente ao entrar
       ================================================================== */
    'com:sah_termo_espelhos': {
      txt: {
        desc: 'No Termo dos Mil Espelhos até os muros das hortas são polidos. Os canais refletem o céu tão bem que as garças às vezes mergulham na própria imagem. É a terra mais bonita do deserto e a mais calada: cada casa tem a sua hora registrada para chorar, de janelas fechadas.',
        clima: ['Uma janela fecha no meio da tarde, e a rua inteira finge não ouvir.', 'Um polidor lustra um marco de estrada como quem penteia um cavalo.']
      },
      pontos: [{ id: 'hora', t: 'Perguntar a um polidor qual é a hora fechada da casa dele', txt: 'Depois do segundo chá, ele diz, sem levantar os olhos. A mulher dele chora pela mãe; ele, por nada, só para não perder o horário. Se perder, o bairro passa a hora para outra família.' }]
    },
    'com:sah_planalto_azhar': {
      txt: {
        desc: 'O Planalto de Azhar é pedra alta e vento seco, a porta norte do deserto. Aqui se conta em pesos de prata e não se confia em reflexo nenhum. Os mineiros andam com um cordão amarrado no pulso, para que o cordão lembre por eles se a mina levar a lembrança.',
        clima: ['Um comboio de prata passa com guardas sentados em cima da carga.', 'O vento assobia nas fendas como quem chama um cachorro.']
      },
      pontos: [{ id: 'cordao', t: 'Pedir um cordão de pulso a uma mulher de Azhar', uma: 1, txt: 'Ela amarra no seu pulso, com três nós, um cordão de lã crua. "Um para o seu nome, um para a sua casa, um para quem espera você." Não cobra. Diz que cordão vendido não lembra nada.' }]
    },
    'com:sah_costa_farois': {
      txt: {
        desc: 'Na Costa dos Faróis as dunas brancas descem até um mar quente e raso, e as torres de espelho piscam o sol de uma para outra até a capital. Os costeiros aprenderam a falar com a luz e a mentir com ela também. Os faroleiros não lembram de nenhuma mensagem: o esquecimento faz parte do soldo.',
        clima: ['Um piscar no alto de uma torre, e outro, muito longe, responde.', 'Gaivotas brancas pousam na areia branca e somem.']
      },
      pontos: [{ id: 'piscar', t: 'Piscar a luz do sol para uma torre com uma lâmina polida', teste: { per: 'enganacao', cd: 14 }, ok: { txt: 'A torre responde. Você não sabe o que disse, mas o faroleiro de lá também não vai saber amanhã. Um pescador na praia assobia, admirado: poucos de fora acertam o ritmo.' }, falha: { txt: 'A torre fica em silêncio, e depois pisca uma coisa curta e seca que até você entende: pare.' } }]
    },
    'com:sah_terra_frascos': {
      txt: {
        desc: 'Na Terra dos Frascos todo mundo tem uma etiqueta costurada na roupa, e ninguém lembra quando começou. As aldeias vivem de soprar frascos, carregar frascos, limpar estantes e ser catalogadas. A estrada brilha de cacos, e as mulas andam devagar para não quebrar a carga.',
        clima: ['Uma mula carrega duzentos frascos vazios que tilintam como sinos pequenos.', 'Um gnomo de luvas brancas confere uma etiqueta na manga de um lavrador.']
      },
      pontos: [{ id: 'etiqueta', t: 'Ler a etiqueta costurada na manga de um lavrador', txt: 'Número de prateleira, ano, aldeia, e uma palavra: "conforme". Ele não sabe o que quer dizer. Diz que o pai tinha a mesma, e o avô também, e que um dia vai ter alguma coisa escrita do lado.' }]
    },
    'com:sah_brancos_tamar': {
      txt: {
        desc: 'Os Brancos de Tamar são lagoas de sal que se perdem de vista, tão brancas que doem. Quase ninguém aqui enxerga, e todo mundo sabe o caminho. O silêncio é tão grande que se ouve o sal estalar secando.',
        clima: ['Um salineiro cego passa tateando a borda com a vara e cumprimenta você pelo nome errado.', 'O branco do chão sobe para o céu, e o horizonte some.']
      },
      pontos: [{ id: 'olhos', t: 'Andar um trecho de olhos fechados, como os salineiros', teste: { per: 'sobrevivencia', cd: 13 }, ok: { txt: 'O sal range de um jeito na borda e de outro no meio da lagoa. Quando você abre os olhos, está onde queria, e um velho salineiro ri sem dentes: "Agora você viu Tamar."' }, falha: { txt: 'Você pisa numa poça de salmoura até o tornozelo, e o sal queima cada arranhão da perna até a noite.', fx: [{ dano: '1d4', t: 'acido' }] } }]
    },
    'com:sah_velados': {
      txt: {
        desc: 'Na Terra dos Velados todo rosto anda coberto, e qualquer superfície que brilhe é olhada com desconfiança. As famílias cuidam dos Vazios do Oásis como de parentes, e cobrem até a lâmina das facas. Quem chega de rosto nu é recebido com educação e vigiado de longe.',
        clima: ['Uma mulher de véu azul atravessa a estrada sem olhar para você, e mesmo assim você se sente visto.', 'O vento levanta a ponta de um véu e a abaixa de novo, depressa, como mão.']
      },
      pontos: [{ id: 'fivela', t: 'Cobrir com pano a fivela que brilha no seu cinto', txt: 'Um velho de véu cinza vê o gesto e toca a testa com dois dedos. Mais adiante, alguém oferece água sem você pedir.' }]
    },
    'com:sah_terra_numeros': {
      txt: {
        desc: 'A Terra dos Números é a comarca mais pobre do deserto, e a única onde ninguém tem vergonha de dizer o que perdeu. Metade da gente vendeu o nome e atende por Sete, por Doze, por Quarenta e Um. Na borda sul, as Dunas de Vidro brilham como uma cidade de prata deitada.',
        clima: ['Dois carregadores se cumprimentam: "Onze." "Trinta." E riem, como irmãos.', 'Uma placa de cobre com um número pendurada num prego, numa porta sem tabuleta.']
      },
      pontos: [{ id: 'numero', t: 'Perguntar o nome a um carregador', txt: '"Sete", ele diz. "Era Nasr, filho de alguém. Sete é melhor: ninguém cobra dívida de um número, e ninguém espera nada de mim no fim do mês."' }]
    },
    'com:cin_muros_brasa': {
      txt: {
        desc: 'Nos Muros da Brasa a pele esquenta a uma légua da cidade, e o céu é laranja de dia e de noite. Ninguém aqui dorme no escuro, e ninguém consegue dormir direito. O chão é quente o bastante para assar pão numa cova rasa.',
        clima: ['Uma lufada quente vem da cidade como hálito.', 'Brasas miúdas voam com o vento e apagam no ar, como vaga-lumes.']
      },
      pontos: [{ id: 'pao', t: 'Assar pão de chão numa cova rasa, como os carvoeiros', txt: 'Meia hora enterrado, e a massa sai dourada e cheia de cinza. Todo mundo come assim mesmo. Tem gosto de pão e de casa que pegou fogo.' }]
    },
    'com:cin_termo_selos': {
      txt: {
        desc: 'No Termo dos Selos a terra desce de Qal-Vitra até o mar por uma ravina onde escorre ouro, e as turmas de catadores mais ricas do Cinzal não aceitam estranho a um tiro de pedra. Na costa, a praia virou vidro. No portão selado, ainda se ouve bater.',
        clima: ['Um brilho de ouro na ravina, e logo depois o brilho de uma faca.', 'As ondas quebram com barulho de louça.']
      },
      pontos: [{ id: 'escuta', t: 'Ficar parado e escutar na direção do portão', txt: 'Três batidas lentas, uma pausa, duas rápidas. Vem de longe, por baixo do vento, e para. Um catador que passa nem vira a cabeça: "Todo dia. Ela quer sal."' }]
    },
    'com:cin_beira_poco': {
      txt: {
        desc: 'A Beira do Poço é a comarca mais trabalhadora do Cinzal e a mais cansada. Os vidreiros enriquecem, os apagadores carregam baldes que nunca adiantam, e pela estrada passam carroças fechadas a caminho de um fundo onde ninguém morre.',
        clima: ['Uma fila de baldes passa de mão em mão até perder de vista.', 'Uma carroça fechada range na estrada, e de dentro vem uma voz cantando.']
      },
      pontos: [{ id: 'carroca', t: 'Dar passagem a uma carroça fechada', txt: 'Quatro guardas, quatro bandeiras. O cocheiro agradece com a cabeça. Pela fresta da madeira, uma mão aparece e some. Os apagadores param de passar baldes até a carroça sumir, e depois recomeçam.' }]
    },
    'com:cin_cinza_fria': {
      txt: {
        desc: 'Nos Campos da Cinza Fria o vento assenta o pó da cidade, e aqui se vive do que sobrou dos mortos e se reza por eles na mesma tarde. Monges varrem, catadores quebram estátuas de vidro, ourives cunham moeda falsa. Tudo tem cheiro de lareira apagada.',
        clima: ['Um monge passa com uma peneira e cumprimenta a cinza do caminho.', 'Um martelo bate em vidro, longe, e um pedaço de alguém cai.']
      },
      pontos: [{ id: 'peneira', t: 'Ajudar um monge a peneirar uma pitada de cinza', txt: 'Ele separa um ossinho do tamanho de um grão de cevada, enterra numa covinha e pergunta que nome você daria. Você diz um. Ele escreve num caco de telha, com carvão, e agradece como quem recebe um presente.' }]
    },
    'com:cin_costa_nata': {
      txt: {
        desc: 'Na Costa da Nata a cinza cai no mar e forma uma pele cinzenta que nunca afunda. Os barcos são pretos, as redes saem cinzentas, e o comércio daqui não se vê por baixo das lonas. Na ponta do cabo, uma luz vermelha que os navios do Coral têm ordem de não olhar.',
        clima: ['A nata ondula devagar, como lençol em varal.', 'Um barco preto entra no porto sem lanterna.']
      },
      pontos: [{ id: 'pedra', t: 'Jogar uma pedra na nata do mar', txt: 'A pedra não afunda de imediato. Fica um momento em cima da nata, como quem pensa, e depois some sem barulho. Um pescador diz que é assim também com gente.' }]
    },

    /* ==================================================================
       A CIDADE DOS MIL ESPELHOS (capital)
       ================================================================== */
    'lug:mil_espelhos': {
      txt: {
        desc: 'A Cidade dos Mil Espelhos não reflete quem chega. Cada muro, cada coluna, cada placa de prata mostra uma lembrança que alguém pagou: um casamento, uma febre, um velho na cama cercado de rostos borrados. As avenidas são retas, ladeadas de esfinges de sal de rosto polido, e terminam em pilonos de vidro branco que se inclinam um para o outro como dois escribas cochichando. É proibido chorar em público, e os Guardas do Pranto, de túnica cinza, olham os olhos de quem passa.',
        clima: [
          'Na fachada de uma loja, uma lembrança paga: duas mãos dividindo um pão. Ninguém olha.',
          'Uma polidora de joelhos esfrega a calçada com areia e canta sem abrir a boca.',
          'O sol bate num pilono, e a avenida inteira fica branca por um instante.',
          'Um Guarda do Pranto segue com os olhos uma mulher que pisca demais.',
          'Passa uma liteira fechada com o selo do Primeiro Escriba, e a rua abre caminho sem ninguém mandar.'
        ],
        sentidos: { cheiro: 'areia molhada de polimento, resina queimada e o frio metálico da prata', som: 'o chiado das polidoras, frascos tilintando e um silêncio de gente que aprendeu a não suspirar alto', luz: 'luz demais: a cidade devolve o sol de todos os lados, e sombra é coisa que se aluga' },
        gente: 'Escribas de lenço listrado e luvas brancas, polidoras, Guardas Polidas de máscara de prata, mercadores de lembranças. Todos com o nome bordado na manga esquerda. Ninguém pinta nem esculpe rosto humano em lugar público: é a lei do rosto, porque o Imperador não tem.'
      },
      historia: {
        fundacao: 'Os escribas contam que a cidade foi erguida onde Thenef soprou a primeira bolha de vidro, e que por isso todo vidro daqui é um pouco sagrado. A Mil Espelhos de hoje nasceu depois da Subida do Oculto: as casas de barro foram cobertas de prata, os templos viraram repartições, e cada lembrança paga ganhou um muro onde ser vista.',
        ferida: 'O Grande Esquecimento passou por aqui antes de passar por qualquer outro lugar: ruas inteiras esqueceram o próprio nome e foram renomeadas por número. E há trezentos anos a cidade assinou, com os outros três impérios, o fogo de Qal-Vitra; desde então ninguém olha para o sul quando o céu fica laranja.',
        agora: 'A Festa do Tributo enche as praças todo verão, e as filas diante dos espelhos andam em silêncio. As polidoras dizem que os espelhos estão cheios, que começaram a mostrar gente chorando onde não há ninguém, e os Medidores anotam o nome de quem repete o boato.',
        segredo: 'Na Noite dos Nomes nas Paredes, alguém escreve nos muros os nomes que o Arquivo apagou, e de manhã a Guarda raspa. Há trinta anos é a mesma letra, miúda e inclinada para trás, e nenhum Medidor conseguiu achar a mão.',
        quem: [
          { n: 'Nabila Polidora', papel: 'mestra das polidoras da Avenida das Esfinges', quer: 'que as aprendizes aprendam a polir de olhos fechados, como a Polidora Cega da lenda', teme: 'que um espelho a chame pelo nome' },
          { n: 'Tahir de Três Vias', papel: 'copiador de recibos do Tributo no Escritório da Avenida', quer: 'virar Escriba de Três Vias antes de pagar a próxima década', teme: 'esquecer a própria letra e não ser reconhecido pelo próprio livro' },
          { n: 'Sawsan do Canal', papel: 'cambista de lembranças, com selo e sem selo', quer: 'comprar de volta, frasco por frasco, a infância que vendeu aos quinze anos', teme: 'gostar mais de uma infância comprada do que da sua' },
          { n: 'a Guarda Polida sem número', papel: 'Guarda Polida da praça, de máscara de prata', quer: 'cumprir o turno sem que ninguém olhe para a máscara por muito tempo', teme: 'ver, na prata da própria máscara, o rosto que tinha antes' }
        ]
      },
      pontos: [
        { id: 'avenida', t: 'Andar pela Avenida das Esfinges até o pilono maior', txt: 'Uma esfinge de sal a cada vinte passos, de corpo de leão e rosto polido até virar espelho. Em cada rosto, uma lembrança diferente: uma briga, um beijo, uma colheita. No fim, o pilono sobe em duas torres que se inclinam uma para a outra, e no portão do meio um escriba carimba quem passa sem olhar para cima.' },
        { id: 'olhar', t: 'Ficar diante de uma lembrança do muro até os olhos arderem', teste: { sv: 'sab', cd: 13 }, ok: { txt: 'Você engole. A lembrança é de um desconhecido, mas a cozinha, a luz e a mão no ombro são de todo mundo. Um Guarda do Pranto passa, olha os seus olhos secos e segue.' }, falha: { txt: 'Uma lágrima só. O Guarda do Pranto já está do seu lado, de livro aberto: multa de uma lembrança, cobrada no espelho mais próximo. Ele escolhe uma pequena. Você não sabe qual foi, e isso é o pior.', fx: [{ cond: 'esquecido' }] } },
        { id: 'cobrir', t: 'Cobrir com o manto um espelho da rua, em pleno dia', teste: { per: 'furtividade', cd: 15 }, ok: { txt: 'O espelho some debaixo do pano e, por um instante, a rua inteira parece respirar. Duas pessoas param, olham o pano e sorriem sem saber por quê. Quando a Guarda chega, você já é só mais um de linho branco na avenida.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'Uma Guarda Polida segura o seu pulso sem força nenhuma e pergunta o que você tinha a esconder. Desta vez a multa é em prata, e ela agradece.', fx: [{ ouro: -5 }, { rep: 'memoria', v: -1 }] } },
        { id: 'boato', t: 'Perguntar a uma polidora o que os espelhos andam mostrando', txt: '"Gente chorando", ela diz, sem parar de esfregar. "Onde não tem ninguém. Os espelhos estão cheios. Um dia choram todos de uma vez, e não vai ter lembrança no mundo para pagar a multa." E ri. É a primeira risada que você ouve na cidade.' }
      ]
    },

    'lug:mil_espelhos/ceu': {
      n: 'O Avesso do Vidro', variante: 'mitico', chamada: 'Olhar o avesso do céu',
      substitui: ['pontos'],
      txt: {
        desc: 'Visto de Mil Espelhos, o céu não é céu: é o avesso da bolha que Thenef soprou, e as estrelas são lembranças vistas do lado de fora. De dia a cidade reflete tanto sol que o azul fica branco nas bordas, como vidro com a luz atrás. No crepúsculo, do lado do centro do mundo, às vezes o céu fica dourado demais, e os Sacerdotes do Olho sobem aos terraços de pálpebras pintadas para olhar.',
        clima: ['Um gavião branco circula sobre o pilono maior e não pousa.', 'As estrelas acendem todas de uma vez, como frascos numa estante.', 'A lua sobe com um lado mais escuro: o olho que Sahr perdeu.'],
        sentidos: { luz: 'azul gasto de dia; à noite, estrelas demais, perto demais' }
      },
      pontos: [
        { id: 'estrela', t: 'Procurar uma lembrança sua entre as estrelas', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Você acha uma estrela que pisca no ritmo de uma canção que alguém cantava para você. Pode ser coincidência. Os sahrinos dizem que nada no avesso do vidro é coincidência.', fx: [{ cond: 'inspirado' }] }, falha: { txt: 'Todas piscam igual. Por um momento o céu parece mesmo um arquivo, e você, uma etiqueta sem nome.' } },
        { id: 'crepusculo', t: 'Esperar o crepúsculo virado para o centro do mundo', txt: 'O dourado demora e vem forte demais. No terraço ao lado, um Sacerdote do Olho canta três notas iguais de olhos fechados, e os olhos pintados nas pálpebras dele parecem olhar para você. Quando a luz passa, ele desce sem dizer nada.' },
        { id: 'barca', t: 'Acompanhar o sol descendo no poente', txt: 'O sol desce no oeste devagar, como se fosse engolido. Agora começa a viagem da barca pelas doze portas da noite, dizem os escribas, e de manhã Sahr volta vencedor. Um velho no terraço murmura outra versão, a dos textos de sal, e para no meio, como quem morde a língua.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    'lug:mil_espelhos/alto': {
      n: 'O Pilono do Meio-Dia', variante: 'torre', chamada: 'Subir ao pilono maior',
      substitui: ['pontos'],
      txt: {
        desc: 'A escada sobe por dentro da torre trapezoidal, tão inclinada que no topo dá para tocar a torre irmã com a ponta de uma vara. Lá de cima a cidade é um tabuleiro de prata, as avenidas cortando os bairros como réguas, e o Grande Espelho na praça central é um olho aberto para o céu. Nos mastros encaixados na fachada, as bandeiras de linho branco estalam sem cor nenhuma.',
        clima: ['O vento do sul traz cheiro de queimado de muito longe.', 'Um farol pisca no horizonte, e o telhado do Palácio responde.', 'Um bando de íbis passa em linha reta, como uma frase escrita.'],
        sentidos: { som: 'o estalo das bandeiras e, lá embaixo, o rumor de uma cidade que fala baixo' }
      },
      pontos: [
        { id: 'planta', t: 'Desenhar a planta da cidade vista de cima', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'As avenidas não são só retas: formam uma escrita. Do alto, a planta da cidade desenha o sinal de "catalogado", o mesmo das etiquetas do Arquivo. Alguém construiu Mil Espelhos como quem cola uma etiqueta.', fx: [{ xp: 25 }] }, falha: { txt: 'O sol na prata cega você por um instante, e o papel fica cheio de linhas que não levam a lugar nenhum.' } },
        { id: 'sinais', t: 'Observar o guarda que lê os sinais do farol', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Ele lê a luz e empalidece a cada piscar, e depois risca uma linha no reboco. Esta semana já são onze riscos. Quando você pergunta, ele diz que são nomes chamados ao Palácio, e que nenhum voltou para a rua.' }, falha: { txt: 'O guarda pergunta se você é da Guarda Polida. Diante da sua cara, manda você descer.' } },
        { id: 'irma', t: 'Passar para a torre irmã pela vara dos polidores', teste: { per: 'acrobacia', cd: 14 }, ok: { txt: 'Três passos sobre uma vara de ferro, com a avenida inteira lá embaixo. Na torre irmã, alguém riscou com a unha, no reboco, uma pequena porta aberta. Ao lado havia outra coisa, raspada a cinzel até a pedra.', fx: [{ flag: 'amb_mil_porta' }, { xp: 30 }] }, falha: { txt: 'A vara gira. Você se agarra no mastro e fica pendurado tempo bastante para meia avenida olhar para cima.', fx: [{ dano: '1d6', t: 'cont' }] } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },

    'lug:mil_espelhos/interior': {
      n: 'O Reflexo Cansado', variante: 'taverna', chamada: 'Entrar n’O Reflexo Cansado',
      substitui: ['pontos'],
      txt: {
        desc: 'A estalagem fica numa rua de barro caiado que a prata esqueceu, e o dono cobriu todos os espelhos com pano azul. Dentro é escuro, fresco e cheio de gente que tirou as luvas. Bebe-se cerveja grossa de pão por canudo de junco, come-se lentilha com cominho, e ninguém olha para a porta quando ela abre, porque aqui ninguém quer lembrar de ter estado.',
        clima: ['Um escriba de folga deita a cabeça no balcão e chora baixinho, porque aqui ninguém conta.', 'Alguém começa a Canção do Caminho, e a mesa inteira bate na madeira para cobrir o resto.', 'A gata da casa dorme em cima do pano de um espelho, como quem guarda uma porta.'],
        sentidos: { cheiro: 'cerveja de pão, cebola crua e sebo de lamparina', som: 'risos baixos, canudos raspando o fundo dos potes e uma flauta de junco no canto', luz: 'lamparina e a fresta azul dos panos' },
        gente: 'Escribas de folga, polidoras de joelhos esfolados, caravaneiros, e um Medidor que bebe sozinho e paga a rodada de quem não pergunta o ofício dele. O dono, gordo e de voz mansa, diz que o nome da casa é uma piada: o reflexo é que cansou de trabalhar.'
      },
      pontos: [
        { id: 'cerveja', t: 'Beber cerveja de pão pelo canudo de junco', txt: 'Grossa como mingau, azeda no fim e boa. Pela lei antiga, um pote de cada barril é dos mortos. O dono põe o pote na janela, e todo mundo finge não ver que quem bebe é a gata.' },
        { id: 'cancao', t: 'Pedir que alguém cante a Canção do Caminho inteira', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'Uma polidora velha canta de olhos fechados as palavras para cada porteiro da noite. Quando chega na balança, a taverna inteira se cala, e no fim ninguém aplaude: todos batem duas vezes na mesa, como se faz num enterro bom.', fx: [{ xp: 30 }, { flag: 'amb_mil_cancao' }] }, falha: { txt: '"Canção de quê?", diz todo mundo ao mesmo tempo, alto demais. O Medidor do canto levanta os olhos do copo pela primeira vez.' } },
        { id: 'medidor', t: 'Sentar à mesa do Medidor que bebe sozinho', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Ele mede você por hábito: os olhos, a respiração, a mão no copo. Depois diz, sem maldade, que você lembra demais para quem está de passagem, e que devia ter cuidado com os espelhos grandes. Paga a sua cerveja e vai embora.', fx: [{ cond: 'abencoado' }] }, falha: { txt: 'Ele não fala nada. Só olha. Na manhã seguinte, o escrivão da porta já sabe o seu nome.', fx: [{ rep: 'memoria', v: -1 }] } },
        { id: 'rumores', t: 'Ouvir o que se diz entre os potes', acao: 'rumores' },
        { id: 'dormir', t: 'Alugar um quarto de espelho coberto', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },

    'lug:mil_espelhos/subsolo': {
      n: 'As Cisternas Polidas', variante: 'cisterna', chamada: 'Descer às cisternas da cidade',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo das avenidas correm as cisternas da cidade, abóbadas de tijolo forradas de prata velha que perdeu o brilho. A água é escura e parada e reflete a tocha como se refletisse outra tocha, mais longe. Em cada esquina há um nicho com uma estatueta de gata sentada, porque a cisterna é de Tamiu, e as unhas das gatas de verdade riscam as paredes até onde a luz alcança.',
        clima: ['Uma gota cai, e o eco volta duas vezes, como se alguém respondesse.', 'Um par de olhos de gata acende no escuro e apaga.', 'A água se mexe sem vento.'],
        sentidos: { cheiro: 'água parada, prata oxidada e sal', som: 'gotas, e alguma coisa grande se arrastando num canal paralelo', luz: 'só a que se traz, e a água devolve em dobro' }
      },
      pontos: [
        { id: 'grade', t: 'Seguir a água até a cisterna mais funda', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'Depois da última estatueta de gata, a água escoa por uma grade de bronze velho, e do outro lado há degraus de pedra amarela, mais velhos que qualquer prata da cidade. Sobe dali um cheiro de incenso que ninguém acende há muito tempo.', fx: [{ flag: 'amb_mil_templo' }, { xp: 25 }] }, falha: { txt: 'Os canais se repetem, as gatas de pedra se repetem, e a água parada não diz para onde vai. Vocês voltam pelo mesmo eco.' } },
        { id: 'gata', t: 'Deixar uma tâmara no nicho da gata', uma: 1, fx: [{ flag: 'amb_mil_tamiu' }], txt: 'As mães dizem que Tamiu guarda as cisternas contra escorpiões. Mais adiante, no canal, há uma carapaça de escorpião do tamanho de um escudo, vazia e limpa por dentro, como prato lambido.' },
        { id: 'reflexo', t: 'Seguir a tocha que a água reflete', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'O reflexo anda um pouco à frente. Vocês param; ele não. Quando ele vira uma esquina que não existe na parede, vocês entendem que não era reflexo, e recuam a tempo.', fx: [{ xp: 20 }] }, falha: { txt: 'O reflexo para quando vocês param, e sorri quando vocês não sorriem. Atrás dele, a água começa a subir.' } },
        { id: 'quebrar', t: 'Quebrar o reflexo que anda na frente', uma: 1, txt: 'Na água escura, dois de vocês andam um passo à frente dos de verdade, e se viram com o rosto certo e o sorriso errado.', luta: { inim: [['reflexo', 2]], ok: { txt: 'Os reflexos se desfazem em água suja e cacos de luz. A cisterna fica quieta, e a tocha volta a ter uma imagem só.', fx: [{ xp: 40 }] } } },
        { id: 'frascos', t: 'Revirar os frascos que a correnteza trouxe até a grade', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Três frascos sem etiqueta, entalados na grade: lembranças jogadas fora por quem preferiu a cisterna ao Arquivo. Um deles cheira a pão quente. Um cambista do Bazar pagaria bem, e não perguntaria.', fx: [{ ouro: 12 }] }, falha: { txt: 'A grade corta a mão. Um dos frascos se abre, e por um instante você lembra de um casamento que não foi o seu.', fx: [{ dano: '1d4', t: 'cort' }] } }
      ],
      encontros: ENC_CISTERNA,
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },

    /* ---------------------------- os bairros ---------------------------- */
    'lug:mil_espelhos/b:mercado': {
      n: 'O Bazar de Vidro', variante: 'mercado', chamada: 'Andar até o Bazar de Vidro',
      txt: {
        desc: 'O Bazar de Vidro vende tudo o que brilha e muita coisa que não devia estar à venda. Lonas brancas sobre bancas de prata, frascos do tamanho de um dedo deitados em veludo, etiquetas caprichadas: "Colo de mãe", "Primeira chuva", "Mão na testa, noite de febre". Os vendedores falam baixo e cobram alto, e quem compra cheira o frasco atrás de um biombo, porque chorar no bazar dá multa.',
        clima: ['Um vendedor de água grita o preço em goles.', 'Uma senhora regateia um frasco de "riso de irmão" e perde.', 'Um gnomo do Arquivo passa conferindo selos com uma lupa, e as bancas sem selo fecham a lona ao mesmo tempo.'],
        sentidos: { cheiro: 'perfume de lótus para disfarçar o cheiro de vidro quente', som: 'pechincha em voz baixa e o tilintar de mil frascos' },
        gente: 'Mercadores de lembranças, vidreiros com amostras, carregadores de número no pescoço e fiscais do Arquivo com lupa.'
      },
      pontos: [
        { id: 'loja', t: 'Negociar nas bancas do Bazar', loja: 'espelhos' },
        { id: 'biombo', t: 'Cheirar um frasco de amostra atrás do biombo', teste: { sv: 'sab', cd: 12 }, ok: { txt: 'Chuva em telhado de barro, uma voz chamando para o jantar. Você sai do biombo de olhos secos, e o vendedor, desapontado, guarda a amostra.' }, falha: { txt: 'Você chora sem querer, por uma casa que nunca viu. O vendedor sorri, porque quem chora compra. Você não compra, mas paga a multa do biombo.', fx: [{ ouro: -2 }] } },
        { id: 'semselo', t: 'Perguntar baixinho quem vende sem selo', teste: { per: 'persuasao', cd: 14 }, ok: { txt: 'Um vendedor de tâmaras aponta com o queixo uma banca vazia: "Ali, depois que o fiscal passa. Pagamento em prata, nunca em lembrança, e você não me viu." Na manga dele, o bordado do nome foi descosturado e costurado de novo, com outra linha.', fx: [{ flag: 'amb_mil_semselo' }] }, falha: { txt: 'O vendedor ergue a voz para o fiscal ouvir: "Selo? Tudo aqui tem selo, senhor!" O fiscal anota a sua cara.' } }
      ]
    },
    'lug:mil_espelhos/b:mercado/interior': {
      n: 'A Galeria de Avaliação', variante: 'mercado', chamada: 'Entrar na Galeria de Avaliação',
      substitui: ['pontos'],
      txt: {
        desc: 'Uma sala comprida e fresca, com balcões de mármore e lentes de vidro de duna penduradas em braços de bronze. Aqui os avaliadores dizem quanto vale uma lembrança, em prata ou em dias, olhando a névoa do frasco contra a luz. Os bons distinguem uma alegria de uma alegria com medo por baixo.',
        clima: ['Um avaliador ergue um frasco contra a luz e assobia baixo.', 'Uma mulher vende o primeiro beijo e pede recibo.'],
        gente: 'Avaliadores de lente no olho e vendedores com cara de quem ainda não decidiu.'
      },
      pontos: [
        { id: 'vender', t: 'Vender uma lembrança sua por prata', uma: 1, fx: [{ ouro: 30 }, { trevas: 1 }, { cond: 'esquecido' }], txt: 'O avaliador escolhe com cuidado, como quem escolhe fruta, e encosta o frasco na sua têmpora. Fica frio. Depois você sai com a bolsa pesada e uma sensação de quarto vazio, sem saber de que quarto.' },
        { id: 'avaliar', t: 'Pedir que avaliem um frasco achado', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'O avaliador olha, cheira, e devolve: "Isto não é lembrança, é desejo. Vale menos. Mas guarde: um dia o dono vai pagar caro para ter de volta." E não cobra a consulta.' }, falha: { txt: 'Ele cobra a consulta antes de olhar, e diz que não vale nada.', fx: [{ ouro: -1 }] } },
        { id: 'lente', t: 'Olhar o próprio rosto numa lente de avaliador', teste: { per: 'intuicao', cd: 15 }, ok: { txt: 'Pela lente, na beira do seu olho, há uma névoa pequena que se mexe. O avaliador ri: "Todo mundo tem. É o ano que o espelho não leva, dizem as velhas dos oásis. Superstição." E guarda a lente depressa.', fx: [{ xp: 25 }] }, falha: { txt: 'Só um olho enorme e cansado. O avaliador cobra o uso da lente.', fx: [{ ouro: -1 }] } }
      ],
      luz: 'penumbra', perigo: 0, musica: 'cidade'
    },
    'lug:mil_espelhos/b:mercado/subsolo': {
      n: 'Os Porões Frescos', variante: 'porao', chamada: 'Descer aos porões do Bazar',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo das bancas, porões de teto baixo onde os frascos dormem em palha úmida para a névoa não estragar. As prateleiras vão até onde a lamparina não chega, e nem todas têm dono. O ar é frio e doce, e de vez em quando um frasco tilinta sozinho, como quem bate na porta.',
        clima: ['Um frasco tilinta numa prateleira escura.', 'Passos lá em cima, e a poeira cai do teto como farinha.']
      },
      pontos: [
        { id: 'contar', t: 'Contar as prateleiras sem etiqueta', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Uma prateleira inteira de frascos marcados só com um número de cobre, como os que se pendura no pescoço de quem vendeu o nome. Não são lembranças: são nomes, guardados para revenda.', fx: [{ flag: 'amb_mil_porao_nomes' }] }, falha: { txt: 'A lamparina apaga numa corrente fria, e por um tempo vocês tateiam no escuro entre mil coisas que se quebram.' } },
        { id: 'esconder', t: 'Esconder-se atrás das prateleiras e esperar', txt: 'Dois homens descem com uma caixa e falam de uma remessa para "baixo, pelo corredor que não existe". Um deles tem as pálpebras pintadas de ouro. O outro tosse para o primeiro não cantarolar.' },
        { id: 'luta', t: 'Enfrentar quem guarda o porão de noite', uma: 1, txt: 'Os guardas do porão não são do Bazar: são de quem compra o que o Bazar não pode vender. Quatro, de faca curta, e o chefe deles tem a manga descosturada.', luta: { inim: [['bandido', 3], ['capitao_bandido', 1]], ok: { txt: 'Na bolsa do chefe, um rolo de nomes vendidos e umas moedas. Os nomes vocês podem queimar ou devolver; as moedas ninguém vai reclamar.', fx: [{ ouro: 15 }, { flag: 'amb_mil_porao_limpo' }] } } }
      ],
      encontros: [{ p: 2, g: [['bandido', 3]] }, { p: 1, g: [['srd_enxame_insetos', 2]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },

    'lug:mil_espelhos/b:templos': {
      n: 'A Avenida das Repartições', variante: 'templos', chamada: 'Andar até a Avenida das Repartições',
      txt: {
        desc: 'Aqui os templos antigos viraram repartições. Passa-se pelo pilono, atravessa-se um pátio aberto onde se forma a fila, e entra-se na sala de colunas, uma floresta de feixes de papiro de vidro fosco. No fundo, onde antes ficava a estátua do deus, há um balcão de escriba e uma prateleira de frascos com o nome do deus na etiqueta. Reza-se ali, com selo, e a prece fica guardada num frasco menor.',
        clima: ['Um escriba carimba uma reza e entrega o recibo sem olhar para quem rezou.', 'Uma viúva pede, em voz baixa, uma reza para Henut, e paga o dobro para ninguém ouvir.', 'Os Sacerdotes do Olho passam de olhos fechados, mostrando os olhos pintados.'],
        sentidos: { cheiro: 'tinta, cera de selo e incenso barato', som: 'carimbos, e um murmúrio de reza que cabe dentro de um frasco' },
        gente: 'Escribas de reza, viúvas, caravaneiros que pedem estrada boa a Dashar sem dizer o nome, e os Sacerdotes do Olho, os únicos que ainda vestem pele de leopardo de contas de vidro.'
      },
      pontos: [
        { id: 'templo', t: 'Rezar com selo no balcão de um deus', acao: 'templo' },
        { id: 'selo', t: 'Pagar a taxa e rezar a Ashet, a Pena Justa', uma: 1, fx: [{ ouro: -2 }, { cond: 'abencoado' }], txt: 'O escriba pergunta o assunto, anota, cobra, e põe a sua prece num frasco do tamanho de um dedal. Na etiqueta escreve: "Ashet, equilíbrio, um pedido". Você sai mais leve, e não sabe se é a reza ou a bolsa.' },
        { id: 'semselo', t: 'Rezar sem selo, só com a boca, diante da prateleira', teste: { per: 'religiao', cd: 15 }, ok: { txt: 'Você reza baixo, sem frasco. Um dos frascos da prateleira, o de Henut, embaça por dentro, como vidro em que alguém respira. O escriba não vê. Uma viúva atrás de você vê, e chora sem fazer barulho.', fx: [{ xp: 30 }] }, falha: { txt: 'O escriba levanta os olhos: reza sem selo é furto do Tributo. Paga-se em dobro, e em público.', fx: [{ ouro: -4 }, { rep: 'memoria', v: -1 }] } }
      ]
    },
    'lug:mil_espelhos/b:templos/interior': {
      n: 'A Sala de Colunas de Henut', variante: 'nave', chamada: 'Entrar na sala de colunas',
      substitui: ['pontos'],
      txt: {
        desc: 'A sala de colunas da antiga casa de Henut, a Viúva do Trono, tem o teto alto no meio e baixo nas pontas, e a luz entra por grades lá em cima e cai em faixas no chão. As colunas são de vidro fosco em forma de papiro, e algumas ainda têm, na altura da cabeça, asas abertas que alguém esqueceu de polir. A estátua da deusa teve o rosto polido até virar espelho, como todas.',
        clima: ['Uma faixa de luz anda devagar pelo chão, como ponteiro.', 'Alguém deixou um fio de cabelo amarrado numa coluna.'],
        sentidos: { luz: 'faixas de sol pelas grades do alto e escuro entre elas' }
      },
      pontos: [
        { id: 'cabelo', t: 'Ler os fios de cabelo amarrados nas colunas', txt: 'São das viúvas. Henut costurou o marido com o próprio cabelo, e cada fio amarrado aqui é um pedido para que alguém perdido volte inteiro. Há milhares, de todas as cores, e nenhum escriba tem coragem de cobrar taxa de cabelo.' },
        { id: 'lamento', t: 'Cantarolar o Lamento da Viúva, a canção proibida', teste: { per: 'atuacao', cd: 15 }, ok: { txt: 'Você mal sabe a melodia, mas a sala sabe: as colunas devolvem a canção mais grave, e duas viúvas no fundo cantam junto, sem abrir a boca. O escriba da porta se levanta, olha e se senta de novo, de costas.', fx: [{ rep: 'povo', v: 1 }, { cond: 'inspirado' }] }, falha: { txt: 'Você erra o tom, e o eco erra junto. Um Sacerdote do Olho para na porta e espera você terminar.' } },
        { id: 'estatua', t: 'Olhar o rosto polido da estátua', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'No espelho do rosto da deusa não aparece você. Aparece uma mulher de joelhos na areia, juntando alguma coisa, de costas. Ela para, como quem sente que está sendo vista, e a imagem some.', fx: [{ xp: 25 }] }, falha: { txt: 'Você vê o próprio rosto no lugar do rosto da deusa e sente uma vergonha que não sabe explicar.', fx: [{ cond: 'amedrontado' }] } }
      ],
      luz: 'penumbra', perigo: 0, musica: 'templo'
    },
    'lug:mil_espelhos/b:templos/alto': {
      n: 'O Terraço do Olho', variante: 'telhado', chamada: 'Subir ao terraço dos Sacerdotes do Olho',
      substitui: ['pontos'],
      txt: {
        desc: 'No alto da repartição de Sahr, um terraço de lajes brancas onde os Sacerdotes do Olho olham o sol. Há marcas no chão onde eles se sentam, gastas de séculos, e uma bacia de água escura para descansar os olhos. Daqui se vê a barca dourada de Sahr guardada sob um toldo, esperando o dia da festa.',
        clima: ['Um sacerdote senta de frente para o sol e não pisca.', 'A barca dourada brilha sob o toldo como um peixe preso.']
      },
      pontos: [
        { id: 'sol', t: 'Sentar ao lado de um sacerdote e olhar o sol', teste: { sv: 'con', cd: 14 }, ok: { txt: 'Você aguenta mais do que esperava. O sacerdote não olha para você, mas diz: "Sahr vê por nós. Um dia vai ver tudo de uma vez." Ele sorri de um jeito que você não gosta.' }, falha: { txt: 'O branco entra pelos olhos e não sai. Você passa a tarde vendo um disco com um prego no meio em tudo o que olha.', fx: [{ cond: 'cego' }] } },
        { id: 'barca', t: 'Espiar debaixo do toldo da barca dourada', teste: { per: 'furtividade', cd: 14 }, ok: { txt: 'A barca é de madeira dourada sobre trenós, e no meio, preso por cintas, vai o frasco com o nome de Sahr. A etiqueta é a única do Arquivo escrita em letra de ouro. Ao lado, alguém pintou, pequenino, um olho aberto sobre uma pálpebra fechada.', fx: [{ flag: 'amb_mil_barca' }] }, falha: { txt: 'Um sacerdote, de olhos fechados, diz o seu nome sem virar a cabeça. Você não tinha dito o seu nome a ninguém.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },

    'lug:mil_espelhos/b:nobre': {
      n: 'A Margem dos Nomes Bordados', variante: 'nobre', chamada: 'Andar até a Margem dos Nomes Bordados',
      txt: {
        desc: 'A Margem é o bairro dos Senhores de Termo e dos escribas grandes, casas de pátio largo com cisternas de mármore e tabuletas de prata ao lado da porta, com os nomes de quem mora ali gravados fundo. Aqui as mangas são bordadas até o cotovelo: um nome para cada geração que ainda se lembra. As ruas têm toldos, e a sombra é paga por mês.',
        clima: ['Um criado varre a sombra da porta, porque a sombra também suja.', 'Uma liteira para, ninguém desce, e a liteira segue.'],
        gente: 'Senhores de Termo, escribas de três vias, criados de nome alugado e Guardas Polidas de folga, que aqui tiram a máscara dentro de casa.'
      },
      pontos: [
        { id: 'tabuleta', t: 'Ler as tabuletas de nomes das portas', teste: { per: 'historia', cd: 13 }, ok: { txt: 'Numa tabuleta antiga, a linha do avô foi raspada e regravada com outro nome, de outra família. A casa foi comprada inteira, nomes e tudo. Os vizinhos ainda cumprimentam o dono pelo nome do antigo.', fx: [{ xp: 20 }] }, falha: { txt: 'Um criado sai e pergunta, sem descer o degrau, se você procura alguém. Diante da sua resposta, fecha a porta devagar.' } },
        { id: 'sombra', t: 'Pagar uma hora de sombra debaixo de um toldo', fx: [{ ouro: -1 }, { cura: '1d4' }], txt: 'Um cobrador de toldo anota a hora numa tabuinha. A sombra é fresca, o banco é de mármore, e uma mulher de manga bordada até o ombro senta ao lado e reclama do preço da água como se você fosse da família.' },
        { id: 'criado', t: 'Perguntar a um criado de nome alugado de quem é o nome dele', txt: '"Do senhor, enquanto eu servir." Ele mostra a manga: o bordado é de linha boa, com o nome da casa. "Quando eu sair, devolvo. Dizem que o meu primeiro nome era bonito. Não sei, que não me lembro dele."' }
      ]
    },
    'lug:mil_espelhos/b:nobre/interior': {
      n: 'O Banquete das Três Vias', variante: 'salao', chamada: 'Entrar no salão de um Senhor de Termo',
      substitui: ['pontos'],
      acesso: { teste: { per: 'enganacao', cd: 14 }, fechado: 'O porteiro confere as mangas de quem entra e não acha o seu nome em lugar nenhum. Sem convite, ou sem um bom motivo, o banquete fica do outro lado da cortina.' },
      txt: {
        desc: 'Um salão de colunas com mesas baixas e almofadas de linho, onde um Senhor de Termo recebe os escribas grandes. A comida é boa e a conversa é melhor: no fim do jantar serve-se, em copinhos de vidro, uma lembrança alheia de sobremesa, e os convidados comentam o sabor. Ninguém aqui come com a mão esquerda, que é a da manga do nome.',
        clima: ['Um convidado prova uma lembrança e diz que já teve melhores.', 'Uma harpista toca de costas para a mesa.'],
        gente: 'Senhores de Termo, Escribas de Três Vias, uma Medidora convidada de honra e criados que não lembram de nada do que ouvem, por contrato.'
      },
      pontos: [
        { id: 'sobremesa', t: 'Provar a lembrança servida de sobremesa', teste: { sv: 'sab', cd: 13 }, ok: { txt: 'Um verão de alguém, numa beira de canal, com os pés na água. Você deixa o copinho na mesa com cuidado, e a Medidora repara que você não pediu outro.' }, falha: { txt: 'Você prova, e por uma hora é outra pessoa à mesa, rindo de piadas que não entende. Quando volta, todos aplaudem educadamente.', fx: [{ cond: 'esquecido' }] } },
        { id: 'ouvir', t: 'Prestar atenção na conversa dos escribas grandes', teste: { per: 'intuicao', cd: 15 }, ok: { txt: 'Falam de cotas: tantos anos de lembrança por comarca, como quem fala de grão. E de uma comarca que este ano pagou completo demais, e isso é suspeito. Ninguém diz Qasr, e todos pensam.', fx: [{ xp: 30 }, { descobre: 'm2_qasr' }] }, falha: { txt: 'As conversas mudam de assunto quando você chega perto, sempre para o preço da água.' } },
        { id: 'harpa', t: 'Pedir à harpista uma canção do Cinzal', txt: 'Ela vira a cabeça, pela primeira vez, e toca três notas de um canto de catador. A mesa para de mastigar. O Senhor de Termo ri, alto, e manda tocar outra coisa. Ela obedece, mas olha para você até o fim.' },
        { id: 'sair', t: 'Agradecer e sair antes da segunda sobremesa', txt: 'O porteiro devolve a sua capa e diz, baixo, que foi sábio. Na segunda sobremesa, os convidados é que servem.' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'palacio'
    },
    'lug:mil_espelhos/b:nobre/alto': {
      n: 'Os Terraços de Sombra Alugada', variante: 'telhado', chamada: 'Subir aos terraços da Margem',
      substitui: ['pontos'],
      txt: {
        desc: 'Os terraços da Margem são jardins de vasos com tamareiras anãs e lonas esticadas em varas de bronze. Daqui os ricos olham a cidade de cima sem serem olhados, e há um terraço só para isso, com uma luneta virada para o Palácio. À noite, os espelhos das casas são virados para a parede, e o bairro inteiro fica escuro como uma boca fechada.',
        clima: ['Uma lona estala, e um criado corre para amarrar a ponta.', 'De terraço em terraço, alguém passa um bilhete enrolado num caniço.']
      },
      pontos: [
        { id: 'luneta', t: 'Olhar o Palácio pela luneta', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'Janelas de prata e uma só de vidro escuro, no alto, onde a luz nunca acende. Na varanda, uma moça de caderno no peito anota alguma coisa, levanta os olhos e parece olhar direto para a luneta.' }, falha: { txt: 'A luneta mostra só o brilho. Você fica com um círculo branco no olho até a noite.' } },
        { id: 'bilhete', t: 'Interceptar um bilhete passado de terraço em terraço', teste: { per: 'prestidigitacao', cd: 14 }, ok: { txt: '"A hora fechada da casa de Termo mudou para depois do jantar. Que ninguém chore antes." Uma intriga pequena, de casa grande. Você devolve o caniço, e alguém agradece com uma moeda.', fx: [{ ouro: 6 }] }, falha: { txt: 'O caniço cai na rua. Lá embaixo, um Guarda do Pranto o apanha e lê.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },

    'lug:mil_espelhos/b:cortico': {
      n: 'O Bairro dos Polidores', variante: 'cortico', chamada: 'Andar até o Bairro dos Polidores',
      txt: {
        desc: 'Atrás das avenidas de vidro ficam as casas baixas de tijolo de quem passa o dia esfregando a cidade para ela brilhar. Aqui não há prata: há pano molhado, baldes de areia fina e joelhos esfolados. As portas ficam abertas, as gatas dormem nos degraus, e à noite o bairro inteiro janta junto na rua, porque assim a lamparina rende.',
        clima: ['Uma fila de polidoras volta do turno cantando o refrão de uma canção sem palavras.', 'Uma panela grande passa de casa em casa, e cada casa põe uma coisa dentro.', 'Alguém ri alto, e depois tapa a boca por hábito.'],
        sentidos: { cheiro: 'lentilha, alho e areia molhada', som: 'conversa de porta em porta e baldes batendo' },
        gente: 'Polidoras e polidores, carregadores de número, aprendizes de vidreiro e velhas que contam a vida dos vizinhos em voz alta para ninguém esquecer.'
      },
      pontos: [
        { id: 'jantar', t: 'Aceitar um lugar no jantar da rua', fx: [{ cura: '1d6' }], txt: 'Lentilha com cominho, pão de areia e cebola crua. Uma velha pergunta o seu nome e repete três vezes, para guardar. No fim, todos batem a colher na tigela duas vezes, que é como se agradece à cozinheira e aos mortos dela.' },
        { id: 'polir', t: 'Ajudar uma polidora a terminar o turno', teste: { atr: 'con', cd: 12 }, ok: { txt: 'Duas horas de joelhos, areia, pano e espelho. Quando acaba, a polidora mostra como se pole sem se olhar: um olho fechado, sempre o mesmo. "Senão ele leva", diz. E paga você com metade do pão dela.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'Na primeira hora o espelho mostra uma lembrança de alguém, e você para de polir para olhar. A polidora puxa o seu queixo: "Não olha. Pole."' } },
        { id: 'velha', t: 'Ouvir uma velha recitar a vida dos vizinhos', txt: '"A da porta verde perdeu dois anos no Tributo, os da paixão, e casou de novo com o mesmo marido. O da esquina não lembra a mãe, então a mãe dele é a rua inteira." Ela recita como quem reza, e ninguém interrompe, porque um dia vão precisar que alguém lembre deles.' }
      ]
    },
    'lug:mil_espelhos/b:cortico/interior': {
      n: 'A Cozinha das Polidoras', variante: 'taverna', chamada: 'Entrar na cozinha comum',
      substitui: ['pontos'],
      txt: {
        desc: 'Uma casa sem paredes internas onde o bairro cozinha, conserta pano e cuida dos doentes. No fogão de barro sempre tem alguma coisa, e na parede do fundo, em vez de espelho, há uma tábua de madeira com centenas de nomes riscados a carvão: os do bairro que pagaram o Tributo e esqueceram quem eram. Ao lado de cada nome, alguém escreveu quem eles são agora.',
        clima: ['Uma mulher remenda um véu à luz do fogão.', 'Um velho Vazio descasca alho e sorri para cada dente que solta.'],
        sentidos: { cheiro: 'alho dourando e pano lavado', luz: 'fogo de fogão e nada mais' },
        gente: 'Quem estiver com fome, quem estiver doente, e quem estiver sozinho. Aqui ninguém pergunta o ofício.'
      },
      pontos: [
        { id: 'tabua', t: 'Ler a tábua de nomes da parede do fundo', txt: '"Halima. Esqueceu o marido no Tributo do ano passado. Agora é a que faz o melhor pão do bairro." "Bakr. Esqueceu tudo. Agora é o que ri primeiro." Alguém deixou um pedaço de carvão pendurado num barbante, para quem quiser acrescentar.' },
        { id: 'nome', t: 'Escrever o próprio nome na tábua, com o carvão', uma: 1, fx: [{ flag: 'amb_mil_tabua' }, { cond: 'abencoado' }], txt: 'Você escreve, e uma mulher do fogão vem ler, e escreve do lado, sem perguntar: "Passou por aqui e comeu com a gente." É pouco. Na Cidade dos Mil Espelhos, é muito.' },
        { id: 'cuidar', t: 'Ajudar a cuidar dos doentes da cozinha', teste: { per: 'medicina', cd: 13 }, ok: { txt: 'Febre, tosse de vidro de quem respira pó de polimento, uma mão cortada. Você faz o que pode, e as mulheres do bairro fazem o resto, cantando baixo. Na saída, alguém enfia um pão no seu bolso.', fx: [{ rep: 'povo', v: 1 }, { xp: 20 }] }, falha: { txt: 'Você erra o curativo, e uma velha toma a faixa das suas mãos com delicadeza e refaz, explicando cada volta como se você tivesse dez anos.' } },
        { id: 'descanso', t: 'Descansar num canto da cozinha', descanso: 'curto' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:mil_espelhos/b:cortico/subsolo': {
      n: 'O Esgoto dos Polidores', variante: 'esgoto', chamada: 'Descer ao esgoto do bairro',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'O esgoto do bairro leva a areia de polimento da cidade inteira, e o chão é uma lama cinzenta e brilhante que gruda até o joelho. Aqui embaixo, as polidoras jogam os cacos dos espelhos que quebram no turno, e os cacos ainda mostram lembranças, em pedaços, piscando na lama.',
        clima: ['Um caco na lama mostra metade de um sorriso.', 'Ratos de pelo prateado de pó correm em fila.']
      },
      pontos: [
        { id: 'cacos', t: 'Catar os cacos que ainda mostram lembranças', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Num caco maior, uma lembrança inteira: uma mulher ensinando outra a polir de olhos fechados. Os cacos assim valem prata para os cambistas, e uma vela para as velhas do bairro, que os acendem como quem acende os mortos.', fx: [{ ouro: 8 }] }, falha: { txt: 'Um caco corta fundo a palma da mão, e por um instante o seu sangue mostra, na lama, uma lembrança que não é sua.', fx: [{ dano: '1d6', t: 'cort' }] } },
        { id: 'grade', t: 'Seguir a corrente de lama até a grade da cisterna grande', txt: 'A grade é de bronze velho, e do outro lado a água é escura e limpa. Alguém amarrou na grade uma fita de linho com um nome bordado, e embaixo dela, outra, e outra: os nomes de quem desceu e não voltou para o bairro.' }
      ],
      encontros: [{ p: 2, g: [['srd_rato_gigante', 4]] }, { p: 1, g: [['srd_gosma_cinzenta', 1]] }, { p: 1, g: [['reflexo', 1]], nv: [5, 10] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },

    'lug:mil_espelhos/b:execucao': {
      n: 'A Praça da Balança', variante: 'execucao', chamada: 'Andar até a Praça da Balança',
      txt: {
        desc: 'No meio da praça central ergue-se o Grande Espelho, da altura de cinco homens, numa moldura de pedra negra, com a balança da pena cravada embaixo. Em Sahrim não há forca nem fogueira: a pena máxima é ser apagado, e é aqui que se apaga. Em dia comum a praça é limpa, branca e quase vazia, e as pessoas atravessam pela borda, sem pisar no meio.',
        clima: ['A pena branca no prato da balança se mexe sem vento.', 'Uma polidora pole a moldura de olhos fechados.', 'Um vendedor de água passa pela borda e baixa a voz no meio da praça.'],
        sentidos: { som: 'um silêncio que a praça inteira guarda, como quem guarda um segredo', luz: 'o Grande Espelho devolve o sol até nas sombras' },
        gente: 'Escribas da sentença, polidoras da moldura, Guardas Polidas de máscara de prata e, nos dias de pesagem, uma multidão que não respira.'
      },
      pontos: [
        { id: 'sentenca', t: 'Assistir a uma sentença de apagamento', txt: 'O condenado é posto diante do espelho, e o escriba lê a falta. O espelho escurece, como água em que se derrama tinta. Quando clareia, o homem olha em volta com educação, pergunta onde está, e a lei passa a chamá-lo de bem sem dono. Alguém da multidão leva o homem pela mão antes que outro o registre.' },
        { id: 'pena', t: 'Chegar perto da balança e olhar a pena', teste: { per: 'religiao', cd: 15 }, ok: { txt: 'A pena no prato não é de ave. É de vidro, tão fina que treme com a respiração. Na base da balança, debaixo de séculos de polimento, ainda se lê: "o peso do mundo certo". A pena de Ashet, ou o que o Tributo diz que é.', fx: [{ xp: 30 }, { flag: 'amb_mil_pena' }] }, falha: { txt: 'Uma Guarda Polida se põe entre você e a balança sem dizer nada, e fica ali até você recuar.' } },
        { id: 'meio', t: 'Atravessar a praça pelo meio, como ninguém faz', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'No meio, o Grande Espelho mostra você por um instante, você mesmo, sem lembrança paga nenhuma. É a primeira vez em toda a cidade. A multidão da borda para e olha, e você não sabe se é admiração ou medo.' }, falha: { txt: 'No meio da praça, o espelho puxa. Não é força: é saudade de alguma coisa que você não lembra ter perdido. Você chega na outra borda sem um pedaço.', fx: [{ cond: 'esquecido' }] } }
      ]
    },
    'lug:mil_espelhos/b:execucao/alto': {
      n: 'A Galeria dos Escribas da Sentença', variante: 'muralha', chamada: 'Subir à galeria da praça',
      substitui: ['pontos'],
      txt: {
        desc: 'Uma galeria de colunas em volta da praça, no alto, de onde os escribas da sentença anotam cada apagamento com data, hora e o que o espelho levou. Os bancos são de pedra negra, gastos de séculos, e há uma janela estreita de frente para o Grande Espelho, coberta por uma cortina de linho: os escribas não olham, só escrevem.',
        clima: ['Uma pena de escriba arranha o papel no silêncio.', 'A cortina se mexe, e o reflexo do espelho entra como faca.']
      },
      pontos: [
        { id: 'livro', t: 'Folhear o livro de sentenças aberto no banco', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Coluna por coluna: nome, falta, o que foi levado. "Furto de pão: uma infância." "Nome proibido gravado em espelho: tudo." Na margem de uma página antiga, alguém escreveu em letra miúda e inclinada para trás: "eu lembro de você".', fx: [{ xp: 25 }] }, falha: { txt: 'Um escriba fecha o livro com a mão espalmada, sem levantar a cabeça, e não tira a mão.' } },
        { id: 'cortina', t: 'Afastar a cortina e olhar o Grande Espelho de cima', teste: { sv: 'sab', cd: 15 }, ok: { txt: 'De cima, o espelho não mostra a praça. Mostra uma fila de gente que não acaba, andando devagar para dentro dele, todos de costas. Você fecha a cortina, e o escriba ao lado diz baixinho, sem olhar: "Agora você sabe por que a gente não olha."', fx: [{ trevas: 1 }, { xp: 40 }] }, falha: { txt: 'A luz bate de frente, e você fica tonto, com a sensação de ter sido contado.', fx: [{ cond: 'amedrontado' }] } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:mil_espelhos/b:execucao/subsolo': {
      n: 'A Sala do Contrapeso', variante: 'camara', chamada: 'Descer à sala debaixo da balança',
      substitui: ['pontos', 'encontros'],
      acesso: { teste: { per: 'furtividade', cd: 15 }, fechado: 'A porta de bronze atrás da moldura tem guarda dia e noite, e a Guarda Polida não se distrai com quase nada.' },
      txt: {
        desc: 'Debaixo da balança há uma câmara redonda com o mecanismo do contrapeso: correntes de bronze, rodas dentadas e um prato de pedra do tamanho de uma mesa, pendurado no escuro. No prato, empilhados, frascos e mais frascos, sem etiqueta. Cada vez que a balança lá em cima pesa alguém, um frasco novo desce por um cano de vidro e cai aqui, com um tilintar pequeno.',
        clima: ['Um frasco desce pelo cano e tilinta.', 'As correntes rangem, e o prato de pedra balança devagar.']
      },
      pontos: [
        { id: 'prato', t: 'Contar os frascos do prato de pedra', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'São tantos que o prato devia estar no chão, mas não está: alguma coisa embaixo do prato, no escuro, equilibra o peso. A balança da praça é honesta só de um lado.', fx: [{ flag: 'amb_mil_contrapeso_visto' }, { xp: 40 }] }, falha: { txt: 'Você perde a conta no trezentos, e o prato balança como se tivesse percebido.' } },
        { id: 'roubar', t: 'Pegar um frasco do prato e levar', uma: 1, fx: [{ trevas: 1 }, { ouro: 20 }], txt: 'O frasco é morno. Lá em cima, na praça, a pena treme um pouco. Você sobe com ele no bolso, e por uma semana sonha com a cozinha de outra pessoa.' },
        { id: 'guarda', t: 'Enfrentar a Guarda Polida que desce na ronda', uma: 1, txt: 'Passos de prata na escada. Duas Guardas Polidas e uma sentinela de vidro, que não perguntam nada, porque aqui embaixo ninguém devia estar.', luta: { inim: [['l_medidores_guarda', 2], ['sentinela_vidro', 1]], ok: { txt: 'A sentinela se parte em lascas, e as máscaras de prata rolam no chão. Por baixo, dois rostos comuns, cansados, que vocês não vão esquecer tão cedo.', fx: [{ xp: 60 }, { rep: 'memoria', v: -1 }] } } }
      ],
      encontros: ENC_GUARDA,
      luz: 'trevas', perigo: 2, musica: 'subsolo'
    },

    'lug:mil_espelhos/b:portao': {
      n: 'O Portão do Cantil', variante: 'portao', chamada: 'Andar até o Portão do Cantil',
      txt: {
        desc: 'O portão sul de Mil Espelhos é o das caravanas, e na saída, junto da última esfinge, há uma pedra rasa coberta de cantis cheios: um de cada caravana que sai, para Dashar beber e não vir buscar. Ninguém rouba os cantis. Na entrada, o pedágio não cobra prata: um escrivão pergunta três lembranças e anota, para conferir na volta.',
        clima: ['Um caravaneiro deixa o cantil na pedra e cospe no chão, por respeito.', 'O vento do sul levanta uma poeira vermelha que não é daqui.', 'Uma fila de camelos espera ajoelhada, mastigando o nada.'],
        gente: 'Caravaneiros, escrivães de pedágio, mendigos de número no pescoço e uma Guarda Polida entediada que confere selos.'
      },
      pontos: [
        { id: 'pedagio', t: 'Pagar o pedágio de três lembranças', teste: { per: 'enganacao', cd: 13 }, ok: { txt: 'Você dita três lembranças que podiam ser de qualquer um: um pão, uma chuva, uma briga. O escrivão anota sem desconfiar e carimba a sua mão. Na volta, vai conferir as três.' }, falha: { txt: 'O escrivão percebe a mentira pela respiração e anota "lembrança recusada". Agora você deve uma de verdade, na saída.', fx: [{ rep: 'memoria', v: -1 }] } },
        { id: 'cantil', t: 'Contar os cantis da pedra de Dashar', txt: 'Centenas, de couro, de barro, de vidro. Os mais velhos estão secos, rachados, e mesmo assim ninguém os tira. Um mendigo diz que uma vez um forasteiro bebeu de um, e na semana seguinte a caravana dele não voltou. Ninguém sabe se é verdade. Ninguém testa.' },
        { id: 'beber', t: 'Beber de um cantil de Dashar, só para ver', teste: { sv: 'con', cd: 15 }, ok: { txt: 'A água é morna e tem gosto de ferro. Nada acontece. O mendigo olha para você como para alguém que acabou de assinar alguma coisa.', fx: [{ flag: 'amb_mil_cantil_bebido' }] }, falha: { txt: 'A água desce queimando, como areia. Você passa o dia com uma sede que nenhum odre mata.', fx: [{ dano: '1d6', t: 'fogo' }, { flag: 'amb_mil_cantil_bebido' }] } }
      ]
    },
    'lug:mil_espelhos/b:portao/alto': {
      n: 'A Muralha das Esfinges', variante: 'muralha', chamada: 'Subir à muralha do portão',
      substitui: ['pontos'],
      txt: {
        desc: 'A muralha sul é de tijolo de vidro branco, larga o bastante para duas carroças, e em cima dela, a cada trinta passos, uma esfinge de sal olha para fora, para o deserto, com o rosto polido virado para o Cinzal. Os guardas dizem que é para o Vermelho ver, se vier, a cara dele mesmo, e desistir.',
        clima: ['No horizonte do sul, uma mancha laranja que não se mexe.', 'Uma esfinge tem uma rachadura no rosto, e ninguém a conserta.']
      },
      pontos: [
        { id: 'sul', t: 'Olhar para o sul, para o Cinzal', txt: 'Longe, muito longe, o céu sobre Qal-Vitra é laranja mesmo de dia. O guarda da muralha não olha. Diz que o avô dele estava nesta muralha na noite do fogo e passou o resto da vida dormindo de costas para o sul.' },
        { id: 'rachada', t: 'Olhar no rosto rachado da esfinge', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Na rachadura, por um fio de luz, aparece uma lembrança paga em duas metades que não combinam: de um lado, uma cidade de cúpulas coloridas; do outro, a mesma cidade, acesa. A esfinge guarda as duas noites de Qal-Vitra.', fx: [{ xp: 25 }] }, falha: { txt: 'Só sal e uma rachadura. Um guarda pede que você não encoste, que ela pode cair.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:mil_espelhos/b:portao/subsolo': {
      n: 'O Poço dos Cantis Vazios', variante: 'cisterna', chamada: 'Descer ao poço do portão',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo do portão há um poço velho, seco, onde os guardas jogam os cantis de Dashar que rasgam de velhos, porque cantil de Dashar não se joga no lixo. O fundo é uma montanha de couro e barro, e no alto da montanha alguém fez uma cama. Quem dorme ali diz que é o único lugar da cidade onde o Vermelho não procura.',
        clima: ['O couro velho range sob o peso de alguém que não aparece.', 'Uma voz ronca no fundo e para.']
      },
      pontos: [
        { id: 'cama', t: 'Falar com quem dorme sobre os cantis', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'É um desertor do Cinzal, de pele em cicatriz, que fugiu da Vigília dos Quatro há dez anos. Conta que lá ninguém lembra mais para que lado se atira, e que ele resolveu atirar para lado nenhum. Pede só que você não diga onde ele está.', fx: [{ descobre: 'm2_vigilia' }] }, falha: { txt: 'O homem acorda com uma faca na mão e diz que o poço é dele. É mesmo.' } },
        { id: 'revirar', t: 'Revirar a montanha de cantis', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Num cantil de vidro, ainda cheio, há um bilhete enrolado: "Para o Vermelho, que me devolva o irmão." Debaixo, umas moedas de caravaneiro, oferenda esquecida.', fx: [{ ouro: 7 }] }, falha: { txt: 'Escorpiões. Muitos. A montanha de cantis é casa deles.' } }
      ],
      encontros: [{ p: 2, g: [['srd_escorpiao_gigante', 1], ['escaravelho', 2]] }, { p: 1, g: [['e_desertor', 2]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },

    /* um bairro que o gerado não daria: a rua das horas fechadas */
    'lug:mil_espelhos/b:horas': {
      n: 'A Rua das Horas Fechadas', variante: 'cortico', chamada: 'Andar até a Rua das Horas Fechadas',
      substitui: ['pontos'],
      txt: {
        desc: 'É uma rua de casas iguais, de janelas com tranca dupla, onde cada porta tem uma tabuinha com uma hora pintada: a hora em que aquela família pode chorar em casa. Quando a hora chega, a janela fecha, o espelho da sala é virado para a parede, e da rua não se ouve nada, porque as paredes foram engrossadas de propósito. Os vizinhos cuidam da hora uns dos outros como quem cuida de vela acesa.',
        clima: ['Uma janela fecha, depois outra, como se a rua piscasse.', 'Um vizinho bate de leve numa porta fechada: a hora acabou.', 'Uma senhora espera do lado de fora, de costas, até a filha terminar.'],
        sentidos: { som: 'trancas, e depois um silêncio grosso como parede' },
        gente: 'Famílias de escribas pequenos e polidores, e um fiscal de horas que passa conferindo as tabuinhas.'
      },
      pontos: [
        { id: 'esperar', t: 'Esperar com a senhora do lado de fora', txt: 'Ela diz que a filha chora pelo noivo, que pagou ao Tributo os anos em que a conheceu e agora a cumprimenta como estranha. "Ela tem uma hora por dia. Eu dou a minha para ela." E aponta a tabuinha da própria porta, sem hora nenhuma pintada.' },
        { id: 'fiscal', t: 'Distrair o fiscal de horas', teste: { per: 'enganacao', cd: 14 }, ok: { txt: 'Você pergunta, com cara de forasteiro, como funciona a hora fechada. O fiscal adora explicar, e explica por tanto tempo que três famílias choram fora do horário sem multa.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'O fiscal explica, mas não esquece o trabalho: anota duas janelas atrasadas no meio da conversa.' } },
        { id: 'hora', t: 'Pedir uma hora fechada emprestada para você', uma: 1, descanso: 'curto', txt: 'Uma família de polidores abre a porta, vira o espelho e deixa você sozinho na sala por uma hora. Ninguém pergunta por quem você chora, nem se chora. Na saída, deixam uma tâmara na sua mão.' }
      ]
    }
  });
})();
