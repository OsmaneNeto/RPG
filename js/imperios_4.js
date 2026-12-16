/* Crônicas de Vaelmor — Impérios-Pilares (parte 4): o Império de Coral.
   O segredo de Morwenna (o Corte e o filho) só aparece na descida ao Trono da Maré. */
'use strict';
C.arquivo('imperios');

/* ==================== IMPÉRIO DE CORAL — O Véu ==================== */

const I_VEU_REINA = { imp: 'veu', v: 'reina' };

C.pnj('i_morwenna', { n: 'Morwenna, a Afogada', desc: 'Imperatriz das Marés Cinzentas. Governa de um trono de coral negro com água até o pescoço e exige o Tributo das Marés a cada lua nova.' });
C.pnj('i_talia', { n: 'Tália Sal-Fundo', desc: 'Sacerdotisa-herdeira do Palácio Afogado. Organiza os sorteios do Tributo e começou a duvidar quando a sobrinha entrou na lista.' });
C.pnj('i_gorm', { n: 'Mestre Gorm Cracas', desc: 'Conselheiro afogado da Imperatriz, coberto de cracas, morto há tanto tempo que ninguém lembra de quando.' });
C.pnj('i_nhara', { n: 'Nhara Redepreta', desc: 'Pescadora da Ilha dos Sinos Mudos. Perdeu dois filhos para o Tributo e lidera as Mães Sem Sino.' });
C.pnj('i_brannoc', { n: 'Velho Brannoc', desc: 'Barqueiro de Porto dos Ossos. Deu o filho ao Tributo há vinte anos e acredita que isso salvou os outros três.' });

C.monstro('i_morwenna_sem_adaga', {
  n: 'Morwenna, a Afogada, de mãos nuas', tipo: 'imperador', nd: '9', ca: 16, pv: 120, m: [3, 4, 4, 3, 4, 5], chefe: 1, imp: 'veu', lend: 2, turnos: 2,
  res: ['necro', 'frio'], cimu: ['amedrontado', 'dominado', 'envenenado'], multi: ['Unhas de Coral', 'Unhas de Coral'],
  ac: [{ n: 'Unhas de Coral', a: 7, d: '2d6+4', t: 'cort' }, { n: 'Maré de Almas', sv: 'car', cd: 15, d: '5d8', t: 'necro', meia: 1, alvos: 99, rec: 5, magia: 1 }],
  fases: [{ em: 0.5, txt: 'Sem a Adaga, Morwenna chama o mar com as mãos nuas. Os afogados respondem.', inv: [['afogado', 2]] }], ouro: '10d10'
});

C.missao('i_veu', {
  n: 'O Tributo das Marés', tipo: 'imperio', reg: 'mares_cinzentas', nv: 8, grupo: 'qualquer',
  desc: 'A cada lua nova, uma criança de cada ilha das Marés Cinzentas é amarrada a uma pedra e entregue ao mar, por ordem da Imperatriz Afogada. Descobrir por que Morwenna exige o Tributo e decidir o que fazer com ela.',
  etapas: [
    'Chegar ao Palácio Afogado, a corte da Imperatriz.',
    'Ser recebido por Morwenna, a Afogada.',
    'Ver, numa lua nova, para onde a barca do Tributo leva as crianças.',
    'Escolher com quem conspirar (as Mães Sem Sino, a herdeira Tália ou a Coroa) e cumprir a sua parte.',
    'Descer ao Trono da Maré, onde o palácio encontra o fundo do mar.',
    'Decidir o destino de Morwenna, a Afogada.'
  ]
});

/* ---------- Ganchos ---------- */
C.acao('porto_ossos', { t: 'Perguntar no cais por barcos para as ilhas', cena: 'i_veu_porto', se: [{ semFlag: 'i_veu_porto_visto' }, I_VEU_REINA], missao: 'i_veu', ico: 'fala' });
C.acao('porto_ossos', { t: 'Pegar o barco do velho Brannoc', cena: 'i_veu_barco_ida', se: { flag: 'i_veu_porto_visto' }, ico: 'porta' });
C.acao('ilha_sinos', { t: 'Pegar um barco de pesca para sair da ilha', cena: 'i_veu_barco_volta', ico: 'porta' });
C.acao('ilha_sinos', { t: 'Esperar a lua nova na praia', cena: 'i_veu_lua_nova', se: [{ semFlag: 'i_veu_lua_vista' }, I_VEU_REINA], missao: 'i_veu', ico: 'caveira' });
C.acao('ilha_sinos', { t: 'Ir à capela sem sino depois que escurecer', cena: 'i_veu_maes', se: [{ flag: 'i_veu_lua_vista' }, { semFlag: 'i_veu_maes_vistas' }, I_VEU_REINA], ico: 'fala' });
C.chegada('palacio_afogado', { cena: 'i_veu_chegada', se: [{ semFlag: 'i_veu_entrou' }, I_VEU_REINA] });
C.acao('palacio_afogado', { t: 'Pedir audiência à Imperatriz Afogada', cena: 'i_veu_corte', se: [{ flag: 'i_veu_entrou' }, { semFlag: 'i_veu_audiencia' }, I_VEU_REINA], missao: 'i_veu', ico: 'coroa' });
C.acao('palacio_afogado', { t: 'Esperar a barca do Tributo na lua nova', cena: 'i_veu_barca', se: [{ flag: 'i_veu_audiencia' }, { semFlag: 'i_veu_barca_vista' }, I_VEU_REINA], missao: 'i_veu', ico: 'olho' });
C.acao('palacio_afogado', { t: 'Decidir com quem conspirar', cena: 'i_veu_conspiracao', se: [{ flag: 'i_veu_barca_vista' }, { semFlag: 'i_veu_lado' }, I_VEU_REINA], missao: 'i_veu', ico: 'mao' });
C.acao('ilha_sinos', { t: 'Procurar as Mães Sem Sino e decidir com quem conspirar', cena: 'i_veu_conspiracao', se: [{ flag: 'i_veu_barca_vista' }, { semFlag: 'i_veu_lado' }, I_VEU_REINA], missao: 'i_veu', ico: 'mao' });
C.acao('palacio_afogado', { t: 'Descer ao Trono da Maré', cena: 'i_veu_descida', se: [{ flag: 'i_veu_lado' }, { semFlag: 'i_veu_no_fundo' }, I_VEU_REINA], missao: 'i_veu', ico: 'porta' });
C.acao('palacio_afogado', { t: 'Voltar ao Trono da Maré', cena: 'i_veu_trono', se: [{ flag: 'i_veu_no_fundo' }, I_VEU_REINA], missao: 'i_veu', ico: 'coroa' });

C.chegada('ilha_sinos', { cena: 'i_veu_depois_ilha', se: [{ imp: 'veu', v: 'morto' }, { semFlag: 'i_veu_depois_ilha' }], uma: true });
C.chegada('porto_ossos', { cena: 'i_veu_depois_porto', se: [{ imp: 'veu', v: 'morto' }, { semFlag: 'i_veu_depois_porto' }], uma: true });
C.chegada('ilha_sinos', { cena: 'i_veu_depois_coroa', se: [{ imp: 'veu', v: 'coroado' }, { semFlag: 'i_veu_depois_coroa' }], uma: true });
C.chegada('ilha_sinos', { cena: 'i_veu_depois_reforma', se: [{ imp: 'veu', v: 'reformado' }, { semFlag: 'i_veu_depois_reforma' }], uma: true });
C.chegada('porto_ossos', { cena: 'i_veu_depois_aliado', se: [{ imp: 'veu', v: 'aliado' }, { semFlag: 'i_veu_depois_aliado' }], uma: true });

/* ---------- Rumores ---------- */
C.rumor({ reg: ['brumafunda', 'vale_putrido'], txt: 'Nas Marés Cinzentas, a cada lua nova, uma criança de cada ilha é amarrada a uma pedra e entregue ao mar. Os pescadores rezam para não ter filhos.', se: I_VEU_REINA, missao: 'i_veu' });
C.rumor({ reg: 'brumafunda', txt: 'Na Ilha dos Sinos Mudos arrancaram o badalo de todos os sinos, de medo da Ordem do Último Sino. O velho Brannoc, do cais de Porto dos Ossos, leva gente até lá no barco dele.', se: I_VEU_REINA, descobre: 'ilha_sinos' });
C.rumor({ reg: 'mares_cinzentas', txt: 'Os mergulhadores dizem que o Palácio Afogado tem um poço no meio do salão, e que é para lá que a barca do Tributo leva as crianças. Ninguém sabe o que há no fundo.', se: [{ semFlag: 'i_veu_barca_vista' }, I_VEU_REINA] });
C.rumor({ reg: 'mares_cinzentas', txt: 'Na Ilha dos Sinos Mudos, as mães que perderam filhos para o Tributo se reúnem à noite na capela sem sino. Dizem que um sineiro da Ordem tem ido rezar com elas.', se: [{ semFlag: 'i_veu_maes_vistas' }, I_VEU_REINA], descobre: 'ilha_sinos' });
C.rumor({ reg: '*', txt: 'Desde que a Imperatriz Afogada caiu, os mortos andam mais. Em Vau-das-Lápides, o poste de ferro da praça já não dá conta: acorrentam três por noite.', se: { imp: 'veu', v: 'morto' } });

/* ---------- 1. O cais ---------- */
C.cena('i_veu_porto', {
  t: 'O Cais de Ossos',
  nos: {
    ini: {
      txt: [
        'O cais de Porto dos Ossos range com a maré. Os pilares são costelas de baleia, grossas como troncos, e entre elas, amarrados com corda alcatroada, há ossos menores, de braço, de perna, de gente pequena. Ninguém no porto olha para eles. Já estavam ali quando os avós nasceram.',
        'Na ponta do cais, uma mulher de xale molhado discute com um contrabandista. Segura pela mão uma menina de seis anos, de pés descalços. — Dez moedas de prata — diz ela. — É tudo o que eu tenho. Leva a gente para o continente, para qualquer lugar.',
        '— Ela está na lista? — pergunta o contrabandista, sem olhar para a menina. A mulher não responde, e isso é resposta. Ele cospe na água. — Então não. Se a ilha descobre, sorteia outra. E a outra tem mãe também.'
      ],
      fx: [{ flag: 'i_veu_porto_visto' }, { log: 'Em Porto dos Ossos, uma mãe tenta tirar a filha das Marés Cinzentas antes da lua nova do Tributo.' }],
      op: [
        { t: 'Falar com a mulher', ir: 'mae' },
        { t: 'Perguntar ao contrabandista o que é a lista', ir: 'lista' },
        { t: 'Procurar quem leve passageiros até as ilhas', ir: 'brannoc' }
      ]
    },
    lista: {
      txt: '— A lista do Tributo — diz o contrabandista, com pena de quem não sabe. — Toda ilha das Marés tem uma. Os nomes de todas as crianças entre cinco e doze anos. Na véspera da lua nova, a sacerdotisa do Coral sorteia um. A barca leva. A pedra desce. O mar fica quieto até a lua seguinte.',
      op: [
        { t: 'Perguntar o que acontece se a ilha não entregar', ir: 'recusa_ilha' },
        { t: 'Voltar à mulher e à menina', ir: 'mae' }
      ]
    },
    recusa_ilha: {
      txt: '— Já aconteceu — diz ele. — A Ilha das Gaivotas, quando eu era moço. Esconderam as crianças nas cavernas. Na noite da lua nova, os afogados subiram pela praia. Não deixaram ninguém para contar direito. Hoje lá só tem gaivota. — Ele aponta o cais. — Os ossos pequenos vieram de lá.',
      op: [
        { t: 'Voltar à mulher e à menina', ir: 'mae' },
        { t: 'Procurar outro barqueiro', ir: 'brannoc' }
      ]
    },
    mae: {
      txt: [
        'A mulher se chama Leonor e vem da Ilha dos Sinos Mudos. A menina é Rina. Na véspera da última lua nova, o nome de Rina saiu no sorteio da capela, e a sacerdotisa deu à família uma semana para se despedir. Leonor remou sozinha a noite inteira até o continente.',
        '— Eu sei que vão sortear outra — diz ela, olhando para o chão. — Eu sei. Eu não consigo pensar na outra. Só consigo pensar nesta.'
      ],
      op: [
        { t: 'Pagar a passagem dela para longe das Marés (30 po)', se: { ouro: 30 }, fx: [{ ouro: -30 }, { flag: 'i_veu_rina_fugiu' }, { rep: 'povo', v: 1 }], ir: 'fugiu' },
        { t: 'Esconder mãe e filha num navio de carga, à força de conversa', teste: { per: 'persuasao', cd: 13 }, ok: 'fugiu', falha: 'nao_fugiu', okFx: [{ flag: 'i_veu_rina_fugiu' }, { rep: 'povo', v: 1 }] },
        { t: 'Dizer a ela que a fuga vai custar outra criança', ir: 'nao_fugiu' },
        { t: 'Não se meter', ir: 'brannoc' }
      ]
    },
    fugiu: {
      txt: 'Ao entardecer, um navio de carga para o sul sai do porto com duas passageiras escondidas entre os barris de óleo de baleia. Leonor não acena. Rina acena para tudo: para as gaivotas, para o cais, para os ossos pequenos dos pilares. Em algum lugar da Ilha dos Sinos Mudos, uma capela vai sortear de novo.',
      op: [
        { t: 'Ver o navio sumir no horizonte', ir: 'brannoc' },
        { t: 'Virar as costas antes que ele suma', ir: 'brannoc' }
      ]
    },
    nao_fugiu: {
      txt: 'Leonor aperta a mão da filha e não diz nada por um tempo. Depois se levanta, enrola o xale e vai na direção do bote em que veio. — Então eu volto — diz. — Ela não vai sozinha para a capela.',
      op: [
        { t: 'Oferecer-se para acompanhá-las até a ilha', fx: [{ flag: 'i_veu_acompanhou_isolda' }], ir: 'brannoc' },
        { t: 'Deixá-las ir', ir: 'brannoc' }
      ]
    },
    brannoc: {
      txt: [
        'Quem leva gente às ilhas é o velho Brannoc, um homem de barba cinzenta e mãos de corda, dono de um barco de pesca chamado Teimoso. Ele cobra pouco e fala muito.',
        '— Dei o meu filho ao Tributo há vinte anos — conta ele, como quem conta o tempo que vai fazer. — O Tomas. Oito anos. Saiu no sorteio. Eu mesmo amarrei a pedra, porque não ia deixar estranho fazer isso. Tenho mais três. Estão vivos, casados, com filhos. A Ilha das Gaivotas não tem mais ninguém. Façam a conta.',
        '— A Ilha dos Sinos é a mais perto. Se quiserem ver uma lua nova, é lá. Se quiserem ir direto falar com a dona do mar, o palácio fica dois dias para o sul, e eu não vou até lá.'
      ],
      op: [
        { t: 'Pegar o Teimoso até a Ilha dos Sinos Mudos', fx: [{ descobre: 'ilha_sinos' }, { dias: 1 }, { viajar: 'ilha_sinos' }], fim: true },
        { t: 'Passar no Armazém do Cais antes de qualquer coisa', loja: 'porto' },
        { t: 'Agradecer e ficar em Porto dos Ossos por enquanto', fx: [{ descobre: 'ilha_sinos' }], fim: true },
        { t: 'Perguntar a Brannoc se ele dorme bem', ir: 'dorme' }
      ]
    },
    dorme: {
      txt: '— Durmo — diz Brannoc, e olha o mar. — Todo dia de lua nova eu acordo antes do sol e fico sentado no cais até a barca passar. Depois durmo de novo. É só um dia por mês. — Ele cospe. — Vinte anos de luas novas. Duzentas e quarenta.',
      op: [
        { t: 'Pegar o Teimoso até a Ilha dos Sinos Mudos', fx: [{ descobre: 'ilha_sinos' }, { dias: 1 }, { viajar: 'ilha_sinos' }], fim: true },
        { t: 'Ficar em Porto dos Ossos por enquanto', fx: [{ descobre: 'ilha_sinos' }], fim: true }
      ]
    }
  }
});

/* ---------- Barcos (ida e volta da Ilha dos Sinos) ---------- */
C.cena('i_veu_barco_ida', {
  t: 'O Teimoso',
  nos: {
    ini: {
      txt: 'Brannoc está sentado na proa do Teimoso, remendando rede. — Ilha dos Sinos? — pergunta, sem levantar os olhos. — Um dia de mar, se o mar deixar.',
      op: [
        { t: 'Ir para a Ilha dos Sinos Mudos', fx: [{ descobre: 'ilha_sinos' }, { dias: 1 }, { viajar: 'ilha_sinos' }], fim: true },
        { t: 'Ficar em terra por enquanto', fim: true },
        { t: 'Perguntar se ele levaria o grupo até o Palácio Afogado', ir: 'palacio' }
      ]
    },
    palacio: {
      txt: '— Não — diz Brannoc. — Até a ilha, sim. Até o palácio, ninguém do cais vai de vontade. Tem navio que vai. Eu não.',
      op: [
        { t: 'Ir para a Ilha dos Sinos, então', fx: [{ descobre: 'ilha_sinos' }, { dias: 1 }, { viajar: 'ilha_sinos' }], fim: true },
        { t: 'Ficar em terra', fim: true }
      ]
    }
  }
});

C.cena('i_veu_barco_volta', {
  t: 'Os Barcos da Ilha',
  nos: {
    ini: {
      txt: 'Na praia da Ilha dos Sinos Mudos, os barcos de pesca dormem de quilha para cima. Um pescador de olhos vermelhos aceita levar passageiros, se for para longe daqui.',
      op: [
        { t: 'Voltar a Porto dos Ossos', fx: [{ dias: 1 }, { viajar: 'porto_ossos' }], fim: true },
        { t: 'Ir para o Palácio Afogado (dois dias de mar)', fx: [{ dias: 2 }, { viajar: 'palacio_afogado' }], fim: true },
        { t: 'Ficar na ilha por enquanto', fim: true }
      ]
    }
  }
});

/* ---------- 2. A lua nova ---------- */
C.cena('i_veu_lua_nova', {
  t: 'A Noite sem Sino',
  nos: {
    ini: {
      txt: [
        'Na Ilha dos Sinos Mudos, todas as portas têm um sino pendurado, e nenhum sino tem badalo. Foram arrancados um por um, anos atrás, quando chegou a notícia de que a Ordem do Último Sino recrutava nas ilhas. Agora, quando o vento sopra, os sinos balançam sem som, como bocas abertas.',
        'É véspera de lua nova. A ilha inteira está na capela do alto do morro, que também não tem sino, só a torre vazia. A sacerdotisa do Coral, uma mulher de pele azulada e cabelo preso com espinhas de peixe, está de pé diante de um jarro de barro. Ninguém fala.'
      ],
      extra: [
        { se: { semFlag: 'i_veu_rina_fugiu' }, txt: 'A escolhida desta lua já tem nome: Rina, seis anos, filha de Leonor. A mãe voltou com ela do continente. Está de joelhos na porta da capela, abraçada à filha, e não deixa ninguém chegar perto.' },
        { se: { flag: 'i_veu_rina_fugiu' }, txt: 'A escolhida desta lua fugiu para o continente com a mãe. A sacerdotisa enfia de novo a mão no jarro de barro, e o nome que sai é Lio, sete anos, filho de um casal de pescadores que não sabia de nada. A mãe de Lio olha para o mar, na direção do continente, e não diz nada. Ninguém na capela olha para quem ajudou Leonor a fugir.' }
      ],
      fx: [{ flag: 'i_veu_lua_vista' }, { log: 'Na Ilha dos Sinos Mudos, uma criança foi sorteada para o Tributo das Marés.' }],
      op: [
        { t: 'Esperar o amanhecer com a ilha', ir: 'manha' },
        { t: 'Ir até a criança escolhida e a família dela', ir: 'familia' }
      ]
    },
    familia: {
      txt: 'A criança está quieta, com as mãos no colo. Os adultos falam por cima dela, baixo, como se ela já não estivesse ali. Quando alguém de fora se aproxima, ela levanta os olhos e pergunta, sem medo, só curiosa: — Lá no fundo é frio?',
      op: [
        { t: 'Dizer que não é', fx: [{ flag: 'i_veu_concha' }], ir: 'concha' },
        { t: 'Dizer que não sabe', fx: [{ flag: 'i_veu_concha' }], ir: 'concha' },
        { t: 'Não responder e se afastar', ir: 'manha' }
      ]
    },
    concha: {
      txt: 'A criança tira do bolso uma concha pequena, branca, gasta pelo mar, e a mostra. — Eu achei ontem. Vou levar. — Depois de pensar um pouco, ela a coloca na mão de quem falou com ela. — Não. Fica com você. Lá embaixo deve ter muita.',
      op: [
        { t: 'Guardar a concha', ir: 'manha' },
        { t: 'Devolver a concha para ela levar', fx: [{ limpa: 'i_veu_concha' }], ir: 'manha' }
      ]
    },
    manha: {
      txt: [
        'De manhã, a criança é vestida de branco e levada até a praia, onde a espera uma pedra redonda do tamanho de uma cabeça, com um furo no meio. A sacerdotisa passa a corda vermelha pelo furo e amarra a outra ponta na cintura da criança, com nós de pescador, firmes e bonitos.',
        'Da névoa, sem barulho de remo, chega a barca do Tributo. Quem rema são homens afogados, de pele inchada e olhos brancos, e na proa há um cavaleiro de armadura de coral, com água escorrendo pelas frestas. Dentro da barca, sentadas em fila, já há nove crianças das outras ilhas, cada uma com a sua pedra no colo. Nenhuma chora.'
      ],
      op: [
        { t: 'Enfrentar a guarda da barca na praia', luta: { inim: [['afogado', 2], ['sahuagin', 2]], ok: 'praia_ok', fuga: 'praia_fuga', derrota: 'praia_derrota' } },
        { t: 'Pedir à sacerdotisa que leve um adulto no lugar', ir: 'adulto' },
        { t: 'Cortar a corda e correr com a criança para o mato', teste: { per: 'atletismo', cd: 15 }, ok: 'escondida', falha: 'pegos' },
        { t: 'Deixar acontecer', ir: 'barca' }
      ]
    },
    adulto: {
      txt: '— O mar não quer adulto — diz a sacerdotisa, sem raiva. — Adulto já chorou por alguém. O mar quer quem ainda vai ser chorado. — Ela termina o último nó. — E a ilha quer que acabe logo.',
      op: [
        { t: 'Deixar acontecer', ir: 'barca' },
        { t: 'Cortar a corda e correr com a criança', teste: { per: 'atletismo', cd: 15 }, ok: 'escondida', falha: 'pegos' }
      ]
    },
    escondida: {
      txt: [
        'A corda vermelha se rompe com uma faca, e a criança vai no colo, leve como um pacote de roupa, morro acima, até uma gruta de pastores. A barca espera na praia até o sol ficar alto. Depois vai embora com nove.',
        'À tarde, a sacerdotisa sobe à capela e anuncia, para a ilha inteira ouvir: a ilha deve uma criança. Na próxima lua, o mar vai querer duas, e a ilha vai escolher quais. Ninguém olha para a criança da gruta quando ela volta. Olham para quem a levou.'
      ],
      fx: [{ flag: 'i_veu_salvou_crianca' }, { rep: 'veu', v: -2 }, { rep: 'povo', v: 1 }, { xp: 300 }],
      op: [
        { t: 'Ficar na ilha para a próxima lua, se for preciso', ir: 'noite' },
        { t: 'Prometer à mãe que vai acabar com isso de outro jeito', ir: 'noite' }
      ]
    },
    pegos: {
      txt: 'Quem segura a criança de volta não é a guarda da barca. São os pescadores da ilha, quatro homens fortes, com cara de choro. — Vocês não vão estar aqui quando os afogados subirem — diz um deles, e arranca a criança dos braços de quem a levava. — A gente vai.',
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Soltar a criança', ir: 'barca' },
        { t: 'Lutar com os pescadores', fx: [{ trevas: 1, em: 'escolher' }, { dano: '1d6', t: 'cont', em: 'todos' }], ir: 'barca' }
      ]
    },
    praia_ok: {
      txt: [
        'O cavaleiro de coral cai na espuma e não levanta. Os afogados que remavam largam os remos e afundam devagar, como se tivessem lembrado de que estão mortos. A barca fica parada na água rasa, com as nove crianças sentadas, olhando.',
        'Mas a barca se move sozinha. Recua para a névoa sem remo nenhum, levando as nove. Só a criança da Ilha dos Sinos fica na areia, amarrada à pedra, viva. A sacerdotisa olha para o grupo como para uma tempestade. — Vocês salvaram uma — diz. — As nove vão pagar por ela lá embaixo, e a ilha vai pagar por ela na próxima lua.'
      ],
      fx: [{ flag: 'i_veu_salvou_crianca' }, { rep: 'veu', v: -3 }, { rep: 'povo', v: 1 }, { xp: 300 }],
      op: [
        { t: 'Desamarrar a criança da pedra', ir: 'noite' },
        { t: 'Ir atrás da barca pela água rasa', fx: [{ dano: '2d6', t: 'frio', em: 'todos' }], ir: 'noite' }
      ]
    },
    noite: {
      txt: 'Naquela noite, a maré sobe sem lua, e a água chega até as primeiras casas. Na espuma, há vultos. Afogados, uns poucos, saindo do mar e andando devagar pela praia na direção das portas, como quem volta para casa depois de muito tempo. Os sinos sem badalo balançam nas portas, mudos.',
      op: [
        { t: 'Defender as casas da praia', luta: { inim: [['afogado', 3]], ok: 'amanhecer', fuga: 'amanhecer' } },
        { t: 'Levar todo mundo para o alto da capela', teste: { per: 'atletismo', cd: 13, quem: 'grupo' }, ok: 'amanhecer', falha: 'amanhecer', falhaFx: [{ dano: '2d6', t: 'cont', em: 'todos' }] }
      ]
    },
    amanhecer: {
      txt: 'De manhã, o mar está calmo e cinzento como sempre. Há pegadas molhadas na areia, indo e voltando, e uma das casas da praia está vazia, com a porta aberta. Ninguém sabe dizer se a família fugiu ou foi levada. A ilha olha para o grupo e, dessa vez, ninguém desvia os olhos.',
      op: [
        { t: 'Ajudar a procurar a família da casa vazia', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora da praia', fim: true }
      ]
    },
    praia_fuga: {
      txt: 'A guarda da barca não persegue. Não precisa. A sacerdotisa coloca a criança na barca, ao lado das outras nove, e a barca vai embora pela névoa sem um som.',
      op: [
        { t: 'Olhar a barca até ela sumir', ir: 'barca' },
        { t: 'Não olhar', ir: 'barca' }
      ]
    },
    praia_derrota: {
      txt: [
        '{Voces} acorda{m} na areia com a maré nos tornozelos e o gosto de sal na boca. A barca já foi. Os pescadores da ilha arrastaram os corpos para longe da água, para não perderem também os estrangeiros.',
        '— Agradeçam à sacerdotisa — diz uma velha. — Ela mandou não deixar o mar levar vocês. Disse que o mar não aceita gente que ainda vai fazer besteira.'
      ],
      fx: [{ ouro: -40 }, { dano: '1d8', t: 'frio', em: 'todos' }],
      op: [
        { t: 'Levantar e ir embora da praia', fim: true },
        { t: 'Ficar sentado na areia olhando a névoa', fim: true }
      ]
    },
    barca: {
      txt: [
        'A criança sobe na barca sozinha, com a pedra no colo, e se senta na ponta da fila. Uma das outras crianças abre espaço para ela. A barca recua para a névoa sem barulho de remo, e em pouco tempo não há mais nada para ver.',
        'A ilha volta para casa em silêncio. Ninguém olha para o mar o resto do dia. Nas portas, os sinos sem badalo balançam no vento.'
      ],
      op: [
        { t: 'Ir embora da praia', fim: true },
        { t: 'Ficar na praia até a névoa baixar', fim: true },
        { t: 'Subir até a capela vazia', fim: true }
      ]
    }
  }
});

/* ---------- 3. As Mães Sem Sino ---------- */
C.cena('i_veu_maes', {
  t: 'As Mães Sem Sino',
  nos: {
    ini: {
      txt: [
        'À noite, a capela do morro está cheia de mulheres. Pescadoras, tecelãs de rede, uma velha que vende sal. Cada uma perdeu ao menos um filho para o Tributo. Sentam no chão de pedra, embaixo da torre sem sino, e falam baixo, como se o mar pudesse ouvir.',
        'No centro, de pé, um homem de cinza com um pequeno sino sem badalo pendurado no pescoço. Fala com voz mansa: — Quando o Último Sino tocar, nenhuma mãe vai perder mais ninguém. Porque não vai haver mais ninguém para perder. Nem pedra, nem barca, nem mar. Só silêncio, e depois um mundo novo. — Algumas mulheres balançam a cabeça, devagar. Concordando.',
        'No canto, uma mulher de mãos grossas e olhos secos escuta de braços cruzados: Nhara Redepreta. Perdeu dois filhos para a pedra. — Ele promete o fim do mundo — diz ela, sem baixar a voz. — Eu quero só o fim da pedra.'
      ],
      extra: [{ se: { flag: 'i_veu_salvou_crianca' }, txt: 'Quando o grupo entra, a capela fica em silêncio. Todas sabem quem tirou uma criança da barca. Algumas olham com raiva. Outras, com uma coisa pior: esperança.' }],
      fx: [{ flag: 'i_veu_maes_vistas' }],
      op: [
        { t: 'Expulsar o sineiro da capela', teste: { per: 'intimidacao', cd: 14 }, ok: 'expulso', falha: 'sineiro_luta' },
        { t: 'Deixar o sineiro terminar a pregação', ir: 'sineiro' },
        { t: 'Ir falar com Nhara', ir: 'nhara' }
      ]
    },
    sineiro_luta: {
      txt: 'O sineiro sorri e toca o sino sem badalo. O som que sai não existe, e mesmo assim dói nos dentes. Três mulheres de cinza se levantam do meio das mães, com facas de escamar na mão.',
      op: [
        { t: 'Lutar dentro da capela', luta: { inim: [['sineiro', 1], ['cultista', 3]], ok: 'expulso', fuga: 'nhara' } },
        { t: 'Recuar e deixar que ele fale', ir: 'sineiro' }
      ]
    },
    expulso: {
      txt: 'O sineiro desce o morro sem pressa, com o sino mudo balançando no peito. Da porta, ele se vira. — Vocês tiraram delas a única promessa que alguém já cumpriu — diz. — O fim sempre chega. — Duas mulheres vão com ele. As outras ficam.',
      fx: [{ flag: 'i_veu_sineiro_expulso' }, { rep: 'sino', v: -1 }],
      op: [
        { t: 'Ir falar com Nhara', ir: 'nhara' },
        { t: 'Perguntar às mães que ficaram por que ficaram', ir: 'nhara' }
      ]
    },
    sineiro: {
      txt: 'Ele fala por muito tempo, sobre o mundo novo que nasce quando este morre, sobre um sino que vai tocar no centro do mundo, sobre filhas que viram pérola no fundo do mar e guardam a última palavra que disseram. Quando acaba, deixa uma pequena concha furada na mão de cada mãe. Uma delas oferece a sua ao grupo.',
      fx: [{ rep: 'sino', v: 1 }, { flag: 'i_veu_ordem_maes' }],
      op: [
        { t: 'Aceitar a concha furada', ir: 'nhara' },
        { t: 'Recusar com educação', ir: 'nhara' }
      ]
    },
    nhara: {
      txt: [
        'Nhara fala como quem conserta rede: devagar, nó por nó. — A barca do Tributo entra no Palácio Afogado por um portão de mar, embaixo. Ninguém volta de lá para contar o que tem dentro. Ninguém, menos um.',
        'Ela aponta um velho de pele enrugada de água, sentado perto da porta: Joran, que foi mergulhador. — Ele entrou uma vez, nadando, atrás do filho. Viu um salão com um poço no meio e as crianças em fila. Ouviu, lá do fundo, mais fundo que o poço, uma voz chamando. Sempre a mesma palavra. Ele não entendeu qual.',
        '— Se alguém de fora entrar naquele palácio e voltar — diz Nhara —, me procure aqui. As Mães Sem Sino têm barcos, redes e raiva. Só falta saber onde cortar.'
      ],
      fx: [{ flag: 'i_veu_nhara' }],
      op: [
        { t: 'Prometer voltar do palácio', fim: true },
        { t: 'Perguntar a Joran que voz era aquela', ir: 'ossian' }
      ]
    },
    ossian: {
      txt: 'O velho fecha os olhos. — Voz de rapaz — diz. — Moço. Cansado. Não era criança, disso eu tenho certeza. Chamava, chamava. Eu nadei de volta antes de entender. Às vezes eu acho que ele estava chamando alguém. Às vezes eu acho que estava pedindo para parar.',
      op: [
        { t: 'Agradecer e ir embora da capela', fim: true },
        { t: 'Ficar com as mães até o amanhecer', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

/* ---------- 4. A chegada ao palácio ---------- */
C.cena('i_veu_chegada', {
  t: 'O Palácio Afogado',
  nos: {
    ini: {
      txt: [
        'O Palácio Afogado sobe do mar como o esqueleto de um bicho enorme: torres de coral negro, arcos tortos, janelas por onde a maré entra e sai respirando. Metade está debaixo d\'água. A outra metade pinga.',
        'Na escadaria da entrada, que desce direto para o mar, há pedras redondas alinhadas nos degraus, centenas, cada uma com um furo no meio, novas, polidas. Estão esperando as próximas luas.',
        'De cada lado da porta, cavaleiros de armadura de coral montam guarda com água pela cintura, imóveis, com cracas nas grevas. Um arauto afogado, de pele verde e voz molhada, desce os degraus para receber quem chega. — O mar trouxe — diz. — O mar recebe. A Imperatriz ouve quem vem pelo mar.'
      ],
      op: [
        { t: 'Subir os degraus entre as pedras', fx: [{ flag: 'i_veu_entrou' }, { missao: 'i_veu', etapa: 0 }, { missao: 'i_veu', etapa: 1 }], fim: true },
        { t: 'Jogar uma moeda no mar antes de entrar, como fazem os pescadores', fx: [{ ouro: -1 }, { rep: 'veu', v: 1 }, { flag: 'i_veu_entrou' }, { missao: 'i_veu', etapa: 0 }, { missao: 'i_veu', etapa: 1 }], fim: true },
        { t: '[Marujo das Marés] Saudar os afogados à moda antiga dos marujos', se: { antecedente: 'marujo' }, fx: [{ rep: 'veu', v: 1 }, { flag: 'i_veu_entrou' }, { missao: 'i_veu', etapa: 0 }, { missao: 'i_veu', etapa: 1 }], fim: true },
        { t: 'Voltar para o navio', fim: true }
      ]
    }
  }
});

/* ---------- 5. A corte ---------- */
C.cena('i_veu_corte', {
  t: 'A Rainha com Água até o Pescoço',
  nos: {
    ini: {
      txt: [
        'O salão do trono está alagado até a cintura de um homem. A água é escura, fria e muito calma, e quem anda nela sente coisas roçando nas pernas: algas, peixes, talvez outra coisa. As paredes são de coral negro, cheias de nichos, e em cada nicho há uma vela que queima debaixo d\'água sem apagar.',
        'Morwenna está sentada num trono de coral no fundo do salão, com a água até o pescoço. Só a cabeça e os ombros aparecem. A pele é cinza-azulada, como a de quem ficou tempo demais no mar. O cabelo flutua em volta como alga preta. Os olhos são escuros e úmidos, e muito antigos. É bonita do jeito que uma tempestade vista de longe é bonita. No peito, por baixo da água, brilha alguma coisa escura presa a uma corrente: uma adaga de coral negro.',
        'À direita do trono, uma mulher viva, de túnica cor de espuma e cabelo raspado: Tália Sal-Fundo, a sacerdotisa-herdeira. À esquerda, um homem afogado, coberto de cracas da cabeça aos pés, com olhos brancos e pacientes: Mestre Gorm Cracas, o conselheiro.'
      ],
      op: [
        { t: 'Avançar pela água até perto do trono', ir: 'fala' },
        { t: 'Esperar que ela fale primeiro', ir: 'fala' }
      ]
    },
    fala: {
      txt: [
        '— Viram a pedra e a criança — diz Morwenna. A voz dela é baixa e chega por baixo da água, de todos os lados ao mesmo tempo. — Vieram me chamar de monstro. Eu sou. Agora escutem.',
        '— O mar sem fundo não é água. É gente. Todos os afogados, todos os que o mar engoliu desde que existe mar. Eles querem voltar, e vêm com fome. A cada lua nova, eu pago, e eles ficam embaixo. Uma criança por ilha. Contra todas as crianças das ilhas de uma vez, como na Ilha das Gaivotas. Perguntem em Porto dos Ossos de onde vieram os ossos pequenos do cais.',
        '— E eu choro por cada uma — acrescenta ela. — Perguntem a Tália. Não há uma única criança da pedra cujo nome eu não saiba.'
      ],
      op: [
        { t: 'Perguntar por que crianças, e não adultos', ir: 'criancas' },
        { t: 'Perguntar pela adaga de coral que ela usa no peito', ir: 'adaga' },
        { t: 'Perguntar o que ela quer do grupo', ir: 'servico' }
      ]
    },
    criancas: {
      txt: '— Porque o mar não aceita qualquer coisa — diz Morwenna. — Aceita o que dói. — Ela fecha os olhos por um momento. — Não vou explicar mais do que isso a quem acabou de chegar.',
      op: [
        { t: 'Insistir', ir: 'corredor' },
        { t: 'Não insistir', ir: 'corredor' }
      ]
    },
    adaga: {
      txt: 'Os olhos de Morwenna ficam muito parados. Gorm, do outro lado do trono, para de respirar, se é que respira. — É minha — diz a Imperatriz, por fim. — Estava comigo antes deste palácio existir. Não é assunto seu.',
      fx: [{ flag: 'i_veu_perguntou_adaga' }],
      op: [
        { t: 'Pedir desculpas', ir: 'corredor' },
        { t: 'Sustentar o olhar dela', ir: 'corredor' }
      ]
    },
    servico: {
      txt: '— Nas ilhas há mães que se juntam de noite para conspirar contra a barca — diz Morwenna. — Chamam a si mesmas de Mães Sem Sino. E há um homem de cinza que reza com elas pelo fim do mundo. Tragam-me as mães e o homem de cinza, e eu dou a Concha de Passagem. Com ela, a água se abre, e quem a leva desce ao Trono da Maré, lá embaixo, onde ninguém de fora desceu.',
      fx: [{ flag: 'i_veu_oferta' }],
      op: [
        { t: 'Dizer que vai pensar', ir: 'corredor' },
        { t: 'Perguntar o que acontece com as mães entregues', ir: 'corredor' }
      ]
    },
    corredor: {
      txt: [
        'A audiência termina quando Morwenna afunda o rosto na água e fica ali, imóvel, como quem dorme. Ninguém se mexe até que o arauto faça sinal.',
        'Na saída, Tália caminha ao lado do grupo pela água, sem olhar para ninguém. — Minha sobrinha Mira tem oito anos e mora na Ilha do Farol — diz, baixo. — O nome dela está no jarro. Eu mesma escrevi. Procurem-me nos degraus do mar, ao anoitecer. Logo atrás, Gorm Cracas para diante de {voces} e diz, com a voz cheia de água: — Esperem a próxima lua nova aqui. Fiquem no Salão das Pedras. Depois conversamos.'
      ],
      op: [
        { t: 'Ir aos degraus do mar encontrar Tália', ir: 'talia' },
        { t: 'Ficar perto de Gorm e perguntar mais', ir: 'gorm' },
        { t: 'Ir descansar', ir: 'fim_dia' }
      ]
    },
    talia: {
      txt: [
        'Tália está sentada no último degrau seco da escadaria, com os pés na água. — Eu sorteio as crianças — diz, sem rodeio. — Há doze anos. Eu escrevo os nomes, eu ponho no jarro, eu leio o nome que sai. Nunca hesitei. Achei que era a coisa mais sagrada do mundo.',
        '— Agora o nome da Mira está no jarro da Ilha do Farol. E eu descobri que não quero que saia. Isso faz de mim uma sacerdotisa ruim, ou só uma tia. — Ela olha para o mar. — Eu desço toda lua nova ao Trono da Maré, para enxugar o rosto da Imperatriz depois do Tributo. Sei o caminho. Talvez um dia eu precise de alguém que desça comigo.'
      ],
      fx: [{ flag: 'i_veu_talia' }],
      op: [
        { t: 'Ir falar com Gorm também', ir: 'gorm' },
        { t: 'Ir descansar', ir: 'fim_dia' }
      ]
    },
    gorm: {
      txt: '— Eu sirvo à Imperatriz desde antes de haver Porto dos Ossos — diz Gorm, e as cracas no rosto dele estalam quando fala. — Morri afogado servindo. Ela não me deixou ir. Ela não deixa ninguém ir. — Ele aponta para baixo, para a água. — Lá no fundo há uma coisa que ela visita sozinha. Não perguntem a ela. Vejam primeiro a barca. Depois, se ainda tiverem coragem, desçam.',
      fx: [{ flag: 'i_veu_gorm' }],
      op: [
        { t: 'Perguntar se ele quer ir', ir: 'gorm_ir' },
        { t: 'Ir descansar', ir: 'fim_dia' }
      ]
    },
    gorm_ir: {
      txt: '— Quero — diz Gorm, simplesmente. — Há trezentos anos. Mas ela chora toda vez que eu peço, e eu não peço mais.',
      op: [
        { t: 'Ir descansar', ir: 'fim_dia' },
        { t: 'Prometer a ele que vai lembrar disso', fx: [{ flag: 'i_veu_gorm_quer_ir' }], ir: 'fim_dia' }
      ]
    },
    fim_dia: {
      txt: 'De noite, o Palácio Afogado range com a maré. Pelos corredores alagados passam sacerdotes com velas que queimam debaixo d\'água, e de muito longe, lá embaixo, vem às vezes um som que pode ser o mar batendo no coral. Ou não.',
      fx: [{ flag: 'i_veu_audiencia' }, { xp: 300 }],
      op: [
        { t: 'Dormir num quarto com água até o tornozelo', fx: [{ missao: 'i_veu', etapa: 2 }], fim: true },
        { t: 'Passar a noite acordado, ouvindo o som lá de baixo', fx: [{ missao: 'i_veu', etapa: 2 }, { cond: 'amedrontado', em: 'aleatorio' }], fim: true }
      ]
    }
  }
});

/* ---------- 6. A barca no palácio ---------- */
C.cena('i_veu_barca', {
  t: 'O Poço das Pedras',
  nos: {
    ini: {
      txt: [
        'Na lua nova, a barca do Tributo entra no Palácio Afogado por um portão de mar, embaixo da escadaria, e para num salão redondo de teto baixo: o Salão das Pedras. No fundo dele há uma cortina de coral trançado, grossa como rede de pesca, e atrás da cortina fica o Poço: ninguém de fora passa dali. Por baixo da cortina escorre uma água preta e parada, que não reflete as velas.',
        'As crianças descem da barca em fila, cada uma com a sua pedra no colo, e esperam diante da cortina. Ninguém empurra. Ninguém grita. A fila anda devagar.',
        'Então Morwenna sai da água. É a única vez em cada lua que ela deixa o trono. Anda pelo salão pingando, de vestido grudado no corpo, e se ajoelha diante de cada criança. Beija a testa. Diz o nome em voz alta. Depois tira a adaga de coral do peito, corta uma mecha do cabelo da criança e a guarda no vestido. Os sacerdotes levam a criança pela mão para trás da cortina, e a cortina se fecha. A fila anda. Depois de cada nome, o salão fica um pouco mais silencioso.',
        'E ela chora. Chora de verdade, com o rosto todo, como só uma mãe chora. Cada vez que ela chora, a água preta que escorre por baixo da cortina sobe um dedo.'
      ],
      extra: [{ se: [{ flag: 'i_veu_concha' }, { semFlag: 'i_veu_salvou_crianca' }], txt: 'A criança da Ilha dos Sinos está na fila. Ela reconhece quem guardou a concha e acena, pequena, para mostrar que lembra.' }],
      fx: [{ flag: 'i_veu_barca_vista' }],
      op: [
        { t: 'Atravessar o salão e arrancar uma criança da fila', luta: { inim: [['afogado_real', 1], ['afogado', 2]], ok: 'salvou', fuga: 'gorm' } },
        { t: 'Guardar de cor cada nome que ela diz', fx: [{ flag: 'i_veu_nomes' }], ir: 'nomes' },
        { t: 'Olhar o rosto da Imperatriz', teste: { per: 'intuicao', cd: 15 }, ok: 'rosto', falha: 'rosto_frio' },
        { t: 'Sair do salão antes do fim', ir: 'gorm' }
      ]
    },
    nomes: {
      txt: 'São dez nomes. Lio, ou Rina. Mira não, ainda não. Tomé. Ana Pequena. Os gêmeos da Ilha do Farol, Dário e Dalva. Um menino que ela chama só de Gaivota, porque a ilha dele já não existe. Cada nome é dito como se fosse o único. Quem guarda os dez sai do salão carregando uma coisa que não pesa e não larga.',
      op: [
        { t: 'Repetir os nomes baixinho', ir: 'gorm' },
        { t: 'Sair do salão', ir: 'gorm' }
      ]
    },
    rosto: {
      txt: 'Não é teatro. Não é crueldade. É luto, inteiro, o luto de uma mãe que perde um filho, repetido dez vezes numa noite. E por baixo dele, como água por baixo do gelo, há outra coisa: uma dor mais velha, que ela não chora. Que ela guarda.',
      fx: [{ flag: 'i_veu_viu_luto' }],
      op: [
        { t: 'Desviar os olhos', ir: 'gorm' },
        { t: 'Continuar olhando até o fim', fx: [{ cond: 'amedrontado', em: 'ator' }], ir: 'gorm' }
      ]
    },
    rosto_frio: {
      txt: 'O rosto dela chora e não diz nada. É como olhar a chuva numa janela: dá para ver que molha, não dá para saber o que tem do outro lado.',
      op: [
        { t: 'Desviar os olhos', ir: 'gorm' },
        { t: 'Sair do salão', ir: 'gorm' }
      ]
    },
    salvou: {
      txt: [
        'O cavaleiro de coral cai contra a cortina, e a água do outro lado o puxa para dentro sem um som. Uma criança está nos braços de {lider}, ainda com a corda vermelha na cintura, viva.',
        'Morwenna olha. Não grita, não manda ninguém atacar. Só olha a criança, depois o grupo, e diz, com a voz cheia de água: — Ela vai viver. A ilha dela, na próxima lua, vai dar duas. Sabiam disso quando correram? — E volta a se ajoelhar diante da próxima da fila.'
      ],
      fx: [{ flag: 'i_veu_salvou_crianca' }, { rep: 'veu', v: -2 }, { rep: 'povo', v: 1 }, { xp: 300 }],
      op: [
        { t: 'Levar a criança para a barca de volta à ilha', ir: 'gorm' },
        { t: 'Ficar com a criança no colo até o fim da fila', ir: 'gorm' }
      ]
    },
    gorm: {
      txt: [
        'Depois, quando o salão está vazio e a cortina parada, Gorm Cracas senta no chão molhado. — Agora vocês viram — diz. — Não é a pedra que segura a água. É o choro. O das mães nas ilhas, que acordam amanhã sem o filho, e o dela, aqui. Cada criança que desce é um nó numa rede, e a rede segura o mar.',
        '— Há quem queira cortar a rede: as Mães Sem Sino. Há quem queira herdar a rede: Tália. E há quem a sustente: ela. Escolham. E depois, quem tiver coragem, desça. O que segura a rede de verdade está lá embaixo.'
      ],
      op: [
        { t: 'Perguntar o que está lá embaixo', ir: 'gorm_fim' },
        { t: 'Ir embora do salão', fx: [{ missao: 'i_veu', etapa: 3 }, { xp: 400 }], fim: true }
      ]
    },
    gorm_fim: {
      txt: '— Uma coisa que ela não chora — diz Gorm, e não diz mais nada.',
      op: [
        { t: 'Sair do salão', fx: [{ missao: 'i_veu', etapa: 3 }, { xp: 400 }], fim: true },
        { t: 'Ficar um pouco com o velho afogado', fx: [{ missao: 'i_veu', etapa: 3 }, { xp: 400 }], fim: true }
      ]
    }
  }
});

/* ---------- 7. A conspiração ---------- */
C.cena('i_veu_conspiracao', {
  t: 'Afundar, Herdar ou Servir',
  nos: {
    ini: {
      txt: [
        'O Trono da Maré fica no fundo do palácio, onde o coral encontra o leito do mar, e só há três jeitos de descer até lá sem ser levado.',
        'As Mães Sem Sino têm barcos, redes e um plano: tomar a barca do Tributo no portão de mar, soltar as crianças e afundar a barca ali mesmo, entupindo o portão; o túnel do portão desce até o fundo. Tália tem a vigília: desce toda lua nova para enxugar o rosto da Imperatriz, e pode levar uma escolta. A Imperatriz tem a Concha de Passagem, e o preço dela são as Mães.'
      ],
      op: [
        { t: 'Pesar cada caminho', ir: 'escolha' },
        { t: 'Já saber qual caminho tomar', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'A próxima lua nova vem do jeito de sempre: sem pressa e sem atraso.',
      op: [
        { t: 'Tomar a barca com as Mães Sem Sino', se: { flag: 'i_veu_nhara' }, mostrar: 'É preciso conhecer Nhara Redepreta, na Ilha dos Sinos Mudos.', ir: 'maes' },
        { t: 'Descer como escolta da vigília de Tália', ir: 'talia' },
        { t: 'Entregar as Mães Sem Sino à Imperatriz', se: { flag: 'i_veu_maes_vistas' }, mostrar: 'É preciso saber onde as Mães Sem Sino se reúnem.', ir: 'coroa' },
        { t: 'Pensar melhor e voltar depois', fim: true }
      ]
    },
    maes: {
      txt: [
        'Na lua nova, seis barcos de pesca sem lanterna esperam na névoa perto do portão de mar. Nhara vai na proa do primeiro, com um arpão de baleeiro. Quando a barca do Tributo aparece, com as crianças em fila e os afogados nos remos, as Mães Sem Sino jogam as redes.'
      ],
      extra: [{ se: { flag: 'i_veu_ordem_maes' }, txt: 'Num dos barcos, de pé, está o homem de cinza com o sino sem badalo no peito. Algumas mães vieram por causa dele. Ele sorri para o grupo como quem diz: viu? Eu também ajudo.' }],
      op: [
        { t: 'Abordar a barca e segurar os afogados', luta: { inim: [['sahuagin', 3], ['afogado', 1]], ok: 'maes_ok', fuga: 'maes_fuga' } },
        { t: 'Cortar as cordas das crianças enquanto as mães lutam', teste: { per: 'prestidigitacao', cd: 15, quem: 'melhor' }, ok: 'maes_ok', falha: 'maes_fuga' }
      ]
    },
    maes_ok: {
      txt: [
        'As crianças passam de mão em mão para os barcos de pesca, ainda com as pedras amarradas, e as mães cortam as cordas com facas de escamar. Dez crianças. Nhara não chora; conta, e reconta. Depois manda afundar a barca no portão, com os remadores afogados dentro, e o casco de coral entope a passagem como uma rolha.',
        'Ao lado da barca afundada, o túnel do portão desce em espiral para o escuro. — É por ali — diz Nhara. — Na próxima lua, ela vai cobrar o dobro de todas as ilhas. A gente sabe. Então não volte de lá de baixo sem ter acabado com isso.'
      ],
      fx: [{ flag: 'i_veu_maes_lado' }, { flag: 'i_veu_lado' }, { flag: 'i_veu_criancas_salvas' }, { rep: 'veu', v: -3 }, { rep: 'povo', v: 2 }, { missao: 'i_veu', etapa: 4 }, { xp: 500 }],
      op: [
        { t: 'Prometer a Nhara que vai acabar com isso', fim: true },
        { t: 'Ajudar a levar as crianças até a ilha antes de descer', fx: [{ dias: 1 }], fim: true }
      ]
    },
    maes_fuga: {
      txt: [
        'A barca recua, e três barcos de pesca viram na confusão. Quando a névoa abre, as Mães Sem Sino contam o que sobrou: quatro crianças salvas, seis levadas, duas mães afogadas. A barca, ferida, encalha no portão de mar e fica atravessada ali.',
        'Nhara tira o cabelo molhado do rosto e aponta o túnel do portão, aberto ao lado do casco encalhado. — Pelo menos abriu caminho — diz. — Vai. Antes que eu mude de ideia sobre você.'
      ],
      fx: [{ flag: 'i_veu_maes_lado' }, { flag: 'i_veu_lado' }, { rep: 'veu', v: -2 }, { rep: 'povo', v: 1 }, { missao: 'i_veu', etapa: 4 }, { xp: 300 }],
      op: [
        { t: 'Descer o túnel logo', fim: true },
        { t: 'Ajudar a procurar as duas mães na água primeiro', fx: [{ dano: '2d6', t: 'frio', em: 'todos' }], fim: true }
      ]
    },
    talia: {
      txt: [
        'Tália espera nos degraus do mar. — Desço depois do Tributo — diz. — Ela fica fraca depois de chorar dez vezes. Quem desce comigo passa como escolta, e ninguém pergunta. — Ela respira fundo. — Mas eu quero uma coisa. Na próxima lua, o nome da Mira não sai do jarro. Eu troco o papel. Sai outro.',
        '— Eu sei o que isso quer dizer. Outra criança vai no lugar dela. Quero que vocês saibam também, e que concordem. Não quero carregar isso sozinha.'
      ],
      extra: [{ se: { semFlag: 'i_veu_talia' }, txt: 'Antes, ela explica: é a sacerdotisa que sorteia as crianças há doze anos, e a sobrinha dela, Mira, de oito anos, está no jarro da Ilha do Farol.' }],
      fx: [{ flag: 'i_veu_talia' }],
      op: [
        { t: 'Concordar com a troca', fx: [{ trevas: 1, em: 'lider' }], ir: 'talia_ok' },
        { t: 'Recusar a troca e pedir a ajuda dela assim mesmo', teste: { per: 'persuasao', cd: 16 }, ok: 'talia_vergonha', falha: 'talia_nao' },
        { t: 'Desistir de descer com ela', ir: 'escolha' }
      ]
    },
    talia_ok: {
      txt: [
        'Tália agradece sem sorrir. — Ela nunca tira a adaga do peito — diz, como se fosse um presente. — Só quando corta as cordas no Salão das Pedras, e depois que chora ela fica com a mão fraca, fechada em volta do cabo. Se alguém quisesse tirar aquilo dela, seria logo depois do Tributo, no Trono. Eu não estou dizendo nada. Estou falando do tempo.',
        'Na lua nova seguinte, numa ilha qualquer, sai do jarro o nome de uma menina que não é Mira.'
      ],
      fx: [{ flag: 'i_veu_talia_lado' }, { flag: 'i_veu_lado' }, { flag: 'i_veu_dica_adaga' }, { rep: 'veu', v: 1 }, { missao: 'i_veu', etapa: 4 }, { xp: 400 }],
      op: [
        { t: 'Esperar a vigília nos degraus do mar', fim: true },
        { t: 'Perguntar o nome da menina que saiu no lugar', fim: true }
      ]
    },
    talia_vergonha: {
      txt: [
        'Tália fica muito tempo calada. Depois rasga o papel que tinha escrito, o que trocava os nomes, e joga os pedaços no mar. — Vocês me envergonharam — diz. — Que bom. Desço com vocês. O nome da Mira fica no jarro, como os outros. Que o jarro decida.',
        'Ela acrescenta, mais baixo: — A adaga. Ela só solta o cabo depois que chora. Logo depois do Tributo, no Trono. Eu não disse nada.'
      ],
      fx: [{ flag: 'i_veu_talia_lado' }, { flag: 'i_veu_lado' }, { flag: 'i_veu_dica_adaga' }, { rep: 'povo', v: 1 }, { missao: 'i_veu', etapa: 4 }, { xp: 500 }],
      op: [
        { t: 'Esperar a vigília nos degraus do mar', fim: true },
        { t: 'Agradecer a ela pela coragem', fim: true }
      ]
    },
    talia_nao: {
      txt: '— Então não — diz Tália, e se levanta. — Eu não sou corajosa. Só estou cansada. Voltem quando quiserem pagar o preço, ou quando tiverem outro caminho.',
      op: [
        { t: 'Pensar em outro caminho', ir: 'escolha' },
        { t: 'Ir embora dos degraus', fim: true }
      ]
    },
    coroa: {
      txt: [
        'Na noite seguinte, a capela sem sino da Ilha dos Sinos Mudos está cheia de mães, como sempre. Os cavaleiros de coral esperam na praia, com água pela cintura, prontos. O grupo sobe o morro na frente.',
        'Nhara vê quem entra e, atrás, as armaduras de coral. Entende tudo de uma vez. Não pega o arpão. Só diz, em voz alta, para todas: — Ninguém corre. Quem correr, eles pegam o filho.'
      ],
      op: [
        { t: 'Abrir a porta da capela para os cavaleiros', fx: [{ trevas: 1, em: 'todos' }, { trevas: 1, em: 'lider' }], ir: 'entrega' },
        { t: 'Desistir no último instante e mandar os cavaleiros embora', fx: [{ rep: 'veu', v: -1 }], ir: 'escolha' }
      ]
    },
    entrega: {
      txt: [
        'As Mães Sem Sino descem o morro em fila, sem amarras, entre os cavaleiros. No Palácio Afogado, na lua nova seguinte, não há crianças na barca da Ilha dos Sinos. Há doze mulheres, cada uma com uma pedra no colo. Morwenna se ajoelha diante de cada uma, diz o nome, corta a corda. Chora menos do que pelas crianças.',
        'A Imperatriz entrega ao grupo a Concha de Passagem: uma concha espiral de nácar escuro, que soa como o fundo do mar quando se encosta no ouvido.'
      ],
      extra: [{ se: { semFlag: 'i_veu_sineiro_expulso' }, txt: 'O homem de cinza não estava na capela naquela noite. Ninguém sabe como ele soube.' }],
      fx: [{ flag: 'i_veu_coroa' }, { flag: 'i_veu_lado' }, { flag: 'i_veu_maes_entregues' }, { rep: 'veu', v: 3 }, { rep: 'povo', v: -3 }, { missao: 'i_veu', etapa: 4 }, { ouro: 250 }, { xp: 400 }, { log: 'As Mães Sem Sino foram entregues ao Tributo. O grupo recebeu a Concha de Passagem.' }],
      op: [
        { t: 'Pegar a Concha e ir embora', fim: true },
        { t: 'Ouvir a Concha antes de guardá-la', fx: [{ cond: 'amedrontado', em: 'ator' }], fim: true }
      ]
    }
  }
});

/* ---------- 8. A descida e o Quarto de Coral ---------- */
C.cena('i_veu_descida', {
  t: 'A Descida ao Trono da Maré',
  nos: {
    ini: {
      txt: [
        'Abaixo do Salão das Pedras, o Palácio Afogado continua descendo, e a água sobe. Primeiro até a cintura, depois até o peito. Os corredores de coral ficam estreitos e escuros, e as velas debaixo d\'água vão ficando raras. Há bolsões de ar nos tetos, onde dá para respirar com o rosto colado na pedra.',
        'Lá embaixo, muito embaixo, uma luz pálida. E um som: alguém chamando, sempre a mesma palavra, abafada pela água.'
      ],
      extra: [
        { se: { nao: { nivel: 6 } }, txt: 'O frio da água entra nos ossos como faca. Gente pouco calejada não volta daqui.' },
        { se: { semFlag: 'i_veu_lado' }, txt: 'Sem o túnel do portão, sem a vigília de Tália e sem a Concha, não há caminho que desça até o fundo sem afogar quem tenta.' }
      ],
      op: [
        { t: 'Descer pelo túnel do portão de mar, ao lado da barca afundada', se: { flag: 'i_veu_maes_lado' }, mostrar: 'Só a barca afundada no portão abriria esse túnel.', ir: 'tunel' },
        { t: 'Descer como escolta da vigília de Tália', se: { flag: 'i_veu_talia_lado' }, mostrar: 'A vigília da herdeira só leva quem ela aceitar.', ir: 'vigilia' },
        { t: 'Levar a Concha de Passagem ao ouvido', se: { flag: 'i_veu_coroa' }, mostrar: 'A Concha de Passagem tem preço, e quem cobra é a Imperatriz.', ir: 'concha' },
        { t: 'Mergulhar até onde o fôlego der e voltar', fx: [{ dano: '2d6', t: 'cont', em: 'todos' }], fim: true },
        { t: 'Voltar para cima', fim: true }
      ]
    },
    tunel: {
      txt: 'O túnel do portão desce em espiral, cheio de água até o teto, com pedaços da barca afundada boiando. Quem nada ali sente mãos: os remadores afogados da barca ainda estão lá dentro, presos no casco, e alguns se soltaram. Atrás deles, sahuagins que vieram ver o que entupiu o portão.',
      op: [
        { t: 'Abrir caminho debaixo d\'água', luta: { inim: [['sahuagin', 2], ['afogado', 1]], ok: 'corredor', fuga: 'sobe' } },
        { t: 'Nadar por cima deles sem lutar', teste: { atr: 'des', cd: 15, quem: 'grupo' }, ok: 'corredor', falha: 'corredor', falhaFx: [{ dano: '3d6', t: 'cont', em: 'todos' }] }
      ]
    },
    vigilia: {
      txt: 'Tália desce na frente, com uma vela que queima debaixo d\'água, por uma escada estreita que só as sacerdotisas usam. A água pesa como chumbo. Ela não fala. De vez em quando para e espera, sem olhar para trás.',
      op: [
        { t: 'Aguentar a descida sem soltar o ar', teste: { sv: 'con', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '2d8', t: 'cont' }], ok: 'corredor', falha: 'corredor' },
        { t: 'Pedir a Tália que pare num bolsão de ar', teste: { per: 'persuasao', cd: 12 }, ok: 'corredor', falha: 'corredor', falhaFx: [{ dano: '1d8', t: 'cont', em: 'todos' }] }
      ]
    },
    concha: {
      txt: 'A Concha soa como o fundo do mar, e a água obedece. Abre-se diante do grupo como uma cortina, formando um corredor de ar entre paredes líquidas. Do outro lado das paredes, rostos de afogados acompanham a passagem, colados à água como a um vidro.',
      op: [
        { t: 'Seguir pelo corredor de ar sem olhar para os lados', ir: 'corredor' },
        { t: 'Olhar os rostos da água', fx: [{ cond: 'amedrontado', em: 'aleatorio' }], ir: 'corredor' }
      ]
    },
    sobe: {
      txt: '{Voces} volta{m} para cima engasgando, com a luz das velas parecendo o sol. Lá embaixo, a palavra continua sendo chamada.',
      op: [
        { t: 'Recuperar o fôlego no Salão das Pedras', fim: true },
        { t: 'Sair do palácio', fim: true }
      ]
    },
    corredor: {
      txt: 'No fundo, antes da luz pálida, o corredor se divide. À direita, uma porta de coral fechada com correntes de coral, de onde vem a voz que chama. À esquerda, a luz, e um frio que não é de água. Não há como chegar ao Trono sem passar diante da porta.',
      op: [
        { t: 'Abrir a porta das correntes', ir: 'quarto' },
        { t: 'Escutar primeiro o que a voz diz', ir: 'escuta' }
      ]
    },
    escuta: {
      txt: 'De perto, a palavra fica clara. Não é um nome. É um pedido, repetido por alguém que já esqueceu quantas vezes repetiu: — Deixa. Deixa. Deixa.',
      op: [
        { t: 'Abrir a porta', ir: 'quarto' },
        { t: 'Bater antes de abrir', ir: 'quarto' }
      ]
    },
    quarto: {
      txt: [
        'O Quarto de Coral é pequeno e seco, a única sala seca do fundo do palácio. Nas paredes, desenhos de criança riscados no coral, muito antigos: um barco, um castelo, uma mulher de coroa. No meio, preso à parede por correntes de coral que cresceram em volta dos pulsos e dos tornozelos, há um rapaz.',
        'Tem uns vinte anos e está morto há muito mais tempo do que isso. A pele é cinza, os olhos são nublados, o coral subiu pelas pernas até os joelhos. Veste os restos de uma túnica de príncipe com uma onda coroada bordada no peito, um brasão que não existe em nenhum reino de Vaelmor. Ele vira a cabeça devagar, com um estalo de coral partindo, e olha para os visitantes com uma educação antiga.',
        '— Faz muito tempo que ninguém entra aqui além dela — diz. — Eu me chamo Edrin. Sou filho dela.',
        '— Eu morri de febre, aos vinte anos, num mundo que acabou antes deste começar. A Morte veio me buscar. Eu vi: era uma só, e era bonita, e eu queria ir. Minha mãe estava ao lado da cama com uma adaga na mão. Ela não deixou. Ela cortou a Morte em pedaços, para que nenhum pedaço fosse grande o bastante para me levar.',
        '— Eu fui o primeiro que não morreu. O primeiro Inquieto. Todos os mortos que andam no mundo andam porque ela não quis me perder. — Ele olha para as correntes. — A adaga que ela usa no peito é a mesma. A Adaga do Primeiro Corte. Só ela pode me dar a morte de volta. Ela nunca vai usar. Ela vem aqui toda noite, segura a minha mão, e chora. Menos por mim. Por mim ela nunca chorou: eu nunca fui embora.'
      ],
      fx: [{ flag: 'i_veu_edrin' }, { log: 'No fundo do Palácio Afogado: Edrin, filho de Morwenna, o primeiro Inquieto. Ela cortou a Morte com a Adaga do Primeiro Corte para não perdê-lo.' }],
      op: [
        { t: 'Prometer a Edrin que vai trazer a adaga', fx: [{ flag: 'i_veu_promessa_edrin' }], ir: 'porta_trono' },
        { t: 'Tentar dar a ele a morte com as próprias armas', ir: 'tentativa' },
        { t: 'Perguntar por que ela o mantém acorrentado', ir: 'correntes' }
      ]
    },
    tentativa: {
      txt: 'A lâmina entra. Edrin fecha os olhos, esperançoso, e espera. Nada acontece. A ferida fica aberta, sem sangue, e começa a fechar devagar, com um barulho de coral crescendo. Ele abre os olhos. — Eu sei — diz, quase pedindo desculpas. — Todo mundo tenta. Obrigado por tentar.',
      op: [
        { t: 'Prometer que vai trazer a adaga', fx: [{ flag: 'i_veu_promessa_edrin' }], ir: 'porta_trono' },
        { t: 'Sair do quarto sem prometer nada', ir: 'porta_trono' }
      ]
    },
    correntes: {
      txt: '— Porque eu tentei ir para o mar — diz Edrin. — Muitas vezes. Entrei na água e afundei e afundei, e o mar não me quis. O mar não quer quem não morreu. Ela me acorrentou para que eu parasse de tentar. E para ter onde vir chorar.',
      op: [
        { t: 'Prometer que vai trazer a adaga', fx: [{ flag: 'i_veu_promessa_edrin' }], ir: 'porta_trono' },
        { t: 'Sair do quarto em silêncio', ir: 'porta_trono' }
      ]
    },
    porta_trono: {
      txt: 'Atrás da porta das correntes, a voz volta a chamar, baixinho. Do outro lado do corredor, a luz pálida espera, e com ela a Imperatriz Afogada, sentada no fundo do próprio palácio.',
      fx: [{ flag: 'i_veu_no_fundo' }],
      op: [
        { t: 'Ir até a luz', fx: [{ missao: 'i_veu', etapa: 5 }, { xp: 400 }], cena: 'i_veu_trono' },
        { t: 'Ir até a luz com a arma na mão', fx: [{ missao: 'i_veu', etapa: 5 }, { xp: 400 }], cena: 'i_veu_trono' }
      ]
    }
  }
});

/* ---------- 9. O confronto ---------- */
C.cena('i_veu_trono', {
  t: 'O Trono da Maré',
  nos: {
    ini: {
      txt: [
        'O Trono da Maré fica no lugar onde o palácio acaba e começa o leito do mar. É uma sala redonda, de chão de areia preta, e não tem paredes: em volta dela, a água do mar fica de pé, como uma parede de vidro escuro. Do outro lado da água há rostos. Milhares. Colados à superfície como a uma janela, de olhos abertos, esperando.',
        'Morwenna está sentada no centro, num trono de coral mais velho que todos os outros, com a água até o pescoço, saída de lugar nenhum. A adaga de coral negro brilha no peito dela. — Vocês falaram com ele — diz. Não é pergunta.',
        '— Sim. Fui eu. Eu cortei a Morte em dez, com esta adaga, para que ela não levasse o meu filho. E o mundo acabou por isso. O que veio depois, este Vaelmor, nasceu sem chão, e quatro de nós fizeram pacto para segurar o que sobrou. Eu seguro o Véu: a pele entre os vivos e os mortos. Não nas ilhas. Em toda parte. Os mortos que andam em Brumafunda, em Durnhal, nas estradas, são os que passam pelos furos. Se eu cair, o Véu rasga inteiro.',
        '— O Véu se costura com luto. O luto mais forte do mundo é o de uma mãe que perde um filho. O meu nunca veio, porque eu não deixei o meu ir. Então eu pago com o das outras. Uma criança por ilha por lua, contra todos os mortos de mil anos saindo do mar de uma vez: os avós de vocês, os inimigos de vocês, cada criança de cada Tributo, todos ao mesmo tempo, e com fome. Eu faço essa conta toda lua nova, há mil anos. Façam a de vocês.'
      ],
      extra: [
        { se: { flag: 'i_veu_maes_lado' }, txt: '— O portão de mar está entupido com a minha barca — acrescenta ela. — As mães. Na próxima lua eu cobro o dobro, e elas sabem.' },
        { se: { flag: 'i_veu_talia_lado' }, txt: 'Tália está parada na beira da areia, com o pano de enxugar o rosto da Imperatriz nas mãos, e não se mexe.' },
        { se: { flag: 'i_veu_coroa' }, txt: '— Meus caçadores de mães. Vieram buscar mais alguma coisa?' },
        { se: { flag: 'i_veu_nomes' }, txt: 'Os dez nomes do Salão das Pedras continuam na boca de quem os guardou.' }
      ],
      fx: [{ log: 'Morwenna, a Afogada, é um dos quatro Pilares: ela sustenta o Véu entre vivos e mortos no mundo inteiro. Foi ela quem cortou a Morte em dez.' }],
      op: [
        { t: 'Pôr a mão na arma', ir: 'escolha' },
        { t: 'Olhar os rostos do outro lado da água', fx: [{ cond: 'amedrontado', em: 'aleatorio' }], ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'A água em volta da sala respira. A adaga sobe e desce no peito da Imperatriz, no ritmo dela.',
      op: [
        { t: 'Lutar contra a Imperatriz Afogada', se: { semFlag: 'i_veu_maes_lado' }, luta: { inim: [['imp_veu', 1], ['afogado_real', 1]], ok: 'vencida', fuga: 'fuga', derrota: 'derrota', titulo: 'O Trono da Maré' } },
        { t: 'Lutar contra a Imperatriz Afogada', se: { flag: 'i_veu_maes_lado' }, luta: { inim: [['imp_veu', 1]], ok: 'vencida', fuga: 'fuga', derrota: 'derrota', titulo: 'O Trono da Maré' } },
        { t: 'Tentar tirar a Adaga do peito dela', teste: { per: 'prestidigitacao', cd: 20 }, ok: 'roubou', falha: 'pego_roubo' },
        { t: 'Tirar a Adaga logo depois que ela chorar, como Tália ensinou', se: { flag: 'i_veu_dica_adaga' }, teste: { per: 'prestidigitacao', cd: 16 }, ok: 'roubou', falha: 'pego_roubo' },
        { t: '[Ladino] Tirar a Adaga como quem tira uma bolsa num mercado', se: { classe: 'ladino' }, teste: { per: 'prestidigitacao', cd: 17 }, ok: 'roubou', falha: 'pego_roubo' },
        { t: 'Pedir a ela que deixe Edrin morrer', se: { semFlag: 'i_veu_pediu' }, fx: [{ flag: 'i_veu_pediu' }], ir: 'pedido' },
        { t: 'Ajoelhar na areia e servir à Imperatriz', ir: 'alianca' },
        { t: 'Voltar para cima', fim: true }
      ]
    },
    pedido: {
      txt: [
        '— Vocês acham que eu não sei que ele pede? — diz Morwenna, e a água em volta treme. — Ele pede toda noite. Deixa. Deixa. Mil anos de deixa.',
        '— Se ele for, o luto vem. Mil anos de luto de uma vez. Eu não sei se aguento. E se eu não aguentar, quem segura o Véu?'
      ],
      op: [
        { t: 'Dizer a ela os dez nomes das crianças do Poço, um por um', se: { flag: 'i_veu_nomes' }, mostrar: 'Faltaria lembrar a ela de quem ela já chorou.', teste: { per: 'persuasao', cd: 18 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Dizer a ela que o luto dela, se ela deixar, basta para costurar o Véu', se: { flag: 'i_veu_viu_luto' }, mostrar: 'Seria preciso ter visto de perto o que ela sente no Salão das Pedras.', teste: { per: 'persuasao', cd: 18 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Pôr na mão dela a concha da criança da Ilha dos Sinos', se: { flag: 'i_veu_concha' }, teste: { per: 'persuasao', cd: 18 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Lembrar que Gorm também pede para ir, há trezentos anos', se: { flag: 'i_veu_gorm_quer_ir' }, teste: { per: 'persuasao', cd: 20 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Insistir só por Edrin', teste: { per: 'persuasao', cd: 22 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Desistir do pedido', ir: 'escolha' }
      ]
    },
    recusa: {
      txt: '— Não — diz Morwenna, e fecha os olhos. — Mil anos eu disse não. Não vai ser hoje que eu aprendo a dizer outra coisa.',
      op: [
        { t: 'Calar', ir: 'escolha' },
        { t: 'Dizer que ela não salvou o filho: só o acorrentou', ir: 'escolha' }
      ]
    },
    reforma: {
      txt: [
        'Morwenna fica muito tempo em silêncio. Os rostos do outro lado da água esperam. Depois ela tira a adaga de coral do peito, com a mão tremendo, e a estende, pelo cabo, para {ator}.',
        '— Eu não consigo — diz. — Mil anos, e eu não consigo. Faz você. Eu seguro a mão dele.'
      ],
      op: [
        { t: 'Pegar a Adaga e ir com ela até o Quarto de Coral', fx: [{ item: 'adaga_corte' }, { flag: 'adaga_obtida' }], ir: 'consente' },
        { t: 'Pegar a Adaga e pedir que ela vá na frente', fx: [{ item: 'adaga_corte' }, { flag: 'adaga_obtida' }], ir: 'consente' }
      ]
    },
    roubou: {
      txt: [
        'A Adaga sai do peito dela no instante em que ela fecha os olhos depois de chorar. É fria como água funda e pesa muito mais do que deveria, como se carregasse o peso de tudo o que cortou. A Adaga do Primeiro Corte.',
        'Morwenna grita. A parede de água em volta da sala treme, e os rostos se apertam contra ela, como uma multidão contra um portão.'
      ],
      fx: [{ item: 'adaga_corte' }, { flag: 'adaga_obtida' }, { xp: 500 }, { log: 'O grupo tirou a Adaga do Primeiro Corte do peito de Morwenna.' }],
      op: [
        { t: 'Lutar contra ela, agora de mãos nuas', luta: { inim: [['i_morwenna_sem_adaga', 1]], ok: 'vencida_sem', fuga: 'fuga', derrota: 'derrota_roubo', titulo: 'O Trono da Maré' } },
        { t: 'Correr até o Quarto de Coral com a Adaga', ir: 'edrin_faca' },
        { t: 'Fugir do palácio com a Adaga', ir: 'levou' },
        { t: 'Devolver a Adaga', ir: 'devolveu' }
      ]
    },
    pego_roubo: {
      txt: 'A mão de Morwenna fecha no pulso de {ator} antes que os dedos alcancem o cabo. É fria como a de um afogado e forte como a maré. Onde ela aperta, a pele fica cinza.',
      fx: [{ dano: '3d6', t: 'necro', em: 'ator' }],
      op: [
        { t: 'Lutar contra ela', luta: { inim: [['imp_veu', 1], ['afogado_real', 1]], ok: 'vencida', fuga: 'fuga', derrota: 'derrota', titulo: 'O Trono da Maré' } },
        { t: 'Soltar e recuar', ir: 'escolha' }
      ]
    },
    edrin_faca: {
      txt: [
        'No Quarto de Coral, Edrin vê a Adaga e para de pedir. Pela primeira vez em mil anos, não diz deixa. Só sorri.',
        'Atrás, pingando, chega Morwenna, de vestido grudado no corpo, sem a água até o pescoço, pequena como nunca pareceu. — Não — diz. — Por favor. Não.'
      ],
      op: [
        { t: 'Dar a Edrin a morte, agora', ir: 'edrin_morre' },
        { t: 'Esperar que ela diga sim', teste: { per: 'persuasao', cd: 16 }, ok: 'consente', falha: 'nega' },
        { t: 'Devolver a Adaga a ela', ir: 'devolveu' }
      ]
    },
    nega: {
      txt: '— Nunca — diz Morwenna, de joelhos na porta do quarto. — Nunca. Ele é tudo o que sobrou do mundo que eu acabei.',
      op: [
        { t: 'Dar a Edrin a morte assim mesmo', ir: 'edrin_morre' },
        { t: 'Devolver a Adaga a ela', ir: 'devolveu' }
      ]
    },
    consente: {
      txt: 'Morwenna entra no quarto e segura a mão do filho, como faz toda noite. Desta vez não chora. Olha para ele como quem olha uma coisa pela última vez, para lembrar direito. — Pode — diz ela, para {ator}. E depois, para Edrin: — Vai.',
      op: [
        { t: 'Usar a Adaga', fx: [{ dano: '4d10', t: 'necro', em: 'ator' }, { imp: 'veu', v: 'reformado' }, { missao: 'i_veu', fim: 'concluida' }, { rep: 'povo', v: 3 }, { rep: 'veu', v: 1 }, { xp: 2000 }, { log: 'Morwenna deixou o filho morrer. Edrin, o primeiro Inquieto, morreu de verdade com a Adaga do Primeiro Corte, e o luto da mãe costurou o Véu. O Tributo das Marés acabou.' }], ir: 'reforma_quarto' },
        { t: 'Dizer a Edrin o próprio nome antes, para que ele vá ouvindo', fx: [{ dano: '4d10', t: 'necro', em: 'ator' }, { imp: 'veu', v: 'reformado' }, { missao: 'i_veu', fim: 'concluida' }, { rep: 'povo', v: 3 }, { rep: 'veu', v: 1 }, { xp: 2000 }, { log: 'Morwenna deixou o filho morrer. Edrin, o primeiro Inquieto, morreu de verdade com a Adaga do Primeiro Corte, e o luto da mãe costurou o Véu. O Tributo das Marés acabou.' }], ir: 'reforma_quarto' }
      ]
    },
    reforma_quarto: {
      txt: [
        'A Adaga entra sem esforço, como se soubesse o caminho. A dor que sobe pelo braço de {ator} é antiga, a dor de mil anos de uma coisa que devia ter acontecido e não aconteceu. Edrin suspira. As correntes de coral se desfazem em areia. O corpo dele fica leve, depois fica quieto. Depois fica morto. Morto de verdade, a primeira morte inteira desde o Primeiro Mundo.',
        'E então o luto chega. Morwenna grita, um grito sem fundo que o palácio inteiro escuta, e a parede de água em volta do Trono escurece e engrossa, como pele que fecha uma ferida. Os rostos do outro lado vão ficando mais longe, mais longe, até sumirem no escuro.',
        'Quando ela consegue falar de novo, diz só isto: — Não vou mais precisar das pedras. — Mas o Véu, enquanto costura, afina. Na próxima lua nova, por uma noite, os mortos das ilhas vão andar. Ela avisa. Esse é o preço.'
      ],
      op: [
        { t: 'Deixar a mãe sozinha com o filho e subir', fim: true },
        { t: 'Ficar com ela até o grito acabar', fim: true }
      ]
    },
    edrin_morre: {
      txt: [
        'A Adaga entra sem esforço. Edrin diz obrigado, e é a última coisa que diz. As correntes de coral se desfazem em areia, e ele morre de verdade, a primeira morte inteira desde o Primeiro Mundo, com a mãe gritando na porta.',
        'O luto chega do mesmo jeito. Não pede licença. A parede de água do Trono escurece e engrossa, e os rostos do outro lado se afastam. Morwenna fica de joelhos na areia por muito tempo. Quando levanta, olha para o grupo com um ódio que vai durar o que durar o mar. — O Véu está costurado com o meu luto agora — diz. — Não preciso mais das pedras. Saiam do meu mar. E não voltem.',
        'Na próxima lua nova, enquanto o Véu termina de fechar, os mortos das ilhas vão andar por uma noite. Ela não avisa ninguém. Que descubram.'
      ],
      fx: [{ dano: '4d10', t: 'necro', em: 'escolher' }, { imp: 'veu', v: 'reformado' }, { missao: 'i_veu', fim: 'concluida' }, { rep: 'veu', v: -4 }, { rep: 'povo', v: 2 }, { xp: 2000 }, { log: 'Edrin, o primeiro Inquieto, morreu de verdade com a Adaga do Primeiro Corte, contra a vontade da mãe. O luto de Morwenna costurou o Véu, e o Tributo acabou.' }],
      op: [
        { t: 'Subir sem olhar para trás', fim: true },
        { t: 'Dizer a ela que ele agradeceu', fim: true }
      ]
    },
    levou: {
      txt: 'A fuga pelo palácio alagado é uma corrida contra a água, que sobe atrás do grupo como um bicho. Lá em cima, no barco, a Adaga continua fria. Do fundo do mar vem a voz de Morwenna, por baixo das ondas, de todos os lados: — O mar lembra. Toda água em que vocês entrarem vai lembrar.',
      fx: [{ flag: 'i_veu_maldicao' }, { rep: 'veu', v: -3 }],
      op: [
        { t: 'Remar para longe do palácio', fim: true },
        { t: 'Olhar para a água e não ter medo', fx: [{ cond: 'amedrontado', em: 'aleatorio' }], fim: true }
      ]
    },
    devolveu: {
      txt: 'Morwenna pega a Adaga de volta e a aperta contra o peito, como uma criança aperta um brinquedo que tentaram tirar dela. Não agradece. Mas o olhar dela muda: agora ela sabe que alguém poderia ter feito e não fez.',
      fx: [{ tira: 'adaga_corte' }, { limpa: 'adaga_obtida' }, { rep: 'veu', v: 1 }],
      op: [
        { t: 'Voltar ao Trono e pensar em outra coisa', ir: 'escolha' },
        { t: 'Subir sem dizer nada', fim: true }
      ]
    },
    vencida: {
      txt: [
        'Morwenna cai de joelhos na areia preta, com o peito aberto e uma água escura escorrendo pela ferida em vez de sangue. A parede de água em volta do Trono treme e se enruga, e os rostos do outro lado empurram.',
        '— Se eu morrer, o Véu rasga — diz ela. — Ou alguém senta no meu lugar e chora no meu lugar, para sempre. Ou alguém deixa o meu filho ir, e o meu luto segura tudo. Escolham depressa. A água não espera.'
      ],
      op: [
        { t: 'Matar Morwenna e deixar o Véu rasgar', fx: [{ imp: 'veu', v: 'morto' }, { sino: 1 }, { item: 'adaga_corte' }, { flag: 'adaga_obtida' }, { missao: 'i_veu', fim: 'concluida' }, { ouro: 400 }, { xp: 2000 }, { rep: 'veu', v: -4 }, { log: 'Morwenna, a Afogada, morreu, e o Véu entre vivos e mortos rasgou. O grupo ficou com a Adaga do Primeiro Corte.' }], ir: 'morte' },
        { t: 'Matar Morwenna e sentar no trono dela: alguém do grupo segura o Véu', fx: [{ imp: 'veu', v: 'coroado', em: 'escolher' }, { item: 'adaga_corte' }, { flag: 'adaga_obtida' }, { missao: 'i_veu', fim: 'concluida' }, { ouro: 400 }, { xp: 2000 }, { log: 'Morwenna, a Afogada, morreu. {ator} sentou no Trono da Maré e se tornou o novo Pilar do Véu. O grupo ficou com a Adaga do Primeiro Corte.' }], ir: 'coroa' },
        { t: 'Poupá-la, se ela deixar Edrin morrer', teste: { per: 'intimidacao', cd: 17 }, ok: 'reforma', falha: 'vencida_recusa' }
      ]
    },
    vencida_recusa: {
      txt: '— Ameaça não faz uma mãe soltar o filho — diz Morwenna, e cospe água escura na areia. — Nem mil anos fizeram. Acabem com isso.',
      op: [
        { t: 'Matar Morwenna e deixar o Véu rasgar', fx: [{ imp: 'veu', v: 'morto' }, { sino: 1 }, { item: 'adaga_corte' }, { flag: 'adaga_obtida' }, { missao: 'i_veu', fim: 'concluida' }, { ouro: 400 }, { xp: 2000 }, { rep: 'veu', v: -4 }, { log: 'Morwenna, a Afogada, morreu, e o Véu entre vivos e mortos rasgou. O grupo ficou com a Adaga do Primeiro Corte.' }], ir: 'morte' },
        { t: 'Matar Morwenna e sentar no trono dela: alguém do grupo segura o Véu', fx: [{ imp: 'veu', v: 'coroado', em: 'escolher' }, { item: 'adaga_corte' }, { flag: 'adaga_obtida' }, { missao: 'i_veu', fim: 'concluida' }, { ouro: 400 }, { xp: 2000 }, { log: 'Morwenna, a Afogada, morreu. {ator} sentou no Trono da Maré e se tornou o novo Pilar do Véu. O grupo ficou com a Adaga do Primeiro Corte.' }], ir: 'coroa' }
      ]
    },
    vencida_sem: {
      txt: [
        'Sem a Adaga, Morwenna luta com as unhas e com o mar, e o mar perde. Ela cai de joelhos na areia preta, com o vestido rasgado e água escura escorrendo das feridas. A parede de água em volta do Trono se enruga, e os rostos empurram.',
        '— Se eu morrer, o Véu rasga — diz ela. — Ou alguém senta no meu lugar. Ou alguém usa essa adaga no meu filho, e o meu luto segura tudo. Escolham.'
      ],
      op: [
        { t: 'Matar Morwenna e deixar o Véu rasgar', fx: [{ imp: 'veu', v: 'morto' }, { sino: 1 }, { missao: 'i_veu', fim: 'concluida' }, { ouro: 400 }, { xp: 2000 }, { rep: 'veu', v: -4 }, { log: 'Morwenna, a Afogada, morreu, e o Véu entre vivos e mortos rasgou. O grupo ficou com a Adaga do Primeiro Corte.' }], ir: 'morte' },
        { t: 'Matar Morwenna e sentar no trono dela: alguém do grupo segura o Véu', fx: [{ imp: 'veu', v: 'coroado', em: 'escolher' }, { missao: 'i_veu', fim: 'concluida' }, { ouro: 400 }, { xp: 2000 }, { log: 'Morwenna, a Afogada, morreu. {ator} sentou no Trono da Maré e se tornou o novo Pilar do Véu. O grupo ficou com a Adaga do Primeiro Corte.' }], ir: 'coroa' },
        { t: 'Levá-la até o Quarto de Coral e fazer ela escolher', ir: 'edrin_faca' }
      ]
    },
    morte: {
      txt: [
        'Morwenna morre de olhos abertos, olhando para cima, para onde fica o Quarto de Coral. Não para de se mexer logo: a mão procura alguma coisa na areia por muito tempo. Mas o Véu sabe.',
        'A parede de água em volta do Trono se rasga de cima a baixo como pano velho. O mar entra na sala, e com ele entram eles: os afogados de mil anos, os mortos de todas as luas, uma multidão pálida que passa pelo grupo sem olhar, subindo, subindo, para o palácio, para as ilhas, para o continente. Não atacam. Têm pressa de chegar a algum lugar.',
        'Longe dali, em Vau-das-Lápides, os mortos do cemitério levantam todos na mesma noite. Em Ferrumgard, em Coração-de-Seiva, na Cidade dos Mil Espelhos, as covas se mexem. O Véu do mundo rasgou.'
      ],
      op: [
        { t: 'Descer ao Quarto de Coral e dar a Edrin a morte com a Adaga', ir: 'edrin_fim' },
        { t: 'Subir antes que a água tome o palácio', fim: true },
        { t: 'Deixar Edrin acorrentado e ir embora', fim: true }
      ]
    },
    coroa: {
      txt: [
        'Quando {ator} senta no Trono da Maré, a água sobe sozinha até o pescoço, fria, salgada, e fica ali. Do outro lado da parede de água, os rostos se viram todos para o novo Pilar, ao mesmo tempo, esperando.',
        'O Véu fala sem voz, por dentro dos ossos: ele se costura com luto. Qual luto, e de quem, é coisa que a água vai perguntar a {ator} a cada lua nova, daqui até o fim.'
      ],
      op: [
        { t: 'Mandar que alguém dê a Edrin a morte com a Adaga', ir: 'edrin_fim' },
        { t: 'Ficar no trono, sentindo a água', fim: true },
        { t: 'Pedir aos companheiros que subam e não voltem', fim: true }
      ]
    },
    edrin_fim: {
      txt: 'No Quarto de Coral, Edrin vê a Adaga e para de pedir. — Obrigado — diz, antes que alguém faça qualquer coisa. A Adaga entra sem esforço. As correntes de coral se desfazem em areia, e o primeiro Inquieto do mundo morre de verdade, sem ninguém para chorar por ele. Ou quase ninguém.',
      fx: [{ flag: 'i_veu_edrin_morto' }, { dano: '2d10', t: 'necro', em: 'escolher' }, { rep: 'igreja', v: 2 }],
      op: [
        { t: 'Fechar os olhos dele', fim: true },
        { t: 'Subir sem olhar para trás', fim: true }
      ]
    },
    alianca: {
      txt: [
        '— Então sejam a minha guarda nas ilhas — diz Morwenna. — Escoltem a barca. Afastem as mães que conspiram e os homens de cinza que rezam pelo fim. Vocês viram o que está do outro lado da água. Sabem por que eu faço o que faço.',
        'Ela estende a mão para fora da água, segurando um tridente de coral negro, de pontas finas como agulha. — Um presente do mar. O mar é generoso com quem o serve.'
      ],
      fx: [{ imp: 'veu', v: 'aliado' }, { missao: 'i_veu', fim: 'concluida' }, { item: 'tridente_mares' }, { rep: 'veu', v: 3 }, { rep: 'povo', v: -2 }, { trevas: 1, em: 'todos' }, { xp: 1600 }, { log: 'O grupo jurou servir a Morwenna, a Afogada. O Tributo das Marés continua.' }],
      op: [
        { t: 'Pedir a Adaga como selo da aliança', teste: { per: 'persuasao', cd: 20 }, ok: 'alianca_adaga', falha: 'alianca_nao' },
        { t: 'Aceitar o tridente e subir', fim: true },
        { t: 'Perguntar o que vai ser de Edrin', ir: 'alianca_edrin' }
      ]
    },
    alianca_adaga: {
      txt: 'Morwenna olha para a Adaga no próprio peito por muito tempo. Depois a solta da corrente e a entrega, pelo cabo. — Corte quem tentar tocar o Último Sino — diz. — E nunca, nunca, use no meu filho. Se usar, eu saberei, e o mar inteiro vai saber.',
      fx: [{ item: 'adaga_corte' }, { flag: 'adaga_obtida' }, { flag: 'i_veu_jurou_edrin' }],
      op: [
        { t: 'Jurar que nunca vai usar nele', fim: true },
        { t: 'Guardar a Adaga sem jurar nada', fim: true }
      ]
    },
    alianca_nao: {
      txt: '— Não — diz Morwenna, e a mão dela fecha sobre o cabo. — Isto não sai do meu peito enquanto eu tiver peito.',
      op: [
        { t: 'Subir com o tridente', fim: true },
        { t: 'Pedir desculpas pela ousadia', fx: [{ rep: 'veu', v: 1 }], fim: true }
      ]
    },
    alianca_edrin: {
      txt: '— Ele fica — diz Morwenna. — Ele sempre fica. — E, pela primeira vez, a voz dela falha.',
      op: [
        { t: 'Subir com o tridente', fim: true },
        { t: 'Passar diante do Quarto de Coral sem abrir a porta', fim: true }
      ]
    },
    fuga: {
      txt: 'A fuga pelo palácio é uma corrida contra a água, que sobe atrás do grupo como um bicho que brinca com a comida. Lá em cima, a voz de Morwenna chega por baixo das ondas: — Voltem quando souberem fazer conta.',
      op: [
        { t: 'Subir até o Salão das Pedras e recuperar o fôlego', fim: true },
        { t: 'Sair do palácio de vez', fim: true }
      ]
    },
    derrota: {
      txt: [
        '{Voces} acorda{m} na praia da Ilha dos Sinos Mudos, na maré baixa, amarrados com corda vermelha a pedras de Tributo. A água está subindo. Alguém, no palácio, achou que seria uma lição bonita.',
        'Quem corta as cordas é a ilha: pescadores, mães, uma velha que vende sal. Não por gratidão. — O mar não leva estrangeiro — diz a velha. — Ele cospe de volta, e quem limpa a praia somos nós.'
      ],
      fx: [{ viajar: 'ilha_sinos' }, { dano: '2d8', t: 'frio', em: 'todos' }, { ouro: -100 }, { dias: 2 }],
      op: [
        { t: 'Agradecer à ilha', fim: true },
        { t: 'Ir embora da praia sem dizer nada', fim: true }
      ]
    },
    derrota_roubo: {
      txt: [
        '{Voces} acorda{m} na praia da Ilha dos Sinos Mudos, na maré baixa, amarrados a pedras de Tributo. A Adaga não está mais com o grupo. Voltou para o peito de quem a carregou por mil anos.',
        'Os pescadores da ilha cortam as cordas antes que a água chegue. Ninguém pergunta o que aconteceu lá embaixo.'
      ],
      fx: [{ tira: 'adaga_corte' }, { limpa: 'adaga_obtida' }, { viajar: 'ilha_sinos' }, { dano: '2d8', t: 'frio', em: 'todos' }, { ouro: -100 }, { dias: 2 }],
      op: [
        { t: 'Agradecer à ilha', fim: true },
        { t: 'Olhar para o sul, para onde fica o palácio', fim: true }
      ]
    }
  }
});

/* ---------- Depois do Coral ---------- */
C.cena('i_veu_depois_ilha', {
  t: 'A Primeira Lua sem Pedra',
  nos: {
    ini: {
      txt: [
        'É a primeira lua nova depois da queda da Imperatriz. Na Ilha dos Sinos Mudos, ninguém subiu à capela para o sorteio. Não há jarro, não há corda vermelha, não há barca na névoa. As mães passaram o dia sentadas na porta de casa, com os filhos no colo, sem conseguir acreditar.',
        'À noite, o mar sobe sem maré. E da água saem eles.',
        'Primeiro, pegadas pequenas e molhadas na areia. Depois, as crianças. Dezenas, centenas, de roupas brancas desbotadas, pálidas, frias, em silêncio. As crianças de todas as luas, de todas as ilhas, de mil anos de Tributo. Sobem a praia devagar e param diante das portas, cada uma diante de uma porta, como quem sabe o caminho de casa. E batem.',
        'Atrás delas, mais devagar, vêm os outros. Afogados adultos, inchados, de olhos brancos. Esses não batem. Esses têm fome.'
      ],
      extra: [{ se: { flag: 'i_veu_nhara' }, txt: 'Na porta de Nhara Redepreta, dois meninos esperam, de mãos dadas. Ela abre antes que eles batam.' }],
      fx: [{ flag: 'i_veu_depois_ilha' }],
      op: [
        { t: 'Defender as casas dos afogados com fome', luta: { inim: [['afogado', 3]], ok: 'madrugada', fuga: 'madrugada' } },
        { t: 'Abrir a capela para as crianças do mar', ir: 'capela' },
        { t: 'Pendurar de volta um badalo no sino da capela e tocar', ir: 'sino' }
      ]
    },
    capela: {
      txt: 'As crianças do mar entram na capela sem sino e se sentam no chão de pedra, em fila, como na barca. Não comem. Não falam. Algumas mães entram atrás e se sentam com elas, e seguram mãos frias que não apertam de volta. Ninguém sabe o que fazer com uma criança que voltou depois de cem anos. Ninguém manda embora.',
      op: [
        { t: 'Ficar com elas até o amanhecer', fx: [{ rep: 'povo', v: 2 }], ir: 'madrugada' },
        { t: 'Sair para ajudar na praia', ir: 'madrugada' }
      ]
    },
    sino: {
      txt: 'Joran, o velho mergulhador, ainda guardava o badalo do sino da capela, embrulhado num pano, debaixo da cama. O primeiro som em anos atravessa a ilha como uma pedra atravessa a água. As crianças do mar param na praia e levantam o rosto. Os afogados com fome param também. Por um momento, a ilha inteira escuta. É um dobre de finados. Ninguém tocou um dobre ali desde o primeiro Tributo.',
      fx: [{ rep: 'sino', v: 1 }],
      op: [
        { t: 'Continuar tocando até o amanhecer', ir: 'madrugada' },
        { t: 'Parar e descer para a praia', ir: 'madrugada' }
      ]
    },
    madrugada: {
      txt: [
        'O dia nasce cinzento. Há marcas de luta na areia, portas arrombadas na ponta da ilha, duas casas vazias. E há crianças pálidas sentadas nos degraus, esperando sem saber o quê.',
        'Ninguém foi para a pedra nesta lua. Ninguém vai na próxima. Isso é verdade, e o resto também é.'
      ],
      op: [
        { t: 'Ajudar a ilha a enterrar quem os afogados levaram', fx: [{ dias: 1 }, { rep: 'igreja', v: 1 }], fim: true },
        { t: 'Ir embora da ilha', fim: true }
      ]
    }
  }
});

C.cena('i_veu_depois_porto', {
  t: 'O Cais que Bate',
  nos: {
    ini: {
      txt: [
        'O cais de Porto dos Ossos não dorme mais. À noite, os ossos pequenos amarrados nos pilares batem uns nos outros sem vento, como dentes. Os pescadores não saem para o mar: dizem que as redes voltam cheias de mãos.',
        'O pequeno templo do Coral, na ponta do cais, foi saqueado. As duas sacerdotisas que cuidavam dele foram penduradas no guindaste dos barris, e a cidade passa por baixo delas sem olhar. Na taverna O Gancho e a Costela, há quem comemore o fim do Tributo e há quem conte os mortos que já bateram na porta de casa.',
        'No fim do cais, o velho Brannoc está sentado no Teimoso, como em toda lua nova. Ao lado dele, de pernas penduradas para fora do barco, há um menino pálido, de roupa branca desbotada, com uma corda vermelha ainda amarrada na cintura. Tomas. Oito anos. Há vinte.'
      ],
      fx: [{ flag: 'i_veu_depois_porto' }],
      op: [
        { t: 'Tirar as sacerdotisas do guindaste', teste: { per: 'intimidacao', cd: 14 }, ok: 'sacerdotisas', falha: 'cidade' },
        { t: 'Entrar no templo saqueado e ver o que sobrou', fx: [{ ouro: 80 }, { trevas: 1, em: 'escolher' }], ir: 'templo' },
        { t: 'Sentar com Brannoc e o filho dele', ir: 'brannoc' }
      ]
    },
    sacerdotisas: {
      txt: 'Uma delas ainda se mexe, porque ninguém morre direito, e agora menos do que nunca. A cidade deixa que a desçam, resmungando. — Elas amarravam as pedras — diz alguém. — Amarravam — responde outro, cansado. — E a gente remava.',
      fx: [{ rep: 'povo', v: -1 }, { xp: 200 }],
      op: [
        { t: 'Levar as sacerdotisas para longe do cais', fim: true },
        { t: 'Deixá-las na porta do templo e ir embora', fim: true }
      ]
    },
    cidade: {
      txt: 'A cidade não abre caminho. Não com raiva: com cansaço. Ninguém ali quer mais ninguém pendurado, e ninguém quer ser o primeiro a descer.',
      op: [
        { t: 'Ir sentar com Brannoc', ir: 'brannoc' },
        { t: 'Ir embora do cais', fim: true }
      ]
    },
    templo: {
      txt: 'Sobrou pouco: velas que queimavam debaixo d\'água, agora apagadas, algumas moedas de prata grudadas no chão com sal, um jarro de barro quebrado. Dentro do jarro, ainda, papéis dobrados com nomes de crianças que nunca vão sair no sorteio.',
      op: [
        { t: 'Queimar os papéis', fim: true },
        { t: 'Guardar um dos papéis', fim: true }
      ]
    },
    brannoc: {
      txt: [
        '— Ele voltou na primeira noite — diz Brannoc, sem tirar os olhos do mar. — Bateu na porta. Eu abri. Não fala. Não come. Fica aqui comigo, olhando a água. — O velho põe a mão no ombro do filho, e o filho não se mexe. — Vinte anos eu disse que tinha feito a conta certa. Agora ele está aqui, e eu não sei mais fazer conta nenhuma.',
        '— Dizem que em Vau-das-Lápides acorrentam os mortos no poste da praça. Eu não vou acorrentar o meu filho. Vou ficar aqui com ele. Quanto tempo for.'
      ],
      op: [
        { t: 'Ficar com os dois até o sol nascer', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Desamarrar a corda vermelha da cintura do menino', fim: true },
        { t: 'Ir embora sem dizer nada', fim: true }
      ]
    }
  }
});

C.cena('i_veu_depois_coroa', {
  t: 'A Lua do Novo Pilar',
  nos: {
    ini: {
      txt: [
        'É lua nova na Ilha dos Sinos Mudos, a primeira desde que um novo Pilar sentou no Trono da Maré. A sacerdotisa espera na capela com o jarro de barro nas mãos, e a ilha inteira espera com ela. Ninguém sabe se vai haver sorteio.',
        'Longe dali, no fundo do mar, a água pergunta ao novo Pilar a mesma coisa que perguntava a Morwenna: qual luto, e de quem.'
      ],
      fx: [{ flag: 'i_veu_depois_coroa' }],
      op: [
        { t: 'Manter o sorteio: uma criança por ilha, como sempre', fx: [{ trevas: 2, em: 'escolher' }, { rep: 'veu', v: 2 }], ir: 'sorteio' },
        { t: 'Mandar quebrar o jarro e pagar o Véu com o próprio luto', fx: [{ dano: '4d10', t: 'psi', em: 'escolher' }, { cond: 'amedrontado', em: 'ator' }, { rep: 'povo', v: 3 }], ir: 'proprio' },
        { t: 'Pedir às mães que já perderam filhos que chorem pelo Véu, de boa vontade', fx: [{ rep: 'povo', v: 1 }], ir: 'maes' }
      ]
    },
    sorteio: {
      txt: 'A mão da sacerdotisa entra no jarro. O nome sai. A ilha olha para o mar, depois para quem manda no mar agora, e baixa os olhos. Na praia, a barca já espera na névoa.',
      op: [
        { t: 'Olhar a barca partir', fim: true },
        { t: 'Não olhar', fim: true }
      ]
    },
    proprio: {
      txt: 'A sacerdotisa quebra o jarro na pedra da capela. Naquela noite, no fundo do mar, o novo Pilar chora por todas as crianças que não vão descer, uma por uma, e o Véu se costura com isso. Dói como mil enterros. Vai doer assim a cada lua nova, até o fim.',
      op: [
        { t: 'Aguentar', fim: true },
        { t: 'Pedir aos companheiros que nunca contem o preço à ilha', fim: true }
      ]
    },
    maes: {
      txt: 'Na capela, as Mães Sem Sino se sentam em roda, e as outras se juntam a elas. Choram juntas, pelos filhos que já foram, a noite inteira, de propósito, com método, como quem trabalha. O Véu aceita. Por esta lua. Ninguém sabe se elas aguentam fazer isso todo mês, para sempre. Elas também não sabem.',
      op: [
        { t: 'Ficar e chorar junto', fim: true },
        { t: 'Ir embora e deixar as mães trabalharem', fim: true }
      ]
    }
  }
});

C.cena('i_veu_depois_reforma', {
  t: 'A Noite das Marés',
  nos: {
    ini: {
      txt: [
        'É a primeira lua nova sem Tributo. Morwenna avisou: enquanto o Véu termina de fechar, por uma noite, os mortos das ilhas vão andar. A Ilha dos Sinos Mudos tranca as portas antes do sol se pôr.',
        'Os mortos saem do mar. As crianças das luas antigas sobem a praia em silêncio e param diante das portas; os afogados adultos vêm atrás, mais lentos, alguns com fome. As famílias olham pelas frestas. Algumas abrem.'
      ],
      fx: [{ flag: 'i_veu_depois_reforma' }],
      op: [
        { t: 'Proteger as casas dos afogados com fome', luta: { inim: [['afogado', 2]], ok: 'aurora', fuga: 'aurora' } },
        { t: 'Sentar na areia com uma das crianças do mar', ir: 'crianca' },
        { t: 'Ajudar a ilha a pôr os badalos de volta nos sinos', ir: 'badalos' }
      ]
    },
    crianca: {
      txt: 'A criança do mar é uma menina de roupa branca desbotada, de uma lua de muito tempo atrás. Ela se senta ao lado de quem se sentou primeiro e olha a água. Não fala. Mas, perto do amanhecer, encosta a cabeça fria no ombro de quem está ao lado, como quem descansa antes de uma viagem.',
      op: [
        { t: 'Ficar quieto até ela se levantar', ir: 'aurora' },
        { t: 'Contar a ela que ninguém mais vai para a pedra', ir: 'aurora' }
      ]
    },
    badalos: {
      txt: 'Os badalos estavam guardados, embrulhados em pano, nos fundos de quase todas as casas. Ninguém tinha jogado fora. Quando o primeiro sino toca, outro responde, e outro, até a ilha inteira soar como não soava desde o primeiro Tributo.',
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Tocar o sino da capela até o sol nascer', ir: 'aurora' },
        { t: 'Descer à praia para ver os mortos ouvindo', ir: 'aurora' }
      ]
    },
    aurora: {
      txt: [
        'Quando o sol nasce, os mortos voltam para o mar. As crianças primeiro, devagar, sem olhar para trás. Depois os outros. A água fecha atrás deles, e o mar fica cinzento e quieto, mais quieto do que nunca, como uma pele que cicatrizou.',
        'Na capela, os sinos ainda tocam. Ninguém sabe direito por que continua tocando. Talvez porque possa.'
      ],
      op: [
        { t: 'Ir embora da ilha', fim: true },
        { t: 'Ficar para o primeiro dia sem lista', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('i_veu_depois_aliado', {
  t: 'A Escolta da Barca',
  nos: {
    ini: {
      txt: [
        'Em Porto dos Ossos, todo mundo sabe que o grupo agora serve à Imperatriz Afogada. Os pescadores abrem caminho no cais. Ninguém cobra pela cerveja na taverna O Gancho e a Costela. Ninguém senta perto também.',
        'Na lua nova, a barca do Tributo para no porto para buscar uma criança de uma das ilhas que se recusou a entregar. Os servos da Imperatriz devem escoltá-la até o palácio. A mãe da criança está no cais, segura por dois homens.',
        'O velho Brannoc remenda rede no Teimoso e não levanta os olhos.'
      ],
      fx: [{ flag: 'i_veu_depois_aliado' }],
      op: [
        { t: 'Escoltar a criança até a barca', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'veu', v: 1 }], ir: 'escoltou' },
        { t: 'Deixar a criança fugir na confusão e dizer que foi descuido', teste: { per: 'enganacao', cd: 16 }, ok: 'fugiu', falha: 'pego' },
        { t: 'Falar com Brannoc antes', ir: 'brannoc' }
      ]
    },
    brannoc: {
      txt: '— Eu fiz a conta vinte anos — diz Brannoc, sem levantar os olhos. — Agora vocês fazem. Bem-vindos. — Ele volta a remendar a rede.',
      op: [
        { t: 'Escoltar a criança até a barca', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'veu', v: 1 }], ir: 'escoltou' },
        { t: 'Deixar a criança fugir na confusão', teste: { per: 'enganacao', cd: 16 }, ok: 'fugiu', falha: 'pego' }
      ]
    },
    escoltou: {
      txt: 'A criança sobe na barca sem resistir, porque já viu a mãe ser segura. A mãe cospe no chão aos pés de {ator}, e ninguém no cais a impede. A barca some na névoa sem barulho de remo.',
      op: [
        { t: 'Voltar para a taverna onde ninguém cobra a cerveja', fim: true },
        { t: 'Ficar no cais até a névoa baixar', fim: true }
      ]
    },
    fugiu: {
      txt: 'Na confusão de redes e gritos, a criança some entre os barris do cais, e a mãe some atrás. A barca espera um pouco, depois vai embora vazia. O cavaleiro de coral na proa olha para o grupo por muito tempo antes de sumir na névoa. A Imperatriz vai saber.',
      fx: [{ rep: 'veu', v: -2 }, { rep: 'povo', v: 1 }, { xp: 300 }],
      op: [
        { t: 'Sair de Porto dos Ossos por uns tempos', fim: true },
        { t: 'Pagar uma rodada na taverna, como se nada fosse', fx: [{ ouro: -10 }], fim: true }
      ]
    },
    pego: {
      txt: 'O cavaleiro de coral vê a mão que abriu o caminho. Não diz nada. Na manhã seguinte, há uma pedra de Tributo nova na porta da estalagem onde o grupo dormiu, com um furo no meio e nenhum nome.',
      fx: [{ rep: 'veu', v: -2 }, { cond: 'amedrontado', em: 'ator' }],
      op: [
        { t: 'Jogar a pedra no mar', fim: true },
        { t: 'Guardar a pedra', fim: true }
      ]
    }
  }
});

