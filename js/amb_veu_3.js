/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império do Véu, parte 3 (docs/MUNDO.md §4).
   Os Recifes do Véu (Torre de Coral, Naufrágio do Rei) e o Mar das Argolas (Gruta da que Não Devolve,
   os Cascos, Ilha dos Cantos, Rochedo da Lua Nova). As entradas de Catábase ficam em amb_veu_4.
   Camada de conteúdo: só AMB.registrarMuitos. Flags: amb_veu_*, amb_cat_*. */
'use strict';
(() => {
  const ENC = {
    torre: [{ p: 1, g: [['s_vigia_coral', 1]] }],
    porao: [{ p: 2, g: [['afogado', 2]] }, { p: 1, g: [['sahuagin', 3]] }, { p: 1, g: [['espectro', 2]] }],
    gruta: [{ p: 2, g: [['afogado', 2]] }, { p: 1, g: [['srd_bruxa_mar', 1], ['afogado', 1]], nv: [5, 8] }, { p: 1, g: [['srd_merrow', 2]] }],
    canto: [{ p: 2, g: [['afogado', 2]] }, { p: 1, g: [['harpia', 2]] }]
  };

  AMB.registrarMuitos({
    /* ==================================================================
       TORRE DE CORAL
       ================================================================== */
    'lug:m2_torre_coral': {
      txt: {
        desc: 'Uma torre que não foi construída: cresceu, branca e porosa, num rochedo a oeste do Palácio Afogado, em espirais que parecem dedos fechando. Lá dentro vivem os sacerdotes do Véu, que escutam com conchas encostadas nas paredes o que se diz do outro lado. Ninguém fala acima de um sussurro. O mar, lá fora, fala por todos.',
        clima: ['Um bote de mãe atravessa o recife rumo à escada.', 'Um sacerdote passa de concha no ouvido, sem ver ninguém.', 'O coral da torre estala, crescendo.'],
        sentidos: { cheiro: 'Coral branco, incenso de alga e sal.', som: 'Sussurros, e o mar dentro das conchas.', luz: 'Branco de osso, mesmo na sombra.' },
        gente: 'Sacerdotes do Véu de rosto meio coral, a Sibila da Concha, que quase nunca se vê, e as mães que remam até a escada para perguntar e voltam sem resposta.'
      },
      historia: {
        fundacao: 'Na noite em que o farol da Ilha do Farol foi apagado, dizem os guias de recife, a torre começou a crescer neste rochedo, um palmo por noite, como se a luz que não podia mais acender tivesse ido para dentro do coral. Os primeiros sacerdotes chegaram de barco e encontraram as conchas já encostadas nas paredes, à espera.',
        ferida: 'A trempe de bronze do oráculo tem quatro pés, e um foi serrado. Ninguém da torre lembra quando, nem quem, nem por quê. Desde então a trempe balança, e a Sibila responde em versos que servem para os dois lados.',
        agora: 'O escutador-mor guarda os nomes de todas as crianças levadas num livro de coral que ninguém mais consegue ler, e diz que é para o bem das mães. O juízo da Sibila declara quem é devedor do mar, e o palácio cumpre.',
        segredo: 'O coral da torre cresce mais nas noites de lua nova. Os noviços medem a parede de manhã e anotam, e nunca mostram a ninguém o que a conta deles diz.',
        quem: [
          { n: 'Cadoc Concha-Funda', papel: 'escutador-mor da Torre', quer: 'ouvir uma vez, inteira, a voz do outro lado sem a concha', teme: 'já não conseguir ouvir este lado' },
          { n: 'Hipólito Concheiro', papel: 'irmão-escuta que nunca responde às mães', quer: 'que alguma mãe pare de vir', teme: 'responder uma vez e não conseguir parar' },
          { n: 'Ludovina', papel: 'a Sibila da Concha', quer: 'que alguém acredite no verso certo, uma vez, antes de ser tarde', teme: 'o dia em que a concha se calar' },
          { n: 'Soledade Maresia', papel: 'mãe da Ilha das Algas que voltou à escada', quer: 'só saber se ele está com frio', teme: 'saber o nome' }
        ]
      },
      pontos: [
        { id: 'tc_maes', t: 'Esperar na escada com as mães', txt: 'Elas não conversam entre si. Cada uma tem uma pergunta só, a mesma de todas, dita de jeitos diferentes. Quando um sacerdote passa, elas falam ao mesmo tempo, baixinho, e o sacerdote passa. Depois de um tempo, elas descem a escada e remam para casa, e amanhã outras sobem.' },
        { id: 'tc_cadoc', t: 'Pedir para falar com o escutador-mor', teste: { per: 'persuasao', cd: 16 },
          ok: { txt: 'Cadoc Concha-Funda recebe o grupo de concha encostada na orelha e fala sem tirar. "Eles estão bem", diz, antes de qualquer pergunta. "Esqueceram. Isso é estar bem, lá." Depois, mais baixo: "Eu é que não esqueço. Quem guarda o livro não pode." E manda o grupo embora com um gesto.', fx: [{ xp: 100 }] },
          falha: { txt: 'Um noviço explica que o escutador-mor não recebe ninguém. "Ele ouve o outro lado melhor que este", diz, e parece orgulhoso e assustado ao mesmo tempo.' } },
        { id: 'tc_templo', t: 'Pedir uma bênção aos sacerdotes do Véu', acao: 'templo' },
        { id: 'tc_cadeia', t: 'Perguntar pelo juízo da Sibila', txt: 'Quando a Sibila diz que alguém é devedor do mar, o palácio cumpre: gaiola, bote sem remos, ou a pedra. Ninguém discute o juízo. Os sacerdotes dizem que a Sibila não julga: escuta. "Quem julga é o outro lado. Ela só repete."' }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'penumbra', perigo: 0
    },
    'lug:m2_torre_coral/ceu': {
      n: 'O Céu dos Presságios', chamada: 'Olhar o céu de onde vêm os presságios', estrato: 'ceu', variante: 'mitico',
      txt: {
        desc: 'Os sacerdotes do Véu leem o céu como leem a concha: em versos. A chuva é a espuma do mar de cima; o raio é Aitheron mudando de ideia; a gaivota sozinha contra o vento é alguém do outro lado procurando o caminho. Nas tardes claras, do alto do rochedo, às vezes se vê no horizonte do sul uma luz dourada que os sacerdotes de olhos pintados chamam de glória, e os noviços sem pintura chamam de outra coisa, baixinho.',
        clima: ['Um raio sem trovão risca o mar de cima.', 'Uma gaivota sozinha, contra o vento.', 'A luz dourada sobe no sul e fica tempo demais.'],
        sentidos: { cheiro: 'Ozônio e sal.', som: 'O vento passando pelos furos do coral como uma flauta.', luz: 'Prata, rasgada às vezes de ouro.' }
      },
      pontos: [
        { id: 'tcc_verso', t: 'Pedir a um noviço que leia o céu de hoje', teste: { per: 'religiao', cd: 13 },
          ok: { txt: 'O noviço olha muito tempo e recita: "Quando a rede rasgar, o peixe cai para cima; quem esperava embaixo vai esperar em cima." Depois diz que todo verso serve para os dois lados. Este, ele acha, serve para três.', fx: [{ xp: 50 }] },
          falha: { txt: 'O noviço lê, mas o verso que sai é só sobre chuva. "Às vezes o céu não diz nada", admite. "Mas a gente não pode dizer isso às mães."' } },
        { id: 'tcc_dourado', t: 'Ficar até a luz dourada subir no sul', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'Ela sobe devagar, bonita demais, e com ela, muito fraco, vindo de longe, três vozes que dizem a mesma palavra três vezes. Os sacerdotes de olhos pintados saem para a escada e abrem os braços. Um noviço sem pintura puxa a manga de quem está ao lado e diz, quase sem som: "Não olha muito. Ela gosta de ser olhada."', fx: [{ xp: 100 }] },
          falha: { txt: 'A luz dourada é tão bonita que dá vontade de pintar os olhos, para vê-la mesmo de pálpebra fechada. A vontade passa. Quase toda.', fx: [{ trevas: 1, em: 'ator' }] } }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:m2_torre_coral/alto': {
      n: 'A Espiral Branca', chamada: 'Subir pela espiral de coral até o topo da torre', estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'A escada da torre é a própria espiral do coral, subindo por dentro e por fora, com conchas encostadas em cada curva. No topo, um terraço sem parapeito, branco de sol, onde os sacerdotes mais velhos escutam o céu com conchas viradas para cima. De lá se vê o recife inteiro e, ao sul, a proa de ouro do Naufrágio do Rei.',
        clima: ['Conchas viradas para o céu, em fila.', 'O vento entra nos furos do coral e assobia.', 'Uma proa de ouro brilha ao sul.'],
        sentidos: { cheiro: 'Sal seco.', som: 'O céu dentro das conchas: um rumor de chuva que ainda não veio.', luz: 'Sol branco no coral branco.' }
      },
      pontos: [
        { id: 'tca_concha', t: 'Escutar o céu numa concha virada para cima', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'O céu dentro da concha não é vento: é um mar de cabeça para baixo, com ondas que quebram para cima. Por baixo das ondas, longe, uma voz de homem enorme ri, ou chora, e depois se cala, como quem foi mandado calar.', fx: [{ xp: 100 }] },
          falha: { txt: 'A concha devolve um zumbido que não para nem depois de tirada do ouvido. Ele dura até o anoitecer.', fx: [{ dano: '1d6', t: 'psi', em: 'ator' }] } },
        { id: 'tca_proa', t: 'Olhar a proa de ouro ao sul', fx: [{ descobre: 'm2_naufragio_rei' }], txt: 'Um navio de três mastros deitado de lado no recife, com a proa de ouro maciço voltada para cima como um queixo orgulhoso. Os sacerdotes não olham para lá. Dizem que o rei do navio ainda dá audiências, e que quem não sabe o nome dele fica para a corte.' }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_torre_coral/interior': {
      n: 'A Fenda do Oráculo', chamada: 'Entrar na sala da fenda, onde a Sibila escuta', estrato: 'interior', variante: 'nave',
      txt: {
        desc: 'No coração da torre, uma sala redonda e baixa, sem janela, com uma fenda no chão de onde sobe uma névoa morna que cheira a mar fundo. Sobre a fenda, uma trempe de bronze de quatro pés, e um deles foi serrado, de modo que ela balança. A Sibila senta ali, com uma concha grande encostada ao ouvido, e responde em versos que servem para os dois lados.',
        clima: ['A trempe balança no pé que falta.', 'A névoa da fenda sobe em fios, como dedos.', 'Conchas encostadas nas paredes, todas viradas para a fenda.'],
        sentidos: { cheiro: 'Névoa morna de mar fundo e incenso de alga.', som: 'A respiração da Sibila e o chiado da fenda.', luz: 'Uma única lamparina, e a névoa que brilha.' },
        gente: 'A Sibila, quase sempre de olhos fechados, e um sacerdote que anota os versos em tábuas de cera, sem entender.'
      },
      pontos: [
        { id: 'tci_oraculo', t: 'Fazer uma pergunta à Sibila', fx: [{ ouro: -10 }], teste: { per: 'religiao', cd: 12 },
          ok: { txt: 'A Sibila escuta a concha muito tempo, e responde num verso só: "O que desce com a romã volta com a primavera; o que desce com a pedra, não volta; o que desce cantando, volta sem o que foi buscar." O sacerdote anota. Ninguém explica. Depois de uma noite, quem perguntou entende metade.', fx: [{ xp: 100 }] },
          falha: { txt: 'A Sibila responde, mas a névoa engole metade do verso, e o que sobra é só o fim: "...e a tesoura não estava lá." O sacerdote anota assim mesmo, porque tudo o que ela diz se anota.' } },
        { id: 'tci_pe', t: 'Examinar o pé serrado da trempe', teste: { per: 'investigacao', cd: 14 },
          ok: { txt: 'O corte é antigo e limpo, de serra de bronze, feito com calma. No toco que sobrou, quase apagado, um desenho miúdo: uma mão aberta, de palma para cima, como quem oferece ou recebe. Nos outros três pés, os desenhos são uma rede, uma braça e uma tesoura.', fx: [{ xp: 150 }, { flag: 'amb_veu_quarta' }] },
          falha: { txt: 'Bronze velho, verde, liso de mão. O sacerdote das tábuas pede que não toquem na trempe: ela já balança o bastante.' } },
        { id: 'tci_quarta', t: 'Dizer à Sibila que as Redeiras eram três e mais uma', se: { flag: 'amb_veu_quarta' }, teste: { per: 'persuasao', cd: 15 },
          ok: { txt: 'A Sibila abre os olhos pela primeira vez. São cinzentos e muito velhos. Ela não responde em verso: responde em voz de gente. "Eu sei. A concha também sabe. Ela fala da quarta toda noite, e eu não repito." Fecha os olhos. O sacerdote não anota. Ninguém pede que anote.', fx: [{ xp: 200 }] },
          falha: { txt: 'A trempe balança forte, a névoa sobe de repente, e o sacerdote das tábuas manda o grupo sair. Lá fora, ele pede, tremendo, que ninguém diga aquilo num barco.' } },
        { id: 'tci_templo', t: 'Pedir aos sacerdotes uma cura de névoa', acao: 'templo' }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'penumbra', perigo: 0
    },
    'lug:m2_torre_coral/subsolo': {
      n: 'As Raízes de Coral', chamada: 'Descer às raízes de onde a torre cresce', estrato: 'subsolo', variante: 'raizes',
      txt: {
        desc: 'A torre tem raízes: galerias de coral branco que descem pelo rochedo até debaixo do mar, finas como veias, cheias de água até a cintura. É daqui que ela cresce. Nas paredes das raízes, o coral forma letras que ninguém escreveu, e as letras viram nomes se a pessoa olhar de canto. É isso o livro de coral do escutador-mor: não um livro, a própria torre.',
        clima: ['Letras no coral, que somem quando se olha direto.', 'A água da raiz é morna.', 'Um estalo: a torre crescendo um pouco.'],
        sentidos: { cheiro: 'Coral vivo, quase doce.', som: 'Um sussurro que vem de dentro da parede.', luz: 'O coral brilha fraco, branco, por dentro.' }
      },
      pontos: [
        { id: 'tcs_ler', t: 'Tentar ler os nomes no coral', teste: { per: 'percepcao', cd: 16 },
          ok: { txt: 'De canto de olho, um nome inteiro, simples, de alguém das Algas, e a palavra "frio" riscada ao lado, e por cima do risco: "não". Depois, só coral. Quem leu fica sabendo uma coisa que não pode contar a ninguém, e sobe calado.', fx: [{ xp: 150 }] },
          falha: { txt: 'As letras escorregam. O sussurro da parede aumenta, e por um instante parece chamar quem olha pelo próprio nome.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'tcs_crescer', t: 'Pôr a mão onde o coral está crescendo', txt: 'O coral está morno e se mexe sob a palma, devagar, como pele. Ele cresce na direção do sul, sempre, para o lado do centro do mundo. Os noviços, que medem, sabem disso há anos.' },
        { id: 'tcs_luta', t: 'Enfrentar o Vigia que guarda as raízes', luta: { inim: [['s_vigia_coral', 2]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.torre,
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       NAUFRÁGIO DO REI
       ================================================================== */
    'lug:m2_naufragio_rei': {
      txt: {
        desc: 'Na maré baixa, o recife do sudoeste mostra o casco: um navio de três mastros deitado de lado, coberto de cracas, com a proa de ouro maciço voltada para cima. Era o navio de um rei de quem ninguém lembra o nome, afundado com a corte e o tesouro. Um buraco no costado deixa entrar, por algumas horas. De dentro vem uma música de corte tocada debaixo da água.',
        clima: ['A proa de ouro pega o sol e cega.', 'Uma música lenta, desafinada, vem do porão.', 'Um bote amarrado ao recife, sem ninguém.'],
        sentidos: { cheiro: 'Madeira podre e ouro molhado, que tem cheiro de moeda.', som: 'A música do porão, e a maré voltando.', luz: 'Uma luz verde saindo do buraco do costado.' },
        gente: 'Caçadores de naufrágio que contam as saídas de qualquer lugar, e os que não saíram.'
      },
      pontos: [
        { id: 'nr_nome', t: 'Perguntar aos caçadores o nome do rei', teste: { per: 'historia', cd: 16 },
          ok: { txt: 'Ninguém sabe. Mas um velho caçador conta que, nos papéis de um baú que tirou do porão, o nome do rei estava raspado em todas as páginas, a faca, uma por uma, como se alguém quisesse que ele mesmo esquecesse. "Ele pergunta o nome dele a quem entra", diz o velho, "porque ele também não sabe".', fx: [{ xp: 100 }] },
          falha: { txt: 'Os caçadores riem sem graça. Se soubessem, já teriam entrado e saído ricos.' } },
        { id: 'nr_mare', t: 'Calcular quanto tempo a maré dá lá dentro', se: { flag: 'amb_veu_mare' }, txt: 'Três cantos de remo de vazante grande, menos o tempo de entrar e de sair. Dá para uma audiência curta, ou para uma fuga longa. Não dá para as duas coisas.' },
        { id: 'nr_explorar', t: 'Rodear o recife em volta do casco', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: [{ p: 2, g: [['sahuagin', 3]] }],
      musica: 'explorar', luz: 'dia', perigo: 1
    },
    'lug:m2_naufragio_rei/alto': {
      n: 'A Proa de Ouro', chamada: 'Escalar o casco até a proa de ouro', estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'A proa de ouro é uma figura de mulher de braços abertos, do tamanho de uma casa, presa na ponta do casco voltado para o céu. O ouro é maciço, gasto pelo mar, e o rosto dela foi raspado a faca até virar uma superfície lisa e brilhante, onde o céu se reflete. Os caçadores juram que ninguém consegue tirar um grama dali.',
        clima: ['O rosto liso reflete as nuvens.', 'Gaivotas não pousam no ouro.', 'O casco geme sob os pés.'],
        sentidos: { cheiro: 'Sal e metal quente.', som: 'O casco gemendo e a música abafada lá embaixo.', luz: 'Ouro e céu, ofuscantes.' }
      },
      pontos: [
        { id: 'nra_rosto', t: 'Olhar o rosto raspado da figura de proa', teste: { per: 'investigacao', cd: 14 },
          ok: { txt: 'A raspagem é antiga, feita com raiva e com medo, em golpes curtos. Sobrou, num canto, um pedaço de cabelo esculpido e uma orelha. E nas mãos abertas da figura, intactas, uma pequena coisa em ouro: um fio, enrolado, que ela oferece a quem olha. As velhas das ilhas diriam que figura de proa sem rosto é coisa da quarta, e raspariam o casco inteiro.', fx: [{ xp: 100 }, { flag: 'amb_veu_quarta' }] },
          falha: { txt: 'O ouro cega. Fica só a sensação de ter sido olhado de volta por um rosto que não existe mais.' } },
        { id: 'nra_ouro', t: 'Tentar arrancar um pedaço do ouro', teste: { per: 'atletismo', cd: 18 },
          ok: { txt: 'Uma lasca do tamanho de uma unha, depois de uma hora de faca. Na mão, ela esfria e pesa como uma pedra furada. À noite, quem a tirou sonha com uma corte inteira olhando, educada, esperando que devolva.', fx: [{ ouro: 40 }, { trevas: 1, em: 'ator' }] },
          falha: { txt: 'A faca quebra no ouro. O casco geme alto, e lá embaixo a música para, como se alguém tivesse levantado a cabeça.', fx: [{ dano: '1d6', t: 'cort', em: 'ator' }] } }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_naufragio_rei/subsolo': {
      n: 'O Porão do Rei', chamada: 'Entrar pelo buraco do costado na maré baixa', estrato: 'subsolo', variante: 'masmorra',
      txt: {
        desc: 'Lá dentro, o navio está de lado, e as escadas são paredes e as paredes são chão. Corredores de madeira inchada levam ao porão, de onde vem a luz verde e a música. Cortesãos afogados, de chapéu na mão, esperam em fila nos corredores, de pé na água, como quem aguarda a vez de ser recebido.',
        clima: ['Uma fila de cortesãos afogados, de chapéu na mão.', 'A música de corte, mais alta a cada passo.', 'A maré já começou a voltar.'],
        sentidos: { cheiro: 'Madeira podre e perfume velho.', som: 'Violinos debaixo da água e passos de dança.', luz: 'Verde, saindo das frestas do porão.' }
      },
      pontos: [
        { id: 'masmorra', t: 'Entrar no Porão do Rei', acao: 'masmorra', k: 'mas', desc: 'Masmorra: o porão e a corte do rei sem nome' },
        { id: 'nrs_fila', t: 'Entrar na fila dos cortesãos', teste: { per: 'atuacao', cd: 15 },
          ok: { txt: 'Chapéu na mão, cabeça baixa, passo de corte. Os cortesãos dão lugar, educados. Um deles, uma mulher de vestido de festa podre, sussurra: "Ele vai perguntar o nome. Diga qualquer um com convicção. Ele não lembra o dele, mas reconhece mentira mal contada." E volta ao lugar.', fx: [{ xp: 100 }] },
          falha: { txt: 'A fila inteira vira a cabeça ao mesmo tempo. Ninguém fura fila na corte, nem morto.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'nrs_fenda', t: 'Procurar a passagem da proa, por baixo do porão', teste: { per: 'investigacao', cd: 16 },
          ok: { txt: 'Na proa, debaixo das tábuas soltas, a madeira acaba e começa uma gruta de coral branco, com degraus de pedra descendo e o eco de outra música, mais nova, de gente viva. Os caçadores nunca chegaram aqui: a corte não deixa ninguém passar do porão. Por baixo da proa de ouro, o navio dá para as grutas do mar.', fx: [{ flag: 'amb_cat_naufragio' }, { xp: 100 }] },
          falha: { txt: 'A maré sobe, e a proa se enche de água antes de o grupo achar qualquer coisa. É hora de sair, ou de ficar para a corte.' } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.porao,
      musica: 'masmorra', luz: 'penumbra', perigo: 2
    },

    /* ==================================================================
       GRUTA DA QUE NÃO DEVOLVE
       ================================================================== */
    'lug:gruta_ondessa': {
      txt: {
        desc: 'Uma gruta marinha de boca larga numa falésia do sul, onde vão parar todas as coisas perdidas no mar: anéis, barcos, cartas, remos com nome. A maré entra e não sai do jeito que entrou. Os ilhéus do sul não dizem o nome da gruta nem dentro de casa, e quem passa perto rema calado.',
        clima: ['Um remo com nome boia na boca da gruta.', 'A maré entra e o som que volta é de outra água.', 'Uma bota boa, ainda com o laço, encalhada na pedra.'],
        sentidos: { cheiro: 'Mar parado e coisas de gente molhadas.', som: 'A gruta respirando, funda e lenta.', luz: 'Cinza na boca, preto lá dentro.' },
        gente: 'Ninguém mora aqui. Às vezes uma mãe ou uma viúva rema até a boca, olha, e volta sem entrar.'
      },
      pontos: [
        { id: 'go_boca', t: 'Revirar o que a maré deixou na boca da gruta', uma: 1, teste: { per: 'investigacao', cd: 12 },
          ok: { txt: 'Um anel de casamento, uma bússola parada, um pente de osso, e uma carta lacrada em cera de abelha, endereçada a alguém da Ilha dos Cantos. A gruta ainda não engoliu estas coisas: estão na boca, esperando. Pegar parece roubo, e é.', fx: [{ ouro: 15 }, { trevas: 1, em: 'ator' }] },
          falha: { txt: 'A maré volta antes da hora e leva de volta tudo o que estava na boca. A gruta não deixa escolher.' } },
        { id: 'go_devolver', t: 'Devolver ao mar uma coisa que se tem, sem pedir nada', fx: [{ trevas: -1, em: 'ator' }], uma: 1, txt: 'Uma moeda, uma fita, um botão: qualquer coisa. A gruta engole sem barulho. As velhas dizem que a que não devolve gosta de quem dá sem pedir de volta, porque é a única coisa que ninguém nunca faz com ela.' },
        { id: 'go_explorar', t: 'Rondar a falésia da gruta', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: [{ p: 1, g: [['afogado', 2]] }],
      musica: 'explorar', luz: 'penumbra', perigo: 1
    },
    'lug:gruta_ondessa/subsolo': {
      n: 'A Câmara das Coisas Perdidas', chamada: 'Entrar na câmara onde o mar guarda o que leva', estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Dentro da gruta, a primeira câmara é alta como uma nave, e o chão é feito do que o mar perdeu: barcos inteiros empilhados, remos, redes, baús, sapatos, cartas que a água não desfez. Tudo arrumado, como numa casa. Mais para o fundo, onde a maré entra e não sai, a água fica parada e escura, e as coisas lá não estão arrumadas: estão guardadas.',
        clima: ['Uma pilha de remos com nomes, arrumada por tamanho.', 'Cartas secas penduradas como roupa no varal.', 'A água do fundo não reflete a luz.'],
        sentidos: { cheiro: 'Sal, papel e madeira velha.', som: 'Gotas, e o arrastar lento de alguma coisa pesada lá no fundo.', luz: 'Nenhuma, a não ser a que se traz; e lá no fundo, um brilho de pérola.' }
      },
      pontos: [
        { id: 'goc_carta', t: 'Ler uma das cartas penduradas', teste: { per: 'investigacao', cd: 12 },
          ok: { txt: '"Volto na primavera. Guarda a faca do meu pai, que é a coisa mais valiosa que eu tenho." Assinada por um marinheiro da Ilha das Viúvas. A data é de antes do inverno grande. Alguém, aqui dentro, pendurou a carta com cuidado, para secar.', fx: [{ xp: 50 }] },
          falha: { txt: 'A carta desmancha nos dedos. Lá no fundo, o arrastar para, como quem escuta.' } },
        { id: 'goc_fundo', t: 'Ir até a borda da água parada do fundo', teste: { sv: 'sab', cd: 15 },
          ok: { txt: 'Na borda, a água não é água: é paciência. Debaixo dela, coisas guardadas, muitas, sem ordem, e no meio um brilho de pérola do tamanho de um olho. Recuar é a coisa mais difícil que o grupo fez na semana. Mas recua. Mais para lá, a maré entra e não sai, e aquilo não é para hoje.', fx: [{ xp: 100 }] },
          falha: { txt: 'A água parada chama sem som, e os pés vão sozinhos até ela molhar os tornozelos. Fria como esquecimento. Alguém do grupo puxa de volta.', fx: [{ cond: 'esquecido', em: 'ator' }] } },
        { id: 'goc_passagem', t: 'Procurar a saída baixa que só aparece na vazante', teste: { per: 'percepcao', cd: 15 },
          ok: { txt: 'Na parede da esquerda, longe da água parada, quando a maré baixa, aparece uma fenda com degraus cavados, molhados, e uma corda velha presa num anel de ferro. A corrente de ar que sai dela é morna e cheira a gente e a romã.', fx: [{ flag: 'amb_cat_ondessa' }, { xp: 100 }] },
          falha: { txt: 'A parede é parede. Se há saída, ela só aparece para quem já sabe que ela existe.' } },
        { id: 'goc_luta', t: 'Enfrentar o que arruma as coisas', luta: { inim: [['srd_bruxa_mar', 1], ['afogado', 2]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.gruta,
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       OS CASCOS
       ================================================================== */
    'lug:m2_cascos': {
      txt: {
        desc: 'Três navios velhos encalhados num banco de areia, adernados uns contra os outros e presos por correntes grossas cobertas de craca. São a prisão do Coral: os condenados vivem nos porões, e a maré sobe duas vezes por dia até o pescoço deles. Os que se afogam continuam lá, cumprindo a pena junto com os vivos.',
        clima: ['Na maré baixa, ouve-se gente contando as horas.', 'Uma corrente range e outra responde.', 'Um bote de família traz comida, e o carcereiro cobra a entrada.'],
        sentidos: { cheiro: 'Madeira podre, gente e mar.', som: 'Correntes, contagem e, na preamar, silêncio.', luz: 'Cinza, entrando pelos rombos.' },
        gente: 'O carcereiro de água pela cintura e molho de chaves na mão, famílias pagando para levar comida, presos vivos, e presos que já não estão vivos e não reclamam.'
      },
      pontos: [
        { id: 'cs_contar', t: 'Ouvir os presos contando as horas', txt: 'Contam em voz alta, cada porão um número, como um coro mal ensaiado. Quando a maré começa a subir, a contagem fica mais rápida, depois para, todos ao mesmo tempo. Quando a água desce, recomeça. Alguns números nunca voltam.' },
        { id: 'cs_familia', t: 'Ajudar uma família a pagar a entrada da comida', uma: 1, fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }], txt: 'Duas peças para o carcereiro, e a mulher desce com a cesta para o porão do segundo navio. Volta sem a cesta e de olhos secos. "Ainda respira", diz, para ninguém, e rema para casa.' },
        { id: 'cs_carcereiro', t: 'Perguntar ao carcereiro quem manda nos Cascos', teste: { per: 'persuasao', cd: 13 },
          ok: { txt: 'Nuno Lodo cospe na água. "Eu tenho as chaves. Quem manda é o senhor Owain Corrente-Curta, que mora em terra seca e decide por quantas marés cada um fica. Ele vende o direito de trazer comida. Eu só cobro a entrada." E abre o molho de chaves como quem abre um leque.', fx: [{ xp: 50 }] },
          falha: { txt: '"Visita paga duas peças", diz o carcereiro, e mais nada. A maré não lê sentença, e ele também não.' } }
      ],
      substitui: ['pontos'],
      encontros: [{ p: 1, g: [['l_carcereiro_coral', 1], ['s_vigia_coral', 1]] }],
      musica: 'luto', luz: 'dia', perigo: 1
    },
    'lug:m2_cascos/alto': {
      n: 'A Gávea do Primeiro Casco', chamada: 'Subir ao mastro do navio mais alto', estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'O mastro do primeiro navio ainda está de pé, torto, com uma gávea de tábuas no topo, de onde o carcereiro vigia os botes que chegam. Lá de cima se veem os três cascos inteiros, as correntes, o banco de areia e, na maré baixa, as pegadas de quem anda de um navio a outro.',
        clima: ['O mastro balança e o navio geme.', 'Pegadas na areia que a maré ainda não apagou.', 'Uma gaivota com uma corrente de prata no bico.']
      },
      pontos: [
        { id: 'csa_pegadas', t: 'Seguir com os olhos as pegadas na areia', teste: { per: 'percepcao', cd: 14 },
          ok: { txt: 'As pegadas vão de navio em navio, como devem ir, menos uma trilha: pés descalços, pequenos e leves, que saem do terceiro casco, andam até a borda do banco onde a água é funda e voltam. Toda noite, dizem os presos, alguém sai do terceiro porão e volta antes da maré.', fx: [{ xp: 50 }] },
          falha: { txt: 'A maré já começou a apagar tudo. Só as correntes ficam, como sempre.' } },
        { id: 'csa_vigiar', t: 'Vigiar os botes que chegam', txt: 'Botes de família, um do Coral, e um bote preto sem nome que encosta no terceiro casco na maré baixa, deixa alguma coisa e vai embora sem que o carcereiro desça. Ou o carcereiro não viu, ou foi pago para não ver.' }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_cascos/subsolo': {
      n: 'Os Porões dos Cascos', chamada: 'Descer aos porões na maré baixa', estrato: 'subsolo', variante: 'masmorra',
      txt: {
        desc: 'Nos porões, os presos ficam acorrentados às cavernas do casco, em fila, de pé, com a marca da última maré no peito. Alguns respiram. Outros não, e continuam presos do mesmo jeito, com a mesma paciência. O terceiro navio é o mais fundo, e o porão dele tem uma parte que o carcereiro não visita.',
        clima: ['A marca da água no peito de cada preso.', 'Um preso morto mexe a corrente quando o vivo do lado tosse.', 'A maré começa a entrar pelos rombos.'],
        sentidos: { cheiro: 'Gente presa e água podre.', som: 'Correntes e respiração, e a maré.', luz: 'Frestas cinza nos rombos.' }
      },
      pontos: [
        { id: 'masmorra', t: 'Entrar nos Porões dos Cascos', acao: 'masmorra', k: 'mas', desc: 'Masmorra: os porões da prisão do Coral' },
        { id: 'css_preso', t: 'Conversar com um preso vivo antes da maré', teste: { per: 'intuicao', cd: 12 },
          ok: { txt: 'Um velho de barba branca conta que está aqui por roubar de viúva, que foi justo, e que já pagou. "Não é a maré que mata", diz. "É a conta. A gente conta e conta, e um dia erra o número, e para." Ele conta de novo, devagar, para não errar.', fx: [{ xp: 50 }] },
          falha: { txt: 'O preso só conta. Não responde. Tem medo de perder o número.' } },
        { id: 'css_terceiro', t: 'Ir à parte do terceiro porão que o carcereiro não visita', teste: { per: 'furtividade', cd: 14 },
          ok: { txt: 'Atrás de uma antepara podre, o casco do terceiro navio está rasgado no fundo, e o rasgo não dá para o banco de areia: dá para baixo, para uma gruta de coral onde a água desce em degraus. Há dois risquinhos riscados na madeira, ao lado. Na maré baixa, dá para descer.', fx: [{ flag: 'amb_cat_cascos' }, { xp: 100 }] },
          falha: { txt: 'O carcereiro aparece na escada, de água pela cintura. "Visita é até o segundo navio", diz. "O terceiro é do mar."', fx: [{ ouro: -2 }] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.porao,
      musica: 'masmorra', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       ILHA DOS CANTOS
       ================================================================== */
    'lug:m2_ilha_cantos': {
      txt: {
        desc: 'Um rochedo verde perto da gruta que não devolve, com casas penduradas na encosta e um cais comprido de tábuas que entra pelo mar. De dia, a ilha é silenciosa como qualquer ilha das Marés. À noite, de baixo da água, sobe uma canção lenta, de muitas vozes, e os ilhéus a aprendem e a vendem nos portos. São as canções mais bonitas do mundo, e quem as canta em terra por muito tempo começa a ter sede de água salgada.',
        clima: ['De dia, ninguém cantarola.', 'Uma moça bebe água do mar na concha da mão.', 'Ao anoitecer, a ilha inteira vai para o cais, em silêncio.'],
        sentidos: { cheiro: 'Capim molhado e sal.', som: 'De dia, nada. De noite, o canto de baixo.', luz: 'Verde de encosta e o cais comprido como uma língua.' },
        gente: 'Cantores de lábios rachados, uma mestra que vende canções nos portos, mercadores de música de outras ilhas, e uma moça que canta melhor que os afogados.'
      },
      historia: {
        fundacao: 'Os primeiros cantores eram pescadores que ficaram presos na ilha num inverno de tempestade e passaram as noites ouvindo o mar. Quando a primavera chegou, sabiam vinte canções que ninguém tinha composto, e venderam a primeira por um barco novo.',
        ferida: 'O Cantor Que Calou aprendeu, dizem, a canção que os afogados cantam para a outra, a que não se nomeia, e se ela for cantada em terra uma vez só, todos os do fundo vão sair para ouvir de perto. Ele calou para sempre para não cantar. A ilha guarda a boca dele pintada na parede do teatro.',
        agora: 'A ilha vive da venda de canções. As melhores vozes cantam junto com o mar, na ponta do cais, e bebem água salgada escondidas. Quando um cantor morre, os outros cantam junto dele a primeira canção que ele aprendeu e depois ficam calados até a maré seguinte.',
        segredo: 'Nas canções que a ilha vende há sempre um verso trocado de propósito, para que nenhuma canção de afogado seja cantada inteira em terra. Só a mestra sabe qual verso é falso em cada uma.',
        quem: [
          { n: 'Mercês Espuma', papel: 'mestra dos cantores', quer: 'que a filha pare de beber do mar', teme: 'que a filha seja a voz que os do fundo esperavam' },
          { n: 'Estela Ressaca', papel: 'a melhor cantora da ilha', quer: 'cantar uma canção inteira, sem verso trocado, uma vez', teme: 'nada, e é por isso que a mãe tem medo' },
          { n: 'Salvador Corda-Bamba', papel: 'comprador de canções do continente', quer: 'levar uma canção verdadeira para os salões de Ferro', teme: 'descobrir o verso falso depois de pagar' }
        ]
      },
      pontos: [
        { id: 'ic_comprar', t: 'Comprar uma canção da mestra', fx: [{ ouro: -15 }, { flag: 'amb_veu_cancao' }], txt: 'Mercês Espuma ensina devagar, verso por verso, e no meio de um verso troca uma palavra sem avisar. A canção é linda e triste, de um barco que volta vazio. "Não cante no barco", diz. "Nem perto da água, por uma lua. Depois, pode."' },
        { id: 'ic_estela', t: 'Sentar no cais com Estela e escutar o mar', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'O canto de baixo sobe, de muitas vozes, e Estela canta junto, perfeita, sem errar. Quem escuta entende por que ela bebe do mar: a canção dá uma sede que não é de água. No fim, ela olha para o grupo e diz, rindo: "Eles estão esperando alguém. Não sou eu. Ainda."', fx: [{ xp: 100 }] },
          falha: { txt: 'O canto entra pela pele e a garganta seca de repente. A concha da mão vai sozinha até a água.', fx: [{ cond: 'envenenado', em: 'ator' }] } },
        { id: 'ic_merces', t: 'Perguntar a Mercês o que acontece com as melhores', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: '"Vão cantar com eles", diz Mercês, sem levantar os olhos. "Uma noite, na ponta do cais, a voz fica tão boa que já não é de cá. De manhã, as tábuas estão molhadas e o cais está vazio. A minha mãe foi assim. A minha irmã. Eu fiquei porque nunca fui boa o bastante. Ela é."', fx: [{ xp: 50 }] },
          falha: { txt: 'Mercês muda de assunto para o preço das canções. Mãe nenhuma das Marés fala do que teme em voz alta.' } },
        { id: 'ic_quadro', t: 'Ver os pedidos pregados no cais', acao: 'quadro' }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:m2_ilha_cantos/ceu': {
      n: 'O Céu que Escuta', chamada: 'Olhar o céu enquanto o mar canta', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Nas noites de canto, o céu da ilha fica parado, sem vento, como se também escutasse. As estrelas não piscam. Os cantores dizem que é Lykaros, o da lira, prestando atenção lá do outro lado, e que é por isso que as canções daqui são tão boas: alguém lá em cima está ouvindo.',
        clima: ['Nenhum vento nas noites de canto.', 'As estrelas não piscam.', 'Uma nuvem só, parada, como uma orelha.']
      },
      pontos: [
        { id: 'icc_lira', t: 'Procurar a lira de Lykaros nas estrelas', teste: { per: 'religiao', cd: 13 },
          ok: { txt: 'Sete estrelas em forma de lira, com uma corda faltando. Os cantores dizem que a corda que falta caiu no mar quando o monte afundou, e que é ela que canta lá embaixo, todas as noites, procurando o resto da lira.', fx: [{ xp: 50 }] },
          falha: { txt: 'Estrelas e mais estrelas. O canto de baixo começa, e já não se consegue olhar para cima.' } },
        { id: 'icc_cancao', t: 'Cantar para o céu a canção comprada', se: { flag: 'amb_veu_cancao' }, txt: 'Longe da água, como mandou a mestra, a canção sobe e não volta. Por um instante, o céu inteiro parece prender a respiração. Depois, uma estrela pisca, uma só, e o vento volta.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_ilha_cantos/alto': {
      n: 'O Teatro das Marés', chamada: 'Subir à falésia do teatro', estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'Na falésia da ilha foi cavado um teatro em semicírculo, com degraus de pedra descendo até um palco que a maré cobre e descobre. Os atores de máscara de casca de tartaruga representam quando a maré baixa, e a maré, quando sobe, faz o coro. Na parede do fundo, pintada em vermelho, uma boca fechada: a do Cantor Que Calou.',
        clima: ['A maré sobe no palco no meio de uma cena.', 'Máscaras de casca de tartaruga num banco.', 'Uma boca pintada em vermelho, fechada.'],
        sentidos: { cheiro: 'Pedra molhada e tinta velha.', som: 'O eco perfeito dos degraus, que devolve até um suspiro.', luz: 'Sol de tarde na pedra, e o palco brilhando molhado.' }
      },
      pontos: [
        { id: 'ita_encenar', t: 'Subir ao palco na maré baixa e encenar alguma coisa', teste: { per: 'atuacao', cd: 13 },
          ok: { txt: 'A cena é curta, a voz é boa, e no fim a maré sobe na hora certa, como se tivesse ensaiado. Da plateia, poucos, mas os poucos batem os nós dos dedos na pedra, que é o aplauso das ilhas. Um ator velho oferece uma máscara para a próxima vez.', fx: [{ ouro: 6 }, { xp: 50 }] },
          falha: { txt: 'A maré sobe antes do fim e leva a cena. A plateia ri. Aqui, a maré também é crítica.' } },
        { id: 'ita_boca', t: 'Perguntar pela boca pintada na parede', txt: 'O Cantor Que Calou aprendeu a canção que não se canta em terra e calou para não cantar. Morreu velho, sem uma palavra em quarenta anos. A ilha pintou a boca dele fechada no fundo do teatro, para lembrar aos cantores que a melhor canção é a que se guarda.' },
        { id: 'ita_ouvir', t: 'Sentar nos degraus e ouvir o eco do mar', fx: [{ cura: '1d4', em: 'ator' }], txt: 'O eco devolve o mar inteiro, onda por onda, tão bem que parece haver um segundo mar atrás do primeiro. Depois de um tempo, as preocupações ficam do tamanho certo.' }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_ilha_cantos/interior': {
      n: 'A Casa da Sede', chamada: 'Entrar na casa onde os cantores bebem', estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A taverna dos cantores tem uma regra só: ninguém canta lá dentro. Serve-se chá, aguardente de alga e jarros de água de cisterna, muitos, porque os cantores têm sempre sede. Nas mesas, gente de outras ilhas negocia canções em voz baixa, e de vez em quando alguém cantarola sem querer e a sala inteira faz "shh".',
        clima: ['Jarros de água doce em todas as mesas.', 'Alguém cantarola, e a sala faz "shh".', 'Um comprador conta moedas para uma canção.'],
        sentidos: { cheiro: 'Chá e lábios rachados de sal.', som: 'Conversa baixa e muita água sendo servida.', luz: 'Lamparinas e janelas para a encosta, nunca para o mar.' }
      },
      pontos: [
        { id: 'ici_salvador', t: 'Ouvir o comprador do continente negociar', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: 'Salvador Corda-Bamba quer uma canção inteira, verdadeira, sem verso trocado, e paga o triplo. Ninguém vende. Ele não entende, e acha que é teatro para subir o preço. Uma cantora velha, ao lado, diz baixinho: "Se ele levar uma inteira, os de baixo vão atrás dele até Ferro."', fx: [{ xp: 50 }] },
          falha: { txt: 'Negócio de canção é feito no ouvido. Daqui, só se ouvem números.' } },
        { id: 'rumores', t: 'Ouvir o que se fala entre um jarro e outro', acao: 'rumores' },
        { id: 'dormir', t: 'Pedir um quarto do lado da encosta', acao: 'estalagem' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },
    'lug:m2_ilha_cantos/subsolo': {
      n: 'A Gruta do Coro', chamada: 'Descer à gruta debaixo do cais, onde o canto se ouve de perto', estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Debaixo do cais comprido, a maré cavou uma gruta que se abre para o mar fundo, e é dali que o canto sobe. Na vazante, dá para descer pelas estacas do cais até uma laje molhada e ouvir de perto. As paredes têm marcas de mãos de cantores que vieram aprender, e algumas marcas vão até a beira da água e param.',
        clima: ['Marcas de mãos que vão até a água.', 'O canto, tão perto que dá para ouvir a respiração entre os versos.', 'Uma máscara de casca de tartaruga boiando.'],
        sentidos: { cheiro: 'Mar fundo.', som: 'O coro de baixo, inteiro, sem verso trocado.', luz: 'Nenhuma, só a lua entrando entre as tábuas.' }
      },
      pontos: [
        { id: 'ics_aprender', t: 'Aprender um verso direto do mar', teste: { sv: 'sab', cd: 16 },
          ok: { txt: 'Um verso só, inteiro, verdadeiro. Fica na cabeça como um anzol. Quem aprendeu sabe, sem que ninguém diga, que nunca deve cantá-lo em terra. E sabe também que vai ter vontade, um dia.', fx: [{ xp: 150 }, { trevas: 1, em: 'ator' }] },
          falha: { txt: 'O canto puxa. Os pés vão até a beira da laje, onde as marcas de mão param. Uma mão viva puxa de volta pelo cinto.', fx: [{ dano: '1d8', t: 'frio', em: 'ator' }, { cond: 'amedrontado', em: 'ator' }] } },
        { id: 'ics_luta', t: 'Enfrentar os que sobem para ver quem escuta', luta: { inim: [['afogado', 2]] } },
        { id: 'ics_mascara', t: 'Pegar a máscara que boia', uma: 1, txt: 'É de casca de tartaruga, de ator, com a boca fechada pintada por dentro. No verso, gravado: "para quem sobe sem cantar". Os cantores, lá em cima, vão reconhecer a máscara, e vão olhar para o grupo de outro jeito.', fx: [{ rep: 'povo', v: 1 }] }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.canto,
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       ROCHEDO DA LUA NOVA
       ================================================================== */
    'lug:m2_rochedo_lua': {
      txt: {
        desc: 'Uma pedra lisa e escura no mar ao sul de Brumafunda, do tamanho de uma praça, com argolas de ferro chumbadas na rocha em fileiras. Cada argola tem um pedaço de corda podre amarrado, e muitas têm flores secas presas no ferro. As flores secam. As argolas, não.',
        clima: ['Uma mãe amarra flores de urze numa argola, uma por uma.', 'Um Vigia de tridente olha de longe.', 'O mar bate na pedra, sem pressa.'],
        sentidos: { cheiro: 'Flor seca e ferro molhado.', som: 'Onda na pedra, e o vento nas argolas.', luz: 'Um cinza aberto, sem nenhuma sombra para se esconder.' },
        gente: 'Mães das ilhas pequenas do sul, entre uma lua e outra, e um Vigia velho que joga as flores no mar toda manhã, por ordem.'
      },
      pontos: [
        { id: 'rl_flores', t: 'Ajudar uma mãe a amarrar as flores', fx: [{ trevas: -1, em: 'ator' }], uma: 1, txt: 'Flores de urze, roxas, amarradas no ferro com linha de rede. Ela não agradece, nem precisa. No fim, encosta a testa na argola por um instante e diz baixinho uma coisa que não é um nome. Depois volta para o barco.' },
        { id: 'rl_vigia', t: 'Perguntar ao Vigia por que ele joga as flores fora', teste: { per: 'persuasao', cd: 14 },
          ok: { txt: 'O velho de coral nas faces demora. "Ordem", diz. Depois, mais baixo: "Se eu não jogo, outro joga, e joga com raiva. Eu jogo uma por uma, e espero elas afundarem. Cinquenta anos." Ele olha a mãe que amarra flores. "Ela não sabe que eu sei o nome."', fx: [{ xp: 100 }] },
          falha: { txt: 'O Vigia aponta o tridente para o barco. Não ameaça: indica. A conversa acabou.' } },
        { id: 'rl_explorar', t: 'Rondar o rochedo de barco', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: [{ p: 1, g: [['s_vigia_coral', 1]] }],
      musica: 'luto', luz: 'dia', perigo: 0
    },
    'lug:m2_rochedo_lua/ceu': {
      n: 'O Céu da Lua que Falta', chamada: 'Olhar o céu sobre o rochedo das argolas', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Sobre o rochedo, o céu parece sempre esperar a lua nova, mesmo quando ela está cheia. As mães dizem que Rhoa, a da Romã, passa por aqui no outono com a tocha, procurando, e que é por isso que às vezes, nas noites mais escuras, uma luz pequena atravessa o céu do sul para o norte, devagar, e some no mar.',
        clima: ['Uma luz pequena atravessa o céu do sul para o norte.', 'Gaivotas não voam sobre a pedra.', 'Uma nuvem em forma de mão aberta.']
      },
      pontos: [
        { id: 'rlc_tocha', t: 'Esperar a luz pequena que atravessa o céu', teste: { per: 'percepcao', cd: 15 },
          ok: { txt: 'Ela passa, devagar, baixa, do tamanho de uma tocha vista de longe. Não é estrela: estrela não para. Esta para, sobre o rochedo, por um instante, e depois segue e some no mar, sem chiar. As mães que viram não comentam. Voltam no outono seguinte.', fx: [{ xp: 100 }] },
          falha: { txt: 'A noite passa inteira sem luz nenhuma. Talvez ela só passe para quem veio de uma ilha pequena do sul.' } },
        { id: 'rlc_rhoa', t: 'Rezar a Rhoa pelos que descem', fx: [{ cura: '1d6', em: 'todos' }], uma: 1, txt: 'Reza-se a Rhoa pedindo luz, não volta. Que quem desceu tenha uma tocha lá embaixo. As mães rezam assim, e é a única reza das ilhas que não pede nada para quem reza.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_rochedo_lua/subsolo': {
      n: 'O Pé do Rochedo', chamada: 'Mergulhar até o pé do rochedo', estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Debaixo d\'água, o rochedo desce reto até um fundo de areia branca, e é limpo, sem alga, sem coral, como se alguém o esfregasse. No pé dele, na areia, as flores que o Vigia joga toda manhã se juntam num monte roxo e marrom que a corrente não leva. Mais nada. As mães nunca mergulham. Seria demais.',
        clima: ['Um monte de flores no fundo, que a corrente não desfaz.', 'A pedra limpa demais.', 'Um peixe pequeno entre as flores.'],
        sentidos: { cheiro: 'Nenhum.', som: 'Nenhum.', luz: 'Azul-claro, e o roxo das flores.' }
      },
      pontos: [
        { id: 'rls_flores', t: 'Mergulhar até o monte de flores', teste: { sv: 'con', cd: 12 },
          ok: { txt: 'De perto, as flores não estão podres: estão arrumadas. Cada uma no seu lugar, em fileiras, como as argolas lá em cima. Alguém, aqui embaixo, arruma as flores das mães. Quem viu sobe e não conta às mães, porque não saberia dizer se é bom ou ruim.', fx: [{ xp: 100 }] },
          falha: { txt: 'O fôlego acaba antes do fundo. Lá embaixo, o roxo das flores fica olhando para cima.', fx: [{ dano: '1d4', t: 'cont', em: 'ator' }] } },
        { id: 'rls_pedra', t: 'Passar a mão na pedra lisa debaixo d\'água', txt: 'Lisa como pele, morna como pele. Não tem marca de argola nem de corda. O que acontece em cima não chega aqui embaixo, ou chega e é limpo todas as manhãs.' }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'penumbra', perigo: 0
    }
  });
})();
