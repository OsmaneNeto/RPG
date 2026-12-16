/* Crônicas de Vaelmor — eventos e rumores, parte 2: Brumafunda e Vale Pútrido. Prefixo e_. */
'use strict';
C.arquivo('eventos');

/* ======================================================================
   BRUMAFUNDA (nível 1 a 3)
   ====================================================================== */

/* ---------- Enterro de bruços ---------- */
C.evento({ id: 'e_bruma_enterro', reg: 'brumafunda', p: 2, uma: true, cena: 'e_bruma_enterro' });
C.cena('e_bruma_enterro', {
  t: 'Enterro de Bruços',
  nos: {
    ini: {
      txt: [
        'Num quintal de beira de estrada, uma família enterra o pai. O caixão está aberto, e o morto vai de bruços, como manda o costume de Brumafunda. O filho mais velho segura dois pregos compridos e um martelo, e não consegue erguer o braço.',
        'A viúva se põe entre o filho e o caixão. — Ele nunca fez mal a ninguém — ela diz. — Não vou deixar pregar o meu marido como se prega porco.',
        'Os vizinhos, de longe, olham para a névoa e para o sol, que já vai baixo.'
      ],
      op: [
        { t: 'Ajudar o filho a pregar os tornozelos, com respeito', teste: { per: 'religiao', cd: 11 }, ok: 'pregado', falha: 'levanta' },
        { t: '[Coveiro de Brumafunda] Mostrar como se prega sem quebrar o osso', se: { antecedente: 'coveiro' }, fx: [{ rep: 'povo', v: 1 }], ir: 'pregado' },
        { t: 'Ficar do lado da viúva: ele vai sem pregos', ir: 'levanta' },
        { t: 'Seguir caminho; isso é assunto de família', fim: true }
      ]
    },
    pregado: {
      txt: [
        'Quando terminam, o morto está quieto na cova, de bruços, com dois pregos novos nos tornozelos. A viúva joga a primeira pá de terra sem olhar, depois a segunda, e depois não para mais.',
        'O filho tira do bolso um prego velho, enegrecido, e o entrega como pagamento. — Era do avô. O avô nunca levantou. Dizem que dá sorte.'
      ],
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Aceitar o prego do avô', fx: [{ item: 'e_prego_bento' }], fim: true },
        { t: 'Recusar o prego e rezar com a família', fx: [{ rep: 'igreja', v: 1 }], fim: true },
        { t: 'Aceitar umas moedas pelo trabalho', fx: [{ ouro: 3 }], fim: true }
      ]
    },
    levanta: {
      txt: [
        'No meio da reza, o morto mexe os dedos. Depois o caixão inteiro range, e ele sai pela metade, ainda de bruços, e agarra o tornozelo da viúva. Ela não grita. Diz o nome dele, baixinho.',
        'No fundo do quintal, as covas mais antigas também cedem.'
      ],
      op: [
        { t: 'Lutar contra os mortos', luta: { inim: [['inquieto', 3]], ok: 'pregado', fuga: 'fuga' } },
        { t: 'Arrancar a viúva da mão dele e correr', ir: 'fuga' }
      ]
    },
    fuga: {
      txt: ['{Voces} corre{m} pela névoa com os gemidos atrás. Quando para{m}, só se ouve um sapo e, muito longe, a voz da viúva chamando um nome, calma, como quem chama alguém para jantar.'],
      op: [
        { t: 'Voltar e terminar o serviço', luta: { inim: [['inquieto', 3]], ok: 'pregado', fuga: 'fuga' } },
        { t: 'Seguir e nunca mais passar por essa estrada', fim: true }
      ]
    }
  }
});

/* ---------- Os arpoeiros do charco ---------- */
C.evento({ id: 'e_bruma_arpoeiros', reg: 'brumafunda', p: 2, cena: 'e_bruma_arpoeiros' });
C.cena('e_bruma_arpoeiros', {
  t: 'Pesca no Charco',
  nos: {
    ini: {
      txt: [
        'Na beira do charco, quatro halflings de botas até a virilha puxam uma corda com cantoria. Na ponta, presa por um arpão de três dentes, vem uma mulher morta, verde de limo, que ainda se debate.',
        '— Pesca boa! — grita o chefe, um halfling ruivo chamado Tibúrcio Arpão. — Crânio inteiro, mão inteira. Três peças pelo crânio no alquimista, uma por mão.',
        'Do outro lado, um homem de chapéu na mão implora que não a cortem. É a mãe dele, diz. Afogou-se em março. Ele quer enterrar direito.'
      ],
      op: [
        { t: 'Pagar aos pescadores pelo corpo (6 po)', se: { ouro: 6 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -6 }], ir: 'enterro' },
        { t: 'Convencer Tibúrcio a devolver o corpo', teste: { per: 'persuasao', cd: 12 }, ok: 'enterro', falha: 'charco' },
        { t: 'Ajudar a puxar a corda por uma parte do lucro', fx: [{ ouro: 4 }, { trevas: 1, em: 'escolher' }], fim: true },
        { t: 'Seguir caminho', fim: true }
      ]
    },
    charco: {
      txt: [
        'A discussão vira gritaria, e a gritaria acorda o charco. Bolhas sobem da lama. Depois sobem ossos: esqueletos verdes de limo, puxando-se para fora da água, atraídos pelo barulho.',
        'Tibúrcio solta a corda e levanta o arpão. — Pesca dobrada! — ele grita, contente, para ninguém.'
      ],
      op: [
        { t: 'Lutar ao lado dos pescadores', luta: { inim: [['esqueleto', 3]], ok: 'enterro', fuga: 'palafitas' } },
        { t: 'Recuar e deixar os pescadores com a pesca', ir: 'palafitas' }
      ]
    },
    enterro: {
      txt: [
        'No fim, Tibúrcio dá de ombros e corta a corda. — Osso é osso — diz. — Tem mais de onde veio esse.',
        'O homem leva a mãe nos braços até um morro seco e começa a cavar com as mãos. Os halflings, já pescando outra coisa, jogam para ele uma pá velha sem que ele peça.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Ajudar a cavar a cova', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Pedir aos pescadores um pouco do peixe seco que eles carregam', fx: [{ item: 'racao', q: 2 }], fim: true }
      ]
    },
    palafitas: {
      txt: ['{Voces} recua{m} pelas tábuas das palafitas, escorregando no limo. Atrás, os halflings brigam com os mortos aos gritos e risadas, e o homem de chapéu fica de joelhos na beira da água, sem saber de que lado está a mãe dele.'],
      op: [
        { t: 'Voltar e lutar', luta: { inim: [['esqueleto', 3]], ok: 'enterro', fuga: 'palafitas' } },
        { t: 'Seguir viagem, molhado até os ossos', fim: true }
      ]
    }
  }
});

/* ---------- O mascate na árvore ---------- */
C.evento({ id: 'e_bruma_mascate_arvore', reg: 'brumafunda', p: 2, cena: 'e_bruma_mascate_arvore' });
C.cena('e_bruma_mascate_arvore', {
  t: 'O Mascate no Salgueiro',
  nos: {
    ini: {
      txt: [
        'Um homem gordo está empoleirado no galho de um salgueiro, abraçado a uma caixa. Embaixo, três lobos magros sentam em volta do tronco com a paciência de quem tem o dia inteiro. A mula do homem está ali perto, ou o que sobrou dela.',
        '— Tem pagamento! — ele grita. — Tem pagamento bom!'
      ],
      op: [
        { t: 'Espantar os lobos com fogo e barulho', teste: { per: 'intimidacao', cd: 12, quem: 'melhor' }, ok: 'pagamento', falha: 'lobos' },
        { t: 'Atacar os lobos', luta: { inim: [['lobo', 3]], ok: 'pagamento', fuga: 'longe' } },
        { t: 'Deixar o homem lá em cima', fim: true }
      ]
    },
    lobos: {
      txt: ['Os lobos não se assustam. O maior levanta, baixa a cabeça e mostra os dentes, e os outros dois se espalham pelos lados, como quem já fez isso antes.'],
      op: [
        { t: 'Lutar', luta: { inim: [['lobo', 3]], ok: 'pagamento', fuga: 'longe' } },
        { t: 'Jogar um pedaço de carne longe e correr para a árvore', se: { item: 'racao' }, fx: [{ tira: 'racao' }], ir: 'pagamento' },
        { t: 'Recuar devagar, sem dar as costas', ir: 'longe' }
      ]
    },
    pagamento: {
      txt: [
        'O mascate desce com dificuldade e abre a caixa: está cheia de sal grosso, cinzento, de Porto dos Ossos. — Pagamento bom — ele repete, enchendo saquinhos. — Sal segura morto na cova melhor que prego.',
        'Ele também tem carne seca. Da mula, que era dele, e ninguém pode dizer nada.'
      ],
      fx: [{ item: 'racao', q: 3 }],
      op: [
        { t: 'Acompanhar o mascate até a estrada principal', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Pedir moedas em vez de sal', fx: [{ ouro: 4 }], fim: true }
      ]
    },
    longe: {
      txt: ['{Voces} recua{m} até perder os lobos de vista. Os gritos do mascate acompanham o grupo por muito tempo: primeiro pedindo ajuda, depois xingando, depois chamando nomes de gente que não está ali.'],
      op: [
        { t: 'Voltar com uma tocha acesa', luta: { inim: [['lobo', 3]], ok: 'pagamento', fuga: 'longe' } },
        { t: 'Seguir sem olhar para trás', fim: true }
      ]
    }
  }
});

/* ---------- O pedágio dos mortos ---------- */
C.evento({ id: 'e_bruma_pedagio', reg: 'brumafunda', p: 2, cena: 'e_bruma_pedagio' });
C.cena('e_bruma_pedagio', {
  t: 'O Pedágio dos Mortos',
  nos: {
    ini: {
      txt: [
        'Três covas abertas atravessam a estrada de lado a lado, com lápides de tábua e flores murchas. Um homem de capa preta segura uma lanterna e uma bacia de lata. Outros dois esperam atrás dele.',
        '— Pedágio dos mortos — ele anuncia. — Duas peças pela reza que segura os falecidos no chão. Quem não paga passa por cima das covas e leva o morto junto, nas costas, até em casa.',
        'As covas estão secas demais para Brumafunda. E nenhuma tem prego.'
      ],
      op: [
        { t: 'Pagar o pedágio (2 po)', se: { ouro: 2 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -2 }], fim: true },
        { t: '[Coveiro de Brumafunda] Pular numa cova e mostrar que está vazia', se: { antecedente: 'coveiro' }, ir: 'livre' },
        { t: 'Mandar o homem sair da frente', teste: { per: 'intimidacao', cd: 12 }, ok: 'livre', falha: 'briga' },
        { t: 'Passar por cima das covas, com as armas na mão', luta: { inim: [['bandido', 3]], ok: 'livre', fuga: 'desvio' } }
      ]
    },
    briga: {
      txt: ['O homem de capa larga a lanterna e puxa uma cimitarra. — Então o morto vai é na frente — diz, e os outros dois armam as bestas.'],
      op: [
        { t: 'Lutar', luta: { inim: [['bandido', 3]], ok: 'livre', fuga: 'desvio' } },
        { t: 'Pagar o dobro e acabar com isso (4 po)', se: { ouro: 4 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -4 }], fim: true },
        { t: 'Dar meia-volta e procurar outro caminho', ir: 'desvio' }
      ]
    },
    livre: {
      txt: ['Quando acaba, não há mais ninguém de pé cobrando pedágio. Na bacia de lata há moedas de quem pagou antes e, atrás de uma lápide de tábua, um saco com a comida de quem passou.'],
      fx: [{ ouro: 7 }, { item: 'racao' }],
      op: [
        { t: 'Deixar as moedas na capela mais próxima', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Encher as covas falsas de terra e seguir', fim: true }
      ]
    },
    desvio: {
      txt: ['O desvio pelo pântano custa a tarde inteira e as botas de alguém, que ficam no barro. Na volta à estrada, ao longe, a lanterna do pedágio já recebe outra família.'],
      fx: [{ dias: 0.5 }],
      op: [
        { t: 'Voltar e acabar com o pedágio', luta: { inim: [['bandido', 3]], ok: 'livre', fuga: 'desvio' } },
        { t: 'Seguir viagem com um pé descalço e muito mau humor', fim: true }
      ]
    }
  }
});

/* ---------- O homem na pedra (sinal do desalento) ---------- */
C.evento({ id: 'e_bruma_pedra', reg: 'brumafunda', p: 2, cena: 'e_bruma_pedra' });
C.cena('e_bruma_pedra', {
  t: 'O Homem Que Parou de Querer',
  nos: {
    ini: {
      txt: [
        'Na beira da trilha, um homem está sentado numa pedra coberta de musgo, com a névoa até o peito. Tem as mãos no colo e os olhos abertos. Pelas teias nas botas, está ali há dias.',
        'Ele responde quando falam com ele, educado. Não está ferido. Não está doente. Só não quer mais levantar. — Não tem motivo — explica, como quem explica o tempo.',
        'Mais fundo na névoa, numa pedra igual, há alguém pequeno sentado também, de costas. Num piscar de olhos, a pedra está vazia.'
      ],
      op: [
        { t: 'Dar a ele um motivo para levantar', teste: { per: 'persuasao', cd: 13 }, ok: 'levanta', falha: 'cinza' },
        { t: 'Carregar o homem nas costas até a estrada', teste: { per: 'atletismo', cd: 12 }, ok: 'levanta', falha: 'cinza' },
        { t: 'Ir até a outra pedra ver quem estava lá', ir: 'cinza' },
        { t: 'Deixar o homem em paz', fim: true }
      ]
    },
    levanta: {
      txt: [
        'Ele levanta devagar, como se as pernas fossem de outra pessoa. Na estrada, olha em volta como quem acorda num lugar estranho e, de repente, chora pela primeira vez em dias. Diz o nome de uma filha.',
        '— Eu tinha esquecido que ela existia — ele diz. — Como é que se esquece uma coisa dessas?'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Levá-lo até a vila mais próxima', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Dar a ele um pouco de comida para o caminho', se: { item: 'racao' }, fx: [{ tira: 'racao' }], fim: true },
        { t: 'Indicar a estrada e seguir', fim: true }
      ]
    },
    cinza: {
      txt: ['A névoa engrossa e fica cinza, até as cores das roupas sumirem. Um peso desce sobre os ombros, uma vontade enorme de sentar numa pedra e simplesmente parar. Das pedras em volta, sombras se levantam devagar, sem pressa nenhuma.'],
      op: [
        { t: 'Lutar contra as sombras', luta: { inim: [['sombra', 2]], ok: 'levanta', fuga: 'longe' } },
        { t: 'Agarrar o homem e sair da névoa correndo', teste: { sv: 'sab', cd: 12, quem: 'todos' }, ok: 'levanta', falha: 'longe', falhaFx: [{ cond: 'amedrontado' }] },
        { t: 'Soltar o homem e sair dali', ir: 'longe' }
      ]
    },
    longe: {
      txt: ['Fora da névoa, todo mundo respira como quem esqueceu alguma coisa importante lá dentro. O homem ficou na pedra. Daqui dá para ver só o contorno dele, e outro contorno menor, sentado ao lado, com a cabeça encostada no braço dele.'],
      op: [
        { t: 'Empilhar três pedras na beira da trilha, como aviso', fx: [{ log: 'No pântano, gente senta nas pedras da névoa e para de querer. Às vezes há uma figura pequena sentada ao lado.' }], fim: true },
        { t: 'Seguir viagem com aquele peso nos ombros', fim: true }
      ]
    }
  }
});

/* ---------- Mundo: o desalento destruído ---------- */
C.evento({ id: 'e_bruma_viuva_ri', reg: 'brumafunda', p: 3, se: { aspecto: 'desalento', v: 'destruido' }, cena: 'e_bruma_viuva_ri' });
C.cena('e_bruma_viuva_ri', {
  t: 'A Viúva Que Ri',
  nos: {
    ini: {
      txt: [
        'Pela primeira vez em séculos, dá para ver o horizonte em Brumafunda. A névoa baixou para os tornozelos e ali ficou, rala, sem cor nenhuma. O sol bate nas lápides e elas parecem mais brancas, quase alegres.',
        'Num cemitério de beira de estrada, uma viúva enterra o marido rindo. Não é loucura nem desespero: ela só não consegue ficar triste. Ninguém consegue, desde que a névoa baixou. Os filhos riem junto, jogando terra na cova com as mãos.',
        'O marido, de bruços no caixão aberto, começa a se mexer. A viúva acha graça.'
      ],
      op: [
        { t: 'Pregar o morto antes que ele levante', teste: { per: 'religiao', cd: 12 }, ok: 'riso', falha: 'morto' },
        { t: 'Gritar para a família se afastar da cova', ir: 'morto' },
        { t: 'Seguir caminho; isso não é da conta de ninguém', fim: true }
      ]
    },
    morto: {
      txt: ['O morto sai do caixão de uma vez e morde a mão do filho mais velho, que ri olhando o sangue escorrer. No resto do cemitério, outras covas cedem.'],
      op: [
        { t: 'Lutar contra os mortos', luta: { inim: [['carnical', 1], ['inquieto', 2]], ok: 'riso', fuga: 'fuga' } },
        { t: 'Puxar a família para longe e correr', ir: 'fuga' }
      ]
    },
    riso: {
      txt: [
        'Quando os mortos ficam quietos, a viúva agradece com um abraço apertado e uma gargalhada. Não sabe explicar por que ri. Antes doía tanto que ela não levantava da cama, diz, e agora não dói nada, nunca, nem quando devia.',
        '— Será que isso é bom? — ela pergunta, enxugando lágrimas de riso. Ninguém sabe responder.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Dizer que é bom, e que ela aproveite', fim: true },
        { t: 'Dizer que a tristeza também servia para alguma coisa', fx: [{ log: 'Desde que a névoa baixou em Brumafunda, ninguém consegue ficar triste. Nem nos enterros.' }], fim: true }
      ]
    },
    fuga: {
      txt: ['A família é arrastada para fora do cemitério. Os filhos riem o caminho todo, até o que sangra. Atrás, os mortos andam devagar entre as lápides brancas, debaixo de um sol bonito.'],
      op: [
        { t: 'Deixar a família na estrada e voltar para acabar com os mortos', luta: { inim: [['carnical', 1], ['inquieto', 2]], ok: 'riso', fuga: 'fuga' } },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* ---------- Rumores de Brumafunda ---------- */
C.rumor({ reg: 'brumafunda', txt: 'Os contrabandistas do Porto dos Ossos falam baixo de um recife a oeste, depois da ilha do farol apagado, onde o coral cresceu em forma de dedos por cima dos navios afundados. Quem mergulha lá volta com anéis. Nem todo mundo volta.', descobre: 'recife_afogados' });
C.rumor({ reg: 'brumafunda', txt: 'O moleiro do Moinho dos Corvos jura que os corvos contam os vivos de Vau-das-Lápides toda manhã. Quando a conta diminui, eles fazem festa nas pás. Na semana passada fizeram festa três dias seguidos.' });
C.rumor({ reg: 'brumafunda', txt: 'Em Vau-das-Lápides, os coveiros cobram mais caro para enterrar de bruços e com pregos. Os pobres enterram de costas e rezam. Os pobres também dormem com a pá do lado da cama.' });
C.rumor({ reg: 'brumafunda', txt: 'Os halflings do Charco dos Juncos pagam três peças por crânio inteiro e uma por mão. Dizem que os alquimistas de Ferrumgard moem os ossos para fazer uma pólvora que nunca falha. Ninguém pergunta de quem eram as mãos.' });
C.rumor({ reg: 'brumafunda', txt: 'Uma mulher do Charco entrou no brejo de névoa cinzenta para buscar o marido. Os dois voltaram. Sentaram na porta de casa e não levantaram mais. Os vizinhos levam sopa, e eles agradecem com muita educação.' });

/* ======================================================================
   VALE PÚTRIDO (nível 2 a 5)
   ====================================================================== */

/* ---------- A cerca de estacas ---------- */
C.evento({ id: 'e_vale_estacas', reg: 'vale_putrido', p: 2, cena: 'e_vale_estacas' });
C.cena('e_vale_estacas', {
  t: 'Do Outro Lado das Estacas',
  nos: {
    ini: {
      txt: [
        'De noite, perto da cerca de estacas que fecha o vale, uma família espera escondida no mato: um homem, uma mulher e uma menina de uns sete anos enrolada num cobertor. Do outro lado, uma tocha passa de tempos em tempos, levada por um soldado de Ferro.',
        '— Só precisamos de um instante — o homem sussurra. — Um barulho do outro lado, uma conversa com o soldado. A gente passa.',
        'A menina tosse dentro do cobertor. É uma tosse molhada, escura. A mãe tapa a boca dela com a mão.'
      ],
      op: [
        { t: 'Distrair o soldado enquanto a família passa', teste: { per: 'enganacao', cd: 13 }, ok: 'passaram', falha: 'virotes' },
        { t: 'Convencer o pai de que a febre não pode sair do vale', teste: { per: 'persuasao', cd: 13 }, ok: 'ficam', falha: 'virotes' },
        { t: 'Chamar o soldado e apontar a família', fx: [{ ouro: 5 }, { rep: 'ferro', v: 1 }, { rep: 'povo', v: -1 }, { trevas: 1, em: 'escolher' }], fim: true },
        { t: 'Ir embora antes que alguém perceba', fim: true }
      ]
    },
    passaram: {
      txt: [
        'O soldado se distrai com a conversa, ri, oferece um gole de aguardente. Atrás dele, três sombras atravessam a cerca e somem no escuro.',
        'A menina tosse uma última vez, abafada na mão do pai. Daqui a algumas semanas, alguma aldeia fora do vale talvez comece a tossir também. Ou não. A febre-negra é paciente, mas às vezes perde.'
      ],
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Aceitar o gole do soldado e seguir', fx: [{ cura: '1d4', em: 'ator' }], fim: true },
        { t: 'Ficar acordado até o amanhecer, ouvindo a tosse ficar longe', fim: true }
      ]
    },
    virotes: {
      txt: [
        'O soldado não cai na conversa, ou a conversa fica alta demais. Um apito corta a noite, as tochas correm pela cerca e os virotes começam a voar no escuro, em todo mundo.',
        'Quando acaba, o pai está caído na lama com um virote nas costas. A mãe e a menina sumiram, para dentro ou para fora do vale, ninguém sabe.'
      ],
      fx: [{ dano: '1d8', t: 'perf', em: 'aleatorio' }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Fechar os olhos do pai e sair dali', fim: true },
        { t: 'Procurar a mãe e a menina no escuro até o amanhecer', fx: [{ dias: 0.5 }, { log: 'Uma mãe e uma menina com febre-negra sumiram na noite, perto da cerca do vale. Ninguém sabe de que lado.' }], fim: true }
      ]
    },
    ficam: {
      txt: [
        'O pai escuta até o fim. Depois pega a filha no colo e volta para dentro do vale sem dizer nada. Ele entendeu o que foi pedido. Todos entenderam.',
        'A mãe fica para trás um instante e olha para cada rosto, como quem quer decorar.'
      ],
      op: [
        { t: 'Dar a eles a comida que puder (2 rações)', se: { item: 'racao' }, fx: [{ tira: 'racao', q: 2 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Dizer à mãe que sente muito', fim: true },
        { t: 'Seguir em silêncio', fim: true }
      ]
    }
  }
});

/* ---------- Ratos no celeiro ---------- */
C.evento({ id: 'e_vale_celeiro', reg: 'vale_putrido', p: 2, cena: 'e_vale_celeiro' });
C.cena('e_vale_celeiro', {
  t: 'O Celeiro dos Ratos',
  nos: {
    ini: {
      txt: [
        'Uma família de lavradores espera do lado de fora do próprio celeiro, olhando a porta. Lá dentro há guinchos e um barulho de chuva grossa que não é chuva. Ratos. Centenas. Vieram quando a família escondeu ali o último grão, longe dos coletores.',
        '— Metade do que sobrar é de quem tirar eles de lá — diz a mulher. O marido não concorda nem discorda. Tem as mãos cheias de mordidas.'
      ],
      op: [
        { t: 'Entrar e acabar com os ratos', luta: { inim: [['rato_peste', 3]], ok: 'grao', fuga: 'mordidos' } },
        { t: 'Jogar fogo alquímico pela janela', se: { item: 'fogo_alquimico' }, fx: [{ tira: 'fogo_alquimico' }], ir: 'grao' },
        { t: 'Fechar a porta, fazer fumaça e esperar', teste: { per: 'sobrevivencia', cd: 13 }, ok: 'grao', falha: 'mordidos' },
        { t: 'Dizer que grão com rato é grão de febre e seguir', fim: true }
      ]
    },
    grao: {
      txt: [
        'Quando o último guincho para, o chão do celeiro está preto de ratos mortos e o cheiro é de sangue doce. Embaixo de tudo, três sacos de grão quase inteiros.',
        'A mulher separa a metade combinada com a precisão de quem pesa tudo há anos. O marido conta os sacos que sobram. Não é muito. Vai ter que dar para o inverno.'
      ],
      fx: [{ item: 'racao', q: 3 }],
      op: [
        { t: 'Aceitar a parte combinada', fim: true },
        { t: 'Devolver a parte e deixar todo o grão com a família', fx: [{ tira: 'racao', q: 3 }, { rep: 'povo', v: 2 }], fim: true },
        { t: 'Levar todos os sacos: eles vão morrer de febre de qualquer jeito', fx: [{ item: 'racao', q: 4 }, { trevas: 1, em: 'escolher' }, { rep: 'povo', v: -1 }], fim: true }
      ]
    },
    mordidos: {
      txt: ['Os ratos sobem pelas pernas mais depressa do que dá para bater neles. Lá fora, todo mundo arranca bicho da roupa e conta mordidas. Dentro do celeiro, os guinchos continuam, mais contentes.'],
      fx: [{ cond: 'envenenado', em: 'aleatorio' }],
      op: [
        { t: 'Entrar de novo, com raiva', luta: { inim: [['rato_peste', 3]], ok: 'grao', fuga: 'mordidos' } },
        { t: 'Desistir e lavar as feridas no rio', fim: true }
      ]
    }
  }
});

/* ---------- A carroça da cal ---------- */
C.evento({ id: 'e_vale_cal', reg: 'vale_putrido', p: 2, cena: 'e_vale_cal' });
C.cena('e_vale_cal', {
  t: 'A Carroça da Cal',
  nos: {
    ini: {
      txt: [
        'Uma carroça de corpos atolou na lama, a meio caminho das valas. Quem a conduz é um soldado de Ferro de uns dezessete anos, com a boca coberta por um pano molhado em vinagre. Ele oferece três peças a quem ajudar a desatolar e descarregar.',
        '— É só jogar e cobrir de cal — diz. — Eles não reclamam.'
      ],
      op: [
        { t: 'Aceitar o trabalho', ir: 'vala' },
        { t: '[Clérigo] Rezar pelos mortos da carroça antes de pôr a mão neles', se: { classe: 'clerigo' }, fx: [{ rep: 'igreja', v: 1 }], ir: 'vala' },
        { t: 'Recusar e seguir', fim: true }
      ]
    },
    vala: {
      txt: [
        'O trabalho é o que parece. Os corpos estão moles e escorregam das mãos; a cal arde nos cortes. No meio da pilha, um homem abre os olhos e pede água, numa voz que é só ar.',
        'O soldado vê também. Olha para a vala, para o homem, para o céu. — Se eu levar de volta, me mandam explicar por que trouxe — diz. — Se eu deixar aqui, ninguém pergunta nada.'
      ],
      op: [
        { t: 'Convencer o soldado a deixar o homem com o grupo', teste: { per: 'persuasao', cd: 13 }, ok: 'salvo', falha: 'cal' },
        { t: 'Dar água ao homem e um golpe rápido, de misericórdia', fx: [{ ouro: 3 }], ir: 'cal' },
        { t: 'Jogar o homem na vala com os outros, como mandaram', fx: [{ ouro: 3 }, { trevas: 1, em: 'escolher' }], ir: 'cal' }
      ]
    },
    salvo: {
      txt: [
        'O soldado dá de ombros e vira as costas, que é o jeito dele de concordar. O homem pesa menos que uma criança. Na estrada, entre um gole e outro, ele diz que é ferreiro, que tem uma irmã no Lazareto e que se chama Anselmo.',
        'Pela manhã, a febre baixa. Anselmo agradece com a única coisa que tem: umas moedas costuradas na barra da camisa, que a febre não achou.'
      ],
      fx: [{ ouro: 6 }, { rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Levar Anselmo até o Lazareto', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixar Anselmo na estrada com um pouco de comida', se: { item: 'racao' }, fx: [{ tira: 'racao' }], fim: true },
        { t: 'Deixar Anselmo na estrada e desejar sorte', fim: true }
      ]
    },
    cal: {
      txt: [
        'No fim, a cal cobre a pilha até ficar tudo branco e quieto, e o homem que pedia água fica embaixo, com os outros. O soldado agradece de verdade, como quem agradece companhia num trabalho ruim.',
        'Na saída do vale, as mãos ainda ardem. Ninguém consegue lavá-las direito.'
      ],
      op: [
        { t: 'Lavar as mãos no rio até a pele ficar vermelha', fim: true },
        { t: 'Perguntar ao soldado o nome dele', fx: [{ log: 'Um soldado de dezessete anos carrega corpos no Vale Pútrido. Perguntou se a cal pesa na consciência ou só nas mãos.' }], fim: true }
      ]
    }
  }
});

/* ---------- Teias sobre o rio ---------- */
C.evento({ id: 'e_vale_teias', reg: 'vale_putrido', p: 2, cena: 'e_vale_teias' });
C.cena('e_vale_teias', {
  t: 'O Casulo no Salgueiro',
  nos: {
    ini: {
      txt: [
        'Sobre o rio verde, os salgueiros estão cobertos de teia, tão grossa que a luz passa amarela. Num galho pende um casulo do tamanho de um homem. Ele se mexe. Lá de dentro vem uma voz abafada pedindo ajuda.',
        'Nos galhos de cima, duas aranhas do tamanho de um cão grande esperam de pernas recolhidas, imóveis como frutas podres.'
      ],
      op: [
        { t: 'Subir em silêncio e cortar o casulo', teste: { per: 'furtividade', cd: 13 }, ok: 'casulo', falha: 'teia' },
        { t: 'Atacar as aranhas', luta: { inim: [['aranha_gigante', 2]], ok: 'casulo', fuga: 'rio' } },
        { t: 'Seguir pela margem sem fazer barulho', fim: true }
      ]
    },
    teia: {
      txt: ['Um galho estala. As duas aranhas descem ao mesmo tempo, sem barulho, uma por cada lado.'],
      op: [
        { t: 'Lutar', luta: { inim: [['aranha_gigante', 2]], ok: 'casulo', fuga: 'rio' } },
        { t: 'Pular no rio e nadar', ir: 'rio' }
      ]
    },
    casulo: {
      txt: [
        'Dentro do casulo há um rapaz magro, roxo de veneno mas vivo, abraçado a uma bolsa de couro. É aprendiz de boticário. Fugia do Lazareto pelo rio com tudo o que conseguiu tirar da botica.',
        '— Não é roubo — ele diz, com a língua inchada. — Lá dentro eles vendem. Eu ia dar.'
      ],
      op: [
        { t: 'Aceitar os dois antídotos que ele oferece e ajudá-lo a seguir', fx: [{ item: 'antidoto', q: 2 }], fim: true },
        { t: 'Recusar e ajudá-lo a levar tudo para quem precisa', fx: [{ rep: 'povo', v: 1 }, { xp: 40 }], fim: true },
        { t: 'Tomar a bolsa inteira e deixá-lo na margem', fx: [{ item: 'antidoto', q: 2 }, { item: 'pocao' }, { trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    rio: {
      txt: ['A correnteza do rio verde leva todo mundo para longe das teias, entre galhos e coisas mortas boiando. A água tem gosto de ferro e de carne passada. Na margem, longe dali, todo mundo vomita. Lá atrás, o casulo continua pendurado, mexendo cada vez menos.'],
      fx: [{ cond: 'envenenado', em: 'aleatorio' }],
      op: [
        { t: 'Voltar pela margem e tentar de novo', luta: { inim: [['aranha_gigante', 2]], ok: 'casulo', fuga: 'rio' } },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* ---------- A procissão para o rio ---------- */
C.evento({ id: 'e_vale_procissao', reg: 'vale_putrido', p: 1, se: { nivel: 3 }, cena: 'e_vale_procissao' });
C.cena('e_vale_procissao', {
  t: 'A Procissão de Camisola Branca',
  nos: {
    ini: {
      txt: [
        'Uma procissão desce a encosta em direção ao rio: doentes de febre-negra, uns quinze, de camisola branca, amparados uns nos outros. Na frente, homens de capuz cinzento tocam sinetas e cantam baixo uma canção sem palavras.',
        '— A febre é uma misericórdia — diz o que vai na frente, um homem de voz bonita e rosto calmo. — O rio termina o que ela começou. Ninguém aqui vai levantar de novo. Nós garantimos.',
        'Os doentes sorriem. Alguns ainda conseguem andar sozinhos.'
      ],
      op: [
        { t: 'Pôr-se entre a procissão e o rio', teste: { per: 'persuasao', cd: 14 }, ok: 'margem', falha: 'sinetas' },
        { t: 'Atacar os encapuzados', luta: { inim: [['cultista', 3], ['sineiro', 1]], ok: 'margem', fuga: 'afogados' } },
        { t: 'Deixar que sigam; cada um escolhe como morre', fim: true }
      ]
    },
    sinetas: {
      txt: ['O homem de voz bonita sorri com pena. — Um dia {voces} entende{m} — diz. Os encapuzados largam as sinetas e puxam facas curvas, sem parar de cantar.'],
      op: [
        { t: 'Lutar', luta: { inim: [['cultista', 3], ['sineiro', 1]], ok: 'margem', fuga: 'afogados' } },
        { t: 'Recuar e deixar a procissão chegar ao rio', ir: 'afogados' }
      ]
    },
    margem: {
      txt: [
        'As sinetas ficam caídas na lama, ainda balançando. Os doentes param na beira do rio sem saber o que fazer, como crianças quando a música acaba.',
        'Uma velha senta na margem e chora de alívio. Um rapaz de camisola branca chora de raiva: queria ir. Os dois têm razão, e nenhum dos dois vai viver muito.'
      ],
      fx: [{ xp: 100 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Levar os doentes de volta para o Lazareto', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixar que cada um decida o que fazer agora', fim: true },
        { t: 'Revistar os encapuzados', fx: [{ ouro: 12 }, { log: 'Encapuzados com sinetas levam doentes do Vale Pútrido para morrer no rio, cantando.' }], fim: true }
      ]
    },
    afogados: {
      txt: [
        'Os doentes entram no rio de mãos dadas, sem pressa, e a água verde fecha em cima deles sem fazer espuma. As sinetas continuam até a última cabeça sumir.',
        'Depois os encapuzados se viram e cumprimentam o grupo com a cabeça, como quem cumprimenta as testemunhas de um casamento.'
      ],
      op: [
        { t: 'Cumprimentar de volta', fx: [{ rep: 'sino', v: 1 }, { trevas: 1, em: 'lider' }], fim: true },
        { t: 'Virar as costas e ir embora', fim: true }
      ]
    }
  }
});

/* ---------- Mundo: a peste acolhida ---------- */
C.evento({ id: 'e_vale_ratos_seguem', reg: 'vale_putrido', p: 3, se: { aspecto: 'peste', v: 'acolhido' }, cena: 'e_vale_ratos_seguem' });
C.cena('e_vale_ratos_seguem', {
  t: 'Os Ratos Que Seguem',
  nos: {
    ini: {
      txt: [
        'Os ratos do vale andam atrás do grupo como cachorros. Não atacam. Param quando o grupo para, sentam quando o grupo senta e ficam olhando sempre para a mesma pessoa: aquela que carrega, por dentro, uma coisa que não era dela.',
        'Numa aldeia cercada de estacas, os doentes saem das casas para ver. A febre recua diante de quem os ratos seguem; quem chega perto respira melhor, e a tosse acalma. Uma mulher cai de joelhos e estende o filho, magro, quente de febre.',
        '— Leva a febre dele — ela pede. — Eu sei que pode.'
      ],
      op: [
        { t: 'Pôr a mão na testa do menino e puxar a febre para dentro', fx: [{ trevas: 1, em: 'escolher' }, { dano: '2d6', t: 'necro', em: 'ator' }], ir: 'cura' },
        { t: 'Explicar que não sabe fazer isso', ir: 'pedras' },
        { t: 'Ir embora antes que a aldeia inteira venha pedir', fim: true }
      ]
    },
    cura: {
      txt: [
        'A febre sai do menino como água de um pano torcido e entra em {ator} quente, doce, quase agradável. O menino abre os olhos. A mãe chora. Os ratos guincham todos ao mesmo tempo, contentes.',
        'Logo há uma fila de doentes na frente de {ator}. Cada febre que entra cabe direitinho. Cada uma deixa a coisa lá dentro um pouco maior.'
      ],
      fx: [{ rep: 'povo', v: 2 }],
      op: [
        { t: 'Atender a fila inteira', fx: [{ trevas: 1, em: 'ator' }, { rep: 'povo', v: 2 }, { dano: '2d6', t: 'necro', em: 'ator' }], fim: true },
        { t: 'Parar no menino e ir embora', fim: true }
      ]
    },
    pedras: {
      txt: ['A mulher não acredita. Ninguém acredita. Da desconfiança à raiva é um passo curto num vale onde todo mundo vai morrer. Alguém grita que a febre anda com o grupo. Alguém pega a primeira pedra.'],
      fx: [{ dano: '1d6', t: 'cont', em: 'aleatorio' }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Sair da aldeia correndo, com os ratos atrás', fim: true },
        { t: 'Voltar debaixo das pedras e tentar ajudar o menino, mesmo assim', fx: [{ trevas: 1, em: 'escolher' }], ir: 'cura' }
      ]
    }
  }
});

/* ---------- Rumores do Vale Pútrido ---------- */
C.rumor({ reg: 'vale_putrido', txt: 'No Lazareto da Ponte Negra, o atestado de saúde custa quarenta peças. Os soldados vendem atestado falso por vinte e, por dez, dizem que esqueceram de olhar.' });
C.rumor({ reg: 'vale_putrido', txt: 'As valas de cal do vale não dão mais conta. À noite a cal se mexe como massa de pão crescendo. Os soldados jogam mais cal, e mais corpos, e não olham.' });
C.rumor({ reg: 'vale_putrido', txt: 'Tem um solar no vale, limpo, sem lama, com cortinas de renda. Quem passa na frente sente cheiro de bolo. Os doentes que entram lá nunca vão parar nas valas. Ninguém sabe se isso é bom.' });
C.rumor({ reg: 'vale_putrido', txt: 'Os soldados de Ferro que guardam a cerca ganham uma peça extra por doente que tenta fugir. Morto. Vivo não paga nada.' });
C.rumor({ reg: 'vale_putrido', txt: 'Uma boticária do Lazareto descobriu um jeito de baixar a febre: sangue de quem já sobreviveu. Agora quem sobreviveu some à noite, e a boticária comprou uma casa nova.' });
