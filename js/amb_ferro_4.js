/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império de Ferro, parte 4: o Antro, o Mundo de Baixo do Ferro.
   REINOS_BAIXO.cidades.antro tem quatro entradas, e cada uma desce a um bairro da cidade secreta:
     Minas de Durn   -> a Feira do Pão Quente (o Conselho das Três Lamparinas) e o Balcão da Confraria da Fiança
     Campo das Placas -> a Rua dos Nichos (os Desmarcados) e o Forno dos Cirurgiões
     Fojo dos Lobos  -> a Galeria das Estrelas e o Mitreu Maior (os Corvos do Sétimo Grau)
     Mosteiro dos Mudos -> a Câmara das Tábuas Quebradas
   A Luz Tripla aparece velada (a Mesa do Velho, debaixo da Feira), com a reação de cada sociedade: os Desmarcados
   caçam, os Corvos fingem, a Confraria serve. A cena da Mesa do Velho já existe (acao em minas_durn); aqui só o rumor.
   Nada de bastidor dito como fato: os segredos das sociedades aparecem como pistas, nunca como revelação.
   Só AMB.registrarMuitos. */
'use strict';

(() => {
  AMB.registrarMuitos({
    /* ==================================================================
       ENTRADA 1: MINAS DE DURN -> A FEIRA DO PÃO QUENTE
       ================================================================== */
    'lug:minas_durn/subsolo': {
      n: 'A Descida dos Trilhos',
      chamada: 'Descer às galerias dos condenados',
      estrato: 'subsolo', variante: 'mina',
      txt: {
        desc: 'Do arco para dentro, as galerias descem em espiral, de poço em poço, com trilhos de vagonete no chão e lamparinas de condenado presas às vigas. Os mortos trabalham no mesmo compasso, picareta na rocha, e não olham para quem passa: não foram mandados. No último poço dos capatazes, a última lamparina pende de um gancho, e depois dela os trilhos continuam, mais estreitos, de ferro mais velho, para o escuro.',
        clima: ['Uma vagoneta desce sozinha pelos trilhos, devagar, sem ninguém empurrando.', 'Um morto de picareta para no meio do golpe, escuta alguma coisa lá embaixo e recomeça.', 'O ar que sobe dos trilhos velhos cheira a pão, e ninguém aqui come pão.'],
        sentidos: { cheiro: 'pó de pedra, óleo de lamparina e, de muito longe, pão quente', som: 'picaretas no mesmo compasso, sempre, como um coração', luz: 'lamparinas de condenado, cada vez mais espaçadas' },
        gente: 'Condenados vivos de corrente frouxa, mortos que ainda cavam e capatazes mortos de chicote no ombro.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'lamparina', t: 'Procurar a última lamparina e o que vem depois dela', teste: { per: 'investigacao', cd: 14 },
          ok: { txt: 'Depois da última lamparina, os trilhos parecem acabar numa parede de entulho. Não acabam: o entulho é encostado, não caído, e entre duas vigas há uma fresta da largura de um ombro, gasta de passagem. O cheiro de pão vem dali.', fx: [{ flag: 'amb_antro_trilhos' }, { flag: 'amb_antro_feira' }] },
          falha: { txt: 'Os trilhos acabam numa parede de entulho, e a parede é só parede. Um morto que cava perto vira a cabeça para vocês, devagar, e volta a cavar, e você tem a sensação de ter sido corrigido.' } },
        { id: 'picaretas', t: 'Ouvir o compasso das picaretas', txt: 'São milhares, e batem juntas, sem um atraso, de galeria em galeria. Um condenado vivo, encostado na parede, explica sem levantar a cabeça que os mortos acertam o passo sozinhos, sem capataz, e que os vivos acabam acertando também, sem querer, até no sono. "Depois de um ano", diz, "o coração da gente bate assim."' },
        { id: 'veio', t: 'Cavar um veio de prata por conta própria', teste: { per: 'atletismo', cd: 13 }, uma: 1,
          ok: { txt: 'A picareta emprestada acha um fio de prata na pedra, e você tira um punhado antes que alguém perceba. Um capataz morto, do outro lado da galeria, olha a sua mão e não faz nada. Mas daqui por diante, toda vez que vocês descerem, ele vai contar vocês no turno.', fx: [{ ouro: 6 }, { flag: 'amb_minas_turno' }] },
          falha: { txt: 'A picareta escorrega na pedra e bate no seu pé. O capataz morto estala o chicote no ar, uma vez, como quem marca a falta, e anota com o dedo na poeira da parede.', fx: [{ dano: '1d6', t: 'cont' }] } },
        { id: 'capataz', t: 'Enfrentar o capataz morto que estala o chicote para vocês', luta: { inim: [['sepulcral', 1], ['inquieto', 3]] } },
        { id: 'masmorra', t: 'Descer às galerias fundas, onde ninguém manda mais', acao: 'masmorra', desc: 'As profundezas das Minas de Durn' }
      ],
      encontros: [{ p: 2, g: [['inquieto', 3]] }, { p: 1, g: [['sepulcral', 1], ['inquieto', 2]] }, { p: 1, g: [['n_capataz_morto', 1]], nv: [5, 10] }, { p: 1, g: [['srd_minotauro', 1]], nv: [6, 10] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    'lug:minas_durn/subsolo/abismo': {
      n: 'O Antro: a Feira do Pão Quente',
      chamada: 'Passar pela fresta, depois da última lamparina',
      estrato: 'abismo', variante: 'cidade',
      txt: {
        desc: 'Depois da fresta, a galeria velha dos trilhos desce mais do que qualquer mina devia descer e se abre no Antro: as minas de prata das Tábuas, do tempo da República, onde as ruas são trilhos de vagonete e as paredes são nichos cavados em pedra mole, um morto por nicho e nenhum com placa. A Feira do Pão Quente ocupa uma gruta abobadada pintada de estrelas, iluminada por lamparinas de óleo de lobo e pelo brilho vermelho das forjas de cima, que vaza pelas fendas do teto. Aqui ninguém jura: a única lei é a palavra simples, e quem jura é posto para fora.',
        clima: ['Um padeiro tira do forno de pedra uma fornada de pão, e a Feira inteira respira fundo ao mesmo tempo.', 'Três lamparinas ardem num nicho alto, cada uma de um jeito, e ninguém passa por baixo delas sem olhar.', 'Uma vagoneta cheia de mercadoria passa pelos trilhos, empurrada por uma mulher de peito marcado por uma cicatriz em losango.', 'Do chão, muito baixo, sobe um canto de três notas iguais, e algumas pessoas apressam o passo.'],
        sentidos: { cheiro: 'pão quente, óleo de lobo e cogumelo de galeria', som: 'negócios fechados no ouvido, pregos tortos tilintando e o compasso das picaretas lá em cima, abafado', luz: 'lamparinas de óleo de lobo e o vermelho das forjas vazando pelas fendas' },
        gente: 'Desmarcados de cicatriz no peito, legionários de capa velha que não deviam estar aqui, cobradores de dívidas educados demais, mineiros que fugiram do turno e gente sem número, que nunca constou em livro nenhum.'
      },
      historia: {
        fundacao: 'Estas galerias foram as minas de prata das Tábuas, cavadas no tempo da República para pagar o Senado das Cem Placas. Quando a forja acendeu e a Lei passou da pedra para a carne, a prata deixou de importar, e as minas foram fechadas, esquecidas e, aos poucos, habitadas por quem precisava ser esquecido.',
        ferida: 'Primeiro desceram os que arrancaram a marca com faca quente. Depois desceram os legionários do deus que o Império diz que não existe. Depois desceram os que compram dívidas de mortos. As três sociedades se mataram por uma geração inteira, nos trilhos, até combinarem a única coisa em que concordam: não se matar na Feira.',
        agora: 'O Conselho das Três Lamparinas, uma de cada sociedade, governa a Feira e só concorda em manter a trégua. Aqui se vendem marcas apagadas, ferros de marcar roubados da Ferraria, selos de baixa, dinheiro da corda a juros, corpos de enforcados e filhotes do Fojo. A moeda são pregos tortos, arrancados dos tornozelos dos mortos de Brumafunda, um cobre cada.',
        segredo: 'Debaixo da Feira, por uma porta com um olho pintado, há uma gruta comprida onde se canta três notas iguais. Ninguém do Conselho admite saber quem desce ali, nem o que são as jarras de barro lacradas que descem pela escada e não sobem.',
        quem: [
          { n: 'Tessa Forno-Morno', papel: 'padeira do pão quente, a senha e o almoço do Antro', quer: 'que ninguém morra de fome debaixo da terra enquanto o forno dela estiver aceso', teme: 'o dia em que alguém pedir pão quente e ela não souber de que lado ele está' },
          { n: 'Ruprecht Três-Pavios', papel: 'o lamparineiro, que cuida das três lamparinas do Conselho', quer: 'que nenhuma das três apague antes das outras', teme: 'ter de escolher qual delas reacender' },
          { n: 'Falk Lingote', papel: 'Mestre-Credor da Confraria da Fiança', quer: 'comprar o que estiver à venda, e o que não estiver', teme: 'um mundo em que ninguém deva nada a ninguém' }
        ]
      },
      acesso: {
        se: { ou: [{ flag: 'amb_antro_trilhos' }, { flag: 'amb_antro_senha' }, { flag: 'amb_antro_rumo' }, { flag: 'amb_antro_passagem' }, { flag: 'i_ferro_pista_desmarcados' }, { flag: 'i_ferro_hedda' }] },
        fechado: 'Depois da última lamparina dos condenados, os trilhos parecem acabar numa parede de entulho. Quem não sabe onde procurar, nem conhece a senha do pão, volta pelo mesmo caminho.',
        revela: 'amb_antro_feira'
      },
      sociedade: 'fianca',
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'pao', t: 'Comprar pão quente, a senha e o almoço', se: { ouro: 0.1 }, mostrar: 'Um pão custa um prego torto (1 pc) e um pouco de coragem', fx: [{ ouro: -0.1 }, { cura: '1d4', em: 'todos' }], txt: 'Tessa entrega o pão embrulhado num pano e diz "pão quente", e você responde "pão quente", e é isso: agora você comprou o almoço e disse a senha. O pão é de centeio com cogumelo de galeria, e é o melhor que você comeu em Durnhal, talvez por ter sido o único que ninguém mandou você jurar que pagaria.' },
        { id: 'jurar', t: 'Jurar alguma coisa em voz alta, por costume', txt: 'Sai sem querer: "juro". A Feira inteira para. Duas mãos pegam você pelos cotovelos, sem raiva, e levam até a boca da galeria. "Aqui se diz sim ou não", diz uma mulher de cicatriz no peito. "Volta quando souber." Ela solta você e volta para a banca. Na segunda vez que você desce, ninguém lembra, ou todo mundo finge, que no Antro dá no mesmo.' },
        { id: 'conselho', t: 'Pedir audiência ao Conselho das Três Lamparinas', teste: { per: 'persuasao', cd: 15 }, uma: 1,
          ok: { txt: 'Ruprecht Três-Pavios leva vocês ao nicho alto. Três lamparinas: uma de óleo de lobo, de chama alta, que é dos soldados; uma de vidro rachado e riscado em losango, que é dos sem marca; uma com uma moeda fria por base, que é dos credores. Vocês falam. Nenhuma voz responde, mas as três chamas se inclinam para o mesmo lado, e Ruprecht diz que é a primeira vez em anos. Vocês têm passagem da Feira: podem descer por qualquer porta do Antro.', fx: [{ xp: 75 }, { flag: 'amb_antro_passagem' }] },
          falha: { txt: 'As três lamparinas se apagam ao mesmo tempo, que é o jeito do Conselho dizer não. Ruprecht reacende as três, uma por uma, na ordem de sempre, e não olha para vocês.' } },
        { id: 'feira', t: 'Andar pelas bancas da Feira', txt: 'Ninguém grita o preço; diz-se no ouvido. Uma Faca oferece apagar uma marca por três pregos de prata. Um velho vende ferros de marcar com o número raspado. Uma moça vende selos de baixa, "de cartório de verdade, só falta o morto". Um cobrador oferece dinheiro da corda a juros de lua. Numa jaula, dois filhotes do Fojo dormem enroscados. E num canto, sem banca, alguém vende corpos de enforcados, por encomenda.' },
        { id: 'tres_notas', t: 'Seguir as três notas iguais que sobem do chão', teste: { per: 'percepcao', cd: 15 }, uma: 1,
          ok: { txt: 'Debaixo da Feira, ao pé de uma escada estreita, há uma porta com um olho aberto pintado em ouro. Lá dentro, alguém canta três notas iguais, e quem passa perto tem a impressão de ser olhado. Uma mulher de cicatriz em losango passa pela escada, cospe na porta e segue. Um legionário velho desce, de olhos pintados nas pálpebras, e sobe uma hora depois lavando o rosto numa poça, com raiva. E dois carregadores da Confraria descem jarras de barro lacradas, e sobem sem elas.', fx: [{ xp: 50 }, { flag: 'amb_antro_mesa_vista' }] },
          falha: { txt: 'As notas param quando vocês chegam perto da escada. Recomeçam quando vocês se afastam. Uma velha que viu tudo diz, sem levantar os olhos da banca: "Lá embaixo eles cantam para um juiz de três bocas. Quem desce para ouvir, desce mais de uma vez."' } },
        { id: 'hedda', t: 'Mandar recado a Hedda Sem-Marca pelas Facas', se: [{ flag: 'i_ferro_hedda' }, { semFlag: 'i_ferro_hedda_morta' }], txt: 'Uma Faca leva o recado e volta com a resposta, dita no ouvido: Hedda está nas galerias de cima, perto do Poço Mestre, e manda dizer que quem desceu até a Feira já sabe o caminho de volta, e que a pólvora continua seca. A Faca não sorri, o que entre os Desmarcados quer dizer que gostou de vocês.' },
        { id: 'loja', t: 'Comprar armas nas bancas do fundo, sem perguntas', loja: 'mercenario', desc: 'O que se vende sem selo' },
        { id: 'nicho', t: 'Dormir uma hora num nicho vazio', descanso: 'curto', desc: 'Descanso curto, entre os mortos sem placa' }
      ],
      encontros: [{ p: 1, g: [['inquisidor', 1], ['srd_espiao', 2]], nv: [6, 10] }, { p: 1, g: [['srd_espiao', 2]] }, { p: 1, g: [['srd_diabo_barbado', 2]], nv: [5, 10] }],
      musica: 'abismo', luz: 'penumbra', perigo: 1
    },

    'lug:minas_durn/subsolo/abismo/interior': {
      n: 'O Balcão da Confraria',
      chamada: 'Entrar no Balcão da Confraria da Fiança',
      estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'Num salão de pedra que foi o depósito de prata da República, a Confraria da Fiança tem o seu balcão: uma laje comprida, um livro-caixa aberto e uma moeda fria em cima dele, que é o símbolo e também o primeiro pagamento. Atrás do balcão, a parede inteira é coberta de máscaras de baixa de ferro, de famílias de placa falidas, cada uma com o nome gravado na testa por dentro. Falk Lingote, gordo, educado e sempre de luvas, atende pessoalmente quem vale a pena.',
        clima: ['Um balconista escreve um nome no livro e diz, baixinho, "consta".', 'Uma das máscaras da parede escorrega meio dedo no prego, e Falk a ajeita sem olhar.', 'Uma moeda cai no balcão, molhada, como se tivesse sido tirada da neve.'],
        sentidos: { cheiro: 'tinta, ferro frio e perfume caro', som: 'moedas contadas, uma pena riscando e a voz baixa de Falk', luz: 'lamparinas de vidro bom, as únicas do Antro' },
        gente: 'Credores, fiadores de aluguel, balconistas de livro e Falk Lingote, colecionador de máscaras.'
      },
      sociedade: 'fianca',
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'consta', t: 'Responder ao balconista quando ele perguntar "Consta?"', teste: { per: 'intuicao', cd: 14 }, uma: 1,
          ok: { txt: '"Consta?", pergunta o balconista. "Consta em dobro", você responde, porque leu no rosto dele que a resposta tinha de ser maior que a pergunta. Ele sorri pela primeira vez e abre a portinhola do balcão. Agora a Confraria sabe quem vocês são, e vai lembrar.', fx: [{ xp: 30 }, { flag: 'amb_fianca_contato' }] },
          falha: { txt: '"Consta?", pergunta o balconista. Você diz que sim. Ele sorri, educado, e escreve o seu nome numa folha à parte. "Agora consta", diz.' } },
        { id: 'emprestimo', t: 'Pedir ouro emprestado à Confraria', se: { semFlag: 'amb_fianca_divida' }, fx: [{ ouro: 25 }, { flag: 'amb_fianca_divida' }], txt: 'Falk conta vinte e cinco peças de ouro, devagar, com as luvas, e empurra pelo balcão. "Os juros a gente acerta em favores", diz. "E a baixa, se for o caso." Você assina. O papel diz, em letra miúda, que se você morrer devendo, o corpo é da Confraria. Falk dobra o papel como quem dobra uma carta de amor.' },
        { id: 'pagar', t: 'Pagar a dívida à Confraria, com juros (30 po)', se: [{ flag: 'amb_fianca_divida' }, { ouro: 30 }], mostrar: 'A dívida com juros é de 30 po', fx: [{ ouro: -30 }, { limpa: 'amb_fianca_divida' }, { xp: 25 }], txt: 'Falk confere cada moeda, risca o seu nome do livro e devolve o papel da baixa, rasgado ao meio. "Que pena", diz, com sinceridade. "Eu gostava de ter vocês." E oferece um licor, que é a única coisa no Antro que ele dá de graça.' },
        { id: 'mascaras', t: 'Olhar a parede de máscaras de baixa', txt: 'São centenas. Famílias de placa que perderam a placa e, com ela, o direito de mostrar os antepassados: a Confraria comprou as máscaras, pagando a dívida, e agora os mortos velhos de cem casas olham juntos, de uma parede de estranhos, para um balcão de cobrança. Uma das mais novas tem gravado na testa, por dentro, o nome Ferrate.' },
        { id: 'jarras', t: 'Perguntar a Falk quem compra as jarras lacradas que descem a escada', txt: 'Falk não pisca. "Freguês que paga em dia não tem nome", diz. "Tem conta." Depois, como quem conta uma piada para mudar de assunto, acrescenta que o sangue de sexta é a mercadoria mais estável do Império: "Sempre há oferta. E a procura, meus caros, só cresce."' },
        { id: 'livro', t: 'Tentar ler o livro-caixa por cima do ombro de Falk', teste: { per: 'furtividade', cd: 17 }, uma: 1,
          ok: { txt: 'Duas linhas antes que ele feche: "Turno da Galeria Funda, quarenta mortos, aluguel da lua, pago." E: "Baixas de Ferrumgard, compradas no inverno: metade do bairro do Fole." A Confraria aluga os mortos das minas como mão de obra, e é dona de uma parte enorme das baixas da capital. Falk fecha o livro e sorri. "Curiosidade é dívida também."', fx: [{ xp: 50 }, { flag: 'amb_fianca_livro' }] },
          falha: { txt: 'Falk fecha o livro com a mão enluvada, sem pressa. "Curiosidade é dívida também", diz, e um balconista anota alguma coisa ao lado do seu nome.', fx: [{ flag: 'amb_fianca_desconfia' }] } }
      ],
      encontros: [{ p: 1, g: [['srd_espiao', 2]] }],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       ENTRADA 2: CAMPO DAS PLACAS -> A RUA DOS NICHOS
       ================================================================== */
    'lug:m2_placas/subsolo': {
      n: 'As Covas Rasas',
      chamada: 'Descer entre as covas do Campo das Placas',
      estrato: 'subsolo', variante: 'ossuario',
      txt: {
        desc: 'Debaixo das placas, os enforcados de Ferrumgard estão em covas rasas, em fileiras retas, sem caixão e sem nome, cada um embaixo do próprio crime. A terra é mole, revirada toda noite pelos parentes que arrancam placas e toda semana pelos pedreiros que as repõem. Algumas covas raspam por dentro. Uma, no fim de uma fileira, não tem ninguém.',
        clima: ['Alguma coisa raspa debaixo de uma placa de DEVEDOR, devagar, sem pressa de sair.', 'A terra cede um palmo debaixo do pé, e volta.', 'Um corvo cava com o bico perto de uma placa e desiste.'],
        sentidos: { cheiro: 'terra revirada, ferro molhado e coisa passada', som: 'raspar de unhas na terra e o zumbido das placas lá em cima', luz: 'só a que vocês trazem' },
        gente: 'De noite, parentes com pá e prego; de dia, ninguém.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'cova_vazia', t: 'Procurar a cova que não tem ninguém', teste: { per: 'percepcao', cd: 15 },
          ok: { txt: 'No fim da fileira de RECUSOU JURAR, uma placa está fincada torta, e a terra embaixo dela não cede: é tábua, coberta de um palmo de terra. Debaixo da tábua, uma escada de mão desce para o escuro, e de lá sobe um cheiro de vela e de pão. A senha, você imagina, deve ser a mesma.', fx: [{ flag: 'amb_antro_cova' }, { flag: 'amb_antro_nichos' }] },
          falha: { txt: 'Todas as covas parecem cheias, e algumas parecem cheias demais. Você desiste antes que alguma resolva mostrar.' } },
        { id: 'nome', t: 'Achar o nome verdadeiro de um enforcado', teste: { per: 'investigacao', cd: 13 }, uma: 1,
          ok: { txt: 'Na cova rasa, a mão do morto segura um pedaço de tábua com um nome riscado a unha, por dentro, antes do fim: Ortwin. Você risca o mesmo nome no verso da placa de cima. A terra da cova, quando você levanta, está quieta.', fx: [{ xp: 40 }, { flag: 'amb_placas_ortwin' }] },
          falha: { txt: 'Você mexe na terra, e a terra mexe de volta. Melhor parar.' } },
        { id: 'raspar', t: 'Abrir a cova que raspa por dentro', luta: { inim: [['inquieto', 2], ['a_delator', 1]] } }
      ],
      encontros: [{ p: 2, g: [['inquieto', 2]] }, { p: 1, g: [['a_delator', 1]] }, { p: 1, g: [['carnical', 2]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    'lug:m2_placas/subsolo/abismo': {
      n: 'O Antro: a Rua dos Nichos',
      chamada: 'Descer pela escada da cova vazia',
      estrato: 'abismo', variante: 'cidade',
      txt: {
        desc: 'A escada da cova vazia desce até uma rua de catacumba, comprida e reta, com nichos cavados em pedra mole dos dois lados, do chão ao teto. É aqui que os Desmarcados enterram os seus, sem baixa, sem moeda fria e sem a palavra "cumprido": no lugar dela, cada nicho tem escrito a carvão o nome que o morto escolheu para si. Entre os nichos, em portas de pano, vivem os vivos, de cicatriz em losango no peito, e no meio da rua arde um fogo que ninguém apaga.',
        clima: ['Uma mulher escreve a carvão um nome novo num nicho fechado ontem, e depois sopra a poeira.', 'Alguém mostra o peito a uma sentinela, e a sentinela mostra o dela, e as duas cicatrizes se olham.', 'Do fogo do meio da rua sobe uma fumaça que vai embora por uma fenda, para o mundo de cima, como um recado.'],
        sentidos: { cheiro: 'carvão, pedra mole e pão de ração', som: 'conversas sem jura, risos de quem não deve nada e uma faca sendo afiada', luz: 'o fogo do meio da rua e velas nos nichos' },
        gente: 'Desmarcados: os Cicatrizados, que arrancaram a marca; as Facas, que arrancam; e a Mãe, que decide.'
      },
      historia: {
        fundacao: 'A rua foi cavada pelos primeiros que arrancaram a marca e não tinham onde ser enterrados: no mundo de cima, morto sem marca não tem baixa, e corpo sem baixa vai para a vala comum, com placa de crime. Aqui embaixo, cada um escolhe o próprio nome antes de morrer e é enterrado com ele.',
        ferida: 'Os inquisidores acharam a rua duas vezes, e duas vezes ela foi esvaziada a fogo. Nas duas vezes os Desmarcados voltaram, raspando a fuligem dos nichos e escrevendo de novo os nomes, um por um, de memória.',
        agora: 'A Mãe dos Desmarcados governa a rua com uma voz que ri sem dentes. A rua esconde quem fugiu das minas, cura quem as Facas cortaram e não entrega ninguém. Os Desmarcados caçam quem pinta o olho nas pálpebras, e não perdoam os Corvos do Sétimo Grau, com quem dividem a Feira e mais nada.',
        segredo: 'A Mãe foi escrivã de baixa em Ferrumgard, e diz que leu, uma vez, a primeira página do Livro dos Juramentos, a lacrada. Só diz isso, e diz que um dia diz o resto, para quem merecer.',
        quem: [
          { n: 'Mãe Adda Escória', papel: 'a Mãe dos Desmarcados', quer: 'um mundo de cima onde ninguém tenha marca nenhuma', teme: 'morrer antes de contar o que leu, ou contar cedo demais' },
          { n: 'Odila Brasa-Fria', papel: 'a Faca mais velha, cirurgiã de marcas', quer: 'ensinar o ofício a mãos que não tremam', teme: 'o dia em que alguém vier pedir a marca de volta' },
          { n: 'Ivo Sem-Número', papel: 'sentinela da escada, que nasceu aqui embaixo', quer: 'ver o céu de cima uma vez, sem ter de jurar nada para isso', teme: 'que o céu de cima seja de ferro mesmo' }
        ]
      },
      acesso: {
        se: { ou: [{ flag: 'amb_antro_cova' }, { flag: 'amb_antro_senha' }, { flag: 'amb_antro_passagem' }, { flag: 'i_ferro_hedda' }] },
        fechado: 'Todas as covas do Campo das Placas parecem iguais, e a terra não diz qual delas tem escada. Sem saber qual é, nem a senha do pão, ninguém desce.',
        revela: 'amb_antro_nichos'
      },
      sociedade: 'desmarcados',
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'senha', t: 'Dizer "pão quente" à sentinela da escada', txt: 'Ivo Sem-Número olha vocês de cima a baixo e responde "pão quente". Depois abre a camisa e mostra a cicatriz em losango, no lugar onde nunca houve marca, porque ele nasceu aqui embaixo e fez a cicatriz por conta própria, para ser igual. "Vocês não precisam mostrar", diz. "Mas aqui a gente repara em quem esconde."' },
        { id: 'mae', t: 'Pedir para falar com a Mãe', teste: { per: 'persuasao', cd: 14 }, uma: 1,
          ok: { txt: 'Mãe Adda Escória recebe vocês sentada num nicho vazio, como num trono. Ri sem dentes; faltam-lhe dois dedos da mão esquerda. Pergunta uma coisa só, e espera a resposta inteira: o que vocês fariam com um mundo sem marcas. Ouve, ri de novo e diz que voltem quando tiverem feito alguma coisa, e não só pensado.', fx: [{ xp: 50 }, { flag: 'amb_desm_mae' }] },
          falha: { txt: 'Uma Faca diz que a Mãe está dormindo. Atrás da cortina de pano, alguém ri sem dentes. A Mãe nunca dorme quando há estranho.' } },
        { id: 'enterro', t: 'Ajudar a enterrar um Desmarcado no nicho, sem baixa', fx: [{ rep: 'povo', v: 1 }, { flag: 'amb_desm_enterro' }], txt: 'Era um mineiro que fugiu da Galeria Funda e escolheu morrer com o nome de Livre. Vocês levantam o corpo até o nicho, as Facas fecham a pedra com barro, e a Mãe escreve o nome a carvão. Ninguém diz "cumprido". Alguém diz "bem-vindo", e todo mundo repete.' },
        { id: 'olho', t: 'Perguntar à Mãe sobre os que pintam o olho', se: { flag: 'amb_desm_mae' }, txt: 'A Mãe para de rir. "Quem pinta o olho não desce a esta rua", diz. "Desceu um, uma vez. Subiu lavado, e não perguntem com quê." Ela cospe no fogo. "Eles cantam para uma luz bonita, e pedem sangue em troca de cura. Já vi isso antes, lá em cima, com outro nome. Aqui embaixo a gente não troca nada por luz."' },
        { id: 'preco', t: 'Perguntar o que a Rua cobra de quem fica', txt: 'Uma Faca responde por todos, contando nos dedos: tirar cem condenados das Minas de Durn, um dia, quando a Mãe mandar; um de vocês se deixar marcar e desmarcar, para saber do que está falando; e nunca, nunca entregar um Desmarcado. "As duas primeiras a gente negocia", diz. "A terceira não."' },
        { id: 'corvos', t: 'Perguntar o que acham dos Corvos do Sétimo Grau', txt: '"Soldados que rezam para um touro e obedecem ao Imperador", diz Ivo, com desprezo. "Dizem que são livres porque cantam embaixo da terra. A Feira é deles também, por trégua, e só por trégua." A Mãe, do nicho, completa: "Um Corvo sabe coisas demais do palácio. Pensem nisso antes de beber com eles."' },
        /* depois do enterro de Anselmo Tenaz nesta rua (mr_anselmo_nichos, js/martires_2.js) */
        { id: 'nicho_carpinteiro', t: 'Procurar o nicho com o nome gravado na pedra', se: [{ flag: 'mr_anselmo_morto' }, { flag: 'mr_anselmo_luto' }], txt: 'Num nicho baixo, perto do fogo, o nome não está escrito a carvão como os outros: foi gravado na pedra com um prego torto, fundo, em letra de carrasco velho. Anselmo Tenaz, carpinteiro. Embaixo, menor: disse sim ou não. Os Desmarcados que passam encostam dois dedos na pedra, sem parar de andar.' }
      ],
      encontros: [{ p: 1, g: [['inquisidor', 1], ['juramentado', 2]], nv: [6, 10], se: { semFlag: 'imp_ferro_morto' } }, { p: 1, g: [['carnical', 2]] }],
      musica: 'abismo', luz: 'penumbra', perigo: 1
    },

    'lug:m2_placas/subsolo/abismo/interior': {
      n: 'O Forno dos Cirurgiões',
      chamada: 'Entrar no Forno dos Cirurgiões',
      estrato: 'interior', variante: 'oficina',
      txt: {
        desc: 'No fim da Rua dos Nichos, numa gruta baixa com um forno de pedra no fundo, as Facas arrancam marcas. Há uma mesa de pedra com correias de couro, facas finas aquecendo na boca do forno e, numa prateleira, uma fileira de pães duros como couro, com marcas de dentes de cem bocas. O candidato morde o pão e não grita, diante do Conselho da rua; quem grita, volta outro dia.',
        clima: ['Uma faca fina sai do forno vermelha, e a Faca mais velha a olha contra a luz como quem lê.', 'Na mesa de pedra, alguém respira fundo, morde o pão e fecha os olhos.', 'O cheiro de pele queimada se mistura ao de pão, e ninguém aqui acha isso estranho.'],
        sentidos: { cheiro: 'pão, pele queimada e ervas de curativo', som: 'o forno estalando, e o silêncio de quem morde', luz: 'a boca do forno, vermelha, e mais nada' },
        gente: 'As Facas, de avental de couro, Odila Brasa-Fria e quem veio deixar a marca para trás.'
      },
      sociedade: 'desmarcados',
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'arrancar', t: 'Deixar as Facas tirarem uma marca, de hóspede ou de juramento', uma: 1, fx: [{ dano: '2d8', t: 'fogo', em: 'escolher' }, { flag: 'amb_antro_desmarcado' }, { xp: 75 }], txt: 'Odila aquece a faca, você morde o pão, e o mundo inteiro vira um ponto vermelho do tamanho de uma palma. Quando acaba, a marca não está mais lá: no lugar dela, uma ferida em losango, que as Facas cobrem com erva e linho. "Agora você diz sim ou não", diz Odila. "E ninguém mais ouve se é mentira. Nem você."' },
        { id: 'pao', t: 'Morder o pão sem ninguém cortar nada, só para ver', txt: 'O pão é duro como couro e tem marcas de dentes de cem bocas. Você morde, e as Facas aplaudem baixinho, que é o maior elogio que um covarde recebe aqui. Odila guarda o pão de volta na prateleira, com os outros, do lado certo.' },
        { id: 'curar', t: 'Pedir que as Facas cuidem de um ferimento', se: { ouro: 2 }, mostrar: 'As Facas cobram 2 po pelo linho e pela erva', fx: [{ ouro: -2 }, { cura: '2d8', em: 'escolher' }], txt: 'As Facas limpam, costuram e cobrem com erva de galeria e linho fervido, com mãos que não tremem. Cobram o linho e a erva, e não cobram as mãos.' },
        { id: 'odila', t: 'Perguntar a Odila quantas marcas ela já tirou', txt: '"Mil e duzentas e onze", ela diz, sem pensar. "Lembro de quase todas." Ela mostra as próprias mãos: firmes, cheias de pequenas queimaduras. "Uma vez veio um homem pedir a marca de volta. Tinha saudade da dor quando mentia. Disse que sem ela não sabia mais quando estava mentindo." Ela vira a faca no forno. "Eu não sei pôr. Só sei tirar."' }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       ENTRADA 3: FOJO DOS LOBOS -> A GALERIA DAS ESTRELAS
       ================================================================== */
    'lug:m2_fojo/subsolo': {
      n: 'O Túnel dos Tratadores',
      chamada: 'Descer ao fundo do fosso dos lobos',
      estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'No fundo do Fojo, entre ossos roídos, abre-se a boca do túnel dos tratadores, que vai, por uma légua de escuro, até o porão de grades do Anfiteatro das Sextas. Os lobos entram e saem dele como de casa. A meio caminho, numa parede lateral, pedras soltas tapam outra passagem, mais velha, com carne seca pendurada na frente para os lobos não sentirem o cheiro que sai dela.',
        clima: ['Um lobo passa encostando na sua perna, como gato, e segue para o escuro.', 'A carne seca pendurada balança sem vento.', 'Do outro lado das pedras soltas, muito longe, uma voz diz duas palavras e outra responde com três.'],
        sentidos: { cheiro: 'lobo, osso velho e, atrás das pedras, vela e gente', som: 'patas, respiração de matilha e um eco de vozes', luz: 'nenhuma, a não ser os olhos dos lobos' },
        gente: 'Os lobos do Fojo e os tratadores que descem com eles nas sextas.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'carne', t: 'Levar um balde de carne para passar pela matilha', teste: { per: 'adestrar', cd: 13 }, uma: 1,
          ok: { txt: 'A matilha cerca vocês, cheira o balde, cheira as mãos, e abre caminho. Um lobo novo leva a sua manga na boca, sem morder, e acompanha vocês até as pedras soltas, como quem conhece o caminho, e volta.', fx: [{ xp: 25 }, { flag: 'amb_antro_estrelas' }] },
          falha: { txt: 'O balde vira antes da hora, e a matilha inteira se joga na carne e nas suas pernas ao mesmo tempo.', fx: [{ dano: '1d6', t: 'perf' }] } },
        { id: 'pedras', t: 'Tirar as pedras soltas da passagem velha', teste: { per: 'sobrevivencia', cd: 14 },
          ok: { txt: 'Atrás das pedras, uma galeria estreita desce em degraus cavados à mão. O teto, quando a lanterna alcança, tem estrelas pintadas, pequenas, gastas, e um sol desenhado no chão, embaixo dos pés, como se o sol estivesse debaixo da terra. Você recoloca as pedras atrás de vocês, por educação com os lobos.', fx: [{ flag: 'amb_antro_estrelas' }, { flag: 'amb_antro_galeria' }] },
          falha: { txt: 'As pedras rolam e fazem barulho, e a matilha inteira levanta a cabeça no escuro. Vocês repõem as pedras depressa, e os lobos ficam olhando a parede junto com vocês, interessados.' } },
        { id: 'lembranca', t: 'Lembrar do que os Desmarcados contaram sobre a porta dos Corvos', se: { ou: [{ flag: 'i_ferro_pista_desmarcados' }, { flag: 'i_ferro_hedda' }] }, uma: 1,
          txt: '"Os Corvos escondem a porta deles atrás de pedra solta e carne pendurada, para os lobos não farejarem", disseram, cuspindo no chão depois. É exatamente o que está na frente de vocês. Agora vocês sabem para onde desce a passagem velha, e que lá embaixo ninguém pergunta o nome, só onde está o sol.', fx: [{ flag: 'amb_antro_galeria' }, { flag: 'amb_antro_estrelas' }] },
        { id: 'lobos', t: 'Enfrentar a matilha que não quer deixar passar', luta: { inim: [['lobo_atroz', 3]] } },
        { id: 'cheiro', t: 'Encostar o nariz nas pedras soltas', txt: 'Vela de sebo, pão, suor e ferro. E, por baixo de tudo, um cheiro que você demora para reconhecer, porque não espera achar aqui embaixo: sangue de touro, velho, como de um abatedouro antigo. Um tratador, se estivesse aqui, diria que esse é o cheiro que os lobos não podem sentir.' }
      ],
      encontros: [{ p: 2, g: [['lobo_atroz', 2]] }, { p: 1, g: [['srd_mastim', 3]] }, { p: 1, g: [['n_sabujo_sangue', 1], ['lobo_atroz', 1]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    'lug:m2_fojo/subsolo/abismo': {
      n: 'O Antro: a Galeria das Estrelas',
      chamada: 'Descer pela passagem das estrelas pintadas',
      estrato: 'abismo', variante: 'templo',
      txt: {
        desc: 'A passagem velha desce até uma galeria comprida, de teto abobadado pintado de estrelas, com dois bancos de pedra ao longo das paredes, onde homens e mulheres de armas comem juntos, em silêncio, de capa velha de legião. É o bairro dos Corvos do Sétimo Grau, os soldados do deus que o Império diz que não existe. No fundo, uma porta baixa leva à gruta maior, e quem guarda a porta pergunta, antes de qualquer coisa, onde está o sol.',
        clima: ['Um legionário afia uma faca curva no banco de pedra, sem pressa, olhando a parede pintada.', 'Alguém aperta a mão de alguém com o polegar dobrado para dentro, e os dois sorriem.', 'Uma gota cai de uma estrela pintada no teto, e o soldado embaixo dela não se mexe.'],
        sentidos: { cheiro: 'vela de sebo, couro de armadura e um fundo de sangue velho', som: 'facas sendo afiadas, conversas baixas de caserna e, de vez em quando, um hino de sete versos', luz: 'velas nos bancos e o reflexo delas nas estrelas do teto' },
        gente: 'Legionários na ativa e aposentados, centenários de folga, uma Guardiã da Brasa que ninguém comenta e o Pai, que todo mundo procura com os olhos.'
      },
      historia: {
        fundacao: 'Os legionários velhos contam que Brandor nasceu de uma pedra numa gruta e matou o touro do mundo para que o trigo brotasse. Os soldados de Ferro trouxeram o culto das campanhas, há gerações, e quando o Império proibiu o deus que não admite ter, desceram com ele para debaixo da terra.',
        ferida: 'Os Corvos e os Desmarcados se mataram nos trilhos do Antro por uma geração inteira, até a trégua da Feira. Os Desmarcados não perdoam que os Corvos sirvam nas legiões do Imperador de dia e cantem ao touro de noite.',
        agora: 'Os Corvos treinam soldados, dão abrigo aos legionários que não querem mais jurar por Aurex e sabem das legiões antes do palácio. Para eles, o sangue do touro mantém acesa a forja do Monte, e a forja mantém o mundo de pé. Fingem aderir aos que pintam o olho, para vigiar a Mesa do Velho.',
        segredo: 'O Pai dos Corvos sabe coisas do palácio que só um homem do palácio devia saber, e diz isso rindo, como piada de velho.',
        quem: [
          { n: 'Pai Gerolt Haske', papel: 'o Pai dos Corvos, legado aposentado, cego de um olho', quer: 'que a forja do Monte nunca apague', teme: 'ter de escolher, um dia, entre os filhos e o Imperador' },
          { n: 'Centenária Ruth Lança-Torta', papel: 'Leão, o quarto grau, instrutora de recrutas', quer: 'que cada recruta volte da Planície com os dois pés', teme: 'que o touro não escute quem não jura por ele em voz alta' },
          { n: 'Benno Correio', papel: 'Correio do Sol, o sexto grau, que leva as notícias das legiões', quer: 'chegar ao sétimo grau antes de ficar velho demais para a escada', teme: 'a notícia que ele leva e não lê' }
        ]
      },
      acesso: {
        teste: { per: 'sobrevivencia', cd: 15 },
        fechado: 'A passagem atrás das pedras soltas desce em degraus estreitos e se divide em três, e duas delas acabam em rocha. Sem saber ler as estrelas do teto, ou sem um lobo que mostre o caminho, vocês voltam ao fosso.',
        revela: 'amb_antro_galeria'
      },
      sociedade: 'corvos',
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'sol', t: 'Responder à sentinela que pergunta onde está o sol', teste: { per: 'intuicao', cd: 15 }, uma: 1,
          ok: { txt: '"O sol está embaixo", diz a sentinela. Você olha o sol desenhado no chão da passagem, debaixo dos pés, e responde: "E sobe amanhã." A sentinela aperta a sua mão com o polegar dobrado para dentro, e a galeria inteira se vira para olhar, e volta a comer.', fx: [{ xp: 40 }, { flag: 'amb_corvos_contato' }] },
          falha: { txt: 'A sentinela não responde. Atrás dela, sete pares de olhos se abrem no escuro dos bancos, e sete facas curvas param de ser afiadas. Vocês recuam um passo, devagar, e a sentinela acena: volte quando souber.', fx: [{ flag: 'amb_corvos_desconfia' }] } },
        { id: 'pai', t: 'Ouvir o Pai Gerolt Haske', se: { flag: 'amb_corvos_contato' }, mostrar: 'O Pai só fala com quem sabe onde está o sol', txt: 'O Pai é um velho de legião, cego de um olho, que dá conselho sem que se peça. Diz que o sangue do touro mantém a forja acesa, e que sem a forja os juramentos voltam a esfarelar como na Noite Sem Palavra. Fala da Mesa do Velho com nojo: diz que vai lá às vezes, de olho pintado, "para contar quantos são". E comenta, rindo, uma ordem que o palácio só vai dar na semana que vem.' },
        { id: 'treino', t: 'Treinar com os legionários de Brandor', teste: { per: 'atletismo', cd: 14 }, uma: 1,
          ok: { txt: 'Ruth Lança-Torta põe você no meio da galeria com um escudo e uma vara, contra três recrutas. Você aguenta, e devolve, e no fim ela bate duas vezes o punho fechado sobre a marca na sua direção. "Na Planície você morreria um pouco mais tarde que a média", diz. É o maior elogio dela.', fx: [{ xp: 60 }] },
          falha: { txt: 'Os três recrutas deitam você no chão de pedra em três movimentos, com educação. Ruth ajuda a levantar. "De novo amanhã", diz, e não é pergunta.', fx: [{ dano: '1d6', t: 'cont' }] } },
        { id: 'sangue', t: 'Pedir para provar o Sangue do Touro', teste: { sv: 'con', cd: 14 }, uma: 1,
          ok: { txt: 'Um gole de sangue escuro numa taça de chifre, morno, com gosto de ferro e de trigo. Durante um tempo o medo não acha você, por mais que procure. Os Corvos riem e batem nas suas costas: agora você bebeu com eles.', fx: [{ cond: 'abencoado', em: 'ator' }, { flag: 'amb_corvos_sangue' }] },
          falha: { txt: 'O sangue desce e volta, e você passa um tempo de joelhos na pedra. Ninguém ri. Um legionário velho segura a sua testa, como fazem os veteranos com os recrutas na primeira campanha.', fx: [{ dano: '1d4', t: 'ven' }] } },
        { id: 'desmarcados', t: 'Perguntar o que acham dos Desmarcados', txt: '"Gente que arrancou a própria palavra do peito", diz Ruth, sem raiva. "Dizem que são livres. Livres de quê? Sem marca, a gente não sabe quem mente." Benno Correio, do lado, completa baixinho, olhando a vela: "Mas o pão deles é bom."' }
      ],
      encontros: [{ p: 1, g: [['lobo_atroz', 2]] }],
      musica: 'abismo', luz: 'penumbra', perigo: 0
    },

    'lug:m2_fojo/subsolo/abismo/interior': {
      n: 'O Mitreu Maior',
      chamada: 'Entrar na gruta do touro',
      estrato: 'interior', variante: 'nave',
      txt: {
        desc: 'O Mitreu Maior é uma gruta comprida e abobadada, com o teto pintado de estrelas e dois bancos de pedra ao longo das paredes. No fundo, iluminado por velas, o relevo do touro: Brandor, de barrete curvo e capa estrelada, ajoelha sobre o touro e lhe corta o pescoço, olhando para trás, para alguma coisa que não aparece; do sangue do touro brota trigo de pedra. No alto do teto há um furo, por onde o sol entra uma vez por ano, no dia mais curto, e cai exatamente na faca.',
        clima: ['Um Corvo acende uma vela aos pés do touro e olha para onde o deus olha.', 'Pelo furo do teto entra uma moeda de céu cinzento, e nada mais.', 'Sete degraus descem até uma grade de ferro no chão, e a grade está escura de séculos.'],
        sentidos: { cheiro: 'cera, pedra e sangue velho', som: 'o hino de sete versos, cantado baixo, e o eco dele na abóbada', luz: 'velas, e a moeda de céu do furo' },
        gente: 'Os Corvos de todos os graus, do Corvo ao Pai, e quem foi trazido de olhos vendados.'
      },
      sociedade: 'corvos',
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'relevo', t: 'Olhar o relevo do touro de perto', txt: 'O touro está de joelhos, e o deus também; os dois parecem cansados. Do pescoço aberto do touro escorre trigo de pedra, espiga por espiga, até o chão da gruta, e nas espigas há moedas, botões de farda e pontas de lança deixadas pelos legionários antes de cada campanha. Os sacerdotes de Aurex dizem que esse deus não existe. A pedra não parece saber disso.' },
        { id: 'iniciacao', t: 'Pedir a iniciação no primeiro grau, o Corvo', se: { flag: 'amb_corvos_contato' }, mostrar: 'Só desce a escada quem respondeu ao sol', teste: { sv: 'sab', cd: 14 }, uma: 1,
          ok: { txt: 'Você desce descalço e de olhos vendados os sete degraus. Na grade de ferro do fundo, alguém derrama sobre você, por cima, um sangue morno e espesso, e uma voz manda jurar sobre a faca curva, e você jura. Quando tiram a venda, o Pai está ali, de um olho só, e diz o seu novo nome: Corvo. É o primeiro de sete.', fx: [{ xp: 100 }, { flag: 'amb_corvos_iniciado' }] },
          falha: { txt: 'No quarto degrau você levanta a venda, sem querer, por medo. Ninguém grita. A voz diz só: "Quem vê o sangue antes da hora volta para o primeiro degrau." E você volta.' } },
        { id: 'furo', t: 'Olhar pelo furo do teto', txt: 'Lá em cima, muito longe, uma moeda de céu. Os Corvos dizem que no dia mais curto do ano o sol entra por ali e cai na faca do deus, e que nesse dia o sol está mesmo embaixo da terra, com eles, e sobe no dia seguinte. É por isso que dizem "o sol está embaixo". É por isso que respondem "e sobe amanhã".' },
        { id: 'olhar', t: 'Olhar para onde Brandor está olhando', teste: { per: 'percepcao', cd: 16 }, uma: 1,
          ok: { txt: 'Não há nada na pedra, atrás do ombro do deus: só a parede lisa da gruta. Mas ele olha para lá há mil anos, e você também fica olhando, e quando os Corvos chamam já se passou uma hora, e você sai com a sensação de ter esperado alguém que não veio, ainda.', fx: [{ xp: 30 }] },
          falha: { txt: 'Você olha, e só vê pedra. Um Corvo velho, ao seu lado, diz que todo mundo olha na primeira vez, e que ninguém nunca viu nada, e que é melhor assim.' } }
      ],
      musica: 'conversa', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       ENTRADA 4: MOSTEIRO DOS MUDOS -> A CÂMARA DAS TÁBUAS QUEBRADAS
       ================================================================== */
    'lug:m2_mudos/subsolo': {
      n: 'A Adega dos Mudos',
      chamada: 'Descer à adega do mosteiro',
      estrato: 'subsolo', variante: 'camara',
      txt: {
        desc: 'A adega do Mosteiro dos Mudos é uma galeria de abóbada baixa cheia de pipas de carvalho, e as pipas não têm vinho: têm papel. São os segredos que o Império manda guardar em quem não fala, enrolados, lacrados e empilhados por década. No fundo, atrás da última pipa, há uma parede de tábuas grossas, e quem bate nela é respondido por batidas do outro lado.',
        clima: ['Um monge desce com um envelope novo, escolhe uma pipa e o enfia por um buraco na tampa, como quem põe uma carta no correio.', 'Do outro lado das tábuas do fundo, alguém bate duas vezes, e espera.', 'Uma pipa velha range, e um rolo de papel amarelo cai do buraco, e o monge o devolve sem ler.'],
        sentidos: { cheiro: 'carvalho, cera de lacre e papel velho', som: 'batidas, e o estalo das pipas na umidade', luz: 'uma lamparina de monge, de chama baixa' },
        gente: 'Um monge guardião de chaves que não abre nunca, e, atrás da parede, quem responde às batidas.'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'bater', t: 'Bater na parede do fundo pedindo passagem', teste: { per: 'investigacao', cd: 15 },
          ok: { txt: 'Você escuta o monge guardião bater de longe, aprende o ritmo e repete na madeira mais grossa: quatro batidas, "deixe passar". Do outro lado, depois de um tempo, duas batidas. Sim. Uma das tábuas gira num pino, sem barulho, e o ar que entra é frio e cheira a pedra antiga.', fx: [{ flag: 'amb_mudos_batidas' }, { flag: 'amb_antro_tabuas' }] },
          falha: { txt: 'Do outro lado respondem com uma batida só, que em qualquer língua quer dizer não.' } },
        { id: 'pipa', t: 'Abrir uma pipa de segredos', txt: 'O lacre cede, a tampa sai, e dentro há centenas de rolos de papel, cada um lacrado de novo, com o selo do palácio. Antes que você toque no primeiro, o monge guardião está ao seu lado, sem barulho, com um dedo nos lábios. Ele não tira a tampa da sua mão: espera você pôr de volta. Você põe.' },
        { id: 'segredo', t: 'Contar um segredo seu a um mudo', uma: 1, fx: [{ xp: 20 }], txt: 'Ele ouve até o fim, sem piscar. Depois bate duas vezes no próprio peito e enfia a mão vazia por um buraco de pipa, como se guardasse alguma coisa lá dentro. O segredo está guardado. Você se sente mais leve, e um pouco roubado.' }
      ],
      encontros: [{ p: 1, g: [['inquieto', 2]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    'lug:m2_mudos/subsolo/abismo': {
      n: 'O Antro: a Câmara das Tábuas Quebradas',
      chamada: 'Passar pela tábua que gira',
      estrato: 'abismo', variante: 'templo',
      txt: {
        desc: 'Atrás da tábua que gira, uma galeria de prata velha desce até uma câmara redonda, silenciosa como o fundo de um poço, onde os pedaços da primeira tábua da Lei estão deitados sobre uma laje de pedra, encaixados como se alguém tivesse tentado juntá-los mil vezes. São os pedaços que Ulla Tábua-Viva carregou nas costas através da Noite Sem Palavra. Dois monges mudos os guardam, sentados, e não fazem mais nada.',
        clima: ['Um dos monges guardiões passa o dedo, devagar, pela borda de um pedaço, sem tocar nas letras.', 'O silêncio é tanto que se ouve, muito longe, o compasso das picaretas das Minas de Durn.', 'Uma vela acesa ao lado da laje não tremula, porque aqui nem o ar se mexe.'],
        sentidos: { cheiro: 'pedra fria e ferro muito velho', som: 'nenhum, a não ser o seu coração e as picaretas, muito longe', luz: 'duas velas que não tremem' },
        gente: 'Dois monges mudos, que se revezam com outros dois a cada lua, e mais ninguém.'
      },
      acesso: {
        se: { ou: [{ flag: 'amb_mudos_batidas' }, { flag: 'amb_mudos_codigo' }, { flag: 'amb_antro_passagem' }] },
        fechado: 'Atrás da última pipa, a parede responde às batidas com outras batidas. Sem saber o que dizer à madeira, ninguém abre.',
        revela: 'amb_antro_tabuas'
      },
      substitui: ['pontos', 'encontros'],
      pontos: [
        { id: 'ler', t: 'Ler os pedaços da primeira tábua', teste: { per: 'historia', cd: 15 }, uma: 1,
          ok: { txt: 'As letras são da República, gastas e fundas. Dá para juntar uma frase inteira: "O que se promete, se cumpre; o que se cobra, se mede." Faltam pedaços. Num canto, onde devia estar o nome de quem gravou a Lei, a pedra foi arrancada a cinzel, de propósito, muito tempo depois de gravada.', fx: [{ xp: 60 }, { flag: 'amb_antro_tabua_lida' }] },
          falha: { txt: 'As letras estão gastas demais, e as velas iluminam pouco. Você lê só uma palavra com certeza, que aparece várias vezes: "cumpre".' } },
        { id: 'ulla', t: 'Olhar as alças de couro ao lado da laje', txt: 'Duas alças de couro grosso, gastas até ficarem finas como papel, presas a uma armação de madeira rachada. Os monges não falam, mas um deles toca nas alças, depois nos próprios ombros, e depois nos pedaços da tábua. Ulla carregou a primeira tábua através da noite, e quando ela quebrou, continuou carregando os pedaços. Estas eram as alças.' },
        { id: 'juntar', t: 'Tentar encaixar os pedaços como um quebra-cabeça', teste: { per: 'investigacao', cd: 16 }, uma: 1,
          ok: { txt: 'Quase todos os pedaços encaixam uns nos outros. Um não encaixa em lugar nenhum: é de pedra mais escura, as letras são de outra mão, mais funda, e a frase começa com "seja deus, seja deusa", e para aí, quebrada. Os dois monges olham você ao mesmo tempo, e um deles, muito devagar, cobre o pedaço com a palma da mão.', fx: [{ xp: 60 }, { flag: 'amb_antro_pedaco' }] },
          falha: { txt: 'Os pedaços não se deixam juntar. Um monge desfaz com cuidado o que você montou e devolve cada pedaço ao lugar exato de antes, como quem arruma a cama de um doente.' } },
        { id: 'perguntar', t: 'Perguntar por batidas por que a tábua está aqui embaixo', txt: 'O monge responde com uma batida longa na laje, e depois com o dedo, escrevendo na poeira, a única frase que ele parece ter decidido escrever na vida: "Para a forja não sujar." Depois apaga, com a manga, e volta a ficar sentado.' }
      ],
      musica: 'abismo', luz: 'penumbra', perigo: 0
    }
  });
})();
