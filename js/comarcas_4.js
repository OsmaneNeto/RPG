/* Crônicas de Vaelmor — comarcas (parte 4): Ermo Branco e Sahrim.
   Carregado depois de js/comarcas.js, que cria COMARCAS. Formato e regras no cabeçalho de lá.
   Teste: node tools/teste_comarcas.js */
'use strict';

Object.assign(COMARCAS, {
  /* ======================================================================
     ERMO BRANCO
     ====================================================================== */
  erm_margem_rostos: {
    reg: 'ermo_branco', n: 'Margem dos Rostos',
    centro: [0.459, 0.091],
    resumo: 'A Margem dos Rostos é a costa norte do Ermo Branco, em volta do Lago Congelado, onde debaixo do gelo há milhares de rostos olhando para cima, e da Feira do Degelo, o lago raso que descongela três dias por ano. Nesses três dias vem gente de todo o norte trocar peles, sal, lenha e notícias, e no resto do ano a feira fica ali, coberta de neve, com os que não quiseram ir embora. Os margeiros vivem de pescar por buracos no gelo, ao lado dos rostos, e leem neles o tempo como outros leem o céu: quando os rostos sorriem, vem nevasca. Quase toda família tem um parente lá embaixo, e ninguém tem coragem de quebrar o gelo para tirá-lo.',
    senhor: { n: 'Katla Geada', titulo: 'guardiã do degelo', desc: 'Velha que mora na feira o ano inteiro e é a única que sabe dizer, pelo som do gelo, em que dia o lago raso vai descongelar. Vende os lugares da feira a quem vem do sul e decide quem pode ficar no inverno, e quem ela manda embora raramente chega a outro fogo.' },
    povo: 'margeiros (gente do lago; os de Último Fogo dizem os que ficaram)',
    fala: 'Falam devagar e de boca quase fechada, para não perder calor, e chamam os rostos debaixo do gelo pelos nomes de família, como se estivessem na sala ao lado. Dizem "olhando" de quem está debaixo do gelo e "os três dias" do degelo: "O avô está olhando desde o inverno grande" e "Guarda a pele para os três dias."',
    costumes: [
      'Os margeiros cavam o buraco de pesca sempre ao lado de um rosto conhecido e o cumprimentam antes de jogar a linha, e quem pesca em cima de um rosto estranho devolve o primeiro peixe ao buraco.',
      'Nos três dias do degelo ninguém da Margem dorme: passa-se a noite na beira do lago raso, conversando com quem chega do sul, porque há o ano inteiro para dormir.',
      'Os que ficam na feira no inverno amarram as tendas umas nas outras com cordas, para que, numa nevasca, ninguém se perca entre a própria tenda e a do vizinho.'
    ],
    prato: { n: 'Peixe do buraco', desc: 'Peixe branco pescado pelos buracos no gelo do Lago Congelado, comido cru e congelado, em lascas finas, com sal grosso. Os margeiros dizem que é o único peixe que já viu os mortos de perto e não se importou.' },
    bebida: { n: 'Sebo quente', desc: 'Sebo de foca derretido com sal e uma erva amarga, bebido quente numa tigela de osso antes de sair para o gelo. É horrível, e quem não bebe não volta.' },
    santo: { n: 'O Que Sorri', desc: 'O rosto mais perto da superfície do Lago Congelado, de um homem que sorri de olhos abertos, que os margeiros consultam antes de qualquer viagem. Dizem que, quando o sorriso dele cresce, vem nevasca, e que no dia em que ele fechar os olhos o lago vai descongelar inteiro.', rito: 'Antes de partir para o sul, o viajante deita de bruços no gelo em cima do Que Sorri e conta a ele para onde vai, e se o vento apagar a marca do corpo até a volta, a viagem foi boa.' },
    lei: 'Na Margem dos Rostos, quem quebra o gelo em cima de um rosto para tirá-lo de lá é deixado no gelo, amarrado, até ficar olhando também. Quem vende lugar na feira sem a guardiã do degelo perde a tenda e as peles.',
    conflito: 'No último ano o lago raso não descongelou, a feira não abriu, e os rostos do Lago Congelado parecem mais perto do gelo do que nunca, alguns já tocando a superfície. Metade da Margem quer quebrar o gelo e tirar os seus de lá antes que subam sozinhos, e a guardiã do degelo diz que quem quebrar vai acordar o lago inteiro.',
    marcos: [
      { n: 'Costa dos Ossos de Gelo', tipo: 'costa', x: 0.491, y: 0.036, desc: 'A costa mais ao norte do mundo, onde o mar congela em blocos que se empilham como ossos quebrados. Às vezes um bloco vira, e embaixo dele também há um rosto.' },
      { n: 'Geleira dos Rostos', tipo: 'geleira', x: 0.449, y: 0.071, desc: 'A geleira que desce até o Lago Congelado, de gelo azul e grosso, dentro do qual se veem, se a luz bater certo, mais rostos, empilhados em camadas. Os margeiros não passam por ela de dia.' },
      { n: 'Campo do Silêncio', tipo: 'deserto', x: 0.406, y: 0.091, desc: 'Uma planície de neve lisa a oeste do lago, onde o vento não sopra e nenhum som se propaga. Quem grita ali não se ouve.' },
      { n: 'Colinas do Degelo', tipo: 'serra', x: 0.439, y: 0.116, desc: 'Colinas baixas em volta da Feira do Degelo, de onde se veem o lago raso e as tendas cobertas de neve. Nos três dias, as encostas se enchem de fogueiras de quem chega.' },
      { n: 'Ribeira dos Três Dias', tipo: 'rio', x: 0.484, y: 0.121, desc: 'Um riacho que só corre nos três dias do degelo, quando o lago raso transborda, e que no resto do ano é uma cicatriz de gelo na neve. As crianças apostam em que dia ele vai acordar.' }
    ],
    toponimos: {
      prefixos: ['Gelo', 'Rosto', 'Buraco', 'Tenda', 'Degelo', 'Linha', 'Foca'],
      sufixos: [' da Margem', ' Olhando', ' dos Três Dias', ' do Lago', ' de Baixo', ' da Feira'],
      nomes: ['Que Sorri', 'Buraco do Avô', 'Tenda Amarrada', 'Três Dias', 'Gelo Fino', 'Casal dos Margeiros', 'Rosto Raso', 'Linha de Pesca', 'Sítio da Guardiã', 'Feira Coberta', 'Neve Lisa', 'Foca Morta', 'Olhando', 'Sebo de Foca', 'Corda de Tenda', 'Bloco Virado', 'Pegada Apagada', 'Lascas', 'Os Que Ficaram', 'Fogueira de Chegada', 'Gelo Azul', 'Pesca Calada', 'Degelo Tardio', 'Tenda Velha']
    },
    estrada: [
      'O gelo do lago é tão limpo que se veem, embaixo, rostos virados para cima, um ao lado do outro.',
      'Buracos de pesca pontilham o gelo, cada um com uma linha esticada e um banquinho ao lado.',
      'As tendas da feira estão enterradas na neve até o teto, e de algumas sai fumaça.',
      'Um pescador cumprimenta o gelo com a cabeça antes de jogar a linha.',
      'O vento para de repente, e o silêncio é tão grande que se ouve o próprio coração.',
      'Cordas amarram as tendas umas nas outras, esticadas, cobertas de geada.',
      'Um rosto debaixo do gelo parece seguir o grupo com os olhos.',
      'Blocos de mar congelado se empilham na costa como ossos quebrados.',
      'Uma velha encosta o ouvido no gelo do lago raso e escuta por muito tempo.',
      'Pegadas de alguém que deitou de bruços no gelo terminam no meio do lago.',
      'O céu está branco, o chão está branco, e só os rostos embaixo do gelo têm cor.'
    ],
    pequenas: [
      'Um menino conta que o avô está olhando debaixo do gelo desde o inverno grande e o aponta, orgulhoso.',
      'Uma mulher pede ao grupo que leve um recado ao sul, porque este ano talvez não haja feira.',
      'Um pescador devolve o primeiro peixe ao buraco porque pescou em cima de um rosto que não conhece.',
      'A guardiã do degelo escuta o gelo e balança a cabeça, e a Margem inteira suspira.',
      'Dois irmãos discutem se quebram o gelo para tirar a mãe, que está quase na superfície.',
      'Uma criança deita de bruços em cima do Que Sorri e conta a ele que vai para o sul.',
      'Um mercador do sul ficou preso na feira desde o último degelo e já esqueceu o que vinha vender.',
      'Um velho bebe sebo quente, oferece ao grupo e não se ofende quando recusam.',
      'Um margeiro mostra no gelo um rosto sorrindo e avisa que vem nevasca.',
      'Uma tenda da feira está com a corda cortada e ninguém dentro.',
      'Uma moça põe uma flor de papel no gelo, em cima de um rosto, e volta para casa sem olhar para trás.'
    ],
    lendas: [
      'Dizem que os rostos do Lago Congelado são de todos os que morreram de frio no norte desde o começo, e que o lago fica mais fundo a cada inverno para caberem os novos. Os margeiros juram que, no fundo, os primeiros rostos já nem parecem humanos.',
      'Conta-se que um margeiro quebrou o gelo para tirar a esposa de lá, e que ela abriu os olhos, sorriu e puxou o marido para baixo, para ficarem juntos. Hoje os dois estão lado a lado, perto da margem, de mãos dadas.',
      'Os margeiros juram que nos três dias do degelo os rostos do Lago Congelado falam baixinho, e que quem cola o ouvido no gelo ouve o nome da próxima pessoa que vai ficar olhando. Por isso, nos três dias, todo mundo fala muito alto.'
    ]
  },

  erm_campos_degredo: {
    reg: 'ermo_branco', n: 'Campos do Degredo',
    centro: [0.451, 0.184],
    resumo: 'Os Campos do Degredo são o planalto gelado ao sul do Lago Congelado para onde o Império de Ferro manda quem não merece a forca, e onde não há muros, porque o frio é o muro. Os degredados constroem as próprias celas com blocos de gelo, se organizam como podem e esperam a primavera, quando os guardas sobem para contar quantos sobraram. Com o tempo, o Degredo virou uma terra com aldeias, casamentos, crianças nascidas no gelo e uma lei própria, dura como a de Último Fogo, que os degredados chamam de lei do bloco. Os filhos dos degredados nunca foram condenados por nada, e mesmo assim são contados na primavera com os pais.',
    senhor: { n: 'Hrolf Sem-Corda', titulo: 'rei do degredo', desc: 'Um degredado de Durnhal que sobreviveu a vinte invernos e que os outros chamam de rei, meio por graça, meio por medo, porque é ele quem divide a comida e os blocos. Diz que foi condenado por roubar um cavalo, e ninguém nunca acreditou.' },
    povo: 'degredados (os do bloco; os guardas dizem a contagem)',
    fala: 'Falam a língua de Durnhal com palavras do norte, em frases curtas de quem não pode gastar ar, e medem tudo em blocos de gelo e em primaveras. Chamam a cela de "bloco" e a chegada dos guardas de "a contagem": "Fiz três blocos hoje, a casa está fechada" e "Faltam sessenta dias para a contagem, aguenta."',
    costumes: [
      'Cada degredado que chega recebe dos outros um bloco de gelo e um dia para cortar o segundo, e quem não termina a cela até a noite dorme no bloco do vizinho, que passa a ter direito a metade da comida dele.',
      'As crianças nascidas no Degredo ganham o nome de quem morreu naquele inverno, para que a contagem da primavera feche.',
      'Na véspera da contagem, os degredados enterram os mortos do inverno na neve, longe das celas, porque os guardas cortam a comida de quem tem morto demais.'
    ],
    prato: { n: 'Ração do Império', desc: 'Biscoito duro de centeio e carne salgada que os guardas deixam na borda do Degredo na primavera, para o ano inteiro, e que os degredados racionam em fatias finas como papel. No fim do inverno, cada fatia vale uma vida.' },
    bebida: { n: 'Neve no peito', desc: 'Neve derretida dentro de uma bolsa de couro levada colada ao corpo, debaixo da roupa, porque não há lenha para ferver. Tem gosto de pele e de couro, e é a única água do Degredo.' },
    santo: { n: 'O Primeiro Contado', desc: 'O primeiro degredado mandado para o norte, que, conta-se, sobreviveu sozinho ao primeiro inverno e foi encontrado na primavera sentado no próprio bloco, vivo, contando os dedos para não esquecer como se conta. Os degredados pedem a ele que a conta da primavera feche.', rito: 'No primeiro dia de frio, cada degredado faz no bloco da própria cela uma marca com a unha, e na contagem da primavera os sobreviventes riscam as marcas de quem não chegou e dizem os nomes em voz alta.' },
    lei: 'No Degredo, quem rouba comida de outro é posto para fora do anel de celas, sem bloco, e o frio decide. Quem mata outro degredado tem de fazer sozinho a cela do morto e dormir nela.',
    conflito: 'Os guardas anunciaram que neste ano não sobem na primavera: o Império decidiu que quem sobrevive ao Degredo não precisa mais ser contado nem alimentado. O rei do degredo quer descer em massa para o sul pela estrada do Monte Juramento, e os mais velhos dizem que lá embaixo só os espera a forca.',
    marcos: [
      { n: 'Celas de Gelo', tipo: 'ruina_antiga', x: 0.421, y: 0.194, desc: 'Um anel de celas abandonadas, de blocos de gelo azul derretidos pela metade, de gerações de degredados que não chegaram à primavera. Algumas ainda têm alguém sentado dentro.' },
      { n: 'Serra dos Degredados', tipo: 'serra', x: 0.466, y: 0.156, desc: 'Uma serra de pedra nua onde os degredados cortam os blocos de gelo das encostas, em degraus. Quem corta o bloco mais bonito do inverno tem direito a escolher o lugar da cela.' },
      { n: 'Vale do Muro Frio', tipo: 'vale', x: 0.429, y: 0.156, desc: 'Um vale fundo onde o vento do norte não chega e onde fica a maior aldeia de celas do Degredo. É o único lugar do planalto onde se ouve criança chorar.' },
      { n: 'Língua de Gelo', tipo: 'geleira', x: 0.501, y: 0.166, desc: 'Uma geleira estreita que desce do norte e corta o Degredo ao meio, rachada e azul, que os degredados atravessam amarrados em fila. Nas rachaduras ficam as coisas que caíram dos que passaram antes.' },
      { n: 'Pico da Contagem', tipo: 'pico', x: 0.421, y: 0.231, desc: 'O morro ao sul do Degredo onde os guardas acampam na primavera para contar os sobreviventes, que sobem em fila. No topo há um mastro com uma corda e nenhuma bandeira.' }
    ],
    toponimos: {
      prefixos: ['Bloco', 'Cela', 'Contagem', 'Ração', 'Unha', 'Primavera', 'Degredo'],
      sufixos: [' do Rei', ' de Gelo', ' Azul', ' da Contagem', ' do Sul', ' dos Condenados'],
      nomes: ['Três Blocos', 'Cela Fechada', 'Sessenta Dias', 'Fatia Fina', 'Casal do Rei', 'Bloco Bonito', 'Nome Emprestado', 'Marca de Unha', 'Sítio da Contagem', 'Muro de Vento', 'Fila Amarrada', 'Rachadura', 'Vinte Primaveras', 'Cela Vazia', 'Neve no Peito', 'Biscoito Duro', 'Celas Velhas', 'Mastro Sem Bandeira', 'Último Bloco', 'Primavera Tardia', 'Dedo Contado', 'Bolsa de Couro', 'Os Sem Contagem', 'Bloco do Vizinho']
    },
    estrada: [
      'O planalto se abre branco e liso, sem cerca nem muro, e mesmo assim parece uma prisão.',
      'Celas de gelo azul brilham em anel num vale, com fumaça fina saindo de uma ou outra.',
      'Uma fila de degredados amarrados uns aos outros atravessa a geleira devagar.',
      'Um homem corta um bloco de gelo da encosta com uma serra de lâmina gasta.',
      'Uma criança de rosto queimado de frio olha o grupo da porta de uma cela.',
      'Marcas de unha cobrem a parede de uma cela abandonada, muitas, riscadas.',
      'O vento traz um choro de bebê, abafado pela neve.',
      'Um mastro sem bandeira se ergue sozinho no morro ao sul.',
      'Um degredado leva colada ao peito uma bolsa de couro com neve derretendo.',
      'Montes de neve longe das celas têm o formato de gente deitada.',
      'Ninguém cumprimenta ninguém em voz alta: um aceno de cabeça e só.'
    ],
    pequenas: [
      'Um degredado pergunta ao grupo se a guerra no sul acabou, porque foi mandado para cá por desertar dela.',
      'Uma mãe embala no colo uma criança que ganhou o nome de um velho morto na semana passada.',
      'O rei do degredo divide a comida em fatias finas na frente de todos, e ninguém reclama em voz alta.',
      'Dois degredados disputam quem vai dormir no bloco do vizinho morto.',
      'Um rapaz nascido no Degredo pergunta como é o sul e se lá também se conta gente na primavera.',
      'Uma velha faz uma marca de unha no bloco e diz que é a vigésima.',
      'Um degredado oferece ao grupo tudo o que tem, uma faca e um nome, por um lugar no trenó para o sul.',
      'Três degredados enterram um companheiro longe das celas, na véspera da contagem, em silêncio.',
      'Uma criança brinca de contagem, enfileirando pedrinhas e tirando uma de cada vez.',
      'Um homem jura que foi degredado por engano e mostra um papel que ninguém ali sabe ler.',
      'O rei do degredo sobe sozinho no morro e fica olhando a estrada do sul até escurecer.'
    ],
    lendas: [
      'Dizem que o Primeiro Contado ainda está no Pico da Contagem, sentado no topo, contando os dedos, e que em cada primavera em que os guardas sobem ele conta um a mais do que eles. Os guardas nunca explicaram o número a mais, e sempre há um.',
      'Conta-se que num inverno muito longo os degredados construíram uma cela tão grande que coube todo mundo dentro, e que se aqueceram uns nos outros até a primavera sem perder ninguém. Quando os guardas subiram, a contagem fechou exata pela primeira vez, e o capitão mandou derrubar a cela grande para não dar ideia a ninguém.',
      'Os degredados juram que a Língua de Gelo guarda nas rachaduras o que cada um perdeu ao atravessá-la, e não só as coisas: o nome, a raiva, a saudade de casa. Por isso quem atravessa muitas vezes fica calmo, e por isso os velhos do Degredo não sentem mais nada.'
    ]
  },

  erm_beira_fenda: {
    reg: 'ermo_branco', n: 'Beira da Fenda',
    centro: [0.564, 0.099],
    resumo: 'A Beira da Fenda é a terra de gelo rachado em volta da Ponte de Gelo, a ponte azul e grossa sobre uma fenda funda que ninguém construiu e que cresceu sozinha. Quem cai na fenda congela agarrado às bordas, e a ponte engrossa um pouco, e os mais velhos dizem que no começo ela era um fio. As aldeias da Beira vivem de cobrar passagem, de guiar viajantes pelo gelo e de recolher o que os que caem deixam preso nas bordas, e conhecem cada agarrado pelo nome. Uma ponte grossa é uma ponte segura, e os fendeiros nunca dizem em voz alta o que isso significa.',
    senhor: { n: 'Asgrim Gelo-Fundo', titulo: 'mestre da ponte', desc: 'Chefe da família que cobra a passagem da Ponte de Gelo há sete gerações e que mede a grossura dela todo mês com uma vara marcada. Quando a vara mostra que a ponte afinou, o mestre da ponte escolhe quem vai para a borda, e chama isso de manutenção.' },
    povo: 'fendeiros (gente da ponte de gelo)',
    fala: 'Falam devagar e com cuidado, como quem anda no gelo, e testam cada frase antes de pôr o peso nela. Chamam os que congelaram nas bordas de "os que seguram" e a ponte de "a grossa": "A grossa está boa este inverno, graças aos que seguram" e "Pisa onde eu piso, e não olha para baixo."',
    costumes: [
      'Os fendeiros sabem de cor os nomes dos que seguram na borda, na ordem em que caíram, e as crianças aprendem a lista como outras aprendem orações.',
      'Quem atravessa a ponte pela primeira vez deixa uma luva na entrada, e as luvas ficam presas no gelo, centenas, formando um muro de dedos.',
      'Os casamentos da Beira se fazem no meio da Ponte de Gelo, e os noivos olham para baixo juntos uma vez, para que a fenda os conheça.'
    ],
    prato: { n: 'Carne de borda', desc: 'Carne de cabra salgada pendurada na borda da fenda, onde o vento que sobe de baixo a congela e seca em três dias. Fica dura como madeira e com um gosto de gelo velho.' },
    bebida: { n: 'Água da fenda', desc: 'Água que pinga das paredes azuis da fenda, recolhida em potes descidos por corda, a mais fria e mais limpa do norte. Os fendeiros a bebem de um gole só e dizem que ela lembra de onde veio.' },
    santo: { n: 'O Fio', desc: 'O primeiro que segurou, de quem a ponte, dizem, nasceu: um homem que caiu na fenda e congelou com as mãos agarradas às duas bordas, de braços abertos, como um fio estendido. Os fendeiros juram que ele ainda está lá, no meio da ponte, dentro do gelo.', rito: 'Antes de atravessar, o fendeiro encosta a mão no gelo da entrada da ponte e diz o nome do último que segurou, e só então pisa.' },
    lei: 'Na Beira da Fenda, quem atravessa sem pagar a passagem é posto na borda pelos guardas da ponte, e o mestre decide se o empurram. Quem tira alguma coisa de um que segura, sem pedir licença à família dele, segura junto.',
    conflito: 'A vara do mestre mostra que a Ponte de Gelo está afinando mais depressa do que nunca, e uma rachadura apareceu no meio dela. O mestre quer mandar para a borda os degredados que fogem para o sul e os viajantes sem família, e as aldeias da Beira, que vivem da passagem, não sabem se aceitam ou se deixam a ponte cair.',
    marcos: [
      { n: 'A Grande Fenda', tipo: 'desfiladeiro', x: 0.571, y: 0.136, desc: 'A fenda funda no gelo sobre a qual cresceu a Ponte de Gelo, de paredes azuis e lisas que descem até um escuro sem fundo. Nas bordas, presos no gelo, estão os que caíram, agarrados, com o rosto virado para cima.' },
      { n: 'Costa Quebrada', tipo: 'costa', x: 0.564, y: 0.039, desc: 'Uma costa de gelo rachado em placas que se movem com a maré, rangendo como portas. Os fendeiros só pisam ali amarrados uns aos outros.' },
      { n: 'Geleira Azul', tipo: 'geleira', x: 0.541, y: 0.094, desc: 'Uma geleira de gelo tão puro que é quase transparente, de onde as famílias da Beira tiram os blocos das casas. Dentro dela há bolhas de ar com mais de mil anos.' },
      { n: 'Campos de Neve Funda', tipo: 'vale', x: 0.591, y: 0.066, desc: 'Um vale de neve tão funda que um homem afunda até o peito, entre a fenda e o mar. Os guias da Beira conhecem os caminhos de pedra escondidos debaixo dela.' },
      { n: 'Serra dos Agarrados', tipo: 'serra', x: 0.531, y: 0.141, desc: 'Uma serra de gelo e pedra a oeste da fenda, cheia de rachaduras menores onde também há gente presa nas bordas. Os fendeiros dizem que são as fendas filhas, e que um dia vão ter as suas pontes.' }
    ],
    toponimos: {
      prefixos: ['Fenda', 'Ponte', 'Borda', 'Luva', 'Vara', 'Gelo', 'Rachadura'],
      sufixos: [' Azul', ' da Grossa', ' dos Que Seguram', ' do Mestre', ' da Passagem', ' do Norte'],
      nomes: ['Muro de Luvas', 'A Grossa', 'Borda Velha', 'Casal do Guia', 'Vara Marcada', 'Os Que Seguram', 'Sítio do Mestre', 'Gelo Puro', 'Fio Azul', 'Sete Gerações', 'Bolha de Ar', 'Placa Solta', 'Passagem Paga', 'Pote de Corda', 'Dedos no Gelo', 'Pisa Onde Eu Piso', 'Neve Até o Peito', 'Fenda Filha', 'Casa de Bloco', 'Lista dos Caídos', 'Corda de Fila', 'Ponte Nova', 'Luva Esquerda', 'Olhar para Baixo']
    },
    estrada: [
      'O gelo do chão tem rachaduras finas que estalam a cada passo.',
      'A Ponte de Gelo aparece sobre a fenda, azul, grossa, brilhando como vidro.',
      'Centenas de luvas presas no gelo formam um muro na entrada da ponte.',
      'Lá embaixo, nas bordas da fenda, mãos congeladas ainda se agarram ao gelo.',
      'Um guia fendeiro mostra o caminho batendo com a vara no gelo antes de cada passo.',
      'Um vento frio sobe da fenda com um som de respiração.',
      'Um pote amarrado numa corda desce pela parede azul para buscar água.',
      'Casas de blocos de gelo transparente deixam ver as famílias lá dentro, sentadas.',
      'Placas de gelo rangem na costa como portas abrindo e fechando.',
      'Uma criança recita nomes em voz baixa enquanto anda pela borda.',
      'No meio da ponte, uma rachadura nova brilha mais escura que o resto.'
    ],
    pequenas: [
      'Um guia fendeiro diz o nome de cada um que segura na borda à medida que o grupo passa por eles.',
      'O mestre da ponte mede a ponte com a vara e fica muito tempo olhando o número.',
      'Uma menina deixa a luva na entrada da ponte e atravessa com uma das mãos no bolso.',
      'Dois fendeiros discutem se um viajante que caiu ontem já pode entrar na lista.',
      'Uma noiva olha para a fenda no meio do casamento e não quer mais olhar para outra coisa.',
      'Um degredado fugido pergunta quanto custa a passagem, e o guarda o mede com os olhos.',
      'Uma família pede licença à família de um que segura para tirar dele uma bota boa.',
      'Um velho fendeiro recita de cor a lista inteira dos caídos e chora no último nome, que é o do pai.',
      'Um menino joga uma pedra na fenda e fica esperando o barulho, que não vem.',
      'Um guarda da ponte põe na borda um viajante sem dinheiro e espera a decisão do mestre.',
      'Uma mulher desce até a borda numa corda para cobrir com um pano o rosto do marido que segura.'
    ],
    lendas: [
      'Dizem que no fundo da fenda, aonde não chega luz, há uma ponte de gelo muito mais antiga, tão grossa que é uma montanha, feita dos que caíram antes de haver gente no norte. Os fendeiros não sabem de quem são aqueles corpos, e não querem saber.',
      'Conta-se que um mestre da ponte, numa noite de nevasca, empurrou o próprio filho para a borda para salvar a ponte, e que no dia seguinte a ponte tinha afinado em vez de engrossar. Desde então os mestres da ponte não têm filhos, ou fingem que não têm.',
      'Os fendeiros juram que, se a Ponte de Gelo cair, os que seguram vão soltar as bordas todos de uma vez e cair juntos no escuro, e que o som da queda vai ser ouvido em Último Fogo. Por isso ninguém da Beira quer ver a ponte cair, nem os que odeiam o mestre.'
    ]
  },

  erm_costa_dormentes: {
    reg: 'ermo_branco', n: 'Costa dos Dormentes',
    centro: [0.679, 0.094],
    resumo: 'A Costa dos Dormentes é o nordeste do Ermo Branco, entre o Mosteiro do Sono Frio e as Minas Brancas, onde os monges dormem no gelo para chegar perto do inverno sem morrer e os irmãos acordados medem a respiração deles com um espelho. Os que param de embaçar o espelho são levados para fora, para o vento. Nas Minas Brancas, abandonadas pelo Império quando o frio desceu até as galerias, os túneis viraram vidro azul, e dentro de cada parede há um homem com a picareta erguida. As aldeias da costa vivem de servir ao mosteiro e de mandar para lá os seus velhos, que preferem dormir a morrer, e ninguém sabe dizer qual dos dois eles estão fazendo.',
    senhor: { n: 'Halldor Neve-Mansa', titulo: 'abade do sono frio', desc: 'Abade do Mosteiro do Sono Frio, que dormiu no gelo por onze anos e acordou para governar, e que decide quem pode deitar no gelo e quem não está pronto. Tem no rosto uma geada que nunca derrete, e quando fala sai vapor frio, mesmo na beira do fogo.' },
    povo: 'dormentes (os da costa do mosteiro; os de Último Fogo dizem os que não acordam)',
    fala: 'Falam muito baixo e muito devagar, com pausas longas, como quem está quase dormindo, e evitam a palavra morrer. Dizem "deitou" de quem foi dormir no gelo e "embaça" de quem ainda respira: "A minha mãe deitou no outono, ainda embaça" e "Fala baixo, que os irmãos estão deitados."',
    costumes: [
      'Os velhos da costa, quando sentem que não vão passar do inverno, pedem ao abade para deitar no gelo, e a família faz uma festa de despedida em silêncio, sem música, para não acordar os que já dormem.',
      'Toda família tem um espelho pequeno de bolso, e o mais novo da casa vai uma vez por semana ao mosteiro conferir se o parente deitado ainda embaça.',
      'Os dormentes não acendem fogo alto perto do mosteiro e não tocam sino, e as crianças brincam em silêncio, por sinais.'
    ],
    prato: { n: 'Mingau dos acordados', desc: 'Mingau ralo de cevada e leite de cabra, morno, que os monges acordados comem uma vez por dia e que as aldeias levam ao mosteiro em panelas embrulhadas em pele. É sem sal, porque sal, dizem, acorda.' },
    bebida: { n: 'Chá de sono', desc: 'Chá de musgo do gelo e flor de pinheiro, que dá um sono pesado e sem sonho, bebido pelos velhos na noite antes de deitar no gelo. Os monges o dão também a quem chora demais.' },
    santo: { n: 'O Que Embaça', desc: 'O monge mais antigo do Mosteiro do Sono Frio, deitado no gelo há mais de cem anos, que ainda embaça o espelho uma vez por dia, ao meio-dia em ponto. Os dormentes dizem que enquanto ele embaçar o inverno não passa do mosteiro.', rito: 'Ao meio-dia, quem está perto do mosteiro para o que está fazendo e respira devagar uma vez, junto com o Que Embaça, e só depois volta ao trabalho.' },
    lei: 'Na Costa dos Dormentes, quem faz barulho perto do mosteiro passa uma noite deitado no gelo ao lado dos irmãos, e quem acorda um dormente de propósito deita no lugar dele. Quem tira das paredes das Minas Brancas a picareta de um mineiro congelado é emparedado na mesma galeria.',
    conflito: 'Engenheiros de Ferro chegaram à costa com potes de brasa eterna trazidos do Cinzal para derreter as galerias das Minas Brancas e reabrir o ferro. Os dormentes temem o que vai sair das paredes quando o gelo derreter, e alguns irmãos deitados no mosteiro abriram os olhos na mesma semana em que as brasas chegaram.',
    marcos: [
      { n: 'Costa dos Espelhos Frios', tipo: 'costa', x: 0.759, y: 0.089, desc: 'Uma costa de gelo liso onde o mar congela tão plano que reflete o céu inteiro, e onde os monges vêm conferir se ainda veem o próprio rosto. Dizem que um dia, olhando ali, não vão ver.' },
      { n: 'Pico do Espelho', tipo: 'pico', x: 0.644, y: 0.124, desc: 'Um pico de gelo acima do mosteiro, polido pelo vento até brilhar como espelho, de onde se vê a costa inteira. Os irmãos acordados sobem ali para pensar, e alguns ficam.' },
      { n: 'Geleira dos Mineiros', tipo: 'geleira', x: 0.691, y: 0.076, desc: 'A geleira que entrou nas Minas Brancas e congelou os mineiros dentro das galerias, e que ainda desce, lenta, empurrando para fora as picaretas. Há cabos de ferramenta saindo do gelo como plantas.' },
      { n: 'Vale Azul', tipo: 'vale', x: 0.741, y: 0.094, desc: 'Um vale de gelo azul entre a costa e as minas, onde o frio é tão grande que o ar brilha. Os dormentes atravessam correndo, de boca coberta.' },
      { n: 'Lago do Sono', tipo: 'lago', x: 0.646, y: 0.094, desc: 'Um lago congelado ao lado do mosteiro, onde os irmãos deitam no gelo em fileiras, cobertos de geada, com um espelho ao lado de cada boca. Visto de longe, parece um campo de pedras brancas.' }
    ],
    toponimos: {
      prefixos: ['Sono', 'Espelho', 'Geada', 'Picareta', 'Gelo', 'Silêncio', 'Vapor'],
      sufixos: [' do Mosteiro', ' dos Irmãos', ' de Baixo', ' Azul', ' do Abade', ' da Mina'],
      nomes: ['Embaçou', 'Espelho de Bolso', 'Deitados', 'Casal dos Acordados', 'Geada Eterna', 'Picareta Erguida', 'Sítio do Abade Frio', 'Meio-Dia', 'Galeria de Vidro', 'Cabo de Ferramenta', 'Mingau Morno', 'Sem Sal', 'Sino Mudo', 'Pele de Panela', 'Fileira Branca', 'Ar Brilhante', 'Boca Coberta', 'Respiro Lento', 'Mina Fechada', 'Velho Deitado', 'Festa Calada', 'Casa do Vapor', 'Brasa do Sul', 'Sonho Nenhum']
    },
    estrada: [
      'O silêncio da costa é tão grande que o rangido da neve debaixo das botas parece um grito.',
      'No lago ao lado do mosteiro, fileiras de monges deitados no gelo brilham cobertos de geada.',
      'Um irmão acordado se ajoelha ao lado de um deitado e aproxima um espelho da boca dele.',
      'Cabos de picareta saem do gelo da geleira como plantas mortas.',
      'O ar do vale brilha de tão frio, e cada respiração vira cristal.',
      'Uma família leva ao mosteiro uma panela embrulhada em pele, andando na ponta dos pés.',
      'Engenheiros de Ferro descarregam potes de barro que brilham laranja na neve.',
      'Ao meio-dia, todo mundo na estrada para e respira devagar, uma vez.',
      'Nas galerias de vidro azul das minas, vultos de homens congelados olham para fora.',
      'Um monge desce do Pico do Espelho tão devagar que parece não se mover.',
      'Crianças brincam em silêncio na neve, conversando por sinais.'
    ],
    pequenas: [
      'Uma velha se despede da família numa festa sem música e caminha sozinha até o lago do mosteiro.',
      'Um menino confere o espelho na boca do avô deitado e volta correndo para casa, sorrindo: embaçou.',
      'O abade fala com o grupo, e uma nuvem de vapor frio sai da boca dele, apesar do fogo.',
      'Um engenheiro de Ferro pergunta aos dormentes onde ficam as galerias mais fundas, e ninguém responde.',
      'Um irmão deitado abre os olhos no gelo, olha o céu e fecha de novo.',
      'Uma mulher pede ao grupo que acorde o pai dela, deitado há dez anos, só por um dia.',
      'Dois monges acordados discutem baixinho se um irmão parou de embaçar ou se o espelho está sujo.',
      'Uma criança deixa cair uma panela no caminho do mosteiro, e a aldeia inteira prende a respiração.',
      'Um mineiro velho que fugiu das Minas Brancas a tempo conta os nomes dos companheiros que ficaram nas paredes.',
      'Um irmão que parou de embaçar é carregado para fora, para o vento, em silêncio.',
      'Um forasteiro tosse alto perto do mosteiro, e três dormentes lhe cobrem a boca com as mãos.'
    ],
    lendas: [
      'Dizem que os monges do Sono Frio não dormem: estão descendo, devagar, um degrau por ano, até o fundo do inverno, onde querem conversar com alguém que espera lá. O Que Embaça é o que desceu mais, e quando ele parar de embaçar é porque chegou.',
      'Conta-se que os mineiros das Minas Brancas não congelaram por acaso: foram avisados de que o gelo vinha e ficaram, porque o capataz de Ferro trancou a saída para que terminassem o turno. Os dormentes juram que, se o gelo derreter, a primeira coisa que os mineiros vão fazer é ir atrás do capataz.',
      'Os dormentes juram que quem deita no gelo do mosteiro sem estar pronto acorda na primavera mais moço, mas sem lembrar de ninguém, e vai embora andando para o norte. Ninguém sabe o que há ao norte do norte, e os que foram não voltaram.'
    ]
  },

  erm_jantares_frios: {
    reg: 'ermo_branco', n: 'Jantares Frios',
    centro: [0.236, 0.079],
    resumo: 'Os Jantares Frios são o noroeste do Ermo Branco, uma península de gelo e pedra onde aldeias inteiras foram encontradas congeladas no meio do jantar, de colher na mão, com o fogo aceso na lareira e o gelo por cima de tudo. A Aldeia da Mesa Posta está assim há quarenta invernos, e há outras, mais velhas e menores, espalhadas pela costa; perto delas, a Torre de Vigia do Norte guarda a guarnição de Ferro congelada em posição de sentido, sem olhos. Os vivos que moram ali fazem uma coisa que o resto do norte acha loucura: visitam os jantares, põem prato para si mesmos e sentam com os congelados uma noite por mês, para não serem convidados de outro jeito. Os ceeiros dizem que o frio só leva quem janta sozinho.',
    senhor: { n: 'Oddny Tição', titulo: 'anfitriã da ceia', desc: 'A mulher mais velha da península, que conduz as visitas mensais aos jantares e escolhe em que mesa cada família vai sentar. Diz que o frio a convidou três vezes e que ela recusou com educação, e os ceeiros fazem o que ela manda para que ela continue recusando por eles.' },
    povo: 'ceeiros (os dos jantares; os lobeiros dizem os que comem com os mortos)',
    fala: 'Falam com a cortesia exagerada de quem está sempre à mesa, pedindo licença e agradecendo por tudo, e tratam os congelados como anfitriões. Chamam a morte pelo frio de "convite" e o jantar mensal de "a ceia": "O velho Bard recebeu o convite ontem" e "Hoje tem ceia, lava as mãos e não fala de comida."',
    costumes: [
      'Uma noite por mês, cada família de ceeiros vai a uma das aldeias congeladas, põe na mesa um prato para cada um dos seus e come em silêncio ao lado dos congelados, sem tocar neles.',
      'Os ceeiros nunca terminam o prato: deixam sempre um bocado, para que ninguém pense que a ceia acabou e mande buscar a sobremesa.',
      'Ninguém da península come sozinho, nunca: quem não tem família arranja um vizinho para sentar à mesa, e quem não arranja ninguém senta diante de um espelho.'
    ],
    prato: { n: 'Ceia de visita', desc: 'Sopa de cabra, pão de cinza e um pedaço de queijo defumado, levados em cestos às aldeias congeladas e comidos ao lado dos que estão à mesa há décadas. A comida esfria em segundos, e os ceeiros comem fria mesmo.' },
    bebida: { n: 'Leite de pedra quente', desc: 'Leite de cabra aquecido com uma pedra tirada do fogo e mergulhada nele, bebido de um gole antes da ceia. Os ceeiros dizem que é para levar o calor de casa para dentro da aldeia fria.' },
    santo: { n: 'O Que Recusou', desc: 'Um homem que, conta-se, estava à mesa na noite em que a Aldeia da Mesa Posta congelou e se levantou antes de todo mundo, pediu licença e saiu, e foi o único a sobreviver. Os ceeiros acreditam que ele recusou o convite com educação e pedem a ele a mesma educação na hora certa.', rito: 'No fim de cada ceia, o mais velho da família se levanta primeiro, diz em voz alta "com licença, obrigado pela ceia" e sai, e os outros saem atrás dele, sempre nessa ordem.' },
    lei: 'Nos Jantares Frios, quem toca num congelado à mesa, ou tira dele um talher, uma joia ou um pedaço de pão, fica sentado no lugar dele até o fim do inverno. Quem come sozinho é tratado como quem já aceitou o convite.',
    conflito: 'O fogo das lareiras da Aldeia da Mesa Posta, que nunca aqueceu, começou a se espalhar: aparece aceso, frio, nas lareiras das casas vivas da península, e as famílias que acordam com ele não conseguem mais acender fogo de verdade. A anfitriã da ceia diz que é um convite e que é preciso aceitar a ceia, e os mais jovens querem ir embora da península antes do próximo inverno.',
    marcos: [
      { n: 'Costa da Mesa', tipo: 'costa', x: 0.296, y: 0.071, desc: 'A costa diante da Aldeia da Mesa Posta, de pedra preta coberta de gelo liso, onde o mar congela até o horizonte nas noites calmas. Os ceeiros chegam por ali, de trenó, nas noites de ceia.' },
      { n: 'Geleira dos Jantares', tipo: 'geleira', x: 0.234, y: 0.044, desc: 'Uma geleira na ponta da península onde se veem, dentro do gelo, os telhados de uma aldeia muito mais antiga que a Mesa Posta, com as janelas acesas. Ninguém sabe o nome dela.' },
      { n: 'Serra dos Olhos', tipo: 'serra', x: 0.199, y: 0.069, desc: 'Uma serra de pedra escura onde fazem ninho os corvos do norte, os mesmos que tiraram os olhos da guarnição da Torre de Vigia. Os ceeiros não deixam as crianças olharem para cima ali.' },
      { n: 'Vale das Lareiras Frias', tipo: 'vale', x: 0.284, y: 0.094, desc: 'Um vale de casas abandonadas onde as lareiras estão acesas com um fogo que não aquece e não consome a lenha. A neve não derrete nem em cima das chaminés.' },
      { n: 'Pico Cego', tipo: 'pico', x: 0.194, y: 0.111, desc: 'Um pico a oeste da Torre de Vigia, de onde os vigias de Ferro olhavam o mar antes de congelar. Hoje é dos corvos, e o vento lá em cima assobia como uma corneta.' }
    ],
    toponimos: {
      prefixos: ['Mesa', 'Ceia', 'Prato', 'Lareira', 'Colher', 'Convite', 'Toalha'],
      sufixos: [' da Anfitriã', ' de Visita', ' do Norte', ' dos Congelados', ' de Gelo', ' do Mês'],
      nomes: ['Com Licença', 'Prato a Mais', 'Bocado Deixado', 'Casal dos Ceeiros', 'Lareira Acesa', 'Colher Parada', 'Sítio da Anfitriã', 'Mesa de Quarenta Invernos', 'Cesto de Ceia', 'Pedra do Fogo', 'Toalha de Gelo', 'Espelho à Mesa', 'Janela Acesa', 'Trenó de Visita', 'Convite Recusado', 'Corvo de Olho', 'Corneta do Vento', 'Telhado no Gelo', 'Sentados', 'Sobremesa', 'Leite Quente', 'Fogo Frio', 'Cadeira Vazia', 'Mesa Comprida do Norte']
    },
    estrada: [
      'Pelas janelas de uma aldeia congelada se veem famílias sentadas à mesa, de colher erguida, cobertas de gelo.',
      'Um fogo arde numa lareira sem aquecer nada, e a neve em volta não derrete.',
      'Um trenó de ceeiros passa com cestos de comida, todos calados, de roupa de domingo.',
      'Corvos enormes voam em círculos sobre a Torre de Vigia.',
      'Na Torre, soldados congelados em posição de sentido olham o mar com as órbitas vazias.',
      'Um prato com um bocado deixado está esquecido na neve da estrada.',
      'O vento no pico assobia como uma corneta de guarda.',
      'Uma mulher come sozinha diante de um espelho, na janela de casa, e acena para o grupo.',
      'Dentro da geleira, telhados antigos brilham com janelas acesas.',
      'O mar congelado se estende liso até o horizonte, sem uma onda.',
      'De uma chaminé fria sai uma fumaça que cai em vez de subir.'
    ],
    pequenas: [
      'Uma família de ceeiros convida o grupo para a ceia deste mês e explica as regras com muita paciência.',
      'Um menino quase toca a mão de uma menina congelada à mesa, e a mãe puxa o braço dele a tempo.',
      'A anfitriã da ceia escolhe a mesa de cada família, e uma família recebe a mesa do meio e fica pálida.',
      'Um homem acorda com fogo frio na lareira e tenta acender um fogo de verdade por cima, sem conseguir.',
      'Uma velha sai de uma ceia antes de todos, diz "com licença" e ri, nervosa.',
      'Um ceeiro sem família pede ao grupo que sente à mesa com ele hoje à noite.',
      'Dois irmãos discutem se vão embora da península antes do inverno ou se ficam com a mãe.',
      'Uma criança pergunta à anfitriã se os congelados gostam da comida.',
      'Um corvo pousa na mesa de uma aldeia congelada e não bica nada.',
      'Um soldado de Ferro desertor vive na península e janta todo mês com a guarnição congelada da Torre.',
      'Uma moça deixa um bocado no prato, e depois mais um, por garantia.'
    ],
    lendas: [
      'Dizem que os congelados da Mesa Posta estavam comemorando a chegada de um convidado, e que o convidado chegou: sentou-se à cabeceira, que ainda parece vazia, e ainda está lá. Quando a ceia dos vivos é boa, a cadeira da cabeceira range.',
      'Conta-se que O Que Recusou, já velho, voltou à Mesa Posta para morrer, sentou no lugar que tinha deixado e congelou sorrindo. Os ceeiros dizem que é o único da mesa que está de olhos fechados.',
      'Os ceeiros juram que, se uma família inteira terminar o prato numa ceia, sem deixar bocado, o frio entende que ela aceitou e a convida na mesma noite. Já aconteceu, e a mesa onde ela comia ganhou mais uma família sentada.'
    ]
  },

  erm_terra_lobeiros: {
    reg: 'ermo_branco', n: 'Terra dos Lobeiros',
    centro: [0.256, 0.169],
    resumo: 'A Terra dos Lobeiros é o oeste do Ermo Branco, de pinhais pretos e neve funda ao longo da estrada que sobe para o Monte Juramento, onde os lobos do inverno não são mais só lobos. Os lobeiros vivem num salão comprido de troncos forrado de peles do chão ao teto e caçam os lobos para que a estrada do Império fique livre, e Ferro paga por cada pele entregue. Com os anos, os lobeiros ficaram parecidos com a caça: dormem de dia, uivam na caçada, comem cru e envelhecem de um jeito que ninguém mais envelhece. Os lobos que eles caçam têm olhos de gente, e os lobeiros não comentam isso.',
    senhor: { n: 'Gunnulf Lã-Grossa', titulo: 'chefe da matilha', desc: 'Chefe dos lobeiros há mais tempo do que qualquer um consegue lembrar, um homem enorme de dentes longos e olhos amarelos que caça sozinho nas noites de nevasca. Recebe o pagamento do Império pelas peles, divide como quer e escolhe quem entra no salão, e quem ele recusa vira caça.' },
    povo: 'lobeiros (os do salão de peles; os fogueiros dizem os meio-lobos)',
    fala: 'Falam com a voz rouca, quase em rosnados, e usam para si mesmos as palavras que se usam para os lobos. Chamam o salão de "a toca" e a caçada de "a corrida": "Quem não corre não come na toca" e "Esse aí tem cheiro de cidade, deixa ele."',
    costumes: [
      'O novato que quer entrar no salão dos lobeiros passa uma noite inteira sozinho na neve, sem fogo, e se amanhecer vivo e sem medo dos lobos ganha a primeira pele para dormir em cima.',
      'Os lobeiros comem a primeira mordida da caça crua, ainda quente, no lugar onde a caça caiu, e quem recusa não come o resto.',
      'Quando um lobeiro morre, os outros não o enterram: deixam o corpo na neve, na borda do pinhal, e no dia seguinte o corpo sumiu, e ninguém pergunta para onde.'
    ],
    prato: { n: 'Carne da corrida', desc: 'Carne de caça, quase sempre veado ou cabra-montês, comida crua na hora e depois assada na brasa do salão até pingar. Os lobeiros a comem com as mãos, rosnando baixinho sem perceber.' },
    bebida: { n: 'Sangue com neve', desc: 'Sangue quente da caça misturado com neve num chifre, bebido de um gole depois da corrida. Os lobeiros dizem que é o que os mantém aquecidos; os fogueiros dizem que é o que os mantém lobos.' },
    santo: { n: 'A Loba Velha', desc: 'Uma loba branca enorme que, conta-se, criou o primeiro lobeiro quando ele foi largado na neve ainda bebê, e que ainda aparece na estrada do Monte Juramento nas noites de lua cheia. Os lobeiros não a caçam e matam quem tentar.', rito: 'Na primeira lua cheia do inverno, os lobeiros saem do salão em fila, sobem a encosta e uivam juntos para a lua, e os que amanhecem roucos são contados como irmãos.' },
    lei: 'Na Terra dos Lobeiros, quem mata a Loba Velha ou um lobo branco é caçado pela matilha inteira, e não pelo Império. Quem é recusado pelo chefe da matilha tem até a noite para sair do pinhal, e depois disso é caça.',
    conflito: 'O Império aumentou o pagamento por pele, porque a estrada do Monte Juramento está cada vez mais perigosa, e os lobeiros mais novos querem caçar tudo, até os lobos brancos. O chefe da matilha diz que os lobos que andam pela estrada agora são lobeiros velhos que se perderam na corrida, e que caçá-los é caçar os próprios pais.',
    marcos: [
      { n: 'Pinhal dos Uivos', tipo: 'floresta', x: 0.246, y: 0.149, desc: 'Um pinhal preto e cerrado em volta do salão dos lobeiros, onde a neve entre os troncos é cheia de pegadas que começam de homem e terminam de lobo. À noite, os uivos vêm de todos os lados.' },
      { n: 'Costa das Peles', tipo: 'costa', x: 0.224, y: 0.211, desc: 'Uma costa de seixos escuros a sudoeste do pinhal, onde os lobeiros lavam as peles no mar gelado antes de esticá-las. A água ali fica vermelha por uma hora depois de cada lavagem.' },
      { n: 'Vale da Estrada do Juramento', tipo: 'vale', x: 0.284, y: 0.169, desc: 'O vale por onde sobe a estrada que leva ao Monte Juramento, ladeado de postes com peles de lobo pregadas, para espantar os outros. Os soldados que sobem para jurar passam por ali de lança em riste.' },
      { n: 'Pico do Lobo Branco', tipo: 'pico', x: 0.286, y: 0.134, desc: 'Um pico de neve onde, dizem, a Loba Velha tem a toca, e de onde se ouve o uivo mais longo do norte nas noites de lua cheia. Nenhum lobeiro sobe até o topo.' },
      { n: 'Charco Gelado das Matilhas', tipo: 'pantano', x: 0.241, y: 0.201, desc: 'Um charco de água salobra meio congelada perto da costa, onde as matilhas vêm beber no fim do inverno. Os lobeiros armam ali as suas espreitas, e às vezes as matilhas as armam para eles.' }
    ],
    toponimos: {
      prefixos: ['Lobo', 'Pele', 'Toca', 'Uivo', 'Presa', 'Pinheiro', 'Matilha'],
      sufixos: [' da Toca', ' do Juramento', ' da Corrida', ' de Lua', ' da Matilha', ' do Pinhal'],
      nomes: ['Toca Grande', 'Salão de Peles', 'Pegada Torta', 'Casal do Lobeiro', 'Primeira Pele', 'Uivo Longo', 'Sítio do Chefe', 'Presa Quente', 'Pinheiral Escuro', 'Lua Cheia', 'Corrida da Noite', 'Chifre de Sangue', 'Neve Pisada', 'Olho Amarelo', 'Poste de Peles', 'Espreita', 'Loba Branca', 'Cabra-Montês', 'Rosnado', 'Borda do Pinhal', 'Noite Sozinho', 'Matilha Velha', 'Dente Longo', 'Recusado']
    },
    estrada: [
      'Postes com peles de lobo pregadas ladeiam a estrada, balançando no vento como bandeiras.',
      'Pegadas na neve começam como de homem e, poucos passos adiante, viram de lobo.',
      'Um uivo longo vem do pinhal, e outro responde, mais perto.',
      'O salão comprido dos lobeiros aparece entre os pinheiros, com peles cobrindo até o telhado.',
      'Um lobeiro de olhos amarelos fareja o ar quando o grupo passa e vira a cabeça como um cão.',
      'Soldados de Ferro sobem para o Monte Juramento em fila, de lança em riste, olhando para os lados.',
      'Manchas vermelhas na neve marcam onde uma corrida terminou.',
      'Na costa, peles esticadas em armações secam ao vento, duras como tábuas.',
      'Um lobo de olhos estranhamente humanos observa o grupo do alto de uma pedra e some.',
      'O cheiro de carne crua, de pele e de fumaça vem do salão.',
      'Na lua cheia, a encosta inteira se enche de vultos uivando para o céu.'
    ],
    pequenas: [
      'Um rapaz passou a noite sozinho na neve na beira do pinhal para tentar entrar no salão, e de manhã ainda treme.',
      'Um lobeiro oferece ao grupo a primeira mordida crua da caça e espera para ver quem aceita.',
      'O chefe da matilha recusa um homem na porta do salão, e o homem sai correndo do pinhal antes da noite.',
      'Um soldado de Ferro paga ao lobeiro por uma pele e reclama que a pele tem cheiro de gente.',
      'Uma mulher procura o marido lobeiro, que saiu para a corrida há três luas e não voltou.',
      'Dois lobeiros brigam no chão do salão, rosnando, e os outros nem levantam os olhos.',
      'Um lobeiro velho conta que já não lembra o nome que tinha antes de entrar no salão.',
      'Uma criança da aldeia de baixo deixa um pedaço de carne na borda do pinhal para a Loba Velha.',
      'Um corpo deixado na neve ontem já não está lá, e as pegadas que saem dele vão para o pinhal.',
      'Um lobeiro jovem quer caçar um lobo branco pela recompensa, e o chefe o encara até ele baixar os olhos.',
      'Um mascate pergunta se a estrada do Monte Juramento é segura, e os lobeiros riem, um riso que parece latido.'
    ],
    lendas: [
      'Dizem que todo lobeiro que morre na neve levanta como lobo e vai correr com a matilha da Loba Velha, e que por isso os lobos da estrada conhecem os nomes dos lobeiros vivos. Quando um lobo para na estrada e olha para um lobeiro, é um pai olhando o filho.',
      'Conta-se que o primeiro lobeiro foi um bebê largado na neve pela Lei da Lenha, e que a Loba Velha o achou, o aqueceu e o criou, e que quando ele cresceu voltou a Último Fogo e não matou ninguém, só olhou. Os lobeiros dizem que desde então a Lei da Lenha nunca mais deu um bebê ao frio.',
      'Os lobeiros juram que o chefe da matilha já foi lobo antes de ser homem, e não o contrário, e que um dia vai voltar a ser o que era e levar a matilha inteira com ele. Os mais velhos do salão dormem perto da porta, por via das dúvidas.'
    ]
  },

  erm_anel_fogo: {
    reg: 'ermo_branco', n: 'Anel do Último Fogo',
    centro: [0.359, 0.169],
    resumo: 'O Anel do Último Fogo é o coração do Ermo Branco, a aldeia construída em volta de uma fogueira do tamanho de uma casa que não pode apagar, e as léguas de neve e pinhal preto de onde vem a lenha que a sustenta. Cada família vigia o fogo um dia por mês, os trenós de lenha saem para buscar pinheiro a dias de distância, e a Lei da Lenha, lida todo inverno de um couro gasto, diz o que acontece quando a lenha não chega ao degelo: a aldeia conta as bocas, e a que sobra vai para o frio. Os fogueiros têm orgulho de novecentos invernos sem que o fogo apagasse, e esse orgulho custou caro a muitos viajantes. Aqui tudo é medido em lenha, até o afeto.',
    senhor: { n: 'Bersi Rachalenha', titulo: 'medidor-mor da lenha', desc: 'O homem que mede as pilhas de lenha de Último Fogo com a régua do Conselho e que, no inverno, diz em voz alta quantos dias de fogo restam. É ele quem faz a conta das bocas quando a lenha não chega, e o Conselho da Brasa nunca discordou de uma conta dele.' },
    povo: 'fogueiros (a gente do Último Fogo)',
    fala: 'Falam pouco, sem sorrir, e medem tudo em lenha e em dias de fogo: a distância, a idade, o amor. Dizem "uma tora" para pouco e "um inverno de lenha" para muito, e chamam o Poste do Frio de "a conta": "Gosto de ti um inverno de lenha" e "Se a lenha não chegar, alguém vai para a conta."',
    costumes: [
      'No dia de vigia da família, todos da casa sentam de frente para a fogueira grande, de costas para o frio, e ninguém da família pode dormir até a outra família chegar para render.',
      'Os viajantes que chegam a Último Fogo são recebidos com sopa e pesados com os olhos: os fogueiros contam as armas, as roupas e as bocas, porque quem não é daqui pesa menos na conta.',
      'As crianças de Último Fogo aprendem a contar com toras de lenha, e a primeira conta que fazem sozinhas é a das bocas da própria casa.'
    ],
    prato: { n: 'Sopa da brasa', desc: 'Sopa de cabra e cevada cozida na borda da fogueira grande, num caldeirão comum de onde cada família tira a sua parte na hora da vigia. É a sopa que se dá ao viajante, e o viajante que come três vezes é anotado.' },
    bebida: { n: 'Chá de agulha', desc: 'Chá de agulha de pinheiro preto, amargo e resinoso, servido fervendo da chaleira que nunca sai da borda do fogo grande. Os fogueiros dizem que o chá tem o gosto da lenha que ainda não queimou.' },
    santo: { n: 'A Brasa-Mãe', desc: 'A fogueira grande de Último Fogo, que os fogueiros tratam como a mais velha da aldeia e a quem devem tudo, e em quem queimam o cabelo dos mortos para que não sintam frio. Ninguém reza para ela em voz alta: cuida-se dela, e isso é a reza.', rito: 'No primeiro dia de inverno, cada família leva à Brasa-Mãe a tora mais bonita que cortou no ano e a joga no fogo dizendo os nomes de todos os vivos da casa, e o medidor-mor anota quantos nomes foram ditos.' },
    lei: 'No Anel do Último Fogo, quem deixa o fogo grande baixar na sua vigia perde o direito de ser contado entre os da aldeia no inverno seguinte, e conta como quem não é daqui. Quem leva brasa do fogo grande para a própria casa sem licença do Conselho tem a mão queimada na mesma brasa.',
    conflito: 'Os trenós de lenha voltaram vazios duas vezes neste outono, porque o pinhal preto mais perto está acabando e o seguinte fica a uma semana de distância, onde os lobos não são só lobos. O medidor-mor já começou a conta das bocas, e o dono dos trenós, cuja família nunca passa frio, ofereceu lenha a quem ajudar a mudar a conta.',
    marcos: [
      { n: 'Pinhal Preto', tipo: 'floresta', x: 0.386, y: 0.161, desc: 'O que resta do pinhal de onde Último Fogo tirou lenha por novecentos invernos, hoje um campo de tocos pretos até onde a vista alcança, com algumas árvores vivas no meio. Os lenhadores choram quando cortam as últimas.' },
      { n: 'Gelo dos Avós', tipo: 'geleira', x: 0.334, y: 0.176, desc: 'O campo branco atrás da aldeia onde os mortos de Último Fogo são deitados de rosto para cima sob montes de pedras, guardados pelo frio. Os montes se estendem em fileiras, e os mais velhos já nem têm pedra.' },
      { n: 'Costa da Brasa', tipo: 'costa', x: 0.344, y: 0.111, desc: 'Uma costa de gelo ao norte da aldeia, de onde, nas noites claras, se vê o brilho da fogueira grande refletido no mar congelado. Os pescadores de gelo de Último Fogo voltam guiados por esse brilho.' },
      { n: 'Vale da Lenha', tipo: 'vale', x: 0.331, y: 0.211, desc: 'O vale por onde os trenós de lenha descem para o sul atrás de pinheiro, marcado por estacas pintadas de vermelho a cada cem passos. Quando a neve cobre as estacas, os trenós não saem.' },
      { n: 'Pico da Fumaça', tipo: 'pico', x: 0.376, y: 0.214, desc: 'O morro ao sul de Último Fogo de onde se vê, de qualquer lugar do Ermo, a coluna de fumaça da fogueira grande. Os trenós que voltam procuram a fumaça dali, e quando não a veem, choram.' }
    ],
    toponimos: {
      prefixos: ['Tora', 'Brasa', 'Trenó', 'Lenha', 'Régua', 'Fumaça', 'Pinheiro'],
      sufixos: [' da Conta', ' do Fogo', ' de Inverno', ' do Conselho', ' da Vigia', ' do Medidor'],
      nomes: ['Uma Tora', 'Inverno de Lenha', 'Casal da Vigia', 'Régua do Conselho', 'Brasa Velha', 'Trenó Vazio', 'Sítio do Medidor', 'Toco Preto', 'Estaca Vermelha', 'Novecentos Invernos', 'Chaleira de Borda', 'Couro da Lei', 'Fogo Grande', 'Conta das Bocas', 'Pedra Preta', 'Sete Bancos', 'Lareira Nunca Acesa', 'Pilha Medida', 'Costas para o Frio', 'Cabelo na Brasa', 'Monte de Pedras', 'Fumaça Alta', 'Dia de Vigia', 'Última Tora']
    },
    estrada: [
      'A coluna de fumaça de Último Fogo aparece no céu branco muito antes da aldeia.',
      'Um trenó vazio volta pela estrada, puxado por homens de barba congelada que não falam.',
      'Tocos pretos de pinheiro cortado se estendem até onde a vista alcança.',
      'Estacas pintadas de vermelho marcam o caminho a cada cem passos, metade enterradas na neve.',
      'O anel de casas aparece com todas as portas viradas para a fogueira e as costas para o frio.',
      'Uma família inteira está sentada diante do fogo grande, de costas para a estrada, vigiando.',
      'Além da última casa, o Poste do Frio se ergue preto de gelo, com cordas novas sobre as velhas.',
      'O medidor-mor anda em volta das pilhas de lenha com uma régua, contando em voz baixa.',
      'Montes de pedras em fileiras cobrem o campo branco atrás da aldeia.',
      'O calor da fogueira grande bate no rosto a cem passos, e as costas continuam geladas.',
      'Ninguém sorri na estrada, e todos olham as botas e as armas do grupo.'
    ],
    pequenas: [
      'Uma velha dá sopa ao grupo e, enquanto eles comem, conta as bocas nos dedos, sem disfarçar.',
      'Um menino faz a conta das bocas da própria casa com toras de lenha e tira uma, e a mãe põe de volta.',
      'O dono dos trenós passa bem agasalhado e cumprimenta o grupo com uma simpatia que ninguém mais tem ali.',
      'Um lenhador volta do pinhal com uma única tora e a joga no fogo grande sem dizer nada.',
      'A família de vigia de hoje tem um doente, e outra família vem sentar no lugar dele sem que ninguém peça.',
      'Um viajante desarmado pergunta por que todos olham tanto para as mãos dele.',
      'O medidor-mor anuncia que restam quarenta dias de fogo, e a praça inteira faz as contas em silêncio.',
      'Uma moça queima o cabelo da avó morta na Brasa-Mãe e fica olhando a fumaça subir.',
      'Dois fogueiros discutem baixinho se um forasteiro armado entra ou não entra na conta.',
      'Uma criança joga um graveto na fogueira grande e diz o próprio nome, para ser contada.',
      'Um homem de rosto duro oferece ao grupo uma pele quente em troca da promessa de que vão embora antes do degelo.'
    ],
    lendas: [
      'Dizem que a Brasa-Mãe foi acesa com o último fogo de uma aldeia que congelou à mesa, levado numa panela por uma menina que fugiu na noite do frio. Os fogueiros dizem que por isso o fogo grande nunca pode apagar: se apagar, ele vai lembrar de onde veio, e voltar para lá.',
      'Conta-se que há trezentos invernos uma família deixou o fogo apagar por um instante, e que naquele instante todos os mortos do Gelo dos Avós se sentaram debaixo das pedras. Quando o fogo voltou, eles se deitaram de novo, e a família que deixou apagar foi dada ao frio inteira, e o Poste ganhou as primeiras cordas.',
      'Os fogueiros juram que o Poste do Frio cresce um palmo a cada boca que recebe, e que, quando ele ficar mais alto que a coluna de fumaça, o inverno vai entrar na aldeia e sentar na roda da fogueira. Por isso o medidor-mor mede o Poste também, e não diz a ninguém o número.'
    ]
  },

  /* ======================================================================
     SAHRIM
     ====================================================================== */
  sah_costa_farois: {
    reg: 'sahrim', n: 'Costa dos Faróis',
    centro: [0.934, 0.511],
    resumo: 'A Costa dos Faróis é a margem leste de Sahrim, dunas brancas que descem até um mar quente, cortada por uma fileira de torres de pedra com espelhos no topo que piscam o sol de uma para outra até a Cidade dos Mil Espelhos. As ordens do Imperador cruzam o deserto por essa luz mais depressa que qualquer cavalo, e os faroleiros que movem os espelhos não lembram de nenhuma mensagem que mandaram, porque o esquecimento faz parte do soldo. No interior fica a Torre dos Copistas, abandonada por fora e cheia de velhos que copiam à mão, em segredo, as lembranças que as pessoas contam antes de pagar o tributo. Os costeiros aprenderam a falar com a luz, e a mentir com ela também.',
    senhor: { n: 'Anwar Prateado', titulo: 'guardião dos faróis', desc: 'O único homem da costa que lê as mensagens dos espelhos antes de passá-las adiante, e que por isso paga, a cada década, o dobro do tributo de lembranças. Governa os faroleiros e as aldeias em volta das torres, e esquece com cuidado tudo o que não lhe convém lembrar.' },
    povo: 'costeiros (gente das torres de luz)',
    fala: 'Falam acompanhando as palavras com piscadas e reflexos de um espelhinho de bolso, costume dos faroleiros que virou de todos, e contam o tempo em clarões. Chamam a mensagem do Imperador de "a luz de cima" e a lembrança copiada de "a cópia": "Passou luz de cima a manhã inteira" e "Ninguém aqui sabe de cópia nenhuma."',
    costumes: [
      'Os costeiros conversam de casa em casa, à noite, com lamparinas e tampas, numa língua de clarões que os escribas do Tributo não entendem.',
      'Toda criança da costa ganha aos sete anos um espelhinho de bolso, e o primeiro clarão que ela manda sozinha para outra casa é respondido pela aldeia inteira.',
      'Os faroleiros, quando terminam o turno, contam à família tudo o que lembram do dia antes de dormir, porque sabem que de manhã não vão lembrar.'
    ],
    prato: { n: 'Peixe de sal e luz', desc: 'Peixe do mar quente do leste, aberto e seco ao sol nos telhados das torres, com sal das salinas e pimenta. Os faroleiros o comem lá em cima, entre um clarão e outro.' },
    bebida: { n: 'Chá de turno', desc: 'Chá preto forte com cardamomo, servido no alto das torres em copinhos de vidro para manter os faroleiros acordados no sol. Diz-se que um faroleiro bebe quarenta copos num dia.' },
    santo: { n: 'O Faroleiro Que Lembrou', desc: 'Um faroleiro que, conta-se, lembrou de uma mensagem que tinha passado, uma ordem de massacre, e que em vez de passá-la adiante virou o espelho para o mar. Os costeiros não sabem o nome dele, porque foi apagado, mas pintam um espelho virado nas paredes.', rito: 'No dia mais longo do ano, ao pôr do sol, todas as casas da costa viram os espelhos para o mar ao mesmo tempo e mandam um único clarão para ninguém.' },
    lei: 'Na Costa dos Faróis, quem mexe num espelho de torre sem ordem perde os olhos, para não ver mais nenhuma luz. Quem copia uma lembrança para guardar paga o tributo dela em dobro, e quem a lê paga também.',
    conflito: 'Os escribas do Tributo descobriram que a Torre dos Copistas existe e desconfiam que as cópias estão sendo passadas pelas aldeias da costa na língua de clarões. O guardião dos faróis recebeu ordem de entregar quem conhece a língua, e na costa todo mundo conhece.',
    marcos: [
      { n: 'Costa dos Espelhos', tipo: 'costa', x: 0.996, y: 0.471, desc: 'Uma costa de areia branca e rochas polidas pelo vento até brilharem, onde o mar quente quebra devagar. Ao meio-dia a luz é tanta que os pescadores trabalham de olhos fechados.' },
      { n: 'Serra dos Faróis', tipo: 'serra', x: 0.881, y: 0.484, desc: 'Uma serra de pedra clara no interior, com uma torre de espelho em cada cume, alinhadas até onde a vista alcança. De longe, as torres piscam como estrelas de dia.' },
      { n: 'Dunas Brancas', tipo: 'deserto', x: 0.931, y: 0.489, desc: 'Dunas de areia branca e fina entre as torres e o mar, que refletem o sol de um jeito que confunde os clarões. Os faroleiros novos se perdem nelas seguindo a luz errada.' },
      { n: 'Cabo do Clarão', tipo: 'costa', x: 0.976, y: 0.546, desc: 'O cabo onde fica o Farol de Espelho, de onde a luz sai para o oeste todas as manhãs. Os pescadores dizem que, quando o farol pisca para o mar, é porque alguém lá em cima lembrou de alguma coisa.' },
      { n: 'Vale Emparedado', tipo: 'vale', x: 0.934, y: 0.539, desc: 'Um vale escondido entre as dunas, com casas de barro de janelas tapadas como as da Torre dos Copistas, onde moram as famílias dos velhos que copiam. Ninguém de fora acha o caminho duas vezes.' }
    ],
    toponimos: {
      prefixos: ['Farol', 'Espelho', 'Clarão', 'Torre', 'Cópia', 'Luz', 'Lamparina'],
      sufixos: [' de Cima', ' do Mar', ' do Guardião', ' de Turno', ' do Leste', ' da Costa'],
      nomes: ['Espelho Virado', 'Quarenta Copos', 'Clarão de Noite', 'Casal do Faroleiro', 'Torre Quarta', 'Luz de Cima', 'Sítio do Guardião', 'Espelhinho', 'Janela Tapada', 'Duna Clara', 'Cópia Nenhuma', 'Turno do Sol', 'Telhado de Peixe', 'Três Torres', 'Areia Fina', 'Clarão Respondido', 'Língua de Luz', 'Pescador de Olho Fechado', 'Tampa de Lamparina', 'Velho Copista', 'Recado de Luz', 'Torre Sem Escada', 'Mar Quente', 'Dia Mais Longo']
    },
    estrada: [
      'Uma fileira de torres de pedra pisca de cume em cume, de dia, como estrelas.',
      'Um faroleiro desce da torre esfregando os olhos e pergunta ao grupo que dia é hoje.',
      'O mar quente do leste brilha tanto que dói olhar.',
      'De uma casa a outra, à noite, lamparinas piscam numa conversa de clarões.',
      'Peixes secam ao sol no telhado de uma torre, entre os espelhos.',
      'Uma criança manda um clarão com um espelhinho para o grupo e espera resposta.',
      'As dunas brancas confundem a vista, e uma torre parece estar em dois lugares.',
      'Uma torre de barro com janelas tapadas aparece entre as dunas, abandonada demais.',
      'O cheiro de sal, de peixe seco e de cardamomo vem das casas.',
      'Um escriba do Tributo passa de camelo olhando para cada janela.',
      'Ao pôr do sol, todos os espelhos das casas se viram para o mar ao mesmo tempo.'
    ],
    pequenas: [
      'Um faroleiro conta à família, antes de dormir, tudo o que lembra do dia, e a mulher anota numa tábua.',
      'Uma menina manda um clarão para a casa do vizinho e recebe de volta uma piada que só os costeiros entendem.',
      'O guardião dos faróis passa, e todos guardam os espelhinhos nos bolsos ao mesmo tempo.',
      'Um velho pede ao grupo que leve uma cópia escondida no forro do casaco até a Cidade dos Mil Espelhos.',
      'Um escriba pergunta a uma criança o que significa um certo clarão, e ela responde com outro clarão.',
      'Uma faroleira cega por anos de sol ainda move o espelho pelo calor no rosto.',
      'Dois pescadores discutem se o Farol de Espelho piscou para o mar ontem à noite.',
      'Um costeiro mente para um escriba com a boca e diz a verdade com o espelho, ao mesmo tempo.',
      'Uma família pinta um espelho virado na parede de casa e o cobre com um tapete.',
      'Um faroleiro novo se perde nas dunas seguindo o reflexo errado e é trazido de volta por uma criança.',
      'Uma velha guarda numa caixa todas as tábuas com os dias do marido faroleiro e não deixa ninguém ler.'
    ],
    lendas: [
      'Dizem que o Faroleiro Que Lembrou mandou para o mar, naquela noite, a mensagem do massacre, e que desde então o mar quente do leste guarda a ordem e a repete nas noites sem lua, piscando no fundo. Os pescadores que a veem esquecem o caminho de casa.',
      'Conta-se que a Torre dos Copistas guarda uma cópia de cada lembrança apagada pelo Imperador, e que, se todas forem lidas em voz alta na mesma noite, os massacres esquecidos vão voltar a ter acontecido. Os copistas não sabem se querem isso.',
      'Os costeiros juram que a língua de clarões foi ensinada por um faroleiro morto, que ainda pisca de uma torre que não existe mais, e que quem consegue ler a mensagem dele descobre o próprio nome verdadeiro. Ninguém conta qual é.'
    ]
  },

  sah_planalto_azhar: {
    reg: 'sahrim', n: 'Planalto de Azhar',
    centro: [0.781, 0.509],
    resumo: 'O Planalto de Azhar é o norte de Sahrim, terra alta de pedra e areia por onde as caravanas do norte entram no deserto, passando pelo Caravançará das Três Luas, onde um escrivão anota quanto cada viajante lembra para conferir na saída. Embaixo do planalto ficam as Minas de Prata de Azhar, de onde sai a prata de todos os espelhos de Sahrim, e os mineiros trabalham no escuro, porque prata polida à luz de vela mostra coisas. Quem fica tempo demais lá embaixo sobe sem lembrar de ter descido, e as famílias de Azhar aprenderam a amarrar um cordão no pulso de cada mineiro, para que o cordão lembre por ele. É uma terra de gente prática, que conta em pesos de prata e não confia em reflexo nenhum.',
    senhor: { n: 'Latif Prateado', titulo: 'intendente da prata', desc: 'Intendente do Imperador nas Minas de Azhar e no Caravançará, que pesa a prata que sobe e as lembranças que entram e saem com as caravanas. Nunca desceu às minas e nunca se olha num espelho, e diz que é por isso que ainda lembra de tudo.' },
    povo: 'azharinos (os do planalto e das minas)',
    fala: 'Falam de um jeito seco e contado, sem enfeite, e repetem duas vezes as coisas importantes, porque metade da gente de Azhar já esqueceu alguma coisa importante. Chamam a mina de "o escuro" e a lembrança perdida de "o que ficou embaixo": "Vou para o escuro amanhã, vou para o escuro amanhã" e "O meu pai deixou a minha mãe embaixo, não lembra mais dela."',
    costumes: [
      'Cada mineiro de Azhar desce com um cordão amarrado no pulso, com um nó para cada coisa que ele não pode esquecer, e a família desfaz os nós com ele quando ele sobe, um por um, em voz alta.',
      'Nenhuma casa do planalto tem espelho: os azharinos se veem na água de bacia de barro escuro, que não mostra nada que não esteja ali.',
      'Quando uma caravana chega ao Caravançará, as crianças de Azhar correm para dizer aos viajantes os próprios nomes deles, lidos no livro do escrivão, para que na conferência não falte nada.'
    ],
    prato: { n: 'Carne de caravana', desc: 'Carne de camelo seca ao sol e cortada em tiras, cozida com lentilha e cominho num pote de barro enterrado na brasa. É a comida de quem chega e de quem desce, e dura uma semana na bolsa.' },
    bebida: { n: 'Água de bacia escura', desc: 'Água de poço guardada em bacias de barro escuro, para que nunca reflita nada, e bebida com as mãos em concha. Os azharinos dizem que água que reflete rouba um gole de lembrança a cada vez.' },
    santo: { n: 'O Mineiro do Cordão', desc: 'O primeiro mineiro que, conta-se, desceu às Minas de Azhar com um cordão de mil nós no pulso e subiu sem lembrar de nada, nem do próprio nome, mas com os mil nós intactos, e a família lhe devolveu a vida nó por nó. Os azharinos pedem a ele que os cordões não arrebentem.', rito: 'No dia em que um filho desce às minas pela primeira vez, a mãe dá o primeiro nó no cordão dele dizendo o nome dela, e o pai dá o segundo dizendo o nome da casa.' },
    lei: 'No Planalto de Azhar, quem sai pelo Caravançará lembrando mais do que lembrava na entrada é revistado até acharem o que trouxe, e o que trouxe é do Imperador. Quem leva uma vela acesa para dentro das minas é deixado lá embaixo.',
    conflito: 'A prata de Azhar está acabando nas galerias de cima, e o intendente mandou abrir galerias mais fundas, de onde os mineiros sobem sem lembrar nem dos nós. Três mineiros voltaram do fundo falando de uma cidade de prata polida lá embaixo, iluminada, e desceram de novo sem cordão.',
    marcos: [
      { n: 'Planalto de Prata', tipo: 'serra', x: 0.784, y: 0.466, desc: 'A terra alta sobre as minas, de pedra cinzenta riscada de veios brilhantes, onde a areia não assenta. À noite, sob a lua, as pedras brilham como se o chão fosse um espelho quebrado.' },
      { n: 'Deserto das Três Luas', tipo: 'deserto', x: 0.734, y: 0.484, desc: 'As dunas a oeste do Caravançará, onde as caravanas do norte se perdem quando não seguem as estacas. Dizem que ali, em certas noites, se veem três luas no céu, e que uma delas olha de volta.' },
      { n: 'Vale das Caravanas', tipo: 'vale', x: 0.729, y: 0.541, desc: 'O vale por onde as caravanas descem até o Caravançará, marcado por esqueletos de camelo deixados de propósito como placas de estrada. Cada esqueleto tem uma pedra com um nome que ninguém lembra.' },
      { n: 'Oásis Escuro', tipo: 'lago', x: 0.779, y: 0.539, desc: 'Um oásis de água tão escura que não reflete o céu, cercado de palmeiras, onde os mineiros vão se lavar depois de subir. Os azharinos dizem que é a única água de Sahrim que não rouba.' },
      { n: 'Serra Oca', tipo: 'pico', x: 0.826, y: 0.544, desc: 'Um pico furado de galerias antigas, abandonadas antes das minas de hoje, de onde sopra um vento frio que cheira a prata. Quem entra ali com luz não sai.' }
    ],
    toponimos: {
      prefixos: ['Prata', 'Cordão', 'Nó', 'Caravana', 'Bacia', 'Veio', 'Camelo'],
      sufixos: [' de Azhar', ' do Escuro', ' das Três Luas', ' do Intendente', ' de Baixo', ' de Cima'],
      nomes: ['Mil Nós', 'Cordão Inteiro', 'Bacia Escura', 'Casal do Mineiro', 'Veio Brilhante', 'Sítio do Intendente', 'Nó da Mãe', 'Esqueleto de Camelo', 'Livro da Entrada', 'Três Luas', 'Prata Fina', 'Poço Sem Reflexo', 'Pedra com Nome', 'Estaca de Caravana', 'Desceu Ontem', 'Mão em Concha', 'Lentilhal de Azhar', 'Cominho', 'Galeria Nova', 'Cidade de Baixo', 'Nó Desfeito', 'Pátio das Caravanas', 'Repetido Duas Vezes', 'Planalto Riscado']
    },
    estrada: [
      'Esqueletos de camelo marcam a estrada a cada légua, cada um com uma pedra ao pé.',
      'Uma caravana inteira faz fila no portão do Caravançará, e um escrivão interroga um por um.',
      'O chão do planalto brilha em veios finos de prata ao sol baixo.',
      'Mineiros sobem das minas piscando, com cordões cheios de nós nos pulsos.',
      'Uma família desfaz os nós do cordão de um mineiro, em voz alta, na porta de casa.',
      'Nenhuma janela da aldeia tem vidro, e nenhuma casa tem espelho.',
      'Um vento frio com cheiro de metal sai de um buraco na encosta.',
      'Crianças correm para os viajantes recitando nomes que leram num livro.',
      'O oásis escuro aparece entre palmeiras, e a água não reflete nada.',
      'Um mineiro sentado na beira da estrada olha as próprias mãos como se fossem de outro.',
      'À noite, uma lua a mais parece brilhar baixa sobre as dunas do oeste.'
    ],
    pequenas: [
      'Um mineiro repete duas vezes o próprio nome ao se apresentar, e na segunda vez hesita.',
      'Uma mãe dá o primeiro nó no cordão do filho que desce amanhã e diz o próprio nome.',
      'O escrivão do Caravançará pergunta ao grupo do que se lembram e anota tudo, até o que eles inventam.',
      'Um velho mineiro subiu sem lembrar da mulher, e ela o leva para casa pela mão, contando quem ela é.',
      'Uma menina ensina ao grupo que nunca se deve olhar a prata polida à luz de vela.',
      'Um mercador sai do Caravançará e é revistado porque lembra de uma música que não sabia na entrada.',
      'Dois irmãos discutem quem vai descer para as galerias fundas, e nenhum quer.',
      'Um mineiro de cordão arrebentado pergunta ao grupo se sabem quem ele é.',
      'O intendente da prata passa a cavalo e desvia o olhar de uma poça que reflete o céu.',
      'Uma família lava o rosto de um mineiro no oásis escuro, e ele começa a lembrar, devagar.',
      'Um menino jura que viu luz saindo de dentro da terra, numa galeria funda.'
    ],
    lendas: [
      'Dizem que no fundo das Minas de Azhar há uma cidade inteira de prata polida, iluminada por uma luz que não é de vela, onde moram todos os mineiros que esqueceram o caminho de subir. Eles são felizes, porque não lembram de nada que doa, e chamam os de cima para descer.',
      'Conta-se que o primeiro espelho de Sahrim foi feito com a prata de Azhar, e que quem se olhou nele primeiro foi o próprio Imperador, quando ainda tinha rosto. Os azharinos não falam disso, e quem fala esquece em seguida.',
      'Os azharinos juram que o cordão de um mineiro, se for guardado depois da morte dele, continua lembrando, e que nas noites quietas se ouve o cordão sussurrar as coisas que os nós guardam. Toda família tem um cordão desses numa caixa, e ninguém abre a caixa.'
    ]
  },

  sah_terra_frascos: {
    reg: 'sahrim', n: 'Terra dos Frascos',
    centro: [0.904, 0.609],
    resumo: 'A Terra dos Frascos é o leste de Sahrim em volta do Arquivo de Areia, a biblioteca gnômica escavada numa duna petrificada onde as memórias de milhões estão guardadas em frascos de vidro, catalogadas e etiquetadas. Os gnomos chamam isso de preservação, os donos das memórias chamam de roubo, e as aldeias humanas da comarca vivem de fazer frascos, carregar frascos, limpar estantes e ser catalogadas também. Mais ao sul fica a Cisterna dos Teimosos, um poço seco onde o Império guarda os que se recusam a pagar o tributo, sem grades, só com a escada recolhida à noite. Aqui todo mundo tem uma etiqueta costurada na roupa, e ninguém lembra quando começou.',
    senhor: { n: 'Ossório Ampulheta', titulo: 'curador-mor', desc: 'Gnomo do Arquivo de Areia encarregado das aldeias humanas da comarca, que ele trata como uma coleção viva e mantém catalogadas por família, ofício e lembranças pagas. É gentil, distraído e incansável, e nunca entendeu por que os humanos choram quando ele lhes mostra o próprio frasco.' },
    povo: 'frasqueiros (os do Arquivo; os gnomos dizem a coleção)',
    fala: 'Falam com o jeito miúdo e preciso dos gnomos, cheio de números e de etiquetas, e se apresentam pelo número da estante antes do nome. Chamam a lembrança tirada de "o frasco" e a família de "a série": "Sou da série quarenta, estante nove" e "O frasco do meu avô está na sala de cima, mas não deixam ver."',
    costumes: [
      'Toda roupa de frasqueiro tem uma etiqueta costurada por dentro da gola com o número da série e da estante, e quem perde a etiqueta precisa ir ao Arquivo ser catalogado de novo.',
      'Os vidreiros da comarca sopram cada frasco num fôlego só e dizem dentro dele, baixinho, o nome de alguém que amam, para que o frasco não fique completamente vazio de quem é.',
      'Uma vez por ano, os frasqueiros podem visitar a sala do Arquivo onde estão os frascos da família, e ficam ali sentados, em silêncio, olhando o brilho do vidro sem poder abrir.'
    ],
    prato: { n: 'Pão de estante', desc: 'Pão chato de cevada assado em placas iguais, do tamanho exato de uma prateleira do Arquivo, porque os fornos da comarca foram feitos pelos gnomos. Come-se em quadrados, e os quadrados são contados.' },
    bebida: { n: 'Chá de lótus do Arquivo', desc: 'Chá de lótus muito fraco, servido aos carregadores do Arquivo em copinhos numerados, que acalma as mãos e deixa a cabeça leve. Os frasqueiros desconfiam que ele também ajuda a esquecer, e bebem assim mesmo.' },
    santo: { n: 'A Etiqueta em Branco', desc: 'Uma etiqueta sem número, guardada numa caixa de vidro na praça da maior aldeia, que dizem ter pertencido a uma moça que nunca foi catalogada e viveu a vida inteira sem que o Arquivo soubesse dela. Os frasqueiros pedem a ela um pouco de esquecimento por parte do Arquivo.', rito: 'Quando nasce uma criança, os pais esperam uma noite inteira antes de levá-la ao Arquivo para ser catalogada, e nessa noite a seguram no colo dizendo que ela ainda não é de ninguém.' },
    lei: 'Na Terra dos Frascos, quem quebra um frasco do Arquivo paga com um frasco da própria memória, do mesmo tamanho, escolhido pelo curador-mor. Quem tira a etiqueta da roupa para fugir da catalogação vai para a Cisterna dos Teimosos até pedir para ser catalogado.',
    conflito: 'Um bando de Lembrantes jovens, cansados de guardar os nomes só de boca, começou a roubar frascos do Arquivo e a abri-los nas aldeias, e quem respira o que sai de um frasco aberto lembra, por um dia, a vida de outra pessoa. O curador-mor mandou catalogar de novo todas as famílias para achar os ladrões, e os frasqueiros descobriram que gostam de lembrar a vida dos outros.',
    marcos: [
      { n: 'Mar de Dunas Paradas', tipo: 'deserto', x: 0.909, y: 0.584, desc: 'Dunas petrificadas em volta do Arquivo de Areia, duras como pedra, com as ondas de areia congeladas no meio do movimento. Os gnomos escavaram galerias em várias delas, e algumas ainda guardam frascos.' },
      { n: 'Costa dos Cacos', tipo: 'costa', x: 0.956, y: 0.599, desc: 'Uma praia onde o Arquivo joga os frascos quebrados e as etiquetas velhas, e onde a areia é feita de vidro moído. As crianças catam etiquetas e tentam ler nomes desconhecidos.' },
      { n: 'Vale dos Catálogos', tipo: 'vale', x: 0.859, y: 0.624, desc: 'Um vale de aldeias arrumadas em fileiras perfeitas, cada casa com uma placa de número, onde os frasqueiros moram por série. As ruas não têm nome, só número, e ninguém se perde.' },
      { n: 'Serra dos Vidreiros', tipo: 'serra', x: 0.859, y: 0.574, desc: 'Uma serra baixa onde ficam os fornos de vidro que fazem os frascos do Arquivo, soltando fumaça clara o dia inteiro. O vidro dali é sempre morno, e alguns frascos zumbem antes de ser enchidos.' },
      { n: 'Oásis do Selo', tipo: 'lago', x: 0.901, y: 0.639, desc: 'Um oásis pequeno e limpo onde os gnomos selam os frascos com cera e areia, à beira da água, e onde os frasqueiros não podem beber. A água é tão parada que reflete as estrelas de dia.' }
    ],
    toponimos: {
      prefixos: ['Frasco', 'Estante', 'Etiqueta', 'Série', 'Vidro', 'Selo', 'Catálogo'],
      sufixos: [' do Arquivo', ' Quarenta', ' de Cima', ' do Curador', ' da Coleção', ' de Areia'],
      nomes: ['Estante Nove', 'Série Quarenta', 'Frasco Vazio', 'Casal dos Vidreiros', 'Etiqueta Nova', 'Sítio do Curador', 'Rua Doze', 'Vidro Morno', 'Fôlego Só', 'Sala de Cima', 'Catálogo Velho', 'Cera e Areia', 'Gola Etiquetada', 'Noite de Ninguém', 'Duna Dura', 'Cacos', 'Quadrado de Pão', 'Copinho Numerado', 'Frasco Zumbindo', 'Prateleira Funda', 'Visita Calada', 'Cisterna Rasa', 'Número Esquecido', 'Lembrança Emprestada']
    },
    estrada: [
      'Dunas duras como pedra cercam o caminho, com ondas de areia paradas no meio do movimento.',
      'Uma fila de carregadores humanos leva caixas de frascos que brilham para dentro de uma duna.',
      'Cada casa da aldeia tem um número na porta, e nenhuma tem nome.',
      'Um gnomo de óculos grossos para o grupo para conferir se eles têm etiqueta.',
      'Fumaça clara sobe dos fornos de vidro da serra.',
      'A areia da praia brilha, feita de vidro moído, e corta os pés descalços.',
      'Um frasco caído na estrada zumbe baixinho, como uma abelha presa.',
      'Ao longe, um poço largo e seco tem uma escada recolhida ao lado.',
      'Crianças catam etiquetas velhas na praia e as leem em voz alta, errando os números.',
      'Uma mulher costura uma etiqueta na gola da roupa de um bebê.',
      'Um cheiro de cera, de areia quente e de lembrança velha sai das galerias do Arquivo.'
    ],
    pequenas: [
      'Um frasqueiro se apresenta ao grupo dizendo a série e a estante e só depois, com vergonha, o nome.',
      'O curador-mor mostra a uma mulher o frasco com as lembranças do casamento dela e não entende por que ela chora.',
      'Um vidreiro sopra um frasco e diz dentro dele o nome da filha, de olhos fechados.',
      'Uma família perdeu a etiqueta do avô e passa o dia na fila do Arquivo para catalogá-lo de novo.',
      'Um rapaz respira um frasco aberto pelos Lembrantes e passa o dia chamando uma mulher que ninguém conhece.',
      'Um gnomo cataloga o grupo inteiro em poucos minutos, sem pedir licença, e agradece muito.',
      'Uma velha visita a sala dos frascos da família e fica três horas sentada, olhando o vidro.',
      'Uma criança pergunta ao pai se o frasco dela já existe.',
      'Um carregador deixa cair um frasco de propósito e respira fundo antes que os gnomos cheguem.',
      'Um teimoso grita do fundo da Cisterna que lembra de tudo, e os guardas fingem não ouvir.',
      'Uma mãe segura o filho recém-nascido a noite inteira, dizendo que ele ainda não é de ninguém.'
    ],
    lendas: [
      'Dizem que o primeiro frasco do Arquivo de Areia guarda a lembrança do primeiro amanhecer que alguém viu em Sahrim, e que, se for aberto, o sol vai nascer duas vezes naquele dia. Os gnomos o guardam numa sala sem porta.',
      'Conta-se que a moça da Etiqueta em Branco não morreu: um dia deixou de ser lembrada por todos ao mesmo tempo, porque o Arquivo nunca soube dela e as pessoas, sem frasco, esqueceram. A etiqueta ficou, e é a única prova de que ela existiu.',
      'Os frasqueiros juram que os frascos do Arquivo conversam à noite, zumbindo de estante em estante, e que quem fica parado tempo bastante entre as prateleiras ouve a própria lembrança contando a outra o que aconteceu com ele. Os carregadores do turno da noite saem de lá diferentes.'
    ]
  },

  sah_brancos_tamar: {
    reg: 'sahrim', n: 'Brancos de Tamar',
    centro: [0.876, 0.716],
    resumo: 'Os Brancos de Tamar são o sudeste de Sahrim, lagoas rasas de água salgada, brancas de cristal, onde famílias inteiras raspam sal com rodos de madeira para embalsamar os mortos do deserto e conservar a carne das caravanas. Os salineiros ficam cegos cedo, de tanto olhar o branco, e dizem que é melhor assim, porque cego não paga tributo de lembrança do que não viu. Perto da costa ficam os Túmulos de Sal, a necrópole dos reis anteriores a Oth-Ammon, apagados da história mas não da tumba, que os salineiros guardam sem saber o nome de ninguém lá dentro. É uma terra branca, silenciosa e brilhante, onde quase ninguém enxerga e todo mundo sabe o caminho.',
    senhor: { n: 'Basma Salineiro', titulo: 'dona das salinas', desc: 'Matriarca da família que arrenda as Salinas de Tamar ao Império, cega desde os vinte anos e conhecida por saber pelo gosto de que lagoa veio cada punhado de sal. Paga os salineiros em sal e em água, e os que ainda enxergam são os que ela manda vigiar os Túmulos.' },
    povo: 'salineiros (os de Tamar)',
    fala: 'Falam de olhos fechados, por hábito, e descrevem tudo pelo som, pelo cheiro e pelo gosto, nunca pela cor. Chamam a cegueira de "o branco" e os reis dos Túmulos de "os de sal": "A minha filha já pegou o branco, aos catorze" e "Não acorda os de sal, que eles não têm nome para responder."',
    costumes: [
      'Os salineiros cegos andam pelas lagoas segurando cordas esticadas entre estacas, e cada família tem a sua corda, com nós no lugar de cada lagoa e de cada morto da casa.',
      'As crianças de Tamar brincam de olhos vendados desde pequenas, para que, quando o branco chegar, já saibam viver nele.',
      'Os mortos de Tamar são salgados na própria lagoa da família, com o sal que eles mesmos rasparam em vida, guardado desde o primeiro rodo num pote com o nome deles.'
    ],
    prato: { n: 'Carne de sal', desc: 'Carne de cabra ou de camelo enterrada no sal das lagoas por um mês, depois lavada e assada na brasa, dura e salgada até as lágrimas. Os salineiros dizem que carne de sal é a única que não esquece o bicho que foi.' },
    bebida: { n: 'Água doce de cisterna', desc: 'A água doce que a dona das salinas guarda em cisternas e paga aos salineiros por copo, a coisa mais preciosa de Tamar. É servida em copos de barro e bebida em silêncio, de olhos fechados.' },
    santo: { n: 'A Rainha Sem Nome', desc: 'Uma rainha dos Túmulos de Sal, a única cujo rosto os salineiros conhecem, porque o sal de uma rachadura do túmulo dela escorre e desenha o perfil na parede. Os salineiros acreditam que ela guarda os cegos de Tamar e pedem a ela que o branco venha devagar.', rito: 'Quando um salineiro pega o branco, a família o leva até a parede da Rainha Sem Nome, e ele passa os dedos no perfil de sal, para que seja a primeira coisa que ele vê com as mãos antes de ver com elas o resto da vida.' },
    lei: 'Nos Brancos de Tamar, quem rouba sal da lagoa de outra família raspa a lagoa dela por uma estação, e quem entra nos Túmulos de Sal é salgado vivo na lagoa mais funda. Quem ainda enxerga é obrigado a guiar um cego, sem pagamento, quando ele pedir.',
    conflito: 'Saqueadores de fora entraram nos Túmulos de Sal e voltaram ricos, e os reis apagados de lá começaram a sair à noite pelas lagoas, salgados e calados, procurando quem os acordou. A dona das salinas quer selar os Túmulos com sal derretido, e os salineiros cegos dizem que ouvem os reis passando, e que os reis não estão bravos: estão procurando os próprios nomes.',
    marcos: [
      { n: 'Lagoas Brancas', tipo: 'lago', x: 0.854, y: 0.734, desc: 'Lagoas rasas de água salgada, separadas por diques de barro, onde o sal cristaliza em placas brancas que brilham até cegar. As cordas dos salineiros cegos cruzam as lagoas como teias.' },
      { n: 'Costa de Sal', tipo: 'costa', x: 0.941, y: 0.699, desc: 'Uma costa onde o mar deixa crostas de sal nas pedras e a espuma seca em flocos brancos. Os salineiros vêm buscar ali o sal grosso, que não serve para embalsamar mas serve para a carne.' },
      { n: 'Deserto Branco', tipo: 'deserto', x: 0.881, y: 0.769, desc: 'Uma planície de sal seco ao sul das lagoas, lisa e branca até o horizonte, onde não há sombra nem pegada que dure. Os que ainda enxergam atravessam de olhos vendados, como os cegos.' },
      { n: 'Serra dos Reis Apagados', tipo: 'serra', x: 0.824, y: 0.706, desc: 'Uma serra de pedra clara a oeste das salinas, com entradas de tumbas menores cavadas nas encostas, todas de inscrição raspada. O vento que sai delas é seco e salgado.' },
      { n: 'Vale dos Rodos', tipo: 'vale', x: 0.864, y: 0.679, desc: 'O vale onde moram as famílias de salineiros, em casas baixas de tijolo de sal com rodos de madeira encostados nas portas. À noite, as casas brilham fracas à luz da lua.' }
    ],
    toponimos: {
      prefixos: ['Sal', 'Rodo', 'Lagoa', 'Branco', 'Corda', 'Dique', 'Cristal'],
      sufixos: [' de Tamar', ' dos Reis', ' de Olho Fechado', ' da Dona', ' da Cisterna', ' do Mar'],
      nomes: ['O Branco', 'Corda da Família', 'Rodo Velho', 'Casal dos Salineiros', 'Lagoa Funda', 'Sítio da Dona', 'Tijolo de Sal', 'Copo de Barro', 'Venda nos Olhos', 'Dique Grande', 'Cristal Novo', 'Pote do Primeiro Rodo', 'Perfil na Parede', 'Os de Sal', 'Flocos de Espuma', 'Planície Lisa', 'Inscrição Raspada', 'Cisterna Doce', 'Nó da Lagoa', 'Teia de Cordas', 'Luz de Sal', 'Mão no Sal', 'Sal Grosso de Tamar', 'Catorze Anos']
    },
    estrada: [
      'O branco das lagoas é tão forte que é preciso andar de olhos semicerrados.',
      'Cordas esticadas entre estacas cruzam as salinas, e gente de olhos fechados anda segurando nelas.',
      'Rodos de madeira raspam o sal com um barulho áspero e ritmado.',
      'Crianças de olhos vendados brincam de pegar na beira das lagoas, rindo.',
      'Casas de tijolo de sal brilham fracas ao entardecer.',
      'Uma velha cega diz ao grupo, pelo som dos passos, quantos eles são e quanto pesam.',
      'O vento salgado racha os lábios e arde nos olhos.',
      'Na serra, entradas de tumbas têm a inscrição raspada a ferro.',
      'Uma família salga um morto na lagoa de casa, em silêncio, com o sal do pote dele.',
      'À noite, vultos salgados e brancos atravessam as lagoas sem fazer barulho.',
      'A planície de sal se estende lisa até o horizonte, e nenhuma pegada fica nela.'
    ],
    pequenas: [
      'Uma menina de catorze anos conta que pegou o branco na semana passada e que agora ouve melhor.',
      'A dona das salinas prova um punhado de sal e diz de que lagoa veio, sem errar.',
      'Um salineiro cego pede ao grupo que o guie até a cisterna e conversa o caminho inteiro.',
      'Uma família leva um parente recém-cego para tocar o perfil da Rainha Sem Nome.',
      'Um saqueador de fora oferece ouro aos salineiros para que lhe mostrem a entrada dos Túmulos.',
      'Uma velha jura que um rei de sal passou pela porta dela à noite e perguntou baixinho o nome dela.',
      'Dois salineiros discutem por uma corda que um diz ter sido mudada de lugar.',
      'Uma criança de olhos ainda bons descreve as cores ao avô cego, que corrige uma delas.',
      'Um mercador de caravana compra carne de sal e reclama que chora ao comer.',
      'Um guarda dos Túmulos, que ainda enxerga, pede para ser vendado no turno da noite.',
      'Uma mãe guarda num pote o sal do primeiro rodo do filho e escreve o nome dele no barro.'
    ],
    lendas: [
      'Dizem que os reis dos Túmulos de Sal foram apagados da história porque um deles sabia alguma coisa sobre o Imperador que o Imperador quis esquecer, e que por isso o sal que os cobre não pode ser raspado. Os salineiros juram que, se um rei recuperar o nome, vai dizer em voz alta o que sabe.',
      'Conta-se que a Rainha Sem Nome escorre o próprio rosto pela parede para que alguém lembre dele, e que, no dia em que um cego reconhecer o rosto pelos dedos e disser um nome, qualquer nome, ela vai descansar com aquele nome. Muitos cegos já tentaram, e ela continua escorrendo.',
      'Os salineiros juram que o branco não é cegueira: é o sal mostrando outra coisa, que só os cegos de Tamar veem, uma cidade branca debaixo das lagoas onde os mortos salgados vivem em paz. Os que veem a cidade não contam como chegar, e ninguém pergunta.'
    ]
  },

  sah_termo_espelhos: {
    reg: 'sahrim', n: 'Termo dos Mil Espelhos',
    centro: [0.766, 0.636],
    resumo: 'O Termo dos Mil Espelhos é o coração de Sahrim, as colinas e canais em volta da Cidade dos Mil Espelhos, onde cada parede é polida para refletir a luz e cada reflexo é vigiado. Aqui ninguém chora em público, porque lágrima é lembrança escorrendo, e quem não pode pagar a taxa do Oásis das Lágrimas chora em casa, em hora marcada, com as janelas fechadas e os espelhos virados para a parede. Os polidores do termo, que vivem de lustrar os espelhos da cidade e das aldeias, são os únicos que podem olhar um espelho de perto por muito tempo, e dizem que veem neles coisas que não pertencem a ninguém. É a terra mais bonita de Sahrim e a mais calada, onde a beleza é obrigatória e a tristeza tem horário.',
    senhor: { n: 'Halim Polidor', titulo: 'mestre dos polidores', desc: 'Chefe da guilda que mantém polidos os espelhos da Cidade e do termo, e que por isso sabe de cada casa onde um espelho foi virado ou coberto fora de hora. Ele não denuncia ninguém de graça, e o preço do silêncio dele é uma lembrança boa, entregue por quem ele escolhe.' },
    povo: 'espelhados (gente do termo da Cidade)',
    fala: 'Falam baixo e sorrindo, sempre, porque o rosto é visto, e guardam a voz de verdade para dentro de casa. Chamam o choro marcado de "a hora fechada" e o espelho virado de "o espelho dormindo": "Hoje a minha hora fechada é depois do jantar" e "Deixa o espelho dormindo, que a vizinha está de luto."',
    costumes: [
      'Cada família do termo tem a sua hora fechada, registrada no bairro, em que pode chorar em casa com as janelas fechadas e os espelhos virados para a parede.',
      'Os espelhados lavam o rosto antes de sair de casa e conferem na água de uma bacia se não sobrou nenhum rastro de choro, porque os espelhos do termo não mostram quem está diante deles, e as mães fazem isso nos filhos antes da escola.',
      'Quando alguém morre, a família cobre todos os espelhos da casa com pano preto por nove dias, e é o único luto que a Cidade aceita sem perguntar.'
    ],
    prato: { n: 'Arroz de espelho', desc: 'Arroz branco cozido com açafrão e servido em pratos de metal polido, o único metal polido do termo que ainda mostra o rosto de quem olha. As famílias comem em silêncio, olhando o próprio rosto sorrir no prato.' },
    bebida: { n: 'Água de rosas', desc: 'Água fria perfumada com pétalas de rosa, servida em copos de vidro claro nas casas de chá da Cidade e das aldeias, onde se conversa sorrindo. Diz-se que ela clareia o olho vermelho de quem chorou na hora fechada.' },
    santo: { n: 'A Mulher do Espelho Quebrado', desc: 'Uma moradora da Cidade que, dizem, chorou em público no dia em que levaram o filho dela para pagar o tributo, e quebrou com as mãos o espelho da praça para que ninguém visse. Os espelhados não falam o nome dela, mas guardam um caco de espelho embrulhado em pano em cada casa.', rito: 'Uma vez por ano, à meia-noite, cada casa desembrulha o caco de espelho e chora, todos juntos, fora da hora fechada, e depois embrulha o caco de novo antes do sol nascer.' },
    lei: 'No Termo dos Mil Espelhos, quem chora em público paga uma lembrança no mesmo dia, e quem quebra um espelho da Cidade paga com os olhos. Quem cobre um espelho fora do luto ou da hora fechada é chamado ao Palácio para explicar o que tinha a esconder.',
    conflito: 'Os polidores andam dizendo que os espelhos da Cidade começaram a mostrar reflexos que não estão diante deles, gente chorando onde não há ninguém. O mestre dos polidores mandou cobrir os espelhos que mostram demais, e cobrir espelho sem luto é crime.',
    marcos: [
      { n: 'Colinas de Prata', tipo: 'serra', x: 0.731, y: 0.594, desc: 'Colinas ao norte da Cidade, cobertas de casas brancas com placas de metal polido nas paredes, que acendem ao sol como uma segunda cidade. Os viajantes chegam ali de olhos semicerrados.' },
      { n: 'Canal dos Espelhos', tipo: 'rio', x: 0.764, y: 0.631, desc: 'Um canal de água mansa que atravessa o termo entre muros polidos, onde as barcas parecem flutuar entre dois céus. Ninguém pesca ali, porque o peixe some no reflexo.' },
      { n: 'Dunas Polidas', tipo: 'deserto', x: 0.814, y: 0.649, desc: 'Dunas a leste da Cidade cuja areia o vento alisou tanto que brilha como vidro fosco. Os polidores vêm buscar nelas a areia fina com que lustram os espelhos.' },
      { n: 'Vale dos Polidores', tipo: 'vale', x: 0.724, y: 0.659, desc: 'O vale onde mora a guilda dos polidores, em casas sem nenhum espelho, porque quem passa o dia olhando reflexo não quer mais nenhum em casa. À noite, ali, as janelas ficam abertas.' },
      { n: 'Lago do Céu Parado', tipo: 'lago', x: 0.799, y: 0.596, desc: 'Um lago redondo e raso, de água tão parada que os espelhados o chamam de espelho do Imperador e não deixam ninguém tocar. Nas noites sem vento, ele mostra estrelas que não estão no céu.' }
    ],
    toponimos: {
      prefixos: ['Espelho', 'Reflexo', 'Caco', 'Polidor', 'Hora', 'Rosa', 'Lustro'],
      sufixos: [' Fechada', ' da Cidade', ' do Termo', ' Dormindo', ' do Canal', ' de Prata'],
      nomes: ['Hora Fechada', 'Espelho Dormindo', 'Caco Embrulhado', 'Casal dos Polidores', 'Pano Preto', 'Sítio do Polidor', 'Nove Dias', 'Rosto Lavado', 'Dois Céus', 'Areia de Lustro', 'Sorriso de Rua', 'Prato de Metal', 'Copo de Rosas', 'Meia-Noite de Caco', 'Parede Polida', 'Janela Aberta', 'Barca Sem Sombra', 'Muro Claro', 'Choro de Casa', 'Espelho Coberto', 'Rosto no Prato', 'Casa Branca do Canal', 'Termo Calado', 'Praça do Espelho']
    },
    estrada: [
      'As paredes das casas brilham tanto ao sol que é difícil olhar para a aldeia.',
      'Todos os rostos na rua sorriem, e nenhum sorriso chega aos olhos.',
      'Uma barca desce o canal entre dois céus, um em cima e outro embaixo.',
      'Um polidor de avental sobe numa escada para lustrar o espelho de uma esquina.',
      'De dentro de uma casa fechada vem um choro abafado, e quem passa apressa o passo.',
      'Uma mãe esfrega o rosto do filho na porta da escola, conferindo na água de uma bacia.',
      'Uma casa tem todos os espelhos cobertos de pano preto, e vizinhos deixam pão na porta.',
      'O cheiro de rosas e de açafrão sai das casas de chá.',
      'Um espelho numa esquina reflete alguém que não está ali e some.',
      'Guardas do Palácio param uma mulher de olhos vermelhos e perguntam a hora dela.',
      'Ao entardecer, dunas lisas a leste brilham como vidro fosco.'
    ],
    pequenas: [
      'Uma mulher sorri para o grupo na rua e diz baixinho, sem mexer o rosto, que o marido foi levado ontem.',
      'Um polidor pede ao grupo que olhe um espelho e diga se vê alguém atrás deles.',
      'Uma família pede para o grupo esperar lá fora porque chegou a hora fechada da casa.',
      'O mestre dos polidores oferece silêncio a um vizinho em troca da lembrança do primeiro beijo dele.',
      'Um menino chora no meio da rua, e a mãe cobre o rosto dele com o próprio véu, apavorada.',
      'Uma casa de chá inteira conversa sorrindo sobre o tempo, enquanto alguém lá fora é preso.',
      'Uma velha desembrulha um caco de espelho, olha nele e o embrulha de novo depressa.',
      'Dois vizinhos discutem se a hora fechada de um invadiu a do outro.',
      'Um polidor jura que viu no espelho da praça a própria mãe, morta há anos, chorando.',
      'Uma moça treina sorrir diante do prato de metal, antes do jantar.',
      'Uma família de luto tira os panos pretos no nono dia e todos voltam a sorrir ao mesmo tempo.'
    ],
    lendas: [
      'Dizem que a Mulher do Espelho Quebrado não morreu: entrou no espelho que quebrou, e que cada caco embrulhado nas casas do termo é uma janela por onde ela olha os vizinhos chorarem na hora fechada. Quando um caco esquenta na mão, é ela chorando junto.',
      'Conta-se que o Lago do Céu Parado guarda o rosto verdadeiro do Imperador Sem Rosto, o que ele tinha antes da prata, e que nas noites sem vento quem se debruça na água vê esse rosto no lugar do próprio. Ninguém que viu conta como ele é.',
      'Os polidores juram que os espelhos da Cidade guardam todas as lágrimas que não puderam cair na rua, e que no dia em que estiverem cheios vão chorar todos ao mesmo tempo, em público, e não vai haver lembrança bastante para pagar a multa.'
    ]
  },

  sah_velados: {
    reg: 'sahrim', n: 'Terra dos Velados',
    centro: [0.699, 0.754],
    resumo: 'A Terra dos Velados é o oeste de Sahrim, entre as Dunas Cantantes e o Oásis dos Vazios, em volta de Qasr-Velado, a cidade de casas sem janelas onde todo espelho foi quebrado por uma lei antiga e todo rosto anda coberto. Os velados dizem que o espelho é a boca por onde o Imperador come, e o tributo deles chega sempre completo, sem que ninguém saiba como. Em volta do Oásis, as famílias da comarca cuidam dos Vazios como de parentes, dando nome, casa e trabalho a gente que não lembra de nada, e é dos Vazios que vive a Corrente de Vidro, um bando que os leva para as minas e as salinas. É uma terra de gente sem rosto visível, que protege quem não tem passado e desconfia de qualquer superfície que brilhe.',
    senhor: { n: 'Dunya Velado', titulo: 'juíza velada', desc: 'Juíza de Qasr-Velado, guardiã da lei antiga dos espelhos, que manda quebrar as mãos de quem polir metal até refletir. É ela quem entrega o tributo da comarca à Coroa, todo ano, completo, e nunca disse a ninguém de onde ele sai.' },
    povo: 'velados (os de Qasr e do oeste)',
    fala: 'Falam com o rosto coberto e por isso falam muito com as mãos, num gesto para cada coisa que um rosto diria, e tratam qualquer Vazio por primo. Chamam o espelho de "a boca" e o Vazio acolhido de "o primo de areia": "Tira essa boca daqui, que a casa é limpa" e "O meu primo de areia já aprendeu a trançar cesto."',
    costumes: [
      'Toda criança velada ganha o véu aos dez anos, e a partir daí só a família de casa vê o rosto dela, nunca um vizinho, nunca um espelho.',
      'As famílias da comarca vão ao Oásis dos Vazios uma vez por mês e voltam com um primo de areia, a quem dão um nome, um véu e um lugar na mesa, e ninguém pergunta quem ele foi.',
      'Os velados enterram os cacos de espelho que encontram na estrada, rezando baixinho para que a boca não coma mais ninguém naquele chão.'
    ],
    prato: { n: 'Tâmaras de primo', desc: 'Tâmaras recheadas de pasta de gergelim e assadas no forno de barro, que se dão a um Vazio no primeiro dia em casa. Dizem que doce é a primeira coisa que um esquecido aprende a lembrar.' },
    bebida: { n: 'Leite de cabra com mel', desc: 'Leite de cabra morno com mel de tâmara, servido em tigela de barro fosco, a bebida das casas sem janela. É o que se dá aos Vazios à noite, para que durmam sem medo.' },
    santo: { n: 'O Primo Sem Nome', desc: 'O primeiro Vazio acolhido em Qasr-Velado, dizem, que nunca aceitou nenhum nome que lhe deram e viveu cem anos cuidando dos outros esquecidos. Os velados o chamam de primo de todos e pedem a ele que os Vazios da casa não sejam levados.', rito: 'Quando um primo de areia chega em casa, a família inteira tira o véu diante dele, uma única vez, para que ele tenha pelo menos os rostos de quem o acolheu para lembrar.' },
    lei: 'Na Terra dos Velados, quem pole metal até refletir tem as mãos quebradas, e quem guarda espelho em casa vê a casa ser derrubada. Quem leva um Vazio sem o consentimento da família que o acolheu é enterrado na areia até o pescoço, na estrada do Oásis.',
    conflito: 'A Corrente de Vidro passou a comprar Vazios das próprias famílias que os acolheram, a peso de água, porque a seca deste ano secou os poços da comarca. A juíza velada proibiu a venda, e as famílias que já venderam não sabem como encarar os primos que ficaram.',
    marcos: [
      { n: 'Palmeiral dos Leves', tipo: 'floresta', x: 0.669, y: 0.734, desc: 'Um palmeiral denso a oeste de Qasr, onde os Vazios acolhidos trabalham colhendo tâmaras, calados e gentis. Chamam-nos de leves porque não carregam nada do que foram.' },
      { n: 'Deserto Velado', tipo: 'deserto', x: 0.659, y: 0.774, desc: 'Dunas a sudoeste, onde a areia sopra o tempo todo como um véu levantado pelo vento, apagando as estradas. Os velados atravessam guiados pelo canto das Dunas Cantantes.' },
      { n: 'Vale das Janelas Cegas', tipo: 'vale', x: 0.744, y: 0.726, desc: 'Um vale de aldeias com casas sem janela nenhuma, como as de Qasr, onde só se entra pela porta e só se olha para dentro. À noite, nenhuma luz sai de lá.' },
      { n: 'Lagoa das Tâmaras', tipo: 'lago', x: 0.706, y: 0.806, desc: 'Uma lagoa rasa ao sul do Oásis dos Vazios, coberta de folhas de palmeira para não refletir o céu. As famílias vêm buscar água ali, de olhos baixos.' },
      { n: 'Serra dos Cacos', tipo: 'serra', x: 0.68, y: 0.72, desc: 'Uma serra baixa ao lado de Qasr, onde a lei antiga mandou jogar todos os espelhos quebrados da cidade, num monte que brilha ao sol. Ninguém sobe lá sem véu.' }
    ],
    toponimos: {
      prefixos: ['Véu', 'Primo', 'Tâmara', 'Palmeira', 'Porta', 'Caco', 'Areia'],
      sufixos: [' de Qasr', ' Sem Janela', ' de Areia', ' da Juíza', ' do Oásis', ' Velado'],
      nomes: ['Primo de Areia', 'Casa Sem Janela', 'Véu dos Dez Anos', 'Casal dos Velados', 'Palmeira Calada', 'Sítio da Juíza', 'Boca Quebrada', 'Caco Enterrado', 'Porta Única', 'Mão Que Fala', 'Rosto de Casa', 'Tigela Fosca', 'Mel de Tâmara', 'Primo Cem Anos', 'Os Leves', 'Lagoa Coberta', 'Seca do Ano', 'Peso de Água', 'Cesto Trançado', 'Gergelim', 'Rosto Uma Vez', 'Areia até o Pescoço', 'Canto do Oeste', 'Poço Seco de Qasr']
    },
    estrada: [
      'Gente de rosto coberto passa conversando só com as mãos.',
      'Uma aldeia de casas sem janela aparece no vale, cega e quieta.',
      'Um Vazio colhe tâmaras sorrindo, sem saber de quem é o palmeiral.',
      'Cacos de espelho enterrados formam pequenos montes na beira da estrada, com uma pedra em cima.',
      'Ao longe, as Dunas Cantantes soltam um canto baixo quando o vento passa.',
      'Uma carroça da Corrente de Vidro passa com gente calada e sorridente atrás das grades.',
      'Uma família volta do Oásis dos Vazios trazendo um homem de mão dada, como um parente.',
      'Uma lagoa coberta de folhas de palmeira não reflete o céu.',
      'Na serra ao lado de Qasr, um monte de cacos brilha ao sol como fogo.',
      'O cheiro de tâmara assada e de leite morno sai de uma porta.',
      'Um homem está enterrado na areia até o pescoço, na estrada, com um véu sobre a cabeça.'
    ],
    pequenas: [
      'Uma velada pede ao grupo, com gestos, que tire da vista qualquer coisa que brilhe.',
      'Um primo de areia apresenta a família que o acolheu e não sabe dizer o próprio nome de antes.',
      'Uma família tira o véu diante de um Vazio recém-chegado e chora em silêncio.',
      'Um homem da Corrente de Vidro oferece água a uma família em troca do primo de areia deles.',
      'Uma criança de nove anos experimenta o véu que vai ganhar no ano que vem.',
      'A juíza velada manda quebrar a fivela polida do cinto de um viajante do grupo.',
      'Uma família que vendeu um primo não consegue olhar para o outro que ficou.',
      'Um Vazio ensina a uma criança a trançar cesto, e nenhum dos dois sabe de onde vem o saber.',
      'Um velado enterra um caco de espelho achado na estrada e reza baixinho.',
      'Dois vizinhos discutem com as mãos, num silêncio absoluto, e o gesto final faz um deles rir.',
      'Uma mãe dá tâmaras a um primo de areia que nunca tinha provado doce, ou não lembra.'
    ],
    lendas: [
      'Dizem que o tributo de Qasr-Velado chega completo porque, numa noite de cada década, os velados tiram o véu todos ao mesmo tempo diante do monte de cacos, e cada um dá ao vento uma lembrança. Os velados juram que não é verdade, e não tiram o véu para jurar.',
      'Conta-se que o Primo Sem Nome lembrou, no dia em que morreu, quem tinha sido antes do tributo, e que disse em voz alta, e que todos os que ouviram esqueceram no mesmo instante. Os velados guardam a cama dele vazia, à espera de que ele volte para dizer de novo.',
      'Os velados juram que cada caco de espelho guarda um pedaço do rosto de quem se olhou nele, e que, se todos os cacos da Serra dos Cacos fossem juntados, apareceria o rosto de alguém que o Imperador comeu inteiro. Por isso ninguém mexe no monte.'
    ]
  },

  sah_terra_numeros: {
    reg: 'sahrim', n: 'Terra dos Números',
    centro: [0.799, 0.794],
    resumo: 'A Terra dos Números é o sul de Sahrim, na borda das Dunas de Vidro, em volta da Feira dos Nomes, o mercado de lonas onde quem não tem mais nada vende o próprio nome e sai de lá chamado por um número. Metade da gente da comarca já vendeu o nome, e as aldeias são cheias de Sete, de Quarenta e Um, de Doze, que vivem de carregar, cavar e servir os que compraram nomes bons. Ao sul, as Dunas de Vidro guardam um labirinto de reflexos onde muita gente entrou e não saiu, e os numerados são os únicos que entram, porque, dizem, sem nome a gente não se acha lá dentro e por isso não se perde. É a comarca mais pobre do deserto, e a única onde ninguém tem vergonha de dizer o que perdeu.',
    senhor: { n: 'Imran do Poço', titulo: 'leiloeiro de nomes', desc: 'O dono da Feira dos Nomes, que compra nomes baratos dos desesperados e os revende caros aos mercadores, aos escrivães e a quem precisa de um passado limpo. Já teve onze nomes e vendeu todos, e diz que o de agora é o melhor porque é o que ele mesmo inventou.' },
    povo: 'numerados (os da Feira; os de nome os chamam de contados)',
    fala: 'Falam rindo de si mesmos, com o humor seco de quem já perdeu tudo, e se chamam pelos números como se fossem apelidos de família. Chamam o nome vendido de "o que foi para a feira" e quem tem nome comprado de "o emprestado": "Sou o Quarenta e Um, o meu foi para a feira na seca" e "Aquele ali é emprestado, olha como anda devagar."',
    costumes: [
      'Os numerados escolhem o próprio número na saída da feira, e quase todos escolhem o número da idade que tinham quando foram felizes pela última vez.',
      'Quando dois numerados se casam, trocam os números um com o outro na frente da aldeia, e a festa é a mais alegre do deserto, porque é a única coisa que ninguém lhes pode comprar.',
      'Os filhos de numerados recebem um nome de verdade ao nascer, escolhido pela aldeia inteira e guardado em segredo até os sete anos, para que nenhum leiloeiro saiba dele.'
    ],
    prato: { n: 'Sopa de contado', desc: 'Sopa rala de lentilha, cebola e osso, servida em tigelas numeradas nas cozinhas comuns das aldeias, onde cada um come na tigela do seu número. É pouco, é quente e é para todos.' },
    bebida: { n: 'Chá requentado', desc: 'Chá preto feito com as folhas já usadas nas casas de chá dos de nome, revendidas à Feira em sacos, fraco e amargo. Os numerados bebem rindo e dizem que é o chá dos outros, como os nomes.' },
    santo: { n: 'O Número Zero', desc: 'Um numerado que, conta-se, vendeu o nome e se recusou a escolher um número, e entrou no labirinto das Dunas de Vidro para buscar o nome de volta, e não voltou. Os numerados pedem a ele que o nome vendido tenha caído em boa mão.', rito: 'No dia em que alguém vende o nome, os numerados da aldeia o esperam na saída da feira com uma tigela de sopa e o chamam pelo número novo, todos juntos, como se ele tivesse acabado de nascer.' },
    lei: 'Na Terra dos Números, quem usa um nome que vendeu paga o dobro do preço ao comprador, e quem rouba um nome dito em voz alta é vendido no lugar dele. Um numerado não pode ser testemunha, porque não tem nome com que jurar.',
    conflito: 'O leiloeiro de nomes passou a comprar nomes de crianças, adiantando aos pais o preço que elas valerão quando crescerem, e a seca deixou muita família sem escolha. As aldeias numeradas esconderam as crianças nas dunas e juraram não deixar nenhum nome de filho ir para a feira, nem que seja preciso entrar no labirinto.',
    marcos: [
      { n: 'Mar de Vidro', tipo: 'deserto', x: 0.814, y: 0.774, desc: 'A borda das Dunas de Vidro, onde a areia começa a virar espelho e os passos começam a se repetir nas curvas. Os de nome param ali, e só os numerados seguem.' },
      { n: 'Costa Espelhada', tipo: 'costa', x: 0.844, y: 0.831, desc: 'Uma costa ao sul onde o vidro das dunas desce até o mar e a água quebra em reflexos. As ondas parecem repetir o mesmo movimento duas vezes.' },
      { n: 'Vale das Lonas', tipo: 'vale', x: 0.766, y: 0.789, desc: 'O vale onde fica a Feira dos Nomes, coberto de lonas listradas que fazem sombra sobre bancas, filas e balanças. De cima, parece uma colcha de remendos.' },
      { n: 'Pico de Vidro', tipo: 'pico', x: 0.756, y: 0.829, desc: 'Um morro de areia vitrificada ao sul da feira, liso e afiado no topo, que brilha como uma faca ao meio-dia. Os numerados sobem nele para ver o labirinto de cima.' },
      { n: 'Lagoa dos Números', tipo: 'lago', x: 0.811, y: 0.831, desc: 'Uma lagoa pequena e salobra onde as aldeias numeradas buscam água, cercada de estacas pintadas com números. Cada família tem a sua estaca, e cada estaca uma lembrança amarrada.' }
    ],
    toponimos: {
      prefixos: ['Número', 'Lona', 'Tigela', 'Feira', 'Banca', 'Estaca', 'Leilão'],
      sufixos: [' e Um', ' da Feira', ' do Leiloeiro', ' dos Contados', ' de Vidro', ' Emprestado'],
      nomes: ['Quarenta e Um', 'Sete Velho', 'Doze Irmãos', 'Casal dos Contados', 'Lona Listrada', 'Sítio do Leiloeiro', 'Tigela Nove', 'Nome de Segunda Mão', 'Foi para a Feira', 'Número Zero', 'Balança de Nomes', 'Chá dos Outros', 'Estaca Pintada', 'Colcha de Remendos', 'Passo Repetido', 'Idade Feliz', 'Nome Escondido', 'Troca dos Noivos', 'Cozinha Comum', 'Onze Nomes', 'Fila da Seca', 'Vidro Afiado', 'Nome de Criança', 'Duna Que Repete']
    },
    estrada: [
      'Lonas listradas cobrem um vale inteiro, e embaixo delas há filas longas e silenciosas.',
      'Um homem grita o próprio número para um amigo do outro lado da estrada, rindo.',
      'Ao sul, as dunas começam a brilhar como vidro, e os passos parecem ecoar na areia.',
      'Uma mulher de nome comprado passa a cavalo e não responde quando a chamam por ele.',
      'Numa cozinha comum, gente come em tigelas pintadas com números.',
      'Um menino conta nos dedos os números dos vizinhos como quem decora nomes de família.',
      'Estacas pintadas com números cercam uma lagoa pequena, com fitas amarradas.',
      'Um morro de vidro brilha ao meio-dia como uma faca deitada.',
      'Sacos de folha de chá usada são descarregados de uma carroça e vendidos baratos.',
      'Um numerado volta das Dunas de Vidro sozinho, de olhos parados, e não diz o que viu.',
      'O cheiro de lentilha, de lona quente e de suor vem da feira.'
    ],
    pequenas: [
      'O Quarenta e Um se apresenta ao grupo com um sorriso torto e pergunta se eles querem vender alguma coisa.',
      'Um casal de numerados troca os números diante da aldeia, e todos batem tigelas para comemorar.',
      'O leiloeiro de nomes oferece ao grupo um nome bom, com passado limpo, a preço de amigo.',
      'Uma mãe esconde o filho atrás das lonas quando um homem do leiloeiro passa.',
      'Um mercador de nome comprado esquece de atender pelo nome e fica vermelho.',
      'Um velho numerado diz que escolheu o número sete porque foi o último ano em que a mãe o chamou.',
      'Uma aldeia inteira espera na saída da feira com sopa quente por um rapaz que acabou de vender o nome.',
      'Um numerado se oferece para guiar o grupo pelo labirinto de reflexos, cobrando pouco e sorrindo demais.',
      'Duas crianças brincam de feira, vendendo uma à outra nomes inventados.',
      'Um homem procura na feira quem comprou o nome do pai dele, para ao menos ouvi-lo de novo.',
      'Uma velha guarda numa caixa o nome de um filho, escrito num pedaço de lona, e nunca o diz em voz alta.'
    ],
    lendas: [
      'Dizem que há na Feira um nome tão velho que já passou por vinte donos, e que cada dono herda dele um pedaço da vida de todos os anteriores. O vigésimo primeiro, conta-se, vai lembrar de tudo de uma vez e não vai aguentar.',
      'Conta-se que o Número Zero ainda anda pelo labirinto das Dunas de Vidro, procurando o nome que vendeu, e que de vez em quando acha o nome de outro e o traz para fora. Alguns numerados acordaram de manhã sabendo o próprio nome antigo, e não contam a ninguém.',
      'Os numerados juram que os nomes vendidos na Feira não somem: ficam esperando no reflexo das Dunas de Vidro, e quem entra lá sem nome ouve todos eles chamando ao mesmo tempo. Os que voltam dizem que o próprio nome chamava mais baixo que os outros.'
    ]
  },

  /* @fim-parte-4 */
});
