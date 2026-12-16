/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império da Memória (4/5): o Cinzal, a terra vermelha
   (Posto da Brasa, Qal-Vitra, Carvoaria, Vigília dos Quatro, Vidraria, Poço das Brasas, Mosteiro da Cinza Fria,
   Campo dos Vidrados, Porto Cinza, Sarjeta de Ouro, Fornalha dos Ourives, Portão dos Quatro Selos, Praia de Vidro,
   Aldeia dos Apagadores e Farol de Brasa).
   Contrato: docs/MUNDO.md §4. Só AMB.registrar e AMB.registrarMuitos; flags com prefixo amb_. */
'use strict';

(() => {
  const ENC_BRASA = [{ p: 3, g: [['brasa_viva', 4]] }, { p: 2, g: [['inquieto_chamas', 3]] }, { p: 1, g: [['srd_mefite_magma', 3], ['brasa_viva', 2]] }, { p: 1, g: [['srd_cao_infernal', 2]], nv: [5, 10] }];
  const ENC_CINZA = [{ p: 2, g: [['inquieto_chamas', 2]] }, { p: 1, g: [['espectro', 2]] }, { p: 1, g: [['srd_fogo_fatuo', 2]] }];

  AMB.registrarMuitos({
    /* ==================================================================
       O POSTO DA BRASA
       ================================================================== */
    'lug:posto_brasa': {
      txt: {
        desc: 'O Posto da Brasa é o maior acampamento de catadores do Cinzal: tendas de lona encerada e telha velha atrás de uma paliçada de estacas chamuscadas, a meio dia das ruínas que ainda queimam. Os catadores voltam de Qal-Vitra ao anoitecer com sacos de vidro derretido e, às vezes, um fio de ouro. Todo mundo aqui tem queimaduras, e os que têm queimaduras demais são mandados embora antes que levantem.',
        clima: ['Um catador chega da cidade e alguém diz "voltou"; ele responde "voltei", e mais nada.', 'O chão estala de cinza sob as botas.', 'Uma balança de chefe pesa ouro catado em silêncio, e todo mundo olha a balança, não o ouro.', 'No portão, alguém é posto para fora com um cantil e sem cantiga.'],
        sentidos: { cheiro: 'fumaça, unguento de cinza e carne de lagarto no vidro quente', som: 'ganchos batendo no chão, balanças e risadas curtas de boca fechada', luz: 'laranja do lado da cidade, e lamparinas de vidro catado do outro' },
        gente: 'Catadores de mãos enfaixadas, que guardam o ouro na boca, no pescoço e no cofre em que dormem sentados; chefes de turma de balança no cinto; uma vendedora de luz com gaiolas penduradas na porta da tenda.'
      },
      historia: {
        fundacao: 'Os primeiros catadores chegaram um ano depois do fogo, quando o calor deixou chegar perto, e acamparam onde o vento leva a fumaça para o outro lado. A primeira estaca da paliçada foi tirada do portão de uma casa de Qal-Vitra, e ainda está lá, preta, com um prego de ouro derretido.',
        ferida: 'Quem queima demais levanta depois de morto, e levantar dentro do Posto é proibido. Por isso os mais queimados são expulsos antes, com um cantil e sem cantiga, e vão para a duna. Todo catador sabe que um dia vai ser a vez dele.',
        agora: 'Os queimados da cidade andam inquietos e já cercaram a paliçada mais de uma vez. As turmas brigam pela Sarjeta, os mercadores de Ferro e de Sahrim pagam o dobro por bronze derretido de sino, e ninguém pergunta para quê.',
        segredo: 'Na taverna há um livro grosso, o Livro dos Nomes, onde os catadores anotam o nome de cada expulso no dia em que sai pelo portão. Ninguém sabe quem começou. Ninguém deixa de anotar.',
        quem: [
          { n: 'Absalão Gancho', papel: 'catador velho, o que mais voltou da cidade', quer: 'catar o bastante para comprar uma casa de pedra em Porto Cinza e morrer de velho', teme: 'a manhã em que a turma olhar para as queimaduras dele e não disser nada' },
          { n: 'Ester Crosta', papel: 'curandeira de unguento de cinza', quer: 'achar um unguento que segure a pele de quem já passou do ponto', teme: 'ter de dizer a um amigo que é hora do portão' },
          { n: 'Jairo Brasinha', papel: 'rapaz que nasceu no Posto e nunca saiu do Cinzal', quer: 'ver um céu sem cor de laranja, uma vez só', teme: 'que lá fora o chamem de torresmo' }
        ]
      },
      pontos: [
        { id: 'balanca', t: 'Assistir à pesagem do ouro na balança de um chefe', txt: 'O ouro catado é pesado na frente de todos, e o chefe divide pela turma em partes iguais, até o último grão. Quem tenta esconder um pingo na boca é chamado de "brasa na língua" e paga em dobro. Ninguém tenta. A balança é a única coisa sagrada do Posto além da água.' },
        { id: 'expulso', t: 'Seguir um expulso que sai pelo portão', teste: { per: 'persuasao', cd: 14 }, ok: { txt: 'É uma mulher de pele em brasa nas costas, que ainda ri. Você caminha um trecho com ela, e ela conta onde escondeu o ouro dela, para você dar à filha. Depois agradece e diz para você voltar antes do escuro, porque quem volta depois do escuro não volta.', fx: [{ ouro: 8 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Ela não quer companhia. Ajudar um expulso à vista de todos é tabu, e meio Posto viu você tentar.', fx: [{ rep: 'povo', v: -1 }] } },
        { id: 'unguento', t: 'Pedir à curandeira um unguento de cinza', fx: [{ ouro: -2 }, { item: 'e_unguento_cinza' }], txt: 'Gordura de carneiro com cinza de Qal-Vitra, num pote de barro. Ela passa um pouco no seu braço para mostrar e diz: "Arde primeiro. Depois arde menos. Que nem tudo aqui."' },
        { id: 'loja', t: 'Negociar na barraca dos catadores', loja: 'brasa' }
      ]
    },
    'lug:posto_brasa/interior': {
      n: 'A Telha Quente', variante: 'taverna', chamada: 'Entrar n’A Telha Quente',
      substitui: ['pontos'],
      txt: {
        desc: 'A taverna do Posto é a única construção de pedra do acampamento, de teto de telha velha que estala com o calor de fora. Serve-se brasinha, aguardente de tâmara com pimenta, em copo de vidro catado, e ovo cozido na cinza para quem teve sorte. Num púlpito de madeira perto da porta fica aberto o Livro dos Nomes, e cada um que entra passa o dedo na última página.',
        clima: ['Alguém brinda "cinza fria", e a taverna inteira responde "e o Vermelho dormindo".', 'Um catador cospe um pingo de ouro na mesa para pagar a rodada.', 'O teto de telha estala, e ninguém olha para cima.'],
        sentidos: { cheiro: 'brasinha, suor e ovo na cinza', som: 'risos curtos, copos de vidro grosso e uma rabeca de três cordas', luz: 'lamparinas de vidro catado, de todas as cores' },
        gente: 'Catadores de todas as turmas, que aqui dentro não brigam por lei antiga, e uma taverneira de rosto meio vidro que conhece a conta de cada um.'
      },
      pontos: [
        { id: 'livro', t: 'Passar o dedo na última página do Livro dos Nomes', txt: 'Nomes, um por linha, com a data do portão. Alguns têm uma marca do lado: voltaram, uma vez, de noite, ardendo, e ficaram parados do lado de fora da paliçada até alguém dizer o nome deles. Depois foram embora. Você passa o dedo como todo mundo, e a taverneira acena com a cabeça.' },
        { id: 'brasinha', t: 'Beber brasinha em copo de vidro catado', teste: { sv: 'con', cd: 13 }, ok: { txt: 'Arde na boca como tudo no Cinzal, e depois esquenta o peito de um jeito bom. Os catadores batem o gancho no chão duas vezes: você agora pode sentar com eles.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'Você tosse até chorar, e a taverna inteira ri, e alguém diz "pele inteira" com carinho, que é quase um apelido.', fx: [{ dano: '1d4', t: 'fogo' }] } },
        { id: 'historia', t: 'Pedir aos catadores a história da noite do fogo', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'Um velho conta como contaram para ele: as quatro bandeiras no horizonte, os vidreiros nas cúpulas coloridas, a carta de recusa lida na praça, e a resposta das quatro coroas, que veio de noite e não foi carta. "E nada mais morre direito desde então", diz, e bebe.', fx: [{ xp: 25 }] }, falha: { txt: 'Ninguém quer contar. "Coisa do Vermelho", diz um, e muda de assunto.' } },
        { id: 'rumores', t: 'Ouvir as conversas das turmas', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir sentado num cofre, como os catadores', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:posto_brasa/alto': {
      n: 'A Paliçada', variante: 'muralha', chamada: 'Subir na paliçada do Posto',
      substitui: ['pontos'],
      txt: {
        desc: 'A paliçada é de estacas chamuscadas amarradas com arame de cobre, e tem plataformas de vigia a cada vinte passos. Lá de cima se vê Qal-Vitra no horizonte, piscando como brasa soprada, e as dunas negras em volta, onde às vezes uma luz laranja anda sozinha. Os vigias têm baldes de areia e ganchos compridos.',
        clima: ['Uma luz laranja anda nas dunas, para, e anda de novo.', 'A cinza assenta no ombro do vigia como mão.']
      },
      pontos: [
        { id: 'vigiar', t: 'Vigiar as dunas a noite inteira', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'De madrugada, uma fila de luzes desce as dunas, devagar, e para a cem passos da paliçada. Não atacam. Ficam paradas, ardendo, olhando o Posto. Depois, uma por uma, viram e voltam para a cidade. O vigia do lado diz que é assim que os queimados contam os vivos.', fx: [{ xp: 25 }] }, falha: { txt: 'Você cochila, e acorda com um gancho cutucando o seu pé e um vigia dizendo que aqui quem dorme na paliçada paga a água de todos.', fx: [{ ouro: -1 }] } },
        { id: 'luta', t: 'Afastar os queimados que chegam perto demais', uma: 1, txt: 'Três queimados atravessam a linha das cem passadas, de mãos erguidas, e os vigias gritam para alguém fazer alguma coisa antes que toquem na madeira.', luta: { inim: [['inquieto_chamas', 3]], ok: { txt: 'Eles caem na cinza e se apagam devagar, como fogueira de fim de festa. Os vigias anotam três nomes que não sabem no Livro, com a palavra "voltou".', fx: [{ xp: 40 }, { rep: 'povo', v: 1 }] } } }
      ],
      luz: 'dia', perigo: 1, musica: 'alto',
      encontros: [{ p: 1, g: [['inquieto_chamas', 2]] }]
    },
    'lug:posto_brasa/subsolo': {
      n: 'Os Cofres Enterrados', variante: 'porao', chamada: 'Descer aos cofres debaixo das tendas',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo das tendas, cada catador cavou um buraco para o cofre, e os buracos foram se juntando ao longo das gerações num labirinto de covas rasas ligadas por túneis de rato. Ninguém desce no cofre do outro, por lei. Mas há cofres de expulsos que ninguém reclamou, e túneis que vão para debaixo da paliçada, e daí para fora.',
        clima: ['Um cofre de expulso, aberto, vazio, com uma tampa de telha.', 'O túnel esquenta à medida que vai para o lado da cidade.']
      },
      pontos: [
        { id: 'cofre', t: 'Procurar um cofre de expulso que ninguém reclamou', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Um cofre de lata, enterrado fundo, com o nome de um expulso riscado na tampa. Dentro, ouro catado, um dente de ouro e uma carta para ninguém. O ouro é de quem achar, diz a lei. A carta você decide.', fx: [{ ouro: 14 }, { trevas: 1 }] }, falha: { txt: 'Você desce no cofre errado, e o dono, que estava dormindo sentado em cima dele, acorda de gancho na mão.', fx: [{ dano: '1d6', t: 'perf' }, { rep: 'povo', v: -1 }] } },
        { id: 'tunel', t: 'Seguir o túnel que passa por baixo da paliçada', txt: 'O túnel sai do outro lado, numa duna, perto da vala dos queimados. Por aqui, de noite, alguém leva água aos expulsos sem que o Posto veja, porque ajudar um expulso à vista de todos é tabu. À vista de ninguém, parece que não é.' }
      ],
      encontros: [{ p: 2, g: [['srd_rato_gigante', 3]] }, { p: 1, g: [['s_catador', 2]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },
    'lug:posto_brasa/ceu': {
      n: 'O Céu de Onde Ninguém Viu Estrela', variante: 'mitico', chamada: 'Olhar o céu do Posto',
      substitui: ['pontos'],
      txt: {
        desc: 'No Posto o céu é laranja de um lado e preto de cinza do outro, e há trezentos anos ninguém vê uma estrela de verdade. Os catadores cantam que quem morre vira estrela num céu do outro lado da cinza, e é justamente por isso que acreditam: do outro lado de tanta cinza, tem de haver céu.',
        clima: ['A cinza cai, e por um instante, entre dois flocos, parece haver uma estrela.', 'Alguém canta baixo a canção da estrela e do sal.']
      },
      pontos: [
        { id: 'cantar', t: 'Cantar com os catadores a canção da estrela e do sal', txt: '"Sal no corpo, estrela no céu, o fogo que fique com o que é dele." É curta e se repete até alguém dormir. Um catador diz que o avô dele viu uma estrela, uma vez, numa noite de vento limpo, e que nunca mais quis outra coisa.' },
        { id: 'vento', t: 'Esperar o vento limpar o céu, como no dia da festa', teste: { per: 'sobrevivencia', cd: 16 }, ok: { txt: 'De madrugada o vento muda, a cinza vai toda para o mar, e por um tempo do tamanho de uma oração aparece uma estrela, pequena, branca, sobre o Posto. Os catadores que estavam acordados ficam de pé, em silêncio, e ninguém diz nada até ela sumir.', fx: [{ cond: 'abencoado' }, { xp: 30 }] }, falha: { txt: 'O vento não muda. A cinza cai a noite toda, morna, e de manhã há uma camada dela sobre o seu rosto.' } }
      ],
      luz: 'penumbra', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       QAL-VITRA, A CIDADE QUEIMADA
       ================================================================== */
    'lug:qal_vitra': {
      txt: {
        desc: 'Qal-Vitra queima há trezentos anos. As ruas são de vidro derretido, liso e ondulado, com bolhas onde antes havia pedras; as casas são esqueletos de tijolo vermelho-vivo; as cúpulas de vidro colorido escorreram pelas paredes como cera de vela. As estátuas das praças são pessoas, fundidas onde pararam de correr. E por todo lado, devagar, andam os queimados, ardendo numa chama baixa, catando no chão coisas que não existem mais.',
        clima: ['Uma cúpula escorrida pinga vidro verde, devagar, como mel.', 'Um queimado varre a porta de uma casa que não tem mais porta.', 'O calor seca os olhos, e a cinza gruda no suor.', 'Do palácio vem um chamado, e a fila das audiências não anda.'],
        sentidos: { cheiro: 'vidro quente, tijolo cozido e o cheiro de que ninguém fala', som: 'estalos, um crepitar sem fim e, às vezes, alguém cantando um pregão de feira de trezentos anos atrás', luz: 'tudo é brasa: as paredes acendem e apagam como respiração' },
        gente: 'Os queimados, que ainda vivem a rotina da cidade, catadores de luva molhada que entram de dia e saem antes do escuro, e lá no palácio, um rei de cinzas que dá audiências.'
      },
      historia: {
        fundacao: 'Qal-Vitra era a cidade dos vidreiros, de cúpulas de vidro colorido sobre casas de pedra amarela, vassala de Sahrim. Dali saíam os melhores espelhos do mundo, e os vidreiros diziam que o vidro deles guardava a luz do dia em que fora soprado.',
        ferida: 'Há trezentos anos a cidade se recusou a pagar o tributo de lembranças, e os quatro impérios responderam juntos: fecharam os portões com quatro selos e acenderam a cidade com os moradores dentro. O fogo nunca apagou, porque nada mais morre direito.',
        agora: 'Os queimados andam inquietos, os catadores entram cada vez mais fundo atrás de ouro derretido, e há gente de túnica cinzenta pagando o dobro por bronze de sino e levando carroças para dentro da cidade, onde montaram uma fundição.',
        segredo: 'A carta de recusa de Qal-Vitra foi gravada em vidro e lida na praça na noite do fogo. A praça ainda existe, e os queimados ainda se reúnem nela na mesma hora, todo ano, para ouvir a leitura de uma carta que ninguém mais tem.',
        quem: [
          { n: 'a Pregoeira de Vidro', papel: 'queimada que ainda canta os preços da feira de trezentos anos atrás', quer: 'que alguém compre alguma coisa, uma vez só', teme: 'parar de cantar e se apagar' },
          { n: 'Ezequias Luva-Molhada', papel: 'catador que entra mais fundo que todos', quer: 'chegar à Torre do Tesouro e voltar', teme: 'o dia em que a luva secar no meio da rua' }
        ]
      },
      pontos: [
        { id: 'ruas', t: 'Andar pelas ruas de vidro sem parar', teste: { sv: 'con', cd: 13 }, ok: { txt: 'O calor bate, mas você segue a sombra das paredes como os catadores ensinam. Numa esquina, um queimado de avental de vidreiro está parado diante de um forno apagado, soprando um canudo de ferro que não tem nada na ponta. Ele sopra há trezentos anos.', fx: [{ xp: 25 }] }, falha: { txt: 'O vidro do chão queima pela sola da bota, e o ar quente entra no peito como areia.', fx: [{ dano: '1d6', t: 'fogo' }] } },
        { id: 'pregoeira', t: 'Comprar alguma coisa da Pregoeira de Vidro', teste: { per: 'atuacao', cd: 14 }, ok: { txt: 'Você entra no jogo dela: pergunta o preço, regateia, aceita. Ela para de cantar, surpresa, e entrega na sua mão uma conta de vidro azul, fria, a única coisa fria de Qal-Vitra. Depois volta a cantar, mais alto, contente.', fx: [{ ouro: 6 }, { cond: 'abencoado' }] }, falha: { txt: 'Ela não escuta. Canta o preço do figo, do pão, do vidro azul, olhando por cima da sua cabeça para uma freguesia que não existe.' } },
        { id: 'estatuas', t: 'Olhar de perto uma estátua da praça', txt: 'É uma mulher de braços sobre a cabeça, com a boca aberta, fundida no meio do grito. Por dentro do vidro dá para ver a forma dos ossos. No pulso dela, um bracelete de ouro, intacto. Ninguém o tirou em trezentos anos, nem os catadores. Ouro de gente, dizem, não se cata.' }
      ]
    },
    'lug:qal_vitra/ceu': {
      n: 'O Céu de Brasa', variante: 'mitico', chamada: 'Olhar o céu sobre a cidade queimada',
      substitui: ['pontos'],
      txt: {
        desc: 'Sobre Qal-Vitra não há céu: há uma tampa de fumaça laranja que respira junto com a cidade, acendendo e apagando, e a cinza sobe em vez de cair, em colunas finas que somem lá em cima. Os catadores dizem que Dashar mora nessa tampa, e que a tempestade vermelha que às vezes desce do alto é ele vindo buscar o que é dele.',
        clima: ['Uma coluna de cinza sobe reta, como fumaça de vela.', 'Lá em cima, a tampa de fumaça se abre por um instante, e o que se vê é vermelho.']
      },
      pontos: [
        { id: 'tampa', t: 'Olhar a tampa de fumaça quando ela se abre', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'Quando a fumaça se abre, por trás dela não há céu azul: há uma espécie de redemoinho vermelho, e no meio do redemoinho, por um segundo, a forma de um bicho que não existe, de orelhas quadradas e cauda bifurcada, de pé, olhando para baixo. Depois a fumaça fecha.', fx: [{ xp: 40 }, { trevas: 1 }] }, falha: { txt: 'A fumaça arde nos olhos, e você não vê nada além de laranja.', fx: [{ cond: 'cego' }] } },
        { id: 'cantil', t: 'Deixar um cantil cheio na borda da cidade, para o Vermelho', uma: 1, fx: [{ flag: 'amb_qal_cantil' }], txt: 'Você deixa o cantil numa pedra. Quando volta, à tarde, o couro está seco e duro, e a água sumiu, e o vidro em volta da pedra está mais frio que o resto da rua.' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'ceu'
    },
    'lug:qal_vitra/alto': {
      n: 'A Cúpula Escorrida', variante: 'torre', chamada: 'Subir pela cúpula escorrida',
      substitui: ['pontos'],
      txt: {
        desc: 'Uma das cúpulas de vidro colorido ainda está de pé, torta, escorrida até a metade como uma vela derretida, e dá para subir pela escada de dentro, quente como forno. Lá de cima a cidade inteira é um tabuleiro de brasas, a avenida do palácio é uma fila de luzes, e ao longe, ao sul, o portão selado brilha fosco.',
        clima: ['O vidro da cúpula pinga, e cada gota acende no chão.', 'A fila de luzes da avenida do palácio não se mexe.']
      },
      pontos: [
        { id: 'fundicao', t: 'Procurar de cima a fundição da praça do mercado velho', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Lá está: uma fumaça mais escura que as outras, e um brilho de bronze derretido na praça do mercado velho. Em volta, figuras de túnica cinzenta, de pé, que não ardem. E um som que sobe até a cúpula, abafado: um sino sendo afinado.', fx: [{ flag: 'amb_qal_fundicao' }, { xp: 30 }] }, falha: { txt: 'Fumaça, brasa e calor. Daqui de cima, tudo parece a mesma fogueira.' } },
        { id: 'vidro', t: 'Pegar uma gota de vidro colorido que esfriou', fx: [{ ouro: 5 }], txt: 'Uma gota de vidro verde, do tamanho de um polegar, com uma bolha de ar dentro. Os vidreiros dizem que o vidro de Qal-Vitra guarda a luz do dia em que foi soprado. Esta guarda a luz de uma tarde de trezentos anos atrás, verde, de cúpula.' }
      ],
      luz: 'penumbra', perigo: 1, musica: 'alto',
      encontros: [{ p: 1, g: [['gargula', 2]] }, { p: 1, g: [['brasa_viva', 3]] }]
    },
    'lug:qal_vitra/subsolo': {
      n: 'As Cisternas Ferventes', variante: 'cisterna', chamada: 'Descer às cisternas da cidade queimada',
      substitui: ['pontos'],
      txt: {
        desc: 'Debaixo de Qal-Vitra, as cisternas dos vidreiros ainda têm água, e a água ferve há trezentos anos sem secar, e o vapor sobe pelas grades das ruas. Aqui embaixo os moradores se esconderam na noite do fogo, e ainda estão aqui, sentados nos degraus, cozidos, esperando a manhã.',
        clima: ['O vapor sobe e cobre tudo de branco por um instante.', 'Alguém nos degraus pergunta, numa voz de chiado, se já amanheceu.'],
        sentidos: { cheiro: 'água fervida, pedra e um cheiro de banho que ninguém tomou', luz: 'brasa vermelha nas grades lá em cima e vapor' }
      },
      pontos: [
        { id: 'masmorra', t: 'Explorar: As Ruas em Brasa', acao: 'masmorra', desc: 'Masmorra · nível 6+ · 8 salas', k: 'mas' },
        { id: 'manha', t: 'Responder aos que esperam nos degraus que já amanheceu', teste: { per: 'enganacao', cd: 13 }, ok: { txt: 'Você diz que sim, que amanheceu, que o fogo passou. Um deles levanta, devagar, agradece, sobe os degraus para a rua em brasa, e se apaga no primeiro passo, em paz, como vela soprada. Os outros olham. Dois levantam também.', fx: [{ xp: 40 }, { cond: 'abencoado' }] }, falha: { txt: 'Eles não acreditam. "Ainda está quente", diz uma voz. "Quando amanhecer, esfria." E voltam a esperar.' } },
        { id: 'vapor', t: 'Atravessar a cisterna pelo meio do vapor', teste: { sv: 'con', cd: 14 }, ok: { txt: 'Do outro lado do vapor, uma porta de vidreiro, fechada com um cadeado de bronze que derreteu e escorreu pelo chão. A porta abre para um corredor que vai na direção da Torre do Tesouro.', fx: [{ xp: 20 }] }, falha: { txt: 'O vapor escalda a pele e entra no peito, e você volta tossindo.', fx: [{ dano: '2d4', t: 'fogo' }] } }
      ],
      luz: 'penumbra', perigo: 2, musica: 'masmorra'
    },

    /* ==================================================================
       A CARVOARIA DA BRASA ETERNA
       ================================================================== */
    'lug:m2_carvoaria': {
      txt: {
        desc: 'A Carvoaria é uma fileira de barracos de pedra preta ao longo de uma vala que desce de Qal-Vitra, por onde escorre, devagar, uma lama de brasa que nunca esfria. Os carvoeiros a recolhem com conchas de ferro de cabo comprido e despejam em potes de barro grosso, lacrados com argila molhada, que vão para todo canto do mundo. Todo mundo aqui tem as sobrancelhas queimadas e as mãos enfaixadas em trapos encharcados.',
        clima: ['Um pote é lacrado com argila, e a argila chia.', 'A lama de brasa da vala estala e solta uma faísca alta.', 'Um carvoeiro conta os potes do dia e risca cada um numa tábua.'],
        sentidos: { cheiro: 'argila molhada, ferro quente e uma fumaça doce que gruda na garganta', som: 'conchas raspando a vala, argila chiando e, às vezes, de dentro de um pote, uma voz', luz: 'a vala acesa como um rio de lava, de dia e de noite' },
        gente: 'Carvoeiros, mestres de pote, carregadores que levam os potes em mulas de pelo chamuscado, e compradores de Ferro, de Aelvarin e das Marés que não perguntam de onde vem o fogo.'
      },
      historia: {
        fundacao: 'A Carvoaria começou com uma viúva de Qal-Vitra que fugiu na noite do fogo levando uma brasa da própria casa num pote, para não perder a casa inteira. A brasa não apagou, e alguém pagou por ela. Desde então a vala é explorada como mina.',
        ferida: 'Cada pote leva um pedaço de alguém que queimou, e às vezes o pedaço fala. Os carvoeiros sabem, e vendem assim mesmo, porque o resto do mundo paga bem por um fogo que não apaga, e porque não há outra coisa para vender no Cinzal.',
        agora: 'Os quatro impérios cobram imposto de fogo imperial sobre cada pote, e quem vende por fora vai para o Poço das Brasas. Os potes que falam estão aumentando, e alguns carvoeiros não conseguem mais lacrar sem tapar os ouvidos.',
        segredo: 'Há um barraco no fim da vala onde uma velha carvoeira guarda os potes que pedem para ser apagados, em vez de vendê-los. São centenas, empilhados, e ela conversa com eles à noite. Ninguém sabe o que ela vai fazer com eles.',
        quem: [
          { n: 'Dina Concha', papel: 'mestra de pote, a mais rápida da vala', quer: 'juntar o bastante para tirar os filhos do Cinzal', teme: 'ouvir um dia, num pote, a voz da própria mãe' },
          { n: 'Vó Hagar', papel: 'velha carvoeira do último barraco', quer: 'apagar os potes que pedem, um por um, do jeito certo', teme: 'que o fogo saia da cidade se ela errar o jeito' }
        ]
      },
      pontos: [
        { id: 'pote', t: 'Encostar o ouvido num pote recém-lacrado', teste: { sv: 'sab', cd: 13 }, ok: { txt: 'Lá dentro, baixinho, alguém canta uma canção de vidreiro, de quem sopra o vidro, e erra o verso e recomeça. Quando você tira o ouvido, o carvoeiro do lado diz, sem olhar: "Esse vai para Durnhal. Lá ninguém escuta."' }, falha: { txt: 'Uma voz de dentro do pote diz o seu nome, ou uma coisa parecida com o seu nome. Você passa a noite sem dormir.', fx: [{ cond: 'amedrontado' }] } },
        { id: 'concha', t: 'Pegar uma concha e recolher brasa da vala', teste: { atr: 'des', cd: 13 }, ok: { txt: 'A concha pesa, o calor bate na cara, e você enche um pote sem derramar. Dina, a mestra, aprova com a cabeça e paga a diária em cobre, que aqui vale o que vale.', fx: [{ ouro: 3 }] }, falha: { txt: 'A brasa escorre da concha e acerta a sua bota, e a bota fuma até alguém jogar um trapo molhado.', fx: [{ dano: '1d6', t: 'fogo' }] } },
        { id: 'hagar', t: 'Ir ao último barraco da vala, o da velha', txt: 'Centenas de potes empilhados até o teto, e uma velha sentada no meio, conversando com eles como com vizinhos. "Este quer o mar", diz, batendo num. "Este quer a mãe. Este só quer que alguém diga que acabou." Pergunta se você sabe o jeito de apagar uma brasa que não apaga. Ninguém sabe.' }
      ]
    },
    'lug:m2_carvoaria/interior': {
      n: 'O Fole', variante: 'taverna', chamada: 'Entrar n’O Fole',
      substitui: ['pontos'],
      txt: {
        desc: 'A taverna da Carvoaria é um barraco de pedra preta com um fole enorme pendurado no teto, que ninguém usa, e que dá nome à casa. Aqui é o único lugar do Cinzal onde não há fogo aceso: a taverneira proíbe, e as lamparinas são de pedra-de-luz trazida de longe. Os carvoeiros vêm justamente por isso, para passar uma hora no escuro fresco.',
        clima: ['Um carvoeiro tira os trapos das mãos e as deixa no ar, de olhos fechados.', 'O fole do teto balança com a corrente de ar, como pulmão parado.'],
        sentidos: { cheiro: 'cerveja de pão e pedra fria', som: 'conversa baixa, e um silêncio de fogo apagado que aqui é festa', luz: 'a luz azulada e fria de umas poucas pedras-de-luz' },
        gente: 'Carvoeiros de folga, compradores de pote, e uma taverneira que perdeu as sobrancelhas aos doze anos e nunca mais acendeu nada.'
      },
      pontos: [
        { id: 'escuro', t: 'Passar uma hora no escuro fresco com os carvoeiros', fx: [{ cura: '1d6' }], txt: 'Ninguém fala muito. As mãos descansam no ar, as sobrancelhas que restam descansam na testa. Um carvoeiro diz que é a única hora do dia em que ele não ouve os potes. Depois, alguém começa a rir de nada, e todo mundo ri junto, no escuro.' },
        { id: 'compradores', t: 'Sentar com os compradores de pote', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Um comprador das Marés diz que compra para os templos afogados, que precisam de luz no fundo. Um de Ferro compra para as forjas. E um terceiro, de pálpebras pintadas, não diz para quem compra, mas compra só os potes que cantam.', fx: [{ xp: 25 }] }, falha: { txt: 'Eles falam de preço, peso e frete, e nada mais.' } },
        { id: 'rumores', t: 'Ouvir o que se diz no escuro', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir n’O Fole, no único quarto frio do Cinzal', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_carvoaria/subsolo': {
      n: 'O Leito da Vala', variante: 'mina', chamada: 'Descer ao leito da vala de brasa',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'A vala tem um leito de pedra por baixo da lama de brasa, e há galerias cavadas pelos carvoeiros antigos para chegar à brasa mais quente, a do fundo, que vale o dobro. São túneis estreitos, de paredes que brilham, e o ar queima a garganta. Lá no fundo a brasa não é lama: é gente, encolhida, ardendo, e não se mexe.',
        clima: ['A parede brilha mais forte quando você respira perto dela.', 'Uma brasa do tamanho de um punho rola sozinha pelo chão do túnel.']
      },
      pontos: [
        { id: 'fundo', t: 'Chegar à brasa mais quente, a do fundo', teste: { sv: 'con', cd: 15 }, ok: { txt: 'No fundo do túnel, a brasa é uma família inteira, encolhida, abraçada, ardendo há trezentos anos. Os carvoeiros antigos tiravam pedaços dela. Ninguém tira há gerações. Alguém deixou, no chão, um balde de água do mar, cheio, intacto. Não adiantou. Ficou.', fx: [{ xp: 40 }] }, falha: { txt: 'O calor fecha a garganta, e você recua cego de lágrimas antes de ver o fundo.', fx: [{ dano: '2d4', t: 'fogo' }] } },
        { id: 'brasa', t: 'Enfrentar as brasas soltas que rolam nos túneis', uma: 1, txt: 'As brasas soltas não rolam ao acaso: vêm na sua direção, e vêm muitas.', luta: { inim: [['brasa_viva', 5], ['srd_mefite_magma', 2]], ok: { txt: 'As brasas se apagam no chão do túnel uma por uma, e cada uma solta, ao apagar, um suspiro pequeno, de alívio.', fx: [{ xp: 50 }] } } }
      ],
      encontros: ENC_BRASA,
      luz: 'penumbra', perigo: 2, musica: 'masmorra'
    },
    'lug:m2_carvoaria/ceu': {
      n: 'O Céu de Fumaça Doce', variante: 'aereo', chamada: 'Olhar o céu sobre a vala',
      substitui: ['pontos'],
      txt: {
        desc: 'A fumaça da vala sobe doce e grossa, e o céu da Carvoaria é uma nuvem baixa e permanente, laranja por baixo, iluminada pela brasa. Os carvoeiros dizem que é a única nuvem do Cinzal que nunca chove, e que se um dia chover, a vala apaga, e eles morrem de fome.',
        clima: ['A nuvem baixa engole o topo do barraco mais alto.', 'Uma faísca sobe da vala e se perde na nuvem como estrela ao contrário.']
      },
      pontos: [
        { id: 'faisca', t: 'Contar as faíscas que sobem da vala', txt: 'Uma, duas, cem. Sobem e se perdem na nuvem como estrelas ao contrário. Um carvoeiro diz que cada faísca é alguém que conseguiu sair do pote, e que por isso eles não contam: dá azar ver quantos saem.' },
        { id: 'chuva', t: 'Perguntar à velha do último barraco se a nuvem um dia vai chover', txt: '"Vai", ela diz, sem dúvida nenhuma. "No dia em que alguém disser o nome certo. Aí chove, a vala apaga, e eles dormem." E volta a falar com os potes. Não diz que nome.' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       A VIGÍLIA DOS QUATRO
       ================================================================== */
    'lug:m2_vigilia': {
      txt: {
        desc: 'A Vigília dos Quatro é um forte de pedra enegrecida no alto de um morro de cinza, de frente para os muros de Qal-Vitra. No único mastro tremulam quatro bandeiras, uma embaixo da outra: o ferro cinzento de Durnhal, a folha verde da Seiva, o espelho de prata de Sahrim e o coral negro das Marés. É a única guarnição do mundo onde os quatro impérios servem juntos, e fazem isso há trezentos anos, turno após turno.',
        clima: ['Quatro sargentos discutem no muro sem levantar a voz, como gente que discute a mesma coisa todo mês.', 'Uma bandeira se enrola na outra, e um soldado sobe para desenrolar.', 'Lá embaixo, uma fila de queimados sobe a encosta, devagar.'],
        sentidos: { cheiro: 'cinza, óleo de arma e quatro cozinhas diferentes', som: 'quatro línguas de ordem, e o vento estalando quatro bandeiras', luz: 'laranja da cidade de um lado, e o cinza do morro do outro' },
        gente: 'Soldados de Ferro de marca à mostra, elfos da Seiva de rosto liso e olhos velhos, escrivães dos Espelhos de livro debaixo do braço, gente do Coral de pele rachada de sal, e ninguém que lembre por que estão ali.'
      },
      historia: {
        fundacao: 'O forte foi erguido na noite do fogo, pelos mesmos quatro exércitos que acenderam Qal-Vitra, para vigiar a cidade e garantir que nada saísse dela. A ordem original foi escrita em couro cozido, com quatro selos, e pregada no portão.',
        ferida: 'A ordem se perdeu há gerações, e ninguém lembra mais para que lado do muro ela manda atirar: se para fora, contra quem quiser entrar, ou para dentro, contra o que quiser sair. Cada império lembra de um jeito, e os quatro sargentos discutem isso todo mês.',
        agora: 'Os queimados sobem a encosta com mais frequência, de mãos erguidas, e os soldados não sabem se atiram. Os turnos de cada império chegam e vão, e há soldados que pedem para ficar, porque aqui, por um capricho de trezentos anos, ninguém é inimigo de ninguém.',
        segredo: 'No dia em que chegam, os soldados de cada turno trocam às escondidas uma peça do uniforme com alguém de outra bandeira, e a usam por baixo da farda até ir embora. Ninguém sabe quando começou. Os sargentos fingem não ver, e os quatro usam, por baixo, uma peça dos outros três.',
        quem: [
          { n: 'Cabo Teodora Malha', papel: 'soldada de Ferro, a mais antiga da guarnição', quer: 'terminar o turno sem atirar em ninguém, de lado nenhum', teme: 'que a ordem seja achada e diga o lado errado' },
          { n: 'Ithil Folhacinza', papel: 'arqueiro elfo da Seiva, de duzentos anos de Vigília', quer: 'ver o fogo apagar, porque viu acender', teme: 'esquecer o rosto de quem estava no muro da cidade naquela noite' }
        ]
      },
      pontos: [
        { id: 'sargentos', t: 'Ouvir a discussão mensal dos quatro sargentos', txt: 'O de Ferro diz que a ordem manda atirar para fora. O da Seiva diz que manda atirar para dentro. O dos Espelhos tem um livro que diz que a ordem existiu. A do Coral diz que no mar ninguém atira em quem está se afogando. Votam. Empatam. Marcam para o mês que vem.' },
        { id: 'bandeiras', t: 'Ajudar a desenrolar as quatro bandeiras do mastro', teste: { per: 'atletismo', cd: 13 }, ok: { txt: 'Lá em cima, o vento bate forte, e as quatro bandeiras se enrolam de novo assim que você solta. Os soldados lá embaixo riem e aplaudem: é a mesma coisa há trezentos anos. Alguém joga um cantil para você, de presente.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'Você escorrega no mastro e desce mais rápido do que subiu, com as quatro bandeiras enroladas no pescoço.', fx: [{ dano: '1d6', t: 'cont' }] } },
        { id: 'fila', t: 'Olhar a fila de queimados que sobe a encosta', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Eles sobem de mãos erguidas acima da cabeça. Não é ataque: é o gesto de quem se rende. Os queimados de Qal-Vitra estão se rendendo à Vigília, há trezentos anos, e a Vigília não sabe o que fazer com quem se rende, porque a ordem não diz.', fx: [{ xp: 30 }] }, falha: { txt: 'Eles sobem, e os soldados preparam as armas, e você não sabe o que pensar.' } }
      ]
    },
    'lug:m2_vigilia/interior': {
      n: 'O Refeitório das Quatro Cozinhas', variante: 'salao', chamada: 'Entrar no refeitório da guarnição',
      substitui: ['pontos'],
      txt: {
        desc: 'O refeitório da Vigília tem quatro fogões, um em cada canto, e cada império cozinha a sua comida e a come na sua mesa. Mas a mesa do meio, comprida, é de todos, e lá se joga, se bebe e se briga em quatro línguas. Nas paredes, quatro listas de mortos, e debaixo delas, pregada na pedra, uma quinta, com nomes de todos os impérios misturados: os que morreram salvando alguém de outra bandeira.',
        clima: ['Um elfo da Seiva prova a sopa de Ferro e faz careta, e pede mais.', 'Um escrivão dos Espelhos ensina a uma soldada do Coral um jogo de pedrinhas.'],
        sentidos: { cheiro: 'quatro cozinhas: cevada, folha, cominho e peixe seco', som: 'quatro línguas e um riso que é o mesmo em todas', luz: 'quatro fogões e uma lamparina comprida em cima da mesa do meio' },
        gente: 'Soldados de quatro bandeiras, que lá fora são inimigos de morte e aqui dentro jogam dados.'
      },
      pontos: [
        { id: 'mesa', t: 'Sentar na mesa do meio', fx: [{ cura: '1d6' }], txt: 'Alguém de Ferro passa pão de cevada, alguém da Seiva passa uma folha que se come, alguém dos Espelhos passa tâmaras, alguém do Coral passa peixe. Ninguém pergunta de onde você é. Aqui isso é a pergunta menos importante.' },
        { id: 'quinta', t: 'Ler a quinta lista, a dos nomes misturados', txt: 'Um soldado de Ferro que pulou no fosso para tirar um elfo. Uma escrivã dos Espelhos que levou uma flecha pela sargenta do Coral. Duzentos nomes em trezentos anos. No fim da lista, espaço em branco, muito, e um pedaço de carvão pendurado num barbante.' },
        { id: 'dados', t: 'Jogar dados em quatro línguas', teste: { atr: 'sab', cd: 13 }, ok: { txt: 'As regras são de Ferro, a contagem é da Seiva, as apostas são dos Espelhos e a trapaça é do Coral. Você ganha, e cada império paga na própria moeda.', fx: [{ ouro: 7 }] }, falha: { txt: 'Você perde para os quatro ao mesmo tempo, o que, dizem, é a coisa mais rara da Vigília.', fx: [{ ouro: -3 }] } },
        { id: 'quadro', t: 'Ver o quadro de avisos da guarnição', acao: 'quadro' },
        { id: 'descanso', t: 'Descansar num catre de soldado', descanso: 'curto' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'palacio'
    },
    'lug:m2_vigilia/alto': {
      n: 'O Muro de Frente para a Cidade', variante: 'muralha', chamada: 'Subir ao muro da Vigília',
      substitui: ['pontos'],
      txt: {
        desc: 'O muro da Vigília é largo, de pedra enegrecida, com quatro lugares de atirador em cada trecho, um de cada bandeira, lado a lado. Daqui se vê Qal-Vitra inteira, a cem tiros de arco, ardendo, e o portão principal da cidade em brasa, de onde, às vezes, sai uma fila. Os atiradores têm arcos, bestas, lanças e fundas, e não sabem para que lado usá-los.',
        clima: ['Quatro atiradores miram a cidade, e depois, devagar, se entreolham.', 'O calor da cidade chega ao muro como bafo de animal grande.']
      },
      pontos: [
        { id: 'mirar', t: 'Tomar um lugar de atirador e olhar a cidade', txt: 'Do lugar de atirador, a cidade é um alvo do tamanho do mundo. Você entende, depois de um tempo, por que ninguém lembra para que lado atirar: daqui, a cidade não parece inimiga. Parece um lugar onde aconteceu uma coisa que ninguém quer olhar.' },
        { id: 'portao', t: 'Vigiar o portão de onde saem as filas', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'No portão principal, em brasa, uma figura alta de coroa para e olha para o morro. Não sai. Fica ali parada, ardendo, até o sol nascer, e então volta para dentro. Os soldados dizem que é o rei de cinzas, e que ele olha a Vigília todo dia, como quem espera visita.', fx: [{ xp: 30 }] }, falha: { txt: 'Fumaça, brasa e calor, e uma fila parada que não sai nem entra.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_vigilia/subsolo': {
      n: 'Os Quatro Paióis', variante: 'porao', chamada: 'Descer aos paióis da Vigília',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo do forte há quatro paióis, um de cada império, cada um com a sua fechadura, o seu guarda e a sua contagem de flechas, e nenhum soldado entra no paiol do outro. Mas há uma quinta sala, no meio dos quatro, sem fechadura nenhuma, onde se guardam as coisas dos que morreram na Vigília: uma bota, um pente, uma carta que não foi mandada. As quatro bandeiras deixam ali o que é dos seus, e ninguém mexe no que é dos outros.',
        clima: ['Quatro guardas, quatro portas, e nenhum fala com o outro.', 'Na quinta sala, uma carta amarrada com fita verde em cima de uma bota de Ferro.']
      },
      pontos: [
        { id: 'quinta', t: 'Entrar na quinta sala, a das coisas dos mortos', txt: 'Uma bota de Ferro com uma fita élfica no cano. Um espelho de bolso de Sahrim embrulhado num lenço de coral. As coisas dos mortos se misturaram ao longo de trezentos anos, porque ninguém sabe mais o que é de quem, e os soldados que vêm deixar alguma coisa deixam ao lado do que parece de um amigo.' },
        { id: 'contagem', t: 'Ler a contagem de flechas dos quatro paióis', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'As quatro contagens batem há trezentos anos, flecha por flecha, porque cada império conta as do outro também, às escondidas, pela fresta. Na margem do livro de Ferro, alguém escreveu: "eles contam as nossas". Na do Coral: "e nós as deles". A paz da Vigília é uma desconfiança muito bem organizada.', fx: [{ xp: 30 }] }, falha: { txt: 'O guarda do paiol de Ferro fecha o livro e diz que número é coisa do Império.' } },
        { id: 'brasa', t: 'Apagar as brasas que entraram pela grade do paiol', uma: 1, txt: 'Um cheiro de queimado no paiol de Ferro: pela grade de ventilação entraram brasas vivas da encosta, e rolam na direção dos barris. Os quatro guardas gritam em quatro línguas a mesma coisa.', luta: { inim: [['brasa_viva', 4], ['srd_mefite_magma', 2]], ok: { txt: 'A última brasa se apaga a um palmo do barril. Os quatro guardas, que nunca entraram no paiol do outro, estão todos dentro do de Ferro, de balde na mão. Ninguém comenta. Na janta, há uma rodada paga por quatro bandeiras.', fx: [{ xp: 50 }, { rep: 'povo', v: 1 }] } } }
      ],
      encontros: [{ p: 2, g: [['brasa_viva', 3]] }, { p: 1, g: [['espectro', 1]] }],
      luz: 'penumbra', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_vigilia/ceu': {
      n: 'O Céu das Quatro Bandeiras', variante: 'mitico', chamada: 'Olhar o céu sobre o mastro',
      substitui: ['pontos'],
      txt: {
        desc: 'Os soldados da Vigília dizem que, do mastro, se vê quatro céus ao mesmo tempo: a abóbada rebitada de Ferro, a copa de folhas da Seiva, o avesso do espelho de Sahrim e o mar de cima do Coral. Cada um aponta o seu, e todos concordam que o céu sobre Qal-Vitra não é de nenhum dos quatro.',
        clima: ['As quatro bandeiras estalam, e por um instante apontam para o mesmo lado.', 'Um soldado do Coral diz que a chuva rara daqui tem gosto de sal.']
      },
      pontos: [
        { id: 'apontar', t: 'Pedir a cada soldado que aponte o céu dele', txt: 'O de Ferro aponta uma estrela firme e diz que é um rebite. O elfo aponta uma mancha escura e diz que é uma folha. A escrivã dos Espelhos aponta a lua e diz que é um olho. A do Coral aponta a Via das Areias e diz que é espuma. Depois os quatro olham para a cidade, e ninguém aponta nada.' },
        { id: 'luz', t: 'Esperar o crepúsculo virado para o centro do mundo', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'No crepúsculo, para o lado do centro do mundo, o céu fica dourado demais, e do alto do mastro se ouve, muito longe, um canto de três vozes que diz a mesma palavra três vezes. Os quatro soldados do muro param ao mesmo tempo. Ninguém comenta.', fx: [{ xp: 30 }] }, falha: { txt: 'O crepúsculo é laranja, como todo crepúsculo do Cinzal.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       A VIDRARIA
       ================================================================== */
    'lug:m2_vidraria': {
      txt: {
        desc: 'As oficinas da Vidraria são galpões abertos de um lado, cheios de fornos de barro onde o fogo de Qal-Vitra arde em potes, sem lenha. Os vidreiros sopram por canudos de ferro compridos, e o vidro sai laranja, pesado, e fica morno para sempre. Nas prateleiras esfriam copos, contas, lanternas e, nos fundos, espelhos grandes para as casas ricas de Sahrim, que começam todos aqui.',
        clima: ['Um vidreiro sopra, e a bolha incha na ponta do canudo como fruta.', 'A primeira bolha da fornada é quebrada no chão, em honra de Thenef.', 'Um espelho recém-polido, nos fundos, mostra por um instante uma rua que não é esta.'],
        sentidos: { cheiro: 'vidro quente, areia e cinza', som: 'sopros, o tilintar das prateleiras e o estalo do vidro esfriando', luz: 'a luz laranja dos fornos e o brilho de mil peças nas prateleiras' },
        gente: 'Vidreiros de lábios em cicatriz de tanto soprar aquele fogo, polidores, mercadores de Sahrim de túnica clara e anéis de prata, e aprendizes que juram que alguns espelhos guardam o último grito de quem queimou.'
      },
      historia: {
        fundacao: 'A Vidraria foi fundada pelos vidreiros que fugiram de Qal-Vitra na noite do fogo, com os canudos de soprar nas mãos, e que voltaram um ano depois para roubar da própria cidade o fogo para os fornos. Eles juraram nunca soprar um espelho. Os netos deles soprariam milhares.',
        ferida: 'O vidro feito com o fogo da cidade guarda o que a cidade viu. Os espelhos mais bonitos de Mil Espelhos saíram daqui, e alguns, nos primeiros dias, mostram a noite do fogo. A regra da casa é quebrar e enterrar, mas espelho que grita vende bem.',
        agora: 'Os mercadores de Sahrim compram trezentas peças por vez, e não querem saber o que os espelhos mostram, só que mostrem. Os vidreiros velhos quebram às escondidas o que os novos vendem, e a Vidraria vive de dois ofícios que brigam.',
        segredo: 'No fundo da oficina mais velha há um cemitério de espelhos, quebrados e enterrados de pé, com a face para baixo. Os vidreiros enterram ali, de madrugada, cada espelho que grita, e põem em cima um caco de telha com uma data. Há milhares de datas, e todas são a mesma noite.',
        quem: [
          { n: 'Rebeca Canudo', papel: 'vidreira velha, guardiã do cemitério de espelhos', quer: 'que nenhum espelho que grita chegue a Mil Espelhos', teme: 'que um dia o cemitério fique cheio' },
          { n: 'Levi Bolha', papel: 'aprendiz que sopra a primeira bolha de cada fornada', quer: 'soprar um vidro sem fogo de Qal-Vitra, com lenha comum, e ver se é vidro de verdade', teme: 'ouvir um grito no vidro que ele mesmo soprou' }
        ]
      },
      pontos: [
        { id: 'soprar', t: 'Pedir para soprar uma bolha de vidro', teste: { sv: 'con', cd: 13 }, ok: { txt: 'O vidro na ponta do canudo é pesado e vivo, e você sopra até ele inchar, laranja, como fruta. O mestre corta, gira, e entrega na sua mão uma conta de vidro que vai ficar morna para sempre.', fx: [{ ouro: 4 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Você sopra para dentro em vez de para fora, e o calor queima a boca, e o vidro murcha na ponta do canudo.', fx: [{ dano: '1d4', t: 'fogo' }] } },
        { id: 'espelho', t: 'Olhar um espelho recém-polido nos fundos', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'No espelho, uma rua em chamas, de noite, e um homem de avental no meio dela, gritando sem som. Ele vê você. Para de gritar. Olha um tempo, e faz um gesto com a mão, como quem pede: quebra. Você chama a vidreira velha.', fx: [{ xp: 30 }, { flag: 'amb_vid_grito' }] }, falha: { txt: 'O grito do espelho não tem som, mas você ouve do mesmo jeito, por dentro, a noite inteira.', fx: [{ cond: 'amedrontado' }] } },
        { id: 'loja', t: 'Comprar nas oficinas', loja: 'brasa' }
      ]
    },
    'lug:m2_vidraria/interior': {
      n: 'O Sopro', variante: 'taverna', chamada: 'Entrar n’O Sopro',
      substitui: ['pontos'],
      txt: {
        desc: 'A taverna da Vidraria é toda de vidro: as mesas, os bancos, os copos, as lamparinas, até a porta, feita de garrafas de fundo para fora. Tudo é morno, porque todo vidro daqui é morno para sempre, e no inverno do deserto os vidreiros vêm aqui se esquentar no banco. O taverneiro diz que a casa nunca precisou de fogo, e que nunca quis.',
        clima: ['Um copo vazio na mesa tilinta sozinho, e ninguém olha.', 'A luz das lamparinas de vidro faz o chão inteiro brilhar em cores.'],
        sentidos: { cheiro: 'cerveja de pão e areia', som: 'vidro em vidro, o tempo todo', luz: 'cores, por todo lado, de garrafas e lamparinas' },
        gente: 'Vidreiros, mercadores de Sahrim que vieram buscar encomenda, e polidores de mãos rachadas.'
      },
      pontos: [
        { id: 'banco', t: 'Sentar no banco de vidro morno', fx: [{ cura: '1d4' }], txt: 'O banco esquenta as costas como pedra de sol. Um vidreiro velho do lado diz que este banco foi soprado no primeiro ano, com a primeira brasa roubada, e que às vezes, quando ele senta, sente uma mão no ombro. "Mão de vidreiro", diz. "Não dá medo."' },
        { id: 'mercador', t: 'Ouvir o mercador de Sahrim encomendar espelhos', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'Ele encomenda trezentas peças e paga adiantado. Quando o vidreiro avisa que alguns podem mostrar coisas, ele sorri: "Em Mil Espelhos tudo mostra coisas. Ninguém vai notar mais algumas." O vidreiro fica olhando o dinheiro muito tempo.', fx: [{ xp: 20 }] }, falha: { txt: 'Eles falam de preço e prazo, e o mercador baixa a voz quando você chega perto.' } },
        { id: 'rumores', t: 'Ouvir as conversas de vidro', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir n’O Sopro', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_vidraria/subsolo': {
      n: 'O Cemitério de Espelhos', variante: 'camara', chamada: 'Descer ao cemitério de espelhos',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo da oficina mais velha, uma câmara cavada na areia dura onde os espelhos que gritam são enterrados de pé, de face para a terra, cada um com um caco de telha em cima e uma data. São milhares, em fileiras, como um campo de pedras de túmulo, e todas as datas são a mesma noite. Às vezes, um vibra, e o chão inteiro canta baixo.',
        clima: ['Um espelho enterrado vibra, e os vizinhos vibram junto.', 'Uma telha com data cai, e alguém, lá em cima, sente.']
      },
      pontos: [
        { id: 'enterrar', t: 'Ajudar a vidreira velha a enterrar um espelho', se: { flag: 'amb_vid_grito' }, uma: 1, fx: [{ cond: 'abencoado' }, { rep: 'povo', v: 1 }], txt: 'Vocês descem com o espelho enrolado em pano, cavam, e o enterram de face para a terra. A vidreira escreve a data na telha: a mesma de todas. Depois diz, baixo, o nome de uma rua de Qal-Vitra, para que o homem do espelho saiba onde está.' },
        { id: 'escutar', t: 'Encostar a mão na terra e escutar o canto dos espelhos', teste: { sv: 'sab', cd: 15 }, ok: { txt: 'Milhares de vozes sem som, todas da mesma noite, e por baixo delas uma voz só, de mulher, rouca, que não grita: lê. Lê uma carta, frase por frase, a carta em que a cidade disse não. Você decora uma frase. "Não pagaremos com o que nos faz ser."', fx: [{ xp: 40 }, { flag: 'amb_vid_carta' }] }, falha: { txt: 'O canto entra pela mão e sobe pelo braço, e você o solta com o coração disparado.', fx: [{ cond: 'amedrontado' }] } },
        { id: 'roubar', t: 'Desenterrar um espelho para vender', uma: 1, fx: [{ ouro: 25 }, { trevas: 1 }], txt: 'Você desenterra de madrugada, sem ninguém ver. O espelho é bonito e pesado, e um mercador de Sahrim pagaria o que você pedisse. Quando você o embrulha, sente pelo pano, na palma, uma mão do outro lado batendo devagar.' }
      ],
      encontros: [{ p: 1, g: [['reflexo', 2]] }, { p: 1, g: [['espectro', 1]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_vidraria/alto': {
      n: 'O Telhado das Chaminés', variante: 'telhado', chamada: 'Subir ao telhado da oficina',
      substitui: ['pontos'],
      txt: {
        desc: 'O telhado da Vidraria é uma floresta de chaminés de barro que soltam fumaça clara, e entre elas os aprendizes deixam as peças esfriar ao vento. Daqui se vê o caminho dos potes, da Carvoaria até os fornos, e para o outro lado a estrada para o Poço, por onde passam as carroças fechadas.',
        clima: ['Uma lanterna de vidro esfria ao vento e muda de laranja para verde.', 'Uma carroça fechada passa lá embaixo, e os aprendizes param de assobiar.']
      },
      pontos: [
        { id: 'pecas', t: 'Ajudar os aprendizes a virar as peças ao vento', txt: 'Copos, contas e lanternas, centenas, que têm de ser viradas a cada tanto para esfriar por igual. Um aprendiz conta que, quando o vento vem de Qal-Vitra, as peças esfriam com outra cor, e que essas ninguém vende: guardam, e chamam de "peças da casa".' },
        { id: 'carroca', t: 'Contar as carroças fechadas que passam para o Poço', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Três numa manhã. Cada uma com quatro guardas, um de cada bandeira. Na última, uma mão pela fresta segura uma conta de vidro da Vidraria, e a solta na estrada. Um aprendiz desce correndo para pegar, e volta com ela fechada no punho, sem dizer nada.', fx: [{ xp: 20 }] }, falha: { txt: 'A fumaça das chaminés tapa a estrada, e você só ouve as rodas.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },

    /* ==================================================================
       O POÇO DAS BRASAS
       ================================================================== */
    'lug:m2_poco_brasas': {
      txt: {
        desc: 'O Poço das Brasas é um buraco redondo na rocha negra, largo como uma praça, cercado por estacas de ferro tortas de calor. Lá do fundo sobe uma luz alaranjada e um som que demora a fazer sentido: gente. Muita gente, gritando, gemendo, às vezes cantando, há tanto tempo que as vozes se misturaram num zumbido só. Aqui os quatro impérios jogam os condenados que não querem enforcar, afogar, esquecer nem secar.',
        clima: ['Uma carroça para na beira, e um escrivão lê uma sentença para ninguém.', 'Do fundo, o zumbido de vozes muda de tom, como se alguém lá embaixo tivesse rido.', 'As estacas de ferro estalam, tortas, quentes ao toque.'],
        sentidos: { cheiro: 'rocha quente, ferro e o cheiro de muita gente junta', som: 'o zumbido do fundo, que não para', luz: 'laranja, de baixo para cima, como o rosto de quem olha uma fogueira' },
        gente: 'Quatro guardas, um de cada bandeira, um escrivão de sentenças, e às vezes uma família parada na beira, olhando para baixo, procurando uma voz conhecida no zumbido.'
      },
      pontos: [
        { id: 'sentenca', t: 'Ouvir o escrivão ler uma sentença', txt: '"Por furto de fogo imperial." "Por moeda falsa dos quatro reis." "Por desacato às quatro coroas." O escrivão lê para ninguém, como quem lê o tempo. Depois os guardas levam o condenado até a borda. Ninguém aqui é morto, diz a lei. Só jogado.' },
        { id: 'familia', t: 'Ficar com a família que procura uma voz no fundo', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'No meio do zumbido, por um instante, uma voz de mulher canta um verso de uma canção de carvoeiro, clara, e para. A família inteira se agarra na beira. "É ela", diz um rapaz. "Ainda canta." Ninguém sabe se isso é bom.', fx: [{ xp: 25 }] }, falha: { txt: 'O zumbido é um só, de mil vozes. A família agradece a sua companhia e continua procurando.' } },
        { id: 'corda', t: 'Jogar uma corda para o fundo, para ver se alguém segura', teste: { per: 'atletismo', cd: 14 }, ok: { txt: 'A corda desce até o fim e fica pendurada na luz laranja. Muito tempo depois, alguém puxa: duas vezes, devagar, e solta. Quando você recolhe, a ponta da corda está queimada, e amarrado nela há um caco de vidro com uma palavra riscada: obrigado.', fx: [{ xp: 30 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Um guarda de Ferro segura o seu braço. "Corda no Poço é fuga", diz, sem raiva. "Fuga é Poço." E solta.', fx: [{ rep: 'ferro', v: -1 }] } }
      ]
    },
    'lug:m2_poco_brasas/ceu': {
      n: 'O Céu Visto do Fundo', variante: 'mitico', chamada: 'Olhar o céu da beira do Poço',
      substitui: ['pontos'],
      txt: {
        desc: 'Da beira do Poço não se olha para cima: olha-se para baixo, para a luz laranja, e só depois de um tempo os olhos lembram do céu. Os condenados lá embaixo, dizem os guardas, veem o céu como um círculo azul do tamanho de uma moeda, e cantam para ele todas as manhãs, quando o sol passa pela boca.',
        clima: ['Ao meio-dia, o sol passa pela boca do Poço, e o zumbido do fundo vira canto.', 'Um falcão circula sobre o Poço e não desce.']
      },
      pontos: [
        { id: 'meio_dia', t: 'Esperar o sol passar pela boca do Poço', txt: 'Quando o sol passa, o zumbido do fundo muda, e por um minuto vira uma canção só, de mil vozes, desafinada e enorme. Os quatro guardas tiram o capacete, sem combinar. Depois o sol passa, e a canção volta a ser zumbido, e os guardas põem o capacete.' },
        { id: 'falcao', t: 'Seguir com os olhos o falcão que não desce', teste: { per: 'natureza', cd: 13 }, ok: { txt: 'É um falcão branco, raro no Cinzal, da cor do gavião de Sahr. Circula três vezes sobre o Poço e vai embora para o norte. Os guardas dos Espelhos se ajoelham quando ele passa; os outros três olham para eles como para doidos.', fx: [{ xp: 15 }] }, falha: { txt: 'O falcão some no brilho do céu, e você fica com o sol nos olhos.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },
    'lug:m2_poco_brasas/subsolo': {
      n: 'A Descida do Poço', variante: 'gruta', chamada: 'Descer pela parede do Poço',
      substitui: ['pontos'],
      acesso: { teste: { per: 'atletismo', cd: 15 }, fechado: 'A parede do Poço é de rocha negra, quente, lisa de trezentos anos de mãos tentando subir. Descer sem corda é jogar-se, e os guardas estão olhando.' },
      txt: {
        desc: 'A parede do Poço tem saliências, nichos e grutas laterais onde se escondem os condenados que conseguiram subir um pouco e não mais. Quanto mais fundo, mais quente, e a luz laranja vem de baixo como de dentro de uma boca. Lá no fundo, ninguém morre, e ninguém para de queimar.',
        clima: ['Num nicho da parede, alguém sentado acena para você, educado.', 'O calor sobe em ondas, e a rocha queima as mãos através das luvas.'],
        sentidos: { cheiro: 'rocha quente e cabelo queimado', som: 'o zumbido, agora com palavras', luz: 'laranja, de baixo, forte' }
      },
      pontos: [
        { id: 'nicho', t: 'Falar com quem está sentado no nicho', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'É uma carvoeira de mãos amarradas, que conseguiu subir até aqui. Diz que vendeu fogo a uma aldeia do norte que não podia pagar o preço dos impérios. Que lá embaixo é igual a aqui em cima, só que mais honesto. Pede água. Você dá. Ela pede que você não a tire: diz que no Poço pelo menos ela sabe o que é.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'Ela não responde. Fica olhando para o círculo de céu lá em cima, com a cara de quem conta.' } },
        { id: 'masmorra', t: 'Descer até o Fundo do Poço', acao: 'masmorra', k: 'mas', desc: 'Masmorra · O Fundo do Poço' }
      ],
      luz: 'penumbra', perigo: 2, musica: 'masmorra'
    },

    /* ==================================================================
       O MOSTEIRO DA CINZA FRIA
       ================================================================== */
    'lug:m2_mosteiro_cinza': {
      txt: {
        desc: 'O Mosteiro da Cinza Fria é baixo, de pedra cinzenta, cercado por um campo enorme de covinhas do tamanho de uma mão. Milhares. Cada uma tem um caco de telha espetado, com um nome escrito a carvão. Os monges andam entre elas de vassoura e peneira, recolhendo a cinza que o vento traz de Qal-Vitra, separando o que é osso e enterrando uma pitada de cada vez, com uma oração e um nome.',
        clima: ['Um monge peneira uma pitada de cinza contra o sol e acha um ossinho.', 'O vento traz mais cinza, e os monges agradecem, porque há mais trabalho.', 'Um caco de telha cai, e um monge corre para espetar de novo.'],
        sentidos: { cheiro: 'cinza fria, como lareira de inverno', som: 'vassouras, peneiras e uma oração curta repetida mil vezes', luz: 'cinzenta, mansa, a única luz do Cinzal que não é laranja' },
        gente: 'Monges de vassoura e peneira, alegres de um jeito tranquilo, e peregrinos que vêm dar nomes às pitadas.'
      },
      historia: {
        fundacao: 'O mosteiro foi fundado por uma vidreira de Qal-Vitra que estava fora da cidade na noite do fogo e voltou para achar só cinza. Ela começou a varrer a cinza da própria rua, separar os ossos e enterrar, e outros vieram ajudar, e ficaram.',
        ferida: 'Os nomes dos mortos de Qal-Vitra foram apagados por decreto, e a cinza de cada morto precisa de um nome, ou não descansa. Por isso os monges inventam os nomes, um por pitada, e escrevem tudo num livro grosso. Há três séculos ainda não terminaram a primeira rua.',
        agora: 'A Inspetoria dos Espelhos acha que inventar nome é lembrar, e lembrar é crime, e vem de tempos em tempos buscar o livro. Os monges escondem o livro, entregam um falso, e voltam a varrer.',
        segredo: 'Os nomes inventados não são tão inventados assim. A fundadora sabia de cor os nomes da rua dela, e o primeiro livro começa com eles, verdadeiros. Os monges mais velhos dizem que, às vezes, quando inventam um nome, a cinza esfria na mão, e eles sabem que acertaram.',
        quem: [
          { n: 'o abade', papel: 'monge de peneira, alegre e tranquilo', quer: 'terminar a primeira rua antes de morrer', teme: 'que o livro seja levado e os nomes voltem a ser só cinza' },
          { n: 'Irmã Quézia', papel: 'escrivã do Livro das Pitadas', quer: 'achar, nos nomes inventados, os que esfriam a mão', teme: 'que a Inspetoria descubra o livro de verdade, escondido no forno' }
        ]
      },
      pontos: [
        { id: 'nome', t: 'Dar um nome a uma pitada de cinza', txt: 'O monge peneira, separa um ossinho, enterra numa covinha e espera. Você diz um nome. Ele escreve num caco de telha, espeta, e repete o nome em voz alta, uma vez, como quem apresenta alguém. Depois agradece e passa para a próxima pitada.' },
        { id: 'esfriar', t: 'Segurar a cinza na mão enquanto pensa no nome', teste: { per: 'religiao', cd: 15 }, ok: { txt: 'Você pensa em vários nomes. Num deles, a cinza na sua mão esfria, de repente, como neve. O monge do lado arregala os olhos e corre para a irmã escrivã, que escreve o nome no livro com uma marca do lado: acertou.', fx: [{ xp: 40 }, { cond: 'abencoado' }] }, falha: { txt: 'A cinza fica morna como sempre. O monge diz que tudo bem, que nome inventado também descansa, e escreve.' } },
        { id: 'varrer', t: 'Pegar uma vassoura e varrer com os monges', teste: { atr: 'con', cd: 12 }, ok: { txt: 'Horas de vassoura e peneira, e o vento traz cinza nova a cada hora. No fim do dia, vocês avançaram uma casa na primeira rua. O abade diz que é muito. Ele está sendo gentil. Está sendo sincero também.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'A cinza entra nos olhos, no nariz, na garganta, e você passa a tarde tossindo e os monges passam a tarde trazendo água.' } }
      ]
    },
    'lug:m2_mosteiro_cinza/interior': {
      n: 'A Sala do Livro das Pitadas', variante: 'nave', chamada: 'Entrar na sala do mosteiro',
      substitui: ['pontos'],
      txt: {
        desc: 'A sala do mosteiro é simples: bancos de pedra, uma mesa comprida e, em cima dela, aberto, um livro grosso de capa de couro com milhares de nomes. É o Livro das Pitadas, ou um deles: há um falso, para a Inspetoria, e outro, o verdadeiro, que fica escondido. Na parede, o primeiro caco de telha do mosteiro, com um nome que foi o primeiro e é verdadeiro.',
        clima: ['Uma pena arranha o livro e escreve mais um nome.', 'O vento sopra pela porta e levanta a cinza do chão, que os monges deixam ficar.'],
        sentidos: { cheiro: 'cinza, couro e chá ralo', luz: 'a luz cinzenta da porta aberta' },
        gente: 'Monges, a irmã escrivã, e às vezes uma inspetora dos Espelhos de túnica de prata, sentada no banco, esperando o livro.'
      },
      pontos: [
        { id: 'livro', t: 'Ler as primeiras páginas do livro aberto', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'O livro aberto começa no meio de uma rua. É o falso: os nomes são bons, mas a tinta é nova demais. A irmã escrivã vê que você percebeu e põe o dedo nos lábios. Depois, com o mesmo dedo, aponta o forno de pão.', fx: [{ flag: 'amb_most_forno' }, { xp: 25 }] }, falha: { txt: 'Nomes e mais nomes, numa letra bonita. Você não percebe nada, e a irmã escrivã fica contente com isso.' } },
        { id: 'forno', t: 'Olhar dentro do forno de pão, apagado', se: { flag: 'amb_most_forno' }, uma: 1, fx: [{ xp: 30 }], txt: 'Embrulhado em pano, dentro do forno frio, o livro verdadeiro. A primeira página tem cinquenta nomes, na letra de alguém que tremia: os vizinhos da fundadora, de verdade. O último da página é o dela mesma, escrito por outra mão, depois.' },
        { id: 'cha', t: 'Tomar chá com os monges', descanso: 'curto' },
        { id: 'templo', t: 'Rezar com os monges pelas pitadas', acao: 'templo' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'templo'
    },
    'lug:m2_mosteiro_cinza/subsolo': {
      n: 'O Ossário das Pitadas', variante: 'ossuario', chamada: 'Descer ao ossário do mosteiro',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo do mosteiro, os ossinhos que os monges separam da cinza são guardados em caixas de barro pequenas, uma por pitada, com o nome inventado na tampa. São centenas de milhares, em prateleiras cavadas na rocha, e o ossário inteiro cheira a cinza fria e a pão. É o lugar mais calmo do Cinzal.',
        clima: ['Uma caixinha de barro treme na prateleira, e depois sossega.', 'O silêncio é tão grande que se ouve a cinza assentando.']
      },
      pontos: [
        { id: 'caixa', t: 'Ler os nomes das caixinhas', txt: 'Nomes de todo tipo, de todas as línguas, porque os monges vêm de todo lugar e inventam com a língua que têm. Uma prateleira inteira de nomes de Ferro, outra de nomes élficos, outra de nomes do mar. Os mortos de Qal-Vitra descansam com nomes que nunca tiveram, de povos que os queimaram.' },
        { id: 'inquieto', t: 'Acalmar uma caixinha que treme', teste: { per: 'religiao', cd: 13 }, ok: { txt: 'Você diz o nome da tampa em voz alta, devagar, e a caixinha para de tremer. Um monge que desceu atrás de você diz que às vezes é só isso: alguém precisa dizer o nome em voz alta, uma vez, para valer.', fx: [{ cond: 'abencoado' }] }, falha: { txt: 'A caixinha treme mais, e outras tremem junto, e uma coisa fria passa pelo corredor entre as prateleiras.', fx: [{ cond: 'amedrontado' }] } }
      ],
      encontros: [{ p: 1, g: [['espectro', 1]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_mosteiro_cinza/alto': {
      n: 'O Campanário Sem Sino', variante: 'campanario', chamada: 'Subir ao campanário do mosteiro',
      substitui: ['pontos'],
      txt: {
        desc: 'O mosteiro tem um campanário, mas não tem sino: os monges dizem que não há som que valha a pena tocar sobre um campo de mortos. Lá de cima se vê o campo de covinhas até perder de vista, cada uma com o seu caco de telha, como um campo de trigo cinzento, e no horizonte a cidade que ainda queima e manda mais cinza.',
        clima: ['O vento passa pelo campanário vazio com um som de sino que não toca.', 'O campo de covinhas brilha de leve quando o sol bate nos cacos de telha.']
      },
      pontos: [
        { id: 'campo', t: 'Olhar o campo de covinhas lá de cima', txt: 'Daqui dá para ver que as covinhas não estão ao acaso: seguem a planta de Qal-Vitra. Rua por rua, casa por casa. A primeira rua está quase pronta. O resto da cidade, desenhado em covinhas vazias, espera cinza.' },
        { id: 'sino', t: 'Perguntar aos monges por que não há sino', txt: '"Houve", diz um monge velho. "Uma gente de túnica cinzenta veio comprar. Pagou bem. Levou para a cidade, para derreter." Ele olha para o horizonte. "Depois disso decidimos que sino não. Que o vento toca."' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },

    /* ==================================================================
       O CAMPO DOS VIDRADOS
       ================================================================== */
    'lug:m2_vidrados': {
      txt: {
        desc: 'O Campo dos Vidrados começa de repente, como uma multidão parada. Centenas de estátuas de vidro escuro, do tamanho de gente, todas viradas para o mesmo lado, para longe da cidade, no meio de uma corrida que parou: uma velha de saia levantada, um cão no meio do pulo, um homem de braços abertos como quem pede para alguém esperar. Por dentro do vidro, dá para ver a forma dos ossos. Metade do campo já foi quebrada e vendida a peso.',
        clima: ['Uma marreta bate em vidro, longe, e um pedaço de alguém cai.', 'O vento passa entre as estátuas e assobia nas bocas abertas.', 'Uma estátua tem flores secas aos pés, trazidas por alguém.'],
        sentidos: { cheiro: 'vidro e pó', som: 'marretas, carroças e o assobio do vento nas bocas de vidro', luz: 'o sol atravessa as estátuas e projeta no chão sombras coloridas de gente correndo' },
        gente: 'Catadores com marretas e carroças, que vendem o vidro para a Vidraria, e velhas do Posto que vêm sentar ao pé das estátuas dos tataravós e não deixam quebrar.'
      },
      pontos: [
        { id: 'sombra', t: 'Olhar as sombras coloridas das estátuas no chão', txt: 'Ao meio-dia, o sol atravessa o vidro e projeta na areia as sombras de todos, coloridas, correndo. As sombras parecem mais vivas que as estátuas. Uma das sombras, a do homem de braços abertos, tem uma figura a mais: alguém que ele esperava, e que não chegou a tempo de virar vidro.' },
        { id: 'catadores', t: 'Convencer os catadores a pular uma estátua', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'Você paga, ou argumenta, ou os dois, e os catadores pulam a estátua de uma mulher carregando um velho nas costas. O chefe deles cospe no chão e diz que é sentimental, e que vai voltar no mês que vem. Mas não hoje.', fx: [{ ouro: -3 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O chefe dos catadores ri: "Vidro é vidro." E manda os homens seguirem para a próxima.' } },
        { id: 'flores', t: 'Deixar alguma coisa aos pés de uma estátua', uma: 1, fx: [{ cond: 'abencoado' }], txt: 'Você deixa o que tem: uma tâmara, um pedaço de pão, uma conta. Uma velha sentada na base de outra estátua vê, e acena, e diz o nome da estátua que você escolheu, alto, como quem apresenta: "Esse era o Simeão, o que vendia figo."' }
      ]
    },
    'lug:m2_vidrados/alto': {
      n: 'O Ombro da Estátua Maior', variante: 'torre', chamada: 'Subir no ombro da maior estátua',
      substitui: ['pontos'],
      txt: {
        desc: 'A maior estátua do campo é de um homem alto carregando outro nas costas, inclinado para a frente, com um pé no ar, e dá para subir pelas costas dele até o ombro. Lá de cima se vê o campo inteiro: todos correndo para o mesmo lado, para longe da cidade, e o lado para onde correm é o mar.',
        clima: ['O vidro do ombro é morno, como pele.', 'Dali se vê a linha verde do mar, longe, para onde todos corriam.']
      },
      pontos: [
        { id: 'mar', t: 'Olhar para onde todos corriam', txt: 'Para o mar. Para a praia que naquela noite virou vidro também. Os que chegaram até lá estão lá, dizem os pescadores, e saem da água um por ano. Daqui, o campo parece uma corrida que ainda não acabou.' },
        { id: 'rosto', t: 'Olhar o rosto do homem carregado', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'O homem carregado não está com medo. Está de olhos abertos, olhando para trás, para a cidade, com a boca entreaberta, como quem diz alguma coisa a alguém que ficou. Ele não estava fugindo: estava se despedindo.', fx: [{ xp: 25 }] }, falha: { txt: 'O vidro escuro, de perto, é só vidro, e o sol nele cega.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_vidrados/subsolo': {
      n: 'O Porão da Casa de Campo', variante: 'porao', chamada: 'Descer ao porão de uma casa soterrada',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'No meio do campo, a cinza cobriu uma casa de campo, e o porão dela ainda está inteiro, com jarros, ferramentas e uma escada que sobe para lugar nenhum. Aqui se esconderam os que não correram, na noite do fogo, e ainda estão aqui: não de vidro, mas de cinza, sentados, abraçados, e se desfazem com o ar da porta.',
        clima: ['O ar da porta entra, e uma figura de cinza se desfaz, devagar.', 'Um jarro de vinho inteiro brilha na tocha.']
      },
      pontos: [
        { id: 'fechar', t: 'Fechar a porta e deixá-los em paz', txt: 'Você fecha a porta devagar, antes que mais alguém se desfaça. Do lado de fora, põe uma pedra em cima, e risca nela, para que os catadores saibam: aqui não. Talvez respeitem. Talvez não. A pedra fica.' },
        { id: 'jarro', t: 'Pegar o jarro de vinho inteiro', fx: [{ ouro: 10 }, { trevas: 1 }], txt: 'O vinho tem trezentos anos e está bom. Quando você sobe com ele, o ar da porta entra, e a última figura de cinza, a que estava mais perto do jarro, se desfaz também.' }
      ],
      encontros: [{ p: 1, g: [['srd_fogo_fatuo', 2]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },

    /* ==================================================================
       O PORTO CINZA
       ================================================================== */
    'lug:m2_porto_cinza': {
      txt: {
        desc: 'Porto Cinza é um amontoado de casas de pau sobre pedras pretas, numa enseada onde a cinza que o vento traz cai no mar e forma uma nata cinzenta, grossa, que não afunda nunca. Os barcos são pintados de preto, as redes saem cinzentas da água, e os pescadores têm a pele cinzenta também, e os olhos vermelhos de sal e de fuligem. Daqui saem as barcas que levam ouro derretido a quem pagar, e voltam com o que ninguém quer em terra.',
        clima: ['Um barco preto entra no porto sem lanterna e sem barulho.', 'A nata do mar ondula como lençol estendido.', 'Uma rede sai da água cinzenta, cheia de peixes cinzentos.'],
        sentidos: { cheiro: 'peixe, sal, piche e cinza molhada', som: 'cordas rangendo, remos na nata e gaivotas que gritam rouco', luz: 'cinzenta, de sol filtrado por nuvem baixa' },
        gente: 'Pescadores de pele cinzenta, barqueiros que não perguntam nada, contrabandistas de todas as coroas e a patroa do cais, que cobra caro e esquece de graça.'
      },
      historia: {
        fundacao: 'Porto Cinza era uma aldeia de pescadores de Qal-Vitra, que na noite do fogo estava no mar e voltou para achar a enseada coberta de cinza. Os pescadores ficaram, porque o peixe ficou, e pintaram os barcos de preto para não mostrar a sujeira.',
        ferida: 'Desde o fogo, o porto vive do que os outros não querem: ouro derretido de contrabando, condenados que fogem, e a barca da última água, que leva para o fundo os queimados que estão perto de levantar, para que não levantem.',
        agora: 'As barcas do Coral vigiam a costa e a Vigília dos Quatro vigia a estrada, e o porto vive no meio dos dois, de janelas fechadas. O comércio cresceu, e com ele os barcos que saem de noite e voltam mais leves.',
        segredo: 'A barca da última água não leva os queimados para o fundo. Leva para uma gruta na costa, perto de onde o mar não devolve nada, onde alguém os recebe. Ninguém do porto sabe quem, e a patroa do cais cobra justamente para não saber.',
        quem: [
          { n: 'Miriã Rede-Cinza', papel: 'pescadora que remenda as redes do porto', quer: 'pescar um dia um peixe de cor, um só', teme: 'o que às vezes vem nas redes e não é peixe' },
          { n: 'Uriel Remo-Preto', papel: 'barqueiro de contrabando, o melhor da enseada', quer: 'juntar ouro para comprar um barco branco e sair do Cinzal', teme: 'as barcas do Coral, que não perguntam antes de afundar' }
        ]
      },
      pontos: [
        { id: 'nata', t: 'Andar pelo cais, olhando a nata do mar', txt: 'A nata é tão grossa que as gaivotas andam por cima dela. Um pescador joga um peixe morto, e o peixe fica boiando na nata, cinzento, como se o mar não quisesse. "O mar daqui aceita pouca coisa", diz ele. "Gente aceita."' },
        { id: 'barca', t: 'Perguntar pela barca da última água', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'A patroa do cais diz o preço, sem baixar a voz, e diz também que não leva ninguém que ainda diz "eu". Depois, mais baixo, sem você perguntar: "Não vai para o fundo. Vai para a gruta. Quem paga não quer saber, e eu não conto. Você agora sabe. Não me faça arrepender."', fx: [{ flag: 'amb_porto_gruta' }, { xp: 25 }] }, falha: { txt: 'A patroa diz o preço e mais nada. "Você tem alguém para levar?" Não tem. Ela vira as costas.' } },
        { id: 'loja', t: 'Negociar no armazém do cais', loja: 'porto' }
      ]
    },
    'lug:m2_porto_cinza/interior': {
      n: 'A Âncora Preta', variante: 'taverna', chamada: 'Entrar n’A Âncora Preta',
      substitui: ['pontos'],
      txt: {
        desc: 'A taverna do porto é um casco de barco virado de cabeça para baixo sobre pedras, com uma âncora preta pendurada na porta. Dentro, o teto é a quilha, e as mesas são tampas de barril. Contrabandistas de todas as coroas bebem lado a lado, e a regra é a do mar: ninguém pergunta o que o outro carrega, ninguém conta o que viu.',
        clima: ['Um contrabandista do Coral e um de Ferro brindam sem se olhar.', 'O casco range quando o vento bate, como se ainda estivesse no mar.'],
        sentidos: { cheiro: 'peixe frito, rum de tâmara e piche', som: 'cordas, risos roucos e uma concertina', luz: 'lamparinas de óleo de peixe' },
        gente: 'Pescadores, contrabandistas, barqueiros e marujos sem bandeira.'
      },
      pontos: [
        { id: 'peixe', t: 'Comer peixe cinzento frito', fx: [{ cura: '1d6' }], txt: 'É cinzento por fora e branco por dentro, e é bom, salgado de cinza. O taverneiro diz que o peixe daqui não tem gosto de nada, e que é por isso que todo mundo gosta: em Porto Cinza, nada também é sabor.' },
        { id: 'barqueiro', t: 'Contratar um barqueiro para uma travessia sem perguntas', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'O barqueiro mede você, depois mede a sua bolsa, e aceita. Diz que leva para qualquer lugar da costa, de noite, sem lanterna, e que, se uma barca branca do Coral aparecer, vocês vão aprender a nadar na nata.', fx: [{ xp: 15 }] }, falha: { txt: 'Ele diz que hoje não, que a lua está alta e as barcas brancas estão olhando.' } },
        { id: 'rumores', t: 'Ouvir o que se diz debaixo da quilha', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir n’A Âncora Preta', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_porto_cinza/alto': {
      n: 'O Mastro de Vigia', variante: 'torre', chamada: 'Subir no mastro de vigia do porto',
      substitui: ['pontos'],
      txt: {
        desc: 'Um mastro velho fincado na pedra mais alta do porto, com uma cesta de vigia lá em cima, de onde se vê a enseada, a costa de pedra preta e, no mar, as velas brancas das barcas do Coral, que patrulham sem chegar perto. À noite, do mastro, se vê também a luz vermelha do farol na ponta do cabo.',
        clima: ['Uma vela branca aparece no horizonte e fica parada.', 'O vento do mar balança a cesta como um berço.']
      },
      pontos: [
        { id: 'velas', t: 'Contar as barcas do Coral no horizonte', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Três velas brancas, paradas, longe. E uma quarta, mais perto, sem vela, só remos, vindo para a enseada no escuro. Não é do Coral. Você grita para baixo, e o porto inteiro apaga as lanternas.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'O mar brilha e confunde. Velas, ondas, gaivotas, tudo branco.' } },
        { id: 'farol', t: 'Olhar a luz vermelha do farol do cabo', txt: 'É a única luz da costa, baixa e vermelha. As barcas do Coral, dizem os pescadores, têm ordem de não olhar para ela. Daqui do mastro, você vê uma das velas brancas virar de bordo para não ficar de frente para o farol.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_porto_cinza/subsolo': {
      n: 'A Gruta do Contrabando', variante: 'gruta', chamada: 'Descer à gruta debaixo do cais',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo do cais, a maré entra numa gruta de pedra preta onde os contrabandistas guardam o que não pode subir ao porto de dia: barris, caixas de ouro derretido, armas de quatro coroas. A água é cinzenta e morna, e a gruta continua para dentro, estreitando, na direção de um lugar onde o mar não devolve nada.',
        clima: ['A maré sobe, e a água cinzenta lambe as caixas.', 'Do fundo da gruta vem um som de barco, mas não há barco nenhum à vista.']
      },
      pontos: [
        { id: 'caixas', t: 'Examinar as caixas de contrabando', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Ouro derretido de Qal-Vitra em barras sem selo, armas com a marca de quatro arsenais, e uma caixa de potes de brasa, lacrados, com uma etiqueta: "para o fundo". Os potes estão quietos. Quietos demais.', fx: [{ ouro: 10 }] }, falha: { txt: 'Uma tampa se abre e um contrabandista sai de dentro da caixa, de faca na mão.' } },
        { id: 'fundo', t: 'Seguir a gruta até onde ela estreita', se: { flag: 'amb_porto_gruta' }, txt: 'A gruta estreita, desce, e termina numa praia pequena de pedra, onde uma barca preta está encalhada. Na areia, pegadas: de gente ardendo, que andou até a água, e de outra gente, de pés descalços, que veio buscar. As pegadas descalças voltam para dentro da rocha, por uma fresta.' },
        { id: 'luta', t: 'Enfrentar os contrabandistas que guardam a gruta', uma: 1, txt: 'Quatro contrabandistas sem bandeira, que não gostam de visita e gostam menos de testemunha.', luta: { inim: [['bandido', 3], ['capitao_bandido', 1]], ok: { txt: 'Os contrabandistas fogem pela água, e deixam para trás um barril de rum de tâmara e uma bolsa de moedas de quatro coroas.', fx: [{ ouro: 16 }, { xp: 40 }] } } }
      ],
      encontros: [{ p: 2, g: [['bandido', 3]] }, { p: 1, g: [['srd_merrow', 1]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },

    /* ==================================================================
       A SARJETA DE OURO
       ================================================================== */
    'lug:m2_sarjeta_ouro': {
      txt: {
        desc: 'A leste de Qal-Vitra a pedra se abre numa ravina estreita, e pelo fundo dela escorre, há trezentos anos, um fio de ouro derretido que nunca para. Desce devagar, brilhando como um pavio, e endurece nas pedras em dobras que parecem cera de vela. O calor bate no rosto como a boca de um forno, e as turmas de catadores mais ricas e mais violentas do Cinzal trabalham ali de luvas de couro encharcado.',
        clima: ['Um gancho solta uma dobra de ouro frio da pedra, e três catadores olham ao mesmo tempo.', 'O fio de ouro brilha mais forte quando o vento vem da cidade.', 'Uma pedra rola da borda da ravina, e todo mundo pega a faca antes de olhar.'],
        sentidos: { cheiro: 'metal quente e couro molhado fervendo', som: 'o chiado do ouro escorrendo e ganchos raspando pedra', luz: 'o fio de ouro, que ilumina a ravina como uma vela comprida' },
        gente: 'Turmas de catadores de luva molhada e dente de ouro, chefes de balança no cinto, e ninguém de fora a menos de um tiro de pedra, se puder evitar.'
      },
      pontos: [
        { id: 'aproximar', t: 'Chegar perto sem levar uma pedrada', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'Você para a um tiro de pedra, levanta as mãos e mostra que estão vazias, e bate o pé duas vezes no chão, como os catadores fazem com o gancho: estou aqui, não vim roubar. O chefe da turma ri com a boca cheia de ouro e deixa você chegar.', fx: [{ flag: 'amb_sarj_entrou' }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Uma pedra passa a um palmo da sua cabeça. A segunda não passa.', fx: [{ dano: '1d6', t: 'cont' }] } },
        { id: 'catar', t: 'Catar ouro frio nas dobras da pedra', se: { flag: 'amb_sarj_entrou' }, teste: { atr: 'des', cd: 14 }, ok: { txt: 'Com o gancho emprestado, você solta uma dobra de ouro do tamanho de uma unha. O chefe pesa na balança, divide pela turma, e o seu quinhão é pouco e é ouro.', fx: [{ ouro: 9 }] }, falha: { txt: 'O gancho escorrega, e a sua luva encosta no fio. O couro molhado ferve na hora, e a mão sente o calor através dele.', fx: [{ dano: '1d8', t: 'fogo' }] } },
        { id: 'lei', t: 'Perguntar a lei da Sarjeta', txt: '"O que se cata é de quem catou, e se divide na balança", diz o chefe. "O que cai no fio é do fio. E quem cai no fio..." Ele mostra o próprio braço, onde uma pulseira de ouro endurecido não sai mais. "Fica com um pouco de ouro para sempre."' }
      ]
    },
    'lug:m2_sarjeta_ouro/alto': {
      n: 'A Borda da Ravina', variante: 'muralha', chamada: 'Subir à borda da ravina',
      substitui: ['pontos'],
      txt: {
        desc: 'Da borda da ravina se vê o fio de ouro inteiro, descendo de Qal-Vitra como uma veia acesa, até sumir numa curva rumo ao mar. As turmas rivais ficam em pontos diferentes da borda, olhando umas às outras, e quem tem a parte mais alta do fio tem o ouro mais quente e mais puro.',
        clima: ['Duas turmas rivais se medem de borda a borda, sem palavra.', 'O fio de ouro faz uma curva e brilha como pulseira.']
      },
      pontos: [
        { id: 'turmas', t: 'Contar as turmas e os pontos de cada uma', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Quatro turmas, quatro trechos do fio, e uma trégua frágil que depende de uma coisa só: nenhuma turma passa do trecho da outra. Uma delas está se preparando para passar. Os homens estão afiando ganchos que não servem para ouro.', fx: [{ xp: 25 }] }, falha: { txt: 'Muita gente, muito ouro, muito sol. Você não entende quem é de quem.' } },
        { id: 'veia', t: 'Seguir com os olhos o fio até a cidade', txt: 'O fio sai de um rasgo nos muros de Qal-Vitra, e dali vem descendo, há trezentos anos, sem parar, sem esfriar. Os catadores dizem que é o tesouro do rei escorrendo da Torre. Os monges dizem que é a cidade sangrando. Ninguém para de catar.' }
      ],
      luz: 'dia', perigo: 1, musica: 'alto',
      encontros: [{ p: 1, g: [['s_catador', 3]] }]
    },
    'lug:m2_sarjeta_ouro/subsolo': {
      n: 'O Leito do Fio', variante: 'mina', chamada: 'Descer pelas fendas debaixo do fio',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo da ravina o ouro que escorreu pelas fendas por três séculos formou galerias de paredes douradas, frias e lisas, como o interior de uma joia. É o lugar mais rico do Cinzal e o mais perigoso, porque as turmas desconfiam de quem desce, e porque o ouro, aqui embaixo, ainda está quente por dentro e às vezes escorre de novo.',
        clima: ['Uma parede de ouro estala e solta um fio quente.', 'O seu reflexo nas paredes douradas é bonito demais.']
      },
      pontos: [
        { id: 'ouro', t: 'Raspar ouro da parede dourada', teste: { per: 'atletismo', cd: 15 }, ok: { txt: 'Você raspa um punhado de lascas de ouro frio antes que a parede comece a chiar. Sobe com elas no bolso e com o coração na boca.', fx: [{ ouro: 20 }] }, falha: { txt: 'A parede chia, e o ouro de dentro escorre pela fenda que você abriu, direto para a sua mão.', fx: [{ dano: '2d6', t: 'fogo' }] } },
        { id: 'luta', t: 'Enfrentar a turma que desceu atrás de vocês', uma: 1, txt: 'Catadores de gancho e dente de ouro, que não gostam de quem raspa o que é deles.', luta: { inim: [['s_catador', 4], ['srd_salamandra', 1]], ok: { txt: 'A turma recua, e a salamandra que eles trouxeram presa numa corrente foge para dentro do ouro. Os catadores saem jurando pela lança de Dashar que vão voltar.', fx: [{ xp: 60 }, { ouro: 12 }] } } }
      ],
      encontros: [{ p: 2, g: [['s_catador', 3]] }, { p: 1, g: [['srd_salamandra', 1]], nv: [6, 10] }, { p: 1, g: [['srd_elemental_fogo', 1]], nv: [7, 10] }],
      luz: 'penumbra', perigo: 2, musica: 'masmorra'
    },

    /* ==================================================================
       A FORNALHA DOS OURIVES
       ================================================================== */
    'lug:m2_fornalha_ourives': {
      txt: {
        desc: 'A Fornalha dos Ourives é uma rua de oficinas baixas, encostadas umas nas outras, com chaminés de barro que soltam uma fumaça amarela e doce. Lá dentro, homens e mulheres de pulmão chiado refundem o ouro catado em Qal-Vitra e batem moedas dos quatro impérios, perfeitas, com a cara de cada imperador. Todo mundo sabe. Ninguém prova. Os cunhos mudam de esconderijo a cada noite.',
        clima: ['Um martelo bate num cunho, e uma moeda de Ferro cai brilhando.', 'A fumaça amarela passa pela rua e todo mundo tosse junto.', 'Um ourives moço guarda alguma coisa embrulhada em pano debaixo da roupa e sai andando depressa.'],
        sentidos: { cheiro: 'fumaça amarela e doce, de cadinho, que gruda na garganta', som: 'martelos, tosses e o tilintar de moedas novas caindo em bacias', luz: 'a luz laranja dos cadinhos pelas portas abertas' },
        gente: 'Ourives de pulmão chiado que morrem cedo, catadores que trazem o ouro, inspetores de todas as coroas que vêm procurar cunhos, e compradores que pagam com moeda verdadeira por moeda falsa.'
      },
      historia: {
        fundacao: 'Os primeiros ourives da Fornalha eram de Qal-Vitra e cunhavam a moeda da cidade, que não existe mais. Depois do fogo, começaram a cunhar a moeda de quem a queimou, com a cara dos imperadores, perfeita, como vingança pequena e lucrativa.',
        ferida: 'A fumaça dos cadinhos mata devagar, e os ourives raramente passam dos quarenta. Os inspetores dos quatro impérios vêm de tempos em tempos, e quando acham um cunho, sobem doze ourives na forca do Posto, de uma vez.',
        agora: 'Há moeda falsa da Fornalha em todos os reinos, e os inspetores sabem que os quatro tesouros já não conseguem distinguir a falsa da verdadeira. Alguns dizem que a moeda falsa é a única que ainda vale o que diz.',
        segredo: 'Os cunhos não são escondidos em lugar nenhum: são passados de mão em mão pelos forasteiros de pele inteira, que os inspetores não revistam, sem que os forasteiros saibam. Metade dos viajantes que passam pela Fornalha carrega um cunho sem saber.',
        quem: [
          { n: 'Tobit Cadinho', papel: 'mestre ourives, o melhor gravador de caras de imperador', quer: 'gravar, uma vez, a cara de alguém que não seja imperador', teme: 'o dia em que a tosse não parar' },
          { n: 'Inspetor Varro Mancal', papel: 'inspetor de moeda de Ferro, que volta todo ano', quer: 'achar um cunho e voltar para casa promovido', teme: 'que a moeda do salário dele seja falsa também' }
        ]
      },
      pontos: [
        { id: 'moeda', t: 'Comparar uma moeda falsa com uma verdadeira', teste: { per: 'investigacao', cd: 16 }, ok: { txt: 'Depois de muito olhar, você acha: na moeda falsa, o imperador tem uma ruga a mais na testa, minúscula. Na verdadeira, não. O ourives que mostrou ri e diz que a falsa é que está certa: o imperador envelheceu, a casa da moeda é que não percebeu.', fx: [{ xp: 30 }] }, falha: { txt: 'As duas são iguais. Exatamente iguais. Talvez as duas sejam falsas.' } },
        { id: 'tosse', t: 'Levar água a um ourives que não para de tossir', fx: [{ rep: 'povo', v: 1 }], txt: 'Ele bebe em goles pequenos, entre uma tosse e outra, e agradece com a mão. Tem trinta anos e parece ter sessenta. Mostra o cunho em que trabalha, a cara de uma imperatriz, perfeita, e diz que é a coisa mais bonita que fez e que nunca vai poder assinar.' },
        { id: 'embrulho', t: 'Verificar se alguém enfiou alguma coisa na sua bolsa', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Um embrulho de pano pesado que não estava lá de manhã. Dentro, um cunho de moeda das Marés. Você não sabe quando, nem quem. Pode devolver na oficina certa, ou deixar na rua, ou levar.', fx: [{ flag: 'amb_forn_cunho' }] }, falha: { txt: 'Nada de estranho na bolsa, até onde você vê.' } },
        { id: 'loja', t: 'Negociar na rua da Fornalha', loja: 'brasa' }
      ]
    },
    'lug:m2_fornalha_ourives/interior': {
      n: 'O Cadinho', variante: 'taverna', chamada: 'Entrar n’O Cadinho',
      substitui: ['pontos'],
      txt: {
        desc: 'A taverna da Fornalha tem uma regra: aqui só se paga com moeda verdadeira, e o taverneiro morde cada moeda na frente do freguês, com um dente de ouro que ele mesmo diz ser falso. As paredes são cobertas de moedas pregadas, uma de cada imperador de três séculos, e os ourives apostam qual delas é falsa.',
        clima: ['O taverneiro morde uma moeda, e a taverna inteira espera o veredito.', 'Um ourives tosse, e outro passa a caneca de água sem olhar.'],
        sentidos: { cheiro: 'fumaça amarela que entra pela porta e cerveja de tâmara', som: 'tosses, apostas e moedas mordidas', luz: 'o brilho das moedas pregadas nas paredes' },
        gente: 'Ourives, catadores, inspetores de folga e compradores discretos.'
      },
      pontos: [
        { id: 'apostar', t: 'Apostar qual moeda da parede é falsa', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'Você aponta uma moeda de Sahrim com o espelho do Imperador. O taverneiro arranca da parede, morde, e anuncia: verdadeira. Silêncio. Depois ri: "As falsas são as outras todas." E paga a aposta.', fx: [{ ouro: 8 }] }, falha: { txt: 'Você aponta uma, e todos riem: é a única que todo mundo sabe que é verdadeira, a do avô do taverneiro.', fx: [{ ouro: -2 }] } },
        { id: 'inspetor', t: 'Pagar uma cerveja ao inspetor de folga', teste: { per: 'persuasao', cd: 14 }, ok: { txt: 'Ele bebe e reclama: há trinta anos procura cunhos e só acha ourives mortos. Depois baixa a voz e confessa que paga o próprio aluguel com moeda da Fornalha, porque é a que o senhorio aceita sem morder.', fx: [{ xp: 20 }] }, falha: { txt: 'Ele bebe a cerveja e pergunta, educado, o que você carrega na bolsa.' } },
        { id: 'rumores', t: 'Ouvir as apostas e os boatos', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir n’O Cadinho', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_fornalha_ourives/subsolo': {
      n: 'Os Esconderijos dos Cunhos', variante: 'porao', chamada: 'Descer aos porões da Fornalha',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo das oficinas há porões ligados por passagens estreitas, cheios de buracos na parede onde os cunhos já estiveram e não estão mais. Os ourives passam a noite mudando os cunhos de buraco, e há tantos buracos que nem eles sabem quais estão cheios. A fumaça amarela desce também, e assenta no chão como poeira de ouro.',
        clima: ['Um buraco na parede, vazio, ainda morno.', 'Passos rápidos numa passagem ao lado, e um embrulho que troca de mão.']
      },
      pontos: [
        { id: 'buracos', t: 'Procurar um cunho escondido nos buracos', teste: { per: 'investigacao', cd: 16 }, ok: { txt: 'No vigésimo buraco, um cunho de moeda de Sahrim, com o espelho sem rosto do Imperador. É perfeito. Você pode deixá-lo, devolver ao mestre ourives, ou levar ao inspetor, que pagaria bem e subiria doze ourives na forca.', fx: [{ flag: 'amb_forn_cunho_sahrim' }, { xp: 30 }] }, falha: { txt: 'Buracos vazios, uns depois dos outros, e a fumaça amarela na garganta.', fx: [{ cond: 'envenenado' }] } },
        { id: 'troca', t: 'Seguir os passos que trocam o embrulho de mão', txt: 'Na passagem ao lado, um ourives entrega um embrulho a outro, que entrega a um terceiro, que o põe no bolso de um viajante adormecido num banco do porão. O viajante não acorda. Amanhã ele vai embora da Fornalha com um cunho, e nenhum inspetor vai revistar a pele inteira dele.' }
      ],
      encontros: [{ p: 1, g: [['bandido', 2]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },

    /* ==================================================================
       O PORTÃO DOS QUATRO SELOS
       ================================================================== */
    'lug:m2_portao_selos': {
      txt: {
        desc: 'A porta sul de Qal-Vitra tem duas folhas de ferro mais altas que uma casa, e o ferro ainda está morno na palma da mão. Na fresta entre as folhas, em fila, os quatro selos de bronze da noite do fogo: o martelo de Ferro, a folha da Seiva, o olho-espelho de Sahrim e o coral do Véu, intactos há trezentos anos. Nenhum império quer ser o primeiro a quebrar o seu. E do outro lado, de tempos em tempos, alguém bate.',
        clima: ['Três batidas lentas, uma pausa, duas rápidas, do outro lado do ferro.', 'A ronda da Vigília passa, e cada soldado confere só o próprio selo.', 'Uma velha catadora sentada ao lado do portão nem levanta a cabeça.'],
        sentidos: { cheiro: 'ferro morno e bronze', som: 'as batidas, e o silêncio de quem espera a próxima', luz: 'o sol duro na folha de ferro e a fresta escura no meio' },
        gente: 'A ronda da Vigília dos Quatro, catadores que passam ao largo, e uma velha que senta junto ao portão todo dia com uma moringa no colo.'
      },
      pontos: [
        { id: 'bater', t: 'Responder às batidas do outro lado', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Você bate de volta: três lentas, uma pausa, duas rápidas. Do outro lado, silêncio. Depois, uma batida só, fraca, como quem encosta a testa no ferro. A velha do lado levanta a cabeça pela primeira vez e olha para você.', fx: [{ xp: 30 }, { flag: 'amb_portao_respondeu' }] }, falha: { txt: 'Você bate errado, e do outro lado as batidas param, e não voltam naquele dia.' } },
        { id: 'selos', t: 'Examinar os quatro selos de bronze', txt: 'Intactos, mas não iguais: o de Ferro está polido de tanto o soldado passar o dedo; o da Seiva, coberto de um musgo que não cresce em lugar nenhum do Cinzal; o de Sahrim, riscado de leve, como se alguém tivesse tentado ler; o do Véu, úmido, sempre, como se o mar estivesse do outro lado.' },
        { id: 'velha', t: 'Sentar com a velha da moringa', txt: '"Todo dia, nessa hora, há trezentos anos", ela diz. "Sempre igual. Os velhos diziam que é uma mulher, e que ela quer sal." Oferece água da moringa. Quando você bebe, ela diz o nome dela, e pergunta o seu, e guarda.' }
      ]
    },
    'lug:m2_portao_selos/alto': {
      n: 'Os Arcos de Ronda', variante: 'muralha', chamada: 'Subir aos arcos de ronda do portão',
      substitui: ['pontos'],
      txt: {
        desc: 'Acima do portão, os arcos de ronda da muralha de Qal-Vitra ainda estão de pé, enegrecidos, com as ameias derretidas como vela. Daqui se vê, de um lado, o Termo dos Selos até o mar e, do outro, por dentro, a rua que leva ao portão, em brasa, e quem bate.',
        clima: ['O calor de dentro da cidade sobe pelos arcos como chaminé.', 'Uma ameia derretida pinga, de vez em quando, uma gota de pedra.']
      },
      pontos: [
        { id: 'dentro', t: 'Olhar para dentro, para quem bate', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'Do lado de dentro, encostada no ferro, uma mulher queimada, de pé, de testa na porta, com uma mão aberta, como quem pede alguma coisa para pôr nela. Na palma, um resto branco: sal. Ela pede sal há trezentos anos, para salgar alguém que está no colo dela, e que você não consegue ver direito.', fx: [{ xp: 40 }, { flag: 'amb_portao_viu' }] }, falha: { txt: 'O calor sobe, os olhos ardem, e você só vê brasa.', fx: [{ dano: '1d6', t: 'fogo' }] } },
        { id: 'sal', t: 'Jogar sal por cima do portão', se: { flag: 'amb_portao_viu' }, uma: 1, fx: [{ cond: 'abencoado' }, { rep: 'povo', v: 1 }], txt: 'Você joga um punhado de sal por cima do arco. Lá embaixo, do lado de dentro, a mão aberta se fecha. As batidas param. A velha da moringa, do lado de fora, começa a chorar sem barulho. No dia seguinte, na hora de sempre, as batidas voltam: mais fracas, e só duas.' }
      ],
      luz: 'penumbra', perigo: 1, musica: 'alto',
      encontros: [{ p: 1, g: [['inquieto_chamas', 2]] }]
    },
    'lug:m2_portao_selos/subsolo': {
      n: 'A Galeria Debaixo do Portão', variante: 'masmorra', chamada: 'Descer à galeria debaixo do portão',
      substitui: ['pontos'],
      txt: {
        desc: 'Por baixo da soleira do portão corre uma galeria de escoamento que os construtores de Qal-Vitra fizeram para as chuvas e que os quatro impérios esqueceram de selar. É estreita, quente, e o chão é de vidro derretido que escorreu da cidade, e ela passa por baixo dos selos, para o outro lado.',
        clima: ['O vidro do chão estala sob o peso.', 'De cima, através da pedra, chegam as batidas, mais altas aqui.']
      },
      pontos: [
        { id: 'selos', t: 'Ver por baixo os quatro selos', txt: 'Da galeria, por uma fresta, dá para ver a parte de baixo dos selos. E a parte de baixo do selo de Sahrim está rachada, de fora a fora, há muito tempo, e alguém colou a rachada com cera. O selo está intacto por cima. Por baixo, não.' },
        { id: 'masmorra', t: 'Entrar pelos Arcos do Portão', acao: 'masmorra', k: 'mas', desc: 'Masmorra · Os Arcos do Portão' }
      ],
      luz: 'trevas', perigo: 2, musica: 'masmorra'
    },
    'lug:m2_portao_selos/ceu': {
      n: 'O Céu dos Dois Lados', variante: 'aereo', chamada: 'Olhar o céu sobre o portão',
      substitui: ['pontos'],
      txt: {
        desc: 'Sobre o portão, o céu se divide numa linha que ninguém desenhou: do lado de fora, cinzento de cinza; do lado de dentro, laranja de brasa. A linha passa bem em cima dos quatro selos, e os catadores dizem que é ali que o mundo dos vivos termina, e que o céu de dentro é outro céu.',
        clima: ['Uma nuvem atravessa a linha e muda de cor no meio.', 'Um pássaro voa para dentro da cidade e não volta.']
      },
      pontos: [
        { id: 'linha', t: 'Olhar a linha entre os dois céus', txt: 'É nítida como corte de faca. Do lado de fora, uma estrela tímida; do lado de dentro, nenhuma. A velha da moringa diz que, quando a cidade apagar, a linha some, e que ela vai estar aqui para ver, de um jeito ou de outro.' },
        { id: 'passaro', t: 'Seguir o pássaro que voa para dentro', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'O pássaro atravessa a linha e por um instante vira brasa, e depois cinza, e depois, lá dentro, continua voando, cinzento, devagar, e pousa no ombro de alguém de pé junto ao portão. Você não sabe se viu isso. A velha diz que viu também.', fx: [{ xp: 20 }] }, falha: { txt: 'O pássaro some no laranja.' } }
      ],
      luz: 'penumbra', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       A PRAIA DE VIDRO
       ================================================================== */
    'lug:m2_praia_vidro': {
      txt: {
        desc: 'A Praia de Vidro é verde e cortante: na noite do fogo, o calor que desceu de Qal-Vitra fundiu a areia, e o mar nunca conseguiu desfazer o que o fogo fez. As ondas quebram com barulho de louça. Na beira a água é morna, e os pescadores do Cinzal andam de tamancos de madeira grossa catando os peixes que o calor cozinha vivos.',
        clima: ['Uma onda quebra no vidro com um estrondo de pratos caindo.', 'Um pescador de tamancos cata um peixe cozido e põe no cesto.', 'No raso, uma forma escura de gente, debaixo d’água, parada, olhando para a terra.'],
        sentidos: { cheiro: 'sal, peixe cozido e vidro molhado', som: 'louça quebrando, sem parar', luz: 'verde, de vidro, e o sol refletido em mil cacos' },
        gente: 'Pescadores de tamancos grossos, que vendem os peixes cozidos e o vidro do que sai do mar, uma vez por ano, para a Vidraria.'
      },
      pontos: [
        { id: 'tamancos', t: 'Calçar tamancos e andar na beira', teste: { atr: 'des', cd: 12 }, ok: { txt: 'O vidro range sob a madeira, e você aprende a andar como os pescadores, sem levantar muito o pé. Cata dois peixes cozidos. Estão bons. Tudo no Cinzal que cozinha sozinho está bom.', fx: [{ cura: '1d4' }] }, falha: { txt: 'O tamanco escorrega, e o vidro da praia corta onde a madeira não cobre.', fx: [{ dano: '1d6', t: 'cort' }] } },
        { id: 'raso', t: 'Olhar a forma escura parada no raso', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'É de vidro, de gente, e está de pé, de frente para a terra, com uma mão fechada contra o peito. Os pescadores dizem que todo ano sai um, e que a Vidraria paga bem. Este ainda não saiu. Está esperando a vez, ou esperando alguém.', fx: [{ xp: 20 }] }, falha: { txt: 'O sol nos cacos cega você, e a forma some.' } }
      ]
    },
    'lug:m2_praia_vidro/alto': {
      n: 'A Duna de Vidro da Ponta', variante: 'torre', chamada: 'Subir na duna de vidro da ponta da praia',
      substitui: ['pontos'],
      txt: {
        desc: 'Na ponta da praia o fogo fundiu uma duna inteira, que ficou de pé, verde e transparente, como uma onda que endureceu antes de quebrar. Dá para subir pela parte de trás, e lá de cima a praia é um espelho verde que vai até a Sarjeta, e o mar, em frente, tem formas escuras paradas no raso, dezenas, todas olhando para a terra.',
        clima: ['O sol atravessa a duna de vidro e a sombra dela no chão é verde.', 'Dezenas de formas escuras no raso, imóveis.']
      },
      pontos: [
        { id: 'contar', t: 'Contar as formas paradas no raso', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Quarenta e três. Os pescadores dizem que sai um por ano. Faltam quarenta e três anos para o mar devolver todos os que correram para ele naquela noite. Um pescador velho diz que vai esperar.', fx: [{ xp: 15 }] }, falha: { txt: 'O brilho embaralha tudo, e você perde a conta no vinte.' } },
        { id: 'duna', t: 'Olhar através da duna de vidro', txt: 'Dentro do vidro da duna, presa, há uma onda de verdade: espuma, um peixe no meio do salto, uma alga. O fogo pegou o mar no meio do movimento. Os pescadores dizem que a duna é a última onda de Qal-Vitra.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_praia_vidro/subsolo': {
      n: 'O Raso dos Que Correram', variante: 'gruta', chamada: 'Entrar no raso, debaixo da água morna',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo da água morna, o fundo é de vidro também, e as formas escuras dos que correram para o mar estão de pé, a poucos passos uma da outra, como uma procissão parada. A água é clara, e o sol entra verde. Cada um tem uma mão fechada contra o peito, e dentro de algumas mãos brilha uma coisa pequena e dourada.',
        clima: ['Um peixe passa entre as formas e nenhuma se mexe.', 'Uma mão de vidro brilha dourada por dentro quando o sol bate.']
      },
      pontos: [
        { id: 'mao', t: 'Olhar o que brilha dentro de uma mão fechada', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Dentro do vidro da mão, um anel de ouro, pequeno, e uma mecha de cabelo enrolada nele. Não é tesouro: é a coisa que cada um levou na corrida, a que não quis largar. Você sobe sem tocar em nada.', fx: [{ xp: 30 }] }, falha: { txt: 'A água morna entra nos olhos, e o sal arde, e você sobe sem ter visto.' } },
        { id: 'empurrar', t: 'Empurrar uma das formas para a praia, para a Vidraria pagar', uma: 1, fx: [{ ouro: 18 }, { trevas: 1 }], txt: 'A forma é pesada e cede. Na praia, ela fica de pé na beira, pingando, de mão fechada. Os pescadores aplaudem e chamam a carroça. Quando o martelo da Vidraria bate, a mão se abre.' }
      ],
      encontros: [{ p: 1, g: [['srd_tubarao_cacador', 1]] }],
      luz: 'penumbra', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_praia_vidro/ceu': {
      n: 'O Céu Verde', variante: 'aereo', chamada: 'Olhar o céu da praia de vidro',
      substitui: ['pontos'],
      txt: {
        desc: 'Na Praia de Vidro, ao entardecer, o sol baixo bate na praia verde e o céu inteiro fica verde por um instante, e os pescadores param o que estão fazendo para olhar. Dizem que é o único momento do dia em que o Cinzal tem outra cor que não seja cinza ou laranja, e que quem vê o céu verde não queima naquela semana.',
        clima: ['O céu fica verde, e todos os pescadores param ao mesmo tempo.', 'Uma gaivota passa verde contra o céu verde.']
      },
      pontos: [
        { id: 'verde', t: 'Esperar o céu ficar verde', fx: [{ cond: 'abencoado' }], txt: 'Acontece de repente: o sol toca a linha do mar, a praia acende, e o céu fica verde de ponta a ponta, por um tempo do tamanho de um suspiro. Os pescadores tiram o chapéu. Depois volta o cinza, e eles voltam aos peixes, contentes.' },
        { id: 'estrela', t: 'Procurar estrelas no céu do mar', txt: 'Do lado do mar, longe da cidade, a cinza é mais fina, e às vezes, de madrugada, aparece uma estrela. Os pescadores daqui, dizem os do Posto, são os únicos do Cinzal que já viram uma. Eles não contam isso a ninguém, e dizem que é por educação.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       A ALDEIA DOS APAGADORES
       ================================================================== */
    'lug:m2_apagadores': {
      txt: {
        desc: 'A Aldeia dos Apagadores é uma fila. Da beira do mar até a estrada de Qal-Vitra, gente de todas as idades passa baldes de água salgada de mão em mão, e na ponta da fila as carroças de areia esperam a vez. Fazem isso há trezentos anos e nunca apagaram uma única brasa. Dizem que, no dia em que pararem, o fogo sai da cidade.',
        clima: ['Um balde passa de mão em mão, e a água que derrama faz lama no caminho.', 'Alguém na fila canta um verso, e a fila inteira responde o seguinte.', 'Uma carroça de areia range no fim da fila, esperando a vez que nunca chega.'],
        sentidos: { cheiro: 'água salgada, areia molhada e suor', som: 'baldes, o canto da fila e o mar ao fundo', luz: 'sol de costa e, no fim da fila, o laranja da cidade' },
        gente: 'Os apagadores, de ombros fortes e mãos calejadas de alça de balde, que se revezam na fila e vivem de alga, peixe da beira e teimosia.'
      },
      historia: {
        fundacao: 'Os primeiros apagadores foram os sobreviventes que saíram correndo da cidade na noite do fogo e chegaram ao mar. No dia seguinte, encheram baldes e voltaram para apagar. Os netos deles ainda estão voltando.',
        ferida: 'Trezentos anos de balde e nenhuma brasa apagada. Gerações nasceram e morreram na fila, e a aldeia nunca plantou, nunca construiu casa de pedra, nunca fez outra coisa. Quem para de carregar é posto para a duna, sem cantiga.',
        agora: 'O velho chefe morreu de velhice com um balde nas mãos, e pela lei o novo chefe é quem carregar mais baldes num dia. Mas uma moça subiu numa carroça e disse que tem alga na praia e peixe na beira, e que é hora de viver. A fila parou para ouvir, pela primeira vez em trezentos anos.',
        segredo: 'Os apagadores mais velhos sabem que o fogo não sai da cidade se eles pararem: sabem porque um dia, há cem anos, a fila parou por uma noite inteira, por causa de uma tempestade, e nada aconteceu. Decidiram não contar, porque a fila é a única coisa que eles têm.',
        quem: [
          { n: 'Naamá Alça-Gasta', papel: 'apagadora velha, a mais antiga da fila', quer: 'que a fila continue, porque sem ela não sabe quem é', teme: 'que os jovens descubram o que aconteceu na noite da tempestade' },
          { n: 'Gedeão Balde-Novo', papel: 'rapaz forte que quer ser o novo chefe', quer: 'carregar mais baldes que todos e ser respeitado', teme: 'que a moça da carroça tenha razão' },
          { n: 'Abigail Areia', papel: 'carroceira da areia, no fim da fila', quer: 'chegar uma vez, uma só, até a cidade, e jogar a areia', teme: 'que a vez dela nunca chegue' }
        ]
      },
      pontos: [
        { id: 'fila', t: 'Entrar na fila e passar baldes', teste: { atr: 'for', cd: 12 }, ok: { txt: 'O ritmo pega depressa: pega, vira, passa. A fila canta, e você aprende o verso. No fim da tarde, os braços não são seus, e a velha do lado diz que você carregou bem, e que podia ficar. Ela está falando sério.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'Você derruba um balde, e a fila inteira para, e a velha do lado diz "trezentos anos", e a fila recomeça.' } },
        { id: 'carroca', t: 'Ouvir a moça em cima da carroça de areia', txt: '"Trezentos anos e nenhuma brasa! Nossos avós morreram carregando, nossos pais vão morrer carregando. Tem alga na praia, tem peixe na beira. Vamos viver!" Os velhos respondem com a lei. Os jovens não respondem. Mas também não pegam o balde.' },
        { id: 'velha', t: 'Perguntar a uma apagadora velha se o fogo sai mesmo da cidade', teste: { per: 'intuicao', cd: 16 }, ok: { txt: 'Ela fica muito tempo calada, passando baldes. Depois diz, sem olhar para você: "Uma vez, há cem anos, a fila parou uma noite. Tempestade. Nada aconteceu." Passa mais um balde. "Não conte. A fila é o que a gente tem."', fx: [{ flag: 'amb_apag_segredo' }, { xp: 40 }] }, falha: { txt: '"Sai", ela diz, e passa o balde, e não diz mais nada.' } }
      ]
    },
    'lug:m2_apagadores/interior': {
      n: 'O Balde', variante: 'taverna', chamada: 'Entrar n’O Balde',
      substitui: ['pontos'],
      txt: {
        desc: 'A taverna da aldeia é um galpão de madeira de barco, perto da praia, onde os apagadores do turno da noite descansam os braços e comem alga cozida. Na parede, pendurados, os baldes de todos os chefes da aldeia, trezentos anos de baldes, gastos, remendados, e o último, o do velho que morreu, ainda molhado.',
        clima: ['Alguém massageia os ombros de outro sem que ninguém peça.', 'O balde do velho chefe pinga na parede.'],
        sentidos: { cheiro: 'alga cozida, sal e madeira molhada', som: 'braços estalando, risos cansados e o mar', luz: 'lamparinas de óleo de peixe' },
        gente: 'Apagadores do turno da noite e, num canto, os jovens que não pegaram o balde hoje, conversando baixo.'
      },
      pontos: [
        { id: 'alga', t: 'Comer alga cozida com os apagadores', fx: [{ cura: '1d6' }], txt: 'É verde, salgada e mole, e é tudo o que há. Os apagadores comem rápido para voltar à fila. Um deles diz que, se a moça da carroça vencer, vão ter tempo de pescar, e de aprender a cozinhar outra coisa. Ri, envergonhado, como quem disse um pecado.' },
        { id: 'jovens', t: 'Sentar com os jovens que não pegaram o balde', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'Eles perguntam como é o mundo onde não se carrega balde. Você conta: casas de pedra, roças, festas. Eles ouvem com uma fome que não é de comida. Um deles diz que amanhã não volta para a fila. Outro diz que volta, mas só de manhã.', fx: [{ rep: 'povo', v: 1 }, { xp: 20 }] }, falha: { txt: 'Eles desconfiam de você: forasteiro, pele inteira, de fora da fila. Mudam de assunto.' } },
        { id: 'rumores', t: 'Ouvir o que se diz no turno da noite', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir n’O Balde', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_apagadores/alto': {
      n: 'A Carroça de Areia', variante: 'telhado', chamada: 'Subir na carroça de areia do fim da fila',
      substitui: ['pontos'],
      txt: {
        desc: 'Em cima da carroça de areia do fim da fila, a mais alta da aldeia, se vê a fila inteira: uma linha de gente da beira do mar até a estrada, passando baldes, e no fim da estrada, longe, a cidade que não apaga. Daqui, a fila parece uma veia levando água para um corpo que não quer.',
        clima: ['A fila balança como uma serpente lenta.', 'O laranja da cidade não muda, balde após balde.']
      },
      pontos: [
        { id: 'discurso', t: 'Falar à aldeia de cima da carroça', teste: { per: 'persuasao', cd: 16 }, ok: { txt: 'Você não diz que parem. Diz que revezem: metade carrega, metade vive. A fila para para ouvir. A velha mais antiga, de longe, acena com a cabeça, devagar. Amanhã, pela primeira vez em trezentos anos, metade da aldeia vai pescar.', fx: [{ rep: 'povo', v: 2 }, { xp: 50 }, { flag: 'amb_apag_revezam' }] }, falha: { txt: 'A fila escuta educada, e depois recomeça a passar baldes, e a moça da carroça olha para você com pena.' } },
        { id: 'olhar', t: 'Olhar a fila até o fim', txt: 'No fim da fila, perto da estrada, o último apagador vira o balde no chão, porque a cidade é longe demais para chegar com água. A água escorre de volta, pela vala, para o mar. Trezentos anos de água indo e voltando. Ninguém acha isso estranho. Você acha.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_apagadores/subsolo': {
      n: 'A Vala de Volta', variante: 'esgoto', chamada: 'Descer à vala por onde a água volta',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'A água que os apagadores despejam no fim da fila volta para o mar por uma vala funda, coberta de tábuas, que os avós cavaram. Lá embaixo, trezentos anos de água salgada desenharam na terra um leito liso, e no leito estão os baldes que caíram, as alças que quebraram, e os nomes que alguém riscou nas tábuas de cima, por dentro.',
        clima: ['A água passa pelos pés, morna do caminho.', 'Um balde velho rola na correnteza e para.']
      },
      pontos: [
        { id: 'tabuas', t: 'Ler os nomes riscados nas tábuas', txt: 'São os nomes dos que foram postos para a duna por terem parado de carregar. Alguém da aldeia desce aqui, às escondidas, e risca o nome de cada um, para que fiquem com a fila de algum jeito. A letra é sempre a mesma, e é de uma velha.' },
        { id: 'balde', t: 'Recolher um balde velho da correnteza', fx: [{ xp: 10 }], txt: 'É de madeira, com alça de corda, e no fundo, entalhado, um nome e uma data de duzentos anos atrás. Você o leva para cima, e uma apagadora o reconhece pelo nome: era do bisavô dela. Ela o pendura na parede d’O Balde, entre os dos chefes.' }
      ],
      encontros: [{ p: 1, g: [['srd_rato_gigante', 2]] }, { p: 1, g: [['srd_gosma_cinzenta', 1]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },

    /* ==================================================================
       O FAROL DE BRASA
       ================================================================== */
    'lug:m2_farol_brasa': {
      txt: {
        desc: 'O Farol de Brasa é uma torre de pedra na ponta oeste do Cinzal. No alto, numa gaiola de ferro, arde uma brasa de Qal-Vitra que nunca apaga, e a luz dela, vermelha e baixa, é a única que se vê do mar em toda a costa sul. Os navios do Coral têm ordem de não olhar para ela. O faroleiro, um catador velho de mãos enfaixadas e riso fácil, diz que alguém precisa ver o caminho, mesmo que seja proibido.',
        clima: ['A luz vermelha gira devagar sobre o mar, e uma vela branca vira de bordo.', 'O vento do mar bate na torre e a gaiola de ferro canta.', 'Na pedra da base, alguém deixou flores de sal para o faroleiro.'],
        sentidos: { cheiro: 'sal, pedra e brasa', som: 'o mar nas pedras e a gaiola de ferro cantando no vento', luz: 'a luz vermelha e baixa do alto, que pinta a espuma de rosa' },
        gente: 'O faroleiro, pescadores que trazem peixe em troca de luz, e, de vez em quando, famílias que chegam do mar de madrugada, molhadas, guiadas pela luz.'
      },
      pontos: [
        { id: 'faroleiro', t: 'Perguntar ao faroleiro por que mantém a luz', txt: '"Porque é a única que se vê", diz, e ri. "Se fosse a segunda, eu dormia." Depois, sério: as ilhas pequenas do sul mandam barcos de famílias fugindo do Tributo do mar na lua nova, pelos recifes. Sem a luz, acham as pedras antes da praia. "Alguém precisa ver o caminho. Até proibido."' },
        { id: 'flores', t: 'Ler o que está escrito nas flores de sal da base', txt: 'Flores feitas de sal cristalizado em barbante, de presente, com nomes de gente das ilhas riscados nas pétalas. Os que chegaram vivos deixam uma flor. Há centenas, e as mais velhas já viraram pedra.' },
        { id: 'barco', t: 'Esperar na praia o barco da lua nova', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'De madrugada, um barco pequeno, sem vela, sai da escuridão guiado pela luz vermelha e encalha na areia. Três mulheres, dois velhos e um homem de mãos enormes descem molhados e se ajoelham na praia. O faroleiro desce com cobertores. Você ajuda a puxar o barco.', fx: [{ rep: 'povo', v: 2 }, { xp: 30 }] }, falha: { txt: 'A noite passa sem barco. O faroleiro diz que é bom sinal: ou ninguém precisou fugir, ou acharam outro caminho.' } }
      ]
    },
    'lug:m2_farol_brasa/alto': {
      n: 'A Gaiola da Brasa', variante: 'torre', chamada: 'Subir à gaiola da brasa',
      substitui: ['pontos'],
      txt: {
        desc: 'No alto da torre, a gaiola de ferro guarda a brasa: uma pedra de fogo do tamanho de uma cabeça, vermelha por dentro, que pulsa devagar como coração. O calor é forte, mas não insuportável, e a luz dela, refletida por placas de cobre polido, sai pelo mar como uma estrada vermelha. O faroleiro fala com a brasa como com uma velha amiga.',
        clima: ['A brasa pulsa, e a estrada vermelha no mar pulsa junto.', 'Uma placa de cobre range ao virar com o vento.']
      },
      pontos: [
        { id: 'falar', t: 'Ouvir o faroleiro falar com a brasa', txt: '"Boa noite, Dona." A brasa pulsa. "Hoje vem barco, Dona. Brilha bonito." A brasa pulsa mais forte. Ele diz que ela era uma vidreira de Qal-Vitra, e que ele sabe porque, uma vez, ela disse o nome do marido. Não diz qual. Diz que é dela.' },
        { id: 'cobre', t: 'Polir as placas de cobre para a luz ir mais longe', teste: { atr: 'con', cd: 13 }, ok: { txt: 'O calor é forte e o trabalho é lento, mas quando você termina a estrada vermelha no mar fica mais comprida, mais firme. Longe, nas ilhas, alguém que estava em dúvida vai ver a luz e decidir.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'O calor da brasa é demais de perto, e você desce com o rosto vermelho como a luz.', fx: [{ dano: '1d6', t: 'fogo' }] } }
      ],
      luz: 'penumbra', perigo: 0, musica: 'alto'
    },
    'lug:m2_farol_brasa/ceu': {
      n: 'O Céu Sobre a Estrada Vermelha', variante: 'aereo', chamada: 'Olhar o céu do farol',
      substitui: ['pontos'],
      txt: {
        desc: 'Da ponta do farol, à noite, longe da cidade, a cinza é rala, e às vezes se veem estrelas de verdade, poucas, sobre o mar. A luz vermelha do farol passa por baixo delas como uma mão que não as alcança. O faroleiro diz que o céu daqui é o único do Cinzal que tem as duas coisas: fogo embaixo e estrela em cima.',
        clima: ['Uma estrela aparece sobre o mar e a luz vermelha passa por baixo dela.', 'O vento limpa a cinza, e por um momento o céu é azul-escuro.']
      },
      pontos: [
        { id: 'estrela', t: 'Mostrar uma estrela ao faroleiro', txt: 'Ele olha muito tempo, com as mãos enfaixadas na cintura. "Os catadores cantam que quem morre vira estrela do outro lado da cinza", diz. "Daqui a gente vê o outro lado." E acena para a estrela, como para alguém conhecido.' },
        { id: 'luz', t: 'Contar quantas velas brancas desviam da luz', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Quatro velas brancas no horizonte, e as quatro viram de bordo quando a luz passa, obedientes. Uma quinta, menor, sem vela, não desvia: vem direto. É um barco das ilhas. O faroleiro já está descendo com os cobertores.', fx: [{ xp: 20 }] }, falha: { txt: 'O mar é escuro, e as velas somem na noite.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },
    'lug:m2_farol_brasa/subsolo': {
      n: 'A Gruta das Ilhas', variante: 'gruta', chamada: 'Descer à gruta debaixo do farol',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo do farol, uma gruta de pedra onde o mar entra na maré alta, e onde o faroleiro esconde as famílias das ilhas até que possam seguir pela costa sem que as barcas do Coral vejam. Há esteiras, odres de água, redes secando e, na parede, centenas de marcas de mão pintadas com cinza molhada, uma de cada pessoa que dormiu aqui.',
        clima: ['A maré sobe e lambe a borda das esteiras.', 'Uma mão de cinza na parede, pequena, ao lado de uma grande.']
      },
      pontos: [
        { id: 'maos', t: 'Ler as marcas de mão na parede', txt: 'Mãos de todos os tamanhos, centenas, umas sobre as outras, cinzentas, de quem chegou do mar e seguiu viagem. Algumas têm um nome riscado embaixo. Uma, grande, de dedos enormes e pó de pedra no meio da cinza, tem embaixo só um desenho: uma pedra sem furo.' },
        { id: 'marca', t: 'Deixar a marca da sua mão na parede', uma: 1, fx: [{ cond: 'abencoado' }], txt: 'Você molha a mão na cinza e encosta na pedra. O faroleiro, que desceu atrás, sorri: "Agora você é das ilhas também. Se um dia precisar fugir, a luz é sua." E sobe para cuidar da brasa.' }
      ],
      encontros: [{ p: 1, g: [['l_farol_brasa_marujo', 2]] }],
      luz: 'penumbra', perigo: 1, musica: 'subsolo'
    },

    /* ==================================================================
       OS CÉUS QUE FALTAVAM, E DOIS ALTOS
       ================================================================== */
    'lug:m2_vidraria/ceu': {
      n: 'O Céu Através do Vidro', variante: 'aereo', chamada: 'Olhar o céu por uma lanterna de vidro',
      substitui: ['pontos'],
      txt: {
        desc: 'Os vidreiros não olham o céu de frente: olham através de uma lanterna, de um copo, de um caco colorido, e cada um tem o seu vidro de olhar. Pelo vidro verde, a fumaça laranja do Cinzal vira mar; pelo azul, vira noite de verdade; pelo amarelo, vira dia de festa. Dizem que o céu soprado por Thenef é vidro também, e que só se vê direito vidro através de vidro.',
        clima: ['Um aprendiz ergue um caco azul contra o céu e suspira.', 'Uma lanterna de vidro verde, esfriando no telhado, pinta uma nuvem de verde.']
      },
      pontos: [
        { id: 'caco', t: 'Escolher um caco de vidro para olhar o céu', txt: 'Você escolhe um caco azul, e pelo caco a fumaça vira uma noite funda, com uma estrela que não existe do lado de cá. O vidreiro que deu o caco diz que agora é seu, e que todo mundo devia ter um céu de bolso, porque o de cima é de quem manda.' },
        { id: 'bolha', t: 'Olhar o céu pela primeira bolha da fornada, antes de quebrá-la', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Pela bolha, o céu fica curvo, como se você o visse do lado de dentro de uma bolha maior. Por um instante, você entende o mito: o mundo é um sopro de vidro, e lá fora, do outro lado do avesso, alguém olha de volta. Depois a bolha é quebrada no chão, em honra de Thenef, e o céu volta a ser reto.', fx: [{ xp: 25 }, { cond: 'inspirado' }] }, falha: { txt: 'A bolha está quente, e você a solta antes de olhar. Ela quebra no chão sozinha, o que dá sorte do mesmo jeito.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },
    'lug:m2_mosteiro_cinza/ceu': {
      n: 'O Céu de Cinza Fria', variante: 'mitico', chamada: 'Olhar o céu sobre o campo de covinhas',
      substitui: ['pontos'],
      txt: {
        desc: 'Sobre o Mosteiro, o céu é cinzento e manso, a única parte do Cinzal onde o laranja não chega, e a cinza cai devagar, como neve que não tem pressa. Os monges dizem que cada floco que cai é alguém pedindo nome, e que os que sobem, nas tardes de vento, são os que já ganharam o seu e vão embora contentes.',
        clima: ['Um floco de cinza sobe em vez de cair, e um monge acena para ele.', 'O céu cinzento fica rosado no fim da tarde, por um minuto só.']
      },
      pontos: [
        { id: 'flocos', t: 'Contar os flocos que sobem com o vento', txt: 'Numa tarde de vento, centenas de flocos sobem do campo de covinhas ao mesmo tempo, devagar, e somem no cinzento. Os monges param de varrer e ficam olhando, de vassoura na mão, como quem vê passar uma procissão. Um deles diz um nome baixinho, e depois outro, e outro, e não para até o vento acabar.' },
        { id: 'rosa', t: 'Esperar o minuto rosado do fim da tarde', teste: { per: 'percepcao', cd: 12 }, ok: { txt: 'O cinzento fica rosa de ponta a ponta, por um minuto, e o campo de covinhas brilha nos cacos de telha como um campo de flores. O abade diz que é a fundadora passando, e que ela gosta de ver a rua andando. Ri. Não está brincando.', fx: [{ cond: 'abencoado' }] }, falha: { txt: 'Uma nuvem de cinza mais grossa tapa o poente, e o minuto rosado acontece do outro lado dela.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },
    'lug:m2_vidrados/ceu': {
      n: 'O Céu Para Onde Corriam', variante: 'aereo', chamada: 'Olhar o céu na direção do mar',
      substitui: ['pontos'],
      txt: {
        desc: 'No Campo dos Vidrados, à noite, todas as estátuas olham para o mesmo lado, para o mar, e o céu daquele lado é o único limpo do Cinzal: escuro, com algumas estrelas, sem fumaça. Quem fica entre as estátuas e olha para onde elas olham tem a sensação de estar no meio de uma multidão que espera alguma coisa nascer no horizonte.',
        clima: ['Uma estrela aparece sobre o mar, e as sombras de vidro parecem se inclinar para ela.', 'O vento passa pelas bocas abertas das estátuas com um som de suspiro.']
      },
      pontos: [
        { id: 'esperar', t: 'Esperar com as estátuas, olhando para o mar', txt: 'De madrugada, o céu sobre o mar clareia antes do resto, e por um instante as estátuas inteiras ficam douradas de frente, como gente que viu o sol nascer depois de uma noite muito longa. Depois o dia vem, e elas voltam a ser vidro escuro, correndo.' },
        { id: 'velha', t: 'Perguntar a uma velha do Posto o que eles esperavam', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'Ela pensa e diz que eles não fugiam do fogo: corriam para a manhã. "Quem foge olha para trás", diz. "Olha os pés deles. Eles iam para a frente." E aponta, no céu do mar, a última estrela, a que some por último. "Era essa que eles viam."', fx: [{ xp: 20 }] }, falha: { txt: 'Ela diz que eles esperavam o que todo mundo espera, e não diz o quê.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },
    'lug:m2_porto_cinza/ceu': {
      n: 'O Céu Sobre a Nata', variante: 'aereo', chamada: 'Olhar o céu sobre a enseada',
      substitui: ['pontos'],
      txt: {
        desc: 'Em Porto Cinza o mar não reflete o céu: a nata de cinza que boia por cima é opaca, e de noite a enseada é um chão escuro onde nenhuma estrela cai. Por isso os pescadores leem o céu pelas nuvens, que é tudo o que se vê, e sabem pelo formato delas se a barca do Coral vai sair, se o vento vai virar, se vai vir cinza grossa.',
        clima: ['Uma nuvem comprida passa baixa, e um pescador recolhe a rede antes da hora.', 'A nata do mar não devolve a lua, e a lua parece sozinha.']
      },
      pontos: [
        { id: 'nuvens', t: 'Aprender a ler as nuvens com os pescadores', teste: { per: 'natureza', cd: 13 }, ok: { txt: 'Nuvem de rabo, vento do sul. Nuvem cinza por baixo, cinza grossa amanhã. Nuvem branca e redonda, barca do Coral na água. Você aprende três, e os pescadores dizem que é o bastante para não morrer no mar, e pouco para viver dele.', fx: [{ xp: 20 }] }, falha: { txt: 'Todas as nuvens parecem a mesma, cinza, e os pescadores riem de você com carinho.' } },
        { id: 'lua', t: 'Olhar a lua sem reflexo', txt: 'Sem mar para se repetir, a lua parece menor e mais longe. Um pescador velho diz que em Porto Cinza a lua é mais honesta: não tem gêmea, não tem espelho, não mostra o que não é. Diz que gosta dela assim.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },
    'lug:m2_sarjeta_ouro/ceu': {
      n: 'O Céu Pintado de Ouro', variante: 'aereo', chamada: 'Olhar o céu sobre a ravina',
      substitui: ['pontos'],
      txt: {
        desc: 'À noite, o fio de ouro da Sarjeta ilumina a fumaça que passa por cima, e o céu sobre a ravina fica amarelo-sujo, como pano de lamparina, a única luz para léguas. Os catadores das turmas rivais, de bordas opostas, veem o mesmo céu, e é a única coisa que eles dividem sem balança.',
        clima: ['A fumaça sobre a ravina acende amarela e apaga, como respiração.', 'De uma borda, alguém canta; da outra, alguém responde, sem saber quem é.']
      },
      pontos: [
        { id: 'cantar', t: 'Ouvir as turmas rivais cantarem de borda a borda', txt: 'À noite, sem ouro para disputar no escuro, uma turma canta um verso e a outra responde, de longe, sem se ver. É a única hora em que as turmas da Sarjeta são uma só, e ninguém fala disso de dia. De manhã, voltam as pedradas.' },
        { id: 'estrela', t: 'Procurar estrela no céu amarelo', teste: { per: 'percepcao', cd: 16 }, ok: { txt: 'Uma só, muito fraca, por cima do amarelo, no ponto exato em cima do fio. Um catador velho, quando você mostra, cospe no chão e diz que é ouro que subiu, e que um dia vai cair de volta. Depois fica olhando, muito tempo.', fx: [{ xp: 20 }] }, falha: { txt: 'Amarelo e fumaça. Nada além do ouro de baixo pintando o céu de cima.' } }
      ],
      luz: 'penumbra', perigo: 0, musica: 'ceu'
    },
    'lug:m2_fornalha_ourives/ceu': {
      n: 'O Céu de Fumaça Amarela', variante: 'aereo', chamada: 'Olhar o céu sobre as chaminés',
      substitui: ['pontos'],
      txt: {
        desc: 'Sobre a Fornalha, a fumaça dos cadinhos sobe amarela e doce e forma no céu uma nuvem baixa que nunca vai embora. Os ourives dizem que é a nuvem mais rica do mundo, porque leva junto o pó do ouro, e que, quando chove, a chuva daqui é amarela e deixa uma película dourada nos telhados, que eles raspam de madrugada.',
        clima: ['A nuvem amarela engole o topo das chaminés.', 'Um ourives tosse olhando para cima, como quem culpa o céu.']
      },
      pontos: [
        { id: 'chuva', t: 'Raspar o ouro de uma chuva amarela dos telhados', teste: { atr: 'des', cd: 13 }, ok: { txt: 'Na madrugada depois da chuva, os telhados brilham de leve, e você raspa com uma faca uma película de pó de ouro que cabe num dedal. Os ourives chamam isso de "o troco do céu". Pagam bem.', fx: [{ ouro: 5 }] }, falha: { txt: 'A telha escorrega, e o seu pó de ouro escorre com a água para a sarjeta, onde um gato o lambe.' } },
        { id: 'moeda', t: 'Jogar uma moeda falsa para o alto, como os ourives fazem', txt: 'É costume: no fim do dia, cada ourives joga uma moeda falsa para o céu, que cai de volta no meio da rua, e quem achar fica com ela. Os ourives dizem que é para o céu saber que eles também sabem fazer sol. Você joga, e a moeda some na fumaça amarela, e não cai.' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'ceu'
    },
    'lug:m2_fornalha_ourives/alto': {
      n: 'Os Telhados das Chaminés Amarelas', variante: 'telhado', chamada: 'Subir aos telhados da Fornalha',
      substitui: ['pontos'],
      txt: {
        desc: 'Os telhados da Fornalha são baixos e grudados uns nos outros, e por eles os ourives fogem quando os inspetores entram pela rua. Há tábuas soltas que viram ponte, chaminés que viram esconderijo e telhas que só um ourives sabe onde pisar. Daqui se vê a estrada do Posto e, nela, a poeira de quem vem revistar.',
        clima: ['Uma telha se mexe sozinha, e debaixo dela some uma mão.', 'Na estrada do Posto, a poeira de dois cavalos.']
      },
      pontos: [
        { id: 'fuga', t: 'Aprender o caminho de fuga pelos telhados', teste: { per: 'acrobacia', cd: 14 }, ok: { txt: 'Um ourives moço mostra a rota: a tábua, a chaminé torta, a telha de pisar e a de não pisar. Em vinte passos vocês estão do outro lado da rua sem tocar no chão. "Agora você é cúmplice", diz, rindo e tossindo.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'Você pisa na telha de não pisar e desce para dentro de uma oficina pelo teto, no meio de um cadinho aceso.', fx: [{ dano: '1d6', t: 'fogo' }] } },
        { id: 'vigiar', t: 'Vigiar a estrada para os ourives', txt: 'Quando a poeira dos dois cavalos fica perto, você assobia, e a rua inteira some: cunhos, moedas, ourives. Quando o inspetor chega, a Fornalha é uma rua de oleiros honestos, tossindo.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_carvoaria/alto': {
      n: 'O Barraco Mais Alto da Vala', variante: 'telhado', chamada: 'Subir no telhado do barraco mais alto',
      substitui: ['pontos'],
      txt: {
        desc: 'O barraco mais alto da Carvoaria fica no começo da vala, perto dos muros de Qal-Vitra, e do telhado dele se vê de onde vem a lama de brasa: de uma rachadura no muro da cidade, como de uma ferida que não fecha. Os carvoeiros sobem aqui para ver se a vala está crescendo, e ela sempre está.',
        clima: ['A rachadura no muro da cidade pulsa laranja.', 'O calor sobe pelo telhado e faz o ar tremer.']
      },
      pontos: [
        { id: 'rachadura', t: 'Olhar a rachadura de onde a vala nasce', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'A rachadura do muro não é rachadura: é uma porta de casa, derretida, e a lama de brasa sai de dentro da casa. Os carvoeiros antigos chamavam a vala de "a casa da viúva", e agora você sabe por quê.', fx: [{ xp: 25 }] }, falha: { txt: 'O calor faz o muro inteiro tremer, e você não distingue nada.' } },
        { id: 'medir', t: 'Ajudar a marcar quanto a vala cresceu', txt: 'Há uma estaca com riscos, um por ano. A vala cresce um palmo a cada ano, há trezentos anos, sem parar. O carvoeiro que mede diz que, no dia em que ela chegar ao mar, alguém vai ter de decidir o que fazer com tanto fogo. Diz que espera estar morto.' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'alto'
    },
    'lug:m2_apagadores/ceu': {
      n: 'A Constelação Deitada', variante: 'aereo', chamada: 'Olhar o céu sobre a fila',
      substitui: ['pontos'],
      txt: {
        desc: 'À noite, a fila dos apagadores continua, com lanternas penduradas no pescoço, e de longe ela parece uma constelação deitada no chão, indo do mar até a cidade. Os apagadores dizem que, no céu, há uma igual, feita de estrelas, que vai do mar até lugar nenhum, e que é a fila dos que morreram carregando.',
        clima: ['Uma lanterna na fila apaga, e a de trás acende a da frente.', 'O céu sobre o mar tem uma fileira de estrelas que parece andar.']
      },
      pontos: [
        { id: 'fila_ceu', t: 'Procurar no céu a fila dos que morreram carregando', teste: { per: 'religiao', cd: 13 }, ok: { txt: 'Lá está: uma fileira comprida de estrelas pequenas, saindo do horizonte do mar e subindo, e no fim dela não há cidade nenhuma, só céu. Os apagadores velhos dizem que lá em cima ninguém carrega balde. Os jovens dizem que então é para lá que eles querem ir, mas devagar.', fx: [{ cond: 'abencoado' }] }, falha: { txt: 'Estrelas, muitas, e nenhuma fila que você consiga ver.' } },
        { id: 'lanterna', t: 'Carregar uma lanterna na fila da noite', txt: 'Você pendura a lanterna no pescoço e passa baldes no escuro, e por uma noite é uma estrela da constelação deitada. De manhã, a velha do lado diz que, vista do Posto, a fila ficou um ponto mais comprida, e que alguém lá deve ter reparado.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    }
  });
})();
