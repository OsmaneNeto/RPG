/* Crônicas de Vaelmor — culturas regionais (parte 1).
   Uma cultura por região de REGIOES (mundo.js): o povo comum, o que come, como enterra, como jura, xinga, canta e castiga.
   Só dados. Partes: culturas.js (cria CULTURAS e CULTURAS_util; Brumafunda, Vale Pútrido, Terra Magra, Durnhal, Aelvarin)
   culturas_2.js (Planície Rubra, Ermo Branco, Sahrim, Cinzal) e culturas_3.js (Marés Cinzentas, Limiar), carregados
   depois deste (tools/ordem.js põe as partes numeradas logo após a primeira).
   Teste: node tools/teste_culturas.js
   Calendário assumido pelas festas: ano de 360 dias, 12 luas de 30 dias, dia 1 = começo da primavera
   (primavera 1-90, verão 91-180, outono 181-270, inverno 271-360). Lua nova nos dias 1, 31, 61...
   Campos extras além do formato combinado: nomes.extra (nomes de outros povos da região). */
'use strict';

const CULTURAS = {
  /* ======================================================================
     BRUMAFUNDA
     ====================================================================== */
  brumafunda: {
    povo: 'brumeiros (a gente da névoa); no Charco dos Juncos, os pequenos juncais',
    resumo: 'Os brumeiros vivem com os pés na lama e a mão no martelo. Desde que a terra de Brumafunda começou a devolver os mortos, enterrar virou o ofício mais honrado e mais bem pago da região, e toda casa tem um balde de pregos atrás da porta. É gente paciente, de voz baixa e humor de cova, que mede a vida em enterros e o tempo em noites de raspar. Desconfiam de quem fala alto, de quem chora com barulho e de quem não sabe bater um prego. No Charco dos Juncos, os halflings riem de tudo isso, pescam os mortos com arpão e vendem os ossos.',
    valores: [
      'Prego bem batido: enterro malfeito é crime contra a vila inteira, porque o morto que levanta não escolhe a casa.',
      'Paciência: quem tem pressa no pântano afunda.',
      'Silêncio: chorar baixo, falar baixo, andar baixo. A névoa carrega a voz, e os mortos escutam.',
      'Cumprir o trato: o que se combina com os vizinhos, com o padre ou com a névoa se cumpre, mesmo quando dói.',
      'Contar os seus: saber quantos dormem em casa, quantos estão na cova e quantos ainda raspam.',
      'Não desperdiçar: mortalha se reaproveita, prego torto se endireita, tábua de caixão rachada vira lenha.',
      'No Charco, rir na cara do pior: halfling que para de rir já está de luto.'
    ],
    tabus: [
      'Enterrar sem pregos. Só as irmãs da Abadia fazem isso, e o povo jura que é por isso que elas nunca dormem.',
      'Dizer o nome de um morto recente antes do oitavo dia: é chamar o morto enquanto ele ainda está decidindo se fica.',
      'Subir ao Moinho dos Corvos depois do pôr do sol.',
      'Sentar em pedra no Brejo Cinzento: quem senta ganha companhia e perde a vontade.',
      'Batizar filho com nome que lembre levantar, acordar ou voltar.',
      'Chorar com barulho numa casa com morto dentro.',
      'Comer enguia em dia de enterro, porque a enguia come o que a água leva.',
      'Deixar janela sem grade, mesmo no verão.',
      'Pisar numa cova sem pedir licença em voz baixa.',
      'Fazer o sinal da bênção do jeito dos padres de fora, de cima para baixo: em Brumafunda o sinal se faz ao contrário, ou chama morto.',
      'Tocar tambor: lembra unha na tampa.'
    ],
    saudacoes: [
      '"Bons pregos." (a saudação de quem passa por um cemitério ou por uma casa de luto)',
      '"Quantos em casa?" E a resposta educada é o número de vivos, nunca o de mortos.',
      '"Dormiu inteiro?" (pergunta-se de manhã; quer dizer: nada raspou?)',
      '"Pé seco." (deseja-se a quem chega do brejo)',
      '"Névoa baixa." (saudação de estrada: tudo calmo por aqui)',
      'No Charco: "Riu hoje?" Quem responde "ainda não" ganha uma piada ali mesmo, de graça.'
    ],
    despedidas: [
      '"Que a terra te segure."',
      '"Vai pela pedra." (pisar sempre nas pedras do vau, nunca na lama)',
      '"Volta contado uma vez só." (que os corvos te contem uma vez e esqueçam)',
      '"Até a outra pá." (despedida de coveiro)',
      'Amarra-se uma volta de linha vermelha no pulso de quem parte; quem amarrou corta com a tesoura de linha quando a pessoa voltar.',
      'No Charco: "Volta rindo."'
    ],
    expressoes: [
      '"Prego e martelo!" (espanto ou alívio)',
      '"Pelos tornozelos da minha avó!" (jura leve, quase palavrão)',
      '"Cova rasa!" (xingamento: gente sem fundo, que não segura nada)',
      '"Raspador." (xingamento: quem incomoda à noite, quem não deixa em paz)',
      '"Sem-lápide." (xingamento pesado: indigente, ninguém, gente que não vai fazer falta)',
      '"Fígado de afogado." (covarde)',
      '"Vai pescar com os pequenos." (vai embora daqui, some)',
      '"Barro na boca." (cala a boca)',
      '"Isso é coisa de oitavo dia." (assunto que ainda não se resolveu)',
      '"Pega!" (o grito para soltar os cães, e também o de quem vê um morto andando)',
      'Falam em frases curtas e terminam as más notícias com um "pois" e um suspiro.',
      'Medem tudo em covas: "três covas para a esquerda", "a duas covas daqui", "velho de cem covas".',
      'No Charco: "Que a enguia te morda!" (praga dita rindo)'
    ],
    proverbios: [
      '"Morto que acorda não usa pá."',
      '"Morto não precisa de fígado."',
      '"Saber não traz ninguém de volta."',
      '"Um corvo esquece; dois corvos contam."',
      '"Prego torto, morto solto."',
      '"Quem enterra com pressa desenterra com medo."',
      '"Trato não precisa de tristeza para ser cumprido."',
      '"Lápide é luxo; prego é obrigação."',
      '"Na lama, todo mundo tem a mesma altura."',
      '"Quem rouba morto fica preso com os mortos."',
      '"O vivo pesa, o morto puxa."',
      '"Choro alto acorda quem dorme mal."',
      '"Ninguém é tão pobre que não tenha um prego."',
      'No Charco: "Peixe grande morde; peixe morto morde mais."'
    ],
    juramentos: [
      '"Juro pela minha mãe, que está ali, três covas para a esquerda." (o morto citado tem de estar enterrado perto: jura-se apontando)',
      '"Por três voltas e uma laçada." (jura de coveiro, com o nó de mortalha feito na frente de quem ouve)',
      '"Que me enterrem sem pregos se eu mentir."',
      '"Pelo poste da praça." (jura de quem aceita ser acorrentado se faltar)',
      '"Cravo, terra e silêncio." (o começo do juramento da guilda dos coveiros; o resto só se grita no escuro do cemitério)',
      'No Charco, jura-se dizendo em voz alta os nomes do pai e da mãe e cuspindo na água: se a água levar o cuspe, a jura vale.'
    ],
    forasteiros: 'Forasteiro em Brumafunda é recebido com cortesia seca e vigiado como morto novo: dão sopa, um canto perto do fogo e uma janela gradeada, e contam quantos chegaram para saber quantos têm de sair. Em Vau-das-Lápides, a primeira pergunta é se o estranho sabe pregar, e a segunda é de que vila ele vem, para saber para onde mandar o corpo. Há aldeias da estrada da turfa onde a acolhida é calorosa demais, e os velhos ensinam que no pântano cama seca de graça é a coisa mais cara que existe.',
    nomes: {
      m: ['Abdão', 'Anacleto', 'Bartolomeu', 'Belmiro', 'Cosme', 'Custódio', 'Damásio', 'Deodato', 'Eusébio', 'Evaristo', 'Fortunato', 'Genésio', 'Honório', 'Inocêncio', 'Jerônimo', 'Macário', 'Narciso', 'Olegário', 'Plácido', 'Quirino', 'Rufino', 'Silvério', 'Teodósio', 'Urbano', 'Venâncio', 'Zebedeu'],
      f: ['Agripina', 'Albertina', 'Amância', 'Brígida', 'Clementina', 'Custódia', 'Doralice', 'Engrácia', 'Eulália', 'Felícia', 'Filomena', 'Generosa', 'Hermínia', 'Idalina', 'Jacinta', 'Leocádia', 'Marcolina', 'Olinda', 'Querubina', 'Rosalina', 'Severina', 'Teodora', 'Umbelina', 'Vicência', 'Zulmira'],
      sobrenomes: ['Lodeiro', 'Turfeiro', 'Pregueiro', 'Covelo', 'Junqueira', 'Brejão', 'Taboal', 'Sapal', 'Lousada', 'Charneca', 'Corvelo', 'Musgueira', 'Salgueiro', 'Enxó', 'Mortalha', 'Ribanceira', 'Lameiro', 'Vaudeiro', 'Cravelho', 'Nevoeiro', 'Atoleiro', 'Campa', 'Lajedo', 'Sepúlveda'],
      extra: {
        povo: 'halflings do Charco dos Juncos (nomes dobrados, de apelido)',
        m: ['Bubo', 'Dico', 'Fifo', 'Gugu', 'Lolo', 'Mumu', 'Pipo', 'Rufi', 'Tito', 'Zezo', 'Bebeto', 'Nonô'],
        f: ['Cacá', 'Didi', 'Fafá', 'Juju', 'Lelê', 'Mimi', 'Nenê', 'Popó', 'Quica', 'Tetê', 'Zizi', 'Bibi'],
        sobrenomes: ['Juncal', 'Arpoeiro', 'Enguieiro', 'Palafita', 'Remanso', 'Taboa', 'Caniço', 'Lodaçal', 'Vazante', 'Anzolinho']
      }
    },
    aparencia: [
      'Unhas pretas de terra que nenhuma água tira, e calos de pá nas duas mãos.',
      'Botas de couro engraxadas com sebo até o joelho, com a barra da calça amarrada com barbante contra a lama.',
      'Um martelo pequeno de cabo curto pendurado no cinto, como outros levam faca.',
      'Um saquinho de pregos no pescoço, que tilinta quando a pessoa anda.',
      'Pele pálida e úmida de quem quase nunca vê o sol inteiro.',
      'Olhos baixos e piscar lento, de quem aprendeu a enxergar na névoa.',
      'Capuz de lã cinzenta encerada, puxado até a sobrancelha.',
      'Uma linha vermelha desbotada no pulso, ainda esperando ser cortada.',
      'Dedos manchados de cal e cheiro de terra revirada no casaco.',
      'Avental de couro de coveiro, rachado nas dobras.',
      'Tosse de pântano, seca e educada, coberta com a mão.',
      'Rosto magro de bochechas fundas e um sorriso que só aparece de lado.',
      'Mortalha velha reaproveitada como xale.',
      'Dentes manchados de fumo de turfa.',
      'Joelhos das calças gastos de tanto ajoelhar em cova.',
      'Cabelo cortado rente atrás da nuca, porque os mortos agarram pelo cabelo.',
      'Uma torquês de coveiro de cabo curto, com as iniciais do dono gravadas a faca.',
      'Halfling do Charco de colar de dentes de peixe, braços cheios de cicatriz de anzol e riso fácil.',
      'Halfling de pés descalços, enormes de tanto andar no lodo, com um arpão de osso maior do que ele.'
    ],
    roupas: 'Lã grossa e couro engraxado, em cinza, pardo e verde de musgo; ninguém usa cor viva, porque cor chama olho na névoa. Os homens usam capuz encerado e avental de couro; as mulheres, saia comprida dobrada na cintura para não arrastar na lama e um xale que muitas vezes já foi mortalha. Os coveiros levam martelo e torquês no cinto, e a torquês de mestre é recebida no dia do juramento da guilda. No Charco, os halflings andam descalços, de colete de pele de enguia e colar de dentes de peixe.',
    arquitetura: 'Casas baixas de pedra escura e turfa, de telhado de junco grosso, com as paredes manchadas de limo até a altura do joelho, que é até onde a névoa sobe. Toda janela tem grade de ferro, e não é por causa de ladrão; as portas abrem para fora, para que um morto não consiga empurrá-las. Casa de pedra lavrada é coisa de rico; os pobres moram em casas de pau a pique sobre pedras, para a água passar por baixo. No Charco dos Juncos, as palafitas se ligam por pontes de corda, e as janelas também têm grade, porque morto também nada.',
    oficios: [
      'Coveiro e mestre coveiro (três por vila grande, sob um coveiro-mor)',
      'Pregueiro, que forja os pregos de tornozelo e cobra por dúzia',
      'Cortador de turfa',
      'Arpoador de mortos (no Charco)',
      'Vendedor de ossos para alquimista',
      'Carpinteiro de caixão, que reforça a tampa com travessas de ferro',
      'Vigia de cova, pago para passar a oitava noite ao lado de um morto novo',
      'Moleiro',
      'Tecelã de mortalha',
      'Pescador de enguia',
      'Barqueiro do vau',
      'Padre de corrente, que acorrenta no poste os mortos que acordam',
      'Cavador de covas por dia (dois cobres a noite)',
      'Contrabandista do Porto dos Ossos'
    ],
    comidas: [
      { n: 'Caldo de enguia', desc: 'Enguia cozida com cebola em panela de ferro, com turfa queimando por baixo, o que dá ao caldo um gosto de fumaça. É o prato de boas-vindas e o prato de velório.' },
      { n: 'Pão de centeio preto', desc: 'Pesado, ácido, assado em forno de turfa. A primeira fatia de cada fornada vai para a escada ou para o batente da porta, para o Contador passar sem contar ninguém.' },
      { n: 'Papa de taboa', desc: 'Raiz de taboa ralada e cozida até virar uma goma cinzenta. Comida de pobre e de fim de inverno.' },
      { n: 'Ovos de garça na cinza', desc: 'Roubados dos ninhos do brejo e assados enterrados na cinza quente. Os brumeiros dizem que ovo é o único enterrado que não volta.' },
      { n: 'Rã frita no sebo', desc: 'Petisco de taverna, vendido em espeto, com sal grosso.' },
      { n: 'Toucinho do oitavo dia', desc: 'Toucinho defumado que a família come em pé ao lado da cova na manhã do oitavo dia, quando o morto não raspou, para mostrar que a casa ainda tem fome.' },
      { n: 'Bolo de lama', desc: 'Bolinho escuro de farinha de castanha e sangue de porco, que as avós fazem no dia de pregar.' },
      { n: 'Peixe de palafita', desc: 'No Charco, peixe aberto e seco no sol fraco das varandas, mastigado o dia inteiro como fumo.' }
    ],
    bebidas: [
      { n: 'Sidra quente', desc: 'De maçã azeda dos pomares de beira de cemitério, servida fervendo com mel. Diz-se que maçã que cresce perto de morto adoça mais. Na estrada da turfa, quem é de fora aprende a cheirar antes de beber.' },
      { n: 'Aguardente de turfa', desc: 'Destilada em alambique de cobre e envelhecida em barril enterrado. Tem gosto de fumaça e de terra molhada. Os coveiros bebem um gole antes de cada cova e despejam outro na terra.' },
      { n: 'Chá de musgo', desc: 'Amargo e verde, bom para a tosse de pântano. É o que se toma na oitava noite, para ficar acordado ao lado da cova.' },
      { n: 'Cerveja rala de cevada', desc: 'Fraca, turva, barata. É o que se bebe no Caixão Sorridente quando o dinheiro não deu para a aguardente.' },
      { n: 'Leite de cabra com sal', desc: 'Dado às crianças que acordam de pesadelo de unha raspando.' }
    ],
    fe: {
      n: 'O Prego e a Prece (a fé de cova)',
      desc: 'Os brumeiros rezam na igreja que estiver mais perto, mas acreditam mesmo é no prego. A fé da região é prática: o padre é quem vem com o martelo, a reza é o que se diz enquanto se bate, e santo é quem enterra bem. Muita gente acha que a Morte ficou distraída, ou velha, ou ofendida com alguma coisa, e que cabe aos vivos fazer o serviço dela com as próprias mãos até ela voltar. Na Abadia, as irmãs da Morte Una dizem que a morte ainda pode ser boa e inteira para quem morre direito, e o povo, que as chama de hereges em voz alta, manda os seus moribundos para lá em voz baixa.',
      ritos: [
        'O sinal ao contrário: tocar o queixo, depois a testa, depois cuspir de lado, para afastar morto.',
        'A oitava noite: alguém da família vela a cova do morto novo até o amanhecer do oitavo dia, que é quando os mortos costumam raspar. Se nada raspar, come-se toucinho em pé ao lado da cova.',
        'A batida dos três pregos: o mais velho da casa crava o primeiro prego, o mais novo crava o último, e todos dizem juntos "fica".',
        'A linha vermelha: uma volta de linha no pulso de quem parte, cortada pela mesma mão quando a pessoa voltar.',
        'A fatia do Contador: a primeira fatia do pão de centeio fica na escada ou na porta, para os corvos não contarem a casa.',
        'O nome dito três vezes: só na Abadia, para os que morrem com as irmãs, enterrados de frente para o céu e sem pregos; em Vau, isso é coisa de herege.'
      ]
    },
    mortos: 'Em Brumafunda o morto é enterrado de bruços, para que, se acordar, cave para baixo, com pregos cravados nos tornozelos e a mortalha amarrada com três voltas e uma laçada. A família vela a cova até o oitavo dia, que é quando os mortos costumam raspar a tampa; o que acorda assim mesmo é arrastado até o poste de ferro da praça e acorrentado até o padre chegar com o martelo. Lápide de pedra é luxo de rico: o povo marca a cova com uma cruz torta e o número de pregos usados, para o próximo coveiro saber quanto aquele morto custou a segurar. Os indigentes vão para o Campo dos Sem-Lápide, em valas sem nome, e ninguém passa por lá depois de escurecer.',
    leis: [
      'Quem rouba morto fica preso com os mortos: acorrentado ao poste de ferro da praça, ao lado dos que acordaram.',
      'Coveiro que enterra mal paga o estrago que o morto fizer, e o padre pode expulsá-lo da guilda e da vila.',
      'Toda casa é obrigada a ter grade nas janelas e pregos guardados; quem é pego sem paga multa à vila.',
      'Quem vê um morto andando e não grita "pega" responde pelo que o morto fizer.',
      'Ninguém mexe em cova alheia sem um coveiro presente.',
      'Vender morto da vila para fora é crime; osso de morto pescado no brejo é de quem pescou, e se vende com nota.',
      'Na Encruzilhada da Forca vale a lei da estrada, mais velha que os quatro impérios: quem é pego na estrada é julgado pelos primeiros de fora que chegam, e quem se recusa a julgar passa a vez ao próximo que passar.',
      'No Charco, a lei é curta: quem afoga é afogado.',
      'Crime grave sem culpado em três dias: a turba escolhe um. Ninguém chama isso de lei, e todo mundo cumpre.'
    ],
    castigo: {
      furto: 'Uma noite acorrentado ao poste de ferro da praça, ao lado dos mortos que acordaram, e a devolução em dobro do que foi levado. O povo passa, cospe e conta em voz alta quantos pregos o ladrão vai precisar.',
      furtoGrave: 'Roubo de cova, de morto ou de casa de luto: o ladrão fica no poste "até a Morte querer ele, ou até a gente cansar de esperar", e quando morre e se mexe, o padre vem pregar.',
      pena: 'tronco',
      multa: 2
    },
    musica: 'A música de Brumafunda é baixa e lenta, cantada quase de boca fechada, para a névoa não levar a voz longe. Os coveiros cantam no ritmo da pá, marcando o tempo com o martelo nos pregos, e as mulheres cantam no tear cantigas de contar, em que cada verso tira um nome da lista. Ninguém toca tambor, que lembra unha na tampa; o instrumento da região é a rabeca de crina, tocada nos velórios, e no Charco o apito de osso dos halflings faz as vezes de risada quando ninguém tem fôlego para rir.',
    cancoes: [
      { n: 'A Canção da Pá', versos: ['Uma pá para a terra, duas para o chão,', 'três pregos no pé, que é para não ir não.', 'Dorme de bruços, compadre, dorme e não vem,', 'que a casa é pequena e não cabe mais ninguém.'] },
      { n: 'Conta dos Corvos (cantiga de tear)', versos: ['Um corvo no moinho, ninguém vai contar,', 'dois corvos no moinho, alguém vai faltar.', 'Põe pão na escada, menina, de centeio e de sal,', 'que o Contador passa e não te faz mal.'] },
      { n: 'Arpão do Charco (canção de halfling)', versos: ['Lá vem o morto nadando de costas,', 'vem buscar a enguia, vem pagar as apostas.', 'Arpão de osso, risada de osso,', 'vendo o teu fêmur e compro um almoço.'] },
      { n: 'Refrão do Hino de Enterro (o único pedaço que todo mundo sabe)', versos: ['Fica, fica, que a noite é comprida,', 'fica, fica, que já foi a vida.'] }
    ],
    festas: [
      { id: 'brumafunda_pregos', n: 'Dia dos Pregos Novos', dia: 20, dur: 1, desc: 'No começo da primavera, quando o degelo amolece a terra e as covas velhas afundam.', costume: 'A vila inteira revisa os túmulos e troca os pregos enferrujados. Cada família leva um balde ao cemitério, um coveiro bate os pregos novos ao som da Canção da Pá, e quem não tem morto ajuda quem tem. À noite, sidra quente na praça.', precos: 10, perigo: -1 },
      { id: 'brumafunda_enchente', n: 'Riso da Enchente', dia: 60, dur: 1, desc: 'No Charco dos Juncos, quando o rio sobe e os mortos do brejo vêm boiando até as palafitas.', costume: 'Os halflings competem para ver quem arpoa mais mortos, contam uma piada a cada arpoada e vendem os ossos na mesma tarde para os alquimistas do Porto dos Ossos.', precos: -15, perigo: 1 },
      { id: 'brumafunda_centeio', n: 'Feira do Pão de Centeio', dia: 135, dur: 2, desc: 'No meio do verão, quando os corvos fazem ninho nas pás do moinho.', costume: 'Assa-se pão de centeio em todas as casas, e uma fatia fica em cada degrau, cada batente e cada cruz. O menino que passa o dia inteiro sem ser visto pelos corvos ganha um prego de prata.', precos: -10, perigo: 0 },
      { id: 'brumafunda_oitava', n: 'A Oitava Noite Comprida', dia: 265, dur: 1, desc: 'Uma noite do fim do outono em que, dizem, todos os mortos do ano tentam raspar ao mesmo tempo.', costume: 'Ninguém dorme. As famílias velam as covas com lanternas tapadas, e os vizinhos batem nas grades das janelas uns dos outros de hora em hora, para saber quem ainda responde.', precos: 0, perigo: 2 }
    ],
    moeda: {
      po: 'caixão (é o que se paga por um bom)',
      pp: 'pá',
      pc: 'prego',
      nota: 'Em Brumafunda tudo se mede em enterros: o coveiro cobra três peças por cova, e o povo diz "isso vale um coveiro" em vez de dizer o preço. Moeda de qualquer império serve, mas a de Ferro é mordida antes de aceita. Muita coisa se paga em pregos, em turfa ou em noites de vigia de cova, e no Charco paga-se com um prato de enguia e com o nome dos pais dito em voz alta.'
    },
    estrada: [
      'Uma fileira de cruzes tortas acompanha a estrada por meia légua, cada uma com um número riscado a faca: quantos pregos o morto levou.',
      'A névoa sobe até os joelhos e apaga o caminho; só as pedras do vau, caiadas de branco, mostram onde pisar.',
      'Um menino passa correndo com um balde de pregos e não olha para ninguém.',
      'Numa curva, um poste de ferro sem ninguém acorrentado. As correntes ainda balançam.',
      'Duas mulheres lavam mortalha num riacho e torcem o linho em silêncio, devagar, como quem torce um pescoço.',
      'Corvos pousam em fila num galho seco. Um deles grita, e um velho na beira da estrada faz o sinal ao contrário e cospe de lado.',
      'Uma carroça de turfa atolada até o eixo. O dono pede ajuda sem tirar o chapéu e agradece sem olhar nos olhos.',
      'Ao lado do caminho, uma cova aberta e vazia, com os pregos ainda no fundo. Ninguém que passa comenta.',
      'Um nicho de pedra com uma fatia de pão de centeio mofada dentro. Alguém deixou outra, fresca, ao lado.',
      'O cheiro de turfa queimando vem de uma aldeia que não aparece.',
      'Um coveiro de avental passa assobiando a Canção da Pá e cumprimenta: "Bons pregos."',
      'Uma garça levanta voo do brejo, e o barulho das asas faz todo mundo levar a mão ao cinto.',
      'Uma tábua pregada num tronco, com letras quase apagadas: "QUEM DORME NA ESTRADA ACORDA". Alguém riscou o "ACORDA" e escreveu por cima "NÃO".',
      'Três pessoas carregam um caixão reforçado com travessas de ferro. A tampa está pregada por fora.',
      'Na beira de um charco, um halfling sentado numa jangada espera com o arpão no colo, rindo sozinho de alguma coisa.',
      'Um sapo morto boia de barriga para cima, e o silêncio em volta é tão grande que se ouve a água escorrer das botas.',
      'Uma cerca de estacas protege uma horta pequena. As pontas das estacas estão viradas para dentro, como se o perigo morasse ali.',
      'Uma velha passa com uma linha vermelha em cada pulso. Ainda espera dois voltarem.',
      'Chuva fina e morna. As botas afundam até o tornozelo, e cada passo faz um barulho de beijo na lama.',
      'Um marco de pedra com a inscrição gasta "VAU". Embaixo, com outra letra, alguém gravou "E LÁPIDES".',
      'Um pregueiro vende pregos à beira da estrada, de dúzia em dúzia, numa mesa coberta de lona, e grita os preços baixinho.',
      'Mosquitos sobem da água parada em nuvens tão grossas que fazem sombra.',
      'Uma casa abandonada, de porta aberta para fora e grades arrancadas das janelas. Arrancadas por dentro.',
      'Dois homens discutem, em voz baixa e com muita seriedade, quantos pregos um sogro merece.',
      'O caminho passa entre dois salgueiros enormes, com tiras de mortalha amarradas em todos os galhos.',
      'Um cão magro segue os viajantes por um tempo, para, rosna para a névoa à esquerda e vai embora.',
      'Num barranco desmoronado, raízes expostas seguram ossos antigos como dedos segurando moedas.',
      'Uma menina amarra a saia na cintura e atravessa o vau pulando de lápide em lápide, contando em voz alta.',
      'A estrada sobe um pouco e, por um instante, a névoa fica para baixo, como um lago branco. Lá no fundo, toca o sino de uma capela que ninguém vê.',
      'Um homem dorme encostado numa cruz, com o martelo na mão: vigia de cova que não aguentou a oitava noite.',
      'Restos de uma fogueira de junco e, ao lado, um par de pregos tortos endireitados com cuidado.',
      'Um corvo acompanha o grupo de galho em galho, sempre sozinho. Um brumeiro diria que é bom sinal: corvo sozinho esquece.'
    ],
    noite: [
      'A névoa fecha em volta da fogueira como uma parede de lã molhada. Do outro lado, alguma coisa respira devagar.',
      'Lá pela meia-noite, um barulho de unha em madeira, fundo, debaixo da terra. Para. Depois volta.',
      'Os sapos param de cantar todos ao mesmo tempo, e o silêncio fica pior do que o barulho.',
      'O fogo de turfa dá pouca chama e muita fumaça, e a fumaça cheira a terra queimada.',
      'Um vulto de pé na névoa, imóvel, da altura de um homem. Ao amanhecer, é só um tronco. Ou já não está lá.',
      'Alguém, longe, bate três pregos. Depois uma voz diz "fica", baixinho, e a noite obedece.',
      'Os corvos se mexem nas árvores a noite toda, como se contassem e recontassem.',
      'O chão do acampamento afunda um pouco a cada hora; de manhã, as mochilas estão molhadas por baixo.',
      'Uma luz verde e fraca anda sobre o brejo, para, e volta pelo mesmo caminho.',
      'O vento traz o som de uma rabeca de velório, de alguma aldeia escondida na névoa.',
      'A lama em volta da fogueira guarda pegadas que ninguém do grupo fez, de pés descalços e virados para dentro.',
      'A vigia da madrugada é a pior: o frio sobe pela bota, a névoa sobe pelo frio, e a vontade de sentar numa pedra sobe junto.',
      'Um pássaro noturno imita, mal, uma risada de criança. Ou é um halfling, longe. Melhor não ir ver.',
      'Quando o fogo baixa, a névoa entra no círculo e apaga a cor das mantas, das mãos, dos rostos.',
      'Pouco antes do amanhecer, tudo fica tão quieto que se ouve uma gota cair de uma folha, longe.',
      'Uma mão sai da lama a dez passos, abre os dedos devagar e afunda de novo, sem pressa.'
    ],
    estalagem: [
      'O taverneiro serve a sidra e, antes de entregar a caneca, conta os fregueses com o dedo. Conta de novo cada vez que alguém sai.',
      'Na parede, uma tábua com os nomes dos mortos do mês e, ao lado de cada um, um risco para cada noite que raspou.',
      'Dois coveiros apostam quantos pregos o defunto da manhã vai precisar. O que perde paga a aguardente e despeja um gole no chão.',
      'Alguém começa a chorar num canto. Em menos de um minuto abafa o choro na manga, e ninguém olha.',
      'A grade da janela faz uma sombra de tabuleiro em cima da mesa, e as crianças jogam pedrinhas nos quadrados.',
      'O caldo de enguia chega fumegando, com uma cabeça de enguia boiando de boca aberta: sinal de respeito com o hóspede.',
      'Um velho jura pela mãe, "que está ali, três covas para a esquerda", e aponta pela janela. Ela está mesmo.',
      'Na Rã Afogada, um halfling sobe na mesa e conta a piada do morto que pediu troco. Todo mundo já sabe, e todo mundo ri.',
      'No Gancho e a Costela, os marujos falam baixo das ilhas e alto de peixe, e o dono finge que só ouve o peixe.',
      'De vez em quando o chão range sob as mesas, e o dono bate o pé três vezes até parar.',
      'A taverneira guarda atrás do balcão um martelo de pregar e uma corrente com cadeado, "para o caso de algum freguês morrer bêbado".',
      'Um mascate oferece linha vermelha "da boa, que não desbota", e vende mais do que a taverna vende cerveja.',
      'Quando a porta abre e a névoa entra, a sala inteira se cala até ver se quem entrou respira.',
      'O cardápio tem duas coisas: o que tem e o que acabou. A taverneira diz as duas com a mesma cara.',
      'Um vigia de cova chega de manhã, pede toucinho e come em pé. Ninguém pergunta nada: se está comendo em pé, o morto ficou.',
      'O padre entra, pede um copo, bebe de um gole e vai embora com o martelo. Alguém conta baixinho: "segunda vez hoje".'
    ],
    lendas: [
      'O Contador do Moinho: no Moinho dos Corvos há um livro que escreve sozinho o nome de quem vai morrer, sete dias antes. Os ricos de casa de pedra, dizem, pagam para trocar o nome deles pelo de outro, e quem fala do moinho em voz alta costuma aparecer no livro.',
      'O Pastor da Névoa: um homem de cajado de junco e cincerro sem badalo conduz os mortos pelo brejo como ovelhas. Dizem que procura alguém que diga o nome dele.',
      'O Menino Cinzento: no Brejo Cinzento, um menino sem cor senta ao lado de quem para numa pedra. Ele não faz nada. Só fica. E a pessoa nunca mais quer levantar.',
      'A Noiva de Três Pregos: uma moça enterrada no dia do casamento acordou e arrancou os pregos com os próprios dentes. Desde então, em Vau, as noivas usam três pregos no cabelo em vez de flores.',
      'A Capela Afundada: debaixo do Campo dos Sem-Lápide há uma capela que afundou no barro com o padre e a missa dentro. Nas noites de enchente ainda se ouve o sermão, e é sempre sobre paciência.',
      'O Prego Primeiro: o primeiro prego de tornozelo foi batido por uma viúva que não tinha martelo e usou uma pedra. A pedra está até hoje no altar da igreja de Vau, e o padre a beija antes de cada enterro.',
      'A Enguia do Fundo: os juncais juram que no fundo do brejo vive uma enguia do tamanho de um barco que só come mortos, e que é por isso que a água do Charco é mais limpa que a de Vau.',
      'A Que Parou de Vir: há quem diga que antigamente os mortos ficavam quietos porque alguém vinha buscá-los, e que essa pessoa um dia parou de vir. Os coveiros discutem até hoje se ela morreu, se cansou ou se ainda está a caminho.'
    ],
    pequenas: [
      'Em Vau-das-Lápides, as noivas usam três pregos no cabelo em vez de flores.',
      'Uma mãe ensina o filho a pregar tornozelo em galinha morta, porque é assim que se aprende.',
      'O padre de uma aldeia acorrenta no poste um morto que acordou e, enquanto espera o martelo, conversa com ele sobre o tempo.',
      'Um coveiro recusa pagamento por um enterro de criança e aceita só um copo de sidra.',
      'Na porta de uma casa de luto, um balde de pregos virado de boca para baixo: o morto ficou, pode bater.',
      'Na porta de outra casa, o balde está de boca para cima: ainda é cedo, e é melhor não bater.',
      'Duas vizinhas brigam por causa de uma cova que afundou para o lado errado e invadiu o terreno da outra.',
      'Um halfling do Charco vende na feira de Vau um fêmur polido com etiqueta: "de um que nadou bem".',
      'Um velho coveiro tem tanto calo nas mãos que não sente o martelo quando erra o prego e acerta o dedo.',
      'As crianças brincam de enterro: uma deita de bruços, as outras batem pregos de pau nos tornozelos dela e gritam "fica!".',
      'Uma viúva recebe o vizinho para jantar e põe na mesa um prato a mais, virado para baixo.',
      'O ferreiro da vila cobra caro por grade e barato por prego, porque grade se compra uma vez e prego se compra a vida inteira.',
      'Um homem conta, sem nenhum orgulho, que já enterrou o pai três vezes.',
      'Um mascate de fora tenta vender tambor na feira e é posto para correr a pedradas.',
      'Uma moça treina chorar sem barulho, de rosto na almofada, porque a avó está morrendo e vai ter velório.',
      'No Charco, um halfling de luto passa o dia sério, e os vizinhos fazem fila para tentar fazê-lo rir, porque luto demais também chama morto.',
      'Um menino recolhe os pregos tortos do cemitério e endireita cada um com uma pedra, para vender ao pregueiro.',
      'Uma mãe carrega sozinha um caixão pequeno debaixo do braço até a igreja; ninguém se oferece, porque o costume é deixar a mãe carregar.',
      'Na Encruzilhada, uma velha sentada no degrau da forca conta as horas nos dedos e pergunta a cada viajante se ele já julgou alguém hoje.',
      'O sineiro da igreja tem um serviço a mais: contar os corvos do moinho de manhã e gritar o número para a praça.'
    ]
  },

  /* ======================================================================
     VALE PÚTRIDO
     ====================================================================== */
  vale_putrido: {
    povo: 'valeiros (os do Vale; os de fora os chamam de "os de unha")',
    resumo: 'O Vale Pútrido vive debaixo da febre-negra e do cordão de Ferro, e o seu povo aprendeu a ter medo das próprias mãos. A febre começa nas unhas, que escurecem da raiz para a ponta, e por isso os valeiros se cumprimentam mostrando as unhas, conversam a um braço de distância e lavam tudo com vinagre. Fervem a água, queimam os panos, contam os doentes e desconfiam de qualquer cheiro doce. Metade do Vale compra bênção na capela; a outra metade ferve água e reza baixinho para que a primeira metade não descubra.',
    valores: [
      'Limpeza acima de tudo: água fervida, vinagre nas mãos, panos queimados.',
      'Distância como cortesia: chegar perto demais de alguém é insulto, ou declaração de amor.',
      'Contar os doentes: saber quem tosse, onde e desde quando.',
      'Paciência de quarentena: esperar quarenta dias não é sofrimento, é educação.',
      'Ordem, a de Ferro, imposta e depois aceita: morrer na fila, sem incomodar ninguém.',
      'Trabalho miúdo: a cura que existe é ferver, lavar e esperar, e quem tem preguiça mata.',
      'Desconfiança do que é doce, do que é bonito e do que é de graça.'
    ],
    tabus: [
      'Assar bolo, ou qualquer doce: cheiro de bolo no Vale é cheiro de febre chegando.',
      'Tocar a mão de alguém sem que ele tenha mostrado as unhas primeiro.',
      'Beber água do rio sem ferver, mesmo morrendo de sede.',
      'Tossir sem levar à boca o pano de vinagre.',
      'Esconder doente da contagem: quem esconde é cúmplice da febre.',
      'Guardar as unhas de um morto: as unhas pretas se queimam à parte, longe do corpo, para a febre não achar o caminho de volta.',
      'Comer peixe do rio verde sem defumar até virar couro.',
      'Dormir com os pés virados para a vala comum.',
      'Dividir caneca, colher ou toalha, mesmo com o próprio filho.'
    ],
    saudacoes: [
      'Mostrar as unhas: mãos estendidas, palmas para baixo, dedos abertos. A outra pessoa responde do mesmo jeito, e só depois se fala.',
      '"Unhas limpas." (dito ao mostrar as mãos)',
      '"Ferveu hoje?" (o bom-dia; responde-se "duas vezes")',
      '"De longe, com respeito." (saudação a quem vem de fora)',
      '"Quantos tossem?" (o jeito do Vale de perguntar como vai a família)'
    ],
    despedidas: [
      '"Que a febre te esqueça."',
      '"Ferve tudo."',
      '"Até a quarentena acabar." (até um dia, sem prazo)',
      '"Vai pelo vento de cima." (pelo lado de onde vem o vento, longe do cheiro das Fossas)',
      'Molhar a ponta dos dedos no vinagre e tocar a própria testa, sem tocar o outro.'
    ],
    expressoes: [
      '"Unha preta!" (espanto, desgraça)',
      '"Até o pescoço." (situação perdida: febre que passou do pescoço não tem cura)',
      '"Vai pra cal!" (xingamento: morre e some)',
      '"Beato." (xingamento: quem vive de joelhos e de dívida)',
      '"Abençoado." (xingamento irônico: rico que comprou saúde)',
      '"Bolo doce." (gente falsa, de cheiro bom e recheio podre)',
      '"Tosse de capela." (doença de rico, que se resolve pagando)',
      '"Esse aí já tem atestado." (de quem foge de responsabilidade)',
      '"Meu vinagre!" (exclamação de mulher velha, de susto ou de raiva)',
      '"Cal nele." (deixa para lá, enterra o assunto)',
      'Falam devagar e com o rosto meio virado, por educação, para o hálito não ir direto no outro.',
      'Usam "seis em dez" e "dois em dez" para tudo: chance, preço, confiança, casamento.'
    ],
    proverbios: [
      '"Não é milagre. É só não ter preguiça."',
      '"Água fervida não reza, mas cura."',
      '"Quem vende morto não pergunta preço na frente da fila."',
      '"Sempre tem alguém que sobrevive."',
      '"Bênção sem fervura é sopa sem fogo."',
      '"Cal cobre, mas não cala."',
      '"A febre tosse em todos os sotaques."',
      '"Unha conta o que a boca esconde."',
      '"No Lazareto se paga duas vezes: para entrar e para sair."',
      '"Ordem não é justiça, mas é o que tem."',
      '"Vinagre no pano, reza no céu, e cada um no seu canto."',
      '"Gente que pesca sabe esperar."'
    ],
    juramentos: [
      '"Juro pelas minhas unhas." (e mostra as mãos; se estiverem limpas, a jura vale)',
      '"Que me joguem na cal se eu mentir."',
      '"Pela água fervida." (jura dos fervedores, os que seguem o jeito das curandeiras)',
      '"Pela bênção que eu paguei." (jura dos abençoados, que os outros acham ridícula)',
      '"Pelo último atestado." (jura solene: o atestado é a coisa mais cara e mais sagrada do Vale)'
    ],
    forasteiros: 'Estranho no Vale é tratado como doente até provar o contrário: mostra as unhas na entrada de cada aldeia e passa a primeira noite num barraco separado, longe das casas. Ninguém aperta a mão de forasteiro, e a comida lhe é passada na ponta de uma vara comprida. Quem trouxer vinagre, sabão ou notícia de quarentena faz amigos depressa; quem chegar cheirando a doce é seguido até sair.',
    nomes: {
      m: ['Alcides', 'Anísio', 'Benício', 'Cândido', 'Celso', 'Dâmaso', 'Egídio', 'Fulgêncio', 'Geraldo', 'Hilário', 'Isidro', 'Joel', 'Lucílio', 'Martim', 'Nicásio', 'Osório', 'Policarpo', 'Raimundo', 'Sabino', 'Tibúrcio', 'Ulisses', 'Valdo', 'Xisto', 'Zeno'],
      f: ['Aldina', 'Arminda', 'Brites', 'Cecília', 'Celina', 'Delfina', 'Dulce', 'Elvira', 'Ernestina', 'Fausta', 'Inês', 'Ivone', 'Judite', 'Laudelina', 'Leonídia', 'Mafalda', 'Neusa', 'Olímpia', 'Palmira', 'Ramira', 'Salomé', 'Tarsila', 'Vitalina', 'Zilda'],
      sobrenomes: ['Gris', 'Rasco', 'Bica', 'Estacal', 'Ribas', 'Varela', 'Valado', 'Margem', 'Lodão', 'Bastos', 'Salgado', 'Moura', 'Coutinho', 'Tinoco', 'Vinagreiro', 'das Tinas', 'da Capela', 'Fervedor', 'Caleiro', 'Ponte-Negra', 'Ribeira', 'Varjão', 'Quarentão', 'Junqueiro']
    },
    aparencia: [
      'Unhas cortadas rentes e esfregadas até sangrar, sempre à mostra.',
      'Um pano de vinagre amarrado no pescoço, pronto para subir até o nariz.',
      'Mãos rachadas e vermelhas de tanto vinagre e sabão de cinza.',
      'Cicatriz de febre no pescoço, uma mancha escura em forma de colar: sobreviveu.',
      'Olhos sempre lacrimejando do vapor das panelas de ferver.',
      'Cheiro de vinagre, de alho e de fumaça de defumador, que fica na roupa por dias.',
      'Cabelo raspado, em homens e mulheres, porque piolho leva febre.',
      'Luvas de couro fino nas mãos de quem tem dinheiro; tiras de pano nas de quem não tem.',
      'Rosto cansado de quem dorme pouco e conta muito.',
      'Um saquinho de cal pendurado no cinto, para jogar onde alguém tossiu.',
      'Lábios rachados e dentes escurecidos de chá de casca de salgueiro.',
      'Uma fita na manga: verde para quem já sobreviveu à febre, preta para quem tem doente em casa.',
      'Postura encolhida, cotovelos colados ao corpo, para não esbarrar em ninguém.',
      'Botas altas de pescador mesmo longe do rio, porque o chão do Vale é molhado de muita coisa.',
      'Pontas dos dedos escuras, escondidas nas mangas, que o dono jura que é tinta.',
      'Beato de porrete na mão, joelhos em carne viva e roupa da capela grande demais.',
      'Carregador de argola de ferro no pescoço, cinzento de cal da cabeça aos pés.'
    ],
    roupas: 'Roupa justa, sem franja nem renda, de linho grosso que aguenta ser fervido toda semana; nada de lã, que guarda o mal. As cores são as do que já foi fervido muitas vezes: cinza, cru, um verde desbotado. Todo mundo usa pano de vinagre no pescoço e luvas ou tiras nas mãos, e quem já sobreviveu à febre leva uma fita verde na manga, que dá direito a cuidar dos doentes sem que os outros reclamem. Os abençoados da Rua da Capela usam capa boa, que não se pode ferver, e isso é motivo de piada na Rua das Tinas.',
    arquitetura: 'Casas sobre estacas à beira do rio verde, com varanda de redes e um galpão de defumar nos fundos; nas cidades, barracos de lona e tábua que se desmontam e se queimam quando alguém morre dentro. Toda casa tem na porta um tacho grande de ferver água, sempre fumegando, e um quarto separado com uma porta só, o quarto de doente. As paredes são caiadas por dentro e por fora, e a cal se refaz a cada estação. O Lazareto da Ponte Negra é cercado de estacas pontudas, e as ruas têm o nome do que se faz nelas.',
    oficios: [
      'Fervedor de água, que mantém o tacho de uma rua inteira',
      'Caleiro, que queima pedra e vende cal',
      'Carregador de mortos para as Fossas (quase sempre condenado de Ferro)',
      'Curandeira de ervas',
      'Boticário',
      'Escrivão de atestado',
      'Pescador de rio e defumador',
      'Lavadeira de pano de doente',
      'Vigia de quarentena',
      'Contador de doentes, que passa de casa em casa anotando quem tosse',
      'Beato, servo da capela por dívida de bênção',
      'Vendedor de vinagre',
      'Queimador de barracos',
      'Coveiro de vala comum'
    ],
    comidas: [
      { n: 'Peixe defumado até o couro', desc: 'O peixe do rio verde só se come defumado por três dias, até ficar duro como sola. Mastiga-se em lascas, devagar, e o gosto é de fumaça e de lama.' },
      { n: 'Conserva de vinagre', desc: 'Cebola, nabo, ovo cozido e o que mais houver, tudo afogado em vinagre forte. O Vale inteiro tem gosto de conserva.' },
      { n: 'Sopa de alho cru', desc: 'Água fervida, alho esmagado e pão velho. Dizem que espanta a febre; com certeza espanta as visitas.' },
      { n: 'Pão de cal', desc: 'Pão assado em forno caiado, com uma crosta branca e amarga que se raspa antes de comer. Os pobres comem a crosta.' },
      { n: 'Rã no espeto', desc: 'Pega nos juncos de Ribeira Verde e assada até estalar. Comida de menino.' },
      { n: 'Papa de cevada com sal', desc: 'A comida do Lazareto, servida em tigela de barro cru que se quebra depois de usada.' },
      { n: 'Enguia em salmoura', desc: 'Trazida de Brumafunda pelos contrabandistas, cara e disputada, comida em dia de atestado.' },
      { n: 'Ovo cozido duas vezes', desc: 'Cozido, descascado e cozido de novo, porque uma fervura só não basta para ninguém no Vale.' }
    ],
    bebidas: [
      { n: 'Água de vinagre', desc: 'Água fervida com um dedo de vinagre. É o que se bebe o dia inteiro, morna, numa caneca que ninguém divide.' },
      { n: 'Chá de casca de salgueiro', desc: 'Amargo de fazer a língua sumir. Baixa a febre e deixa os dentes escuros.' },
      { n: 'Cerveja do Último Gole', desc: 'Cerveja escura e grossa, fermentada dentro do Lazareto, que se bebe "porque pode ser a última".' },
      { n: 'Aguardente de junco', desc: 'Destilada em segredo nas casas de Ribeira Verde, forte o bastante para lavar ferida. Muita gente bebe antes de lavar.' },
      { n: 'Leite fervido com mel', desc: 'Bebida de criança doente e de rico, porque mel é caro e ninguém quer ver o doce perto de casa.' }
    ],
    fe: {
      n: 'A Bênção e a Fervura',
      desc: 'A igreja de Ferro ensina no Vale que a febre é castigo e vende bênção de saúde a quem pode pagar; os seus fiéis, os abençoados, rezam alto e enterram depressa. Contra ela cresceu uma fé sem padre, a dos fervedores, que não tem altar nem santo: tem tacho, vinagre e uma lista de gestos repetidos como reza. Os fervedores dizem que a febre não é castigo de ninguém, é só sujeira com fome, e os abençoados respondem que é exatamente isso que um castigado diria. Os dois lados concordam numa coisa só: há uma senhora que anda pelo Vale com cheiro de bolo, e ninguém deve abrir a porta para ela.',
      ritos: [
        'A fervura da manhã: antes do sol, a dona da casa ferve a primeira água do dia e diz o nome de cada pessoa da casa enquanto a água borbulha.',
        'A contagem: uma vez por semana alguém da rua passa de porta em porta, e cada casa mostra pela janela as unhas de todos os que moram nela.',
        'A queima das unhas: quando alguém morre de febre, as unhas pretas são arrancadas e queimadas à parte, num caco de telha, longe do corpo.',
        'A bênção de saúde: na capela, o padre unge a testa do fiel e recebe a oferta; quem não pode pagar ajoelha e serve como beato até pagar.',
        'O canto da mais velha: em Ribeira Verde, a anciã canta a noite inteira para os que ficaram, sentada na porta do quarto de doente.',
        'A caiação: a cada estação, a família inteira caia a casa por dentro e por fora, cantando, e queima as esteiras velhas no meio da rua.'
      ]
    },
    mortos: 'Quem morre de febre levanta, então no Vale o morto não espera: antes de esfriar, as unhas pretas são arrancadas e queimadas à parte, o corpo é enrolado em pano de vinagre e vai para a vala comum, coberto de cal. Nas cidades, os carregadores levam os mortos acorrentados de dois em dois até as Fossas, e as famílias se despedem da porta, sem acompanhar. O barraco onde alguém morreu é queimado inteiro, com as esteiras e as roupas. Os valeiros não fazem túmulos nem marcas; quem quer lembrar de um morto planta um pé de alho no lugar onde ele dormia.',
    leis: [
      'Ninguém sai do Lazareto sem atestado de saúde, assinado pela capitã e com bênção do padre; o atestado custa o mesmo para todos.',
      'Esconder doente da contagem é crime contra a vila: o doente vai para a jaula de quarentena, e quem escondeu, para o pelourinho do portão.',
      'Recém-chegado espera na jaula de quarentena com o nome na lista do escrivão.',
      'Quem quebrou o Juramento de Ferro paga carregando morto para as Fossas, com argola de condenado no pescoço.',
      'Motim, e delação de motim, acabam nas estacas do portão antes do meio-dia.',
      'Acusação de bruxaria se julga no tribunal da cal, numa tábua estendida sobre a vala; antes de qualquer sentença o padre pergunta "quem fala por ela?".',
      'Bênção comprada fiado se paga servindo na capela como beato.',
      'É proibido atravessar o cordão de Ferro em qualquer direção sem ordem escrita.'
    ],
    castigo: {
      furto: 'Dez chibatadas no pelourinho do portão, com o povo contando em voz alta, e a devolução em triplo do que foi levado. Depois, o ladrão passa uma noite na jaula de quarentena, porque ninguém sabe onde a mão dele andou.',
      furtoGrave: 'Roubo de remédio, de vinagre de doente ou de atestado: costas abertas no pelourinho até o padre mandar parar, e depois as Fossas, carregando morto com argola no pescoço.',
      pena: 'acoite',
      multa: 3
    },
    musica: 'O Vale canta pouco e baixo, de boca coberta pelo pano, e por isso a sua música é quase toda zumbida, uma melodia sem palavras que passa de casa em casa à noite. As canções de palavras são de pescador e de quarentena: contam dias, contam doentes, contam peixes. No Lazareto, o sino da capela marca as horas, e muita gente reza no ritmo dele sem saber que reza. Em Ribeira Verde, a anciã canta para os doentes canções que ninguém lembra de onde vieram.',
    cancoes: [
      { n: 'Quarenta Dias', versos: ['Um dia na jaula, dois dias na esteira,', 'três dias de febre de sexta a sexta-feira.', 'Conta, conta, que a conta é comprida:', 'quarenta de espera e o resto da vida.'] },
      { n: 'Canção do Defumador', versos: ['Peixe do rio verde, não me venhas cru,', 'três dias de fumaça, e aí sim és tu.', 'O rio leva tudo, a fumaça devolve,', 'o que a água adoece o fogo resolve.'] },
      { n: 'A Unha (cantiga de pular corda)', versos: ['Unha branca, pode entrar,', 'unha preta, vai pra cal.', 'Unha suja, vai lavar,', 'unha limpa não faz mal.'] }
    ],
    festas: [
      { id: 'vale_caiacao', n: 'A Grande Caiação', dia: 5, dur: 2, desc: 'No começo da primavera, quando o rio desce e deixa à mostra o que a cheia carregou.', costume: 'Todas as casas, barracos e muros do Vale são caiados de novo, por dentro e por fora. Queimam-se as esteiras velhas em fogueiras de rua, e quem tem dinheiro paga o caleiro para caiar também a casa de quem não tem. Por dois dias o Vale inteiro fica branco e cheira a cal viva.', precos: 10, perigo: -1 },
      { id: 'vale_atestados', n: 'Dia dos Atestados', dia: 120, dur: 1, desc: 'Uma vez por ano, a capitã do Lazareto assina de uma vez os atestados de quem pagou.', costume: 'A fila começa na véspera e dá a volta nas estacas. Quem sai é carregado nos ombros até a ponte e joga o pano de vinagre no rio. Quem não conseguiu pagar assiste da Rua das Tinas, em silêncio.', precos: 25, perigo: 0 },
      { id: 'vale_fogueiras', n: 'Noite das Fogueiras de Vigia', dia: 240, dur: 1, desc: 'Lembra a noite em que o cordão de Ferro se fechou pela primeira vez em volta do Vale.', costume: 'Os soldados acendem todas as fogueiras do cordão ao mesmo tempo, e do lado de dentro as famílias acendem uma vela para cada aldeia que foi queimada. Ninguém canta. É a única noite em que soldados e doentes ficam acordados juntos, olhando uns para os outros por cima das estacas.', precos: 0, perigo: 1 }
    ],
    moeda: {
      po: 'bênção (é com ouro que os ricos pagam a deles)',
      pp: 'vinagre',
      pc: 'unha',
      nota: 'No Vale, moeda só passa de mão em mão depois de molhada em vinagre: todo balcão tem uma tigela para isso, e moeda que não pode ser molhada não é aceita. Os pobres pagam em cobre e em trabalho, os beatos pagam em servidão, e os ricos pagam bênção e atestado em ouro. Fala-se de preço em "seis em dez" e "dois em dez", para dizer quanto uma compra vale a pena.'
    },
    estrada: [
      'Estacas pontudas fincadas em fila, uma ao lado da outra, até onde a vista alcança. De tempos em tempos, uma tem alguma coisa espetada no alto.',
      'O rio corre verde e lento ao lado da estrada, e de vez em quando a superfície se mexe como pele.',
      'Uma fogueira de corpos fumega numa colina distante. O vento muda, e todo mundo puxa o pano para o nariz.',
      'Uma mulher sentada na porta de casa mostra as unhas para quem passa, de longe, sem dizer nada, e espera que mostrem as suas.',
      'Um tacho de água ferve sozinho numa encruzilhada, com uma caneca amarrada numa corda. Quem bebe tem de encher de novo.',
      'Um pé de alho cresce no meio de um terreno vazio, onde um dia houve uma casa.',
      'Uma fila de carregadores cinzentos de cal passa acorrentada de dois em dois, levando padiolas cobertas. O guarda vai vinte passos atrás, de pano no rosto.',
      'Uma placa de Ferro pregada num poste: "ZONA DE QUARENTENA. QUEM PASSAR DAQUI SERÁ CONSIDERADO DOENTE". Embaixo, a carvão: "E QUEM FICAR?"',
      'Moscas gordas e azuis pousam nas armas, nas mãos, na comida, e não saem nem a tapa.',
      'Um barraco queima sozinho no meio do campo, sem ninguém em volta: alguém morreu nele.',
      'Um menino oferece "vinagre bom, de maçã" numa garrafa sem rolha, a uma unha o gole.',
      'Os juncos da margem são mais altos que um homem, e de dentro deles vem o barulho de alguém andando devagar na lama.',
      'Uma velha caia a própria cerca, sozinha, embora a cerca já não tenha casa nenhuma dentro.',
      'Uma vala comum aberta na beira da estrada, coberta de cal fresca. A cal tem um buraco no meio, do tamanho de uma mão.',
      'Uma fogueira de vigia de Ferro, apagada, cercada de pegadas de botas e de pés descalços.',
      'Um cheiro doce no ar, de repente, como de bolo saindo do forno. O guia valeiro fica pálido e muda de caminho sem explicar.',
      'Uma família inteira de refugiados passa com as trouxas na cabeça, sem falar, cada um com o pano de vinagre no rosto.',
      'Na margem, uma rede estendida para secar, cheia de peixes mortos que ninguém recolheu.',
      'Um sino de capela toca a hora, longe, abafado pela umidade.',
      'Um campo de alho cercado de varas é guardado por um espantalho de pano de vinagre, com as unhas pintadas de branco.',
      'Um homem de luvas e capa boa passa a cavalo sem parar, com um papel selado preso no chapéu, à vista de todos.',
      'O ar arde no fundo da garganta. A tosse de um viajante faz uma lavadeira, do outro lado do rio, jogar cal na água.',
      'Ossos de boi, brancos de cal, enfeitam o portão de uma aldeia.',
      'Um beato de porrete reza alto à beira da estrada e pede oferta pela bênção de quem passa.',
      'Galhos de salgueiro descascados até o branco secam em feixes em cima de um telhado.',
      'Uma tábua comprida e manchada, apoiada num barranco. Os valeiros desviam o olhar dela.',
      'Rãs saltam na frente de cada passo, centenas, como se fugissem de alguma coisa rio acima.',
      'Uma criança desenha unhas na terra com um graveto e pinta todas de preto, com capricho.',
      'Na curva do rio, um defumador solta fumaça grossa e cheirosa, e pela primeira vez em horas o cheiro é bom.',
      'Um soldado de Ferro, sozinho no posto, pede de longe que alguém leve uma carta para a mãe dele em Durnhal. Não se aproxima nem para entregá-la: põe a carta numa pedra e recua.'
    ],
    noite: [
      'Os sapos do rio coaxam numa nota só, grave, que entra pelos ossos.',
      'De madrugada, uma tosse longe, depois outra mais perto, depois silêncio.',
      'O vapor do tacho de ferver sobe e se mistura à névoa do rio até ninguém saber qual é qual.',
      'As moscas dormem nas mantas, e ao primeiro movimento sobem todas de uma vez, zumbindo.',
      'Uma fogueira do cordão de Ferro se acende no horizonte, e depois outra, e depois outra, como as contas de um colar.',
      'Alguma coisa se arrasta nos juncos, para, e começa a cantarolar baixinho uma melodia sem palavras.',
      'O cheiro doce volta perto da meia-noite, fraco, e some antes que alguém tenha certeza.',
      'A lua faz o rio verde parecer óleo. Coisas boiam devagar no sentido contrário da correnteza.',
      'Um pássaro grita como alguém pedindo água.',
      'A cal de uma vala próxima brilha branca no escuro e, de vez em quando, estala.',
      'Quem vigia passa a noite molhando o pano de vinagre e esfregando as unhas, por hábito, sem ter tocado em nada.',
      'Uma luz de lampião atravessa o campo ao longe, devagar, sem nenhum som de passos.',
      'O ar fica tão parado que as chamas sobem retas, e a fumaça não vai para lugar nenhum.',
      'Perto do amanhecer, o sino do Lazareto toca uma vez, fora de hora. Alguém morreu, ou alguém saiu.'
    ],
    estalagem: [
      'Antes de servir, a taverneira pede que todos mostrem as unhas. Um freguês recusa e é posto para fora sem discussão.',
      'As canecas são de barro cru, e cada freguês quebra a sua no chão quando acaba. O chão é um tapete de cacos.',
      'Numa mesa, dois abençoados e dois fervedores bebem em silêncio, de costas uns para os outros, por um acordo antigo.',
      'O taverneiro ferve a cerveja antes de servir, e a cerveja fica com gosto de pão queimado.',
      'Um velho conta, rindo, que já teve atestado duas vezes e voltou para o Lazareto nas duas, porque lá fora não tinha ninguém.',
      'A moça de fita verde na manga é a única que serve os doentes, e por isso é a única que ganha gorjeta.',
      'Num canto, um contador de doentes atualiza a lista do dia em voz baixa, riscando nomes com carvão.',
      'A sala cheira a vinagre, cerveja e cal, e depois de uma hora ninguém sente mais cheiro nenhum.',
      'Alguém tosse. A sala inteira para. A pessoa mostra as unhas, limpas, e a sala volta a beber.',
      'Um beato entra pedindo oferta para a bênção. O taverneiro lhe dá uma caneca de água de vinagre, de graça, e o beato chora.',
      'Na parede, uma tábua com as chances da semana, como em casa de aposta: "TINAS, SEIS EM DEZ. CAPELA, DOIS EM DEZ".',
      'Dois soldados de Ferro de folga bebem de pano no rosto, levantando o pano a cada gole.',
      'O cardápio está escrito a giz numa lousa, e ao lado de cada prato vem quantas vezes ele foi fervido.',
      'Um homem de luvas pede o quarto mais longe das janelas e paga adiantado para ninguém dormir no quarto ao lado.',
      'A taverneira tem um saco de cal debaixo do balcão e joga um punhado onde um freguês vomitou, sem parar de conversar.'
    ],
    lendas: [
      'A Senhora do Bolo: uma senhora gorda e sorridente, de avental limpo, bate nas portas do Vale oferecendo bolo. Quem abre adoece em sete dias. Dizem que ela mora num solar de cortinas de renda onde a lama nunca chega.',
      'A Primeira Febre: antes desta houve outra, e a vala comum daquele tempo ainda existe perto de Ribeira Verde. Os velhos dizem que a febre de agora é a mesma, que só foi dormir e acordou com mais fome.',
      'O Comedor de Cal: um capataz morto nas Fossas come a cal para continuar escondido. Os carregadores jogam um punhado para ele toda manhã, por via das dúvidas.',
      'O Rio que Lembra: os pescadores dizem que o rio verde guarda o rosto de cada um que se afogou nele, e que se vê o fundo em noite de lua, para quem não tiver medo.',
      'A Curandeira Antiga: houve no Vale, há muito tempo, uma mulher que curava só fervendo água. O padre daquele tempo mandou queimá-la, e naquela noite, dizem, a água de todos os tachos ferveu sozinha.',
      'O Soldado do Cordão: um juramentado que se recusou a pôr fogo numa aldeia continua de guarda na estrada, morto, e só deixa passar quem mostra as unhas limpas.',
      'A Bênção Verdadeira: o povo jura que existe, em algum lugar da capela, uma bênção que funciona de verdade, guardada pelo padre para os amigos. Por isso ninguém para de pagar.',
      'A Porta Aberta: há quem diga que a febre não mata ninguém por conta própria, que alguém, muito tempo atrás, deixou aberta uma porta que devia ficar fechada, e que a febre só entra por onde a porta deixa. Os abençoados dizem que é blasfêmia; os fervedores dizem que é só mais um motivo para fechar a janela.'
    ],
    pequenas: [
      'Dois namorados se cumprimentam mostrando as unhas e depois, escondidos, tocam as pontas dos dedos. É o maior escândalo que o Vale permite.',
      'Uma mãe esfrega as unhas do filho com cinza e vinagre até o menino chorar, e depois o abraça de longe, com os braços estendidos.',
      'Um pescador joga de volta no rio um peixe de escamas pretas e cospe três vezes na água.',
      'Um homem de fita verde se oferece para levar comida até o quarto de doente da vizinha, e a vila inteira o trata como santo por uma semana.',
      'Uma criança vende aos de fora "unhas de sobrevivente", lascas de casca de árvore pintadas de branco, como amuleto.',
      'Na porta de uma casa, um pano preto amarrado no tacho: há doente lá dentro, e a comida deve ser deixada no chão.',
      'Um velho beato, já sem dívida nenhuma, continua servindo na capela porque não sabe mais fazer outra coisa.',
      'A lavadeira tem duas tinas, uma para pano de doente e outra para pano de quem ainda não é doente. Ela diz que a diferença é de uma semana.',
      'Um caleiro tosse no forno de cal e jura que é só a poeira. Todo mundo olha para as unhas dele.',
      'Uma família planta alho em fileira no quintal, um pé para cada pessoa que dormiu ali e morreu.',
      'O contador de doentes da rua é recebido com pão e cuspido nas costas quando vai embora.',
      'Um menino aprende a contar até quarenta antes de aprender o próprio sobrenome.',
      'Uma noiva casa de pano de vinagre no rosto, e o noivo o levanta por um instante só, na frente de todos, como prova de coragem.',
      'Num quintal, uma fôrma de bolo enterrada de boca para baixo, para que ninguém nunca mais asse nada nela.',
      'Um soldado de Ferro deixa toda noite um pão do lado de dentro das estacas, sem olhar para quem pega.',
      'Uma velha conta os anos de casada pelos atestados que o marido não conseguiu pagar.',
      'Na feira, uma moeda caída no chão fica lá o dia inteiro: ninguém pega moeda que não viu ser molhada.',
      'Dois homens apostam, cochichando, se o padre da capela tosse escondido.'
    ]
  },

  /* ======================================================================
     TERRA MAGRA (inclui a Estalagem do Meio-Caminho)
     ====================================================================== */
  terra_magra: {
    povo: 'magrenses (gente de foice; os coletores de Ferro os chamam de ratos de foice)',
    resumo: 'Na Terra Magra o trigo nasce cinzento e não amadurece, os coletores de Ferro levam o que resta até a semente, e o povo vive fazendo uma conta que nunca fecha. Tudo ali é medido em força: as crianças não correm, os velhos não falam à toa, e uma boca a mais é um problema de aritmética. As aldeias são generosas do jeito mais terrível que existe, porque nada é de ninguém, tudo vai para a panela da praça e ninguém pergunta o que vai nela. Os magrenses desprezam quem desperdiça, quem mente sobre comida e quem tem a barriga cheia, e guardam um ódio paciente pelo Celeiro do Rei, de onde sai cheiro de pão pelas seteiras.',
    valores: [
      'A conta: toda decisão é aritmética de bocas, grãos e dias de inverno, e quem tiver outra conta que mostre.',
      'Não desperdiçar nada: nem migalha, nem palavra, nem passo.',
      'A panela é de todos: o que se planta, se caça ou se acha vai para o fogo da praça.',
      'Economizar a força: correr, gritar e chorar gastam o que não se tem.',
      'Silêncio sobre o que não tem remédio.',
      'A aldeia acima da família, e a família acima de si.',
      'Ódio ao desperdício alheio, e mais ainda ao desperdício do Rei.'
    ],
    tabus: [
      'Perguntar o que vai na panela da praça.',
      'Jogar comida fora, mesmo estragada: comida estragada se ferve de novo.',
      'Correr sem motivo, e motivo tem de ser fogo ou coletor.',
      'Dizer em voz alta o nome de quem "foi morar com parentes".',
      'Comer sozinho e escondido: quem come escondido rouba da panela.',
      'Plantar a última semente. A última se guarda no forno, embrulhada, mesmo que custe uma cruz no campo.',
      'Rir de barriga cheia na frente de quem tem fome.',
      'Fechar a porta de casa durante o dia, que é sinal de que se tem algo para esconder.',
      'No norte amarram hóspede em poste para o frio levar; os magrenses acham isso a coisa mais monstruosa do mundo, e dizem que hóspede é sagrado justamente porque é conta difícil.'
    ],
    saudacoes: [
      '"Tem o que pôr na panela?" (o bom-dia; responder "pouco" é educado, "nada" é honesto, "muito" é suspeito)',
      '"Comeu?" E a resposta é sempre "comi", mesmo quando não.',
      '"Força." (saudação curta, com a mão no peito, para economizar a frase)',
      '"Inverno longe." (a quem chega de viagem)',
      'Entre lavradores, um aceno com a foice erguida, a lâmina virada para trás.'
    ],
    despedidas: [
      '"Que a conta feche."',
      '"Leva pouco, volta inteiro."',
      '"Guarda a força."',
      '"Até a outra safra." (até nunca, ou até daqui a muito tempo)',
      'Dar a quem parte um punhado de grão torrado amarrado num pano, que ele só pode comer quando chegar.'
    ],
    expressoes: [
      '"Rato de foice!" (o xingamento dos coletores, que os magrenses passaram a usar entre si com orgulho)',
      '"Barriga de Celeiro." (xingamento: gordo, folgado, colaborador)',
      '"Pão branco!" (insulto a quem se acha melhor que os outros)',
      '"Joio." (gente que não serve para nada, só ocupa lugar na esteira)',
      '"Panela!" (exclamação de espanto, de medo ou de fim de conversa)',
      '"Fez a conta?" (pergunta que encerra qualquer discussão)',
      '"Isso é conta de quinta." (assunto grave, que se decide com o conselho)',
      '"Foi morar com parentes." (morreu, ou foi escolhido; ninguém diferencia em voz alta)',
      '"Nem a palha." (não sobrou nada)',
      '"Que o Rei engasgue." (praga contra Ferro, dita baixinho)',
      'Falam devagar, com pausas longas, e encurtam todas as palavras que podem, como quem poupa fôlego.',
      'Medem distância em sopas: daqui ao Celeiro são duas sopas de caminho.'
    ],
    proverbios: [
      '"Quem não planta, não prova."',
      '"Uma boca a mais é uma conta difícil."',
      '"Correr gasta o que não se tem."',
      '"Grão do Rei apodrece; grão do povo se esconde."',
      '"Três já é patrulha."',
      '"Carne é carne."',
      '"Quem tem fome não escolhe colher."',
      '"Panela cheia não pergunta; panela vazia não responde."',
      '"Trigo cinzento nasce triste e morre triste."',
      '"O inverno sempre vem, e a coleta vem antes dele."',
      '"O grão é de quem plantou."',
      '"A conta não tem dó, mas também não tem raiva."'
    ],
    juramentos: [
      '"Pela panela." (jura séria, com a mão sobre a tampa da panela da praça)',
      '"Que eu vá morar com parentes se eu mentir."',
      '"Pelo grão escondido." (jura de lavrador, dita baixinho)',
      '"Juro de barriga vazia." (quer dizer: juro sem nada a ganhar com isso)',
      'Jura-se também quebrando um grão de trigo nos dentes e cuspindo as metades: o que se jurou fica tão sem volta quanto o grão.'
    ],
    forasteiros: 'Estranho na Terra Magra é antes de tudo uma conta: o conselho olha para ele, para as mãos dele e para o que ele carrega, e decide se ele soma ou diminui. Quem chega com comida, ferramenta ou braço forte ganha lugar na esteira e na panela; quem chega de mãos vazias recebe uma tigela de caldo, uma vez só, e o caminho. Ninguém é rude com forasteiro, porque rudeza gasta, mas olham para ele sem raiva, e isso é pior.',
    nomes: {
      m: ['Agenor', 'Amâncio', 'Benedito', 'Cirilo', 'Dionísio', 'Expedito', 'Felisberto', 'Gumercindo', 'Herculano', 'Ivo', 'Januário', 'Juca', 'Leôncio', 'Lourenço', 'Manoel', 'Onofre', 'Quintino', 'Rosalvo', 'Sebastião', 'Timóteo', 'Tonho', 'Valdemar', 'Zeca', 'Zito'],
      f: ['Ambrosina', 'Aparecida', 'Bárbara', 'Belarmina', 'Conceição', 'Cotinha', 'Dita', 'Dorvalina', 'Edwiges', 'Florisbela', 'Geralda', 'Honorina', 'Inácia', 'Joaquina', 'Leopoldina', 'Lucinda', 'Margarida', 'Nair', 'Petronília', 'Rita', 'Rosária', 'Sebastiana', 'Tuta', 'Zefa'],
      sobrenomes: ['Seco', 'Pardo', 'Magro', 'Palha', 'Restolho', 'Joio', 'Sequeiro', 'Raso', 'Trigal', 'Espiga', 'Debulha', 'Malhada', 'Ceifeiro', 'Moega', 'Torrão', 'Barroso', 'Poeira', 'Gravato', 'Farelo', 'Migalha', 'Sabugo', 'do Vale-Raso', 'Mangual', 'Alqueire']
    },
    aparencia: [
      'Magro como espantalho, com o cinto furado tantas vezes que já dá duas voltas.',
      'Pele curtida e cinzenta de pó de trigo morto.',
      'Olhos fundos, que medem a comida dos outros antes de medir o rosto.',
      'Mãos enormes em pulsos finos, de quem ainda trabalha com a força que não come.',
      'Chapéu de palha trançada, roído nas bordas.',
      'Dentes moles e gengiva escura de fome velha.',
      'Casaco remendado com saco de juta do Celeiro, ainda com a insígnia do Rei aparecendo nas costas.',
      'Um botão de osso talhado em forma de flor, feito pela avó.',
      'Andar lento e arrastado, que nunca levanta poeira.',
      'Criança de barriga inchada de tanto comer raiz.',
      'Cabelo ralo e quebradiço, cortado com foice.',
      'Uma foice pendurada nas costas, sempre afiada, mesmo sem trigo para cortar.',
      'Pés descalços, duros como casco, de quem vendeu as botas no inverno passado.',
      'Rosto sem expressão, poupado, que só muda quando o assunto é comida.',
      'Um pano amarrado no pescoço com grão torrado dentro, presente de despedida que ainda não pôde ser comido.',
      'Cicatriz de prego no pulso, de quem foi pregado numa cruz de trigo e sobreviveu.',
      'Coletor de Ferro gordo, de farda com a insígnia do Celeiro, em dupla com outro igual.'
    ],
    roupas: 'Juta, palha e o que sobrou. Os magrenses vestem saco de grão costurado em camisa e saia, chapéu de palha trançada e, quando têm, um casaco de lã tão remendado que ninguém lembra a cor original. Nada se joga fora: a roupa de quem foi morar com parentes passa para o próximo da lista de necessidades, e os botões são de osso talhado. Roupa nova é suspeita; usar a insígnia do Celeiro do avesso, por dentro da camisa, é um jeito de dizer que a juta foi roubada.',
    arquitetura: 'Casas de taipa cinzenta e telhado de palha grossa, baixas e próximas umas das outras para dividir o calor, de portas sempre abertas porque não há nada lá dentro para roubar. Toda aldeia se arruma em volta da praça da panela, um fogo que nunca apaga debaixo de um tacho do tamanho de uma banheira. Atrás da casa do conselho fica o defumador, um barracão de pedra sem janela, e todo mundo sabe para que ele serve no inverno. Nos campos, cruzes de espantalho se erguem em fileira; algumas têm palha, outras têm gente.',
    oficios: [
      'Lavrador de trigo cinzento',
      'Mulher da pá, que mexe a panela da praça',
      'Parteira, que também é quem corta quando o conselho decide',
      'Conselheiro da quinta-feira',
      'Caçador de larvas da fome no trigo morto',
      'Respigador, que anda atrás das carroças do Celeiro catando o grão que cai',
      'Fiandeira de palha',
      'Ferreiro sem ferro',
      'Escondedor de semente',
      'Espantalheiro, que faz e conserta os espantalhos de palha',
      'Moleiro de bolota e raiz',
      'Carroceiro do Celeiro, que trabalha para o Rei e é desprezado por isso',
      'Talhador de osso',
      'Estalajadeiro do Meio-Caminho'
    ],
    comidas: [
      { n: 'O caldo da panela', desc: 'Ferve na praça noite e dia. Leva raiz, casca, larva, osso e o que mais houver, e às sextas ferve mais forte. É grosso, salgado quando há sal, e ninguém pergunta.' },
      { n: 'Pão de palha', desc: 'Farinha de trigo cinzento misturada com palha moída e serragem, assada em pedra quente. Arranha a garganta e engana a barriga por uma hora.' },
      { n: 'Larva frita', desc: 'Carne das crias da fome que vivem no trigo morto, cinzenta e amarga, cortada em cubos e frita no próprio sebo. "Carne é carne."' },
      { n: 'Grão torrado', desc: 'Trigo cinzento torrado até estalar, guardado em pano como tesouro e dado de presente a quem parte.' },
      { n: 'Papa de bolota', desc: 'Bolota de carvalho seco moída, lavada sete vezes para perder o amargo e cozida até virar uma massa marrom.' },
      { n: 'Sopa de couro', desc: 'Couro velho de bota ou de arreio fervido dois dias até soltar alguma coisa. Comida de fim de inverno.' },
      { n: 'Rato de campo assado', desc: 'Pego nas armadilhas dos sulcos e assado inteiro. Os grandes vão para a panela; os pequenos, para as crianças.' }
    ],
    bebidas: [
      { n: 'Água de palha', desc: 'Água fervida com palha de trigo, que fica amarelada e engana a fome por um tempo.' },
      { n: 'Cerveja de joio', desc: 'Fermentada com o joio que ninguém consegue comer, turva e azeda; dá dor de cabeça e esquecimento barato.' },
      { n: 'Chá de raiz-de-cão', desc: 'Raiz amarga dos barrancos, boa para dormir com fome.' },
      { n: 'Cerveja do Rei', desc: 'A cerveja clara que os coletores bebem e que às vezes cai de uma carroça. Beber cerveja do Rei é crime, e é a melhor coisa que acontece no ano de um lavrador.' },
      { n: 'Vinho doce do Meio-Caminho', desc: 'Servido na estalagem que não é de ninguém, enjoativo e caro, e o único vinho que muitos magrenses provaram na vida.' }
    ],
    fe: {
      n: 'A Conta e o Grão',
      desc: 'A Terra Magra não tem padre que fique; os que vieram foram embora quando a comida acabou. O que sobrou foi uma fé de lavrador, sem templo, em que o grão é sagrado e a fome tem rosto. Os magrenses acreditam que os mortos de fome voltam porque morreram com a conta aberta, e que um grão na boca do morto fecha a conta. Falam baixinho de uma Mesa Longa no meio do campo, onde a comida nunca acaba, e ensinam às crianças que é dessa mesa que se deve ter mais medo.',
      ritos: [
        'O grão na boca: antes de enterrar, põe-se um único grão de trigo na boca do morto, para ele ter o que mastigar e não vir buscar.',
        'A tigela na cova: a viúva deixa uma tigela de caldo no chão perto da cova, como se deixa para um cão que não se quer perto demais.',
        'O martelo da viúva: se o morto recente mexe a mão sozinho antes da meia-noite, a viúva pede o martelo, e ninguém discute.',
        'A lista na vela: queimar a lista do conselho na chama da vela é o único perdão que existe na Terra Magra.',
        'O punhado na estrada: em noite de mortos andando, joga-se grão no caminho; eles enfiam as mãos no grão, devagar, como quem lava o rosto, e às vezes deitam.',
        'A bênção da foice: no começo do plantio, cada lavrador corta a ponta do dedo com a foice e deixa uma gota no sulco, para a terra saber de quem é.'
      ]
    },
    mortos: 'Os mortos de fome levantam magros, de boca aberta e mãos estendidas como mendigos numa porta, e por isso a Terra Magra enterra com pressa e com comida: um grão na boca, uma tigela de caldo perto da cova e uma faixa de palha seca queimada entre a aldeia e o cemitério, porque os mortos não chegam perto de trigo em fogo. Se o morto mexe antes da meia-noite, a viúva pede o martelo. Os enforcados do Celeiro são enterrados pelas famílias à noite, sem uma palavra. E há os que não são enterrados: os que foram morar com parentes não têm cova, e ninguém pergunta onde estão.',
    leis: [
      'Tudo que se planta, se caça ou se acha vai para a panela da praça; esconder comida da aldeia é roubar de todos.',
      'O conselho se reúne às quintas-feiras na casa do chefe e faz a lista do inverno com três cadeiras, uma vela e uma folha de papel; a lista não se discute fora daquela casa.',
      'Quem queima a lista na vela perdoa; quem a guarda no bolso guarda para o próximo inverno.',
      'Coletor de Ferro anda em dupla; três já é patrulha e precisa de ordem escrita, e o porteiro do Celeiro conta "um, dois" antes de abrir.',
      'Esconder semente dos coletores dá cela no Celeiro, ou cruz no campo, com pregos nos pulsos e chapéu de palha na cabeça.',
      'Quando um coletor some, dez lavradores sobem na forca do Celeiro, um de cada casa, com placa de cúmplice no peito.',
      'Lavrador amotinado vale o mesmo que morto e não precisa ser trazido (ordem do Celeiro).',
      'Na Estalagem do Meio-Caminho vale a lei da porta, pintada a cal na parede: aqui dentro ninguém mata ninguém. Quem mata dentro sai pela porta, e do lado de fora é com eles.'
    ],
    castigo: {
      furto: 'O ladrão de comida deve à casa roubada o dobro do que levou, pago em trabalho na roça dela, e enquanto deve come por último na panela, depois das crianças e dos cães.',
      furtoGrave: 'Roubar da panela da praça ou esconder grão no inverno: o nome do ladrão vai para a lista da quinta-feira, e na sexta a panela ferve mais forte.',
      pena: 'divida',
      multa: 2
    },
    musica: 'Na Terra Magra se canta para enganar a fome, em voz baixa e sem fôlego desperdiçado, com melodias de quatro notas que se repetem até o trabalho acabar. As canções de colheita são lentas como o passo de quem não comeu, e as de ninar falam de comida que ninguém viu. Não há instrumento além da foice batida no cabo da enxada e de uma flauta de palha que só funciona com palha verde, e palha verde ali é rara. Quando a aldeia inteira canta junto, é velório ou é motim.',
    cancoes: [
      { n: 'Canção da Panela', versos: ['Mexe, mexe, mulher da pá,', 'o que tem dentro não se diz.', 'Quem comeu ontem não comerá,', 'quem come hoje não é feliz.'] },
      { n: 'Ninar do Pão Branco', versos: ['Dorme, filho, que eu te conto', 'de um pão branco do tamanho da lua,', 'que o Rei guardou num celeiro tonto', 'e o cheiro dele dorme na rua.'] },
      { n: 'Cantiga do Espantalho', versos: ['Espantalho, espantalho, de chapéu de palha,', 'quem te pregou não errou a malha.', 'Espanta o corvo, espanta o coletor,', 'que o trigo é cinza, mas o grão é do lavrador.'] }
    ],
    festas: [
      { id: 'terra_magra_coleta', n: 'A Coleta', dia: 170, dur: 3, desc: 'No fim do verão, as carroças de Ferro passam por todas as aldeias e levam o grão até a semente.', costume: 'As aldeias escondem o que podem nos fornos, nos telhados e debaixo dos berços. As crianças são mandadas brincar na estrada, para os coletores verem como são magras. À noite ninguém acende fogo além da panela, para não parecer que há o que cozinhar.', precos: 30, perigo: 1 },
      { id: 'terra_magra_palha', n: 'Fogueira da Palha Morta', dia: 190, dur: 1, desc: 'No começo do outono, queima-se o trigo cinzento que não amadureceu, entre as aldeias e os cemitérios.', costume: 'A aldeia inteira põe fogo nos campos ao anoitecer e passa a noite olhando as chamas, que mantêm os mortos de fome longe por uma estação. É a única noite em que os magrenses dançam, devagar, em roda, porque a fogueira esquenta e o calor economiza comida.', precos: 0, perigo: -2 },
      { id: 'terra_magra_quinta', n: 'Quinta-Feira Longa', dia: 272, dur: 1, desc: 'A primeira quinta-feira do inverno, quando o conselho faz a conta da estação.', costume: 'As portas, sempre abertas, ficam fechadas pela única vez no ano. Os velhos vestem a melhor roupa e se sentam na soleira para serem vistos fortes. Ninguém sai de casa até a vela do conselho apagar.', precos: 15, perigo: 0 }
    ],
    moeda: {
      po: 'saca (o preço de uma saca de grão bom, quando existe)',
      pp: 'tigela',
      pc: 'migalha',
      nota: 'Na Terra Magra ninguém compra nada, e os mascates nem param: moeda vale menos que grão, sal e semente, e o escambo é a regra. Quem paga com ouro é olhado como coletor disfarçado. O sal é tão caro que se fala do preço dele como se fala do tempo, e dívida se paga em dias de trabalho, contados pela mulher da pá.'
    },
    estrada: [
      'Campos de trigo cinzento até o horizonte, com espigas que se dobram como pescoços cansados.',
      'Uma cruz de espantalho na beira da estrada. O chapéu de palha é novo; o resto, não.',
      'Um cão esquelético segue os viajantes de longe, sem latir, economizando.',
      'Uma carroça do Celeiro passa carregada, com dois coletores gordos sentados em cima dos sacos. Atrás dela, três crianças catam os grãos que caem.',
      'O vento seco levanta a palha morta em redemoinhos que andam pelo campo como gente.',
      'Uma mulher sentada à beira da estrada, imóvel, guardando um saco vazio no colo.',
      'Um carvalho seco com dez cordas penduradas num galho só. Só as cordas.',
      'O céu está amarelo e baixo, e a poeira gruda nos dentes.',
      'Uma faixa de palha queima sozinha num campo, entre uma aldeia e um cemitério de cruzes baixas.',
      'Um velho cava um sulco com as mãos, sem enxada, e planta alguma coisa que não mostra a ninguém.',
      'Corvos pousados nas espigas mortas, tão magros quanto os lavradores.',
      'Uma tigela de caldo frio no chão, perto de uma cova recente. Nenhum bicho tocou nela.',
      'Um menino para no meio da estrada, olha para os viajantes, faz uma conta nos dedos e sai do caminho.',
      'O cheiro de pão chega de repente, forte e quente, de algum lugar à direita. É o Celeiro, a meio dia de distância, e o vento é cruel.',
      'Três homens de foice nas costas vêm na direção contrária e cumprimentam com a foice erguida, a lâmina para trás.',
      'Uma placa de madeira no peito de um enforcado: "CÚMPLICE". O nome foi escrito e depois riscado.',
      'Debaixo da terra de um campo, alguma coisa do tamanho de um cão se mexe, levantando a palha em ondas lentas.',
      'Uma aldeia inteira de portas abertas, ninguém à vista, e uma panela fervendo sozinha na praça.',
      'Sulcos rachados como boca seca e, dentro deles, de vez em quando, um osso pequeno e branco.',
      'Um marco de pedra com a coroa de Ferro raspada a faca. Por cima, alguém desenhou uma espiga.',
      'Um velho oferece aos viajantes, como quem oferece um tesouro, um único ovo de codorna.',
      'Duas mulheres mexem uma panela de barro no quintal, de costas para a estrada, para que ninguém veja o que tem dentro.',
      'Um espantalho de palha com braços de gente, e o vento faz os braços acenarem.',
      'Pegadas descalças de muitos pés atravessam a estrada em linha reta, sem desviar de nada.',
      'Uma carroça quebrada e abandonada, sem rodas, sem varais, sem pregos. Até os pregos foram levados.',
      'Uma criança dorme na sombra de uma cruz, para não gastar força andando no sol.',
      'Ao longe, o Celeiro do Rei: pedra cinza, seteiras, fumaça de cozinha. Os lavradores da estrada passam por ele de cabeça baixa.',
      'Uma fila de respigadores anda curvada atrás de uma carroça, de olho no chão, como quem procura uma moeda perdida.',
      'Uma cerca de ossos de boi amarrados com palha em volta de uma horta minúscula de nabo.',
      'Na beira do campo, um homem de pé há tanto tempo que os corvos pousam nele. Quando o grupo passa, ele se mexe, e os corvos não voam.'
    ],
    noite: [
      'O vento passa pelo trigo morto fazendo um barulho de gente cochichando.',
      'Ao longe, uma aldeia apaga o último fogo, menos o da panela, que brilha sozinho como um olho.',
      'Lá pela madrugada, vultos magros param no limite da luz da fogueira, de mãos estendidas, e esperam.',
      'Um punhado de grão jogado no escuro faz os vultos se abaixarem, e por um tempo só se ouve o barulho de mãos remexendo.',
      'O frio da Terra Magra é seco e entra pelos dentes.',
      'Uma coruja caça ratos nos sulcos e erra quase sempre. Até as corujas são magras aqui.',
      'O estômago de alguém do grupo ronca e, longe, no escuro, outra coisa responde.',
      'A palha da cama improvisada pica e cheira a poeira, e por baixo dela a terra é dura como osso.',
      'O céu fica limpo, e as estrelas parecem grãos espalhados numa mesa preta que ninguém alcança.',
      'Um barulho de mastigar vem do campo, lento e constante, e não para até o amanhecer.',
      'Na vigia, o cheiro de pão do Celeiro volta com o vento da noite, e dói mais que o frio.',
      'Um vulto atravessa o campo carregando uma coisa enrolada nos braços, depressa, e some na direção de uma aldeia.',
      'O fogo de palha queima rápido e pede comida a toda hora; quem vigia passa a noite catando palha.',
      'Perto do amanhecer, uma voz de criança chama "vó" no meio do trigo, uma vez só.'
    ],
    estalagem: [
      'Na Panela Vazia, a sopa vem em tigela pequena, e a taverneira olha a tigela de volta para ver se ficou alguma coisa.',
      'O dono não cobra a cerveja de joio de quem traz notícia sobre a coleta.',
      'Um velho passa a noite inteira com o mesmo copo de água de palha, para ter o direito de ficar perto do fogo.',
      'Ninguém pergunta o que tem no ensopado da casa. Um forasteiro pergunta, e a sala fica em silêncio até ele terminar de comer.',
      'No Meio-Caminho, a lei está pintada a cal na parede, e a estalajadeira bate a caneca no balcão uma vez só para todo mundo lembrar dela.',
      'Dois coletores de folga comem pão branco no canto, e a sala inteira faz força para não olhar.',
      'A lareira do Meio-Caminho queima papel, cartas e listas, que os hóspedes jogam ali antes de dormir.',
      'Uma mulher troca um par de meias de lã por uma noite no chão perto da lareira, e o dono aceita depois de esticar as meias contra a luz.',
      'Soldados de Ferro, um sacerdote da Seiva e um bando de salteadores jantam a três mesas de distância, cada um com a mão perto da faca, ninguém tocando nela.',
      'O cozinheiro raspa o fundo da panela com uma colher de pau e serve a raspa como prato do dia.',
      'Um lavrador conta, sem pressa, a conta do inverno passado, quantas bocas, quantos grãos, quantos dias, e no fim ninguém pergunta como a conta fechou.',
      'A taverneira guarda as migalhas da mesa num pote e, no fim da noite, faz delas uma papa para os meninos que dormem na porta.',
      'Um mascate abre a mala para mostrar agulhas e fitas, e a primeira pergunta que ouve é se ele tem sal.',
      'No Meio-Caminho, um homem é posto para fora por ter puxado a faca. Do lado de fora, a dez passos, alguém o espera. Ninguém lá dentro levanta para olhar.',
      'A cama custa uma migalha e é dividida com três estranhos, encaixados como colheres, para dividir o calor.'
    ],
    lendas: [
      'A Mesa Longa: no meio do campo há um salão de banquete com uma mesa que vai até perder de vista, onde a comida nunca acaba. Quem senta para comer come para sempre, e emagrece comendo.',
      'O Primeiro Espantalho: um lavrador pregado numa cruz de trigo por esconder semente, de barriga costurada e cheia de palha. Os mortos de fome o seguem como seguiriam um chefe de aldeia.',
      'A Aldeia Sem Crianças: os pais de lá sorriem demais. Ninguém sabe o que eles fizeram, e ninguém quer descobrir que a conta deles fechou melhor que a sua.',
      'O Saco que Não Apodrece: no fundo do Celeiro do Rei existe um saco de grão guardado desde a primeira coleta, que nunca estragou; quem o plantar terá trigo dourado de novo.',
      'A Boca que Anda: uma coisa enorme atravessa os campos nas noites de inverno, sem pressa, de boca aberta, e deixa para trás aldeias com a panela vazia e as cadeiras arrumadas em volta.',
      'Vale-Raso: a aldeia da curva do rio foi coletada no outono e morreu de fome com o grão a meio dia de distância. Os mortos de lá ainda andam juntos, e ninguém sabe de que lado eles estão.',
      'O Trigo Antigo: as avós contam que o trigo já foi amarelo, alto e pesado, e que ficou cinzento no dia em que alguém, muito longe, cortou uma coisa que não devia. Os netos acham que é desculpa de velha para o tempo ruim.',
      'O Lavrador que Comeu a Foice: um homem com tanta fome que comeu a própria foice e viveu. Dizem que os magrenses têm os dentes moles porque são todos netos dele.'
    ],
    pequenas: [
      'As crianças de Grãoseco brincam de estátua o dia inteiro, porque é a única brincadeira que não gasta força.',
      'Uma mulher costura a insígnia do Celeiro por dentro do casaco do marido, do avesso, para ele poder dizer que a juta foi achada.',
      'Um velho se senta na soleira com a melhor roupa toda quinta-feira, para o conselho ver que ele ainda está forte.',
      'Uma menina ganha de aniversário um grão de trigo torrado e o guarda por uma semana antes de comer.',
      'A parteira da aldeia é tratada com o maior respeito, e ninguém se senta ao lado dela na praça.',
      'Um lavrador cospe no chão quando passa uma farda de coletor, e o coletor finge que não viu, porque está sozinho e três é que é patrulha.',
      'Um dia, boia na panela da praça um botão de osso talhado em forma de flor. A mulher da pá o tira e guarda no bolso sem dizer nada.',
      'Dois irmãos dividem um ovo cozido em partes tão iguais que usam um fio de cabelo para cortar.',
      'Um homem conta que vendeu as botas no inverno e o casaco na primavera, e que neste verão vai vender a voz: canta em velório por um prato.',
      'Um menino conta os grãos de um punho, um por um, e anuncia o número para a família como se fosse notícia.',
      'As mulheres fazem para o casamento um bolo de palha enfeitado com flores de cardo, e ninguém come: é para olhar.',
      'Um respigador acha um grão inteiro na estrada e se ajoelha para pegá-lo como quem pega uma joia.',
      'Um viúvo varre a casa vazia toda manhã, só para gastar a manhã sem gastar comida.',
      'O chefe do conselho chora sozinho atrás do defumador, e todo mundo sabe, e ninguém conta.',
      'Uma família deixa a porta fechada um dia inteiro, e a aldeia fica nervosa até alguém abrir.',
      'Um forasteiro distribui pão na praça. As pessoas fazem fila em silêncio, sem empurrar e sem agradecer, e guardam o pão sem comer na frente dele.',
      'Uma velha ensina a neta a mastigar cada bocado quarenta vezes, para a comida durar mais dentro da boca.',
      'No Meio-Caminho, um homem cede a cama a uma família que chega na chuva e, no dia seguinte, a dez passos da porta, cobra deles o triplo.'
    ]
  },

  /* ======================================================================
     DURNHAL
     ====================================================================== */
  durnhal: {
    povo: 'durnenses (os marcados, gente da montanha de ferro)',
    resumo: 'Em Durnhal toda promessa é uma ferida aberta: aos sete anos cada criança recebe o Juramento de Ferro a brasa no peito, e a marca acende e queima quando o dono mente. É o povo mais honesto de Vaelmor e o mais vigiado, porque a honestidade ali não é virtude, é obrigação com recibo. Os durnenses delatam como quem paga imposto, anotam o choro, assistem às execuções de sexta com quentão e linguiça e acham tudo isso perfeitamente razoável. Desprezam quem promete à toa, quem esconde o peito e quem não paga o que deve, e não entendem como o resto do mundo consegue viver sem saber quem está mentindo.',
    valores: [
      'A palavra: jura-se pouco e cumpre-se tudo, ao pé da letra.',
      'O registro: o que não está anotado não aconteceu, e o que está anotado não se discute.',
      'Pagar o que se deve, na data, com recibo.',
      'Delatar é dever: quem cala um crime divide a corda.',
      'Ordem antes de conforto, e conforto quase nunca.',
      'Nada é de graça, nem a justiça; quem dá alguma coisa de graça está escondendo um preço.',
      'A letra da Lei: o que o Código não diz, o Código não proíbe.'
    ],
    tabus: [
      'Cobrir o peito em Ferrumgard: a Lei exige a marca à vista.',
      'Jurar à toa, ou jurar de joelhos: juramento não se faz de joelhos.',
      'Recusar uma honra: quem recusa uma honra está escondendo alguma coisa.',
      'Faltar a uma execução sem deixar a explicação anotada no livro.',
      'Devolver o corpo de um enforcado à família para enterrar.',
      'Chorar em público: o choro é anotado e vira pergunta.',
      'Andar depois do sino da noite sem papel.',
      'Vender pão sem selo.',
      'Defender quem já está morto: dá azar.',
      'Exagerar: exagero é meia mentira, e meia mentira esquenta a marca.'
    ],
    saudacoes: [
      '"Juro." (a saudação de Ferrumgard, com a mão espalmada sobre a marca; responde-se do mesmo jeito)',
      'Apresentar-se com nome, ofício e número de registro: "Jost Malho, ferreiro, juramento quarenta e um mil cento e doze."',
      '"Consta?" (bom-dia entre conhecidos: está tudo em ordem no seu nome?) E a resposta é "Consta."',
      '"A Lei te veja." (saudação formal a superiores)',
      'Entre soldados, bater duas vezes o punho fechado sobre a marca.'
    ],
    despedidas: [
      '"Anotado." (até logo; e também: vou lembrar disso)',
      '"Cumpre." (vai e faz o que prometeu)',
      '"Que a marca te esfrie." (boa sorte: que você não precise mentir)',
      '"Até sexta." (até a próxima feira da forca, isto é, até a semana que vem)',
      '"Vai pela estrada do registro." (vai pelo caminho oficial, com papel)'
    ],
    expressoes: [
      '"Desmarcado!" (o pior xingamento que existe: sem palavra, sem lei, sem gente)',
      '"Peito-coberto." (mentiroso, gente que esconde alguma coisa)',
      '"Papel molhado." (promessa sem valor, de quem não tem marca)',
      '"Quebrado." (perjuro; é a palavra que se grava nas placas da forca)',
      '"Sem-selo." (coisa falsificada, pessoa sem registro)',
      '"Pela forja!" (espanto)',
      '"Consta." e "Não consta." (sim e não, em conversa séria)',
      '"Isso dá sexta." (isso dá forca; dito de qualquer erro, meio de brincadeira, meio não)',
      '"Brasa!" (palavrão curto, de quem se queima, ou de quem sente a marca acender)',
      '"Joelho não é juramento." (para quem pede perdão chorando)',
      'Falam em frases completas e curtas, sem exagero, e dizem "é provável" e "pelo que consta" em vez de afirmar.',
      'Usam número para tudo: "artigo tal", "sexta tal", "terceiro aviso", "juramento tal".'
    ],
    proverbios: [
      '"A Lei não tem metade."',
      '"A Lei não corre atrás de ninguém. Ela espera."',
      '"Quem compra mentira jura mentira."',
      '"Juramento não se faz de joelhos."',
      '"Ninguém acredita em promessa sem marca."',
      '"Em Ferro, o enforcado paga a corda."',
      '"A Lei é de todos. A pressa é cobrada à parte."',
      '"Delação é como chuva: cai em todo telhado."',
      '"Quem jura pouco cumpre muito."',
      '"Toda corda tem dono."',
      '"O ferro esquenta devagar e esfria mais devagar ainda."',
      '"Quem não deve não sua; quem sua, deve."'
    ],
    juramentos: [
      '"Juro pela marca." (com a mão espalmada sobre o peito; se a pele esquentar, todos veem)',
      '"Que a brasa me coma se eu faltar."',
      '"Pelo Código e pelo prego." (jurado na Capela do Primeiro Prego, com a mão sobre o prego cravado no altar)',
      '"Juro obedecer à Lei de Ferro enquanto estiver sob a montanha." (o Juramento do Hóspede, com a palma numa chapa quente na porta de Ferrumgard)',
      '"Servir à Lei, delatar quem a quebra, pagar o que se deve." (as palavras que toda criança de sete anos diz antes da brasa)'
    ],
    forasteiros: 'Estranho em Durnhal é um registro em aberto: na Paliçada deixa uma gota de sangue num frasco com nome, origem e destino, e na porta de Ferrumgard jura, com a palma numa chapa quente, obedecer à Lei enquanto estiver sob a montanha. Ninguém é grosseiro com ele, porque grosseria não está no Código, mas todos o olham com atenção profissional, e estrangeiro que faz pergunta sobre delação costuma virar delação. Quem cumpre o que diz é tratado com um respeito frio e exato; quem é pego numa mentira descobre que a Lei não ouve estrangeiros.',
    nomes: {
      m: ['Adalric', 'Arnulf', 'Berthold', 'Burkhard', 'Dietmar', 'Eckart', 'Egbert', 'Falk', 'Gerold', 'Hamo', 'Hartwin', 'Ingram', 'Jost', 'Kaspar', 'Konrad', 'Lothar', 'Manfred', 'Norbert', 'Ortwin', 'Raban', 'Rutger', 'Sigmar', 'Volkmar', 'Wendel'],
      f: ['Adda', 'Adelheid', 'Almut', 'Berta', 'Clotilde', 'Elsbeth', 'Frida', 'Gertrud', 'Gisla', 'Greta', 'Hedwig', 'Hildegard', 'Imke', 'Irmgard', 'Jutta', 'Liesl', 'Mechthild', 'Notburga', 'Ortrun', 'Roswitha', 'Traudl', 'Ute', 'Walburga', 'Wiltrud'],
      sobrenomes: ['Malho', 'Fole', 'Tenaz', 'Escória', 'Rebite', 'Grilhão', 'Lingote', 'Forjaz', 'Carvoeiro', 'Picão', 'Cinzel', 'Aldrava', 'Ferragem', 'Brasal', 'Krell', 'Haske', 'Dornach', 'Wehr', 'Kessel', 'Stauch', 'Brenner', 'Galm', 'Torvesk', 'Mardel']
    },
    aparencia: [
      'Peito descoberto mesmo no frio, com o Juramento marcado a brasa, do tamanho de uma moeda, à vista de todos.',
      'Pele em volta da marca preta e rachada como pão que passou do ponto: alguém que mentiu e pagou.',
      'Cabeça raspada e barba aparada a régua.',
      'Queimaduras antigas e brilhantes de forja nas mãos e nos antebraços.',
      'Uma marca de crime no rosto, em letras: "PÃO SEM SELO", "MENTIU", "DEVEDOR".',
      'Postura reta, queixo alto, olhar que não desvia e não se demora.',
      'Toga cinzenta de juiz, ou avental de couro de carrasco, de físico, de ferreiro: em Durnhal todo ofício tem uniforme.',
      'Um caderninho de capa preta no bolso do peito e um toco de carvão atrás da orelha.',
      'Luvas brancas impecáveis, de inquisidor ou de escrivão.',
      'Armadura negra de juramentado, lança na mão e apito no pescoço.',
      'Mãos de mineiro, de nós dos dedos deformados e unhas pretas de pó de ferro.',
      'Rosto pálido de quem mora numa rua onde o sol chega às duas da tarde e vai embora às três.',
      'Uma medalha de cobre de delator infantil, usada com orgulho na lapela de um adulto.',
      'Um pedaço de corda de enforcado amarrado no pulso, contra mentira.',
      'Cicatriz lisa e brilhante no peito, como cera derretida, de quem arrancou a marca com faca quente e precisa esconder.',
      'Gola alta de couro, coisa rara e suspeita, que todos olham.',
      'Cheiro de carvão, de neve e de couro engraxado.'
    ],
    roupas: 'Roupa de trabalho, escura e sem enfeite, de couro, lã cinza e lona grossa, aberta no peito para mostrar a marca; em Ferrumgard, a camisa de cidadão tem um decote em losango costurado de propósito. Cada ofício tem seu avental, sua cor e seu distintivo de latão, e andar sem o distintivo é como andar sem nome. Joia é malvista, a não ser de ferro: um anel de rebite, uma corrente fina, a medalha de cobre de quem delatou na infância. Os ricos se distinguem pela qualidade do couro e pela brancura das luvas, nunca pela cor.',
    arquitetura: 'Cidades escavadas na rocha em terraços de pedra escura, com chaminés saindo da montanha e ruas tão limpas que parecem lâminas. As casas são cubos de pedra com portas de ferro numeradas e sem tranca, porque ninguém rouba, e toda taverna tem uma caixa de delações pregada ao lado do balcão. Nas vilas, a construção mais alta é sempre a forca, de madeira preta e escada que range no vento, e a mais bem cuidada é o armazém do intendente. Nos postes das estradas, gaiolas de ferro do tamanho de um homem agachado balançam com o vento, e quase nunca estão vazias.',
    oficios: [
      'Ferreiro de forja imperial',
      'Mineiro, livre ou condenado',
      'Escrivão e escrevente de delação (dois elos a linha)',
      'Carrasco',
      'Arauto, que lê o crime em voz alta na sexta',
      'Intendente de ração',
      'Juiz de toga cinzenta',
      'Voz, o defensor de acusado',
      'Escrivão do sangue, na Paliçada',
      'Carcereiro e guarda de gaiola',
      'Costureira de sacos de carvão',
      'Vendedor de corda de enforcado',
      'Padeiro de selo',
      'Capataz de mina',
      'Arquivista de sentenças'
    ],
    comidas: [
      { n: 'Linguiça na brasa', desc: 'Linguiça grossa de porco e sangue, assada nas barracas da feira de sexta, embaixo da forca. Ninguém em Durnhal come linguiça em outro dia.' },
      { n: 'Pão de ração', desc: 'Pão escuro e pesado, carimbado com o selo do intendente e contado no cartão de ração: dois por dia para quem trabalha, três para quem delatou na semana.' },
      { n: 'Sopa de forja', desc: 'Caldo grosso de nabo, toucinho e cevada, cozido o dia inteiro na boca da forja. Os ferreiros comem de pé, com a colher numa mão e a tenaz na outra.' },
      { n: 'Queijo de pedra', desc: 'Queijo de cabra curado em nichos da montanha até ficar duro como granito. Rala-se com faca e come-se com paciência.' },
      { n: 'Carne de mina', desc: 'Carneiro salgado em barris e mandado para as galerias. Os mineiros livres dizem que tem gosto de pó de ferro; os condenados não dizem nada.' },
      { n: 'Bolo do Juramento', desc: 'Bolo de mel duro em forma de moeda, dado à criança no dia em que recebe a marca, para morder enquanto a brasa esfria.' },
      { n: 'Nabo na escória', desc: 'Nabo enterrado na escória quente das forjas e comido com sal grosso. Comida de aprendiz.' }
    ],
    bebidas: [
      { n: 'Quentão', desc: 'Aguardente de cereal fervida com casca de pinho, mel e gengibre da montanha, servida em caneca de ferro. É a bebida da sexta-feira, e o cheiro dele é o cheiro de execução.' },
      { n: 'Cerveja da Bigorna', desc: 'Escura e amarga, servida na Bigorna Fria só a quem tem marca. Quem não tem bebe água e paga o mesmo.' },
      { n: 'Chá de capataz', desc: 'Chá preto forte, sem açúcar, bebido pelos capatazes das minas enquanto contam pedras num ábaco.' },
      { n: 'Água de neve fervida', desc: 'A bebida de todo dia, servida morna em caneca de latão numerada.' },
      { n: 'Aguardente de zimbro', desc: 'Bebida dos juramentados de folga, forte e limpa. Dizem que quem bebe demais fala demais, e quem fala demais sente a marca.' }
    ],
    fe: {
      n: 'O Código e o Prego',
      desc: 'A fé oficial de Durnhal é a Lei. Não se reza ao Imperador, porque "a Lei não jura, a Lei é", mas os sacerdotes de Ferro ensinam que a forja do Monte Juramento acende cada marca do império e que toda promessa cumprida esquenta o ferro da montanha. As avós dizem outra coisa, que a marca prende por causa do sangue, e os soldados não dizem nada. Na Capela do Primeiro Prego, um único prego cravado no altar recebe as juras mais graves. E o povo ainda reza, baixinho, uma reza de fim de dia que não é de Ferro nem de império nenhum, pedindo para dormir sem ter mentido.',
      ritos: [
        'A Primeira Brasa: aos sete anos a criança diz as palavras do cidadão diante do juiz e recebe a marca; a família assiste em silêncio e lhe dá o bolo do Juramento para morder.',
        'A jura no prego: casamento, sociedade e dívida grande se juram com a mão sobre o prego do altar da capela.',
        'A sexta-feira: a execução da semana é assistida pela vila inteira, e as mães trazem os filhos pela mão, para aprenderem.',
        'A reza de fim de dia: dita sentado na cama, com a mão sobre a marca, pedindo uma noite fria no peito.',
        'A baixa: quando alguém morre, o escrivão risca o nome do morto no livro e diz "cumprido"; só depois disso a família pode chorar, dentro de casa.',
        'A ferradura: pregada de cabeça para cima na porta de uma gaiola vazia, para guardar a sorte de quem saiu dela.'
      ]
    },
    mortos: 'Em Durnhal não se enterra: registra-se. Quando alguém morre, a família chama o escrivão para dar baixa no Juramento, porque morto de juramento aberto continua cumprindo; a baixa custa, e os pobres juntam o "dinheiro da corda" a vida inteira para pagá-la. O corpo é emparedado de pé num nicho da montanha, de frente para a pedra, com uma moeda fria apertada sobre a marca e o nome numa placa de ferro. Os condenados e os que morrem sem baixa descem para as Minas de Durn, onde continuam cavando, e os enforcados ficam na gaiola da estrada até os corvos terminarem, porque devolver o corpo é crime.',
    leis: [
      'Todo cidadão jura aos sete anos e leva a marca à vista: servir à Lei, delatar quem a quebra, pagar o que se deve.',
      'Quem quebra o Juramento vai para a forca ou para as minas, e a forca é a saída curta.',
      'Acobertar um crime dá forca para a família inteira; não delatar o filho desertor também.',
      'Delação falsa se paga com a mesma corda que esperava o delatado.',
      'Se o condenado foge, alguém sobe no lugar dele, para a forca não ficar com fome: os guardas, a vizinha ou três moradores sorteados.',
      'Todo acusado tem direito a uma Voz, e o silêncio do acusado vale como consentimento.',
      'Nenhum menor de doze verões sobe à forca sem sentença lavrada por juiz e lida em voz alta (artigo 4.117 do Código de Brasa).',
      'Pão só se vende com selo; viajante só passa com a gota de sangue registrada na Paliçada.',
      'Os bens do enforcado são confiscados e leiloados para pagar a corda.',
      'Fiança de sangue, lei antiga e quase esquecida: outra pessoa pode assumir a dívida de um condenado, e recebe a barra com a letra D.'
    ],
    castigo: {
      furto: 'Vinte chibatadas no poste da praça, o crime marcado a ferro no rosto e o cartão de ração da família cortado pela metade por uma estação. O valor roubado volta dez vezes, e quem não tem paga em trabalho nas minas.',
      furtoGrave: 'Forca na sexta-feira ao meio-dia, com placa no pescoço e o nome escrito de véspera no quadro de giz da taverna; os bens do enforcado são leiloados para pagar a corda. Em Forca Alta, já se subiu por um pão.',
      pena: 'forca',
      multa: 10
    },
    musica: 'A música de Durnhal é de marcha e de forja: canções em compasso de martelo, cantadas em uníssono, sem harmonia, porque harmonia é cada um fazer uma coisa diferente. Nas minas, os condenados cantam contando golpes de picareta, num ritmo tão fixo que os mortos das galerias acompanham. Nas feiras de sexta há tambor de couro e corneta, e a multidão canta a canção da corda enquanto o carrasco testa a forca com um saco de areia. A única música triste permitida é a reza de fim de dia, e ela não tem melodia: é falada.',
    cancoes: [
      { n: 'Canção da Corda (cantada na feira de sexta)', versos: ['Sobe a escada, um, dois, três,', 'cada degrau é um mês.', 'Quem jurou e não cumpriu', 'paga a corda que pediu.'] },
      { n: 'Martelo de Mina', versos: ['Bate o ferro, bate a pedra,', 'que a montanha não se queixa.', 'Conta o golpe, conta o turno,', 'quem parar, a Lei não deixa.'] },
      { n: 'Ninar da Marca', versos: ['Dorme, que a brasa já esfriou,', 'dorme, que a Lei te anotou.', 'Quem diz verdade dorme quente,', 'quem diz mentira o peito sente.'] }
    ],
    festas: [
      { id: 'durnhal_brasa', n: 'Dia da Primeira Brasa', dia: 7, dur: 1, desc: 'Uma vez por ano, as crianças que fizeram sete anos recebem o Juramento todas juntas, na praça de cada vila e diante da forja de cada cidade.', costume: 'As crianças fazem fila de camisa aberta, dizem as palavras do cidadão e recebem a marca, uma por uma, enquanto as famílias assistem em silêncio. Depois cada uma ganha o bolo do Juramento, e é o único dia do ano em que se vê criança comendo doce em público.', precos: 0, perigo: -2 },
      { id: 'durnhal_recontagem', n: 'A Recontagem', dia: 180, dur: 3, desc: 'No meio do ano, os escrivães percorrem cada casa e conferem nomes, marcas, ofícios e dívidas com o Livro.', costume: 'Ninguém viaja sem necessidade, as tavernas fecham cedo e as caixas de delação transbordam. Quem tem alguma coisa para confessar confessa antes, porque confissão espontânea vale meia pena.', precos: 10, perigo: -1 },
      { id: 'durnhal_forja', n: 'Noite da Forja Acesa', dia: 330, dur: 1, desc: 'Lembra a noite em que a forja do Monte Juramento foi acesa, há trezentos anos.', costume: 'Em todas as vilas os ferreiros mantêm as forjas acesas a noite inteira, e o povo passa diante delas com a mão sobre a marca. Quem tem promessa difícil para fazer faz nessa noite, porque dizem que a marca acende mais forte e mais justa.', precos: 5, perigo: -1 }
    ],
    moeda: {
      po: 'jura (a peça de ouro com a forja cunhada)',
      pp: 'prego',
      pc: 'elo',
      nota: 'Em Durnhal tudo tem preço fixo e recibo: os valores do Código estão escritos em ardósia na porta de cada repartição, pechinchar é suspeito e quem paga demais também. Moeda estrangeira só circula depois de pesada e carimbada na Paliçada. O Banco do Juramento empresta com nota promissória jurada sobre a marca, a única dívida do mundo que ninguém deixa de pagar; as forjas pagam em pão, e as delações pagam em ração dobrada.'
    },
    estrada: [
      'Gaiolas de ferro balançam nos postes da estrada, rangendo. Numa delas ainda há uma placa de madeira: "MENTIU AO JUIZ".',
      'Um sino de patrulha toca ao longe, e todos os viajantes da estrada param e mostram o peito, por reflexo.',
      'Fumaça de forja mancha o céu numa faixa marrom que acompanha o vale.',
      'Uma dupla de juramentados de armadura negra passa em silêncio, de lança em pé. Só um deles olha para o grupo, e anota alguma coisa.',
      'Um marco de ferro numerado a cada légua, com a distância até Ferrumgard gravada em números, e não em palavras.',
      'O vento traz barulho de correntes, de muitas correntes, de algum lugar dentro da montanha.',
      'Uma criança de peito à mostra e marca ainda vermelha cumprimenta os viajantes com um "Juro" muito sério.',
      'Uma carroça de carvão conduzida por uma mulher de avental de couro para no acostamento para deixar passar uma carroça de presos.',
      'Na beira da estrada, um velho vende pedaços de corda de enforcado "contra mentira", a um elo o palmo.',
      'Pinheiros escuros e neve suja. O vento cheira a carvão e a neve.',
      'Uma caixa de delações pregada num poste, no meio do nada, com a fenda gasta de tanto uso.',
      'Um corvo pousado no alto de uma gaiola bica a placa de madeira, como quem tenta ler.',
      'Uma fila de condenados acorrentados pelo pescoço sobe a estrada na direção das minas, cantando baixo em compasso de martelo.',
      'Um posto de controle de madeira: mesa de feltro verde, escrivão de luvas e uma agulha de prata brilhando ao sol.',
      'Uma placa de ferro pregada numa árvore: "AQUI FOI PRESO ARNO KESSEL, QUE DESERTOU. A LEI ESPERA".',
      'O céu clareia como ferro esfriando, de vermelho para cinza.',
      'Uma ponte de pedra com o Código pintado nos parapeitos, artigo por artigo, e os números gastos pelas mãos de quem passa.',
      'Numa curva, um juramentado morto continua de guarda, com a marca brilhando fraca no peito, e pede papel a quem passa.',
      'Uma família inteira caminha de peito descoberto debaixo da neve, porque já está a meio dia de Ferrumgard, e lá a Lei exige.',
      'Gárgulas de pedra com a marca talhada no peito olham a estrada do alto de um arco antigo.',
      'Um menino corre pela estrada com um papel dobrado na mão, na direção da vila. Os adultos se afastam dele.',
      'O chão treme de leve: explosão de mina, longe. Os mineiros que passam nem levantam a cabeça.',
      'Uma barraca de quentão fechada, com o aviso a giz: "SÓ SEXTA".',
      'Uma forca pequena, de vila, sem ninguém, com a corda trocada há pouco. A corda nova brilha amarela contra a madeira preta.',
      'Um escrivão passa a cavalo com dois guardas e uma arca de livros, e quem está na estrada tira o chapéu para a arca, não para ele.',
      'Num paredão de pedra, centenas de nomes riscados com ponta de ferro, e embaixo de cada um uma data e uma palavra: "CUMPRIDO".',
      'Neve cinzenta de fuligem cai devagar e gruda na roupa como cinza fria.',
      'Um mascate de botões de latão grita os preços em números exatos e jura sobre a marca, a cada freguês, que não está mentindo.',
      'Duas mulheres se encontram na estrada, dizem seus números de registro e só então trocam a notícia.',
      'No alto da montanha, a forja do Monte Juramento brilha branca, sem fumaça, como um olho que não pisca.'
    ],
    noite: [
      'O sino de patrulha toca a cada hora, longe e exato, marcando a noite como um relógio.',
      'O frio da montanha desce de madrugada e faz as correntes das gaiolas cantarem.',
      'Alguém do grupo sonha que mentiu e acorda com a mão no peito.',
      'Lanternas de patrulha sobem e descem a estrada, devagar, uma de cada vez.',
      'Ao longe, uma explosão abafada dentro da montanha, e depois o barulho de pedra rolando.',
      'Os pinheiros estalam com o gelo, e cada estalo parece um passo.',
      'Na escuridão, a forja do Monte brilha sozinha, sem fumaça, e é difícil parar de olhar para ela.',
      'Um lobo uiva, outro responde, e depois uma corneta de Ferro responde aos dois.',
      'Na vigia, a neve cai tão quieta que o silêncio pesa nos ouvidos.',
      'Do fundo de um vale sobe o som de picaretas batendo no mesmo ritmo, sem parar, a noite inteira.',
      'Um juramentado de patrulha para na beira do acampamento, olha para o fogo, anota alguma coisa e vai embora sem dizer nada.',
      'A fogueira tem de ser pequena: fogo grande à noite, em Durnhal, é pergunta que alguém vai fazer amanhã.',
      'O vento traz o cheiro de carvão e, por baixo dele, o cheiro das gaiolas da estrada.',
      'Perto do amanhecer, o céu fica da cor de ferro em brasa, e depois cinza de ferro frio.'
    ],
    estalagem: [
      'Na porta do Nó Bem Feito, um quadro de giz anuncia o condenado da próxima sexta, com o nome já escrito.',
      'Ao lado do balcão, a caixa de delações tem a fenda polida de tanto uso; atrás dele, os recibos ficam espetados num prego.',
      'O taverneiro serve a cerveja só depois de ver a marca. Quem não tem bebe água, pelo mesmo preço.',
      'Ninguém fala alto. Quem ri, ri curto, e olha em volta depois.',
      'Na Bigorna Fria, os fregueses sentam de costas para a porta, o que em Ferrumgard é uma forma de confiança.',
      'Um escrevente oferece seus serviços numa mesa do canto a quem não sabe escrever: dois elos a linha, delação ou carta de amor, mesmo preço.',
      'A taverna fecha cedo, porque vela custa caro e quem anda à noite é anotado.',
      'Um homem de luvas brancas bebe sozinho e escreve num caderninho preto. A mesa dele é a única com as cadeiras vazias em volta.',
      'Uma moça pergunta ao noivo, na frente de todos, se ele jura pela marca. Ele jura. A taverna inteira olha para o peito dele, nada acende, e aplaudem.',
      'Na parede, a lista de preços de tudo, inclusive da cadeira: "SENTAR SEM CONSUMIR, UM ELO".',
      'Na sexta, a taverna enche desde cedo de gente com caneca de quentão, e o cheiro de linguiça entra pela janela.',
      'Um velho mineiro conta trinta e uma pedrinhas em cima da mesa, uma por uma, e depois guarda todas de novo no bolso.',
      'Alguém chora num canto, com a cabeça na mesa. Dois fregueses se levantam, mas não para consolar: vão até a caixa de delações.',
      'A taverneira tem um ábaco no balcão e soma tudo em voz alta, e ninguém discute a conta.',
      'Quando um juramentado entra, a conversa não para, mas muda de assunto para o tempo.',
      'O dono mostra, orgulhoso, a medalha de cobre que ganhou aos nove anos por delatar o próprio tio.'
    ],
    lendas: [
      'O Primeiro Capataz: nas galerias velhas das Minas de Durn, um capataz morto ainda cobra produção, estalando o chicote. Os mineiros ouvem à noite e trabalham mais depressa.',
      'A Página Lacrada: dizem que a primeira página do Livro dos Juramentos está lacrada, e que quem a ler vai saber por que a marca prende.',
      'O Enforcado que Chuta: em Forca Alta ninguém morre na corda, chuta-se por até uma semana; mas há um que, dizem, chuta há sete anos, e as crianças ainda levam pedrinhas para ele.',
      'A Aldeia do Fogo: ao norte, numa aldeia em volta de um fogo que nunca apaga, a lei de Ferro não chega. Os soldados que vão até lá voltam diferentes, ou não voltam.',
      'O Sabujo de Sangue: um cão de ferro de barriga de vidro bebe a gota de quem fugiu e o encontra em qualquer lugar do mundo. Gane como dobradiça velha. Eles sempre vêm.',
      'Os Desmarcados: gente que arrancou a marca com faca quente vive nas galerias velhas das minas, dormindo em redes entre os trilhos. A senha deles é "pão quente", e quem diz a senha errada não volta para tentar outra.',
      'A Bigorna que Esfria: no Tribunal de Brasa há uma bigorna que queima a mão de quem jurou em falso e esfria para quem cumpriu. As avós dizem que, no dia em que ela esfriar para todo mundo, nenhuma promessa vai valer mais nada; os juízes dizem que isso é conversa de quem tem medo da bigorna.',
      'O Juiz Sem Mãos: um juiz que assinou uma sentença sem ler teve as mãos queimadas pela própria marca e continuou julgando com a boca, ditando ao escrivão. Os juízes ainda o citam como exemplo de zelo.',
      'O Medo com Cicatriz: há quem jure, baixinho, que a marca não prende nada, que é só medo com cicatriz, e que a pele queima porque o corpo sabe que mentiu. Ninguém repete isso duas vezes.'
    ],
    pequenas: [
      'Uma criança de dez anos recebe uma medalha de cobre do juiz por delatar o pai, e a mãe a leva para casa pela mão, orgulhosa e de olhos secos.',
      'Dois vizinhos encerram uma briga de cerca jurando, cada um, onde fica a divisa. A marca de um deles esquenta, e ele muda de ideia.',
      'Uma padeira carimba cada pão com o selo e conta os pães duas vezes, em voz alta, para a fila ouvir.',
      'Um noivo e uma noiva juram casamento com a mão sobre o prego da capela, e a família de cada um assina como testemunha no livro.',
      'Um velho guarda o "dinheiro da corda" num saco costurado dentro do colchão, para pagar a própria baixa.',
      'Uma mãe ensina o filho a dizer "é provável" em vez de "é", para a marca nunca pegar ele num exagero.',
      'Na feira de sexta, um homem vende pedaços de corda, e um menino vende pedrinhas para jogar no enforcado.',
      'Um ferreiro prega uma ferradura de cabeça para cima na porta de uma gaiola vazia, e todo mundo que passa toca nela.',
      'Uma mulher passa diante da forca com o pão do dia embrulhado num pano e o deixa no degrau. Ninguém viu. Todo mundo viu.',
      'Um soldado novo, de marca ainda em carne viva, treina dizer "Juro" diante do espelho de latão do quartel.',
      'Um homem de gola alta de couro atravessa a praça, e a praça inteira fica em silêncio até ele sumir.',
      'Na Casa dos Pupilos, os órfãos dos enforcados aprendem a ler e a delatar, nessa ordem, e recitam o Código em coro na janela.',
      'Uma mulher pede ao escrivão para anotar que chorou em casa, de porta fechada, porque prefere constar a ser delatada.',
      'Um juiz de toga cinzenta para na rua para corrigir a gramática de uma placa de forca.',
      'Dois mineiros livres dividem a marmita com um condenado acorrentado, sem olhar para ele, e ninguém delata porque os três são da mesma vila.',
      'Uma criança chora na rua. Um guarda se aproxima, pergunta o nome, anota, e só depois pergunta o que aconteceu.',
      'O carrasco de Forca Alta troca a corda toda quinta-feira e cumprimenta o condenado da sexta pelo nome, por educação.',
      'Uma família vende a casa para pagar a baixa da avó e se muda para a casa ao lado, onde agora paga aluguel.',
      'Um homem de fora tenta pechinchar o preço de um chapéu, e o chapeleiro chama o guarda.',
      'Alguém raspou a palavra "QUEBRADO" de uma placa de forca. De manhã a placa está trocada; à noite, alguém raspa de novo.'
    ]
  },

  /* ======================================================================
     AELVARIN
     ====================================================================== */
  aelvarin: {
    povo: 'clareiros (os humanos das aldeias do Dízimo), debaixo dos elfos da Seiva',
    resumo: 'Aelvarin tem dois povos e uma floresta que come o tempo de um deles. Os elfos da Seiva são belos, lentos e eternos, e bebem em taças de cristal os anos destilados dos humanos; os clareiros, nas aldeias do Dízimo, pagam dez anos de vida por aldeia a cada estação, e por isso têm avós de vinte e poucos anos e crianças de cabelo branco. O povo humano vive devagar para gastar menos o que lhe resta, chora baixo porque chorar gasta, e mede a idade pela cor do cabelo, não pelos invernos. Entre eles há os que obedecem à árvore, os que vendem os vizinhos aos Mordomos e os que sonham com fogo, que para os elfos é o pior crime que existe.',
    valores: [
      'Gastar devagar: anos, força e palavras; ninguém corre na Clareira.',
      'Paciência de árvore: o que não se pode mudar se aguenta, porque ninguém pode ter raiva de uma árvore.',
      'A família acima da aldeia: pagar os anos de um filho é o maior amor que existe.',
      'Esconder o que se tem: cabelo escuro, criança forte, vontade de fogo.',
      'Lembrar os nomes de quem pagou tudo.',
      'Entre os elfos: beleza, lentidão e gosto refinado; pressa é coisa de gente que morre.',
      'Entre os rebeldes: melhor queimado do que bebido.'
    ],
    tabus: [
      'Acender fogo grande, ou fogo à toa: para os elfos, fogo é o pior crime que existe, e a aldeia inteira paga.',
      'Tocar um elfo sem ser chamado: eles acham sujo.',
      'Gritar diante de um elfo: elfos não gritam.',
      'Chorar alto: chorar gasta, e as crianças aprendem isso antes de andar.',
      'Falar mal do Mordomo em público: o nome volta na lista, três vezes.',
      'Recusar o brinde do hóspede numa casa élfica.',
      'Lembrar de um rebelde em voz alta: nas raízes, lembrar de um rebelde é virar um.',
      'Cortar árvore viva, nem que seja para lenha.',
      'Pintar o cabelo de branco para fingir que já pagou; pintar de escuro para parecer moço é pior ainda.',
      'Perguntar a idade de alguém em voz alta.'
    ],
    saudacoes: [
      '"Que a árvore te esqueça." (a saudação humana: que ela não te escolha)',
      '"Quantos te restam?" (pergunta íntima, só entre amigos; responde-se com os dedos, nunca em voz alta)',
      'Tocar o próprio cabelo e depois o peito: "eu ainda tenho".',
      '"Seiva clara." (a saudação élfica cortês, dita sem olhar para humanos)',
      'Entre elfos, inclinar a cabeça devagar, muito devagar, e esperar que o outro termine o gesto primeiro.',
      'Entre os Raízes Partidas, mostrar de relance o pulso com a raiz rachada.'
    ],
    despedidas: [
      '"Que te sobrem anos."',
      '"Vai devagar." (vai com cuidado e volta velho)',
      '"Até a outra estação." (até a próxima colheita, quando se saberá quem ficou)',
      'Amarrar uma fita azul no pulso de quem parte, da mesma cor das fitas que se amarram nas cascas da árvore da praça.',
      'Os elfos não se despedem: param de falar e se voltam para outra coisa, e o humano entende que acabou.'
    ],
    expressoes: [
      '"Já pagou." (morreu, ou foi drenado, ou as duas coisas)',
      '"Foi para a árvore." (morreu drenado na colheita)',
      '"Subiu na árvore." (foi enforcado pelos pulsos no Bosque)',
      '"Seiva rala!" (xingamento: velho inútil, gente sem valor nenhum)',
      '"Mordomo!" (xingamento: traidor, delator, gente que come pão de trigo)',
      '"Cabelo de criança." (privilegiado, que nunca pagou)',
      '"Anos gordos." (gente moça e forte, ou coisa valiosa; dito com inveja)',
      '"Humanos." (dito pelos elfos, para ninguém, quando um humano os ofende)',
      '"Pela fita!" (espanto humano, em voz baixa)',
      '"Cabeça é cabeça." (de caçador do Dízimo: não importa de quem)',
      '"Queima!" (palavrão de rebelde, nunca dito perto de elfo)',
      'Os clareiros falam baixo, devagar e com poucas palavras, e começam muitas frases com "se der tempo".',
      'Dizem a idade em duas: "tenho vinte e seis, cara de sessenta". A primeira é a vida; a segunda, o que sobrou dela.'
    ],
    proverbios: [
      '"Ninguém pode ter raiva de uma árvore."',
      '"Uma árvore que escolhe é mais fácil de suportar que um vizinho que escolhe."',
      '"Esconder é o que mantém vivo quem ainda está vivo."',
      '"Ninguém lembra de quem foge."',
      '"Melhor queimado do que bebido."',
      '"Árvore é madeira. Madeira queima."',
      '"A conta sempre chega no dia seguinte, e sempre para quem mora nas raízes."',
      '"Criança que corre paga em dobro."',
      '"Quem chora gasta, quem ri gasta, quem espera economiza."',
      '"O elfo não tem pressa porque o tempo dele é nosso."',
      '"Cabelo branco não mente."',
      '"A árvore escolhe; o Mordomo anota."'
    ],
    juramentos: [
      '"Juro pelos anos que me restam." (jura grave: quem quebra, dizem, perde todos de uma vez)',
      '"Pela fita do meu pai." (jura sobre um morto que pagou tudo, apontando a árvore das cascas)',
      '"Que eu vá para a árvore se eu mentir."',
      'Entre os Raízes Partidas, jura-se com a faca encostada na tatuagem do pulso: "uma só para traidores".',
      '"Palavra de Imperatriz se cumpre." (a única jura que os elfos fazem diante de humanos, e não é deles: é dela)'
    ],
    forasteiros: 'Os clareiros recebem forasteiros com uma cortesia triste e uma pergunta escondida: quantos anos tem esse estranho, e quanto eles valem. Estrangeiro é ao mesmo tempo perigo e moeda, porque dez anos de estrangeiro tiram um nome da lista, e há Mordomos que fazem a conta assim que um viajante entra na aldeia. Os elfos recebem todo mundo com o brinde do hóspede, uma taça de cristal com um ano da safra da Clareira que é falta de educação recusar, e o que dá medo é justamente que recebam todo mundo.',
    nomes: {
      m: ['Abner', 'Arlo', 'Benno', 'Corin', 'Danel', 'Davo', 'Emer', 'Ezra', 'Faro', 'Fino', 'Hobe', 'Jory', 'Kel', 'Lenno', 'Mabo', 'Nando', 'Oren', 'Quim', 'Rulo', 'Silo', 'Tavo', 'Tobin', 'Ulmo', 'Wim'],
      f: ['Alda', 'Amora', 'Avelã', 'Bétula', 'Brisa', 'Cidra', 'Cora', 'Eva', 'Faia', 'Giesta', 'Hera', 'Ila', 'Jana', 'Linde', 'Malva', 'Murta', 'Nora', 'Olga', 'Petra', 'Rama', 'Romã', 'Sálvia', 'Tília', 'Urze'],
      sobrenomes: ['Musgo', 'Carvalhal', 'Freixo', 'Bolota', 'Choupo', 'Azevinho', 'Espinheiro', 'Amieiro', 'Castanho', 'Folhado', 'Lenho', 'Toco', 'Cepa', 'Orvalho', 'Urtiga', 'Medronho', 'Tojo', 'Giestal', 'Vimeiro', 'Raizame', 'Galhada', 'Sombral', 'Cortiça', 'Silvado'],
      extra: {
        povo: 'elfos da Seiva (nomes longos e lentos; casas com nomes compostos)',
        m: ['Aelor', 'Elandir', 'Faelan', 'Ithuren', 'Lorithel', 'Maelis', 'Naeron', 'Orivel', 'Saelan', 'Thalor', 'Ylandor', 'Iserath'],
        f: ['Aerwen', 'Celenwe', 'Faelwen', 'Ilythra', 'Lunwe', 'Maerith', 'Nelwen', 'Oriel', 'Sylanthe', 'Thaewen', 'Yselle', 'Elunara'],
        sobrenomes: ['Solverde', 'Auriflor', 'Cristalva', 'Lunarbo', 'Pratafolha', 'Brancaluz', 'Douramel', 'Sempreflor', 'Orvalhada', 'Altaseiva']
      }
    },
    aparencia: [
      'Rosto de vinte anos com rugas de sessenta, e mãos de velha que ainda não aprenderam a ser velhas.',
      'Criança de cabelo branco como fio de algodão, andando devagar como uma avó.',
      'Cabelo castanho escondido debaixo de lenço, porque cabelo escuro é sinal de quem ainda não pagou.',
      'Uma pequena cicatriz redonda na nuca, logo abaixo do cabelo, ou várias, em fila.',
      'Uma fita azul desbotada amarrada no pulso.',
      'Costas curvadas de carregador de vinte anos.',
      'Coleira de casca no pescoço, com um bico de prata na nuca e uma gota dourada pendurada: criado das raízes.',
      'Tatuagem de raiz rachada no pulso, meio escondida pela manga.',
      'Olhos claros e cansados, que piscam devagar para economizar.',
      'Roupa de linho cru e casca batida, sem tingir.',
      'Elfo de pele lisa como madeira encerada, sem uma ruga, belo de um jeito que cansa os olhos.',
      'Elfo de manto verde com um estojo de couro cheio de cânulas de prata e frascos de cristal.',
      'Dedos élficos dourados de lamber seiva dos canais.',
      'Elfo que se move tão devagar que parece estar posando para um retrato.',
      'Mordomo bem alimentado, de bochechas rosadas, com o brasão dos Mordomos no peito e filhos de cabelo escuro.',
      'Caçador do Dízimo com rede de corda trançada com espinho e um berrante no cinto.',
      'Dentes amarelados cedo demais e unhas com manchas brancas.',
      'Podador de dezenove anos e cabelo branco, com faca de poda na cintura e cheiro de resina.'
    ],
    roupas: 'Os clareiros vestem linho cru, casca de árvore batida até ficar macia e a lã das poucas ovelhas que os elfos deixam criar, tudo sem tingir, porque tinta é luxo e cor chama a atenção dos Mordomos. As mulheres cobrem o cabelo com lenço, e tirar o lenço é gesto de intimidade ou de afronta. Os criados de Coração-de-Seiva usam a coleira de casca e uma túnica verde-escura de servo. Os elfos vestem tecidos que parecem folhas vivas, verdes e dourados, que nunca sujam e nunca rasgam, e alguns usam joias de seiva endurecida que brilham por dentro.',
    arquitetura: 'As aldeias humanas ficam em clareiras abertas a machado, com casas de madeira escura e telhado de musgo, baixas e próximas, todas viradas para a árvore da praça. Não há chaminé: o fogo de cozinha é pequeno, num buraco de pedra no chão com tampa, para que a fumaça não suba e não ofenda ninguém. Os elfos não constroem, fazem crescer: suas casas são árvores ocas, galerias de madeira viva e pontes de raiz, com janelas que se abrem e se fecham como estômatos. Em Coração-de-Seiva, os elfos moram nos galhos altos, os servos nas raízes e os Mordomos exatamente no meio.',
    oficios: [
      'Lenhador, só de árvore morta e com licença',
      'Tecelã de casca',
      'Parteira',
      'Mordomo da Colheita',
      'Caçador do Dízimo',
      'Criado de raiz em Coração-de-Seiva',
      'Menino de recados, treinado desde os seis anos',
      'Coletor de mel',
      'Talhador de passarinhos de madeira',
      'Moleiro de bolota',
      'Sacerdote da Seiva, que colhe e destila (só elfos)',
      'Jardineiro de árvores despertas',
      'Podador, que queima de noite as árvores de colheita',
      'Guia de fugitivos pela trilha do Bosque'
    ],
    comidas: [
      { n: 'Pão de bolota', desc: 'Farinha de bolota escura, amarga e pesada, assada em pedra. Pão de trigo é coisa de Mordomo.' },
      { n: 'Sopa de urtiga', desc: 'Urtiga colhida de luvas, fervida até perder a raiva e engrossada com farinha de bolota. A sopa de todas as aldeias.' },
      { n: 'Cogumelo de tronco', desc: 'Cogumelos que crescem nos troncos das árvores velhas, assados no fogo de buraco, com sal quando há.' },
      { n: 'Fruta que não apodrece', desc: 'As frutas das árvores élficas ficam maduras por anos sem estragar. Os clareiros comem com medo e com fome, e dizem que têm gosto de vela.' },
      { n: 'Mel de flor de carne', desc: 'Mel escuro e enjoativo das abelhas que pousam nas flores de perfume de carne. Cura tosse e dá pesadelo.' },
      { n: 'Ovo de domingo', desc: 'A galinha se cria para pagar suborno ao Mordomo; quando sobra um ovo, é dia de festa, e ele é dividido entre a família inteira.' },
      { n: 'Raiz assada de clareira', desc: 'Tubérculo branco e doce, desenterrado com cuidado para não ofender as árvores vizinhas.' },
      { n: 'Iguarias de banquete élfico', desc: 'Pétalas cristalizadas, frutas de pele dourada, pão de luz que se desfaz na boca. Os criados que servem dizem que não matam a fome de ninguém, só de quem não tem fome.' }
    ],
    bebidas: [
      { n: 'Seiva', desc: 'O líquido dourado dos canais de Coração-de-Seiva, feito de anos humanos destilados. Os elfos bebem em taças de cristal e discutem as safras como vinho; dizem que a de criança anda doce demais. Tem gosto de pão quente, de leite, de um dia de sol no campo, e no fundo, de suor.' },
      { n: 'Água de chuva', desc: 'A bebida dos humanos e dos raros elfos que recusam a seiva, recolhida em folhas largas e guardada em cabaça.' },
      { n: 'Vinho de amora', desc: 'Doce, roxo e fraco, fermentado em segredo nos porões e bebido nos dias de fita.' },
      { n: 'Aguardente de bolota', desc: 'Forte, marrom e áspera. Bebida de caçador do Dízimo, de manhã cedo.' },
      { n: 'Chá de casca', desc: 'Fervido com a casca de uma árvore morta, amargo, é o que se dá a quem acabou de pagar o Dízimo, para o corpo não perceber de uma vez o que perdeu.' }
    ],
    fe: {
      n: 'A Paciência da Raiz',
      desc: 'Os clareiros dizem que a árvore escolhe, e por isso fazem a fila sem que ninguém mande; a fé da região é essa obediência triste, misturada a uma lembrança que ninguém quer perder. Antes do Dízimo, contam as parteiras velhas, metade das crianças nascia morta, e as mortas não ficavam paradas; hoje elas nascem chorando, todas, e muita gente acha que isso vale os anos. Os sacerdotes da Seiva ensinam que os anos colhidos voltam à raiz de todas as coisas, as avós ensinam que um dia a árvore devolve, e os Podadores ensinam que árvore é madeira e madeira queima. Nenhum dos três tem templo nas aldeias: só a árvore da praça.',
      ritos: [
        'A fila: no dia da colheita, a aldeia faz fila sem que ninguém mande, de nuca à mostra, e conta em voz baixa cada ano que sai.',
        'A fita da casca: os parentes de quem pagou tudo penduram o morto pelos pulsos na árvore da praça e amarram nele uma fita da cor da família.',
        'Devolver o nome: ao anoitecer, as famílias vão à árvore e sussurram o nome dos seus para as cascas, que repetem o próprio nome sem parar, para que nenhuma esqueça.',
        'O sinal da parteira: três batidas na madeira do berço e um sopro na nuca do recém-nascido, para afastar o azar e esconder a criança da árvore por mais um ano.',
        'O padre das correntes: quando um bebê nasce sem chorar, a família manda chamá-lo, e ninguém fala do assunto depois.',
        'A queima escondida: os rebeldes roubam cascas da árvore da praça e as queimam à noite com resina, longe da aldeia. É crime, e é a coisa mais próxima de um enterro que existe em Aelvarin.'
      ]
    },
    mortos: 'Em Aelvarin a Morte não leva nem os que pagaram tudo: quem é drenado até o fim vira casca, um corpo seco e leve como papel que não apodrece e sussurra o próprio nome sem parar. Os parentes penduram a casca pelos pulsos na árvore da praça, como roupa no varal, com uma fita da cor da família, e a visitam ao anoitecer para sussurrar o nome de volta. Os outros mortos, de doença ou de uma velhice que chegou cedo demais, são enterrados ao pé das árvores, que crescem devagar em volta deles. Só o fogo dá morte de verdade, e o fogo é o maior crime que os elfos conhecem, de modo que os clareiros que queimam os seus fazem isso à noite, longe, e mentem depois.',
    leis: [
      'Cada aldeia humana entrega dez anos de vida por estação, colhidos pelos sacerdotes da Seiva; o Mordomo da Colheita escreve a lista.',
      'Fogo grande é o pior crime: a aldeia inteira paga, em anos dobrados.',
      'Fugir do Dízimo dá forca pelos pulsos no Bosque dos Enforcados, como manda a lei élfica, e o delator do fugitivo ganha isenção.',
      'Rebelião se castiga ao acaso: vinte servos pendurados e a cota das aldeias dobrada.',
      'Isenção se compra com papel de selo dourado; anos de estrangeiro valem mais, e dez deles tiram um nome da lista.',
      'Humano não toca em elfo sem ser chamado.',
      'Árvore viva não se corta; lenha só de árvore morta, com licença do Mordomo.',
      'A caça é dos elfos, e quem caça sem licença paga em anos.'
    ],
    castigo: {
      furto: 'O ladrão tem a nuca riscada com espinho, uma marca que diz aos sacerdotes da Seiva para colher dele primeiro, e paga em anos, na próxima colheita, o triplo do que levou. Se roubou de elfo, a família perde também a isenção que tiver.',
      furtoGrave: 'Roubar seiva, frasco de colheita ou fogo: o ladrão sobe na árvore, pendurado pelos pulsos no Bosque dos Enforcados, com uma placa de cobre no peito dizendo o crime e o nome de quem o entregou.',
      pena: 'marca',
      multa: 3
    },
    musica: 'A música humana de Aelvarin é sussurrada: cantigas de ninar, contas de colheita e listas de nomes cantadas de boca quase fechada, porque canção alta chama atenção e gasta fôlego. As crianças talham apitos de madeira que imitam passarinhos, e nas noites de fita a aldeia toca flautas de casca tão baixo que só se ouve de perto. A música élfica é outra coisa: harpas de raiz viva, vozes que sustentam uma nota só por horas e canções que levam uma estação inteira para terminar, que os humanos ouvem de longe sem entender e sem conseguir parar de ouvir.',
    cancoes: [
      { n: 'Conta da Colheita (cantada na fila)', versos: ['Um ano para a raiz, um ano para a flor,', 'um ano para o elfo, que não sente dor.', 'Conta baixinho, conta devagar,', 'quem conta depressa não volta a contar.'] },
      { n: 'Ninar de Cabelo Branco', versos: ['Dorme, menina de cabelo de neve,', 'que a árvore é grande e a noite é breve.', 'Se ela chamar, não diz que é você,', 'diz que é o vento, que ninguém vê.'] },
      { n: 'Canção da Poda (dos Podadores, nunca cantada perto de aldeia)', versos: ['Faca de poda, resina e carvão,', 'o que eles plantam não cresce mais, não.', 'Árvore é madeira, madeira é calor,', 'melhor queimado que bebido, senhor.'] }
    ],
    festas: [
      { id: 'aelvarin_fitas', n: 'Dia das Fitas Novas', dia: 15, dur: 1, desc: 'No começo da primavera, quando as fitas das cascas estão desbotadas do inverno.', costume: 'As famílias trocam as fitas das cascas da árvore da praça, cada uma da cor da sua casa, e passam a tarde sussurrando nomes. É o único dia em que os clareiros cantam juntos, baixinho, e bebem vinho de amora sem esconder.', precos: -10, perigo: 0 },
      { id: 'aelvarin_solsticio', n: 'Banquete do Solstício', dia: 135, dur: 1, desc: 'Em Coração-de-Seiva, os elfos bebem numa galeria aberta para as nuvens a seiva mais fina do ano, servida em jarras de cristal com rótulos escritos à mão.', costume: 'Os servos de cabelo branco ficam atrás dos convidados, de cabeça baixa, e não comem nada até o último elfo se levantar. Nas aldeias, no mesmo dia, as famílias jejuam de propósito, e quem pergunta por quê ouve: "para não sobrar nada para ninguém beber".', precos: 30, perigo: -1 },
      { id: 'aelvarin_colheita', n: 'A Colheita de Outono', dia: 200, dur: 2, desc: 'A maior das quatro colheitas do ano, quando os sacerdotes da Seiva chegam ao amanhecer com cânulas de prata e frascos de cristal. As outras três, uma por estação, são menores e mais silenciosas.', costume: 'Na véspera, a aldeia apaga as velas e escuta a lista sendo lida na janela do Mordomo, com o ouvido colado na madeira. De manhã, faz fila sem que ninguém mande. À tarde ninguém trabalha, e as famílias se sentam juntas para ver quem ficou de cabelo mais branco.', precos: 20, perigo: 0 }
    ],
    moeda: {
      po: 'folha dourada (a moeda nova, cunhada com a folha da Seiva)',
      pp: 'folha branca',
      pc: 'bolota',
      nota: 'Os elfos pagam em moeda de folha e cobram em anos, e todo humano de Aelvarin carrega uma dívida de dízimo, tenha ou não um cobre no bolso. Entre os clareiros, o suborno ao Mordomo se paga em ovos, pano e lenha toda semana, e a isenção vem num papel de selo dourado que vale mais que qualquer bolsa. Fala-se de preço em anos: "isso me custou dois anos", "esse cavalo vale um ano gordo".'
    },
    estrada: [
      'Folhas que brilham como pele molhada se fecham devagar quando alguém passa por baixo.',
      'Raízes atravessam a trilha e, olhando de novo, parecem ter mudado de lugar.',
      'Um perfume enjoativo de flor e carne enche o ar por meia légua, e as moscas não pousam em nada.',
      'Um pássaro canta com voz de mulher uma frase só, sempre a mesma, e ninguém consegue entender as palavras.',
      'Uma menina de cabelo branco carrega um feixe de lenha morta na beira da estrada, parando a cada dez passos.',
      'Uma árvore à beira do caminho tem um rosto na casca, de boca aberta, e de dentro dela vem um som de fole furado.',
      'Uma coleira de casca abandonada no chão, com o bico de prata ainda brilhando.',
      'Três caçadores do Dízimo descansam à sombra, de berrante no cinto, e cumprimentam o grupo com um sorriso de quem calcula.',
      'Um elfo de manto verde passa a cavalo tão devagar que o cavalo parece estar sonhando, e não olha para ninguém.',
      'Um toco coberto de flores frescas, como um altar, no meio de uma trilha que não leva a lugar nenhum.',
      'Uma placa de cobre pregada num tronco, com nome, crime e, no fim, a palavra "ISENÇÃO".',
      'Luz dourada escorre por entre as folhas, quente e grossa como mel, e por um instante tudo parece bom.',
      'Um homem de vinte anos e barba branca racha lenha morta, um golpe a cada respiração.',
      'Pétalas brancas no chão, que não murcham nem pisadas.',
      'Uma dríade de pele de casca observa do alto de um galho; quando o grupo olha de novo, é só um galho.',
      'Numa clareira, uma aldeia de casas baixas virada para uma árvore enorme de casca branca, cheia de coisas penduradas pelos pulsos que, de longe, parecem roupa no varal.',
      'O chão da floresta é tão macio que os passos não fazem barulho, e o silêncio começa a incomodar.',
      'Uma fileira de árvores novas e finas crescendo juntas, de duas em duas, entrelaçadas, como casais.',
      'Um criado de coleira corre por uma trilha estreita segurando um frasco de cristal com as duas mãos, sem olhar para os lados.',
      'Aranhas do tamanho de cães tecem teias entre os troncos, e as teias brilham com gotas douradas.',
      'Uma mulher de lenço branco pergunta, sem cumprimentar, quantos anos os viajantes têm. Depois pede desculpa e vai embora depressa.',
      'Um tronco caído e oco, com marcas de fogo escondidas debaixo de musgo plantado por cima.',
      'O vento passa pelas folhas com um som de gente respirando fundo, a floresta inteira ao mesmo tempo.',
      'Na beira da estrada, um velho de verdade, de rugas e de anos, toma sol. Os clareiros que passam o olham com inveja.',
      'Um passarinho de madeira talhada, pequeno e perfeito, deixado em cima de uma pedra.',
      'Um fio finíssimo de fumaça sobe de algum lugar fundo na mata, e o clareiro que passa finge não ver.',
      'Galhos baixos se abrem sozinhos para um elfo passar e se fecham de novo atrás dele.',
      'O ar fica doce demais, como fruta passada, e depois amargo, como seiva fermentada.',
      'Uma família de fugitivos de cabelo branco atravessa a trilha correndo e some no mato sem fazer barulho.',
      'Ao longe, acima de tudo, a copa de Coração-de-Seiva se perde nas nuvens, e à noite brilha por dentro como uma lanterna.'
    ],
    noite: [
      'A floresta não fica escura: fica dourada, com um brilho fraco que vem de dentro das árvores.',
      'Raízes se mexem debaixo das mantas, devagar, como quem se ajeita para dormir.',
      'O fogo do acampamento tem de ser pequeno e coberto; até uma chama baixa faz as folhas em volta se fecharem.',
      'Pássaros cantam com voz humana a noite inteira, e às vezes dizem nomes.',
      'Lá pela meia-noite, um berrante de caçador soa longe, e outro responde.',
      'O perfume de flor e carne fica mais forte com o sereno e dá sonho de banquete.',
      'Um sussurro sem fim vem de uma árvore próxima, sempre a mesma palavra, que deve ser um nome.',
      'Olhos de duas flores brancas brilham entre os troncos a três metros do chão, e não piscam.',
      'Na vigia, a sensação de ter envelhecido um pouco desde o anoitecer, sem motivo nenhum.',
      'Pétalas brancas caem sobre o acampamento, embora não haja árvore florida por perto.',
      'Uma risada élfica, longe e bonita, faz todo mundo se encolher.',
      'De madrugada, o chão inteiro pulsa uma vez, fundo, como um coração enorme.',
      'O orvalho que pinga das folhas é morno e levemente doce, e ninguém quer saber por quê.',
      'Perto do amanhecer, uma criança chora em algum lugar da mata, baixinho, do jeito que se aprende a chorar na Clareira.'
    ],
    estalagem: [
      'No Ano Perdido, ninguém tem a idade que aparenta, e o estalajadeiro de barba branca tem vinte e oito anos.',
      'O estalajadeiro limpa os copos, fala baixo e conta os anos dos fregueses pela cor do cabelo, por hábito.',
      'Numa mesa, uma avó de vinte e dois anos dá papa de bolota a um neto de quatro, que tem mais rugas do que ela.',
      'Alguém pergunta ao forasteiro quantos anos ele tem, e a sala inteira fica quieta esperando a resposta.',
      'O Mordomo da aldeia entra, pede pão de trigo e come sozinho, e a conversa morre em volta dele como fogo sem lenha.',
      'Na Folha Eterna, os criados servem água de chuva aos humanos e seiva aos elfos, nos mesmos copos de cristal.',
      'Um elfo pergunta ao grupo, educadamente, de que região é a safra deles, como quem fala de vinho.',
      'O fogo da lareira é pequeno, numa grade de pedra fechada, e quem chega perto demais é avisado com um toque no ombro.',
      'Uma moça de lenço castanho é puxada de leve pela mãe para longe da janela, para que ninguém de fora veja a cor do cabelo dela.',
      'Um caçador do Dízimo paga uma rodada de aguardente de bolota para a sala inteira. Ninguém bebe.',
      'Num canto, dois homens jogam dados de osso apostando anos, e o que perde ri de um jeito que ninguém imita.',
      'Um menino de recados entra correndo, entrega ao estalajadeiro um bilhete de selo dourado e sai antes que alguém pergunte nada.',
      'O vinho de amora é servido em canecas de barro escondidas debaixo do balcão, e só para quem pede baixinho.',
      'Na parede, um passarinho de madeira pendurado para cada pessoa da casa que pagou tudo. São sete.',
      'Quando alguém diz "fogo" em voz alta, mesmo falando de cozinha, todos olham para a porta.'
    ],
    lendas: [
      'A Mãe dos Galhos: uma enforcada do Bosque virou árvore e floresce em pétalas brancas que não murcham. Só mata caçador do Dízimo, e sempre sabe qual é.',
      'A Árvore que Sussurra: dizem que a árvore da praça da Clareira sussurra à noite os nomes dos próximos colhidos, e que nunca errou.',
      'O Jardim dos Velhos: em algum terraço esquecido de Coração-de-Seiva há árvores cinzentas e tortas que um dia foram elfos, elfos que pararam de beber.',
      'A Fiandeira: numa torre de madeira viva, ao norte, ouve-se dia e noite uma roda de fiar. Dizem que ela fia os anos de quem morre de velho, e que os elfos têm medo dela.',
      'Os Barris que Não Acabam: os criados juram que os barris da adega debaixo das raízes nunca esvaziam, por mais que os elfos bebam.',
      'O Tempo Antes da Fila: as parteiras mais velhas contam que, antes do Dízimo, metade das crianças nascia morta e mordia. Os jovens acham que é história para fazê-los aceitar a fila, e as parteiras mostram a cicatriz de dente na mão.',
      'O Elfo Velho: dizem que existe um único elfo velho em Aelvarin, de bengala e rugas, e que os outros elfos olham para ele como os humanos olham um enforcado.',
      'A Raiz que Bate: os sacerdotes dizem que a grande árvore de Coração-de-Seiva tem uma raiz que vai mais longe do que qualquer estrada e que bate como um coração. As avós dizem que, se ela parar, as feridas vão demorar a fechar em toda parte; os Podadores dizem que é mentira de elfo para ninguém queimar a árvore.'
    ],
    pequenas: [
      'Uma mãe raspa a cabeça da filha de cabelo castanho e diz a todos que foi por causa de piolho.',
      'Um menino de nove anos e cabelo branco ensina o avô, de vinte e cinco, a talhar passarinhos de madeira.',
      'Uma família leva ovos ao Mordomo toda semana, e a galinha que os põe é a coisa mais bem cuidada da casa.',
      'Um elfo molha os dedos no canal dourado e lambe, distraído, no meio de uma frase, como quem come uma uva.',
      'Uma viúva amarra uma fita azul nova na casca do marido e conversa com ele sobre o preço da lã.',
      'Uma parteira bate três vezes na madeira do berço e sopra a nuca do recém-nascido, e a mãe agradece em silêncio.',
      'Um caçador do Dízimo, que já foi fugitivo, ensina a filha de cabelo castanho a nunca dizer de onde vem a comida.',
      'Dois namorados contam um para o outro, nos dedos, quantos anos acham que ainda têm, e decidem casar logo.',
      'Um criado das raízes varre uma ponte de raiz o dia inteiro, e as folhas não param de cair, porque a ponte está viva.',
      'Uma velha de vinte e oito anos senta na porta e conta às crianças como era ter os joelhos bons.',
      'Na véspera da colheita, uma aldeia inteira apaga as velas e escuta a lista com o ouvido colado na parede.',
      'Um Mordomo dá um pão de trigo a uma criança faminta, e no dia seguinte o nome da mãe dela está na lista.',
      'Um elfo jovem, de trezentos anos, pergunta a um humano o que é pressa, com curiosidade sincera.',
      'Uma menina tira o lenço na praça e mostra o cabelo branco com orgulho: pagou pela irmã.',
      'Um homem queima no fundo do quintal uma lasca de madeira, uma só, só para ver o fogo, e chora de alegria e de medo.',
      'Os filhos do Mordomo brincam de correr na praça, e as outras crianças, sentadas, ficam olhando.',
      'Um sacerdote élfico explica com paciência que aquilo não é crueldade, é jardinagem, e parece acreditar no que diz.',
      'Na trilha, alguém deixou um sapato pequeno de couro sobre uma pedra, com a ponta virada para a saída da floresta.'
    ]
  }
};

/* ---------- Utilitários puros (sem DOM). rnd: função opcional que devolve [0, 1); padrão Math.random. ---------- */
const CULTURAS_util = {
  ESTACOES: ['primavera', 'verão', 'outono', 'inverno'],
  PENAS: ['mao', 'multa', 'acoite', 'tronco', 'exilio', 'divida', 'forca', 'marca'],
  _r(rnd) { return typeof rnd === 'function' ? rnd() : Math.random(); },
  /* dia da crônica (1, 2, 3...) para dia do ano (1..360) */
  diaDoAno(diaJogo) { const d = Math.floor(diaJogo || 1); return (((d - 1) % 360) + 360) % 360 + 1; },
  estacao(diaJogo) { return CULTURAS_util.ESTACOES[Math.floor((CULTURAS_util.diaDoAno(diaJogo) - 1) / 90)]; },
  luaNova(diaJogo) { return (CULTURAS_util.diaDoAno(diaJogo) - 1) % 30 === 0; },
  de(reg) { return CULTURAS[reg] || null; },
  sortear(lista, rnd) {
    if (!lista || !lista.length) return null;
    return lista[Math.floor(CULTURAS_util._r(rnd) * lista.length) % lista.length];
  },
  /* uma frase de um campo de lista (estrada, noite, estalagem, pequenas, lendas, proverbios...) */
  frase(reg, campo, rnd) { const c = CULTURAS[reg]; return c ? CULTURAS_util.sortear(c[campo], rnd) : null; },
  /* n frases distintas do mesmo campo */
  frases(reg, campo, n, rnd) {
    const c = CULTURAS[reg]; if (!c || !Array.isArray(c[campo])) return [];
    const pool = c[campo].slice(), out = [];
    while (pool.length && out.length < n) out.push(pool.splice(Math.floor(CULTURAS_util._r(rnd) * pool.length) % pool.length, 1)[0]);
    return out;
  },
  /* nome completo de PNJ: sexo 'm', 'f' ou qualquer outra coisa para sortear */
  nome(reg, sexo, rnd) {
    const c = CULTURAS[reg]; if (!c) return '';
    const s = sexo === 'm' || sexo === 'f' ? sexo : (CULTURAS_util._r(rnd) < 0.5 ? 'm' : 'f');
    return `${CULTURAS_util.sortear(c.nomes[s], rnd)} ${CULTURAS_util.sortear(c.nomes.sobrenomes, rnd)}`;
  },
  aparencia(reg, n, rnd) { return CULTURAS_util.frases(reg, 'aparencia', n || 2, rnd); },
  /* festa em andamento na região no dia da crônica (ou null) */
  festaDoDia(reg, diaJogo) {
    const c = CULTURAS[reg]; if (!c) return null;
    const d = CULTURAS_util.diaDoAno(diaJogo);
    return c.festas.find(f => ((d - f.dia + 360) % 360) < f.dur) || null;
  },
  festasAtivas(diaJogo) {
    const out = [];
    for (const reg of Object.keys(CULTURAS)) { const f = CULTURAS_util.festaDoDia(reg, diaJogo); if (f) out.push({ reg, festa: f }); }
    return out;
  },
  proximaFesta(reg, diaJogo) {
    const c = CULTURAS[reg]; if (!c || !c.festas.length) return null;
    const d = CULTURAS_util.diaDoAno(diaJogo);
    let melhor = null, falta = 999;
    for (const f of c.festas) { const x = (f.dia - d + 360) % 360; if (x < falta) { falta = x; melhor = f; } }
    return { festa: melhor, emDias: falta };
  },
  /* castigo local para um furto de valor (em po); grave: furto grave */
  castigo(reg, valor, grave) {
    const c = CULTURAS[reg]; if (!c) return null;
    const k = c.castigo;
    return { texto: grave ? k.furtoGrave : k.furto, pena: k.pena, multa: Math.max(1, Math.round((valor || 0) * k.multa)) };
  }
};
