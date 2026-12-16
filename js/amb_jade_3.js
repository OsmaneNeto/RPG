/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Reino do Céu de Jade, parte 3 (docs/MUNDO.md §4).
   A Beira da Fenda (Ponte de Gelo, Buracos de Pesca, Mirante da Aurora, com o Paço do Trono Vazio visto de longe)
   e a Costa dos Dormentes (Mosteiro do Sono Frio, Minas Brancas). As entradas de Lanterna Funda ficam em amb_jade_4.
   Camada de conteúdo: só AMB.registrarMuitos. Flags: amb_jade_*, amb_lan_*. */
'use strict';
(() => {
  const ENC = {
    fenda: [{ p: 2, g: [['srd_mefite_gelo', 3]] }, { p: 1, g: [['lobo_inverno', 1]] }, { p: 1, g: [['srd_remorhaz', 1]], nv: [9, 10] }],
    pesca: [{ p: 2, g: [['a_rosto', 1]] }, { p: 1, g: [['srd_urso_branco', 1]] }],
    mirante: [{ p: 1, g: [['n_corvos', 1]] }, { p: 1, g: [['espectro', 2]] }, { p: 1, g: [['srd_dragao_branco_jovem', 1]], nv: [6, 10] }],
    mosteiro: [{ p: 1, g: [['srd_mefite_gelo', 2]] }, { p: 1, g: [['espectro', 1]] }],
    minas: [{ p: 2, g: [['lobo_inverno', 1], ['lobo_atroz', 1]] }, { p: 1, g: [['troll', 1]], nv: [5, 10] }, { p: 1, g: [['sepulcral', 1], ['esqueleto', 2]] }]
  };

  AMB.registrarMuitos({
    /* ==================================================================
       PONTE DE GELO
       ================================================================== */
    'lug:m2_ponte_gelo': {
      txt: {
        desc: 'Uma ponte sobre uma fenda funda no gelo, feita de gelo azul e grosso, que ninguém construiu: ela cresceu. Por baixo dela, presos à face de baixo como moscas num vidro, há gente, de braços estendidos e rostos virados para cima. Quem cai na fenda congela agarrado às bordas, e a ponte engrossa. Os mais velhos dizem que, no começo, ela era um fio.',
        clima: ['Uma mão aparece logo abaixo da superfície do gelo.', 'A vara do mestre da ponte enfiada num buraco da borda.', 'O vento sobe da fenda com um assobio fino.'],
        sentidos: { cheiro: 'Frio e mais nada.', som: 'O gelo da ponte rangendo debaixo dos pés, e o assobio da fenda.', luz: 'Azul de gelo grosso, e embaixo, escuro sem fundo.' },
        gente: 'Fendeiros que cobram passagem, guiam viajantes e conhecem cada agarrado pelo nome, e o mestre da ponte com a sua vara marcada.'
      },
      pontos: [
        { id: 'pg_passagem', t: 'Pagar a passagem aos fendeiros', fx: [{ ouro: -2 }], txt: 'Duas peças, ou lenha, ou uma história. O fendeiro que cobra conta os passos do grupo na ponte, e nos lugares certos diz o nome de quem está embaixo, como quem apresenta vizinhos. "Este é o Torkel. Esta é a Alfhild, do inverno grande." E cobra de novo na volta.' },
        { id: 'pg_tecela', t: 'Perguntar como era o fio do começo', teste: { per: 'religiao', cd: 13 },
          ok: { txt: 'Os de Cima dizem que é o fio que a Tecelã jogou ao Pastor num ano em que os pássaros não vieram fazer a ponte, e que quem cai na fenda engrossa o fio para o encontro do ano seguinte. Na noite da Ponte dos Pássaros, os casais atravessam de mãos dadas. Os fendeiros cobram dobrado.', fx: [{ xp: 50 }] },
          falha: { txt: '"Era fio", diz o fendeiro. "Agora é ponte." E não diz mais, porque no Ermo não se gasta palavra com o que já está feito.' } },
        { id: 'pg_atravessar', t: 'Atravessar sem olhar para baixo', teste: { sv: 'sab', cd: 12 },
          ok: { txt: 'Os olhos ficam na outra margem, e os pés acham o caminho. Quem atravessa assim chega do outro lado sem saber quantos estavam embaixo, e os fendeiros dizem que esse é o jeito mais gentil de passar.', fx: [{ xp: 25 }] },
          falha: { txt: 'Os olhos descem sozinhos. Embaixo, um rosto de moça, de boca aberta, olhando para cima, para os pés de quem passa. A ponte parece mais fina de repente.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'pg_explorar', t: 'Andar pela beira da fenda', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: ENC.fenda,
      musica: 'explorar', luz: 'dia', perigo: 1
    },
    'lug:m2_ponte_gelo/ceu': {
      n: 'O Rio de Estrelas', chamada: 'Olhar o céu por cima da fenda', estrato: 'ceu', variante: 'mitico',
      txt: {
        desc: 'Por cima da fenda, o céu tem a sua própria fenda: um rio de estrelas, largo e branco, que corta a noite de lado a lado. De um lado dele, uma estrela azul; do outro, uma vermelha, pequena. Os de Cima dizem que são a Tecelã, que tecia as nuvens, e o Pastor, que era da terra, separados pelo rio. Uma noite por ano, os pássaros fazem uma ponte com as asas, e os dois se encontram.',
        clima: ['O rio de estrelas, branco, de lado a lado.', 'Uma estrela azul e uma vermelha, uma de cada margem.', 'Pássaros que não deviam voar no frio passam em fila.'],
        sentidos: { cheiro: 'Ar de vidro.', som: 'O assobio da fenda, que lá em cima parece água correndo.', luz: 'Branco de estrela e azul de gelo.' }
      },
      pontos: [
        { id: 'pgc_passaros', t: 'Esperar os pássaros da ponte', teste: { per: 'percepcao', cd: 15 },
          ok: { txt: 'Eles vêm, poucos, em fila, de asas brancas, e cruzam o rio de estrelas de uma margem a outra, devagar, e voltam. Não é a noite certa, não há ponte. Mas eles treinam, dizem os de Cima. Desde o ano em que não vieram, treinam todo mês.', fx: [{ xp: 100 }] },
          falha: { txt: 'O frio não deixa esperar o bastante. Lá em cima, o rio corre, e as duas estrelas continuam separadas.' } },
        { id: 'pgc_casais', t: 'Perguntar aos fendeiros pela noite da Ponte dos Pássaros', txt: 'Uma noite do verão, a centésima octogésima sétima do ano. Os casais atravessam a Ponte de Gelo de mãos dadas, sem olhar para baixo, e os fendeiros cobram dobrado. Dizem que, nessa noite, os agarrados de baixo soltam uma das mãos, por educação, e ninguém nunca viu.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_ponte_gelo/subsolo': {
      n: 'A Face de Baixo', chamada: 'Descer por corda pela borda da fenda', estrato: 'subsolo', variante: 'gelo',
      txt: {
        desc: 'Pendurado por corda debaixo da ponte, o mundo vira do avesso: em cima, o gelo azul grosso, e dentro dele, os agarrados, de rosto para cima e costas para quem desce, como quem olha o céu através de um vidro. Embaixo, a fenda, sem fundo, soprando frio. As cordas dos fendeiros estão presas em estacas velhas, e algumas estacas têm nomes.',
        clima: ['A nuca dos agarrados, dentro do gelo, a um palmo.', 'Uma estaca com um nome entalhado.', 'O sopro da fenda balança a corda.'],
        sentidos: { cheiro: 'Frio puro.', som: 'A corda rangendo e o assobio de baixo.', luz: 'Azul, vindo de cima, através de gente.' }
      },
      pontos: [
        { id: 'pgs_nome', t: 'Ler os nomes entalhados nas estacas', teste: { per: 'investigacao', cd: 13 },
          ok: { txt: 'As estacas têm o nome de quem as fincou, e embaixo, às vezes, uma data e um risco. Os fendeiros fincam a própria estaca na juventude, e um dia é a corda deles que range. Uma estaca nova, sem risco nenhum, tem o nome de Asgrim Gelo-Fundo, o mestre da ponte.', fx: [{ xp: 50 }] },
          falha: { txt: 'A corda gira, e os nomes passam rápido demais. Melhor subir.' } },
        { id: 'pgs_mao', t: 'Raspar o gelo até alcançar uma mão', teste: { per: 'atletismo', cd: 16 },
          ok: { txt: 'Uma hora de faca, a corda rangendo, até a ponta dos dedos de um homem aparecer na superfície. Estão frios, claro. Mas não estão duros. Quem toca sente, ou acha que sente, um aperto pequeno, de volta, como quem cumprimenta. Depois, o gelo fecha de novo, devagar.', fx: [{ xp: 150 }, { trevas: -1, em: 'ator' }] },
          falha: { txt: 'O nó da estaca escorrega, e por um instante a corda cai um palmo no escuro. Subir de volta custa a pele das mãos.', fx: [{ dano: '2d6', t: 'cont', em: 'ator' }] } },
        { id: 'pgs_luta', t: 'Enfrentar os mefites que sobem da fenda', luta: { inim: [['srd_mefite_gelo', 4]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 2, g: [['srd_mefite_gelo', 3]] }],
      musica: 'subsolo', luz: 'penumbra', perigo: 2
    },

    /* ==================================================================
       BURACOS DE PESCA
       ================================================================== */
    'lug:m2_pesqueiro': {
      txt: {
        desc: 'Seis tendas de pele de cabra em volta de buracos redondos abertos no gelo do Lago Congelado, cada um com uma linha descendo para o escuro. Ninguém do norte pesca aqui. Os que pescam são os que o norte deu ao frio e o frio não quis. Queimam sebo, comem peixe branco e cego, e não contam as bocas: aqui não há Lei da Lenha.',
        clima: ['Uma linha esticada no buraco, e alguém olhando para baixo.', 'Fumaça preta de sebo saindo das tendas.', 'Uma faca aberta na mão de um velho, para cortar o fio.'],
        sentidos: { cheiro: 'Sebo queimado, doce e enjoado, e peixe cru.', som: 'O gelo do lago estalando, e ninguém falando alto.', luz: 'Branco, e o preto da fumaça.' },
        gente: 'Gente dada ao frio que o frio devolveu: magros, de dedos pretos, que cortam o fio sem olhar quando a linha sobe com outra coisa. Às vezes alguém olha.'
      },
      historia: {
        fundacao: 'O primeiro pescador daqui foi amarrado ao Poste do Frio de Último Fogo numa noite mais escura e, de manhã, não estava lá: estava andando na neve, para o norte, sem saber como se soltou. Chegou ao lago, abriu um buraco e pescou. Os outros que o frio não quis vieram atrás dele, um por inverno.',
        ferida: 'Aqui não há lenha nenhuma, e o sebo de cabra acaba na primeira lua. Para ter luz, alguém começou a buscar sebo onde não devia. Os de Último Fogo ainda não sabem de onde vem a luz do acampamento, ou fingem não saber.',
        agora: 'Os pescadores pescam peixe branco e cego, e às vezes a linha sobe com outra coisa. O costume é cortar o fio sem olhar. Quem olha, dizem, vê o próprio rosto lá embaixo, e começa a querer descer.',
        segredo: 'Um dos buracos não tem fundo. A linha desce, desce, e nunca para. Os pescadores não pescam nele: amarram nele, todo mês, uma lanterna de papel acesa, e soltam. A lanterna desce e não volta, e lá de baixo, às vezes, sobe um cheiro de chá.',
        quem: [
          { n: 'Jorund Pederneira', papel: 'velho que corta os fios', quer: 'que ninguém mais olhe pelos buracos', teme: 'o dia em que ele mesmo olhar' },
          { n: 'Svala Gelo-Fundo', papel: 'pescadora que viu o próprio rosto no buraco', quer: 'saber por que o rosto dela está lá embaixo', teme: 'saber' },
          { n: 'Ulfar Borralho', papel: 'moço magro de dedos queimados de frio', quer: 'luz para os que moram com ele', teme: 'que os de Último Fogo descubram de onde vem o sebo' }
        ]
      },
      pontos: [
        { id: 'bp_pescar', t: 'Pescar num buraco, como os pescadores', teste: { per: 'sobrevivencia', cd: 12 },
          ok: { txt: 'A linha desce no escuro e, depois de muito tempo, puxa. Sobe um peixe branco e cego, de olho de leite, frio como pedra. Os pescadores aprovam com a cabeça e ensinam: cumprimenta-se o buraco antes de jogar a linha, e devolve-se o primeiro peixe se o buraco for de estranho.', fx: [{ cura: '1d6', em: 'todos' }, { xp: 25 }] },
          falha: { txt: 'A linha sobe pesada demais, e com ela alguma coisa que não é peixe. Jorund corta o fio antes de aparecer, sem olhar, e fecha a faca.' } },
        { id: 'bp_olhar', t: 'Olhar pelo buraco, contra o costume', teste: { sv: 'sab', cd: 15 },
          ok: { txt: 'Lá embaixo, na água preta, um rosto, de olhos abertos, olhando para cima. É o rosto de quem olha. Mais velho, ou mais calmo, ou mais morto. Não chama. Só espera. Quem olha e consegue tirar os olhos entende Svala, e entende Jorund, e não sabe com qual dos dois concorda.', fx: [{ xp: 100 }] },
          falha: { txt: 'O rosto de baixo sorri, e a vontade de descer é tão grande que as mãos já estão na borda. Jorund puxa pelo capuz, forte, sem dizer nada.', fx: [{ cond: 'amedrontado', em: 'ator' }, { trevas: 1, em: 'ator' }] } },
        { id: 'bp_sebo', t: 'Perguntar de onde vem o sebo das tendas', teste: { per: 'intuicao', cd: 14 },
          ok: { txt: 'Ninguém responde, e todo mundo olha para Ulfar Borralho, que olha para o fogo. Depois de um tempo, uma velha diz: "Aqui não tem lenha. Aqui não tem cabra. Aqui tem gente com frio." E não diz mais. O cheiro doce da fumaça de repente fica impossível de ignorar.', fx: [{ xp: 50 }] },
          falha: { txt: '"Sebo é sebo", diz Jorund. Aqui não se pergunta de onde vem a luz. Pergunta-se se ela dura até de manhã.' } },
        { id: 'bp_quadro', t: 'Ver os pedidos de ajuda riscados no couro das tendas', acao: 'quadro' }
      ],
      substitui: ['pontos'],
      encontros: ENC.pesca,
      musica: 'cidade', luz: 'dia', perigo: 1
    },
    'lug:m2_pesqueiro/ceu': {
      n: 'O Céu da Fumaça Preta', chamada: 'Olhar o céu por cima das tendas', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'A fumaça preta do sebo sobe das seis tendas e mancha o céu branco por cima do acampamento, e de longe, de Último Fogo, ela se vê como uma nódoa. À noite, quando a aurora vem, a fumaça fica verde por baixo, e parece que o acampamento inteiro está sendo olhado.',
        clima: ['Uma nódoa preta no céu branco.', 'A aurora tingindo a fumaça de verde.', 'Um corvo pousado na ponta de uma tenda.']
      },
      pontos: [
        { id: 'bpc_nodoa', t: 'Olhar a fumaça do jeito que Último Fogo a vê', txt: 'Daqui, é só fumaça. De lá, do anel da Brasa-Mãe, é uma mancha preta onde não devia haver fogo nenhum, de gente que a Lei já contou e mandou embora. Os de Último Fogo não falam dessa mancha. Os pescadores sabem que ela é vista, e acendem assim mesmo.' },
        { id: 'bpc_aurora', t: 'Esperar a aurora sob a fumaça verde', teste: { sv: 'sab', cd: 12 },
          ok: { txt: 'A aurora se abre como uma pálpebra, olha o acampamento através da fumaça, e fecha. Os pescadores não olham para cima: já foram olhados demais. Svala olha, e sorri, e diz baixinho que lá em cima também tem gente esperando.', fx: [{ xp: 25 }] },
          falha: { txt: 'A fumaça arde nos olhos, e a aurora é só um verde borrado.' } }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_pesqueiro/interior': {
      n: 'A Tenda do Velho Jorund', chamada: 'Entrar na tenda maior, onde se divide o peixe', estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A tenda maior é de Jorund Pederneira, e é onde o peixe branco é dividido, cru, em fatias finas, em volta de uma lamparina de sebo. Não se conta quem come: come quem está. Na parede de couro, facas de cortar fio penduradas, uma para cada pescador, e algumas sem dono.',
        clima: ['Peixe branco cortado em fatias finas como papel.', 'Facas de cortar fio penduradas, algumas sem dono.', 'A lamparina de sebo, e o cheiro doce.'],
        sentidos: { cheiro: 'Sebo e peixe cru.', som: 'Facas, e o gelo do lago estalando lá fora.', luz: 'A lamparina, amarela, e o preto da fumaça.' }
      },
      pontos: [
        { id: 'tj_comer', t: 'Comer o peixe branco com os pescadores, sem contar bocas', fx: [{ cura: '1d6', em: 'todos' }, { rep: 'povo', v: 1 }], uma: 1, txt: 'Frio, liso, com gosto de água funda. Ninguém pergunta se o grupo tem lenha, nem de onde veio, nem se está armado. Aqui não há conta. Jorund diz que é a única coisa boa que o frio ensinou: depois que a Lei te manda embora, ninguém mais te conta.' },
        { id: 'tj_facas', t: 'Perguntar pelas facas sem dono', txt: 'Jorund demora. "Dos que olharam", diz. "Olharam pelo buraco tempo demais, e um dia a tenda deles estava vazia, e o buraco deles estava aberto." Ele passa o dedo numa faca. "A Svala vai ser a próxima, se ninguém fizer nada." E não diz o que seria fazer alguma coisa.' },
        { id: 'dormir', t: 'Dormir encostado nos pescadores, na tenda de Jorund', acao: 'estalagem' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },
    'lug:m2_pesqueiro/subsolo': {
      n: 'A Gruta Debaixo do Gelo', chamada: 'Descer por um buraco largo até a gruta debaixo do gelo', estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Um dos buracos de pesca é largo o bastante para um homem, e dá numa gruta de ar preso debaixo do gelo do lago: um teto azul, transparente, com as tendas lá em cima como sombras, e embaixo a água preta. Na beira da água, linhas de pesca cortadas, centenas, presas no gelo. E num canto, um buraco na água que não tem fundo, com uma lanterna de papel amarrada, apagada.',
        clima: ['Sombras de tendas no teto de gelo.', 'Linhas cortadas presas na borda da água.', 'Um cheiro de chá que não pode estar aqui.'],
        sentidos: { cheiro: 'Água parada e, de leve, chá de pinheiro.', som: 'Gotas, e de muito longe, vozes de mercado.', luz: 'O azul do teto, fraco.' }
      },
      pontos: [
        { id: 'pgs_fundo', t: 'Seguir a linha do buraco sem fundo', teste: { per: 'investigacao', cd: 15 },
          ok: { txt: 'A linha desce reta e, a vinte braças, encontra degraus: degraus cavados no gelo, debaixo d\'água, em zigue-zague, como os caminhos dos mosteiros. O cheiro de chá vem de lá. E as vozes. Alguém, lá embaixo, negocia.', fx: [{ flag: 'amb_lan_pesqueiro' }, { xp: 100 }] },
          falha: { txt: 'A linha desce, desce, e a mão cansa antes de achar o fim. O cheiro de chá some, e volta, e some.' } },
        { id: 'pgs_svala', t: 'Encontrar Svala sentada na beira da água', txt: 'Ela olha a água preta, de joelhos. "O meu rosto foi para lá", diz, apontando o buraco sem fundo. "Eu vi ele descer. Está lá embaixo, com os outros, num lugar com lanternas. Eu vou buscar, um dia." Ela não parece triste. Parece decidida, e isso é pior.' },
        { id: 'pgs_luta', t: 'Enfrentar o rosto que sobe da água', luta: { inim: [['a_rosto', 2]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 2, g: [['a_rosto', 1]] }, { p: 1, g: [['srd_mefite_gelo', 2]] }],
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       MIRANTE DA AURORA
       ================================================================== */
    'lug:m2_mirante_aurora': {
      txt: {
        desc: 'Um rochedo alto no extremo norte, de onde a aurora verde parece um olho aberto sobre o mundo. Há gente que sobe até ali para ser vista por ele. Na pedra do topo há marcas de joelhos gastas fundo e um anel de corpos sentados, congelados de rosto para o céu. Para os de Cima, este é o Terraço da Subida, de onde o Imperador partiu, e os do anel são a corte que ficou esperando.',
        clima: ['A aurora abre a pálpebra, devagar.', 'Marcas de joelhos na pedra, fundas como degraus.', 'Ao norte, além do rochedo, uma escada que some nas nuvens.'],
        sentidos: { cheiro: 'Frio de altura, sem cheiro de nada.', som: 'Um silêncio tão grande que parece som.', luz: 'Verde, de cima, sobre tudo.' },
        gente: 'O anel, que não se mexe. Às vezes, alguém vivo subindo, que quer ser visto. Às vezes, um monge de Cima que vem ler alguma coisa em voz alta para o anel, e espera um minuto.'
      },
      pontos: [
        { id: 'ma_subir', t: 'Subir o caminho em zigue-zague até o topo', teste: { per: 'atletismo', cd: 13 },
          ok: { txt: 'O caminho faz curvas que não precisava fazer, nove, de um lado para o outro, como todo caminho de Cima: os mortos andam em linha reta, e assim não sobem. No topo, o vento para de repente, e a aurora fica muito perto.', fx: [{ xp: 50 }] },
          falha: { txt: 'A neve do caminho cede numa curva. A queda é curta e dói muito.', fx: [{ dano: '2d6', t: 'cont', em: 'ator' }] } },
        { id: 'ma_monge', t: 'Esperar o monge que vem ler para o anel', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: 'Ele vem ao amanhecer, de túnica cinza e cabeça raspada coberta de geada, e lê em voz alta, para o anel, o relatório do dia: o tempo, as mortes registradas, o preço do sal. No fim, espera um minuto pela resposta, de olhos baixos. Depois diz "O trono espera" e desce. Faz isso há trinta anos. Antes dele, outro.', fx: [{ xp: 50 }] },
          falha: { txt: 'O monge vem, lê, espera, e desce, sem olhar para o grupo. Para ele, quem não está no relatório não está aqui.' } },
        { id: 'ma_explorar', t: 'Rondar a base do rochedo', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: ENC.mirante,
      musica: 'explorar', luz: 'dia', perigo: 1
    },
    'lug:m2_mirante_aurora/ceu': {
      n: 'Os Nove Terraços e a Escadaria', chamada: 'Olhar o céu de onde o Imperador partiu', estrato: 'ceu', variante: 'mitico',
      txt: {
        desc: 'Daqui o céu de Jade está mais perto do que em qualquer lugar do mundo. Nas noites de aurora forte, os nove terraços aparecem inteiros, um sobre o outro, verdes e brancos, de telhados de beiral curvo para cima, com pontes de jade de nove voltas entre eles e dragões de nuvem nadando nas bordas. E ao norte, saindo de um vale entre montanhas, uma escada de pedra branca sobe e sobe até sumir nas nuvens, com um portal vermelho a cada tanto, e lá embaixo dela, longe, telhados verdes em terraços: o Paço do Trono Vazio.',
        clima: ['Um dragão de nuvem passa devagar pela borda de um terraço.', 'Um portal vermelho na escada, minúsculo de tão longe.', 'A aurora fecha a pálpebra, e por um instante tudo fica escuro.', 'Ao entardecer, para o sul, o Sol Errado doura o horizonte.'],
        sentidos: { cheiro: 'Ar fino, de altura, que não chega ao peito.', som: 'Um rumor longe, como de papel sendo virado em muitas salas.', luz: 'Verde de jade, branco de luto, vermelho de selo.' }
      },
      pontos: [
        { id: 'mac_escada', t: 'Contar os portais da Escadaria dos Dez Mil Degraus', teste: { per: 'percepcao', cd: 15 },
          ok: { txt: 'Um portal a cada cem degraus, de madeira vermelha, com um nome de virtude escrito na trave, pequeno demais para ler daqui. Cem portais. Depois as nuvens. Em algum lugar ali, há mil anos, um homem subiu sozinho para pedir socorro acima do nono céu, e mandou esperar. Do meio da escada para cima, a neve não pousa nos degraus.', fx: [{ xp: 150 }, { flag: 'amb_jade_escada' }] },
          falha: { txt: 'A escada some na neblina antes do décimo portal. Daqui, parece que ela não leva a lugar nenhum. Os monges diriam que é exatamente isso que ela faz, por enquanto.' } },
        { id: 'mac_paco', t: 'Olhar longamente o Paço do Trono Vazio, ao norte', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'Terraços de pedra branca subindo a encosta, escadarias de três pistas, telhados verde-jade com bichinhos de cerâmica nas cumeeiras. No terraço mais alto, um salão maior que os outros. Lá dentro, dizem, um trono vermelho, e um dragão de ouro enrolado no encosto, e ninguém senta há mil anos. Olhando muito, dá uma vontade estranha de ir até lá. Só de ir. Por enquanto.', fx: [{ xp: 100 }] },
          falha: { txt: 'O Paço tremula na distância como coisa que não está bem ali. A vontade de ir até lá vem forte, e quente, e isso, no Ermo, é a coisa mais suspeita que existe.', fx: [{ trevas: 1, em: 'ator' }] } },
        { id: 'mac_regente', t: 'Procurar no último terraço o Regente de Ouro', teste: { per: 'religiao', cd: 16 },
          ok: { txt: 'No nono terraço, na borda, por um instante, uma figura alta de túnica amarela, de rosto sereno, com um brilho de escamas de ouro na nuca e nas costas das mãos, segurando alguma coisa vermelha. Ela não olha para baixo. Governa com justiça perfeita, dizem os mandarins, e nunca sorri. Daqui, parece só muito cansado de esperar.', fx: [{ xp: 150 }] },
          falha: { txt: 'Faixas verdes, e nada mais. O Regente não se mostra a quem não consta.' } },
        { id: 'mac_dragao', t: 'Seguir com os olhos um dragão de nuvem', txt: 'Ele nada pela borda do terceiro terraço, comprido, de quatro garras, com uma pérola de luz na garra da frente. Não é o do norte, que dorme debaixo do lago: este está acordado, e procura alguma coisa nos terraços de baixo, devagar, como um cão procura o dono.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_mirante_aurora/alto': {
      n: 'O Terraço da Subida', chamada: 'Subir ao anel da pedra do topo', estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'No topo do rochedo, a pedra é plana e gasta, com marcas de joelhos fundas como degraus. Em volta, sentados em anel, de mãos no colo e rosto para o céu, os da corte: homens e mulheres de roupa de corte, de branco por cima, com geada nos cílios e cara de quem está sendo ouvido. No meio do anel, um espaço vazio do tamanho de um trono, que ninguém pisa.',
        clima: ['Um lugar vago no anel, e a vontade de sentar.', 'Geada nos cílios de quem olha para cima há mil anos.', 'O vento para, e a aurora parece mais perto.'],
        sentidos: { cheiro: 'Nada.', som: 'O próprio coração, alto.', luz: 'Verde, de cima, sem sombra.' }
      },
      pontos: [
        { id: 'mat_vago', t: 'Resistir à vontade de sentar num lugar vago do anel', teste: { sv: 'sab', cd: 15 },
          ok: { txt: 'A vontade vem como calor, como alguém dizendo, sem palavras, que aqui se é visto. Não se senta. Os da corte, de rosto para cima, parecem, por um instante, aliviados. Ou é impressão. Quem resistiu desce o rochedo com a certeza de que foi olhado, e de que dizer não também foi visto.', fx: [{ xp: 150 }] },
          falha: { txt: 'Os joelhos dobram sozinhos e a pedra fica muito perto. Alguém do grupo segura, forte, pelo braço. Os dedos de quem quase sentou ficam brancos por uma hora.', fx: [{ dano: '1d8', t: 'frio', em: 'ator' }, { trevas: 1, em: 'ator' }] } },
        { id: 'mat_corte', t: 'Examinar as roupas dos da corte', teste: { per: 'historia', cd: 14 },
          ok: { txt: 'Quadros bordados no peito: grou, faisão dourado, pavão, garça. A corte inteira, de todos os graus. Um deles, de grou, tem na mão um rolo de papel, fechado com selo vermelho, que a geada não deixou abrir. Os monges dizem que é o relatório do primeiro dia de espera.', fx: [{ xp: 100 }] },
          falha: { txt: 'Branco por cima de tudo, e geada. Os da corte guardam o que vestem como guardam o que esperam.' } },
        { id: 'mat_espaco', t: 'Olhar o espaço vazio no meio do anel', txt: 'O espaço do tamanho de um trono, no meio do anel, não tem marca de joelho nenhuma. Tem duas marcas de pé, só, de alguém que ficou de pé ali, uma vez, e partiu. Os da corte estão sentados virados para esse espaço, e para o céu.' }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_mirante_aurora/subsolo': {
      n: 'Os Aposentos da Corte que Ficou', chamada: 'Descer à gruta cavada debaixo do terraço', estrato: 'subsolo', variante: 'gruta',
      txt: {
        desc: 'Debaixo do terraço, cavada na rocha, há uma galeria comprida que foi cozinha, depósito e quarto dos servos da corte que subiu com o Imperador. Tudo está como ficou: liteiras encostadas na parede, um aparelho de chá posto para muitos, braseiros apagados, e os servos, sentados de costas para a parede, de olhos fechados, que esperaram a corte voltar para servir o chá.',
        clima: ['Um aparelho de chá posto, com as xícaras cheias de gelo.', 'Liteiras vazias encostadas na parede.', 'Um servo de chapéu de palha cônico, dormindo para sempre.'],
        sentidos: { cheiro: 'Chá de mil anos, que ainda é chá.', som: 'O vento entrando por um respiradouro, e mais nada.', luz: 'Nenhuma.' }
      },
      pontos: [
        { id: 'mas_cha', t: 'Servir uma xícara do chá de mil anos aos servos', fx: [{ trevas: -1, em: 'ator' }], uma: 1, txt: 'O gelo da xícara derrete na mão, e o que escorre tem cheiro de chá de pinheiro. Põe-se a xícara na frente do servo mais velho, com as duas mãos, como manda o ritual. Ele não se mexe. Mas o grupo sobe com a sensação de que alguém, depois de mil anos, foi servido em vez de servir.' },
        { id: 'mas_liteira', t: 'Examinar as liteiras vazias', teste: { per: 'investigacao', cd: 13 },
          ok: { txt: 'Uma liteira tem, no assento, um papel dobrado com um caractere só, sem o último traço, e embaixo, numa letra de carregador: "Subi com ele até o centésimo portal. Ele mandou eu voltar e esperar. Eu voltei. Estou esperando." Não tem nome. Os carregadores não assinam.', fx: [{ xp: 100 }] },
          falha: { txt: 'Madeira laqueada, rachada de frio. As liteiras guardam o que levaram, e não contam.' } },
        { id: 'mas_luta', t: 'Enfrentar o que guarda o sono dos servos', luta: { inim: [['espectro', 2]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 1, g: [['espectro', 1]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 1
    },

    /* ==================================================================
       MOSTEIRO DO SONO FRIO
       ================================================================== */
    'lug:m2_sono_frio': {
      txt: {
        desc: 'O que se vê do mosteiro é uma torre baixa de pedra, enterrada até a metade na neve, sem fogo nenhum: é só o último beiral de uma torre de nove, que desce para dentro do gelo. Lá dentro, em nichos, os monges dormem, cobertos de geada como pão de açúcar, para chegar perto do inverno sem morrer. Os acordados andam entre eles com espelhos pequenos na mão, medindo a respiração.',
        clima: ['Um espelho pequeno embaçando, devagar.', 'Sinos de vento sem badalo pendurados no beiral.', 'Um monge carregado para fora, para o vento.'],
        sentidos: { cheiro: 'Gelo e incenso de pinheiro.', som: 'Respiração lenta de gente dormindo, e passos de feltro.', luz: 'Branco de geada, e nenhuma chama.' },
        gente: 'Monges de túnica cinza e cabeça raspada coberta de geada, um abade de rosto com geada que nunca derrete, velhos das aldeias da costa que vieram deitar, e uma noviça que vê pálpebras tremerem.'
      },
      historia: {
        fundacao: 'Os primeiros monges vieram de Cima, mandados pelo Secretariado para imitar os Sete Imortais da Neve, que alcançaram a vida sem fim pela respiração e pelo frio. Cavaram a torre para baixo, beiral por beiral, até ela ficar quase toda debaixo do gelo, onde o inverno é mais perto.',
        ferida: 'Os que param de embaçar o espelho são levados para fora, para o vento. Já levaram alguns que, dizem os noviços, ainda tremiam a pálpebra. A regra não pergunta.',
        agora: 'O abade dormiu no gelo por onze anos e acordou para governar. Ele decide quem pode deitar e quem não está pronto. As aldeias da costa mandam para cá os seus velhos, que preferem dormir a morrer.',
        segredo: 'As celas de sono mais fundas, dos monges mais antigos, não terminam no gelo: descem. Os monges acordados não descem lá. Dizem que os mais antigos não dormem mais: foram embora andando, por baixo, para um lugar com lanternas.',
        quem: [
          { n: 'Halldor Neve-Mansa', papel: 'abade do sono frio, de geada que nunca derrete no rosto', quer: 'voltar a dormir e não acordar mais para governar', teme: 'que ninguém esteja pronto para o lugar dele' },
          { n: 'Ottar', papel: 'ancião sem cor nenhuma, que aplica a regra do espelho', quer: 'que a regra seja igual para todos, até para ele', teme: 'o espelho embaçar quando ele já tiver mandado levar' },
          { n: 'Gyda', papel: 'noviça que vê pálpebras tremerem', quer: 'que nenhum monge vá para o vento enquanto ela tiver dúvida', teme: 'estar errada uma vez só' }
        ]
      },
      pontos: [
        { id: 'sf_espelho', t: 'Segurar um espelho debaixo do nariz de um dormente', teste: { per: 'medicina', cd: 14 },
          ok: { txt: 'Uma névoa fina, muito devagar, de um lado do vidro, depois some. Respira. Uma vez a cada contagem de cem. Gyda, a noviça, sorri sem barulho e anota num papel: "vivo". O ancião Ottar, de longe, aprova com a cabeça.', fx: [{ xp: 50 }] },
          falha: { txt: 'O vidro fica limpo. Ou não: a mão treme demais para saber. Ottar se aproxima com o espelho dele, e o grupo prefere não ficar para ver.' } },
        { id: 'sf_templo', t: 'Pedir aos monges uma bênção de frio', acao: 'templo' },
        { id: 'sf_imortais', t: 'Perguntar pelos Sete Imortais da Neve', teste: { per: 'religiao', cd: 13 },
          ok: { txt: 'Sete velhos, e uma velha, que alcançaram a vida sem fim cada um de um jeito: a cabaça, o leque, a flauta, o forno, a muleta de ferro, a cesta de flores e a espada de madeira. Os monges do Sono Frio imitam o jeito do frio e da respiração. "Os outros caminhos", diz um monge, baixando a voz, "levam a lugares onde se cozinha pílula. Embaixo."', fx: [{ xp: 50 }] },
          falha: { txt: 'O monge recita uma lista de nomes de cargo, sem o último traço, e o grupo não guarda nenhum.' } }
      ],
      substitui: ['pontos'],
      encontros: ENC.mosteiro,
      musica: 'luto', luz: 'penumbra', perigo: 0
    },
    'lug:m2_sono_frio/ceu': {
      n: 'O Céu do Poente', chamada: 'Olhar o céu para o oeste, por cima do beiral', estrato: 'ceu', variante: 'mitico',
      txt: {
        desc: 'Os monges do Sono Frio olham o oeste ao entardecer, porque lá, dizem, no pico mais a oeste do mundo, fica o palácio de jade de Mei-Ruo, a Mãe do Poente, e o pomar onde as ameixas de jade amadurecem uma vez a cada três mil anos. Nas tardes limpas, quando o sol desce, um pico distante brilha verde por um instante, como uma fruta.',
        clima: ['Um pico distante brilha verde ao pôr do sol.', 'Um monge de olhos fechados respira devagar, virado para o oeste.', 'A geada do beiral fica rosa, depois azul.']
      },
      pontos: [
        { id: 'sfc_pico', t: 'Esperar o pico do Poente brilhar', teste: { per: 'percepcao', cd: 14 },
          ok: { txt: 'O sol toca o horizonte, e lá longe, num pico que nenhum mapa tem, um brilho verde, redondo, como fruta madura, dura três respirações e some. Os monges que estavam olhando suspiram juntos. Um deles diz, baixinho, que é falta de método querer o pomar. E continua olhando.', fx: [{ xp: 100 }] },
          falha: { txt: 'Nuvens no oeste. O pomar, se existe, não se mostra hoje.' } },
        { id: 'sfc_respirar', t: 'Respirar com os monges, na contagem do frio', fx: [{ cura: '1d6', em: 'ator' }], txt: 'Uma respiração a cada contagem de vinte, depois de quarenta, depois de cem. O frio entra e para de doer. Por um instante, o corpo inteiro fica quieto como neve, e não há pressa de nada.' }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'dia', perigo: 0
    },
    'lug:m2_sono_frio/alto': {
      n: 'O Último Beiral', chamada: 'Subir ao beiral de cima, o único fora da neve', estrato: 'alto', variante: 'campanario',
      txt: {
        desc: 'O beiral que se vê de fora é o nono, o último, de telhado curvo para cima coberto de neve, com sinos de vento pendurados nas pontas, todos sem badalo, porque os fogueiros acham sino coisa de gente da Ordem. Lá de cima se vê a costa inteira, a boca azul das Minas Brancas e, ao norte, o rochedo da aurora.',
        clima: ['Sinos de vento sem badalo, balançando mudos.', 'A boca azul de uma mina, ao longe.', 'Neve caindo do beiral em placas.']
      },
      pontos: [
        { id: 'sfa_sinos', t: 'Contar os sinos mudos do beiral', txt: 'Nove por canto, trinta e seis ao todo, de bronze verde, sem badalo nenhum. Quando o vento passa, eles balançam e não fazem som, e o silêncio deles é mais alto que qualquer sino. Um noviço diz que o mosteiro inteiro dorme melhor assim.' },
        { id: 'sfa_costa', t: 'Olhar a costa e as aldeias que mandam os seus velhos', teste: { per: 'percepcao', cd: 12 },
          ok: { txt: 'Três aldeias pequenas, de fumaça fina, e entre elas e o mosteiro uma trilha batida, de muitos pés velhos, que só vai, nunca volta. Na trilha, agora, duas figuras pequenas, uma grande e uma menor, de mãos dadas. Daqui a pouco, a pequena vai voltar sozinha.', fx: [{ xp: 25 }] },
          falha: { txt: 'O branco cega. A costa é uma linha, e mais nada.' } }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:m2_sono_frio/interior': {
      n: 'A Nave dos Dormentes', chamada: 'Entrar na nave onde os monges dormem no gelo', estrato: 'interior', variante: 'nave',
      txt: {
        desc: 'Lá dentro, em nichos cavados no gelo da parede, os monges dormem deitados, de mãos cruzadas, cobertos de geada. Alguns há meses, outros há anos, alguns há tanto tempo que a geada virou gelo. Os acordados andam entre eles de pés de feltro, com espelhos pequenos, e anotam num livro, ao lado de cada nome, "embaça" ou "não".',
        clima: ['Um nicho novo, de um velho da costa, ainda sem geada.', 'Um espelho erguido, e todos prendem a respiração.', 'O livro do espelho, com duas colunas.'],
        sentidos: { cheiro: 'Incenso de pinheiro e frio.', som: 'Respiração, muito lenta, de muitos.', luz: 'Branco de geada, e luz de neve entrando por uma fresta.' },
        gente: 'Monges acordados, de feltro, e os que dormem, e Gyda, a noviça, que senta ao lado do nicho mais antigo e não sai.'
      },
      pontos: [
        { id: 'sfi_gyda', t: 'Sentar com Gyda ao lado do nicho mais antigo', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: 'Gyda sussurra que viu a pálpebra tremer, e que ninguém acreditou. Ela não segura o espelho: segura a mão do monge, gelada, e espera. Depois de muito tempo, um dedo se mexe, um só, contra a palma dela. Ela fecha os olhos e não conta para ninguém, porque ninguém acreditaria. Agora alguém acredita.', fx: [{ xp: 100 }, { trevas: -1, em: 'ator' }] },
          falha: { txt: 'Gyda pede silêncio com um gesto e volta a olhar o monge. A espera dela não cabe em mais ninguém.' } },
        { id: 'sfi_deitar', t: 'Deitar num nicho por uma noite, como os que buscam o frio', teste: { sv: 'con', cd: 14 },
          ok: { txt: 'O frio entra, dói, e depois para de doer, e o sono vem sem sonho, limpo como neve. De manhã, um monge segura um espelho debaixo do nariz, e o espelho embaça, e ele anota. Quem acordou levanta mais leve do que deitou, e com uma vontade estranha de deitar de novo.', fx: [{ cura: 'tudo', em: 'ator' }, { xp: 100 }] },
          falha: { txt: 'O frio não para de doer. De madrugada, o espelho do monge demora a embaçar, e ele já ia anotar "não" quando o grupo acorda quem deitou à força.', fx: [{ dano: '2d6', t: 'frio', em: 'ator' }, { cond: 'exausto', em: 'ator' }] } },
        { id: 'sfi_livro', t: 'Ler o livro do espelho', teste: { per: 'investigacao', cd: 13 },
          ok: { txt: 'Duas colunas, "embaça" e "não", por centenas de páginas. Alguns nomes passam de uma coluna para a outra e voltam. Um deles, há quarenta anos, está na coluna "não" e, na página seguinte, numa letra tremida, de novo na coluna "embaça". Ninguém riscou o primeiro.', fx: [{ xp: 50 }] },
          falha: { txt: 'Nomes e duas colunas. Uma página está arrancada.' } }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'penumbra', perigo: 0
    },
    'lug:m2_sono_frio/subsolo': {
      n: 'Os Beirais Enterrados', chamada: 'Descer pelos oito beirais debaixo do gelo', estrato: 'subsolo', variante: 'gelo',
      txt: {
        desc: 'A torre continua para baixo: oito beirais enterrados no gelo, um embaixo do outro, cada andar com as suas celas de sono, cada vez mais velhas e mais frias. No quinto, os nichos são de monges de roupa que ninguém mais usa. No oitavo, os nichos estão vazios, e no fundo de cada um há uma escada estreita que desce para o escuro, e um cheiro de cinábrio e de fumaça doce.',
        clima: ['Nichos vazios, de monges que não estão mais lá.', 'Uma escada estreita no fundo de um nicho.', 'Cheiro de fumaça doce, vindo de baixo.'],
        sentidos: { cheiro: 'Cinábrio, fumaça doce e gelo velho.', som: 'Um borbulhar distante, como de panela.', luz: 'Nenhuma, até um brilho vermelho muito embaixo.' }
      },
      pontos: [
        { id: 'sfs_escada', t: 'Descer pela escada no fundo de um nicho vazio', teste: { per: 'investigacao', cd: 15 },
          ok: { txt: 'A escada é de degraus cavados no gelo, gastos no meio por pés descalços, e desce em zigue-zague, sempre, como os caminhos de Cima. Lá embaixo, o brilho vermelho de um forno, e vozes que contam: uma, duas, nove. Alguém pergunta "Quantas voltas?", e alguém responde "Nove, e a décima é tua".', fx: [{ flag: 'amb_lan_sono' }, { xp: 100 }] },
          falha: { txt: 'A escada acaba numa parede de gelo, e o cheiro doce some. Ou a escada é outra, ou o gelo fechou.' } },
        { id: 'sfs_antigos', t: 'Examinar os nichos dos monges mais antigos', teste: { per: 'historia', cd: 14 },
          ok: { txt: 'Roupa de corte de Cima, de branco por cima, e quadros bordados de grau no peito: estes não eram monges, eram mandarins que vieram deitar. Num nicho do sexto beiral, um mandarim de grou, primeiro grau, dorme de mão estendida, segurando um selo vermelho que não é dele. Ninguém tirou.', fx: [{ xp: 100 }] },
          falha: { txt: 'Geada que virou gelo, e rostos que viraram geada. Os antigos guardam bem o sono.' } },
        { id: 'sfs_luta', t: 'Enfrentar o que anda entre os nichos vazios', luta: { inim: [['espectro', 2], ['srd_mefite_gelo', 2]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: [{ p: 2, g: [['espectro', 1]] }, { p: 1, g: [['srd_mefite_gelo', 3]] }],
      musica: 'subsolo', luz: 'trevas', perigo: 2
    },

    /* ==================================================================
       MINAS BRANCAS
       ================================================================== */
    'lug:m2_minas_brancas': {
      txt: {
        desc: 'Minas de ferro abandonadas pelo Império quando o frio desceu até as galerias. Os mineiros não saíram a tempo: o gelo entrou mais rápido. A boca da mina é um arco de pedra com o brasão de Ferro meio comido pelo gelo, e lá dentro os túneis são de vidro azul, e dentro de cada parede há um homem de picareta erguida.',
        clima: ['O brasão de Ferro meio comido pelo gelo.', 'Uma luz azul saindo da boca da mina.', 'Fogueiras de turfa acesas na entrada, para derreter o que não derrete.'],
        sentidos: { cheiro: 'Ferro velho e turfa queimando.', som: 'O gelo estalando nas galerias, como alguém batendo picareta.', luz: 'Azul de vidro, vindo de dentro.' },
        gente: 'Às vezes um agrimensor de Ferro com ordem de reabrir a mina e condenados de marca recente para o serviço. Lá dentro, os mineiros, que não saem.'
      },
      pontos: [
        { id: 'mb_brasao', t: 'Ler a placa debaixo do brasão de Ferro', teste: { per: 'historia', cd: 12 },
          ok: { txt: '"Minas Brancas. Ferro para a Lei. Turno de quarenta, rodízio de condenados." E embaixo, riscado a picareta por alguém que não sabia escrever direito: "o gelo veio pelo fundo". Ninguém de Ferro corrigiu a placa.', fx: [{ xp: 25 }] },
          falha: { txt: 'O gelo comeu metade das letras. Sobra "Lei", e mais nada.' } },
        { id: 'mb_condenados', t: 'Falar com os condenados que acendem as fogueiras', teste: { per: 'persuasao', cd: 13 },
          ok: { txt: 'Três homens de marca recente no peito, tremendo, que empilham turfa sem olhar para dentro. Um deles diz que de noite, quando as fogueiras baixam, ouve-se lá de dentro um mercado: gente negociando, rindo, um sino de papel. "Debaixo das minas tem cidade", diz. "Os de dentro da parede apontam para lá."', fx: [{ xp: 50 }] },
          falha: { txt: 'Os condenados não falam com quem não é de Ferro, e com quem é de Ferro também não.' } },
        { id: 'mb_explorar', t: 'Rondar a encosta das minas', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: ENC.minas,
      musica: 'explorar', luz: 'dia', perigo: 1
    },
    'lug:m2_minas_brancas/subsolo': {
      n: 'As Galerias de Vidro Azul', chamada: 'Entrar nas galerias onde o gelo virou vidro', estrato: 'subsolo', variante: 'mina',
      txt: {
        desc: 'As galerias são de vidro azul, lisas, e dentro das paredes, a um palmo da superfície, há homens: de pé, de picareta erguida, de boca aberta num grito que nunca terminou. Alguns têm argola de condenado no pescoço. Os braços erguidos apontam todos para o mesmo lado, para baixo, para uma galeria inclinada que não está nos mapas de Ferro.',
        clima: ['Uma picareta erguida dentro do gelo, a um palmo.', 'O eco dos próprios passos voltando como golpes.', 'Uma galeria inclinada, para baixo, que não está no mapa.'],
        sentidos: { cheiro: 'Ferro e frio.', som: 'Estalos de gelo, como picaretas, e muito longe, música de papel.', luz: 'Azul, de todos os lados, sem sombra.' }
      },
      pontos: [
        { id: 'masmorra', t: 'Entrar nos Veios de Gelo', acao: 'masmorra', k: 'mas', desc: 'Masmorra: os veios de gelo das minas de Ferro' },
        { id: 'mbs_apontar', t: 'Seguir para onde as picaretas apontam', teste: { per: 'sobrevivencia', cd: 14 },
          ok: { txt: 'A galeria inclinada desce em zigue-zague, como se quem a cavou soubesse que os mortos andam em linha reta. No fim dela, o vidro azul fica mais fino, e do outro lado, embaixo, aparecem luzes amarelas, penduradas, muitas, como um mercado de lanternas visto do alto.', fx: [{ flag: 'amb_lan_minas' }, { xp: 100 }] },
          falha: { txt: 'As galerias se repetem. Depois da terceira volta pelo mesmo mineiro de argola no pescoço, é hora de sair.' } },
        { id: 'mbs_mineiro', t: 'Olhar no rosto um mineiro preso na parede', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'O grito na boca dele não é de dor: é de aviso. Ele estava gritando para alguém atrás dele correr. O gelo pegou o grito no meio. Quem olha entende, e sai das galerias com uma vontade enorme de avisar alguém de alguma coisa.', fx: [{ xp: 50 }] },
          falha: { txt: 'O rosto no vidro parece se mexer um dedo, e o grito parece ficar mais alto, sem som.', fx: [{ cond: 'amedrontado', em: 'ator' }] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.minas,
      musica: 'masmorra', luz: 'penumbra', perigo: 2
    }
  });
})();
