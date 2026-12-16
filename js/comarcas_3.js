/* Crônicas de Vaelmor — comarcas (parte 3): Aelvarin e Planície Rubra.
   Carregado depois de js/comarcas.js, que cria COMARCAS. Formato e regras no cabeçalho de lá.
   Teste: node tools/teste_comarcas.js */
'use strict';

Object.assign(COMARCAS, {
  /* ======================================================================
     AELVARIN
     ====================================================================== */
  ael_orla_gaivotas: {
    reg: 'aelvarin', n: 'Orla das Gaivotas',
    centro: [0.774, 0.159],
    resumo: 'A Orla das Gaivotas é a costa norte de Aelvarin, onde a floresta eterna desce até um mar frio e o vento salgado queima as folhas que em nenhum outro lugar caem. Os elfos quase não vêm aqui, porque o sal envelhece as árvores e lembra a eles o que é o tempo, e por isso as aldeias de pescadores humanos da Orla são as únicas da região onde se pesca sem licença. Também por isso a Orla é a porta dos fugitivos do Dízimo: barcos pequenos atravessam à noite para as costas geladas do norte, e os caçadores do Pouso descem com as corujas para pegá-los na praia. Os orleiros vivem entre pagar os anos e ajudar quem foge, e não podem fazer as duas coisas por muito tempo.',
    senhor: { n: 'Danel Freixo', titulo: 'mordomo da orla', desc: 'Mordomo da Colheita das aldeias da costa, um humano de cabelo ainda castanho que conta os barcos de cada aldeia toda manhã e manda queimar os que faltam. Dizem que ele mesmo levou fugitivos para o norte antes de virar mordomo, e que por isso sabe onde procurar.' },
    povo: 'orleiros (os da costa; os clareiros dizem os salgados)',
    fala: 'Falam alto por causa do vento e misturam à fala da floresta palavras de pescador, cortando as frases como quem puxa rede. Chamam o fugitivo de "passageiro" e o norte gelado de "a outra margem": "Tem passageiro na praia esta noite" e "Quem vai para a outra margem não volta para buscar o resto."',
    costumes: [
      'Os orleiros pintam os barcos de verde-folha para que pareçam moita vistos do alto, porque as corujas dos caçadores enxergam cor de longe.',
      'Quando uma família ajuda um passageiro a atravessar, pendura um anzol sem isca na porta por uma semana, e os vizinhos que entendem deixam peixe na soleira.',
      'Os mortos da Orla não vão para a árvore da praça: são postos num barco furado com um peixe na mão e soltos na maré, porque o mar, dizem, não cobra anos.'
    ],
    prato: { n: 'Peixe de folha', desc: 'Peixe frio do norte embrulhado em folha larga da floresta e assado na brasa de um buraco na areia, longe da vista. É o único peixe que se come sem pagar anos de licença, e por isso tem gosto de pequena vitória.' },
    bebida: { n: 'Aguardente de alga', desc: 'Aguardente forte de alga fermentada com mel silvestre, destilada escondida nas grutas da costa em alambiques de cobre roubado. Deixa a boca salgada por um dia inteiro.' },
    santo: { n: 'O Barqueiro das Gaivotas', desc: 'Um pescador que, conta-se, levou cem fugitivos para o norte numa única noite de tempestade, voltou sozinho e foi pendurado pelos pulsos num pinheiro da praia, onde as gaivotas fizeram ninho nele. Os orleiros não dizem o nome dele em voz alta, mas jogam uma espinha de peixe ao pé do pinheiro quando passam.', rito: 'Antes de cada travessia noturna, quem vai remar molha os dedos no mar e toca a testa de cada passageiro dizendo "o mar não cobra", e ninguém fala mais nada até o outro lado.' },
    lei: 'Na Orla, a aldeia que perde um barco sem explicação paga em anos o preço de um fugitivo, porque o barco que falta foi para o norte. Quem é pego levando passageiro é pendurado no pinheiro da praia, de frente para o mar, até as gaivotas terminarem.',
    conflito: 'Depois de uma fuga grande no último outono, a Seiva mandou queimar metade dos barcos da Orla e proibiu a pesca noturna, e os orleiros não sabem se vão comer no inverno. Os caçadores do Pouso montaram vigias nas falésias, e as aldeias precisam decidir se continuam levando passageiros com os poucos barcos que restaram.',
    marcos: [
      { n: 'Costa das Gaivotas', tipo: 'costa', x: 0.799, y: 0.104, desc: 'Uma costa de falésias cinzentas e praias de seixo onde as gaivotas fazem ninho aos milhares e onde a floresta termina de repente, como cortada a faca. O barulho das aves cobre o de qualquer remo.' },
      { n: 'Pinhal Salgado', tipo: 'floresta', x: 0.764, y: 0.126, desc: 'Um pinhal de árvores tortas e meio peladas pelo vento do mar, as únicas árvores de Aelvarin que perdem as folhas. Os elfos não entram nele e não dizem por quê.' },
      { n: 'Cabo dos Passageiros', tipo: 'costa', x: 0.849, y: 0.146, desc: 'O cabo mais ao norte da Orla, de onde se vê, nos dias claros, a linha branca das costas geladas do outro lado. Os barcos dos fugitivos saem dali nas noites sem lua.' },
      { n: 'Colinas Nuas', tipo: 'serra', x: 0.726, y: 0.146, desc: 'Morros de capim duro e pedra, sem árvore nenhuma, entre a floresta e o mar, onde os caçadores do Pouso fazem vigia com as corujas. De cima se vê a praia inteira.' },
      { n: 'Ribeira do Sal', tipo: 'rio', x: 0.784, y: 0.179, desc: 'Um rio de água escura que desce da floresta e se mistura ao mar numa barra cheia de seixos, onde os orleiros escondem os barcos virados debaixo da folhagem. Na maré cheia, a água sobe salgada até as primeiras aldeias.' }
    ],
    toponimos: {
      prefixos: ['Gaivota', 'Seixo', 'Anzol', 'Barco', 'Falésia', 'Sal', 'Rede'],
      sufixos: [' da Orla', ' do Norte', ' do Passageiro', ' de Folha', ' da Barra', ' das Gaivotas'],
      nomes: ['Barco Verde', 'Anzol Sem Isca', 'Ninhal', 'Praia dos Seixos', 'Outra Margem', 'Pinheiro das Gaivotas', 'Casal do Pescador', 'Barra Escura', 'Folha Larga', 'Sítio do Passageiro', 'Falésia Cinza', 'Três Barcos', 'Rede Molhada', 'Gruta do Alambique', 'Espinha de Peixe', 'Remo Calado', 'Maré Fria', 'Barco Furado', 'Coruja Baixa', 'Sal Grosso', 'Vigia da Falésia', 'Ponta Branca', 'Cova de Areia', 'Peixe Livre']
    },
    estrada: [
      'A floresta acaba de repente, e o vento do mar bate no rosto, salgado e frio.',
      'Gaivotas gritam aos milhares nas falésias, e o barulho não deixa ouvir os próprios passos.',
      'Barcos pintados de verde-folha estão virados na areia, cobertos de galhos.',
      'Um caçador élfico passa no alto das colinas com uma coruja branca no braço.',
      'Um anzol sem isca pende de uma porta, e na soleira há dois peixes frescos.',
      'O pinhal salgado range com o vento, e folhas secas caem no caminho, coisa que ninguém vê no resto de Aelvarin.',
      'Fumaça fina sai de um buraco na areia, com cheiro de peixe assado.',
      'Um velho remenda rede na porta de casa e não levanta os olhos para os estranhos.',
      'Na praia, restos queimados de barcos formam um círculo preto.',
      'No horizonte do norte, uma linha branca brilha no sol baixo.',
      'Num pinheiro solitário da praia, ninhos de gaivota cobrem alguma coisa pendurada pelos pulsos.'
    ],
    pequenas: [
      'Uma mulher de cabelo branco pergunta ao grupo, baixinho, quanto cobrariam para remar até a outra margem.',
      'Um menino conta em voz alta os barcos da aldeia para o mordomo e pula um, de propósito.',
      'Um pescador vende peixe aos forasteiros e se recusa a vender aos elfos, que não compram mesmo.',
      'Dois irmãos discutem se o pai deve atravessar sozinho ou se a família inteira vai.',
      'Uma velha joga uma espinha de peixe ao pé do pinheiro da praia e cospe para o lado.',
      'Um caçador élfico ferido pede água numa aldeia, e a aldeia inteira olha para ele sem se mexer.',
      'Um orleiro pinta o barco de verde à noite, com tinta de folha amassada.',
      'Uma família recebe de volta, pela maré, um barco furado com um peixe preso numa mão conhecida.',
      'Uma moça treina remar sem barulho num lago raso, de olhos fechados.',
      'O mordomo da orla passa com dois caçadores, e as conversas da praia mudam de assunto ao mesmo tempo.',
      'Uma criança mostra ao grupo uma pena de coruja que achou na praia e pergunta se dá azar.'
    ],
    lendas: [
      'Dizem que na outra margem, no meio do gelo, há uma aldeia de fugitivos de Aelvarin onde todo mundo envelhece devagar, como deve ser, e onde ninguém tem cabelo branco antes dos sessenta. Os orleiros não sabem se é verdade, porque quem chega lá não volta para contar.',
      'Conta-se que o Barqueiro das Gaivotas ainda rema nas noites de tempestade, e que quem se afoga tentando atravessar é recolhido por ele e levado até a outra margem, vivo ou não. Por isso os orleiros não choram os que se afogam na travessia.',
      'Os orleiros juram que o pinhal salgado é feito de elfos que tentaram viver na costa e, sem seiva, envelheceram, pararam e criaram raiz. As árvores mais velhas têm, no tronco, o desenho de um rosto cansado.'
    ]
  },

  ael_raizal_ponte: {
    reg: 'aelvarin', n: 'Raizal da Ponte',
    centro: [0.654, 0.191],
    resumo: 'O Raizal da Ponte é a terra de desfiladeiros do oeste de Aelvarin, cortada por fendas sem fundo à vista e atravessada pela Ponte de Raízes, que cresce sozinha, nunca apodrece e bebe um pouco de quem a cruza. Os elfos passam sem pagar; os humanos chegam ao outro lado com fios brancos no cabelo, e as aldeias do Raizal ficam todas na margem errada, longe dos campos que lavram. Numa clareira escondida fica a Cova do Velho Elfo, o único elfo da floresta que se recusou a beber a seiva e morreu de velho, e os humanos vêm em segredo deixar fios de cabelo branco na pedra lisa dele. O povo do Raizal envelhece atravessando e conta a idade em travessias.',
    senhor: { n: 'Saeryn', titulo: 'sacerdotisa da ponte', desc: 'Sacerdotisa élfica da Seiva que guarda a Ponte de Raízes e mede com um fio de prata quanto cada humano deixou nela a cada travessia. É ela quem manda arrancar, toda lua, os cabelos brancos da Cova do Velho Elfo, e quem anota os nomes dos que foram vistos deixando cabelo lá.' },
    povo: 'raizeiros (gente da ponte; os clareiros dizem os grisalhos)',
    fala: 'Falam devagar e contam tudo em travessias, a idade, a distância, o preço, como quem conta moedas que não voltam. Chamam a ponte de "a velha" e o fio branco de "pedágio": "Tenho trinta anos e duzentas travessias" e "Paguei pedágio hoje de manhã, olha aqui."',
    costumes: [
      'As crianças do Raizal atravessam a Ponte de Raízes pela primeira vez aos dez anos, no colo do pai, para que a ponte beba do pai e não delas; o primeiro fio branco do pai é guardado num medalhão.',
      'Os raizeiros nunca atravessam a ponte sozinhos nem de mãos vazias: levam sempre alguma coisa para alguém do outro lado, para que a travessia não seja só pagamento.',
      'Quem vai à Cova do Velho Elfo deixa um fio de cabelo branco amarrado num graveto e volta de costas até perder a pedra de vista, para não ser seguido.'
    ],
    prato: { n: 'Pão de duas margens', desc: 'Pão de bolota feito com farinha de uma margem e água da outra, que só se assa quando alguém da família atravessou naquele dia. Os raizeiros o comem devagar, em silêncio, pensando no fio que custou.' },
    bebida: { n: 'Chá de raiz caída', desc: 'Chá terroso de lascas de raiz caídas da ponte, que os raizeiros recolhem do chão e fervem com mel. Dizem que devolve um pouco do que a ponte bebeu, e os elfos dizem que é superstição de gente que não sabe perder.' },
    santo: { n: 'O Velho Elfo', desc: 'O elfo enterrado na Cova do Velho Elfo, que se recusou a beber a seiva, envelheceu, encolheu e morreu de velho há duzentos anos. Os raizeiros não sabem o nome dele e rezam para ele como a um avô que entendeu alguma coisa que os outros não entendem.', rito: 'Na noite mais longa do ano, as famílias do Raizal acendem uma vela pequena dentro de uma casca de noz e a deixam boiando num riacho que corre na direção da Cova, para levar a ele notícia dos netos.' },
    lei: 'No Raizal, quem atravessa a Ponte de Raízes sem tocar o tronco do começo é jogado na fenda pelos guardas da ponte, porque roubou a ponte. Quem é visto deixando cabelo na Cova do Velho Elfo paga dez anos a mais no Dízimo seguinte.',
    conflito: 'A Ponte de Raízes começou a beber mais: quem atravessava com um fio branco agora atravessa com três, e as crianças de dez anos chegam ao outro lado grisalhas. A sacerdotisa diz que a ponte está crescendo e precisa de mais, e os raizeiros desconfiam que os anos a mais estão indo para Coração-de-Seiva por baixo da terra.',
    marcos: [
      { n: 'Fenda Sem Fundo', tipo: 'desfiladeiro', x: 0.686, y: 0.156, desc: 'O maior desfiladeiro do Raizal, tão fundo que as pedras jogadas nele nunca fazem barulho. Raízes enormes descem pelas paredes até sumir no escuro, e às vezes sobem coisas presas nelas.' },
      { n: 'Bosque do Velho', tipo: 'floresta', x: 0.634, y: 0.204, desc: 'Um bosque de árvores tortas e cheias de nós, as únicas de Aelvarin que parecem velhas, em volta da clareira escondida da Cova do Velho Elfo. Os caminhos mudam de lugar, e só os raizeiros acham a pedra.' },
      { n: 'Serra das Raízes', tipo: 'serra', x: 0.591, y: 0.176, desc: 'Uma serra coberta de raízes expostas, grossas como troncos, que saem da terra e entram de novo como costuras. Os raizeiros passam por cima delas pedindo licença.' },
      { n: 'Ribeira dos Fios Brancos', tipo: 'rio', x: 0.659, y: 0.239, desc: 'Um riacho claro que corre para o sul, onde as famílias soltam as velas de noz da noite mais longa. Nas margens, presos nas pedras, tremulam fios de cabelo branco.' },
      { n: 'Vale das Duas Margens', tipo: 'vale', x: 0.615, y: 0.19, desc: 'Um vale lavrado do lado de lá da fenda, onde ficam os campos das aldeias do Raizal e onde ninguém mora, porque é longe demais da ponte. As choupanas de colheita ficam vazias metade do ano.' }
    ],
    toponimos: {
      prefixos: ['Raiz', 'Fenda', 'Fio', 'Ponte', 'Noz', 'Nó', 'Travessia'],
      sufixos: [' da Margem', ' da Velha', ' do Velho Elfo', ' de Lá', ' de Cá', ' do Pedágio'],
      nomes: ['Margem Errada', 'Duzentas Travessias', 'Fio de Prata', 'Medalhão', 'Raiz Torta', 'Casal do Grisalho', 'Fenda Funda', 'Noz Acesa', 'Ponte Velha', 'Lado de Lá', 'Sítio do Pedágio', 'Graveto Branco', 'Choupana de Colheita', 'Três Fios', 'Nó Grosso', 'Raizal Velho', 'Pedra Lisa', 'Bolotal da Fenda', 'Costura de Raiz', 'Vela de Noz', 'Pouso do Avô', 'Barranco Grisalho', 'Passo Lento', 'Fio Guardado']
    },
    estrada: [
      'A estrada termina na beira de uma fenda, e do outro lado começa de novo, sem ponte à vista.',
      'Raízes grossas como troncos saem da terra e atravessam o caminho, e é preciso escalar por cima.',
      'A Ponte de Raízes aparece sobre o abismo, viva, pulsando de leve como um braço.',
      'Um homem de vinte anos e cabelo grisalho volta da ponte esfregando a nuca.',
      'Fios de cabelo branco tremulam presos nas pedras do riacho.',
      'Um elfo atravessa a ponte correndo, rindo, sem tocar no tronco.',
      'Uma família inteira espera na beira da fenda a hora de atravessar, de mãos dadas.',
      'O vento que sobe do desfiladeiro é frio e cheira a terra muito velha.',
      'Uma casca de noz com uma vela apagada está presa numa pedra do riacho.',
      'Os caminhos do bosque mudam de lugar entre a ida e a volta.',
      'Uma sacerdotisa de branco mede o cabelo de uma menina com um fio de prata.'
    ],
    pequenas: [
      'Uma menina de dez anos chora porque vai atravessar a ponte pela primeira vez amanhã.',
      'Um velho raizeiro mostra o medalhão com o primeiro fio branco do pai e diz que vale mais que ouro.',
      'Uma mulher pergunta ao grupo se os anos de estrangeiro também valem mais na ponte.',
      'Dois irmãos discutem quem vai atravessar para buscar o remédio da mãe, e os dois vão juntos.',
      'Um guarda élfico da ponte joga na fenda a cesta de pão de um humano que atravessou sem tocar o tronco, e o humano agradece por ter sido só a cesta.',
      'Um menino raizeiro recolhe lascas de raiz do chão para o chá da avó.',
      'Uma moça volta da Cova do Velho Elfo andando de costas e esbarra no grupo.',
      'Uma família deixa um pão na entrada da ponte para quem vier atravessar com fome.',
      'Um homem de cabelo todo branco conta que só tem vinte e oito anos e mil travessias.',
      'Uma velha jura que a ponte suspira quando uma criança atravessa.',
      'Um elfo jovem pergunta ao grupo, curioso, como é ficar velho, e espera a resposta com educação.'
    ],
    lendas: [
      'Dizem que a Ponte de Raízes nasceu do corpo de uma humana que se deitou sobre a fenda para os filhos passarem, e que por isso ela bebe dos humanos e não dos elfos: está chamando os seus. Os raizeiros não pisam na ponte de botas.',
      'Conta-se que o Velho Elfo, antes de morrer, plantou uma semente na própria cova, e que a árvore que nascer dela vai envelhecer e morrer como ele. Os elfos procuram a muda todo ano para arrancá-la, e os raizeiros juram que ela ainda não nasceu porque está esperando a hora certa.',
      'Os raizeiros contam que quem atravessa a Ponte de Raízes mil vezes não envelhece mais na milésima primeira, porque a ponte já bebeu tudo o que queria. Ninguém sabe de alguém que tenha chegado lá de cabelo escuro.'
    ]
  },

  ael_clareiras_machado: {
    reg: 'aelvarin', n: 'Clareiras do Machado',
    centro: [0.699, 0.316],
    resumo: 'As Clareiras do Machado são o miolo humano de Aelvarin, aldeias abertas a machado em volta da Clareira do Dízimo, onde os sacerdotes da Seiva fazem a colheita de anos a cada estação. As casas de madeira escura se viram todas para a árvore da praça, e na árvore estão penduradas pelos pulsos, como roupa no varal, as formas secas dos que pagaram tudo, sussurrando os próprios nomes. Aqui as avós têm vinte anos e as crianças têm rugas, ninguém acende fogo grande, e o Mordomo da Colheita escreve a lista com uma pena de ganso que todo mundo reconhece de longe. Os machadeiros vivem devagar para gastar menos o pouco que lhes resta, e mesmo assim ficam velhos antes de ficar adultos.',
    senhor: { n: 'Lucinda Faia', titulo: 'mordoma-maior das clareiras', desc: 'Humana que governa as listas de todas as clareiras em nome dos sacerdotes da Seiva, acima dos mordomos de cada aldeia, e que nunca pagou um dia de Dízimo. Tem quarenta e cinco anos e cara de quarenta e cinco, e nas clareiras isso basta para ser odiada e obedecida.' },
    povo: 'machadeiros (os das clareiras; os elfos dizem simplesmente os do Dízimo)',
    fala: 'Falam baixo e sem pressa, porque pressa gasta anos, e medem a idade pela cor do cabelo e não pelos invernos. Chamam a colheita de "a visita" e a forma seca na árvore de "o que sussurra": "A visita vem na lua cheia, esconde as tranças" e "Vai dar boa-noite ao que sussurra, que ele é teu avô."',
    costumes: [
      'Ao anoitecer, as famílias vão à árvore da praça sussurrar de volta o nome dos seus que estão pendurados, e quem esquece um dia acha que o sussurro do parente ficou mais fraco.',
      'Os machadeiros escondem as tranças das moças e dos rapazes debaixo de lenços na véspera da colheita, porque os sacerdotes, dizem, escolhem pelo brilho do cabelo.',
      'O fogo de cozinha é pequeno, num buraco de pedra com tampa, e cada família tem um vigia que bate na tampa se a fumaça subir demais, porque fogo grande faz a aldeia inteira pagar em dobro.'
    ],
    prato: { n: 'Sopa verde das clareiras', desc: 'Sopa rala de urtiga, cogumelo de tronco e bolota moída, cozida em fogo baixo a tarde inteira para não fazer fumaça. É servida morna, porque fervura é desperdício.' },
    bebida: { n: 'Chá de tília', desc: 'Chá de flor de tília que as clareiras bebem antes de dormir, para o coração bater mais devagar e gastar menos anos à noite. Os elfos acham isso encantador e sorriem quando veem as velhas de vinte anos tomando.' },
    santo: { n: 'A Menina da Fita', desc: 'Uma criança que, conta-se, se ofereceu ao Dízimo no lugar da aldeia inteira numa estação de fome, e cuja forma seca ainda pende do galho mais alto da árvore da Clareira com uma fita vermelha no pulso. Os machadeiros pedem a ela que a lista seja curta.', rito: 'No Dia das Fitas Novas, cada família amarra no galho mais baixo da árvore uma fita da cor da casa, e a família cuja fita amanhece desamarrada pelo vento ganha a esperança de não estar na lista.' },
    lei: 'Nas Clareiras, a família que esconde um nome da lista paga o nome escondido e mais um, escolhido pela mordoma-maior. Quem faz fogo grande paga em dobro, e a aldeia inteira paga com ele.',
    conflito: 'Os Podadores queimaram uma árvore de colheita perto da Clareira do Dízimo, e a Seiva dobrou a cota de todas as clareiras até que os culpados sejam entregues. Todo mundo sabe quem são, porque são filhos de todo mundo, e as aldeias estão divididas entre entregar os próprios filhos ou pagar com os avós de vinte anos.',
    marcos: [
      { n: 'Clareiras Abertas', tipo: 'vale', x: 0.681, y: 0.284, desc: 'Um rosário de clareiras redondas abertas a machado na mata, cada uma com a sua aldeia e a sua árvore de praça. Vistas do alto, parecem furos de traça num pano verde.' },
      { n: 'Mata do Mordomo', tipo: 'floresta', x: 0.726, y: 0.266, desc: 'Um bosque de árvores grandes e silenciosas onde só se corta lenha com licença da mordoma e onde os caçadores do Dízimo esperam os fugitivos. Os troncos têm marcas de machado antigas, que já fecharam.' },
      { n: 'Lago das Fitas', tipo: 'lago', x: 0.709, y: 0.339, desc: 'Um lago escuro e parado onde as famílias jogam as fitas velhas da árvore quando trocam por novas. A margem é colorida de fitas desbotadas, e a água tem gosto de tinta.' },
      { n: 'Colina dos Machados', tipo: 'serra', x: 0.654, y: 0.334, desc: 'Uma colina pedregosa onde os lenhadores enterram os machados quebrados de lâmina para cima, como lápides. Os elfos fingem não saber que ali se treina o golpe.' },
      { n: 'Riacho Lento', tipo: 'rio', x: 0.749, y: 0.311, desc: 'Um riacho de água tão parada que parece não correr, onde as mães banham os bebês ao entardecer, porque água lenta, dizem, poupa anos. Os sapos dali cantam com voz de gente.' }
    ],
    toponimos: {
      prefixos: ['Clareira', 'Machado', 'Fita', 'Trança', 'Tília', 'Urtiga', 'Varal'],
      sufixos: [' da Lista', ' do Mordomo', ' da Visita', ' de Baixo', ' da Praça', ' das Fitas'],
      nomes: ['Clareira Funda', 'Machado Velho', 'Fita Vermelha', 'Varal de Pulsos', 'Casal do Lenhador', 'Lista Longa', 'Trança Escondida', 'Tilial Velho', 'Urtigal', 'Sítio do Mordomo', 'Fogo Pequeno', 'Tampa de Pedra', 'Três Clareiras', 'Galho Alto', 'Cabelo Branco', 'Avó Moça', 'Sussurro', 'Pena de Ganso', 'Lenha com Licença', 'Machadinha', 'Clareira Nova', 'Ruga Cedo', 'Praça da Árvore', 'Vinte Invernos']
    },
    estrada: [
      'O caminho se abre de repente numa clareira redonda, com todas as casas viradas para uma árvore enorme.',
      'Na árvore da praça, formas secas penduradas pelos pulsos balançam e sussurram nomes.',
      'Uma avó de cabelo preto carrega no colo uma criança de cabelo branco.',
      'Fitas coloridas tremulam nos galhos baixos, uma cor para cada família.',
      'Um fiozinho de fumaça sobe de um buraco no chão, e alguém corre para bater na tampa.',
      'Um sacerdote élfico de branco passa devagar, sorrindo para as crianças com rugas.',
      'O silêncio da floresta é tão grande que se ouve de longe o sussurro da árvore da praça.',
      'Uma mulher de lenço na cabeça esconde a trança da filha quando o grupo passa.',
      'Marcas de machado antigas, já fechadas, cobrem os troncos ao longo da trilha.',
      'Ao entardecer, filas de gente caminham até a árvore da praça para sussurrar.',
      'Um menino de dez anos anda de bengala, devagar, e cumprimenta o grupo como um velho.'
    ],
    pequenas: [
      'Uma moça de vinte e dois anos pergunta ao grupo quantos anos eles têm e fica muito tempo calada depois.',
      'O mordomo de uma aldeia lê a lista na praça, e uma família inteira abaixa a cabeça ao mesmo tempo.',
      'Uma criança sussurra o nome do avô na árvore e jura que hoje ele respondeu mais alto.',
      'Dois jovens com cheiro de fumaça na roupa passam apressados e não olham para ninguém.',
      'Uma mãe oferece ao grupo um ano do Dízimo do filho em troca de qualquer coisa que o tire dali.',
      'Um velho de vinte e cinco anos ensina os netos a talhar passarinhos de madeira.',
      'Uma família discute baixinho se entrega o filho podador ou se deixa a avó pagar em dobro.',
      'Um caçador do Dízimo bebe sozinho na beira do lago das fitas e não dorme.',
      'Uma menina amarra uma fita no galho e reza para o vento desamarrá-la.',
      'A mordoma-maior passa a cavalo, e os machadeiros param de trabalhar até ela sumir.',
      'Um forasteiro pergunta por que ninguém acende uma fogueira no frio, e a aldeia inteira olha para ele com medo.'
    ],
    lendas: [
      'Dizem que a Menina da Fita ainda sussurra, lá no galho mais alto, não o próprio nome, mas o nome de quem vai estar na próxima lista. As velhas de vinte anos sobem no telhado à noite para tentar ouvir.',
      'Conta-se que um lenhador das Clareiras, no tempo dos avós dos avós, ergueu o machado contra a árvore da praça, e que a árvore sangrou seiva dourada por três dias. A aldeia inteira bebeu, ficou moça de novo por uma estação, e depois a Seiva cobrou tudo, com juros, e a aldeia não existe mais.',
      'Os machadeiros juram que os que sussurram na árvore param de sussurrar no dia em que alguém da família fica velho de verdade, de cabelo branco e anos contados, e que esse é o único jeito de deixá-los descansar. Por isso os velhos de verdade, nas Clareiras, são festejados como santos.'
    ]
  },

  ael_raizes_coracao: {
    reg: 'aelvarin', n: 'Raízes do Coração',
    centro: [0.826, 0.244],
    resumo: 'As Raízes do Coração são as terras em volta e por baixo de Coração-de-Seiva, a capital élfica construída dentro de uma árvore do tamanho de uma montanha, onde os elfos moram nos galhos altos, os servos humanos nas raízes e os Mordomos exatamente no meio. A gente de raiz nasce, trabalha e morre nas galerias de madeira viva sob a árvore, carregando jarros, varrendo folhas douradas e levando recados, e muitos nunca viram o céu sem galho no meio. A leste ficam a Roca da Fiandeira, de onde vem dia e noite o barulho de uma roda de fiar, e o Pouso dos Caçadores, com as tranças dos fugitivos penduradas na parede. É a terra mais bonita do mundo vista de cima, e a mais escura vista de baixo.',
    senhor: { n: 'Ezra Lenho', titulo: 'mordomo das raízes', desc: 'Humano que governa os servos das galerias de baixo em nome da Casa dos Mordomos e que subiu do fundo das raízes até o meio da árvore sem nunca pagar um ano. Escolhe quais crianças viram meninos de recados aos seis anos e quais ficam varrendo folhas até a idade de pagar.' },
    povo: 'gente de raiz (os servos de Coração-de-Seiva; os elfos dizem os pequenos de baixo)',
    fala: 'Falam aos sussurros, como se houvesse sempre um elfo dormindo em cima, e usam para tudo as palavras de cima e de baixo. Chamam os elfos de "os de cima" e o céu de "o teto aberto": "Os de cima estão de banquete, sobe quieto" e "Um dia eu vejo o teto aberto inteiro."',
    costumes: [
      'As crianças de raiz dormem com a cabeça virada para cima, para que, se um dia forem chamadas aos galhos, saibam para onde olhar.',
      'Quando um servo vê o céu pela primeira vez, numa entrega nos galhos, volta e conta para a galeria inteira, e a galeria guarda a história como quem guarda uma moeda.',
      'Os servos nunca pisam nas folhas douradas que caem dos galhos altos: varrem-nas para cestos e as entregam, porque folha de cima é dos de cima, até caída.'
    ],
    prato: { n: 'Restos dourados', desc: 'O que sobra dos banquetes élficos, frutas que não apodrecem, pão de mel e iguarias de nome que ninguém sabe dizer, dividido nas galerias por ordem de idade. É doce demais e dá dor de cabeça, e todo mundo come.' },
    bebida: { n: 'Gota de baixo', desc: 'As gotas de seiva que escorrem dos canais dourados e pingam nas galerias de baixo, recolhidas em dedais e bebidas escondido. É crime, e é a única coisa que faz os servos se sentirem moços por uma hora.' },
    santo: { n: 'O Menino de Recados', desc: 'Um menino que, conta-se, subiu com um recado até o galho mais alto de Coração-de-Seiva, viu o céu inteiro de uma vez e não quis descer, e ficou lá em cima até virar folha. Os servos pedem a ele que os filhos subam e voltem.', rito: 'No dia em que uma criança de raiz é escolhida para menino de recados, a mãe costura dentro da gola dela uma folha seca de baixo, para que se lembre do caminho de volta.' },
    lei: 'Nas Raízes, o servo pego bebendo das gotas de baixo paga um ano por gota, contado pelo mordomo das raízes. Servo que sobe acima do meio da árvore sem recado é posto para fora das raízes, na mata, sem nome.',
    conflito: 'As Raízes Partidas, os rebeldes humanos da capital, estão recrutando entre os meninos de recados, que passam por todos os andares da árvore e ouvem tudo. O mordomo das raízes descobriu e quer entregar uma galeria inteira aos caçadores para dar o exemplo, e as mães de raiz escondem os filhos nas galerias mais fundas, aonde nem os servos vão.',
    marcos: [
      { n: 'Costa do Pouso', tipo: 'costa', x: 0.891, y: 0.201, desc: 'Uma costa de rochas cobertas de musgo dourado a leste do Pouso dos Caçadores, onde os caçadores treinam as corujas. As praias são cheias de penas brancas.' },
      { n: 'Vale das Raízes', tipo: 'vale', x: 0.814, y: 0.221, desc: 'Um vale fundo onde as raízes de Coração-de-Seiva aparecem acima da terra, grossas como muralhas, com portas pequenas abertas nelas para os servos. Das portas sai luz de lamparina e cheiro de pão de mel.' },
      { n: 'Floresta Alta', tipo: 'floresta', x: 0.841, y: 0.264, desc: 'A mata mais alta de Aelvarin, de árvores tão grandes que as copas se fecham como um teto e o chão vive em penumbra. Os elfos moram lá em cima, e cá embaixo não bate sol.' },
      { n: 'Canais Dourados', tipo: 'rio', x: 0.801, y: 0.296, desc: 'Os canais por onde a seiva escorre de Coração-de-Seiva, brilhando dourados entre as raízes e cheirando a mel e a cabelo. Os servos passam ao lado deles de olhos baixos e boca fechada.' },
      { n: 'Colinas da Roca', tipo: 'serra', x: 0.856, y: 0.194, desc: 'Colinas de mata fechada em volta da Roca da Fiandeira, onde se ouve dia e noite o barulho de uma roda de fiar. Os pássaros dali não cantam: contam.' }
    ],
    toponimos: {
      prefixos: ['Raiz', 'Galeria', 'Folha', 'Galho', 'Dedal', 'Recado', 'Mel'],
      sufixos: [' de Baixo', ' de Cima', ' do Meio', ' da Seiva', ' dos Servos', ' do Teto'],
      nomes: ['Galeria Funda', 'Teto Aberto', 'Folha Caída', 'Casal dos Servos', 'Dedal de Seiva', 'Recado Longo', 'Raiz Grande', 'Porta Pequena', 'Mel de Banquete', 'Sítio do Meio', 'Três Galerias', 'Gola Costurada', 'Lamparina de Raiz', 'Cesto de Folhas', 'Degrau de Madeira', 'Galho Baixo', 'Penumbra', 'Escada dos Servos', 'Fundo das Raízes', 'Raiz Partida', 'Pena Branca', 'Canal Doce', 'Varredouro', 'Pão de Mel']
    },
    estrada: [
      'O chão sobe e desce sobre raízes enormes, e a luz chega verde e fraca através das copas.',
      'Folhas douradas caem do alto, devagar, e servos com cestos correm para recolhê-las antes que toquem o chão.',
      'Portas pequenas abertas nas raízes deixam escapar luz de lamparina e cheiro de pão de mel.',
      'Os canais dourados correm ao lado da trilha, brilhando, e o cheiro de seiva enjoa.',
      'Um menino de recados passa correndo com um rolo de papel na mão, de olhos fixos no chão.',
      'Lá no alto, entre os galhos, ouve-se música e risada de banquete.',
      'Um caçador élfico desce uma escada de corda com uma trança nova presa ao cinto.',
      'O barulho de uma roda de fiar vem de algum lugar a leste, sem parar.',
      'Uma fila de servos carrega jarros lacrados para dentro de uma raiz, em silêncio.',
      'Uma criança de raiz olha para cima de boca aberta, tentando ver um pedaço de céu.',
      'Penas brancas de coruja cobrem a trilha perto do Pouso dos Caçadores.'
    ],
    pequenas: [
      'Um servo velho de trinta anos conta, de olhos brilhando, a vez em que viu o céu inteiro.',
      'Uma mãe costura uma folha seca na gola do filho que vai virar menino de recados amanhã.',
      'Um elfo deixa cair uma taça de cristal do alto, e três servos se jogam para pegá-la antes do chão.',
      'Uma menina de raiz bebe uma gota de seiva de um dedal escondido e ri sozinha.',
      'O mordomo das raízes passa com uma lista e para diante da porta de uma galeria inteira.',
      'Um menino de recados cochicha alguma coisa para um velho servo e some antes que alguém veja.',
      'Uma família de raiz divide um pão de mel do banquete em fatias tão finas que dá para ler através delas.',
      'Um caçador élfico pendura uma trança nova na parede do Pouso e conta as que já estão lá.',
      'Um servo pergunta ao grupo como é dormir sem nada em cima da cabeça.',
      'Duas crianças de raiz brincam de os de cima e os de baixo, e as duas querem ser os de baixo, porque os de cima não fazem nada.',
      'Uma velha de raiz pede que levem para fora uma carta a uma filha que subiu e nunca voltou.'
    ],
    lendas: [
      'Dizem que no fundo das raízes de Coração-de-Seiva, abaixo da última galeria, há uma raiz que não é de madeira, e que quem encosta a mão nela ouve um coração batendo, enorme e lento. Os servos mais velhos dizem que é a árvore; os mais novos, que é outra coisa.',
      'Conta-se que a Roca da Fiandeira fia, desde sempre, um fio para cada humano de Aelvarin, e que o barulho da roda é o barulho dos anos passando. Quando a roda para, mesmo um instante, alguém nas Raízes acorda de cabelo branco.',
      'Os servos juram que o Menino de Recados ainda está lá em cima, no galho mais alto, e que nas noites claras deixa cair uma folha que não é dourada, mas verde e comum, de árvore que envelhece. Quem pega uma dessas folhas vê o céu inteiro antes de morrer.'
    ]
  },

  ael_cobre_verde: {
    reg: 'aelvarin', n: 'Cobre Verde',
    centro: [0.894, 0.319],
    resumo: 'Cobre Verde é a comarca do Alambique, na costa leste de Aelvarin, onde uma destilaria do tamanho de um castelo, de cobre esverdeado e madeira viva, transforma o Dízimo em seiva. Os anos colhidos chegam em jarros lacrados por estradas guardadas, as caldeiras soltam uma fumaça que cheira a pão, a leite e a cabelo queimado, e as aldeias humanas em volta vivem de fazer jarros, carregar jarros e limpar caldeiras. Os elfos que trabalham no Alambique são os únicos da floresta que parecem cansados, e os humanos da comarca os olham com uma pena estranha, como se olha um carrasco com dor nas costas. Ninguém em Cobre Verde abre um jarro, e todo mundo sabe o que tem dentro.',
    senhor: { n: 'Thalor', titulo: 'mestre-destilador', desc: 'Elfo que comanda as caldeiras do Alambique abaixo da Destiladora-Mor, e o único elfo de Aelvarin com olheiras. Diz que a Seiva precisa de mais anos a cada estação e que não sabe por quê, e cobra a diferença das aldeias de jarreiros.' },
    povo: 'jarreiros (os do Alambique; os clareiros dizem os do cheiro)',
    fala: 'Falam com pressa, gritando por cima do barulho das caldeiras, e contam tudo em jarros, como as clareiras contam em anos. Chamam o jarro cheio de "o pesado" e a fumaça do Alambique de "o pão dos outros": "Carreguei vinte pesados hoje e nenhum era meu" e "Fecha a janela, que está vindo o pão dos outros."',
    costumes: [
      'Os jarreiros fazem os jarros do Dízimo com o barro do rio e marcam no fundo, escondida, uma cruz pequena, para que ao menos a terra saiba de onde vieram os anos.',
      'Nas aldeias de Cobre Verde ninguém assa pão em casa: o cheiro lembra demais a fumaça das caldeiras, e a massa é comida crua, em bolinhos fermentados.',
      'Quando um jarro cai e racha no caminho, os carregadores param, ajoelham e respiram fundo o ar em volta, porque dizem que assim os anos derramados voltam para alguém.'
    ],
    prato: { n: 'Bolinho cru', desc: 'Bolinho de massa de bolota fermentada, comido cru com mel e sal, porque em Cobre Verde ninguém suporta o cheiro de pão assando. É azedo, grudento e enche a barriga.' },
    bebida: { n: 'Água de caldeira', desc: 'A água que escorre das serpentinas de resfriar do Alambique, morna e com um brilho dourado, que os jarreiros bebem escondido em canecas de barro. Dá um calor no peito e uma tristeza que dura até o dia seguinte.' },
    santo: { n: 'A Jarreira Cega', desc: 'Uma oleira que, conta-se, fez jarros do Dízimo a vida inteira de olhos fechados, para não ver o que iam levar, e que no último dia abriu os olhos, quebrou todos os jarros da oficina e morreu sorrindo. Os jarreiros pedem a ela coragem e mãos firmes.', rito: 'Todo oleiro de Cobre Verde quebra de propósito, na porta de casa, o primeiro jarro que faz no ano, e enterra os cacos debaixo da soleira para que a casa não seja levada inteira.' },
    lei: 'Em Cobre Verde, quem abre um jarro lacrado é selado em resina na Prisão de Âmbar com o jarro nos braços. Quem perde um jarro no caminho paga o conteúdo dele com os próprios anos, contados pelo mestre-destilador.',
    conflito: 'O Alambique precisa de mais anos a cada estação, sem que ninguém explique por quê, e as aldeias de jarreiros começaram a pagar o que falta com os próprios anos. Um carregador abriu um jarro na estrada, por desespero, e bebeu: ficou dez anos mais moço na frente de todos, e agora metade da comarca pensa em fazer o mesmo.',
    marcos: [
      { n: 'Costa de Cobre', tipo: 'costa', x: 0.949, y: 0.294, desc: 'Uma costa de rochas manchadas de verde, onde o Alambique despeja no mar a água das serpentinas. As ondas brilham douradas à noite, e os peixes que vivem ali não morrem de velhos.' },
      { n: 'Bosque dos Jarros', tipo: 'floresta', x: 0.894, y: 0.346, desc: 'Um bosque de árvores de madeira viva onde estão guardados, nos ocos dos troncos, os jarros que esperam a vez nas caldeiras. Os jarros zumbem baixinho, como colmeias.' },
      { n: 'Vale da Fumaça Doce', tipo: 'vale', x: 0.906, y: 0.266, desc: 'Um vale onde a fumaça das caldeiras assenta nos dias sem vento, grossa, dourada e cheirando a pão e a cabelo queimado. As aldeias dali fecham as janelas e choram sem saber por quê.' },
      { n: 'Lagoa das Serpentinas', tipo: 'lago', x: 0.926, y: 0.301, desc: 'Uma lagoa morna e dourada alimentada pelas serpentinas de resfriar do Alambique, cercada de guardas élficos. Os sapos dali são enormes e muito, muito velhos.' },
      { n: 'Serra Verde', tipo: 'serra', x: 0.841, y: 0.344, desc: 'Uma serra de pedra esverdeada de onde saiu, há séculos, o cobre do Alambique, e cujas galerias abandonadas servem hoje de esconderijo para quem não quer pagar. Os elfos não entram em lugar sem árvore.' }
    ],
    toponimos: {
      prefixos: ['Jarro', 'Cobre', 'Caldeira', 'Barro', 'Serpentina', 'Lacre', 'Fumaça'],
      sufixos: [' Verde', ' do Alambique', ' do Pesado', ' de Barro', ' Doce', ' do Destilador'],
      nomes: ['Vinte Pesados', 'Cobre Velho', 'Jarro Rachado', 'Casal do Oleiro', 'Fumaça Doce', 'Caco na Soleira', 'Barreiro', 'Lacre Quebrado', 'Sítio do Carregador', 'Pão dos Outros', 'Três Caldeiras', 'Serpentina', 'Olaria Cega', 'Bolinho Cru', 'Estrada dos Jarros', 'Cruz no Fundo', 'Galeria de Cobre', 'Janela Fechada', 'Barro do Rio', 'Zumbido', 'Água Dourada', 'Olheira', 'Jarro Vazio', 'Cinza de Caldeira']
    },
    estrada: [
      'O cheiro chega primeiro: pão quente, leite e cabelo queimado, tudo junto, grudando na garganta.',
      'Uma fila de carregadores humanos passa com jarros lacrados nas costas, curvados, devagar.',
      'As torres de cobre verde do Alambique soltam fumaça dourada acima das copas.',
      'Um elfo de olheiras fundas está sentado na beira da estrada, de olhos fechados, descansando.',
      'Cacos de jarro aparecem enterrados debaixo das soleiras das casas.',
      'Um zumbido baixo vem dos troncos ocos do bosque, como de colmeias.',
      'Guardas élficos de armadura de madeira conferem os lacres de cada jarro que passa.',
      'O mar da costa brilha dourado ao entardecer, e os pescadores não jogam rede ali.',
      'Numa oficina de oleiro, um homem gira o torno de olhos fechados.',
      'Uma família come bolinhos crus na porta de casa, de janela fechada para a fumaça.',
      'Um jarro rachado caído na estrada tem carregadores ajoelhados em volta, respirando fundo.'
    ],
    pequenas: [
      'Um carregador de vinte e cinco anos, com cara de cinquenta, pergunta ao grupo se já viram o que tem dentro de um jarro.',
      'Uma oleira quebra um jarro na porta de casa, enterra os cacos e respira aliviada.',
      'Um elfo do Alambique pede um copo de água numa aldeia humana e agradece com uma cortesia constrangida.',
      'Dois carregadores discutem se o jarro que levam pesa mais do que o de ontem.',
      'Uma criança pergunta à mãe se a fumaça do Alambique é a avó dela.',
      'Um homem que abriu um jarro na estrada está de pé na praça, mais moço, e ninguém chega perto dele.',
      'O mestre-destilador passa a cavalo, cochilando na sela.',
      'Uma moça pede ao grupo que leve um jarro vazio até o mar e o jogue lá, para ela não ter de enchê-lo.',
      'Um carregador conta os passos até o Alambique e diz que são sempre os mesmos, há vinte anos.',
      'Uma velha bebe água de caldeira escondida e chora a tarde inteira, contente.',
      'Um jarreiro marca uma cruz pequena no fundo de um jarro, olha em volta e lacra.'
    ],
    lendas: [
      'Dizem que no coração do Alambique há uma caldeira que nunca esfria, onde se destilam os anos de quem morreu pagando, e que dela sai uma seiva tão forte que só a Imperatriz bebe. Os elfos que trabalham perto dela são os que têm as olheiras mais fundas.',
      'Conta-se que a Jarreira Cega, quando abriu os olhos no último dia, viu dentro de cada jarro que tinha feito o rosto de alguém que conhecia, e que foi por isso que os quebrou. Desde então os oleiros de Cobre Verde trabalham de olhos fechados.',
      'Os jarreiros juram que os elfos do Alambique estão envelhecendo, devagar, um fio por século, e que um dia o primeiro deles vai morrer de velho dentro da destilaria. Ninguém sabe se torcem por isso ou se têm medo.'
    ]
  },

  ael_resinal_ambar: {
    reg: 'aelvarin', n: 'Resinal do Âmbar',
    centro: [0.914, 0.414],
    resumo: 'O Resinal do Âmbar é o sudeste de Aelvarin, terra de árvores de resina e costa morna, onde fica a Prisão de Âmbar, as galerias de uma árvore morta em que os criminosos da floresta são selados vivos em resina. Os elfos não executam ninguém, porque a eternidade é um presente grande demais para se tirar, e por isso os presos estão ali há séculos, endurecidos no âmbar, e quase todos ainda piscam. As aldeias humanas da comarca vivem de sangrar as árvores para colher a resina, e as famílias dos presos vêm de longe para ficar sentadas diante deles, olhando através do âmbar. Os resineiros têm as mãos grudentas e douradas para sempre, e não conseguem esquecer nenhum rosto.',
    senhor: { n: 'Myrrael', titulo: 'carcereira do âmbar', desc: 'Elfa que guarda a Prisão de Âmbar e decide quanta resina cada aldeia deve entregar por lua, e que conhece pelo nome cada preso das galerias, desde o primeiro. Conversa com eles todas as manhãs, através do âmbar, e diz que eles respondem piscando.' },
    povo: 'resineiros (gente de mão dourada)',
    fala: 'Falam com a voz baixa e doce de quem passa o dia ao lado de gente que não pode responder, e têm o hábito de piscar devagar enquanto escutam. Chamam a resina de "lágrima" e o preso de "o parado": "Tirei três potes de lágrima hoje" e "Fui visitar o parado da minha avó, ele piscou duas vezes."',
    costumes: [
      'Os resineiros nunca piscam olhando nos olhos de alguém: piscar é a língua dos presos, e piscar para um vivo é chamá-lo para o âmbar.',
      'As famílias que têm um parado na Prisão levam a ele, todo ano, um retrato pintado da família como está agora e o seguram diante do âmbar por uma hora, para ele ver quem nasceu e quem envelheceu.',
      'Toda criança resineira faz, aos sete anos, uma bolinha de resina com um inseto dentro e a guarda debaixo do travesseiro, para os pesadelos ficarem presos ali e não fugirem.'
    ],
    prato: { n: 'Carne em resina', desc: 'Pedaços de carne de caça envoltos numa camada fina de resina e assados na brasa até a resina estalar, o que deixa a carne macia e com gosto de pinho. A crosta não se come: guarda-se.' },
    bebida: { n: 'Vinho de lágrima', desc: 'Vinho de amora com uma gota de resina dissolvida, amargo e perfumado, servido nas visitas à Prisão. Quem bebe fica com os olhos marejados por uma hora, o que é útil, porque nas galerias não se chora alto.' },
    santo: { n: 'O Primeiro Parado', desc: 'O preso mais antigo da Prisão de Âmbar, selado tão fundo que quase não se vê, de quem ninguém sabe o crime nem o nome. Os resineiros acreditam que ele vê tudo o que acontece na comarca e que pisca quando alguém está para morrer.', rito: 'Quem tem um pedido grande desce até a galeria mais funda, encosta a testa no âmbar diante do Primeiro Parado e espera; se ele piscar, o pedido foi ouvido, e se não piscar, foi ouvido também, mas a resposta é não.' },
    lei: 'No Resinal, quem rouba resina da Prisão é selado nela, ao lado do que roubou. Quem tenta quebrar o âmbar de um preso, por amor ou por pena, é selado de frente para ele, para que os dois se olhem para sempre.',
    conflito: 'A Seiva decidiu que os humanos que fogem do Dízimo não serão mais enforcados no Bosque, mas selados no âmbar, que é mais misericordioso, e mandou dobrar a colheita de resina. Os resineiros estão sangrando as árvores para selar os próprios vizinhos, e as árvores de resina começaram a secar.',
    marcos: [
      { n: 'Resinal Velho', tipo: 'floresta', x: 0.876, y: 0.391, desc: 'Uma mata de árvores de tronco grosso, todas com cortes em espinha de peixe, de onde escorre a resina dourada para potes de barro. O ar é tão perfumado que dá tontura.' },
      { n: 'Costa de Âmbar', tipo: 'costa', x: 0.981, y: 0.401, desc: 'Uma costa de areia amarelada onde o mar devolve pedaços de âmbar antigo, alguns com coisas dentro. Os resineiros os vendem aos mercadores e nunca olham o que tem neles.' },
      { n: 'Pântano da Resina', tipo: 'pantano', x: 0.956, y: 0.379, desc: 'Um pântano onde a resina das árvores mortas escorre para a água e endurece em ilhas douradas. Os bichos que caem ali ficam presos, e os resineiros dizem que o pântano está fazendo a sua própria prisão.' },
      { n: 'Serra do Mel', tipo: 'serra', x: 0.856, y: 0.431, desc: 'Uma serra de colmeias selvagens nas fendas da rocha, de onde os resineiros tiram o mel que misturam à resina. As abelhas dali são douradas e lentas.' },
      { n: 'Rio Âmbar', tipo: 'rio', x: 0.906, y: 0.444, desc: 'Um rio de água amarelada que passa ao sul da Prisão carregando lascas de resina que brilham ao sol. As famílias dos presos lavam o rosto nele antes de descer às galerias.' }
    ],
    toponimos: {
      prefixos: ['Âmbar', 'Resina', 'Lágrima', 'Pote', 'Mel', 'Pinho', 'Abelha'],
      sufixos: [' das Abelhas', ' do Parado', ' da Prisão', ' de Pinho', ' da Galeria', ' do Corte'],
      nomes: ['Mão Dourada', 'Lágrima Grossa', 'Pote Cheio', 'Casal do Resineiro', 'Parado Velho', 'Retrato Novo', 'Bolinha de Resina', 'Sítio da Carcereira', 'Pinhal Perfumado', 'Abelha Lenta', 'Ilha Dourada', 'Piscadela', 'Inseto Preso', 'Mel Grosso', 'Areia Amarela', 'Árvore Seca', 'Olho Aberto', 'Galeria Rasa', 'Testa no Âmbar', 'Visita Longa', 'Pote Rachado', 'Vinho de Amora', 'Espinheiro Doce', 'Sono Preso']
    },
    estrada: [
      'O ar fica doce e pesado de resina, e as botas grudam um pouco a cada passo.',
      'Troncos cortados em espinha de peixe choram resina dourada em potes de barro.',
      'Uma família de forasteiros segue para a Prisão com um retrato embrulhado em pano.',
      'Abelhas douradas e lentas zumbem em volta do grupo sem picar ninguém.',
      'Na praia, uma criança encontra um pedaço de âmbar e o joga de volta no mar sem olhar.',
      'Um resineiro de mãos douradas cumprimenta o grupo sem piscar.',
      'Ilhas de resina dura brilham no pântano, com bichos presos dentro.',
      'A árvore morta da Prisão de Âmbar aparece entre as outras, cinzenta e enorme.',
      'O rio amarelado leva lascas de resina que piscam ao sol.',
      'Uma árvore de resina seca, de tronco rachado, tem uma fita preta amarrada.',
      'Um silêncio de igreja sai da boca das galerias, e ninguém fala alto perto delas.'
    ],
    pequenas: [
      'Uma velha conta que visita o filho parado há quarenta anos e que ele ainda pisca quando ela chega.',
      'Um menino resineiro pisca para o grupo sem querer, e a mãe cobre os olhos dele com a mão.',
      'Uma família segura um retrato diante do âmbar e explica ao parado quem é cada criança.',
      'Um resineiro sangra uma árvore e pede desculpas a ela em voz baixa.',
      'A carcereira conversa com um preso através do âmbar e ri de alguma coisa que ninguém ouviu.',
      'Uma moça pede ao grupo que leve um recado ao noivo dela, que fugiu do Dízimo antes de ser pego.',
      'Dois irmãos discutem se o pai, parado na galeria, prefere ser deixado em paz ou ser visitado.',
      'Uma criança mostra a bolinha de resina com uma mosca dentro e diz que o pesadelo dela está ali.',
      'Um mercador compra âmbar da praia sem perguntar o que tem dentro e paga bem.',
      'Um resineiro velho, de mãos completamente douradas, já não consegue abrir os dedos.',
      'Uma mulher encosta a testa no âmbar da galeria funda, espera muito tempo e sai chorando, sem dizer se ele piscou.'
    ],
    lendas: [
      'Dizem que o Primeiro Parado foi o primeiro elfo a ser preso, e que o crime dele foi ter envelhecido de propósito, um único dia, para saber como era. Os elfos o selaram para que nunca mais envelhecesse, e ele pisca, há mil anos, pedindo para terminar o dia.',
      'Conta-se que um resineiro apaixonado quebrou o âmbar da noiva numa noite de tempestade, e que ela saiu viva, inteira, com a mesma idade de quando entrou, e que os dois fugiram para o mar. Foram pegos e selados de frente um para o outro, e os visitantes dizem que eles nunca param de piscar.',
      'Os resineiros juram que o âmbar da costa é resina de uma prisão de um tempo de que nem os elfos se lembram, que o mar desmanchou, e que algumas pedras ainda têm gente dentro. Por isso jogam de volta as pedras grandes.'
    ]
  },

  ael_doadores: {
    reg: 'aelvarin', n: 'Terra dos Doadores',
    centro: [0.756, 0.399],
    resumo: 'A Terra dos Doadores é a borda sul de Aelvarin, onde as árvores eternas dão lugar ao trigo cinzento e onde ficam o Mosteiro dos Anos Doados, a aldeia de Folhavelha e a Feira das Estações. Ao contrário do resto da floresta, aqui os humanos pedem para pagar mais: os monges dão ao Dízimo mais anos do que devem, por fé, e as famílias de Folhavelha pagam o dobro para que os filhos mais bonitos sirvam em Coração-de-Seiva. As casas têm flores na janela e retratos de gente moça que ninguém mais reconhece, e na Feira os humanos oferecem os próprios filhos como criados em troca de um ano perdoado. Os doadores sorriem mais que qualquer clareiro, e envelhecem mais depressa.',
    senhor: { n: 'Amora Folhado', titulo: 'madrinha dos doadores', desc: 'Humana de Folhavelha que escolhe as crianças mais bonitas da comarca para servir em Coração-de-Seiva e negocia com os sacerdotes o perdão em anos de cada família. Tem setenta anos de vida e cara de quarenta, porque os elfos lhe dão uma gota de seiva por criança escolhida.' },
    povo: 'doadores (os do sul da floresta; os clareiros dizem os que vendem a beleza)',
    fala: 'Falam com uma doçura ensaiada, cheia de palavras de igreja e de agradecimento, e chamam o Dízimo de "oferta" e a seiva de "graça". Dizem "subiu" da criança que foi servir e "deu de coração" de quem pagou demais: "A minha caçula subiu nesta primavera, que graça" e "O avô deu de coração, não ficou nada."',
    costumes: [
      'As famílias de Folhavelha pintam o retrato de cada filho no dia em que ele sobe para Coração-de-Seiva e o penduram na sala, e o retrato nunca é trocado, mesmo que o filho volte.',
      'Os monges do Mosteiro dos Anos Doados andam de bengala aos vinte anos e se cumprimentam batendo as bengalas, uma vez para cada ano doado a mais.',
      'Na Feira das Estações, os pais que oferecem um filho como criado o vestem de branco e lhe dão uma flor para segurar, e o elfo que escolhe leva a flor junto.'
    ],
    prato: { n: 'Fruta de feira', desc: 'As frutas que não apodrecem, trazidas pelos elfos à Feira das Estações, guardadas em casa por anos como enfeite e comidas só em dia de festa. Têm gosto de mel e de nada, e os doadores dizem que é o gosto da graça.' },
    bebida: { n: 'Vinho de oferta', desc: 'Vinho branco de uva da borda da floresta, servido nos dias de colheita em taças de vidro que imitam as dos elfos. É doce e fraco, e os doadores o bebem devagar, de dedo levantado.' },
    santo: { n: 'O Doador Feliz', desc: 'O fundador do Mosteiro dos Anos Doados, que, dizem, entregou ao Dízimo todos os anos que tinha num único dia e morreu sorrindo, de cabelo branco, aos dezenove anos. Os doadores o pintam com uma auréola de folhas e pedem a ele a coragem de dar mais.', rito: 'No dia da colheita, cada família leva ao mosteiro uma fita branca com o nome de quem vai dar a mais naquela estação, e os monges a amarram na bengala do fundador, que fica de pé na capela.' },
    lei: 'Na Terra dos Doadores, a família que se recusa a oferecer um filho escolhido pela madrinha perde o perdão de todos os anos já dados. Quem fala mal da oferta em voz alta paga um ano a mais na colheita seguinte, por ingratidão.',
    conflito: 'Uma das crianças que subiram para Coração-de-Seiva voltou a Folhavelha depois de dez anos, ainda com cara de criança, mas sem lembrar o nome dos pais nem como se ri. A família quer que a madrinha explique, a madrinha diz que é a graça, e as outras famílias, que têm filhos lá em cima, não sabem se querem saber.',
    marcos: [
      { n: 'Orla do Trigo Cinza', tipo: 'vale', x: 0.691, y: 0.421, desc: 'A linha onde as árvores de Aelvarin acabam e começa o trigo cinzento do sul, tão reta que parece traçada com régua. De um lado é sempre verão; do outro, nunca.' },
      { n: 'Bosque dos Retratos', tipo: 'floresta', x: 0.739, y: 0.381, desc: 'Um bosque perto de Folhavelha onde as famílias penduram nos galhos os retratos velhos dos filhos que subiram, quando a sala de casa fica cheia demais. Os rostos pintados olham todos para o norte.' },
      { n: 'Serra das Bengalas', tipo: 'serra', x: 0.809, y: 0.381, desc: 'Uma serra baixa atrás do Mosteiro dos Anos Doados, que os monges sobem todos os dias apoiados em bengalas, devagar, como velhos. No alto há um banco de pedra virado para Coração-de-Seiva.' },
      { n: 'Lago Moço', tipo: 'lago', x: 0.804, y: 0.421, desc: 'Um lago claro e frio onde os doadores vão se olhar na água antes da colheita, para lembrar o próprio rosto antes de pagar. A margem é cheia de pegadas de quem ficou muito tempo parado.' },
      { n: 'Riacho das Flores', tipo: 'rio', x: 0.741, y: 0.429, desc: 'Um riacho que corre entre jardins floridos até a Feira das Estações, onde as crianças vestidas de branco lavam as mãos antes de ser escolhidas. A água é tão clara que parece que não há água.' }
    ],
    toponimos: {
      prefixos: ['Flor', 'Retrato', 'Bengala', 'Oferta', 'Graça', 'Fita', 'Janela'],
      sufixos: [' do Sul', ' do Mosteiro', ' da Feira', ' de Folhavelha', ' da Madrinha', ' das Estações'],
      nomes: ['Flor na Janela', 'Retrato Moço', 'Casal dos Doadores', 'Bengala Nova', 'Fita Branca', 'Graça Dada', 'Sítio da Madrinha', 'Três Retratos', 'Jardim Florido', 'Taça de Vidro', 'Subida', 'Vestido Branco', 'Fruta Guardada', 'Barraca de Flores', 'Dedo Levantado', 'Banco de Pedra', 'Ano Perdoado', 'Aldeia Sorridente', 'Pegada Funda', 'Oferta Dupla', 'Sala dos Retratos', 'Borda do Trigo', 'Flor Levada', 'Auréola']
    },
    estrada: [
      'As casas da estrada têm flores em todas as janelas, e nas salas se veem retratos de gente moça.',
      'Um monge de vinte anos sobe a serra de bengala, devagar, sorrindo.',
      'Do lado sul do caminho, o trigo cinzento; do lado norte, a floresta verde, sem meio-termo.',
      'Uma criança vestida de branco segura uma flor na beira da estrada, esperando.',
      'Retratos velhos pendem dos galhos do bosque, girando devagar no vento.',
      'Elfos a cavalo passam a caminho da Feira com cestos de frutas que brilham.',
      'Um sino do mosteiro toca, e os doadores da estrada param e agradecem em voz alta.',
      'Uma mulher se olha num lago, muito tempo, sem se mexer.',
      'Uma fila de famílias de branco segue para a Feira das Estações, todas sorrindo do mesmo jeito.',
      'Fitas brancas com nomes escritos tremulam amarradas numa bengala enorme na porta da capela.',
      'Um homem de trinta anos e cabelo branco cumprimenta o grupo com uma alegria que parece cansada.'
    ],
    pequenas: [
      'Uma mãe mostra orgulhosa o retrato da filha que subiu e não sabe dizer quantos anos ela tem hoje.',
      'Um monge pergunta ao grupo se aceitariam doar um ano, só um, pelo bem de todos.',
      'Uma menina de branco pergunta ao pai se vai poder voltar no verão, e o pai sorri e não responde.',
      'A madrinha passa examinando os rostos das crianças da aldeia, como quem escolhe fruta.',
      'Dois monges batem as bengalas uma na outra, e o barulho dura muito, porque deram muito.',
      'Uma família pinta às pressas o retrato do filho antes de ele subir, e o pintor erra a cor dos olhos.',
      'Um menino feio é deixado em paz pela madrinha e passa o dia inteiro sem saber se está triste ou feliz.',
      'Uma velha de vinte e oito anos guarda uma fruta de feira há dez anos e não tem coragem de comer.',
      'O menino que voltou de Coração-de-Seiva está sentado na porta de casa e não reconhece a própria mãe.',
      'Um elfo da Feira escolhe uma criança, leva a flor dela e agradece à família com uma reverência perfeita.',
      'Um doador fala mal da oferta na taverna, olha em volta e paga uma rodada para todos esquecerem.'
    ],
    lendas: [
      'Dizem que as crianças que sobem para Coração-de-Seiva servem nos galhos altos sem envelhecer, porque os elfos lhes dão uma gota de graça por dia, e que, se um dia a gota faltar, todos os anos que não viveram cairão sobre elas de uma vez. Por isso os doadores rezam para que os elfos nunca se esqueçam da gota.',
      'Conta-se que o Doador Feliz não morreu sorrindo: morreu chorando, e os monges pintaram o sorriso depois, no rosto do corpo, antes de pendurá-lo na árvore. Os doadores que sabem disso não contam aos filhos.',
      'Os doadores juram que, quando uma família tiver dado todos os anos que tem, os elfos virão buscá-la em carruagens de folha e a levarão para morar nos galhos altos para sempre. Já houve famílias que deram tudo, e ninguém sabe se as carruagens vieram.'
    ]
  },

  /* ======================================================================
     PLANÍCIE RUBRA
     ====================================================================== */
  pla_trincheiras_velhas: {
    reg: 'planicie_rubra', n: 'Trincheiras Velhas',
    centro: [0.526, 0.231],
    resumo: 'As Trincheiras Velhas são o norte da Planície Rubra, onde a guerra começou há quatro gerações e onde as primeiras trincheiras, cobertas de lona e mato, viraram uma terra de desertores dos dois lados, com regras, juiz e forca próprios. Ninguém ali volta para a linha: na entrada da Trincheira dos Desertores um aviso escrito a carvão diz isso, e os desertores plantam batata em cima dos ossos encaixados nas paredes. A leste fica o Forte Trocado, que mudou de dono duzentas e doze vezes, com uma guarnição metade viva, metade morta, em que os mortos ainda lutam pelo lado em que caíram. Os trincheiros não têm bandeira, não têm soldo e não têm volta, e chamam isso de liberdade.',
    senhor: { n: 'Lopo Três-Dedos', titulo: 'juiz da trincheira', desc: 'Desertor de Ferro de três gerações atrás, ou neto dele, ninguém sabe ao certo, eleito juiz da Trincheira pelos outros desertores e reeleito a cada temporada por falta de candidato. Julga com uma faca cravada na mesa e enforca na forca da trincheira quem tentar voltar para qualquer exército.' },
    povo: 'trincheiros (os desertores das Trincheiras Velhas)',
    fala: 'Falam uma mistura das duas línguas de caserna, a de Ferro e a da Seiva, e se recusam a usar posto, patente ou nome de companhia. Chamam os exércitos de "os de lá" e a deserção de "a baixa": "Dei baixa há dez anos e não devo nada aos de lá" e "Aqui ninguém é sargento, irmão."',
    costumes: [
      'Quem chega às Trincheiras para desertar entrega as insígnias ao juiz, que as queima numa lata, e recebe uma colher de pau: é a única coisa que todo trincheiro tem igual.',
      'Os trincheiros enterram os seus de pé, dentro da parede da trincheira, de frente para dentro, para que, se levantarem, não voltem para a linha.',
      'Uma vez por ano, na Troca de Temporada, os trincheiros sobem no parapeito e gritam para o campo os nomes dos que desertaram naquele ano, para que os de lá saibam quem não vem mais.'
    ],
    prato: { n: 'Batata de parapeito', desc: 'Batata miúda plantada em cima das trincheiras, entre os ossos, e assada na brasa dentro de capacetes velhos. É dura e terrosa, é a única coisa que cresce ali, e os trincheiros têm orgulho dela.' },
    bebida: { n: 'Aguardente de baixa', desc: 'Aguardente de batata destilada num alambique feito de couraças, que os trincheiros bebem na noite em que alguém novo dá baixa. Queima como pólvora e tem gosto de ferrugem.' },
    santo: { n: 'O Primeiro Desertor', desc: 'O soldado que, conta-se, cavou a primeira trincheira da guerra, olhou para os dois lados, largou a pá e foi embora, e que os trincheiros juram ter sido o único homem sensato das quatro gerações. A pá dele está fincada na entrada da Trincheira, e ninguém a arranca.', rito: 'Quem dá baixa nas Trincheiras encosta a testa no cabo da pá do Primeiro Desertor e diz em voz alta "não vou mais", e os outros respondem "não vai mais", todos juntos.' },
    lei: 'Nas Trincheiras Velhas, quem tenta voltar para qualquer exército é enforcado na forca da trincheira pelos próprios companheiros, porque quem volta leva o caminho junto. Quem rouba comida de outro trincheiro é posto para fora, no campo, entre os dois exércitos.',
    conflito: 'Ferro e Seiva anunciaram, pela primeira vez em quatro gerações, um perdão para os desertores que voltarem à linha antes do inverno, com soldo e terra. Metade das Trincheiras quer acreditar, o juiz diz que o perdão é isca e que vai enforcar quem tentar, e a guarnição morta do Forte Trocado começou a atacar as trincheiras à noite.',
    marcos: [
      { n: 'Trincheiras da Primeira Geração', tipo: 'ruina_antiga', x: 0.505, y: 0.21, desc: 'O labirinto das trincheiras mais antigas da guerra, de paredes de terra reforçadas com ossos encaixados como tijolos, cobertas de lona apodrecida e mato. Os trincheiros conhecem cada curva, e os de fora se perdem em cem passos.' },
      { n: 'Colinas Trocadas', tipo: 'serra', x: 0.549, y: 0.244, desc: 'Colinas baixas entre as Trincheiras e o Forte Trocado, tão disputadas que o chão é revirado como terra de horta. Em cima de cada uma há restos de duas bandeiras.' },
      { n: 'Capinzal dos Desertores', tipo: 'vale', x: 0.476, y: 0.226, desc: 'Um campo de capim alto a oeste das trincheiras, onde os trincheiros plantam batata em canteiros escondidos e onde quem chega para desertar espera a noite. O capim esconde um homem de pé.' },
      { n: 'Ribeira dos Desertores', tipo: 'rio', x: 0.499, y: 0.249, desc: 'Um riacho de água turva que corre pelo fundo de uma trincheira abandonada e serve de caminho a quem foge da linha. Nos barrancos, centenas de insígnias velhas enferrujam enterradas na lama.' },
      { n: 'Pico do Último Estandarte', tipo: 'pico', x: 0.524, y: 0.276, desc: 'Um morro com um mastro sem bandeira no topo, de onde se vê a linha da frente inteira, ao sul. Os trincheiros sobem lá para olhar a guerra como quem olha uma enchente da janela.' }
    ],
    toponimos: {
      prefixos: ['Trincheira', 'Lona', 'Pá', 'Baixa', 'Parapeito', 'Capacete', 'Mastro'],
      sufixos: [' dos Desertores', ' da Colher', ' do Juiz', ' da Baixa', ' de Lona', ' sem Bandeira'],
      nomes: ['Colher de Pau', 'Não Vou Mais', 'Pá Fincada', 'Lona Podre', 'Casal do Trincheiro', 'Batatal', 'Capacete Furado', 'Sítio do Juiz', 'Três Curvas', 'Parapeito Alto', 'Mastro Nu', 'Insígnia Queimada', 'Lata de Fogo', 'Trincheira Funda', 'Ossada da Parede', 'Os de Lá', 'Dez Anos de Baixa', 'Curva do Sapo', 'Capim Alto', 'Barranco das Insígnias', 'Beco dos Perdidos', 'Couraça Velha', 'Ninguém é Sargento', 'Forca da Trincheira']
    },
    estrada: [
      'O caminho desce para dentro da terra, entre paredes de barro com ossos encaixados como tijolos.',
      'Uma lona velha cobre a trincheira, e a luz chega filtrada, marrom.',
      'Batatas miúdas crescem em canteiros no alto do parapeito, entre crânios.',
      'Um aviso a carvão numa tábua diz: daqui ninguém volta para a linha.',
      'Ao longe, os tambores da linha da frente batem, e ninguém nas trincheiras levanta a cabeça.',
      'Uma lata com insígnias queimadas ainda fumega na entrada.',
      'Um homem de casaco de Ferro e calça da Seiva cumprimenta o grupo erguendo uma colher de pau.',
      'O Forte Trocado aparece a leste, com dois brasões raspados um por cima do outro no portão.',
      'No capinzal, uma cabeça aparece no meio do capim alto, olha e some.',
      'Cheiro de batata assada em capacete e de lona molhada.',
      'À noite, vultos de armadura antiga descem das colinas na direção das trincheiras.'
    ],
    pequenas: [
      'Um rapaz recém-chegado entrega as insígnias ao juiz com as mãos tremendo e recebe a colher.',
      'Dois trincheiros, um de Ferro e um da Seiva, jogam dados e brigam sobre quem desertou primeiro.',
      'Uma mulher pergunta pelo filho que desertou há cinco anos, e ninguém diz se o conhece.',
      'O juiz da trincheira enforca um homem que tentou voltar para a linha, e todos assistem calados.',
      'Um velho trincheiro mostra a lata onde queimou as próprias insígnias, guardada como relíquia.',
      'Um menino nascido nas Trincheiras pergunta ao grupo o que é uma bandeira.',
      'Uma sentinela morta do Forte Trocado aparece na beira da trincheira e pede a senha de uma companhia que já não existe.',
      'Dois trincheiros discutem baixinho se o perdão dos de lá é verdade.',
      'Um desertor élfico conta que está nas Trincheiras há oitenta anos e ainda tem cara de rapaz.',
      'Os trincheiros enterram um companheiro de pé na parede, de frente para dentro.',
      'Um trincheiro oferece batata ao grupo e pede em troca só notícia de casa, de qualquer casa.'
    ],
    lendas: [
      'Dizem que o Primeiro Desertor não foi embora: andou entre os dois exércitos no primeiro dia da guerra pedindo que alguém largasse a arma com ele, e os dois lados atiraram ao mesmo tempo. A pá dele ficou fincada onde ele caiu, e a guerra começou de verdade no dia seguinte.',
      'Conta-se que no fundo das Trincheiras da Primeira Geração ainda há um pelotão inteiro que não sabe que a guerra continuou, esperando uma ordem de ataque que nunca veio. Os trincheiros deixam comida na boca do túnel deles, e de manhã ela não está mais lá.',
      'Os trincheiros juram que, se um dia todos os soldados da Planície desertarem ao mesmo tempo, os mortos da linha vão deitar e descansar, porque não vai haver mais ninguém para mandar neles. Por isso cada desertor novo é recebido como um passo.'
    ]
  },

  pla_campos_tregua: {
    reg: 'planicie_rubra', n: 'Campos da Trégua',
    centro: [0.459, 0.326],
    resumo: 'Os Campos da Trégua são o oeste da Planície Rubra, em volta do Mosteiro da Trégua, de muros brancos no meio do campo vermelho, onde uma vez por ano os dois exércitos param um dia inteiro para enterrar os seus. Os monges negociam a trégua, contam os corpos e guardam as armas na porta, e as aldeias dos campos vivem de servir nesse dia e de se esconder nos outros trezentos e cinquenta e nove. Perto dali, o Moinho Vermelho mói num riacho que corre vermelho desde que a guerra começou, e o moleiro velho faz pão para os dois lados sem perguntar de que lado é quem paga. Dizem que no último ano alguém não entregou a faca na porta do mosteiro, e desde então a trégua anda frágil.',
    senhor: { n: 'Nuno Sete-Luas', titulo: 'abade da trégua', desc: 'Abade do Mosteiro da Trégua, que negocia todos os anos com os capitães de Ferro e da Seiva o dia de enterrar, e o único homem da Planície que os dois lados deixam passar. Guarda num livro o número de corpos de cada trégua desde a primeira, e o número nunca diminuiu.' },
    povo: 'tregueiros (os dos campos do mosteiro)',
    fala: 'Falam com a calma dos monges e das enfermeiras, devagar, e dividem o ano em antes e depois da trégua. Chamam o dia de trégua de "o dia" e os outros de "os dias": "Faltam quarenta dias para o dia" e "Nos dias a gente fica em casa, no dia a gente cava."',
    costumes: [
      'No dia da trégua, todos os tregueiros vestem branco, até as crianças, e carregam pás e padiolas para os dois exércitos sem perguntar de que lado é o morto.',
      'Cada família dos Campos guarda debaixo da cama uma faca que não usa, para entregar na porta do mosteiro no dia da trégua, porque é preciso ter uma faca para poder entregá-la.',
      'O pão do Moinho Vermelho é cortado em duas metades iguais antes de ser vendido, e cada metade é vendida para um lado, mesmo que o comprador seja um só.'
    ],
    prato: { n: 'Pão de dois lados', desc: 'Pão redondo de farinha do Moinho Vermelho, rosado por dentro por causa da água do riacho, cortado ao meio antes de ser servido. Os tregueiros comem cada metade de um lado da mesa.' },
    bebida: { n: 'Vinho branco da trégua', desc: 'Vinho branco ralo das vinhas do mosteiro, servido só no dia da trégua, em canecas brancas, aos soldados dos dois lados que enterram os seus. Nos outros dias os tregueiros bebem água fervida e dizem que o vinho é para quem para de matar.' },
    santo: { n: 'A Faca Entregue', desc: 'Não é pessoa: é a primeira faca entregue na porta do Mosteiro da Trégua, na primeira trégua, guardada num nicho de pedra sobre o portão. Os tregueiros dizem que, enquanto alguém entregar a faca, haverá um dia por ano sem morte nova na Planície.', rito: 'Na véspera da trégua, os tregueiros desfilam diante do portão do mosteiro e deixam a faca da família sobre a mesa de pedra; no dia seguinte pegam de volta uma faca qualquer, que nunca é a mesma.' },
    lei: 'Nos Campos da Trégua, quem mata no dia da trégua é entregue aos dois exércitos ao mesmo tempo, e o que sobra é do mosteiro. Quem não entrega a faca na porta não pode enterrar os seus naquele ano.',
    conflito: 'No último ano alguém não entregou a faca, e um capitão de Ferro foi morto no meio dos enterros. Os dois exércitos se acusam, o abade precisa de reféns de cada lado para garantir a trégua deste ano, e os tregueiros sabem que os reféns vão sair das aldeias deles.',
    marcos: [
      { n: 'Riacho Vermelho do Moinho', tipo: 'rio', x: 0.414, y: 0.356, desc: 'O riacho que move o Moinho Vermelho, vermelho desde o primeiro dia da guerra, lento e pesado como xarope. A roda do moinho gira devagar e sai do riacho pingando.' },
      { n: 'Campos Brancos', tipo: 'vale', x: 0.436, y: 0.316, desc: 'Os campos em volta do mosteiro, os únicos da Planície onde a terra não é vermelha, porque os monges a cobrem de cal todo ano para o dia da trégua. Vistos de longe, parecem um lençol estendido sobre uma ferida.' },
      { n: 'Colina da Faca', tipo: 'serra', x: 0.486, y: 0.304, desc: 'Uma colina de onde os capitães dos dois lados assistem aos enterros no dia da trégua, cada um numa encosta. No topo há uma mesa de pedra cheia de marcas de faca.' },
      { n: 'Ossuário dos Dois Lados', tipo: 'ruina_antiga', x: 0.43, y: 0.29, desc: 'Uma cripta antiga junto ao mosteiro onde os monges guardam os ossos que ninguém reclamou, sem separar de que lado eram. As paredes são feitas deles, e é impossível dizer quem lutou por quem.' },
      { n: 'Mata dos Enterros', tipo: 'floresta', x: 0.461, y: 0.364, desc: 'Um bosque ralo de árvores plantadas pelos monges, uma para cada trégua, de onde se tira a madeira das padiolas. As árvores mais velhas são grossas; as mais novas, finas como dedos.' }
    ],
    toponimos: {
      prefixos: ['Trégua', 'Faca', 'Padiola', 'Pá', 'Cal', 'Moinho', 'Mosteiro'],
      sufixos: [' do Dia', ' dos Dois Lados', ' do Abade', ' da Trégua', ' de Cal', ' da Paz'],
      nomes: ['Faca Debaixo da Cama', 'Dia Branco', 'Pão Partido', 'Casal dos Padioleiros', 'Moinho Velho do Riacho', 'Campo de Cal', 'Sítio do Abade', 'Os Dias', 'Três Pás', 'Mesa de Pedra', 'Vinha do Mosteiro', 'Muro Branco', 'Quarenta Dias', 'Roda Vermelha', 'Padiola Leve', 'Caneca Branca', 'Ossada Comum', 'Árvore da Primeira Trégua', 'Refém', 'Portão das Facas', 'Lençol de Cal', 'Pá Emprestada', 'Véspera Branca', 'Metade Rosa']
    },
    estrada: [
      'Os muros brancos do mosteiro aparecem no meio do campo vermelho, limpos como osso lavado.',
      'A roda do Moinho Vermelho gira devagar, pingando água da cor de sangue velho.',
      'Árvores finas plantadas em fila marcam as tréguas, uma por ano.',
      'Um monge cobre o chão de cal com uma pá, cantando baixo.',
      'Tambores da linha da frente batem ao longe, e os tregueiros nem olham.',
      'Uma criança de roupa branca ensaia carregar uma padiola vazia com o irmão.',
      'Na porta do mosteiro, uma mesa de pedra comprida espera, vazia, a véspera da trégua.',
      'O riacho vermelho corre ao lado do caminho, e as pedras dele estão tingidas.',
      'Um soldado ferido de um dos lados bate no portão do mosteiro, e o portão abre.',
      'Cheiro de pão quente vem do moinho, misturado com o cheiro de ferro do riacho.',
      'Na Colina da Faca, duas cadeiras vazias estão viradas cada uma para um lado da encosta.'
    ],
    pequenas: [
      'O moleiro velho corta um pão ao meio e entrega as duas metades ao mesmo comprador, uma em cada mão.',
      'Uma tregueira conta que no último dia carregou um morto que tinha o rosto do marido dela, que luta pelo outro lado.',
      'O abade pergunta ao grupo se algum deles aceitaria ser refém da trégua por um dia.',
      'Um menino guarda debaixo da cama uma faca enferrujada que nunca usou e que a avó também nunca usou.',
      'Dois soldados inimigos esperam juntos na porta do mosteiro, sem armas, sem se olhar.',
      'Uma monja conta os ossos do ossuário e erra a conta de propósito, para não ter de começar de novo.',
      'Uma família de tregueiros discute qual dos filhos vai ser oferecido como refém.',
      'Um capitão da Seiva deixa no mosteiro uma carta para a família de um soldado de Ferro que ele matou.',
      'Um velho tregueiro diz que o vinho branco da trégua é o melhor do mundo porque só se bebe sem matar.',
      'Uma menina planta uma árvore fina na fila das tréguas e pergunta se essa vai ficar grossa.',
      'Um soldado novo pergunta ao grupo se é verdade que alguém não entregou a faca no ano passado.'
    ],
    lendas: [
      'Dizem que a Faca Entregue, no nicho sobre o portão, sangra uma gota no dia em que alguém mata durante a trégua, e que no último ano ela sangrou uma gota a mais do que os monges contaram mortos. Ninguém sabe de quem é a segunda gota.',
      'Conta-se que a primeira trégua não foi negociada por monge nenhum: foi uma mãe com um filho em cada exército, que atravessou o campo entre as linhas carregando os dois corpos, um em cada ombro, até os capitães pararem de atirar para olhar. O mosteiro foi construído onde ela caiu.',
      'Os tregueiros juram que, no dia da trégua, os mortos que se levantam na Planície também param: ficam sentados no campo, de mãos nos joelhos, esperando, e só voltam para a linha quando o sol se põe. Os monges dizem que é o único dia de folga que eles têm.'
    ]
  },

  pla_campo_espadas: {
    reg: 'planicie_rubra', n: 'Campo das Espadas',
    centro: [0.591, 0.304],
    resumo: 'O Campo das Espadas é o leste da Planície Rubra, em volta do Campo das Mil Espadas, o centro da guerra eterna, onde há uma espada fincada no chão para cada soldado que caiu e algumas ainda têm a mão agarrada no punho. É também a borda de Aelvarin, e no Bosque dos Enforcados, logo ali, os elfos penduram os humanos que fogem do Dízimo. O direito de colher o campo, com as armas, as botas e os anéis dos mortos, se disputa no Círculo do Acampamento a cada temporada, e quem colhe sem direito é tratado como ladrão pelas duas bandeiras. Os colhedores vivem de andar entre as espadas de madrugada, antes dos corvos, e conhecem o campo como um padre conhece o cemitério.',
    senhor: { n: 'Guiomar Pé-de-Lama', titulo: 'capitã da colheita', desc: 'Capitã da companhia que ganhou no Círculo, nesta temporada, o direito de colher o Campo das Mil Espadas, e que manda nas aldeias de colhedores como manda na companhia, com soldo e forca. Paga aos colhedores pelo peso do ferro e fica com os anéis.' },
    povo: 'colhedores (os do campo das espadas)',
    fala: 'Falam do campo como lavradores falam da lavoura: safra, colheita, terra boa e terra cansada. Chamam a espada fincada de "pé" e o morto que ainda segura a espada de "dono": "O campo deu boa safra esta semana, muito pé novo" e "Não arranca, que aquele ainda tem dono."',
    costumes: [
      'Os colhedores nunca arrancam uma espada que ainda tem a mão do dono agarrada: esperam a mão soltar sozinha, e há espadas esperando há trinta anos.',
      'Antes de entrar no campo de madrugada, os colhedores amarram um pano vermelho no braço, para que os mortos que levantam os tomem por companheiros e não por inimigos.',
      'Quando um colhedor acha a espada de um conhecido, finca-a de novo, mais funda, e não colhe mais nada naquele dia.'
    ],
    prato: { n: 'Sopa de capacete', desc: 'Sopa grossa de feijão e toucinho cozida num capacete velho, direto na fogueira, na beira do campo, antes da colheita. Os colhedores dizem que capacete de morto cozinha melhor que panela.' },
    bebida: { n: 'Vinho de cantil', desc: 'O vinho que os colhedores acham nos cantis dos mortos, misturado num barril comum e bebido no fim da semana. Cada caneca tem um gosto diferente, e os colhedores apostam de que exército veio.' },
    santo: { n: 'O Dono Que Soltou', desc: 'Um soldado morto cuja mão, dizem, soltou a espada depois de quarenta anos agarrada, no dia em que a filha dele, já velha, veio até o campo procurar. Os colhedores pedem a ele que os donos soltem, e que as filhas venham.', rito: 'No fim de cada temporada, os colhedores amarram uma fita no punho de cada espada que ainda tem dono, com um nome qualquer escrito, para que o dono saiba que alguém ainda passa por ali.' },
    lei: 'No Campo das Espadas, quem colhe sem o direito do Círculo é pendurado por um braço numa espada fincada até a capitã decidir, e as duas bandeiras o tratam como ladrão. Quem tira a espada de um dono antes de a mão soltar paga a espada com a própria mão.',
    conflito: 'Os caçadores da Seiva começaram a pendurar no Bosque dos Enforcados também os colhedores que entram demais na borda da floresta atrás de espadas. A capitã da colheita quer avançar sobre a borda, onde caíram os soldados mais ricos, e os colhedores sabem que vão ser eles a subir nas árvores.',
    marcos: [
      { n: 'Orla da Seiva', tipo: 'floresta', x: 0.634, y: 0.291, desc: 'A borda da floresta de Aelvarin, onde as árvores começam de repente sobre a terra vermelha e, perto do Bosque dos Enforcados, os galhos crescem em volta de corpos humanos. Os colhedores não passam da primeira fileira de árvores.' },
      { n: 'Colinas de Ferro Velho', tipo: 'serra', x: 0.609, y: 0.251, desc: 'Colinas cobertas de couraças, elmos e lâminas quebradas, enferrujando em camadas umas sobre as outras. O chão estala debaixo das botas como gravetos.' },
      { n: 'Vale dos Punhos', tipo: 'vale', x: 0.581, y: 0.286, desc: 'O vale mais denso do Campo das Mil Espadas, onde quase todas as espadas ainda têm dono, mãos ossudas agarradas aos punhos. Os colhedores passam por ali de cabeça baixa e não colhem nada.' },
      { n: 'Lagoa dos Escudos', tipo: 'lago', x: 0.606, y: 0.336, desc: 'Uma lagoa rasa e vermelha onde boiam escudos de todas as bandeiras, presos uns nos outros como uma jangada. Os colhedores pescam os melhores com ganchos.' },
      { n: 'Ribeira do Alicate', tipo: 'rio', x: 0.566, y: 0.346, desc: 'Um riacho onde os homens da Companhia do Alicate lavam os dentes que arrancam dos mortos antes de vendê-los. A água desce cheia de pontinhos brancos.' }
    ],
    toponimos: {
      prefixos: ['Espada', 'Punho', 'Elmo', 'Escudo', 'Couraça', 'Lâmina', 'Cantil'],
      sufixos: [' do Dono', ' da Colheita', ' de Ferro', ' do Campo', ' da Borda', ' dos Corvos'],
      nomes: ['Mil Pés', 'Safra Boa', 'Mão Agarrada', 'Casal do Colhedor', 'Elmo Furado', 'Pano Vermelho', 'Sítio da Capitã', 'Escudo Boiando', 'Três Espadas', 'Punho Solto', 'Ferro Velho', 'Cantil Cheio', 'Dente Lavado', 'Borda da Mata', 'Madrugada', 'Lâmina Quebrada', 'Terra Cansada', 'Gancho de Escudo', 'Fita no Punho', 'Pé Novo', 'Fileira Primeira', 'Ninho de Corvo', 'Barril Comum', 'Capacete de Sopa']
    },
    estrada: [
      'Espadas fincadas no chão se estendem até onde a vista alcança, como uma plantação de ferro.',
      'Uma mão ossuda ainda agarra o punho de uma espada na beira do caminho.',
      'Colhedores com panos vermelhos nos braços andam entre as espadas de madrugada, em silêncio.',
      'Corvos esperam pousados nos punhos das espadas, todos virados para o leste.',
      'O chão estala debaixo das botas, cheio de pedaços de couraça.',
      'A borda verde de Aelvarin aparece de repente sobre a terra vermelha, e nos galhos há formas penduradas.',
      'Uma carroça carregada de espadas sem dono segue para o Acampamento, rangendo.',
      'Fitas coloridas tremulam nos punhos das espadas que ainda têm dono.',
      'Uma lagoa vermelha está coberta de escudos boiando, presos uns aos outros.',
      'O cheiro de ferro é tão forte que dá para sentir na língua.',
      'De vez em quando um morto se levanta entre as espadas, olha em volta e começa a andar para o oeste.'
    ],
    pequenas: [
      'Um colhedor velho encontra a espada de um amigo de infância, finca-a de novo e senta ao lado dela o resto do dia.',
      'Uma menina colhedora aposta com o irmão de que exército veio o vinho da caneca, e ganha.',
      'A capitã da colheita pesa as espadas da semana e paga os colhedores em moedas de dois impérios.',
      'Um dono solta a espada na frente do grupo, de repente, e os colhedores todos param e tiram o chapéu.',
      'Um homem do Alicate passa contando dentes num saquinho, mexendo os lábios.',
      'Uma velha pergunta ao grupo se viram no campo uma espada com uma cruz entalhada no punho.',
      'Um colhedor volta da borda da floresta pálido e diz que viu o primo pendurado num galho.',
      'Dois colhedores brigam por um anel, e a capitã leva o anel e os dois para a forca.',
      'Um menino amarra um pano vermelho no braço e entra no campo pela primeira vez, tremendo.',
      'Uma colhedora remenda a bota de um morto para o filho usar.',
      'Um soldado ainda vivo, perdido no campo, pergunta ao grupo de que lado eles são e não espera a resposta.'
    ],
    lendas: [
      'Dizem que no meio do Campo das Mil Espadas há uma espada sem dono que ninguém consegue arrancar, e que no dia em que alguém a arrancar todos os donos vão soltar as suas ao mesmo tempo e a guerra vai acabar. Colhedores de todas as gerações já tentaram, e a espada não se mexe.',
      'Conta-se que o Dono Que Soltou, quando a filha velha chegou, não apenas soltou a espada: levantou-se, abraçou-a, e os dois caminharam juntos até a borda da floresta. Os colhedores dizem que eles ainda estão lá, sentados debaixo de uma árvore, a única da borda sem ninguém pendurado.',
      'Os colhedores juram que, nas noites de lua cheia, as espadas do campo cantam um som baixo e afinado, todas na mesma nota, e que quem ouve a nota até o fim esquece de que lado lutou. Muitos desertores dizem que foi assim que pararam.'
    ]
  },

  pla_margem_vermelha: {
    reg: 'planicie_rubra', n: 'Margem Vermelha',
    centro: [0.424, 0.449],
    resumo: 'A Margem Vermelha é o sudoeste da Planície Rubra, ao longo do Rio Vermelho, cuja água corre da cor do sangue até um palmo de fundura e cuja ponte de pedra está partida ao meio há tanto tempo que ninguém lembra dela inteira. Na metade que restou, um homem montou uma mesa e cobra para contar o que viu do outro lado, e cobra mais para levar alguém até lá. Os barqueiros da Margem atravessam o rio com feridos, desertores, mortos e recados, e são o único povo da Planície de que todo mundo precisa e que ninguém respeita. Do outro lado do rio a terra é a mesma, vermelha e cheia de ossos, mas todo mundo fala dela como se fosse outro país.',
    senhor: { n: 'Sancha Boca-Torta', titulo: 'mestra das barcas', desc: 'Chefe da guilda dos barqueiros do Rio Vermelho, que marca o preço de cada travessia e decide quais barcas atravessam de dia e quais só à noite. Tem uma barca para cada exército e uma terceira, sem bandeira, que ninguém sabe para onde vai.' },
    povo: 'barqueiros (os da margem; os soldados dizem os de remo vermelho)',
    fala: 'Falam com o jeito arrastado de quem passa o dia remando contra a correnteza e chamam tudo do outro lado do rio de "lá", com uma reverência que não dão a mais nada. Dizem "atravessar" para morrer e "voltar remando" para escapar por pouco: "O cabo atravessou ontem à noite, coitado" e "Voltei remando, mas deixei a bota lá."',
    costumes: [
      'Os barqueiros lavam as mãos no Rio Vermelho antes de cada travessia e as deixam secar sem enxugar, e barqueiro de mãos brancas não é de confiança.',
      'Nenhum barqueiro atravessa sem uma moeda na boca do passageiro, que fica com o barqueiro na outra margem; o passageiro que engole a moeda de medo paga em dobro.',
      'As crianças da Margem aprendem a remar antes de andar, numa bacia de água vermelha, e o primeiro remo de cada uma é queimado no dia em que ela atravessa o rio sozinha.'
    ],
    prato: { n: 'Peixe vermelho', desc: 'Peixe de rio de carne rosada, que vive na água vermelha e come o que a água traz, assado inteiro sobre tábua de barca velha. Os barqueiros o comem todo dia, e os de fora nunca na vida.' },
    bebida: { n: 'Água de remo', desc: 'Aguardente de cevada misturada com água do rio fervida, de um rosado turvo, bebida de um gole no meio da travessia para dar força ao braço. Os soldados a chamam de sangue de barqueiro e bebem também.' },
    santo: { n: 'O Barqueiro de Lá', desc: 'Um barqueiro que, conta-se, atravessou o Rio Vermelho tantas vezes de noite, levando os mortos que ninguém queria, que um dia não voltou mais, e que ainda rema do outro lado buscando os que caem na água. Os barqueiros cumprimentam a névoa do rio antes de partir, por via das dúvidas.', rito: 'Quando um barqueiro morre, os outros o deitam na barca dele, põem o remo nas mãos e a soltam na correnteza à noite, e ninguém olha para onde ela vai.' },
    lei: 'Na Margem Vermelha, quem atravessa o rio sem barqueiro e é pego na outra margem deve a travessia em dobro, e quem atravessa a nado e volta fica proibido de pegar barca por um ano. Quem afunda uma barca alheia vai para o rio amarrado ao remo.',
    conflito: 'Os corpos que descem o Rio Vermelho estão se acumulando contra as colunas da ponte partida e formando uma barragem, e a água está subindo e inundando as aldeias da Margem. O homem da mesa da ponte quer reconstruir a ponte com a madeira das barcas, e a mestra das barcas jura que, se houver ponte, os barqueiros acabam.',
    marcos: [
      { n: 'Rio Vermelho', tipo: 'rio', x: 0.446, y: 0.426, desc: 'O rio que atravessa a Planície de norte a sul, de água vermelha até um palmo de fundura e escura embaixo, lento e pesado, carregando o que a guerra larga. Na altura da Ponte Partida, a correnteza bate nas colunas de pedra e faz um redemoinho que nunca para.' },
      { n: 'Barrancas das Barcas', tipo: 'vale', x: 0.396, y: 0.436, desc: 'Barrancos de barro vermelho na margem oeste, cavados em degraus onde as barcas ficam amarradas e onde os barqueiros moram em casas de tábua sobre estacas. Na cheia, as casas boiam e são amarradas de novo.' },
      { n: 'Charco dos Estandartes', tipo: 'pantano', x: 0.381, y: 0.474, desc: 'Um charco onde o rio larga, na vazante, os estandartes que vêm boiando da linha da frente, emaranhados nos juncos. Os barqueiros os secam e vendem como cobertor.' },
      { n: 'Morro da Outra Margem', tipo: 'serra', x: 0.424, y: 0.481, desc: 'Um morro na margem leste, de onde se vê o rio inteiro e a ponte partida, e onde os soldados que esperam a barca acampam por dias. No topo há um poste com cem cordas de amarrar, todas cortadas.' },
      { n: 'Vau dos Mortos', tipo: 'rio', x: 0.409, y: 0.396, desc: 'Um trecho raso do rio, ao norte, onde dá para atravessar a pé na vazante, com água vermelha até a cintura e o fundo cheio de coisas que se mexem. Só os desesperados passam ali, e os barqueiros cobram para resgatá-los no meio.' }
    ],
    toponimos: {
      prefixos: ['Barca', 'Remo', 'Margem', 'Vau', 'Ponte', 'Estaca', 'Junco'],
      sufixos: [' de Lá', ' da Mestra', ' do Rio', ' da Travessia', ' da Ponte', ' do Barqueiro'],
      nomes: ['Lá', 'Remo Queimado', 'Barca Sem Bandeira', 'Casal do Barqueiro', 'Moeda na Boca', 'Estacaria', 'Sítio da Mestra', 'Margem Funda', 'Três Barcas', 'Redemoinho', 'Mão Rosada', 'Bacia de Remar', 'Coluna Partida', 'Água de Remo', 'Tábua de Barca', 'Cordas Cortadas', 'Voltei Remando', 'Peixe Rosado', 'Casa Boiando', 'Mesa da Ponte', 'Barranco Vermelho', 'Junco de Estandarte', 'Vazante', 'Margem de Cá']
    },
    estrada: [
      'O Rio Vermelho aparece de repente, largo e lento, da cor de sangue em cima e escuro embaixo.',
      'A Ponte Partida termina no meio do rio, e na ponta dela há um homem sentado a uma mesa.',
      'Barcas pintadas com cores de bandeiras diferentes esperam amarradas nas barrancas.',
      'Um barqueiro de mãos rosadas cumprimenta o grupo sem largar o remo.',
      'Um corpo desce a correnteza devagar, de braços abertos, e ninguém na margem se mexe.',
      'Estandartes molhados secam estendidos nos juncos, das duas bandeiras.',
      'Do outro lado do rio, soldados acampados no morro esperam a barca.',
      'O redemoinho em volta das colunas da ponte faz um barulho baixo e contínuo, como uma garganta.',
      'Casas de tábua sobre estacas rangem com a correnteza, amarradas por cordas grossas.',
      'Uma criança rema numa bacia de água vermelha na porta de casa.',
      'Na água rasa do vau, alguma coisa roça as pernas de quem atravessa.'
    ],
    pequenas: [
      'Um soldado ferido oferece ao barqueiro tudo o que tem por uma travessia, e o barqueiro pede só uma moeda.',
      'O homem da mesa da ponte conta ao grupo, por uma prata, o que viu do outro lado, e a história é sempre triste.',
      'Uma mãe pergunta a cada barqueiro se atravessou o filho dela e mostra um lenço com o nome bordado.',
      'Dois barqueiros apostam quem atravessa mais rápido, e um deles leva um desertor escondido debaixo do banco.',
      'Uma menina joga uma pedra no rio e conta quanto tempo a água vermelha leva para fechar.',
      'Um passageiro engole a moeda de medo no meio do rio, e o barqueiro ri e cobra o dobro.',
      'A mestra das barcas passa conferindo as amarras e corta uma corda que não reconhece.',
      'Um velho barqueiro diz que nunca atravessou para lá sem trazer alguém de volta, e que é isso que o mantém vivo.',
      'Um soldado pergunta se há barca que leve para longe da guerra, e a mestra aponta a barca sem bandeira.',
      'Uma família tira água de dentro de casa com baldes, porque o rio subiu de novo.',
      'Um menino conta, orgulhoso, que hoje atravessou o rio sozinho e que vai queimar o primeiro remo.'
    ],
    lendas: [
      'Dizem que o Rio Vermelho não nasce em lugar nenhum: começou a correr no primeiro dia da guerra, de uma poça de sangue que não secou, e foi crescendo a cada batalha. Os barqueiros juram que, no dia em que a guerra acabar, o rio vai secar numa noite e as barcas vão amanhecer em terra.',
      'Conta-se que a ponte não partiu numa batalha: foi um barqueiro que a partiu, numa noite de enchente, com um machado, porque ela estava acabando com o ofício. Os barqueiros não dizem o nome dele, mas toda barca nova tem um machadinho pendurado na popa.',
      'Os barqueiros juram que a barca sem bandeira da mestra leva quem pede para um lugar onde não há guerra, mas que de lá não se volta nem se manda notícia. Muitos pediram, e as famílias não sabem se devem ter inveja ou pena.'
    ]
  },

  pla_despojos: {
    reg: 'planicie_rubra', n: 'Os Despojos',
    centro: [0.611, 0.431],
    resumo: 'Os Despojos são o sudeste da Planície Rubra, em volta do Mercado dos Despojos, para onde vai tudo o que se tira dos mortos da guerra: botas em pilhas, espadas a peso, dentes em vidros e estandartes vendidos como cobertor. Os vendedores são viúvas, desertores e órfãos que aprenderam a correr para o campo antes dos corvos, e as aldeias da comarca são de lona e de madeira de carroça, porque tudo ali já foi de alguém. As crianças dos Despojos sabem o preço de um dente de ouro antes de saber contar até dez, e as viúvas usam três alianças em cada mão. É a terra mais pobre da Planície e a mais bem calçada.',
    senhor: { n: 'Mécia Mão-Leve', titulo: 'rainha dos despojos', desc: 'Viúva de três maridos, todos mortos na guerra e todos despidos por ela antes dos corvos, que hoje manda no Mercado dos Despojos e nas bandas de órfãos que trabalham para ela. Cobra de cada barraca uma parte do que se vende e manda as crianças mais rápidas para as batalhas mais perigosas.' },
    povo: 'despojeiros (gente do mercado dos mortos)',
    fala: 'Falam rápido, como quem negocia, e descrevem as pessoas pelo que estão vestindo, porque roupa é a primeira coisa que eles veem. Chamam o morto de "freguês" e a batalha de "a feira grande": "Freguês bom de bota, mas a casaca já era" e "Amanhã tem feira grande no vale, acorda cedo."',
    costumes: [
      'Os órfãos dos Despojos correm para o campo em bandas de cinco, com sacos, e cada banda tem um nome e um sinal pintado nos sacos; quem mexe no morto de outra banda apanha das cinco.',
      'As viúvas usam nos dedos as alianças dos mortos que despiram e que tinham família, para devolvê-las se um dia alguém vier procurar, e quase ninguém vem.',
      'Nada no Mercado é vendido com o nome do dono: quem acha um nome escrito numa bota, numa carta ou num estandarte risca o nome antes de vender, por respeito ou por medo.'
    ],
    prato: { n: 'Ensopado de ração', desc: 'Ensopado feito com as rações tiradas das mochilas dos mortos dos dois lados, biscoito, carne seca e feijão, cozidos juntos num caldeirão comum. Cada colherada tem gosto de um exército diferente.' },
    bebida: { n: 'Vinho de mochila', desc: 'O vinho achado nas mochilas e nos cantis dos mortos, vendido no mercado em garrafas sem rótulo a preço de água. Os despojeiros dizem que vinho de morto não dá ressaca, porque o morto já teve.' },
    santo: { n: 'A Viúva das Botas', desc: 'Uma viúva que, conta-se, despiu sozinha os mortos de uma batalha inteira para calçar os órfãos do mercado no inverno, e que morreu de frio descalça, porque não sobrou bota para ela. Os despojeiros a pintam de pés nus nas lonas.', rito: 'No primeiro dia de frio, cada barraca do Mercado deixa um par de botas na porta, de graça, para a primeira criança descalça que passar, e quem revende essas botas é expulso do Mercado.' },
    lei: 'Nos Despojos, o morto é de quem chega primeiro, mas os dentes são da Companhia do Alicate, e quem vende dente por fora perde os próprios. Quem despe um ferido que ainda respira passa um dia amarrado nu no meio do Mercado.',
    conflito: 'A Companhia do Alicate quer o direito de despir os mortos antes dos órfãos, para não perder dente nenhum, e ofereceu à rainha dos despojos uma parte do lucro. As bandas de órfãos ameaçam deixar o Mercado e vender por conta própria no Acampamento Rubro, e a rainha não sabe se perde as crianças ou o Alicate.',
    marcos: [
      { n: 'Campo das Botas', tipo: 'vale', x: 0.631, y: 0.406, desc: 'Um vale raso perto do Mercado onde as botas tiradas dos mortos ficam empilhadas em montes do tamanho de casas, separadas por número. O cheiro de couro molhado se sente a uma légua.' },
      { n: 'Morro dos Corvos Grandes', tipo: 'pico', x: 0.619, y: 0.461, desc: 'Um morro de onde os órfãos vigiam a linha da frente para saber onde vai ser a próxima batalha, porque os corvos grandes se juntam ali um dia antes. Quando os corvos levantam voo, as bandas correm.' },
      { n: 'Ribeira dos Órfãos', tipo: 'rio', x: 0.654, y: 0.444, desc: 'Um riacho onde as bandas de órfãos lavam o que tiram dos mortos antes de levar ao Mercado. As crianças pequenas brincam na água, catando botões.' },
      { n: 'Charco dos Dentes', tipo: 'pantano', x: 0.586, y: 0.424, desc: 'Um charco raso onde os homens do Alicate jogam os dentes ruins, que não valem a prata. O fundo é branco, e os sapos dali parecem ter dentes.' },
      { n: 'Carroças Queimadas', tipo: 'ruina_antiga', x: 0.599, y: 0.384, desc: 'Um círculo de carroças de abastecimento queimadas numa batalha de duas gerações atrás, que ninguém tirou do lugar e onde dormem os órfãos mais velhos. As rodas de ferro ainda estão nos eixos.' }
    ],
    toponimos: {
      prefixos: ['Bota', 'Aliança', 'Saco', 'Dente', 'Botão', 'Mochila', 'Estandarte'],
      sufixos: [' do Mercado', ' da Rainha', ' dos Órfãos', ' de Freguês', ' da Feira Grande', ' do Alicate'],
      nomes: ['Freguês Bom', 'Três Alianças', 'Saco Pintado', 'Casal das Viúvas', 'Botão de Ouro', 'Banda dos Cinco', 'Sítio da Rainha', 'Monte de Botas', 'Dente em Vidro', 'Nome Riscado', 'Barraca Velha', 'Pé Calçado', 'Mochila Vazia', 'Feira Grande', 'Lona Remendada', 'Corvo Grande', 'Eixo de Ferro', 'Bota de Graça', 'Garrafa Sem Rótulo', 'Couro Molhado', 'Pés Nus', 'Rua dos Estandartes', 'Primeiro a Chegar', 'Ração Comum']
    },
    estrada: [
      'Montes de botas do tamanho de casas aparecem na beira da estrada, separados por número.',
      'Um bando de crianças com sacos pintados passa correndo em direção ao campo, sem dizer nada.',
      'Barracas de lona e tábua de carroça se espalham por todo lado, com tudo pendurado à venda.',
      'Uma viúva de três alianças em cada mão vende espadas a peso numa balança torta.',
      'Corvos enormes se juntam num morro ao sul, e as pessoas do mercado os olham com atenção.',
      'Vidros cheios de dentes brilham ao sol numa prateleira.',
      'Estandartes dos dois exércitos servem de toldo, de cobertor e de cortina.',
      'O cheiro de couro molhado e de ferro velho é tão forte que gruda na garganta.',
      'Uma criança descalça experimenta botas num monte, uma por uma, até achar um par.',
      'Um homem do Alicate passa com um alicate pendurado no cinto e um saco que tilinta.',
      'Ao longe, os tambores da linha batem, e o mercado inteiro fica mais animado.'
    ],
    pequenas: [
      'Uma menina de oito anos diz ao grupo o preço de cada coisa que eles estão vestindo.',
      'Uma viúva tira do dedo uma aliança e devolve a uma mulher que veio procurar o marido, e as duas choram juntas.',
      'Duas bandas de órfãos brigam por um oficial morto, e o oficial ainda se mexe.',
      'A rainha dos despojos conta moedas de dois impérios numa mesa e separa as falsas sem olhar.',
      'Um desertor vende a própria espada no mercado e pergunta quanto vale a bota que está usando.',
      'Um menino risca com carvão o nome escrito numa bota antes de vendê-la e pede desculpas baixinho.',
      'Um homem do Alicate abre a boca de um morto na frente do grupo, não acha nada e fica furioso.',
      'Uma criança pequena brinca de boneca com um elmo e um pedaço de estandarte.',
      'Uma mulher compra de volta as botas do filho, que reconheceu pelo remendo.',
      'Um órfão mais velho ensina os menores a chegar antes dos corvos e a sair antes de os mortos levantarem.',
      'Uma barraca deixa na porta um par de botas novas, e ninguém tem coragem de levar.'
    ],
    lendas: [
      'Dizem que a Viúva das Botas ainda anda pelos campos da Planície nas noites de geada, descalça, procurando um par do tamanho dela, e que quem deixa uma bota boa na beira do campo amanhece de pés quentes pelo resto do inverno.',
      'Conta-se que um órfão dos Despojos despiu um morto que era ele mesmo, mais velho, com as mesmas cicatrizes e uma aliança que ele ainda não tinha. O menino guardou a aliança e nunca se casou, e até hoje ninguém sabe se fez bem.',
      'Os despojeiros juram que nada que se tira de um morto da Planície pesa o mesmo nas mãos de outro: as botas apertam, as espadas puxam para o lado e as alianças esfriam o dedo. Quem quer usar alguma coisa sem sentir o dono precisa antes pedir licença em voz alta.'
    ]
  },

  pla_lona_grande: {
    reg: 'planicie_rubra', n: 'Lona Grande',
    centro: [0.519, 0.419],
    resumo: 'A Lona Grande é o coração da Planície Rubra, a cidade de lona e lama do Acampamento Rubro e das Tendas dos Serradores, onde mercenários de todos os lados se recuperam entre as batalhas e onde se vende de tudo, de espadas a meninos para carregar lanças. O Conselho de Capitães julga com sete canecas, o Círculo de areia resolve as brigas entre companhias e o mastro da Tenda do Corte serve de forca, e ninguém pergunta de que exército alguém fugiu. Atrás das tendas dos cirurgiões há uma vala de braços e pernas que se mexe à noite, e os aprendizes têm de ir lá com pás. A sudeste, para o lado aonde ninguém vai, o chão é morno como uma ferida, e os mapas ficam em branco.',
    senhor: { n: 'Gonçalo Rosk', titulo: 'capitão-decano do Conselho', desc: 'Capitão da Companhia dos Rosk há trinta temporadas e dono da maior caneca do Conselho de Capitães, o que lhe dá a primeira palavra e a última. Nunca lutou do mesmo lado duas temporadas seguidas e tem orgulho de nunca ter quebrado um contrato no meio.' },
    povo: 'lonistas (a gente de lona do Acampamento)',
    fala: 'Falam a gíria das companhias, cheia de palavras roubadas de Ferro, da Seiva e das Marés, e tratam todo mundo por "par", até quem acabaram de conhecer. Chamam a temporada de "a lona" e o morto que levanta de "o que voltou para a fila": "Par, nesta lona eu luto pela Seiva" e "O cabo morreu ontem e já voltou para a fila."',
    costumes: [
      'Todo lonista tem um par, o companheiro que o levanta quando ele cai, e os pares trocam uma fita de lona no primeiro dia de cada temporada, amarrada no pulso.',
      'Os aprendizes dos Serradores fazem a ronda da vala de braços toda noite com pás e lanternas, e quem volta da primeira ronda sem vomitar ganha uma serra de presente.',
      'Quando uma companhia muda de lado, pinta a lona da tenda de outra cor na mesma noite, e o Acampamento amanhece com as cores trocadas como um tabuleiro.'
    ],
    prato: { n: 'Ensopado de companhia', desc: 'Ensopado de cavalo, cebola e o que a companhia tiver, cozido num caldeirão do tamanho de uma banheira e comido em pé, de caneca, na frente da tenda. Cada companhia jura que o seu é o melhor da Lona.' },
    bebida: { n: 'Vinho da Tenda do Corte', desc: 'Vinho tinto barato servido na Tenda do Corte em canecas de lata, que todo condenado ao mastro tem direito de beber antes. Os lonistas dizem que é o melhor vinho do Acampamento, porque quem bebe não reclama.' },
    santo: { n: 'O Par Que Levantou', desc: 'Um mercenário que, conta-se, carregou o par ferido nas costas por três dias pela Planície, e que, quando o par morreu e levantou, continuou carregando o morto, porque um par não larga o outro. Os lonistas pedem a ele um par fiel e uma morte que não dure.', rito: 'Na noite antes de uma batalha grande, os pares sentam de costas um para o outro na frente da tenda, e cada um diz ao outro o que fazer com as suas coisas se não voltar, e depois não se fala mais disso.' },
    lei: 'Na Lona Grande, quem deixa o par no campo sem tentar levantá-lo perde a fita e a companhia, e nenhuma outra o contrata naquela temporada. Quem mata dentro do Acampamento sem contrato sobe no mastro da Tenda do Corte ao meio-dia.',
    conflito: 'A vala de braços dos Serradores se mexe mais a cada noite, os membros começaram a rastejar para dentro das tendas, e já houve aprendizes que não voltaram da ronda. O Conselho de Capitães discute mudar o Acampamento de lugar, coisa que nunca aconteceu em quatro gerações, e metade das companhias diz que quem sair perde o direito ao Círculo.',
    marcos: [
      { n: 'Vala dos Braços', tipo: 'vale', x: 0.541, y: 0.454, desc: 'Uma vala comprida atrás das Tendas dos Serradores, cheia de braços e pernas cortados e cobertos de cal, que se mexe à noite como uma rede de pesca cheia. Os aprendizes fazem a ronda com pás e lanternas.' },
      { n: 'Colina do Mastro', tipo: 'serra', x: 0.491, y: 0.394, desc: 'Uma colina baixa no meio do Acampamento, onde fica a Tenda do Corte, com o mastro mais alto da Lona servindo de forca ao meio-dia. Do topo se vê o Acampamento inteiro, com as cores das companhias.' },
      { n: 'Ribeira das Duas Tinas', tipo: 'rio', x: 0.494, y: 0.429, desc: 'O riacho onde as lavadeiras do Acampamento lavam a roupa dos dois exércitos em duas tinas, uma para cada lado, pelo mesmo preço. A água sai rosada de uma e de outra.' },
      { n: 'Terreiro do Círculo', tipo: 'vale', x: 0.536, y: 0.374, desc: 'O descampado de terra batida em volta do Círculo, a roda de areia cercada de lanças onde as companhias resolvem as brigas com dois campeões de cada lado. Nos dias de Círculo grande, o terreiro fica cheio de gente apostando.' },
      { n: 'Lameiro Morno', tipo: 'pantano', x: 0.501, y: 0.469, desc: 'Um lamaçal no sul do Acampamento, do lado da terra que os mapas deixam em branco, onde a lama é morna até no inverno. Os lonistas não armam tenda ali, e os cavalos não querem passar.' }
    ],
    toponimos: {
      prefixos: ['Lona', 'Mastro', 'Caneca', 'Serra', 'Tina', 'Fita', 'Companhia'],
      sufixos: [' do Par', ' da Temporada', ' dos Capitães', ' do Círculo', ' de Lona', ' do Corte'],
      nomes: ['Tenda Grande', 'Par Fiel', 'Sete Canecas', 'Casal das Lavadeiras', 'Fita no Pulso', 'Rua das Lonas Brancas', 'Tendas do Barranco', 'Sítio do Capitão', 'Serra de Presente', 'Mastro do Meio-Dia', 'Cor Trocada', 'Lanterna de Ronda', 'Caneca Maior', 'Areia do Círculo', 'Ensopado Grande', 'Lama Morna', 'Barraca do Vinho', 'Tina de Ferro', 'Tina da Seiva', 'Contrato Cumprido', 'Fila dos Mortos', 'Lança Fincada', 'Tabuleiro', 'Costas com Costas']
    },
    estrada: [
      'Tendas de todas as cores se espalham até o horizonte, e a lama da rua chega à canela.',
      'Um pregoeiro anuncia o Círculo de amanhã, com os nomes dos campeões e o valor das apostas.',
      'Meninos de doze anos carregam feixes de lanças maiores do que eles atrás de uma companhia.',
      'O mastro da Tenda do Corte se ergue acima de tudo, com uma corda balançando ao vento.',
      'Duas lavadeiras batem roupa em tinas diferentes, uma de cada exército, conversando como amigas.',
      'Uma companhia pinta a lona da tenda de outra cor, apressada, ao entardecer.',
      'Atrás das tendas dos cirurgiões, a cal de uma vala se mexe devagar.',
      'Um cheiro de ensopado de cavalo, de vinho barato e de lama sobe de tudo.',
      'Dois pares sentam de costas um para o outro na frente da tenda, calados, olhando a noite.',
      'Mortos em fila esperam ordem na beira do Acampamento, quietos, de armas na mão.',
      'Para o sudeste, o céu fica de uma cor desbotada, e ninguém anda para aquele lado.'
    ],
    pequenas: [
      'Um mercenário pergunta ao grupo se precisam de um par e mostra a fita de lona já pronta.',
      'Um aprendiz dos Serradores volta da ronda da vala com a pá quebrada e não quer dizer o que aconteceu.',
      'Dois capitães discutem no Conselho, cada um batendo a caneca na mesa mais alto que o outro.',
      'Uma menina vende o próprio irmão para carregar lanças e conta as moedas duas vezes.',
      'Um campeão do Círculo treina com o par na areia, e o par cai e levanta, cai e levanta.',
      'Um condenado bebe o vinho da Tenda do Corte devagar, elogia e pede outro.',
      'Uma cirurgiã troca de serra com um cirurgião do outro lado, por cortesia.',
      'Um homem jura que acordou com uma mão que não era dele agarrada no tornozelo.',
      'Um capitão velho conta quantas vezes já mudou de lado e erra a conta.',
      'Um menino carregador de lanças pergunta ao grupo de que lado se luta quando não se sabe de que lado se está.',
      'Um cavalo se recusa a passar pela lama morna do sul e derruba o cavaleiro.'
    ],
    lendas: [
      'Dizem que o Par Que Levantou ainda anda pela Planície carregando o par morto nas costas, e que, quando passa por um mercenário que abandonou o seu, para, olha e segue em frente. O mercenário morre na batalha seguinte, e ninguém o levanta.',
      'Conta-se que o Acampamento Rubro foi montado no primeiro ano da guerra por um mascate que queria vender vinho aos dois lados e nunca foi embora, e que o primeiro mastro da Tenda do Corte foi a vara da barraca dele. Os lonistas dizem que, se o Acampamento se mudar, a guerra vai junto.',
      'Os lonistas juram que a lama morna do sul esquenta porque, debaixo dela, a terra está ferida e ainda sangra, e que quem dorme ali sonha com um sino que ainda não tocou. Os capitães proíbem que se fale disso no Conselho.'
    ]
  },

  /* @fim-parte-3 */
});
