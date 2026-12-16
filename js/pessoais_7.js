/* Crônicas de Vaelmor — missões pessoais dos vínculos (parte 7: carta). */
'use strict';
C.arquivo('pessoais');

/* ==================== CARTA: "Guardo uma carta que não tenho coragem de abrir." ==================== */

C.missao('p_carta', {
  n: 'A Carta Fechada', tipo: 'pessoal', vinculo: 'carta', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Descobrir o que é a carta que o herói nunca abriu, quem a quer e o que fazer com ela.',
  etapas: [
    'No Moinho dos Corvos, mostrar a carta fechada à leitora cega que lê pelo toque.',
    'Ir a Grãoseco, na Terra Magra, onde um agente do Arquivo compra lembranças por pão (nível 4).',
    'Ir sem companhia ao Cartório dos Selos, em Ferrumgard, e achar o registro da carta (nível 6).',
    'Ir ao Oásis dos Vazios, em Sahrim, onde está a pessoa que escreveu a carta (nível 8).'
  ]
});

C.pnj('p_quirina', { n: 'Vó Quirina', desc: 'Velha cega do Moinho dos Corvos que lê cartas pelo afundado da pena no papel.' });
C.pnj('p_olavo', { n: 'Olavo Vidraça', desc: 'Mestre-comprador do Arquivo de Areia. Compra lembranças por pão em Grãoseco.' });
C.pnj('p_hedviga', { n: 'Hedviga Prumo', desc: 'Escrivã do Cartório dos Selos de Ferrumgard. Tem o Juramento marcado alto no pescoço.' });
C.pnj('p_ise', { n: 'Ise Vel-Amar', desc: 'Recolhedora do Arquivo de Areia. Cobra tributo sonegado com educação perfeita.' });

C.efeito('p_coragem_lida', { n: 'Coragem Lida', d: 'Imune a ficar amedrontado. Alguém guardou uma tarde inteira olhando para você.', imuCond: ['amedrontado'] });
C.efeito('p_carta_devolvida', { n: 'Nome Devolvido', d: '+1 em Carisma e vantagem em Persuasão.', at: { car: 1 }, vantPer: ['persuasao'] });
C.efeito('p_carta_queimada', { n: 'Cinza de Carta', d: 'Resistência a dano psíquico e +1 nas salvaguardas de Sabedoria.', res: ['psi'], svAtr: { sab: 1 } });
C.efeito('p_conta_encerrada', { n: 'Conta Encerrada', d: 'Vantagem em Intuição e Investigação. Você sabe quanto tudo custa.', vantPer: ['intuicao', 'investigacao'] });

C.acao('moinho_corvos', { t: 'Mostrar a carta fechada à leitora cega', cena: 'p_carta_1', vinculo: 'carta', se: { pessoal: 0, nivel: 2 }, ico: 'mao' });
C.acao('graoseco', { t: 'Procurar o agente que compra lembranças', cena: 'p_carta_2', vinculo: 'carta', se: { pessoal: 1, nivel: 4 }, ico: 'fala' });
C.acao('ferrumgard', { t: 'Entrar no Cartório dos Selos', cena: 'p_carta_3', vinculo: 'carta', se: { pessoal: 2, nivel: 6 }, solo: true, ico: 'porta' });
C.acao('oasis_vazios', { t: 'Procurar quem escreveu a carta', cena: 'p_carta_4', vinculo: 'carta', se: { pessoal: 3, nivel: 8 }, ico: 'olho' });
C.rumor({ reg: 'brumafunda', txt: 'No Moinho dos Corvos mora uma velha cega que lê cartas pelo toque. Dizem que lê até carta fechada, e que cobra um pão.' });

C.cena('p_carta_1', {
  t: 'A Leitora do Moinho',
  nos: {
    ini: {
      txt: [
        'Há anos {dono} carrega a carta. O papel é grosso, cor de areia, lacrado com uma cera que não amolece no calor nem racha no frio. No verso, o nome de {dono}, na letra de quem escreveu. {dono} sabe de quem é a letra. É por isso que a carta continua fechada.',
        'O Moinho dos Corvos gira sem vento, devagar, rangendo. Os corvos fazem ninho nas pás e olham para baixo, contando. Lá dentro mora Vó Quirina, uma velha cega que lê cartas para quem não sabe ler. Lê com a ponta dos dedos, pelo afundado da pena no papel. Cobra um pão ou uma moeda de cobre.',
        '— Ninguém vem aqui com carta fechada — diz ela, antes que {dono} abra a boca. — A não ser quem tem medo do que está dentro. Senta.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} ficam na porta do moinho. Os corvos descem um galho para ver melhor.' }],
      fx: [{ missao: 'p_carta', etapa: 0 }],
      op: [
        { t: 'Deixar que ela toque a carta, sem abrir', ir: 'quirina' },
        { t: 'Pedir que ela leia só a primeira linha, pelo avesso do papel', fx: [{ flag: 'p_carta_linha' }], ir: 'quirina' },
        { t: 'Desistir e guardar a carta de novo', fim: true }
      ]
    },
    quirina: {
      txt: [
        'Os dedos de Quirina passam pelo lacre, pelo verso, pelas bordas. Param. Voltam. — Isso não é tinta — diz, baixo. — Quase não tem tinta. Tem um nome do lado de fora, e o resto é lembrança. Papel do Arquivo, de Sahrim. Alguém pôs uma lembrança inteira aqui dentro e lacrou para uma pessoa só. Se outra mão abrir, azeda.',
        '— Papel assim não dura para sempre. Uns anos. Depois a lembrança murcha, como flor em livro. A sua ainda está viva: dá para sentir bater. — Ela devolve a carta. — Mas não por muito tempo.'
      ],
      extra: [{ se: { flag: 'p_carta_linha' }, txt: 'Ela demora no primeiro afundado da pena, do lado de dentro, onde o papel cedeu. — A primeira linha é o seu nome — diz. — Escrito devagar. Duas vezes. A segunda vez mais devagar que a primeira.' }],
      op: [
        { t: 'Perguntar por que alguém faria isso', ir: 'porque' },
        { t: 'Agradecer e levantar', ir: 'corvos' }
      ]
    },
    porque: {
      txt: [
        '— Em Sahrim, quem paga tributo demais esquece tudo — diz Quirina. — Às vezes alguém esconde a última coisa que não quer perder num papel desses e manda para longe. Se pegam, é sonegação. Dá forca.',
        '— Se essa carta chegou até você, é porque a pessoa preferiu esquecer tudo, menos isso. E mandou isso embora para que nem ela pudesse perder por engano.'
      ],
      op: [
        { t: 'Ficar em silêncio um tempo', ir: 'corvos' },
        { t: 'Perguntar se dá para devolver uma lembrança assim', ir: 'corvos' }
      ]
    },
    corvos: {
      txt: [
        'Lá fora, os corvos levantam voo todos ao mesmo tempo, gritando. As pás do moinho param. Vó Quirina vira o rosto para a porta. — Gente — diz. — Cinco. Armados. Eles sentem o papel. A cera brilha no escuro para quem tem olho de vidro.',
        'Pela janela: cinco homens de capa de couro, e um deles com uma lente de vidro no olho, apontando direto para o bolso de {dono}.'
      ],
      op: [
        { t: 'Sair e enfrentar os cinco', luta: { inim: [['bandido', 5]], ok: 'preso' } },
        { t: 'Sair pelos fundos e pegar o da lente sozinho', teste: { per: 'furtividade', cd: 13 }, ok: 'preso', falha: 'preso', falhaFx: [{ dano: '2d6', t: 'cort', em: 'ator' }] }
      ]
    },
    preso: {
      txt: [
        'O homem da lente está no chão, com o vidro do olho trincado. No bolso dele, um papel dobrado com um selo de areia: MANDADO DE RECOLHIMENTO. PAPEL DE LEMBRANÇA SONEGADO, LACRADO, PORTADOR IDENTIFICADO. RECOMPENSA AO ENTREGADOR. ISE VEL-AMAR, RECOLHEDORA DO ARQUIVO DE AREIA.',
        '— Não é nada pessoal — diz ele, cuspindo sangue. — Ela paga por cada carta. Quem não quer brigar vende para o agente dela em Grãoseco, que compra lembrança por pão. Todo mundo em Grãoseco vende. Não tem mais o que vender.'
      ],
      op: [
        { t: 'Soltá-lo com um recado para a Recolhedora', fx: [{ flag: 'p_carta_recado' }], ir: 'final' },
        { t: 'Amarrá-lo nas pás do moinho, para os corvos', fx: [{ trevas: 1, em: 'dono' }], ir: 'final' },
        { t: 'Tomar a bolsa dele e mandá-lo embora', fx: [{ ouro: 2 }], ir: 'final' }
      ]
    },
    final: {
      txt: [
        'Vó Quirina passa a mão na carta mais uma vez antes de {dono} sair. — Coragem não é abrir — diz. — Coragem é escolher a hora. Mas escolha logo.',
        'A Recolhedora vai continuar mandando gente. O agente dela compra lembranças em Grãoseco, na Terra Magra. Se alguém sabe como ela acha as cartas e para onde as cartas vão, é ele.'
      ],
      fx: [{ pessoal: 1 }, { missao: 'p_carta', etapa: 1 }, { xp: 200 }, { log: 'A carta de {dono} é papel de lembrança do Arquivo. Uma Recolhedora de Sahrim a quer.' }],
      op: [
        { t: 'Guardar a carta no bolso de dentro, perto do peito', fim: true },
        { t: 'Deixar uma ração para Quirina', fx: [{ tira: 'racao', q: 1 }], fim: true },
        { t: 'Partir sem olhar os corvos', fim: true }
      ]
    }
  }
});

C.cena('p_carta_2', {
  t: 'Pão por Lembrança',
  nos: {
    ini: {
      txt: [
        'Grãoseco é uma aldeia de lavradores magros como espantalho. As crianças não brincam: economizam força. Na praça, a panela comunitária ferve sempre, e ninguém fala do que vai nela.',
        'Ao lado da panela, numa mesa de toalha branca, um homem bem alimentado de colete de seda compra lembranças. Olavo Vidraça, mestre-comprador do Arquivo de Areia. Tem um funil de vidro, uma pilha de frascos e uma carroça de pão atrás. A tabela está a giz num quadro: UM ANO DE LEMBRANÇA, UM PÃO. CASAMENTO, DOIS PÃES. FILHO MORTO, TRÊS.',
        'A fila dá volta na praça. Uma mulher sai da mesa com três pães no colo e um sorriso de quem não lembra mais por que está sorrindo.',
        'Quando {dono} se aproxima, a cera da carta brilha no bolso, e Olavo levanta os olhos como cachorro que ouve o pote de comida.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} olham a tabela de giz e depois as crianças sentadas na sombra. Ninguém diz nada. Não tem o que dizer.' }],
      op: [
        { t: 'Falar com Olavo', ir: 'olavo' },
        { t: 'Falar com o velho que manda na aldeia', ir: 'tadeu' }
      ]
    },
    olavo: {
      txt: [
        '— Ah. Um lacrado inteiro. — Olavo junta as mãos. — Isso é raro. Isso é lindo. Sabe quanto vale para a Recolhedora? Eu digo: por essa carta, eu dou cem sacos de grão. Para a aldeia inteira. Grãoseco passa o inverno de barriga cheia pela primeira vez em dez anos. — Ele abre um livro de contrato. — Assina aqui.',
        '— Ou fique com ela. Mas aí eu mando avisar, e a Recolhedora vem pessoalmente. Ela é educada. Ela sempre acha.'
      ],
      op: [
        { t: 'Vender a carta pelos cem sacos', ir: 'vender' },
        { t: 'Recusar e ir falar com a aldeia', ir: 'tadeu' },
        { t: 'Oferecer as próprias lembranças no lugar da carta', ir: 'oferecer' }
      ]
    },
    tadeu: {
      txt: [
        'O Velho Tadeu Palha, que fala pela aldeia, tem as mãos trêmulas e não pede nada em voz alta. Só leva {dono} até a beira da panela e mostra o fundo. Ossos pequenos, limpos, fervidos até ficar brancos. De cachorro, de gato, de rato. Por enquanto.',
        '— Os cachorros acabaram mês passado — diz. — Os gatos, antes. Depois do inverno a gente vai ter de decidir quem vai na panela, e vai decidir pelos mais fracos, porque é assim. — Ele olha para o bolso de {dono}. — Eu não peço. Eu só mostro.'
      ],
      op: [
        { t: 'Vender a carta a Olavo', ir: 'vender' },
        { t: 'Guardar a carta e ir embora', ir: 'guardar' },
        { t: 'Atacar a carroça de Olavo e repartir o pão', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'assalto' } },
        { t: 'Oferecer a Olavo as próprias lembranças', ir: 'oferecer' }
      ]
    },
    vender: {
      txt: [
        '{dono} assina. A mão demora em cima do papel, e depois não demora mais. Olavo enrola a carta num pano de seda, guarda numa caixa de vidro e fecha com chave. — Excelente escolha — diz. — A Recolhedora vai ficar feliz. Ela gosta de encerrar contas.',
        'Os cem sacos chegam no dia seguinte, numa caravana de mulas. A aldeia chora em público, que aqui ainda não é crime. Tadeu aperta a mão de {dono} e não consegue falar. A panela, naquela noite, tem trigo.'
      ],
      fx: [{ flag: 'p_carta_vendida' }, { rep: 'povo', v: 2 }],
      op: [
        { t: 'Comer da panela com eles', ir: 'final' },
        { t: 'Ir embora antes que alguém agradeça', ir: 'final' }
      ]
    },
    guardar: {
      txt: [
        '{dono} guarda a carta e dá as costas para a panela. Tadeu não diz nada. Ninguém em Grãoseco diz nada. Eles são bons nisso.',
        'Olavo fecha o livro de contrato com um estalo. — Vou mandar avisar a Recolhedora — diz, sem rancor. — Ela vai querer conhecer você.'
      ],
      fx: [{ rep: 'povo', v: -2 }],
      op: [
        { t: 'Sair da aldeia sem olhar a panela', ir: 'final' },
        { t: 'Deixar as rações que tiver na mesa de Tadeu', fx: [{ tira: 'racao', q: 3 }, { rep: 'povo', v: 1 }], ir: 'final' }
      ]
    },
    assalto: {
      txt: [
        'A carroça de Olavo tomba, e o pão rola pela praça. As crianças de Grãoseco, que não brincam para economizar força, correm. Pela primeira vez em muito tempo, correm.',
        'Olavo, sentado no chão de colete rasgado, olha {dono} com mais pena do que raiva. — Isso dá uma semana — diz. — E eu tenho o seu rosto agora. A Recolhedora também vai ter.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { rep: 'memoria', v: -2 }],
      op: [
        { t: 'Ajudar a repartir o pão', ir: 'final' },
        { t: 'Revistar o livro de Olavo', ir: 'final' }
      ]
    },
    oferecer: {
      txt: [
        '— As suas? — Olavo encosta o funil na têmpora de {dono}, por curiosidade. Escuta. Faz careta de comerciante. — Vale. Não cem sacos, mas vale quarenta. Infância, uns verões, uma primeira vez qualquer. Aceito.',
        'Dói menos do que deveria. Quando acaba, há buracos na cabeça de {dono}, como dentes que faltam, que a língua procura sem querer. Quarenta sacos chegam no dia seguinte. Não dá para o inverno inteiro. Dá para quase.'
      ],
      fx: [{ dom: 'memoria_doada', em: 'dono' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Tentar lembrar o que foi embora', ir: 'final' },
        { t: 'Não tentar', ir: 'final' }
      ]
    },
    final: {
      txt: [
        'O livro de Olavo fica aberto na mesa, e Olavo, por vaidade, nem esconde. Toda carta de lembrança que atravessa fronteira tem de ser registrada no Cartório dos Selos, em Ferrumgard: é um acordo antigo entre Ferro e Sahrim. Lá estão o nome de quem lacrou, o lugar e o mandado.',
        'O Cartório só atende um requerente por vez. Em Ferrumgard, as filas são de um, e as forcas são de cem.'
      ],
      extra: [{ se: { flag: 'p_carta_vendida' }, txt: 'A carta foi para Sahrim numa caixa de vidro. Mas o registro fica em Ferrumgard, e o registro diz para onde ela vai.' }],
      fx: [{ pessoal: 2 }, { missao: 'p_carta', etapa: 2 }, { xp: 400 }, { log: 'O registro da carta de {dono} está no Cartório dos Selos, em Ferrumgard.' }],
      op: [
        { t: 'Partir para Durnhal', fim: true },
        { t: 'Olhar a panela uma última vez', fim: true },
        { t: 'Apagar a tabela de giz de Olavo com a manga', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('p_carta_3', {
  t: 'O Cartório dos Selos',
  nos: {
    ini: {
      txt: [
        'Ferrumgard é uma cidade escavada na montanha, de ruas retas como régua. Na avenida principal, cem forcas, cada uma com uma placa: o crime e o nome. Você lê algumas, porque não dá para não ler. ROUBO DE PÃO. DELAÇÃO FALSA. QUEBRA DE PROMESSA. E uma, mais nova, de metal ainda brilhante: SONEGAÇÃO DE LEMBRANÇA. O corpo pendurado nela ainda mexe os pés.',
        'O Cartório dos Selos fica no fim da avenida: um prédio de pedra sem janelas, porta de ferro e um aviso: UM REQUERENTE POR VEZ. Você entra sozinh{dono.o}. Lá dentro, estantes de ferro até o teto, gavetas numeradas e cheiro de cera de lacre derretida.',
        'A escrivã é uma mulher de óculos de aro de ferro, com o Juramento marcado alto no pescoço, para se ver por cima da gola: Hedviga Prumo. — Selo, número ou nome — diz, sem levantar os olhos.'
      ],
      op: [
        { t: 'Mostrar o lacre da carta', ir: 'registro' },
        { t: 'Dizer o próprio nome', ir: 'registro' }
      ]
    },
    registro: {
      txt: [
        'Hedviga demora. Puxa uma gaveta, outra, um livro, outro. Finalmente para, e pela primeira vez olha para você.',
        '— Papel de lembrança lacrado. Remetente... — Ela vira o livro. É o nome que você sabe. Ver escrito por outra mão, numa letra de cartório, dói de um jeito novo. — Situação: tributo integral voluntário, pago no Oásis dos Vazios, com sonegação de uma unidade. A unidade foi enviada ao portador. Você.',
        '— Pagou tudo — diz Hedviga, e a voz dela, por um segundo, não é de cartório. — Tudo, de livre vontade. Menos isso. — Ela pigarreia, e a voz volta. — A Recolhedora Ise Vel-Amar segue para o Oásis para encerrar a conta: se a unidade sonegada não for entregue ao Arquivo, a remetente será trazida a Ferrumgard para responder na avenida. Há também um mandado contra o portador.'
      ],
      extra: [{ se: { flag: 'p_carta_vendida' }, txt: 'Na margem, uma anotação recente: UNIDADE ADQUIRIDA EM GRÃOSECO E ENVIADA À RECOLHEDORA, QUE A LEVA AO OÁSIS PARA O ENCERRAMENTO.' }],
      op: [
        { t: 'Pedir que ela anule o mandado', ir: 'promessa' },
        { t: 'Roubar a página do livro quando ela for buscar o carimbo', teste: { per: 'prestidigitacao', cd: 16 }, ok: 'final', falha: 'guarda', okFx: [{ flag: 'p_carta_pagina' }] },
        { t: 'Subornar a escrivã (20 po)', se: { ouro: 20 }, mostrar: 'Falta ouro para o suborno.', fx: [{ ouro: -20 }, { flag: 'p_carta_suborno' }], ir: 'final' }
      ]
    },
    promessa: {
      txt: [
        '— Eu não anulo nada — diz Hedviga. — Mas a lei permite uma promessa registrada. O portador jura, aqui, com testemunha e lacre, que entrega a unidade ao Arquivo ou responde por ela antes da próxima lua cheia. O mandado fica suspenso até lá.',
        'Ela aponta a porta, a avenida, as cem forcas. — Ferro não esquece promessa. É a única coisa que Ferro não esquece.'
      ],
      op: [
        { t: 'Jurar', fx: [{ flag: 'p_carta_jurou' }, { rep: 'ferro', v: 1 }], ir: 'final' },
        { t: 'Recusar e sair com o mandado nas costas', fx: [{ flag: 'p_carta_procurado' }], ir: 'final' }
      ]
    },
    guarda: {
      txt: 'Hedviga não grita. Toca uma sineta de ferro, uma vez só. Da porta dos fundos sai um juramentado, devagar, com a espada já fora e o Juramento brilhando no peito.',
      op: [
        { t: 'Lutar entre as estantes de ferro', luta: { inim: [['juramentado', 2]], ok: 'final' }, fx: [{ flag: 'p_carta_procurado' }, { rep: 'ferro', v: -2 }] },
        { t: 'Baixar a arma e aceitar a promessa registrada', ir: 'promessa' }
      ]
    },
    final: {
      txt: [
        'Você sai do Cartório dos Selos com o nome escrito na cabeça, em letra de cartório, por cima da letra que você conhece. A pessoa que escreveu a carta está no Oásis dos Vazios, em Sahrim, vazia de tudo. A Recolhedora vai até lá encerrar a conta.',
        'Na avenida, o corpo da placa nova ainda mexe os pés. Sonegação de lembrança.'
      ],
      extra: [
        { se: { flag: 'p_carta_jurou' }, txt: 'A promessa arde no peito como marca que ainda não foi feita. Lua cheia. Você conta os dias.' },
        { se: { flag: 'p_carta_pagina' }, txt: 'A página do livro está dobrada no bolso. O mandado continua valendo, porque Ferro tem cópia de tudo. Mas agora você também tem.' },
        { se: { flag: 'p_carta_suborno' }, txt: 'Hedviga guardou as moedas sem contar. O mandado vai demorar a chegar à Recolhedora. Uns dias. Talvez bastem.' },
        { se: { flag: 'p_carta_procurado' }, txt: 'Na saída da cidade, um cartaz com o seu rosto já está pregado numa das forcas. Ferro é rápido para essas coisas.' }
      ],
      fx: [{ pessoal: 3 }, { missao: 'p_carta', etapa: 3 }, { xp: 600 }, { log: 'Quem escreveu a carta de {dono} está no Oásis dos Vazios. A Recolhedora vai até lá encerrar a conta.' }],
      op: [
        { t: 'Partir para Sahrim', fim: true },
        { t: 'Parar diante da placa nova e ler o nome do enforcado', fim: true },
        { t: 'Sair de Ferrumgard pelo caminho das minas, longe da avenida', fim: true }
      ]
    }
  }
});

C.cena('p_carta_4', {
  t: 'Quem Escreveu',
  nos: {
    ini: {
      txt: [
        'O Oásis dos Vazios tem o mesmo silêncio de sempre: palmeiras, água verde, gente gentil e vazia andando devagar. {dono} procura de rosto em rosto, sem saber se vai reconhecer.',
        'Reconhece. Claro que reconhece. A pessoa que escreveu a carta está sentada à beira do poço, lavando um pano que já está limpo, com o mesmo jeito de inclinar a cabeça de sempre. Levanta os olhos para {dono} e sorri. É o sorriso que se dá a um estranho educado.',
        '— Eu conheço você? — pergunta, com gentileza. — Desculpe. Eu não conheço ninguém. Me disseram que eu dei tudo, e que dei de boa vontade. Devo ter tido um motivo. Às vezes sinto falta de uma coisa que não sei o que é. Como quando se esquece uma palavra.',
        'Uma sombra cai sobre o poço. Uma mulher de túnica branca, magra, de coque perfeito e um funil de vidro pendurado no cinto como chave: Ise Vel-Amar, Recolhedora do Arquivo. Atrás dela, guardas de manto cor de areia, uma sentinela de vidro e um mago de dedos manchados de tinta.'
      ],
      extra: [
        { se: { flag: 'p_carta_vendida' }, txt: 'Nas mãos da Recolhedora, uma caixa de vidro fechada a chave. Dentro, a carta.' },
        { se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} ficam um passo atrás, entre a Recolhedora e o poço, sem que ninguém peça.' }
      ],
      fx: [{ limpa: 'p_carta_lutou' }],
      op: [
        { t: 'Levantar e ficar entre a Recolhedora e a pessoa', ir: 'ise' },
        { t: 'Continuar sentad{dono.o}, segurando a mão da pessoa', ir: 'ise' }
      ]
    },
    ise: {
      txt: [
        '— Encerramento de conta — diz Ise, educada. — A unidade sonegada, por favor. Se for entregue ao Arquivo, a dívida está paga e a remetente fica aqui, em paz, como os outros. Se não for, a remetente segue comigo para Ferrumgard e responde na avenida. Não é crueldade. É contabilidade.',
        'Ela estende a mão enluvada.'
      ],
      extra: [
        { se: { flag: 'p_carta_vendida' }, txt: 'Ela ergue a caixa de vidro. — Unidade adquirida em Grãoseco. Falta só registrar a entrega, e a conta fecha. Assinatura do portador anterior, por gentileza.' },
        { se: { flag: 'p_carta_jurou' }, txt: 'Ela consulta um caderno. — E consta uma promessa registrada em Ferrumgard. Que conveniente.' }
      ],
      op: [
        { t: 'Lutar para ficar com a carta e com a pessoa', luta: { inim: [['mago_inimigo', 1], ['bandido', 3], ['sentinela_vidro', 1]], ok: 'vitoria' } },
        { t: 'Pedir um minuto para decidir', se: { semFlag: 'p_carta_vendida' }, ir: 'escolha' },
        { t: 'Comprar a carta de volta (60 po)', se: [{ flag: 'p_carta_vendida' }, { ouro: 60 }], fx: [{ ouro: -60 }, { limpa: 'p_carta_vendida' }], ir: 'escolha' },
        { t: 'Entregar a carta, ou assinar a entrega', ir: 'entregar' }
      ]
    },
    vitoria: {
      txt: [
        'Ise Vel-Amar está caída na areia, com o funil quebrado e o coque desfeito. Os guardas fugiram para o deserto. A sentinela de vidro é um monte de cacos que ainda reflete o céu. Ninguém vai cobrar nada hoje. Amanhã, talvez.',
        'A pessoa à beira do poço não se mexeu durante a luta. Continua lavando o pano limpo.'
      ],
      fx: [{ flag: 'p_carta_lutou' }, { limpa: 'p_carta_vendida' }, { rep: 'memoria', v: -2 }],
      op: [
        { t: 'Pegar a carta e sentar de novo ao lado da pessoa', ir: 'escolha' },
        { t: 'Limpar o sangue das mãos antes de tocar nela', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: [
        'A carta está na mão de {dono}. A cera brilha. A pessoa olha para ela sem saber por quê, do jeito que se olha um prato de comida de infância.',
        'Abrir é viver o que está dentro: a última coisa que essa pessoa quis guardar, e que guardou para {dono}. Devolver é deixar que ela beba e lembre, ao menos isso. Queimar é não saber nunca. Entregar é pagar a conta.'
      ],
      extra: [{ se: { semFlag: 'p_carta_lutou' }, txt: 'Ise Vel-Amar espera a três passos, de mão estendida, contando o minuto.' }],
      op: [
        { t: 'Abrir a carta', ir: 'abrir' },
        { t: 'Dar a carta à pessoa que a escreveu', ir: 'devolver' },
        { t: 'Queimar a carta sem abrir', ir: 'queimar' },
        { t: 'Entregar a carta à Recolhedora', se: { semFlag: 'p_carta_lutou' }, ir: 'entregar' }
      ]
    },
    abrir: {
      txt: [
        '{dono} quebra o lacre. Não há palavras, ou há só o nome, duas vezes, a segunda mais devagar. E então a lembrança sobe do papel como vapor de chá e entra pelos olhos.',
        '{dono} vê com os olhos de quem escreveu. Vê {dono}, mais nov{dono.o}, numa tarde qualquer, fazendo uma coisa qualquer: comendo, rindo de bobagem, dormindo de boca aberta. Nada de importante. Nenhuma despedida, nenhuma frase bonita. Só aquilo. E sente o que a pessoa sentia olhando: uma coisa enorme, quieta, que não precisava de nome.',
        'Foi isso que ela guardou. De uma vida inteira, guardou uma tarde qualquer olhando para {dono}. E mandou para longe, para não perder.'
      ],
      extra: [
        { se: { flag: 'p_carta_lutou' }, txt: 'Quando a lembrança acaba, a pessoa está segurando a mão de {dono} sem saber por quê, e não solta. Vai junto, para onde for. Ferro vai procurar. Que procure.' },
        { se: { semFlag: 'p_carta_lutou' }, txt: 'Quando a lembrança acaba, Ise Vel-Amar já fechou o caderno. — Unidade consumida pelo portador. Dívida impagável. — Os guardas levantam a pessoa pelos braços, com cuidado, sem violência. Ela vai sem resistir, olhando para trás, sorrindo para o estranho educado que ficou no poço. Ferrumgard é longe. A avenida tem cem forcas.' }
      ],
      fx: [{ dom: 'p_coragem_lida', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_carta', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} abriu a carta, enfim.' }],
      op: [
        { t: 'Guardar o papel vazio', fim: true },
        { t: 'Deixar o papel na água do poço', fim: true },
        { t: 'Ficar sentad{dono.o} até o sol se pôr', fim: true }
      ]
    },
    devolver: {
      txt: [
        '{dono} põe a carta na mão da pessoa e fecha os dedos dela em volta. Ela quebra o lacre sem entender, como criança abre presente. A lembrança sobe do papel e entra nela.',
        'Os olhos dela mudam. Não se enchem de tudo: de uma coisa só. Ela olha para {dono} como se {dono} tivesse acabado de entrar pela porta depois de muito tempo fora. Diz o nome de {dono}. Uma vez. Depois outra, mais devagar.'
      ],
      extra: [
        { se: { flag: 'p_carta_lutou' }, txt: 'Ela não lembra de mais nada. Nem da própria casa, nem do próprio nome. Lembra de {dono}. Vai junto. Às vezes, à noite, diz o nome de {dono} só para ouvir.' },
        { se: { semFlag: 'p_carta_lutou' }, txt: 'Ise Vel-Amar espera o fim, educada, e depois encosta o funil na têmpora da pessoa. — Unidade recuperada da remetente. Conta encerrada. — A luz escorre para o vidro em menos de um suspiro. A pessoa pisca, sorri para o estranho educado à sua frente e volta a lavar o pano. Está em paz. Está a salvo. Por um minuto, lembrou.' }
      ],
      fx: [{ dom: 'p_carta_devolvida', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_carta', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} devolveu a carta a quem a escreveu.' }],
      op: [
        { t: 'Dizer o próprio nome de volta, devagar', fim: true },
        { t: 'Ir embora antes que a lembrança passe', fim: true }
      ]
    },
    queimar: {
      txt: [
        '{dono} acende o pavio da lamparina do poço e encosta a carta na chama. A cera derrete primeiro, depois o papel, que queima azul, devagar, com cheiro de chuva. Alguma coisa sobe da fumaça, se desfaz e não entra em ninguém.',
        'Nunca vai saber o que estava escrito. É uma liberdade terrível, e é de {dono}.'
      ],
      extra: [
        { se: { flag: 'p_carta_lutou' }, txt: 'A pessoa olha a fumaça subir e chora sem saber por quê. Depois para, e pergunta se {dono} quer ajuda para lavar o pano. Vai junto, se {dono} quiser. Para ela, tanto faz.' },
        { se: { semFlag: 'p_carta_lutou' }, txt: '— Unidade destruída — diz Ise Vel-Amar, sem surpresa. — Dívida impagável. — Os guardas levam a pessoa pelos braços. Ela olha para trás uma vez, para a fumaça, e não sabe por quê.' }
      ],
      fx: [{ dom: 'p_carta_queimada', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_carta', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} queimou a carta sem abrir.' }],
      op: [
        { t: 'Espalhar a cinza na água do poço', fim: true },
        { t: 'Ir embora com cheiro de chuva na roupa', fim: true }
      ]
    },
    entregar: {
      txt: [
        'A carta vai para a mão enluvada de Ise Vel-Amar. Ela guarda numa caixa de vidro, fecha com chave, risca alguma coisa no caderno e sorri pela primeira vez. — Conta encerrada. A remetente fica. Obrigada pela colaboração.',
        'A pessoa continua à beira do poço, lavando o pano limpo, a salvo, vazia para sempre. Nunca vai lembrar de {dono}. {dono} nunca vai saber o que ela quis guardar. As duas vidas continuam. É o que a conta permite.'
      ],
      extra: [{ se: { flag: 'p_carta_vendida' }, txt: 'Ise só pede a assinatura no recibo de Grãoseco, e {dono} assina pela segunda vez a mesma coisa.' }],
      fx: [{ rep: 'memoria', v: 2 }, { dom: 'p_conta_encerrada', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_carta', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} entregou a carta à Recolhedora. Quem a escreveu ficou a salvo, e vazio.' }],
      op: [
        { t: 'Sentar ao lado da pessoa e lavar o pano junto', fim: true },
        { t: 'Ir embora sem olhar para trás', fim: true }
      ]
    }
  }
});
