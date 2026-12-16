/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Reino do Céu de Jade, parte 2 (docs/MUNDO.md §4).
   A Margem dos Rostos (Lago Congelado, Feira do Degelo, Câmara dos que Esperam), os Jantares Frios (Torre de Vigia
   do Norte, Aldeia da Mesa Posta, Baía dos Navios Presos) e os Campos do Degredo (Degredo Branco).
   As entradas de Lanterna Funda ficam em amb_jade_4. Camada de conteúdo: só AMB.registrarMuitos. Flags: amb_jade_*, amb_lan_*. */
'use strict';
(() => {
  const ENC = {
    lago: [{ p: 2, g: [['a_rosto', 2]] }, { p: 1, g: [['lobo_inverno', 1]] }, { p: 1, g: [['srd_mefite_gelo', 3]] }],
    gelo: [{ p: 2, g: [['a_rosto', 1], ['srd_mefite_gelo', 2]] }, { p: 1, g: [['espectro', 2]] }],
    camara: [{ p: 1, g: [['espectro', 1]] }, { p: 1, g: [['n_corvos', 1]] }],
    torre: [{ p: 2, g: [['esqueleto', 2], ['sepulcral', 1]] }, { p: 1, g: [['lobo_atroz', 2]] }, { p: 1, g: [['n_corvos', 1]] }],
    baia: [{ p: 2, g: [['l_baia_tripulante', 3]] }, { p: 1, g: [['espectro', 1], ['l_baia_tripulante', 1]] }],
    degredo: [{ p: 2, g: [['l_degredado', 3]] }, { p: 1, g: [['lobo_atroz', 2]] }, { p: 1, g: [['juramentado', 1]] }]
  };
  /* Hua-Lin (js/martires_4.js) só trabalha no nicho enquanto vive solta: presa, espera o Tribunal dos Dez; salva,
     perde o cargo e nunca mais entra na Câmara; tirada à força, foge do Secretariado; morta, fica na última fila */
  const HUALIN_AQUI = [{ semFlag: 'mr_hualin_morto' }, { semFlag: 'mr_hualin_preso' }, { semFlag: 'mr_hualin_salvo' }, { semFlag: 'mr_hualin_resgatado' }];

  AMB.registrarMuitos({
    /* ==================================================================
       LAGO CONGELADO
       ================================================================== */
    'lug:lago_hrimvald': {
      txt: {
        desc: 'Um lago congelado onde, debaixo do gelo, há rostos olhando para cima. Milhares de rostos, de olhos abertos, alguns de gente que os margeiros sabem dizer o nome. Os de Cima dizem que aqui dorme o Rei-Dragão do norte, o que choveu sem ordem e foi condenado a dormir debaixo do gelo; os margeiros dizem que embaixo há outra coisa, mais paciente, e não dizem o nome.',
        clima: ['Um rosto debaixo do gelo parece seguir quem passa.', 'O gelo estala longe, como porta batendo.', 'Na borda norte, os rostos olham para o outro lado.'],
        sentidos: { cheiro: 'Nenhum: o frio come o cheiro.', som: 'Estalos do gelo, e o vento sem árvore.', luz: 'Branco em cima, e embaixo do gelo, um azul que não acaba.' },
        gente: 'Margeiros que pescam ao lado dos rostos e os cumprimentam, e mais ninguém que fique.'
      },
      pontos: [
        { id: 'lh_cumprimentar', t: 'Cumprimentar um rosto antes de passar, como os margeiros', fx: [{ trevas: -1, em: 'ator' }], uma: 1, txt: 'Um aceno de cabeça para um rosto de velho, de barba presa no gelo. Os margeiros fazem assim com os conhecidos e devolvem um peixe quando pescam em cima de um estranho. O rosto não se mexe. Mas, depois, a travessia parece mais curta.' },
        { id: 'lh_norte', t: 'Andar até a borda norte, onde os rostos olham para o outro lado', teste: { per: 'percepcao', cd: 14 },
          ok: { txt: 'Na borda norte, os rostos estão virados de costas, olhando para baixo, para longe, como quem olha uma coisa que está mais fundo que eles. Entre dois deles, o gelo tem uma trilha: uma linha azul mais escura, que vai em zigue-zague, como os caminhos dos mosteiros. Os mortos andam em linha reta. Quem fez esta trilha não queria que eles a seguissem.', fx: [{ flag: 'amb_lan_lago_trilha' }, { xp: 50 }] },
          falha: { txt: 'O branco e o azul se misturam, e todos os rostos parecem iguais. O gelo estala perto demais, e é hora de voltar para a margem.' } },
        { id: 'lh_dragao', t: 'Procurar, debaixo do gelo, a sombra do Rei-Dragão', teste: { per: 'religiao', cd: 15 },
          ok: { txt: 'Muito fundo, mais fundo que os rostos, uma sombra comprida e enrolada, com uma pérola do tamanho de uma lua na garra fechada. Não se mexe. Os de Cima dizem que, quando o Imperador voltar, ele vai acordar e chover de novo. Os margeiros dizem que, se ele acordar, o lago inteiro racha.', fx: [{ xp: 100 }] },
          falha: { txt: 'Só azul, e mais azul. O dragão, se dorme aqui, dorme fundo demais para olhos de cima.' } },
        { id: 'lh_explorar', t: 'Atravessar o lago pela margem', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: ENC.lago,
      musica: 'explorar', luz: 'dia', perigo: 1
    },
    'lug:lago_hrimvald/ceu': {
      n: 'O Céu sobre o Dragão', chamada: 'Olhar o céu refletido no gelo do lago', estrato: 'ceu', variante: 'mitico',
      txt: {
        desc: 'O gelo do lago é tão liso que a aurora aparece nele duas vezes: em cima, no céu, e embaixo, por cima dos rostos. Nas noites fortes, a aurora faz uma ponte de nove voltas de uma margem a outra, e os de Cima dizem que é por ela que os mensageiros do Regente de Ouro descem para ver se o dragão do norte ainda dorme.',
        clima: ['A aurora em cima e embaixo, e os rostos no meio.', 'Uma ponte de luz verde, de nove voltas.', 'Uma estrela cai na direção do lago e não chega.'],
        sentidos: { cheiro: 'Ar de vidro.', som: 'Um zumbido fino da aurora, que alguns ouvem e outros não.', luz: 'Verde em cima, verde embaixo.' }
      },
      pontos: [
        { id: 'lhc_ponte', t: 'Seguir com os olhos a ponte de nove voltas da aurora', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'Nove voltas, cada uma mais alta, até sumir no terraço verde do céu. Na sexta volta, por um instante, alguém está parado, de túnica amarela, olhando para baixo, para o lago. Depois a aurora muda e é só luz. Quem viu não sabe se foi visto.', fx: [{ xp: 100 }] },
          falha: { txt: 'A aurora some e volta, some e volta. O pescoço dói, e o frio entra pela gola.' } },
        { id: 'lhc_reflexo', t: 'Olhar a aurora refletida por cima dos rostos', txt: 'Lá embaixo, a aurora passa por cima dos rostos como uma mão passando sobre cabeças. Os rostos não fecham os olhos. Um margeiro, que passa, diz: "Eles gostam. É a única luz que chega lá."' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:lago_hrimvald/subsolo': {
      n: 'Debaixo do Gelo dos Rostos', chamada: 'Descer pelas fendas da margem até debaixo do gelo', estrato: 'subsolo', variante: 'gelo',
      txt: {
        desc: 'Na margem, o gelo do lago se encontra com a pedra e deixa fendas por onde se desce até debaixo dele: galerias de gelo azul, com o teto transparente, onde os rostos ficam bem em cima, de costas, olhando para cima. Daqui de baixo dá para ver a nuca deles. O frio aqui é outro, mais velho, e o silêncio pesa como neve molhada.',
        clima: ['A nuca dos rostos, em cima, no teto de gelo.', 'Um sopro frio vem do fundo da galeria, devagar.', 'Uma lanterna de papel, apagada, presa no gelo.'],
        sentidos: { cheiro: 'Frio puro, que arde no nariz.', som: 'Um rangido grave, como alguém se ajeitando para dormir.', luz: 'O azul que vem de cima, através dos rostos.' }
      },
      pontos: [
        { id: 'lhs_lanterna', t: 'Examinar a lanterna de papel presa no gelo', teste: { per: 'investigacao', cd: 13 },
          ok: { txt: 'Papel de arroz, armação de bambu, um caractere pintado sem o último traço. É lanterna da Noite das Lanternas, das que se soltam nos buracos de pesca para guiar os afogados. Esta não foi solta: foi trazida até aqui e presa, de propósito, como um marco. Mais adiante, outra. E outra. Um caminho.', fx: [{ flag: 'amb_lan_lago' }, { xp: 100 }] },
          falha: { txt: 'Papel e gelo. A lanterna se desfaz um pouco ao toque, e o sopro frio do fundo aumenta, como quem não gostou.' } },
        { id: 'lhs_trilha', t: 'Seguir a trilha em zigue-zague vista de cima', se: { flag: 'amb_lan_lago_trilha' }, uma: 1, fx: [{ flag: 'amb_lan_lago' }, { xp: 50 }], txt: 'A linha escura do gelo, vista de baixo, é um corredor: vai para um lado, volta para o outro, nove vezes, descendo sempre. Nas curvas, lanternas de papel apagadas. Os mortos andam em linha reta. Este caminho foi feito para os vivos.' },
        { id: 'lhs_sopro', t: 'Ir até de onde vem o sopro frio', teste: { sv: 'con', cd: 16 },
          ok: { txt: 'A galeria abre numa câmara enorme debaixo do centro do lago, e o sopro vem de lá de baixo, de um escuro sem fundo, lento, como respiração de alguém muito grande dormindo. Quem chegou até aqui sabe, sem precisar ver, que não deve chegar mais perto. E volta, com cuidado, sem fazer barulho.', fx: [{ xp: 150 }] },
          falha: { txt: 'O frio entra pela boca e chega ao peito como uma mão. A volta é feita meio arrastada.', fx: [{ dano: '2d6', t: 'frio', em: 'ator' }, { cond: 'exausto', em: 'ator' }] } },
        { id: 'lhs_luta', t: 'Enfrentar os rostos que se soltam do teto', luta: { inim: [['a_rosto', 2]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.gelo,
      musica: 'subsolo', luz: 'penumbra', perigo: 2
    },

    /* ==================================================================
       FEIRA DO DEGELO
       ================================================================== */
    'lug:m2_feira_degelo': {
      txt: {
        desc: 'Um acampamento de tendas de couro em volta de um lago raso que, uma vez por ano, descongela por três dias. Nesses três dias vem gente de todo o norte trocar peles, sal, lenha e notícias. No resto do ano a feira fica ali, coberta de neve, com os que não quiseram ir embora, em volta de um fogo comum que nunca apaga.',
        clima: ['Bandeiras de lã rasgadas em fitas pelo vento.', 'Trenós virados, esperando os três dias.', 'Uma velha encosta a orelha no gelo do lago e escuta.'],
        sentidos: { cheiro: 'Couro, caldo de peixe salgado e fumaça.', som: 'O fogo comum e o gelo do lago, que ela sabe ouvir.', luz: 'Branco, e o laranja do fogo no meio das tendas.' },
        gente: 'Os que ficaram: uma guardiã do degelo que decide quem passa o inverno, a dona do fogo comum, mercadores enterrados nas próprias tendas, e, nos três dias, gente de Cima trocando papel de prata por sal.'
      },
      historia: {
        fundacao: 'A feira começou com uma família de margeiros que percebeu que o lago raso amolecia três dias por ano, e chamou os vizinhos para pescar o que subia. No ano seguinte, os vizinhos trouxeram coisa para trocar. No seguinte, vieram os do sul.',
        ferida: 'No ano em que o lago não descongelou, os que tinham vindo do sul para os três dias ficaram presos o inverno inteiro, e a guardiã do degelo de então mandou embora quem não tinha lenha. Poucos chegaram a outro fogo. As tendas deles ainda estão lá, enterradas, e ninguém mexe.',
        agora: 'A guardiã do degelo vende os lugares da feira a quem vem do sul e decide quem fica no inverno. O que o frio leva, o fogo herda: as coisas de quem morre na feira são divididas em volta do fogo comum, pela lei do Ermo.',
        segredo: 'Nos três dias do degelo, os carregadores de Cima descem com papel de prata e trocam por sal e por lenha, e levam junto, escondido nas liteiras, um ou outro morto da feira que ninguém reclamou, para pôr na fila da Câmara, com tabuleta e tudo.',
        quem: [
          { n: 'Katla Geada', papel: 'guardiã do degelo, que ouve o gelo', quer: 'acertar o dia do degelo até o último ano dela', teme: 'o ano em que o gelo não disser nada' },
          { n: 'Ingrid Sal-de-Pedra', papel: 'dona do fogo comum', quer: 'que a lei do Ermo seja cumprida sem que ela tenha de escolher', teme: 'a briga em volta do fogo, que gasta mais calor que o frio' },
          { n: 'Tso-Ling', papel: 'carregador-chefe de Cima, que desce nos três dias', quer: 'levar de volta liteiras cheias e nenhuma pergunta', teme: 'carregar um dia uma liteira vazia, como o da lenda' }
        ]
      },
      pontos: [
        { id: 'fd_katla', t: 'Pedir a Katla que escute o gelo', teste: { per: 'persuasao', cd: 13 },
          ok: { txt: 'A velha deita no gelo de orelha encostada, muito tempo, como quem escuta um coração. Levanta e diz um número de dias. "Se eu estiver errada, eu vou para o fim da fila", diz. Ela nunca esteve errada. Pela primeira vez em muito tempo, ela não parece ter certeza.', fx: [{ xp: 50 }] },
          falha: { txt: 'Katla não deita no gelo para estranho. Mas olha as botas do grupo, avalia, e diz que com aquelas ninguém passa o inverno.' } },
        { id: 'fd_fogo', t: 'Ganhar um lugar no círculo do fogo comum', fx: [{ cura: '1d6', em: 'todos' }], txt: 'Ingrid Sal-de-Pedra dá o lugar e uma caneca de caldo de peixe salgado, e a notícia do dia. Na feira, notícia é o primeiro prato. Depois dela, ninguém fala muito, e o fogo faz o resto.' },
        { id: 'fd_loja', t: 'Ver o que se troca nas tendas', loja: 'm2_gelo' },
        { id: 'fd_quadro', t: 'Ler os recados pregados no mastro das bandeiras', acao: 'quadro' }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:m2_feira_degelo/ceu': {
      n: 'O Céu dos Três Dias', chamada: 'Olhar o céu que anuncia o degelo', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Os margeiros dizem que o céu avisa o degelo antes do gelo: três noites antes, a aurora fica vermelha na borda, como brasa. Por isso, no fim do inverno, a feira inteira dorme de olho para cima. No resto do ano, o céu é só branco de dia e verde de noite, e ninguém olha.',
        clima: ['A borda da aurora, vermelha como brasa.', 'Uma revoada de corvos para o sul.', 'O céu limpo, sem nada, como uma tenda vazia.']
      },
      pontos: [
        { id: 'fdc_borda', t: 'Esperar a aurora de borda vermelha', teste: { per: 'natureza', cd: 14 },
          ok: { txt: 'Lá está, fina, na borda de baixo da aurora: um fio vermelho. Três noites. A feira inteira vai acordar com isso, e os trenós do sul vão começar a chegar. Katla, quando ouvir, vai dizer que sabia.', fx: [{ xp: 50 }] },
          falha: { txt: 'A aurora é verde, só verde. O degelo, se vem, ainda não avisou.' } },
        { id: 'fdc_corvos', t: 'Contar os corvos que passam para o sul', txt: 'Corvos do norte, de olho grande, voando baixo, devagar, em silêncio. Os de Cima dizem que são os olheiros do céu, que descem para ver quem morreu sem registro. Os margeiros jogam neles pedra de gelo, e erram de propósito.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:m2_feira_degelo/interior': {
      n: 'A Tenda do Fogo Comum', chamada: 'Entrar na tenda grande em volta do fogo', estrato: 'interior', variante: 'mercado',
      txt: {
        desc: 'A tenda maior da feira é de couro costurado em volta do fogo comum, com o teto aberto em cima para a fumaça. É estalagem, conselho e mercado ao mesmo tempo. Quem tem coisa para trocar estende na pele do chão; quem tem notícia senta mais perto do fogo; quem não tem nada senta na borda, perto da porta.',
        clima: ['Peles estendidas no chão com coisas para trocar.', 'Uma notícia passada de boca em boca, em volta do fogo.', 'Um mercador do sul tremendo, de luvas erradas.'],
        sentidos: { cheiro: 'Couro, fumaça e caldo salgado.', som: 'O fogo, e negociação em voz baixa.', luz: 'O fogo e o furo do teto.' }
      },
      pontos: [
        { id: 'fdi_noticia', t: 'Trocar uma notícia por um lugar mais perto do fogo', teste: { per: 'persuasao', cd: 12 },
          ok: { txt: 'A notícia do grupo corre a roda, de boca em boca, e cada um repete do seu jeito. No fim, alguém afasta para o lado e abre espaço perto do fogo. Aqui, quem traz notícia come primeiro, depois do hóspede.', fx: [{ xp: 25 }, { cura: '1d4', em: 'todos' }] },
          falha: { txt: 'A notícia já era conhecida. Fica-se na borda, perto da porta, onde o frio entra.' } },
        { id: 'rumores', t: 'Ouvir as notícias que correm a roda', acao: 'rumores' },
        { id: 'dormir', t: 'Pagar em lenha um lugar na tenda para a noite', acao: 'estalagem' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },
    'lug:m2_feira_degelo/subsolo': {
      n: 'As Tendas Enterradas', chamada: 'Cavar até as tendas que a neve enterrou', estrato: 'subsolo', variante: 'gelo',
      txt: {
        desc: 'Debaixo da neve, em volta do lago raso, ficaram as tendas dos que não chegaram a outro fogo no ano em que o lago não descongelou. Estão inteiras, de couro duro como tábua, e dentro delas as mercadorias, arrumadas, e os donos, sentados, de mão estendida para um fogareiro apagado. Ninguém mexe. É a lei.',
        clima: ['Uma tenda de couro duro como tábua.', 'Um mercador sentado, de mão estendida para o fogareiro.', 'Sal, peles e lenha, arrumados, intactos.'],
        sentidos: { cheiro: 'Couro congelado.', som: 'Nada.', luz: 'O azul da neve em volta.' }
      },
      pontos: [
        { id: 'fds_lenha', t: 'Tirar a lenha das tendas enterradas', fx: [{ ouro: 15 }, { trevas: 1, em: 'ator' }, { rep: 'povo', v: -1 }], uma: 1, txt: 'A lenha está seca, boa, perfeita. Pela lei do Ermo, o que o frio leva o fogo herda, mas estas tendas o fogo não herdou: a feira deixou para os donos, de respeito. Tirar é possível. Na feira, quando a lenha aparecer no fogo comum, alguém vai saber de onde veio.' },
        { id: 'fds_nomes', t: 'Procurar o nome dos donos para Ingrid lembrar', teste: { per: 'investigacao', cd: 13 },
          ok: { txt: 'Num bolso, uma tábua com marcas de conta e um nome do sul. Noutro, uma carta para uma mulher de Durnhal. Ingrid, quando recebe os nomes, não diz nada. Mas naquela noite, no fogo comum, ela diz os nomes em voz alta, um por um, coisa que no Ermo não se faz, e ninguém a interrompe.', fx: [{ xp: 100 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'O couro duro não deixa mexer nos bolsos sem quebrar. Deixa-se como está.' } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 1, g: [['l_degredado', 2]] }],
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       CÂMARA DOS QUE ESPERAM
       ================================================================== */
    'lug:m2_camara_espera': {
      txt: {
        desc: 'Uma gruta de gelo azul, alta como uma nave, onde os mortos do norte estão de pé, em fileiras perfeitas, como um exército, cada um com a sua tabuleta de nome pendurada no pescoço. Têm geada nos cílios e os olhos abertos. Os do Ermo dizem que esperam o degelo para a cova. Os de Cima dizem que esperam a audiência.',
        clima: ['Uma fileira de mortos de pé, geada nos cílios.', 'Uma família contando as novidades a uma avó congelada.', 'Uma vela acesa ao pé de uma tabuleta sem família.'],
        sentidos: { cheiro: 'Gelo e incenso de pinheiro.', som: 'Passos que ecoam longe demais, e a voz de quem conta novidade.', luz: 'Azul de gelo, por todos os lados.' },
        gente: 'Famílias que vêm visitar e contar as novidades, os de Cima quando vêm conferir a fila, e os que esperam, que não reclamam.'
      },
      historia: {
        fundacao: 'No Ermo não se pode cavar, e os primeiros fogueiros traziam os mortos para esta gruta, de pé, esperando o degelo amolecer a terra. Mais tarde vieram os de Cima, penduraram em cada morto uma tabuleta com o nome, e chamaram a gruta de sala de audiência.',
        ferida: 'O degelo nunca veio. Alguns esperam há duzentos anos. E agora alguém está levando mortos da fila, de trenó, à noite, e deixando no chão só o cheiro doce de gordura derretida.',
        agora: 'As famílias vêm todo inverno contar as novidades aos seus. Os de Cima guardam, num nicho da parede, um processo para cada morto de pé, todos "em espera de selo".',
        segredo: 'Alguns mortos da última fila apareceram, de manhã, deitados no gelo, de olhos fechados, com a tabuleta virada para baixo. Ninguém viu quem os deitou. No processo de cada um, alguém escreveu "encerrado", sem selo, em caligrafia perfeita.',
        quem: [
          { n: 'Asta Fumeiro', papel: 'neta que vem visitar a avó todo inverno', quer: 'saber quem levou a avó do lugar', teme: 'chorar, porque choro é lenha desperdiçada' },
          { n: 'Sigrid Varredeira', papel: 'velha que varre a neve das tabuletas no dia certo', quer: 'varrer a última tabuleta antes de virar uma', teme: 'ficar na fila e não ter quem varra a dela' }
        ]
      },
      pontos: [
        { id: 'ce_novidades', t: 'Contar uma novidade a um morto sem família', fx: [{ trevas: -1, em: 'ator' }], uma: 1, txt: 'Um velho na terceira fila, de tabuleta gasta, sem ninguém na frente dele há anos. A novidade é qualquer uma: o tempo, a estrada, a guerra no sul. Quem conta sente a vontade de esperar uma resposta, e entende as famílias que vêm todo inverno.' },
        { id: 'ce_tabuleta', t: 'Ler a tabuleta de um morto ilustre', teste: { per: 'historia', cd: 13 },
          ok: { txt: 'Um mandarim de quinto grau, de faisão bordado no peito, morto há cento e doze anos, com o processo "em espera de selo". Pela lei de Cima, ele ainda manda nos vivos de sexto grau para baixo. Os de Cima, quando passam por ele, ainda fazem uma pequena reverência, sem ironia nenhuma.', fx: [{ xp: 50 }] },
          falha: { txt: 'Caracteres sem o último traço, em fileira. Lidos por quem não sabe, parecem todos o mesmo nome.' } },
        { id: 'ce_treno', t: 'Seguir os riscos de trenó no gelo do chão', teste: { per: 'sobrevivencia', cd: 14 },
          ok: { txt: 'Os riscos saem pela boca da gruta e descem o vale branco, para o lado do lago. No gelo, perto do lugar vazio, um pingo de sebo e a pegada de uma bota gasta, de gente magra, remendada com couro de peixe. Quem leva os mortos daqui não é de Cima: é alguém com fome de luz.', fx: [{ xp: 50 }, { descobre: 'm2_pesqueiro' }] },
          falha: { txt: 'A neve nova apagou tudo na boca da gruta. O cheiro doce, ali, ainda está.' } }
      ],
      substitui: ['pontos'],
      encontros: ENC.camara,
      musica: 'luto', luz: 'penumbra', perigo: 0
    },
    'lug:m2_camara_espera/ceu': {
      n: 'O Mirante da Volta', chamada: 'Olhar o céu pelo furo no teto da gruta', estrato: 'ceu', variante: 'mitico',
      txt: {
        desc: 'No alto da Câmara há um furo no gelo por onde se vê um pedaço de céu. Os de Cima dizem que, ao lado da sétima corte dos mortos, há um terraço de onde cada morto pode olhar, uma única vez, a própria casa, e que este furo é o contrário: daqui os vivos olham, uma vez, o caminho que os seus vão fazer.',
        clima: ['Um círculo de céu azul no teto de gelo.', 'Uma estrela parada exatamente no meio do furo.', 'Neve fina caindo pelo furo, sobre as primeiras fileiras.']
      },
      pontos: [
        { id: 'cec_olhar', t: 'Olhar pelo furo uma única vez, como manda o costume', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'Lá em cima, o céu, e no céu, por um instante, uma escada de terraços verdes subindo, e gente subindo nela, muito devagar, em fila, como a fila da Câmara, mas andando. Depois, só azul. Quem olhou não olha de novo. Ninguém olha duas vezes.', fx: [{ xp: 100 }] },
          falha: { txt: 'A neve cai nos olhos, e o furo é só um furo. Sigrid Varredeira ri baixinho: "Ele mostra quando quer."' } },
        { id: 'cec_neve', t: 'Varrer a neve que cai nas primeiras fileiras', fx: [{ rep: 'povo', v: 1 }], uma: 1, txt: 'Sigrid empresta a vassoura de pinho e mostra: de cima para baixo, sem tocar o rosto. A neve sai das tabuletas, os nomes aparecem. Ela agradece com um aceno: no Dia de Varrer as Tabuletas, ela vai precisar de ajuda, e agora sabe a quem pedir.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:m2_camara_espera/interior': {
      n: 'O Cartório da Escrivã', chamada: 'Entrar no nicho onde a escrivã guarda os processos', estrato: 'interior', variante: 'biblioteca',
      txt: {
        desc: 'Num nicho cavado na parede da Câmara, uma mesa de pedra, um braseiro pequeno que não esquenta quase nada, e prateleiras de gelo com rolos de papel, um para cada morto de pé, amarrados com fita vermelha. Na mesa, um tinteiro de pedra e uma pena de escrivão.',
        clima: ['Rolos de processo com fita vermelha, em fileira.', 'A geada sobe devagar pela borda das prateleiras.', 'Lá fora, na Câmara, alguém lê um nome em voz alta.'],
        sentidos: { cheiro: 'Tinta, papel e chá frio.', som: 'O gelo estalando, e lá fora a voz baixa de quem lê um nome.', luz: 'Uma vela de sebo e o azul da gruta.' },
        gente: 'As famílias que espiam da porta, procurando o rolo dos seus, e, lá fora, os que esperam.'
      },
      pontos: [
        { id: 'cx_escriva', t: 'Observar a escrivã trabalhar', se: HUALIN_AQUI, txt: 'Hua-Lin trabalha de luvas, de óculos de cristal, corrigindo o que já está escrito. É escrivã de sexto grau, de garça bordada no peito, formal, míope, e corrige todo mundo, inclusive os mortos. Carimba tudo, até o pão do café.' },
        { id: 'cx_processo', t: 'Pedir para ver o processo de um morto', se: HUALIN_AQUI, teste: { per: 'persuasao', cd: 13 },
          ok: { txt: 'Hua-Lin desamarra a fita com cuidado e lê em voz alta, corrigindo a gramática do escrivão de cem anos atrás: nome, cargo, jeito de morrer, corte que deve julgar, taxas pagas, taxas devidas, "em espera de selo". Todos os processos terminam assim. "Sem o selo do trono, nenhuma sentença vale", diz ela. E depois, mais baixo, olhando o rolo: "Nenhuma sentença de selo."', fx: [{ xp: 100 }] },
          falha: { txt: 'A escrivã corrige a pronúncia do pedido e diz que processos não são para curiosos, que é o artigo quarto do regulamento das cortes. E volta ao trabalho.' } },
        /* a condição de reputação vira variante: um ponto bloqueado (mostrar) apareceria até com ela morta */
        { id: 'cx_encerrar_cedo', t: 'Ficar enquanto ela trabalha no fim do dia', se: HUALIN_AQUI.concat([{ nao: { rep: ['povo', '>=', 1] } }]), txt: 'Hua-Lin percebe que vocês ficam, ajeita os óculos e cita o regulamento das cortes, artigo por artigo, até vocês irem embora. A escrivã só trabalha à vontade diante de quem o povo do Ermo conhece.' },
        { id: 'cx_encerrar', t: 'Ficar enquanto ela trabalha no fim do dia', se: HUALIN_AQUI.concat([{ rep: ['povo', '>=', 1] }]), teste: { per: 'intuicao', cd: 14 },
          ok: { txt: 'No fim do dia, Hua-Lin pega um rolo da última fila, vai até o morto, lê o nome inteiro, devagar. Diz: "Vai em paz." E assina, sem carimbo. O morto não muda. Ela volta, amarra o rolo com fita branca em vez de vermelha, e o põe numa prateleira separada. Olha para o grupo e corrige a postura de alguém, para disfarçar.', fx: [{ xp: 150 }, { flag: 'amb_jade_hualin' }] },
          falha: { txt: 'Hua-Lin percebe que é observada, carimba três papéis sem necessidade e manda o grupo embora educadamente, citando o regulamento.' } },
        { id: 'cx_registro', t: 'Pedir para ser registrado no Livro dos Selos', se: [{ flag: 'amb_jade_hualin' }].concat(HUALIN_AQUI), uma: 1, fx: [{ flag: 'amb_jade_consta' }, { xp: 50 }], txt: 'Hua-Lin registra o grupo com cargos que não existem, em caracteres perfeitos, sem o último traço onde deve, e carimba duas vezes. "Agora vocês constam", diz. "Nos mosteiros, isso abre porta. Não me agradeçam: é contra o regulamento." Ela sorri, pela primeira vez, e corrige o próprio sorriso.' },
        { id: 'cx_mesa_presa', t: 'Olhar a mesa da escrivã', se: [{ flag: 'mr_hualin_preso' }, { semFlag: 'mr_hualin_morto' }, { semFlag: 'mr_hualin_salvo' }, { semFlag: 'mr_hualin_resgatado' }], txt: 'O nicho está aberto e vazio, e o braseiro, apagado. Os guardas do Tribunal dos Dez levaram a escrivã para a frente das fileiras. Na mesa ficou um rolo pela metade, com a gramática corrigida até a última linha.' },
        { id: 'cx_mesa_luto', t: 'Olhar a mesa da escrivã', se: { flag: 'mr_hualin_morto' }, txt: 'A mesa de pedra está como ela deixou: a pena limpa, ao lado de um rolo aberto no meio de uma correção. Ninguém do Secretariado veio ocupar o nicho. Na prateleira separada, os rolos de fita branca continuam no lugar, e as famílias que passam deixam ali, às vezes, um papel dobrado com um nome.' },
        { id: 'cx_mesa_raspada', t: 'Olhar a mesa da escrivã', se: [{ flag: 'mr_hualin_salvo' }, { semFlag: 'mr_hualin_morto' }], txt: 'O nome da escrivã de sexto grau foi raspado do registro da porta, com cuidado, até o gelo. Levaram o carimbo e o Livro dos Selos. Pela sentença anulada ela vive, e pelo resto nunca mais pode pôr os pés na Câmara. Na mesa ficou um rolo aberto no meio de uma correção, e ninguém de Cima teve coragem de terminar.' },
        { id: 'cx_mesa_lacrada', t: 'Olhar a mesa da escrivã', se: [{ flag: 'mr_hualin_resgatado' }, { semFlag: 'mr_hualin_morto' }], txt: 'A mesa está coberta por um pano, amarrada com fita vermelha de selo novo, do Secretariado. Na porta, um aviso em caligrafia de Cima procura uma escrivã fugida da espera, e o caractere do grau dela está torto.' },
        { id: 'cx_pausa', t: 'Esquentar as mãos no braseiro da escrivã', descanso: 'curto' }
      ],
      substitui: ['pontos'],
      musica: 'interior', luz: 'penumbra', perigo: 0
    },
    'lug:m2_camara_espera/subsolo': {
      n: 'As Filas de Baixo', chamada: 'Descer às fileiras mais antigas, abaixo da Câmara', estrato: 'subsolo', variante: 'gelo',
      txt: {
        desc: 'Abaixo da Câmara, outra Câmara, mais velha, onde as fileiras são de gente de roupa que ninguém mais usa, com tabuletas cujo nome a geada comeu. E abaixo dessa, outra. As famílias não descem aqui: não há mais família para estes. A última fila, a mais funda, encosta numa parede de gelo que não é parede: é uma porta, de muro de espírito na frente.',
        clima: ['Fileiras de gente de roupa antiga, de pé.', 'Tabuletas sem nome, comidas de geada.', 'Um muro de espírito de gelo diante de uma parede.'],
        sentidos: { cheiro: 'Frio velho e incenso que ninguém acende há séculos.', som: 'Um sussurro de papel, como páginas virando.', luz: 'Um azul cada vez mais escuro.' }
      },
      pontos: [
        { id: 'cfb_porta', t: 'Procurar a porta atrás da última fila', teste: { per: 'investigacao', cd: 15 },
          ok: { txt: 'Atrás do muro de espírito, desviando como se deve, a parede de gelo tem uma fresta em zigue-zague, e do outro lado da fresta, longe, uma luz de lanterna de papel, amarela, e um cheiro de chá e de sebo. Vozes. Gente negociando, baixinho, de igual para igual, e algumas vozes não têm fôlego.', fx: [{ flag: 'amb_lan_camara' }, { xp: 100 }] },
          falha: { txt: 'Gelo. Mais gelo. A última fila olha para o grupo, de olhos abertos, como quem espera que ele vá embora.' } },
        { id: 'cfb_varrer', t: 'Varrer a geada de uma tabuleta sem nome', teste: { per: 'religiao', cd: 13 },
          ok: { txt: 'Por baixo da geada, um nome inteiro, escrito com todos os traços, coisa que não se faz mais. Um nome de mulher, e um cargo: remendeira. Quem leu sente o frio da gruta ficar mais manso por um instante.', fx: [{ xp: 100 }] },
          falha: { txt: 'A geada volta enquanto se varre. Alguns nomes, aqui, preferem não ser lidos.' } },
        { id: 'cfb_luta', t: 'Enfrentar o que anda entre as filas antigas', luta: { inim: [['espectro', 2]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 2, g: [['espectro', 1]] }, { p: 1, g: [['sepulcral', 1]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       TORRE DE VIGIA DO NORTE
       ================================================================== */
    'lug:torre_norte': {
      txt: {
        desc: 'Uma torre de Ferro abandonada no noroeste, de pedra escura e ferro enferrujado de frio. A guarnição foi encontrada em posição de sentido, congelada, com os olhos arrancados pelos corvos. Os mandarins de Cima anotam esta torre como ocupação, e as sentinelas sem olhos, de algum jeito, ainda vigiam.',
        clima: ['Corvos de olho grande pousados nas ameias.', 'Uma sentinela de lança erguida, sem olhos.', 'O estandarte de Ferro, duro de gelo, sem balançar.'],
        sentidos: { cheiro: 'Ferro frio e excremento de corvo.', som: 'Corvos, e o ranger do portão.', luz: 'Branco, e a torre preta no meio.' },
        gente: 'A guarnição, que não fala, e os corvos, que falam demais.'
      },
      pontos: [
        { id: 'tn_sentinela', t: 'Encarar uma sentinela sem olhos', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'O rosto está virado para o norte, de sobrancelhas franzidas de gelo, como quem viu alguma coisa chegar. A lança aponta para lá também. Todas as sentinelas apontam para o mesmo lugar: para o rochedo onde a aurora parece um olho.', fx: [{ xp: 50 }, { descobre: 'm2_mirante_aurora' }] },
          falha: { txt: 'As órbitas vazias olham de volta. Um corvo grasna. Dá para jurar que a lança se mexeu um dedo.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'tn_corvos', t: 'Contar os corvos das ameias', txt: 'Dezenove. Os de Cima chamam estes corvos de olheiros do céu e dizem que trabalham para o Regente de Ouro, anotando quem morre sem registro. Os soldados de Ferro, antes de congelar, atiravam neles com besta. Os corvos lembram.' },
        { id: 'tn_explorar', t: 'Rondar a torre pela neve', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: ENC.torre,
      musica: 'explorar', luz: 'dia', perigo: 1
    },
    'lug:torre_norte/ceu': {
      n: 'O Céu Vigiado', chamada: 'Olhar o céu para onde as sentinelas apontam', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Ao norte da torre, o céu tem sempre uma claridade que não é de sol nem de lua: a aurora, que daqui parece abrir e fechar como uma pálpebra. As sentinelas congeladas apontam para lá. Os corvos voam para lá ao anoitecer e voltam de manhã, de bico vazio.',
        clima: ['A aurora abre e fecha como pálpebra.', 'Uma revoada de corvos para o norte.', 'Uma estrela vermelha baixa, sobre a torre.']
      },
      pontos: [
        { id: 'tnc_corvos', t: 'Seguir a revoada dos corvos com os olhos', teste: { per: 'percepcao', cd: 13 },
          ok: { txt: 'Eles voam reto para o rochedo do norte, e lá giram em volta de alguma coisa no alto, um anel escuro de gente sentada, e voltam. Os corvos não comem lá. Só olham, como quem bate ponto.', fx: [{ xp: 50 }] },
          falha: { txt: 'Os corvos somem no branco. A aurora fecha.' } },
        { id: 'tnc_estrela', t: 'Perguntar à guarnição o nome da estrela vermelha', txt: 'Ninguém responde, claro. Mas na parede da guarita, riscado a ponta de faca, alguém escreveu: "a vermelha é a que não se mexe quando o céu gira". Embaixo, com outra letra: "ela pisca quando ninguém olha".' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:torre_norte/subsolo': {
      n: 'O Porão da Guarnição', chamada: 'Descer ao porão da torre', estrato: 'subsolo', variante: 'masmorra',
      txt: {
        desc: 'Debaixo da torre, os depósitos de Ferro: barris de ração duros de gelo, armas em fileira, uma forja fria e, no fundo, a cela de castigo, aberta. A geada cobre tudo como pó de anos. Nos degraus, pegadas de bota que descem e não sobem, e, mais fundo, o som de água correndo debaixo do gelo.',
        clima: ['Armas em fileira, cobertas de geada.', 'Pegadas que descem e não sobem.', 'Água correndo debaixo do chão.'],
        sentidos: { cheiro: 'Ferro e ração velha.', som: 'Água debaixo do gelo, e passos de bota longe.', luz: 'Nenhuma.' }
      },
      pontos: [
        { id: 'masmorra', t: 'Entrar na Guarnição Congelada', acao: 'masmorra', k: 'mas', desc: 'Masmorra: a guarnição congelada de Ferro' },
        { id: 'tns_racao', t: 'Revirar os depósitos atrás do que ainda presta', teste: { per: 'investigacao', cd: 12 },
          ok: { txt: 'Ração dura como pedra, mas boa, e um frasco de unguento de frio esquecido num caixote com o selo de Ferro. Nos registros de entrega, a última linha: "guarnição completa, em posição". Assinada por um oficial que está lá em cima, sem olhos.', fx: [{ item: 'racao', q: 3 }, { xp: 25 }] },
          falha: { txt: 'O gelo não larga nada. Um barril racha e espalha ração congelada no chão, e o som ecoa escada acima.' } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.torre,
      musica: 'masmorra', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       ALDEIA DA MESA POSTA
       ================================================================== */
    'lug:m2_mesa_posta': {
      txt: {
        desc: 'Uma aldeia inteira congelada no meio do jantar, há quarenta invernos: doze casas de tronco, um poço, um varal com roupa dura de gelo. Na casa comprida do meio, as famílias continuam sentadas, de colher na mão, com o fogo aceso na lareira e o gelo por cima de tudo. O fogo não aquece. Ninguém sabe o que eles estavam comemorando.',
        clima: ['Roupa dura de gelo num varal.', 'Uma porta aberta, e lá dentro, gente sentada à mesa.', 'Fumaça saindo de uma chaminé, sem calor.'],
        sentidos: { cheiro: 'Comida que ninguém comeu, guardada pelo frio.', som: 'O fogo que estala e não aquece.', luz: 'O laranja da lareira, e o gelo azul por cima.' },
        gente: 'Os congelados, à mesa. Um velho que come pão duro na ponta da mesa, no lugar vazio. E, uma vez por mês, os ceeiros, que vêm jantar com eles.'
      },
      pontos: [
        { id: 'mp_poco', t: 'Olhar dentro do poço congelado', teste: { per: 'percepcao', cd: 13 },
          ok: { txt: 'O gelo do poço é transparente até o fundo, e no fundo há moedas, muitas, de todo tipo, e um balde. E, presas no gelo, lanternas de papel pequenas, apagadas, do tamanho de uma mão. Alguém, naquela noite, jogou lanternas no poço.', fx: [{ xp: 50 }] },
          falha: { txt: 'Gelo azul, e o próprio rosto refletido, e por um instante o rosto parece estar sentado à mesa também.' } },
        { id: 'mp_jade', t: 'Perguntar o que os de Cima dizem desta aldeia', teste: { per: 'religiao', cd: 14 },
          ok: { txt: 'Os mandarins têm resposta para o que ninguém sabe: dizem que a aldeia congelou servindo o banquete dos espíritos famintos, na Noite das Lanternas, e que a mesa estava posta para os mortos sem família, e que o frio sentou primeiro. Os ceeiros acham isso bobagem. Mas põem uma lanterna apagada na porta, todo ano, nessa noite.', fx: [{ xp: 100 }] },
          falha: { txt: 'Ninguém sabe. Os ceeiros não especulam: comem, conversam com os congelados, e vão embora antes de escurecer.' } },
        { id: 'mp_explorar', t: 'Andar pelas doze casas', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: [{ p: 1, g: [['l_degredado', 2]] }, { p: 1, g: [['srd_mefite_gelo', 3]] }],
      musica: 'luto', luz: 'dia', perigo: 1
    },
    'lug:m2_mesa_posta/ceu': {
      n: 'O Céu da Ceia', chamada: 'Olhar o céu por cima das chaminés frias', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Das doze chaminés sobe uma fumaça fina que não aquece nada, e as doze colunas se juntam lá em cima numa nuvem baixa, sempre a mesma, que nunca se desfaz. Os ceeiros chamam essa nuvem de toalha, e dizem que é ela que guarda a ceia do vento.',
        clima: ['Doze fios de fumaça subindo juntos.', 'Uma nuvem parada, que não vai embora.', 'Neve que cai em volta da aldeia, e não nela.']
      },
      pontos: [
        { id: 'mpc_toalha', t: 'Ficar debaixo da nuvem que não se desfaz', teste: { sv: 'con', cd: 13 },
          ok: { txt: 'Debaixo da toalha o ar é parado, sem vento nenhum, e o frio é de casa fechada. Por um instante, dá para ouvir, longe, gente rindo à mesa, e uma colher batendo em tigela. Depois, só o fogo que não aquece.', fx: [{ xp: 50 }] },
          falha: { txt: 'O ar parado pesa como sono. Dá vontade de entrar na casa comprida e sentar. Melhor não.', fx: [{ cond: 'exausto', em: 'ator' }] } },
        { id: 'mpc_neve', t: 'Ver a neve que cai em volta e não na aldeia', txt: 'Um círculo perfeito, do tamanho da aldeia, onde não neva há quarenta invernos. A neve de fora se amontoa na borda como numa parede. Os ceeiros nunca pisam na borda: entram pelo único lugar onde a parede de neve é baixa, que eles chamam de porta.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:m2_mesa_posta/interior': {
      n: 'A Casa Comprida da Ceia', chamada: 'Entrar na casa onde a aldeia janta há quarenta invernos', estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'Lá dentro, as famílias estão sentadas à mesa comprida, de colher na mão, com tigelas cheias diante delas. O gelo cobre tudo como uma toalha de vidro: os pratos, as barbas, os olhos abertos. Na lareira, chamas amarelas e vivas dançam e não aquecem nada. Quem chega perto sente o rosto esfriar. Na ponta da mesa, um lugar vazio, onde um velho às vezes senta e come pão duro.',
        clima: ['Colheres paradas a meio caminho da boca.', 'O fogo dança e o rosto esfria.', 'Um lugar vazio na ponta da mesa.'],
        sentidos: { cheiro: 'Sopa de quarenta invernos, que ainda cheira a sopa.', som: 'O fogo, e o gelo estalando nas tigelas.', luz: 'Amarela, viva, e fria.' }
      },
      pontos: [
        { id: 'mpi_sentar', t: 'Sentar à mesa, como fazem os ceeiros', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'O banco é frio. O vizinho de mesa, congelado, olha para a tigela dele. Conversa-se com ele como com vivo: sobre o tempo, sobre a estrada. Os ceeiros dizem que o frio só leva quem janta sozinho, e quem senta aqui não está sozinho. Levantar, no fim, custa menos do que parecia.', fx: [{ xp: 100 }, { trevas: -1, em: 'ator' }] },
          falha: { txt: 'O frio do banco sobe pelas costas e a mão vai sozinha até a colher. Levantar custa muito. Alguém do grupo puxa pelo cotovelo.', fx: [{ dano: '1d8', t: 'frio', em: 'ator' }] } },
        { id: 'mpi_fogo', t: 'Examinar o fogo que não aquece', teste: { per: 'arcanismo', cd: 15 },
          ok: { txt: 'As chamas não consomem a lenha: a lenha está inteira, quarenta invernos depois. O fogo não queima, só está. Como uma lembrança de fogo. Os de Cima diriam que é fogo de espírito, o que se acende para os mortos sem família. Quem está aqui comendo não é a família da casa.', fx: [{ xp: 100 }] },
          falha: { txt: 'A mão chega perto e esfria até doer. O fogo continua dançando, educado.', fx: [{ dano: '1d4', t: 'frio', em: 'ator' }] } },
        { id: 'mpi_prato', t: 'Deixar um prato no lugar vazio da ponta', fx: [{ rep: 'povo', v: 1 }], uma: 1, txt: 'Um pedaço de pão, uma lasca de queijo. No mês seguinte, os ceeiros vão encontrar e vão saber que alguém de fora cumpriu o costume. O velho que come na ponta vai comer melhor numa noite.' }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'penumbra', perigo: 0
    },
    'lug:m2_mesa_posta/subsolo': {
      n: 'A Despensa Congelada', chamada: 'Descer à despensa debaixo da casa comprida', estrato: 'subsolo', variante: 'porao',
      txt: {
        desc: 'Debaixo da casa comprida, a despensa da aldeia está cheia: carne pendurada, queijo, lenha, barris de leite congelado, tudo guardado para um inverno que não chegou a ser comido. Num canto, empilhadas, dezenas de lanternas de papel novas, ainda dobradas, prontas para uma noite que ninguém soltou.',
        clima: ['Lanternas de papel dobradas, nunca usadas.', 'Carne pendurada, dura como pedra.', 'Uma escada que range, mesmo sem ninguém.'],
        sentidos: { cheiro: 'Comida guardada.', som: 'A escada, rangendo.', luz: 'Nenhuma.' }
      },
      pontos: [
        { id: 'mps_lanternas', t: 'Examinar as lanternas dobradas', teste: { per: 'historia', cd: 13 },
          ok: { txt: 'Lanternas de papel de arroz, com um caractere pintado em cada uma, sem o último traço: um nome por lanterna. Os nomes da aldeia. E uma lanterna sem nome nenhum, branca, maior que as outras. Na Noite das Lanternas, dizem os de Cima, uma fica sempre apagada, para quem não tem nome no registro.', fx: [{ xp: 100 }] },
          falha: { txt: 'Papel e bambu. Coisa dos de Cima, que os ceeiros não usam.' } },
        { id: 'mps_lenha', t: 'Levar a lenha da despensa', fx: [{ ouro: 10 }, { trevas: 1, em: 'ator' }], uma: 1, txt: 'A lenha está seca e boa. Nenhum ceeiro tocaria nela: é da aldeia, e a aldeia ainda está jantando. Na volta, o fogo da lareira lá em cima parece mais baixo. Pode ser impressão.' }
      ],
      substitui: ['pontos'],
      musica: 'subsolo', luz: 'trevas', perigo: 0
    },

    /* ==================================================================
       BAÍA DOS NAVIOS PRESOS
       ================================================================== */
    'lug:m2_baia_navios': {
      txt: {
        desc: 'Uma baía no noroeste onde o mar congelou de uma vez, com uma frota inteira dentro: doze navios presos no gelo, inclinados, de mastros nus saindo para o céu como árvores sem folha. As tripulações ainda estão a bordo, nos postos, de olhos abertos. Para os mandarins de Cima é uma embaixada que nunca chegou; para as ilhas do Véu, uma invasão que o mar parou; para os do Lar Comprido, lenha.',
        clima: ['O sino de um navio marca o turno, sozinho.', 'Machados batendo num casco, na beira do gelo.', 'Uma tripulante congelada de mão na corda.'],
        sentidos: { cheiro: 'Madeira congelada e sal preso.', som: 'O sino, e os machados, e o gelo da baía gemendo.', luz: 'Branco de gelo de mar, mais azul que o de terra.' },
        gente: 'Lenhadores do Lar Comprido com machado, e as tripulações, que nos turnos do sino se mexem um pouco.'
      },
      pontos: [
        { id: 'bn_leituras', t: 'Perguntar de quem era a frota', txt: 'Depende de quem responde. Um lenhador diz que não importa, que madeira é madeira. Um mandarim de passagem, uma vez, chamou de "a embaixada", e anotou que nunca chegou. Os marujos das ilhas, quando ouvem falar dela, dizem que era Jade vindo invadir. Os navios não dizem nada. O sino diz as horas.' },
        { id: 'bn_mastros', t: 'Contar os mastros e os navios', teste: { per: 'percepcao', cd: 12 },
          ok: { txt: 'Doze navios, de casco largo e raso, nenhum de guerra: nenhuma vigia de besta, nenhuma proa de ferro. Barcos de carga, de muita gente. E em todos, pintado na popa, o mesmo sinal, raspado pela metade, como se alguém quisesse esconder de onde vinham.', fx: [{ xp: 50 }] },
          falha: { txt: 'Mastros e mais mastros, e o branco. Os navios parecem mais, contados de longe.' } },
        { id: 'bn_explorar', t: 'Andar pelo gelo da baía', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: ENC.baia,
      musica: 'explorar', luz: 'dia', perigo: 1
    },
    'lug:m2_baia_navios/ceu': {
      n: 'O Céu dos Mastros', chamada: 'Olhar o céu entre os mastros nus', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Os mastros dos doze navios cortam o céu em fatias. Nas noites de aurora, a luz verde se prende nos cabos congelados e escorre por eles como água, e a frota inteira parece, por um instante, de velas abertas, navegando para o norte, para onde não há mar.',
        clima: ['A aurora escorrendo pelos cabos congelados.', 'Os mastros como árvores sem folha.', 'Uma gaivota perdida, longe demais do mar aberto.']
      },
      pontos: [
        { id: 'bnc_velas', t: 'Esperar a aurora abrir as velas da frota', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'A luz abre velas que não existem, e a frota navega parada. No convés do navio do sino, por um instante, a tripulação inteira olha para o norte ao mesmo tempo, com cara de quem vê terra. Depois a aurora apaga, e eles voltam a olhar para baixo.', fx: [{ xp: 100 }] },
          falha: { txt: 'A aurora passa por cima sem tocar os cabos. É só gelo e mastro.' } },
        { id: 'bnc_gaivota', t: 'Seguir a gaivota perdida', txt: 'Ela pousa no mastro mais alto, olha para o sul, para o mar aberto que fica a dias daqui, e não vai. Os lenhadores dizem que ela está ali há três invernos. Que veio com a frota e ficou, esperando a frota sair.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_baia_navios/alto': {
      n: 'A Gávea do Navio do Sino', chamada: 'Subir ao mastro do navio do meio', estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'O mastro do navio do meio, o maior, ainda tem a gávea inteira, coberta de gelo, e dentro dela um vigia congelado de olhos abertos para o norte, de mão em pala sobre os olhos. Daqui se vê a baía inteira, os doze navios, os lenhadores pequenos na beira e, lá longe, a fumaça do Lar Comprido.',
        clima: ['Um vigia congelado de mão em pala.', 'O sino, lá embaixo, toca e o mastro treme.', 'A fumaça do Lar Comprido no horizonte.']
      },
      pontos: [
        { id: 'bna_vigia', t: 'Olhar para onde o vigia congelado olha', teste: { per: 'percepcao', cd: 14 },
          ok: { txt: 'Para o norte, o branco sem fim. E no branco, longe, uma linha mais clara, reta como estrada, que sobe para as montanhas. Ao longo da linha, pontos de luz verde. O vigia olhava um caminho, e o caminho ainda está lá.', fx: [{ xp: 50 }, { descobre: 'm2_mirante_aurora' }] },
          falha: { txt: 'O vento da gávea corta os olhos. Lá embaixo, o sino toca, e o mastro treme inteiro.' } },
        { id: 'bna_tocar', t: 'Fechar os olhos do vigia', fx: [{ trevas: -1, em: 'ator' }], uma: 1, txt: 'As pálpebras são de gelo e não fecham. Mas a mão em pala pode ser abaixada, devagar, até o colo. Quando o sino toca de novo, lá embaixo, o vigia não se mexe mais. Os outros, nos conveses, sim.' }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_baia_navios/subsolo': {
      n: 'Os Porões Presos', chamada: 'Descer aos porões dos navios presos', estrato: 'subsolo', variante: 'masmorra',
      txt: {
        desc: 'Os porões dos doze navios se comunicam pelo gelo: o mar congelou entre os cascos, e por baixo dá para andar de um a outro, por túneis de gelo de mar, azul-escuro. Nos porões, carga de gente que se muda: baús, panelas, roupa de inverno, redes enroladas. E mais tripulantes, nos postos de baixo.',
        clima: ['Baús de família amarrados no porão.', 'Um túnel de gelo de mar entre dois cascos.', 'O sino toca, e lá embaixo alguém se vira.'],
        sentidos: { cheiro: 'Sal congelado e madeira.', som: 'O sino, abafado, e passos no gelo.', luz: 'Nenhuma.' }
      },
      pontos: [
        { id: 'masmorra', t: 'Entrar nos Conveses de Gelo', acao: 'masmorra', k: 'mas', desc: 'Masmorra: os conveses e porões da frota presa' },
        { id: 'bns_baus', t: 'Olhar a carga dos baús', teste: { per: 'investigacao', cd: 12 },
          ok: { txt: 'Nenhum baú de mercadoria. Roupa, panela, rede de pesca, um pente de osso, um banco de ordenhar, uma caixa de agulhas de remendar. Gente que leva a casa inteira, e que não pretendia voltar.', fx: [{ xp: 100 }] },
          falha: { txt: 'Os baús estão presos no gelo e não abrem. O sino toca, e o grupo decide que hoje não.' } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.baia,
      musica: 'masmorra', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       DEGREDO BRANCO
       ================================================================== */
    'lug:m2_degredo': {
      txt: {
        desc: 'Não há muro, não há portão, não há sentinela. Só a planície branca e, no meio dela, umas quarenta celas de gelo em fileira, construídas à mão, bloco por bloco, pelos próprios presos. Uma fogueira de turfa no meio, fumaça fina, gente encolhida em volta de marca de Ferro no peito. O frio é o muro.',
        clima: ['Um bloco de gelo novo, cortado de manhã.', 'Gente de marca no peito em volta da turfa.', 'Ao sul, a trilha por onde o trenó dos guardas sobe na primavera.'],
        sentidos: { cheiro: 'Turfa queimada e gente sem banho.', som: 'Serra de gelo e tosse.', luz: 'Branco, sem sombra nenhuma para se esconder.' },
        gente: 'Degredados de Ferro, um rei de graça que divide a comida, um ex-escrivão que conta os vivos, casais que se casaram aqui, e filhos que nunca foram condenados por nada.'
      },
      historia: {
        fundacao: 'Ferro manda para cá quem não merece a forca, e não gasta um tijolo: o frio faz o serviço do muro. Os primeiros degredados morreram quase todos no primeiro inverno. Os do segundo aprenderam a cortar gelo.',
        ferida: 'Na primavera, quando os guardas sobem com o trenó das rações, contam quantos sobraram, e a ração do ano seguinte é pela conta. Quem falta na conta deixa os outros com menos. Por isso os doentes, no fim do inverno, se escondem do Contador.',
        agora: 'O Degredo virou terra, com aldeias de bloco, casamentos e uma lei própria, a lei do bloco, dura como a de Último Fogo. Um degredado de vinte invernos divide a comida e os blocos, e os outros o chamam de rei, meio por graça, meio por medo.',
        segredo: 'Os degredados cavam, faz anos, um túnel debaixo das celas, para o sul, bloco por bloco. Não para fugir: o frio pegaria na estrada. Para esconder, na primavera, os que a conta não deve ver.',
        quem: [
          { n: 'Hrolf Sem-Corda', papel: 'rei do degredo, que divide a comida e os blocos', quer: 'chegar ao vigésimo primeiro inverno', teme: 'que descubram por que ele foi condenado de verdade' },
          { n: 'Lothar Kessel', papel: 'o Contador, ex-escrivão do Tribunal de Brasa, degredado por um erro de soma', quer: 'que a conta da primavera bata, uma vez, com a verdade', teme: 'errar a soma de novo' },
          { n: 'Irma', papel: 'degredada casada aqui, de marido doente', quer: 'tirar o marido da cela fria antes da primavera', teme: 'a conta' }
        ]
      },
      pontos: [
        { id: 'dg_bloco', t: 'Cortar um bloco de gelo antes de comer, pela lei do bloco', uma: 1, teste: { per: 'atletismo', cd: 13 },
          ok: { txt: 'A serra de gelo é velha e o gelo é duro, mas o bloco sai reto. Hrolf Sem-Corda olha, mede com a mão e acena: agora o grupo pode comer. Turfa, caldo, um pedaço de carne de foca de origem que ninguém pergunta. No Degredo, quem corta come.', fx: [{ cura: '1d8', em: 'todos' }, { rep: 'povo', v: 1 }, { xp: 50 }] },
          falha: { txt: 'O bloco racha no meio. Hrolf não diz nada. Dá meia ração, que é a lei, e meia é mais do que muitos têm.', fx: [{ cura: '1d4', em: 'todos' }] } },
        { id: 'dg_contador', t: 'Ver o Contador fazer a conta dos vivos', txt: 'Lothar Kessel anda entre as celas de caderno debaixo do braço e óculos remendados com barbante, e conta. Os vivos, os doentes, os que talvez. Ele anota tudo com cuidado de escrivão, e depois, num canto do caderno que ninguém vê, faz outra conta, menor, com outros números.' },
        { id: 'dg_quadro', t: 'Ler o que os degredados pregam no poste de turfa', acao: 'quadro' }
      ],
      substitui: ['pontos'],
      encontros: ENC.degredo,
      musica: 'cidade', luz: 'dia', perigo: 1
    },
    'lug:m2_degredo/ceu': {
      n: 'O Céu do Degredo', chamada: 'Olhar o céu sem muro', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'No Degredo o céu é o único lugar para onde se pode ir. Os degredados olham para cima mais do que qualquer povo do Ermo, e deram nome às estrelas com os nomes das cidades de Ferro de onde vieram: a Ferrumgard, a Forca Alta, o Vau. Ao norte, a aurora; ao sul, nada, porque é por lá que vem a primavera, e a primavera é a conta.',
        clima: ['Estrelas com nome de cidade de Ferro.', 'A aurora ao norte, longe.', 'Um degredado olha para cima e diz o nome de uma rua.']
      },
      pontos: [
        { id: 'dgc_estrelas', t: 'Aprender o mapa de estrelas dos degredados', teste: { per: 'historia', cd: 12 },
          ok: { txt: 'Uma velha degredada aponta: ali Ferrumgard, ali o Pórtico, ali a casa dela, uma estrela pequena e fraca ao lado de uma grande. "Quando eu morrer, eu vou para lá", diz, apontando a pequena. "Para casa. É o único jeito de voltar sem a marca."', fx: [{ xp: 50 }] },
          falha: { txt: 'As estrelas têm nomes que só os de Ferro entendem. A velha desiste com um sorriso.' } },
        { id: 'dgc_sul', t: 'Olhar para o sul, para onde vem a primavera', txt: 'Nada. O branco, e a trilha do trenó, que a neve apaga e o trenó refaz todo ano. Os degredados não olham para o sul por muito tempo. O Contador olha, e conta os dias.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_degredo/alto': {
      n: 'O Bloco Alto', chamada: 'Subir na torre de blocos de onde se vigia o sul', estrato: 'alto', variante: 'muralha',
      txt: {
        desc: 'No meio do Degredo, os presos ergueram com blocos de gelo uma torre do tamanho de três homens, com uma escada cavada nos blocos. Não é para vigiar fuga: é para ver o trenó dos guardas chegar, e ter tempo de esconder quem precisa ser escondido. Lá de cima se vê toda a fileira de celas e a trilha do sul.',
        clima: ['A escada de gelo, gasta no meio.', 'Um vigia de turno, de marca no peito, olhando o sul.', 'O vento varrendo o topo da torre.']
      },
      pontos: [
        { id: 'dga_turno', t: 'Fazer um turno de vigia no Bloco Alto', fx: [{ rep: 'povo', v: 1 }], uma: 1, txt: 'Horas olhando o sul, sem nada. O degredado que divide o turno conta a história dele, que é igual à de todos e diferente de todas: um erro, uma marca, uma estrada. No fim, ele agradece com uma frase só, que aqui é muito: "Você olhou direito."' },
        { id: 'dga_tunel', t: 'Perceber de onde sai a terra cavada', teste: { per: 'percepcao', cd: 15 },
          ok: { txt: 'Daqui de cima se vê: a neve em volta de três celas tem cor de terra, de leve, como se alguém espalhasse lá fora o que tira de baixo. Um túnel. Quem cava não quer fugir: na direção em que vai, não há estrada nenhuma. Quer esconder.', fx: [{ xp: 100 }] },
          falha: { txt: 'Branco, celas, fumaça. O Degredo não mostra o que esconde a quem está de passagem.' } }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_degredo/interior': {
      n: 'A Cela do Contador', chamada: 'Entrar na cela onde o Contador guarda os cadernos', estrato: 'interior', variante: 'biblioteca',
      txt: {
        desc: 'A cela de Lothar Kessel é a menor do Degredo e a mais arrumada: um banco de gelo, uma vela de sebo, e cadernos empilhados, todos com o mesmo título na capa, "Conta dos Vivos", um por inverno. Na parede de gelo, riscadas a unha, somas que não fecham, refeitas, e uma frase da lei de Ferro, de cor, com um erro de grafia que ele corrigiu três vezes.',
        clima: ['Cadernos empilhados, um por inverno.', 'Somas riscadas na parede de gelo.', 'A vela de sebo, que ele economiza.'],
        sentidos: { cheiro: 'Sebo e papel úmido.', som: 'A pena raspando, e o vento lá fora.', luz: 'Uma vela, pequena.' }
      },
      pontos: [
        { id: 'dgi_conta', t: 'Pedir para ver a conta que ninguém vê', teste: { per: 'persuasao', cd: 15 },
          ok: { txt: 'Lothar hesita, ajeita os óculos de barbante, e abre o canto do caderno. Duas contas. Uma é a que ele entrega aos guardas: os vivos certos. A outra é a verdadeira, menor, com os nomes de quem vai estar escondido no túnel na primavera. "Um erro de soma me trouxe aqui", diz. "Agora eu erro de propósito, e é a única coisa certa que eu faço."', fx: [{ xp: 150 }, { flag: 'amb_jade_conta' }] },
          falha: { txt: 'O Contador fecha o caderno com as duas mãos e diz que a conta é dos guardas. Os olhos dele dizem que não.' } },
        { id: 'dgi_ajudar', t: 'Ajudar o Contador a fazer a conta errada bater', se: { flag: 'amb_jade_conta' }, uma: 1, teste: { per: 'investigacao', cd: 14 },
          ok: { txt: 'Três nomes a menos, duas mortes de inverno a mais, uma cela que desmoronou e ninguém viu. A conta fecha. Lothar confere duas vezes e, pela primeira vez, ri, um riso curto de escrivão. Na primavera, três pessoas vão estar no túnel quando o trenó chegar, e a ração vai bater.', fx: [{ rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { xp: 200 }] },
          falha: { txt: 'A conta não fecha de jeito nenhum. Lothar a refaz, sozinho, noite adentro, como sempre fez.' } },
        { id: 'dgi_pausa', t: 'Descansar no banco de gelo enquanto ele escreve', descanso: 'curto' }
      ],
      substitui: ['pontos'],
      musica: 'interior', luz: 'penumbra', perigo: 0
    },
    'lug:m2_degredo/subsolo': {
      n: 'As Celas de Gelo', chamada: 'Descer às celas fundas e ao túnel do sul', estrato: 'subsolo', variante: 'masmorra',
      txt: {
        desc: 'Debaixo da fileira de celas, onde o gelo é mais velho, ficam as celas fundas: as primeiras, de quando o Degredo começou, hoje vazias ou ocupadas por quem o frio não deixou ir. E entre elas, escorado com tábua de trenó, o túnel que os degredados cavam para o sul, bloco por bloco, com as mãos.',
        clima: ['Uma cela funda que bate, de dentro.', 'O túnel, escorado com tábua de trenó.', 'Uma marca de Ferro desenhada na parede, riscada por cima.'],
        sentidos: { cheiro: 'Gelo velho e suor.', som: 'Uma batida de dentro de uma cela, devagar.', luz: 'Nenhuma.' }
      },
      pontos: [
        { id: 'masmorra', t: 'Entrar nas Celas de Gelo', acao: 'masmorra', k: 'mas', desc: 'Masmorra: as celas fundas do Degredo' },
        { id: 'dgs_cavar', t: 'Cavar um turno no túnel do sul', fx: [{ rep: 'povo', v: 1 }, { cond: 'exausto', em: 'ator' }], uma: 1, txt: 'Bloco por bloco, de joelhos, passando o gelo para trás de mão em mão. Os degredados não perguntam por que alguém de fora ajuda. Na saída, um deles marca na parede do túnel um risco a mais, ao lado dos deles: quem cavou aqui não vai ser contado errado.' },
        { id: 'dgs_cela', t: 'Abrir a cela funda que bate', luta: { inim: [['l_degredado', 3]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.degredo,
      musica: 'masmorra', luz: 'trevas', perigo: 2
    }
  });
})();
