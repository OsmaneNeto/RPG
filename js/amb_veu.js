/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império do Véu, parte 1 (docs/MUNDO.md §4).
   O reino, a região das Marés Cinzentas, as seis comarcas e a capital: o Palácio Afogado, com céu, torres,
   salão de espera, salões afogados, o cume do Monte Cimeiro por baixo e os sete bairros.
   Camada de conteúdo: só AMB.registrar / AMB.registrarMuitos (tools/teste_arquitetura_mundo.js confere).
   Flags: amb_veu_*, amb_pal_*. Fonte: docs/REINOS.md §7 e js/culturas_4.js (REINOS.veu). */
'use strict';
(() => {
  /* encontros do mar, reaproveitados nos estratos do palácio */
  const ENC = {
    salao: [{ p: 2, g: [['s_vigia_coral', 1]] }, { p: 1, g: [['afogado', 2]] }],
    afogado: [{ p: 3, g: [['afogado', 2]] }, { p: 1, g: [['afogado_real', 1], ['afogado', 1]], nv: [7, 10] }, { p: 1, g: [['s_vigia_coral', 2]] }],
    fundo: [{ p: 2, g: [['srd_chuul', 1]], nv: [6, 10] }, { p: 1, g: [['afogado_real', 1]] }],
    alto: [{ p: 2, g: [['harpia', 2]] }],
    porto: [{ p: 2, g: [['sahuagin', 3]] }, { p: 1, g: [['bandido', 3], ['capitao_bandido', 1]] }]
  };

  AMB.registrarMuitos({
    /* ==================================================================
       O REINO E A REGIÃO
       ================================================================== */
    'reino:veu': {
      n: 'Império do Véu',
      chamada: 'Cruzar para as águas do Véu',
      txt: {
        desc: 'Aqui ninguém reza para a Imperatriz: paga-se. As ilhas eram montanhas, e na mais alta moravam os deuses; numa noite o mar subiu, e eles ficaram do outro lado do véu, como parentes que emigraram e não escrevem. O que sobrou foram pontas de pedra, uma conta que nunca fecha e um palácio de coral negro posto em cima da casa deles.',
        clima: ['A chuva aqui é espuma do mar de cima.', 'Um estranho bate à porta e come primeiro.', 'Ninguém assobia no barco.', 'Na véspera da lua nova, as janelas que dão para a praia ficam fechadas.'],
        sentidos: { cheiro: 'Sal, breu de calafate e óleo de baleia queimado.', som: 'Onda e silêncio. Os sinos não têm badalo.', luz: 'Cinza de mar de inverno, mesmo ao meio-dia.' },
        gente: 'Pescadores de olho na água, viúvas de xale preto molhado, Vigias do Véu com coral nas faces, e contrabandistas que todos condenam e de quem todos compram.'
      },
      pontos: [
        { id: 'veu_hospede', t: 'Aprender a lei do hóspede', txt: 'Quem bate à porta pode ser Aitheron, o Rei das Tempestades, disfarçado. Por isso o estranho come primeiro e não pode ser posto para fora antes da terceira noite; quem expulsa paga ao mar. Quem abre diz: "Hóspede é de Aitheron." Quem chega responde: "E o sal é do mar."' },
        { id: 'veu_teogonia', t: 'Recordar a Teogonia do Fundo', uma: 1, teste: { per: 'historia', cd: 13 },
          ok: { txt: 'O Fundo, a Espuma, o Velho do Abismo que guardava os filhos dentro de si. A mãe que deu a ele uma pedra embrulhada em pano de vela no lugar do mais novo. A guerra de dez anos, os raios dos ferreiros de um olho só, a rede de bronze das Redeiras. E a sorte tirada no cume: o céu para Aitheron, o mar para Enosor, os mortos para Nyktor. Quando a terra treme, é o Velho mexendo dentro da rede.', fx: [{ xp: 100 }] },
          falha: { txt: 'Sobra só o refrão que as viúvas cantam ao remendar: Desma dá o nó, Metra mede, e Temna perdeu a tesoura. O resto ficou no fundo, com o resto de tudo.' } },
        { id: 'veu_juras', t: 'Ouvir como se jura nas ilhas', txt: '"Por Aitheron e pelo sal", na porta de casa, onde o deus do hóspede pode estar escutando. "Pelo nó de Desma", dando um nó na rede de quem ouve. "Pela escama de Ankar", quando se aceita morrer sem barqueiro se faltar à palavra. Pela Imperatriz ninguém jura. Com ela não se jura: paga-se.' },
        { id: 'veu_medo', t: 'Perguntar o que os velhos temem', txt: 'Uma frase só, dita baixo e olhando a água: "Quando o véu rasgar, os deuses vão cair no mar como gaivotas mortas, e a manhã vai chegar do outro lado, por cima da água." Ninguém diz se é ameaça ou promessa, e ninguém pergunta duas vezes.' }
      ]
    },

    'reg:mares_cinzentas': {
      n: 'Marés Cinzentas',
      chamada: 'Sair para as Marés Cinzentas',
      txt: {
        desc: 'Ondas lentas como óleo entre pontas de pedra que já foram montanhas. Cada ilha vive em volta de uma conta: o que se tira da água se paga, cedo ou tarde, em peixe, em pérola, em sal ou em gente. As torres de sino continuam de pé, mudas, servindo de pombal, e o único farol que importa nunca acende.',
        clima: ['Ondas cinzentas, lentas como óleo.', 'Uma vela branca passa ao longe sem lanterna.', 'O sal racha os lábios.', 'Uma mão pálida aparece na espuma e some.', 'Duas batidas de nó de dedo num casco: alguém dizendo "estou aqui" sem sino.'],
        sentidos: { cheiro: 'Alga podre na vazante, peixe aberto ao vento.', som: 'O remo entrando na água, e cantos que sobem do fundo à noite.', luz: 'Um céu baixo, da cor do mar, que às vezes se abre em prata.' },
        gente: 'Ilhéus calados que contam o tempo em luas novas, patrões que tiram a sorte, mergulhadores de pérola que comem carne e dormem mal.'
      },
      pontos: [
        { id: 'mc_mare', t: 'Aprender a ler a vazante', uma: 1, teste: { per: 'sobrevivencia', cd: 12 },
          ok: { txt: 'A vazante grande tem cheiro de alga podre e dura o tempo de três cantos de remo. A pequena, só um. Quem sabe contar isso entra nas grutas e sai delas; quem não sabe fica. Um velho na beira do cais aprova com a cabeça, que aqui é elogio.', fx: [{ flag: 'amb_veu_mare' }, { xp: 50 }] },
          falha: { txt: 'A maré parece igual a qualquer maré. Um velho na beira do cais diz, sem olhar: "Então não entra em gruta nenhuma, filho do continente."' } },
        { id: 'mc_deuses', t: 'Perguntar pelos deuses de antes', txt: 'Falam deles no passado. Aitheron, que mandava no céu e no hóspede. Enosor, que nunca se conformou com o mar. O Rico, Nyktor, cujo nome ninguém diz de dia. Rhoa, que desceu com a romã. Ankar, o Barqueiro, que parou de vir. Lykaros, Sophra, Anadia, Hodeu. As três Redeiras. "Estão do outro lado", dizem, "desde que o mar subiu". E mudam de assunto.' },
        { id: 'mc_explorar', t: 'Remar entre as ilhas à procura do que boia', acao: 'explorar' },
        { id: 'mc_acampar', t: 'Acampar de costas para a água', acao: 'acampar' }
      ]
    },

    /* ==================================================================
       AS COMARCAS
       ================================================================== */
    'com:mar_sinos_mudos': {
      txt: {
        desc: 'O norte das Marés é o canto mais calado de um mar já calado. Torres de sino sem badalo, um rochedo branco onde as harpias cantam com a voz de quem afogaram e, mais longe, a linha preta do Cais do Coral com as doze barcas brancas. Os homens daqui remam as barcas na véspera da lua nova e voltam de manhã com as mãos em carne viva, sem contar para onde foram.',
        clima: ['O vento uiva nas torres sem badalo, e o som é quase um sino.', 'Bolotas de cera rolam no fundo dos botes.', 'Um remador olha as próprias mãos e esconde.']
      },
      pontos: [
        { id: 'csm_cera', t: 'Comprar cera para os ouvidos de um barqueiro', fx: [{ ouro: -1 }, { flag: 'amb_veu_cera' }], txt: 'Bolotas de cera de abelha misturada com sebo, do tamanho de uma ervilha. O barqueiro ensina a enfiar fundo e a não tirar por nada, nem se a voz chamar pelo nome. "Ela chama", avisa. "Chama sempre pelo nome certo."' },
        { id: 'csm_remadores', t: 'Perguntar aos pescadores pelas barcas brancas', teste: { per: 'persuasao', cd: 14 },
          ok: { txt: 'Um velho remador, depois de muito silêncio, mostra as palmas: cicatriz sobre cicatriz. "Escolhem a gente. Não se recusa duas vezes. Remamos sem luz, e na volta a barca vem leve." É tudo o que diz. Depois pede que ninguém repita, nem para o mar.', fx: [{ xp: 50 }] },
          falha: { txt: 'Os pescadores olham para a água até o grupo ir embora. Aqui, quem pergunta pelas barcas é Coletor disfarçado, ou é louco.' } },
        { id: 'csm_explorar', t: 'Navegar pelo norte calado', acao: 'explorar' }
      ]
    },
    'com:mar_ilhas_pedras': {
      txt: {
        desc: 'O meio das Marés gira em volta da lua nova como um moinho em volta do eixo. Na ilhota, os canteiros talham as pedras furadas, cada uma com o peso exato; na ilha dos galpões, os afogados que o mar devolve dormem salgados em barris; e no meio de tudo fica a torre branca do farol, com a lanterna coberta por uma lona negra amarrada com correntes. Ninguém aqui erra o peso de nada.',
        clima: ['O som dos cinzéis atravessa o estreito.', 'Uma família rema para bater na tampa de um barril.', 'A lona do farol estala ao vento como uma vela que não sai do lugar.']
      },
      pontos: [
        { id: 'cip_peso', t: 'Perguntar como se mede o peso de uma pedra', txt: 'Com a balança dos canteiros, de braço de bronze, e com um costume: a pedra tem de pesar o bastante para não deixar subir, e nem um dedo a mais, porque pedra pesada demais é crueldade, e pedra leve demais é pecado. Quem conta isso fala como quem fala de pão.' },
        { id: 'cip_lua', t: 'Contar quantos dias faltam para a lua nova', teste: { per: 'natureza', cd: 11 },
          ok: { txt: 'A lua de hoje é uma unha. Faltam poucos dias. Nas três ilhas, as casas já começaram a fechar as janelas que dão para a praia, e os estranhos já começaram a ser olhados de lado.', fx: [{ xp: 25 }] },
          falha: { txt: 'O céu está fechado demais para ver a lua. Mas os ilhéus sabem: basta ver quantas janelas estão fechadas.' } },
        { id: 'cip_explorar', t: 'Velejar entre as três ilhas', acao: 'explorar' }
      ]
    },
    'com:mar_ilhas_viuvas': {
      txt: {
        desc: 'O sudoeste é a terra mais trabalhadora das Marés e a mais pobre. Mulheres consertando redes de barcos que não voltam, algueiros com as pernas na água rasa entre estacas, e entre as duas ilhas um recife de coral que cresceu em forma de dedos. Não há homem velho aqui, e quase não há homem novo.',
        clima: ['Agulhas de osso entram e saem das redes sem parar.', 'A alga cresce em cortinas verde-escuras nas cordas.', 'Um barco do Coral se aproxima, e o preço do peixe dobra.']
      },
      pontos: [
        { id: 'civ_rede', t: 'Oferecer as mãos para remendar uma rede', fx: [{ rep: 'povo', v: 1 }], uma: 1, txt: 'A viúva mais perto empurra a agulha para quem ofereceu, sem dizer nada, e mostra uma vez o nó. Ninguém agradece. Depois de uma hora, alguém põe uma caneca de chá ao lado, e isso aqui vale mais que agradecimento.' },
        { id: 'civ_coletor', t: 'Procurar o barco do coletor ancorado entre as ilhas', txt: 'Rhodri Escama vive num barco entre as ilhas porque nenhuma delas o deixa dormir em terra. Pesa o peixe seco das viúvas e a alga dos algueiros, leva a parte do Coral e um pouco mais para ele. De longe, dá para ver a balança dele brilhando no convés.' },
        { id: 'civ_explorar', t: 'Andar pelas águas rasas do sudoeste', acao: 'explorar' }
      ]
    },
    'com:mar_aguas_palacio': {
      txt: {
        desc: 'O coração das Marés. A maré entra nos salões do Palácio Afogado com um suspiro comprido, e é esse barulho, e não notícia nenhuma, que lembra a todos o que é o Tributo. À vista do palácio, o Mercado das Jangadas vende tudo o que o mar devolve; ao norte, o Farol de Ossos acende o seu fogo verde para os afogados acharem o caminho de casa. Quem mora aqui aprendeu a não olhar para a água por tempo demais.',
        clima: ['O palácio parece uma mão de coral negro saindo do mar.', 'Um afogado de queixo para fora responde perguntas por uma peça.', 'A luz verde acende ao norte, toda noite, no mesmo minuto.']
      },
      pontos: [
        { id: 'cap_olhar', t: 'Olhar a água por tempo demais', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'Lá embaixo, mais fundo do que a luz devia chegar, passam colunas, um degrau, a borda de um telhado de pedra. Depois só verde. Desviar os olhos custa, como desviar de um rosto conhecido.', fx: [{ xp: 50 }] },
          falha: { txt: 'A água puxa. Por um instante, o corpo inclina para a frente sozinho, e só a mão de alguém no ombro impede o mergulho. Os jangadeiros riem sem graça: acontece com todo mundo uma vez.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'cap_explorar', t: 'Rondar as águas em volta do palácio', acao: 'explorar' }
      ]
    },
    'com:mar_recifes_veu': {
      txt: {
        desc: 'O extremo sudoeste é recife e escuta. Numa ilha, a Torre de Coral, que cresceu sozinha, onde os sacerdotes encostam conchas nas paredes para ouvir o outro lado; na outra, o casco de um navio de três mastros com a proa de ouro virada para o céu. Os poucos moradores guiam barcos pelo recife e são os únicos ilhéus que não entram na sorte da lua nova, e ninguém sabe se isso é bênção ou castigo.',
        clima: ['O recife aparece e some com a maré, como dentes.', 'Um bote de mãe atravessa o recife, devagar, rumo à Torre.', 'De longe, a proa de ouro pega o último sol.']
      },
      pontos: [
        { id: 'crv_guia', t: 'Contratar um guia de recife', fx: [{ ouro: -3 }, { flag: 'amb_veu_guia_recife' }], txt: 'O guia é um homem miúdo de quarenta anos, de olhos de gaivota, que conhece cada dedo de coral pelo nome. Cobra três escamas e não fala no caminho, porque o recife escuta e a Torre também.' },
        { id: 'crv_maes', t: 'Perguntar às mães que voltam da Torre', txt: 'Voltam sem nada. Todas. Uma delas, de remo parado no colo, diz só: "Eles sabem o nome. Eles escrevem o nome num livro de coral que ninguém mais lê. E não dizem." E volta a remar, porque o mar não espera.' },
        { id: 'crv_explorar', t: 'Seguir a borda do recife', acao: 'explorar' }
      ]
    },
    'com:mar_argolas': {
      txt: {
        desc: 'O sul das Marés é um rosário de ilhas pobres, cantoras e supersticiosas, coladas à costa de Brumafunda. Aqui fica o rochedo das argolas, onde as mães deixam flores entre uma lua e outra; a gruta cujo nome não se diz nem dentro de casa; a ilha dos que aprendem as canções dos afogados; e os três navios-prisão presos por correntes. Na maré baixa, ouve-se de longe os presos contando as horas.',
        clima: ['Flores secas presas em argolas de ferro.', 'Uma canção bonita demais sobe da água ao anoitecer.', 'Correntes rangem num banco de areia ao sul.']
      },
      pontos: [
        { id: 'car_nome', t: 'Perguntar o nome da gruta do sul', teste: { per: 'persuasao', cd: 13 },
          ok: { txt: 'Uma velha, depois de olhar em volta, sussurra: "A que não devolve." E bate três vezes na madeira do barco, para o mar não achar que foi chamado. Anéis, barcos, cartas, gente: tudo o que se perde no mar vai parar lá. E ela não devolve.', fx: [{ descobre: 'gruta_ondessa' }, { xp: 25 }] },
          falha: { txt: 'A conversa morre. Uma mulher cospe na água e pede desculpa à água. Ninguém diz o nome da gruta dentro de casa, e muito menos para estranho.' } },
        { id: 'car_explorar', t: 'Remar pelo rosário de ilhas do sul', acao: 'explorar' }
      ]
    },

    /* ==================================================================
       O PALÁCIO AFOGADO (capital do Véu)
       ================================================================== */
    'lug:palacio_afogado': {
      n: 'Palácio Afogado',
      txt: {
        desc: 'O palácio sobe do mar como o esqueleto de um bicho enorme: torres de coral negro, arcos tortos, janelas por onde a maré entra e sai respirando. Metade está debaixo d\'água; a outra metade pinga. Os mergulhadores juram que embaixo dele fica o cume do Monte Cimeiro, onde os deuses moravam antes de o mar subir, e que o trono de coral está posto em cima da casa deles.',
        clima: ['A maré entra pelos salões com um suspiro comprido.', 'Cavaleiros de coral montam guarda com água pela cintura, imóveis.', 'Nos degraus, pedras furadas novas esperam as próximas luas.', 'Uma voz molhada repete na escadaria: o mar trouxe, o mar recebe.'],
        sentidos: { cheiro: 'Coral podre, sal e alga queimada em braseiros que não esquentam.', som: 'A respiração da maré nos corredores, e passos descalços na água rasa.', luz: 'Verde de água vista por baixo, e lampiões de óleo de baleia que tremem.' },
        gente: 'Servos da maré de pés sempre molhados, jangadeiros que vêm vender, Coletores das Marés com coral na pele, patrões de ilha esperando audiência com água pelos joelhos. A Imperatriz ninguém vê sem ser chamado.'
      },
      historia: {
        fundacao: 'Na noite em que o mar subiu, o Monte Cimeiro afundou com os deuses do outro lado. Por cima do cume submerso cresceu, em coral negro, a casa de quem ficou. Nenhum pedreiro das ilhas assume ter posto uma pedra ali: os canteiros dizem que o palácio não foi construído, foi pago.',
        ferida: 'Há trezentos anos, no ano do pacto de Qal-Vitra, saiu daqui a ordem de apagar o farol da Ilha do Farol, e ele nunca mais acendeu. Desde então as ilhas olham para o palácio do jeito que se olha para uma maré que não baixa.',
        agora: 'A cada véspera de lua nova, as barcas brancas do Cais do Coral passam ao largo sem luz, e no palácio ninguém dorme. Os patrões vêm pedir prazo, os jangadeiros vêm vender, e a camareira da maré decide quem entra e quem espera.',
        segredo: 'Os servos mais velhos limpam toda manhã uma sala seca no alto, onde a maré nunca chega, com uma cama arrumada e um jarro de água doce trocado todo dia. A ordem é mais velha que eles, e nenhum deles sabe para quem a sala espera.',
        quem: [
          { n: 'Bronwen Maré-Alta', papel: 'camareira da maré, que decide quem entra para pedir audiência', quer: 'que a audiência continue sendo um favor que só ela vende', teme: 'o dia em que a Imperatriz falar com alguém sem passar por ela' },
          { n: 'Assunção Sargaço', papel: 'lavadeira dos degraus, que esfrega o limo das pedras furadas', quer: 'terminar a vida sem nunca ter sido mandada servir no fundo', teme: 'ser promovida' },
          { n: 'O Arauto da Escadaria', papel: 'afogado de voz molhada que recebe quem chega pelo mar', quer: 'lembrar o próprio nome, que deu ao mar no dia em que aceitou o cargo', teme: 'secar' },
          { n: 'Teotônio Anzol', papel: 'patrão da Ilha das Algas, há nove dias na espera', quer: 'um prazo de uma lua para a ilha pagar o que deve', teme: 'voltar para casa sem prazo e ter de tirar a sorte de novo' }
        ]
      },
      pontos: [
        { id: 'pal_pedras', t: 'Contar as pedras furadas dos degraus', txt: 'Cento e oitenta e duas, novas, polidas, alinhadas degrau por degrau, cada uma com o furo do tamanho de um pulso. As lavadeiras que esfregam o limo delas trabalham sem olhar o furo. Na pedra mais de cima, alguém riscou com a unha um peixe torto, e ninguém teve coragem de raspar.' },
        { id: 'pal_fila', t: 'Pedir à camareira um lugar na espera', teste: { per: 'persuasao', cd: 15 },
          ok: { txt: 'Bronwen Maré-Alta mede o grupo dos pés molhados aos olhos e anota alguma coisa numa tábua de cera. "A maré de vocês é a de depois de amanhã", diz. Não é uma audiência: é um lugar na espera, e aqui isso já vale ouro. Os andares secos agora abrem a porta.', fx: [{ flag: 'amb_pal_fila' }, { xp: 50 }] },
          falha: { txt: '"Não há maré para quem chega seco", diz ela, e passa. Um servo, por pena, aponta para os corredores de baixo: lá, ao menos, ninguém pede licença.' } },
        { id: 'pal_arauto', t: 'Perguntar ao arauto afogado como ele se chama', txt: 'O arauto abre a boca, e sai um fio de água do mar. Fecha, abre de novo. "O mar trouxe", diz, como sempre. "O mar recebe." Depois, mais baixo, olhando para os próprios pés verdes: "Era um nome de peixe. Antes do nome de verdade. Esse eu ainda tenho."' },
        { id: 'pal_rumores', t: 'Ouvir o que os servos cochicham', acao: 'rumores' },
        { id: 'pal_pausa', t: 'Descansar num nicho seco da escadaria', descanso: 'curto' }
      ],
      substitui: ['pontos'],
      musica: 'corte', luz: 'penumbra', perigo: 0
    },

    'lug:palacio_afogado/ceu': {
      n: 'O Mar de Cima', chamada: 'Olhar o mar de cima, sobre o palácio', estrato: 'ceu', variante: 'mitico',
      txt: {
        desc: 'Daqui o céu não parece céu: parece uma água pesada de cabeça para baixo, que escorre em chuva quando transborda. Nos dias em que as nuvens se abrem depois da tempestade, quem olha muito tempo jura ver lá em cima colunas de mármore cinzento de ponta-cabeça, um frontão, uma escadaria que desce para lugar nenhum. É o Outro Lado do Véu de Cima, dizem as viúvas, para onde os deuses foram quando o monte afundou.',
        clima: ['A chuva tem gosto de sal.', 'Uma águia branca passa alto demais para ser águia.', 'Raio sem trovão, longe, sobre o mar aberto.', 'Ao crepúsculo, para o lado do centro do mundo, o céu doura demais.'],
        sentidos: { cheiro: 'Chuva salgada e ozônio.', som: 'Trovão rolando por baixo das nuvens como um barco num casco.', luz: 'Prata suja, rasgada às vezes por um raio branco.' },
        gente: 'Ninguém olha para cima por muito tempo. Os servos dizem que quem vê o mármore na primeira vez fica com saudade de um lugar onde nunca esteve.'
      },
      pontos: [
        { id: 'pc_marmore', t: 'Procurar o mármore entre as nuvens', uma: 1, teste: { per: 'percepcao', cd: 16 },
          ok: { txt: 'Por um instante, entre duas nuvens, um capitel em almofada, e um pedaço de frontão onde uma figura de barba amarra outra, enorme, numa rede. Depois a chuva fecha. O peito aperta como quem vê de longe a casa de infância.', fx: [{ xp: 100 }, { flag: 'amb_pal_marmore' }] },
          falha: { txt: 'Só nuvem, e a chuva entrando nos olhos. O Mar de Cima não se mostra a quem tem pressa.' } },
        { id: 'pc_jura', t: 'Fazer a jura grande debaixo da chuva', txt: '"Por Aitheron e pelo sal." Se o trovão vier, é resposta; se não vier, também. Aqui as juras se fazem molhadas, para o deus do céu saber que se está falando sério, e quem jura seco é tido por mentiroso.' },
        { id: 'pc_tres', t: 'Escutar o canto que vem do lado dourado', txt: 'Vem do lado do centro do mundo, quando o dourado sobe: três vozes, a mesma palavra três vezes. Os ilhéus mais velhos chamam isso de triságio, na língua de antes, e fecham as janelas. Os sacerdotes de olhos pintados nas pálpebras abrem as deles.' },
        { id: 'pc_oraculo', t: 'Pedir um presságio às gaivotas', teste: { per: 'religiao', cd: 13 },
          ok: { txt: 'Sete gaivotas, depois uma sozinha, voando contra o vento. Os ilhéus leriam assim: uma rede que se fecha, e alguém que nada para o outro lado. A Sibila diria o mesmo em versos que servem para os dois sentidos.', fx: [{ xp: 50 }] },
          falha: { txt: 'As gaivotas brigam por uma tripa e vão embora. Às vezes uma gaivota é só uma gaivota, até aqui.' } }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },

    'lug:palacio_afogado/alto': {
      n: 'As Torres de Coral Negro', chamada: 'Subir pelo caminho de fora das torres', estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'As torres não têm escada: têm um caminho de coral que sobe em espiral por fora, liso de limo, sem corrimão. Lá de cima se vê o mar como ele é, cinzento e sem fim, salpicado de ilhas que eram montanhas. Ao norte acende o fogo verde do Farol de Ossos; a oeste, branca, a Torre de Coral que cresceu sozinha; e lá embaixo as jangadas do mercado sobem e descem como respiração.',
        clima: ['O vento empurra para o lado do mar.', 'Gaivotas pousam no coral e voam sem olhar para ninguém.', 'Um ninho de águia, vazio, numa ponta de torre.'],
        sentidos: { cheiro: 'Sal seco e excremento de ave.', som: 'Vento assobiando nos buracos do coral.', luz: 'Céu aberto e frio.' }
      },
      pontos: [
        { id: 'pa_ponta', t: 'Subir até a ponta da torre mais alta', uma: 1, teste: { per: 'atletismo', cd: 14 },
          ok: { txt: 'Na ponta, um ninho de águia vazio, de ossos de peixe e penas brancas compridas demais. Entre os ossos, uma escama de prata, das que se põem debaixo da língua dos mortos. Alguém subiu até aqui para pagar o Barqueiro de longe.', fx: [{ ouro: 5 }, { xp: 100 }] },
          falha: { txt: 'O limo escorrega. A mão acha o coral, o coral corta, e o sangue desce pela torre até a água, onde alguma coisa vem cheirar.', fx: [{ dano: '2d6', t: 'cort', em: 'ator' }] } },
        { id: 'pa_barcas', t: 'Procurar as barcas brancas no horizonte', txt: 'Ao norte, longe, o Cais do Coral é uma linha preta. Na véspera da lua nova há doze manchas brancas saindo dele sem nenhuma luz. Nas outras noites há só o cais esperando, que é pior de olhar.' },
        { id: 'pa_marcar', t: 'Marcar no mapa os fogos ao longe', fx: [{ descobre: 'm2_farol_ossos' }, { descobre: 'm2_torre_coral' }], txt: 'O fogo verde ao norte, num rochedo sem nome. A torre branca a oeste, onde as mães remam para perguntar. Dois pontos de luz num mar que preferia não ter nenhum.' }
      ],
      substitui: ['pontos'],
      encontros: ENC.alto,
      musica: 'alto', luz: 'dia', perigo: 1
    },

    'lug:palacio_afogado/interior': {
      n: 'O Salão da Espera Molhada', chamada: 'Entrar no salão onde se espera a maré', estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'Um salão redondo, de teto alto de coral, com bancos de pedra afundados até o meio na maré. Quem espera audiência senta ali com a água pelos joelhos, às vezes por dias: patrões de ilha, mercadores de sal, mães que remaram desde longe. A porta do fundo, de coral polido, abre poucas vezes por lua, e quem sai por ela não costuma falar.',
        clima: ['Alguém ensaia baixinho um pedido de prazo.', 'A água sobe dois dedos, e todos levantam os pés ao mesmo tempo.', 'Um servo passa recolhendo as canecas, sem olhar para ninguém.'],
        sentidos: { cheiro: 'Lã molhada e medo velho.', som: 'Água batendo em pedra, e ninguém falando alto.', luz: 'Lampiões de óleo de baleia em nichos, verdes de reflexo.' },
        gente: 'Gente que veio pedir tempo. Ninguém aqui veio pedir justiça.'
      },
      pontos: [
        { id: 'pi_conversar', t: 'Conversar com os que esperam', teste: { per: 'intuicao', cd: 12 },
          ok: { txt: 'Um mercador de sal de Sahrim, há onze dias no banco, conta que o palácio compra mais sal do que as ilhas comem, e não diz para quê. Uma viúva veio pedir o corpo do marido, que a maré trouxe para cá. Teotônio Anzol, patrão das Algas, só pede uma lua de prazo, e ensaia o pedido em voz baixa, de novo e de novo.', fx: [{ xp: 50 }] },
          falha: { txt: 'As conversas morrem quando o grupo chega perto. Aqui, estranho que pergunta demais costuma ser gente da camareira.' } },
        { id: 'pi_porta', t: 'Esperar para ver quem sai pela porta do fundo', teste: { per: 'percepcao', cd: 15 },
          ok: { txt: 'A porta abre. Sai um patrão de ilha, seco da cintura para cima e encharcado para baixo, como todos. Passa pelos bancos sem ver ninguém e, já na escadaria, ajoelha e vomita água do mar, muita, mais do que cabe num homem. Depois levanta e vai embora de cabeça erguida, como quem conseguiu o que veio buscar.', fx: [{ xp: 50 }] },
          falha: { txt: 'Quando a porta abre, a maré do salão sobe de repente até o peito, e o grupo perde o momento tentando não cair. Quando a água baixa, a porta já está fechada de novo.' } },
        { id: 'pi_teotonio', t: 'Ajudar Teotônio a ensaiar o pedido', uma: 1, teste: { per: 'atuacao', cd: 13 },
          ok: { txt: 'Uma frase curta, sem implorar, que fala da alga e do inverno e não fala de gente. Teotônio repete três vezes e para de tremer. "Assim ela escuta", diz, e não sabe se diz da Imperatriz ou da maré. Na manhã seguinte, ele sai pela porta do fundo com um prazo de uma lua e pede que alguém leve a notícia às Algas.', fx: [{ rep: 'povo', v: 1 }, { xp: 50 }, { flag: 'amb_pal_teotonio' }] },
          falha: { txt: 'O ensaio só piora o medo. Teotônio pede que o deixem sozinho com o pedido de sempre, que é o que ele sabe.' } },
        { id: 'pi_pausa', t: 'Sentar num banco seco e descansar', descanso: 'curto' }
      ],
      substitui: ['pontos'],
      encontros: ENC.salao,
      musica: 'corte', luz: 'penumbra', perigo: 0
    },

    'lug:palacio_afogado/subsolo': {
      n: 'Os Salões Afogados', chamada: 'Descer aos salões que a maré tomou', estrato: 'subsolo', variante: 'cisterna',
      txt: {
        desc: 'Abaixo do salão da espera, o palácio continua, mas é do mar: corredores cheios até o teto, salas onde a água balança devagar, móveis de coral que nunca foram de madeira. Nas vazantes grandes alguns salões esvaziam por uma hora, e dá para andar entre mesas postas para ninguém, com taças cheias de areia. Os servos dizem que ali embaixo o palácio ainda está crescendo.',
        clima: ['Uma corrente fria passa pelos tornozelos, depois pelo peito.', 'Bolhas sobem de uma fresta no chão.', 'Uma cadeira de coral se mexe sozinha com a maré.'],
        sentidos: { cheiro: 'Água parada e coral vivo.', som: 'O estalo do coral crescendo, como um dedo dobrando.', luz: 'Nenhuma, a não ser a que se traz, e o verde que ela acorda na água.' },
        gente: 'Às vezes um servo com um balde e uma lanterna, que não pergunta nada. Às vezes outra coisa, de pé numa sala alagada, que também não pergunta.'
      },
      pontos: [
        { id: 'ps_vazante', t: 'Esperar a vazante grande e andar pelos salões', uma: 1, teste: { per: 'sobrevivencia', cd: 14 },
          ok: { txt: 'A água baixa até os tornozelos. Numa sala de mesa posta, cada lugar tem um prato de areia molhada e, ao lado, uma escama de prata. Num dos pratos há um anel de ouro de homem, grosso, gasto de remo. Ninguém volta para buscar.', fx: [{ ouro: 25 }, { xp: 100 }] },
          falha: { txt: 'A vazante é mais curta do que parecia. A maré volta de uma vez, pelas costas, e arrasta até a parede de coral.', fx: [{ dano: '2d8', t: 'cont', em: 'ator' }] } },
        { id: 'ps_mare_ok', t: 'Contar os cantos de remo e entrar na hora certa', se: { flag: 'amb_veu_mare' }, uma: 1, txt: 'Três cantos de remo, como ensinou o velho do cais. A água baixa no terceiro e volta depois do terceiro. Dá tempo de atravessar duas salas secas e voltar de pés molhados, e só de pés.', fx: [{ ouro: 15 }, { xp: 50 }] },
        { id: 'ps_escada', t: 'Procurar a escada que desce mais', teste: { per: 'investigacao', cd: 16 },
          ok: { txt: 'Atrás de uma cortina de alga podre, uma escada de mármore cinzento, não de coral, desce para a água preta. Os degraus têm sulcos de pés descalços, gastos por quem subia, não por quem descia.', fx: [{ flag: 'amb_pal_escada' }, { xp: 150 }] },
          falha: { txt: 'Só coral e água. Um servo de lanterna, que passa com um balde, ri baixinho: "A escada de mármore? Todo mundo procura. Ela aparece para quem já molhou o pescoço."' } },
        { id: 'ps_luta', t: 'Enfrentar o que guarda as mesas postas', luta: { inim: [['afogado', 3]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.afogado,
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    'lug:palacio_afogado/subsolo/abismo': {
      n: 'O Cume do Monte Cimeiro', chamada: 'Descer pela escada de mármore', estrato: 'abismo', variante: 'templo',
      acesso: {
        se: { flag: 'amb_pal_escada' }, teste: { sv: 'con', cd: 14 }, revela: 'amb_pal_escada',
        fechado: 'Daqui para baixo não há corredor, só água preta. Sem saber por onde a escada de mármore desce, mergulhar é só se afogar com mais cerimônia. E mesmo sabendo, é preciso fôlego para três lances inteiros debaixo d\'água.'
      },
      txt: {
        desc: 'A escada de mármore desce até onde o coral acaba e começa a pedra de antes. Embaixo, num bolsão de ar velho como o mundo, está o cume da montanha mais alta das ilhas: colunas de fuste sulcado, capitéis em almofada, um frontão onde ainda se lê, comida de coral, a guerra dos filhos contra o Velho. E os tronos de mármore, em semicírculo, todos virados para cima, para o teto de água, como quem espera alguém descer.',
        clima: ['Bolhas sobem do chão de pedra, uma de cada vez.', 'Um peixe sem olhos passa por entre as colunas como quem conhece a casa.', 'O teto é água, e a água não cai.'],
        sentidos: { cheiro: 'Ar velho, pedra molhada e um resto de azeite que não podia estar aqui.', som: 'Nada. Depois, muito longe, como um pulso, a terra mexendo.', luz: 'Uma claridade cinza que vem do teto de água, sem sol nenhum.' },
        gente: 'Ninguém. Só as marcas: pés descalços gastos nos degraus, uma taça de bronze com azeite seco, e um trono com o assento limpo.'
      },
      pontos: [
        { id: 'cm_tronos', t: 'Contar os tronos', txt: 'Doze tronos, de doze tamanhos. O mais alto tem um raio esculpido no encosto; outro, um arpão de três dentes; outro, um elmo que o olho escorrega sem conseguir ver. No fim da fila, três tronos baixos, de redeira, com uma rede de pedra entre eles. Ao lado dos três há o lugar de um quarto, e o mármore ali foi lascado a martelo até o chão.' },
        { id: 'cm_frontao', t: 'Ler o frontão comido de coral', uma: 1, teste: { per: 'historia', cd: 14 },
          ok: { txt: 'A mãe estende ao Velho uma pedra embrulhada em pano de vela, e o Velho engole. Mais adiante, os filhos apertam o Velho numa rede de bronze e o empurram para baixo. Na última figura, eles sobem ao cume e tiram a sorte numa urna: um fica com o céu, um com o mar, um com os mortos.', fx: [{ xp: 200 }] },
          falha: { txt: 'O coral cobriu quase tudo. Sobra um pedaço: uma rede de bronze esculpida, apertada em volta de alguma coisa enorme, de muitas cabeças, e as cabeças foram raspadas.' } },
        { id: 'cm_oferenda', t: 'Deixar uma oferenda na taça de bronze', uma: 1, fx: [{ ouro: -5 }, { trevas: -1, em: 'ator' }], txt: 'A moeda cai no azeite seco e fica ali. Por um instante, o assento do trono mais alto parece morno, como se alguém tivesse acabado de levantar. Depois, nada. Os deuses do outro lado não respondem como antes. Mas alguém, antes de vocês, achou que valia a pena descer até aqui para tentar.' },
        { id: 'cm_pulso', t: 'Encostar o ouvido no mármore e escutar a terra', teste: { sv: 'sab', cd: 15 },
          ok: { txt: 'O pulso vem de baixo do cume, de muito baixo, devagar e paciente, como alguém que se vira dormindo dentro de uma rede apertada. É só um tremor de terra, diria qualquer pescador. Nenhum pescador desceu até aqui.', fx: [{ xp: 100 }] },
          falha: { txt: 'O pulso entra pelos pés e sobe pelos ossos. Dá vontade de deitar no mármore, fechar os olhos e não subir nunca mais. Alguém do grupo puxa pelo braço a tempo.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'cm_luta', t: 'Enfrentar o guardião que sobe das frestas', luta: { inim: [['srd_chuul', 1]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.fundo,
      musica: 'abismo', luz: 'penumbra', perigo: 1
    },

    /* ---------- os bairros do palácio ---------- */
    'lug:palacio_afogado/b:porto': {
      n: 'O Degrau da Maré', chamada: 'Descer ao degrau onde os barcos encostam', variante: 'porto',
      txt: {
        desc: 'A escadaria da entrada desce direto para o mar, e a parte de baixo dela é o porto: botes amarrados em argolas de coral, jangadeiros gritando preço baixo, estivadores descalços descarregando barris de sal de Sahrim que ninguém diz para quê. Nas pedras furadas dos degraus de cima ninguém se senta, nem cansado.',
        clima: ['Um bote encosta e a água sobe pelo degrau como quem cumprimenta.', 'Um estivador cospe na água e pede desculpa à água.', 'Barris de sal empilhados com o selo de Sahrim raspado.'],
        sentidos: { cheiro: 'Sal grosso, piche e peixe aberto.', som: 'Cordas rangendo em argolas de coral.', luz: 'Cinza do mar batendo nos degraus molhados.' },
        gente: 'Estivadores, jangadeiros, um mercador de sal que fala de Sahrim como de outro planeta, e um Coletor que conta os barris duas vezes.'
      },
      pontos: [
        { id: 'bp_sal', t: 'Ajudar a descarregar o sal', uma: 1, teste: { per: 'atletismo', cd: 12 },
          ok: { txt: 'Quarenta barris, degrau acima, sem deixar cair nenhum na água. O mestre estivador paga em escamas e, de quebra, uma informação: "Não é para comer. Salgam lá dentro o que não querem que levante. Ou o que querem guardar."', fx: [{ ouro: 8 }, { xp: 25 }] },
          falha: { txt: 'Um barril escapa e rola degrau abaixo até o mar. O sal se desmancha na água, e o Coletor anota o nome de quem deixou cair.', fx: [{ ouro: -5 }] } },
        { id: 'bp_bote', t: 'Perguntar quem aluga um bote para as ilhas', txt: 'Todo mundo aluga, e ninguém vai na véspera da lua nova. Os jangadeiros cobram em escamas e não remam depois do escurecer, porque o fogo verde do norte atrai coisas que nadam devagar.' },
        { id: 'bp_loja', t: 'Ver o que os jangadeiros vendem no degrau', loja: 'porto' }
      ],
      substitui: ['pontos'],
      encontros: ENC.porto,
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:palacio_afogado/b:porto/interior': {
      n: 'A Água no Joelho', chamada: 'Entrar na taverna dos remadores', estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A taverna dos remadores fica num salão baixo onde o chão é a maré: as mesas são de pedra, os bancos são altos, e a água corre por baixo dos pés de quem bebe. Ninguém tilinta caneca. Na parede, pendurados em pregos de coral, os remos de barcos que não voltaram, cada um com um nome entalhado.',
        clima: ['Um remador bate duas vezes na mesa para chamar o dono.', 'A água sobe e todos levantam os pés sem parar de beber.', 'Ninguém fala do Tributo; quando um estranho fala, a sala olha para o mar.'],
        sentidos: { cheiro: 'Aguardente de alga e lã encharcada.', som: 'Murmúrio baixo e o chapinhar da maré.', luz: 'Um fogo pequeno numa bacia de ferro, em cima de uma coluna seca.' },
        gente: 'Os remadores das barcas brancas bebem aqui, calados, com as mãos enroladas em pano.'
      },
      pontos: [
        { id: 'tj_aguardente', t: 'Beber aguardente de alga com os remadores', teste: { sv: 'con', cd: 12 },
          ok: { txt: 'Verde, salgada, desce rasgando. Um remador, no terceiro copo, mostra a palma em carne viva e diz que na próxima véspera vai pedir para ficar doente. "Não se recusa duas vezes", diz o do lado. "Eu sei", diz ele. "Já recusei uma."', fx: [{ xp: 25 }] },
          falha: { txt: 'O segundo copo derruba. Os remadores acham graça pela primeira vez na noite e põem o caído num banco alto, longe da água.', fx: [{ cond: 'envenenado', em: 'ator' }] } },
        { id: 'tj_remos', t: 'Ler os nomes entalhados nos remos', txt: 'Lisandro, Caetano, Ondino, Pascoal, Jacinto. Uns com data, outros só com um risco. Num remo pequeno, novo, o entalhe foi começado e parado no meio do nome, como quem desistiu ou não teve tempo.' },
        { id: 'rumores', t: 'Ouvir as mesas', acao: 'rumores' },
        { id: 'dormir', t: 'Pagar um banco seco para a noite', acao: 'estalagem' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },

    'lug:palacio_afogado/b:mercado': {
      n: 'A Galeria das Escamas', chamada: 'Andar pela galeria onde se paga em escama', variante: 'mercado',
      txt: {
        desc: 'Um corredor comprido de arcos tortos, alto o bastante para ficar seco na maré morta, onde os servos do palácio compram e vendem entre si. A moeda é a escama de prata, a mesma que se põe debaixo da língua dos mortos, e por isso todo negócio aqui tem um pouco de velório. Vende-se pão de alga, cera, linha, pérola miúda e lugar na fila.',
        clima: ['Uma balança de bronze pesa escamas, não peixe.', 'Ninguém grita preço: diz-se no ouvido.', 'Uma velha vende escamas gastas e jura que nunca foram usadas.'],
        sentidos: { cheiro: 'Alga seca e lampião.', som: 'Moeda leve caindo em pano, nunca em pedra.', luz: 'Lampiões pendurados nos arcos.' },
        gente: 'Servos de folga, uma pintora de conchas, um vendedor de cera, e uma mulher que vende o seu lugar na espera por três luas.'
      },
      pontos: [
        { id: 'bm_escama', t: 'Comprar uma escama de prata para o Barqueiro', fx: [{ ouro: -2 }, { flag: 'amb_veu_escama' }], txt: 'A vendedora escolhe uma escama nova, de ponta afiada, e mostra como se põe: debaixo da língua, com a ponta virada para o sul. "Enterrar sem escama é roubar do Barqueiro", diz. "E quem rouba do Barqueiro espera cem anos na praia."' },
        { id: 'bm_lugar', t: 'Comprar um lugar na espera de alguém', se: { semFlag: 'amb_pal_fila' }, teste: { per: 'persuasao', cd: 13 },
          ok: { txt: 'A mulher vende por quarenta escamas e uma promessa de não dizer à camareira. Entrega uma lasca de cera com uma marca de unha. "Mostra isso nos andares secos e diz que é a minha maré."', fx: [{ ouro: -40 }, { flag: 'amb_pal_fila' }, { trevas: 1, em: 'ator' }] },
          falha: { txt: 'A mulher desconfia e some na galeria. Um servo explica depois: quem compra lugar dos outros às vezes é gente da camareira testando quem vende.' } },
        { id: 'bm_furto', t: 'Surrupiar uma pérola de uma banca', teste: { per: 'prestidigitacao', cd: 15 },
          ok: { txt: 'A pérola cinzenta passa da banca para a manga sem barulho. Vale bem nas mãos de um gnomo de Sahrim. Aqui, dizem, quem toca pérola come carne e dorme mal.', fx: [{ ouro: 30 }, { trevas: 1, em: 'ator' }] },
          falha: { txt: 'O dono da banca segura o pulso no ar e grita uma palavra só. A galeria inteira para de falar com o grupo pelo resto do dia. É assim que a ilha cala alguém, e o palácio também.', fx: [{ rep: 'veu', v: -1 }] } },
        { id: 'bm_loja', t: 'Olhar as bancas', loja: 'vila' }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'penumbra', perigo: 0
    },
    'lug:palacio_afogado/b:mercado/subsolo': {
      n: 'O Depósito do Sal', chamada: 'Descer ao depósito onde o sal é guardado', estrato: 'subsolo', variante: 'porao',
      txt: {
        desc: 'Debaixo da galeria, um porão de coral cheio de barris de sal de Sahrim, empilhados até o teto. Nem todos estão cheios só de sal: alguns são pesados demais, outros têm um nome escrito a giz na tampa, e um ou outro, de vez em quando, bate de dentro.',
        clima: ['Uma pancada surda, de baixo para cima, dentro de um barril.', 'O sal range debaixo das botas.', 'Uma tampa tem um nome e uma data, e a data é de ontem.'],
        sentidos: { cheiro: 'Sal, e por baixo do sal, outra coisa.', som: 'Silêncio de sal, e a pancada.', luz: 'Nenhuma.' }
      },
      pontos: [
        { id: 'ds_barril', t: 'Abrir o barril que bate', luta: { inim: [['afogado', 2]] } },
        { id: 'ds_salgar', t: 'Pôr mais sal no barril, como fazem os salgadores', teste: { per: 'medicina', cd: 12 },
          ok: { txt: 'Sal grosso por cima, a tampa bem batida, e a pancada para. O nome na tampa é de mulher. Alguém, um dia, vai vir bater do lado de fora para contar as novidades.', fx: [{ xp: 50 }] },
          falha: { txt: 'O sal não basta. A tampa salta, e o que estava dentro sai devagar, de olhos brancos de sal.', fx: [{ dano: '1d8', t: 'cont', em: 'ator' }] } },
        { id: 'ds_nomes', t: 'Ler os nomes nas tampas', txt: 'Belmira, Pascoal, Remédios, um "sem nome, da maré de inverno", um "afogado do Coral, guardar". Os barris do palácio não são para as famílias baterem. São para guardar. Para quem, as tampas não dizem.' }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 2, g: [['afogado', 2]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    'lug:palacio_afogado/b:templos': {
      n: 'O Átrio dos que Foram', chamada: 'Andar até o átrio dos deuses de antes', variante: 'templos',
      txt: {
        desc: 'O palácio não tem templo para a Imperatriz, porque a ela não se reza. Tem um átrio de colunas velhas que os mergulhadores trouxeram do fundo, onde cada deus de antes ganhou um nicho e uma tigela de água do mar. As viúvas que servem aqui deixam o primeiro peixe torto para Enosor e uma escama para Ankar; os sacerdotes de olhos pintados nas pálpebras passam pelo átrio sem parar.',
        clima: ['Uma tigela de água do mar treme sem vento.', 'Um peixe torto, ainda vivo, se debate num nicho.', 'Uma viúva dá um nó numa rede e o deixa no chão, para Desma.'],
        sentidos: { cheiro: 'Peixe fresco e água parada.', som: 'O mar respirando atrás das colunas.', luz: 'A claridade cinza que entra pelos arcos.' },
        gente: 'Viúvas de xale molhado, um ou outro pescador de passagem, e os de olhos pintados, que olham para cima e não para os nichos.'
      },
      pontos: [
        { id: 'bt_enosor', t: 'Jogar um peixe torto para Enosor', txt: 'Sem olhar, como fazem os pescadores, murmurando um nome que começa com "E". O peixe cai na tigela e para de se debater. As viúvas aprovam com a cabeça: Enosor aceita o que é torto, porque nunca se conformou com o que lhe coube.' },
        { id: 'bt_quarta', t: 'Perguntar pelo nicho raspado ao lado das Redeiras', teste: { per: 'intuicao', cd: 14 },
          ok: { txt: 'A viúva mais velha demora a responder. "Eram três e mais uma", diz, e só. Depois, mais baixo: "O nome da quarta, dito num barco, obriga a raspar o casco inteiro. Aqui não é barco. Mesmo assim não digo." Ela passa o dedo no nicho liso, como quem limpa uma mesa.', fx: [{ xp: 100 }, { flag: 'amb_veu_quarta' }] },
          falha: { txt: '"Três Redeiras", corrige a viúva, seca. "Desma, Metra e Temna." E vira de costas. O nicho ao lado dos três continua liso, raspado até a pedra.' } },
        { id: 'bt_templo', t: 'Pedir às viúvas uma bênção de rede', acao: 'templo' },
        { id: 'bt_rhoa', t: 'Rezar a Rhoa, a que desceu e voltou', uma: 1, fx: [{ cura: '1d8', em: 'todos' }], txt: 'Não há imagem dela, só a tigela. Mas quem reza à da Romã reza para descer e voltar, e por um momento o frio do palácio parece de outono, não de inverno. Uma viúva, sem olhar, deixa uma semente de romã seca na beira da tigela.' }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'penumbra', perigo: 0
    },
    'lug:palacio_afogado/b:templos/interior': {
      n: 'A Capela do Barqueiro', chamada: 'Entrar na capela do barco preto', estrato: 'interior', variante: 'nave',
      txt: {
        desc: 'Uma nave estreita e escura, de teto alto, com um barco preto de verdade pendurado por correntes, de proa para o sul. No chão, debaixo dele, milhares de escamas de prata deixadas pelas famílias, que ninguém varre e ninguém rouba. Diz-se que, na Noite do Barqueiro, o barco balança sozinho.',
        clima: ['O barco pendurado range uma vez.', 'Uma escama cai do bolso de alguém e ninguém se abaixa para pegar.', 'O cheiro de breu vem do casco, como se ainda navegasse.'],
        sentidos: { cheiro: 'Breu e prata velha.', som: 'Corrente rangendo devagar.', luz: 'Uma única lamparina na proa do barco pendurado.' }
      },
      pontos: [
        { id: 'cb_escama', t: 'Deixar uma escama debaixo do barco', se: { flag: 'amb_veu_escama' }, uma: 1, fx: [{ trevas: -1, em: 'ator' }, { limpa: 'amb_veu_escama' }], txt: 'A escama cai no monte com um tilintar pequeno, o único som de metal permitido aqui. Por um instante, o barco para de ranger. Quem deixou a escama sente que pagou uma conta que nem sabia que devia.' },
        { id: 'cb_ankar', t: 'Perguntar à guardiã se o Barqueiro ainda vem', txt: 'A guardiã da capela é uma velha sem dentes que fala olhando o barco. "Para os de terra, vem. Para os do mar, demora. Para os das pedras, parou de vir, desde o começo do Tributo, e por isso eles ficam no mar." Ela fecha a boca e não abre mais.' },
        { id: 'cb_roubo', t: 'Pegar um punhado das escamas do chão', teste: { per: 'furtividade', cd: 10 },
          ok: { txt: 'Ninguém vê. As escamas pesam no bolso mais do que deviam. Naquela noite, quem pegou sonha com uma praia comprida e uma fila de gente esperando um barco que não vem.', fx: [{ ouro: 20 }, { trevas: 2, em: 'ator' }] },
          falha: { txt: 'A guardiã não grita. Só olha, e as escamas caem da mão sozinhas. Quem tentou sente a boca encher de gosto de prata.', fx: [{ trevas: 1, em: 'ator' }] } }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'trevas', perigo: 0
    },

    'lug:palacio_afogado/b:nobre': {
      n: 'Os Andares Secos', chamada: 'Subir aos andares onde a maré não chega', variante: 'nobre',
      acesso: {
        se: { ou: [{ flag: 'amb_pal_fila' }, { antecedente: 'nobre' }, { rep: ['veu', '>=', 2] }] },
        fechado: 'Dois cavaleiros de coral baixam os tridentes na frente da escada. Aos andares secos só sobe quem tem maré marcada na espera, quem nasceu de patrão, ou quem o palácio já conhece. A camareira da maré vende essa marca, quando quer.',
        revela: 'amb_pal_fila'
      },
      txt: {
        desc: 'Acima da linha da maré moram os que mandam: Coletores das Marés de coral nas faces, patrões de ilha em visita, a camareira e as suas tábuas de cera. É o único lugar do palácio com tapete, e o tapete é trocado toda lua, porque a umidade sobe mesmo assim. Aqui se fala baixo de números: pedras, barcas, prazos.',
        clima: ['Um tapete novo já com a borda escura de umidade.', 'Duas vozes contam pedras como quem conta moedas.', 'Vinho do continente servido em taça de concha.'],
        sentidos: { cheiro: 'Vinho caro e coral velho.', som: 'Passos secos, o único lugar onde se ouvem.', luz: 'Velas de sebo de baleia, muitas, desperdiçadas de propósito.' },
        gente: 'Patrões de ilha, Coletores das Marés, a Comandante de um navio negro do Coral, e os servos que fingem não ouvir.'
      },
      pontos: [
        { id: 'bn_porta', t: 'Escutar atrás das portas de coral', teste: { per: 'furtividade', cd: 15 },
          ok: { txt: 'Um patrão negocia com um Coletor: a ilha dele quer pular uma lua e pagar duas na seguinte. O Coletor ri. "O mar não fia." Depois, mais baixo: "Mas a camareira fia, se o preço for bom." O preço não é dito em voz alta.', fx: [{ xp: 100 }] },
          falha: { txt: 'A porta abre de repente, e um Coletor de rosto meio coral olha o grupo de cima a baixo. Não diz nada. Anota alguma coisa e fecha a porta.', fx: [{ rep: 'veu', v: -1 }] } },
        { id: 'bn_vinho', t: 'Aceitar vinho do continente de um patrão', teste: { per: 'persuasao', cd: 13 },
          ok: { txt: 'O patrão bebe demais e fala demais. Conta que a sorte da lua nova, nas ilhas grandes, não é tão sorte assim, e que a mão do patrão sabe onde está o seixo preto. Depois chora, e pede que ninguém lembre.', fx: [{ xp: 50 }] },
          falha: { txt: 'O patrão bebe, sorri e não diz nada. Vinho do continente é para velório e para lua cheia, e esta noite não é nenhum dos dois.' } },
        { id: 'bn_servico', t: 'Oferecer serviço a um Coletor das Marés', txt: 'O Coletor escuta sem piscar, com água parada no lugar dos olhos. "O Coral não contrata", diz. "O Coral cobra. Quando precisar de vocês, a maré vai buscar." E é tudo.' }
      ],
      substitui: ['pontos'],
      musica: 'corte', luz: 'penumbra', perigo: 0
    },
    'lug:palacio_afogado/b:nobre/alto': {
      n: 'A Varanda da Camareira', chamada: 'Subir à varanda de onde se veem as barcas', estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'Uma varanda de coral sem parapeito, aberta para o norte, onde Bronwen Maré-Alta vem toda véspera de lua nova ver as barcas brancas saírem do Cais do Coral. Há uma cadeira só, de coral, virada para o mar, e as marcas dos pés dela gastas no chão.',
        clima: ['O vento do norte traz cheiro de piche.', 'Uma cadeira só, virada para o mar.', 'Lá embaixo, a maré entra no palácio com um suspiro.'],
        sentidos: { cheiro: 'Vento salgado.', som: 'O mar inteiro, de longe.', luz: 'Céu aberto, cinza de chumbo.' }
      },
      pontos: [
        { id: 'vc_sentar', t: 'Sentar na cadeira da camareira', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'Da cadeira se vê tudo o que importa: o cais, o caminho das barcas, o palácio inteiro embaixo. E se entende uma coisa sobre Bronwen: ela não vem aqui para mandar. Vem para contar. Conta as barcas na ida e na volta, todas as luas, há trinta anos.', fx: [{ xp: 50 }] },
          falha: { txt: 'A cadeira está fria como água funda, e o frio entra pelas costas. Levantar custa. Por um instante, dá a impressão de que alguém, lá embaixo, ergueu os olhos para a varanda.' } },
        { id: 'vc_tabuas', t: 'Procurar as tábuas de cera escondidas', teste: { per: 'investigacao', cd: 15 },
          ok: { txt: 'Debaixo da cadeira, uma caixa de tábuas de cera. Em cada uma, uma lua nova, doze riscos na ida, doze na volta, e às vezes um nome de ilha com uma marca ao lado. Numa das tábuas mais velhas, só uma palavra, apertada no canto: "basta". Foi riscada, e escrita de novo, e riscada.', fx: [{ xp: 100 }] },
          falha: { txt: 'Só coral e excremento de gaivota. Se a camareira guarda alguma coisa aqui, guarda melhor que isso.' } }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },

    'lug:palacio_afogado/b:cortico': {
      n: 'As Galerias Molhadas', chamada: 'Andar pelas galerias onde dormem os servos', variante: 'cortico',
      txt: {
        desc: 'Os servos da maré dormem onde a água chega todo dia até o tornozelo, em redes penduradas entre colunas de coral. Comem pão de alga duro e caldo de cabeça de peixe, falam baixo e riem mais do que qualquer um nos andares de cima. Aqui se sabe tudo o que acontece no palácio, e se vende pela metade do preço.',
        clima: ['Redes balançando com gente dentro, como peixe pendurado.', 'Um riso abafado, depois um "shh" de muitos.', 'Uma panela de caldo passa de mão em mão.'],
        sentidos: { cheiro: 'Caldo de peixe, sono e umidade.', som: 'Redes rangendo, e alguém cantando uma cantiga pela metade.', luz: 'Brasas numa bacia de ferro pendurada.' },
        gente: 'Servos descalços, lavadeiras dos degraus, um cozinheiro manco, e Assunção Sargaço, que esfrega as pedras e sabe o nome de todo mundo.'
      },
      pontos: [
        { id: 'bc_caldo', t: 'Dividir o caldo com os servos', uma: 1, fx: [{ cura: '1d8', em: 'todos' }, { rep: 'povo', v: 1 }], txt: 'Os olhos do peixe vão para o mais velho, como manda o costume, e o resto é dividido sem contar. Ninguém pergunta de onde o grupo veio. Perguntam só se vai ficar para a vazante, porque na vazante tem pão.' },
        { id: 'bc_sala', t: 'Perguntar a Assunção pela sala seca do alto', teste: { per: 'persuasao', cd: 14 },
          ok: { txt: '"Arrumo a cama todo dia", diz Assunção, de mãos ocupadas. "Troco a água do jarro. É pequena, a cama. Ninguém nunca deitou. A ordem é mais velha que a minha mãe, que arrumou antes de mim." Ela para de esfregar. "Não pergunta mais, que eu gosto de vocês."', fx: [{ xp: 100 }, { flag: 'amb_pal_sala_seca' }] },
          falha: { txt: 'Assunção ri, um riso curto, e muda de assunto para o preço da cera. Depois, quando o grupo vai embora, ela faz o gesto de quem fecha uma porta.' } },
        { id: 'bc_dados', t: 'Jogar dados de osso com os servos', teste: { per: 'prestidigitacao', cd: 13 },
          ok: { txt: 'Os dados de osso de peixe caem bem. Quem perde paga rindo, e quem ganha paga a próxima rodada de chá, que é a regra das galerias.', fx: [{ ouro: 5 }] },
          falha: { txt: 'Os dados caem mal, três vezes. Os servos dizem que é o mar cobrando a sorte de quem chegou seco.', fx: [{ ouro: -5 }] } }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'penumbra', perigo: 0
    },
    'lug:palacio_afogado/b:cortico/subsolo': {
      n: 'A Garganta da Maré', chamada: 'Descer à garganta por onde o palácio despeja', estrato: 'subsolo', variante: 'esgoto',
      txt: {
        desc: 'Por baixo das galerias corre a garganta do palácio: um túnel de coral por onde a maré sobe duas vezes por dia e leva embora o que o palácio joga fora. Os contrabandistas conhecem o horário melhor que os Vigias, e há marcas de dois risquinhos riscados nas paredes, à altura de um ombro, apontando para o mar aberto.',
        clima: ['A água desce num redemoinho lento.', 'Dois risquinhos numa parede, frescos.', 'Uma corda amarrada num anel de coral, cortada.'],
        sentidos: { cheiro: 'Lixo de palácio e mar aberto.', som: 'A maré ganhando força no túnel.', luz: 'Nenhuma, até a boca do túnel, que é cinza.' }
      },
      pontos: [
        { id: 'gm_riscos', t: 'Seguir as marcas de dois risquinhos', teste: { per: 'investigacao', cd: 14 },
          ok: { txt: 'As marcas levam a uma saída baixa, escondida pela própria maré, onde um bote de casco preto, sem nome, espera de proa para fora. Ninguém dentro. Só um remo, duas mantas e um odre de água doce. Alguém usa esta garganta para tirar gente do palácio, não para trazer.', fx: [{ xp: 100 }, { flag: 'amb_pal_garganta' }] },
          falha: { txt: 'As marcas somem debaixo da água. A maré começa a subir, e é hora de voltar.' } },
        { id: 'gm_bater', t: 'Bater duas vezes com os nós dos dedos num casco', se: { flag: 'amb_pal_garganta' }, txt: 'Do escuro, depois de um tempo, duas batidas respondem. Uma voz de velho, sem rosto, pergunta: "Quantos no barco?" Quem não sabe a resposta não ouve mais nada. Quem sabe, ouve: "Conta de novo." E passos que se afastam pela água.' },
        { id: 'gm_luta', t: 'Enfrentar os sahuagin que sobem com a maré', luta: { inim: [['sahuagin', 4]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 2, g: [['sahuagin', 3]] }, { p: 1, g: [['srd_tubarao_cacador', 1]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    'lug:palacio_afogado/b:execucao': {
      n: 'O Guindaste e o Bote', chamada: 'Andar até a ponta onde o mar faz a justiça', variante: 'execucao',
      txt: {
        desc: 'As ilhas não enforcam: o mar faz isso por elas. Na ponta mais funda do palácio, um guindaste de coral segura uma gaiola de ferro sobre a água preta, baixada ao amanhecer, e na prainha de baixo espera um bote sem remos, com um odre de água, para a maré vazante. Quem a Sibila declara devedor do mar passa por aqui, e a bolsa dele vai para as viúvas.',
        clima: ['A gaiola balança vazia, ou não.', 'Um odre de água novo, posto num bote sem remos.', 'Uma viúva espera a bolsa de um condenado, sem olhar para ele.'],
        sentidos: { cheiro: 'Ferro molhado e água funda.', som: 'A corrente do guindaste rangendo no vento.', luz: 'Cinza aberto, sem sombra nenhuma.' },
        gente: 'Um guarda do guindaste, velho e entediado; viúvas esperando a bolsa; e, às vezes, alguém na gaiola, agarrado às barras.'
      },
      pontos: [
        { id: 'be_gaiola', t: 'Ver quem está na gaiola hoje', txt: 'Hoje é um homem de meia-idade, acusado de guardar um badalo no fundo de um baú. Ele jura que era peso de rede. Ninguém escuta. Ao amanhecer a gaiola desce, e sobe de novo ao meio-dia, sempre, com o que tiver dentro.' },
        { id: 'be_suborno', t: 'Subornar o guarda para a gaiola não descer amanhã', teste: { per: 'persuasao', cd: 16 },
          ok: { txt: 'O guarda conta as moedas duas vezes, como se conta tudo aqui. "O guindaste emperra às vezes", diz. "Coisa do sal." Na manhã seguinte, emperra. O homem da gaiola é solto ao meio-dia por falta de maré, e some no mercado antes que alguém lembre dele.', fx: [{ ouro: -30 }, { rep: 'veu', v: -1 }, { rep: 'povo', v: 1 }, { xp: 100 }] },
          falha: { txt: 'O guarda pega as moedas e chama um Vigia. As moedas vão para as viúvas, e o nome de quem pagou vai para uma tábua de cera.', fx: [{ ouro: -30 }, { rep: 'veu', v: -1 }] } },
        { id: 'be_bote', t: 'Empurrar com respeito o bote sem remos na vazante', txt: 'Hoje o bote leva uma mulher que roubou de viúva. Ela não chora. Pede só que o empurrem com força, para chegar longe antes de anoitecer. A maré pega o bote e o leva para o sul, devagar, e ninguém olha até ele sumir.' }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'dia', perigo: 0
    },
    'lug:palacio_afogado/b:execucao/alto': {
      n: 'O Braço do Guindaste', chamada: 'Subir pelo braço do guindaste de coral', estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'O braço do guindaste é um galho de coral do tamanho de um mastro, inclinado sobre a água preta, com a corrente da gaiola presa na ponta. Lá de cima a água parece não ter fundo, e a gaiola, embaixo, parece uma coisa muito pequena feita por gente muito pequena.',
        clima: ['O braço balança com o vento.', 'A corrente range como uma porta.', 'Lá embaixo, uma sombra grande passa debaixo da gaiola.'],
        sentidos: { cheiro: 'Ferro e vento.', som: 'Corrente e onda.', luz: 'Céu aberto.' }
      },
      pontos: [
        { id: 'bg_trava', t: 'Soltar a trava da corrente', teste: { per: 'atletismo', cd: 15 },
          ok: { txt: 'A trava cede, e a corrente fica presa no alto, a dois palmos da água. Amanhã, quando o guarda tentar baixar, não vai conseguir sem subir até aqui. E o guarda é velho.', fx: [{ xp: 50 }, { rep: 'veu', v: -1 }] },
          falha: { txt: 'O braço balança, a mão escorrega no coral molhado, e por um instante a água preta fica muito perto.', fx: [{ dano: '2d6', t: 'cont', em: 'ator' }] } },
        { id: 'bg_olhar', t: 'Olhar a sombra que passa debaixo da gaiola', teste: { per: 'percepcao', cd: 14 },
          ok: { txt: 'Um tubarão, grande, que volta toda manhã na hora em que a gaiola desce. Os guardas o chamam pelo nome de um Imperador antigo, de brincadeira, e jogam para ele as tripas do almoço. Ele aprendeu o horário.', fx: [{ xp: 25 }] },
          falha: { txt: 'A sombra some antes de ganhar forma. Talvez fosse nuvem. Aqui ninguém aposta nisso.' } }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },

    'lug:palacio_afogado/b:portao': {
      n: 'A Porta dos Cavaleiros', chamada: 'Ir até a porta guardada pelos cavaleiros de coral', variante: 'portao',
      txt: {
        desc: 'Onde a escadaria encontra o palácio, os cavaleiros de armadura de coral montam guarda com água pela cintura, imóveis, com cracas nas grevas. Ninguém sabe se dormem. Ninguém sabe se respiram. Quem passa diante deles abaixa a cabeça, e quem não abaixa sente a maré subir só para si.',
        clima: ['Uma craca nova na greva de um cavaleiro.', 'A água em volta deles não balança.', 'Um cavaleiro vira a cabeça um dedo, e volta.'],
        sentidos: { cheiro: 'Coral vivo e ferro afogado.', som: 'Nenhum, perto deles. Nem a maré.', luz: 'O cinza da entrada, cortado pelas silhuetas.' },
        gente: 'Os cavaleiros, que não falam; o arauto afogado, que só fala uma frase; e quem passa de cabeça baixa.'
      },
      pontos: [
        { id: 'bpo_encarar', t: 'Passar diante dos cavaleiros sem abaixar a cabeça', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'A maré sobe até a cintura, depois até o peito, só em volta de quem não abaixou. Fica ali, fria, um instante comprido. Depois desce. O cavaleiro mais perto não se mexe, mas a água em volta dele, pela primeira vez, balança.', fx: [{ xp: 100 }] },
          falha: { txt: 'A água sobe até o pescoço, e a cabeça abaixa sozinha. Quando desce, a boca tem gosto de mar e a roupa pesa como armadura.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'bpo_craca', t: 'Examinar as cracas nas grevas', teste: { per: 'natureza', cd: 13 },
          ok: { txt: 'Cracas de anos, umas sobre as outras, e por baixo delas o metal ainda brilha, de tão pouco que se mexe. Há uma craca nova, de dias, e a armadura em volta dela está rachada por dentro, como se o que mora ali tivesse se virado.', fx: [{ xp: 50 }] },
          falha: { txt: 'De perto, as cracas parecem olhos fechados. Melhor não chegar mais perto.' } }
      ],
      substitui: ['pontos'],
      musica: 'corte', luz: 'penumbra', perigo: 0
    },
    'lug:palacio_afogado/b:portao/alto': {
      n: 'A Muralha de Coral', chamada: 'Subir pela muralha que cresceu em volta da porta', estrato: 'alto', variante: 'muralha',
      txt: {
        desc: 'Ninguém ergueu esta muralha: ela cresceu em volta da porta como uma casca em volta de uma ferida. Por cima dela corre um caminho estreito de coral negro, de onde os Vigias do Véu olham o mar com água parada no lugar dos olhos. Daqui se vê a escadaria inteira, e as pedras furadas em fila nos degraus.',
        clima: ['Um Vigia passa sem olhar para ninguém.', 'O coral da muralha estala ao sol.', 'Barcos chegando, pequenos, lá embaixo.'],
        sentidos: { cheiro: 'Coral queimado de sol.', som: 'Ondas batendo lá embaixo.', luz: 'Sol branco no coral negro.' }
      },
      pontos: [
        { id: 'mc_vigia', t: 'Puxar conversa com um Vigia do Véu', teste: { per: 'persuasao', cd: 16 },
          ok: { txt: 'O Vigia fala devagar, como quem tem água na boca. Diz que fez um juramento ao mar, e que o mar cobra o juramento todo dia, e que hoje cobrou pouco. Depois diz o nome da ilha onde nasceu, e se arrepende, e volta a olhar o mar.', fx: [{ xp: 100 }] },
          falha: { txt: 'O Vigia vira a cabeça e olha. Só olha. A água parada nos olhos dele não reflete nada, e o grupo descobre que tem mais o que fazer do outro lado da muralha.' } },
        { id: 'mc_luta', t: 'Afastar os Vigias para ter a muralha livre', luta: { inim: [['s_vigia_coral', 2]] } }
      ],
      substitui: ['pontos'],
      encontros: [{ p: 1, g: [['s_vigia_coral', 2]] }],
      musica: 'alto', luz: 'dia', perigo: 1
    }
  });
})();
