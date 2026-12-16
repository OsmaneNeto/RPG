/* Crônicas de Vaelmor — missões secundárias do norte, parte 1: Durnhal.
   Prefixo n_. Partes: secundarias_norte (Durnhal), _2 (Aelvarin), _3 (Planície Rubra), _4 (Ermo Branco), _5 (Sahrim). */
'use strict';
C.arquivo('secundarias_norte');

/* ---------- PNJs ---------- */
C.pnj('n_ilsa', { n: 'Ilsa Brado', desc: 'Filha do ferreiro de Forca Alta, catorze anos, mãos queimadas de forja. Não chora em público, porque em Durnhal choro é anotado.' });
C.pnj('n_oswin', { n: 'Oswin Brado', desc: 'Ferreiro de Forca Alta, preso na gaiola da praça por uma delação. Certa vez forjou uma chave que não devia.' });
C.pnj('n_fenn', { n: 'Fenn Garra', desc: 'Escrivão de Forca Alta. Escreve delações para quem não sabe escrever, a dois cobres a linha, e às vezes escolhe o nome.' });
C.pnj('n_hela', { n: 'Hela Marrom', desc: 'Viúva de um enforcado, mãe de três, dona de uma ração que acaba na quinta-feira.' });
C.pnj('n_ulric', { n: 'Sargento Ulric Maer', desc: 'Veterano de Ferro que se recusou a enforcar um menino de onze anos. Acha que merece a forca.' });
C.pnj('n_hesper', { n: 'Inquisidora Hesper Vonn', desc: 'Inquisidora de Ferro de luvas sempre limpas. Acredita que a Lei só sobrevive se ninguém tiver escolha.' });
C.pnj('n_gerda', { n: 'Gerda Lume', desc: 'Mãe do menino Pim, enforcado por roubar um pão. Mora na Escadaria Baixa de Ferrumgard.' });
C.pnj('n_holt', { n: 'Capitão Brennick Holt', desc: 'Comandante da guarnição das Minas de Durn. Cumpre o que jura, e por isso jura pouco.' });
C.pnj('n_edda', { n: 'Edda Corrente', desc: 'Pedreira condenada por vender pão sem selo. Lidera os condenados que tomaram a Galeria Funda.' });
C.pnj('n_tomas', { n: 'Tomas Sem-Dedos', desc: 'O mineiro mais velho das Minas de Durn. Deixou os dedos e quarenta anos no fundo da terra.' });
C.pnj('n_dorran', { n: 'Dorran Veck', desc: 'Contrabandista de Forca Alta. Vende liberdade a preço de mercado.' });

/* ---------- Monstros, itens e dons ---------- */
C.monstro('n_sabujo_sangue', { n: 'Sabujo de Sangue', tipo: 'constructo', nd: '2', ca: 15, pv: 34, m: [3, 2, 2, -4, 2, -5], imu: ['ven', 'psi'], cimu: ['envenenado', 'amedrontado', 'dominado'],
  ac: [{ n: 'Mandíbula de Ferro', a: 5, d: '2d6+3', t: 'perf', c: ['contido', 1, 'for', 13] }], ouro: '0',
  desc: 'Cão de ferro oco com um frasco de sangue no lugar do coração. Fareja uma pessoa só, e não para.' });
C.monstro('n_capataz_morto', { n: 'O Primeiro Capataz', tipo: 'morto-vivo', nd: '4', ca: 15, pv: 72, m: [3, 1, 3, -1, 1, 0], chefe: 1, imu: ['ven'], cimu: ['envenenado', 'amedrontado'],
  multi: ['Chicote de Corrente', 'Chicote de Corrente'],
  ac: [{ n: 'Chicote de Corrente', a: 6, d: '2d6+3', t: 'cort' }, { n: 'Grito de Turno', sv: 'sab', cd: 13, alvos: 3, c: ['amedrontado', 1], rec: 5 }], ouro: '3d10',
  desc: 'O primeiro capataz das Minas de Durn morreu no turno e continuou cobrando produção.' });

C.item('n_insignia_ulric', { n: 'Insígnia de Ulric Maer', k: 'chave', $: 0, desc: 'Placa de sargento de Ferro, gasta de tanto ser apertada. Os homens do antigo pelotão de Ulric a reconhecem.' });
C.item('n_martelo_turno', { n: 'Martelo do Último Turno', k: 'arma', base: 'martelo_guerra', bonus: 1, magico: 1, $: 700, desc: 'Martelo de guerra +1. O cabo tem trinta e um entalhes, um para cada condenado do primeiro turno.' });
C.item('n_frascos_seis', { n: 'Seis Frascos de Sangue', k: 'chave', $: 0, desc: 'O sangue de seis fugitivos de Forca Alta, roubado do Registro da Paliçada.' });
C.efeito('n_sem_registro', { n: 'Sem Registro', d: 'Seu sangue não está em frasco nenhum. Vantagem em Furtividade.', vantPer: ['furtividade'] });

/* ---------- Missões ---------- */
C.missao('n_racao', {
  n: 'A Ração Extra', tipo: 'secundaria', reg: 'durnhal', nv: 3, grupo: 'qualquer',
  desc: 'Em Forca Alta, um ferreiro vai à forca na sexta por uma delação que a filha jura ser falsa.',
  etapas: ['Falar com a menina sentada ao lado da gaiola, na praça de Forca Alta.', 'Descobrir quem fez a delação: a caixa do Nó Bem Feito, o quarto do escrivão, o livro de rações, os vizinhos.', 'Decidir o que fazer com a verdade antes de sexta.', 'Estar na praça da forca na sexta-feira.']
});
C.missao('n_tribunal', {
  n: 'O Tribunal de Brasa', tipo: 'secundaria', reg: 'durnhal', nv: 5, grupo: 'qualquer',
  desc: 'Um sargento de Ferro será julgado por se recusar a enforcar uma criança. Ninguém em Ferrumgard aceitou falar por ele.',
  etapas: ['Visitar o sargento Ulric Maer nas celas do Tribunal de Brasa, em Ferrumgard.', 'Reunir testemunhas e provas antes da sessão: o pelotão, a mãe do menino, o Arquivo de Sentenças.', 'Defender Ulric diante da Bigorna da Verdade.', 'Lidar com o veredito.']
});
C.missao('n_minas', {
  n: 'O Turno que Não Acaba', tipo: 'secundaria', reg: 'durnhal', nv: 7, grupo: 'qualquer',
  desc: 'Condenados tomaram a Galeria Funda das Minas de Durn. A guarnição vai enchê-la de fogo ao amanhecer.',
  etapas: ['Ir à boca das Minas de Durn, onde a guarnição cerca a Galeria Funda.', 'Falar com os condenados atrás da barricada.', 'Achar uma saída, uma jura ou uma traição antes do amanhecer.', 'Ver o que o amanhecer faz com os trinta e um.']
});
C.missao('n_gota', {
  n: 'Uma Gota para o Registro', tipo: 'secundaria', reg: 'durnhal', nv: 4, grupo: 'solo',
  desc: 'Na Paliçada de Vigia, o sangue de cada viajante fica num frasco. Um contrabandista quer seis deles antes que os sabujos os farejem.',
  etapas: ['Ouvir o contrabandista no canto do Nó Bem Feito, em Forca Alta.', 'Ir sozinho à Paliçada de Vigia e entrar no Registro de Sangue.', 'Sair vivo da Paliçada.', 'Decidir o destino dos frascos em Forca Alta.']
});

/* ---------- Ganchos ---------- */
C.acao('forca_alta', { t: 'Falar com a menina ao lado da gaiola', cena: 'n_racao_filha', missao: 'n_racao', ico: 'fala',
  se: { ou: [{ missao: 'n_racao', estado: 'nova' }, { missao: 'n_racao', etapa: 0 }] } });
C.acao('forca_alta', { t: 'Seguir o rastro da delação', cena: 'n_racao_caixa', missao: 'n_racao', ico: 'olho',
  se: [{ missao: 'n_racao', estado: 'ativa' }, { missao: 'n_racao', etapa: 1 }] });
C.acao('forca_alta', { t: 'Decidir o que fazer com a delação', cena: 'n_racao_caixa', missao: 'n_racao', ico: 'mao',
  se: [{ missao: 'n_racao', estado: 'ativa' }, { missao: 'n_racao', etapa: 2 }] });
C.acao('forca_alta', { t: 'Ir à praça da forca na sexta-feira', cena: 'n_racao_sexta', missao: 'n_racao', ico: 'caveira',
  se: [{ missao: 'n_racao', estado: 'ativa' }, { missao: 'n_racao', etapa: 3 }] });

C.acao('ferrumgard', { t: 'Ler o aviso do Tribunal de Brasa no quadro', cena: 'n_tribunal_cela', missao: 'n_tribunal', ico: 'fala',
  se: { ou: [{ missao: 'n_tribunal', estado: 'nova' }, { missao: 'n_tribunal', etapa: 0 }] } });
C.acao('ferrumgard', { t: 'Reunir provas para a defesa de Ulric', cena: 'n_tribunal_provas', missao: 'n_tribunal', ico: 'olho',
  se: [{ missao: 'n_tribunal', estado: 'ativa' }, { missao: 'n_tribunal', etapa: 1 }] });
C.acao('ferrumgard', { t: 'Entrar no Tribunal de Brasa para a sessão', cena: 'n_tribunal_sessao', missao: 'n_tribunal', ico: 'coroa',
  se: [{ missao: 'n_tribunal', estado: 'ativa' }, { missao: 'n_tribunal', etapa: 2 }] });
C.acao('ferrumgard', { t: 'Voltar ao Tribunal depois do veredito', cena: 'n_tribunal_saida', missao: 'n_tribunal', ico: 'porta',
  se: [{ missao: 'n_tribunal', estado: 'ativa' }, { missao: 'n_tribunal', etapa: 3 }] });

C.acao('minas_durn', { t: 'Falar com o capitão que cerca a Galeria Funda', cena: 'n_minas_cerco', missao: 'n_minas', ico: 'luta',
  se: { ou: [{ missao: 'n_minas', estado: 'nova' }, { missao: 'n_minas', etapa: 0 }] } });
C.acao('minas_durn', { t: 'Voltar à barricada da Galeria Funda', cena: 'n_minas_galeria', missao: 'n_minas', ico: 'porta',
  se: [{ missao: 'n_minas', estado: 'ativa' }, { missao: 'n_minas', etapa: 1 }] });
C.acao('minas_durn', { t: 'Voltar ao Poço dos Primeiros com os condenados', cena: 'n_minas_poco', missao: 'n_minas', ico: 'porta',
  se: [{ missao: 'n_minas', estado: 'ativa' }, { missao: 'n_minas', etapa: 2 }] });
C.acao('minas_durn', { t: 'Ver o amanhecer sobre as Minas de Durn', cena: 'n_minas_aurora', missao: 'n_minas', ico: 'caveira',
  se: [{ missao: 'n_minas', estado: 'ativa' }, { missao: 'n_minas', etapa: 3 }] });

C.acao('forca_alta', { t: 'Ouvir o contrabandista no canto do Nó Bem Feito', cena: 'n_gota_proposta', ico: 'fala',
  se: { ou: [{ missao: 'n_gota', estado: 'nova' }, { missao: 'n_gota', etapa: 0 }] } });
C.acao('palicada', { t: 'Entrar sozinho no Registro de Sangue', cena: 'n_gota_registro', missao: 'n_gota', ico: 'mao', solo: true,
  se: [{ missao: 'n_gota', estado: 'ativa' }, { missao: 'n_gota', etapa: 1 }] });
C.acao('forca_alta', { t: 'Encontrar Dorran Veck com os frascos', cena: 'n_gota_entrega', ico: 'mao',
  se: [{ missao: 'n_gota', estado: 'ativa' }, { missao: 'n_gota', etapa: 3 }] });
C.evento({ id: 'n_ev_sabujo', reg: ['durnhal', 'planicie_rubra', 'ermo_branco'], p: 2, cena: 'n_gota_sabujo',
  se: [{ flag: 'n_gota_farejado' }, { semFlag: 'n_gota_sabujo_fim' }] });

C.rumor({ reg: 'durnhal', txt: 'Em Forca Alta tem um ferreiro na gaiola da praça por causa de uma delação. A filha dele fica sentada do lado, dia e noite, passando água pelas barras.', missao: 'n_racao', se: { missao: 'n_racao', estado: 'nova' } });
C.rumor({ reg: 'durnhal', txt: 'O Tribunal de Brasa procura uma Voz para um sargento que se recusou a enforcar um menino. Nenhum advogado de Ferrumgard quis o serviço. Dizem que dá azar defender quem já está morto.', missao: 'n_tribunal', se: { missao: 'n_tribunal', estado: 'nova' } });
C.rumor({ reg: ['durnhal', 'planicie_rubra'], txt: 'Os condenados tomaram a Galeria Funda nas Minas de Durn. O capitão Holt mandou buscar barris de piche. Ninguém espera que alguém saia de lá vivo.', missao: 'n_minas', se: { missao: 'n_minas', estado: 'nova' } });
C.rumor({ reg: 'durnhal', txt: 'Na Paliçada de Vigia guardam uma gota do sangue de cada viajante. Dizem que um cão de ferro bebe a gota e acha a pessoa no fim do mundo. Tem um contrabandista em Forca Alta que paga bem para quem tem mão leve.', missao: 'n_gota', se: { missao: 'n_gota', estado: 'nova' } });
C.rumor({ reg: ['durnhal', 'ermo_branco'], txt: 'Um ferreiro fugiu da gaiola de Forca Alta com a filha, pela estrada do norte. Na sexta, enforcaram outros no lugar dele, para a forca não ficar com fome.', se: { flag: 'n_racao_brado_norte' } });
C.rumor({ reg: 'durnhal', txt: 'Desde que o Imperador de Ferro caiu, as marcas do Juramento não ardem mais no peito de ninguém. A forca de Forca Alta, porém, continua funcionando às sextas. Ninguém sabe mais em nome de quê.', se: { imp: 'ferro', v: 'morto' } });
C.rumor({ reg: 'durnhal', txt: 'Queimaram o Registro de Sangue da Paliçada. Ferro mandou enforcar três de Forca Alta por semana até alguém confessar. Ninguém confessou ainda.', se: { flag: 'n_gota_queimou' } });

/* =====================================================================
   A RAÇÃO EXTRA (n_racao) — investigação de crime, Forca Alta
   ===================================================================== */
C.cena('n_racao_filha', {
  t: 'A Gaiola da Praça',
  nos: {
    ini: {
      txt: [
        'Na praça de Forca Alta, debaixo da forca mais alta do império, há uma gaiola de ferro do tamanho de um homem agachado. Dentro, um homem agachado: ombros de ferreiro, o Juramento de Ferro marcado no peito nu, uma placa de madeira pendurada no pescoço. HOMIZIOU DESERTOR. SEXTA.',
        'Uma menina de uns catorze anos está sentada no chão ao lado da gaiola, passando uma caneca de água por entre as barras. As mãos dela têm queimaduras antigas de forja. Quando percebe {voces}, levanta devagar, como quem já levou chute por levantar depressa.',
        '— Meu pai não escondeu desertor nenhum — diz, baixo. — Alguém pôs o nome dele na caixa do Nó Bem Feito e ganhou ração dobrada por isso. Eu quero saber quem foi.'
      ],
      extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'O Imperador de Ferro caiu, e a lei dele devia ter caído junto. Em Forca Alta, a forca continua funcionando às sextas. As delações também: a caixa do Nó Bem Feito nunca esteve tão cheia.' }],
      op: [
        { t: 'Perguntar à menina o que ela sabe', ir: 'ilsa' },
        { t: 'Falar com o homem na gaiola', ir: 'oswin' },
        { t: 'Ir embora. Delação em Durnhal é como chuva.', fim: true }
      ]
    },
    ilsa: {
      txt: [
        'Ela se chama Ilsa Brado. O pai é Oswin, ferreiro da vila há vinte anos. Os juramentados vieram na terça, viraram a forja do avesso e não acharam ninguém. Prenderam assim mesmo: delação assinada vale como prova, porque quem delata jura pelo Juramento, e o Juramento não mente.',
        '— Mas quem assina é o escrivão — diz Ilsa. — Fenn Garra escreve para quem não sabe escrever. Metade da vila não sabe. Dois cobres a linha.',
        'Ela não tem dinheiro. Tira do bolso uma ferradura pequena, polida, de cavalo de brinquedo. — Foi a primeira que eu fiz. É o que eu tenho.'
      ],
      op: [
        { t: 'Aceitar a ferradura e o pedido', fx: [{ missao: 'n_racao', etapa: 0 }, { missao: 'n_racao', etapa: 1 }, { log: 'Ilsa Brado pagou com a primeira ferradura que forjou.' }], ir: 'aceito' },
        { t: 'Recusar a ferradura, mas aceitar o pedido', fx: [{ missao: 'n_racao', etapa: 0 }, { missao: 'n_racao', etapa: 1 }, { rep: 'povo', v: 1 }], ir: 'aceito' },
        { t: 'Falar com o homem na gaiola antes de decidir', ir: 'oswin' },
        { t: 'Dizer que não podem ajudar', fim: true }
      ]
    },
    oswin: {
      txt: [
        'Oswin olha para {voces} com o pescoço torto, porque a gaiola não deixa endireitar. Fala pouco. Diz que não escondeu desertor. Diz que a filha devia ir para a casa da tia em Ferrumgard e parar de chamar atenção.',
        'Quando fala da delação, porém, desvia os olhos.'
      ],
      op: [
        { t: 'Pressionar: ele está escondendo alguma coisa', teste: { per: 'intuicao', cd: 12 }, ok: 'oswin_ok', falha: 'oswin_falha' },
        { t: 'Voltar a falar com a menina', ir: 'ilsa' }
      ]
    },
    oswin_ok: {
      txt: [
        'Está escondendo, sim. Não um desertor. No inverno passado, quando enforcaram o marido da viúva Hela Marrom por roubar carvão, o corpo ficou na gaiola da estrada até os corvos terminarem. Oswin forjou uma chave para aquela gaiola e, numa noite de neve, entregou à viúva o que restava, para ela enterrar.',
        '— Se descobrirem isso, enforcam a Ilsa junto — diz ele, quase sem mexer a boca. — Cumplicidade. Não procurem nada.',
        'É o primeiro crime de verdade que {voces} ouve{m} em Forca Alta, e é uma bondade.'
      ],
      fx: [{ flag: 'n_racao_chave' }],
      op: [{ t: 'Voltar a falar com a menina', ir: 'ilsa' }, { t: 'Prometer a Oswin que Ilsa nunca vai saber disso', ir: 'ilsa' }]
    },
    oswin_falha: {
      txt: 'Oswin fecha os olhos e não diz mais nada. Um juramentado bate com o cabo da lança na gaiola, só para lembrar que existe.',
      op: [
        { t: 'Deixar o ferreiro em paz', ir: 'ilsa' },
        { t: 'Encarar o juramentado até ele desviar os olhos', ir: 'ilsa' }
      ]
    },
    aceito: {
      txt: [
        'Ilsa assente uma vez, sem sorrir. — Sexta, ao meio-dia. Achando alguma coisa ou não, quero alguém perto dele. Ele não gosta de morrer sozinho. Ninguém gosta.',
        'A caixa de delações fica pregada no Nó Bem Feito, ao lado do balcão. O escrivão mora em cima da cocheira. O intendente das rações abre o armazém de manhã. E os vizinhos de Oswin veem tudo, como todo vizinho em Durnhal.'
      ],
      op: [
        { t: 'Começar pela caixa do Nó Bem Feito', fim: true },
        { t: 'Sentar um pouco ao lado de Ilsa, em silêncio', fim: true }
      ]
    }
  }
});

C.cena('n_racao_caixa', {
  t: 'Três Rastros de uma Delação',
  nos: {
    ini: {
      txt: [
        'Uma delação em Forca Alta deixa rastro. O bilhete entra pela fenda da caixa de madeira no Nó Bem Feito, e o recibo da ração fica espetado num prego atrás do balcão. Quem não sabe escrever paga ao escrivão Fenn Garra. E quem delata recebe a ração dobrada no armazém do intendente, que anota tudo num livro.',
        'A vila inteira olha para {voces} de canto de olho. Estrangeiro fazendo pergunta sobre delação costuma virar delação.'
      ],
      op: [
        { t: 'Perguntar assim mesmo, de cabeça erguida', ir: 'meio' },
        { t: 'Baixar a voz e agir como gente da vila', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'A sexta-feira se aproxima. O carrasco já trocou a corda.',
      op: [
        { t: 'Examinar os recibos espetados atrás do balcão', se: { semFlag: 'n_racao_p_caixa' }, teste: { per: 'investigacao', cd: 12 }, ok: 'caixa_ok', falha: 'caixa_falha' },
        { t: 'Entrar no quarto do escrivão enquanto ele janta', se: { semFlag: 'n_racao_p_fenn' }, teste: { per: 'furtividade', cd: 13 }, ok: 'fenn_ok', falha: 'fenn_falha' },
        { t: '[Órfão das Ruas] Entrar pelo telhado da cocheira', se: [{ semFlag: 'n_racao_p_fenn' }, { antecedente: 'orfao' }], ir: 'fenn_ok' },
        { t: 'Convencer o intendente a abrir o livro de rações', se: [{ semFlag: 'n_racao_p_livro' }, { semFlag: 'n_racao_livro_tentou' }], teste: { per: 'persuasao', cd: 13 }, ok: 'livro_ok', falha: 'livro_falha' },
        { t: 'Pagar ao intendente por uma olhada no livro (30 po)', se: [{ semFlag: 'n_racao_p_livro' }, { ouro: 30 }], fx: [{ ouro: -30 }], ir: 'livro_ok' },
        { t: 'Perguntar aos vizinhos de Oswin', se: { semFlag: 'n_racao_p_viz' }, teste: { per: 'intuicao', cd: 11 }, ok: 'viz_ok', falha: 'viz_falha' },
        { t: 'Juntar o que descobriram', se: { cont: ['n_racao_pistas', '>=', 2] }, mostrar: 'Ainda falta rastro. Sigam pelo menos dois.', ir: 'verdade' },
        { t: 'Voltar depois', fim: true },
        { t: 'Descansar uma noite no Nó Bem Feito (5 po)', descanso: 'longo', custo: 5 }
      ]
    },
    caixa_ok: {
      txt: [
        'O taberneiro guarda os recibos espetados num prego, em ordem. {ator} encontra o da semana enquanto ele serve quentão.',
        '"Delação cento e catorze. Oswin Brado, homizio de desertor. Ração dobrada a H. M." A letra é de Fenn Garra, a mesma dos outros trinta recibos do prego. Mas o nome de Oswin foi escrito com outra tinta, mais escura, num espaço que tinha ficado em branco. Alguém deixou a delação sem nome e preencheu depois.'
      ],
      fx: [{ flag: 'n_racao_p_caixa' }, { flag: 'n_racao_letra' }, { soma: 'n_racao_pistas', v: 1 }],
      op: [
        { t: 'Decorar o recibo e devolvê-lo ao prego', ir: 'meio' },
        { t: 'Pagar mais um quentão para o taberneiro não desconfiar (1 po)', fx: [{ ouro: -1 }], ir: 'meio' }
      ]
    },
    caixa_falha: {
      txt: [
        'O taberneiro segura {ator} pelo pulso antes que o recibo saia do prego. Não grita: só olha, e depois olha para a porta, onde um juramentado bebe de pé. {ator} solta o papel a tempo de ler duas iniciais, H. M., e nada mais.',
        'Até a noite, Fenn Garra vai saber que alguém andou perguntando.'
      ],
      fx: [{ flag: 'n_racao_p_caixa' }, { flag: 'n_racao_alerta' }, { soma: 'n_racao_pistas', v: 1 }],
      op: [
        { t: 'Sair do Nó Bem Feito sem pressa', ir: 'meio' },
        { t: 'Sorrir para o juramentado da porta', ir: 'meio' }
      ]
    },
    fenn_ok: {
      txt: [
        'O quarto de Fenn cheira a sebo e tinta. Debaixo do colchão, um caderno de contas com letra miúda e caprichada.',
        '"H. Marrom. Delação sem nome, paga com a ração da semana." Duas linhas abaixo: "Forja Brado. O primo Aldo dá quarenta de ouro quando vagar." Fenn não só escreve delações. Ele as vende com o nome em branco e escolhe quem vai na linha.'
      ],
      extra: [{ se: { flag: 'n_racao_alerta' }, txt: 'A lareira ainda está morna e cheia de papel queimado. Fenn foi avisado e destruiu o que pôde. O caderno escapou porque estava onde ele dorme.' }],
      fx: [{ flag: 'n_racao_p_fenn' }, { flag: 'n_racao_caderno' }, { soma: 'n_racao_pistas', v: 1 }],
      op: [
        { t: 'Copiar as linhas e deixar o caderno onde estava', ir: 'meio' },
        { t: 'Levar o caderno escondido na roupa', ir: 'meio' }
      ]
    },
    fenn_falha: {
      txt: [
        'A escada da cocheira range no terceiro degrau. Fenn Garra abre a porta com uma vela na mão e vê {ator} no escuro. Não grita por socorro: grita "delação!", que em Durnhal é a mesma coisa.',
        '{ator} escapa pelo pátio. O quarto do escrivão vai ficar trancado e vigiado de agora em diante.'
      ],
      fx: [{ flag: 'n_racao_p_fenn' }, { flag: 'n_racao_alerta' }],
      op: [
        { t: 'Correr pelos becos até o fôlego acabar', ir: 'meio' },
        { t: 'Voltar andando devagar, como quem não fez nada', ir: 'meio' }
      ]
    },
    livro_ok: {
      txt: [
        'O intendente é um homem gordo num lugar onde ninguém é gordo. Abre o livro de rações com o cuidado de quem abre um livro de rezas.',
        'Nesta semana, três rações dobradas. Duas por delações antigas, já enforcadas. A terceira: Hela Marrom, viúva, três filhos, delação cento e catorze.'
      ],
      fx: [{ flag: 'n_racao_p_livro' }, { soma: 'n_racao_pistas', v: 1 }],
      op: [
        { t: 'Agradecer ao intendente', ir: 'meio' },
        { t: 'Perguntar ao intendente se ele dorme bem', ir: 'meio' }
      ]
    },
    livro_falha: {
      txt: [
        'O intendente fecha o livro com força. — Livro de ração é segredo do Império. Quem pergunta muito por ele costuma aparecer nele, do lado errado.',
        'Pelos olhos dele, ainda aceitaria moedas.'
      ],
      fx: [{ flag: 'n_racao_livro_tentou' }],
      op: [
        { t: 'Guardar a ameaça e sair', ir: 'meio' },
        { t: 'Contar moedas na frente dele, devagar', ir: 'meio' }
      ]
    },
    viz_ok: {
      txt: 'A vizinha de Oswin, uma velha que costura sacos de carvão, fala sem tirar os olhos da agulha. — Segunda à noite, a viúva Marrom subiu a escada do escrivão. Desceu chorando. Ninguém desce chorando do escrivão, a não ser quem pagou.',
      fx: [{ flag: 'n_racao_p_viz' }, { soma: 'n_racao_pistas', v: 1 }],
      op: [
        { t: 'Deixar um cobre na mesa da velha (1 po)', fx: [{ ouro: -1 }], ir: 'meio' },
        { t: 'Agradecer e seguir', ir: 'meio' }
      ]
    },
    viz_falha: {
      txt: [
        'As portas se fecham uma depois da outra. Um menino de uns sete anos, porém, segue {voces} até a esquina e diz, muito sério: — A viúva Marrom foi no escrivão segunda de noite. Me dá um cobre, senão eu conto que andaram perguntando.',
        'Ele vai contar de qualquer jeito. Já aprendeu.'
      ],
      fx: [{ flag: 'n_racao_p_viz' }, { flag: 'n_racao_alerta' }, { soma: 'n_racao_pistas', v: 1 }],
      op: [
        { t: 'Dar o cobre ao menino (1 po)', fx: [{ ouro: -1 }], ir: 'meio' },
        { t: 'Não dar nada e seguir', ir: 'meio' }
      ]
    },
    verdade: {
      txt: [
        'As peças se encaixam do jeito feio que as coisas se encaixam em Durnhal.',
        'Quem pediu a delação foi Hela Marrom, a viúva. O marido dela foi enforcado no inverno; ela tem três filhos e uma ração que acaba na quinta. Ela não sabia de desertor nenhum. Foi ao escrivão comprar uma delação qualquer, e Fenn Garra escolheu o nome por ela.',
        'Fenn escolheu Oswin porque o primo dele quer a forja. Ferro confisca os bens do enforcado e leiloa, e o primo de Fenn é o único na vila com dinheiro para dar um lance.',
        'A lei de Ferro é clara com delação falsa: a mesma corda que esperava o delatado.'
      ],
      extra: [{ se: { flag: 'n_racao_chave' }, txt: 'E Hela não sabe, ou finge não saber, que foi Oswin quem devolveu o corpo do marido dela numa noite de neve.' }],
      fx: [{ missao: 'n_racao', etapa: 2 }],
      op: [
        { t: 'Levar a verdade ao magistrado: foi Hela quem pediu a delação', ir: 'hela_forca' },
        { t: 'Acusar Fenn Garra diante do magistrado', se: { ou: [{ flag: 'n_racao_letra' }, { flag: 'n_racao_caderno' }] }, mostrar: 'É preciso prova escrita contra Fenn: o recibo adulterado ou o caderno dele.', ir: 'fenn_caminho' },
        { t: 'Escrever uma delação falsa contra Fenn e pôr na caixa', se: { semFlag: 'n_racao_forjou' }, fx: [{ flag: 'n_racao_forjou' }], teste: { per: 'enganacao', cd: 14 }, ok: 'forja_ok', falha: 'forja_falha' },
        { t: 'Tirar Oswin da gaiola à noite', cena: 'n_racao_noite' },
        { t: 'Procurar Hela antes de decidir', se: { semFlag: 'n_racao_hela_vista' }, ir: 'hela' },
        { t: 'Deixar que a sexta-feira decida', ir: 'nada' }
      ]
    },
    hela: {
      txt: [
        'Hela Marrom mora num quarto de chão de terra. Três crianças dormem numa cama só, encaixadas como colheres. Na mesa, o pão da ração dobrada, inteiro, embrulhado num pano. Ela não comeu.',
        '— Eu sei o que eu fiz — diz, antes de qualquer pergunta. — O Fenn disse que o ferreiro era sozinho, que não tinha filho. Depois eu vi a menina. Não consigo comer esse pão.',
        'Ela não pede nada. Só olha para as crianças.'
      ],
      fx: [{ flag: 'n_racao_hela_vista' }],
      op: [
        { t: 'Deixar ouro para que ela não precise de outra ração (50 po)', se: { ouro: 50 }, fx: [{ ouro: -50 }, { flag: 'n_racao_hela_ouro' }, { rep: 'povo', v: 1 }], ir: 'hela_ouro' },
        { t: 'Voltar e decidir', ir: 'verdade' },
        { t: 'Sair sem dizer nada', ir: 'verdade' }
      ]
    },
    hela_ouro: {
      txt: 'Ela segura as moedas sem acreditar. Não agradece: esconde o dinheiro dentro do colchão das crianças, depressa, antes que alguém veja. Em Forca Alta, até sorte pode ser delatada.',
      op: [
        { t: 'Fingir que não viu onde ela escondeu', ir: 'verdade' },
        { t: 'Dizer a ela que esconda melhor', ir: 'verdade' }
      ]
    },
    hela_forca: {
      txt: [
        'O magistrado Rennart ouve tudo sem interromper, assina duas ordens e pinga cera nas duas. Na primeira, a soltura de Oswin Brado, a ser cumprida na sexta pela manhã. Na segunda, a prisão de Hela Marrom, por delação falsa.',
        'Os juramentados buscam Hela antes do almoço. Ela não resiste. As crianças são levadas para a Casa dos Pupilos de Ferrumgard, onde os órfãos de enforcados aprendem a ler e a delatar, nessa ordem.',
        'Fenn Garra assiste da janela da cocheira. Ninguém perguntou nada a ele. Amanhã ele vai escrever outra delação para alguém, por dois cobres a linha.'
      ],
      fx: [{ flag: 'n_racao_hela_presa' }, { flag: 'n_racao_brado_livre' }, { rep: 'ferro', v: 1 }, { trevas: 1, em: 'escolher' }, { missao: 'n_racao', etapa: 3 }],
      op: [
        { t: 'Ir embora antes que levem as crianças', fim: true },
        { t: 'Encarar Fenn na janela até ele fechar a cortina', fim: true }
      ]
    },
    fenn_caminho: {
      txt: 'A casa do magistrado Rennart fica do outro lado da praça, depois da forca. A papelada pesa no bolso de {ator}.',
      op: [
        { t: 'Atravessar a praça', se: { semFlag: 'n_racao_alerta' }, ir: 'fenn_forca' },
        { t: 'Atravessar a praça', se: { flag: 'n_racao_alerta' }, ir: 'emboscada' },
        { t: 'Dar a volta pelos fundos das casas, longe da forca', teste: { per: 'furtividade', cd: 13 }, ok: 'fenn_forca', falha: 'emboscada' }
      ]
    },
    emboscada: {
      txt: [
        'No meio da praça, um juramentado de barba ruiva sai de trás da forca com três homens de porrete. É Aldo, o primo de Fenn, o que quer a forja.',
        '— O escrivão perdeu uns papéis — diz ele. — Mandou buscar.'
      ],
      op: [
        { t: 'Lembrar a Aldo que atacar quem leva prova ao magistrado é crime de forca', teste: { per: 'intimidacao', cd: 14 }, ok: 'aldo_recua', falha: 'aldo_luta' },
        { t: 'Lutar ali mesmo, debaixo da forca', luta: { inim: [['juramentado', 1], ['bandido', 2]], ok: 'aldo_morto' } }
      ]
    },
    aldo_recua: {
      txt: 'Aldo hesita. Ele conhece a lei melhor do que ninguém, porque vive dela. Abaixa a espada, cospe no chão e some na direção da cocheira. Os homens de porrete vão atrás.',
      op: [
        { t: 'Seguir para a casa do magistrado', ir: 'fenn_forca' },
        { t: 'Gritar para Aldo que o primo dele sobe na sexta', ir: 'fenn_forca' }
      ]
    },
    aldo_luta: {
      txt: 'Aldo ri e avança. Na praça de Forca Alta, ninguém intervém numa briga: todo mundo está ocupado decorando os rostos para a próxima delação.',
      op: [{ t: 'Defender-se', luta: { inim: [['juramentado', 1], ['bandido', 2]], ok: 'aldo_morto' } }, { t: 'Passar por Aldo à força, sem desembainhar', teste: { per: 'atletismo', cd: 14 }, ok: 'fenn_forca', falha: 'fenn_forca', falhaFx: [{ dano: '2d6', t: 'cont', em: 'ator' }] }]
    },
    aldo_morto: {
      txt: 'Aldo cai de cara nas pedras, com o sangue escorrendo pelo vão entre elas até o pé da forca. Os homens de porrete fogem. Uma janela se fecha. {Voces} chega{m} à casa do magistrado com as mãos ainda tremendo.',
      op: [
        { t: 'Limpar o sangue das mãos e bater na porta', ir: 'fenn_forca' },
        { t: 'Bater na porta assim mesmo, com sangue e tudo', ir: 'fenn_forca' }
      ]
    },
    fenn_forca: {
      txt: [
        'O magistrado Rennart lê o papel duas vezes. Na segunda, a boca dele endurece. Um escrivão que vende delação em branco não é um criminoso comum: é um furo no casco do Império. Se uma delação pode ser comprada, todas podem.',
        '— Fenn Garra sobe na sexta, no lugar do ferreiro — diz. — E a viúva que pagou?'
      ],
      op: [
        { t: 'Defender Hela: ela comprou uma delação, mas quem escolheu o nome foi Fenn', teste: { per: 'persuasao', cd: 13 }, ok: 'hela_salva', falha: 'hela_junto' },
        { t: 'Ficar em silêncio', ir: 'hela_junto' }
      ]
    },
    hela_salva: {
      txt: [
        'Rennart pesa as palavras como quem pesa grão. — Dez chibatadas na praça, pela mentira. A forca é de quem escolheu o nome.',
        'Hela recebe as dez chibatadas na quinta, amarrada ao poste. Não grita. As crianças assistem de longe, seguradas pela vizinha. À noite ela volta para casa andando torta, e os filhos dormem encaixados nela como colheres.'
      ],
      fx: [{ flag: 'n_racao_fenn_preso' }, { flag: 'n_racao_brado_livre' }, { rep: 'ferro', v: 1 }, { rep: 'povo', v: 1 }, { missao: 'n_racao', etapa: 3 }],
      op: [
        { t: 'Levar pão para Hela à noite', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixar Hela em paz com os filhos', fim: true }
      ]
    },
    hela_junto: {
      txt: 'Rennart assina duas ordens de prisão: Fenn Garra e Hela Marrom. — Quem compra mentira jura mentira. A Lei não tem metade. As crianças de Hela vão para a Casa dos Pupilos de Ferrumgard antes do anoitecer.',
      fx: [{ flag: 'n_racao_fenn_preso' }, { flag: 'n_racao_hela_presa' }, { flag: 'n_racao_brado_livre' }, { rep: 'ferro', v: 1 }, { missao: 'n_racao', etapa: 3 }],
      op: [
        { t: 'Ir embora sem olhar para a cocheira', fim: true },
        { t: 'Ficar até a carroça das crianças sumir na estrada', fim: true }
      ]
    },
    forja_ok: {
      txt: [
        '{ator} dita a um copista de outra vila uma delação curta: Fenn Garra vende delações em branco e escolhe os nomes por dinheiro. É verdade, mas a delação jura que {ator} viu, e {ator} não viu. Em Durnhal, uma mentira jurada pesa no peito de quem jura, com ou sem marca.',
        'Os juramentados levam Fenn na mesma noite. O primo dele desaparece da vila. Ninguém pergunta por Hela.'
      ],
      fx: [{ flag: 'n_racao_fenn_preso' }, { flag: 'n_racao_brado_livre' }, { trevas: 1, em: 'ator' }, { missao: 'n_racao', etapa: 3 }],
      op: [
        { t: 'Queimar o rascunho da delação', fim: true },
        { t: 'Guardar a pena que escreveu a mentira', fim: true }
      ]
    },
    forja_falha: {
      txt: 'O magistrado conhece todas as letras de Forca Alta, e a de {ator} não é nenhuma delas. Rasga a delação e manda anotar os nomes de {grupo} num livro. Agora há alguém em Forca Alta esperando um erro de {voces}.',
      fx: [{ flag: 'n_racao_alerta' }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Engolir a vergonha e pensar de novo', ir: 'verdade' },
        { t: 'Sair da casa do magistrado de cabeça erguida', ir: 'verdade' }
      ]
    },
    nada: {
      txt: [
        '{Voces} guarda{m} a verdade no bolso, onde ela não pesa nada para ninguém.',
        'Fenn Garra continua escrevendo. Hela Marrom continua sem comer o pão. Oswin Brado continua agachado na gaiola, e Ilsa continua passando água pelas barras.'
      ],
      fx: [{ flag: 'n_racao_nada' }, { missao: 'n_racao', etapa: 3 }],
      op: [
        { t: 'Ir dormir', fim: true },
        { t: 'Ficar olhando a gaiola de longe', fim: true }
      ]
    }
  }
});

C.cena('n_racao_noite', {
  t: 'A Barra Mal Soldada',
  nos: {
    ini: {
      txt: [
        'Forca Alta dorme cedo, porque vela custa caro e porque quem anda à noite é anotado. Na praça, dois juramentados se revezam ao lado da gaiola: um acordado, outro cochilando de pé com a lança no ombro.',
        'Oswin percebe {voces} chegando e entende antes de qualquer palavra. Mexe dois dedos para fora das barras e aponta a terceira da esquerda, a que ele mesmo soldou mal, de propósito, doze anos atrás, quando Ferro encomendou a gaiola à forja dele.',
        'Ilsa espera no beco com uma trouxa nas costas.'
      ],
      op: [
        { t: 'Abrir o cadeado em silêncio', teste: { per: 'prestidigitacao', cd: 14 }, ok: 'aberta', falha: 'barulho', okFx: [{ flag: 'n_racao_furtivo' }] },
        { t: 'Arrancar a barra mal soldada', teste: { per: 'atletismo', cd: 14 }, ok: 'aberta', falha: 'barulho', okFx: [{ flag: 'n_racao_furtivo' }] },
        { t: 'Cuidar dos guardas primeiro', luta: { inim: [['juramentado', 1], ['bandido', 1]], ok: 'aberta_luta', fuga: 'desiste' } },
        { t: 'Voltar atrás', ir: 'desiste' }
      ]
    },
    barulho: {
      txt: 'O ferro geme alto demais. O juramentado que cochilava abre os olhos e já está com a lança apontada antes de entender o que vê. O outro toca o apito.',
      op: [{ t: 'Lutar antes que a guarnição chegue', luta: { inim: [['juramentado', 1], ['bandido', 1]], ok: 'aberta_luta', fuga: 'desiste' } }, { t: 'Fugir pelo beco antes que a guarnição chegue', ir: 'desiste' }]
    },
    aberta: {
      txt: [
        'Oswin sai da gaiola de quatro, como um bicho, e leva um tempo para lembrar como se fica de pé. Ilsa o abraça pela cintura e aguenta o peso dele.',
        '— Para o norte — diz Oswin. — Dizem que lá em cima tem uma aldeia em volta de um fogo, onde a lei de Ferro não chega. — Ele aperta a mão de {ator} com a mão inteira, quente de forja mesmo depois de uma semana de gaiola. — Não voltem aqui na sexta. Vão enforcar alguém por isso. Sempre enforcam.'
      ],
      fx: [{ flag: 'n_racao_brado_norte' }, { rep: 'ferro', v: -1 }, { rep: 'povo', v: 1 }, { missao: 'n_racao', etapa: 3 }],
      op: [
        { t: 'Ver pai e filha sumirem no escuro', fim: true },
        { t: 'Apagar as pegadas na lama atrás deles', fim: true }
      ]
    },
    aberta_luta: {
      txt: [
        'Os dois guardas ficam no chão da praça, um deles ainda mexendo a mão. A barra cede com o peso de {ator}. Oswin sai, olha para os corpos e diz uma palavra só, que pode ser uma reza ou um palavrão.',
        'Ilsa puxa o pai para o beco. Em poucos minutos, pai e filha são só pegadas na lama da estrada do norte.'
      ],
      fx: [{ flag: 'n_racao_brado_norte' }, { flag: 'n_racao_luta' }, { rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { missao: 'n_racao', etapa: 3 }],
      op: [
        { t: 'Arrastar os corpos para trás da forca', fim: true },
        { t: 'Ir embora antes que a vila acorde', fim: true }
      ]
    },
    desiste: {
      txt: 'Na escuridão, Oswin recolhe os dedos para dentro da gaiola. Não parece decepcionado. Parece alguém que já esperava.',
      op: [
        { t: 'Repensar o que fazer', cena: 'n_racao_caixa.verdade' },
        { t: 'Ir embora por hoje', fim: true }
      ]
    }
  }
});

C.cena('n_racao_sexta', {
  t: 'Sexta-feira em Forca Alta',
  nos: {
    ini: {
      txt: [
        'Sexta-feira em Forca Alta tem cheiro de quentão e de palha nova debaixo da forca. As barracas da feira abrem cedo. Mães trazem os filhos pela mão, para aprenderem. O carrasco testa a corda com um saco de areia, e a multidão aplaude quando o saco cai.'
      ],
      extra: [
        { se: { flag: 'n_racao_hela_presa' }, txt: 'Hela Marrom sobe os degraus sem ajuda. Procura alguém na multidão e não encontra: os filhos foram levados de madrugada para a Casa dos Pupilos. Ela fica olhando para o lugar onde eles estariam até o alçapão abrir.' },
        { se: { flag: 'n_racao_fenn_preso' }, txt: 'Fenn Garra sobe gritando nomes. Não pede perdão: delata. Cada nome que grita é de alguém da multidão, e cada um deles empalidece. O carrasco espera ele terminar, por educação, e depois puxa a alavanca.' },
        { se: [{ flag: 'n_racao_brado_norte' }, { flag: 'n_racao_furtivo' }], txt: 'A gaiola está vazia. No lugar de Oswin, enforcam os dois juramentados que estavam de guarda, por negligência. O mais novo tem a idade de Ilsa.' },
        { se: [{ flag: 'n_racao_brado_norte' }, { flag: 'n_racao_luta' }], txt: 'A gaiola está vazia, e os guardas da noite foram enterrados de manhã. A guarnição precisava de alguém para a corda e escolheu a vizinha de Oswin, a velha que costura sacos de carvão, por cumplicidade.' },
        { se: { flag: 'n_racao_nada' }, txt: 'Oswin Brado sobe com a placa ainda no pescoço. Ilsa está na primeira fila, de pé, sem chorar.' },
        { se: { flag: 'n_gota_queimou' }, txt: 'Antes de todos, sobem três moradores escolhidos por sorteio. A placa deles diz: PELO REGISTRO. Alguém queimou o Registro de Sangue da Paliçada, e Ferro cobra a conta de quem estiver mais perto.' },
        { se: { imp: 'ferro', v: 'morto' }, txt: 'Ninguém lê sentença. Desde que o Imperador de Ferro caiu, não há mais em nome de quem enforcar. Enforcam por costume, e o costume basta.' }
      ],
      op: [
        { t: 'Encontrar Oswin no fundo da praça', se: { flag: 'n_racao_brado_livre' }, ir: 'livre' },
        { t: 'Pensar em Oswin e Ilsa na estrada do norte', se: { flag: 'n_racao_brado_norte' }, ir: 'norte' },
        { t: 'Ficar ao lado de Ilsa até o fim', se: { flag: 'n_racao_nada' }, ir: 'morto' },
        { t: 'Voltar mais tarde, depois da feira', fim: true }
      ]
    },
    livre: {
      txt: [
        'Oswin está magro e torto, mas de pé. Ilsa não larga o braço dele. Ele entrega a {voces} uma bolsa de couro com sessenta peças de ouro. — Era o dinheiro da corda — diz. — Em Ferro, o enforcado paga a corda. Eu estava guardando.',
        'Ilsa não diz nada. Mas, quando {voces} se vira{m} para ir embora, ela segura a manga de {lider} por um instante, e solta.'
      ],
      extra: [
        { se: [{ flag: 'n_racao_hela_ouro' }, { semFlag: 'n_racao_hela_presa' }], txt: 'Mais tarde, alguém deixa um pão inteiro na porta da estalagem, embrulhado num pano. Não tem bilhete.' },
        { se: [{ flag: 'n_racao_hela_ouro' }, { flag: 'n_racao_hela_presa' }], txt: 'O ouro que {voces} deixa{m} para Hela é achado no colchão pelos juramentados e confiscado como bem de delatora. Vai pagar a corda dela.' }
      ],
      fx: [{ ouro: 60 }, { xp: 300 }, { missao: 'n_racao', fim: 'concluida' }],
      op: [
        { t: 'Despedir-se de Oswin e Ilsa', fim: true },
        { t: 'Ir embora antes do próximo enforcamento', fim: true }
      ]
    },
    norte: {
      txt: [
        'Ninguém fala em Oswin Brado na feira. Falar seria cumplicidade. Mas alguém pregou uma ferradura pequena na porta da gaiola vazia, de cabeça para cima, para guardar a sorte.',
        'Em algum lugar ao norte, um ferreiro e uma menina andam na neve em direção a um fogo que dizem que nunca apaga.'
      ],
      fx: [{ xp: 300 }, { missao: 'n_racao', fim: 'concluida' }],
      op: [
        { t: 'Tocar a ferradura pregada na gaiola', fim: true },
        { t: 'Ir embora pela estrada do sul', fim: true }
      ]
    },
    morto: {
      txt: [
        'Quando o alçapão abre, Ilsa não fecha os olhos. Depois que a multidão vai embora, ela continua ali, olhando a corda que ainda balança.',
        '— Alguém ficou — diz, sem se virar. — Já é alguma coisa. — Ela não vai para a casa da tia em Ferrumgard. Vai para algum lugar onde não conheçam o nome Brado.'
      ],
      fx: [{ flag: 'n_racao_brado_morto' }],
      op: [
        { t: 'Dar a Ilsa dinheiro para a estrada (30 po)', se: { ouro: 30 }, fx: [{ ouro: -30 }, { rep: 'povo', v: 1 }], ir: 'morto_fim' },
        { t: 'Deixá-la ir', ir: 'morto_fim' },
        { t: 'Dizer a Ilsa quem escolheu o nome do pai dela', ir: 'morto_fim' }
      ]
    },
    morto_fim: {
      txt: 'Ilsa vai embora pela estrada do sul com a ferradura de brinquedo no bolso. Na feira, já estão desmontando as barracas. Na próxima sexta, montam de novo.',
      fx: [{ xp: 150 }, { missao: 'n_racao', fim: 'concluida' }],
      op: [
        { t: 'Ir embora em silêncio', fim: true },
        { t: 'Cuspir ao pé da forca antes de ir', fim: true }
      ]
    }
  }
});

/* =====================================================================
   O TRIBUNAL DE BRASA (n_tribunal) — julgamento, Ferrumgard
   ===================================================================== */
C.cena('n_tribunal_cela', {
  t: 'A Voz que Ninguém Quis',
  nos: {
    ini: {
      txt: [
        'No quadro da praça de Ferrumgard, entre listas de enforcados e ofertas de recompensa, um aviso com o selo do Tribunal de Brasa: PROCURA-SE VOZ para o sargento Ulric Maer, acusado de Juramento Quebrado. Sessão em três dias. A lei exige que todo acusado tenha uma Voz. Nenhum advogado de Ferrumgard aceitou.',
        'O Tribunal de Brasa é um salão escavado na montanha, com uma bigorna no centro que nunca esfria: a Bigorna da Verdade. Embaixo dele ficam as celas. O carcereiro cobra cinco peças de ouro pela visita, porque nada em Ferrumgard é de graça, nem a justiça.'
      ],
      op: [
        { t: 'Pagar o carcereiro e descer (5 po)', se: { ouro: 5 }, fx: [{ ouro: -5 }], ir: 'ulric' },
        { t: 'Convencer o carcereiro de que a Lei exige a visita', teste: { per: 'persuasao', cd: 12 }, ok: 'ulric', falha: 'recusa' },
        { t: '[Soldado de Durnhal] Mostrar a patente ao carcereiro', se: { antecedente: 'soldado' }, ir: 'ulric' },
        { t: 'Não se meter com o Tribunal', fim: true }
      ]
    },
    recusa: {
      txt: 'O carcereiro cita três artigos do Código de Brasa de memória, todos sobre o direito dele de cobrar. Ganhou a discussão. Ganha sempre.',
      op: [
        { t: 'Pagar os cinco de ouro', se: { ouro: 5 }, fx: [{ ouro: -5 }], ir: 'ulric' },
        { t: 'Voltar outro dia', fim: true },
        { t: 'Ameaçar o carcereiro com a própria Lei', teste: { per: 'intimidacao', cd: 14 }, ok: 'ulric', falha: 'recusa', falhaFx: [{ rep: 'ferro', v: -1 }] }
      ]
    },
    ulric: {
      txt: [
        'Ulric Maer tem uns cinquenta anos, cabelo raspado e grisalho, mãos grandes paradas sobre os joelhos. O Juramento de Ferro no peito dele está em carne viva, vermelho e úmido nas bordas.',
        '— Recebi a ordem de enforcar o menino Pim, onze anos, por um pão — diz ele, sem levantar a cabeça. — Eu disse não. Outro sargento enforcou na manhã seguinte, e eu fui preso por ter dito não. O Juramento manda obedecer. Eu quebrei.',
        '— Quando eu puser a mão na Bigorna, a marca vai sangrar, e eles vão me pendurar. É justo. Não preciso de Voz.'
      ],
      extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'Ulric toca a marca com dois dedos. — Dizem que o Imperador morreu e que as marcas pararam de arder. A minha arde. Talvez seja só a vergonha.' }],
      op: [
        { t: 'Examinar a marca no peito dele', se: { semFlag: 'n_tribunal_marca_vista' }, fx: [{ flag: 'n_tribunal_marca_vista' }], teste: { per: 'medicina', cd: 13 }, ok: 'marca_ok', falha: 'marca_falha' },
        { t: 'Perguntar quem deu a ordem', ir: 'ordem' },
        { t: 'Oferecer-se como Voz dele', ir: 'oferta' }
      ]
    },
    marca_ok: {
      txt: [
        'A marca é antiga, mas as feridas nas bordas são novas: cortes finos, retos, feitos com lâmina de barbeiro, um ao lado do outro. Alguém tem aberto a marca de Ulric toda noite para que ela sangre na Bigorna.',
        '— A Inquisidora vem rezar comigo — diz Ulric, devagar, como quem só agora escuta o que está dizendo. — Toda noite. Eu durmo depois da reza. Durmo pesado.'
      ],
      fx: [{ flag: 'n_tribunal_marca' }],
      op: [{ t: 'Continuar a conversa', ir: 'ulric' }, { t: 'Dizer a Ulric que ele não vai mais dormir sozinho com ela', ir: 'ulric' }]
    },
    marca_falha: {
      txt: 'É uma marca de brasa velha, inflamada, feia. Não diz nada a {ator} que Ulric já não tenha dito.',
      op: [{ t: 'Continuar a conversa', ir: 'ulric' }, { t: 'Pedir desculpas pelo exame', ir: 'ulric' }]
    },
    ordem: {
      txt: [
        '— A Inquisidora Hesper Vonn. Na rua, de boca, na frente do pelotão. — Ulric dá de ombros. — Ordem de inquisidor é ordem.',
        'Mas o Juramento que ele carrega no peito não fala em inquisidores. Fala em obedecer à Lei. Em Ferrumgard, isso é uma diferença de uma palavra, e às vezes uma palavra é o tamanho de uma corda.'
      ],
      op: [{ t: 'Continuar a conversa', ir: 'ulric' }, { t: 'Repetir em voz alta: obedecer à Lei', ir: 'ulric' }]
    },
    oferta: {
      txt: '— Não quero Voz — repete Ulric. — Quero que acabe.',
      op: [
        { t: 'Dizer que o menino merecia alguém que dissesse não, e ele também merece', teste: { per: 'persuasao', cd: 12 }, ok: 'aceito', falha: 'teimoso' },
        { t: 'Lembrar que a Lei exige uma Voz, queira ele ou não', ir: 'aceito' }
      ]
    },
    teimoso: {
      txt: 'Ulric vira o rosto para a parede. Mas não diz não de novo, e em Ferrumgard o silêncio de um acusado vale como consentimento: está escrito no Código.',
      op: [
        { t: 'Aceitar o silêncio como resposta', ir: 'aceito' },
        { t: 'Dizer a Ulric que ele pode xingar depois', ir: 'aceito' }
      ]
    },
    aceito: {
      txt: [
        'O carcereiro registra {grupo} como Voz do acusado e cobra o selo do registro do próprio Tribunal, que paga a si mesmo com o dinheiro do preso.',
        'Três dias. Os homens do antigo pelotão de Ulric bebem na Bigorna Fria. A mãe do menino Pim mora na Escadaria Baixa. E o Arquivo de Sentenças guarda o Código de Brasa inteiro, inclusive as páginas que ninguém lê.'
      ],
      fx: [{ missao: 'n_tribunal', etapa: 0 }, { missao: 'n_tribunal', etapa: 1 }],
      op: [
        { t: 'Começar pelo Arquivo de Sentenças', fim: true },
        { t: 'Deixar Ulric descansar e sair', fim: true }
      ]
    }
  }
});

C.cena('n_tribunal_provas', {
  t: 'Três Dias para a Bigorna',
  nos: {
    ini: {
      txt: 'Ferrumgard é uma cidade onde todo mundo sabe alguma coisa e ninguém diz nada de graça. A sessão do Tribunal de Brasa é em três dias.',
      op: [
        { t: 'Começar pela Bigorna Fria', ir: 'meio' },
        { t: 'Começar pela Escadaria Baixa', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'Quanto mais prova, menor a chance de a Bigorna decidir sozinha.',
      op: [
        { t: 'Procurar o pelotão de Ulric na Bigorna Fria', se: { semFlag: 'n_tribunal_cabo_tentou' }, ir: 'cabo' },
        { t: 'Subir a Escadaria Baixa atrás da mãe do menino', se: { semFlag: 'n_tribunal_mae_vista' }, ir: 'mae' },
        { t: 'Pesquisar o Código de Brasa no Arquivo de Sentenças', se: { semFlag: 'n_tribunal_arq_tentou' }, ir: 'arquivo' },
        { t: 'Ir à sessão do Tribunal', fx: [{ missao: 'n_tribunal', etapa: 2 }], cena: 'n_tribunal_sessao' },
        { t: 'Voltar outro dia', fim: true }
      ]
    },
    cabo: {
      txt: [
        'Na Bigorna Fria, seis soldados do antigo pelotão de Ulric bebem calados numa mesa do fundo. Quando ouvem o nome do sargento, cinco olham para o copo. O sexto, o cabo Jessen, olha para {voces}.',
        '— Eu estava lá — diz ele. — Mas quem depõe contra uma inquisidora acaba nas minas.'
      ],
      op: [
        { t: 'Convencê-lo de que Ulric faria o mesmo por ele', teste: { per: 'persuasao', cd: 14 }, ok: 'cabo_ok', falha: 'cabo_falha' },
        { t: 'Ameaçá-lo com o que acontece a quem deixa o sargento morrer', teste: { per: 'intimidacao', cd: 14 }, ok: 'cabo_ok', falha: 'cabo_falha' },
        { t: '[Soldado de Durnhal] Falar com ele como um soldado fala com outro', se: { antecedente: 'soldado' }, ir: 'cabo_ok' },
        { t: 'Pagar a dívida de jogo que o prende ao taberneiro (40 po)', se: { ouro: 40 }, fx: [{ ouro: -40 }], ir: 'cabo_ok' }
      ]
    },
    cabo_ok: {
      txt: 'Jessen enxuga a boca. — A ordem foi de boca, na rua. Sem papel, sem juiz, sem selo. A Inquisidora apontou o menino e disse "esse". Eu juro isso diante da Bigorna. Se ela me queimar, queimou.',
      fx: [{ flag: 'n_tribunal_cabo' }, { flag: 'n_tribunal_cabo_tentou' }],
      op: [
        { t: 'Apertar a mão do cabo', ir: 'meio' },
        { t: 'Pagar a próxima bebida dele (2 po)', fx: [{ ouro: -2 }], ir: 'meio' }
      ]
    },
    cabo_falha: {
      txt: 'Jessen se levanta, paga a conta e sai sem olhar para trás. Os outros cinco continuam olhando para os copos. Ninguém ali vai depor.',
      fx: [{ flag: 'n_tribunal_cabo_tentou' }],
      op: [
        { t: 'Deixar o cabo ir', ir: 'meio' },
        { t: 'Jogar uma moeda no copo dele, por desprezo', ir: 'meio' }
      ]
    },
    mae: {
      txt: [
        'Gerda Lume mora num corredor da Escadaria Baixa onde a luz do dia chega às duas da tarde e vai embora às três. Ela abre a porta com um pano molhado na mão e não convida ninguém a entrar.',
        '— O sargento disse não — fala, antes que {voces} termine{m} de explicar. — Foi o único. Eu vi. — Ela aperta o pano até a água escorrer. — Se eu depuser, vão dizer que eu criei um ladrão. Mãe de ladrão perde o cartão de ração por criação negligente. Eu tenho mais dois em casa.'
      ],
      fx: [{ flag: 'n_tribunal_mae_vista' }],
      op: [
        { t: 'Pedir que ela deponha assim mesmo', ir: 'mae_sim' },
        { t: 'Prometer sustentar os filhos dela enquanto durar a punição (30 po)', se: { ouro: 30 }, fx: [{ ouro: -30 }, { rep: 'povo', v: 1 }, { flag: 'n_tribunal_mae_paga' }], ir: 'mae_sim' },
        { t: 'Não pedir nada a ela', ir: 'mae_nao' }
      ]
    },
    mae_sim: {
      txt: 'Gerda pensa muito tempo. Depois dobra o pano molhado e pendura na porta. — Eu vou. O Pim tinha onze anos. Alguém tem de dizer isso em voz alta, num lugar onde fique escrito.',
      fx: [{ flag: 'n_tribunal_mae' }],
      op: [
        { t: 'Agradecer a Gerda', ir: 'meio' },
        { t: 'Prometer que o nome do Pim vai ficar escrito', ir: 'meio' }
      ]
    },
    mae_nao: {
      txt: 'Gerda fecha a porta devagar. Pela fresta, antes de fechar, {voces} enxerga{m} dois pares de olhos pequenos, muito quietos.',
      op: [
        { t: 'Descer a Escadaria Baixa', ir: 'meio' },
        { t: 'Deixar uma moeda na soleira (1 po)', fx: [{ ouro: -1 }], ir: 'meio' }
      ]
    },
    arquivo: {
      txt: [
        'O Arquivo de Sentenças ocupa sete andares escavados na montanha. Cada sentença de Ferro desde a fundação do império está lá, em pergaminho, em placas de cobre ou em pedra. O arquivista é um velho de dedos manchados de tinta que trata os livros melhor do que trata as pessoas.',
        'O Código de Brasa tem onze mil artigos. Achar o certo antes da sessão é outro julgamento.'
      ],
      op: [
        { t: 'Procurar artigos sobre a forca de menores', fx: [{ flag: 'n_tribunal_arq_tentou' }], teste: { per: 'historia', cd: 14 }, ok: 'codigo', falha: 'arq_falha' },
        { t: '[Erudito dos Espelhos] Seguir o índice cruzado que os eruditos usam', se: { antecedente: 'erudito' }, fx: [{ flag: 'n_tribunal_arq_tentou' }], ir: 'codigo' },
        { t: 'Pedir ajuda ao arquivista', ir: 'arq_falha' }
      ]
    },
    arq_falha: {
      txt: 'Três horas e nada. O arquivista, que observava de longe, se aproxima. — Por cinquenta peças eu encontro em dez minutos. A Lei é de todos. A pressa é cobrada à parte.',
      op: [
        { t: 'Pagar o arquivista (50 po)', se: { ouro: 50 }, fx: [{ ouro: -50 }], ir: 'codigo' },
        { t: 'Desistir do Arquivo', ir: 'meio' },
        { t: 'Procurar sozinho até a vela acabar', teste: { per: 'investigacao', cd: 16 }, ok: 'codigo', falha: 'meio' }
      ]
    },
    codigo: {
      txt: [
        'Artigo 4.117, numa placa de cobre esverdeada pelo tempo: "Nenhum menor de doze verões sobe à forca sem sentença lavrada por juiz e lida em voz alta. Quem executar sem sentença responde como assassino diante da Lei."',
        'O artigo nunca foi revogado. Ninguém o cita há sessenta anos, porque ninguém precisou: os juízes sempre assinaram as sentenças. Até a semana passada, quando uma inquisidora apontou um menino na rua e disse "esse".'
      ],
      fx: [{ flag: 'n_tribunal_codigo' }],
      op: [
        { t: 'Copiar o artigo à mão', ir: 'meio' },
        { t: 'Pedir ao arquivista um traslado selado (5 po)', fx: [{ ouro: -5 }], ir: 'meio' }
      ]
    }
  }
});

C.cena('n_tribunal_sessao', {
  t: 'A Bigorna da Verdade',
  nos: {
    ini: {
      txt: [
        'O salão do Tribunal de Brasa está cheio. Ferrumgard gosta de julgamento como Forca Alta gosta de execução. No centro, sobre um pedestal de basalto, a Bigorna da Verdade brilha vermelha: dizem que ela queima a mão de quem jurou em falso e esfria para quem cumpriu.',
        'A juíza Ottilia Ferrante tem as duas mãos cobertas de cicatrizes antigas de queimadura. Ao lado dela, de luvas brancas, a Inquisidora Hesper Vonn espera de pé, sem pressa.',
        '— O sargento recebeu uma ordem e não cumpriu — diz Hesper. — O Juramento obriga a obedecer. Ele não obedeceu. A Bigorna dirá o resto. A Voz do acusado pode falar.'
      ],
      extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'Quem chega perto da Bigorna percebe: ela está fria. Desde que o Imperador de Ferro caiu, não aquece mais. O Tribunal mandou acender carvão embaixo do pedestal, para manter as aparências.' }],
      op: [
        { t: 'Levantar-se para falar', ir: 'meio' },
        { t: 'Olhar para Ulric antes de começar', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'A juíza Ferrante faz sinal para que a Voz continue. Hesper não se mexe.',
      op: [
        { t: 'Chamar o cabo Jessen para depor', se: [{ flag: 'n_tribunal_cabo' }, { semFlag: 'n_tribunal_u_cabo' }], ir: 'cabo' },
        { t: 'Chamar Gerda Lume para depor', se: [{ flag: 'n_tribunal_mae' }, { semFlag: 'n_tribunal_u_mae' }], ir: 'mae' },
        { t: 'Ler em voz alta o artigo 4.117 do Código de Brasa', se: [{ flag: 'n_tribunal_codigo' }, { semFlag: 'n_tribunal_u_codigo' }], ir: 'codigo' },
        { t: 'Pedir que um físico examine a marca antes da Bigorna', se: [{ flag: 'n_tribunal_marca' }, { semFlag: 'n_tribunal_u_marca' }], ir: 'marca' },
        { t: 'Falar ao Tribunal sem prova nenhuma, só com a verdade', se: { semFlag: 'n_tribunal_u_discurso' }, fx: [{ flag: 'n_tribunal_u_discurso' }], teste: { per: 'persuasao', cd: 16 }, ok: 'discurso_ok', falha: 'discurso_falha' },
        { t: 'Encerrar a defesa e pedir o veredito', ir: 'bigorna' },
        { t: 'Pedir um recesso à juíza', descanso: 'curto' }
      ]
    },
    cabo: {
      txt: 'Jessen depõe com a voz falhando e a mão espalmada sobre o próprio peito marcado. A ordem foi de boca, sem papel, sem juiz. Hesper não o interrompe. Só anota o nome dele num caderninho de capa preta, devagar, para que ele veja.',
      fx: [{ flag: 'n_tribunal_u_cabo' }, { soma: 'n_tribunal_peso', v: 1 }],
      op: [
        { t: 'Agradecer ao cabo diante de todos', ir: 'meio' },
        { t: 'Encarar Hesper enquanto ela escreve', ir: 'meio' }
      ]
    },
    mae: {
      txt: [
        'Gerda Lume diz o nome do filho e a idade dele. Diz que o sargento Ulric se pôs entre o menino e a corda, e que foi o único. A plateia fica em silêncio por um instante.',
        'Hesper pede a palavra. — Que conste: a mãe confessa ter criado um ladrão. — A juíza Ferrante, sem levantar os olhos, manda suspender o cartão de ração de Gerda Lume por criação negligente. A Lei não tem metade.'
      ],
      extra: [{ se: { flag: 'n_tribunal_mae_paga' }, txt: 'Gerda procura {voces} com os olhos e faz um sinal mínimo com a cabeça. Os filhos dela vão comer, pelo menos por um tempo. Ela sabia o preço e pagou.' }],
      fx: [{ flag: 'n_tribunal_u_mae' }, { soma: 'n_tribunal_peso', v: 1 }],
      op: [
        { t: 'Protestar contra a punição de Gerda', fx: [{ rep: 'ferro', v: -1 }], ir: 'meio' },
        { t: 'Engolir o protesto e seguir', ir: 'meio' }
      ]
    },
    codigo: {
      txt: [
        'O artigo 4.117 ecoa no salão de pedra. A juíza Ferrante pede a placa de cobre, lê com os próprios olhos e fica muito tempo calada.',
        '— Se a ordem foi dada sem sentença — diz, por fim —, então quem a cumpriu é que responde como assassino. E quem a recusou obedeceu à Lei. — Hesper sorri pela primeira vez. Não é um sorriso bom.'
      ],
      fx: [{ flag: 'n_tribunal_u_codigo' }, { soma: 'n_tribunal_peso', v: 2 }],
      op: [
        { t: 'Deixar o artigo ecoar no salão', ir: 'meio' },
        { t: 'Repetir a última frase do artigo, mais alto', ir: 'meio' }
      ]
    },
    marca: {
      txt: [
        'O físico do Tribunal, um homem assustado de avental de couro, examina o peito de Ulric diante de todos. Encontra os cortes finos e retos nas bordas da marca. Fala baixo, mas o salão inteiro escuta: — Lâmina de barbeiro. Recentes. Muitos.',
        'A plateia se vira para Hesper. A Inquisidora tira as luvas brancas, uma de cada vez, e as dobra no colo. As mãos dela estão limpas. Limpas demais.'
      ],
      fx: [{ flag: 'n_tribunal_u_marca' }, { soma: 'n_tribunal_peso', v: 2 }],
      op: [
        { t: 'Apontar para as luvas de Hesper', ir: 'meio' },
        { t: 'Deixar a plateia tirar as próprias conclusões', ir: 'meio' }
      ]
    },
    discurso_ok: {
      txt: 'As palavras de {ator} não são bonitas, mas são de alguém que acredita no que diz, e isso é raro num salão onde todo mundo recita. Alguns na plateia baixam a cabeça. Um velho no fundo diz "é verdade" em voz alta e é retirado pelos guardas.',
      fx: [{ soma: 'n_tribunal_peso', v: 1 }],
      op: [
        { t: 'Parar enquanto está ganhando', ir: 'meio' },
        { t: 'Pedir que tragam o velho de volta', ir: 'meio' }
      ]
    },
    discurso_falha: {
      txt: 'Hesper espera {ator} terminar e responde com uma frase só: — Sentimento não é artigo do Código. — A plateia ri. A juíza não.',
      op: [
        { t: 'Responder que a Lei também foi escrita por gente', ir: 'meio' },
        { t: 'Engolir o riso da plateia', ir: 'meio' }
      ]
    },
    bigorna: {
      txt: [
        'A juíza Ferrante manda trazer o acusado à Bigorna. Ulric põe a mão sobre o ferro vermelho e não a tira.',
        'Antes do cheiro de carne, antes de qualquer veredito, Hesper Vonn se levanta. — Se a Voz confia tanto na inocência do sargento, que prove pelo velho costume. Prova da Bigorna: meus campeões contra os da Voz. A Lei protege quem vence.'
      ],
      op: [
        { t: 'Aceitar a Prova da Bigorna e lutar por Ulric', luta: { inim: [['inquisidor', 1], ['juramentado', 1]], ok: 'absolve_luta', derrota: 'condena', titulo: 'Prova da Bigorna' } },
        { t: 'Recusar a luta e exigir o veredito da juíza', se: { cont: ['n_tribunal_peso', '>=', 3] }, ir: 'absolve' },
        { t: 'Recusar a luta e exigir o veredito da juíza', se: { cont: ['n_tribunal_peso', '<', 3] }, ir: 'condena' }
      ]
    },
    absolve: {
      txt: [
        'A juíza Ferrante ergue a mão cheia de cicatrizes. — O Juramento obriga a obedecer à Lei. A ordem estava fora da Lei. O acusado obedeceu ao recusar. — Ela manda tirar a mão de Ulric da Bigorna. A palma está vermelha, mas não queimou.',
        'Hesper Vonn não discute. Calça as luvas de novo e sai antes de todos. Na porta, para e olha para {voces}. — A Voz ensinou a um soldado de Ferro que ele pode escolher. Isso vai custar mais vidas do que um menino.'
      ],
      extra: [{ se: { flag: 'n_tribunal_u_marca' }, txt: 'Dois oficiais da Inquisição seguem Hesper até a saída. Ninguém diz que ela está presa. Ninguém diz que não está.' }],
      fx: [{ flag: 'n_tribunal_absolvido' }, { missao: 'n_tribunal', etapa: 3 }],
      op: [{ t: 'Sair do salão', cena: 'n_tribunal_saida' }, { t: 'Olhar para Hesper até ela sumir', cena: 'n_tribunal_saida' }]
    },
    absolve_luta: {
      txt: [
        'O campeão inquisidor cai de joelhos aos pés da Bigorna, e o sangue dele chia ao pingar no ferro quente. A plateia, que veio ver um enforcamento, aplaude o que for.',
        'A juíza Ferrante não gosta do velho costume, mas a Lei é a Lei. Ulric Maer está livre. Hesper sai antes do fim dos aplausos, sem luvas, com as mãos cerradas.'
      ],
      fx: [{ flag: 'n_tribunal_absolvido' }, { missao: 'n_tribunal', etapa: 3 }],
      op: [{ t: 'Sair do salão', cena: 'n_tribunal_saida' }, { t: 'Erguer o braço de Ulric para a plateia', cena: 'n_tribunal_saida' }]
    },
    condena: {
      txt: [
        'A juíza Ferrante olha para as próprias mãos por muito tempo. — A Voz não provou que a ordem estava fora da Lei. O acusado será enforcado amanhã ao amanhecer, na avenida das cem forcas.',
        'Ulric tira a mão da Bigorna. A palma está queimada até o osso. Ele não fez nenhum som.'
      ],
      fx: [{ flag: 'n_tribunal_condenado' }, { missao: 'n_tribunal', etapa: 3 }],
      op: [{ t: 'Sair do salão', cena: 'n_tribunal_saida' }, { t: 'Segurar a mão queimada de Ulric', cena: 'n_tribunal_saida' }]
    }
  }
});

C.cena('n_tribunal_saida', {
  t: 'Depois do Veredito',
  nos: {
    ini: {
      txt: 'Do lado de fora do Tribunal de Brasa, Ferrumgard continua como sempre: cem forcas na avenida, cada uma com uma placa.',
      op: [
        { t: 'Encontrar Ulric na escadaria do Tribunal', se: { flag: 'n_tribunal_absolvido' }, ir: 'livre' },
        { t: 'Visitar Ulric na última noite', se: { flag: 'n_tribunal_condenado' }, ir: 'ultima' },
        { t: 'Voltar mais tarde', fim: true }
      ]
    },
    livre: {
      txt: [
        'Ulric desce a escadaria com a mão enfaixada e o passo de quem não sabe para onde ir. Ninguém nunca o ensinou a ser livre.',
        '— Meu antigo pelotão guarda as Minas de Durn agora. — Ele tira do pescoço uma placa de sargento gasta e põe na mão de {lider}. — Quem mostrar isso, eles escutam. Eu não vou precisar mais.',
        'No fim da avenida, perto da Porta de Bronze, dois juramentados esperam encostados no muro, olhando para {voces}. Hesper Vonn não perde. Ela adia.'
      ],
      fx: [{ item: 'n_insignia_ulric' }],
      op: [
        { t: 'Sair pela Porta de Bronze e encarar os juramentados', luta: { inim: [['juramentado', 2]], ok: 'fim_livre', fuga: 'fim_livre', titulo: 'Os Homens da Inquisidora' } },
        { t: 'Sair pelos túneis de serviço das forjas', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'fim_livre', falha: 'tuneis' }
      ]
    },
    tuneis: {
      txt: 'Os túneis das forjas são quentes como um forno e cheios de gente que não devia estar ali. Os juramentados encontram {voces} na saída, mais cansados e mais irritados.',
      op: [{ t: 'Lutar', luta: { inim: [['juramentado', 2]], ok: 'fim_livre', fuga: 'fim_livre' } }, { t: 'Correr de volta para dentro dos túneis', teste: { per: 'atletismo', cd: 14 }, ok: 'fim_livre', falha: 'fim_livre', falhaFx: [{ dano: '2d8', t: 'cort', em: 'ator' }] }]
    },
    fim_livre: {
      txt: [
        'Lá fora, o vento da montanha cheira a carvão e neve. Ulric Maer foi embora sem dizer para onde.',
        'Semanas depois, chega a {voces} uma notícia pelos rumores de estrada: um sargento de Ferro sem pelotão anda pelas aldeias de Durnhal ensinando crianças a ler o Código de Brasa. Começa sempre pelo artigo 4.117.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { xp: 500 }, { ouro: 120 }, { missao: 'n_tribunal', fim: 'concluida' }],
      op: [
        { t: 'Ir embora de Ferrumgard', fim: true },
        { t: 'Passar pela avenida das cem forcas uma última vez', fim: true }
      ]
    },
    ultima: {
      txt: [
        'O carcereiro cobra de novo. Ulric está sentado no mesmo lugar, a mão queimada enrolada num trapo.',
        '— Alguém tentou — diz ele. — Pelo menino, ninguém tentou. Amanhã, quando eu subir, olhem para mim. Só isso. Não quero morrer olhando para gente que não me conhece.'
      ],
      op: [
        { t: 'Prometer que vão olhar', ir: 'promessa' },
        { t: 'Tirá-lo da cela nesta noite', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'fuga', falha: 'fuga_falha' }
      ]
    },
    promessa: {
      txt: [
        'Ao amanhecer, na avenida das cem forcas, Ulric Maer sobe os degraus com a placa do crime no pescoço: JURAMENTO QUEBRADO. Procura {voces} na multidão e encontra. Não desvia o olhar até o fim.',
        'Na placa de madeira pregada na forca dele, algum soldado anônimo raspou a palavra QUEBRADO com a ponta de uma faca durante a noite seguinte. A Inquisição troca a placa. Alguém raspa de novo.'
      ],
      fx: [{ flag: 'n_tribunal_enforcado' }, { rep: 'povo', v: 1 }, { xp: 300 }, { missao: 'n_tribunal', fim: 'concluida' }],
      op: [
        { t: 'Raspar a placa na noite seguinte', fx: [{ rep: 'ferro', v: -1 }], fim: true },
        { t: 'Ir embora antes que troquem a placa', fim: true }
      ]
    },
    fuga: {
      txt: [
        'A cela se abre. O corredor está vazio. Ulric olha para a porta aberta como se fosse um poço.',
        '— Se eu fugir — diz —, aí sim eu quebro o Juramento. Fugir da sentença é o único crime que eu ainda não cometi.'
      ],
      op: [
        { t: 'Arrastá-lo para fora mesmo assim', ir: 'arrastado' },
        { t: 'Respeitar a escolha dele e ir embora', ir: 'promessa' }
      ]
    },
    fuga_falha: {
      txt: 'Uma patrulha da Inquisição faz a ronda mais cedo naquela noite. Não é coincidência: Hesper esperava isso. {Voces} precisa{m} sair de Ferrumgard às pressas, com a guarda nos calcanhares.',
      fx: [{ rep: 'ferro', v: -1 }, { dano: '2d8', t: 'cort', em: 'aleatorio' }],
      op: [{ t: 'Voltar à cidade ao amanhecer, para cumprir o que ele pediu', ir: 'promessa' }, { t: 'Esconder-se nas forjas até o amanhecer', ir: 'promessa' }]
    },
    arrastado: {
      txt: [
        'Ulric não luta. Deixa-se levar como um saco, pelos túneis das forjas, até a neve do lado de fora. Lá, senta numa pedra e fica olhando para a cidade.',
        'Quando {voces} olha{m} para trás de novo, ele não está mais lá. Deixou na pedra a placa de sargento. Ninguém sabe se ele voltou para se entregar ou se foi embora para sempre.'
      ],
      fx: [{ flag: 'n_tribunal_fugido' }, { item: 'n_insignia_ulric' }, { rep: 'ferro', v: -2 }, { xp: 400 }, { missao: 'n_tribunal', fim: 'concluida' }],
      op: [
        { t: 'Guardar a placa de sargento', fim: true },
        { t: 'Deixar uma pedra sobre a outra, como marco', fim: true }
      ]
    }
  }
});

/* =====================================================================
   O TURNO QUE NÃO ACABA (n_minas) — cerco, Minas de Durn
   ===================================================================== */
C.cena('n_minas_cerco', {
  t: 'A Boca da Mina',
  nos: {
    ini: {
      txt: [
        'Na boca das Minas de Durn, soldados de Ferro empilham barris de piche ao lado dos trilhos. Um ferreiro de campanha martela grades novas. Lá de baixo, do fundo da montanha, sobe um som abafado e regular: picaretas. Os mortos que trabalham nas galerias não sabem que há um cerco.',
        'O capitão Brennick Holt é um homem baixo, quadrado, de barba aparada a régua. — Trinta e um condenados tomaram a Galeria Funda ontem. Estão com o capataz Dunmore lá embaixo. Ao amanhecer eu encho a galeria de fumaça de piche e acendo.',
        '— Os mortos lá dentro não se importam. Os vivos também vão parar de se importar. Duzentas peças a quem me trouxer o capataz vivo antes do amanhecer. Os condenados, tanto faz.'
      ],
      extra: [{ se: { item: 'n_insignia_ulric' }, txt: 'Entre os guardas da boca da mina, {voces} reconhece{m} o brasão gasto do antigo pelotão de Ulric Maer.' }],
      op: [
        { t: 'Aceitar o contrato de Holt', fx: [{ missao: 'n_minas', etapa: 0 }, { missao: 'n_minas', etapa: 1 }, { flag: 'n_minas_contrato' }], ir: 'descer' },
        { t: 'Descer sem contrato, para ouvir os condenados', fx: [{ missao: 'n_minas', etapa: 0 }, { missao: 'n_minas', etapa: 1 }], ir: 'sem_contrato' },
        { t: '[Insígnia de Ulric] Mostrar a placa aos homens do pelotão', se: { item: 'n_insignia_ulric' }, fx: [{ missao: 'n_minas', etapa: 0 }, { missao: 'n_minas', etapa: 1 }, { flag: 'n_minas_pelotao' }], ir: 'pelotao' },
        { t: 'Ir embora', fim: true }
      ]
    },
    sem_contrato: {
      txt: 'Holt dá de ombros. — Desce quem quiser. Mas quem está lá embaixo ao amanhecer queima como condenado, com contrato ou sem. — Ele risca alguma coisa num papel. Pode ser o nome de {voces}.',
      op: [
        { t: 'Descer sem responder', ir: 'descer' },
        { t: 'Pedir a Holt que escreva o nome direito', ir: 'descer' }
      ]
    },
    pelotao: {
      txt: [
        'O cabo da guarda pega a placa como quem pega uma coisa santa. — O sargento está vivo? — Não espera resposta. Chama {voces} para longe de Holt e mostra um respiro antigo atrás das pilhas de escória, que desce direto até a Galeria Funda sem passar pelos mortos.',
        '— Ao amanhecer, quando ele mandar acender, a gente vai demorar para achar o fogo — diz o cabo. — Um pouco. Não muito.'
      ],
      fx: [{ flag: 'n_minas_demora' }],
      op: [
        { t: 'Agradecer ao cabo', ir: 'barricada' },
        { t: 'Prometer contar a Ulric que eles lembram', ir: 'barricada' }
      ]
    },
    descer: {
      txt: [
        'A descida é longa. Nas galerias de cima, os mortos trabalham acorrentados uns aos outros, magros como cabides, batendo picareta na rocha num ritmo que nunca muda. Alguns não têm mais mãos e batem com os cotos. Quando a luz da lanterna passa por eles, viram a cabeça devagar, todos ao mesmo tempo.',
        'Para chegar à Galeria Funda, é preciso passar entre eles.'
      ],
      op: [
        { t: 'Passar entre os mortos sem quebrar o ritmo deles', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'barricada', falha: 'mortos' },
        { t: '[Coveiro de Brumafunda] Andar no compasso das picaretas, como se deve andar entre os mortos', se: { antecedente: 'coveiro' }, ir: 'barricada' },
        { t: 'Abrir caminho entre os mortos à força', ir: 'mortos' }
      ]
    },
    mortos: {
      txt: 'Um passo fora do compasso, e o ritmo para. No silêncio, os mortos largam as picaretas e esticam as correntes na direção de {voces}.',
      op: [{ t: 'Abrir caminho à força', luta: { inim: [['inquieto', 5], ['carnical', 2]], ok: 'barricada' } }, { t: 'Recuar e tentar passar em silêncio de novo', teste: { per: 'furtividade', cd: 16, quem: 'grupo' }, ok: 'barricada', falha: 'barricada', falhaFx: [{ dano: '2d6', t: 'cont', em: 'ator' }] }]
    },
    barricada: {
      txt: [
        'A Galeria Funda é fechada por uma barricada de vagonetes virados, vigas e corpos de mortos que pararam de trabalhar. Por uma fresta, a ponta de uma besta acompanha {voces}.',
        '— Mais um passo e eu atiro — diz uma voz de mulher, rouca de pó. — Ou digam o que querem. Não temos muito tempo para conversa, e quem está aí fora também não.'
      ],
      op: [{ t: 'Pedir para entrar e conversar', cena: 'n_minas_galeria' }, { t: 'Erguer as mãos e entrar sem armas na frente', cena: 'n_minas_galeria' }]
    }
  }
});

C.cena('n_minas_galeria', {
  t: 'A Galeria Funda',
  nos: {
    ini: {
      txt: [
        'Atrás da barricada há trinta e um condenados, cobertos de pó cinza até parecerem estátuas. A líder é Edda Corrente, uma pedreira de quarenta anos com a marca do Juramento no peito e outra no rosto: PÃO SEM SELO. Ao lado dela, um rapaz de quinze anos segura uma picareta como se fosse uma lança.',
        'Amarrado a um pilar está o capataz Dunmore, com um olho fechado de tanto apanhar. No cinto dele ainda pende o chicote com que fazia a produção do dia.',
        '— Queremos sair — diz Edda. — Vivos. Todos. Não é pedir muito, a não ser em Durnhal.'
      ],
      extra: [
        { se: { nao: { imp: 'ferro', v: 'morto' } }, txt: '— Holt mente quando fala — continua Edda. — Mas aqui é Durnhal. Se ele jurar pelo Juramento, a jura prende, nem ele consegue quebrar. É a única coisa boa que essa terra tem.' },
        { se: { imp: 'ferro', v: 'morto' }, txt: '— Dizem que o Imperador caiu — continua Edda. — Se caiu, jura de Ferro não prende mais ninguém. Holt pode jurar o que quiser e nos enforcar depois.' }
      ],
      op: [
        { t: 'Dizer quem mandou e por quê', ir: 'meio' },
        { t: 'Olhar Dunmore nos olhos', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'Pelas contas de Edda, faltam umas seis horas para o amanhecer.',
      op: [
        { t: 'Ouvir o velho Tomas falar do poço antigo', ir: 'tomas' },
        { t: 'Perguntar o que vão fazer com Dunmore', se: [{ semFlag: 'n_minas_dunmore_morto' }, { semFlag: 'n_minas_dunmore_vivo' }], ir: 'dunmore' },
        { t: 'Subir e negociar com Holt uma rendição jurada', se: { semFlag: 'n_minas_jura_tentou' }, ir: 'jura' },
        { t: 'Trair os condenados: abrir a barricada para Holt', ir: 'trair' }
      ]
    },
    tomas: {
      txt: [
        'Tomas Sem-Dedos é o mais velho ali, e o único que nunca viu o sol de Durnhal sem pó na frente. Ele desenha no chão com o coto da mão.',
        '— Tem o Poço dos Primeiros. O primeiro turno das minas, quarenta anos atrás, morreu inteiro num desabamento, com o capataz junto. Lacraram tudo e deixaram os mortos lá dentro. O poço sai na encosta norte, longe da boca. — Ele cospe pó. — O capataz morto ainda cobra produção. A gente ouve à noite.'
      ],
      op: [
        { t: 'Abrir o Poço dos Primeiros e tirar todos por lá', fx: [{ missao: 'n_minas', etapa: 2 }], cena: 'n_minas_poco' },
        { t: 'Voltar a conversar com Edda', ir: 'meio' }
      ]
    },
    dunmore: {
      txt: [
        '— Enforcamos ele na viga onde ele enforcou quatro dos nossos — diz Edda. Os condenados batem as picaretas no chão, devagar, no compasso do trabalho. Dunmore chora sem fazer barulho.',
        'Se Dunmore morrer, Holt não paga e não perdoa. Se viver, vai voltar a ser capataz de alguém.'
      ],
      op: [
        { t: 'Deixar que façam', fx: [{ flag: 'n_minas_dunmore_morto' }, { trevas: 1, em: 'lider' }], ir: 'dunmore_morre' },
        { t: 'Convencer Edda a deixá-lo viver', teste: { per: 'persuasao', cd: 15 }, ok: 'dunmore_vive', falha: 'dunmore_morre', falhaFx: [{ flag: 'n_minas_dunmore_morto' }] },
        { t: 'Pôr-se entre Dunmore e as picaretas', teste: { per: 'intimidacao', cd: 15 }, ok: 'dunmore_vive', falha: 'dunmore_morre', falhaFx: [{ flag: 'n_minas_dunmore_morto' }] }
      ]
    },
    dunmore_morre: {
      txt: 'Penduram Dunmore com a corrente de uma vagonete. Ele demora. Ninguém desvia o olhar, porque todo mundo ali já assistiu outros demorarem pelas mãos dele. Depois, os condenados voltam a falar baixo, como se nada tivesse acontecido, e talvez para eles nada tenha.',
      op: [
        { t: 'Desviar o olhar', ir: 'meio' },
        { t: 'Ajudar a baixar o corpo depois', ir: 'meio' }
      ]
    },
    dunmore_vive: {
      txt: 'Edda olha para {ator} por muito tempo. — Fica vivo, então. Mas fica amarrado. E se a gente morrer aqui, ele morre primeiro. — Dunmore agradece a {ator} com o olho bom. É um olhar que ninguém quer receber.',
      fx: [{ flag: 'n_minas_dunmore_vivo' }],
      op: [
        { t: 'Virar as costas para Dunmore', ir: 'meio' },
        { t: 'Dizer a Dunmore que não foi por ele', ir: 'meio' }
      ]
    },
    jura: {
      txt: [
        'Holt recebe {voces} na boca da mina, de braços cruzados. A ideia de jurar alguma coisa a condenados o ofende fisicamente.',
        '— Querem que eu jure pelo Juramento que nenhum deles sobe à forca? — Ele toca o próprio peito. — Se eu jurar, cumpro. Por isso não juro à toa.'
      ],
      op: [
        { t: 'Convencê-lo: trinta e um trabalhadores valem mais vivos do que queimados', fx: [{ flag: 'n_minas_jura_tentou' }], teste: { per: 'persuasao', cd: 15 }, ok: 'jura_ok', falha: 'jura_falha' },
        { t: 'Lembrar que o capataz morre primeiro se ele atacar', se: { flag: 'n_minas_dunmore_vivo' }, fx: [{ flag: 'n_minas_jura_tentou' }], teste: { per: 'intimidacao', cd: 13 }, ok: 'jura_ok', falha: 'jura_falha' },
        { t: 'Voltar para a barricada sem jura nenhuma', ir: 'meio' }
      ]
    },
    jura_ok: {
      txt: [
        'Holt pensa em números, como todo oficial de Ferro. Trinta e um trabalhadores vivos produzem mais que trinta e um mortos, e os mortos já são muitos. Ele põe a mão no peito e jura, em voz alta, diante dos soldados: nenhum condenado da Galeria Funda subirá à forca por esse motim.',
        'Não jurou que serão livres. Não jurou que não serão chicoteados. Jurou exatamente o que jurou.'
      ],
      op: [
        { t: 'Levar a jura aos condenados', se: { nao: { imp: 'ferro', v: 'morto' } }, fx: [{ flag: 'n_minas_jura' }, { missao: 'n_minas', etapa: 3 }], cena: 'n_minas_aurora' },
        { t: 'Levar a jura aos condenados', se: { imp: 'ferro', v: 'morto' }, fx: [{ flag: 'n_minas_jura_falsa' }, { missao: 'n_minas', etapa: 3 }], cena: 'n_minas_aurora' },
        { t: 'Desconfiar e voltar para pensar em outra saída', ir: 'meio' }
      ]
    },
    jura_falha: {
      txt: 'Holt vira as costas. — Ao amanhecer. — Um soldado acompanha {voces} de volta até a barricada, contando os passos em voz alta.',
      op: [
        { t: 'Contar os passos junto com o soldado', ir: 'meio' },
        { t: 'Voltar em silêncio', ir: 'meio' }
      ]
    },
    trair: {
      txt: [
        'Basta um sinal na fresta da barricada. Holt prometeu esperar por ele.',
        'Edda está de costas, dividindo a última água entre os condenados, um gole para cada. O rapaz de quinze anos dorme encostado na parede, abraçado à picareta.'
      ],
      op: [
        { t: 'Dar o sinal', fx: [{ flag: 'n_minas_traidos' }, { trevas: 2, em: 'todos' }, { rep: 'ferro', v: 2 }, { rep: 'povo', v: -2 }, { missao: 'n_minas', etapa: 3 }], cena: 'n_minas_aurora' },
        { t: 'Não. Ainda não.', ir: 'meio' }
      ]
    }
  }
});

C.cena('n_minas_poco', {
  t: 'O Poço dos Primeiros',
  nos: {
    ini: {
      txt: [
        'O lacre do Poço dos Primeiros é uma parede de pedra e argamassa com uma placa de Ferro: AQUI JAZ O PRIMEIRO TURNO. PRODUÇÃO CUMPRIDA. Atrás dela, alguém bate. Devagar. No compasso.',
        'Os condenados se revezam nas picaretas. Tomas guia com o coto. O rapaz de quinze anos fica perto de {voces}, sem saber por quê.'
      ],
      op: [
        { t: 'Abrir caminho pelo entulho', teste: { per: 'atletismo', cd: 14, quem: 'grupo' }, ok: 'fundo', falha: 'desabamento' },
        { t: '[Anão] Ler a rocha antes de bater, como fazem os mineiros anões', se: { raca: 'anao' }, ir: 'fundo' },
        { t: 'Pedir a Tomas que mostre onde bater', teste: { per: 'sobrevivencia', cd: 13 }, ok: 'fundo', falha: 'desabamento' }
      ]
    },
    desabamento: {
      txt: 'Uma laje do teto se solta e desce sobre a fila. Pedra, pó, gritos. Quando o pó assenta, dois condenados estão embaixo da laje, e todos estão sangrando.',
      fx: [{ dano: '3d6', t: 'cont', em: 'todos' }],
      op: [
        { t: 'Tirar os dois de baixo da laje', fx: [{ rep: 'povo', v: 1 }], ir: 'fundo' },
        { t: 'Seguir adiante sem olhar para trás', ir: 'fundo' }
      ]
    },
    fundo: {
      txt: [
        'A câmara do Primeiro Turno é redonda e baixa. Os mortos de quarenta anos estão ali, acorrentados em círculo em volta de um homem enorme de pé no centro, com um chicote de corrente na mão e um martelo de guerra no cinto. A carne dele virou couro. Os olhos viraram pedra.',
        '— Produção — diz o capataz morto. A voz é de pedra raspando pedra. — Turno incompleto.'
      ],
      op: [
        { t: 'Lutar contra o Primeiro Capataz', luta: { inim: [['n_capataz_morto', 1], ['inquieto', 4]], ok: 'vitoria', titulo: 'O Primeiro Turno' } },
        { t: '[Clérigo] Rezar pelo fim do turno', se: { classe: 'clerigo' }, teste: { per: 'religiao', cd: 16 }, ok: 'reza', falha: 'reza_falha' },
        { t: 'Gritar que o turno acabou', teste: { per: 'intimidacao', cd: 16 }, ok: 'reza', falha: 'reza_falha' }
      ]
    },
    reza: {
      txt: 'A reza de {ator} não é de Ferro, nem de Seiva, nem de nenhum império. É uma reza de fim de dia. Os mortos acorrentados soltam as picaretas um a um. O capataz fica sozinho no centro do círculo, e sozinho ele ainda luta, mas menos.',
      op: [{ t: 'Acabar com o capataz', luta: { inim: [['n_capataz_morto', 1]], ok: 'vitoria' } }, { t: 'Cercar o capataz com cuidado, sem pressa', luta: { inim: [['n_capataz_morto', 1]], ok: 'vitoria', fuga: 'reza_falha' } }]
    },
    reza_falha: {
      txt: 'A reza ecoa e morre. O capataz levanta o chicote, e os mortos levantam as picaretas junto.',
      op: [{ t: 'Lutar', luta: { inim: [['n_capataz_morto', 1], ['inquieto', 4]], ok: 'vitoria' } }, { t: 'Lutar de costas para a parede, cobrindo os condenados', luta: { inim: [['n_capataz_morto', 1], ['inquieto', 4]], ok: 'vitoria', fuga: 'fundo' } }]
    },
    vitoria: {
      txt: [
        'O Primeiro Capataz desmonta como uma parede velha. No cinto dele, o martelo de guerra está intacto, quente na mão, com trinta e um entalhes no cabo, um para cada homem do primeiro turno.',
        'Além da câmara, o poço sobe íngreme até um fiapo de luz cinzenta. Encosta norte. Neve. Mas a última viga do poço está rachada, e o teto inteiro descansa nela.'
      ],
      fx: [{ item: 'n_martelo_turno' }],
      op: [
        { t: 'Deixar Tomas segurar a viga, como ele se oferece', ir: 'tomas_fica' },
        { t: 'Segurar a viga no lugar dele', teste: { per: 'atletismo', cd: 16 }, ok: 'segura', falha: 'segura_mal' }
      ]
    },
    tomas_fica: {
      txt: [
        '— Vão — diz Tomas, encostando o ombro na viga. — Eu já fui faz tempo. Só faltava o corpo ir junto.',
        'Os condenados passam por ele um a um. Edda é a última. Ela toca a cabeça do velho, sem dizer nada. Quando o último pé sai na neve, o poço desaba atrás deles, e o som demora a parar.'
      ],
      fx: [{ flag: 'n_minas_tomas_morto' }, { flag: 'n_minas_fuga' }, { missao: 'n_minas', etapa: 3 }],
      op: [{ t: 'Sair na encosta norte', cena: 'n_minas_aurora' }, { t: 'Gravar o nome de Tomas numa pedra da encosta', cena: 'n_minas_aurora' }]
    },
    segura: {
      txt: 'A viga pesa como a montanha inteira, e {ator} aguenta. Tomas sai por último, xingando {ator} de idiota com uma ternura que não usava havia quarenta anos. O poço desaba atrás de todos, vazio.',
      fx: [{ flag: 'n_minas_fuga' }, { missao: 'n_minas', etapa: 3 }],
      op: [{ t: 'Sair na encosta norte', cena: 'n_minas_aurora' }, { t: 'Rir com Tomas, de puro alívio', cena: 'n_minas_aurora' }]
    },
    segura_mal: {
      txt: 'A viga desce dois dedos e esmaga o ombro de {ator} contra a rocha. Mas não desce mais. Tomas e Edda puxam {ator} pelo cinto no último instante, e o poço desaba sobre o lugar onde {ator.ele} estava.',
      fx: [{ dano: '4d6', t: 'cont', em: 'ator' }, { flag: 'n_minas_fuga' }, { missao: 'n_minas', etapa: 3 }],
      op: [{ t: 'Sair na encosta norte', cena: 'n_minas_aurora' }, { t: 'Agradecer a Tomas e Edda', cena: 'n_minas_aurora' }]
    }
  }
});

C.cena('n_minas_aurora', {
  t: 'O Amanhecer em Durn',
  nos: {
    ini: {
      txt: 'O céu de Durnhal clareia como ferro esfriando, de vermelho para cinza.',
      op: [
        { t: 'Olhar a boca da mina lá embaixo', se: { flag: 'n_minas_fuga' }, ir: 'fuga' },
        { t: 'Ver os condenados saírem da galeria', se: { flag: 'n_minas_jura' }, ir: 'rendicao' },
        { t: 'Ver os condenados saírem da galeria', se: { flag: 'n_minas_jura_falsa' }, ir: 'falsa' },
        { t: 'Ver o que Holt faz com eles', se: { flag: 'n_minas_traidos' }, ir: 'traicao' },
        { t: 'Voltar depois', fim: true }
      ]
    },
    fuga: {
      txt: [
        'Da encosta norte, {voces} enxerga{m} a fumaça preta saindo da boca das Minas de Durn. Holt acendeu o piche numa galeria vazia. Os soldados vão levar dias para descobrir que não há corpos, e mais dias para decidir quem será enforcado por isso.',
        'Trinta e um condenados, ou quase isso, estão na neve com as roupas do corpo. Edda conta todos duas vezes. — Para onde? O norte é frio. O leste é guerra.'
      ],
      extra: [{ se: { flag: 'n_minas_demora' }, txt: 'Lá embaixo, o pelotão de Ulric demora a achar o fogo, como prometeu. Um pouco. Não muito.' }],
      op: [
        { t: 'Mandá-los para o norte, para o Ermo Branco', fx: [{ flag: 'n_minas_norte' }], ir: 'fuga_fim' },
        { t: 'Mandá-los para o leste, para a Planície Rubra, onde há trabalho para quem sabe segurar uma arma', fx: [{ flag: 'n_minas_leste' }], ir: 'fuga_fim' }
      ]
    },
    fuga_fim: {
      txt: [
        'Edda dá a {lider} uma pedra lisa da mina, com trinta e um riscos feitos a ponta de faca. — Para lembrar quantos éramos. Um dia alguém vai perguntar.',
        'Os condenados descem a encosta em fila, como estavam acostumados a andar. Ninguém sabe andar de outro jeito ainda.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { rep: 'ferro', v: -2 }, { xp: 700 }, { missao: 'n_minas', fim: 'concluida' }],
      op: [
        { t: 'Guardar a pedra dos trinta e um riscos', fim: true },
        { t: 'Acompanhar a fila até a estrada', fim: true }
      ]
    },
    rendicao: {
      txt: [
        'Os condenados saem da galeria com as mãos na cabeça, um a um. Holt cumpre a jura ao pé da letra: ninguém sobe à forca. Todos levam vinte chibatadas e voltam acorrentados ao trabalho no mesmo dia, na galeria mais funda que existe.',
        'Edda passa por {voces} sem olhar. O rapaz de quinze anos olha. Não diz obrigado. Talvez diga daqui a vinte anos, se viver até lá.'
      ],
      op: [
        { t: 'Cobrar o capataz vivo a Holt', se: [{ flag: 'n_minas_contrato' }, { flag: 'n_minas_dunmore_vivo' }], fx: [{ ouro: 200 }], ir: 'rendicao_fim' },
        { t: 'Ir embora', ir: 'rendicao_fim' },
        { t: 'Dizer a Edda que pelo menos estão vivos', ir: 'rendicao_fim' }
      ]
    },
    rendicao_fim: {
      txt: 'Lá embaixo, as picaretas voltam ao compasso de sempre. Agora há trinta e um vivos no meio dos mortos, e todos batem no mesmo ritmo.',
      fx: [{ flag: 'n_minas_rendidos' }, { rep: 'ferro', v: 1 }, { xp: 600 }, { missao: 'n_minas', fim: 'concluida' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Ficar ouvindo as picaretas um pouco', fim: true }
      ]
    },
    falsa: {
      txt: [
        'Os condenados saem com as mãos na cabeça. Holt os manda enfileirar junto à boca da mina, diante de uma viga onde já balançam três cordas.',
        '— Eu jurei — diz ele, sem raiva nenhuma. — Mas o Imperador está morto, e a jura de Ferro com ele. Não me prende mais nada. — Os soldados começam pelo começo da fila. Edda é a primeira. Ainda há dezenove na fila quando {voces} decide{m} o que fazer.'
      ],
      op: [
        { t: 'Atacar Holt e seus homens', luta: { inim: [['inquisidor', 1], ['juramentado', 2]], ok: 'falsa_luta', titulo: 'A Jura Morta' } },
        { t: 'Não fazer nada', fx: [{ trevas: 1, em: 'todos' }], ir: 'falsa_fim' }
      ]
    },
    falsa_luta: {
      txt: [
        'Holt cai ao pé da viga, ainda com a mão no peito, no lugar onde a marca do Juramento esfriou. Os soldados que sobram largam as armas: ninguém os paga para morrer por uma jura que não vale mais.',
        'Dezenove condenados descem a encosta. Ninguém conta os que ficaram nas cordas. Alguém vai contar um dia.'
      ],
      fx: [{ rep: 'ferro', v: -2 }, { rep: 'povo', v: 2 }, { flag: 'n_minas_fuga' }, { flag: 'n_minas_leste' }, { xp: 700 }, { missao: 'n_minas', fim: 'concluida' }],
      op: [
        { t: 'Cortar as cordas que sobraram', fim: true },
        { t: 'Ir embora com os vivos', fim: true }
      ]
    },
    falsa_fim: {
      txt: 'Holt enforca os trinta e um antes do almoço. A última coisa que Edda Corrente olha é {voces}. Os soldados almoçam ali mesmo, embaixo da viga, porque é onde bate o sol.',
      fx: [{ flag: 'n_minas_traidos' }, { xp: 400 }, { missao: 'n_minas', fim: 'falhou' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Cuspir aos pés de Holt', fx: [{ rep: 'ferro', v: -1 }], fim: true }
      ]
    },
    traicao: {
      txt: [
        'Holt entra na Galeria Funda com quarenta homens. Os condenados lutam com picaretas, e por um tempo isso é suficiente. Depois não é.',
        'Ao meio-dia, trinta e um corpos balançam nas vigas da boca da mina. Edda está entre eles. O rapaz de quinze anos não é enforcado: é mandado de volta ao fundo com o dobro da corrente, porque Ferro não desperdiça braço novo.',
        'Holt paga o que prometeu, contando moeda por moeda.'
      ],
      op: [
        { t: 'Receber o pagamento', se: [{ flag: 'n_minas_contrato' }, { semFlag: 'n_minas_dunmore_morto' }], fx: [{ ouro: 200 }], ir: 'traicao_fim' },
        { t: 'Ir embora', ir: 'traicao_fim' },
        { t: 'Recusar o dinheiro de Holt', ir: 'traicao_fim' }
      ]
    },
    traicao_fim: {
      txt: 'Dunmore, se ainda vive, volta a ser capataz na semana seguinte. A produção da Galeria Funda nunca esteve tão boa.',
      fx: [{ xp: 500 }, { missao: 'n_minas', fim: 'concluida' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Contar os corpos nas vigas', fim: true }
      ]
    }
  }
});

/* =====================================================================
   UMA GOTA PARA O REGISTRO (n_gota) — roubo, solo, Paliçada de Vigia
   ===================================================================== */
C.cena('n_gota_proposta', {
  t: 'O Preço de uma Gota',
  nos: {
    ini: {
      txt: [
        'No canto mais escuro do Nó Bem Feito, um homem de dedos manchados de tinta come sopa sem tirar as luvas. Chama-se Dorran Veck, e sabe que {voces} passa{m} pela Paliçada de Vigia, porque todo mundo passa.',
        '— Todo viajante deixa uma gota lá, para registro. — Ele sorri. — E ninguém pergunta para que serve. A Inquisição dá a gota de beber a um cão de ferro, um sabujo, e o sabujo acha a pessoa. Em qualquer lugar. Pode levar um ano. Ele não cansa.',
        '— Seis pessoas fugiram de Forca Alta depois das delações do inverno. O sangue delas está no Registro. Eu quero os seis frascos antes que a Inquisição se lembre deles. Pago cento e cinquenta.'
      ],
      op: [
        { t: 'Perguntar por que ele se importa', teste: { per: 'intuicao', cd: 13 }, ok: 'motivo', falha: 'motivo_falso' },
        { t: 'Perguntar como se entra no Registro', ir: 'como' }
      ]
    },
    motivo: {
      txt: 'Dorran percebe que {ator} percebeu e não se dá ao trabalho de mentir. — Eu vendo os frascos de volta às famílias. Liberdade tem preço. O meu é mais baixo que o da forca. — Ele dá de ombros. — Todo mundo cobra alguma coisa em Durnhal. Eu, pelo menos, cobro na cara.',
      fx: [{ flag: 'n_gota_sabe' }],
      op: [
        { t: 'Admirar a franqueza', ir: 'como' },
        { t: 'Dizer que isso não é liberdade', ir: 'como' }
      ]
    },
    motivo_falso: {
      txt: '— Sou um homem de bom coração — diz Dorran, e ri da própria piada até tossir.',
      op: [
        { t: 'Rir junto', ir: 'como' },
        { t: 'Esperar ele parar de tossir', ir: 'como' }
      ]
    },
    como: {
      txt: [
        '— O Registro é uma torre dentro da Paliçada. Tem uma janela de respiro no alto, larga como um ombro. A troca da guarda deixa um buraco de um quarto de vela. Dá para uma pessoa. Duas, o sabujo de guarda sente o cheiro de sangue diferente. Três, o vigia acorda.',
        '— Uma pessoa só. Os outros esperam aqui, bebendo à minha conta. — Ele empurra uma lista sobre a mesa: seis nomes, seis datas.'
      ],
      op: [
        { t: 'Aceitar o serviço', fx: [{ missao: 'n_gota', etapa: 0 }, { missao: 'n_gota', etapa: 1 }], ir: 'aceito' },
        { t: 'Recusar', fim: true }
      ]
    },
    aceito: {
      txt: 'Dorran guarda a lista no bolso de {lider}. — Quem for, vai sozinho. E lembre: o seu sangue também está lá, numa prateleira, com o seu nome escrito na letra caprichada de um escrivão de Ferro.',
      op: [
        { t: 'Decidir quem vai sozinho', fim: true },
        { t: 'Guardar a lista e pagar a sopa dele (1 po)', fx: [{ ouro: -1 }], fim: true }
      ]
    }
  }
});

C.cena('n_gota_registro', {
  t: 'O Registro de Sangue',
  nos: {
    ini: {
      txt: [
        'A Paliçada de Vigia à noite é uma fileira de tochas e um sino de patrulha que toca a cada hora. A torre do Registro fica no centro, quadrada, sem porta para o pátio. A janela de respiro, lá no alto, solta um fio de fumaça morna.',
        '{lider} está sozinh{lider.o}. Os outros ficaram em Forca Alta. Um quarto de vela, disse Dorran.'
      ],
      op: [
        { t: 'Escalar a parede até a janela de respiro', teste: { per: 'atletismo', cd: 13 }, ok: 'dentro', falha: 'queda' },
        { t: 'Entrar pela porta, fingindo ser aprendiz do escrivão do sangue', teste: { per: 'enganacao', cd: 14 }, ok: 'dentro', falha: 'suspeita' },
        { t: '[Ladino] Abrir a porta dos fundos da cozinha', se: { classe: 'ladino' }, ir: 'dentro' },
        { t: 'Desistir por hoje', fim: true }
      ]
    },
    queda: {
      txt: 'A mão escorrega na pedra suada, e {lider} cai de costas no telhado da cocheira. O barulho é abafado pelo sino da hora. Dói como se tivesse sido de propósito. {lider} sobe de novo, mais devagar.',
      fx: [{ dano: '2d6', t: 'cont', em: 'lider' }, { flag: 'n_gota_barulho' }],
      op: [
        { t: 'Morder a dor e subir', ir: 'dentro' },
        { t: 'Esperar o sino da hora seguinte', ir: 'dentro' }
      ]
    },
    suspeita: {
      txt: 'O guarda da porta olha {lider} de cima a baixo e manda chamar o escrivão do sangue para confirmar. Enquanto espera, {lider} se esgueira pela escada de serviço. Em alguns minutos, vão estar procurando um aprendiz que não existe.',
      fx: [{ flag: 'n_gota_barulho' }],
      op: [
        { t: 'Subir a escada de serviço', ir: 'dentro' },
        { t: 'Esconder-se atrás dos barris primeiro', ir: 'dentro' }
      ]
    },
    dentro: {
      txt: [
        'O Registro é uma única sala alta, forrada de prateleiras do chão ao teto. Em cada prateleira, centenas de frascos do tamanho de um dedo, arrolhados com cera vermelha. Cada um tem uma etiqueta: nome, data, motivo da viagem. Há milhares. Talvez todo mundo que já passou pela estrada do sul.',
        'Ao lado do fogão, deitado numa esteira, um cão de ferro dorme. A barriga dele é de vidro, e dentro dela uma gota escura balança no ritmo da respiração que ele não precisa ter.'
      ],
      extra: [{ se: { flag: 'n_gota_barulho' }, txt: 'O sabujo mexe uma orelha de lata. Ainda não acordou. Ainda.' }],
      op: [
        { t: 'Procurar os seis nomes nas prateleiras', teste: { per: 'investigacao', cd: 13 }, ok: 'achou', falha: 'demora' },
        { t: '[Erudito dos Espelhos] Entender o sistema de arquivamento antes de procurar', se: { antecedente: 'erudito' }, ir: 'achou' },
        { t: 'Procurar pelos frascos mais recentes, das delações do inverno', teste: { per: 'percepcao', cd: 13 }, ok: 'achou', falha: 'demora' }
      ]
    },
    demora: {
      txt: 'Os frascos estão em ordem de data, não de nome, e o inverno teve muitas delações. Quando {lider} enfim encontra o primeiro dos seis, o sabujo de ferro está de pé, com o focinho apontado e o vidro da barriga embaçado.',
      op: [
        { t: 'Lutar com o sabujo', luta: { inim: [['n_sabujo_sangue', 1]], ok: 'achou', fuga: 'fugiu', titulo: 'O Cão do Registro' } },
        { t: 'Furar o dedo e dar ao sabujo uma gota do próprio sangue', ir: 'gota' }
      ]
    },
    gota: {
      txt: [
        'O sabujo lambe a gota da ponta do dedo de {lider} com uma língua de lata fria. O vidro da barriga clareia. O cão perde o interesse, dá três voltas e deita de novo na esteira.',
        'Ele conhece {lider} agora. Para sempre.'
      ],
      fx: [{ flag: 'n_gota_farejado' }],
      op: [
        { t: 'Chupar o dedo e seguir', ir: 'achou' },
        { t: 'Encarar o cão até ele fechar os olhos', ir: 'achou' }
      ]
    },
    achou: {
      txt: [
        'Seis frascos, seis nomes da lista de Dorran. Na mesma prateleira, a do mês corrente, estão os frascos de quem passou pela estrada há pouco. {lider} encontra o próprio nome numa etiqueta, na letra caprichada de um escrivão de Ferro.',
        'E, num canto, um barril de óleo de lamparina, aberto, e o fogão aceso.'
      ],
      op: [
        { t: 'Pegar só os seis frascos', fx: [{ item: 'n_frascos_seis' }], ir: 'sair' },
        { t: 'Pegar os seis e também o próprio frasco', fx: [{ item: 'n_frascos_seis' }, { dom: 'n_sem_registro', em: 'lider' }, { log: 'Seu sangue não está mais no Registro de Sangue da Paliçada.' }], ir: 'sair' },
        { t: 'Pegar os seis e pôr fogo no Registro inteiro', fx: [{ item: 'n_frascos_seis' }, { flag: 'n_gota_queimou' }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -2 }], ir: 'fogo' }
      ]
    },
    fogo: {
      txt: [
        'O óleo escorre pelas prateleiras de baixo e o fogo sobe por elas como por uma escada. Os frascos estouram com o calor, um atrás do outro, como milho na panela, e o sangue de milhares de pessoas ferve e vira fumaça vermelha.',
        'O cheiro é de ferro e de cabelo queimado. Em algum lugar do mundo, milhares de pessoas que nunca vão saber disso acabaram de deixar de ser encontráveis. E em Forca Alta, alguém vai pagar a conta.'
      ],
      op: [
        { t: 'Sair antes que a fumaça alcance a janela', ir: 'sair' },
        { t: 'Ficar mais um instante olhando o fogo', ir: 'sair' }
      ]
    },
    sair: {
      txt: 'Lá fora, o sino de patrulha começa a tocar fora de hora.',
      fx: [{ missao: 'n_gota', etapa: 2 }],
      op: [{ t: 'Fugir', cena: 'n_gota_fuga' }, { t: 'Esperar o pátio encher e sair no meio da confusão', cena: 'n_gota_fuga' }]
    },
    fugiu: {
      txt: '{lider} sai pela janela de respiro com as mãos vazias e o sabujo raspando as unhas de ferro na parede embaixo. Vai ser preciso voltar outra noite.',
      op: [
        { t: 'Voltar a Forca Alta', fim: true },
        { t: 'Esperar escondido pela próxima noite', fim: true }
      ]
    }
  }
});

C.cena('n_gota_fuga', {
  t: 'O Sino Fora de Hora',
  nos: {
    ini: {
      txt: 'O pátio da Paliçada se enche de tochas. Juramentados correm pelas muralhas gritando senhas. O portão principal está fechado e o pedágio de sangue, pela primeira vez em anos, sem fila.',
      extra: [{ se: { flag: 'n_gota_queimou' }, txt: 'Atrás de {lider}, a torre do Registro arde como uma vela enorme, e a fumaça tem cor de vinho.' }],
      op: [
        { t: 'Descer pela muralha do lado do barranco', teste: { per: 'atletismo', cd: 14 }, ok: 'fora', falha: 'muralha' },
        { t: 'Esconder-se na carroça do esterco que sai ao amanhecer', teste: { per: 'furtividade', cd: 13 }, ok: 'fora', falha: 'pego' }
      ]
    },
    muralha: {
      txt: 'A corda improvisada arrebenta a dois metros do chão. {lider} cai no barranco, rola entre pedras e espinhos e só para lá embaixo, sangrando de vários lugares, mas do lado de fora.',
      fx: [{ dano: '2d8', t: 'cont', em: 'lider' }],
      op: [
        { t: 'Tirar os espinhos e seguir', ir: 'fora' },
        { t: 'Seguir mancando sem parar', ir: 'fora' }
      ]
    },
    pego: {
      txt: 'Um juramentado enfia a lança no esterco, por garantia, e acerta a perna de {lider}. Depois disso, não há mais o que esconder.',
      fx: [{ dano: '1d8', t: 'perf', em: 'lider' }],
      op: [{ t: 'Lutar para sair', luta: { inim: [['juramentado', 1]], ok: 'fora', fuga: 'fora', derrota: 'surrado' } }, { t: 'Jogar esterco no rosto do guarda e correr', teste: { per: 'atletismo', cd: 13 }, ok: 'fora', falha: 'surrado' }]
    },
    surrado: {
      txt: 'Os juramentados arrastam {lider} até o portão, batem até cansar e jogam o corpo no barranco, para os corvos. Ninguém revista a bota. Ao amanhecer, {lider} consegue se arrastar até a estrada, com os frascos ainda escondidos ali.',
      fx: [{ rep: 'ferro', v: -1 }],
      op: [
        { t: 'Levantar e andar', ir: 'fora' },
        { t: 'Ficar deitado até o sol esquentar', ir: 'fora' }
      ]
    },
    fora: {
      txt: 'A estrada de Forca Alta está escura e fria. Atrás, o sino ainda toca. Na bolsa, os frascos batem uns nos outros com um som pequeno, de vidro.',
      fx: [{ missao: 'n_gota', etapa: 3 }],
      op: [
        { t: 'Voltar a Forca Alta', fim: true },
        { t: 'Descansar primeiro na beira da estrada', fim: true }
      ]
    }
  }
});

C.cena('n_gota_entrega', {
  t: 'Seis Frascos na Mesa',
  nos: {
    ini: {
      txt: [
        'Dorran Veck espera no mesmo canto do Nó Bem Feito, como se não tivesse saído dali. Os seis frascos ficam em fila na mesa, entre a sopa e a vela.',
        '— Cento e cinquenta, como prometido — diz ele, abrindo a bolsa.'
      ],
      extra: [
        { se: { flag: 'n_gota_sabe' }, txt: 'Até o fim da semana, cada um desses frascos vai ser vendido de volta à família de quem fugiu, por bem mais do que cento e cinquenta.' },
        { se: { flag: 'n_gota_queimou' }, txt: 'Dorran já sabe do incêndio. A vila inteira sabe: o céu da Paliçada ficou cor de vinho a noite toda. Pela manhã, a guarnição sorteou três moradores de Forca Alta para a forca de sexta, pelo Registro. — Foi bonito — diz Dorran. — Mas alguém aqui vai pagar.' }
      ],
      op: [
        { t: 'Entregar os frascos a Dorran', fx: [{ tira: 'n_frascos_seis' }, { ouro: 150 }, { flag: 'n_gota_dorran' }], ir: 'entregue' },
        { t: 'Quebrar os frascos na frente dele', fx: [{ tira: 'n_frascos_seis' }, { rep: 'povo', v: 1 }, { flag: 'n_gota_quebrou' }], ir: 'quebrou' },
        { t: 'Vender os frascos de volta à Paliçada', fx: [{ tira: 'n_frascos_seis' }, { ouro: 250 }, { rep: 'ferro', v: 1 }, { trevas: 2, em: 'escolher' }, { flag: 'n_gota_vendeu' }], ir: 'vendeu' }
      ]
    },
    entregue: {
      txt: 'Dorran guarda os frascos num estojo forrado de feltro, com o cuidado de quem guarda joias. São joias, para ele. — Negócio é negócio. Quem precisar de alguma coisa que não se compra sabe onde eu como.',
      fx: [{ xp: 400 }, { missao: 'n_gota', fim: 'concluida' }],
      op: [
        { t: 'Guardar o ouro e ir', fim: true },
        { t: 'Perguntar quanto ele vai cobrar das famílias', fim: true }
      ]
    },
    quebrou: {
      txt: [
        'Seis gotas de sangue escorrem pela madeira da mesa e entram nas frestas. Dorran olha para a mancha por um longo tempo. Depois ri, sem alegria.',
        '— Seis pessoas livres de verdade, e ninguém lucrou nada. Em Durnhal, isso é quase um milagre. Ou uma burrice. — Ele empurra a sopa para longe. Perdeu a fome.'
      ],
      fx: [{ xp: 400 }, { missao: 'n_gota', fim: 'concluida' }],
      op: [
        { t: 'Pagar a sopa que ele não vai comer (1 po)', fx: [{ ouro: -1 }], fim: true },
        { t: 'Ir embora sem pagar nada', fim: true }
      ]
    },
    vendeu: {
      txt: [
        'O escrivão do sangue paga duzentas e cinquenta peças sem perguntar de onde vieram os frascos. Na mesma semana, três sabujos de ferro saem da Paliçada pela estrada do norte, cada um com uma gota na barriga de vidro.',
        'Dorran Veck não volta ao Nó Bem Feito. Alguém diz que foi para a Planície. Alguém diz que foi delatado.'
      ],
      fx: [{ xp: 300 }, { missao: 'n_gota', fim: 'concluida' }],
      op: [
        { t: 'Contar o ouro da Paliçada', fim: true },
        { t: 'Beber até não pensar nos sabujos', fim: true }
      ]
    }
  }
});

C.cena('n_gota_sabujo', {
  t: 'O Cão que Não Cansa',
  nos: {
    ini: {
      txt: [
        'Na estrada, atrás de {voces}, um som de lata batendo em pedra. Ritmado. Paciente. Um cão de ferro com a barriga de vidro trota pelo caminho com o focinho baixo, seguido de dois caçadores da Inquisição a cavalo.',
        'O sabujo para a vinte passos e levanta a cabeça. Olha direto para quem lhe deu sangue na Paliçada. Ele demorou, mas veio. Eles sempre vêm.'
      ],
      op: [
        { t: 'Lutar', luta: { inim: [['n_sabujo_sangue', 1], ['juramentado', 1]], ok: 'fim', fuga: 'fuga', titulo: 'O Sabujo de Sangue' } },
        { t: 'Atravessar um rio para quebrar o rastro', teste: { per: 'sobrevivencia', cd: 15 }, ok: 'rio', falha: 'rio_falha' }
      ]
    },
    rio: {
      txt: 'A água gelada vai até o peito, e a correnteza quase leva todo mundo. Mas na outra margem o sabujo anda em círculos, confuso, ganindo um som de dobradiça. Vai achar o rastro de novo. Não hoje.',
      fx: [{ dano: '1d6', t: 'frio', em: 'todos' }],
      op: [
        { t: 'Torcer a roupa e seguir', fim: true },
        { t: 'Acender uma fogueira do outro lado', fim: true }
      ]
    },
    rio_falha: {
      txt: 'O sabujo atravessa o rio como se a água não existisse. Ele não respira. Não precisa.',
      op: [{ t: 'Lutar na margem', luta: { inim: [['n_sabujo_sangue', 1], ['juramentado', 1]], ok: 'fim', fuga: 'fuga' } }, { t: 'Correr rio abaixo, com a correnteza', teste: { per: 'atletismo', cd: 15 }, ok: 'rio', falha: 'fuga', falhaFx: [{ dano: '1d8', t: 'frio', em: 'ator' }] }]
    },
    fim: {
      txt: 'O vidro da barriga do sabujo estoura com um golpe, e uma gota de sangue escuro cai na estrada e some na terra. O cão de ferro fica imóvel, com as pernas ainda na posição de correr.',
      fx: [{ flag: 'n_gota_sabujo_fim' }, { xp: 200 }],
      op: [
        { t: 'Pisar no vidro até virar pó', fim: true },
        { t: 'Levar uma peça do cão como lembrança', fim: true }
      ]
    },
    fuga: {
      txt: 'O sabujo fica para trás, mas não desiste. Vai seguir. Eles sempre seguem.',
      op: [
        { t: 'Seguir viagem olhando para trás', fim: true },
        { t: 'Apagar o rastro na estrada', fim: true }
      ]
    }
  }
});
