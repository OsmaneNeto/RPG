/* Crônicas de Vaelmor — culturas regionais (parte 3): Marés Cinzentas e o Limiar.
   Acrescenta ao objeto criado em culturas.js. Formato e calendário descritos no topo de culturas.js. */
'use strict';

Object.assign(CULTURAS, {
  /* ======================================================================
     MARÉS CINZENTAS
     ====================================================================== */
  mares_cinzentas: {
    povo: 'ilhéus das Marés (pescadores das ilhas cinzentas)',
    resumo: 'Nas Marés Cinzentas, a cada lua nova, uma criança de cada ilha é amarrada a uma pedra furada e entregue ao mar, para que o Véu entre os vivos e os mortos continue fechado, e os ilhéus vivem a vida inteira em volta dessa conta. Os pescadores rezam para não ter filhos, chamam as crianças por apelidos de peixe feio para o mar não querer, e só lhes dão o nome de batismo quando elas saem do pote, aos doze anos. É um povo calado, de luto permanente e de solidariedade feroz entre viúvas, que não enforca ninguém porque o mar faz isso por eles, e que tem medo de sino, de luz no farol e de dizer em voz alta o nome de quem foi para as pedras. Por baixo do silêncio, há quem esconda famílias no porão de barcos em noite sem lua, e há quem venda as pérolas que crescem no fundo.',
    valores: [
      'Silêncio: o mar escuta, e o que se diz alto ele cobra.',
      'A conta do mar: tudo o que se tira da água se paga, cedo ou tarde.',
      'As viúvas acima de todos: a bolsa do condenado vai para elas, e o primeiro peixe da semana também.',
      'Esconder o que se ama: filho, pérola, barco bom.',
      'Paciência de rede: esperar a maré certa, a lua certa, a hora certa de falar.',
      'A ilha contra o continente, e a família contra a ilha quando é a lua nova da família.',
      'Entre os contrabandistas: noite sem lua é de quem tem coragem.'
    ],
    tabus: [
      'Tocar sino, ou qualquer coisa que soe como sino: dizem que quem toca um sino chama o Último.',
      'Acender o farol, que por ordem da Imperatriz não acende há trezentos anos.',
      'Dizer o nome de uma criança que foi para as pedras.',
      'Dar parabéns por um nascimento: nas ilhas, nascimento se recebe com um aceno de cabeça, ou com pêsames ditos baixinho.',
      'Olhar a entrega da lua nova sendo de fora.',
      'Matar um Vigia do Véu: o mar cobra, e com juros.',
      'Assobiar no barco, que é chamar o que está no fundo.',
      'Chamar uma criança pelo nome de batismo antes de ela sair do pote.',
      'Comprar peixe de quem a ilha calou.',
      'Enterrar um morto no mar: o mar devolve.'
    ],
    saudacoes: [
      '"Maré mansa." (o bom-dia; responde-se "e rede cheia")',
      '"Quantos no barco?" (como vai a família; responde-se contando os vivos, nunca os que foram para as pedras)',
      'Tocar o próprio peito e depois apontar de leve para o mar, como quem cumprimenta um credor.',
      '"Não foi a tua." (o cumprimento das mulheres na manhã seguinte à lua nova, dito baixinho a quem não perdeu ninguém)',
      'Bater duas vezes com os nós dos dedos no casco de um barco ao passar por ele: o jeito de dizer "estou aqui" sem precisar de sino.'
    ],
    despedidas: [
      '"Que o mar te devolva."',
      '"Volta antes da lua."',
      '"Leva o remo." (cuidado; não confie no vento)',
      'Molhar os dedos na água do mar e tocar a testa de quem vai embarcar.',
      '"Até a maré." (até logo, sem prazo)'
    ],
    expressoes: [
      '"Foi para as pedras." (foi entregue ao Tributo; e também: perdeu-se, acabou)',
      '"Só devolveu os remos." (desgraça completa)',
      '"Afogado!" (xingamento: gente sem fôlego, covarde, quem desiste)',
      '"Patrão." (dito com desprezo: quem manda e não pesca)',
      '"Seixo preto." (azar; e também quem traz azar)',
      '"Pelo sal!" (espanto)',
      '"Promessa de vivo." (promessa que não vale nada)',
      '"Boca de concha." (quem não guarda segredo)',
      '"Cabeça de lula." (tolo)',
      '"O mar cobra." (encerra a discussão: alguém vai pagar)',
      'Falam devagar e pouco, olhando para a água enquanto falam, e muitas frases terminam no meio, porque o resto se entende.',
      'Contam o tempo em luas novas, e as luas novas pelo nome das famílias que perderam alguém nelas.'
    ],
    proverbios: [
      '"O mar cobra de quem fica."',
      '"Se o menino não foi, vai a mãe."',
      '"A sorte não é cega. Tem olho de patrão."',
      '"Um passo é vento; dois é gente."',
      '"O Véu cobra pouco de quem paga sozinho."',
      '"Promessa de vivo, o mar está cheio delas, no fundo, com os donos."',
      '"A lua nova custa caro."',
      '"Peixe feio o mar não come."',
      '"Quem pesca pérola come carne e dorme mal."',
      '"Corda frouxa não segura, mas consola."',
      '"Ilha pequena, segredo grande."',
      '"O que o mar leva, o mar guarda; o que o mar guarda, não devolve."'
    ],
    juramentos: [
      '"Pelo sal dos meus mortos."',
      '"Que o mar me cobre se eu mentir."',
      '"Pela faca do meu marido." (jura das viúvas, com a faca do morto na mão, que muitas vezes é o único bem da casa)',
      '"Pelo seixo branco." (jura de patrão, que os pescadores não levam a sério)',
      'Jura-se também cortando uma mecha de cabelo e jogando no mar: se a onda a levar, a jura foi aceita.'
    ],
    forasteiros: 'Estrangeiro nas Marés é tolerado e vigiado: os ilhéus vendem peixe e chá a quem chega pelo Porto dos Ossos, mas não convidam ninguém para dentro de casa e não falam do Tributo com quem não é da ilha. Na lua nova, quem é de fora é trancado na estalagem ou mandado de volta ao barco, porque não pode ver a entrega, e quando alguma coisa dá errado a culpa cai primeiro em quem trouxe estrangeiros. Quem ajuda uma viúva, ou um barco em apuros, encontra de madrugada uma faca deixada na porta, e isso vale mais que qualquer moeda nas ilhas.',
    nomes: {
      m: ['Bonifácio', 'Caetano', 'Cipriano', 'Domingos', 'Estêvão', 'Faustino', 'Gaudêncio', 'Hipólito', 'Jacinto', 'Leonel', 'Lisandro', 'Marinho', 'Noé', 'Olavo', 'Ondino', 'Pascoal', 'Reinaldo', 'Salvador', 'Silvestre', 'Simão', 'Teotônio', 'Ventura', 'Xavier', 'Zeferino'],
      f: ['Amparo', 'Angústias', 'Assunção', 'Aurora', 'Belmira', 'Candelária', 'Carmo', 'Dores', 'Ermelinda', 'Estela', 'Graciosa', 'Iria', 'Jovita', 'Ludovina', 'Madalena', 'Mercês', 'Nazaré', 'Onélia', 'Perpétua', 'Remédios', 'Rosário', 'Socorro', 'Soledade', 'Vitória'],
      sobrenomes: ['Salmoura', 'Maresia', 'Calafate', 'Redeiro', 'Gaivota', 'Sargaço', 'Remador', 'Anzol', 'Espuma', 'Ressaca', 'Baleeiro', 'Concheiro', 'Preamar', 'Rochedo', 'Lapa', 'Algueiro', 'Polvo', 'Escamado', 'Tainha', 'Garoupa', 'Cordame', 'Amarra', 'Farolim', 'Naufrágio'],
      extra: {
        povo: 'crianças das ilhas antes de saírem do pote (apelidos de peixe feio, para o mar não querer; o nome de batismo só vem aos doze anos)',
        m: ['Bagre', 'Moreia', 'Peixe-Sapo', 'Baiacu', 'Linguado', 'Mero', 'Cação', 'Robalo-Torto', 'Sapo-do-Mar', 'Muge', 'Charroco', 'Badejo'],
        f: ['Sardinha', 'Arraia', 'Lula', 'Cavala', 'Tainhota', 'Lampreia', 'Corvina', 'Enguia', 'Faneca', 'Raia-Mole', 'Agulha', 'Xaréu']
      }
    },
    aparencia: [
      'Pele curtida de sal e lábios rachados que nunca saram.',
      'Xale preto molhado nos ombros de uma viúva, que ela não seca nunca.',
      'Mãos de pescador cheias de cortes de linha e de escama, com os dedos tortos de puxar rede.',
      'Olhos que voltam para o mar a cada meia frase.',
      'Uma faca de pesca de cabo gasto no cinto, que foi do pai ou do marido.',
      'Cabelo curto e cortado torto, porque uma mecha vai para o mar a cada jura e a cada lua nova.',
      'Mergulhador de pérola de peito largo, pulmões de peixe e mãos finas de joalheiro.',
      'Uma caixinha de veludo gasto no bolso do peito, que o dono não abre na frente de ninguém.',
      'Marcas brancas de sal secando na roupa e nas sobrancelhas.',
      'Patrão de barriga de quem come e mãos de quem não pesca mais.',
      'Vigia do Véu de coral crescendo na pele e nas faces, água no lugar dos olhos e tridente de coral na mão.',
      'Contrabandista de barba queimada de sol, de olhar que conta as saídas de qualquer sala.',
      'Mulher de mãos grossas e queimadas de forno, de uma família que fundia sinos.',
      'Criança de rosto sério e apelido de peixe, que não chega perto da água.',
      'Roupa remendada com pano de vela e botões de osso de baleia.',
      'Um colar de conchas pintadas com tinta de lula, feito por uma criança.',
      'Andar gingado de quem passou mais tempo no barco do que em terra.',
      'Cheiro de peixe, de sal e de óleo de baleia, que não sai com nenhuma lavagem.'
    ],
    roupas: 'Lã grossa encerada com óleo de baleia, pano de vela remendado e botas de couro de foca, em cinza, preto e azul desbotado, as cores do mar e do luto. As viúvas usam xale preto molhado, que nunca secam, e as mães de criança pequena levam por baixo da roupa um cordão com um seixo branco, para pedir que não seja o preto. Os homens trazem a faca de pesca no cinto e um gorro de lã enterrado até as orelhas. Ninguém usa nada que tilinte ou soe como sino: os botões são de osso e as fivelas, de couro.',
    arquitetura: 'As vilas das ilhas são casas baixas de pedra escura e telhado de lousa amarrado com cordas contra o vento, todas de costas para o mar, com janelas pequenas que dão para a terra. As torres de sino continuam de pé, mas mudas, sem badalo, e servem de mirante e de pombal. Na praia de cada ilha há uma fila de pedras furadas esperando a próxima lua nova e, perto delas, a Casa do Tributo, onde a criança escolhida espera. O farol, quando existe, é a construção mais alta e a mais morta: nunca acende.',
    oficios: [
      'Pescador de bacalhau',
      'Mergulhador de pérola',
      'Remendeira de rede',
      'Calafate, que veda os cascos com breu',
      'Patrão de ilha',
      'Faroleiro, que guarda a chave de uma luz que não pode acender',
      'Contrabandista de gente, em noite sem lua',
      'Salgador de peixe',
      'Baleeiro',
      'Pintora de conchas',
      'Fundidor de sinos (ofício que acabou)',
      'Pescador de afogados, que tira da água o que a maré traz',
      'Barqueiro do Porto dos Ossos'
    ],
    comidas: [
      { n: 'Bacalhau seco', desc: 'Aberto, salgado e seco ao vento em varais de corda. É a comida de todo dia e o pagamento da pesca oficial.' },
      { n: 'Caldo de cabeça de peixe', desc: 'As cabeças que sobram do bacalhau, fervidas com alga e batata do mar. Os olhos são do mais velho da casa.' },
      { n: 'Pão de alga', desc: 'Farinha misturada com alga seca e assada em pedra. Verde-escuro, salgado e duro.' },
      { n: 'Mexilhão na brasa', desc: 'Catado nas pedras na maré baixa e aberto no fogo. As crianças catam, sem chegar perto da água.' },
      { n: 'Carne de mergulhador', desc: 'Os mergulhadores de pérola são os únicos da ilha que comem carne toda semana, e por isso "carne de mergulhador" é qualquer carne que não seja de peixe.' },
      { n: 'Ovo de gaivota', desc: 'Roubado dos rochedos na primavera, cozido e comido frio, com sal grosso.' },
      { n: 'Peixe da viúva', desc: 'O primeiro peixe da semana de cada barco vai para a casa de uma viúva, que o assa com a pele e não pode recusar.' }
    ],
    bebidas: [
      { n: 'Chá', desc: 'Preto, forte e amargo, a bebida de quem precisa estar acordado, servido em caneca de barro a qualquer hora.' },
      { n: 'Aguardente de alga', desc: 'Verde, salgada e áspera, destilada nos porões. Bebe-se de um gole, depois de uma pesca ruim.' },
      { n: 'Água de cisterna', desc: 'Água de chuva guardada em cisternas de pedra, rara e cuidada; ninguém bebe água do mar, nem por desespero.' },
      { n: 'Vinho do continente', desc: 'Trazido em barris pelos contrabandistas, caro, bebido em velório e em noite de lua cheia, a única noite tranquila do mês.' },
      { n: 'Caldo de concha', desc: 'O líquido quente que sai das conchas na brasa, bebido direto da concha pelas crianças.' }
    ],
    fe: {
      n: 'A Conta do Mar',
      desc: 'Os ilhéus acreditam que o mar tem um livro de contas e que cada ilha deve a ele o que tira da água: peixe, pérola, sal, gente. A Imperatriz Afogada, que governa de um palácio com água até o pescoço, é para eles a cobradora dessa conta, e ninguém reza para ela: paga-se. As velhas dizem que ela já foi mãe, e as mais velhas dizem que ainda é. Há também a outra, a que não devolve, de quem não se fala no barco, e há a Ordem do Último Sino, de quem se fala menos ainda, porque basta um sino tocar para o Último ouvir.',
      ritos: [
        'A sorte da lua nova: na casa do patrão, diante da ilha inteira, ele tira de um pote de barro um seixo por família; o preto é o Seixo da Lua Nova.',
        'A entrega: na praia das pedras furadas, os lampiões se apagam todos ao mesmo tempo, por costume, e quando se acendem de novo a pedra já não está na praia.',
        'A mecha da lua: a cada lua nova, as mães cortam uma mecha do cabelo de cada filho e a jogam no mar, para que ele se contente com cabelo.',
        'O primeiro peixe: o primeiro peixe da semana de cada barco vai para uma viúva.',
        'A touca na caixa: a touca bordada com o nome de uma criança dada ao mar fica guardada numa caixa de madeira forrada de pano, e o nome não se diz mais.',
        'Sair do pote: aos doze anos, a criança deixa de entrar na sorte, recebe o nome de batismo e joga no mar o apelido de peixe que usou até ali.'
      ]
    },
    mortos: 'Morto nas ilhas não vai para o mar, porque o mar devolve: os mortos de terra são enterrados na encosta mais alta, de costas para a água, com uma pedra furada amarrada sobre o peito com corda nova, para o mar achar que já cobrou. Os afogados que a maré traz não entram na vila; são queimados na praia, na maré vazante, com óleo de baleia e com as próprias redes, e quem tocou neles lava as mãos sete vezes em água de cisterna. As crianças que foram para as pedras não têm cova nem nome, só uma touca numa caixa. Quando um barco volta sem os homens, a família enterra os remos.',
    leis: [
      'A cada lua nova, uma criança de cada ilha é entregue ao mar; a sorte é tirada na casa do patrão, diante da ilha inteira, um seixo por família.',
      'Se a criança sorteada não for, vai a mãe.',
      'As ilhas não enforcam: o culpado de crime grave vai à moda do mar, num bote sem remos com um odre de água, empurrado na maré vazante, e a bolsa dele é dividida entre as viúvas.',
      'Quem é de fora não pode ver a entrega da lua nova.',
      'O farol não acende, por ordem da Imperatriz, e quem o acende paga ao Véu.',
      'Matar um Vigia do Véu é crime contra o mar.',
      'Quem é suspeito de servir à Ordem do Último Sino vai para a gaiola de ferro pendurada num guindaste sobre a água funda, baixada ao amanhecer.',
      'A pesca de bacalhau é oficial e paga tributo em peixe seco; a de pérola paga em pérolas.',
      'Quem a ilha cala, a ilha não compra: ninguém compra o peixe dele, ninguém o cumprimenta, ninguém fala com ele.'
    ],
    castigo: {
      furto: 'O ladrão devolve o triplo às viúvas da ilha, e não à vítima, e a ilha o cala por uma lua inteira: ninguém compra o peixe dele, ninguém o cumprimenta na rua, ninguém lhe dirige a palavra.',
      furtoGrave: 'Roubar de viúva, de barco ou de pérola de mergulhador: à moda do mar, num bote sem remos com um odre de água, empurrado na maré vazante, e a bolsa dele vai para as viúvas.',
      pena: 'exilio',
      multa: 3
    },
    musica: 'As ilhas não têm sino, e por isso a música das Marés é de voz e de madeira: cantos de remo puxados em coro, assobios que só se fazem em terra, nunca no barco, e batidas de nós dos dedos no casco para marcar o compasso. As mulheres cantam ao remendar as redes cantigas de ninar pela metade, porque a outra metade foi esquecida, ou não se canta mais. Na Ilha dos Sinos Mudos, os velhos juram que ainda se ouve debaixo da água o sino da capela afundada, e que ele só toca quando alguém diz os nomes que não se dizem.',
    cancoes: [
      { n: 'Canto do Remo', versos: ['Puxa o remo, puxa a rede,', 'que o mar tem fome e a gente tem sede.', 'Leva o peixe, mar, leva o sal,', 'e deixa o menino no seu quintal.'] },
      { n: 'Ninar de Peixe Feio', versos: ['Dorme, meu bagre, de cara amassada,', 'que o mar não quer peixe feio para nada.', 'Teu nome de gente fica guardado', 'até a lua passar do teu lado.'] },
      { n: 'Cantiga das Toucas (Ilha dos Sinos)', versos: ['Uma touca na caixa, um nome bordado,', 'quem perde não diz, quem diz é culpado.', 'Lá no fundo o sino espera a sua vez,', 'tocando uma vez, uma vez, uma vez.'] }
    ],
    festas: [
      { id: 'mares_remos', n: 'Festa dos Remos Enterrados', dia: 60, dur: 1, desc: 'No começo da temporada de pesca, a ilha lembra os barcos que o mar devolveu só com os remos.', costume: 'Cada família que perdeu um barco desenterra os remos guardados e os finca na praia, em fila, e os pescadores passam entre eles antes de embarcar, tocando cada um. Depois os remos são enterrados de novo, e só então os barcos saem.', precos: 0, perigo: 0 },
      { id: 'mares_pote', n: 'Sair do Pote', dia: 160, dur: 2, desc: 'No meio do verão, as crianças que fizeram doze anos sem serem sorteadas deixam de entrar na sorte da lua nova.', costume: 'Cada uma joga no mar o apelido de peixe escrito num pedaço de pano e recebe, diante da ilha, o nome de batismo. É a única festa das ilhas em que se ri alto, se dança na praia e se bebe vinho do continente, e as mães choram pela primeira vez sem esconder.', precos: 10, perigo: -1 },
      { id: 'mares_toucas', n: 'Noite das Toucas', dia: 330, dur: 1, desc: 'A lua nova mais escura do inverno, guardada em todas as ilhas e sobretudo na Ilha dos Sinos.', costume: 'As mães abrem as caixas de madeira e tiram as toucas bordadas, sem dizer nada, e ficam com elas no colo até o amanhecer, de lampião aceso na janela. Ninguém pesca, ninguém sai de casa, e quem é de fora é trancado na estalagem.', precos: 0, perigo: 2 }
    ],
    moeda: {
      po: 'lua (a peça de ouro, redonda e cara como a lua cheia)',
      pp: 'escama',
      pc: 'anzol',
      nota: 'Nas ilhas se paga em peixe seco, em sal e em dias de rede, e moeda é coisa de patrão e de contrabandista. As pérolas cinzentas que os mergulhadores tiram do recife valem uma fortuna para os gnomos de Sahrim, mas os ilhéus não as usam como dinheiro entre si e não gostam de tocá-las. A bolsa de quem é posto no mar vai para as viúvas, e a faca de um homem morto é o presente mais valioso que alguém pode receber.'
    },
    estrada: [
      'Ondas cinzentas, lentas como óleo, batem no casco num ritmo que dá sono.',
      'Cantos sobem do fundo, abafados, e param quando o barqueiro bate duas vezes no casco.',
      'Uma mão pálida aparece na espuma, abre os dedos e some.',
      'O sal racha os lábios, e a água do cantil fica com gosto de mar.',
      'Uma ilha surge da neblina: casas de pedra de costas para o mar e uma torre de sino sem badalo, cheia de pombos.',
      'Na praia, uma fila de pedras furadas com cordas novas passadas pelos buracos, esperando.',
      'Um barco de pesca passa ao lado, e os pescadores olham para o grupo sem acenar, contando quantos são.',
      'Gaivotas brigam por uma cabeça de peixe na água e, de repente, levantam voo todas ao mesmo tempo, em silêncio.',
      'Um farol apagado se ergue num rochedo, de lâmpada coberta de cera amarela.',
      'O barqueiro cospe na água antes de passar por cima de um lugar onde o mar é mais escuro.',
      'Varais de bacalhau seco balançam ao vento numa enseada, como bandeiras de um país triste.',
      'Um recife de coral aparece na maré baixa, e o coral tem forma de dedos apontados para cima.',
      'Uma viúva de xale molhado espera na ponta do cais, olhando para o horizonte, como faz todo dia na mesma hora.',
      'Um bote à deriva, sem remos, com um odre vazio no fundo.',
      'A neblina fecha de repente, e só se ouve o barulho dos remos e uma respiração que não é de ninguém do barco.',
      'Uma figura de pé na água, a dez braças da praia, imóvel, com coral nas faces. Não se mexe quando o barco passa.',
      'Redes estendidas nas pedras, com afogados enroscados que a maré trouxe e ninguém soltou ainda.',
      'Uma criança cata mexilhão nas pedras secas, de costas para o mar, sem nunca se virar.',
      'O vento traz o cheiro de óleo de baleia queimando numa praia onde alguma coisa está sendo queimada.',
      'Uma ilhota sem nome, só pedra e gaivotas, com uma cruz de madeira no alto e um remo cravado ao lado.',
      'Uma garrafa boiando com um papel dentro. O barqueiro não deixa pegar: "o mar escreveu, o mar lê".',
      'Ao longe, um palácio de coral negro meio submerso, com a maré entrando pelos salões.',
      'Uma barbatana enorme corta a água ao lado do barco e afunda sem pressa.',
      'O barco de um contrabandista passa depressa, de vela recolhida, e ninguém a bordo olha para trás.',
      'Um sino sem badalo pendurado no mastro de um barco velho, enrolado em pano para não bater em nada.',
      'A água fica parada de repente, lisa como espelho, e no reflexo há mais remadores do que no barco.',
      'Uma mulher pinta conchas na porta de casa com tinta de lula e as enfileira na janela para secar.',
      'Na maré vazante, a praia mostra pedras furadas antigas, sem corda, cobertas de alga, até onde a vista alcança.',
      'Um mergulhador sobe da água de mão fechada e lábios roxos, e o barco inteiro espera ele abrir a mão.',
      'Ao entardecer, o mar fica da cor de chumbo, e as ilhas viram sombras que parecem se mexer.'
    ],
    noite: [
      'O mar à noite é preto e respira, e cada onda parece chegar mais perto que a anterior.',
      'Cantos sobem do fundo, mais nítidos no escuro, e às vezes parecem cantigas de ninar pela metade.',
      'Na vigia, luzes pálidas do tamanho de crianças passam devagar debaixo da água e somem perto do recife.',
      'Ninguém acende fogo de frente para o mar: a fogueira fica atrás das pedras, de costas para a água.',
      'Lá pela madrugada, um sino toca uma vez, longe, debaixo da água, e para.',
      'A maré sobe em silêncio e chega mais perto do acampamento do que devia.',
      'Passos molhados na areia em volta das mantas: um, depois outro. Um passo é vento; dois é gente.',
      'O vento uiva nas torres de sino sem badalo, e o som é quase um sino.',
      'Uma luz de lampião pisca numa janela da vila e apaga, três vezes. Alguém está avisando alguém.',
      'O frio do mar entra pelos ossos de um jeito diferente do frio de terra: molhado e paciente.',
      'Um barco passa sem luz e sem barulho de remo, e só se sabe que passou pela onda que deixa.',
      'Gaivotas gritam no escuro como crianças, e os ilhéus nem levantam a cabeça.',
      'A lua aparece entre as nuvens, e todos olham para ela para ver quanto falta para ficar nova.',
      'Perto do amanhecer, a neblina desce do mar e entra no acampamento cheirando a sal e a coisa velha.'
    ],
    estalagem: [
      'No Farol Cego, o chá é servido sem parar, e o dono enche a caneca antes que ela esvazie.',
      'Ninguém fala do Tributo, e quando um forasteiro fala, a sala inteira olha para o mar pela janela.',
      'Na parede, pendurados em pregos, os remos de barcos que não voltaram, cada um com um nome entalhado.',
      'Uma viúva entra e a sala se levanta; o dono a serve primeiro e não cobra.',
      'Na Concha Rachada, as canecas são de barro e os pratos de lousa, porque nada ali pode tilintar.',
      'Um pescador bate duas vezes com os nós dos dedos na mesa para chamar o dono, em vez de chamar pelo nome.',
      'Um mergulhador de pérola come carne num canto, sozinho, e todo mundo finge que não sente o cheiro.',
      'O patrão da ilha entra, e a conversa muda para o tempo e para o preço do sal.',
      'Na véspera da lua nova, a estalagem fica vazia, e o dono fecha as janelas que dão para a praia.',
      'Um contrabandista de olho de vidro bebe aguardente de alga e conta os fregueses, duas vezes.',
      'Uma mulher remenda rede no canto, cantando baixinho uma cantiga que para sempre no mesmo verso.',
      'De madrugada, alguém deixa uma faca na porta da estalagem, e o dono a guarda sem perguntar de quem é: é um agradecimento.',
      'O cardápio é o que o mar deu hoje, escrito a carvão numa tábua: "BACALHAU. MEXILHÃO. NADA MAIS."',
      'Um velho pescador assobia uma canção na estalagem e explica, sem ninguém perguntar, que em terra pode.',
      'Na noite de lua nova, quem é de fora é trancado no quarto de cima, e o dono serve o jantar pela fresta da porta.'
    ],
    lendas: [
      'A que Não Devolve: no fundo do mar há uma gruta aonde vão parar todas as coisas perdidas no mar, anéis, barcos, cartas, filhos, e uma senhora que guarda tudo e não devolve nada. Os pescadores não dizem o nome dela no barco.',
      'O Velho do Recife: um rosto de coral do tamanho de um penhasco, de olhos de pérola, guarda o último fôlego das crianças da lua nova, porque ninguém lá em cima quer lembrar delas.',
      'O Sino da Capela Afundada: a capela velha da Ilha dos Sinos afundou com a ponta leste da ilha numa tempestade, e o sino dela ainda toca debaixo da água, tocado por mãos pequenas que querem ser chamadas.',
      'O Farol que Acendeu: dizem que uma vez, há muito tempo, alguém acendeu o farol, e naquela noite todos os afogados do recife subiram até a luz. Ninguém sabe se é verdade, e ninguém quer saber.',
      'As Pérolas de Fôlego: as pérolas cinzentas do recife crescem em volta do último ar das crianças entregues ao mar; seguradas junto ao ouvido, dizem "mãe", ou cantarolam uma cantiga de ninar pela metade.',
      'A Imperatriz Mãe: as velhas dizem que a Imperatriz Afogada já foi mãe, e que é por isso que fica com água até o pescoço, esperando. As mais velhas dizem que ela ainda é.',
      'O Barco das Famílias: em noite sem lua, dizem, um barco de porão que não cheira a bacalhau leva famílias inteiras para o continente, e o barqueiro conta as cabeças duas vezes para não esquecer ninguém.',
      'As Ilhas que Eram Montanhas: o Velho do Recife diz que já era velho quando as ilhas eram montanhas. Os pescadores acham que é mentira de coral; as viúvas acham que é por isso que o mar tem tanta coisa no fundo.'
    ],
    pequenas: [
      'Uma mãe chama o filho de "Bagre" na frente de todos, bem alto, para o mar ouvir como ele é feio.',
      'Uma família recebe o nascimento de um filho em silêncio, e os vizinhos passam pela porta e inclinam a cabeça, sem dizer nada.',
      'Duas mulheres agradecem em silêncio, de mãos dadas, que não foi a delas, e depois vão juntas levar peixe à casa de quem foi.',
      'Um menino de doze anos joga no mar o pano com o apelido de peixe e diz, pela primeira vez, o próprio nome em voz alta.',
      'O patrão tira a sorte da lua nova com a mão gorda, e o seixo sai morno, sempre morno.',
      'Uma viúva recebe na porta o primeiro peixe da semana de três barcos diferentes, e chora sem barulho.',
      'Uma avó corta uma mecha do cabelo de cada neto e joga no mar, contando em voz baixa.',
      'Um homem deixa a faca do pai na porta de quem salvou o barco dele, de madrugada, sem bater.',
      'Uma mulher guarda uma touca bordada numa caixa forrada de pano e, quando alguém pergunta de quem é, responde: "de ninguém".',
      'Uma criança pinta conchas com tinta de lula e as deixa na praia das pedras furadas, uma em cada pedra.',
      'Um pescador para o barco no meio do mar, tira o gorro e fica um tempo em silêncio sobre um lugar onde não há nada.',
      'A ilha inteira deixa de comprar o peixe de um homem, e em uma semana ele vende o barco e vai embora.',
      'Uma faroleira cega sobe a escada do farol toda noite com a chave no pescoço, só para tocar a lâmpada fria.',
      'Um mergulhador vende uma pérola cinzenta a um gnomo e lava as mãos três vezes depois.',
      'Um barco volta com um homem a menos, e a mulher dele enterra sozinha o remo do marido na encosta.',
      'Num casamento, os noivos trocam seixos brancos em vez de anéis.',
      'Uma criança pergunta por que o sino da torre não toca, e a mãe tapa a boca dela com a mão.',
      'Na manhã seguinte à lua nova, a ilha inteira vai pescar, mesmo com mar ruim, porque ninguém quer ficar em casa.'
    ]
  },

  /* ======================================================================
     O LIMIAR (região oculta)
     ====================================================================== */
  limiar: {
    povo: 'os da Borda (gente que ficou na beira da cratera e esqueceu por que veio)',
    resumo: 'O Limiar é uma cratera perfeitamente redonda onde nada cresce, e na borda dela vive um povo pequeno e estranho, feito de gente que chegou ali buscando alguma coisa e esqueceu o quê. Quanto mais perto do centro, menos se lembra, e por isso os da Borda escrevem tudo: na palma das mãos, nos braços, em cordões de nós e em pedras que carregam no bolso, e leem o próprio corpo toda manhã para saber quem são. Não têm rei, nem império, nem família que dure, porque família precisa de lembrança; têm a lei escrita na pele e o costume de perguntar a todo estranho por que veio, e de escrever a resposta no braço dele. Temem os sinos acima de tudo, desconfiam de quem diz saber o que aconteceu ali, e brigam até o sangue por causa disso.',
    valores: [
      'Escrever: o que não está escrito no corpo, numa pedra ou num nó não existe amanhã.',
      'Perguntar a todo mundo "por que veio?", e guardar a resposta.',
      'Ler para os outros: ajudar quem acordou sem saber o próprio nome a ler o que está escrito nele.',
      'Não ir ao centro: quem vai mais fundo que a última pedra não volta lembrando.',
      'Desconfiar de certezas: quem diz que sabe o que aconteceu na cratera está mentindo, ou esqueceu que não sabe.',
      'Paciência com quem repete: aqui todo mundo pergunta duas vezes.'
    ],
    tabus: [
      'Tocar, carregar ou imitar o som de qualquer sino.',
      'Apagar o que está escrito no braço de outra pessoa.',
      'Cavar a terra da cratera, que está quente como uma ferida.',
      'Beber a seiva escura que escorre das bordas nas noites de lua cheia.',
      'Dizer "nunca": aqui, nunca é uma palavra que esquece.',
      'Passar da última pedra branca sem um cordão amarrado na cintura e alguém segurando a outra ponta.',
      'Dar a alguém um nome novo sem antes procurar se já há um escrito em algum lugar do corpo dele.',
      'Rir de quem esqueceu.'
    ],
    saudacoes: [
      '"Por que veio?" (a saudação da Borda; quem não sabe responder mostra o braço, para o outro ler)',
      '"Lembra de mim?" E a resposta educada é sempre "ainda não".',
      'Mostrar a palma da mão com o próprio nome escrito antes de dizer qualquer coisa.',
      '"Leu hoje?" (bom-dia: já leu o próprio corpo?)',
      'Tocar um nó do cordão do outro e dizer em voz alta o que ele significa, se souber.'
    ],
    despedidas: [
      '"Leva o teu porquê."',
      '"Não vá além da pedra."',
      '"Escreve que me viu."',
      'Escrever a carvão no braço de quem parte o próprio nome e o dia, para que ele saiba depois quem se despediu.',
      '"Até eu lembrar."'
    ],
    expressoes: [
      '"Sem-porquê." (xingamento: quem esqueceu por que veio e não se importa)',
      '"Apagado!" (o pior xingamento: alguém sem nada escrito, ninguém)',
      '"Sineiro." (xingamento: louco, perigoso, gente que quer acabar com tudo)',
      '"Pelo nó!" (espanto)',
      '"Está escrito?" (você tem certeza? prova)',
      '"Ontem eu sabia." (desculpa para tudo, e também ironia)',
      '"Mais fundo que a pedra." (coisa perdida, sem volta)',
      '"Leia de novo." (repete, que eu não entendi; ou: confere, que você se enganou)',
      'Falam em frases curtas e dizem duas vezes o que é importante, por hábito, para que ao menos uma das vezes fique.',
      'Usam pouco os nomes e muito os sinais: "a da bota vermelha", "o de três nós", "o que escreve torto".'
    ],
    proverbios: [
      '"O que não está escrito não aconteceu."',
      '"Nó apertado, lembrança segura."',
      '"Quanto mais perto, menos você."',
      '"Quem pergunta duas vezes guarda uma."',
      '"Carvão não mente; quem escreve, às vezes."',
      '"Ninguém chega aqui sem motivo, e ninguém fica com ele."',
      '"A pedra lembra quem a carrega."',
      '"Sino que ninguém tocou é o único sino bom."'
    ],
    juramentos: [
      '"Juro, e escrevo." (e a jura é escrita no braço do outro; jura não escrita não vale)',
      '"Pelo meu porquê." (jura sobre o motivo que trouxe a pessoa ao Limiar, mesmo que ela já não lembre qual era)',
      '"Que eu esqueça o meu nome se mentir." (a jura mais séria da Borda, e a mais temida)',
      'Jura-se também dando um nó no cordão do outro: enquanto o nó existir, a promessa existe.'
    ],
    forasteiros: 'Na Borda, todo forasteiro é recebido com a mesma pergunta, "por que veio?", e a resposta é escrita a carvão no braço dele, para que alguém possa lê-la para ele quando ele mesmo esquecer. Os da Borda dividem a pouca comida que têm e oferecem um cordão para os nós, mas não confiam em ninguém que diga saber o que existe no centro. Quem chega tocando sino é recebido a pedradas.',
    nomes: {
      m: ['Ast', 'Bor', 'Brin', 'Cal', 'Dun', 'Esk', 'Fal', 'Gor', 'Hem', 'Ilt', 'Jor', 'Kav', 'Lun', 'Mot', 'Nar', 'Ost', 'Rud', 'Sav', 'Tor', 'Trom', 'Ulm', 'Vos', 'Wat', 'Yan'],
      f: ['Aya', 'Bea', 'Cel', 'Dia', 'Ena', 'Fia', 'Gia', 'Hel', 'Ime', 'Isa', 'Jun', 'Kia', 'Lua', 'Mai', 'Nia', 'Ona', 'Pia', 'Rea', 'Ro', 'Sia', 'Tei', 'Vel', 'Yla', 'Zia'],
      sobrenomes: ['de Busca', 'Que-Volta', 'da Pedra', 'do Nó', 'da Palma', 'Anotado', 'Riscado', 'Achado', 'da Estrada', 'Ontem', 'Antes', 'Depois', 'Quase', 'Outra-Vez', 'da Borda', 'Três-Nós', 'Carvão', 'Escrito', 'Lido', 'Sem-Data', 'do Braço', 'Segunda-Vez', 'Primeiro-Dia', 'Ainda'],
      extra: {
        povo: 'costume de nomes da Borda: quem esqueceu o próprio nome adota o primeiro nome curto que conseguir ler, ou um que caiba numa palma; o "sobrenome" é o que a pessoa veio buscar, ou o que dela se sabe'
      }
    },
    aparencia: [
      'Braços cobertos de palavras escritas a carvão e a tinta velha, umas por cima das outras.',
      'O próprio nome escrito na palma da mão, refeito toda manhã.',
      'Cordões de nós no pulso e no pescoço, cada nó uma coisa que não se pode esquecer.',
      'Roupa desbotada até perder a cor, como tudo que fica perto da cratera.',
      'Olhar de quem procura alguma coisa no rosto dos outros e não sabe o quê.',
      'Bolsos pesados de pedrinhas, cada uma com uma palavra riscada.',
      'Uma tatuagem antiga no antebraço, em letras grossas: "NÃO VÁ".',
      'Dedos pretos de carvão de tanto escrever no próprio corpo.',
      'Pele com marcas de palavras apagadas, como uma lousa mal limpa.',
      'Botas gastas de estrada longa, de um lugar que a pessoa já não sabe qual é.',
      'Peregrino recém-chegado de olhar firme, que ainda sabe por que veio.',
      'Gente de capuz com sinetas de bronze presas na cintura, para quem os da Borda olham com ódio.',
      'Rosto calmo e vazio de quem foi mais fundo que a última pedra e voltou.',
      'Uma faixa de pano na testa com uma única palavra escrita, que a pessoa lê no reflexo da água toda manhã.',
      'Cabelo que perdeu a cor de um lado só, o lado virado para o centro.',
      'Marcas de queimadura nas solas dos pés, de quem andou descalço no chão quente da cratera.'
    ],
    roupas: 'Na Borda ninguém tem roupa de lugar nenhum: cada um usa o que trouxe de onde veio, e tudo vai desbotando até ficar da mesma cor cinzenta de quem mora ali há tempo. O que distingue as pessoas é o que está escrito nelas: as mangas vivem arregaçadas para mostrar os braços, e muita gente costura tiras de pano em branco nas roupas, para ter onde escrever. Os cordões de nós são a única joia, e ninguém tira o seu nem para dormir.',
    arquitetura: 'Não há vila na Borda, só abrigos: buracos cavados na encosta de fora da cratera, cobertos de pedras empilhadas e panos, abertos para fora, para que ninguém acorde olhando para o centro. Cada abrigo tem as paredes cobertas de inscrições de quem morou nele antes, e quem chega lê tudo antes de escrever o seu. Uma fileira de pedras pintadas de branco marca, em volta da cratera, até onde se pode ir e voltar lembrando. No centro, longe, sobe a Torre do Último Sino, feita de ossos, e os da Borda constroem tudo de costas para ela.',
    oficios: [
      'Leitor, que lê para os outros o que está escrito neles',
      'Escrevedor, que escreve a carvão nos braços dos recém-chegados',
      'Fazedor de carvão e de tinta',
      'Fiandeiro de cordões de nós',
      'Guarda das pedras brancas',
      'Catador do que os peregrinos deixam pelo caminho',
      'Guia de borda, que leva até a última pedra e traz de volta, amarrado por corda',
      'Contador de peregrinos',
      'Coveiro de borda, que copia nas paredes o que estava escrito nos mortos',
      'Talhador de palavras em pedra'
    ],
    comidas: [
      { n: 'O que os peregrinos trazem', desc: 'Pão duro, carne seca, frutas de outras terras. Na Borda nada cresce, e quase tudo o que se come chegou na mochila de alguém que esqueceu que trazia.' },
      { n: 'Raiz de fora', desc: 'Raízes amargas colhidas na encosta de fora da cratera, onde ainda cresce alguma coisa, cozidas por muito tempo.' },
      { n: 'Papa de grão de oferenda', desc: 'O grão que os peregrinos deixam nas pedras como oferenda, moído e cozido. Ninguém sabe a quem era oferecido.' },
      { n: 'Pássaro do céu baixo', desc: 'Pássaros cinzentos que voam baixo sobre a cratera e às vezes caem sozinhos, como se tivessem esquecido de voar. Assados inteiros.' },
      { n: 'Pão de chão quente', desc: 'Massa enterrada no chão morno da encosta de dentro, que assa devagar. Ninguém gosta de comer, e todo mundo come.' },
      { n: 'Sal de pedra chorada', desc: 'Sal raspado das pedras da entrada, onde os peregrinos choram ao chegar, usado com muito cuidado.' }
    ],
    bebidas: [
      { n: 'Água de orvalho', desc: 'Recolhida em panos estendidos à noite e torcida de manhã em potes de barro. Pouca e preciosa.' },
      { n: 'Chá de lembrar', desc: 'Folhas de um arbusto da encosta de fora, amargas e fortes; os da Borda juram que ajudam a guardar o dia, e bebem antes de dormir.' },
      { n: 'Seiva da borda', desc: 'A seiva escura que escorre das bordas da cratera nas noites de lua cheia. É proibida. Os que bebem dizem lembrar de casas, rios e reis que nunca existiram; os outros dizem que é só a fome falando.' },
      { n: 'Aguardente de peregrino', desc: 'Qualquer bebida forte que chega na mochila de alguém, dividida em goles iguais por todos os abrigos, por costume.' }
    ],
    fe: {
      n: 'A Ferida',
      desc: 'Os da Borda chamam a cratera de Ferida e não concordam sobre nada a respeito dela. Uns dizem que um sino caiu do céu ali; outros, que uma rainha cortou alguma coisa que não sangrava sangue; outros, que a terra simplesmente se machucou um dia e não sarou. Há quem jure que este não é o primeiro chão que os homens pisam, e quem jure que é o último, e as duas turmas já se mataram por causa disso. A única coisa em que todos concordam é que não se deve cavar, que não se deve tocar sino nenhum, e que os de capuz e sineta que passam rumo à Torre são a pior gente que já veio dar ali.',
      ritos: [
        'A leitura da manhã: ao acordar, cada um lê em voz alta tudo o que está escrito no próprio corpo, do nome até a última linha, antes de falar com qualquer pessoa.',
        'O porquê: todo recém-chegado tem o motivo da viagem escrito no braço por um escrevedor, que assina embaixo.',
        'O nó: tudo o que é importante vira um nó num cordão, e quem perde o cordão é ajudado pelos vizinhos a refazê-lo, nó por nó, com a memória emprestada dos outros.',
        'A pedra no peito: os mortos são enterrados com uma pedra sobre o peito onde se escreve quem foram, até onde se sabe.',
        'O Dia de Ler: uma vez por ano, a Borda inteira se reúne, e cada um lê para todos o que está escrito nas paredes do seu abrigo, deixado por quem morou ali antes.',
        'As pedras brancas: ninguém passa da última pedra branca sem corda amarrada na cintura e alguém segurando a outra ponta.'
      ]
    },
    mortos: 'Os da Borda enterram os mortos na encosta de fora da cratera, nunca na de dentro, de rosto virado para o caminho por onde chegaram, com uma pedra sobre o peito em que se escreve tudo o que se sabe deles, e quase nunca se sabe muito. Os cordões de nós do morto são desfeitos um por um em voz alta, e cada nó desfeito é uma lembrança devolvida; quem desfaz o último diz "pronto". Os mortos que levantam ali não procuram os vivos: andam devagar na direção do centro, e ninguém vai atrás deles. Os peregrinos que morrem sem ninguém são lidos pelo coveiro, que copia o que estava escrito no corpo para a parede de um abrigo, para que alguém um dia leia.',
    leis: [
      'A lei da Borda está escrita na pedra grande da entrada, e cada morador a copia no braço quando chega; quem esquece a lei não é culpado, mas é castigado igual.',
      'Ninguém apaga o que está escrito no corpo de outra pessoa.',
      'Quem toca ou carrega sino é expulso da Borda a pedradas.',
      'Ninguém passa da última pedra branca sem corda e sem alguém segurando a outra ponta.',
      'A seiva das bordas não se bebe, não se vende e não se guarda.',
      'Dívida só vale escrita no braço de quem deve, e se paga na hora ou se escreve.',
      'O que um peregrino esquece na estrada é de quem achar, menos o que tiver nome escrito.'
    ],
    castigo: {
      furto: 'O ladrão tem a palavra LADRÃO riscada a faca nas costas da mão, porque amanhã ninguém vai lembrar o que ele fez, e devolve o que levou na frente de todos, enquanto a vítima lê em voz alta o que foi roubado.',
      furtoGrave: 'Roubar um cordão de nós, uma pedra escrita ou o que está escrito no braço de alguém: o ladrão é levado além da última pedra branca, sem corda, e deixado ir, e quem vai mais fundo que a pedra não volta lembrando de nada, nem do crime.',
      pena: 'marca',
      multa: 1
    },
    musica: 'Na Borda quase não há música, e o pouco que há é de contar: canções que dizem cada verso duas vezes, para que ao menos uma das vezes fique, cantadas baixo enquanto se fazem os nós. Não há instrumento de metal, por medo de que soe como sino; há tambores de mão feitos de pano esticado e flautas de osso que os peregrinos trouxeram e esqueceram. De noite, do centro da cratera, às vezes vem o eco de um sino que ainda não tocou, e a Borda inteira canta mais alto para não ouvir.',
    cancoes: [
      { n: 'Canção do Nó', versos: ['Um nó para o nome, um nó para o nome,', 'um nó para a estrada, um nó para a estrada,', 'um nó para o porquê, que é o que some,', 'e o resto da corda não guarda nada.'] },
      { n: 'Cantiga da Pedra Branca', versos: ['Até a pedra eu vou e volto,', 'até a pedra eu sei quem sou.', 'Depois da pedra o fio é solto,', 'e quem passou não lembra que passou.'] }
    ],
    festas: [
      { id: 'limiar_ler', n: 'O Dia de Ler', dia: 1, dur: 1, desc: 'O primeiro dia do ano, até onde os da Borda conseguem contar os dias.', costume: 'A Borda inteira se reúne em volta da pedra grande da entrada, e cada um lê para todos o que está escrito nas paredes do seu abrigo, deixado por quem morou ali antes. Quem reconhece no que é lido alguma coisa da própria vida tem o direito de chorar, e todos ficam em silêncio até ele terminar.', precos: 0, perigo: -1 },
      { id: 'limiar_seiva', n: 'Noite da Seiva Escura', dia: 195, dur: 1, desc: 'A lua cheia do outono, quando as bordas da cratera sangram mais seiva escura que em qualquer outra noite do ano.', costume: 'Os guardas das pedras brancas passam a noite acordados vigiando a borda, para ninguém beber, e quase sempre alguém bebe. De manhã, quem bebeu conta o que lembrou, a Borda inteira escuta e escreve, e no dia seguinte ninguém concorda sobre o que foi dito.', precos: 0, perigo: 2 },
      { id: 'limiar_eco', n: 'A Noite do Eco', dia: 345, dur: 1, desc: 'Uma noite do inverno em que, todo ano, se ouve do centro da cratera o eco de um sino que ainda não tocou.', costume: 'Ninguém dorme. A Borda inteira canta a Canção do Nó do anoitecer ao amanhecer, alto, de mãos dadas em roda, e quem solta a mão do vizinho é amarrado a ele com corda até o sol nascer.', precos: 10, perigo: 2 }
    ],
    moeda: {
      po: 'pesada',
      pp: 'clara',
      pc: 'a que sobra',
      nota: 'Moeda vale pouco na Borda, onde não há o que comprar: o que circula é carvão, tinta, corda, comida e água de orvalho, trocados na hora. Dívida de cabeça ninguém aceita, porque amanhã ninguém lembra; o que não se paga na hora se escreve no braço de quem deve, em carvão que não sai com água. Os peregrinos que chegam com ouro costumam deixá-lo nas pedras como oferenda, e esquecer a quem.'
    },
    estrada: [
      'As cores desbotam a cada passo, e a roupa de quem vai na frente parece mais cinzenta que a de quem vem atrás.',
      'O chão está quente como uma ferida, mesmo de manhã.',
      'O eco de um sino que ainda não tocou passa pelo ar e some antes que alguém diga de onde veio.',
      'Por um instante, ninguém lembra o nome de um companheiro; depois lembra, e ninguém comenta.',
      'Uma fileira de pedras pintadas de branco contorna a cratera, cada uma com a mesma palavra riscada: "VOLTE".',
      'Um peregrino passa na direção do centro, decidido, e pergunta ao grupo se sabem o caminho. Não sabe dizer para quê.',
      'Uma mochila abandonada no caminho, com pão, uma carta sem nome e um cordão de nós desfeito.',
      'Nas pedras da encosta, centenas de frases escritas a carvão por quem passou: "EU VIM POR ELA". "EU VIM". "EU".',
      'A terra desce perfeitamente redonda e lisa até o centro, onde a Torre de ossos sobe até as nuvens.',
      'Um homem sentado numa pedra lê o próprio braço em voz alta, devagar, como quem lê a carta de outra pessoa.',
      'Um abrigo cavado na encosta, de paredes cobertas de inscrições, com um pano na porta e ninguém dentro.',
      'O vento atravessa a cratera sem fazer barulho nenhum.',
      'Pegadas descalças descem para o centro, uma atrás da outra, e nenhuma volta.',
      'Uma mulher de cordões de nós no pescoço oferece ao grupo, sem dizer nada, um toco de carvão.',
      'A seiva escura secou nas bordas da cratera em crostas que brilham como sangue velho.',
      'Um bando de pássaros cinzentos voa baixo sobre a cratera, e um deles cai sem motivo e não se mexe mais.',
      'Um velho escreve numa pedra a mesma palavra todo dia, e a pedra está coberta dela, mil vezes: "FICA".',
      'Ao longe, gente de capuz caminha em fila rumo à Torre, tocando sinetas, e os da Borda atiram pedras de longe.',
      'O céu sobre a cratera é de uma cor que não tem nome, e quem tenta dar um nome a ela esquece o que ia dizer.',
      'Uma corda amarrada numa estaca desce até o centro e desaparece; ninguém sabe o que há na outra ponta.',
      'Um menino de olhar adulto pergunta ao grupo por que vieram e escreve a resposta num pedaço de couro.',
      'A cada passo para dentro a mochila parece mais leve, e depois se percebe que não é a mochila: é a lembrança de por que se carregava.',
      'Uma pilha de sinos quebrados, de todos os tamanhos, enterrados até a metade do lado de fora da Borda, com terra jogada por cima.',
      'Um caminho de pedras escritas leva de volta para fora, e cada pedra tem um nome; algumas, o mesmo.',
      'Ossos claros brilham no chão da cratera, espalhados, e todos apontam para a Torre.',
      'Uma mulher pergunta ao grupo se a conhecem e, quando dizem que não, agradece e escreve isso no braço.',
      'O cheiro ali é de nada: nem terra, nem fumaça, nem gente. Só ausência.',
      'Uma tábua velha fincada na borda, com letras de muitas mãos: "SE VOCÊ ESTÁ LENDO ISTO, AINDA DÁ TEMPO".'
    ],
    noite: [
      'As estrelas sobre a cratera parecem menos do que em qualquer outro lugar, como se o céu também esquecesse.',
      'Lá pela meia-noite, o eco de um sino que ainda não tocou atravessa o acampamento, e todos acordam com a mão no peito.',
      'Quem vigia escreve na palma da mão a hora da troca, para não esquecer de acordar o próximo.',
      'O chão continua quente a noite inteira, e o calor sobe como o de um corpo deitado.',
      'Alguém do grupo acorda sem saber onde está e lê o próprio braço antes de lembrar.',
      'Vultos caminham devagar na direção do centro, um de cada vez, e nenhum faz barulho.',
      'A lua cheia faz as bordas da cratera brilharem molhadas, e o cheiro é de seiva e de ferro.',
      'Da Borda vem uma cantoria baixa, de versos repetidos duas vezes, que não para até o amanhecer.',
      'Um sonho com uma casa à beira de um rio que nenhum mapa tem, tão nítido que dá saudade ao acordar.',
      'O fogo do acampamento faz sombras erradas: todas apontam para o centro.',
      'Na vigia, a sensação de que alguém do outro lado da cratera está olhando de volta, e de que também esqueceu por quê.',
      'Uma corda amarrada no pulso de alguém dá um puxão no escuro, e do outro lado não há ninguém segurando.',
      'O silêncio é tão completo que se ouve o carvão rangendo no braço de quem escreve.',
      'Perto do amanhecer, todos têm a mesma sensação de ter perdido no sono alguma coisa pequena e importante.'
    ],
    estalagem: [
      'No abrigo grande da Borda, cada um senta no lugar onde está escrito o seu nome, e quem não acha o seu senta no chão.',
      'A comida é dividida em partes iguais por um homem que conta em voz alta as pessoas e as porções, duas vezes.',
      'Uma mulher lê para um velho o que está escrito no braço dele, e o velho escuta com atenção, como quem recebe notícia de um desconhecido.',
      'Nas paredes do abrigo, frases de muitas mãos: "AQUI DORMIU UM HOMEM DE BARBA QUE CHORAVA". E embaixo: "FUI EU".',
      'Um escrevedor espera os recém-chegados com um toco de carvão na mão e pergunta, um por um, por que vieram.',
      'Alguém conta a mesma história pela terceira vez na noite, e todos ouvem como se fosse a primeira, porque para alguns é.',
      'A aguardente de um peregrino é dividida em goles iguais, e o peregrino nem lembra que a trouxe.',
      'Duas pessoas brigam sobre o que existe no centro da cratera, até que uma delas mostra o braço: lá está escrito que já brigaram por isso antes.',
      'Uma criança faz nós num cordão para um homem que perdeu o seu, perguntando a ele o que cada nó deve ser.',
      'Ninguém fala de sinos. Quando alguém fala, todos tocam os próprios cordões ao mesmo tempo.',
      'O chá de lembrar é servido antes de dormir, e todos fazem careta, e todos bebem.',
      'Um recém-chegado jura que vai embora amanhã cedo; no braço do vizinho está escrito que ele disse a mesma coisa há um ano.',
      'Na porta do abrigo, a pedra com a lei da Borda, e todos tocam nela ao entrar, como quem confere se ainda está lá.',
      'O fogo do abrigo é pequeno e de costas para o centro, e ninguém se senta de frente para a cratera.'
    ],
    lendas: [
      'A Torre de Ossos: a torre no centro da cratera foi feita com os ossos de quem tentou tocar o sino antes, e cada um que tenta acrescenta os seus.',
      'O Sino que Ainda Não Tocou: no alto da Torre há um sino feito do bronze dos sinos de todas as cidades destruídas, e o eco dele se ouve antes de ele tocar, como se o som já soubesse que vai acontecer.',
      'A Rainha e a Faca: uma velha da Borda jura que ali uma rainha cortou com uma faca uma coisa que não sangrava sangue; o neto dela jura que foi um sino que caiu do céu. Os dois concordam que não se deve cavar.',
      'O Primeiro Chão: há quem diga, na Borda, que este não é o primeiro chão que os homens pisam, e quem diga que é o último. As duas turmas já se mataram por isso, e nenhuma lembra quem começou.',
      'A Seiva que Faz Lembrar: quem bebe a seiva escura das bordas lembra de casas, rios e reis que nunca existiram, e acorda chorando por eles. Ou é só a fome falando.',
      'O Homem que Voltou do Centro: dizem que um homem foi até o centro e voltou sem nome e sem um rosto que alguém reconhecesse, com uma única palavra escrita no corpo inteiro, por dentro da pele. Ninguém consegue ler a palavra.',
      'A Corda sem Fim: há uma corda amarrada numa estaca da Borda que desce até o centro, e às vezes alguém do outro lado dá um puxão. Ninguém nunca puxou de volta.'
    ],
    pequenas: [
      'Uma mulher acorda, lê na palma da mão "você tem uma filha" e passa a manhã inteira perguntando a todos se a viram.',
      'Um homem escreve no braço de um recém-chegado o motivo dele, com letra caprichada, e assina: "escrito por alguém que também veio".',
      'Duas pessoas que se conhecem há anos se apresentam de novo toda manhã, com a mesma cortesia.',
      'Uma criança da Borda brinca de esquecer: fecha os olhos, abre e pergunta à mãe quem ela é, rindo.',
      'Um velho refaz no próprio braço a lei da Borda com carvão novo, letra por letra, porque a antiga está sumindo.',
      'Um peregrino chega carregando um sino embrulhado em pano, e a Borda inteira o recebe a pedradas antes que ele explique.',
      'Uma mulher dá um nó no cordão de alguém do grupo e diz que é para lembrarem dela; ninguém do grupo sabe o nome dela.',
      'Um homem guarda no bolso uma pedra onde está escrito "por ela", não sabe quem é ela e não joga a pedra fora.',
      'O guia de borda amarra a corda na cintura de um viajante, conta até cem em voz alta e o puxa de volta, e o viajante volta sorrindo sem saber por quê.',
      'Num abrigo, alguém encontra o próprio nome escrito na parede, com a própria letra, numa data de que não lembra.',
      'Um casal da Borda se casa escrevendo o nome um do outro no braço, e reescreve toda manhã.',
      'Uma velha lê para as crianças os nomes escritos nas pedras brancas, como quem conta história, e cada nome vira uma história que ela inventa.',
      'Um coveiro copia para a parede do abrigo grande tudo o que estava escrito no corpo de um peregrino morto, e a parede já está quase cheia.',
      'Um homem jura que foi rei em algum lugar; está escrito no braço dele, com a letra dele, e ninguém acredita, nem ele.',
      'Na manhã seguinte à noite da seiva, uma moça conta que lembrou de uma cidade inteira, com o nome das ruas, e os outros escrevem tudo e discutem até o meio-dia.',
      'Uma mulher desfaz em voz alta os nós do cordão de um morto, um por um, e no último diz "pronto" e chora.'
    ]
  }
});
