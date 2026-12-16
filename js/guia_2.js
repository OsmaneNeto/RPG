/* Crônicas de Vaelmor — a Guia, banco de falas (parte 2): conselhos nas cenas, apartes e chegadas.
   Só dados: GUIA.falas({...}) junta tudo ao banco de js/guia.js. Marcadores: {op} (a opção citada, entre «»),
   {vivos} ("meus vivos", ou o nome do herói sozinho), {lugar}, {reino}, {regiao}, e os do motor ({lider}, {voces},
   {m}, {s}, {Voces}...). Nada aqui pode dizer o segredo dela antes da revelação (tools/teste_guia.js confere). */
'use strict';

if (typeof GUIA !== 'undefined') GUIA.falas({
  /* o gesto que abre a fala (narração curta) */
  gesto: [
    'Ela ergue a lanterna até a altura dos olhos, como quem lê uma placa velha.',
    'Ela abaixa a lanterna até o chão, como quem procura uma moeda.',
    'Ela apoia a lanterna no joelho e fala sem pressa.',
    'Ela inclina a cabeça, do jeito de quem escuta alguém que vocês não escutam.',
    'Ela cruza as mãos sobre a alça da lanterna.',
    'Ela olha para cada um de vocês, um de cada vez, antes de falar.',
    'Ela fala baixo, sem tirar os olhos da chama.',
    'Ela passa o polegar pelo vidro da lanterna, limpando uma fuligem que não está lá.',
    'Ela dá um passo para o lado, como sempre, nunca para a frente.',
    'Ela sorri com um lado só da boca.',
    'Ela ajeita o manto, que não tem uma ruga.',
    'Ela demora um pouco, como quem escolhe a palavra entre muitas velhas.',
    'A chama da lanterna se encolhe um instante e volta.',
    'Ela fala como quem já viu aquilo acontecer muitas vezes.',
    'Ela suspira, e o suspiro não faz vapor nenhum no ar frio.',
    'Ela toca de leve o pulso de quem está mais perto, como se tomasse o pulso de um finado.',
    'Ela abre a portinhola da lanterna e apara o pavio com a tesourinha escura.',
    'Ela fica parada, reta, com aquela calma que só os mortos têm.',
    'Ela levanta a mão espalmada, pedindo um instante.',
    'Ela olha para o chão, onde a luz dela não deita sombra de ninguém.',
    'Ela fala sem levantar a voz, e mesmo assim todo mundo ouve.',
    'Ela assente devagar, para ninguém em particular.'
  ],

  /* comentário sobre uma opção, pela natureza dela */
  op: {
    imp_morto: [
      'Um trono vazio não cobra de ninguém. Quem senta é que cobra.',
      'Sem quem senta, o que se apoia no trono fica sem onde se apoiar. Vocês já sabem disso, ou vão saber.',
      'Matar quem cobra é a resposta mais antiga do mundo. Nem sempre a mais errada.',
      'Se for por {op}, lembrem que tronos não morrem como gente: rangem primeiro.',
      '{op}: é o caminho que mais assusta, e o que mais muda o mundo.',
      'O que cai de um trono cai longe. Mais longe do que vocês imaginam.',
      'Há gente que vai chorar, e há gente que vai respirar pela primeira vez. As duas coisas são verdade.'
    ],
    imp_coroado: [
      'Coroa na cabeça de um de vocês. Eu já vi o que uma coroa faz com cabeça boa.',
      'Sentar no lugar dele é ficar com a conta dele. Toda a conta.',
      'Se for por {op}, escolham quem senta como se escolhe um túmulo: com cuidado e para sempre.',
      'Quem senta segura. Quem segura não solta. Quem não solta não volta para casa.',
      'É um sacrifício bonito, {op}. Os sacrifícios bonitos são os que mais duram.'
    ],
    imp_reformado: [
      'Mudar a lei de quem cobra é mudar o recibo. A dívida continua lá, esperando outra mão.',
      'Reformar é o caminho dos pacientes. O mundo não costuma ser paciente com eles.',
      'Se for por {op}, vai doer em quem paga, e quem paga, desta vez, é um de vocês.',
      'Um trono mais magro ainda é um trono. Mas é verdade que come menos.',
      'Há quem diga que remendo bem feito dura mais que roupa nova. Há quem diga o contrário.'
    ],
    imp_aliado: [
      'Apertar a mão de quem cobra é assinar embaixo.',
      'Aliança com trono é aliança com o que está debaixo dele, e isso ninguém escolhe ver.',
      'Se for por {op}, guardem a mão que apertaram. Vão querer contar os dedos depois.',
      'Ficar do lado de quem manda é confortável. É por isso que quase todo mundo fica.'
    ],
    asp_destruido: [
      'Destruir um jeito de morrer é arrancar uma página do livro. O livro não fica melhor; fica diferente.',
      'Se for por {op}, não esperem gratidão. O mundo estranha o que some.',
      'Há mortes que eram portas. Quebrar a porta não esvazia a casa.',
      'É o caminho mais limpo de olhar, e o mais sujo de viver depois.',
      'O que vocês destruírem aqui não volta. Isso às vezes é bom.'
    ],
    asp_acolhido: [
      'Acolher um pedaço de morte dentro do peito é nunca mais andar sozinho. Pensem no que isso quer dizer.',
      'Se for por {op}, escolham o peito mais largo. Ele vai precisar caber.',
      'Quem carrega uma coisa dessas fica forte e fica escuro. Uma coisa paga a outra.',
      'Há poder nisso. Eu não vou mentir: há muito poder nisso.',
      'Os vivos sempre acham que vão mandar no que guardam. Às vezes mandam.'
    ],
    asp_poupado: [
      'Poupar uma coisa dessas é deixar a porta encostada. Às vezes é o mais sábio. Às vezes ela volta.',
      'Se for por {op}, façam o acordo em voz alta. Coisa que não morre lembra de tudo.',
      'Deixar ir é o único caminho que não acaba nada. Nem sempre é covardia.',
      'O que vocês pouparem hoje vai saber o nome de vocês amanhã.'
    ],
    sacrificio: [
      'Ninguém deve dar a vida a não ser por escolha própria. E escolha própria, aqui, é coisa rara.',
      'Se for por {op}, que seja de quem quer, e não de quem cansou.',
      'Eu sei como é quem vai. Quem fica é que eu nunca entendi.',
      'Há um tipo de morte que é presente. Só quem dá pode dizer se foi.'
    ],
    final: [
      'Isso aí não tem volta. Nada tem, mas isso tem menos ainda.',
      'Se for por {op}, olhem bem uns para os outros antes. Vai ser a última vez que se olham assim.',
      'Fim é coisa que se escolhe uma vez só. Escolham devagar.'
    ],
    sino: [
      'Ouçam bem o que vem depois. Algumas coisas tocam longe.',
      'Se for por {op}, o mundo vai ouvir. O mundo sempre ouve esse tipo de coisa.',
      'Há barulhos que não se desfazem. Esse é um deles.'
    ],
    cruel: [
      'Crueldade é ferramenta. Ferramenta não tem culpa; a mão, às vezes, tem.',
      'Se for por {op}, vai ficar um rastro escuro em quem fizer. Eu vejo esses rastros. Vocês vão ver também.',
      'É o caminho mais curto. Os curtos costumam passar por dentro de alguém.',
      'Quem faz isso uma vez faz de novo com menos esforço. É assim que se aprende tudo.',
      '{op}. Ninguém vai saber, além de vocês e de quem sofrer. É sempre muita gente.',
      'Não vou dizer que é errado. Vou dizer que pesa, e vocês decidem se aguentam o peso.'
    ],
    matar: [
      'Matar resolve uma coisa e abre três. Quem mata aprende a contar.',
      'Se for por {op}, olhem nos olhos. Os mortos gostam de ser olhados.',
      'Morto não volta igual, em Vaelmor. Lembrem disso: aqui, matar é mandar alguém esperar.',
      'Às vezes é o único jeito. Quase nunca é o único jeito.'
    ],
    luta: [
      'Lutar é a resposta mais curta que existe. As curtas costumam sair caras.',
      'Se for por {op}, que seja logo e de frente. Luta adiada apodrece.',
      'Aço resolve o que está na frente. O que está atrás continua lá.',
      'Eu não seguro espada, mas já levei muita gente que segurava. Segurem direito.',
      '{op}: vocês têm braço para isso. A pergunta é se têm motivo.',
      'Briga escolhida é melhor que briga que escolhe vocês. Pouca coisa melhor.'
    ],
    piedade: [
      'Misericórdia é cara aqui. Justamente por isso vale alguma coisa.',
      'Se for por {op}, não esperem que dê certo. Esperem só que tenha sido certo.',
      'Bondade num lugar desses é teimosia. Eu gosto de gente teimosa.',
      'O que se dá de graça às vezes volta. Quase nunca volta inteiro.',
      'Há quem ache que gentileza é fraqueza. Esses morrem mais cedo, e sozinhos.'
    ],
    poupar: [
      'Deixar viver é dar a alguém a chance de errar de novo. Ou de acertar, enfim.',
      'Se for por {op}, guardem o rosto. Vocês vão encontrar esse rosto de novo.',
      'Poupar não é esquecer. É adiar a conta e torcer para ela emagrecer.',
      'Quem poupa dorme melhor, dizem. Eu não durmo, então não sei.'
    ],
    entregar: [
      'Entregar alguém é rápido. A lembrança disso é que demora.',
      'Se for por {op}, não se enganem: a mão que entrega também fica marcada.',
      'Aqui todo mundo entrega alguém um dia. Poucos entregam a si mesmos.'
    ],
    fogo: [
      'Fogo limpa, dizem. Fogo também apaga o que ninguém vai poder ler de novo.',
      'Se for por {op}, fiquem para ver queimar. Quem acende tem que olhar.',
      'O que queima não levanta. Às vezes é tudo o que se quer de uma coisa.'
    ],
    mentir: [
      'Mentira boa é a que parece cansada. Ninguém desconfia de mentira cansada.',
      'Se for por {op}, mintam com calma. Quem mente depressa mente duas vezes.',
      'Eu quase nunca minto. Prefiro calar. Calar dá menos trabalho e dura mais.',
      'A verdade aqui costuma matar mais que a mentira. Costuma.'
    ],
    rezar: [
      'Rezar é pedir. Vejam a quem vocês pedem, e o que ele vai querer em troca.',
      'Se for por {op}, rezem baixo. Os que ouvem alto costumam cobrar alto.',
      'Os templos daqui ouvem bem. Respondem mal.',
      'Eu não rezo. Faz tempo. Ninguém respondia o que eu perguntava.'
    ],
    pagar: [
      'Dinheiro é o jeito mais limpo de sujar a mão.',
      'Se for por {op}, paguem e esqueçam. Quem fica lembrando do preço paga duas vezes.',
      'Ouro não segura ninguém de pé, mas paga quem segura.',
      'Tudo se compra aqui. O difícil é o troco.'
    ],
    labia: [
      'Conversa resolve mais do que aço, e custa menos. Quando falha, custa mais.',
      'Se for por {op}, falem devagar. Gente com medo ouve só a primeira e a última palavra.',
      'Palavra bem posta abre porta. Palavra mal posta fecha a de vocês.',
      'Há quem se convença pelo argumento e há quem se convença pelo tom. Escolham o tom.',
      '{op}? Tentem. A pior coisa que pode acontecer é não dar certo, e isso acontece o tempo todo.'
    ],
    furtivo: [
      'Andar sem ser visto é um talento. Eu entendo disso mais do que gostaria.',
      'Se for por {op}, não respirem alto. Os vivos fazem um barulho enorme sem perceber.',
      'O que não se vê não se cobra. Até alguém ver.'
    ],
    forca: [
      'Força resolve portas e ombros. Gente, quase nunca.',
      'Se for por {op}, que vá quem tem braço, e não quem tem pressa.',
      'O corpo vivo aguenta muito. Mais do que pensa, menos do que quer.'
    ],
    olhar: [
      'Olhar antes de agir é a coisa mais sábia que um vivo pode fazer. Quase nenhum faz.',
      'Se for por {op}, olhem para o que não se mexe. O que se mexe quer ser visto.',
      'Os olhos contam o que a boca esconde. Os meus, por exemplo, contam muito pouco.',
      'Reparar não custa nada, e às vezes salva tudo.'
    ],
    resistir: [
      'Há coisas que não se vencem: se aguentam. Essa é uma delas.',
      'Se for por {op}, segurem firme o que vocês são. O resto vai tentar entrar.',
      'Quem aguenta não ganha nada, além de continuar sendo quem era. Às vezes é tudo.'
    ],
    saber: [
      'O que se sabe pesa menos do que o que se esquece. Lembrem o que puderem.',
      'Se for por {op}, puxem pela memória velha, a dos avós. A nova mente mais.',
      'Os livros dizem uma coisa e as paredes dizem outra. As paredes são mais velhas.'
    ],
    teste: [
      'Tentem. Não há vergonha em falhar, só em não tentar e depois inventar desculpa.',
      'Se for por {op}, que tente quem tem jeito, e não quem tem orgulho.',
      'A sorte é uma moça distraída. Às vezes olha para o lado certo.'
    ],
    falar: [
      'Perguntar nunca matou ninguém. Quase nunca.',
      'Se for por {op}, escutem a resposta inteira. As pessoas guardam o importante para o fim.',
      'Conversa é estrada também. Às vezes leva mais longe que os pés.',
      'Quem fala primeiro dá o mapa. Quem fala por último escolhe o caminho.',
      '{op}. É o que eu faria, se eu fizesse alguma coisa. Eu não faço: eu acompanho.'
    ],
    esperar: [
      'Esperar também é escolher. É escolher que outra coisa escolha antes.',
      'Se for por {op}, esperem acordados. O mundo gosta de agir enquanto os vivos piscam.',
      'Os mortos são ótimos em esperar. Os vivos, em reclamar da espera.'
    ],
    descanso: [
      'Descansem. Gente cansada escolhe mal e luta pior.',
      'Se for por {op}, durmam com uma mão na arma. Eu vigio, mas não seguro nada.',
      'O sono dos vivos é a coisa mais bonita que eu conheço. Eu não lembro mais como é.'
    ],
    loja: [
      'Comprem o que salva, não o que brilha.',
      'Mercador é a única gente que sempre sai ganhando de uma desgraça.'
    ],
    sair: [
      'Ir embora também é uma resposta. Às vezes a melhor; nunca a mais bonita.',
      'Se for por {op}, não olhem para trás. Quem olha para trás leva um pouco do lugar junto.',
      'Saber a hora de sair é coisa de velho. Vocês ainda são novos.',
      'Há portas que só se fecham pelo lado de fora.'
    ],
    seguir: [
      'Qualquer caminho leva a algum lugar. Aqui, quase todos levam a um lugar pior. Escolham o pior que vocês aguentam.',
      'Não há escolha limpa aqui. Há escolha que vocês conseguem carregar.',
      'Todas essas portas abrem para dentro de vocês, no fim.',
      'Se for por {op}, vão inteiros. Meio decidido é pior que errado.',
      'Eu já vi gente escolher cada uma dessas coisas. Nenhuma voltou igual.',
      'Pensem no que vocês querem lembrar daqui a um ano, e não no que querem agora.'
    ]
  },

  /* o puxão de leve para o que serve a ela (nunca escolhe: inclina) */
  puxa: {
    imp_morto: [
      'Eu, se fosse viva, não teria pena de trono nenhum. Mas eu não sou viva, e a escolha não é minha.',
      'Há um silêncio bonito que vem depois que um trono cai. Eu gosto desse silêncio.',
      'Quem cobra do povo há trezentos anos não merece mais um dia. Mas quem conta os dias são vocês.',
      'Nenhum trono deste mundo foi posto por gente boa. Isso é só história; façam com ela o que quiserem.',
      'Eu já vi coisas muito grandes caírem. Sempre parecem menores no chão.',
      'O mundo não acaba quando um trono cai. Só muda de dono. Às vezes, para melhor.'
    ],
    imp_outro: [
      'Remendo em trono velho é só mais um jeito de ele durar.',
      'Quem senta no lugar de outro acaba parecido com o outro. Sempre acaba.',
      'Toda coroa que fica de pé fica de pé em cima de alguém. Vocês sabem em cima de quem essa fica?',
      'É bonito querer consertar. O que está podre na raiz não se conserta pelos galhos.',
      'Eu desconfio de trono que muda de humor. Muda de volta.'
    ],
    asp_acolhido: [
      'Um pedaço de escuridão por dentro não é o fim de ninguém. Às vezes é o começo de alguém mais forte.',
      'Os que carregam coisa grande por dentro andam mais longe. Eu sei: eu carreguei.',
      'Não tenham tanto medo do escuro. Fui eu quem segurou a lanterna até aqui, não fui?'
    ],
    cruel: [
      'Eu não julgo. Os mortos não julgam: os mortos lembram.',
      'O mundo não premia a bondade. Mas também não premia o contrário. Façam o que conseguirem carregar.',
      'Às vezes a mão que fere é a única que sobra para fazer alguma coisa.',
      'Ninguém aqui é inocente, nem quem pede piedade. Isso não quer dizer nada. Ou quer.'
    ],
    fogo: [
      'Templo queimado não reza mais. Para alguns, é um alívio.',
      'Casa de quem não paga aluguel há séculos... o fogo, pelo menos, cobra.',
      'O que se ergue para os de cima sempre esquece os de baixo. O fogo não esquece ninguém.'
    ],
    rezar: [
      'Os de cima andam surdos faz tempo. Não é culpa de vocês.',
      'Rezar para quem não responde é um jeito educado de ficar sozinho.',
      'Eu não confiaria nos ouvidos de templo nenhum. Mas eu desconfio de tudo, então não me escutem.'
    ]
  },

  /* o fecho: lembra que quem escolhe são eles */
  fecho: {
    sabedoria: [
      'Quem anda são vocês. Eu só seguro a luz.',
      'Escolham o que vocês conseguem carregar, e carreguem até o fim.',
      'Não existe caminho certo. Existe caminho escolhido de olhos abertos.',
      'O que vocês decidirem, decidam juntos. Sozinho, ninguém aguenta o que vem depois.',
      'Eu digo o que vejo. O que fazer com isso é de vocês.',
      'Pensem nos mortos. Eles sempre dizem a verdade, nem que seja tarde.',
      'Não peçam que eu escolha. Eu já escolhi coisas demais, e veja onde eu estou.',
      'O que se faz aqui fica no corpo. Escolham o que vocês querem no corpo.',
      'Seja qual for, façam inteiro. Metade de uma escolha é a pior escolha.',
      'É de vocês. Sempre foi.'
    ],
    duvida: [
      'Ou não. Eu já me enganei antes, e uma vez foi grande.',
      'Mas eu posso estar errada. Os mortos erram com mais calma, só isso.',
      'Eu não sei. Ninguém sabe. Quem diz que sabe quer alguma coisa de vocês.',
      'Ou talvez seja o contrário de tudo isso. Acontece.',
      'Há um lado que eu não vejo daqui. Talvez vocês vejam.',
      'Não me peçam certeza. Faz tempo que eu não tenho uma.',
      'Isso é o que eu acho hoje. Amanhã eu posso achar outra coisa, e vocês já terão escolhido.',
      'Desconfiem de mim também. É saudável.',
      'Tudo isso parece claro daqui. De perto, nada é.',
      'Talvez o certo nem esteja entre essas coisas. Às vezes não está.'
    ],
    ironia: [
      'Mas o que sabe uma morta de lanterna, não é?',
      'Não que alguém tenha me perguntado. Ah, perguntaram. Então pronto.',
      'Vocês vão escolher o que quiserem, de qualquer jeito. Os vivos são assim, e é por isso que são divertidos.',
      'Eu estaria preocupada, se ainda tivesse estômago.',
      'É a parte que eu mais gosto: ver os vivos decidindo. Vocês fazem umas caras.',
      'Escolham logo. Eu tenho todo o tempo do mundo, mas vocês não.',
      'Se der errado, pelo menos vai dar uma boa história. Os coveiros adoram histórias.',
      'Ninguém morre de escolher. Morre do que escolheu, o que é outra coisa.',
      'E não me olhem assim. Eu só dou opinião; quem paga são vocês.',
      'Se eu tivesse que apostar, apostaria. Mas morto não carrega moeda.'
    ]
  },

  /* o que ela diz sem ser chamada */
  aparte: {
    /* o puxão sem nomear opção nenhuma */
    puxa: [
      'Ela não diz nada sobre o que vocês devem fazer. Mas a lanterna, por acaso, se inclina para o lado mais escuro.',
      'Eu não vou dizer o que eu faria. Vocês iam achar que foi conselho.',
      'Há escolhas que derrubam coisas. Eu sempre gostei mais dessas.',
      'Olhem para o que pesa mais. O que pesa mais costuma ser o que importa.',
      'Engraçado: vocês hesitam justo diante do que mais mudaria o mundo.',
      'O fácil aqui é deixar tudo como está. O fácil sempre foi o que mais custou.'
    ],
    trama: [
      'Essa história começou antes de vocês, e vai terminar depois. Vocês estão no meio, que é onde se decide.',
      'Tem gente que já sabe o fim disso e está esperando vocês chegarem nele.',
      'Os sinos não tocam por acaso. Nada toca por acaso neste mundo.',
      'Desconfiem de quem é gentil demais. Eu sou gentil demais, então podem começar por mim.',
      'Os vivos sempre acham que estão no começo. Quase sempre estão no fim de alguma coisa.',
      'Prestem atenção em quem pede para guardar as coisas de vocês.',
      'Há muita gente boa no lugar errado nesta história. É o que mais dói nela.'
    ],
    trono: [
      'Todo trono deste mundo é velho demais. Ninguém que senta neles devia estar vivo ainda.',
      'Repararam como ninguém aqui reza para quem manda? Paga. Nunca reza.',
      'Os que mandam fizeram um acordo, há muito tempo. Acordo velho tem cheiro. Sintam.',
      'Uma coroa é só um peso que alguém aceitou levar. A questão é quem paga o frete.',
      'Ouçam o trono. Ele range quando alguém pensa em derrubá-lo.',
      'Quem senta tão alto não vê o chão. E o chão, aqui, é feito de gente.'
    ],
    morte: [
      'A morte deste mundo está em pedaços, e cada pedaço tem fome própria. Eu conheço a fome.',
      'Cada um desses que não morre direito já foi uma coisa só. Dá para sentir, de perto.',
      'Eu levava os mortos pela mão. Esse aí não deixa ninguém pegar na mão.',
      'Não tenham pena do que não morre. Tenham pena de quem vive perto dele.',
      'Os mortos andam porque não têm para onde ir. Eu sei como é.',
      'Há um jeito certo de morrer. Este mundo esqueceu qual é.'
    ],
    pessoal: [
      'Cada um carrega um nome que não esquece. O de {dono} pesa mais do que parece.',
      'Isso é de {dono}. Eu só seguro a luz, e de longe.',
      'As dívidas da gente são as únicas que ninguém pode pagar por nós.',
      'Eu gosto das histórias pequenas. São as que os coveiros lembram.',
      'O que {dono} veio buscar talvez não queira ser achado. Vale perguntar se ainda vale.',
      'Os vivos voltam para casa até quando a casa não existe mais. É bonito, e é triste.'
    ],
    luz: [
      'Não gosto dessa luz dourada. Canta bonito demais.',
      'Quem pinta olho nas pálpebras quer ser visto por alguém muito específico.',
      'Há luzes que esquentam e luzes que olham. Essa olha.',
      'Fiquem de olhos fechados quando ela cantar. Não é conselho; é costume dos mortos.'
    ],
    estrada: [
      'A estrada não liga para quem passa. É a única coisa honesta deste mundo.',
      'Quase toda estrada aqui leva a alguém precisando de ajuda, ou pagando para vocês não ajudarem.',
      'Os vivos andam olhando para a frente. Os mortos, para os lados. Os dois erram.',
      'Lembrem de comer. Os vivos esquecem, e depois reclamam.',
      'Eu conheço esse tipo de lugar. Sempre tem uma cova a mais do que devia.',
      'Não é a primeira vez que eu passo por aqui. Também não vai ser a última.',
      'Há uma palavra antiga para gente como vocês, que ninguém mais usa: andarilhos de fim. Ninguém mais lembra o que quer dizer.',
      'Tudo aqui foi feito por gente. Até os monstros. Principalmente os monstros.',
      'Prestem atenção nas crianças deste lugar. Elas sabem onde estão os mortos.',
      'Há coisas que eu não posso dizer. Essa não é uma delas: estão com fome, e se nota.'
    ],
    /* por reino (a região onde o grupo está) */
    reino: {
      ferro: [
        'Em Ferro, tudo se jura. Até o silêncio tem testemunha.',
        'Reparem nas marcas no peito. Ninguém aqui escolheu a dele.',
        'Os juízes de Ferro nunca erram. É o que tornam tão perigoso.',
        'Aqui se reza no fim do dia uma reza que não diz a quem pede. Eu gosto dessa reza.',
        'Em Durnhal, quem não deve nada também paga. É a lei mais velha de todas.'
      ],
      memoria: [
        'Em Sahrim, o que vocês lembram é moeda. Gastem com cuidado.',
        'Os espelhos daqui contam quantas vezes vocês olharam para eles.',
        'Os escribas daqui anotam tudo, menos o que importa.',
        'Há anos que ninguém consegue levar de ninguém. As velhas daqui sabem disso.',
        'Aqui, chorar é desperdício. Os mortos discordam.'
      ],
      vida: [
        'Em Aelvarin, tudo é bonito, e tudo bebe de alguém.',
        'As árvores daqui sabem o nome de cada aldeia que pagou. Não dizem.',
        'Os elfos não envelhecem. Os outros envelhecem por eles.',
        'Aqui não se acende fogo. Os mortos, sem fogo, não conseguem ir embora.',
        'Ouçam as parteiras quando cantam. Elas sabem mais do que cantam.'
      ],
      veu: [
        'Nas Marés, toda criança nasce devendo. Ninguém diz isso alto.',
        'O mar daqui é mais velho que as ilhas. Ele lembra de quando era montanha.',
        'Os barqueiros daqui não falam certas palavras em cima da água. Têm razão.',
        'Aqui o estranho come primeiro. É um costume bom, de um tempo melhor.',
        'O véu entre os vivos e os mortos é fino por aqui. Eu sinto o frio do outro lado.'
      ],
      jade: [
        'Os de Cima anotam tudo. Até o frio tem registro.',
        'Aqui os mortos esperam de pé, na fila. Esperar é a coisa mais educada que eles sabem fazer.',
        'Há um trono por aqui que ninguém pode ocupar. Não perguntem por quê; ninguém sabe.',
        'Em Jade, os caminhos fazem curva para enganar os espíritos. Eu ando em linha reta assim mesmo.',
        'A neve daqui não derrete há novecentos invernos. Ela está esperando alguma coisa.'
      ],
      marca: [
        'Brumafunda reza na igreja que estiver mais perto. É o lugar mais honesto do mundo.',
        'Aqui eu sou de casa. A névoa me conhece.',
        'Em Brumafunda os mortos raspam a tampa. Eu sei de cor o som de cada cova.',
        'Os coveiros daqui são os únicos que trabalham para todos os reinos e não pertencem a nenhum.',
        'A Marca é de ninguém, e por isso todo mundo vem morrer aqui.'
      ],
      limiar: [
        'Aqui o chão lembra de outra coisa. Andem com cuidado: ele pode lembrar de vocês também.',
        'Os nomes ficam leves por aqui. Segurem o de vocês com as duas mãos.',
        'Este lugar tem cinco nomes, e nenhum é o verdadeiro.',
        'Cada reino diz que a porta do além é aqui. Os reinos raramente concordam. Desta vez, concordam.',
        'Daqui para a frente, eu conheço menos o caminho. É a primeira vez que eu digo isso.'
      ]
    }
  },

  /* chegadas (motor de ambientes) */
  chegada: {
    reino: {
      ferro: {
        entra: [
          'Ferro. Aqui tudo tem número: as casas, as forcas, as pessoas. Não percam o de vocês.',
          'Bem-vindos à Coisa Jurada. Não prometam nada aqui que não possam cumprir. Aqui, promessa tem dono.',
          'Sintam o cheiro: brasa e ferrugem. É o cheiro da lei de Ferro.',
          'Em {regiao}, os mortos continuam cumprindo o que juraram. Eu já levei alguns desses. Eles reclamam do caminho.',
          'Olhem para o céu daqui. Dizem que é de ferro, rebitado de estrelas. Às vezes um rebite cai.',
          'Ferro não gosta de quem não jura. E eu nunca jurei nada, para ninguém.'
        ],
        volta: [
          'De volta a Ferro. As forcas não mudaram de lugar.',
          'Ferro de novo. Os juízes lembram de quem volta.',
          'Voltamos para onde a palavra pesa. Cuidado com a de vocês.'
        ]
      },
      memoria: {
        entra: [
          'A Casa do Espelho. Aqui vocês se veem o tempo todo. Eu, quase nunca.',
          'Sahrim cobra em lembrança. Guardem as boas num lugar difícil de achar.',
          'Areia, vidro e sal. E por baixo de tudo, os reis que ninguém mais lembra.',
          'Em {regiao}, chorar em público é desperdício. Chorem por dentro, que é de graça.',
          'Os escribas daqui escrevem o passado do mundo. Escrevem muito bem e mentem um pouco.',
          'Cuidado com o calendário daqui. Ele tem menos dias do que devia.'
        ],
        volta: [
          'Sahrim outra vez. Os espelhos já sabem o rosto de vocês.',
          'De volta à terra que esquece de propósito.',
          'O deserto de novo. Ele não esquece quem passou por ele.'
        ]
      },
      vida: {
        entra: [
          'O Império Verdejante. Bonito, não é? Tudo que é bonito assim está bebendo de alguém.',
          'Em {regiao}, as árvores são mais velhas que os reis. E mais famintas.',
          'Reparem nos cabelos brancos das meninas das aldeias. É o preço da beleza daqui.',
          'Não acendam fogo à vista. Aqui fogo é crime, e cinza é heresia.',
          'Os elfos daqui não envelhecem. Quem paga a conta mora nas aldeias da borda.',
          'Ouçam os tambores que ninguém toca. São de uma dança muito antiga.'
        ],
        volta: [
          'Aelvarin de novo. A seiva continua correndo para cima.',
          'De volta à floresta que cobra em anos.',
          'Outra vez o verde. Outra vez as cascas penduradas nas praças.'
        ]
      },
      veu: {
        entra: [
          'As Marés Cinzentas. Aqui o mar cobra, e a imperatriz conta.',
          'Nas ilhas, ninguém reza para quem manda: paga. É um costume que eu respeito, de longe.',
          'Sintam o frio do outro lado. Aqui o véu é fino como pano velho.',
          'Os barqueiros daqui não assobiam. Sabem quem pode ouvir.',
          'Em {regiao}, os sinos não têm badalo. Ninguém quer ouvir o que eles diriam.',
          'Olhem para os barcos velhos. Têm rostos raspados na proa. Ninguém lembra de quem eram.'
        ],
        volta: [
          'O mar outra vez. Ele lembra de vocês; o mar lembra de tudo.',
          'De volta às ilhas. A lua nova não espera.',
          'As Marés de novo. Contem as crianças da praia; vocês vão querer lembrar.'
        ]
      },
      jade: {
        entra: [
          'Acima da neve, os de Cima. Aqui tudo tem papel, selo e espera.',
          'O Céu de Jade. Um reino de mortos educados e vivos que esperam.',
          'Andem em zigue-zague, como os monges. Os espíritos daqui só andam em linha reta.',
          'Em {regiao}, ninguém senta num certo trono. Há mil anos. É a obediência mais longa que eu conheço.',
          'O frio daqui é paciente. Mais paciente que eu, e isso é muito.',
          'Aqui o branco é luto. O Ermo inteiro está de luto, e ninguém lembra por quem.'
        ],
        volta: [
          'A neve outra vez. Os mandarins já anotaram que vocês voltaram.',
          'De volta aos de Cima. As lanternas continuam no beiral.',
          'O Ermo de novo. Os que esperam continuam esperando.'
        ]
      },
      marca: {
        entra: [
          'Brumafunda. Em casa, de certo modo. A névoa me reconhece.',
          'A Marca, onde as quatro estradas se cruzam debaixo da forca. Aqui ninguém manda, e todo mundo cobra.',
          'Ouviram? As unhas na tampa. É o som de Brumafunda à noite.',
          'Brumafunda reza na igreja que estiver mais perto. É a fé mais sensata que eu conheço.'
        ],
        volta: [
          'De volta à névoa. Os coveiros continuam pregando tornozelos.',
          'Brumafunda outra vez. Sempre se volta para cá.',
          'A Marca de novo. Os mortos daqui já me cumprimentam.'
        ]
      },
      limiar: {
        entra: [
          'O centro do mundo. Daqui para a frente, os nomes pesam pouco. Segurem os de vocês.',
          'Cinco reinos dizem que a porta do além é aqui. Pela primeira vez, todos têm razão.',
          'O chão daqui é de antes. Não perguntem antes de quê.',
          'Eu nunca gostei deste lugar. Ele me conhece bem demais.'
        ],
        volta: [
          'O Limiar de novo. Ele não esqueceu vocês.',
          'De volta à ferida. Cuidado onde pisam.',
          'Outra vez aqui. O vento continua cheirando a bronze.'
        ]
      }
    },
    /* saindo de um reino */
    sai: {
      ferro: ['Saímos de Ferro. As marcas no peito ficam lá; as lembranças delas, não.', 'Adeus, Ferro. Ninguém lá vai sentir falta de vocês, e isso é um elogio.', 'Ferro fica para trás. Reparem como os ombros de vocês descem um pouco.'],
      memoria: ['Sahrim fica para trás. Contem se ainda lembram de tudo.', 'Saímos da terra dos espelhos. Agora vocês só se veem uns nos outros.', 'Adeus ao deserto. Ele vai lembrar de vocês por mais tempo do que vocês dele.'],
      vida: ['Saímos do verde. Respirem: aqui o ar não cobra.', 'Aelvarin fica para trás, com as árvores que bebem.', 'Adeus à floresta. Ela já pesou vocês e achou pouco.'],
      veu: ['O mar fica para trás. Ele não se despede; ele espera.', 'Saímos das ilhas. A lua nova vai chegar lá sem vocês.', 'Adeus às Marés. O frio do véu vai junto mais um pouco.'],
      jade: ['Descemos da neve. Os de Cima já riscaram o nome de vocês do livro de hóspedes.', 'O Ermo fica para trás. Os que esperam continuam lá.', 'Adeus aos de Cima. Que o frio não venha atrás.'],
      marca: ['Brumafunda fica para trás. A névoa sempre fica.', 'Saímos da Marca. Agora alguém manda de verdade, e isso não é bom.', 'Adeus à névoa. Ela volta a nos achar, sempre volta.'],
      limiar: ['Saímos do centro do mundo. Os nomes voltam a pesar. Que bom.', 'O Limiar fica para trás. Por enquanto.', 'Adeus à ferida. Ela não fecha, mas espera.']
    },
    /* chegando a um reino cujo trono caiu */
    caiu: {
      ferro: [
        'Ferro sem quem senta. Ouçam: as forjas estão mais quietas. O céu daqui também.',
        'O céu de Ferro está diferente. Mais baixo. Mais rachado. Eu acho bonito.',
        'Ninguém em Ferro sabe ainda o que perdeu. Vão saber devagar.'
      ],
      memoria: [
        'Sahrim sem o Sem Rosto. Os espelhos estão cansados, dá para ver.',
        'O sol daqui parece menor. Ou talvez seja só a minha vontade.',
        'O deserto lembra de tudo agora, de uma vez. Ele está tonto.'
      ],
      vida: [
        'O verde sem quem bebia. As árvores estão com sede pela primeira vez em séculos.',
        'A copa daqui balança sem vento. Coisas caíram lá de cima.',
        'Os avós das aldeias estão de cabelo branco porque são avós. É o melhor som do mundo, isso.'
      ],
      veu: [
        'As Marés sem a afogada. O véu está rasgado, e o frio do outro lado entra pelas frestas.',
        'O céu daqui tem rachaduras, como gelo velho. Eu gosto de olhar para elas.',
        'Nenhuma criança foi entregue ao mar na última lua nova. O mar ainda não sabe o que fazer.'
      ]
    },
    /* os estratos de um lugar */
    estrato: {
      ceu: [
        'Olhem bem para o céu. Ele está posto em cima de alguma coisa. Tudo está.',
        'O céu daqui parece firme. Os céus sempre parecem.',
        'Há quem more lá em cima e nunca olhe para baixo. Eu olhei, um dia. Foi o meu erro.',
        'Repararam que nenhuma estrela daqui pisca para os mortos?'
      ],
      alto: [
        'Daqui de cima, tudo parece pequeno. Os reis vivem assim, e é por isso que erram.',
        'Os lugares altos são bons para ver e ruins para cair.',
        'Do alto se vê longe. O que se vê de longe quase nunca é o que importa.',
        'Cuidado com a beirada. Eu sei uma coisa ou outra sobre cair.'
      ],
      interior: [
        'Dentro das casas as pessoas contam a verdade, quando acham que ninguém ouve.',
        'Lugar fechado guarda cheiro de quem morou. Este guarda muitos.',
        'Entrem devagar. As portas daqui lembram de quem passa.',
        'Aqui dentro faz frio de casa velha. Eu gosto de casa velha.'
      ],
      subsolo: [
        'Embaixo. É sempre embaixo que se guarda o que não se quer ver.',
        'O chão tem camadas, como gente. As de baixo sabem mais.',
        'Cheira a terra mexida. Alguém enterrou alguma coisa e voltou para conferir.',
        'Aqui embaixo eu enxergo melhor que vocês. Não me perguntem por quê.'
      ],
      abismo: [
        'Mais fundo do que isso, só o que não se desenha. Fiquem perto da lanterna.',
        'O fundo do mundo é quente. Ninguém esperava que fosse quente, não é?',
        'Aqui embaixo, o silêncio tem peso. Respeitem.',
        'Eu conheço lugares assim. Eu conheço lugares muito mais fundos que este.'
      ]
    },
    /* as cidades secretas do Mundo de Baixo (REINOS_BAIXO.cidades) */
    cidade: {
      antro: ['O Antro. Aqui embaixo de Ferro moram os que arrancaram a marca do peito. São os únicos livres de Ferro, e moram num buraco.', 'Debaixo da lei de Ferro há outra lei, feita pelos que fugiram da primeira. É mais justa e mais cruel.', 'Os Desmarcados. Cuidado: quem não tem fiador não confia em ninguém.'],
      natrao: ['Natrão, a cidade dos embalsamadores. Aqui os mortos são bem cuidados. Os vivos, nem tanto.', 'Sal, faca de sílex e paciência. Aqui se prepara o corpo para uma viagem que ninguém mais faz.', 'Os de Natrão sabem cuidar de quem morreu. Eu gosto deles.'],
      kundavar: ['Kundavar. A cidade das raízes e dos anelados. Não pisem nas raízes: elas sentem.', 'Aqui embaixo do verde, o que bebe é mais velho do que o que é bebido.', 'Cheira a seiva escura. Aqui se vende o que lá em cima se rouba.'],
      catabase: ['Catábase, a cidade das grutas. Aqui o mar canta pelas pedras.', 'Os daqui descem para não ter medo do fundo. Funciona, às vezes.', 'Ouçam as harpias cantando com a voz de quem afogaram. Não respondam.'],
      lanterna: ['Lanterna Funda, o mercado dos fantasmas. Aqui ninguém estranha a minha lanterna.', 'Os mortos de Jade fazem comércio aqui embaixo. São melhores negociantes que os vivos.', 'Muitas lanternas aqui. Nenhuma como a minha.'],
      cova: ['A Cova dos Mil Pregos. Aqui se tira prego de tornozelo de defunto. É um ofício como outro qualquer.', 'Debaixo de Brumafunda tem mais mortos do que em cima. E mais pregos.', 'Os Despregadores. Gente que vende o que sobra dos mortos. Às vezes vende o que sobra dos vivos.'],
      semdata: ['Sem-Data. Não digam o nome de vocês aqui. A cidade guarda quem diz.', 'Uma cidade de antes, de cabeça para baixo. Eu já andei por ruas assim. Muito tempo atrás.', 'Aqui ninguém lembra de comer. Lembrem vocês, por favor.']
    },
    /* lugares da superfície, pelo tipo */
    tipo: {
      capital: ['Uma capital. Muita gente, muita lei, muito medo bem arrumado.', 'Nas capitais se decide quem morre nas aldeias. É bom ver de perto.', 'Cidade grande, cova rasa. É sempre assim.'],
      cidade: ['Cidade. Gente demais para pouca cova.', 'Nas cidades os mortos andam mais. Ninguém repara neles na multidão.', 'Fiquem juntos. Cidade separa gente com uma facilidade que assusta.'],
      vila: ['Uma vila. Aqui todo mundo sabe o nome de todo mundo, inclusive dos mortos.', 'Vila pequena, segredo grande. Sempre.', 'Reparem no cemitério daqui antes da igreja. Conta mais.', 'Gente de vila desconfia de forasteiro. Fazem bem.'],
      porto: ['Porto. Aqui chega de tudo, e quase nada presta.', 'Nos portos, o mar deixa o que não quer. Às vezes é gente.', 'Cheiro de sal e de corda molhada. Os barqueiros daqui sabem coisas.'],
      templo: ['Um templo. Eu fico aqui fora, se não se importam. Gosto da vista.', 'Casa de reza. Vocês entram; eu espero na porta. Sempre esperei na porta.', 'Os templos daqui são bonitos. Bonitos como dentes.'],
      masmorra: ['Um lugar fundo e mau. Os que entram aqui com pressa não saem.', 'Cheira a coisa velha que alguém trancou de propósito.', 'Fiquem perto da luz. Eu não posso lutar, mas posso iluminar.'],
      ruina: ['Ruína. Alguém morou aqui e foi embora, ou não foi.', 'As pedras daqui lembram de outra forma. Pedra tem memória longa.', 'Tudo que está de pé um dia vira isto. Que consolo, não é?'],
      marco: ['Um marco na estrada. Os vivos contam distâncias; os mortos contam outra coisa.', 'Lugar de passagem. Eu gosto dos lugares de passagem.', 'Há lugares que existem só para que se passe por eles. Eu sou um pouco assim.'],
      fortaleza: ['Muralha alta. Quanto mais alta a muralha, maior o medo de quem está dentro.', 'Fortaleza. Aqui o mundo é dividido em dois: os que guardam e os que são guardados.', 'Soldados. Obedecem porque obedecer dá comida. Não os odeiem por isso.'],
      palacio: ['Um palácio. Muito ouro e nenhuma janela que dê para o povo.', 'Os palácios daqui foram erguidos em cima de alguma coisa. Sempre em cima de alguma coisa.', 'Quem mora aqui nunca dorme bem. É a única justiça que eu conheço.']
    },
    /* lugares com fala própria, na primeira visita */
    lugar: {
      vau_lapides: ['Vau-das-Lápides. Foi aqui que eu levei os meus primeiros mortos, há tanto tempo. A névoa é a mesma.'],
      abadia_ilvane: ['A Abadia da Morte Una. As mulheres daqui ajudam a morrer direito. Eu respeito quem faz o meu antigo ofício.', 'Uma casa de quem cuida dos que vão. Eu fico na porta; não quero assustar os doentes.'],
      moinho_corvos: ['O moinho que gira sem vento. Eu nunca gostei de coisa que se mexe sem motivo.'],
      encruzilhada: ['A forca de quatro braços. Um braço para cada império. Os quatro concordam em pouca coisa, mas nisso concordam.'],
      m2_turfeira: ['A Turfeira do Santo. Dizem que o morto que tiraram daqui morreu direito e nunca levantou. Eu queria ter conhecido.'],
      monte_juramento: ['O Monte Juramento, talhado como coluna. Tudo em Ferro se apoia nele. Olhem bem; montanhas também cansam.'],
      tumulos_sal: ['Os Túmulos de Sal. Reis que ninguém mais lembra, salgados para durar. Duraram. Ninguém lembra mesmo assim.'],
      clareira_dizimo: ['A Clareira do Dízimo. Olhem os cabelos das crianças. Depois olhem para os elfos. Depois decidam o que sentem.'],
      palacio_afogado: ['O Palácio Afogado, de coral negro, em cima de um monte afundado. Embaixo dele havia outra casa, muito mais velha.'],
      porto_ossos: ['O Porto dos Ossos. Aqui se embarca para as ilhas e se desembarca do que se fez nelas.'],
      ultimo_fogo: ['Último Fogo. A brasa daqui é a única coisa quente do Ermo. Cuidem dela como se cuida de um velho.'],
      m2_mirante_aurora: ['O Mirante. Os que estão sentados em anel esperam alguém que subiu e não voltou. Eu entendo a espera deles.'],
      oasis_vazios: ['O Oásis dos Vazios. Gente que pagou lembrança demais. Sejam gentis: eles não sabem que estão tristes.'],
      cratera: ['A Cratera. É aqui que o mundo tem a ferida mais funda. Não olhem muito tempo para o fundo.'],
      torre_sino: ['A Torre do Último Sino, feita de ossos. Cada degrau já foi alguém. Subam com respeito.'],
      ser_pulpito: ['O Púlpito de Vidro. As espirais na areia foram queimadas por alguma coisa enorme que se arrasta. Eu não gosto deste lugar. Ele cheira a casa.']
    }
  }
});
