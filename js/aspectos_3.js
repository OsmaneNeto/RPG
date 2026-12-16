/* Crônicas de Vaelmor — os Aspectos da Morte, parte 3: Guerra (Planície Rubra) e Inverno (Ermo Branco). Prefixo a_. */
'use strict';
C.arquivo('aspectos');

/* ======================================================================
   GUERRA — Garrath, a Lâmina Rubra (Planície Rubra)
   ====================================================================== */
C.pnj('a_fen', { n: 'Fen', desc: 'Carregador de lanças de doze anos no Acampamento Rubro. Procura o irmão, que seguiu o estandarte vermelho.' });
C.pnj('a_bram', { n: 'Bram', desc: 'Lanceiro, irmão de Fen. Morreu seguindo o estandarte e levantou na manhã seguinte para voltar à linha.' });
C.pnj('a_brites', { n: 'Dona Brites Lança-Curta', desc: 'Recrutadora do Acampamento Rubro. Compra meninos por cinco moedas e aluga por quarenta.' });
C.pnj('a_ozorio', { n: 'Mestre Ozório Faca', desc: 'Mercador de armas que vende aos dois lados e arma os mortos antes da alvorada.' });

C.monstro('a_alferes', { n: 'Alferes Eterno', tipo: 'morto-vivo', nd: '3', ca: 15, pv: 50, m: [3, 1, 2, -1, 0, 0], res: ['necro'], imu: ['ven'], cimu: ['envenenado', 'amedrontado'],
  multi: ['Lança Velha', 'Lança Velha'], ac: [{ n: 'Lança Velha', a: 5, d: '1d10+3', t: 'perf' }], ouro: '2d10',
  desc: 'Morreu na primeira fila há oitenta anos e continua fazendo a chamada, com uma lista que já não tem tinta.' });

C.item('a_espada_fila', { n: 'Espada da Primeira Fila', k: 'arma', base: 'espada_longa', bonus: 1, magico: 1, $: 700,
  desc: 'Espada longa +1. A espada mais velha do Campo das Mil Espadas. A mão que a segurava soltou sozinha.' });

C.efeito('a_marca_guerra', { n: 'Dívida de Batalha', d: 'Garrath vai cobrar de você uma batalha, do lado que ele apontar. Às vezes você ouve tambores que ninguém toca.' });

C.missao('a_guerra', {
  n: 'O Estandarte Vermelho', tipo: 'aspecto', reg: 'planicie_rubra', nv: 6, grupo: 'qualquer',
  desc: 'Na Planície Rubra, em toda batalha, um porta-estandarte de vermelho aparece na primeira fila. Quem o segue vence. Quem chega perto dele não volta.',
  etapas: [
    'Ouvir o menino que procura o irmão no Acampamento Rubro.',
    'Descobrir quem lucra com a guerra que nunca termina.',
    'Atravessar a Linha de Frente Eterna até o estandarte.',
    'Decidir o que fazer com quem carrega o estandarte.'
  ]
});

C.rumor({ reg: 'planicie_rubra', txt: 'Os carregadores de lança do Acampamento Rubro juram que, em toda batalha, aparece um porta-estandarte de vermelho na primeira fila. Os dois lados dizem que ele é deles.', missao: 'a_guerra', se: { aspecto: 'guerra', v: 'vivo' } });
C.rumor({ reg: ['planicie_rubra', 'durnhal', 'aelvarin'], txt: 'Mestre Ozório Faca vende espadas para Ferro de manhã e para a Seiva de tarde. Dizem que vende até para os mortos da Planície, que levantam de mãos vazias.', se: { aspecto: 'guerra', v: 'vivo' } });
C.rumor({ reg: '*', txt: 'Ninguém morre mais em batalha. Os mercenários aprenderam a cortar tendão em vez de pescoço: prisioneiro que não morre rende resgate para sempre.', se: { aspecto: 'guerra', v: 'destruido' } });
C.rumor({ reg: 'planicie_rubra', txt: 'Anda pela Planície Rubra alguém que os soldados seguem sem saber por quê. Os tambores tocam sozinhos quando essa pessoa passa, e os mortos do campo levantam para ver.', se: { aspecto: 'guerra', v: 'acolhido' } });
C.rumor({ reg: ['planicie_rubra', 'durnhal', 'aelvarin'], txt: 'Os mortos da Planície Rubra deitaram, todos, numa manhã, e não levantaram mais. Sem eles, as duas coroas precisam de vivos, e vivos cansam. Fala-se em trégua pela primeira vez em quatro gerações.', se: { aspecto: 'guerra', v: 'poupado' } });

C.acao('acampamento_rubro', { t: 'Falar com o menino que carrega seis lanças', cena: 'a_gue_fen', missao: 'a_guerra', se: [{ semFlag: 'a_gue_fen' }, { aspecto: 'guerra', v: 'vivo' }], ico: 'fala' });
C.acao('acampamento_rubro', { t: 'Entrar na tenda de Mestre Ozório Faca', cena: 'a_gue_ozorio', missao: 'a_guerra', se: [{ missao: 'a_guerra' }, { semFlag: 'a_gue_ozorio' }, { aspecto: 'guerra', v: 'vivo' }], ico: 'olho' });
C.acao('campo_espadas', { t: 'Marchar com os mortos na alvorada', cena: 'a_gue_campo', missao: 'a_guerra', se: [{ missao: 'a_guerra' }, { semFlag: 'a_gue_covil' }, { aspecto: 'guerra', v: 'vivo' }], ico: 'caveira' });
C.acao('campo_espadas', { t: 'Subir a colina do estandarte vermelho', cena: 'a_gue_garrath', missao: 'a_guerra', se: [{ flag: 'a_gue_covil' }, { aspecto: 'guerra', v: 'vivo' }], ico: 'luta' });
C.chegada('acampamento_rubro', { cena: 'a_gue_eco', se: [{ aspecto: 'guerra' }, { semFlag: 'a_gue_eco' }], uma: true });

const A_LUTA_GUERRA = { inim: [['asp_guerra', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'O Porta-Estandarte' };

C.cena('a_gue_fen', {
  t: 'O Carregador de Lanças',
  nos: {
    ini: {
      txt: [
        'No Acampamento Rubro, entre a tenda do ferreiro e a dos curativos, há um cercado de cordas com vinte meninos dentro. Têm de dez a treze anos, pés descalços, ombros esfolados. Uma placa diz: "Carregadores. Contrato por temporada. Tratar com Dona Brites."',
        'Dona Brites Lança-Curta, uma mulher enorme de avental de couro, fuma cachimbo sentada num barril, com o livro de contratos no colo.',
        'Um dos meninos, magro, de cabelo cor de palha, carrega seis lanças amarradas nas costas. Ele vem até a corda e pergunta, sem rodeio: — Vocês viram um estandarte vermelho?'
      ],
      fx: [{ missao: 'a_guerra', etapa: 0 }],
      op: [
        { t: 'Perguntar que estandarte é esse', ir: 'estandarte' },
        { t: 'Perguntar a Dona Brites quanto custa o contrato do menino', ir: 'brites' },
        { t: 'Fingir que não ouviu e seguir', fim: true }
      ]
    },
    estandarte: {
      txt: [
        'O nome dele é Fen. Tem doze anos. O irmão mais velho, Bram, era lanceiro. Na última batalha, Bram viu o estandarte vermelho na primeira fila e correu atrás dele, gritando, com os outros. — Todo mundo que segue ganha — diz Fen. — O Bram ganhou. Morreu de tarde.',
        '— Na manhã seguinte ele levantou e voltou para a linha. Eu chamei. Ele não me conhece mais. Os velhos dizem que o porta-estandarte fica no meio do Campo das Mil Espadas, onde está a espada mais velha. Eu quero que alguém diga ao Bram que eu estou aqui.'
      ],
      fx: [{ flag: 'a_gue_bram_sabe' }],
      op: [
        { t: 'Prometer encontrar Bram', fx: [{ rep: 'povo', v: 1 }], ir: 'promessa' },
        { t: 'Dizer a Fen que o irmão dele já foi', ir: 'hub' }
      ]
    },
    promessa: {
      txt: 'Fen enfia a mão por baixo da corda e entrega um cavalinho de madeira mal entalhado, com uma perna mais curta que as outras. — O Bram fez para mim, quando eu tinha seis. Mostrem para ele. Ele vai lembrar.',
      fx: [{ flag: 'a_gue_cavalo' }],
      op: [
        { t: 'Guardar o cavalinho com cuidado', ir: 'hub' },
        { t: 'Perguntar a Fen o que ele quer que digam ao irmão', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'Dona Brites solta fumaça pelo nariz e anota alguma coisa no livro de contratos.',
      op: [
        { t: 'Negociar com Dona Brites', se: { semFlag: 'a_gue_fen_livre' }, ir: 'brites' },
        { t: 'Perguntar aos veteranos sobre o estandarte', se: { semFlag: 'a_gue_f2' }, fx: [{ flag: 'a_gue_f2' }], ir: 'veteranos' },
        { t: 'Ir à tenda de Mestre Ozório, que vende para os dois lados', fx: [{ flag: 'a_gue_fen' }, { missao: 'a_guerra', etapa: 1 }], fim: true },
        { t: 'Ir embora do cercado', fim: true }
      ]
    },
    brites: {
      txt: '— Quarenta moedas a temporada — diz Dona Brites, sem tirar o cachimbo da boca. — Os pais me vendem por cinco. Eu dou teto, comida e uma lança para carregar. Se o menino morrer, a lança volta para mim. Se a lança quebrar, o menino paga.',
      op: [
        { t: 'Comprar o contrato de Fen', se: { ouro: 40 }, fx: [{ ouro: -40 }, { flag: 'a_gue_fen_livre' }], ir: 'fen_livre' },
        { t: 'Ameaçar fechar o cercado dela', teste: { per: 'intimidacao', cd: 14 }, ok: 'brites_cede', falha: 'brites_guarda' },
        { t: 'Perguntar a quem ela vende os meninos', ir: 'brites_vende' }
      ]
    },
    brites_vende: {
      txt: '— Para quem paga. — Ela dá de ombros. — Ferro de manhã, Seiva de tarde. Mestre Ozório compra os que sobram, para levar espadas até a linha antes da alvorada. Ele paga melhor. Ninguém volta da linha para reclamar.',
      fx: [{ flag: 'a_gue_pista_ozorio' }],
      op: [
        { t: 'Guardar o nome de Ozório', ir: 'hub' },
        { t: 'Cuspir no barril dela', ir: 'hub' }
      ]
    },
    brites_cede: {
      txt: 'Dona Brites cospe, desamarra a corda e empurra Fen para fora. — Leva. Amanhã compro outro por cinco. — E volta para o livro como se nada tivesse acontecido.',
      fx: [{ flag: 'a_gue_fen_livre' }],
      op: [
        { t: 'Levar Fen para longe do cercado', ir: 'fen_livre' },
        { t: 'Perguntar a quem ela vende os outros', ir: 'brites_vende' }
      ]
    },
    brites_guarda: {
      txt: 'Dona Brites assobia. Três mercenários largam os dados e vêm, e o capataz dela, um homem de dentes de ferro, traz um porrete cravejado.',
      op: [
        { t: 'Lutar', luta: { inim: [['bandido', 3], ['capitao_bandido', 1]], ok: 'brites_cede', fuga: 'fora' } },
        { t: 'Recuar com as mãos abertas', ir: 'hub' }
      ]
    },
    fen_livre: {
      txt: 'Fen fica parado do lado de fora da corda, sem saber o que fazer com as mãos sem lança. Depois desamarra as seis lanças das costas, devagar, e as deixa no chão. Vai sentar perto da tenda de curativos para esperar notícias do irmão.',
      op: [
        { t: 'Dar a ele umas moedas para comer enquanto espera', fx: [{ ouro: -2 }], ir: 'hub' },
        { t: 'Pedir a ele que não siga estandarte nenhum', ir: 'hub' }
      ]
    },
    veteranos: {
      txt: [
        'Três veteranos jogam dados na lama: um sem perna, um sem orelha, um sem nada aparente além dos olhos. — O porta-estandarte? — diz o sem perna. — Meu avô via. Meu pai via. Eu vi duas vezes. Gigante de armadura vermelha, bandeira vermelha, elmo cheio de lâminas. Quem segue vence a batalha. Quem chega perto morre antes da noite.',
        '— E levanta de manhã para a próxima — completa o sem orelha. — Por isso essa guerra não acaba, compadre. Morto não precisa ser recrutado. Só armado. Pergunta na tenda do Ozório quem arma.'
      ],
      fx: [{ flag: 'a_gue_pista_ozorio' }],
      op: [
        { t: 'Pagar uma rodada aos veteranos', fx: [{ ouro: -1 }], ir: 'hub' },
        { t: 'Perguntar ao terceiro o que ele perdeu', ir: 'hub' }
      ]
    },
    fora: {
      txt: 'O acampamento fecha atrás de {voces} como lama em volta de uma bota.',
      op: [
        { t: 'Voltar mais tarde', fim: true },
        { t: 'Olhar uma última vez para o cercado', fim: true }
      ]
    }
  }
});

C.cena('a_gue_ozorio', {
  t: 'A Trégua de Papel',
  nos: {
    ini: {
      txt: [
        'A tenda de Mestre Ozório Faca é a maior do acampamento, de lona dupla, com guardas na porta. Dentro, armas empilhadas até o teto: espadas de Ferro com o selo do martelo, arcos de Aelvarin com o selo da folha, e montes de espadas sem selo nenhum, baratas, de ferro ruim.',
        'Ozório é um homem miúdo, de óculos, com dedos de escrivão. Recebe {voces} com chá. — Clientes novos? Vendo para todos os lados. A guerra é a única coisa justa neste mundo: todo mundo compra.'
      ],
      fx: [{ missao: 'a_guerra', etapa: 1 }],
      op: [
        { t: 'Perguntar para quem são as espadas sem selo', ir: 'sem_selo' },
        { t: 'Pedir para ver o livro de contas', teste: { per: 'persuasao', cd: 15 }, ok: 'livro', falha: 'recusa' },
        { t: 'Voltar de noite e roubar o livro', teste: { per: 'furtividade', cd: 15 }, ok: 'livro', falha: 'pego' }
      ]
    },
    sem_selo: {
      txt: '— Para os mortos — diz Ozório, como quem fala do tempo. — Eles levantam de mãos vazias, porque os vivos saqueiam as armas. Os capitães dos dois lados me pagam para armar os mortos da própria linha antes da alvorada. Morto não come, não dorme, não recebe soldo. Só precisa de espada. É o melhor cliente que já tive.',
      op: [
        { t: 'Pedir para ver o livro de contas', teste: { per: 'persuasao', cd: 15 }, ok: 'livro', falha: 'recusa' },
        { t: 'Virar a mesa de chá em cima dele', ir: 'pego' },
        { t: 'Sair da tenda antes de fazer uma besteira', fim: true }
      ]
    },
    recusa: {
      txt: 'Ozório sorri e fecha o livro com as duas mãos. — Contabilidade é coisa íntima, meus caros.',
      op: [
        { t: 'Voltar de noite e roubar o livro', teste: { per: 'furtividade', cd: 15 }, ok: 'livro', falha: 'pego' },
        { t: 'Desistir por enquanto', fim: true }
      ]
    },
    pego: {
      txt: 'Os guardas de Ozório entram com as espadas sem selo na mão. Ele recua para trás de uma pilha de escudos, ajeitando os óculos.',
      op: [
        { t: 'Lutar', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'livro', fuga: 'fora' } },
        { t: 'Fugir pela lona dos fundos', ir: 'fora' }
      ]
    },
    livro: {
      txt: [
        'O livro de Ozório é organizado por lua. Pagamentos do Capitão Ulmar Grade, de Ferro, "para não avançar na lua cheia". Pagamentos da Comandante Ivaine, da Seiva, "para recuar em boa ordem". Os dois lados pagam para não ganhar. Os dois lados pagam para armar os seus mortos.',
        'Na última coluna, em letra miúda, uma despesa fixa, toda semana: "Oferta ao Estandarte: um carregador." E o nome de quem fornece: B. Lança-Curta.'
      ],
      fx: [{ flag: 'a_gue_livro' }, { flag: 'a_gue_ozorio' }, { missao: 'a_guerra', etapa: 2 }],
      op: [
        { t: 'Mostrar o livro aos dois acampamentos', ir: 'motim' },
        { t: 'Cobrar de Ozório o preço do silêncio', fx: [{ ouro: 150 }, { trevas: 1, em: 'escolher' }], ir: 'silencio' },
        { t: 'Queimar o livro e a tenda', ir: 'queima' }
      ]
    },
    motim: {
      txt: [
        'O livro passa de mão em mão na Tenda do Corte. Mercenários de Ferro e da Seiva leem os nomes dos próprios capitães. Por uma noite, os dois lados param de se odiar para odiar a mesma coisa.',
        'A tenda de Ozório arde. Ele foge de camisola, sem os óculos, e um carregador de lança de onze anos o derruba com uma pedra na nuca. Dona Brites some do acampamento antes do amanhecer. A multidão cerca Ozório no chão.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { rep: 'vida', v: -1 }, { flag: 'a_gue_motim' }],
      op: [
        { t: 'Impedir que linchem Ozório', fx: [{ rep: 'povo', v: -1 }], fim: true },
        { t: 'Deixar que façam o que quiserem com ele', fx: [{ trevas: 1, em: 'lider' }], fim: true },
        { t: 'Ir para o Campo das Mil Espadas antes da alvorada', fim: true }
      ]
    },
    silencio: {
      txt: 'Ozório paga sem pestanejar e ainda sorri. — Gente prática. O estandarte fica no meio do campo, na colina da espada mais velha. Se forem lá, levem espadas minhas. Faço preço.',
      op: [
        { t: 'Contar as moedas na frente dele', fim: true },
        { t: 'Sair sem responder', fim: true }
      ]
    },
    queima: {
      txt: 'A lona dupla queima depressa. Os montes de espadas sem selo amolecem e retorcem no calor. Ozório chora pelas contas, não pela tenda. Amanhã os mortos vão levantar de mãos vazias, pelo menos por uma alvorada.',
      fx: [{ flag: 'a_gue_queima' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Ficar para ver o fogo terminar', fim: true },
        { t: 'Ir para o Campo das Mil Espadas antes da alvorada', fim: true }
      ]
    },
    fora: {
      txt: 'Lá dentro, Ozório já está anotando o prejuízo.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Rasgar a placa da tenda ao passar', fim: true }
      ]
    }
  }
});

C.cena('a_gue_campo', {
  t: 'A Linha de Frente Eterna',
  nos: {
    ini: {
      txt: [
        'O Campo das Mil Espadas amanhece vermelho. Espadas fincadas no chão até onde a vista alcança, uma para cada soldado que caiu. Algumas ainda têm a mão agarrada no punho, seca, de unhas compridas.',
        'Na alvorada, os mortos da Planície levantam do barro, todos ao mesmo tempo, e entram em forma. Ninguém dá ordem. Tambores que ninguém toca marcam o passo. A linha avança para o centro do campo, onde, numa colina baixa, tremula um estandarte vermelho.'
      ],
      extra: [{ se: { flag: 'a_gue_queima' }, txt: 'Hoje os mortos levantam de mãos vazias. Alguns arrancam espadas do chão com a mão de outro morto ainda presa no punho.' }],
      fx: [{ missao: 'a_guerra', etapa: 2 }],
      op: [
        { t: 'Entrar em forma e marchar entre os mortos como se fosse um deles', teste: { per: 'atuacao', cd: 15, quem: 'melhor' }, ok: 'trincheira', falha: 'linha' },
        { t: '[Soldado de Durnhal] Responder à chamada com nome e patente', se: { antecedente: 'soldado' }, ir: 'trincheira' },
        { t: 'Abrir caminho a ferro', ir: 'linha' }
      ]
    },
    linha: {
      txt: 'A linha para. Cem cabeças sem olhos se viram ao mesmo tempo. Uma fileira inteira quebra a formação e vem, de espada erguida, sem grito, porque morto não grita.',
      op: [
        { t: 'Lutar contra a fileira', luta: { inim: [['esqueleto', 6]], ok: 'trincheira', fuga: 'fora', titulo: 'A Linha de Frente' } },
        { t: 'Recuar para o acampamento', ir: 'fora' }
      ]
    },
    trincheira: {
      txt: [
        'No meio do caminho há uma trincheira funda onde os mortos novos esperam a chamada. Um alferes morto há oitenta anos, de couraça enferrujada, lê nomes de uma lista que já não tem tinta. Cada morto que ouve o nome dá um passo à frente e recebe uma espada.',
        'Na fila, um rapaz grande, de cabelo cor de palha, segura uma lança quebrada. Tem um buraco no peito do tamanho de um punho.'
      ],
      extra: [{ se: { flag: 'a_gue_bram_sabe' }, txt: 'É Bram. Tem a cara de Fen, dez anos mais velha e um dia mais morta.' }],
      op: [
        { t: 'Mostrar a Bram o cavalinho de madeira', se: { flag: 'a_gue_cavalo' }, ir: 'bram' },
        { t: 'Chamar Bram pelo nome', se: { flag: 'a_gue_bram_sabe' }, teste: { per: 'persuasao', cd: 15 }, ok: 'bram', falha: 'chamada' },
        { t: 'Passar pela trincheira sem parar', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'chuva', falha: 'chamada' },
        { t: 'Atacar a chamada', ir: 'chamada' }
      ]
    },
    bram: {
      txt: [
        'Bram olha para {voces} por muito tempo. A boca se mexe sem som, e depois com som, rouco de barro: — Fen.',
        '— Diz para ele... — Ele não termina. Larga a lança quebrada, deita no fundo da trincheira, de costas, e fecha os olhos. Os mortos ao redor olham para ele, e por um instante parecem querer fazer o mesmo. O alferes grita a chamada mais alto.'
      ],
      fx: [{ flag: 'a_gue_bram' }],
      op: [
        { t: 'Cobrir o rosto de Bram com uma capa', ir: 'chamada' },
        { t: 'Seguir antes que a chamada recomece', ir: 'chuva' }
      ]
    },
    chamada: {
      txt: 'O alferes aponta {voces} com a lista sem tinta. — Desertores — diz, com voz de barro seco. A trincheira inteira se vira.',
      op: [
        { t: 'Lutar na trincheira', luta: { inim: [['a_alferes', 1], ['sepulcral', 2], ['esqueleto', 2]], ok: 'chuva', fuga: 'fora', titulo: 'A Chamada' } },
        { t: 'Sair da trincheira pelo outro lado, correndo', teste: { per: 'atletismo', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '2d8', t: 'perf' }], ok: 'chuva', falha: 'chuva' }
      ]
    },
    chuva: {
      txt: [
        'Entre a trincheira e a colina, as espadas ficam mais densas. Quando o grupo passa, elas começam a se soltar do chão sozinhas, subindo, girando, como se mãos invisíveis as arrancassem.',
        'Depois caem. Chove aço.'
      ],
      op: [
        { t: 'Correr de escudo erguido', teste: { sv: 'des', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '3d6', t: 'cort' }], ok: 'colina', falha: 'colina' },
        { t: 'Deitar no barro entre as espadas e esperar passar', fx: [{ dano: '2d6', t: 'cort', em: 'todos' }], ir: 'colina' }
      ]
    },
    colina: {
      txt: 'No alto da colina baixa, a espada mais velha do campo está fincada até o cabo. Ao lado dela, o estandarte vermelho. Segurando o mastro, de pé, imenso, alguém de armadura vermelha observa a linha avançar como um sargento velho observa recrutas.',
      fx: [{ flag: 'a_gue_covil' }, { missao: 'a_guerra', etapa: 3 }],
      op: [
        { t: 'Subir até o estandarte', cena: 'a_gue_garrath' },
        { t: 'Recuar e voltar em outra alvorada', fim: true }
      ]
    },
    fora: {
      txt: 'Os tambores continuam batendo atrás de {voces}, no mesmo ritmo, até o acampamento.',
      op: [
        { t: 'Voltar em outra alvorada', fim: true },
        { t: 'Tapar os ouvidos com cera e seguir', fim: true }
      ]
    }
  }
});

C.cena('a_gue_garrath', {
  t: 'O Porta-Estandarte',
  nos: {
    ini: {
      txt: [
        'De perto, ele tem quase três metros. A armadura é vermelha porque é de sangue seco, camada sobre camada, de quatro gerações. O elmo é uma gaiola de lâminas apontando para dentro, e entre elas não há rosto: há um clarão vermelho, como brasa de forja.',
        'Ele finca o mastro no chão e olha para {voces} sem pressa. — Finalmente alguém que vem de frente. Os outros vêm atrás de mim, gritando. É bonito, mas cansa.'
      ],
      op: [
        { t: 'Perguntar quem ele é', ir: 'quem' },
        { t: 'Desafiá-lo para um duelo: o melhor de vocês contra ele', teste: { atr: 'for', cd: 17, quem: 'escolher' }, ok: 'duelo_ok', falha: 'duelo_mal', falhaFx: [{ dano: '4d8', t: 'cort', em: 'ator' }] },
        { t: 'Atacar', luta: A_LUTA_GUERRA }
      ]
    },
    quem: {
      txt: [
        '— Eu sou o fim de quem morre lutando. — A voz é de sargento velho, rouca de gritar ordem. — Antes eu passava rápido: uma briga de taverna, uma emboscada na estrada, um duelo ao amanhecer. Aqui me deram quatro gerações. Ninguém me prendeu nesta planície. Eles me trouxeram, de bandeira em bandeira, e pagam para eu ficar. Meu nome é Garrath.',
        '— Vocês acham que eu quero esta guerra? Eu sou a guerra. Quem quer são eles: o capitão pago para não ganhar, o mercador que arma os mortos, a mulher que vende meninos por cinco moedas. Eu só levanto quem eles derrubam.',
        '— Meu irmão do sorriso bonito abre as portas para mim, cochichando no ouvido dos reis. Eu só entro.'
      ],
      op: [
        { t: 'Perguntar por que os mortos levantam', ir: 'levantam' },
        { t: 'Desafiá-lo para um duelo', teste: { atr: 'for', cd: 17, quem: 'escolher' }, ok: 'duelo_ok', falha: 'duelo_mal', falhaFx: [{ dano: '4d8', t: 'cort', em: 'ator' }] },
        { t: 'Atacar', luta: A_LUTA_GUERRA }
      ]
    },
    levantam: {
      txt: '— Porque ninguém mandou parar. — Ele bate com o punho no peito, e o som é de sino rachado. — Um soldado morre com a ordem na cabeça, e a ordem era avançar. Eu só deixo que obedeçam. Se um rei dissesse "parem", eles parariam. Nenhum disse. Nenhum vai dizer.',
      op: [
        { t: 'Atacar', luta: A_LUTA_GUERRA },
        { t: 'Desafiá-lo para um duelo', teste: { atr: 'for', cd: 17, quem: 'escolher' }, ok: 'duelo_ok', falha: 'duelo_mal', falhaFx: [{ dano: '4d8', t: 'cort', em: 'ator' }] },
        { t: 'Descer a colina sem lutar', fim: true }
      ]
    },
    duelo_ok: {
      txt: [
        '{ator} e Garrath se encontram no meio da colina. Três golpes. Quatro. No quinto, a lâmina de {ator} entra entre duas placas vermelhas, e Garrath recua um passo. Um passo só. Lá embaixo, a linha inteira de mortos para.',
        '— Bom — diz ele, e ri, um riso de tambor. — Muito bom. Eu nunca perdi um duelo justo, e não vou estragar isso com uma luta suja. Decidam vocês.'
      ],
      op: [
        { t: 'Decidir', ir: 'escolha' },
        { t: 'Baixar a arma e respirar', ir: 'escolha' }
      ]
    },
    duelo_mal: {
      txt: '{ator} rola na lama com um corte do ombro ao quadril, aberto até a gordura amarela, e o sangue entra no barro vermelho como se o barro tivesse sede. Garrath espera, educado, que {ator} se levante. — De novo — diz. — Todos juntos, desta vez. É assim que se ganha guerra.',
      op: [
        { t: 'Todos juntos, então', luta: A_LUTA_GUERRA },
        { t: 'Arrastar {ator} colina abaixo', ir: 'foge' }
      ]
    },
    derrota: {
      txt: [
        'Vocês acordam na trincheira, deitados entre os mortos, com o alferes lendo os nomes de vocês na lista sem tinta. Os mortos ao redor estendem espadas. Por um instante terrível, a mão de alguém do grupo se fecha num punho.',
        'Depois vêm os catadores do acampamento, que saqueiam o campo depois de cada alvorada, e arrastam {voces} para fora pelos tornozelos. Cobram pelo serviço o que acham nos bolsos.'
      ],
      fx: [{ dias: 2 }, { ouro: -40 }, { cond: 'amedrontado', em: 'todos' }, { viajar: 'acampamento_rubro' }],
      op: [
        { t: 'Pagar e não reclamar', fim: true },
        { t: 'Prometer voltar e derrubar aquela bandeira', fim: true }
      ]
    },
    foge: {
      txt: 'Os tambores continuam atrás. Garrath não persegue ninguém. Ele sabe que todo mundo volta.',
      op: [
        { t: 'Voltar em outra alvorada', fim: true },
        { t: 'Enfaixar as feridas e não olhar para trás', fim: true }
      ]
    },
    vence: {
      txt: [
        'Garrath cai de joelhos, e o estandarte cai com ele, devagar, como uma árvore. A linha de mortos para. Os tambores param. Pela primeira vez em quatro gerações, há silêncio no Campo das Mil Espadas.',
        '— Ah — diz ele, surpreso, olhando o próprio sangue, que é de todos. — Então é assim que eles se sentem. Decidam. Depressa, que os vivos estão vindo saquear.'
      ],
      op: [
        { t: 'Decidir', ir: 'escolha' },
        { t: 'Arrancar o estandarte do chão antes', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Lá embaixo, os mortos esperam em forma, de espada baixa, olhando para a colina.',
      extra: [{ se: { flag: 'a_gue_bram' }, txt: 'Na trincheira, Bram continua deitado de costas, de olhos fechados.' }],
      op: [
        { t: 'Destruir Garrath', ir: 'destroi' },
        { t: 'Um de vocês acolhe o que ele é', fx: [{ aspecto: 'guerra', v: 'acolhido', em: 'escolher' }], ir: 'acolhe' },
        { t: 'Ouvir o acordo que ele oferece', ir: 'acordo' },
        { t: 'Perguntar o que muda no mundo se ele deixar de existir', ir: 'pergunta' }
      ]
    },
    pergunta: {
      txt: '— Se eu acabar, ninguém mais morre lutando. — Ele ri. — Pensem no que isso quer dizer. Cortem um homem em quatro, e os quatro pedaços vão gritar. As guerras não vão acabar. Só vão parar de matar. Os capitães vão aprender a cortar tendão em vez de pescoço. Prisioneiro que não morre rende resgate para sempre.',
      op: [
        { t: 'Pensar nisso', ir: 'escolha' },
        { t: 'Dizer que guerra sem morte talvez canse mais depressa', ir: 'escolha' }
      ]
    },
    acordo: {
      txt: [
        '— Me deixem com o meu estandarte. Eu deito os mortos desta planície: eles param de levantar, todos, amanhã de manhã. Sem os mortos de volta, as duas coroas vão ter de mandar vivos, e vivos cansam, e talvez esta guerra acabe.',
        '— Mas eu preciso de batalha. Quando a próxima guerra começar, em qualquer canto do mundo, um de vocês vai lutar nela, do lado que eu apontar. Um de vocês me fica devendo uma batalha.'
      ],
      op: [
        { t: 'Aceitar: um de vocês fica devendo uma batalha a Garrath', fx: [{ dom: 'a_marca_guerra', em: 'escolher' }], ir: 'poupa' },
        { t: 'Recusar e voltar à decisão', ir: 'escolha' }
      ]
    },
    destroi: {
      txt: [
        'Garrath arranca o próprio elmo. Por baixo não há rosto, só o clarão vermelho, que vai ficando pequeno, pequeno, até virar uma brasa e apagar. A armadura cai vazia. O estandarte, no chão, desbota até ficar cinza.',
        'Lá embaixo, os mortos da Planície deitam onde estão, todos ao mesmo tempo, e não levantam mais. As espadas do campo afundam um palmo no barro. Do Acampamento Rubro, ao longe, vem um barulho que ninguém ouvia há gerações: gente gritando de alegria. Vai durar até a primeira batalha em que ninguém morrer.',
        'A espada mais velha do campo se solta do chão, sozinha, e cai aos pés de {lider}.'
      ],
      fx: [{ aspecto: 'guerra', v: 'destruido' }, { missao: 'a_guerra', fim: 'concluida' }, { xp: 900 }, { item: 'a_espada_fila' }],
      op: [
        { t: 'Descer até a trincheira e enterrar Bram de verdade', se: { flag: 'a_gue_bram' }, fx: [{ dias: 1 }, { trevas: -1, em: 'lider' }], fim: true },
        { t: 'Levar o estandarte cinza para o acampamento', fim: true },
        { t: 'Ir embora pelo campo silencioso', fim: true }
      ]
    },
    acolhe: {
      txt: [
        'Garrath estende o mastro do estandarte, e {ator} o segura. O mastro é quente como um braço. A armadura vermelha se desfaz em pó de sangue seco, e o pó entra pela boca, pelo nariz, pelos olhos de {ator}, que tosse e não cai.',
        '{ator} ouve os tambores. Vai ouvir para sempre. Lá embaixo, a linha de mortos se vira para a colina e bate as espadas nos escudos, uma vez, em saudação. Depois deita no barro, à espera de ordem.',
        'A espada mais velha do campo se solta do chão e cai aos pés de {ator}.'
      ],
      fx: [{ missao: 'a_guerra', fim: 'concluida' }, { xp: 900 }, { item: 'a_espada_fila' }],
      op: [
        { t: 'Mandar os mortos ficarem deitados', fim: true },
        { t: 'Perguntar a {ator} o que os tambores dizem', fim: true },
        { t: 'Descer a colina sem olhar para a linha', fim: true }
      ]
    },
    poupa: {
      txt: [
        '{ator} aperta a manopla de Garrath. Tem o aperto de um ferreiro. — Vou cobrar — diz ele. — Mas não hoje.',
        'Ele ergue o estandarte e desce a colina pelo outro lado, entre a névoa vermelha, e some. Na manhã seguinte, os mortos da Planície não levantam. Ficam no barro, de costas, olhando o céu. Os dois exércitos acordam com metade das linhas vazias.',
        'No lugar onde ele estava, fica a espada mais velha do campo, solta do chão.'
      ],
      fx: [{ aspecto: 'guerra', v: 'poupado' }, { missao: 'a_guerra', fim: 'concluida' }, { xp: 900 }, { item: 'a_espada_fila' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Esperar a alvorada para ver os mortos deitados', fx: [{ dias: 1 }], fim: true },
        { t: 'Voltar ao acampamento com a notícia', fim: true }
      ]
    }
  }
});

C.cena('a_gue_eco', {
  t: 'O Acampamento, Depois do Estandarte',
  nos: {
    ini: {
      txt: 'O Acampamento Rubro continua de lona e lama. Mas o barulho mudou.',
      fx: [{ flag: 'a_gue_eco' }],
      extra: [
        { se: { aspecto: 'guerra', v: 'destruido' }, txt: 'Ninguém morre mais em batalha. Na tenda de curativos há homens cortados em pedaços que deviam estar mortos e não estão: um tronco sem pernas pede água, uma cabeça com meio pescoço reza baixinho. Os mercenários aprenderam a cortar tendão em vez de garganta, e os capitães cobram resgate de prisioneiros que não morrem nunca.' },
        { se: { aspecto: 'guerra', v: 'acolhido' }, txt: 'Os soldados param quando quem carrega o estandarte passa, e nenhum sabe dizer por quê. Três capitães mandaram propostas de contrato. Na Planície, dizem, os mortos se levantam quando essa pessoa chega perto e ficam em forma, esperando ordem.' },
        { se: { aspecto: 'guerra', v: 'poupado' }, txt: 'Os mortos da Planície deitaram e não levantaram mais. Sem eles, as duas coroas precisam de vivos, e os vivos cansam, desertam, pedem soldo. Fala-se em trégua. Os mercenários estão sem serviço e começam a olhar para as aldeias.' },
        { se: { flag: 'a_gue_motim' }, txt: 'A tenda de Ozório é um quadrado de cinza. Ninguém a reconstruiu.' }
      ],
      op: [
        { t: 'Procurar Fen', ir: 'fen' },
        { t: 'Passar pelo cercado de Dona Brites', ir: 'cercado' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    fen: {
      txt: 'Fen aparece antes que alguém o procure. Cresceu, ou parece ter crescido.',
      extra: [
        { se: { flag: 'a_gue_bram' }, txt: 'Ele ouve como Bram deitou na trincheira. Não chora. Pergunta onde fica a trincheira, para ir lá enterrar o irmão de verdade, com o cavalinho de madeira.' },
        { se: { semFlag: 'a_gue_bram' }, txt: 'Ele pergunta por Bram. Ainda espera.' },
        { se: { semFlag: 'a_gue_fen_livre' }, txt: 'Fala por cima da corda do cercado, com seis lanças nas costas.' }
      ],
      op: [
        { t: 'Levar Fen até a trincheira', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Comprar agora o contrato dele', se: [{ semFlag: 'a_gue_fen_livre' }, { ouro: 40 }], fx: [{ ouro: -40 }, { flag: 'a_gue_fen_livre' }], fim: true },
        { t: 'Despedir-se de Fen', fim: true }
      ]
    },
    cercado: {
      txt: 'O cercado de cordas continua entre a tenda do ferreiro e a dos curativos.',
      extra: [
        { se: { aspecto: 'guerra', v: 'destruido' }, txt: 'Dona Brites agora vende meninos para as tendas de curativos: alguém tem de cuidar de quem não morre.' },
        { se: { aspecto: 'guerra', v: 'acolhido' }, txt: 'Dona Brites oferece desconto a quem carrega o estandarte: meninos a três moedas, para seguir quem não perde.' },
        { se: { aspecto: 'guerra', v: 'poupado' }, txt: 'O cercado está quase vazio. Sem mortos para armar, ninguém compra meninos para levar espadas até a linha.' },
        { se: { flag: 'a_gue_motim' }, txt: 'O livro de contratos de Dona Brites está jogado na lama, aberto, com as páginas pisoteadas. Ela sumiu.' }
      ],
      op: [
        { t: 'Cortar as cordas do cercado', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir viagem sem parar', fim: true }
      ]
    }
  }
});

/* ======================================================================
   INVERNO — Hrimvald, o Frio Paciente (Ermo Branco)
   ====================================================================== */
C.pnj('a_ylva', { n: 'Ylva', desc: 'Moça de Último Fogo. A família foi dada ao frio enquanto ela vigiava a fogueira comum. Ela mantém a lareira da casa vazia acesa.' });
C.pnj('a_einar', { n: 'Einar Skarde', desc: 'Chefe de família de Último Fogo. Sempre aparece para cuidar das casas dos que foram dados ao frio. Hoje mora em três.' });

C.monstro('a_rosto', { n: 'Rosto do Lago', tipo: 'morto-vivo', nd: '2', ca: 12, pv: 40, m: [3, 0, 3, -2, 0, -3], imu: ['frio', 'ven'], vul: ['fogo'], cimu: ['envenenado'],
  ac: [{ n: 'Mão Gelada', a: 5, d: '2d6+3', t: 'frio', c: ['contido', 1, 'for', 13] }], ouro: '1d6',
  desc: 'Um dos milhares que esperam sob o gelo do lago. A mão sobe primeiro, procurando tornozelos.' });

C.efeito('a_marca_inverno', { n: 'Promessa do Fogo', d: 'Você prometeu a Hrimvald que a fogueira de Último Fogo não vai apagar. Seus dedos gelam sempre que o vento vem do norte.' });

C.missao('a_inverno', {
  n: 'O Frio Paciente', tipo: 'aspecto', reg: 'ermo_branco', nv: 6, grupo: 'qualquer',
  desc: 'Em Último Fogo, a família que deixa o fogo de casa apagar é dada ao frio e caminha para o norte. Sob o gelo de um lago que ninguém visita, milhares de rostos olham para cima.',
  etapas: [
    'Descobrir para onde vão as famílias que Último Fogo entrega ao frio.',
    'Procurar na Torre de Vigia do Norte o caminho seguro sobre o gelo.',
    'Atravessar o Lago Congelado.',
    'Decidir o que fazer com o que espera sob o gelo.'
  ]
});

C.rumor({ reg: 'ermo_branco', txt: 'Em Último Fogo, a casa que deixa o fogo apagar é dada ao frio: a família inteira anda para o norte de mãos dadas e não volta. Dizem que o fogo dos pobres apaga mais que o dos outros.', missao: 'a_inverno', se: { aspecto: 'inverno', v: 'vivo' } });
C.rumor({ reg: ['ermo_branco', 'durnhal'], txt: 'A guarnição da Torre de Vigia do Norte levava condenados de Ferro para um lago ao norte, antes de congelar em posição de sentido. Dizem que uma sentinela no telhado ainda aponta o caminho.', se: { aspecto: 'inverno', v: 'vivo' } });
C.rumor({ reg: 'ermo_branco', txt: 'Os rostos do Lago Congelado piscam, dizem os caçadores. Estão vivos lá embaixo e não vão morrer, e o gelo não derrete por inteiro nunca. Batem no teto branco de noite.', se: { aspecto: 'inverno', v: 'destruido' } });
C.rumor({ reg: 'ermo_branco', txt: 'A fogueira de Último Fogo se inclina para longe de uma pessoa só, dizem, e a neve não derrete nos ombros dela.', se: { aspecto: 'inverno', v: 'acolhido' } });
C.rumor({ reg: 'ermo_branco', txt: 'Os rostos do Lago Congelado fecharam os olhos e afundaram, todos, numa noite. Em troca, dizem, a fogueira de Último Fogo não pode apagar nunca, nem por um instante.', se: { aspecto: 'inverno', v: 'poupado' } });

C.acao('ultimo_fogo', { t: 'Falar com a moça que mantém acesa a lareira de uma casa vazia', cena: 'a_inv_fogo', missao: 'a_inverno', se: [{ semFlag: 'a_inv_fogo' }, { aspecto: 'inverno', v: 'vivo' }], ico: 'fala' });
C.acao('torre_norte', { t: 'Subir ao telhado, onde uma sentinela congelada aponta o norte', cena: 'a_inv_torre', missao: 'a_inverno', se: [{ missao: 'a_inverno' }, { semFlag: 'a_inv_torre' }, { aspecto: 'inverno', v: 'vivo' }], ico: 'olho' });
C.acao('lago_hrimvald', { t: 'Pisar no gelo dos rostos', cena: 'a_inv_lago', missao: 'a_inverno', se: [{ semFlag: 'a_inv_covil' }, { aspecto: 'inverno', v: 'vivo' }], ico: 'caveira' });
C.acao('lago_hrimvald', { t: 'Voltar ao buraco no centro do lago', cena: 'a_inv_hrimvald', missao: 'a_inverno', se: [{ flag: 'a_inv_covil' }, { aspecto: 'inverno', v: 'vivo' }], ico: 'luta' });
C.chegada('ultimo_fogo', { cena: 'a_inv_eco', se: [{ aspecto: 'inverno' }, { semFlag: 'a_inv_eco' }], uma: true });

const A_LUTA_INVERNO = { inim: [['asp_inverno', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'O Frio Paciente' };

C.cena('a_inv_fogo', {
  t: 'O Fogo dos Pobres',
  nos: {
    ini: {
      txt: [
        'Último Fogo vive em volta da fogueira comum, mas cada casa também tem o seu fogo, e a lei vale para os dois: casa que deixa o fogo apagar é dada ao frio. A família inteira sai de madrugada, de mãos dadas, para o norte, e ninguém vai atrás.',
        'Numa casa pequena da ponta da aldeia, uma moça de vinte anos alimenta a lareira de uma sala vazia. As camas estão feitas. Há quatro tigelas na mesa, viradas para baixo.',
        '— Sou Ylva — diz ela, sem tirar os olhos do fogo. — Minha família foi dada ao frio no inverno passado: meu pai, minha mãe, minha avó e meu irmão. Eu vigiava a fogueira comum naquela noite. Quando voltei, o nosso fogo estava apagado e coberto de neve. De neve, por dentro da lareira. Neve não cai dentro de lareira com o teto inteiro.'
      ],
      fx: [{ missao: 'a_inverno', etapa: 0 }],
      op: [
        { t: 'Perguntar quem apagou o fogo', fx: [{ flag: 'a_inv_i1' }], ir: 'quem_apagou' },
        { t: 'Perguntar para onde eles foram', ir: 'para_onde' },
        { t: 'Examinar a lareira', fx: [{ flag: 'a_inv_i2' }], teste: { per: 'investigacao', cd: 14 }, ok: 'lareira', falha: 'lareira_mal' }
      ]
    },
    hub: {
      txt: 'O vento bate nas tábuas. A lareira de Ylva estala.',
      op: [
        { t: 'Perguntar quem apagou o fogo', se: { semFlag: 'a_inv_i1' }, fx: [{ flag: 'a_inv_i1' }], ir: 'quem_apagou' },
        { t: 'Examinar a lareira', se: { semFlag: 'a_inv_i2' }, fx: [{ flag: 'a_inv_i2' }], teste: { per: 'investigacao', cd: 14 }, ok: 'lareira', falha: 'lareira_mal' },
        { t: 'Vigiar de noite a casa de outra família pobre', se: { semFlag: 'a_inv_i3' }, fx: [{ flag: 'a_inv_i3' }], teste: { per: 'percepcao', cd: 14, quem: 'melhor' }, ok: 'vigia', falha: 'vigia_mal' },
        { t: 'Perguntar para onde vão os dados ao frio', se: { semFlag: 'a_inv_lago_sabe' }, ir: 'para_onde' },
        { t: 'Seguir para o norte, atrás dos dados ao frio', se: { flag: 'a_inv_lago_sabe' }, fx: [{ flag: 'a_inv_fogo' }, { missao: 'a_inverno', etapa: 1 }], fim: true },
        { t: 'Pôr mais uma acha no fogo de Ylva antes de sair', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora', fim: true }
      ]
    },
    para_onde: {
      txt: [
        '— Para o norte. Para o lago. — Ylva fala como quem diz o nome de um parente. — Todos vão para o lago. Lá o Frio Paciente espera. Dizem que debaixo do gelo dá para ver o rosto de cada um que foi dado. Eu nunca tive coragem de ir.',
        '— Os guardas da torre velha, a Torre de Vigia, sabiam o caminho sobre o gelo. Levavam para lá os condenados de Ferro, antes de a guarnição congelar também.'
      ],
      fx: [{ descobre: 'lago_hrimvald' }, { flag: 'a_inv_lago_sabe' }],
      op: [
        { t: 'Prometer olhar o rosto da família dela', fx: [{ flag: 'a_inv_promessa' }], ir: 'hub' },
        { t: 'Não prometer nada', ir: 'hub' }
      ]
    },
    quem_apagou: {
      txt: '— A família Skarde. — Ela fala baixo. — Não posso provar. O velho Einar Skarde sempre aparece no dia seguinte para cuidar da casa vazia. Hoje ele mora em três. A nossa ele já veio medir.',
      op: [
        { t: 'Ir falar com Einar Skarde', ir: 'einar' },
        { t: 'Voltar à lareira de Ylva', ir: 'hub' }
      ]
    },
    lareira: {
      txt: 'Debaixo das cinzas velhas, o fundo da lareira tem uma crosta de gelo que não derreteu em um ano de fogo aceso por cima. Presa no gelo, uma pá de neve pequena, de cabo entalhado com uma marca de família: o S torto dos Skarde.',
      fx: [{ flag: 'a_inv_prova' }],
      op: [
        { t: 'Arrancar a pá do gelo', ir: 'hub' },
        { t: 'Mostrar a marca a Ylva', ir: 'hub' }
      ]
    },
    lareira_mal: {
      txt: 'Cinza, fuligem, pedra rachada pelo calor. Ylva olha a busca sem esperança, como quem já procurou a mesma coisa cem vezes.',
      op: [
        { t: 'Pedir desculpas pela bagunça', ir: 'hub' },
        { t: 'Limpar as mãos e pensar em outro caminho', ir: 'hub' }
      ]
    },
    vigia: {
      txt: 'Na terceira hora da noite, um rapaz de pele de lobo sobe no telhado da casa de uma viúva com um balde de neve e despeja tudo pela chaminé. O fogo de dentro chia e morre. Quando ele desce, {voces} já está{m} esperando. É o neto de Einar Skarde.',
      op: [
        { t: 'Arrastá-lo até a fogueira comum, diante de todos', ir: 'einar_exposto' },
        { t: 'Reacender o fogo da viúva e soltar o rapaz com um aviso', fx: [{ rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Deixá-lo uma hora na neve sem casaco, para aprender', fx: [{ trevas: 1, em: 'escolher' }], ir: 'hub' }
      ]
    },
    vigia_mal: {
      txt: 'A noite passa sem nada além de vento e um frio que entra pelas costuras. De manhã, os dedos de todos estão roxos.',
      fx: [{ dano: '1d6', t: 'frio', em: 'todos' }],
      op: [
        { t: 'Esquentar as mãos na lareira de Ylva', ir: 'hub' },
        { t: 'Desistir da vigia', ir: 'hub' }
      ]
    },
    einar: {
      txt: [
        'Einar Skarde é um velho largo, de barba trançada e mãos que nunca racharam de frio. A casa dele tem três lareiras acesas. — A lei é a lei — diz, servindo hidromel. — Quem não guarda o fogo não merece a casa. Eu só cuido do que fica. Alguém tem que cuidar.',
        '— E se algum fogo apagou com ajuda de alguém? Provem.'
      ],
      op: [
        { t: 'Pôr na mesa a pá de neve com a marca dele', se: { flag: 'a_inv_prova' }, ir: 'einar_exposto' },
        { t: 'Ameaçá-lo', teste: { per: 'intimidacao', cd: 15 }, ok: 'einar_cede', falha: 'einar_ri' },
        { t: 'Aceitar o hidromel e sair', ir: 'hub' }
      ]
    },
    einar_cede: {
      txt: 'Einar baixa a caneca. — Às vezes um fogo precisa de ajuda para apagar — diz, sem vergonha nenhuma. — Gente fraca não aguenta o inverno de qualquer jeito. Eu só adianto o que o frio ia fazer, e a casa não fica vazia apodrecendo.',
      op: [
        { t: 'Arrastá-lo até a fogueira comum, diante de todos', ir: 'einar_exposto' },
        { t: 'Cobrar dele o silêncio', fx: [{ ouro: 80 }, { trevas: 1, em: 'escolher' }], ir: 'hub' }
      ]
    },
    einar_ri: {
      txt: 'Einar ri na cara de {lider}, e os três filhos dele aparecem nas portas com machados de lenha. — Aqui é o norte, estrangeiro. Aqui quem esquenta manda.',
      op: [
        { t: 'Sair devagar, sem dar as costas', ir: 'hub' },
        { t: 'Prometer que volta com prova', ir: 'hub' }
      ]
    },
    einar_exposto: {
      txt: [
        'A aldeia se junta em volta da fogueira comum. Ylva conta. A prova passa de mão em mão. As viúvas, os pobres, os que perderam família para o frio olham para Einar Skarde de um jeito que ninguém olhava antes.',
        '— A lei é a lei — diz alguém, devolvendo a ele as palavras. — Quem apaga fogo de casa é dado ao frio.'
      ],
      op: [
        { t: 'Deixar que a aldeia dê Einar ao frio', fx: [{ flag: 'a_inv_einar_dado' }, { trevas: 1, em: 'lider' }], ir: 'hub' },
        { t: 'Exigir que ele devolva as casas e seja poupado', fx: [{ flag: 'a_inv_casas' }, { rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Exigir que a lei inteira seja queimada junto com ele', teste: { per: 'persuasao', cd: 16, quem: 'melhor' }, ok: 'lei', falha: 'hub' }
      ]
    },
    lei: {
      txt: 'Por uma noite inteira, Último Fogo discute. Ao amanhecer, a aldeia decide que quem deixar o fogo de casa apagar não será mais dado ao frio. Vai dormir na casa do vizinho. Einar Skarde é mandado embora para o sul, com a roupa do corpo. Ylva chora pela primeira vez desde o inverno passado.',
      fx: [{ flag: 'a_inv_lei' }, { flag: 'a_inv_casas' }, { rep: 'povo', v: 2 }],
      op: [
        { t: 'Ficar para ver o sol nascer na aldeia', ir: 'hub' },
        { t: 'Abraçar Ylva', ir: 'hub' }
      ]
    }
  }
});

C.cena('a_inv_torre', {
  t: 'A Sentinela que Aponta',
  nos: {
    ini: {
      txt: [
        'No telhado da Torre de Vigia do Norte, uma sentinela de Ferro está de pé há anos, congelada em posição de sentido, com o braço direito estendido para o norte. Os corvos levaram os olhos. O dedo indicador aponta uma linha precisa no horizonte branco.',
        'No cinto dela, numa bolsa de couro duro de gelo, há papéis.'
      ],
      fx: [{ missao: 'a_inverno', etapa: 1 }],
      op: [
        { t: 'Abrir a bolsa da sentinela', ir: 'bolsa' },
        { t: 'Seguir com os olhos a linha do dedo', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'linha', falha: 'linha_mal' },
        { t: 'Descer antes que o vento derrube alguém', fim: true }
      ]
    },
    linha: {
      txt: 'A linha do dedo atravessa duas colinas brancas e termina num brilho liso, azulado, do tamanho de uma cidade: um lago congelado. Daqui de cima, dá para ver uma fileira de pedras pretas que cruza o gelo até um ponto escuro no meio.',
      fx: [{ descobre: 'lago_hrimvald' }],
      op: [
        { t: 'Abrir a bolsa da sentinela', ir: 'bolsa' },
        { t: 'Descer a escada', ir: 'escada' }
      ]
    },
    linha_mal: {
      txt: 'Branco. Branco e mais branco, e o vento enchendo os olhos de lágrimas que congelam nos cílios.',
      op: [
        { t: 'Abrir a bolsa da sentinela', ir: 'bolsa' },
        { t: 'Descer a escada', ir: 'escada' }
      ]
    },
    bolsa: {
      txt: [
        'Uma ordem com o selo de Ferrumgard: "A guarnição mantém posição até o degelo. Não haverá rendição de turno neste inverno. Economia de soldo." Assinada por um tesoureiro, não por um general.',
        'Embaixo, um mapa a lápis, com uma trilha marcada sobre um lago: "Caminho dos condenados. Pisar só nas pedras pretas. Não olhar para baixo." A guarnição levava ao lago os condenados que Ferro dava ao frio, antes de ser dada ao frio também, por um tesoureiro, para economizar soldo.'
      ],
      fx: [{ flag: 'a_inv_mapa' }, { descobre: 'lago_hrimvald' }],
      op: [
        { t: 'Guardar o mapa e descer', ir: 'escada' },
        { t: 'Bater continência para a sentinela antes de descer', ir: 'escada' }
      ]
    },
    escada: {
      txt: 'Na escada em espiral, alguma coisa subiu atrás do cheiro de gente viva. Dois lobos brancos, enormes, de hálito que congela no ar, bloqueiam os degraus de baixo.',
      op: [
        { t: 'Lutar na escada', luta: { inim: [['lobo_inverno', 2]], ok: 'saida', fuga: 'saida' } },
        { t: 'Pular do muro para a neve funda', teste: { per: 'acrobacia', cd: 13, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'cont' }], ok: 'saida', falha: 'saida' }
      ]
    },
    saida: {
      txt: 'A torre fica para trás, preta contra o céu branco, com a sentinela apontando o norte para quem quiser ir.',
      fx: [{ flag: 'a_inv_torre' }, { missao: 'a_inverno', etapa: 2 }],
      op: [
        { t: 'Seguir para o lago', fim: true },
        { t: 'Voltar a Último Fogo para se esquentar antes', fim: true }
      ]
    }
  }
});

C.cena('a_inv_lago', {
  t: 'O Lago dos Rostos',
  nos: {
    ini: {
      txt: [
        'O lago é perfeitamente liso, branco-azulado, do tamanho de uma cidade. Debaixo do gelo, a um palmo da superfície, há rostos. Milhares. Olham para cima, de olhos abertos, de boca entreaberta, com as mãos espalmadas contra o gelo como contra o vidro de uma janela.',
        'Alguns são de Último Fogo: gente de barba trançada, de gorro de lã. Alguns têm o Juramento de Ferro no peito. Alguns são tão antigos que as roupas não lembram povo nenhum.',
        'No centro do lago, muito longe, o gelo tem um buraco negro e redondo, de onde sai uma névoa fina, como respiração.'
      ],
      extra: [
        { se: { flag: 'a_inv_einar_dado' }, txt: 'Entre os rostos novos, perto da margem, está Einar Skarde, de barba trançada, olhando para cima com espanto.' },
        { se: { flag: 'a_inv_promessa' }, txt: 'Perto da margem, quatro rostos juntos, de mãos dadas debaixo do gelo: um homem, uma mulher, uma velha, um rapaz. Têm o queixo de Ylva.' }
      ],
      fx: [{ missao: 'a_inverno', etapa: 2 }],
      op: [
        { t: 'Atravessar pelas pedras pretas do mapa', se: { flag: 'a_inv_mapa' }, ir: 'rostos' },
        { t: 'Atravessar devagar, testando o gelo', teste: { per: 'sobrevivencia', cd: 15, quem: 'melhor' }, ok: 'rostos', falha: 'racha' },
        { t: 'Recuar para a margem', fim: true }
      ]
    },
    racha: {
      txt: 'O gelo geme debaixo dos pés, e uma rachadura corre em zigue-zague até {voces}. Debaixo dela, os rostos se viram, todos, para olhar.',
      op: [
        { t: 'Correr para o gelo grosso', teste: { sv: 'des', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '3d6', t: 'frio' }], ok: 'rostos', falha: 'rostos' },
        { t: 'Deitar no gelo e rastejar, espalhando o peso', fx: [{ dano: '1d6', t: 'frio', em: 'todos' }], ir: 'rostos' }
      ]
    },
    rostos: {
      txt: 'No meio do caminho, os rostos começam a se mexer. As mãos sobem contra o gelo, batem, empurram. O gelo racha de baixo para cima em vários pontos, e mãos brancas saem pelas rachaduras, procurando tornozelos.',
      op: [
        { t: 'Lutar contra as mãos do lago', luta: { inim: [['a_rosto', 4]], ok: 'circulo', fuga: 'fora', titulo: 'Os Rostos do Lago' } },
        { t: 'Correr direto para o centro', teste: { per: 'atletismo', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'frio' }], ok: 'circulo', falha: 'circulo' }
      ]
    },
    circulo: {
      txt: [
        'Perto do buraco, de pé sobre o gelo, há um círculo de gente de mãos dadas, congelada em pé, de olhos fechados. São os dados ao frio do último inverno. Ainda não afundaram. Cobertos de neve, parecem estátuas de sal.',
        'Em volta do círculo, deitados como cães diante de uma porta, dois lobos brancos e vultos sem cor esperam.'
      ],
      op: [
        { t: 'Lutar contra os guardiões do círculo', luta: { inim: [['lobo_inverno', 2], ['espectro', 2]], ok: 'buraco', fuga: 'fora' } },
        { t: 'Dar a volta no círculo sem acordar os lobos', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'buraco', falha: 'circulo_luta' }
      ]
    },
    circulo_luta: {
      txt: 'Um lobo levanta a cabeça. Depois o outro. Os vultos sem cor se erguem do gelo como fumaça.',
      op: [
        { t: 'Lutar', luta: { inim: [['lobo_inverno', 2], ['espectro', 3]], ok: 'buraco', fuga: 'fora' } },
        { t: 'Recuar pela trilha', ir: 'fora' }
      ]
    },
    buraco: {
      txt: 'O buraco no centro tem a largura de uma casa. A água lá embaixo é negra e parada, e não congela. Dela sobe uma névoa fina, devagar, no ritmo de alguém que dorme. Alguma coisa muito grande respira lá embaixo.',
      fx: [{ flag: 'a_inv_covil' }, { missao: 'a_inverno', etapa: 3 }],
      op: [
        { t: 'Chamar o que respira', cena: 'a_inv_hrimvald' },
        { t: 'Recuar até a margem e voltar outro dia', fim: true }
      ]
    },
    fora: {
      txt: 'A margem nunca pareceu tão longe. Quando o grupo pisa na neve firme, ninguém sente os pés.',
      op: [
        { t: 'Acender uma fogueira ali mesmo', fx: [{ descanso: 'curto' }], fim: true },
        { t: 'Voltar a Último Fogo antes da noite', fim: true }
      ]
    }
  }
});

C.cena('a_inv_hrimvald', {
  t: 'O Frio Paciente',
  nos: {
    ini: {
      txt: [
        'A água do buraco se mexe. Sobe dela, sem pressa nenhuma, uma figura alta e magra, de gelo azul por fora e escuridão por dentro, com uma barba de pingentes até a cintura e olhos que são dois buracos de lago. A água escorre dele e congela antes de tocar o chão.',
        'Ele olha para {voces} como um velho olha para a neve caindo: sem surpresa, sem pressa, com uma espécie de carinho cansado.',
        '— Vocês vieram andando — diz. A voz é baixa e faz os dentes doerem. — Ninguém vem andando. Os outros são trazidos.'
      ],
      op: [
        { t: 'Perguntar quem ele é', ir: 'quem' },
        { t: 'Esperar que ele fale primeiro, sem se mexer', teste: { sv: 'con', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '2d8', t: 'frio' }], ok: 'espera_ok', falha: 'espera_mal' },
        { t: 'Atacar', luta: A_LUTA_INVERNO }
      ]
    },
    quem: {
      txt: [
        '— Eu sou o frio que espera. — Ele não pisca. — Eu nunca corri atrás de ninguém. Não preciso. Toda fogueira apaga um dia, toda lenha acaba, todo inverno é mais comprido que o anterior para quem está velho. Eu só espero na porta. Meu nome é Hrimvald.',
        '— Vocês viram os rostos. Eu não trouxe nenhum. A aldeia do fogo me manda os seus pobres e chama isso de lei. O império de ferro me mandava os seus condenados, e depois a sua guarnição, para economizar soldo. Eu recebo. Eu guardo. Eu não esqueço nenhum.',
        '— O menino da névoa e eu somos parecidos: nós dois esperamos. Mas ele chora. Eu não. Chorar esquenta.'
      ],
      op: [
        { t: 'Perguntar se os rostos estão vivos', ir: 'rostos' },
        { t: 'Atacar', luta: A_LUTA_INVERNO },
        { t: 'Esperar que ele diga mais, sem se mexer', teste: { sv: 'con', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '2d8', t: 'frio' }], ok: 'espera_ok', falha: 'espera_mal' }
      ]
    },
    rostos: {
      txt: '— Vivos? — Ele repete a palavra como se fosse engraçada. — Estão esperando. Como eu. Não estão mortos de todo, porque nada morre de todo há muito tempo. Eles esperam alguém vir dizer que podem ir.',
      op: [
        { t: 'Dizer que eles podem ir, e erguer as armas', luta: A_LUTA_INVERNO },
        { t: 'Ir embora pensando nisso', fim: true }
      ]
    },
    espera_ok: {
      txt: '{Voces} fica{m} de pé no gelo, sem tremer, enquanto o frio entra pelos ossos. Hrimvald espera. {Voces} espera{m} também. No fim, é ele quem fala primeiro, e isso, para o Frio Paciente, é uma derrota pequena. — Vocês sabem esperar — diz. — Raro.',
      fx: [{ cond: 'abencoado', em: 'todos' }],
      op: [
        { t: 'Perguntar quem ele é', ir: 'quem' },
        { t: 'Atacar agora', luta: A_LUTA_INVERNO }
      ]
    },
    espera_mal: {
      txt: 'Alguém do grupo cai de joelhos com os lábios azuis e cristais de gelo nos cílios. Hrimvald inclina a cabeça, com pena. — Vocês têm pressa. Todos têm.',
      op: [
        { t: 'Atacar antes que o frio vença', luta: A_LUTA_INVERNO },
        { t: 'Perguntar quem ele é, batendo os dentes', ir: 'quem' }
      ]
    },
    derrota: {
      txt: [
        'Vocês acordam em Último Fogo, deitados tão perto da fogueira comum que as botas chamuscaram. A aldeia trouxe {voces} do lago num trenó e cobrou a lenha gasta para esquentar.',
        'Dois dedos de alguém do grupo estão pretos e não vão voltar a ficar rosados.'
      ],
      fx: [{ dias: 3 }, { ouro: -15 }, { viajar: 'ultimo_fogo' }],
      op: [
        { t: 'Pagar a lenha sem discutir', fim: true },
        { t: 'Olhar para o norte e jurar voltar', fim: true }
      ]
    },
    foge: {
      txt: 'Hrimvald não persegue ninguém. Volta devagar para dentro da água negra. Ele vai estar lá. Ele sempre está.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Correr até a margem sem olhar para baixo', fim: true }
      ]
    },
    vence: {
      txt: [
        'Hrimvald cai de joelhos no gelo, e o gelo racha em estrela em volta dele. A barba de pingentes se parte. Pela primeira vez, ele parece ter pressa: a respiração fica rápida, branca, curta.',
        '— Então é assim — diz, quase curioso. — Então é assim que eles sentem quando a lenha acaba. Decidam. Eu espero.'
      ],
      op: [
        { t: 'Decidir', ir: 'escolha' },
        { t: 'Deixá-lo esperar um pouco, para variar', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Debaixo do gelo, os rostos olham para cima. Todos para o mesmo ponto: para {voces}.',
      op: [
        { t: 'Destruir Hrimvald', ir: 'destroi' },
        { t: 'Um de vocês acolhe o que ele é', fx: [{ aspecto: 'inverno', v: 'acolhido', em: 'escolher' }], ir: 'acolhe' },
        { t: 'Ouvir o acordo que ele oferece', ir: 'acordo' },
        { t: 'Perguntar o que muda no mundo se ele deixar de existir', ir: 'pergunta' }
      ]
    },
    pergunta: {
      txt: '— Se eu acabar, ninguém mais morre de frio. — Ele inclina a cabeça. — E o frio continua. A neve continua. Quem for dado ao frio vai congelar até virar pedra e continuar vivo dentro da pedra, sentindo, para sempre. Estes rostos vão abrir os olhos e nunca mais fechar.',
      op: [
        { t: 'Pensar nisso', ir: 'escolha' },
        { t: 'Dizer que a aldeia vai ter de mudar a lei, então', ir: 'escolha' }
      ]
    },
    acordo: {
      txt: [
        '— Me deixem no meu lago. Eu solto os que estão sob o gelo: eles fecham os olhos e vão, todos, esta noite. E não recebo mais ninguém de Último Fogo. A lei deles vai ter de achar outro jeito de matar.',
        '— Mas a fogueira comum passa a ser minha. Se um dia ela apagar, por um instante que seja, a aldeia inteira vem andando para o lago, de mãos dadas. E um de vocês me promete isso em nome deles.'
      ],
      op: [
        { t: 'Aceitar: um de vocês promete pelo fogo', fx: [{ dom: 'a_marca_inverno', em: 'escolher' }], ir: 'poupa' },
        { t: 'Recusar e voltar à decisão', ir: 'escolha' }
      ]
    },
    destroi: {
      txt: [
        'Hrimvald fecha os olhos de lago e se desfaz em neve fina, que o vento leva para o sul. O buraco no centro do lago congela de uma vez, com um estalo que ecoa até as montanhas. O ar fica menos frio. Só um pouco. Nas bordas, o gelo pinga.',
        'Debaixo do gelo, os rostos piscam. Todos ao mesmo tempo. Estão vivos lá embaixo, e agora não podem mais morrer, e o gelo não vai derreter por inteiro nunca. As mãos espalmadas começam a bater, devagar, contra o teto branco.',
        'Onde ele estava, ficou um manto de lã grossa, seco e morno, de quem não precisa mais dele.'
      ],
      fx: [{ aspecto: 'inverno', v: 'destruido' }, { missao: 'a_inverno', fim: 'concluida' }, { xp: 900 }, { item: 'manto_degelo' }],
      op: [
        { t: 'Quebrar o gelo para tirar um dos rostos', fx: [{ dano: '2d6', t: 'frio', em: 'escolher' }], fim: true },
        { t: 'Ir embora sem olhar para baixo', fim: true },
        { t: 'Ajoelhar no gelo e pedir perdão aos rostos', fim: true }
      ]
    },
    acolhe: {
      txt: [
        'Hrimvald estende a mão de gelo, e {ator} a segura. O frio entra pelos dedos, sobe pelo braço, chega ao peito e se deita lá dentro, quieto, paciente, como um cão velho na frente de uma lareira. {ator} para de tremer. Nunca mais vai tremer.',
        'Debaixo do gelo, os rostos fecham os olhos, um por um, como velas apagando numa igreja. O lago fica branco e liso, sem ninguém.',
        'Onde ele estava, ficou um manto de lã grossa, seco e morno.'
      ],
      fx: [{ missao: 'a_inverno', fim: 'concluida' }, { xp: 900 }, { item: 'manto_degelo' }],
      op: [
        { t: 'Perguntar a {ator} se está com frio', fim: true },
        { t: 'Voltar a Último Fogo com a notícia', fim: true },
        { t: 'Atravessar o lago vazio em silêncio', fim: true }
      ]
    },
    poupa: {
      txt: [
        '{ator} promete. A promessa sai em fumaça branca da boca e congela no ar, e Hrimvald a pega com dois dedos e a guarda no peito, como quem guarda uma moeda.',
        'Naquela noite, os rostos fecham os olhos e afundam devagar no escuro, como folhas. De manhã, o lago está vazio. Hrimvald voltou para o fundo do buraco. Lá ao sul, a fogueira de Último Fogo precisa queimar para sempre.',
        'Na borda do buraco ficou um manto de lã grossa, seco e morno.'
      ],
      fx: [{ aspecto: 'inverno', v: 'poupado' }, { missao: 'a_inverno', fim: 'concluida' }, { xp: 900 }, { item: 'manto_degelo' }],
      op: [
        { t: 'Correr para avisar Último Fogo', fim: true },
        { t: 'Ficar até o último rosto afundar', fx: [{ dano: '1d6', t: 'frio', em: 'todos' }], fim: true }
      ]
    }
  }
});

C.cena('a_inv_eco', {
  t: 'Último Fogo, Depois do Lago',
  nos: {
    ini: {
      txt: 'Último Fogo continua encolhida em volta da fogueira comum. Mas a aldeia olha o norte de outro jeito.',
      fx: [{ flag: 'a_inv_eco' }],
      extra: [
        { se: { aspecto: 'inverno', v: 'destruido' }, txt: 'A neve derrete nas bordas dos telhados, e ninguém mais morre de frio. Os que a aldeia ainda dá ao frio, por costume, não morrem: ficam de pé na neve a meia légua daqui, duros, azuis e vivos, olhando para as casas. A aldeia não olha de volta.' },
        { se: { aspecto: 'inverno', v: 'acolhido' }, txt: 'A fogueira comum se inclina para longe de quem carrega o Frio, e as chamas ficam azuis quando essa pessoa chega perto. As crianças são mandadas para dentro. Ninguém mais anda para o lago: o lago está vazio.' },
        { se: { aspecto: 'inverno', v: 'poupado' }, txt: 'A fogueira comum queima mais alto que nunca. Há três vigias em vez de um, dia e noite, e ninguém dorme direito. Quem deixa o fogo de casa apagar não é mais dado ao frio: é açoitado. Todos sabem o que acontece se o fogo comum apagar.' },
        { se: { flag: 'a_inv_einar_dado' }, txt: 'A casa dos Skarde está vazia, e as três lareiras, apagadas.' },
        { se: { flag: 'a_inv_lei' }, txt: 'Na porta da casa do Conselho, alguém pregou uma tábua: "Fogo que apaga dorme no vizinho."' }
      ],
      op: [
        { t: 'Visitar Ylva', ir: 'ylva' },
        { t: 'Ficar uma noite de vigia na fogueira comum', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    ylva: {
      txt: 'A lareira da casa de Ylva está acesa, como sempre.',
      extra: [
        { se: { aspecto: 'inverno', v: 'destruido' }, txt: 'Ela foi ao lago e viu o rosto da família piscando. Não conseguiu ir embora por três dias. Agora leva sopa até a margem, todo dia, e despeja no gelo, devagar.' },
        { se: { aspecto: 'inverno', v: 'acolhido' }, txt: 'Ela soube que os rostos fecharam os olhos. Desvirou as quatro tigelas da mesa e, pela primeira vez em um ano, deixou a lareira apagar sozinha, por vontade própria, para ver se alguém vinha buscá-la. Ninguém veio.' },
        { se: { aspecto: 'inverno', v: 'poupado' }, txt: 'Ela vigia a fogueira comum agora, todas as noites, porque ninguém tem mais medo de deixá-la apagar do que ela.' }
      ],
      op: [
        { t: 'Sentar um pouco com ela perto do fogo', fim: true },
        { t: 'Deixar lenha na porta dela antes de partir', fx: [{ ouro: -1 }], fim: true }
      ]
    }
  }
});
