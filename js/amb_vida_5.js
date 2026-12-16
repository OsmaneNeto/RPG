/* Crônicas de Vaelmor — AMBIENTES AUTORAIS DO REINO DA VIDA, parte 5: estratos que completam o resto.
   Os canais e os galhos de Coração-de-Seiva, alguns céus e os túneis velhos da Trincheira.
   Regra de camada: este arquivo só chama AMB.registrarMuitos. Flags escritas daqui começam com amb_. */
'use strict';

AMB.registrarMuitos({
  /* ---------- Coração-de-Seiva: o que falta dos bairros ---------- */
  'lug:coracao_seiva/b:cortico/subsolo': {
    n: 'As Calhas Douradas',
    chamada: 'Descer às calhas debaixo das Raízes',
    variante: 'esgoto',
    txt: {
      desc: 'Debaixo do bairro dos criados, a seiva que sobra dos canais da capital escorre por calhas de madeira viva até os tanques das caldeiras do leste. É o esgoto mais bonito do mundo: um rio raso, dourado, morno, que cheira a pão. E é o mais vigiado. Os criados que passam por aqui com baldes não olham para a seiva, porque quem olha demais acaba lambendo, e quem lambe acaba nas listas.',
      clima: ['Um fio dourado transborda de uma calha e pinga na nuca de um criado, que não se mexe.', 'Lá no fundo do túnel, uma lanterna verde que não se mexe.', 'Um rato lambe a borda da calha e anda mais depressa depois.'],
      sentidos: { cheiro: 'pão quente, tão forte que embrulha o estômago', som: 'seiva escorrendo e passos curvados', luz: 'dourada, da própria seiva' },
      gente: 'Criados com baldes, um vigia élfico que mora numa lanterna verde no fundo do túnel e ratos gordos, felizes e eternos.'
    },
    pontos: [
      { id: 'lanterna', t: 'Desviar da lanterna verde que não se mexe', desc: 'No fundo do túnel das calhas há uma lanterna verde que não se mexe. Os criados dizem que quem passa perto dela fica preso nas raízes.', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Vocês veem o que os criados veem: em volta da lanterna, as raízes da parede estão tortas, mexidas, prontas para fechar, como dedos meio abertos. Vocês passam pelo outro lado, rente à calha, e as raízes ficam esperando outra pessoa.', fx: [{ xp: 25 }] }, falha: { txt: 'Uma raiz se fecha no tornozelo de alguém e aperta, devagar, até que os outros a cortem. A lanterna verde não se mexe.', fx: [{ dano: '1d6', t: 'cont' }] } },
      { id: 'ratos', t: 'Seguir os ratos gordos das calhas', txt: 'Os ratos das calhas lambem a seiva há gerações e não envelhecem. Vocês seguem um até o ninho, atrás de uma raiz solta, e no ninho, entre pelos e restos de pão, há uma colher de prata élfica, um anel e um bilhete de isenção, com o selo dourado, em branco.', fx: [{ ouro: 6 }] },
      { id: 'balde', t: 'Encher um balde de seiva das calhas', desc: 'É o crime mais caro de Aelvarin. Na Bodega da Seiva Roubada, um balde destes vale um ano.', teste: { per: 'furtividade', cd: 16 }, ok: { txt: 'O balde se enche de ouro morno, e vocês saem pelas Raízes de Baixo com ele coberto por um pano, entre criados que fingem não ver. Um deles, ao passar, molha o dedo no balde e lambe, e chora, e segue.', fx: [{ item: 'pocao', q: 2 }, { trevas: 1 }, { rep: 'vida', v: -1 }] }, falha: { txt: 'A lanterna verde se mexe pela primeira vez. Vocês largam o balde e correm, e a seiva derramada escorre de volta para a calha, sozinha.', fx: [{ rep: 'vida', v: -2 }] }, uma: 1 }
    ],
    encontros: [{ p: 2, g: [['srd_rato_gigante', 4]] }, { p: 1, g: [['guardiao_seiva', 1]], nv: [4, 10], se: { semFlag: 'imp_vida_morto' } }],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 1
  },
  'lug:coracao_seiva/b:execucao/alto': {
    n: 'O Galho dos Pulsos',
    chamada: 'Subir ao galho dos pulsos',
    variante: 'muralha',
    txt: {
      desc: 'Sobre o Terreiro do Espinho, um galho baixo e grosso, do comprimento de uma rua, onde se amarram as cordas dos pendurados pelos pulsos. Por cima dele há um caminho estreito, de casca gasta, por onde o pregoeiro anda para ler as sentenças em voz alta, de cima, para que todos ouçam. Daqui, o terreiro é um prato, e a fila, uma linha de nucas.',
      clima: ['Uma corda vazia balança, e o galho range.', 'O pregoeiro limpa a garganta antes de começar.'],
      sentidos: { cheiro: 'casca e corda nova', som: 'o vento nas cordas', luz: 'clara, de cima' },
      gente: 'O pregoeiro, um humano de voz bonita e cabelo branco, que lê as sentenças com a voz de quem canta em casamento.'
    },
    pontos: [
      { id: 'pregoeiro', t: 'Perguntar ao pregoeiro se ele escolhe as palavras', txt: 'Ele ri, um riso de quem não ri há muito tempo. Diz que não escolhe as palavras, só o tom, e que escolhe sempre o mais bonito, para que pelo menos isso a fila leve para casa. Diz que é o único ofício da cidade que um humano pode fazer melhor que um elfo, e que por isso o deixam fazer.' },
      { id: 'cordas', t: 'Encurtar as cordas do galho, de noite', desc: 'As cordas do galho são amarradas no comprimento certo para que os pés do pendurado não toquem o chão. Um palmo a menos faz os pés tocarem.', teste: { per: 'prestidigitacao', cd: 15 }, ok: { txt: 'Vocês desfazem e refazem os nós, um palmo mais compridos, todos. Na próxima sentença, os pés do pendurado vão tocar o chão, e ele vai poder apoiar o peso, e vai durar o dia inteiro com as mãos. Ninguém vai notar, porque ninguém olha os pés.', fx: [{ xp: 30 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Um nó não desfaz, e o galho range alto. Lá embaixo, um Mordomo levanta a cabeça.', fx: [{ rep: 'vida', v: -1 }] }, uma: 1 }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:coracao_seiva/b:nobre/alto': {
    n: 'As Janelas que Respiram',
    chamada: 'Subir às janelas das casas altas',
    variante: 'telhado',
    txt: {
      desc: 'Por fora das Copas Altas, a casca do tronco é coberta de janelas que se abrem e se fecham sozinhas, como poros, respirando o ar da copa para dentro das casas. Andar por fora, entre elas, é andar sobre uma pele viva. De cada janela que abre sai um sopro: música, perfume, risos, e de uma ou outra, muito alto, uma batida funda que não é de música.',
      clima: ['Uma janela abre e solta um sopro de flor e de vinho.', 'Uma janela se fecha na hora em que alguém espiava.'],
      sentidos: { cheiro: 'flor, vinho e seiva, cada janela uma coisa', som: 'as casas respirando', luz: 'dourada, refletida na casca' },
      gente: 'Ninguém anda por fora. Só os jardineiros de casca, humanos, que podam as janelas quando elas crescem demais.'
    },
    pontos: [
      { id: 'espiar', t: 'Espiar por uma janela que respira', desc: 'As janelas das casas altas abrem e fecham sozinhas. Quem espia na hora errada fica com o rosto preso.', teste: { per: 'furtividade', cd: 14 }, ok: { txt: 'Lá dentro, um banquete pequeno: seis elfos, uma mesa, uma jarra de seiva com o selo do mastodonte e, num canto, um criado de vinte anos dormindo de pé. Um dos elfos levanta a taça e diz, rindo, que a safra deste ano está fraca, e que é preciso dobrar a lista. Os outros riem também.', fx: [{ xp: 25 }] }, falha: { txt: 'A janela se fecha na ponta do nariz de quem espiava e só abre de novo uma hora depois.', fx: [{ dano: '1d4', t: 'cont' }] }, uma: 1 },
      { id: 'batida', t: 'Seguir a janela de onde sai a batida funda', txt: 'Bem no alto, onde as Copas Altas encostam no tronco principal, uma janela maior que as outras abre e fecha no ritmo da árvore, e de dentro dela sai, a cada abertura, uma batida, e um calor, e um cheiro de raiz e de seiva tão forte que dá tontura. É a janela do cerne. Ninguém poda essa.' },
      { id: 'jardineiro', t: 'Ajudar um jardineiro de casca a podar uma janela', txt: 'A tesoura é grande e a janela, que cresceu demais, geme quando é cortada. O jardineiro pede desculpas a ela, baixinho, a cada corte. Diz que as janelas lembram de quem as podou, e que com ele elas são gentis.' }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },
  'lug:coracao_seiva/b:mercado/subsolo': {
    n: 'A Cisterna das Sobras',
    chamada: 'Descer à cisterna debaixo do mercado',
    variante: 'cisterna',
    txt: {
      desc: 'Debaixo das plataformas do Mercado das Seivas, uma cisterna de raiz recolhe tudo o que cai das bancas: fruta que não apodrece e por isso nunca some, frascos quebrados, fios de seda, moedas. A água é clara e cheia de frutas perfeitas boiando, acumuladas por séculos, todas iguais, todas intactas, como num sonho que não acaba.',
      clima: ['Uma fruta perfeita cai do alto e se junta às outras, sem afundar.', 'Uma moeda brilha no fundo, entre frutas.'],
      sentidos: { cheiro: 'nada, nenhum cheiro, e isso incomoda', som: 'água parada e o mercado em cima', luz: 'que vem pelas frestas das plataformas' },
      gente: 'Às vezes um criado que desce para pescar moedas com uma vara, antes que um Mordomo desça para pescar o criado.'
    },
    pontos: [
      { id: 'moedas', t: 'Pescar moedas entre as frutas', desc: 'No fundo da cisterna há moedas de séculos de mercado, caídas das bancas, entre frutas que não apodrecem.', teste: { per: 'prestidigitacao', cd: 13 }, ok: { txt: 'A vara de criado sobe com folhas douradas, folhas brancas e bolotas de prata, e uma moeda de um império que não existe mais, com um rosto apagado.', fx: [{ ouro: 7 }] }, falha: { txt: 'A vara sobe com uma fruta perfeita, e outra, e outra.' } },
      { id: 'fruta', t: 'Comer uma fruta que caiu há séculos', txt: 'Ela é exatamente igual a uma fruta colhida hoje: fria, lisa, sem cheiro. Tem gosto de nada, e depois de tudo. Quem come fica a tarde inteira com a sensação de que o tempo, por um instante, parou de contar para ele, e não sabe se gostou.', fx: [{ cura: '1d6' }] }
    ],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 0
  },

  'lug:coracao_seiva/b:portao/subsolo': {
    n: 'O Depósito dos Jarros Quebrados',
    chamada: 'Descer ao depósito debaixo da Porta das Raízes',
    variante: 'porao',
    txt: {
      desc: 'Debaixo do arco de raízes da entrada, um depósito onde se juntam os jarros que racharam na estrada: cacos de barro com cera verde, etiquetas de casca, e no fundo de cada caco uma película dourada, seca, que ninguém pode raspar. A lei manda devolver os cacos ao Alambique. Os criados da porta descem aqui de noite com uma faca pequena e um pano.',
      clima: ['Um caco de jarro com a etiqueta ainda legível: Clareira do Dízimo, outono, dez anos.', 'Uma faca pequena esquecida em cima de um caco raspado.'],
      sentidos: { cheiro: 'barro, cera e um doce velho', som: 'o rodar das carroças em cima, abafado', luz: 'réstias da porta, por entre as raízes' },
      gente: 'Criados da Porta das Raízes, de noite, raspando cacos às escondidas; e um Mordomo que conta os cacos de manhã e sabe que estão mais limpos do que deviam.'
    },
    substitui: ['pontos'],
    pontos: [
      { id: 'revirar', t: 'Raspar a película dourada de um caco', desc: 'No fundo dos cacos de jarro fica uma película de seiva seca. Raspá-la é crime de seiva; os criados raspam assim mesmo.', teste: { per: 'prestidigitacao', cd: 13 }, ok: { txt: 'A película sai em lascas finas, douradas, que derretem na língua com gosto de pão de ontem. Pouco, quase nada: umas horas. Um criado que raspava ao lado diz que é por isso que eles fazem, porque umas horas, juntas, um dia, dão uma tarde inteira.', fx: [{ cura: '1d4' }, { trevas: 1 }] }, falha: { txt: 'A faca escorrega e corta a mão em vez do caco. O criado ao lado amarra o corte com o pano dele, sem dizer nada.', fx: [{ dano: '1d4', t: 'cort' }] } },
      { id: 'etiquetas', t: 'Juntar as etiquetas dos jarros quebrados', txt: 'Vocês juntam as etiquetas por aldeia. Os jarros que quebram na estrada são quase sempre das aldeias mais pobres, porque os jarros delas são de barro pior. A Clareira do Dízimo tem mais cacos que todas. E quando um jarro quebra, a lei manda colher de novo, na estação seguinte, o que se perdeu.' },
      { id: 'mordomo', t: 'Esconder os cacos raspados antes do Mordomo descer', desc: 'De manhã o Mordomo da porta conta os cacos e confere se estão limpos demais. Se estiverem, alguém paga.', teste: { per: 'furtividade', cd: 13 }, ok: { txt: 'Vocês esfregam terra nos cacos raspados até parecerem intactos e voltam a empilhá-los. O Mordomo conta, confere, anota e sobe. Os criados da porta, na hora do almoço, dividem com vocês o pão deles, sem explicar por quê.', fx: [{ xp: 20 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O Mordomo desce antes da hora. Os criados se põem na frente dos cacos, e é a eles que ele anota.', fx: [{ trevas: 1 }] }, uma: 1 }
    ],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:coracao_seiva/b:cortico/alto': {
    n: 'A Boca das Raízes',
    chamada: 'Subir até a boca das Raízes de Baixo',
    variante: 'telhado',
    txt: {
      desc: 'O bairro dos criados fica todo abaixo do chão da floresta, e o único lugar dele de onde se vê o céu é a Boca: uma fenda entre duas raízes enormes, no alto do túnel principal, por onde entra uma faixa de luz do tamanho de um braço. Os criados sobem até ela nos dias de folga, um de cada vez, e ficam ali, de rosto para cima.',
      clima: ['Um criado de cabelo branco de rosto virado para a fenda, de olhos fechados.', 'A faixa de luz anda pela parede ao longo do dia, e a fila anda com ela.'],
      sentidos: { cheiro: 'ar de fora, de repente, com cheiro de flor', som: 'a floresta lá em cima, pássaros, vento', luz: 'uma faixa de sol, uma só' },
      gente: 'Uma fila de criados esperando a vez de ficar debaixo da fenda, em silêncio, sem empurrar.'
    },
    pontos: [
      { id: 'vez', t: 'Entrar na fila e esperar a vez na fenda', txt: 'A fila anda devagar. Cada um fica debaixo da luz o tempo de cem respirações, contadas em voz baixa pelo da frente. Quando chega a vez de vocês, a criada de trás conta as cem respirações com cuidado, e não deixa ninguém apressar. Lá em cima, um galho se mexe, e a luz pisca, e todo mundo prende o ar.' },
      { id: 'longe', t: 'Ceder a vez a quem está há mais tempo sem subir', desc: 'Na fila da Boca, há quem não sobe há meses, porque o Mordomo não deu folga.', teste: { per: 'intuicao', cd: 12 }, ok: { txt: 'Vocês acham um varredor de pontes que não via a luz desde a colheita. Cedem a vez. Ele fica debaixo da fenda as cem respirações, e depois mais cem, porque a fila inteira decide, sem dizer nada, não contar.', fx: [{ xp: 20 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Todos estão há tempo demais, e ninguém aceita a vez de um estrangeiro. Dizem que a vez é de quem é da raiz.' }, uma: 1 },
      { id: 'alargar', t: 'Alargar a fenda com as mãos', desc: 'A fenda da Boca é só uma raiz que não fechou. Alargá-la é ferir a árvore da capital.', teste: { per: 'atletismo', cd: 16 }, ok: { txt: 'A raiz cede um palmo, com um gemido longo, e a faixa de luz fica do tamanho de dois braços. Na fila, ninguém aplaude, porque aplauso faz barulho. Mas uma velha de vinte e cinco anos toca o ombro de vocês, e é a mesma coisa. Amanhã a raiz vai ter crescido de volta um pouco.', fx: [{ xp: 30 }, { rep: 'vida', v: -1 }] }, falha: { txt: 'A raiz não cede, e lá em cima, na floresta, alguém pisa forte na fenda, e a luz some por um momento.' }, uma: 1 }
    ],
    musica: 'alto',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:coracao_seiva/b:mercado/alto': {
    n: 'A Plataforma do Leiloeiro',
    chamada: 'Subir à plataforma mais alta do mercado',
    variante: 'telhado',
    txt: {
      desc: 'A plataforma mais alta do Mercado das Seivas é de onde o leiloeiro élfico vende as jarras grandes, as de dez anos, para as casas das Copas Altas, uma vez por lua. O resto do tempo ela fica vazia, varrida, com uma balança de cristal no meio, e dali se vê o mercado inteiro em degraus, como uma escadaria de gente comprando.',
      clima: ['A balança de cristal vazia, equilibrada, brilhando.', 'Lá embaixo, um criado conta moedas de dias.'],
      sentidos: { cheiro: 'fruta madura demais, de baixo', som: 'o regateio do mercado, subindo como zumbido', luz: 'dourada, aberta' },
      gente: 'Nos dias de leilão, senhores de galho e Mordomos com listas; nos outros, um varredor e os pombos.'
    },
    pontos: [
      { id: 'balanca', t: 'Pôr alguma coisa na balança de cristal', desc: 'A balança do leiloeiro pesa jarras de anos. Os varredores dizem que ela pesa qualquer coisa em anos.', teste: { per: 'arcanismo', cd: 14 }, ok: { txt: 'Vocês põem uma moeda: nada. Uma fita: nada. A mão: o prato desce, devagar, até um ponto marcado com um número pequeno, que é quanto aquela mão ainda tem para dar, e vocês tiram a mão depressa, antes de ler direito. O varredor, que viu o número, diz que é muito, e que é melhor não contar a ninguém.', fx: [{ xp: 25 }] }, falha: { txt: 'O prato desce sozinho, sem nada em cima, e para no zero, e sobe de novo. Ninguém sabe dizer o que foi pesado.', fx: [{ cond: 'amedrontado' }] }, uma: 1 },
      { id: 'longe', t: 'Olhar o mercado de cima, como o leiloeiro', txt: 'Daqui se vê quem compra o quê: os elfos compram frutas e seda, os Mordomos compram jarras e listas, e os humanos compram dias, num dedal, e bebem ali mesmo, e voltam a trabalhar. Visto de cima, o mercado inteiro anda num sentido só: a seiva sobe, as moedas descem.' }
    ],
    musica: 'alto',
    luz: 'dia',
    perigo: 0
  },

  /* ---------- céus que faltavam ---------- */
  'lug:m2_serradores/ceu': {
    n: 'O Céu das Lonas Manchadas',
    chamada: 'Olhar o céu sobre as tendas',
    variante: 'aereo',
    txt: {
      desc: 'Sobre as Tendas dos Serradores, as lonas manchadas secam ao sol em varais compridos, e de baixo o céu parece cortado em faixas: azul, lona, azul, lona. Os feridos que podem ser levados para fora ficam deitados entre os varais, de olhos no céu, e os cirurgiões dizem que é o melhor remédio que eles têm, e o mais barato.',
      clima: ['Um varal de lonas manchadas estala ao vento.', 'Um ferido aponta uma nuvem e ri.'],
      sentidos: { cheiro: 'lona lavada e vinagre', som: 'lona batendo ao vento, e a serra, longe', luz: 'em faixas, entre os varais' }
    },
    pontos: [
      { id: 'nuvens', t: 'Deitar ao lado dos feridos e olhar as nuvens', txt: 'Um ferido de Ferro aponta uma nuvem e diz que parece uma perna. O da Seiva, ao lado, diz que todas parecem pernas, aqui. Os dois riem até doer, e a cirurgiã que passa não manda calar.', fx: [{ cura: '1d4' }] },
      { id: 'varal', t: 'Ajudar a estender as lonas lavadas', desc: 'As lonas das tendas precisam secar antes da noite, ou apodrecem. Os aprendizes não dão conta.', teste: { per: 'atletismo', cd: 11 }, ok: { txt: 'Vocês estendem as lonas antes do sol baixar. Algumas têm as manchas tão antigas que viraram desenho, e um aprendiz mostra, rindo, uma que parece um mapa da Planície inteira, com o rio e tudo.', fx: [{ xp: 10 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O vento leva uma lona para longe, voando como um pássaro manchado.' } }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_banca_orelhas/ceu': {
    n: 'O Céu das Moscas',
    chamada: 'Olhar o céu sobre a banca',
    variante: 'aereo',
    txt: {
      desc: 'Sobre a Banca das Orelhas o céu é uma nuvem baixa de moscas, zumbindo, que sobe e desce com o calor do dia, e acima dela os abutres, que esperam o pagador jogar fora as orelhas que não passaram na faca. É o único lugar da Planície onde os abutres têm hora marcada.',
      clima: ['A nuvem de moscas sobe toda de uma vez quando a balança desce.', 'Um abutre pousa no poste da tábua de preços.'],
      sentidos: { cheiro: 'sal e o que o sal não esconde', som: 'zumbido, sem parar', luz: 'manchada de moscas' }
    },
    pontos: [
      { id: 'hora', t: 'Esperar a hora dos abutres', txt: 'Ao meio-dia, o pagador sai da tenda com um balde e joga no campo as orelhas recusadas. Os abutres descem todos ao mesmo tempo, como se alguém tivesse tocado um sino. O pagador volta para a tenda sem olhar, limpando os óculos.' },
      { id: 'fumaca', t: 'Espantar as moscas com fumaça de erva', desc: 'Os mercenários da fila acendem às vezes um maço de erva seca para espantar as moscas, e o pagador reclama do cheiro.', teste: { per: 'sobrevivencia', cd: 11 }, ok: { txt: 'A fumaça de erva sobe, e a nuvem de moscas se abre como uma cortina. Por um momento, sobre a banca, o céu é azul. A fila inteira olha para cima, surpresa, como se tivesse esquecido.', fx: [{ xp: 10 }] }, falha: { txt: 'A erva estava verde e solta uma fumaça preta que faz a fila inteira tossir, e as moscas ficam.' } }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },

  /* ---------- céus que faltavam (continuação) ---------- */
  'lug:m2_alambique/ceu': {
    n: 'O Céu Adoçado',
    chamada: 'Olhar o céu sobre o Alambique',
    variante: 'aereo',
    txt: {
      desc: 'O vapor das caldeiras do Alambique sobe doce e branco e não se desfaz: forma sobre Cobre Verde uma nuvem baixa, pegajosa, que pinga de vez em quando gotas douradas sobre as estradas de jarros. Os pássaros que voam por dentro dela saem tontos, felizes, e alguns caem.',
      clima: ['Uma gota dourada cai do céu numa carroça de jarros.', 'Um pássaro sai da nuvem voando em círculos.'],
      sentidos: { cheiro: 'leite fervido e cabelo queimado, vindo de cima', som: 'pássaros cantando fora de hora', luz: 'branca, de vapor' }
    },
    pontos: [
      { id: 'gota', t: 'Aparar com a língua uma gota que cai do céu', txt: 'É doce, morna, e tem gosto de pão. Por um instante, quem provou lembra de uma tarde que não viveu, num campo, chamado por uma voz que não conhece. Depois passa. Os carroceiros de jarros, que viram, desviam o olhar.', fx: [{ cura: '1d4' }, { trevas: 1 }] },
      { id: 'passaro', t: 'Recolher um pássaro que caiu tonto da nuvem', desc: 'Os pássaros que atravessam a nuvem do Alambique caem tontos nas estradas. Os carroceiros pisam neles sem querer.', teste: { per: 'adestrar', cd: 11 }, ok: { txt: 'Vocês põem o pássaro numa sombra, com água de chuva, e esperam. Ele acorda, bebe, e canta uma vez com voz de gente um nome, e voa para o oeste, longe do vapor.', fx: [{ xp: 15 }] }, falha: { txt: 'O pássaro acorda nervoso e bica, e voa de volta para dentro da nuvem.' } }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_sedaria/ceu': {
    n: 'O Céu de Seda',
    chamada: 'Olhar o céu sobre a Sedaria',
    variante: 'aereo',
    txt: {
      desc: 'Nas manhãs sem vento, o céu sobre a encosta embrulhada se enche de fios: aranhas pequenas, do tamanho de uma mão, soltam fios de seda e sobem com eles, voando, centenas, brilhando ao sol como faíscas de geada. Algumas vão longe. Os fiadores dizem que é assim que nascem as Sedarias novas.',
      clima: ['Um fio de seda passa no ar, com uma aranha na ponta, subindo.', 'O sol ilumina mil fios de uma vez.'],
      sentidos: { cheiro: 'mofo, de longe', som: 'nenhum; os fios voam em silêncio', luz: 'faiscante, de seda ao sol' }
    },
    pontos: [
      { id: 'fios', t: 'Ficar parado e deixar os fios passarem', txt: 'Eles passam pelo rosto, leves, mornos, e grudam no cabelo e na roupa. Em pouco tempo vocês estão cobertos de seda fina como teia de orvalho, brilhando. Um fiador lá embaixo olha e ri, e diz que vocês estão vestidos como a corte.' },
      { id: 'seguir', t: 'Seguir com os olhos uma aranha que vai longe', desc: 'Algumas aranhas pequenas sobem tão alto nos fios de seda que somem no céu.', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Uma delas sobe, sobe, e o vento alto a leva para o oeste, por cima da floresta, para o lado das Clareiras. Os fiadores dizem que onde ela descer, daqui a uma geração, vai haver uma encosta embrulhada, e humanos endividados, e cordas.', fx: [{ xp: 15 }] }, falha: { txt: 'Fios demais, e o sol nos olhos.' } }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_pouso_cacadores/ceu': {
    n: 'O Céu das Corujas',
    chamada: 'Olhar o céu do Pouso',
    variante: 'aereo',
    txt: {
      desc: 'À noite, o céu sobre o Pouso dos Caçadores é das corujas brancas: elas saem do pavilhão uma a uma e se espalham em círculo, sem bater asa, sem barulho, cada uma com uma tira de pano no pé. Contra as estrelas, parecem estrelas que andam. Os fugitivos da floresta aprendem cedo a olhar para cima.',
      clima: ['Uma estrela se mexe, e não é estrela.', 'Lá longe, um berrante de caçador, e outro.'],
      sentidos: { cheiro: 'noite fria', som: 'silêncio de asa', luz: 'estrelas, algumas vivas' }
    },
    pontos: [
      { id: 'contar', t: 'Contar as corujas que saem', txt: 'Vinte e duas. Elas se espalham em todas as direções, e cada uma leva o cheiro de alguém. Uma delas, a última, não vai longe: dá uma volta larga e pousa no galho mais alto do Pouso, olhando para baixo, para vocês.' },
      { id: 'enganar', t: 'Esfregar a roupa em folha de pinheiro para o cheiro mudar', desc: 'As corujas do Pouso seguem cheiros. Os fugitivos dizem que folha de pinheiro esmagada engana.', teste: { per: 'sobrevivencia', cd: 13 }, ok: { txt: 'Vocês esfregam pinheiro na roupa, nas mãos, no cabelo, até cheirarem a mato. A coruja do galho mais alto vira a cabeça para o outro lado, desinteressada. Vocês passam a noite sem ninguém olhando.', fx: [{ xp: 20 }] }, falha: { txt: 'A coruja continua olhando, e de manhã um caçador élfico sabe exatamente onde vocês dormiram.' } }
    ],
    musica: 'ceu',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_tregua/ceu': {
    n: 'O Céu do Dia Sem Guerra',
    chamada: 'Olhar o céu sobre o mosteiro',
    variante: 'mitico',
    txt: {
      desc: 'Os monges da Trégua dizem que no dia da trégua o céu da Planície fica limpo, sem fumaça nenhuma, porque nenhum dos dois lados acende fogueira de guerra, e que é o único dia do ano em que se veem as estrelas inteiras do Campo do Dever. Nos outros dias, o céu do mosteiro é branco de cal levantada pelo vento.',
      clima: ['Pó de cal no ar, branco, como neve fina.', 'Uma estrela só, por entre a fumaça, sobre o mosteiro.'],
      sentidos: { cheiro: 'cal e fumaça longe', som: 'o vento no sino branco', luz: 'branca, de cal' }
    },
    pontos: [
      { id: 'estrelas', t: 'Pedir ao monge mais velho que conte as estrelas da trégua', txt: 'Ele fecha os olhos e conta de memória: a Roda de Oito Raios, o Laço de Dharu, a Leoa da Mãe Rubra, que dorme deitada no horizonte, e uma estrela solta, branca, que ninguém sabe o nome. Diz que no ano em que a trégua falhar, a Leoa vai acordar no céu antes de acordar no chão.' },
      { id: 'pedir', t: 'Rezar para que a trégua deste ano não falhe', desc: 'Os monges rezam todo dia para que a trégua aguente mais um ano. Este ano, dizem, ela está frágil.', teste: { per: 'religiao', cd: 13 }, ok: { txt: 'Vocês rezam em nome de Dharu, o do dever, e de Rudhira, a Mãe Rubra, para que ela continue dormindo. O monge reza junto, e no fim aperta a mão de vocês e diz que é bom ter quem reze sem ser monge, porque os deuses estão cansados de ouvir a mesma voz.', fx: [{ xp: 15 }, { cond: 'abencoado' }] }, falha: { txt: 'A reza sai pela metade, e o vento leva a outra metade para o lado da linha.' } }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_forte_trocado/ceu': {
    n: 'O Céu das Duzentas Bandeiras',
    chamada: 'Olhar o céu sobre o forte',
    variante: 'aereo',
    txt: {
      desc: 'Sobre o Forte Trocado, o mastro da bandeira se recorta contra o céu, e a guarnição diz que o céu muda de cor junto com a bandeira: mais cinza quando é de Ferro, mais verde quando é da Seiva. Não muda. Mas todo mundo olha para cima quando trocam, para conferir.',
      clima: ['A bandeira do mastro é baixada, e outra sobe.', 'Um corvo pousa no mastro e fica, qualquer que seja a bandeira.'],
      sentidos: { cheiro: 'vento de colina', som: 'a corda do mastro batendo', luz: 'cinzenta, ou verde, depende de quem olha' }
    },
    pontos: [
      { id: 'cor', t: 'Conferir se o céu muda de cor com a bandeira', txt: 'A bandeira troca, e vocês olham, e o céu fica igual, cinza-esverdeado, de colina. Ao lado de vocês, um sentinela vivo jura que ficou mais verde. Um morto de ronda, do outro lado, não olha para cima.' },
      { id: 'corvo', t: 'Espantar o corvo do mastro', desc: 'O corvo do mastro do Forte Trocado está lá desde antes da primeira troca de bandeira, dizem os soldados.', teste: { per: 'atletismo', cd: 12 }, ok: { txt: 'A pedra passa raspando, e o corvo voa, dá uma volta e pousa de novo, no mesmo lugar, e olha para vocês com desprezo. Os soldados riem. Dizem que é o único dono de verdade do forte.', fx: [{ xp: 10 }] }, falha: { txt: 'A pedra sobe e desce no pátio, quase na cabeça da capitã.', fx: [{ rep: 'povo', v: -1 }] } }
    ],
    musica: 'ceu',
    luz: 'dia',
    perigo: 0
  },
  'lug:m2_ninho_orfaos/ceu': {
    n: 'As Estrelas com Nome de Gente',
    chamada: 'Olhar o céu do Ninho',
    variante: 'mitico',
    txt: {
      desc: 'Os do Ninho não usam os nomes das estrelas que os adultos usam. Deram às estrelas os nomes de quem mora no Ninho, um nome para cada um, e quando alguém novo chega, ganha uma estrela também, escolhida em conselho. Do alto da paliçada, de noite, eles apontam e dizem quem é quem, e ninguém erra.',
      clima: ['Alguém aponta uma estrela nova e diz um nome.', 'Uma estrela grande, no meio, que é da chefe, e ela finge não ligar.'],
      sentidos: { cheiro: 'fumaça de cozinha', som: 'nomes ditos baixinho, apontando para cima', luz: 'estrelas, todas com dono' }
    },
    pontos: [
      { id: 'estrela', t: 'Pedir que mostrem quem é quem no céu', txt: 'Eles mostram, apontando: aquela é do Bosco, aquela torta é da Mor, aquela que pisca é de quem conta piada, aquelas três juntas são dos três irmãos que chegaram no inverno. A estrela da chefe é a maior, no meio. Ela diz que é coincidência.' },
      { id: 'ganhar', t: 'Pedir uma estrela para o grupo', desc: 'No Ninho, quem chega ganha uma estrela, escolhida em conselho. Os de fora nunca pediram.', teste: { per: 'persuasao', cd: 14 }, ok: { txt: 'O conselho do Ninho vota na paliçada, de mão levantada, e escolhe para vocês uma estrela pequena, baixa, perto do horizonte, do lado da estrada. Dizem que é para vocês acharem o caminho de volta. Agora vocês têm onde voltar.', fx: [{ xp: 30 }, { flag: 'amb_vida_estrela_ninho' }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O conselho vota, e a votação empata, e a chefe diz que se decide da próxima vez, e que vocês voltem.' }, uma: 1 }
    ],
    musica: 'ceu',
    luz: 'penumbra',
    perigo: 0
  },
  'lug:m2_bodega/alto': {
    n: 'O Galho do Vigia',
    chamada: 'Subir ao galho do vigia da bodega',
    variante: 'torre',
    txt: {
      desc: 'Sobre a bodega escondida, num carvalho velho de copa larga, há um galho com uma tábua amarrada, onde fica o vigia com o apito de osso. Daqui se vê a trilha do Bosque, a da Clareira e o céu inteiro, que é por onde vêm as corujas brancas do Pouso. Na casca, riscos de contagem: uma coruja por risco, em muitos anos.',
      clima: ['O apito de osso pendurado num prego, balançando.', 'Lá longe, uma forma branca, entre as copas.'],
      sentidos: { cheiro: 'carvalho e noite', som: 'vento e, às vezes, um berrante', luz: 'de copa aberta' },
      gente: 'O vigia da bodega, que conhece cada coruja do Pouso pelo jeito de voar.'
    },
    pontos: [
      { id: 'vigia', t: 'Fazer a vigia com o apito de osso', desc: 'O vigia assobia três notas quando uma coruja do Pouso passa, e a bodega inteira para de beber.', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Uma forma branca entre as copas, sem bater asa. Três notas, e lá embaixo a bodega se cala. A coruja passa, dá uma volta, não vê nada, e vai embora. Lá embaixo, depois de um tempo, alguém ri, e os copinhos voltam a bater.', fx: [{ xp: 25 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Vocês assobiam para uma garça. A bodega inteira para de beber por nada, e Romã olha para cima com cara de quem vai cobrar.' } },
      { id: 'riscos', t: 'Contar os riscos de coruja na casca', txt: 'Trezentos e quarenta riscos. Ao lado de alguns, um risco menor, cruzado de lado: as noites em que a coruja viu. O vigia diz que são onze. Onze noites em que alguém da bodega não voltou para casa.' }
    ],
    musica: 'alto',
    luz: 'penumbra',
    perigo: 0
  },

  /* ---------- os túneis velhos da Trincheira ---------- */
  'lug:m2_trincheira/subsolo': {
    n: 'Os Túneis da Primeira Geração',
    chamada: 'Descer aos túneis velhos da Trincheira',
    variante: 'mina',
    txt: {
      desc: 'Por baixo da Trincheira, os túneis cavados na primeira geração da guerra seguem para todo lado, escorados com cabo de lança e tábua de carroça, cheios de ossos encaixados nas paredes como tijolo. Um vai para o leste, até o Forte Trocado. Outro, para o sul, para o lado morno, foi tapado com terra e com três nomes riscados na tábua.',
      clima: ['Um osso da parede se solta e cai, e ninguém o põe de volta.', 'Um vento morno vem do túnel tapado, por entre as tábuas.'],
      sentidos: { cheiro: 'terra velha, osso e, do sul, ferro quente', som: 'goteira e, às vezes, uma pá que ninguém usa', luz: 'nenhuma' },
      gente: 'Desertores que descem para buscar batata guardada, e ninguém mais.'
    },
    pontos: [
      { id: 'ar', t: 'Ler os três nomes da tábua do túnel do sul', txt: 'Joost Rhee. Branca Teck. Um terceiro nome, raspado, e por cima dele, a carvão: "voltou outra coisa". Por entre as tábuas vem um calor de corpo e um cheiro de ferro, e muito longe, abafado, duas batidas de tambor de cintura.' },
      { id: 'leste', t: 'Seguir o túnel do leste até o Forte Trocado', desc: 'O túnel do leste vai até o porão do Forte Trocado. Os desertores dizem que alguém tem andado por ele.', teste: { per: 'sobrevivencia', cd: 14 }, ok: { txt: 'Uma hora de túnel baixo, de joelhos, e no fim, tábuas pregadas por dentro e, do outro lado, vozes de guarnição. Nas paredes do túnel, marcas novas de bota, de dois tamanhos, e um pedaço de fita de companhia, nova, presa num prego.', fx: [{ xp: 30 }] }, falha: { txt: 'O túnel desaba um pouco na frente, e vocês voltam de costas, cobertos de terra e de ossos.', fx: [{ dano: '1d6', t: 'cont' }] }, uma: 1 },
      { id: 'batata', t: 'Ajudar um desertor a buscar batata guardada', txt: 'Ele guarda a batata num nicho entre ossos, porque ali é fresco. Enche o saco, agradece, e pede que vocês segurem a tocha enquanto ele põe de volta no lugar um crânio que caiu. — Era do meu bisavô — diz. — Acho. Pelo menos é do lado certo.' }
    ],
    encontros: [{ p: 2, g: [['esqueleto', 3]] }, { p: 1, g: [['e_desertor', 3]] }, { p: 1, g: [['srd_dretch', 2]] }],
    musica: 'subsolo',
    luz: 'trevas',
    perigo: 1
  }
});
