/* Crônicas de Vaelmor — o mundo aberto, parte 2: lugares feitos à mão entre os lugares de mundo.js.
   Carrega logo depois de js/mundo.js. Ids com prefixo m2_. As chegadas, rumores e missões destes lugares
   ficam em js/lugares*.js (prefixo l_). Só acrescenta: nada de mundo.js é alterado. */
'use strict';

/* Ilhotas novas das Marés Cinzentas (x, y, raio), para os lugares do arquipélago. */
TERRENO.ilhas.push([0.11, 0.815, 0.022], [0.04, 0.675, 0.022], [0.095, 0.905, 0.02], [0.035, 0.33, 0.02]);

Object.assign(LOCAIS, {
  /* ---------- Brumafunda ---------- */
  m2_pregaria: { n: 'Pregaria', reg: 'brumafunda', x: 0.21, y: 0.665, tipo: 'vila', conhecido: 1, serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'A Bigorna Torta',
    desc: 'Aldeia de ferreiros que só fazem uma coisa: os pregos compridos que prendem os tornozelos dos mortos ao fundo do caixão. O martelo não para nem de noite. Quando para, todo mundo sai à rua para ver qual cova está se mexendo.' },
  m2_feira_mortalhas: { n: 'Feira das Mortalhas', reg: 'brumafunda', x: 0.30, y: 0.545, tipo: 'vila', conhecido: 1, serv: ['taverna', 'loja', 'quadro'], loja: 'm2_mortalhas', estalagem: 'O Lençol Dobrado',
    desc: 'Mercado de beira de estrada onde se vende tudo o que um morto precisa: mortalhas, pregos, velas, carpideiras por hora e lugar em cova seca. Os pobres vendem ali a única coisa de valor que ainda têm, que é o próprio corpo, entregue depois.' },
  m2_turfeira: { n: 'Turfeira do Santo', reg: 'brumafunda', x: 0.25, y: 0.555, tipo: 'vila', conhecido: 1, serv: ['taverna'], estalagem: 'O Torrão Quente',
    desc: 'Aldeia de cortadores de turfa que guardam, numa capela de junco, um homem tirado inteiro do brejo, com a pele de couro escuro e o rosto em paz. Ele nunca levantou. Ali dizem que é o único morto de Brumafunda que morreu direito.' },
  m2_gafaria: { n: 'Gafaria da Névoa', reg: 'brumafunda', x: 0.185, y: 0.585, tipo: 'templo',
    desc: 'Casa de leprosos cercada por um muro baixo e um sino de aviso. Em Brumafunda a lepra não mata: só come. Há gente aqui apodrecendo há quarenta anos, rezando por uma morte que não vem.' },
  m2_ponte_redes: { n: 'Ponte das Redes', reg: 'brumafunda', x: 0.37, y: 0.78, tipo: 'marco',
    desc: 'Uma ponte de tábuas sobre o Rio Lodo, que desce do Vale Pútrido trazendo os mortos da peste. Debaixo dela, os pescadores esticam redes de margem a margem e vivem do que fica preso: anéis, botas, dentes de ouro. Às vezes fica preso alguém que ainda respira.' },
  m2_carpideiras: { n: 'Convento das Carpideiras', reg: 'brumafunda', x: 0.355, y: 0.845, tipo: 'templo', serv: ['taverna'], estalagem: 'A Hospedaria do Pranto',
    desc: 'Convento de mulheres que choram pelos mortos dos outros, por ofício e por encomenda. Elas dizem que o choro mantém os mortos deitados. Dia e noite, em turnos, alguém chora na capela. Ali o silêncio é o pior som que existe.' },

  /* ---------- Vale Pútrido ---------- */
  m2_estacada: { n: 'Estacada do Norte', reg: 'vale_putrido', x: 0.47, y: 0.585, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'A muralha de estacas que o Império de Ferro cravou em volta do Vale Pútrido tem aqui a sua única porta. Os soldados vivem do lado de fora, com panos molhados em vinagre no rosto. Do lado de dentro, as pessoas encostam a boca nas frestas e pedem pão, água, notícia.' },
  m2_caieiras: { n: 'As Caieiras', reg: 'vale_putrido', x: 0.505, y: 0.625, tipo: 'masmorra',
    desc: 'Pedreiras de calcário e fornos de cal onde trabalham os condenados do vale. A cal que cobre as Fossas sai daqui, ainda quente. Os homens que a carregam têm a pele comida até a carne, e os que caem nos fornos não são tirados de lá: a cal vale mais.',
    mas: { n: 'Os Fornos de Cal', nv: 3, salas: 6, tema: 'mina', inim: [[['zumbi_peste', 2]], [['inquieto', 3]], [['rato_peste', 2], ['zumbi_peste', 1]], [['carnical', 1], ['inquieto', 1]]], chefe: [['carnical', 2], ['zumbi_peste', 1]], tesouro: 2 } },
  m2_poco_doce: { n: 'Poço Doce', reg: 'vale_putrido', x: 0.445, y: 0.63, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'O Balde Cheio',
    desc: 'A única água limpa do norte do vale sai de um poço com tampa de ferro e três cadeados. A aldeia vive de vender essa água a copo e enforca quem tenta tirar à noite. Os cadeados têm três donos, e os três se odeiam.' },
  m2_bicos: { n: 'Vila dos Bicos', reg: 'vale_putrido', x: 0.48, y: 0.675, tipo: 'vila', serv: ['taverna', 'templo', 'loja', 'quadro'], loja: 'm2_botica', estalagem: 'O Bico Torto',
    desc: 'Vila dos médicos da peste, que andam de capa encerada e máscara de bico recheada de ervas. É aqui que se carimbam os atestados de saúde do vale, e cada carimbo tem preço. Nas janelas, gaiolas de corvos: dizem que o corvo para de cantar quando a febre entra na casa.' },
  m2_flagelantes: { n: 'Ermida dos Flagelantes', reg: 'vale_putrido', x: 0.465, y: 0.755, tipo: 'templo',
    desc: 'Uma ermida de pedra cercada de cruzes baixas, de onde saem as procissões dos Penitentes da Febre. Eles acreditam que a peste é castigo e que sangue lava. Andam de aldeia em aldeia se açoitando até a carne abrir, e por onde passam, a febre vai atrás.' },
  m2_sangrias: { n: 'Sanatório das Sangrias', reg: 'vale_putrido', x: 0.425, y: 0.80, tipo: 'masmorra',
    desc: 'Um casarão branco no fundo do vale, com jardim, chafariz e cortinas limpas. Os ricos do Lazareto pagam fortunas para se tratar ali e saem corados. No porão, presos a camas de ferro, ficam os pobres de quem se tira o sangue.',
    mas: { n: 'Os Porões do Sanatório', nv: 4, salas: 6, tema: 'peste', inim: [[['zumbi_peste', 2]], [['bandido', 3]], [['carnical', 1], ['zumbi_peste', 1]], [['rato_peste', 3]]], chefe: [['capitao_bandido', 1], ['zumbi_peste', 2]], tesouro: 3 } },

  /* ---------- Terra Magra ---------- */
  m2_eira: { n: 'Eira do Peso', reg: 'terra_magra', x: 0.665, y: 0.50, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'A Balança',
    desc: 'Uma eira de pedra do tamanho de uma praça, com a balança de ferro do Império no meio. Uma vez por estação as aldeias de Terra Magra trazem o grão para pesar. O que falta na conta é pago de outro jeito, e um dos pratos da balança é largo o bastante para uma pessoa.' },
  m2_jejum: { n: 'Mosteiro do Jejum', reg: 'terra_magra', x: 0.685, y: 0.565, tipo: 'templo', serv: ['templo'],
    desc: 'Mosteiro de monges magros que passam fome pelo império. Os ricos de Ferrumgard pagam para que um monge jejue no lugar deles, e assim a fome do mundo fica pesando em outro prato. Os noviços chegam das aldeias de Terra Magra sem pagar nada: aqui, ao menos, a fome tem horário.' },
  m2_seara: { n: 'Seara Negra', reg: 'terra_magra', x: 0.65, y: 0.62, tipo: 'marco',
    desc: 'O único trigo de Terra Magra que amadurece cresce aqui, preto, grosso e pesado, num campo que foi vala comum no ano da grande fome. Os coletores de Ferro não tocam nele. Os famintos tocam.' },
  m2_moinho_ossos: { n: 'Moinho dos Ossos', reg: 'terra_magra', x: 0.625, y: 0.705, tipo: 'marco',
    desc: 'Um moinho de pedra que mói ossos. O moleiro diz que é caridade: morto moído não levanta, e a farinha de osso engrossa o pão de quem não tem trigo. As famílias trazem os seus mortos de carroça e voltam para casa com um saco.' },
  m2_feira_bracos: { n: 'Feira dos Braços', reg: 'terra_magra', x: 0.585, y: 0.775, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'A Mão Estendida',
    desc: 'Feira de contratar gente. Os famintos de Terra Magra sentam em fila na beira da estrada, com uma placa no pescoço dizendo o que sabem fazer e por quanto tempo se vendem. Paga-se em comida. Os mais baratos são os velhos; os mais caros, os que ainda têm dentes.' },
  m2_carcere: { n: 'Cárcere do Grão', reg: 'terra_magra', x: 0.52, y: 0.80, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'Fortaleza baixa onde o Império de Ferro tranca as famílias que esconderam grão. Do lado de fora de cada grade pende um saco de trigo, fora do alcance das mãos. A pena é essa: olhar o trigo até confessar onde está o resto.',
    mas: { n: 'As Celas do Grão', nv: 5, salas: 7, tema: 'fortaleza', inim: [[['juramentado', 1], ['bandido', 2]], [['rato_peste', 3]], [['juramentado', 2]], [['carnical', 2]]], chefe: [['inquisidor', 1], ['juramentado', 2]], tesouro: 3 } },

  /* ---------- Cinzal ---------- */
  m2_carvoaria: { n: 'Carvoaria da Brasa Eterna', reg: 'cinzal', x: 0.605, y: 0.805, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'O Fole',
    desc: 'Aldeia de carvoeiros que vivem de roubar o fogo de Qal-Vitra. Levam brasas em potes de barro para todos os cantos do mundo, porque é o único fogo que nunca apaga. Cada pote vendido leva um pedaço de alguém que queimou, mas só os carvoeiros sabem disso.' },
  m2_vigilia: { n: 'Vigília dos Quatro', reg: 'cinzal', x: 0.65, y: 0.81, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'Um forte com quatro bandeiras no mesmo mastro, a única guarnição do mundo onde soldados de Ferro, da Seiva, dos Espelhos e do Coral servem lado a lado. Estão ali há trezentos anos, turno após turno, vigiando o fogo de Qal-Vitra. Ninguém lembra mais para que lado do muro a ordem manda atirar.' },
  m2_vidraria: { n: 'A Vidraria', reg: 'cinzal', x: 0.70, y: 0.85, tipo: 'vila', serv: ['taverna', 'loja'], loja: 'brasa', estalagem: 'O Sopro',
    desc: 'Oficinas de vidreiros que trabalham sem lenha, com o fogo de Qal-Vitra trazido em potes. O vidro sai bonito, pesado e morno para sempre. Os espelhos de Sahrim começam aqui, e há quem jure que alguns guardam o último grito de quem queimou na cidade.' },
  m2_poco_brasas: { n: 'Poço das Brasas', reg: 'cinzal', x: 0.74, y: 0.86, tipo: 'masmorra',
    desc: 'Um poço largo como uma praça, aberto na rocha a leste de Qal-Vitra, onde os quatro impérios jogam os condenados que não querem enforcar, afogar, esquecer nem secar. No fundo brilha uma luz alaranjada. Lá embaixo ninguém morre, e ninguém para de queimar.',
    mas: { n: 'O Fundo do Poço', nv: 7, salas: 7, tema: 'cinzas', inim: [[['brasa_viva', 3]], [['inquieto_chamas', 2]], [['espectro', 1], ['brasa_viva', 2]], [['gargula', 2]]], chefe: [['inquieto_chamas', 2], ['gargula', 1]], tesouro: 4 } },
  m2_mosteiro_cinza: { n: 'Mosteiro da Cinza Fria', reg: 'cinzal', x: 0.56, y: 0.905, tipo: 'templo', serv: ['templo'],
    desc: 'Monges que varrem. Há três séculos eles recolhem a cinza que o vento traz de Qal-Vitra, peneiram, separam os ossos e enterram cada pitada com uma oração e um nome. Ainda não terminaram a primeira rua.' },
  m2_vidrados: { n: 'Campo dos Vidrados', reg: 'cinzal', x: 0.505, y: 0.905, tipo: 'marco',
    desc: 'O campo por onde os moradores de Qal-Vitra fugiram na noite do fogo. O calor chegou antes deles. Estão todos ali, em vidro escuro, no meio da corrida: velhos, mães, cães, um homem carregando outro nas costas. Os catadores quebram as estátuas para vender o vidro.' },
  m2_porto_cinza: { n: 'Porto Cinza', reg: 'cinzal', x: 0.47, y: 0.875, tipo: 'porto', serv: ['taverna', 'loja', 'quadro', 'porto'], loja: 'porto', estalagem: 'A Âncora Preta',
    desc: 'Porto de pescadores no fim do Cinzal, onde a cinza cai no mar e forma uma nata cinzenta que nunca afunda. Os barcos são pintados de preto para não mostrar a sujeira. Daqui saem as barcas que levam ouro derretido a quem pagar e trazem de volta o que ninguém quer em terra.' },

  /* ---------- Sahrim ---------- */
  m2_caravancara: { n: 'Caravançará das Três Luas', reg: 'sahrim', x: 0.745, y: 0.545, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'm2_caravana', estalagem: 'As Três Luas',
    desc: 'Pátio fortificado onde as caravanas do norte param antes de entrar em Sahrim. Na porta, um escrivão do Imperador anota quanto cada viajante lembra, para conferir na saída. Lá dentro se vende água, camelo, sombra e silêncio.' },
  m2_minas_prata: { n: 'Minas de Prata de Azhar', reg: 'sahrim', x: 0.83, y: 0.485, tipo: 'masmorra',
    desc: 'A prata de todos os espelhos de Sahrim sai destas galerias. Os mineiros trabalham no escuro, porque prata polida à luz de vela mostra coisas. Quem fica tempo demais lá embaixo sobe sem lembrar de ter descido.',
    mas: { n: 'As Galerias de Prata', nv: 6, salas: 7, tema: 'mina', inim: [[['escaravelho', 3]], [['reflexo', 1], ['escaravelho', 2]], [['mumia', 1]], [['bandido', 4]]], chefe: [['sentinela_vidro', 1], ['escaravelho', 2]], tesouro: 4 } },
  m2_copistas: { n: 'Torre dos Copistas', reg: 'sahrim', x: 0.875, y: 0.535, tipo: 'ruina',
    desc: 'Uma torre de barro cozido cercada de dunas, com as janelas emparedadas. Por fora, abandonada. Por dentro, cheia de velhos que copiam à mão, em segredo, as lembranças que as pessoas contam antes de pagar o tributo. É o crime mais grave de Sahrim, e o mais antigo.' },
  m2_farol_espelho: { n: 'Farol de Espelho', reg: 'sahrim', x: 0.955, y: 0.52, tipo: 'marco',
    desc: 'Uma torre de pedra branca na costa leste, com um espelho do tamanho de uma porta no topo. De dia ele pisca a luz do sol para outras torres, até a Cidade dos Mil Espelhos, e assim as ordens do Imperador cruzam o deserto mais rápido que um cavalo. O faroleiro não lembra de nenhuma mensagem que mandou.' },
  m2_cisterna: { n: 'Cisterna dos Teimosos', reg: 'sahrim', x: 0.93, y: 0.645, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'Uma cisterna seca, funda como um poço de mina, onde o Império da Memória guarda os que se recusam a pagar o tributo. Não há grades. Há só a escada, que é recolhida à noite, e os guardas que descem de manhã perguntar quem quer esquecer para sair.' },
  m2_salinas: { n: 'Salinas de Tamar', reg: 'sahrim', x: 0.865, y: 0.665, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'A Crosta',
    desc: 'Lagoas rasas de água salgada, brancas de cristal, onde famílias inteiras raspam sal com rodos de madeira. O sal de Tamar embalsama os mortos de Sahrim e conserva a carne das caravanas. Os salineiros ficam cegos cedo, de tanto olhar o branco, e dizem que é melhor assim.' },
  m2_qasr: { n: 'Qasr-Velado', reg: 'sahrim', x: 0.69, y: 0.705, tipo: 'cidade', serv: ['taverna', 'templo', 'loja', 'ferreiro', 'quadro'], loja: 'm2_caravana', estalagem: 'O Véu Pesado',
    desc: 'Cidade de casas sem janelas, onde homens e mulheres andam de rosto coberto e todos os espelhos foram quebrados por uma lei antiga. Os velados dizem que o espelho é a boca por onde o Imperador come. O Império finge não saber, porque o tributo de Qasr chega sempre completo. Ninguém sabe como.' },
  m2_feira_nomes: { n: 'Feira dos Nomes', reg: 'sahrim', x: 0.785, y: 0.79, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'espelhos', estalagem: 'O Nome Emprestado',
    desc: 'Mercado à sombra de lonas, no limite das Dunas de Vidro, onde quem não tem mais nada vende o próprio nome. O comprador passa a usá-lo, e o vendedor sai de lá chamado por um número. Dizem que há nomes que já passaram por vinte donos.' },

  /* ---------- Durnhal ---------- */
  m2_retidao: { n: 'Retidão', reg: 'durnhal', x: 0.215, y: 0.53, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'O Dever Cumprido',
    desc: 'A vila-modelo do Império de Ferro, premiada sete anos seguidos pelo Escrivão-Mor. Ruas varridas, portas sem tranca, nenhum crime registrado em uma década. Na praça há uma forca nova, sem uso, e uma caixa de delações que se esvazia toda manhã.' },
  m2_porto_grilhao: { n: 'Porto Grilhão', reg: 'durnhal', x: 0.125, y: 0.49, tipo: 'porto', serv: ['taverna', 'loja', 'quadro', 'porto'], loja: 'porto', estalagem: 'O Elo Partido',
    desc: 'O único porto de Durnhal, um cais de ferro numa enseada de pedra preta. Daqui partem os navios de condenados, com os presos acorrentados pelo tornozelo a uma corrente só, de proa a popa. Se o navio afunda, afundam todos juntos. Acontece.' },
  m2_mudos: { n: 'Mosteiro dos Mudos', reg: 'durnhal', x: 0.15, y: 0.42, tipo: 'templo', serv: ['templo'],
    desc: 'Mosteiro de pedra preta nas encostas do oeste, onde os monges fizeram voto de nunca mais falar, para nunca quebrar um juramento. Conversam por batidas na madeira. O Império os honra e manda para cá os segredos que não podem ser ditos, para que fiquem guardados em quem não fala.' },
  m2_fiadores: { n: 'Ponte dos Fiadores', reg: 'durnhal', x: 0.25, y: 0.455, tipo: 'marco',
    desc: 'Uma ponte de pedra sobre o Rio Ferrugem, com ganchos de ferro ao longo do parapeito. Em Durnhal todo contrato precisa de um fiador, e quando o devedor foge, é o fiador que fica pendurado aqui, até o devedor voltar. Alguns ganchos têm placas de quinze anos.' },
  m2_ferraria: { n: 'Ferraria das Marcas', reg: 'durnhal', x: 0.29, y: 0.305, tipo: 'vila', serv: ['taverna', 'loja', 'ferreiro', 'quadro'], loja: 'vila', estalagem: 'A Brasa Viva',
    desc: 'Aqui se forjam os ferros de marcar do Império, um para cada cidadão, com o número gravado ao contrário. Os ferreiros são os homens mais vigiados de Durnhal, porque um ferro falso vale mais que cem espadas. Os aprendizes trabalham de olhos vendados nas peças de número.' },
  m2_placas: { n: 'Campo das Placas', reg: 'durnhal', x: 0.32, y: 0.245, tipo: 'marco',
    desc: 'Cemitério dos enforcados de Ferrumgard. Ninguém tem nome na cova: tem a placa que levou pendurada no pescoço, com o crime escrito. Pedreiros do Império vêm toda semana repor as placas que os parentes arrancam à noite.' },
  m2_correntes: { n: 'Forte das Correntes', reg: 'durnhal', x: 0.40, y: 0.27, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'Forte de fronteira no passo entre as montanhas de Durnhal e a Planície Rubra. Uma corrente grossa como um braço atravessa a estrada e só baixa com ordem escrita. Os prisioneiros da Seiva ficam pendurados nos muros, e os elfos, que não envelhecem, ficam muito tempo.',
    mas: { n: 'As Masmorras do Forte', nv: 5, salas: 6, tema: 'fortaleza', inim: [[['juramentado', 2]], [['lobo_atroz', 2]], [['gargula', 1], ['juramentado', 1]], [['inquieto', 4]]], chefe: [['inquisidor', 1], ['juramentado', 2]], tesouro: 3 } },

  /* ---------- Aelvarin ---------- */
  m2_ponte_raizes: { n: 'Ponte de Raízes', reg: 'aelvarin', x: 0.70, y: 0.195, tipo: 'marco',
    desc: 'Uma ponte viva, de raízes trançadas, sobre um desfiladeiro sem fundo à vista. Ela cresce sozinha e nunca apodrece. Para atravessar, cada viajante encosta a mão no tronco do começo, e a ponte bebe um pouco. Os elfos passam sem pagar. Os humanos chegam ao outro lado com fios brancos no cabelo.' },
  m2_cova_elfo: { n: 'Cova do Velho Elfo', reg: 'aelvarin', x: 0.655, y: 0.16, tipo: 'marco',
    desc: 'Numa clareira escondida há uma cova de terra com uma pedra lisa e nenhum nome. Ali está o único elfo de Aelvarin que se recusou a beber a seiva, envelheceu, encolheu e morreu de velho, há duzentos anos. Os humanos vêm em segredo deixar fios de cabelo branco na pedra. A Seiva manda arrancá-los toda lua.' },
  m2_alambique: { n: 'O Alambique', reg: 'aelvarin', x: 0.865, y: 0.30, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'Uma destilaria do tamanho de um castelo, de cobre verde e madeira viva, onde o Dízimo vira seiva. Os anos colhidos chegam em jarros lacrados, e a fumaça das caldeiras cheira a pão, a leite e a cabelo queimado. Os elfos que trabalham aqui são os únicos da floresta que parecem cansados.',
    mas: { n: 'As Caldeiras do Alambique', nv: 6, salas: 7, tema: 'floresta', inim: [[['guardiao_seiva', 1], ['driade', 1]], [['sacerdote_seiva', 1], ['driade', 2]], [['arvore_desperta', 1]], [['aranha_gigante', 3]]], chefe: [['guardiao_seiva', 2], ['sacerdote_seiva', 1]], tesouro: 4 } },
  m2_pouso_cacadores: { n: 'Pouso dos Caçadores', reg: 'aelvarin', x: 0.86, y: 0.235, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'Pavilhão de madeira clara nas copas, onde vivem os caçadores élficos que perseguem os fugitivos do Dízimo. Na parede do salão, em fileiras, estão as tranças dos que foram trazidos de volta. São muitas. Algumas são muito curtas.' },
  m2_ambar: { n: 'Prisão de Âmbar', reg: 'aelvarin', x: 0.905, y: 0.40, tipo: 'masmorra',
    desc: 'Os elfos não executam ninguém: a eternidade é um presente grande demais para se tirar. Os criminosos de Aelvarin são selados vivos em resina, nas galerias de uma árvore morta, e o âmbar endurece em volta deles. Alguns estão ali há quinhentos anos. Quase todos ainda piscam.',
    mas: { n: 'As Galerias de Âmbar', nv: 7, salas: 7, tema: 'floresta', inim: [[['driade', 3]], [['arvore_desperta', 1], ['driade', 1]], [['guardiao_seiva', 2]], [['aranha_gigante', 2], ['driade', 1]]], chefe: [['arvore_desperta', 2], ['guardiao_seiva', 1]], tesouro: 5 } },
  m2_anos_doados: { n: 'Mosteiro dos Anos Doados', reg: 'aelvarin', x: 0.795, y: 0.37, tipo: 'templo', serv: ['templo'],
    desc: 'Mosteiro de humanos que entregam ao Dízimo mais anos do que devem, por fé. Os monges têm vinte anos e andam de bengala. Os elfos os tratam com um carinho distraído, como se trata um cão fiel, e a cada primavera alguns deles não acordam.' },
  m2_folhavelha: { n: 'Folhavelha', reg: 'aelvarin', x: 0.775, y: 0.435, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'A Graça',
    desc: 'Aldeia humana que pede para pagar mais. Os moradores de Folhavelha dão ao Dízimo o dobro do que devem e, em troca, os filhos mais bonitos vão servir em Coração-de-Seiva. As casas têm flores na janela e retratos de gente moça que ninguém mais reconhece.' },
  m2_feira_estacoes: { n: 'Feira das Estações', reg: 'aelvarin', x: 0.70, y: 0.435, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'A Folha Caída',
    desc: 'Na borda sul da floresta, onde as árvores de Aelvarin dão lugar ao trigo cinza, humanos e elfos se encontram uma vez por estação para trocar. Os elfos trazem frutas que não apodrecem. Os humanos trazem o que têm, que costuma ser os próprios filhos, oferecidos como criados em troca de um ano de Dízimo perdoado.' },

  /* ---------- Planície Rubra ---------- */
  m2_trincheira: { n: 'Trincheira dos Desertores', reg: 'planicie_rubra', x: 0.53, y: 0.19, tipo: 'masmorra',
    desc: 'Uma trincheira esquecida da primeira geração da guerra, coberta de lona e mato, onde vivem desertores dos dois lados. Têm regras próprias, um juiz próprio e uma forca própria. Na entrada, um aviso escrito a carvão: daqui ninguém volta para a linha.',
    mas: { n: 'A Trincheira Velha', nv: 4, salas: 6, tema: 'campo', inim: [[['bandido', 4]], [['esqueleto', 3]], [['capitao_bandido', 1], ['bandido', 2]], [['carnical', 2]]], chefe: [['capitao_bandido', 1], ['sepulcral', 1]], tesouro: 3 } },
  m2_forte_trocado: { n: 'Forte Trocado', reg: 'planicie_rubra', x: 0.585, y: 0.22, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'Um forte de pedra que mudou de dono duzentas e doze vezes. Os muros têm brasões de Ferro e da Seiva raspados um por cima do outro. A guarnição de agora é metade viva, metade morta, e os mortos ainda lutam pelo lado em que caíram.',
    mas: { n: 'Os Muros Trocados', nv: 5, salas: 7, tema: 'campo', inim: [[['esqueleto', 4]], [['juramentado', 1], ['esqueleto', 2]], [['guardiao_seiva', 1]], [['sepulcral', 1], ['esqueleto', 2]]], chefe: [['sepulcral', 2], ['esqueleto', 2]], tesouro: 3 } },
  m2_tregua: { n: 'Mosteiro da Trégua', reg: 'planicie_rubra', x: 0.45, y: 0.27, tipo: 'templo', serv: ['taverna', 'templo'], estalagem: 'O Dia Sem Guerra',
    desc: 'Um mosteiro de muros brancos no meio do campo vermelho, onde uma vez por ano os dois exércitos param um dia inteiro para enterrar os seus. Os monges negociam a trégua, contam os corpos e guardam as armas na porta. Dizem que no último ano alguém não entregou a faca.' },
  m2_moinho_vermelho: { n: 'Moinho Vermelho', reg: 'planicie_rubra', x: 0.42, y: 0.335, tipo: 'marco',
    desc: 'Um moinho de água num riacho que corre vermelho desde que a guerra começou. A roda gira lenta, pesada, e o moleiro velho continua moendo o pouco trigo que chega, porque alguém precisa fazer pão para os dois lados. Ele não pergunta de que lado é quem paga.' },
  m2_serradores: { n: 'Tendas dos Serradores', reg: 'planicie_rubra', x: 0.515, y: 0.435, tipo: 'vila', serv: ['taverna', 'templo', 'quadro'], estalagem: 'A Maca',
    desc: 'O hospital de campanha da guerra eterna, uma cidade de tendas manchadas onde cirurgiões dos dois lados trabalham juntos e trocam serras. Atrás das tendas há uma vala de braços e pernas. À noite ela se mexe, e os aprendizes têm de ir lá com pás.' },
  m2_despojos: { n: 'Mercado dos Despojos', reg: 'planicie_rubra', x: 0.60, y: 0.40, tipo: 'vila', serv: ['taverna', 'loja', 'ferreiro', 'quadro'], loja: 'm2_despojos', estalagem: 'O Bolso do Morto',
    desc: 'Aqui vai parar tudo o que se tira dos mortos da Planície. Botas em pilhas, espadas a peso, dentes em vidros, estandartes vendidos como cobertor. Os vendedores são viúvas, desertores e órfãos que aprenderam a correr para o campo antes dos corvos.' },

  /* ---------- Ermo Branco ---------- */
  m2_mesa_posta: { n: 'Aldeia da Mesa Posta', reg: 'ermo_branco', x: 0.275, y: 0.06, tipo: 'ruina',
    desc: 'Uma aldeia inteira congelada no meio do jantar, há quarenta invernos. As famílias continuam sentadas, de colher na mão, com o fogo aceso na lareira e o gelo por cima de tudo. O fogo não aquece. Ninguém sabe o que eles estavam comemorando.' },
  m2_lobeiros: { n: 'Cabana dos Lobeiros', reg: 'ermo_branco', x: 0.205, y: 0.155, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'A Pele Quente',
    desc: 'Um salão comprido de troncos, forrado de peles de lobo do chão ao teto, onde vivem os caçadores que mantêm os lobos longe da estrada do Monte Juramento. Os lobos do Ermo não são mais só lobos. Os lobeiros também não são mais exatamente homens.' },
  m2_degredo: { n: 'Degredo Branco', reg: 'ermo_branco', x: 0.45, y: 0.20, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'O lugar para onde o Império de Ferro manda quem não merece a forca. Não há muros: o frio é o muro. Os degredados constroem as próprias celas com blocos de gelo, e os guardas só sobem na primavera, para contar quantos sobraram.',
    mas: { n: 'As Celas de Gelo', nv: 5, salas: 6, tema: 'gelo', inim: [[['lobo_atroz', 2]], [['espectro', 1], ['esqueleto', 2]], [['juramentado', 2]], [['sepulcral', 1]]], chefe: [['lobo_inverno', 1], ['sepulcral', 1]], tesouro: 4 } },
  m2_feira_degelo: { n: 'Feira do Degelo', reg: 'ermo_branco', x: 0.475, y: 0.135, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'm2_gelo', estalagem: 'O Último Calor',
    desc: 'Um acampamento de tendas de couro em volta de um lago raso que, uma vez por ano, descongela por três dias. Nesses três dias vem gente de todo o norte trocar peles, sal, lenha e notícias. No resto do ano a feira fica ali, coberta de neve, com os que não quiseram ir embora.' },
  m2_ponte_gelo: { n: 'Ponte de Gelo', reg: 'ermo_branco', x: 0.585, y: 0.12, tipo: 'marco',
    desc: 'Uma ponte sobre uma fenda funda no gelo, feita de gelo azul e grosso. Ninguém a construiu: ela cresceu. Quem cai na fenda congela agarrado às bordas, e a ponte engrossa um pouco. Os mais velhos dizem que, no começo, ela era um fio.' },
  m2_sono_frio: { n: 'Mosteiro do Sono Frio', reg: 'ermo_branco', x: 0.665, y: 0.085, tipo: 'templo', serv: ['templo'],
    desc: 'Monges que dormem no gelo para chegar perto do inverno sem morrer. Alguns dormem há anos, cobertos de geada, e os irmãos acordados medem a respiração deles com um espelho. Os que param de embaçar o espelho são levados para fora, para o vento.' },
  m2_minas_brancas: { n: 'Minas Brancas', reg: 'ermo_branco', x: 0.70, y: 0.11, tipo: 'masmorra',
    desc: 'Minas de ferro abandonadas pelo Império quando o frio desceu até as galerias. Os mineiros não saíram a tempo: o gelo entrou mais rápido. Hoje os túneis são de vidro azul, e dentro de cada parede há um homem com a picareta erguida.',
    mas: { n: 'Os Veios de Gelo', nv: 6, salas: 7, tema: 'gelo', inim: [[['lobo_inverno', 1], ['lobo_atroz', 1]], [['espectro', 2]], [['troll', 1]], [['sepulcral', 1], ['esqueleto', 2]]], chefe: [['troll', 1], ['lobo_inverno', 1]], tesouro: 4 } },

  /* ---------- Marés Cinzentas ---------- */
  m2_harpias: { n: 'Rochedo das Harpias', reg: 'mares_cinzentas', x: 0.035, y: 0.33, tipo: 'masmorra',
    desc: 'Um rochedo branco de excremento, ao norte da Ilha dos Sinos Mudos, onde as harpias fazem ninho. Elas cantam com a voz de quem afogaram, e os pescadores enchem os ouvidos de cera para passar. Dizem que no alto do rochedo há uma caverna cheia do que os navios perdidos levavam.',
    mas: { n: 'Os Ninhos do Rochedo', nv: 6, salas: 6, tema: 'mar', inim: [[['harpia', 3]], [['harpia', 2], ['afogado', 1]], [['sahuagin', 3]], [['harpia', 4]]], chefe: [['harpia', 3], ['afogado_real', 1]], tesouro: 4 } },
  m2_pedreira_furos: { n: 'Ilhota das Pedras Furadas', reg: 'mares_cinzentas', x: 0.03, y: 0.60, tipo: 'vila', serv: ['quadro'],
    desc: 'Uma ilhota de rocha cinza onde vivem os canteiros que talham as pedras do Tributo. Cada pedra tem um furo para a corda e o peso certo para não deixar subir. Os canteiros recebem em peixe da Imperatriz e não têm filhos: nenhum deles quis ter.' },
  m2_viuvas: { n: 'Ilha das Viúvas', reg: 'mares_cinzentas', x: 0.04, y: 0.675, tipo: 'vila', serv: ['taverna', 'loja', 'quadro', 'porto'], loja: 'm2_jangadas', estalagem: 'A Rede Vazia',
    desc: 'Uma ilha de mulheres. Os maridos foram levados pelo mar, os filhos pelo Tributo, e elas ficaram, consertando as redes de barcos que não voltam. Pescam, salgam, vendem peixe a quem passa e cobram o dobro dos navios do Coral.' },
  m2_farol_ossos: { n: 'Farol de Ossos', reg: 'mares_cinzentas', x: 0.11, y: 0.815, tipo: 'marco',
    desc: 'Um farol feito de costelas de baleia amarradas com corda de cabelo, num rochedo sem nome. Ele acende toda noite, com uma luz verde e fria. Não é para os navios. Os pescadores dizem que é para os afogados acharem o caminho de casa, e por isso ninguém pesca por perto.' },
  m2_jangadas: { n: 'Mercado das Jangadas', reg: 'mares_cinzentas', x: 0.095, y: 0.905, tipo: 'vila', serv: ['taverna', 'loja', 'porto'], loja: 'm2_jangadas', estalagem: 'A Tábua Solta',
    desc: 'Um mercado de jangadas amarradas umas às outras, ancorado num baixio à vista do Palácio Afogado. Tudo o que o mar devolve se vende aqui: madeira de naufrágio, anéis, roupas boas e, às vezes, um afogado que ainda fala, para quem tem uma pergunta a fazer.' },
  m2_cascos: { n: 'Os Cascos', reg: 'mares_cinzentas', x: 0.19, y: 0.97, tipo: 'masmorra',
    desc: 'Três navios velhos encalhados num banco de areia, presos uns aos outros por correntes. São a prisão do Coral: os condenados vivem nos porões, e a maré sobe duas vezes por dia até o pescoço deles. Os que se afogam continuam lá, cumprindo a pena junto com os vivos.',
    mas: { n: 'Os Porões dos Cascos', nv: 7, salas: 7, tema: 'mar', inim: [[['afogado', 2]], [['sahuagin', 4]], [['harpia', 2], ['afogado', 1]], [['espectro', 2]]], chefe: [['afogado_real', 1], ['afogado', 2]], tesouro: 5 } },

  /* ---------- O Limiar ---------- */
  m2_ossario: { n: 'Ossário dos que Subiram', reg: 'limiar', x: 0.555, y: 0.52, tipo: 'marco',
    desc: 'Na encosta da cratera, uma colina de ossos arrumados com cuidado: crânios para um lado, fêmures para o outro, mãos em montinhos. São os que tentaram subir a Torre antes. Alguém os arruma. Ninguém viu quem.' },
  m2_esquecidos: { n: 'Acampamento dos Esquecidos', reg: 'limiar', x: 0.535, y: 0.57, tipo: 'vila', serv: ['taverna'], estalagem: 'Lugar Nenhum',
    desc: 'Barracas de peregrinos na borda da cratera, armadas por gente que veio de longe com um motivo forte e esqueceu qual era. Eles cozinham, remendam, cantam canções sem letra e sorriem para quem chega, perguntando se por acaso alguém sabe o nome deles.' }
});

/* Estradas novas: [a, b, dias, opções]. As de mundo.js ficam como estão. */
ESTRADAS.push(
  /* Brumafunda */
  ['m2_pregaria', 'vau_lapides', 0.5], ['m2_pregaria', 'porto_ossos', 0.5], ['m2_pregaria', 'cemiterio_velho', 0.5],
  ['m2_feira_mortalhas', 'moinho_corvos', 0.5], ['m2_feira_mortalhas', 'encruzilhada', 1], ['m2_feira_mortalhas', 'm2_turfeira', 0.5],
  ['m2_turfeira', 'cemiterio_velho', 0.5], ['m2_gafaria', 'cemiterio_velho', 0.5], ['m2_gafaria', 'm2_turfeira', 1],
  ['m2_ponte_redes', 'abadia_ilvane', 1], ['m2_carpideiras', 'm2_ponte_redes', 1],
  ['m2_carpideiras', 'brejo_cinzento', 1],
  /* Vale Pútrido */
  ['m2_estacada', 'encruzilhada', 1], ['m2_estacada', 'm2_poco_doce', 0.5], ['m2_estacada', 'm2_caieiras', 0.5],
  ['m2_poco_doce', 'lazareto', 0.5], ['m2_caieiras', 'graoseco', 0.5], ['m2_caieiras', 'm2_bicos', 0.5],
  ['m2_bicos', 'graoseco', 0.5], ['m2_bicos', 'fossas', 0.5],
  ['m2_flagelantes', 'fossas', 0.5], ['m2_flagelantes', 'aldeia_criancas', 0.5], ['m2_sangrias', 'fossas', 1],
  ['m2_sangrias', 'm2_flagelantes', 0.5], ['m2_sangrias', 'm2_ponte_redes', 0.5],
  /* Terra Magra */
  ['m2_eira', 'estalagem_meio', 0.5], ['m2_eira', 'm2_jejum', 1], ['m2_jejum', 'm2_seara', 0.5],
  ['m2_seara', 'celeiro_rei', 1], ['m2_seara', 'm2_moinho_ossos', 1], 
  ['m2_moinho_ossos', 'm2_feira_bracos', 1], ['m2_feira_bracos', 'mesa_vorragh', 0.5], ['m2_feira_bracos', 'm2_carcere', 1],
  ['m2_carcere', 'aldeia_criancas', 0.5], ['m2_carcere', 'posto_brasa', 0.5], ['m2_jejum', 'm2_caravancara', 1],
  /* Cinzal */
  ['m2_carvoaria', 'posto_brasa', 1], ['m2_carvoaria', 'qal_vitra', 0.5], ['m2_carvoaria', 'm2_vigilia', 0.5],
  ['m2_vigilia', 'qal_vitra', 1], ['m2_vigilia', 'm2_vidraria', 1], ['m2_vidraria', 'm2_poco_brasas', 0.5],
  ['m2_vidraria', 'm2_feira_nomes', 1], ['m2_mosteiro_cinza', 'qal_vitra', 1], ['m2_mosteiro_cinza', 'm2_vidrados', 0.5],
  ['m2_vidrados', 'm2_porto_cinza', 0.5], ['m2_porto_cinza', 'posto_brasa', 1], ['m2_porto_cinza', 'gruta_ondessa', 1.5, { mar: 1 }],
  /* Sahrim */
  ['m2_caravancara', 'estalagem_meio', 1.5], ['m2_caravancara', 'm2_minas_prata', 1],
  ['m2_minas_prata', 'm2_copistas', 1], ['m2_copistas', 'arquivo_areia', 1], ['m2_copistas', 'm2_farol_espelho', 1],
  ['m2_farol_espelho', 'm2_cisterna', 1.5], ['m2_cisterna', 'arquivo_areia', 1], ['m2_cisterna', 'm2_salinas', 1],
  ['m2_salinas', 'mil_espelhos', 1], ['m2_salinas', 'tumulos_sal', 1],
  ['m2_qasr', 'oasis_vazios', 1], ['m2_qasr', 'mil_espelhos', 1], ['m2_qasr', 'm2_moinho_ossos', 1],
  ['m2_feira_nomes', 'oasis_vazios', 1], ['m2_feira_nomes', 'dunas_vidro', 0.5],
  /* Durnhal */
  ['m2_retidao', 'cemiterio_velho', 1], ['m2_retidao', 'm2_porto_grilhao', 1], ['m2_retidao', 'm2_fiadores', 1],
  ['m2_porto_grilhao', 'm2_mudos', 1], ['m2_porto_grilhao', 'm2_harpias', 1.5, { mar: 1 }],
  ['m2_mudos', 'minas_durn', 0.5], ['m2_fiadores', 'forca_alta', 1], 
  ['m2_fiadores', 'm2_mudos', 1], ['m2_ferraria', 'ferrumgard', 0.5], ['m2_ferraria', 'forca_alta', 1],
  ['m2_ferraria', 'm2_placas', 1], ['m2_placas', 'monte_juramento', 1], ['m2_correntes', 'forca_alta', 1.5],
  ['m2_correntes', 'm2_moinho_vermelho', 1], ['m2_correntes', 'm2_tregua', 0.5],
  /* Planície Rubra */
  ['m2_serradores', 'acampamento_rubro', 1], ['m2_serradores', 'ponte_partida', 1], ['m2_serradores', 'm2_despojos', 1],
  ['m2_despojos', 'campo_espadas', 1], ['m2_despojos', 'm2_feira_estacoes', 1],
  ['m2_moinho_vermelho', 'acampamento_rubro', 1], ['m2_tregua', 'campo_espadas', 1],
  ['m2_forte_trocado', 'campo_espadas', 1.5], ['m2_forte_trocado', 'm2_trincheira', 1], ['m2_forte_trocado', 'bosque_enforcados', 0.5],
  ['m2_trincheira', 'm2_tregua', 1.5],
  /* Aelvarin */
  ['m2_ponte_raizes', 'bosque_enforcados', 1], ['m2_ponte_raizes', 'coracao_seiva', 1], ['m2_ponte_raizes', 'm2_cova_elfo', 0.5],
  ['m2_alambique', 'coracao_seiva', 1], ['m2_alambique', 'm2_pouso_cacadores', 1],
  ['m2_pouso_cacadores', 'roca_fiandeira', 0.5], ['m2_ambar', 'm2_alambique', 1], ['m2_ambar', 'm2_anos_doados', 1],
  ['m2_feira_estacoes', 'clareira_dizimo', 1], ['m2_feira_estacoes', 'm2_folhavelha', 1], ['m2_folhavelha', 'm2_anos_doados', 1],
  ['m2_anos_doados', 'coracao_seiva', 1],
  /* Ermo Branco */
  ['m2_mesa_posta', 'torre_norte', 0.5], ['m2_lobeiros', 'torre_norte', 1], ['m2_lobeiros', 'monte_juramento', 1],
  ['m2_degredo', 'ultimo_fogo', 1], ['m2_degredo', 'm2_trincheira', 1],
  ['m2_feira_degelo', 'ultimo_fogo', 1], ['m2_feira_degelo', 'lago_hrimvald', 1], ['m2_ponte_gelo', 'm2_feira_degelo', 1],
  ['m2_ponte_gelo', 'm2_sono_frio', 1], ['m2_ponte_gelo', 'm2_cova_elfo', 1], ['m2_sono_frio', 'm2_minas_brancas', 0.5],
  ['m2_minas_brancas', 'roca_fiandeira', 1.5],
  /* Marés Cinzentas (barco) */
  ['m2_pedreira_furos', 'ilha_farol', 1, { mar: 1 }], ['m2_viuvas', 'm2_pedreira_furos', 1, { mar: 1 }], ['m2_viuvas', 'porto_ossos', 1, { mar: 1 }],
  ['m2_viuvas', 'recife_afogados', 1, { mar: 1 }], ['m2_farol_ossos', 'palacio_afogado', 1, { mar: 1 }],
  ['m2_farol_ossos', 'porto_ossos', 1.5, { mar: 1 }], ['m2_jangadas', 'palacio_afogado', 0.5, { mar: 1 }], ['m2_jangadas', 'm2_farol_ossos', 1, { mar: 1 }],
  ['m2_cascos', 'gruta_ondessa', 1, { mar: 1 }], ['m2_cascos', 'palacio_afogado', 1, { mar: 1 }], ['m2_harpias', 'ilha_sinos', 1, { mar: 1 }],
  /* O Limiar (só depois que ele se abre) */
  ['m2_ossario', 'cratera', 0.5, { oculta: 'limiar_aberto' }], ['m2_ossario', 'torre_sino', 0.5, { oculta: 'limiar_aberto' }],
  ['m2_esquecidos', 'cratera', 0.5, { oculta: 'limiar_aberto' }], ['m2_esquecidos', 'm2_ossario', 0.5, { oculta: 'limiar_aberto' }]
);

/* Lojas novas: só itens que existem em SRD.itens. */
Object.assign(LOJAS, {
  m2_mortalhas: { n: 'Barracas da Feira', itens: ['racao', 'pocao', 'antidoto', 'agua_benta', 'adaga', 'bordao', 'maca', 'funda', 'dardo', 'couro', 'gibao_peles'] },
  m2_botica: { n: 'Botica dos Bicos', itens: ['racao', 'pocao', 'pocao_maior', 'antidoto', 'agua_benta', 'adaga', 'bordao', 'couro'] },
  m2_caravana: { n: 'Armazém da Caravana', itens: ['racao', 'pocao', 'pocao_maior', 'antidoto', 'fogo_alquimico', 'cimitarra', 'rapieira', 'arco_curto', 'besta_mao', 'couro_batido', 'camisao_malha', 'escudo'] },
  m2_despojos: { n: 'Banca dos Despojos', itens: ['racao', 'pocao', 'espada_curta', 'espada_longa', 'machado_batalha', 'mangual', 'alabarda', 'lanca', 'besta_leve', 'arco_longo', 'couro_batido', 'camisao_malha', 'cota_escamas', 'cota_malha', 'escudo'] },
  m2_gelo: { n: 'Tendas do Degelo', itens: ['racao', 'pocao', 'pocao_maior', 'antidoto', 'gibao_peles', 'couro', 'machado_batalha', 'machadinha', 'lanca', 'arco_longo', 'escudo'] },
  m2_jangadas: { n: 'Bancas de Naufrágio', itens: ['racao', 'pocao', 'pocao_maior', 'antidoto', 'agua_benta', 'tridente', 'rapieira', 'cimitarra', 'arco_curto', 'besta_mao', 'couro_batido', 'escudo'] }
});

/* =====================================================================
   Segunda leva: mais lugares feitos à mão, para o mundo trinta vezes maior.
   ===================================================================== */
TERRENO.ilhas.push([0.025, 0.52, 0.018], [0.06, 0.25, 0.02], [0.095, 0.72, 0.016], [0.04, 0.86, 0.02], [0.03, 0.95, 0.02], [0.24, 0.885, 0.018], [0.35, 0.97, 0.02]);

Object.assign(LOCAIS, {
  /* ---------- Brumafunda ---------- */
  m2_no_cego: { n: 'Nó-Cego', reg: 'brumafunda', x: 0.345, y: 0.51, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'O Laço Frouxo',
    desc: 'Aldeia de cordoeiros no alto dos Outeiros, acima da névoa. Em cada porta pende uma corda de cânhamo trançado, e cada uma já serviu na forca da Encruzilhada antes de voltar para casa. As crianças aprendem os nós antes das letras, e o primeiro nó bem dado se comemora com sidra.' },
  m2_pousada_corda: { n: 'Pousada da Corda', reg: 'brumafunda', x: 0.445, y: 0.54, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'Pousada da Corda',
    desc: 'Estalagem de pedra na lombada da Serra da Corda, onde todo viajante recebe na porta um pedaço de corda. Pela lei da passagem, quem tem corda pode ser chamado a julgar. No pátio há sempre um condenado sentado num banco, pagando um cobre por hora para esperar um juiz com mais pena.' },
  m2_cartorio: { n: 'Cartório das Promessas', reg: 'brumafunda', x: 0.345, y: 0.655, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'O Selo de Cera',
    desc: 'Um casarão de tijolo de turfa onde se guarda o Livro das Promessas: cada página, um corpo vendido em vida, com o nome do comprador e o preço. No Turfal, o prometido é do comprador desde a hora da morte. Na fila da porta há velhos, mães e, nos últimos meses, mães com crianças pela mão.' },
  m2_casal_noivos: { n: 'Casal dos Noivos', reg: 'brumafunda', x: 0.27, y: 0.735, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'O Anel de Junco',
    desc: 'Aldeia da Várzea onde os viúvos se casam com os seus mortos, de anel de junco, para que eles fiquem deitados por amor. Os cemitérios são cercados por família e alagam na cheia. Quem casou com morto não herda, não vende e não casa de novo, e o barão cuida para que ninguém esqueça.' },
  m2_velario: { n: 'Velário', reg: 'brumafunda', x: 0.31, y: 0.80, tipo: 'vila', serv: ['taverna'], estalagem: 'A Vela Torta',
    desc: 'Aldeia de fazedores de barquinhos de vela, à beira do Lago das Velas. Cada morto da Várzea ganha um barco de casca com uma vela acesa, solto no lago na oitava noite. Se a vela apaga antes de chegar ao meio, o morto vai raspar. Os barqueiros vendem velas que não apagam, e são caras.' },
  m2_tres_arpoes: { n: 'Três Arpões', reg: 'brumafunda', x: 0.145, y: 0.73, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'O Arpão Torto',
    desc: 'Palafitas de juncais na ponta do Charco, onde o mar encontra o brejo e os mortos chegam salgados. Os pequenos arpoam, limpam e vendem os ossos na balança do cais. Desde que o mestre do cais baixou o preço pela metade, os assoalhos rangem de tanto osso guardado embaixo.' },
  m2_forja_funda: { n: 'Forja Funda', reg: 'brumafunda', x: 0.175, y: 0.63, tipo: 'vila', serv: ['taverna', 'ferreiro', 'quadro'], estalagem: 'O Fole Surdo',
    desc: 'A grande forja do pregueiro-mor do Malhadal, um galpão de pedra preta sobre a Costa das Escórias, onde quarenta foles sopram dia e noite. Os pregos de toda Brumafunda saem daqui em barris. Os ferreiros são surdos de tanto martelo e falam com as mãos, e ultimamente param de falar quando um estranho entra.' },

  /* ---------- Vale Pútrido ---------- */
  m2_defumadouro: { n: 'Defumadouro do Rio Verde', reg: 'vale_putrido', x: 0.375, y: 0.67, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'A Lasca',
    desc: 'Galpões de fumaça na beira do rio verde, onde os pescadores defumam o peixe por três dias, até virar couro. Ninguém come peixe do Vale de outro jeito. Quando a rede traz um peixe de escamas pretas, o pescador o devolve à água e cospe três vezes. Ultimamente as redes trazem muitos.' },
  m2_contadoria: { n: 'Contadoria', reg: 'vale_putrido', x: 0.415, y: 0.685, tipo: 'vila', serv: ['quadro'],
    desc: 'A casa dos contadores de doentes, os homens de lousa e carvão que passam de porta em porta anotando quem tosse. As listas da semana vão para o Lazareto e para a capitã de Ferro. Os contadores são recebidos com pão e cuspidos nas costas quando vão embora, e nenhum deles mora sozinho.' },
  m2_tabua_cal: { n: 'Tábua da Cal', reg: 'vale_putrido', x: 0.41, y: 0.755, tipo: 'marco',
    desc: 'Uma prancha comprida estendida por cima de uma vala de cal viva, onde se julgam as acusações de bruxaria do Vale. A acusada fica de pé no meio da tábua. Antes da sentença o padre pergunta "quem fala por ela?". Se ninguém fala, a tábua é virada.' },
  m2_patio_carregadores: { n: 'Pátio dos Carregadores', reg: 'vale_putrido', x: 0.475, y: 0.725, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'O alojamento dos condenados de Ferro que carregam os mortos para as Fossas, acorrentados de dois em dois, com argola de ferro no pescoço. Dormem em fileiras, cinzentos de cal da cabeça aos pés. Quando um deles morre, o par continua acorrentado a ele até o fim do turno.' },
  m2_jaula: { n: 'Jaula da Quarentena', reg: 'vale_putrido', x: 0.44, y: 0.595, tipo: 'marco',
    desc: 'Uma jaula de estacas do tamanho de um curral, junto à estrada que desce da Estacada, onde os recém-chegados esperam quarenta dias com o nome na lista do escrivão. A comida chega na ponta de uma vara. Quem tosse antes do quadragésimo dia volta a contar do um.' },
  m2_cordao: { n: 'Acampamento do Cordão', reg: 'vale_putrido', x: 0.50, y: 0.595, tipo: 'fortaleza', serv: ['taverna', 'quadro'], estalagem: 'O Pano de Vinagre',
    desc: 'Barracas de lona dos soldados de Ferro que guardam o cordão de estacas, do lado de fora. Bebem de pano no rosto e o levantam a cada gole. Há fogueiras de vigia de légua em légua, e na noite em que o cordão faz aniversário os soldados e os doentes ficam acordados juntos, olhando uns para os outros por cima das pontas.' },

  /* ---------- Terra Magra ---------- */
  m2_restolho: { n: 'Restolho', reg: 'terra_magra', x: 0.59, y: 0.66, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'A Espiga Torta',
    desc: 'Aldeia de respigadores, a gente que anda atrás dos ceifeiros catando as espigas caídas. A lei do Rei diz que espiga no chão é do Celeiro. Na entrada há um poste com as mãos secas dos que foram pegos, pregadas pelo pulso, uma ao lado da outra, como luvas num varal.' },
  m2_coletoria: { n: 'Coletoria do Rei', reg: 'terra_magra', x: 0.625, y: 0.56, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'Casa-forte de pedra onde moram os coletores de Ferro e onde se guardam os livros da dívida de cada aldeia. Na porta, um sino: quando ele toca, os coletores saem a cavalo, e nas aldeias as mães escondem o pão no colchão.' },
  m2_ermida_pao: { n: 'Ermida do Pão que Sobra', reg: 'terra_magra', x: 0.475, y: 0.825, tipo: 'templo',
    desc: 'Uma ermida de barro na beira do Cinzal onde um velho eremita dá pão a quem chega, todos os dias, sem cobrar e sem nunca faltar. As filas vêm de longe. Ninguém pergunta de onde vem a farinha, e o eremita não sai da ermida há onze anos.' },
  m2_granja_murada: { n: 'Granja Murada', reg: 'terra_magra', x: 0.685, y: 0.655, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'Uma herdade de muro alto e torres de vigia, a única de Terra Magra com porcos, galinhas e chaminé fumegando o ano inteiro. O dono é um nobre de Ferrumgard que nunca veio aqui. Os guardas atiram em quem chega perto do muro e, à noite, jogam por cima dele os restos da cozinha, para ver a briga.' },
  m2_cemiterio_palha: { n: 'Cemitério de Palha', reg: 'terra_magra', x: 0.515, y: 0.71, tipo: 'marco',
    desc: 'Os mortos da fome não têm madeira para caixão, e são enterrados enrolados em palha, de pé, para caber mais. O campo parece uma plantação de feixes. Quando venta, a palha assobia, e os de Grãoseco dizem que é a fome dos que estão embaixo, que não passou.' },
  m2_celeiro_queimado: { n: 'Celeiro Queimado', reg: 'terra_magra', x: 0.62, y: 0.75, tipo: 'masmorra',
    desc: 'O que sobrou de um celeiro do Rei que os lavradores incendiaram num inverno ruim, com os coletores trancados dentro. O Império enforcou uma aldeia inteira por isso. Hoje as ruínas servem de esconderijo a bandidos, a rebeldes e às coisas que comem os dois.',
    mas: { n: 'As Ruínas do Celeiro', nv: 4, salas: 6, tema: 'fortaleza', inim: [[['bandido', 3]], [['larva_fome', 3]], [['carnical', 2]], [['capitao_bandido', 1], ['bandido', 1]]], chefe: [['carnical', 2], ['larva_fome', 2]], tesouro: 3 } },
  m2_cruz_coletor: { n: 'Cruz do Coletor', reg: 'terra_magra', x: 0.56, y: 0.69, tipo: 'marco',
    desc: 'Uma cruz de ferro na beira da estrada, no lugar onde um coletor do Rei foi morto a foiçadas. A aldeia que havia ali foi arrasada, e a cruz ganhou os nomes de todos os moradores gravados, para que ninguém esqueça o preço. Os viajantes tiram o chapéu. Os de Terra Magra cospem.' },

  /* ---------- Cinzal ---------- */
  m2_sarjeta_ouro: { n: 'Sarjeta de Ouro', reg: 'cinzal', x: 0.655, y: 0.875, tipo: 'marco',
    desc: 'Uma ravina a leste de Qal-Vitra por onde escorre, há trezentos anos, o ouro derretido da cidade, num fio brilhante que endurece na pedra. É o veio mais rico do Cinzal e o mais disputado. Os catadores que trabalham ali usam luvas de couro molhado e não aceitam estranhos a menos de um tiro de pedra.' },
  m2_fornalha_ourives: { n: 'Fornalha dos Ourives', reg: 'cinzal', x: 0.565, y: 0.865, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'brasa', estalagem: 'O Cadinho',
    desc: 'Oficinas de ourives que refundem o ouro catado em Qal-Vitra e o batem em moedas dos quatro impérios, perfeitas, com a cara de cada imperador. Todo o mundo sabe. Ninguém prova. Os cunhos ficam escondidos em lugares diferentes a cada noite, e os ourives morrem cedo, de tanto respirar o que sai do cadinho.' },
  m2_portao_selos: { n: 'Portão dos Quatro Selos', reg: 'cinzal', x: 0.62, y: 0.905, tipo: 'ruina',
    desc: 'A porta sul de Qal-Vitra, que os quatro impérios fecharam na noite do fogo com quatro selos de bronze, um de cada coroa. As folhas de ferro ainda estão mornas. Do outro lado ainda se ouve bater, de tempos em tempos, e os selos continuam intactos, porque ninguém quer ser o primeiro a quebrar o dele.',
    mas: { n: 'Os Arcos do Portão', nv: 6, salas: 7, tema: 'cinzas', inim: [[['inquieto_chamas', 2]], [['brasa_viva', 4]], [['gargula', 1], ['inquieto_chamas', 1]], [['espectro', 2]]], chefe: [['inquieto_chamas', 3], ['espectro', 1]], tesouro: 4 } },
  m2_praia_vidro: { n: 'Praia de Vidro', reg: 'cinzal', x: 0.66, y: 0.925, tipo: 'marco',
    desc: 'Uma praia onde a areia virou vidro na noite do fogo, verde e cortante, e o mar nunca conseguiu desfazer. As ondas quebram com barulho de louça. Os pescadores do Cinzal andam ali de tamancos de madeira grossa e catam os peixes que o calor da água cozinha vivos na beira.' },
  m2_apagadores: { n: 'Aldeia dos Apagadores', reg: 'cinzal', x: 0.71, y: 0.905, tipo: 'vila', serv: ['taverna'], estalagem: 'O Balde',
    desc: 'Gente que há trezentos anos tenta apagar o fogo de Qal-Vitra, geração após geração, com baldes de água do mar e carroças de areia. Nunca apagaram uma única brasa. Não desistem. Dizem que, no dia em que pararem, o fogo sai da cidade.' },
  m2_farol_brasa: { n: 'Farol de Brasa', reg: 'cinzal', x: 0.41, y: 0.895, tipo: 'marco',
    desc: 'Um farol de pedra na ponta oeste do Cinzal, aceso com uma brasa de Qal-Vitra que nunca apaga. É a única luz que se vê do mar em toda a costa sul, e os navios do Coral têm ordem de não olhar para ela. O faroleiro é um velho catador que diz que alguém precisa ver o caminho, mesmo que seja proibido.' },

  /* ---------- Sahrim ---------- */
  m2_lagrimas: { n: 'Oásis das Lágrimas', reg: 'sahrim', x: 0.83, y: 0.73, tipo: 'vila', serv: ['taverna'], estalagem: 'A Lágrima Paga',
    desc: 'Na Cidade dos Mil Espelhos é proibido chorar em público. Aqui, não: este é o oásis onde se chora com licença, pagando a taxa na entrada, por hora. Há tendas para chorar sozinho, tendas para chorar em grupo e carpideiras de aluguel para quem esqueceu como se faz. A água da fonte é salgada.' },
  m2_medidores: { n: 'Colégio dos Medidores', reg: 'sahrim', x: 0.795, y: 0.595, tipo: 'templo', serv: ['quadro'],
    desc: 'A escola onde se formam os escrivães do tributo, os que sabem olhar nos olhos de alguém e dizer quanto ele lembra. Aprendem praticando em gente que não pode recusar. Os formados recebem um espelho de bolso com o selo do Imperador e nunca mais se olham nele.' },
  m2_caravana_parada: { n: 'A Caravana Parada', reg: 'sahrim', x: 0.72, y: 0.625, tipo: 'vila', serv: ['taverna', 'loja'], loja: 'm2_caravana', estalagem: 'A Tenda do Meio',
    desc: 'Uma caravana de trezentos camelos que parou no meio do deserto há vinte anos e nunca mais andou. Os mercadores esqueceram para onde iam e vivem nas tendas, vendendo a carga aos poucos. Todo dia de manhã alguém grita "amanhã partimos", e todo mundo concorda.' },
  m2_ilim_sar: { n: 'Ruínas de Ilim-Sar', reg: 'sahrim', x: 0.905, y: 0.48, tipo: 'ruina',
    desc: 'Uma cidade de pedra amarela que não está em nenhum mapa e em nenhum livro do Arquivo. Os gnomos dizem que ela nunca existiu. As casas ainda têm panelas no fogão e roupa no varal, secas há cem anos, e nas paredes alguém riscou, milhares de vezes, a mesma palavra, que ninguém sabe ler.',
    mas: { n: 'As Ruas Apagadas', nv: 7, salas: 7, tema: 'areia', inim: [[['mumia', 1], ['escaravelho', 2]], [['reflexo', 2]], [['espectro', 2]], [['aparicao', 1]]], chefe: [['aparicao', 1], ['mumia', 2]], tesouro: 5 } },
  m2_tenda_lembrancas: { n: 'Tenda das Lembranças Falsas', reg: 'sahrim', x: 0.765, y: 0.725, tipo: 'marco',
    desc: 'Uma tenda de listras na estrada do Oásis dos Vazios, onde uma contadora de histórias vende aos esquecidos o passado que eles perderam. Não é o deles: é um passado bom, inventado sob medida, com mãe, casa e nome. Os Vazios saem dali sorrindo, e alguns voltam toda semana para ouvir de novo.' },
  m2_dunas_cantantes: { n: 'Dunas Cantantes', reg: 'sahrim', x: 0.66, y: 0.755, tipo: 'marco',
    desc: 'Dunas altas na borda oeste do deserto, que cantam quando o vento passa. Os nômades dizem que a areia guarda as vozes de quem morreu de sede e que, prestando atenção, dá para ouvir nomes. Há quem acampe semanas ali, à espera de um nome só.' },

  /* ---------- Durnhal ---------- */
  m2_escola_brasa: { n: 'Escola de Brasa', reg: 'durnhal', x: 0.22, y: 0.38, tipo: 'templo', serv: ['quadro'],
    desc: 'A escola onde os filhos de Durnhal aprendem o Código antes das letras e a delação antes do Código. Uma vez por ano há um concurso de recitação, e o prêmio é uma ração dobrada para a família inteira. Aos sete anos, no pátio, as crianças recebem a marca, e os pais assistem de pé.' },
  m2_bolsa_delacoes: { n: 'Bolsa das Delações', reg: 'durnhal', x: 0.355, y: 0.32, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'O Consta',
    desc: 'Um mercado coberto onde se compram e se vendem delações, como se vende trigo. Uma delação boa, com testemunha, vale o preço de um porco. Os corretores anotam tudo em livros com selo e cobram dez por cento. O Império chama isso de ordem. Os corretores chamam de comércio.' },
  m2_vila_carrasca: { n: 'Vila Carrasca', reg: 'durnhal', x: 0.245, y: 0.24, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'A Mão Limpa',
    desc: 'A aldeia dos carrascos do Império, nas encostas entre Ferrumgard e o Monte. Ninguém de fora come com eles, casa com eles ou toca no pão que eles tocam. Por isso se casam entre si há doze gerações e têm todos o mesmo queixo. São as pessoas mais honestas de Durnhal: nunca precisaram mentir para ninguém.' },
  m2_vau_ferrugem: { n: 'Vau do Ferrugem', reg: 'durnhal', x: 0.185, y: 0.475, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'A Água Vermelha',
    desc: 'Aldeia de balseiros num vau do Rio Ferrugem, de água ruiva de tanto ferro. Toda travessia é registrada num livro e jurada diante de um escrivão: quem é, de onde vem, para onde vai. Quem mente sobre a travessia sente a marca queimar no peito no meio do rio, e os balseiros sabem ler isso nos rostos.' },
  m2_vila_corrente: { n: 'Vila Corrente', reg: 'durnhal', x: 0.31, y: 0.48, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'O Elo do Meio',
    desc: 'Uma aldeia em que cada casa está presa à vizinha por uma corrente de ferro, de porta a porta, numa volta só. Foi o castigo do Império depois que três famílias fugiram numa noite. Se alguém foge de novo, todas as casas pagam. Os moradores vigiam uns aos outros melhor do que qualquer soldado.' },
  m2_fojo: { n: 'Fojo dos Lobos', reg: 'durnhal', x: 0.145, y: 0.295, tipo: 'vila', serv: ['quadro'],
    desc: 'Um povoado de tratadores nas colinas a oeste de Ferrumgard, em volta de um fosso enorme onde o Império cria os lobos de caça das patrulhas. Os lobos comem o que desce das forcas da cidade. Os tratadores dizem que os bichos aprenderam a reconhecer o cheiro de quem vai ser enforcado na semana.' },

  /* ---------- Aelvarin ---------- */
  m2_bercario: { n: 'Berçário de Seiva', reg: 'aelvarin', x: 0.78, y: 0.125, tipo: 'templo',
    desc: 'Uma casa de vidro verde no alto da floresta, onde se criam as raras crianças élficas de Aelvarin. As amas são humanas, escolhidas nas aldeias pela saúde. Elas amamentam por três anos e voltam para casa de cabelo branco. As crianças élficas nunca adoecem, e choram muito pouco.' },
  m2_sedaria: { n: 'Sedaria das Aranhas', reg: 'aelvarin', x: 0.94, y: 0.325, tipo: 'masmorra',
    desc: 'Uma encosta de árvores mortas, embrulhadas em teia do chão às copas, onde os elfos criam aranhas gigantes para tirar a seda das roupas da corte. Os fiadores de seda são humanos endividados com o Dízimo. Trabalham presos por uma corda à cintura, e a corda nem sempre é puxada a tempo.',
    mas: { n: 'As Teias da Encosta', nv: 5, salas: 6, tema: 'floresta', inim: [[['aranha_gigante', 2]], [['aranha_gigante', 3]], [['driade', 2]], [['aranha_gigante', 1], ['arvore_desperta', 1]]], chefe: [['aranha_gigante', 4]], tesouro: 3 } },
  m2_bodega: { n: 'Bodega da Seiva Roubada', reg: 'aelvarin', x: 0.695, y: 0.285, tipo: 'vila', serv: ['taverna', 'loja', 'quadro'], loja: 'vila', estalagem: 'O Gole Torto',
    desc: 'Uma taverna de troncos escondida entre o Bosque dos Enforcados e a Clareira, onde se vende, num copinho de casca, a seiva roubada dos canais de Coração-de-Seiva. Um gole devolve aos humanos uns dias dos anos que lhes tiraram. É o crime mais caro da floresta, e a bodega está sempre cheia.' },
  m2_asilo_raiz: { n: 'Asilo da Raiz', reg: 'aelvarin', x: 0.84, y: 0.42, tipo: 'templo', serv: ['templo'],
    desc: 'Uma casa comprida de madeira onde uma irmã humana cuida dos que pagaram ao Dízimo quase tudo: gente de vinte e cinco anos com corpo de noventa, que não consegue mais trabalhar nem voltar para casa. Eles passam o dia sentados ao sol, contando o tempo que falta. A conta é curta.' },
  m2_portal_espinhos: { n: 'Portal de Espinhos', reg: 'aelvarin', x: 0.74, y: 0.335, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'Um arco de espinheiros vivos na estrada do sul de Coração-de-Seiva, onde todo humano que quer entrar na capital é inspecionado pelos Mordomos: dentes, olhos, mãos e os anos que ainda tem para dar. Os que têm poucos são mandados de volta. Os que têm muitos às vezes não voltam.' },
  m2_salao_banquetes: { n: 'Salão dos Banquetes Eternos', reg: 'aelvarin', x: 0.78, y: 0.195, tipo: 'palacio',
    desc: 'O salão de um senhor élfico onde o banquete começou há sessenta anos e não terminou. Os convidados se revezam, dormem nas almofadas, acordam e voltam a comer. Os criados humanos que serviram o primeiro prato estão mortos de velhice. Os netos deles servem agora.' },

  /* ---------- Planície Rubra ---------- */
  m2_recrutamento: { n: 'Mesa dos Alistados', reg: 'planicie_rubra', x: 0.52, y: 0.26, tipo: 'fortaleza', serv: ['quadro'],
    desc: 'Uma mesa comprida debaixo de um toldo, no meio do campo, onde os dois exércitos alistam gente, um de cada lado da mesa. Pagam o primeiro soldo adiantado. Os mortos da semana também fazem fila, por costume, e o escrivão anota os nomes deles de novo, numa coluna à parte.' },
  m2_bosque_partido: { n: 'Bosque Partido', reg: 'planicie_rubra', x: 0.61, y: 0.335, tipo: 'ruina',
    desc: 'A borda da floresta élfica, onde as árvores foram queimadas pela metade em todas as gerações da guerra. Os troncos são pretos de um lado e verdes do outro. Os arqueiros da Seiva vigiam do lado verde, e os de Ferro cavaram do lado preto. No meio, uma faixa de cinza onde nada cresce e tudo apodrece.' },
  m2_maes_lanca: { n: 'Vila das Mães de Lança', reg: 'planicie_rubra', x: 0.40, y: 0.395, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'O Lenço Branco',
    desc: 'Uma aldeia sem homens entre quinze e cinquenta anos: foram todos para a linha. Toda manhã as mães saem com lenços brancos para a beira do campo, procurando entre os mortos que voltam para a linha os rostos dos filhos. Quando acham, chamam pelo nome. Quase nunca adianta.' },
  m2_tumba_soldado: { n: 'Tumba do Primeiro Soldado', reg: 'planicie_rubra', x: 0.64, y: 0.445, tipo: 'marco',
    desc: 'Um monte de terra vermelha com um homem de pé em cima, de armadura antiga, apoiado numa lança. É o primeiro soldado que caiu na guerra, há quatro gerações, e que levantou na manhã seguinte e voltou para o posto. Ele não ataca ninguém. Ele espera a ordem de recuar, e ninguém vivo sabe dá-la.' },
  m2_ninho_orfaos: { n: 'Ninho dos Órfãos', reg: 'planicie_rubra', x: 0.575, y: 0.455, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'O Ninho',
    desc: 'Um acampamento de crianças sem pais, nos restos de um forte de madeira. Vivem do que tiram dos mortos antes dos corvos e têm um chefe de catorze anos, uma lei própria e um cemitério próprio, onde enterram bem quem os adultos deixaram no campo. São os únicos na Planície que não enterram de qualquer jeito.' },
  m2_pantano_sangue: { n: 'Pântano de Sangue', reg: 'planicie_rubra', x: 0.475, y: 0.325, tipo: 'masmorra',
    desc: 'Uma baixada onde o sangue de quatro gerações escorreu e ficou. A lama é vermelha e quente, e borbulha. Os soldados dos dois lados contornam o lugar, mesmo em carga, e os que caem ali dentro não voltam para a linha na manhã seguinte. Voltam outra coisa.',
    mas: { n: 'A Lama Vermelha', nv: 5, salas: 6, tema: 'pantano', inim: [[['esqueleto', 3]], [['carnical', 2]], [['sepulcral', 1]], [['zumbi_peste', 3]]], chefe: [['sepulcral', 1], ['carnical', 2]], tesouro: 3 } },
  m2_banca_orelhas: { n: 'Banca das Orelhas', reg: 'planicie_rubra', x: 0.545, y: 0.385, tipo: 'marco',
    desc: 'A tenda do pagador, onde os mercenários recebem por cabeça, e a prova da cabeça é a orelha. Orelha pontuda vale o dobro. O pagador pesa, conta e paga em moedas de qualquer império, e tem uma faca para conferir se a orelha é fresca. Há quem traga orelhas que não vieram do campo.' },

  /* ---------- Ermo Branco ---------- */
  m2_abrigo_passo: { n: 'Abrigo do Passo', reg: 'ermo_branco', x: 0.375, y: 0.205, tipo: 'marco',
    desc: 'Uma cabana de pedra no passo entre Durnhal e o Ermo, com uma lei mais velha que os impérios: quem usa a lenha do abrigo deixa lenha para o próximo. Nas paredes, os nomes dos que cumpriram, riscados a faca. Na porta, os de quem não cumpriu, e os do viajante seguinte, que chegou e não achou nada.' },
  m2_lar_comprido: { n: 'Lar Comprido', reg: 'ermo_branco', x: 0.29, y: 0.125, tipo: 'vila', serv: ['taverna'], estalagem: 'O Lar Comprido',
    desc: 'Uma aldeia que é uma casa só: um salão de troncos de cem passos, onde a aldeia inteira dorme junta, em volta de um fogo único, para não gastar lenha. Os velhos e as crianças dormem no meio. Quem quebrou a lei da aldeia dorme na ponta, junto à porta. Na primavera, às vezes, a ponta está vazia.' },
  m2_camara_espera: { n: 'Câmara dos que Esperam', reg: 'ermo_branco', x: 0.435, y: 0.09, tipo: 'marco',
    desc: 'Uma gruta de gelo onde os do norte guardam os seus mortos de pé, enfileirados, à espera de um degelo que amoleça a terra para a cova. O degelo nunca vem. Alguns esperam há duzentos anos, de olhos abertos e geada nos cílios, e as famílias ainda vêm visitar e contar as novidades.' },
  m2_pesqueiro: { n: 'Buracos de Pesca', reg: 'ermo_branco', x: 0.53, y: 0.13, tipo: 'vila', serv: ['taverna', 'quadro'], estalagem: 'A Linha Fina',
    desc: 'Um acampamento de pescadores na beira do Lago Congelado, que abrem buracos no gelo e descem linhas para o escuro. Os peixes de lá são brancos e cegos. Às vezes a linha sobe com outra coisa, e os pescadores cortam o fio sem olhar, por costume. Às vezes alguém olha.' },
  m2_mirante_aurora: { n: 'Mirante da Aurora', reg: 'ermo_branco', x: 0.615, y: 0.08, tipo: 'marco',
    desc: 'Um rochedo alto no extremo norte, de onde a aurora verde parece um olho aberto sobre o mundo. Há gente que sobe até ali para ser vista por ele. Na pedra do topo há marcas de joelhos gastas fundo, e um anel de corpos sentados, congelados de rosto para o céu, que ninguém tem coragem de tirar.' },
  m2_baia_navios: { n: 'Baía dos Navios Presos', reg: 'ermo_branco', x: 0.185, y: 0.085, tipo: 'masmorra',
    desc: 'Uma baía no noroeste onde o mar congelou de uma vez, com uma frota inteira dentro. Os mastros saem do gelo como árvores sem folhas. As tripulações ainda estão a bordo, nos postos, e nas noites sem vento se ouve o sino de um dos navios marcando o turno.',
    mas: { n: 'Os Conveses de Gelo', nv: 5, salas: 6, tema: 'gelo', inim: [[['esqueleto', 3]], [['espectro', 1], ['esqueleto', 1]], [['lobo_inverno', 1]], [['sepulcral', 1]]], chefe: [['sepulcral', 1], ['espectro', 2]], tesouro: 4 } },

  /* ---------- Marés Cinzentas ---------- */
  m2_salgadores: { n: 'Ilha dos Salgadores', reg: 'mares_cinzentas', x: 0.025, y: 0.52, tipo: 'vila', serv: ['taverna', 'quadro', 'porto'], estalagem: 'O Barril',
    desc: 'Uma ilha de galpões compridos onde os afogados que o mar devolve são salgados em barris, para não levantar. O sal vem de Sahrim, por contrabando. Os barris ficam empilhados até o teto, com o nome escrito a giz, e as famílias vêm de barco no aniversário, bater na tampa e contar as novidades.' },
  m2_cais_coral: { n: 'Cais do Coral', reg: 'mares_cinzentas', x: 0.06, y: 0.25, tipo: 'fortaleza', serv: ['quadro', 'porto'],
    desc: 'O porto de guerra da Imperatriz no mar do norte, um cais de coral negro com doze barcas de casco fundo, pintadas de branco. São as barcas do Tributo. Na véspera da lua nova elas saem todas juntas, de vela cheia e sem luz, e voltam na manhã seguinte mais leves.',
    mas: { n: 'Os Porões do Cais', nv: 7, salas: 6, tema: 'mar', inim: [[['sahuagin', 4]], [['afogado', 2]], [['harpia', 2], ['sahuagin', 2]], [['afogado', 1], ['espectro', 1]]], chefe: [['afogado_real', 1], ['sahuagin', 3]], tesouro: 4 } },
  m2_ilha_algas: { n: 'Ilha das Algas', reg: 'mares_cinzentas', x: 0.095, y: 0.72, tipo: 'vila', serv: ['taverna', 'loja', 'porto'], loja: 'm2_jangadas', estalagem: 'A Alga Seca',
    desc: 'Uma ilha baixa e pobre, de gente que planta alga em cordas esticadas entre estacas, na água rasa. A alga seca vira pão, sopa, telhado e remédio. Os algueiros dizem que a alga cresce melhor onde a água tem um corpo por baixo, e por isso ninguém reclama quando o mar leva alguém para perto das cordas.' },
  m2_torre_coral: { n: 'Torre de Coral', reg: 'mares_cinzentas', x: 0.04, y: 0.86, tipo: 'templo', serv: ['templo'],
    desc: 'Uma torre que não foi construída: cresceu, de coral branco, num rochedo a oeste do Palácio Afogado. Lá dentro vivem os sacerdotes do Véu, que escutam com conchas encostadas na parede o que se diz do outro lado. Eles sabem o nome de todas as crianças que o mar levou, e não dizem a ninguém.' },
  m2_naufragio_rei: { n: 'Naufrágio do Rei', reg: 'mares_cinzentas', x: 0.03, y: 0.95, tipo: 'masmorra',
    desc: 'O casco de um navio de três mastros encalhado num recife do sudoeste, com a proa de ouro voltada para cima. Era o navio de um rei de que ninguém lembra o nome, afundado com a corte e o tesouro. A maré baixa deixa entrar por algumas horas. O rei ainda dá audiências no porão.',
    mas: { n: 'O Porão do Rei', nv: 8, salas: 7, tema: 'mar', inim: [[['afogado', 3]], [['sahuagin', 4]], [['espectro', 2]], [['afogado_real', 1]]], chefe: [['afogado_real', 1], ['afogado', 3]], tesouro: 5 } },
  m2_ilha_cantos: { n: 'Ilha dos Cantos', reg: 'mares_cinzentas', x: 0.24, y: 0.885, tipo: 'vila', serv: ['taverna', 'porto'], estalagem: 'A Voz Rouca',
    desc: 'Uma ilha de cantores. À noite, os afogados cantam debaixo da água, e os ilhéus aprendem as canções deles e as vendem nos portos. São as canções mais bonitas do mundo. Quem as canta em terra por muito tempo começa a sentir sede de água salgada.' },
  m2_rochedo_lua: { n: 'Rochedo da Lua Nova', reg: 'mares_cinzentas', x: 0.35, y: 0.97, tipo: 'marco',
    desc: 'Um rochedo liso ao sul de Brumafunda, com argolas de ferro chumbadas na pedra, onde as ilhas pequenas do sul entregam o Tributo nas noites de lua nova. Entre uma lua e outra, as mães vêm de barco deixar flores nas argolas. As flores secam. As argolas, não.' },

  /* ---------- O Limiar ---------- */
  m2_sinos_enterrados: { n: 'Campo dos Sinos Enterrados', reg: 'limiar', x: 0.58, y: 0.555, tipo: 'marco',
    desc: 'Um campo de sinos de bronze enterrados até a boca na terra quente, centenas deles, de todos os tamanhos, de cidades que já não existem. Nenhum tem badalo. Quando o chão treme, eles soam todos ao mesmo tempo, baixinho, uma nota só.' },
  m2_pegadas: { n: 'Pegadas de Ninguém', reg: 'limiar', x: 0.465, y: 0.515, tipo: 'marco',
    desc: 'Na borda oeste da cratera, a terra mole guarda pegadas que descem em direção ao centro: milhares, de pés descalços, de botas, de cascos, de patas. Nenhuma volta. A chuva não as apaga, e as mais novas ainda estão úmidas.' }
});

ESTRADAS.push(
  /* Brumafunda */
  ['m2_no_cego', 'encruzilhada', 0.5], ['m2_no_cego', 'palicada', 1], ['m2_pousada_corda', 'encruzilhada', 0.5],
  ['m2_pousada_corda', 'lazareto', 1], ['m2_cartorio', 'vau_lapides', 1], ['m2_cartorio', 'moinho_corvos', 0.5],
  ['m2_cartorio', 'abadia_ilvane', 0.5], ['m2_casal_noivos', 'vau_lapides', 1], ['m2_casal_noivos', 'charco_juncos', 1],
  ['m2_velario', 'brejo_cinzento', 1], ['m2_velario', 'm2_casal_noivos', 1],
  ['m2_tres_arpoes', 'charco_juncos', 0.5], ['m2_tres_arpoes', 'porto_ossos', 0.5], ['m2_forja_funda', 'porto_ossos', 0.5],
  ['m2_forja_funda', 'cemiterio_velho', 0.5], ['m2_forja_funda', 'm2_gafaria', 0.5],
  /* Vale Pútrido */
  ['m2_defumadouro', 'lazareto', 0.5], ['m2_defumadouro', 'abadia_ilvane', 0.5], ['m2_contadoria', 'lazareto', 0.5],
  ['m2_contadoria', 'fossas', 0.5], ['m2_tabua_cal', 'fossas', 0.5], ['m2_tabua_cal', 'm2_contadoria', 1],
  ['m2_patio_carregadores', 'fossas', 0.5], ['m2_patio_carregadores', 'graoseco', 1], ['m2_jaula', 'm2_poco_doce', 0.5],
  ['m2_jaula', 'encruzilhada', 1], ['m2_cordao', 'graoseco', 1], ['m2_cordao', 'encruzilhada', 1.5],
  /* Terra Magra */
  ['m2_restolho', 'graoseco', 0.5], ['m2_restolho', 'celeiro_rei', 0.5], ['m2_coletoria', 'estalagem_meio', 0.5],
  ['m2_coletoria', 'celeiro_rei', 0.5], ['m2_coletoria', 'm2_eira', 1], ['m2_ermida_pao', 'posto_brasa', 0.5],
  ['m2_ermida_pao', 'aldeia_criancas', 1], ['m2_granja_murada', 'celeiro_rei', 1], ['m2_granja_murada', 'mil_espelhos', 1],
  ['m2_cemiterio_palha', 'graoseco', 0.5], ['m2_cemiterio_palha', 'm2_patio_carregadores', 0.5], ['m2_celeiro_queimado', 'posto_brasa', 1],
  ['m2_celeiro_queimado', 'mesa_vorragh', 0.5], ['m2_cruz_coletor', 'graoseco', 0.5], ['m2_cruz_coletor', 'celeiro_rei', 1],
  ['m2_cruz_coletor', 'm2_restolho', 0.5],
  /* Cinzal */
  ['m2_sarjeta_ouro', 'qal_vitra', 0.5], ['m2_sarjeta_ouro', 'm2_portao_selos', 0.5], ['m2_fornalha_ourives', 'posto_brasa', 0.5],
  ['m2_fornalha_ourives', 'qal_vitra', 0.5], ['m2_fornalha_ourives', 'm2_mosteiro_cinza', 0.5], ['m2_portao_selos', 'qal_vitra', 0.5],
  ['m2_portao_selos', 'm2_praia_vidro', 0.5], ['m2_praia_vidro', 'm2_apagadores', 0.5], ['m2_apagadores', 'm2_poco_brasas', 0.5],
  ['m2_farol_brasa', 'm2_vidrados', 1], ['m2_farol_brasa', 'm2_carpideiras', 1],
  /* Sahrim */
  ['m2_lagrimas', 'mil_espelhos', 1], ['m2_lagrimas', 'dunas_vidro', 1], ['m2_medidores', 'mil_espelhos', 1],
  ['m2_medidores', 'arquivo_areia', 1], ['m2_caravana_parada', 'mil_espelhos', 1], ['m2_caravana_parada', 'm2_medidores', 1],
  ['m2_ilim_sar', 'm2_minas_prata', 1], ['m2_ilim_sar', 'm2_farol_espelho', 1], ['m2_tenda_lembrancas', 'oasis_vazios', 0.5],
  ['m2_tenda_lembrancas', 'mil_espelhos', 0.5], ['m2_dunas_cantantes', 'oasis_vazios', 0.5], ['m2_dunas_cantantes', 'm2_tenda_lembrancas', 1],
  /* Durnhal */
  ['m2_escola_brasa', 'ferrumgard', 1], ['m2_escola_brasa', 'forca_alta', 1], ['m2_bolsa_delacoes', 'forca_alta', 1],
  ['m2_bolsa_delacoes', 'm2_placas', 1], ['m2_vila_carrasca', 'ferrumgard', 0.5], ['m2_vila_carrasca', 'monte_juramento', 0.5],
  ['m2_vau_ferrugem', 'minas_durn', 1.5], ['m2_vau_ferrugem', 'm2_escola_brasa', 1], ['m2_vila_corrente', 'palicada', 0.5],
  ['m2_vila_corrente', 'forca_alta', 1], ['m2_fojo', 'ferrumgard', 1], ['m2_fojo', 'minas_durn', 1],
  /* Aelvarin */
  ['m2_bercario', 'roca_fiandeira', 1], ['m2_bercario', 'm2_minas_brancas', 1], ['m2_sedaria', 'm2_ambar', 1],
  ['m2_sedaria', 'm2_pouso_cacadores', 1], ['m2_bodega', 'bosque_enforcados', 1], ['m2_bodega', 'clareira_dizimo', 1],
  ['m2_asilo_raiz', 'm2_folhavelha', 0.5], ['m2_portal_espinhos', 'coracao_seiva', 1], ['m2_portal_espinhos', 'clareira_dizimo', 0.5],
  ['m2_salao_banquetes', 'coracao_seiva', 0.5], ['m2_salao_banquetes', 'roca_fiandeira', 0.5],
  /* Planície Rubra */
  ['m2_recrutamento', 'campo_espadas', 1], ['m2_bosque_partido', 'campo_espadas', 1], ['m2_bosque_partido', 'clareira_dizimo', 1],
  ['m2_maes_lanca', 'ponte_partida', 0.5], ['m2_maes_lanca', 'acampamento_rubro', 1], ['m2_maes_lanca', 'palicada', 0.5],
  ['m2_tumba_soldado', 'estalagem_meio', 0.5], ['m2_tumba_soldado', 'm2_ninho_orfaos', 1], ['m2_ninho_orfaos', 'estalagem_meio', 0.5],
  ['m2_ninho_orfaos', 'm2_banca_orelhas', 1], ['m2_pantano_sangue', 'acampamento_rubro', 0.5], ['m2_pantano_sangue', 'campo_espadas', 0.5],
  ['m2_pantano_sangue', 'm2_recrutamento', 1], ['m2_banca_orelhas', 'campo_espadas', 0.5], ['m2_banca_orelhas', 'acampamento_rubro', 1],
  /* Ermo Branco */
  ['m2_abrigo_passo', 'ultimo_fogo', 0.5], ['m2_abrigo_passo', 'monte_juramento', 1], ['m2_lar_comprido', 'torre_norte', 0.5],
  ['m2_lar_comprido', 'ultimo_fogo', 1], ['m2_camara_espera', 'ultimo_fogo', 0.5], ['m2_camara_espera', 'lago_hrimvald', 0.5],
  ['m2_pesqueiro', 'lago_hrimvald', 1], ['m2_pesqueiro', 'm2_camara_espera', 1], ['m2_mirante_aurora', 'm2_sono_frio', 0.5],
  ['m2_mirante_aurora', 'lago_hrimvald', 1], ['m2_baia_navios', 'torre_norte', 0.5], ['m2_baia_navios', 'm2_mesa_posta', 1],
  /* Marés Cinzentas (barco) */
  ['m2_salgadores', 'ilha_sinos', 1, { mar: 1 }], ['m2_salgadores', 'm2_pedreira_furos', 1, { mar: 1 }], ['m2_cais_coral', 'm2_harpias', 1, { mar: 1 }],
  ['m2_cais_coral', 'ilha_sinos', 1.5, { mar: 1 }], ['m2_ilha_algas', 'porto_ossos', 0.5, { mar: 1 }], ['m2_ilha_algas', 'recife_afogados', 0.5, { mar: 1 }],
  ['m2_torre_coral', 'm2_jangadas', 1, { mar: 1 }], ['m2_torre_coral', 'recife_afogados', 1, { mar: 1 }], ['m2_naufragio_rei', 'm2_torre_coral', 1, { mar: 1 }],
  ['m2_ilha_cantos', 'palacio_afogado', 1, { mar: 1 }], ['m2_ilha_cantos', 'gruta_ondessa', 0.5, { mar: 1 }],
  ['m2_rochedo_lua', 'gruta_ondessa', 1, { mar: 1 }], ['m2_rochedo_lua', 'm2_cascos', 1.5, { mar: 1 }],
  /* O Limiar */
  ['m2_sinos_enterrados', 'm2_esquecidos', 0.5, { oculta: 'limiar_aberto' }],
  ['m2_pegadas', 'cratera', 0.5, { oculta: 'limiar_aberto' }], ['m2_pegadas', 'torre_sino', 0.5, { oculta: 'limiar_aberto' }]
);
