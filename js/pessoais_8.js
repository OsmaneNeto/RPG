/* Crônicas de Vaelmor — missões pessoais dos vínculos (parte 8: nome). */
'use strict';
C.arquivo('pessoais');

/* ==================== NOME: "Quero que meu nome seja lembrado depois que eu partir." ==================== */

C.missao('p_nome', {
  n: 'Crônica de um Nome', tipo: 'pessoal', vinculo: 'nome', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Fazer feitos que valham uma crônica, e descobrir quem fica com o nome em cima deles.',
  etapas: [
    'Em Vau-das-Lápides, ajudar a coveira dos indigentes a segurar a Chamada no Campo dos Sem-Lápide.',
    'Ir ao Lazareto da Ponte Negra, no Vale Pútrido, antes que queimem o Bairro dos Febris: o feito de coragem (nível 4).',
    'Ir sem companhia à Estalagem do Meio-Caminho, na Terra Magra, atrás do cronista Rufino (nível 6).',
    'Ir à Festa da Forja, no Salão do Juramento de Ferrumgard, onde o nome vai ser gravado no Muro de Bronze (nível 8).'
  ]
});

C.pnj('p_ilda', { n: 'Mestra Ilda Lousa', desc: 'Coveira dos indigentes de Vau-das-Lápides. Inventa nomes para os mortos sem nome e escreve tudo num livro.' });
C.pnj('p_rufino', { n: 'Rufino Canto-Torto', desc: 'Cronista de estrada. Escreve o que vale ser lembrado e vende para quem quer lembrar.' });
C.pnj('p_breu', { n: 'Capitão Hugo Breu', desc: 'Capitão da guarda do Lazareto. Faz a mesma conta todo dia, e a conta não muda.' });
C.pnj('p_lothar', { n: 'Barão Lothar do Vale Fundo', desc: 'Nobre de Durnhal com três sobrenomes e uma crônica comprada.' });

C.monstro('p_barao', { n: 'Barão Lothar do Vale Fundo', tipo: 'humanoide', nd: '4', ca: 18, pv: 75, m: [3, 1, 2, 1, 0, 3], chefe: 1, multi: ['Espada Longa', 'Espada Longa'],
  ac: [{ n: 'Espada Longa', a: 6, d: '1d8+3', t: 'cort' }], ouro: '6d10', desc: 'Bem treinado, bem armado e nunca ferido de verdade.' });

C.item('p_confissao', { n: 'Confissão de Rufino', k: 'chave', $: 0, desc: 'O que o cronista viu, o que vendeu, por quanto e para quem. Assinada e datada.' });
C.item('p_caderno_original', { n: 'Caderno Original da Crônica', k: 'chave', $: 0, desc: 'Gasto, manchado de vinho, com o nome certo em cada página, na letra de Rufino.' });
C.efeito('p_nome_gravado', { n: 'Nome no Bronze', d: 'Vantagem em Persuasão e Intimidação. Em Durnhal, o seu nome abre portas.', vantPer: ['persuasao', 'intimidacao'] });
C.efeito('p_nome_dado', { n: 'Nome Dado', d: '+1 em Sabedoria. Você deu o seu lugar no bronze a outra pessoa.', at: { sab: 1 } });
C.efeito('p_nome_sem_bronze', { n: 'Nome Sem Bronze', d: 'Vantagem em Furtividade e Enganação. Ninguém sabe quem você é.', vantPer: ['furtividade', 'enganacao'] });

C.acao('vau_lapides', { t: 'Ajudar a coveira dos indigentes na noite da Chamada', cena: 'p_nome_1', vinculo: 'nome', se: { pessoal: 0, nivel: 2 }, ico: 'luta' });
C.acao('lazareto', { t: 'Ir até o portão do Bairro dos Febris', cena: 'p_nome_2', vinculo: 'nome', se: { pessoal: 1, nivel: 4 }, ico: 'porta' });
C.acao('estalagem_meio', { t: 'Procurar o cronista Rufino no salão', cena: 'p_nome_3', vinculo: 'nome', se: { pessoal: 2, nivel: 6 }, solo: true, ico: 'fala' });
C.acao('ferrumgard', { t: 'Ir à Festa da Forja no Salão do Juramento', cena: 'p_nome_4', vinculo: 'nome', se: { pessoal: 3, nivel: 8 }, ico: 'coroa' });
C.rumor({ reg: 'brumafunda', txt: 'Um cronista de chapéu torto anda por Vau-das-Lápides perguntando quem vai segurar a próxima Chamada no Campo dos Sem-Lápide.' });

C.cena('p_nome_1', {
  t: 'A Noite da Chamada',
  nos: {
    ini: {
      txt: [
        'Uma vez por mês, na lua nova, os mortos sem nome do Campo dos Sem-Lápide levantam todos juntos. Os coveiros de Vau-das-Lápides chamam essa noite de Chamada, porque é como se alguém chamasse e ninguém soubesse quem.',
        'Mestra Ilda Lousa, coveira dos indigentes, recebe {dono} no portão do Campo com um livro grosso debaixo do braço. — O Livro dos Sem-Nome — explica. — Cada indigente que entra aqui ganha um nome meu. Inventado. João da Vala, Maria do Barro, Moço da Ponte. Morto sem nome não acha o caminho de volta para o chão. Com nome, às vezes acha.',
        'Ela mede {dono} de cima a baixo. — Pago uma prata por noite a quem ajuda a segurar a Chamada. Ou não pago nada e fico devendo. Escolha.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Ilda conta os companheiros de {dono} com o dedo, como conta covas. — Dá — diz. — Por pouco.' }],
      fx: [{ missao: 'p_nome', etapa: 0 }],
      op: [
        { t: 'Aceitar a prata', fx: [{ ouro: 0.1 }], ir: 'chamada' },
        { t: 'Ajudar de graça', fx: [{ rep: 'povo', v: 1 }], ir: 'chamada' },
        { t: 'Ir embora antes da lua nova', fim: true }
      ]
    },
    chamada: {
      txt: [
        'A lua some. O Campo inteiro respira. A lama das valas se mexe, as mãos saem primeiro, depois as cabeças, dezenas, cobertas de barro, de bocas abertas sem som. Não atacam logo. Ficam de pé entre as covas, virando a cabeça para um lado e para o outro, como quem procura alguém que chamou.',
        'Do outro lado do portão, um homem magro de chapéu de aba torta, com uma pena atrás da orelha e um caderno aberto no joelho, assiste a tudo sentado num túmulo. Escreve depressa.'
      ],
      op: [
        { t: 'Segurar a Chamada à força, entre as covas', luta: { inim: [['inquieto', 4], ['esqueleto', 2]], ok: 'tonico' } },
        { t: 'Ler em voz alta os nomes do livro de Ilda, um por um, para os mortos', teste: { per: 'religiao', cd: 13 }, ok: 'tonico', falha: 'tonico', okFx: [{ rep: 'igreja', v: 1 }], falhaFx: [{ dano: '2d6', t: 'cont' }] }
      ]
    },
    tonico: {
      txt: [
        'Quando a Chamada acaba, metade dos mortos voltou para o barro e metade está em pedaços entre as covas. E um dos ajudantes de Ilda, um rapaz de dezenove anos chamado Tonico, está sentado contra uma lápide de madeira, segurando a barriga com as duas mãos. Entre os dedos sai uma coisa escura que não para.',
        '— Diz o meu nome para alguém — pede a {dono}, com a voz fina. — Não deixa a Mestra escrever um inventado. Antônio Bento Lousa. O Lousa é dela: sou neto. Diz para alguém.',
        'Ilda está do outro lado do Campo, contando mortos. Ainda não viu.'
      ],
      op: [
        { t: 'Segurar a mão dele e repetir o nome até ele parar', fx: [{ flag: 'p_nome_tonico' }], ir: 'rufino' },
        { t: 'Correr para chamar Ilda', fx: [{ flag: 'p_nome_ilda' }], ir: 'rufino' },
        { t: '[Clérigo ou Paladino] Fechar a ferida com as mãos e a prece', se: { ou: [{ classe: 'clerigo' }, { classe: 'paladino' }] }, fx: [{ flag: 'p_nome_tonico_vivo' }, { rep: 'povo', v: 1 }], ir: 'rufino' }
      ]
    },
    rufino: {
      txt: [
        'O homem do chapéu torto desce do túmulo e vem até {dono} com o caderno aberto. — Rufino Canto-Torto, cronista de estrada — diz, tirando o chapéu. — Escrevo o que vale ser lembrado e vendo para quem quer lembrar. Isso aqui vale.',
        '— Toda crônica começa numa noite assim. Me dê mais três feitos, um de coragem, um de sacrifício e um de grandeza, e eu ponho o seu nome onde ninguém apaga: no Muro de Bronze de Ferrumgard, onde o império grava quem quer lembrar. Eu tenho os meus caminhos. — Ele molha a pena na língua. — Como se escreve o seu nome?'
      ],
      extra: [
        { se: { flag: 'p_nome_tonico' }, txt: 'Tonico parou no meio da terceira vez. {dono} terminou o nome por ele.' },
        { se: { flag: 'p_nome_ilda' }, txt: 'Ilda chegou correndo, caiu de joelhos e segurou o neto. Ele disse o próprio nome para ela, inteiro, e depois parou. Ilda não chorou. Escreveu o nome no livro, na página dos que têm nome de verdade.' },
        { se: { flag: 'p_nome_tonico_vivo' }, txt: 'A ferida fechou malfeita, quente. Tonico desmaiou vivo. Ilda, quando chegou, não disse obrigada: disse o nome do neto, e depois o de {dono}, para guardar.' }
      ],
      op: [
        { t: 'Soletrar o nome, devagar', fx: [{ flag: 'p_nome_rufino' }], ir: 'final' },
        { t: 'Dizer que o nome do rapaz importa mais', fx: [{ flag: 'p_nome_tonico_primeiro' }], ir: 'final' },
        { t: 'Mandar Rufino escrever o que viu, e só o que viu', ir: 'final' }
      ]
    },
    final: {
      txt: [
        'Rufino escreve até o dia clarear. Quando termina, lê em voz alta a primeira página, e {dono} quase não reconhece a noite: há mais mortos, mais sangue e mais coragem do que houve. Mas o nome está certo.',
        '— O próximo feito é de coragem — diz ele, guardando o caderno. — O Lazareto da Ponte Negra vai queimar o Bairro dos Febris, com gente dentro. Coragem, lá, vai sair barata. Me encontre no portão quando estiver pront{dono.o}.'
      ],
      fx: [{ pessoal: 1 }, { missao: 'p_nome', etapa: 1 }, { xp: 200 }, { log: 'O cronista Rufino começou a crônica de {dono}. O próximo feito é no Lazareto da Ponte Negra.' }],
      op: [
        { t: 'Seguir para o Vale Pútrido', fim: true },
        { t: 'Pedir a Ilda que escreva o seu nome no livro também', fx: [{ flag: 'p_nome_no_livro' }], fim: true },
        { t: 'Ajudar a cavar a cova de Tonico antes de ir', se: { ou: [{ flag: 'p_nome_tonico' }, { flag: 'p_nome_ilda' }] }, fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('p_nome_2', {
  t: 'A Porta dos Febris',
  nos: {
    ini: {
      txt: [
        'O Bairro dos Febris é o fundo do Lazareto: um quarteirão de casas de taipa cercado por uma segunda paliçada, dentro da primeira. Ali ficam os que a febre-negra já pegou de vez. Os soldados de Ferro trancaram o portão faz três dias e empilharam palha e piche em volta. Ao amanhecer, ateiam fogo. Ordem do comandante do vale, para conter a febre.',
        'Do outro lado do portão, gente bate na madeira. Não grita: não tem força. Bate. Um homem enfia o braço por uma fresta e abre a mão, pedindo água.',
        'Rufino Canto-Torto está encostado num barril, de caderno aberto. — Coragem — diz, baixinho. — Abra o portão e você é herói. Feche os olhos e você é guardião. Eu escrevo os dois. Mas um vende mais.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} contam os soldados: oito. E o piche já está nas paredes.' }],
      op: [
        { t: 'Falar com o capitão da guarda', ir: 'capitao' },
        { t: 'Espiar pela fresta e ver quem ainda pode ser salvo', teste: { per: 'medicina', cd: 14 }, ok: 'capitao', falha: 'capitao', okFx: [{ flag: 'p_nome_viu' }] }
      ]
    },
    capitao: {
      txt: [
        'O capitão, Hugo Breu, é um homem cansado de barba por fazer, com um lenço molhado de vinagre no rosto. — Ordem é ordem — diz, sem convicção. — Se a febre sair daqui, pega o vale inteiro, e depois Brumafunda. Lá dentro tem cem. Aqui fora tem milhares. Eu faço a conta todo dia. A conta não muda.'
      ],
      extra: [{ se: { flag: 'p_nome_viu' }, txt: '{dono} viu pela fresta: uns vinte lá dentro ainda estão de pé, sem as manchas no pescoço. Os outros não vão ver o fim da semana.' }],
      op: [
        { t: 'Abrir o portão à força para todos fugirem', luta: { inim: [['juramentado', 2], ['bandido', 4]], ok: 'aberto' } },
        { t: 'Convencer o capitão a deixar sair os que ainda não têm manchas', teste: { per: 'persuasao', cd: 15 }, ok: 'separar', falha: 'fogo' },
        { t: 'Ficar de guarda no portão até o fogo', ir: 'fogo' },
        { t: '[Clérigo, Druida ou Acólito] Entrar no bairro e separar os sãos dos doentes', se: { ou: [{ classe: 'clerigo' }, { classe: 'druida' }, { antecedente: 'acolito' }] }, ir: 'separar' }
      ]
    },
    separar: {
      txt: [
        'A noite inteira, {dono} e quem quiser ajudar passam de casa em casa com uma lanterna, olhando pescoços, sentindo testas, decidindo. Esse sim. Esse não. Uma mulher pergunta se o marido pode ir junto. Não pode.',
        'Vinte e três saem pelo portão de madrugada, de cobertor na cabeça, e o capitão finge não contar. Setenta e sete ficam.',
        'Ao amanhecer, o fogo pega. Rufino escreve: salvou cem. {dono} sabe que foram vinte e três. E sabe o rosto dos setenta e sete, porque olhou um por um para dizer não.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { flag: 'p_nome_separou' }],
      op: [
        { t: 'Corrigir Rufino: foram vinte e três', ir: 'final' },
        { t: 'Deixar o número que ele escreveu', ir: 'final' }
      ]
    },
    aberto: {
      txt: [
        'O portão cai. Os Febris saem devagar, sem correr, apoiados uns nos outros, e se espalham pelo Lazareto, pelo vale, pela estrada. Uma mãe passa com uma criança no colo e beija a mão de {dono} sem parar de andar.',
        'Daqui a um mês, a febre-negra vai aparecer em Grãoseco, no Charco, em Vau-das-Lápides. Ninguém vai saber de onde veio. Rufino vai saber, e vai escrever: o herói que abriu o portão.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { rep: 'ferro', v: -2 }, { flag: 'p_nome_abriu' }],
      op: [
        { t: 'Ajudar os últimos a passar pelo portão', ir: 'final' },
        { t: 'Ir embora antes que os soldados se levantem', ir: 'final' }
      ]
    },
    fogo: {
      txt: 'Ao amanhecer, os soldados acendem as tochas. O capitão olha para {dono} uma última vez, como quem pede para ser impedido.',
      op: [
        { t: 'Impedir agora, à força', luta: { inim: [['juramentado', 2], ['bandido', 4]], ok: 'aberto' } },
        { t: 'Ficar e assistir, de guarda no portão', ir: 'queimado' }
      ]
    },
    queimado: {
      txt: [
        'O piche pega rápido. As batidas na madeira ficam mais fortes, depois mais fracas, depois param. O cheiro vai ficar na roupa de {dono} por uma semana, e no nariz por mais tempo.',
        'Rufino escreve: o guardião do vale, que ficou firme quando todos tremiam. Vende bem, ele diz. As pessoas gostam de quem fica firme.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { rep: 'ferro', v: 1 }, { flag: 'p_nome_guardiao' }],
      op: [
        { t: 'Arrancar a página do caderno de Rufino', ir: 'final' },
        { t: 'Deixar que ele escreva', ir: 'final' }
      ]
    },
    final: {
      txt: [
        'Rufino fecha o caderno com cuidado, como quem fecha um baú. — Coragem, feito. — Cheira a página. — Agora o sacrifício. Mas isso pede tempo. Vou para a Estalagem do Meio-Caminho vender umas cópias do começo, para o nome ir andando na frente. Me procure lá quando estiver forte.',
        'Ele vai embora assobiando. Ninguém repara que o caderno vai com ele.'
      ],
      fx: [{ pessoal: 2 }, { missao: 'p_nome', etapa: 2 }, { xp: 400 }, { log: 'O cronista Rufino foi para a Estalagem do Meio-Caminho com a crônica de {dono}.' }],
      op: [
        { t: 'Seguir viagem', fim: true },
        { t: 'Lavar o cheiro do Lazareto no rio antes de partir', fim: true },
        { t: 'Deixar uma moeda para o capitão beber', fx: [{ ouro: -0.1 }], fim: true }
      ]
    }
  }
});

C.cena('p_nome_3', {
  t: 'O Arauto do Meio-Caminho',
  nos: {
    ini: {
      txt: [
        'A Estalagem do Meio-Caminho está cheia: caravanas, soldados de licença, mascates. AQUI DENTRO NINGUÉM MATA NINGUÉM, diz a parede. Você entra sozinh{dono.o} e pede um copo no balcão.',
        'No meio do salão, em cima de uma mesa, um arauto de libré azul e dourada lê em voz alta de um pergaminho com fita: — ...e na noite da Chamada, no Campo dos Sem-Lápide, o Barão Lothar do Vale Fundo segurou sozinho trinta mortos, e o último rapaz que morreu em seus braços disse-lhe o próprio nome...',
        'É a sua noite. É o seu rapaz. O nome do barão está onde estava o seu.',
        'O arauto continua: o portão do Lazareto, a escolha difícil, as palavras que você disse ao capitão. Tudo. A estalagem aplaude. Num canto, de chapéu torto, Rufino Canto-Torto bebe sozinho e não aplaude.'
      ],
      op: [
        { t: 'Ir até Rufino', ir: 'rufino' },
        { t: 'Interromper o arauto e dizer quem fez aquilo', fx: [{ flag: 'p_nome_riram' }], ir: 'rufino' }
      ]
    },
    rufino: {
      txt: [
        '— Eu sei — diz Rufino, antes que você sente. — Eu sei. Senta. — Ele empurra uma caneca. — O barão pagou cinquenta peças de ouro pela crônica, e eu tenho fome desde que nasci. Ninguém ia gravar no Muro de Bronze o nome de um forasteiro sem sobrenome. O barão tem sobrenome. Tem três. Vai ser gravado na Festa da Forja, em Ferrumgard, com Juramento e tudo.',
        '— Não fique assim. Os feitos são os mesmos. Os mortos foram segurados, o portão foi o que foi. Que diferença faz o nome em cima?'
      ],
      extra: [{ se: { flag: 'p_nome_riram' }, txt: 'O salão inteiro riu: um forasteiro sem sobrenome dizendo que é herói de crônica de barão. O arauto nem parou de ler. Um soldado deu um tapinha nas suas costas, com pena. — Todo mundo queria ser o barão.' }],
      op: [
        { t: 'Arrastar Rufino para fora, onde a lei da estalagem não vale', ir: 'fora' },
        { t: 'Obrigá-lo a escrever uma confissão de próprio punho, com data', teste: { per: 'intimidacao', cd: 15 }, ok: 'confissao', falha: 'fora' },
        { t: 'Comprar de volta o caderno original (30 po)', se: { ouro: 30 }, mostrar: 'Falta ouro para o caderno.', fx: [{ ouro: -30 }], ir: 'comprado' },
        { t: 'Perguntar se ainda falta o feito de sacrifício', se: { semFlag: 'p_nome_sacrificio' }, ir: 'desertor' }
      ]
    },
    desertor: {
      txt: [
        'Rufino aponta com o queixo um rapaz encolhido perto da lareira, de uniforme de Ferro rasgado e sem insígnia. — Desertor. Lá fora tem três mercenários esperando ele sair, por uma recompensa de cinco pratas. Ele sai ao amanhecer, porque a estalagem não deixa ninguém dormir de graça duas noites.',
        '— Quer fazer um feito de sacrifício? Ali está. Ninguém vai ver. Eu não vou escrever. Não vende.'
      ],
      op: [
        { t: 'Sair com o rapaz ao amanhecer, na frente dele', luta: { inim: [['bandido', 3]], ok: 'sacrificio' } },
        { t: 'Pagar a recompensa aos mercenários do próprio bolso (0,5 po)', fx: [{ ouro: -0.5 }], ir: 'sacrificio' },
        { t: 'Não é problema seu: voltar à conversa com Rufino', ir: 'rufino' }
      ]
    },
    sacrificio: {
      txt: [
        'Quando acaba, o rapaz some na estrada sem dizer obrigado, sem perguntar o seu nome. Você fica com um corte novo, ou com o bolso mais leve, e com mais nada. Ninguém viu. Rufino não escreveu.',
        'É o feito mais limpo que você já fez, e vai morrer com você.'
      ],
      fx: [{ flag: 'p_nome_sacrificio' }],
      op: [
        { t: 'Voltar para dentro e acertar as contas com Rufino', ir: 'rufino' },
        { t: 'Ficar um tempo no barro, olhando a estrada vazia', ir: 'rufino' }
      ]
    },
    fora: {
      txt: [
        'Do lado de fora, no barro, Rufino cai de joelhos antes do primeiro soco. — Me bata — diz. — Eu mereço. Mas me matar não tira o nome do barão do pergaminho. Ele tem cópias. Eu só tenho fome.'
      ],
      op: [
        { t: 'Matar Rufino ali mesmo', fx: [{ trevas: 2, em: 'dono' }, { flag: 'p_nome_rufino_morto' }], ir: 'final' },
        { t: 'Bater até ele escrever a confissão', fx: [{ trevas: 1, em: 'dono' }], ir: 'confissao' },
        { t: 'Soltar e ir embora', fx: [{ flag: 'p_nome_rufino_solto' }], ir: 'final' }
      ]
    },
    confissao: {
      txt: [
        'Rufino escreve com a mão tremendo: o que viu, o que vendeu, por quanto, para quem. Assina. Põe a data. — Isso é forca, em Ferrumgard — diz, ao entregar. — Mentir sob juramento. Para ele e para quem ajudou. Você sabe disso, não sabe?'
      ],
      fx: [{ item: 'p_confissao', em: 'dono' }],
      op: [
        { t: 'Guardar a confissão', ir: 'final' },
        { t: 'Dizer que ainda vai pensar no que fazer com ela', ir: 'final' }
      ]
    },
    comprado: {
      txt: [
        'Rufino conta as moedas uma por uma e entrega o caderno original: gasto, manchado de vinho, com o nome certo em cada página, na letra dele. — As cópias do barão continuam por aí — avisa. — Mas em Ferro original é prova. Cópia é só cópia.'
      ],
      fx: [{ item: 'p_caderno_original', em: 'dono' }],
      op: [
        { t: 'Folhear o caderno até o fim', ir: 'final' },
        { t: 'Guardar sem abrir', ir: 'final' }
      ]
    },
    final: {
      txt: [
        'A Festa da Forja é em Ferrumgard, no fim do mês. O Barão Lothar do Vale Fundo vai ter o nome gravado no Muro de Bronze do Salão do Juramento, diante de todos, com os seus feitos em cima. Ou com os feitos de alguém.'
      ],
      extra: [
        { se: { flag: 'p_nome_rufino_morto' }, txt: 'Rufino ficou no barro do lado de fora. A lei da estalagem não vale ali, e ninguém foi ver.' },
        { se: { flag: 'p_nome_rufino_solto' }, txt: 'Rufino ficou de joelhos no barro, esperando o soco que não veio.' },
        { se: { flag: 'p_nome_sacrificio' }, txt: 'O feito do amanhecer não está em pergaminho nenhum. É só seu.' }
      ],
      fx: [{ pessoal: 3 }, { missao: 'p_nome', etapa: 3 }, { xp: 600 }, { log: 'Os feitos de {dono} vão ser gravados no Muro de Bronze de Ferrumgard com o nome do Barão Lothar.' }],
      op: [
        { t: 'Partir para Ferrumgard', fim: true },
        { t: 'Pagar uma bebida ao arauto e perguntar a data exata', fx: [{ ouro: -0.2 }], fim: true },
        { t: 'Sair sem terminar o copo', fim: true }
      ]
    }
  }
});

C.cena('p_nome_4', {
  t: 'O Muro de Bronze',
  nos: {
    ini: {
      txt: [
        'O Salão do Juramento de Ferrumgard é uma caverna de pedra polida, iluminada por forjas abertas nas paredes. No fundo, o Muro de Bronze: uma placa da altura de dez homens, coberta de nomes gravados a cinzel, os que o império quis lembrar. Hoje, na Festa da Forja, um gravador espera de martelo na mão diante de um espaço liso.',
        'O Barão Lothar do Vale Fundo sobe ao estrado de capa vermelha e barba aparada. É alto, bonito, de mãos macias que nunca seguraram um morto. O arauto lê os feitos. Os seus. A multidão aplaude. O barão põe a mão no peito, onde o Juramento de Ferro brilha, e se prepara para jurar que é tudo verdade.',
        'Em Ferrumgard, quem mente sob juramento vai para a avenida. Todo mundo sabe. O barão também. Jura assim mesmo, porque ninguém contesta um barão.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} estão no meio da multidão. Um deles ouve o próprio feito ser lido com o nome do barão e aperta o punho da arma.' }],
      op: [
        { t: 'Contestar o juramento diante de todos', ir: 'contestar' },
        { t: 'Deixar o barão jurar e ir embora', ir: 'anonimo' }
      ]
    },
    contestar: {
      txt: [
        '— Mentira — diz {dono}, alto. O salão fica em silêncio de uma vez, como forja quando se joga água. O barão vira devagar. O juiz do juramento, um velho de toga cinza, ergue a mão.',
        '— Contestação de juramento — diz o juiz. — A lei é clara. Prova escrita ou julgamento por espada. Quem mente perde. Quem perde vai para a avenida.'
      ],
      op: [
        { t: 'Mostrar a confissão de Rufino', se: { item: 'p_confissao' }, ir: 'prova' },
        { t: 'Mostrar o caderno original, com o nome certo em cada página', se: { item: 'p_caderno_original' }, ir: 'prova' },
        { t: 'Pedir o julgamento por espada', luta: { inim: [['p_barao', 1], ['juramentado', 2]], ok: 'vitoria', derrota: 'perdeu' } },
        { t: 'Desistir e pedir desculpas ao barão', ir: 'anonimo' }
      ]
    },
    prova: {
      txt: [
        'O juiz lê devagar. Passa o papel ao barão, que lê mais devagar ainda e fica da cor da cera. A multidão murmura. Ninguém aplaude mais.',
        '— Comprei a crônica — diz o barão, por fim, baixinho. — Todo mundo compra. — Não é defesa, e ele sabe. Os guardas de Ferro já estão ao lado dele, com as mãos nos ombros, sem pressa.',
        '— O espaço do Muro está aberto — diz o juiz a {dono}. — O nome certo. Agora. Ou outro que você escolher.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { flag: 'p_nome_barao_caiu' }],
      op: [
        { t: 'Gravar o seu nome', ir: 'gravado' },
        { t: 'Gravar o nome de Antônio Bento Lousa, o rapaz do Campo', ir: 'tonico' },
        { t: 'Dizer que não quer nome nenhum ali', ir: 'anonimo' }
      ]
    },
    vitoria: {
      txt: [
        'O barão cai de joelhos no estrado, com a espada longe e a capa vermelha manchada de outra cor. O juiz não espera ele levantar. — O julgamento falou. — Os guardas o levam para a avenida pelo braço. Ele olha para trás uma vez, para o espaço liso onde o nome dele ia ficar.',
        '— O espaço está aberto — diz o juiz. — O nome certo.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { flag: 'p_nome_barao_caiu' }],
      op: [
        { t: 'Gravar o seu nome', ir: 'gravado' },
        { t: 'Gravar o nome de Antônio Bento Lousa, o rapaz do Campo', ir: 'tonico' },
        { t: 'Dizer que não quer nome nenhum ali', ir: 'anonimo' }
      ]
    },
    perdeu: {
      txt: [
        '{dono} acorda num banco do lado de fora do Salão, com a cabeça enfaixada. O julgamento falou, e falou pelo barão. Lá dentro, o martelo do gravador bate no bronze.',
        'Pela lei, quem perde vai para a avenida. Mas o barão, magnânimo, pediu clemência para o forasteiro louco, e a multidão adorou. Rufino teria escrito que foi bonito.'
      ],
      op: [
        { t: 'Levantar e ir embora', ir: 'anonimo' },
        { t: 'Arrancar a faixa e entrar de novo no Salão', fx: [{ dano: '1d6', t: 'cont', em: 'dono' }], ir: 'anonimo' }
      ]
    },
    gravado: {
      txt: [
        'O gravador encosta o cinzel no bronze e espera. {dono} soletra. Cada letra é uma martelada, e cada martelada ecoa no salão como sino. Quando acaba, o nome está lá, entre os nomes que o império quis lembrar, numa letra mais funda que as outras, porque o gravador estava com raiva do barão.',
        'Daqui a cem anos, alguém vai passar a mão naquelas letras e perguntar quem foi. Talvez alguém saiba responder.',
        'Na avenida, uma placa nova: MENTIRA SOB JURAMENTO. E um nome com três sobrenomes.'
      ],
      fx: [{ dom: 'p_nome_gravado', em: 'dono' }, { rep: 'ferro', v: 1 }, { pessoal: 'fim' }, { missao: 'p_nome', fim: 'concluida' }, { xp: 1000 }, { log: 'O nome de {dono} foi gravado no Muro de Bronze de Ferrumgard.' }],
      op: [
        { t: 'Passar a mão nas letras ainda quentes', fx: [{ dano: '1d4', t: 'fogo', em: 'dono' }], fim: true },
        { t: 'Sair do Salão sem olhar a avenida', fim: true },
        { t: 'Ir até a avenida ver a placa nova', fim: true }
      ]
    },
    tonico: {
      txt: [
        'O gravador espera. {dono} soletra outro nome: Antônio Bento Lousa. O gravador ergue a sobrancelha, mas grava. Um rapaz coveiro de Vau-das-Lápides, que segurou a Chamada no Campo dos Sem-Lápide, entre os nomes que o império quis lembrar.',
        'O nome de {dono} não fica em lugar nenhum. Mas em Vau-das-Lápides, quando a notícia chegar, uma velha coveira vai sentar na porta de casa e rir e chorar ao mesmo tempo. E vai escrever no Livro dos Sem-Nome, na página de quem tem nome de verdade, mais um: o de {dono}.'
      ],
      extra: [{ se: { flag: 'p_nome_tonico_vivo' }, txt: 'Tonico está vivo, em Vau, e vai ficar sem graça quando souber que tem o nome gravado em bronze. Vai ficar sem graça pelo resto da vida.' }],
      fx: [{ dom: 'p_nome_dado', em: 'dono' }, { rep: 'povo', v: 2 }, { pessoal: 'fim' }, { missao: 'p_nome', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} deu o lugar no Muro de Bronze a Antônio Bento Lousa.' }],
      op: [
        { t: 'Ficar até a última letra', fim: true },
        { t: 'Sair rindo, sem saber direito de quê', fim: true }
      ]
    },
    anonimo: {
      txt: [
        'O martelo do gravador bate no bronze, e o nome que fica, fundo e bonito, não é o de {dono}. Ou fica liso, à espera de outra Festa da Forja. Tanto faz.',
        '{dono} sai do Salão pela porta dos fundos, onde ninguém olha. Lá fora, na avenida das cem forcas, o vento é frio e não sabe o nome de ninguém.'
      ],
      extra: [
        { se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} saem atrás. Um deles diz o nome de {dono} em voz alta, sem motivo, só para dizer. Depois outro diz. Não é bronze. É o que tem.' },
        { se: { flag: 'p_nome_sacrificio' }, txt: 'Em algum lugar da estrada, um desertor está vivo e não sabe o nome de quem ficou na frente dele. Também é um jeito de ser lembrado: sem nome, num corpo que continua andando.' }
      ],
      fx: [{ dom: 'p_nome_sem_bronze', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_nome', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} saiu da Festa da Forja sem nome no bronze.' }],
      op: [
        { t: 'Andar pela avenida até o fim', fim: true },
        { t: 'Dizer o próprio nome baixinho, uma vez, para o vento', fim: true }
      ]
    }
  }
});
