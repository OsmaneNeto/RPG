/* Crônicas de Vaelmor — missões pessoais dos vínculos (parte 1: cinzas). */
'use strict';
C.arquivo('pessoais');

/* ==================== CINZAS: "Carrego as cinzas de alguém que prometi enterrar direito." ==================== */

C.missao('p_cinzas', {
  n: 'Chão que Aceite', tipo: 'pessoal', vinculo: 'cinzas', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Cumprir a promessa de enterrar direito as cinzas que o herói carrega, num mundo onde nem a cinza fica quieta.',
  etapas: [
    'Em Vau-das-Lápides, procurar os coveiros da Casa da Pá e conseguir uma cova que segure as cinzas.',
    'Ir sem companhia a Último Fogo, no Ermo Branco, e pedir para andar no Branco Calado, o chão que ninguém cavou (nível 4).',
    'Levar a urna ao Oásis dos Vazios, em Sahrim, onde dizem que os mortos de ninguém não levantam (nível 6).',
    'Levar a urna e o frasco do Arquivo para dentro de Qal-Vitra, no Cinzal, e decidir onde a cinza vai descansar (nível 8).'
  ]
});

C.pnj('p_brigida', { n: 'Brígida Turfa', desc: 'Mestra-coveira da Casa da Pá, em Vau-das-Lápides. Enterra de dia e desenterra de noite, e não tem vergonha disso.' });
C.pnj('p_ivra', { n: 'Ivra Neve-Funda', desc: 'A velha que guarda a lei de Último Fogo. Tem dois dedos a menos em cada mão.' });
C.pnj('p_pell', { n: 'Pell Vidrinho', desc: 'Mestre-catalogador do Arquivo de Areia. Gnomo curioso, educado e sem nenhuma piedade.' });
C.pnj('p_tamuz', { n: 'Tamuz', desc: 'Velho queimado de Qal-Vitra que escreve nomes num muro com o dedo em brasa.' });

C.monstro('p_sopro_cinza', { n: 'Sopro de Cinza', tipo: 'morto-vivo', nd: '1/2', ca: 12, pv: 18, m: [-2, 2, 1, -2, 0, -1],
  res: ['cort', 'perf', 'cont'], imu: ['fogo', 'ven'], vul: ['rad'], cimu: ['envenenado', 'caido', 'contido'],
  ac: [{ n: 'Cinza na Garganta', a: 4, d: '1d8+2', t: 'necro', c: ['cego', 1, 'con', 11] }], ouro: '0',
  desc: 'Cinza de morto que levantou do pote. Entra pela boca de quem respira perto.' });

C.item('p_frasco_coleta', { n: 'Frasco de Coleta', k: 'chave', $: 0, desc: 'Frasco vazio do Arquivo de Areia, de vidro grosso e rolha de cera. Cabe uma lembrança inteira.' });
C.efeito('p_brasa_peito', { n: 'Brasa no Peito', d: 'Resistência a dano de fogo. Alguma coisa acesa por dentro que não apaga.', res: ['fogo'] });

C.acao('vau_lapides', { t: 'Procurar os coveiros para enterrar as cinzas', cena: 'p_cinzas_1', vinculo: 'cinzas', se: { pessoal: 0, nivel: 2 }, ico: 'caveira' });
C.acao('ultimo_fogo', { t: 'Pedir para andar no Branco Calado com a urna', cena: 'p_cinzas_2', vinculo: 'cinzas', se: { pessoal: 1, nivel: 4 }, solo: true, ico: 'porta' });
C.acao('oasis_vazios', { t: 'Levar a urna até os mortos deitados do oásis', cena: 'p_cinzas_3', vinculo: 'cinzas', se: { pessoal: 2, nivel: 6 }, ico: 'olho' });
C.acao('qal_vitra', { t: 'Entrar na cidade em chamas com a urna', cena: 'p_cinzas_4', vinculo: 'cinzas', se: { pessoal: 3, nivel: 8 }, ico: 'caveira' });
C.rumor({ reg: 'brumafunda', txt: 'Na Casa da Pá, em Vau-das-Lápides, a mestra-coveira jura que cinza também volta. Só que demora, e volta como tosse.' });

C.cena('p_cinzas_1', {
  t: 'O Preço da Cova',
  nos: {
    ini: {
      txt: [
        'Há três noites a urna está morna. Não é o calor do corpo de {dono}, que a leva embrulhada junto ao peito: é um calor de dentro, como pão que acabou de sair do forno. Ontem, com a tampa fechada, a cinza mudou de lugar. Um som de areia escorrendo, sem vento nenhum.',
        'A Casa da Pá fica no fim da rua dos coveiros de Vau-das-Lápides, com as ferramentas penduradas na fachada como troféus. Lá dentro, uma mulher de braços grossos e unhas pretas de terra conta moedas numa mesa feita de tampa de caixão. Brígida Turfa, mestra-coveira. Na parede, a tabela de preços pintada a cal: SETE PALMOS E PREGOS, 1 PO. COVA DE FERRO, 5 PO. VIGÍLIA DE TRÊS NOITES, 2 PO.',
        'Ela olha a urna antes de olhar o rosto de {dono}. — Cinza — diz, e cospe de lado. — Gente acha que queimando resolve. Cinza também volta, só que demora. Volta como tosse na casa, como pó que não sai do berço. Quer enterrar isso aqui? Vai pagar caro para ter o mesmo problema.'
      ],
      extra: [
        { se: { grupo: [2, 6] }, txt: 'Quem veio com {dono} fica na porta. Um aprendiz de Brígida, um rapaz de nariz quebrado, mede cada um com os olhos, demorando nas bolsas.' },
        { se: { antecedente: 'coveiro' }, txt: 'Quem do grupo cresceu entre as covas de Brumafunda reconhece o truque da tabela: a cova de ferro é a mesma de sete palmos, com uma grade velha por cima.' }
      ],
      fx: [{ missao: 'p_cinzas', etapa: 0 }],
      op: [
        { t: 'Pôr cinco moedas na mesa e pedir a cova de ferro', se: { ouro: 5 }, mostrar: 'Falta dinheiro para a cova de ferro.', ir: 'potes' },
        { t: 'Perguntar como ela sabe que a cinza volta', ir: 'potes' },
        { t: 'Dizer que a promessa foi de enterrar direito, não de enterrar barato', ir: 'potes' },
        { t: '[Coveiro de Brumafunda] Apontar o truque da grade velha', se: { antecedente: 'coveiro' }, fx: [{ rep: 'povo', v: 1 }], ir: 'potes' },
        { t: 'Ir embora com a urna, por enquanto', fim: true }
      ]
    },
    potes: {
      txt: [
        'Brígida empurra as moedas de volta, se houver moedas, e leva {dono} para os fundos. Atrás da Casa da Pá há um pátio de lama cercado por estacas e, no meio dele, um buraco largo forrado de tijolo. Lá embaixo, em prateleiras escavadas na terra, centenas de potes de barro com tampas de ferro presas por corrente. Alguns têm nomes riscados a prego. A maioria não tem nada.',
        '— A Cova dos Potes. Cinza de quem a família mandou queimar e depois não quis guardar em casa. A gente enterra, a terra devolve, a gente põe aqui. Escute.',
        'Ninguém fala. E então se ouve: tampas batendo de leve, como dentes de gente com frio. Um pote da prateleira de baixo racha com um estalo seco. A cinza sai devagar, sobe como fumaça que esqueceu como se sobe, e ganha ombros. Depois uma boca aberta. Depois outra, no pote do lado.',
        'A urna de {dono} esquenta tanto que dói segurar.'
      ],
      op: [
        { t: 'Descer ao buraco e lutar contra a cinza', luta: { inim: [['p_sopro_cinza', 3]], ok: 'noite' } },
        { t: 'Fechar as tampas na força do braço antes que saiam todos', teste: { atr: 'for', cd: 12 }, ok: 'noite', falha: 'engasgo' },
        { t: 'Jogar água benta no buraco', se: { item: 'agua_benta' }, fx: [{ tira: 'agua_benta' }], ir: 'noite' },
        { t: '[Clérigo ou Paladino] Mandar a cinza de volta aos potes com uma prece', se: { ou: [{ classe: 'clerigo' }, { classe: 'paladino' }] }, ir: 'noite' }
      ]
    },
    engasgo: {
      txt: [
        'A tampa escorrega. A cinza entra pelo nariz e pela boca de {ator}, quente, com gosto de osso queimado, e por um momento {ator} tosse um pó que não é seu. Brígida puxa {ator} pelo colarinho para fora do buraco.',
        'Lá embaixo, três vultos de cinza se juntam e olham para cima.'
      ],
      fx: [{ dano: '1d6', t: 'necro', em: 'ator' }],
      op: [
        { t: 'Descer de novo, agora com a arma na mão', luta: { inim: [['p_sopro_cinza', 3]], ok: 'noite' } },
        { t: 'Trancar a grade do buraco e esperar que a cinza se canse', fx: [{ dano: '1d4', t: 'necro', em: 'todos' }], ir: 'noite' }
      ]
    },
    noite: {
      txt: [
        'Quando o pátio fica quieto, Brígida oferece o sótão da Casa da Pá para dormir, de graça, o que em Vau-das-Lápides é motivo para dormir de olho aberto. {dono} dorme com a urna entre os joelhos.',
        'Acorda com uma mão no pano. Três vultos no sótão, uma lanterna coberta. O rapaz de nariz quebrado segura um saco e uma faca de esfolar: é Davi, o filho de Brígida. — Cinza de forasteiro vale três pratas no Charco — ele sussurra para os outros. — Os alquimistas pagam o dobro se for cinza que ainda mexe.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Quem estava de vigia não viu ninguém subir. Eles conhecem cada tábua da casa que range e cada uma que não range.' }],
      op: [
        { t: 'Partir para cima deles no escuro', luta: { inim: [['bandido', 3]], ok: 'davi' } },
        { t: 'Apertar a urna contra o peito e mandar que larguem as facas', teste: { per: 'intimidacao', cd: 12 }, ok: 'davi', falha: 'davi', falhaFx: [{ dano: '1d6', t: 'cort', em: 'ator' }] },
        { t: '[Contrabandista] Oferecer a Davi um negócio melhor que três pratas', se: { antecedente: 'contrabandista' }, ir: 'davi' }
      ]
    },
    davi: {
      txt: [
        'Quando alguém descobre a lanterna, Davi está encostado na parede, o nariz sangrando de novo, a faca longe da mão. Os outros dois já sumiram escada abaixo. Passos na escada: Brígida, de camisola, com a pá.',
        'Ela olha o filho, olha {dono}, olha o saco vazio. Não se surpreende. — Fui eu que ensinei — diz. — De que você acha que vive uma vila de coveiros numa terra que devolve tudo? A gente enterra de dia e desenterra de noite. Osso vai para o Charco, cinza vai para os alquimistas, dente vai para os ourives. Os mortos não reclamam. Os vivos comem.',
        'Lá fora, na praça, o poste de ferro onde Vau acorrenta os mortos que acordam espera vazio. O costume é velho: ladrão de cova passa a noite acorrentado ali, junto com o que levantar do chão. Davi conhece o costume. Está tremendo.'
      ],
      op: [
        { t: 'Acorrentar Davi ao poste, como manda o costume', fx: [{ trevas: 1, em: 'dono' }, { flag: 'p_cinzas_poste' }], ir: 'verdade' },
        { t: 'Soltar Davi, em troca da verdade inteira', fx: [{ flag: 'p_cinzas_solto' }], ir: 'verdade' },
        { t: 'Cobrar o silêncio: o que a casa ganhou com os potes, vem para o seu bolso', fx: [{ ouro: 6 }, { flag: 'p_cinzas_cobrou' }], ir: 'verdade' }
      ]
    },
    verdade: {
      txt: [
        'Brígida senta no último degrau da escada com a lanterna entre os pés. — Vou dizer o que sei, e é pouco. Nenhum chão de Brumafunda segura um morto. Nenhum que eu conheça. A terra daqui já bebeu gente demais: está cheia, e o que está cheio devolve.',
        '— Meu avô falava de outro chão. No norte, no Ermo Branco, depois da aldeia de Último Fogo, tem um campo de neve que chamam de Branco Calado. Dizem que ninguém nunca cavou ali. Chão que nunca recebeu morto nenhum. Se existe chão que aceita, é chão assim: que ainda não aprendeu a devolver.',
        'Ela olha a urna com uma coisa parecida com respeito. — Leve bem embrulhada. E vá sozinh{dono.o}: dizem que lá em cima só deixam andar no Branco quem chora o morto, não quem acompanha.'
      ],
      extra: [
        { se: { flag: 'p_cinzas_poste' }, txt: 'Davi passa a noite no poste. De manhã está vivo, com marcas de unha nos braços e o cabelo branco de um lado só. Não olha mais para ninguém.' },
        { se: { flag: 'p_cinzas_solto' }, txt: 'Davi some antes do amanhecer. Brígida diz que ele foi para o Porto dos Ossos e que volta quando a fome mandar. Diz isso sem raiva nenhuma.' },
        { se: { flag: 'p_cinzas_cobrou' }, txt: 'Brígida paga sem discutir, uma moeda de cada vez, e cada moeda tem terra seca no relevo.' }
      ],
      fx: [{ pessoal: 1 }, { missao: 'p_cinzas', etapa: 1 }, { xp: 200 }, { log: '{dono} ouviu falar do Branco Calado, depois de Último Fogo, no Ermo Branco.' }],
      op: [
        { t: 'Embrulhar a urna de novo e partir', fim: true },
        { t: 'Deixar uma moeda na tampa de um dos potes sem nome', fx: [{ ouro: -0.1 }], fim: true },
        { t: 'Cuspir na soleira da Casa da Pá ao sair', fx: [{ rep: 'povo', v: -1 }], fim: true }
      ]
    }
  }
});

C.cena('p_cinzas_2', {
  t: 'O Branco Calado',
  nos: {
    ini: {
      txt: [
        'Último Fogo é uma roda de casas de pedra encolhidas em volta de uma fogueira do tamanho de um celeiro. Ninguém conversa longe dela. As crianças brincam de costas para as chamas, para aquecer o lado que o vento corta, e se viram de tempos em tempos, como carne no espeto.',
        'Você chega sozinh{dono.o}, com a urna embaixo do manto, e pergunta pelo Branco Calado. A conversa morre na roda. Uma velha com dois dedos a menos em cada mão se levanta: Ivra Neve-Funda, a que guarda a lei da aldeia.',
        '— Forasteiro não pisa no Branco sem antes vigiar o fogo uma noite. É a lei. Quem vigia responde pelo fogo. — Ela aponta uma mulher magra, de olhos vermelhos de febre, com duas crianças pequenas no colo. — Hoje é a noite dos Varga. Hedda está doente. Se o fogo apagar na vigia dela, os Varga são dados ao frio.'
      ],
      op: [
        { t: 'Oferecer-se para vigiar no lugar de Hedda', fx: [{ flag: 'p_cinzas_hedda' }], ir: 'vigilia' },
        { t: 'Perguntar o que é ser dado ao frio', ir: 'frio' },
        { t: 'Esperar a noite e ir ao Branco escondid{dono.o}, sem vigília nenhuma', teste: { per: 'furtividade', cd: 14 }, ok: 'branco', falha: 'pego', okFx: [{ flag: 'p_cinzas_escondido' }, { trevas: 1, em: 'dono' }] }
      ]
    },
    frio: {
      txt: [
        'Ivra não baixa a voz. — Quem deixa o fogo morrer deixa todo mundo morrer. Então a família inteira vai para o Branco, de noite, sem manto, e senta na neve. O frio leva devagar. De manhã eles ainda estão lá, sentados, de olhos abertos. E ficam. Aqui nada que morre vai embora, forasteir{dono.o}. — Ela olha para o volume da urna como se enxergasse através do pano. — Você vai ver.',
        'Hedda Varga escuta tudo sem levantar a cabeça. Uma das crianças dorme. A outra olha para você.'
      ],
      op: [
        { t: 'Oferecer-se para vigiar no lugar de Hedda', fx: [{ flag: 'p_cinzas_hedda' }], ir: 'vigilia' },
        { t: 'Vigiar ao lado dela, só a sua parte da lei', ir: 'vigilia' },
        { t: 'Esperar a noite e ir ao Branco escondid{dono.o}', teste: { per: 'furtividade', cd: 14 }, ok: 'branco', falha: 'pego', okFx: [{ flag: 'p_cinzas_escondido' }, { trevas: 1, em: 'dono' }] }
      ]
    },
    pego: {
      txt: 'Um menino de guarda grita antes que você passe da última casa. Em Último Fogo todo mundo vigia todo mundo. Ivra não discute nem castiga: aponta a fogueira. — Agora vigia. E sem ajuda de ninguém. Hedda dorme hoje.',
      fx: [{ flag: 'p_cinzas_hedda' }],
      op: [
        { t: 'Sentar perto do fogo, de cara fechada', ir: 'vigilia' },
        { t: 'Pedir desculpas a Hedda pelo vexame', ir: 'vigilia' }
      ]
    },
    vigilia: {
      txt: [
        'A noite cai de uma vez, como uma tampa. A nevasca chega logo depois, de lado, cheia de agulhas. A aldeia dorme encolhida e confia o fogo a você.',
        'A lenha da vigia está empilhada sob um couro. Quando você puxa o couro, a lenha está molhada. Não úmida de neve: encharcada, pesada, cheirando a balde. Alguém jogou água nela.',
        'A chama baixa. Fora do círculo de luz, entre as casas, alguma coisa se mexe na neve com o focinho rente ao chão. Depois outra.'
      ],
      extra: [{ se: { flag: 'p_cinzas_hedda' }, txt: 'Hedda Varga dorme na casa mais próxima, com as crianças. Você ouve a tosse dela pela parede.' }],
      op: [
        { t: 'Rachar a lenha molhada e secar as achas nas brasas, uma por uma', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'lobos', falha: 'brasa' },
        { t: 'Queimar as próprias rações, o cinto, tudo o que tiver de seco', fx: [{ tira: 'racao', q: 3 }], ir: 'lobos' },
        { t: '[Druida ou Patrulheiro] Ler o vento e proteger a chama com o corpo', se: { ou: [{ classe: 'druida' }, { classe: 'patrulheiro' }] }, ir: 'lobos' }
      ]
    },
    brasa: {
      txt: 'A lenha chia, solta vapor e não pega. A chama encolhe até o tamanho de uma mão. Você se deita sobre as brasas para tirar o vento delas e sopra até a cabeça rodar. A pele do rosto racha no frio enquanto a barriga queima. Quando a chama volta, volta pouca. Mas volta.',
      fx: [{ dano: '2d6', t: 'frio', em: 'dono' }],
      op: [
        { t: 'Levantar e encarar o que se mexe na neve', ir: 'lobos' },
        { t: 'Gritar até a aldeia acordar', fx: [{ flag: 'p_cinzas_gritou' }], ir: 'lobos' }
      ]
    },
    lobos: {
      txt: 'São lobos magros como galhos, com gelo grudado nos cílios. A fome deles é maior que o medo de um fogo pequeno. O maior entra no círculo de luz devagar, de cabeça baixa, e os outros vêm atrás, pisando nas pegadas dele.',
      op: [
        { t: 'Defender o fogo com a arma na mão', luta: { inim: [['lobo_atroz', 2]], ok: 'arno' } },
        { t: 'Erguer um tição em brasa e espantá-los sem luta', teste: { per: 'adestrar', cd: 14 }, ok: 'arno', falha: 'arno', falhaFx: [{ dano: '2d6', t: 'perf', em: 'dono' }] }
      ]
    },
    arno: {
      txt: [
        'O dia nasce cinza. O fogo continua aceso: pequeno, mal-humorado, mas aceso. A aldeia sai das casas e conta as chamas antes de contar os vivos.',
        'Na porta da casa vizinha à dos Varga, você encontra o balde. E um saco de couro ainda pingando. A casa é de Arno Tal, um homem largo que fica branco quando vê você com o balde na mão.',
        '— A casa dos Varga é a mais perto do fogo — ele diz, baixinho, para ninguém mais ouvir. — Meus filhos dormem na parede do vento. O menor já perdeu dois dedos do pé. Se os Varga fossem para o Branco, a casa ficava para mim. Era só isso. Era só uma casa.'
      ],
      extra: [{ se: { flag: 'p_cinzas_gritou' }, txt: 'A aldeia inteira viu a lenha molhada. Ivra está olhando para você, esperando um nome.' }],
      op: [
        { t: 'Contar a Ivra o que Arno fez', fx: [{ flag: 'p_cinzas_arno_dado' }, { trevas: 1, em: 'dono' }], ir: 'branco' },
        { t: 'Calar, e obrigar Arno a dar a própria lenha aos Varga todo inverno', teste: { per: 'intimidacao', cd: 13 }, ok: 'branco', falha: 'branco', okFx: [{ flag: 'p_cinzas_arno_paga' }], falhaFx: [{ flag: 'p_cinzas_arno_mente' }] },
        { t: 'Jogar o balde no fogo e não dizer nada a ninguém', fx: [{ flag: 'p_cinzas_arno_calado' }], ir: 'branco' }
      ]
    },
    branco: {
      txt: [
        'O Branco Calado começa onde terminam as pegadas. Uma planície sem fim, lisa como lençol esticado, que dói nos olhos. Você anda até a aldeia virar um fio de fumaça e se ajoelha com a urna.',
        'A neve de cima é fofa. Embaixo dela, gelo. E embaixo do gelo, a meio palmo, um rosto.',
        'Um homem de barba, sentado, de olhos abertos. Ao lado dele uma mulher, de mãos dadas com ele. Você limpa mais neve: um círculo inteiro de gente sentada, joelho com joelho, como uma família em volta de uma mesa que não existe. Há outro círculo mais adiante. E outro. O chão que ninguém cavou está cheio. E os olhos se mexem, todos ao mesmo tempo, para olhar a urna.'
      ],
      extra: [
        { se: { flag: 'p_cinzas_arno_dado' }, txt: 'Antes de você sair, Arno Tal foi levado para fora da aldeia sem manto. Ninguém o arrastou: ele foi andando, porque sabia o caminho. A mulher dele não chorou em público.' },
        { se: { flag: 'p_cinzas_arno_paga' }, txt: 'Antes de você sair, Arno levou a própria lenha até a porta dos Varga, de cabeça baixa. Hedda não perguntou por quê.' },
        { se: { flag: 'p_cinzas_arno_mente' }, txt: 'Arno prometeu tudo. Você conhece aquele jeito de prometer. Hedda vai ter de dormir com um olho aberto.' },
        { se: { flag: 'p_cinzas_arno_calado' }, txt: 'Ninguém ficou sabendo. Arno não consegue olhar para você, e você não sabe se é vergonha ou cálculo.' },
        { se: { flag: 'p_cinzas_escondido' }, txt: 'Você passou sem ninguém ver. Atrás de você, a fogueira de Último Fogo está mais baixa do que deveria, e não há ninguém do lado dela.' }
      ],
      op: [
        { t: 'Cavar mesmo assim e enterrar a urna entre eles', fx: [{ flag: 'p_cinzas_cavou' }], ir: 'velha' },
        { t: 'Limpar a neve do rosto da velha mais próxima e perguntar', ir: 'velha' },
        { t: '[Clérigo, Paladino ou Acólito] Rezar pelos que estão sentados', se: { ou: [{ classe: 'clerigo' }, { classe: 'paladino' }, { antecedente: 'acolito' }] }, fx: [{ trevas: -1, em: 'dono' }], ir: 'velha' }
      ]
    },
    velha: {
      txt: [
        'Uma velha do círculo mais perto ainda mexe os lábios. A voz sai como gelo rachando. — Aqui... ninguém descansa. Aqui... a gente espera. — Os olhos dela descem para a urna. — Não deixe essa aí... aqui. Não é lugar... de quem foi amado.',
        '— Um mercador... sentou no fogo, uma vez, antes de mim. Do deserto. Disse que lá tem um oásis... onde os mortos deitam e não levantam. Porque ninguém... lembra deles. — Ela pisca, devagar, uma vez só. — Que sorte... a deles.',
        'Você fica até o frio subir pelos joelhos. Depois volta, com a urna junto do peito. Ela está fria pela primeira vez em meses, e isso é pior.'
      ],
      extra: [
        { se: { flag: 'p_cinzas_cavou' }, txt: 'Antes, você cavou até as unhas sangrarem, deitou a urna no gelo e cobriu. Quando se levantou, a neve já tinha empurrado a urna de volta para cima, inteira, gelada, com uma rachadura nova na tampa. Lá dentro, a cinza tinha se arrumado na forma de uma mão aberta.' },
        { se: { flag: 'p_cinzas_escondido' }, txt: 'Quando você chega à aldeia, a fogueira está alta de novo, alimentada com a lenha de outras casas. A casa dos Varga está aberta e vazia. Ninguém diz nada. Ivra só aponta o caminho do sul.' }
      ],
      fx: [{ pessoal: 2 }, { missao: 'p_cinzas', etapa: 2 }, { xp: 400 }, { log: 'No Branco Calado, {dono} ouviu falar do Oásis dos Vazios, em Sahrim, onde os mortos de ninguém não levantam.' }],
      op: [
        { t: 'Voltar para o calor e nunca mais falar do Branco', fim: true },
        { t: 'Deixar o próprio cachecol no rosto da velha', fx: [{ dano: '1d4', t: 'frio', em: 'dono' }], fim: true },
        { t: 'Prometer à velha que um dia volta para tirá-la dali', fx: [{ flag: 'p_cinzas_promessa_velha' }], fim: true }
      ]
    }
  }
});

C.cena('p_cinzas_3', {
  t: 'Os Mortos de Ninguém',
  nos: {
    ini: {
      txt: [
        'O Oásis dos Vazios tem palmeiras, água verde e um silêncio de enfermaria. Os moradores andam devagar, sorriem para qualquer um e esquecem o sorriso no meio. Ninguém aqui sabe o próprio nome, ou sabe e não sabe por quê.',
        'E há os mortos. Deitados na areia à sombra das palmeiras, em esteiras, sem cova e sem pano. Uns de dias, outros de anos, secos como couro. Nenhum se mexe. É a primeira vez desde que saiu de casa que {dono} vê um morto ficar parado sem pregos nem correntes.',
        'A urna está quieta. Quieta demais, como bicho que sentiu cheiro de caçador.',
        'Perto do poço, numa barraca de toldo listrado com uma placa pintada com capricho, POSTO DE COLETA Nº 9, ARQUIVO DE AREIA, um gnomo de óculos grossos cola etiquetas em frascos. Ao lado dele, dois homens de manto cor de areia seguram pelos braços uma velha que não grita. Um deles encosta um funil de vidro na têmpora dela.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Quem viaja com {dono} sente o mesmo arrepio: a areia aqui é quieta como um quarto onde alguém acabou de morrer.' }],
      op: [
        { t: 'Ir até a velha antes que o funil faça o serviço', ir: 'nur' },
        { t: 'Perguntar ao gnomo o que é aquilo', ir: 'nur' },
        { t: 'Ficar longe e esperar que terminem', fx: [{ rep: 'povo', v: -1 }], ir: 'nur_perdida' }
      ]
    },
    nur: {
      txt: [
        'A velha se chama Nur Halim, ou é isso que diz o papel que um dos homens segura. Ela não olha para eles. Olha para um morto deitado ao lado do poço: um rapaz magro, de uns vinte anos, com a boca entreaberta. E repete uma palavra, baixinho, como quem segura uma moeda com os dentes. — Samir. Samir. Samir.',
        'O gnomo se apresenta sem que ninguém peça: Pell Vidrinho, mestre-catalogador do Arquivo. Fala depressa e com gosto. — Coleta de rotina. A Casa Alabastro, de Mil Espelhos, deve três anos de tributo e comprou o direito de pagar com lembranças de terceiros. Tudo dentro da lei. Essa senhora só tem uma lembrança sobrando, e é pequena. Um nome.',
        '— O rapaz é o filho dela. Levantava toda noite, sentava ao lado da mãe e deitava de manhã. Quando ela esquecer o nome, ele deita de vez. Os mortos de quem ninguém lembra ficam quietos, entende? Uma lembrança é uma corda. A gente corta a corda e o morto descansa. É quase caridade.',
        'Nur Halim aperta os lábios em volta do nome.'
      ],
      op: [
        { t: 'Arrancar o funil e enfrentar os coletores', fx: [{ rep: 'memoria', v: -1 }], luta: { inim: [['bandido', 4], ['sentinela_vidro', 1]], ok: 'nur_salva' } },
        { t: 'Pagar em ouro a cota da Casa Alabastro (20 po)', se: { ouro: 20 }, mostrar: 'Falta ouro para pagar a cota.', fx: [{ ouro: -20 }], ir: 'nur_salva' },
        { t: 'Convencer Pell de que essa cota pode esperar', teste: { per: 'persuasao', cd: 15 }, ok: 'nur_salva', falha: 'nur_perdida' },
        { t: 'Não se meter: é a lei de Sahrim', fx: [{ rep: 'povo', v: -1 }], ir: 'nur_perdida' }
      ]
    },
    nur_salva: {
      txt: [
        'O funil se quebra na areia. Nur Halim não agradece, porque não sabe muito bem o que aconteceu. Vai até o rapaz deitado e senta ao lado dele, de pernas cruzadas, para esperar a noite.',
        'Quando o sol se põe, o morto abre os olhos, senta com um estalo de juntas secas e encosta a cabeça no ombro da mãe. Ela diz o nome dele. Ele não responde, nunca respondeu. Ficam assim.',
        'Pell Vidrinho anota alguma coisa num caderno, de lábios apertados. — Vou ter de explicar isso no Arquivo — diz, mais curioso do que zangado. — Quase ninguém prefere o morto acordado.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { flag: 'p_cinzas_nur' }],
      op: [
        { t: 'Sentar um pouco com Nur e o filho antes de falar com o gnomo', ir: 'pell' },
        { t: 'Ir direto falar com o gnomo', ir: 'pell' }
      ]
    },
    nur_perdida: {
      txt: [
        'O funil se enche de uma luz pálida, do tamanho de uma lágrima. O coletor tampa o frasco e o entrega a Pell, que escreve na etiqueta com letra caprichada: SAMIR. NOME. UMA UNIDADE.',
        'Nur Halim para de mexer a boca. Sorri para {dono} com uma gentileza enorme e vazia. Ao lado do poço, o rapaz morto, que tinha começado a mexer os dedos com o fim da tarde, para de mexer. Fica deitado. Fica quieto de vez.',
        '— Viu? — diz Pell, sem crueldade nenhuma. — Descansou.'
      ],
      op: [
        { t: 'Olhar para a urna e não dizer nada', ir: 'pell' },
        { t: 'Cobrir o rapaz com o próprio manto', fx: [{ rep: 'povo', v: 1 }], ir: 'pell' }
      ]
    },
    pell: {
      txt: [
        'Pell Vidrinho limpa os óculos na barra da túnica e olha a urna de {dono} com um interesse que dá nojo. — Cinza! Que beleza. Posso? — Não espera resposta: encosta o ouvido na tampa. — Ah. Essa é das teimosas.',
        '— Para gente inteira, basta esquecer. Para cinza, não. Cinza é morto que já tentou ir embora uma vez, pelo fogo, e voltou. Se você me der a lembrança, eu guardo no Arquivo, e lembrança guardada ainda é corda: vai continuar puxando. — Ele bate com a unha num frasco. — Para cinza descansar, a lembrança tem de ser queimada. E não em qualquer fogo. Num fogo que nunca apaga.',
        'Todo mundo em Sahrim sabe de que fogo ele está falando. Qal-Vitra, no Cinzal, a cidade que se recusou a esquecer e arde há trezentos anos.',
        'Pell entrega a {dono} um frasco vazio, de vidro grosso, com rolha de cera. — Encha com tudo o que você lembra dessa pessoa e quebre no fogo. Ninguém nunca tentou. Se funcionar, me escreva. Se não funcionar, escreva também.'
      ],
      extra: [{ se: { flag: 'p_cinzas_nur' }, txt: 'Ele demora a soltar o frasco. — Você me custou uma cota hoje. Considere que o frasco é a conta.' }],
      fx: [{ item: 'p_frasco_coleta', em: 'dono' }, { pessoal: 3 }, { missao: 'p_cinzas', etapa: 3 }, { xp: 600 }, { log: '{dono} recebeu um frasco do Arquivo. A lembrança, dizem, tem de queimar em Qal-Vitra.' }],
      op: [
        { t: 'Guardar o frasco junto da urna', fim: true },
        { t: 'Pagar o frasco com uma lembrança pequena: o gosto de uma fruta', fx: [{ flag: 'p_cinzas_fruta' }], fim: true },
        { t: 'Avisar a Pell que, se ele mentiu, você volta', fx: [{ rep: 'memoria', v: -1 }], fim: true }
      ]
    }
  }
});

C.cena('p_cinzas_4', {
  t: 'Onde o Fogo Não Apaga',
  nos: {
    ini: {
      txt: [
        'Qal-Vitra queima sem fumaça. O fogo mora nas paredes, nos vãos das pedras, no vidro derretido das ruas, e respira junto com quem anda por ali. Estátuas de gente sentada, de gente correndo, de gente abraçada brilham por dentro como brasa de forja. Algumas viram a cabeça quando alguém passa.',
        'A urna de {dono} não aguenta. A tampa estala, a rachadura do frio do Branco se abre de vez, e a cinza sai. Não como os vultos da Cova dos Potes: devagar, com cuidado, como quem levanta de uma cama onde dormiu tempo demais. Ganha pés. Ganha mãos. Ganha o jeito de ficar parado que {dono} reconheceria em qualquer multidão.',
        'A pessoa da urna está de pé na rua de vidro, feita de cinza, olhando para {dono}. Não fala. Nunca vai falar.',
        'Das portas acesas, os queimados de Qal-Vitra começam a sair. Andam na direção da sombra de cinza com os braços estendidos, ardendo, chamando com bocas sem lábios. Cinza é deles. Cinza volta para o fogo.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Quem veio com {dono} se fecha em volta da sombra sem que ninguém precise mandar.' }],
      op: [
        { t: 'Ficar entre a sombra e os queimados', luta: { inim: [['inquieto_chamas', 3], ['brasa_viva', 2]], ok: 'muro' } },
        { t: 'Levar a sombra pelas ruas de trás, sem lutar', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'muro', falha: 'cercados' }
      ]
    },
    cercados: {
      txt: 'O beco de vidro termina numa parede acesa. Os queimados chegam pelos dois lados, sem pressa nenhuma: eles têm todo o tempo do mundo. A sombra de cinza se encolhe atrás de {dono}, como fazia em vida quando tinha medo.',
      op: [
        { t: 'Virar e lutar no beco', luta: { inim: [['inquieto_chamas', 4]], ok: 'muro' } },
        { t: 'Atravessar a parede acesa com a sombra pela mão', fx: [{ dano: '3d6', t: 'fogo', em: 'todos' }], ir: 'muro' }
      ]
    },
    muro: {
      txt: [
        'Numa praça redonda, onde o vidro do chão esfriou até ficar preto, um velho queimado escreve numa parede com o dedo em brasa. A parede está coberta de nomes, do chão até onde a mão alcança, milhares, uns por cima dos outros. Ele se chama Tamuz e escreve desde antes de o fogo começar.',
        '— Não pagamos — diz, sem parar de escrever. A voz chia como gordura na chapa. — Vieram cobrar as lembranças, e nós não demos. Queriam que esquecêssemos nossos mortos. Então nos acenderam. — Um nome novo brilha na parede. — Aqui ninguém é esquecido. Por isso ardemos.',
        'A sombra de cinza para ao lado de {dono}. Pela primeira vez, parece esperar uma decisão.',
        'No bolso, o frasco de Pell pesa como pedra. Na rua, o fogo chama. Na parede, há lugar para mais um nome.'
      ],
      extra: [
        { se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} ficam perto, sem saber onde pôr as mãos. Isso não é coisa que se decide em grupo.' },
        { se: { flag: 'p_cinzas_fruta' }, txt: 'Na estrada, {dono} comeu uma fruta e não sentiu gosto nenhum. Era aquela. Esquecer é assim: não dói, só falta.' }
      ],
      op: [
        { t: 'Encher o frasco com tudo o que lembra e quebrá-lo no fogo', ir: 'esquecer' },
        { t: 'Abrir os braços e deixar que a sombra fique', ir: 'ficar' },
        { t: 'Entregar a cinza ao fogo de Qal-Vitra', ir: 'arder' },
        { t: '[Clérigo, Paladino, Acólito ou Coveiro] Fazer o enterro inteiro, com o nome no muro', se: { ou: [{ classe: 'clerigo' }, { classe: 'paladino' }, { antecedente: 'acolito' }, { antecedente: 'coveiro' }] }, teste: { per: 'religiao', cd: 17 }, ok: 'rito', falha: 'rito_falha' }
      ]
    },
    rito_falha: {
      txt: 'As palavras saem certas, mas a mão de {ator} treme no momento errado e o vidro moído cai fora da laje. A sombra de cinza recua, ofendida como só um morto sabe ficar. O rito não aceita meio-termo. Resta escolher de outro jeito.',
      fx: [{ dano: '2d6', t: 'fogo', em: 'ator' }],
      op: [
        { t: 'Encher o frasco e quebrá-lo no fogo', ir: 'esquecer' },
        { t: 'Deixar que a sombra fique', ir: 'ficar' },
        { t: 'Entregar a cinza ao fogo', ir: 'arder' }
      ]
    },
    esquecer: {
      txt: [
        '{dono} tira a rolha e encosta o vidro na têmpora, como os coletores faziam no oásis. Não precisa de funil. Basta lembrar uma última vez, de propósito, tudo: a voz, o cheiro da roupa, a briga que nunca terminou, o dia em que a promessa foi feita. Cada coisa lembrada escorre para o vidro como água morna e some de dentro.',
        'O frasco fica cheio de uma luz de fim de tarde. {dono} o atira contra a parede em brasa. O vidro estoura. A luz grita, ou alguém grita, e depois não há mais nada.',
        'A sombra de cinza desmancha. Não cai: deita, como quem esperava licença. No chão sobra um montinho de cinza comum, cinza de lareira, que não mexe.',
        '{dono} recolhe a cinza, enterra sob uma laje de vidro preto e alisa o chão por cima. Sabe que cumpriu uma promessa. Só não sabe mais de quem. Há um espaço no peito do tamanho exato de uma pessoa, e esse espaço não dói. É isso que assusta.'
      ],
      fx: [{ tira: 'p_frasco_coleta' }, { dom: 'memoria_doada', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_cinzas', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} enterrou as cinzas em Qal-Vitra e esqueceu de quem eram.' }],
      op: [
        { t: 'Ficar um tempo olhando a laje', fim: true },
        { t: 'Pedir a Tamuz que não escreva nome nenhum ali', fim: true },
        { t: 'Ir embora sem olhar para trás', fim: true }
      ]
    },
    ficar: {
      txt: [
        '{dono} abre os braços. A sombra de cinza hesita, como hesitava em vida diante de um abraço, e depois vem. Não tem peso. Tem calor. Entra pela roupa, pela pele, por entre as costelas, e se acomoda em algum lugar atrás do coração.',
        'A promessa não foi cumprida. {dono} sabe disso e vai saber todo dia. Mas à noite, quando a fogueira baixa, a sombra de {dono} no chão às vezes tem dois contornos. E nas horas ruins, quando o corpo quer cair, alguma coisa por dentro segura firme e não deixa.',
        'Tamuz para de escrever e olha. — Também é um jeito — diz. — O nosso.'
      ],
      fx: [{ dom: 'teimosia', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_cinzas', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} não enterrou as cinzas. Agora elas andam por dentro.' }],
      op: [
        { t: 'Pedir desculpas pela promessa quebrada', fim: true },
        { t: 'Agradecer, baixinho, para dentro', fim: true },
        { t: 'Deixar o frasco vazio aos pés do muro', fx: [{ tira: 'p_frasco_coleta' }], fim: true }
      ]
    },
    arder: {
      txt: [
        '{dono} dá um passo para trás. A sombra entende antes que alguém fale. Vira o rosto de cinza para o fogo da rua, depois de volta, como quem pergunta se é sério.',
        'Os queimados a recebem de braços abertos. A cinza pega fogo sem barulho, fica dourada e entra numa das casas acesas junto com eles. Pela janela, {dono} vê a sombra sentar à mesa com uma família de brasa, e arder, e arder, e não acabar.',
        'Nunca mais vai voltar. Nunca mais vai descansar, também. {dono} respira fundo, e o ar de Qal-Vitra queima até lá embaixo e deixa no peito alguma coisa acesa que não apaga mais.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { dom: 'p_brasa_peito', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_cinzas', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} entregou as cinzas ao fogo de Qal-Vitra.' }],
      op: [
        { t: 'Virar as costas antes que a janela escureça', fim: true },
        { t: 'Ficar olhando até doer os olhos', fx: [{ dano: '1d6', t: 'fogo', em: 'dono' }], fim: true }
      ]
    },
    rito: {
      txt: [
        '{ator} pede silêncio e, pela primeira vez em trezentos anos, Tamuz para de escrever. O enterro é feito do jeito antigo, o que as avós ainda sabem de cor: o nome dito em voz alta, a terra jogada três vezes (aqui, vidro moído), a mão no peito do morto.',
        '{dono} escreve o nome no muro com o dedo, e o muro queima a pele até o osso. Ninguém para o rito por causa disso. A sombra de cinza se deita na laje de vidro, de costas, de mãos cruzadas, como se fizesse aquilo todos os dias.',
        'Quando a última palavra é dita, ela não se mexe mais. Não por esquecimento: por licença. {dono} lembra de tudo, de cada coisa, e a cinza fica quieta assim mesmo.',
        'Tamuz olha o nome novo, que não arde como os outros. — Nunca vi isso — diz. E volta a escrever, mais devagar.'
      ],
      fx: [{ dano: '3d6', t: 'fogo', em: 'dono' }, { dom: 'paz_tumulo', em: 'dono' }, { rep: 'igreja', v: 1 }, { pessoal: 'fim' }, { missao: 'p_cinzas', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} enterrou as cinzas direito, em Qal-Vitra, com o nome no muro.' }],
      op: [
        { t: 'Fechar a mão queimada e ir embora', fim: true },
        { t: 'Ensinar a Tamuz as palavras do rito', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixar o frasco vazio aos pés do muro', fx: [{ tira: 'p_frasco_coleta' }], fim: true }
      ]
    }
  }
});
