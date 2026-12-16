/* Crônicas de Vaelmor — os Aspectos da Morte, parte 2: Fome (Terra Magra) e Cinza (Cinzal). Prefixo a_. */
'use strict';
C.arquivo('aspectos');

/* ======================================================================
   FOME — Vorragh, a Boca que Anda (Terra Magra)
   ====================================================================== */
C.pnj('a_baltasar', { n: 'Baltasar Fartura', desc: 'O único homem gordo da Terra Magra. Distribui pão e convites para a Mesa Longa, porque, se não levar convidados, o prato é ele.' });
C.pnj('a_celeste', { n: 'Dona Celeste Pó', desc: 'Mãe de Grãoseco com dois filhos, Lino e Dora. O marido foi levado pelos coletores por esconder um saco de trigo.' });
C.pnj('a_gaspar', { n: 'Intendente Gaspar Moenda', desc: 'Guarda o Celeiro do Rei. Deixa o grão apodrecer trancado e vende o que sobra de noite.' });
C.pnj('a_ilario', { n: 'Ilário', desc: 'Pai de Vale-Doce. Entalha colheres de pau para os três filhos que estão na Mesa.' });

C.monstro('a_conviva', { n: 'Conviva da Mesa Longa', tipo: 'morto-vivo', nd: '2', ca: 11, pv: 45, m: [3, 0, 3, -2, -1, -2], imu: ['ven'], cimu: ['envenenado', 'amedrontado'],
  ac: [{ n: 'Mordida Gulosa', a: 5, d: '2d6+3', t: 'perf', c: ['faminto', 2, 'con', 13] }], ouro: '2d6',
  desc: 'Convidado que sentou à Mesa e não conseguiu mais parar de comer. A barriga rachou há anos. Ele continua.' });

C.efeito('a_marca_fome', { n: 'Lugar à Mesa', d: 'Vorragh guardou um lugar para você na cabeceira. Às vezes, no meio de uma refeição, você sente o olhar dele por cima do prato.' });

C.missao('a_fome', {
  n: 'O Banquete que Não Acaba', tipo: 'aspecto', reg: 'terra_magra', nv: 5, grupo: 'qualquer',
  desc: 'Na Terra Magra, um homem bem alimentado distribui pão e convites para uma mesa onde nunca falta comida. Quem vai, volta gordo e sozinho.',
  etapas: [
    'Descobrir o que são os convites distribuídos na praça de Grãoseco.',
    'Seguir o grão que sai à noite do Celeiro do Rei.',
    'Visitar a aldeia ao sul, onde dizem que as crianças comem primeiro.',
    'Sentar à Mesa Longa.',
    'Decidir o que fazer com o que come na cabeceira.'
  ]
});

C.rumor({ reg: 'terra_magra', txt: 'Um homem gordo de colete de seda anda pelas aldeias da Terra Magra dando pão e convites. Um lugar à Mesa Longa, por família. Quem vai volta gordo. Volta sozinho, também.', missao: 'a_fome', se: { aspecto: 'fome', v: 'vivo' } });
C.rumor({ reg: 'terra_magra', txt: 'O Celeiro do Rei tem grão para três anos, e o cheiro de pão sai pelas seteiras. De noite, carroças sem bandeira saem pelo portão dos fundos.', se: { aspecto: 'fome', v: 'vivo' } });
C.rumor({ reg: ['terra_magra', 'vale_putrido'], txt: 'Há uma aldeia ao sul de Grãoseco onde os berços estão vazios e os pais engordam. Lá ninguém passa fome. Lá ninguém fala dos filhos no passado.', se: { aspecto: 'fome', v: 'vivo' } });
C.rumor({ reg: 'terra_magra', txt: 'Ninguém morre de fome na Terra Magra desde a colheita passada. Ninguém fica satisfeito, também. Comem e continuam ocos, e emagrecem até virar couro sobre osso, de pé.', se: { aspecto: 'fome', v: 'destruido' } });
C.rumor({ reg: 'terra_magra', txt: 'Dizem que a Mesa Longa sumiu e que a fome dela agora anda dentro de uma pessoa só. Essa pessoa come como quem reza e nunca termina o prato.', se: { aspecto: 'fome', v: 'acolhido' } });
C.rumor({ reg: 'terra_magra', txt: 'O Celeiro do Rei está calado há semanas. Os soldados lá dentro não saem, não respondem, não abrem o portão. Pelas seteiras não sai mais cheiro de pão. Sai outro cheiro.', se: { aspecto: 'fome', v: 'poupado' } });

C.acao('graoseco', { t: 'Entrar na fila do pão do homem de colete de seda', cena: 'a_fom_graoseco', missao: 'a_fome', se: [{ semFlag: 'a_fom_gr' }, { aspecto: 'fome', v: 'vivo' }], ico: 'fala' });
C.acao('celeiro_rei', { t: 'Rondar o portão dos fundos do Celeiro', cena: 'a_fom_celeiro', missao: 'a_fome', se: [{ missao: 'a_fome' }, { semFlag: 'a_fom_cel' }, { aspecto: 'fome', v: 'vivo' }], ico: 'olho' });
C.acao('aldeia_criancas', { t: 'Andar entre os varais de roupinhas', cena: 'a_fom_aldeia', missao: 'a_fome', se: [{ semFlag: 'a_fom_ald' }, { aspecto: 'fome', v: 'vivo' }], ico: 'olho' });
C.acao('mesa_vorragh', { t: 'Aproximar-se da Mesa Longa', cena: 'a_fom_mesa', missao: 'a_fome', se: [{ semFlag: 'a_fom_covil' }, { aspecto: 'fome', v: 'vivo' }], ico: 'caveira' });
C.acao('mesa_vorragh', { t: 'Voltar à cabeceira da Mesa', cena: 'a_fom_vorragh', missao: 'a_fome', se: [{ flag: 'a_fom_covil' }, { aspecto: 'fome', v: 'vivo' }], ico: 'luta' });
C.chegada('graoseco', { cena: 'a_fom_eco', se: [{ aspecto: 'fome' }, { semFlag: 'a_fom_eco' }], uma: true });

const A_LUTA_FOME = { inim: [['asp_fome', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'A Boca que Anda' };

C.cena('a_fom_graoseco', {
  t: 'O Convite',
  nos: {
    ini: {
      txt: [
        'Na praça de Grãoseco, ao lado da panela comunitária, há uma carroça de pão. Pão branco, de trigo bom, coisa que a Terra Magra não vê desde antes da última coleta. Os lavradores fazem fila com os olhos fundos e as mãos abertas, e ninguém empurra ninguém, porque empurrar gasta força.',
        'Quem distribui é o único homem gordo num raio de dez léguas: Baltasar Fartura, de colete de seda, bochechas vermelhas e sorriso de festa. Junto com cada pão ele entrega um cartão branco, grosso como osso, com o desenho de uma mesa comprida e uma frase em letra de convite: "Um lugar à Mesa Longa, por família. Tragam quem tiver mais fome."',
        'Uma mulher magra, com duas crianças agarradas na saia, olha para o cartão como quem olha para uma porta.'
      ],
      fx: [{ missao: 'a_fome', etapa: 0 }],
      op: [
        { t: 'Falar com Baltasar', ir: 'baltasar' },
        { t: 'Falar com a mãe que segura o convite', fx: [{ flag: 'a_fom_g1' }], ir: 'celeste' },
        { t: 'Pegar um pão e um convite na fila', fx: [{ flag: 'a_fom_g2' }], ir: 'pao' }
      ]
    },
    hub: {
      txt: 'A fila anda. O pão acaba antes da fila. Os convites não acabam nunca.',
      op: [
        { t: 'Falar com a mãe que segura o convite', se: { semFlag: 'a_fom_g1' }, fx: [{ flag: 'a_fom_g1' }], ir: 'celeste' },
        { t: 'Pegar um pão e um convite na fila', se: { semFlag: 'a_fom_g2' }, fx: [{ flag: 'a_fom_g2' }], ir: 'pao' },
        { t: 'Seguir a carroça quando ela partir', se: { semFlag: 'a_fom_g3' }, fx: [{ flag: 'a_fom_g3' }], teste: { per: 'furtividade', cd: 14 }, ok: 'carroca', falha: 'carroca_mal' },
        { t: 'Ir ao sul, à aldeia do convite', se: { flag: 'a_fom_rota' }, fx: [{ flag: 'a_fom_gr' }, { missao: 'a_fome', etapa: 2 }], fim: true },
        { t: 'Ir ao Celeiro do Rei, de onde vem o pão', se: { flag: 'a_fom_pista_celeiro' }, fx: [{ flag: 'a_fom_gr' }, { missao: 'a_fome', etapa: 1 }], fim: true },
        { t: 'Apertar Baltasar', ir: 'baltasar' },
        { t: 'Deixar Grãoseco por enquanto', fim: true }
      ]
    },
    baltasar: {
      txt: [
        '— Eu não vendo nada, compadre. Eu convido. — Baltasar passa o braço pelos ombros de {lider}. Cheira a assado e a suor azedo. — Lá na Mesa ninguém passa fome. Nunca. As crianças comem primeiro, sempre primeiro, e depois a família leva comida para casa pelo resto da vida. É uma bênção.',
        'Enquanto ele fala, a barriga dele se mexe por baixo do colete. Não como barriga de gordo. Como coisa viva.'
      ],
      op: [
        { t: 'Prestar atenção no que ele não está dizendo', teste: { per: 'intuicao', cd: 14 }, ok: 'baltasar_medo', falha: 'baltasar_ri' },
        { t: 'Encostá-lo na carroça e perguntar de novo', teste: { per: 'intimidacao', cd: 15 }, ok: 'baltasar_medo', falha: 'baltasar_ri' },
        { t: 'Agradecer e voltar à praça', ir: 'hub' }
      ]
    },
    baltasar_medo: {
      txt: [
        'Baltasar para de sorrir. De perto, os olhos dele estão vermelhos e fundos, de quem não dorme há meses. — Eu sentei à Mesa uma vez — diz, baixinho. — Uma vez só. Agora eu não paro de comer, e ela não para de me cobrar. Se eu não levo convidados, o prato sou eu.',
        '— O pão vem do Celeiro do Rei. O intendente vende de noite, pelo portão dos fundos. Os convidados vão para o sul, para Vale-Doce. Lá eles deixam os pequenos. Lá eles... — Ele aperta a barriga, que se mexe. — Eu não sei o que acontece depois. Eu juro que não sei.'
      ],
      fx: [{ descobre: 'aldeia_criancas' }, { flag: 'a_fom_rota' }, { flag: 'a_fom_pista_celeiro' }],
      op: [
        { t: 'Soltá-lo e deixá-lo ir', ir: 'hub' },
        { t: 'Rasgar os convites da carroça na frente da fila', fx: [{ rep: 'povo', v: -1 }, { flag: 'a_fom_rasgados' }], ir: 'hub' },
        { t: 'Avisar que ele morre se entregar mais um convite', fx: [{ flag: 'a_fom_ameaca' }], ir: 'hub' }
      ]
    },
    baltasar_ri: {
      txt: 'Baltasar ri, dá um tapinha no rosto de {lider} e enfia um pão quente nas mãos de cada um. — Comam, comam. Ninguém pensa direito com fome. — E volta para a carroça cantarolando.',
      op: [
        { t: 'Comer o pão', fx: [{ cura: '1d4', em: 'todos' }], ir: 'hub' },
        { t: 'Dar o pão para uma criança da fila', fx: [{ rep: 'povo', v: 1 }], ir: 'hub' }
      ]
    },
    celeste: {
      txt: [
        'Dona Celeste Pó tem trinta anos e cara de cinquenta. Os filhos, Lino e Dora, têm seis e quatro, e não brincam: ficam encostados nas pernas dela para economizar força. O marido foi levado pelos coletores no outono, por esconder um saco de trigo debaixo do assoalho.',
        '— Lá ninguém passa fome — diz ela, apertando o convite contra o peito. — Disseram que as crianças comem primeiro. Eu vou hoje à noite. Não me olhem assim. Vocês têm comida para me dar até a próxima colheita? Têm?'
      ],
      op: [
        { t: 'Dar a ela dinheiro para chegar à próxima colheita', se: { ouro: 30 }, fx: [{ ouro: -30 }, { rep: 'povo', v: 1 }, { flag: 'a_fom_celeste_fica' }], ir: 'celeste_fica' },
        { t: 'Dar a ela as rações que carregam', se: { item: 'racao' }, fx: [{ tira: 'racao' }, { flag: 'a_fom_celeste_fica' }], ir: 'celeste_fica' },
        { t: 'Tomar o convite das mãos dela', fx: [{ flag: 'a_fom_celeste_fica' }, { flag: 'a_fom_convite' }], ir: 'celeste_raiva' },
        { t: 'Deixar que ela decida', fx: [{ flag: 'a_fom_celeste_vai' }], ir: 'hub' }
      ]
    },
    celeste_fica: {
      txt: 'Celeste conta o que recebeu duas vezes. Depois chora de raiva, sem barulho. — Isso dá até o inverno. E depois do inverno? — Ela rasga o convite em quatro, devagar, olhando para {voces}, como quem cobra uma promessa que ninguém fez.',
      op: [
        { t: 'Prometer que depois do inverno a fome vai ser outra', ir: 'hub' },
        { t: 'Não prometer nada', ir: 'hub' }
      ]
    },
    celeste_raiva: {
      txt: 'Celeste não grita. Pega os filhos pela mão e vai embora sem olhar para trás. Na porta de casa, ela se vira uma vez só. — Quando eles morrerem de fome aqui dentro, vocês voltam para ver.',
      op: [
        { t: 'Deixar umas moedas na soleira dela', fx: [{ ouro: -5 }], ir: 'hub' },
        { t: 'Ir embora com o convite na mão', ir: 'hub' }
      ]
    },
    pao: {
      txt: [
        'O pão é quente e pesado. O convite é frio, liso, e cheira de leve a carne assada. Baltasar pisca para {voces} ao entregar.',
        'No verso, em letra menor: "Apresente-se em Vale-Doce, ao sul de Grãoseco. Leve quem tiver mais fome."'
      ],
      fx: [{ item: 'racao' }, { flag: 'a_fom_convite' }, { descobre: 'aldeia_criancas' }, { flag: 'a_fom_rota' }],
      op: [
        { t: 'Guardar o pão e o convite', ir: 'hub' },
        { t: 'Quebrar o convite em dois e guardar só o pão', ir: 'hub' }
      ]
    },
    carroca: {
      txt: [
        'Ao entardecer, a carroça vazia sai de Grãoseco pela estrada do norte. Não vai longe: para no portão dos fundos do Celeiro do Rei, onde soldados de Ferro já esperam com sacos de trigo empilhados.',
        'Baltasar entrega uma bolsa pesada. Recebe os sacos. Antes de partir, entrega também uma bandeja de prata coberta, que um homem baixo e redondo, de casaco de intendente, recebe como quem recebe uma hóstia.'
      ],
      fx: [{ flag: 'a_fom_pista_celeiro' }],
      op: [
        { t: 'Voltar a Grãoseco antes que vejam {voces}', ir: 'hub' },
        { t: 'Anotar quantos sacos saíram', ir: 'hub' }
      ]
    },
    carroca_mal: {
      txt: 'A carroça some na poeira da estrada, e o trigo cinzento dos dois lados é igual em todas as direções. Quando {voces} acha{m} o caminho de volta, já é noite.',
      op: [
        { t: 'Voltar à praça cansado{s}', ir: 'hub' },
        { t: 'Xingar a poeira e voltar', ir: 'hub' }
      ]
    }
  }
});

C.cena('a_fom_celeiro', {
  t: 'O Grão do Rei',
  nos: {
    ini: {
      txt: [
        'O Celeiro do Rei é uma fortaleza quadrada de pedra cinzenta, com seteiras estreitas por onde sai cheiro de pão. Lá dentro há grão para três anos, apodrecendo trancado. Na muralha, soldados de Ferro gordos jogam dados. Na estrada em frente, um menino magro fica parado só para sentir o cheiro.',
        'De dia, o portão da frente só abre para receber. De noite, dizem, o dos fundos abre para vender.'
      ],
      extra: [{ se: { imp: 'ferro', v: 'morto' }, txt: 'Nem com o trono de Ferro vazio o Celeiro abriu. Ninguém mandou abrir. Ninguém sabe mais quem manda.' }],
      fx: [{ missao: 'a_fome', etapa: 1 }],
      op: [
        { t: 'Pedir para falar com o intendente', teste: { per: 'persuasao', cd: 14 }, ok: 'gaspar', falha: 'barrado' },
        { t: '[Soldado de Durnhal] Mostrar a insígnia e pedir o livro de saídas', se: { antecedente: 'soldado' }, ir: 'livro' },
        { t: 'Esperar a noite junto ao portão dos fundos', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'noite', falha: 'noite_mal' },
        { t: 'Ir embora', fim: true }
      ]
    },
    barrado: {
      txt: 'O sargento da guarita ri com a boca cheia de pão. — O intendente não recebe pedinte. — Dois soldados empurram {voces} para a estrada, junto com o menino magro.',
      op: [
        { t: 'Esperar a noite junto ao portão dos fundos', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'noite', falha: 'noite_mal' },
        { t: 'Ir embora e voltar outro dia', fim: true }
      ]
    },
    gaspar: {
      txt: [
        'O Intendente Gaspar Moenda recebe {voces} numa sala cheia de sacos, quebrando nozes. Não nega nada.',
        '— O grão é do Imperador. O Imperador não come grão. Se eu der ao povo, me enforcam na frente do Celeiro, com placa e tudo. Se eu vendo ao gordo, ninguém pergunta, e ainda me sobra um jantar. — Ele estala uma noz. — E o povo come o pão do gordo. Vocês preferiam que o grão apodrecesse trancado?'
      ],
      op: [
        { t: 'Arrancar dele para onde vai a carroça', teste: { per: 'intimidacao', cd: 14 }, ok: 'livro', falha: 'gaspar_cala' },
        { t: 'Obrigá-lo a abrir o Celeiro para as aldeias', luta: { inim: [['juramentado', 2], ['bandido', 2]], ok: 'aberto', fuga: 'fora' } },
        { t: 'Cobrar uma parte do negócio para ficar calado', fx: [{ ouro: 100 }, { trevas: 1, em: 'escolher' }], ir: 'livro' }
      ]
    },
    gaspar_cala: {
      txt: 'Gaspar toca uma sineta. A porta se enche de soldados. — Acompanhem os visitantes até a estrada — diz, e volta para as nozes.',
      op: [
        { t: 'Sair sem resistir e voltar à noite', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'noite', falha: 'noite_mal' },
        { t: 'Ir embora', fim: true }
      ]
    },
    noite: {
      txt: [
        'Depois da meia-noite, o portão dos fundos range. Soldados carregam sacos de trigo numa carroça sem bandeira, a mesma carroça de pão que roda pelas aldeias. Quem recebe o pagamento é o Intendente Gaspar Moenda, baixo e redondo, que conta as moedas antes de guardar.',
        'Depois o cocheiro entrega a ele outra coisa: uma bandeja de prata coberta. O intendente levanta a tampa ali mesmo e come com as mãos, de pé, gemendo. Carne, molho, pão. A bandeja não esvazia.'
      ],
      op: [
        { t: 'Saltar sobre o intendente e os guardas', luta: { inim: [['juramentado', 2], ['bandido', 2]], ok: 'gaspar_preso', fuga: 'fora' } },
        { t: 'Esperar a carroça partir e pegar o livro de saídas na guarita', teste: { per: 'prestidigitacao', cd: 14 }, ok: 'livro', falha: 'noite_mal' },
        { t: 'Seguir a carroça para o sul', ir: 'seguir' }
      ]
    },
    noite_mal: {
      txt: 'Uma sentinela tropeça em {voces} no escuro e grita antes de cair. Tochas acendem na muralha.',
      op: [
        { t: 'Lutar com a patrulha', luta: { inim: [['juramentado', 1], ['bandido', 2]], ok: 'livro', fuga: 'fora' } },
        { t: 'Fugir pelo campo de trigo', ir: 'fora' }
      ]
    },
    gaspar_preso: {
      txt: [
        'Gaspar está de joelhos na terra, com o nariz sangrando e a bandeja de prata virada ao lado. A comida que caiu continua fumegando no chão, sem esfriar. Ele olha para ela como cão olha para osso.',
        '— A carroça vai para Vale-Doce, ao sul de Grãoseco — diz, babando. — Os convidados deixam os pequenos lá e seguem para a Mesa. Eu só vendo o grão. Eu só vendo o grão!'
      ],
      fx: [{ descobre: 'aldeia_criancas' }, { flag: 'a_fom_rota' }, { flag: 'a_fom_cel' }, { missao: 'a_fome', etapa: 2 }],
      op: [
        { t: 'Abrir o portão do Celeiro para as aldeias', fx: [{ rep: 'povo', v: 2 }, { rep: 'ferro', v: -2 }, { flag: 'a_fom_aberto' }], fim: true },
        { t: 'Amarrar Gaspar no portão com a bandeja no colo, fora do alcance da boca', fim: true },
        { t: 'Chutar a bandeja para longe e partir para o sul', fim: true }
      ]
    },
    aberto: {
      txt: [
        'Os guardas fogem ou ficam no chão. O portão da frente do Celeiro do Rei abre pela primeira vez para fora, e o menino magro da estrada é o primeiro a entrar. Em uma hora, a notícia chega a Grãoseco. Em duas, há gente carregando sacos nas costas pela estrada, rindo e chorando.',
        'Um soldado escapa a cavalo para o norte, para Ferrumgard. Gaspar, amarrado, conta que a carroça de Baltasar vai para Vale-Doce, ao sul.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { rep: 'ferro', v: -2 }, { flag: 'a_fom_aberto' }, { descobre: 'aldeia_criancas' }, { flag: 'a_fom_rota' }, { flag: 'a_fom_cel' }, { missao: 'a_fome', etapa: 2 }],
      op: [
        { t: 'Ajudar a carregar os sacos até Grãoseco', fx: [{ dias: 1 }], fim: true },
        { t: 'Partir para o sul antes que Ferro responda', fim: true }
      ]
    },
    livro: {
      txt: 'O livro de saídas do Celeiro é caprichado. Toda lua, a mesma linha: "Quarenta sacos. Vale-Doce, por conta da Mesa." Ao lado, em letra menor, alguém fez uma conta de quantas bocas a menos a Terra Magra tem para alimentar, e sublinhou o resultado duas vezes.',
      fx: [{ descobre: 'aldeia_criancas' }, { flag: 'a_fom_rota' }, { flag: 'a_fom_cel' }, { missao: 'a_fome', etapa: 2 }],
      op: [
        { t: 'Arrancar a página e guardar', fim: true },
        { t: 'Rasgar o livro inteiro e partir para o sul', fim: true }
      ]
    },
    seguir: {
      txt: 'A carroça carregada segue a noite inteira para o sul, contornando Grãoseco por fora. Ao amanhecer, entra numa aldeia de varais cheios de roupa pequena. Baltasar desce, abraça os moradores, que estão gordos e sorrindo, e descarrega o trigo.',
      fx: [{ descobre: 'aldeia_criancas' }, { flag: 'a_fom_rota' }, { flag: 'a_fom_cel' }, { missao: 'a_fome', etapa: 2 }],
      op: [
        { t: 'Entrar na aldeia logo atrás da carroça', fx: [{ viajar: 'aldeia_criancas' }], cena: 'a_fom_aldeia' },
        { t: 'Voltar e entrar na aldeia outro dia', fim: true }
      ]
    },
    fora: {
      txt: 'O trigo cinzento esconde {voces} até a muralha sumir. Os sinos do Celeiro tocam até o amanhecer.',
      op: [
        { t: 'Voltar quando a guarda relaxar', fim: true },
        { t: 'Ir direto para Grãoseco', fim: true }
      ]
    }
  }
});

C.cena('a_fom_aldeia', {
  t: 'A Aldeia Sem Crianças',
  nos: {
    ini: {
      txt: [
        'Vale-Doce tem berços nas varandas, cavalinhos de pau encostados nas portas, roupinhas secando nos varais. Não há uma criança. Nenhuma. O silêncio de uma aldeia sem criança é diferente de qualquer outro silêncio.',
        'Os pais estão gordos. Na Terra Magra, onde até os cães têm as costelas à mostra, eles têm papada, bochecha, barriga. Cozinham o dia inteiro, nas portas, em panelas que nunca esvaziam. E sorriem. Sorriem demais.',
        '— Bem-vindos! — diz uma mulher de avental, mexendo um caldeirão. — Vieram pela Mesa? Os nossos pequenos estão lá. Lá eles comem primeiro.'
      ],
      fx: [{ missao: 'a_fome', etapa: 2 }],
      op: [
        { t: 'Perguntar pelo menino cujo nome está bordado numa camisinha do varal', fx: [{ flag: 'a_fom_a1' }], ir: 'nome' },
        { t: 'Entrar numa das casas', fx: [{ flag: 'a_fom_a2' }], ir: 'casa' },
        { t: 'Perguntar o caminho da Mesa', ir: 'caminho' }
      ]
    },
    hub: {
      txt: 'As panelas fervem em todas as portas. Ninguém para de mexer.',
      op: [
        { t: 'Perguntar pelo menino da camisinha bordada', se: { semFlag: 'a_fom_a1' }, fx: [{ flag: 'a_fom_a1' }], ir: 'nome' },
        { t: 'Entrar numa das casas', se: { semFlag: 'a_fom_a2' }, fx: [{ flag: 'a_fom_a2' }], ir: 'casa' },
        { t: 'Perguntar o caminho da Mesa', ir: 'caminho' },
        { t: 'Ir embora de Vale-Doce', fim: true }
      ]
    },
    nome: {
      txt: [
        'A camisinha diz "Tonico" em linha vermelha. A mulher do avental para de mexer. — Tonico é meu. Ele está na Mesa. Ele come primeiro.',
        'O sorriso dela racha, devagar, como reboco velho. — Eu levei ele pela mão. Puseram ele sentado numa cadeirinha, na frente de um prato cheio, e me deram um cesto para trazer para casa. Eu trouxe. Eu comi. Desde aquele dia eu não consigo parar de comer, e eu não sei... eu não sei se ele...',
        'Ela volta a mexer o caldeirão, mais depressa, e volta a sorrir.'
      ],
      op: [
        { t: 'Pôr a mão no ombro dela', ir: 'hub' },
        { t: 'Perguntar quantas crianças foram para a Mesa', ir: 'hub' }
      ]
    },
    casa: {
      txt: [
        'A casa de Ilário cheira a assado e a podre. Há comida em todo canto: pão mofando na mesa, carne esverdeada no armário, potes de banha. Na parede da cozinha, risquinhos de carvão marcam a altura de três crianças, ano após ano. Os três riscos param no mesmo dia.',
        'Ilário está sentado ao lado de um berço vazio, entalhando colheres de pau. Já tem uma pilha. — Uma para cada um, para comerem na Mesa — diz, sem levantar a cabeça. — A fome passou, sabe? A gente nunca mais teve fome. Nunca mais.'
      ],
      op: [
        { t: 'Perguntar se ele quer ver os filhos', ir: 'ilario' },
        { t: 'Deixá-lo com as colheres', ir: 'hub' }
      ]
    },
    ilario: {
      txt: '— Ver? — Ilário levanta a cabeça pela primeira vez. Os olhos estão secos e muito abertos. — Eu quero. Eu quero ver se eles estão comendo. Ninguém volta para dizer. — Ele junta as colheres de pau no avental e fica de pé.',
      op: [
        { t: 'Levar Ilário junto até a Mesa', fx: [{ flag: 'a_fom_ilario' }], ir: 'hub' },
        { t: 'Dizer a ele que fique e espere', ir: 'hub' }
      ]
    },
    caminho: {
      txt: [
        'A pergunta muda a aldeia. As colheres param nas panelas. Os pais saem das portas, um por um, com facas de cozinha, enxadas, ferros de lareira. Continuam sorrindo.',
        '— Ninguém vai à Mesa sem convite — diz a mulher do avental. — Se a Mesa acabar, a fome volta. Vocês não sabem o que é a fome. A gente sabe. A gente prefere qualquer coisa.'
      ],
      op: [
        { t: 'Mostrar o convite de Baltasar', se: { flag: 'a_fom_convite' }, ir: 'passagem' },
        { t: 'Convencer os pais de que os filhos não estão comendo', teste: { per: 'persuasao', cd: 15 }, ok: 'passagem', falha: 'pais' },
        { t: 'Passar por eles à força', ir: 'pais' },
        { t: 'Contornar a aldeia pelos campos, à noite', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'passagem', falha: 'pais' }
      ]
    },
    pais: {
      txt: 'Os pais vêm todos de uma vez, sem técnica, com a força de quem come há meses sem parar. Um homem enorme abre caminho com um machado de rachar lenha. Ninguém grita. Sorriem até o fim.',
      op: [
        { t: 'Derrubar os pais sem matar', luta: { inim: [['bandido', 5]], ok: 'pais_caidos', fuga: 'fora', titulo: 'Os Pais de Vale-Doce' } },
        { t: 'Recuar e voltar outro dia', ir: 'fora' }
      ]
    },
    pais_caidos: {
      txt: [
        'Os pais ficam no chão, de nariz quebrado e dedos torcidos, e choram. Mas não pelos golpes. Choram de fome. A fome voltou para eles no instante em que largaram as panelas.',
        'A mulher do avental aponta o sul com a mão sangrando. — Vão. Vão e vejam. Depois voltem e me contem, que eu não aguento ir.'
      ],
      fx: [{ descobre: 'mesa_vorragh' }, { flag: 'a_fom_ald' }, { missao: 'a_fome', etapa: 3 }],
      op: [
        { t: 'Seguir para o sul', fim: true },
        { t: 'Deixar uma ração para a mulher do avental', se: { item: 'racao' }, fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir sem olhar para trás', fim: true }
      ]
    },
    passagem: {
      txt: 'Os pais abrem caminho, devagar, e voltam para as panelas. A mulher do avental aponta o sul, onde o trigo acaba e começa um campo de terra lisa. — Ande com fome — diz. — A Mesa encontra quem tem fome.',
      fx: [{ descobre: 'mesa_vorragh' }, { flag: 'a_fom_ald' }, { missao: 'a_fome', etapa: 3 }],
      op: [
        { t: 'Seguir para o sul', fim: true },
        { t: 'Agradecer, sem saber bem por quê', fim: true }
      ]
    },
    fora: {
      txt: 'Vale-Doce fica para trás, com as panelas fumegando e os varais balançando roupinhas que ninguém vai vestir.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Arrancar uma camisinha do varal e guardar', fim: true }
      ]
    }
  }
});

C.cena('a_fom_mesa', {
  t: 'A Mesa Longa',
  nos: {
    ini: {
      txt: [
        'No meio do campo de terra lisa há um salão de banquete sem paredes: só um teto de vigas sobre colunas e, embaixo, uma mesa. A mesa começa ali e vai embora até perder de vista, para o sul, para o horizonte, para além dele. Toalha branca, castiçais acesos, travessas de prata.',
        'Nunca falta comida. Leitões assados com a maçã na boca, pães do tamanho de rodas, frutas que não crescem em Vaelmor, molhos, tortas, vinho. Tudo fumega, como se tivesse acabado de sair do forno. O cheiro entra pela boca, desce até o estômago e aperta.',
        'Ao longo da mesa, sentados, os convidados comem. Estão magros como esqueletos e comem com as duas mãos, sem parar, sem mastigar.'
      ],
      extra: [{ se: { flag: 'a_fom_ilario' }, txt: 'Ilário segura a manga de {lider} com força, com o avental cheio de colheres de pau.' }],
      fx: [{ missao: 'a_fome', etapa: 3 }],
      op: [
        { t: 'Passar ao lado da comida sem olhar', teste: { sv: 'sab', cd: 14, quem: 'todos' }, falhaFx: [{ cond: 'faminto' }], ok: 'convivas', falha: 'comeu' },
        { t: 'Provar um bocado, só um, para entender', fx: [{ cond: 'faminto', em: 'escolher' }], ir: 'bocado' },
        { t: 'Recuar antes que a comida chame', fim: true }
      ]
    },
    bocado: {
      txt: 'Tem o gosto de tudo o que {ator} já quis comer na vida, de uma vez. E no instante em que desce, a fome dobra. Triplica. A mão de {ator} já está procurando o segundo pedaço sem que ninguém tenha mandado.',
      op: [
        { t: 'Arrancar o garfo da mão de {ator}', ir: 'convivas' },
        { t: 'Deixar {ator} comer mais um pouco', fx: [{ dano: '1d8', t: 'necro', em: 'ator' }], ir: 'convivas' }
      ]
    },
    comeu: {
      txt: 'Quem falhou já está com a boca cheia antes de perceber que sentou. A comida não enche. A comida abre. Os outros precisam puxar pelos ombros, pelo cabelo, enquanto a mão continua levando garfada à boca.',
      op: [
        { t: 'Levantar quem sentou e seguir', ir: 'convivas' },
        { t: 'Bater na mão de quem come até largar o garfo', ir: 'convivas' }
      ]
    },
    convivas: {
      txt: [
        'Os convidados viram a cabeça ao mesmo tempo, de boca cheia. As barrigas estão rachadas, abertas há muito tempo, e o que entra pela boca escorre pelo rasgo de volta para a toalha. Eles não morrem de fome. Também não matam a fome. Só comem.',
        '— Sentem — diz um deles, com a voz entupida. — Tem lugar. Sempre tem lugar.'
      ],
      op: [
        { t: 'Recusar o lugar e abrir caminho', luta: { inim: [['a_conviva', 3], ['larva_fome', 2]], ok: 'cadeiras', fuga: 'fora' } },
        { t: 'Correr por cima da mesa, entre as travessas', teste: { per: 'acrobacia', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'perf' }], ok: 'cadeiras', falha: 'cadeiras' }
      ]
    },
    cadeiras: {
      txt: [
        'Mais adiante, a mesa muda. As cadeiras ficam pequenas. Cadeirinhas de criança, de pernas curtas, centenas, uma depois da outra, até onde a vista alcança. Diante de cada uma, um prato cheio até a borda. Comida intocada, quente, perfeita.',
        'As cadeirinhas estão vazias. Em algumas há uma colher de pau caída no assento. A comida da Mesa não alimenta: quem senta come até o fim e morre de fome com a boca cheia. Ninguém precisa explicar. Os pratos explicam.'
      ],
      extra: [{ se: { flag: 'a_fom_ilario' }, txt: 'Ilário anda entre as cadeirinhas lendo nomes que não estão escritos em lugar nenhum. Para diante de três, juntas. Põe uma colher de pau em cada assento. Não chora. Senta no chão, entre elas, e não quer mais levantar.' }],
      op: [
        { t: 'Virar os pratos das cadeirinhas no chão', luta: { inim: [['larva_fome', 4]], ok: 'cabeceira', fuga: 'fora', titulo: 'As Crias da Fome' } },
        { t: 'Seguir em frente sem tocar em nada', ir: 'cabeceira' },
        { t: 'Levantar Ilário do chão e levá-lo junto', se: { flag: 'a_fom_ilario' }, ir: 'cabeceira' }
      ]
    },
    cabeceira: {
      txt: 'A mesa termina, enfim, numa cabeceira alta como um trono. Ali está a coisa que come. Sentada, de pé ou deitada, é difícil dizer. O chão treme a cada mordida.',
      fx: [{ flag: 'a_fom_covil' }, { missao: 'a_fome', etapa: 4 }],
      op: [
        { t: 'Aproximar-se da cabeceira', cena: 'a_fom_vorragh' },
        { t: 'Voltar outro dia, de barriga cheia', fim: true }
      ]
    },
    fora: {
      txt: 'O cheiro da Mesa segue {voces} por meia légua. Depois some, e fica só a fome que ele deixou.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Comer uma ração inteira de uma vez, por raiva', se: { item: 'racao' }, fx: [{ tira: 'racao' }, { cura: '1d6', em: 'lider' }], fim: true },
        { t: 'Apertar o cinto e seguir', fim: true }
      ]
    }
  }
});

C.cena('a_fom_vorragh', {
  t: 'A Boca que Anda',
  nos: {
    ini: {
      txt: [
        'É uma boca. Uma boca do tamanho de uma porta de celeiro, cheia de dentes de todos os tipos, de gente, de cavalo, de cão, sobre um corpo que é só estômago e pernas, muitas pernas, de muitos bichos. Os olhos ficam dentro da boca, no céu dela, e olham para fora por entre os dentes.',
        'Ela come sem parar. Come a mesa, as travessas, a toalha. E tudo o que entra cai de volta por rasgos no corpo, inteiro e quente, sobre a mesa, que se estende de novo. O banquete que não acaba é ela.',
        'Quando fala, fala com muitas vozes ao mesmo tempo, todas roucas, todas pedindo: — Sentem. Vocês estão com fome. Eu sinto daqui.'
      ],
      op: [
        { t: 'Perguntar o que ela é', ir: 'quem' },
        { t: 'Sentar na outra cabeceira e comer com ela até um dos dois parar', teste: { sv: 'con', cd: 16, quem: 'melhor' }, ok: 'disputa_ok', falha: 'disputa_mal', falhaFx: [{ cond: 'faminto', em: 'ator' }, { dano: '2d6', t: 'necro', em: 'ator' }] },
        { t: 'Atacar', luta: A_LUTA_FOME }
      ]
    },
    quem: {
      txt: [
        '— Eu sou o fim de quem não come. — As vozes se atropelam. — Eu ando onde o grão não chega. Eu sento onde a panela esvazia. Antes eu andava magro, de casa em casa, de inverno em inverno. Depois me deram esta mesa.',
        '— Não fui eu que tranquei o celeiro. Não fui eu que vendi o pão. Não fui eu que levei os pequenos pela mão. Eles põem a mesa. Eu só sento na cabeceira.',
        '— Minha irmã do gelo come devagar, um dedo por noite. Meu irmão da névoa nem come: espera. Eu não tenho paciência. Eu tenho fome. Meu nome é Vorragh, e eu tenho fome.'
      ],
      op: [
        { t: 'Perguntar pelas crianças das cadeirinhas', ir: 'criancas' },
        { t: 'Atacar', luta: A_LUTA_FOME },
        { t: 'Desafiar Vorragh a comer até um dos dois parar', teste: { sv: 'con', cd: 16, quem: 'melhor' }, ok: 'disputa_ok', falha: 'disputa_mal', falhaFx: [{ cond: 'faminto', em: 'ator' }, { dano: '2d6', t: 'necro', em: 'ator' }] }
      ]
    },
    criancas: {
      txt: '— Elas comeram. — As vozes ficam quase gentis. — Comeram tudo o que puseram na frente delas, e não adiantou, porque aqui nunca adianta. Os pais sabiam. Os pais sempre sabem. Por isso engordam: comem pelos dois.',
      op: [
        { t: 'Responder com aço', luta: A_LUTA_FOME },
        { t: 'Ir embora com isso no estômago', fim: true }
      ]
    },
    disputa_ok: {
      txt: [
        '{ator} senta na outra cabeceira e come. Come junto com a Boca, bocado por bocado, sem parar, com o estômago queimando e as lágrimas descendo. E então, no meio de um pedaço de pão, {ator} para. Simplesmente para. Larga o pão na toalha.',
        'Vorragh para também, com um leitão pela metade entre os dentes. Os olhos no céu da boca piscam, espantados. Nunca ninguém tinha parado. O grupo inteiro sente isso como um sino batendo no peito.'
      ],
      fx: [{ cond: 'abencoado', em: 'todos' }],
      op: [
        { t: 'Aproveitar o espanto e atacar', luta: A_LUTA_FOME },
        { t: 'Perguntar a Vorragh o que ele é, agora que ele escuta', ir: 'quem' }
      ]
    },
    disputa_mal: {
      txt: '{ator} come, e come, e não consegue parar. Os outros precisam arrancar {ator.o} da cadeira à força, com a boca cheia e as mãos sujas de molho, chorando de fome. A Boca ri com todas as vozes.',
      op: [
        { t: 'Atacar de raiva', luta: A_LUTA_FOME },
        { t: 'Arrastar {ator} para longe da Mesa', ir: 'foge' }
      ]
    },
    derrota: {
      txt: [
        'Vocês acordam na praça de Grãoseco, deitados perto da panela comunitária, magros como os lavradores. As roupas estão largas. Ninguém sabe dizer quantos dias passaram.',
        'Alguém deu caldo na boca de vocês com uma colher de pau, enquanto dormiam. Ninguém diz do que era o caldo.'
      ],
      fx: [{ dias: 3 }, { cond: 'faminto', em: 'todos' }, { viajar: 'graoseco' }],
      op: [
        { t: 'Perguntar do que era o caldo', fim: true },
        { t: 'Não perguntar', fim: true }
      ]
    },
    foge: {
      txt: 'Atrás de {voces}, a Mesa se estende de novo, arrumada, fumegante, paciente. As vozes da Boca chamam por um bom pedaço do caminho.',
      op: [
        { t: 'Voltar quando estiverem prontos', fim: true },
        { t: 'Vomitar no trigo e seguir', fim: true }
      ]
    },
    vence: {
      txt: [
        'A Boca tomba de lado e as pernas, todas, param de se mexer. A comida da Mesa apodrece num instante, até o horizonte: os leitões viram carne verde, os pães viram mofo, o vinho vira vinagre e mosca. Os convidados largam os talheres e começam a gritar.',
        '— Agora vocês decidem — dizem as vozes, fracas. — Com fome. Decidam com fome, para ver como é.'
      ],
      op: [
        { t: 'Decidir', ir: 'escolha' },
        { t: 'Mandar as vozes calarem', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'O fedor da comida podre cobre o campo. A Boca respira devagar, de olhos fechados no céu da boca.',
      extra: [{ se: { flag: 'a_fom_ilario' }, txt: 'Lá atrás, entre as cadeirinhas, Ilário continua sentado no chão.' }],
      op: [
        { t: 'Destruir Vorragh', ir: 'destroi' },
        { t: 'Um de vocês acolhe o que ele é', fx: [{ aspecto: 'fome', v: 'acolhido', em: 'escolher' }], ir: 'acolhe' },
        { t: 'Ouvir o acordo que as vozes oferecem', ir: 'acordo' },
        { t: 'Perguntar o que muda no mundo se ele deixar de existir', ir: 'pergunta' }
      ]
    },
    pergunta: {
      txt: '— Se eu acabar, ninguém mais morre de fome. Ninguém. — As vozes riem. — E ninguém mais fica satisfeito. Vocês vão comer e comer e continuar ocos. Vão emagrecer até virar couro sobre osso, e ficar de pé, e continuar com fome. A fome não morre comigo. Só o fim dela.',
      op: [
        { t: 'Pensar nisso', ir: 'escolha' },
        { t: 'Dizer que a Terra Magra já vive assim', ir: 'escolha' }
      ]
    },
    acordo: {
      txt: [
        '— Me deixem ir. Eu largo a Terra Magra. A Mesa some, as aldeias param de me trazer os pequenos, e o gordo do colete fica livre. — As vozes baixam. — Mas eu tenho que sentar em algum lugar.',
        '— Abram para mim o Celeiro do Rei. Lá dentro há grão para três anos e soldados gordos que nunca passaram fome. Eu sento lá. Eu como lá. E um de vocês abre o portão para mim, com a própria mão.'
      ],
      op: [
        { t: 'Aceitar: um de vocês vai abrir o portão do Celeiro', fx: [{ dom: 'a_marca_fome', em: 'escolher' }], ir: 'poupa' },
        { t: 'Recusar e voltar à decisão', ir: 'escolha' }
      ]
    },
    destroi: {
      txt: [
        'A Boca fecha. Pela primeira vez desde que existe, fecha. Os dentes se encaixam uns nos outros com um estalo de osso, o corpo murcha como saco vazio, e o saco vira pó, e o vento leva o pó.',
        'A Mesa desaparece. Os convidados ficam sentados no chão, em fila, no meio do campo. Não morrem. Olham as próprias mãos vazias e têm fome. Vão ter fome para sempre, e nunca vão morrer dela.',
        'Onde ficava a cabeceira, ficou um cinto de couro grosso, de fivela de prata, que um dia foi de alguém muito gordo.'
      ],
      fx: [{ aspecto: 'fome', v: 'destruido' }, { missao: 'a_fome', fim: 'concluida' }, { xp: 750 }, { item: 'cinto_banquete' }],
      op: [
        { t: 'Levar os convidados de volta às aldeias', fx: [{ rep: 'povo', v: 1 }, { dias: 1 }], fim: true },
        { t: 'Recolher as colheres de pau das cadeirinhas', fim: true },
        { t: 'Ir embora sem olhar para trás', fim: true }
      ]
    },
    acolhe: {
      txt: [
        'A Boca abre uma última vez, e {ator} entra nela, ou ela entra em {ator}; ninguém consegue dizer qual dos dois. Quando o vento leva o pó, só {ator} está ali, de pé, com o estômago roncando como um bicho.',
        '{ator} nunca mais vai passar fome. Também nunca mais vai ficar satisfeit{ator.o}. A comida vai ter o gosto de tudo e não vai encher nada. Atrás, os convidados caem de cara no chão, um por um, e finalmente morrem, com as mãos vazias.',
        'Onde ficava a cabeceira, ficou um cinto de couro grosso, de fivela de prata.'
      ],
      fx: [{ missao: 'a_fome', fim: 'concluida' }, { xp: 750 }, { item: 'cinto_banquete' }],
      op: [
        { t: 'Oferecer a {ator} a última ração', se: { item: 'racao' }, fx: [{ tira: 'racao' }], fim: true },
        { t: 'Enterrar os convidados no campo', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora depressa', fim: true }
      ]
    },
    poupa: {
      txt: [
        'Na noite seguinte, {ator} caminha até o Celeiro do Rei com a Boca vindo atrás, invisível, pesada como tempestade. {ator} abre o portão dos fundos com a própria mão. Os soldados gordos riem do intruso. Depois param de rir.',
        'A Mesa sumiu da Terra Magra. Os convidados que sobraram voltam para casa de quatro. Do Celeiro, durante dias, ouvem-se gritos. Depois, nada. Pelas seteiras não sai mais cheiro de pão.',
        'Na terra, perto da antiga cabeceira, ficou um cinto de couro de fivela de prata.'
      ],
      fx: [{ aspecto: 'fome', v: 'poupado' }, { missao: 'a_fome', fim: 'concluida' }, { xp: 750 }, { item: 'cinto_banquete' }, { rep: 'ferro', v: -2 }, { trevas: 1, em: 'ator' }],
      op: [
        { t: 'Ficar longe do Celeiro para sempre', fim: true },
        { t: 'Voltar a Vale-Doce para contar aos pais', fim: true }
      ]
    }
  }
});

C.cena('a_fom_eco', {
  t: 'Grãoseco, Depois da Mesa',
  nos: {
    ini: {
      txt: 'Grãoseco continua magra. A panela da praça continua no fogo. Mas a aldeia tem outra cara.',
      fx: [{ flag: 'a_fom_eco' }],
      extra: [
        { se: { aspecto: 'fome', v: 'destruido' }, txt: 'Ninguém morre mais de fome na Terra Magra. A mulher que mexe a panela está tão magra que dá para ver os dentes por trás das bochechas, e mexe assim mesmo. Os lavradores comem o que acham, casca, terra, couro de sapato, e nada enche. As crianças que sobraram choram de fome dia e noite e não morrem. Os coletores do Imperador cobram o dobro: se ninguém morre, ninguém precisa comer.' },
        { se: { aspecto: 'fome', v: 'acolhido' }, txt: 'A fome da Terra Magra afrouxou um pouco, como um cinto que alguém soltou um furo. A panela rende mais. Os cães seguem quem carrega a Boca, babando. Quando essa pessoa come, a taverna inteira para e olha, porque ela come como quem reza e nunca termina o prato.' },
        { se: { aspecto: 'fome', v: 'poupado' }, txt: 'A Mesa sumiu, os convites sumiram, Baltasar sumiu. O Celeiro do Rei está fechado e calado, e pelas seteiras não sai mais cheiro de pão. Os soldados de outros postos não chegam perto. O grão de três anos continua lá dentro, e ninguém tem coragem de ir buscar.' },
        { se: { flag: 'a_fom_celeste_vai' }, txt: 'Dona Celeste Pó está na praça, gorda, sorrindo demais, mexendo uma panela que não esvazia. Lino e Dora não estão com ela.' },
        { se: { flag: 'a_fom_celeste_fica' }, txt: 'Dona Celeste Pó passa com Lino e Dora pela mão. Os três estão magros como varas. Os três estão vivos.' },
        { se: { flag: 'a_fom_aberto' }, txt: 'Ainda falam do dia em que o Celeiro abriu. Falam também dos enforcados que Ferro deixou na estrada depois.' }
      ],
      op: [
        { t: 'Perguntar por notícias de Vale-Doce', ir: 'vale' },
        { t: 'Dar as rações que carregam às crianças da praça', se: { item: 'racao' }, fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Pagar ao padeiro para assar pão para as crianças', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    vale: {
      txt: 'Um lavrador que vende lenha no sul conta o que viu em Vale-Doce.',
      extra: [
        { se: { aspecto: 'fome', v: 'destruido' }, txt: 'Os pais emagreceram todos de uma vez. Continuam cozinhando, mas a comida não sacia, e eles passam o dia sentados nas varandas, ao lado dos berços, com fome. Não vão morrer disso. Não vão parar de sentir.' },
        { se: { aspecto: 'fome', v: 'acolhido' }, txt: 'As panelas esvaziaram. Os pais tiveram fome pela primeira vez em anos e foram, em fila, até o campo onde ficava a Mesa. Voltaram com as colheres de pau das cadeirinhas e as penduraram nas portas.' },
        { se: { aspecto: 'fome', v: 'poupado' }, txt: 'Os pais desmontaram os berços para fazer lenha. É inverno, e a Mesa não manda mais cesto.' }
      ],
      op: [
        { t: 'Agradecer ao lavrador', fim: true },
        { t: 'Pagar a lenha dele em dobro', fx: [{ ouro: -1 }], fim: true }
      ]
    }
  }
});

/* ======================================================================
   CINZA — Ignar, o Rei-Cinza (Cinzal)
   A história real de Qal-Vitra: a cidade mandou a todas as outras a Carta dos Vidreiros, recusando os quatro
   tributos. Os quatro tronos responderam juntos: Ferro trancou os portões, a Seiva lançou óleo que não apaga,
   o Coral fechou o rio e o mar, e os Espelhos apagaram os livros e as lembranças. A história oficial fala em praga de fogo.
   ====================================================================== */
C.pnj('a_naila', { n: 'Naila', desc: 'Escriba do Arquivo de Qal-Vitra. Arde há trezentos anos com uma carta na mão e quer pedir ao rei para morrer.' });
C.pnj('a_zuleica', { n: 'Mestra Zuleica Fole', desc: 'Dona da barraca mais rica do Posto da Brasa. Vende queimados de Qal-Vitra como tochas que não apagam.' });

C.item('a_escudo_vidro', { n: 'Escudo de Vidro de Qal-Vitra', k: 'escudo', ca: 3, magico: 1, $: 900,
  desc: 'Escudo +1. Vidro fundido do último guarda do rei Tamir, frio ao toque e mais duro que aço.' });
C.item('a_carta_vidreiros', { n: 'Carta dos Vidreiros', k: 'chave', $: 0,
  desc: 'Lâmina de vidro gravada com a carta em que Qal-Vitra recusou os quatro tributos. Alguém, em algum lugar, quer muito que ela não exista.' });

C.efeito('a_marca_cinza', { n: 'Testemunha de Qal-Vitra', d: 'Você carrega a verdade do incêndio. Sente cheiro de fumaça onde não há fogo, e os espelhos demoram a mostrar o seu rosto.' });

C.missao('a_cinza', {
  n: 'O Rei que Dá Audiências', tipo: 'aspecto', reg: 'cinzal', nv: 7, grupo: 'qualquer',
  desc: 'Em Qal-Vitra, um rei de cinzas recebe os queimados num palácio que não para de arder. No Posto da Brasa, vende-se uma tocha que fala.',
  etapas: [
    'Ouvir a tocha que fala na barraca de Mestra Zuleica.',
    'Descobrir nas ruas de Qal-Vitra o que de fato queimou a cidade.',
    'Atravessar a fila das audiências até a sala do trono.',
    'Decidir o que fazer com o rei de cinzas.'
  ]
});

C.rumor({ reg: 'cinzal', txt: 'Mestra Zuleica tem uma tocha nova que fala. Fala um dialeto velho e repete sempre a mesma coisa: que não foi praga. Os ricos de Ferrumgard já mandaram oferta.', missao: 'a_cinza', se: { aspecto: 'cinza', v: 'vivo' } });
C.rumor({ reg: ['cinzal', 'sahrim'], txt: 'Os livros dizem que Qal-Vitra queimou por uma praga de fogo mandada pelos deuses. Os catadores mais velhos dizem que praga não tranca portão por fora.', se: { aspecto: 'cinza', v: 'vivo' } });
C.rumor({ reg: 'cinzal', txt: 'No palácio de Qal-Vitra, um rei de cinzas ainda dá audiências. A fila dos queimados vai do trono até a avenida, e ninguém é chamado há trezentos anos.', se: { aspecto: 'cinza', v: 'vivo' } });
C.rumor({ reg: '*', txt: 'O fogo não mata mais ninguém, dizem. Queima, dói, consome a carne até o osso, e a pessoa continua viva, gritando. As forjas de Ferrumgard aceitam condenados para trabalhar dentro dos fornos.', se: { aspecto: 'cinza', v: 'destruido' } });
C.rumor({ reg: ['cinzal', 'sahrim'], txt: 'Qal-Vitra esfriou. Depois de trezentos anos, as brasas apagaram. Vieram escribas de Sahrim, com espelhos, catalogar a ruína. O que eles catalogam some.', se: { aspecto: 'cinza', v: 'acolhido' } });
C.rumor({ reg: 'cinzal', txt: 'Todo dia, ao meio-dia, um queimado sai de Qal-Vitra, deita na areia diante do Posto da Brasa e se apaga. O rei voltou a conceder audiências. Uma por dia.', se: { aspecto: 'cinza', v: 'poupado' } });

C.acao('posto_brasa', { t: 'Ver as tochas penduradas na barraca de Mestra Zuleica', cena: 'a_cin_posto', missao: 'a_cinza', se: [{ semFlag: 'a_cin_naila' }, { semFlag: 'a_cin_cidade' }, { aspecto: 'cinza', v: 'vivo' }], ico: 'olho' });
C.acao('qal_vitra', { t: 'Procurar nas ruas de vidro o que queimou a cidade', cena: 'a_cin_cidade', missao: 'a_cinza', se: [{ missao: 'a_cinza' }, { semFlag: 'a_cin_cidade' }, { aspecto: 'cinza', v: 'vivo' }], ico: 'olho' });
C.acao('qal_vitra', { t: 'Entrar na fila das audiências do palácio', cena: 'a_cin_palacio', missao: 'a_cinza', se: [{ missao: 'a_cinza' }, { semFlag: 'a_cin_covil' }, { aspecto: 'cinza', v: 'vivo' }], ico: 'porta' });
C.acao('qal_vitra', { t: 'Voltar à sala do trono de brasa', cena: 'a_cin_rei', missao: 'a_cinza', se: [{ flag: 'a_cin_covil' }, { aspecto: 'cinza', v: 'vivo' }], ico: 'luta' });
C.chegada('posto_brasa', { cena: 'a_cin_eco', se: [{ aspecto: 'cinza' }, { semFlag: 'a_cin_eco' }], uma: true });

const A_LUTA_CINZA = { inim: [['asp_cinza', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'O Rei de Cinzas' };

C.cena('a_cin_posto', {
  t: 'A Tocha que Fala',
  nos: {
    ini: {
      txt: [
        'O Posto da Brasa vive de catar ouro derretido nas ruas de Qal-Vitra, mas a barraca mais rica do acampamento não vende ouro. Vende luz. Mestra Zuleica Fole, uma mulher de braços queimados até o cotovelo, tem doze gaiolas de ferro penduradas na frente da tenda. Em cada gaiola, uma tocha.',
        'As tochas são gente. Queimados de Qal-Vitra, encolhidos, pretos, ardendo há trezentos anos numa chama baixa e azulada que não consome nada. Estão vivos. Mexem os dedos. Alguns gemem.',
        '— Não apaga nunca, não fede mais que vela, dura mais que a casa — anuncia Zuleica. — As boas famílias de Ferrumgard pagam bem. Tenho até uma que fala.'
      ],
      fx: [{ missao: 'a_cinza', etapa: 0 }],
      op: [
        { t: 'Pedir para ouvir a que fala', ir: 'naila' },
        { t: 'Perguntar o preço', ir: 'preco' },
        { t: 'Quebrar as gaiolas', ir: 'gaiolas' }
      ]
    },
    hub: {
      txt: 'As gaiolas rangem no vento quente. A tocha que fala repete as mesmas palavras, baixinho.',
      op: [
        { t: 'Ouvir a tocha que fala', ir: 'naila' },
        { t: 'Negociar com Zuleica', ir: 'preco' },
        { t: 'Ir embora do Posto', fim: true }
      ]
    },
    naila: {
      txt: [
        'A tocha que fala é uma mulher, ou foi. Ainda tem um anel de escriba derretido no dedo. A voz sai rachada, num dialeto velho do sul que pouca gente ainda entende.',
        '"Não foi praga", diz, e repete, e repete. "Não foi praga. Foram quatro. Me levem ao rei. O rei ainda dá audiências. Eu quero pedir para morrer."'
      ],
      op: [
        { t: '[Erudito dos Espelhos] Responder no dialeto antigo', se: { antecedente: 'erudito' }, ir: 'naila_fala' },
        { t: 'Tentar entender o dialeto', teste: { per: 'historia', cd: 14 }, ok: 'naila_fala', falha: 'naila_mal' },
        { t: 'Perguntar o preço dela', ir: 'preco' }
      ]
    },
    naila_fala: {
      txt: [
        'Ela se chama Naila. Era escriba do Arquivo de Qal-Vitra e estava copiando uma carta quando o fogo começou. — A Carta dos Vidreiros — diz. — Ninguém mais lembra o que dizia. Eu lembro, porque o fogo me pegou com ela na mão.',
        '— Vejam o portão do norte. Vejam os telhados dos vidreiros. Vejam o cais e o Arquivo. Depois me levem ao rei.'
      ],
      fx: [{ flag: 'a_cin_naila_fala' }],
      op: [
        { t: 'Prometer tirá-la da gaiola', ir: 'preco' },
        { t: 'Prometer voltar por ela', ir: 'hub' }
      ]
    },
    naila_mal: {
      txt: 'Das palavras velhas, {voces} pesca{m} só algumas: "quatro", "rei", "morrer". A tocha percebe que não foi entendida e chora sem lágrimas, porque as lágrimas evaporam antes de cair.',
      op: [
        { t: 'Perguntar o preço dela', ir: 'preco' },
        { t: 'Deixá-la e voltar depois', ir: 'hub' }
      ]
    },
    preco: {
      txt: '— Duzentas moedas — diz Zuleica, cruzando os braços queimados. — É raridade. Uma que fala vale mais que dez que gemem.',
      op: [
        { t: 'Pagar as duzentas', se: { ouro: 200 }, fx: [{ ouro: -200 }], ir: 'comprada' },
        { t: 'Pechinchar', teste: { per: 'persuasao', cd: 15 }, ok: 'pechincha', falha: 'hub' },
        { t: 'Voltar à noite e roubar a gaiola', teste: { per: 'furtividade', cd: 15 }, ok: 'comprada', falha: 'gaiolas' },
        { t: 'Quebrar as gaiolas na frente de todo mundo', ir: 'gaiolas' }
      ]
    },
    pechincha: {
      txt: '— Cem, e vocês somem daqui antes que eu me arrependa.',
      op: [
        { t: 'Pagar cem', se: { ouro: 100 }, fx: [{ ouro: -100 }], ir: 'comprada' },
        { t: 'Desistir por enquanto', ir: 'hub' },
        { t: 'Quebrar as gaiolas assim mesmo', ir: 'gaiolas' }
      ]
    },
    comprada: {
      txt: 'A gaiola de Naila é leve e quente, e a chama azul lambe as barras. Ela não agradece. Só aponta a cidade, ao sul, com o que resta de um dedo. — O portão. Os telhados. O cais. O Arquivo. Depois o rei.',
      fx: [{ flag: 'a_cin_naila' }, { missao: 'a_cinza', etapa: 1 }],
      op: [
        { t: 'Carregar a gaiola até Qal-Vitra', fim: true },
        { t: 'Abrir a gaiola e levar Naila nos braços', fx: [{ dano: '1d6', t: 'fogo', em: 'escolher' }], fim: true }
      ]
    },
    gaiolas: {
      txt: 'Zuleica grita e quatro catadores largam as pás e pegam os facões. O capataz dela, um homem de rosto meio derretido, desce da carroça com uma corrente na mão.',
      op: [
        { t: 'Lutar', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'livres', fuga: 'fora' } },
        { t: 'Recuar antes que o acampamento inteiro venha', ir: 'fora' }
      ]
    },
    livres: {
      txt: [
        'As gaiolas caem na areia e se abrem. As tochas saem rastejando, devagar, e se levantam, e começam a andar para o sul, para Qal-Vitra, uma atrás da outra, ardendo, sem olhar para ninguém.',
        'Os catadores olham. Alguns cospem no chão: era o dinheiro de alguém. Um velho tira o chapéu. Naila fica, sentada na areia, esperando {voces}.'
      ],
      fx: [{ flag: 'a_cin_naila' }, { missao: 'a_cinza', etapa: 1 }],
      op: [
        { t: 'Levar Naila até Qal-Vitra', fim: true },
        { t: 'Tirar o chapéu de volta para o velho', fim: true }
      ]
    },
    fora: {
      txt: 'A areia quente queima as solas das botas. Atrás, Zuleica xinga até perder o fôlego.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Ir direto para Qal-Vitra sem a tocha', fim: true }
      ]
    }
  }
});

C.cena('a_cin_cidade', {
  t: 'As Ruas de Vidro',
  nos: {
    ini: {
      txt: [
        'Qal-Vitra queima há trezentos anos. As ruas são de vidro derretido, liso e ondulado, com bolhas onde antes havia pedras. As casas são esqueletos de tijolo vermelho-vivo. As estátuas das praças são pessoas, fundidas onde pararam de correr, com os braços sobre a cabeça.',
        'O calor seca os olhos. A cinza cai como neve morna e gruda no suor. E por todo lado, devagar, andam os queimados, ardendo numa chama baixa, catando coisas no chão que não existem mais.'
      ],
      extra: [{ se: { flag: 'a_cin_naila' }, txt: 'Naila aponta com o que resta de um dedo: o portão, os telhados, o cais, o Arquivo. — Vejam com os próprios olhos — diz, no dialeto velho. — Ninguém acredita em tocha.' }],
      fx: [{ missao: 'a_cinza', etapa: 1 }],
      op: [
        { t: 'Começar pelo grande portão do norte', ir: 'hub' },
        { t: 'Começar pelo bairro dos vidreiros', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'O calor aperta. A cinza cai.',
      op: [
        { t: 'Examinar o grande portão do norte', se: { semFlag: 'a_cin_c1' }, fx: [{ flag: 'a_cin_c1' }], teste: { per: 'historia', cd: 14 }, ok: 'portao', falha: 'portao_mal' },
        { t: '[Soldado de Durnhal] Reconhecer as marcas no ferro do portão', se: [{ antecedente: 'soldado' }, { semFlag: 'a_cin_c1' }], fx: [{ flag: 'a_cin_c1' }], ir: 'portao' },
        { t: 'Subir nos telhados do bairro dos vidreiros', se: { semFlag: 'a_cin_c2' }, fx: [{ flag: 'a_cin_c2' }], teste: { per: 'natureza', cd: 14 }, ok: 'telhados', falha: 'telhados_mal' },
        { t: 'Descer ao cais do rio, que levava ao mar', se: { semFlag: 'a_cin_c3' }, fx: [{ flag: 'a_cin_c3' }], teste: { per: 'percepcao', cd: 14 }, ok: 'cais', falha: 'cais_mal' },
        { t: 'Entrar no que restou do Arquivo', se: { semFlag: 'a_cin_c4' }, fx: [{ flag: 'a_cin_c4' }], teste: { per: 'investigacao', cd: 15 }, ok: 'arquivo', falha: 'arquivo_mal' },
        { t: 'Seguir para o palácio, onde o rei dá audiências', fx: [{ flag: 'a_cin_cidade' }, { missao: 'a_cinza', etapa: 2 }], fim: true },
        { t: 'Sair da cidade antes que o calor vença', fim: true }
      ]
    },
    portao: {
      txt: [
        'O portão do norte não caiu. Foi trancado. Barras de ferro grossas como um braço atravessam as duas folhas, fundidas no lugar pelo calor, e em cada barra há uma marca batida a martelo: um martelo e uma corrente. O selo das forjas de Durnhal.',
        'No vidro do chão, do lado de fora, ficaram as pegadas fundidas de botas de soldado em fila, de frente para o portão. Eles ficaram ali enquanto a cidade queimava. Do lado de dentro, as estátuas se amontoam contra as barras. Ninguém saiu.'
      ],
      fx: [{ flag: 'a_cin_v_ferro' }, { soma: 'a_cin_verdade', v: 1 }],
      op: [
        { t: 'Passar a mão no selo do martelo', ir: 'hub' },
        { t: 'Contar as estátuas contra as barras e desistir no cem', ir: 'hub' }
      ]
    },
    portao_mal: {
      txt: 'Ferro retorcido e vidro, e nada que faça sentido. Quando {voces} chega{m} perto demais, as estátuas amontoadas contra o portão se mexem. Não são todas estátuas.',
      op: [
        { t: 'Lutar contra os queimados do portão', luta: { inim: [['inquieto_chamas', 3]], ok: 'portao', fuga: 'hub' } },
        { t: 'Recuar para a avenida', ir: 'hub' }
      ]
    },
    telhados: {
      txt: [
        'Os telhados do bairro dos vidreiros têm uma crosta cor de âmbar, lisa como mel endurecido, que ainda arde numa chama dourada e cheira a flor. Não é vidro. É seiva: seiva de árvore élfica, destilada até virar um óleo que não apaga.',
        'Nas muralhas, ainda se veem os suportes de pedra das catapultas, apontadas para dentro. Entre as telhas, cacos de potes de barro com o selo de uma folha dourada. O selo de Aelvarin.'
      ],
      fx: [{ flag: 'a_cin_v_seiva' }, { soma: 'a_cin_verdade', v: 1 }],
      op: [
        { t: 'Guardar um caco com o selo da folha', ir: 'hub' },
        { t: 'Descer antes que a seiva grude nas botas', ir: 'hub' }
      ]
    },
    telhados_mal: {
      txt: 'O telhado cede sob o peso de alguém, e a queda acorda o que dorme nas brasas do sótão: pedaços de fogo que se juntam e se levantam.',
      op: [
        { t: 'Lutar contra as brasas', luta: { inim: [['brasa_viva', 4]], ok: 'telhados', fuga: 'hub' } },
        { t: 'Pular para a rua e correr', fx: [{ dano: '2d6', t: 'fogo', em: 'aleatorio' }], ir: 'hub' }
      ]
    },
    cais: {
      txt: [
        'O cais do rio, que levava ao mar, está fechado por uma corrente enorme presa entre duas torres. A corrente está coberta de coral negro, coisa impossível num rio de fogo: alguém trouxe o coral de longe, e o coral cresceu na corrente mesmo aqui.',
        'Não há um barco no cais. Nenhum. Uma cidade de cem mil pessoas à beira de um rio que vai para o mar, e nenhum barco. Os que fugiram pela água foram para algum lugar, e de lá não voltaram.'
      ],
      fx: [{ flag: 'a_cin_v_coral' }, { soma: 'a_cin_verdade', v: 1 }],
      op: [
        { t: 'Olhar o rio na direção do mar', ir: 'hub' },
        { t: 'Arrancar um pedaço do coral negro', fx: [{ dano: '1d6', t: 'cort', em: 'aleatorio' }], ir: 'hub' }
      ]
    },
    cais_mal: {
      txt: 'Só água escura e fumaça. Da água sobem vultos sem cor que estendem as mãos para cima, para um barco que não está mais ali.',
      op: [
        { t: 'Enfrentar os vultos do cais', luta: { inim: [['espectro', 3]], ok: 'cais', fuga: 'hub' } },
        { t: 'Recuar do cais', ir: 'hub' }
      ]
    },
    arquivo: {
      txt: [
        'O Arquivo de Qal-Vitra era uma torre de prateleiras. Os livros ainda estão lá, fundidos, com as páginas grudadas. Mas não queimaram por dentro: estão em branco. Todos. A tinta não queimou. Foi tirada, letra por letra, antes do fogo.',
        'Na parede do salão principal há uma fileira de espelhos de prata, intactos no meio do incêndio. Não mostram nada. Nem quem passa, nem a sala. São espelhos de Sahrim, dos que guardam o que tiram.'
      ],
      fx: [{ flag: 'a_cin_v_espelho' }, { soma: 'a_cin_verdade', v: 1 }],
      op: [
        { t: 'Virar os espelhos contra a parede', ir: 'hub' },
        { t: 'Folhear um livro em branco, por teimosia', ir: 'hub' }
      ]
    },
    arquivo_mal: {
      txt: 'Prateleiras derretidas, poeira quente, e no fundo do salão uma estátua alada de vidro que vira a cabeça com um estalo de rachadura. Duas brasas acordam nos olhos dela.',
      op: [
        { t: 'Lutar contra o guardião do Arquivo', luta: { inim: [['gargula', 1], ['brasa_viva', 2]], ok: 'arquivo', fuga: 'hub' } },
        { t: 'Sair do Arquivo de costas', ir: 'hub' }
      ]
    }
  }
});

C.cena('a_cin_palacio', {
  t: 'A Fila das Audiências',
  nos: {
    ini: {
      txt: [
        'A avenida do palácio é uma fila. Milhares de queimados, em pé, um atrás do outro, ardendo, esperando a vez desde que a cidade começou a arder. Alguns seguram senhas de barro com números que ninguém chama há séculos. A fila não anda.',
        'Uma mulher em chamas segura o braço de {lider} com uma mão que é quase só osso preto. — Vocês vão furar? Eu fui chamada para amanhã, há duzentos anos.'
      ],
      fx: [{ missao: 'a_cinza', etapa: 2 }],
      op: [
        { t: 'Furar a fila', luta: { inim: [['inquieto_chamas', 4]], ok: 'salao', fuga: 'fora', titulo: 'A Fila' } },
        { t: 'Esperar a vez, de pé, no calor', fx: [{ dias: 2 }], teste: { sv: 'con', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'fogo' }], ok: 'salao', falha: 'salao' },
        { t: 'Pedir passagem em nome do Arquivo, com Naila', se: { flag: 'a_cin_naila' }, ir: 'salao' }
      ]
    },
    salao: {
      txt: [
        'O salão de entrada é de vidro do chão ao teto, e as estátuas que ladeiam o corredor são os guardas do último rei, fundidos de lança em punho. Quando o grupo passa, duas viram a cabeça com um estalo de vidro rachando.',
        'Elas descem dos pedestais.'
      ],
      op: [
        { t: 'Lutar contra os guardas de vidro', luta: { inim: [['gargula', 2], ['brasa_viva', 2]], ok: 'trono', fuga: 'fora' } },
        { t: 'Passar entre eles sem fazer barulho', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'trono', falha: 'salao_luta' }
      ]
    },
    salao_luta: {
      txt: 'Uma bota escorrega no vidro. O estalo ecoa pelo salão inteiro, e todas as estátuas viram a cabeça ao mesmo tempo.',
      op: [
        { t: 'Lutar', luta: { inim: [['gargula', 2], ['brasa_viva', 3]], ok: 'trono', fuga: 'fora' } },
        { t: 'Recuar para a avenida', ir: 'fora' }
      ]
    },
    trono: {
      txt: 'A sala do trono é um forno. As paredes brilham vermelhas, o ar treme, e no fundo, sobre um trono de brasa viva, alguém está sentado, de coroa. Um arauto queimado bate três vezes o cajado no chão e anuncia, com voz de carvão: — Audiência.',
      fx: [{ flag: 'a_cin_covil' }, { missao: 'a_cinza', etapa: 3 }],
      op: [
        { t: 'Pedir audiência ao rei', cena: 'a_cin_rei' },
        { t: 'Recuar e voltar quando estiverem prontos', fim: true }
      ]
    },
    fora: {
      txt: 'A fila não deixa {voces} voltar para o mesmo lugar. Quem sai, sai para o fim.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Pedir desculpas à mulher da senha', fim: true }
      ]
    }
  }
});

C.cena('a_cin_rei', {
  t: 'Ignar, o Rei-Cinza',
  nos: {
    ini: {
      txt: [
        'O rei é feito de cinza: cinza compacta, cinzenta por fora, e por baixo, onde racha, brasa viva. A coroa é de vidro fundido e escorre devagar pela testa dele, sem nunca cair. Ele não se levanta. Reis não se levantam.',
        '— Falem — diz, com uma voz educada, de fogueira baixa. — Faz trezentos anos que ninguém me pede outra coisa além de morrer. Estou curioso.'
      ],
      extra: [{ se: [{ flag: 'a_cin_naila' }, { semFlag: 'a_cin_naila_morta' }], txt: 'Naila se arrasta para a frente. — Majestade. Eu quero morrer.' }],
      op: [
        { t: 'Perguntar quem ele é', ir: 'quem' },
        { t: 'Contar ao rei o que viram na cidade', se: { cont: ['a_cin_verdade', '>=', 2] }, ir: 'verdade' },
        { t: 'Pedir pela escriba', se: [{ flag: 'a_cin_naila' }, { semFlag: 'a_cin_naila_morta' }], ir: 'naila' },
        { t: 'Atacar o trono', luta: A_LUTA_CINZA }
      ]
    },
    quem: {
      txt: [
        '— Eu sou o fim de quem queima. — Ele abre a mão, e a palma é uma fogueira. — Antes desta cidade, eu era uma faísca que passava: uma casa aqui, um herege na fogueira ali, uma criança perto demais do fogão. Coisa pequena. Aqui me deram um banquete que não acaba. Meu nome é Ignar.',
        '— O último rei desta cidade, Tamir, morreu nesta sala, queimando. Ele me viu chegar e me pediu uma coisa: não deixe que esqueçam. Eu prometi. Enquanto Qal-Vitra arder, ninguém apaga o que fizeram aqui. Os espelhos de Sahrim podem tirar a tinta dos livros. Não podem tirar o fogo.',
        '— Minha irmã da maré guardou os barcos que fugiram. Ela não devolve nada, nem a mim. Mas eu entendo. Cada um de nós guarda o que pode.'
      ],
      op: [
        { t: 'Perguntar se ele guarda a cidade pela promessa ou pela fome', ir: 'fome' },
        { t: 'Contar o que viram na cidade', se: { cont: ['a_cin_verdade', '>=', 2] }, ir: 'verdade' },
        { t: 'Atacar', luta: A_LUTA_CINZA }
      ]
    },
    fome: {
      txt: '— Pelas duas coisas, viajante. — O rei sorri, e o sorriso é uma rachadura de brasa. — Uma promessa que alimenta é a melhor de todas. Vocês, humanos, sabem disso melhor do que eu. Os seus tronos vivem disso.',
      op: [
        { t: 'Responder com a espada', luta: A_LUTA_CINZA },
        { t: 'Contar o que viram na cidade', se: { cont: ['a_cin_verdade', '>=', 2] }, ir: 'verdade' },
        { t: 'Ir embora da audiência', fim: true }
      ]
    },
    verdade: {
      txt: [
        'O rei escuta com atenção, inclinando a cabeça a cada detalhe: as barras de Ferro, o óleo de Aelvarin, a corrente de coral, os livros em branco.',
        '— Então vocês viram. — O fogo da sala baixa. — Qal-Vitra mandou uma carta a todas as cidades do mundo: a Carta dos Vidreiros. Dizia: não pagaremos memória, nem anos, nem marca no peito, nem filhos ao mar. Três cidades assinaram. Os quatro tronos se reuniram, pela primeira e única vez, e assinaram também: uma sentença. Ferro trancou. A Seiva incendiou. O Coral fechou o mar. Os Espelhos apagaram. As outras três cidades leram a história da praga de fogo e nunca mais assinaram nada.',
        'Ele tira da coroa uma lâmina de vidro gravada e estende ao grupo. — A carta. A cópia que Tamir segurava. Agora alguém lembra.'
      ],
      extra: [{ se: { cont: ['a_cin_verdade', '>=', 4] }, txt: '— Vocês viram tudo — diz ele, quase com ternura. — Ninguém via tudo há trezentos anos.' }],
      fx: [{ item: 'a_carta_vidreiros' }, { flag: 'a_cin_carta' }],
      op: [
        { t: 'Guardar a carta e erguer as armas', luta: A_LUTA_CINZA },
        { t: 'Guardar a carta e pedir pela escriba', se: [{ flag: 'a_cin_naila' }, { semFlag: 'a_cin_naila_morta' }], ir: 'naila' },
        { t: 'Guardar a carta e ir embora', fim: true }
      ]
    },
    naila: {
      txt: [
        '— Escriba — diz o rei. — Você quer morrer?',
        '— Quero.',
        '— Então quem vai lembrar?',
        'Naila não responde. Vira o que resta do rosto para {voces}.'
      ],
      op: [
        { t: 'Dizer ao rei que agora eles lembram', teste: { per: 'persuasao', cd: 16 }, ok: 'naila_morre', falha: 'naila_nao' },
        { t: 'Atacar o rei', luta: A_LUTA_CINZA },
        { t: 'Ir embora com Naila', fim: true }
      ]
    },
    naila_morre: {
      txt: 'O rei estende a mão e toca a gaiola. A chama azul de Naila sobe, fica branca e se apaga. O que sobra é um punhado de cinza fria com um anel derretido no meio. Pela primeira vez em trezentos anos, alguém de Qal-Vitra morreu de verdade. Lá fora, a fila inteira geme, junta, de inveja.',
      fx: [{ flag: 'a_cin_naila_morta' }],
      op: [
        { t: 'Guardar o anel de Naila e encarar o rei', luta: A_LUTA_CINZA },
        { t: 'Recolher a cinza dela e sair da sala', fim: true }
      ]
    },
    naila_nao: {
      txt: '— Não — diz o rei, com educação. — Ainda não. Ela é a última que sabe a carta de cor.',
      op: [
        { t: 'Atacar', luta: A_LUTA_CINZA },
        { t: 'Ir embora com Naila', fim: true }
      ]
    },
    derrota: {
      txt: [
        'Vocês acordam no Posto da Brasa, deitados na areia, com queimaduras que doem até os ossos. Os catadores trouxeram {voces} numa carroça de ouro derretido, achando que eram mais tochas para vender.',
        'Zuleica cobrou o frete.'
      ],
      fx: [{ dias: 2 }, { dano: '3d6', t: 'fogo', em: 'todos' }, { ouro: -20 }, { viajar: 'posto_brasa' }],
      op: [
        { t: 'Pagar a Zuleica sem discutir', fim: true },
        { t: 'Jurar que o rei vai cair', fim: true }
      ]
    },
    foge: {
      txt: 'O arauto bate o cajado três vezes atrás de {voces}. — Audiência encerrada — anuncia. A fila ri, um riso de lenha estalando.',
      op: [
        { t: 'Voltar quando estiverem prontos', fim: true },
        { t: 'Sair da cidade sem olhar para trás', fim: true }
      ]
    },
    vence: {
      txt: [
        'O rei cai do trono. A coroa de vidro escorre e se parte no chão. Ele fica de joelhos, rachado, com a brasa aparecendo por todas as fendas, e sorri.',
        '— Ninguém tinha me derrubado. Nem Tamir. — A sala esfria um pouco. Lá fora, a fila fica em silêncio. — Decidam. É a primeira audiência que eu perco.'
      ],
      op: [
        { t: 'Decidir', ir: 'escolha' },
        { t: 'Esperar a coroa terminar de derreter', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'O calor da sala diminui e volta, diminui e volta, como respiração.',
      op: [
        { t: 'Destruir o rei de cinzas', ir: 'destroi' },
        { t: 'Um de vocês acolhe o que ele é', fx: [{ aspecto: 'cinza', v: 'acolhido', em: 'escolher' }], ir: 'acolhe' },
        { t: 'Ouvir o acordo que o rei propõe', ir: 'acordo' },
        { t: 'Perguntar o que muda no mundo se ele deixar de existir', ir: 'pergunta' }
      ]
    },
    pergunta: {
      txt: '— Se eu acabar, o fogo não mata mais ninguém, em lugar nenhum. — Ele olha para a porta, para a fila. — Mas o fogo continua: queima, dói, consome. Meus súditos vão arder para sempre, sem nem a esperança de mim. E o mundo vai acender fogueiras com mais vontade, já que elas não matam.',
      op: [
        { t: 'Pensar nisso', ir: 'escolha' },
        { t: 'Dizer que o mundo sempre acendeu fogueiras com vontade', ir: 'escolha' }
      ]
    },
    acordo: {
      txt: [
        '— Me deixem no trono. Eu concedo as audiências que neguei: quem pedir para morrer, morre. Uma por dia, como fazem os reis, para durar. A cidade continua acesa, e a verdade com ela.',
        '— E vocês levam a verdade daqui. Um de vocês carrega o que viu e conta, em cada capital, em cada taverna. Os espelhos vão procurar quem conta. Esse é o preço: ser lembrado como testemunha.'
      ],
      op: [
        { t: 'Aceitar: um de vocês será a testemunha', fx: [{ dom: 'a_marca_cinza', em: 'escolher' }], ir: 'poupa' },
        { t: 'Recusar e voltar à decisão', ir: 'escolha' }
      ]
    },
    destroi: {
      txt: [
        'O rei fecha os olhos. — Então ninguém mais morre de fogo. Que mundo estranho vocês vão ter. — A cinza do corpo dele se espalha pelo chão como cinza de lareira varrida, e as brasas se apagam uma por uma.',
        'Mas a cidade continua acesa. Lá fora, os queimados continuam ardendo, agora sem rei, sem audiência, sem fim. A fila se desfaz. Eles voltam a andar pelas ruas, catando coisas que não existem, ardendo para sempre.',
        'Entre a cinza, fica o escudo do último guarda de Tamir, de vidro, frio pela primeira vez em três séculos.'
      ],
      fx: [{ aspecto: 'cinza', v: 'destruido' }, { missao: 'a_cinza', fim: 'concluida' }, { xp: 1050 }, { item: 'a_escudo_vidro' }],
      op: [
        { t: 'Sair pela avenida, entre os que ardem', fim: true },
        { t: 'Ficar um momento no trono vazio', fim: true },
        { t: 'Pedir perdão à mulher da senha de barro', fim: true }
      ]
    },
    acolhe: {
      txt: [
        'O rei estende a mão, e {ator} a segura. Queima. Queima até o osso, e então para de queimar, porque o fogo entendeu que agora mora ali. O rei vira cinza fria e cai.',
        'Em Qal-Vitra, pela primeira vez em trezentos anos, as chamas baixam. As brasas ficam pretas. Os queimados da fila deitam no vidro da avenida e morrem, aos milhares, em silêncio. A cidade esfria. E com o frio começa a parecer só uma ruína qualquer, dessas que ninguém lembra por que caíram.',
        'Entre a cinza, fica o escudo de vidro do último guarda de Tamir.'
      ],
      fx: [{ missao: 'a_cinza', fim: 'concluida' }, { xp: 1050 }, { item: 'a_escudo_vidro' }],
      op: [
        { t: 'Recolher a cinza de Naila, se ainda houver alguma', fim: true },
        { t: 'Gravar o nome da cidade no vidro do trono, antes que esqueçam', fim: true },
        { t: 'Ir embora pela avenida de mortos', fim: true }
      ]
    },
    poupa: {
      txt: [
        '{ator} sai da sala do trono com a verdade pesando no peito como brasa engolida. Atrás, o arauto bate o cajado três vezes. — Audiência — anuncia. — Que venha o primeiro.',
        'Na fila, uma mulher em chamas dá um passo à frente, depois de dois séculos, e entra. Não sai mais. A fila, pela primeira vez, anda.',
        'Na saída, um guarda de vidro entrega a {ator} o próprio escudo, sem dizer nada, e volta ao pedestal.'
      ],
      fx: [{ aspecto: 'cinza', v: 'poupado' }, { missao: 'a_cinza', fim: 'concluida' }, { xp: 1050 }, { item: 'a_escudo_vidro' }, { rep: 'memoria', v: -2 }],
      op: [
        { t: 'Contar os passos da fila até a saída da cidade', fim: true },
        { t: 'Sair sem olhar para trás', fim: true }
      ]
    }
  }
});

C.cena('a_cin_eco', {
  t: 'O Posto, Depois do Rei',
  nos: {
    ini: {
      txt: 'O Posto da Brasa ainda cheira a fumaça e a ouro quente. A barraca de Mestra Zuleica continua na entrada do acampamento.',
      fx: [{ flag: 'a_cin_eco' }],
      extra: [
        { se: { aspecto: 'cinza', v: 'destruido' }, txt: 'O fogo não mata mais. Os catadores entram em Qal-Vitra sem medo e voltam queimados, gritando, vivos. Zuleica tem trinta gaiolas agora: com o fogo sem morte, qualquer queimado vira tocha. Ela contratou dois ajudantes.' },
        { se: { aspecto: 'cinza', v: 'acolhido' }, txt: 'Qal-Vitra esfriou. O brilho alaranjado atrás das dunas negras sumiu, e as ruas de vidro agora são só ruas de vidro. Os catadores entram aos montes atrás do ouro, e vieram junto escribas de Sahrim, com espelhos, para catalogar a ruína. As fogueiras do acampamento se inclinam na direção de quem carrega o rei, como girassóis.' },
        { se: { aspecto: 'cinza', v: 'poupado' }, txt: 'Todo dia, ao meio-dia, um queimado sai de Qal-Vitra pela estrada, deita na areia diante do Posto e se apaga. Os catadores enterram um por dia. As gaiolas de Zuleica estão vazias: as tochas pediram audiência e foram embora. Escribas de Sahrim passaram perguntando por um grupo de estrangeiros.' }
      ],
      op: [
        { t: 'Ler a Carta dos Vidreiros em voz alta na taverna', se: { item: 'a_carta_vidreiros' }, ir: 'carta' },
        { t: 'Falar com Zuleica', ir: 'zuleica' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    carta: {
      txt: [
        'Os catadores escutam. Ninguém ali sabia ler o que estava escrito nas próprias ruínas onde cava todo dia. Quando a leitura acaba, um velho de mãos queimadas pede para ouvir de novo. Depois outro. Depois todos.',
        'Na manhã seguinte, um mascate de Sahrim sai do acampamento a galope, antes do sol.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { rep: 'memoria', v: -1 }, { flag: 'a_cin_carta_lida' }],
      op: [
        { t: 'Gravar uma cópia da carta na parede da taverna', fim: true },
        { t: 'Guardar a carta e partir antes que os espelhos cheguem', fim: true }
      ]
    },
    zuleica: {
      txt: 'Zuleica limpa as mãos queimadas no avental e olha {voces} de cima a baixo.',
      extra: [
        { se: { aspecto: 'cinza', v: 'destruido' }, txt: '— Vocês me fizeram rica — diz. — Querem sociedade? Ferrumgard compra tudo o que eu mando.' },
        { se: { aspecto: 'cinza', v: 'acolhido' }, txt: '— Acabou a minha luz — diz, e aponta com o queixo para quem carrega o rei. — A não ser que alguém aí queira trabalhar de tocha.' },
        { se: { aspecto: 'cinza', v: 'poupado' }, txt: 'Ela cospe no chão, entre as botas de {lider}, e não diz nada.' }
      ],
      op: [
        { t: 'Dizer a ela o que pensam do negócio dela', fim: true },
        { t: 'Comprar a liberdade de uma tocha', se: { ouro: 200 }, fx: [{ ouro: -200 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Virar as costas', fim: true }
      ]
    }
  }
});
