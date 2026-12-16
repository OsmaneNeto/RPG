/* Crônicas de Vaelmor — eventos e rumores, parte 5: Aelvarin e Planície Rubra. Prefixo e_. */
'use strict';
C.arquivo('eventos');

/* ======================================================================
   AELVARIN (nível 3 a 8)
   ====================================================================== */

/* ---------- A colheita na beira da estrada ---------- */
C.evento({ id: 'e_aelv_colheita', reg: 'aelvarin', p: 2, uma: true, se: { semFlag: 'imp_vida_morto' }, cena: 'e_aelv_colheita' });
C.cena('e_aelv_colheita', {
  t: 'A Colheita na Beira da Estrada',
  nos: {
    ini: {
      txt: [
        'Numa clareira de beira de estrada, um sacerdote da Seiva, alto e belo, de mãos finas, colhe anos de uma família humana com um espinho de prata e um cálice. Cada gota que cai no cálice é dourada. A cada gota, o pai envelhece um pouco: o cabelo branqueia, a pele cede.',
        'A filha espera a vez sentada num toco. Tem oito anos e o cabelo já está grisalho nas têmporas. — Ela paga o resto — diz o sacerdote, educado. — A família deve doze anos nesta colheita.',
        'Ao lado dele, uma dríade de pele de casca sorri para o grupo com um sorriso bonito demais.'
      ],
      op: [
        { t: 'Oferecer anos próprios no lugar dos da menina', fx: [{ dom: 'anos_pagos', em: 'escolher' }, { cond: 'envelhecido', em: 'ator' }, { rep: 'povo', v: 1 }], ir: 'troca' },
        { t: 'Atacar o sacerdote', luta: { inim: [['sacerdote_seiva', 1], ['driade', 1]], ok: 'calice', fuga: 'menina', titulo: 'O coletor do Dízimo' } },
        { t: 'Ficar e assistir', ir: 'menina' },
        { t: 'Seguir caminho', fim: true }
      ]
    },
    troca: {
      txt: [
        'O sacerdote ergue uma sobrancelha perfeita e aceita, porque um ano é um ano. O espinho de prata entra no pulso de {ator} sem dor. A dor vem depois, de dentro, como se alguém tirasse uma gaveta inteira do corpo.',
        'Quando termina, {ator} tem cabelos brancos nas têmporas e uma calma estranha, de gente velha. A menina olha para as mãos de {ator} e depois para as próprias.'
      ],
      op: [
        { t: 'Dizer à menina que corra para longe da clareira', fim: true },
        { t: 'Perguntar ao sacerdote quanto vale um ano de gente', fx: [{ log: 'Um sacerdote da Seiva disse que um ano de humano vale três goles numa festa. Disse sem maldade nenhuma.' }], fim: true }
      ]
    },
    menina: {
      txt: [
        'O espinho de prata entra no pulso da menina. Ela não chora: já sabe como é. Quando termina, o cabelo dela está branco até as pontas, e ela se levanta do toco devagar, apoiando a mão no joelho, como uma avó.',
        'O sacerdote sela o cálice com cera e agradece à família pela contribuição. A dríade acena.'
      ],
      op: [
        { t: 'Dar à família alguma coisa para o inverno (5 po)', se: { ouro: 5 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -5 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Cuspir no chão aos pés do sacerdote', fx: [{ rep: 'vida', v: -1 }], fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    calice: {
      txt: [
        'O sacerdote cai na relva e o cálice tomba, derramando os anos dourados no chão. A grama onde eles caem cresce um palmo num instante e floresce. A dríade some dentro de uma árvore com um grito agudo.',
        'O pai olha para as mãos, agora velhas. Os anos que saíram dele estão na grama. Não voltam.'
      ],
      fx: [{ rep: 'vida', v: -2 }, { rep: 'povo', v: 1 }, { ouro: 10 }],
      op: [
        { t: 'Levar a família para longe da clareira', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Recolher o que sobrou no fundo do cálice e beber', fx: [{ trevas: 1, em: 'escolher' }, { cura: 'tudo', em: 'ator' }], fim: true }
      ]
    }
  }
});

/* ---------- O fugitivo do Dízimo ---------- */
C.evento({ id: 'e_aelv_fugitivo', reg: 'aelvarin', p: 2, cena: 'e_aelv_fugitivo' });
C.cena('e_aelv_fugitivo', {
  t: 'O Fugitivo do Dízimo',
  nos: {
    ini: {
      txt: [
        'Um homem corre entre as árvores, descalço, com os pés sangrando. Tem uns trinta anos e o rosto de um velho de sessenta. Ao ver o grupo, cai de joelhos. — Me escondam. Eu não pago mais. Não tenho mais o que pagar.',
        'Atrás dele, a floresta se fecha. Raízes saem do chão como cobras e os galhos baixam devagar. Uma árvore inteira dá um passo à frente, e duas mulheres de pele de casca caminham ao lado dela.'
      ],
      op: [
        { t: 'Esconder o homem entre as raízes velhas', teste: { per: 'furtividade', cd: 14 }, ok: 'livre', falha: 'raizes' },
        { t: 'Ficar entre ele e a floresta', luta: { inim: [['arvore_desperta', 1], ['driade', 2]], ok: 'livre', fuga: 'raizes' } },
        { t: 'Entregar o homem à floresta', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'vida', v: 1 }], ir: 'raizes' },
        { t: 'Correr para o outro lado', fim: true }
      ]
    },
    livre: {
      txt: [
        'Quando o barulho de galhos para, o homem ainda está ali, encolhido entre raízes mortas. Chama-se Odo. Pagou quarenta anos em três colheitas para cobrir o dízimo da mãe, que já não tinha o que dar. Ela morreu na quarta colheita. Ele fugiu na quinta.',
        '— Para onde vai quem foge? — ele pergunta. Ninguém sabe responder.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }, { xp: 50 }],
      op: [
        { t: 'Levá-lo até a estrada para fora da floresta', fx: [{ dias: 0.5 }], fim: true },
        { t: 'Dar a ele comida para o caminho', se: { item: 'racao' }, fx: [{ tira: 'racao' }], fim: true },
        { t: 'Desejar sorte e seguir', fim: true }
      ]
    },
    raizes: {
      txt: [
        'As raízes pegam o homem pelos tornozelos e o puxam para dentro da floresta, de costas, gritando, com as unhas abrindo sulcos na terra. O grito para longe, de repente.',
        'Amanhã, na borda do Bosque dos Enforcados, vai haver um galho novo com um fruto novo.'
      ],
      op: [
        { t: 'Seguir viagem sem olhar para as árvores', fim: true },
        { t: 'Marcar o lugar com uma pedra, para alguém lembrar dele', fx: [{ log: 'Odo, fugitivo do Dízimo, foi levado pelas raízes perto da estrada de Aelvarin.' }], fim: true }
      ]
    }
  }
});

/* ---------- Os pássaros que falam ---------- */
C.evento({ id: 'e_aelv_passaros', reg: 'aelvarin', p: 2, cena: 'e_aelv_passaros' });
C.cena('e_aelv_passaros', {
  t: 'Os Pássaros Que Falam',
  nos: {
    ini: {
      txt: [
        'Num trecho de mata fechada, os pássaros cantam com voz humana. Não imitam: repetem. "Mãe." "Não, por favor." "Eu pago, eu pago." "Diz para a Ana que eu..." A frase sempre para no mesmo lugar.',
        'Um pássaro pequeno e cinzento pousa num galho baixo e repete, com voz de homem cansado, um endereço: a terceira casa depois do poço, na Clareira do Dízimo. E um nome: Ana.',
        'Mais adentro, onde o canto é mais alto, há teias brilhando entre os troncos.'
      ],
      op: [
        { t: 'Seguir o canto até onde ele começa', ir: 'ninho' },
        { t: 'Anotar o recado do pássaro e seguir', fx: [{ log: 'Um pássaro de Aelvarin repete um recado para Ana, da terceira casa depois do poço, na Clareira do Dízimo.' }], fim: true },
        { t: 'Espantar os pássaros e seguir', fim: true }
      ]
    },
    ninho: {
      txt: [
        'O canto leva a uma árvore enorme, coberta de teia, onde estão presos os corpos dos que fugiram do Dízimo e se perderam. Os pássaros fazem ninho nos ombros deles e aprendem as últimas palavras.',
        'As aranhas descem do alto, três, grandes como cães. Uma delas tem um pássaro cinzento na boca.'
      ],
      op: [
        { t: 'Lutar contra as aranhas', luta: { inim: [['aranha_gigante', 3]], ok: 'corpos', fuga: 'mata' } },
        { t: 'Recuar devagar, sem tirar os olhos delas', ir: 'mata' }
      ]
    },
    corpos: {
      txt: ['Quando as aranhas param de se mexer, a árvore fica em silêncio pela primeira vez. Entre os casulos há moedas, um anel, uma faca e, na mão de um homem, um bilhete dobrado: "Ana, eu volto na colheita."'],
      fx: [{ ouro: 12 }, { xp: 50 }, { log: 'Um bilhete para Ana, da terceira casa depois do poço, na Clareira do Dízimo: eu volto na colheita.' }],
      op: [
        { t: 'Cortar os casulos e enterrar os corpos', fx: [{ rep: 'povo', v: 1 }, { dias: 0.5 }], fim: true },
        { t: 'Levar o bilhete e seguir', fim: true }
      ]
    },
    mata: {
      txt: ['O grupo sai da mata com o canto atrás. Por muito tempo os pássaros acompanham a estrada, de galho em galho, repetindo a mesma frase: diz para a Ana que eu... Sempre para no mesmo lugar.'],
      op: [
        { t: 'Voltar à árvore', luta: { inim: [['aranha_gigante', 3]], ok: 'corpos', fuga: 'mata' } },
        { t: 'Tapar os ouvidos e seguir', fim: true }
      ]
    }
  }
});

/* ---------- Os ursos bêbados de seiva ---------- */
C.evento({ id: 'e_aelv_ursos', reg: 'aelvarin', p: 2, cena: 'e_aelv_ursos' });
C.cena('e_aelv_ursos', {
  t: 'Bêbados de Seiva',
  nos: {
    ini: {
      txt: [
        'Um urso pardo do tamanho de uma carroça cambaleia pela trilha, com o focinho dourado e brilhante. Lambeu seiva de algum canal rompido: anos humanos destilados. Os olhos estão vidrados, e ele não cansa nem para.',
        'Atrás vem outro, maior. Os dois quebram árvores pequenas como quem quebra palha. Na frente deles, um lenhador subiu num toco e grita por ajuda.'
      ],
      op: [
        { t: 'Lutar contra os ursos', luta: { inim: [['urso_pardo', 2]], ok: 'canal', fuga: 'espinhos' } },
        { t: 'Atrair os ursos para longe com comida (2 rações)', se: { item: 'racao' }, mostrar: 'Sem comida para jogar.', fx: [{ tira: 'racao', q: 2 }], ir: 'canal' },
        { t: 'Acalmar os ursos com voz baixa e mãos abertas', teste: { per: 'adestrar', cd: 15 }, ok: 'canal', falha: 'espinhos' },
        { t: 'Deixar o lenhador no toco', fim: true }
      ]
    },
    canal: {
      txt: [
        'Os ursos caem, ou se afastam pela mata, tontos. O lenhador desce do toco tremendo. Ele sabe onde é o canal rompido: um aqueduto de seiva que leva anos para a capital. — Rompeu ontem — diz. — Os elfos ainda não perceberam. Tem anos escorrendo no chão.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Ir até o canal e beber um pouco da seiva', fx: [{ trevas: 1, em: 'escolher' }, { cura: 'tudo', em: 'todos' }], fim: true },
        { t: 'Ajudar o lenhador a entupir o canal com barro', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    espinhos: {
      txt: ['Os ursos são fortes demais, ou bêbados demais para sentir dor. A retirada é por dentro de um espinheiro. Lá atrás, o toco do lenhador range e cede.'],
      fx: [{ dano: '1d6', t: 'perf', em: 'aleatorio' }],
      op: [
        { t: 'Voltar pelo lenhador', luta: { inim: [['urso_pardo', 2]], ok: 'canal', fuga: 'espinhos' } },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* ---------- A macieira fora de época ---------- */
C.evento({ id: 'e_aelv_macieira', reg: 'aelvarin', p: 1, cena: 'e_aelv_macieira' });
C.cena('e_aelv_macieira', {
  t: 'A Macieira Fora de Época',
  nos: {
    ini: {
      txt: [
        'Numa clareira silenciosa há uma macieira cheia de frutos dourados, maduros, perfeitos, fora de época. Embaixo, sentados, três viajantes de bochechas rosadas sorriem com caroços no colo. Não se mexem há algum tempo, mas respiram.',
        'O cheiro dos frutos é o da cozinha da infância de cada um. Para cada pessoa, um cheiro diferente.'
      ],
      op: [
        { t: 'Comer um fruto', teste: { sv: 'sab', cd: 14 }, ok: 'doce', falha: 'sono' },
        { t: 'Colher frutos para a viagem, sem comer', fx: [{ trevas: 1, em: 'escolher' }], ir: 'colhidos' },
        { t: 'Sair da clareira sem tocar em nada', fim: true }
      ]
    },
    doce: {
      txt: [
        'O fruto tem gosto de uma tarde específica, de um dia que ninguém mais lembrava. Por um momento {ator} está lá de novo, pequen{ator.o}, com alguém que já morreu cozinhando ao lado.',
        'Na volta, {ator} tem o rosto molhado e uma força nova nas pernas. E entende o que são os frutos: anos. Anos de alguém, crescidos em galho.'
      ],
      fx: [{ cura: '2d8', em: 'ator' }, { cond: 'inspirado', em: 'ator' }],
      op: [
        { t: 'Acordar os três viajantes antes de ir', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora com o gosto ainda na boca', fim: true }
      ]
    },
    sono: {
      txt: ['O fruto tem gosto de casa, e casa é bom demais para sair. {ator} senta embaixo da árvore com o caroço no colo, sorrindo. É preciso muito tempo e muita água no rosto para {ator.ele} levantar de novo. Ninguém sabe dizer quanto tempo passou.'],
      fx: [{ dias: 1 }],
      op: [
        { t: 'Arrastar os três viajantes para fora da clareira também', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora sem olhar a árvore', fim: true }
      ]
    },
    colhidos: {
      txt: ['Fora da clareira, os frutos continuam perfeitos. Cada um alimenta como uma refeição inteira. Quem come sente, por um instante, a saudade de alguém que nunca conheceu.'],
      fx: [{ item: 'racao', q: 3 }],
      op: [
        { t: 'Guardar os frutos e não pensar de onde vieram', fim: true },
        { t: 'Enterrar um fruto na beira da estrada, por respeito', fx: [{ tira: 'racao' }, { trevas: -1, em: 'escolher' }], fim: true }
      ]
    }
  }
});

/* ---------- Mundo: a Imperatriz Verdejante morta ---------- */
C.evento({ id: 'e_aelv_outono', reg: 'aelvarin', p: 3, se: { imp: 'vida', v: 'morto' }, cena: 'e_aelv_outono' });
C.cena('e_aelv_outono', {
  t: 'O Primeiro Outono',
  nos: {
    ini: {
      txt: [
        'As folhas de Aelvarin estão caindo. Ninguém na floresta sabe o que é isso. Os elfos param nas trilhas olhando para cima, com folhas amarelas no cabelo, sem entender. Desde que a Imperatriz Verdejante caiu, a seiva parou de correr para a capital.',
        'Na beira da estrada, uma elfa de vestido fino está sentada numa pedra, olhando as próprias mãos. Tem rugas. Pequenas, nos nós dos dedos. É a primeira ruga da vida dela, e ela tem novecentos anos.',
        'Um grupo de lavradores humanos da Clareira do Dízimo passa pela estrada com foices e para ao vê-la.'
      ],
      op: [
        { t: 'Ficar entre a elfa e os lavradores e falar com eles', teste: { per: 'persuasao', cd: 14 }, ok: 'conversa', falha: 'foices' },
        { t: 'Deixar os lavradores decidirem', ir: 'foices' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    foices: {
      txt: [
        'O mais velho dos lavradores, um homem de vinte e cinco anos com rosto de oitenta, chega perto da elfa e não diz nada por um tempo. Depois tira o chapéu e mostra o cabelo branco. — Agora você sabe — diz.',
        'Os outros apertam o cabo das foices. A elfa não tenta fugir.'
      ],
      op: [
        { t: 'Puxar a elfa para trás de si e encarar a aldeia', fx: [{ rep: 'povo', v: -1 }, { rep: 'vida', v: 1 }], fim: true },
        { t: 'Virar as costas: é a vez deles', fx: [{ rep: 'povo', v: 1 }, { trevas: 1, em: 'lider' }], fim: true },
        { t: 'Pedir ao velho que mostre a ela o resto, mas sem foice', ir: 'conversa' }
      ]
    },
    conversa: {
      txt: [
        'Os lavradores cospem no chão e seguem viagem. A elfa não agradece. Pergunta, com uma curiosidade quase infantil, se dói. Envelhecer. Se dói todo dia ou só no começo.',
        'Ela mostra a ruga como quem mostra uma joia nova. — Na capital estão todos chorando — diz. — Eu acho bonito. Será que estou ficando louca?'
      ],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Dizer que dói, e que é bonito também', fim: true },
        { t: 'Dizer que agora ela sabe quanto custava a seiva', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

/* ---------- Rumores de Aelvarin ---------- */
C.rumor({ reg: 'aelvarin', txt: 'Em Coração-de-Seiva, os elfos servem a seiva em taças de vidro fino nos banquetes. Dizem que cada gole tem gosto de um verão diferente. Os verões são de gente da Clareira do Dízimo.' });
C.rumor({ reg: 'aelvarin', txt: 'Na Clareira do Dízimo há uma árvore onde se penduram as cascas de quem pagou tudo. Quando venta, as cascas batem umas nas outras com barulho de dente.' });
C.rumor({ reg: 'aelvarin', txt: 'O Bosque dos Enforcados cresceu em volta dos corpos dos fugitivos do Dízimo. Os lenhadores humanos se recusam a cortar aquelas árvores: dizem que a madeira sangra e chama pelo nome.' });
C.rumor({ reg: 'aelvarin', txt: 'Uma criança de oito anos da Clareira tem cabelo branco e dentes moles. Os sacerdotes dizem que ela teve sorte: pagou de uma vez o dízimo da família inteira.' });
C.rumor({ reg: 'aelvarin', txt: 'Os pássaros de Aelvarin cantam com voz humana. Os caçadores dizem que são as vozes dos que fugiram do Dízimo, e que quem segue o canto encontra o lugar onde eles foram pegos.' });

/* ======================================================================
   PLANÍCIE RUBRA (nível 3 a 6)
   ====================================================================== */

/* ---------- Meninos de lança ---------- */
C.evento({ id: 'e_rubra_meninos', reg: 'planicie_rubra', p: 2, cena: 'e_rubra_meninos' });
C.cena('e_rubra_meninos', {
  t: 'Meninos de Lança',
  nos: {
    ini: {
      txt: [
        'Na beira da estrada, um recrutador de mercenários de chapéu de plumas faz negócio com uma mulher magra. Ela vende o filho, um menino de doze anos com os joelhos ralados, por dois sacos de farinha e uma galinha. O menino carrega a própria lança, maior que ele.',
        '— Come pouco e corre rápido — diz a mulher, sem olhar para o filho. — Corre mais que flecha, esse aí.',
        'O recrutador ri. Atrás dele, numa carroça, há mais seis meninos, todos de lança.'
      ],
      op: [
        { t: 'Comprar o menino de volta para a mãe (12 po)', se: { ouro: 12 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -12 }, { rep: 'povo', v: 1 }], ir: 'comprado' },
        { t: 'Dar comida à mulher no lugar da venda (3 rações)', se: { item: 'racao' }, mostrar: 'Sem ração para dar.', fx: [{ tira: 'racao', q: 3 }, { rep: 'povo', v: 1 }], ir: 'comprado' },
        { t: 'Tomar os meninos à força', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'carroca', fuga: 'marcha', titulo: 'O recrutador e seus homens' } },
        { t: 'Seguir caminho: é a planície', fim: true }
      ]
    },
    comprado: {
      txt: [
        'A mulher aceita, mas não sorri. Pega o filho pela orelha e o leva para casa, e o menino olha para trás, para a carroça, com inveja dos outros seis. Ele queria ir. Lá, pelo menos, tem comida.',
        'O recrutador dá de ombros e escreve outro nome na lista.'
      ],
      op: [
        { t: 'Comprar também os outros seis (60 po)', se: { ouro: 60 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -60 }, { rep: 'povo', v: 2 }], fim: true },
        { t: 'Dizer ao menino que a lança vai continuar maior que ele por muito tempo', fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    carroca: {
      txt: [
        'O recrutador morre com as plumas do chapéu enfiadas na lama. Os meninos da carroça não fogem: esperam ordens, segurando as lanças com as duas mãos, porque é a única coisa que sabem fazer agora.',
        'O mais velho, de uns treze anos, pergunta quem é o capitão agora.'
      ],
      fx: [{ ouro: 20 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Mandar todos para casa', fim: true },
        { t: 'Pagar alguém no Acampamento Rubro para cuidar deles (10 po)', se: { ouro: 10 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -10 }, { rep: 'povo', v: 2 }], fim: true },
        { t: 'Dizer que ninguém é capitão e ir embora', fim: true }
      ]
    },
    marcha: {
      txt: ['Os mercenários lutam melhor do que parecia. O grupo recua, e a carroça segue pela estrada com sete meninos agora, cantando uma canção de marcha que aprenderam há uma hora.'],
      op: [
        { t: 'Ir atrás da carroça', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'carroca', fuga: 'marcha', titulo: 'O recrutador e seus homens' } },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* ---------- A marcha da manhã ---------- */
C.evento({ id: 'e_rubra_marcha', reg: 'planicie_rubra', p: 2, cena: 'e_rubra_marcha' });
C.cena('e_rubra_marcha', {
  t: 'A Marcha da Manhã',
  nos: {
    ini: {
      txt: [
        'De madrugada, a terra vermelha se mexe. Os soldados mortos da véspera se levantam, sacodem a lama da farda, procuram a espada e entram em fila, como todo dia. Ninguém mandou parar.',
        'Um esqueleto de sargento passa contando os passos em voz alta. Um morto mais novo, ainda com carne no rosto, aperta uma carta lacrada contra o peito.',
        'A fila vem direto para onde o grupo acampou.'
      ],
      op: [
        { t: 'Abrir caminho e ficar imóvel', ir: 'carta' },
        { t: 'Gritar ordem de alto', teste: { per: 'intimidacao', cd: 14 }, ok: 'alto', falha: 'pisoteados' },
        { t: 'Lutar contra a fila', luta: { inim: [['esqueleto', 5]], ok: 'carta', fuga: 'pisoteados' } }
      ]
    },
    carta: {
      txt: [
        'A fila passa, ou cai. Na lama vermelha ficou a carta lacrada do morto mais novo. O lacre é de uma aldeia de Durnhal.',
        'Dentro, numa letra cuidadosa: "Se a carta chegar, é porque eu não cheguei. Não me esperem. Não me enterrem de bruços. Prefiro levantar e voltar para casa andando, nem que demore."'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Guardar a carta para entregar em Durnhal', fx: [{ log: 'Carta de um soldado morto na Planície Rubra: não me enterrem de bruços, prefiro voltar para casa andando.' }], fim: true },
        { t: 'Queimar a carta para ele não ter mais para onde voltar', fx: [{ trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    alto: {
      txt: [
        'O sargento esqueleto para. A fila inteira para atrás dele, num baque de botas. Ele vira a cabeça devagar, esperando a próxima ordem, e a próxima ordem não vem, porque ninguém sabe qual dar.',
        'Por fim alguém grita: dispensados. Os mortos caem ao mesmo tempo, como marionetes de fio cortado, e não levantam mais naquela manhã.'
      ],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Procurar a carta do morto mais novo', ir: 'carta' },
        { t: 'Seguir viagem antes que alguém dê outra ordem', fim: true }
      ]
    },
    pisoteados: {
      txt: ['A fila não desvia. Os mortos passam por cima do acampamento sem olhar, chutando a fogueira, pisando nas mochilas, levando o que fica preso nas botas. Quando passam, falta comida e sobra barro.'],
      fx: [{ tira: 'racao', q: 2 }, { dano: '1d6', t: 'cont', em: 'todos' }],
      op: [
        { t: 'Ir atrás da fila buscar o que foi levado', luta: { inim: [['esqueleto', 5]], ok: 'carta', fuga: 'pisoteados' } },
        { t: 'Juntar o que sobrou e seguir', fim: true }
      ]
    }
  }
});

/* ---------- Os arrancadores de dente ---------- */
C.evento({ id: 'e_rubra_dentes', reg: 'planicie_rubra', p: 2, cena: 'e_rubra_dentes' });
C.cena('e_rubra_dentes', {
  t: 'Os Arrancadores de Dente',
  nos: {
    ini: {
      txt: [
        'No campo da batalha de ontem, homens e mulheres de avental de couro andam entre os corpos com alicates, arrancando dentes de ouro e anéis. Trabalham rápido: os mortos levantam na manhã seguinte, e ninguém quer estar por perto.',
        'Do outro lado do campo, os carniçais chegaram antes. Três, magros, de joelhos, comendo. Um deles levanta a cabeça e olha para os arrancadores com uma inveja quase humana.'
      ],
      op: [
        { t: 'Lutar contra os carniçais', luta: { inim: [['carnical', 3]], ok: 'campo', fuga: 'noite' } },
        { t: 'Juntar-se aos arrancadores', fx: [{ ouro: 10 }, { trevas: 1, em: 'escolher' }], ir: 'noite' },
        { t: 'Seguir caminho', fim: true }
      ]
    },
    campo: {
      txt: [
        'Os carniçais morrem com a boca cheia. Os arrancadores agradecem de longe, sem parar de trabalhar. A chefe deles, uma velha de olho de vidro, joga para o grupo uma bolsinha que tilinta.',
        '— Pela proteção — diz. — E pelos dentes dos carniçais, que alguns têm ouro também. De quando eram gente.'
      ],
      fx: [{ ouro: 12 }],
      op: [
        { t: 'Aceitar e ir embora', fim: true },
        { t: 'Enterrar alguns soldados de bruços, com pregos, antes de ir', fx: [{ rep: 'povo', v: 1 }, { dias: 0.5 }], fim: true }
      ]
    },
    noite: {
      txt: ['O trabalho vai até o anoitecer, e o anoitecer chega rápido. Os carniçais cercam o campo, e os arrancadores correm com os aventais cheios, deixando para trás quem é mais lento.'],
      op: [
        { t: 'Ficar e lutar contra os carniçais', luta: { inim: [['carnical', 3]], ok: 'campo', fuga: 'noite' } },
        { t: 'Correr junto com os arrancadores', fim: true }
      ]
    }
  }
});

/* ---------- O mago que vende para os dois lados ---------- */
C.evento({ id: 'e_rubra_mago', reg: 'planicie_rubra', p: 1, se: { nivel: 5 }, cena: 'e_rubra_mago' });
C.cena('e_rubra_mago', {
  t: 'Mortos Ensinados',
  nos: {
    ini: {
      txt: [
        'Numa tenda de lona azul no meio da planície, um homem de óculos ensina esqueletos a marchar em ritmo de dança. Ele está muito satisfeito. — Mortos de graça, todos os dias — diz, sem que ninguém pergunte. — Ferro e Seiva pagam fortuna por quem os comande.',
        'Dois guarda-costas armados observam o grupo. Na mesa há um livro de feitiços aberto, um contrato com o selo de Ferro e outro com o selo da Seiva.'
      ],
      op: [
        { t: 'Atacar o mago', luta: { inim: [['mago_inimigo', 1], ['bandido', 2]], ok: 'tenda', fuga: 'fora' } },
        { t: 'Ler os contratos às escondidas', teste: { per: 'investigacao', cd: 14 }, ok: 'contratos', falha: 'fora' },
        { t: 'Seguir caminho', fim: true }
      ]
    },
    contratos: {
      txt: ['Os dois contratos são iguais, palavra por palavra: mil mortos treinados, entregues na primavera, para atacar o outro lado. Assinados no mesmo dia. O mago vende a guerra inteira, dos dois lados, e ganha duas vezes com cada morto.'],
      op: [
        { t: 'Rasgar os contratos e atacar', luta: { inim: [['mago_inimigo', 1], ['bandido', 2]], ok: 'tenda', fuga: 'fora' } },
        { t: 'Copiar os contratos e seguir', fx: [{ xp: 100 }, { log: 'Um mago da Planície Rubra vende mortos treinados para Ferro e Seiva, com contratos iguais assinados no mesmo dia.' }], fim: true }
      ]
    },
    tenda: {
      txt: ['O mago cai em cima do próprio livro, com os óculos tortos. Lá fora, os esqueletos param no meio do passo de dança e desabam. Na tenda há ouro dos dois impérios, separado em duas caixas com etiqueta.'],
      fx: [{ ouro: 40 }],
      op: [
        { t: 'Levar as duas caixas', fim: true },
        { t: 'Queimar a tenda com o livro dentro', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    fora: {
      txt: ['Os guarda-costas põem o grupo para fora da tenda, com educação e com espadas. — O mestre não atende sem hora marcada. — Lá dentro, o mago volta a contar o ritmo: um, dois, três; um, dois, três.'],
      op: [
        { t: 'Voltar com as armas na mão', luta: { inim: [['mago_inimigo', 1], ['bandido', 2]], ok: 'tenda', fuga: 'fora' } },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* ---------- Os dois lados da fogueira ---------- */
C.evento({ id: 'e_rubra_capa', reg: 'planicie_rubra', p: 2, se: { semFlag: 'imp_ferro_morto' }, cena: 'e_rubra_capa' });
C.cena('e_rubra_capa', {
  t: 'Os Dois Lados da Capa',
  nos: {
    ini: {
      txt: [
        'Numa vala seca, perto de uma fogueira pequena, dois soldados dividem a mesma capa: um rapaz de Durnhal, com o Juramento no peito, e uma elfa de Aelvarin de farda verde rasgada. Eles se assustam com o grupo e ficam de pé, cada um com a mão na arma.',
        '— A gente não está lutando — diz o rapaz. — A gente só não está lutando.',
        'No alto do morro, uma patrulha de Ferro procura alguém com tochas.'
      ],
      op: [
        { t: 'Ajudar os dois a se esconder', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'escondidos', falha: 'patrulha' },
        { t: 'Subir o morro e enfrentar a patrulha', luta: { inim: [['juramentado', 2]], ok: 'escondidos', fuga: 'patrulha' } },
        { t: 'Chamar a patrulha', fx: [{ ouro: 10 }, { rep: 'ferro', v: 1 }, { trevas: 1, em: 'escolher' }], ir: 'patrulha' },
        { t: 'Fingir que não viu ninguém', fim: true }
      ]
    },
    escondidos: {
      txt: [
        'A patrulha passa, ou não passa mais. Os dois soldados ficam abraçados na vala até o barulho sumir. Vão para o norte, ela diz, para o Ermo, onde ninguém pergunta o lado de ninguém porque o frio mata todo mundo igual.',
        'Ele dá ao grupo a única coisa de valor que tem: uma fivela de prata que era do pai.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 50 }, { ouro: 3 }],
      op: [
        { t: 'Dar a eles comida para a viagem (2 rações)', se: { item: 'racao' }, fx: [{ tira: 'racao', q: 2 }], fim: true },
        { t: 'Desejar sorte aos dois', fim: true },
        { t: 'Avisar que o frio do Ermo também não perdoa ninguém', fim: true }
      ]
    },
    patrulha: {
      txt: ['As tochas descem o morro. Os juramentados encontram a vala, e os dois soldados não fogem: ficam de pé, de mãos dadas, porque não há para onde ir. A patrulha amarra o rapaz para a forca e a elfa para a troca de prisioneiros. Cada lado ganha alguma coisa.'],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Atacar a patrulha antes que os leve', luta: { inim: [['juramentado', 2]], ok: 'escondidos', fuga: 'patrulha' } },
        { t: 'Ir embora', fim: true }
      ]
    }
  }
});

/* ---------- Mundo: a guerra destruída ---------- */
C.evento({ id: 'e_rubra_sem_guerra', reg: 'planicie_rubra', p: 3, se: { aspecto: 'guerra', v: 'destruido' }, cena: 'e_rubra_sem_guerra' });
C.cena('e_rubra_sem_guerra', {
  t: 'A Guerra Que Não Consegue',
  nos: {
    ini: {
      txt: [
        'As duas linhas estão frente a frente na planície, como sempre: Ferro de um lado, Seiva do outro. Os tambores tocam. Os oficiais gritam. Ninguém avança.',
        'Desde que a guerra perdeu o que a movia, os soldados não conseguem mais atacar. Erguem a espada e o braço não desce. Miram com o arco e a mão se abre sozinha. Os mortos da planície já não levantam. Os vivos não sabem o que fazer com as mãos.',
        'Um capitão de Ferro, roxo de raiva, ameaça enforcar a própria tropa. Do outro lado, um oficial elfo chora de pura frustração.'
      ],
      op: [
        { t: 'Atravessar o campo e chamar os dois oficiais para conversar', teste: { per: 'persuasao', cd: 15 }, ok: 'paz', falha: 'dados' },
        { t: 'Provocar os dois lados até alguém conseguir atacar', teste: { per: 'intimidacao', cd: 14 }, ok: 'briga', falha: 'dados' },
        { t: 'Assistir de longe', ir: 'dados' }
      ]
    },
    paz: {
      txt: [
        'Os dois oficiais aceitam, porque não têm mais o que fazer. No meio do campo, sentados em dois tambores, discutem por horas por que estão em guerra. Nenhum dos dois sabe. Os avós sabiam, talvez.',
        'No fim do dia, as duas linhas recuam um passo cada. É a primeira vez em quatro gerações.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 150 }],
      op: [
        { t: 'Ficar para ver se amanhã recuam mais um passo', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir viagem e espalhar a notícia', fim: true }
      ]
    },
    dados: {
      txt: [
        'Ao meio-dia, os soldados sentam no chão. À tarde, alguém começa um jogo de dados com o inimigo, jogando por cima da terra de ninguém. À noite, o capitão de Ferro tenta enforcar um soldado e não consegue: as mãos dele não fecham o nó.',
        'Ele senta no chão e ri sozinho, até chorar.'
      ],
      op: [
        { t: 'Sentar ao lado do capitão', fim: true },
        { t: 'Entrar no jogo de dados', fx: [{ ouro: 5 }], fim: true }
      ]
    },
    briga: {
      txt: [
        'A provocação funciona, mais ou menos. Ninguém consegue usar a espada, mas os punhos ainda obedecem, e as duas linhas se encontram no meio do campo numa briga de taverna gigantesca: mil homens e elfos rolando na lama vermelha, de nariz quebrado, sem nenhuma morte.',
        'Quando acaba, estão todos rindo, sangrando e abraçados. O capitão de Ferro não entende nada. Ninguém entende.'
      ],
      fx: [{ dano: '1d4', t: 'cont', em: 'todos' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Rir junto', fim: true },
        { t: 'Ir embora antes que o capitão lembre quem começou', fim: true }
      ]
    }
  }
});

/* ---------- Rumores da Planície Rubra ---------- */
C.rumor({ reg: 'planicie_rubra', txt: 'No Acampamento Rubro vende-se de tudo. Um menino de doze anos para carregar lança custa menos que uma mula, e come menos também.' });
C.rumor({ reg: 'planicie_rubra', txt: 'No Campo das Mil Espadas, cada espada fincada é um soldado que caiu. As que ainda têm a mão agarrada no punho são as primeiras a levantar, de manhã.' });
C.rumor({ reg: 'planicie_rubra', txt: 'Na Ponte Partida, um velho cobra uma peça para contar o que viu do outro lado. Cada um ouve uma história diferente. Todas terminam do mesmo jeito.' });
C.rumor({ reg: 'planicie_rubra', txt: 'Ninguém mais lembra por que Ferro e Seiva brigam pela planície. Os generais dos dois lados têm medo de perguntar, porque a resposta pode ser que não há motivo nenhum.' });
C.rumor({ reg: 'planicie_rubra', txt: 'Os abutres da planície estão grandes demais. Um carregou um cavalo inteiro na semana passada. O cavaleiro foi junto, porque não quis soltar a rédea.' });
