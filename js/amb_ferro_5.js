/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império de Ferro, parte 5: a Terra Magra, o celeiro.
   Grãoseco, Celeiro do Rei, a Mesa Longa, Vale-Doce (a Aldeia Sem Crianças), Estalagem do Meio-Caminho, Eira do Peso,
   Mosteiro do Jejum, Seara Negra, Moinho dos Ossos, Feira dos Braços, Cárcere do Grão, Restolho, Coletoria do Rei,
   Ermida do Pão que Sobra, Granja Murada, Cemitério de Palha, Celeiro Queimado e o poste dos duzentos e doze nomes.
   Coerente com as cenas de lugares_2/lugares_13 e com o Aspecto da Fome (sem nomeá-lo nem antecipar a Mesa).
   Só AMB.registrarMuitos. */
'use strict';

(() => {
  AMB.registrarMuitos({
    /* ==================================================================
       GRÃOSECO
       ================================================================== */
    'lug:graoseco': {
      txt: {
        desc: 'Grãoseco é uma aldeia de lavradores magros como espantalhos, de casas de taipa com o telhado remendado de palha cinzenta. No meio da praça há uma panela comunitária sempre no fogo, e ninguém fala sobre o que vai nela. Os mais novos não correm: economizam força.',
        clima: ['A panela da praça borbulha, e uma velha mexe sem olhar para dentro.', 'Um cão de costelas à mostra deita na sombra da panela e não sai dali.', 'Às quintas, na casa do chefe, três cadeiras e uma vela ficam acesas até tarde.'],
        sentidos: { cheiro: 'fumaça de palha, caldo ralo e terra seca', som: 'a panela, o vento no restolho e pouca conversa', luz: 'amarela e baixa' },
        gente: 'Lavradores de olhos fundos, velhas de colher na mão e um ferreiro, Firmo, que fala alto demais para uma aldeia que cochicha.'
      },
      historia: {
        fundacao: 'Grãoseco era uma aldeia de trigo amarelo, antes de a Terra Magra ser tomada como celeiro do Império. Os avós lembram de pão branco no inverno e de festa de colheita com dança. O nome velho da aldeia era Grão Bom; o novo pegou sozinho, depois das primeiras coletas.',
        ferida: 'Na grande fome, a aldeia perdeu um terço da gente num inverno só, e os mortos foram enterrados de pé, enrolados em palha, no campo ao lado, para caber mais. Depois disso veio a panela da praça, e a regra de que ninguém pergunta o que vai nela.',
        agora: 'A panela nunca esvazia. Às quintas há conselho, com três cadeiras, uma vela e a lista do inverno, que não se discute fora da casa do chefe. Os coletores passam três vezes por ano, e o Celeiro do Rei, no horizonte, solta cheiro de pão pelas seteiras.',
        segredo: 'Os velhos de Grãoseco, quando ficam doentes, vão morar com parentes de outras aldeias. Ninguém nunca recebeu carta de nenhum deles, e as famílias dizem que é porque os velhos não sabem escrever.',
        quem: [
          { n: 'Firmo Malho', papel: 'ferreiro da aldeia', quer: 'pôr as mãos no grão trancado do Celeiro', teme: 'que a aldeia pague pelo plano dele' },
          { n: 'Dona Celsa Concha', papel: 'a velha que mexe a panela da praça', quer: 'que ninguém precise perguntar o que vai na panela', teme: 'o dia em que alguém perguntar e ela responder' },
          { n: 'Herculano Pardo', papel: 'chefe do conselho de quinta-feira', quer: 'chegar à primavera com a aldeia inteira', teme: 'a lista, que ele mesmo escreve' }
        ]
      },
      pontos: [
        { id: 'panela', t: 'Olhar a panela da praça de perto', txt: 'É uma panela de ferro do tamanho de uma tina, posta sobre três pedras, com um fogo de palha que nunca deixam morrer. O caldo é ralo, cinzento, com pedaços que boiam e afundam. Dona Celsa mexe sem olhar para dentro, e quando você se debruça para olhar, ela põe a colher na frente, devagar, como quem fecha uma porta.' },
        { id: 'velhos', t: 'Perguntar pelos velhos da aldeia', teste: { per: 'intuicao', cd: 14 }, uma: 1,
          ok: { txt: '"Foram morar com parentes", diz uma mulher, e o rosto dela não mente, porque ela acredita. Mas na casa ao lado há uma cadeira de balanço sem dono, com a almofada ainda afundada, e uma bengala atrás da porta. Ninguém leva a bengala quando vai morar com parente.', fx: [{ xp: 30 }] },
          falha: { txt: '"Foram morar com parentes", dizem todos, do mesmo jeito, e você acredita, porque é mais fácil.' } },
        { id: 'firmo', t: 'Ouvir o ferreiro Firmo falar do Celeiro', txt: '"Lá dentro tem o trigo que a gente plantou", diz ele, alto, batendo um prego na bigorna como quem bate num coletor. "Apodrecendo trancado, enquanto a gente come isso." Ele aponta a panela, e a praça inteira se vira para não ver o dedo dele. A mulher dele puxa a manga do avental, com medo.' }
      ]
    },
    'lug:graoseco/interior': {
      n: 'A Colher Rasa',
      chamada: 'Entrar na Colher Rasa',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A taverna de Grãoseco se chama A Colher Rasa e serve o que tem: cerveja aguada de centeio, pão de cevada duro e, de vez em quando, uma sopa que não vem da panela da praça. É a única casa da aldeia com lareira acesa à tarde, e por isso está sempre cheia de gente que não bebe nada, só senta perto do fogo.',
        clima: ['Ninguém pede segunda caneca: a primeira dura a noite inteira.', 'Um lavrador adormece sentado perto do fogo, e ninguém acorda ele.', 'A dona conta as fatias de pão antes de servir, e conta de novo depois.'],
        gente: 'Lavradores que vêm pelo fogo e não pela cerveja, e a dona, Ernestina, que serve a todos e cobra de quem pode.'
      },
      pontos: [
        { id: 'pagar', t: 'Pagar uma sopa para a taverna inteira', se: { ouro: 3 }, mostrar: 'Uma sopa para todos custa 3 po', uma: 1, fx: [{ ouro: -3 }, { rep: 'povo', v: 1 }, { xp: 30 }], txt: 'Ernestina olha a moeda, olha você e vai para a cozinha sem dizer nada. Meia hora depois sai com um caldeirão de sopa de cevada com toucinho, e a taverna inteira come em silêncio, devagar, como quem reza. No fim, um velho levanta a tigela vazia na sua direção. É tudo o que ele pode dar, e ele dá.' },
        { id: 'conversa', t: 'Sentar perto do fogo com os lavradores', txt: 'Eles abrem lugar sem dizer nada. Ninguém conversa: escutam o fogo. Depois de um tempo, um deles começa a contar, sem olhar para ninguém, como era a festa de colheita quando o trigo era amarelo, e os outros corrigem detalhes, baixinho, e no fim todo mundo está sorrindo de um jeito que dói.' }
      ]
    },
    'lug:graoseco/ceu': {
      n: 'O Céu Amarelo e Baixo',
      chamada: 'Olhar o céu de Grãoseco',
      estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'O céu da Terra Magra é amarelo e baixo, como o teto de uma casa de lamparina, e parece que dá para encostar a mão nele do alto de um monte de feno. De dia não há nuvem que traga chuva; de noite, as estrelas de ferro aparecem poucas e foscas, como pregos velhos. Ao norte, no horizonte, o Celeiro do Rei recorta o céu como um dente.',
        clima: ['Um bando de corvos passa alto, em linha reta, para o lado do Celeiro.', 'O céu fica mais amarelo antes de escurecer, e depois, de repente, preto.', 'Uma estrela cai, e alguém na praça diz que foi o coletor que prometeu voltar menos vezes.'],
        sentidos: { cheiro: 'poeira e palha', som: 'o vento seco no restolho', luz: 'amarela, de lamparina velha' },
        gente: 'Lavradores que olham o céu como quem olha um credor.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'chuva', t: 'Procurar no céu algum sinal de chuva', teste: { per: 'natureza', cd: 14 }, uma: 1,
          ok: { txt: 'Lá longe, a leste, uma faixa de nuvem fina e escura que os lavradores não viram, porque pararam de olhar. Vai chover em três dias, pouco. Você conta na praça, e uma velha chora, e o conselho de quinta muda a lista.', fx: [{ xp: 40 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'O céu é amarelo de ponta a ponta, sem uma nuvem. Um lavrador, ao seu lado, diz que olhou do mesmo jeito todos os dias por onze anos, e que parou.' } },
        { id: 'corvos', t: 'Seguir com os olhos o voo dos corvos', txt: 'Vão todos para o mesmo lado, o do Celeiro do Rei, em linha reta, como gente que sabe para onde vai. Os lavradores dizem que os corvos são os únicos da Terra Magra que comem do trigo do Rei, e que nem por isso ficam gordos.' },
        { id: 'monte', t: 'Subir num monte de feno e tentar tocar o céu', txt: 'Do alto do feno o céu continua no mesmo lugar, amarelo e baixo, e a sua mão não alcança. Mas lá de cima se vê a Terra Magra inteira, cinzenta até o horizonte, e no meio dela, preta, a única mancha de trigo maduro: a Seara Negra. Os lavradores, lá embaixo, aplaudem a sua tentativa. É a coisa mais divertida que aconteceu na semana.' }
      ],
      musica: 'ceu', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       CELEIRO DO REI
       ================================================================== */
    'lug:celeiro_rei': {
      txt: {
        desc: 'O Celeiro do Rei é uma fortaleza de pedra quadrada no meio dos campos cinzentos, onde o grão confiscado da Terra Magra apodrece trancado, guardado por soldados de Ferro gordos. O cheiro de pão sai pelas seteiras e se espalha léguas em volta. Na porta, um porteiro de farda emprestada conta tudo de dois em dois e lembra de todos os rostos.',
        clima: ['Uma carroça cheia entra pelo portão, e uma vazia sai, e os cocheiros não se olham.', 'Pelas seteiras sai cheiro de pão assado e, por baixo, de grão mofado.', 'Um soldado gordo come uma maçã na muralha e joga o miolo para fora, e três respigadores correm.'],
        sentidos: { cheiro: 'pão e mofo, ao mesmo tempo', som: 'carroças, contagem e o ranger de portas de celeiro', luz: 'a sombra quadrada da fortaleza sobre o campo' },
        gente: 'Soldados gordos, carroceiros, porteiros que contam, ratos e os catadores de rato.'
      },
      pontos: [
        { id: 'porteiro', t: 'Falar com o porteiro que conta de dois em dois', txt: 'Ele conta vocês: "dois, quatro", e se faltar um, "e um". Depois conta as carroças, as sacas, os ratos que o catador traz pendurados. "Aqui tudo se conta", explica, sem tirar os olhos da estrada. "O que não se conta some." E olha para as seteiras como quem sabe para onde vai o que some.' },
        { id: 'cheiro', t: 'Seguir o cheiro de pão até uma seteira', teste: { per: 'furtividade', cd: 14 }, uma: 1,
          ok: { txt: 'Encostado na pedra, embaixo de uma seteira, você vê lá dentro, por um instante, uma montanha de grão, maior que uma casa, preta de mofo por cima e dourada por baixo, e um forno onde os soldados assam pão só para eles. Depois um soldado se debruça, e você já está longe.', fx: [{ xp: 30 }] },
          falha: { txt: 'Um soldado da muralha vê você encostado na pedra e joga um balde de água suja. "Cheiro de pão é do Rei também", grita, e ri.' } },
        { id: 'miolo', t: 'Disputar com os respigadores o miolo de maçã que caiu da muralha', txt: 'Você não disputa. Fica olhando três respigadores, dois velhos e uma mulher, dividirem um miolo de maçã em três partes iguais com uma faquinha, com a precisão de joalheiros. Lá em cima, o soldado já está jogando outro, para ver de novo.' }
      ]
    },
    'lug:celeiro_rei/alto': {
      n: 'As Seteiras do Celeiro',
      chamada: 'Subir à muralha do Celeiro do Rei',
      estrato: 'alto', variante: 'muralha',
      txt: {
        desc: 'Da muralha do Celeiro do Rei se vê a Terra Magra inteira, cinzenta, com as aldeias espalhadas como migalhas e as estradas de carroça convergindo todas para cá. Os soldados de guarda passam o dia sentados, comendo, e jogam os restos para fora, para ver a briga lá embaixo. É o único lugar da região onde se engorda olhando a fome.',
        clima: ['Um soldado arrota e pede desculpas a ninguém.', 'Lá embaixo, uma fila de respigadores espera em silêncio, olhando para cima.', 'O vento traz da Seara Negra um cheiro de pão escuro que os soldados fingem não sentir.'],
        sentidos: { cheiro: 'comida de soldado e grão', som: 'mastigação, risada e o vento', luz: 'a do campo aberto, sem sombra' },
        gente: 'Soldados gordos de guarda e um sargento que conta os restos que eles jogam.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'restos', t: 'Perguntar aos soldados por que jogam os restos para fora', txt: '"É ordem", diz um, mastigando. "Resto dentro do Celeiro dá rato." Outro ri: "E lá fora dá briga, e a briga é de graça." O sargento anota quanto foi jogado, porque até o resto é do Rei, e o Rei tem de saber quanto deu.' },
        { id: 'ver', t: 'Contar as aldeias da Terra Magra lá de cima', teste: { per: 'percepcao', cd: 13 }, uma: 1,
          ok: { txt: 'Dezessete fumaças de panela, das aldeias que ainda cozinham. O sargento ouve a sua conta e corrige: "Dezesseis. A de Vale-Doce não conta. Aquela cozinha demais." Ele diz isso e se arrepia, e volta a comer.', fx: [{ xp: 25 }] },
          falha: { txt: 'A poeira do campo não deixa contar direito. Você só vê, ao sul, uma linha comprida e branca no horizonte, que o sargento diz ser uma toalha de mesa, e ri, e não explica.' } },
        { id: 'jogar', t: 'Jogar o próprio pão para os respigadores lá embaixo', fx: [{ rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }], txt: 'O pão cai, e os respigadores não brigam por ele: dividem, ali mesmo, em pedaços iguais. Os soldados param de rir. O sargento anota: "pão jogado por estrangeiro, não consta como resto". Você não sabe se isso é bom.' }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:celeiro_rei/subsolo': {
      n: 'O Porão do Grão Podre',
      chamada: 'Descer aos porões do Celeiro',
      estrato: 'subsolo', variante: 'masmorra',
      txt: {
        desc: 'Debaixo do Celeiro do Rei, porões de pedra sem fim guardam o grão de anos: montanhas de trigo apodrecendo em silêncio, quentes por dentro como corpo com febre. Os ratos aqui são do tamanho de cães e não fogem de tocha. Alguma coisa maior que os ratos anda entre as montanhas de grão, e os catadores de rato não descem além do terceiro porão.',
        clima: ['Uma montanha de grão desliza sozinha, devagar, como areia de ampulheta.', 'Olhos de rato brilham em fileira no escuro, contando vocês.', 'O calor sobe do grão podre como o de uma forja apagada.'],
        sentidos: { cheiro: 'trigo mofado, quente e doce', som: 'grão escorrendo, patinhas e, mais fundo, uma coisa que mastiga', luz: 'nenhuma' },
        gente: 'Ninguém que fale.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'grao', t: 'Enfiar o braço numa montanha de grão', teste: { sv: 'con', cd: 13 }, uma: 1,
          ok: { txt: 'Por baixo do mofo, o grão é bom, dourado, seco. Você enche um saco pequeno antes que o calor de dentro fique insuportável. Na Terra Magra, aquilo é um inverno para uma família.', fx: [{ item: 'racao', q: 3 }, { xp: 20 }] },
          falha: { txt: 'O grão de dentro está quente como febre e cheio de larvas, e uma coisa mole se enrola no seu pulso antes que você puxe o braço.', fx: [{ dano: '1d6', t: 'ven' }] } },
        { id: 'ratos', t: 'Enfrentar os ratos que não fogem da tocha', luta: { inim: [['srd_rato_gigante', 5]] } },
        { id: 'masmorra', t: 'Descer ao fundo dos porões, além do terceiro', acao: 'masmorra', desc: 'As profundezas do Celeiro do Rei' }
      ],
      encontros: [{ p: 2, g: [['srd_rato_gigante', 4]] }, { p: 2, g: [['larva_fome', 4]] }, { p: 1, g: [['srd_ankheg', 1]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       A MESA LONGA
       ================================================================== */
    'lug:mesa_vorragh': {
      txt: {
        desc: 'No meio de um campo de terra lisa há um salão de banquete sem paredes: um teto de vigas sobre colunas e, embaixo, uma mesa que começa ali e vai embora, para o sul, até perder de vista. Toalha branca, castiçais acesos, travessas fumegando. Daqui, da beira do campo, o cheiro já aperta o estômago, e a estrada de terra até a mesa está gasta de tantos pés que vieram e de onde ninguém voltou igual.',
        clima: ['O vento traz cheiro de leitão assado, e o grupo inteiro engole em seco ao mesmo tempo.', 'Na beira do campo, uma família para, de cartão branco na mão, e hesita.', 'Os castiçais não apagam nem quando o vento sopra forte.'],
        sentidos: { cheiro: 'carne assada, pão, vinho e alguma coisa doce demais', som: 'talheres, sempre, e nenhuma conversa', luz: 'a dos castiçais, mesmo de dia' },
        gente: 'De longe se veem os convidados, sentados ao longo da mesa, comendo.'
      },
      pontos: [
        { id: 'beira', t: 'Olhar a Mesa da beira do campo', txt: 'Os convidados estão magros como esqueletos e comem com as duas mãos, sem parar, sem mastigar. A comida não acaba nas travessas. Nenhum deles levanta a cabeça. Há sempre uma cadeira vazia ao lado do último, e depois outra, e outra, até o horizonte.' },
        { id: 'cartao', t: 'Parar a família do cartão branco', teste: { per: 'persuasao', cd: 14 }, uma: 1,
          ok: { txt: 'Vocês falam com o pai, depois com a mãe, depois com a avó, que é quem decide. A avó olha a Mesa por muito tempo, depois rasga o cartão branco em quatro e joga ao vento. "Comida que não acaba não é comida", diz. A família volta pela estrada, com fome, inteira.', fx: [{ xp: 50 }, { rep: 'povo', v: 1 }, { flag: 'amb_mesa_familia' }] },
          falha: { txt: '"Tem comida para todos", diz o pai, com os olhos na toalha branca, e passa por vocês sem ver. A avó, por último, olha para trás uma vez.' } },
        { id: 'contar', t: 'Contar os lugares da Mesa até onde a vista alcança', txt: 'Você conta cem, duzentos, quinhentos, e a mesa continua. Em algum ponto, perto do horizonte, os castiçais ficam tão pequenos que parecem estrelas no chão. Quando você para de contar, percebe que o seu estômago roncou o número inteiro junto com você.' }
      ]
    },
    'lug:mesa_vorragh/ceu': {
      n: 'O Céu sobre a Mesa',
      chamada: 'Olhar o céu sobre a Mesa Longa',
      estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Sobre a Mesa Longa o céu tem a cor de uma toalha manchada de vinho, e os pássaros voam em círculos altos, sem nunca pousar, nem nas vigas, nem no campo, nem nas travessas. A fumaça dos assados sobe reta e não se desfaz, como colunas de outro salão em cima deste. Quem olha para cima por muito tempo sente o céu mastigar.',
        clima: ['Um corvo desce quase até a toalha, grita e sobe de novo, depressa.', 'As colunas de fumaça se inclinam todas para o sul, sem vento.', 'O sol parece maior aqui, e mais vermelho, como um prato.'],
        sentidos: { cheiro: 'gordura queimada no ar', som: 'asas, e o eco de talheres que sobe do chão', luz: 'avermelhada, de entardecer comprido' },
        gente: 'Nenhuma: só os pássaros, que não pousam.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'passaros', t: 'Contar quantas voltas os pássaros dão sem pousar', teste: { per: 'natureza', cd: 14 }, uma: 1,
          ok: { txt: 'Os pássaros não pousam porque não estão com fome. Os corvos de toda a Terra Magra estão magros, menos estes, que estão gordos e enjoados, e voam em círculo como quem passa mal. Você entende, então, que até os bichos fogem dessa comida, e que só gente se senta para comê-la.', fx: [{ xp: 30 }] },
          falha: { txt: 'Você perde a conta das voltas, e quando baixa a cabeça a Mesa parece mais perto do que estava.' } },
        { id: 'fumaca', t: 'Seguir com os olhos as colunas de fumaça', txt: 'Sobem retas, sem se desfazer, e lá no alto se curvam todas para o sul, juntas, como o teto de um salão maior que o céu. É só fumaça. Você repete isso para si mesmo três vezes, e na terceira quase acredita.' }
      ],
      musica: 'ceu', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       VALE-DOCE, A ALDEIA SEM CRIANÇAS
       ================================================================== */
    'lug:aldeia_criancas': {
      txt: {
        desc: 'A Aldeia Sem Crianças se chama Vale-Doce, e tem berços nas varandas, cavalinhos de pau encostados nas portas e roupinhas secando nos varais. Os pais estão gordos, numa terra onde até os cães têm as costelas à mostra: cozinham o dia inteiro, nas portas, em panelas que nunca esvaziam. E sorriem. Sorriem demais.',
        clima: ['Um cavalinho de pau balança sozinho numa varanda, como se alguém tivesse acabado de descer dele.', 'Uma mãe estende no varal uma camisinha lavada, que já está seca antes de ela soltar o pregador.', 'O cheiro de comida é tão forte que dá fome e enjoo ao mesmo tempo.'],
        sentidos: { cheiro: 'comida demais, gordura e leite fervido', som: 'colheres em panelas e nenhuma voz pequena', luz: 'amarela, de tarde de Terra Magra' },
        gente: 'Pais e mães de papada e bochecha, de avental, sempre cozinhando, que olham a estrada do sul.'
      },
      pontos: [
        { id: 'varal', t: 'Andar entre os varais', txt: 'Camisinhas, toucas, meias do tamanho de uma mão. Algumas têm nomes bordados: Tião, Rosinha, Pedro Miúdo. Estão todas limpas e passadas, e o pregador de cada uma é novo. Uma mulher passa, ajeita uma touca que o vento torceu e diz, sorrindo: "Estão na Mesa. Lá eles comem primeiro."' },
        { id: 'sorriso', t: 'Olhar bem o sorriso de um pai', teste: { per: 'intuicao', cd: 14 }, uma: 1,
          ok: { txt: 'O sorriso não chega aos olhos. Os olhos estão sempre voltados para o sul, para a estrada que vai dar no campo de terra lisa, e de vez em quando ficam molhados, e ele enxuga com a mão gorda e sorri de novo, mais largo.', fx: [{ xp: 30 }] },
          falha: { txt: 'É um sorriso de pai orgulhoso, e você sorri de volta, e só bem mais tarde, na estrada, percebe que não viu ninguém em Vale-Doce mastigar o que cozinhava.' } },
        { id: 'prato', t: 'Aceitar o prato que uma mãe oferece', teste: { sv: 'sab', cd: 14 }, uma: 1,
          ok: { txt: 'Você segura o prato e não come. A comida cheira bem demais. A mãe espera, sorrindo, até você devolver, e então dá de ombros e despeja o prato de volta na panela, que não enche.', fx: [{ xp: 30 }] },
          falha: { txt: 'Você come. É bom, é quente, é muito, e quando termina está com mais fome do que antes. A mãe sorri e enche o prato de novo.', fx: [{ cond: 'faminto' }] } }
      ]
    },

    /* ==================================================================
       ESTALAGEM DO MEIO-CAMINHO
       ================================================================== */
    'lug:estalagem_meio': {
      txt: {
        desc: 'A Estalagem do Meio-Caminho é uma casa comprida de pedra no alto do planalto, de porta sempre aberta, que pertence a ninguém e atende a todos. Na verga da porta está gravada a lei mais velha da Terra Magra: DENTRO DESTA PORTA NINGUÉM MATA NINGUÉM. Do lado de fora da porta, sim, e por isso há sempre alguém sentado na estrada, esperando outro alguém sair.',
        clima: ['Um viajante para na soleira, olha a estrada de um lado e de outro, e volta para dentro.', 'Dois homens que se odeiam bebem na mesma mesa, de costas um para o outro.', 'Uma caravana chega com poeira até os olhos, e a estalagem inteira se aperta para caber.'],
        sentidos: { cheiro: 'fumaça de lareira, sopa de lentilha e cavalo', som: 'muitas línguas, canecas e a porta, que nunca fecha', luz: 'a da porta aberta, de dia e de noite' },
        gente: 'Gente de todos os reinos: mascates, soldados de licença, Vazios de Sahrim, desertores, cronistas e quem está sendo esperado lá fora.'
      },
      historia: {
        fundacao: 'Ninguém sabe quem construiu a estalagem. A lei da porta é mais velha que o Império na Terra Magra, e o Império, quando chegou, achou mais barato respeitá-la do que quebrá-la. Aurelian, dizem, cita a lei da porta como prova de que a forja segura até as tréguas dos outros.',
        ferida: 'Uma única vez alguém matou dentro da porta. A estalagem fechou por um ano, a primeira e única vez, e quando reabriu, o assassino estava enterrado de pé na soleira, debaixo da pedra onde todos pisam ao entrar.',
        agora: 'A estalagem atende a todos, e todos pagam: com moeda, com trabalho ou com uma história. Quem tem inimigos fica dentro o quanto pode. Há quem não saia há anos.',
        segredo: 'A estalagem não tem dono, mas tem livro: cada hóspede escreve o nome numa parede do sótão, a carvão, e quem sai risca. Há nomes ali sem risco que ninguém lembra de ter visto descer a escada.',
        quem: [
          { n: 'Zulmira Meio-Termo', papel: 'a estalajadeira, que não é dona', quer: 'que a porta continue aberta depois que ela morrer', teme: 'ter de escolher quem fica e quem sai, num inverno cheio' },
          { n: 'Rufino Cronista', papel: 'cronista que escreve tudo o que se conta no salão', quer: 'terminar a crônica do Meio-Caminho antes de ser esperado lá fora', teme: 'as pessoas que leem o que ele escreve' },
          { n: 'Abílio Soleira', papel: 'o velho que varre a pedra da porta', quer: 'que ninguém precise ser enterrado embaixo dela de novo', teme: 'o dia em que a pedra rachar' }
        ]
      },
      pontos: [
        { id: 'lei', t: 'Ler a lei gravada na verga da porta', txt: 'DENTRO DESTA PORTA NINGUÉM MATA NINGUÉM. A letra é mais velha que qualquer letra de Ferro, e alguém, com outra mão, acrescentou embaixo, pequeno: "E FORA DELA, ESPERA." Abílio, que varre a soleira, diz que o acréscimo também é lei. "A gente aprende rápido aqui", diz. "Ou aprende lá fora."' },
        { id: 'esperar', t: 'Contar quem está esperando na estrada', teste: { per: 'percepcao', cd: 13 }, uma: 1,
          ok: { txt: 'Três: um homem de capa de couro que finge consertar uma roda há dois dias; uma mulher com uma besta debaixo do xale; e um velho que só espera, sentado, porque não tem mais força para fazer outra coisa. Cada um espera um hóspede diferente. Agora você sabe quem não deve sair junto com quem.', fx: [{ xp: 30 }] },
          falha: { txt: 'A estrada parece vazia. Mais tarde, quando um hóspede sai e não chega à curva, você entende que não estava.' } },
        { id: 'pedra', t: 'Pisar na pedra da soleira com cuidado', txt: 'A pedra é lisa e funda no meio, gasta por séculos de pés. Abílio para de varrer e diz que embaixo dela está o único que matou dentro, enterrado de pé, de cara para a porta, para ver todo mundo entrar e ninguém se matar. "Ele não descansa", diz. "Mas cumpre."' }
      ]
    },
    'lug:estalagem_meio/interior': {
      n: 'O Salão do Meio-Caminho',
      chamada: 'Entrar no salão da estalagem',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'O salão da estalagem é comprido e baixo, com duas lareiras, uma em cada ponta, e mesas de todos os tamanhos, de todas as madeiras, trazidas por gente de todos os reinos ao longo dos séculos. Inimigos bebem lado a lado, de costas, e se cumprimentam com a cabeça. Zulmira serve sopa de lentilha a qualquer hora, e o cronista Rufino escreve tudo num caderno sem fim.',
        clima: ['Um soldado de Ferro e um mercenário da Vida dividem um banco sem se olhar.', 'Zulmira grita o nome de alguém, e um homem levanta de um salto e corre para a cozinha.', 'Alguém começa uma canção numa língua, e outra mesa responde na língua dela.'],
        gente: 'Hóspedes de todos os reinos, quem não sai há anos e quem chegou hoje e já está olhando a porta.'
      },
      pontos: [
        { id: 'comer', t: 'Comer a sopa de lentilha de Zulmira', se: { ouro: 0.2 }, mostrar: 'A sopa custa 2 pp', fx: [{ ouro: -0.2 }, { cura: '1d6' }], txt: 'Grossa, com toucinho e pão velho dentro, servida numa tigela de barro que pesa como uma pedra. Zulmira não pergunta de onde vocês vêm nem para onde vão: pergunta só se vocês estão sendo esperados lá fora. Se sim, ela põe mais pão.' },
        { id: 'historia', t: 'Pagar a estadia com uma história, como manda o costume', teste: { per: 'atuacao', cd: 13 }, uma: 1,
          ok: { txt: 'O salão inteiro para para ouvir, e o cronista Rufino escreve rápido. No fim, aplausos de muitas línguas, e Zulmira risca a conta de vocês do quadro. "Paga", diz. "E bem paga."', fx: [{ ouro: 2 }, { xp: 30 }] },
          falha: { txt: 'A história não pega. Metade do salão volta a conversar no meio, e Zulmira, com pena, diz que aceita moeda também.' } }
      ]
    },
    'lug:estalagem_meio/alto': {
      n: 'O Sótão dos Nomes',
      chamada: 'Subir ao sótão da estalagem',
      estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'No sótão da estalagem, debaixo das telhas, cada hóspede escreve o nome a carvão numa parede, e quem vai embora risca. As quatro paredes e as vigas estão cobertas de nomes de séculos, em todas as letras dos cinco reinos, quase todos riscados. Uma janelinha dá para a estrada, e de lá se vê quem espera.',
        clima: ['Um hóspede sobe, escreve o nome, olha os outros e desce sem dizer nada.', 'O vento entra pela janelinha e assobia entre as vigas.', 'Um nome sem risco, numa viga alta, está escrito com letra de criança, e ninguém sabe de quem é.'],
        sentidos: { cheiro: 'carvão, palha e telha quente', som: 'o vento e o salão lá embaixo, abafado', luz: 'a da janelinha, de lado' },
        gente: 'Ninguém mora no sótão. Mas todo mundo sobe uma vez.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'escrever', t: 'Escrever o nome do grupo na parede', fx: [{ flag: 'amb_meio_nome' }], txt: 'Vocês acham um canto livre, raro, entre um nome em letra de Sahrim e outro em letra de Jade, e escrevem a carvão. Embaixo, sem combinar, alguém do grupo desenha uma porta aberta. Quando forem embora, vão ter de subir aqui para riscar. Ou não.' },
        { id: 'sem_risco', t: 'Procurar os nomes sem risco', teste: { per: 'investigacao', cd: 14 }, uma: 1,
          ok: { txt: 'Há dezenas, nas vigas mais altas e nos cantos. Alguns são de gente que ainda está lá embaixo. Outros são de gente que ninguém viu descer a escada. Um deles é de um homem que escreveu o nome sete vezes, uma por ano, sempre embaixo da anterior, e nunca riscou nenhuma.', fx: [{ xp: 30 }] },
          falha: { txt: 'Os nomes são tantos que viram uma só mancha cinzenta, e você desce com carvão na manga e a impressão de ter lido uma multidão.' } },
        { id: 'janela', t: 'Vigiar a estrada pela janelinha', txt: 'Daqui se vê, sem ser visto, quem espera lá fora: a curva da estrada, a roda que ninguém conserta, o xale que esconde a besta. Zulmira, quando sobe, diz que a janelinha foi feita para isso, e que quem a fez sabia muito bem da lei da porta e do acréscimo.' }
      ],
      musica: 'alto', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       EIRA DO PESO
       ================================================================== */
    'lug:m2_eira': {
      txt: {
        desc: 'A Eira do Peso é uma laje de pedra do tamanho de uma praça, varrida até brilhar, e no meio dela, sobre um cavalete de ferro, fica a balança do Império: um prato pequeno de bronze para o grão e outro largo, fundo, com argolas nas bordas. Ninguém precisa explicar para que servem as argolas. Uma vez por estação, as aldeias de Terra Magra trazem o grão para pesar.',
        clima: ['O fiel da balança treme com o vento, mesmo vazio.', 'Uma fila de lavradores espera com os sacos nas costas, sem dizer nada.', 'O pesador do Império anota num livro de capa de couro e não levanta os olhos.'],
        sentidos: { cheiro: 'pedra varrida, grão e bronze', som: 'o rangido do cavalete e uma pena riscando', luz: 'a do planalto, branca e larga' },
        gente: 'O pesador Ottmar Grell, os balanceiros, os lavradores das aldeias e a chefe do conselho de Sequeiro, que sobe no prato sem que ninguém peça.'
      },
      historia: {
        fundacao: 'A eira era de todos, no tempo em que se debulhava aqui o trigo amarelo de vinte aldeias, com festa. O Império trouxe a balança, mandou varrer a pedra até brilhar e trocou a festa por uma data no calendário.',
        ferida: 'Na primeira pesagem com o prato largo, a aldeia de Vau-Seco não tinha o grão da conta. O pesador mandou pesar o resto. O prato largo foi usado naquele dia pela primeira vez, e a aldeia aprendeu, como todas, a pesar os próprios velhos de olho.',
        agora: 'Uma vez por estação, cada aldeia sobe com o grão e desce com a conta. O que falta é pago no prato largo, em gente que vai para o Celeiro trabalhar até cobrir a diferença. Os balanceiros sabem o peso de todo mundo.',
        segredo: 'A pedra de aferir do pesador, a que diz quanto vale uma arroba, foi trocada mais de uma vez, sempre por uma mais pesada. Os balanceiros sabem. Ninguém nunca disse em voz alta, a não ser uma vez, e quem disse está lá embaixo, na Coletoria.',
        quem: [
          { n: 'Ottmar Grell', papel: 'pesador do Império', quer: 'que a conta feche toda estação, como manda o livro', teme: 'olhar para o prato largo' },
          { n: 'Joaquina Restolho', papel: 'chefe do conselho de Sequeiro', quer: 'que ninguém da aldeia dela suba no prato antes dela', teme: 'ser leve demais para cobrir a conta' },
          { n: 'Lúcio Balança', papel: 'balanceiro velho', quer: 'pesar um dia uma colheita que sobre', teme: 'esquecer como era o trigo amarelo' }
        ]
      },
      pontos: [
        { id: 'pesagem', t: 'Assistir a uma pesagem', txt: 'O pesador lê o nome da aldeia, o grão entra no prato pequeno, o fiel sobe, desce e para. O pesador anota. Falta. Ele lê o número que falta em arrobas, e a fila inteira olha para o prato largo, e depois para a chefe do conselho, que já está tirando os tamancos.' },
        { id: 'pedra', t: 'Examinar a pedra de aferir do pesador', teste: { per: 'investigacao', cd: 15 }, uma: 1,
          ok: { txt: 'A pedra de aferir está marcada com o selo do Império, mas o selo é novo, e a pedra é velha, e pesada demais para o tamanho: tem chumbo dentro. Ottmar vê que você viu. Não diz nada. Fecha o livro devagar, como quem fecha uma porta que não quer abrir de novo.', fx: [{ xp: 50 }, { flag: 'amb_eira_pedra' }] },
          falha: { txt: 'A pedra parece uma pedra. Ottmar a guarda no bolso do colete assim que você chega perto, sem levantar os olhos.' } },
        { id: 'prato', t: 'Subir no prato largo para ver quanto se pesa', txt: 'O prato balança, as argolas tilintam, e o fiel desce até o fim. Ottmar anota, por hábito, o seu peso em arrobas, e a fila de lavradores olha para você com uma pena que você não esperava. Ninguém ri. Na Eira do Peso, quem sobe no prato não é brincadeira, nem quando é.' }
      ]
    },
    'lug:m2_eira/interior': {
      n: 'A Casa do Pesador',
      chamada: 'Entrar na casa do pesador',
      estrato: 'interior', variante: 'biblioteca',
      txt: {
        desc: 'Ao lado da eira, uma casa de pedra de uma sala só guarda os livros de pesagem de quarenta anos, em prateleiras, e a cama estreita do pesador, que mora com eles. Cada livro tem as aldeias, as arrobas, o que faltou e, numa coluna à parte, sem título, uma lista de nomes. A janela dá para a balança.',
        clima: ['Ottmar Grell come de pé, olhando a balança pela janela.', 'Um livro velho cai da prateleira e abre sozinho numa página de nomes.', 'A vela da mesa queima até o fim todas as noites.'],
        sentidos: { cheiro: 'papel, vela e pão duro', som: 'o vento na balança, lá fora', luz: 'uma vela e a janela' },
        gente: 'Ottmar Grell, que não recebe visitas, e as recebe.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'coluna', t: 'Ler a coluna sem título dos livros', txt: 'Nomes, com a aldeia e o número de arrobas ao lado. Quem foi pesado no prato largo e mandado ao Celeiro para pagar a diferença. Alguns nomes têm, depois, a palavra "cumprido". A maioria não tem nada. Ottmar não impede você de ler. Fica de costas, olhando a balança.' },
        { id: 'ottmar', t: 'Perguntar a Ottmar se ele olha para o prato largo', teste: { per: 'persuasao', cd: 15 }, uma: 1,
          ok: { txt: 'Ele demora a responder. "Não", diz por fim. "Quarenta anos. Nunca. Eu olho o fiel. O fiel não tem rosto." Ele vira para você, e pela primeira vez levanta os olhos de um livro. "Se um dia eu olhar, eu largo a pena. E alguém pior pega."', fx: [{ xp: 40 }] },
          falha: { txt: 'Ottmar responde com um número de arrobas, e depois com outro, e você entende que é tudo o que ele vai dizer.' } }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },
    'lug:m2_eira/alto': {
      n: 'O Cavalete da Balança',
      chamada: 'Subir no cavalete da balança',
      estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'O cavalete de ferro que segura a balança do Império é alto como duas casas, e no topo dele, ao lado do fiel, há uma plataforma onde o aferidor sobe para conferir o eixo. Daqui se vê o Campo da Balança inteiro e as filas das aldeias subindo o planalto de todas as direções, como formigas carregando migalhas. O fiel, de perto, é uma agulha de bronze do tamanho de uma lança.',
        clima: ['O fiel estremece com o vento, e parece que o planalto inteiro está sendo pesado.', 'Um gavião pousa na ponta do fiel, e a agulha mal se mexe.', 'Lá embaixo, uma aldeia inteira para de andar ao ver alguém no cavalete.'],
        sentidos: { cheiro: 'ferro e vento', som: 'o rangido do eixo', luz: 'a do planalto, sem sombra' },
        gente: 'O aferidor, quando é dia de aferir.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'eixo', t: 'Conferir o eixo da balança', teste: { per: 'investigacao', cd: 14 }, uma: 1,
          ok: { txt: 'O eixo é bom, e a agulha é justa. Mas no braço do prato largo alguém soldou, por baixo, onde ninguém vê de baixo, uma barra de ferro do tamanho de um antebraço. A balança não está errada: está ajudada. Você desce com isso na cabeça, e com ferrugem nas mãos.', fx: [{ xp: 50 }, { flag: 'amb_eira_barra' }] },
          falha: { txt: 'O eixo range, a agulha treme, e você não entende nada de balanças. Desce com ferrugem nas mãos.' } },
        { id: 'filas', t: 'Olhar as filas das aldeias subindo o planalto', txt: 'De todos os lados, em fila, devagar, com os sacos nas costas: Sequeiro, Vau-Seco, Restolhal, Grãoseco. Ninguém conversa nas filas. Daqui de cima, elas parecem raios de uma roda, e a balança é o eixo, e você entende que a Terra Magra inteira gira em volta deste cavalete.' },
        { id: 'gaviao', t: 'Tentar espantar o gavião do fiel', txt: 'O gavião olha você com um olho amarelo, sem pressa, e não sai. Lá embaixo, os balanceiros riem: o gavião é o único da Terra Magra que pesa o que quer.' }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       MOSTEIRO DO JEJUM
       ================================================================== */
    'lug:m2_jejum': {
      txt: {
        desc: 'O Mosteiro do Jejum é uma casa comprida de taipa caiada, sem horta e sem chaminé, porque não há cozinha. No pátio, monges de túnica de juta sentam em fileiras sobre esteiras, imóveis, com as costelas aparecendo pelas aberturas do pano. Os ricos de Ferrumgard pagam para que um monge jejue no lugar deles, e assim a fome do mundo fica pesando em outro prato.',
        clima: ['Um sino de madeira marca a hora em que não se come.', 'Um noviço desmaia na esteira, e dois monges o deitam de lado sem interromper a oração.', 'Uma carruagem de Ferrumgard para no portão, e um criado entrega um envelope com moedas.'],
        sentidos: { cheiro: 'cal, juta e nada de comida', som: 'o sino de madeira e respirações lentas', luz: 'branca, de pátio caiado' },
        gente: 'Monges magros, noviços das aldeias, o Abade Leôncio Farelo e os criados dos ricos que pagam.'
      },
      pontos: [
        { id: 'contrato', t: 'Perguntar ao Abade como funciona o jejum alugado', txt: 'O Abade Leôncio explica com orgulho calmo: um comerciante de sal paga sessenta dias de jejum, e um noviço jejua sessenta dias no lugar dele. O comerciante come; a fome dele fica aqui. "É uma troca justa", diz. "Os ricos ficam leves, e os noviços, ao menos, têm horário para a fome." Ele acredita no que vende.' },
        { id: 'novico', t: 'Falar com o noviço desmaiado quando ele acordar', teste: { per: 'medicina', cd: 13 }, uma: 1,
          ok: { txt: 'Você dá a ele um gole de água com mel, escondido, e ele volta a cor. Tem dezessete anos e veio de Sequeiro. Diz que jejua por um comerciante de sal, e que no fim dos sessenta dias o comerciante vai pagar à família dele um saco de grão. "É mais do que a balança deixa", diz, e sorri, e fecha os olhos.', fx: [{ xp: 30 }] },
          falha: { txt: 'Um monge velho se põe entre você e o noviço, gentil, e balança a cabeça: o noviço está jejuando por alguém, e água com mel, aqui, é roubar.' } },
        { id: 'jejuar', t: 'Oferecer-se para jejuar um dia no lugar de um noviço', txt: 'O Abade aceita, achando graça, e anota no livro. Você senta na esteira e passa o dia inteiro sem comer, ouvindo o sino de madeira, e à noite o noviço que você substituiu volta de algum lugar com as bochechas um pouco mais cheias e um pão escondido na manga, que ele divide com você em silêncio.', fx: [{ flag: 'amb_jejum_dia' }] }
      ]
    },
    'lug:m2_jejum/interior': {
      n: 'O Refeitório Sem Mesa',
      chamada: 'Entrar no refeitório do mosteiro',
      estrato: 'interior', variante: 'nave',
      txt: {
        desc: 'Dentro do mosteiro há um salão comprido que um dia foi refeitório e hoje não tem mesa, nem banco, nem prato: só um púlpito de onde o Abade lê, nas horas de comer, a lista dos ricos por quem se jejua naquele dia. Nas paredes, pregadas em fileiras, as cartas de agradecimento dos clientes, algumas com o selo de famílias de placa.',
        clima: ['O Abade lê um nome, e um monge levanta a mão: é dele aquela fome hoje.', 'Uma carta pregada na parede balança com o vento e mostra o verso, onde alguém escreveu "obrigado" de novo, a lápis.', 'O cheiro de cal é tão forte que lembra comida, só por ser cheiro.'],
        sentidos: { cheiro: 'cal e papel', som: 'uma voz lendo nomes', luz: 'janelas altas, sem vidro' },
        gente: 'Os monges, de pé em fileiras, e o Abade no púlpito.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'cartas', t: 'Ler as cartas de agradecimento', txt: '"Ao santo mosteiro, pelos quarenta dias da minha dieta, que fizeram muito bem à minha gota." "Pelo jejum do luto da minha mãe, que eu não tive tempo de fazer." "Pela fome da semana da Ceia, que é mais pesada." Uma delas, da Casa Ferrate, pede desculpas por não poder pagar a última quinzena.' },
        { id: 'lista', t: 'Ouvir a lista dos ricos por quem se jejua hoje', teste: { per: 'historia', cd: 13 }, uma: 1,
          ok: { txt: 'Você reconhece três nomes de famílias de placa de Ferrumgard, um juiz de brasa e o intendente de uma vila-modelo da costa. E, no fim da lista, lido mais baixo, um nome que o Abade pula, e depois volta e lê, e que você tem certeza de ser de alguém do palácio.', fx: [{ xp: 30 }] },
          falha: { txt: 'São nomes de gente rica, e nenhum diz nada a você. Os monges, a cada nome, baixam a cabeça um pouco mais.' } }
      ],
      musica: 'conversa', luz: 'dia', perigo: 0
    },
    'lug:m2_jejum/alto': {
      n: 'O Sino de Madeira',
      chamada: 'Subir à torre do sino de madeira',
      estrato: 'alto', variante: 'campanario',
      txt: {
        desc: 'O mosteiro não tem sino de bronze: tem um tronco oco pendurado numa torrezinha de taipa, que se bate com um malho para marcar as horas em que não se come. Do alto se vê o Campo da Balança e, a leste, a estrada por onde chegam as carruagens de Ferrumgard com os envelopes de moedas. O sineiro é um monge tão magro que o vento balança a túnica dele como bandeira.',
        clima: ['O malho bate o tronco, e o som oco atravessa o planalto.', 'Uma carruagem aparece no horizonte, e o sineiro bate uma vez a mais, por conta própria.', 'O vento faz o tronco girar devagar na corda.'],
        sentidos: { cheiro: 'madeira seca e poeira', som: 'o tronco oco', luz: 'a do planalto' },
        gente: 'O sineiro, Irmão Taquara, que não come há onze dias por um juiz.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'bater', t: 'Bater o sino de madeira na hora certa', teste: { atr: 'for', cd: 12 }, uma: 1,
          ok: { txt: 'O tronco responde com um som fundo, que vai até a Eira do Peso e volta. Lá embaixo, no pátio, os monges baixam a cabeça ao mesmo tempo. Irmão Taquara agradece: hoje ele não tinha força para o malho.', fx: [{ xp: 20 }] },
          falha: { txt: 'O malho escorrega e o tronco gira, e o som sai torto, fora de hora. Lá embaixo, dois monges levantam a cabeça, confusos, achando que era hora de comer.' } },
        { id: 'taquara', t: 'Conversar com Irmão Taquara', txt: 'Ele jejua por um juiz de brasa que gosta de comer. Onze dias. Diz que no começo era difícil, e depois vira um silêncio na barriga, e depois um silêncio em tudo. "Os ricos acham que estão me pagando para eu passar fome", diz. "Eles estão me pagando para eu ficar com o silêncio deles." Ele sorri. "É o melhor negócio do Império."' }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       SEARA NEGRA
       ================================================================== */
    'lug:m2_seara': {
      txt: {
        desc: 'O trigo da Seara Negra é a coisa mais viva da Terra Magra: alto até o peito, preto como piche, com espigas tão pesadas que vergam até o chão, num campo que foi vala comum no ano da grande fome. Tem cheiro de pão e de terra revirada. Os coletores de Ferro não tocam nele; os famintos tocam, ao anoitecer, com foices e sacos de juta.',
        clima: ['O vento passa pelo trigo preto e o trigo não balança: inclina, devagar, para o lado de quem olha.', 'Uma velha de chapéu de palha conta os famintos que chegam, e os divide em fileiras.', 'Um homem colhe uma espiga, morde um grão e fecha os olhos como quem ouve uma voz.'],
        sentidos: { cheiro: 'pão escuro e terra revirada', som: 'o trigo roçando, e às vezes um sussurro que não é vento', luz: 'o fim da tarde, que no trigo preto parece noite' },
        gente: 'Famintos de três aldeias, a velha Belarmina Torrão, que organiza a colheita, e o cura da seara, que benze o trigo.'
      },
      pontos: [
        { id: 'colher', t: 'Ajudar os famintos a colher ao anoitecer', teste: { per: 'atletismo', cd: 12 }, uma: 1,
          ok: { txt: 'A foice passa no trigo preto como em cabelo. As espigas pesam como pedras e caem nos sacos com um barulho mole. Belarmina divide a colheita em partes iguais, uma para cada boca, e dá uma parte a vocês, sem perguntar se querem.', fx: [{ item: 'racao', q: 2 }, { xp: 20 }] },
          falha: { txt: 'A foice prende num feixe de raízes, grossas e retorcidas, que não são de trigo. Você puxa, e do chão vem uma resistência de mão fechada. Belarmina põe a mão no seu braço: "Aí não. Colhe mais para lá."' } },
        { id: 'espiga', t: 'Morder um grão de trigo preto, como o homem', teste: { sv: 'sab', cd: 13 }, uma: 1,
          ok: { txt: 'O grão é doce e farinhento, e por um instante você ouve, bem perto do ouvido, uma voz de velho dizendo um nome que não é o seu, com carinho. Depois passa. Você entende por que eles comem: não é só fome. É companhia.', fx: [{ xp: 25 }] },
          falha: { txt: 'O grão é doce, e a voz no seu ouvido não para quando deveria. Você passa a noite ouvindo alguém contar, baixinho, os nomes de uma aldeia inteira.', fx: [{ cond: 'amedrontado' }] } },
        { id: 'cura', t: 'Ver o cura benzer o trigo preto', txt: 'Ele anda entre as fileiras com um ramo molhado e reza para Messália, a Mãe do Trigo, o nome que a Terra Magra não diz. Os famintos não respondem à reza, mas abrem caminho para ele. Quando ele termina, Belarmina decide quem colhe hoje, e ele não discute.' }
      ]
    },
    'lug:m2_seara/subsolo': {
      n: 'A Vala Debaixo do Trigo',
      chamada: 'Descer entre as raízes do trigo preto',
      estrato: 'subsolo', variante: 'raizes',
      txt: {
        desc: 'Por um buraco aberto pela chuva na beira da seara se desce às raízes do trigo preto, e as raízes descem muito mais do que trigo devia descer. Lá embaixo, na terra escura, elas se enrolam em volta da vala da grande fome: ossos deitados lado a lado, de mãos dadas, como foram jogados, e o trigo bebe deles. A terra aqui é quente, e respira.',
        clima: ['Uma raiz se mexe devagar, como um dedo procurando alguma coisa no escuro.', 'Um sussurro passa de osso em osso, como uma conversa de vizinhos.', 'A terra do teto pinga uma gota preta, que cheira a pão.'],
        sentidos: { cheiro: 'terra quente, pão e osso', som: 'sussurros, e o estalo de raízes crescendo', luz: 'nenhuma' },
        gente: 'Os da vala, que não levantam, e as raízes, que sim.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'maos', t: 'Olhar os mortos da vala de mãos dadas', txt: 'Foram jogados às pressas, no inverno da fome, e caíram como estavam: de mãos dadas, famílias inteiras, vizinhos com vizinhos. As raízes do trigo passam entre os dedos deles sem desfazer nenhuma mão. Os famintos lá de cima não sabem disso. Ou sabem, e é por isso que colhem com tanto cuidado.' },
        { id: 'raiz', t: 'Cortar uma raiz grossa para ver o que tem dentro', teste: { sv: 'con', cd: 14 }, uma: 1,
          ok: { txt: 'A raiz sangra uma seiva preta e doce, e o trigo inteiro lá em cima estremece. Você recua a tempo, antes que as outras raízes cheguem. A seiva, no frasco, cheira a pão quente, e nenhum alquimista vai querer comprar.', fx: [{ xp: 30 }] },
          falha: { txt: 'A raiz cortada se enrola no seu pulso, e outras vêm atrás, devagar, sem raiva, como quem segura uma mão.', fx: [{ dano: '1d8', t: 'cont' }] } },
        { id: 'falar', t: 'Dizer em voz alta um nome de aldeia da Terra Magra', txt: 'Você diz "Grão Bom", o nome velho de Grãoseco. O sussurro da vala para. Depois recomeça, mais alto, e é uma palavra só, repetida por muitas bocas, de osso em osso: o mesmo nome, de volta, com saudade. Vocês sobem em silêncio.' },
        { id: 'carnicais', t: 'Enfrentar os que vêm comer na vala', luta: { inim: [['carnical', 3]] } }
      ],
      encontros: [{ p: 2, g: [['carnical', 2]] }, { p: 1, g: [['larva_fome', 4]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },
    'lug:m2_seara/ceu': {
      n: 'O Céu dos que Sonham',
      chamada: 'Deitar no trigo preto e olhar o céu',
      estrato: 'ceu', variante: 'mitico',
      txt: {
        desc: 'Deitado no meio do trigo preto, com as espigas fechando o céu em volta como uma moldura, o que se vê lá em cima não é a Abóbada de Ferro: é um céu de noite de festa de colheita, de antes, com estrelas que piscam. Os searistas dizem que é o céu que os mortos da vala lembram. Quem olha muito tempo adormece, e sonha com uma mesa comprida, de pão inteiro, onde todo mundo come junto.',
        clima: ['Uma estrela pisca, coisa que estrela de Ferro não faz.', 'Ao longe, uma música de colheita, de flauta e tambor, que ninguém está tocando.', 'O trigo em volta se fecha devagar, como pálpebras.'],
        sentidos: { cheiro: 'pão e terra', som: 'uma festa muito longe', luz: 'estrelas que piscam' },
        gente: 'Os que sonham, deitados no trigo, sorrindo.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'sonhar', t: 'Deixar-se adormecer olhando o céu', teste: { sv: 'sab', cd: 14 }, uma: 1,
          ok: { txt: 'Você sonha com a festa: trigo amarelo, pão branco, gente dançando na eira sem balança. Ninguém pede nada a ninguém. Quando acorda, o céu é de ferro de novo, mas você descansou como não descansava há muito tempo.', fx: [{ cura: '2d6', em: 'todos' }, { xp: 30 }] },
          falha: { txt: 'Você sonha com a festa, e na festa todos te chamam por outro nome, e você responde. Acorda com o rosto molhado e a impressão de ter deixado alguém lá.', fx: [{ cond: 'amedrontado' }] } },
        { id: 'estrela', t: 'Contar as estrelas que piscam', txt: 'São poucas, e piscam devagar, como olhos de quem está quase dormindo. Belarmina, se estiver por perto, diz que cada uma é um da vala que ainda lembra de como era. "Quando a última parar de piscar", diz, "o trigo daqui vai ficar cinzento como o resto."' }
      ],
      musica: 'ceu', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       MOINHO DOS OSSOS
       ================================================================== */
    'lug:m2_moinho_ossos': {
      txt: {
        desc: 'O Moinho dos Ossos é de pedra, com uma roda de água que gira num riacho quase seco e range como dente em osso. Pelas frestas da porta sai um pó branco e fino que gruda na garganta. Na estrada, esperando a vez, há uma fila de carroças, cada uma com um ou dois corpos enrolados em juta, e as famílias voltam para casa com um saco de farinha.',
        clima: ['A roda range, e a fila de carroças anda um corpo.', 'O moleiro sai na porta branco da cabeça aos pés, como uma estátua de farinha, e chama o próximo.', 'Um saco de farinha de osso passa de mão em mão até uma carroça, e a mãe da família o abraça.'],
        sentidos: { cheiro: 'pó de osso, água parada e pão', som: 'a mó girando e a roda rangendo', luz: 'branca de pó, mesmo no sol' },
        gente: 'Famílias com os seus mortos, o Mestre Expedito Moega e os ajudantes dele, brancos como fantasmas.'
      },
      pontos: [
        { id: 'expedito', t: 'Ouvir o moleiro explicar o ofício', txt: '"Morto moído não levanta", diz Mestre Expedito, sem que ninguém pergunte. "E a farinha de osso engrossa o pão de quem não tem trigo. É caridade." Ele cobra pela caridade: um terço da farinha fica com o moinho. "Moinho também come", diz, e sorri com dentes brancos de pó.' },
        { id: 'fila', t: 'Ajudar uma família a descarregar o seu morto', fx: [{ rep: 'povo', v: 1 }], txt: 'É um velho magro, leve como palha. A família não chora: está cansada demais. A filha mais velha pede que vocês esperem com ela enquanto a mó gira, porque não quer ficar sozinha ouvindo. Vocês esperam. No fim, ela recebe o saco e diz o nome do pai para o saco, baixinho.' },
        { id: 'po', t: 'Respirar fundo o pó branco do moinho', teste: { sv: 'con', cd: 12 }, uma: 1,
          ok: { txt: 'Você tosse, espirra e lava a boca no riacho, e passa. O pó é só pó. Os ajudantes do moinho, que respiram isso o dia inteiro, riem da sua careta, com a voz rouca de quem também já tossiu assim, um dia.', fx: [{ xp: 10 }] },
          falha: { txt: 'O pó desce até o fundo do peito e fica. Você passa o resto do dia tossindo branco, e à noite sonha com uma mó girando.', fx: [{ dano: '1d4', t: 'ven' }] } }
      ]
    },
    'lug:m2_moinho_ossos/interior': {
      n: 'A Casa da Mó',
      chamada: 'Entrar na casa da mó',
      estrato: 'interior', variante: 'oficina',
      txt: {
        desc: 'Dentro do moinho, a mó de pedra gira sobre a outra com um som que se sente nos dentes, e o ar é tão branco que as lamparinas parecem luas na névoa. Os ajudantes alimentam a mó com o que vem da fila, devagar, e peneiram a farinha em sacos. Num canto, um celeiro de tábuas guarda os que ainda esperam a vez.',
        clima: ['A mó para por um instante, e o silêncio é pior que o barulho.', 'Um ajudante assobia enquanto peneira, e outro manda calar.', 'No celeiro do canto, uma tábua range por dentro.'],
        sentidos: { cheiro: 'pó de osso e suor', som: 'a mó, que se sente nos dentes', luz: 'lamparinas na névoa branca' },
        gente: 'Os ajudantes do moinho, brancos de pó, e Mestre Expedito, que confere cada saco.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'mo', t: 'Olhar a mó girar de perto', txt: 'A pedra de cima gira sobre a de baixo, e o que entra sai como farinha fina. Não há sangue: os corpos chegam secos, de fome. É isso que deixa tudo mais terrível, e é isso que deixa o moinho possível. Um ajudante diz que, no começo, ele chorava. Agora ele conta: um corpo, um saco e um terço.' },
        { id: 'celeiro', t: 'Escutar a tábua que range no celeiro do canto', teste: { per: 'percepcao', cd: 13 }, uma: 1,
          ok: { txt: 'Não é um morto se mexendo: é o vento entrando por uma fresta. Mas, ao olhar pela fresta, você vê que um dos volumes enrolados em juta tem os pés descalços, e os pés estão rosados, de quem ainda tem sangue. Você conta ao Mestre Expedito, e ele empalidece debaixo do pó.', fx: [{ xp: 40 }, { flag: 'amb_moinho_vivo' }] },
          falha: { txt: 'A tábua range de novo, e um ajudante diz, sem levantar os olhos da peneira: "É o vento. Aqui é sempre o vento."' } }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },
    'lug:m2_moinho_ossos/alto': {
      n: 'A Roda do Moinho',
      chamada: 'Subir na estrutura da roda',
      estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'Pela escada da casa da roda se chega ao alto do moinho, onde o eixo grosso da roda entra na parede e a água do riacho quase seco é levada por uma calha de madeira. Daqui de cima a fila de carroças parece um cortejo sem fim, e o pó branco sobe do telhado como fumaça de casa. O riacho está tão baixo que a roda mal gira.',
        clima: ['A roda para por falta de água, e lá embaixo a mó para junto.', 'Um ajudante joga baldes de água na calha para a roda voltar a andar.', 'Corvos esperam no telhado, mas não descem: o pó afasta até eles.'],
        sentidos: { cheiro: 'madeira molhada e pó', som: 'a roda rangendo e a água escassa', luz: 'branca, de pó no ar' },
        gente: 'Um ajudante com baldes, que reza para chover.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'calha', t: 'Ajudar a encher a calha para a roda girar', teste: { per: 'atletismo', cd: 12 }, uma: 1,
          ok: { txt: 'Balde atrás de balde, a calha enche, a roda geme e gira, e lá embaixo a mó volta a andar. O ajudante agradece e, depois, fica olhando a roda com uma cara de quem não sabe se devia ter agradecido.', fx: [{ xp: 20 }] },
          falha: { txt: 'Um balde escorrega e cai na roda, que para de vez, e o ajudante passa uma hora tirando o balde dos raios, xingando a seca.' } },
        { id: 'cortejo', t: 'Olhar a fila de carroças lá de cima', txt: 'Daqui ela não parece uma fila: parece um cortejo, comprido, lento, de gente a pé atrás de carroças com volumes de juta. Não há música nem reza. Só a roda, e o pó, e de vez em quando alguém que para, sai da fila, olha o moinho e volta.' }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       FEIRA DOS BRAÇOS
       ================================================================== */
    'lug:m2_feira_bracos': {
      txt: {
        desc: 'A Feira dos Braços é uma estrada de terra com gente sentada dos dois lados, cada um com uma placa de tábua pendurada no pescoço, escrita a carvão: o que sabe fazer e por quanto tempo se vende. Os compradores andam pelo meio devagar, apalpando braços, olhando dentes. Paga-se em comida.',
        clima: ['Um comprador aperta o braço de um rapaz como quem aperta uma fruta, e segue.', 'Uma velha de placa no pescoço dorme sentada, e alguém risca o preço dela para baixo.', 'Um carro de Durnhal chega, e toda a estrada se endireita.'],
        sentidos: { cheiro: 'poeira, suor e pão de cevada', som: 'pregões baixos e ofertas ditas no ouvido', luz: 'sol de estrada, sem sombra' },
        gente: 'Os que se vendem, os que compram, um feitor de Durnhal de casaco bom e as famílias que esperam atrás de quem se vende.'
      },
      historia: {
        fundacao: 'A Feira começou como um ponto de contratar ceifeiros na época da colheita, quando a Terra Magra ainda tinha colheita. Quando o trigo ficou cinzento, os ceifeiros continuaram vindo, e a feira continuou, só que o tempo do contrato foi ficando mais longo e o preço, mais curto.',
        ferida: 'No inverno da grande fome, uma família inteira se vendeu de uma vez, por um saco, para um feitor de Durnhal, e nunca voltou. Desde então ninguém se vende com a família junto: cada um vende o próprio braço, e os outros esperam.',
        agora: 'A feira funciona todos os dias que não chove, e não chove nunca. Os mais baratos são os velhos; os mais caros, os que ainda têm dentes. Os compradores vêm de Durnhal, do Celeiro, das granjas, e de lugares que não dizem.',
        segredo: 'Os que se vendem combinam os preços à noite, numa fogueira atrás da estrada, para que ninguém se venda barato demais e derrube os outros. É a única coisa na Terra Magra que funciona como um sindicato, e o Império ainda não percebeu.',
        quem: [
          { n: 'Feitor Rupprecht Kern', papel: 'comprador de Durnhal de casaco bom', quer: 'braços baratos que durem um inverno inteiro', teme: 'voltar a Ferrumgard com menos do que prometeu' },
          { n: 'Lindalva Placa', papel: 'a que escreve as placas para quem não sabe escrever', quer: 'escrever uma placa que diga "não se vende"', teme: 'escrever a própria' },
          { n: 'Velho Teotônio', papel: 'o mais barato da feira, por ser o mais velho', quer: 'ser comprado antes do inverno, para a neta comer', teme: 'que ninguém compre' }
        ]
      },
      pontos: [
        { id: 'placas', t: 'Ler as placas, uma por uma', txt: '"Ceifo e debulho. Um inverno por um saco." "Cozinho para vinte. Por comida." "Sei calar." "Sei contar até mil e de volta." "Tiro pedra de poço." "Cuido de doente." "Faço o que mandar." Esta última está pendurada no pescoço de uma mulher que não levanta os olhos.' },
        { id: 'teotonio', t: 'Comprar o braço do velho Teotônio por um dia', se: { ouro: 1 }, mostrar: 'Um dia de trabalho custa 1 po em comida', uma: 1, fx: [{ ouro: -1 }, { rep: 'povo', v: 1 }, { xp: 25 }], txt: 'Vocês compram um dia do velho, e não mandam fazer nada. Ele não entende, e depois entende, e chora sem barulho. A neta, que esperava atrás dele, come o primeiro pão inteiro da semana. A Feira inteira olha, e ninguém comenta.' },
        { id: 'fogueira', t: 'Seguir os que se vendem até a fogueira atrás da estrada', teste: { per: 'furtividade', cd: 14 }, uma: 1,
          ok: { txt: 'Na fogueira, à noite, os que se vendem combinam os preços: ninguém aceita menos que um saco por inverno, ninguém se vende com a família junto, e quem é comprado pelo Feitor conta aos outros como é o trabalho. Lindalva escreve as placas do dia seguinte. Vocês saem sem ser vistos, e com vontade de ter visto mais.', fx: [{ xp: 30 }] },
          falha: { txt: 'A conversa da fogueira para quando vocês chegam perto. Alguém joga terra no fogo, e todos voltam para a estrada, cada um para o seu lugar, como se nada.' } }
      ]
    },
    'lug:m2_feira_bracos/interior': {
      n: 'A Tenda do Contrato',
      chamada: 'Entrar na tenda do contrato',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'No fim da estrada, uma tenda de lona remendada serve de taverna e de cartório: num lado, um barril de cerveja rala e bancos; no outro, uma mesa onde um escrivão de Durnhal registra cada contrato, com o nome, o tempo e o preço. Os compradores bebem enquanto o escrivão escreve. Os vendidos esperam do lado de fora.',
        clima: ['O escrivão sopra a tinta de um contrato e diz "consta".', 'O Feitor de Durnhal brinda com um comprador do Celeiro, de copos baixos.', 'Uma mulher espera do lado de fora da lona, com a sombra dela entrando pela abertura.'],
        gente: 'Compradores, o escrivão do contrato e, às vezes, quem foi vendido, entrando para assinar com o dedo.'
      },
      pontos: [
        { id: 'contrato', t: 'Ler um contrato por cima do ombro do escrivão', txt: '"Fulgêncio, de Restolhal, braço de ceifeiro, vende-se por dois invernos, preço três sacos, pago à mulher. Fiador: ninguém." No fim, o dedo do vendido, sujo de tinta, no lugar do nome. O escrivão explica que, sem fiador, se o vendido fugir, a mulher devolve os sacos. "Ou vai no lugar", diz, sem maldade, e sopra a tinta.' },
        { id: 'feitor', t: 'Beber com o Feitor de Durnhal e perguntar para onde vão os comprados', teste: { per: 'enganacao', cd: 14 }, uma: 1,
          ok: { txt: 'Depois da terceira caneca, o Feitor conta: metade vai para as granjas, metade para o Celeiro, e uns poucos, os que sabem calar, para lugares que ele não diz. "Pagam o dobro pelos que sabem calar", diz, rindo. "Calar é o ofício mais bem pago da Terra Magra."', fx: [{ xp: 30 }] },
          falha: { txt: 'O Feitor bebe tudo o que vocês pagam e responde só sobre o tempo, e sobre o preço do trigo em Ferrumgard, e vai embora antes da conta.', fx: [{ ouro: -1 }] } }
      ]
    },

    /* ==================================================================
       CÁRCERE DO GRÃO
       ================================================================== */
    'lug:m2_carcere': {
      txt: {
        desc: 'O Cárcere do Grão é uma fortaleza baixa de pedra cinzenta, comprida como um celeiro, com as celas viradas para a estrada para que todos vejam. Do lado de fora de cada grade pende um saco de trigo, pendurado num gancho, a um braço e meio das mãos dos presos. É a pena: olhar o trigo até confessar onde está o resto.',
        clima: ['Um preso estende o braço pela grade até o ombro doer, e o saco continua longe.', 'O vento balança os sacos, e as cordas rangem todas juntas.', 'Um corvo pousa num saco, bica o pano e voa, e a cela inteira olha o grão que caiu no chão.'],
        sentidos: { cheiro: 'trigo bom e pedra fria', som: 'cordas rangendo e alguém contando os grãos que caem', luz: 'a da estrada, entrando pelas grades' },
        gente: 'Famílias presas, o Alcaide Gerolt Sturm, educado e cansado, e guardas que não olham para os sacos.'
      },
      pontos: [
        { id: 'sacos', t: 'Olhar os sacos pendurados diante das grades', txt: 'Cada saco é de trigo bom, amarelo, coisa que a Terra Magra não vê. Ficam pendurados até o trigo apodrecer, e então são trocados por outros, frescos, para a pena continuar justa. Os presos sabem o dia da troca, e nesse dia nenhum deles dorme.' },
        { id: 'grao', t: 'Empurrar com o pé, para dentro da cela, os grãos que caíram no chão', teste: { per: 'furtividade', cd: 13 }, uma: 1,
          ok: { txt: 'Um punhado de grãos rola pela poeira e passa por baixo da grade. Uma mão magra recolhe, um por um, e divide com a cela ao lado. Ninguém diz obrigado: aqui, agradecer em voz alta é confessar.', fx: [{ xp: 30 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'Um guarda vê e, sem raiva, varre os grãos de volta para longe com a bota. "Grão no chão é do Rei", diz, e volta para a sombra.' } },
        { id: 'alcaide', t: 'Conversar com o Alcaide Gerolt Sturm', txt: 'Ele recebe vocês com cortesia de Durnhal e uma caneca de água. Diz que cumpre ordens, e que as ordens vêm em cartas do Celeiro, e as mãos dele tremem um pouco quando fala das cartas. "Eu não pendurei nenhum saco", diz. "Eu só não tiro." Ele parece achar que isso é diferente.' }
      ]
    },
    'lug:m2_carcere/alto': {
      n: 'O Telhado das Celas',
      chamada: 'Subir ao telhado do Cárcere',
      estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'O telhado do Cárcere é uma passarela de pedra sobre a fileira de celas, de onde os guardas vigiam a estrada e as grades ao mesmo tempo. Daqui os sacos de trigo parecem lanternas apagadas, um diante de cada cela. Quem anda devagar ouve, pelas frestas do telhado, as famílias lá embaixo conversando em voz baixa.',
        clima: ['Pelas frestas sobe a voz de uma mãe contando uma história para alguém dormir.', 'Um guarda cochila sentado, com a besta no colo.', 'Ao longe, no sul, o céu do Cinzal começa a ficar laranja.'],
        sentidos: { cheiro: 'pedra quente e trigo', som: 'vozes baixas que sobem pelas frestas', luz: 'a do campo, larga' },
        gente: 'Guardas de turno, e as vozes de baixo.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'frestas', t: 'Escutar pelas frestas do telhado', txt: 'Numa cela, uma família conta, baixinho, onde está o trigo do inverno da aldeia, para os filhos decorarem, caso os pais não saiam. Numa outra, um velho reza para Messália, o nome que não se diz. Numa terceira, alguém ri, sozinho, de uma lembrança, e o riso vai e volta como maré.' },
        { id: 'corda', t: 'Soltar a corda de um saco para ele cair perto da grade', teste: { per: 'prestidigitacao', cd: 15 }, uma: 1,
          ok: { txt: 'A corda escorrega no gancho, e o saco desce um palmo, e mais um, até encostar nas grades. Lá embaixo, mãos puxam o pano, rasgam, e o trigo entra na cela como água. O guarda acorda tarde demais e fica olhando o saco vazio sem saber o que escrever.', fx: [{ xp: 50 }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }] },
          falha: { txt: 'A corda prende, e o guarda acorda com o barulho. Ele não atira: aponta a besta e espera você soltar a corda e descer.' } }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_carcere/subsolo': {
      n: 'As Celas de Baixo',
      chamada: 'Descer às celas de baixo do Cárcere',
      estrato: 'subsolo', variante: 'masmorra',
      txt: {
        desc: 'Debaixo das celas da estrada há outras, sem janela e sem saco de trigo, para os que já confessaram e não têm mais nada a dizer, e para os que nunca vão dizer. O ar é parado, a palha é velha, e de vez em quando, lá do fundo, vem um barulho de raspar que os guardas atribuem aos ratos.',
        clima: ['Uma voz pede água, e outra, de mais longe, pede silêncio.', 'O raspar do fundo para quando a tocha chega perto, e recomeça quando ela vai embora.', 'Um rato passa correndo para cima, como quem foge de alguma coisa.'],
        sentidos: { cheiro: 'palha velha, gente e terra', som: 'raspar, gotas e uma voz', luz: 'tochas de guarda, raras' },
        gente: 'Presos esquecidos e um carcereiro que desce só uma vez por dia.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'esquecido', t: 'Falar com um preso que já confessou', txt: 'Ele confessou na segunda semana, e o trigo que ele escondia foi achado, e mesmo assim ele está aqui, três anos depois. "Ninguém mandou soltar", diz. "Confessar não estava no papel. Só a pena." Ele pede uma coisa só: que alguém diga à mulher dele, em Vale-Fundo, que ele confessou para ela não ter de confessar.' },
        { id: 'raspar', t: 'Descobrir o que raspa no fundo', luta: { inim: [['srd_ankheg', 1], ['srd_rato_gigante', 3]] } },
        { id: 'masmorra', t: 'Explorar os corredores mais fundos do Cárcere', acao: 'masmorra', desc: 'As profundezas do Cárcere do Grão' }
      ],
      encontros: [{ p: 2, g: [['srd_rato_gigante', 3]] }, { p: 1, g: [['srd_ankheg', 1]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       RESTOLHO
       ================================================================== */
    'lug:m2_restolho': {
      txt: {
        desc: 'Restolho é a aldeia dos respigadores, a gente que anda atrás dos ceifeiros e das carroças do Celeiro catando as espigas caídas, e fica na beira das terras do Rei, onde a estrada das carroças faz a curva. Na entrada há um poste com as mãos secas dos que foram pegos, pregadas pelo pulso, uma ao lado da outra, como luvas num varal. Debaixo do poste, alguém sempre deixa uma tigela de sopa rala para a Santa Respiga.',
        clima: ['Uma carroça do Celeiro passa rangendo, e meia aldeia sai atrás dela, de saquinho no pescoço, sem correr.', 'O vento balança as mãos secas do poste, e elas batem umas nas outras.', 'Uma velha troca a tigela da Santa Respiga por uma nova, e come o resto da antiga.'],
        sentidos: { cheiro: 'poeira de estrada e sopa de respigo', som: 'rodas de carroça e passos atrás delas', luz: 'a da curva da estrada, cheia de pó' },
        gente: 'Respigadores de chapéu de palha e saquinho no pescoço, meirinhos do Celeiro e a velha Sebastiana Farelo.'
      },
      historia: {
        fundacao: 'Restolho nasceu na curva da estrada porque é ali que as carroças do Celeiro balançam mais, e é ali que mais grão cai. Os primeiros respigadores eram de aldeias que perderam a terra para o Rei, e ficaram onde a terra do Rei deixava cair alguma coisa.',
        ferida: 'A lei do Rei diz que espiga no chão é do Celeiro. Quando a meirinha nova chegou, mandou pregar no poste da entrada as mãos dos que fossem pegos, e o poste encheu num ano. Desde então os respigadores catam com uma mão só, a esquerda, para guardar a direita.',
        agora: 'A aldeia vive do que cai e do que a Santa Respiga, a santa que nenhum padre reconhece, deixa cair. Os meirinhos contam os grãos de cada saquinho na entrada e na saída das terras do Rei, e os respigadores aprenderam a esconder grão onde meirinho não conta.',
        segredo: 'A Santa Respiga não existe: foi inventada por uma respigadora velha para que a tigela debaixo do poste tivesse uma desculpa. Quem come a sopa da tigela à noite são os que tiveram a mão pregada, e não têm mais como respigar.',
        quem: [
          { n: 'Sebastiana Farelo', papel: 'respigadora velha de chapéu de palha', quer: 'que nenhuma mão nova vá para o poste enquanto ela viver', teme: 'cair na estrada e não levantar a tempo da próxima carroça' },
          { n: 'Ermelinda Trigal', papel: 'meirinha do Celeiro, a que mandou pregar as mãos', quer: 'que a conta de grão do Celeiro feche sem faltar um', teme: 'que descubram quanto grão cai das carroças de propósito' },
          { n: 'Benedito Mão-Só', papel: 'respigador de uma mão, que faz as tigelas da Santa', quer: 'que a aldeia continue deixando sopa debaixo do poste', teme: 'o inverno em que ninguém tiver o que deixar' }
        ]
      },
      pontos: [
        { id: 'poste', t: 'Olhar as mãos pregadas no poste', txt: 'Secas, escuras, de dedos dobrados. Algumas têm anéis de casamento de latão, que ninguém tirou, e uma ainda segura, entre os dedos dobrados, uma espiga seca. Debaixo do poste, a tigela da Santa Respiga, com sopa rala e terra no fundo, e uma colher de pau.' },
        { id: 'respigar', t: 'Respigar atrás de uma carroça do Celeiro', teste: { per: 'furtividade', cd: 14 }, uma: 1,
          ok: { txt: 'Você aprende com Sebastiana: catar com a esquerda, guardar no forro do chapéu, nunca no saquinho, que o meirinho conta. No fim da tarde, há um punhado de grão no seu chapéu e o meirinho não achou nada.', fx: [{ item: 'racao' }, { xp: 25 }] },
          falha: { txt: 'O meirinho da carroça conta os grãos do seu saquinho em voz alta, um por um, e manda devolver ao chão. Sebastiana, ao seu lado, finge que não te conhece, para não ter a mão contada junto.' } },
        { id: 'tigela', t: 'Deixar alguma coisa na tigela da Santa Respiga', fx: [{ rep: 'povo', v: 1 }], txt: 'Você esfarela um pedaço de pão na tigela. De noite, quando ninguém olha, uma mão só, a esquerda, vem buscar. De manhã, a tigela está limpa, e alguém deixou nela, em troca, uma espiga inteira.' }
      ]
    },
    'lug:m2_restolho/interior': {
      n: 'A Espiga Caída',
      chamada: 'Entrar na taverna da Espiga Caída',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A taverna de Restolho é uma sala de taipa com uma espiga de bronze pendurada na porta, roubada, dizem, do portão do Celeiro do Rei numa noite de festa de antigamente. Serve cerveja de respigo, fermentada do grão que cai, e pão de cevada misturado com o que se acha. Os respigadores contam ali, rindo, os grãos que o meirinho não achou.',
        clima: ['Um respigador tira do forro do chapéu um punhado de grão e o põe no balcão, como moeda.', 'Alguém imita a meirinha contando grãos em voz alta, e a sala inteira ri.', 'A espiga de bronze da porta tilinta quando o vento bate.'],
        gente: 'Respigadores de chapéu de palha e mãos ágeis, e Benedito Mão-Só, no canto, fazendo tigelas de barro com uma mão.'
      },
      pontos: [
        { id: 'comer', t: 'Pagar a cerveja com grão, como os respigadores', se: { item: 'racao' }, mostrar: 'Aqui se paga com grão: é preciso ter uma ração', fx: [{ tira: 'racao' }, { cura: '1d4', em: 'todos' }], txt: 'O taverneiro aceita o seu punho de grão como se fosse ouro e serve cerveja de respigo para todos. É azeda, turva e boa, e a sala inteira levanta as canecas para vocês, porque quem paga com grão, em Restolho, é dos nossos.' },
        { id: 'benedito', t: 'Conversar com Benedito Mão-Só', txt: 'Ele faz as tigelas da Santa Respiga com uma mão só, girando o barro no joelho. Perdeu a direita no poste há nove anos. "A Santa me deu a esquerda", diz, rindo. "Antes eu era destro." Quando você pergunta se a Santa existe, ele para o barro e olha para você. "Agora existe", diz. "A gente fez."' }
      ]
    },
    'lug:m2_restolho/subsolo': {
      n: 'O Celeiro dos Chapéus',
      chamada: 'Descer ao esconderijo dos respigadores',
      estrato: 'subsolo', variante: 'porao',
      txt: {
        desc: 'Debaixo do chão de uma casa de taipa, por um alçapão coberto de palha, os respigadores guardam o grão que o meirinho não achou: um porão pequeno de paredes de barro com potes enterrados até a boca, cada um com o nome de uma família riscado na tampa. É o celeiro de Restolho, punhado por punhado, de chapéu em chapéu, há nove anos.',
        clima: ['Uma tampa de pote range quando alguém respira perto.', 'Um rato fareja na boca de um pote e é espantado por uma mão rápida.', 'Lá em cima, passos, e todos aqui embaixo prendem o ar.'],
        sentidos: { cheiro: 'grão seco e barro', som: 'quase nada: aqui se fala baixo', luz: 'uma vela de sebo' },
        gente: 'Sebastiana, que guarda a chave do alçapão, e quem ela deixar descer.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'potes', t: 'Contar os potes de grão', teste: { per: 'investigacao', cd: 13 }, uma: 1,
          ok: { txt: 'Quarenta e um potes, um por família, e mais um, sem nome, cheio até a boca: o da Santa Respiga, para quem perdeu a mão. Sebastiana explica que, se um dia o Celeiro achar este porão, a aldeia inteira vai para o poste. "Por isso a gente cata com cuidado", diz. "Cada grão aqui é uma mão."', fx: [{ xp: 30 }] },
          falha: { txt: 'Você perde a conta no escuro, e Sebastiana, impaciente, diz o número: quarenta e dois. "Um é da Santa", acrescenta, e fecha o assunto.' } },
        { id: 'deixar', t: 'Deixar uma ração no pote da Santa Respiga', se: { item: 'racao' }, mostrar: 'É preciso ter uma ração', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }, { xp: 25 }], txt: 'Você despeja a sua ração no pote sem nome. Sebastiana olha, aperta os lábios e não agradece, porque agradecer é admitir que o pote existe. Mas na saída, no alçapão, ela segura o seu braço com a mão esquerda por um instante, forte.' },
        { id: 'ratos', t: 'Enfrentar os ratos que acharam o porão', luta: { inim: [['srd_rato_gigante', 3]] } }
      ],
      encontros: [{ p: 1, g: [['srd_rato_gigante', 2]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       COLETORIA DO REI
       ================================================================== */
    'lug:m2_coletoria': {
      txt: {
        desc: 'A Coletoria do Rei é uma casa-forte quadrada, de pedra sem reboco, com estrebaria para vinte cavalos e um sino de bronze na porta. Aqui moram os coletores de Ferro e se guardam os livros da dívida de cada aldeia. Quando o sino toca, os coletores saem a cavalo, e nas aldeias as mães escondem o pão no colchão.',
        clima: ['Vinte cavalos selados esperam na estrebaria, de olho no sino.', 'Um coletor beija a medalha de Mensor e monta.', 'Na escada da frente, uma mulher espera sentada, com um embrulho de pano no colo.'],
        sentidos: { cheiro: 'cavalo, couro e tinta', som: 'cascos, o sino calado e penas riscando lá dentro', luz: 'a do campo, que a casa-forte não deixa entrar' },
        gente: 'Coletores de medalha no pescoço, o Capitão Wolfram Kessel e as famílias que esperam na escada.'
      },
      pontos: [
        { id: 'sino', t: 'Olhar o sino de bronze da porta', txt: 'É pequeno para o medo que dá. Tem gravado em volta da boca o lema dos coletores: "O QUE É DEVIDO, CHEGA." Um coletor o lustra todas as manhãs, e as aldeias do Campo da Balança sabem dizer, pelo som, quantos cavalos vão sair.' },
        { id: 'escada', t: 'Sentar na escada ao lado da mulher que espera', txt: 'Ela não conta o que espera, e você não pergunta. Ficam as duas olhando a porta. Depois de um tempo, ela desembrulha o pano: um pão e um pente. "Para quando ele sair", diz. É tudo. Ela embrulha de novo e volta a olhar a porta.' },
        { id: 'kessel', t: 'Pedir para falar com o Capitão Kessel', teste: { per: 'persuasao', cd: 14 }, uma: 1,
          ok: { txt: 'O Capitão Wolfram Kessel recebe vocês de pé, de bigode aparado e voz calma. Explica que a coleta é lógica: o Império precisa de grão, a Terra Magra tem grão, logo. "Crueldade é quando não tem razão", diz. "Aqui tudo tem razão." Ele acredita nisso como quem acredita em chuva.', fx: [{ xp: 25 }] },
          falha: { txt: 'Um coletor na porta diz que o Capitão não recebe quem não deve, e pergunta se vocês devem. Vocês não sabem responder, e isso, para ele, é resposta.' } }
      ]
    },
    'lug:m2_coletoria/alto': {
      n: 'A Torre do Sino',
      chamada: 'Subir à torre da Coletoria',
      estrato: 'alto', variante: 'campanario',
      txt: {
        desc: 'Uma escada de pedra leva ao alto da casa-forte, onde uma torrezinha quadrada guarda o sino grande, o que se ouve em todo o Campo da Balança e que só toca em dia de coleta. Daqui se veem as aldeias, e cada uma tem um fio de fumaça, e o vigia sabe dizer, pela fumaça, qual está escondendo o forno frio.',
        clima: ['O vigia aponta uma fumaça fina e anota o nome da aldeia.', 'O vento faz o sino grande zumbir sozinho, e os cavalos lá embaixo se agitam.', 'Uma aldeia apaga o fogo de repente, ao ver alguém na torre.'],
        sentidos: { cheiro: 'bronze e fumaça de longe', som: 'o zumbido do sino e o vento', luz: 'a do planalto, sem esconderijo' },
        gente: 'O vigia da torre, que lê fumaça como outros leem letra.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'fumaca', t: 'Aprender com o vigia a ler a fumaça das aldeias', teste: { per: 'percepcao', cd: 13 }, uma: 1,
          ok: { txt: 'Fumaça grossa e preta: palha, panela de praça, nada escondido. Fumaça fina e branca: lenha boa, forno de pão, alguma coisa escondida. Fumaça que some de repente: alguém viu a torre. Você aprende, e o vigia anota a aldeia da fumaça branca, e você se arrepende de ter aprendido.', fx: [{ xp: 30 }] },
          falha: { txt: 'Toda fumaça parece igual. O vigia ri e diz que leva dez anos, e que depois a gente não consegue mais olhar uma chaminé sem fazer a conta.' } },
        { id: 'tocar', t: 'Tocar o sino grande fora de dia de coleta', fx: [{ rep: 'ferro', v: -1 }, { rep: 'povo', v: -1 }], txt: 'O sino toca uma vez, e o planalto inteiro para. Em todas as aldeias as mães escondem o pão no colchão, os velhos se deitam para parecer doentes e as crianças são mandadas para o campo. Os cavalos lá embaixo relincham, selados à toa. Leva um dia inteiro para o Campo da Balança respirar de novo, e ninguém esquece quem tocou.' },
        { id: 'aldeias', t: 'Contar as aldeias que se veem da torre', txt: 'Vinte e três fumaças, e três lugares onde já houve fumaça e não há mais. O vigia aponta os três, um por um, e diz os nomes sem olhar para o livro. Grão no Chão é um deles. "Lá ninguém cozinha mais", diz. "Lá a conta fechou."' }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_coletoria/interior': {
      n: 'Os Livros da Dívida',
      chamada: 'Entrar na sala dos livros da dívida',
      estrato: 'interior', variante: 'biblioteca',
      txt: {
        desc: 'Dentro da casa-forte, numa sala sem janela, os livros da dívida de cada aldeia da Terra Magra ocupam as paredes do chão ao teto, um volume por aldeia, por década. Cada página é uma família: o que deve, o que pagou, o que falta, e uma coluna de observações onde o coletor escreve o que viu. O Capitão Kessel lê aqui todas as noites, como outros leem romance.',
        clima: ['Um escrevente copia uma dívida antiga para o livro novo, sem mudar uma vírgula.', 'Uma página vira sozinha com a corrente de ar da porta.', 'O Capitão sublinha uma linha com régua, devagar.'],
        sentidos: { cheiro: 'papel, tinta e vela de sebo', som: 'penas e páginas', luz: 'velas, muitas, porque aqui não há janela' },
        gente: 'Escreventes e o Capitão, à noite.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'livro', t: 'Ler a página de uma família de Grãoseco', teste: { per: 'investigacao', cd: 13 }, uma: 1,
          ok: { txt: '"Família Pardo, Grãoseco. Deve: doze sacos de três invernos. Pagou: quatro. Falta: oito. Observação: o avô está doente. A avó já foi morar com parentes." Na margem, a régua do Capitão sublinhou "parentes", e escreveu ao lado, a lápis, um ponto de interrogação.', fx: [{ xp: 30 }] },
          falha: { txt: 'As páginas são todas iguais: deve, pagou, falta. Depois de dez, você não distingue mais uma família da outra, e entende que é para isso que o livro serve.' } },
        { id: 'observacoes', t: 'Ler só a coluna de observações, de várias páginas', txt: '"Esconde grão no colchão." "Chorou na pesagem." "Rezou para a que não se diz." "O filho mais velho tem dentes bons." "Ofereceu o próprio cavalo; recusado, constou." "Não tem mais o que pesar." A última linha de uma página de Grão no Chão diz só: "Encerrada."' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       ERMIDA DO PÃO QUE SOBRA
       ================================================================== */
    'lug:m2_ermida_pao': {
      txt: {
        desc: 'A Ermida do Pão que Sobra é uma casinha de barro na beira do Cinzal, com uma portinhola na parede e uma fila na frente que começou antes do sol. A portinhola abre, um braço fino de pele de papel entrega um pão redondo e escuro, e fecha, e abre de novo. O eremita não sai da ermida há onze anos, o pão nunca falta, e ninguém pergunta de onde vem a farinha.',
        clima: ['A fila anda um passo, e um pão passa de uma mão para outra.', 'Dois Vazios de Sahrim esperam na fila sem saber por que estão ali.', 'A cinza do Cinzal cai fina sobre a fila, e ninguém sai do lugar para se proteger.'],
        sentidos: { cheiro: 'pão escuro e cinza morna', som: 'a portinhola abrindo e fechando, e mais nada', luz: 'cinzenta de cinza, com o laranja do sul' },
        gente: 'Respigadores, catadores queimados do Posto da Brasa, Vazios de Sahrim, um soldado sem companhia e o braço fino na portinhola.'
      },
      pontos: [
        { id: 'fila', t: 'Entrar na fila e receber um pão', fx: [{ item: 'racao' }], txt: 'Leva a manhã inteira. Quando chega a sua vez, a portinhola abre, o braço fino entrega o pão, morno, e fica um instante parado, com a palma para cima, como quem espera alguma coisa em troca. Você não sabe o quê. O braço some, e a portinhola fecha.' },
        { id: 'farinha', t: 'Tentar descobrir de onde vem a farinha', teste: { per: 'investigacao', cd: 15 }, uma: 1,
          ok: { txt: 'Atrás da ermida não há moinho, nem carroça, nem trilha de carroça. Há só, na parede dos fundos, uma segunda portinhola, menor, e diante dela, no chão, pegadas de muitos pés que chegam e não voltam pelo mesmo caminho. Você não descobre de onde vem a farinha. Descobre que alguém traz.', fx: [{ xp: 40 }, { flag: 'amb_ermida_fundos' }] },
          falha: { txt: 'Você dá a volta na ermida, e a ermida é só barro. Quando volta à frente, a fila inteira olha para você com uma raiva quieta: quem pergunta de onde vem o pão pode fazer o pão parar.' } },
        { id: 'dar', t: 'Pôr alguma coisa na palma aberta do braço fino', fx: [{ ouro: -0.1 }], txt: 'Você põe uma moeda. O braço recolhe, e a portinhola fica fechada um tempo longo, e a fila se agita. Depois abre, e o braço devolve a moeda, e um pão a mais. Uma velha da fila diz, baixinho, que é isso que ele faz com moeda: ele não quer moeda.' }
      ]
    },
    'lug:m2_ermida_pao/interior': {
      n: 'Do Outro Lado da Portinhola',
      chamada: 'Pedir para entrar na ermida',
      estrato: 'interior', variante: 'nave',
      txt: {
        desc: 'Do lado de dentro, a ermida é uma sala só, de barro, com um forno de pedra aceso, uma gamela de massa e um velho tão magro que a pele é papel sobre os ossos, sentado de costas para a parede da portinhola. Ele faz o pão que dá e não come o pão que faz. Não há saco de farinha à vista; há só a gamela, que não esvazia.',
        clima: ['O eremita sova a massa com as mãos finas, devagar, como quem acaricia um animal.', 'O forno estala, e o cheiro de pão enche a sala até doer.', 'Pela segunda portinhola, nos fundos, entra uma luz que não é do sol.'],
        sentidos: { cheiro: 'pão, só pão', som: 'o forno e a respiração lenta do velho', luz: 'a do forno e a de uma portinhola nos fundos' },
        gente: 'O eremita Onofre Migalha, e ninguém mais.'
      },
      acesso: {
        teste: { per: 'persuasao', cd: 16 },
        fechado: 'A portinhola abre, entrega um pão e fecha. Bater na porta não adianta: a ermida não tem porta. O eremita não sai há onze anos, e ninguém entra.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'onofre', t: 'Perguntar ao eremita por que não come o pão que faz', txt: 'Ele demora tanto para responder que você acha que ele não vai. "Porque é o pão que sobra", diz, por fim, com uma voz que não usa há anos. "Se eu comer, não sobra." Ele volta a sovar. "Alguém tem de ficar com a fome, para os outros não ficarem. Eu escolhi. Não é castigo. É ofício."' },
        { id: 'gamela', t: 'Olhar dentro da gamela de massa', teste: { sv: 'sab', cd: 14 }, uma: 1,
          ok: { txt: 'A massa sobe na gamela devagar, sozinha, como pão crescendo, mas mais. Você olha até entender que não precisa entender, e sai da ermida com um pão quente embaixo do braço e uma paz que dura o caminho inteiro.', fx: [{ cura: '2d6', em: 'todos' }, { xp: 30 }] },
          falha: { txt: 'A massa sobe, e você quer saber como, e chega mais perto, e o velho põe a mão fina sobre a gamela, gentil. "Isso não é para olhar", diz. "É para comer."' } },
        { id: 'fundos', t: 'Olhar pela portinhola dos fundos', txt: 'Do outro lado não há o Cinzal: há um campo de trigo amarelo, alto, ao entardecer, e alguém colhendo, de costas, devagar. Você pisca, e é o Cinzal de novo, cinzento, com cinza caindo. O eremita não se vira. "Às vezes eu também vejo", diz.' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },
    'lug:m2_ermida_pao/ceu': {
      n: 'O Céu Laranja do Sul',
      chamada: 'Olhar o céu do sul, sobre o Cinzal',
      estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Na beira do Cinzal o céu muda de cor ao sul: amarelo em cima da Terra Magra, laranja em cima das dunas negras, e à noite, ao sul, ele brilha por baixo, como se a terra estivesse acesa. É a cinza de Qal-Vitra, que ainda queima debaixo das dunas, mais de trezentos anos depois. A cinza cai fina, morna, e pousa nos ombros da fila do pão.',
        clima: ['Um floco de cinza maior que os outros cai devagar, girando, como uma folha.', 'O horizonte do sul pisca, como brasa soprada.', 'Um Vazio de Sahrim olha o céu laranja e diz uma palavra que ninguém entende.'],
        sentidos: { cheiro: 'cinza morna e cabelo chamuscado', som: 'o vento quente do sul', luz: 'laranja, de baixo para cima' },
        gente: 'A fila do pão, que olha o céu enquanto espera.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'cinza', t: 'Pegar um floco de cinza no ar', txt: 'Ele derrete na sua palma como neve, só que quente, e deixa uma mancha cinzenta que não sai com cuspe. Um catador queimado da fila ri: "Agora você leva Qal-Vitra para casa." Ele mostra os braços, cobertos de manchas iguais. "Eu levei a cidade inteira."' },
        { id: 'vazio', t: 'Perguntar ao Vazio de Sahrim que palavra ele disse', teste: { per: 'intuicao', cd: 14 }, uma: 1,
          ok: { txt: 'Ele não lembra que disse. Mas, quando você repete a palavra, ele chora, sem saber por quê, e diz que é o nome de uma cidade que ele nunca viu, e que lembra do cheiro de pão dela. Você não sabe se ele está falando de Qal-Vitra, ou de outra coisa que foi apagada.', fx: [{ xp: 30 }] },
          falha: { txt: 'O Vazio olha para você sem entender, e volta a olhar o céu, e você se sente, de repente, muito longe de casa.' } }
      ],
      musica: 'ceu', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       GRANJA MURADA
       ================================================================== */
    'lug:m2_granja_murada': {
      txt: {
        desc: 'A Granja Murada se vê de longe pela chaminé, que fumega o ano inteiro, e se sente de mais longe ainda pelo cheiro de porco assado que passa por cima do muro. O muro é alto como três homens, com torres de vigia nos cantos e guardas de besta nas torres. O dono é um nobre de Ferrumgard que nunca veio aqui.',
        clima: ['Por cima do muro passa um cheiro de toucinho, e uma fila de gente se forma embaixo sem combinar.', 'Um guarda da torre ri de alguma coisa que vê do lado de fora, e chama outro para ver.', 'Um porco grita lá dentro, e todos do lado de fora ficam em silêncio, ouvindo.'],
        sentidos: { cheiro: 'porco assado, fumaça boa e esterco gordo', som: 'galinhas, risadas de guarda e o estalo de uma besta sendo armada', luz: 'a sombra comprida do muro sobre a estrada' },
        gente: 'Guardas de besta nas torres, um feitor de Durnhal e, embaixo do muro, ao entardecer, gente com fome.'
      },
      pontos: [
        { id: 'muro', t: 'Ficar embaixo do muro ao entardecer, com os outros', txt: 'Ao entardecer os guardas jogam por cima do muro os restos da cozinha: ossos, cascas, pão duro. Embaixo, a gente da região espera, e quando os restos caem, há briga, e os guardas lá em cima riem e apostam. Uma mulher não briga: espera os outros terminarem e cata o que sobrou, devagar, olhando para cima.' },
        { id: 'apostar', t: 'Gritar para os guardas uma aposta melhor que a deles', teste: { per: 'enganacao', cd: 14 }, uma: 1,
          ok: { txt: 'Você aposta com os guardas que a gente lá embaixo vai dividir os restos em vez de brigar, se eles jogarem o dobro. Eles riem, aceitam e jogam o dobro. Lá embaixo, você já combinou com a mulher que espera. A gente divide. Os guardas perdem a aposta e ficam sem graça, e a cozinha da Granja fica mais vazia naquela noite.', fx: [{ xp: 40 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'Os guardas riem da sua aposta e jogam um osso só, na sua direção, para ver se você briga por ele.' } },
        { id: 'portao', t: 'Bater no portão da Granja', txt: 'Uma portinhola se abre, e um feitor de Durnhal de casaco bom olha vocês. Pergunta se vocês têm alguma coisa para vender. Se não, a portinhola fecha. Se sim, ele escuta, e depois diz que a Granja compra só uma coisa de fora: pão preto, da Seara, pago em prata, e de noite.' }
      ]
    },
    'lug:m2_granja_murada/alto': {
      n: 'As Torres de Besta',
      chamada: 'Subir à torre de vigia da Granja',
      estrato: 'alto', variante: 'muralha',
      txt: {
        desc: 'As torres de vigia da Granja Murada têm cobertura de telha, bancos acolchoados e uma cesta de comida para cada guarda, coisa que nenhum soldado do Império tem. Daqui se vê o pátio de dentro, gordo de porcos e galinhas, e a estrada de fora, magra de gente. Os guardas apostam em tudo: na briga dos restos, no voo dos corvos, em quem vai desmaiar na fila.',
        clima: ['Um guarda come uma coxa de galinha e joga o osso para fora sem olhar.', 'Dois guardas discutem uma aposta de ontem.', 'Lá embaixo, do lado de fora, alguém olha para a torre por muito tempo.'],
        sentidos: { cheiro: 'comida farta e óleo de besta', som: 'mastigação e apostas', luz: 'a da tarde, de cima' },
        gente: 'Guardas gordos e entediados, armados de besta.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'patio', t: 'Olhar o pátio de dentro da Granja', txt: 'Porcos gordos, galinhas, um pomar, uma horta, um forno de pão, uma cozinha de chaminé acesa e criados de barriga cheia. Tudo isso a meia légua de Grãoseco. O dono nunca veio; o feitor manda os presuntos para Ferrumgard por carroça fechada, e as carroças passam pelas aldeias sem parar.' },
        { id: 'besta', t: 'Ganhar uma aposta de tiro com os guardas', teste: { atr: 'des', cd: 14 }, uma: 1,
          ok: { txt: 'Você acerta o cata-vento do celeiro de dentro, três vezes. Os guardas pagam a aposta em comida, uma cesta inteira, que você joga por cima do muro, para fora, inteira, antes que eles entendam. Lá embaixo, ninguém briga: é comida demais para brigar.', fx: [{ xp: 40 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'O seu virote some no pomar. Os guardas riem até tossir e cobram a aposta em prata.', fx: [{ ouro: -1 }] } }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_granja_murada/interior': {
      n: 'A Cozinha da Granja',
      chamada: 'Entrar na cozinha da Granja Murada',
      estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'A cozinha da Granja Murada é a maior da Terra Magra: um salão de pedra com dois fornos, um fogão de ferro, presuntos pendurados nas vigas e uma mesa comprida onde os criados comem três vezes ao dia. Do lado de fora do muro ninguém sabe que a cozinha tem uma janela pequena, nos fundos, que dá para um beco entre o muro e o celeiro.',
        clima: ['A cozinheira prova o caldo e acrescenta sal, que na Terra Magra é luxo.', 'Um presunto gira devagar na viga, pingando gordura.', 'Pela janela dos fundos, alguém bate de leve, duas vezes.'],
        sentidos: { cheiro: 'toucinho, pão branco e alho', som: 'panelas, risadas de criada e as duas batidas na janela', luz: 'a dos fornos, dourada' },
        gente: 'Criados de barriga cheia e a cozinheira, Dona Fartura, que veio de Grãoseco há vinte anos.'
      },
      acesso: {
        teste: { per: 'furtividade', cd: 15 },
        fechado: 'O muro é alto como três homens, e as torres têm bestas. Sem achar o beco dos fundos, ou sem um bom motivo para o feitor abrir o portão, ninguém de fora entra na Granja.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'janela', t: 'Ver quem bate na janela dos fundos', txt: 'Dona Fartura abre a janela e passa para fora, por uma mão magra, um pão inteiro e um pedaço de toucinho, e fecha. Quando vê vocês olhando, põe o dedo nos lábios. "Grãoseco", diz só. "A minha irmã." E volta para o caldo como se nada.' },
        { id: 'fartura', t: 'Conversar com Dona Fartura', teste: { per: 'persuasao', cd: 13 }, uma: 1,
          ok: { txt: 'Ela veio de Grãoseco na fome grande, vendida na Feira dos Braços por um inverno, e ficou vinte. Engordou aqui. A irmã ficou lá. "Toda noite eu passo pela janela o que dá", conta. "Se descobrirem, eu vou para o Cárcere. Mas a minha irmã ainda tem os dentes." Ela sorri, e embrulha um presunto pequeno para vocês levarem.', fx: [{ item: 'racao', q: 3 }, { xp: 30 }] },
          falha: { txt: 'Dona Fartura pergunta quem deixou vocês entrarem e, sem esperar resposta, manda um criado chamar o feitor.', fx: [{ rep: 'ferro', v: -1 }] } }
      ],
      musica: 'conversa', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       CEMITÉRIO DE PALHA
       ================================================================== */
    'lug:m2_cemiterio_palha': {
      txt: {
        desc: 'Os mortos da fome não têm madeira para caixão, e são enterrados de pé, enrolados em palha, para caber mais, e o campo ao lado de Grãoseco parece uma plantação de feixes que ninguém colheu. Quando venta, a palha assobia. Os de Grãoseco dizem que é a fome dos que estão embaixo, que não passou.',
        clima: ['O vento passa, e o campo inteiro assobia uma nota só, comprida.', 'Uma família trança palha em volta de alguém magro, devagar, como quem faz uma esteira.', 'Um feixe novo, na ponta do campo, ainda está verde.'],
        sentidos: { cheiro: 'palha seca e terra', som: 'o assobio da palha no vento', luz: 'amarela, de restolho' },
        gente: 'Famílias de Grãoseco que vêm enterrar, e um velho que conserta os feixes que o vento desfaz.'
      },
      pontos: [
        { id: 'tranca', t: 'Ajudar uma família a trançar a mortalha de palha', fx: [{ rep: 'povo', v: 1 }], txt: 'A palha se dobra em volta do corpo magro, em voltas apertadas, e a filha mais velha põe um grão de trigo na boca da avó, para a morta ter o que mastigar e não voltar com fome. Vocês trançam junto, em silêncio, e no fim a família diz o nome da avó em voz alta, para a palha ouvir.' },
        { id: 'assobio', t: 'Ouvir o assobio da palha de perto', teste: { sv: 'sab', cd: 13 }, uma: 1,
          ok: { txt: 'De perto, cada feixe assobia numa nota diferente, e as notas juntas fazem quase uma música, triste e calma, como uma cantiga de debulha. Você entende por que os de Grãoseco vêm aqui nos fins de tarde: não é para ter medo. É para ouvir.', fx: [{ xp: 25 }] },
          falha: { txt: 'De perto, o assobio parece um pedido, repetido, e você não consegue entender a palavra, e passa a noite tentando.', fx: [{ cond: 'amedrontado' }] } },
        { id: 'velho', t: 'Conversar com o velho que conserta os feixes', txt: 'Ele amarra de novo a palha que o vento soltou, feixe por feixe, há trinta anos. Sabe o nome de cada um. "Este era o padeiro. Este, a minha mulher. Este, um estrangeiro que morreu na estrada e ninguém sabia o nome, e eu chamei de Amigo." Ele dá um tapinha no feixe do Amigo, como quem cumprimenta.' }
      ]
    },
    'lug:m2_cemiterio_palha/subsolo': {
      n: 'Os de Pé',
      chamada: 'Descer entre os enterrados de pé',
      estrato: 'subsolo', variante: 'ossuario',
      txt: {
        desc: 'Num barranco que a chuva abriu na beira do campo dá para ver o cemitério por dentro: os mortos de pé, enrolados em palha, lado a lado, ombro com ombro, como uma multidão esperando alguma coisa na terra escura. Alguns estão ali desde a grande fome. Algumas mortalhas de palha estão rasgadas por dentro.',
        clima: ['Um grão de trigo cai de uma boca de palha e rola pela terra.', 'Uma mortalha se mexe, devagar, como alguém trocando o peso de uma perna para a outra.', 'O assobio da palha lá em cima chega aqui como um gemido.'],
        sentidos: { cheiro: 'palha podre e terra fria', som: 'o gemido do vento e um mastigar muito baixo', luz: 'nenhuma, a não ser a do barranco aberto' },
        gente: 'Os de pé, e os que têm fome entre eles.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'rasgadas', t: 'Examinar as mortalhas rasgadas por dentro', teste: { per: 'investigacao', cd: 13 }, uma: 1,
          ok: { txt: 'São as dos que foram enterrados sem o grão na boca. Rasgaram a palha por dentro, de fome, e saíram, ou tentaram. Os de Grãoseco sabem disso, e é por isso que ninguém esquece o grão. Você volta lá para cima e conta ao velho dos feixes, e ele vai, com um saquinho de grão, consertar.', fx: [{ xp: 30 }] },
          falha: { txt: 'A palha rasgada esconde mais do que mostra, e você não quer saber o resto.' } },
        { id: 'grao', t: 'Pôr um grão de trigo na boca de um morto sem grão', se: { item: 'racao' }, mostrar: 'É preciso ter um pouco de grão (uma ração)', fx: [{ tira: 'racao' }, { xp: 25 }], txt: 'A mortalha se aquieta. É só palha e osso, de novo, e o mastigar baixo da terra para por um instante, como quem foi atendido.' },
        { id: 'famintos', t: 'Enfrentar os que saíram das mortalhas', luta: { inim: [['larva_fome', 3], ['carnical', 1]] } }
      ],
      encontros: [{ p: 2, g: [['larva_fome', 3]] }, { p: 1, g: [['carnical', 2]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       CELEIRO QUEIMADO
       ================================================================== */
    'lug:m2_celeiro_queimado': {
      txt: {
        desc: 'Do Celeiro Queimado sobraram as paredes de pedra, as vigas pretas e o cheiro de grão torrado que nem os anos levaram. Por dentro, nas paredes, a fuligem desenhou formas de gente de braços para cima. No pátio há uma árvore seca com cordas podres nos galhos, onde o Império enforcou a aldeia inteira de Grão no Chão.',
        clima: ['Um assobio vem dos escombros, curto, e outro responde de mais longe.', 'O vento balança as cordas podres da árvore seca.', 'Um corvo pousa numa viga preta, e a viga estala.'],
        sentidos: { cheiro: 'grão torrado e madeira queimada', som: 'assobios, vento nas cordas e passos que não são de vocês', luz: 'a do céu, entrando pelo telhado que não existe' },
        gente: 'Os Mãos-Secas, bandidos e rebeldes que se escondem nas ruínas, e as coisas que comem os dois.'
      },
      pontos: [
        { id: 'paredes', t: 'Olhar as formas de fuligem nas paredes', txt: 'Gente de braços para cima, de todos os tamanhos, gravada pelo fogo na pedra: os coletores trancados ali na noite do incêndio. Os lavradores que acenderam o fogo foram enforcados na árvore do pátio, todos, e a aldeia deles foi arrasada. As formas na parede e as cordas da árvore se olham há anos, de um lado e do outro do pátio.' },
        { id: 'assobio', t: 'Responder ao assobio dos escombros', teste: { per: 'atuacao', cd: 14 }, uma: 1,
          ok: { txt: 'Você assobia de volta, curto. Silêncio. Depois, de trás de uma parede, sai uma mulher de rosto sujo e mão esquerda seca, enrolada em pano, e olha vocês de cima a baixo. "Vocês não são do Celeiro", diz. "Isso já é alguma coisa."', fx: [{ xp: 25 }, { flag: 'amb_celeiro_assobio' }] },
          falha: { txt: 'O seu assobio sai errado. Os assobios dos escombros param, e o silêncio que fica é de gente apontando alguma coisa para vocês.' } },
        { id: 'arvore', t: 'Cortar as cordas podres da árvore seca', fx: [{ rep: 'povo', v: 1 }], txt: 'As cordas caem uma por uma, podres, sem resistência, e ficam no chão do pátio como cobras mortas. Dos escombros, alguém assobia uma nota longa, que sobe e desce. Depois, quando vocês olham de novo, alguém pôs uma pedra em cima de cada corda, como se marca uma cova.' }
      ]
    },
    'lug:m2_celeiro_queimado/subsolo': {
      n: 'O Túnel Velho',
      chamada: 'Descer ao porão do Celeiro Queimado',
      estrato: 'subsolo', variante: 'camara',
      txt: {
        desc: 'Debaixo do Celeiro Queimado, o porão de grão do Rei ficou inteiro, e dele sai um túnel velho que ninguém sabe quem cavou. O porão tem marcas de dentes nas vigas, sacos roídos e um cheiro adocicado de coisa que come grão e não é rato. Os Mãos-Secas descem aqui só em grupo, e nunca de noite.',
        clima: ['Alguma coisa grande arrasta o corpo no túnel, longe, e depois para.', 'Grãos torrados estalam debaixo das botas como ossinhos.', 'Uma viga roída cede um dedo, e todo mundo segura a respiração.'],
        sentidos: { cheiro: 'grão torrado e algo doce e podre', som: 'arrastar, mastigar e estalos', luz: 'nenhuma' },
        gente: 'Ninguém que fique.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'dentes', t: 'Examinar as marcas de dentes nas vigas', teste: { per: 'natureza', cd: 14 }, uma: 1,
          ok: { txt: 'Não são de rato: são de mandíbulas largas, de inseto, do tamanho de um braço. Alguma coisa que vive debaixo da terra subiu atrás do grão e ficou. Agora você sabe o que anda comendo o grão do Rei nas terras em volta, e por que a meirinha quer culpados.', fx: [{ xp: 40 }, { flag: 'amb_celeiro_dentes' }] },
          falha: { txt: 'As marcas são grandes, e você prefere não pensar no tamanho do que as fez.' } },
        { id: 'tunel', t: 'Seguir o túnel velho até onde der', luta: { inim: [['srd_ankheg', 2]] } },
        { id: 'masmorra', t: 'Descer mais fundo pelo túnel, de vez', acao: 'masmorra', desc: 'As profundezas do Celeiro Queimado' }
      ],
      encontros: [{ p: 2, g: [['srd_ankheg', 1]] }, { p: 1, g: [['larva_fome', 4]] }, { p: 1, g: [['bandido', 3], ['capitao_bandido', 1]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       O POSTE DOS DUZENTOS E DOZE NOMES (m2_cruz_coletor)
       ================================================================== */
    'lug:m2_cruz_coletor': {
      txt: {
        desc: 'Na beira da estrada, alto como dois homens, há um marco de ferro batido cravado no lugar onde um coletor do Rei foi morto a foiçadas. A aldeia que havia ali, Grão no Chão, foi arrasada, e os nomes de todos os moradores foram gravados no ferro, de cima a baixo, para que ninguém esqueça o preço. São duzentos e doze nomes, e a ferrugem ainda não apagou nenhum.',
        clima: ['Um viajante tira o chapéu ao passar, e um lavrador de Terra Magra, atrás dele, cospe no chão.', 'O vento faz o ferro zumbir, como se os nomes cantassem baixo.', 'Um gravador do Império trabalha numa escada, acrescentando alguma coisa no alto.'],
        sentidos: { cheiro: 'ferro, ferrugem e poeira de estrada', som: 'o zumbido do ferro e um cinzel batendo', luz: 'a da estrada, sem sombra, a não ser a do marco' },
        gente: 'Viajantes que tiram o chapéu, lavradores que cospem e um gravador do Império, de avental de couro.'
      },
      pontos: [
        { id: 'nomes', t: 'Ler os nomes do marco, de baixo para cima', txt: 'Lavradores, uma parteira, um ferreiro, três irmãs com o mesmo sobrenome, um velho que já tinha cem anos, um forasteiro de passagem que estava ali naquela noite. Embaixo de tudo, em letra maior, o nome do coletor. Os nomes dos moradores estão gravados mais fundo que o dele, e ninguém sabe se o gravador fez de propósito.' },
        { id: 'gravador', t: 'Perguntar ao gravador o que ele está acrescentando', teste: { per: 'persuasao', cd: 13 }, uma: 1,
          ok: { txt: 'O gravador Ulf Brenner desce da escada para responder. Está corrigindo um nome que a ferrugem quase comeu: o de um lavrador, que alguém do Restolho veio pedir para refazer. "Pedra não discute", diz. "Eu também não. Mas ferro enferruja, e o nome tem de durar." Ele volta para a escada e bate o cinzel com mais cuidado do que precisava.', fx: [{ xp: 30 }] },
          falha: { txt: '"Ordem do Império", responde o gravador, sem parar de bater. "Pedra não discute. Eu também não."' } },
        { id: 'chapeu', t: 'Tirar o chapéu, como os viajantes, ou cuspir, como os de Terra Magra', txt: 'Você faz as duas coisas, uma depois da outra, e um lavrador que passa para, olha, e depois ri, pela primeira vez no dia. "Isso", diz. "As duas coisas. É isso mesmo." E vai embora repetindo o gesto, para mostrar em casa.' }
      ]
    },
    'lug:m2_cruz_coletor/alto': {
      n: 'O Alto do Marco',
      chamada: 'Subir a escada do gravador até o alto do marco',
      estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'Do alto da escada do gravador, no topo do marco de ferro, se leem os primeiros nomes de Grão no Chão, os que o vento e a chuva mais batem. Daqui se vê também o lugar onde a aldeia ficava: um quadrado de terra mais escura no meio do campo cinzento, com o desenho das ruas ainda marcado no chão, como as linhas de uma mão.',
        clima: ['O vento balança a escada, e o ferro do marco zumbe embaixo da sua mão.', 'Um gavião passa baixo sobre o quadrado escuro, procurando alguma coisa.', 'Lá embaixo, o gravador segura a escada e assobia.'],
        sentidos: { cheiro: 'ferrugem e vento', som: 'o zumbido do marco e o vento', luz: 'a do campo inteiro' },
        gente: 'Só você, a escada e, lá embaixo, o gravador.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'aldeia', t: 'Olhar o lugar onde a aldeia ficava', txt: 'O quadrado escuro tem o desenho das ruas, a praça no meio, o lugar da panela. Nada cresce ali, nem o trigo cinzento. Daqui de cima, você conta as casas pelo desenho no chão: quarenta e sete. Duzentos e doze nomes. A conta fecha, e é por isso que dói.' },
        { id: 'primeiro', t: 'Limpar a ferrugem do primeiro nome', teste: { per: 'atletismo', cd: 12 }, uma: 1,
          ok: { txt: 'Com a manga e um pouco de cuspe, você limpa o primeiro nome, o mais alto: o da parteira da aldeia. Lá embaixo, o gravador aplaude com as mãos de couro, e grita que, se você quiser, o ofício é seu.', fx: [{ xp: 25 }] },
          falha: { txt: 'A escada balança com o vento, e você desce mais depressa do que subiu, com o nome ainda enferrujado lá em cima.' } }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    }
  });
})();
