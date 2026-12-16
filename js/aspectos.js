/* Crônicas de Vaelmor — os Aspectos da Morte, parte 1: Desalento (Brumafunda), Peste (Vale Pútrido) e Fome (Terra Magra). Prefixo a_.
   Regra de revelação: antes do confronto, ninguém fala em Aspectos nem na Morte partida. O povo usa nomes locais
   (o menino da névoa, a Madrinha do solar, o banquete que não acaba). Só o próprio Aspecto, diante do grupo, diz o que é. */
'use strict';
C.arquivo('aspectos');

/* ======================================================================
   DESALENTO — o Menino Cinzento (Brumafunda, covil nível 4+)
   ====================================================================== */
C.pnj('a_ines', { n: 'Dona Inês Murta', desc: 'Viúva de Vau-das-Lápides. Lava mortalhas de dia e, ao entardecer, chama o filho na beira da névoa.' });
C.pnj('a_joca', { n: 'Joca Murta', desc: 'Aprendiz de coveiro. Enterrou a noiva, parou de comer, entrou na névoa e sentou numa pedra.' });
C.pnj('a_bento', { n: 'Bento Lousa', desc: 'Coveiro que cobra trinta moedas para buscar quem sentou no brejo. Volta com as botas da pessoa e a escritura da casa.' });
C.pnj('a_damaso', { n: 'Seu Dâmaso Bolota', desc: 'Dono da pesqueira de enguias do Charco dos Juncos. Serve chá cinzento aos empregados para que não peçam nada.' });
C.pnj('a_pipa', { n: 'Pipa', desc: 'Menina halfling do Charco. Quer que o pai volte a rir.' });

C.monstro('a_cansado', { n: 'Cansado do Brejo', tipo: 'morto-vivo', nd: '1', ca: 10, pv: 30, m: [2, -2, 3, -3, -1, -3], imu: ['psi', 'ven'], cimu: ['envenenado', 'amedrontado'],
  ac: [{ n: 'Abraço Pesado', a: 4, d: '1d8+2', t: 'cont', c: ['amedrontado', 1, 'sab', 12] }], ouro: '1d6',
  desc: 'Alguém que sentou no brejo há tanto tempo que o musgo cresceu por dentro. Só levanta para fazer os outros sentarem.' });

C.item('a_lenco_cinza', { n: 'Lenço sem Cor', k: 'acessorio', res: ['psi'], magico: 1, $: 600,
  desc: 'Resistência a dano psíquico. Um lenço de criança que não tem cor nenhuma. Quem o aperta na mão lembra de um motivo para continuar.' });

C.efeito('a_marca_desalento', { n: 'Noite na Pedra', d: 'Você passou uma noite sentado ao lado do menino da névoa. Às vezes, no meio de uma frase, esquece por que começou.' });

C.missao('a_desalento', {
  n: 'O Menino da Névoa', tipo: 'aspecto', reg: 'brumafunda', nv: 4, grupo: 'qualquer',
  desc: 'Em Brumafunda, gente entra na névoa, senta numa pedra e para de querer. Os velhos falam de um menino que chora no brejo.',
  etapas: [
    'Descobrir por que os moradores de Vau-das-Lápides entram na névoa e não voltam.',
    'Seguir o rastro do chá cinzento até a pesqueira do Charco dos Juncos.',
    'Entrar no Brejo Cinzento atrás do choro.',
    'Decidir o que fazer com o menino da névoa.'
  ]
});

C.rumor({ reg: 'brumafunda', txt: 'Joca, o filho da viúva Murta, entrou na névoa depois do enterro da noiva. Dizem que está sentado numa pedra lá no fundo, vivo, olhando para nada. Bento Lousa cobra trinta moedas para ir buscar.', missao: 'a_desalento', se: [{ flag: 'prologo_fim' }, { aspecto: 'desalento', v: 'vivo' }] });
C.rumor({ reg: 'brumafunda', txt: 'Os empregados da pesqueira de Seu Dâmaso, no Charco dos Juncos, trabalham catorze horas e não reclamam. Bebem um chá cinzento no começo do turno. Faz um ano que ninguém lá pede aumento. Faz um ano que ninguém lá canta.', se: { aspecto: 'desalento', v: 'vivo' } });
C.rumor({ reg: 'brumafunda', txt: 'Quem se perde ao sul do Charco às vezes ouve uma criança chorando na névoa. Os velhos dizem: não vá consolar. O menino da névoa não quer consolo. Quer companhia.', se: { aspecto: 'desalento', v: 'vivo' } });
C.rumor({ reg: 'brumafunda', txt: 'Desde que o brejo perdeu o menino, ninguém em Brumafunda desiste de nada. Nem quem devia. Os moribundos pedem mais um dia aos gritos, e os coveiros trabalham com cera nos ouvidos.', se: { aspecto: 'desalento', v: 'destruido' } });
C.rumor({ reg: 'brumafunda', txt: 'A névoa de Brumafunda ficou leve. Dizem que ela anda agora dentro de uma pessoa só, uma pessoa de espada, e que os cães deitam quando essa pessoa passa.', se: { aspecto: 'desalento', v: 'acolhido' } });
C.rumor({ reg: 'brumafunda', txt: 'O choro do brejo parou de chegar às vilas. Os Sentados continuam lá, nas pedras. As famílias acendem velas viradas para o sul e não vão buscar ninguém.', se: { aspecto: 'desalento', v: 'poupado' } });

C.acao('vau_lapides', { t: 'Falar com a viúva que chama o filho na beira da névoa', cena: 'a_des_vau', missao: 'a_desalento', se: [{ flag: 'prologo_fim' }, { semFlag: 'a_des_vau' }, { aspecto: 'desalento', v: 'vivo' }], ico: 'fala' });
C.acao('charco_juncos', { t: 'Visitar a pesqueira de enguias de Seu Dâmaso', cena: 'a_des_charco', missao: 'a_desalento', se: [{ flag: 'prologo_fim' }, { semFlag: 'a_des_charco' }, { aspecto: 'desalento', v: 'vivo' }], ico: 'olho' });
C.acao('brejo_cinzento', { t: 'Seguir o choro para dentro da névoa', cena: 'a_des_brejo', missao: 'a_desalento', se: [{ semFlag: 'a_des_covil' }, { aspecto: 'desalento', v: 'vivo' }], ico: 'caveira' });
C.acao('brejo_cinzento', { t: 'Voltar à pedra onde o menino chora', cena: 'a_des_menino', missao: 'a_desalento', se: [{ flag: 'a_des_covil' }, { aspecto: 'desalento', v: 'vivo' }], ico: 'luta' });
C.chegada('vau_lapides', { cena: 'a_des_eco', se: [{ aspecto: 'desalento' }, { semFlag: 'a_des_eco' }], uma: true });
C.chegada('charco_juncos', { cena: 'a_des_eco2', se: [{ aspecto: 'desalento' }, { semFlag: 'a_des_eco2' }], uma: true });

C.cena('a_des_vau', {
  t: 'A Viúva da Beira',
  nos: {
    ini: {
      txt: [
        'No fim da rua dos coveiros, onde as casas acabam e a névoa começa, uma mulher segura uma lanterna apagada e chama um nome. "Joca." Espera. "Joca." A névoa engole a voz a três passos dela.',
        'Dona Inês Murta tem as mãos rachadas de lavar mortalha e os olhos secos de quem já chorou tudo o que tinha. Quando vê estrangeiros, não pede nada. Só aponta a névoa com o queixo.',
        '— Meu filho entrou aí faz onze dias. Enterrou a noiva de manhã, à tarde parou de comer, na outra semana saiu para buscar lenha e não voltou. O Tadeu do moinho viu ele sentado numa pedra, lá no fundo. Vivo. Olhando para nada.'
      ],
      op: [
        { t: 'Perguntar por que ninguém foi buscá-lo', ir: 'bento' },
        { t: 'Perguntar o que Joca disse antes de ir', ir: 'menino' },
        { t: 'Dizer que a névoa não devolve ninguém e seguir caminho', fim: true }
      ]
    },
    bento: {
      txt: [
        '— Foram. — Ela ri sem som. — Bento Lousa vai. Cobra trinta moedas, entra na névoa e volta no outro dia com as botas da pessoa e um papel assinado. Diz que a pessoa não quis voltar, mas deixou a casa para pagar o trabalho dele.',
        '— Onze casas na rua dos coveiros são do Bento agora. Onze. Ele comprou um cavalo. Eu não tenho trinta moedas, e a minha casa é a décima segunda.'
      ],
      op: [
        { t: 'Prometer trazer Joca de volta', fx: [{ missao: 'a_desalento', etapa: 0 }, { rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Prometer só descobrir o que acontece na névoa', fx: [{ missao: 'a_desalento', etapa: 0 }], ir: 'hub' },
        { t: 'Perguntar o que Joca disse antes de ir', ir: 'menino' }
      ]
    },
    menino: {
      txt: [
        '— Que ouvia um menino chorando. — Dona Inês aperta a alça da lanterna. — À noite, lá da névoa. Disse que o menino entendia ele. Que era o único que entendia.',
        '— Os velhos chamam de menino da névoa. Dizem que não se deve consolar. Eu nunca ouvi nada. Eu só tenho mortalha para lavar amanhã cedo, e depois de amanhã, e depois.'
      ],
      op: [
        { t: 'Prometer trazer Joca de volta', fx: [{ missao: 'a_desalento', etapa: 0 }, { rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Perguntar quem vai buscar os que sentam', ir: 'bento' },
        { t: 'Dizer a ela que algumas pessoas não querem ser buscadas', fx: [{ missao: 'a_desalento', etapa: 0 }], ir: 'hub' }
      ]
    },
    hub: {
      txt: 'Vau-das-Lápides fecha as janelas cedo. A névoa sobe com a noite, e há pouco tempo para perguntar antes que ela chegue às portas.',
      op: [
        { t: 'Procurar Bento Lousa no Caixão Sorridente', se: { semFlag: 'a_des_v1' }, fx: [{ flag: 'a_des_v1' }], teste: { per: 'intuicao', cd: 12 }, ok: 'bento_ok', falha: 'bento_mal' },
        { t: 'Entrar de noite na casa de Bento e procurar os papéis', se: { semFlag: 'a_des_v2' }, fx: [{ flag: 'a_des_v2' }], teste: { per: 'furtividade', cd: 13 }, ok: 'papeis', falha: 'pego' },
        { t: 'Examinar o velho Abel, que Bento trouxe de volta', se: { semFlag: 'a_des_v3' }, fx: [{ flag: 'a_des_v3' }], teste: { per: 'medicina', cd: 12 }, ok: 'abel', falha: 'abel_mal' },
        { t: '[Coveiro de Brumafunda] Perguntar aos colegas de pá o que Bento faz na névoa', se: [{ antecedente: 'coveiro' }, { semFlag: 'a_des_v4' }], fx: [{ flag: 'a_des_v4' }], ir: 'colegas' },
        { t: 'Partir para o Charco dos Juncos, por onde passa o caminho da névoa', fx: [{ flag: 'a_des_vau' }, { missao: 'a_desalento', etapa: 1 }], fim: true },
        { t: 'Ficar a noite com Dona Inês na beira da névoa e partir de manhã', fx: [{ flag: 'a_des_vau' }, { missao: 'a_desalento', etapa: 1 }, { dias: 1 }], fim: true }
      ]
    },
    bento_ok: {
      txt: [
        'Bento Lousa é largo, corado e cheira a hortelã, coisa rara num coveiro. Paga a rodada, fala alto, chama todo mundo de compadre. Diz que entra fundo na névoa, que arrisca a vida, que os Sentados recusam a mão dele.',
        'As botas dele estão secas. Os joelhos da calça não têm lama. Quem entra fundo no brejo volta enlameado até a cintura. Bento não passa da beira. E quando ele fala dos Sentados assinando a escritura, sorri do jeito de quem conta uma piada que só ele entende: quem parou de querer assina qualquer coisa. Até a própria casa.'
      ],
      op: [
        { t: 'Arrastar Bento até a praça e contar a todos', fx: [{ flag: 'a_des_bento_exposto' }], ir: 'praca' },
        { t: 'Cobrar dele o preço do silêncio', fx: [{ ouro: 40 }, { trevas: 1, em: 'escolher' }, { flag: 'a_des_bento_pago' }], ir: 'hub' },
        { t: 'Deixar que ele pense que enganou {voces}', ir: 'hub' }
      ]
    },
    praca: {
      txt: [
        'A vila escuta em silêncio. Depois alguém traz a corrente do poste de ferro, a mesma que prende os mortos que acordam. Bento grita que todo mundo assinou de livre vontade. Uma mulher acerta a boca dele com um tamanco e um dente sai voando.',
        'Acorrentado ao poste, com o nariz quebrado e o sangue escorrendo pela camisa boa, ele já não chama ninguém de compadre. Um homem chega com um martelo de quebrar lápide.'
      ],
      op: [
        { t: 'Ficar entre o martelo e Bento: ele vai responder ao padre, não à vila', fx: [{ flag: 'a_des_bento_vivo' }], ir: 'hub' },
        { t: 'Dar as costas e deixar a vila decidir', fx: [{ trevas: 1, em: 'lider' }, { flag: 'a_des_bento_morto' }], ir: 'hub' },
        { t: 'Exigir que ele devolva as onze escrituras antes de qualquer coisa', fx: [{ flag: 'a_des_bento_vivo' }, { flag: 'a_des_escrituras' }, { rep: 'povo', v: 1 }], ir: 'hub' }
      ]
    },
    bento_mal: {
      txt: 'Bento Lousa paga a rodada, conta três histórias de bravura no brejo e se despede com um abraço apertado demais. {Voces} sai{m} do Caixão Sorridente sabendo o nome do cavalo dele e mais nada.',
      op: [
        { t: 'Anotar o nome do cavalo, por despeito', ir: 'hub' },
        { t: 'Voltar para a rua sem olhar para ele', ir: 'hub' }
      ]
    },
    papeis: {
      txt: [
        'A casa de Bento tem cortinas novas e cheira a cera. Numa arca debaixo da cama estão onze escrituras, todas assinadas com a mesma letra tremida de quem não se importa com o que assina. Ao lado, um caderno de contas: sacos de musgo "barba-cinza", vendidos toda semana a Seu Dâmaso, da pesqueira do Charco.',
        'Na última página, um mapa a carvão: "Do Charco, seguir o junco morto até onde a cor acaba."'
      ],
      fx: [{ descobre: 'brejo_cinzento' }, { flag: 'a_des_mapa' }],
      op: [
        { t: 'Levar as escrituras para devolver às famílias', fx: [{ flag: 'a_des_escrituras' }, { rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Guardar as escrituras: alguém paga bem por onze casas', fx: [{ ouro: 80 }, { trevas: 1, em: 'escolher' }], ir: 'hub' },
        { t: 'Levar só o mapa e deixar tudo como estava', ir: 'hub' }
      ]
    },
    pego: {
      txt: 'Uma tábua geme. Os dois ajudantes de Bento dormem na cozinha e acordam com facões de cortar raiz. Um deles grita pelo patrão. O outro já está entre {voces} e a porta.',
      op: [
        { t: 'Derrubar os dois antes que a vila acorde', luta: { inim: [['bandido', 2]], ok: 'pego_vence', fuga: 'hub' } },
        { t: 'Pular a janela e correr', fx: [{ dano: '1d6', t: 'cort', em: 'aleatorio' }], ir: 'hub' }
      ]
    },
    pego_vence: {
      txt: 'Os ajudantes ficam no chão, um com o nariz achatado, o outro apertando um corte no braço. Na mesa da cozinha, debaixo de um pão duro, está o caderno de contas de Bento, com um mapa a carvão na última página: "Do Charco, seguir o junco morto até onde a cor acaba."',
      fx: [{ descobre: 'brejo_cinzento' }, { flag: 'a_des_mapa' }],
      op: [
        { t: 'Levar o caderno e sumir antes que Bento chegue', ir: 'hub' },
        { t: 'Deixar um recado riscado na mesa: "Sabemos"', fx: [{ flag: 'a_des_bento_avisado' }], ir: 'hub' }
      ]
    },
    abel: {
      txt: [
        'O velho Abel está sentado na mesma cadeira há três semanas. A filha dá comida na boca dele com uma colher de pau e troca a palha quando ele se suja. O corpo está bom. O pulso, forte. Ele só não quer nada.',
        'A língua e as gengivas dele estão manchadas de um verde-cinzento, e o hálito cheira a água parada. Musgo. Alguém deu musgo para ele mastigar, ou ele bebeu musgo fervido por muito tempo. A filha diz que Abel trabalhou um ano na pesqueira do Charco antes de entrar na névoa.'
      ],
      fx: [{ flag: 'a_des_cha_pista' }],
      op: [
        { t: 'Prometer à filha que volta com uma resposta', fx: [{ rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Perguntar a Abel o que ele quer', ir: 'abel_fala' }
      ]
    },
    abel_fala: {
      txt: '— Para quê? — diz Abel, sem virar a cabeça. É a única coisa que ele diz desde que voltou. A filha pede licença e vai chorar no quintal, longe dele, para não incomodar.',
      op: [
        { t: 'Ir atrás da filha no quintal', ir: 'hub' },
        { t: 'Responder a Abel que é para a filha dele', ir: 'hub' }
      ]
    },
    abel_mal: {
      txt: 'Abel respira, engole quando a colher chega, pisca de vez em quando. Não há febre, não há ferida, não há nada para tratar. A filha agradece mesmo assim, do jeito de quem já desistiu de esperar alguma coisa dos outros.',
      op: [
        { t: 'Deixar algumas moedas para a filha', fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Sair sem prometer nada', ir: 'hub' }
      ]
    },
    colegas: {
      txt: [
        'Os coveiros conhecem a sua pá e o seu jeito de falar, e por isso falam. Bento nunca passa da beira. Os ajudantes dele colhem um musgo cinzento nas pedras onde os Sentados ficam e vendem ao halfling da pesqueira, no Charco.',
        '— Quem bebe aquele chá não pede salário, não pede folga, não pede nada — diz o mais velho, cuspindo. — E um dia não pede nem para voltar para casa.'
      ],
      fx: [{ flag: 'a_des_cha_pista' }],
      op: [
        { t: 'Agradecer com uma rodada para os colegas', fx: [{ ouro: -1 }], ir: 'hub' },
        { t: 'Perguntar se algum deles também vende o musgo', ir: 'hub' }
      ]
    }
  }
});

C.cena('a_des_charco', {
  t: 'O Chá Cinzento',
  nos: {
    ini: {
      txt: [
        'A pesqueira de Seu Dâmaso é um galpão comprido sobre palafitas, na ponta do Charco dos Juncos. Lá dentro, trinta halflings limpam enguias em silêncio. Halflings não trabalham em silêncio. Halflings cantam até no enterro. Esses não cantam, não conversam, não reclamam do frio que sobe pelas tábuas.',
        'No canto, uma chaleira do tamanho de um barril solta um vapor cinzento. A cada sino de turno, os trabalhadores fazem fila e bebem uma caneca. Seu Dâmaso Bolota, gordo e rosado, é o único que ri. Ele ri muito.',
        'Uma menina halfling puxa a manga de alguém do grupo. Tem uns dez anos e os olhos vermelhos.'
      ],
      extra: [{ se: { flag: 'a_des_cha_pista' }, txt: 'O cheiro do vapor é o mesmo do hálito do velho Abel: musgo e água parada.' }],
      fx: [{ missao: 'a_desalento', etapa: 1 }],
      op: [
        { t: 'Abaixar para ouvir a menina', fx: [{ flag: 'a_des_c1' }], ir: 'pipa' },
        { t: 'Pedir uma caneca do chá, como se fosse trabalhar', ir: 'hub' },
        { t: 'Ir direto falar com Seu Dâmaso', ir: 'damaso' }
      ]
    },
    hub: {
      txt: 'O sino do turno toca. A fila se forma diante da chaleira, sem empurrões, sem pressa.',
      op: [
        { t: 'Conversar com a menina que puxou a manga', se: { semFlag: 'a_des_c1' }, fx: [{ flag: 'a_des_c1' }], ir: 'pipa' },
        { t: 'Examinar o musgo no fundo da chaleira', se: { semFlag: 'a_des_c2' }, fx: [{ flag: 'a_des_c2' }], teste: { per: 'natureza', cd: 13 }, ok: 'musgo', falha: 'musgo_mal' },
        { t: 'Beber um gole do chá', se: { semFlag: 'a_des_c3' }, fx: [{ flag: 'a_des_c3' }], teste: { sv: 'sab', cd: 13 }, ok: 'prova_ok', falha: 'prova_mal', falhaFx: [{ cond: 'amedrontado', em: 'ator' }] },
        { t: 'Encarar Seu Dâmaso', ir: 'damaso' },
        { t: 'Ir embora da pesqueira por enquanto', fim: true }
      ]
    },
    pipa: {
      txt: [
        '— Meu nome é Pipa. Meu pai é aquele ali, o de chapéu. — Um halfling de meia-idade tira a pele de uma enguia com um puxão só, perfeito, sem expressão. — Ele cantava nos casamentos. Cantava tão alto que o padre mandava calar. Agora ele trabalha, come e dorme. Não briga com a mamãe, não bebe, não bate a porta.',
        '— Seu Dâmaso diz que isso é paz. — Ela enxuga o nariz com a manga. — Paz é assim, sem rir?'
      ],
      op: [
        { t: 'Prometer a Pipa que o pai dela vai rir de novo', fx: [{ flag: 'a_des_pipa' }], ir: 'hub' },
        { t: 'Dizer a ela que às vezes paz é isso mesmo', ir: 'hub' },
        { t: 'Perguntar de onde vem o chá', ir: 'hub' }
      ]
    },
    musgo: {
      txt: [
        'No fundo da chaleira, folhas cinzentas e moles, sem cheiro de planta nenhuma. É barba-cinza, um musgo que só cresce onde a névoa de Brumafunda é mais grossa, ao sul, num brejo onde as cores acabam. Não é veneno. Não dá sono. Tira a vontade, devagar, como água tira a cor de um pano.',
        'Na parede, pendurados num prego, recibos com a letra de Bento Lousa: "seis sacos, colhidos nas pedras".'
      ],
      fx: [{ descobre: 'brejo_cinzento' }, { flag: 'a_des_musgo' }],
      op: [
        { t: 'Guardar um punhado de musgo como prova', ir: 'hub' },
        { t: 'Arrancar os recibos do prego', ir: 'hub' }
      ]
    },
    musgo_mal: {
      txt: 'Folhas cinzentas e moles, sem cheiro nenhum. Podia ser qualquer erva de pântano. Um dos trabalhadores olha {voces} remexendo a chaleira e não diz nada, porque não liga.',
      op: [
        { t: 'Desistir da chaleira', ir: 'hub' },
        { t: 'Perguntar ao trabalhador de onde vem a erva', ir: 'hub' }
      ]
    },
    prova_ok: {
      txt: [
        'O chá é morno e não tem gosto. Por um instante, {ator} sente a vontade escorrer: a fome, a raiva, a saudade, tudo fica do tamanho de uma ervilha. Depois a vontade volta, teimosa, e com ela uma coisa estranha: lá longe, ao sul, uma criança chora baixinho. Ninguém mais na pesqueira parece ouvir.',
        'O choro vem do sul, de além dos juncos mortos.'
      ],
      fx: [{ descobre: 'brejo_cinzento' }],
      op: [
        { t: 'Cuspir o resto no chão', ir: 'hub' },
        { t: 'Ficar quieto, tentando ouvir o choro de novo', ir: 'hub' }
      ]
    },
    prova_mal: {
      txt: 'O chá não tem gosto. {ator} senta num caixote e fica olhando a água entre as tábuas por quase uma hora. Não há motivo para levantar. Não há motivo para nada. É Pipa quem sacode {ator.o} pelo braço até a vontade voltar, aos poucos, envergonhada.',
      op: [
        { t: 'Agradecer a Pipa', ir: 'hub' },
        { t: 'Levantar sem dizer nada, com medo do que sentiu', ir: 'hub' }
      ]
    },
    damaso: {
      txt: [
        'Seu Dâmaso recebe {voces} no escritório, entre barris de enguia salgada, e oferece biscoito. Não nega nada.',
        '— Antes do chá eles bebiam, brigavam, roubavam, batiam nas mulheres e choravam pelos mortos em vez de trabalhar. Metade passava fome no inverno. Agora ninguém aqui passa fome. Ninguém bate em ninguém. Eu dou paz para essa gente. Vocês vão tirar a paz deles e dar o quê no lugar?',
        'Ele ri. Os olhos não riem.'
      ],
      op: [
        { t: 'Ameaçar acabar com a pesqueira dele', teste: { per: 'intimidacao', cd: 13 }, ok: 'cede', falha: 'guardas' },
        { t: 'Convencê-lo de que gente sem vontade um dia para de trabalhar também', teste: { per: 'persuasao', cd: 15 }, ok: 'cede', falha: 'guardas' },
        { t: 'Virar a chaleira no charco', ir: 'guardas' },
        { t: 'Aceitar a bolsa que ele empurra sobre a mesa', fx: [{ ouro: 50 }, { trevas: 1, em: 'escolher' }], ir: 'suborno' }
      ]
    },
    guardas: {
      txt: 'Seu Dâmaso para de rir e assobia. Quatro capatazes entram com arpões de pescar morto. Esses não beberam chá: têm vontade de sobra, e a vontade deles é ganhar o bônus.',
      op: [
        { t: 'Lutar', luta: { inim: [['bandido', 4]], ok: 'queimado', fuga: 'fuga' } },
        { t: 'Recuar pela porta dos fundos antes que fechem o cerco', ir: 'fuga' }
      ]
    },
    queimado: {
      txt: [
        'Um capataz fica pendurado na palafita com um arpão atravessado na coxa, gritando pela mãe. Os outros fogem pelos juncos. Os sacos de barba-cinza queimam com uma fumaça cinza que não sobe, só se arrasta pelo chão.',
        'Os trabalhadores param. Um por um, largam as facas. Uma mulher começa a chorar alto, de repente, como se tivesse guardado um ano de choro. O pai de Pipa tira o chapéu e olha para as próprias mãos cheias de sangue de enguia como se fossem de outra pessoa.',
        'Num dos recibos que não queimaram, o caminho: seguir o junco morto até onde a cor acaba.'
      ],
      fx: [{ flag: 'a_des_cha_queimado' }, { flag: 'a_des_charco' }, { rep: 'povo', v: 1 }, { descobre: 'brejo_cinzento' }, { missao: 'a_desalento', etapa: 2 }],
      op: [
        { t: 'Ficar com os trabalhadores até o choro passar', fx: [{ dias: 1 }, { trevas: -1, em: 'lider' }], fim: true },
        { t: 'Seguir de imediato a trilha do junco morto', fim: true },
        { t: 'Mandar Seu Dâmaso pagar o ano inteiro de salário atrasado', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    cede: {
      txt: [
        'Seu Dâmaso fica pequeno atrás da mesa. — Está bem. Acabou o chá. Mas quando eles acordarem, vão lembrar de um ano inteiro sem vontade. Vão querer de volta o ano. E eu não tenho como devolver.',
        'Ele conta onde o musgo nasce: os homens de Bento colhem nas pedras de um brejo ao sul, seguindo os juncos mortos até onde a cor acaba. Diz que os homens voltam de lá calados por dias.'
      ],
      fx: [{ flag: 'a_des_cha_queimado' }, { flag: 'a_des_charco' }, { descobre: 'brejo_cinzento' }, { missao: 'a_desalento', etapa: 2 }],
      op: [
        { t: 'Fazer ele jogar a chaleira no charco na frente de todos', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Avisar que {voces} volta{m} para conferir', fim: true }
      ]
    },
    suborno: {
      txt: [
        '— Sabia que vocês eram gente razoável. — Seu Dâmaso ainda indica o caminho, para que o grupo vá incomodar o brejo e não a ele: seguir os juncos mortos ao sul até onde a cor acaba.',
        'Quando a porta do escritório fecha, o sino do turno toca. Pipa está na fila, ao lado do pai, segurando uma caneca pela primeira vez.'
      ],
      fx: [{ flag: 'a_des_charco' }, { flag: 'a_des_suborno' }, { descobre: 'brejo_cinzento' }, { missao: 'a_desalento', etapa: 2 }],
      op: [
        { t: 'Tirar a caneca da mão de Pipa', fim: true },
        { t: 'Sair sem olhar para a fila', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    },
    fuga: {
      txt: 'Os juncos cortam as mãos, a lama engole as botas até o joelho. Atrás, os capatazes gritam e riem, e o sino do turno toca como se nada tivesse acontecido.',
      op: [
        { t: 'Voltar outro dia, mais preparados', fim: true },
        { t: 'Jurar em voz alta que a chaleira ainda vai para o fundo do charco', fim: true }
      ]
    }
  }
});

C.cena('a_des_brejo', {
  t: 'O Brejo Sem Cor',
  nos: {
    ini: {
      txt: [
        'Os juncos mortos acabam numa linha reta, como se alguém tivesse desenhado a borda. Do outro lado, a névoa é tão cinza que apaga as cores das roupas: o vermelho de um lenço vira cinza, o verde das folhas vira cinza, a pele vira cinza. Até o sangue de um arranhão, quando escorre, sai cinza.',
        'Lá dentro, longe, alguém chora. Uma criança. Um choro baixo, sem soluço, de quem já chorou muito e não espera mais que alguém venha.'
      ],
      op: [
        { t: 'Entrar na névoa', se: { nivel: 4 }, mostrar: 'A névoa pesa como água. Quem entra agora senta e não levanta mais. (exige um herói de nível 4)', ir: 'nevoa' },
        { t: 'Gritar o nome de Joca para dentro da névoa', ir: 'grito' },
        { t: 'Voltar para o Charco antes que a névoa avance', fim: true }
      ]
    },
    grito: {
      txt: 'O nome sai da boca de {lider} e volta sem eco, sem força, como se a névoa tivesse mastigado. O choro para por um instante. Depois recomeça. E algo dentro de cada um concorda, sem que ninguém tenha perguntado: gritar não adianta. Nada adianta.',
      op: [
        { t: 'Entrar assim mesmo', se: { nivel: 4 }, mostrar: 'A névoa pesa como água. (exige um herói de nível 4)', ir: 'nevoa' },
        { t: 'Recuar até os juncos e respirar', fim: true },
        { t: 'Marcar a borda com uma estaca e voltar mais fortes', fim: true }
      ]
    },
    nevoa: {
      txt: [
        'Três passos e o mundo fica sem cor. Dez passos e fica sem som. Vinte passos e uma voz, que não é de ninguém, pergunta baixinho dentro da cabeça de cada um: para quê?',
        'Para que andar. Para que lutar. Para que voltar, se tudo o que se ama vai morrer, e morrer errado, e levantar.'
      ],
      op: [
        { t: 'Andar agarrado a um motivo, qualquer um', teste: { sv: 'sab', cd: 13, quem: 'todos' }, falhaFx: [{ cond: 'amedrontado' }], ok: 'sentados', falha: 'nevoa_mal' },
        { t: 'Cantar alto e desafinado, para não ouvir a voz', teste: { per: 'atuacao', cd: 13, quem: 'melhor' }, ok: 'sentados', falha: 'nevoa_mal' },
        { t: '[Halfling] Rir da pergunta, porque ela é ridícula', se: { raca: 'halfling' }, ir: 'sentados' }
      ]
    },
    nevoa_mal: {
      txt: 'Alguém senta. Depois outro. Por uma hora, ou por um dia, ninguém sabe, o grupo fica parado na névoa sem motivo para continuar. É a dor que traz {voces} de volta: as pernas dormentes, a bexiga cheia, a fome. O corpo ainda quer, mesmo quando a cabeça não quer.',
      fx: [{ dano: '2d6', t: 'psi', em: 'todos' }],
      op: [
        { t: 'Levantar quem sentou e seguir em frente', ir: 'sentados' },
        { t: 'Arrastar todos para fora da névoa', fim: true }
      ]
    },
    sentados: {
      txt: [
        'As pedras surgem da névoa uma depois da outra. Em cada uma, uma pessoa sentada. Dezenas. Velhos, moças, um soldado de Ferro com o Juramento marcado no peito, uma parteira ainda de avental. Estão vivos. Os olhos estão abertos. Alguns estão ali há tanto tempo que o musgo cinzento cobre as mãos no colo.',
        'Um rapaz magro, de mãos calejadas de pá, está sentado com os cotovelos nos joelhos. Ainda tem terra de cemitério debaixo das unhas.'
      ],
      op: [
        { t: 'Ajoelhar diante do rapaz e chamar Joca de volta', teste: { per: 'persuasao', cd: 14 }, ok: 'joca_ok', falha: 'joca_mal' },
        { t: '[Coveiro de Brumafunda] Chamar Joca como se chama aprendiz no cemitério', se: { antecedente: 'coveiro' }, ir: 'joca_ok' },
        { t: 'Passar pelos Sentados sem olhar para eles', ir: 'sombras' },
        { t: 'Revirar os bolsos dos Sentados atrás de alguma coisa de valor', fx: [{ ouro: 30 }, { trevas: 1, em: 'escolher' }], ir: 'sombras' }
      ]
    },
    joca_ok: {
      txt: [
        'Joca pisca. Uma vez, duas. A boca se mexe antes da voz: — Mãe?',
        'Ele chora, e é um choro feio, de criança, com ranho e soluço. Mas é choro de quem quer alguma coisa. Ele quer a mãe. Ele quer a noiva de volta, e não vai ter. Ele quer viver mesmo assim, e se odeia um pouco por isso. Fica de pé, tremendo.'
      ],
      fx: [{ flag: 'a_des_joca' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Mandar Joca voltar pela trilha de juncos, sem olhar para trás', ir: 'sombras' },
        { t: 'Dar a ele uma ração para o caminho', se: { item: 'racao' }, fx: [{ tira: 'racao' }], ir: 'sombras' },
        { t: 'Dizer a ele que a mãe ainda chama na beira da névoa, toda tarde', ir: 'sombras' }
      ]
    },
    joca_mal: {
      txt: '— Para quê? — pergunta Joca, com toda a calma do mundo. Ele não está triste. A tristeza ficou para trás, junto com todo o resto. Ao redor, os outros Sentados viram a cabeça ao mesmo tempo, devagar, para olhar quem está falando alto.',
      op: [
        { t: 'Prometer voltar por ele e seguir em frente', ir: 'sombras' },
        { t: 'Deixar Joca e não prometer nada', ir: 'sombras' }
      ]
    },
    sombras: {
      txt: 'Dos Sentados se levantam sombras. Não os corpos: as sombras, finas, compridas, que ficaram de pé quando os donos sentaram. São a parte de cada um que desistiu primeiro. Elas querem companhia na pedra.',
      op: [
        { t: 'Lutar contra as sombras', luta: { inim: [['sombra', 3], ['espectro', 1]], ok: 'lagoa', fuga: 'fora' } },
        { t: 'Atravessar correndo entre elas', teste: { atr: 'des', cd: 13, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'necro' }], ok: 'lagoa', falha: 'lagoa' }
      ]
    },
    lagoa: {
      txt: [
        'No centro do brejo há uma lagoa rasa, parada, sem reflexo. Da água sobem vultos encharcados: gente que sentou ali antes de existirem as pedras, há tanto tempo que o musgo cresceu por dentro e saiu pelos olhos. Eles se arrastam na direção de {voces} com os braços abertos, como quem vai dar um abraço.',
        'Do outro lado da lagoa, numa pedra maior que as outras, o choro.'
      ],
      op: [
        { t: 'Enfrentar os Cansados', luta: { inim: [['a_cansado', 3], ['inquieto', 1]], ok: 'pedra', fuga: 'fora' } },
        { t: 'Contornar a lagoa pela margem de lama', teste: { per: 'sobrevivencia', cd: 14, quem: 'melhor' }, ok: 'pedra', falha: 'lagoa_cerco' }
      ]
    },
    lagoa_cerco: {
      txt: 'A lama cede. Uma perna afunda até a coxa, e mãos frias agarram o tornozelo por baixo da água. Os Cansados fecham o círculo, sem pressa, porque pressa não existe ali.',
      op: [
        { t: 'Lutar com a lama pela cintura', luta: { inim: [['a_cansado', 4]], ok: 'pedra', fuga: 'fora' } },
        { t: 'Soltar a bota presa e recuar para a névoa', fx: [{ dano: '1d8', t: 'cont', em: 'aleatorio' }], ir: 'fora' }
      ]
    },
    pedra: {
      txt: [
        'A pedra maior fica numa ilha de lama seca. Em volta dela, no chão, coisas que os Sentados trouxeram e largaram: anéis de noivado, cartas que ninguém abriu, um sapatinho de bebê, um lenço de criança sem cor nenhuma.',
        'Sentado na pedra, abraçando os joelhos, está um menino. Oito anos, talvez. Descalço, de cabelo cor de cinza velha, chorando sem barulho. Ele levanta a cabeça e olha para {voces} como quem reconhece velhos conhecidos.'
      ],
      fx: [{ flag: 'a_des_covil' }, { missao: 'a_desalento', etapa: 3 }],
      op: [
        { t: 'Chegar perto do menino', cena: 'a_des_menino' },
        { t: 'Recuar e voltar outro dia, mais descansados', fim: true }
      ]
    },
    fora: {
      txt: 'A névoa cospe {voces} de volta nos juncos mortos. As cores voltam devagar, primeiro o sangue, depois o resto. O choro continua lá atrás. Ele não tem pressa nenhuma.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Sentar um pouco nos juncos antes de ir, só um pouco', fx: [{ descanso: 'curto' }], fim: true }
      ]
    }
  }
});

C.cena('a_des_menino', {
  t: 'O Menino Cinzento',
  nos: {
    ini: {
      txt: [
        'De perto, o menino é cinza por inteiro: a pele, as unhas, os cílios molhados. As lágrimas caem e não fazem barulho na pedra. Ele não é magro nem gordo, nem bonito nem feio. É o tipo de criança que ninguém lembra de ter visto.',
        '— Vocês vieram me levar? — A voz é pequena e muito cansada. — Todo mundo vem me levar. Depois senta.'
      ],
      op: [
        { t: 'Perguntar quem ele é', ir: 'quem' },
        { t: 'Sentar ao lado dele, em silêncio', teste: { sv: 'sab', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '2d10', t: 'psi' }], ok: 'sentar_ok', falha: 'sentar_mal' },
        { t: 'Erguer as armas', luta: { inim: [['asp_desalento', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'O Menino Cinzento' } },
        { t: 'Recuar devagar, sem dar as costas', fim: true }
      ]
    },
    quem: {
      txt: [
        '— Eu sou o que chega quando a pessoa para de querer. — Ele limpa o nariz no braço. — Eu não mato ninguém. Nunca matei. Eu só sento junto. A pessoa para de querer comer, depois de querer levantar, depois de querer respirar. O coração é o último a parar. Às vezes demora anos.',
        '— Não fui eu que fiz o chá. Não fui eu que comprou as casas. A viúva que não pode chorar porque tem mortalha para lavar, o patrão que dá chá para ninguém pedir nada, o coveiro que cobra para fingir que busca... eles me usam como vocês usam um rio. Para levar embora o que não querem carregar.',
        'Ele olha para o grupo com uma pena enorme. — Tenho irmãos, sabiam? Uma que tece devagar. Um que come. Um que sorri muito. Eles têm pressa. Eu não. Eu espero vocês virem. Vocês sempre vêm.'
      ],
      op: [
        { t: 'Perguntar o que ele quer', ir: 'quer' },
        { t: 'Atacar enquanto ele fala', luta: { inim: [['asp_desalento', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'O Menino Cinzento' } },
        { t: 'Sentar ao lado dele, em silêncio', teste: { sv: 'sab', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '2d10', t: 'psi' }], ok: 'sentar_ok', falha: 'sentar_mal' }
      ]
    },
    quer: {
      txt: '— O que todo mundo quer. Não ficar sozinho. — Ele bate de leve na pedra, ao lado dele. — Fiquem. Não dói. É a única coisa no mundo que não dói.',
      op: [
        { t: 'Recusar e erguer as armas', luta: { inim: [['asp_desalento', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'O Menino Cinzento' } },
        { t: 'Sentar ao lado dele, mas sem parar de querer', teste: { sv: 'sab', cd: 15, quem: 'todos' }, falhaFx: [{ dano: '2d10', t: 'psi' }], ok: 'sentar_ok', falha: 'sentar_mal' },
        { t: 'Dizer que voltam outro dia e ir embora', fim: true }
      ]
    },
    sentar_ok: {
      txt: [
        'O grupo senta na lama em volta da pedra. A tristeza vem, enorme, de todos os mortos de todos que estão ali. E {voces} chora{m}. Chora{m} de verdade, feio, alto. E continua{m} querendo: querendo voltar, querendo comer, querendo que alguém espere em casa.',
        'O menino para de chorar, espantado. — Vocês choram e continuam querendo? — Ele fica menor. Mais fino. Como se tivesse acabado de descobrir que não é tão grande quanto achava. — Então eu perdi. Decidam.'
      ],
      op: [
        { t: 'Dizer a ele que agora acabou', ir: 'escolha' },
        { t: 'Enxugar o rosto e levantar primeiro', ir: 'escolha' }
      ]
    },
    sentar_mal: {
      txt: 'Quem falhou sente a pedra ficar confortável, o corpo ficar pesado, a vontade ir embora como sangue de uma ferida aberta. O menino encosta a cabeça no ombro de alguém do grupo, carinhoso. Os outros precisam escolher entre lutar agora ou arrastar quem sentou.',
      op: [
        { t: 'Lutar para levantar os que sentaram', luta: { inim: [['asp_desalento', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'O Menino Cinzento' } },
        { t: 'Arrastar os que sentaram para fora do brejo', fx: [{ dias: 1 }], ir: 'foge' }
      ]
    },
    derrota: {
      txt: [
        'Vocês acordam sentados em pedras, de frente para a lagoa sem reflexo. Não sabem há quanto tempo. As unhas cresceram. Alguém do Charco, com arpão e corda, puxa {voces} um por um pela lama, xingando, sem parar de falar, como os halflings fazem quando estão com medo.',
        'O choro continua lá atrás, baixinho, paciente.'
      ],
      fx: [{ dias: 4 }, { cond: 'amedrontado', em: 'todos' }, { viajar: 'charco_juncos' }],
      op: [
        { t: 'Agradecer ao halfling do arpão', fim: true },
        { t: 'Ficar um tempo olhando para nada antes de levantar', fx: [{ dias: 1 }], fim: true }
      ]
    },
    foge: {
      txt: 'A névoa fecha atrás do grupo como uma porta. As cores voltam aos poucos. Ninguém fala no caminho dos juncos, e ninguém precisa dizer o que todos pensaram lá dentro, por um segundo: que seria tão fácil sentar.',
      op: [
        { t: 'Voltar quando estiverem prontos', fim: true },
        { t: 'Contar piadas ruins até chegar ao Charco', fim: true }
      ]
    },
    vence: {
      txt: [
        'O menino cai da pedra e não sangra. Fica deitado na lama, de lado, pequeno. O choro acabou. Isso é pior: o silêncio que fica no lugar parece maior que o brejo inteiro.',
        '— Agora vocês decidem — diz ele, olhando para o céu sem cor. — É sempre assim, não é? Alguém sempre decide pelos outros.'
      ],
      op: [
        { t: 'Decidir', ir: 'escolha' },
        { t: 'Perguntar a ele se dói', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Em volta, os Sentados não se mexeram. A névoa espera. O menino espera também, como sempre esperou.',
      extra: [{ se: { flag: 'a_des_joca' }, txt: 'Lá atrás, na trilha dos juncos, Joca deve estar chegando em casa.' }],
      op: [
        { t: 'Destruir o menino da névoa', ir: 'destroi' },
        { t: 'Um de vocês acolhe o que ele é', fx: [{ aspecto: 'desalento', v: 'acolhido', em: 'escolher' }], ir: 'acolhe' },
        { t: 'Ouvir o acordo que ele propõe', ir: 'acordo' },
        { t: 'Perguntar o que acontece no mundo se ele deixar de existir', ir: 'pergunta' }
      ]
    },
    pergunta: {
      txt: [
        '— Ninguém mais vai parar. — Ele diz isso sem ameaça, como quem descreve o tempo. — Nem quem deveria. A mãe que perdeu o filho vai continuar procurando até gastar os pés. O doente que não tem cura vai implorar por mais um dia, todos os dias, para sempre. Ninguém vai conseguir largar nada.',
        '— Eu sou a última porta de quem não aguenta mais. Pensem nisso antes de fechar.'
      ],
      op: [
        { t: 'Pensar nisso', ir: 'escolha' },
        { t: 'Dizer que a porta foi usada pelas pessoas erradas', ir: 'escolha' }
      ]
    },
    acordo: {
      txt: [
        '— Me deixem aqui. Eu não saio do brejo. Meu choro não vai mais chegar às vilas, e ninguém vai ouvir o menino da névoa de noite. O musgo vai murchar fora daqui. O chá vai virar água suja.',
        '— Mas quem já sentou é meu. Todos eles. Ficam comigo nas pedras até o coração parar. — Ele olha para o grupo. — E um de vocês fica uma noite aqui, sentado, me fazendo companhia. Só uma noite. É pouco, para quem me deu tão pouco.'
      ],
      extra: [{ se: { flag: 'a_des_joca' }, txt: '— O rapaz que vocês mandaram embora eu deixo ir. Foi bonito de ver.' }],
      op: [
        { t: 'Aceitar o acordo: um de vocês fica a noite', fx: [{ dom: 'a_marca_desalento', em: 'escolher' }], ir: 'poupa' },
        { t: 'Recusar e voltar à decisão', ir: 'escolha' }
      ]
    },
    destroi: {
      txt: [
        'O menino fecha os olhos sozinho, antes que alguém precise fechar. — Ninguém vai poder parar — sussurra. E vira névoa, e a névoa vira nada.',
        'As cores voltam ao brejo de uma vez, feias e vivas: a lama marrom, os juncos podres, o céu azul-sujo. Os Sentados se levantam todos ao mesmo tempo, tremendo, e querem tudo ao mesmo tempo: água, comida, os mortos de volta, as casas que assinaram. Um velho morde o próprio braço de fome. Uma moça grita o nome de alguém até a voz rachar, e não para. Eles não conseguem parar.',
        'Na pedra vazia ficou o lenço sem cor.'
      ],
      fx: [{ aspecto: 'desalento', v: 'destruido' }, { missao: 'a_desalento', fim: 'concluida' }, { xp: 600 }, { item: 'a_lenco_cinza' }],
      op: [
        { t: 'Guiar os Sentados de volta a Vau-das-Lápides', fx: [{ rep: 'povo', v: 2 }, { dias: 1 }], fim: true },
        { t: 'Deixar que eles achem o caminho sozinhos', fim: true },
        { t: 'Ficar um tempo olhando as cores voltarem', fim: true }
      ]
    },
    acolhe: {
      txt: [
        'O menino segura a mão de {ator}. A mão dele é fria e leve, como cinza. Ele sobe pelo braço como quem entra numa casa conhecida, e some no peito de {ator} sem deixar marca na pele.',
        '{ator} sente o medo ir embora. Todo ele. O medo da morte, da dor, de perder os outros. E sente, no lugar, um quarto vazio onde antes ficava alguma coisa. Não sabe ainda o quê.',
        'Os Sentados se levantam, confusos, como quem acorda num lugar estranho. Na pedra ficou o lenço sem cor.'
      ],
      fx: [{ missao: 'a_desalento', fim: 'concluida' }, { xp: 600 }, { item: 'a_lenco_cinza' }],
      op: [
        { t: 'Perguntar a {ator} como se sente', fim: true },
        { t: 'Levar os Sentados para casa', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Sair do brejo sem falar no assunto', fim: true }
      ]
    },
    poupa: {
      txt: [
        'O menino volta para a pedra e abraça os joelhos. {ator} senta ao lado dele, e o resto do grupo espera na borda dos juncos mortos, ouvindo o choro baixinho a noite inteira.',
        'De manhã, {ator} sai da névoa andando devagar, com cara de quem esqueceu alguma coisa no caminho e não lembra o quê. Atrás, nas pedras, os Sentados continuam sentados. Vão continuar até o fim.'
      ],
      fx: [{ aspecto: 'desalento', v: 'poupado' }, { missao: 'a_desalento', fim: 'concluida' }, { xp: 600 }, { item: 'a_lenco_cinza' }, { dias: 1 }],
      op: [
        { t: 'Abraçar {ator} sem dizer nada', fim: true },
        { t: 'Ir embora sem olhar para as pedras', fim: true },
        { t: 'Voltar à borda e dizer adeus aos Sentados', fx: [{ trevas: -1, em: 'lider' }], fim: true }
      ]
    }
  }
});

C.cena('a_des_eco', {
  t: 'O Vau, Depois do Brejo',
  nos: {
    ini: {
      txt: 'Vau-das-Lápides parece a mesma: grades nas janelas, o poste de ferro na praça, o cheiro de terra revolvida. Mas alguma coisa mudou no jeito como a vila respira.',
      fx: [{ flag: 'a_des_eco' }],
      extra: [
        { se: { aspecto: 'desalento', v: 'destruido' }, txt: 'A vila está barulhenta demais. Na porta do Caixão Sorridente, uma mulher bate a cabeça contra o batente, devagar, sem parar: o marido morreu de febre há dois meses, e ela não consegue desistir de procurar por ele. Na casa do lado, um moribundo pede mais um dia aos gritos desde ontem. Ninguém em Brumafunda consegue largar nada. Nem a dor.' },
        { se: { aspecto: 'desalento', v: 'acolhido' }, txt: 'A névoa ficou rala. Os cães se deitam quando o grupo passa, e as crianças param de brincar e olham. Uma velha atravessa a rua para tocar a manga de quem carrega o menino, e diz que perto dessa pessoa o luto pesa menos. Diz isso com medo.' },
        { se: { aspecto: 'desalento', v: 'poupado' }, txt: 'O choro não chega mais à vila. Na rua dos coveiros, as casas dos Sentados estão fechadas, e as famílias acendem velas viradas para o sul, no parapeito das janelas. Ninguém entra no brejo. Ninguém sai.' },
        { se: { flag: 'a_des_bento_morto' }, txt: 'O poste de ferro da praça tem uma mancha escura que a chuva não lava. Bento Lousa foi enterrado de bruços, com pregos nos tornozelos, como manda o costume.' },
        { se: { flag: 'a_des_bento_vivo' }, txt: 'Bento Lousa varre a capela por ordem do padre, com o nariz torto e sem o cavalo. Não olha ninguém nos olhos.' }
      ],
      op: [
        { t: 'Bater na porta de Dona Inês Murta', ir: 'ines' },
        { t: 'Ajudar a mulher que não consegue parar de procurar o marido', se: { aspecto: 'desalento', v: 'destruido' }, ir: 'procura' },
        { t: 'Deixar que os enlutados se aproximem de quem carrega o menino', se: { aspecto: 'desalento', v: 'acolhido' }, ir: 'luto' },
        { t: 'Acender uma vela com as famílias dos Sentados', se: { aspecto: 'desalento', v: 'poupado' }, ir: 'velas' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    ines: {
      txt: 'Dona Inês abre a porta com as mãos molhadas de mortalha.',
      extra: [
        { se: { flag: 'a_des_joca' }, txt: 'Atrás dela, Joca está sentado à mesa comendo sopa, com a colher tremendo. Ele come pouco e devagar, mas come. Quando vê o grupo, levanta e não sabe o que fazer com as mãos. Dona Inês não diz obrigada. Ela segura o rosto de {lider} com as duas mãos molhadas por um instante, e volta para dentro.' },
        { se: [{ semFlag: 'a_des_joca' }, { aspecto: 'desalento', v: 'poupado' }], txt: '— Ele ficou lá, não foi? — Ela não espera resposta. — Eu sei. A vela já está acesa. — E fecha a porta devagar, com cuidado, como quem fecha a tampa de um caixão.' },
        { se: [{ semFlag: 'a_des_joca' }, { nao: { aspecto: 'desalento', v: 'poupado' } }], txt: 'Joca voltou com os outros Sentados, magro e de olhos vermelhos. Está no quarto. Não sai da janela. Chama a noiva morta todas as noites, sem parar, e não consegue parar. — Ele quer demais agora — diz Dona Inês. — Antes não queria nada. Eu não sei o que é pior.' },
        { se: { flag: 'a_des_escrituras' }, txt: 'Na parede, pregada com cuidado, está a escritura da casa vizinha, que voltou para a família dona.' }
      ],
      op: [
        { t: 'Deixar algumas moedas na mesa antes de sair', fx: [{ ouro: -3 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Prometer passar de novo quando estiverem perto', fim: true },
        { t: 'Sair sem dizer nada', fim: true }
      ]
    },
    procura: {
      txt: [
        'A mulher se chama Celina. Ela não chora: procura. Já cavou a cova do marido duas vezes para ver se ele ainda estava lá. Já foi a pé até o Charco atrás de um homem parecido. Ela sabe que ele morreu. Ela não consegue parar de procurar. Os pés estão em carne viva.',
        '— Antes eu ia sentar na névoa e acabava — diz ela, com uma calma terrível. — Agora não tem mais névoa. Só tem isso.'
      ],
      op: [
        { t: 'Enfaixar os pés dela e sentar com ela até a noite', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Levá-la à Abadia, onde as irmãs ajudam os que não aguentam', fim: true },
        { t: 'Dizer que vai passar, mesmo sabendo que não vai', fim: true }
      ]
    },
    luto: {
      txt: [
        'Eles vêm em fila: uma viúva, um pai, um menino que perdeu o irmão para a febre. Cada um encosta a mão no braço de quem carrega o menino da névoa, e cada um sai mais leve. A dor deles não some. Muda de casa.',
        'Ao fim da fila, quem carrega o menino tem as mãos frias e uma vontade enorme de sentar.'
      ],
      op: [
        { t: 'Aguentar até o último da fila', fx: [{ rep: 'povo', v: 2 }, { trevas: 1, em: 'escolher' }], fim: true },
        { t: 'Mandar o resto da fila para casa', fim: true }
      ]
    },
    velas: {
      txt: 'As famílias dos Sentados não perguntam o que o grupo fez no brejo. Elas sabem pelo silêncio. Uma menina oferece uma vela já acesa e mostra onde pôr: no parapeito, virada para o sul, para que quem está na pedra saiba para onde não precisa mais voltar.',
      op: [
        { t: 'Pôr a vela no parapeito', fx: [{ trevas: -1, em: 'lider' }], fim: true },
        { t: 'Contar às famílias o que foi combinado com o menino', fx: [{ rep: 'povo', v: -1 }], fim: true },
        { t: 'Recusar a vela e ir embora', fim: true }
      ]
    }
  }
});

C.cena('a_des_eco2', {
  t: 'A Pesqueira, Depois',
  nos: {
    ini: {
      txt: 'No Charco dos Juncos, as palafitas rangem como sempre e o cheiro de enguia salgada chega antes da aldeia. A pesqueira de Seu Dâmaso continua na ponta do charco.',
      fx: [{ flag: 'a_des_eco2' }],
      extra: [
        { se: { aspecto: 'desalento', v: 'destruido' }, txt: 'Os trabalhadores fizeram greve. Querem salário, querem o ano perdido, querem a cabeça de Seu Dâmaso numa estaca, e não aceitam menos. Uma briga de faca terminou com um halfling sem orelha. Ninguém desiste de briga nenhuma. Pipa diz que o pai canta outra vez, alto, a noite inteira, e não consegue parar de beber.' },
        { se: { aspecto: 'desalento', v: 'acolhido' }, txt: 'O musgo que ainda sobrava virou pó cinzento, sem efeito, e Seu Dâmaso perdeu o segredo. Os halflings voltaram a cantar, desafinados, e cantam mais alto quando quem carrega o menino passa, como se o barulho espantasse alguma coisa.' },
        { se: { aspecto: 'desalento', v: 'poupado' }, txt: 'Longe do brejo, o musgo murchou e o chá virou água suja. Seu Dâmaso bebe o próprio chá agora, de manhã à noite, tentando sentir aquela paz outra vez. Não sente. A pesqueira trabalha devagar, com raiva, e ninguém sabe se isso é melhor.' },
        { se: { flag: 'a_des_suborno' }, txt: 'Pipa vê o grupo do outro lado da rua e não acena.' }
      ],
      op: [
        { t: 'Procurar Pipa', ir: 'pipa' },
        { t: 'Passar na pesqueira para ver Seu Dâmaso', ir: 'damaso' },
        { t: 'Seguir viagem sem parar', fim: true }
      ]
    },
    pipa: {
      txt: 'Pipa está maior, ou parece. Ela diz que o pai acorda cedo para brigar com o patrão e chega tarde rindo de coisa nenhuma, e que a mãe chora às vezes, e que tudo isso é melhor. Ou pior. Ela ainda não decidiu.',
      extra: [{ se: { flag: 'a_des_pipa' }, txt: '— Você prometeu que ele ia rir — diz ela. — Ele ri. Só não sei se era isso que eu queria.' }],
      op: [
        { t: 'Dizer a Pipa que as duas coisas podem ser verdade', fim: true },
        { t: 'Dar a ela uma moeda de prata para guardar', fx: [{ ouro: -0.1 }], fim: true }
      ]
    },
    damaso: {
      txt: 'Seu Dâmaso não ri mais. Está mais magro, de olheiras fundas, sentado no escritório entre barris vazios. — Eu dava paz — diz ele. — Vocês deram o quê? — Não espera resposta. Ninguém espera resposta para essa pergunta no Charco.',
      op: [
        { t: 'Responder que deram escolha', fim: true },
        { t: 'Virar as costas e sair', fim: true }
      ]
    }
  }
});

/* ======================================================================
   PESTE — Mãe Sepulcra (Vale Pútrido)
   ====================================================================== */
C.pnj('a_lauro', { n: 'Doutor Lauro Sabim', desc: 'Médico de Ferro no Lazareto. Vende o bolo da Madrinha a cinquenta moedas e dorme bem.' });
C.pnj('a_calixto', { n: 'Tenente Calixto Mor', desc: 'Carimba os atestados de saúde do Lazareto. Escolhe para onde a febre vai.' });
C.pnj('a_matias', { n: 'Matias Canela', desc: 'Carpinteiro de Pedra-Rasa. Comeu o bolo e quer voltar para os três filhos.' });
C.pnj('a_eloi', { n: 'Elói', desc: 'Carregador condenado que caiu nas Fossas. A Madrinha cuidou dele, e agora ele entrega bolos.' });

C.monstro('a_afilhado', { n: 'Afilhado da Madrinha', tipo: 'morto-vivo', nd: '1', ca: 11, pv: 28, m: [2, 0, 2, -2, 0, -1], imu: ['ven'], cimu: ['envenenado', 'amedrontado'],
  ac: [{ n: 'Abraço Febril', a: 4, d: '1d8+2', t: 'cont', c: ['envenenado', 2, 'con', 12] }], ouro: '1d10',
  desc: 'Doentes que foram morar no solar. Apodrecem devagar, de avental, e sorriem com a boca preta.' });

C.item('a_luvas_renda', { n: 'Luvas de Renda da Madrinha', k: 'acessorio', res: ['ven'], vantPer: ['medicina'], magico: 1, $: 650,
  desc: 'Resistência a veneno e vantagem em Medicina. Finas, brancas, sempre mornas, como se alguém tivesse acabado de tirá-las.' });

C.efeito('a_marca_peste', { n: 'Beijo da Madrinha', d: 'Uma febre pequena dorme debaixo da sua pele. Mãe Sepulcra sabe onde você está.' });

C.missao('a_peste', {
  n: 'A Madrinha do Solar', tipo: 'aspecto', reg: 'vale_putrido', nv: 5, grupo: 'qualquer',
  desc: 'No Lazareto, vende-se um bolo que cura a febre-negra em três dias. Quem come recebe o atestado e sai pelo portão, e a febre vai junto.',
  etapas: [
    'Descobrir de onde vem o bolo que cura no Lazareto.',
    'Seguir os entregadores do bolo pelas Fossas.',
    'Entrar no Solar de Sepulcra.',
    'Decidir o que fazer com a Madrinha.'
  ]
});

C.rumor({ reg: 'vale_putrido', txt: 'No Lazareto vendem um bolo que cura a febre-negra em três dias. Cinquenta moedas. Quem come ganha o atestado e passa pelo portão. Dizem que quem faz é uma senhora que mora num solar, a Madrinha.', missao: 'a_peste', se: { aspecto: 'peste', v: 'vivo' } });
C.rumor({ reg: ['vale_putrido', 'brumafunda'], txt: 'Em Pedra-Rasa, além das estacas, a febre-negra apareceu de repente na semana passada. Pedra-Rasa não pagou o imposto do Juramento no outono. Coincidência, dizem os soldados, rindo.', se: { aspecto: 'peste', v: 'vivo' } });
C.rumor({ reg: 'vale_putrido', txt: 'Ninguém morre mais de febre-negra no Vale Pútrido. Os doentes apodrecem acordados, e o Lazareto agora cobra taxa de guarda de quem não morre e não pode sair.', se: { aspecto: 'peste', v: 'destruido' } });
C.rumor({ reg: 'vale_putrido', txt: 'Os ratos do Lazareto andam em fila atrás de uma pessoa só, dizem. Onde ela passa de manhã, a febre baixa. Onde ela dorme de noite, a febre acorda.', se: { aspecto: 'peste', v: 'acolhido' } });
C.rumor({ reg: 'vale_putrido', txt: 'O Lazareto parou de queimar os mortos de febre. Agora enterra inteiros, num campo perto de um solar de cortinas de renda. As covas são rasas e as rosas crescem depressa.', se: { aspecto: 'peste', v: 'poupado' } });

C.acao('lazareto', { t: 'Ver o que vendem na barraca de renda perto do portão', cena: 'a_pes_lazareto', missao: 'a_peste', se: [{ semFlag: 'a_pes_laz' }, { aspecto: 'peste', v: 'vivo' }], ico: 'olho' });
C.acao('fossas', { t: 'Seguir o rastro de cal e mel pelas valas', cena: 'a_pes_fossas', missao: 'a_peste', se: [{ missao: 'a_peste' }, { semFlag: 'a_pes_fossas' }, { aspecto: 'peste', v: 'vivo' }], ico: 'olho' });
C.acao('casa_sepulcra', { t: 'Entrar no solar de cortinas de renda', cena: 'a_pes_solar', missao: 'a_peste', se: [{ semFlag: 'a_pes_covil' }, { aspecto: 'peste', v: 'vivo' }], ico: 'porta' });
C.acao('casa_sepulcra', { t: 'Voltar à sala de chá da Madrinha', cena: 'a_pes_madrinha', missao: 'a_peste', se: [{ flag: 'a_pes_covil' }, { aspecto: 'peste', v: 'vivo' }], ico: 'luta' });
C.chegada('lazareto', { cena: 'a_pes_eco', se: [{ aspecto: 'peste' }, { semFlag: 'a_pes_eco' }], uma: true });

const A_LUTA_PESTE = { inim: [['asp_peste', 1]], ok: 'vence', fuga: 'foge', derrota: 'derrota', titulo: 'Mãe Sepulcra' };

C.cena('a_pes_lazareto', {
  t: 'O Bolo da Madrinha',
  nos: {
    ini: {
      txt: [
        'O portão do Lazareto da Ponte Negra tem duas filas. Na da direita, os que querem entrar: famílias carregando doentes em padiolas, em carrinhos de mão, nas costas. Na da esquerda, os que querem sair, cada um com um papel na mão. O papel é o atestado de saúde. O Tenente Calixto Mor carimba um por um, sem pressa, recebendo de cada um uma bolsinha.',
        'Entre as duas filas há uma barraca coberta de renda branca, a única coisa limpa num raio de léguas. Vende bolinhos de mel e canela embrulhados em papel rendado, a cinquenta moedas cada. O cheiro é de cozinha de avó, e no meio do fedor do vale isso dá vontade de chorar.',
        'Atrás da barraca, um homem magro de avental de médico conta moedas. — Bolo da Madrinha — anuncia, sem entusiasmo. — Três dias e a febre vai embora. Garantido.'
      ],
      fx: [{ missao: 'a_peste', etapa: 0 }],
      op: [
        { t: 'Falar com o carpinteiro que espera na fila de saída', fx: [{ flag: 'a_pes_l1' }], ir: 'matias' },
        { t: 'Perguntar ao médico quem é a Madrinha', ir: 'lauro' },
        { t: 'Examinar de perto os que comeram o bolo', fx: [{ flag: 'a_pes_l2' }], teste: { per: 'medicina', cd: 14 }, ok: 'febre', falha: 'febre_mal' }
      ]
    },
    hub: {
      txt: 'O sino da capela marca a troca da guarda. A fila de saída anda um passo. A de entrada não anda.',
      op: [
        { t: 'Falar com o carpinteiro da fila de saída', se: { semFlag: 'a_pes_l1' }, fx: [{ flag: 'a_pes_l1' }], ir: 'matias' },
        { t: 'Examinar um dos curados', se: { semFlag: 'a_pes_l2' }, fx: [{ flag: 'a_pes_l2' }], teste: { per: 'medicina', cd: 14 }, ok: 'febre', falha: 'febre_mal' },
        { t: 'Comprar um bolo e abrir o recheio', se: [{ ouro: 50 }, { semFlag: 'a_pes_l3' }], fx: [{ ouro: -50 }, { flag: 'a_pes_l3' }], teste: { per: 'natureza', cd: 13 }, ok: 'bolo', falha: 'bolo_mal' },
        { t: 'Ir às Fossas atrás de quem faz os bolos', se: { ou: [{ flag: 'a_pes_bolo' }, { flag: 'a_pes_lista' }] }, fx: [{ flag: 'a_pes_laz' }, { missao: 'a_peste', etapa: 1 }], fim: true },
        { t: 'Apertar o médico', ir: 'lauro' },
        { t: 'Esperar a madrugada e ver quem traz os bolos', ir: 'madrugada' },
        { t: 'Ir embora do Lazareto', fim: true }
      ]
    },
    matias: {
      txt: [
        'Matias Canela é carpinteiro de Pedra-Rasa, uma aldeia fora das estacas, dois dias a oeste. Entrou no Lazareto há um mês carregando a mulher, que morreu na primeira semana. Pegou a febre cuidando dela. Comeu o bolo há dois dias, com o dinheiro da venda das ferramentas.',
        '— Amanhã eu saio. — Mostra as mãos, limpas, sem as manchas pretas. — Tenho três filhos em Pedra-Rasa com a minha cunhada. A mais nova nem sabe que a mãe morreu.'
      ],
      extra: [{ se: { flag: 'a_pes_febre' }, txt: 'Debaixo das unhas dele, finas como fio de cabelo, estão as linhas pretas que {voces} já sabe{m} reconhecer.' }],
      op: [
        { t: 'Contar a ele o que a febre faz com quem come o bolo', se: { flag: 'a_pes_febre' }, ir: 'verdade' },
        { t: 'Desejar boa viagem', fx: [{ flag: 'a_pes_matias_foi' }], ir: 'hub' },
        { t: 'Pedir que ele espere mais uns dias antes de sair', ir: 'espera' }
      ]
    },
    espera: {
      txt: '— Esperar o quê? O tenente só carimba quem comeu bolo nesta semana. Semana que vem o papel não vale nada. — Ele olha para {voces} com desconfiança. — Vocês sabem alguma coisa que eu não sei?',
      op: [
        { t: 'Contar o que sabem da febre', se: { flag: 'a_pes_febre' }, ir: 'verdade' },
        { t: 'Dizer que é só um pressentimento', fx: [{ flag: 'a_pes_matias_foi' }], ir: 'hub' },
        { t: 'Prometer voltar antes de ele sair', ir: 'hub' }
      ]
    },
    verdade: {
      txt: [
        'Matias escuta até o fim. Depois olha para as próprias mãos por muito tempo.',
        '— Se eu fico, a febre acorda e eu morro aqui, sem ver os meus filhos. Se eu vou, levo a febre para eles. — Ele ri, um riso horrível, de dente quebrado. — E o tenente sabe. Claro que sabe. Pedra-Rasa não pagou o imposto do outono.'
      ],
      op: [
        { t: 'Convencê-lo a ficar e mandar notícias por carta', teste: { per: 'persuasao', cd: 14 }, ok: 'fica', falha: 'vai' },
        { t: 'Deixar que ele decida sozinho', ir: 'vai' },
        { t: 'Quebrar a perna dele para que não ande até Pedra-Rasa', fx: [{ trevas: 1, em: 'escolher' }, { flag: 'a_pes_matias_ficou' }, { rep: 'povo', v: -1 }], ir: 'perna' }
      ]
    },
    fica: {
      txt: 'Matias rasga o atestado em quatro e joga os pedaços na lama. — Escrevam para a minha cunhada. Digam que eu morri de febre, que foi rápido, que eu falei deles no fim. — Ele senta no chão, no meio da fila, e ninguém tropeça nele, porque ninguém tem pressa de entrar.',
      fx: [{ flag: 'a_pes_matias_ficou' }],
      op: [
        { t: 'Prometer escrever a carta', fx: [{ rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Dar a ele uma ração', se: { item: 'racao' }, fx: [{ tira: 'racao' }], ir: 'hub' },
        { t: 'Sentar um pouco ao lado dele, calado', ir: 'hub' }
      ]
    },
    vai: {
      txt: 'Matias dobra o papel com cuidado e o guarda dentro da camisa, contra o peito. — Eu vou ver os meus filhos. O resto é com os deuses, se ainda sobrou algum. — Ele volta para a fila de saída e não olha mais para {voces}.',
      fx: [{ flag: 'a_pes_matias_foi' }],
      op: [
        { t: 'Deixá-lo ir', ir: 'hub' },
        { t: 'Pagar um mensageiro para avisar Pedra-Rasa antes dele', fx: [{ ouro: -5 }, { flag: 'a_pes_aviso' }], ir: 'hub' }
      ]
    },
    perna: {
      txt: [
        'O osso da canela faz um estalo seco, de galho verde, e a ponta rasga a calça por dentro. Matias grita até perder a voz. A fila olha e ninguém se mexe. O tenente, lá do portão, só dá de ombros e chama o próximo.',
        'Matias vai ficar. Vai morrer aqui, deitado, xingando o nome de quem fez isso. Os filhos dele, talvez não.'
      ],
      op: [
        { t: 'Carregá-lo até a enfermaria', ir: 'hub' },
        { t: 'Ir embora sem olhar para trás', ir: 'hub' }
      ]
    },
    febre: {
      txt: [
        'Os curados parecem curados: corados, de pé, comendo. Mas debaixo das unhas há linhas pretas finas como fio de cabelo. Os gânglios do pescoço estão duros como pedra, sem dor. O hálito é doce demais, como bolo.',
        'A febre não foi embora. Está dormindo. Vai dormir por semanas, o bastante para a pessoa passar pelo portão e chegar em casa. Depois acorda. Nos outros.'
      ],
      fx: [{ flag: 'a_pes_febre' }],
      op: [
        { t: 'Lavar as mãos três vezes no balde do portão', ir: 'hub' },
        { t: 'Olhar a fila de saída com outros olhos', ir: 'hub' }
      ]
    },
    febre_mal: {
      txt: 'Os curados estão corados, de pé, comendo. Um deles mostra as mãos limpas, orgulhoso. Se há alguma coisa errada, {voces} não vê{m}.',
      op: [
        { t: 'Desconfiar mesmo assim', ir: 'hub' },
        { t: 'Desejar boa sorte ao curado', ir: 'hub' }
      ]
    },
    bolo: {
      txt: [
        'O bolo é morno, embora tenha sido feito há dias. Farinha, mel, canela e uma areia branca que range nos dentes: cal das Fossas. No meio do miolo, enrolado como cabelo, um fio preto que se mexe devagar quando a luz bate.',
        'O papel rendado tem um desenho em relevo, uma casa de janelas altas com cortinas, e uma frase bordada: "Com carinho, da Madrinha". Nas dobras, farelo de cal e lama.'
      ],
      fx: [{ flag: 'a_pes_bolo' }, { descobre: 'fossas' }],
      op: [
        { t: 'Jogar o bolo no fogo da guarita', ir: 'hub' },
        { t: 'Guardar o papel rendado como prova', ir: 'hub' }
      ]
    },
    bolo_mal: {
      txt: 'É um bolo. Bom, até. Mel, canela, um gosto de giz no fundo. O médico olha {voces} comendo e não diz nada.',
      op: [
        { t: 'Cuspir o último pedaço', ir: 'hub' },
        { t: 'Lamber os dedos, porque faz tempo que não comem nada doce', ir: 'hub' }
      ]
    },
    lauro: {
      txt: [
        'Doutor Lauro Sabim tem a voz de quem já discutiu tudo isso com a própria consciência e ganhou. — Eu vendo esperança a cinquenta moedas. O atestado eu não vendo, quem vende é o tenente. Se quiserem reclamar do preço, reclamem com o Império.',
        'Ele não pergunta quem são {voces}. Ninguém no Lazareto pergunta nada a ninguém.'
      ],
      op: [
        { t: 'Ameaçar contar à fila o que ele vende', teste: { per: 'intimidacao', cd: 14 }, ok: 'lauro_ok', falha: 'lauro_mal' },
        { t: 'Perguntar, olhando nos olhos dele, se ele dorme à noite', teste: { per: 'persuasao', cd: 15 }, ok: 'lauro_ok', falha: 'lauro_mal' },
        { t: 'Pagar pela conversa', se: { ouro: 20 }, fx: [{ ouro: -20 }], ir: 'lauro_ok' },
        { t: 'Deixar o médico contar moedas em paz', ir: 'hub' }
      ]
    },
    lauro_ok: {
      txt: [
        '— Os bolos chegam de madrugada pelas Fossas — diz ele, baixo. — Gente de avental, branca de cal, com cestos. Eu pago a Madrinha com moedas e com nomes. Ela gosta de saber quem está doente.',
        '— E o tenente me passa listas. Aldeias que não pagaram o imposto do Juramento. Para gente dessas aldeias eu vendo o bolo mais barato. "Uma febre bem endereçada cobra imposto melhor que soldado." Foi o que ele disse. Eu só anotei.'
      ],
      fx: [{ flag: 'a_pes_lista' }, { descobre: 'fossas' }],
      op: [
        { t: 'Rasgar a renda da barraca na frente de todos', fx: [{ rep: 'ferro', v: -1 }, { rep: 'povo', v: 1 }], ir: 'hub' },
        { t: 'Ir embora com o que ouviu', ir: 'hub' },
        { t: 'Avisar que ele vai responder por isso um dia', ir: 'hub' }
      ]
    },
    lauro_mal: {
      txt: 'O médico assobia e dois soldados de Ferro, de pano no rosto, empurram {voces} para longe da barraca com o cabo das lanças. — Sem bolo, sem conversa — diz um deles.',
      op: [
        { t: 'Recuar sem discutir', ir: 'hub' },
        { t: 'Empurrar de volta', fx: [{ rep: 'ferro', v: -1 }], ir: 'hub' }
      ]
    },
    madrugada: {
      txt: [
        'Às três da manhã, quando até os doentes dormem, um buraco se abre na cerca de estacas do lado das Fossas. Vultos brancos de cal passam um por um, carregando cestos cobertos de renda. Cheiram a bolo e a carne passada. Andam sorrindo.',
        'Deixam os cestos atrás da barraca do médico e voltam pelo mesmo buraco, na direção das Fossas.'
      ],
      fx: [{ descobre: 'fossas' }, { dias: 1 }],
      op: [
        { t: 'Seguir os vultos até as Fossas', fx: [{ flag: 'a_pes_laz' }, { missao: 'a_peste', etapa: 1 }, { viajar: 'fossas' }], cena: 'a_pes_fossas' },
        { t: 'Atacar os vultos no buraco da cerca', luta: { inim: [['a_afilhado', 3]], ok: 'madrugada_luta', fuga: 'hub' } },
        { t: 'Ir às Fossas de dia, com luz', fx: [{ flag: 'a_pes_laz' }, { missao: 'a_peste', etapa: 1 }], fim: true }
      ]
    },
    madrugada_luta: {
      txt: 'Os vultos caem na lama e continuam sorrindo. As bocas são pretas por dentro. Nos cestos, bolinhos mornos e um bilhete em letra bonita: "Volte logo, querido. Madrinha." O rastro de cal vai na direção das Fossas.',
      op: [
        { t: 'Seguir o rastro agora, de noite', fx: [{ flag: 'a_pes_laz' }, { missao: 'a_peste', etapa: 1 }, { viajar: 'fossas' }], cena: 'a_pes_fossas' },
        { t: 'Queimar os cestos e esperar o dia', fx: [{ flag: 'a_pes_laz' }, { missao: 'a_peste', etapa: 1 }], fim: true }
      ]
    }
  }
});

C.cena('a_pes_fossas', {
  t: 'Os Afilhados',
  nos: {
    ini: {
      txt: [
        'As Fossas são lagoas de cal branca que borbulham onde encontram carne. O fedor faz os olhos arderem. E por cima do fedor, fino como fio de linha, cheiro de canela.',
        'Na beira da vala maior há um rastro: farelo de bolo misturado com cal, pegadas descalças, uma fita de renda presa num graveto. Ao longe, vultos brancos voltam para o oeste carregando cestos vazios.'
      ],
      fx: [{ missao: 'a_peste', etapa: 1 }],
      op: [
        { t: 'Seguir os vultos de longe', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'trilha', falha: 'descobertos' },
        { t: 'Alcançar o vulto que ficou para trás', ir: 'eloi' },
        { t: 'Atacar os vultos antes que sumam', luta: { inim: [['a_afilhado', 3], ['rato_peste', 1]], ok: 'trilha_luta', fuga: 'fora' } }
      ]
    },
    eloi: {
      txt: [
        'O último vulto é um rapaz de uns vinte anos com uma argola de ferro partida no tornozelo: carregador condenado, desses que despejam os mortos nas Fossas. A perna devia mancar e não manca. Está coberto de cal e de feridas pretas que não doem. Sorri com a boca escura.',
        '— Meu nome é Elói. A Madrinha cuidou de mim quando eu caí na vala. A Madrinha cuida de todo mundo. — Ele aperta o cesto vazio contra o peito. — Vocês estão doentes? Ela gosta de visita.'
      ],
      op: [
        { t: 'Pedir que Elói mostre o caminho', teste: { per: 'persuasao', cd: 13 }, ok: 'trilha_eloi', falha: 'descobertos' },
        { t: 'Mentir que estão doentes e querem ver a Madrinha', teste: { per: 'enganacao', cd: 12 }, ok: 'trilha_eloi', falha: 'descobertos' },
        { t: 'Agarrar Elói e arrastá-lo para longe dela', fx: [{ flag: 'a_pes_eloi' }], ir: 'eloi_tirado' }
      ]
    },
    eloi_tirado: {
      txt: [
        'Elói não resiste. Chora como criança tirada do colo. A cada passo para longe do oeste, as feridas pretas começam a doer, uma por uma, e ele grita. — Dói. Dói! Por que vocês fizeram isso? Lá não doía!',
        'Entre os soluços, ele conta o caminho, para que {voces} o deixe{m} voltar: pelo bosque de árvores mortas, até onde a lama acaba e começa um jardim de rosas.'
      ],
      fx: [{ descobre: 'casa_sepulcra' }, { flag: 'a_pes_fossas' }, { missao: 'a_peste', etapa: 2 }],
      op: [
        { t: 'Levá-lo à Abadia da Morte Una, onde as irmãs ajudam a morrer de verdade', fx: [{ rep: 'igreja', v: 1 }, { dias: 1 }], fim: true },
        { t: 'Soltar Elói para que volte para ela', fim: true },
        { t: 'Deixá-lo amarrado na beira da vala e seguir', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    },
    trilha_eloi: {
      txt: 'Elói vai na frente, falando sem parar dos bolos da Madrinha, das cortinas, das camas de lençol de linho. O caminho atravessa um bosque de árvores mortas e, de repente, a lama acaba. Do outro lado há um jardim de rosas e um solar branco de janelas altas. — Chegamos! — diz Elói, feliz, e entra pela porta da cozinha.',
      fx: [{ descobre: 'casa_sepulcra' }, { flag: 'a_pes_fossas' }, { missao: 'a_peste', etapa: 2 }],
      op: [
        { t: 'Ir direto ao solar', fx: [{ viajar: 'casa_sepulcra' }], cena: 'a_pes_solar' },
        { t: 'Voltar ao Lazareto para se preparar', fim: true }
      ]
    },
    trilha: {
      txt: 'Os vultos não olham para trás. O caminho deles atravessa um bosque de árvores mortas e, de repente, a lama acaba numa linha limpa. Do outro lado há um jardim de rosas e um solar branco de janelas altas, com cortinas de renda. Os vultos entram pela porta da cozinha, um por um.',
      fx: [{ descobre: 'casa_sepulcra' }, { flag: 'a_pes_fossas' }, { missao: 'a_peste', etapa: 2 }],
      op: [
        { t: 'Ir direto ao solar', fx: [{ viajar: 'casa_sepulcra' }], cena: 'a_pes_solar' },
        { t: 'Voltar ao Lazareto para se preparar', fim: true }
      ]
    },
    descobertos: {
      txt: 'Os vultos param ao mesmo tempo e viram a cabeça ao mesmo tempo, como pássaros. Largam os cestos. Vêm de braços abertos, sorrindo, para abraçar.',
      op: [
        { t: 'Lutar', luta: { inim: [['a_afilhado', 4]], ok: 'trilha_luta', fuga: 'fora' } },
        { t: 'Correr de volta para o Lazareto', ir: 'fora' }
      ]
    },
    trilha_luta: {
      txt: 'Os afilhados ficam na cal, sorrindo para o céu. Num dos cestos há um bilhete em letra caprichada: "Volte logo, querido. Madrinha." O rastro de farelo segue para o oeste, por um bosque de árvores mortas, até um solar branco de cortinas de renda.',
      fx: [{ descobre: 'casa_sepulcra' }, { flag: 'a_pes_fossas' }, { missao: 'a_peste', etapa: 2 }],
      op: [
        { t: 'Seguir o rastro até o solar', fx: [{ viajar: 'casa_sepulcra' }], cena: 'a_pes_solar' },
        { t: 'Voltar ao Lazareto e limpar a cal das botas', fim: true }
      ]
    },
    fora: {
      txt: 'A cal gruda nas botas, e o cheiro de canela vem junto por um bom pedaço do caminho.',
      op: [
        { t: 'Voltar outro dia', fim: true },
        { t: 'Esfregar as mãos na terra até sangrarem', fim: true }
      ]
    }
  }
});

C.cena('a_pes_solar', {
  t: 'O Solar de Sepulcra',
  nos: {
    ini: {
      txt: [
        'O solar é branco e limpo, de janelas altas com cortinas de renda, num jardim de rosas onde a lama do vale não chega. Cheira a bolo saindo do forno. Não há uma mosca do lado de fora. Estão todas lá dentro.',
        'É o lugar mais doente do vale. Dá para sentir na pele: o ar é morno e úmido como o hálito de alguém com febre, e as rosas, de perto, têm as pétalas pretas na ponta.'
      ],
      op: [
        { t: 'Atravessar o jardim até a porta da frente', teste: { sv: 'con', cd: 13, quem: 'todos' }, falhaFx: [{ cond: 'envenenado' }], ok: 'quartos', falha: 'quartos' },
        { t: 'Entrar pelos fundos, pela cozinha', ir: 'cozinha' },
        { t: 'Ir embora antes que alguém abra a porta', fim: true }
      ]
    },
    cozinha: {
      txt: [
        'A cozinha é enorme e quente. Três afilhados de avental sovam massa numa mesa de mármore, cantarolando. A massa leva farinha, mel, cal das Fossas e uma coisa que eles tiram de um caldeirão com as mãos nuas: fios pretos, finos como cabelo, que se enrolam sozinhos quando tocam o ar.',
        'Os afilhados viram a cabeça para a porta ao mesmo tempo, sorrindo. — Visita!'
      ],
      op: [
        { t: 'Atacar os cozinheiros', luta: { inim: [['a_afilhado', 3], ['rato_peste', 2]], ok: 'forno', fuga: 'fora' } },
        { t: 'Virar o caldeirão de fios dentro do forno', teste: { atr: 'des', cd: 14 }, ok: 'forno', falha: 'cozinha_luta' }
      ]
    },
    cozinha_luta: {
      txt: 'O caldeirão vira para o lado errado. O caldo morno escorre pelo braço de {ator}, e os fios pretos procuram os cortes da pele como minhocas procuram terra. Os afilhados largam a massa e vêm, sem pressa.',
      fx: [{ dano: '2d6', t: 'ven', em: 'ator' }, { cond: 'envenenado', em: 'ator' }],
      op: [
        { t: 'Lutar', luta: { inim: [['a_afilhado', 3], ['rato_peste', 2]], ok: 'forno', fuga: 'fora' } },
        { t: 'Recuar para o jardim', ir: 'fora' }
      ]
    },
    forno: {
      txt: 'Os fios pretos queimam no forno com um guincho fino, de mosquito. A casa inteira estremece, como alguém que leva um tapa. Lá em cima, uma voz de velha suspira: — Ai, o meu forno.',
      op: [
        { t: 'Subir pela escada de serviço', ir: 'quartos' },
        { t: 'Procurar a despensa', ir: 'despensa' }
      ]
    },
    despensa: {
      txt: [
        'A despensa tem prateleiras até o teto, e em cada prateleira um livro de contas encadernado em couro. São os pagamentos das boas famílias de Ferrumgard, de Coração-de-Seiva, até de Mil Espelhos: tanto por ano para a Madrinha cuidar do avô, da tia, do filho que ninguém quer ver, para sempre, longe dos olhos de todos.',
        'Numa tigela de porcelana, anéis, broches e dentes de ouro. Num gancho, um par de luvas de renda branca, mornas ao toque.'
      ],
      fx: [{ item: 'a_luvas_renda' }],
      op: [
        { t: 'Encher os bolsos com as joias dos hóspedes', fx: [{ ouro: 120 }, { trevas: 1, em: 'escolher' }], ir: 'quartos' },
        { t: 'Levar um dos livros de contas como prova', fx: [{ flag: 'a_pes_livro' }], ir: 'quartos' },
        { t: 'Deixar tudo e subir', ir: 'quartos' }
      ]
    },
    quartos: {
      txt: [
        'O corredor de cima tem doze quartos, todos de porta aberta. Em cada cama de dossel, com lençol de linho e travesseiro bordado, um doente. Gente rica: anéis nos dedos, camisola de seda, retrato de família na mesinha. Apodrecem devagar, há anos, e sorriem para o teto. Ninguém geme.',
        'Uma velha de touca levanta a mão quando o grupo passa. — Vocês são netos de alguém? A minha família paga a Madrinha todo ano para eu ficar aqui. Eles não gostam de me ver assim. Leiam um pouco para mim? Ninguém lê.'
      ],
      op: [
        { t: 'Ler um trecho do livro de orações na mesinha dela', ir: 'leitura' },
        { t: 'Abrir as janelas para deixar o ar entrar', ir: 'janelas' },
        { t: 'Passar direto até a escada principal', ir: 'escada' }
      ]
    },
    leitura: {
      txt: 'A velha dorme antes do fim da página, com a boca preta entreaberta e a mão no braço de quem lê. Pela primeira vez desde que o grupo entrou, a casa fica quieta. Os afilhados no corredor abaixam a cabeça e deixam passar.',
      op: [
        { t: 'Subir para a sala de chá', ir: 'escada' },
        { t: 'Fechar a porta do quarto com cuidado', ir: 'escada' }
      ]
    },
    janelas: {
      txt: 'As cortinas de renda se enrolam nos braços como dedos. Os doentes, todos ao mesmo tempo, começam a gritar, pela primeira vez em anos: o ar de fora dói. Do fim do corredor vêm os afilhados, e atrás deles, arrastando os pés, doentes que já não têm cama.',
      op: [
        { t: 'Lutar no corredor', luta: { inim: [['a_afilhado', 2], ['zumbi_peste', 3]], ok: 'escada', fuga: 'fora' } },
        { t: 'Fechar as janelas de novo e pedir desculpas', ir: 'escada' }
      ]
    },
    escada: {
      txt: [
        'A escada principal termina numa porta de vidro jateado. Do outro lado, a luz amarela de um lampião e barulho de xícaras. Uma voz de velha, doce, cantarola uma cantiga de ninar.',
        '— Entrem, entrem. A água já ferveu.'
      ],
      fx: [{ flag: 'a_pes_covil' }, { missao: 'a_peste', etapa: 3 }],
      op: [
        { t: 'Abrir a porta de vidro', cena: 'a_pes_madrinha' },
        { t: 'Descer e voltar quando estiverem prontos', fim: true }
      ]
    },
    fora: {
      txt: 'O jardim de rosas fecha atrás de {voces}. Lá de dentro, alguém acena da janela com um lenço bordado.',
      op: [
        { t: 'Voltar quando estiverem prontos', fim: true },
        { t: 'Arrancar uma rosa preta do jardim, por raiva', fx: [{ dano: '1d4', t: 'ven', em: 'aleatorio' }], fim: true }
      ]
    }
  }
});

C.cena('a_pes_madrinha', {
  t: 'Mãe Sepulcra',
  nos: {
    ini: {
      txt: [
        'A sala de chá tem papel de parede florido, poltronas de veludo e uma mesa posta para muitos. Na cabeceira, uma senhora gorda e rosada, de cabelo branco preso em coque, gola de renda e avental, serve chá de um bule de porcelana. Quando sorri, as gengivas são pretas.',
        'Há moscas pousadas no cabelo dela, quietas, como grampos. Há ratos nos bolsos do avental, só os focinhos para fora, piscando.',
        '— Sentem, sentem. Vocês vieram de longe. Sabem que ninguém vem me ver sem estar doente? Vocês são os primeiros em muito tempo.'
      ],
      op: [
        { t: 'Aceitar a xícara de chá', teste: { sv: 'con', cd: 15 }, ok: 'cha_ok', falha: 'cha_mal', falhaFx: [{ cond: 'envenenado', em: 'ator' }, { dano: '2d6', t: 'ven', em: 'ator' }] },
        { t: 'Perguntar quem ela é', ir: 'quem' },
        { t: 'Virar a mesa e atacar', luta: A_LUTA_PESTE }
      ]
    },
    quem: {
      txt: [
        '— Eu? — Ela ri, encantada, e uma mosca levanta voo e volta. — Eu sou a doença que espera. A febre que senta na beira da cama e segura a mão. Eu não tenho pressa, querido. Meus irmãos têm: um corta, outro queima, outra afoga. Eu levo devagar. Por isso as pessoas me amam. Todo mundo tem alguém de quem eu cuidei por muito tempo.',
        '— Eu nunca saí deste vale, sabia? Quem levou meu bolo lá para fora foram eles. O tenente me manda listas de aldeias. O médico me manda clientes. As boas famílias me mandam os avós que não querem ver morrer, e pagam em ouro para eu cuidar deles para sempre. Eu cuido. Eu cuido de todo mundo.'
      ],
      op: [
        { t: 'Perguntar pelas listas do tenente', se: { semFlag: 'a_pes_listas' }, ir: 'listas' },
        { t: 'Dizer que o cuidado dela é uma prisão', ir: 'prisao' },
        { t: 'Atacar', luta: A_LUTA_PESTE }
      ]
    },
    prisao: {
      txt: '— Prisão? — Ela pousa a xícara no pires sem fazer barulho. — Lá fora eles morrem gritando, jogados na cal, queimados em fogueira de soldado. Aqui eles morrem de mãos dadas comigo, em lençol de linho. Qual das duas é a prisão, querido?',
      op: [
        { t: 'Responder com a espada', luta: A_LUTA_PESTE },
        { t: 'Perguntar pelas listas do tenente', se: { semFlag: 'a_pes_listas' }, ir: 'listas' },
        { t: 'Não ter resposta e ir embora', fim: true }
      ]
    },
    listas: {
      txt: 'Ela tira do avental um maço de cartas amarrado com fita. Lacre da guarnição do Lazareto, letra bonita de tenente: nomes de aldeias, datas, quantidades. "Pedra-Rasa, oito. Vau-Fundo, doze. Três Cruzes, o que der." — Ele escreve tão bem — diz ela. — Pode levar. Eu já decorei.',
      fx: [{ flag: 'a_pes_listas' }],
      op: [
        { t: 'Guardar as cartas e atacar', luta: A_LUTA_PESTE },
        { t: 'Guardar as cartas e ir embora', fim: true }
      ]
    },
    cha_ok: {
      txt: 'O chá é doce como mel e queima a garganta. {ator} sente a febre entrar, quente, e a empurra para fora com o corpo inteiro, suando frio. A Madrinha bate palmas. — Forte! Que coisa boa, gente forte. Gente forte dura muito.',
      op: [
        { t: 'Pousar a xícara e atacar', luta: A_LUTA_PESTE },
        { t: 'Perguntar quem ela é', ir: 'quem' }
      ]
    },
    cha_mal: {
      txt: 'O chá é doce como mel. Só depois vem o calor, a tontura, o gosto de cobre na boca. {ator} sente as linhas pretas subindo debaixo das unhas. A Madrinha estende um lenço bordado. — Pronto, pronto. Agora você é da família.',
      op: [
        { t: 'Derrubar o lenço e atacar', luta: A_LUTA_PESTE },
        { t: 'Perguntar, com a voz rouca, quem ela é', ir: 'quem' }
      ]
    },
    derrota: {
      txt: [
        'Vocês acordam em camas de dossel, em lençol de linho limpo, ardendo em febre. Uma afilhada troca as compressas. Por dias, a Madrinha senta na beira de cada cama e segura a mão de cada um, cantando baixinho.',
        'Numa manhã, mandam {voces} embora com um bolo embrulhado em renda. O bilhete diz: "Visita sempre volta."'
      ],
      fx: [{ dias: 5 }, { cond: 'envenenado', em: 'todos' }, { viajar: 'lazareto' }],
      op: [
        { t: 'Jogar o bolo na cal', fim: true },
        { t: 'Guardar o bilhete e jurar que vão voltar', fim: true }
      ]
    },
    foge: {
      txt: 'A porta de vidro bate atrás de {voces}. Lá de dentro, a Madrinha grita, carinhosa: — Levem um casaco! Está esfriando!',
      op: [
        { t: 'Correr até o jardim', fim: true },
        { t: 'Gritar de volta que vão voltar', fim: true }
      ]
    },
    vence: {
      txt: [
        'Mãe Sepulcra está sentada no chão, entre xícaras quebradas e bolo esmagado, recolhendo os ratos de volta para os bolsos com as mãos trêmulas. Não sangra: escorre dela um caldo morno que cheira a canela.',
        '— Que bagunça vocês fizeram — diz, sem raiva. — Agora vão decidir, não é? Decidam logo, que o chá esfria.'
      ],
      op: [
        { t: 'Decidir', ir: 'escolha' },
        { t: 'Deixar que ela termine de juntar os ratos', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Nos quartos de baixo, os hóspedes perguntam baixinho o que foi aquele barulho. A Madrinha espera, com as mãos no colo.',
      op: [
        { t: 'Destruir a Madrinha', ir: 'destroi' },
        { t: 'Um de vocês acolhe o que ela é', fx: [{ aspecto: 'peste', v: 'acolhido', em: 'escolher' }], ir: 'acolhe' },
        { t: 'Ouvir o acordo que ela oferece', ir: 'acordo' },
        { t: 'Perguntar o que muda no vale se ela deixar de existir', ir: 'pergunta' }
      ]
    },
    pergunta: {
      txt: [
        '— Se eu for embora, ninguém mais morre de febre. — Ela sorri. — Isso parece bom, não parece? Mas a febre não vai comigo. Ela é dos ratos, da água, da cal mal posta. Ela fica. Só não vai mais terminar.',
        '— Vocês já viram o que é apodrecer sem fim, querido? Meus hóspedes já. Perguntem a eles se querem isso para o vale inteiro.'
      ],
      op: [
        { t: 'Pensar nisso', ir: 'escolha' },
        { t: 'Dizer que ela fala como os que vendem o bolo', ir: 'escolha' }
      ]
    },
    acordo: {
      txt: [
        '— Me deixem ficar. Eu fecho a cozinha. Nenhum bolo sai deste solar, nenhuma febre sai deste vale pela minha mão. O tenente que arranje outra arma.',
        '— Em troca, os mortos de febre param de ir para a fogueira e para a cal. Quero todos enterrados inteiros, na terra, perto daqui. São meus, e eu gosto de visitar. — Ela estende a mão gorda, de unhas pretas. — E um de vocês me deixa dar um beijo de madrinha. Para eu saber sempre onde vocês estão.'
      ],
      op: [
        { t: 'Aceitar: um de vocês recebe o beijo', fx: [{ dom: 'a_marca_peste', em: 'escolher' }], ir: 'poupa' },
        { t: 'Recusar e voltar à decisão', ir: 'escolha' }
      ]
    },
    destroi: {
      txt: [
        'A Madrinha suspira, como quem desiste de uma visita que demorou demais. — Vocês vão sentir minha falta. — Ela desmancha em moscas, as moscas desmancham em poeira, e a poeira cai no tapete como farinha.',
        'O cheiro de bolo some de uma vez. No lugar, fica só o cheiro de podre, honesto e enorme. Nos quartos de baixo, os hóspedes param de sorrir. Continuam apodrecendo. Não vão morrer disso, nunca. Começam a gemer, todos juntos, como um coro.'
      ],
      fx: [{ aspecto: 'peste', v: 'destruido' }, { missao: 'a_peste', fim: 'concluida' }, { xp: 750 }, { ouro: 60 }],
      op: [
        { t: 'Descer e abrir as janelas para os hóspedes', fim: true },
        { t: 'Pôr fogo no solar, para que o fogo termine o que a febre não termina', fx: [{ trevas: 1, em: 'escolher' }], fim: true },
        { t: 'Ir embora e deixar o solar para quem quiser', fim: true }
      ]
    },
    acolhe: {
      txt: [
        'A Madrinha segura o rosto de {ator} com as duas mãos e dá um beijo estalado na testa, de avó. As moscas sobem do cabelo dela para o de {ator}. Os ratos pulam do avental e se escondem nas botas de {ator}. Ela vai ficando transparente, sorrindo, até sobrar só o avental no chão.',
        '{ator} sente a febre do vale inteiro como um calor morno no fundo do peito, obediente, esperando ordem. Nos quartos de baixo, os hóspedes fecham os olhos e morrem, um por um, em silêncio, pela primeira vez em anos.'
      ],
      fx: [{ missao: 'a_peste', fim: 'concluida' }, { xp: 750 }, { ouro: 60 }],
      op: [
        { t: 'Descer para fechar os olhos dos hóspedes', fim: true },
        { t: 'Sacudir as moscas do cabelo de {ator} e sair depressa', fim: true }
      ]
    },
    poupa: {
      txt: [
        'O beijo da Madrinha é morno e cheira a canela. {ator} sente uma febre pequena se acomodar debaixo da pele, como um gato que achou lugar no colo. Ela não vai acordar. A não ser que a Madrinha queira.',
        'Mãe Sepulcra se levanta, ajeita o avental, junta os cacos das xícaras. — Agora saiam, que eu tenho hóspedes. E lembrem do combinado: inteiros, na terra. Eu vou saber.'
      ],
      fx: [{ aspecto: 'peste', v: 'poupado' }, { missao: 'a_peste', fim: 'concluida' }, { xp: 750 }, { ouro: 60 }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Prometer que o combinado vai ser cumprido', fim: true },
        { t: 'Sair sem prometer nada', fim: true }
      ]
    }
  }
});

C.cena('a_pes_eco', {
  t: 'O Lazareto, Depois do Solar',
  nos: {
    ini: {
      txt: 'O Lazareto da Ponte Negra continua cercado de estacas, e a fila do portão continua do tamanho do mundo. A barraca de renda branca não está mais lá.',
      fx: [{ flag: 'a_pes_eco' }],
      extra: [
        { se: { aspecto: 'peste', v: 'destruido' }, txt: 'Ninguém morre mais de febre-negra. Os doentes apodrecem acordados nas enfermarias, e o Lazareto cobra uma taxa nova, a de guarda, de quem não morre e não pode sair. Doutor Lauro voltou a vender bolo: um bolo qualquer, de farinha e mel. Diz que alivia. As pessoas compram.' },
        { se: { aspecto: 'peste', v: 'acolhido' }, txt: 'A febre anda estranha. Onde quem carrega a Madrinha dorme, os ratos fazem fila no telhado. Onde passa de manhã, os febris suam, a temperatura cai e eles pedem comida. As enfermarias esvaziam um pouco. O tenente pergunta pelo grupo no portão.' },
        { se: { aspecto: 'peste', v: 'poupado' }, txt: 'A fumaça das fogueiras de corpos parou. Os mortos de febre agora vão inteiros, em carroças, para um campo perto do solar, e são enterrados em covas rasas onde as rosas crescem depressa. Os soldados não gostam. O Tenente Calixto escreve cartas para Ferrumgard que ninguém responde.' },
        { se: { flag: 'a_pes_matias_foi' }, txt: 'Na fila de entrada, uma carroça de Pedra-Rasa traz onze doentes. Uma delas é uma menina de tranças que ainda pergunta pelo pai.' },
        { se: { flag: 'a_pes_matias_ficou' }, txt: 'Matias Canela está numa das enfermarias. Escreve para a cunhada todos os dias, com letra grossa de carpinteiro.' }
      ],
      op: [
        { t: 'Ler em voz alta, na fila, as cartas do tenente', se: { flag: 'a_pes_listas' }, ir: 'cartas' },
        { t: 'Visitar as enfermarias', ir: 'enfermaria' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    cartas: {
      txt: [
        'A fila escuta. Alguém repete os nomes das aldeias, depois outro, depois todos. "Pedra-Rasa, oito." Uma mulher de Vau-Fundo começa a gritar. Os soldados do portão sacam as espadas, e são vinte contra mil.',
        'O Tenente Calixto Mor entende antes de todos e tenta fechar o portão por dentro.'
      ],
      op: [
        { t: 'Deixar a fila fazer o que quiser com ele', fx: [{ rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { trevas: 1, em: 'lider' }], ir: 'motim' },
        { t: 'Segurar a multidão e mandar as cartas a um juiz de Ferrumgard', teste: { per: 'persuasao', cd: 15, quem: 'melhor' }, ok: 'juiz', falha: 'motim' }
      ]
    },
    motim: {
      txt: [
        'O tenente é enforcado na própria cerca de estacas, com a bolsinha de moedas pendurada no pescoço. Dois soldados morrem com ele, um deles com um cabo de enxada atravessado na barriga. Os outros fogem pela ponte.',
        'Na semana seguinte, Ferro manda uma companhia nova. Enforca vinte pessoas da fila, escolhidas ao acaso. A fila continua do mesmo tamanho.'
      ],
      op: [
        { t: 'Ir embora antes que a companhia chegue', fim: true },
        { t: 'Cuspir no chão diante da cerca', fim: true }
      ]
    },
    juiz: {
      txt: 'A multidão espera, rosnando, enquanto as cartas seguem lacradas para Ferrumgard. O tenente é preso na própria guarita. Ninguém acredita que vá dar em nada. Mas, pela primeira vez, alguém em Ferrumgard vai ter de ler o nome de Pedra-Rasa.',
      fx: [{ rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }],
      op: [
        { t: 'Esperar a resposta do juiz', fim: true },
        { t: 'Seguir viagem e não esperar nada', fim: true }
      ]
    },
    enfermaria: {
      txt: 'As enfermarias são galpões de madeira com esteiras no chão. O cheiro é o mesmo de sempre.',
      extra: [
        { se: { aspecto: 'peste', v: 'destruido' }, txt: 'Um homem sem metade do rosto pede água a {lider}. Está ali há três anos. Já devia ter morrido duas vezes. Não morre. Não vai morrer.' },
        { se: { aspecto: 'peste', v: 'acolhido' }, txt: 'Os doentes viram a cabeça quando o grupo entra, como girassóis. Alguns sorriem com a boca preta, do jeito que sorriam os afilhados.' },
        { se: { aspecto: 'peste', v: 'poupado' }, txt: 'Uma irmã da Morte Una reza ao lado das carroças que saem para o campo das rosas. Ela não sabe para quem os mortos vão. Reza assim mesmo.' }
      ],
      op: [
        { t: 'Pagar uma noite de cuidados para os que não têm ninguém', fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Dar água ao homem da esteira e sair', fim: true },
        { t: 'Sair sem olhar para as esteiras', fim: true }
      ]
    }
  }
});
