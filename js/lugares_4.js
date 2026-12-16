/* Crônicas de Vaelmor — lugares do mundo aberto, parte 4: Durnhal (a Planície Rubra continua em js/lugares_8.js).
   Chegadas, rumores e missões dos lugares m2_ de js/mundo_2.js. Prefixo l_.
   Durnhal: Retidão, Porto Grilhão, Mosteiro dos Mudos, Ponte dos Fiadores, Ferraria das Marcas, Campo das Placas, Forte das Correntes. */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   Criaturas desta parte
   ====================================================================== */
C.monstro('l_intendente', { n: 'Intendente Aldrava', tipo: 'humanoide', nd: '2', ca: 15, pv: 44, m: [1, 2, 1, 2, 1, 3], multi: ['Rapieira', 'Rapieira'],
  ac: [{ n: 'Rapieira', a: 5, d: '1d8+2', t: 'perf' }, { n: 'Besta de Mão', a: 5, d: '1d6+2', t: 'perf', dist: 1 }], ouro: '4d10',
  desc: 'Intendente de Retidão. Luvas brancas, marca à vista e uma conta que fecha todo mês.' });
C.monstro('l_mudo_morto', { n: 'Irmão que Fala', tipo: 'morto-vivo', nd: '1', ca: 11, pv: 34, m: [2, -1, 3, 1, 0, 0], imu: ['ven'], cimu: ['envenenado'],
  ac: [{ n: 'Agarrão', a: 4, d: '1d8+2', t: 'cont' }, { n: 'Murmúrio de Segredos', sv: 'sab', cd: 12, d: '2d6', t: 'psi', meia: 1, alvos: 3, rec: 5 }], ouro: '0',
  desc: 'Um monge que guardou segredos calado a vida inteira e, morto, não consegue parar de contar.' });
C.monstro('l_membros', { n: 'Membros da Vala', tipo: 'morto-vivo', nd: '1/2', ca: 10, pv: 18, m: [1, 0, 2, -5, -3, -5], imu: ['ven'], cimu: ['envenenado', 'amedrontado'], fort: 1,
  ac: [{ n: 'Agarrar e Puxar', a: 3, d: '1d6+1', t: 'cont', c: ['contido', 1, 'for', 11] }], ouro: '0',
  desc: 'Braços e pernas serrados que se juntaram no fundo da vala e rastejam como uma coisa só.' });

/* ======================================================================
   RETIDÃO (Durnhal) — missão A Vila Perfeita
   ====================================================================== */
C.pnj('l_retidao_aldrava', { n: 'Volkmar Aldrava', desc: 'Intendente de Retidão, a vila-modelo. Nenhum crime consta em dez anos, e ele lê pessoalmente cada papel da caixa de delações.' });
C.pnj('l_retidao_adelheid', { n: 'Adelheid Rebite', desc: 'Tecelã de Retidão. Jura que o marido, Konrad, não se mudou.' });

C.missao('l_m_retidao', {
  n: 'A Vila Perfeita', tipo: 'secundaria', reg: 'durnhal', nv: 5, grupo: 'qualquer',
  desc: 'Em Retidão, a vila sem crimes, quem quebra a regra não sobe à forca: some. Uma tecelã jura que o marido não se mudou.',
  etapas: ['Descobrir no Porto Grilhão quem embarcou de Retidão.', 'Voltar a Retidão com o que encontraram no porto.', 'Decidir o que fazer com o intendente Volkmar Aldrava e com a vila.']
});

C.chegada('m2_retidao', { cena: 'l_retidao', uma: 1 });
C.cena('l_retidao', {
  t: 'Nenhum Crime Consta',
  nos: {
    ini: {
      txt: [
        'Retidão aparece na curva da estrada como um desenho de escrivão: casas de pedra caiadas, portas de ferro numeradas e sem tranca, ruas tão varridas que não há uma folha no chão. Na praça, uma forca nova, de madeira ainda clara, sem um arranhão de corda. Ao lado dela, uma placa de ferro: VILA-MODELO DO IMPÉRIO, SETE ANOS SEGUIDOS. NENHUM CRIME CONSTA.',
        'O intendente vem receber {voces} em pessoa, de luvas brancas e decote em losango, com a marca do Juramento à vista e um sorriso que não mostra os dentes. — Volkmar Aldrava, intendente. Juramento três mil e nove. Retidão não cobra pousada de viajante de bem. Só pedimos o nome de cada um, para o livro. E, se forem para o Porto Grilhão, a um dia daqui, digam lá que Retidão manda lembranças.',
        'Enquanto ele fala, uma mulher de avental de tecelã passa rente ao grupo, sem olhar, e enfia um papel dobrado na mão de {lider}. Não para de andar. Um juramentado na porta da taverna acompanha a mulher com os olhos. Depois acompanha {voces}.'
      ],
      fx: [{ flag: 'l_c_retidao' }, { descobre: 'm2_porto_grilhao' }],
      op: [
        { t: 'Dar os nomes ao intendente e ler o papel depois, longe dele', ir: 'bilhete' },
        { t: 'Entregar o papel ao intendente, sem abrir', ir: 'entregar' },
        { t: 'Perguntar por que uma forca nova nunca foi usada', ir: 'forca' },
        { t: '[Ladino] Ler o papel ali mesmo, por baixo da palma, sem tirar os olhos do intendente', se: { classe: 'ladino' }, fx: [{ flag: 'l_retidao_leu_rapido' }], ir: 'bilhete' }
      ]
    },
    forca: {
      txt: [
        'Aldrava olha para a forca como um pai olha para o filho que passou nos exames. — Nem uma corda gasta em dez anos. Em Forca Alta sobe gente toda sexta. Aqui, ninguém quebra a palavra. A caixa de delações se esvazia toda manhã, e eu mesmo leio cada papel. Nunca há nada que conste.',
        'Ele diz isso sem que a marca esquente. Ou ela esquenta, e ele já se acostumou.'
      ],
      op: [
        { t: 'Perguntar quem mais lê os papéis da caixa', teste: { per: 'intuicao', cd: 14 }, ok: 'forca_ok', falha: 'bilhete' },
        { t: 'Elogiar a vila e pedir licença para descansar', ir: 'bilhete' },
        { t: 'Entregar a ele o papel da tecelã, para mostrar boa vontade', ir: 'entregar' }
      ]
    },
    forca_ok: {
      txt: 'A pergunta incomoda. — Ninguém mais — diz Aldrava, e por um instante a mão de luva vai até o peito, como quem coça uma queimadura antiga. É a primeira coisa fora do lugar que {voces} veem em Retidão.',
      op: [
        { t: 'Sorrir, agradecer e ir ler o papel num beco', ir: 'bilhete' },
        { t: 'Fingir que não notou nada e pedir um quarto', ir: 'bilhete' }
      ]
    },
    bilhete: {
      txt: [
        'Na sombra de um beco limpo demais, o papel se abre. A letra é miúda, de quem economiza tinta: "Konrad Rebite não se mudou. Nem os outros. Perguntem no Porto Grilhão quem embarcou de Retidão no dia nove da lua passada. Eu sou Adelheid, a mulher dele. Se me entregarem, eu entendo."',
        'Pela fresta do beco, {voces} veem a tecelã entrar numa casa de porta numerada. O juramentado da taverna anota alguma coisa num caderninho preto.'
      ],
      op: [
        { t: 'Guardar o papel e ir ao Porto Grilhão perguntar', fx: [{ missao: 'l_m_retidao', etapa: 0 }, { flag: 'l_retidao_bilhete' }], ir: 'aceito' },
        { t: 'Queimar o papel numa vela da taverna: não é assunto de forasteiro', ir: 'queimado' },
        { t: 'Levar o papel ao intendente agora', ir: 'entregar' }
      ]
    },
    aceito: {
      txt: [
        'À noite, Retidão dorme cedo e em silêncio, de janelas fechadas. Ninguém bebe na taverna depois do sino. Na manhã seguinte, a caixa de delações está vazia de novo, e o intendente acena de longe, satisfeito.',
        'Adelheid não aparece na rua. Na porta dela, alguém deixou um pão com selo, sem bilhete.'
      ],
      op: [
        { t: 'Partir para o Porto Grilhão', fim: true },
        { t: 'Passar diante da casa de Adelheid sem parar, para não chamar atenção', fim: true }
      ]
    },
    queimado: {
      txt: 'O papel vira um fio de fumaça. Ninguém em Retidão vê, e ninguém pergunta. De manhã, as ruas estão varridas, a caixa está vazia, e uma casa de porta numerada amanheceu fechada por fora com uma tábua nova.',
      op: [
        { t: 'Seguir viagem sem olhar para a casa', fim: true },
        { t: 'Voltar atrás e decorar o nome do porto que estava no papel', fx: [{ missao: 'l_m_retidao', etapa: 0 }], fim: true }
      ]
    },
    entregar: {
      txt: [
        'Aldrava desdobra o papel com as luvas brancas, lê, dobra de novo em quatro e guarda no bolso do peito, junto da marca. — Obrigado. Retidão agradece a quem cumpre. Constará no livro que vocês ajudaram a Lei.',
        'Ele faz um sinal mínimo para o juramentado da taverna. Naquela noite ninguém ouve nada, porque em Retidão nada faz barulho. De manhã, uma casa de porta numerada está fechada por fora com uma tábua nova, e a caixa de delações está vazia.'
      ],
      fx: [{ rep: 'ferro', v: 1 }, { flag: 'l_retidao_entregou' }],
      op: [
        { t: 'Aceitar os pães com selo que o intendente oferece pela ajuda', fx: [{ trevas: 1, em: 'lider' }, { item: 'racao', q: 2 }], fim: true },
        { t: 'Perguntar para onde levaram a tecelã', ir: 'onde' },
        { t: 'Ir embora de Retidão sem perguntar nada', fim: true }
      ]
    },
    onde: {
      txt: '— Mudou-se — diz Aldrava, sem que a marca esquente, ou sem deixar ver. — Em Retidão as pessoas se mudam. Há um porto a um dia daqui, e o mundo é grande.',
      op: [
        { t: 'Guardar a palavra "porto" e partir', fx: [{ missao: 'l_m_retidao', etapa: 0 }], fim: true },
        { t: 'Agradecer e não pensar mais nisso', fim: true }
      ]
    }
  }
});

C.acao('m2_retidao', { t: 'Procurar a tecelã que deixou o bilhete', cena: 'l_retidao_tecela', se: [{ flag: 'l_c_retidao' }, { missao: 'l_m_retidao', estado: 'nova' }, { semFlag: 'l_retidao_entregou' }], missao: 'l_m_retidao', ico: 'fala' });
C.cena('l_retidao_tecela', {
  t: 'O Tear de Adelheid',
  nos: {
    ini: {
      txt: [
        'Adelheid Rebite tece de costas para a porta, que não tem tranca, como todas. Não se vira quando {voces} entram. Fala com o fio. — Konrad bebia. Na festa da Recontagem bebeu demais e disse em voz alta que ninguém se muda de Retidão de madrugada. No dia seguinte, tinha se mudado. De madrugada.',
        '— No Porto Grilhão há um livro de embarques. Eu não posso ir: quem sai de Retidão sem papel do intendente consta. Vocês podem.'
      ],
      op: [
        { t: 'Prometer ir ao Porto Grilhão', fx: [{ missao: 'l_m_retidao', etapa: 0 }, { flag: 'l_retidao_bilhete' }], fim: true },
        { t: 'Dizer que não vão se meter com a Lei de Ferro', fim: true }
      ]
    }
  }
});

C.acao('m2_porto_grilhao', { t: 'Pedir o livro de embarques ao mestre do cais', cena: 'l_retidao_livro', se: { missao: 'l_m_retidao', etapa: 0 }, missao: 'l_m_retidao', ico: 'olho' });
C.cena('l_retidao_livro', {
  t: 'Carga de Retidão',
  nos: {
    ini: {
      txt: [
        'O mestre do cais, Gerold Stauch, tem um livro de capa de ferro preso à mesa por uma corrente, e a mão espalmada em cima dele como quem segura um cachorro. — O livro é do Império. Quem lê sem ordem, consta. Quem pergunta muito, consta duas vezes.',
        'Atrás dele, pela janela da guarita, o mar bate no cais de ferro. Um escrevente de nariz vermelho cochila num banco, com a chave do cadeado no cinto.'
      ],
      op: [
        { t: 'Distrair o mestre enquanto alguém lê por cima do ombro dele', teste: { per: 'enganacao', cd: 14 }, ok: 'pagina', falha: 'negado' },
        { t: 'Pagar ao mestre pela consulta (15 po)', se: { ouro: 15 }, mostrar: 'Faltam 15 po para a consulta.', fx: [{ ouro: -15 }], ir: 'pagina' },
        { t: 'Lembrar ao mestre que acobertar crime dá forca para a família inteira', teste: { per: 'intimidacao', cd: 15 }, ok: 'pagina', falha: 'negado' }
      ]
    },
    negado: {
      txt: 'Stauch fecha o livro com um baque e assobia. Dois juramentados descem da escada do cais e ficam parados na porta da guarita, sem pressa nenhuma. — Anotado — diz o mestre. — Boa viagem.',
      op: [
        { t: 'Voltar à noite e entrar na guarita', teste: { per: 'furtividade', cd: 14 }, ok: 'pagina', falha: 'guarda' },
        { t: 'Esperar o turno do escrevente bêbado, meio dia inteiro, e pagar-lhe uma caneca', fx: [{ dias: 0.5 }, { ouro: -2 }], ir: 'pagina' }
      ]
    },
    guarda: {
      txt: 'A dobradiça da guarita range como um sabujo. Uma lanterna se acende no cais, depois outra. O apito vem logo atrás.',
      op: [
        { t: 'Lutar contra os juramentados no escuro', luta: { inim: [['juramentado', 2]], ok: 'pagina', fuga: 'fugiu' } },
        { t: 'Correr pela doca antes que o apito chame mais gente', ir: 'fugiu' }
      ]
    },
    fugiu: {
      txt: 'Vocês escapam molhados até a cintura, sem o livro. Mas na corrida ouviram dois estivadores reclamando do serviço de sempre: "carga de Retidão, dia nove, remadores para o Coral, quatro cabeças, e o intendente não paga gorjeta". É o bastante.',
      fx: [{ missao: 'l_m_retidao', etapa: 1 }, { flag: 'l_retidao_sem_pagina' }, { xp: 100 }],
      op: [
        { t: 'Voltar a Retidão com o que ouviram', fim: true },
        { t: 'Esperar a roupa secar longe do porto', fim: true }
      ]
    },
    pagina: {
      txt: [
        'A página do dia nove diz: "Remadores vendidos ao Coral. Carga de Retidão: quatro. Konrad Rebite, tecelão. Ulla Fole, sem ofício. Berthold Haske, doente da cabeça. Rutger Galm, recusou marcar o filho." Embaixo, o selo do intendente de Retidão e o preço: doze juras por cabeça.',
        'Voltando as páginas, a mesma linha aparece a cada lua ou duas, por dez anos. Carga de Retidão. Trinta e um nomes. Nenhum deles enforcado. Todos vendidos para remar até morrer, e depois de morrer, porque nos navios do Coral ninguém tira o remo de um morto que ainda puxa.'
      ],
      extra: [{ se: { flag: 'l_retidao_entregou' }, txt: 'Na linha mais nova, a tinta ainda fresca: "Adelheid Rebite, tecelã."' }],
      fx: [{ missao: 'l_m_retidao', etapa: 1 }, { flag: 'l_retidao_pagina' }, { xp: 150 }],
      op: [
        { t: 'Arrancar a página e levar', fim: true },
        { t: 'Copiar os nomes a carvão e devolver o livro como estava', fim: true }
      ]
    }
  }
});

C.acao('m2_retidao', { t: 'Mostrar a Retidão o que o porto revelou', cena: 'l_retidao_conselho', se: { missao: 'l_m_retidao', etapa: 1 }, missao: 'l_m_retidao', ico: 'coroa' });
C.cena('l_retidao_conselho', {
  t: 'A Conta de Retidão',
  nos: {
    ini: {
      txt: [
        'O intendente recebe {voces} na sala do conselho, com os cinco anciãos de Retidão sentados em fila e dois juramentados na porta. Ninguém finge surpresa. Aldrava ouve tudo, tira as luvas brancas, dobra uma sobre a outra.',
        '— Consta — diz ele, e a marca não esquenta, porque é verdade. — O conselho votou cada nome. Retidão é premiada porque não tem crime. Não tem crime porque não tem criminoso. E não tem criminoso porque o Coral paga doze juras por remador e não pergunta nada. Com esse dinheiro a vila não paga imposto há sete anos, e nenhuma criança daqui passou fome numa terra onde todas passam.',
        '— Querem me entregar a Ferrumgard? Pela Lei, acobertar dá forca para a família inteira. Contem as famílias do conselho. Depois contem a vila.'
      ],
      extra: [
        { se: { semFlag: 'l_retidao_entregou' }, txt: 'Adelheid está de pé no fundo da sala, sem chorar. Em Durnhal o choro é anotado.' },
        { se: { flag: 'l_retidao_entregou' }, txt: 'A casa de Adelheid continua fechada com a tábua nova. Ninguém na sala olha para {voces}.' }
      ],
      fx: [{ missao: 'l_m_retidao', etapa: 2 }],
      op: [
        { t: 'Denunciar Retidão em Ferrumgard. A Lei não tem metade', ir: 'denuncia' },
        { t: 'Exigir que o comércio acabe e que a vila pague a volta dos vendidos', teste: { per: 'persuasao', cd: 15 }, ok: 'acordo', falha: 'recusa' },
        { t: 'Acabar com o intendente aqui mesmo, diante do conselho', luta: { inim: [['l_intendente', 1], ['juramentado', 2]], ok: 'morto', fuga: 'fuga' } },
        { t: '[Paladino] Jurar diante do conselho que voltarão para conferir', se: { classe: 'paladino' }, fx: [{ flag: 'l_retidao_jura' }], ir: 'acordo' },
        { t: 'Ir embora e deixar Retidão com a sua conta', ir: 'silencio' }
      ]
    },
    recusa: {
      txt: '— A Lei não tem metade — responde Aldrava, calçando de novo as luvas. — Nem a minha. Façam o que vieram fazer, ou saiam pela porta sem tranca.',
      op: [
        { t: 'Desembainhar as armas', luta: { inim: [['l_intendente', 1], ['juramentado', 2]], ok: 'morto', fuga: 'fuga' } },
        { t: 'Então denunciar a vila inteira', ir: 'denuncia' },
        { t: 'Sair pela porta sem tranca', ir: 'silencio' }
      ]
    },
    denuncia: {
      txt: [
        'A carta vai para Ferrumgard com a página do porto dentro. Nove dias depois, a forca nova de Retidão é usada pela primeira vez: onze vezes numa manhã, e depois mais, porque as famílias vêm junto. O Império confisca as casas e manda moradores novos, de marca recém-cicatrizada.',
        'A placa continua na praça. NENHUM CRIME CONSTA. Agora é verdade: os criminosos já pagaram a corda. A recompensa da delação chega com recibo, como tudo em Durnhal.'
      ],
      fx: [{ rep: 'ferro', v: 2 }, { rep: 'povo', v: -2 }, { trevas: 1, em: 'lider' }, { ouro: 120 }, { xp: 600 }, { flag: 'l_retidao_denunciada' }, { missao: 'l_m_retidao', fim: 'concluida' }, { log: 'Retidão foi denunciada. A forca nova foi usada.' }],
      op: [
        { t: 'Assinar o recibo e partir', fim: true },
        { t: 'Ficar para ver a primeira manhã da forca', fx: [{ trevas: 1, em: 'todos' }], fim: true }
      ]
    },
    acordo: {
      txt: [
        'O conselho se olha por muito tempo. Depois o ancião mais velho, sem levantar a voz, diz "consta", e os outros quatro repetem. Aldrava fica calado, porque a votação é a Lei da vila e ele também jurou por ela.',
        'O comércio acaba. Pela primeira vez em sete anos Retidão paga imposto, e na primavera cada casa recebe um pão a menos. A vila escreve ao Coral oferecendo comprar de volta os vendidos, doze juras por cabeça, agora do outro lado da mesa. A resposta demora. Meses depois, dois voltam, magros, de costas abertas de remo, e não falam do que viram.'
      ],
      extra: [{ se: { semFlag: 'l_retidao_entregou' }, txt: 'Adelheid paga a {voces} com o que tem: um rolo de pano bom e algumas moedas contadas duas vezes. Konrad não está entre os que voltaram. Ela continua tecendo de costas para a porta.' }],
      fx: [{ rep: 'povo', v: 2 }, { ouro: 40 }, { xp: 500 }, { flag: 'l_retidao_acordo' }, { missao: 'l_m_retidao', fim: 'concluida' }, { log: 'Retidão parou de vender os seus ao Coral.' }],
      op: [
        { t: 'Partir de Retidão sem olhar para a forca', fim: true },
        { t: 'Avisar o intendente que vão voltar para conferir', fx: [{ flag: 'l_retidao_jura' }], fim: true }
      ]
    },
    morto: {
      txt: [
        'O intendente cai de costas no chão encerado da sala, e as luvas brancas se mancham até o pulso. Os anciãos não gritam. Em Retidão ninguém grita. O mais velho se levanta, busca um balde no corredor e começa a esfregar o sangue antes que seque.',
        '— Vai constar que ele se mudou — diz o velho, sem olhar para {voces}. — Aqui as pessoas se mudam.'
      ],
      fx: [{ rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { xp: 500 }, { flag: 'l_retidao_intendente_morto' }, { missao: 'l_m_retidao', fim: 'concluida' }],
      op: [
        { t: 'Exigir que o conselho escreva ao Coral pedindo os vendidos de volta', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Partir antes que alguém chame a Paliçada', fim: true }
      ]
    },
    fuga: {
      txt: 'Retidão fecha todas as portas sem tranca ao mesmo tempo, o que é um som estranho de ouvir. {Voces} saem pela estrada com o apito atrás. A vila vai escrever uma delação muito bem escrita.',
      fx: [{ rep: 'ferro', v: -1 }, { missao: 'l_m_retidao', fim: 'falhou' }],
      op: [
        { t: 'Correr até a fronteira da Brumafunda', fim: true },
        { t: 'Esconder-se no mato até a patrulha passar', fim: true }
      ]
    },
    silencio: {
      txt: 'Ninguém impede {voces} de sair. Na praça, a forca nova continua sem um arranhão de corda, e a caixa de delações, vazia. Na próxima lua, o livro do Porto Grilhão vai ter mais uma linha.',
      fx: [{ missao: 'l_m_retidao', fim: 'falhou' }],
      op: [
        { t: 'Ir embora pela estrada varrida', fim: true },
        { t: 'Deixar a página do porto dentro da caixa de delações, ao passar', fx: [{ flag: 'l_retidao_pagina_caixa' }], fim: true }
      ]
    }
  }
});

C.rumor({ reg: ['durnhal', 'brumafunda'], txt: 'Retidão, a vila-modelo de Durnhal, não enforca ninguém há dez anos. Tem forca nova e nenhuma corda gasta. Em Durnhal, isso é orgulho. Na Brumafunda, é motivo para contar os vizinhos.', descobre: 'm2_retidao' });

/* ======================================================================
   PORTO GRILHÃO (Durnhal)
   ====================================================================== */
C.chegada('m2_porto_grilhao', { cena: 'l_porto_grilhao', uma: 1 });
C.cena('l_porto_grilhao', {
  t: 'O Selo Só Quebra no Destino',
  nos: {
    ini: {
      txt: [
        'O Porto Grilhão é um cais de ferro rebitado numa enseada de pedra preta, onde o mar bate como quem quer entrar. Guindastes, correntes, uma guarita com um livro preso por cadeado. Os marinheiros andam com bolinhas de cera penduradas no pescoço, por causa do caminho do norte, que passa pelo Rochedo das Harpias.',
        'Atracado, um navio de casco baixo e remos compridos, o Paciência. Os condenados sobem a prancha em fila, presos pelo tornozelo à mesma corrente, que corre de proa a popa e é selada com chumbo e carimbo. No meio da fila, um velho tropeça e não levanta. Os vizinhos de corrente puxam, chamam, sacodem. O velho não respira. Então, de repente, respira de novo, um ar que não é dele, e abre a boca.',
        '— Abram a corrente! — grita um dos presos. O juramentado da prancha não se mexe. — O selo só se quebra no destino. Artigo dois mil e quarenta.'
      ],
      fx: [{ flag: 'l_c_porto_grilhao' }, { descobre: 'm2_harpias' }],
      op: [
        { t: 'Pular na prancha e acabar com o morto antes que ele morda', luta: { inim: [['inquieto', 2]], ok: 'morto', fuga: 'parte', titulo: 'A prancha do Paciência' } },
        { t: 'Exigir que o juramentado quebre o selo', teste: { per: 'intimidacao', cd: 14 }, ok: 'selo', falha: 'recusa' },
        { t: 'Pagar ao mestre do navio o preço de um selo novo (15 po)', se: { ouro: 15 }, mostrar: 'Faltam 15 po para o selo novo.', fx: [{ ouro: -15 }], ir: 'selo' },
        { t: 'Ficar no cais e olhar', ir: 'parte' }
      ]
    },
    morto: {
      txt: [
        'O velho se debate preso pelo tornozelo, e o vizinho de corrente segura a cabeça dele contra o ferro da prancha enquanto {voces} terminam. O osso estala. A fila inteira fica quieta, ofegando, com o sangue escuro escorrendo entre os pés descalços. Mais adiante, um segundo preso, que ninguém tinha notado frio, para de se mexer de vez.',
        'O juramentado anota: "Dois condenados, cumpridos em trânsito." Depois manda a fila continuar subindo, com os mortos arrastados no meio, porque a corrente não abre.'
      ],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Perguntar o nome do velho, para alguém lembrar', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Limpar a lâmina na água do cais e ir beber alguma coisa', fim: true }
      ]
    },
    selo: {
      txt: [
        'O chumbo do selo cede com um estalo. A corrente afrouxa, e por um instante vinte tornozelos ficam livres. O velho é arrancado da fila e jogado no cais, onde {voces} terminam o serviço antes que ele levante de vez.',
        'É nesse instante que um preso magro, de cabeça raspada, desliza pela borda da prancha para dentro da água preta e some debaixo do cais. Ninguém do navio viu. Os outros presos viram, e olham para {voces}.'
      ],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Ficar calado e deixar o mar esconder o fugitivo', fx: [{ rep: 'povo', v: 1 }, { flag: 'l_porto_grilhao_fugitivo' }], ir: 'calado' },
        { t: 'Gritar "pega!" para o juramentado', fx: [{ rep: 'ferro', v: 1 }, { trevas: 1, em: 'lider' }], ir: 'grito' }
      ]
    },
    calado: {
      txt: 'O selo novo é batido. A fila sobe. O Paciência solta as amarras com um preso a menos, e o escrivão do cais só vai descobrir isso na contagem do destino, onde a culpa vai cair em quem segurou o selo. Não em {voces}.',
      op: [
        { t: 'Sair do cais antes que alguém conte de novo', fim: true },
        { t: 'Jogar uma moeda no mar, pelo fugitivo', fx: [{ ouro: -1 }], fim: true }
      ]
    },
    grito: {
      txt: 'O apito corta o porto. Dois juramentados descem a escada do cais com arpões, e não demoram. Trazem o fugitivo pelos cabelos, molhado e calado, e o prendem de novo na corrente, agora com duas argolas. O mestre do navio agradece a {voces} com um aceno exato e uma bolsa pequena.',
      fx: [{ ouro: 10 }],
      op: [
        { t: 'Guardar a bolsa e não olhar para a fila', fim: true },
        { t: 'Devolver a bolsa ao mestre do navio', fx: [{ ouro: -10 }], fim: true }
      ]
    },
    recusa: {
      txt: 'O juramentado não se mexe, e a Lei não se mexe com ele. Na fila, o velho morto morde o braço do vizinho de corrente até o osso. O grito ecoa na enseada de pedra. Ninguém do navio desce.',
      op: [
        { t: 'Pular na prancha agora', luta: { inim: [['inquieto', 2]], ok: 'morto', fuga: 'parte', titulo: 'A prancha do Paciência' } },
        { t: 'Virar as costas para o navio', fx: [{ trevas: 1, em: 'lider' }], ir: 'parte' }
      ]
    },
    parte: {
      txt: [
        'O Paciência solta as amarras. Os remos descem todos ao mesmo tempo, porque os condenados aprendem a remar em compasso de martelo, e o navio sai da enseada com a corrente inteira. Lá de dentro, por um tempo, ainda se ouvem gritos e uma pancada surda, repetida. Depois só os remos.',
        'No cais, uma velha vende bolinhas de cera para os ouvidos, "para quem vai para o norte, onde cantam as harpias".'
      ],
      op: [
        { t: 'Comprar cera para os ouvidos (1 po)', se: { ouro: 1 }, mostrar: 'Falta 1 po.', fx: [{ ouro: -1 }, { flag: 'l_porto_grilhao_cera' }], fim: true },
        { t: 'Ficar olhando o mar até o navio sumir', fim: true },
        { t: 'Ir embora do cais', fim: true }
      ]
    }
  }
});

C.rumor({ reg: 'durnhal', txt: 'No Porto Grilhão os condenados vão para o mar acorrentados numa corrente só, de proa a popa. Se um morre no caminho, continua preso, porque o selo só se quebra no destino.', se: { ou: [{ flag: 'l_c_retidao' }, { flag: 'l_c_mudos' }] }, descobre: 'm2_porto_grilhao' });

/* ======================================================================
   MOSTEIRO DOS MUDOS (Durnhal)
   ====================================================================== */
C.chegada('m2_mudos', { cena: 'l_mudos', uma: 1 });
C.cena('l_mudos', {
  t: 'O Irmão que Fala',
  nos: {
    ini: {
      txt: [
        'O Mosteiro dos Mudos fica agarrado à encosta como uma ferida de pedra preta. Não há sino. Na porta, um monge de cabeça raspada abre a portinhola, olha para {voces} e bate duas vezes na madeira com os nós dos dedos. Lá dentro, outra batida responde. A porta abre.',
        'Os corredores têm um silêncio grosso, que se ouve. Os monges passam por {voces} e se cumprimentam com batidas rápidas nas paredes, em código. Um noviço, que ainda pode falar porque ainda não fez o voto, se aproxima pálido. — Vieram pela estrada das Minas ou pela do Porto Grilhão? Tanto faz. Precisamos de gente de fora. Gente que ninguém vai mandar calar.',
        'Ele leva o grupo a uma cela no fim do claustro. Sentado no catre está um monge velho, morto há dois dias, de olhos abertos. E falando. Um murmúrio rouco e contínuo, que não para nem para respirar, porque ele não respira. São nomes, datas, ordens, lugares: os segredos que o Império mandou para ele guardar em silêncio durante quarenta anos.'
      ],
      fx: [{ flag: 'l_c_mudos' }, { descobre: 'm2_porto_grilhao' }],
      op: [
        { t: 'Chegar perto e escutar o que o morto conta', teste: { per: 'historia', cd: 13 }, ok: 'segredo', falha: 'confuso' },
        { t: 'Calar o morto de vez, agora', luta: { inim: [['l_mudo_morto', 1]], ok: 'calado', fuga: 'saida' } },
        { t: 'Perguntar ao noviço por que os monges não fazem isso eles mesmos', ir: 'novico' }
      ]
    },
    novico: {
      txt: '— Porque tocar nele é ouvir de perto — sussurra o noviço. — E o inquisidor que vem buscar os segredos dos mortos chega amanhã. Ele pergunta a cada irmão o que ouviu. Os irmãos não podem mentir por causa da marca, nem falar por causa do voto. Então ele leva os que ouviram. O abade já ouviu de passagem. Eu também.',
      op: [
        { t: 'Escutar o morto, já que alguém vai ter de calá-lo', teste: { per: 'historia', cd: 13 }, ok: 'segredo', falha: 'confuso' },
        { t: 'Calar o morto sem ouvir nada', luta: { inim: [['l_mudo_morto', 1]], ok: 'calado', fuga: 'saida' } },
        { t: 'Dizer ao noviço que fuja antes do inquisidor chegar', fx: [{ flag: 'l_mudos_novico_fugiu' }, { rep: 'ferro', v: -1 }], ir: 'saida' }
      ]
    },
    segredo: {
      txt: [
        'No meio do murmúrio há coisas que {voces} entendem: quantos condenados o Porto Grilhão vende por ano para os navios do Coral, e por quanto; o nome de um juiz de Ferrumgard que assina sentenças sem ler; uma vila do oeste que vende os próprios moradores e recebe prêmio do Império por isso. E a gaiola número sete da estrada de Forca Alta, onde há um vivo há um ano, e o carcereiro é pago para jurar que é um morto.',
        'O morto vira a cabeça para {voces}. Os olhos não piscam. A boca continua.'
      ],
      extra: [{ se: { missao: 'l_m_retidao', estado: 'ativa' }, txt: 'A vila do oeste é Retidão. O morto diz também o preço: doze juras por cabeça, com o selo do intendente.' }],
      fx: [{ flag: 'l_mudos_ouviu' }, { xp: 80 }],
      op: [
        { t: 'Agora calar o morto', luta: { inim: [['l_mudo_morto', 1]], ok: 'calado', fuga: 'saida' } },
        { t: 'Contar ao abade o que ouviram', ir: 'abade' }
      ]
    },
    confuso: {
      txt: 'O murmúrio entra pelos ouvidos como água fria e não sai mais. Nomes demais, depressa demais, e por baixo deles uma pressão atrás dos olhos, como se alguém empurrasse uma porta de dentro da cabeça. {ator} recua com o nariz sangrando, sem ter entendido nada.',
      fx: [{ dano: '1d6', t: 'psi', em: 'ator' }],
      op: [
        { t: 'Calar o morto de vez', luta: { inim: [['l_mudo_morto', 1]], ok: 'calado', fuga: 'saida' } },
        { t: 'Sair da cela e fechar a porta', ir: 'saida' }
      ]
    },
    abade: {
      txt: [
        'O abade é um homem enorme e curvado, de mãos de pedreiro. Ouve sem mudar o rosto. Depois pega um toco de carvão e escreve na parede da cela, devagar, em letras de quem não escreve há muitos anos: AGORA VOCÊS TAMBÉM GUARDAM.',
        'Ele bate três vezes na madeira. No claustro inteiro os monges param o que fazem e respondem com três batidas. É, explica o noviço, a batida dos enterros.'
      ],
      op: [
        { t: 'Calar o morto, e com ele o que ainda falta ouvir', luta: { inim: [['l_mudo_morto', 1]], ok: 'calado', fuga: 'saida' } },
        { t: 'Deixar o morto para o inquisidor e partir com o que sabem', ir: 'saida' }
      ]
    },
    calado: {
      txt: [
        'O Irmão que Fala tomba de lado no catre, e o murmúrio para no meio de uma palavra. O silêncio volta para o mosteiro como água enchendo um buraco. Lá fora, alguém bate devagar numa parede, e outro responde, e outro, até o claustro inteiro estar batendo.',
        'O abade traz óleo de pinho para queimar o corpo e entrega a {voces}, sem uma palavra, duas garrafas de água benzida: os mudos dizem que espanta morto. O noviço diz "obrigado" em voz alta, e todos os monges se viram para olhar para ele.'
      ],
      fx: [{ xp: 120 }, { item: 'agua_benta', q: 2 }, { flag: 'l_mudos_calado' }],
      op: [
        { t: 'Bater duas vezes na madeira, como eles, e partir', fim: true },
        { t: 'Ficar para o enterro em silêncio e descansar no claustro', fx: [{ descanso: 'curto' }], fim: true }
      ]
    },
    saida: {
      txt: 'A porta do mosteiro se fecha atrás de {voces} sem barulho. Pela fresta ainda escapa o murmúrio, contando um segredo de cada vez para as pedras. Amanhã chega o inquisidor, e alguém vai ser levado pelo que ouviu.',
      op: [
        { t: 'Descer a encosta depressa', fim: true },
        { t: 'Voltar e terminar o serviço', luta: { inim: [['l_mudo_morto', 1]], ok: 'calado', fuga: 'saida' } }
      ]
    }
  }
});

C.rumor({ reg: 'durnhal', txt: 'No Mosteiro dos Mudos, perto das Minas de Durn, os monges fizeram voto de nunca mais falar, para nunca quebrar um juramento. Conversam batendo na madeira. O Império manda para lá os segredos que ninguém pode ouvir.', descobre: 'm2_mudos' });

/* ======================================================================
   PONTE DOS FIADORES (Durnhal) — missão A Fiança de Jutta
   ====================================================================== */
C.pnj('l_fiadores_jutta', { n: 'Jutta Picão', desc: 'Fiadora do irmão. Pendurada de cabeça para baixo na Ponte dos Fiadores desde que ele fugiu da dívida.' });
C.pnj('l_fiadores_arnulf', { n: 'Arnulf Picão', desc: 'Pegou cinquenta juras no Banco do Juramento para o físico da filha. A filha morreu. Ele fugiu.' });
C.pnj('l_fiadores_kessel', { n: 'Lothar Kessel', desc: 'Cobrador do Banco do Juramento na Ponte dos Fiadores. Toma chá e anota os dias.' });

C.missao('l_m_fiadores', {
  n: 'A Fiança de Jutta', tipo: 'secundaria', reg: 'durnhal', nv: 4, grupo: 'qualquer',
  desc: 'Na Ponte dos Fiadores, Jutta Picão está pendurada pelos tornozelos até o irmão devedor voltar. Ela tem uns vinte dias.',
  etapas: ['Perguntar na Vila da Forca Alta para onde fugiu Arnulf Picão.', 'Encontrar Arnulf no Moinho Vermelho, na Planície Rubra.', 'Voltar à Ponte dos Fiadores com o que decidiram.']
});

C.chegada('m2_fiadores', { cena: 'l_fiadores', uma: 1 });
C.cena('l_fiadores', {
  t: 'Os Ganchos da Ponte',
  nos: {
    ini: {
      txt: [
        'A Ponte dos Fiadores atravessa o Rio Ferrugem em três arcos de pedra, e o parapeito é uma fileira de ganchos de ferro, um a cada passo. Em quase todos pende alguém de cabeça para baixo, amarrado pelos tornozelos, com uma placa no peito: o nome do devedor que fugiu, a dívida, a data. Alguns ganchos só têm ossos, ainda amarrados. Uma placa tem quinze anos.',
        'No gancho do meio, uma mulher ainda está viva. O rosto inchado e roxo de tanto sangue descer, os lábios rachados. A placa diz: JUTTA PICÃO, FIADORA DE ARNULF PICÃO, IRMÃO. CINQUENTA JURAS. QUARENTA E UM DIAS. Ao lado da ponte, numa casinha de pedra, um cobrador do Banco do Juramento toma chá e anota o dia de hoje.',
        '— Água — diz Jutta, sem voz. — E se forem para o leste... meu irmão.'
      ],
      fx: [{ flag: 'l_c_fiadores' }],
      op: [
        { t: 'Dar água a Jutta', ir: 'agua' },
        { t: 'Perguntar ao cobrador quanto vale a dívida', ir: 'cobrador' },
        { t: 'Cortar a corda e tirá-la do gancho', ir: 'cortar' },
        { t: 'Atravessar a ponte sem parar', ir: 'passar' }
      ]
    },
    agua: {
      txt: [
        'Jutta bebe de cabeça para baixo, engasgando, e a água escorre pela testa até o rio. — Arnulf pegou cinquenta juras no Banco para pagar o físico da filha. A menina morreu assim mesmo. Ele não aguentou a dívida sem ela e fugiu, numa noite de neve. Eu era a fiadora. A Lei espera ele voltar, e eu espero com ela.',
        '— Disseram que ele foi visto em Forca Alta, comprando pão sem selo. Se o acharem, digam que eu não estou com raiva. Digam isso antes de trazer ele.'
      ],
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Prometer encontrar Arnulf', fx: [{ missao: 'l_m_fiadores', etapa: 0 }], ir: 'promessa' },
        { t: 'Perguntar ao cobrador se há outro jeito', ir: 'cobrador' },
        { t: 'Dizer a Jutta que sentem muito e seguir', ir: 'passar' }
      ]
    },
    cobrador: {
      txt: [
        'O cobrador, Lothar Kessel, tem luvas brancas e voz educada. — Cinquenta juras, mais os juros de quarenta e um dias. Setenta, redondo, com recibo. Qualquer um pode pagar a dívida de um fiador, está no Código. Ou assumir a fiança no lugar dela, pela fiança de sangue: jura-se sobre a marca e recebe-se a barra com a letra D. Quem não tem marca não pode jurar, é claro.',
        'Ele toma um gole do chá. — Ou podem trazer o devedor. É o mais barato para todos. Menos para ele.'
      ],
      op: [
        { t: 'Pagar a dívida inteira de Jutta (70 po)', se: { ouro: 70 }, mostrar: 'São 70 po, com recibo.', fx: [{ ouro: -70 }], ir: 'pago' },
        { t: 'Prometer trazer o devedor', fx: [{ missao: 'l_m_fiadores', etapa: 0 }], ir: 'promessa' },
        { t: 'Perguntar se ele dorme bem', ir: 'passar' }
      ]
    },
    cortar: {
      txt: 'A faca já está na corda quando o cobrador sai da casinha, sem pressa, com o apito na mão e dois juramentados atrás. — Soltar fiador é assumir a fiança. Se ela descer do gancho pela mão de vocês, a dívida é de vocês, e o gancho também. Constará.',
      op: [
        { t: 'Cortar assim mesmo e enfrentar o que vier', luta: { inim: [['juramentado', 2]], ok: 'solta', fuga: 'passar' } },
        { t: 'Guardar a faca e dar água a ela', ir: 'agua' }
      ]
    },
    solta: {
      txt: [
        'Os juramentados ficam no chão da ponte, e o cobrador sumiu estrada acima, correndo com o livro debaixo do braço. Jutta desce do gancho e não consegue ficar de pé: as pernas não lembram como. Ela chora sem barulho, do jeito que se chora em Durnhal.',
        '— Agora a dívida é de vocês — diz ela. — E eu vou ser procurada pelo meu próprio nome. Me levem até a Brumafunda, ou me deixem aqui. Mas não me pendurem de novo.'
      ],
      fx: [{ rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { flag: 'l_fiadores_jutta_solta' }, { xp: 100 }],
      op: [
        { t: 'Levá-la até a estrada da Brumafunda', fim: true },
        { t: 'Deixá-la com comida e água na margem do rio', fim: true }
      ]
    },
    pago: {
      txt: [
        'O cobrador conta as moedas duas vezes, em voz alta, morde uma, escreve o recibo com letra bonita e entrega. Depois ele mesmo desce Jutta do gancho, com o cuidado de quem não quer estragar a mercadoria. Ela não consegue ficar de pé.',
        '— A dívida está paga — diz Kessel. — O devedor continua devendo a vocês, se quiserem cobrar. Constará.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { flag: 'l_fiadores_pago' }, { xp: 150 }, { trevas: -1, em: 'lider' }],
      op: [
        { t: 'Ajudar Jutta a chegar à Vila da Forca Alta', fim: true },
        { t: 'Guardar o recibo e seguir viagem', fim: true }
      ]
    },
    promessa: {
      txt: 'Jutta fecha os olhos. — A Lei espera — diz o cobrador, voltando para o chá. — Eu também. Mas o gancho tem pressa: quem passa mais de dois meses de cabeça para baixo não volta a ficar de pé. Ela tem uns vinte dias.',
      op: [
        { t: 'Partir para a Vila da Forca Alta', fim: true },
        { t: 'Molhar a boca de Jutta mais uma vez antes de ir', fim: true }
      ]
    },
    passar: {
      txt: 'Do outro lado da ponte, {voces} ainda ouvem os ganchos rangendo ao vento, um rangido para cada fiador. O rio corre cor de ferrugem.',
      op: [
        { t: 'Seguir pela estrada', fim: true },
        { t: 'Olhar para trás uma vez', fim: true }
      ]
    }
  }
});

C.acao('m2_fiadores', { t: 'Falar com a fiadora do gancho do meio', cena: 'l_fiadores_gancho', se: [{ flag: 'l_c_fiadores' }, { missao: 'l_m_fiadores', estado: 'nova' }, { semFlag: 'l_fiadores_jutta_solta' }, { semFlag: 'l_fiadores_pago' }], missao: 'l_m_fiadores', ico: 'fala' });
C.cena('l_fiadores_gancho', {
  t: 'O Gancho do Meio',
  nos: {
    ini: {
      txt: 'Jutta Picão continua no gancho do meio, um dia mais roxa. Ela reconhece {voces} pela voz. — Arnulf. Forca Alta. Pão sem selo. Se alguém for, que diga a ele que eu não estou com raiva.',
      op: [
        { t: 'Prometer encontrar Arnulf', fx: [{ missao: 'l_m_fiadores', etapa: 0 }], fim: true },
        { t: 'Dar água a ela e ir embora', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.acao('forca_alta', { t: 'Perguntar por Arnulf Picão, que comprava pão sem selo', cena: 'l_fiadores_forca', se: { missao: 'l_m_fiadores', etapa: 0 }, missao: 'l_m_fiadores', ico: 'olho' });
C.cena('l_fiadores_forca', {
  t: 'Pão Sem Selo',
  nos: {
    ini: {
      txt: [
        'No canto do Nó Bem Feito, o escrevente das delações atende quem não sabe escrever: dois elos a linha, delação ou carta de amor, mesmo preço. Ele conhece todo mundo que já constou em Forca Alta, e o preço de lembrar é outro.',
        'Do outro lado da praça, a padeira carimba o pão com selo e conta os pães em voz alta, duas vezes, para a fila ouvir.'
      ],
      op: [
        { t: 'Pagar ao escrevente para lembrar de Arnulf Picão (3 po)', se: { ouro: 3 }, mostrar: 'Faltam 3 po.', fx: [{ ouro: -3 }], ir: 'pista' },
        { t: 'Folhear as cópias de delação do escrevente quando ele se distrair', teste: { per: 'investigacao', cd: 13 }, ok: 'pista', falha: 'padeira' },
        { t: 'Perguntar à padeira quem comprava pão sem selo', ir: 'padeira' }
      ]
    },
    pista: {
      txt: 'Arnulf Picão comprou pão sem selo três vezes, de um carreteiro, e não foi delatado porque o carreteiro também teria constado. Depois sumiu pela estrada do leste. Um condutor de mulas o viu na Planície Rubra, carregando sacos no Moinho Vermelho, onde o moleiro não pergunta nada a ninguém.',
      fx: [{ missao: 'l_m_fiadores', etapa: 1 }, { descobre: 'm2_moinho_vermelho' }],
      op: [
        { t: 'Partir para o Moinho Vermelho', fim: true },
        { t: 'Beber um quentão antes da estrada', fim: true }
      ]
    },
    padeira: {
      txt: [
        'A padeira não para de carimbar. — Arnulf? Eu dava o pão que sobrava, sem selo, porque a menina dele estava doente. Isso consta como crime, se alguém delatar. — Ela olha para {voces} por cima do balcão. — Ele foi para o leste, para o Moinho Vermelho, na Planície. Lá o moleiro faz pão para os dois lados e não pede marca a ninguém.',
        '— Agora vocês sabem de mim também.'
      ],
      fx: [{ missao: 'l_m_fiadores', etapa: 1 }, { descobre: 'm2_moinho_vermelho' }],
      op: [
        { t: 'Prometer que ela não vai constar', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Comprar um pão com selo, em silêncio, e ir embora', fim: true }
      ]
    }
  }
});

C.acao('m2_moinho_vermelho', { t: 'Procurar Arnulf Picão entre os ajudantes do moinho', cena: 'l_fiadores_arnulf', se: { missao: 'l_m_fiadores', etapa: 1 }, missao: 'l_m_fiadores', ico: 'fala' });
C.cena('l_fiadores_arnulf', {
  t: 'O Ajudante do Moleiro',
  nos: {
    ini: {
      txt: [
        'Arnulf Picão carrega sacos de farinha do moinho para a carroça, com a farinha grudada no suor do peito, em volta da marca. A pele da marca está preta e rachada como pão queimado: ele mentiu para alguém, ou para si mesmo, e pagou. Quando vê {voces}, larga o saco no chão e não corre.',
        '— É a Jutta? — pergunta. Ouve. Senta no saco. — Se eu voltar, ela desce e eu vou para as minas. Se eu não voltar, ela morre no gancho. Fiz essa conta todas as noites desde a neve.',
        'O moleiro velho, branco de farinha, fala da porta: — É o melhor ajudante que já tive. Os soldados dos dois lados comem o pão que ele carrega. Mas a vida é dele, e a irmã também.'
      ],
      op: [
        { t: 'Levar Arnulf de volta à ponte', fx: [{ flag: 'l_fiadores_trouxe' }, { missao: 'l_m_fiadores', etapa: 2 }], ir: 'leva' },
        { t: 'Propor que Arnulf pague a dívida aos poucos, com nota jurada', teste: { per: 'persuasao', cd: 14 }, ok: 'parcela', falha: 'nao_acredita' },
        { t: 'Deixar Arnulf aqui e voltar para enganar o cobrador', fx: [{ flag: 'l_fiadores_mentiu' }, { missao: 'l_m_fiadores', etapa: 2 }], ir: 'mentir' }
      ]
    },
    nao_acredita: {
      txt: '— Nota de devedor fugido? — Arnulf ri, um riso feio. — O Banco não aceita a palavra de quem já quebrou uma. Nem eu aceitaria.',
      op: [
        { t: 'Então levá-lo à ponte', fx: [{ flag: 'l_fiadores_trouxe' }, { missao: 'l_m_fiadores', etapa: 2 }], ir: 'leva' },
        { t: 'Deixá-lo e voltar para enganar o cobrador', fx: [{ flag: 'l_fiadores_mentiu' }, { missao: 'l_m_fiadores', etapa: 2 }], ir: 'mentir' }
      ]
    },
    parcela: {
      txt: 'Arnulf pensa muito tempo. Depois pede papel ao moleiro e escreve, com letra de quem sabe fazer conta: três juras por lua, pagas pelo moleiro direto ao Banco, até fechar setenta. Põe a mão sobre a marca rachada e jura. A marca fica fria. O moleiro assina como testemunha, e entrega o papel a {voces}.',
      fx: [{ flag: 'l_fiadores_parcela' }, { missao: 'l_m_fiadores', etapa: 2 }],
      op: [
        { t: 'Levar a nota à Ponte dos Fiadores', fim: true },
        { t: 'Dizer a Arnulf que a irmã não está com raiva', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    leva: {
      txt: 'Arnulf se despede do moleiro com um aperto de mão branco de farinha e sobe na carroça sem que ninguém precise amarrá-lo. Na estrada, só fala uma vez: pergunta se a irmã ainda consegue falar.',
      op: [
        { t: 'Dizer a verdade a ele', fim: true },
        { t: 'Mentir que sim', fim: true }
      ]
    },
    mentir: {
      txt: 'Arnulf não agradece. Volta para os sacos, um de cada vez, e não olha mais para {voces}. O moleiro dá a cada um um pão quente, sem selo, e diz que a Planície é grande para quem precisa sumir.',
      op: [
        { t: 'Voltar à ponte com a mentira pronta', fim: true },
        { t: 'Comer o pão ali mesmo, ao lado da roda vermelha', fim: true }
      ]
    }
  }
});

C.acao('m2_fiadores', { t: 'Voltar ao gancho do meio', cena: 'l_fiadores_fim', se: { missao: 'l_m_fiadores', etapa: 2 }, missao: 'l_m_fiadores', ico: 'mao' });
C.cena('l_fiadores_fim', {
  t: 'A Conta da Ponte',
  nos: {
    ini: {
      txt: 'Jutta ainda está no gancho do meio, viva, de olhos fechados. O cobrador Kessel sai da casinha com a caneca de chá e o livro aberto na página dela. — E então?',
      extra: [
        { se: { flag: 'l_fiadores_trouxe' }, txt: 'Arnulf desce da carroça e fica parado diante do gancho. A irmã abre os olhos e o reconhece de cabeça para baixo.' },
        { se: { flag: 'l_fiadores_parcela' }, txt: 'A nota de Arnulf, jurada e testemunhada, está no bolso de {lider}.' }
      ],
      op: [
        { t: 'Entregar Arnulf ao cobrador', se: { flag: 'l_fiadores_trouxe' }, ir: 'entrega' },
        { t: 'Mostrar a nota jurada de Arnulf ao cobrador', se: { flag: 'l_fiadores_parcela' }, teste: { per: 'persuasao', cd: 13 }, ok: 'nota', falha: 'recusa' },
        { t: 'Dizer ao cobrador que Arnulf morreu na Planície', se: { flag: 'l_fiadores_mentiu' }, teste: { per: 'enganacao', cd: 14 }, ok: 'mentira', falha: 'recusa' },
        { t: 'Pagar a dívida de Jutta (70 po)', se: { ouro: 70 }, mostrar: 'São 70 po, com recibo.', fx: [{ ouro: -70 }], ir: 'pago' },
        { t: 'Cortar a corda e enfrentar o cobrador e os guardas', luta: { inim: [['juramentado', 2]], ok: 'cortada', fuga: 'abandono' } },
        { t: 'Ir embora e deixar Jutta no gancho', ir: 'abandono' }
      ]
    },
    entrega: {
      txt: [
        'Kessel anota, carimba e assina. Os juramentados descem Jutta e penduram a placa dela no pescoço de Arnulf, que será levado para as Minas de Durn até a dívida fechar, o que pelo Código nunca acontece. Os irmãos se cruzam na ponte, um subindo, a outra descendo, e não se tocam.',
        'Jutta olha para {voces} sentada no chão, com as pernas mortas, e não diz nada. O cobrador paga a taxa de captura, como manda o Banco.'
      ],
      fx: [{ ouro: 15 }, { xp: 400 }, { rep: 'ferro', v: 1 }, { missao: 'l_m_fiadores', fim: 'concluida' }, { log: 'Arnulf Picão foi para as minas. Jutta desceu do gancho.' }],
      op: [
        { t: 'Ajudar Jutta a ficar de pé', fim: true },
        { t: 'Contar as moedas da taxa e partir', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    },
    nota: {
      txt: [
        'Kessel lê a nota três vezes, segurando-a contra a luz. — Nota jurada sobre a marca. A única dívida do mundo que ninguém deixa de pagar. — Ele dobra o papel, guarda no livro e manda descer Jutta. — O Banco prefere três juras por lua a um homem nas minas. As minas não pagam juros.',
        'Jutta fica sentada no chão da ponte, rindo e chorando sem barulho, com as pernas esticadas ao sol. Depois tira do pescoço um anel de rebite, a única coisa que o cobrador não levou, e o põe na mão de {lider}.'
      ],
      fx: [{ ouro: 20 }, { xp: 450 }, { rep: 'povo', v: 2 }, { missao: 'l_m_fiadores', fim: 'concluida' }, { log: 'A dívida de Arnulf Picão virou nota jurada. Jutta desceu do gancho.' }],
      op: [
        { t: 'Levar Jutta até o Moinho Vermelho, para ver o irmão', fim: true },
        { t: 'Ficar com ela até as pernas voltarem a obedecer', fx: [{ dias: 1 }], fim: true }
      ]
    },
    mentira: {
      txt: [
        'Kessel escuta, mede {voces} de cima a baixo e procura uma marca no peito de quem fala. Não acha. — Morto em fuga é dívida extinta: a Lei não cobra de quem a Morte levou, mesmo quando a Morte devolve. Constará como baixa.',
        'Ele manda descer Jutta. Ela sabe que é mentira e não diz nada, porque a marca dela esquentaria. Só aperta a mão de {lider} com força.'
      ],
      fx: [{ xp: 400 }, { rep: 'povo', v: 1 }, { missao: 'l_m_fiadores', fim: 'concluida' }, { log: 'Arnulf Picão consta como morto. Jutta desceu do gancho.' }],
      op: [
        { t: 'Partir antes que alguém confira', fim: true },
        { t: 'Dizer a Jutta, baixinho, onde o irmão está', fim: true }
      ]
    },
    recusa: {
      txt: '— Não — diz Kessel, e fecha o livro. — Papel de forasteiro sem marca não vale contra o Código, e eu sei quando estão tentando me cansar. A Lei espera. Ela tem tempo. A fiadora, não.',
      op: [
        { t: 'Pagar a dívida de Jutta (70 po)', se: { ouro: 70 }, mostrar: 'São 70 po, com recibo.', fx: [{ ouro: -70 }], ir: 'pago' },
        { t: 'Cortar a corda à força', luta: { inim: [['juramentado', 2]], ok: 'cortada', fuga: 'abandono' } },
        { t: 'Desistir e ir embora', ir: 'abandono' }
      ]
    },
    pago: {
      txt: 'O cobrador conta as moedas em voz alta, duas vezes, e escreve o recibo. Jutta desce do gancho. — O devedor deve agora a vocês — diz Kessel. — Se quiserem cobrar, ele está onde vocês sabem. — Jutta ri pela primeira vez, um riso pequeno e rouco.',
      fx: [{ xp: 400 }, { rep: 'povo', v: 2 }, { missao: 'l_m_fiadores', fim: 'concluida' }],
      op: [
        { t: 'Rasgar o recibo diante dela', fx: [{ trevas: -1, em: 'lider' }], fim: true },
        { t: 'Guardar o recibo, por via das dúvidas', fim: true }
      ]
    },
    cortada: {
      txt: 'Os juramentados ficam caídos nos arcos da ponte, e o cobrador foge com o livro. Jutta cai nos braços de {lider} como um saco molhado. Agora ela é fugitiva, e {voces} também constam.',
      fx: [{ xp: 350 }, { rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { flag: 'l_fiadores_jutta_solta' }, { missao: 'l_m_fiadores', fim: 'concluida' }],
      op: [
        { t: 'Levá-la para a Brumafunda, onde a Lei de Ferro não manda', fim: true },
        { t: 'Levá-la ao irmão, no Moinho Vermelho', fim: true }
      ]
    },
    abandono: {
      txt: 'O gancho do meio range quando {voces} dão as costas. O cobrador volta ao chá e anota a data. Alguns dias depois, a placa de Jutta vai para outro gancho, onde ficam os que já não precisam de água.',
      fx: [{ missao: 'l_m_fiadores', fim: 'falhou' }],
      op: [
        { t: 'Atravessar a ponte depressa', fim: true },
        { t: 'Jogar uma pedra no rio cor de ferrugem', fim: true }
      ]
    }
  }
});

C.rumor({ reg: 'durnhal', txt: 'Na Ponte dos Fiadores, sobre o Rio Ferrugem, quem fica fiador de um devedor que foge é pendurado pelos tornozelos até ele voltar. Dizem que há uma mulher no gancho do meio que ainda pede água.', descobre: 'm2_fiadores' });

/* ======================================================================
   FERRARIA DAS MARCAS (Durnhal)
   ====================================================================== */
C.chegada('m2_ferraria', { cena: 'l_ferraria', uma: 1 });
C.cena('l_ferraria', {
  t: 'O Ferro de um Morto',
  nos: {
    ini: {
      txt: [
        'A Ferraria das Marcas é um pátio de forjas debaixo de um telhado de ferro, onde dezenas de aprendizes de olhos vendados batem peças de número sem ver o que batem. O barulho, nos dias comuns, é de chuva grossa. Nas paredes, em prateleiras numeradas, milhares de ferros de marcar esperam o sétimo aniversário de alguém.',
        'Hoje ninguém bate. Os aprendizes estão em fila no meio do pátio, vendados, de mãos nas costas. Na bigorna principal, um ferro de marcar com o número gravado ao contrário: quarenta e um mil e oitenta. O fiscal do Império, um homem seco de luvas brancas, vira uma ampulheta. — Esse número é de um enforcado de Ferrumgard, morto há três invernos. Alguém aqui forjou o ferro de um morto para marcar um vivo. Quando a areia acabar, alguém da fila sobe. Só três pessoas aqui enxergam: eu, o mestre e a filha dele. O mestre jurou e a marca ficou fria.',
        'O mestre ferreiro, Burkhard Lingote, olha para o chão. A filha, Imke, a única da oficina que trabalha sem venda além do pai, segura uma tenaz com força demais.'
      ],
      fx: [{ flag: 'l_c_ferraria' }],
      op: [
        { t: 'Examinar o ferro falso na bigorna', teste: { per: 'investigacao', cd: 13 }, ok: 'imke', falha: 'aprendiz' },
        { t: 'Pedir que Imke jure também', ir: 'imke' },
        { t: '[Anão] Ler as batidas do martelo no ferro, como quem lê uma assinatura', se: { raca: 'anao' }, ir: 'imke' },
        { t: 'Não se meter e esperar a areia acabar', ir: 'aprendiz' }
      ]
    },
    imke: {
      txt: [
        'A batida no ferro falso é miúda e cuidadosa, de mão pequena, e no rebite do cabo há um fio de cabelo ruivo enrolado. Imke vê que {voces} viram. Não chora. Fala baixo, só para o grupo: — Trinta famílias da Brumafunda e do Vale. Sem marca ninguém dá ração, nem trabalho, nem quarto. Com o número de um morto, elas existem. Os mortos não precisam mais do número. A lista está na sola da minha bota.',
        '— Se me entregarem, a lista vai junto, e as trinta famílias vão para as minas. Se ninguém for entregue, sobe o Raban, o menor da fila, que tem quinze anos. A areia está acabando.'
      ],
      op: [
        { t: 'Entregar Imke ao fiscal', ir: 'entregue' },
        { t: 'Ajudar Imke a sumir com a lista antes que o fiscal a reviste', teste: { per: 'prestidigitacao', cd: 14 }, ok: 'lista', falha: 'raban' },
        { t: 'Convencer o fiscal de que o ferro veio de fora, de contrabando', teste: { per: 'enganacao', cd: 15 }, ok: 'fora', falha: 'aprendiz' }
      ]
    },
    aprendiz: {
      txt: 'A areia acaba. O fiscal anda pela fila com a calma de quem escolhe uma maçã e para diante do menor, Raban, quinze anos, de venda nos olhos e mãos cheias de queimaduras. — Este. Por que não? — O menino só entende o que está acontecendo quando sente a mão no ombro. Imke dá um passo à frente. O pai segura o braço dela.',
      op: [
        { t: 'Deixar a Lei seguir', fx: [{ trevas: 1, em: 'todos' }], ir: 'raban' },
        { t: 'Gritar que a culpa não é do menino', ir: 'imke' },
        { t: 'Atacar o fiscal antes que levem o menino', luta: { inim: [['juramentado', 2]], ok: 'fiscal_morto', fuga: 'raban' } }
      ]
    },
    raban: {
      txt: [
        'Imke solta o braço do pai e diz em voz alta: — Fui eu. — A marca dela não esquenta, porque é verdade. O fiscal manda tirar as botas dela. A lista cai da sola, dobrada em oito, e ele conta os nomes em voz alta: trinta. Cada nome é uma família inteira que vai descer para as Minas de Durn.',
        'Raban tira a venda sozinho, pela primeira vez em dois anos, e fica olhando para a luz do pátio como se doesse.'
      ],
      fx: [{ flag: 'l_ferraria_imke_presa' }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Sair da ferraria sem olhar para o mestre', fim: true },
        { t: 'Dizer a Burkhard que sentem muito', fim: true }
      ]
    },
    entregue: {
      txt: 'Imke não resiste. O fiscal acha a lista na sola da bota, conta os nomes em voz alta, trinta, e faz um sinal de aprovação para {voces}. — Delação espontânea vale ração dobrada. Constará. — Ele paga ali mesmo, em moedas novas. Burkhard Lingote volta para a forja e começa a bater um ferro qualquer, muito alto, para não ouvir nada.',
      fx: [{ rep: 'ferro', v: 1 }, { trevas: 1, em: 'lider' }, { ouro: 15 }, { flag: 'l_ferraria_delatou' }],
      op: [
        { t: 'Guardar as moedas e ir embora', fim: true },
        { t: 'Recusar o pagamento', fx: [{ ouro: -15 }], fim: true }
      ]
    },
    lista: {
      txt: [
        'Na confusão do pátio, a lista passa da bota de Imke para a manga de {ator}, e da manga para a boca da forja, onde vira um fio de fumaça. Quando o fiscal pergunta, Imke jura: — Forjei um ferro de morto, um só. — A marca fica fria, porque é verdade, ou verdade o bastante.',
        'Um ferro só, sem cúmplices, vale meia pena pelo Código: as minas, não a forca. Imke desce a estrada acorrentada e de cabeça erguida. Trinta famílias continuam existindo, com números de mortos no peito.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 150 }, { flag: 'l_ferraria_lista_queimada' }],
      op: [
        { t: 'Prometer a Burkhard que alguém vai visitar a filha nas Minas de Durn', fim: true },
        { t: 'Sair antes que o fiscal pense melhor', fim: true }
      ]
    },
    fora: {
      txt: 'O fiscal hesita. Ferros de contrabando existem, vindos da Planície, e um ferro falso trazido de fora não é culpa de oficina nenhuma. Ele escreve devagar: "origem desconhecida", e manda a fila voltar ao trabalho. Antes de sair, olha para Imke um tempo longo demais. A partir de hoje, a Ferraria das Marcas vai ser a oficina mais vigiada de um império que vigia tudo.',
      fx: [{ rep: 'povo', v: 1 }, { xp: 150 }, { flag: 'l_ferraria_fora' }],
      op: [
        { t: 'Avisar Imke que pare enquanto é tempo', fim: true },
        { t: 'Ir embora sem dizer nada a ela', fim: true }
      ]
    },
    fiscal_morto: {
      txt: [
        'O fiscal fica caído ao lado da bigorna, com a ampulheta quebrada e a areia espalhada no sangue. Os juramentados não se levantam. Um por um, os aprendizes tiram as vendas e olham para o pátio que nunca tinham visto.',
        '— Agora a oficina inteira consta — diz Burkhard Lingote, sem raiva. — Ferrumgard vai mandar perguntar, e todos aqui vão ter de jurar o que viram. — Imke já está juntando os aprendizes para a estrada da Brumafunda, com a lista na bota.'
      ],
      fx: [{ rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { xp: 150 }, { flag: 'l_ferraria_fiscal_morto' }],
      op: [
        { t: 'Escoltar os aprendizes até a fronteira', fim: true },
        { t: 'Partir sozinhos, por outro caminho', fim: true }
      ]
    }
  }
});

C.rumor({ reg: 'durnhal', txt: 'Na Ferraria das Marcas, ao lado de Ferrumgard, os aprendizes batem os números de olhos vendados. Dizem que um ferro de marcar falso vale mais que cem espadas, e que alguém anda pagando esse preço.', descobre: 'm2_ferraria' });

/* ======================================================================
   CAMPO DAS PLACAS (Durnhal)
   ====================================================================== */
C.pnj('l_placas_walburga', { n: 'Walburga Krell', desc: 'Velha de Ferrumgard que raspa à noite a placa do filho enforcado, no Campo das Placas, para gravar o nome dele por cima do crime.' });

C.chegada('m2_placas', { cena: 'l_placas', uma: 1 });
C.cena('l_placas', {
  t: 'O Nome por Baixo do Crime',
  nos: {
    ini: {
      txt: [
        'O Campo das Placas é um morro baixo do lado de fora de Ferrumgard, sem cruz, sem pedra, sem flor. Só placas de ferro fincadas na terra, em fileiras retas como uma tropa, cada uma com o crime de quem está embaixo: MENTIU AO JUIZ. PÃO SEM SELO. DEVEDOR. RECUSOU JURAR. Nenhuma tem nome. O nome foi riscado do Livro no dia da corda.',
        'É fim de tarde. Entre as fileiras, uma velha de xale preto está ajoelhada diante de uma placa, raspando o ferro com um prego, letra por letra. A placa diz MENTIU AO JUIZ. Ela está gravando por cima, torto: RUTGER. A uns trinta passos, um pedreiro do Império descarrega placas novas de uma carroça, e um juramentado de folga mastiga linguiça encostado na roda.',
        'Embaixo da placa de Rutger, a terra se mexe de leve, como quem se vira no sono.'
      ],
      fx: [{ flag: 'l_c_placas' }],
      op: [
        { t: 'Distrair o pedreiro e o juramentado enquanto ela termina', teste: { per: 'enganacao', cd: 13 }, ok: 'nome', falha: 'pego' },
        { t: 'Ajoelhar ao lado da velha e ajudar a gravar mais depressa', teste: { per: 'furtividade', cd: 13, quem: 'melhor' }, ok: 'nome', falha: 'pego' },
        { t: 'Chamar o juramentado e mostrar o que ela está fazendo', ir: 'delatada' },
        { t: 'Perguntar à velha quem foi Rutger', ir: 'rutger' }
      ]
    },
    rutger: {
      txt: [
        '— Meu filho — diz a velha, sem parar de raspar. — Eu sou Walburga Krell, a mãe. O juiz perguntou se ele tinha visto o capitão roubar o soldo da tropa, e ele disse que sim. A marca dele não esquentou. O capitão jurou que não, e a marca do capitão também não esquentou. Quem mentiu foi o meu filho, diz a placa, porque capitão não sobe na forca.',
        '— Os mortos daqui não querem vingança. Querem o nome. Escutem. — Debaixo do ferro, abafado pela terra, alguém repete uma palavra só, sem parar. Rutger. Rutger. Rutger.'
      ],
      op: [
        { t: 'Ajudar a gravar o nome', teste: { per: 'furtividade', cd: 12, quem: 'melhor' }, ok: 'nome', falha: 'pego' },
        { t: 'Distrair o pedreiro', teste: { per: 'enganacao', cd: 13 }, ok: 'nome', falha: 'pego' },
        { t: 'Desejar sorte a ela e seguir caminho', fim: true }
      ]
    },
    nome: {
      txt: [
        'Quando o pedreiro olha de novo para as fileiras, a velha já está de pé, com o xale cobrindo a placa. Por baixo do ferro raspado, torto e fundo, está escrito RUTGER KRELL. A terra embaixo da placa para de se mexer. O murmúrio para. Pela primeira vez em três anos, diz Walburga, o filho dela está quieto.',
        '— Ninguém aqui tem nome — ela diz, segurando a mão de {lider}. — Agora um tem. Amanhã o pedreiro troca a placa. Mas hoje à noite ele dorme.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }, { flag: 'l_placas_nome' }],
      op: [
        { t: 'Acompanhar Walburga até a estrada de Ferrumgard', fim: true },
        { t: 'Passar a mão nas placas vizinhas antes de ir', fim: true }
      ]
    },
    pego: {
      txt: 'O pedreiro vê o prego na mão da velha e grita. O juramentado larga a linguiça e vem de lança baixa. — Profanação de placa. Consta. A velha vai para o poste, e quem ajudou vai junto.',
      op: [
        { t: 'Pagar a multa de profanação pela velha (10 po)', se: { ouro: 10 }, mostrar: 'Faltam 10 po.', fx: [{ ouro: -10 }], ir: 'multa' },
        { t: 'Enfrentar o juramentado', luta: { inim: [['juramentado', 1]], ok: 'nome', fuga: 'fuga' } },
        { t: 'Dizer que a velha agiu sozinha', fx: [{ trevas: 1, em: 'lider' }], ir: 'delatada' }
      ]
    },
    multa: {
      txt: 'O juramentado conta as moedas, entrega o recibo e manda o pedreiro trocar a placa ali mesmo. A placa nova diz MENTIU AO JUIZ, em letra bonita de estêncil. Walburga assiste de pé, com o recibo na mão. — Volto amanhã — diz, para ninguém. — E depois de amanhã.',
      fx: [{ rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Deixar com ela um prego novo, mais afiado', fim: true },
        { t: 'Ir embora antes do sino da noite', fim: true }
      ]
    },
    fuga: {
      txt: '{Voces} fogem entre as fileiras de placas, com o apito atrás. A velha não corre. Fica ajoelhada diante do filho até a lança chegar, raspando a última letra.',
      fx: [{ rep: 'ferro', v: -1 }],
      op: [
        { t: 'Correr até a estrada sem olhar para trás', fim: true },
        { t: 'Esperar escondido para ver o que fazem com ela', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    },
    delatada: {
      txt: 'O juramentado levanta a velha pelo xale, sem violência nenhuma, com a eficiência de quem faz isso toda semana. Ela não resiste. No caminho para o poste, olha para trás uma vez, para a placa raspada pela metade, onde se lê RUT. Ao pôr do sol, a terra embaixo da placa volta a se mexer.',
      fx: [{ rep: 'ferro', v: 1 }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Aceitar o aceno de agradecimento do juramentado', fim: true },
        { t: 'Ir embora antes do sino da noite', fim: true }
      ]
    }
  }
});

C.rumor({ reg: 'durnhal', txt: 'No Campo das Placas, fora de Ferrumgard, os enforcados são enterrados sem nome, só com a placa do crime. Os pedreiros do Império trocam toda semana as placas que as mães raspam à noite.', descobre: 'm2_placas' });

/* ======================================================================
   FORTE DAS CORRENTES (Durnhal)
   ====================================================================== */
C.pnj('l_correntes_wehr', { n: 'Sargento Ortwin Wehr', desc: 'Comanda a corrente do passo entre Durnhal e a Planície Rubra. Bigode aparado a régua, nenhuma pressa.' });
C.pnj('l_correntes_iserath', { n: 'Iserath Brancaluz', desc: 'Elfo da Seiva preso numa argola do muro do Forte das Correntes há cinquenta e dois anos.' });

C.chegada('m2_correntes', { cena: 'l_correntes', uma: 1 });
C.cena('l_correntes', {
  t: 'A Corrente do Passo',
  nos: {
    ini: {
      txt: [
        'O Forte das Correntes fecha o passo entre as montanhas como um punho fechado. Uma corrente grossa como um braço atravessa a estrada de muralha a muralha, a um palmo do chão, e só baixa com ordem escrita. Na guarita, um sargento de bigode aparado a régua já está com a mão estendida para o papel que {voces} não têm.',
        'Nas muralhas, presos em argolas, estão os prisioneiros da Seiva. Os humanos morreram há muito tempo e foram tirados. Os elfos continuam lá. Não envelhecem, não morrem de fome depressa, e a pele deles foi ficando cinzenta e lisa como a pedra do muro. Um deles levanta a cabeça quando {voces} passam, devagar, muito devagar, e espera que alguém termine o gesto primeiro.',
        '— Sem ordem escrita, não há passagem — diz o sargento Ortwin Wehr. — Com ordem, também não, se eu não gostar da ordem. Há o pedágio, para quem não gosta de papel.'
      ],
      fx: [{ flag: 'l_c_correntes' }],
      op: [
        { t: 'Pagar o pedágio de passagem (10 po)', se: { ouro: 10 }, mostrar: 'Faltam 10 po para o pedágio.', fx: [{ ouro: -10 }], ir: 'passagem' },
        { t: 'Convencer o sargento de que a ordem vem atrás, com o correio', teste: { per: 'enganacao', cd: 14 }, ok: 'passagem', falha: 'barrados' },
        { t: 'Olhar os prisioneiros do muro', ir: 'elfo' },
        { t: '[Elfo] Responder ao gesto do prisioneiro, inclinando a cabeça bem devagar', se: { raca: 'elfo' }, fx: [{ flag: 'l_correntes_gesto' }], ir: 'elfo' }
      ]
    },
    elfo: {
      txt: [
        'O elfo se chama Iserath Brancaluz. Está no muro há cinquenta e dois anos, diz, contando as primaveras pelas andorinhas. Fala com a voz lenta da Seiva, sem raiva nenhuma. — Não peço para descer. Lá embaixo eu seria trocado por um humano de Ferro e voltaria para um muro do outro lado. Peço uma coisa que em Aelvarin ninguém me daria. Uma faca. Ou uma mão que segure a faca, porque as minhas não lembram mais como.',
        'Os outros elfos do muro abrem os olhos, um por um, e olham para {voces}.'
      ],
      op: [
        { t: 'Dar a ele o fim que pede', ir: 'misericordia' },
        { t: 'Prometer levar o nome dele até Aelvarin', fx: [{ flag: 'l_correntes_nome_iserath' }], ir: 'guarita' },
        { t: 'Voltar à guarita sem responder', ir: 'guarita' }
      ]
    },
    guarita: {
      txt: 'O sargento esperou sem impaciência, porque paciência é de graça e consta a favor. — Então. Pedágio, papel, ou meia volta.',
      op: [
        { t: 'Pagar o pedágio (10 po)', se: { ouro: 10 }, mostrar: 'Faltam 10 po para o pedágio.', fx: [{ ouro: -10 }], ir: 'passagem' },
        { t: 'Insistir que a ordem vem atrás', teste: { per: 'persuasao', cd: 15 }, ok: 'passagem', falha: 'barrados' },
        { t: 'Dar meia volta pela estrada', fim: true }
      ]
    },
    passagem: {
      txt: 'A corrente baixa com um gemido de ferro, devagar, e se deita na lama da estrada. {Voces} passam por cima dela. Do muro, os elfos acompanham o grupo com os olhos, sem virar a cabeça. Quando a corrente sobe de novo, o som é o de uma porta de cela fechando.',
      op: [
        { t: 'Seguir para a Planície', fim: true },
        { t: 'Acenar para o elfo do muro', fim: true }
      ]
    },
    barrados: {
      txt: '— Não — diz o sargento, e a palavra sai sem esquentar a marca. Dez juramentados aparecem nas ameias com bestas carregadas, e dois descem a escada da guarita. — Meia volta. Ou fiquem, e o muro tem argolas sobrando.',
      op: [
        { t: 'Lutar contra os dois que desceram', luta: { inim: [['juramentado', 2]], ok: 'forcado' } },
        { t: 'Dar meia volta', fim: true }
      ]
    },
    forcado: {
      txt: 'Os dois juramentados ficam na lama. Das ameias, as bestas não disparam: o sargento levantou a mão. — Quem derruba dois dos meus passa — diz ele, com um respeito exato. — E consta. — A corrente baixa. Numa argola do muro, um elfo ri, um riso lento e rachado.',
      fx: [{ rep: 'ferro', v: -1 }, { xp: 100 }],
      op: [
        { t: 'Passar por cima da corrente sem guardar as armas', fim: true },
        { t: 'Dizer ao sargento que voltarão', fim: true }
      ]
    },
    misericordia: {
      txt: [
        'A lâmina entra fácil, porque não resta muito em Iserath para resistir. Ele não fecha os olhos. Diz uma palavra na língua da Seiva, que ninguém traduz, e para. E então, pela primeira vez em cinquenta e dois anos, alguém naquele muro envelhece de verdade: a pele cinzenta racha, o cabelo cai como palha, e em poucos instantes há só um velho miúdo pendurado na argola.',
        'O sargento assistiu da guarita sem se mexer. — Um a menos para gritar à noite — diz. — Pelo serviço, passem sem pedágio. — Nas outras argolas, os elfos abriram todos os olhos, e esperam.'
      ],
      fx: [{ flag: 'l_correntes_iserath' }, { rep: 'vida', v: -1 }, { xp: 100 }],
      op: [
        { t: 'Passar sem olhar para os outros elfos', fim: true },
        { t: 'Prometer aos outros que alguém vai voltar', fx: [{ flag: 'l_correntes_promessa' }], fim: true }
      ]
    }
  }
});

C.rumor({ reg: ['durnhal', 'planicie_rubra'], txt: 'No Forte das Correntes, no passo entre Durnhal e a Planície, uma corrente fecha a estrada e só baixa com ordem escrita. Nos muros ficam pendurados os elfos presos na guerra. Elfo não morre de velhice, e ali ninguém tem pressa.', descobre: 'm2_correntes' });
