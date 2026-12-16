/* Crônicas de Vaelmor — a Guia, banco de falas (parte 3): memória do que o grupo fez, combate, mesa, as falas de
   depois da revelação (pos.*) e o fim dela (queda, juizo, fim). Só dados, como js/guia_2.js.
   memoria e pos.memoria: { se (DSL do motor), x (condições daqui, ver GUIA.condX), onde: [...], t }.
   As listas pos.*, queda, juizo e fim só aparecem depois da revelação (ou no fim); as outras valem sempre. */
'use strict';

if (typeof GUIA !== 'undefined') GUIA.falas({
  /* o que ela lembra do que vocês fizeram (antes da revelação: nada do segredo) */
  memoria: [
    { se: { imp: 'ferro', v: 'morto' }, onde: ['chegada', 'aparte', 'conselho'], t: 'O trono de Ferro está vazio. Vocês ouviram como o céu rangeu naquela noite? Eu ouvi.' },
    { se: { imp: 'vida', v: 'morto' }, onde: ['chegada', 'aparte', 'conselho'], t: 'A que bebia os anos dos outros não bebe mais. As árvores ainda não entenderam.' },
    { se: { imp: 'memoria', v: 'morto' }, onde: ['chegada', 'aparte', 'conselho'], t: 'O Sem Rosto se foi, e as lembranças voltaram para quem não as queria mais. Justiça é uma coisa desajeitada.' },
    { se: { imp: 'veu', v: 'morto' }, onde: ['chegada', 'aparte', 'conselho'], t: 'A Afogada está morta. Eu nunca a vi fora da água, e agora nunca vou ver. Não vou chorar.' },
    { se: { imp: 'ferro', v: 'coroado' }, onde: ['chegada', 'aparte', 'mesa'], t: 'Um de vocês carrega Ferro nas costas agora. Eu reparo como anda: um pouco mais devagar.' },
    { se: { imp: 'vida', v: 'coroado' }, onde: ['chegada', 'aparte', 'mesa'], t: 'Um de vocês tem cheiro de seiva desde aquele dia. Eu não comento. Já comentei.' },
    { se: { imp: 'memoria', v: 'coroado' }, onde: ['chegada', 'aparte', 'mesa'], t: 'Um de vocês deu o rosto ao Espelho. Eu olho para ele e vejo vocês todos refletidos. Não é confortável.' },
    { se: { imp: 'veu', v: 'coroado' }, onde: ['chegada', 'aparte', 'mesa'], t: 'Um de vocês segura o Véu agora. Sentem o frio nos dedos? É o frio dos que estão do outro lado.' },
    { se: { imp: 'ferro', v: 'reformado' }, onde: ['chegada', 'aparte'], t: 'Ferro mudou de lei. Eu duvido que mude de alma, mas é um começo. Começos enganam.' },
    { se: { imp: 'vida', v: 'reformado' }, onde: ['chegada', 'aparte'], t: 'Sem Dízimo, os elfos vão envelhecer. Vou ficar olhando, se me permitem.' },
    { se: { imp: 'memoria', v: 'reformado' }, onde: ['chegada', 'aparte'], t: 'Sahrim devolveu lembranças. Agora o deserto chora em público. Eu gosto do barulho.' },
    { se: { imp: 'veu', v: 'reformado' }, onde: ['chegada', 'aparte'], t: 'Sem Tributo nas ilhas. As mães contam os filhos de manhã e erram a conta para cima. É bom.' },
    { se: { imp: 'ferro', v: 'aliado' }, onde: ['aparte', 'conselho'], t: 'Vocês apertaram a mão de Ferro. Eu ainda sinto a brasa nessa mão.' },
    { se: { imp: 'vida', v: 'aliado' }, onde: ['aparte', 'conselho'], t: 'Aliados da Seiva. Bebam com cuidado o que lhes oferecerem.' },
    { se: { imp: 'memoria', v: 'aliado' }, onde: ['aparte', 'conselho'], t: 'O Sem Rosto lembra de vocês com carinho. Isso me preocupa mais do que se fosse ódio.' },
    { se: { imp: 'veu', v: 'aliado' }, onde: ['aparte', 'conselho'], t: 'Vocês fizeram acordo com quem amarra crianças em pedra. Eu não esqueço. Eu não esqueço nada.' },
    { se: { pilaresCaidos: 2 }, onde: ['chegada', 'aparte', 'mesa'], t: 'Dois tronos no chão. O mundo está mais leve, não acham? Mais solto.' },
    { se: { pilaresCaidos: 3 }, onde: ['chegada', 'aparte', 'mesa', 'conselho'], t: 'Três. Falta pouco para alguma coisa. Eu não sei dizer o quê. Sei dizer que eu espero.' },
    { se: { aspectosResolvidos: 3 }, onde: ['aparte', 'chegada'], t: 'Vocês já enfrentaram muitos dos que não morrem. Eu reparo que eles agora olham para vocês antes de olhar para mim.' },
    { se: { aspecto: 'desalento', v: 'destruido' }, onde: ['chegada', 'aparte'], t: 'O menino cinzento não está mais na névoa. A névoa ficou só névoa. Eu sinto falta do silêncio dele, um pouco.' },
    { se: { aspecto: 'esquecimento', v: 'destruido' }, onde: ['aparte', 'mesa'], t: 'O que fazia tudo sumir sumiu também. Que ironia boa.' },
    { se: { flag: 'traicao_corvin' }, onde: ['aparte', 'conselho', 'mesa'], t: 'O sineiro gentil. Eu nunca disse nada, porque ninguém me perguntou. Agora vocês sabem por que eu nunca aceitei o mingau dele.' },
    { se: { flag: 'h_teodric_morto' }, onde: ['aparte', 'chegada'], t: 'O Inquisidor nunca mentiu para quem queimou. Eu o levei até a beira, naquela manhã. Ele não reclamou do caminho.' },
    { se: { flag: 'h_ilvane_morta' }, onde: ['aparte', 'chegada', 'mesa'], t: 'Ilvane, a do cabelo branco, fazia o meu antigo ofício, à moda dela. Eu queria ter conversado mais com ela.' },
    { se: { flag: 'h_abadia_queimada' }, onde: ['chegada', 'aparte'], t: 'A Abadia queimou com os doentes do lado de fora. Até quem queima tem um resto de modos.' },
    { se: { flag: 'adaga_obtida' }, onde: ['aparte', 'mesa'], t: 'Vocês carregam uma lâmina de coral negro. Eu não olho para ela. Ela não olha para mim.' },
    { se: { flag: 'ato3' }, onde: ['chegada', 'aparte', 'mesa'], t: 'O centro do mundo se abriu. Eu sabia que um dia ia se abrir. Eu não sabia que ia ser com vocês.' },
    { se: { sino: 5 }, onde: ['chegada', 'aparte'], t: 'Os sinos tocam onde não há sinos. O mundo está contando os próprios dobres.' },
    { se: { flag: 'mr_tito_morto' }, onde: ['aparte', 'chegada', 'mesa'], t: 'O pescador risonho morreu na forca dos quatro braços, sem pedir nada a ninguém lá em cima. Isso me incomoda, e eu não sei por quê.' },
    { se: { flag: 'mr_anselmo_morto' }, onde: ['aparte', 'chegada', 'mesa'], t: 'O carrasco que fazia berços. Morreu sem mentir, como queria. Os lobos não ligam para isso, mas eu ligo.' },
    { se: { flag: 'mr_jamila_morto' }, onde: ['aparte', 'chegada', 'mesa'], t: 'A copista das mangas bordadas. Carregava nomes alheios. Alguém devia carregar o dela agora.' },
    { se: { flag: 'mr_avela_morto' }, onde: ['aparte', 'chegada', 'mesa'], t: 'A parteira que cantava a cantiga com buraco. Eu ouvia de longe. Não vou ouvir mais.' },
    { se: { flag: 'mr_estevao_morto' }, onde: ['aparte', 'chegada', 'mesa'], t: 'O canteiro das pedras furadas foi para o mar no lugar de uma criança. O mar não sabe o que fazer com gente assim.' },
    { se: { flag: 'mr_hualin_morto' }, onde: ['aparte', 'chegada', 'mesa'], t: 'A escrivã de óculos espera de pé, entre os mortos. Ela odiaria a fila. Corrigiria a gramática da fila.' },
    { se: { ou: [{ flag: 'mr_tito_salvo' }, { flag: 'mr_jamila_salvo' }, { flag: 'mr_anselmo_resgatado' }] }, onde: ['aparte', 'mesa'], t: 'Vocês tiraram alguém da morte que já estava marcada. Isso custa caro. Eu vi o que custou.' },
    { x: 'morto', onde: ['aparte', 'chegada', 'mesa'], t: 'Eu levei um de vocês até a beira, quando foi a hora. Era o meu ofício. Não pensem que foi fácil.' },
    { x: 'trevas', onde: ['aparte', 'conselho'], t: 'Um de vocês está ficando escuro por dentro. Eu reconheço o tom. Não digo isso como crítica.' },
    { x: 'sombra', onde: ['aparte', 'mesa'], t: 'A sombra que vocês me emprestaram está bem guardada. Às vezes ela se mexe quando quem a deu sonha.' },
    { x: 'sozinho', onde: ['aparte', 'chegada'], t: 'Sozinh{lider.o} por aqui, {lider}. Não tem problema. Eu também andei muito tempo sozinha.' },
    { se: { cont: ['guia_desconfia', '>=', 1] }, onde: ['aparte', 'mesa'], t: 'Vocês ainda desconfiam de mim. Ótimo. Continuem.' },
    { se: { rep: ['igreja', '>=', 3] }, onde: ['chegada', 'aparte'], t: 'As da Morte Una gostam de vocês. Elas sabem reconhecer quem respeita os que vão.' },
    { se: { rep: ['povo', '>=', 4] }, onde: ['chegada', 'aparte'], t: 'O povo das estradas fala de vocês. Bem, na maior parte. Eu ouço o que dizem nas covas.' },
    { se: { rep: ['povo', '<=', -3] }, onde: ['chegada', 'aparte'], t: 'As aldeias fecham a porta quando vocês passam. Os mortos também fazem isso, às vezes.' },
    { se: { dia: 120 }, onde: ['aparte', 'mesa'], t: 'Faz muito tempo que andamos juntos. Para os vivos, muito tempo. Para mim, um instante bom.' }
  ],

  /* combate: frases curtas no log */
  combate: {
    quem: ['de longe', 'à beira da luta', 'sem se mexer', 'baixinho', 'de lanterna erguida', 'atrás de vocês', 'sem pressa nenhuma', 'quase para si'],
    inicio: [
      'Respirem antes. Os vivos esquecem de respirar.',
      'Eu fico aqui. Não esperem nada de mim além de luz.',
      'Olhem bem para o que vem. Quase sempre foi gente, um dia.',
      'Que seja rápido. As lutas lentas apodrecem.',
      'Lembrem de quem vocês são quando acabar.',
      'Ninguém aqui precisa morrer hoje. Mas alguém vai querer.',
      'Eu não seguro espada. Vocês seguram. Segurem direito.',
      'Vão. Eu ilumino.'
    ],
    mortos: [
      'Esses eram de alguém. Deitem com respeito.',
      'Os mortos que andam não têm raiva. Têm costume.',
      'Eu conheço a fila deles. Não os deixem entrar na de vocês.',
      'Coitados. Ninguém veio buscá-los.',
      'Quando caírem, que fiquem. É tudo o que eles querem, no fundo.',
      'Pés, depois mãos. Os coveiros sabem a ordem.'
    ],
    gente: [
      'Gente viva. É sempre pior que os mortos.',
      'Eles também têm mãe. Não que isso mude alguma coisa agora.',
      'Quem obedece também sangra.',
      'Lembrem do rosto deles. Alguém vai perguntar.',
      'Vivo luta com medo. Usem isso, ou tenham pena disso.'
    ],
    fera: [
      'Bicho com fome não tem culpa. Mas morde.',
      'Isso é fome com dentes, nada mais.',
      'Os bichos daqui comeram coisa ruim. Dá para ver nos olhos.',
      'Fera não odeia. É quase um descanso lutar com quem não odeia.'
    ],
    chefe: [
      'Esse é grande. Os grandes caem com mais barulho.',
      'Não olhem para o tamanho. Olhem para onde ele protege.',
      'Já vi coisas maiores caírem. Já vi coisas maiores caírem por muito menos.',
      'Ele está com medo também. Os grandes sempre estão.',
      'Vale a pena? Agora é tarde para perguntar.'
    ],
    aspecto: [
      'Isso é um pedaço de morte que aprendeu a querer. Cuidado com o que ele quer de vocês.',
      'Ele está com fome do jeito dele de morrer. Não deem a ele.',
      'Eu conheço esse tipo de fome. Não a deixem entrar.',
      'Um pedaço só, e já é tudo isso. Imaginem inteiro.',
      'Ele sabe meu nome. Eu não vou dizer o dele.'
    ],
    imperador: [
      'Olhem para quem senta lá em cima. Ele sangra como os outros.',
      'Trezentos anos de cobrança. Cobrem de volta.',
      'Coroa não segura golpe. Nunca segurou.',
      'Ele tem medo de cair. Tem toda razão.',
      'Ouçam o céu. Ele também está prestando atenção.',
      'É só um homem, ou uma mulher, em cima de uma coisa muito grande.'
    ],
    rodada: [
      'Ainda estão de pé. É o que importa.',
      'Não deixem o mais fraco sozinho.',
      'O sangue não é de vocês todo. Ainda não.',
      'Eu já vi lutas piores. Poucas.',
      'Mais uma. Sempre falta mais uma.',
      'A lanterna não treme. Vocês também não deviam.',
      'Lembrem de respirar. Eu insisto.',
      'Isso vai acabar. Tudo acaba.',
      'Quem cansa primeiro perde. Não sejam vocês.',
      'Eu continuo aqui.',
      'Não olhem para mim. Olhem para a frente.',
      'Há um jeito de terminar isso. Vocês vão achar.'
    ],
    ferido: [
      'Um de vocês caiu. Levantem quem caiu. Os mortos não podem; vocês podem.',
      'Ainda não é a hora. Eu saberia.',
      'Eu estou olhando para quem caiu. Ainda não é a minha vez de pegar na mão.',
      'Segurem quem está no chão. A estrada precisa de todos.',
      'Não vou buscar ninguém hoje. Não deixem que eu precise.',
      'Respire, quem caiu. Respire, que eu estou ouvindo.'
    ]
  },

  /* mesa: quando chamam pelo nome */
  mesa: {
    chamada: [
      'Estou aqui. Sempre um pouco ao lado.',
      'Chamaram? Eu ouço. Os mortos têm ouvido bom e paciência ruim.',
      'Pois não, {vivos}.',
      'Diga. Eu não tenho pressa nenhuma.',
      'Eu escuto melhor do que falo. Mas falo, se quiserem.',
      'Sim. Estou aqui desde antes de vocês chamarem.',
      'Ninguém me chamava pelo que eu faço há muito tempo. Obrigada por isso.',
      'Estou ouvindo. A lanterna também.',
      'Hum? Eu estava olhando o caminho. Ele continua lá.',
      'Fale. Se for coisa que eu não posso dizer, eu aviso.',
      'Em {lugar}? Sim, eu conheço. Conheço quase tudo daqui.',
      'Os vivos me chamam quando estão com medo ou quando estão entediados. Qual dos dois?'
    ],
    quem: [
      'Uma morta de lanterna. Acompanhadeira, quando havia esse ofício.',
      'Alguém que conhece o caminho. É o que importa, não é?',
      'Eu levava os finados pela mão até a beira. Agora levo vocês, que é parecido.',
      'Uma velha. Muito velha. Velha demais para ter uma resposta curta.',
      'Há coisas que eu não posso dizer. Quem eu sou, inteira, é uma delas.',
      'Sou a que fica ao lado. Sempre fui.'
    ],
    nome: [
      'Eu disse: Irma. Um nome comum. Me chamem de Guia, que é mais honesto.',
      'Nome a gente deixa na cova com os sapatos. Eu deixei o meu meio enterrado.',
      'Irma. Desses nomes que se repetem em toda vila. Falta alguma coisa nele, mas não sei mais o quê.',
      'Guia basta. Nome demais pesa.'
    ],
    divino: [
      'Pergunte aos templos. Eles adoram responder pelos de cima.',
      'Rezar eu não rezo. Já pedi demais a quem não ouvia.',
      'Os de cima andam surdos. Não é culpa de vocês.',
      'Há coisas que eu não posso dizer, e quase todas moram num templo.',
      'Cada reino tem os seus. Nenhum me agradou muito.',
      'Os deuses daqui comem bem. Sempre comeram.'
    ],
    conselho: [
      'Façam o que vocês aguentem lembrar.',
      'Comam, durmam, e depois decidam. Nessa ordem.',
      'Não confiem em quem pede para guardar as coisas de vocês. Nem em mim.',
      'O caminho mais curto quase sempre passa por dentro de alguém.',
      'Perguntem a quem vai pagar o preço. Quase nunca são vocês.',
      'Quando estiverem numa escolha de verdade, me perguntem lá. Aqui, eu só tenho conversa.'
    ],
    caminho: [
      'Em {lugar}, todas as estradas saem para algum lugar pior. Escolham o pior que vocês querem conhecer.',
      'Para onde quiserem. Eu conheço o caminho de quase todas as estradas.',
      'O mapa mostra estradas. Não mostra o que espera nelas. Eu mostro um pouco.',
      'Sigam os coveiros, ou os corvos. Os dois sabem onde tem trabalho.',
      'Há lugares que eu quero ver de novo. Não digo quais; vocês vão chegar neles.',
      'Para o centro, um dia. Todo caminho aqui acaba no centro.'
    ],
    lanterna: [
      'Luz velha. Não pesa nas coisas.',
      'É de cobre. O vidro é mais velho que o cobre, e a chama é mais velha que os dois.',
      'Não, não apaga com vento. Quase nunca.',
      'Ela ilumina o que já passou. O que já passou não faz sombra.',
      'Eu apararia o pavio com mais frequência, se tivesse dedos menos frios.'
    ],
    sombra: [
      'Os mortos de lanterna não têm sombra. A nossa fica na cova.',
      'Sombra é peso. Eu perdi o meu faz tempo.',
      'Reparou, foi? Pouca gente repara.',
      'Se um dia eu tiver sombra de novo, vocês vão saber que alguma coisa mudou.'
    ],
    pes: [
      'Morto não suja. Sapato de morto vale dinheiro, então os coveiros ficaram com os meus.',
      'Eu ando descalça desde sempre. A lama não me toca.',
      'Os pés dos vivos fazem um barulho enorme. Os meus, nenhum.'
    ],
    morte: [
      'A morte deste mundo está quebrada. Eu sei, eu trabalhava com ela.',
      'Morrer devia ser simples: alguém vinha, pegava a mão, levava. Hoje ninguém vem.',
      'Não tenham medo de morrer. Tenham medo de não terminar de morrer.',
      'Os mortos daqui raspam a tampa. Eu sei o som de cada cova de Brumafunda.',
      'Quando for a hora de um de vocês, eu estou lá. É uma promessa, e eu quase nunca prometo.'
    ],
    medo: [
      'Medo é bom. Medo mantém vivo.',
      'Eu também tive medo, uma vez. Passou. Tudo passa.',
      'Fiquem perto da luz. Não resolve nada, mas ajuda.',
      'Quem não tem medo aqui já morreu e não percebeu.',
      'Respirem. Os vivos respiram pouco quando estão com medo.'
    ],
    idade: [
      'Velha o bastante para não contar.',
      'Mais velha que este calendário. Mais nova que outras coisas.',
      'Os anos não cabem na conta. Eu parei de contar quando parei de ter aniversário.'
    ],
    riso: [
      'Riam. Os mortos gostam do som.',
      'Eu acho graça também. Só não lembro mais como se faz o barulho.',
      'Boa. Os coveiros vão contar essa.'
    ],
    saudacao: [
      'Bom dia, ou boa noite. Para mim tanto faz.',
      'Olá, {vivos}.',
      'Saudações. Eu estava aqui o tempo todo.',
      'Boa hora para conversar. Todas são, para mim.'
    ],
    obrigado: [
      'Não há de quê. É o meu ofício.',
      'Agradeçam aos mortos que me mandaram. Eu só cumpro.',
      'Faz tempo que alguém me agradece. É estranho e é bom.',
      'Guardem o obrigado. Talvez vocês queiram de volta, um dia.'
    ],
    insulto: [
      'Pode ser. Já me chamaram de coisa pior, em línguas que vocês não conhecem.',
      'Está bem. Eu fico um pouco mais atrás, então.',
      'Desconfiar de mim é saudável. Xingar é só barulho.',
      'Eu vou continuar aqui de qualquer jeito. A estrada é de todos.',
      'Os vivos ficam bravos com quem diz a verdade. Ou com quem não diz. Escolham.'
    ],
    combate: [
      'Agora não, {vivos}. Agora, a espada.',
      'Lutem. Conversamos depois, se houver depois.',
      'Eu ilumino. Vocês acertam.',
      'Olhem para a frente, não para mim.'
    ]
  },

  /* ============================== DEPOIS DA REVELAÇÃO ============================== */
  pos: {
    gesto: [
      'Ela ergue a lanterna, e a sombra enorme se mexe no chão junto com ela.',
      'Ela fala com a voz de sempre, e por baixo da voz há outra, mais funda.',
      'Ela olha para vocês com os olhos fundos como poço.',
      'Ela sorri, agora com os dois lados da boca.',
      'Ela apara o pavio com a tesoura de Temna, sem esconder mais nada.',
      'Ela fica ao lado, como sempre, mas agora vocês sabem de quê.'
    ],
    fecho: [
      'Eu não escolho por vocês. Nunca escolhi. Agora vocês sabem por quê: eu não precisava.',
      'Agora que sabem quem fala, pesem o conselho de novo.',
      'Vocês escolhem. Eu só quero ver o fim.',
      'Desconfiem de mim. Já era hora.',
      'O que eu quero vocês sabem. O que vocês querem é com vocês.',
      'Eu digo o que vejo, e o que vejo é sempre um pouco do que eu quero.',
      'Decidam. Eu esperei mil anos; espero mais um pouco.',
      'Não me perguntem se é bom conselho. Perguntem de quem é.'
    ],
    puxa: {
      imp_morto: ['Vocês já sabem o que eu acho de tronos de pé.', 'Cada trono que cai é um irmão meu a menos lá em cima. Eu não finjo mais que não gosto.'],
      imp_outro: ['Um trono remendado segura o céu de um irmão meu. Eu não vou fingir que não me importo.', 'Coroa nova em cabeça velha. Meu irmão lá em cima agradece.'],
      asp_acolhido: ['Escuridão por dentro? Eu morei dentro dela. Dá para morar.'],
      cruel: ['Eu nunca julguei crueldade. Fui criada no fundo dela.'],
      fogo: ['Templo dos meus irmãos queimando. Não esperem que eu chore.'],
      rezar: ['Rezar para os meus irmãos. Eles nunca me ouviram; por que ouviriam vocês?']
    },
    aparte: [
      'Agora eu posso dizer o que penso, e o que eu penso é que o meu pai ainda está embaixo de tudo.',
      'Os meus irmãos me rasparam das paredes. Eu não raspo ninguém; eu espero que caiam.',
      'É estranho ser vista. Eu estava acostumada a ficar ao lado.',
      'Vocês me olham diferente agora. Fazem bem.',
      'Eu ainda conheço o caminho. Isso não mudou.',
      'A tesoura no meu cinto cortou um fio que não era meu, uma vez. Eu ainda não sei se me arrependo.',
      'O nome inteiro pesa na boca. Eu não estou acostumada.',
      'Há coisas que eu ainda não posso dizer. Poucas, agora.',
      'Eu caí primeiro. Por isso sei onde cada um vai cair.',
      'Os vivos perdoam fácil e esquecem difícil. Os deuses, o contrário.'
    ],
    chegada: [
      'Aqui também havia um lugar para mim, numa parede. Raspado, como todos.',
      'Os templos daqui não me deixam mais entrar nem com sombra emprestada. Melhor assim.',
      'Os de {regiao} rezam para os meus irmãos. Eu olho para eles e tenho pena, um pouco.',
      'Este lugar parece outro, agora que vocês sabem quem anda com vocês.',
      'Eu passei por aqui sozinha, há séculos, e ninguém me viu. Agora vocês veem.',
      'Os mortos daqui me cumprimentam de outro jeito. Eles sempre souberam.',
      'Não se preocupem: eu não vou pedir nada a ninguém aqui.',
      'Eu reconheço o cheiro do céu daqui. É o cheiro de um irmão.'
    ],
    combate: [
      'Eu não luto. Nem agora.',
      'Bonito. Os vivos lutam como quem tem pressa de existir.',
      'Isso aí é obra de algum irmão meu. Acabem com ela.',
      'Não me olhem: eu continuo sem espada.',
      'Vão. O fim está mais perto a cada golpe.',
      'Eu já vi essa luta antes, de baixo.'
    ],
    serafim: [
      'Pai. Olhe para mim, ao menos uma vez.',
      'Ele não me vê. Nunca viu.',
      'Ele canta para si mesmo. Sempre cantou.',
      'Acertem onde ele olha. Não, eu não disse nada.',
      'Os olhos dele estão cheios de vocês. Nenhum deles está cheio de mim.',
      'Eu esperei tanto por isso que não sei mais o que sentir.',
      'Ele vai cair. Eu sei como é. Eu caí primeiro.',
      'Não ajoelhem. Eu ajoelhei, uma vez. Veja onde eu estou.'
    ],
    memoria: [
      { se: { flag: 'guia_pacto' }, onde: ['aparte', 'mesa', 'conselho'], t: 'Vocês me prometeram um lugar. Eu lembro. Eu não esqueço promessa.' },
      { se: { flag: 'guia_mao' }, onde: ['aparte', 'mesa'], t: 'A minha mão ainda está fria onde vocês seguraram. É um frio diferente.' },
      { se: { flag: 'guia_nomeada' }, onde: ['aparte', 'mesa', 'conselho'], t: 'Vocês me chamaram pelo nome inteiro. Agora eu não consigo mais calar quando devia. É um castigo bonito.' },
      { se: { flag: 'guia_lanterna_apagada' }, onde: ['aparte', 'mesa', 'chegada'], t: 'Andar no escuro com vocês. Eu já andei no escuro muito tempo, mas nunca acompanhada.' },
      { se: { flag: 'guia_junto' }, onde: ['aparte', 'chegada'], t: 'Sem promessa nenhuma. É o melhor jeito de andar ao lado de alguém.' },
      { se: { pilaresCaidos: 4 }, onde: ['aparte', 'chegada', 'mesa'], t: 'Quatro tronos no chão. Quatro irmãos caindo. Eu vi todos passarem.' }
    ],
    mesa: {
      chamada: [
        'Ainda estou aqui. Ao lado, como sempre.',
        'Diga, {vivos}. Agora eu posso responder quase tudo.',
        'Chamaram a Guia ou a outra? Somos a mesma, mas a outra cansa mais.',
        'Pode me chamar pelo nome que quiser. Os dois são meus.',
        'Eu escuto. Sempre escutei. Agora vocês sabem quem escuta.',
        'Não, eu não vou fugir. Eu nunca fugi de nada. Eu caí, que é outra coisa.'
      ],
      quem: [
        'A mais velha. A que ficava ao lado. Vocês já sabem.',
        'A irmã que eles rasparam das paredes. Irma, sem o traço. Irmã, com ele.',
        'A primeira coisa que o meu pai enterrou.'
      ],
      divino: [
        'Os deuses dos reinos são os meus irmãos. Rezem se quiserem; eu sei o que eles fazem com as rezas.',
        'Deus nenhum deste mundo vai salvar vocês. Eu sou de lá. Eu sei.',
        'Os meus irmãos são bonitos. Foram feitos assim de propósito.'
      ],
      nome: [
        'Irmã. Com o último traço. Vocês podem dizer, agora. Eles não podiam.',
        'Irma era o que sobrava do meu nome quando o escreviam com medo.'
      ],
      insulto: [
        'Sim. Eu também. Tudo isso, e mais um pouco.',
        'Podem me odiar. É mais honesto do que o que os meus irmãos me deram.'
      ],
      obrigado: [
        'Não agradeçam ainda. Esperem o fim.',
        'Obrigada a vocês. Faz muito tempo que alguém andou ao meu lado.'
      ]
    }
  },

  /* como ela cai com os deuses (para o epílogo do Triunfo ou do Juízo; GUIA.queda()) */
  queda: {
    recusada: ['E ao lado deles, quase fora do quadro, cai mais uma figura, pequena perto dos irmãos: uma mulher de manto pardo com uma lanterna na mão. Ninguém a empurrou. Ela estava longe, na beira do deserto, e caiu do mesmo jeito, porque era filha dele também. Cai sem gritar, de olhos abertos, olhando os irmãos caírem antes dela, e por um instante parece contente. Depois, não.'],
    junto: ['Ao lado dos filhos, como sempre ao lado, cai a mais velha deles, a Guia, a que andou com vocês. Não resiste. Cai em pé, se é que se pode cair em pé, com a lanterna erguida, e a luz da lanterna, pela primeira vez, ilumina o rosto dos irmãos enquanto caem. Eles a veem. Depois de tanto tempo, eles a veem.'],
    pacto: ['Quando a coroa de jade escorrega, uma mão comprida e fria a apanha no ar: a Guia salta do vidro para o vazio atrás dela, para o lugar que vocês prometeram. Segura a coroa. E cai com ela, mais depressa que o pai, mais depressa que os irmãos, porque nenhum trono ao lado de nada fica de pé quando o centro cai. O que vocês prometeram era um lugar que não existe.'],
    mao: ['E entre os filhos que caem há uma que cai diferente: a Guia, a mais velha, a que pegava a mão dos mortos. Ela solta a lanterna. Cai de braços abertos, sem lutar, olhando para cima, e no rosto dela não há medo nem raiva: há alívio, o de quem pôde, enfim, parar de ficar ao lado.'],
    nomeada: ['E entre os filhos que caem, uma cai de joelhos: a mais velha, a que vocês chamaram pelo nome inteiro. Ela não olha para o pai nem para os irmãos. Olha para vocês e mexe a boca, e vocês leem: obrigada. É a única que cai chamada pelo nome.'],
    apagada: ['E entre os filhos que caem, uma cai no escuro, com a lanterna apagada, sem luz e sem sombra, do mesmo jeito que caiu da primeira vez: a Guia, a mais velha. Desta vez, vocês estavam olhando.'],
    nunca: ['Entre os deuses que caem há uma figura que vocês quase reconhecem, pequena, de manto pardo, com uma lanterna de cobre na mão. Ela cai ao lado deles, como sempre esteve ao lado deles, e ninguém, nem vocês, sabe o nome dela.']
  },
  /* a fala dela diante do Juízo (GUIA.fraseJuizo()) */
  juizo: {
    recusada: ['— Eu levei tantos pela mão até a porta. Ninguém me disse que a porta tinha dono.'],
    junto: ['— Eu levei tantos pela mão até a porta. Ninguém me disse que a porta tinha dono.'],
    pacto: ['— Eles me prometeram um lugar. Eu vim cobrar. — E, diante da Luz, ela entende que não há o que cobrar.'],
    mao: ['— Alguém pegou na minha mão, uma vez. Isso conta?'],
    nomeada: ['— Eles disseram o meu nome inteiro. Eu não sei mentir mais. Pergunte.'],
    apagada: ['— Eu andei no escuro com eles. Não guiei ninguém, no fim. Só fui junto.'],
    nunca: ['— Eu fiquei ao lado, a vida inteira. Agora me chamam para o centro, e é para ser julgada.']
  },
  /* o parágrafo dela no epílogo dos outros finais (fora do caminho do Seraphim) */
  fim: {
    recusada: ['A Guia foi embora pela estrada da cratera e não voltou. Nos altares mais velhos dos cinco reinos, os lugares raspados continuam lisos. Mas há quem jure que, ao lado deles, alguém ainda espera, com uma lanterna que não faz sombra.'],
    junto: ['A Guia ficou ao lado de vocês até o fim, e depois do fim ficou ao lado do mundo que sobrou, como sempre ficou: um pouco à frente, um pouco atrás, com a lanterna acesa. Os tronos que vocês deixaram de pé continuam segurando os céus dos irmãos dela. Ela espera. Ela espera bem.'],
    pacto: ['A promessa ficou. A Guia não esquece promessa: é mais velha que a Lei de Ferro. Algum dia, quando os tronos que sobraram caírem, ela vai voltar para cobrar o lugar prometido, e quem prometeu vai saber, de noite, quando a chama da lareira se deitar sem vento.'],
    mao: ['A Guia soltou a mão de vocês ao pé da torre e foi sentar na beira do Campo dos Sem-Lápide, em Vau-das-Lápides, onde tudo começou. Dizem que, desde então, ela pega a mão de um morto ou outro e o leva até a beira, e ele deita, e fica. Poucos. Mas alguns.'],
    nomeada: ['Chamada pelo nome inteiro, a Guia não pôde mais mentir nem calar. Nos registros de Jade, um mandarim escreveu, chorando, o último traço que faltava. Ninguém sabe o que ela vai fazer com um nome inteiro. Ela também não.'],
    apagada: ['Com a lanterna apagada, a Guia anda no escuro, ao lado de quem anda no escuro. Não guia mais ninguém. Acompanha.'],
    nunca: ['A Guia não estava entre os que contaram essa história. Ninguém viu para onde foi a lanterna de cobre. Nos templos dos reinos, os lugares vazios continuam lisos, ao lado dos deuses de sempre, e os coveiros de Brumafunda ainda contam que alguém vinha buscar os mortos e um dia parou de vir.']
  }
});
