/* Crônicas de Vaelmor — Impérios-Pilares (parte 1): o Império de Ferro.
   Partes: imperios.js (Ferro), imperios_2.js (Seiva), imperios_3.js (Espelhos), imperios_4.js (Coral). */
'use strict';
C.arquivo('imperios');

/* ==================== IMPÉRIO DE FERRO — A Lei ==================== */

const I_FERRO_REINA = { imp: 'ferro', v: 'reina' };

C.pnj('i_aurelian', { n: 'Aurelian Vaskor', desc: 'O Imperador de Ferro. Marca a brasa o peito de cada cidadão e mantém acesa, no topo do Monte Juramento, uma forja que nunca apaga.' });
C.pnj('i_ione', { n: 'Ione Vaskor', desc: 'Herdeira do Ferro. O pai a marcou aos sete anos com um juramento de obediência, e ela procura quem possa fazer o que ela não pode.' });
C.pnj('i_hollen', { n: 'Hollen Grau', desc: 'Escrivão-Mor do Livro dos Juramentos. Anota toda promessa feita em Durnhal há quarenta anos e já não dorme.' });
C.pnj('i_hedda', { n: 'Hedda Sem-Marca', desc: 'Ex-juramentada que arrancou a própria marca com faca quente. Lidera os Desmarcados nas galerias velhas das Minas de Durn.' });
C.pnj('i_bertilda', { n: 'Bertilda Moenda', desc: 'Padeira da Forca Alta, condenada por esconder farinha para os filhos de uma vizinha viúva.' });
C.pnj('i_gunda', { n: 'Gunda Ferrolho', desc: 'Taverneira da Bigorna Fria. Perdeu a aldeia para desertores antes do Juramento e defende o Imperador com unhas e dentes.' });
C.pnj('i_anselm', { n: 'Anselm Talhadeira', desc: 'Filho de ferreiro, dezenove anos. Arrancou a marca do peito e foi delatado pela própria mãe.' });

C.item('i_martelo_lei', { n: 'Martelo da Lei', k: 'arma', base: 'martelo_guerra', bonus: 1, x: { d: '1d6', t: 'fogo' }, magico: 1, $: 1200, desc: 'Martelo de guerra +1; +1d6 de fogo. Aurelian bateu a forja do Monte Juramento com ele por trezentos anos.' });

C.missao('i_ferro', {
  n: 'A Forja que Não Apaga', tipo: 'imperio', reg: 'durnhal', nv: 6, grupo: 'qualquer',
  desc: 'Aurelian Vaskor marca a brasa o peito de cada cidadão de Durnhal e enforca quem quebra a palavra. Descobrir o que ele guarda no topo do Monte Juramento e decidir o que fazer com ele.',
  etapas: [
    'Entrar em Ferrumgard, a capital do Ferro.',
    'Conhecer a corte e ser recebido pelo Imperador de Ferro.',
    'Descer às Minas de Durn e descobrir para onde vai o minério dos condenados.',
    'Escolher com quem conspirar (os Desmarcados, a herdeira Ione ou a Coroa) e cumprir a sua parte.',
    'Subir a Escada dos Juramentos no Monte Juramento.',
    'Decidir, diante da forja, o destino de Aurelian Vaskor.'
  ]
});

/* ---------- Ganchos ---------- */
C.acao('forca_alta', { t: 'Ir à feira da execução de sexta-feira', cena: 'i_ferro_forca', se: [{ semFlag: 'i_ferro_forca_vista' }, I_FERRO_REINA], missao: 'i_ferro', ico: 'caveira' });
C.chegada('palicada', { cena: 'i_ferro_palicada', se: [{ semFlag: 'i_ferro_palicada_vista' }, I_FERRO_REINA], uma: true });
C.chegada('ferrumgard', { cena: 'i_ferro_portao', se: [{ semFlag: 'i_ferro_entrou' }, I_FERRO_REINA] });
C.acao('ferrumgard', { t: 'Pedir audiência ao Imperador de Ferro', cena: 'i_ferro_corte', se: [{ flag: 'i_ferro_entrou' }, { semFlag: 'i_ferro_audiencia' }, I_FERRO_REINA], missao: 'i_ferro', ico: 'coroa' });
C.acao('ferrumgard', { t: 'Visitar o Mercado da Delação', cena: 'i_ferro_delacao', se: [{ flag: 'i_ferro_entrou' }, { semFlag: 'i_ferro_delacao_vista' }, I_FERRO_REINA], ico: 'olho' });
C.acao('minas_durn', { t: 'Descer às galerias dos condenados', cena: 'i_ferro_minas', se: [{ flag: 'i_ferro_audiencia' }, { semFlag: 'i_ferro_minas_vistas' }, I_FERRO_REINA], missao: 'i_ferro', ico: 'porta' });
C.acao('ferrumgard', { t: 'Decidir com quem conspirar', cena: 'i_ferro_conspiracao', se: [{ flag: 'i_ferro_audiencia' }, { flag: 'i_ferro_minas_vistas' }, { semFlag: 'i_ferro_lado' }, I_FERRO_REINA], missao: 'i_ferro', ico: 'mao' });
C.acao('minas_durn', { t: 'Voltar às galerias velhas e decidir com quem conspirar', cena: 'i_ferro_conspiracao', se: [{ flag: 'i_ferro_audiencia' }, { flag: 'i_ferro_minas_vistas' }, { semFlag: 'i_ferro_lado' }, I_FERRO_REINA], missao: 'i_ferro', ico: 'mao' });
C.acao('monte_juramento', { t: 'Subir a Escada dos Juramentos', cena: 'i_ferro_subida', se: [{ semFlag: 'i_ferro_no_topo' }, I_FERRO_REINA], missao: 'i_ferro', ico: 'porta' });
C.acao('monte_juramento', { t: 'Voltar à forja no topo do Monte', cena: 'i_ferro_forja', se: [{ flag: 'i_ferro_no_topo' }, I_FERRO_REINA], missao: 'i_ferro', ico: 'coroa' });

C.chegada('ferrumgard', { cena: 'i_ferro_depois_avenida', se: [{ imp: 'ferro', v: 'morto' }, { semFlag: 'i_ferro_depois_avenida' }], uma: true });
C.chegada('minas_durn', { cena: 'i_ferro_depois_minas', se: [{ imp: 'ferro', v: 'morto' }, { semFlag: 'i_ferro_depois_minas' }], uma: true });
C.chegada('ferrumgard', { cena: 'i_ferro_depois_coroa', se: [{ imp: 'ferro', v: 'coroado' }, { semFlag: 'i_ferro_depois_coroa' }], uma: true });
C.chegada('forca_alta', { cena: 'i_ferro_depois_reforma', se: [{ imp: 'ferro', v: 'reformado' }, { semFlag: 'i_ferro_depois_reforma' }], uma: true });
C.chegada('forca_alta', { cena: 'i_ferro_depois_aliado', se: [{ imp: 'ferro', v: 'aliado' }, { semFlag: 'i_ferro_depois_aliado' }], uma: true });

/* ---------- Rumores ---------- */
C.rumor({ reg: ['brumafunda', 'planicie_rubra', 'terra_magra', 'vale_putrido'], txt: 'Em Ferrumgard ninguém mente, porque a marca no peito queima. Lá a palavra vale mais que ouro, e quem quebra a palavra vai para a forca ou para as minas.', se: I_FERRO_REINA, missao: 'i_ferro' });
C.rumor({ reg: 'durnhal', txt: 'Na Vila da Forca Alta tem execução toda sexta, com feira e quentão. O enforcado da semana passada ainda está chutando.', se: [{ semFlag: 'i_ferro_forca_vista' }, I_FERRO_REINA], missao: 'i_ferro' });
C.rumor({ reg: 'durnhal', txt: 'Os condenados das Minas de Durn não param de cavar nem depois de mortos. O minério deles sobe por correntes até a forja do Monte Juramento.', se: I_FERRO_REINA });
C.rumor({ reg: 'durnhal', txt: 'Tem gente arrancando a marca do peito com faca quente. Os Desmarcados, chamam. Vivem nas galerias velhas das Minas de Durn, onde nem os capatazes descem.', se: [{ semFlag: 'i_ferro_hedda' }, I_FERRO_REINA] });
C.rumor({ reg: 'durnhal', txt: 'O Escrivão-Mor Hollen Grau não dorme há anos. Dizem que a primeira página do Livro dos Juramentos é lacrada, e que nem ele pode ler.', se: [{ flag: 'i_ferro_audiencia' }, { semFlag: 'i_ferro_pagina' }, I_FERRO_REINA] });
C.rumor({ reg: 'durnhal', txt: 'A Porta do Juramento, a meia altura do Monte, só abre com o sangue do Imperador, com o selo dele ou por dentro da montanha. A herdeira Ione tem o sangue. Os Desmarcados dizem que conhecem o caminho de dentro.', se: [{ flag: 'i_ferro_audiencia' }, { semFlag: 'i_ferro_no_topo' }, I_FERRO_REINA] });
C.rumor({ reg: '*', txt: 'Desde que a forja do Monte Juramento apagou, contrato nenhum segura. Na Planície Rubra, dois capitães que tinham jurado trégua amanheceram degolados pelos próprios sargentos.', se: { imp: 'ferro', v: 'morto' } });

/* ---------- 1. A feira da forca ---------- */
C.cena('i_ferro_forca', {
  t: 'A Feira da Sexta-feira',
  nos: {
    ini: {
      txt: [
        'A feira começa antes do sol. Barracas de quentão, linguiça na brasa, um velho vendendo pedaços de corda de enforcado como amuleto contra mentira. No meio da praça fica a forca mais alta do Império: três andares de madeira preta, com o cadafalso lá no alto e uma escada que range no vento.',
        'A condenada da semana sobe amarrada. Bertilda Moenda, padeira, braços grossos de quem sova massa desde menina. O arauto lê o crime: jurou ao coletor que não guardava farinha, e guardava. Três sacos escondidos no forno frio, para os filhos de uma vizinha viúva. No peito dela, a marca do Juramento de Ferro ainda fumega onde a mentira queimou. A pele em volta está preta e rachada como pão que passou do ponto.',
        'Quem a delatou foi o filho, Jonas, de doze anos. Ele está na primeira fila, de camisa lavada, apertando uma medalha de cobre que o juiz acabou de lhe entregar. Não olha para cima.',
        'Ao lado, pendurado na viga de reserva, o enforcado da semana passada ainda se mexe. Aqui ninguém morre na corda. Ele chuta devagar, o pescoço comprido como o de um ganso, e os corvos já levaram os olhos. As crianças da feira jogam pedrinhas nele para ver as pernas pularem.'
      ],
      extra: [{ se: { antecedente: 'soldado' }, txt: 'Você conhece o costume. Em Durnhal, quem não assiste a uma execução precisa explicar por quê, e a explicação também vai para o Livro dos Juramentos.' }],
      fx: [{ flag: 'i_ferro_forca_vista' }],
      op: [
        { t: 'Abrir caminho até a frente da multidão', fx: [{ log: 'Na Forca Alta, uma padeira foi à forca por esconder farinha para crianças famintas. Em Durnhal, tudo leva a Ferrumgard.' }], ir: 'frente' },
        { t: 'Comprar um quentão e ficar no meio do povo, ouvindo', fx: [{ ouro: -1 }, { log: 'Na Forca Alta, uma padeira foi à forca por esconder farinha para crianças famintas. Em Durnhal, tudo leva a Ferrumgard.' }], ir: 'frente' }
      ]
    },
    frente: {
      txt: [
        'O carrasco é um homem largo de avental de couro, com o peito aberto e a marca brilhando de suor. Ao lado dele há um juramentado de armadura negra e três milicianos da vila com bestas carregadas. O juiz, um velho de toga cinzenta, pergunta à multidão se alguém fala pela condenada.',
        'Ninguém fala. Bertilda olha para o filho. O filho olha para a medalha.',
        'Com a corda já no pescoço, ela grita para a praça inteira: — Eu jurei e menti. Faria de novo. Aquelas crianças comeram por três semanas! A marca acende no peito dela como carvão soprado, e o grito que vem depois não tem palavra nenhuma. A multidão aplaude.'
      ],
      op: [
        { t: 'Falar pela condenada diante do juiz', teste: { per: 'persuasao', cd: 14 }, ok: 'perdao', falha: 'recusado' },
        { t: '[Soldado de Durnhal] Invocar a sua patente e exigir revisão da sentença', se: { antecedente: 'soldado' }, teste: { per: 'intimidacao', cd: 12 }, ok: 'perdao', falha: 'recusado' },
        { t: 'Pedir a fiança de sangue: alguém do grupo toma a marca da dívida no lugar dela', ir: 'fianca' },
        { t: 'Subir no cadafalso e cortar a corda à força', luta: { inim: [['juramentado', 1], ['bandido', 3]], ok: 'resgate', fuga: 'fuga', derrota: 'derrota' } },
        { t: 'Ficar e assistir', ir: 'enforcamento' }
      ]
    },
    perdao: {
      txt: [
        'O juiz coça a marca por baixo da toga. Leva muito tempo para responder, e a praça inteira espera em silêncio.',
        '— A Lei não perdoa — diz ele, por fim. — Mas a Lei permite trocar a corda pela mina. Bertilda Moenda vai para as Minas de Durn até o fim da pena. A pena é a vida.',
        'Tiram o nó do pescoço dela. Bertilda não agradece. Desce a escada olhando para {voces} com uma expressão que não é bem gratidão: quem conhece as minas sabe que a forca era a saída curta.'
      ],
      fx: [{ flag: 'i_ferro_bertilda_minas' }, { rep: 'povo', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Acompanhar Bertilda com os olhos até a carroça da mina', ir: 'saida' },
        { t: 'Pôr um pão nas mãos amarradas dela', fx: [{ ouro: -1 }, { rep: 'povo', v: 1 }], ir: 'saida' }
      ]
    },
    recusado: {
      txt: '— A Lei não ouve estrangeiros — diz o juiz, sem se virar, e faz um sinal ao carrasco.',
      op: [
        { t: 'Engolir a resposta', ir: 'enforcamento' },
        { t: 'Cuspir no chão aos pés do juiz', fx: [{ rep: 'ferro', v: -1 }], ir: 'enforcamento' }
      ]
    },
    fianca: {
      txt: [
        'O juiz ergue as sobrancelhas. A fiança de sangue é lei antiga, quase esquecida: a dívida de um juramento quebrado pode ser assumida por outra pessoa, desde que ela aceite a marca da dívida no lugar do condenado.',
        'O carrasco já esquenta o ferro no braseiro. É uma barra com a letra D, de dívida. Quem a recebe responde pela palavra quebrada de Bertilda enquanto viver, e a Lei de Ferro saberá onde encontrá-lo.'
      ],
      op: [
        { t: 'Aceitar a marca', fx: [{ dano: '2d8', t: 'fogo', em: 'escolher' }, { flag: 'i_ferro_fiador' }, { flag: 'i_ferro_bertilda_livre' }, { rep: 'povo', v: 2 }, { xp: 150 }], ir: 'fianca_feita' },
        { t: 'Recuar', ir: 'frente' }
      ]
    },
    fianca_feita: {
      txt: [
        'O ferro encosta no peito de {ator} com um chiado de carne na chapa. O cheiro sobe, e a multidão faz silêncio, porque ninguém lembra da última vez que alguém pediu a fiança. A letra fica ali, inchada e brilhante.',
        'Bertilda é solta e expulsa de Durnhal. Antes de ir, segura o rosto de {ator} com as duas mãos ainda brancas de farinha velha. — Nas galerias velhas das Minas de Durn tem gente sem marca nenhuma — sussurra. — Diga que foi a padeira que mandou. A senha é pão quente.'
      ],
      fx: [{ flag: 'i_ferro_pista_desmarcados' }],
      op: [
        { t: 'Guardar a senha e o nome dela', ir: 'saida' },
        { t: 'Pedir a ela que nunca mais volte a Durnhal', ir: 'saida' }
      ]
    },
    resgate: {
      txt: [
        'O juramentado despenca do cadafalso com a viseira afundada, e o sangue escorre pelas frestas da armadura como de uma panela rachada. {lider} corta a corda. Bertilda cai nos braços de {voces}, roxa, viva, rindo e chorando ao mesmo tempo.',
        'A praça não comemora. A praça atira pedras. O homem do quentão, a mulher da linguiça, os meninos que jogavam pedrinhas no enforcado: todos atiram, e gritam pela Lei. Jonas é o que grita mais alto.',
        'Na fuga, Bertilda ainda tem fôlego para dizer: — Nas galerias velhas das Minas de Durn. Gente sem marca. Diga que a padeira mandou. A senha é pão quente.'
      ],
      fx: [{ flag: 'i_ferro_bertilda_livre' }, { flag: 'i_ferro_pista_desmarcados' }, { flag: 'i_ferro_procurados' }, { rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Correr para o mato com Bertilda nos braços', fim: true },
        { t: 'Gritar de volta para a praça antes de sumir', fx: [{ rep: 'ferro', v: -1 }], fim: true }
      ]
    },
    fuga: {
      txt: [
        '{Voces} recua{m} entre as barracas com virotes zunindo por cima. Lá atrás, a alavanca do alçapão estala. Ninguém precisa olhar para saber.',
        'Até o fim da tarde, a descrição de {voces} já está pregada num cartaz, no pé da forca.'
      ],
      fx: [{ flag: 'i_ferro_procurados' }],
      op: [
        { t: 'Sumir na estrada sem olhar para trás', fim: true },
        { t: 'Parar no alto do morro e olhar a forca uma última vez', fx: [{ cond: 'amedrontado', em: 'aleatorio' }], fim: true }
      ]
    },
    derrota: {
      txt: [
        '{Voces} acorda{m} no pelourinho da praça, com as mãos presas na madeira e os bolsos vazios. Bertilda balança lá no alto, chutando devagar.',
        'De madrugada, alguém traz água num caneco. É Jonas. Ele dá de beber a cada um sem dizer nada, e só no fim fala, olhando o chão: — Eu jurei contar. Todo mundo jura aos sete anos. Se eu não contasse, a marca me queimava. Ela era boa. Depois solta a trava do pelourinho e foge correndo.'
      ],
      fx: [{ ouro: -30 }, { flag: 'i_ferro_procurados' }, { flag: 'i_ferro_jonas' }, { dias: 1 }],
      op: [
        { t: 'Agradecer ao menino e ir embora', fim: true },
        { t: 'Ir embora sem dizer nada a ele', fim: true }
      ]
    },
    enforcamento: {
      txt: [
        'O alçapão se abre. Bertilda cai um palmo e para com um tranco seco. O pescoço não quebra. Ninguém mais quebra o pescoço em Vaelmor: a corda só aperta, e aperta, e a pessoa fica pendurada entre um mundo e outro até que os corvos terminem o serviço. Pode levar uma semana.',
        'Ela chuta. A multidão conta os chutes em voz alta, como num jogo. Jonas vomita na própria camisa lavada, e um vizinho lhe dá tapinhas nas costas, orgulhoso.'
      ],
      op: [
        { t: 'Voltar à noite e tirá-la da forca', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'noite_ok', falha: 'noite_falha' },
        { t: 'Procurar o menino Jonas', ir: 'jonas' },
        { t: 'Ir embora', ir: 'saida' }
      ]
    },
    noite_ok: {
      txt: [
        'A praça dorme com cheiro de quentão azedo. {Voces} sobe{m} pela estrutura no escuro e corta{m} a corda. Bertilda está fria, o pescoço comprido, os olhos vermelhos e abertos. Não fala, mas aperta a mão de quem a segura.',
        'Pela estrada do sul passa toda noite a carroça das irmãs da Abadia da Morte Una, que recolhe os que não conseguem morrer. O carroceiro não faz perguntas. No degrau da forca, alguém deixou um pão inteiro. Ninguém viu quem foi.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { rep: 'igreja', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Voltar à praça antes do amanhecer', ir: 'saida' },
        { t: 'Dividir o pão do degrau, em silêncio', fx: [{ cura: '1d8', em: 'todos' }], ir: 'saida' }
      ]
    },
    noite_falha: {
      txt: 'Uma tábua estala. O sino de patrulha toca, e em segundos a praça se enche de tochas. {Voces} foge{m} pelos telhados. Bertilda fica.',
      fx: [{ flag: 'i_ferro_procurados' }],
      op: [
        { t: 'Esperar o alvoroço passar escondido num palheiro', ir: 'saida' },
        { t: 'Atirar uma pedra no sino de patrulha, de raiva', fx: [{ rep: 'ferro', v: -1 }], ir: 'saida' }
      ]
    },
    jonas: {
      txt: [
        'Jonas está sentado atrás da barraca de quentão, esfregando a medalha na calça como se quisesse apagar alguma coisa. Tem a marca no peito, pequena, ainda rosada. — Todo mundo jura aos sete anos — diz, sem que ninguém pergunte. — Jura que vai contar. Se eu não contasse, a marca me queimava.',
        '— Ela dizia que tinha gente sem marca nas galerias velhas das minas. Gente que arrancou. Eu nunca contei isso pra ninguém. — Ele levanta os olhos. — Agora contei.'
      ],
      fx: [{ flag: 'i_ferro_jonas' }, { flag: 'i_ferro_pista_desmarcados' }],
      op: [
        { t: 'Dizer a ele que não foi culpa dele', fx: [{ rep: 'povo', v: 1 }], ir: 'saida' },
        { t: 'Dizer a ele que foi, sim', ir: 'saida' },
        { t: 'Não dizer nada e deixar uma moeda ao lado dele', fx: [{ ouro: -1 }], ir: 'saida' }
      ]
    },
    saida: {
      txt: 'A feira continua até o anoitecer. Na porta da taverna O Nó Bem Feito, um quadro de giz anuncia o condenado da próxima sexta. O nome já está escrito.',
      op: [
        { t: 'Procurar o menino Jonas', se: { semFlag: 'i_ferro_jonas' }, ir: 'jonas' },
        { t: 'Passar no armazém da vila', loja: 'vila' },
        { t: 'Deixar a feira', fim: true }
      ]
    }
  }
});

/* ---------- 2. O pedágio de sangue ---------- */
C.cena('i_ferro_palicada', {
  t: 'O Pedágio de Sangue',
  nos: {
    ini: {
      txt: [
        'A Paliçada de Vigia é um muro de troncos apontados que atravessa a estrada de um barranco a outro. Na frente do portão, uma fila de carroças, mascates e famílias com trouxas nas costas. No fim da fila, uma mesa coberta de feltro verde, um escrivão de luvas e uma caixa de madeira cheia de frascos do tamanho de um dedo.',
        'Cada viajante estende a mão. O escrivão fura a ponta do dedo com uma agulha de prata, recolhe uma gota no frasco, escreve o nome na etiqueta e guarda. Na prateleira atrás dele há milhares de frascos iguais. Quando alguém quebra a Lei em Durnhal, os inquisidores pingam o sangue dessa pessoa num ferro quente, e o vapor aponta para onde ela está, como agulha de bússola.'
      ],
      fx: [{ flag: 'i_ferro_palicada_vista' }],
      op: [
        { t: 'Entrar na fila', ir: 'fila' },
        { t: 'Observar a fila de longe antes de entrar', ir: 'fila' }
      ]
    },
    fila: {
      txt: [
        'Na frente de {voces} está uma família do sul: um pai magro e dois filhos, de cinco e de nove anos, sem marca nenhuma no peito. Vieram trabalhar nas forjas de Ferrumgard, onde se paga em pão. O sargento do portão é claro: quem entra para ficar, jura. Quem jura, recebe a marca. Inclusive o menino de nove, que já passou da idade.',
        'O pai pede que marquem só ele. O sargento responde que a Lei não tem desconto. O menino mais velho tira a camisa sozinho, porque o pai disse que chorar seria mentir que dói menos do que dói.'
      ],
      op: [
        { t: 'Interceder pela família', teste: { per: 'persuasao', cd: 13 }, ok: 'familia_ok', falha: 'familia_falha' },
        { t: 'Ficar calado e esperar a sua vez', ir: 'familia_falha' }
      ]
    },
    familia_ok: {
      txt: [
        'O sargento pensa, coçando a marca. — A Lei diz "quem entra para ficar". Se o menino vier só de passagem, trabalhando com o pai até a próxima lua, não fica. — Ele carimba um papel de trânsito. — Na próxima lua, ele jura.',
        'O pai segura o papel como se fosse pão. Uma lua inteira. É o que {voces} consegue{m} comprar para ele.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Desejar boa sorte ao pai', ir: 'vez' },
        { t: 'Dar ao pai umas moedas para o pão da lua', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], ir: 'vez' }
      ]
    },
    familia_falha: {
      txt: 'O ferro é pequeno, do tamanho de uma moeda, e o escrivão diz que é rápido. É. O menino não chora. Morde o lábio até sangrar e não chora. Quem chora é o pai, de costas, com a mão do filho mais novo tapando os próprios olhos.',
      op: [
        { t: 'Pôr a mão no ombro do pai', ir: 'vez' },
        { t: 'Desviar os olhos', ir: 'vez' }
      ]
    },
    vez: {
      txt: 'Chega a vez de {voces}. O escrivão estende a agulha de prata sem levantar os olhos. — Nome, origem, destino. E a gota.',
      op: [
        { t: 'Dar o sangue e passar', fx: [{ flag: 'i_ferro_sangue' }], ir: 'deu' },
        { t: 'Trocar o próprio frasco por um de sangue de galinha', teste: { per: 'prestidigitacao', cd: 13 }, ok: 'trocou', falha: 'pego' },
        { t: '[Contrabandista] Usar o velho truque do dedal de bexiga', se: { antecedente: 'contrabandista' }, ir: 'trocou' },
        { t: 'Esperar a noite e roubar a caixa de frascos', teste: { per: 'furtividade', cd: 15, quem: 'melhor' }, ok: 'frascos', falha: 'pego' },
        { t: 'Dar meia-volta', fim: true }
      ]
    },
    deu: {
      txt: 'A agulha entra, a gota cai, a etiqueta recebe o nome. — Agora a Lei sabe onde {voces} {estao} — diz o escrivão, e é a única coisa que ele diz sorrindo.',
      op: [
        { t: 'Atravessar o portão', fim: true },
        { t: 'Perguntar ao escrivão quantos frascos ele já encheu', fim: true }
      ]
    },
    trocou: {
      txt: 'O escrivão etiqueta um frasco com o nome de {voces} e guarda na prateleira. Dentro dele não há uma gota de ninguém do grupo. Em algum lugar de Durnhal, um inquisidor ainda vai pingar aquele sangue no ferro quente e seguir o vapor até um galinheiro.',
      fx: [{ xp: 50 }],
      op: [
        { t: 'Atravessar o portão sem pressa', fim: true },
        { t: 'Agradecer ao escrivão com toda a educação', fim: true }
      ]
    },
    pego: {
      txt: 'A mão do sargento fecha no pulso de {lider}. — Fraude no registro — anuncia ele, alto, para a fila inteira ouvir. Duas bestas se erguem na muralha.',
      op: [
        { t: 'Pagar a multa de 50 po e dar o sangue de verdade', se: { ouro: 50 }, fx: [{ ouro: -50 }, { flag: 'i_ferro_sangue' }], ir: 'deu' },
        { t: 'Lutar e abrir caminho', luta: { inim: [['juramentado', 1], ['bandido', 2]], ok: 'rompeu', fuga: 'fugiu' } },
        { t: 'Fugir para o mato', ir: 'fugiu' }
      ]
    },
    rompeu: {
      txt: 'O sargento cai de cara na lama, com a marca do peito ainda acesa. A fila inteira se afasta de {voces} como de leprosos. Ninguém ajuda, ninguém atrapalha: todos estão ocupados decorando rostos para a próxima delação.',
      fx: [{ flag: 'i_ferro_procurados' }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Atravessar o portão aberto', fim: true },
        { t: 'Voltar pela estrada antes que cheguem reforços', fim: true }
      ]
    },
    fugiu: {
      txt: '{Voces} some{m} entre os pinheiros com o sino da Paliçada tocando atrás. À noite, a descrição de {voces} já estará pregada em cada posto da estrada.',
      fx: [{ flag: 'i_ferro_procurados' }],
      op: [
        { t: 'Procurar uma trilha de contrabandista pelo morro', fim: true },
        { t: 'Esperar a noite no mato', fx: [{ dias: 1 }], fim: true }
      ]
    },
    frascos: {
      txt: 'A caixa pesa como uma criança dormindo. São seiscentos frascos, talvez mais, cada um com um nome e uma vida inteira de obediência dentro. Sem eles, os inquisidores nunca mais vão encontrar essas pessoas pelo sangue.',
      op: [
        { t: 'Quebrar todos ali mesmo, na lama', fx: [{ flag: 'i_ferro_frascos_quebrados' }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }, { xp: 100 }], ir: 'quebrou' },
        { t: 'Levar a caixa inteira (alguém vai pagar por isso)', fx: [{ flag: 'i_ferro_frascos' }, { xp: 100 }], ir: 'levou' }
      ]
    },
    quebrou: {
      txt: 'O vidro estala sob as botas. O sangue de seiscentas pessoas escorre junto com a chuva e some na terra de Durnhal. De manhã, um mascate da fila vai encontrar o próprio nome numa etiqueta pisada e não vai entender por que está chorando.',
      op: [
        { t: 'Ir embora antes que a Paliçada acorde', fim: true },
        { t: 'Guardar uma das etiquetas pisadas, com um nome qualquer', fim: true }
      ]
    },
    levou: {
      txt: 'A caixa vai embora com {voces}, longe da estrada. Quem vive escondido em Durnhal pagaria qualquer coisa para ter o próprio frasco nas mãos. O Império também.',
      op: [
        { t: 'Esconder a caixa e seguir viagem', fim: true },
        { t: 'Abrir a caixa e ler alguns nomes', fim: true }
      ]
    }
  }
});

/* ---------- 3. A Avenida das Cem Forcas ---------- */
C.cena('i_ferro_portao', {
  t: 'A Avenida das Cem Forcas',
  nos: {
    ini: {
      txt: [
        'Ferrumgard não foi construída: foi escavada. A cidade entra na montanha em terraços de pedra escura, e as chaminés das forjas saem direto da rocha, como respiradouros de um bicho enorme. Para chegar ao portão, é preciso atravessar a Avenida das Cem Forcas.',
        'São cem, contadas, cinquenta de cada lado. Em cada uma, uma placa de ferro com o crime e o nome. "Halvar Pesqueiro: prometeu casamento e desistiu." "Irma e Otto Brandt: não delataram o filho desertor." "Sem nome: recusou-se a jurar." Os enforcados se mexem. Uma mulher pendurada repete a própria placa em voz baixa, sem parar, como quem reza.',
        'Do lado de dentro dos muros, as bancas do mercado não têm tranca nem cadeado. Uma bolsa de moedas está esquecida num banco de pedra, e ninguém toca nela. A taxa de crimes de Ferrumgard é a menor do mundo.',
        'No portão, um oficial de luvas grossas aponta para uma chapa de ferro presa num braseiro. — Juramento do Hóspede. A palma na chapa e as palavras: "Juro obedecer à Lei de Ferro enquanto estiver sob a montanha." A marca da mão some em um mês. A promessa não.'
      ],
      extra: [{ se: { flag: 'i_ferro_procurados' }, txt: 'Na guarita, presa num prego, há uma folha com a descrição de {voces}. O oficial ainda não olhou para ela.' }],
      op: [
        { t: 'Pôr a palma na chapa e jurar', se: { semFlag: 'i_ferro_procurados' }, fx: [{ dano: '1d6', t: 'fogo', em: 'todos' }, { flag: 'i_ferro_jurou' }], ir: 'jurou' },
        { t: 'Pôr a palma na chapa de capuz baixo, torcendo para não ser reconhecido', se: { flag: 'i_ferro_procurados' }, teste: { per: 'enganacao', cd: 14 }, ok: 'jurou_capuz', falha: 'reconhecido' },
        { t: 'Entrar sem jurar, pelos canais de escória', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'canais', falha: 'canais_falha' },
        { t: '[Órfão das Ruas] Achar o buraco que toda cidade tem', se: { antecedente: 'orfao' }, ir: 'canais' },
        { t: '[Soldado de Durnhal] Mostrar a patente: quem já tem a marca não jura de novo', se: { antecedente: 'soldado' }, ir: 'patente' },
        { t: 'Recusar e dar as costas à cidade', fim: true }
      ]
    },
    jurou: {
      txt: 'A chapa morde a pele como um cão. As palavras saem tremidas, mas saem, e no instante em que terminam a promessa assenta no fundo do peito, pesada como uma moeda engolida. Ninguém precisa explicar o que acontece com quem a quebrar.',
      op: [
        { t: 'Fechar a mão queimada e seguir', ir: 'dentro' },
        { t: 'Olhar a palma marcada por um bom tempo', ir: 'dentro' }
      ]
    },
    jurou_capuz: {
      txt: 'O oficial nem levanta os olhos da chapa. Para ele, rosto é coisa de cartaz; o que importa é a palma. A chapa morde, as palavras saem, a promessa assenta no peito como uma moeda engolida.',
      fx: [{ dano: '1d6', t: 'fogo', em: 'todos' }, { flag: 'i_ferro_jurou' }],
      op: [
        { t: 'Passar sem levantar o capuz', ir: 'dentro' },
        { t: 'Agradecer ao oficial, educado', ir: 'dentro' }
      ]
    },
    reconhecido: {
      txt: 'O oficial olha para o capuz, para a folha no prego, de novo para o capuz. — A Lei tem memória — diz, e a mão dele vai ao apito.',
      op: [
        { t: 'Pagar a multa de 80 po e jurar diante dele', se: { ouro: 80 }, fx: [{ ouro: -80 }, { dano: '1d6', t: 'fogo', em: 'todos' }, { flag: 'i_ferro_jurou' }, { limpa: 'i_ferro_procurados' }], ir: 'jurou' },
        { t: 'Correr antes que o apito soe', fim: true },
        { t: 'Recuar e tentar os canais de escória', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'canais', falha: 'canais_falha' }
      ]
    },
    canais: {
      txt: 'Os canais de escória descem da montanha como rios de vidro escuro, ainda mornos. Do lado de dentro, desembocam no Bairro da Bigorna, onde ninguém olha para cima. {Voces} sai{m} de lá com fuligem até os dentes, sem juramento e sem marca, numa cidade onde só isso já dá forca.',
      fx: [{ flag: 'i_ferro_clandestinos' }],
      op: [
        { t: 'Lavar a fuligem num cocho de cavalo', ir: 'dentro' },
        { t: 'Seguir sujo mesmo, de cabeça baixa', ir: 'dentro' }
      ]
    },
    canais_falha: {
      txt: 'A escória cede sob o peso, e uma língua de metal ainda vivo escorre pela galeria. Quem não pula a tempo leva queimaduras até os joelhos. Mesmo assim, {voces} chega{m} do outro lado.',
      fx: [{ dano: '2d6', t: 'fogo', em: 'todos' }, { flag: 'i_ferro_clandestinos' }],
      op: [
        { t: 'Enrolar as queimaduras e seguir', ir: 'dentro' },
        { t: 'Xingar a montanha inteira em voz baixa', ir: 'dentro' }
      ]
    },
    patente: {
      txt: 'O oficial olha a insígnia, depois a marca no peito de quem a carrega, e bate continência. — Bem-vindo de volta à montanha, veterano. Quem vem com você jura ou fica.',
      op: [
        { t: 'Os companheiros juram', fx: [{ dano: '1d6', t: 'fogo', em: 'todos' }, { flag: 'i_ferro_jurou' }], ir: 'jurou' },
        { t: 'Levar os companheiros pelos canais de escória', ir: 'canais' }
      ]
    },
    dentro: {
      txt: [
        'Por dentro, Ferrumgard é limpa como uma lâmina. Todo mundo anda de peito descoberto, porque a Lei exige a marca à vista, e se cumprimenta com uma palavra só: "Juro." No alto da avenida fica o Palácio do Juramento, cavado na rocha. Mais abaixo, a Forja Imperial vende o melhor aço do continente, e a taverna A Bigorna Fria serve cerveja a quem tem marca.',
        'Acima de tudo, lá longe, a forja do Monte Juramento brilha no topo da montanha como um olho que não pisca.'
      ],
      fx: [{ flag: 'i_ferro_entrou' }],
      op: [
        { t: 'Passar na Forja Imperial', loja: 'ferro' },
        { t: 'Seguir para o centro da cidade', fx: [{ missao: 'i_ferro', etapa: 0 }, { missao: 'i_ferro', etapa: 1 }], fim: true },
        { t: 'Ir direto à Bigorna Fria e pedir uma cerveja', fx: [{ missao: 'i_ferro', etapa: 0 }, { missao: 'i_ferro', etapa: 1 }, { ouro: -1 }], fim: true }
      ]
    }
  }
});

/* ---------- 4. A corte ---------- */
C.cena('i_ferro_corte', {
  t: 'A Sala do Juramento',
  nos: {
    ini: {
      txt: [
        'O Palácio do Juramento é uma única sala do tamanho de uma catedral, cavada no coração da montanha. Não há tapeçarias nem ouro. Há ferro: colunas, piso, teto, tudo da mesma cor de cinza molhada. No centro, sobre um atril, o Livro dos Juramentos, grosso como um tronco, e ao lado dele um velho que escreve sem parar.',
        'Ao pé do trono, uma mulher de trinta anos com gola alta de couro, a única pessoa em Ferrumgard de peito coberto: Ione Vaskor, a herdeira. No trono, Aurelian Vaskor.',
        'Ele é maior do que deveria ser um homem. A armadura tem marcas de séculos de martelo, e o martelo descansa atravessado nos joelhos. O peito dele está nu, e é o único peito nu da cidade que não tem marca nenhuma. A Lei não jura, dizem em Durnhal. A Lei é.'
      ],
      op: [
        { t: 'Ajoelhar como manda o protocolo', ir: 'fala' },
        { t: 'Ficar de pé', ir: 'de_pe' },
        { t: '[Herdeiro Nobre] Apresentar-se pelo nome da sua casa', se: { antecedente: 'nobre' }, ir: 'nobre' }
      ]
    },
    de_pe: {
      txt: '— Como preferirem — diz o Imperador, com uma voz que não precisa subir. — Joelho não é juramento. Já vi muito joelho dobrado em cima de faca escondida.',
      op: [
        { t: 'Continuar de pé', ir: 'fala' },
        { t: 'Ajoelhar mesmo assim', ir: 'fala' }
      ]
    },
    nobre: {
      txt: 'Aurelian ouve o sobrenome e inclina a cabeça um dedo. — Conheci a sua casa. Ela me deve dois juramentos e um filho. Não vou cobrar hoje.',
      fx: [{ rep: 'ferro', v: 1 }],
      op: [
        { t: 'Agradecer a cortesia', ir: 'fala' },
        { t: 'Dizer que a sua casa não deve nada a ele', fx: [{ rep: 'ferro', v: -1 }], ir: 'fala' }
      ]
    },
    fala: {
      txt: [
        '— Querem ver o monstro? — começa ele. — Olhem. Eu marco crianças. Enforco padeiras. Faço os mortos cavarem. Tudo isso é verdade e está escrito naquele livro, com data.',
        '— Agora ouçam o que havia antes. Quando a Morte se partiu, a palavra se partiu junto. Um homem jurava fidelidade de manhã e vendia o rei à tarde, e nada acontecia com ele. Exércitos trocavam de lado no meio da carga. Pais prometiam a mesma filha a dois noivos. Eu vi a minha aldeia ser queimada por desertores que tinham jurado protegê-la, e vi os mesmos desertores beberem no enterro.',
        '— Hoje, em Durnhal, a palavra vale. A ponte fica de pé porque o construtor jurou. O devedor paga porque jurou. A mãe entrega o filho desertor porque jurou, e é por isso que não há desertores. Isso tem um preço, e eu cobro. Não escondo de ninguém.',
        '— Não peço que gostem de mim. Peço que olhem para a Planície Rubra, para Brumafunda, para qualquer lugar onde a palavra não vale, e depois façam a conta.'
      ],
      op: [
        { t: 'Perguntar para que serve a forja no topo do Monte', ir: 'preco' },
        { t: 'Dizer na cara dele que aquilo é tirania', ir: 'tirania' },
        { t: 'Perguntar o que ele quer do grupo', ir: 'servico' }
      ]
    },
    preco: {
      txt: [
        '— A forja é minha — responde Aurelian. — O que ela faz não é assunto de estrangeiro. O que ela come, posso dizer: o minério das Minas de Durn, que os condenados cavam. Cada condenado quebrou uma promessa, e cada pedra arrancada é a promessa sendo paga. — Ele dá de ombros. — Morto, o condenado cava melhor. Não come e não reclama.',
        'Junto ao atril, a pena do escrivão para por um instante, como se a resposta estivesse incompleta. Depois volta a correr.'
      ],
      op: [
        { t: 'Insistir: para que serve a forja?', ir: 'corredor' },
        { t: 'Olhar para o escrivão em vez do Imperador', ir: 'corredor' }
      ]
    },
    tirania: {
      txt: '— É — diz Aurelian. Só isso. Deixa a palavra ficar no ar até esfriar. — Tirania é quando o forte faz o que quer. Eu faço o que prometi. Se houver um jeito mais barato de fazer a palavra dos homens valer, tragam. Eu escuto. Ninguém trouxe em trezentos anos.',
      op: [
        { t: 'Sustentar o olhar dele', ir: 'corredor' },
        { t: 'Calar', ir: 'corredor' }
      ]
    },
    servico: {
      txt: '— Existem pessoas arrancando a marca do peito com faca quente — diz o Imperador. — Chamam a si mesmas de Desmarcadas. Escondem-se nas galerias velhas das Minas de Durn e roubam pólvora da minha Paliçada. Tragam-me a líder, Hedda, viva ou só a cabeça, e eu dou o meu selo. Com ele, a Porta do Juramento se abre, e quem o carrega sobe a montanha como Guardião do Juramento. Pouca gente viu a forja de perto.',
      fx: [{ flag: 'i_ferro_oferta' }],
      op: [
        { t: 'Dizer que vai pensar', ir: 'corredor' },
        { t: 'Perguntar quanto vale a cabeça de Hedda em ouro', fx: [{ rep: 'ferro', v: 1 }], ir: 'corredor' }
      ]
    },
    corredor: {
      txt: [
        'A audiência termina como começou, sem cerimônia. O Imperador volta a olhar para o nada, e um juramentado acompanha {voces} até a saída.',
        'No corredor, duas coisas acontecem quase ao mesmo tempo. Ione Vaskor passa sem virar a cabeça e diz, baixo: — Capela do Primeiro Prego. Hoje à noite. E o velho escrivão deixa cair um papel dobrado aos pés de {lider}: "Arquivo. Depois que o palácio dormir."'
      ],
      op: [
        { t: 'Ir à capela encontrar Ione', se: { semFlag: 'i_ferro_ione' }, ir: 'ione' },
        { t: 'Ir ao arquivo encontrar o escrivão', se: { semFlag: 'i_ferro_hollen' }, ir: 'hollen' },
        { t: 'Não ir a lugar nenhum hoje', ir: 'fim_noite' },
        { t: 'Seguir o juramentado até a porta, em silêncio', ir: 'fim_noite' }
      ]
    },
    ione: {
      txt: [
        'A Capela do Primeiro Prego é uma sala pequena com um único prego de ferro cravado no altar. Ione espera sentada no chão, de costas para a porta, o que em Ferrumgard é uma forma de confiança.',
        'Ela abre a gola. Por baixo há uma marca diferente das outras, mais funda, com as letras desenhadas por uma mão paciente. — Ele mesmo fez, quando eu tinha sete anos. "Obedecerei ao meu pai em tudo." Não posso levantar a mão contra ele. Não posso dizer em voz alta o que quero. — Ela pega um carvão e escreve no chão, em letras tortas: QUERO QUE ELE MORRA.',
        'Quando a mão termina a última letra, a marca acende e Ione morde a própria manga para não gritar. — Quando chegar a hora — diz ela, com os olhos molhados —, eu dou a chave da Porta do Juramento. Em troca, alguém do grupo jura para mim. Depois eu fico com o trono. A forja fica com quem tiver estômago para ela.'
      ],
      fx: [{ flag: 'i_ferro_ione' }],
      op: [
        { t: 'Ir ao arquivo encontrar o escrivão', se: { semFlag: 'i_ferro_hollen' }, ir: 'hollen' },
        { t: 'Voltar para a cama', ir: 'fim_noite' },
        { t: 'Dizer a Ione que vai pensar no juramento', ir: 'fim_noite' }
      ]
    },
    hollen: {
      txt: [
        'O arquivo do palácio são corredores e mais corredores de prateleiras de ferro, e em cada prateleira cópias do Livro, e em cada cópia milhões de promessas. Hollen Grau espera com uma vela. De perto, ele parece não dormir há anos, e é verdade: o juramento do cargo é anotar toda promessa feita em Durnhal, e em Durnhal as promessas não param de noite.',
        '— A primeira página do Livro é lacrada — diz ele. — É o Juramento Primeiro, o pacto do Imperador com a montanha. Ninguém lê. Eu acho que ele quebrou o que jurou, e que a forja aceitou o preço de outros no lugar do dele. Se eu arrancar a página, morro: o Livro é preso ao escrivão. Ainda não tenho coragem. — Ele ri sem som. — Quarenta anos escrevendo a coragem dos outros.',
        '— Vão às Minas de Durn. Vejam o que cava o minério. Depois, se ainda quiserem, voltem a falar comigo. Mostrem esta nota aos capatazes: ela abre os poços de baixo.'
      ],
      fx: [{ flag: 'i_ferro_hollen' }],
      op: [
        { t: 'Ir à capela encontrar Ione', se: { semFlag: 'i_ferro_ione' }, ir: 'ione' },
        { t: 'Voltar para a cama', ir: 'fim_noite' },
        { t: 'Perguntar ao escrivão se ele ainda sonha', ir: 'fim_noite' }
      ]
    },
    fim_noite: {
      txt: 'De manhã, Ferrumgard acorda com o sino das forjas e com a fila do Mercado da Delação já dobrando a esquina. A audiência com o Imperador está anotada no Livro, com data, hora e o nome de cada um.',
      fx: [{ flag: 'i_ferro_audiencia' }, { xp: 200 }],
      op: [
        { t: 'Sair do palácio sem olhar para trás', fx: [{ missao: 'i_ferro', etapa: 2 }], fim: true },
        { t: 'Parar diante do Livro dos Juramentos e procurar o próprio nome', fx: [{ missao: 'i_ferro', etapa: 2 }, { flag: 'i_ferro_viu_nome' }], fim: true }
      ]
    }
  }
});

/* ---------- 5. O Mercado da Delação ---------- */
C.cena('i_ferro_delacao', {
  t: 'O Mercado da Delação',
  nos: {
    ini: {
      txt: [
        'A Praça do Ouvido tem um balcão comprido, de pedra, com vinte guichês e vinte escreventes. Num quadro de ardósia, os preços do dia: contrabando, 5 po. Juramento quebrado, 10 po. Desmarcado, 50 po. A fila dá a volta na praça. Ninguém fala alto, ninguém fura a fila. É o lugar mais organizado de Vaelmor.',
        'No guichê da frente, uma mulher de avental de ferreiro dita um nome com a voz firme e os olhos inchados. — Anselm Talhadeira. Meu filho. Dezenove anos. Arrancou a marca na semana passada. Está escondido na forja do tio, na Rua do Fole. — O escrevente anota, carimba e conta cinquenta moedas na mão dela. Dois juramentados saem andando, sem pressa.',
        'Na fila, logo atrás, uma mulher grandalhona de braços cobertos de queimaduras antigas bufa. — Rika fez certo. Se não contasse, iam enforcar a família inteira por acobertar. Gunda Ferrolho, da Bigorna Fria — se apresenta, sem que ninguém pergunte.'
      ],
      fx: [{ flag: 'i_ferro_delacao_vista' }],
      op: [
        { t: 'Ouvir o que Gunda tem a dizer', ir: 'gunda' },
        { t: 'Não perder tempo com ela', ir: 'escolha' }
      ]
    },
    gunda: {
      txt: [
        '— Eu nasci em Pedravela, perto da Planície — diz Gunda. — Antes do Juramento. Quando eu tinha onze anos, uma companhia de soldados jurou proteger a vila em troca de comida. Comeram por um inverno inteiro. Na primavera, venderam a gente para os coletores de anos dos elfos e ficaram com as nossas casas. Jurar não custava nada naquele tempo. Ninguém pagava.',
        '— Hoje eu durmo de porta aberta. Hoje, quando um homem jura que vai pagar a cerveja, ele paga. — Ela bate no próprio peito, na marca grossa e antiga. — Isto aqui dói quando eu minto. Ótimo. Prefiro um mundo onde mentir dói. Quem vem de fora chora pelos enforcados. Ninguém chora pelos que não foram roubados, nem vendidos, nem queimados, porque a Lei estava de pé.'
      ],
      op: [
        { t: 'Dizer que ela tem razão', fx: [{ rep: 'ferro', v: 1 }], ir: 'escolha' },
        { t: 'Perguntar quantos vizinhos ela já vendeu', ir: 'escolha' },
        { t: 'Não responder', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Os dois juramentados já dobraram a esquina da Rua do Fole. Rika Talhadeira guarda as moedas no avental e fica parada no meio da praça, sem saber para onde ir.',
      op: [
        { t: 'Correr na frente dos juramentados e avisar o rapaz', teste: { per: 'atletismo', cd: 13 }, ok: 'anselm', falha: 'tarde' },
        { t: 'Pedir a Rika um jeito de salvar o filho', teste: { per: 'persuasao', cd: 14 }, ok: 'rika', falha: 'rika_falha' },
        { t: 'Ajudar os juramentados a pegar o rapaz, pela recompensa', fx: [{ ouro: 30 }, { trevas: 1, em: 'escolher' }, { rep: 'ferro', v: 1 }, { flag: 'i_ferro_vendeu' }], ir: 'vendido' },
        { t: 'Não se meter', ir: 'levado' }
      ]
    },
    rika: {
      txt: 'Rika não pode desdizer: a marca queimaria. Mas pode falar de outra coisa. — A forja do meu irmão tem um alçapão para o canal de escória — diz ela, olhando o chão, como quem fala do tempo. — Juramentado de armadura não cabe no alçapão. Cabe um rapaz magro. E quem for buscar ele.',
      op: [
        { t: 'Agradecer e correr', ir: 'anselm' },
        { t: 'Prometer a ela que o filho vai viver', ir: 'anselm' }
      ]
    },
    rika_falha: {
      txt: '— Eu já fiz o que tinha de fazer — diz Rika, e vai embora sem olhar para trás. Quando {voces} chega{m} à Rua do Fole, os juramentados já estão saindo da forja.',
      op: [
        { t: 'Correr assim mesmo', ir: 'tarde' },
        { t: 'Gritar o nome do rapaz pela rua', ir: 'tarde' }
      ]
    },
    tarde: {
      txt: 'Os juramentados arrastam Anselm Talhadeira pela rua, um de cada lado. No peito dele, onde devia estar a marca, há uma cratera de carne lisa e brilhante, como cera derretida. Ele não resiste. Só pede, alto, que não contem à mãe para onde o levam.',
      op: [
        { t: 'Tomar o rapaz dos juramentados', luta: { inim: [['juramentado', 2]], ok: 'resgate', fuga: 'levado' } },
        { t: 'Deixar que o levem', ir: 'levado' }
      ]
    },
    resgate: {
      txt: 'O segundo juramentado cai de joelhos com uma lâmina enfiada entre as placas e fica ali, ajoelhado, sangrando pelo gorjal. A rua inteira assiste das janelas. Até o fim do dia, cada uma daquelas janelas terá passado pelo Mercado da Delação.',
      fx: [{ flag: 'i_ferro_procurados' }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Pegar o rapaz pelo braço e correr', ir: 'anselm' },
        { t: 'Olhar para as janelas, uma por uma', ir: 'anselm' }
      ]
    },
    anselm: {
      txt: [
        'Anselm é magro, com mãos de ferreiro e um sorriso que não combina com nada daquilo. Leva {voces} pelo canal de escória até o lado de fora dos muros. — Minha mãe fez o que tinha de fazer — diz ele, antes que alguém pergunte. — Eu sabia que ela ia fazer. Arranquei a marca assim mesmo.',
        '— Se quiserem conhecer quem vive sem marca, procurem as galerias velhas das Minas de Durn. A senha é pão quente. Hedda vai querer ver a cara de quem tirou um Desmarcado das mãos da Lei.'
      ],
      fx: [{ flag: 'i_ferro_anselm' }, { flag: 'i_ferro_pista_desmarcados' }, { rep: 'povo', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Deixá-lo ir e voltar para a cidade', fim: true },
        { t: 'Dar a ele umas moedas para a estrada', fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    vendido: {
      txt: 'O escrevente paga a recompensa sem pestanejar: a Lei não discrimina estrangeiro na hora de pagar. Do outro lado da praça, Rika Talhadeira olha para {voces}. Não diz nada. Em Ferrumgard, ninguém precisa dizer nada.',
      op: [
        { t: 'Contar as moedas', ir: 'levado' },
        { t: 'Sustentar o olhar de Rika', ir: 'levado' }
      ]
    },
    levado: {
      txt: 'À tarde, a Avenida das Cem Forcas ganha uma placa nova: "Anselm Talhadeira: arrancou o Juramento." Rika recebe a licença da forja renovada por mais dez anos. Pendura o papel na parede da oficina, ao lado do avental do filho, e volta a bater o ferro.',
      op: [
        { t: 'Ir embora da praça', fim: true },
        { t: 'Passar pela Avenida e ler a placa nova', fim: true }
      ]
    }
  }
});

/* ---------- 6. As minas ---------- */
C.cena('i_ferro_minas', {
  t: 'As Galerias dos Condenados',
  nos: {
    ini: {
      txt: [
        'A boca das Minas de Durn é um arco de pedra com correntes penduradas, e as correntes se mexem sozinhas, porque do outro lado alguém sempre as puxa. Lá de dentro vem um barulho que não para: picareta na rocha, picareta na rocha, picareta na rocha, no mesmo ritmo, como um coração de pedra.',
        'Os capatazes vivos ficam do lado de fora, bebendo chá e contando pedras num ábaco. Os do lado de dentro estão mortos há anos e continuam estalando o chicote no compasso das picaretas.'
      ],
      extra: [{ se: { flag: 'i_ferro_bertilda_minas' }, txt: 'Numa leva de condenados que entra acorrentada, uma mulher de braços grossos reconhece {voces} e desvia o rosto: Bertilda Moenda, a padeira da Forca Alta.' }],
      op: [
        { t: 'Mostrar a nota do Escrivão-Mor e descer como inspetores', se: { flag: 'i_ferro_hollen' }, mostrar: 'Sem um papel do palácio, os capatazes não deixam ninguém passar do terceiro poço.', ir: 'descida' },
        { t: 'Misturar-se à leva da manhã, de cabeça baixa e corrente frouxa', teste: { per: 'enganacao', cd: 13, quem: 'grupo' }, ok: 'descida', falha: 'capataz' },
        { t: 'Procurar a entrada das galerias velhas e dizer a senha', se: { flag: 'i_ferro_pista_desmarcados' }, mostrar: 'Ninguém contou ao grupo onde ficam as galerias velhas.', ir: 'galerias' },
        { t: 'Voltar outra hora', fim: true }
      ]
    },
    capataz: {
      txt: 'Um capataz morto para na frente de {lider}, inclina a cabeça e fareja como um cão. Reconhece o cheiro de gente viva sem corrente. O chicote estala, e das paredes descem os que estavam cavando.',
      op: [
        { t: 'Lutar', luta: { inim: [['sepulcral', 1], ['inquieto', 3]], ok: 'descida', fuga: 'fora' } },
        { t: 'Correr para a saída', ir: 'fora' }
      ]
    },
    fora: {
      txt: '{Voces} sai{m} para a luz com os mortos batendo as picaretas lá atrás, sem pressa. Eles não perseguem ninguém. Não foram mandados.',
      op: [
        { t: 'Ir embora das minas', fim: true },
        { t: 'Ficar ouvindo as picaretas mais um pouco', fx: [{ cond: 'amedrontado', em: 'aleatorio' }], fim: true }
      ]
    },
    galerias: {
      txt: [
        'Atrás de um desabamento antigo há uma fresta que ninguém olharia duas vezes. {lider} diz a senha para o escuro. O escuro responde com uma besta engatilhada e, depois, com uma risada. — Pão quente. Faz tempo que não ouço isso. Entrem, e não pisem nos trilhos.',
        'Os Desmarcados levam {voces} por galerias abandonadas, mais fundas que as dos capatazes, até um mirante natural sobre o Poço Mestre.'
      ],
      op: [
        { t: 'Seguir os Desmarcados sem perguntar nada', ir: 'veio' },
        { t: 'Perguntar quantos eles são', ir: 'veio' }
      ]
    },
    descida: {
      txt: [
        'As galerias descem em espiral. Quanto mais fundo, menos vivos. No quinto poço já não há nenhum: só condenados mortos, cavando com picaretas gastas até o cabo e, quando o cabo quebra, com as mãos. Os dedos de muitos terminam em osso branco, polido pela rocha.',
        'Todos têm a marca no peito, e todas as marcas brilham, fracas, no ritmo do trabalho. Um velho de barba comprida para um instante, e a marca dele acende forte; ele volta a cavar. Não é o chicote que os move. É a promessa quebrada, que continua cobrando.'
      ],
      extra: [{ se: { flag: 'i_ferro_bertilda_minas' }, txt: 'Bertilda está numa galeria de vivos, no terceiro poço, puxando carrinho. Quando passa, diz só: — Pelo menos aqui ninguém aplaude.' }],
      op: [{ t: 'Seguir o veio até o fundo', ir: 'veio' }, { t: 'Parar para ver o velho de barba comprida cavar', ir: 'veio' }]
    },
    veio: {
      txt: [
        'No fundo de tudo fica o Poço Mestre: uma fenda na rocha onde corre um veio de metal vermelho, grosso como o tronco de uma árvore, que pulsa devagar, como se tivesse sangue. Centenas de mortos o atacam com picaretas. Cada pedaço arrancado vai para caçambas presas a uma corrente que sobe pela escuridão até perder de vista: até o topo do Monte Juramento, até a forja.',
        'Nas paredes do poço há nomes riscados, milhares, uns por cima dos outros. São os nomes de quem cavou ali. Quando um morto se desfaz de tanto trabalhar, outro desce no lugar.',
        'É isso que o Imperador chama de preço. Não é o ferro: é a dívida. A montanha come juramento quebrado, e os condenados são a comida.'
      ],
      fx: [{ flag: 'i_ferro_minas_vistas' }, { xp: 300 }],
      op: [
        { t: 'Descer até a borda do Poço', fx: [{ missao: 'i_ferro', etapa: 3 }], ir: 'hedda' },
        { t: 'Ficar contando os nomes riscados na parede', fx: [{ missao: 'i_ferro', etapa: 3 }, { cond: 'amedrontado', em: 'aleatorio' }], ir: 'hedda' }
      ]
    },
    hedda: {
      txt: [
        'Uma mulher desce pela parede do poço numa corda, sem pressa, e para na frente de {voces}. Tem a cabeça raspada, um machado de mineiro nas costas e, no lugar da marca, uma cicatriz funda e repuxada que vai da clavícula ao esterno. Hedda Sem-Marca. Atrás dela, vinte ou trinta Desmarcados, cada um com a sua cratera no peito.',
        '— O Imperador diz que sem a Lei o mundo vira traição — fala ela. — Eu digo que uma promessa que vale porque dói não é promessa. É medo com papel passado. — Ela aponta o veio com o queixo. — Temos pólvora. Se o Poço Mestre desabar, a forja passa fome. Se a forja passa fome, o velho sente. Precisamos de gente que saiba lutar.'
      ],
      extra: [
        { se: { ou: [{ flag: 'i_ferro_bertilda_livre' }, { flag: 'i_ferro_anselm' }] }, txt: 'Hedda já sabe quem {voces} {sao}. — Tiraram gente nossa das mãos da Lei. Aqui embaixo isso vale mais que ouro.' },
        { se: { flag: 'i_ferro_frascos' }, txt: 'Os olhos dela caem na caixa de frascos da Paliçada. — Isso é o que eu penso que é? Com isso, metade do meu povo deixa de ter cheiro.' }
      ],
      op: [
        { t: 'Entregar a caixa de frascos aos Desmarcados', se: { flag: 'i_ferro_frascos' }, fx: [{ limpa: 'i_ferro_frascos' }, { flag: 'i_ferro_frascos_entregues' }, { rep: 'povo', v: 2 }, { ouro: 60 }, { xp: 100 }], ir: 'hedda' },
        { t: 'Rezar pelos mortos do Poço a prece da Morte Una', se: { semFlag: 'i_ferro_prece' }, fx: [{ flag: 'i_ferro_prece' }], teste: { per: 'religiao', cd: 15 }, ok: 'soltos', falha: 'nao_soltam' },
        { t: '[Clérigo] Rezar pelos mortos como se reza na Abadia', se: [{ classe: 'clerigo' }, { semFlag: 'i_ferro_prece' }], fx: [{ flag: 'i_ferro_prece' }], teste: { per: 'religiao', cd: 12 }, ok: 'soltos', falha: 'nao_soltam' },
        { t: '[Coveiro de Brumafunda] Deitar os mortos como se deita em Brumafunda', se: [{ antecedente: 'coveiro' }, { semFlag: 'i_ferro_prece' }], fx: [{ flag: 'i_ferro_prece' }], teste: { per: 'medicina', cd: 12 }, ok: 'soltos', falha: 'nao_soltam' },
        { t: 'Ouvir o plano e prometer voltar quando for a hora', fx: [{ flag: 'i_ferro_hedda' }], ir: 'plano' },
        { t: 'Atacar os Desmarcados e levar a cabeça de Hedda ao Imperador', luta: { inim: [['capitao_bandido', 1], ['bandido', 4]], ok: 'hedda_morta', fuga: 'fuga_hedda' } }
      ]
    },
    soltos: {
      txt: [
        'A prece é velha, das que se rezam baixo em Brumafunda para quem precisa morrer de verdade. {ator} a diz em voz alta no fundo do Poço Mestre, e por um momento as picaretas param de bater.',
        'Doze mortos, os mais próximos, largam as ferramentas. A marca no peito deles apaga, como brasa que alguém pisou. Eles se deitam no chão, devagar, com o cuidado de gente cansada, e ficam quietos. Ficam mortos. Hedda tira o capacete.',
        'Lá em cima, na boca da corrente, nada muda. A forja do Monte Juramento continua acesa do mesmo jeito. E isso quer dizer uma coisa: o trabalho dos mortos não segura forja nenhuma. A montanha tem juramento de sobra para comer. As minas não são preço. São castigo. São exemplo.'
      ],
      fx: [{ flag: 'i_ferro_soltou_mortos' }, { rep: 'igreja', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Fechar os olhos dos mortos que deitaram', ir: 'hedda' },
        { t: 'Voltar a falar com Hedda', ir: 'hedda' }
      ]
    },
    nao_soltam: {
      txt: 'As palavras saem certas, mas o Poço não escuta. Os mortos continuam cavando, e um deles vira a cabeça para {ator} com uma expressão que, num vivo, seria pena.',
      op: [
        { t: 'Baixar a cabeça e voltar a Hedda', ir: 'hedda' },
        { t: 'Pedir desculpas ao morto que olhou', ir: 'hedda' }
      ]
    },
    plano: {
      txt: 'Hedda cospe no chão, o que entre os Desmarcados vale um aperto de mão. — Quando quiserem, voltem pelas galerias velhas. A pólvora está guardada. O resto é coragem e hora certa. Mas antes olhem bem o velho na cara, lá em Ferrumgard. Quero gente que saiba o que está derrubando.',
      op: [
        { t: 'Subir de volta pelas galerias velhas', fim: true },
        { t: 'Dividir uma garrafa com os Desmarcados antes de ir', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    hedda_morta: {
      txt: [
        'Os Desmarcados lutam como quem não tem mais nada a perder, porque não tem. Quando acaba, Hedda está encostada no veio vermelho, com o machado ainda na mão e o peito aberto de novo, dessa vez por {voces}. A cicatriz onde estava a marca nem aparece mais.',
        '{lider} corta a cabeça dela. Leva tempo. Em volta, os mortos continuam cavando, sem olhar.'
      ],
      fx: [{ flag: 'i_ferro_hedda_morta' }, { flag: 'i_ferro_cabeca' }, { trevas: 2, em: 'lider' }, { rep: 'ferro', v: 2 }, { rep: 'povo', v: -2 }],
      op: [
        { t: 'Embrulhar a cabeça num saco e subir', fim: true },
        { t: 'Fechar os olhos dela antes de subir', fim: true }
      ]
    },
    fuga_hedda: {
      txt: '{Voces} recua{m} pelas galerias com virotes batendo na rocha. Os Desmarcados não perseguem: conhecem as minas e sabem que não precisam. Daqui para a frente, ninguém nas galerias velhas vai abrir a fresta para o grupo.',
      op: [
        { t: 'Sair das minas', fim: true },
        { t: 'Gritar pela fresta que foi um erro', fim: true }
      ]
    }
  }
});

/* ---------- 7. A conspiração ---------- */
C.cena('i_ferro_conspiracao', {
  t: 'Três Portas para a Montanha',
  nos: {
    ini: {
      txt: [
        'Há três jeitos de passar pela Porta do Juramento, a meia altura do Monte, e os três têm dono.',
        'Hedda Sem-Marca tem pólvora e uma galeria que sobe por dentro da montanha, pelo poço da corrente de minério. Ione Vaskor tem a chave da Porta e um juramento esperando quem o faça. O Imperador tem o selo dos Guardiões, e o preço dele é a cabeça de Hedda.',
        'E há Hollen Grau, que não abre porta nenhuma, mas guarda numa página lacrada a única coisa que Aurelian Vaskor talvez não consiga responder.'
      ],
      op: [
        { t: 'Pesar cada porta com calma', ir: 'escolha' },
        { t: 'Já saber qual porta abrir', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Lá fora, Ferrumgard trabalha no compasso das forjas. Cada dia que passa, a fila do Mercado da Delação dobra a esquina de novo.',
      op: [
        { t: 'Pedir a Hollen que arranque a página do Juramento Primeiro', se: [{ flag: 'i_ferro_hollen' }, { semFlag: 'i_ferro_pagina' }], ir: 'pagina' },
        { t: 'Acender a pólvora com os Desmarcados', se: [{ flag: 'i_ferro_hedda' }, { semFlag: 'i_ferro_hedda_morta' }], mostrar: 'É preciso ter ouvido o plano de Hedda nas Minas de Durn.', ir: 'rebeldes' },
        { t: 'Ir à Capela do Primeiro Prego e aceitar a chave de Ione', ir: 'ione' },
        { t: 'Levar a cabeça de Hedda ao Imperador', se: { flag: 'i_ferro_cabeca' }, ir: 'coroa_cabeca' },
        { t: 'Entregar os Desmarcados ao Imperador', se: [{ flag: 'i_ferro_hedda' }, { semFlag: 'i_ferro_hedda_morta' }], ir: 'coroa' },
        { t: 'Pensar melhor e voltar depois', fim: true }
      ]
    },
    pagina: {
      txt: [
        'Hollen Grau ouve o pedido com a pena parada na mão. Depois se levanta, pela primeira vez em muitos anos, e vai até o Livro dos Juramentos como quem vai até um caixão.',
        'O lacre é de ferro. Ele o quebra com os dedos. A marca do cargo, que ele tem no pescoço, acende tão forte que a pele em volta borbulha. Hollen arranca a primeira página do Livro com um puxão só e cai de joelhos, segurando o papel contra o peito.',
        '— Leiam alto — diz, entre os dentes. — Quero ouvir antes. — {lider} lê: "Eu, Aurelian Vaskor, juro sustentar toda promessa feita sob o céu, e juro pagar o preço com a minha própria carne, enquanto houver carne." Hollen sorri. — Trezentos anos. Trezentos anos a forja cobrando de nós o que ele jurou pagar sozinho.',
        'Quando ele para de respirar, a pena cai no chão e rola até os pés de {lider}. O Livro, sem escrivão, fica em silêncio pela primeira vez desde que existe.'
      ],
      fx: [{ flag: 'i_ferro_pagina' }, { xp: 200 }, { log: 'Hollen Grau morreu ao arrancar a página do Juramento Primeiro: Aurelian jurou pagar o preço da Lei com a própria carne.' }],
      op: [
        { t: 'Guardar a página junto ao peito', ir: 'escolha' },
        { t: 'Fechar os olhos de Hollen e cobrir o rosto dele com a toga', fx: [{ rep: 'igreja', v: 1 }], ir: 'escolha' }
      ]
    },
    ione: {
      txt: [
        'Ione Vaskor espera na Capela do Primeiro Prego com uma chave de ferro no colo, grande como uma adaga. — A Porta do Juramento — diz ela. — Meu pai acha que ela só obedece a ele. Obedece a quem tem o sangue dele, e eu ainda tenho.',
        '— O preço é simples. Alguém do grupo põe a mão no prego e jura: "Aurelian Vaskor não descerá vivo da montanha, ou eu não descerei." Depois disso, a chave é de quem jurou. — Ela não sorri. — Não precisa me olhar assim. Passei a vida obedecendo a um juramento que não escolhi. Esse, pelo menos, se escolhe.'
      ],
      extra: [{ se: { semFlag: 'i_ferro_ione' }, txt: 'Antes de falar do preço, ela abre a gola e mostra a marca que o pai fez nela aos sete anos: "Obedecerei ao meu pai em tudo." — Não posso levantar a mão contra ele — diz. — Preciso de mãos que possam.' }],
      fx: [{ flag: 'i_ferro_ione' }],
      op: [
        { t: 'Jurar sobre o prego', fx: [{ flag: 'i_ferro_pacto_ione' }, { dano: '1d6', t: 'fogo', em: 'escolher' }], ir: 'ione_jurou' },
        { t: 'Recusar o juramento', ir: 'escolha' }
      ]
    },
    ione_jurou: {
      txt: [
        'O prego está quente. As palavras saem e se assentam no peito de {ator} como uma costela a mais. Ione entrega a chave com as duas mãos. — A Porta fica a meia altura da Escada dos Juramentos. Lá em cima, ele vai tentar convencer quem chegar. Ele sempre convence. Lembre do que jurou.',
        '— Quando ele morrer, o trono é meu — diz ela, por fim. — A forja fica com quem tiver estômago.'
      ],
      fx: [{ flag: 'i_ferro_chave' }, { flag: 'i_ferro_lado' }, { missao: 'i_ferro', etapa: 4 }, { xp: 400 }],
      op: [
        { t: 'Guardar a chave e ir embora', fim: true },
        { t: 'Perguntar a Ione o que ela vai fazer com o trono', fim: true }
      ]
    },
    rebeldes: {
      txt: [
        'A pólvora dos Desmarcados está em barris roubados da Paliçada, com o selo do Império ainda na madeira. Hedda distribui as tarefas como quem divide pão. O plano é simples: descer os barris pelo poço da corrente até o Poço Mestre, acender, correr.',
        'O problema é a galeria quatro, logo acima do Poço. Lá dormem os condenados vivos, quarenta e poucos, acorrentados às paredes. Se o Poço desabar, a galeria desaba junto.',
        '— São condenados de qualquer jeito — diz Hedda, sem olhar para ninguém. — Morrem hoje ou morrem cavando daqui a dez anos, e depois continuam cavando. Assim, pelo menos, descansam.'
      ],
      extra: [{ se: { flag: 'i_ferro_bertilda_minas' }, txt: 'Bertilda Moenda está na galeria quatro.' }],
      op: [
        { t: 'Acender o pavio agora', fx: [{ trevas: 1, em: 'escolher' }], ir: 'explosao' },
        { t: 'Tirar os vivos da galeria quatro antes', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'tirou', falha: 'alarme' }
      ]
    },
    explosao: {
      txt: [
        'O estrondo vem de baixo, como se a montanha tivesse engolido uma coisa grande demais. Poeira sai de todas as galerias ao mesmo tempo. Da galeria quatro não sai nada nem ninguém.',
        'Lá em cima, pela primeira vez em trezentos anos, a forja do Monte Juramento treme e fica vermelha em vez de branca. Hedda limpa a boca com a mão. — Agora ele sabe que a gente existe. A galeria da corrente sobe até a Porta. Quando quiserem, é por ali.'
      ],
      extra: [{ se: { flag: 'i_ferro_bertilda_minas' }, txt: 'Ninguém fala o nome de Bertilda. Não há o que falar.' }],
      fx: [{ flag: 'i_ferro_rebeldes' }, { flag: 'i_ferro_lado' }, { rep: 'ferro', v: -2 }, { missao: 'i_ferro', etapa: 4 }, { xp: 400 }],
      op: [
        { t: 'Subir pela galeria da corrente', fim: true },
        { t: 'Ficar olhando a poeira da galeria quatro baixar', fx: [{ cond: 'amedrontado', em: 'aleatorio' }], fim: true }
      ]
    },
    alarme: {
      txt: 'Um condenado acorda gritando, e o grito sobe pelas galerias até os capatazes. Em minutos, um inquisidor e seus juramentados descem pelo poço com tochas.',
      op: [
        { t: 'Segurar a galeria enquanto os vivos fogem', luta: { inim: [['inquisidor', 1], ['juramentado', 2]], ok: 'tirou', fuga: 'hedda_cai' } },
        { t: 'Abandonar os vivos e acender o pavio agora', fx: [{ trevas: 1, em: 'escolher' }], ir: 'explosao' }
      ]
    },
    tirou: {
      txt: [
        'As correntes da galeria quatro se soltam uma a uma, com a mão na boca dos que acordam assustados. Quarenta e três condenados saem em fila pela galeria velha, descalços, sem acreditar. Hedda espera o último passar antes de acender o pavio.',
        'O Poço Mestre desaba com um estrondo que se ouve em Ferrumgard. Lá no alto, a forja treme e fica vermelha em vez de branca. — Fazia tempo que eu não salvava ninguém — resmunga Hedda. — Tinha esquecido como demora.'
      ],
      extra: [{ se: { flag: 'i_ferro_bertilda_minas' }, txt: 'Bertilda Moenda é a última da fila. Ela para na frente de {voces}, como da outra vez, mas agora diz: — Obrigada.' }],
      fx: [{ flag: 'i_ferro_rebeldes' }, { flag: 'i_ferro_lado' }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -2 }, { missao: 'i_ferro', etapa: 4 }, { xp: 500 }],
      op: [
        { t: 'Guiar os condenados até a saída das galerias', fim: true },
        { t: 'Seguir com Hedda pela galeria da corrente', fim: true }
      ]
    },
    hedda_cai: {
      txt: [
        'O grupo recua, e Hedda fica. Ela pega o barril mais próximo, encosta a tocha no pavio e corre na direção dos juramentados gritando o próprio nome. O Poço Mestre desaba sobre ela, sobre eles e sobre a galeria quatro.',
        'Lá em cima, a forja treme e fica vermelha. Os Desmarcados que sobraram mostram a galeria da corrente, que sobe até a Porta do Juramento, e não dizem mais nada.'
      ],
      fx: [{ flag: 'i_ferro_rebeldes' }, { flag: 'i_ferro_lado' }, { flag: 'i_ferro_hedda_morta' }, { rep: 'ferro', v: -2 }, { missao: 'i_ferro', etapa: 4 }, { xp: 300 }],
      op: [
        { t: 'Dizer o nome dela em voz alta', fim: true },
        { t: 'Seguir em silêncio', fim: true }
      ]
    },
    coroa: {
      txt: [
        'O Imperador não sorri quando ouve a oferta. Só faz um sinal, e em uma hora há trinta juramentados e dois inquisidores na boca das Minas de Durn, esperando quem mostre o caminho.',
        'Nas galerias velhas, ninguém desconfia. A senha ainda funciona. A fresta se abre, como sempre se abriu.'
      ],
      op: [
        { t: 'Abrir caminho para os juramentados', fx: [{ trevas: 1, em: 'todos' }, { trevas: 1, em: 'lider' }, { rep: 'ferro', v: 3 }, { rep: 'povo', v: -2 }], ir: 'massacre' },
        { t: 'Desistir no último instante e voltar', fx: [{ rep: 'ferro', v: -1 }], ir: 'escolha' }
      ]
    },
    massacre: {
      txt: [
        'Não é uma luta. Os Desmarcados dormem em redes amarradas entre os trilhos, e os juramentados entram em fila, como num exercício. O barulho dura pouco. O cheiro dura dias.',
        'Hedda é trazida viva, com os braços quebrados. Ela olha para {voces} uma vez só, sem raiva, como quem confirma uma coisa que já sabia. — Ele também me convenceu, um dia. Eu era juramentada. A vista lá de cima é bonita.',
        'No dia seguinte, a Avenida das Cem Forcas ganha a centésima primeira. Para receber o selo dos Guardiões, cada um põe a palma na chapa do palácio e jura servir à Lei. O selo é um disco de ferro frio, com a forja gravada.'
      ],
      extra: [{ se: { flag: 'i_ferro_anselm' }, txt: 'Anselm Talhadeira está entre os mortos das redes. Tinha um sorriso que não combinava com nada daquilo. Não tem mais.' }],
      fx: [{ dano: '1d6', t: 'fogo', em: 'todos' }, { flag: 'i_ferro_coroa' }, { flag: 'i_ferro_lado' }, { flag: 'i_ferro_hedda_morta' }, { flag: 'i_ferro_jurou' }, { missao: 'i_ferro', etapa: 4 }, { ouro: 200 }, { xp: 400 }],
      op: [
        { t: 'Pegar o selo e ir embora', fim: true },
        { t: 'Recusar o vinho que o Imperador oferece', fim: true }
      ]
    },
    coroa_cabeca: {
      txt: [
        'O Imperador olha a cabeça de Hedda Sem-Marca por muito tempo. — Eu marquei essa mulher quando ela tinha dezesseis anos — diz. — Foi a melhor juramentada da Paliçada.',
        'Ele manda pendurá-la na Avenida, ao lado da centésima forca. Para receber o selo dos Guardiões, cada um põe a palma na chapa e jura servir à Lei. O selo é um disco de ferro frio, com a forja gravada.'
      ],
      fx: [{ dano: '1d6', t: 'fogo', em: 'todos' }, { flag: 'i_ferro_coroa' }, { flag: 'i_ferro_lado' }, { flag: 'i_ferro_jurou' }, { limpa: 'i_ferro_cabeca' }, { missao: 'i_ferro', etapa: 4 }, { ouro: 200 }, { xp: 400 }, { rep: 'ferro', v: 1 }],
      op: [
        { t: 'Pegar o selo e ir embora', fim: true },
        { t: 'Perguntar ao Imperador quem marcou a ele', fim: true }
      ]
    }
  }
});

/* ---------- 8. A subida ---------- */
C.cena('i_ferro_subida', {
  t: 'A Escada dos Juramentos',
  nos: {
    ini: {
      txt: [
        'O Monte Juramento não parece montanha: parece uma coluna, talhada em pedra por mãos que não tinham pressa. Uma escada de três mil degraus sobe em espiral pelo lado de fora. Em cada degrau há um nome entalhado, e quem sobe pisa em todos.',
        'O calor aumenta a cada volta. Lá em cima, a forja brilha branca contra o céu. A meia altura, a escada termina numa porta de ferro do tamanho de uma casa, a Porta do Juramento, com juramentados de guarda e um inquisidor sentado num banquinho, afiando a espada como quem tricota.'
      ],
      extra: [
        { se: { nao: { nivel: 6 } }, txt: 'O inquisidor mede o grupo de cima a baixo e ri. Quem já viu o Imperador lutar sabe que só gente muito calejada desce viva da forja.' },
        { se: { semFlag: 'i_ferro_lado' }, txt: 'Ninguém passa da Porta sem um acordo com quem manda nela. Em Ferrumgard há quem tenha a chave, quem tenha o selo e quem conheça o caminho por dentro.' }
      ],
      op: [
        { t: 'Abrir a Porta com a chave de Ione', se: { flag: 'i_ferro_chave' }, mostrar: 'A Porta só abre com a chave da herdeira, com o selo do Imperador ou por dentro.', ir: 'chave' },
        { t: 'Subir por dentro, pelo poço da corrente de minério', se: { flag: 'i_ferro_rebeldes' }, mostrar: 'Só os Desmarcados conhecem o caminho por dentro da montanha.', ir: 'veia' },
        { t: 'Mostrar o selo dos Guardiões do Juramento', se: { flag: 'i_ferro_coroa' }, mostrar: 'O selo dos Guardiões tem preço, e quem cobra é o Imperador.', ir: 'escolta' },
        { t: 'Descer a montanha', fim: true },
        { t: 'Sentar num degrau e olhar a forja de longe', fim: true }
      ]
    },
    chave: {
      txt: 'A chave gira com um som de osso. Os juramentados se ajoelham, porque a chave é o sangue do Imperador e eles foram marcados para isso. O inquisidor não se ajoelha. Olha a chave, depois o rosto de quem a segura. — A herdeira mandou estrangeiros — diz. — Ela nunca mandou ninguém.',
      op: [
        { t: 'Dizer que Ione mandou o grupo jurar diante da forja', teste: { per: 'enganacao', cd: 15 }, ok: 'passou', falha: 'inquisidor' },
        { t: 'Não dar tempo a ele', luta: { inim: [['inquisidor', 1], ['juramentado', 2]], ok: 'passou', fuga: 'desce' } }
      ]
    },
    inquisidor: {
      txt: 'A marca do inquisidor nem acende: ele sabe reconhecer mentira sem precisar dela. A espada sai do colo como se sempre tivesse estado na mão.',
      op: [{ t: 'Lutar na boca da Porta', luta: { inim: [['inquisidor', 1], ['juramentado', 2]], ok: 'passou', fuga: 'desce' } }, { t: 'Recuar escada abaixo', ir: 'desce' }]
    },
    veia: {
      txt: 'O poço da corrente sobe pelo miolo da montanha, reto, escuro e quente como uma chaminé. As caçambas de minério pararam de subir desde que o Poço Mestre desabou, e a corrente pende imóvel. É por ela que {voces} sobe{m}, elo por elo, com o metal queimando as palmas.',
      op: [{ t: 'Escalar a corrente', teste: { per: 'atletismo', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '3d6', t: 'cont' }], ok: 'gargulas', falha: 'gargulas' }, { t: 'Desistir e voltar pelo poço', ir: 'desce' }]
    },
    gargulas: {
      txt: 'No alto do poço, onde a corrente entra na forja, as gárgulas que vigiam o minério acordam com o cheiro de gente. São de pedra da montanha e têm a marca do Juramento talhada no peito.',
      op: [{ t: 'Lutar no escuro da corrente', luta: { inim: [['gargula', 2]], ok: 'passou', fuga: 'desce' } }, { t: 'Soltar a corrente e despencar de volta', fx: [{ dano: '2d6', t: 'cont', em: 'todos' }], ir: 'desce' }]
    },
    escolta: {
      txt: 'O inquisidor examina o selo, morde, devolve. — Guardiões — diz. — O Imperador não dá isso a ninguém há duzentos anos. Ou {voces} {sao} muito bons, ou piores do que nós. — Ele mesmo abre a Porta e sobe até o último degrau junto, em silêncio.',
      op: [
        { t: 'Subir em silêncio ao lado do inquisidor', ir: 'passou' },
        { t: 'Perguntar ao inquisidor se ele já viu a forja de perto', ir: 'passou' }
      ]
    },
    passou: {
      txt: [
        'Lá em cima não há telhado. O topo do Monte Juramento é uma praça de pedra lisa, aberta para o céu, e no centro fica a forja: um poço de fogo branco que não faz fumaça, com uma bigorna do tamanho de um altar ao lado. O calor seca os olhos. O ar treme.',
        'Aurelian Vaskor está sozinho, de costas, batendo uma barra de ferro na bigorna. A cada golpe, faíscas sobem e não descem. Ele termina o golpe que começou antes de se virar.'
      ],
      fx: [{ flag: 'i_ferro_no_topo' }],
      op: [{ t: 'Atravessar a praça até a forja', fx: [{ missao: 'i_ferro', etapa: 5 }, { xp: 300 }], cena: 'i_ferro_forja' }, { t: 'Chamar o Imperador pelo nome antes que ele termine o golpe', fx: [{ missao: 'i_ferro', etapa: 5 }, { xp: 300 }], cena: 'i_ferro_forja' }]
    },
    desce: {
      txt: '{Voces} desce{m} a escada de três mil degraus correndo, pisando em nomes, até o calor ficar para trás. Ninguém persegue. Lá em cima, a forja continua batendo.',
      op: [
        { t: 'Descansar ao pé da montanha', fim: true },
        { t: 'Ir embora do Monte Juramento', fim: true }
      ]
    }
  }
});

/* ---------- 9. O confronto ---------- */
C.cena('i_ferro_forja', {
  t: 'A Forja que Não Apaga',
  nos: {
    ini: {
      txt: [
        '— Eu sabia que viriam — diz Aurelian. — A Lei sempre sabe. — Ele apoia o martelo no ombro. De perto, a pele dele é cheia de pequenas queimaduras antigas, séculos de faísca. Nenhuma marca de juramento.',
        '— Lá embaixo eu disse que a forja não era assunto de estrangeiro. Agora é. — Ele aponta o fogo com o martelo. — Isto não é uma forja de Durnhal. É um Pilar. Quando a Morte se partiu, o mundo perdeu o chão, e quatro de nós fizeram pacto para segurar o que restava. Eu seguro a palavra. Não a de Durnhal: a de todo mundo. Toda promessa feita sob o céu vale porque este fogo está aceso.',
        '— A trégua do Meio-Caminho. O casamento da sua irmã. A dívida que alguém tem com você. O pacto da vila com o padre que acorrenta os mortos. Se a forja apagar, tudo isso vira vento, no mesmo instante, em toda parte. Eu pago o preço em Durnhal para que o mundo não pague em toda parte. Pensem nisso com a mão no cabo da espada.'
      ],
      extra: [
        { se: { flag: 'i_ferro_rebeldes' }, txt: 'A forja está vermelha, não branca. Aurelian a olha de lado. — Hedda e a pólvora dela. A montanha ainda come. Só come mais devagar.' },
        { se: { flag: 'i_ferro_chave' }, txt: 'Os olhos dele vão até a chave. — Ione. Eu marquei aquela menina para me obedecer, e ela obedeceu: mandou outros fazerem o que ela não pode.' },
        { se: { flag: 'i_ferro_coroa' }, txt: '— Meus Guardiões. Vieram jurar de novo ou vieram quebrar o que juraram? Aqui em cima não existe meio-termo.' },
        { se: { flag: 'i_ferro_pagina' }, txt: 'A página do Juramento Primeiro pesa no bolso de {lider} como uma brasa.' }
      ],
      fx: [{ log: 'Aurelian Vaskor é um dos quatro Pilares: a forja do Monte Juramento faz valer toda promessa do mundo.' }],
      op: [
        { t: 'Pôr a mão no cabo da arma', ir: 'escolha' },
        { t: 'Deixar as mãos longe das armas, por enquanto', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'O martelo espera no ombro do Imperador. A forja espera atrás dele.',
      op: [
        { t: 'Lutar contra o Imperador de Ferro', se: [{ semFlag: 'i_ferro_jurou' }, { semFlag: 'i_ferro_rebeldes' }], luta: { inim: [['imp_ferro', 1], ['juramentado', 2]], ok: 'vencido', fuga: 'fuga', derrota: 'derrota', titulo: 'A Forja que Não Apaga' } },
        { t: 'Lutar contra o Imperador de Ferro', se: [{ semFlag: 'i_ferro_jurou' }, { flag: 'i_ferro_rebeldes' }], luta: { inim: [['imp_ferro', 1]], ok: 'vencido', fuga: 'fuga', derrota: 'derrota', titulo: 'A Forja que Não Apaga' } },
        { t: 'Lutar contra o Imperador, quebrando o juramento feito sob a montanha', se: { flag: 'i_ferro_jurou' }, fx: [{ dano: '2d8', t: 'psi', em: 'todos' }], luta: { inim: [['imp_ferro', 1], ['juramentado', 2]], ok: 'vencido', fuga: 'fuga', derrota: 'derrota', titulo: 'A Forja que Não Apaga' } },
        { t: 'Ler em voz alta o Juramento Primeiro', se: [{ flag: 'i_ferro_pagina' }, { semFlag: 'i_ferro_pagina_lida' }], fx: [{ flag: 'i_ferro_pagina_lida' }], ir: 'pagina' },
        { t: 'Ajoelhar e jurar lealdade à forja e a quem a mantém', ir: 'alianca' },
        { t: 'Descer a montanha', fim: true }
      ]
    },
    pagina: {
      txt: [
        '{lider} lê alto: "Eu, Aurelian Vaskor, juro sustentar toda promessa feita sob o céu, e juro pagar o preço com a minha própria carne, enquanto houver carne."',
        'O martelo desce do ombro do Imperador devagar, até a cabeça tocar o chão. Ele não pergunta onde arranjaram a página. Sabe. Por um instante, parece só um velho cansado ao lado de uma fogueira.',
        '— Eu paguei — diz. — No começo, eu paguei. Pus o braço na forja até o cotovelo, todo ano, por trinta anos. Depois entendi que a carne de um homem acaba, e que, quando acabasse a minha, acabaria a forja. Então passei a conta adiante. Um pouco de cada um. Uma marca pequena em cada peito. É mais justo assim: o mundo inteiro se apoia na Lei, o mundo inteiro paga.'
      ],
      op: [
        { t: 'Lembrar a ele dos mortos que deitaram no Poço Mestre sem a forja piscar', se: { flag: 'i_ferro_soltou_mortos' }, mostrar: 'Faltaria mostrar a ele que os mortos das minas não seguram nada.', teste: { per: 'persuasao', cd: 18 }, ok: 'reforma', falha: 'recusa' },
        { t: '[Paladino] Jurar diante da forja que vai dividir com ele o preço', se: { classe: 'paladino' }, teste: { per: 'religiao', cd: 18 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Insistir só com a página: juramento é juramento', teste: { per: 'persuasao', cd: 22 }, ok: 'reforma', falha: 'recusa' },
        { t: 'Guardar a página e pensar em outra coisa', ir: 'escolha' }
      ]
    },
    recusa: {
      txt: 'Aurelian levanta o martelo de novo. — Bonita a página — diz. — Eu a leio toda noite desde que Hollen tinha cabelo. Ela não muda a conta. Se eu pagar sozinho, em trinta anos não há mais Imperador, e em trinta anos e um dia não há mais promessa no mundo. Escolham outra coisa.',
      op: [
        { t: 'Calar', ir: 'escolha' },
        { t: 'Dizer que ele é um covarde com um martelo', ir: 'escolha' }
      ]
    },
    reforma: {
      txt: [
        'O silêncio dura tanto que a forja parece baixar de vergonha. Aurelian olha para a página, depois para as próprias mãos, cheias de queimaduras antigas.',
        '— Os mortos das minas eram exemplo — diz ele, por fim. — Não eram preço. Eu sabia. Fazia tempo que eu sabia. — Ele tira a manopla da mão esquerda. — Trinta anos, então. Talvez quarenta, se eu for cuidadoso com a carne.',
        'O Imperador de Ferro enfia o braço na forja até o ombro. Não grita. A forja muda de cor, de branco para um dourado escuro, e lá embaixo, em toda Durnhal, cada marca de juramento esfria ao mesmo tempo. Nas Minas de Durn, as picaretas param.',
        'Mas a forja pede testemunha. Uma Lei paga por um só precisa de alguém de fora que a cobre. Aurelian tira o braço do fogo, fumegando até o osso, e aponta uma barra em brasa para {ator}. — Você. Para que eu não esqueça. A última marca de Durnhal.'
      ],
      op: [
        { t: 'Receber a última marca', fx: [{ dano: '4d10', t: 'fogo', em: 'ator' }, { flag: 'i_ferro_ultima_marca' }, { imp: 'ferro', v: 'reformado' }, { missao: 'i_ferro', fim: 'concluida' }, { item: 'escudo_ferro' }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: 1 }, { xp: 1500 }, { log: 'Aurelian Vaskor pôs o próprio braço na forja. A marca do Juramento esfriou em toda Durnhal, e {ator} carrega a última.' }], ir: 'reforma_fim' },
        { t: 'Oferecer o braço, e não o peito', fx: [{ dano: '4d10', t: 'fogo', em: 'ator' }, { flag: 'i_ferro_ultima_marca' }, { imp: 'ferro', v: 'reformado' }, { missao: 'i_ferro', fim: 'concluida' }, { item: 'escudo_ferro' }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: 1 }, { xp: 1500 }, { log: 'Aurelian Vaskor pôs o próprio braço na forja. A marca do Juramento esfriou em toda Durnhal, e {ator} carrega a última.' }], ir: 'reforma_fim' }
      ]
    },
    reforma_fim: {
      txt: 'O ferro encosta e chia. A dor é a de qualquer marca, e um pouco mais: é a de uma promessa que não é sua. Quando acaba, Aurelian entrega o próprio escudo, amassado por séculos. — Para quando vierem cobrar — diz. — Vão vir. Uma Lei sem medo vale menos, e muita gente em Durnhal vai descobrir isso amanhã mesmo.',
      extra: [{ se: { flag: 'i_ferro_pacto_ione' }, txt: 'O juramento feito a Ione não arde. Aurelian nunca mais vai descer da montanha: ficará ali, pagando com a própria carne, até que não haja carne. A promessa está cumprida de um jeito que nenhum dos dois imaginou.' }],
      op: [
        { t: 'Descer a montanha', fim: true },
        { t: 'Ficar ao lado de Aurelian até a forja mudar de cor de novo', fim: true }
      ]
    },
    vencido: {
      txt: [
        'Aurelian cai de joelhos ao lado da bigorna, com a armadura aberta no flanco e o sangue escorrendo grosso e escuro, quase preto, como ferro derretido esfriando. O martelo escorrega da mão dele. A forja pisca.',
        '— Se eu morrer, a forja apaga — diz ele, e cada palavra custa. — Casamentos, tratados, dívidas, tréguas, tudo vira vento. Ou alguém pega o martelo e paga no meu lugar. A Lei não escolhe por ninguém. Quem tem a espada na mão, escolhe.'
      ],
      op: [
        { t: 'Matar Aurelian e deixar a forja apagar', ir: 'morte' },
        { t: 'Matar Aurelian e tomar o martelo: alguém do grupo mantém a forja acesa', fx: [{ imp: 'ferro', v: 'coroado', em: 'escolher' }, { missao: 'i_ferro', fim: 'concluida' }, { ouro: 300 }, { xp: 1500 }, { log: 'Aurelian Vaskor morreu. {ator} tomou o martelo e se tornou o novo Pilar da Lei.' }], ir: 'coroa' },
        { t: 'Poupá-lo, se ele jurar acabar com a marca', se: { flag: 'i_ferro_pagina' }, mostrar: 'Ele não aceita condição de quem não tem nada para lhe mostrar.', teste: { per: 'intimidacao', cd: 17 }, ok: 'reforma', falha: 'vencido_recusa' }
      ]
    },
    vencido_recusa: {
      txt: '— Não — diz Aurelian, e cospe sangue na bigorna. — Ameaça não é juramento. Acabem com isso.',
      op: [
        { t: 'Matar Aurelian e deixar a forja apagar', ir: 'morte' },
        { t: 'Matar Aurelian e tomar o martelo: alguém do grupo mantém a forja acesa', fx: [{ imp: 'ferro', v: 'coroado', em: 'escolher' }, { missao: 'i_ferro', fim: 'concluida' }, { ouro: 300 }, { xp: 1500 }, { log: 'Aurelian Vaskor morreu. {ator} tomou o martelo e se tornou o novo Pilar da Lei.' }], ir: 'coroa' }
      ]
    },
    morte: {
      txt: [
        'O golpe final é feio, como quase todos. O Imperador de Ferro demora a parar: ninguém morre direito em Vaelmor, e ele morre menos que todos. Mesmo com o crânio aberto, a mão procura o martelo por um longo tempo. Mas a forja sabe. O fogo branco encolhe, fica vermelho, fica laranja, e por fim se apaga com um suspiro comprido, como um fole que alguém soltou.',
        'Pela primeira vez em trezentos anos, não há martelo batendo no topo da montanha.',
        'Lá embaixo, em Ferrumgard, cem forcas rangem ao mesmo tempo. Em toda Durnhal, as marcas de juramento esfriam e ficam cinzentas como cicatriz velha. Longe dali, um noivo desiste na porta do templo, um capitão vende o navio que prometeu devolver, dois exércitos que tinham jurado trégua se olham e pegam as lanças. A palavra do mundo afrouxou.'
      ],
      extra: [{ se: { flag: 'i_ferro_chave' }, txt: 'Na descida, Ione Vaskor está subindo, sozinha. Ela para no degrau, abre a gola e olha a própria marca, fria pela primeira vez desde os sete anos. Depois diz, alto, a frase que nunca pôde dizer: — Eu queria que ele morresse. E chora.' }],
      fx: [{ imp: 'ferro', v: 'morto' }, { sino: 1 }, { missao: 'i_ferro', fim: 'concluida' }, { item: 'i_martelo_lei' }, { ouro: 300 }, { xp: 1500 }, { rep: 'ferro', v: -3 }, { log: 'Aurelian Vaskor morreu e a forja do Monte Juramento apagou. A palavra do mundo afrouxou.' }],
      op: [
        { t: 'Descer a escada de três mil degraus', fim: true },
        { t: 'Fechar os olhos do Imperador antes de ir', fim: true }
      ]
    },
    coroa: {
      txt: [
        'Aurelian morre devagar, e enquanto morre olha para {ator}, que se aproxima do martelo. Não há raiva nos olhos dele. Há alívio, e alguma pena.',
        'O martelo é mais pesado do que parece e mais quente do que deveria. Quando a mão de {ator} o segura, a forja sobe de novo, branca, faminta, e a montanha fala sem voz, por dentro dos ossos: jure.',
        'As palavras vêm sozinhas, como se sempre tivessem estado ali. Sustentar toda promessa feita sob o céu. Pagar o preço. Qual preço, e de quem, é coisa que a forja vai perguntar a {ator} todos os dias daqui em diante.'
      ],
      extra: [{ se: { flag: 'i_ferro_chave' }, txt: 'Ione Vaskor chega ao topo a tempo de ver. — O trono é meu — diz ela ao novo Pilar. — A forja é sua. Vamos ver qual dos dois pesa mais.' }],
      op: [
        { t: 'Erguer o martelo e bater o primeiro golpe', fim: true },
        { t: 'Fechar os olhos de Aurelian antes de qualquer coisa', fim: true }
      ]
    },
    alianca: {
      txt: [
        '— Juramento não se faz de joelhos — diz Aurelian. — Levantem. Abram o peito.',
        'Ele tira da forja uma barra fina, de ponta desenhada, e marca cada um pessoalmente, devagar, com a precisão de quem já fez isso cem mil vezes. A dor é inteira. O cheiro também. As palavras são as mesmas de todo cidadão de Durnhal: servir à Lei, delatar quem a quebra, pagar o que se deve.',
        '— Agora o grupo é da montanha — diz ele, devolvendo a barra ao fogo. — O mundo continua de pé, e uma parte disso passa a ser culpa de quem jurou hoje. Isso vai pesar na Avenida.'
      ],
      extra: [
        { se: { flag: 'i_ferro_rebeldes' }, txt: 'Lá embaixo, os Desmarcados que sobraram vão ser caçados até o último. Hedda sabia que o grupo podia mudar de lado. Ninguém em Durnhal acredita em promessa sem marca.' },
        { se: { flag: 'i_ferro_pacto_ione' }, txt: 'No peito de quem jurou para Ione, as duas marcas brigam. Uma diz que Aurelian não desce vivo. A outra manda servi-lo. A carne entre elas abre como pão no forno.' }
      ],
      fx: [{ dano: '2d6', t: 'fogo', em: 'todos' }, { imp: 'ferro', v: 'aliado' }, { missao: 'i_ferro', fim: 'concluida' }, { item: 'espada_juramento' }, { rep: 'ferro', v: 3 }, { rep: 'povo', v: -2 }, { trevas: 1, em: 'todos' }, { flag: 'i_ferro_jurou' }, { xp: 1200 }, { log: 'O grupo jurou lealdade a Aurelian Vaskor. A forja segue acesa e a marca segue nos peitos.' }],
      op: [
        { t: 'Descer a montanha de peito aberto, como todo cidadão', fim: true },
        { t: 'Cobrir a marca com a camisa antes de descer', fim: true }
      ]
    },
    fuga: {
      txt: '{Voces} corre{m} para a escada. Aurelian não persegue: fica ao lado da bigorna, retomando o golpe que deixou pela metade. — A Lei não corre atrás de ninguém — diz, sem levantar a voz. — Ela espera.',
      op: [
        { t: 'Descer correndo', fim: true },
        { t: 'Gritar lá de baixo que vai voltar', fim: true }
      ]
    },
    derrota: {
      txt: [
        '{Voces} acorda{m} no fundo das Minas de Durn, com correntes nos pulsos, presas a uma parede de rocha que pulsa.',
        'No peito de cada um há uma marca nova, ainda em carne viva: o Juramento de Ferro, gravado pela mão do Imperador durante o desmaio. Diz: "Servirei à Lei." Cada vez que alguém pensa em fugir, a marca esquenta.',
        'Três dias depois, as correntes cedem. Talvez algum capataz tenha esquecido de trancar. Talvez algum morto, no turno da noite, tenha soltado os elos com os dedos de osso. Ninguém pergunta. A saída da mina vem com a marca no peito e sem um tostão no bolso.'
      ],
      fx: [{ viajar: 'minas_durn' }, { flag: 'i_ferro_jurou' }, { flag: 'i_ferro_marcados' }, { ouro: -100 }, { dias: 3 }],
      op: [
        { t: 'Sair da mina e não olhar para trás', fim: true },
        { t: 'Passar a mão na marca nova e jurar baixinho que vai voltar', fim: true }
      ]
    }
  }
});

/* ---------- Depois do Ferro ---------- */
C.cena('i_ferro_depois_avenida', {
  t: 'A Avenida sem Lei',
  nos: {
    ini: {
      txt: [
        'A Avenida das Cem Forcas tem setenta e poucas agora. As outras foram derrubadas a machado e queimadas no meio da rua, com os enforcados ainda nelas. Ninguém sabe se foi misericórdia ou raiva. Provavelmente as duas coisas.',
        'O Mercado da Delação está em chamas. Os escreventes que não fugiram estão pendurados nos guichês, com as moedas da recompensa enfiadas na boca. O Banco do Juramento foi esvaziado em uma noite: sem a forja, contrato nenhum segura, e os devedores entraram para buscar de volta as próprias notas promissórias e tudo o que estava ao lado delas.',
        'No meio da praça, uma multidão cerca uma mulher de avental de ferreiro. Rika Talhadeira, que um dia vendeu o filho no balcão da delação. Alguém já jogou uma corda por cima da trave.'
      ],
      extra: [{ se: { flag: 'i_ferro_anselm' }, txt: 'Na frente dela, de braços abertos, está um rapaz magro com uma cratera no peito: Anselm Talhadeira. — Ela fez o que tinha de fazer — grita ele para a multidão. — Todos vocês fizeram! — A multidão não quer ouvir.' }],
      fx: [{ flag: 'i_ferro_depois_avenida' }],
      op: [
        { t: 'Enfrentar a multidão e tirar a mulher dali', teste: { per: 'intimidacao', cd: 14 }, ok: 'salva', falha: 'enforcada' },
        { t: 'Falar à multidão sobre o que vem agora', teste: { per: 'persuasao', cd: 15 }, ok: 'discurso', falha: 'enforcada' },
        { t: 'Deixar o povo cobrar o que acha que lhe devem', ir: 'enforcada' },
        { t: 'Aproveitar o caos e entrar no Banco do Juramento', fx: [{ ouro: 120 }, { trevas: 1, em: 'escolher' }], ir: 'banco' }
      ]
    },
    salva: {
      txt: 'A multidão abre espaço para quem matou um Imperador. Ninguém sabe ainda se isso é respeito ou medo, e talvez não seja nenhum dos dois. Rika é levada para dentro de uma forja de portas trancadas. Amanhã a multidão vai lembrar onde fica.',
      fx: [{ rep: 'povo', v: -1 }, { xp: 200 }],
      op: [
        { t: 'Ficar de guarda na porta da forja até o anoitecer', fim: true },
        { t: 'Ir embora e deixar a cidade se resolver', fim: true }
      ]
    },
    discurso: {
      txt: '{ator} sobe num banco de pedra e fala do que vem agora: inverno, fome, a forja apagada, os vizinhos que vão precisar uns dos outros sem marca nenhuma para obrigar. Ninguém aplaude. Mas a corda desce da trave, e alguém começa a recolher os enforcados da Avenida para enterrar. É o primeiro enterro de verdade em Ferrumgard em trezentos anos.',
      fx: [{ rep: 'povo', v: 2 }, { xp: 300 }],
      op: [
        { t: 'Descer do banco e ajudar a recolher os enforcados', fx: [{ dias: 1 }, { rep: 'igreja', v: 1 }], fim: true },
        { t: 'Ir embora antes que alguém peça mais', fim: true }
      ]
    },
    banco: {
      txt: 'O cofre do Banco do Juramento é um corredor de gavetas de ferro arrombadas. Quase tudo já foi levado, mas no fundo de uma gaveta ainda há uma bolsa de moedas e um maço de contratos que não valem mais o papel. Quando {voces} volta{m} à praça, a corda já está esticada.',
      op: [
        { t: 'Correr de volta para a praça', ir: 'enforcada' },
        { t: 'Levar também os contratos inúteis', ir: 'enforcada' }
      ]
    },
    enforcada: {
      txt: 'A multidão faz como aprendeu. A corda, o nó, a trave. Rika Talhadeira não morre na corda, porque ninguém morre. Fica balançando sobre a praça, entre os escreventes da delação, e as crianças jogam pedrinhas para ver as pernas pularem. A Lei acabou. O costume, não.',
      op: [
        { t: 'Ir embora de Ferrumgard', fim: true },
        { t: 'Cortar a corda quando a multidão se dispersar', fx: [{ rep: 'igreja', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('i_ferro_depois_minas', {
  t: 'O Silêncio das Galerias',
  nos: {
    ini: {
      txt: [
        'Não há barulho nenhum na boca das Minas de Durn. As correntes penduradas no arco estão paradas. Pela primeira vez em trezentos anos, ninguém puxa do outro lado.',
        'Lá dentro, os mortos estão deitados onde a forja os largou, nas galerias, nos trilhos, no fundo do Poço Mestre, de picareta na mão. Milhares. Estão mortos de verdade, finalmente, e é o lugar mais calmo de Durnhal.',
        'Do lado de fora, o problema é outro. A gente das minas vivia do minério que o Império comprava. Agora ninguém compra. As famílias dos capatazes já venderam os cavalos; as dos condenados, que dormiam ao pé da mina esperando ver os seus, se juntam em volta de uma panela de sopa rala. Um capataz vivo, de joelhos, implora por comida a uma mulher cujo marido ele chicoteou por dez anos.'
      ],
      fx: [{ flag: 'i_ferro_depois_minas' }],
      op: [
        { t: 'Ajudar a enterrar os mortos das galerias', fx: [{ dias: 2 }, { rep: 'povo', v: 1 }, { rep: 'igreja', v: 1 }, { xp: 300 }], ir: 'enterro' },
        { t: 'Dividir provisões e ouro com as famílias (50 po)', se: { ouro: 50 }, fx: [{ ouro: -50 }, { rep: 'povo', v: 2 }, { xp: 200 }], ir: 'sopa' },
        { t: 'Recolher o metal vermelho do Poço Mestre para vender', fx: [{ ouro: 150 }], ir: 'metal' },
        { t: 'Deixar o capataz com a mulher que ele chicoteou', ir: 'capataz' }
      ]
    },
    enterro: {
      txt: 'São dois dias de pá. Os vivos cavam junto, sem que ninguém peça, e cada nome que dá para ler numa marca fria é dito em voz alta antes da terra. Muitos nomes ninguém sabe. Esses recebem um nome novo, inventado por quem cava, e é melhor do que nada.',
      op: [
        { t: 'Inventar o nome do último morto', fim: true },
        { t: 'Ir embora com as mãos cheias de terra', fim: true }
      ]
    },
    sopa: {
      txt: 'A panela ganha carne pela primeira vez em semanas. O capataz come junto, na ponta da roda, e ninguém o expulsa. Ninguém fala com ele, também.',
      op: [
        { t: 'Comer junto com eles', fx: [{ cura: '1d8', em: 'todos' }], fim: true },
        { t: 'Ir embora antes que escureça', fim: true }
      ]
    },
    metal: {
      txt: 'O veio vermelho do Poço Mestre esfriou. Arrancado, não pulsa mais: é ferro, só ferro, um pouco mais escuro que o comum. Os ferreiros da Forca Alta pagam bem por ele. Na saída, as famílias acompanham os sacos com os olhos e não dizem nada.',
      op: [
        { t: 'Seguir viagem com os sacos', fim: true },
        { t: 'Deixar parte do dinheiro na roda da panela de sopa', fx: [{ ouro: -50 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    capataz: {
      txt: 'A mulher olha o capataz por um longo tempo. Depois pega a concha, enche uma tigela e joga a sopa fervendo na cara dele. Enquanto ele grita, ela enche outra tigela e entrega na mão dele. — Agora come — diz. Ninguém ali sabe dizer se aquilo foi vingança ou perdão.',
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Dar ao capataz um pano para o rosto', fim: true }
      ]
    }
  }
});

C.cena('i_ferro_depois_coroa', {
  t: 'A Nova Lei',
  nos: {
    ini: {
      txt: [
        'Ferrumgard recebe o grupo em silêncio. As cem forcas continuam de pé, os enforcados continuam se mexendo, e cada pessoa na Avenida para e olha para quem carrega o martelo. Ninguém sabe o que esperar de uma Lei nova. Em Durnhal, ninguém lembra de ter tido escolha.',
        'No peito de quem foi coroado, a forja bate como um segundo coração. Ela tem fome, e a fome tem horário.'
      ],
      extra: [{ se: { flag: 'i_ferro_chave' }, txt: 'No Palácio do Juramento, Ione Vaskor ocupa o trono do pai de peito descoberto e marca fria. Ela espera para saber que Lei vai ter de governar.' }],
      fx: [{ flag: 'i_ferro_depois_coroa' }],
      op: [
        { t: 'Mandar derrubar as forcas e proibir a marca nas crianças', fx: [{ rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { dano: '3d10', t: 'fogo', em: 'escolher' }], ir: 'nova_lei' },
        { t: 'Manter a Lei como estava, por enquanto', fx: [{ rep: 'ferro', v: 2 }, { trevas: 1, em: 'escolher' }], ir: 'velha_lei' }
      ]
    },
    nova_lei: {
      txt: 'As forcas caem ao meio-dia, uma por uma, e a multidão assiste sem aplaudir, porque ainda não acredita. À noite, a forja cobra: sem o medo das forcas, a Lei come da carne de quem a sustenta. {ator} acorda com o peito em brasa e as mãos tremendo. Vai ser assim todas as noites. É o preço que Aurelian não quis pagar.',
      op: [
        { t: 'Aguentar a forja calado', fim: true },
        { t: 'Pedir a quem governar que ninguém saiba o preço', fim: true }
      ]
    },
    velha_lei: {
      txt: 'Nada muda, e isso é o mais assustador. Às sextas, a Forca Alta continua a sua feira. O Mercado da Delação reabre com os preços do mês. A forja dorme satisfeita no peito de {ator}, e às vezes, à noite, sonha com a voz de Aurelian dizendo: fazer a conta é fácil. Difícil é não fazer.',
      op: [
        { t: 'Ir à feira da Forca Alta na sexta', fim: true },
        { t: 'Não ir', fim: true }
      ]
    }
  }
});

C.cena('i_ferro_depois_reforma', {
  t: 'A Primeira Sexta sem Corda',
  nos: {
    ini: {
      txt: [
        'Na Vila da Forca Alta é sexta-feira, e a feira acontece como sempre: quentão, linguiça, o velho das cordas de enforcado, que agora vende como lembrança. A forca continua lá em cima, vazia. Ninguém teve coragem de derrubar. Ninguém sabe se vai precisar dela.',
        'As marcas no peito do povo estão frias e cinzentas. Sem a dor, as pessoas descobriram que ainda podem mentir, e algumas descobriram que gostam. Na noite passada, um ferreiro matou a pancadas o vizinho que o delatou cinco anos atrás. Agora está amarrado no pé da forca, e a feira inteira discute o que fazer com ele.',
        '— Antes era simples — diz o homem do quentão, servindo uma caneca. — A Lei decidia. Agora quem decide?'
      ],
      extra: [{ se: { flag: 'i_ferro_forca_vista' }, txt: 'Jonas, o filho da padeira, está na beira da multidão. A marca no peito dele já não dói. Ele olha a forca vazia como quem olha um poço.' }],
      fx: [{ flag: 'i_ferro_depois_reforma' }],
      op: [
        { t: 'Propor um julgamento de verdade, com testemunhas e voz para o acusado', teste: { per: 'persuasao', cd: 14 }, ok: 'julgamento', falha: 'multidao' },
        { t: 'Soltar o ferreiro e mandá-lo para longe de Durnhal', teste: { per: 'intimidacao', cd: 13 }, ok: 'solto', falha: 'multidao' },
        { t: 'Deixar a vila decidir sozinha', ir: 'multidao' }
      ]
    },
    julgamento: {
      txt: 'Leva a tarde inteira. Falam a viúva, o ferreiro, os vizinhos, e no fim a vila decide que ele vai trabalhar para a viúva por dez anos, plantando o que o morto plantava. Não é justiça perfeita. É a primeira que a Forca Alta faz com as próprias mãos.',
      fx: [{ rep: 'povo', v: 2 }, { xp: 300 }],
      op: [
        { t: 'Beber um quentão com a vila', fx: [{ ouro: -1 }], fim: true },
        { t: 'Ir embora antes que mudem de ideia', fim: true }
      ]
    },
    multidao: {
      txt: 'A vila decide do jeito que conhece. Sobem o ferreiro pela escada de três andares, com a feira inteira olhando. O nó é bem feito: a vila tem prática. Ele não morre, como ninguém morre. Na volta, o homem do quentão comenta que pelo menos isso ainda funciona.',
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Cortar a corda à noite', fx: [{ rep: 'povo', v: -1 }], fim: true }
      ]
    },
    solto: {
      txt: '{ator} corta a corda e manda o ferreiro correr para o sul. A multidão resmunga, mas abre caminho: quem desceu vivo do Monte Juramento ainda mete medo. O ferreiro some na estrada. A viúva fica parada, com a pergunta inteira no rosto: e eu?',
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Dar algumas moedas à viúva', fx: [{ ouro: -20 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora sem responder', fim: true }
      ]
    }
  }
});

C.cena('i_ferro_depois_aliado', {
  t: 'Guardiões na Feira',
  nos: {
    ini: {
      txt: [
        'A Vila da Forca Alta recebe o grupo com bandeirolas. Os Guardiões do Juramento são heróis em Durnhal, e o arauto lê os nomes deles antes do crime da semana, como homenagem.',
        'O condenado da semana é um Desmarcado, trazido das galerias que sobraram. Tem a cratera no peito e o olhar de quem já esperava. Por costume antigo, o Guardião presente tem a honra de puxar a alavanca.'
      ],
      extra: [{ se: [{ flag: 'i_ferro_hedda' }, { semFlag: 'i_ferro_hedda_morta' }], txt: 'É Hedda Sem-Marca. Ela não pede nada. Só diz, quando passa: — Eu avisei que ele convence.' }],
      fx: [{ flag: 'i_ferro_depois_aliado' }],
      op: [
        { t: 'Puxar a alavanca', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'ferro', v: 1 }, { ouro: 50 }], ir: 'puxou' },
        { t: 'Recusar a honra diante da vila', fx: [{ rep: 'ferro', v: -1 }], ir: 'recusou' },
        { t: 'Afrouxar o nó escondido, para que o condenado caia e fuja na confusão', teste: { per: 'prestidigitacao', cd: 16 }, ok: 'fugiu', falha: 'pego' }
      ]
    },
    puxou: {
      txt: 'O alçapão abre. A corda estala. A feira aplaude, e o aplauso é para {ator}. À noite, na taverna O Nó Bem Feito, ninguém aceita dinheiro do grupo.',
      op: [
        { t: 'Beber de graça a noite inteira', fim: true },
        { t: 'Ir embora antes do fim da feira', fim: true }
      ]
    },
    recusou: {
      txt: 'O arauto fica sem saber o que fazer e, no fim, puxa a alavanca ele mesmo. A vila olha o grupo com uma desconfiança nova. Em Durnhal, quem recusa uma honra está escondendo alguma coisa, e alguém da feira já está decorando rostos para o Mercado da Delação.',
      op: [
        { t: 'Ir embora de cabeça erguida', fim: true },
        { t: 'Pagar uma rodada para a taverna, para acalmar os ânimos', fx: [{ ouro: -10 }], fim: true }
      ]
    },
    fugiu: {
      txt: 'O nó desliza no primeiro tranco, e o condenado cai no feno da carroça de baixo. Na confusão, some entre as barracas. O arauto jura que foi defeito da corda, porque a alternativa é pior. A marca no peito de {ator} esquenta um pouco, como um aviso: a Lei viu.',
      fx: [{ dano: '1d6', t: 'psi', em: 'ator' }, { rep: 'povo', v: 1 }, { xp: 200 }],
      op: [
        { t: 'Fingir surpresa junto com o resto da vila', fim: true },
        { t: 'Ir embora antes que alguém pense demais', fim: true }
      ]
    },
    pego: {
      txt: 'O carrasco vê a mão de {ator} no nó. Não grita: em Durnhal não se grita com um Guardião. Só anota. Na semana seguinte, chega de Ferrumgard uma carta com o selo do Imperador, curta: "A Lei lembra." A marca de {ator} queima a noite inteira.',
      fx: [{ dano: '3d6', t: 'psi', em: 'ator' }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Queimar a carta', fim: true },
        { t: 'Guardar a carta', fim: true }
      ]
    }
  }
});

/* O juramento feito a Ione cobra quem se aliou ao pai dela. */
C.gatilho({ id: 'i_ferro_juramento_ione', se: [{ imp: 'ferro', v: 'aliado' }, { flag: 'i_ferro_pacto_ione' }], cena: 'i_ferro_juramento_ione', uma: true });
C.cena('i_ferro_juramento_ione', {
  t: 'A Promessa Quebrada',
  nos: {
    ini: {
      txt: [
        'Na primeira noite longe do Monte Juramento, a marca que Ione pôs no peito de quem jurou sobre o prego acorda. "Aurelian Vaskor não descerá vivo da montanha, ou eu não descerei." Aurelian está vivo. Quem jurou desceu.',
        'A promessa quebrada queima de dentro para fora, como carvão engolido. A Lei de Ferro ainda vale, e vale também para quem a serve.'
      ],
      op: [
        { t: 'Aguentar calado até o dia nascer', fx: [{ dano: '4d10', t: 'psi', em: 'escolher' }, { limpa: 'i_ferro_pacto_ione' }], ir: 'fim' },
        { t: 'Arrancar a marca com uma faca quente, como fazem os Desmarcados', fx: [{ dano: '3d10', t: 'cort', em: 'escolher' }, { flag: 'i_ferro_desmarcado' }, { limpa: 'i_ferro_pacto_ione' }], ir: 'fim' }
      ]
    },
    fim: {
      txt: 'De manhã, a dor passa. Fica a cicatriz, e fica a certeza de que em algum lugar de Ferrumgard uma mulher de gola alta sentiu a promessa se quebrar e não disse nada a ninguém.',
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Escrever uma carta a Ione que nunca vai ser mandada', fim: true }
      ]
    }
  }
});
