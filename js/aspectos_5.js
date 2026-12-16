/* Crônicas de Vaelmor — os Aspectos da Morte, parte 5: Maré (Marés Cinzentas e Brumafunda). Prefixo a_.
   Ondessa é a dona de tudo o que se perde no mar. O Tributo das Marés pertence a outro arquivo e só é citado de passagem. */
'use strict';
C.arquivo('aspectos');

/* ======================================================================
   MARÉ — Ondessa, a que Não Devolve
   ====================================================================== */
C.pnj('a_graca', { n: 'Dona Graça Amarra', desc: 'Viúva do Porto dos Ossos. O marido afundou com o "Andorinha" numa noite de luzes falsas. Ela quer o corpo para enterrar direito.' });
C.pnj('a_joaquim', { n: 'Joaquim Sal-Grosso', desc: 'Chefe dos Lanternas, o bando que acende luzes falsas nas pedras da costa. Usa no dedo o anel de um afogado.' });
C.pnj('a_odete', { n: 'Velha Odete Remo', desc: 'Antiga mergulhadora da Ilha do Farol. Joga uma coisa no mar por dia, para não esquecer o caminho.' });

C.monstro('a_guardado', { n: 'Coisa Guardada', tipo: 'morto-vivo', nd: '2', ca: 13, pv: 42, m: [3, 1, 2, -2, 0, -2], res: ['fogo'], imu: ['ven'], cimu: ['envenenado'],
  ac: [{ n: 'Agarrar e Puxar', a: 5, d: '2d6+3', t: 'cont', c: ['afogando', 1, 'for', 13] }], ouro: '2d8',
  desc: 'Um afogado que a gruta guardou por tanto tempo que ele esqueceu que era gente. Agora guarda os outros.' });

C.efeito('a_marca_mare', { n: 'Coisa Deixada na Gruta', d: 'Você deixou com Ondessa a coisa que mais amava. Quando chega perto do mar, ouve essa coisa chamando o seu nome.' });

C.missao('a_mare', {
  n: 'A Guardadora da Gruta', tipo: 'aspecto', reg: 'mares_cinzentas', nv: 8, grupo: 'qualquer',
  desc: 'No Porto dos Ossos, luzes falsas jogam navios nas pedras. O que o mar leva vai para uma gruta de onde nada volta, e os velhos dizem que a dona da gruta conversa.',
  etapas: [
    'Descobrir quem acende as luzes falsas na costa do Porto dos Ossos.',
    'Procurar na Ilha do Farol quem sabe o caminho do que se perde no mar.',
    'Entrar na Gruta da que Não Devolve.',
    'Decidir o que fazer com a Guardadora.'
  ]
});

C.rumor({ reg: ['brumafunda', 'mares_cinzentas'], txt: 'Nas noites de tempestade, alguém acende lanternas verdes nas pedras ao norte do Porto dos Ossos. Os navios pensam que é o porto. Na manhã seguinte, Joaquim Sal-Grosso tem carga nova para vender.', missao: 'a_mare', se: { aspecto: 'mare', v: 'vivo' } });
C.rumor({ reg: ['brumafunda', 'mares_cinzentas'], txt: 'Os pescadores dizem que tudo o que o mar leva vai parar numa gruta ao sul do Palácio Afogado: anéis, barcos, cartas, filhos. A dona da gruta não devolve nada. Chamam-na de a Guardadora.', se: { aspecto: 'mare', v: 'vivo' } });
C.rumor({ reg: ['brumafunda', 'mares_cinzentas'], txt: 'O mar devolve tudo agora. Toda manhã a maré traz anéis, remos, cartas lacradas, barcos inteiros, e afogados de cem anos, que saem da água andando e batem nas portas de quem já não lembra deles. Ninguém mais morre afogado.', se: { aspecto: 'mare', v: 'destruido' } });
C.rumor({ reg: ['brumafunda', 'mares_cinzentas'], txt: 'O mar fica calmo onde passa uma certa pessoa. Dizem que as coisas perdidas a seguem pela praia, rolando na espuma, como cães.', se: { aspecto: 'mare', v: 'acolhido' } });
C.rumor({ reg: ['brumafunda', 'mares_cinzentas'], txt: 'Nenhum navio bate mais nas pedras do norte do Porto dos Ossos. Os Lanternas que acenderam luz na última tempestade sumiram no mar, com lanterna e tudo.', se: { aspecto: 'mare', v: 'poupado' } });

C.acao('porto_ossos', { t: 'Falar com a viúva que olha as pedras da costa', cena: 'a_mar_porto', missao: 'a_mare', se: [{ semFlag: 'a_mar_porto' }, { aspecto: 'mare', v: 'vivo' }], ico: 'fala' });
C.acao('ilha_farol', { t: 'Procurar a velha que joga coisas no mar', cena: 'a_mar_farol', missao: 'a_mare', se: [{ missao: 'a_mare' }, { semFlag: 'a_mar_farol' }, { aspecto: 'mare', v: 'vivo' }], ico: 'fala' });
C.acao('gruta_ondessa', { t: 'Entrar na gruta onde a maré entra e não sai', cena: 'a_mar_gruta', missao: 'a_mare', se: [{ semFlag: 'a_mar_covil' }, { aspecto: 'mare', v: 'vivo' }], ico: 'caveira' });
C.acao('gruta_ondessa', { t: 'Voltar à lagoa do fundo da gruta', cena: 'a_mar_ondessa', missao: 'a_mare', se: [{ flag: 'a_mar_covil' }, { aspecto: 'mare', v: 'vivo' }], ico: 'luta' });
C.chegada('porto_ossos', { cena: 'a_mar_eco', se: [{ aspecto: 'mare' }, { semFlag: 'a_mar_eco' }], uma: true });

const A_LUTA_MARE = { inim: [['asp_mare', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'A Guardadora' };

C.cena('a_mar_porto', {
  t: 'As Luzes Falsas',
  nos: {
    ini: {
      txt: [
        'No Porto dos Ossos, o cais é sustentado por pilares de osso de baleia, e também por ossos menores, que ninguém comenta. Na ponta do cais, uma mulher de xale preto olha as pedras da costa, ao norte, como faz todas as tardes.',
        '— Graça Amarra — diz ela. — Meu marido era mestre do "Andorinha". Faz dois anos, numa noite de tempestade, ele viu as luzes do porto e virou o leme para elas. As luzes estavam nas pedras. O "Andorinha" abriu ao meio. Nunca acharam o corpo.',
        'Ela aponta o queixo para a taverna do cais. — Mas o anel dele eu vi. No dedo de Joaquim Sal-Grosso.'
      ],
      fx: [{ missao: 'a_mare', etapa: 0 }],
      op: [
        { t: 'Ir ver o anel de Joaquim', ir: 'joaquim' },
        { t: 'Perguntar quem acende as luzes', fx: [{ flag: 'a_mar_luzes' }], ir: 'luzes' },
        { t: 'Perguntar para onde vai o que o mar leva', fx: [{ flag: 'a_mar_graca' }], ir: 'gruta_q' }
      ]
    },
    luzes: {
      txt: '— Os Lanternas. O bando do Joaquim. Nas noites de tempestade sobem nas pedras com lanternas de vidro verde, iguais às do porto. O navio vem, bate, abre. O que boia é deles. O que afunda... — Ela dá de ombros. — O que afunda é da Guardadora.',
      op: [
        { t: 'Perguntar quem é a Guardadora', fx: [{ flag: 'a_mar_graca' }], ir: 'gruta_q' },
        { t: 'Prometer acabar com as lanternas', ir: 'hub' }
      ]
    },
    gruta_q: {
      txt: [
        '— A dona da gruta. A Gruta da que Não Devolve, ao sul do Palácio Afogado. Tudo o que o mar leva vai parar lá. Os velhos da Ilha do Farol sabem o caminho. A velha Odete Remo joga uma coisa no mar todo dia, para não esquecer.',
        'Graça olha para longe. — Eu queria o corpo dele. Só isso. Para enterrar de bruços, com pregos, do jeito certo.'
      ],
      fx: [{ descobre: 'ilha_farol' }],
      op: [
        { t: 'Prometer pedir o corpo à Guardadora', fx: [{ rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Dizer a ela que o mar não devolve ninguém', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'O vento muda. Os pescadores olham para o norte e recolhem as redes mais cedo: vem tempestade.',
      op: [
        { t: 'Ir ver o anel de Joaquim Sal-Grosso', se: { semFlag: 'a_mar_anel' }, ir: 'joaquim' },
        { t: 'Perguntar quem acende as luzes', se: { semFlag: 'a_mar_luzes' }, fx: [{ flag: 'a_mar_luzes' }], ir: 'luzes' },
        { t: 'Perguntar para onde vai o que o mar leva', se: { semFlag: 'a_mar_graca' }, fx: [{ flag: 'a_mar_graca' }], ir: 'gruta_q' },
        { t: 'Esperar a tempestade nas pedras do norte', se: [{ flag: 'a_mar_luzes' }, { semFlag: 'a_mar_noite' }], fx: [{ flag: 'a_mar_noite' }], ir: 'pedras' },
        { t: 'Partir para a Ilha do Farol', se: { ou: [{ flag: 'a_mar_graca' }, { flag: 'a_mar_rota' }] }, fx: [{ flag: 'a_mar_porto' }, { missao: 'a_mare', etapa: 1 }], fim: true },
        { t: 'Pagar uma rodada aos pescadores do cais e ouvir', fx: [{ ouro: -1 }], ir: 'pescadores' },
        { t: 'Ir embora do cais', fim: true }
      ]
    },
    pescadores: {
      txt: [
        'Os pescadores bebem a rodada e falam baixo, como se o mar escutasse. Ninguém gosta dos Lanternas, mas todo mundo já comprou alguma coisa deles. — O que afunda vai para a gruta — diz um velho de mãos tortas. — Ao sul do Palácio Afogado. A velha Odete, da Ilha do Farol, sabe o caminho. Ela é a única que voltou de lá.',
        'Outro cospe no chão. — E voltou sem a coisa que foi buscar.'
      ],
      fx: [{ flag: 'a_mar_rota' }, { descobre: 'ilha_farol' }],
      op: [
        { t: 'Agradecer e voltar ao cais', ir: 'hub' },
        { t: 'Perguntar o que a velha foi buscar', ir: 'hub' }
      ]
    },
    joaquim: {
      txt: [
        'Joaquim Sal-Grosso bebe no Gancho e a Costela com seis homens de cicatriz. É grande, ruivo, simpático, e paga a rodada para quem chega. No dedo mínimo, um anel de prata com uma andorinha gravada.',
        '— Achei na praia — diz ele, rindo, antes que alguém pergunte. — O mar dá, compadre. O mar dá para quem está acordado.'
      ],
      op: [
        { t: 'Exigir o anel de volta para a viúva', teste: { per: 'intimidacao', cd: 15 }, ok: 'anel', falha: 'briga' },
        { t: 'Oferecer comprar o anel', se: { ouro: 30 }, fx: [{ ouro: -30 }], ir: 'anel' },
        { t: 'Perguntar se ele precisa de gente para as noites de tempestade', teste: { per: 'enganacao', cd: 14 }, ok: 'infiltrado', falha: 'briga' },
        { t: 'Sair da taverna', ir: 'hub' }
      ]
    },
    anel: {
      txt: 'Joaquim tira o anel do dedo devagar e joga na mesa, entre as canecas. — Fica. Tem mais de onde veio. — Os homens dele riem. O anel é leve, gasto, e ainda tem um fio de alga preso por dentro.',
      fx: [{ flag: 'a_mar_anel' }],
      op: [
        { t: 'Levar o anel para Graça Amarra', fx: [{ rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Guardar o anel por enquanto', ir: 'hub' }
      ]
    },
    briga: {
      txt: 'Joaquim para de rir. Os seis homens de cicatriz levantam ao mesmo tempo, e as facas de limpar peixe saem das botas.',
      op: [
        { t: 'Lutar no Gancho e a Costela', luta: { inim: [['bandido', 5], ['capitao_bandido', 1]], ok: 'anel', fuga: 'fora', titulo: 'Os Lanternas' } },
        { t: 'Sair de costas da taverna', ir: 'hub' }
      ]
    },
    infiltrado: {
      txt: [
        'Joaquim gosta de gente disposta. Na noite seguinte, sob a chuva, {voces} sobe{m} com os Lanternas nas pedras do norte, cada um com uma lanterna de vidro verde. Lá longe, no escuro, as luzes de um navio mercante procuram o porto.',
        'O navio vê as lanternas e vira o leme. Vem direto para as pedras. Joaquim ri. — Agora é só esperar.'
      ],
      op: [
        { t: 'Esperar com eles e pegar a parte do saque', fx: [{ ouro: 120 }, { trevas: 2, em: 'todos' }, { flag: 'a_mar_naufragio' }], ir: 'naufragio' },
        { t: 'Apagar as lanternas e atacar os Lanternas', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'salvo', fuga: 'fora', titulo: 'Os Lanternas' } },
        { t: 'Balançar a lanterna em sinal de perigo, como os marujos fazem', teste: { per: 'atletismo', cd: 14 }, ok: 'salvo_luta', falha: 'naufragio' }
      ]
    },
    pedras: {
      txt: [
        'A tempestade chega de noite. Nas pedras do norte, vultos de capa acendem lanternas de vidro verde, uma depois da outra, iguais às do porto. Lá longe, no escuro, um navio procura abrigo.',
        'Joaquim Sal-Grosso está entre eles, rindo, com a chuva escorrendo pela barba ruiva.'
      ],
      op: [
        { t: 'Atacar os Lanternas antes que o navio chegue', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'salvo', fuga: 'fora', titulo: 'Os Lanternas' } },
        { t: 'Correr pelas pedras apagando as lanternas', teste: { per: 'acrobacia', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'cont' }], ok: 'salvo_luta', falha: 'naufragio' }
      ]
    },
    salvo_luta: {
      txt: 'As luzes verdes se apagam uma a uma. Lá longe, o navio hesita, vira e se afasta para o mar aberto. Joaquim percebe e vem, de faca na mão, com o bando atrás.',
      op: [
        { t: 'Enfrentar Joaquim e os Lanternas', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'salvo', fuga: 'fora', titulo: 'Os Lanternas' } },
        { t: 'Fugir pelas pedras, contente com o navio salvo', fx: [{ rep: 'povo', v: 1 }], ir: 'fora' }
      ]
    },
    salvo: {
      txt: [
        'Os Lanternas ficam nas pedras, quebrados, e as lanternas verdes rolam para o mar. Joaquim Sal-Grosso tem a perna dobrada para o lado errado e cospe sangue entre os dentes. No dedo dele ainda está o anel da andorinha.',
        '— Ela vai cobrar — diz ele, rindo, com a boca vermelha. — A Guardadora cobra de quem tira dela.'
      ],
      fx: [{ flag: 'a_mar_anel' }, { flag: 'a_mar_lanternas' }, { rep: 'povo', v: 2 }],
      op: [
        { t: 'Arrancar o anel do dedo dele e deixá-lo nas pedras', ir: 'hub' },
        { t: 'Levar Joaquim amarrado para o cais', fx: [{ rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Empurrar Joaquim para o mar, para a Guardadora', fx: [{ trevas: 1, em: 'escolher' }], ir: 'hub' }
      ]
    },
    naufragio: {
      txt: [
        'O navio bate nas pedras com um estalo de osso quebrando, e o mar entra pelo casco aberto. Os gritos duram pouco. A chuva cobre o resto.',
        'De manhã, os Lanternas recolhem na praia tudo o que boiou: barris, fardos, uma caixa de música. Do que afundou, nada volta. Nem os marinheiros.'
      ],
      op: [
        { t: 'Contar a parte do saque sem olhar para o mar', ir: 'hub' },
        { t: 'Procurar sobreviventes na praia, tarde demais', ir: 'hub' }
      ]
    },
    fora: {
      txt: 'A chuva apaga as pegadas no cais. Na taverna, alguém já está contando a história do jeito errado.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Ir direto para a Ilha do Farol', se: { ou: [{ flag: 'a_mar_graca' }, { flag: 'a_mar_rota' }] }, fx: [{ flag: 'a_mar_porto' }, { missao: 'a_mare', etapa: 1 }], fim: true },
        { t: 'Beber alguma coisa forte antes de decidir', fim: true }
      ]
    }
  }
});

C.cena('a_mar_farol', {
  t: 'A Velha que Joga Coisas no Mar',
  nos: {
    ini: {
      txt: [
        'Na praia da Ilha do Farol, atrás das pedras furadas, uma velha de pernas tortas joga coisas no mar: uma colher, um botão, um pente. Uma por dia. Ela se chama Odete Remo e mergulhou atrás de pérolas a vida inteira, até os ouvidos sangrarem.',
        '— Para não esquecer o caminho — diz, sem que ninguém pergunte. — Tudo o que cai no mar vai para o mesmo lugar. Se você segue uma coisa que ama, chega lá. Se segue uma coisa qualquer, chega a lugar nenhum.'
      ],
      fx: [{ missao: 'a_mare', etapa: 1 }],
      op: [
        { t: 'Perguntar como se chega à gruta', ir: 'caminho' },
        { t: 'Perguntar o que ela já perdeu', ir: 'perdeu' },
        { t: 'Deixar a velha em paz', fim: true }
      ]
    },
    perdeu: {
      txt: '— Um marido, dois barcos e a vista do olho esquerdo. — Ela ri sem dentes. — E uma coisa que eu não digo. A Guardadora tem. Eu fui lá uma vez pedir de volta, quando era moça. Ela nem me olhou.',
      op: [
        { t: 'Prometer pedir por ela também', fx: [{ flag: 'a_mar_odete' }], ir: 'caminho' },
        { t: 'Perguntar como se chega à gruta', ir: 'caminho' }
      ]
    },
    caminho: {
      txt: [
        '— Joguem no mar uma coisa que vocês amam. De verdade. Não uma moeda. Depois sigam de barco para onde ela for. A corrente leva para o sul, além do Palácio Afogado, até uma gruta de pedra negra onde o mar entra e não sai. Lá ela mora. A que Não Devolve.',
        '— E não se enganem: o que vocês jogarem, ela não devolve. Ela nunca devolve.'
      ],
      op: [
        { t: 'Um de vocês joga no mar uma coisa que ama de verdade', fx: [{ flag: 'a_mar_oferta', em: 'escolher' }], ir: 'oferta' },
        { t: 'Jogar no mar o anel da andorinha', se: { flag: 'a_mar_anel' }, fx: [{ flag: 'a_mar_anel_jogado' }], ir: 'anel_jogado' },
        { t: 'Pagar um pescador para achar a corrente sem jogar nada', fx: [{ ouro: -10 }], teste: { per: 'sobrevivencia', cd: 16, quem: 'melhor' }, ok: 'corrente', falha: 'perdidos' }
      ]
    },
    oferta: {
      txt: '{ator} tira o que tem de mais seu, uma coisa pequena e sem preço, e joga na água cinzenta. Afunda depressa. Então, por baixo da superfície, um brilho começa a se mover para o sul, contra o vento.',
      fx: [{ descobre: 'gruta_ondessa' }, { flag: 'a_mar_farol' }, { missao: 'a_mare', etapa: 2 }],
      op: [
        { t: 'Seguir o brilho para o sul', fim: true },
        { t: 'Ficar olhando a água até o brilho sumir', fim: true }
      ]
    },
    anel_jogado: {
      txt: 'O anel da andorinha afunda girando, e a prata acende lá embaixo como uma lanterna. Vai para o sul, direto, sem hesitar. — Esse vai para o dono — diz Odete. — E o dono está com ela.',
      fx: [{ descobre: 'gruta_ondessa' }, { flag: 'a_mar_farol' }, { missao: 'a_mare', etapa: 2 }],
      op: [
        { t: 'Seguir o anel para o sul', fim: true },
        { t: 'Pedir desculpas a Graça em pensamento', fim: true }
      ]
    },
    corrente: {
      txt: 'O pescador conhece as correntes de ouvido. Depois de um dia inteiro no mar cinzento, ele aponta: lá, ao sul do Palácio Afogado, uma boca negra na pedra, onde a água entra e não volta. Ele se recusa a chegar mais perto.',
      fx: [{ descobre: 'gruta_ondessa' }, { flag: 'a_mar_farol' }, { missao: 'a_mare', etapa: 2 }, { dias: 1 }],
      op: [
        { t: 'Pagar o pescador e marcar o lugar', fim: true },
        { t: 'Perguntar ao pescador o que ele perdeu ali', fim: true }
      ]
    },
    perdidos: {
      txt: 'Dois dias de mar à toa, de corrente em corrente, sem achar nada além de água cinzenta e uma mão pálida que aparece e some na espuma. O pescador cobra os dois dias.',
      fx: [{ dias: 2 }, { ouro: -10 }],
      op: [
        { t: 'Voltar e jogar no mar uma coisa que amam', ir: 'caminho' },
        { t: 'Desistir por enquanto', fim: true }
      ]
    }
  }
});

C.cena('a_mar_gruta', {
  t: 'A Gruta da que Não Devolve',
  nos: {
    ini: {
      txt: [
        'A gruta é uma boca na pedra negra, ao nível da água. A maré entra, e entra, e não sai: o mar dentro dela é mais alto que o de fora, parado, cheio de coisas boiando. Garrafas. Remos. Chapéus. Uma cadeira. Uma porta de casa, com a aldraba ainda presa.',
        'Lá dentro, a luz é verde e vem da própria água.'
      ],
      op: [
        { t: 'Entrar de barco entre as coisas que boiam', teste: { per: 'percepcao', cd: 15, quem: 'melhor' }, ok: 'barcos', falha: 'boiando' },
        { t: 'Entrar a nado, pela borda de pedra', teste: { sv: 'for', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'cont' }], ok: 'barcos', falha: 'barcos' },
        { t: 'Voltar para o mar aberto', fim: true }
      ]
    },
    boiando: {
      txt: 'As coisas que boiam não são todas coisas. Mãos inchadas agarram a borda do barco e puxam para baixo.',
      op: [
        { t: 'Lutar com o barco balançando', luta: { inim: [['afogado', 3]], ok: 'barcos', fuga: 'fora' } },
        { t: 'Remar para fora da gruta', ir: 'fora' }
      ]
    },
    barcos: {
      txt: [
        'O primeiro salão é um cemitério de barcos. Centenas, empilhados uns sobre os outros até o teto: botes de pescador, galeras de guerra com o selo de Ferro, barcaças pretas de fuligem, navios mercantes com o nome pintado no casco. Todos guardados. Nenhum apodreceu.',
        'Nos conveses, de pé, as tripulações: afogados inchados, de olhos brancos, segurando os cabos como se o mar ainda balançasse. Viram a cabeça para {voces}, todos juntos.'
      ],
      extra: [
        { se: { flag: 'a_mar_graca' }, txt: 'Num dos barcos, com o casco aberto ao meio, está escrito "Andorinha".' },
        { se: { flag: 'a_cin_carta' }, txt: 'As barcaças pretas de fuligem têm o desenho de um vidreiro na proa. Vieram de um rio fechado por correntes, há trezentos anos.' }
      ],
      fx: [{ missao: 'a_mare', etapa: 2 }],
      op: [
        { t: 'Lutar contra as tripulações', luta: { inim: [['a_guardado', 2], ['afogado', 2]], ok: 'prateleiras', fuga: 'fora' } },
        { t: 'Passar remando devagar, sem encarar ninguém', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'prateleiras', falha: 'barcos_luta' },
        { t: '[Marujo das Marés] Pedir licença aos mestres dos conveses, como se faz no mar', se: { antecedente: 'marujo' }, ir: 'prateleiras' },
        { t: 'Subir no convés do "Andorinha"', se: { flag: 'a_mar_graca' }, ir: 'andorinha' }
      ]
    },
    barcos_luta: {
      txt: 'Um remo bate num casco. O som ecoa no salão inteiro, e as tripulações descem dos conveses, devagar, sem pressa, porque ali não existe pressa.',
      op: [
        { t: 'Lutar', luta: { inim: [['a_guardado', 3], ['afogado', 2]], ok: 'prateleiras', fuga: 'fora' } },
        { t: 'Recuar para a boca da gruta', ir: 'fora' }
      ]
    },
    andorinha: {
      txt: 'No convés do "Andorinha", ao leme, está um homem grande de barba ruiva desbotada, inchado, com a mão esquerda sem nada no dedo mínimo, onde ficava um anel. Ele não olha para {voces}. Olha para a frente, para o porto que nunca chegou.',
      fx: [{ flag: 'a_mar_marido' }],
      op: [
        { t: 'Chamá-lo pelo nome da mulher dele', ir: 'prateleiras' },
        { t: 'Deixá-lo ao leme', ir: 'prateleiras' }
      ]
    },
    prateleiras: {
      txt: [
        'O segundo salão é uma estante escavada na pedra, do chão ao teto, com tudo o que o mar já levou de pequeno: anéis, dentes de ouro, cartas lacradas ainda secas, brinquedos, chaves de casas que já não existem. Tudo arrumado, limpo, etiquetado com algas.',
        'Entre as prateleiras voam harpias de olhos de peixe, que guardam as coisas como gralhas guardam brilhos.'
      ],
      op: [
        { t: 'Enfrentar as harpias', luta: { inim: [['harpia', 3]], ok: 'lagoa', fuga: 'fora' } },
        { t: 'Encher os bolsos com o ouro da estante', fx: [{ ouro: 80 }], luta: { inim: [['harpia', 4]], ok: 'lagoa', fuga: 'fora' } },
        { t: 'Passar de cabeça baixa, sem tocar em nada', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'lagoa', falha: 'harpias' }
      ]
    },
    harpias: {
      txt: 'Uma harpia pousa na frente de {lider} e canta. A canção é a voz de alguém que se afogou e chama por socorro, e é impossível não parar para ouvir.',
      op: [
        { t: 'Lutar contra o canto', luta: { inim: [['harpia', 3]], ok: 'lagoa', fuga: 'fora' } },
        { t: 'Tapar os ouvidos e correr', fx: [{ dano: '2d6', t: 'psi', em: 'todos' }], ir: 'lagoa' }
      ]
    },
    lagoa: {
      txt: [
        'No fundo da gruta, a água forma uma lagoa redonda, verde, iluminada por baixo. Em volta dela, na pedra, sentadas em fila, estão as coisas que mais doem: berços vazios, sapatinhos, xales de mulher. Ninguém precisa dizer de quem são.',
        'No meio da lagoa, só com os ombros para fora, alguém está sentado de costas, penteando um cabelo comprido que se espalha pela água como alga.'
      ],
      fx: [{ flag: 'a_mar_covil' }, { missao: 'a_mare', etapa: 3 }],
      op: [
        { t: 'Chamar a mulher da lagoa', cena: 'a_mar_ondessa' },
        { t: 'Recuar e voltar outro dia', fim: true }
      ]
    },
    fora: {
      txt: 'Lá fora, o mar aberto parece pequeno e manso depois da gruta.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Contar quem está faltando no barco antes de remar', fim: true }
      ]
    }
  }
});

C.cena('a_mar_ondessa', {
  t: 'Ondessa, a que Não Devolve',
  nos: {
    ini: {
      txt: [
        'Ela se vira. É uma mulher enorme, de pele cinza-pérola, com o cabelo cheio de coisas presas: anzóis, conchas, um brinco, um dente. Os olhos são dois redemoinhos lentos. A boca, quando sorri, tem a cor de dentro de uma concha.',
        '— Visitas — diz, com uma voz de maré baixa. — Vieram trazer ou vieram pedir? Todo mundo que chega aqui veio pedir. Eu digo sempre a mesma coisa.'
      ],
      op: [
        { t: 'Perguntar quem ela é', ir: 'quem' },
        { t: 'Pedir de volta o marido de Graça Amarra', se: { flag: 'a_mar_graca' }, ir: 'pedir' },
        { t: 'Atacar', luta: A_LUTA_MARE }
      ]
    },
    quem: {
      txt: [
        '— Eu sou o fim de quem o mar leva. Tudo o que cai na água é meu: o anel que escorrega do dedo, o barco que abre nas pedras, o pescador que bebeu demais, a carta jogada da amurada. Eu guardo. Guardo melhor do que vocês guardavam. Meu nome é Ondessa.',
        '— Vocês viram os barcos. Eu não acendi aquelas luzes verdes. Os homens do porto acenderam, venderam o que boiou e me deixaram o que afundou. Quem fechou um rio inteiro com correntes, há trezentos anos, me mandou os barcos de uma cidade. Eu nunca puxei ninguém. Eu só recebo o que vocês jogam.',
        '— Por que eu não devolvo? — Os olhos giram, devagar. — Porque ninguém nunca me devolveu nada. Nem a mim, nem aos meus irmãos. Tudo o que já foi nosso, alguém tomou. Agora eu guardo.'
      ],
      op: [
        { t: 'Pedir de volta o marido de Graça Amarra', se: { flag: 'a_mar_graca' }, ir: 'pedir' },
        { t: 'Oferecer uma troca', ir: 'troca' },
        { t: 'Atacar', luta: A_LUTA_MARE }
      ]
    },
    pedir: {
      txt: '— Não. — Ela sorri, e volta a pentear o cabelo. — Eu nunca devolvo.',
      op: [
        { t: 'Oferecer uma troca', ir: 'troca' },
        { t: 'Tirar dela à força', luta: A_LUTA_MARE }
      ]
    },
    troca: {
      txt: '— Troca? — Ela para de pentear. Pela primeira vez, parece interessada. — Ninguém me oferece troca. Todos só pedem. Primeiro me mostrem que conseguem tirar alguma coisa de mim. Ninguém nunca conseguiu. Depois a gente conversa.',
      op: [
        { t: 'Mostrar, então', luta: A_LUTA_MARE },
        { t: 'Recuar e pensar no que teriam para oferecer', fim: true }
      ]
    },
    derrota: {
      txt: [
        'Vocês acordam numa praia de pedras pretas perto do Porto dos Ossos, com a boca cheia de areia e os bolsos vazios. A maré trouxe {voces} de volta. Só {voces}.',
        'O resto, ela guardou.'
      ],
      fx: [{ dias: 2 }, { ouro: -60 }, { viajar: 'porto_ossos' }],
      op: [
        { t: 'Cuspir a areia e levantar', fim: true },
        { t: 'Ficar deitado olhando o mar, com raiva', fim: true }
      ]
    },
    foge: {
      txt: 'A água da gruta empurra {voces} para fora, sem violência, como quem varre uma visita para a porta. Lá dentro, Ondessa volta a pentear o cabelo.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Contar as coisas que ficaram para trás', fim: true }
      ]
    },
    vence: {
      txt: [
        'Ondessa afunda até o queixo e fica ali, olhando, com os redemoinhos dos olhos girando mais devagar. A água da lagoa baixa um palmo, e depois outro: pela primeira vez, o mar está saindo da gruta.',
        '— Vocês tiraram uma coisa de mim — diz ela, espantada. — Ninguém nunca tirou. Decidam o que querem levar.'
      ],
      op: [
        { t: 'Decidir', ir: 'escolha' },
        { t: 'Esperar a água parar de baixar', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Em volta da lagoa, os berços vazios e os sapatinhos esperam em fila, como sempre esperaram.',
      op: [
        { t: 'Destruir Ondessa', ir: 'destroi' },
        { t: 'Um de vocês acolhe o que ela é', fx: [{ aspecto: 'mare', v: 'acolhido', em: 'escolher' }], ir: 'acolhe' },
        { t: 'Ouvir a troca que ela oferece', ir: 'acordo' },
        { t: 'Perguntar o que muda no mundo se ela deixar de existir', ir: 'pergunta' }
      ]
    },
    pergunta: {
      txt: '— Se eu acabar, ninguém mais morre afogado. E o mar não vai guardar mais nada. Vai devolver. Tudo. Cada anel, cada remo, cada afogado de mil anos, nas praias, toda manhã, andando para casas que não existem mais, batendo na porta de quem não lembra deles. Vocês acham que querem tudo de volta. Ninguém quer tudo de volta.',
      op: [
        { t: 'Pensar nisso', ir: 'escolha' },
        { t: 'Dizer que algumas pessoas querem', ir: 'escolha' }
      ]
    },
    acordo: {
      txt: [
        '— Me deixem a minha gruta. Eu devolvo uma coisa. Uma só. E os barcos do Porto dos Ossos não afundam mais por luz falsa: quem acender lanterna verde nas pedras, eu levo, com lanterna e tudo.',
        '— Mas o que eu devolvo precisa ser trocado. Um de vocês deixa aqui, comigo, a coisa que mais ama. Eu guardo. Eu guardo muito bem.'
      ],
      extra: [
        { se: { flag: 'a_mar_graca' }, txt: '— O homem do leme, por exemplo. Aquele que a viúva quer enterrar.' },
        { se: [{ semFlag: 'a_mar_graca' }, { flag: 'a_mar_odete' }], txt: '— A coisa que a velha do farol perdeu quando era moça, por exemplo. Ela sabe qual é.' }
      ],
      op: [
        { t: 'Aceitar: um de vocês deixa com ela a coisa que mais ama', fx: [{ dom: 'a_marca_mare', em: 'escolher' }], ir: 'poupa' },
        { t: 'Recusar e voltar à decisão', ir: 'escolha' }
      ]
    },
    destroi: {
      txt: [
        'Ondessa solta o pente. — Então tudo volta — diz, e quase parece aliviada. Ela afunda na lagoa, e a lagoa fica rasa, e depois seca, e no fundo só há pedra.',
        'O mar começa a sair da gruta, rugindo, carregando as coisas guardadas para fora, para as praias do mundo. Os barcos do primeiro salão rangem e se soltam. Os afogados nos conveses viram a cabeça para a saída. Ninguém mais vai morrer afogado. Tudo o que o mar levou vai voltar, aos poucos, nas próximas marés.',
        'Na pedra seca do fundo da lagoa ficou um tridente de prata, guardado ali há mais tempo que qualquer reino.'
      ],
      fx: [{ aspecto: 'mare', v: 'destruido' }, { missao: 'a_mare', fim: 'concluida' }, { xp: 1200 }, { item: 'tridente_mares' }],
      op: [
        { t: 'Sair da gruta na frente da maré', fim: true },
        { t: 'Ficar para ver os barcos se soltarem', fx: [{ dano: '2d6', t: 'cont', em: 'todos' }], fim: true },
        { t: 'Recolher um dos sapatinhos da beira da lagoa', fim: true }
      ]
    },
    acolhe: {
      txt: [
        'Ondessa estende os braços para {ator}, e {ator} entra na água até o peito. Ela abraça como quem abraça um filho que voltou. A água fica morna. Quando {ator} sai da lagoa, ela não está mais lá, e {ator} sai seco.',
        '{ator} sente o peso de todas as coisas guardadas, como uma maré dentro do peito. Em volta da lagoa, os berços e os sapatinhos afundam devagar, em paz, e a água fica limpa.',
        'No fundo da lagoa, agora rasa e clara, há um tridente de prata.'
      ],
      fx: [{ missao: 'a_mare', fim: 'concluida' }, { xp: 1200 }, { item: 'tridente_mares' }],
      op: [
        { t: 'Perguntar a {ator} o que a maré diz', fim: true },
        { t: 'Sair da gruta em silêncio', fim: true },
        { t: 'Jogar uma moeda na lagoa, por costume', fx: [{ ouro: -1 }], fim: true }
      ]
    },
    poupa: {
      txt: [
        '{ator} entra na água e deixa na lagoa a coisa que mais ama. Não é um objeto, ou não é só um objeto. Ondessa recebe com as duas mãos e guarda no cabelo, entre os anzóis e as conchas. {ator} sai da água mais leve, e não sabe dizer de quê.',
        'Ondessa entrega, em troca, um tridente de prata que estava no fundo da lagoa. — Esse eu não queria mesmo — diz.'
      ],
      extra: [
        { se: { flag: 'a_mar_graca' }, txt: 'Na boca da gruta, a maré deixa um corpo inteiro numa jangada de algas: um homem grande, de barba ruiva desbotada, com a mão esquerda sem o anel.' },
        { se: [{ semFlag: 'a_mar_graca' }, { flag: 'a_mar_odete' }], txt: 'Na boca da gruta, a maré deixa uma caixinha de madeira fechada, inchada de água, que a velha Odete vai reconhecer.' }
      ],
      fx: [{ aspecto: 'mare', v: 'poupado' }, { missao: 'a_mare', fim: 'concluida' }, { xp: 1200 }, { item: 'tridente_mares' }, { flag: 'a_mar_devolvido' }],
      op: [
        { t: 'Levar o que o mar devolveu até quem esperava', fx: [{ rep: 'povo', v: 2 }], fim: true },
        { t: 'Sair da gruta sem olhar para o cabelo dela', fim: true }
      ]
    }
  }
});

C.cena('a_mar_eco', {
  t: 'O Porto, Depois da Gruta',
  nos: {
    ini: {
      txt: 'O Porto dos Ossos continua cheirando a peixe, sal e osso velho. As gaivotas brigam no cais como sempre.',
      fx: [{ flag: 'a_mar_eco' }],
      extra: [
        { se: { aspecto: 'mare', v: 'destruido' }, txt: 'O mar devolve. Toda manhã, a praia amanhece coberta do que se perdeu: remos, botas, garrafas, anéis, ossos, e às vezes um afogado antigo, que sai da água andando, de olhos brancos, procurando uma casa que já não existe. Ninguém mais morre afogado: os pescadores caem no mar e voltam, sempre, cuspindo água. Os Lanternas desistiram. O que afunda volta para a praia de manhã, e qualquer um pode catar.' },
        { se: { aspecto: 'mare', v: 'acolhido' }, txt: 'O mar está calmo onde passa quem carrega Ondessa, e as coisas perdidas a seguem pela praia, rolando na espuma, como cães. Quando essa pessoa está no cais, os pescadores jogam no mar coisas para ela guardar.' },
        { se: { aspecto: 'mare', v: 'poupado' }, txt: 'Nenhum navio bate mais nas pedras do norte. Dois Lanternas que acenderam luz na última tempestade sumiram no mar, com lanterna e tudo, e o bando de Joaquim Sal-Grosso se desfez. O mar continua não devolvendo nada. Quase nada.' },
        { se: { flag: 'a_mar_naufragio' }, txt: 'Na taverna ainda se fala do navio que abriu nas pedras numa noite em que estrangeiros seguravam lanternas verdes com os Lanternas.' }
      ],
      op: [
        { t: 'Procurar Dona Graça Amarra', se: { flag: 'a_mar_graca' }, ir: 'graca' },
        { t: 'Andar pela praia de pedras', ir: 'praia' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    graca: {
      txt: 'Graça Amarra está na ponta do cais, como sempre. Mas não olha mais as pedras.',
      extra: [
        { se: { aspecto: 'mare', v: 'destruido' }, txt: 'O marido voltou numa manhã de maré baixa, andando, inchado, de olhos brancos, e sentou na soleira da casa. Não fala. Não morre. Graça leva comida que ele não come. — Eu queria enterrar — diz ela. — Não era isso.' },
        { se: { aspecto: 'mare', v: 'acolhido' }, txt: 'Ela soube que o "Andorinha" afundou em paz, no fundo da gruta. Tirou o xale preto e pôs um azul, desbotado, do tempo de moça.' },
        { se: { aspecto: 'mare', v: 'poupado' }, txt: 'Graça enterrou o marido de bruços, com pregos nos tornozelos, do jeito certo, no Campo dos Sem-Lápide. Pela primeira vez em dois anos, dormiu a noite inteira.' }
      ],
      op: [
        { t: 'Sentar com ela na ponta do cais', fim: true },
        { t: 'Despedir-se e partir', fim: true }
      ]
    },
    praia: {
      txt: 'A praia de pedras pretas range debaixo das botas.',
      extra: [
        { se: { aspecto: 'mare', v: 'destruido' }, txt: 'Um menino de pés descalços junta numa cesta anéis que a maré trouxe. Ao lado dele, uma mulher afogada há cinquenta anos pergunta a todos onde fica a Rua das Redes, que pegou fogo antes de o avô do menino nascer.' },
        { se: { aspecto: 'mare', v: 'acolhido' }, txt: 'Uma garrafa fechada rola na espuma até os pés de quem carrega Ondessa e para ali, esperando.' },
        { se: { aspecto: 'mare', v: 'poupado' }, txt: 'Nas pedras do norte, as lanternas verdes dos Lanternas estão quebradas e cobertas de alga. Ninguém as acende mais.' }
      ],
      op: [
        { t: 'Abrir a mão e deixar o vento levar o que quiser', fim: true },
        { t: 'Voltar para o cais', fim: true }
      ]
    }
  }
});
