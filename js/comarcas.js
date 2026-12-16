/* Crônicas de Vaelmor — comarcas (parte 1): as terras de dentro de cada região.
   Cada região de REGIOES (mundo.js) se divide em 5 a 7 comarcas (o Limiar, em 3), cada uma com a sua gente, o seu senhor,
   o seu santo, a sua lei, o seu conflito, os seus marcos de terreno e os nomes prontos dos seus lugarejos.
   Só dados. Partes, carregadas logo depois de culturas*.js e nesta ordem:
     comarcas.js   cria COMARCAS: Brumafunda, Vale Pútrido
     comarcas_2.js Object.assign: Terra Magra, Durnhal
     comarcas_3.js Object.assign: Aelvarin, Planície Rubra
     comarcas_4.js Object.assign: Ermo Branco, Sahrim
     comarcas_5.js Object.assign: Cinzal, Limiar, Marés Cinzentas
   Campos de cada comarca: reg, n, centro [x, y], resumo, senhor {n, titulo, desc}, povo, fala, costumes, prato {n, desc},
   bebida {n, desc}, santo {n, desc, rito}, lei, conflito, marcos [{n, tipo, x, y, desc}], toponimos {prefixos, sufixos, nomes},
   estrada, pequenas, lendas.
   Coordenadas tiradas do próprio terreno do jogo (MAPA.terra e MAPA.regiao, js/mapa.js): o centro e os marcos de cada comarca
   ficam na região dela e na fatia dela (a comarca de um ponto é a de centro mais perto, como em js/ermos.js).
   As Marés Cinzentas não têm terra própria no MAPA.regiao: as comarcas delas ficam nas ilhas de TERRENO.ilhas.
   Teste: node tools/teste_comarcas.js */
'use strict';

const COMARCAS = {
  /* ======================================================================
     BRUMAFUNDA
     ====================================================================== */
  bru_outeiros_forca: {
    reg: 'brumafunda', n: 'Outeiros da Forca',
    centro: [0.391, 0.549],
    resumo: 'Os Outeiros da Forca são a terra alta e seca de Brumafunda, onde a névoa só chega de madrugada e as quatro estradas dos impérios se cruzam debaixo da forca de quatro braços. Vive-se aqui da estrada e da corda: os outeireiros alugam carroças, vendem pousada, lavam os enforcados e cobram para julgar os que a lei antiga manda julgar na passagem. É a única parte da região onde se enterra pouco, porque os enforcados ficam na forca até a corda podre soltar, e o que cai é vendido. Os de baixo, do pântano, dizem que nos Outeiros a gente esquece de bater prego e aprende a dar nó.',
    senhor: { n: 'Isidoro Cordoeiro', titulo: 'carrasco-mor', desc: 'Chefe da família Cordoeiro, que enforca na Encruzilhada há sete gerações e recebe pagamento dos quatro impérios, de cada um pelo seu morto. Cumpre o que os juízes de passagem sentenciam e manda nos Outeiros pelo único direito que ninguém contesta: é ele quem tem a chave da corda, e quem o contraria aparece no braço da forca que estiver vazio.' },
    povo: 'outeireiros (os de cima da névoa; os brumeiros do pântano os chamam de nós-cegos)',
    fala: 'Falam mais alto que o resto de Brumafunda, porque em cima da névoa a voz não volta, e misturam palavras das quatro estradas. Chamam o enforcado de "pendente" e o viajante de "juiz", meio de brincadeira, meio não: "Chegou juiz pela estrada do norte" e "O pendente do braço de Ferro já secou, pode descer."',
    costumes: [
      'Todo viajante que pousa nos Outeiros recebe na porta um pedaço de corda: se a lei da estrada o chamar para julgar, ele mostra a corda e não pode recusar.',
      'As crianças aprendem os nós antes das letras, e o primeiro nó bem dado é comemorado com sidra e um cobre furado pendurado no pescoço.',
      'Os casamentos se fazem ao pé da forca de quatro braços, com os noivos de mãos amarradas pela mesma corda que já serviu num enforcado, para que o laço segure como segurou.',
      'Quando um enforcado cai sozinho da corda podre, quem o acha primeiro fica com as botas, e o resto vai a leilão na porta da estalagem.'
    ],
    prato: { n: 'Pão de forca', desc: 'Pão redondo e duro, com um nó de massa por cima, assado nos dias de execução e vendido à multidão que vem assistir. Dizem que dá sorte comer o nó primeiro.' },
    bebida: { n: 'Sidra de estrada', desc: 'Sidra forte, misturada com a aguardente que os carroceiros de Durnhal trazem escondida, servida fria em caneca de chifre. É a única bebida de Brumafunda que se toma gelada.' },
    santo: { n: 'O Juiz Que Passa', desc: 'Não é santo de igreja: é o primeiro estranho de cada manhã. Os outeireiros acreditam que o mundo manda pela estrada, todos os dias, um juiz disfarçado, e que é ele quem decide quem sobe na forca e quem desce dela.', rito: 'Ao amanhecer, a primeira pessoa de fora que passa pela Encruzilhada recebe pão, sal e uma pergunta que a família guardou a noite inteira, e a resposta dela vale como sentença dentro de casa.' },
    lei: 'Nos Outeiros a sentença de quem passa é cumprida no mesmo dia, mas o condenado pode pagar para esperar o juiz seguinte, um cobre por hora de estrada. Muitos pobres sobem na forca porque o dinheiro acaba antes de passar alguém com pena.',
    conflito: 'O Império de Ferro quer pôr um juiz de toga fixo na Encruzilhada e acabar com a lei da passagem, e os Cordoeiros já aceitaram o soldo em segredo. Os outeireiros que vivem de pousada e de julgamento sabem que, com juiz fixo, a estrada deixa de parar ali, e o povo de baixo teme que a forca passe a trabalhar todos os dias.',
    marcos: [
      { n: 'Serra da Corda', tipo: 'serra', x: 0.441, y: 0.541, desc: 'Uma lombada de pedra calva a leste da Encruzilhada, de onde se vê a névoa inteira lá embaixo como um lago de leite. Os Cordoeiros secam ali as cordas novas, esticadas entre estacas, e o vento faz elas cantarem.' },
      { n: 'Pico do Último Nó', tipo: 'pico', x: 0.461, y: 0.539, desc: 'O ponto mais alto dos Outeiros, uma pedra lisa onde os carrascos aprendizes dão o último nó do aprendizado, sozinhos, à noite. Quem desce de lá com as mãos tremendo não volta para a corda.' },
      { n: 'Vale dos Pendentes', tipo: 'vale', x: 0.364, y: 0.559, desc: 'Um vale raso entre os outeiros onde os enforcados que caem da corda podre ficam para os corvos até alguém pagar a cova. O capim cresce ali mais verde do que em qualquer outro lugar.' },
      { n: 'Ruínas da Quinta Estrada', tipo: 'ruina_antiga', x: 0.344, y: 0.519, desc: 'Lajes gastas de uma estrada que ninguém sabe para onde ia, saindo da Encruzilhada para o oeste e sumindo no capim. Os velhos dizem que a forca já teve um quinto braço, e que foi serrado.' },
      { n: 'Charco da Descida', tipo: 'pantano', x: 0.386, y: 0.599, desc: 'O lugar onde os Outeiros acabam e a névoa começa de verdade, numa linha tão nítida que dá para pôr um pé em cada lado. Os carroceiros param ali para benzer as rodas antes de descer.' }
    ],
    toponimos: {
      prefixos: ['Nó', 'Corda', 'Forca', 'Outeiro', 'Laço', 'Estaca', 'Cabeço'],
      sufixos: [' da Estrada', ' do Juiz', ' de Cima', ' dos Pendentes', ' do Vento', ' do Leilão'],
      nomes: ['Nó-Cego', 'Outeiro do Juiz', 'Pousada da Corda', 'Três Laços', 'Cabeço da Forca', 'Estacada Velha', 'Vila Pendente', 'Laço Fundo', 'Alto do Carrasco', 'Corda-Bamba', 'Quatro Estradas', 'Pouso dos Juízes', 'Malhada do Nó', 'Cabeço Ventoso', 'Sítio da Corda Podre', 'Lajedo Calvo', 'Cruz do Carroceiro', 'Outeirinho', 'Poço do Enforcado', 'Moita das Botas', 'Casal do Nó', 'Barranco do Leilão', 'Toco Rangedor', 'Lombada Seca', 'Sentença']
    },
    estrada: [
      'A estrada sobe e a névoa fica para trás, baixa como um lençol estendido sobre o pântano.',
      'Uma carroça de Ferro passa com três caixões amarrados, e nenhum carroceiro olha para eles.',
      'Cordas novas secam esticadas entre estacas, cantando no vento como um bicho fino.',
      'Um menino oferece pão de forca na beira do caminho e pergunta, sério, se vocês são juízes.',
      'Na curva do outeiro, uma bota velha pende de um galho, sozinha, girando devagar.',
      'O cheiro de corda alcatroada vem da estalagem antes de qualquer cheiro de comida.',
      'Do alto se ouvem os martelos de Pregaria lá embaixo, abafados pela névoa.',
      'Uma velha varre a estrada na frente de casa e cospe para o lado quando alguém passa sem cumprimentar.',
      'Quatro estandartes desbotados batem no vento sobre a forca, um de cada império, todos rasgados no mesmo lugar.',
      'Pedras empilhadas na beira do caminho marcam onde alguém foi julgado e solto; são poucas.',
      'Corvos esperam pousados nos braços da forca, todos virados para a mesma estrada.'
    ],
    pequenas: [
      'Dois carroceiros discutem quem chegou primeiro à Encruzilhada, porque o primeiro tem de julgar e nenhum dos dois quer.',
      'Uma mulher pede a um viajante que diga em voz alta que o marido dela é inocente, só para ouvir alguém de fora dizer.',
      'O filho mais novo dos Cordoeiros pratica nós num espantalho e chora quando acerta.',
      'Na estalagem, um homem vende pedaços de corda de enforcado como amuleto e jura que cada pedaço é de um homem diferente.',
      'Um condenado conta os cobres que ainda tem e pergunta quanto falta para passar o próximo juiz.',
      'Uma menina corre atrás do grupo para devolver um cobre que caiu e pede, em troca, que ninguém julgue ninguém hoje.',
      'Os moradores fazem fila para ver um enforcado de Sahrim, porque nunca viram um rosto tão tranquilo na forca.',
      'Um pregador de Ferro lê o Código em voz alta para a estrada vazia, ensaiando para quando houver juiz fixo.',
      'Uma família leiloa as botas do pai na porta de casa enquanto ele ainda está pendurado, porque o inverno chega antes da corda podre.',
      'Um velho jura que já julgou trinta e dois homens de passagem e que só se arrepende de ter soltado um.',
      'As crianças brincam de juiz e carrasco, e quem perde tem de ser o juiz.'
    ],
    lendas: [
      'Dizem que o quinto braço da forca foi serrado numa noite de inverno por um juiz de passagem que se recusou a condenar quem quer que fosse, e que os Cordoeiros o penduraram no toco. Desde então, nas noites de geada, o toco range como se ainda segurasse alguém.',
      'Conta-se que um juiz de toga de Ferrumgard passou disfarçado pela Encruzilhada, foi o primeiro de fora a chegar e teve de julgar um ladrão de galinhas. Condenou à forca, por hábito, e foi embora sem saber que o ladrão era o filho que ele tinha largado na estrada vinte anos antes.',
      'Os outeireiros juram que a corda de um inocente nunca aperta: escorrega, afrouxa, desfaz o nó sozinha. Por isso, quando um enforcado sobrevive, ninguém o pendura de novo, e há nos Outeiros uma família inteira que descende de um homem que caiu três vezes.'
    ]
  },

  bru_turfal_vau: {
    reg: 'brumafunda', n: 'Turfal do Vau',
    centro: [0.304, 0.604],
    resumo: 'O Turfal do Vau é o coração de Brumafunda: turfeiras pretas cortadas em degraus, o vau de pedras-túmulo, o moinho dos corvos e a feira onde se vende tudo o que um morto precisa. Aqui se enterra melhor que em qualquer lugar da região, e por isso se enterra caro: cova seca tem dono, e o dono cobra aluguel dos mortos e dos vivos que os visitam. Os turfeiros cortam o chão de dia e o queimam de noite, e sabem pelo cheiro da fumaça se a turfa veio de terra de cova. Quem não tem como pagar vende o próprio corpo na Feira das Mortalhas, entregue depois, e passa o resto da vida sabendo para quem vai.',
    senhor: { n: 'Leocádia Bastião', titulo: 'tabeliã das covas', desc: 'Guarda o Livro das Promessas, onde está escrito para quem vai o corpo de cada pobre do Turfal, e é dona de quase todas as covas secas entre o vau e a Feira. Não usa soldados nem ameaças: basta riscar um nome do livro de covas para uma família inteira passar a enterrar os seus no brejo, onde os mortos voltam.' },
    povo: 'turfeiros (os do Vau; os de fora dizem gente de pá e livro)',
    fala: 'Falam baixo e devagar, como todo brumeiro, mas medem tudo em palmos de turfa e em "anos de cova", o tempo que um morto aguenta sem raspar. Dizem "prometido" para quem vendeu o corpo e "casa paga" para cova seca: "Aquele ali é prometido, não chora por ele, que ele não é mais teu" e "Morreu de casa paga, graças."',
    costumes: [
      'Quem vende o corpo na Feira ganha uma fita parda no tornozelo, e daquele dia em diante a família não pode lavar, vestir nem chorar o morto: quem chora prometido paga multa ao comprador.',
      'Os turfeiros cortam os tijolos de turfa sempre em número ímpar e deixam o último no buraco, para a terra não ficar devendo.',
      'Nas noites de fumaça grossa, as famílias cheiram a lareira e, se a turfa tiver cheiro doce, a casa inteira dorme fora, porque turfa de terra de cova traz os mortos para dentro pela chaminé.',
      'No dia em que uma cova seca vaga, os pobres fazem fila na porta da tabeliã desde a véspera, com o defunto no carrinho de mão.'
    ],
    prato: { n: 'Torta de turfeiro', desc: 'Massa grossa de centeio recheada de toucinho, cebola e ovo de garça, assada debaixo de tijolos de turfa em brasa até a casca ficar preta. Leva-se para o corte enrolada num pano e come-se fria, com as mãos sujas de terra.' },
    bebida: { n: 'Fumo-de-cova', desc: 'Aguardente de turfa envelhecida dentro de covas secas vazias, em barris enterrados ao lado dos mortos que pagaram aluguel. Tem gosto de fumaça, de terra e de um doce que ninguém quer explicar.' },
    santo: { n: 'O Santo da Turfeira', desc: 'O homem tirado inteiro do brejo e guardado na capela de junco da Turfeira do Santo, de pele de couro escuro e rosto em paz, que nunca levantou. Os turfeiros não sabem o nome dele e não querem saber: rezam para morrer como ele, inteiros e quietos.', rito: 'No primeiro corte da primavera, os turfeiros levam ao santo o tijolo de turfa mais bonito do ano, e quem o cortou tem direito de encostar a cabeça no peito dele por um instante, para ouvir o silêncio.' },
    lei: 'No Turfal, o corpo prometido é do comprador desde a hora da morte. Esconder, enterrar ou queimar um prometido é roubo, e o ladrão paga com o próprio corpo, escrito no Livro das Promessas no lugar do outro.',
    conflito: 'Os alquimistas e os pregueiros que compram corpos na Feira começaram a comprar adiantado o corpo de crianças, e a tabeliã aceitou registrar. Metade do Turfal acha que é a única chance de as famílias passarem o inverno, e a outra metade já fala em queimar o Livro das Promessas com a tabeliã dentro.',
    marcos: [
      { n: 'Turfeiras Pretas', tipo: 'pantano', x: 0.266, y: 0.561, desc: 'Léguas de turfa cortada em degraus, com a água preta subindo em cada buraco aberto. Os turfeiros trabalham de joelhos, em fila, e cantam baixo para saber onde está cada um na névoa.' },
      { n: 'Rio das Lápides', tipo: 'rio', x: 0.289, y: 0.651, desc: 'Um rio largo e raso, preto de turfa, que se atravessa pisando em pedras-túmulo arrancadas de cemitérios mais velhos que a vila. Cada pedra ainda tem um nome, e os barqueiros sabem de cor a ordem deles.' },
      { n: 'Lombada dos Corvos', tipo: 'serra', x: 0.36, y: 0.61, desc: 'Uma lombada baixa a leste do moinho, onde os corvos dormem em fileira, todos virados para a vila. Os turfeiros não cortam turfa ali: dizem que a terra é dos pássaros.' },
      { n: 'Cortes Velhos', tipo: 'vale', x: 0.346, y: 0.641, desc: 'Degraus de turfa abandonados há cem anos, cheios de água preta, de paredes retas como as de uma casa. Às vezes aparece numa parede um pé, uma mão, um rosto tranquilo, e os turfeiros tapam com barro sem dizer nada.' },
      { n: 'Outeiro das Covas Secas', tipo: 'serra', x: 0.279, y: 0.606, desc: 'Um outeiro de areia e cascalho, o único chão seco num dia de caminhada, cavado em nichos alugados por ano. Cada nicho tem uma tabuleta com o nome do morto e a data em que o aluguel vence.' }
    ],
    toponimos: {
      prefixos: ['Turfa', 'Vau', 'Cova', 'Laje', 'Torrão', 'Fumo', 'Tijolo'],
      sufixos: [' do Livro', ' das Pedras', ' da Feira', ' dos Corvos', ' do Santo', ' Pago'],
      nomes: ['Torrão Fundo', 'Cova Paga', 'Lajedo do Vau', 'Fumaceira', 'Pá Velha', 'Turfeirinha', 'Degraus Pretos', 'Casal das Fitas', 'Pedra Lida', 'Vau Pequeno', 'Covelinho', 'Fogo de Turfa', 'Sítio do Prometido', 'Corte Novo', 'Cabeça de Barro', 'Moita do Livro', 'Lama Mansa', 'Poça do Santo', 'Casa Paga', 'Três Tijolos', 'Junco Seco', 'Varanda dos Corvos']
    },
    estrada: [
      'Degraus de turfa cortada descem para a água preta, e em cada degrau há uma pá esquecida.',
      'A fumaça das lareiras de turfa fica parada sobre os telhados, grossa como lã.',
      'Uma fila de carrinhos de mão leva defuntos para a Feira das Mortalhas, cada um com uma fita parda no tornozelo.',
      'Os corvos do moinho seguem a estrada de poste em poste, contando em silêncio.',
      'Um barqueiro do vau recita os nomes das pedras-túmulo enquanto o grupo atravessa, um nome por passo.',
      'Tijolos de turfa empilhados secam em pirâmides na beira do caminho, e alguns têm marcas de dedos.',
      'Uma carpideira contratada passa correndo, atrasada para um enterro, ajeitando o véu.',
      'O chão cede um pouco a cada passo, macio e morno, como se respirasse.',
      'Na porta de uma casa, uma tabuleta avisa: aqui mora um prometido, não se chora.',
      'Um turfeiro para o corte, encosta o ouvido na parede de turfa e só volta a cavar depois de um bom tempo.',
      'O sino da capela de junco toca uma vez, baixo, e todo mundo na estrada tira o capuz.'
    ],
    pequenas: [
      'Um homem prometido conta aos filhos, rindo, que vale mais morto do que vivo, e ninguém ri junto.',
      'Uma família leva o avô, vivo, até a porta da tabeliã para saber quanto pagariam por ele, só para fazer as contas do inverno.',
      'Dois turfeiros brigam por um tijolo de turfa que saiu do chão com o formato de uma mão.',
      'Uma menina pergunta ao barqueiro qual das pedras do vau tem o nome da mãe dela, e ele finge não saber.',
      'Um comprador de corpos passa de casa em casa medindo a altura das pessoas com uma vara, de olho nas que tossem.',
      'Na feira, uma carpideira oferece choro com desconto para quem pagar adiantado o enterro de três.',
      'Um velho turfeiro guarda num pote a turfa que cortou no dia em que o filho nasceu, para queimar no dia em que morrer.',
      'Uma viúva tenta comprar de volta o corpo do marido e descobre que ele já foi revendido duas vezes.',
      'O moleiro do Moinho dos Corvos passa fingindo não ouvir quem pergunta o que está escrito no livro dele.',
      'Um menino conta os corvos do telhado da tabeliã e jura que são sempre um a mais do que ontem.',
      'Um coveiro aluga a sombra de uma cova seca para quem quer sentar à tarde, a meio cobre a hora.'
    ],
    lendas: [
      'Dizem que o Santo da Turfeira não foi tirado do brejo: ele saiu sozinho, andou até a beira do corte, deitou de costas e esperou. Os turfeiros que o acharam juram que ele ainda sorria de alívio.',
      'Conta-se que o primeiro Livro das Promessas foi escrito por um padre que comprou o corpo de toda a vila numa noite de fome e morreu antes de receber o primeiro. Os corpos, sem dono, levantaram juntos no oitavo dia e foram embora pela estrada do vau, e nunca se soube para onde.',
      'Os barqueiros dizem que há no vau uma pedra-túmulo de nome apagado, e que quem pisa nela de noite volta para casa com um nome que ninguém consegue ler. Os vizinhos passam a chamá-lo de outro jeito, e em um ano esquecem como ele se chamava antes.'
    ]
  },

  bru_malhadal: {
    reg: 'brumafunda', n: 'Malhadal',
    centro: [0.199, 0.616],
    resumo: 'O Malhadal é a terra dos martelos: uma faixa de lama e pedra preta entre o Campo dos Sem-Lápide e o mar, onde cada aldeia tem forja e cada forja só faz pregos de tornozelo. O barulho não para nunca, nem de noite, e os malhadeiros dormem com ele como outros dormem com chuva; quando um martelo para, todo mundo sai à rua para ver qual cova se mexe. O ferro vem de Durnhal, caro e contado, e quem não tem ferro bate pregos de osso, que seguram menos e se vendem mais barato aos pobres. Na beira do mar, a Gafaria da Névoa fornece os braços que puxam os foles, em troca de pão.',
    senhor: { n: 'Duarte Fornalha', titulo: 'pregueiro-mor', desc: 'Mestre da Guilda do Prego, dono das três maiores forjas e do único contrato de ferro com os mercadores de Durnhal. Decide quanto custa a dúzia de pregos na região inteira, e a aldeia que bate preço por fora descobre que o ferro dela não chegou.' },
    povo: 'malhadeiros (gente de martelo; os do Vau os chamam de surdos)',
    fala: 'Falam gritando e cortam as palavras pelo meio, porque ninguém ouve direito depois de vinte anos de bigorna, e completam as frases com batidas na mesa. Chamam o prego de ferro de "dente" e o de osso de "dente de leite": "Me dá doze dentes e não me venha com dente de leite" e "Martelo parou! Quem está de vigia?"',
    costumes: [
      'Em toda forja há um martelo de vigia, que bate sem parar uma batida por respiração; a família que deixa o martelo de vigia calar paga a ronda da aldeia por um mês.',
      'Os malhadeiros marcam a idade dos filhos em pregos cravados no batente, um por inverno, do chão para cima, e quando alguém da casa morre, o prego dele é arrancado e vai junto no caixão.',
      'O primeiro prego que um aprendiz faz sozinho não se vende: é jogado no Campo dos Sem-Lápide, para algum indigente ter pelo menos um.',
      'Os leprosos da Gafaria que puxam os foles cantam para marcar o ritmo, e os malhadeiros juram que ferro batido ao som daquele canto segura morto o dobro.'
    ],
    prato: { n: 'Caldo de bigorna', desc: 'Caldo de nabo, sebo e osso de porco cozido numa panela pendurada sobre a brasa do fole e mexido com uma barra de ferro que dá gosto de sangue. Come-se em pé, entre uma dúzia e outra.' },
    bebida: { n: 'Água de têmpera', desc: 'A água do balde onde se esfria o prego, guardada de um dia para o outro, com uma colher de mel e uma de aguardente. Os malhadeiros juram que fortalece os braços; os forasteiros juram que tem gosto de chave.' },
    santo: { n: 'Mestre Bigorna', desc: 'Um ferreiro de nome esquecido que, dizem, bateu pregos por sete dias sem parar na noite em que os mortos do Campo dos Sem-Lápide levantaram todos juntos, e caiu morto no oitavo com o martelo erguido. Não tem imagem: a bigorna dele, rachada, fica na praça de Pregaria, e ninguém a usa.', rito: 'Quando morre um malhadeiro, os companheiros batem na bigorna rachada uma vez cada um, em fila, e o último a bater herda as ferramentas do morto.' },
    lei: 'No Malhadal, quem vende prego de osso como se fosse de ferro tem a mão pregada à mesa da forja por um dia inteiro, com um prego feito por ele mesmo. Quem passa pode conferir se o prego segura.',
    conflito: 'Os mercadores de Durnhal triplicaram o preço do ferro neste ano, e o pregueiro-mor repassou tudo para as aldeias e para os pobres. Os malhadeiros pequenos começaram a bater dente de leite escondidos, e já há covas no Campo dos Sem-Lápide que raspam toda noite porque os pregos de osso estão cedendo.',
    marcos: [
      { n: 'Costa das Escórias', tipo: 'costa', x: 0.134, y: 0.599, desc: 'Uma praia de cascalho preto onde as forjas despejam a escória há cem anos, e o mar devolve tudo em pedrinhas lisas e brilhantes. As crianças catam as melhores e vendem aos viajantes como se fossem joias.' },
      { n: 'Brejo dos Foles', tipo: 'pantano', x: 0.161, y: 0.646, desc: 'Um brejo de água ruiva atrás das forjas, onde se joga o carvão gasto e a cinza. Nas noites quietas sobe dele um chiado, como de ferro em brasa mergulhado na água.' },
      { n: 'Cabeço da Bigorna', tipo: 'pico', x: 0.189, y: 0.666, desc: 'O morro mais alto do Malhadal, de onde se ouvem todas as forjas ao mesmo tempo. Os vigias sobem ali nas noites de névoa para escutar qual delas parou.' },
      { n: 'Ribeira Ferrugenta', tipo: 'rio', x: 0.194, y: 0.634, desc: 'Um riacho cor de sangue velho, tingido pela ferrugem das forjas, que corre entre o Campo dos Sem-Lápide e o mar. Os peixes dali têm gosto de prego, e ninguém pesca.' },
      { n: 'Valas do Oeste', tipo: 'vale', x: 0.219, y: 0.574, desc: 'Uma baixada de valas compridas, cavadas para os indigentes quando o Campo dos Sem-Lápide encheu, e já cheias de novo. A cal está sempre úmida, e as cruzes pendem todas para o mesmo lado.' }
    ],
    toponimos: {
      prefixos: ['Malho', 'Fole', 'Prego', 'Escória', 'Bigorna', 'Brasa', 'Tenaz'],
      sufixos: [' da Forja', ' do Fole', ' do Mar', ' de Osso', ' dos Surdos', ' das Doze'],
      nomes: ['Malhada Grande', 'Foles', 'Pregueirinha', 'Bigorna Torta', 'Escorial', 'Casal do Martelo', 'Forja Funda', 'Vila Surda', 'Dente de Ferro', 'Ponta da Escória', 'Brasal Velho', 'Três Foles', 'Batida Longa', 'Ferro Contado', 'Tenazinha', 'Rebite', 'Poça Ruiva', 'Sítio do Fole Rasgado', 'Malhadinha', 'Doze Dentes', 'Cinza de Forja', 'Varela da Têmpera']
    },
    estrada: [
      'O barulho dos martelos chega muito antes das aldeias, como chuva batendo em telhado de lata.',
      'Fumaça de forja e névoa se misturam num cinza amarelado que arde nos olhos.',
      'Uma fila de leprosos de capuz volta da Gafaria para as forjas, cada um com um pão debaixo do braço.',
      'Pregos tortos brilham no barro do caminho, jogados fora, e ninguém se abaixa para pegar.',
      'Um ferreiro de braços enormes grita um cumprimento que ninguém entende e acena com o martelo.',
      'A escória das forjas forma morrinhos pretos na beira da estrada, mornos até de manhã.',
      'No Campo dos Sem-Lápide, as cruzes tortas parecem gente esperando na chuva.',
      'Uma carroça de ferro de Durnhal passa escoltada por quatro homens armados e um escrivão.',
      'O vento do mar traz sal e um cheiro de ferro molhado que gruda na roupa.',
      'De repente um martelo para, e a estrada inteira fica quieta, escutando.',
      'Crianças catam pedrinhas pretas na praia de escória e as guardam na boca para não perder.'
    ],
    pequenas: [
      'Um aprendiz de pregueiro, de orelhas enroladas em pano, pergunta duas vezes o nome de cada um e erra as duas.',
      'Uma velha vende dentes de leite pela metade do preço e jura pela neta que seguram.',
      'Dois malhadeiros apostam quem bate mais pregos antes de a vela apagar, e o perdedor paga a vigia da noite.',
      'Um leproso da Gafaria pede, em vez de pão, um prego de ferro de verdade para quando chegar a hora dele.',
      'Na porta de uma forja, um cartaz do pregueiro-mor avisa o novo preço da dúzia, e alguém escreveu por baixo um número menor.',
      'Uma mulher grita com o marido porque o martelo de vigia parou enquanto ele cochilava, e os vizinhos já estão na rua.',
      'Um menino arrasta um saco de ossos de porco até uma forja pequena e sai com três cobres.',
      'Um coveiro do Campo dos Sem-Lápide reclama que as covas raspam toda noite e que os pregos novos dobram como palha.',
      'Um mercador de Durnhal anota o peso de cada barra de ferro entregue e faz o ferreiro assinar duas vezes.',
      'Uma família inteira bate pregos na cozinha, do avô à caçula, e a caçula é a mais rápida.',
      'Dois homens surdos de forja conversam só por batidas na bigorna, e riem da mesma coisa ao mesmo tempo.'
    ],
    lendas: [
      'Dizem que no fundo do Brejo dos Foles há uma forja afundada onde ainda se bate, e que nas noites de névoa os malhadeiros escutam o martelo debaixo da lama, sempre no ritmo do coração de quem escuta.',
      'Conta-se que um pregueiro avarento vendeu dentes de leite para o enterro da própria mãe, e que ela levantou no oitavo dia, foi até a forja dele e ficou ali, de pé, segurando a bigorna para ele não bater mais. Ele morreu de fome com o martelo na mão, e ninguém teve coragem de tirá-la de lá.',
      'Os leprosos da Gafaria contam que a névoa do Malhadal guarda os nomes de todos os indigentes do Campo dos Sem-Lápide, e que quem respira fundo numa noite sem martelo ouve todos de uma vez, como uma multidão chamando.'
    ]
  },

  bru_juncal_fundo: {
    reg: 'brumafunda', n: 'Juncal Fundo',
    centro: [0.191, 0.719],
    resumo: 'O Juncal Fundo é a ponta de terra baixa que entra no mar a sudoeste de Brumafunda, um mar de taboa cortado por canais onde as palafitas dos juncais se ligam por pontes de corda. Os pequenos vivem de arpoar os mortos que a enchente traz boiando, limpar os ossos e vendê-los no Porto dos Ossos, cujo cais de costela de baleia range de um jeito que não é de madeira. Riem de tudo, porque aprenderam que riso espanta o desalento da névoa melhor que qualquer prece, e contam piada até para o morto que arpoam. Mas o preço do osso quem marca é o cais, e o riso do Charco anda mais curto a cada estação.',
    senhor: { n: 'Custódio Baleeiro', titulo: 'mestre do cais', desc: 'Dono do cais de ossos do Porto dos Ossos e de todas as balanças onde se pesa osso de morto pescado no brejo. Compra dos juncais pelo preço que ele mesmo marca e vende aos alquimistas pelo triplo, e quem vende para outro comprador perde o direito de atracar.' },
    povo: 'juncais (os pequenos do Charco) e cais-ossudos (os grandes do Porto dos Ossos)',
    fala: 'Os juncais falam depressa, rimando sem querer, e transformam toda desgraça em piada antes que ela assente. Chamam o morto que boia de "peixe de pé" e o osso limpo de "prata branca": "Peixe de pé na rede, prata branca no cesto" e "Riu hoje? Então rema, que a maré não espera."',
    costumes: [
      'Cada arpão dos juncais tem nome de parente morto, e quando o arpão acerta um peixe de pé, quem arremessou grita o nome em voz alta, para o parente ver que ainda trabalha pela família.',
      'Os casamentos do Charco acontecem em duas jangadas amarradas no meio do canal; se o nó desatar antes do fim da festa, os noivos têm de rir por um dia inteiro para desfazer o azar.',
      'No Porto dos Ossos, todo marinheiro que chega enfia um osso pequeno, de peixe, de ave ou de outra coisa, numa fresta do cais, como pedágio para o cais não o engolir.',
      'Os juncais nunca enterram um dos seus sem antes contar ao morto a piada preferida dele, e o enterro só começa quando alguém ri de verdade.'
    ],
    prato: { n: 'Enguia em três dobras', desc: 'Enguia defumada, dobrada em três com folha de taboa e assada na brasa de casca de junco, servida com sal grosso e uma piada obrigatória. Quem come sem rir paga a próxima rodada.' },
    bebida: { n: 'Aguardente de taboa', desc: 'Destilada da raiz de taboa nas próprias palafitas, clara como água e forte como coice, guardada em cabaças penduradas no beiral. Os juncais bebem um gole para cada peixe de pé arpoado e param quando perdem a conta.' },
    santo: { n: 'A Velha Rã', desc: 'Uma rã gorda e enorme que, dizem, vive no fundo do canal maior desde antes das palafitas e ri quando alguém se afoga por besteira. Os juncais dizem que ela come os mortos que eles não conseguem arpoar, e a respeitam como a uma tia mandona.', rito: 'Na primeira noite de enchente, cada família joga no canal uma bolinha de pão com um dente de peixe dentro, e quem ouvir a Velha Rã coaxar responde com a melhor piada que souber, aos gritos.' },
    lei: 'No Juncal Fundo, quem vende osso fora da balança do cais perde o barco. Quem esconde debaixo da palafita um peixe de pé que ainda se mexe, por pena ou por parentesco, é amarrado na ponta do cais até a maré baixar.',
    conflito: 'O mestre do cais baixou pela metade o preço do osso e ameaça trazer arpoadores grandes de fora para fazer o serviço dos juncais. Os pequenos estão guardando os ossos debaixo do assoalho em vez de vender, e já há quem fale em afundar as balanças do Porto dos Ossos numa noite de névoa.',
    marcos: [
      { n: 'Canal Grande dos Juncos', tipo: 'rio', x: 0.221, y: 0.731, desc: 'O canal largo e lento que corta o Charco de ponta a ponta, por onde os mortos do brejo chegam boiando na enchente. As palafitas mais velhas ficam nas margens dele, com redes esticadas entre as estacas.' },
      { n: 'Ponta das Baleias', tipo: 'costa', x: 0.131, y: 0.691, desc: 'O cabo onde o mar joga, uma ou duas vezes por geração, uma baleia morta, e de onde vieram os ossos do cais. Os ossos que sobram ficam na praia, enormes, e os meninos brincam de casinha dentro das costelas.' },
      { n: 'Taboal do Riso', tipo: 'pantano', x: 0.164, y: 0.741, desc: 'Um mar de taboa da altura de um homem grande, onde os juncais pescam com arpão em cima de pernas de pau. Quem se perde ali ouve gente rindo em todas as direções.' },
      { n: 'Baía dos Peixes de Pé', tipo: 'costa', x: 0.199, y: 0.776, desc: 'Uma enseada rasa e escura onde a maré traz os afogados que não afundam. No inverno, os juncais montam ali um acampamento de pesca com fogueiras em cima de jangadas.' },
      { n: 'Lombo da Rã', tipo: 'serra', x: 0.189, y: 0.691, desc: 'Um outeiro redondo e verde no meio da ponta, o único chão firme onde cabe um cemitério, e por isso o cemitério dos juncais é pequeno e alto. Os túmulos têm o tamanho de berços, e são de adultos.' }
    ],
    toponimos: {
      prefixos: ['Junco', 'Taboa', 'Rã', 'Enguia', 'Palafita', 'Arpão', 'Costela'],
      sufixos: [' do Canal', ' da Rede', ' de Baixo', ' das Cabaças', ' do Riso', ' da Maré'],
      nomes: ['Palafitinha', 'Cabaça Torta', 'Três Arpões', 'Canal do Meio', 'Rede Rasgada', 'Pé de Rã', 'Ponte de Corda', 'Taboal Miúdo', 'Rinchão', 'Enguieira', 'Costela Grande', 'Risadinha', 'Junco Velho', 'Poça das Tias', 'Ilhota do Arpão', 'Vau do Peixe de Pé', 'Casinha da Baleia', 'Cais Pequeno', 'Charquinho', 'Jangada Fixa', 'Beiral das Cabaças', 'Gargalhada']
    },
    estrada: [
      'O caminho vira ponte de corda entre palafitas, e as tábuas balançam a cada passo.',
      'Risadas vêm de algum lugar no meio do taboal, sem que se veja ninguém.',
      'Ossos limpos secam em varais como roupa, separados por tamanho.',
      'Um juncal de perna de pau passa por cima da água com um arpão no ombro e um morto amarrado atrás.',
      'Cabaças de aguardente pendem dos beirais e batem umas nas outras no vento, como sinos ocos.',
      'No Porto dos Ossos, o cais range debaixo das botas de um jeito que não é de madeira.',
      'Uma criança juncal pula de palafita em palafita sem olhar para baixo.',
      'O cheiro de enguia defumada e de lodo é tão grosso que dá para mastigar.',
      'Uma rede cheia do que o brejo trouxe é puxada para uma varanda: botas, um banco, uma mão.',
      'As balanças do cais brilham no sol fraco, e em volta delas os pequenos esperam em fila, calados, o que neles é estranho.',
      'Um coaxar enorme e grave vem do canal, e alguém responde com uma piada aos berros.'
    ],
    pequenas: [
      'Uma arpoadora juncal conta a mesma piada para cada morto que arpoa e jura que um deles já riu.',
      'Dois meninos pequenos vendem aos forasteiros um osso de dedo "de um rei", com recibo e tudo.',
      'No cais, um capataz grande pesa um cesto de ossos, tira um do topo para ele e anota o resto.',
      'Uma velha juncal pede que alguém alto alcance a cabaça do beiral e paga com um gole.',
      'Um pescador juncal parou de rir há uma semana, e os vizinhos se revezam contando piadas na porta dele.',
      'Um contrabandista do Porto dos Ossos oferece levar qualquer coisa para qualquer lugar, menos criança em semana de lua nova.',
      'Uma família juncal guarda debaixo do assoalho os ossos que não quis vender, e o assoalho já está alto demais.',
      'Um forasteiro tenta arpoar um peixe de pé, erra, cai no canal, e o Charco inteiro para para aplaudir.',
      'Uma noiva juncal confere os nós da amarra da jangada antes do casamento e refaz um de que não gostou.',
      'Um menino grande do Porto dos Ossos apanha dos pequenos por ter chamado um deles de meio arpão.',
      'O dono de uma palafita aluga a varanda por um dia a quem quiser assistir à enchente de camarote.'
    ],
    lendas: [
      'Dizem que a Velha Rã já foi uma juncal que se recusou a parar de rir no dia em que enterraram o marido, e que ficou rindo tanto tempo na beira do canal que virou bicho. Ela ainda coaxa quando alguém chora alto no Charco, para lembrar como se faz.',
      'Os cais-ossudos contam que o cais do Porto dos Ossos cresce sozinho uma tábua por ano, e que ninguém sabe de onde vem o osso novo. Só sabem que, no mesmo ano, some um marinheiro.',
      'Conta-se que um arpoador juncal acertou um dia um peixe de pé que era o próprio avô, e que o avô, com o arpão no peito, contou a melhor piada que o Charco já ouviu antes de afundar de vez. Ninguém lembra a piada, mas todos lembram que riram até chorar.'
    ]
  },

  bru_varzea_noivos: {
    reg: 'brumafunda', n: 'Várzea dos Noivos',
    centro: [0.304, 0.741],
    resumo: 'A Várzea dos Noivos é a planície baixa entre a Abadia da Morte Una e o Brejo Cinzento, que alaga toda primavera e onde cada família tem o seu cemitério pequeno, cercado, com covas lado a lado como camas de casal. Ali se casa com os mortos: quem morre solteiro é casado no oitavo dia com um parente vivo, e quem enviuvou continua casado, porque os varzeanos juram que morto comprometido não levanta. Vivem de urze, de mel e de flores para as covas, e falam dos mortos com a ternura dos namorados. A terra, porém, é do barão, e pela lei dele quem é casado com morto não herda nada.',
    senhor: { n: 'Aldemar Lousão', titulo: 'barão', desc: 'Último de uma família que comprou a várzea ao Império de Ferro por um punhado de prata, quando ninguém mais a queria, e que cobra a taxa do anel de cada casamento com morto. Pela lei dele, quem é casado com morto não pode herdar nem vender terra, e assim a várzea dos viúvos vai, pedaço por pedaço, toda para o barão.' },
    povo: 'varzeanos (os da Várzea; os de fora os chamam de noivos de cova)',
    fala: 'Falam com uma doçura cansada, como quem fala com doente, e usam para os mortos as palavras dos namorados. Chamam a cova de "leito" e o morto da família de "o prometido de casa": "Fui deitar flor no leito do meu" e "Ela tem marido lá embaixo, não vem pedir a mão dela."',
    costumes: [
      'Quem morre solteiro na Várzea é casado no oitavo dia com alguém da família ou da vizinhança, ao lado da cova, para o morto ter por que ficar deitado; o vivo usa um anel de junco trançado até o fim da vida.',
      'Os viúvos não tiram a aliança nem casam de novo: uma noite por mês sentam ao lado da cova do cônjuge, debaixo de um cobertor, e contam as novidades da casa.',
      'Toda mesa tem um prato a mais, virado para baixo, para o noivo ou a noiva de baixo; quem senta naquele lugar sem convite tem de casar com o morto da casa.',
      'Nas cheias, quando a água cobre as covas, as famílias remam até o cemitério e jogam flores sobre a água no lugar do leito de cada um, para o morto saber que não foi esquecido.'
    ],
    prato: { n: 'Bolo de noivado', desc: 'Bolo escuro de castanha e mel de urze, partido em duas metades no casamento com morto: uma se come ao pé da cova, a outra se enterra no leito. Nos outros dias, os pobres fazem o mesmo bolo sem o mel e o chamam de bolo de viúva.' },
    bebida: { n: 'Licor de urze', desc: 'Licor doce e roxo de flor de urze, servido em dois copos, um para o vivo e um para o morto, que fica na beira da cova até evaporar. Os varzeanos dizem que o copo do morto sempre esvazia primeiro.' },
    santo: { n: 'A Noiva da Cheia', desc: 'Uma moça que, conta-se, se casou com o noivo afogado na primeira grande enchente da várzea e caminhou para dentro da água atrás dele. Os varzeanos a pintam de branco nas portas e pedem a ela que os mortos casados fiquem quietos.', rito: 'Na noite da primeira cheia do ano, os casados com mortos soltam na água um barquinho de casca com uma vela acesa, e o barquinho que afunda primeiro diz qual família vai ter o próximo casamento.' },
    lei: 'Na Várzea, quem está casado com morto não pode herdar, vender nem arrendar terra. Quem tenta casar de novo com um vivo tem o anel de junco queimado no dedo e a casa tomada pelo barão.',
    conflito: 'As irmãs da Abadia da Morte Una andam pela várzea dizendo que os mortos não precisam de noivo para descansar, só de uma morte de verdade, e muitos viúvos começaram a levar os seus para lá em vez de casar. O barão chama isso de heresia e de roubo de terra, e já mandou pedir soldados a Ferro para cuidar da abadia.',
    marcos: [
      { n: 'Várzea das Alianças', tipo: 'vale', x: 0.274, y: 0.741, desc: 'A planície baixa que alaga toda primavera, coberta de cemitérios pequenos e cercados, um para cada família. Na cheia, só as cruzes ficam de fora, e de longe parecem uma plantação.' },
      { n: 'Lago das Velas', tipo: 'lago', x: 0.314, y: 0.771, desc: 'Um lago raso e redondo onde as cheias se demoram e onde vão parar os barquinhos de vela da Noiva da Cheia. A margem é coberta de cera velha, de séculos de velas.' },
      { n: 'Outeiro do Barão', tipo: 'serra', x: 0.359, y: 0.674, desc: 'Um outeiro seco acima da cheia onde fica o solar dos Lousão, de pedra cinzenta e janelas sem grade, como se ali os mortos não ousassem subir. Em volta, os campos de urze roxa que o barão tomou dos viúvos.' },
      { n: 'Margem Cinzenta', tipo: 'pantano', x: 0.266, y: 0.791, desc: 'A beira do Brejo Cinzento, onde a cor das coisas começa a ir embora e os varzeanos param de casar, porque ninguém tem vontade. Às vezes se acham ali noivos sentados em pedras, esperando ninguém.' },
      { n: 'Ribeiro da Abadia', tipo: 'rio', x: 0.354, y: 0.744, desc: 'Um riacho limpo e frio que nasce perto da Abadia da Morte Una, o único da várzea onde não se joga flor. Os varzeanos dizem que a água dele não lembra ninguém.' }
    ],
    toponimos: {
      prefixos: ['Aliança', 'Leito', 'Urze', 'Cheia', 'Véu', 'Anel', 'Noiva'],
      sufixos: [' da Várzea', ' de Junco', ' do Barão', ' das Velas', ' de Baixo', ' das Flores'],
      nomes: ['Leito Fundo', 'Casal dos Noivos', 'Urzal', 'Anel de Junco', 'Várzea Mansa', 'Velário', 'Três Leitos', 'Prato Virado', 'Cruzeiro da Cheia', 'Noivado', 'Sítio da Viúva', 'Margem das Flores', 'Barca Pequena', 'Lago do Véu', 'Ponte dos Casados', 'Urzeira', 'Vela Funda', 'Cerca Branca', 'Laje dos Noivos', 'Pouso da Aliança', 'Remanso', 'Flor de Cova', 'Copo do Morto', 'Cheia Velha', 'Mel de Urze']
    },
    estrada: [
      'Cemitérios pequenos e cercados se repetem a cada curva, cada um com um banco de madeira na frente.',
      'Uma mulher de anel de junco conversa com uma cruz, rindo baixinho de alguma coisa.',
      'O caminho segue sobre um aterro estreito, com água parada dos dois lados.',
      'Flores murchas boiam nas poças da estrada, trazidas pela última cheia.',
      'Os campos de urze roxa do barão se estendem até o outeiro, cercados de estacas novas.',
      'Um cortejo de casamento passa com o noivo vivo na frente e um caixão enfeitado atrás.',
      'O sino distante da Abadia toca, e algumas pessoas na estrada fazem o sinal ao contrário.',
      'Pratos virados para baixo aparecem em todas as mesas das varandas, até nas casas vazias.',
      'A névoa aqui é mais clara e cheira a cera e a flor velha.',
      'Um capataz do barão mede uma horta com uma corda enquanto a dona olha da porta, de braços cruzados.',
      'Ao sul, onde começa o Brejo Cinzento, as cores das roupas dos passantes parecem desbotar.'
    ],
    pequenas: [
      'Um viúvo pergunta se alguém pode escrever uma carta para ele ler na cova da mulher, porque nunca aprendeu.',
      'Uma moça se recusa a casar com o primo morto, e a família inteira chora de joelhos na porta dela.',
      'Um menino senta sem querer no lugar do prato virado, e a casa inteira fica em silêncio esperando o que a avó vai dizer.',
      'O capataz do barão cobra a taxa do anel de um velho que acabou de casar com a irmã morta.',
      'Uma irmã da Abadia passa pela estrada com um moribundo numa padiola, e ninguém olha para ela, mas várias pessoas a seguem de longe.',
      'Duas viúvas brigam porque o morto de uma levantou e foi deitar na cova do marido da outra.',
      'Uma noiva de cova costura uma camisa nova para o noivo morto, porque a velha já apodreceu.',
      'Um homem casado com uma morta há trinta anos pede conselho sobre o que dizer a ela, porque hoje conheceu alguém.',
      'Uma criança joga flores na poça da estrada e diz que é para todo mundo que não tem noivo.',
      'Numa varanda, um casal velho janta com dois pratos virados e não diz nada a noite inteira.',
      'Um varzeano oferece a filha viva em casamento ao filho morto do barão, para ganhar de volta um pedaço de terra.'
    ],
    lendas: [
      'Dizem que a Noiva da Cheia volta toda primavera boiando pela várzea, de vestido branco, procurando o noivo em cada cemitério pequeno. Onde ela para, um morto casado levanta, porque ela o chama, e a família precisa casar outra vez.',
      'Conta-se que o primeiro barão Lousão casou com uma morta para tomar a terra dela, e que a morta, ofendida, levantou no oitavo dia e foi sentar na cadeira dele à cabeceira da mesa, e ficou ali, quieta, até ele morrer de velho. Desde então os Lousão jantam em pé.',
      'Os varzeanos juram que o copo de licor esvazia sozinho na beira da cova, e que quando um copo amanhece cheio é porque o morto foi embora para outro lugar e não volta mais, nem para raspar.'
    ]
  },

  bru_baixo_lodo: {
    reg: 'brumafunda', n: 'Baixo Lodo',
    centro: [0.359, 0.839],
    resumo: 'O Baixo Lodo é a ponta sul de Brumafunda, onde o Rio Lodo desce do Vale Pútrido gordo de mortos e se abre num delta de lama até o mar. Os redeiros vivem do que o rio traz, esticando redes de margem a margem e esvaziando os bolsos de quem chega boiando, e todos têm medo de que um dia a febre-negra venha junto com os anéis. A terra inteira pertence ao Convento das Carpideiras, e o aluguel não se paga em moeda: cada família deve horas de choro na capela, todo mês, para manter os mortos deitados. Aqui o silêncio é o pior som que existe, e quem não sabe chorar aprende cedo.',
    senhor: { n: 'Madre Prudência', titulo: 'abadessa das carpideiras', desc: 'Governa o convento e as terras do Baixo Lodo com um livro de turnos onde está escrito quem chora, quando e por quanto tempo. Família que falta ao turno perde a horta para outra, e família que chora mal, sem lágrima de verdade, paga em dobro no mês seguinte.' },
    povo: 'redeiros (gente de rede e de choro)',
    fala: 'Falam com a voz rouca de quem chora por obrigação e põem um suspiro no fim de cada frase, por hábito. Chamam o morto que vem pelo rio de "visita" e a lágrima de "moeda": "Desceu visita de manhã, de bota boa" e "Paguei três moedas hoje e ainda devo duas."',
    costumes: [
      'As crianças do Baixo Lodo aprendem a chorar de encomenda aos seis anos, pensando numa coisa triste escolhida pela mãe, e quem chora mais depressa ganha o turno da madrugada, que vale mais.',
      'Toda visita que fica presa nas redes é revistada e depois virada de rosto para o mar antes de voltar à correnteza, porque morto que vê a terra quer ficar.',
      'As casas não têm porta para o rio, só para a terra, e as janelas que dão para a água estão pregadas por dentro desde a primeira enchente de mortos.'
    ],
    prato: { n: 'Peixe de rede baixa', desc: 'Peixe miúdo do delta, frito inteiro em gordura de porco e comido com espinha e tudo, porque peixe que come morto tem de ser comido inteiro para não sobrar nada dele. Vai com cebola crua e sal de lágrima, raspado dos lenços das carpideiras.' },
    bebida: { n: 'Chá de salgueiro chorão', desc: 'Chá amargo de folha de salgueiro, bebido quente antes do turno de choro para os olhos encherem mais depressa. Os redeiros bebem também para dormir, e dizem que sonham com água.' },
    santo: { n: 'Santa Lágrima', desc: 'A primeira carpideira do convento, que dizem ter chorado sete anos sem parar, e cujo lenço está guardado num relicário de vidro na capela, ainda úmido. Os redeiros pedem a ela que os mortos do rio passem direto, sem parar nas redes.', rito: 'Antes de lançar a rede, o redeiro molha a ponta dela com uma lágrima e diz o nome de alguém que perdeu; quem não consegue chorar na hora usa cebola, sem vergonha nenhuma.' },
    lei: 'No Baixo Lodo, quem ri dentro da capela durante um turno de choro deve ao convento um mês inteiro de madrugadas. Quem ri num enterro é amarrado na Ponte das Redes, de cara para a correnteza, até a próxima visita passar.',
    conflito: 'Desde o outono o Rio Lodo traz mais mortos de febre do que nunca, e duas aldeias de redeiros já têm gente de unhas pretas. A abadessa manda chorar mais e proíbe cortar as redes, porque o convento vive do que elas pegam, e os redeiros jovens querem cortar tudo e deixar o rio levar os mortos para o mar.',
    marcos: [
      { n: 'Rio Lodo', tipo: 'rio', x: 0.379, y: 0.794, desc: 'O rio verde-escuro que desce do Vale Pútrido trazendo os mortos da peste, lento, gordo, com uma espuma amarela nas margens. Em Brumafunda ninguém bebe dele, e quem cai dentro é lavado com vinagre antes de entrar em casa.' },
      { n: 'Delta das Visitas', tipo: 'pantano', x: 0.304, y: 0.829, desc: 'O labirinto de canais onde o Rio Lodo se divide antes do mar e onde os mortos que escapam das redes encalham na lama. Na maré baixa dá para contá-los, e os redeiros contam.' },
      { n: 'Praia do Lenço', tipo: 'costa', x: 0.324, y: 0.876, desc: 'Uma praia cinzenta onde as carpideiras lavam os lenços no mar ao fim de cada turno. A espuma dali é salgada demais, e os redeiros dizem que é de lágrima.' },
      { n: 'Salgueiral Chorão', tipo: 'floresta', x: 0.394, y: 0.846, desc: 'Um bosque de salgueiros de galhos caídos até a água, de onde sai a folha do chá das carpideiras. Os galhos se mexem sem vento, e ninguém corta um sem pedir licença à santa.' },
      { n: 'Banco das Redes Velhas', tipo: 'costa', x: 0.366, y: 0.909, desc: 'Um banco de areia na foz, coberto de redes abandonadas e podres, presas na areia com o que pegaram. Quando a maré sobe, as redes se mexem como gente se debatendo.' }
    ],
    toponimos: {
      prefixos: ['Rede', 'Lodo', 'Lenço', 'Salgueiro', 'Pranto', 'Delta', 'Foz'],
      sufixos: [' da Ponte', ' do Convento', ' de Baixo', ' das Visitas', ' da Foz', ' do Turno'],
      nomes: ['Redinha', 'Lodaçal', 'Choradeira', 'Três Redes', 'Malha Fina', 'Foz Velha', 'Lenço Molhado', 'Salgueiro Torto', 'Turno da Madrugada', 'Canal das Botas', 'Ponta do Delta', 'Margem Gorda', 'Pranto Velho', 'Casal das Carpideiras', 'Anel de Rede', 'Visita Boa', 'Lodo Manso', 'Areal do Lenço', 'Sítio do Suspiro', 'Rede Rota', 'Barra Funda', 'Prainha da Cebola']
    },
    estrada: [
      'O choro da capela do convento atravessa a névoa, baixo e contínuo, como vento num buraco.',
      'Redes esticadas de margem a margem pingam sobre o Rio Lodo, cheias de folhas e de outras coisas.',
      'Uma família de redeiros esvazia os bolsos de um afogado na margem, com pressa, sem olhar o rosto.',
      'A espuma amarela do rio gruda nas botas e cheira doce.',
      'Uma carpideira volta do turno de olhos inchados e cumprimenta todo mundo com um suspiro.',
      'Os salgueiros do caminho deixam cair folhas na água como quem joga moedas.',
      'No delta, os canais se dividem e se juntam de novo, e o caminho de tábuas some debaixo da lama.',
      'Uma criança ensaia o choro de encomenda sentada numa pedra, olhando para o nada.',
      'O vento do mar traz sal e um cheiro de vinagre das casas que lavam quem caiu no rio.',
      'Uma visita desce boiando com a correnteza, de rosto para baixo, com um sapato só.',
      'Na Ponte das Redes, um homem amarrado olha para a água e conta em voz baixa.'
    ],
    pequenas: [
      'Um redeiro acha um anel de casamento numa visita e passa o dia inteiro tentando lembrar de quem era a mão.',
      'Uma menina chora de encomenda tão bem que as carpideiras velhas vêm assistir.',
      'Dois irmãos discutem se cortam a rede da família, e a mãe resolve a discussão chorando por cima dos dois.',
      'Uma noviça do convento ri sem querer no meio do turno e sai correndo antes que alguém anote.',
      'Um redeiro mostra as unhas a todo mundo que passa e pergunta se estão escurecendo.',
      'Um velho vende cebolas na porta da capela para quem não consegue chorar.',
      'Uma visita presa na rede ainda respira, e a aldeia inteira discute se puxa para a margem ou deixa ir.',
      'O livro de turnos da abadessa é lido em voz alta na praça, e uma família descobre que perdeu a horta.',
      'Um menino guarda numa lata os dentes de ouro que tira das visitas, para comprar um turno de madrugada para a mãe.',
      'Uma carpideira aposentada não consegue mais parar de chorar e passa os dias sentada no cais, sorrindo.',
      'Um forasteiro pergunta o caminho e recebe a resposta entre soluços, de alguém que estava no meio do turno.'
    ],
    lendas: [
      'Dizem que o lenço de Santa Lágrima nunca secou porque ela não chorava pelos mortos, chorava pelos vivos que ficavam, e que no dia em que o lenço secar os mortos do rio vão subir a correnteza de volta para o Vale.',
      'Os redeiros contam que a rede da Ponte pegou uma vez uma visita que era o próprio redeiro, com a roupa dele, o anel dele e a cicatriz dele, e que o homem soltou a rede e foi embora de Brumafunda sem dizer para onde. A rede ficou lá, e ninguém pesca nela.',
      'Conta-se que, num ano de muito silêncio, quando o convento não teve carpideiras bastantes, os mortos do Baixo Lodo saíram das covas e foram até a capela chorar por si mesmos, sentados nos bancos. O choro deles foi o som mais triste que já se ouviu, e as carpideiras nunca mais faltaram ao turno.'
    ]
  },

  /* ======================================================================
     VALE PÚTRIDO
     ====================================================================== */
  val_cal_branca: {
    reg: 'vale_putrido', n: 'Cal-Branca',
    centro: [0.491, 0.619],
    resumo: 'Cal-Branca é o canto nordeste do Vale Pútrido, colinas de calcário roídas por pedreiras e fornos onde se queima a pedra que cobre as Fossas. Tudo ali é branco: as estradas, as árvores, as sobrancelhas das pessoas, e a poeira de cal entra nos olhos e na garganta até a tosse ter gosto de giz. Os condenados de Ferro quebram a pedra e alimentam os fornos, e os aldeões livres carregam a cal ainda quente nas costas, com a pele comida até a carne. Na Estacada do Norte, a única porta do cordão, as pessoas encostam a boca nas frestas e pedem pão aos soldados do outro lado.',
    senhor: { n: 'Severo Alcântara', titulo: 'arrematante da cal', desc: 'Comprou do Império de Ferro o contrato da cal do Vale e recebe por carroça entregue nas Fossas, não por homem vivo no fim do dia. Mora do lado de fora do cordão, numa casa caiada que nunca visita no verão, e manda nas pedreiras por meio de capatazes que ganham por peso.' },
    povo: 'caleiros (os de pele branca; os do Lazareto dizem os queimados de giz)',
    fala: 'Falam rouco, com pausas para tossir no meio das palavras, e dão nomes de pão à cal, porque é a única coisa que nunca falta. Chamam a cal viva de "pão quente" e a pele comida de "casca": "Carreguei seis pães quentes hoje e ainda tenho casca nos ombros" e "Fecha a boca na poeira, menino, que giz não se cospe."',
    costumes: [
      'Os caleiros untam os ombros e as mãos com sebo de porco antes de carregar, e quem não tem sebo usa gordura de rato; o cheiro de sebo rançoso é o cheiro de Cal-Branca.',
      'Na porta das casas se pendura um pano molhado, e todo mundo que entra enxuga o rosto nele, porque a poeira que se leva para dentro, dizem, deixa a febre entrar junto.',
      'Quando um condenado cai num forno, os outros param o trabalho por um instante e batem as picaretas na pedra três vezes; é o único enterro que ele vai ter, porque a cal vale mais que o corpo.'
    ],
    prato: { n: 'Papa de giz', desc: 'Papa rala de cevada cozida em água de cal, que fica branca e espessa e enche a barriga por mais tempo, dizem, porque pesa. Os velhos de Cal-Branca têm os dentes brancos como pedra e quebradiços como ela.' },
    bebida: { n: 'Leite de pedra', desc: 'Água de poço deixada a assentar sobre um punhado de cal até clarear, bebida morna e amarga. Mata o verme e a febre, juram os caleiros, e mata também quem bebe demais.' },
    santo: { n: 'O Forneiro', desc: 'Um condenado que, conta-se, se jogou num forno de cal para tirar de lá um menino que tinha caído na boca dele, e cuja forma ficou marcada na parede de dentro, de braços abertos. Os caleiros acendem os fornos pedindo ao Forneiro que ninguém caia naquela fornada.', rito: 'No começo de cada fornada, o mais novo da turma escreve com carvão, na pedra da boca do forno, os nomes de todos os que vão trabalhar, e no fim o mais velho apaga os nomes de quem voltou.' },
    lei: 'Em Cal-Branca, quem rouba cal para caiar a própria casa trabalha uma estação inteira nos fornos com os condenados, e a família perde a casa para o capataz. Quem empurra alguém num forno paga ao arrematante o peso do morto em cal.',
    conflito: 'As Fossas pedem o dobro de cal desde o verão, e o arrematante, sem condenados bastantes, começou a prender aldeões livres por dívida, com argola no pescoço igual à dos presos. Os caleiros livres falam em fugir pela Estacada numa noite sem lua, e os soldados de Ferro do outro lado já sabem.',
    marcos: [
      { n: 'Pedreiras Brancas', tipo: 'serra', x: 0.521, y: 0.616, desc: 'Colinas de calcário cortadas em degraus enormes, brancas de cegar ao sol, onde os condenados quebram pedra com marretas presas ao pulso por corrente. Ninguém olha para cima: a poeira cai como neve.' },
      { n: 'Pico do Giz', tipo: 'pico', x: 0.529, y: 0.599, desc: 'O cume mais alto do Vale, um dente de pedra branca de onde se vê o cordão de estacas inteiro, como a cerca de um curral. Quem sobe lá conta as fogueiras dos soldados do lado de fora, para saber se vale a pena tentar a noite.' },
      { n: 'Vale da Poeira', tipo: 'vale', x: 0.474, y: 0.619, desc: 'Um vale fundo entre as pedreiras e a Estacada, onde a poeira de cal assenta e não sai mais, e tudo tem uma camada branca de dois dedos. As pegadas ficam ali por semanas, e os caleiros leem nelas quem passou.' },
      { n: 'Lagoa de Cal', tipo: 'lago', x: 0.511, y: 0.649, desc: 'Uma lagoa leitosa e morna onde se apaga a cal viva, que ferve e chia quando a carga cai. Ninguém se banha ali, e os bichos que bebem dela ficam brancos e duros na margem.' },
      { n: 'Ribeira das Argolas', tipo: 'rio', x: 0.479, y: 0.649, desc: 'Um riacho estreito onde os condenados lavam as feridas no fim do dia, com as argolas do pescoço batendo na pedra. A água desce turva, cor de leite, até as Fossas.' }
    ],
    toponimos: {
      prefixos: ['Cal', 'Giz', 'Forno', 'Pedra', 'Argola', 'Poeira', 'Caieira'],
      sufixos: [' do Forno', ' da Estacada', ' do Giz', ' das Argolas', ' de Cima', ' da Poeira'],
      nomes: ['Caiada', 'Forno Velho', 'Três Fornos', 'Pedra Branca', 'Giz Fundo', 'Casal da Argola', 'Poeirinha', 'Boca do Forno', 'Lagoa Leite', 'Sebo Rançoso', 'Pão Quente', 'Degrau Grande', 'Marreta', 'Alto do Giz', 'Caleirinha', 'Brancal', 'Cal Viva', 'Ponte da Corrente', 'Sítio do Capataz', 'Tosse Seca', 'Pedreira Funda', 'Fresta']
    },
    estrada: [
      'A estrada é branca de poeira de cal, e cada passo levanta uma nuvem que demora a assentar.',
      'Uma fila de homens com argolas no pescoço passa carregando cestos fumegantes nas costas.',
      'As árvores da beira do caminho estão brancas até a última folha, como se tivesse nevado no verão.',
      'Do alto das pedreiras vem o som das marretas, desencontrado, e uma tosse que não para.',
      'Uma mulher passa sebo nos ombros do filho antes de ele pegar o cesto, sem dizer nada.',
      'A boca de um forno de cal brilha laranja no meio do dia, e o ar em volta treme.',
      'Na Estacada, mãos aparecem nas frestas entre as estacas, de palmas para cima.',
      'O cheiro é de pedra queimada e de sebo rançoso, e arde no fundo do nariz.',
      'Um capataz pesa os cestos numa balança de gancho e anota com giz na própria manga.',
      'Pegadas antigas na poeira branca contam quem passou por ali na semana passada.',
      'Uma carroça de cal desce para as Fossas, e o carroceiro cobre a boca com um pano molhado em vinagre.'
    ],
    pequenas: [
      'Um caleiro mostra as costas em carne viva e pergunta se alguém tem sebo de verdade para trocar por pão.',
      'Um menino escreve o próprio nome na boca do forno com carvão, por brincadeira, e a mãe apaga correndo.',
      'Pela fresta da Estacada, uma velha negocia com um soldado o preço de uma laranja.',
      'Dois condenados discutem quem ficou com a argola mais leve, e um deles ganha porque está mais magro.',
      'Uma moça caiou a porta de casa com cal roubada e agora está sentada na frente dela, esperando o capataz.',
      'Um velho caleiro já não enxerga, de tanta poeira, e ainda assim acha o caminho dos fornos pelo calor.',
      'O capataz anuncia que a próxima fornada vai precisar de vinte braços a mais, e ninguém olha para ele.',
      'Uma criança faz bonecos de cal molhada, e eles endurecem antes de ela terminar.',
      'Um homem livre conta que assinou uma dívida sem saber ler e acordou com argola no pescoço.',
      'Pela fresta, um soldado de Ferro joga um pão para dentro, e três pessoas caem em cima dele.',
      'Um caleiro tosse uma pasta branca e rosada na mão e esconde a mão nas costas quando o capataz passa.'
    ],
    lendas: [
      'Dizem que nas noites de fornada grande a forma do Forneiro aparece na parede de cada forno, de braços abertos, e que ninguém cai naquela noite. Quando a forma não aparece, os caleiros sabem que alguém vai ficar lá dentro, e tiram a sorte entre si quem trabalha mais longe da boca.',
      'Conta-se que o primeiro arrematante da cal mandou caiar o próprio túmulo com a melhor cal do Vale, e que a cal comeu o corpo dele em uma noite, até o osso, até o pó. O túmulo ainda está lá, branco e vazio, e nenhum arrematante depois dele quis ser enterrado no Vale.',
      'Os caleiros contam que a Lagoa de Cal já foi um lago de água azul onde as famílias do Vale nadavam no verão, antes da febre. Dizem que no fundo dela, debaixo do leite, ainda há uma aldeia de pedra branca, com as pessoas dentro, paradas no meio do que estavam fazendo.'
    ]
  },

  val_terra_bicos: {
    reg: 'vale_putrido', n: 'Terra dos Bicos',
    centro: [0.464, 0.706],
    resumo: 'A Terra dos Bicos é o miolo do Vale Pútrido, entre a Vila dos Bicos e as Fossas, onde os médicos da peste andam de capa encerada e máscara de bico e carimbam os atestados de saúde que valem mais que ouro. Cada casa tem uma gaiola de corvo na janela, porque o corvo para de cantar quando a febre entra, e cada família tem alguém trabalhando para os bicos: colhendo erva, costurando capa, lavando máscara, carregando morto. As Fossas ficam a meio dia de caminhada, valas do tamanho de lagoas cobertas de cal que se mexe, e o vento traz delas um cheiro doce que ninguém consegue tirar da roupa. Aqui a doença é um negócio, e o carimbo é o patrão.',
    senhor: { n: 'Amélia Corvo', titulo: 'decana dos bicos', desc: 'Preside o Colégio dos Bicos e guarda o carimbo-mestre, sem o qual nenhum atestado vale fora do Vale. Decide quais aldeias são visitadas pelos médicos e quais são declaradas perdidas, e uma aldeia perdida deixa de receber água, erva e visita até não precisar mais de nada.' },
    povo: 'bicudos (os que servem aos bicos; os de fora dizem gente de gaiola)',
    fala: 'Falam por trás de panos amarrados no rosto, abafados, e usam a língua dos médicos para tudo, até para o tempo e para o amor. Dizem "limpo" e "carimbado" em vez de bom e certo, e "corvo calado" para qualquer desgraça: "Está carimbado, pode confiar" e "Corvo calado na casa da Brites, ninguém entra lá."',
    costumes: [
      'Toda manhã, antes de abrir a porta, a família escuta o corvo da gaiola; se ele não canta, ninguém sai e ninguém entra até o médico passar, nem que demore uma semana.',
      'As crianças da Terra dos Bicos ganham no quinto aniversário a primeira máscara de bico, pequena, de couro velho, recheada com as ervas que a mãe conseguiu, e a usam até rasgar.',
      'Quando alguém consegue um atestado, a família dá uma festa sem música e sem abraço, a um braço de distância, e o atestado passa de mão em mão embrulhado num pano limpo.'
    ],
    prato: { n: 'Pão de erva amarga', desc: 'Pão de cevada recheado com as ervas que sobram do enchimento das máscaras, arruda, alho e losna, amargo de fechar a garganta. Os bicudos juram que quem come esse pão todo dia não pega febre, e os médicos não desmentem.' },
    bebida: { n: 'Vinagre de máscara', desc: 'Vinagre forte de cevada em que ficaram de molho as ervas das máscaras usadas, bebido em goles pequenos antes de sair de casa. Queima a boca, e os bicudos acham que é isso que faz efeito.' },
    santo: { n: 'O Corvo Cantor', desc: 'O primeiro corvo de gaiola do Vale, que, dizem, cantou sem parar durante a primeira febre e só se calou quando a última casa da vila sarou. Os bicudos o pintam de preto nas portas, de bico aberto, e pedem a ele que o corvo de casa não se cale.', rito: 'No dia do primeiro canto da primavera, cada família solta o corvo da gaiola por uma hora; se ele voltar sozinho, a casa terá um ano limpo, e se não voltar, a família compra outro e não comenta.' },
    lei: 'Na Terra dos Bicos, quem usa máscara de bico sem ser médico passa um dia na praça com a máscara colada ao rosto com breu. Quem mata ou solta um corvo de gaiola alheio paga com a quarentena da própria casa.',
    conflito: 'A decana declarou perdidas três aldeias perto das Fossas, e os médicos deixaram de ir lá; os moradores que tentam sair são devolvidos pelos soldados da quarentena. Os bicos mais jovens começaram a ir escondidos, à noite, sem carimbo e sem ordem, e o Colégio já fala em tirar a capa de quem for pego.',
    marcos: [
      { n: 'Colinas das Gaiolas', tipo: 'serra', x: 0.476, y: 0.699, desc: 'Morros baixos cobertos de casinhas caiadas, cada uma com a sua gaiola de corvo na janela, de onde se ouve de manhã um canto rouco espalhado. Quando há silêncio numa colina inteira, ninguém sobe.' },
      { n: 'Ervais da Arruda', tipo: 'vale', x: 0.446, y: 0.689, desc: 'Um vale de hortas de arruda, losna e alho, plantadas em canteiros numerados para o enchimento das máscaras. As colhedoras trabalham de rosto coberto, e o cheiro é tão forte que espanta até as moscas.' },
      { n: 'Ruína da Primeira Quarentena', tipo: 'ruina_antiga', x: 0.455, y: 0.705, desc: 'Os restos de um cercado de pedra mais velho que o cordão de Ferro, onde, contam, se trancaram os primeiros doentes do Vale. O mato não cresce dentro do cercado, e as pedras são frias até no verão.' },
      { n: 'Charco Doce', tipo: 'pantano', x: 0.474, y: 0.721, desc: 'Um charco raso entre as Fossas e as colinas, onde se junta a água que escorre das valas, com uma nata amarela por cima e um cheiro de bolo passado. Nada cresce ali, e as moscas são do tamanho de um polegar.' },
      { n: 'Ribeiro das Capas', tipo: 'rio', x: 0.469, y: 0.744, desc: 'Um riacho onde as lavadeiras dos bicos lavam as capas enceradas e as máscaras, batendo-as em pedras chatas. A água desce oleosa e com cheiro de erva, e ninguém a bebe.' }
    ],
    toponimos: {
      prefixos: ['Bico', 'Gaiola', 'Corvo', 'Capa', 'Arruda', 'Carimbo', 'Losna'],
      sufixos: [' do Colégio', ' das Gaiolas', ' da Capa', ' da Febre', ' do Atestado', ' de Erva'],
      nomes: ['Bico Torto', 'Gaiolinha', 'Corvo Rouco', 'Arrudal', 'Capa Velha', 'Carimbada', 'Três Gaiolas', 'Losnal', 'Máscara Rota', 'Casal do Médico', 'Canto Rouco', 'Erva Doce', 'Vila Calada', 'Vala Nova', 'Sítio do Bico', 'Alho Bravo', 'Porta Riscada', 'Ponte das Capas', 'Casinha Limpa', 'Corvo Novo', 'Breu', 'Atestado Velho']
    },
    estrada: [
      'Um médico de bico passa a cavalo, e as pessoas da estrada se afastam três passos sem que ninguém mande.',
      'De cada janela pende uma gaiola com um corvo dentro, e alguns cantam, roucos, quando o grupo passa.',
      'O cheiro de arruda e alho dos ervais sobe pela estrada como um muro.',
      'Uma porta riscada de cal com uma cruz grande avisa que ali ninguém entra.',
      'O vento muda, e chega das Fossas um cheiro doce de bolo passado que fecha a garganta.',
      'Lavadeiras batem capas enceradas nas pedras do riacho, todas de rosto coberto.',
      'Um carroceiro passa levando mortos acorrentados de dois em dois, e ninguém olha.',
      'Uma criança de máscara de bico pequena acena com a mão enluvada.',
      'Na beira do caminho, um corvo morto pregado num poste serve de aviso para alguma coisa que ninguém explica.',
      'Fogueiras de pano de doente fumegam atrás das casas, com cheiro de lã queimada.',
      'Um silêncio estranho cobre uma colina inteira, sem um canto de corvo.'
    ],
    pequenas: [
      'Uma mulher implora a um médico de bico que olhe as unhas do filho, e ele cobra antes de olhar.',
      'Um homem vende atestados falsos debaixo da capa, e o carimbo dele está com a letra trocada.',
      'Dois vizinhos brigam porque o corvo de um parou de cantar e o outro quer que ele saia da rua.',
      'Uma colhedora de ervas desmaia no meio do arrudal, e as outras esperam um médico antes de tocar nela.',
      'Um menino carrega a gaiola do corvo para todo lado, até para dormir, com medo de que ele pare.',
      'Uma festa de atestado acontece no quintal, com gente sentada a um braço de distância, sorrindo sem se tocar.',
      'Um médico jovem pergunta baixinho se alguém conhece o caminho para as aldeias perdidas.',
      'Uma velha costura capas enceradas para o Colégio e guarda os restos de pano para a própria mortalha.',
      'Um carregador das Fossas lava as mãos com vinagre até sangrar antes de entrar em casa.',
      'Um corvo escapa da gaiola, e uma rua inteira sai correndo atrás dele com redes e pragas.',
      'Uma família recebe o atestado da filha e descobre que custou o dinheiro da cevada do inverno.'
    ],
    lendas: [
      'Dizem que o Corvo Cantor ainda vive, velho e cego, numa gaiola de ouro no Colégio dos Bicos, e que no dia em que ele parar de cantar a febre vai sair do Vale e pegar o resto do mundo. Os médicos negam, mas ninguém nunca viu o Colégio sem um canto vindo do porão.',
      'Conta-se que uma médica de bico tirou a máscara para dar o último gole de água a um doente que ela amava, e que a febre não a pegou. Os bicudos dizem que foi o carinho, os médicos dizem que foi sorte, e a máscara dela, guardada num baú, nunca perdeu o cheiro de erva.',
      'Os carregadores das Fossas juram que, nas noites sem lua, a cal das valas se ergue devagar, como um lençol com alguém debaixo, e que se ouve uma voz doce de mulher chamando as pessoas pelo apelido de criança. Quem responde amanhece com as unhas pretas.'
    ]
  },

  val_tres_cadeados: {
    reg: 'vale_putrido', n: 'Três Cadeados',
    centro: [0.421, 0.639],
    resumo: 'Três Cadeados é a terra em volta do Lazareto da Ponte Negra e do Poço Doce, a única água limpa do norte do Vale, que sai de um poço com tampa de ferro e três cadeados. Cada cadeado tem um dono, os três se odeiam, e o poço só abre quando os três concordam, o que transforma cada copo de água numa negociação entre famílias inimigas. Os moradores compram água a copo, fervem a do rio quando não podem pagar e aprendem a medir a sede em moedas. Do Lazareto vêm os soldados que enforcam quem tenta tirar água à noite, e para lá vão os que adoecem por beber do rio.',
    senhor: { n: 'Brígida Sarmento', titulo: 'chave-mestra', desc: 'A mais velha dos três donos dos cadeados do Poço Doce e a única que sabe ler, e por isso quem escreve as contas dos três. Os outros dois, o tanoeiro Elpídio Vaz e o capelão Ruperto Lis, a odeiam e precisam dela, e a água da comarca inteira sobe e desce de preço conforme os três brigam.' },
    povo: 'poceiros (gente do poço; os do Lazareto dizem os de copo na mão)',
    fala: 'Falam negociando, mesmo quando não estão vendendo nada, e respondem a toda pergunta com outra sobre preço. Medem a distância em copos, o tanto de água que se bebe no caminho, e chamam o rio de "o caro", porque água de rio sai cara em febre: "Quanto vale para você saber?" e "Não bebe do caro, que o caro cobra depois."',
    costumes: [
      'Os casamentos de Três Cadeados se fecham com um copo de água do Poço Doce dividido pelos noivos, pago metade por cada família e contado gota a gota.',
      'Toda casa tem três potes de água: um de poço, para beber, um de rio fervido, para cozinhar, e um de chuva, para lavar o morto quando ele vier.',
      'Quem visita alguém leva um copo de água de presente, e quem recusa o copo ofende a casa inteira.',
      'Os filhos das três famílias dos cadeados são proibidos de se casar entre si, e os que se apaixonam fogem pelo rio, e quase sempre bebem dele.'
    ],
    prato: { n: 'Sopa de três águas', desc: 'Sopa de alho e cevada cozida em água de rio fervida três vezes e temperada no fim com um gole de água do Poço Doce, para dar gosto de limpo. É servida em tigela pequena, porque água é cara.' },
    bebida: { n: 'Água de cadeado', desc: 'A água do Poço Doce, servida em copo de estanho com a marca do cadeado de quem a vendeu. É fria e sem gosto nenhum, e os poceiros a bebem devagar, de olhos fechados, como quem reza.' },
    santo: { n: 'A Moça do Balde', desc: 'Uma menina que, dizem, desceu ao fundo do Poço Doce num balde, no tempo da primeira febre, para desentupir a nascente, e não subiu mais. Os poceiros acreditam que ela ainda está lá embaixo, segurando a água limpa com as duas mãos.', rito: 'Toda manhã, antes de vender o primeiro copo, os donos dos cadeados derramam um gole de volta no poço e dizem "obrigado, menina", os três juntos, a única coisa que dizem juntos o dia inteiro.' },
    lei: 'Em Três Cadeados, quem tira água do Poço Doce à noite é enforcado na tampa de ferro, e o corpo fica ali até o dono de cada cadeado vir abrir o seu. Como os três raramente vêm no mesmo dia, os enforcados ficam muito tempo.',
    conflito: 'O capelão Ruperto Lis jurou que não abre mais o seu cadeado enquanto os outros dois não lhe derem metade do lucro, e há sete dias o Poço Doce está fechado. Os poceiros estão bebendo do rio, a febre já entrou em duas ruas, e o Lazareto ameaça arrombar a tampa e tomar a água para si.',
    marcos: [
      { n: 'Rio da Ponte Negra', tipo: 'rio', x: 0.419, y: 0.661, desc: 'O rio verde e lento que passa debaixo da ponte de pedra preta do Lazareto, carregando as cinzas dos barracos queimados. Os poceiros o chamam de o caro e só o bebem fervido três vezes.' },
      { n: 'Serra da Nascente', tipo: 'serra', x: 0.452, y: 0.648, desc: 'Uma serra baixa a leste do Poço Doce, de onde, dizem, vem a água limpa, por baixo da pedra. Os três donos dos cadeados mantêm vigias ali para que ninguém cave outro poço.' },
      { n: 'Estacal das Jaulas', tipo: 'vale', x: 0.386, y: 0.646, desc: 'Um campo raso a oeste do Lazareto, cheio de jaulas de quarentena de madeira, onde os recém-chegados esperam com o nome na lista do escrivão. As jaulas mais velhas viraram galinheiro, e algumas não.' },
      { n: 'Poços Tapados', tipo: 'ruina_antiga', x: 0.434, y: 0.604, desc: 'Uma fileira de poços antigos, tapados com pedra e cal, que o Lazareto mandou fechar quando a água deles ficou doce demais. Os poceiros ainda encostam o ouvido nas tampas e juram que lá embaixo se escuta água correndo.' },
      { n: 'Charco do Copo', tipo: 'pantano', x: 0.446, y: 0.656, desc: 'Um charco de água parada e verde atrás das casas, onde os que não podem pagar o copo vão encher o balde à noite. A margem tem pegadas fundas e, de vez em quando, uma bota sem dono.' }
    ],
    toponimos: {
      prefixos: ['Cadeado', 'Copo', 'Poço', 'Balde', 'Tampa', 'Jaula', 'Chave'],
      sufixos: [' do Lazareto', ' da Ponte', ' de Ferro', ' das Três', ' da Lista', ' do Capelão'],
      nomes: ['Três Chaves', 'Copo Raso', 'Balde Fundo', 'Tampa de Ferro', 'Casal do Tanoeiro', 'Água Paga', 'Fervedouro', 'Cadeado Velho', 'Sítio da Lista', 'Jaula Nova', 'Copinho', 'Poço Cego', 'Rua do Tacho', 'Vau Caro', 'Pote de Chuva', 'Ponte Preta', 'Chave Torta', 'Bica Seca', 'Balde da Moça', 'Três Potes', 'Escrivaninha', 'Gota Contada']
    },
    estrada: [
      'Uma fila de gente com copos de estanho na mão espera calada ao lado de uma tampa de ferro fechada.',
      'O rio corre verde ao lado da estrada, e ninguém se abaixa para beber.',
      'Tachos de ferver água fumegam na porta de todas as casas.',
      'Um enforcado pende da tampa do poço, com um copo vazio amarrado ao pulso.',
      'Jaulas de quarentena se enfileiram no campo, algumas com gente sentada dentro, olhando a estrada.',
      'Soldados de Ferro do Lazareto passam com panos de vinagre no rosto e lanças viradas para baixo.',
      'Uma menina oferece um gole de água por um cobre e esconde o copo no avental quando um soldado olha.',
      'Fumaça de barraco queimado sobe do outro lado da Ponte Negra.',
      'Os cadeados da tampa do Poço Doce brilham ao sol, três, cada um de um tamanho.',
      'Um homem lava os pés num balde e depois vende a água para quem não pode pagar a do poço.',
      'A estrada tem cheiro de alho cru, de vinagre e de fumaça molhada.'
    ],
    pequenas: [
      'Dois homens com chaves penduradas no pescoço se cruzam na rua e cospem no chão ao mesmo tempo.',
      'Uma mãe negocia meio copo de água para a filha doente e paga com a única panela que tem.',
      'Um escrivão do Lazareto anota o nome de cada um que passa e erra de propósito o de quem não paga.',
      'Um menino enfia por uma fresta da tampa um barbante com um trapo e chupa o trapo molhado.',
      'O capelão Ruperto Lis abençoa a fila de sedentos e lembra a todos que o cadeado dele continua fechado.',
      'Uma viúva mostra o copo de estanho do marido, com a marca de um cadeado que já não existe.',
      'Um forasteiro pede água, e a casa inteira para de falar para fazer as contas.',
      'Duas famílias de cadeados diferentes rezam lado a lado na capela, de costas uma para a outra.',
      'Um velho poceiro conta que bebeu do rio uma vez na vida e mostra as unhas, que ficaram meio pretas para sempre.',
      'Um soldado do Lazareto compra água no poço, paga o triplo e ainda pede desculpa.',
      'Uma noiva divide o copo do casamento com o noivo e conta as gotas em voz alta, e todos riem, aliviados.'
    ],
    lendas: [
      'Dizem que a Moça do Balde aparece no fundo do Poço Doce quando alguém olha lá dentro com sede de verdade, e que estende a mão. Quem segura a mão dela não volta para cima, mas a água do dia seguinte é a mais limpa do ano.',
      'Conta-se que os três cadeados foram postos por três irmãos que herdaram o poço do pai e não confiavam uns nos outros, e que o pai, enterrado debaixo da tampa, levantou no oitavo dia e tentou sair. Não conseguiu, porque nenhum dos três quis abrir o seu cadeado primeiro.',
      'Os poceiros juram que, no ano em que os três donos dos cadeados abrirem o poço juntos, sem brigar, a água vai brotar sozinha em todas as casas do Vale e a febre vai acabar. Por isso ninguém em Três Cadeados acredita que a febre vá acabar.'
    ]
  },

  val_veraneios: {
    reg: 'vale_putrido', n: 'Os Veraneios',
    centro: [0.394, 0.704],
    resumo: 'Os Veraneios são as colinas do oeste do Vale Pútrido, onde antes da febre os ricos do Vale e de Brumafunda vinham passar o verão em casas de pedra clara com jardim, chafariz e cortinas de renda. Os donos morreram ou fugiram há muito, mas os criados ficaram, e os netos dos criados ainda varrem as salas, põem a mesa e esperam patrões que não vêm. É a parte mais bonita do Vale e a mais doente: as flores não murcham, as frutas não apodrecem, e há sempre um cheiro de bolo saindo de algum lugar. Os veranistas dizem que a Madrinha do Solar cuida deles, e ninguém de fora pergunta o que isso quer dizer.',
    senhor: { n: 'Clarisse Ribas', titulo: 'governanta-mor', desc: 'Governanta da maior casa dos Veraneios há cinquenta anos, guarda as chaves de todas as outras e decide quem trabalha, quem come e quem é mandado ao Solar levar recado. Manda em nome dos patrões ausentes, cujas ordens lê em voz alta toda manhã, de cartas que ninguém mais viu chegar.' },
    povo: 'veranistas (os criados que ficaram; os do Lazareto dizem gente de renda)',
    fala: 'Falam com a cortesia exagerada dos criados de casa rica, abaixando a voz e a cabeça, e tratam todo forasteiro por "patrão" ou "patroa", na esperança de que seja. Nunca dizem morte nem febre: dizem "foi para o verão" e "está corado": "O menino da cozinheira foi para o verão, coitadinho" e "A patroa está tão corada hoje, não acham?"',
    costumes: [
      'Todos os dias, às quatro da tarde, os veranistas põem a mesa completa nas casas vazias, com toalha, louça e chá, e tiram tudo intocado às seis.',
      'Quem adoece nos Veraneios não é levado ao Lazareto: vai para a melhor cama da casa, com cortina limpa e flor na mesa, e os outros entram para elogiar a cor das bochechas dele.',
      'As crianças aprendem a fazer reverência antes de aprender a andar, e a primeira reverência é feita diante do retrato do patrão da casa, que nenhuma delas conheceu.'
    ],
    prato: { n: 'Bolo de veraneio', desc: 'Bolo alto de mel e frutas que não apodrecem, assado nas cozinhas das casas grandes pela receita dos patrões, tão doce que arde na garganta. Os veranistas comem uma fatia por dia, e os de fora que provam dizem que sentem o corpo esquentar por dentro.' },
    bebida: { n: 'Chá das quatro', desc: 'Chá de flor de laranjeira servido em xícara de porcelana às quatro da tarde, com açúcar de beterraba e leite fervido. Os veranistas o bebem em pé, por respeito às cadeiras dos patrões.' },
    santo: { n: 'A Madrinha do Solar', desc: 'A dona invisível da casa mais bonita das colinas, que os veranistas juram que cuida deles, manda bolos quando alguém está triste e chama para o Solar os que ficam doentes demais. Ninguém a descreve do mesmo jeito, e todos sorriem quando falam dela.', rito: 'Quando alguém da casa fica muito corado, a governanta embrulha um bolo em papel de seda e o deixa no portão do Solar ao entardecer; de manhã o bolo sumiu e o doente está mais calmo.' },
    lei: 'Nos Veraneios, quem abre uma janela fechada pelos patrões, quebra uma louça ou senta numa cadeira de dono perde o lugar na casa e vai dormir no jardim. Quem diz a palavra febre dentro de casa lava a boca com sabão de cinza na frente de todos.',
    conflito: 'Os soldados de Ferro querem queimar os Veraneios, que chamam de ninho da febre, e a governanta-mor respondeu que os patrões não autorizam. Os criados mais jovens já não acreditam nos patrões e querem fugir para o Lazareto, mas os mais velhos dizem que quem sai das colinas perde a proteção da Madrinha.',
    marcos: [
      { n: 'Colinas de Renda', tipo: 'serra', x: 0.381, y: 0.671, desc: 'Colinas suaves de grama sempre aparada, salpicadas de casas de pedra clara com cortinas de renda nas janelas. Vistas de longe, parecem um lugar onde ninguém nunca adoeceu.' },
      { n: 'Pomar Que Não Cai', tipo: 'floresta', x: 0.414, y: 0.691, desc: 'Um pomar enorme de macieiras e laranjeiras carregadas o ano inteiro, de frutas lisas e brilhantes que não caem nem apodrecem. Os pássaros não comem dali.' },
      { n: 'Lago do Chafariz', tipo: 'lago', x: 0.391, y: 0.739, desc: 'Um lago ornamental de margens de mármore, com um chafariz no meio que ainda jorra sozinho. A água é morna e transparente, e no fundo se veem moedas, chaves e um sapatinho de criança.' },
      { n: 'Alameda dos Patrões', tipo: 'vale', x: 0.369, y: 0.694, desc: 'Uma alameda de ciprestes que desce entre as casas grandes, com bancos de pedra e estátuas dos antigos donos, todas limpas e enfeitadas de flores frescas. As estátuas têm o rosto corado de tinta.' },
      { n: 'Mirante da Pérgula', tipo: 'pico', x: 0.429, y: 0.681, desc: 'Um morro com uma pérgula de ferro branco no topo, coberta de rosas, de onde os patrões viam o vale inteiro no tempo antes da febre. Os veranistas sobem ali para esperar as carruagens que nunca chegam.' }
    ],
    toponimos: {
      prefixos: ['Renda', 'Pérgula', 'Chafariz', 'Pomar', 'Varanda', 'Jardim', 'Cipreste'],
      sufixos: [' dos Patrões', ' das Quatro', ' do Verão', ' da Madrinha', ' de Mármore', ' das Rosas'],
      nomes: ['Casa das Rosas', 'Quinta do Verão', 'Pérgula Branca', 'Varandinha', 'Solarinho', 'Jardim Fechado', 'Ciprestal', 'Casa do Retrato', 'Fonte Morna', 'Laranjal', 'Quinta da Louça', 'Mesa das Quatro', 'Rendada', 'Bolo Quente', 'Portão Branco', 'Alameda Fria', 'Quinta do Patrão Ausente', 'Veraneio Velho', 'Cortina Limpa', 'Escadaria das Estátuas', 'Pomarzinho', 'Casa Corada']
    },
    estrada: [
      'O caminho é de cascalho branco, varrido, e tem bancos de pedra a cada cem passos.',
      'Uma criada de avental engomado varre uma escadaria que ninguém sobe.',
      'O cheiro de bolo quente vem de algum lugar, e não se vê chaminé fumegando.',
      'Rosas enormes cobrem os muros, sem um espinho seco, sem uma folha comida.',
      'Uma carruagem sem cavalos apodrece num portão, com o estofado ainda vermelho.',
      'Pelas janelas abertas se vê uma mesa posta para doze, com o chá servido e frio.',
      'Um jardineiro poda uma sebe em forma de cisne e cumprimenta o grupo com uma reverência funda.',
      'As frutas do pomar brilham demais, como se tivessem sido envernizadas.',
      'Um sino de mesa toca dentro de uma casa vazia, e uma criada corre para atender.',
      'Na beira do lago, uma estátua de mulher tem o rosto pintado de vermelho, como se estivesse com calor.',
      'Ao longe, os muros do Solar parecem limpos demais, e as cortinas se mexem sem vento.'
    ],
    pequenas: [
      'Uma criada pergunta ao grupo se são os patrões e fica arrasada quando ouve que não.',
      'Um menino corado, de olhos muito brilhantes, oferece uma fatia de bolo e diz que está ótimo, ótimo.',
      'A governanta lê em voz alta uma carta dos patrões, e o papel está em branco.',
      'Dois criados velhos brigam sobre como o patrão gostava do chá, e nenhum dos dois o conheceu.',
      'Uma moça embrulha um bolo em papel de seda e sai em direção ao Solar sem olhar para trás.',
      'Um soldado de Ferro desertor serve de mordomo numa das casas e jura que nunca foi tão feliz.',
      'Uma velha tosse num lenço de renda e guarda o lenço dobrado, como quem guarda carta de amor.',
      'Uma família de fora pede emprego numa das casas e é aceita, desde que nunca abra as janelas do segundo andar.',
      'Um jardineiro enterra uma criada no canteiro de rosas e diz a todos que ela foi para o verão.',
      'Na cozinha de uma casa grande, a cozinheira faz bolo atrás de bolo e não consegue parar.',
      'Um menino quebra uma xícara de porcelana, e a casa inteira para, em pânico, como diante de um crime de sangue.'
    ],
    lendas: [
      'Dizem que os patrões dos Veraneios não foram embora: estão todos no Solar, sentados à mesa da Madrinha, num banquete que começou no primeiro verão da febre e ainda não acabou. Os criados que levam bolo ao portão às vezes ouvem lá dentro risos e talheres.',
      'Conta-se que uma governanta, cansada de esperar, abriu um dia todas as janelas da casa e deixou o vento do Vale entrar. A casa inteira adoeceu numa semana, e a governanta ficou corada e bonita como uma moça até o último dia.',
      'Os veranistas juram que o chafariz do lago jorra a água limpa que falta ao resto do Vale, e que quem bebe dele nunca pega febre. Os do Lazareto juram o contrário, e ninguém dos dois lados quer provar.'
    ]
  },

  val_sangradouro: {
    reg: 'vale_putrido', n: 'Sangradouro',
    centro: [0.431, 0.786],
    resumo: 'O Sangradouro é o fundo do Vale Pútrido, a terra baixa por onde o rio sai para Brumafunda, dividida entre duas casas que tratam a febre com sangue. De um lado, o Sanatório das Sangrias, casarão branco onde os ricos do Lazareto pagam fortunas para se curar e saem corados, porque no porão há pobres presos a camas de ferro de quem se tira o sangue. Do outro, a Ermida dos Flagelantes, de onde saem as procissões de penitentes que se açoitam de aldeia em aldeia e deixam a febre atrás de si como rastro. Entre os dois, as aldeias do fundo do Vale vendem o próprio sangue a uma casa e os filhos mais velhos à outra, e não sabem qual é pior.',
    senhor: { n: 'Aurélio Lavanda', titulo: 'doutor-diretor', desc: 'Dirige o Sanatório das Sangrias e é dono das terras do fundo do Vale, que comprou barato das famílias que ele mesmo tratou. Paga ao Lazareto para que os seus carroceiros passem o cordão sem revista, e a aldeia que não manda doadores ao porão descobre que a carroça de cevada deixou de passar.' },
    povo: 'sangradeiros (gente de braço furado)',
    fala: 'Falam com a calma mole de quem perdeu sangue demais, devagar, e arregaçam a manga para mostrar os furos do braço como outros mostram calos. Chamam a sangria de "doação" e o penitente de "o que limpa": "Fiz três doações nesta lua, já posso comprar sal" e "Fecha a porta, que lá vêm os que limpam."',
    costumes: [
      'Os sangradeiros contam as doações com nós num cordão amarrado no braço furado, e um cordão com mais de cem nós é enterrado com o dono, como medalha.',
      'Quando a procissão dos flagelantes passa, as famílias fecham as janelas com pano molhado e deixam na porta um pão e um balde de vinagre, para os penitentes não pedirem para entrar.',
      'As mães penduram no pescoço dos filhos um saquinho de alho e desenham com carvão um furo de agulha no braço deles, para o Sanatório achar que a criança já doou e passar adiante.'
    ],
    prato: { n: 'Morcela de doador', desc: 'Chouriço escuro de sangue de porco, cebola e cevada, que o Sanatório dá aos doadores depois da sangria para o sangue voltar depressa. Os sangradeiros vendem metade na feira, porque o dinheiro do sal fala mais alto.' },
    bebida: { n: 'Vinho de ferro', desc: 'Vinho tinto ralo misturado com limalha de ferro e mel, receitado pelo Sanatório para engrossar o sangue. Deixa os dentes pretos e a língua com gosto de moeda.' },
    santo: { n: 'São Flagelo', desc: 'O fundador da Ermida, um homem que dizem ter se açoitado durante quarenta dias para pagar a febre do Vale inteiro e morrido no quadragésimo primeiro sem ver a febre ir embora. Os penitentes carregam o chicote dele numa caixa de vidro à frente das procissões.', rito: 'Quando a procissão chega a uma aldeia, cada família oferece uma gota de sangue numa tigela de barro comum, tirada com agulha, e o penitente-mor despeja a tigela na estrada para a febre seguir o sangue para fora.' },
    lei: 'No Sangradouro, quem foge do porão do Sanatório antes de terminar o contrato de doações deve ao doutor o sangue que faltou, cobrado da família. Quem dá abrigo a um flagelante doente é obrigado a seguir a procissão por uma lua.',
    conflito: 'Os flagelantes acusam o Sanatório de tirar o sangue dos pobres para vender saúde aos ricos, e é verdade; o Sanatório acusa os flagelantes de espalhar a febre, e também é verdade. As duas casas querem que as aldeias escolham um lado, e quem escolhe errado amanhece sem carroça de cevada ou com a procissão na porta.',
    marcos: [
      { n: 'Garganta do Lodo', tipo: 'desfiladeiro', x: 0.404, y: 0.766, desc: 'O estreito de pedra por onde o rio sai do Vale e desce para Brumafunda, com o nome que terá até o mar. Os carroceiros do Sanatório passam por ali sem revista, e ninguém pergunta o que levam debaixo da lona.' },
      { n: 'Campo das Cruzes Baixas', tipo: 'vale', x: 0.456, y: 0.769, desc: 'O campo em volta da Ermida dos Flagelantes, coberto de cruzes baixas de madeira, cada uma com um chicote velho pendurado. Os penitentes que morrem nas procissões são enterrados ali, de costas para cima.' },
      { n: 'Jardins do Sanatório', tipo: 'floresta', x: 0.444, y: 0.796, desc: 'Um bosque cuidado de tílias e roseiras em volta do casarão branco, com caminhos de cascalho e bancos onde os ricos convalescentes tomam sol. Debaixo das raízes passa a canaleta que escoa o porão.' },
      { n: 'Monte da Penitência', tipo: 'pico', x: 0.429, y: 0.739, desc: 'O morro mais alto do fundo do Vale, que as procissões sobem de joelhos uma vez por ano, deixando a trilha vermelha. Do alto se vê o casarão branco de um lado e a ermida do outro.' },
      { n: 'Charco das Agulhas', tipo: 'pantano', x: 0.426, y: 0.829, desc: 'Um charco raso no extremo sul do Vale, onde o Sanatório joga as agulhas e os panos usados. As garças que pescam ali ficam magras e de olhos vermelhos.' }
    ],
    toponimos: {
      prefixos: ['Sangria', 'Agulha', 'Chicote', 'Cruz', 'Tília', 'Morcela', 'Furo'],
      sufixos: [' do Doutor', ' da Ermida', ' de Baixo', ' dos Penitentes', ' do Porão', ' da Procissão'],
      nomes: ['Braço Furado', 'Cem Nós', 'Agulheiro', 'Cruz Baixa', 'Tilial', 'Penitência', 'Sangue Bom', 'Porão Fundo', 'Casal da Doação', 'Ermidinha', 'Chicote Velho', 'Trilha Vermelha', 'Taberna do Vinho de Ferro', 'Garganta', 'Sítio do Cordão', 'Procissão', 'Lençol Branco', 'Três Gotas', 'Pouso dos Flagelos', 'Fundo do Vale', 'Roseiral do Doutor', 'Tigela de Barro']
    },
    estrada: [
      'Uma procissão de penitentes passa açoitando as costas no mesmo ritmo, e o estalo do couro na carne se ouve de longe.',
      'O casarão branco do Sanatório aparece entre as tílias, com todas as cortinas limpas.',
      'Gotas de sangue seco marcam o meio da estrada, por onde a procissão passou ontem.',
      'Uma carroça coberta de lona sai do Sanatório em direção à garganta, sem escolta e sem pressa.',
      'Uma mulher de braço enfaixado senta na beira do caminho e conta os nós do cordão.',
      'Janelas fechadas com pano molhado em todas as casas de uma aldeia, e um pão em cada porta.',
      'Um rico convalescente passa numa liteira, corado, e acena com a mão enluvada.',
      'As cruzes baixas do campo da Ermida têm chicotes pendurados que batem no vento.',
      'O rio aqui corre mais rápido, estreito, apertado entre pedras escuras.',
      'Um penitente caído na beira da estrada pede vinagre, e ninguém para.',
      'Garças magras de olhos vermelhos pescam no charco ao sul, sem pegar nada.'
    ],
    pequenas: [
      'Um homem mostra os braços cheios de furos e diz, orgulhoso, que já pagou o sal do inverno inteiro.',
      'Uma menina segue a procissão de longe, imitando os açoites com um galho, e a avó a puxa pelo braço.',
      'Um enfermeiro do Sanatório oferece morcela a quem quiser assinar um contrato de doações.',
      'Um penitente jovem pergunta se a febre vai embora se ele bater mais forte.',
      'Uma família discute se manda o filho mais velho para a Ermida ou para o porão.',
      'Um rico do Lazareto, curado, deixa uma moeda de ouro na porta de uma aldeia como agradecimento, sem saber de quem era o sangue.',
      'Uma velha trança cordões de doação com fio vermelho e os vende na feira.',
      'Um carroceiro do Sanatório bebe vinho de ferro na estalagem e conta, sem querer, quantas camas de ferro tem o porão.',
      'Dois penitentes brigam pela honra de carregar a caixa do chicote do santo.',
      'Uma mãe desenha furos de carvão no braço do filho antes de a carroça do Sanatório passar.',
      'Uma aldeia inteira sai à rua para ver a procissão passar e depois varre a estrada com vinagre.'
    ],
    lendas: [
      'Dizem que no porão do Sanatório há uma cama de ferro onde ninguém dura uma noite, porque nela dorme, de olhos abertos, o fundador, um doutor que tirou tanto sangue dos outros que, depois de morto, continuou com sede. Os enfermeiros põem ali os doadores que reclamam.',
      'Conta-se que São Flagelo não morreu de chicote, mas de vergonha, no dia em que viu que a febre seguia as procissões. O chicote na caixa de vidro estremece sempre que a procissão entra numa aldeia sã.',
      'Os sangradeiros juram que o sangue que se joga na estrada vira, à noite, um fio vermelho que corre sozinho até a Garganta do Lodo, e que quem o segue chega a Brumafunda de unhas pretas e sem lembrar do caminho.'
    ]
  },

  /* @fim-parte-1 */
};
