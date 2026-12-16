/* Crônicas de Vaelmor — missões secundárias do sul, parte 1: criaturas compartilhadas e Brumafunda.
   Prefixo s_. Partes: _2 Vale Pútrido, _3 Terra Magra, _4 Cinzal, _5 Marés Cinzentas. */
'use strict';
C.arquivo('secundarias_sul');

/* ======================================================================
   Criaturas compartilhadas pelas missões do sul
   ====================================================================== */
C.monstro('s_recruta', { n: 'Recruta de Ferro', tipo: 'humanoide', nd: '1/2', ca: 14, pv: 16, m: [1, 1, 1, 0, 0, 0],
  ac: [{ n: 'Lança', a: 3, d: '1d6+1', t: 'perf' }, { n: 'Besta Leve', a: 3, d: '1d8+1', t: 'perf', dist: 1 }], ouro: '1d10',
  desc: 'Garoto de Durnhal com o Juramento ainda cicatrizando no peito.' });
C.monstro('s_sargento', { n: 'Sargento de Ferro', tipo: 'humanoide', nd: '2', ca: 16, pv: 45, m: [3, 1, 2, 0, 1, 1], multi: ['Espada Longa', 'Espada Longa'],
  ac: [{ n: 'Espada Longa', a: 5, d: '1d8+3', t: 'cort' }, { n: 'Besta Pesada', a: 3, d: '1d10+1', t: 'perf', dist: 1 }], ouro: '3d10',
  desc: 'Vinte anos de Juramento. Não pensa nas ordens: cumpre.' });

/* ======================================================================
   BRUMAFUNDA (nível 1 a 3)
   ====================================================================== */

/* ---------- Covas Rasas — investigação de crime (nível 1) ---------- */
C.pnj('s_doroteu', { n: 'Padre Doroteu', desc: 'Padre de Vau-das-Lápides. Acorrenta no poste da praça os mortos que acordam e reza por eles com pressa.' });
C.pnj('s_bras', { n: 'Brás Lodeiro', desc: 'Coveiro-mor de Vau-das-Lápides. Vende mortos frescos para pagar o atestado de saúde da filha, presa no Lazareto.' });
C.pnj('s_livia', { n: 'Lívia Lodeiro', desc: 'Filha de Brás. Sobreviveu à febre-negra e continua trancada no Lazareto porque o atestado custa caro.' });
C.monstro('s_cavador', { n: 'Cavador de Covas', tipo: 'humanoide', nd: '1/8', ca: 11, pv: 11, m: [1, 0, 1, 0, 0, -1],
  ac: [{ n: 'Pá', a: 3, d: '1d6+1', t: 'cont' }], ouro: '1d6', desc: 'Ajudante de coveiro que aprendeu que morto fresco vale mais que morto enterrado.' });
C.item('s_livro_bras', { n: 'Livro-razão de Brás Lodeiro', k: 'chave', $: 0, desc: 'Datas, nomes, idades e preços de mortos vendidos. Na última coluna, sempre a mesma inicial: O. C.' });

C.missao('s_covas', {
  n: 'Covas Rasas', tipo: 'secundaria', reg: 'brumafunda', nv: 1, grupo: 'qualquer',
  desc: 'Alguém está desenterrando os mortos de Vau-das-Lápides antes que eles acordem.',
  etapas: ['Examinar as covas abertas no Campo dos Sem-Lápide.', 'Vigiar o Campo dos Sem-Lápide à noite.', 'Confrontar o coveiro Brás Lodeiro em Vau-das-Lápides.']
});

C.cena('s_covas_ini', {
  t: 'Os Pregos Cortados',
  nos: {
    ini: {
      txt: [
        'Padre Doroteu recebe {voces} na sacristia, entre pás, correntes e um balde de pregos. Tem terra preta debaixo das unhas e o hálito de quem reza sem dormir.',
        '— Sete covas no Campo dos Sem-Lápide em um mês. O povo diz que os mortos saíram sozinhos. Mentira. Morto que acorda arranca o prego e leva o pé junto. Esses pregos foram cortados.',
        'Ele joga um prego na mesa. A ponta brilha, limpa.',
        'Pela janela gradeada chega o barulho da praça. Alguém grita que foram os pequenos do Charco dos Juncos, que vendem osso para alquimista. Outro responde acendendo uma tocha.'
      ],
      op: [
        { t: 'Prometer descobrir quem leva os mortos', fx: [{ missao: 's_covas', etapa: 0 }], ir: 'praca' },
        { t: '[Coveiro de Brumafunda] Examinar o corte do prego', se: { antecedente: 'coveiro' }, fx: [{ missao: 's_covas', etapa: 0 }, { flag: 's_covas_torques' }], ir: 'prego' },
        { t: 'Dizer que mortos sumidos não são problema de ninguém aqui', fim: true }
      ]
    },
    prego: {
      txt: [
        'O corte é em bisel, de um lado só. Isso não é alicate de ferreiro. É a torquês de cabo curto que a guilda dá a cada mestre coveiro no dia do juramento, para tirar prego de caixão sem rachar a tampa.',
        'Doroteu empalidece. Em Vau há três mestres coveiros. Um deles é Brás Lodeiro, que enterrou a própria mulher no ano passado e desde então não sorri para ninguém.'
      ],
      op: [
        { t: 'Guardar o prego cortado no bolso, como prova', fx: [{ flag: 's_covas_prego' }], ir: 'praca' },
        { t: 'Pedir a Doroteu que não diga o nome de Brás a ninguém por enquanto', ir: 'praca' },
        { t: 'Ir até a janela ver o que acontece na praça', ir: 'praca' }
      ]
    },
    praca: {
      txt: [
        'Na praça, vinte pessoas cercam o poste de ferro dos mortos. Têm forcados, tochas e a certeza de quem passou fome o inverno inteiro.',
        'O ferreiro Gaspar sobe num caixote. — Os pequenos do Charco vendem osso. Quem vende osso vende morto. Hoje a gente queima as palafitas deles e acaba com isso.'
      ],
      op: [
        { t: 'Pedir que esperem pela verdade', teste: { per: 'persuasao', cd: 12 }, ok: 'calma', falha: 'turba' },
        { t: 'Encarar Gaspar até ele descer do caixote', teste: { per: 'intimidacao', cd: 13 }, ok: 'calma', falha: 'turba' },
        { t: 'Deixar a turba seguir o próprio caminho', ir: 'turba' }
      ]
    },
    calma: {
      txt: ['Gaspar desce resmungando. As tochas se apagam uma a uma, mais por cansaço do que por juízo.', '— Três dias — ele diz. — Se em três dias não houver culpado, a gente escolhe um.'],
      fx: [{ flag: 's_covas_calma' }, { rep: 'povo', v: 1 }, { log: 'A turba de Vau-das-Lápides aceitou esperar. Por enquanto.' }],
      op: [
        { t: 'Apertar a mão de Gaspar diante de todos', fim: true },
        { t: 'Avisar Gaspar que, se tocarem no Charco, o culpado vai ser ele', fim: true },
        { t: 'Voltar à sacristia sem dizer nada', fim: true }
      ]
    },
    turba: {
      txt: [
        'A turba sai pela estrada do sul cantando um hino de enterro. O canto some na névoa.',
        'Na manhã seguinte, uma coluna de fumaça sobe do lado do Charco dos Juncos. Mais tarde chega a notícia: uma palafita queimou, e o casal de velhos que morava nela não conseguiu sair pela janela gradeada.'
      ],
      fx: [{ flag: 's_covas_charco' }, { log: 'A turba de Vau-das-Lápides queimou uma palafita no Charco dos Juncos.' }],
      op: [
        { t: 'Ir até o Charco ver o que sobrou', fim: true },
        { t: 'Dizer a Doroteu que essas mortes também são de quem rouba os mortos', fim: true },
        { t: 'Dar de ombros: gente pequena, problema pequeno', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    }
  }
});

C.cena('s_covas_achado', {
  t: 'Valas Abertas',
  nos: {
    ini: {
      txt: [
        'Entre as cruzes tortas do Campo dos Sem-Lápide há sete buracos que não deveriam estar ali. A terra foi jogada para fora com pá, em montes arrumados. Dentro das covas, só água parada e os pregos dos tornozelos, cortados rente.',
        'Morto que acorda não usa pá. Alguém anda levando os mortos de Vau-das-Lápides.'
      ],
      op: [
        { t: 'Investigar as covas', fx: [{ missao: 's_covas', etapa: 0 }], cena: 's_covas_campo' },
        { t: 'Deixar os mortos com os problemas deles', fim: true }
      ]
    }
  }
});

C.cena('s_covas_campo', {
  t: 'O Campo dos Sem-Lápide',
  nos: {
    ini: {
      txt: [
        'A chuva fina escorre pelas valas. As covas abertas são todas da última lua, todas rasas, todas na ponta do campo que dá para a estrada. Quem cavou queria sair depressa.',
        'Corvos observam das cruzes. Um deles tem um dedo no bico e não parece incomodado com isso.'
      ],
      op: [
        { t: 'Espantar o corvo com uma pedra', ir: 'hub' },
        { t: 'Tirar o dedo do bico do corvo e enterrá-lo de bruços', ir: 'hub' },
        { t: 'Começar o trabalho sem perder tempo', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'A lama gruda nas botas e o céu escurece cedo. O que fazer antes da noite?',
      op: [
        { t: 'Procurar rastros entre as covas', se: { semFlag: 's_covas_t1' }, fx: [{ flag: 's_covas_t1' }], teste: { per: 'investigacao', cd: 12 }, ok: 'rastro', falha: 'acordam' },
        { t: 'Examinar o que sobrou dentro das covas', se: { semFlag: 's_covas_t2' }, fx: [{ flag: 's_covas_t2' }], teste: { per: 'medicina', cd: 11 }, ok: 'jovens', falha: 'acordam' },
        { t: 'Esperar a noite escondidos entre as cruzes', fx: [{ missao: 's_covas', etapa: 1 }], cena: 's_covas_noite' },
        { t: 'Voltar outra noite', fx: [{ missao: 's_covas', etapa: 1 }], fim: true }
      ]
    },
    rastro: {
      txt: [
        'Marcas de roda estreita, de carroça de mão, saem das covas até a estrada. No caminho, grãos grossos e brancos: sal. Alguém salga os corpos para que aguentem viagem.',
        'Num espinheiro, um trapo amarrado com o nó da guilda dos coveiros, três voltas e uma laçada, o nó que segura mortalha.'
      ],
      fx: [{ flag: 's_covas_rastro' }],
      op: [
        { t: 'Guardar o trapo com o nó da guilda', fx: [{ flag: 's_covas_trapo' }], ir: 'hub' },
        { t: 'Seguir as marcas até a estrada e voltar', ir: 'hub' }
      ]
    },
    jovens: {
      txt: [
        'As cruzes contam o resto. Um afogado de dezenove anos. Uma moça que caiu do telhado. Dois irmãos esmagados por uma carroça. Nenhum velho, nenhum doente de febre.',
        'Quem leva os mortos escolhe. Só leva gente nova e sã.'
      ],
      fx: [{ flag: 's_covas_jovens' }],
      op: [
        { t: 'Endireitar as cruzes caídas antes de seguir', ir: 'hub' },
        { t: 'Pensar em quem paga por gente nova e sã', ir: 'hub' }
      ]
    },
    acordam: {
      txt: 'A terra remexida acorda quem estava quieto. Três covas vizinhas estufam ao mesmo tempo, e mãos cinzentas, com os pregos ainda cravados nos tornozelos, puxam os corpos para fora.',
      op: [{ t: 'Lutar contra os mortos', luta: { inim: [['inquieto', 3]], ok: 'depois', fuga: 'fuga' } },
        { t: 'Recuar para a estrada e deixar os mortos para trás', ir: 'fuga' },
        { t: '[Coveiro de Brumafunda] Pisar nos tornozelos e cravar os pregos de volta', se: { antecedente: 'coveiro' }, ir: 'depois' }]
    },
    depois: {
      txt: 'Os mortos voltam ao chão, desta vez em pedaços. Um deles ainda mexe os dedos quando a cabeça já rolou para dentro da vala.',
      op: [
        { t: 'Enterrar os pedaços de bruços, como manda o costume', ir: 'hub' },
        { t: 'Limpar a lâmina na grama molhada e seguir', ir: 'hub' }
      ]
    },
    fuga: {
      txt: 'A fuga termina na estrada, com o coração na boca e os mortos ficando para trás. Hoje o campo não vai dizer mais nada. Talvez à noite.',
      fx: [{ missao: 's_covas', etapa: 1 }],
      op: [
        { t: 'Voltar a Vau e beber alguma coisa forte', fim: true },
        { t: 'Esperar na beira da estrada até escurecer', fim: true }
      ]
    }
  }
});

C.cena('s_covas_noite', {
  t: 'A Carroça de Sal',
  nos: {
    ini: {
      txt: [
        'A noite no Campo dos Sem-Lápide é feita de barulhos pequenos: água pingando, unhas raspando madeira em algum lugar fundo, o vento assobiando nas cruzes.',
        'Na terceira hora, aparece uma lanterna coberta com pano. Uma carroça de mão, sacos de sal, três homens com sacos de estopa na cabeça. Dois cavam. O terceiro aponta a cova e espera, com uma torquês de cabo curto na mão.',
        'Eles abrem a cova do aprendiz do moleiro, enterrado ontem. Cortam os pregos, puxam o corpo pelas axilas, enchem de sal a boca e os olhos e o deitam na carroça como quem arruma lenha.'
      ],
      extra: [{ se: { flag: 's_covas_torques' }, txt: 'A torquês na mão do terceiro homem combina com o corte dos pregos.' }],
      op: [
        { t: 'Seguir a carroça de longe', teste: { per: 'furtividade', cd: 12, quem: 'grupo' }, ok: 'seguir', falha: 'vistos' },
        { t: 'Cair sobre eles agora', ir: 'ataque' },
        { t: 'Gritar no escuro o juramento da guilda dos coveiros', teste: { per: 'intimidacao', cd: 12 }, ok: 'debandada', falha: 'vistos' },
        { t: 'Chamar Brás Lodeiro pelo nome', se: { flag: 's_covas_torques' }, ir: 'nome' }
      ]
    },
    ataque: {
      txt: 'Os cavadores largam o morto e erguem as pás. Um terceiro, que vigiava a estrada, chega correndo com um porrete. O homem da torquês não fica para ver: empurra a carroça para a névoa.',
      op: [{ t: 'Lutar contra os cavadores', luta: { inim: [['s_cavador', 3]], ok: 'presos', fuga: 'perdeu' } },
        { t: 'Abaixar as armas e deixar que fujam', ir: 'perdeu' }]
    },
    vistos: {
      txt: 'Uma bota afunda na lama com barulho de beijo. A lanterna se vira. — Pega! — grita o homem da torquês, e foge com a carroça. Os outros vêm com as pás.',
      op: [{ t: 'Lutar contra os cavadores', luta: { inim: [['s_cavador', 3]], ok: 'presos', fuga: 'perdeu' } },
        { t: 'Não brigar com gente que só tem pá e fome', ir: 'perdeu' }]
    },
    presos: {
      txt: [
        'O último cavador está sentado na lama, segurando o braço quebrado. Fala sem que ninguém precise perguntar duas vezes.',
        '— Mestre Brás. Ele paga dois cobres por noite. Diz que os mortos vão para um doutor no Lazareto, que paga bem por gente moça. Eu não sei mais nada, juro pela minha mãe, que está ali, três covas para a esquerda.'
      ],
      fx: [{ flag: 's_covas_viu' }, { missao: 's_covas', etapa: 2 }, { xp: 25 }],
      op: [
        { t: 'Soltar o cavador e mandá-lo para casa', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Levar o cavador amarrado até Padre Doroteu', fim: true },
        { t: 'Quebrar o outro braço dele, para ele não esquecer', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    perdeu: {
      txt: 'Os cavadores somem na névoa e o campo volta ao silêncio. Mas na lama, perto da cova aberta, ficou uma torquês de cabo curto. No cabo, gravadas a faca, as letras B. L.',
      fx: [{ flag: 's_covas_viu' }, { missao: 's_covas', etapa: 2 }],
      op: [
        { t: 'Embrulhar a torquês num pano e voltar a Vau', fim: true },
        { t: 'Devolver o aprendiz do moleiro à cova antes de ir', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    seguir: {
      txt: [
        'A carroça não vai para o Lazareto. Vai para Vau-das-Lápides, pelos fundos, até um barracão atrás da casa do coveiro-mor. Lá dentro, sacos de sal, três corpos enrolados em linho e um homem que tira o saco da cabeça.',
        'É Brás Lodeiro. Pela fresta da janela, ele aparece sentado à mesa, molhando a pena, escrevendo num livro grosso. Depois conta moedas, duas vezes, e apoia a testa nas mãos. Em cima da mesa há uma carta com o selo de cera preta do Lazareto da Ponte Negra.'
      ],
      fx: [{ flag: 's_covas_viu' }, { flag: 's_covas_seguiu' }, { missao: 's_covas', etapa: 2 }, { xp: 25 }],
      op: [
        { t: 'Esperar o dia para bater na porta', fim: true },
        { t: 'Ficar mais um pouco olhando pela fresta', fim: true }
      ]
    },
    debandada: {
      txt: 'O juramento dos coveiros, gritado no escuro de um cemitério, soa como a voz dos próprios mortos. Os cavadores largam tudo e correm. O homem da torquês tropeça, perde a ferramenta na lama e some. No cabo, gravadas a faca, as letras B. L.',
      fx: [{ flag: 's_covas_viu' }, { missao: 's_covas', etapa: 2 }, { xp: 25 }],
      op: [
        { t: 'Devolver o aprendiz do moleiro à cova antes de ir', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixar o corpo na carroça, para o padre ver de manhã', fim: true }
      ]
    },
    nome: {
      txt: [
        'O homem da torquês congela. Os dois cavadores olham para ele, depois para a escuridão, e fogem sem as pás.',
        'Brás tira o saco da cabeça. É mais velho do que a voz. — Aqui não — ele diz. — Na minha casa. Eu conto tudo. Só não na frente deles.' ,
        'Ele aponta para as cruzes.'
      ],
      fx: [{ flag: 's_covas_viu' }, { flag: 's_covas_rendido' }, { missao: 's_covas', etapa: 2 }, { xp: 25 }],
      op: [
        { t: 'Aceitar e ir à casa dele de manhã', fim: true },
        { t: 'Avisar que, se ele fugir, o poste espera', fim: true },
        { t: 'Ajudar Brás a devolver o aprendiz à cova', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('s_covas_bras', {
  t: 'A Casa do Coveiro',
  nos: {
    ini: {
      txt: [
        'A casa de Brás Lodeiro é arrumada como uma cova bem feita. Há uma cama de moça com a colcha esticada, que ninguém usa, e na parede o desenho a carvão de uma menina de cabelo curto.',
        'Brás não nega. Senta, põe o livro-razão na mesa e fala olhando para as mãos.',
        '— Minha filha, Lívia, pegou a febre na primavera. Levaram para o Lazareto. Ela sarou. Sarou! Mas para sair de lá precisa de atestado de saúde, e o atestado custa cento e cinquenta peças. Eu ganho três por enterro.',
        '— Juntei cento e trinta. Mais uma lua e eu buscava ela. Os mortos não iam sentir falta de nada. Morto não precisa de fígado.'
      ],
      extra: [
        { se: { flag: 's_covas_charco' }, txt: 'Lá fora, ainda se sente o cheiro da fumaça que veio do Charco. Brás sabe. Não disse nada para salvar os velhos da palafita.' },
        { se: { flag: 's_covas_rendido' }, txt: 'Ele se rendeu no cemitério. Isso não o torna inocente, mas faz dele um homem que ainda sente vergonha.' },
        { se: { flag: 's_covas_prego' }, txt: 'O prego cortado está em cima da mesa. Brás não consegue tirar os olhos dele.' },
        { se: { flag: 's_covas_trapo' }, txt: 'O trapo com o nó da guilda está ao lado do prego. Foi Brás quem ensinou aquele nó a todos os aprendizes de Vau.' }
      ],
      op: [
        { t: 'Exigir o nome de quem compra os mortos', se: { semFlag: 's_covas_t3' }, fx: [{ flag: 's_covas_t3' }], teste: { per: 'intimidacao', cd: 12 }, ok: 'nome', falha: 'cala' },
        { t: 'Prometer que a filha dele não vai pagar pelo que ele fez', se: { semFlag: 's_covas_t3' }, fx: [{ flag: 's_covas_t3' }], teste: { per: 'persuasao', cd: 11 }, ok: 'nome', falha: 'cala' },
        { t: 'Decidir o destino de Brás', ir: 'destino' },
        { t: 'Cortar a conversa: o padre já vem vindo', ir: 'destino' }
      ]
    },
    nome: {
      txt: [
        '— Orsino Calvo. Alquimista. Tem botica atrás da capela do Lazareto. Paga quinze por corpo, se for moço e não tiver febre. Diz que faz remédio com eles. — Brás ri sem vontade. — Pode até ser verdade.',
        'Ele empurra o livro-razão pela mesa. Datas, nomes, idades, preços. Na última coluna, sempre as mesmas letras: O. C.'
      ],
      fx: [{ flag: 's_covas_nome' }, { item: 's_livro_bras' }, { log: 'Brás Lodeiro vendia os mortos de Vau a Orsino Calvo, alquimista do Lazareto.' }],
      op: [{ t: 'Decidir o destino de Brás', ir: 'destino' },
        { t: 'Prometer a Brás que alguém vai contar a Lívia que o pai tentou', fx: [{ flag: 's_covas_recado' }], ir: 'destino' },
        { t: 'Guardar o livro sem dizer nada', ir: 'destino' }]
    },
    cala: {
      txt: 'Brás aperta o livro contra o peito. — O nome dele eu não dou. Se ele cair, ninguém mais compra, e eu nunca tiro minha filha de lá. Podem me pendurar.',
      op: [{ t: 'Decidir o destino de Brás', ir: 'destino' },
        { t: 'Arrancar o livro-razão das mãos dele', fx: [{ item: 's_livro_bras' }], ir: 'destino' },
        { t: 'Respeitar o silêncio dele', ir: 'destino' }]
    },
    destino: {
      txt: [
        'Batem à porta. É Padre Doroteu, com dois homens e uma corrente. A notícia correu. Lá fora, a praça espera em volta do poste de ferro.',
        '— A lei de Vau é velha — diz o padre. — Quem rouba morto fica preso com os mortos. Ele vai para o poste até a Morte querer ele. — Pausa. — Ou até a gente cansar de esperar.'
      ],
      op: [
        { t: 'Entregar Brás ao padre e ao poste de ferro', fx: [{ rep: 'povo', v: 1 }, { ouro: 40 }], ir: 'poste' },
        { t: 'Deixar Brás fugir para o Lazareto com o dinheiro, para comprar o atestado da filha', fx: [{ rep: 'povo', v: -1 }, { flag: 's_covas_bras_livre' }], ir: 'foge' },
        { t: 'Tomar o dinheiro dele e dividir entre as famílias dos mortos vendidos', fx: [{ rep: 'povo', v: 2 }, { flag: 's_covas_familias' }], ir: 'familias' },
        { t: 'Ficar com as cento e trinta peças e com o silêncio dele', fx: [{ ouro: 130 }, { trevas: 1, em: 'escolher' }, { flag: 's_covas_continua' }], ir: 'silencio' }
      ]
    },
    poste: {
      txt: [
        'Acorrentam Brás no poste da praça com a mesma corrente que ele usou tantas vezes nos outros. As pessoas cospem. Uma mulher joga nele a mortalha vazia do filho.',
        'Ele pede, a quem passar, que avise Lívia que o pai tentou. Ninguém promete.',
        'Chove três noites. Na quarta, Brás para de pedir. Na quinta, começa a raspar o ferro com as unhas, e Padre Doroteu vem com o martelo e os pregos.'
      ],
      fx: [{ flag: 's_covas_poste' }, { missao: 's_covas', fim: 'concluida' }, { xp: 100 }],
      op: [
        { t: 'Prometer a Brás que Lívia vai saber que o pai tentou', fx: [{ flag: 's_covas_recado' }], fim: true },
        { t: 'Ir embora antes do quarto dia', fim: true },
        { t: 'Ficar para ver o padre cravar os pregos', fim: true }
      ]
    },
    foge: {
      txt: [
        'Brás sai pela janela dos fundos antes que a corrente entre pela porta da frente. Leva o dinheiro e mais nada. Doroteu olha para o quarto vazio, depois para {voces}, e não diz nada. Não precisa.',
        'As famílias dos mortos vendidos nunca vão saber onde estão os filhos. Mas em algum lugar do Vale Pútrido, uma moça de cabelo curto talvez saia por um portão.'
      ],
      fx: [{ missao: 's_covas', fim: 'concluida' }, { xp: 100 }],
      op: [
        { t: 'Encarar Doroteu de volta e sair', fim: true },
        { t: 'Deixar dez peças com o padre para as lápides', fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    familias: {
      txt: [
        'Cento e trinta peças, divididas por sete famílias, não compram filho nenhum de volta. Compram uma lápide de pedra, que em Vau é luxo. As mães de Vau aceitam e não agradecem.',
        'Brás fica livre e sem nada. Padre Doroteu o expulsa da guilda e da vila. Na última vez que o veem, ele está na estrada do Lazareto, a pé, com o desenho da filha dobrado no bolso.'
      ],
      fx: [{ missao: 's_covas', fim: 'concluida' }, { xp: 100 }],
      op: [
        { t: 'Acompanhar a primeira lápide até o Campo', fim: true },
        { t: 'Ir embora antes que alguma mãe agradeça', fim: true }
      ]
    },
    silencio: {
      txt: [
        'O padre recebe a história de que o coveiro fugiu. Brás recebe a certeza de que a filha vai mofar no Lazareto. {Voces} recebe{m} cento e trinta peças que pesam mais do que deviam.',
        'Na lua seguinte, outra cova aparece aberta no Campo dos Sem-Lápide. Brás precisa juntar tudo de novo.'
      ],
      fx: [{ missao: 's_covas', fim: 'concluida' }, { xp: 100 }],
      op: [
        { t: 'Contar as moedas outra vez, na rua', fim: true },
        { t: 'Pagar uma bebida a Brás antes de ir', fx: [{ ouro: -5 }], fim: true },
        { t: 'Ir embora sem olhar para trás', fim: true }
      ]
    }
  }
});

C.cena('s_covas_cinzas', {
  t: 'A Palafita Queimada',
  nos: {
    ini: {
      txt: [
        'No Charco dos Juncos, uma palafita é só estacas pretas saindo da água. Os halflings já recolheram o que havia para recolher. Ninguém ri hoje.',
        'Uma halfling de avental remenda uma rede na frente das cinzas. — Eram meus pais — ela diz, sem levantar os olhos. — O povo grande de Vau veio procurar ladrão de morto. Acharam dois velhos.'
      ],
      op: [
        { t: 'Ajudar a erguer uma palafita nova (30 po)', se: { ouro: 30 }, mostrar: 'Precisa de 30 po.', fx: [{ ouro: -30 }, { rep: 'povo', v: 1 }, { dias: 1 }], ir: 'ajuda' },
        { t: 'Contar quem realmente roubava os mortos', se: { flag: 's_covas_nome' }, ir: 'verdade' },
        { t: 'Seguir caminho', fim: true },
        { t: 'Dizer que sente muito e seguir caminho', fim: true }
      ]
    },
    ajuda: {
      txt: 'Um dia inteiro de lama até os joelhos, estacas e cordas. No fim, a halfling oferece um prato de enguia e diz o nome dos pais. É tudo o que ela pode pagar, e é bastante.',
      fx: [{ xp: 25 }],
      op: [
        { t: 'Comer a enguia em silêncio, ao lado dela', fx: [{ cura: '1d4', em: 'todos' }], fim: true },
        { t: 'Recusar o prato: ela precisa mais', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    verdade: {
      txt: 'Ela escuta até o fim. Depois volta para a rede. — Saber não traz ninguém de volta. Mas obrigado por não deixar que digam que fomos nós.',
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Deixar que ela volte à rede', fim: true },
        { t: 'Dizer o nome do culpado alto, para o Charco inteiro ouvir', fim: true }
      ]
    }
  }
});

C.acao('vau_lapides', { t: 'Falar com Padre Doroteu sobre as covas abertas', cena: 's_covas_ini', missao: 's_covas', se: { missao: 's_covas', estado: 'nova' }, ico: 'fala' });
C.acao('cemiterio_velho', { t: 'Examinar as covas recém-abertas', cena: 's_covas_achado', missao: 's_covas', se: { missao: 's_covas', estado: 'nova' }, ico: 'olho' });
C.acao('cemiterio_velho', { t: 'Procurar pistas entre as covas abertas', cena: 's_covas_campo', missao: 's_covas', se: { missao: 's_covas', etapa: 0 }, ico: 'olho' });
C.acao('cemiterio_velho', { t: 'Vigiar o campo durante a noite', cena: 's_covas_noite', missao: 's_covas', se: { missao: 's_covas', etapa: 1 }, ico: 'olho' });
C.acao('vau_lapides', { t: 'Bater à porta de Brás Lodeiro', cena: 's_covas_bras', missao: 's_covas', se: { missao: 's_covas', etapa: 2 }, ico: 'porta' });
C.chegada('charco_juncos', { cena: 's_covas_cinzas', se: { flag: 's_covas_charco' }, uma: true });
C.rumor({ reg: 'brumafunda', txt: 'Em Vau-das-Lápides as covas do Campo dos Sem-Lápide amanhecem abertas. O padre jura que não foram os mortos que saíram.', se: { missao: 's_covas', estado: 'nova' } });

/* ---------- A Hospitalidade de Três Poços — mistério sobrenatural (nível 2) ---------- */
C.pnj('s_tilde', { n: 'Mãe Tilde', desc: 'Matriarca de Três Poços. Dá caldo quente aos viajantes e depois os amarra na Pedra da Oferenda.' });
C.pnj('s_nisia', { n: 'Nísia', desc: 'Neta de Tilde. Corta as cordas que a avó amarrou, e sabe o que isso vai custar.' });
C.pnj('s_fubi', { n: 'Fubi Juncal', desc: 'Arpoador halfling do Charco dos Juncos. O primo dele pegou a estrada da turfa e não chegou.' });
C.monstro('s_aldeao', { n: 'Aldeão de Três Poços', tipo: 'humanoide', nd: '1/8', ca: 10, pv: 9, m: [1, 0, 1, 0, 0, 0],
  ac: [{ n: 'Foice de Turfa', a: 3, d: '1d6+1', t: 'cort' }], ouro: '1d4' });
C.monstro('s_pastor_nevoa', { n: 'Pastor da Névoa', tipo: 'morto-vivo', nd: '2', ca: 12, pv: 52, m: [2, 0, 3, -1, 2, 1], res: ['necro'], imu: ['ven'], cimu: ['envenenado', 'amedrontado'], chefe: 1,
  ac: [{ n: 'Cajado de Junco', a: 4, d: '1d8+2', t: 'cont', c: ['caido', 1, 'for', 12] }, { n: 'Chamado da Névoa', sv: 'sab', cd: 12, alvos: 2, c: ['amedrontado', 1], rec: 5, magia: 1 }],
  ouro: '2d10', desc: 'O primeiro estrangeiro que Três Poços entregou ao brejo. Voltou conduzindo os outros.' });

C.missao('s_tres_pocos', {
  n: 'A Hospitalidade de Três Poços', tipo: 'secundaria', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Uma aldeia de cortadores de turfa não perde ninguém para os mortos há vinte anos. Os viajantes que dormem lá, sim.',
  etapas: ['Passar a noite em Três Poços.', 'Sobreviver à Pedra da Oferenda.', 'Decidir o que fazer com Três Poços e com o trato.']
});

C.cena('s_pocos_charco', {
  t: 'O Primo de Fubi',
  nos: {
    ini: {
      txt: [
        'Fubi Juncal limpa um arpão de osso na porta da Rã Afogada. É pequeno, queimado de sol e não ri, o que num halfling do Charco já é sinal de luto.',
        '— Meu primo Lalo pegou a estrada da turfa para vender enguia no Porto dos Ossos. Faz duas luas. Os de Três Poços dizem que foi a névoa. — Ele cospe na água. — Engraçado. A névoa leva gente do Charco, leva gente do Porto, leva mascate, leva soldado. De Três Poços, nunca leva ninguém.',
        '— Ele usava um colar de dentes de peixe. Quem achar o colar ganha trinta peças. Quem achar o Lalo ganha minha gratidão pelo resto da vida.'
      ],
      op: [
        { t: 'Pegar a estrada da turfa', fx: [{ flag: 's_pocos_fubi' }], cena: 's_pocos_estrada' },
        { t: 'Prometer pensar no assunto', fim: true }
      ]
    }
  }
});

C.cena('s_pocos_estrada', {
  t: 'A Estrada da Turfa',
  nos: {
    ini: {
      txt: [
        'A estrada da turfa corre entre poças pretas que refletem um céu sem cor. O sol já está baixo e a névoa sobe do brejo devagar, como água enchendo uma bacia.',
        'Uma velha empurra um carrinho de turfa e para ao ver gente na estrada. Tem as mãos rachadas e um sorriso de avó.',
        '— Vai escurecer, e a névoa aqui não perdoa ninguém. Três Poços fica logo ali. Tem caldo, tem fogo, tem cama seca. Lá a gente não deixa ninguém dormir na estrada.',
        'Ela se chama Tilde. Diz o nome como quem oferece a mão.'
      ],
      op: [
        { t: 'Aceitar o convite', fx: [{ missao: 's_tres_pocos', etapa: 0 }], cena: 's_pocos_noite' },
        { t: 'Olhar a aldeia com atenção antes de aceitar', teste: { per: 'intuicao', cd: 13 }, ok: 'desconfia', falha: 'nada' },
        { t: 'Agradecer e seguir viagem no escuro', fim: true }
      ]
    },
    desconfia: {
      txt: [
        'Três Poços é limpa demais para uma aldeia de turfa. As cordas penduradas nos galpões são novas. E onde toda aldeia de Brumafunda tem um cemitério cheio de pregos, Três Poços tem um pasto. Nenhuma cruz. Nenhuma cova recente.',
        'Vinte anos sem enterrar ninguém, num pântano onde a terra devolve os mortos. Tilde continua sorrindo.'
      ],
      fx: [{ flag: 's_pocos_desconfia' }],
      op: [
        { t: 'Aceitar mesmo assim, de olhos abertos', fx: [{ missao: 's_tres_pocos', etapa: 0 }], cena: 's_pocos_noite' },
        { t: 'Ir embora', fim: true }
      ]
    },
    nada: {
      txt: 'Uma aldeia pobre e arrumada, com fumaça saindo das chaminés e cheiro de cebola. Uma criança acena de uma janela.',
      op: [
        { t: 'Aceitar o convite', fx: [{ missao: 's_tres_pocos', etapa: 0 }], cena: 's_pocos_noite' },
        { t: 'Ir embora', fim: true }
      ]
    }
  }
});

C.cena('s_pocos_noite', {
  t: 'Caldo e Sidra',
  nos: {
    ini: {
      txt: [
        'O salão comunal de Três Poços cheira a turfa queimando e a caldo de enguia. Trinta pessoas comem em silêncio e olham para os hóspedes com uma gentileza atenta, como quem olha o tempo antes de sair.',
        'As crianças são mandadas para a cama cedo. Uma moça de cabelo trançado serve sidra quente e não levanta os olhos. É Nísia, neta de Tilde.',
        'Tilde ergue a caneca. — Aos de fora. Que a névoa respeite quem a gente respeita.'
      ],
      extra: [{ se: { flag: 's_pocos_fubi' }, txt: 'No pescoço de um dos homens, meio escondido pela gola, há um colar de dentes de peixe.' }],
      op: [
        { t: 'Beber a sidra com os anfitriões', teste: { sv: 'con', cd: 12, quem: 'todos' }, ok: 'acordados', falha: 'amarrados' },
        { t: 'Fingir que bebe e derramar a sidra no chão de terra', se: { flag: 's_pocos_desconfia' }, teste: { per: 'prestidigitacao', cd: 12 }, ok: 'acordados', falha: 'amarrados' },
        { t: 'Recusar a sidra e pedir água', ir: 'agua' },
        { t: 'Perguntar ao homem de onde veio o colar de dentes de peixe', se: { flag: 's_pocos_fubi' }, ir: 'colar' }
      ]
    },
    agua: {
      txt: 'Tilde insiste: água daqui é de brejo, dá febre. Depois dá de ombros e traz um jarro. A noite passa em camas secas, como prometido. Até a meia-noite.',
      op: [
        { t: 'Dormir com a arma ao alcance da mão', ir: 'acordados' },
        { t: 'Revezar a vigília até de madrugada', ir: 'acordados' }
      ]
    },
    colar: {
      txt: [
        'O homem fica branco. Tilde responde por ele, rápido demais: — Comprou de um mascate. Coisa barata.',
        'Ninguém mais come. Uma cadeira arrasta. Os homens se levantam devagar, e alguns já têm corda na mão.'
      ],
      op: [
        { t: 'Levantar também, devagar', ir: 'acordados' },
        { t: 'Perguntar o nome do mascate, sorrindo', ir: 'acordados' },
        { t: 'Pôr a mão na arma', ir: 'acordados' }
      ]
    },
    acordados: {
      txt: [
        'A porta range. Seis homens com cordas e um lampião, e atrás deles Tilde, com o mesmo sorriso de avó.',
        '— Não é nada pessoal — ela diz. — É a lua nova. Ou são os de fora, ou são os nossos. E as crianças dormem aqui do lado.'
      ],
      op: [
        { t: 'Lutar contra os aldeões', luta: { inim: [['s_aldeao', 6]], ok: 'caidos' } },
        { t: 'Encostar uma lâmina no pescoço de Tilde e exigir a verdade', teste: { per: 'intimidacao', cd: 12 }, ok: 'verdade', falha: 'briga' },
        { t: 'Deixar-se amarrar, para ver aonde eles levam os de fora', ir: 'amarrados' }
      ]
    },
    briga: {
      txt: 'Tilde não se assusta com lâmina. Já viu coisa pior toda lua nova. — Segurem — ela diz, e os homens avançam.',
      op: [{ t: 'Lutar contra os aldeões', luta: { inim: [['s_aldeao', 6]], ok: 'caidos' } },
        { t: 'Recuar até a parede e deixar que amarrem', ir: 'amarrados' }]
    },
    caidos: {
      txt: 'Os homens de Três Poços estão no chão, gemendo ou quietos demais. Cortadores de turfa não sabem lutar. Sabem amarrar. Tilde se ajoelha no meio deles e começa a falar antes que alguém pergunte.',
      op: [
        { t: 'Amarrar os homens com as próprias cordas deles', ir: 'verdade' },
        { t: 'Estancar o sangue dos feridos antes de ouvir', fx: [{ rep: 'povo', v: 1 }], ir: 'verdade' },
        { t: 'Mandar Tilde falar logo', ir: 'verdade' }
      ]
    },
    verdade: {
      txt: [
        '— Vinte anos atrás os mortos do brejo vinham toda noite. Levaram meu marido, meus dois filhos, metade da aldeia. Então apareceu um pastor perdido na névoa, procurando as ovelhas. Bateu na minha porta. Eu dei caldo para ele.',
        '— Depois amarrei ele na Pedra. Os mortos levaram o pastor e passaram longe da aldeia. Na lua seguinte, voltaram com ele na frente, e ele parou na Pedra e esperou. Entendemos o trato.',
        '— Um de fora por lua nova. Vinte anos. Nenhuma criança nossa foi para a turfa. — Ela olha nos olhos de quem a segura. — Quem quiser que faça a conta e me diga que faria diferente.'
      ],
      fx: [{ flag: 's_pocos_verdade' }],
      op: [
        { t: 'Ir até a Pedra e esperar o Pastor', fx: [{ missao: 's_tres_pocos', etapa: 1 }], cena: 's_pocos_pedra' },
        { t: 'Amarrar Tilde na Pedra, no lugar dos de fora', fx: [{ trevas: 1, em: 'escolher' }, { flag: 's_pocos_tilde_pedra' }, { missao: 's_tres_pocos', etapa: 1 }], cena: 's_pocos_pedra' }
      ]
    },
    amarrados: {
      txt: [
        'O mundo volta aos pedaços: frio, corda molhada, o cheiro de turfa podre. Há uma laje de pedra debaixo das costas e argolas de ferro nos pulsos. A névoa está tão perto que dá para senti-la entrar pelo nariz.',
        'Longe, no brejo, um cincerro sem badalo balança e não faz barulho, e mesmo assim dá para ouvir.',
        'Uma mão segura um pulso. Uma faca de cortar turfa serra a corda. É Nísia, com o rosto molhado de chuva ou de choro. — Vó vai saber que fui eu — ela diz. — Não importa. Eu cansei de contar os de fora.'
      ],
      fx: [{ flag: 's_pocos_nisia' }, { missao: 's_tres_pocos', etapa: 1 }],
      op: [{ t: 'Levantar da Pedra', cena: 's_pocos_pedra' },
        { t: 'Tirar a faca da mão de Nísia e pôr-se na frente dela', cena: 's_pocos_pedra' },
        { t: 'Agradecer a Nísia em voz baixa', cena: 's_pocos_pedra' }]
    }
  }
});

C.cena('s_pocos_pedra', {
  t: 'A Pedra da Oferenda',
  nos: {
    ini: {
      txt: [
        'A Pedra da Oferenda é uma laje plana no meio do brejo, com argolas de ferro gastas de tanto uso. Em volta, na turfa, aparecem ossos que não são de bicho: costelas, uma bota, uma fivela de soldado.',
        'A névoa se abre como uma cortina. Os mortos vêm em fila, de cabeça baixa, como ovelhas. São dezenas. Atrás deles caminha um homem afogado, alto e magro, com um cajado de junco e um cincerro sem badalo no pescoço.',
        'O Pastor para a dez passos e olha para a pedra. Parece cansado.'
      ],
      extra: [
        { se: { flag: 's_pocos_nisia' }, txt: 'Nísia não fugiu. Ficou atrás, com a faca de turfa na mão, tremendo tanto que a lâmina tilinta na fivela do cinto.' },
        { se: { flag: 's_pocos_tilde_pedra' }, txt: 'Tilde está amarrada na laje, com a boca firme. Não pede nada. Sabe que não tem esse direito.' },
        { se: { aspecto: 'desalento', v: 'destruido' }, txt: 'Desde que o Menino Cinzento deixou de existir, a névoa de Brumafunda perdeu o peso. Mesmo assim o Pastor veio. Trato não precisa de tristeza para ser cumprido.' }
      ],
      op: [
        { t: 'Enfrentar o Pastor e o rebanho dele', luta: { inim: [['s_pastor_nevoa', 1], ['inquieto', 3]], ok: 'vencido', fuga: 'fuga' } },
        { t: 'Falar com o Pastor', teste: { per: 'religiao', cd: 13 }, ok: 'conversa', falha: 'surdo' },
        { t: '[Clérigo] Erguer o símbolo sagrado e mandar o rebanho de volta à lama', se: { classe: 'clerigo' }, ir: 'fe' },
        { t: '[Paladino] Erguer o símbolo sagrado e mandar o rebanho de volta à lama', se: { classe: 'paladino' }, ir: 'fe' },
        { t: 'Deixar o Pastor levar Tilde', se: { flag: 's_pocos_tilde_pedra' }, ir: 'tilde' }
      ]
    },
    fe: {
      txt: 'A luz não é forte, mas é teimosa. Os mortos do rebanho param, baixam a cabeça e voltam para a névoa, um a um, como ovelhas que ouvem outro dono. Só o Pastor fica, apoiado no cajado.',
      op: [
        { t: 'Enfrentar o Pastor sozinho', luta: { inim: [['s_pastor_nevoa', 1]], ok: 'vencido', fuga: 'fuga' } },
        { t: 'Falar com ele agora que está sozinho', ir: 'conversa' }
      ]
    },
    surdo: {
      txt: 'O Pastor não escuta, ou não acredita. Ergue o cajado, e o cincerro sem badalo balança. O rebanho inteiro levanta a cabeça.',
      op: [{ t: 'Lutar', luta: { inim: [['s_pastor_nevoa', 1], ['inquieto', 3]], ok: 'vencido', fuga: 'fuga' } },
        { t: 'Correr de volta para a aldeia', ir: 'fuga' }]
    },
    conversa: {
      txt: [
        'O Pastor fala com a boca cheia de água de brejo.',
        '— Eu era de fora também. Procurava duas ovelhas. Bati na porta da velha e ela me deu caldo. Depois acordei na pedra. — Ele mexe no cincerro. — Os mortos me levaram, e eu continuei fazendo o que sabia fazer: conduzir. Levo o rebanho para longe da aldeia. Ela me dá um de fora por lua. Foi ela que ofereceu. Eu só aceitei.',
        '— Em vinte anos ninguém perguntou meu nome.'
      ],
      op: [
        { t: 'Perguntar o nome dele e prometer enterrá-lo de frente, sem pregos', ir: 'enterro' },
        { t: 'Exigir que ele devolva os de fora que levou', teste: { per: 'persuasao', cd: 14 }, ok: 'ossos', falha: 'surdo' },
        { t: 'Acabar com ele enquanto está distraído', luta: { inim: [['s_pastor_nevoa', 1], ['inquieto', 2]], ok: 'vencido', fuga: 'fuga' } }
      ]
    },
    ossos: {
      txt: 'O Pastor aponta a turfa em volta da Pedra com o cajado. — Estão aqui. Todos. Nunca saíram. Eu não como ninguém. Só ando com eles. — Ele se senta na pedra. — Agora pergunte meu nome.',
      op: [
        { t: 'Perguntar o nome dele', ir: 'enterro' },
        { t: 'Prometer que os ossos da turfa também vão ser enterrados', ir: 'enterro' }
      ]
    },
    enterro: {
      txt: [
        '— Elias — ele diz. — Elias, filho de Joana, do Porto dos Ossos.',
        'Ele mesmo se deita na turfa ao lado da Pedra. A cova é rasa e a água sobe nela, mas é feita com cuidado: de frente para o céu, sem pregos, com o nome dito em voz alta três vezes.',
        'Quando a última pá de turfa cai, o cincerro faz barulho pela primeira vez. Os mortos do rebanho se espalham pela névoa, sem rumo, sem pastor.'
      ],
      fx: [{ flag: 's_pocos_enterrado' }, { missao: 's_tres_pocos', etapa: 2 }, { rep: 'igreja', v: 1 }],
      op: [{ t: 'Voltar a Três Poços ao amanhecer', cena: 's_pocos_aurora' },
        { t: 'Ficar um pouco ao lado da cova antes de voltar', cena: 's_pocos_aurora' },
        { t: 'Pendurar o cincerro de Elias numa estaca, como marco', cena: 's_pocos_aurora' }]
    },
    tilde: {
      txt: [
        'O Pastor olha longamente para a velha amarrada. — Ela é de dentro — ele diz. — O trato era com os de fora.',
        'Mesmo assim, ele solta as argolas com a mão afogada e a ergue no colo como quem carrega uma ovelha doente. Tilde não grita. O rebanho se fecha em volta dos dois, e a névoa leva tudo.',
        'Trato quebrado por quem fez. Os mortos não voltam a parar na Pedra.'
      ],
      fx: [{ flag: 's_pocos_tilde_dada' }, { missao: 's_tres_pocos', etapa: 2 }],
      op: [{ t: 'Voltar a Três Poços ao amanhecer', cena: 's_pocos_aurora' },
        { t: 'Não olhar para trás', cena: 's_pocos_aurora' },
        { t: 'Dizer o nome de Tilde em voz alta para a névoa', cena: 's_pocos_aurora' }]
    },
    vencido: {
      txt: 'O Pastor cai de joelhos na turfa e a água do brejo sai da boca dele como de uma jarra virada. O cincerro rola até a Pedra. Sem quem os conduza, os mortos do rebanho se espalham pela névoa, sem rumo e sem trato.',
      fx: [{ flag: 's_pocos_pastor_morto' }, { missao: 's_tres_pocos', etapa: 2 }],
      op: [{ t: 'Voltar a Três Poços ao amanhecer', cena: 's_pocos_aurora' },
        { t: 'Pegar o cincerro do Pastor', cena: 's_pocos_aurora' },
        { t: 'Cravar o cajado de junco na turfa, como marco', cena: 's_pocos_aurora' }]
    },
    fuga: {
      txt: 'A corrida pela turfa termina nas primeiras casas de Três Poços, com o rebanho para trás. O Pastor não segue. Ele nunca entra na aldeia. Não faz parte do trato.',
      fx: [{ flag: 's_pocos_fugiu' }, { missao: 's_tres_pocos', etapa: 2 }],
      op: [{ t: 'Esperar o amanhecer', cena: 's_pocos_aurora' },
        { t: 'Bater nas portas e acordar a aldeia', cena: 's_pocos_aurora' },
        { t: 'Sentar no chão da rua e esperar o dia', cena: 's_pocos_aurora' }]
    }
  }
});

C.cena('s_pocos_aurora', {
  t: 'Três Poços ao Amanhecer',
  nos: {
    ini: {
      txt: [
        'O sol nasce cinza sobre Três Poços. As pessoas saem das casas e param na porta, olhando para quem voltou da Pedra. Nunca ninguém voltou.',
        'Uma mãe puxa os filhos para dentro. Um velho se benze ao contrário, à moda de Brumafunda, para afastar morto.'
      ],
      extra: [
        { se: { ou: [{ flag: 's_pocos_pastor_morto' }, { flag: 's_pocos_enterrado' }, { flag: 's_pocos_tilde_dada' }] }, txt: 'Sem o Pastor, ninguém conduz os mortos do brejo para longe. Na próxima noite eles virão, sem ordem e sem trato.' },
        { se: { flag: 's_pocos_fugiu' }, txt: 'O trato continua de pé. Na próxima lua nova, alguém de fora vai acordar na Pedra.' },
        { se: { flag: 's_pocos_nisia' }, txt: 'Nísia está ao lado dos estrangeiros. A aldeia inteira olha para ela como quem olha para uma morta.' }
      ],
      op: [
        { t: 'Encarar quem olha', ir: 'hub' },
        { t: 'Procurar Tilde com os olhos', ir: 'hub' },
        { t: 'Pedir água, a primeira coisa que se pede ao voltar', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'O que fazer com Três Poços?',
      op: [
        { t: 'Exigir tudo o que a aldeia tirou dos de fora', se: { semFlag: 's_pocos_bolsa' }, fx: [{ flag: 's_pocos_bolsa' }], ir: 'bolsa' },
        { t: 'Ficar uma noite e ajudar a aldeia a segurar os mortos sem pastor', se: { ou: [{ flag: 's_pocos_pastor_morto' }, { flag: 's_pocos_enterrado' }, { flag: 's_pocos_tilde_dada' }] }, ir: 'noite' },
        { t: 'Voltar à Pedra com a luz do dia e terminar o que começou', se: { flag: 's_pocos_fugiu' }, cena: 's_pocos_pedra' },
        { t: 'Levar a verdade ao Charco dos Juncos e deixar os halflings decidirem', ir: 'charco' },
        { t: 'Ir embora e deixar Três Poços entregue à névoa que alimentou', fx: [{ trevas: 1, em: 'escolher' }], ir: 'abandonada' }
      ]
    },
    bolsa: {
      txt: 'Debaixo do assoalho da casa de Tilde há um baú: bolsas de viajante, botas boas, um anel de soldado, setenta peças em moedas de quatro impérios. Vinte anos de hóspedes.',
      extra: [{ se: { flag: 's_pocos_fubi' }, txt: 'No fundo do baú, junto com as outras coisas, está o colar de dentes de peixe de Lalo.' }],
      fx: [{ ouro: 70 }],
      op: [
        { t: 'Guardar tudo na mochila', ir: 'hub' },
        { t: 'Jogar o anel de soldado aos pés de Tilde', ir: 'hub' }
      ]
    },
    noite: {
      txt: 'Na noite seguinte, eles vêm. Não em fila, como ovelhas, mas espalhados, famintos, batendo nas portas que vinte anos de trato deixaram sem tranca.',
      op: [{ t: 'Defender Três Poços', luta: { inim: [['inquieto', 4], ['sombra', 1]], ok: 'defendida', fuga: 'abandonada' } },
        { t: 'Desistir da aldeia antes que seja tarde', fx: [{ trevas: 1, em: 'escolher' }], ir: 'abandonada' }]
    },
    defendida: {
      txt: [
        'De manhã, há mortos espalhados pela rua e nenhum vivo entre eles. Três Poços aprende a pregar tornozelos, como o resto de Brumafunda. Vai enterrar gente de agora em diante. É o preço de não entregar ninguém.',
        'Nísia passa o dia raspando nomes na pedra do poço do meio: todos os de fora de que ela se lembra. Ninguém a ajuda. Ninguém a impede.'
      ],
      extra: [{ se: { flag: 's_pocos_fubi' }, txt: 'Fubi Juncal recebe o colar do primo com as duas mãos e paga as trinta peças sem dizer palavra.' }],
      fx: [{ rep: 'povo', v: 1 }, { missao: 's_tres_pocos', fim: 'concluida' }, { xp: 200 }],
      op: [
        { t: 'Ajudar Nísia a raspar os nomes no poço', fx: [{ rep: 'igreja', v: 1 }], fim: true },
        { t: 'Ir embora antes que a aldeia agradeça', fim: true }
      ]
    },
    charco: {
      txt: [
        'Os halflings do Charco chegam no dia seguinte com arpões e redes. Escutam a história em silêncio. A lei do Charco é curta: quem afoga, é afogado.',
        'Levam Tilde e os seis homens das cordas até a água funda. Levam também as crianças de Três Poços, mas para as palafitas, onde vão aprender a pescar mortos com arpão. A aldeia fica vazia antes da lua nova.'
      ],
      extra: [
        { se: { flag: 's_pocos_tilde_dada' }, txt: 'Tilde não está entre eles. A névoa já cobrou a parte dela.' },
        { se: { flag: 's_pocos_nisia' }, txt: 'Nísia vai junto com as crianças. Fubi Juncal pede que ela seja poupada, e é. Ninguém de Três Poços se despede dela.' },
        { se: { flag: 's_pocos_fubi' }, txt: 'Fubi paga as trinta peças prometidas e fica com o colar do primo na mão o caminho inteiro de volta.' }
      ],
      fx: [{ rep: 'povo', v: 1 }, { ouro: 30 }, { missao: 's_tres_pocos', fim: 'concluida' }, { xp: 200 }],
      op: [
        { t: 'Acompanhar as crianças até as palafitas', fim: true },
        { t: 'Não ficar para ver a água funda', fim: true }
      ]
    },
    abandonada: {
      txt: [
        'Três Poços fica para trás com as portas abertas.',
        'Um mês depois, um mascate conta na estrada que passou pela aldeia da turfa e não achou ninguém: caldeirões frios, camas feitas, uma pedra no poço do meio com nomes raspados pela metade.'
      ],
      fx: [{ flag: 's_pocos_vazia' }, { missao: 's_tres_pocos', fim: 'concluida' }, { xp: 200 }],
      op: [
        { t: 'Não voltar a pensar em Três Poços', fim: true },
        { t: 'Contar ao mascate o que a aldeia fazia', fim: true }
      ]
    }
  }
});

C.acao('charco_juncos', { t: 'Perguntar pelos viajantes que somem na estrada da turfa', cena: 's_pocos_charco', missao: 's_tres_pocos', se: { missao: 's_tres_pocos', estado: 'nova' }, ico: 'fala' });
C.evento({ id: 's_ev_tres_pocos', reg: 'brumafunda', p: 2, se: { missao: 's_tres_pocos', estado: 'nova' }, cena: 's_pocos_estrada', uma: true });
C.rumor({ reg: 'brumafunda', txt: 'Na estrada da turfa, entre o Charco e o Porto dos Ossos, viajantes somem. Os de Três Poços dizem que é a névoa. A névoa nunca leva ninguém de Três Poços.', se: { missao: 's_tres_pocos', estado: 'nova' } });

/* ---------- O Livro dos Corvos — pacto com algo antigo (nível 3, solo) ----------
   Os corvos do moinho contam os vivos: uma pessoa sozinha eles contam e esquecem; duas já é conta, e conta eles gritam. */
C.pnj('s_rosa', { n: 'Rosa Tecedeira', desc: 'Viúva e tecelã de Vau-das-Lápides. Tem sete dias de vida, porque um homem rico pagou para não ter.' });
C.pnj('s_ataulfo', { n: 'Ataulfo Moenda', desc: 'Moleiro do Moinho dos Corvos. Lê o livro do Contador e vende trocas de nome.' });
C.monstro('s_corvos', { n: 'Revoada de Corvos', tipo: 'fera', nd: '1/4', ca: 12, pv: 18, m: [-2, 2, 0, -3, 1, -3], res: ['cort', 'perf', 'cont'],
  ac: [{ n: 'Bicadas', a: 4, d: '2d4', t: 'perf' }], ouro: '0' });
C.monstro('s_contador', { n: 'O Contador', tipo: 'monstruosidade', nd: '1', ca: 12, pv: 38, m: [0, 2, 1, 3, 3, 1], cimu: ['amedrontado'], chefe: 1,
  ac: [{ n: 'Bico de Ferro', a: 4, d: '1d8+2', t: 'perf' }, { n: 'Contar os Dias', sv: 'sab', cd: 12, alvos: 1, d: '2d6', t: 'psi', meia: 1, rec: 5, magia: 1 }],
  ouro: '0', desc: 'Um corvo velho do tamanho de um homem sentado. Contava os mortos para uma senhora que ninguém mais vê, e nunca recebeu ordem de parar.' });
C.efeito('s_conta_fechada', { n: 'Conta Fechada', d: 'Você deu um ano ao Contador. Os corvos sabem seu nome e avisam o que vem. Vantagem em Percepção.', vantPer: ['percepcao'] });

C.missao('s_corvos', {
  n: 'O Livro dos Corvos', tipo: 'secundaria', reg: 'brumafunda', nv: 3, grupo: 'solo',
  desc: 'O nome de Rosa Tecedeira está no livro do Moinho dos Corvos. Alguém pagou para que estivesse.',
  etapas: ['Subir ao Moinho dos Corvos à noite, sem companhia.', 'Decidir o que fazer com o nome de Rosa no Livro dos Corvos.', 'Acertar contas com o moleiro Ataulfo.']
});

C.cena('s_corvos_rosa', {
  t: 'Sete Dias',
  nos: {
    ini: {
      txt: [
        'Rosa Tecedeira chora na porta do Caixão Sorridente sem fazer barulho, do jeito que se aprende a chorar numa vila de coveiros. Tem quarenta anos, dedos cheios de calo de tear e um papel na mão.',
        '— O filho do moleiro sabe ler. Ele copiou para mim. Está no livro dos corvos: Rosa Tecedeira, sete dias. — Ela aperta o papel. — Semana passada o livro dizia Fabrício Lume. O mercador de lã. O menino viu o moleiro riscar e escrever meu nome por cima. Viu o mercador pagar.',
        '— Ninguém sobe no moinho à noite. Os corvos contam. Um, eles contam e esquecem. Dois já é conta, e conta eles gritam. E aí o moleiro solta os cães.'
      ],
      op: [
        { t: 'Prometer subir ao moinho sem companhia', fx: [{ missao: 's_corvos', etapa: 0 }], ir: 'aceita' },
        { t: '[Coveiro de Brumafunda] Perguntar o que os velhos coveiros contam do moinho', se: { antecedente: 'coveiro' }, ir: 'lenda' },
        { t: 'Perguntar na taverna o que sabem do moleiro', teste: { per: 'persuasao', cd: 12 }, ok: 'taverna', falha: 'taverna_nada' },
        { t: 'Dizer que não há nada a fazer', fim: true }
      ]
    },
    lenda: {
      txt: [
        'Os velhos coveiros chamam a coisa do moinho de Contador. Dizem que a morte, antigamente, tinha quem fizesse as contas dela, e que um dia a senhora sumiu e o contador continuou contando, porque ninguém mandou parar.',
        'Dizem também que ele gosta de pão de centeio, e que os moleiros antigos deixavam uma fatia na escada para passar sem ser contados.'
      ],
      fx: [{ flag: 's_corvos_lenda' }],
      op: [
        { t: 'Prometer subir ao moinho sem companhia', fx: [{ missao: 's_corvos', etapa: 0 }], ir: 'aceita' },
        { t: 'Dizer que não há nada a fazer', fim: true }
      ]
    },
    taverna: {
      txt: 'O taverneiro baixa a voz. Ataulfo comprou casa nova no inverno. A família Lume também não enterrou ninguém este ano, nem a do juiz, nem a do dono do armazém. Quem morreu foi a lavadeira, o cego da ponte e os dois filhos do carroceiro.',
      fx: [{ flag: 's_corvos_suspeita' }],
      op: [
        { t: 'Prometer a Rosa subir ao moinho sem companhia', fx: [{ missao: 's_corvos', etapa: 0 }], ir: 'aceita' },
        { t: 'Dizer que não há nada a fazer', fim: true }
      ]
    },
    taverna_nada: {
      txt: 'Na taverna, ninguém fala do moleiro. Em Vau, quem fala do moinho costuma aparecer no livro.',
      op: [
        { t: 'Prometer a Rosa subir ao moinho sem companhia', fx: [{ missao: 's_corvos', etapa: 0 }], ir: 'aceita' },
        { t: 'Dizer que não há nada a fazer', fim: true }
      ]
    },
    aceita: {
      txt: 'Rosa tira do avental um carretel de linha vermelha e amarra uma volta no pulso de quem vai subir. — Para eu saber se você voltou. Quando voltar, eu corto.',
      fx: [{ log: 'Rosa Tecedeira tem sete dias. A subida ao Moinho dos Corvos precisa ser feita por uma pessoa só.' }],
      op: [
        { t: 'Prometer voltar antes do sétimo dia', fim: true },
        { t: 'Pedir a Rosa que não conte a ninguém', fim: true }
      ]
    }
  }
});

C.cena('s_corvos_subida', {
  t: 'O Moinho dos Corvos',
  nos: {
    ini: {
      txt: [
        'O moinho gira sem vento. As pás rangem num ritmo lento de respiração, e em cada pá há corvos, dezenas, empoleirados de costas para a lua. Todos viram a cabeça ao mesmo tempo quando você se aproxima.',
        'No pátio, dois cães acorrentados dormem com uma orelha em pé. Na janela de baixo, a luz de vela do moleiro. A escada interna sobe em caracol até o sótão, onde fica o livro.',
        'Você está só. Os corvos contam: um. E esperam.'
      ],
      op: [
        { t: 'Subir pela escada interna, devagar, sem ser contado duas vezes', teste: { per: 'furtividade', cd: 13 }, ok: 'sotao', falha: 'grito' },
        { t: 'Escalar as pás enquanto elas giram', teste: { per: 'atletismo', cd: 14 }, ok: 'sotao', falha: 'queda' },
        { t: 'Deixar uma fatia de pão de centeio no primeiro degrau', se: { flag: 's_corvos_lenda' }, ir: 'pao' }
      ]
    },
    pao: {
      txt: 'Um corvo desce, pega o pão e sobe de novo. Os outros se viram de costas, como se você não existisse. A escada fica livre.',
      op: [
        { t: 'Subir sem olhar para os corvos', ir: 'sotao' },
        { t: 'Agradecer baixinho ao corvo que comeu', ir: 'sotao' }
      ]
    },
    queda: {
      txt: 'A pá gira mais rápido do que parecia. Seus dedos escorregam na madeira úmida e você cai de três metros no barro do pátio. Os cães não acordam. Os corvos olham.',
      fx: [{ dano: '2d6', t: 'cont', em: 'ator' }],
      op: [{ t: 'Tentar a escada interna', teste: { per: 'furtividade', cd: 13 }, ok: 'sotao', falha: 'grito' },
        { t: 'Tentar as pás de novo, com mais cuidado', teste: { per: 'atletismo', cd: 14 }, ok: 'sotao', falha: 'grito' }]
    },
    grito: {
      txt: 'Um degrau range. Um corvo grita, e então todos gritam, um barulho de mil portas sendo arrancadas. A revoada desce sobre você em bicos e asas.',
      op: [{ t: 'Defender-se dos corvos', luta: { inim: [['s_corvos', 2]], ok: 'sotao', fuga: 'fugiu' } },
        { t: 'Correr de volta para o pátio', ir: 'fugiu' }]
    },
    fugiu: {
      txt: 'Você foge pelo pátio com sangue escorrendo das orelhas. Lá embaixo, a vela do moleiro se apaga, o que é pior do que se tivesse acendido. Será preciso tentar outra noite.',
      op: [
        { t: 'Voltar a Vau e lavar o sangue das orelhas', fim: true },
        { t: 'Esperar no mato até a vela acender de novo', fim: true }
      ]
    },
    sotao: {
      txt: [
        'O sótão é mais velho que o moinho. O chão é de pedra lisa, e o moinho foi construído em volta dela. No meio, sobre um toco, há um livro encadernado em couro preto de penas. Ao lado, uma tigela de sangue que ainda não coalhou.',
        'Atrás do livro está o Contador: um corvo do tamanho de um homem sentado, com as penas brancas de velhice e os olhos de tinta. Ele molha o bico no sangue e escreve. Não olha para você.',
        '— Um — ele diz, com a voz de um velho cansado. — Você não está no livro. Ainda.'
      ],
      fx: [{ missao: 's_corvos', etapa: 1 }],
      op: [
        { t: 'Ficar imóvel e esperar que ele fale mais', ir: 'hub' },
        { t: 'Dizer o próprio nome à coisa velha', ir: 'hub' },
        { t: 'Ir direto até o livro', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'O bico do Contador arranha o papel. O moinho respira.',
      op: [
        { t: 'Ler o livro', se: { semFlag: 's_corvos_prova' }, teste: { per: 'investigacao', cd: 13 }, ok: 'leu', falha: 'leu_mal' },
        { t: 'Perguntar ao Contador como funciona a conta', se: { semFlag: 's_corvos_ouviu' }, ir: 'fala' },
        { t: 'Decidir o que fazer com o nome de Rosa', se: { flag: 's_corvos_ouviu' }, ir: 'decisao' },
        { t: 'Atacar o Contador e queimar o livro', ir: 'queima' },
        { t: 'Descer sem mexer em nada', fx: [{ flag: 's_corvos_nada' }, { missao: 's_corvos', etapa: 2 }], ir: 'desce' }
      ]
    },
    leu: {
      txt: [
        'A letra do Contador é miúda e torta, mas legível: nomes de Vau e, ao lado, sete dias. Por cima de alguns nomes há uma segunda letra, humana, de tinta marrom. Riscos e reescritas.',
        'Onze trocas em um ano. Os nomes riscados são das famílias que têm casa de pedra. Os nomes escritos por cima são da lavadeira, do cego da ponte, dos filhos do carroceiro. A última troca é de ontem: Fabrício Lume, riscado. Rosa Tecedeira, por cima.'
      ],
      fx: [{ flag: 's_corvos_prova' }],
      op: [
        { t: 'Passar o dedo pelo nome de Rosa', ir: 'hub' },
        { t: 'Fechar o livro com nojo', ir: 'hub' }
      ]
    },
    leu_mal: {
      txt: 'A escrita do Contador dança diante dos olhos. Mas a tinta marrom de mão humana é fácil de ver: riscos, nomes por cima de nomes. Alguém mexe nesse livro com frequência.',
      fx: [{ flag: 's_corvos_prova' }],
      op: [
        { t: 'Procurar o nome de Rosa entre os riscos', ir: 'hub' },
        { t: 'Desistir da leitura e olhar o Contador', ir: 'hub' }
      ]
    },
    fala: {
      txt: [
        '— A conta precisa fechar — diz o Contador. — Sete dias antes, eu escrevo quem vai. Não me importa o nome. Me importa o número. Se um nome sai, outro entra. O moleiro traz o sangue e escolhe os nomes. Eu só conto.',
        '— Contei para ela, muito tempo. Depois cortaram ela, e ninguém veio dizer que eu podia parar. Então eu conto.',
        'Ele inclina a cabeça. — Você quer que a tecelã fique. Me dê outro nome escrito com sangue. Ou me dê um ano seu, e a conta fecha com ele.'
      ],
      fx: [{ flag: 's_corvos_ouviu' }],
      op: [
        { t: 'Perguntar se ele não está cansado', ir: 'hub' },
        { t: 'Dizer que a conta do moleiro é roubo', ir: 'hub' }
      ]
    },
    decisao: {
      txt: 'O Contador estende a pena de osso que o moleiro usa. A tigela de sangue espera.',
      op: [
        { t: 'Dar um ano da própria vida para fechar a conta de Rosa', ir: 'pacto' },
        { t: 'Riscar Rosa e escrever de volta o nome de Fabrício Lume', fx: [{ trevas: 1, em: 'lider' }, { flag: 's_corvos_fabricio' }, { missao: 's_corvos', etapa: 2 }], ir: 'escrito' },
        { t: 'Riscar Rosa e escrever o nome do moleiro Ataulfo', fx: [{ trevas: 1, em: 'lider' }, { flag: 's_corvos_ataulfo' }, { missao: 's_corvos', etapa: 2 }], ir: 'escrito' },
        { t: 'Rasgar as páginas e queimar o livro', ir: 'queima' },
        { t: 'Descer sem mexer em nada', fx: [{ flag: 's_corvos_nada' }, { missao: 's_corvos', etapa: 2 }], ir: 'desce' }
      ]
    },
    pacto: {
      txt: [
        'O Contador molha o bico no seu pulso, ao lado da linha vermelha de Rosa, e escreve seu nome na margem, com um número que você não consegue ler. Dói como uma lembrança ruim.',
        'De manhã haverá fios brancos no seu cabelo que não estavam lá. Em troca, a conta fecha. O nome de Rosa fica no livro, mas riscado pela mão do próprio Contador, e essa ele não reescreve.',
        '— Agora eu sei seu nome — ele diz. — Vou contar você direito, quando chegar a hora. Não antes.'
      ],
      fx: [{ dano: '2d6', t: 'necro', em: 'lider' }, { dom: 's_conta_fechada', em: 'lider' }, { flag: 's_corvos_ano' }, { missao: 's_corvos', etapa: 2 }, { log: 'Um ano dado ao Contador do Moinho dos Corvos.' }],
      op: [
        { t: 'Descer com a linha vermelha ainda no pulso', fim: true },
        { t: 'Perguntar quanto tempo sobrou e não esperar a resposta', fim: true }
      ]
    },
    escrito: {
      txt: [
        'A pena de osso arranha. A tinta de sangue entra no papel como se o papel tivesse sede. O Contador observa a troca sem interesse.',
        '— Fecha — ele diz. E volta a escrever.'
      ],
      op: [
        { t: 'Descer depressa, antes de mudar de ideia', fim: true },
        { t: 'Olhar o nome escrito uma última vez', fim: true }
      ]
    },
    queima: {
      txt: 'O Contador levanta a cabeça pela primeira vez. Abre as asas, e elas ocupam o sótão de parede a parede. — Sem conta — ele diz — ninguém sabe quando vai. Nem os ricos.',
      op: [{ t: 'Lutar contra o Contador', luta: { inim: [['s_contador', 1]], ok: 'queimado', fuga: 'fugiu' } },
        { t: 'Desistir e descer a escada', fx: [{ flag: 's_corvos_nada' }, { missao: 's_corvos', etapa: 2 }], ir: 'desce' }]
    },
    queimado: {
      txt: [
        'O Contador cai sobre o livro e as penas brancas se desfazem em pó de papel velho. O livro pega fogo com a vela do moleiro. Queima devagar, página por página, nome por nome.',
        'Lá fora, a revoada inteira levanta voo ao mesmo tempo e vai embora para o norte, em silêncio. As pás do moinho param. Pela primeira vez em trezentos anos, ninguém em Vau-das-Lápides sabe quem vai morrer na semana que vem.'
      ],
      fx: [{ flag: 's_corvos_queimado' }, { missao: 's_corvos', etapa: 2 }, { xp: 100 }],
      op: [
        { t: 'Ver a revoada sumir no norte', fim: true },
        { t: 'Descer antes que o moleiro suba', fim: true }
      ]
    },
    desce: {
      txt: 'Você desce a escada de costas, devagar. O Contador não diz nada. O livro continua aberto, com o nome de Rosa no fim da página e seis dias de prazo.',
      op: [
        { t: 'Contar a Rosa que não teve coragem', fim: true },
        { t: 'Não contar nada a ninguém', fim: true }
      ]
    }
  }
});

C.cena('s_corvos_moleiro', {
  t: 'A Caixa do Moleiro',
  nos: {
    ini: {
      txt: [
        'Ataulfo Moenda é gordo, com farinha nas sobrancelhas e as mãos limpas demais para um moleiro. Abre a porta com os cães na corrente e um sorriso que conhece o motivo da visita.',
        '— O moinho é meu. O que tem lá em cima também.'
      ],
      extra: [{ se: { flag: 's_corvos_ataulfo' }, txt: 'Ele ainda não sabe que o próprio nome está no livro, com sete dias de prazo.' }],
      op: [
        { t: 'Contar o que o livro mostra sobre as trocas', se: { flag: 's_corvos_prova' }, ir: 'confissao' },
        { t: 'Arrancar a verdade dele', teste: { per: 'intimidacao', cd: 13 }, ok: 'confissao', falha: 'caes' },
        { t: 'Oferecer a Ataulfo uma saída: confessar tudo ao padre', teste: { per: 'persuasao', cd: 14 }, ok: 'confissao', falha: 'caes' }
      ]
    },
    caes: {
      txt: 'Ataulfo solta a corrente. — Pega!',
      op: [{ t: 'Lutar contra os cães do moleiro', luta: { inim: [['lobo', 3]], ok: 'confissao' } },
        { t: 'Recuar e voltar outro dia', fim: true }]
    },
    confissao: {
      txt: [
        'Ataulfo abre uma caixa de madeira debaixo do balcão: cento e sessenta peças e uma lista de clientes com a letra dele. As famílias de casa de pedra estão todas lá.',
        '— O Contador precisa da conta — ele diz. — Eu só escolho quem. Antes de mim, ele escolhia sozinho, e levava criança, levava mãe com filho no peito. Eu levo quem não faz falta. {Voces} escolheria{m} melhor? — Ele cruza os braços. — A escolha é toda de {voces}, então.'
      ],
      op: [
        { t: 'Levar a lista de clientes à praça de Vau', fx: [{ rep: 'povo', v: 1 }, { flag: 's_corvos_praca' }], ir: 'praca' },
        { t: 'Entregar o dinheiro das trocas a Rosa e às famílias dos trocados', fx: [{ rep: 'povo', v: 2 }], ir: 'familias' },
        { t: 'Ficar com a caixa e deixar o moleiro com o medo', fx: [{ ouro: 160 }, { trevas: 1, em: 'escolher' }], ir: 'caixa' },
        { t: 'Matar o moleiro ali mesmo', fx: [{ trevas: 2, em: 'escolher' }], ir: 'morte' }
      ]
    },
    praca: {
      txt: [
        'A lista é lida em voz alta no pé do poste de ferro. Na mesma noite, as janelas das casas de pedra são quebradas. A de Fabrício Lume é queimada. Ninguém em Vau-das-Lápides chama isso de crime.',
        'Ataulfo é acorrentado no poste e passa três dias ouvindo os nomes dos trocados, gritados por quem os enterrou.'
      ],
      op: [
        { t: 'Ler os nomes junto com a praça', ir: 'coda' },
        { t: 'Sair antes que comecem a quebrar janelas', ir: 'coda' }
      ]
    },
    familias: {
      txt: 'Cento e sessenta peças, divididas por onze casas pobres. A lavadeira tinha uma filha. O cego da ponte tinha uma irmã. O carroceiro não quer o dinheiro e aceita assim mesmo, porque o inverno vem. Ataulfo fica com o moinho e sem freguês: ninguém mais em Vau aceita comprar uma troca.',
      op: [
        { t: 'Entregar a parte de Rosa pessoalmente', ir: 'coda' },
        { t: 'Deixar que o padre distribua o resto', ir: 'coda' }
      ]
    },
    caixa: {
      txt: 'Ataulfo assiste à caixa sair pela porta e não diz nada. O medo nos olhos dele vale alguma coisa, mas não vale uma troca. Na semana seguinte ele terá outro cliente.',
      op: [
        { t: 'Sair assobiando', ir: 'coda' },
        { t: 'Avisar que a próxima troca vai ser a última dele', ir: 'coda' }
      ]
    },
    morte: {
      txt: 'Ataulfo morre entre os sacos de farinha, com mais surpresa do que dor. Os cães uivam a noite toda. De manhã, os corvos do moinho estão pousados no telhado da casa dele, contando.',
      fx: [{ flag: 's_corvos_moleiro_morto' }],
      op: [
        { t: 'Soltar os cães antes de sair', ir: 'coda' },
        { t: 'Fechar os olhos dele', ir: 'coda' }
      ]
    },
    coda: {
      txt: 'Quando você volta, Rosa Tecedeira espera na porta da taverna com a tesoura de cortar linha na mão.',
      extra: [
        { se: { flag: 's_corvos_ano' }, txt: 'O sétimo dia passa. Rosa vive. Ela corta a linha vermelha do pulso de quem pagou e repara nos fios brancos novos, e não pergunta, e chora pela primeira vez com barulho.' },
        { se: { flag: 's_corvos_fabricio' }, txt: 'O sétimo dia passa. Rosa vive. Fabrício Lume morre engasgado com um caroço de ameixa no jantar, e a família dele não entende por que o dinheiro não funcionou desta vez.' },
        { se: { flag: 's_corvos_ataulfo' }, txt: 'O sétimo dia passa. Rosa vive. Ataulfo Moenda é encontrado no pé da escada do moinho, com o pescoço torto e os corvos em volta.' },
        { se: { flag: 's_corvos_queimado' }, txt: 'Os corvos foram embora. Rosa vive o sétimo dia, e o oitavo, e não sabe até quando. Ninguém em Vau sabe mais. Alguns dizem que é melhor assim. Os coveiros dizem que agora vão ser pegos de surpresa.' },
        { se: { flag: 's_corvos_nada' }, txt: 'No sétimo dia, Rosa Tecedeira não acorda. Morre no tear, com a lançadeira na mão, e no oitavo raspa a tampa do caixão como todo mundo em Vau. A linha vermelha continua no pulso de quem prometeu.' }
      ],
      fx: [{ missao: 's_corvos', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Estender o pulso para a tesoura de Rosa', fim: true },
        { t: 'Guardar a linha vermelha e ir embora', fim: true }
      ]
    }
  }
});

C.acao('vau_lapides', { t: 'Falar com a tecelã que chora na porta da taverna', cena: 's_corvos_rosa', missao: 's_corvos', se: { missao: 's_corvos', estado: 'nova' }, ico: 'fala' });
C.acao('moinho_corvos', { t: 'Subir ao moinho à noite, sem ninguém junto', cena: 's_corvos_subida', missao: 's_corvos', se: { missao: 's_corvos', etapa: 0 }, solo: true, ico: 'olho' });
C.acao('moinho_corvos', { t: 'Voltar ao sótão do Contador', cena: 's_corvos_subida', missao: 's_corvos', se: { missao: 's_corvos', etapa: 1 }, solo: true, ico: 'olho' });
C.acao('moinho_corvos', { t: 'Bater na porta do moleiro Ataulfo', cena: 's_corvos_moleiro', missao: 's_corvos', se: { missao: 's_corvos', etapa: 2 }, ico: 'porta' });
C.rumor({ reg: 'brumafunda', txt: 'O moinho dos corvos tem um livro com os nomes de quem morre na semana. Dizem que, pagando ao moleiro, o nome muda de dono.', se: { missao: 's_corvos', estado: 'nova' } });

/* ---------- Os Quatro Braços — julgamento (nível 2) ---------- */
C.pnj('s_odila', { n: 'Odila Ferrante', desc: 'Desertora da Paliçada de Vigia. Matou um coletor de Ferro que sangrava o irmão dela.' });
C.pnj('s_bento', { n: 'Bento Calhau', desc: 'Recruta de Ferro. Segurava as crianças enquanto o coletor tirava o sangue, e ficava com um frasco de cada dez.' });
C.pnj('s_ursulina', { n: 'Velha Ursulina', desc: 'Guardiã da Encruzilhada da Forca. Conhece a lei da estrada melhor do que qualquer império.' });

C.missao('s_quatro_bracos', {
  n: 'Os Quatro Braços', tipo: 'secundaria', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Pela lei da Encruzilhada, quem chega primeiro julga. A forca nunca fica vazia.',
  etapas: ['Ouvir a acusação contra Odila Ferrante na Encruzilhada da Forca.', 'Examinar as provas antes do pôr do sol.', 'Dar a sentença e cumpri-la.']
});

C.cena('s_bracos_ini', {
  t: 'A Lei da Encruzilhada',
  nos: {
    ini: {
      txt: [
        'A forca da Encruzilhada tem quatro braços. O de Ferro tem uma placa de metal. O da Seiva está enrolado em hera. O dos Espelhos tem um caco de vidro pregado. O do Coral, uma concha. Em três deles balançam corpos de semanas. O de Ferro está vazio, com a corda pronta.',
        'Debaixo dele, uma moça de farda rasgada está amarrada a um poste, com o rosto inchado. Um menino de uns dez anos se agarra à perna dela. Ao lado, numa carroça, um homem morto com o casaco de coletor de Ferro e uma facada no peito.',
        'Um recruta de mão enfaixada grita para quem quiser ouvir: — Desertora! Assassina! Matou o coletor Mauro Teixo na estrada para roubar a bolsa! Tem que subir!',
        'Uma velha sentada no degrau da forca cospe no chão. — Lei da Encruzilhada, mais velha que os quatro impérios: quem é pego na estrada é julgado pelos primeiros de fora que chegam. — Ela olha para quem acabou de chegar. — A vez é de {voces}.'
      ],
      op: [
        { t: 'Aceitar julgar', fx: [{ missao: 's_quatro_bracos', etapa: 0 }], cena: 's_bracos_provas' },
        { t: 'Recusar o papel de juiz', ir: 'recusa' }
      ]
    },
    recusa: {
      txt: 'Ursulina dá de ombros. — Então o próximo que passar julga. Amanhã cedo passa o sargento da Paliçada. — O recruta sorri. A moça fecha os olhos.',
      op: [
        { t: 'Seguir viagem sem olhar para a moça', fim: true },
        { t: 'Deixar o cantil com o menino antes de ir', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('s_bracos_provas', {
  t: 'As Provas da Estrada',
  nos: {
    ini: {
      txt: [
        'A moça se chama Odila Ferrante. Desertou da Paliçada de Vigia há uma lua, com o irmão menor, Dino. Não nega a facada.',
        '— Ele tirava sangue do meu irmão. Pedágio de sangue, diz a lei: uma gota por viajante, para registro. Gota não. Copo. Toda semana, de quem não podia pagar em moeda. — Ela cospe sangue. — Eu enfiei a faca nele. Faria de novo.',
        'O recruta, Bento Calhau, jura que o coletor só fazia o registro e que a moça atacou pelas costas.'
      ],
      fx: [{ missao: 's_quatro_bracos', etapa: 1 }],
      op: [
        { t: 'Perguntar a Odila por que não fugiu para mais longe', ir: 'hub' },
        { t: 'Mandar Bento calar a boca até ser chamado', ir: 'hub' },
        { t: 'Sentar no degrau ao lado de Ursulina', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'O sol desce sobre os quatro braços. Ursulina conta as horas nos dedos.',
      op: [
        { t: 'Examinar o corpo do coletor', se: { semFlag: 's_bracos_corpo' }, fx: [{ flag: 's_bracos_corpo' }], teste: { per: 'medicina', cd: 12 }, ok: 'corpo_ok', falha: 'corpo_mal' },
        { t: 'Olhar os braços do menino', se: { semFlag: 's_bracos_menino' }, fx: [{ flag: 's_bracos_menino' }], teste: { per: 'medicina', cd: 10 }, ok: 'menino_ok', falha: 'menino_mal' },
        { t: 'Pressionar o recruta Bento', se: { semFlag: 's_bracos_bento' }, fx: [{ flag: 's_bracos_bento' }], teste: { per: 'intuicao', cd: 13 }, ok: 'bento_mente', falha: 'bento_firme' },
        { t: 'Abrir a bolsa do coletor', se: { semFlag: 's_bracos_bolsa' }, fx: [{ flag: 's_bracos_bolsa' }], ir: 'bolsa' },
        { t: '[Soldado de Durnhal] Perguntar a Bento qual é a ordem exata do pedágio', se: [{ antecedente: 'soldado' }, { semFlag: 's_bracos_ordem' }], fx: [{ flag: 's_bracos_ordem' }, { soma: 's_bracos_provas', v: 1 }], ir: 'ordem' },
        { t: 'Dar a sentença', fx: [{ missao: 's_quatro_bracos', etapa: 2 }], cena: 's_bracos_sentenca' },
        { t: 'Perguntar a Ursulina como era julgado antigamente', ir: 'lei' }
      ]
    },
    corpo_ok: {
      txt: 'A facada veio de frente, entre as costelas. O coletor morreu com a própria faca na mão, ainda desembainhada pela metade. E no cinto dele, embrulhados em pano, há doze frascos de vidro cheios de sangue escuro, com etiquetas: "vendido, Botica da Seiva".',
      fx: [{ soma: 's_bracos_provas', v: 1 }],
      op: [
        { t: 'Mostrar os frascos à gente da estrada', ir: 'hub' },
        { t: 'Guardar um frasco, como prova', ir: 'hub' }
      ]
    },
    corpo_mal: {
      txt: 'Uma facada no peito, um homem morto. O corpo não conta mais do que isso.',
      op: [
        { t: 'Cobrir o rosto do morto', ir: 'hub' },
        { t: 'Desistir do corpo', ir: 'hub' }
      ]
    },
    menino_ok: {
      txt: 'Dino deixa ver os braços com a cara de quem já mostrou muitas vezes. Da dobra do cotovelo ao pulso, cortes paralelos, uns fechados, outros ainda vermelhos. Mais de vinte. Ninguém registra vinte vezes a mesma criança.',
      fx: [{ soma: 's_bracos_provas', v: 1 }],
      op: [
        { t: 'Dizer a Dino que ele foi corajoso', ir: 'hub' },
        { t: 'Mostrar os braços dele à estrada', ir: 'hub' }
      ]
    },
    menino_mal: {
      txt: 'O menino esconde os braços nas costas e se cola na irmã. Não deixa ninguém tocar.',
      op: [
        { t: 'Deixar o menino em paz', ir: 'hub' },
        { t: 'Pedir a Odila que convença o irmão', ir: 'hub' }
      ]
    },
    bento_mente: {
      txt: [
        'Bento repete a história pela terceira vez, igual, palavra por palavra, como quem decorou. Quando perguntam pela mão enfaixada, ele demora a responder.',
        'A verdade sai aos pedaços: ele segurava as crianças enquanto Mauro sangrava. De cada dez frascos, um era dele. A mão foi o menino que mordeu.'
      ],
      fx: [{ soma: 's_bracos_provas', v: 1 }, { flag: 's_bracos_bento_mentiu' }],
      op: [
        { t: 'Repetir em voz alta o que Bento confessou', ir: 'hub' },
        { t: 'Deixar Bento chorando e voltar às provas', ir: 'hub' }
      ]
    },
    bento_firme: {
      txt: 'Bento não pisca. — Eu sirvo ao Juramento. O Juramento não mente. — A marca no peito dele brilha pela gola aberta.',
      op: [
        { t: 'Dizer que o Juramento queima também quem mente', ir: 'hub' },
        { t: 'Deixar o recruta para depois', ir: 'hub' }
      ]
    },
    bolsa: {
      txt: 'Sessenta peças de prata de Ferro e um recibo dobrado: "Quarenta frascos, sangue de menor, duas peças cada. Pago. Botica da Seiva, Coração-de-Seiva." Ferro cobra pedágio. Seiva compra anos. Na Encruzilhada, os dois braços se encontram.',
      op: [
        { t: 'Ler o recibo em voz alta', ir: 'hub' },
        { t: 'Dobrar o recibo e guardar', ir: 'hub' }
      ]
    },
    ordem: {
      txt: 'A ordem do pedágio é clara, e qualquer soldado de Durnhal sabe de cor: uma gota, no dedo, com agulha. Bento gagueja. Não existe ordem de Ferro que fale em frasco.',
      op: [
        { t: 'Perguntar a Bento quem mandou usar frasco', ir: 'hub' },
        { t: 'Encarar Bento até ele baixar os olhos', ir: 'hub' }
      ]
    },
    lei: {
      txt: [
        'Ursulina mastiga o nada. — Antigamente a estrada inteira julgava junto, e a corda escolhia. Hoje cada um quer que a corda escolha o que lhe convém. A lei é a mesma. A gente é que ficou pior.'
      ],
      op: [
        { t: 'Agradecer e voltar às provas', ir: 'hub' },
        { t: 'Perguntar quantos ela já viu subir', ir: 'hub' }
      ]
    }
  }
});

C.cena('s_bracos_sentenca', {
  t: 'A Forca Nunca Fica Vazia',
  nos: {
    ini: {
      txt: [
        'Ursulina se levanta do degrau. — Lei é lei. Antes do sol cair, alguém sobe na corda. Se não for ela, é outro. A forca da Encruzilhada nunca ficou vazia e não vai ficar hoje.',
        'Os quatro braços rangem com o vento. A estrada inteira espera a sentença.'
      ],
      extra: [{ se: { cont: ['s_bracos_provas', '>=', 2] }, txt: 'Quem estava na estrada viu o mesmo que os juízes. Já não há certeza nos rostos. Há gente olhando para Bento.' }],
      op: [
        { t: 'Olhar Odila nos olhos', ir: 'escolha' },
        { t: 'Olhar a corda', ir: 'escolha' },
        { t: 'Pedir silêncio à estrada', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Qual é a sentença?',
      op: [
        { t: 'Condenar Odila: pendurá-la no braço de Ferro', se: { cont: ['s_bracos_provas', '<', 2] }, fx: [{ rep: 'ferro', v: 1 }], ir: 'odila' },
        { t: 'Condenar Odila mesmo sabendo o que o coletor fazia', se: { cont: ['s_bracos_provas', '>=', 2] }, fx: [{ rep: 'ferro', v: 1 }, { trevas: 1, em: 'escolher' }], ir: 'odila' },
        { t: 'Condenar o recruta Bento, cúmplice do coletor', se: { flag: 's_bracos_bento_mentiu' }, ir: 'bento' },
        { t: 'Pendurar o próprio coletor morto e dizer que a lei está cumprida', se: { semFlag: 's_bracos_truque' }, fx: [{ flag: 's_bracos_truque' }], teste: { per: 'persuasao', cd: 13 }, ok: 'morto', falha: 'nega' },
        { t: 'Cortar as cordas de Odila e enfrentar quem impedir', ir: 'forca_bruta' },
        { t: 'Pedir mais tempo a Ursulina', ir: 'adiar' }
      ]
    },
    nega: {
      txt: 'Ursulina ri sem dentes. — Morto não conta. Corda de forca é para quem ainda tem pescoço que sinta. — Ela volta a sentar. O sol desce mais um palmo.',
      op: [
        { t: 'Rir junto com ela', ir: 'escolha' },
        { t: 'Insistir que o morto merece mais a corda do que ela', ir: 'escolha' }
      ]
    },
    odila: {
      txt: [
        'Odila sobe sem ajuda. Não diz nada para os juízes. Para o irmão diz só: — Não olha.',
        'Ele olha. O braço de Ferro range uma vez e fica quieto.',
        'Bento leva o menino de volta para a Paliçada pela mão. — Ele tem dívida de pedágio — explica, a quem pergunta. Ninguém mais pergunta.'
      ],
      fx: [{ flag: 's_odila_morta' }, { missao: 's_quatro_bracos', fim: 'concluida' }, { xp: 150 }],
      op: [
        { t: 'Seguir Bento e o menino com os olhos até a curva', fim: true },
        { t: 'Cuspir no chão aos pés de Bento', fim: true },
        { t: 'Pagar a Bento a dívida de pedágio do menino (30 po)', se: { ouro: 30 }, fx: [{ ouro: -30 }, { rep: 'povo', v: 1 }, { flag: 's_bracos_dino_pago' }], fim: true }
      ]
    },
    bento: {
      txt: 'Bento recua até a carroça. Três recrutas que esperavam o fim do julgamento à sombra do braço de Ferro se levantam e põem a mão nas lanças. — Ninguém enforca soldado de Ferro — diz o mais velho. — Nem na Encruzilhada.',
      op: [
        { t: 'Lembrar a eles que a lei da Encruzilhada é mais velha que o Juramento', teste: { per: 'persuasao', cd: 13 }, ok: 'bento_sobe', falha: 'bento_luta' },
        { t: 'Resolver com aço', ir: 'bento_luta' }
      ]
    },
    bento_luta: {
      txt: 'As lanças baixam. A estrada abre roda.',
      op: [{ t: 'Lutar contra os recrutas', luta: { inim: [['s_recruta', 3]], ok: 'bento_sobe' } },
        { t: 'Baixar as armas e pensar outra sentença', ir: 'escolha' }]
    },
    bento_sobe: {
      txt: [
        'Bento Calhau sobe chorando e chamando a mãe. A corda não se importa. O braço de Ferro range, e a forca da Encruzilhada continua cheia.',
        'Ursulina corta as cordas de Odila com uma faca enferrujada. A moça pega o irmão no colo e vai embora pela estrada do sul sem olhar para trás.'
      ],
      fx: [{ rep: 'ferro', v: -1 }, { rep: 'povo', v: 1 }, { flag: 's_odila_livre' }],
      op: [
        { t: 'Não desviar os olhos de Bento até o fim', ir: 'final_livre' },
        { t: 'Ajudar Ursulina a cortar as cordas de Odila', ir: 'final_livre' }
      ]
    },
    morto: {
      txt: [
        'Ursulina olha o coletor morto, depois os juízes, depois a corda. Então gargalha, uma gargalhada de corvo. — Esperteza também é lei da estrada.',
        'Mauro Teixo sobe no braço de Ferro pelo pescoço já frio, com os frascos de sangue pendurados no cinto, para quem passar ver. Odila é solta.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { flag: 's_odila_livre' }],
      op: [
        { t: 'Rir junto com Ursulina', ir: 'final_livre' },
        { t: 'Pendurar os frascos de sangue bem à vista', ir: 'final_livre' }
      ]
    },
    forca_bruta: {
      txt: 'A faca corta as cordas. Ursulina não se mexe, mas três recrutas de Ferro que esperavam à sombra do braço vazio se levantam com as lanças, e Bento puxa a espada.',
      op: [{ t: 'Lutar', luta: { inim: [['s_recruta', 4]], ok: 'livres', fuga: 'fuga' } },
        { t: 'Soltar a faca e pedir calma', ir: 'escolha' }]
    },
    fuga: {
      txt: 'A fuga pela estrada leva Odila e o menino junto, puxados pelo braço. Atrás, os recrutas gritam nomes para a lista da Paliçada.',
      fx: [{ rep: 'ferro', v: -1 }, { flag: 's_odila_livre' }],
      op: [
        { t: 'Carregar Dino nas costas', ir: 'cobra' },
        { t: 'Não parar de correr até a primeira curva', ir: 'cobra' }
      ]
    },
    livres: {
      txt: 'Os recrutas ficam na poeira da Encruzilhada. Odila pega o irmão no colo. Ursulina continua sentada no degrau, olhando para o braço vazio.',
      fx: [{ rep: 'ferro', v: -1 }, { flag: 's_odila_livre' }],
      op: [
        { t: 'Perguntar a Ursulina se ela vai chamar a Paliçada', ir: 'cobra' },
        { t: 'Limpar a lâmina na farda de um recruta', ir: 'cobra' }
      ]
    },
    cobra: {
      txt: '— A forca nunca fica vazia — diz Ursulina, para ninguém. Na manhã seguinte, há um mascate pendurado no braço de Ferro. Ninguém sabe quem o julgou.',
      op: [
        { t: 'Sentir o peso do mascate na consciência', ir: 'final_livre' },
        { t: 'Dizer a Ursulina que a lei dela é uma boca que não fecha', ir: 'final_livre' }
      ]
    },
    final_livre: {
      txt: 'Antes de sumir na estrada, Odila olha para trás uma vez. A bolsa do coletor continua na carroça.',
      op: [
        { t: 'Dar a ela a bolsa do coletor', fx: [{ rep: 'povo', v: 1 }], ir: 'fim_dado' },
        { t: 'Ficar com a bolsa', fx: [{ ouro: 60 }], ir: 'fim' }
      ]
    },
    fim_dado: {
      txt: 'Odila pega as moedas sem agradecer, como quem pega o que é seu. Dino acena da curva da estrada. Os dois vão para o leste, na direção da Terra Magra.',
      fx: [{ missao: 's_quatro_bracos', fim: 'concluida' }, { xp: 150 }],
      op: [
        { t: 'Acenar de volta para Dino', fim: true },
        { t: 'Dizer a Odila que, no leste, ninguém pergunta de onde se veio', fim: true }
      ]
    },
    fim: {
      txt: 'Odila não pede nada. Vai para o leste, na direção da Terra Magra, com o irmão pela mão e o rosto ainda inchado.',
      fx: [{ missao: 's_quatro_bracos', fim: 'concluida' }, { xp: 150 }],
      op: [
        { t: 'Desejar boa estrada a Odila', fim: true },
        { t: 'Contar as moedas da bolsa e seguir', fim: true }
      ]
    },
    adiar: {
      txt: [
        'Ursulina aponta o sol com o queixo. — Peça a ele. — O sol não espera, e a estrada também não. Alguém na multidão já começou a apostar.'
      ],
      op: [
        { t: 'Voltar à sentença', ir: 'escolha' },
        { t: 'Perguntar quem está apostando, e em quem', ir: 'escolha' }
      ]
    }
  }
});

C.acao('encruzilhada', { t: 'Ver quem vai para a forca hoje', cena: 's_bracos_ini', missao: 's_quatro_bracos', se: { missao: 's_quatro_bracos', estado: 'nova' }, ico: 'caveira' });
C.rumor({ reg: 'brumafunda', txt: 'Na Encruzilhada da Forca quem chega primeiro julga. Lei velha, mais velha que os impérios. Hoje tem uma moça amarrada debaixo do braço de Ferro.', se: { missao: 's_quatro_bracos', estado: 'nova' } });
