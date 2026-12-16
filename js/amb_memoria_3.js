/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império da Memória (3/5): Sahrim, das Salinas às Dunas Cantantes
   (Salinas de Tamar, Feira dos Nomes, Oásis das Lágrimas, Colégio dos Medidores, Caravana Parada, Ilim-Sar, Tenda das
   Lembranças Falsas e Dunas Cantantes).
   Contrato: docs/MUNDO.md §4. Só AMB.registrar e AMB.registrarMuitos; flags com prefixo amb_. */
'use strict';

(() => {
  const ENC_AREIA = [{ p: 2, g: [['escaravelho', 4]] }, { p: 1, g: [['srd_escorpiao_gigante', 1]] }, { p: 1, g: [['srd_serpente_venenosa', 2]] }];

  AMB.registrarMuitos({
    /* ==================================================================
       AS SALINAS DE TAMAR
       ================================================================== */
    'lug:m2_salinas': {
      txt: {
        desc: 'As Salinas de Tamar são um tabuleiro de lagoas rasas que se perde de vista, cada quadrado de uma cor: verde, rosa, cinza e, nos mais velhos, um branco tão forte que dói. Homens e mulheres de pano no rosto puxam o sal com rodos de madeira, em silêncio, e o empilham em montes do tamanho de casas. Quase todo salineiro velho é cego, e anda pelas bordas com uma vara, guiado por uma cantiga de passos.',
        clima: ['Um rodo raspa o fundo de uma lagoa com um som de pão sendo cortado.', 'Uma cantiga de passos atravessa as lagoas: "dois passos, curva, água".', 'O vento levanta uma poeira de sal que arde nos lábios rachados.'],
        sentidos: { cheiro: 'salmoura, alga podre das lagoas velhas e o doce de resina que vem das covas de salga', som: 'rodos, vozes baixas e o sal estalando ao secar', luz: 'branco por cima e por baixo, e o horizonte some' },
        gente: 'Famílias de salineiros, cegos e quase cegos, que se chamam uns aos outros de "cães do sal" e não se importam. Embalsamadores dos Túmulos vêm comprar sal e, às vezes, outra coisa.'
      },
      historia: {
        fundacao: 'Os salineiros dizem que Hapsed, o Cão do Sal, ensinou aqui a primeira salga, quando Henut trouxe os pedaços do marido para costurar, e que as lagoas mais velhas são as pegadas dele. Desde então Tamar salga os mortos de Sahrim, os ricos inteiros e os pobres em pedaços.',
        ferida: 'O branco cega, e quem fica cego não serve mais. Pelo costume, o salineiro que não serve caminha sozinho para dentro das salinas velhas até cair, e o sal o cobre em três dias; o corpo salgado é vendido aos embalsamadores, e a família come o ano inteiro.',
        agora: 'O costume está rachando. Há velhos que prometeram andar para o branco e, na hora, não andam, e as famílias não sabem se sentem vergonha ou alívio. De noite, sem lua, as Salinas escondem quem foge da Cisterna dos Teimosos, e ninguém aqui pergunta nada a quem chega.',
        segredo: 'As covas de salga, onde os mortos ricos passam quarenta dias no sal, não terminam no fundo. Os salineiros mais velhos sabem que, debaixo da cova mais antiga, há uma escada de sal que desce para onde os embalsamadores de verdade trabalham, e não falam disso nem entre eles.',
        quem: [
          { n: 'Hadla Rodo-Velho', papel: 'salineira cega, das mais velhas de Tamar', quer: 'decidir sozinha quando andar para o branco, e não quando a família precisa', teme: 'virar sal sem ninguém dizer o nome dela em voz alta' },
          { n: 'Munir Salineiro', papel: 'chefe da salga das covas, de avental de couro e máscara de chacal', quer: 'que a guilda dos embalsamadores pague o preço justo pelo sal e pelos corpos', teme: 'o que sobe às vezes pela escada da cova mais antiga' },
          { n: 'Rania das Bordas', papel: 'guia das lagoas, de voz alta e olhos bons', quer: 'aprender a ler, para não depender dos escrivães quando venderem a avó', teme: 'ficar cega antes dos trinta, como a mãe' }
        ]
      },
      pontos: [
        { id: 'rodo', t: 'Pegar um rodo e puxar sal com os salineiros', teste: { atr: 'for', cd: 12 }, ok: { txt: 'O rodo é mais pesado do que parece, e o sal molhado gruda. Na terceira lagoa você pega o ritmo, e um velho cego ao lado diz: "Agora sim. Agora o sal te ouviu." Pagam com uma mão de sal, que aqui é dinheiro.', fx: [{ ouro: 2 }, { rep: 'povo', v: 1 }] }, falha: { txt: 'O rodo escorrega, você cai sentado na salmoura, e as lagoas inteiras riem com a boca coberta.', fx: [{ dano: '1d4', t: 'acido' }] } },
        { id: 'cantiga', t: 'Aprender a cantiga de passos das lagoas', txt: '"Dois passos, curva, água. Três passos, monte, sombra." Cada lagoa tem um verso, e a cantiga inteira é um mapa que os cegos andam de cor. Rania, a guia, diz que quem sabe a cantiga nunca se perde em Tamar, e que quem esquece, o sal guarda.' },
        { id: 'hadla', t: 'Sentar com uma velha que prometeu andar para o branco', teste: { per: 'persuasao', cd: 14 }, ok: { txt: 'Ela não quer ir hoje. Quer ir num dia de vento, quando o sal cobre mais depressa, e quer que alguém diga o nome dela em voz alta quando ela cair. Você promete. Ela aperta a sua mão com a força de quem puxou sal setenta anos.', fx: [{ flag: 'amb_sal_promessa' }, { xp: 25 }] }, falha: { txt: 'Ela não responde. Fica olhando para o branco que não vê, e a família, atrás, espera.' } }
      ]
    },
    'lug:m2_salinas/interior': {
      n: 'A Crosta', variante: 'taverna', chamada: 'Entrar n’A Crosta',
      substitui: ['pontos'],
      txt: {
        desc: 'A taverna dos salineiros tem paredes de blocos de sal e teto de esteira, e tudo dentro dela é salgado: o pão, o peixe, a cerveja e as piadas. As mesas são lajes de sal, gastas no meio pelos cotovelos, e os cegos se acham pelo cheiro das lamparinas de gordura. Ninguém aqui fala alto, por hábito do silêncio das lagoas, mas todo mundo ri.',
        clima: ['Um cego conta as moedas pela borda e erra de propósito para pagar menos.', 'A parede de sal sua com o calor das lamparinas.'],
        sentidos: { cheiro: 'peixe seco, cebola e gordura de lamparina', som: 'risos de boca fechada e dedos batendo na laje', luz: 'lamparinas fracas, que bastam para quem não vê' },
        gente: 'Salineiros de mãos brancas, embalsamadores de folga com o avental dobrado no ombro, e uma criada de olhos bons que lê para os outros as cartas que chegam.'
      },
      pontos: [
        { id: 'peixe', t: 'Comer peixe seco do rio das lágrimas de Henut', fx: [{ cura: '1d6' }], txt: 'Salgado até a alma, com cebola crua e pão de areia. Um embalsamador ao lado diz que é o mesmo sal com que se salga um rei, e que por isso o peixe daqui não apodrece nem no Salão da Pena.' },
        { id: 'carta', t: 'Ler em voz alta uma carta para um cego', teste: { per: 'intuicao', cd: 12 }, ok: { txt: 'A carta é de um filho que foi para Mil Espelhos e pagou o Tributo, e escreve para perguntar quem é a pessoa a quem está escrevendo, porque achou o endereço no bolso. O cego ouve, pede para ler de novo, e dita uma resposta longa, cheia de nomes.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'A letra é ruim e você tropeça nas palavras. A criada toma a carta com gentileza e termina a leitura.' } },
        { id: 'embalsamador', t: 'Pagar uma cerveja ao embalsamador de folga', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'Depois da terceira, ele baixa a voz: o sal mais branco não vai para os Túmulos. Vai "para baixo", pela cova mais velha, onde a guilda trabalha sem escrivão nenhum olhando. "Lá embaixo se salga coisa que aqui em cima não tem nome", diz, e paga a quarta.', fx: [{ flag: 'amb_sal_covas' }, { xp: 25 }] }, falha: { txt: 'Ele bebe a cerveja, agradece e fala do preço do sal por uma hora.' } },
        { id: 'rumores', t: 'Ouvir as conversas das lajes', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir n’A Crosta', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_salinas/alto': {
      n: 'O Monte de Sal Maior', variante: 'telhado', chamada: 'Subir no monte de sal maior',
      substitui: ['pontos'],
      txt: {
        desc: 'O maior monte de sal de Tamar é do tamanho de um templo e tem degraus cavados com o rodo, e lá em cima os salineiros de olhos bons ficam de vigia nas noites sem lua. Daqui, as lagoas são um tabuleiro de cores, as pirâmides dos Túmulos brilham a leste, e a estrada da Cisterna corta o branco como uma linha de tinta.',
        clima: ['O sal do monte estala sob os pés, firme como pedra.', 'Uma lagoa rosa reflete uma nuvem e fica branca.']
      },
      pontos: [
        { id: 'vigia', t: 'Vigiar a estrada da Cisterna numa noite sem lua', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'Lá pela madrugada, três sombras magras atravessam o branco tropeçando, e atrás delas, longe, uma lanterna. Você assobia como os salineiros ensinaram, e as lagoas engolem as três sombras antes que a lanterna chegue.', fx: [{ rep: 'povo', v: 1 }, { xp: 25 }] }, falha: { txt: 'A noite é branca e vazia, e você só vê a própria respiração.' } },
        { id: 'tabuleiro', t: 'Olhar o tabuleiro de lagoas lá de cima', txt: 'As cores das lagoas não são ao acaso: formam faixas, e as faixas formam um desenho que só se vê daqui. É um chacal deitado, de cabeça virada para os Túmulos. Os salineiros que fizeram as lagoas eram cegos. Ninguém sabe como.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_salinas/subsolo': {
      n: 'As Covas de Salga', variante: 'camara', chamada: 'Descer às covas de salga',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'As covas são câmaras cavadas no sal, frias e escuras, onde os mortos ricos de Sahrim passam quarenta dias deitados em leitos de natrão, enrolados em linho, com os órgãos em quatro vasos de vidro com tampas de cabeça de bicho. Os salgadores trabalham de máscara de chacal e não falam, e o ar é tão seco que racha a boca. A cova mais velha, no fim do corredor, tem o chão mais escuro e uma corrente de ar que sobe.',
        clima: ['Um salgador vira um corpo no leito de natrão com o cuidado de quem vira pão.', 'Um vaso de vidro com tampa de chacal brilha na luz da lamparina.', 'O ar sobe da cova mais velha, morno, contra toda lógica.'],
        sentidos: { cheiro: 'natrão, resina e linho', som: 'o atrito do sal sendo espalhado, e passos que não são dos salgadores, mais fundo', luz: 'lamparinas de gordura, uma por cova' }
      },
      pontos: [
        { id: 'salga', t: 'Ver um salgador abrir a boca de um morto com a faca de sílex', txt: 'É o último gesto da salga: a faca de sílex abre a boca do morto, para ele poder falar no Salão da Pena. O salgador faz o gesto, encosta o ouvido na boca aberta, e espera um pouco. Depois diz baixinho "está bem", como quem ouviu alguma coisa, e passa para o próximo.' },
        { id: 'vasos', t: 'Ler as tampas dos quatro vasos de vidro', teste: { per: 'religiao', cd: 13 }, ok: { txt: 'Cabeça de chacal, de falcão, de babuíno e de homem. Os salgadores dizem que são os quatro guardiões do corpo, e que o quinto vaso, o do coração, não existe, porque o coração fica no peito para ser pesado. No canto, um quinto vaso sem tampa, vazio, coberto de pó.', fx: [{ xp: 20 }] }, falha: { txt: 'Um salgador tira o vaso da sua mão sem dizer nada, e a máscara de chacal fica virada para você até você sair.' } },
        { id: 'velha', t: 'Ir até o fim do corredor, à cova mais velha', desc: 'A cova mais velha não tem morto. Tem um leito de natrão vazio, gasto no meio como se alguém tivesse deitado ali por séculos, e, atrás do leito, o sal do chão desce em degraus estreitos para o escuro.', teste: { per: 'furtividade', cd: 13 }, ok: { txt: 'Você chega à beira dos degraus sem que nenhum salgador veja. Lá de baixo sobe cheiro de pão, de cerveja e de gente, e o eco de alguém regateando um preço. Há uma cidade embaixo das covas.', fx: [{ flag: 'amb_sal_escada' }, { xp: 25 }] }, falha: { txt: 'Um salgador se põe na frente dos degraus, de máscara de chacal, e aponta o caminho de volta com a faca de sílex.' } }
      ],
      encontros: [{ p: 2, g: [['mumia', 1]] }, { p: 1, g: [['s_estatua_sal', 2]] }, { p: 1, g: [['srd_enxame_insetos', 2]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_salinas/ceu': {
      n: 'O Céu Branco', variante: 'aereo', chamada: 'Olhar o céu das lagoas',
      substitui: ['pontos'],
      txt: {
        desc: 'Em Tamar, de dia, o céu e o chão são da mesma cor, e quem olha para cima não sabe onde termina um e começa o outro. À noite as lagoas viram espelhos e o céu se repete embaixo, e os salineiros cegos dizem que é a única hora em que enxergam: não com os olhos, com a pele, pelo frio que as estrelas fazem.',
        clima: ['O horizonte some no branco, e uma caravana parece andar no céu.', 'À noite, uma estrela cai e se apaga duas vezes, em cima e embaixo.']
      },
      pontos: [
        { id: 'pele', t: 'Fechar os olhos e sentir o céu como os cegos', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'Com os olhos fechados, o frio da noite tem lugares, e os lugares têm forma. Você aponta, e um cego do lado diz o nome da estrela, certo. Ele ri e diz que agora você é um pouco salineiro.', fx: [{ cond: 'inspirado' }] }, falha: { txt: 'Só frio e cansaço. O cego do lado diz que leva anos, e que não tem pressa.' } },
        { id: 'miragem', t: 'Seguir com os olhos a caravana que anda no céu', txt: 'É uma miragem, uma caravana de verdade em algum lugar longe, refletida de cabeça para baixo no ar quente. Os camelos andam pelo céu, as cargas penduradas para cima. Os salineiros de olhos bons dizem que, nas miragens, às vezes passa uma cidade de cúpulas coloridas que não existe mais.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       A FEIRA DOS NOMES
       ================================================================== */
    'lug:m2_feira_nomes': {
      txt: {
        desc: 'A Feira dos Nomes é um labirinto de lonas presas em estacas, na borda das Dunas de Vidro, onde o vento joga areia brilhante em tudo. Em cada barraca há uma mesa, um escrivão de aluguel e uma tábua de vidro onde se grava a venda com ponta de diamante. Os vendedores ficam sentados em esteiras com o nome escrito num cartaz no peito, e quem vende sai com um número de cobre pendurado no pescoço.',
        clima: ['Um cartaz no peito de um velho diz: "Halim, filho de Saad, bons dentes, sem dívidas."', 'Uma ponta de diamante risca o vidro com um guincho que faz todo mundo apertar os dentes.', 'Dois numerados se cruzam na lona e se cumprimentam pelo número, como velhos amigos.'],
        sentidos: { cheiro: 'areia quente, suor e o chá doce dos escrivães', som: 'regateio em voz baixa e o guincho das pontas de diamante', luz: 'sol filtrado pelas lonas, e o brilho das Dunas de Vidro atrás de tudo' },
        gente: 'Vendedores de nome, compradores de nome bom, escrivães de aluguel, e os numerados, que carregam, cavam e servem os que compraram.'
      },
      historia: {
        fundacao: 'A Feira começou como mercado de camelos na borda do vidro, e o primeiro nome foi vendido por um homem que devia mais do que tinha e descobriu que o credor cobrava o nome, não o homem. Vendeu, ganhou um número, e a dívida foi atrás do nome. Desde então a Feira cresce a cada década de Tributo.',
        ferida: 'Os nomes respondem pelo que se faz com eles. Quem compra um nome e mata alguém, mata com o nome do outro, e a Guarda vai buscar o vendedor, que não tem mais nome para se defender. Há nomes que passaram por vinte donos e carregam vinte vidas.',
        agora: 'Metade da comarca já vendeu o nome. As tábuas de vidro gravadas, as únicas coisas da Feira que não mentem, se empilham numa tenda de registro, e os escrivães de aluguel ganham mais que qualquer mercador.',
        segredo: 'Há um nome que ninguém compra e que volta sempre para a Feira, oferecido por um dono diferente a cada lua. Os escrivães o chamam de "nome que queima" e se recusam a gravá-lo, porque todo comprador dele aparece, semanas depois, de olhos pintados de ouro.',
        quem: [
          { n: 'Qasim da Ponta', papel: 'escrivão de aluguel, o mais rápido com a ponta de diamante', quer: 'juntar dinheiro para comprar de volta o nome da mãe', teme: 'gravar um dia, sem perceber, o próprio nome numa tábua' },
          { n: 'Quarenta e Um', papel: 'carregadora numerada, que vendeu o nome há doze anos', quer: 'nada; diz que está bem assim, e parece estar', teme: 'encontrar na rua a mulher que compra o nome dela' },
          { n: 'Senhora Inas Nome-Bom', papel: 'compradora de nomes de família antiga, para revender', quer: 'um nome de Escriba de Três Vias, para a filha', teme: 'que um dos nomes que guarda responda por um crime' }
        ]
      },
      pontos: [
        { id: 'cartazes', t: 'Ler os cartazes no peito dos vendedores', txt: '"Malik, de Azhar, sabe ler, não tem inimigos." "Zahra, viúva, nome limpo, uma tia em Mil Espelhos." "Nasim, sem família, nome usado duas vezes, preço bom." Cada cartaz é uma vida em três linhas, e as letras são todas da mesma mão: a do escrivão que cobra para escrever.' },
        { id: 'tabuas', t: 'Ver as tábuas de vidro da tenda de registro', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Uma tábua para cada venda, com o nome, o vendedor, o comprador e o número dado em troca. Um nome passa por sete tábuas em trinta anos. Na última tábua dele, o comprador assinou só com um olho desenhado, aberto.', fx: [{ xp: 25 }, { flag: 'amb_feira_olho' }] }, falha: { txt: 'O guarda da tenda pergunta se você vai comprar. Você não vai. Ele abaixa a lona.' } },
        { id: 'vender', t: 'Fingir que vai vender o próprio nome, para ver o preço', teste: { per: 'enganacao', cd: 13 }, ok: { txt: 'Um escrivão mede você de cima a baixo, pergunta de onde é, se tem dívida, se tem inimigo. Faz uma oferta boa, boa demais. Quando você recusa, ele dá de ombros: "Volte quando tiver fome." E anota, num canto do vidro, o seu rosto.' }, falha: { txt: 'O escrivão percebe que é brincadeira e não acha graça. Na Feira, nome não é coisa de brincar.', fx: [{ rep: 'povo', v: -1 }] } },
        { id: 'loja', t: 'Negociar nas barracas que vendem outras coisas', loja: 'espelhos' }
      ]
    },
    'lug:m2_feira_nomes/interior': {
      n: 'O Nome Emprestado', variante: 'taverna', chamada: 'Entrar n’O Nome Emprestado',
      substitui: ['pontos'],
      txt: {
        desc: 'A taverna da Feira é uma tenda dupla de lona listrada, com tapetes, almofadas e uma regra pintada na entrada: aqui ninguém usa o nome que comprou. Os numerados bebem com os compradores, os escrivães contam histórias de vendas famosas, e o dono, que vendeu o nome três vezes e comprou de volta duas, chama todo mundo de "senhor ninguém".',
        clima: ['Um numerado ergue o copo: "À saúde de quem eu fui!", e a tenda inteira responde.', 'Um comprador de nome novo erra a própria assinatura e ri.'],
        sentidos: { cheiro: 'chá de menta, cerveja de pão e tabaco doce', som: 'brindes, números ditos como nomes e uma alaúde desafinada', luz: 'lanternas de vidro colorido da Vidraria' },
        gente: 'Senhores ninguém de todo tipo: numerados, compradores, escrivães e gente de passagem que não quer dizer o próprio nome.'
      },
      pontos: [
        { id: 'brinde', t: 'Brindar à saúde de quem cada um foi', fx: [{ ouro: -1 }], txt: '"À saúde de quem eu fui!" Você brinda, e um velho numerado ao lado conta quem ele foi: um ferreiro de Qasr, bom de mão e ruim de jogo. Diz que o nome dele hoje é de um juiz, e que o juiz é melhor ferreiro de nome que ele era.' },
        { id: 'historia', t: 'Pedir aos escrivães a história da venda mais famosa da Feira', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'Contam do homem que vendeu o nome à própria esposa, para ela poder casar com ele de novo sem as dívidas dele. E da mulher que comprou o nome de um rei de sal, numa tábua sem data, e no dia seguinte não tinha mais sombra. Riem das duas igual.', fx: [{ xp: 20 }] }, falha: { txt: 'Eles contam a história de sempre, a do homem e da esposa, e desconfiam de você por não rir na hora certa.' } },
        { id: 'rumores', t: 'Ouvir os senhores ninguém', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir n’O Nome Emprestado', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_feira_nomes/alto': {
      n: 'O Mastro das Lonas', variante: 'torre', chamada: 'Subir no mastro central da Feira',
      substitui: ['pontos'],
      txt: {
        desc: 'No meio da Feira, um mastro de tamareira segura as cordas de todas as lonas, e um garoto de recados vive lá em cima, numa cesta, gritando os números de quem é chamado. Do alto se vê o labirinto de lonas como uma colmeia branca e, ao sul, as Dunas de Vidro brilhando até o horizonte.',
        clima: ['Lá de cima, um número é gritado, e alguém lá embaixo levanta a cabeça.', 'As lonas inteiras respiram com o vento, como pulmão.']
      },
      pontos: [
        { id: 'numeros', t: 'Ajudar a gritar os números chamados', txt: 'O escrivão lá embaixo diz os números, e você repete alto, e os numerados da Feira vêm atender, um por um, sem pressa. Um deles olha para cima e acena, como se você tivesse chamado o nome dele.' },
        { id: 'dunas', t: 'Olhar as Dunas de Vidro ao sul', teste: { per: 'percepcao', cd: 14 }, ok: { txt: 'No vidro, longe, uma fila de figuras anda em linha reta para dentro do labirinto, e os reflexos delas andam para fora. Os numerados dizem que são guias levando quem quer se perder de propósito.', fx: [{ xp: 15 }] }, falha: { txt: 'O brilho dói, e você desce do mastro com lágrimas nos olhos, o que na Feira não dá multa.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_feira_nomes/subsolo': {
      n: 'A Tenda Debaixo da Tenda', variante: 'porao', chamada: 'Descer ao porão da tenda de registro',
      substitui: ['pontos', 'encontros'],
      acesso: { teste: { per: 'furtividade', cd: 14 }, fechado: 'O alçapão debaixo da tenda de registro tem guarda e cadeado, e o guarda é numerado: não se vende por nome nenhum.' },
      txt: {
        desc: 'Debaixo da tenda de registro, um porão de areia batida guarda as tábuas de vidro que não podem ficar à vista: vendas de nomes de gente que está sendo procurada, nomes de mortos vendidos pelos vivos, nomes de reis. Estão empilhadas de pé, como livros, e cada uma reflete a lamparina com um nome por cima.',
        clima: ['Uma tábua cai, e o vidro não quebra: canta.', 'A areia do chão tem pegadas de botas de cano, não de sandália.']
      },
      pontos: [
        { id: 'procurados', t: 'Procurar tábuas de nomes procurados pela Guarda', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'Uma pilha inteira de nomes de copistas, de velados, de gente que fugiu da Cisterna. Alguém vende esses nomes a quem vai entregar o dono. Você pode quebrar as tábuas, e os nomes deixam de existir para quem procura.', fx: [{ flag: 'amb_feira_procurados' }, { xp: 30 }] }, falha: { txt: 'Tábuas e mais tábuas, e o guarda volta antes da hora.' } },
        { id: 'quebrar', t: 'Quebrar as tábuas dos procurados', se: { flag: 'amb_feira_procurados' }, uma: 1, fx: [{ rep: 'povo', v: 2 }, { trevas: -1 }], txt: 'O vidro se parte com o mesmo canto de quando cai. Lá em cima, ninguém ouve. Em algum lugar do deserto, uma copista, um velado e dois teimosos ficam um pouco mais difíceis de achar.' },
        { id: 'guarda', t: 'Enfrentar os donos do porão', uma: 1, txt: 'Botas de cano na escada. Não são da Feira: são compradores que não compram, e vieram buscar uma tábua.', luta: { inim: [['srd_espiao', 2], ['bandido', 2]], ok: { txt: 'Na bolsa de um deles, um espelho de bolso com o selo do Imperador, e um rolo com três nomes riscados.', fx: [{ xp: 50 }, { item: 'espelho_bolso' }] } } }
      ],
      encontros: [{ p: 2, g: [['srd_espiao', 1], ['bandido', 2]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_feira_nomes/ceu': {
      n: 'O Céu dos Números', variante: 'aereo', chamada: 'Olhar o céu sobre as lonas',
      substitui: ['pontos'],
      txt: {
        desc: 'Os numerados da Feira contam as estrelas em vez de nomeá-las, e cada um tem a sua: a estrela com o número dele. Dizem que é o jeito mais seguro, porque número ninguém compra. À noite, deitados nas esteiras, um diz "Sete" e aponta, e o Sete de verdade, do outro lado da Feira, responde "aqui".',
        clima: ['Alguém grita um número para o céu, e outro responde de longe.', 'O vento das dunas traz areia brilhante que cai como estrelas miúdas.']
      },
      pontos: [
        { id: 'numero', t: 'Pedir a um numerado que mostre a estrela dele', txt: 'Quarenta e Um aponta uma estrela pequena, entre duas grandes. "Essa é a minha. Ninguém quer. Por isso é minha." Ri. E pergunta qual número você seria, se vendesse o nome. Você não sabe. Ela diz que um dia sabe.' },
        { id: 'contar', t: 'Contar as estrelas com os numerados até alguém dormir', teste: { atr: 'int', cd: 12 }, ok: { txt: 'Vocês chegam a trezentos e doze antes do último dormir. De manhã, cada um ganhou um número de estrela, e o seu é bom: três vezes sete.', fx: [{ cond: 'inspirado' }] }, falha: { txt: 'Você dorme no quarenta, e de manhã descobre que os numerados contaram você também.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       O OÁSIS DAS LÁGRIMAS
       ================================================================== */
    'lug:m2_lagrimas': {
      txt: {
        desc: 'O Oásis das Lágrimas é um círculo de tamareiras em volta de uma fonte de pedra, com tendas de lona listrada encostadas umas nas outras. Na entrada, uma mesa, um livro com selo e uma ampulheta grande: uma hora de choro custa uma peça de prata. Das tendas vem um som que não se ouve em nenhum outro lugar de Sahrim: gente chorando alto, de soluçar, sem vergonha nenhuma.',
        clima: ['A ampulheta da entrada é virada, e uma mulher entra correndo.', 'Uma carpideira ensina a um velho como se começa: pelo nariz.', 'Criados recolhem a água salgada da fonte em jarros lacrados para a capital.'],
        sentidos: { cheiro: 'água salgada, tamareira e o incenso das tendas', som: 'choro, de todas as idades e tamanhos, e no meio dele, às vezes, uma risada', luz: 'sombra listrada das lonas sobre a areia' },
        gente: 'O cobrador de luvas brancas na entrada, carpideiras de aluguel, viúvas que vêm toda semana, e gente da capital que guardou um ano de choro e veio gastar de uma vez.'
      },
      historia: {
        fundacao: 'O povo diz que a fonte nasceu das lágrimas de Henut, quando ela atravessou o deserto procurando os pedaços do marido, e que por isso a água é salgada. O oásis era um lugar de luto livre antes da Subida do Oculto; depois, ganhou mesa, selo e taxa.',
        ferida: 'Na capital é proibido chorar em público, e quem não pode pagar a taxa do oásis chora em casa, em hora marcada. Quem chora fora da linha de pedras que marca o começo do oásis paga multa em lembrança, e os guardas de branco ficam na beira da estrada justamente por isso.',
        agora: 'O oásis nunca esteve tão cheio, e a água salgada da fonte segue em jarros lacrados para Mil Espelhos, onde ninguém diz para que serve. As carpideiras cobram mais caro a cada ano, porque cada vez mais gente esqueceu como se chora.',
        segredo: 'As viúvas mais velhas não vêm chorar por ninguém: vêm cantar o Lamento da Viúva, a canção mais proibida do império, numa tenda sem número no fundo do oásis, e a taxa delas é paga, há anos, por alguém que nunca aparece.',
        quem: [
          { n: 'Dunya Carpideira', papel: 'a carpideira mais cara do oásis', quer: 'chorar uma vez por ela mesma, de verdade, antes de esquecer como', teme: 'que o choro de aluguel tenha gastado o dela' },
          { n: 'Sabir dos Jarros', papel: 'criado que lacra os jarros de água salgada para a capital', quer: 'saber o que fazem com a água em Mil Espelhos', teme: 'saber' }
        ]
      },
      pontos: [
        { id: 'chorar', t: 'Pagar uma hora de choro numa tenda', fx: [{ ouro: -1 }, { cura: '1d8' }], txt: 'A tenda é pequena, com uma almofada e uma bacia. Você não sabe se vai conseguir, e então consegue, por coisas que nem sabia que estavam ali. Quando a ampulheta acaba, alguém bate de leve na lona. Você sai mais leve, de olhos inchados, e ninguém olha.' },
        { id: 'linha', t: 'Ver o que acontece na linha de pedras da entrada', txt: 'Do lado de fora da linha, uma mulher chora de rosto entre os joelhos, e dois guardas de branco se aproximam devagar. Um passo para dentro e a multa vira taxa. Você vê um velho, sem dizer nada, pegá-la pelo cotovelo e puxá-la um passo, só um, para dentro. Os guardas param.' },
        { id: 'carpideira', t: 'Contratar uma carpideira para chorar por alguém seu', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'Você conta de quem se trata, e ela chora como se fosse dela, tão bem que você chora junto. No fim, ela pede que você não pague: diz que foi a primeira vez em muito tempo que entendeu o motivo.', fx: [{ cond: 'abencoado' }] }, falha: { txt: 'Ela chora bonito e cobra caro, e você sai com a sensação de ter assistido a um espetáculo.', fx: [{ ouro: -2 }] } }
      ]
    },
    'lug:m2_lagrimas/interior': {
      n: 'A Lágrima Paga', variante: 'taverna', chamada: 'Entrar n’A Lágrima Paga',
      substitui: ['pontos'],
      txt: {
        desc: 'A estalagem do oásis fica do lado de dentro da linha, e por isso aqui se chora de graça, que é o motivo de estar sempre cheia. As mesas são baixas, a cerveja é fraca, e há lenços de linho em cada mesa, lavados todo dia. Quem chega de rosto seco é olhado com desconfiança; quem chega chorando ganha a primeira cerveja.',
        clima: ['Um homem grande chora em cima do prato e continua comendo.', 'Uma mesa inteira ri entre um soluço e outro.'],
        sentidos: { cheiro: 'cerveja fraca, linho lavado e pão de tâmara', som: 'choro e riso misturados, como em velório bom', luz: 'lamparinas e o reflexo da fonte pela porta' },
        gente: 'Gente de luto, gente de passagem, carpideiras de folga e o estalajadeiro, que já chorou tudo o que tinha e agora só serve.'
      },
      pontos: [
        { id: 'cerveja', t: 'Aceitar a cerveja de quem chega chorando', txt: 'Se você chegou de olhos secos, uma carpideira de folga resolve: conta uma história tão triste e tão mal contada que você ri até chorar. O estalajadeiro aceita e serve a primeira cerveja. "Vale", diz. "Lágrima é lágrima."' },
        { id: 'lamento', t: 'Perguntar baixinho pela tenda sem número', teste: { per: 'intuicao', cd: 15 }, ok: { txt: 'Uma viúva olha para você muito tempo e depois diz: "Depois da meia-noite, a última tenda, a de lona cinza. Entre de joelhos, que é como ela entrava." Não diz quem é ela. Não precisa.', fx: [{ flag: 'amb_lag_tenda' }] }, falha: { txt: 'A viúva diz que todas as tendas têm número, e pede ao estalajadeiro mais um lenço.' } },
        { id: 'tenda', t: 'Entrar de joelhos na tenda de lona cinza, à meia-noite', se: { flag: 'amb_lag_tenda' }, uma: 1, fx: [{ xp: 50 }, { rep: 'povo', v: 1 }, { cond: 'inspirado' }], txt: 'Dez velhas sentadas em roda cantam o Lamento da Viúva, a canção de Henut procurando os pedaços do marido pelo deserto. É baixa, comprida e terrível, e no fim faltam palavras: a canção também perdeu um pedaço, e as velhas cantam o buraco em silêncio, juntas, de boca aberta.' },
        { id: 'rumores', t: 'Ouvir o que se diz entre um choro e outro', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir n’A Lágrima Paga', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_lagrimas/subsolo': {
      n: 'A Nascente Salgada', variante: 'gruta', chamada: 'Descer à nascente da fonte',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo da fonte há uma gruta baixa onde a água brota de uma parede de pedra em fios finos, como lágrimas escorrendo de um rosto. A pedra foi gasta pela água em forma de um rosto mesmo, grande e sem traços, de olhos fechados. A água é salgada e morna, e as paredes estão cobertas de cristais de sal em forma de pétala.',
        clima: ['Um fio de água escorre pelo rosto de pedra e pinga no queixo.', 'Os cristais de sal brilham como flores na luz da tocha.']
      },
      pontos: [
        { id: 'rosto', t: 'Olhar o rosto de pedra de perto', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Não é um rosto só. São dois, um ao lado do outro, e o segundo foi raspado a cinzel há muito tempo, deixando só o queixo e um sinal pequeno embaixo: uma porta aberta. A água chora pelos dois.', fx: [{ flag: 'amb_lag_dois' }, { xp: 35 }] }, falha: { txt: 'Só pedra gasta, e água salgada nos seus olhos, de tanto olhar.' } },
        { id: 'jarros', t: 'Seguir o cano que leva a água para os jarros', txt: 'Um cano de barro sai da nascente e sobe para o pátio onde os criados lacram os jarros para a capital. No barro do cano alguém riscou, por dentro, onde só a água passa: "para o espelho beber". Ninguém sabe quem riscou.' }
      ],
      encontros: [{ p: 1, g: [['srd_serpente_venenosa', 2]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_lagrimas/ceu': {
      n: 'O Céu das Viúvas', variante: 'mitico', chamada: 'Olhar o céu sobre as tamareiras',
      substitui: ['pontos'],
      txt: {
        desc: 'As viúvas do oásis dizem que a constelação torta que sobe no outono é Henut de joelhos, juntando os pedaços do marido, e que cada estrela que cai naquela parte do céu é um pedaço que ela ainda não achou. Nas noites de estrela cadente, o oásis inteiro sai das tendas para olhar.',
        clima: ['Uma estrela cai devagar, e alguém diz: "achou".', 'As tamareiras balançam, e as viúvas cobrem a cabeça.']
      },
      pontos: [
        { id: 'pedaco', t: 'Esperar uma estrela cadente com as viúvas', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Você vê primeiro e aponta, e a estrela cai bem no meio da constelação torta. As viúvas gritam de alegria, como se fosse um parto, e uma delas abraça você. "Achou um", diz. "Falta um. Sempre falta um."', fx: [{ cond: 'abencoado' }] }, falha: { txt: 'A estrela cai atrás de uma nuvem. As viúvas dizem que tudo bem, que Henut acha no escuro também.' } },
        { id: 'vazio', t: 'Perguntar quem é a figura ao lado de Henut', txt: 'Do lado da constelação há um buraco escuro, sem estrela nenhuma, do tamanho de uma mulher sentada. "Ali ficava alguém", diz uma viúva, e muda de assunto depressa, como quem quase pisou numa cobra.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       O COLÉGIO DOS MEDIDORES
       ================================================================== */
    'lug:m2_medidores': {
      txt: {
        desc: 'O Colégio dos Medidores é um pátio quadrado de pedra branca, com arcadas em volta e, no centro, um espelho de prata do tamanho de uma porta, coberto por um pano. Rapazes e moças de luvas brancas andam em silêncio com cadernos de capa preta. Nas arcadas, presos por correntes finas a argolas na parede, há homens e mulheres sentados, de olhar parado e sorriso gentil, cada um com um número pintado na testa.',
        clima: ['Um aluno mede um sujeito de prática e anota, e o sujeito agradece.', 'O pano do espelho do pátio se mexe sem vento.', 'Uma ampulheta grande é virada no alto da arcada, e todos os alunos param de falar.'],
        sentidos: { cheiro: 'pedra lavada, tinta e um medo limpo, de exame', som: 'penas, correntes finas e passos de sandália em silêncio', luz: 'branca, de pátio de pedra ao meio-dia' },
        gente: 'Alunos de luvas brancas, mestres de voz de vidro, Guardas Polidas na porta, e os sujeitos de prática, gente que não pode recusar.'
      },
      pontos: [
        { id: 'sujeitos', t: 'Conversar com um sujeito de prática nas arcadas', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Ele tem um número na testa e um sorriso que não é dele. Pergunta o seu nome e diz que é bonito. Depois, rápido, quando o aluno vira as costas: "Eu era escriba aqui. Medi muita gente." E volta a sorrir.', fx: [{ xp: 25 }] }, falha: { txt: 'Ele agradece a visita com educação e não diz mais nada.' } },
        { id: 'aula', t: 'Assistir de longe a uma aula de medição', txt: 'A mestra explica como se olha nos olhos de alguém e se sabe quanto ele lembra: a pupila, a respiração, a demora da resposta. "Uma tarde tem o peso de uma pena. Um ano, de uma pedra. Uma vida, de um rio." Os alunos anotam. Ninguém olha para o espelho coberto.' },
        { id: 'aluno', t: 'Falar com um aluno que chora escondido atrás de uma coluna', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'Ele mediu o primeiro sujeito hoje e tirou uma tarde, com precisão de minuto. Não sabe de quem era a tarde. Pergunta se você acha que dá para devolver. Você não sabe. Ele limpa o rosto e volta, porque se recusar paga a década da família inteira.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'Ele limpa o rosto depressa e diz que é o pó. Você é de fora, e de fora é perigoso.' } }
      ]
    },
    'lug:m2_medidores/interior': {
      n: 'A Sala das Ampulhetas', variante: 'biblioteca', chamada: 'Entrar na sala dos registros do Colégio',
      substitui: ['pontos'],
      acesso: { teste: { per: 'enganacao', cd: 15 }, fechado: 'A porta da sala dos registros tem uma Guarda Polida e uma pergunta: o número do seu selo de Medidor. Sem selo, ou sem uma boa mentira, a porta fica fechada.' },
      txt: {
        desc: 'Uma sala comprida de prateleiras com milhares de ampulhetas pequenas, de vidro fino, cada uma com uma etiqueta e um pouco de areia escura parada no meio, que não cai. Cada ampulheta é uma medição: quanto alguém lembrava no dia em que foi medido. Os mestres a consultam como quem consulta um livro de contas.',
        clima: ['Uma ampulheta numa prateleira deixa cair um grão, sozinha, e um mestre corre para anotar.', 'O silêncio é tão grande que se ouve a areia que não cai.'],
        sentidos: { luz: 'janelas altas, e a areia das ampulhetas brilhando parada' },
        gente: 'Dois mestres velhos de luvas brancas, que trabalham aqui há trinta anos e nunca se olharam no espelho de bolso que receberam.'
      },
      pontos: [
        { id: 'ampulheta', t: 'Procurar a ampulheta de alguém conhecido', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'Você acha o nome de um copista da Torre, medido há quarenta anos, quando era jovem e ainda trabalhava para o Tributo. A areia dele está parada no meio, como todas. Embaixo, outra etiqueta, mais nova: "não comparece; presumido Vazio". Os copistas mentem bem.', fx: [{ xp: 30 }] }, falha: { txt: 'São milhares, e as etiquetas estão em letra de mestre, miúda e sem acento. Um dos velhos pergunta, sem levantar a cabeça, se você está perdido.' } },
        { id: 'grao', t: 'Ver a ampulheta que deixa cair um grão sozinha', txt: 'O mestre anota a hora e o grão. "Quando cai sozinha, a pessoa está lembrando alguma coisa que o Tributo levou", diz, como quem fala do tempo. "Acontece. Não deveria." E escreve o nome numa lista curta, que vai para a Guarda.' },
        { id: 'quebrar', t: 'Derrubar uma prateleira de ampulhetas, como quem tropeça', teste: { per: 'prestidigitacao', cd: 15 }, ok: { txt: 'Uma prateleira inteira cai, e as ampulhetas se partem, e a areia escura se espalha no chão de pedra e, enfim, cai. Os mestres gritam. Em algum lugar de Sahrim, cinquenta pessoas não vão ser chamadas para a próxima medição.', fx: [{ rep: 'memoria', v: -2 }, { rep: 'povo', v: 1 }, { xp: 40 }] }, falha: { txt: 'O seu cotovelo bate na prateleira e ela balança, e um mestre a segura com as duas mãos, e olha para você como quem mede.', fx: [{ rep: 'memoria', v: -1 }] } },
        { id: 'sair', t: 'Sair antes que a Guarda volte', txt: 'Você sai pela porta com o passo de quem tem selo, e a Guarda Polida nem vira a máscara.' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'templo'
    },
    'lug:m2_medidores/alto': {
      n: 'A Arcada de Cima', variante: 'telhado', chamada: 'Subir à arcada de cima do pátio',
      substitui: ['pontos'],
      txt: {
        desc: 'A arcada de cima dá a volta no pátio, e daqui os mestres assistem aos exames sem serem vistos, por trás de grades de pedra. Há bancos gastos, uma ampulheta enorme presa no teto e, numa das grades, um furo do tamanho de um olho, onde alguém, há muito tempo, raspou a pedra com a unha.',
        clima: ['Lá embaixo, um aluno se ajoelha diante do espelho coberto.', 'A ampulheta grande do teto deixa escorrer areia como chuva fina.']
      },
      pontos: [
        { id: 'furo', t: 'Olhar pelo furo raspado na grade', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'Pelo furo se vê exatamente o espelho do pátio, e só ele. Embaixo do furo, riscadas no banco, há marcas de quatro em quatro com um atravessado, centenas, e uma palavra: "devolvam".', fx: [{ xp: 20 }] }, falha: { txt: 'Só pátio e luz. O furo é pequeno demais para o seu olho, ou você é que olha errado.' } },
        { id: 'exame', t: 'Assistir a um exame de cima', txt: 'O pano do espelho é tirado. O aluno olha o sujeito, depois o espelho, depois o caderno, e diz um número. O espelho escurece por um instante, como água em que se derrama tinta. O sujeito sorri um pouco mais. A mestra anota: "correto".' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_medidores/subsolo': {
      n: 'As Celas de Prática', variante: 'masmorra', chamada: 'Descer às celas do Colégio',
      substitui: ['pontos', 'encontros'],
      acesso: { teste: { per: 'furtividade', cd: 14 }, fechado: 'A escada das celas desce atrás da cozinha, e há sempre um cozinheiro ou um guarda olhando. Para passar, é preciso esperar a hora certa e não ser visto.' },
      txt: {
        desc: 'Debaixo do pátio ficam as celas onde os sujeitos de prática dormem, em fileiras de esteiras limpas, alimentados e penteados. As celas não têm porta: ninguém aqui lembra de querer sair. Nas paredes, os números deles pintados em ordem, e embaixo de alguns números, em letra miúda e escondida, um nome.',
        clima: ['Um sujeito de prática cantarola uma canção de ninar sem saber de onde ela vem.', 'Um guarda passa contando cabeças, e erra, e começa de novo.']
      },
      pontos: [
        { id: 'nomes', t: 'Ler os nomes escondidos embaixo dos números', txt: 'Alguém escreveu, embaixo de cada número que conseguiu, o nome de quem dorme ali, com tinta de fuligem e letra miúda. Quarenta nomes. A letra é a mesma das paredes de Mil Espelhos na Noite dos Nomes: miúda, inclinada para trás.' },
        { id: 'levar', t: 'Tirar dali um sujeito de prática que pede, sem saber por quê, para ver o mar', teste: { per: 'furtividade', cd: 16 }, ok: { txt: 'Ela vai de mão dada, sem pressa, sorrindo para tudo. Lá fora, você a entrega a um velado de Qasr que passa na estrada, e ele não pergunta nada: cobre o rosto dela com um véu e segue. O número na testa, debaixo do véu, ninguém vai ver.', fx: [{ rep: 'povo', v: 2 }, { rep: 'memoria', v: -2 }, { xp: 50 }] }, falha: { txt: 'Um guarda vê. Você foge sozinho, e ela fica, acenando, contente com a visita.', fx: [{ rep: 'memoria', v: -1 }] } },
        { id: 'guarda', t: 'Enfrentar os guardas da ronda das celas', uma: 1, txt: 'A ronda chega antes da hora. Dois guardas do Tributo e uma Guarda Polida, que não sabem o que fazer com quem entrou, e por isso fazem o pior.', luta: { inim: [['l_guarda_tributo', 2], ['l_medidores_guarda', 1]], ok: { txt: 'Os sujeitos de prática assistem à luta inteira sentados, curiosos, e no fim aplaudem educadamente.', fx: [{ xp: 40 }, { rep: 'memoria', v: -1 }] } } }
      ],
      encontros: [{ p: 2, g: [['l_guarda_tributo', 2]] }, { p: 1, g: [['l_medidores_guarda', 2]] }],
      luz: 'penumbra', perigo: 2, musica: 'subsolo'
    },
    'lug:m2_medidores/ceu': {
      n: 'O Céu Medido', variante: 'aereo', chamada: 'Olhar o céu do pátio do Colégio',
      substitui: ['pontos'],
      txt: {
        desc: 'No pátio do Colégio, à noite, os alunos treinam medindo as estrelas: quanto brilho cada uma tem, quanto perdeu desde a última noite. Há um mapa pintado no chão de pedra, e as estrelas que perdem brilho são marcadas com um ponto de tinta. O pátio está coberto de pontos.',
        clima: ['Um aluno mede uma estrela com o polegar estendido.', 'O espelho coberto do pátio reflete um pedaço de céu pela fresta do pano.']
      },
      pontos: [
        { id: 'medir', t: 'Medir uma estrela com os alunos', teste: { per: 'natureza', cd: 13 }, ok: { txt: 'Você mede uma estrela ao norte e ela está mais fraca que no mapa. O aluno do lado anota, e depois sussurra que a mestra diz que as estrelas são lembranças, e que o céu também paga o Tributo.', fx: [{ xp: 15 }] }, falha: { txt: 'O seu polegar treme, e a estrela some atrás dele.' } },
        { id: 'fresta', t: 'Olhar o reflexo do céu pela fresta do pano do espelho', txt: 'Pela fresta, o espelho mostra um pedaço de céu, mas o céu do espelho é dourado, de crepúsculo, embora seja noite. Você solta o pano, e ele cai de volta sozinho, como pálpebra.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       A CARAVANA PARADA
       ================================================================== */
    'lug:m2_caravana_parada': {
      txt: {
        desc: 'A Caravana Parada é uma cidade de tendas no meio do deserto, em volta de trezentos camelos ajoelhados que ninguém lembra de levantar. As tendas foram remendadas tantas vezes que não sobra pano da primeira, e diante de cada uma há caixas de madeira com o lacre de cera do Tributo, empilhadas como muros, com a areia de vinte anos do lado do vento. Todo dia de manhã alguém grita "amanhã partimos", e todo mundo concorda.',
        clima: ['Um camelo ajoelhado mastiga devagar, olhando para o horizonte para onde não vai.', 'Uma boneca de pano, esquecida, está sentada numa caixa lacrada.', 'Alguém dobra uma tenda, pensa, e desdobra de novo.'],
        sentidos: { cheiro: 'camelo, lã velha, tâmara seca e cera quente', som: 'sinos de camelo que quase não tocam e conversas sobre a viagem de amanhã', luz: 'sol de deserto aberto e a sombra remendada das tendas' },
        gente: 'Mercadores que esqueceram para onde iam, os filhos deles, que nasceram aqui e nunca viram uma cidade, e viajantes que param para comprar água e acabam ficando uma semana.'
      },
      historia: {
        fundacao: 'A caravana saiu do norte vinte anos atrás com trezentos camelos e uma carga de caixas lacradas para entregar, e parou aqui uma noite para pagar o Tributo da década a um escrivão de estrada. De manhã, ninguém lembrava do destino.',
        ferida: 'O escrivão levou, de todos ao mesmo tempo, a lembrança do caminho. Desde então a caravana espera alguém lembrar, e enquanto espera vende a carga das caixas sem lacre, aos poucos, e não abre as lacradas, porque é crime contra o Tributo e porque ninguém lembra o que há dentro.',
        agora: 'Há gente de vinte anos que nasceu na Caravana e nunca viu uma cidade, e começa a perguntar para onde se ia. O chefe grita "amanhã partimos" toda manhã, e os jovens, este ano, começaram a responder "para onde?".',
        segredo: 'As caixas lacradas não são da caravana: são o último tributo de uma cidade que o Arquivo diz nunca ter existido, que a caravana devia levar ao Arquivo. Algumas pessoas da caravana lembram, à noite, de uma cidade de pedra amarela, e não dizem a ninguém.',
        quem: [
          { n: 'o velho chefe da caravana', papel: 'o que grita "amanhã partimos" toda manhã', quer: 'chegar, aonde quer que fosse, antes de morrer', teme: 'que a resposta seja um lugar que não existe mais' },
          { n: 'Salma', papel: 'moça nascida na Caravana, que nunca viu uma cidade', quer: 'saber para onde a gente ia', teme: 'ir embora sozinha e esquecer o caminho de volta' },
          { n: 'Ayyub Fivela', papel: 'consertador de selas e de tendas', quer: 'que alguém compre de uma vez os trezentos camelos', teme: 'o dia em que alguém abrir uma caixa lacrada' }
        ]
      },
      pontos: [
        { id: 'partimos', t: 'Estar presente no grito da manhã', txt: '"Amanhã partimos!" O velho grita de cima de uma caixa, e todos concordam, sem levantar a cabeça. Este ano, do fundo, uma voz jovem pergunta "para onde?". O velho fica parado em cima da caixa muito tempo. Depois desce e vai tomar chá.' },
        { id: 'caixas', t: 'Examinar o lacre de uma caixa do Tributo', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'O lacre tem o selo do Arquivo e uma palavra que você não consegue ler, porque os olhos escorregam nela como em vidro molhado. É a mesma palavra que dizem estar riscada nas paredes de uma cidade amarela, perto da costa.', fx: [{ descobre: 'm2_ilim_sar' }, { xp: 25 }] }, falha: { txt: 'Um mercador se põe entre você e a caixa e oferece, muito gentil, um camelo por quase nada.' } },
        { id: 'camelo', t: 'Tentar levantar um dos camelos ajoelhados', teste: { per: 'adestrar', cd: 15 }, ok: { txt: 'O camelo levanta, devagar, resmungando, e fica de pé pela primeira vez em anos. A caravana inteira para e olha, e alguém começa a chorar. Ninguém parte. Mas o camelo fica de pé até a noite.', fx: [{ rep: 'povo', v: 1 }, { cond: 'inspirado' }] }, falha: { txt: 'O camelo cospe em você com vinte anos de pontaria.' } }
      ]
    },
    'lug:m2_caravana_parada/interior': {
      n: 'A Tenda do Meio', variante: 'taverna', chamada: 'Entrar na Tenda do Meio',
      substitui: ['pontos'],
      txt: {
        desc: 'A tenda maior da Caravana fica no meio do acampamento e serve de taverna, de conselho e de casa de quem não tem tenda. Tem tapetes do norte gastos até a trama, uma chaleira de cobre que nunca esfria e um mapa de couro pendurado no mastro, com o caminho da caravana desenhado até um ponto no meio do deserto, onde a tinta para.',
        clima: ['Alguém aponta o fim da tinta no mapa e discute com outro sobre o que vem depois.', 'A chaleira chia, e um menino de recados traz copos para todos.'],
        sentidos: { cheiro: 'chá forte, lã e fumaça de esterco', som: 'discussões sobre a viagem e uma flauta do norte', luz: 'lamparinas e a fresta de sol do mastro' },
        gente: 'Mercadores da Caravana, viajantes de passagem e a moça nascida ali, que faz perguntas a todo mundo que vem de fora.'
      },
      pontos: [
        { id: 'mapa', t: 'Estudar o mapa de couro do mastro', teste: { per: 'sobrevivencia', cd: 14 }, ok: { txt: 'A tinta para aqui, mas o couro tem marcas de dobra que continuam: alguém desenhou o resto do caminho com uma ponta seca, sem tinta, e só se vê de lado, contra a luz. A estrada vai para a costa leste, perto dos faróis. Para uma cidade sem nome no mapa.', fx: [{ flag: 'amb_carparada_mapa' }, { xp: 30 }] }, falha: { txt: 'Só um mapa e uma tinta que para. Os mercadores dizem que já olharam mil vezes.' } },
        { id: 'salma', t: 'Responder às perguntas da moça nascida na Caravana', txt: 'Ela quer saber como é uma cidade de verdade: se as casas não andam, se as ruas têm nome, se alguém dorme sem ouvir camelo. Você conta. Ela ouve como quem decora. No fim pergunta, baixinho, se dá para ir e voltar.' },
        { id: 'rumores', t: 'Ouvir as discussões da Tenda do Meio', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir na Tenda do Meio', acao: 'estalagem' },
        { id: 'loja', t: 'Comprar da carga que se vende sem lacre', loja: 'm2_caravana' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_caravana_parada/alto': {
      n: 'O Muro de Caixas', variante: 'muralha', chamada: 'Subir no muro de caixas lacradas',
      substitui: ['pontos'],
      txt: {
        desc: 'As caixas do Tributo, empilhadas do lado do vento, formam um muro torto que protege o acampamento das tempestades, e os mais novos da Caravana sobem nele para ver longe. Lá de cima, o deserto é igual para todos os lados, e é fácil entender como trezentas pessoas esqueceram para onde iam: não há nada que lembre.',
        clima: ['O vento assobia nas frestas entre as caixas.', 'A areia do lado do vento chega quase ao topo do muro.']
      },
      pontos: [
        { id: 'leste', t: 'Olhar para o leste, para onde o mapa apontaria', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'No horizonte do leste, um piscar de farol. E mais perto, no meio do deserto, uma coisa amarela, pequena, entre duas dunas, que pode ser pedra ou pode ser casa. Quando você aponta, ninguém da Caravana consegue ver.', fx: [{ xp: 20 }] }, falha: { txt: 'Areia, areia, areia. O vento joga um pouco dela nos seus olhos, para não esquecer.' } },
        { id: 'escutar', t: 'Encostar o ouvido numa caixa lacrada', txt: 'De dentro vem um som baixo, de muitas vozes misturadas, como uma praça vista de longe. Uma das vozes ri. Você tira o ouvido depressa, e a caixa fica quieta.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_caravana_parada/ceu': {
      n: 'O Céu do Caminho Esquecido', variante: 'aereo', chamada: 'Olhar o céu da Caravana',
      substitui: ['pontos'],
      txt: {
        desc: 'Os caravaneiros antigos navegavam pelas estrelas, e os velhos da Caravana ainda olham para cima toda noite tentando lembrar qual delas seguiam. Discutem, apontam, desistem. Os jovens, que nunca viajaram, olham para o céu como para um teto.',
        clima: ['Um velho aponta uma estrela, hesita, e aponta outra.', 'Os camelos ajoelhados viram a cabeça para o leste, todos juntos, e voltam.']
      },
      pontos: [
        { id: 'estrela', t: 'Ajudar os velhos a lembrar qual estrela seguiam', teste: { per: 'sobrevivencia', cd: 14 }, ok: { txt: 'Você pergunta do que eles lembram: o frio, a direção do vento, a hora. Juntando os pedaços, há uma estrela só que serve, baixa no leste. Um velho começa a chorar, porque lembra: "É essa. A gente seguia essa." E não lembra mais nada.', fx: [{ rep: 'povo', v: 1 }, { xp: 30 }] }, falha: { txt: 'Cada velho aponta uma estrela diferente, e a discussão vai até o sol nascer.' } },
        { id: 'camelos', t: 'Reparar para onde os camelos olham à noite', txt: 'Todos para o leste, ao mesmo tempo, quando a estrela baixa sobe. Os camelos lembram. Ninguém pergunta aos camelos.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       AS RUÍNAS DE ILIM-SAR
       ================================================================== */
    'lug:m2_ilim_sar': {
      txt: {
        desc: 'A cidade não está em nenhum mapa, e mesmo assim está aqui: pedra amarela entre duas dunas, ruas inteiras, portas abertas, panelas no fogão e roupa no varal, seca há cem anos. Não há ossos nem corpos, nada que diga que alguém morreu, só que alguém morava. Nas paredes, em todas, alguém riscou a mesma palavra milhares de vezes, a faca, a carvão, a unha, e os olhos escorregam nela como em vidro molhado.',
        clima: ['Uma roupa no varal balança com o vento, seca, sem cor.', 'Uma porta bate sozinha, e o barulho volta de todas as ruas.', 'Uma raspadeira de ferro chia numa parede longe.'],
        sentidos: { cheiro: 'pó de pedra amarela e um cheiro de comida que já devia ter acabado', som: 'portas, vento e raspadeiras', luz: 'amarela, quente, sem sombra de gente' },
        gente: 'Ninguém de Ilim-Sar. Raspadores do Arquivo, de raspadeira na mão, uma gnoma que mede paredes, e de vez em quando um mineiro esquecido que chega a pé e senta numa porta, como quem chegou em casa.'
      },
      pontos: [
        { id: 'palavra', t: 'Tentar ler a palavra riscada nas paredes', teste: { sv: 'int', cd: 16 }, ok: { txt: 'Os olhos escorregam, escorregam, e então param por meio segundo numa letra só, a primeira, que é a mesma letra com que começa a palavra "ficar" na língua velha. Depois escorregam de novo. Meio segundo. Mas você leu.', fx: [{ flag: 'amb_ilim_letra' }, { xp: 40 }] }, falha: { txt: 'A palavra escorre dos olhos como água, e a cabeça dói até a noite.', fx: [{ dano: '1d4', t: 'psi' }] } },
        { id: 'panela', t: 'Olhar dentro de uma panela no fogão', txt: 'Lentilha com cominho, seca, intacta, de cem anos. Do lado, duas tigelas postas na mesa e uma colher no chão, como se alguém tivesse levantado para atender a porta e não voltado. Você põe a colher de volta na mesa. Não sabe por quê.' },
        { id: 'raspadores', t: 'Atrapalhar o trabalho dos raspadores', teste: { per: 'enganacao', cd: 14 }, ok: { txt: 'Você diz ao chefe dos raspadores que a gnoma mandou começar pela outra rua, e eles vão, e passam a tarde raspando uma parede onde a palavra não estava. Uma rua inteira de Ilim-Sar fica escrita mais um dia.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'O chefe dos raspadores manda perguntar à gnoma. A gnoma manda dizer que você nunca esteve aqui, e anota.', fx: [{ rep: 'memoria', v: -1 }] } }
      ]
    },
    'lug:m2_ilim_sar/alto': {
      n: 'O Terraço da Casa Mais Alta', variante: 'telhado', chamada: 'Subir ao terraço da casa mais alta',
      substitui: ['pontos'],
      txt: {
        desc: 'A casa mais alta de Ilim-Sar tem um terraço de lajes amarelas com vasos de barro onde as plantas secaram de pé, e um banco virado para o mar, que dali se vê como uma linha verde. Na mureta do terraço, a palavra riscada aparece uma vez só, grande, funda, feita com calma, por alguém que teve tempo.',
        clima: ['O vento do mar chega com cheiro de sal e passa reto pela cidade vazia.', 'Uma planta seca no vaso se desfaz em pó quando o vento bate.']
      },
      pontos: [
        { id: 'banco', t: 'Sentar no banco virado para o mar', txt: 'O banco é gasto no meio, de muito sentar. Daqui se vê o mar, a costa e, longe, o farol de espelho piscando. Quem morava aqui olhava o mar todo dia. Você fica um tempo, e por um instante tem certeza de que alguém sentou do seu lado.' },
        { id: 'mureta', t: 'Passar os dedos na palavra grande da mureta', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'Os dedos sentem o que os olhos não leem: são quatro sinais, e o último é uma porta. Não uma porta aberta, como nas cartelas raspadas: uma porta fechada, com alguém do lado de dentro.', fx: [{ xp: 35 }] }, falha: { txt: 'A pedra é morna e lisa, e os sinais somem debaixo dos dedos como debaixo dos olhos.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_ilim_sar/subsolo': {
      n: 'Os Porões de Pedra Amarela', variante: 'porao', chamada: 'Descer aos porões de Ilim-Sar',
      substitui: ['pontos'],
      txt: {
        desc: 'Debaixo das casas, porões de pedra amarela ligados uns aos outros por passagens baixas, como se a cidade inteira fosse uma casa só por baixo. Há jarros de azeite cheios, sacos de grão que viraram pó, e em todas as paredes, também aqui, a palavra riscada, só que mais funda, mais desesperada, feita no escuro.',
        clima: ['Um jarro de azeite cheio, com o lacre intacto, brilha na tocha.', 'De uma passagem baixa vem o som de uma raspadeira que ninguém segura.'],
        sentidos: { luz: 'só a que se traz, e a pedra amarela devolve dourada' }
      },
      pontos: [
        { id: 'masmorra', t: 'Explorar: As Ruas Apagadas', acao: 'masmorra', desc: 'Masmorra · nível 7+ · 7 salas', k: 'mas' },
        { id: 'jarros', t: 'Abrir um jarro de azeite de cem anos', fx: [{ ouro: 6 }], txt: 'O azeite está bom, claro, cheiroso, como se fosse do ano. Nada em Ilim-Sar estraga, porque, diz o Arquivo, nada aqui existiu. Você enche um odre. Na Caravana Parada pagariam bem por azeite que não azeda.' },
        { id: 'raspadeira', t: 'Seguir o som da raspadeira que ninguém segura', txt: 'Numa passagem estreita, uma raspadeira de ferro raspa a palavra da parede, sozinha, devagar, e atrás dela a palavra volta a aparecer, riscada de novo por uma unha que ninguém vê. As duas trabalham há cem anos, e nenhuma ganhou.' }
      ],
      luz: 'trevas', perigo: 2, musica: 'masmorra'
    },
    'lug:m2_ilim_sar/ceu': {
      n: 'O Céu Sem Assento', variante: 'mitico', chamada: 'Olhar o céu sobre a cidade vazia',
      substitui: ['pontos'],
      txt: {
        desc: 'Ilim-Sar, no índice do Arquivo, quer dizer "sem assento", e à noite o céu sobre a cidade parece concordar: as estrelas não ficam paradas, tremem de leve, como se não tivessem onde se apoiar. Os mineiros esquecidos que vêm dormir nas portas olham para cima e dizem nomes de estrelas numa língua que ninguém fala.',
        clima: ['Uma estrela treme e muda de lugar, um palmo.', 'Um mineiro esquecido aponta o céu e diz uma palavra que escorrega do ouvido.']
      },
      pontos: [
        { id: 'mineiro', t: 'Perguntar a um mineiro esquecido o nome de uma estrela', teste: { per: 'intuicao', cd: 15 }, ok: { txt: 'Ele diz devagar, e desta vez a palavra não escorrega: é um nome de mulher, curto, e ele sorri ao dizer, como quem chama alguém da cozinha. Depois esquece, e pergunta o seu nome.', fx: [{ xp: 30 }] }, falha: { txt: 'A palavra entra num ouvido e sai do outro, e sobra só a vontade de perguntar de novo.' } },
        { id: 'tremer', t: 'Observar as estrelas que tremem', txt: 'Tremem todas juntas, de leve, para o mesmo lado, como água num copo que alguém carrega. O céu de Ilim-Sar está sendo carregado para algum lugar. Ou está esperando que o soltem.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       A TENDA DAS LEMBRANÇAS FALSAS
       ================================================================== */
    'lug:m2_tenda_lembrancas': {
      txt: {
        desc: 'Na beira da estrada entre a capital e o Oásis dos Vazios, uma tenda de listras vermelhas e brancas, com tapetes no chão, almofadas e um bule de chá de lótus sempre quente. Na porta, uma tabuleta: "Lembranças de Família. Sob medida. Pagamento em água ou em moeda." Os Vazios saem dali sorrindo, e alguns voltam toda semana para ouvir de novo.',
        clima: ['Um Vazio sai da tenda chorando de felicidade e agradece ao camelo do lado.', 'O cheiro de chá de lótus vem com o vento até a estrada.', 'Uma voz de quem canta para dormir conta, lá dentro, uma casa de pátio azul.'],
        sentidos: { cheiro: 'chá de lótus, incenso e lã de tapete', som: 'uma voz macia contando uma vida, e alguém respondendo "sim, sim"', luz: 'a luz vermelha e branca das listras da lona' },
        gente: 'A contadora, de véu cor de areia e voz de canção de dormir, Vazios que pagam em água, e às vezes uma família de verdade que veio buscar alguém e não sabe se deve.'
      },
      pontos: [
        { id: 'ouvir', t: 'Ouvir da porta uma lembrança sendo vendida', txt: 'Uma casa de pátio azul, uma mulher que fazia pão de areia, um dia de bordar o nome na manga. A contadora conta devagar, segurando as mãos do Vazio, e ele repete as partes de que mais gosta. É mentira, inteira. É a coisa mais bonita que ele tem.' },
        { id: 'pensar', t: 'Decidir o que você acha disso', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'Você olha o rosto do Vazio quando sai: está inteiro, por uma semana. E olha o rosto de quem espera do lado de fora, a família de verdade, que não sabe se diz a verdade a ele. Não há resposta boa aqui. Há só duas maneiras de doer.', fx: [{ xp: 25 }] }, falha: { txt: 'Você tem certeza do que acha. Depois vê o sorriso do Vazio e não tem mais.' } }
      ]
    },
    'lug:m2_tenda_lembrancas/interior': {
      n: 'Dentro da Tenda Listrada', variante: 'salao', chamada: 'Entrar na tenda da contadora',
      substitui: ['pontos'],
      txt: {
        desc: 'Dentro, almofadas em volta de um bule e, num baú aberto, os materiais do ofício: retalhos de tecido de várias casas, pedrinhas de várias praias, vidros de cheiro, uma colher de pau gasta. A contadora usa as coisas para dar peso à mentira: põe na mão do Vazio a pedrinha da praia da infância que ele nunca teve, e ele a reconhece.',
        clima: ['A contadora serve chá e não pergunta nada.', 'Um retalho azul desliza do baú e fica no tapete.'],
        sentidos: { cheiro: 'lótus, lã e o doce dos vidros de cheiro' },
        gente: 'A contadora, que diz que todo mundo tem direito a uma mãe, mesmo inventada.'
      },
      pontos: [
        { id: 'comprar', t: 'Comprar uma lembrança falsa para você', uma: 1, fx: [{ ouro: -3 }, { cond: 'inspirado' }], txt: 'Ela segura as suas mãos e pergunta pouco. Depois conta um dia de chuva, uma cozinha quente, alguém rindo de você com carinho. Você sabe que é mentira. Não importa: por uma semana, o dia de chuva é seu.' },
        { id: 'bau', t: 'Examinar os objetos do baú', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'No fundo do baú, embrulhada em pano, uma coisa que não é material de ofício: um recibo do Tributo com selo, antigo, em nome da própria contadora. Ela vendeu tudo o que lembrava há muitos anos. As lembranças que ela conta são as que ela inventou para si mesma primeiro.', fx: [{ xp: 30 }] }, falha: { txt: 'Retalhos, pedrinhas e cheiros. A contadora olha você mexer e sorri, como quem já viu muita gente procurar a verdade num baú.' } },
        { id: 'perguntar', t: 'Perguntar à contadora se ela não tem medo de mentir', txt: '"Mentir?", ela ri, baixinho. "O espelho levou a verdade deles. Eu dou uma casa. Quem é o ladrão?" E serve mais chá. "Se a filha dele quiser contar a verdade, eu sento do lado e seguro a mão dele. Também sei fazer isso."' },
        { id: 'descanso', t: 'Descansar com uma xícara de chá de lótus', descanso: 'curto' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_tenda_lembrancas/ceu': {
      n: 'O Céu Inventado', variante: 'aereo', chamada: 'Olhar o céu da beira da estrada',
      substitui: ['pontos'],
      txt: {
        desc: 'A contadora também vende céus: conta aos Vazios que estrela eles olhavam da janela de casa, e eles saem procurando. Na beira da estrada, à noite, há sempre um ou dois deitados na areia, apontando para uma estrela que nunca viram e reconhecendo.',
        clima: ['Um Vazio aponta uma estrela e diz "a minha janela".', 'O chá de lótus esfria na xícara de quem esqueceu de beber.']
      },
      pontos: [
        { id: 'janela', t: 'Deitar ao lado de um Vazio e procurar a estrela da janela dele', txt: 'Ele aponta, feliz, e você procura e finge achar. Depois acha de verdade: uma estrela pequena, firme, que de fato parece vista de uma janela. Pode ser que a contadora tenha escolhido bem. Pode ser que todo céu sirva.' },
        { id: 'escolher', t: 'Escolher uma estrela para você, sem ninguém contar', teste: { per: 'religiao', cd: 12 }, ok: { txt: 'Você escolhe uma e decide que é sua, sem história nenhuma. É estranho e é bom: a única coisa em Sahrim que ninguém anotou.', fx: [{ cond: 'abencoado' }] }, falha: { txt: 'Todas parecem de alguém. Você desiste e dorme na areia.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       AS DUNAS CANTANTES
       ================================================================== */
    'lug:m2_dunas_cantantes': {
      txt: {
        desc: 'As Dunas Cantantes ficam na borda oeste do deserto, altas como torres, de areia fina cor de mel. Quando o vento passa por cima delas, elas cantam: um som grave e comprido, como um sopro numa jarra, que entra pelo chão e sobe pelos ossos. Os nômades dizem que a areia guarda a voz de quem morreu de sede, e que, prestando atenção, dá para ouvir nomes.',
        clima: ['A duna maior começa a cantar, e os camelos se deitam.', 'Um nome passa no meio do canto, ou parece passar.', 'No horizonte, uma parede marrom de tempestade sobe devagar.'],
        sentidos: { cheiro: 'areia quente e couro de tenda', som: 'o canto das dunas, grave, que se sente nos dentes', luz: 'cor de mel ao entardecer; marrom quando a tempestade vem' },
        gente: 'Nômades de passagem, gente que acampa semanas à espera de um nome só, e um ou outro escriba do Arquivo que veio anotar os nomes que a areia canta.'
      },
      pontos: [
        { id: 'ouvir', t: 'Deitar com o ouvido na areia e escutar', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'No meio do canto, uma voz, longe, diz um nome de homem duas vezes e para. Um velho acampado ao lado levanta a cabeça de repente, como quem ouviu chamar. Não era o nome que ele esperava. Ele deita de novo.', fx: [{ xp: 25 }] }, falha: { txt: 'Só o canto, grave e sem palavras, e os seus dentes vibrando.' } },
        { id: 'acampar', t: 'Acampar ao pé da duna maior', acao: 'acampar' },
        { id: 'tempestade', t: 'Proteger o acampamento da tempestade que vem', teste: { per: 'sobrevivencia', cd: 14 }, ok: { txt: 'Camelos deitados de costas para o vento, tendas baixas, panos molhados no rosto. A tempestade passa por cima como um rio de areia, e quando passa a duna canta mais alto, e os nômades dizem que ela gostou.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'A tempestade leva metade das tendas e enche de areia tudo o que vocês têm.', fx: [{ dano: '1d6', t: 'cort' }] } }
      ]
    },
    'lug:m2_dunas_cantantes/alto': {
      n: 'A Crista da Duna Maior', variante: 'torre', chamada: 'Subir à crista da duna maior',
      substitui: ['pontos'],
      txt: {
        desc: 'A crista da duna maior é fina como lâmina, e lá em cima o canto não vem de baixo: vem de dentro de você. O vento passa assobiando, a areia escorre pelos dois lados, e daqui se vê o deserto inteiro para o leste e, para o oeste, a terra de pedra que leva às planícies dos outros reinos.',
        clima: ['A areia escorre da crista como água de jarro.', 'O canto muda de tom quando você respira.']
      },
      pontos: [
        { id: 'cantar', t: 'Cantar junto com a duna', teste: { per: 'atuacao', cd: 14 }, ok: { txt: 'Você acha o tom da duna, e por um momento as duas vozes são uma. Lá embaixo, os nômades param e olham para cima. Quando você para, a duna continua por mais um tempo, com o seu tom, como quem aprendeu.', fx: [{ cond: 'inspirado' }, { xp: 20 }] }, falha: { txt: 'A sua voz desafina contra a da duna, e a areia escorre debaixo dos seus pés, e você desce a duna mais depressa do que subiu.', fx: [{ dano: '1d4', t: 'cont' }] } },
        { id: 'oeste', t: 'Olhar para o oeste, para fora de Sahrim', txt: 'A areia termina numa linha, e depois começa a pedra, e depois a terra seca da planície, e o céu de lá tem outra cor, mais suja, de campo de batalha. Daqui, Sahrim parece um lugar limpo. Só daqui.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_dunas_cantantes/subsolo': {
      n: 'O Que a Areia Guarda', variante: 'gruta', chamada: 'Cavar até o oco debaixo da duna',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo da duna maior a areia é firme e forma um oco, uma gruta de paredes de areia endurecida pelo próprio peso, onde o canto chega abafado e mais grave, como coração. Aqui estão as coisas que a areia guardou: um odre, uma sandália, os ossos de um camelo, um cajado de pastor, e o vento que entra pelas frestas sai de novo cantando.',
        clima: ['O canto, aqui embaixo, bate como coração.', 'Um fio de areia cai do teto e não para de cair.']
      },
      pontos: [
        { id: 'cajado', t: 'Examinar o cajado de pastor', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'No cajado há um nome entalhado a faca, de um pastor que saiu com o rebanho no verão da grande seca. Lá em cima, há um velho acampado há semanas esperando ouvir esse nome. A areia já cantou. Ele é que não ouviu.', fx: [{ flag: 'amb_dunas_cajado' }, { xp: 30 }] }, falha: { txt: 'Madeira seca e um entalhe gasto que você não consegue ler.' } },
        { id: 'levar', t: 'Levar o cajado ao velho que espera lá em cima', se: { flag: 'amb_dunas_cajado' }, uma: 1, fx: [{ rep: 'povo', v: 2 }, { cond: 'abencoado' }], txt: 'Ele segura o cajado com as duas mãos e passa os dedos no nome, uma vez, duas. Não chora. Diz "obrigado" e começa a desmontar a tenda, depois de semanas. Pede que vocês ajudem a cavar, e diz que agora sabe onde.' }
      ],
      encontros: [{ p: 2, g: [['srd_escorpiao_gigante', 1]] }, { p: 1, g: [['srd_ankheg', 1]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_dunas_cantantes/ceu': {
      n: 'O Céu que Escuta', variante: 'mitico', chamada: 'Olhar o céu sobre as dunas que cantam',
      substitui: ['pontos'],
      txt: {
        desc: 'Nas Dunas Cantantes, à noite, o vento para e as dunas se calam, e o silêncio é tão grande que os nômades dizem que é o céu que está escutando. É nessa hora que se diz um nome para o alto, uma vez só, e se espera: se uma estrela cair, a pessoa ouviu.',
        clima: ['O silêncio é tão grande que se ouve o próprio sangue.', 'Uma estrela cai longe, e alguém agradece em voz baixa.']
      },
      pontos: [
        { id: 'nome', t: 'Dizer um nome para o céu e esperar', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Você diz o nome, e o silêncio engole. Muito tempo depois, uma estrela risca o céu bem em cima de você, devagar, e os nômades em volta dizem "ouviu", todos juntos, sem combinar.', fx: [{ cond: 'abencoado' }, { xp: 20 }] }, falha: { txt: 'Nenhuma estrela cai. Os nômades dizem que às vezes a pessoa ouve e não responde, e que isso também é resposta.' } },
        { id: 'escutar', t: 'Ficar em silêncio com os nômades', txt: 'Ninguém fala. Depois de um tempo, você percebe que o silêncio tem forma, como um quarto grande e escuro, e que você está dentro dele, e que não está sozinho.' }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },

    /* ==================================================================
       OS ALTOS E BAIXOS QUE FALTAVAM
       ================================================================== */
    'lug:m2_lagrimas/alto': {
      n: 'A Tamareira das Carpideiras', variante: 'telhado', chamada: 'Subir na tamareira maior do oásis',
      substitui: ['pontos'],
      txt: {
        desc: 'A tamareira maior do oásis tem uma plataforma de varas no alto, onde as carpideiras sobem para descansar a voz entre um choro de aluguel e outro. Lá de cima o som das tendas chega abafado, como mar, e se vê a estrada da capital, onde os guardas de branco esperam do lado de fora da linha de pedras.',
        clima: ['Uma carpideira cochila nas varas, de lenço no rosto.', 'O choro das tendas sobe como maré e baixa.']
      },
      pontos: [
        { id: 'carpideira', t: 'Conversar com a carpideira que descansa a voz', teste: { per: 'persuasao', cd: 12 }, ok: { txt: 'Ela chora por ofício há vinte anos e não lembra a última vez que chorou por ela mesma. Diz que, aqui em cima, longe das tendas, às vezes quase consegue. Pede que você fique calado um tempo do lado dela. Você fica. Ela não chora. Mas agradece como se tivesse chorado.', fx: [{ cond: 'inspirado' }] }, falha: { txt: 'Ela pede silêncio com um gesto: a voz dela custa dinheiro, e está de folga.' } },
        { id: 'guardas', t: 'Olhar os guardas de branco na estrada', txt: 'De cima, dá para ver o jogo inteiro: os guardas esperam do lado de fora da linha, e quem chora antes de chegar paga em lembrança; quem chega a tempo paga em prata. Uma mulher corre os últimos passos com a mão na boca e cruza a linha, e só então se deixa cair. Os guardas voltam a esperar.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_tenda_lembrancas/alto': {
      n: 'O Mastro da Tenda Listrada', variante: 'torre', chamada: 'Subir no mastro da tenda',
      substitui: ['pontos'],
      txt: {
        desc: 'O mastro da tenda listrada tem uma bandeirola vermelha no alto, que se vê da estrada de muito longe, e os Vazios que andam pelo deserto sem saber para onde seguem a bandeirola sem saber por quê. Lá de cima se vê a estrada inteira, da capital ao Oásis dos Vazios, e as figuras que andam nela devagar, sozinhas, em direção à tenda.',
        clima: ['A bandeirola estala, e longe, na estrada, alguém muda de rumo.', 'Uma figura sozinha anda devagar pela estrada, olhando para o alto.']
      },
      pontos: [
        { id: 'bandeirola', t: 'Perguntar à contadora por que a bandeirola é vermelha', txt: '"Porque é a cor que se vê mais longe", ela diz, lá de baixo. "E porque os Vazios esquecem tudo, menos que vermelho é cor de casa. Ninguém sabe por quê. Talvez todas as mães do deserto usassem um lenço vermelho." Ela ri. "Talvez eu tenha inventado isso também."' },
        { id: 'figura', t: 'Acompanhar com os olhos uma figura na estrada', teste: { per: 'percepcao', cd: 13 }, ok: { txt: 'É um Vazio, velho, de pés descalços, que para a cada cem passos e olha para a bandeirola, e segue. Atrás dele, longe, uma moça de turbante de caravana o segue também, sem se aproximar, como quem protege. Vai chegar à tenda antes do anoitecer, e a moça vai esperar do lado de fora.', fx: [{ xp: 15 }] }, falha: { txt: 'Uma figura na estrada, ou uma sombra de duna. O calor faz tudo tremer.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_tenda_lembrancas/subsolo': {
      n: 'O Baú Enterrado', variante: 'gruta', chamada: 'Cavar onde a contadora guarda o que não vende',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Atrás da tenda, debaixo de um tapete velho e de um palmo de areia, há uma cova forrada de esteira onde a contadora guarda as lembranças que não vende: histórias inventadas que ficaram boas demais, ou tristes demais, escritas em pedaços de pano e enroladas como cartas. Há centenas, e algumas têm, na ponta, o nome de quem ela pensou em contar e desistiu.',
        clima: ['O vento levanta um canto do tapete, e a areia escorre para dentro da cova.', 'Um rolo de pano tem uma fita vermelha amarrada, desbotada.']
      },
      pontos: [
        { id: 'ler', t: 'Ler uma das histórias que ela não vendeu', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'É a história de uma moça que vendeu tudo o que lembrava para pagar a década da família, e acordou num oásis, e começou a inventar para si mesma uma casa, uma mãe, um nome. No fim do pano, escrito por cima, com outra tinta: "não contar a ninguém, nem a mim".', fx: [{ xp: 25 }] }, falha: { txt: 'O pano está desbotado, e as palavras se desfazem como a lembrança de um sonho.' } },
        { id: 'fechar', t: 'Fechar a cova e alisar a areia por cima', txt: 'Você enterra de novo o baú, alisa a areia e põe o tapete no lugar. Lá na frente, a contadora conta a um Vazio uma casa de pátio azul, e ele ri. Nenhum dos dois sabe que você esteve aqui. É melhor assim, e você sabe disso.' }
      ],
      encontros: [{ p: 1, g: [['srd_escorpiao_gigante', 1]] }],
      luz: 'penumbra', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_caravana_parada/subsolo': {
      n: 'Debaixo das Caixas', variante: 'porao', chamada: 'Rastejar por baixo do muro de caixas',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Debaixo do muro de caixas lacradas, onde a areia de vinte anos fez montes, há um espaço oco, quente e escuro, onde os camelos mais velhos se deitam no verão e onde os mais novos da Caravana se escondem para conversar longe dos velhos. As tábuas das caixas, por baixo, estão riscadas com desenhos a carvão: cidades, rios, camelos de pé, uma estrada que vai para o leste.',
        clima: ['Um camelo velho rumina no escuro e não se mexe.', 'Um desenho a carvão mostra uma cidade de pedra amarela com gente nas janelas.']
      },
      pontos: [
        { id: 'desenhos', t: 'Ler os desenhos riscados por baixo das caixas', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Os mais novos desenharam para onde acham que a caravana ia: cidades, mares, montanhas. Mas há um desenho mais velho, de mão firme, repetido em várias tábuas: uma cidade de pedra amarela, entre duas dunas, com roupa no varal. Quem desenhou estava lá. E desenhou de costas, como quem foi embora.', fx: [{ xp: 25 }, { descobre: 'm2_ilim_sar' }] }, falha: { txt: 'Camelos e cidades e rios, desenhados por gente que nunca viu nenhum dos três.' } },
        { id: 'jovens', t: 'Conversar com os mais novos escondidos ali', txt: 'Eles cochicham sobre partir. Não com a caravana: sozinhos. Um quer ver o mar, outra quer uma cidade com ruas de nome. Perguntam se é verdade que lá fora se esquece o caminho de volta. Você diz que depende de quem espera. Eles ficam pensando nisso muito tempo.' }
      ],
      encontros: [{ p: 1, g: [['srd_serpente_venenosa', 2]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    }
  });
})();
