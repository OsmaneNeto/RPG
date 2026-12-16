/* Crônicas de Vaelmor — lugares do mundo aberto, parte 19: Aelvarin (segunda leva) e o Limiar (segunda leva).
   Prefixo l_. O Ermo Branco da segunda leva fica em js/lugares_20.js.
   Missão: l_m_bodega (O Último Barril). Monstro: l_bodega_cacador. */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   AELVARIN (segunda leva)
   ====================================================================== */

/* ---------- Berçário de Seiva ---------- */
C.cena('l_bercario', {
  t: 'O Menino que Não Chora',
  nos: {
    ini: {
      txt: [
        'A casa de vidro verde fica no alto das copas, presa aos galhos por cordas de seda. Lá dentro faz o calor úmido de uma estufa e cheira a leite e a resina. Em berços de madeira clara dormem seis crianças élficas de pele luminosa e olhos abertos demais. Nenhuma chora.',
        'Sentadas ao lado dos berços estão as amas, moças humanas das aldeias do Dízimo, escolhidas pela saúde. As da frente ainda têm o cabelo castanho. As do fundo têm o cabelo branco como linho, e as mãos tremem quando ajeitam as mantas.',
        'Uma delas se levanta quando vê os estranhos. Chama-se Giesta Orvalho, tem vinte e quatro anos e cara de sessenta. Fala baixo, para não gastar.',
        '— Meus três anos acabaram na lua passada. Prometeram isenção para a minha casa e a volta para a minha filha. A Senhora Celenwe diz que o menino não aceita outro leite e que eu fico mais um ano. Mais um ano e eu não chego em casa.'
      ],
      fx: [{ flag: 'l_c_bercario' }],
      op: [
        { t: 'Falar com a Senhora Celenwe, a matrona élfica', ir: 'matrona' },
        { t: 'Prometer a Giesta tirá-la dali hoje à noite', ir: 'fuga' },
        { t: '[Elfo] Lembrar à matrona, na língua antiga, que palavra de casa élfica se cumpre', se: { raca: 'elfo' }, ir: 'convence' },
        { t: 'Dizer a Giesta que ninguém pode ter raiva de uma árvore', ir: 'recusa' }
      ]
    },
    matrona: {
      txt: [
        'Celenwe Pratafolha não levanta os olhos do berço. Fala devagar, como se cada palavra fosse um favor concedido.',
        '— A ama foi escolhida pela árvore e paga com selo dourado. O menino é Saelan, da casa Pratafolha. Ele bebe dela. Quando ele quiser outra, ela vai.',
        'Ela estende a mão branca na direção de Giesta sem olhar para ela, do jeito que se chama um cão. — Se os viajantes querem tanto a ama, que deem à casa o que a ama ainda tem. Anos. Um ano de um de vocês, e ela sai por aquela porta.'
      ],
      op: [
        { t: 'Aceitar: um herói paga um ano pela liberdade de Giesta', fx: [{ dano: '2d6', t: 'necro', em: 'escolher' }, { cond: 'envelhecido', em: 'ator' }], ir: 'paga' },
        { t: 'Argumentar que a palavra dada vale mais que a vontade de uma criança', teste: { per: 'persuasao', cd: 15 }, ok: 'convence', falha: 'recusa', falhaFx: [{ rep: 'vida', v: -1 }] },
        { t: 'Voltar mais tarde, à noite, por outro caminho', ir: 'fuga' }
      ]
    },
    paga: {
      txt: [
        'Celenwe encosta dois dedos frios na nuca de {ator}. Não dói. É como esquecer de respirar por um instante comprido. Quando ela tira a mão, {ator} tem rugas novas no canto dos olhos e um fio branco na têmpora.',
        '— Um ano — diz a matrona, e passa a língua na ponta dos dedos. Giesta já está na porta, de trouxa na mão, chorando sem barulho, como se aprende em Aelvarin.'
      ],
      fx: [{ flag: 'l_bercario_giesta' }, { rep: 'povo', v: 2 }, { trevas: -1, em: 'ator' }, { xp: 150 }, { log: 'Um ano de vida pago no Berçário de Seiva pela liberdade da ama Giesta Orvalho.' }],
      op: [
        { t: 'Acompanhar Giesta até a estrada das aldeias', fim: true },
        { t: 'Olhar uma última vez para o menino que não chora', fim: true },
        { t: 'Pedir a Giesta que diga o nome da filha, para alguém lembrar', fim: true }
      ]
    },
    convence: {
      txt: [
        'A matrona demora a responder. Quando responde, é para o berço. — A palavra de uma casa élfica se cumpre. Ela pode ir.',
        'Giesta não espera a frase acabar. Na descida pela ponte de corda, alguém começa a chorar lá em cima: um choro fino, de bicho novo, que nunca tinha saído daquela casa. Acompanha o grupo até o chão da floresta e depois para de uma vez.'
      ],
      fx: [{ flag: 'l_bercario_giesta' }, { rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }, { xp: 200 }],
      op: [
        { t: 'Seguir sem olhar para cima', fim: true },
        { t: 'Esperar o choro parar antes de seguir', fim: true }
      ]
    },
    fuga: {
      txt: [
        'À noite as amas dormem num galpão de folhas preso aos galhos, e só uma sentinela élfica passa de hora em hora pela ponte de corda. Giesta espera sentada, com a trouxa no colo. Ela quase não pesa nada.',
        'A descida pelas cordas de seda é longa. Lá embaixo, entre as raízes, os caçadores do Pouso costumam dormir com um olho aberto.'
      ],
      op: [
        { t: 'Descer com ela pelas cordas, em silêncio', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'fugiu', falha: 'pegos' },
        { t: 'Cortar a ponte de corda para atrasar a sentinela', teste: { per: 'atletismo', cd: 13 }, ok: 'fugiu', falha: 'pegos', okFx: [{ rep: 'vida', v: -1 }] },
        { t: 'Desistir e devolver Giesta ao galpão', ir: 'recusa' }
      ]
    },
    fugiu: {
      txt: [
        'Quando o dia clareia, o grupo está no chão da floresta, e Giesta está sentada numa raiz, olhando as próprias mãos. — Ninguém vai me buscar? — pergunta. Ninguém sabe responder.',
        'Ela vai para casa pelo caminho das aldeias, devagar, para gastar menos. Lá no alto, entre os vidros verdes, uma criança élfica chora pela primeira vez.'
      ],
      fx: [{ flag: 'l_bercario_giesta' }, { flag: 'l_bercario_fuga' }, { rep: 'povo', v: 2 }, { rep: 'vida', v: -2 }, { xp: 200 }],
      op: [
        { t: 'Amarrar uma fita azul no pulso de Giesta, como se faz com quem parte', fim: true },
        { t: 'Apagar os rastros da descida e sumir', fim: true }
      ]
    },
    pegos: {
      txt: [
        'Uma luz verde se acende nas copas. Dois guardiões de seiva descem pelos troncos como se o tronco fosse chão, sem pressa nenhuma. Giesta para no meio da corda e fecha os olhos.'
      ],
      op: [
        { t: 'Lutar para abrir caminho', luta: { inim: [['guardiao_seiva', 2]], ok: 'fugiu', fuga: 'recusa' } },
        { t: 'Entregar Giesta e pedir perdão à casa', fx: [{ trevas: 1, em: 'lider' }], ir: 'recusa' }
      ]
    },
    recusa: {
      txt: [
        'Giesta volta para o banco ao lado do berço. Não chora: já não gasta. Ajeita a manta do menino com as mãos que tremem e, sem olhar para ninguém, começa a cantar baixinho uma canção de aldeia, das que se cantam para os filhos.',
        'A criança élfica escuta de olhos abertos. Não é a filha dela. Nunca vai ser.'
      ],
      op: [
        { t: 'Voltar à noite, por outro caminho', ir: 'fuga' },
        { t: 'Ir embora das copas', fim: true },
        { t: 'Deixar com Giesta umas moedas para a viagem que talvez não faça (5 po)', se: { ouro: 5 }, mostrar: 'Falta ouro', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});
C.chegada('m2_bercario', { cena: 'l_bercario', uma: 1 });
C.rumor({ reg: ['aelvarin', 'ermo_branco'], txt: 'Os mineiros das Minas Brancas contam que, na encosta acima das galerias, há uma casa de vidro verde presa às árvores, onde moças humanas amamentam crianças élficas. Descem de lá três anos depois, de cabelo branco, e não falam do que viram.', se: { flag: 'l_c_minas_brancas' }, descobre: 'm2_bercario' });

/* ---------- Sedaria das Aranhas ---------- */
C.cena('l_sedaria', {
  t: 'A Corda na Cintura',
  nos: {
    ini: {
      txt: [
        'A encosta inteira está embrulhada em teia: árvores mortas cobertas do chão às copas por um pano branco e grosso que brilha ao sol e cheira a mofo e a cobre. Lá no alto, entre os galhos, sombras do tamanho de bois se movem devagar.',
        'Humanos sobem pelas teias com facas curvas e cestos, cada um preso por uma corda à cintura. Embaixo, em fila, outros humanos seguram a outra ponta das cordas. Um elfo de túnica cinzenta anota tudo num rolo, com uma roca de prata no cinto: Maelis Cristalva, o capataz da seda.',
        'Uma das cordas dá um tranco. Lá em cima, um rapaz grita e para de gritar. A moça que segura a corda, Bétula Choupo, finca os pés para puxar, e o capataz levanta a mão.',
        '— Espere — diz Maelis, sem levantar a voz. — A seda mais fina é a que a mãe-aranha tece em volta de um corpo quente. Um casulo inteiro paga a dívida da casa Choupo. Toda ela.'
      ],
      fx: [{ flag: 'l_c_sedaria' }],
      op: [
        { t: 'Puxar a corda junto com Bétula, agora', teste: { per: 'atletismo', cd: 14, quem: 'melhor' }, ok: 'puxou', falha: 'caiu' },
        { t: 'Subir pela teia para soltar o rapaz', luta: { inim: [['aranha_gigante', 2]], ok: 'solto', fuga: 'caiu' } },
        { t: 'Perguntar ao capataz quanto vale a dívida da casa Choupo', ir: 'divida' },
        { t: 'Não se meter: a família escolhe', ir: 'casulo' }
      ]
    },
    divida: {
      txt: [
        'Maelis enrola o rolo devagar. — Vinte e dois anos. A casa Choupo pegou emprestado para pagar o Dízimo da avó, e a avó morreu assim mesmo. O casulo vale vinte. Os outros dois a moça paga na colheita.',
        'Ele olha para as bolsas do grupo com o desinteresse de quem nunca precisou de moeda. — Folha dourada também serve. Os humanos gostam de achar que ouro vale anos.'
      ],
      op: [
        { t: 'Pagar a dívida em ouro (60 po)', se: { ouro: 60 }, mostrar: 'Falta ouro', fx: [{ ouro: -60 }], ir: 'pago' },
        { t: 'Puxar a corda assim mesmo, enquanto ele fala', teste: { per: 'atletismo', cd: 15, quem: 'melhor' }, ok: 'puxou', falha: 'caiu' },
        { t: 'Deixar a família decidir', ir: 'casulo' }
      ]
    },
    puxou: {
      txt: [
        'A corda queima as mãos, mas desce. O rapaz vem junto, enrolado pela metade num pano branco que ainda pulsa, com duas marcas roxas no ombro e o rosto inchado de veneno. Chama-se Hobe. Está vivo.',
        'Maelis molha a pena e escreve. — A seda perdida foi da casa. São dois anos a mais para os Choupo. — E vira para a próxima corda, como se nada tivesse acontecido.'
      ],
      fx: [{ flag: 'l_sedaria_hobe' }, { rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }, { xp: 125 }],
      op: [
        { t: 'Cortar o resto do casulo e lavar o ombro de Hobe', fim: true },
        { t: 'Cuspir no chão aos pés do capataz', fx: [{ rep: 'vida', v: -1 }], fim: true }
      ]
    },
    caiu: {
      txt: [
        'A corda escorrega, arranca a pele das palmas e some para cima, puxada por alguma coisa muito mais forte. O grito volta por um instante e para. Lá no alto, entre os galhos, um casulo novo começa a girar.',
        'Bétula fica com a ponta solta na mão, olhando para cima. Não chora. Em Aelvarin se chora baixo, e ela não tem mais voz para isso.'
      ],
      fx: [{ dano: '1d6', t: 'cort', em: 'ator' }],
      op: [
        { t: 'Subir atrás dele assim mesmo', luta: { inim: [['aranha_gigante', 3]], ok: 'solto', fuga: 'casulo' } },
        { t: 'Ficar ao lado de Bétula até a corda parar de girar', ir: 'casulo' }
      ]
    },
    solto: {
      txt: [
        'As aranhas caem uma a uma, de pernas para cima, e o fedor de cobre enche a encosta. O casulo é aberto a faca: Hobe está lá dentro, branco de seda, roxo de veneno e vivo, respirando como um peixe fora da água.',
        'Os humanos das cordas olham sem soltar as cordas. Maelis anota o estrago: seda rasgada, duas mães-aranhas mortas. Ninguém precisa dizer em quantos anos isso vai ser cobrado, nem de quem.'
      ],
      fx: [{ flag: 'l_sedaria_hobe' }, { rep: 'povo', v: 2 }, { rep: 'vida', v: -2 }, { xp: 200 }],
      op: [
        { t: 'Levar Hobe e Bétula para longe da encosta', fim: true },
        { t: 'Rasgar o rolo do capataz antes de sair', fx: [{ rep: 'vida', v: -1 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    casulo: {
      txt: [
        'Bétula olha para o capataz, para a corda, para o próprio pulso. Depois amarra a ponta da corda num toco, com um nó bem feito, e se afasta três passos. Lá em cima, o casulo gira até ficar redondo e quieto.',
        'Maelis mede a seda com uma fita de prata e risca uma linha inteira do rolo. — A casa Choupo não deve mais nada — diz, e é a primeira vez que sorri.'
      ],
      fx: [{ rep: 'vida', v: 1 }],
      op: [
        { t: 'Ir embora calado{s}', fim: true },
        { t: 'Perguntar a Bétula o nome do rapaz, para alguém lembrar', fim: true }
      ]
    },
    pago: {
      txt: [
        'Maelis aceita as moedas com dois dedos, como quem pega um inseto, e faz um sinal. Cinco humanos agarram a corda e puxam juntos. O rapaz desce enrolado pela metade, vivo, gritando outra vez, e o grito é a melhor coisa que se ouviu naquela encosta o dia inteiro.',
        'Bétula se ajoelha diante do grupo. Ali, ajoelhar diante de humano é coisa que não se faz. Ela faz.'
      ],
      fx: [{ flag: 'l_sedaria_hobe' }, { rep: 'povo', v: 2 }, { xp: 125 }],
      op: [
        { t: 'Levantá-la do chão', fim: true },
        { t: 'Dizer que a dívida dos outros da fila continua lá', fim: true }
      ]
    }
  }
});
C.chegada('m2_sedaria', { cena: 'l_sedaria', uma: 1 });
C.rumor({ reg: 'aelvarin', txt: 'Na encosta leste, depois do Pouso dos Caçadores, os elfos criam aranhas do tamanho de bois para a seda da corte. Quem deve anos ao Dízimo pode pagar subindo nas teias com uma corda na cintura. A corda nem sempre é puxada a tempo.', se: { ou: [{ flag: 'l_c_ambar' }, { flag: 'l_c_pouso_cacadores' }] }, descobre: 'm2_sedaria' });

/* ---------- Bodega da Seiva Roubada ---------- */
C.monstro('l_bodega_cacador', { n: 'Caçador do Pouso', tipo: 'humanoide', nd: '2', ca: 14, pv: 33, m: [1, 3, 1, 0, 2, 0], multi: ['Lâmina de Espinho', 'Lâmina de Espinho'],
  ac: [{ n: 'Lâmina de Espinho', a: 5, d: '1d8+3', t: 'cort' }, { n: 'Arco Curto', a: 5, d: '1d6+3', t: 'perf', dist: 1 }], ouro: '2d8',
  desc: 'Elfo novo, para os padrões da floresta, com duzentos anos e nenhuma pressa. Persegue ladrões de seiva por esporte e por isenção de tédio.' });

C.missao('l_m_bodega', {
  n: 'O Último Barril', tipo: 'secundaria', reg: 'aelvarin', nv: 5, grupo: 'qualquer',
  desc: 'O rapaz que traz a seiva roubada para a Bodega sumiu nos canais de Coração-de-Seiva, e alguém entre os fregueses anda dando nomes aos caçadores.',
  etapas: ['Descer aos canais dos servos de Coração-de-Seiva e achar Kel Raizame.', 'Voltar à Bodega e descobrir quem dá os nomes dos fregueses aos caçadores.', 'Estar na Bodega na noite em que os caçadores do Pouso vierem.']
});

C.cena('l_bodega', {
  t: 'Um Gole do que Era Nosso',
  nos: {
    ini: {
      txt: [
        'A bodega é um galpão de troncos meio enterrado entre raízes, com a luz de uma lanterna tapada e nenhum fogo à vista. Os fregueses são humanos de cabelo branco que bebem um gole de cada vez, de copinhos de casca. A cada gole, por um instante, o cabelo escurece na raiz, os olhos clareiam, a mão para de tremer. Depois volta.',
        'A dona chama-se Romã Silvado. Tem trinta anos e cara de setenta, e anota o fiado com nós numa corda. Hoje a bodega está quieta: o barril está quase no fim, e Kel Raizame, o rapaz que traz a seiva dos canais de Coração-de-Seiva, não voltou há seis noites.',
        'Lá fora, na escuridão das árvores, alguém assobia três notas. Ninguém na bodega levanta a cabeça. Todo mundo para de beber.'
      ],
      fx: [{ flag: 'l_c_bodega' }],
      op: [
        { t: 'Ouvir o que Romã tem a pedir', ir: 'pedido' },
        { t: 'Pagar um gole de seiva roubada (5 po)', se: { ouro: 5 }, mostrar: 'Falta ouro', fx: [{ ouro: -5 }], ir: 'gole' },
        { t: 'Perguntar baixo quem anda assobiando lá fora', teste: { per: 'intuicao', cd: 13 }, ok: 'assobio', falha: 'pedido' },
        { t: 'Sair antes que o assobio entre', fim: true }
      ]
    },
    pedido: {
      txt: [
        'Romã fala sem largar a corda de nós. — Kel desce pelos canais dos servos, por baixo do bairro das raízes, onde a seiva corre nas calhas. Ele nunca atrasa. Se pegaram ele, ele sabe o nome de todo mundo que bebe aqui. Todo mundo.',
        '— Achem o Kel. Vivo, se der. Calado, se não der. — Ela desfaz um nó da corda e mostra a palma vazia. — Não tenho folha dourada. Tenho o barril que ele trouxer, e os fregueses têm memória curta, mas boa.'
      ],
      op: [
        { t: 'Aceitar: procurar Kel nos canais de Coração-de-Seiva', fx: [{ missao: 'l_m_bodega', etapa: 0 }], ir: 'aceito' },
        { t: 'Dizer que não roubam de elfo por fiado', fim: true },
        { t: 'Prometer pensar e voltar depois', fim: true }
      ]
    },
    aceito: {
      txt: [
        'Romã tira do pescoço um cordão com três nós apertados e o entrega a {lider}. — Mostre isso a ele. Ele vai saber que fui eu que mandei. Se não souber, é porque já não sabe mais nada.',
        'Ninguém na bodega diz boa sorte. Alguém, no canto, levanta o copinho vazio na direção da porta.'
      ],
      fx: [{ flag: 'l_bodega_cordao' }],
      op: [
        { t: 'Partir para Coração-de-Seiva', fim: true },
        { t: 'Olhar bem o rosto de cada freguês antes de sair', fim: true }
      ]
    },
    gole: {
      txt: [
        'O gole tem gosto de pão quente, de leite e de um dia de sol num campo, e no fundo, bem no fundo, de suor. Por um instante {ator} lembra de uma coisa que não aconteceu com {ator.ele}: uma mãe chamando da porta um nome que não é o seu, uma tarde inteira de corrida sem cansaço.',
        'Depois passa. As feridas ardem e fecham um pouco. O copinho de casca fica pesado na mão, como se ainda tivesse alguma coisa dentro.'
      ],
      fx: [{ cura: '2d8', em: 'escolher' }, { trevas: 1, em: 'ator' }],
      op: [
        { t: 'Devolver o copinho e ouvir Romã', ir: 'pedido' },
        { t: 'Ir embora com o gosto na boca', fim: true }
      ]
    },
    assobio: {
      txt: [
        'Um velho de vinte e três anos, perto da janela, responde sem mexer a boca. — Caçadores do Pouso. Três noites que rondam. Não entram: esperam. Eles só esperam quando já sabem quem estão esperando.',
        '— Alguém anda dando nomes — completa, e olha para o próprio copo. — E nenhum de nós sabe se o nome dado foi o seu.'
      ],
      op: [
        { t: 'Ouvir Romã', ir: 'pedido' },
        { t: 'Deixar a bodega com os seus problemas', fim: true }
      ]
    }
  }
});
C.chegada('m2_bodega', { cena: 'l_bodega', uma: 1 });
C.rumor({ reg: 'aelvarin', txt: 'Entre o Bosque dos Enforcados e a Clareira do Dízimo há uma bodega de troncos que vende, num copinho de casca, um gole dos anos que os elfos nos tiraram. Custa caro. Quem bebe diz que vale. Quem é pego sobe na árvore.', descobre: 'm2_bodega' });

C.cena('l_bodega_retomar', {
  t: 'O Rapaz que Não Voltou',
  nos: {
    ini: {
      txt: ['Romã Silvado conta os nós da corda de fiado pela terceira vez. O barril está seco. — Kel continua sem voltar — diz, sem levantar os olhos. — E o assobio continua lá fora, toda noite. Ainda querem saber do que se trata?'],
      op: [
        { t: 'Aceitar: procurar Kel nos canais de Coração-de-Seiva', fx: [{ missao: 'l_m_bodega', etapa: 0 }, { flag: 'l_bodega_cordao' }], ir: 'aceito' },
        { t: 'Ainda não', fim: true }
      ]
    },
    aceito: {
      txt: ['Romã entrega a {lider} um cordão com três nós apertados. — Para ele saber quem mandou. Os canais dos servos ficam por baixo do bairro das raízes. Desçam pela calha velha, onde não tem lanterna.'],
      op: [
        { t: 'Partir para Coração-de-Seiva', fim: true },
        { t: 'Pedir que ela guarde o resto do barril', fim: true }
      ]
    }
  }
});
C.acao('m2_bodega', { t: 'Perguntar a Romã pelo rapaz que não voltou', cena: 'l_bodega_retomar', missao: 'l_m_bodega', ico: 'fala', se: [{ flag: 'l_c_bodega' }, { missao: 'l_m_bodega', estado: 'nova' }] });

C.cena('l_bodega_canais', {
  t: 'Os Canais dos Servos',
  nos: {
    ini: {
      txt: [
        'Os canais dos servos correm por baixo do bairro das raízes de Coração-de-Seiva: túneis de madeira viva onde a seiva dourada escorre em calhas e os criados humanos passam curvados com baldes, sem olhar para os lados. O cheiro de pão quente é tão forte que embrulha o estômago.',
        'Na terceira curva, preso entre duas raízes como numa armadilha que se fechou devagar, está Kel Raizame. Vivo. A raiz cresceu em volta das pernas dele em seis noites, e a pele já tem a cor da casca.',
        '— Não me tirem — sussurra ele, quando vê o cordão de nós. — É assim que eles pegam. Deixam a gente presa e esperam quem vem buscar. — Ele aponta com o queixo para o fundo do túnel, onde uma lanterna verde não se mexe.'
      ],
      op: [
        { t: 'Cortar a raiz e tirar Kel dali, depressa', teste: { per: 'atletismo', cd: 14, quem: 'melhor' }, ok: 'solto', falha: 'emboscada' },
        { t: '[Druida] Pedir à raiz, na língua das plantas, que solte o rapaz', se: { classe: 'druida' }, ir: 'solto' },
        { t: 'Ir até a lanterna verde primeiro', ir: 'lanterna' },
        { t: 'Perguntar a Kel quem conhecia o caminho', ir: 'kel_conta' }
      ]
    },
    kel_conta: {
      txt: [
        '— Ninguém conhecia — diz Kel. — Só quem bebe na bodega. Alguém lá dentro dá os nomes. Toda vez que eu volto, falta um freguês no banco.',
        'Ele engole em seco. — E tem outra coisa. Os últimos barris que eu tirei da calha grande tinham gosto doce demais. Os elfos dizem que a safra de criança anda doce. Eu vendi aquilo. A gente bebeu aquilo.'
      ],
      op: [
        { t: 'Cortar a raiz agora', teste: { per: 'atletismo', cd: 14, quem: 'melhor' }, ok: 'solto', falha: 'emboscada' },
        { t: 'Ir até a lanterna antes de mexer na raiz', ir: 'lanterna' }
      ]
    },
    lanterna: {
      txt: [
        'A lanterna está pendurada num galho baixo. Embaixo dela, sentado com as costas na parede de madeira, um caçador do Pouso dorme de olhos abertos, com uma rede de espinhos no colo e o arco ao alcance da mão. Respira devagar, como as árvores.'
      ],
      op: [
        { t: 'Passar por ele sem acordá-lo e voltar para soltar Kel', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'solto', falha: 'emboscada' },
        { t: 'Atacar o caçador enquanto ele dorme', luta: { inim: [['l_bodega_cacador', 1]], ok: 'solto', fuga: 'fugiu' } }
      ]
    },
    emboscada: {
      txt: [
        'Um galho range. A lanterna verde balança, e do teto do túnel descem duas sombras leves, de lâmina na mão, sem fazer barulho nenhum ao tocar o chão. Kel fecha os olhos.'
      ],
      op: [
        { t: 'Lutar no túnel estreito', luta: { inim: [['l_bodega_cacador', 2]], ok: 'solto', fuga: 'fugiu' } },
        { t: 'Largar Kel e fugir pelas calhas', fx: [{ trevas: 1, em: 'lider' }], ir: 'fugiu' }
      ]
    },
    solto: {
      txt: [
        'A raiz cede com um estalo de osso. Kel sai mancando, de pernas roxas, agarrado ao cordão de nós. — Na bodega — diz, quando consegue falar —, olhem quem paga com folha nova. Folha dourada de cunho novo só sai de Coração. Só Mordomo tem.'
      ],
      fx: [{ flag: 'l_bodega_kel' }, { missao: 'l_m_bodega', etapa: 1 }, { xp: 150 }],
      op: [
        { t: 'Levar Kel de volta à bodega, nos ombros', fim: true },
        { t: 'Encher um odre na calha antes de ir', fx: [{ trevas: 1, em: 'lider' }, { flag: 'l_bodega_odre' }], fim: true }
      ]
    },
    fugiu: {
      txt: [
        'O grupo corre pelas calhas, escorregando na seiva, até a luz cinzenta da floresta. Atrás, no fundo do túnel, Kel grita um nome. Não é o de nenhum de vocês. É o de Romã.'
      ],
      fx: [{ flag: 'l_bodega_kel_preso' }, { missao: 'l_m_bodega', etapa: 1 }],
      op: [
        { t: 'Correr para avisar a bodega', fim: true },
        { t: 'Parar e escutar se ele grita mais algum', fim: true }
      ]
    }
  }
});
C.acao('coracao_seiva', { t: 'Descer aos canais dos servos atrás de Kel Raizame', cena: 'l_bodega_canais', missao: 'l_m_bodega', ico: 'porta', se: { missao: 'l_m_bodega', etapa: 0 } });

C.cena('l_bodega_delator', {
  t: 'Quem Paga com Folha Nova',
  nos: {
    ini: {
      txt: [
        'A bodega está cheia, porque gente com medo bebe mais. Romã serve e conta os fregueses com os olhos. No banco junto à porta, como sempre, está Ulmo Tojo, um homem de vinte e oito anos que nunca bebe. No balcão, uma moça de cabelo ainda escuro, Avelã Giestal, paga o gole em moeda exata.'
      ],
      extra: [
        { se: { flag: 'l_bodega_kel' }, txt: 'Kel está sentado no chão atrás do balcão, de pernas enfaixadas, olhando para as mãos de quem paga.' },
        { se: { flag: 'l_bodega_kel_preso' }, txt: 'Quando Romã ouve que Kel ficou nos canais, não diz nada. Desfaz um nó da corda e o deixa cair no chão.' }
      ],
      op: [
        { t: 'Reparar em quem paga com folha dourada de cunho novo', teste: { per: 'investigacao', cd: 13 }, ok: 'avela', falha: 'ulmo' },
        { t: '[Kel voltou] Deixar Kel olhar os fregueses', se: { flag: 'l_bodega_kel' }, ir: 'avela' },
        { t: 'Apertar Ulmo, o homem da porta que nunca bebe', ir: 'ulmo' }
      ]
    },
    ulmo: {
      txt: [
        'Ulmo se levanta devagar quando a bodega inteira olha para ele. Mostra as palmas. — Eu não bebo porque não quero lembrar de tarde que não é minha — diz. — Venho para ficar perto de gente. Só isso.',
        'Alguém já pegou uma corda. Em Aelvarin se pendura pelos pulsos.'
      ],
      op: [
        { t: 'Acreditar nele e procurar de novo, com mais cuidado', teste: { per: 'intuicao', cd: 13 }, ok: 'avela', falha: 'avela' },
        { t: 'Deixar a bodega fazer o que quer com ele', fx: [{ trevas: 1, em: 'lider' }, { flag: 'l_bodega_ulmo' }, { missao: 'l_m_bodega', etapa: 2 }], ir: 'errado' }
      ]
    },
    errado: {
      txt: [
        'Pendurado pelos pulsos numa viga, Ulmo não grita. Na manhã seguinte, uma moça de cabelo escuro paga o gole com uma folha dourada de cunho novo, e a moeda brilha no balcão como um dente.',
        'Romã olha para a moeda e para o homem na viga. Não diz nada. Ninguém diz nada. A bodega aprendeu, faz tempo, a ter raiva baixinho.'
      ],
      op: [
        { t: 'Esperar a noite dos caçadores', fim: true },
        { t: 'Soltar Ulmo da viga, tarde demais', fim: true }
      ]
    },
    avela: {
      txt: [
        'A folha dourada de Avelã é nova, de borda afiada, com a Seiva cunhada em relevo. Ela vê que foi vista e não foge. Só põe as duas mãos no balcão, de palma para cima, como quem mostra que não tem nada.',
        '— Meu irmão tem nove anos e está na lista da próxima colheita — diz. — A lei é clara: quem dá o nome de um fugitivo ganha isenção. Cada nome que eu dou tira o nome dele de lá por uma estação. Já dei onze. Ele ainda está em casa. Ele ainda corre.'
      ],
      op: [
        { t: 'Entregá-la à bodega', fx: [{ trevas: 1, em: 'lider' }, { flag: 'l_bodega_avela_entregue' }, { missao: 'l_m_bodega', etapa: 2 }], ir: 'entregue' },
        { t: 'Escondê-la e preparar a bodega para a noite dos caçadores', fx: [{ flag: 'l_bodega_avela_salva' }, { missao: 'l_m_bodega', etapa: 2 }], ir: 'preparar' },
        { t: 'Fazê-la dar aos caçadores uma lista de nomes falsos', teste: { per: 'enganacao', cd: 14 }, ok: 'falsos', falha: 'preparar', okFx: [{ flag: 'l_bodega_nomes_falsos' }, { missao: 'l_m_bodega', etapa: 2 }], falhaFx: [{ missao: 'l_m_bodega', etapa: 2 }] }
      ]
    },
    entregue: {
      txt: [
        'A bodega pendura Avelã pelos pulsos na mesma viga. Romã mesmo amarra o nó, com mão firme. — Onze — diz para ela, e é a única palavra que diz naquele dia.',
        'Lá fora, as três notas do assobio continuam. Os caçadores não sabem ainda que perderam a informante. Vão vir buscar o que ela prometeu.'
      ],
      op: [
        { t: 'Esperar a noite dos caçadores', fim: true },
        { t: 'Sair para não ver o irmão dela chegar procurando', fim: true }
      ]
    },
    preparar: {
      txt: [
        'Romã escuta tudo e, no fim, só pergunta quantos dias. Avelã diz: três. Na terceira noite os caçadores do Pouso vão entrar, com a lista que ela ainda não entregou.',
        'A bodega começa a se preparar como uma aldeia se prepara para a colheita: sem pressa, em silêncio, contando quem fica.'
      ],
      op: [
        { t: 'Esperar a terceira noite', fim: true },
        { t: 'Ensinar aos fregueses a segurar uma porta', fim: true }
      ]
    },
    falsos: {
      txt: [
        'Avelã escreve, com a letra que os Mordomos ensinam, uma lista de doze nomes. Romã dita. Não são nomes de vivos: são os nomes das cascas penduradas na árvore da Clareira, os que já pagaram tudo e sussurram ao vento.',
        '— Que os caçadores procurem por eles — diz Romã. — Esses já foram achados.'
      ],
      op: [
        { t: 'Esperar a noite dos caçadores', fim: true },
        { t: 'Guardar uma cópia da lista verdadeira, por via das dúvidas', fim: true }
      ]
    }
  }
});
C.acao('m2_bodega', { t: 'Descobrir quem dá os nomes dos fregueses', cena: 'l_bodega_delator', missao: 'l_m_bodega', ico: 'olho', se: { missao: 'l_m_bodega', etapa: 1 } });

C.cena('l_bodega_noite', {
  t: 'A Terceira Noite',
  nos: {
    ini: {
      txt: [
        'As três notas do assobio vêm de todos os lados ao mesmo tempo. A lanterna tapada treme. Lá fora, entre as raízes, sombras leves se põem em semicírculo em volta da porta, sem pressa, como quem cerca um rebanho.',
        'Romã fica atrás do balcão, com o barril seco ao lado. Os fregueses de cabelo branco estão de pé. Ninguém corre: correr gasta.'
      ],
      extra: [
        { se: { flag: 'l_bodega_nomes_falsos' }, txt: 'Avelã está na porta, com a lista falsa dobrada na mão, branca como papel.' },
        { se: { flag: 'l_bodega_avela_entregue' }, txt: 'Avelã continua na viga. Os caçadores olham para ela e entendem tudo.' }
      ],
      op: [
        { t: 'Segurar a porta da bodega', luta: { inim: [['l_bodega_cacador', 3]], ok: 'defendida', fuga: 'perdida' } },
        { t: 'Mandar Avelã entregar a lista falsa', se: { flag: 'l_bodega_nomes_falsos' }, teste: { per: 'enganacao', cd: 13 }, ok: 'enganados', falha: 'brigam' },
        { t: 'Espalhar os fregueses pelo mato antes que o cerco feche', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'espalhados', falha: 'brigam' }
      ]
    },
    brigam: {
      txt: ['Um caçador ri, baixinho, um riso de séculos. A primeira flecha prega a lanterna na parede. Não tem mais jeito de sair sem sangue.'],
      op: [
        { t: 'Lutar na porta', luta: { inim: [['l_bodega_cacador', 3]], ok: 'defendida', fuga: 'perdida' } },
        { t: 'Abandonar a bodega e salvar a própria pele', fx: [{ trevas: 1, em: 'lider' }], ir: 'perdida' }
      ]
    },
    defendida: {
      txt: [
        'Três corpos leves e bonitos ficam entre as raízes, de olhos abertos, com aquela cara de surpresa que só tem quem nunca pensou em morrer. Os fregueses os arrastam para longe da porta sem dizer nada.',
        'Romã desfaz todos os nós da corda de fiado, um por um, e paga o grupo com o que tem: moedas de cinco impérios, guardadas num pote debaixo do balcão. — A bodega muda de lugar amanhã — diz. — Bodega boa é a que ninguém acha duas vezes.'
      ],
      fx: [{ ouro: 120 }, { xp: 450 }, { rep: 'povo', v: 2 }, { rep: 'vida', v: -2 }, { missao: 'l_m_bodega', fim: 'concluida' }, { log: 'A Bodega da Seiva Roubada sobreviveu à noite dos caçadores do Pouso.' }],
      op: [
        { t: 'Beber o último gole do barril, em pé, com os fregueses', fx: [{ trevas: 1, em: 'lider' }, { cura: 'tudo', em: 'todos' }], fim: true },
        { t: 'Recusar o gole e sair antes do dia', fim: true },
        { t: 'Ajudar a desmontar a bodega', fim: true }
      ]
    },
    enganados: {
      txt: [
        'O caçador mais velho lê a lista devagar, nome por nome, e sorri. Doze nomes, doze casas, doze fugitivos para caçar. Os caçadores somem entre as árvores na direção da Clareira, assobiando.',
        'Vão passar a estação inteira procurando gente que está pendurada na árvore da praça, sussurrando o próprio nome. Romã serve o último gole do barril para Avelã. — Para o teu irmão correr mais uma estação — diz.'
      ],
      fx: [{ ouro: 100 }, { xp: 450 }, { rep: 'povo', v: 2 }, { missao: 'l_m_bodega', fim: 'concluida' }, { log: 'Os caçadores do Pouso saíram da Bodega com uma lista de nomes de mortos.' }],
      op: [
        { t: 'Brindar à árvore da Clareira', fim: true },
        { t: 'Avisar Avelã que a lista um dia vai ser conferida', fim: true }
      ]
    },
    espalhados: {
      txt: [
        'Quando os caçadores entram, a bodega está vazia: copinhos virados, o barril seco, a corda de fiado pendurada num prego. Eles não queimam nada, porque fogo é crime. Fecham a porta com espinhos vivos e vão embora.',
        'Na manhã seguinte, Romã serve num tronco oco a meia légua dali, com os mesmos fregueses, sem o barril. — Vai ter outro Kel — diz. — Sempre tem.'
      ],
      fx: [{ ouro: 60 }, { xp: 350 }, { rep: 'povo', v: 1 }, { missao: 'l_m_bodega', fim: 'concluida' }],
      op: [
        { t: 'Prometer passar pela bodega nova', fim: true },
        { t: 'Seguir viagem sem olhar para trás', fim: true }
      ]
    },
    perdida: {
      txt: [
        'A porta cede. Os caçadores não matam ninguém: levam todos, amarrados pelos pulsos numa corda só, Romã na frente. Morto não paga.',
        'De longe, entre as árvores, a fila de cabelos brancos some na direção do Bosque dos Enforcados, devagar, para gastar menos.'
      ],
      fx: [{ rep: 'povo', v: -1 }, { missao: 'l_m_bodega', fim: 'falhou' }],
      op: [
        { t: 'Seguir a fila de longe, para saber onde penduram', fim: true },
        { t: 'Dar as costas e ir embora', fim: true }
      ]
    }
  }
});
C.acao('m2_bodega', { t: 'Esperar a noite dos caçadores do Pouso', cena: 'l_bodega_noite', missao: 'l_m_bodega', ico: 'luta', se: { missao: 'l_m_bodega', etapa: 2 } });

/* ---------- Asilo da Raiz ---------- */
C.cena('l_asilo_raiz', {
  t: 'O Pedido de Tobin',
  nos: {
    ini: {
      txt: [
        'A casa comprida tem uma varanda virada para o sol, e na varanda há uma fileira de cadeiras de vime. Nas cadeiras, gente de vinte e poucos anos com corpo de noventa: pele de papel, mãos que não fecham, olhos ainda moços dentro de rostos que já acabaram. Ninguém conversa. Contam.',
        'A irmã que cuida deles chama-se Olga Azevinho. É humana, magra, de avental de linho cru, e tem o cabelo mais escuro da casa inteira, porque não paga Dízimo: deu à Seiva, de uma vez, os anos de uma vida que ela diz não ter querido.',
        'Um dos velhos segura a manga de {lider} quando o grupo passa. Chama-se Tobin Folhado e tem vinte e seis anos. — Mais duas colheitas e eu viro casca. Papel seco, pendurado na árvore de Folhavelha pelos pulsos, sussurrando o meu nome até o fim do mundo. Eu não quero sussurrar.',
        'Ele aperta mais a manga. — Queimem-me. Longe, à noite. É a única morte inteira que sobrou para a gente.'
      ],
      fx: [{ flag: 'l_c_asilo_raiz' }],
      op: [
        { t: 'Ouvir o que a irmã Olga pensa disso', ir: 'olga' },
        { t: 'Prometer a Tobin o fogo, hoje à noite', ir: 'fogo' },
        { t: '[Clérigo] Rezar com Tobin a oração de quem vai morrer', se: { classe: 'clerigo' }, ir: 'reza' },
        { t: 'Soltar a manga dele com cuidado e dizer que isso não cabe a estranhos', ir: 'nega' }
      ]
    },
    olga: {
      txt: [
        'Olga não se espanta. Já ouviu o pedido muitas vezes, de muitas bocas. — Fogo grande é o pior crime de Aelvarin — diz. — Se a fumaça subir, a Seiva dobra os anos de Folhavelha na próxima colheita. A aldeia inteira paga por um homem que já pagou tudo.',
        '— Eu não posso proibir. Ele não é meu. Eu também não posso ajudar: se eu ajudar, fecham o asilo, e os outros vão para a árvore mais cedo. — Ela olha a fileira de cadeiras. — Quarenta e um já foram para a árvore desde que eu cheguei. Sei o nome de todos.'
      ],
      op: [
        { t: 'Fazer o fogo para Tobin, longe do asilo', ir: 'fogo' },
        { t: 'Ficar com ele o resto do dia, só ouvindo', ir: 'companhia' },
        { t: 'Dizer a Tobin que não vão fazer isso', ir: 'nega' }
      ]
    },
    companhia: {
      txt: [
        'Tobin conta a vida inteira numa tarde, porque é tudo o que ela dura: o primeiro Dízimo aos onze anos, o casamento aos catorze, a filha que pagou por ele duas estações seguidas e depois foi servir em Coração-de-Seiva e nunca mais escreveu.',
        'Quando o sol se põe ele cochila de boca aberta, e Olga cobre os joelhos dele com uma manta. Acorda no escuro, procura a manga de {lider} e repete o pedido, com a mesma voz.'
      ],
      op: [
        { t: 'Fazer o fogo', ir: 'fogo' },
        { t: 'Ir embora antes que ele termine de pedir', fim: true }
      ]
    },
    fogo: {
      txt: [
        'À noite, numa clareira de pedra longe do asilo e mais longe ainda de Folhavelha, o grupo arruma galhos mortos, como manda a lei: lenha só de árvore morta. Tobin não pesa nada. Fica deitado sobre os galhos com as mãos no peito, olhando o céu por entre as copas, e sorri como quem chegou cedo a um lugar.',
        'Basta uma faísca. O difícil é a fumaça: em Aelvarin as árvores contam aos elfos o que sobe por elas.'
      ],
      op: [
        { t: 'Fazer um fogo baixo e quente, que queime sem fumaça', teste: { per: 'sobrevivencia', cd: 14, quem: 'melhor' }, ok: 'fogo_ok', falha: 'fumaca' },
        { t: '[Mago] Queimar com magia, sem lenha nenhuma', se: { classe: 'mago' }, ir: 'fogo_ok' },
        { t: 'Desistir agora, com a faísca na mão', ir: 'nega' }
      ]
    },
    fogo_ok: {
      txt: [
        'O fogo pega por baixo e sobe depressa, amarelo, quase sem fumaça. Tobin não grita. Fecha os olhos na primeira labareda, e o corpo de papel se desfaz mais rápido que a lenha, como folha seca em forno. Quando o fogo baixa, não há nada para pendurar em árvore nenhuma.',
        'De volta ao asilo, Olga escreve um nome numa tábua da parede, embaixo de outros quarenta e um, e passa o dedo nele. É a primeira vez que alguém ali morre sem ir para a árvore.'
      ],
      fx: [{ flag: 'l_asilo_tobin' }, { rep: 'igreja', v: 1 }, { rep: 'vida', v: -1 }, { xp: 175 }, { log: 'Tobin Folhado morreu no fogo, longe do Asilo da Raiz, e não virou casca.' }],
      op: [
        { t: 'Espalhar as cinzas na terra, ao pé de uma árvore morta', fim: true },
        { t: 'Ficar até as brasas apagarem', fim: true },
        { t: 'Perguntar a Olga se mais alguém da varanda quer o mesmo', fx: [{ flag: 'l_asilo_outros' }], fim: true }
      ]
    },
    fumaca: {
      txt: [
        'O fogo pega e a fumaça sobe reta, branca, acima das copas, como um dedo apontando. Tobin morre no fogo do jeito que queria, sem grito. A fumaça leva uma hora inteira para sumir do céu.',
        'Três dias depois, um Mordomo chega a Folhavelha com a lista da próxima colheita. Os anos da aldeia estão dobrados. Na margem do papel, numa letra bonita, está escrita a razão: fogo.'
      ],
      fx: [{ flag: 'l_asilo_tobin' }, { flag: 'l_asilo_fumaca' }, { rep: 'povo', v: -1 }, { rep: 'vida', v: -2 }, { xp: 150 }],
      op: [
        { t: 'Contar a Folhavelha quem acendeu o fogo', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Calar e seguir viagem', fx: [{ trevas: 1, em: 'lider' }], fim: true }
      ]
    },
    reza: {
      txt: [
        '{ator} reza baixo, de joelhos ao lado da cadeira de vime, e Tobin escuta de olhos fechados. Não é oração de Aelvarin: lá ninguém reza pela morte, só pelos anos. Quando acaba, ele está mais calmo e mais decidido.',
        '— Dizem que no sul, em Brumafunda, há uma abadia onde as irmãs ainda sabem dar uma morte inteira — diz. — Se eu não chegar lá, que pelo menos alguém tenha rezado por mim.'
      ],
      fx: [{ flag: 'l_asilo_reza' }, { rep: 'igreja', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Fazer o fogo assim mesmo, se ele ainda quiser', ir: 'fogo' },
        { t: 'Prometer falar dele às irmãs da Abadia da Morte Una', fim: true }
      ]
    },
    nega: {
      txt: [
        'Tobin solta a manga. Não discute: discutir gasta. Ajeita as mãos no colo e volta a contar, mexendo os lábios sem som.',
        '— Ninguém pode ter raiva de uma árvore — diz Olga, sem olhar para o grupo. É o que se diz em Aelvarin quando não há mais nada a dizer.'
      ],
      op: [
        { t: 'Deixar algumas moedas para o asilo (10 po)', se: { ouro: 10 }, mostrar: 'Falta ouro', fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora', fim: true },
        { t: 'Voltar atrás e acender o fogo', ir: 'fogo' }
      ]
    }
  }
});
C.chegada('m2_asilo_raiz', { cena: 'l_asilo_raiz', uma: 1 });
C.rumor({ reg: 'aelvarin', txt: 'Perto de Folhavelha, numa casa comprida virada para o sol, uma irmã humana cuida dos que deram ao Dízimo quase tudo: gente de vinte e cinco anos com corpo de noventa. Dizem que alguns pedem uma coisa que nenhuma lei de Aelvarin permite.', se: { flag: 'l_c_folhavelha' }, descobre: 'm2_asilo_raiz' });

/* ---------- Portal de Espinhos ---------- */
C.cena('l_portal_espinhos', {
  t: 'O Espinho que Prova',
  nos: {
    ini: {
      txt: [
        'O arco é feito de espinheiros vivos, trançados até a altura de três homens, com espinhos do comprimento de um dedo. Debaixo dele, uma fila de humanos espera em silêncio para entrar em Coração-de-Seiva: criados, carregadores, moças e rapazes escolhidos para servir.',
        'Dois Mordomos humanos, de túnica verde e luvas, examinam cada um: dentes, olhos, mãos. Depois um elfo de cabelo prateado, Thalor Lunarbo, encosta um espinho no pulso da pessoa. O espinho bebe uma gota e muda de cor: verde para quem tem muitos anos, amarelo para quem tem alguns, cinza para quem tem poucos.',
        'Na frente do grupo estão dois jovens de mãos dadas, Jory Galhada e Nora Sombral, que vieram servir juntos. O espinho de Nora fica verde. O de Jory, cinza. — A moça entra — diz Thalor. — O rapaz volta. — Jory não solta a mão dela.'
      ],
      fx: [{ flag: 'l_c_portal_espinhos' }],
      op: [
        { t: 'Falar pelos dois diante do inspetor', teste: { per: 'persuasao', cd: 14 }, ok: 'casal_ok', falha: 'casal_mal' },
        { t: 'Subornar o Mordomo para que escreva outra cor (20 po)', se: { ouro: 20 }, mostrar: 'Falta ouro', fx: [{ ouro: -20 }], ir: 'suborno' },
        { t: 'Esperar a vez e deixar o espinho provar o sangue de vocês', ir: 'prova' },
        { t: 'Dar a volta pelo mato, longe do portal', fim: true }
      ]
    },
    prova: {
      txt: [
        'O espinho entra no pulso de cada um com uma picada fria. Nos humanos ele fica verde, verde-escuro, da cor das folhas de verão, e Thalor ergue as sobrancelhas pela primeira vez no dia. — Anos gordos — diz, devagar. — A casa Lunarbo paga bem por criados de estrada. Um ano de cada um, e entram sem fila.'
      ],
      extra: [{ se: { raca: 'elfo' }, txt: 'Diante do sangue élfico o espinho não muda de cor. Thalor inclina a cabeça muito devagar e espera que o outro termine o gesto primeiro.' }],
      op: [
        { t: 'Recusar a oferta e passar pela fila comum', fim: true },
        { t: 'Aproveitar a atenção dele para falar pelo casal', teste: { per: 'persuasao', cd: 13 }, ok: 'casal_ok', falha: 'casal_mal' },
        { t: 'Vender um ano a Thalor por um punhado de folhas douradas', fx: [{ dano: '2d6', t: 'necro', em: 'escolher' }, { cond: 'envelhecido', em: 'ator' }, { ouro: 40 }], fim: true }
      ]
    },
    casal_ok: {
      txt: [
        'Thalor escuta com a paciência de quem tem séculos. No fim, faz um gesto pequeno com dois dedos. — Anos gordos que voltam para a aldeia voltam na colheita. A casa não perde nada. Que vão os dois.',
        'Jory e Nora saem da fila sem acreditar, de mãos dadas, andando devagar até a curva da estrada. Na curva, começam a correr. Criança que corre paga em dobro, dizem em Aelvarin. Eles correm assim mesmo.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 125 }],
      op: [
        { t: 'Passar pelo portal', fim: true },
        { t: 'Voltar pela estrada atrás dos dois', fim: true }
      ]
    },
    casal_mal: {
      txt: [
        'Thalor não responde. Um dos Mordomos puxa Nora pelo braço; o outro bate com o cabo de um bastão na mão de Jory, que não solta. Na segunda pancada, os dedos estalam.'
      ],
      op: [
        { t: 'Segurar o braço do Mordomo', luta: { inim: [['bandido', 2], ['sacerdote_seiva', 1]], ok: 'briga', fuga: 'perdido' } },
        { t: 'Deixar o portal fazer o que faz', ir: 'perdido' }
      ]
    },
    briga: {
      txt: [
        'Os Mordomos ficam no chão debaixo do arco, e o sacerdote da Seiva sangra uma coisa dourada demais para ser só sangue. Jory e Nora somem no mato, de mãos dadas, com os dedos dele tortos.',
        'Thalor Lunarbo não se mexeu durante a luta inteira. Agora olha cada rosto do grupo, um por um, do jeito que se decora uma página. Ele não vai esquecer. Elfos não esquecem.'
      ],
      fx: [{ flag: 'l_portal_marcados' }, { rep: 'vida', v: -2 }, { rep: 'povo', v: 2 }, { xp: 175 }],
      op: [
        { t: 'Sair dali antes que os guardiões cheguem', fim: true },
        { t: 'Encarar Thalor de volta, sem pressa', fim: true }
      ]
    },
    perdido: {
      txt: [
        'Nora passa pelo arco sem olhar para trás, porque olhar para trás faz chorar, e chorar gasta. Jory é mandado de volta pela estrada, segurando a mão quebrada com a outra.',
        'Quando o grupo passa por ele na estrada, ele pergunta, sem levantar os olhos, se alguém sabe o caminho de uma bodega onde se vende um gole do que era nosso.'
      ],
      fx: [{ descobre: 'm2_bodega' }],
      op: [
        { t: 'Ensinar o caminho da bodega', fim: true },
        { t: 'Enfaixar a mão dele antes de seguir', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    suborno: {
      txt: [
        'O Mordomo guarda as moedas sem pressa e, com a pena, escreve na lista uma cor que o espinho não mostrou: cinza para Nora. Thalor olha a lista, olha a moça, e encolhe os ombros com a elegância de quem não se importa. — Que voltem os dois.',
        'Jory e Nora vão embora pela estrada. O Mordomo pisca para o grupo. Ele faz isso toda semana, e todo mundo na fila sabe.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Passar pelo portal', fim: true },
        { t: 'Perguntar ao Mordomo quanto ele cobra para escrever verde', fim: true }
      ]
    }
  }
});
C.chegada('m2_portal_espinhos', { cena: 'l_portal_espinhos', uma: 1 });
C.rumor({ reg: ['aelvarin', 'planicie_rubra'], txt: 'Na estrada do sul de Coração-de-Seiva há um arco de espinhos onde os Mordomos provam o sangue de quem quer entrar. Quem tem poucos anos volta para casa. Quem tem muitos às vezes não volta.', descobre: 'm2_portal_espinhos' });

/* ---------- Salão dos Banquetes Eternos ---------- */
C.cena('l_salao_banquetes', {
  t: 'O Sexagésimo Ano à Mesa',
  nos: {
    ini: {
      txt: [
        'O salão é uma clareira coberta por galhos trançados, com uma mesa que dá a volta numa árvore inteira. Há elfos sentados, elfos deitados em almofadas, elfos dormindo de taça na mão. A música não parou desde o primeiro dia. Os pratos chegam, saem, voltam.',
        'Na cabeceira, o senhor Ylandor Solverde come uvas que não apodrecem, uma por hora. Quando vê o grupo, levanta a mão com preguiça. — Humanos de estrada! Que bom. Sentem. Faz anos que ninguém me conta nada que eu não saiba.',
        'Uma criada humana, de cabelo branco aos vinte anos, enche as taças com seiva dourada. Chama-se Tília Vimeiro. Ao servir {lider}, sussurra sem mexer a boca: — Minha avó serviu o primeiro prato desse banquete. Minha mãe, o segundo. Amanhã é a vez da minha filha, que tem oito anos. Ele só acaba quando o senhor se levantar.'
      ],
      fx: [{ flag: 'l_c_salao_banquetes' }],
      op: [
        { t: 'Aceitar o brinde de seiva, como manda a cortesia élfica', ir: 'brinde' },
        { t: 'Recusar a taça', ir: 'recusa' },
        { t: 'Perguntar ao senhor Ylandor quando o banquete termina', ir: 'pergunta' },
        { t: 'Dar as costas e sair do salão', fim: true }
      ]
    },
    brinde: {
      txt: [
        'A seiva desce morna e tem gosto de leite e de pão, e no fundo de alguma coisa doce demais. As dores do caminho somem de uma vez, como se nunca tivessem existido. Ylandor bate palmas devagar. — Os humanos sempre bebem com essa cara. Como se lembrassem de alguma coisa.',
        'Ele joga uma bolsa de folhas douradas na mesa, na direção do grupo. — Pela cortesia. Agora me divirtam.'
      ],
      fx: [{ cura: 'tudo', em: 'todos' }, { trevas: 1, em: 'lider' }, { ouro: 30 }],
      op: [
        { t: 'Pedir, em troca da cortesia, que o banquete termine', teste: { per: 'persuasao', cd: 16 }, ok: 'termina', falha: 'ofensa' },
        { t: 'Contar uma história de estrada que o canse de vez', teste: { per: 'atuacao', cd: 15 }, ok: 'termina', falha: 'ofensa' },
        { t: 'Agradecer, guardar as moedas e sair', fim: true }
      ]
    },
    recusa: {
      txt: [
        'O salão para. A música para pela primeira vez em sessenta anos, e o silêncio pesa como uma árvore caindo. Recusar o brinde numa casa élfica é coisa que não se faz.',
        'Dois guardiões de seiva se desprendem da parede de galhos, onde estavam tão parados que pareciam parte dela. Ylandor não se mexe. — Humanos — diz, para ninguém.'
      ],
      op: [
        { t: 'Pedir perdão e beber', ir: 'brinde' },
        { t: 'Sustentar a recusa e enfrentar os guardiões', luta: { inim: [['guardiao_seiva', 2]], ok: 'briga', fuga: 'fuga' } }
      ]
    },
    pergunta: {
      txt: [
        'Ylandor pensa na pergunta por um tempo que, para um humano, seria uma tarde. — Termina quando eu me cansar. Não me canso há sessenta anos. — Ele sorri. — Quer saber um segredo? Eu também queria me cansar. Divirtam-me o bastante e quem sabe.'
      ],
      op: [
        { t: 'Contar a história mais longa e mais chata do caminho', teste: { per: 'atuacao', cd: 15 }, ok: 'termina', falha: 'ofensa' },
        { t: 'Perguntar se ele já viu um humano morrer de velho', teste: { per: 'intuicao', cd: 14 }, ok: 'termina', falha: 'ofensa' },
        { t: 'Aceitar a taça para ganhar tempo', ir: 'brinde' }
      ]
    },
    termina: {
      txt: [
        'Ylandor boceja. É um bocejo comprido, élfico, que leva quase um minuto. Os convidados param de comer e olham para ele como se o céu tivesse mudado de cor. Então o senhor do salão se levanta, ajeita a túnica e diz, com a maior naturalidade: — Basta. Estou cansado.',
        'O banquete acaba. Os criados humanos ficam parados, de bandeja na mão, sem saber o que fazer com ela. Tília Vimeiro põe a jarra na mesa, tira o avental e sai andando pela estrada das aldeias, sem pressa. Atrás dela, um por um, os outros saem também.'
      ],
      fx: [{ flag: 'l_salao_fim' }, { rep: 'povo', v: 2 }, { xp: 300 }, { log: 'O banquete de sessenta anos do senhor Ylandor Solverde acabou.' }],
      op: [
        { t: 'Sair junto com os criados', fim: true },
        { t: 'Roubar uma jarra de seiva da mesa abandonada', fx: [{ trevas: 1, em: 'lider' }, { item: 'pocao_maior' }], fim: true },
        { t: 'Agradecer ao senhor pela hospitalidade', fim: true }
      ]
    },
    ofensa: {
      txt: [
        'Ylandor perde o interesse do jeito que só os eternos perdem: de uma vez e para sempre. Vira o rosto para a uva seguinte. Os guardiões acompanham o grupo até a estrada sem tocar em ninguém.',
        'Lá atrás, a música recomeça. Tília Vimeiro enche a taça seguinte. Amanhã a filha dela começa.'
      ],
      fx: [{ rep: 'vida', v: -1 }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Esperar Tília na estrada, no fim do turno dela', fim: true }
      ]
    },
    briga: {
      txt: [
        'Os guardiões caem e a seiva que escorre deles empapa as almofadas. Os elfos convidados assistem sem se levantar, com um interesse educado, como quem vê uma peça de teatro. Tília agarra a mão de {lider} e não solta até a estrada.',
        'Ela não volta para pegar nada. Não há nada no salão que fosse dela.'
      ],
      fx: [{ flag: 'l_salao_tilia' }, { rep: 'vida', v: -2 }, { rep: 'povo', v: 1 }, { xp: 250 }],
      op: [
        { t: 'Levar Tília até a aldeia dela, para buscar a filha', fim: true },
        { t: 'Sumir no mato antes da caçada', fim: true }
      ]
    },
    fuga: {
      txt: ['O grupo foge por baixo das mesas, entre almofadas e pernas de convidados que nem se dão ao trabalho de recolher os pés. Atrás, o banquete continua. Ninguém foi mandado atrás de ninguém: não vale a pressa.'],
      op: [
        { t: 'Correr até a estrada', fim: true },
        { t: 'Parar na borda do mato e olhar Tília, que continua servindo', fim: true }
      ]
    }
  }
});
C.chegada('m2_salao_banquetes', { cena: 'l_salao_banquetes', uma: 1 });
C.rumor({ reg: 'aelvarin', txt: 'Perto de Coração-de-Seiva há um salão onde um banquete começou no tempo da minha avó e ainda não acabou. Os criados que serviram o primeiro prato morreram de velhos. Os netos deles servem agora.', descobre: 'm2_salao_banquetes' });

/* ======================================================================
   O LIMIAR (segunda leva) — só depois que ele se abre
   ====================================================================== */

/* ---------- Campo dos Sinos Enterrados ---------- */
C.cena('l_sinos_enterrados', {
  t: 'A Nota Só',
  nos: {
    ini: {
      txt: [
        'O campo é uma encosta de terra morna, e da terra saem bocas de bronze: centenas de sinos enterrados até a borda, grandes como carroças, pequenos como punhos, verdes de tempo. Nenhum tem badalo. O chão aqui treme de leve, como a pele de um bicho que dorme.',
        'No meio do campo, cinco figuras de capuz cinzento e sineta no cinto cavam em volta do maior sino de todos, com pás e cordas, e já têm metade da boca dele de fora. Do outro lado, a vinte passos, uma mulher da Borda segura uma pedra em cada mão. Tem o braço escrito de carvão do pulso ao ombro. Chama-se Pia Três-Nós.',
        '— Por que vieram? — pergunta ela, sem tirar os olhos dos de capuz. É a pergunta da Borda. — Se vieram por isso aí, digam logo, que eu tenho pouca pedra.'
      ],
      fx: [{ flag: 'l_c_sinos_enterrados' }],
      op: [
        { t: 'Atacar os de capuz antes que soltem o sino', luta: { inim: [['sineiro', 2], ['mago_inimigo', 1]], ok: 'vitoria', fuga: 'fuga' } },
        { t: 'Perguntar aos de capuz para que querem o sino', ir: 'sineiros' },
        { t: 'Ajudar Pia a enterrar o sino de novo, mais fundo', teste: { atr: 'for', cd: 16, quem: 'grupo' }, ok: 'enterrado', falha: 'tremor' },
        { t: 'Deixar Pia escrever no braço o porquê de vocês, e seguir', ir: 'porque' }
      ]
    },
    sineiros: {
      txt: [
        'O de capuz que está mais perto apoia a pá no ombro. Tem a voz mansa de quem dá boa-noite a criança. — Todo sino quer tocar. Este aqui esperou mais que todos. Vamos levá-lo para cima, onde ele vai ser ouvido.',
        'Ele não diz onde é em cima. Não precisa. Lá no centro da cratera, acima da névoa, uma torre de ossos espera. Pia cospe no chão e aperta as pedras.'
      ],
      op: [
        { t: 'Lutar com eles', luta: { inim: [['sineiro', 2], ['mago_inimigo', 1]], ok: 'vitoria', fuga: 'fuga' } },
        { t: 'Deixar que levem o sino', fx: [{ rep: 'sino', v: 1 }, { trevas: 1, em: 'lider' }], ir: 'levado' },
        { t: 'Ajudar Pia a cobrir o sino enquanto eles discutem', teste: { atr: 'for', cd: 16, quem: 'grupo' }, ok: 'enterrado', falha: 'tremor' }
      ]
    },
    tremor: {
      txt: [
        'O chão treme de verdade. Todos os sinos do campo soam ao mesmo tempo, baixinho, uma nota só, comprida, que não entra pelos ouvidos: entra pelos dentes. Por um instante ninguém sabe o próprio nome. Pia lê o braço em voz alta, depressa, antes que o instante passe.'
      ],
      op: [
        { t: 'Morder o lábio e aguentar a nota até o fim', teste: { sv: 'sab', cd: 15, quem: 'todos' }, ok: 'enterrado', falha: 'levado', falhaFx: [{ cond: 'esquecido' }] },
        { t: 'Correr para fora do campo, tapando os ouvidos', fim: true }
      ]
    },
    vitoria: {
      txt: [
        'Os de capuz ficam caídos entre as bocas de bronze, e as sinetas dos cintos tilintam quando o chão treme. Pia não comemora. Junta as sinetas uma por uma, com um pano enrolado na mão para não tocar nelas, e as enterra longe, cada uma num buraco.',
        'Depois pega o carvão e escreve no braço de {lider}, com letra caprichada: ENTERROU O SINO. — Amanhã você não vai lembrar — diz. — Mas vai estar escrito.'
      ],
      fx: [{ flag: 'l_sinos_vitoria' }, { rep: 'sino', v: -1 }, { xp: 600 }, { log: 'No Campo dos Sinos Enterrados, os de capuz não levaram o sino maior.' }],
      op: [
        { t: 'Ajudar Pia a cobrir a boca do sino maior', fim: true },
        { t: 'Revistar os de capuz antes de ir', fx: [{ ouro: 60 }], fim: true }
      ]
    },
    enterrado: {
      txt: [
        'A terra morna volta para cima do bronze, pá por pá, até a boca do sino sumir. O chão, por baixo, para de tremer. Pia dá um nó no cordão que leva na cintura e encosta o nó na testa.',
        '— Enquanto existir esse nó, existe o que vocês fizeram — diz ela. — É assim que a gente lembra aqui.'
      ],
      fx: [{ flag: 'l_sinos_enterrado' }, { rep: 'sino', v: -1 }, { xp: 450 }],
      op: [
        { t: 'Pedir a Pia que escreva a data no braço de vocês', fim: true },
        { t: 'Ir embora antes que o chão volte a tremer', fim: true }
      ]
    },
    levado: {
      txt: [
        'Os de capuz amarram o sino maior com cordas grossas e o arrastam encosta acima, devagar, deixando um sulco fundo na terra quente. As sinetas dos cintos acompanham o passo. Pia joga a última pedra, que bate no bronze e faz soar uma nota que ninguém quer ouvir de novo.',
        'Quando eles somem na névoa, ela senta na borda de uma boca de bronze vazia e escreve no próprio braço, com força: VI LEVAREM.'
      ],
      fx: [{ flag: 'l_sinos_levado' }],
      op: [
        { t: 'Seguir o sulco na terra até onde der', fim: true },
        { t: 'Sentar ao lado de Pia', fim: true }
      ]
    },
    porque: {
      txt: [
        'Pia pega o carvão e escreve no braço de cada um a resposta que ouvir, palavra por palavra, sem corrigir nada. No fim assina embaixo: P. TRÊS-NÓS. É assim que se faz na Borda com quem chega. Quem esquecer por que veio vai poder ler.',
        '— Leva o teu porquê — diz ela, e volta a olhar para os de capuz e para as pedras que tem na mão.'
      ],
      fx: [{ flag: 'l_sinos_porque' }, { xp: 100 }],
      op: [
        { t: 'Voltar e ajudar Pia com os de capuz', luta: { inim: [['sineiro', 2], ['mago_inimigo', 1]], ok: 'vitoria', fuga: 'fuga' } },
        { t: 'Seguir caminho com o braço escrito', fim: true }
      ]
    },
    fuga: {
      txt: ['O grupo recua entre as bocas de bronze, e o chão treme sob os pés. Atrás, os de capuz voltam a cavar, e a voz mansa de um deles canta uma canção sem letra. Pia não recua. Pia nunca recua: amanhã ela não vai lembrar de ter tido medo.'],
      op: [
        { t: 'Sair do campo', fim: true },
        { t: 'Gritar para Pia correr', fim: true }
      ]
    }
  }
});
C.chegada('m2_sinos_enterrados', { cena: 'l_sinos_enterrados', uma: 1, se: { flag: 'limiar_aberto' } });
C.rumor({ reg: 'limiar', txt: 'Na encosta leste da cratera, depois das barracas dos esquecidos, há um campo de sinos de bronze enterrados até a boca, todos sem badalo. Os de capuz cinzento andam cavando por lá. Os da Borda andam com pedras nos bolsos.', se: { flag: 'limiar_aberto' }, descobre: 'm2_sinos_enterrados' });

/* ---------- Pegadas de Ninguém ---------- */
C.cena('l_pegadas', {
  t: 'A Corda Frouxa',
  nos: {
    ini: {
      txt: [
        'A terra da borda oeste é mole e morna, e guarda pegadas: milhares, descendo em direção ao centro da cratera. Pés descalços, botas, sandálias, cascos, patas, uma roda de carroça. Nenhuma volta. As mais antigas são rasas e lisas como cicatriz. As mais novas ainda estão úmidas.',
        'Na última pedra branca, sentada, uma mulher da Borda segura uma corda que desce pela encosta e some na névoa cinzenta. A corda está frouxa. Ela se chama Aya da Palma e tem na palma da mão, escrito a carvão, com letra de quem escreveu muitas vezes: DUN. IRMÃO. NÃO SOLTAR.',
        '— Ele foi buscar o porquê dele — diz Aya, sem desviar os olhos da névoa. — Faz um dia. A corda parou de puxar à noite. Eu não sei se ele soltou ou se esqueceu que estava amarrado.'
      ],
      fx: [{ flag: 'l_c_pegadas' }],
      op: [
        { t: 'Puxar a corda junto com Aya', teste: { atr: 'for', cd: 15, quem: 'grupo' }, ok: 'traz', falha: 'fim_corda' },
        { t: 'Seguir as pegadas, de mão na corda, até onde ela termina', teste: { sv: 'sab', cd: 16, quem: 'todos' }, ok: 'fim_corda', falha: 'fim_corda', falhaFx: [{ cond: 'esquecido' }] },
        { t: 'Cortar a corda, para que a névoa não puxe Aya também', fx: [{ trevas: 1, em: 'lider' }], ir: 'corte' }
      ]
    },
    fim_corda: {
      txt: [
        'Na névoa, as cores desbotam a cada passo, e alguém do grupo esquece por um instante o nome de quem está ao lado. A corda termina num homem sentado no chão entre as pegadas, escrevendo com o dedo na terra o próprio nome, uma vez e outra e outra. É Dun. O braço dele está limpo: nenhuma palavra de carvão.',
        'Ao lado dele, de pé, estão dois vultos de pele de vidro com os rostos do grupo. Olham {voces} do jeito que um espelho olha.'
      ],
      op: [
        { t: 'Enfrentar os reflexos', luta: { inim: [['reflexo', 2]], ok: 'traz', fuga: 'perdidos' } },
        { t: 'Agarrar Dun pelo braço e correr de volta pela corda', teste: { per: 'atletismo', cd: 16, quem: 'melhor' }, ok: 'traz', falha: 'perdidos' }
      ]
    },
    traz: {
      txt: [
        'Dun sai da névoa andando de costas, segurando a corda com as duas mãos, e sorri para Aya do jeito que se sorri para uma desconhecida simpática. Não sabe quem ela é. Não sabe quem ele é. Sabe só que estava indo para algum lugar, e que era importante.',
        'Aya pega o carvão. As mãos dela não tremem. — Teu nome é Dun — diz, e escreve no braço dele. — Eu sou tua irmã. Você veio de longe. — E escreve isso também, linha por linha, até o ombro, como se faz na Borda com quem acorda sem saber de nada.'
      ],
      fx: [{ flag: 'l_pegadas_dun' }, { rep: 'povo', v: 1 }, { xp: 600 }, { log: 'Na borda oeste da cratera, Dun foi trazido de volta pela corda, sem lembrança nenhuma.' }],
      op: [
        { t: 'Ajudar Aya a escrever tudo o que ela lembra dele', fim: true },
        { t: 'Deixar os dois a sós com o carvão', fim: true },
        { t: 'Escrever no próprio braço o nome de Dun, por via das dúvidas', fim: true }
      ]
    },
    perdidos: {
      txt: [
        'O grupo volta pela corda sozinho, aos tropeços, e a névoa solta a gente devagar, como quem devolve um objeto emprestado. Alguém chega à pedra branca sem lembrar o próprio sobrenome e tem de lê-lo na palma da mão de Aya, que o escreveu ali sem perguntar.',
        'A corda continua frouxa. Aya volta a sentar na pedra e a segurá-la. Vai segurar até esquecer por quê.'
      ],
      fx: [{ cond: 'esquecido', em: 'escolher' }, { xp: 200 }],
      op: [
        { t: 'Sentar com Aya até o anoitecer', fim: true },
        { t: 'Ir embora sem olhar para as pegadas', fim: true }
      ]
    },
    corte: {
      txt: [
        'A faca corta a corda com um som seco. A ponta solta escorrega pela encosta e some na névoa, devagar, como uma cobra cansada. Aya fica olhando a própria mão vazia.',
        'Depois de um tempo, ela vira a palma para cima e lê em voz alta: DUN. IRMÃO. NÃO SOLTAR. Lê de novo. Franze a testa. — Quem é Dun? — pergunta ao grupo, com toda a educação da Borda.'
      ],
      op: [
        { t: 'Dizer a verdade a ela', fim: true },
        { t: 'Dizer que ninguém sabe', fim: true },
        { t: 'Escrever embaixo, na palma dela: ELE FOI', fim: true }
      ]
    }
  }
});
C.chegada('m2_pegadas', { cena: 'l_pegadas', uma: 1, se: { flag: 'limiar_aberto' } });
C.rumor({ reg: 'limiar', txt: 'Na borda oeste da cratera a terra guarda as pegadas de todo mundo que desceu para o centro. Nenhuma volta. Os da Borda descem amarrados por uma corda, com alguém segurando a outra ponta. Às vezes a corda fica frouxa.', se: { flag: 'limiar_aberto' }, descobre: 'm2_pegadas' });
