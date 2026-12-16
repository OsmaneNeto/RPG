/* Crônicas de Vaelmor — Impérios-Pilares (parte 3): o Império dos Espelhos. */
'use strict';
C.arquivo('imperios');

/* ==================== IMPÉRIO DOS ESPELHOS — A Memória ==================== */

const I_MEM_REINA = { imp: 'memoria', v: 'reina' };

C.pnj('i_oth', { n: 'Oth-Ammon, o Sem Rosto', desc: 'Imperador de Sahrim. No lugar do rosto tem uma superfície de prata lisa, e cobra de cada cidadão um ano de lembranças a cada década.' });
C.pnj('i_nahira', { n: 'Nahira Vel-Ammon', desc: 'Herdeira adotada do Imperador Sem Rosto. Lembra de cada segundo da própria vida, e foi escolhida por isso.' });
C.pnj('i_tobiel', { n: 'Tobiel Lacre', desc: 'Arquivista-Mor do Arquivo de Areia, gnomo de óculos grossos. Chama de preservação o que os donos das memórias chamam de roubo.' });
C.pnj('i_ruqa', { n: 'Ruqa, a que Recita', desc: 'Poeta cega que lidera os Lembrantes. Recita em voz alta os nomes que o Imperador apagou.' });
C.pnj('i_basir', { n: 'Basir do Poço', desc: 'Morador do Oásis dos Vazios. Pagou de boa vontade para esquecer os próprios filhos.' });
C.pnj('i_nur', { n: 'Nur e Tami', desc: 'Mãe e filho do Oásis dos Vazios. Ela pagou lembranças demais; ele diz o próprio nome a ela toda manhã.' });

C.efeito('i_lembranca_dada', { n: 'Lembrança Dada', d: '+1 em Carisma. Você entregou um ano de lembranças para que uma mãe não esquecesse o filho.', at: { car: 1 } });

C.missao('i_memoria', {
  n: 'O Tributo das Lembranças', tipo: 'imperio', reg: 'sahrim', nv: 7, grupo: 'qualquer',
  desc: 'Em Sahrim, cada cidadão paga ao Imperador Sem Rosto um ano de lembranças a cada década, e quem paga demais vira um Vazio. Descobrir o que Oth-Ammon faz com as memórias e decidir o que fazer com ele.',
  etapas: [
    'Chegar à Cidade dos Mil Espelhos, a capital de Sahrim.',
    'Ser recebido pelo Imperador Sem Rosto.',
    'Visitar o Arquivo de Areia e descobrir o que se guarda nos frascos.',
    'Escolher com quem conspirar (os Lembrantes, a herdeira Nahira ou a Coroa) e cumprir a sua parte.',
    'Atravessar o Labirinto de Reflexos, nas Dunas de Vidro, até o Espelho Primeiro.',
    'Decidir o destino de Oth-Ammon.'
  ]
});

/* ---------- Ganchos ---------- */
C.acao('oasis_vazios', { t: 'Sentar à beira do Poço Sem Nome', cena: 'i_mem_oasis', se: [{ semFlag: 'i_mem_oasis_visto' }, I_MEM_REINA], missao: 'i_memoria', ico: 'olho' });
C.chegada('mil_espelhos', { cena: 'i_mem_portao', se: [{ semFlag: 'i_mem_entrou' }, I_MEM_REINA] });
C.acao('mil_espelhos', { t: 'Pedir audiência ao Imperador Sem Rosto', cena: 'i_mem_corte', se: [{ flag: 'i_mem_entrou' }, { semFlag: 'i_mem_audiencia' }, I_MEM_REINA], missao: 'i_memoria', ico: 'coroa' });
C.acao('arquivo_areia', { t: 'Pedir para ver as alas do Arquivo', cena: 'i_mem_arquivo', se: [{ flag: 'i_mem_audiencia' }, { semFlag: 'i_mem_arquivo_visto' }, I_MEM_REINA], missao: 'i_memoria', ico: 'porta' });
C.acao('tumulos_sal', { t: 'Descer à câmara dos reis de sal', cena: 'i_mem_tumulos', se: [{ semFlag: 'i_mem_tumulos_visto' }, I_MEM_REINA], ico: 'caveira' });
C.acao('mil_espelhos', { t: 'Decidir com quem conspirar', cena: 'i_mem_conspiracao', se: [{ flag: 'i_mem_audiencia' }, { flag: 'i_mem_arquivo_visto' }, { semFlag: 'i_mem_lado' }, I_MEM_REINA], missao: 'i_memoria', ico: 'mao' });
C.acao('oasis_vazios', { t: 'Procurar os Lembrantes e decidir com quem conspirar', cena: 'i_mem_conspiracao', se: [{ flag: 'i_mem_audiencia' }, { flag: 'i_mem_arquivo_visto' }, { semFlag: 'i_mem_lado' }, I_MEM_REINA], missao: 'i_memoria', ico: 'mao' });
C.acao('dunas_vidro', { t: 'Entrar no Labirinto de Reflexos atrás do Espelho Primeiro', cena: 'i_mem_reflexos', se: [{ semFlag: 'i_mem_no_topo' }, I_MEM_REINA], missao: 'i_memoria', ico: 'porta' });
C.acao('dunas_vidro', { t: 'Atravessar de novo o Espelho Primeiro', cena: 'i_mem_salao', se: [{ flag: 'i_mem_no_topo' }, I_MEM_REINA], missao: 'i_memoria', ico: 'coroa' });

C.chegada('mil_espelhos', { cena: 'i_mem_depois_cidade', se: [{ imp: 'memoria', v: 'morto' }, { semFlag: 'i_mem_depois_cidade' }], uma: true });
C.chegada('oasis_vazios', { cena: 'i_mem_depois_oasis', se: [{ imp: 'memoria', v: 'morto' }, { semFlag: 'i_mem_depois_oasis' }], uma: true });
C.chegada('mil_espelhos', { cena: 'i_mem_depois_coroa', se: [{ imp: 'memoria', v: 'coroado' }, { semFlag: 'i_mem_depois_coroa' }], uma: true });
C.chegada('arquivo_areia', { cena: 'i_mem_depois_reforma', se: [{ imp: 'memoria', v: 'reformado' }, { semFlag: 'i_mem_depois_reforma' }], uma: true });
C.chegada('oasis_vazios', { cena: 'i_mem_depois_aliado', se: [{ imp: 'memoria', v: 'aliado' }, { semFlag: 'i_mem_depois_aliado' }], uma: true });

/* ---------- Rumores ---------- */
C.rumor({ reg: ['terra_magra', 'cinzal', 'vale_putrido'], txt: 'Em Sahrim se paga imposto em lembranças: um ano a cada dez. Quem paga demais vai morar no Oásis dos Vazios e esquece até o próprio nome.', se: I_MEM_REINA, missao: 'i_memoria' });
C.rumor({ reg: 'sahrim', txt: 'Na Cidade dos Mil Espelhos é proibido chorar em público. Os espelhos das ruas mostram o que os outros pagaram de tributo, e às vezes a pessoa se reconhece neles.', se: [{ semFlag: 'i_mem_entrou' }, I_MEM_REINA] });
C.rumor({ reg: 'sahrim', txt: 'Os gnomos do Arquivo de Areia guardam todas as lembranças pagas ao Imperador, em frascos, numa duna petrificada a um dia da capital.', se: [{ flag: 'i_mem_audiencia' }, { semFlag: 'i_mem_arquivo_visto' }, I_MEM_REINA], descobre: 'arquivo_areia' });
C.rumor({ reg: 'sahrim', txt: 'À noite, no Oásis dos Vazios, uma mulher cega recita nomes. Dizem que são nomes que o Imperador apagou, e que quem os escuta não consegue mais esquecer.', se: [{ semFlag: 'i_mem_ruqa' }, I_MEM_REINA] });
C.rumor({ reg: 'cinzal', txt: 'Ninguém em Sahrim sabe dizer por que Qal-Vitra queima. Os catadores juram que os espelhos da capital escurecem quando alguém pergunta.', se: I_MEM_REINA });
C.rumor({ reg: 'sahrim', txt: 'Para lá do Arquivo ficam os Túmulos de Sal, onde estão os reis que vieram antes do Imperador Sem Rosto. Os livros não falam deles. As múmias, dizem, falam.', se: [{ flag: 'i_mem_audiencia' }, { semFlag: 'i_mem_tumulos_visto' }, I_MEM_REINA], descobre: 'tumulos_sal' });
C.rumor({ reg: '*', txt: 'Desde que o Imperador Sem Rosto caiu, a gente esquece as coisas. Um velho do Posto da Brasa esqueceu o nome da mulher no meio de uma frase, e ela, o dele.', se: { imp: 'memoria', v: 'morto' } });

/* ---------- 1. O oásis ---------- */
C.cena('i_mem_oasis', {
  t: 'O Poço Sem Nome',
  nos: {
    ini: {
      txt: [
        'O Oásis dos Vazios é verde e calmo, com tamareiras e um poço de pedra no meio. As pessoas que moram ali sorriem para quem chega, oferecem água, perguntam com educação de onde vem o grupo. Depois perguntam de novo, cinco minutos depois, com o mesmo sorriso.',
        'Perto do poço, uma mulher de uns quarenta anos penteia o cabelo de um menino de dez. Ele fala com ela devagar, como se fala com quem acabou de acordar: — Eu sou o Tami. Sou seu filho. Você se chama Nur. A gente mora na casa da porta azul. — Ela sorri, educada, e responde: — Que menino gentil. De quem você é?',
        'O menino respira fundo e começa de novo. Faz isso toda manhã.'
      ],
      fx: [{ flag: 'i_mem_oasis_visto' }],
      op: [
        { t: 'Perguntar ao menino o que aconteceu', fx: [{ log: 'No Oásis dos Vazios vivem os que pagaram lembranças demais ao Imperador Sem Rosto. Uma mãe já não reconhece o filho.' }], ir: 'tami' },
        { t: 'Sentar perto dos dois e esperar o menino terminar', fx: [{ log: 'No Oásis dos Vazios vivem os que pagaram lembranças demais ao Imperador Sem Rosto. Uma mãe já não reconhece o filho.' }], ir: 'tami' }
      ]
    },
    tami: {
      txt: [
        '— Ela vendeu — diz Tami, sem tirar os olhos da mãe. — Em Sahrim dá para vender lembrança no Bazar de Vidro, se o tributo já está pago. Meu pai morreu, e a gente não tinha pão. Ela vendeu um ano de cada vez. O casamento. A casa velha. A minha primeira palavra. Agora só sobrou um.',
        '— O dia em que eu nasci. É o único que ela ainda tem de mim. Quando ela olha para mim de um jeito diferente, é porque lembrou desse dia. — Ele aperta a mão da mãe. — E hoje é dia de tributo.',
        'Pela estrada do norte chegam três figuras de branco, com espelhos de prata emoldurados presos às costas como escudos. Os coletores de lembrança. Um deles tem uma lista na mão e um nome sublinhado.'
      ],
      op: [{ t: 'Esperar os coletores', ir: 'coletor' }, { t: 'Perguntar a Tami se ele quer ajuda', ir: 'coletor' }]
    },
    coletor: {
      txt: [
        'O coletor-chefe é um homem educado, de voz baixa. — Nur, filha de ninguém, quarenta anos. Tributo da quarta década: um ano. — Ele consulta a lista. — Pelos nossos registros, resta-lhe exatamente um ano de lembranças. É um caso triste, mas o tributo é o tributo.',
        'Tami se põe na frente da mãe. Os coletores nem olham para ele. O espelho de prata nas costas do chefe já está virado para Nur, e no reflexo aparece, borrado, um quarto pequeno, uma parteira, um bebê enrolado em pano azul.'
      ],
      op: [
        { t: 'Oferecer um ano das próprias lembranças no lugar do dela', ir: 'oferta' },
        { t: 'Convencer o coletor a adiar a cobrança', teste: { per: 'persuasao', cd: 14 }, ok: 'adiou', falha: 'cobrou' },
        { t: '[Erudito dos Espelhos] Citar a regra antiga que isenta quem tem um único ano', se: { antecedente: 'erudito' }, teste: { per: 'historia', cd: 12 }, ok: 'adiou', falha: 'cobrou' },
        { t: 'Quebrar o espelho do coletor', luta: { inim: [['reflexo', 1], ['bandido', 2]], ok: 'quebrou', fuga: 'cobrou' } },
        { t: 'Não interferir', ir: 'cobrou' }
      ]
    },
    oferta: {
      txt: 'O coletor ergue as sobrancelhas. — É permitido. Um ano por um ano. Não se escolhe qual: o espelho escolhe. — Ele vira a prata para o grupo. — Quem paga?',
      op: [
        { t: 'Olhar para o espelho', fx: [{ cond: 'esquecido', em: 'escolher' }, { dano: '2d8', t: 'psi', em: 'ator' }, { dom: 'i_lembranca_dada', em: 'ator' }, { flag: 'i_mem_pagou_nur' }, { rep: 'povo', v: 2 }, { xp: 150 }], ir: 'pagou' },
        { t: 'Pensar melhor', ir: 'coletor' }
      ]
    },
    pagou: {
      txt: [
        'O espelho puxa. Não dói como ferida: dói como acordar de um sonho bom e não lembrar do sonho. {ator} sabe que perdeu alguma coisa, um ano inteiro de algum lugar da vida, e não sabe qual. Pode ter sido um verão. Pode ter sido alguém.',
        'No espelho do coletor aparece, por um instante, uma imagem que {ator} não reconhece. Depois some. Nur olha para Tami, e o olhar dela muda. — Tami — diz, como quem acha uma coisa que tinha perdido no bolso. O menino não chora. É proibido em Sahrim. Ele aperta a mão dela com força.'
      ],
      op: [
        { t: 'Tentar lembrar o que foi perdido', fx: [{ dano: '1d6', t: 'psi', em: 'ator' }], ir: 'basir' },
        { t: 'Deixar para lá e sorrir para o menino', ir: 'basir' }
      ]
    },
    adiou: {
      txt: 'O coletor hesita, olha a lista, olha o menino. Risca alguma coisa a lápis. — Dez dias — diz. — Volto em dez dias. Se até lá a dívida tiver dono, o tributo se paga. — Não é salvação. É tempo. Tami agradece com uma reverência funda demais para a idade dele.',
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Prometer a Tami que alguém vai pagar a dívida', ir: 'basir' },
        { t: 'Olhar o coletor ir embora', ir: 'basir' }
      ]
    },
    quebrou: {
      txt: [
        'O espelho do coletor estoura, e do vidro partido sai um reflexo com o rosto errado, que luta como gente e sangra prata. Quando acaba, os coletores que restam fogem pela estrada.',
        'Dos cacos espalhados no chão escapa uma névoa clara, que procura Nur e entra pelos olhos dela. Ela pisca, depois cobre a boca com a mão. Não lembra do filho inteiro: lembra de pedaços, uma tarde, um choro, um cheiro. É mais do que tinha ontem. Os outros Vazios olham para o grupo com medo. Amanhã virão mais coletores, e com escolta.'
      ],
      fx: [{ flag: 'i_mem_coletor_quebrado' }, { rep: 'memoria', v: -2 }, { rep: 'povo', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Ajudar Nur a se sentar', ir: 'basir' },
        { t: 'Juntar os cacos do espelho para que ninguém se corte', ir: 'basir' }
      ]
    },
    cobrou: {
      txt: [
        'O espelho se vira para Nur, e ela olha para ele com curiosidade, como quem olha uma vitrine. O reflexo do quarto pequeno e do bebê de pano azul fica nítido por um instante, e depois fica só no espelho.',
        'Nur pisca. Olha em volta. Olha para o menino que segura a mão dela. — Que menino gentil — diz. — De quem você é?',
        'Tami respira fundo. — Eu sou o Tami — começa, de novo. — Sou seu filho.'
      ],
      op: [
        { t: 'Sentar perto do menino e ouvir ele repetir', ir: 'basir' },
        { t: 'Ir embora do poço', ir: 'basir' }
      ]
    },
    basir: {
      txt: [
        'No fim da tarde, um homem magro de turbante gasto senta ao lado do grupo na beira do poço. Basir. Mora no Oásis há quinze anos. Não é um Vazio como os outros: ele lembra de quase tudo. Quase.',
        '— Eu tive três filhos — diz. — Sei disso porque está escrito num papel que eu guardo. Salteadores, na estrada de Qal-Vitra. Eu paguei de boa vontade para esquecer. O Imperador aceitou dez anos de uma vez, de graça, como caridade.',
        '— Ainda dói, aqui. — Ele bate no peito. — Dói o lugar onde eles estavam. Mas é uma dor sem rosto, e uma dor sem rosto dá para carregar. Vocês, de fora, chamam o Imperador de ladrão. Para mim, ele é o único médico que sabe curar isso.'
      ],
      op: [{ t: 'Ficar para a noite', ir: 'ruqa' }, { t: 'Dizer a Basir que ele foi roubado', ir: 'ruqa' }, { t: 'Não dizer nada', ir: 'ruqa' }]
    },
    ruqa: {
      txt: [
        'À noite, quando os Vazios dormem, alguém começa a recitar do outro lado do poço. É uma mulher cega, de véu, com uma voz rouca de quem fala há muitos anos. Ela diz nomes. Só nomes, um depois do outro, devagar. Nomes de gente, de ruas, de cidades. Alguns fazem o ar ficar frio.',
        '— Ruqa — diz ela, sem parar, quando percebe que alguém escuta. — Dos Lembrantes. A gente guarda o que o Imperador tira, de boca em boca, porque boca ele não alcança. — Ela vira o rosto velado para o grupo. — Vão à capital. Olhem para o Sem Rosto. Depois me contem o que viram no lugar onde deveria estar a cara dele.'
      ],
      fx: [{ flag: 'i_mem_ruqa' }],
      op: [
        { t: 'Prometer voltar e contar', fim: true },
        { t: 'Pedir a Ruqa que recite mais um nome', fim: true },
        { t: 'Ir embora antes do amanhecer', fim: true }
      ]
    }
  }
});

/* ---------- 2. A chegada à capital ---------- */
C.cena('i_mem_portao', {
  t: 'A Cidade que Não Reflete',
  nos: {
    ini: {
      txt: [
        'A Cidade dos Mil Espelhos aparece no horizonte como uma segunda luz do sol. É toda de vidro polido e prata: torres, muralhas, telhados, até as pedras da rua. De perto, dá para ver que nenhum espelho da cidade mostra quem passa diante dele.',
        'Mostram outra coisa. Num muro, um casamento de gente que ninguém conhece. Numa coluna, uma criança dando os primeiros passos. Na fachada de uma loja, um velho morrendo numa cama, cercado de rostos borrados. São as lembranças pagas como tributo, expostas pela cidade como estátuas numa praça.',
        'Na fila do portão, uma mulher para diante de uma coluna e leva a mão à boca. No espelho, uma menina de tranças sopra uma vela de aniversário. A mulher começa a chorar. Em segundos, dois guardas de armadura polida a seguram pelos braços. — Desperdício em via pública — diz um deles, sem raiva. — Um ano de multa.'
      ],
      op: [{ t: 'Chegar ao portão', ir: 'portao' }, { t: 'Desviar dos espelhos e seguir para o portão', ir: 'portao' }]
    },
    portao: {
      txt: 'O oficial do portão tem um espelho de mão preso ao cinto. — Estrangeiros pagam o Pedágio do Dia — explica. — Um dia de lembranças de cada um, à escolha do espelho. Nada que vão sentir falta. Ou quase nada.',
      op: [
        { t: 'Pagar o Pedágio do Dia', fx: [{ dano: '1d4', t: 'psi', em: 'todos' }, { flag: 'i_mem_pagou_dia' }], ir: 'pagou' },
        { t: 'Entrar sem pagar, junto com uma caravana de sal', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'entrou_escondido', falha: 'pego' },
        { t: '[Erudito dos Espelhos] Apresentar as credenciais de pesquisador', se: { antecedente: 'erudito' }, ir: 'credencial' },
        { t: 'Dar meia-volta', fim: true }
      ]
    },
    pagou: {
      txt: 'O espelho de mão roça o rosto de cada um como um pano frio. Depois disso, ninguém do grupo consegue lembrar o que comeu anteontem, nem a conversa daquela noite na estrada. Não parece importante. É isso que dá medo.',
      op: [
        { t: 'Tentar lembrar o que foi perdido', ir: 'dentro' },
        { t: 'Não pensar nisso', ir: 'dentro' }
      ]
    },
    entrou_escondido: {
      txt: 'Entre os sacos de sal e os camelos, ninguém conta cabeças. Do lado de dentro, a caravana se desfaz num mercado, e o grupo se desfaz junto.',
      fx: [{ flag: 'i_mem_clandestinos' }],
      op: [
        { t: 'Comprar uma tâmara no mercado, para disfarçar', fx: [{ ouro: -1 }], ir: 'dentro' },
        { t: 'Sair do mercado o mais rápido possível', ir: 'dentro' }
      ]
    },
    pego: {
      txt: 'Um camelo se assusta, um saco cai, e de repente o oficial está olhando direto para {lider}. — Fraude no pedágio — diz. — A multa é uma semana.',
      op: [
        { t: 'Pagar a multa de uma semana de lembranças', fx: [{ dano: '2d6', t: 'psi', em: 'todos' }, { flag: 'i_mem_pagou_dia' }], ir: 'pagou' },
        { t: 'Pagar 60 po ao oficial para esquecer o assunto', se: { ouro: 60 }, fx: [{ ouro: -60 }], ir: 'dentro' },
        { t: 'Ir embora', fim: true }
      ]
    },
    credencial: {
      txt: 'O oficial lê o selo do Arquivo com respeito. — Pesquisadores não pagam: produzem. Bem-vindos. — E acrescenta, baixando a voz: — Só não pesquisem nada sobre Qal-Vitra. Os espelhos ficam escuros.',
      op: [
        { t: 'Agradecer o aviso', ir: 'dentro' },
        { t: 'Perguntar por que os espelhos escurecem', ir: 'dentro' }
      ]
    },
    dentro: {
      txt: [
        'Por dentro, a cidade é silenciosa como um templo. Ninguém ri alto, ninguém discute, ninguém chora. As pessoas andam olhando os espelhos das ruas de relance, como quem tem medo de se reconhecer num deles. No alto da avenida principal, o Palácio do Sem Rosto brilha tanto que não dá para olhar direto.',
        'No Bazar de Vidro, compra-se e vende-se de tudo, inclusive lembranças: uma tarde de verão por três moedas, um primeiro beijo por vinte, a última conversa com a mãe por quanto alguém quiser pagar.'
      ],
      extra: [{ se: { flag: 'i_mem_pagou_dia' }, txt: 'Numa vitrine do Bazar, num espelho pequeno, aparece por um instante uma fogueira na estrada e um rosto conhecido rindo. É a noite que o grupo pagou no portão. Está à venda.' }],
      fx: [{ flag: 'i_mem_entrou' }],
      op: [
        { t: 'Entrar no Bazar de Vidro', loja: 'espelhos' },
        { t: 'Subir a avenida na direção do palácio', fx: [{ missao: 'i_memoria', etapa: 0 }, { missao: 'i_memoria', etapa: 1 }], fim: true },
        { t: 'Parar diante de um espelho de rua e esperar para ver o que ele mostra', fx: [{ missao: 'i_memoria', etapa: 0 }, { missao: 'i_memoria', etapa: 1 }, { dano: '1d4', t: 'psi', em: 'aleatorio' }], fim: true }
      ]
    }
  }
});

/* ---------- 3. A corte ---------- */
C.cena('i_mem_corte', {
  t: 'O Salão dos Mil Rostos',
  nos: {
    ini: {
      txt: [
        'O Salão dos Mil Rostos é uma sala redonda, de paredes inteiras de espelho, e em cada espelho há um rosto diferente olhando para dentro. Rostos de velhos, de crianças, de soldados, de mulheres de véu. Nenhum se repete, e todos piscam ao mesmo tempo.',
        'No centro, num trono de vidro escuro, está Oth-Ammon. O corpo é de homem alto, envolto em panos brancos e prata. Onde deveria estar o rosto há uma superfície oval de prata polida, lisa, sem olhos, sem boca. Quem olha para ela vê a si mesmo. Os mais velhos da corte dizem que é por isso que ninguém consegue sustentar o olhar do Imperador.',
        'Ao lado do trono, uma moça de vinte anos, de olhos muito atentos, segura um caderno fechado contra o peito: Nahira Vel-Ammon, a herdeira. Do outro lado, um gnomo de óculos de lentes grossas e luvas de algodão: Tobiel Lacre, o Arquivista-Mor.'
      ],
      op: [{ t: 'Aproximar-se do trono', ir: 'fala' }, { t: 'Não olhar para a prata do rosto dele', ir: 'fala' }]
    },
    fala: {
      txt: [
        'Quando Oth-Ammon fala, a voz não é uma só. É a voz de muitas pessoas ao mesmo tempo, velhos e crianças, um coro de lembranças. — Vieram do Oásis — diz o coro. — Viram a mãe que não reconhece o filho. Vieram me chamar de ladrão.',
        '— Agora olhem para Sahrim. Ninguém aqui lembra de uma guerra. Ninguém lembra de uma vingança. Os netos não herdam o ódio dos avós, porque eu tiro o ódio antes que ele passe adiante. Em trezentos anos, Sahrim não teve uma guerra civil, um levante, uma rixa de família que durasse duas gerações. Lembrar é um veneno lento. Eu sou o antídoto.',
        '— E sim, eu apago. Massacres. Traições. A vergonha de povos inteiros. Porque um povo que lembra de tudo nunca para de cobrar. Quem sustenta o meu olhar sabe do que estou falando: cada um carrega alguma coisa que preferia não carregar.'
      ],
      op: [
        { t: 'Perguntar o que ele faz com as lembranças cobradas', ir: 'faz' },
        { t: 'Perguntar onde está o rosto dele', ir: 'rosto' },
        { t: 'Perguntar o que ele quer do grupo', ir: 'servico' }
      ]
    },
    faz: {
      txt: '— Guardo — diz o coro. — O Arquivista cuida dos frascos. Algumas eu exponho nas ruas, para que a cidade veja o que pagou. Outras ninguém precisa ver. — Tobiel ajeita os óculos e não diz nada. Nahira aperta o caderno contra o peito.',
      op: [
        { t: 'Perguntar quais ninguém precisa ver', ir: 'corredor' },
        { t: 'Olhar para Nahira e o caderno dela', ir: 'corredor' }
      ]
    },
    rosto: {
      txt: 'Os mil rostos das paredes param de piscar. — Fui o primeiro a pagar — diz o Imperador, e o coro, por um instante, soa como uma voz só, cansada. — Paguei tudo. Por isso não tenho o que mostrar. Não se pode cobrar dos outros o que não se deu.',
      op: [
        { t: 'Calar', ir: 'corredor' },
        { t: 'Dizer que ele não deu: ele perdeu', ir: 'corredor' }
      ]
    },
    servico: {
      txt: '— Há gente recitando nomes à noite, no Oásis — diz o coro. — Nomes que eu tirei do mundo por um motivo. Chamam a si mesmos de Lembrantes, e a que os lidera é uma poeta cega chamada Ruqa. Tragam-me Ruqa, e eu dou o Selo do Reflexo. Com ele, o Labirinto das Dunas de Vidro se abre, e quem o carrega pode atravessar o Espelho Primeiro até este salão, por dentro. Pouca gente fez esse caminho.',
      fx: [{ flag: 'i_mem_oferta' }],
      op: [
        { t: 'Dizer que vai pensar', ir: 'corredor' },
        { t: 'Perguntar o que acontece com quem é entregue', ir: 'corredor' }
      ]
    },
    corredor: {
      txt: [
        'A audiência termina quando os mil rostos das paredes fecham os olhos ao mesmo tempo.',
        'Na saída, Tobiel caminha ao lado do grupo, com as mãos de luva cruzadas nas costas. — O Arquivo fica a um dia daqui, na duna petrificada do leste — diz, como quem convida para um chá. — Venham ver o que eu guardo. Talvez entendam. — Atrás dele, Nahira passa sem olhar e deixa cair um bilhete: "Jardim de Vidro. Ao pôr do sol."'
      ],
      fx: [{ descobre: 'arquivo_areia' }],
      op: [
        { t: 'Ir ao Jardim de Vidro encontrar Nahira', ir: 'nahira' },
        { t: 'Deixar Nahira para outro dia', ir: 'fim_dia' }
      ]
    },
    nahira: {
      txt: [
        'O Jardim de Vidro é um pátio de flores de cristal soprado que não murcham. Nahira espera sentada num banco, com o caderno no colo. — Eu lembro de tudo — diz, sem cumprimentar. — Cada segundo, desde os dois anos. O cheiro do quarto da minha mãe. A cor do céu no dia em que me trouxeram ao palácio. Foi por isso que ele me escolheu.',
        '— Um dia ele vai se cansar, e eu vou herdar. Não o trono: o rosto. O rosto que ele não tem. Vou receber tudo o que está nos frascos, de uma vez, e depois disso não vai sobrar nada de mim. Eu vi o que ele guarda na ala lacrada do Arquivo, quando era aprendiz. Há um frasco com o nome de uma cidade que ninguém pode dizer. E outro sem nome nenhum, que ele visita sozinho.',
        '— Não quero o rosto dele. Se descobrirem um jeito de eu não precisar herdar, eu ajudo. Com o que for preciso.'
      ],
      fx: [{ flag: 'i_mem_nahira' }],
      op: [
        { t: 'Prometer pensar num jeito', ir: 'fim_dia' },
        { t: 'Perguntar o que está escrito no caderno dela', ir: 'fim_dia' }
      ]
    },
    fim_dia: {
      txt: 'De noite, os espelhos da cidade continuam acesos, mostrando lembranças de gente que dorme. Quem olha muito para eles acaba sonhando a vida dos outros.',
      fx: [{ flag: 'i_mem_audiencia' }, { xp: 250 }],
      op: [
        { t: 'Dormir de costas para os espelhos', fx: [{ missao: 'i_memoria', etapa: 2 }], fim: true },
        { t: 'Ficar acordado olhando as lembranças dos outros', fx: [{ missao: 'i_memoria', etapa: 2 }, { cond: 'esquecido', em: 'aleatorio' }], fim: true }
      ]
    }
  }
});

/* ---------- 4. O Arquivo ---------- */
C.cena('i_mem_arquivo', {
  t: 'O Arquivo de Areia',
  nos: {
    ini: {
      txt: [
        'O Arquivo de Areia foi escavado dentro de uma duna que virou pedra, e por dentro parece não ter fim. Corredores e corredores de prateleiras, do chão ao teto, com frascos de vidro do tamanho de um punho. Dentro de cada frasco, uma névoa colorida que se mexe devagar, como peixe num aquário. Em cada etiqueta, letra miúda: nome, cidade, ano, assunto.',
        'Gnomos de luvas brancas sobem e descem escadas de rodinhas, catalogando. Falam baixo, como numa biblioteca. Um deles carrega uma bandeja com doze frascos novos: "Oásis dos Vazios, tributo da semana."'
      ],
      op: [
        { t: 'Pedir a Tobiel que mostre o Arquivo', ir: 'tobiel' },
        { t: 'Pegar um frasco qualquer da bandeja e olhar contra a luz', fx: [{ flag: 'i_mem_olhou_frasco' }], ir: 'tobiel' }
      ]
    },
    tobiel: {
      txt: [
        'Tobiel Lacre abre os braços para as prateleiras como um jardineiro diante do pomar. — Preservação — diz. — Lá fora, tudo se perde. Aqui, nada. Este frasco é o primeiro dia de chuva em Sahrim em quarenta anos, visto por uma lavadeira. Este é o cheiro de uma padaria que fechou há dois séculos. Sem nós, não existiriam mais em lugar nenhum do mundo.',
        '— Já viram uma cidade esquecer que é cidade? — pergunta ele, de repente, sem sorrir. — Eu já, quando era moço, longe daqui. As pessoas acordaram um dia e não sabiam mais para que servia a praça. Em um ano, não havia mais praça. Não há nada mais frágil que o passado.'
      ],
      extra: [{ se: { flag: 'i_mem_pagou_dia' }, txt: 'Numa prateleira próxima, um gnomo cataloga um frasco pequeno: "Estrangeiros, pedágio do dia." A névoa dentro dele tem a cor de uma fogueira de estrada.' }],
      op: [{ t: 'Pedir para ver a ala lacrada', ir: 'lacrada' }, { t: 'Perguntar o que se perde lá fora', ir: 'lacrada' }]
    },
    lacrada: {
      txt: [
        'No fundo do Arquivo há uma porta de vidro fosco com um selo de prata. Tobiel para na frente dela e cruza as mãos de luva. — Ali ficam as lembranças que o Imperador tirou do mundo inteiro, não de uma pessoa só. Ninguém entra. Nem eu, sem ordem.',
        'Pelo vidro fosco dá para ver formas de frascos grandes, do tamanho de barris. Um deles brilha com uma luz laranja, como brasa. Outro, num nicho só para ele, não tem cor nenhuma.'
      ],
      op: [
        { t: 'Perguntar a Tobiel o que há nos frascos grandes', teste: { per: 'persuasao', cd: 15 }, ok: 'tobiel_conta', falha: 'tobiel_cala' },
        { t: '[Erudito dos Espelhos] Ler as etiquetas pelo vidro fosco', se: { antecedente: 'erudito' }, ir: 'tobiel_conta' },
        { t: 'Abrir o selo de prata à noite, quando os gnomos dormem', teste: { per: 'prestidigitacao', cd: 16 }, ok: 'ala', falha: 'pego' },
        { t: 'Pedir a Nahira que abra a porta, como aprendiz que foi', se: { flag: 'i_mem_nahira' }, ir: 'ala' }
      ]
    },
    tobiel_conta: {
      txt: [
        'Tobiel tira os óculos e limpa as lentes por muito tempo. — O frasco laranja é Qal-Vitra — diz, quase sem som. — Não o incêndio inteiro. A decisão. A noite em que os quatro impérios decidiram juntos acender a cidade com o povo dentro, porque ela se recusou a pagar o tributo. Há trezentos anos ninguém lembra por que Qal-Vitra queima. Este frasco é o porquê.',
        '— O frasco sem cor é do Imperador. É o rosto dele. Tudo o que ele foi antes de pagar tudo. Ele vem aqui sozinho, uma vez por ano, e fica parado diante dele, sem abrir.'
      ],
      fx: [{ flag: 'i_mem_sabe_qalvitra' }],
      op: [
        { t: 'Perguntar se ele já abriu o frasco laranja', ir: 'lacrada2' },
        { t: 'Agradecer a franqueza', ir: 'lacrada2' }
      ]
    },
    tobiel_cala: {
      txt: '— Arquivista não comenta acervo — diz Tobiel, e põe os óculos de volta. A conversa acabou. Mas ele olha para o frasco laranja um instante a mais do que deveria.',
      op: [
        { t: 'Insistir só com o olhar', ir: 'lacrada2' },
        { t: 'Deixar para lá', ir: 'lacrada2' }
      ]
    },
    pego: {
      txt: 'O selo de prata grita quando é tocado, um grito fino de vidro. Em segundos, os corredores se enchem de luz, e uma sentinela de vidro se desprende da parede onde estava encaixada como estátua.',
      op: [
        { t: 'Lutar entre as prateleiras', luta: { inim: [['sentinela_vidro', 1]], ok: 'ala', fuga: 'fugiu' } },
        { t: 'Fugir do Arquivo', ir: 'fugiu' }
      ]
    },
    fugiu: {
      txt: 'Na fuga, um frasco cai e se quebra no chão. A névoa sobe e entra pelo nariz de quem está mais perto: por um instante, {lider} lembra de um dia de chuva em Sahrim, visto pelos olhos de uma lavadeira. Lá fora, o deserto. Os gnomos não perseguem. Anotam.',
      fx: [{ rep: 'memoria', v: -1 }],
      op: [
        { t: 'Correr para a duna', ir: 'saida' },
        { t: 'Pedir desculpas ao gnomo mais próximo', ir: 'saida' }
      ]
    },
    ala: {
      txt: [
        'Dentro da ala lacrada faz frio. Os frascos grandes estão alinhados como sarcófagos, e cada um tem uma etiqueta simples: "A Guerra dos Irmãos." "O Poço de Azhar." "A Primeira Fome." O frasco laranja diz só: "Qal-Vitra." Lá dentro, a névoa se mexe como fogo.',
        'No nicho do fundo, sozinho, o frasco sem cor. A etiqueta, na letra do próprio Imperador, diz: "O que eu fui."'
      ],
      op: [
        { t: 'Levar o frasco de Qal-Vitra', fx: [{ flag: 'i_mem_frasco' }, { rep: 'memoria', v: -1 }, { xp: 150 }], ir: 'lacrada2' },
        { t: 'Destampar o frasco sem cor e olhar dentro', ir: 'sem_cor' },
        { t: 'Sair sem tocar em nada', ir: 'lacrada2' }
      ]
    },
    sem_cor: {
      txt: 'A névoa que sai é cinzenta e fria, e passa pelo rosto de {lider} como uma mão. Por um segundo, há uma rua estreita com cheiro de tinta e de pão, uma tecelã cantando numa janela, um menino de dedos manchados de tinta copiando letras numa tábua. Depois a névoa volta para o frasco sozinha, como se tivesse vergonha. Ninguém sabe o que aquilo quer dizer. Ainda.',
      fx: [{ flag: 'i_mem_viu_sem_cor' }],
      op: [
        { t: 'Guardar a imagem do menino de dedos manchados', ir: 'lacrada2' },
        { t: 'Tampar o frasco com cuidado', ir: 'lacrada2' }
      ]
    },
    lacrada2: {
      txt: [
        'Na saída da ala, Tobiel espera, com as mãos cruzadas. Se viu alguma coisa, não diz. — Tudo o que está aqui existe porque o Imperador cobra — fala ele, por fim. — Pensem nisso antes de quebrar qualquer coisa.',
        'Antes que o grupo vá, ele aponta para o sul, para além das dunas. — Se quiserem saber quem ele era, não procurem nos meus frascos. Procurem nos Túmulos de Sal. Os reis de antes dele foram apagados de toda parte, menos da tumba. Eles ainda lembram.'
      ],
      fx: [{ descobre: 'tumulos_sal' }],
      op: [
        { t: 'Prometer a Tobiel não quebrar nada', ir: 'saida' },
        { t: 'Não prometer nada', ir: 'saida' }
      ]
    },
    saida: {
      txt: 'No Balcão do Arquivo, um gnomo vende frascos de lembranças comuns, espelhos de bolso e amuletos que guardam ecos. Lá fora, o vento canta na duna petrificada.',
      fx: [{ flag: 'i_mem_arquivo_visto' }, { xp: 300 }],
      op: [
        { t: 'Passar no Balcão do Arquivo', loja: 'arquivo' },
        { t: 'Ir embora pela duna, sem olhar para trás', fx: [{ missao: 'i_memoria', etapa: 3 }], fim: true },
        { t: 'Agradecer a Tobiel pela visita, como manda a educação', fx: [{ missao: 'i_memoria', etapa: 3 }, { rep: 'memoria', v: 1 }], fim: true }
      ]
    }
  }
});

/* ---------- 5. Os Túmulos de Sal (opcional) ---------- */
C.cena('i_mem_tumulos', {
  t: 'Os Reis de Sal',
  nos: {
    ini: {
      txt: [
        'A necrópole desce em degraus por dentro de uma montanha de sal branco. As paredes brilham com a luz das tochas, e em todas elas há inscrições raspadas: alguém passou séculos apagando nomes com um cinzel. Sobraram só os buracos onde as letras estavam.',
        'Na câmara mais funda, sete tronos de sal formam um círculo. Em cada um, um rei embalsamado, seco, coberto de cristais, com uma coroa de cobre esverdeado. Quando a tocha entra na câmara, sete cabeças se viram ao mesmo tempo, com um estalo de sal partindo.',
        '— Visitas — diz o do meio, com uma voz de areia. — Faz trezentos anos que só vêm ladrões. Vieram roubar ou vieram perguntar?'
      ],
      fx: [{ flag: 'i_mem_tumulos_visto' }],
      op: [
        { t: 'Ajoelhar e perguntar quem foi o Imperador Sem Rosto', teste: { per: 'historia', cd: 15 }, ok: 'conversa', falha: 'ofendidos' },
        { t: '[Erudito dos Espelhos] Recitar a fórmula de respeito dos escribas antigos', se: { antecedente: 'erudito' }, ir: 'conversa' },
        { t: '[Clérigo] Rezar pelos reis apagados antes de perguntar', se: { classe: 'clerigo' }, teste: { per: 'religiao', cd: 12 }, ok: 'conversa', falha: 'ofendidos' },
        { t: 'Arrancar as coroas de cobre', luta: { inim: [['mumia', 2], ['aparicao', 1]], ok: 'saque', fuga: 'fuga' } }
      ]
    },
    conversa: {
      txt: [
        '— Ele se chamava Ammon — diz o rei do meio. — Só Ammon. Filho de uma tecelã de Qal-Vitra. Tinha dedos manchados de tinta e letra bonita, e copiava os nossos decretos numa tábua. Era o melhor escriba que já tivemos.',
        '— Quando a Morte se partiu, o mundo começou a esquecer. Cidades esqueciam o próprio nome. Pais esqueciam filhos. Ammon descobriu um jeito de guardar o passado, e para guardar precisou de um trono. Para ter o trono, apagou a nós. Não com faca: com esquecimento. Ninguém lá fora lembra que existimos.',
        '— E houve Qal-Vitra — acrescenta outro rei, à esquerda, com uma voz mais fina. — A cidade onde ele nasceu. Quando ela se recusou a pagar, ele concordou com o fogo. Depois apagou de si mesmo que tinha nascido lá. Se alguém disser a ele o nome da mãe dele, talvez ele lembre de que é feito.',
        'O rei do meio estende a mão seca e aponta a saída. — A tecelã se chamava Yanna. Agora vão. E digam a ele que os reis de sal ainda lembram.'
      ],
      fx: [{ flag: 'i_mem_nome' }, { xp: 400 }, { log: 'Nos Túmulos de Sal: Oth-Ammon era Ammon, escriba dos reis antigos, filho de Yanna, uma tecelã de Qal-Vitra.' }],
      op: [
        { t: 'Agradecer aos reis e subir', fim: true },
        { t: 'Dizer em voz alta que eles existiram', fx: [{ rep: 'igreja', v: 1 }], fim: true }
      ]
    },
    ofendidos: {
      txt: 'Os sete reis se levantam dos tronos de uma vez, com um barulho de sal se quebrando. — Ladrões que fingem respeito — diz o do meio. — Os piores.',
      op: [
        { t: 'Lutar', luta: { inim: [['mumia', 2], ['aparicao', 1]], ok: 'saque', fuga: 'fuga' } },
        { t: 'Fugir pelos degraus', ir: 'fuga' }
      ]
    },
    saque: {
      txt: 'Os reis de sal se desfazem em pó branco e cristal. As coroas de cobre valem pouco, mas os anéis valem bem. Nenhum dos sete disse o próprio nome, e agora ninguém mais vai saber.',
      fx: [{ ouro: 200 }, { rep: 'igreja', v: -1 }],
      op: [
        { t: 'Subir com os anéis', fim: true },
        { t: 'Deixar uma das coroas no lugar', fim: true }
      ]
    },
    fuga: {
      txt: '{Voces} sobe{m} os degraus de sal com o eco dos tronos se quebrando lá embaixo. Os reis não seguem. Não saem da tumba há trezentos anos.',
      op: [
        { t: 'Sair da necrópole', fim: true },
        { t: 'Voltar outro dia com mais respeito', fim: true }
      ]
    }
  }
});

/* ---------- 6. A conspiração ---------- */
C.cena('i_mem_conspiracao', {
  t: 'Recitar, Herdar ou Servir',
  nos: {
    ini: {
      txt: [
        'O Palácio do Sem Rosto não tem porta para quem não foi chamado. A entrada verdadeira fica longe, nas Dunas de Vidro: o Espelho Primeiro, no centro de um labirinto de reflexos onde muita gente entrou e não saiu.',
        'Há três jeitos de atravessar. Os Lembrantes de Ruqa sabem de cor o caminho do labirinto, porque recitam os nomes de quem morreu nele, em ordem. Nahira tem o reflexo da herdeira, e o Espelho Primeiro se abre para ele. O Imperador tem o Selo do Reflexo, e o preço dele é Ruqa.'
      ],
      op: [
        { t: 'Pesar cada caminho', ir: 'escolha' },
        { t: 'Já saber qual caminho tomar', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'A Festa do Tributo, quando a cidade inteira paga a década diante do Grande Espelho da praça, é daqui a poucos dias.',
      op: [
        { t: 'Proteger os Lembrantes na Festa do Tributo', se: { flag: 'i_mem_ruqa' }, mostrar: 'É preciso conhecer Ruqa, no Oásis dos Vazios.', ir: 'lembrantes' },
        { t: 'Aceitar a ajuda de Nahira', ir: 'nahira' },
        { t: 'Entregar Ruqa ao Imperador', se: { flag: 'i_mem_ruqa' }, mostrar: 'É preciso saber onde Ruqa recita.', ir: 'coroa' },
        { t: 'Pensar melhor e voltar depois', fim: true }
      ]
    },
    lembrantes: {
      txt: [
        'Na Festa do Tributo, a praça está cheia. A cidade inteira faz fila diante do Grande Espelho, que tem a altura de cinco homens, e cada pessoa paga a sua década olhando para a prata em silêncio. A Guarda Polida vigia de armadura espelhada.',
        'No meio da fila, Ruqa tira o véu e começa a recitar. Depois dela, dez vozes. Depois, trinta. Nomes de ruas que não existem, de vilas que sumiram dos mapas, de gente que ninguém lembra. Cada nome faz alguém na fila parar. Um homem grita o nome da própria aldeia e cai de joelhos. Uma mulher começa a chorar, e outra, e outra. Chorar é proibido. A praça inteira está chorando.',
        'A Guarda Polida avança, e com ela uma sentinela de vidro, abrindo caminho na multidão.'
      ],
      op: [
        { t: 'Segurar a Guarda Polida para que a recitação termine', luta: { inim: [['sentinela_vidro', 1], ['reflexo', 1]], ok: 'recitou', fuga: 'apagada' } },
        { t: 'Tirar Ruqa da praça no meio da confusão', teste: { per: 'furtividade', cd: 15 }, ok: 'recitou', falha: 'apagada' }
      ]
    },
    recitou: {
      txt: [
        'A recitação termina. A Guarda leva alguns Lembrantes, que serão apagados no dia seguinte diante do Grande Espelho, mas Ruqa escapa, e escapa com o grupo. Num porão do bairro dos vidreiros, ela recupera o fôlego e ensina a Canção do Caminho.',
        '— São os nomes de quem morreu no labirinto, na ordem em que morreram — diz. — Cada nome é uma curva. Quem recita certo chega ao Espelho Primeiro. Quem erra um nome vira mais um nome.'
      ],
      fx: [{ flag: 'i_mem_lembrantes' }, { flag: 'i_mem_lado' }, { rep: 'memoria', v: -2 }, { rep: 'povo', v: 2 }, { missao: 'i_memoria', etapa: 4 }, { xp: 500 }],
      op: [
        { t: 'Repetir a Canção do Caminho até decorar', fim: true },
        { t: 'Perguntar a Ruqa quantos Lembrantes foram levados', fim: true }
      ]
    },
    apagada: {
      txt: [
        'A Guarda Polida alcança Ruqa no meio da praça e a arrasta até o Grande Espelho. Enquanto a arrastam, ela recita, alto, para o grupo, a Canção do Caminho: os nomes do labirinto, em ordem, sem errar um.',
        'Diante do Grande Espelho, a voz dela vai ficando fraca. Os nomes saem dela como fumaça e entram na prata. Quando acaba, Ruqa olha em volta, sorri, educada, e diz: — Que dia bonito. Alguém sabe onde eu moro?'
      ],
      fx: [{ flag: 'i_mem_lembrantes' }, { flag: 'i_mem_lado' }, { flag: 'i_mem_ruqa_apagada' }, { rep: 'memoria', v: -2 }, { rep: 'povo', v: 1 }, { missao: 'i_memoria', etapa: 4 }, { xp: 300 }],
      op: [
        { t: 'Repetir a Canção em voz baixa para não esquecer', fim: true },
        { t: 'Dizer a Ruqa onde ela mora', fim: true }
      ]
    },
    nahira: {
      txt: [
        'Nahira recebe o grupo no Jardim de Vidro, com o caderno no colo. — O Espelho Primeiro se abre para o reflexo da herdeira — diz. — Eu vou com vocês até a beira do labirinto e deixo meu reflexo ir na frente. Ele sabe o caminho. Ele é a única parte de mim que já esteve lá.',
        '— O preço é uma promessa. Que, aconteça o que acontecer lá dentro, eu não vou herdar o rosto dele. — Ela segura o caderno com força. — Eu lembro de tudo. Vou lembrar da promessa também.'
      ],
      extra: [{ se: { semFlag: 'i_mem_nahira' }, txt: 'Antes, ela explica: lembra de cada segundo da vida desde os dois anos, e foi por isso que o Imperador a escolheu. Um dia, vai receber tudo o que está nos frascos. Depois disso, não vai sobrar nada dela.' }],
      fx: [{ flag: 'i_mem_nahira' }],
      op: [
        { t: 'Prometer', fx: [{ flag: 'i_mem_pacto_nahira' }, { flag: 'i_mem_lado' }, { missao: 'i_memoria', etapa: 4 }, { xp: 400 }], ir: 'nahira_ok' },
        { t: 'Não prometer nada', ir: 'escolha' }
      ]
    },
    nahira_ok: {
      txt: 'Nahira abre o caderno e escreve a promessa, com data e hora, numa letra pequena e firme. Depois fecha e guarda junto ao peito. — Nas Dunas de Vidro, então. Quando quiserem.',
      op: [
        { t: 'Ir embora do Jardim de Vidro', fim: true },
        { t: 'Pedir a Nahira que escreva também o nome de {voces}', fim: true }
      ]
    },
    coroa: {
      txt: [
        'No Oásis dos Vazios, Ruqa recita sozinha à beira do poço. Ouve os passos do grupo e, depois, os passos da Guarda Polida atrás. Não para de recitar.',
        '— Eu sei — diz, entre um nome e outro. — Só me deixem terminar a lista desta noite. Faltam quarenta nomes. Ninguém mais sabe esses.'
      ],
      op: [
        { t: 'Deixar que ela termine, e depois entregá-la', fx: [{ trevas: 1, em: 'todos' }, { trevas: 1, em: 'lider' }], ir: 'apagamento' },
        { t: 'Desistir e mandar a Guarda embora', fx: [{ rep: 'memoria', v: -1 }], ir: 'escolha' }
      ]
    },
    apagamento: {
      txt: [
        'Ruqa termina a lista. Os últimos quarenta nomes ecoam no Oásis e, por um instante, até os Vazios param de sorrir e escutam.',
        'Na Cidade dos Mil Espelhos, ela é posta diante do Grande Espelho com a praça cheia. Os nomes saem dela como fumaça e entram na prata, milhares, um depois do outro, durante uma hora inteira. Quando acaba, Ruqa sorri, educada, e pergunta onde mora.',
        'O Imperador entrega ao grupo o Selo do Reflexo: um disco de prata sem desenho nenhum, onde não aparece reflexo de ninguém.'
      ],
      fx: [{ flag: 'i_mem_coroa' }, { flag: 'i_mem_lado' }, { flag: 'i_mem_ruqa_apagada' }, { rep: 'memoria', v: 3 }, { rep: 'povo', v: -2 }, { missao: 'i_memoria', etapa: 4 }, { ouro: 200 }, { xp: 400 }, { log: 'Ruqa, a que Recita, foi apagada diante do Grande Espelho. O grupo recebeu o Selo do Reflexo.' }],
      op: [
        { t: 'Pegar o Selo e ir embora', fim: true },
        { t: 'Levar Ruqa até o Oásis', fim: true }
      ]
    }
  }
});

/* ---------- 7. O labirinto ---------- */
C.cena('i_mem_reflexos', {
  t: 'O Labirinto de Reflexos',
  nos: {
    ini: {
      txt: [
        'As Dunas de Vidro foram polidas pelo vento até virarem espelhos, e quem anda entre elas anda entre si mesmo. Cada passo se repete mil vezes nas curvas de vidro, e os reflexos demoram um pouco a imitar, como se pensassem antes.',
        'Lá no centro, meio enterrado na areia cristalizada, há um espelho do tamanho de uma torre, de moldura de pedra negra. O Espelho Primeiro. Entre ele e o grupo, o labirinto.'
      ],
      extra: [
        { se: { nao: { nivel: 6 } }, txt: 'Num dos reflexos, o grupo aparece mais velho, mais marcado, mais forte. O reflexo balança a cabeça, como quem diz: ainda não.' },
        { se: { semFlag: 'i_mem_lado' }, txt: 'Sem a Canção do Caminho, sem o reflexo da herdeira e sem o Selo, o labirinto não leva a lugar nenhum. Só leva para dentro.' }
      ],
      op: [
        { t: 'Recitar a Canção do Caminho dos Lembrantes', se: { flag: 'i_mem_lembrantes' }, mostrar: 'Só os Lembrantes sabem os nomes do caminho.', teste: { per: 'historia', cd: 14, quem: 'melhor' }, ok: 'espelho', falha: 'perdidos' },
        { t: 'Deixar o reflexo de Nahira ir na frente', se: { flag: 'i_mem_pacto_nahira' }, mostrar: 'O Espelho Primeiro se abre para o reflexo da herdeira.', ir: 'reflexo_nahira' },
        { t: 'Erguer o Selo do Reflexo', se: { flag: 'i_mem_coroa' }, mostrar: 'O Selo do Reflexo tem preço, e quem cobra é o Imperador.', ir: 'selo' },
        { t: 'Sair das dunas', fim: true },
        { t: 'Olhar o próprio reflexo até ele piscar primeiro', fx: [{ dano: '1d6', t: 'psi', em: 'ator' }], fim: true }
      ]
    },
    perdidos: {
      txt: 'Um nome sai errado. A curva seguinte não leva aonde deveria. De repente, os reflexos param de imitar e saem do vidro, com os rostos de {voces}, só que errados: um sorriso torto demais, um olhar parado demais.',
      op: [{ t: 'Lutar contra os próprios reflexos', luta: { inim: [['reflexo', 3]], ok: 'espelho', fuga: 'sai' } }, { t: 'Correr para fora do labirinto', ir: 'sai' }]
    },
    reflexo_nahira: {
      txt: 'Na beira das dunas, Nahira para e olha para o vidro. O reflexo dela não para: continua andando, sozinho, para dentro do labirinto, e olha para trás chamando. Seguir o reflexo de outra pessoa é como andar dentro da cabeça dela. Cada curva traz uma lembrança da infância de Nahira, nítida demais.',
      op: [{ t: 'Seguir sem se perder nas lembranças dela', teste: { sv: 'sab', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '2d8', t: 'psi' }], ok: 'espelho', falha: 'espelho' }, { t: 'Fechar os olhos e seguir pela voz do reflexo', teste: { per: 'percepcao', cd: 15, quem: 'melhor' }, ok: 'espelho', falha: 'perdidos' }]
    },
    selo: {
      txt: 'O Selo do Reflexo não reflete nada, e as dunas respeitam isso. Os caminhos do labirinto se endireitam diante dele, e os reflexos do grupo baixam os olhos, como criados.',
      op: [
        { t: 'Seguir o caminho aberto', ir: 'espelho' },
        { t: 'Olhar os reflexos baixarem os olhos', ir: 'espelho' }
      ]
    },
    espelho: {
      txt: [
        'O Espelho Primeiro não mostra o grupo. Mostra uma sala de vidro negro, do outro lado, e uma figura alta de costas, derramando alguma coisa de um frasco na superfície do espelho. Quando a prata é tocada, ela cede como água morna.',
        'Atravessar é como lembrar de uma coisa esquecida: um tranco, um frio, e depois a certeza de que sempre se soube.'
      ],
      fx: [{ flag: 'i_mem_no_topo' }],
      op: [{ t: 'Atravessar o Espelho Primeiro', fx: [{ missao: 'i_memoria', etapa: 5 }, { xp: 300 }], cena: 'i_mem_salao' }, { t: 'Atravessar de olhos fechados', fx: [{ missao: 'i_memoria', etapa: 5 }, { xp: 300 }], cena: 'i_mem_salao' }]
    },
    sai: {
      txt: '{Voces} corre{m} pelas dunas sem olhar para os lados, até o vidro virar areia de novo. Lá atrás, os reflexos voltam para dentro das dunas, devagar, como quem tem todo o tempo do mundo.',
      op: [
        { t: 'Sair das dunas', fim: true },
        { t: 'Descansar à sombra de uma pedra', fim: true }
      ]
    }
  }
});

/* ---------- 8. O confronto ---------- */
C.cena('i_mem_salao', {
  t: 'O Salão Sem Reflexo',
  nos: {
    ini: {
      txt: [
        'Do outro lado, a sala é de vidro negro e fosco, sem um único reflexo. A única coisa que brilha é o próprio Espelho Primeiro, visto por trás: e por trás ele não mostra sala nenhuma. Mostra o mundo. Cidades, rostos, batalhas, uma criança correndo num campo de trigo há mil anos, uma rainha chorando, um mapa que ninguém mais desenha. Tudo ao mesmo tempo, em camadas, como páginas de um livro aberto contra a luz.',
        'Oth-Ammon está de pé diante dele, com um frasco do Arquivo na mão, derramando a névoa na prata. — Chegaram pelo caminho certo — diz o coro de vozes. — Então vou dizer o que ninguém em Sahrim sabe.',
        '— Isto é um Pilar. Quando a Morte se partiu, o esquecimento entrou no mundo pela ferida. As cidades esqueciam o próprio nome, as mães esqueciam os filhos entre a porta e a mesa, o passado se desfazia como areia molhada. Quatro de nós fizeram pacto para segurar o que sobrou. Eu seguro a Memória. Não a de Sahrim: a de toda parte. Vocês lembram da infância porque este espelho come. O tributo é a comida. Um ano em dez, para que os outros nove existam para sempre.',
        '— Se este espelho rachar, o mundo começa a esquecer. Primeiro as coisas pequenas. Depois as grandes. Depois os nomes. Agora façam o que vieram fazer.'
      ],
      extra: [
        { se: { flag: 'i_mem_frasco' }, txt: 'Na bolsa de {lider}, o frasco de Qal-Vitra brilha laranja através do couro. O Imperador vira a superfície de prata do rosto na direção dele e fica parado.' },
        { se: { flag: 'i_mem_pacto_nahira' }, txt: 'O reflexo de Nahira atravessou junto e está parado num canto da sala, olhando. O Imperador o reconhece. — Minha herdeira manda o reflexo — diz o coro, e soa quase orgulhoso.' },
        { se: { flag: 'i_mem_coroa' }, txt: '— Meus caçadores de poetas. Vieram buscar a recompensa?' },
        { se: { flag: 'i_mem_lembrantes' }, txt: 'Quem recitou a Canção do Caminho ainda tem os nomes na boca. Os reflexos da sala não conseguem se formar perto dela.' }
      ],
      fx: [{ log: 'Oth-Ammon é um dos quatro Pilares: o Espelho Primeiro sustenta a Memória do mundo inteiro.' }],
      op: [
        { t: 'Pôr a mão na arma', ir: 'escolha' },
        { t: 'Olhar o mundo no espelho mais um instante', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'A prata lisa do rosto do Imperador espera. Nela, cada um vê a si mesmo, e não gosta muito.',
      op: [
        { t: 'Lutar contra o Imperador Sem Rosto', se: { semFlag: 'i_mem_lembrantes' }, luta: { inim: [['imp_memoria', 1], ['reflexo', 2]], ok: 'vencido', fuga: 'fuga', derrota: 'derrota', titulo: 'O Salão Sem Reflexo' } },
        { t: 'Lutar contra o Imperador Sem Rosto', se: { flag: 'i_mem_lembrantes' }, luta: { inim: [['imp_memoria', 1], ['reflexo', 1]], ok: 'vencido', fuga: 'fuga', derrota: 'derrota', titulo: 'O Salão Sem Reflexo' } },
        { t: 'Abrir diante dele o frasco de Qal-Vitra', se: [{ flag: 'i_mem_frasco' }, { semFlag: 'i_mem_frasco_aberto' }], mostrar: 'Seria preciso algo que ele mesmo apagou, guardado na ala lacrada do Arquivo.', fx: [{ flag: 'i_mem_frasco_aberto' }], ir: 'frasco' },
        { t: 'Pagar o tributo de boa vontade e servir ao Imperador', ir: 'alianca' },
        { t: 'Voltar pelo Espelho Primeiro', fim: true }
      ]
    },
    frasco: {
      txt: [
        'A névoa laranja sai do frasco devagar e se espalha pela sala de vidro negro como fumaça de incêndio. Nela aparecem quatro figuras numa tenda, à noite, discutindo. Um homem de armadura com um martelo. Uma mulher que é metade árvore. Uma mulher molhada, com água até o queixo. E um homem alto de rosto de prata, que concorda com a cabeça.',
        'Depois a cidade queimando. Gente correndo pelas ruas de vidro que derrete. Uma janela de tecelã, com o tear pegando fogo.',
        'Oth-Ammon recua um passo. O coro de vozes se desencontra, como um coral que perdeu o maestro. — Eu não... — dizem as mil vozes, e não terminam.'
      ],
      op: [
        { t: 'Dizer a ele o nome dele: Ammon, filho de Yanna, a tecelã de Qal-Vitra', se: { flag: 'i_mem_nome' }, mostrar: 'Faltaria dizer a ele quem ele era. Os reis de sal sabem.', teste: { per: 'persuasao', cd: 18 }, ok: 'reforma', falha: 'recusa' },
        { t: '[Bardo] Cantar para ele a Canção do Caminho dos Lembrantes', se: [{ classe: 'bardo' }, { flag: 'i_mem_lembrantes' }], teste: { per: 'atuacao', cd: 18 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Insistir só com o frasco: ele precisa lembrar o que fez', teste: { per: 'persuasao', cd: 22 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Esperar em silêncio que ele termine a frase', ir: 'recusa' }
      ]
    },
    recusa: {
      txt: 'O coro se recompõe, voz por voz, até ficar inteiro de novo. — Eu já sabia — diz. — Eu apaguei porque sabia. Um Pilar não pode lembrar de tudo o que fez para continuar de pé. Escolham outra coisa.',
      op: [
        { t: 'Calar', ir: 'escolha' },
        { t: 'Dizer que ele esqueceu para não sentir', ir: 'escolha' }
      ]
    },
    reforma: {
      txt: [
        'O Imperador cai de joelhos diante do Espelho Primeiro. Na superfície de prata onde deveria haver um rosto, pela primeira vez, alguma coisa se forma: uma sombra de olhos, um começo de boca, uma mancha de tinta num queixo de menino.',
        '— Yanna — diz uma voz só. Não um coro. Uma voz de homem, rouca, que não é usada há mil anos. — Minha mãe se chamava Yanna. Eu deixei queimar o tear dela.',
        'Quando ele se levanta, fala com a voz nova. — O Espelho precisa comer. Não vai mais comer dos vivos. Que coma o que eu guardei: o Arquivo inteiro, frasco por frasco. Os Vazios não vão ter as lembranças de volta; vão virar chão para que os outros não paguem mais. E o que eu apaguei do mundo volta para o mundo. Qal-Vitra, a Guerra dos Irmãos, tudo. Que lembrem. Que cobrem.',
        'Mas o Espelho pede uma testemunha, alguém de fora que pague primeiro para que a mudança aconteça. A prata do rosto meio formado se vira para {ator}. — A lembrança que você mais ama. Só uma. Para que eu não esqueça quem me fez lembrar.'
      ],
      op: [
        { t: 'Entregar a lembrança mais amada', fx: [{ cond: 'esquecido', em: 'ator' }, { dano: '4d10', t: 'psi', em: 'ator' }, { imp: 'memoria', v: 'reformado' }, { missao: 'i_memoria', fim: 'concluida' }, { item: 'espelho_bolso' }, { rep: 'povo', v: 2 }, { rep: 'memoria', v: 1 }, { xp: 1800 }, { log: 'Oth-Ammon lembrou do próprio nome. O tributo das lembranças acabou: o Espelho Primeiro agora come o Arquivo. {ator} entregou a lembrança que mais amava.' }], ir: 'reforma_fim' },
        { t: 'Fechar os olhos e deixar o Espelho escolher', fx: [{ cond: 'esquecido', em: 'ator' }, { dano: '4d10', t: 'psi', em: 'ator' }, { imp: 'memoria', v: 'reformado' }, { missao: 'i_memoria', fim: 'concluida' }, { item: 'espelho_bolso' }, { rep: 'povo', v: 2 }, { rep: 'memoria', v: 1 }, { xp: 1800 }, { log: 'Oth-Ammon lembrou do próprio nome. O tributo das lembranças acabou: o Espelho Primeiro agora come o Arquivo. {ator} entregou a lembrança que mais amava.' }], ir: 'reforma_fim' }
      ]
    },
    reforma_fim: {
      txt: 'Dói como uma porta fechando dentro da cabeça. {ator} sabe que amava alguma coisa mais do que tudo, e não sabe o quê. Ammon entrega a {ator} um espelho de bolso, simples, de moldura gasta. — Era da minha mãe — diz. — Agora eu lembro. Use para ver o que os outros escondem. Vai precisar: amanhã Sahrim inteira vai lembrar do que fez.',
      extra: [{ se: { flag: 'i_mem_pacto_nahira' }, txt: 'O reflexo de Nahira, no canto da sala, sorri pela primeira vez. Ninguém vai herdar o rosto de ninguém. Ammon tem o seu.' }],
      op: [
        { t: 'Voltar pelo Espelho Primeiro', fim: true },
        { t: 'Ficar com Ammon enquanto ele lembra do resto', fim: true }
      ]
    },
    vencido: {
      txt: [
        'Oth-Ammon cai de joelhos com a superfície de prata do rosto rachada de lado a lado. Pela rachadura escorre uma luz branca que não ilumina, e do corpo dele escapam vozes, uma por uma, como pássaros saindo de uma gaiola aberta. O Espelho Primeiro estremece.',
        '— Se eu morrer, o espelho racha — diz o coro, cada vez menor. — E o mundo começa a esquecer. Ou alguém põe o rosto no lugar do meu e paga o que eu pagava. Decidam enquanto ainda lembram de mim.'
      ],
      op: [
        { t: 'Matar Oth-Ammon e deixar o Espelho rachar', ir: 'morte' },
        { t: 'Matar Oth-Ammon e assumir o lugar dele: alguém do grupo entrega o próprio rosto', fx: [{ imp: 'memoria', v: 'coroado', em: 'escolher' }, { missao: 'i_memoria', fim: 'concluida' }, { ouro: 300 }, { xp: 1800 }, { log: 'Oth-Ammon morreu. {ator} entregou o próprio rosto ao Espelho Primeiro e se tornou o novo Pilar da Memória.' }], ir: 'coroa' },
        { t: 'Poupá-lo, se ele acabar com o tributo', se: { flag: 'i_mem_frasco' }, mostrar: 'Ele não aceita condição de quem não tem nada para fazê-lo lembrar.', teste: { per: 'intimidacao', cd: 17 }, ok: 'reforma', falha: 'vencido_recusa' }
      ]
    },
    vencido_recusa: {
      txt: '— Ameaça não faz ninguém lembrar — diz o coro, já muito fraco. — Só faz esquecer mais depressa. Terminem.',
      op: [
        { t: 'Matar Oth-Ammon e deixar o Espelho rachar', ir: 'morte' },
        { t: 'Matar Oth-Ammon e assumir o lugar dele: alguém do grupo entrega o próprio rosto', fx: [{ imp: 'memoria', v: 'coroado', em: 'escolher' }, { missao: 'i_memoria', fim: 'concluida' }, { ouro: 300 }, { xp: 1800 }, { log: 'Oth-Ammon morreu. {ator} entregou o próprio rosto ao Espelho Primeiro e se tornou o novo Pilar da Memória.' }], ir: 'coroa' }
      ]
    },
    morte: {
      txt: [
        'O último golpe parte a prata do rosto em dois. Por baixo não há rosto nenhum: há um vazio liso, como o fundo de um poço seco. O corpo leva muito tempo para parar de se mexer, mas as vozes vão embora antes, e quando a última sai, o Espelho Primeiro racha de cima a baixo com um som de gelo quebrando num lago.',
        'Por toda a Cidade dos Mil Espelhos, os espelhos das ruas estouram ao mesmo tempo. As lembranças pagas saem deles como névoa e voam, procurando os donos, os vivos e os que já morreram.',
        'Longe dali, numa vila de Brumafunda, uma mulher para na porta de casa e não lembra por que saiu. Em Ferrumgard, um escrivão olha uma página e não reconhece a própria letra. No mundo inteiro, o passado ficou um pouco mais fino.'
      ],
      extra: [{ se: { flag: 'i_mem_pacto_nahira' }, txt: 'O reflexo de Nahira se desfaz no canto da sala. Ela não vai herdar rosto nenhum. Não há mais rosto para herdar.' }],
      fx: [{ imp: 'memoria', v: 'morto' }, { sino: 1 }, { missao: 'i_memoria', fim: 'concluida' }, { item: 'anel_protecao' }, { ouro: 300 }, { xp: 1800 }, { rep: 'memoria', v: -4 }, { log: 'Oth-Ammon morreu e o Espelho Primeiro rachou. O mundo começou a esquecer.' }],
      op: [
        { t: 'Voltar pelo Espelho rachado', fim: true },
        { t: 'Pegar um caco da prata do rosto dele', fim: true }
      ]
    },
    coroa: {
      txt: [
        'Quando {ator} encosta no Espelho Primeiro, o rosto de {ator} começa a ir embora. Não dói. Primeiro some uma pinta, depois uma cicatriz, depois a forma do nariz, a cor dos olhos, até restar uma superfície lisa de prata onde quem olha vê a si mesmo.',
        'Junto com o rosto, vão as lembranças que o formaram. Não todas: as primeiras. O cheiro da casa da infância. A voz de quem cantava para {ator} dormir. No lugar delas, chegam outras, milhões, de gente que {ator} nunca conheceu. O Espelho se fecha. A rachadura some.',
        'E o Espelho, com a voz de mil pessoas, pergunta de onde vai vir o tributo da próxima década.'
      ],
      extra: [{ se: { flag: 'i_mem_pacto_nahira' }, txt: 'O reflexo de Nahira olha o novo Pilar por muito tempo. A promessa foi cumprida: ela não vai herdar o rosto. Outra pessoa herdou.' }],
      op: [
        { t: 'Olhar no Espelho e procurar o próprio rosto', fim: true },
        { t: 'Pedir aos companheiros que digam o seu nome em voz alta', fim: true }
      ]
    },
    alianca: {
      txt: [
        '— Paguem — diz o coro, sem triunfo. — Um ano de cada. Quem paga de boa vontade não vira Vazio: vira parte do que se guarda.',
        'O Imperador vira a prata do rosto para cada um, um por um. A sensação é de esvaziar um bolso que nunca se soube que estava cheio. Quando acaba, cada um tem um buraco do tamanho de um ano em algum lugar da vida, e o Espelho Primeiro brilha um pouco mais forte.',
        '— Agora o que vocês viram aqui não sai daqui — diz Oth-Ammon. — Se saísse, eu saberia. Eu sempre sei.'
      ],
      extra: [
        { se: { flag: 'i_mem_pacto_nahira' }, txt: 'O reflexo de Nahira, no canto, para de olhar. Ela vai herdar o rosto, um dia. Ela lembra da promessa. Vai lembrar para sempre.' },
        { se: { flag: 'i_mem_lembrantes' }, txt: 'Lá fora, os Lembrantes que sobraram vão ser apagados um a um diante do Grande Espelho. Ruqa sabia que o grupo podia mudar de lado.' }
      ],
      fx: [{ cond: 'esquecido', em: 'todos' }, { dano: '2d6', t: 'psi', em: 'todos' }, { imp: 'memoria', v: 'aliado' }, { missao: 'i_memoria', fim: 'concluida' }, { item: 'amuleto_ecos' }, { rep: 'memoria', v: 3 }, { rep: 'povo', v: -2 }, { trevas: 1, em: 'todos' }, { xp: 1400 }, { log: 'O grupo pagou o tributo de boa vontade e jurou servir a Oth-Ammon. O Espelho Primeiro continua comendo.' }],
      op: [
        { t: 'Voltar pelo Espelho Primeiro', fim: true },
        { t: 'Curvar-se diante do Imperador antes de ir', fx: [{ rep: 'memoria', v: 1 }], fim: true }
      ]
    },
    fuga: {
      txt: '{Voces} se joga{m} de volta pelo Espelho Primeiro e cai{m} na areia de vidro das dunas, com o coro rindo baixinho do outro lado. — Voltem — diz ele. — Vocês vão esquecer o medo antes de esquecer o caminho.',
      op: [
        { t: 'Sair das dunas', fim: true },
        { t: 'Olhar para trás uma vez', fim: true }
      ]
    },
    derrota: {
      txt: [
        '{Voces} acorda{m} à beira do Poço Sem Nome, no Oásis dos Vazios, sem lembrar como chegou ali. Sem lembrar de muita coisa. Há buracos inteiros nos últimos meses, e alguns mais antigos.',
        'Uma mulher de quarenta anos e um menino de dez estão sentados perto, pacientes. — Vocês se chamam assim — diz o menino, e diz os nomes, um por um, devagar, como quem já fez isso muitas vezes. — Eu sou o Tami. Ela é a Nur. A gente cuida de quem chega esquecido.'
      ],
      fx: [{ cond: 'esquecido', em: 'todos' }, { dano: '2d10', t: 'psi', em: 'todos' }, { ouro: -100 }, { dias: 5 }, { viajar: 'oasis_vazios' }],
      op: [
        { t: 'Agradecer a Tami e Nur', fim: true },
        { t: 'Pedir a Tami que repita os nomes mais uma vez', fim: true }
      ]
    }
  }
});

/* ---------- Depois dos Espelhos ---------- */
C.cena('i_mem_depois_cidade', {
  t: 'A Cidade que Chora',
  nos: {
    ini: {
      txt: [
        'A Cidade dos Mil Espelhos tem o chão coberto de vidro. Todos os espelhos das ruas estouraram na mesma noite, e as lembranças que estavam neles voltaram para os donos. Para os vivos, de uma vez. Para os mortos, para ninguém: ficaram no ar, como fumaça que não sobe.',
        'E voltou também o que o Imperador tinha tirado do mundo. Sahrim inteira lembra agora de Qal-Vitra: que o exército de Sahrim levou as tochas junto com os outros três, e por quê. Na praça, a multidão arrasta para fora de casa os netos dos generais daquela noite. Uns gnomos do Arquivo que estavam na cidade foram cercados num beco e chamados de ladrões.',
        'E todo mundo chora. Na rua, nas janelas, nas escadas. Pela primeira vez em trezentos anos, ninguém é preso por isso. Uma mulher sentada nos cacos aperta as mãos contra o peito: acaba de lembrar de uma filha que ela pagou como tributo há vinte anos. A filha morreu de febre. Ela tinha esquecido. Agora não esquece mais.'
      ],
      extra: [{ se: [{ flag: 'i_mem_lembrantes' }, { semFlag: 'i_mem_ruqa_apagada' }], txt: 'No degrau do palácio vazio, Ruqa recita os nomes de Qal-Vitra em voz alta, e dessa vez a cidade inteira repete.' }],
      fx: [{ flag: 'i_mem_depois_cidade' }],
      op: [
        { t: 'Tirar os gnomos do beco antes que a multidão chegue a eles', teste: { per: 'intimidacao', cd: 15 }, ok: 'gnomos_salvos', falha: 'gnomos_mortos' },
        { t: 'Deixar a cidade cobrar o que agora lembra', ir: 'gnomos_mortos' },
        { t: 'Juntar a prata dos espelhos quebrados enquanto ninguém olha', fx: [{ ouro: 150 }, { trevas: 1, em: 'escolher' }], ir: 'prata' },
        { t: 'Sentar ao lado da mulher nos cacos', ir: 'mulher' }
      ]
    },
    gnomos_salvos: {
      txt: 'A multidão para diante de quem quebrou o Imperador. Os gnomos saem do beco de mãos dadas, de luvas brancas sujas de sangue, e fogem pela estrada do leste. Atrás deles, a praça continua: os netos dos generais não tiveram ninguém para tirá-los de beco nenhum.',
      fx: [{ rep: 'povo', v: -1 }, { xp: 250 }],
      op: [
        { t: 'Voltar à praça e tentar mais', fx: [{ dano: '2d6', t: 'cont', em: 'todos' }, { rep: 'povo', v: -1 }], fim: true },
        { t: 'Ir embora de Sahrim', fim: true }
      ]
    },
    gnomos_mortos: {
      txt: 'A multidão faz o que trezentos anos de esquecimento ensinaram que ela nunca faria. Não há forca em Sahrim: há os cacos de vidro do chão, e há mãos. Quando acaba, a praça fica em silêncio por um tempo. Depois alguém começa a chorar de novo, porque lembrou de mais uma coisa.',
      op: [
        { t: 'Ir embora da cidade', fim: true },
        { t: 'Ajudar a recolher os corpos da praça', fx: [{ rep: 'igreja', v: 1 }, { dias: 1 }], fim: true }
      ]
    },
    prata: {
      txt: 'A prata dos espelhos é fina e pesa pouco, mas há muita. No fundo de um caco maior, ainda preso na moldura, há uma lembrança que não voltou para ninguém: um velho ensinando um menino a escrever numa tábua. O dono deve ter morrido.',
      op: [
        { t: 'Guardar o caco com a lembrança', fim: true },
        { t: 'Quebrar o caco para que ela vá embora', fim: true }
      ]
    },
    mulher: {
      txt: '— Vinte anos — diz a mulher, sem olhar para ninguém. — Vinte anos eu vivi sem ela, e vivi bem. Agora eu sei que ela existiu. — Ela segura a mão de quem sentou ao lado. — Não sei se agradeço ou se cuspo. Faço as duas coisas amanhã.',
      op: [
        { t: 'Ficar com ela até o anoitecer', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Perguntar o nome da filha', fim: true }
      ]
    }
  }
});

C.cena('i_mem_depois_oasis', {
  t: 'O Oásis que Lembra',
  nos: {
    ini: {
      txt: [
        'No Oásis dos Vazios, ninguém mais sorri daquele jeito educado e vazio. Os moradores andam pelas tamareiras como gente que acordou numa casa estranha e descobriu que a casa é sua. Alguns riem. Muitos choram. Um velho grita o nome da esposa do alto de um muro, sem parar.',
        'Perto do poço, Nur penteia o cabelo de Tami e chora sem conseguir terminar uma frase. Lembra de tudo: o parto, a primeira palavra, o pai. Tami não chora. Está ocupado demais segurando a mão dela.',
        'E o Oásis lembrou também o próprio nome. Era o Poço de Azhar. Há trezentos anos, os soldados de Sahrim afogaram ali dentro, um por um, os moradores que se recusaram a pagar o tributo. Ninguém mais quer beber da água.',
        'Basir vem até o grupo com o papel dobrado na mão, o papel onde estavam escritos os nomes dos filhos. Agora ele não precisa ler. — Eu tinha escolhido esquecer — diz. — Era a única coisa que eu tinha escolhido na vida. — E sai andando na direção do deserto, sem água, sem turbante.'
      ],
      fx: [{ flag: 'i_mem_depois_oasis' }],
      op: [
        { t: 'Ir atrás de Basir no deserto', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'basir_volta', falha: 'basir_some' },
        { t: 'Deixar Basir ir, como ele escolheu', ir: 'basir_some' },
        { t: 'Ficar com Nur e Tami', ir: 'nur' }
      ]
    },
    basir_volta: {
      txt: 'O rastro dele é fácil de seguir e difícil de alcançar. Ele está sentado numa duna, olhando para o sol que se põe. Não aceita voltar. Aceita água. Fica ali, sentado com {voces}, e diz os nomes dos três filhos em voz alta, um por um, pela primeira vez em quinze anos. Depois pede para ficar sozinho até de manhã.',
      fx: [{ rep: 'povo', v: 1 }, { xp: 200 }],
      op: [
        { t: 'Deixar água e comida perto dele e voltar', fim: true },
        { t: 'Ficar de vigia, de longe, a noite inteira', fx: [{ dias: 1 }], fim: true }
      ]
    },
    basir_some: {
      txt: 'Basir vira um ponto escuro na areia, depois um risco, depois nada. Ninguém no Oásis vai atrás. Cada um tem a sua lembrança nova para carregar.',
      op: [
        { t: 'Voltar para perto do poço', ir: 'nur' },
        { t: 'Ir embora do Oásis', fim: true }
      ]
    },
    nur: {
      txt: [
        'Nur aperta o rosto de Tami entre as mãos. — Você me disse o seu nome toda manhã — diz. — Toda manhã, por três anos. Eu lembro de todas.',
        'Tami sorri. Depois franze a testa, como quem procura uma palavra na ponta da língua. — Mãe — diz. — Como é mesmo o nome da rua da porta azul? — Ele sabia ontem. O mundo está esquecendo as coisas pequenas primeiro.'
      ],
      op: [
        { t: 'Dizer a ele que não tem problema', fim: true },
        { t: 'Ajudar os dois a escrever numa tábua tudo o que eles lembram', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('i_mem_depois_coroa', {
  t: 'O Novo Rosto de Prata',
  nos: {
    ini: {
      txt: [
        'Na Cidade dos Mil Espelhos, os espelhos das ruas voltaram a mostrar lembranças, só que outras: agora aparecem nelas, às vezes, coisas da vida de quem foi coroado. Uma estrada. Uma fogueira. Rostos de companheiros que o novo Pilar já não reconhece direito.',
        'No Salão dos Mil Rostos, a fila do tributo espera. O Espelho Primeiro tem fome, e a fome tem data: a década não para de passar.'
      ],
      fx: [{ flag: 'i_mem_depois_coroa' }],
      op: [
        { t: 'Cobrar o tributo como sempre se cobrou', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'memoria', v: 2 }], ir: 'como_sempre' },
        { t: 'Alimentar o Espelho com os frascos do Arquivo, e não com os vivos', fx: [{ rep: 'povo', v: 2 }, { rep: 'memoria', v: -1 }], ir: 'arquivo' },
        { t: 'Aceitar só quem quiser pagar de boa vontade, e pagar o resto com a própria memória', fx: [{ cond: 'esquecido', em: 'escolher' }, { dano: '3d10', t: 'psi', em: 'ator' }, { rep: 'povo', v: 3 }], ir: 'proprio' }
      ]
    },
    como_sempre: {
      txt: 'A fila anda. O espelho de prata do novo rosto se vira para cada um, e cada um deixa um ano para trás. Ninguém chora. É proibido.',
      op: [
        { t: 'Mandar abrir as janelas do salão', fim: true },
        { t: 'Não olhar para a fila', fim: true }
      ]
    },
    arquivo: {
      txt: 'Os gnomos trazem os frascos em carroças, e o Espelho bebe um por um. Tobiel Lacre assiste com as mãos de luva tremendo. Cada frasco que vai é uma tarde de chuva, um cheiro de padaria, um primeiro beijo que nunca mais vai existir em lugar nenhum. A fila do tributo se desfaz. A cidade comemora sem saber o que foi gasto.',
      op: [
        { t: 'Pedir a Tobiel que escolha um frasco para salvar', fim: true },
        { t: 'Não olhar para as carroças', fim: true }
      ]
    },
    proprio: {
      txt: 'Uns poucos aceitam pagar de boa vontade. Basir é o primeiro da fila. O resto, o Espelho tira de dentro de {ator}, devagar, e cada década vai ser assim. Daqui a algum tempo, {ator} não vai lembrar de onde veio. Vai lembrar de todo o resto do mundo.',
      op: [
        { t: 'Escrever num papel os nomes dos companheiros, para não esquecer', fim: true },
        { t: 'Aceitar o que vier', fim: true }
      ]
    }
  }
});

C.cena('i_mem_depois_reforma', {
  t: 'O Arquivo Vazio',
  nos: {
    ini: {
      txt: [
        'O Arquivo de Areia está sendo esvaziado. Por um canal de vidro escavado na duna petrificada, os frascos descem um por um até a capital, onde o Espelho Primeiro os bebe. As prateleiras do fundo já estão vazias. Os gnomos trabalham calados, de luvas brancas, e alguns choram sem parar de trabalhar.',
        'Nas paredes da entrada, alguém escreveu com carvão o que Sahrim agora lembra: a noite de Qal-Vitra, o Poço de Azhar, a Guerra dos Irmãos. As famílias que tinham esquecido o próprio crime ficaram sabendo dele de uma vez, junto com os vizinhos.',
        'Tobiel Lacre está sentado no chão diante de uma prateleira, com um frasco pequeno nas mãos. — É o meu — diz. — A minha infância. A rua das tecelãs onde eu nasci. Está na fila para amanhã.'
      ],
      fx: [{ flag: 'i_mem_depois_reforma' }],
      op: [
        { t: 'Esconder o frasco de Tobiel na bolsa', fx: [{ dano: '2d6', t: 'psi', em: 'escolher' }, { rep: 'memoria', v: 1 }], ir: 'escondeu' },
        { t: 'Dizer a Tobiel que todos os outros também perderam', ir: 'perdeu' },
        { t: 'Ajudar os gnomos a carregar as caixas', fx: [{ dias: 1 }, { xp: 200 }], ir: 'carregou' }
      ]
    },
    escondeu: {
      txt: 'O frasco cabe na palma da mão. Na hora em que ele some na bolsa, uma pontada atravessa a cabeça de {ator}: o Espelho sabe contar, e cobrou a diferença de quem escondeu. Tobiel não agradece. Tira os óculos e chora como menino.',
      op: [
        { t: 'Devolver o frasco a ele quando ele parar de chorar', fim: true },
        { t: 'Guardar o frasco com {voces}, por segurança', fim: true }
      ]
    },
    perdeu: {
      txt: '— Eu sei — diz Tobiel. — Eu guardei todos. É por isso que dói. — Ele coloca o frasco na carroça com as próprias mãos.',
      op: [
        { t: 'Pôr a mão no ombro do gnomo', fim: true },
        { t: 'Ir embora do Arquivo', fim: true }
      ]
    },
    carregou: {
      txt: 'São caixas leves, cheias de vidro e névoa colorida. No fim do dia, as mãos cheiram a coisas que nunca aconteceram com ninguém do grupo: pão, chuva, mar, um quarto de criança. Os gnomos oferecem chá. Ninguém sabe muito bem o que dizer.',
      op: [
        { t: 'Aceitar o chá', fx: [{ cura: '1d8', em: 'todos' }], fim: true },
        { t: 'Ir embora antes do anoitecer', fim: true }
      ]
    }
  }
});

C.cena('i_mem_depois_aliado', {
  t: 'Mais Vazios',
  nos: {
    ini: {
      txt: [
        'O Oásis dos Vazios cresceu. Há casas novas na borda das tamareiras, e gente nova que sorri educada e pergunta de onde o grupo vem, duas vezes. Os coletores de branco passam pela estrada do norte e cumprimentam os servos do Imperador com uma reverência.',
        'Perto do poço, Tami penteia o cabelo da mãe e diz o próprio nome, devagar, como todas as manhãs. Está mais alto. Está mais cansado.'
      ],
      extra: [{ se: { flag: 'i_mem_ruqa_apagada' }, txt: 'Numa das casas novas mora uma mulher cega de véu, que sorri para quem passa e não recita mais nada. Às vezes ela abre a boca como quem vai dizer um nome, e fecha de novo.' }],
      fx: [{ flag: 'i_mem_depois_aliado' }],
      op: [
        { t: 'Pagar com a própria memória o próximo tributo de Nur', fx: [{ cond: 'esquecido', em: 'escolher' }, { dano: '2d6', t: 'psi', em: 'ator' }, { rep: 'povo', v: 1 }], ir: 'pagou' },
        { t: 'Oferecer ouro ao coletor para pular o nome dela da lista', se: { ouro: 50 }, fx: [{ ouro: -50 }], ir: 'suborno' },
        { t: 'Cumprimentar os coletores de volta e seguir viagem', fx: [{ rep: 'memoria', v: 1 }], ir: 'seguiu' },
        { t: 'Sentar perto de Tami e ouvir ele dizer o nome', ir: 'seguiu' }
      ]
    },
    pagou: {
      txt: 'O coletor aceita, com a cortesia de quem atende um servo do Imperador. Nur não vai lembrar mais do filho do que já lembra, mas também não vai lembrar menos. Tami olha para {ator} e diz: — Obrigado. — E depois, por hábito: — Eu sou o Tami.',
      op: [
        { t: 'Dizer o próprio nome de volta', fim: true },
        { t: 'Ir embora rápido', fim: true }
      ]
    },
    suborno: {
      txt: 'O coletor conta as moedas, risca o nome da lista a lápis e guarda o lápis. — Por uma década — diz. — Depois a lista volta. A lista sempre volta.',
      op: [
        { t: 'Avisar Tami de que ganharam dez anos', fim: true },
        { t: 'Ir embora sem dizer nada', fim: true }
      ]
    },
    seguiu: {
      txt: 'O Oásis fica para trás, verde e calmo. Na estrada, um coletor de branco vem na direção contrária com uma lista nova debaixo do braço.',
      op: [
        { t: 'Cumprimentar o coletor', fim: true },
        { t: 'Não olhar para ele', fim: true }
      ]
    }
  }
});
