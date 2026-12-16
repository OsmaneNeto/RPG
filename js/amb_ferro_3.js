/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império de Ferro, parte 3: Durnhal fora da capital.
   Minas de Durn, Monte Juramento, Forca Alta, Paliçada, Retidão, Porto Grilhão, Mosteiro dos Mudos, Ponte dos
   Fiadores, Ferraria das Marcas, Campo das Placas, Forte das Correntes, Escola de Brasa, Bolsa das Delações,
   Vila Carrasca, Vau do Ferrugem, Vila Corrente e Fojo dos Lobos, com os seus estratos.
   O subsolo e o abismo das quatro entradas do Antro (minas_durn, m2_placas, m2_fojo, m2_mudos) estão em amb_ferro_4.js.
   Só AMB.registrarMuitos. */
'use strict';

(() => {
  AMB.registrarMuitos({
    /* ==================================================================
       MINAS DE DURN
       ================================================================== */
    'lug:minas_durn': {
      txt: {
        desc: 'Na boca das Minas de Durn, as correntes penduradas no arco de pedra se mexem sozinhas, porque do outro lado sempre há alguém puxando. Lá de dentro vem um barulho que não para, picareta na rocha no mesmo compasso, como um coração de pedra. Os capatazes vivos ficam do lado de fora, com chá e ábaco; os de dentro estão mortos há anos e continuam estalando o chicote.',
        clima: ['Uma leva de condenados entra acorrentada, de cabeça baixa, e nenhum olha para trás.', 'O compasso das picaretas falha uma vez, e todos os capatazes vivos levantam a cabeça ao mesmo tempo.', 'Uma vagoneta sai cheia de pedra, empurrada por um morto de picareta no ombro.'],
        sentidos: { cheiro: 'pó de pedra, chá preto e algo que já foi gente', som: 'picaretas no mesmo compasso, sempre', luz: 'a do dia até o arco; depois dele, lamparinas cada vez mais raras' },
        gente: 'Capatazes vivos de ábaco e chá, escrivães de leva e famílias de condenados que vêm ver de longe e não chegam perto.'
      },
      pontos: [
        { id: 'leva', t: 'Olhar a leva de condenados entrar', txt: 'Doze homens e três mulheres, presos pelo tornozelo a uma corrente só. O escrivão lê a pena de cada um: "a vida". Quando o último passa pelo arco, as picaretas lá dentro não mudam de compasso, e uma mulher na beira da estrada diz baixinho, para ninguém, que a forca era a saída curta.' },
        { id: 'cha', t: 'Tomar chá com os capatazes vivos', teste: { per: 'persuasao', cd: 13 }, uma: 1,
          ok: { txt: 'O chá é preto e amargo, e os capatazes falam do trabalho como contadores falam de conta. Um deles, distraído, diz que nas galerias velhas dos trilhos, depois da última lamparina, "nem os mortos descem, porque lá embaixo não é mais mina, é outra coisa". O colega dá um chute na canela dele por baixo da mesa.', fx: [{ xp: 25 }, { flag: 'amb_antro_trilhos' }] },
          falha: { txt: 'Eles servem o chá, contam pedras no ábaco e não dizem uma palavra que não seja número. Na saída, cobram o chá.', fx: [{ ouro: -0.2 }] } },
        { id: 'correntes', t: 'Puxar uma das correntes do arco, para ver quem puxa do outro lado', teste: { atr: 'for', cd: 14 }, uma: 1,
          ok: { txt: 'Você puxa. Do outro lado, alguém puxa de volta, com uma força calma e sem fim, e depois solta, como quem cansou de brincar. A corrente fica parada pela primeira vez no dia. Os capatazes olham para você como quem olha um milagre ruim.', fx: [{ xp: 25 }] },
          falha: { txt: 'Você puxa, e do outro lado alguém puxa mais. Você é arrastado dois passos para dentro do arco antes de largar, com as palmas em carne viva.', fx: [{ dano: '1d6', t: 'cont' }] } }
      ]
    },

    /* ==================================================================
       MONTE JURAMENTO
       ================================================================== */
    'lug:monte_juramento': {
      txt: {
        desc: 'O Monte Juramento é uma montanha talhada em forma de coluna, lisa e reta como se um deus tivesse passado a plaina nela, e no topo arde a forja que acendeu a Lei e nunca apagou. Na face voltada para a cidade estão as Tábuas do Monte, a lei antiga em placas de ferro, meio cobertas de fuligem. Os recrutas sobem até o primeiro patamar para jurar diante da forja antes de receber a marca, e descem diferentes.',
        clima: ['A forja pulsa no topo, e a sombra da coluna passa sobre a cidade como o ponteiro de um relógio.', 'Uma fileira de recrutas sobe a escada em silêncio, de peito descoberto.', 'O vento do topo traz fagulhas que ainda caem acesas no primeiro patamar.'],
        sentidos: { cheiro: 'carvão e neve', som: 'o fôlego da forja, grave e lento, como uma respiração', luz: 'vermelha no alto, mesmo ao meio-dia' },
        gente: 'Recrutas, Leitores de Corvos, legionários de guarda na Escada dos Juramentos e peregrinos que só sobem até onde deixam.'
      },
      pontos: [
        { id: 'recrutas', t: 'Assistir ao juramento dos recrutas no primeiro patamar', txt: 'Cada recruta põe a mão sobre o peito ainda sem marca e diz as três frases: servir à Lei, delatar quem a quebra, pagar o que se deve. Um Leitor de Corvos olha o céu e acena. O centenário toca a mão de cada um com uma vara de ferro, de leve, como quem sela um saco. Um dos rapazes chora e jura assim mesmo.' },
        { id: 'tabuas', t: 'Ler as Tábuas do Monte daqui de baixo', teste: { per: 'percepcao', cd: 14 }, uma: 1,
          ok: { txt: 'Entre manchas de fuligem dá para ler, em letra da República, pedaços da lei antiga: "quem fia responde", "a medida é sagrada", "o que se promete à água, a água guarda". No alto da face, onde devia estar a primeira tábua, há só um retângulo de pedra mais clara.', fx: [{ xp: 30 }] },
          falha: { txt: 'Daqui de baixo as Tábuas são só manchas cinzentas na face da coluna. Um peregrino lê para você em voz alta, de memória, e inventa metade.' } },
        { id: 'pedra', t: 'Fazer uma jura grave, de pedra, diante da forja', fx: [{ flag: 'amb_monte_jurou' }], txt: 'Você pega uma pedra, olha para o topo e diz o que jura. A pedra bate no chão. Lá em cima, a forja não muda nada, nem um sopro a mais. Os legionários da escada olham você com respeito: estrangeiro que jura diante do Monte sem ninguém mandar ou é louco ou é sério, e nos dois casos é perigoso.' }
      ]
    },
    'lug:monte_juramento/ceu': {
      n: 'O Senado dos Deuses',
      chamada: 'Olhar o topo da coluna encostar no céu',
      estrato: 'ceu', variante: 'mitico',
      txt: {
        desc: 'Do patamar mais alto que se pode alcançar sem ordem escrita, o topo da coluna parece encostar na Abóbada. Dizem os sacerdotes que lá em cima, onde a forja ilumina por baixo o ferro do céu, os Fiadores sentam em cadeiras de ferro em semicírculo e ouvem cada jura dita em Durnhal. Nas noites de forja forte, quem tem vista boa jura ver o contorno das cadeiras.',
        clima: ['A forja sopra, e por um instante o ferro do céu, logo acima dela, fica vermelho como uma panela no fogo.', 'Um raio cai na coluna sem barulho nenhum, e os legionários nem se mexem.', 'Uma estrela se solta bem em cima do Monte, e um recruta faz o sinal de pedra no chão.'],
        sentidos: { cheiro: 'ar fino, carvão e o cheiro de tempestade', som: 'o vento na coluna e o fôlego da forja', luz: 'o vermelho da forja contra o ferro escuro do céu' },
        gente: 'Legionários de guarda e um sacerdote de Aurex que sobe toda noite para contar cadeiras.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'cadeiras', t: 'Contar as cadeiras do Senado dos Deuses', teste: { per: 'religiao', cd: 15 }, uma: 1,
          ok: { txt: 'Quando a forja sopra mais forte, você vê, ou acha que vê, um semicírculo de cadeiras de ferro, altas, contra o céu. Onze. Ou doze. A forja baixa, você perde a conta, e o sacerdote ao seu lado diz que ele também nunca conseguiu, em trinta anos, e que é isso que o faz subir.', fx: [{ xp: 50 }] },
          falha: { txt: 'Você vê só a forja e o céu. O sacerdote diz que é melhor assim: quem vê as cadeiras na primeira noite não dorme na segunda.' } },
        { id: 'raio', t: 'Esperar um raio de Aurex cair na coluna', txt: 'Cai, e não faz barulho. A luz desce reta pela coluna até a base e some na rocha, e por um instante todos os pregos do seu equipamento ficam mornos. Os legionários dizem que é Aurex conferindo a montanha. Os mineiros do Fundo de Durn dizem que é a montanha respondendo.' },
        { id: 'promessa', t: 'Prometer ao céu uma coisa pequena e cumprir ali mesmo', fx: [{ flag: 'amb_monte_promessa' }], txt: 'Você promete subir mais dez degraus, e sobe. Promete não olhar para trás, e não olha. É bobo, e você sabe que é bobo, e mesmo assim, quando termina, procura no céu um rebite novo, e acha um que não estava lá. Ou estava.' }
      ],
      musica: 'ceu', luz: 'penumbra', perigo: 0
    },
    'lug:monte_juramento/alto': {
      n: 'A Face das Tábuas',
      chamada: 'Subir pelos andaimes até a face das Tábuas',
      estrato: 'alto', variante: 'muralha',
      txt: {
        desc: 'Por andaimes de madeira presos à rocha se chega à face das Tábuas do Monte, onde a lei da República está gravada em placas de ferro do tamanho de portas. A fuligem da forja cobre metade delas, e uma equipe de polidores pendurada em cordas raspa uma placa por mês, enquanto a forja suja as outras de novo. A primeira tábua, a do alto, não está ali: há só o lugar dela.',
        clima: ['Um polidor canta para não olhar para baixo.', 'Uma placa recém-polida reflete o sol e cega a cidade lá embaixo por um instante.', 'O andaime range, e todos seguram a corda sem parar de trabalhar.'],
        sentidos: { cheiro: 'fuligem e ferro raspado', som: 'escovas de arame, cordas e o vento da coluna', luz: 'branca, refletida das placas limpas' },
        gente: 'Polidores de corda na cintura, que trabalham de costas para o vazio.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'polir', t: 'Ajudar os polidores a raspar uma tábua', teste: { per: 'atletismo', cd: 14 }, uma: 1,
          ok: { txt: 'Debaixo da fuligem aparece uma lei que ninguém lê há gerações: "Quem fia responde; quem foge deve em dobro; quem perdoa a dívida perdoa diante de testemunha, e a testemunha é Umbral." Os polidores leem junto, em voz alta, devagar, como quem aprende a ler.', fx: [{ xp: 40 }] },
          falha: { txt: 'A corda gira, e você bate de lado na placa. A fuligem que você raspou cai nos olhos de todo mundo do andaime de baixo.', fx: [{ dano: '1d4', t: 'cont' }] } },
        { id: 'primeira', t: 'Olhar o lugar da primeira tábua', txt: 'Um retângulo de pedra mais clara, com quatro furos de cravo nos cantos. Os polidores dizem que a primeira tábua quebrou na Noite Sem Palavra, que Ulla Tábua-Viva carregou os pedaços nas costas a noite inteira, e que eles foram levados para baixo, para algum lugar onde a forja não suja. Ninguém sabe onde, e ninguém, dizem, quer saber.' },
        { id: 'vento', t: 'Gritar o próprio nome para a cidade, lá do andaime', txt: 'O vento leva o nome antes que ele chegue a algum lugar. Os polidores riem: todo estrangeiro faz isso. "Aqui em cima o nome não chega lá embaixo", diz um. "Só as placas chegam."' }
      ],
      encontros: [{ p: 1, g: [['gargula', 2]] }],
      musica: 'alto', luz: 'dia', perigo: 1
    },
    'lug:monte_juramento/subsolo': {
      n: 'O Pé da Coluna',
      chamada: 'Descer às galerias do pé da coluna',
      estrato: 'subsolo', variante: 'mina',
      txt: {
        desc: 'Na base do Monte, os mineiros livres cavam galerias rasas atrás do ferro bom, e não descem além do décimo poço. As paredes são mornas ao toque, mais mornas quanto mais fundo, e às vezes a rocha vibra devagar, como um tambor muito grande tocado muito longe. As avós dos mineiros dizem que debaixo de tudo dorme o Velho do Ouro, com fome.',
        clima: ['A parede vibra, e a poeira escorre do teto em fios finos.', 'Um mineiro velho encosta a mão na pedra, diz "ainda não" e volta a cavar.', 'Um veio de ouro brilha na pedra preta, e ninguém toca nele.'],
        sentidos: { cheiro: 'pedra quente e suor', som: 'picaretas e, por baixo delas, um ronco lento', luz: 'lamparinas de óleo, poucas' },
        gente: 'Mineiros livres de famílias de dez gerações, que cavam com respeito.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'ronco', t: 'Encostar o ouvido na parede morna', txt: 'Por baixo do barulho das picaretas há outro, mais grave, que vem e vai como maré. Os mineiros param de cavar quando ele fica mais forte, esperam, e recomeçam quando ele passa. "É a barriga dele", diz uma mulher. "Tinha os filhos dentro de si, o Velho. Ainda sente falta."' },
        { id: 'ouro', t: 'Tirar o fio de ouro da pedra preta', teste: { sv: 'sab', cd: 14 }, uma: 1,
          ok: { txt: 'A mão para antes de tocar. Os mineiros em volta soltam o ar ao mesmo tempo. "Ouro do Velho não se tira", diz o mais velho, e dá um tapa no seu ombro como quem dá parabéns.', fx: [{ xp: 30 }] },
          falha: { txt: 'Você raspa o fio de ouro com a faca. Sai fácil, morno, macio. Os mineiros param de cavar e vão embora da galeria, um por um, sem dizer nada, e deixam a lamparina para trás.', fx: [{ ouro: 6 }, { trevas: 1 }] } },
        { id: 'decimo', t: 'Perguntar por que ninguém passa do décimo poço', teste: { per: 'persuasao', cd: 13 }, uma: 1,
          ok: { txt: '"Porque no décimo primeiro a pedra fica quente demais para a mão", diz a mulher. "E porque o meu avô passou. Voltou contando que a galeria lá embaixo tinha degraus, largos demais para pé de gente." Ela volta a cavar. "Viveu até velho, na cama, e não desceu nunca mais."', fx: [{ xp: 25 }] },
          falha: { txt: '"Porque não", diz a mulher, e é a resposta mais completa que ela vai dar.' } },
        { id: 'ar', t: 'Seguir o ar quente para além do décimo poço', teste: { per: 'percepcao', cd: 15 },
          ok: { txt: 'Depois do décimo poço as lamparinas acabam e a parede fica quente demais para encostar. O ar sobe de baixo, morno, com cheiro de moeda velha, e vocês o seguem até uma escada cavada na rocha, de degraus largos demais para pé de gente. Os mineiros não vêm até aqui. Agora vocês sabem onde fica a descida.', fx: [{ flag: 'amb_rev_monte_juramento_abismo' }, { xp: 30 }] },
          falha: { txt: 'O calor aperta, a lamparina engasga e o ar parece vir de todos os lados ao mesmo tempo. Vocês voltam antes de a chama apagar. Lá de cima, um mineiro velho balança a cabeça, aliviado.' } }
      ],
      encontros: [{ p: 1, g: [['inquieto', 2]] }, { p: 1, g: [['srd_elemental_terra', 1]], nv: [6, 10] }],
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       VILA DA FORCA ALTA
       ================================================================== */
    'lug:forca_alta': {
      txt: {
        desc: 'A Vila da Forca Alta se vê da estrada muito antes de se ver a vila: três andares de madeira preta numa colina, a forca mais alta do Império, com uma escada que range no vento. Em volta dela cresceu a praça, em volta da praça a feira, e em volta da feira a vila. Toda sexta há execução, com castanha assada, quentão em caldeirão e um teatrinho de bonecos.',
        clima: ['O vento faz a escada da forca ranger, e um cachorro da praça late para ela.', 'Um homem pinta de novo a placa da praça: A MAIS ALTA DO IMPÉRIO.', 'Cheiro de quentão e castanha vem de uma barraca que nunca fecha.', 'O teatrinho de bonecos ensaia, num dia de semana, para uma plateia de três velhas.'],
        sentidos: { cheiro: 'quentão, castanha e alcatrão de corda nova', som: 'pregões de feira, o rangido da escada e o sino da praça', luz: 'clara, de colina, com a sombra comprida da forca passando pelas casas ao longo do dia' },
        gente: 'Sexteiros prósperos, vendedores de corda, carrascos de passagem e gente de todo Durnhal que vem às sextas.'
      },
      historia: {
        fundacao: 'A vila nasceu em volta da forca, e não o contrário. Quando o Império quis uma forca que se visse da estrada do sul inteira, mandou erguer três andares de madeira preta numa colina vazia; a feira veio atrás dos condenados, e as casas vieram atrás da feira.',
        ferida: 'Num inverno de fome, a forca ficou três sextas seguidas sem condenado, e a vila quase morreu junto com a feira. Na quarta sexta havia um, e ninguém quis saber de onde ele tinha saído. Desde então a Forca Alta nunca mais ficou sem.',
        agora: 'Toda sexta há castanha assada, quentão, linguiça, um teatrinho de bonecos e um nó lá no alto. A vila inteira vive disso, e vive bem. Os sexteiros ricos moram perto da praça; os outros ficam com a vista.',
        segredo: 'O velho das cordas vende pedaços de corda de enforcado como amuleto contra mentira. Quem compra não sabe que ele corta as cordas ainda novas, antes da sexta, e que nenhuma delas tocou pescoço nenhum.',
        quem: [
          { n: 'Ludovico Cânhamo', papel: 'o velho das cordas', quer: 'morrer rico sem nunca ter visto uma sexta de perto', teme: 'que alguém compre uma corda e volte para reclamar' },
          { n: 'Wilma Brasa', papel: 'dona da taverna O Nó Bem Feito', quer: 'que as sextas continuem e que os filhos dela nunca precisem delatar ninguém para comer', teme: 'a sexta em que o condenado for um vizinho' },
          { n: 'Juiz Teobaldo Saibro', papel: 'juiz de sexta', quer: 'terminar o ano sem pôr nome de vizinho num cartaz', teme: 'que a vila descubra que ele também conta os dias sem condenado' }
        ]
      },
      pontos: [
        { id: 'feira', t: 'Andar pela feira, mesmo não sendo sexta', txt: 'Mesmo num dia comum há barracas abertas: castanha, quentão, linguiça, fitas, e uma barraca de bonecos de pano que imitam juízes, carrascos e condenados, vendidos em jogo de três. A vendedora explica que os meninos brincam de sexta, e que quem é o condenado na brincadeira ganha doce, para não chorar.' },
        { id: 'boneco', t: 'Pedir ao teatrinho uma peça em que o carrasco sobe à forca', teste: { per: 'atuacao', cd: 14 }, uma: 1,
          ok: { txt: 'O bonequeiro hesita, depois topa, por uma moeda. A plateia de três velhas ri tanto que chama mais gente, e no fim a praça inteira aplaude o carrasco de pano balançando. Ninguém comenta depois. Mas todo mundo comenta.', fx: [{ ouro: 2 }, { xp: 25 }] },
          falha: { txt: 'O bonequeiro guarda os bonecos na caixa, um por um, e diz que não faz peça de mau agouro. As três velhas vão embora, e uma delas cospe no chão do lado de vocês.', fx: [{ rep: 'ferro', v: -1 }] } },
        { id: 'corda', t: 'Examinar as cordas do velho Ludovico', teste: { per: 'investigacao', cd: 13 }, uma: 1,
          ok: { txt: 'As cordas são de cânhamo novo, sem uma fibra esmagada, sem uma mancha. Nenhuma delas tocou pescoço nenhum. Ludovico vê que você viu, pisca um olho e põe uma de graça no seu bolso. "Contra mentira", diz. "Funciona igual."', fx: [{ xp: 30 }] },
          falha: { txt: 'Você mexe tanto nas cordas que fica constrangido de não comprar. Compra uma, por educação.', fx: [{ ouro: -0.5 }] } }
      ]
    },
    'lug:forca_alta/alto': {
      n: 'O Cadafalso Mais Alto',
      chamada: 'Subir a escada da forca mais alta do Império',
      estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'Subir a escada da forca num dia que não é sexta é permitido, e custa uma moeda ao guarda. Lá em cima, no terceiro andar, o cadafalso é uma plataforma de tábuas gastas com o alçapão no meio e a alavanca ao lado, e o vento é tanto que a corda de reserva balança sozinha. Daqui se vê a estrada do sul inteira, até a Paliçada, e para o norte, num dia limpo, a forja do Monte.',
        clima: ['O alçapão range quando alguém pisa perto dele, e todos dão um passo para trás.', 'Uma gralha pousa na viga da corda e fica olhando a praça como um juiz.', 'Lá embaixo, a feira parece uma toalha de mesa cheia de migalhas.'],
        sentidos: { cheiro: 'madeira alcatroada e vento de pinheiro', som: 'o vento nas cordas e a feira muito longe', luz: 'de céu aberto, sem nada entre você e ele' },
        gente: 'O guarda da escada, que sobe junto e não larga a alavanca de vista.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'vista', t: 'Olhar a estrada do sul até a Paliçada', txt: 'A estrada desce entre os pinheiros em linha reta, de marco em marco, até uma risca escura que corta o vale de barranco a barranco: a Paliçada de Vigia. Do outro lado, a terra fica cinzenta e amarela, e começa a Terra Magra. O guarda aponta com orgulho: "Daqui se vê o condenado chegar com um dia de antecedência."' },
        { id: 'alavanca', t: 'Puxar a alavanca do alçapão vazio', fx: [{ ouro: -1 }], txt: 'O alçapão cai com um estrondo que a vila inteira ouve, e a praça para. Por um instante, cada sexteiro lá embaixo levanta a cabeça e conta os andares, como quem confere se é sexta. O guarda da escada sobe a última rampa correndo, pálido, e cobra a multa sem conseguir falar.' },
        { id: 'no', t: 'Examinar o nó da corda de reserva', teste: { per: 'investigacao', cd: 13 }, uma: 1,
          ok: { txt: 'O nó é perfeito, de treze voltas, apertado com cuidado de costureira, e tem um fio vermelho trançado no meio: a assinatura do carrasco da semana. O guarda conta que os carrascos da Vila Carrasca ensinam a dar o nó em silêncio, e que um nó bem feito é a última gentileza que a Lei faz.', fx: [{ xp: 25 }] },
          falha: { txt: 'Você mexe no nó, e ele se desfaz na sua mão. O guarda empalidece e passa meia hora refazendo, xingando baixinho, porque nó desfeito em forca é agouro de sexta ruim.' } }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:forca_alta/interior': {
      n: 'O Nó Bem Feito',
      chamada: 'Entrar no Nó Bem Feito',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'O Nó Bem Feito é a taverna da praça, de teto baixo e mais gente do que bancos, com um pedaço de corda de forca pendurado em cima do balcão, por sorte. Wilma Brasa serve sem perguntar se querem mais e não aceita que ninguém coma de pé. Nas sextas a fila da linguiça começa de madrugada; nos outros dias, é o lugar mais calmo da Terra das Sextas.',
        clima: ['Wilma bate com a concha no balcão para pedir silêncio, e ninguém faz silêncio.', 'Um contrabandista no canto finge que dorme e não dorme.', 'Alguém canta o ninar da marca, e a mesa inteira bate na madeira no refrão.'],
        gente: 'Sexteiros, carroceiros, um contrabandista que sempre está no canto e Wilma, de avental e opinião.'
      },
      pontos: [
        { id: 'comer', t: 'Pedir quentão de sexta, mesmo não sendo sexta', se: { ouro: 0.2 }, mostrar: 'O quentão custa 2 pp', fx: [{ ouro: -0.2 }], txt: 'Vinho quente com cravo, casca de laranja e um gole de aguardente que Wilma não confessa. "Quentão de sexta é outro", ela avisa. "Na sexta a gente põe mais aguardente. Para o povo aguentar olhar para cima."' },
        { id: 'wilma', t: 'Perguntar a Wilma se ela vai às sextas', txt: '"Vou", diz, sem parar de servir. "Todo mundo vai. Quem não vai precisa explicar por quê, e a explicação vai para o Livro." Ela enxuga as mãos no avental. "Mas eu fico de costas. Sirvo quentão de costas para a forca há vinte anos. Ninguém nunca reparou, e vocês não vão contar."' },
        { id: 'sorte', t: 'Querer comprar a corda da sorte de cima do balcão', txt: 'Wilma ri alto. "Essa não se vende. Foi da primeira sexta da taverna, e o pendurado dela era o meu avô, que tinha roubado a taverna do dono anterior. Sorte de família." Ela toca a corda ao passar, como quem toca a cabeça de um cachorro velho.' }
      ]
    },

    /* ==================================================================
       PALIÇADA DE VIGIA
       ================================================================== */
    'lug:palicada': {
      txt: {
        desc: 'A Paliçada de Vigia é um muro de troncos apontados que atravessa a estrada do sul de um barranco a outro, com um portão no meio e uma mesa de feltro verde na frente. Cada viajante estende a mão, o escrivão fura a ponta do dedo com uma agulha de prata e recolhe uma gota num frasco do tamanho de um dedo, com nome e data. Do lado de dentro, um sabujo de patrulha cheira cada frasco, devagar, e decora.',
        clima: ['A fila de carroças anda um passo e para.', 'Um sabujo de olhos vermelhos espirra, e o escrivão anota o espirro.', 'Uma caixa de frascos cheia é lacrada e posta numa carroça para Ferrumgard.'],
        sentidos: { cheiro: 'resina de tronco novo, cavalo e um fio de sangue', som: 'a agulha, o carimbo e o sabujo farejando', luz: 'clara, de estrada aberta' },
        gente: 'Soldados de Ferro, escrivães de luva, sabujos de patrulha e uma fila de viajantes que já sabem estender a mão.'
      },
      pontos: [
        { id: 'gota', t: 'Dar a gota e passar', txt: 'A agulha é rápida e quase não dói. O escrivão escreve o seu nome no rótulo, com a data, e põe o frasco na caixa. "O sangue lembra o caminho", diz, sem levantar os olhos. "Se um dia o senhor fugir de alguma coisa, ele ajuda a gente a achar." Ele sopra o dedo furado, gentil, e chama o próximo.' },
        { id: 'contornar', t: 'Atravessar o barranco por fora da Paliçada', teste: { per: 'furtividade', cd: 15 }, uma: 1,
          ok: { txt: 'Vocês descem o barranco, atravessam o riacho e sobem do outro lado sem que ninguém veja. Agora há na estrada do sul um grupo que não consta em frasco nenhum, e isso, em Durnhal, é quase ser invisível.', fx: [{ xp: 30 }, { flag: 'amb_palicada_contornou' }] },
          falha: { txt: 'No meio do barranco, um sabujo levanta a cabeça lá em cima e uiva. Vocês voltam para a fila com lama até os joelhos e uma mordida de lembrança.', fx: [{ dano: '1d6', t: 'perf' }] } },
        { id: 'escrivao', t: 'Conversar com o escrivão sobre os frascos', teste: { per: 'persuasao', cd: 13 }, uma: 1,
          ok: { txt: 'Ele se anima: ninguém pergunta. Os frascos vão para o Registro em Ferrumgard, contados, e os sabujos aprendem o cheiro de cada um. "Um sabujo bom lembra de mil frascos", diz. "O melhor que já tivemos lembrava de quatro mil, e de quem tinha mentido o nome." Ele mostra a caixa com orgulho de pai.', fx: [{ xp: 20 }] },
          falha: { txt: 'O escrivão responde que perguntar sobre o Registro é coisa de quem tem o que esconder, e pede mais uma gota, de outro dedo, "para conferir".', fx: [{ dano: '1d2', t: 'perf' }] } }
      ]
    },
    'lug:palicada/alto': {
      n: 'O Adarve dos Troncos',
      chamada: 'Subir ao adarve da Paliçada',
      estrato: 'alto', variante: 'muralha',
      txt: {
        desc: 'Por uma escada de mão se sobe ao adarve, uma passarela de tábuas atrás das pontas dos troncos, de onde os sentinelas olham a estrada do sul até as colinas. Há um braseiro de sinal em cada canto, pronto para acender, e uma fileira de bestas carregadas penduradas em ganchos. Os sentinelas contam a fila como quem conta ovelhas, para não dormir.',
        clima: ['Um sentinela boceja e conta em voz alta: "quarenta e um, quarenta e dois".', 'O vento faz as pontas dos troncos assobiarem.', 'Ao longe, uma fumaça de sinal sobe de outra colina, e todos conferem se não é a deles.'],
        sentidos: { cheiro: 'resina, couro e braseiro apagado', som: 'tábuas rangendo e uma contagem sem fim', luz: 'de estrada aberta, sem sombra' },
        gente: 'Sentinelas de Ferro de capa vermelha desbotada, e um sargento que escreve relatórios até sobre o tempo.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'contar', t: 'Contar a fila junto com o sentinela', txt: 'Sessenta e três pessoas, onze carroças, dois bois, um bode. O sentinela anota tudo numa tábua de cera e apaga no fim do turno. "Ninguém lê", explica. "Mas se eu não contar, alguém pergunta por que não contei." Ele oferece a você a tábua, para contar o turno seguinte, e quase parece um presente.' },
        { id: 'besta', t: 'Treinar tiro de besta com os sentinelas', teste: { atr: 'des', cd: 13 }, uma: 1,
          ok: { txt: 'Três virotes no poste da curva, um atrás do outro. Os sentinelas apostam no seu quarto tiro e perdem. Pagam em vinagre de marcha e em respeito.', fx: [{ xp: 25 }] },
          falha: { txt: 'O virote sai torto e crava no telhado da guarita. O sargento arranca, olha e guarda no bolso para mostrar aos amigos.' } },
        { id: 'sinal', t: 'Acender o braseiro de sinal, só para ver', fx: [{ rep: 'ferro', v: -1 }], txt: 'Você encosta a tocha no braseiro antes que alguém possa impedir. A fumaça sobe preta, e três colinas adiante outra fumaça responde, e depois outra, e em meia hora metade de Durnhal sabe que alguma coisa aconteceu na Paliçada. O sargento não grita: já está escrevendo o relatório, com o seu nome na primeira linha.' }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:palicada/interior': {
      n: 'O Quartel da Paliçada',
      chamada: 'Entrar no quartel da Paliçada',
      estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'O quartel é um barracão comprido de tábuas, com beliches de um lado, uma mesa de comer do outro e um fogão no meio, onde sempre há uma panela de papa de legião. Nas paredes, pendurados em pregos numerados, os capacetes de crista dos centenários que já serviram ali, cada um com o nome riscado por dentro. Debaixo da mesa dorme um sabujo velho que não sai mais em patrulha.',
        clima: ['Um soldado engraxa a bota com sebo e canta baixinho uma canção de marcha.', 'O sabujo velho abre um olho quando alguém entra, e fecha.', 'A papa borbulha no fogão como lama quente.'],
        sentidos: { cheiro: 'papa de legião, sebo e cão', som: 'dados na mesa e roncos de beliche', luz: 'a boca do fogão e duas lamparinas' },
        gente: 'Soldados de folga, um sargento de bigode e o velho Fiel, debaixo da mesa.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'papa', t: 'Aceitar uma tigela de papa de legião', fx: [{ cura: '1d4', em: 'todos' }], uma: 1, txt: 'Trigo cozido com toucinho, grosso como argamassa. Os soldados comem com pressa, como se alguém fosse tocar a corneta no meio da tigela, e alguém sempre toca. Vocês comem devagar, e eles acham isso a coisa mais engraçada do mundo.' },
        { id: 'capacetes', t: 'Perguntar pelos capacetes da parede', txt: 'O sargento conta a história de cada um como quem reza: este morreu na Planície, este foi promovido, este fugiu e foi pego, este ainda está vivo e manda cartas. "A gente não joga fora capacete de ninguém", diz. "Nem dos que fugiram. Principalmente dos que fugiram."' },
        { id: 'sabujo', t: 'Fazer amizade com o sabujo velho', teste: { per: 'adestrar', cd: 12 }, uma: 1,
          ok: { txt: 'O sabujo lambe o seu dedo furado, devagar, e deita a cabeça no seu pé. Os soldados riem: o velho Fiel nunca fez isso com ninguém. "Agora ele não esquece vocês nunca", diz um. É um elogio e uma ameaça, e ninguém sabe qual dos dois.', fx: [{ xp: 20 }] },
          falha: { txt: 'O sabujo cheira a sua mão, cheira de novo e rosna baixo, sem levantar. Os soldados param de rir e olham para você de outro jeito.' } },
        { id: 'dados', t: 'Jogar dados com os soldados de folga', teste: { per: 'prestidigitacao', cd: 13 }, uma: 1,
          ok: { txt: 'Os dados caem do seu lado três vezes. Os soldados pagam em prata e juram, de pedra no chão, revanche na próxima vez que vocês passarem.', fx: [{ ouro: 2 }] },
          falha: { txt: 'Os dados caem do lado deles, e os soldados cobram com a seriedade de quem cobra imposto.', fx: [{ ouro: -1 }] } },
        { id: 'pausa', t: 'Descansar um pouco num beliche vazio', descanso: 'curto', desc: 'Descanso curto' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       RETIDÃO
       ================================================================== */
    'lug:m2_retidao': {
      txt: {
        desc: 'Retidão parece desenhada por um escrivão de régua: casas caiadas idênticas, portas de ferro numeradas e sem tranca, ruas varridas duas vezes ao dia até não sobrar uma folha. A forca da praça é nova, de madeira clara, sem um arranhão de corda. Todo mundo sorri, e ninguém pergunta por ninguém.',
        clima: ['Um varredor varre a mesma pedra pela segunda vez, com cuidado.', 'Uma criança corre na rua, para, olha para os lados e volta a andar.', 'A caixa de delações da praça range quando o vento bate na tampa.'],
        sentidos: { cheiro: 'cal fresca e sabão', som: 'vassouras, passos e bons-dias', luz: 'branca, de parede caiada' },
        gente: 'Os retos: famílias escolhidas a dedo, que sorriem muito e cumprimentam sempre.'
      },
      historia: {
        fundacao: 'Retidão foi fundada por decreto do Escrivão-Mor, há trinta anos, num vale vazio da Costa do Grilhão, para ser o exemplo: casas iguais, ruas retas, portas sem tranca e uma família escolhida para cada número. Os primeiros moradores vieram de todo Durnhal, sorteados entre os cidadãos de registro mais limpo.',
        ferida: 'No oitavo ano houve um crime, um só, um furto de galinha, e a vila quase perdeu o prêmio. Desde então nenhum crime consta. Quem é delatado não sobe à forca da praça, que estragaria o registro: muda-se, de noite, e de manhã a casa dele já tem outra família.',
        agora: 'Sete anos seguidos de prêmio, e o oitavo a caminho. O Intendente Aldrava recebe os visitantes de luvas brancas, os moradores sorriem e cumprimentam, e a caixa de delações da praça se esvazia toda manhã, antes do sol.',
        segredo: 'Nenhuma casa de Retidão tem tranca, mas todas têm, na porta, uma fresta na altura do olho, de fora para dentro. Foram feitas assim, de fábrica, junto com a vila, e ninguém lembra de ter pedido.',
        quem: [
          { n: 'Intendente Aldrava', papel: 'intendente da vila-modelo, de luvas brancas', quer: 'o oitavo prêmio, e depois um posto em Ferrumgard', teme: 'uma mancha no registro que não dê para mudar de casa' },
          { n: 'Adelheid', papel: 'tecelã da Rua Três', quer: 'que alguém diga em voz alta para onde o marido dela se mudou', teme: 'que o tear dela também se mude, uma noite' },
          { n: 'Lambert Vassoura', papel: 'varredor-chefe', quer: 'uma rua que fique limpa sozinha, para poder dormir até mais tarde', teme: 'achar no chão, um dia, alguma coisa que não dê para varrer' }
        ]
      },
      pontos: [
        { id: 'sorrir', t: 'Cumprimentar os moradores de volta', txt: 'Eles sorriem. Você sorri. Eles sorriem mais. Depois de dez minutos de rua, o rosto de todo mundo do grupo dói, e o de nenhum morador parece doer.' },
        { id: 'fresta', t: 'Reparar nas portas sem tranca', teste: { per: 'percepcao', cd: 13 }, uma: 1,
          ok: { txt: 'As portas não têm tranca, mas todas têm uma fresta na altura do olho, e as frestas estão abertas, e há olhos nelas. Em todas. Vocês atravessam a vila inteira sendo olhados por trás de cada porta, e ninguém abre nenhuma.', fx: [{ xp: 25 }] },
          falha: { txt: 'Vocês não reparam em nada de errado. É uma vila perfeita, e vocês saem dela com vontade de morar ali, o que, pensando depois, é o pior de tudo.' } },
        { id: 'caixa', t: 'Pôr na caixa de delações um papel em branco', uma: 1, fx: [{ xp: 20 }], txt: 'O papel some na fenda. Na manhã seguinte, o Intendente Aldrava atravessa a praça com o papel em branco na mão enluvada, olhando para ele como quem olha uma cobra. O dia inteiro, Retidão sorri com mais força.' },
        { id: 'forca', t: 'Olhar a forca nova de perto', txt: 'A madeira é clara e cheira a resina, e a corda ainda está enrolada no papel de fábrica, com o selo da cordoaria de Porto Grilhão. Não há um arranhão. Ao lado dela, a placa do prêmio foi lustrada hoje cedo.' }
      ]
    },
    'lug:m2_retidao/interior': {
      n: 'O Registro Limpo',
      chamada: 'Entrar no Registro Limpo',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A taverna de Retidão chama-se O Registro Limpo e é limpa como um registro: mesas enceradas, canecas alinhadas por tamanho e um quadro de preços que nunca muda. Conversa-se sobre o tempo. Só sobre o tempo. Uma vez por noite alguém comenta que o tempo está bom, e todos concordam, aliviados.',
        clima: ['O taverneiro alinha as canecas pela terceira vez.', 'Duas mesas discutem, com muita educação, se vai ou não vai chover.', 'Uma risada começa num canto e para no meio, sozinha.'],
        gente: 'Moradores de roupa limpa e conversa curta, e um taverneiro que sorri igual para todo mundo.'
      },
      pontos: [
        { id: 'tempo', t: 'Puxar conversa sobre qualquer coisa que não seja o tempo', teste: { per: 'persuasao', cd: 16 }, uma: 1,
          ok: { txt: 'Você consegue que um velho fale da pesca; da pesca ele passa para o filho que pescava, do filho para o barco do filho, e para. Olha em volta. Diz que o tempo está bom. Mas, ao sair, aperta a sua mão com força demais.', fx: [{ xp: 30 }] },
          falha: { txt: 'Cada pergunta que você faz volta como uma frase sobre o tempo. O taverneiro, por fim, comenta que amanhã vai chover, e a sala inteira concorda, aliviada.' } },
        { id: 'comer', t: 'Pedir uma cerveja', se: { ouro: 0.2 }, mostrar: 'A cerveja custa 2 pp', fx: [{ ouro: -0.2 }], txt: 'Boa, fria, e servida com um sorriso que não muda nem quando você paga com uma moeda amassada.' },
        { id: 'cancao', t: 'Pedir que alguém cante alguma coisa', txt: 'O taverneiro sorri e diz que em Retidão não se canta depois das oito, para não incomodar os vizinhos. São seis e meia. Ele continua sorrindo. Num canto, um velho começa a assobiar baixinho uma canção de pescador, e para no segundo verso, sozinho, e comenta que o tempo está bom.' }
      ]
    },
    'lug:m2_retidao/alto': {
      n: 'O Campanário que Conta',
      chamada: 'Subir ao campanário de Retidão',
      estrato: 'alto', variante: 'campanario',
      txt: {
        desc: 'O campanário de Retidão tem um sino só, de bronze polido, e uma corda que desce até a praça. O sino toca as horas, e toca também uma badalada curta toda vez que uma família se muda. Do alto se vê a vila inteira em quadrados iguais, e a estrada que desce para Porto Grilhão, varrida até a curva.',
        clima: ['O sino estremece com o vento e solta um zumbido de bronze.', 'Lá embaixo, uma porta se abre e se fecha, e uma fresta se acende.', 'Uma andorinha entra pela janela do campanário e sai pela outra, sem parar.'],
        sentidos: { cheiro: 'bronze e pó de cal', som: 'o zumbido do sino e o mar ao longe', luz: 'branca, da vila caiada lá embaixo' },
        gente: 'O sineiro, que sobe quatro vezes por dia e conta as badaladas na parede.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'riscos', t: 'Contar os riscos de carvão na parede do sineiro', teste: { per: 'investigacao', cd: 13 }, uma: 1,
          ok: { txt: 'O sineiro marca cada badalada curta com um risco de carvão, em grupos de cinco. Há riscos de sete anos. Muitos. Mais do que famílias na vila, se se contar direito. Vocês contam direito, e descem calados.', fx: [{ xp: 30 }, { flag: 'amb_retidao_riscos' }] },
          falha: { txt: 'A parede está cheia de riscos de carvão, e você não sabe o que eles contam. O sineiro, quando você pergunta, diz que conta as horas.' } },
        { id: 'estrada', t: 'Olhar a estrada que desce para o porto', txt: 'A estrada de Porto Grilhão é varrida até a curva, como todas as ruas de Retidão. Depois da curva, não. Da curva em diante há marcas de roda de carroça, sempre de noite, e um rastro fino, no meio, de alguma coisa de ferro arrastada no chão.' },
        { id: 'sino', t: 'Dar uma badalada curta no sino', fx: [{ rep: 'ferro', v: -1 }], txt: 'O som corre a vila inteira. Em um instante, todas as portas se abrem ao mesmo tempo e todos os moradores saem às soleiras, sorrindo, para ver quem se mudou. Ficam ali um tempo comprido, sorrindo, olhando umas para as outras. Depois entram. O sineiro sobe a escada, muito devagar.' }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       PORTO GRILHÃO
       ================================================================== */
    'lug:m2_porto_grilhao': {
      txt: {
        desc: 'O Porto Grilhão é um cais de ferro rebitado numa enseada de pedra preta, onde o mar bate como quem quer entrar. Guindastes, correntes, uma guarita com um livro preso por cadeado e navios de casco baixo e remos compridos. Daqui partem o ferro e o grão para Sahrim, e os navios de condenados, com os presos acorrentados pelo tornozelo a uma corrente só, de proa a popa.',
        clima: ['Um guindaste gira devagar sobre a enseada com uma rede cheia de lingotes.', 'Nos telhados, barris de molho de peixe fermentam ao sol, e o cheiro chega antes do vento.', 'Um marinheiro cospe na água e toca a bolinha de cera pendurada no pescoço.'],
        sentidos: { cheiro: 'peixe fermentado, sal e ferro molhado', som: 'correntes, gaivotas e o mar batendo na pedra preta', luz: 'cinza de mar, refletida no ferro do cais' },
        gente: 'Marinheiros de bolinha de cera no pescoço, estivadores, mestres de cais e condenados em fila.'
      },
      historia: {
        fundacao: 'O único porto de Durnhal foi rebitado, e não construído: um cais de ferro sobre estacas numa enseada de pedra preta. Daqui partiam os navios de ferro e grão para Sahrim, pelo Tratado do Selo Duplo, o mais velho em vigor, e hoje partem também os navios de condenados.',
        ferida: 'O Paciência Velho afundou na saída da enseada com cento e quarenta condenados presos a uma corrente só, e todos afundaram juntos. A corrente ainda está lá embaixo, e nas marés baixas os pescadores sentem os anzóis agarrarem nela.',
        agora: 'Os navios saem com a maré, carregados de ferro, de grão e de gente. Os marinheiros andam com bolinhas de cera no pescoço, por causa do caminho do norte, que passa pelo Rochedo das Harpias. E nos telhados, ao sol, fermenta o molho de peixe que vai em toda comida do Império.',
        segredo: 'Os mestres do cais pesam os condenados antes do embarque, e a carga de um navio de condenados é declarada em arrobas, como grão. Quem lê o livro preso por cadeado sabe exatamente quanto pesou cada pessoa que saiu de Durnhal pelo mar, e para onde foi.',
        quem: [
          { n: 'Mestra Otília Breu', papel: 'mestra do cais, guardiã do livro de embarques', quer: 'um ano sem naufrágio, para poder dormir em terra', teme: 'que a corrente do Paciência Velho apareça numa maré muito baixa' },
          { n: 'Gaspar Cera', papel: 'vendedor de bolinhas de cera para os ouvidos', quer: 'ouvir uma harpia cantar uma vez, de longe, sem cera', teme: 'gostar' },
          { n: 'Sela Salmoura', papel: 'fermentadora de molho dos telhados', quer: 'que o molho dela chegue à mesa do Imperador', teme: 'chuva na semana da salga' }
        ]
      },
      pontos: [
        { id: 'cera', t: 'Comprar bolinhas de cera de Gaspar', se: { ouro: 0.1 }, mostrar: 'A cera custa 1 pp', fx: [{ ouro: -0.1 }], txt: 'Duas bolinhas de cera de abelha, macias, num cordão de couro para pendurar no pescoço. "Para o caminho do norte", diz Gaspar. "Quando passar do Rochedo, enfia nos ouvidos e canta qualquer coisa por dentro. Quem ouve as harpias pula do barco sorrindo." Ele diz isso com uma ponta de inveja.' },
        { id: 'embarque', t: 'Ver um navio de condenados embarcar', txt: 'Os presos sobem a prancha em fila, presos pelo tornozelo à corrente do navio, que vai de proa a popa. A mestra do cais lê o peso de cada um em voz alta e o escrivão anota. Quando o último sobe, a corrente é fechada com um cadeado do tamanho de uma cabeça, e o selo só se quebra no destino.' },
        { id: 'molho', t: 'Subir aos telhados e provar o molho direto do barril', teste: { sv: 'con', cd: 12 }, uma: 1,
          ok: { txt: 'Sela Salmoura mergulha uma colher de pau no barril e oferece. É salgado, fermentado, profundo como o mar. Você engole sem fazer careta, e ela ri, satisfeita, e diz que agora você pode comer em qualquer mesa do Império.', fx: [{ xp: 15 }] },
          falha: { txt: 'O molho direto do barril é dez vezes mais forte que o da mesa. Você fica de olhos cheios de água por meia hora, e Sela acha isso um elogio.' } },
        { id: 'loja', t: 'Passar no armazém do cais', loja: 'porto', desc: 'Mercadorias do mar' }
      ]
    },
    'lug:m2_porto_grilhao/alto': {
      n: 'O Guindaste Grande',
      chamada: 'Subir ao guindaste grande do cais',
      estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'O guindaste grande do cais é uma torre de ferro rebitado com um braço que gira sobre a enseada, e no topo há uma cabine de onde o guindasteiro manda descer carga e gente. Daqui se vê o mar cinzento até as ilhas e, num dia limpo, ao norte, o Rochedo das Harpias, como um dente quebrado. O vento cheira a sal e a ferrugem.',
        clima: ['O braço do guindaste range e gira, e a cabine inteira balança.', 'Gaivotas pousam no braço e olham a carga lá embaixo com interesse.', 'Ao norte, sobre o Rochedo, uma nuvem escura de asas sobe e desce.'],
        sentidos: { cheiro: 'sal, graxa e ferrugem', som: 'roldanas, vento e gaivotas', luz: 'cinza de mar, imensa' },
        gente: 'Hartwig, o guindasteiro, que tem uma bolinha de cera num ouvido e nenhuma no outro.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'harpias', t: 'Olhar o Rochedo das Harpias ao longe', teste: { per: 'percepcao', cd: 14 }, uma: 1,
          ok: { txt: 'A nuvem sobre o Rochedo são asas, centenas, subindo e descendo em volta da pedra. Daqui é longe demais para ouvir. Mas Hartwig tira a cera do ouvido, escuta um instante com os olhos fechados e põe a cera de volta, depressa, e não fala com vocês pelo resto da hora.', fx: [{ xp: 25 }] },
          falha: { txt: 'O Rochedo é só um dente cinzento no mar cinzento. Hartwig diz que é melhor assim, e que quem enxerga bem demais daqui acaba pedindo para ir ver de perto.' } },
        { id: 'girar', t: 'Pedir para manobrar o guindaste', teste: { atr: 'for', cd: 14 }, uma: 1,
          ok: { txt: 'A manivela pesa como um boi, mas gira. A rede de lingotes sobe, cruza o cais e desce macia no porão de um navio, sem bater em nada. Hartwig aplaude com as mãos de couro e divide com você a gorjeta dos estivadores.', fx: [{ ouro: 1 }, { xp: 20 }] },
          falha: { txt: 'A rede balança, bate num mastro e derruba um estivador na água. Ele sai rindo e xingando, e o cais inteiro ri junto, menos Hartwig.' } },
        { id: 'ouvido', t: 'Perguntar a Hartwig por que usa cera num ouvido só', txt: '"Para escutar o cais com um e não escutar o mar com o outro", ele diz. "O mar daqui chama. Não as harpias: o mar mesmo. Chama com a voz dos que estão presos na corrente do Paciência Velho." Ele dá de ombros. "Pelo menos é o que eu ouço. Por isso a cera."' }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_porto_grilhao/interior': {
      n: 'A Corrente Só',
      chamada: 'Entrar na taverna A Corrente Só',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A taverna do cais se chama A Corrente Só, por causa dos navios de condenados, e tem, em vez de balcão, um tronco de proa de navio afundado. Os marinheiros bebem com as bolinhas de cera penduradas no pescoço, cantam canções de remo e não falam dos que embarcam acorrentados, porque um dia pode ser o primo de alguém.',
        clima: ['Uma mesa inteira canta uma canção de remo, batendo o compasso com as canecas.', 'Um marinheiro velho conta as ondas de uma tempestade com os dedos, para os novatos.', 'Alguém bate a caneca no elo cravado no balcão antes do primeiro gole.'],
        gente: 'Marinheiros, estivadores, uma ou outra mulher de condenado esperando notícia e a dona, de braços de remadora.'
      },
      pontos: [
        { id: 'proa', t: 'Perguntar de que navio é a proa do balcão', txt: 'Do Paciência Velho, tirada do mar numa maré baixa. Tem ainda um elo de corrente cravado na madeira, e os marinheiros batem nele com a caneca antes do primeiro gole, por todos os que estavam presos nele. Você bate também. A dona da taverna enche a sua caneca sem cobrar, por isso.' },
        { id: 'cancao', t: 'Aprender uma canção de remo', txt: '"Puxa o remo, puxa o mar, / quem puxou não vai voltar; / puxa o remo, puxa o céu, / quem voltou não é mais seu." A taverna inteira canta, batendo na mesa, e no último verso todo mundo toca a bolinha de cera do pescoço, como quem bate na madeira.' }
      ]
    },
    'lug:m2_porto_grilhao/subsolo': {
      n: 'Os Porões de Embarque',
      chamada: 'Descer aos porões debaixo do cais',
      estrato: 'subsolo', variante: 'masmorra',
      txt: {
        desc: 'Debaixo do cais, entre as estacas de ferro, há porões de pedra onde os condenados esperam o navio, presos pelo tornozelo à corrente que vai embarcar com eles. A maré entra pelas grades na hora da cheia e molha até os joelhos. Os guardas descem só para contar.',
        clima: ['A maré sobe um palmo, e os presos levantam os pés da água ao mesmo tempo, como uma dança.', 'Um caranguejo passeia na corrente, de elo em elo.', 'Lá em cima, alguém arrasta um barril pelo cais, e o teto inteiro ronca.'],
        sentidos: { cheiro: 'água do mar parada, ferro e gente', som: 'a maré nas grades e a corrente mexendo', luz: 'listras de luz cinzenta pelas grades' },
        gente: 'Condenados à espera do navio, e um guarda que desce com uma lanterna e um número.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'contar', t: 'Acompanhar o guarda na contagem', txt: 'Ele conta em voz alta, tocando cada tornozelo com a ponta da lança: vinte e dois. Confere no papel: vinte e dois. Sobe. Quando ele sai, um dos presos começa a contar de novo, baixinho, de trás para a frente, e os outros respondem cada número com o próprio nome.' },
        { id: 'preso', t: 'Conversar com um preso que diz que se mudou', txt: 'É um tecelão de mãos finas, de roupa limpa demais para o porão. Diz que é de uma vila muito arrumada da costa e que se mudou. "Para onde?", você pergunta. Ele olha a água subindo nos joelhos, e sorri, porque é o costume de onde ele vem. "Para longe. Foi bom para mim."' },
        { id: 'soltar', t: 'Abrir o cadeado do tornozelo de um preso', teste: { per: 'prestidigitacao', cd: 17 }, uma: 1,
          ok: { txt: 'O cadeado cede. Ele olha a corrente, que continua presa nos outros vinte e um, e balança a cabeça. "Corrente só", diz. "Se eu sair, contam um a menos, e alguém paga." Ele fecha o cadeado de novo, sozinho.', fx: [{ xp: 30 }] },
          falha: { txt: 'O guarda volta antes da hora, com a lanterna, e encontra você de joelhos na água, com um gancho na mão. Não grita. Anota. No cais, anotar já é meio caminho para o porão.', fx: [{ rep: 'ferro', v: -1 }] } },
        { id: 'afogado', t: 'Encarar o que sobe da água junto com a maré', luta: { inim: [['afogado', 2]] } }
      ],
      encontros: [{ p: 1, g: [['afogado', 2]] }, { p: 1, g: [['srd_rato_gigante', 3]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       MOSTEIRO DOS MUDOS (a adega e o Antro estão em amb_ferro_4.js)
       ================================================================== */
    'lug:m2_mudos': {
      txt: {
        desc: 'O Mosteiro dos Mudos está agarrado à encosta do oeste como uma ferida de pedra preta, sem sino e sem janela para fora. Os monges fizeram voto de nunca mais falar, para nunca quebrar um juramento, e conversam por batidas na madeira, em código. O Império os honra e manda para cá os segredos que não podem ser ditos, para que fiquem guardados em quem não fala.',
        clima: ['Duas batidas na porta, uma batida lá dentro, e a portinhola se abre.', 'Um monge atravessa o pátio batendo de leve nas pedras do muro, uma por uma, como quem conta.', 'Um mensageiro do palácio entrega um envelope lacrado e vai embora sem esperar resposta.'],
        sentidos: { cheiro: 'cera, pedra fria e pão de centeio', som: 'batidas de todos os ritmos, e nenhuma voz', luz: 'pouca, de pátio fechado' },
        gente: 'Monges de cabeça raspada, noviços que ainda tropeçam no código e mensageiros do palácio de envelope na mão.'
      },
      pontos: [
        { id: 'bater', t: 'Bater duas vezes na porta e esperar', txt: 'Lá dentro, uma batida responde. A portinhola se abre, um olho olha você de cima a baixo, e a porta se abre inteira. O monge que abriu não diz nada, é claro; aponta o caminho do claustro com a mão inteira, e depois bate duas vezes no próprio peito, que você vai aprender que quer dizer "sim".' },
        { id: 'falar', t: 'Dizer alguma coisa em voz alta no pátio', txt: 'A sua voz bate nas paredes e volta, alta demais. Todos os monges do pátio param ao mesmo tempo e olham para você com uma pena enorme, como se você tivesse derrubado uma coisa que não tem conserto. Um noviço cobre os ouvidos com as mãos.' },
        { id: 'envelope', t: 'Observar o que o monge faz com o envelope do palácio', teste: { per: 'intuicao', cd: 15 }, uma: 1,
          ok: { txt: 'O monge que recebe o envelope não o abre: bate três vezes no próprio peito, duas na porta que desce para a adega e uma no chão. Você entende que o segredo vai ser guardado lá embaixo, e que os mudos guardam segredo como os outros guardam vinho.', fx: [{ xp: 25 }, { flag: 'amb_mudos_adega' }] },
          falha: { txt: 'O monge vê você olhando para o envelope e o esconde dentro do hábito, com calma. Depois bate na parede um ritmo curto que faz dois monges virem ficar perto de você o resto da visita.' } }
      ]
    },
    'lug:m2_mudos/interior': {
      n: 'O Claustro das Batidas',
      chamada: 'Entrar no claustro',
      estrato: 'interior', variante: 'nave',
      txt: {
        desc: 'O claustro é um quadrado de colunas de madeira em volta de um poço, e a madeira das colunas está gasta à altura da mão, de séculos de batidas. Cada coluna tem uma voz quando se bate nela, e os monges conversam com as colunas como com instrumentos. Num canto, um noviço aprende o código com um velho, batendo devagar, errando e recomeçando.',
        clima: ['Uma conversa inteira atravessa o claustro de coluna em coluna, e você não entende uma palavra.', 'O velho mestre bate na coluna mais grossa, e todos os monges param para ouvir.', 'Uma gota cai no poço e faz mais barulho que todo o mosteiro.'],
        sentidos: { cheiro: 'madeira velha, cera e água de poço', som: 'batidas, como chuva com gramática', luz: 'a do céu quadrado sobre o poço' },
        gente: 'Monges, noviços e o velho mestre do código, que não fala há cinquenta anos e ri sem som.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'codigo', t: 'Aprender o código das batidas com o velho mestre', teste: { atr: 'int', cd: 13 }, uma: 1,
          ok: { txt: 'O velho ensina com paciência de pedra: duas batidas, sim; uma, não; três, obrigado; uma batida comprida e duas curtas, "quem é?"; e quatro batidas na madeira mais grossa, "deixe passar". Você bate, erra, bate de novo, e na quinta vez o velho sorri com os olhos.', fx: [{ xp: 30 }, { flag: 'amb_mudos_codigo' }] },
          falha: { txt: 'Você bate "obrigado" quando queria dizer bom dia, e "não" quando queria dizer sim. O velho ri sem som, com o corpo inteiro, e o noviço também.' } },
        { id: 'poco', t: 'Perguntar por batidas o que tem no fundo do poço', txt: 'O monge bate uma resposta longa na coluna mais grossa. Você não entende nada, ele sabe que você não entende, e continua batendo até o fim, porque a resposta era aquela e não outra. Quando termina, faz uma reverência, como quem entregou uma carta.' },
        { id: 'silencio', t: 'Sentar uma hora no claustro, em silêncio', descanso: 'curto', desc: 'Descanso curto' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       PONTE DOS FIADORES
       ================================================================== */
    'lug:m2_fiadores': {
      txt: {
        desc: 'Três arcos de pedra sobre o Rio Ferrugem e, no parapeito, um gancho de ferro a cada passo. Nos ganchos, os fiadores dos devedores que fugiram, de cabeça para baixo, amarrados pelos tornozelos, cada um com uma placa no peito: o nome de quem fugiu, a dívida e a data. Os ribeirinhos atravessam olhando para a água, e a água, ruiva de ferro, passa embaixo sem pressa.',
        clima: ['Um pendurado pede água em voz baixa, educado, como quem pede a hora.', 'O vento faz as placas baterem no peito dos fiadores, todas juntas, como sinos de madeira.', 'Uma mulher passa na ponte e enfia um pedaço de pão na boca de um pendurado, sem parar de andar.'],
        sentidos: { cheiro: 'rio de ferro e corda velha', som: 'placas batendo, água e uma tosse de cabeça para baixo', luz: 'a do rio, que reflete tudo cor de ferrugem' },
        gente: 'Fiadores pendurados, parentes que trazem comida às escondidas, um guarda de ponte com o livro dos ganchos e devedores que passam de capuz.'
      },
      pontos: [
        { id: 'hortensio', t: 'Perguntar pela lenda da ponte', txt: 'Hortênsio da Ponte segurou sozinho esta ponte contra uma legião inteira enquanto os companheiros derrubavam os arcos atrás dele, e depois atravessou o rio a nado, de armadura. A ponte foi refeita. Hortênsio ganhou uma estátua, que ficava no meio do parapeito. Quando puseram os ganchos, tiraram a estátua, porque ocupava o lugar de três.' },
        { id: 'velho', t: 'Pagar a dívida do velho do gancho da ponta', se: { ouro: 10 }, mostrar: 'A dívida é de 10 po', uma: 1, fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }, { xp: 50 }], txt: 'No gancho da ponta, um velho pende há três anos pela dívida de um sobrinho que foi para a Planície e não voltou. Você paga ao guarda da ponte, que conta, morde uma moeda e anota. Os ribeirinhos descem o velho devagar, de pé pela primeira vez em três anos, e ele cai de joelhos e não consegue levantar, e chora rindo.' },
        { id: 'gancho', t: 'Perguntar ao guarda como alguém sai do gancho sem pagar', teste: { per: 'intuicao', cd: 13 }, uma: 1,
          ok: { txt: 'De três jeitos, ele conta: o devedor volta e sobe no lugar; alguém paga a dívida inteira; ou o fiador morre, e a dívida passa para o fiador do fiador, que é sempre a família. "A conta sempre fecha", diz, e mostra o livro, onde a coluna das baixas é a mais comprida.', fx: [{ xp: 20 }] },
          falha: { txt: 'O guarda responde que perguntar como se sai do gancho é coisa de quem está pensando em fugir, e pergunta o seu nome, e o nome do seu fiador.' } },
        { id: 'agua', t: 'Dar água a um pendurado', txt: 'Ele bebe de cabeça para baixo, devagar, e a água escorre pelo rosto até o cabelo. Depois agradece com uma educação de casa boa, e pergunta, com vergonha, se por acaso vocês não viram na estrada um rapaz alto, de cicatriz no queixo, que deve a ele vinte jura e a vida.' }
      ]
    },
    'lug:m2_fiadores/subsolo': {
      n: 'O Vão do Meio',
      chamada: 'Descer à margem, debaixo dos arcos',
      estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Por uma escada de pedra junto ao pilar do meio se desce até a margem, debaixo dos arcos, onde o rio ruivo bate nas pedras e deixa uma espuma cor de ferrugem. As pilastras têm argolas antigas, de antes dos ganchos, e entre elas o rio prende o que traz: galhos, trapos e, às vezes, um saco de couro costurado, que ninguém abre.',
        clima: ['Lá em cima, as placas batem no vento, e aqui embaixo o som chega como sino debaixo da água.', 'Uma moeda cai da ponte, rodopiando, e some na água vermelha.', 'A espuma ruiva junta numa poça e fica girando, sem sair do lugar.'],
        sentidos: { cheiro: 'lodo, ferro e pedra molhada', som: 'o rio nos pilares e as placas lá em cima', luz: 'penumbra vermelha, de debaixo da ponte' },
        gente: 'Ninguém, a não ser os ribeirinhos que descem de noite para jogar moedas, pedindo que os seus fiadores aguentem.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'saco', t: 'Examinar o saco de couro preso entre as pedras', txt: 'Couro velho, costurado com tendão. Os ribeirinhos chamam de saco do Ferrugem: quem mata pai ou mãe é costurado num desses e jogado no rio. Este está vazio, rasgado de dentro para fora, e ninguém na Ribeira quer saber quando.' },
        { id: 'moedas', t: 'Mergulhar atrás das moedas que os ribeirinhos jogam', teste: { per: 'atletismo', cd: 14 }, uma: 1,
          ok: { txt: 'A água ruiva não deixa ver nada, mas a mão acha o fundo, e o fundo é de moedas, gerações delas, cada uma um pedido de fiador. Você volta com um punhado e com a impressão de ter roubado uma reza.', fx: [{ ouro: 3 }] },
          falha: { txt: 'A correnteza puxa você contra o pilar. Você sai com a mão vazia e o ombro esfolado.', fx: [{ dano: '1d4', t: 'cont' }] } },
        { id: 'argolas', t: 'Olhar as argolas antigas dos pilares', txt: 'São de antes dos ganchos, do tempo da República, e não eram para gente: eram para amarrar barcos. Alguém gravou numa delas, com prego, a lei mais velha da Ribeira: "Quem fia responde." E, embaixo, em letra mais nova e mais funda: "Até quando?"' },
        { id: 'afogado', t: 'Enfrentar o que se solta da água junto aos pilares', luta: { inim: [['afogado', 2]] } }
      ],
      encontros: [{ p: 1, g: [['afogado', 2]] }],
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       FERRARIA DAS MARCAS
       ================================================================== */
    'lug:m2_ferraria': {
      txt: {
        desc: 'A Ferraria das Marcas é um pátio de forjas debaixo de um telhado de ferro, onde dezenas de aprendizes de olhos vendados batem peças de número sem ver o que batem, e o barulho, nos dias comuns, é de chuva grossa. Aqui se forja o ferro de marcar de cada cidadão do Império, com o número gravado ao contrário. Os ferreiros são os homens mais vigiados de Durnhal, porque um ferro falso vale mais que cem espadas.',
        clima: ['Um aprendiz vendado acerta a peça sem olhar, e a mestra bate de leve na nuca dele, que é elogio.', 'Um inspetor pesa a sucata do dia numa balança de latão.', 'Numa bigorna, a primeira peça do ano espera sem dono, e ninguém toca nela.'],
        sentidos: { cheiro: 'carvão, ferro quente e couro de avental', som: 'chuva de martelos debaixo de um telhado de ferro', luz: 'vermelha, de forja, e cinza, de fumaça' },
        gente: 'Mestres ferreiros, aprendizes vendados, inspetores de colete e pais que trazem um prego de casa.'
      },
      historia: {
        fundacao: 'Quando Aurelian desceu do Monte com a Lei nova, mandou fazer um ferro de marcar para cada cidadão, e os ferreiros de Caldor juntaram as forjas neste pátio para dar conta. A primeira peça de cada ano continua indo para a bigorna, sem dono, para o Ferreiro Coxo, que fez os homens de limalha e sopro.',
        ferida: 'Há uma geração apareceu um ferro falso tão bom que marcou um ladrão com o número de um juiz, e a Ferraria inteira foi interrogada por um inverno. Três mestres subiram à forca sem que se provasse nada. Desde então os aprendizes trabalham vendados nas peças de número, para que ninguém saiba que número bateu.',
        agora: 'Milhares de ferros esperam nas prateleiras o sétimo aniversário de alguém. Quando nasce uma filha ou um filho, o pai traz um prego da casa para ser fundido no ferro, porque dizem que ferro com prego de casa queima menos. Os inspetores pesam tudo, até a limalha.',
        segredo: 'Os aprendizes vendados aprendem a ler os números com a ponta dos dedos, ao contrário, e alguns sabem de cor o número de meia Ferrumgard. É o saber mais caro do Império, e mora na cabeça de rapazes de quinze anos que ninguém escuta.',
        quem: [
          { n: 'Mestra Hilde Martelo-Torto', papel: 'mestra das marcas', quer: 'que nenhum ferro saia errado da forja dela até ela largar o martelo', teme: 'o dia em que um ferro falso tiver o número da própria filha' },
          { n: 'Jost', papel: 'aprendiz vendado de quinze anos', quer: 'tirar a venda e ver o rosto de quem ele marcou', teme: 'que a venda nunca saia' },
          { n: 'Inspetor Grimbald Lacre', papel: 'inspetor do Escrivão-Mor', quer: 'achar quem rouba ferros de marcar das prateleiras', teme: 'que o descuidado seja ele mesmo' }
        ]
      },
      pontos: [
        { id: 'caldor', t: 'Perguntar pela peça sem dono na bigorna', txt: 'É a primeira ferradura do ano, batida no Dia de Umbral, e é de Caldor, o Ferreiro Coxo, que caiu do céu empurrado pelo irmão e passou o tombo inteiro forjando a perna que o aparou. Ninguém toca nela até o ano seguinte. No fim do ano, ela some, e todo mundo jura que não foi ninguém, e é verdade.' },
        { id: 'venda', t: 'Bater uma peça de olhos vendados, como os aprendizes', teste: { atr: 'des', cd: 15 }, uma: 1,
          ok: { txt: 'O martelo acha a peça na terceira batida, pelo som. Os aprendizes em volta, que não veem nada, batem duas vezes nas bigornas, que entre eles quer dizer bem-feito.', fx: [{ xp: 30 }] },
          falha: { txt: 'O martelo acha o seu dedo na primeira batida. Os aprendizes, que não veem nada, sabem exatamente o que aconteceu pelo palavrão.', fx: [{ dano: '1d4', t: 'cont' }] } },
        { id: 'prego', t: 'Acompanhar um pai que traz o prego de casa', txt: 'Ele entrega o prego embrulhado num lenço, e a mestra o derrete na frente dele, num cadinho pequeno, e mistura ao ferro do número da filha. O pai assiste de chapéu na mão. "Para queimar menos", diz, e a mestra não diz que isso não é verdade, porque ela também trouxe um, para a filha dela, há doze anos.' },
        { id: 'armazem', t: 'Comprar ferragens no armazém da Ferraria', loja: 'vila', desc: 'Armazém' }
      ]
    },
    'lug:m2_ferraria/interior': {
      n: 'A Sala dos Ferros Numerados',
      chamada: 'Entrar na sala dos ferros numerados',
      estrato: 'interior', variante: 'oficina',
      txt: {
        desc: 'Atrás do pátio, numa sala comprida de prateleiras até o teto, milhares de ferros de marcar esperam, cada um no seu gancho numerado, o sétimo aniversário de alguém. São todos iguais, a não ser pelo número, gravado ao contrário, e pelo brilho do prego de casa fundido em alguns. Um inspetor conta os ganchos todo dia, e a conta tem de fechar.',
        clima: ['O inspetor passa contando em voz baixa, e para, e recomeça a fileira.', 'Um ferro balança no gancho quando a porta abre, e bate no vizinho com um tinido.', 'A luz da janela alta corre pelos ferros como um dedo lendo.'],
        sentidos: { cheiro: 'ferro frio e óleo de guardar', som: 'tinidos de ferro e a contagem do inspetor', luz: 'uma janela alta, só' },
        gente: 'O Inspetor Grimbald Lacre, sempre, e às vezes a mestra, que vem conferir o número de alguém.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'ler', t: 'Ler os números ao contrário', teste: { per: 'investigacao', cd: 13 }, uma: 1,
          ok: { txt: 'Lido ao contrário, cada número é um nome: o rol de Matrena em ferro. Você acha uma fileira inteira de números da mesma rua, da mesma semana de nascimento, como uma ninhada, esperando juntos o mesmo aniversário.', fx: [{ xp: 20 }] },
          falha: { txt: 'Os números ao contrário embaralham a vista, e você só lê uma coisa com certeza: que são muitos.' } },
        { id: 'gancho', t: 'Procurar o que não fecha na conta do inspetor', teste: { per: 'percepcao', cd: 15 }, uma: 1,
          ok: { txt: 'Na prateleira de cima, um gancho vazio entre dois cheios. No livro do inspetor, o gancho vazio está anotado como "entregue". Mas o número de ao lado é de uma semana depois, e ninguém entrega ferro antes do aniversário. Alguém tirou aquele ferro daqui, e a conta fechou mesmo assim.', fx: [{ xp: 40 }, { flag: 'amb_ferraria_gancho' }] },
          falha: { txt: 'Tudo fecha. O inspetor conta, a conta fecha, e ele sorri para você como quem sorri para um desconfiado vencido.' } },
        { id: 'tocar', t: 'Tocar num dos ferros', txt: 'Antes que os seus dedos cheguem, a mão do inspetor bate na sua, seca, como bate a régua do mestre na Escola de Brasa. "Aqui só a mão do dono e a da mestra", diz. "E o dono ainda nem sabe ler."' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },
    'lug:m2_ferraria/alto': {
      n: 'O Telhado de Ferro',
      chamada: 'Subir ao telhado da Ferraria',
      estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'O telhado da Ferraria é uma chapa só de ferro rebitado, quente como frigideira ao meio-dia, por onde as chaminés saem em fileira. Daqui de cima o barulho dos martelos vira um trovão contínuo debaixo dos pés, e se vê o Termo das Forjas inteiro, fumegando em todas as encostas. Os telhadores andam descalços, com os pés grossos como couro.',
        clima: ['Uma chaminé cospe fagulhas, e um telhador pisa nelas sem olhar.', 'O telhado estala ao esquentar, como se fosse rachar.', 'Lá longe, na encosta do Monte, uma forja maior que todas responde ao trovão da Ferraria.'],
        sentidos: { cheiro: 'ferro quente e fumaça', som: 'um trovão de martelos debaixo dos pés', luz: 'cinza de fumaça e o vermelho das bocas das chaminés' },
        gente: 'Telhadores descalços, que trocam rebites soltos com a ferraria trabalhando embaixo.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'calor', t: 'Atravessar o telhado quente até a chaminé do meio', teste: { sv: 'con', cd: 13 }, uma: 1,
          ok: { txt: 'Vocês atravessam pulando de rebite em rebite, como os telhadores, e chegam à chaminé do meio com as solas fumegando e a dignidade inteira. Um telhador aplaude com as mãos pretas.', fx: [{ xp: 20 }] },
          falha: { txt: 'O ferro morde as solas das botas, e alguém do grupo atravessa a metade final dançando e xingando.', fx: [{ dano: '1d4', t: 'fogo' }] } },
        { id: 'chamine', t: 'Olhar para dentro do pátio pela boca de uma chaminé', teste: { per: 'percepcao', cd: 14 }, uma: 1,
          ok: { txt: 'Lá embaixo, entre as fagulhas, o pátio inteiro: aprendizes vendados, a mestra andando entre eles, o inspetor pesando sucata. Um aprendiz, ao terminar uma peça, passa o polegar no número ao contrário, devagar, lendo, e sorri sozinho. Ele sabe o número que bateu. Todos eles sabem.', fx: [{ xp: 30 }] },
          falha: { txt: 'A fumaça sobe na sua cara, e você passa um tempo tossindo preto, sem ver nada lá embaixo além de vermelho.' } },
        { id: 'trovao', t: 'Deitar no telhado e sentir o trovão', txt: 'O ferro vibra debaixo das costas com cada martelada, e depois de um tempo você não sabe mais onde termina o seu coração e começa a Ferraria. Os telhadores dizem que todo forjano nasce assim, com o compasso das forjas no peito, e que é por isso que eles não conseguem dormir em lugar quieto.' }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       CAMPO DAS PLACAS (as covas e o Antro estão em amb_ferro_4.js)
       ================================================================== */
    'lug:m2_placas': {
      txt: {
        desc: 'O Campo das Placas é um morro baixo do lado de fora de Ferrumgard, sem pedra, sem flor e sem nome: só placas de ferro fincadas na terra em fileiras retas como uma tropa, cada uma com o crime de quem está embaixo. MENTIU AO JUIZ. PÃO SEM SELO. DEVEDOR. RECUSOU JURAR. Os pedreiros do Império vêm toda semana repor as placas que os parentes arrancam à noite.',
        clima: ['O vento faz as placas vibrarem todas juntas, num zumbido de ferro.', 'Uma velha de xale preto risca alguma coisa no verso de uma placa com um prego, e esconde o prego quando vocês chegam.', 'Um corvo pousa numa placa de DEVEDOR e fica ali, como quem cobra.'],
        sentidos: { cheiro: 'terra revolvida e ferro molhado', som: 'o zumbido das placas e um prego riscando ferro', luz: 'cinza, de céu baixo' },
        gente: 'Parentes de enforcados, que vêm à noite, e pedreiros do Império, que vêm de dia.'
      },
      pontos: [
        { id: 'velha', t: 'Perguntar à velha o que ela está riscando', txt: 'O nome do filho, no verso da placa, onde o pedreiro não olha. "PÃO SEM SELO", diz a frente. "Benno", diz o verso, em letra torta, funda, refeita muitas vezes. "Eles trocam a placa, e eu risco de novo", ela explica. "Já risquei onze. Eles vão cansar antes de mim."' },
        { id: 'nome', t: 'Riscar um nome verdadeiro no verso de uma placa', teste: { per: 'furtividade', cd: 13 }, uma: 1,
          ok: { txt: 'Você risca um nome que a velha dita, de outro morto, de outra mãe que já não pode vir. O ferro guarda o risco. A velha aperta a sua mão com a mão fria e não diz obrigado: diz o nome de novo, para você lembrar.', fx: [{ xp: 30 }, { flag: 'amb_placas_nome' }] },
          falha: { txt: 'Um pedreiro do Império vê você riscar. Não grita: anota. Na semana seguinte, aquela placa é a primeira a ser trocada.', fx: [{ rep: 'ferro', v: -1 }] } },
        /* o carpinteiro é Anselmo Tenaz (js/martires_2.js): só mede as covas enquanto vive solto */
        { id: 'carpinteiro', t: 'Perguntar pelo carpinteiro da vara de medir', se: [{ semFlag: 'mr_anselmo_morto' }, { semFlag: 'mr_anselmo_preso' }, { semFlag: 'mr_anselmo_salvo' }], txt: 'Os parentes dizem que é um homem enorme, lento, de voz baixa, que veio da Vila Carrasca e que conta tudo em artigos do Código. Vem de noite e mede as covas com uma vara, uma por uma, e anota. "Diz que vai enterrar cada um com o nome verdadeiro", conta a velha. "Diz isso como quem diz que vai chover. Ele nunca mente, aquele. Dá até medo."' },
        { id: 'carpinteiro_longe', t: 'Perguntar pelo carpinteiro da vara de medir', se: [{ semFlag: 'mr_anselmo_morto' }, { ou: [{ flag: 'mr_anselmo_preso' }, { flag: 'mr_anselmo_salvo' }] }], txt: 'A velha do xale diz que ele não vem mais. "A Lei levou", diz, e não explica qual parte da Lei. Ele deixou com ela a lista das covas que já tinha medido, escrita em artigos, numerada, sem um erro. Agora é ela quem mede as novas, com um barbante, do jeito que ele ensinou.' },
        { id: 'carpinteiro_vara', t: 'Ver onde ficou a vara de medir do carpinteiro', se: { flag: 'mr_anselmo_morto' }, txt: 'A vara de medir ficou fincada no fim da última fileira, onde ele parou, e ninguém tira. Os parentes passam a mão nela quando chegam, como quem cumprimenta. A velha do xale anota agora as covas novas, com a letra torta dela, do jeito que ele ensinou.' },
        { id: 'pedreiros', t: 'Ajudar os pedreiros do Império a repor as placas arrancadas', fx: [{ ouro: 0.5 }, { rep: 'povo', v: -1 }], txt: 'Os pedreiros aceitam a ajuda e pagam um cobre por placa. No fim da tarde, a velha do xale passa por vocês e não olha, e é como se tivesse olhado.' }
      ]
    },

    /* ==================================================================
       FORTE DAS CORRENTES
       ================================================================== */
    'lug:m2_correntes': {
      txt: {
        desc: 'O Forte das Correntes fecha o passo entre as montanhas de Durnhal e a Planície Rubra como um punho fechado. Uma corrente grossa como um braço atravessa a estrada de muralha a muralha, a um palmo do chão, e só baixa com ordem escrita. Nas muralhas, presos em argolas, estão os prisioneiros da Seiva, e os elfos, que não envelhecem, ficam muito tempo.',
        clima: ['A corrente baixa para uma carroça de papel em dia, e a fila inteira estica o pescoço.', 'Um elfo pendurado na muralha canta uma canção que ninguém do forte entende.', 'Do leste, da Planície, vem cheiro de fumaça e o som distante de cornetas.'],
        sentidos: { cheiro: 'cavalo, pólvora velha e seiva queimada', som: 'a corrente rangendo nos rolos e uma canção élfica de muralha', luz: 'clara, de passo de montanha, com a sombra das muralhas cortando a estrada' },
        gente: 'Legionários, um sargento de bigode aparado a régua, refugiados da Planície, desertores e mascates esperando papel.'
      },
      pontos: [
        { id: 'papel', t: 'Convencer o sargento a baixar a corrente sem papel', teste: { per: 'persuasao', cd: 16 }, uma: 1,
          ok: { txt: 'O sargento escuta, alisa o bigode com dois dedos e baixa a corrente, e anota no livro: "passagem por convencimento". É a primeira vez que essa linha é escrita no livro do forte, e ele parece orgulhoso de ter tido a ideia.', fx: [{ xp: 40 }, { flag: 'amb_correntes_passe' }] },
          falha: { txt: 'O sargento escuta tudo com atenção, assente com a cabeça e responde: "Sem papel." Depois aponta o fim da fila.' } },
        { id: 'hastor', t: 'Dar uma gota de sangue ao Hastor de bronze, como os recrutas', fx: [{ dano: '1d2', t: 'perf' }, { flag: 'amb_correntes_hastor' }], txt: 'O Hastor de bronze do pátio é um soldado sem rosto debaixo da viseira, com a lança fincada. Cada recruta dá a primeira gota de sangue na ponta da lança, que está escura de séculos. Você dá a sua. Um legionário velho faz o punho sobre a marca na sua direção, e é a única vez, no forte, que alguém sorri para vocês.' },
        { id: 'fila', t: 'Conversar com os refugiados da Planície', txt: 'Uma família de humanos da fronteira da Vida conta que fugiu da guerra para pedir abrigo em Ferro: na fronteira de lá cobram anos de vida, e na de cá cobram papel. "Papel é melhor", diz a avó, sentada numa trouxa. "Papel a gente pode esperar."' }
      ]
    },
    'lug:m2_correntes/alto': {
      n: 'A Muralha dos Pendurados',
      chamada: 'Subir ao adarve do Forte das Correntes',
      estrato: 'alto', variante: 'muralha',
      txt: {
        desc: 'O adarve do forte é largo o bastante para dois legionários lado a lado, e na face de fora da muralha, presos em argolas com os pés no ar, ficam os prisioneiros da Seiva. Os humanos que estavam ali morreram há muito tempo e foram tirados; os elfos continuam, de pele de casca e olhos abertos, alguns desde antes de os legionários de agora nascerem. Um deles canta todo fim de tarde.',
        clima: ['O canto do elfo sobe no vento, e um legionário jovem para de andar para ouvir.', 'Uma argola range quando um prisioneiro muda o peso de um ombro para o outro, devagar.', 'Lá embaixo, na Planície, uma fumaça de aldeia sobe e não para de subir.'],
        sentidos: { cheiro: 'pedra, vento de montanha e seiva', som: 'o canto élfico e as argolas', luz: 'a do passo, dura, de céu aberto' },
        gente: 'Legionários de ronda e os pendurados da Seiva.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'elfo', t: 'Falar com o elfo que canta', teste: { per: 'persuasao', cd: 13 }, uma: 1,
          ok: { txt: 'Ele se chama Faelir e está na argola há trinta e um verões. Conta os anos pelos sargentos: "Este é o quarto." Não pede para sair. Pede uma coisa só: que alguém, algum dia, diga à clareira de onde ele veio que ele ainda canta. Vocês prometem, ele percebe que vocês juraram, e se cala, comovido, como quem recebe um presente caro.', fx: [{ xp: 30 }, { flag: 'amb_correntes_faelir' }] },
          falha: { txt: 'O elfo olha vocês com olhos de quem já viu muitos estrangeiros prometerem coisas, e volta a cantar, mais alto, por cima da sua voz.' } },
        { id: 'agua', t: 'Dar água aos pendurados', uma: 1, fx: [{ rep: 'vida', v: 1 }, { rep: 'ferro', v: -1 }], txt: 'Os legionários deixam, por preguiça, e depois anotam, por obrigação. Os elfos bebem devagar, de olhos fechados, e o último agradece numa língua tão velha que até os outros elfos se viram para olhar.' },
        { id: 'soltar', t: 'Tentar abrir a argola de um prisioneiro', teste: { per: 'prestidigitacao', cd: 18 }, uma: 1,
          ok: { txt: 'A argola de um elfo cede. Ele segura a sua mão para não cair, olha o vazio embaixo e balança a cabeça. "Se eu cair daqui, eles penduram dois no meu lugar", diz. "Fecha." Você fecha.', fx: [{ xp: 40 }] },
          falha: { txt: 'A argola não cede, mas o barulho chama um legionário, que não diz nada: só fica de pé ao seu lado até você ir embora do adarve.', fx: [{ rep: 'ferro', v: -1 }] } }
      ],
      encontros: [{ p: 1, g: [['juramentado', 2]], se: { semFlag: 'imp_ferro_morto' } }],
      musica: 'alto', luz: 'dia', perigo: 1
    },
    'lug:m2_correntes/interior': {
      n: 'A Sala da Ordem Escrita',
      chamada: 'Entrar na Sala da Ordem Escrita',
      estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'No coração do forte, uma sala de pé-direito alto, cheia de escrivaninhas e de escreventes, é onde nasce o papel que baixa a corrente. Cada ordem é copiada três vezes, carimbada duas e assinada uma, e o livro do forte registra quem passou, quando e por quê. Numa parede, um mapa da Planície Rubra coberto de alfinetes de cabeça vermelha e verde.',
        clima: ['Um escrevente sopra a tinta de uma ordem para secar, e ela voa da mesa.', 'Alguém troca dois alfinetes de lugar no mapa, e a sala inteira para para ver.', 'O carimbo bate, bate, bate, como um coração de madeira.'],
        sentidos: { cheiro: 'tinta, cera de selo e papel', som: 'penas, carimbos e a corrente lá fora', luz: 'janelas altas, estreitas' },
        gente: 'Escreventes de manga puída, um oficial de mapas e quem tiver dinheiro e pressa.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'carimbo', t: 'Comprar uma ordem de passagem por baixo da mesa', se: { ouro: 5 }, mostrar: 'Um carimbo custa 5 po', uma: 1, fx: [{ ouro: -5 }, { flag: 'amb_correntes_passe' }], txt: 'Um escrevente de manga puída aceita a moeda sem levantar os olhos, e a ordem sai em três cópias, duas carimbadas e uma assinada, com o seu nome escrito errado. "O nome errado é de graça", diz.' },
        { id: 'mapa', t: 'Estudar o mapa da Planície Rubra', teste: { per: 'historia', cd: 13 }, uma: 1,
          ok: { txt: 'Os alfinetes vermelhos de Ferro e os verdes da Vida avançam e recuam há quatro gerações sobre as mesmas três aldeias. Num canto do mapa, a lápis, alguém fez a conta do Tratado dos Dentes: uma prata por dente de inimigo, paga na mesma mesa pelos dois lados. O total é um número que não cabe na margem.', fx: [{ xp: 25 }] },
          falha: { txt: 'Os alfinetes são tantos que o mapa parece um ouriço. O oficial de mapas pede que você não respire perto dele.' } },
        { id: 'escrevente', t: 'Perguntar a um escrevente quanto tempo dura a fila', txt: '"Depende do que o papel diz", ele responde. "Se diz comércio, uma semana. Se diz família, um mês. Se diz refúgio, não diz nada, porque refúgio não tem carimbo." Ele mostra uma pilha de pedidos amarrada com barbante, no chão, embaixo da mesa. "Estes são os de refúgio. A gente guarda. É o que dá para fazer."' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },
    'lug:m2_correntes/subsolo': {
      n: 'As Celas do Passo',
      chamada: 'Descer às celas do forte',
      estrato: 'subsolo', variante: 'masmorra',
      txt: {
        desc: 'Debaixo do forte, celas cavadas na rocha guardam desertores, contrabandistas e prisioneiros de guerra à espera de troca. A umidade escorre pelas paredes, e a única luz vem de uma grade no teto, por onde se ouve a corrente da estrada rangendo nos rolos. Os carcereiros passam a comida numa pá.',
        clima: ['A corrente lá em cima baixa, e o teto inteiro treme.', 'Um preso risca na parede o desenho de uma casa, de novo, por cima do desenho antigo.', 'Uma voz élfica, de uma cela do fundo, conta até mil e recomeça.'],
        sentidos: { cheiro: 'pedra molhada, palha e gente', som: 'goteiras, correntes e uma contagem lenta', luz: 'um quadrado de grade no teto' },
        gente: 'Presos de todas as bandeiras e dois carcereiros de pá.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'desertor', t: 'Ouvir o desertor da cela da frente', txt: 'Ele tem dezoito anos e a marca ainda rosada. Fugiu da linha na Planície na noite em que mandaram queimar uma aldeia com gente dentro. "Jurei servir à Lei", diz. "Ninguém me disse que a Lei ia pedir isso." Ele espera a forca sem pressa, e pergunta se lá fora ainda é verão.' },
        { id: 'troca', t: 'Perguntar aos carcereiros como se trocam os prisioneiros', teste: { per: 'intuicao', cd: 13 }, uma: 1,
          ok: { txt: 'Uma vez por ano, na Trégua do Mosteiro, Ferro e Vida trocam presos, um por um, contados na mesma mesa. Os elfos valem três humanos cada, porque duram mais. O carcereiro diz isso sem maldade: é a tabela. Ele mostra a tabela, pregada na parede, e o desertor da cela da frente não está nela.', fx: [{ xp: 25 }] },
          falha: { txt: 'O carcereiro responde que isso é assunto da Sala da Ordem Escrita, lá em cima, e passa a pá de comida por baixo da porta mais perto de você.' } },
        { id: 'masmorra', t: 'Explorar as celas mais fundas, que ninguém visita', acao: 'masmorra', desc: 'Descer às profundezas do forte' }
      ],
      encontros: [{ p: 1, g: [['juramentado', 1], ['srd_guarda', 2]], se: { semFlag: 'imp_ferro_morto' } }, { p: 1, g: [['inquieto', 3]] }],
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       ESCOLA DE BRASA
       ================================================================== */
    'lug:m2_escola_brasa': {
      txt: {
        desc: 'A Escola de Brasa é um pátio de pedra cercado de bancos, com uma forja pequena e apagada num canto e uma lousa onde se lê, em letras do tamanho de uma mão: SERVIR À LEI. DELATAR QUEM A QUEBRA. PAGAR O QUE SE DEVE. Aqui os filhos de Durnhal aprendem o Código antes das letras e a delação antes do Código. Aos sete anos, no pátio, recebem a marca, e os pais assistem de pé.',
        clima: ['Um coro de vozes finas repete as três frases, e um pombo foge do telhado.', 'O mestre bate a régua na lousa, uma vez por frase.', 'Uma aluna de marca ainda rosada ensina a outra, menor, a fazer o punho sobre o peito.'],
        sentidos: { cheiro: 'giz, carvão frio e pão de ração', som: 'recitação em coro e a régua na lousa', luz: 'clara de pátio, sem uma sombra fora do lugar' },
        gente: 'Alunos de camisa aberta, o Mestre Ivo Régua e pais que esperam no portão.'
      },
      pontos: [
        { id: 'concurso', t: 'Assistir ao concurso de recitação', txt: 'No caixote do meio, um aluno recita o Código de cor, artigo por artigo, quase sem respirar. O prêmio é uma ração dobrada para a família inteira, e a mãe dele, no portão, reza sem mexer a boca. Quando ele erra um número, a escola inteira prende o ar, e ele recomeça do artigo anterior, firme, e acerta.' },
        { id: 'pergunta', t: 'Perguntar a uma aluna o que quer dizer delatar', txt: '"É contar a verdade para a Lei", ela responde, séria, e depois pensa um pouco. "Mesmo quando a verdade é da mãe da gente." Pensa mais. "Principalmente." E volta para a fila, satisfeita com a resposta, e você fica no pátio sem saber o que fazer com as mãos.' },
        { id: 'lousa', t: 'Escrever uma quarta frase na lousa', teste: { per: 'furtividade', cd: 14 }, uma: 1,
          ok: { txt: 'Enquanto o mestre se vira, você escreve embaixo das três frases, em letra pequena: PERDOAR QUEM DEVE. Ninguém lê em voz alta. Mas no dia seguinte, dizem, metade da escola sabia a frase de cor, e o mestre apagou três vezes.', fx: [{ xp: 30 }, { flag: 'amb_escola_lousa' }] },
          falha: { txt: 'O mestre se vira antes de você terminar a primeira palavra. Não grita. Pega o giz da sua mão, devagar, e manda os alunos olharem bem para você, "para saberem como é".', fx: [{ rep: 'ferro', v: -1 }] } }
      ]
    },
    'lug:m2_escola_brasa/interior': {
      n: 'A Sala do Código',
      chamada: 'Entrar na Sala do Código',
      estrato: 'interior', variante: 'biblioteca',
      txt: {
        desc: 'Dentro da escola, numa sala comprida de bancos e púlpito, fica o Código de Brasa inteiro, em volumes de capa de ferro presos à parede por correntes. Os alunos mais velhos copiam artigos em lousas pequenas, e o Mestre Ivo Régua anda entre eles corrigindo a letra e a moral. Na parede do fundo, emoldurado, o artigo 4.117.',
        clima: ['Vinte giz rangem ao mesmo tempo, e um para.', 'O mestre lê um artigo em voz alta, e os alunos repetem o número antes do texto.', 'A corrente de um volume tilinta quando alguém o abre.'],
        sentidos: { cheiro: 'giz, couro e ferro', som: 'giz, correntes e uma voz que corrige', luz: 'janelas altas e iguais' },
        gente: 'Alunos mais velhos e o Mestre Ivo Régua, de régua na mão e marca antiga no peito.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'artigo', t: 'Ler o artigo emoldurado na parede do fundo', txt: 'O artigo 4.117 garante que os menores de doze verões não subam à forca sem sentença lida. O mestre diz isso com orgulho: "Até o menor tem direito de ouvir a própria sentença." Os alunos copiam o artigo todo ano, no primeiro dia de aula, para aprender que a Lei também é gentil.' },
        { id: 'mestre', t: 'Conversar com o Mestre Ivo Régua', teste: { per: 'persuasao', cd: 14 }, uma: 1,
          ok: { txt: 'Ele foi aluno da escola, e o melhor recitador do ano dele. Delatou o pai aos nove anos, por pão sem selo, e ganhou a ração dobrada. "Foi a melhor coisa que eu fiz", diz, olhando a régua. "Tenho certeza." Repete "tenho certeza" mais duas vezes antes de a conversa acabar.', fx: [{ xp: 30 }] },
          falha: { txt: 'O mestre responde a cada pergunta com um número de artigo, e você sai da sala sabendo muito sobre o Código e nada sobre ele.' } },
        { id: 'copiar', t: 'Copiar um artigo do Código numa lousa', teste: { per: 'historia', cd: 12 }, uma: 1,
          ok: { txt: 'Você copia o artigo 112, sobre fiança, e entende pela primeira vez que todo contrato de Durnhal tem fiador, e que o fiador do Império, no Código, é o próprio Imperador. E ninguém é fiador dele.', fx: [{ xp: 25 }] },
          falha: { txt: 'Você erra uma vírgula, e o mestre corrige com a régua na lousa, na frente de todos, explicando que uma vírgula errada já enforcou gente.' } }
      ],
      musica: 'conversa', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       BOLSA DAS DELAÇÕES
       ================================================================== */
    'lug:m2_bolsa_delacoes': {
      txt: {
        desc: 'A Bolsa das Delações é um galpão comprido de pedra com mesas numeradas e lousas penduradas nas vigas, onde homens e mulheres de marca à vista falam baixo e anotam tudo. Compram-se e vendem-se delações como se vende trigo, com lance mínimo, testemunha e dízimo de dez por cento para o corretor. O Império chama isso de ordem; os corretores chamam de comércio.',
        clima: ['Um pregoeiro bate numa bigorna de mão e anuncia um lote novo.', 'Na lousa, a giz: PADEIRA, RUA DO SELO, PÃO SEM SELO, DUAS TESTEMUNHAS.', 'Uma mulher compra um lote, lê o nome, empalidece e queima o papel na lamparina.'],
        sentidos: { cheiro: 'giz, cera de selo e suor nervoso', som: 'pregão baixo, bigorna de mão e penas riscando', luz: 'lamparinas penduradas nas vigas' },
        gente: 'Corretores de livro com selo, pregoeiros, compradores discretos e, num canto, um velho que compra delações velhas.'
      },
      historia: {
        fundacao: 'Começou como um mercado de rua, num celeiro velho, onde quem sabia de alguma coisa vendia a quem precisava saber. O Escrivão-Mor viu que as delações vendidas chegavam mais depressa e mais limpas do que as de graça, e deu à Bolsa selo e dízimo.',
        ferida: 'Um corretor famoso, Edmundo Pena-Fina, foi vendido pelo próprio sócio num lote de manhã, por um porco e meio, e subiu à forca à tarde. A Bolsa fechou um dia inteiro de luto, e na manhã seguinte o sócio abriu a mesa dele com lucro.',
        agora: 'Mesas numeradas, lances discretos, testemunhas de aluguel e livros com selo. Uma delação boa, com testemunha, vale o preço de um porco. Os corretores cobram dez por cento e não perguntam se é verdade: a verdade é com o juiz.',
        segredo: 'Depois que as lousas se apagam, numa mesa sem número nos fundos, os corretores vendem delações uns dos outros, entre si. Todo corretor da Bolsa já comprou a própria delação pelo menos uma vez, para que ninguém mais comprasse.',
        quem: [
          { n: 'Lothar Bigorninha', papel: 'pregoeiro da Bolsa', quer: 'um pregão inteiro sem que ninguém da família dele apareça na lousa', teme: 'a própria voz anunciando o próprio nome' },
          { n: 'Imma Selo', papel: 'corretora da mesa sete', quer: 'juntar o bastante para comprar a placa de uma família arruinada', teme: 'que a delação mais cara que ela já vendeu volte para ser vendida de novo' },
          { n: 'Bento Ouvido', papel: 'velho que compra delações velhas para queimar', quer: 'queimar todas as que falam da rua onde ele nasceu', teme: 'morrer antes de terminar' }
        ]
      },
      pontos: [
        { id: 'lote', t: 'Ouvir um lote ser apregoado', txt: '"Lote cinquenta e um! Viúva, Quinta do Meio, chorou na praça no dia da forca. Uma testemunha. Lance mínimo, três pregos." Ninguém ri. Uma mulher de avental dá o lance, um homem de capa cobre, e a viúva da Quinta do Meio vale, no fim, um porco pequeno.' },
        { id: 'lance', t: 'Dar um lance no lote sobre estrangeiros vistos na estrada', se: { ouro: 3 }, mostrar: 'O lance mínimo é 3 po', uma: 1, fx: [{ ouro: -3 }, { flag: 'amb_bolsa_lote' }], txt: 'Você ganha o lote. O corretor entrega um papel lacrado, que você abre ali mesmo: é a descrição de vocês, bem feita, com a hora em que passaram por uma estrada e a cor da capa de um de vocês. Vocês compraram a própria delação. O corretor cobra o dízimo, educado, e anota a venda.' },
        { id: 'bento', t: 'Procurar o velho que compra delações velhas', teste: { per: 'intuicao', cd: 13 }, uma: 1,
          ok: { txt: 'O velho Bento compra delações vencidas, de gente que já subiu à forca ou já morreu de velho, por um cobre cada, e queima no fogão de casa. "Para a rua esquecer", diz. "Papel guardado vira papel lido." Ele aceita a sua ajuda para carregar o saco, e no caminho lê os nomes em voz alta, um por um, para alguém ouvir antes do fogo.', fx: [{ xp: 30 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'O velho vê você chegar perto e esconde o saco. Na Bolsa, quem se aproxima de mansinho é comprador, e ele não vende.' } }
      ]
    },
    'lug:m2_bolsa_delacoes/interior': {
      n: 'O Pregão',
      chamada: 'Entrar no pregão',
      estrato: 'interior', variante: 'mercado',
      txt: {
        desc: 'No meio do galpão, um estrado baixo com a bigorna de mão do pregoeiro e, em volta, de pé, os compradores com as mãos nos bolsos. Os lotes são lidos sem nome, só com o crime, a rua e o número de testemunhas; o nome só sai do envelope lacrado depois do lance. Um escrivão do Império anota cada venda num livro grosso, para o Escrivão-Mor.',
        clima: ['A bigorna de mão soa, seca, e um lote muda de dono.', 'Um comprador levanta um dedo só, e o pregoeiro entende o preço.', 'O escrivão do Império molha a pena e não levanta os olhos nunca.'],
        sentidos: { cheiro: 'cera, giz e lamparina', som: 'a bigorna, lances ditos baixo e a pena do escrivão', luz: 'lamparinas no estrado e escuro em volta' },
        gente: 'Compradores, corretores, o pregoeiro Lothar e o escrivão do Império.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'pregao', t: 'Assistir a um pregão inteiro', txt: 'Onze lotes em uma hora: três padeiros, um ferreiro, uma viúva, dois soldados, um coletor, dois irmãos e um "sem crime, só suspeita". O último sai mais caro que todos. O pregoeiro explica, depois, que suspeita é o lote que mais rende, "porque o juiz é que decide do quê".' },
        { id: 'inflar', t: 'Dar lances em tudo para fazer os preços subirem', teste: { per: 'enganacao', cd: 15 }, uma: 1,
          ok: { txt: 'Por uma hora você faz os lances subirem sem comprar nada, e os corretores suam. No fim, um deles vem, discreto, e oferece uma moeda para você ir embora.', fx: [{ ouro: 2 }] },
          falha: { txt: 'O pregoeiro bate a bigorna no seu lance e grita "vendido". Agora você deve um porco e meio por uma delação de padeira, e o escrivão do Império já escreveu.', fx: [{ ouro: -4 }] } },
        { id: 'livro', t: 'Ler o livro do escrivão por cima do ombro dele', teste: { per: 'furtividade', cd: 15 }, uma: 1,
          ok: { txt: 'O livro registra tudo: lote, preço, dízimo, comprador. Na coluna dos compradores, um nome aparece mais que todos, com a letra de quem paga sempre em dia: "Confraria". Só isso, sem mais nada.', fx: [{ xp: 40 }, { flag: 'amb_bolsa_confraria' }] },
          falha: { txt: 'O escrivão fecha o livro sem se virar, como quem fecha uma janela por causa do vento, e continua escrevendo em outro.' } }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },
    'lug:m2_bolsa_delacoes/subsolo': {
      n: 'O Arquivo dos Lances',
      chamada: 'Descer ao arquivo da Bolsa',
      estrato: 'subsolo', variante: 'camara',
      txt: {
        desc: 'Debaixo do galpão, num porão de abóbada baixa, estão os livros de todas as vendas desde que a Bolsa ganhou selo: centenas de volumes de capa de couro, empilhados até o teto, com cheiro de papel úmido e rato. Um arquivista meio surdo cuida deles e não deixa ninguém tirar nada. Os ratos não pedem licença.',
        clima: ['Um rato do tamanho de um gato atravessa uma prateleira, e uma pilha de livros estremece.', 'O arquivista lê em voz alta, para ninguém, o índice de um ano inteiro.', 'Uma goteira cai exatamente sobre o mesmo livro, há anos.'],
        sentidos: { cheiro: 'papel úmido, couro e rato', som: 'goteira, patinhas e um velho lendo', luz: 'uma lamparina só, na mesa do arquivista' },
        gente: 'O arquivista e os ratos.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'procurar', t: 'Procurar nos livros a venda mais cara de todas', teste: { per: 'investigacao', cd: 14 }, uma: 1,
          ok: { txt: 'Num volume de dez anos atrás, uma venda sem crime escrito, só com a palavra "fiança", comprada pela Confraria por um preço que comprava uma aldeia. O nome do delatado foi raspado do papel com uma lâmina. Alguém pagou caro para ele não constar mais.', fx: [{ xp: 40 }] },
          falha: { txt: 'Os livros são tantos e tão iguais que, depois de uma hora, você tem só poeira nos olhos e a impressão de que todo mundo em Durnhal já foi vendido uma vez.' } },
        { id: 'queimar', t: 'Pôr fogo num livro de vendas', uma: 1, fx: [{ rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { dano: '1d6', t: 'fogo' }], txt: 'O couro demora a pegar, e o papel úmido fuma mais do que queima. Mas pega. O arquivista surdo chega pelo cheiro, para na escada e olha o fogo por muito tempo; depois sobe sem dizer nada e fecha a porta por fora, devagar, deixando vocês lá embaixo com o fogo, a fumaça e a grade dos fundos.' },
        { id: 'ratos', t: 'Espantar os ratos da prateleira de cima', luta: { inim: [['srd_rato_gigante', 4]] } }
      ],
      encontros: [{ p: 2, g: [['srd_rato_gigante', 3]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       VILA CARRASCA
       ================================================================== */
    'lug:m2_vila_carrasca': {
      txt: {
        desc: 'A estrada para a Vila Carrasca é a única de Durnhal sem gaiolas nos postes. As casas são limpas, as hortas bem cuidadas, e todos os moradores, do velho ao menino, têm o mesmo queixo quadrado e as mesmas mãos grandes. Ninguém de fora come com eles, casa com eles ou toca no pão que eles tocam; por isso, na entrada, uma mulher de avental estende a cada visitante um pão redondo num pano branco, e espera.',
        clima: ['Um homem de mãos enormes poda uma roseira com cuidado de cirurgião.', 'Duas meninas de queixo quadrado brincam de dar nó numa corda de pular.', 'Um capuz preto seca no varal, entre lençóis brancos.'],
        sentidos: { cheiro: 'pão assado, roseira e cânhamo', som: 'tesouras de poda, um martelo de carpinteiro e ninguém mentindo', luz: 'clara, de encosta, entre Ferrumgard e o Monte' },
        gente: 'Carrascos de doze gerações e as famílias deles: as pessoas mais honestas de Durnhal, porque nunca precisaram mentir para ninguém.'
      },
      historia: {
        fundacao: 'Os primeiros carrascos do Império foram escolhidos entre os condenados: quem puxasse a alavanca ganhava a vida. A vila foi dada a eles nas encostas entre Ferrumgard e o Monte, longe da cidade, para que ninguém precisasse tocar no pão deles.',
        ferida: 'Doze gerações sem casar fora deram a todos o mesmo queixo e a mesma solidão. Ninguém de fora come com eles, ninguém de fora sabe o nome deles e, nas sextas, ninguém de fora olha para eles. Eles olham para todo mundo.',
        agora: 'Os carrascos são as pessoas mais honestas de Durnhal, porque nunca precisaram mentir para ninguém. Ensinam o nó de treze voltas aos netos, trabalham nas sextas de todo o Império e recebem o estrangeiro com pão num pano branco, para ver se ele come.',
        segredo: 'Um deles largou o ofício para fazer berços e caixões sem pregos, e a vila finge que não sabe por quê. O capuz dele foi queimado por ele mesmo, e o prego onde ficava, no porão dos capuzes, continua lá, com o nome bordado num pano.',
        quem: [
          { n: 'Gertrudes Laço', papel: 'a mulher do pão da entrada', quer: 'que alguém de fora coma o pão dela sem medo', teme: 'o dia em que um neto dela tiver de puxar a alavanca de um parente' },
          { n: 'Mestre Ambrósio Treze-Voltas', papel: 'o velho que ensina o nó', quer: 'que os netos aprendam o nó e nunca precisem dar um de verdade', teme: 'que a corda de treino vire corda de sexta na mão de um deles' }
        ]
      },
      pontos: [
        { id: 'pao', t: 'Comer o pão oferecido na entrada', uma: 1, fx: [{ flag: 'amb_carrasca_pao' }, { cura: '1d4', em: 'todos' }], txt: 'É pão bom, de centeio, ainda morno. A mulher de avental não sorri: observa cada um mastigar, e quando o último engole, ela respira fundo, como quem tira um peso das costas. Na pedra do marco da entrada alguém riscou fundo: QUEM COME O PÃO É DA CASA. Agora vocês são.' },
        { id: 'recusar', t: 'Recusar o pão com educação', txt: 'Ela acena com a cabeça, sem ofensa: já esperava. Guarda o pão no pano e entra em casa. Pelo resto da visita, todos na vila são gentis com vocês, e ninguém, nem uma vez, olha vocês nos olhos.' },
        /* Anselmo Tenaz (js/martires_2.js): solto, anda por Ferrumgard; preso, espera a Sexta das Feras; salvo ou
           tirado à força, vai para o Degredo Branco; morto, fica a bancada */
        { id: 'oficina', t: 'Visitar a oficina do carpinteiro que largou o ofício', se: [{ semFlag: 'mr_anselmo_morto' }, { semFlag: 'mr_anselmo_preso' }, { semFlag: 'mr_anselmo_salvo' }], txt: 'A bancada está fria; o dono saiu de viagem, dizem, levando um caixão nas costas, sem dizer para onde nem para quem. Em volta, berços e caixões pela metade, todos montados com cavilha de madeira, sem um prego. Na parede, a carvão, em letra grande: "PREGO É PARA QUEM TEM MEDO QUE A COISA SE SOLTE."' },
        { id: 'oficina_preso', t: 'Visitar a oficina do carpinteiro que largou o ofício', se: [{ flag: 'mr_anselmo_preso' }, { semFlag: 'mr_anselmo_morto' }, { semFlag: 'mr_anselmo_salvo' }, { semFlag: 'mr_anselmo_resgatado' }], txt: 'A bancada está fria. A vila conta sem baixar a voz, porque aqui ninguém mente, que o dono não quis jurar diante dos Juízes de Brasa e está preso em Ferrumgard, esperando a Sexta Grande. Em volta, berços e caixões pela metade, todos de cavilha de madeira, sem um prego. Na parede, a carvão, em letra grande: "PREGO É PARA QUEM TEM MEDO QUE A COISA SE SOLTE."' },
        { id: 'oficina_degredo', t: 'Visitar a oficina do carpinteiro que largou o ofício', se: [{ ou: [{ flag: 'mr_anselmo_salvo' }, { flag: 'mr_anselmo_resgatado' }] }, { semFlag: 'mr_anselmo_morto' }], txt: 'A bancada está fria, e a vila não deixa ninguém mexer nela. O dono foi degredado para o Degredo Branco, no Ermo, e as ferramentas dele estão embrulhadas em pano em cima da bancada, prontas para uma viagem que ninguém sabe se vai fazer. Na parede, a carvão, em letra grande: "PREGO É PARA QUEM TEM MEDO QUE A COISA SE SOLTE."' },
        { id: 'oficina_luto', t: 'Visitar a oficina do carpinteiro que largou o ofício', se: { flag: 'mr_anselmo_morto' }, txt: 'A bancada está fria, e vai ficar. A vila não deixa ninguém mexer em nada: os berços e caixões pela metade continuam onde ele os deixou, todos de cavilha de madeira, sem um prego. Embaixo da frase a carvão, "PREGO É PARA QUEM TEM MEDO QUE A COISA SE SOLTE.", alguém escreveu, em outra letra, grande e cuidadosa: "Anselmo Tenaz, carpinteiro."' }
      ]
    },
    'lug:m2_vila_carrasca/interior': {
      n: 'A Mesa dos Doze Queixos',
      chamada: 'Entrar na taverna da Vila Carrasca',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A taverna da Vila Carrasca não tem nome, porque nunca precisou: ninguém de fora vinha. Os moradores chamam de a Mesa, e é isso, uma mesa só, comprida, de carvalho, com doze gerações de nomes entalhados na borda, um carrasco por cadeira. Quem comeu o pão da entrada pode sentar; quem não comeu bebe de pé, perto da porta.',
        clima: ['Um carrasco velho ri de uma piada até chorar, e enxuga os olhos com as mãos enormes.', 'Uma moça de dezesseis anos treina o nó de treze voltas num barbante, debaixo da mesa.', 'Alguém fala a verdade sobre o vizinho, na frente do vizinho, e os dois riem.'],
        gente: 'Carrascos de folga, as mulheres e os maridos deles, e Mestre Ambrósio, na cabeceira.'
      },
      pontos: [
        { id: 'comer', t: 'Sentar à Mesa com os carrascos', se: { flag: 'amb_carrasca_pao' }, mostrar: 'Só senta à Mesa quem comeu o pão da entrada', fx: [{ cura: '1d4', em: 'todos' }], txt: 'A Mesa inteira se ajeita para dar lugar, sem ninguém pedir. A cerveja vem, a conversa vem, e é a primeira conversa em Durnhal em que ninguém mede as palavras. Um velho carrasco ri de uma piada sua até chorar.' },
        { id: 'no', t: 'Aprender o nó de treze voltas com Mestre Ambrósio', teste: { atr: 'des', cd: 12 }, uma: 1,
          ok: { txt: 'Treze voltas, apertadas por igual, e um fio vermelho no meio, que é a assinatura. Ambrósio aprova com a cabeça e desfaz o seu nó em seguida, com um puxão só. "Nó bem feito é a última gentileza da Lei", diz. "E nó desfeito é a primeira."', fx: [{ xp: 25 }] },
          falha: { txt: 'O seu nó tem doze voltas, ou catorze, e afrouxa sozinho. Ambrósio sorri como avô. "Ainda bem", diz. "Quem aprende fácil demais assusta a gente."' } },
        { id: 'nomes', t: 'Ler os nomes entalhados na borda da Mesa', se: { semFlag: 'mr_anselmo_morto' }, txt: 'Doze gerações, de pai para filho, de mãe para filha. Na última, um nome foi entalhado e depois coberto com cera, com cuidado, como quem pede licença para não apagar: o do carpinteiro. Ninguém tira a cera. Ninguém raspa o nome.' },
        { id: 'nomes_luto', t: 'Ler os nomes entalhados na borda da Mesa', se: { flag: 'mr_anselmo_morto' }, txt: 'Doze gerações, de pai para filho, de mãe para filha. Na última, o nome do carpinteiro, que esteve coberto de cera por anos, agora aparece limpo: alguém tirou a cera com a unha, devagar, depois que ele morreu. A cadeira dele continua no lugar, encostada na Mesa, e ninguém senta nela.' }
      ]
    },
    'lug:m2_vila_carrasca/subsolo': {
      n: 'O Porão dos Capuzes',
      chamada: 'Descer ao porão dos capuzes',
      estrato: 'subsolo', variante: 'camara',
      txt: {
        desc: 'Debaixo da casa mais velha da vila, num porão de pedra seca, ficam pendurados os capuzes pretos de doze gerações de carrascos, cada um num prego com o nome do dono bordado por dentro. Não se jogam fora: se aposentam. O porão cheira a lã velha e cera, e os mais novos da vila só descem ali acompanhados, por respeito e não por medo.',
        clima: ['Os capuzes balançam de leve quando a porta abre, todos para o mesmo lado.', 'Uma traça voa de um capuz e pousa noutro.', 'Lá em cima, alguém dá risada na Mesa, e o riso desce pela escada.'],
        sentidos: { cheiro: 'lã velha, cera e pedra seca', som: 'quase nenhum: os capuzes abafam tudo', luz: 'uma vela, levada por quem desce' },
        gente: 'Ninguém, a não ser quem desce para aposentar um capuz.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'capuz', t: 'Vestir um dos capuzes', teste: { sv: 'sab', cd: 13 }, uma: 1,
          ok: { txt: 'O capuz é quente por dentro e cheira a suor antigo. Pelos dois furos dos olhos o porão fica pequeno e simples, e você entende por que eles usam: não é para esconder o rosto do condenado. É para esconder o condenado do rosto.', fx: [{ xp: 25 }] },
          falha: { txt: 'Pelos furos do capuz você vê, por um instante, uma praça cheia olhando para cima, para você. Tira o capuz depressa, com as mãos tremendo.', fx: [{ cond: 'amedrontado' }] } },
        { id: 'bordados', t: 'Ler os nomes bordados por dentro dos capuzes', txt: 'O mais velho diz só: "Primeiro, que puxou para não ser puxado." Os outros têm nome e sobrenome, sempre o mesmo sobrenome, em bordado cada vez melhor. O mais novo, ainda sem uso, tem o nome de uma moça de dezesseis anos, que começa na primavera.' },
        { id: 'vazio', t: 'Procurar o prego sem capuz', teste: { per: 'percepcao', cd: 13 }, uma: 1,
          ok: { txt: 'Um prego vazio, com um pedaço de pano preso, e no pano um nome bordado: Anselmo. O capuz foi queimado pelo dono, que largou o ofício para fazer berços. A vila deixou o pano, por honestidade. Alguém amarrou no prego, com linha crua, dois gravetos pequenos, e ninguém tirou.', fx: [{ xp: 20 }] },
          falha: { txt: 'São capuzes demais, e todos iguais. Você sai do porão com a impressão de que um deles ficou olhando.' } }
      ],
      musica: 'subsolo', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       VAU DO FERRUGEM
       ================================================================== */
    'lug:m2_vau_ferrugem': {
      txt: {
        desc: 'O Rio Ferrugem desce largo e lento no vau, com água da cor de sangue velho, e na margem há uma balsa de troncos presa a um cabo de ferro, um escrivão debaixo de um toldo e uma fila. Cada viajante diz em voz alta nome, origem, destino e motivo, põe a mão sobre a marca e jura. No meio do rio, quem mentiu sente a marca queimar, e os balseiros leem isso nos rostos como quem lê o tempo.',
        clima: ['O cabo de ferro range quando a balsa chega ao meio do rio, e todos os passageiros prendem o ar.', 'Um balseiro olha o rosto de cada passageiro durante a travessia inteira, sem piscar.', 'Uma garça pousa no cabo e atravessa o rio de graça, sem jurar nada.'],
        sentidos: { cheiro: 'água de ferro, lodo e corda molhada', som: 'o cabo rangendo, o rio e uma voz jurando', luz: 'avermelhada, refletida da água' },
        gente: 'Balseiros de braços de corda, o escrivão do toldo e viajantes que pensam duas vezes antes de dizer o motivo.'
      },
      historia: {
        fundacao: 'Antes do cabo, o vau era de passar a pé na seca e de afogar na cheia. Os balseiros chegaram com a primeira balsa no tempo da República, e o Império chegou depois, com o escrivão, o toldo e o livro, porque travessia sem registro é fuga com outro nome.',
        ferida: 'Num verão de cheia, um homem jurou a travessia com nome falso e, no meio do rio, a marca acendeu no peito dele como carvão. Ele pulou da balsa, e o rio o levou. Desde então os balseiros não perguntam nada: só olham. E ninguém mente no Vau do Ferrugem, nem os que mentem em todo lugar.',
        agora: 'A balsa vai e volta do amanhecer ao escurecer. O escrivão anota, o balseiro olha, o rio passa. A vila vive da travessia e das pescarias de fundo, porque o rio, ruivo de ferro, solta no leito as coisas que leva.',
        segredo: 'Raban Grilhão, o balseiro-mor, nunca aprendeu a ler. O livro do escrivão ele não abre. Ele lê rostos, e nunca errou um, e é por isso que o escrivão, quando tem dúvida, não pergunta ao livro: pergunta a ele.',
        quem: [
          { n: 'Raban Grilhão', papel: 'balseiro-mor', quer: 'atravessar uma vez alguém que não precise jurar nada', teme: 'o dia em que um rosto enganar os olhos dele' },
          { n: 'Mestre Fidélio Pena', papel: 'escrivão do toldo', quer: 'que o livro dele seja o mais bem escrito de Durnhal', teme: 'a cheia, que já levou um livro inteiro rio abaixo' },
          { n: 'Mariana Fundo', papel: 'pescadora de fundo', quer: 'achar no leito o anel de casamento da mãe, que o rio levou', teme: 'o que mais o rio guarda lá embaixo' }
        ]
      },
      pontos: [
        { id: 'jurar', t: 'Jurar a travessia e atravessar', txt: 'Você diz nome, origem, destino e motivo, e põe a mão no peito. Raban puxa a balsa com braços de corda e olha o seu rosto a travessia inteira. No meio do rio, nada queima. Na outra margem, ele acena com a cabeça, uma vez, e você se sente estranhamente aprovado.' },
        { id: 'mentir', t: 'Jurar a travessia com um motivo inventado', teste: { per: 'enganacao', cd: 16 }, uma: 1,
          ok: { txt: 'A balsa chega ao meio do rio. Raban olha o seu rosto, longamente. Depois olha o rio e diz baixinho, só para você: "Hoje eu não vi." Na margem, o escrivão anota o seu motivo inventado com letra bonita.', fx: [{ xp: 40 }] },
          falha: { txt: 'No meio do rio, Raban para de puxar. A balsa gira devagar na correnteza. "Aqui o rio decide", diz, e espera. Você corrige o motivo, em voz alta, para todo mundo ouvir, e só então a balsa volta a andar.', fx: [{ rep: 'ferro', v: -1 }] } },
        { id: 'nadar', t: 'Atravessar a nado, longe do cabo, sem registro', teste: { per: 'atletismo', cd: 15 }, uma: 1,
          ok: { txt: 'A água é fria e pesada de ferro, e puxa para baixo como mão. Mas vocês chegam do outro lado, longe do toldo, sem nome no livro. Na Ribeira, atravessar sem jurar é crime; atravessar sem ser visto é lenda.', fx: [{ xp: 30 }, { flag: 'amb_vau_sem_registro' }] },
          falha: { txt: 'O rio leva vocês meio vau abaixo, e vocês saem na mesma margem de onde entraram, sem fôlego, ao lado do toldo. O escrivão anota: "tentou o rio".', fx: [{ dano: '1d6', t: 'cont' }] } }
      ]
    },
    'lug:m2_vau_ferrugem/interior': {
      n: 'A Balsa Seca',
      chamada: 'Entrar na Balsa Seca',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A taverna do vau é uma balsa velha puxada para a margem e coberta com um telhado de palha, e se chama, sem imaginação, A Balsa Seca. O chão balança um pouco quando alguém anda depressa, e os balseiros bebem ali depois do último turno, de costas para o rio, contando os rostos do dia.',
        clima: ['O chão balança, e todas as canecas escorregam meio palmo para o mesmo lado.', 'Um balseiro imita a cara de um viajante mentiroso, e a mesa inteira ri.', 'Lá fora, o rio bate no casco velho como quem quer a balsa de volta.'],
        gente: 'Balseiros de folga, pescadoras de fundo e, às vezes, Raban, no canto, calado.'
      },
      pontos: [
        { id: 'rostos', t: 'Ouvir os balseiros contarem os rostos do dia', txt: '"Um que jurou ir ver a mãe e ia ver a amante." "Uma que jurou não ter nada no saco e tinha um gato." "Dois irmãos que juraram a mesma coisa com caras diferentes." Eles riem, e bebem, e nenhum contou nada disso ao escrivão: o rio não queimou ninguém, então não era mentira grande.' },
        { id: 'raban', t: 'Pedir a Raban que leia o seu rosto', teste: { per: 'persuasao', cd: 14 }, uma: 1,
          ok: { txt: 'Ele olha muito tempo, sem piscar. "Você está cansado de jurar", diz por fim. "E vai jurar mais." Depois pede mais uma cerveja, por sua conta, porque, explica, ler rosto dá sede.', fx: [{ xp: 25 }, { ouro: -0.2 }] },
          falha: { txt: 'Raban olha e diz que não lê rosto de graça, nem em terra firme.' } }
      ]
    },
    'lug:m2_vau_ferrugem/subsolo': {
      n: 'O Leito Ruivo',
      chamada: 'Descer ao leito do rio pelo poço dos pescadores',
      estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Com a corda dos pescadores de fundo se desce ao leito do vau por um poço de pedra da margem, onde o rio entra devagar e a água fica parada, ruiva, quase sólida de ferro. No fundo, o rio guarda o que leva: anéis, ferraduras, tubos de chumbo com papéis lacrados dentro e, preso numa raiz, um livro que a cheia carregou.',
        clima: ['Bolhas sobem do lodo vermelho e estouram com cheiro de moeda.', 'Uma ferradura brilha no fundo e some quando a lanterna se mexe.', 'A corda dos pescadores, lá em cima, vibra como corda de instrumento.'],
        sentidos: { cheiro: 'lodo, ferro e água parada', som: 'o rio passando por cima, abafado, como um vento', luz: 'nenhuma, a não ser a lanterna, que fica vermelha na água' },
        gente: 'Mariana Fundo, às vezes, de corda na cintura e uma vara de ponta de gancho.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'livro', t: 'Soltar o livro preso na raiz', teste: { per: 'investigacao', cd: 14 }, uma: 1,
          ok: { txt: 'É o livro do escrivão de vinte anos atrás, inchado de água, mas de capa de couro boa. Algumas páginas ainda se leem: travessias, nomes, motivos. Mestre Fidélio, quando receber, vai chorar.', fx: [{ xp: 40 }, { flag: 'amb_vau_livro' }] },
          falha: { txt: 'A raiz segura o livro como um cachorro segura osso. Quando você puxa, uma página se solta e o resto afunda mais.' } },
        { id: 'anel', t: 'Procurar no lodo o anel da mãe de Mariana', teste: { per: 'percepcao', cd: 16 }, uma: 1,
          ok: { txt: 'Na lama ruiva, um aro de prata fina, com dois nomes gravados por dentro. Mariana, quando vê, não diz nada por muito tempo, e depois diz os dois nomes em voz alta, devagar.', fx: [{ xp: 50 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'Você acha três anéis de ferro, uma fivela e uma moeda de antes da Lei, mas nenhum aro de prata fina. Mariana agradece assim mesmo, com a cara de quem procura há quinze anos.', fx: [{ ouro: 1 }] } },
        { id: 'tubo', t: 'Abrir um dos tubos de chumbo lacrados', txt: 'Dentro, um papel enrolado com uma jura escrita: "Juro voltar." Sem nome, sem data. O rio guardou a jura e perdeu o jurado.' },
        { id: 'afogado', t: 'Enfrentar o que se mexe no lodo', luta: { inim: [['afogado', 2]] } }
      ],
      encontros: [{ p: 1, g: [['afogado', 2]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       VILA CORRENTE
       ================================================================== */
    'lug:m2_vila_corrente': {
      txt: {
        desc: 'A Vila Corrente se ouve antes de se ver: um tilintar baixo e contínuo, como de mil chaves. Uma corrente de ferro grossa como um pulso sai da aldraba da primeira casa, passa pela da segunda, da terceira, e dá a volta na aldeia inteira até voltar à primeira, soldada, sem fecho. Quem entra ou sai de casa tem de passar por cima dela, e os moradores vigiam uns aos outros melhor do que qualquer soldado.',
        clima: ['Os mais novos pulam a corrente sem olhar; os velhos se apoiam nela para passar.', 'O vento faz a corrente tocar de casa em casa, como um recado que dá a volta na vila.', 'Uma mulher lustra o elo da própria porta com um pano, devagar, todo dia, à mesma hora.'],
        sentidos: { cheiro: 'ferro, fumaça de lareira e roupa lavada', som: 'o tilintar da corrente, sempre', luz: 'de vale, com a corrente brilhando nas soleiras' },
        gente: 'Moradores que sabem a que horas o vizinho dorme, e a velha Mechthild, na primeira casa, que cuida da corrente desde o primeiro dia.'
      },
      historia: {
        fundacao: 'Era uma aldeia como as outras do vale do Ferrugem, de centeio e moinho, até a noite em que três famílias fugiram juntas para a Planície. O Império não achou as famílias. Achou a aldeia.',
        ferida: 'O castigo foi a corrente: uma só, de porta a porta, numa volta, soldada na primeira casa. Se alguém foge de novo, todas as casas pagam. Desde então ninguém precisou de guarda: cada morador é a guarda dos outros, e as casas das três famílias continuam presas à volta, vazias, porque ninguém tem coragem de morar nelas.',
        agora: 'A vila vive, casa, nasce e trabalha por cima da corrente. Um ferreiro do Império confere os elos toda semana. Na taverna O Elo do Meio há um elo partido pregado em cima do balcão, e ninguém explica a estrangeiro de onde ele veio.',
        segredo: 'Nas noites de vento a corrente toca como sino, e os velhos dizem que ela toca mais forte nas soleiras das três casas vazias, como se ainda houvesse alguém lá dentro tentando sair, ou tentando voltar.',
        quem: [
          { n: 'Mechthild', papel: 'a velha da primeira casa, guarda da corrente', quer: 'que a corrente chegue inteira ao dia em que ela morrer', teme: 'ser a primeira casa também na hora de pagar' },
          { n: 'Konrad do Elo', papel: 'taverneiro do Elo do Meio', quer: 'que alguém explique o elo partido sem que ele precise contar', teme: 'a pergunta certa feita pelo estrangeiro errado' },
          { n: 'Ulrico Solda', papel: 'ferreiro do Império que confere a corrente toda semana', quer: 'uma semana em que a corrente não precise de reparo', teme: 'achar um elo serrado e ter de dizer de quem é a porta' }
        ]
      },
      pontos: [
        { id: 'pular', t: 'Passar por cima da corrente para entrar numa casa', txt: 'Você passa. O dono da casa, do lado de dentro, observa onde o seu pé pisou, e depois, quando você sai, confere o elo da porta com o polegar, por hábito, como quem confere se ainda tem a bolsa.' },
        { id: 'contar', t: 'Contar os elos da volta inteira', teste: { atr: 'int', cd: 14 }, uma: 1,
          ok: { txt: 'Mil cento e quarenta e quatro elos, e você tem certeza. Mechthild, da primeira casa, ouve o número e confirma com a cabeça: "Mil cento e quarenta e quatro. Era mil cento e quarenta e cinco." Ela não explica, e olha na direção da taverna.', fx: [{ xp: 30 }] },
          falha: { txt: 'Você perde a conta duas vezes, e na terceira um garoto de seis anos, que veio atrás de você contando junto, diz o número certo e sai correndo, rindo.' } },
        { id: 'ouvir', t: 'Ficar até a noite para ouvir a corrente tocar', teste: { sv: 'sab', cd: 13 }, uma: 1,
          ok: { txt: 'Quando o vento vem, a corrente toca de soleira em soleira, como um recado. Nas três casas vazias o som é mais fundo, e você percebe por quê: lá a corrente passa por aldravas que ninguém segura, e o ferro vibra solto. É só isso. Mas você entende por que os velhos rezam.', fx: [{ xp: 25 }] },
          falha: { txt: 'O vento vem, a corrente toca, e você jura que numa das casas vazias alguém bateu na porta, por dentro, três vezes.', fx: [{ cond: 'amedrontado' }] } }
      ]
    },
    'lug:m2_vila_corrente/interior': {
      n: 'O Elo do Meio',
      chamada: 'Entrar no Elo do Meio',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'O Elo do Meio é a taverna da vila, e a corrente passa pela aldraba dela como por todas as outras portas. Em cima do balcão, pregado num pedaço de carvalho, há um elo partido ao meio, de ferro bom, com as pontas limadas. Konrad do Elo serve cerveja de centeio e não responde a pergunta nenhuma sobre ele.',
        clima: ['A corrente lá fora tilinta, e todos na taverna olham para a porta ao mesmo tempo.', 'Konrad passa um pano no elo partido, sem perceber que está fazendo isso.', 'Um homem conta, baixo, quanto custaria uma carroça, e a mulher dele pisa no pé dele.'],
        gente: 'Moradores, o ferreiro Ulrico depois da conferência da semana e Konrad, de pano no ombro.'
      },
      pontos: [
        { id: 'elo', t: 'Descobrir a história do elo partido', teste: { per: 'intuicao', cd: 15 }, uma: 1,
          ok: { txt: 'Konrad não conta. Mas a mulher dele conta sem querer, ao mandar o marido "tirar do balcão o elo da noite de terça, que dá azar": o elo foi o que se partiu na noite em que as três famílias fugiram. Alguém tinha limado. A corrente de agora tem um elo a menos, e é por isso que ela é soldada.', fx: [{ xp: 40 }] },
          falha: { txt: 'Konrad responde que o elo é enfeite. A mulher dele, atrás, faz que não com a cabeça, e depois finge que estava espantando uma mosca.' } },
        { id: 'comer', t: 'Pedir cerveja de centeio', se: { ouro: 0.2 }, mostrar: 'A cerveja custa 2 pp', fx: [{ ouro: -0.2 }], txt: 'Escura, amarga e com gosto de pão. Konrad serve olhando a sua mão, por costume: na Vila Corrente, quem bebe com a mão esquerda está escondendo a direita.' }
      ]
    },
    'lug:m2_vila_corrente/alto': {
      n: 'Os Telhados da Volta',
      chamada: 'Subir aos telhados da Vila Corrente',
      estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'Dos telhados de palha da Vila Corrente, que encostam uns nos outros, se vê a volta inteira da corrente, de porta em porta, desenhando no chão da aldeia um círculo quase perfeito, com três casas vazias como dentes faltando. Os gatos da vila vivem aqui em cima, porque são os únicos que não passam por cima da corrente.',
        clima: ['Um gato atravessa de telhado em telhado sem tocar no chão, como quem foge sem fugir.', 'A corrente brilha lá embaixo ao sol da tarde, como um anel.', 'De uma chaminé sobe a fumaça de um pão, e de outra a de uma briga.'],
        sentidos: { cheiro: 'palha seca e fumaça de lareira', som: 'a corrente lá embaixo, mais baixa daqui', luz: 'a da tarde, comprida' },
        gente: 'Os gatos, e um consertador de telhado que finge não ver vocês.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'circulo', t: 'Olhar o círculo da corrente lá de cima', txt: 'Daqui a corrente é um desenho: a primeira casa, a de Mechthild, com a solda brilhando; as outras em volta, como contas num colar; e as três vazias, de telhado afundado, onde a corrente passa por aldravas que ninguém toca. Daqui, a vila parece uma coisa que alguém fez de propósito, e fez bem.' },
        { id: 'gatos', t: 'Seguir os gatos pelos telhados', teste: { per: 'acrobacia', cd: 13 }, uma: 1,
          ok: { txt: 'Os gatos levam você até o telhado de uma das casas vazias, e pelo buraco da palha se vê a cozinha: a mesa ainda posta para a ceia, com os pratos e as colheres no lugar, debaixo de dez anos de poeira. Ninguém tirou nada. Ninguém teve coragem de entrar.', fx: [{ xp: 30 }] },
          falha: { txt: 'A palha cede, e você cai na cozinha de um vizinho, no meio do almoço. Ninguém grita. A família inteira olha você, depois olha a corrente da porta, que continua inteira, e só então volta a comer.', fx: [{ dano: '1d4', t: 'cont' }] } },
        { id: 'vazias', t: 'Observar as três casas vazias até escurecer', teste: { per: 'percepcao', cd: 14 }, uma: 1,
          ok: { txt: 'Das três casas vazias, só uma tem flores na janela, e as flores estão regadas. Ninguém mora lá. Alguém da vila rega, à noite, e a vila inteira finge que não sabe quem.', fx: [{ xp: 25 }] },
          falha: { txt: 'As três casas ficam escuras e quietas a tarde inteira. Quando a noite cai, a vila acende todas as janelas, menos aquelas três, e a escuridão delas fica mais funda que a do céu.' } }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       FOJO DOS LOBOS (o túnel e o Antro estão em amb_ferro_4.js)
       ================================================================== */
    'lug:m2_fojo': {
      txt: {
        desc: 'O Fojo é um buraco redondo do tamanho de uma praça, cavado na colina e cercado de estacas, com uma rampa de pedra que desce até o fundo, onde quarenta lobos cinzentos andam em círculo sobre ossos roídos. Em volta, cabanas de tratadores, gaiolas de carne e um cheiro de covil que gruda na roupa. Toda manhã uma carroça de Ferrumgard despeja no fosso o que desceu das forcas.',
        clima: ['Os lobos param de andar ao mesmo tempo e levantam o focinho para o lado da cidade.', 'Um tratador assobia, e uma loba velha sobe a rampa até a metade, e para.', 'A carroça da manhã chega rangendo, e os lobos não correm: esperam, em fila.'],
        sentidos: { cheiro: 'covil, carne velha e palha', som: 'patas no fundo do fosso e um uivo que começa num e passa por todos', luz: 'clara em cima, escura no fundo' },
        gente: 'Tratadores de pele curtida e cicatriz de mordida, os lobos de caça das patrulhas e a Loba Velha, que é mais velha que todos os tratadores.'
      },
      historia: {
        fundacao: 'Dizem que foi aqui, num fosso que já existia, que a loba de Hastor criou os gêmeos Durn e Varn. O Império cavou o Fojo no lugar do fosso e trouxe os lobos para criar, e as famílias dos tratadores moram em volta desde então, de pai para filho, com o mesmo cheiro.',
        ferida: 'Os lobos comem o que desce das forcas da cidade e aprenderam o cheiro de quem vai ser enforcado na semana: quando um condenado passa pela estrada do Fojo, a matilha inteira levanta o focinho. Um tratador, uma vez, entrou no fosso na semana errada, e a família dele ainda mora aqui, de luto e de ofício.',
        agora: 'Os lobos do Fojo servem às patrulhas de Durnhal e às sextas grandes do Anfiteatro, pelo túnel que liga o fundo do fosso ao porão de grades da arena. Os tratadores são pagos pelo Império e desprezados pela cidade, e não se importam, porque os lobos não desprezam ninguém.',
        segredo: 'No fundo do fosso há o túnel do Anfiteatro, que todo mundo conhece, e há outro, mais velho, que os tratadores tapam com pedras soltas e carne seca pendurada, para os lobos não sentirem o cheiro que sai dele: cheiro de vela, de pão e de gente.',
        quem: [
          { n: 'Brunhilde Rasga', papel: 'tratadora-mor do Fojo', quer: 'que os lobos dela sejam só de patrulha, e nunca mais de sexta', teme: 'a sexta em que a Loba Velha se recusar a descer o túnel' },
          { n: 'Wolfram Dente', papel: 'tratador velho, contador da lenda de Durn e Varn', quer: 'morrer contando a história do jeito das mães, como aviso', teme: 'que a lenda vire só exemplo, do jeito dos pais' },
          { n: 'Edda', papel: 'filha do tratador que entrou no fosso na semana errada', quer: 'que a matilha aceite a mão dela como aceitava a do pai', teme: 'gostar mais dos lobos do que da gente' }
        ]
      },
      pontos: [
        { id: 'lenda', t: 'Ouvir Wolfram contar a lenda de Durn e Varn', txt: '"Durn riscou o chão com a lança e disse: daqui ninguém passa. Varn pulou o risco, por brincadeira, porque era irmão. E Durn matou o irmão." Wolfram cospe no fosso. "Os pais contam assim e param. As mães contam o resto: que a loba, quando viu, subiu a rampa e foi embora, e nunca mais voltou para nenhum dos dois."' },
        { id: 'loba', t: 'Oferecer carne à Loba Velha, na metade da rampa', teste: { per: 'adestrar', cd: 14 }, uma: 1,
          ok: { txt: 'A Loba Velha desce o resto da rampa, cheira a carne, cheira a sua mão e come devagar, olhando você o tempo todo. Brunhilde assobia baixo, impressionada. "Ela escolheu você", diz. "Agora a matilha deixa você passar no fundo."', fx: [{ xp: 40 }, { flag: 'amb_fojo_loba' }] },
          falha: { txt: 'A Loba Velha olha a carne, olha você e sobe a rampa de volta, sem pressa. Atrás de você, os tratadores riem baixo: ela faz isso com todo mundo, menos com quem importa.' } },
        { id: 'cheiro', t: 'Perguntar aos tratadores se os lobos já sentiram o cheiro de vocês', txt: 'Os tratadores param de rir. Wolfram chega à beira do fosso, e lá embaixo os quarenta lobos levantam o focinho na direção de vocês, todos juntos, e ficam assim por um tempo longo demais. Depois baixam, um por um. "Ainda não", diz Wolfram, e volta para a cabana.' }
      ]
    }
  });
})();
