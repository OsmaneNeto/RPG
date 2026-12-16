/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império de Ferro, parte 6: o Vale Pútrido, a província doente.
   Lazareto da Ponte Negra (com dois bairros: os Febris e a Fila do Portão), Fossas, Solar de Sepulcra, Estacada do Norte,
   Caieiras, Poço Doce, Vila dos Bicos, Ermida dos Flagelantes, Sanatório das Sangrias, Defumadouro, Contadoria,
   Tábua da Cal, Pátio dos Carregadores, Jaula da Quarentena e Acampamento do Cordão.
   Coerente com lugares_11/lugares_12 e com o Aspecto da Peste (sem nomeá-lo nem antecipar o Solar).
   Só AMB.registrarMuitos. */
'use strict';

(() => {
  AMB.registrarMuitos({
    /* ==================================================================
       LAZARETO DA PONTE NEGRA
       ================================================================== */
    'lug:lazareto': {
      txt: {
        desc: 'O Lazareto da Ponte Negra é uma cidade-hospital cercada de estacas e de soldados de Ferro, do outro lado de uma ponte de madeira enegrecida sobre o rio verde. Quem entra não pode sair sem atestado de saúde, e o atestado custa mais do que a vida de quase todos ali. A fila do portão é do tamanho do mundo, e anda na velocidade da febre.',
        clima: ['Um sino de capela toca, e a fila inteira tosse ao mesmo tempo, como se o sino mandasse.', 'Dois soldados de pano molhado no rosto conferem um atestado contra a luz, e balançam a cabeça.', 'Uma carroça coberta de lona sai pelos fundos, na direção das Fossas, e ninguém olha.', 'Um padre de manto cinza toca tachos com um ramo molhado e cobra uma moeda de cada.'],
        sentidos: { cheiro: 'vinagre, cal, fumaça de ervas e um doce que não é de bolo', som: 'tosse, sino de capela, pregões de bênção e a ponte rangendo', luz: 'verde e turva, do rio, e amarela, das fogueiras de ervas' },
        gente: 'Doentes na fila, soldados de Ferro de vinagre no rosto, médicos de máscara de bico, um padre que vende bênçãos, boticários e a capitã das estacas.'
      },
      historia: {
        fundacao: 'Quando a febre-negra começou, o Império mandou erguer um hospital na ponte, para os doentes do Vale serem tratados longe das estradas. As estacas vieram depois, quando o hospital encheu, e os soldados vieram depois das estacas. Hoje o hospital é uma cidade, e a cidade é um portão.',
        ferida: 'No terceiro ano da febre, a ponte foi trancada por um mês inteiro, e quem estava dentro ficou dentro. Quando reabriram, os vivos estavam de um lado e os que andavam do outro, e ninguém soube dizer quantos de cada. Desde então, no portão, se conta tudo duas vezes.',
        agora: 'O Lazareto tem capela, botica, taverna, um tribunal da cal e uma fila que não acaba. A capitã de Ferro manda nas estacas, o padre vende bênçãos à porta da capela, os bicos carimbam atestados, e os doentes esperam, tossindo, agarrados às frestas.',
        segredo: 'O atestado de saúde não diz que alguém está são: diz que alguém pagou. Os soldados do portão sabem, os bicos sabem, a capitã sabe, e a febre também sabe, e sai pela porta da frente junto com os ricos.',
        quem: [
          { n: 'Capitã Hilda Estaca', papel: 'capitã de Ferro das estacas do Lazareto', quer: 'que nenhum doente atravesse a ponte para fora no turno dela', teme: 'a tosse que ela mesma sente há duas semanas' },
          { n: 'Joca do Gole', papel: 'taverneiro do Último Gole', quer: 'que o Último Gole não seja nunca o último de ninguém', teme: 'servir um copo a quem ele sabe que não volta' },
          { n: 'Benigna Fervida', papel: 'enfermeira das alas do fundo', quer: 'uma noite inteira sem nenhum doente se levantar depois de morto', teme: 'ser a próxima a tossir' }
        ]
      },
      pontos: [
        { id: 'fila', t: 'Olhar a fila do portão', txt: 'Gente de todo o Vale, com trouxas, carroças, velhos nas costas. Cada um tem na mão um papel, um pedido, um nome de parente lá dentro, ou nada. Os soldados conferem devagar, de pano no rosto, e mandam de volta três em cada quatro. O quarto entra e não sai mais, a não ser com atestado, ou na carroça de lona.' },
        { id: 'atestado', t: 'Examinar um atestado de saúde de perto', teste: { per: 'intuicao', cd: 13 }, uma: 1,
          ok: { txt: 'O papel tem o carimbo do Colégio dos Bicos, a assinatura de um médico e a data. Não diz nada sobre a saúde de ninguém: diz só que o portador pode sair. Você olha para o dono do atestado, um homem gordo de capa boa que tosse no lenço, e entende tudo de uma vez.', fx: [{ xp: 30 }] },
          falha: { txt: 'É um papel carimbado, e você não sabe ler o que ele quer dizer. O dono dele guarda depressa, desconfiado, e tosse no lenço.' } },
        { id: 'fresta', t: 'Passar um pedaço de pão por uma fresta das estacas', teste: { sv: 'con', cd: 13 }, uma: 1,
          ok: { txt: 'Do outro lado, dez dedos pegam o pão ao mesmo tempo, e uma voz agradece em nome de Matrena. Você puxa a mão de volta a tempo, antes que alguém segure, e lava no vinagre de um soldado, que deixa.', fx: [{ rep: 'povo', v: 1 }, { xp: 20 }] },
          falha: { txt: 'Uma mão quente segura a sua pela fresta, só um instante, e agradece. A mão estava quente demais. À noite, você também está.', fx: [{ rep: 'povo', v: 1 }, { cond: 'envenenado' }] } }
      ]
    },
    'lug:lazareto/interior': {
      n: 'O Último Gole',
      chamada: 'Entrar no Último Gole',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'O Último Gole é a taverna do Lazareto, encostada nas estacas do lado de dentro, e o nome não é piada: muita gente bebe aqui o último antes de ir para as alas do fundo. Joca serve aguardente fervida e cerveja de tacho, e lava cada caneca em água quente na frente do freguês. Nas paredes, penduradas em pregos, as canecas de quem não voltou.',
        clima: ['Joca pendura uma caneca nova num prego, e a taverna fica um momento em silêncio.', 'Um bico de máscara levantada bebe aguardente pelo canto da boca, sem tirar o bico.', 'Alguém canta uma canção de ninar do Vale, e as mesas em volta param de tossir para ouvir.'],
        gente: 'Doentes que ainda andam, enfermeiras de folga, soldados que não deviam estar ali e Joca, que lava tudo duas vezes.'
      },
      pontos: [
        { id: 'canecas', t: 'Perguntar de quem são as canecas penduradas', txt: 'Joca aponta uma por uma, sem pressa: esta era de um ferreiro que sempre pedia a segunda; esta, de uma moça que cantava; esta, de um soldado que entrou para ver a mãe. "Ninguém bebe nelas", diz. "A gente lava toda semana, para estarem limpas se eles voltarem." Ele não diz se algum já voltou.' },
        { id: 'pagar', t: 'Pagar o último gole de quem vai para as alas do fundo', se: { ouro: 0.5 }, mostrar: 'Uma aguardente custa 5 pp', uma: 1, fx: [{ ouro: -0.5 }, { rep: 'povo', v: 1 }, { xp: 25 }], txt: 'É uma mulher magra, de lenço, que já tem as unhas escuras. Ela bebe devagar, olhando a porta, e no fim pede a Joca que pendure a caneca dela perto da janela. "Para eu ver o rio", diz. Joca promete. Ela sai, e vocês ficam, e ninguém fala por um tempo.' },
        { id: 'comer', t: 'Provar a aguardente fervida de Joca', teste: { sv: 'con', cd: 12 }, uma: 1,
          ok: { txt: 'Queima até os dedos dos pés e deixa um gosto de casca de laranja e de coragem. Joca acha bom que vocês aguentem: "Quem aguenta a minha, aguenta a febre por uma semana a mais." Não é verdade, mas ajuda.', fx: [{ xp: 15 }] },
          falha: { txt: 'A aguardente desce como brasa e volta como fumaça. Joca ri e serve água fervida, de graça.' } }
      ]
    },
    'lug:lazareto/subsolo': {
      n: 'O Esgoto da Ponte Negra',
      chamada: 'Descer ao esgoto do Lazareto',
      estrato: 'subsolo', variante: 'esgoto',
      txt: {
        desc: 'Debaixo do Lazareto, canais de pedra levam tudo o que a cidade-hospital põe fora até o rio verde, por baixo da ponte negra: água de lavar, cal gasta, ervas de máscara, e o que não se diz. Os canais são baixos, quentes e escuros, e os ratos aqui são gordos e tossem. Por eles, dizem, sai do Lazareto quem não tem dinheiro para atestado.',
        clima: ['Um rato tosse, e outro responde, como gente.', 'A água do canal passa morna, verde e devagar.', 'Lá na frente, uma lanterna acende e apaga três vezes, como sinal.'],
        sentidos: { cheiro: 'cal, ervas podres e o resto', som: 'água correndo, ratos e passos que não são de vocês', luz: 'nenhuma, a não ser a lanterna que pisca lá na frente' },
        gente: 'Ratos, o barqueiro de baixo, que tira gente do Lazareto por dinheiro, e os que não conseguiram sair.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'barqueiro', t: 'Seguir a lanterna que pisca três vezes', teste: { per: 'furtividade', cd: 14 }, uma: 1,
          ok: { txt: 'É um homem baixo, de chapéu encerado, num bote de fundo chato. O barqueiro de baixo tira gente do Lazareto pelo esgoto, até o rio, por uma moeda de prata por cabeça, e não pergunta se tosse. "A febre sai de qualquer jeito", diz. "Pelo portão, com carimbo, ou por aqui, sem. Eu só cobro mais barato."', fx: [{ xp: 30 }, { flag: 'amb_lazareto_barqueiro' }] },
          falha: { txt: 'A lanterna apaga e não acende mais. Vocês ficam no escuro, com a água pelos joelhos e a certeza de que alguém, muito perto, está olhando.' } },
        { id: 'rio', t: 'Seguir o canal até onde ele sai no rio', txt: 'O canal desemboca debaixo da ponte negra, e a água do Lazareto se mistura ao rio verde, que corre devagar para o sul, para o Sangradouro e depois para Brumafunda. Você entende, olhando a correnteza, que as estacas cercam o Vale inteiro, menos o rio, e que a febre não precisa de atestado.' },
        { id: 'ratos', t: 'Espantar os ratos que tossem', luta: { inim: [['rato_peste', 3]] } }
      ],
      encontros: [{ p: 2, g: [['rato_peste', 3]] }, { p: 1, g: [['zumbi_peste', 2]] }, { p: 1, g: [['srd_homem_rato', 1], ['srd_rato_gigante', 3]], nv: [3, 10] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },
    'lug:lazareto/b:febris': {
      n: 'O Bairro dos Febris',
      chamada: 'Andar até o Bairro dos Febris',
      variante: 'cortico',
      txt: {
        desc: 'No canto mais baixo do Lazareto, atrás de uma segunda cerca de estacas, fica o Bairro dos Febris: barracos de tábua onde moram os que já têm febre e ainda andam. Têm portão próprio, que só abre de fora, e os bicos só passam por ele de máscara fechada e ervas novas. Lá dentro, as pessoas vivem como em qualquer bairro: varrem a porta, brigam, namoram e contam os dias.',
        clima: ['Uma mulher de unhas escuras varre a porta do barraco, com cuidado, como se fosse receber visita.', 'Dois velhos jogam dados num caixote e discutem a soma, tossindo.', 'O portão range, e todos param para ver quem entra, e voltam ao que faziam.'],
        sentidos: { cheiro: 'febre, ervas queimadas e caldo', som: 'tosse, conversa e, às vezes, risada', luz: 'a do Vale, verde, filtrada pela segunda cerca' },
        gente: 'Os febris, que ainda andam, e os que cuidam deles sem ter febre, por escolha.'
      },
      pontos: [
        { id: 'porta', t: 'Bater na porta de um barraco dos Febris', txt: 'Quem abre é um homem de unhas escuras e olhos claros, educado, que pergunta se vocês vieram trazer notícia de fora. Vocês não trouxeram. Ele sorri assim mesmo e oferece um banco na frente do barraco, e conta que já foi contador de doentes, e que agora é contado, e que dos dois ofícios este é o mais calmo.' },
        { id: 'agua', t: 'Ferver água para os barracos da rua', teste: { per: 'sobrevivencia', cd: 12 }, uma: 1,
          ok: { txt: 'Três fervuras, carvão no fundo do tacho e um pano de linho. Os febris fazem fila com os copos, e uma velha sopra a água antes de dar aos outros, que é a jura do Santo de Vinagre. Ninguém agradece em voz alta; mas, na saída, alguém pendurou no portão uma fita cinzenta, de bênção de tina, para vocês.', fx: [{ xp: 30 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'O tacho tomba, a água se perde na terra, e a fila de copos fica olhando o chão molhado sem dizer nada.' } },
        { id: 'andantes', t: 'Enfrentar os que já viraram e voltaram a andar', luta: { inim: [['zumbi_peste', 3]] } }
      ],
      encontros: [{ p: 1, g: [['zumbi_peste', 2]] }],
      musica: 'cidade', luz: 'penumbra', perigo: 1
    },
    'lug:lazareto/b:portao': {
      n: 'A Fila do Portão',
      chamada: 'Andar até a Fila do Portão',
      variante: 'portao',
      txt: {
        desc: 'Do lado de fora do Lazareto, a ponte negra é uma fila só, de uma margem à outra do rio verde, e a fila continua pela estrada até sumir nas colinas. No fim da ponte, o portão de estacas, dois soldados de pano molhado no rosto e um escrivão que conta tudo duas vezes. Quem espera aqui aprende a não tossir, ou a tossir para dentro.',
        clima: ['Um velho na fila segura a tosse até os olhos lacrimejarem.', 'A ponte range com o peso da fila, e todos olham para baixo, para a água verde.', 'O escrivão do portão conta uma família, e depois conta de novo, e o número muda.'],
        sentidos: { cheiro: 'madeira molhada, vinagre e gente cansada', som: 'a ponte, o rio e a tosse para dentro', luz: 'verde, da água embaixo' },
        gente: 'Quem quer entrar para ver um parente, quem quer sair sem atestado e quem só espera porque não tem para onde ir.'
      },
      pontos: [
        { id: 'contar', t: 'Perguntar ao escrivão por que ele conta duas vezes', txt: '"Porque uma vez a conta fechou errado", diz ele, sem parar de contar. "No terceiro ano. Entraram cem e saíram cento e quatro." Ele molha a pena. "Desde então, eu conto quem entra, e conto de novo para ver se todos estão respirando. Quem não está, não conta."' },
        { id: 'soldado', t: 'Subornar um soldado para deixar alguém da fila entrar', se: { ouro: 5 }, mostrar: 'O soldado quer 5 po', uma: 1, fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], txt: 'O soldado pega a moeda sem olhar, e uma moça da fila, que esperava há nove dias para ver a mãe nas alas do fundo, passa pelo portão. Ela não agradece: corre. O soldado guarda a moeda no forro do pano do rosto, onde guarda as outras.' },
        { id: 'ponte', t: 'Olhar a água verde debaixo da ponte negra', teste: { per: 'percepcao', cd: 13 }, uma: 1,
          ok: { txt: 'A água é lenta e espessa, e passa por baixo da ponte levando ervas de máscara, fitas cinzentas de bênção e, de vez em quando, um peixe de escamas pretas, de barriga para cima. Ninguém na fila olha para baixo por muito tempo: dizem que quem olha muito o rio daqui acaba descendo para ver de perto.', fx: [{ xp: 20 }] },
          falha: { txt: 'A água verde não deixa ver nada, só o reflexo da fila, de cabeça para baixo, comprida como a de verdade.' } }
      ],
      musica: 'cidade', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       AS FOSSAS
       ================================================================== */
    'lug:fossas': {
      txt: {
        desc: 'As Fossas são valas comuns do tamanho de lagoas, cobertas de cal que já não dá conta. Os carregadores acorrentados de dois em dois chegam com as padiolas, viram os mortos na beira e jogam cal por cima, e a cal fumega. Às vezes a cal se mexe.',
        clima: ['Uma bolha sobe da cal, devagar, e estoura sem barulho.', 'Um par de carregadores vira uma padiola e jamais olha para baixo.', 'O vento muda, e o cheiro doce das Fossas chega até a estrada.'],
        sentidos: { cheiro: 'cal queimada e um doce que gruda na roupa', som: 'pás, correntes e a cal chiando', luz: 'branca, de cal, até onde a vista alcança' },
        gente: 'Carregadores acorrentados de dois em dois, um capataz de lista na mão e, às vezes, parentes que vêm de longe olhar a vala.'
      },
      pontos: [
        { id: 'beira', t: 'Andar pela beira das valas', txt: 'A beira é de cal endurecida, rachada como lama seca, e quente debaixo das botas. Nas rachaduras, aqui e ali, aparecem coisas que a cal não cobriu direito: um sapato, um pente, uma mão de dedos dobrados. Os carregadores jogam mais cal por cima quando passam, sem parar, como quem varre.' },
        { id: 'cal', t: 'Ajudar os carregadores a jogar cal', teste: { sv: 'con', cd: 13 }, uma: 1,
          ok: { txt: 'A cal voa da pá, cobre a vala e fumega. Os carregadores agradecem com a cabeça; o capataz anota que a cota do dia foi cumprida mais cedo. Um carregador velho diz, baixinho, que vocês jogaram com respeito, e que isso, aqui, se nota.', fx: [{ xp: 20 }] },
          falha: { txt: 'O vento devolve a cal na sua cara. Arde nos olhos e na garganta, e os carregadores lavam o seu rosto com vinagre, rindo sem graça.', fx: [{ dano: '1d4', t: 'acido' }] } },
        { id: 'mexe', t: 'Ficar olhando o lugar onde a cal se mexeu', teste: { sv: 'sab', cd: 13 }, uma: 1,
          ok: { txt: 'A cal se mexe de novo, um palmo, como um lençol em cima de alguém virando de lado, e para. Você não corre, nem chega perto. Os carregadores, que viram você não correr, passam a chamar vocês de "os de pé firme".', fx: [{ xp: 25 }] },
          falha: { txt: 'A cal se mexe, e alguma coisa embaixo dela se levanta até a cintura, branca, e cai de novo. Vocês só param de correr na estrada.', fx: [{ cond: 'amedrontado' }] } }
      ]
    },
    'lug:fossas/subsolo': {
      n: 'Debaixo da Cal',
      chamada: 'Descer pelas rachaduras da cal',
      estrato: 'subsolo', variante: 'ossuario',
      txt: {
        desc: 'Por uma rachadura funda na beira da vala mais velha se desce para debaixo da crosta de cal, onde as Fossas são outra coisa: cavernas moles de corpos e cal, quentes como um forno apagado, com bolsões de ar doce e passagens que se abrem e fecham. Aqui embaixo os que viraram andam sem pressa, e alguma coisa grande, de muitos braços, come o que a cal não comeu.',
        clima: ['A crosta de cima estala, e uma chuva de pó branco cai do teto.', 'Um vulto branco de cal passa no fim da passagem, arrastando os pés.', 'Alguma coisa grande respira num bolsão de ar, perto demais.'],
        sentidos: { cheiro: 'cal, carne passada e um doce enjoativo', som: 'estalos de crosta, passos arrastados e uma respiração molhada', luz: 'nenhuma' },
        gente: 'Os que viraram e não sabem que viraram.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'crosta', t: 'Atravessar a crosta fina até a passagem do fundo', teste: { atr: 'des', cd: 14 }, uma: 1,
          ok: { txt: 'Vocês pisam onde a cal é mais grossa, de lado, devagar, e chegam ao fundo inteiros. Na passagem, alguém deixou, há muito tempo, um pequeno monte de pedras com uma fita cinzenta em cima: alguém que desceu atrás de um parente e voltou, ou não voltou.', fx: [{ xp: 30 }] },
          falha: { txt: 'A crosta cede, e uma perna afunda até o joelho em cal quente. Vocês puxam a tempo. A bota não volta inteira.', fx: [{ dano: '2d4', t: 'acido' }] } },
        { id: 'boca', t: 'Enfrentar a coisa de muitos braços que come o que sobra', luta: { inim: [['srd_otyugh', 1]] } },
        { id: 'andantes', t: 'Abrir caminho entre os que viraram', luta: { inim: [['zumbi_peste', 4]] } },
        { id: 'masmorra', t: 'Descer mais fundo, onde a cal já não chega', acao: 'masmorra', desc: 'As profundezas das Fossas' }
      ],
      encontros: [{ p: 3, g: [['zumbi_peste', 4]] }, { p: 1, g: [['carnical', 2]] }, { p: 1, g: [['srd_otyugh', 1]], nv: [5, 10] }, { p: 1, g: [['srd_boca_gorgolejante', 1], ['zumbi_peste', 2]], nv: [3, 10] }],
      musica: 'subsolo', luz: 'trevas', perigo: 3
    },

    /* ==================================================================
       SOLAR DE SEPULCRA
       ================================================================== */
    'lug:casa_sepulcra': {
      txt: {
        desc: 'O Solar de Sepulcra é um solar de veraneio intocado pela lama, de pedra clara, cortinas de renda e jardim de rosas, com um chafariz que canta e um cheiro de bolo saindo do forno. Não há uma mosca do lado de fora. É o lugar mais bonito do Vale, e o mais doente: dá para sentir na pele, de longe, como o hálito morno de alguém com febre.',
        clima: ['Uma cortina de renda se mexe numa janela do andar de cima, sem vento.', 'O chafariz canta, e a água dele é morna.', 'Uma criada de touca engomada varre a escada da frente e acena, sorrindo.'],
        sentidos: { cheiro: 'bolo saindo do forno, rosas e, por baixo, febre', som: 'o chafariz, e de dentro, muito baixo, um zumbido como de mil moscas', luz: 'dourada, de tarde perfeita, sempre' },
        gente: 'Criadas de touca engomada que sorriem, e ninguém mais que se veja.'
      },
      pontos: [
        { id: 'jardim', t: 'Olhar o jardim de perto, sem entrar', teste: { per: 'percepcao', cd: 13 }, uma: 1,
          ok: { txt: 'De perto, as rosas têm a ponta das pétalas preta, como unhas de febril. Não há uma mosca no jardim inteiro, num vale onde as moscas pousam até nas armas: estão todas lá dentro. Você ouve o zumbido delas atrás das janelas, como uma casa respirando.', fx: [{ xp: 30 }] },
          falha: { txt: 'É um jardim lindo. As rosas são as mais vermelhas que você já viu, e você chega a estender a mão para uma antes de alguém do grupo segurar o seu braço, sem saber por quê.' } },
        { id: 'criada', t: 'Responder ao aceno da criada da escada', txt: '"A Madrinha recebe às cinco", diz ela, sorrindo, sem que ninguém tenha perguntado. "Há bolo." Ela não para de varrer. A escada já está limpa, e ela varre assim mesmo, devagar, e o sorriso não sai do rosto nem quando ela tosse, de leve, no lenço de renda.' },
        { id: 'pedra', t: 'Jogar uma pedra numa janela, para ver o que acontece', txt: 'A pedra bate na vidraça e não quebra: quica, e cai no jardim, e uma rosa se fecha em volta dela. Na janela, a cortina de renda se afasta um palmo, e alguém lá dentro olha para vocês, sem pressa, e deixa a cortina cair de novo. O cheiro de bolo fica mais forte.' }
      ]
    },

    /* ==================================================================
       ESTACADA DO NORTE
       ================================================================== */
    'lug:m2_estacada': {
      txt: {
        desc: 'A Estacada do Norte é uma muralha de troncos apontados para o céu, duas vezes a altura de um homem, que some na névoa para os dois lados: o cordão que o Império cravou em volta do Vale tem aqui a sua única porta. Do lado de fora ficam as barracas, as fogueiras e os soldados de pano molhado em vinagre no rosto. Do lado de dentro, as pessoas encostam a boca nas frestas e pedem pão, água, notícia.',
        clima: ['Na fresta da porta aparecem dez dedos de uma vez, e depois somem.', 'Um soldado joga um pão por cima das pontas, e do outro lado alguém grita um obrigado.', 'A névoa sobe do Vale e passa por entre os troncos como gente.'],
        sentidos: { cheiro: 'vinagre, resina e fumaça de dentro do Vale', som: 'vozes pelas frestas, pedindo', luz: 'cinza de névoa' },
        gente: 'Soldados de Ferro de pano no rosto, um sargento que recebe de todo mundo e, do lado de dentro, vozes sem rosto.'
      },
      pontos: [
        { id: 'fresta', t: 'Falar com quem está do outro lado da fresta', txt: 'É uma caleira de argola de condenado no pescoço, que pede notícia de Durnhal, de qualquer coisa. Você conta o que sabe, e ela escuta como quem bebe. No fim, ela pede que, se vocês passarem pela Ferraria das Marcas, digam ao ferreiro Abel que a mulher dele ainda está viva. Vocês não sabem se Abel existe. Prometem.' },
        { id: 'pao', t: 'Passar pão pela fresta', se: { item: 'racao' }, mostrar: 'É preciso ter uma ração', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }, { xp: 20 }], txt: 'Dez dedos pegam o pão, e uma voz o reparte do outro lado, em voz alta, pedaço por pedaço, para todos ouvirem que foi repartido. Um soldado do seu lado finge que não viu. Outro anota.' },
        { id: 'sargento', t: 'Pagar ao sargento da porta para ele não ver', se: { ouro: 3 }, mostrar: 'O sargento cobra 3 po', uma: 1, fx: [{ ouro: -3 }, { flag: 'amb_estacada_passou' }], txt: 'O Sargento Isidro Bastos guarda a moeda e olha para o outro lado, para a névoa, por exatamente o tempo de alguém passar pela porta. Ele recebe de quem paga para ele não ver e do Império, que paga para ele ver tudo. "Os dois pagam bem", diz, e não ri.' }
      ]
    },
    'lug:m2_estacada/alto': {
      n: 'O Adarve das Estacas',
      chamada: 'Subir ao adarve da Estacada',
      estrato: 'alto', variante: 'muralha',
      txt: {
        desc: 'Por uma escada de mão se sobe a uma passarela estreita atrás das pontas dos troncos, de onde os soldados vigiam os dois lados do cordão. Do lado de fora, as barracas, as fogueiras e a estrada para Durnhal. Do lado de dentro, o Vale inteiro, verde e cinzento, com fumaça de tachos subindo das aldeias e as Fossas brancas ao longe, como neve.',
        clima: ['Um soldado olha para dentro do Vale por muito tempo, e depois cospe para fora.', 'Do lado de dentro, uma criança acena da estrada, e um soldado jovem acena de volta, escondido.', 'A névoa cobre o lado de dentro, e por um instante parece que o Vale acabou.'],
        sentidos: { cheiro: 'resina e vinagre', som: 'o vento nas pontas e vozes lá embaixo, dos dois lados', luz: 'cinza de névoa' },
        gente: 'Soldados de guarda, que olham mais para dentro do que para fora.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'dentro', t: 'Olhar o Vale de dentro, lá do alto', txt: 'Aldeias com fumaça de tacho, estradas vazias, o rio verde, as Fossas brancas. Um soldado aponta, sem que você peça: "Ali era a casa da minha mãe." É uma casa como as outras, com fumaça na chaminé. Ele não sabe quem acende. Ele não pode entrar para ver.' },
        { id: 'fora', t: 'Olhar o lado de fora, para a estrada de Durnhal', txt: 'Barracas, fogueiras, carroças de mantimento, um carro de bicos esperando para entrar. Do lado de fora, as pessoas andam sem pano no rosto, e riem alto. Um soldado diz que, depois de um mês aqui em cima, o lado de fora é que começa a parecer estranho.' },
        { id: 'jogar', t: 'Jogar alguma coisa útil por cima das pontas, para dentro', se: { ouro: 1 }, mostrar: 'É preciso ter 1 po para comprar o que jogar', uma: 1, fx: [{ ouro: -1 }, { rep: 'povo', v: 1 }], txt: 'Você compra de um soldado um saco de sal, que no Vale vale ouro, e joga por cima das pontas. Lá embaixo, do lado de dentro, alguém pega, olha para cima e faz o sinal de Matrena, a chave, com os dedos. O soldado que vendeu o sal faz o mesmo sinal, escondido.' }
      ],
      musica: 'alto', luz: 'penumbra', perigo: 0
    },
    'lug:m2_estacada/subsolo': {
      n: 'O Buraco debaixo do Cordão',
      chamada: 'Descer ao buraco dos contrabandistas',
      estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'A meia légua da porta, escondido num barranco de raízes, um buraco desce por baixo das estacas e sobe do outro lado do cordão, num bosque do Vale. Foi cavado à mão, de noite, por gente dos dois lados. Por ele passam pão, sal, cartas e, de vez em quando, uma pessoa, e os soldados sabem e não sabem.',
        clima: ['Uma carta dobrada está presa numa raiz, esperando quem venha buscar.', 'Do outro lado, longe, alguém assobia, para saber se o caminho está livre.', 'Terra cai do teto, e todos param, e esperam, e seguem.'],
        sentidos: { cheiro: 'terra úmida, raiz e vinagre', som: 'assobios e o próprio fôlego', luz: 'nenhuma' },
        gente: 'Contrabandistas de pão, de um lado e do outro.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'carta', t: 'Ler a carta presa na raiz', txt: '"Mãe, estou bem. Estou do lado de fora. Mando sal. Não tussa perto do Tonho. Quando o cordão fizer aniversário, eu fico acordado olhando a estaca do meio, e a senhora olha do seu lado, e a gente se vê." Você dobra a carta de novo e a prende na raiz, como estava.' },
        { id: 'passar', t: 'Atravessar o buraco até o outro lado do cordão', teste: { per: 'atletismo', cd: 13 }, uma: 1,
          ok: { txt: 'Vocês rastejam pela terra úmida e saem do outro lado, num bosque de árvores tortas, já dentro do Vale, sem passar pela porta. Do lado de dentro, alguém deixou uma pá encostada numa árvore, para o próximo alargar um pouco o caminho.', fx: [{ xp: 25 }, { flag: 'amb_estacada_buraco' }] },
          falha: { txt: 'O buraco aperta no meio, e a terra cede nas suas costas. Vocês voltam de ré, com terra até a alma, e ficam um tempo sentados no barranco recuperando o fôlego.', fx: [{ dano: '1d4', t: 'cont' }] } },
        { id: 'aranhas', t: 'Enfrentar o que fez ninho no meio do buraco', luta: { inim: [['aranha_gigante', 2]] } }
      ],
      encontros: [{ p: 1, g: [['aranha_gigante', 2]] }, { p: 1, g: [['srd_rato_gigante', 3]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       AS CAIEIRAS
       ================================================================== */
    'lug:m2_caieiras': {
      txt: {
        desc: 'As Caieiras são um degrau branco aberto no morro, cheio de fornos redondos de pedra que fumegam como chaminés de casa. A poeira cobre tudo, o chão, os telhados de palha, as pessoas. Os homens que carregam a cal viva nos cestos têm os ombros untados de sebo e a pele dos braços em casca, e chamam a cal de pão quente, porque é a única coisa que nunca falta ali.',
        clima: ['Um forno abre, e uma onda de calor branco atravessa o pátio.', 'Um carregador para, tosse branco e segue, sem largar o cesto.', 'O capataz pesa um cesto na balança e anota, e o carregador volta para buscar outro.'],
        sentidos: { cheiro: 'pedra cozida e pele queimada', som: 'fornos estalando, picaretas e tosse', luz: 'branca, de cegar' },
        gente: 'Condenados de argola no pescoço, caleiros livres presos por dívida e o capataz, que ganha por peso.'
      },
      pontos: [
        { id: 'capataz', t: 'Perguntar ao capataz quanto ganha', txt: 'O capataz Nicásio Moura ganha por peso de cal entregue às Fossas, e tem orgulho da balança. "Mais morto, mais cal; mais cal, mais moeda", diz, sem malícia, como quem fala do tempo. "Ano de febre forte é ano bom para as Caieiras." Ele percebe o que disse, e não corrige.' },
        { id: 'cesto', t: 'Carregar um cesto de cal viva', teste: { sv: 'con', cd: 14 }, uma: 1,
          ok: { txt: 'O cesto pesa como um homem e queima através do sebo. Você leva até a carroça das Fossas sem largar, e os carregadores batem nas suas costas, deixando a marca branca de uma mão. "Agora você é caleiro", diz um. "Lava isso antes que coma."', fx: [{ xp: 25 }] },
          falha: { txt: 'A cal viva atravessa o pano e morde o ombro. Você larga o cesto, e os carregadores correm para salvar a cal, não você: a cal vale mais.', fx: [{ dano: '1d6', t: 'acido' }] } },
        { id: 'divida', t: 'Perguntar a um caleiro livre por que usa argola de condenado', txt: 'Ele deve quatro moedas, e pela lei do Vale quem deve à Caieira trabalha com a argola até pagar. Mas a argola tem preço, e a comida tem preço, e o sebo tem preço, e a conta nunca diminui. "Quatro moedas", diz ele, rindo branco. "Há seis anos que são quatro moedas."' }
      ]
    },
    'lug:m2_caieiras/subsolo': {
      n: 'A Pedreira Funda',
      chamada: 'Descer à pedreira funda',
      estrato: 'subsolo', variante: 'mina',
      txt: {
        desc: 'Atrás dos fornos, a pedreira desce em galerias de calcário branco, abertas pelos condenados, que vão ficando mais quentes e mais úmidas quanto mais fundo. Nas galerias velhas, abandonadas, a umidade e a cal fizeram poças que não são de água, e coisas moles e cinzentas escorrem pelas paredes. Os condenados que caíram nos fornos não foram tirados: a cal vale mais. Os que caíram aqui, também não.',
        clima: ['Uma poça cinzenta se move devagar no chão de uma galeria, contra a inclinação.', 'Uma picareta abandonada está grudada na parede, coberta de alguma coisa que brilha.', 'O calor dos fornos lá de cima chega aqui como um bafo.'],
        sentidos: { cheiro: 'calcário molhado e algo ácido', som: 'gotas e um escorrer lento', luz: 'nenhuma' },
        gente: 'Ninguém desce por vontade.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'poca', t: 'Enfrentar a poça cinzenta que se move', luta: { inim: [['srd_gosma_cinzenta', 2]] } },
        { id: 'picareta', t: 'Soltar a picareta grudada na parede', teste: { per: 'investigacao', cd: 13 }, uma: 1,
          ok: { txt: 'A picareta sai, e no cabo há um nome riscado a faca e uma data de seis anos atrás. Você leva o nome para o capataz, que não lembra de quem é. Um carregador velho lembra, e pede o cabo, e guarda.', fx: [{ xp: 30 }] },
          falha: { txt: 'A coisa que cobre a picareta é ácida e quente, e morde os seus dedos antes que você solte.', fx: [{ dano: '1d6', t: 'acido' }] } },
        { id: 'masmorra', t: 'Explorar as galerias abandonadas', acao: 'masmorra', desc: 'As profundezas das Caieiras' }
      ],
      encontros: [{ p: 2, g: [['srd_gosma_cinzenta', 2]] }, { p: 1, g: [['zumbi_peste', 3]] }, { p: 1, g: [['srd_geleia_ocre', 1]], nv: [4, 10] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       POÇO DOCE
       ================================================================== */
    'lug:m2_poco_doce': {
      txt: {
        desc: 'O Poço Doce fica no meio de uma praça de terra batida, debaixo de uma tampa de ferro do tamanho de uma mesa, com três cadeados pendurados em três argolas. É a única água limpa do norte do Vale, e a aldeia vive de vendê-la a copo e enforca quem tenta tirar à noite. Os cadeados têm três donos, e os três se odeiam.',
        clima: ['Uma fila de copos de estanho espera em volta da tampa, cada um guardando o lugar de alguém.', 'Três homens com três chaves passam pela praça sem se cumprimentar.', 'O sol bate na tampa de ferro e ela estala, como se o poço tivesse sede.'],
        sentidos: { cheiro: 'ferro quente e terra seca', som: 'copos de estanho batendo e discussões de família', luz: 'clara, de praça sem árvore' },
        gente: 'Os três donos dos cadeados, a fila dos copos e os soldados do Lazareto, que aparecem à noite.'
      },
      historia: {
        fundacao: 'O poço foi cavado por três irmãos, no tempo em que todo o Vale tinha água boa. Quando a febre veio e os rios ficaram verdes, o poço dos três irmãos foi o único que continuou doce, e os três puseram cada um o seu cadeado na tampa, para dividir a água em partes iguais.',
        ferida: 'Os três irmãos brigaram por uma partilha, e os netos deles continuam brigando. Os registros da família queimaram na febre, e hoje os três donos dos cadeados não sabem que são primos; sabem só que se odeiam, e que precisam uns dos outros para abrir o poço.',
        agora: 'O poço só abre quando os três concordam, e cada copo de água é uma negociação. Quem não pode pagar ferve a água do rio. Os soldados do Lazareto enforcam, na árvore da praça, quem tenta tirar água de noite, e a aldeia aplaude, porque água roubada é água a menos.',
        segredo: 'Brígida Sarmento, a única dos três que sabe ler, achou num livro velho do rol de Matrena, meio queimado, os nomes dos três irmãos, e desconfia de que é parente dos outros dois. Nunca contou, porque ia ter de dividir de outro jeito.',
        quem: [
          { n: 'Brígida Sarmento', papel: 'a chave-mestra, dona do primeiro cadeado', quer: 'que o poço continue doce depois que ela morrer', teme: 'ter de contar o que leu no livro queimado' },
          { n: 'Elpídio Vaz', papel: 'tanoeiro, dono do segundo cadeado', quer: 'um barril de água só dele, sem pedir a ninguém', teme: 'precisar de Brígida para sempre' },
          { n: 'Capelão Ruperto Lis', papel: 'dono do terceiro cadeado', quer: 'metade do lucro dos outros dois', teme: 'que a aldeia descubra que ele bebe da água do rio, fervida, para economizar a do poço' }
        ]
      },
      pontos: [
        { id: 'copo', t: 'Comprar um copo de água do Poço Doce', se: { ouro: 0.2 }, mostrar: 'Um copo custa 2 pp, se os três cadeados estiverem abertos', fx: [{ ouro: -0.2 }, { cura: '1d4' }], txt: 'Hoje, por milagre, os três cadeados estão abertos. A água é fria, limpa e doce de verdade, a primeira água boa do Vale, e você entende, bebendo, por que se enforca por ela. Brígida conta o seu copo numa lousa, e os outros dois donos conferem a conta dela, desconfiados.' },
        { id: 'cadeados', t: 'Examinar os três cadeados da tampa', teste: { per: 'investigacao', cd: 14 }, uma: 1,
          ok: { txt: 'Três cadeados diferentes, de três épocas: um de ferro velho, um de bronze, um de latão polido. Mas as três argolas onde eles estão presos são iguais, forjadas juntas, pelo mesmo ferreiro, no mesmo dia: foram feitas para três cadeados de três irmãos que confiavam uns nos outros.', fx: [{ xp: 30 }] },
          falha: { txt: 'Três cadeados, três chaves, três famílias. Você mexe num deles, e três pessoas na praça se viram ao mesmo tempo para olhar você.' } },
        { id: 'noite', t: 'Ficar na praça à noite para ver quem tenta tirar água', txt: 'Perto da meia-noite, uma sombra magra chega à tampa com um caneco amarrado numa corda e tenta enfiar pela fresta. Não alcança. Tenta de novo. Uma janela se acende. A sombra foge antes que os soldados venham, e deixa o caneco. De manhã, o caneco está na praça, e ninguém pergunta de quem é, porque todos sabem.' },
        { id: 'respiradouro', t: 'Procurar de onde vem o frio atrás da capela', teste: { per: 'investigacao', cd: 14 }, uma: 1,
          ok: { txt: 'Atrás da capela, num canto onde o mato cresce verde demais para o Vale, sai da terra um ar frio e úmido. Vocês afastam o mato e acham uma boca de pedra, redonda, com degraus de ferro enferrujados descendo para o escuro: o respiradouro que os três irmãos cavaram para o poço respirar. Ninguém na aldeia se lembra dele. Agora vocês sabem onde fica.', fx: [{ flag: 'amb_poco_respiradouro' }, { xp: 30 }] },
          falha: { txt: 'Vocês reviram o mato atrás da capela e só acham urtiga, uma panela furada e o Capelão Ruperto, que pergunta, desconfiado, o que forasteiros perderam atrás da casa de reza dele.' } }
      ]
    },
    'lug:m2_poco_doce/subsolo': {
      n: 'O Poço por Dentro',
      chamada: 'Descer pelo respiradouro até a água do poço',
      estrato: 'subsolo', variante: 'cisterna',
      txt: {
        desc: 'Atrás da capela, um respiradouro de pedra coberto de mato desce até a câmara do Poço Doce, por baixo da tampa e dos três cadeados. Lá embaixo a água é escura, fria e parada, num tanque de pedra cavado pelos três irmãos, com os três nomes deles gravados na borda. A água é doce porque nasce de uma fonte funda, que a febre não alcançou.',
        clima: ['Uma gota cai da tampa lá em cima e acorda ecos na água.', 'A luz passa pelas frestas da tampa em três fios, um por cadeado.', 'A água é tão parada que reflete o teto como um espelho.'],
        sentidos: { cheiro: 'água fria e pedra limpa', som: 'gotas e silêncio', luz: 'três fios de luz das frestas da tampa' },
        gente: 'Ninguém desce. Ninguém sabe que dá para descer.'
      },
      acesso: {
        teste: { per: 'atletismo', cd: 14 },
        fechado: 'O respiradouro atrás da capela é estreito, liso e fundo. Sem corda e sem braço firme, a água fica lá embaixo, para quem tem a chave.',
        revela: 'amb_poco_respiradouro'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'nomes', t: 'Ler os três nomes gravados na borda do tanque', txt: '"Bento. Inácio. Sarmento." Três irmãos, gravados lado a lado, e embaixo, com outra ferramenta, uma frase: "A água é de quem tem sede." Brígida, se souber disso um dia, vai ter de escolher entre contar e não contar.' },
        { id: 'beber', t: 'Beber a água direto do tanque', fx: [{ cura: '2d4', em: 'todos' }], uma: 1, txt: 'É a água mais limpa do Vale, fria até doer nos dentes. Vocês bebem até não poder mais, de graça, no escuro, debaixo de três cadeados, e sobem pelo respiradouro sentindo-se ladrões e lavados ao mesmo tempo.' },
        { id: 'contar', t: 'Contar à aldeia que o poço tem outra entrada', fx: [{ rep: 'povo', v: 1 }, { flag: 'amb_poco_contou' }], txt: 'A praça fica em silêncio. Depois, os três donos dos cadeados se olham pela primeira vez em anos, e não com ódio: com medo. Se o poço tem outra entrada, os cadeados não servem para nada. Brígida é a primeira a rir, e os outros dois riem depois dela, sem querer, e a aldeia não sabe o que fazer com isso.' }
      ],
      musica: 'subsolo', luz: 'penumbra', perigo: 0
    },
    'lug:m2_poco_doce/interior': {
      n: 'A Casa do Copo',
      chamada: 'Entrar na taverna do Poço Doce',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A taverna do Poço Doce se chama A Casa do Copo e serve uma coisa só, além de cerveja de tacho: água do poço, a copo, pelo preço do dia, escrito a giz numa lousa atrás do balcão. A cerveja é barata; a água é cara. Os fregueses brindam com água nos dias de festa e com cerveja nos outros.',
        clima: ['A taverneira apaga o preço da água na lousa e escreve outro, mais alto.', 'Um homem bebe meio copo de água e guarda a outra metade no cantil, com cuidado.', 'Alguém brinda "à água doce", e a taverna inteira responde "e aos três cadeados", rindo amargo.'],
        gente: 'Fregueses que contam moedas e goles, e a taverneira, prima dos três donos sem saber.'
      },
      pontos: [
        { id: 'lousa', t: 'Perguntar por que o preço da água muda', txt: '"Depende de quem está brigando com quem", diz a taverneira. "Hoje o capelão brigou com o tanoeiro: o preço subiu. Amanhã a Brígida briga com os dois: o preço some, porque não tem água." Ela apaga a lousa com a manga. "Aqui a gente não pergunta se vai chover. Pergunta se vão fazer as pazes."' },
        { id: 'brinde', t: 'Pagar um copo de água para cada freguês', se: { ouro: 2 }, mostrar: 'Um copo para cada um custa 2 po', uma: 1, fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }, { xp: 25 }], txt: 'A taverneira serve os copos um por um, devagar, e cada freguês segura o seu como se fosse de prata. Ninguém bebe antes de todos estarem servidos. Depois, juntos, "à água doce", e o silêncio de vinte pessoas bebendo água boa ao mesmo tempo é a coisa mais bonita que você ouviu no Vale.' }
      ]
    },

    /* ==================================================================
       VILA DOS BICOS
       ================================================================== */
    'lug:m2_bicos': {
      txt: {
        desc: 'Em cada janela da Vila dos Bicos há uma gaiola com um corvo, e de manhã, antes de abrir a porta, a família escuta: se o corvo canta, sai-se de casa; se não canta, ninguém entra e ninguém sai até o médico passar. Os médicos andam de capa encerada até o chão e máscara de bico de couro recheada de arruda, alho e losna, e por trás das máscaras todo mundo fala abafado. É aqui que se carimbam os atestados de saúde do Vale, e cada carimbo tem preço.',
        clima: ['Um corvo para de cantar numa janela, e a rua inteira se cala para ouvir.', 'Um bico atravessa a praça devagar, e as pessoas param de tossir até ele passar.', 'Da porta do Colégio sai um cheiro forte de ervas queimadas.'],
        sentidos: { cheiro: 'arruda, alho, losna e cera de capa', som: 'corvos cantando, vozes abafadas e o carimbo batendo', luz: 'verde, de Vale, refletida nas capas enceradas' },
        gente: 'Médicos da peste de máscara de bico, a decana do Colégio, aprendizes, criadores de corvo e famílias que trabalham para os bicos.'
      },
      historia: {
        fundacao: 'O Colégio dos Bicos nasceu quando os primeiros médicos do Vale perceberam que não sabiam curar a febre, mas sabiam reconhecê-la pelo cheiro antes de qualquer sintoma. Inventaram a máscara para aguentar o cheiro o dia inteiro, e o carimbo para vender o que sabiam.',
        ferida: 'A decana do Colégio declara perdidas as aldeias onde a febre passou de um terço, e aldeia perdida não recebe bico, nem atestado, nem pão. Desde que a primeira foi declarada, a Vila dos Bicos é odiada e procurada pelo Vale inteiro, na mesma medida.',
        agora: 'Cada família da Terra dos Bicos tem alguém trabalhando para o Colégio: colhendo erva, costurando capa, lavando máscara, criando corvo, carregando morto. O carimbo-mestre fica com a decana, e sem ele nenhum atestado vale fora do Vale.',
        segredo: 'Os bicos não curam a febre. Sabem só quem vai virar, pelo cheiro, dias antes, e as ervas da máscara servem para eles não sentirem esse cheiro o dia inteiro, nas casas, nas ruas, nos próprios colegas.',
        quem: [
          { n: 'Amélia Corvo', papel: 'decana do Colégio dos Bicos, guardiã do carimbo-mestre', quer: 'salvar o Vale inteiro, aldeia por aldeia, mesmo que tenha de perder algumas', teme: 'sentir o cheiro na própria neta' },
          { n: 'Teófilo Losna', papel: 'bico-mestre das ervas', quer: 'uma erva que cure, em vez de só esconder o cheiro', teme: 'já ter achado, e ter medo de testar' },
          { n: 'Rosalva Gaiola', papel: 'criadora dos corvos da vila', quer: 'que os corvos dela cantem em todas as janelas, todas as manhãs', teme: 'a manhã em que o corvo da casa dela não cantar' }
        ]
      },
      pontos: [
        { id: 'corvo', t: 'Escutar com uma família o corvo da janela, de manhã', txt: 'A família inteira, de pé atrás da porta, prende a respiração. O corvo arruma as penas, olha para a rua e canta, rouco, duas vezes. A mãe solta o ar, o pai abre a porta e a menor sai correndo. Na casa ao lado, ninguém sai.' },
        { id: 'cheiro', t: 'Pedir a um bico que explique como reconhece a febre', teste: { per: 'medicina', cd: 14 }, uma: 1,
          ok: { txt: 'O bico levanta a máscara um palmo e fala de rosto à mostra, o que é raro. "Pelo cheiro", diz. "Doce, de bolo, dias antes da tosse. Quem virou cheira a bolo saindo do forno." Ele abaixa a máscara depressa. "Nunca coma bolo no Vale. Nunca."', fx: [{ xp: 40 }] },
          falha: { txt: 'O bico responde com a voz abafada do couro que é segredo de colégio, e que estrangeiro só recebe carimbo, não explicação.' } },
        { id: 'carimbo', t: 'Tentar comprar um atestado de saúde', se: { ouro: 10 }, mostrar: 'Um atestado custa 10 po, para começar', uma: 1, fx: [{ ouro: -10 }, { flag: 'amb_bicos_atestado' }], txt: 'O bico do guichê olha vocês por um tempo, através dos olhos de vidro da máscara, cheira o ar perto de cada um e carimba. O papel diz que vocês podem sair do Vale. Não diz mais nada, e nem precisa.' }
      ]
    },
    'lug:m2_bicos/interior': {
      n: 'O Colégio dos Bicos',
      chamada: 'Entrar no Colégio dos Bicos',
      estrato: 'interior', variante: 'biblioteca',
      txt: {
        desc: 'O Colégio dos Bicos é um salão comprido de pedra com máscaras de bico penduradas em cabides, como uma fileira de corvos de couro, e mesas cheias de ervas secas, potes e cadernos de cheiros. Os aprendizes aprendem aqui a reconhecer a febre pelo nariz, com frascos de cheiro guardados em cera, e a não sentir nada com as ervas. No fundo, numa caixa de ferro sobre um púlpito, fica o carimbo-mestre.',
        clima: ['Um aprendiz cheira um frasco de cera e empalidece, e o mestre anota.', 'As máscaras dos cabides balançam com a porta, e todas parecem virar o bico.', 'A decana passa e todos os aprendizes se calam, mesmo os que não estavam falando.'],
        sentidos: { cheiro: 'ervas, cera e, nos frascos, um doce de bolo', som: 'páginas, pilões de ervas e vozes abafadas', luz: 'janelas altas de vidro verde' },
        gente: 'Aprendizes, bicos-mestres, a decana Amélia Corvo e o carimbo, na caixa.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'frascos', t: 'Cheirar os frascos de treino dos aprendizes', teste: { sv: 'con', cd: 13 }, uma: 1,
          ok: { txt: 'Um cheira a terra, outro a ferro, outro a suor, outro a bolo saindo do forno. Você reconhece o último antes que o mestre diga, e ele te olha com interesse. "Nariz bom", diz. "Pena que seja seu. Aqui ele seria útil."', fx: [{ xp: 30 }] },
          falha: { txt: 'O frasco do bolo entra pelo nariz e desce até o estômago, e você passa o resto da visita enjoado, com cheiro de festa na boca.', fx: [{ cond: 'envenenado' }] } },
        { id: 'ervas', t: 'Comprar ervas de máscara para o caminho', se: { ouro: 1 }, mostrar: 'Um maço de ervas custa 1 po', fx: [{ ouro: -1 }, { item: 'antidoto' }], txt: 'Arruda, alho, losna e uma erva que o bico não diz o nome, num saquinho de linho para pendurar no pescoço. "Não cura nada", avisa. "Mas você não vai sentir o cheiro do que vem."' },
        { id: 'decana', t: 'Pedir uma palavra à decana Amélia Corvo', teste: { per: 'persuasao', cd: 15 }, uma: 1,
          ok: { txt: 'A decana tira a máscara para falar com vocês, o que ela não faz com ninguém. Tem o rosto marcado pelas tiras de couro. "Eu declaro aldeias perdidas para o Vale não se perder inteiro", diz. "Toda noite eu conto quantas. Toda manhã eu escuto o corvo da minha janela. Um dia ele não vai cantar, e aí alguém vai me declarar perdida também, e vai estar certo."', fx: [{ xp: 40 }] },
          falha: { txt: 'A decana responde de máscara, abafada, que o Colégio não recebe estrangeiros sem atestado, e volta para os cadernos.' } },
        { id: 'templo', t: 'Pedir aos bicos que examinem o grupo', acao: 'templo', desc: 'Cura e tratamento, pelo preço do Colégio' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },
    'lug:m2_bicos/alto': {
      n: 'Os Telhados dos Corvos',
      chamada: 'Subir aos telhados da Vila dos Bicos',
      estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'Dos telhados da Vila dos Bicos se veem as gaiolas penduradas em todas as janelas, centenas, e os corvos dentro delas, pretos e atentos. De manhã cedo, daqui de cima, dá para ouvir a vila inteira acordar corvo por corvo, um canto depois do outro, como uma contagem. Rosalva Gaiola cria os corvos num pombal grande no telhado mais alto.',
        clima: ['Um corvo solto pousa na beira do telhado e olha você com um olho só.', 'Lá embaixo, uma gaiola fica em silêncio, e uma porta não abre.', 'O vento traz das Fossas o cheiro doce, e todos os corvos se agitam ao mesmo tempo.'],
        sentidos: { cheiro: 'penas, palha e ervas', som: 'corvos, sempre, e o silêncio de um ou outro', luz: 'a da manhã, verde e baixa' },
        gente: 'Rosalva Gaiola e os corvos dela.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'contagem', t: 'Ouvir a vila acordar, corvo por corvo', teste: { per: 'percepcao', cd: 13 }, uma: 1,
          ok: { txt: 'Um canto, outro, outro, de janela em janela, como uma contagem de rol. Você conta os silêncios: três. Rosalva conta junto, e diz os nomes das famílias das três casas, e desce do telhado sem terminar a frase, para avisar o Colégio.', fx: [{ xp: 30 }] },
          falha: { txt: 'São tantos corvos que vira um barulho só, e você não distingue os silêncios. Rosalva distingue, e não diz.' } },
        { id: 'rosalva', t: 'Ajudar Rosalva a alimentar os corvos do pombal', txt: 'Ela dá a cada corvo um pedaço de carne e um nome, e os corvos respondem ao nome. "Eles não sabem da febre", diz. "Sabem do cheiro, como os bicos. Param de cantar porque o cheiro entrou, e ficam quietos para não chamar." Ela fecha o pombal. "São os únicos aqui que não cobram para dizer a verdade."' },
        { id: 'soltar', t: 'Soltar um corvo do pombal, só para ver para onde ele vai', txt: 'O corvo sai, dá uma volta sobre a vila e voa reto para o sul, para as Fossas. Rosalva suspira. "Todos vão para lá, quando soltos", diz. "Lá tem o que comer." Ela não está brava. Ela já soltou muitos, nos invernos ruins, para eles não morrerem de fome com ela.' }
      ],
      musica: 'alto', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       ERMIDA DOS FLAGELANTES
       ================================================================== */
    'lug:m2_flagelantes': {
      txt: {
        desc: 'A Ermida dos Flagelantes é uma capela de pedra cercada por um campo de estacas baixas, tão baixas que mal passam do joelho, uma para cada penitente que caiu na estrada. Na porta, a procissão se forma: homens e mulheres de costas nuas, cobertas de vergões antigos e novos, de chicote de tiras na mão. Eles acreditam que a febre é castigo e que sangue lava, e por onde passam, a febre vai atrás.',
        clima: ['O estalo de quarenta chicotes ao mesmo tempo assusta os corvos da estrada.', 'Um penitente cai de joelhos e é levantado pelos outros, sem parar a procissão.', 'Uma estaca nova é cravada no campo, e ninguém lê o nome.'],
        sentidos: { cheiro: 'sangue, suor e incenso barato', som: 'chicotes, cânticos em coro e passos descalços', luz: 'a do Vale, verde, sobre costas vermelhas' },
        gente: 'Os Penitentes da Febre, o Irmão-Mor Egídio e as aldeias que os veem chegar com medo e esperança.'
      },
      pontos: [
        { id: 'procissao', t: 'Assistir à saída da procissão', txt: 'À frente vai o Irmão-Mor Egídio, com uma caixa de vidro nas mãos, e dentro dela o chicote de São Flagelo, preto de sangue velho. Atrás, quarenta penitentes, em duas filas, batendo nas próprias costas no compasso do cântico. Atrás deles, sem que ninguém veja, a febre, que sai da ermida junto com eles.' },
        { id: 'egidio', t: 'Conversar com o Irmão-Mor Egídio', teste: { per: 'religiao', cd: 14 }, uma: 1,
          ok: { txt: 'Egídio fala com uma calma terrível. Diz que a febre é a conta do Vale com Dívio, o Credor de Baixo, e que o sangue dos penitentes paga a conta dos outros. "Nós sangramos para eles não precisarem", diz. Você pergunta por que a febre vai atrás deles, e ele sorri. "Porque ela nos ama. É a nossa cobradora."', fx: [{ xp: 30 }] },
          falha: { txt: 'Egídio escuta, abençoa você com dois dedos e oferece um chicote, de presente. Você recusa, e ele não se ofende: guarda o chicote para o próximo que aceitar.' } },
        { id: 'estacas', t: 'Contar as estacas baixas do campo', txt: 'Duzentas e poucas, e cada uma tem um nome entalhado na cabeça, de penitente que caiu na estrada. Algumas são novas, de madeira clara. O coveiro da ermida diz que quase todos caem de febre, não de chicote, e que Egídio chama isso de graça.' }
      ]
    },
    'lug:m2_flagelantes/interior': {
      n: 'A Capela do Chicote',
      chamada: 'Entrar na capela dos Flagelantes',
      estrato: 'interior', variante: 'nave',
      txt: {
        desc: 'Dentro da ermida, uma nave estreita de pedra com bancos baixos e, no altar, sobre um pano vermelho, a caixa de vidro do chicote de São Flagelo, quando a procissão não está na estrada. As paredes estão manchadas de gotas na altura das costas de quem reza de joelhos. Uma vela queima para Dívio, o Credor de Baixo, e outra para ninguém.',
        clima: ['Um penitente reza de joelhos, sem chicote, e chora baixinho.', 'A vela de Dívio queima depressa; a outra, devagar.', 'O cheiro de sangue velho e de incenso deixa o ar grosso.'],
        sentidos: { cheiro: 'incenso, sangue velho e cera', som: 'reza baixa e, lá fora, o vento nas estacas', luz: 'duas velas e uma janela estreita' },
        gente: 'Penitentes que ficaram, doentes demais para a estrada.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'velas', t: 'Perguntar por que há uma vela para ninguém', txt: 'O penitente de joelhos responde sem abrir os olhos: "Para a que vinha antes." Ele não sabe dizer quem. Diz que a vela já estava ali quando ele chegou, e que Egídio manda acender todo dia, e que ninguém reza para ela, porque não se sabe o nome, mas todo mundo, ao sair, olha para ela por último.' },
        { id: 'fulgencio', t: 'Cuidar de um penitente de unhas pretas', teste: { per: 'medicina', cd: 14 }, uma: 1,
          ok: { txt: 'Você limpa as costas dele com vinagre e linho, e ele para de tremer. É jovem, de unhas pretas, e diz que não quer mais chicote: quer água. Você dá. Ele bebe e dorme, e Egídio, da porta, olha tudo sem dizer nada.', fx: [{ xp: 40 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'Ele recusa o linho e pede o chicote. "Ainda não paguei", diz. Você não sabe o que responder.' } },
        { id: 'templo', t: 'Pedir aos irmãos da ermida uma bênção', acao: 'templo', desc: 'Bênção dos Penitentes' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },
    'lug:m2_flagelantes/subsolo': {
      n: 'A Cripta dos Penitentes',
      chamada: 'Descer à cripta da ermida',
      estrato: 'subsolo', variante: 'catacumba',
      txt: {
        desc: 'Debaixo da capela, uma cripta baixa guarda os chicotes dos penitentes que caíram, pendurados em ganchos nas paredes, centenas, cada um com o nome do dono num pedaço de couro. No chão, os que caíram dentro da ermida estão deitados em nichos rasos, de costas para cima, para que se vejam as marcas. Alguns não estão mais deitados.',
        clima: ['Um chicote balança no gancho sem vento.', 'Um nicho está vazio, e o pó do chão tem marcas de pés descalços saindo dele.', 'Um estalo de chicote ecoa na cripta, e não há ninguém.'],
        sentidos: { cheiro: 'couro velho e febre', som: 'estalos e um arrastar de pés', luz: 'nenhuma' },
        gente: 'Os penitentes que não pararam de andar.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'chicotes', t: 'Ler os nomes nos chicotes pendurados', txt: 'Centenas de nomes, e de cada aldeia do Vale. Um chicote tem dois nomes no mesmo couro: marido e mulher, que caíram no mesmo dia. Outro tem um nome e, embaixo, "perdoado", riscado a faca, e depois "não", e depois "sim", em letras diferentes.' },
        { id: 'pes', t: 'Seguir as marcas de pés descalços', luta: { inim: [['zumbi_peste', 3], ['cultista', 1]] } },
        { id: 'deitar', t: 'Deitar de novo, com cuidado, um penitente que saiu do nicho', teste: { sv: 'sab', cd: 14 }, uma: 1,
          ok: { txt: 'Ele está de pé no canto, de costas abertas, olhando a parede. Você chega devagar, fala baixo, e ele deixa ser guiado de volta ao nicho, como um velho sonâmbulo. Deita de costas para cima, e fica. Você entende que ele só queria mais uma volta.', fx: [{ xp: 40 }] },
          falha: { txt: 'Ele se vira quando você chega perto, e a boca dele se abre, e o que sai não é palavra.', fx: [{ cond: 'amedrontado' }] } }
      ],
      encontros: [{ p: 2, g: [['zumbi_peste', 3]] }, { p: 1, g: [['cultista', 3], ['sineiro', 1]], nv: [3, 10] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       SANATÓRIO DAS SANGRIAS
       ================================================================== */
    'lug:m2_sangrias': {
      txt: {
        desc: 'O Sanatório das Sangrias é um casarão branco no fundo do Vale, o único lugar da região onde a lama não chega, com jardim de roseiras, um chafariz que canta e cortinas limpas nas janelas. Nas cadeiras de vime do gramado, os pacientes ricos do Lazareto tomam sol de manta no colo, com as bochechas vermelhas como maçãs. Saem daqui corados. Todo mundo sabe que saem.',
        clima: ['Uma enfermeira de avental branco serve um copo de água vermelha a um paciente de manta.', 'O chafariz canta, e um jardineiro poda uma roseira que não precisa de poda.', 'Pelo portão dos fundos entra uma fila de gente magra, de braço enfaixado.'],
        sentidos: { cheiro: 'rosas, sabão e ferro', som: 'o chafariz, risos educados e, do chão, muito baixo, um gemido', luz: 'dourada, de jardim bem cuidado' },
        gente: 'Pacientes ricos, enfermeiras de branco, o Doutor Aurélio Lavanda e, pelo portão dos fundos, os doadores.'
      },
      pontos: [
        { id: 'pacientes', t: 'Conversar com um paciente rico no gramado', txt: 'É um comerciante do Lazareto, de bochechas vermelhas, que veio pela terceira vez. "Água vermelha três vezes ao dia", diz, satisfeito. "Saio novo." Você pergunta de que é feita a água vermelha, e ele ri, e muda de assunto para o preço do sal, e não volta a olhar para você.' },
        { id: 'fundos', t: 'Olhar a fila que entra pelo portão dos fundos', teste: { per: 'intuicao', cd: 13 }, uma: 1,
          ok: { txt: 'Gente magra do Sangradouro, de cordão amarrado no braço, com um nó para cada doação. Um velho tem tantos nós que o cordão dá duas voltas. Eles entram pelos fundos e descem, por uma escada que não se vê do gramado, e saem horas depois, brancos, com uma moeda na mão.', fx: [{ xp: 30 }] },
          falha: { txt: 'É só uma fila de trabalhadores entrando pelos fundos, e um jardineiro, educado, pede que vocês voltem para a alameda principal.' } },
        { id: 'agua', t: 'Pedir um copo de água vermelha à enfermeira', txt: 'Ela serve, sorrindo, num copo de cristal. A água é morna, espessa e salgada, e tem gosto de ferro. Você não bebe. A enfermeira, sem deixar de sorrir, pega o copo de volta e o entrega ao paciente da cadeira ao lado, que bebe de uma vez e agradece.' }
      ]
    },
    'lug:m2_sangrias/interior': {
      n: 'O Salão Corado',
      chamada: 'Entrar no salão do Sanatório',
      estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'O salão do Sanatório tem tapetes, poltronas, cortinas de veludo e um aparador com jarras de cristal de água vermelha, servida às horas certas como chá. Os pacientes jogam cartas, leem e conversam baixo, corados. Num retrato na parede, o Doutor Aurélio Lavanda sorri, e no salão, em pessoa, sorri do mesmo jeito.',
        clima: ['Uma jarra de cristal é trocada por outra, cheia, que acabou de subir pela escada de serviço.', 'Um paciente ri de uma carta, e a bochecha dele parece pintada.', 'O assoalho range num canto, e um gemido sobe por ele, e a música do salão fica mais alta.'],
        sentidos: { cheiro: 'veludo, cera de móvel e ferro', som: 'cartas, conversa baixa e uma caixa de música', luz: 'lustres de vela e janelas altas' },
        gente: 'Pacientes ricos, enfermeiras, o Doutor Aurélio Lavanda e o Mestre-Sangrador, que sobe às vezes, enxugando as mãos.'
      },
      acesso: {
        se: { ou: [{ ouro: 5 }, { flag: 'amb_bicos_atestado' }] },
        fechado: 'O porteiro do Sanatório pergunta, com toda a educação, se vocês vieram se tratar. Quem não tem como pagar a primeira consulta, nem atestado do Colégio, admira o jardim de fora.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'doutor', t: 'Conversar com o Doutor Aurélio Lavanda', teste: { per: 'enganacao', cd: 14 }, uma: 1,
          ok: { txt: 'Fingindo-se de pacientes ricos, vocês ganham uma conversa longa e simpática. O doutor explica a medicina dele como poesia: o sangue jovem e pobre tem força demais para quem o tem, e falta a quem pode pagar. "É uma redistribuição", diz. "Os de baixo recebem moeda, os de cima recebem vida. Todos saem ganhando." Ele acredita, ou quase.', fx: [{ xp: 40 }] },
          falha: { txt: 'O doutor percebe em três frases que vocês não são pacientes. Continua sorrindo, e manda servir água vermelha a vocês, por conta da casa, e fica olhando até vocês beberem, ou irem embora.' } },
        { id: 'escada', t: 'Seguir o assoalho que range até a escada de serviço', teste: { per: 'furtividade', cd: 15 }, uma: 1,
          ok: { txt: 'Atrás de uma cortina de veludo há uma porta estreita, e dela desce uma escada de serviço, e da escada sobe um cheiro de ferro e um gemido. Uma enfermeira sobe com uma jarra cheia, morna, e passa por você sem ver. Você sabe onde fica o porão agora.', fx: [{ xp: 40 }, { flag: 'amb_sangrias_escada' }] },
          falha: { txt: 'O assoalho range debaixo de você, e uma enfermeira aparece na cortina antes que você chegue perto. "O toalete fica do outro lado", diz, sorrindo.' } },
        { id: 'cartas', t: 'Jogar cartas com os pacientes ricos', teste: { per: 'prestidigitacao', cd: 13 }, uma: 1,
          ok: { txt: 'Os ricos jogam mal e pagam bem, e no fim da tarde vocês ganharam o bastante para pagar a sopa do Último Gole por uma semana. Um deles, perdendo, comenta que amanhã vai tomar duas águas vermelhas para se recuperar do azar.', fx: [{ ouro: 5 }] },
          falha: { txt: 'Os ricos jogam mal, mas vocês jogam pior. Pagam rindo.', fx: [{ ouro: -2 }] } }
      ],
      musica: 'conversa', luz: 'dia', perigo: 0
    },

    /* ==================================================================
       DEFUMADOURO DO RIO VERDE
       ================================================================== */
    'lug:m2_defumadouro': {
      txt: {
        desc: 'O Defumadouro do Rio Verde são seis galpões de tábua preta de fuligem na beira de um rio que corre verde e lento. Lá dentro, em varais de vara, o peixe defuma três dias inteiros, até virar couro, porque no Vale ninguém come peixe de outro jeito. Na porta de cada galpão há um balde com peixes de escamas pretas, esperando para voltar à água, e ultimamente os baldes estão sempre cheios.',
        clima: ['Um pescador tira da rede um peixe de escamas pretas, cospe três vezes e o devolve ao rio.', 'A fumaça dos galpões se deita sobre a água, e o rio some debaixo dela.', 'Um barco volta com a rede vazia, a não ser por um peixe preto, enorme, que ninguém quer tocar.'],
        sentidos: { cheiro: 'fumaça de lenha, peixe e lodo', som: 'remos, redes e o crepitar das fogueiras dos galpões', luz: 'cinza de fumaça sobre o verde do rio' },
        gente: 'Pescadores, defumadores de olhos vermelhos de fumaça e o Mestre Raimundo Lodão.'
      },
      historia: {
        fundacao: 'O Defumadouro é mais velho que a febre: os galpões já existiam quando o rio era azul e o peixe se comia fresco. Quando o rio ficou verde, os pescadores descobriram que três dias de fumaça matavam o que o peixe trazia, e a defumação virou lei do Vale.',
        ferida: 'No ano em que o rio ficou verde, a rede do Mestre Lodão, o avô, trouxe o primeiro peixe de escamas pretas. Ele comeu, para mostrar que não tinha medo, e foi o primeiro a virar no Vale. Desde então, peixe preto volta para a água, e quem pesca cospe três vezes.',
        agora: 'O Defumadouro alimenta metade do Vale com peixe que parece couro e dura um inverno. As redes trazem cada vez mais peixes pretos, e os pescadores sobem cada vez menos o rio, porque dizem que lá para cima, onde a água é mais funda, alguma coisa grande respira debaixo da fumaça.',
        segredo: 'Os peixes pretos vêm todos do mesmo lado, rio acima, e nadam todos no mesmo sentido, como quem foge. O Mestre Raimundo sabe, e sobe o rio uma vez por lua, sozinho, de madrugada, e volta sem contar o que viu.',
        quem: [
          { n: 'Mestre Raimundo Lodão', papel: 'mestre do Defumadouro', quer: 'saber o que espanta os peixes rio acima, sem que ninguém mais precise saber', teme: 'o dia em que a fumaça não der mais conta' },
          { n: 'Dorotéia Fumo', papel: 'defumadora mais velha, de olhos vermelhos', quer: 'um dia de ar limpo antes de morrer', teme: 'ficar cega antes de ver o rio azul de novo' },
          { n: 'Zé Rede', papel: 'pescador jovem', quer: 'pescar o maior peixe preto do rio e mostrar que não tem medo', teme: 'ter medo' }
        ]
      },
      pontos: [
        { id: 'peixe_preto', t: 'Olhar de perto um peixe de escamas pretas', teste: { per: 'natureza', cd: 14 }, uma: 1,
          ok: { txt: 'As escamas são pretas e duras como unha, e os olhos do peixe são brancos, de quem viveu no escuro. Na barriga dele há marcas de dentes grandes, de algo que o pegou e soltou, ou que ele escapou. Ele não está doente: está com medo. Os peixes pretos não trazem a febre. Fogem de alguma coisa.', fx: [{ xp: 40 }] },
          falha: { txt: 'O peixe se debate na sua mão, escorrega e volta para a água, e os pescadores cospem três vezes por você.' } },
        { id: 'cuspir', t: 'Cuspir três vezes, como os pescadores', txt: 'Você cospe três vezes no rio. Os pescadores aprovam com a cabeça, sérios. Um deles explica: uma para o peixe, uma para o rio, uma para o que está lá em cima. "O terceiro é o mais importante", diz. "Esse não pode faltar."' },
        { id: 'comer', t: 'Comer peixe defumado de três dias', se: { ouro: 0.2 }, mostrar: 'Uma manta de peixe custa 2 pp', fx: [{ ouro: -0.2 }, { item: 'racao', q: 2 }], txt: 'Parece couro, tem gosto de fumaça e de rio, e dura um inverno. Você mastiga por meia hora, e Dorotéia, com os olhos vermelhos, ri de você com carinho: "Peixe do Vale não se come. Se negocia."' }
      ]
    },
    'lug:m2_defumadouro/interior': {
      n: 'O Galpão da Fumaça',
      chamada: 'Entrar num galpão de defumação',
      estrato: 'interior', variante: 'oficina',
      txt: {
        desc: 'Dentro do galpão a fumaça é tão grossa que se pode encostar nela. Varais de vara sobem até o telhado, cobertos de peixes abertos, que viram couro em três dias sobre fogueiras baixas de lenha verde. Os defumadores trabalham de pano no rosto e olhos vermelhos, e conversam aos gritos, porque a fumaça engole a voz.',
        clima: ['Um varal de peixes desce, e outro sobe, numa roldana que range.', 'Uma fagulha pula da fogueira e acende um peixe, e uma defumadora bate nele com a mão.', 'Por um buraco do telhado entra um raio de sol, cheio de fumaça, como um pilar de nuvem.'],
        sentidos: { cheiro: 'fumaça, peixe e lenha verde', som: 'fogo baixo, roldanas e gritos abafados', luz: 'vermelha das fogueiras, dentro de uma nuvem cinza' },
        gente: 'Defumadores e Dorotéia Fumo, que comanda as fogueiras de olhos fechados.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'fogueira', t: 'Ajudar Dorotéia a cuidar das fogueiras', teste: { sv: 'con', cd: 13 }, uma: 1,
          ok: { txt: 'Lenha verde, fogo baixo, nunca chama, sempre fumaça. Você aguenta a fumaça uma hora, de olhos ardendo, e Dorotéia aprova. "Você tem olho de defumador", diz. "Vermelho e teimoso." Ela dá de presente uma manta de peixe da fogueira dela.', fx: [{ item: 'racao' }, { xp: 25 }] },
          falha: { txt: 'A fumaça fecha a sua garganta, e você sai do galpão tossindo, de olhos inchados, e passa meia hora sentado na beira do rio, enquanto os defumadores riem lá dentro.', fx: [{ dano: '1d4', t: 'ven' }] } },
        { id: 'dorotea', t: 'Perguntar a Dorotéia como era o rio azul', txt: 'Ela fecha os olhos vermelhos e conta: azul de manhã, prata ao meio-dia, cor de mel ao entardecer, e os peixes saltando, e a gente comendo peixe fresco na beira, assado na hora. "Ninguém aqui com menos de cinquenta anos viu", diz. "Eu conto para eles. Eles acham que eu invento." Ela abre os olhos. "Às vezes eu também acho."' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },
    'lug:m2_defumadouro/subsolo': {
      n: 'A Margem Funda',
      chamada: 'Descer à margem por baixo dos galpões',
      estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Por baixo dos galpões, entre as estacas que os seguram sobre o rio, a margem desce para uma gruta de lodo onde a água verde entra devagar e fica. É aqui que os peixes pretos devolvidos se escondem antes de seguir rio abaixo, aos cardumes, e a água ferve de escamas pretas. Do fundo da gruta, rio acima, vem um vento morno, com cheiro de ácido e de pântano.',
        clima: ['Um cardume de peixes pretos passa rente aos seus pés, todos no mesmo sentido.', 'O lodo do fundo borbulha, e o cheiro de ácido fica mais forte.', 'Lá longe, rio acima, alguma coisa grande respira, uma vez, e a água da gruta sobe um dedo.'],
        sentidos: { cheiro: 'lodo, peixe e um ácido que arde no nariz', som: 'água, escamas e uma respiração enorme, muito longe', luz: 'nenhuma, a não ser a que filtra das tábuas dos galpões' },
        gente: 'Ninguém. Os pescadores não descem aqui desde o avô de Raimundo.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'cardume', t: 'Seguir o cardume de peixes pretos rio acima, pela gruta', teste: { per: 'sobrevivencia', cd: 15 }, uma: 1,
          ok: { txt: 'A gruta continua rio acima por uma passagem de lodo, e cada vez mais peixes passam, fugindo. Num ponto, a rocha está marcada de ácido, como se alguém tivesse cuspido nela, e as marcas são do tamanho de um homem. Vocês voltam antes de saber o resto, e Raimundo, quando vocês contam, só diz: "Agora vocês sabem o que eu sei."', fx: [{ xp: 50 }, { flag: 'amb_defumadouro_acido' }] },
          falha: { txt: 'O lodo prende as botas, a água sobe, e vocês voltam com lama até a cintura, sem ter chegado a lugar nenhum.' } },
        { id: 'lodo', t: 'Enfrentar o lodo negro que borbulha no fundo', luta: { inim: [['srd_lodo_negro', 1]] } },
        { id: 'escamas', t: 'Encher um saco de escamas pretas soltas', txt: 'As escamas soltas estão por toda parte, duras como unha e pretas como piche. Um alquimista do Lazareto pagaria alguma coisa por elas, ou mandaria prender vocês por trazerem, e não dá para saber qual dos dois antes de tentar.', fx: [{ ouro: 2 }] }
      ],
      encontros: [{ p: 1, g: [['zumbi_peste', 2]] }, { p: 1, g: [['srd_lodo_negro', 1]], nv: [5, 10] }, { p: 1, g: [['srd_dragao_negro_jovem', 1]], nv: [7, 10] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       CONTADORIA
       ================================================================== */
    'lug:m2_contadoria': {
      txt: {
        desc: 'A Contadoria é uma casa comprida de paredes caiadas, cheia de lousas penduradas: uma por rua, uma por aldeia, cada uma com nomes escritos a carvão e riscos ao lado. Os contadores voltam das rondas ao fim da tarde, com cuspe seco nas costas das capas, e passam a limpo a contagem da semana para o Lazareto e para a capitã de Ferro. São recebidos com pão nas portas e cuspidos quando vão embora.',
        clima: ['Um contador apaga um risco da lousa com o dedo, e depois escreve dois.', 'Uma lousa inteira de uma aldeia é tirada da parede e encostada num canto, virada.', 'Pela janela, um contador lava as costas da capa num balde, sem expressão.'],
        sentidos: { cheiro: 'carvão, cal e lã molhada', som: 'giz, carvão riscando e vozes lendo nomes', luz: 'janelas altas sobre paredes brancas' },
        gente: 'Contadores de lousa e carvão, o Mestre Xisto Tinoco e mensageiros do Lazareto.'
      },
      historia: {
        fundacao: 'A Contadoria foi criada no primeiro ano da febre pela capitã de Ferro de então, que queria saber, semana a semana, quantos doentes havia no Vale. Os contadores são escolhidos entre os que já tiveram a febre e não viraram, porque a febre, dizem, não pega duas vezes.',
        ferida: 'A lista dos contadores decide quais aldeias o Colégio declara perdidas. Desde que o Vale descobriu isso, os contadores são recebidos com pão, para contarem menos, e cuspidos nas costas, por contarem.',
        agora: 'Toda semana as listas vão para o Lazareto e para a capitã de Ferro, e voltam com ordens. Nenhum contador mora sozinho: dizem que é para não ser contado por engano, e que é, na verdade, para não ser achado sozinho.',
        segredo: 'O Mestre Xisto Tinoco conta mais devagar nas aldeias que ele sabe que vão ser declaradas perdidas, e às vezes erra a conta para baixo, de propósito. A capitã de Ferro sabe, e o deixa errar até um número que ela mesma escolheu.',
        quem: [
          { n: 'Mestre Xisto Tinoco', papel: 'contador-mor', quer: 'que nenhuma aldeia seja perdida por erro dele', teme: 'que alguém conte os erros dele' },
          { n: 'Iolanda Lousa', papel: 'contadora mais rápida da casa', quer: 'uma lousa inteira sem nenhum risco', teme: 'a lousa da aldeia dela, que ela não quer contar' },
          { n: 'Benjamim Carvão', papel: 'aprendiz de contador, que teve a febre e não virou', quer: 'saber por que não virou', teme: 'que a febre volte, de propósito, para terminar' }
        ]
      },
      pontos: [
        { id: 'lousas', t: 'Ler as lousas das aldeias', txt: 'Nomes, e riscos ao lado: um risco, tosse; dois riscos, febre; três riscos, o atestado não vale; um círculo, virou. Numa lousa, quase todos os nomes têm círculo. Ela está encostada no canto, virada para a parede, e ninguém a vira de volta.' },
        { id: 'ronda', t: 'Acompanhar um contador na ronda da tarde', teste: { sv: 'con', cd: 13 }, uma: 1,
          ok: { txt: 'De porta em porta, o contador escuta a tosse, olha as unhas e anota. Recebe pão em três portas e cuspe em quatro. No fim, você percebe que ele deixou de anotar duas tosses, e ele percebe que você percebeu. "Gripe", diz. "Era gripe." Os dois sabem que não era.', fx: [{ xp: 30 }] },
          falha: { txt: 'Uma porta se abre, um homem tosse na sua cara sem querer, e pede desculpas, e tosse de novo. À noite, você confere as próprias unhas.', fx: [{ cond: 'envenenado' }] } },
        { id: 'xisto', t: 'Perguntar ao Mestre Xisto quantas aldeias foram perdidas este ano', txt: 'Ele tira os óculos, limpa na manga e diz um número. Depois diz outro, menor, e explica que o primeiro é o da lousa e o segundo é o da lista que vai para o Lazareto. "A diferença", diz, pondo os óculos de volta, "é o que eu consigo fazer." As unhas dele estão roídas até a carne.' }
      ]
    },
    'lug:m2_contadoria/interior': {
      n: 'A Sala das Listas',
      chamada: 'Entrar na sala das listas',
      estrato: 'interior', variante: 'biblioteca',
      txt: {
        desc: 'Nos fundos da Contadoria, numa sala de prateleiras, ficam as listas passadas a limpo de todos os anos da febre, em cadernos de capa cinzenta, uma por semana. Os contadores vêm aqui conferir nomes antigos, quando alguém volta para casa dizendo que se curou. Na parede, um mapa do Vale coberto de alfinetes pretos e brancos.',
        clima: ['Um contador procura um nome num caderno de seis anos atrás e acha, com círculo.', 'Um alfinete branco do mapa é trocado por um preto, devagar.', 'A vela da mesa estala, e todos levantam a cabeça.'],
        sentidos: { cheiro: 'papel, carvão e vela', som: 'páginas e o silêncio de quem procura', luz: 'uma vela e uma janela' },
        gente: 'Contadores conferindo, e às vezes alguém de fora que veio saber de um parente.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'mapa', t: 'Estudar o mapa de alfinetes do Vale', teste: { per: 'investigacao', cd: 14 }, uma: 1,
          ok: { txt: 'Os alfinetes pretos, aldeias perdidas, não se espalham ao acaso: descem pelo rio, da nascente para a foz, ano após ano, como uma maré. E começam todos rio acima, perto dos Veraneios, onde o rio passa debaixo das colinas mais bonitas do Vale.', fx: [{ xp: 50 }, { flag: 'amb_contadoria_mapa' }] },
          falha: { txt: 'São alfinetes demais, pretos e brancos, e você só vê que os pretos estão ganhando.' } },
        { id: 'parente', t: 'Procurar nos cadernos o nome de um parente de alguém', txt: 'Uma mulher veio de Durnhal procurar o irmão, que entrou no Vale antes das estacas. Vocês ajudam. Ele está numa lista de sete anos atrás, com dois riscos, e na seguinte não está. Nem na outra. Não há círculo. Não há nada. A mulher pergunta o que isso quer dizer, e o contador de plantão, com cuidado, diz que quer dizer que ele não foi contado. Ela decide entender que é bom.' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       TÁBUA DA CAL
       ================================================================== */
    'lug:m2_tabua_cal': {
      txt: {
        desc: 'A Tábua da Cal é uma prancha comprida de carvalho estendida por cima de uma vala de cal viva, que fumega branca e chia quando chove, onde se julgam as acusações de bruxaria do Vale. A acusada fica de pé no meio da tábua. Antes da sentença, o padre pergunta "quem fala por ela?". Se ninguém fala, a tábua é virada.',
        clima: ['A cal da vala fumega, e o vapor sobe pela tábua como mãos.', 'O padre do tribunal limpa a alavanca de ferro presa à ponta da tábua.', 'A aldeia chega aos poucos, de pano de vinagre no rosto, e para a um braço de distância uns dos outros.'],
        sentidos: { cheiro: 'cal viva, vinagre e madeira molhada', som: 'a cal chiando e uma pergunta que ninguém responde', luz: 'branca, de vapor' },
        gente: 'O padre do tribunal, Celso Gris, de estola preta, a aldeia em volta e, às vezes, alguém de pé no meio da tábua.'
      },
      pontos: [
        { id: 'pergunta', t: 'Perguntar ao padre como se fala por alguém', txt: '"Basta dizer: eu falo", diz o padre Celso Gris. "E dizer por quê. Se a razão for boa, a tábua não vira." Ele passa a mão na alavanca. "Quase ninguém diz. Quem fala por bruxa vira suspeito de bruxa. A aldeia sabe." Ele parece triste com isso, e não larga a alavanca.' },
        { id: 'tabua', t: 'Andar até o meio da tábua, só para sentir', teste: { atr: 'des', cd: 13 }, uma: 1,
          ok: { txt: 'A tábua cede um palmo no meio, e o vapor da cal sobe pelos seus tornozelos, quente como um forno aberto. Você chega ao meio, olha a aldeia e o padre de lá, e entende por que as acusadas não choram: não dá tempo. Volta devagar, e a aldeia inteira respira junto com você.', fx: [{ xp: 30 }] },
          falha: { txt: 'A tábua balança, e o seu pé escorrega na madeira molhada de vapor. Você se segura com as mãos, e a cal lá embaixo morde os dedos.', fx: [{ dano: '1d6', t: 'acido' }] } },
        { id: 'falar', t: 'Ficar para o próximo julgamento e dizer "eu falo"', fx: [{ flag: 'amb_tabua_falou' }, { rep: 'povo', v: 1 }], txt: 'O próximo julgamento é de uma parteira que salvou uma mãe e perdeu outra. Quando o padre pergunta "quem fala por ela?", a sua voz sai antes de você decidir. "Eu falo." A aldeia inteira se vira. Você diz por quê. Leva muito tempo. No fim, o padre olha para a alavanca, e depois para a aldeia, e solta a alavanca. A tábua não vira. Ninguém aplaude, mas a parteira desce da tábua viva.' }
      ]
    },
    'lug:m2_tabua_cal/subsolo': {
      n: 'A Vala de Cal Viva',
      chamada: 'Descer pela beira da vala de cal',
      estrato: 'subsolo', variante: 'ossuario',
      txt: {
        desc: 'Na beira da vala, por um degrau de pedra, se chega perto da cal viva, que borbulha branca e fumega como uma panela de leite que não para de ferver. O fundo não se vê. Nas paredes de terra da vala, gravadas com unha ou com faca, estão as últimas palavras de quem caiu da tábua, e a cal, com o vapor, vai apagando as mais antigas.',
        clima: ['Uma bolha de cal estoura e cospe um respingo quente até o degrau.', 'O vapor forma, por um instante, a forma de alguém de pé.', 'Uma palavra na parede de terra desmancha e cai na cal.'],
        sentidos: { cheiro: 'cal viva e terra queimada', som: 'o borbulhar e o chiado', luz: 'branca de vapor' },
        gente: 'Ninguém. Só as palavras na parede.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'palavras', t: 'Ler as palavras gravadas na parede da vala', txt: '"Não fui." "Mãe." "Falem por mim." "A manhã vem." Esta última está mais funda que as outras, gravada com cuidado, e alguém, depois, de cima, desceu até aqui para riscar do lado, com outra mão: "Já vem."' },
        { id: 'copiar', t: 'Copiar as palavras antes que a cal apague', teste: { per: 'historia', cd: 13 }, uma: 1,
          ok: { txt: 'Você copia todas as que ainda se leem, num pedaço de papel, com o nome de quem souberem na aldeia. São quarenta e uma. O padre Celso Gris, quando você mostra, lê inteiro, devagar, e pede para guardar uma cópia.', fx: [{ xp: 40 }] },
          falha: { txt: 'O vapor embaça a vista, e quando você termina a primeira linha, a cal já levou duas palavras do lado.' } },
        { id: 'vapor', t: 'Esperar a forma no vapor aparecer de novo', teste: { sv: 'sab', cd: 14 }, uma: 1,
          ok: { txt: 'Ela aparece: uma mulher de pé, no meio da vala, como se estivesse em cima da tábua, e olha para você, e some. Você não tem medo. Ela parecia só querer ser vista.', fx: [{ xp: 30 }] },
          falha: { txt: 'A forma aparece e vem na sua direção, devagar, e você sobe o degrau de costas, sem tirar os olhos dela.', fx: [{ cond: 'amedrontado' }] } }
      ],
      encontros: [{ p: 1, g: [['srd_geleia_ocre', 1]], nv: [4, 10] }],
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       PÁTIO DOS CARREGADORES
       ================================================================== */
    'lug:m2_patio_carregadores': {
      txt: {
        desc: 'O Pátio dos Carregadores é um terreiro cercado de barracões compridos, cinzentos de cal, onde os condenados de Ferro dormem em fileiras, com argola de ferro no pescoço. Trabalham de dois em dois, presos um ao outro por uma corrente curta de tornozelo a tornozelo, levando os mortos do Vale para as Fossas numa padiola de tábuas. O par só se desacorrenta no fim do turno, aconteça o que acontecer.',
        clima: ['Um par de carregadores volta das Fossas, cinzento de cal da cabeça aos pés, sem dizer nada.', 'Um ferreiro do Império confere uma corrente de tornozelo e aperta um elo.', 'Um carregador sozinho, sentado no chão, segura a corrente vazia e olha para ela.'],
        sentidos: { cheiro: 'cal, suor e o que eles carregam', som: 'correntes arrastando e uma tosse branca', luz: 'cinza, de cal no ar' },
        gente: 'Condenados de Ferro carregadores, guardas e o ferreiro das correntes.'
      },
      pontos: [
        { id: 'par', t: 'Perguntar a um carregador pelo par dele', txt: 'O par dele morreu de manhã, na metade do turno, e ele carregou a padiola das Fossas até aqui com o morto preso ao tornozelo, porque o par só se desacorrenta no fim do turno. Agora está sentado no chão, esperando o ferreiro, com a corrente vazia na mão. "Ele andava mais devagar que eu", diz. "Eu sempre esperava."' },
        { id: 'carregar', t: 'Oferecer-se para levar uma padiola com um carregador cansado', teste: { atr: 'for', cd: 13 }, uma: 1,
          ok: { txt: 'Você pega a ponta da padiola, e o carregador, pela primeira vez no dia, anda com as costas retas. Ninguém acorrenta você: estrangeiro não tem argola. Na beira das Fossas, ele vira a padiola com cuidado, e vocês voltam juntos, e ele conta a você o nome do morto, porque alguém tinha de saber.', fx: [{ xp: 30 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'A padiola pesa mais do que parece, e você escorrega na lama de cal. O carregador segura sozinho, sem uma palavra, e espera você levantar, como esperava o par dele.' } },
        { id: 'ferreiro', t: 'Pedir ao ferreiro das correntes que solte um par antes do fim do turno', txt: 'O ferreiro olha a corrente, olha o sol, olha você. "Fim de turno é fim de turno", diz. Mas, ao passar pelo carregador sentado com a corrente vazia, ele se abaixa e solta o elo do tornozelo dele, sem pressa, meia hora antes da hora, e anota no livro a hora certa.' }
      ]
    },
    'lug:m2_patio_carregadores/interior': {
      n: 'O Barracão das Fileiras',
      chamada: 'Entrar no barracão dos carregadores',
      estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'Dentro do barracão, os carregadores dormem em fileiras de esteiras, de dois em dois, com os pares lado a lado mesmo quando não estão acorrentados, por costume. As paredes são cinzentas de cal, e cada par riscou na parede, acima das esteiras, uma marca: um desenho, uma letra, uma conta de dias. Há uma panela de papa no meio e um balde de vinagre na porta.',
        clima: ['Um carregador acorda gritando, e o par dele segura o braço dele sem acordar de todo.', 'Alguém risca mais um dia na parede, com um prego.', 'A papa borbulha, e ninguém tem pressa de comer.'],
        sentidos: { cheiro: 'cal, papa e suor', som: 'roncos, correntes e uma reza curta', luz: 'uma lamparina de sebo no meio' },
        gente: 'Os carregadores de folga e os pares deles.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'marcas', t: 'Olhar as marcas dos pares na parede', txt: 'Um barco, para um par de pescadores. Uma casa, com três janelas. Um sol. Uma conta de dias, em grupos de cinco, que acaba de repente no meio de um grupo. E, numa parede do canto, dois gravetos riscados, amarrados com um risco, que alguém tentou apagar com cal e não conseguiu.' },
        { id: 'papa', t: 'Dividir a papa com os carregadores', fx: [{ cura: '1d4', em: 'todos' }, { rep: 'povo', v: 1 }], uma: 1, txt: 'A papa é rala e quente, e os carregadores comem devagar, dividindo a colher com o par. Ninguém pergunta quem são vocês. No fim, um deles diz que vocês comeram como gente de dois, e isso, aqui, é o maior elogio.' },
        { id: 'reza', t: 'Ouvir a reza curta de antes de dormir', txt: 'É a reza sem dono de fim de dia, que pede que a noite passe e que ninguém venha cobrar antes do sol. Os carregadores acrescentam um pedaço que não existe em Durnhal: "e que o meu par acorde comigo." Dito pelos dois, um para o outro, baixinho.' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       JAULA DA QUARENTENA
       ================================================================== */
    'lug:m2_jaula': {
      txt: {
        desc: 'A Jaula da Quarentena é um curral de estacas grossas, com teto de lona e chão de palha, ao lado da estrada que desce da Estacada, onde os recém-chegados esperam quarenta dias com o nome na lista do escrivão. Cada nome tem riscos ao lado, um por dia. Quarenta riscos e a pessoa sai; uma tosse, e os riscos são apagados.',
        clima: ['Alguém tosse, e trinta pessoas olham para ele ao mesmo tempo.', 'O escrivão passa a comida para dentro na ponta de uma vara comprida.', 'Uma mulher conta os riscos do próprio nome em voz alta, como uma reza.'],
        sentidos: { cheiro: 'palha velha, vinagre e medo', som: 'contagens em voz baixa e tosses abafadas', luz: 'a da lona, cinzenta' },
        gente: 'Os que esperam, o Escrivão Lucílio Quarentão, de luvas e pano no rosto, e os soldados da estrada.'
      },
      pontos: [
        { id: 'lista', t: 'Ler a lista pregada na porta da Jaula', txt: 'Trinta e um nomes. O que tem mais riscos tem trinta e oito. O que tem menos tem dois, e os riscos de antes estão apagados com o polegar, e dá para ver que eram vinte e nove. Embaixo da lista, a lápis, o escrivão escreveu: "tossir para dentro não conta. Tossir para fora conta."' },
        { id: 'segurar', t: 'Ensinar a um preso como segurar a tosse', teste: { per: 'medicina', cd: 13 }, uma: 1,
          ok: { txt: 'Água morna com mel, respirar pelo nariz, engolir quando coçar, nunca rir. O preso escuta como quem escuta a lei. Amanhã ele vai ter trinta e nove riscos, ou dois. Mas hoje ele aprendeu alguma coisa para fazer com o medo.', fx: [{ xp: 25 }] },
          falha: { txt: 'Você explica, e o preso ri de nervoso, e o riso vira tosse, e o escrivão, lá da porta, apaga os riscos dele com o polegar, devagar.' } },
        { id: 'escrivao', t: 'Perguntar ao escrivão se ele já apagou riscos que não devia', txt: 'Lucílio Quarentão demora a responder. "Uma vez não apaguei", diz. "Um velho tossiu no trigésimo nono dia. Eu fingi que foi o vento." Ele passa a comida na ponta da vara. "Saiu no quadragésimo. Morreu no quinquagésimo, em casa, e a casa inteira junto." Ele não olha para vocês. "Desde então eu apago."' }
      ]
    },
    'lug:m2_jaula/ceu': {
      n: 'Quarenta Céus',
      chamada: 'Olhar o céu pelo rasgo da lona',
      estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Pelo rasgo da lona da Jaula se vê um pedaço de céu do tamanho de uma porta, e os presos contam os dias por ele: quarenta céus, um por risco. Há quem saiba descrever cada um dos trinta e oito que viu. O céu do Vale é baixo e verde-cinza, e quase nunca tem estrela, mas os presos dizem que, nas noites boas, aparece uma, sempre no mesmo lugar do rasgo.',
        clima: ['Uma nuvem passa pelo rasgo, e todos os presos olham para cima ao mesmo tempo.', 'A estrela do rasgo aparece, fraca, e uma velha bate palmas sem barulho.', 'Chove pelo rasgo, e os presos se revezam para molhar o rosto.'],
        sentidos: { cheiro: 'chuva e lona', som: 'contagem e chuva', luz: 'um retângulo de céu' },
        gente: 'Os presos, deitados na palha de barriga para cima.'
      },
      substitui: ['pontos'],
      pontos: [
        { id: 'estrela', t: 'Esperar a estrela do rasgo aparecer', txt: 'Ela aparece tarde, fraca, no canto do rasgo, e os presos sussurram ao mesmo tempo: "lá está." Uma velha diz que é a estrela dela, que aparece desde o primeiro dia, e que no dia em que ela não aparecer, ela vai saber que tossiu sem perceber. Hoje apareceu.' },
        { id: 'contar', t: 'Pedir a um preso que conte os céus que viu', teste: { per: 'persuasao', cd: 12 }, uma: 1,
          ok: { txt: 'Ele conta trinta e oito céus, um por um, sem errar a ordem: o da chuva fina, o das gaivotas perdidas, o do raio sem barulho, o da lua torta. Quando termina, vocês sabem mais do céu do Vale do que qualquer pessoa livre. Ele pede que vocês lembrem, caso ele não chegue ao quadragésimo.', fx: [{ xp: 30 }] },
          falha: { txt: 'Ele começa a contar, tosse, e para. Ninguém apaga os riscos dele, porque o escrivão está longe. Mas ele para de contar os céus, e fica olhando o rasgo calado.' } }
      ],
      musica: 'ceu', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       ACAMPAMENTO DO CORDÃO
       ================================================================== */
    'lug:m2_cordao': {
      txt: {
        desc: 'O Acampamento do Cordão é uma fileira de barracas de lona encostadas do lado de fora das estacas, com fogueiras de vigia de légua em légua. Os soldados de Ferro bebem de pano no rosto e o levantam a cada gole. Cheira a vinagre, a fumaça e a medo bem disciplinado.',
        clima: ['Um soldado levanta o pano, bebe e baixa o pano, num movimento só, como quem saca uma espada.', 'Uma fogueira de vigia apaga ao longe, e um corneteiro toca até alguém acender de novo.', 'Do outro lado das estacas, uma voz canta uma canção que os soldados conhecem.'],
        sentidos: { cheiro: 'vinagre, fumaça e couro molhado', som: 'cornetas, conversa baixa e a voz do outro lado', luz: 'as fogueiras de vigia, em fila, até sumir' },
        gente: 'Soldados de Ferro de pano no rosto, o Tenente Dâmaso Coutinho e, do outro lado das estacas, os que estão dentro.'
      },
      pontos: [
        { id: 'aniversario', t: 'Perguntar pela noite em que o cordão faz aniversário', txt: 'Uma vez por ano, na noite em que as estacas foram cravadas, os soldados do lado de fora e os doentes do lado de dentro ficam acordados juntos, olhando uns para os outros por cima das pontas. Ninguém manda. Ninguém proíbe. Um soldado velho diz que nessa noite ele vê, do outro lado, o rosto da irmã, e que ela acena, e que ele não sabe se é ela.' },
        { id: 'pano', t: 'Beber com os soldados, de pano no rosto', se: { ouro: 0.2 }, mostrar: 'Uma rodada de vinagre de marcha custa 2 pp', fx: [{ ouro: -0.2 }], txt: 'Vinagre de marcha, água com vinagre e um pouco de aguardente, bebido levantando o pano a cada gole. Os soldados riem quando você derrama o primeiro gole no pano. "Todo mundo derrama na primeira semana", diz um. "Na segunda, o pano já é seu rosto."' },
        { id: 'voz', t: 'Responder à canção que vem do outro lado das estacas', teste: { per: 'atuacao', cd: 13 }, uma: 1,
          ok: { txt: 'Você canta o segundo verso, e do outro lado a voz para, surpresa, e depois canta o terceiro. Os soldados param de beber. Por uma canção inteira, os dois lados do cordão cantam juntos, e no fim ninguém diz nada, e um soldado jovem tira o pano do rosto para enxugar os olhos, e não põe de volta tão cedo.', fx: [{ xp: 35 }, { rep: 'povo', v: 1 }] },
          falha: { txt: 'Você erra a letra, e do outro lado a voz ri, e para de cantar. Os soldados também riem, de alívio.' } }
      ]
    },
    'lug:m2_cordao/alto': {
      n: 'A Fogueira de Vigia',
      chamada: 'Subir à torre da fogueira de vigia',
      estrato: 'alto', variante: 'torre',
      txt: {
        desc: 'De légua em légua, ao longo do cordão, uma torre de madeira segura uma fogueira de vigia que não pode apagar. Do alto da torre mais perto do acampamento se vê a fila das fogueiras indo embora nos dois sentidos, em volta do Vale inteiro, como um colar de brasas. O vigia de turno alimenta o fogo e conta as fogueiras vizinhas a cada hora.',
        clima: ['Uma fogueira distante pisca, e o vigia prende a respiração até ela firmar.', 'O vento joga fagulhas para dentro do Vale, por cima das estacas.', 'Do alto se ouve, de dentro do Vale, o barulho de tachos fervendo em muitas aldeias ao mesmo tempo.'],
        sentidos: { cheiro: 'lenha e vento', som: 'o fogo e o vento', luz: 'a fogueira, e a fila das outras, até o fim do mundo' },
        gente: 'O vigia de turno, que não pode dormir enquanto o fogo vizinho estiver aceso.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'colar', t: 'Contar as fogueiras do cordão', txt: 'Você conta até onde os olhos alcançam: trinta e duas, nos dois sentidos, e depois só um brilho vermelho na névoa. O vigia diz que são cento e oito em volta do Vale inteiro, e que de vez em quando uma apaga, e o soldado daquela torre sobe à forca, e a fogueira é acesa de novo por outro. "Nunca apagaram duas na mesma noite", diz. "Ainda."' },
        { id: 'lenha', t: 'Ajudar o vigia a alimentar o fogo a noite inteira', teste: { sv: 'con', cd: 13 }, uma: 1,
          ok: { txt: 'Lenha, vento, frio e sono, a noite inteira. Vocês revezam com o vigia, e ele dorme duas horas, as primeiras da semana. De manhã, ele divide com vocês o pão da ração e diz que, se um dia estiverem do lado de dentro, ele acende a fogueira mais alta para vocês verem.', fx: [{ xp: 40 }] },
          falha: { txt: 'O sono ganha, e a fogueira baixa, e o vigia acorda gritando e sopra até ela subir. Ninguém viu. Mas ele não fala mais com vocês até o fim do turno.' } }
      ],
      musica: 'alto', luz: 'penumbra', perigo: 0
    },
    'lug:m2_cordao/interior': {
      n: 'A Barraca do Vinagre',
      chamada: 'Entrar na barraca do vinagre',
      estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A Barraca do Vinagre é a maior do acampamento, com um balcão de tábuas sobre dois barris e bancos de caixote, e serve vinagre de marcha, aguardente e uma sopa de feijão que os soldados juram que cura a febre, porque nenhum deles pegou. Os panos do rosto ficam pendurados em pregos na entrada, e só aqui dentro os soldados se olham de cara limpa.',
        clima: ['Um soldado pendura o pano no prego e passa a mão no rosto como quem tira uma máscara de ferro.', 'Alguém aposta quantos dias faltam para o próximo aniversário do cordão.', 'O dono da barraca serve sopa a um soldado jovem de olho roxo, sem cobrar.'],
        gente: 'Soldados de folga de cara limpa, um corneteiro desafinado e o dono, um veterano sem uma orelha.'
      },
      pontos: [
        { id: 'comer', t: 'Comer a sopa de feijão que cura a febre', se: { ouro: 0.2 }, mostrar: 'A sopa custa 2 pp', fx: [{ ouro: -0.2 }, { cura: '1d6' }], txt: 'É uma sopa de feijão com toucinho e muito alho, quente como castigo. Não cura febre nenhuma, e todos sabem. Mas o dono serve com tanta convicção, e os soldados comem com tanta fé, que por uma tigela você também acredita.' },
        { id: 'veterano', t: 'Perguntar ao dono como perdeu a orelha', txt: '"Na Planície", diz ele. "Um elfo de oitenta anos com cara de quinze. Cortou a orelha e foi embora, como quem colhe uma maçã." Ele serve mais aguardente. "Depois disso eu vim para o cordão. Aqui ninguém corta nada. Aqui a gente só espera." E, mais baixo: "Às vezes eu acho que a Planície era melhor."' }
      ]
    }
  });
})();
