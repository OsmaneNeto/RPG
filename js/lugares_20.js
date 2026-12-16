/* Crônicas de Vaelmor — lugares do mundo aberto, parte 20: Ermo Branco (segunda leva).
   Continuação de js/lugares_19.js (Aelvarin e o Limiar da segunda leva). Prefixo l_.
   Missão: l_m_baia_navios (A Lenha dos Navios). Monstro: l_baia_tripulante. Item: l_baia_diario. */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   ERMO BRANCO (segunda leva)
   ====================================================================== */

/* ---------- Abrigo do Passo ---------- */
C.cena('l_abrigo_passo', {
  t: 'A Lei do Abrigo',
  nos: {
    ini: {
      txt: [
        'O abrigo é uma cabana de pedra seca, sem janela, com uma porta de tábua grossa e um buraco no teto para a fumaça. Nas paredes de dentro há nomes riscados a faca, centenas, alguns tão antigos que viraram só sulcos: são os que usaram a lenha do abrigo e deixaram lenha para o próximo. Na parte de fora da porta há outros nomes, poucos, riscados com raiva.',
        'Lá dentro há um único feixe de lenha, encostado na parede. Na frente dele, sentado no chão com um machado no colo, está um homem de barba branca de geada e dedos pretos de frio. Chama-se Halldor Pavio.',
        '— Os de antes queimaram tudo e foram embora — diz ele, sem largar o machado. — A Lei do abrigo diz que quem usa deixa. Se eu deixar esse feixe, eu morro hoje à noite. Se eu queimar, quem vier depois de mim morre. — Lá fora, longe, no passo, ouve-se o sininho de um trenó subindo.'
      ],
      fx: [{ flag: 'l_c_abrigo_passo' }],
      op: [
        { t: 'Dar a Halldor uma ração e dividir o calor do grupo com ele', se: { item: 'racao' }, mostrar: 'Ninguém tem ração', fx: [{ tira: 'racao' }], ir: 'divide' },
        { t: 'Sair com Halldor para cortar lenha no pinhal da encosta', teste: { per: 'sobrevivencia', cd: 13, quem: 'melhor' }, ok: 'lenha', falha: 'frio' },
        { t: 'Queimar o feixe agora, e quem vier depois que se vire', fx: [{ trevas: 1, em: 'lider' }], ir: 'queimada' },
        { t: 'Arrancar a porta e o banco do abrigo para fazer lenha', teste: { per: 'atletismo', cd: 12 }, ok: 'quebrado', falha: 'frio' }
      ]
    },
    divide: {
      txt: [
        'A noite passa com todos encostados uns nos outros, de costas para a parede de pedra, com a menor fogueira que se consegue fazer com meio feixe. Halldor come a ração devagar, mastigando cada pedaço vinte vezes, como se faz no norte quando não se sabe se vai haver outro.',
        'De manhã ele deixa a outra metade do feixe encostada na parede e risca o próprio nome, e depois o de cada um do grupo, com a ponta do machado. — Agora vocês estão aqui — diz. — Quem chegar vai ler.'
      ],
      fx: [{ flag: 'l_abrigo_nomes' }, { rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Seguir viagem com Halldor até a próxima aldeia', fim: true },
        { t: 'Ler os nomes mais antigos da parede antes de sair', fim: true }
      ]
    },
    lenha: {
      txt: [
        'O pinhal da encosta é de pinheiro preto, torto de vento, e a madeira morta está enterrada na neve até a cintura. Leva a tarde inteira. Mas quando o grupo volta, cada um carrega um feixe nas costas, e Halldor chora sem barulho, de costas, porque choro é lenha desperdiçada.',
        'Naquela noite queimam o feixe velho. De manhã deixam dois novos encostados na parede, e Halldor risca os nomes de todos com a ponta do machado.'
      ],
      fx: [{ flag: 'l_abrigo_nomes' }, { rep: 'povo', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Riscar também o nome de Halldor, ao lado dos de vocês', fim: true },
        { t: 'Deixar mais um feixe, para o trenó que vinha subindo', fim: true }
      ]
    },
    frio: {
      txt: [
        'O vento do passo corta como faca molhada. Em pouco tempo ninguém sente mais os dedos, e o machado escorrega das mãos. A noite cai antes da hora, como cai sempre no Ermo, e o abrigo continua com um feixe só.'
      ],
      fx: [{ dano: '2d6', t: 'frio', em: 'todos' }],
      op: [
        { t: 'Voltar para dentro e dividir o pouco calor com Halldor', ir: 'divide_frio' },
        { t: 'Queimar o feixe do abrigo, e que a Lei perdoe', fx: [{ trevas: 1, em: 'lider' }], ir: 'queimada' }
      ]
    },
    divide_frio: {
      txt: [
        'Ninguém acende nada. A noite passa no escuro, com o grupo e Halldor amontoados num canto, respirando uns nos outros. Na metade da noite ele para de tremer, e alguém pensa o pior, mas ele só adormeceu. De manhã o feixe continua no lugar.',
        'Halldor risca os nomes de todos na parede de dentro. — Essa noite não queimaram nada — diz. — Isso também conta.'
      ],
      fx: [{ flag: 'l_abrigo_nomes' }, { rep: 'povo', v: 1 }, { xp: 125 }],
      op: [
        { t: 'Sair para o passo com o corpo duro de frio', fim: true },
        { t: 'Esperar o trenó chegar, para ver quem é', fim: true }
      ]
    },
    queimada: {
      txt: [
        'O feixe arde depressa e esquenta pouco, como lenha de pinheiro preto. Halldor dorme pela primeira vez em três dias. De manhã, quando o grupo sai, o trenó do passo está chegando: um homem, uma mulher, um velho embrulhado em peles.',
        'Eles entram no abrigo, olham o canto vazio onde estava a lenha, olham o grupo. Não dizem nada. No Ermo não se diz nada nessas horas. Quando o grupo já está na curva, ouve-se o barulho de uma faca riscando a parte de fora da porta.'
      ],
      fx: [{ flag: 'l_abrigo_porta' }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Voltar e dar ao trenó o que tiver de comida', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir sem olhar para trás, como manda o costume', fim: true }
      ]
    },
    quebrado: {
      txt: [
        'A porta sai das dobradiças de couro com três golpes, e o banco de tábua com dois. A lenha é boa, seca, de madeira que veio de longe. A noite é quente. A Lei do abrigo não diz nada sobre portas, e por isso Halldor não diz nada também.',
        'De manhã o feixe continua encostado na parede, para o próximo. O próximo vai dormir com a neve entrando pela porta que não existe mais.'
      ],
      fx: [{ rep: 'povo', v: -1 }, { xp: 75 }],
      op: [
        { t: 'Prometer trazer uma porta nova na volta', fim: true },
        { t: 'Ir embora pelo passo', fim: true }
      ]
    }
  }
});
C.chegada('m2_abrigo_passo', { cena: 'l_abrigo_passo', uma: 1 });
C.rumor({ reg: ['ermo_branco', 'durnhal'], txt: 'No passo entre o Monte Juramento e Último Fogo há um abrigo de pedra com uma lei mais velha que os impérios: quem usa a lenha deixa lenha. Os nomes de quem cumpriu estão por dentro. Os de quem não cumpriu estão na porta.', descobre: 'm2_abrigo_passo' });

/* ---------- Lar Comprido ---------- */
C.cena('l_lar_comprido', {
  t: 'A Ponta da Casa',
  nos: {
    ini: {
      txt: [
        'Lar Comprido é uma casa só, de troncos, com cem passos de comprimento e um fogo único no meio, longo como uma vala. A aldeia inteira dorme ali dentro, em sete bancos de família, os velhos e os pequenos no meio, perto das brasas. Quem é de fora dorme na ponta, junto à porta, onde o gelo entra pelas frestas.',
        'Hoje o Conselho está reunido em volta do fogo. A anciã, Ingunn Lareira, tem a régua da lenha no colo e o couro da Lei aberto sobre os joelhos. Diante dela, de pé, uma velha magra chamada Freydis Sebo: acharam meio palmo de lenha escondido debaixo do banco dela.',
        '— Quem esconde lenha esconde vida — lê Ingunn, sem levantar a voz. — A pilha não chega ao degelo. Os lenhadores foram à baía dos navios presos buscar madeira, e não voltaram ainda. Hoje à noite a Lei pede uma boca. — E olha para Freydis, e depois, devagar, para a ponta da casa, onde estão os de fora.'
      ],
      fx: [{ flag: 'l_c_lar_comprido' }, { descobre: 'm2_baia_navios' }],
      op: [
        { t: 'Falar por Freydis diante do Conselho', teste: { per: 'persuasao', cd: 14 }, ok: 'absolvida', falha: 'poste' },
        { t: 'Perguntar a Freydis por que escondeu a lenha', ir: 'porque' },
        { t: 'Pagar em moeda a lenha que falta (25 po)', se: { ouro: 25 }, mostrar: 'Falta ouro', fx: [{ ouro: -25 }], ir: 'paga' },
        { t: 'Calar e deixar a Lei correr', ir: 'poste' }
      ]
    },
    porque: {
      txt: [
        'Freydis fala baixo, em frases de três palavras, como se fala no norte. — O neto tosse. Tosse de noite. Meio palmo a mais. Só o banco dele. Só até o degelo.',
        'O neto está sentado no banco do meio, enrolado em pele de cabra, e não tosse agora: segura a tosse com as duas mãos na boca, de olhos arregalados, para não ser ele a boca que sobra.'
      ],
      op: [
        { t: 'Falar por ela agora, com o que ouviu', teste: { per: 'persuasao', cd: 12 }, ok: 'absolvida', falha: 'poste' },
        { t: 'Oferecer-se para dormir na ponta mais fria, e dar à casa o lugar e a lenha de vocês', teste: { sv: 'con', cd: 14, quem: 'escolher' }, ok: 'ponta', falha: 'ponta', falhaFx: [{ dano: '3d6', t: 'frio', em: 'ator' }] }
      ]
    },
    absolvida: {
      txt: [
        'Ingunn escuta tudo de olhos fechados. Depois mede o meio palmo com a régua, devagar, e o divide em sete pedaços iguais, um para cada banco. — A lenha volta para a casa — diz. — A boca fica. O couro não diz nada sobre tosse. O couro também não diz nada contra.',
        'Ninguém comemora. Freydis senta no banco, ao lado do neto, e põe a mão na cabeça dele. Ingunn fecha o couro e olha para o fogo. — Mas a pilha continua não chegando ao degelo. Se os lenhadores não voltarem da baía com madeira, na próxima lua alguém sobra.'
      ],
      fx: [{ flag: 'l_lar_freydis' }, { rep: 'povo', v: 1 }, { xp: 150 }],
      op: [
        { t: 'Prometer ir à baía ver o que houve com os lenhadores', fim: true },
        { t: 'Mostrar as palmas ao fogo, como se faz ali, e ir dormir na ponta', fim: true }
      ]
    },
    poste: {
      txt: [
        'O Conselho vota com as mãos, sem uma palavra. Freydis é levada ao Poste do Frio na noite mais escura, de casaco mas sem fogo, como manda a Lei para quem esconde lenha. Ela não resiste. Antes de sair, tira as luvas e as deixa no banco do neto.',
        'De madrugada, da ponta da casa, dá para ouvir o vento no Poste. Ninguém dorme direito. Ninguém fala disso de manhã.'
      ],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Levar um casaco a Freydis no Poste, mesmo sendo proibido', fx: [{ flag: 'l_lar_casaco' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ficar deitado na ponta, de olhos abertos, até o dia', fim: true },
        { t: 'Ir à baía atrás dos lenhadores antes que a Lei peça outra boca', fim: true }
      ]
    },
    paga: {
      txt: [
        'Ingunn olha as moedas na palma de {lider} como quem olha neve. — No inverno, um palmo de lenha vale mais que essa bolsa toda — diz. — No degelo, os mascates do sul trocam. Até lá, isso é só metal frio.',
        'Mesmo assim ela guarda as moedas na arca do Conselho, e a Lei, que mede tudo, mede também isso: Freydis volta para o banco, devendo ao Conselho meio palmo e um favor. — Os lenhadores foram à baía dos navios presos — acrescenta Ingunn. — Se voltarem com madeira, essa conta fecha sozinha.'
      ],
      fx: [{ flag: 'l_lar_freydis' }, { xp: 100 }],
      op: [
        { t: 'Ir até a baía ver o que segura os lenhadores', fim: true },
        { t: 'Sentar perto do fogo e ouvir o vento', fim: true }
      ]
    },
    ponta: {
      txt: [
        'O lugar mais frio da casa fica a um passo da porta, onde a neve entra em pó pelas frestas e a respiração congela na barba. {ator} passa a noite inteira ali, enrolad{ator.o} em tudo o que o grupo tem, e de manhã ainda está lá, duro, com os cílios brancos, mas está.',
        'Ingunn mede o lugar vazio no banco de Freydis com a régua, risca uma linha no couro e não diz nada. No Ermo, isso é dizer muito.'
      ],
      fx: [{ flag: 'l_lar_freydis' }, { flag: 'l_lar_ponta' }, { rep: 'povo', v: 2 }, { xp: 175 }],
      op: [
        { t: 'Esquentar as mãos no fogo do meio, finalmente', fim: true },
        { t: 'Perguntar a Ingunn sobre os lenhadores que foram à baía', fim: true }
      ]
    }
  }
});
C.chegada('m2_lar_comprido', { cena: 'l_lar_comprido', uma: 1 });
C.rumor({ reg: 'ermo_branco', txt: 'A oeste de Último Fogo há uma aldeia que é uma casa só, de cem passos, onde todo mundo dorme junto em volta de um fogo comprido. Quem quebra a lei da aldeia dorme na ponta, junto à porta. Na primavera, às vezes, a ponta está vazia.', descobre: 'm2_lar_comprido' });

/* ---------- Câmara dos que Esperam ---------- */
C.cena('l_camara_espera', {
  t: 'Os que Esperam o Degelo',
  nos: {
    ini: {
      txt: [
        'A gruta é de gelo azul, alta como uma igreja, e lá dentro os mortos do norte estão de pé, em fileiras, encostados nas paredes, à espera de um degelo que amoleça a terra para a cova. Têm geada nos cílios e os olhos abertos. Alguns esperam há duzentos anos. Diante de cada um, no chão, há uma pedra com uma marca de família.',
        'Uma mulher e um homem estão parados diante de um lugar vazio. A pedra está lá, com a marca dos Fumeiro. O corpo, não. No gelo do chão há riscos de trenó e um cheiro doce e enjoado de gordura derretida.',
        '— Era a minha avó Thora — diz a mulher, Asta Fumeiro, sem chorar, porque choro é lenha desperdiçada. — A gente vem todo inverno contar as novidades para ela. Alguém está levando os nossos daqui. Para virar sebo. Sebo de vela, sebo de lamparina. Sebo de gente.'
      ],
      fx: [{ flag: 'l_c_camara_espera' }, { descobre: 'm2_pesqueiro' }],
      op: [
        { t: 'Esconder-se entre os mortos e esperar o ladrão voltar', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'flagra', falha: 'foge' },
        { t: 'Seguir os riscos de trenó no gelo', teste: { per: 'sobrevivencia', cd: 12, quem: 'melhor' }, ok: 'rastro', falha: 'consolo' },
        { t: 'Ajudar Asta a pôr uma pedra no lugar vazio, e ouvir as novidades que ela trouxe', ir: 'consolo' }
      ]
    },
    flagra: {
      txt: [
        'Ele vem de madrugada, com um trenó pequeno, uma serra de osso e uma lamparina tapada. É um homem moço, magro de fome, de dedos queimados de frio. Chama-se Ulfar Borralho e mora com os pescadores da beira do lago. Quando a luz do grupo cai em cima dele, não foge: senta no chão de gelo e começa a falar depressa, sem fôlego.',
        '— Os de Último Fogo nos deram ao frio. O frio não quis. Lá no lago a gente queima sebo, porque não tem lenha. Gordura de cabra acabou na primeira lua. Eles aqui não sentem mais nada. Os meus sentem.'
      ],
      op: [
        { t: 'Levar Ulfar ao Conselho de Último Fogo', fx: [{ flag: 'l_camara_ulfar_preso' }, { rep: 'povo', v: 1 }, { xp: 150 }], fim: true },
        { t: 'Deixá-lo ir, se ele jurar com uma brasa na mão que não volta', fx: [{ flag: 'l_camara_ulfar_jurou' }, { xp: 150 }], fim: true },
        { t: 'Matá-lo ali mesmo, entre os mortos que ele roubou', fx: [{ trevas: 1, em: 'escolher' }, { flag: 'l_camara_ulfar_morto' }, { xp: 100 }], fim: true }
      ]
    },
    foge: {
      txt: [
        'O gelo estala debaixo de uma bota. Lá fora, um trenó pequeno sai em disparada pelo vale branco, levado por um vulto magro que corre ao lado dele empurrando com as duas mãos, na direção do lago congelado.'
      ],
      op: [
        { t: 'Correr atrás do trenó', teste: { per: 'atletismo', cd: 13, quem: 'melhor' }, ok: 'flagra', falha: 'rastro' },
        { t: 'Deixá-lo ir e voltar para Asta', ir: 'consolo' }
      ]
    },
    rastro: {
      txt: [
        'Os riscos de trenó descem o vale branco e terminam na beira do Lago Congelado, num acampamento de tendas de pele em volta de buracos abertos no gelo. Das tendas sai fumaça preta e um cheiro doce de gordura queimando. É ali que pescam onde ninguém pesca.',
        'Asta fica parada na beira do vale, olhando a fumaça. Não diz nada por muito tempo. — Então é assim que eles têm luz — diz, por fim.'
      ],
      fx: [{ descobre: 'm2_pesqueiro' }, { xp: 100 }],
      op: [
        { t: 'Descer ao acampamento dos pescadores', fim: true },
        { t: 'Voltar com Asta para a gruta', fim: true }
      ]
    },
    consolo: {
      txt: [
        'Asta põe a pedra da família no lugar vazio e conta as novidades em voz baixa, como se a avó ainda estivesse ali: que o leite das cabras secou cedo, que o neto aprendeu a rachar lenha, que a pilha não vai chegar ao degelo, de novo. O marido dela escuta de cabeça baixa.',
        'Quando termina, ela mostra as palmas das mãos para a fileira de mortos, do jeito que se faz diante do fogo, e vai embora. Os outros mortos continuam esperando, de olhos abertos.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 75 }],
      op: [
        { t: 'Ficar mais um pouco entre os que esperam', fim: true },
        { t: 'Acompanhar Asta para fora da gruta', fim: true }
      ]
    }
  }
});
C.chegada('m2_camara_espera', { cena: 'l_camara_espera', uma: 1 });
C.rumor({ reg: 'ermo_branco', txt: 'Perto do Lago Congelado, os do norte guardam os mortos de pé, numa gruta de gelo, esperando um degelo que amoleça a terra para a cova. As famílias vão visitar e contar as novidades. Ultimamente, voltam contando menos gente.', descobre: 'm2_camara_espera' });

/* ---------- Buracos de Pesca ---------- */
C.cena('l_pesqueiro', {
  t: 'O Rosto no Buraco',
  nos: {
    ini: {
      txt: [
        'O acampamento são seis tendas de pele de cabra em volta de buracos redondos abertos no gelo do Lago Congelado, cada um com uma linha descendo para o escuro. Ninguém do norte pesca aqui. Os que pescam são os que o norte deu ao frio e o frio não quis. Queimam sebo, comem peixe branco e cego, e não contam as bocas: aqui não há Lei da Lenha.',
        'Uma pescadora está de joelhos num buraco, com a linha esticada nas mãos e o rosto colado no gelo, olhando para baixo. Chama-se Svala Gelo-Fundo. Os outros gritam com ela de longe, sem chegar perto: corta, corta.',
        '— Tem um rosto lá embaixo — diz Svala, sem levantar a cabeça. — É o meu. — O velho Jorund Pederneira já vem andando na direção dela com uma faca aberta na mão, para cortar a linha, como manda o costume do lago.'
      ],
      fx: [{ flag: 'l_c_pesqueiro' }],
      op: [
        { t: 'Ajudar Svala a puxar a linha', teste: { atr: 'for', cd: 14, quem: 'melhor' }, ok: 'puxa', falha: 'puxa' },
        { t: 'Olhar também pelo buraco', teste: { sv: 'sab', cd: 14, quem: 'escolher' }, ok: 'olhar', falha: 'olhar', falhaFx: [{ cond: 'amedrontado', em: 'ator' }] },
        { t: 'Deixar Jorund cortar a linha', ir: 'corte' },
        { t: 'Perguntar a Jorund por que pescam onde ninguém pesca', ir: 'porque' }
      ]
    },
    porque: {
      txt: [
        'Jorund para, com a faca na mão. — Lá nos deram ao frio. O frio não quis. Aqui ninguém conta as bocas, porque não tem lenha para contar. — Ele aponta o buraco com a faca. — O lago dá peixe. Às vezes dá outra coisa. Quando dá outra coisa, a gente corta sem olhar. Quem olha, fica.',
        'Svala não se mexe. A linha nas mãos dela treme, esticada como corda de arco.'
      ],
      op: [
        { t: 'Ajudar Svala a puxar assim mesmo', teste: { atr: 'for', cd: 14, quem: 'melhor' }, ok: 'puxa', falha: 'puxa' },
        { t: 'Deixar Jorund cortar', ir: 'corte' }
      ]
    },
    puxa: {
      txt: [
        'A linha sobe pesada, devagar, com um barulho de gelo raspando. O que vem preso no anzol não é peixe: é uma mão, e depois um braço, e depois um homem inteiro, branco, de olhos abertos, com a pele colada nos ossos. Não é o rosto de Svala. É o do marido dela, que caiu num buraco no inverno passado, parecido com ela como só os casados há muito tempo ficam.',
        'Ele se mexe. Devagar, com aquela paciência do frio, ele se mexe e procura a borda do buraco com os dedos.'
      ],
      op: [
        { t: 'Acabar com o que subiu', luta: { inim: [['sepulcral', 1]], ok: 'depois', fuga: 'fugiram' } },
        { t: 'Empurrá-lo de volta para o fundo', teste: { per: 'atletismo', cd: 14, quem: 'melhor' }, ok: 'depois', falha: 'fugiram' }
      ]
    },
    olhar: {
      txt: [
        'Lá embaixo, no escuro do lago, há rostos. Muitos, de olhos abertos, virados para cima, encostados no gelo por dentro. E um deles, bem embaixo do buraco, a um braço de distância, é o de {ator}. A mesma boca, o mesmo cansaço. Ele pisca quando {ator} pisca.',
        '{ator} recua sem saber como, e o rosto lá embaixo não recua. Fica. Svala ri baixinho, um riso de quem entendeu uma coisa ruim.'
      ],
      op: [
        { t: 'Ajudar Svala a puxar a linha agora', teste: { atr: 'for', cd: 14, quem: 'melhor' }, ok: 'puxa', falha: 'puxa' },
        { t: 'Cortar a linha com as próprias mãos', ir: 'corte' }
      ]
    },
    corte: {
      txt: [
        'A faca corta a linha sem barulho. A ponta solta some no buraco, rodando, e Svala fica com as mãos vazias, esticadas, olhando o escuro. Depois de um tempo ela se levanta, limpa o gelo dos joelhos e volta para a tenda. Ninguém fala com ela, por educação.',
        'Jorund guarda a faca. — Amanhã ela pesca de novo — diz. — Num buraco longe desse.'
      ],
      fx: [{ xp: 75 }],
      op: [
        { t: 'Comprar peixe dos pescadores antes de ir (2 po)', se: { ouro: 2 }, mostrar: 'Falta ouro', fx: [{ ouro: -2 }, { item: 'racao', q: 3 }], fim: true },
        { t: 'Ir embora sem olhar para os buracos', fim: true },
        { t: 'Sentar um pouco na porta da tenda de Svala, sem dizer nada', fim: true }
      ]
    },
    depois: {
      txt: [
        'O que subiu volta a ser só um corpo, deitado no gelo ao lado do buraco. Svala se ajoelha ao lado dele, tira as luvas e fecha os olhos do marido com os dedos nus, que vão doer por uma semana. Depois pede o malho de rachar lenha e quebra os joelhos dele, como se faz no norte, para que não ande.',
        'Jorund dá ao grupo três peixes brancos e cegos, enrolados em pele. — Vocês olharam e voltaram — diz. — Isso aqui não acontece muito.'
      ],
      fx: [{ item: 'racao', q: 3 }, { rep: 'povo', v: 1 }, { xp: 200 }],
      op: [
        { t: 'Ajudar Svala a levar o marido para a Câmara dos que Esperam', fim: true },
        { t: 'Sair do lago antes que o gelo estale de novo', fim: true }
      ]
    },
    fugiram: {
      txt: [
        'O grupo recua sobre o gelo, escorregando, e o que subiu termina de sair do buraco. Ele não persegue ninguém. Vai até Svala, que não foge, e senta ao lado dela na borda do buraco, como sentava antes. Os pescadores cortam todas as outras linhas e desmontam as tendas antes do anoitecer.'
      ],
      op: [
        { t: 'Ir embora do lago', fim: true },
        { t: 'Olhar uma última vez para os dois sentados no gelo', fim: true }
      ]
    }
  }
});
C.chegada('m2_pesqueiro', { cena: 'l_pesqueiro', uma: 1 });
C.rumor({ reg: 'ermo_branco', txt: 'Na beira do Lago Congelado, onde ninguém pesca, tem gente que pesca: os que o norte deu ao frio e o frio não quis. Os peixes de lá são brancos e cegos. Dizem que às vezes a linha sobe com outra coisa, e que eles cortam sem olhar.', se: { flag: 'l_c_camara_espera' }, descobre: 'm2_pesqueiro' });

/* ---------- Mirante da Aurora ---------- */
C.cena('l_mirante_aurora', {
  t: 'Ser Visto',
  nos: {
    ini: {
      txt: [
        'O rochedo sobe da neve como um dente, e do alto dele a aurora verde do norte não parece luz: parece um olho aberto, enorme, de pálpebra lenta, olhando para baixo. Na pedra do topo há marcas de joelhos gastas fundo, e um anel de gente sentada, congelada de rosto para o céu, de mãos no colo, com cara de quem está sendo ouvida.',
        'Uma moça acabou de sentar no anel, num lugar vazio. Chama-se Ylva Neve-Mansa. Um rapaz, Eyvind, o irmão, puxa o braço dela com as duas mãos, e ela não se mexe. Os dedos dela já estão brancos.',
        '— Ele me vê — diz Ylva, sorrindo para o céu. — Ninguém nunca me viu. Lá embaixo eu sou a boca que sobra. Aqui, não.'
      ],
      fx: [{ flag: 'l_c_mirante_aurora' }],
      op: [
        { t: 'Arrastar Ylva para baixo à força', teste: { per: 'atletismo', cd: 13, quem: 'melhor' }, ok: 'desce', falha: 'olho' },
        { t: 'Convencê-la a descer com vocês', teste: { per: 'persuasao', cd: 15 }, ok: 'desce', falha: 'fica' },
        { t: 'Olhar para a aurora, para entender o que ela sente', teste: { sv: 'sab', cd: 15, quem: 'escolher' }, ok: 'visao', falha: 'olho' },
        { t: 'Deixar Ylva escolher o próprio lugar', ir: 'fica' }
      ]
    },
    visao: {
      txt: [
        '{ator} olha, e por um instante comprido sente o peso de ser visto por uma coisa que não tem pressa nenhuma. Não é ódio. Não é amor. É paciência, uma paciência do tamanho do inverno, que sabe que tudo o que é quente um dia esfria e só espera.',
        'Quando {ator} consegue baixar os olhos, entende Ylva. E entende por que ninguém tira os do anel.'
      ],
      fx: [{ flag: 'l_mirante_visto' }, { xp: 150 }],
      op: [
        { t: 'Contar a Ylva o que viu, e que aquilo não é olhar de quem gosta', teste: { per: 'persuasao', cd: 12 }, ok: 'desce', falha: 'fica' },
        { t: 'Descer do rochedo sem dizer nada', fim: true }
      ]
    },
    olho: {
      txt: [
        'A aurora desce. Não a luz: o olhar. Cai em cima de {ator} como neve molhada, e o frio entra pelos olhos, pela boca, por baixo das unhas. As pernas querem sentar. O anel tem lugares vazios.'
      ],
      fx: [{ dano: '3d6', t: 'frio', em: 'ator' }, { cond: 'amedrontado', em: 'ator' }],
      op: [
        { t: 'Agarrar Ylva e se jogar rochedo abaixo, na neve funda', ir: 'desce' },
        { t: 'Fugir do mirante sozinho', ir: 'fica' }
      ]
    },
    desce: {
      txt: [
        'Ylva desce do rochedo carregada, chutando, e no meio da descida para de chutar e começa a chorar alto, de rosto aberto, fora de casa, do jeito que no Ermo não se faz nunca. Eyvind chora também. Ninguém do grupo diz que é lenha desperdiçada.',
        'Lá em cima, a aurora continua olhando o anel de gente sentada. Tem um lugar vazio a mais. Ela não tem pressa.'
      ],
      fx: [{ flag: 'l_mirante_ylva' }, { rep: 'povo', v: 1 }, { xp: 225 }],
      op: [
        { t: 'Levar os dois até o Mosteiro do Sono Frio', fim: true },
        { t: 'Dar a Ylva a capa mais grossa do grupo', fim: true }
      ]
    },
    fica: {
      txt: [
        'Ylva fecha os olhos e sorri. Eyvind solta o braço dela, um dedo de cada vez, e senta ao lado do anel, na neve, de costas para o céu, para não ver o que a irmã vê. Vai ficar ali até a noite, e depois vai descer sozinho, e não vai voltar.',
        'Quando o grupo vai embora, a moça já tem geada nos cílios, e o rosto dela tem a cara dos outros: a cara de quem está, enfim, sendo ouvida.'
      ],
      op: [
        { t: 'Esperar Eyvind e descer com ele', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora sem olhar para cima', fim: true }
      ]
    }
  }
});
C.chegada('m2_mirante_aurora', { cena: 'l_mirante_aurora', uma: 1 });
C.rumor({ reg: 'ermo_branco', txt: 'Os monges do Sono Frio dizem que, mais ao norte, há um rochedo de onde a aurora verde olha de volta. Gente sobe lá para ser vista. No topo há um anel de gente sentada que ninguém tem coragem de tirar.', se: { flag: 'l_c_sono_frio' }, descobre: 'm2_mirante_aurora' });

/* ---------- Baía dos Navios Presos e a missão l_m_baia_navios ---------- */
C.monstro('l_baia_tripulante', { n: 'Tripulante Congelado', tipo: 'morto-vivo', nd: '1', ca: 12, pv: 26, m: [2, 0, 2, -3, 0, -3], imu: ['frio', 'ven'], vul: ['fogo'], cimu: ['envenenado'],
  ac: [{ n: 'Gancho de Gelo', a: 4, d: '1d8+2', t: 'cort' }], ouro: '1d8',
  desc: 'Um marujo que morreu no posto quando o mar congelou e continua no posto. Tem geada nos dentes e o gancho de amarrar velas preso à mão pelo gelo.' });
C.item('l_baia_diario', { n: 'Diário de Bordo do Sino', k: 'chave', $: 0,
  desc: 'Um caderno de capa de couro de foca, duro de gelo. As últimas páginas são todas iguais: um dia, um número de toques de sino e a mesma frase, "as crianças continuam andando".' });

C.missao('l_m_baia_navios', {
  n: 'A Lenha dos Navios', tipo: 'secundaria', reg: 'ermo_branco', nv: 5, grupo: 'qualquer',
  desc: 'Os lenhadores do Lar Comprido querem cortar para lenha os navios presos no gelo da baía. A cada machadada, o sino de um deles toca, e a tripulação levanta a cabeça.',
  etapas: ['Subir no navio do sino, na Baía dos Navios Presos, e achar o diário de bordo.', 'Levar o diário de bordo aos velhos do Lar Comprido.', 'Voltar à Baía e decidir o que fazer com os navios e com quem ainda está a bordo.']
});

C.cena('l_baia_navios', {
  t: 'O Sino do Turno',
  nos: {
    ini: {
      txt: [
        'A baía congelou de uma vez, com uma frota inteira dentro. Doze navios presos no gelo branco, inclinados, de mastros nus saindo para o céu como árvores sem folha. Nos conveses, a tripulação está nos postos: homens e mulheres de pé, de mãos nas cordas, cobertos de geada, de olhos abertos.',
        'Na beira do gelo, quatro lenhadores do Lar Comprido atacam a machado o casco do navio mais próximo. O chefe deles, Orm Rachalenha, sua no frio. — Lenha de navio — diz, entre um golpe e outro. — Dá para o inverno inteiro do Lar. Ninguém mais vai para o Poste. Só que o sino não para.',
        'No navio do meio, o maior, um sino de bronze toca a cada machadada, sozinho, marcando o turno. E a cada toque, nos conveses, as cabeças cobertas de gelo viram um pouco mais na direção dos machados.'
      ],
      fx: [{ flag: 'l_c_baia_navios' }],
      op: [
        { t: 'Subir no navio do sino para calar o sino', fx: [{ missao: 'l_m_baia_navios', etapa: 0 }], cena: 'l_baia_sino' },
        { t: 'Perguntar a Orm de quem eram esses navios', ir: 'orm' },
        { t: 'Ajudar a cortar o casco, e que a tripulação venha', luta: { inim: [['l_baia_tripulante', 3]], ok: 'cortado', fuga: 'fogem' } },
        { t: 'Deixar os lenhadores com o problema deles', fim: true }
      ]
    },
    orm: {
      txt: [
        'Orm encosta o machado no gelo. — Ninguém sabe. Estavam aqui antes de eu nascer. A anciã Ingunn sabe alguma coisa, mas quando alguém pergunta ela olha para o fogo e não responde. — Ele cospe, e o cuspe congela antes de chegar no chão. — Ela não proibiu. Também não mandou. A Lei não fala de navio.'
      ],
      op: [
        { t: 'Subir no navio do sino e procurar o diário de bordo', fx: [{ missao: 'l_m_baia_navios', etapa: 0 }], cena: 'l_baia_sino' },
        { t: 'Ajudar a cortar o casco', luta: { inim: [['l_baia_tripulante', 3]], ok: 'cortado', fuga: 'fogem' } },
        { t: 'Ir embora da baía', fim: true }
      ]
    },
    cortado: {
      txt: [
        'Os tripulantes caem do convés no gelo e se quebram como louça, e o sino para por um instante. Orm e os lenhadores enchem um trenó de tábuas de casco, boas, secas, de madeira que veio de muito longe. Quando o trenó parte, o sino recomeça, mais devagar, como quem conta.',
        'Orm agradece com um aceno. — Um trenó é uma lua — diz. — Faltam três luas para o degelo. A gente volta.'
      ],
      fx: [{ flag: 'l_baia_um_treno' }, { xp: 125 }],
      op: [
        { t: 'Subir no navio do sino antes que eles voltem', fx: [{ missao: 'l_m_baia_navios', etapa: 0 }], cena: 'l_baia_sino' },
        { t: 'Ir com o trenó até o Lar Comprido', fim: true }
      ]
    },
    fogem: {
      txt: ['Os lenhadores largam o machado no gelo e correm, e o grupo corre junto. Atrás, a tripulação volta aos postos, um por um, e o sino toca um toque só, comprido, de fim de turno.'],
      op: [
        { t: 'Voltar à baía outro dia', fim: true },
        { t: 'Seguir os lenhadores até o Lar Comprido', fim: true }
      ]
    }
  }
});
C.chegada('m2_baia_navios', { cena: 'l_baia_navios', uma: 1 });
C.rumor({ reg: 'ermo_branco', txt: 'Na baía do noroeste, além da Torre de Vigia do Norte, o mar congelou de uma vez com uma frota inteira dentro. As tripulações ainda estão nos postos. Nas noites sem vento, um sino marca o turno.', descobre: 'm2_baia_navios' });

C.cena('l_baia_retomar', {
  t: 'Os Machados da Baía',
  nos: {
    ini: {
      txt: ['Os lenhadores do Lar Comprido estão de novo na beira do gelo, de machado na mão, sem coragem de bater. O sino do navio do meio está quieto, esperando. — Alguém tem de subir lá primeiro — diz Orm. — Alguém que não seja da casa.'],
      op: [
        { t: 'Subir no navio do sino', fx: [{ missao: 'l_m_baia_navios', etapa: 0 }], cena: 'l_baia_sino' },
        { t: 'Ainda não', fim: true }
      ]
    }
  }
});
C.acao('m2_baia_navios', { t: 'Falar com os lenhadores que não batem o machado', cena: 'l_baia_retomar', missao: 'l_m_baia_navios', ico: 'fala', se: [{ flag: 'l_c_baia_navios' }, { missao: 'l_m_baia_navios', estado: 'nova' }] });

C.cena('l_baia_sino', {
  t: 'O Convés do Sino',
  nos: {
    ini: {
      txt: [
        'Subir no navio do meio é subir numa encosta de gelo inclinada, agarrado às cordas duras como ferro. No convés, a tripulação está nos postos, de costas, cobertos de geada. Ninguém se vira. Ainda.',
        'O sino fica no castelo de proa, e quem o toca é uma mulher de pé, com a corda do badalo enrolada no pulso, congelada no meio de um puxão. O rosto dela é calmo. Atrás, a porta da cabine do capitão está entreaberta, e lá dentro, sobre uma mesa, há um caderno de capa de couro.'
      ],
      op: [
        { t: 'Passar pela tripulação em silêncio até a cabine', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'diario', falha: 'acordam' },
        { t: 'Soltar a corda do pulso da mulher do sino, para que ele pare', teste: { per: 'prestidigitacao', cd: 13 }, ok: 'diario', falha: 'acordam', okFx: [{ flag: 'l_baia_sino_calado' }] },
        { t: 'Atravessar o convés de arma na mão', luta: { inim: [['l_baia_tripulante', 4]], ok: 'diario', fuga: 'fora' } }
      ]
    },
    acordam: {
      txt: ['O sino toca sozinho, um toque só. No convés, todas as cabeças se viram ao mesmo tempo, com um barulho de gelo quebrando, e os ganchos de amarrar velas se levantam.'],
      op: [
        { t: 'Abrir caminho até a cabine', luta: { inim: [['l_baia_tripulante', 4]], ok: 'diario', fuga: 'fora' } },
        { t: 'Pular do convés para o gelo e fugir', ir: 'fora' }
      ]
    },
    diario: {
      txt: [
        'O caderno é o diário de bordo, duro de gelo. A letra é miúda, de quem escreve com frio. A frota não era de guerra nem de comércio: eram famílias de uma ilha do sul, fugindo da lua nova e da pedra furada, doze barcos cheios de gente rumo ao norte, onde a Imperatriz não alcança.',
        'Na sexagésima noite o mar congelou. Não havia terra à vista, mas havia o gelo. As últimas páginas são todas iguais: um dia, um número de toques de sino, e a mesma frase. "As crianças continuam andando." O sino tocava para que elas não se perdessem no escuro, indo a pé pelo gelo até a costa.',
        'Na última página, outra letra, de mulher: "Eu fico no sino. Ingunn, segue o som."'
      ],
      fx: [{ item: 'l_baia_diario' }, { missao: 'l_m_baia_navios', etapa: 1 }, { xp: 150 }],
      op: [
        { t: 'Levar o diário ao Lar Comprido', fim: true },
        { t: 'Olhar de novo o rosto calmo da mulher do sino antes de descer', fim: true }
      ]
    },
    fora: {
      txt: ['O grupo escorrega pelo casco inclinado até o gelo da baía, com ganchos de gelo riscando a madeira logo acima das cabeças. Lá em cima, a tripulação volta aos postos devagar. O caderno continua na mesa da cabine.'],
      op: [
        { t: 'Tentar de novo outro dia', fim: true },
        { t: 'Sentar no gelo e recuperar o fôlego', fim: true }
      ]
    }
  }
});
C.acao('m2_baia_navios', { t: 'Subir no navio do sino atrás do diário de bordo', cena: 'l_baia_sino', missao: 'l_m_baia_navios', ico: 'porta', se: { missao: 'l_m_baia_navios', etapa: 0 } });

C.cena('l_baia_lar', {
  t: 'Segue o Som',
  nos: {
    ini: {
      txt: [
        'Ingunn Lareira pega o diário com as duas mãos, como se pega uma brasa para jurar, e o lê em pé, perto do fogo comprido, sem óculos e sem pressa. A casa inteira fica em silêncio. Quando chega à última página, ela fecha os olhos.',
        '— Eu tinha sete invernos — diz. — A gente andou três noites no escuro pelo gelo, segurando a mão um do outro, seguindo o sino. Os grandes ficaram nos barcos para tocar. Disseram que vinham depois. A gente fez esta casa comprida para caber todo mundo quando eles viessem. — Ela abre os olhos. — Por isso ela tem cem passos.',
        'Os velhos dos sete bancos olham para o chão. Orm Rachalenha, de pé junto à porta, larga o machado.'
      ],
      op: [
        { t: 'Perguntar a Ingunn o que ela quer que se faça com os navios', ir: 'ingunn' },
        { t: 'Perguntar ao Conselho, em voz alta, como manda o costume do norte', teste: { per: 'persuasao', cd: 13 }, ok: 'conselho', falha: 'ingunn' }
      ]
    },
    ingunn: {
      txt: [
        'Ingunn demora. — A Lei não fala de navio — diz por fim. — A Lei fala de boca. Sem lenha, alguém daqui vai para o Poste antes do degelo, e depois outro. A minha mãe tocou o sino sessenta invernos para que a gente chegasse viva. — Ela devolve o diário. — Façam o que acharem que ela faria. Eu já decidi coisa demais nessa vida.'
      ],
      fx: [{ missao: 'l_m_baia_navios', etapa: 2 }],
      op: [
        { t: 'Voltar à baía e decidir lá', fim: true },
        { t: 'Ficar a noite na casa, perto do fogo, ouvindo os velhos', fim: true }
      ]
    },
    conselho: {
      txt: [
        'O Conselho vota com as mãos, como sempre, mas desta vez alguém fala antes: um velho do terceiro banco, que também andou no gelo. — Queimem os barcos no fogo daqui, e não lá. Que a lenha deles aqueça os netos deles. Os nossos pais vêm para dentro, enfim, do jeito que der. E que alguém tire a minha mãe do convés antes.',
        'As mãos sobem, todas, menos a de Ingunn, que fica no colo, sobre o couro da Lei.'
      ],
      fx: [{ flag: 'l_baia_conselho' }, { missao: 'l_m_baia_navios', etapa: 2 }],
      op: [
        { t: 'Voltar à baía com os lenhadores', fim: true },
        { t: 'Perguntar a Ingunn por que não levantou a mão', fim: true }
      ]
    }
  }
});
C.acao('m2_lar_comprido', { t: 'Levar o diário de bordo a Ingunn Lareira', cena: 'l_baia_lar', missao: 'l_m_baia_navios', ico: 'fala', se: { missao: 'l_m_baia_navios', etapa: 1 } });

C.cena('l_baia_decisao', {
  t: 'O Último Turno',
  nos: {
    ini: {
      txt: [
        'Na baía, o vento parou. Os doze navios continuam inclinados no gelo, os mastros nus, a tripulação nos postos. No castelo de proa do navio do meio, a mulher do sino espera de corda no pulso.',
        'Orm e os lenhadores estão na beira do gelo, com o trenó vazio e os machados no chão. Desta vez não batem antes de ouvir o que o grupo vai dizer.'
      ],
      extra: [{ se: { flag: 'l_baia_conselho' }, txt: 'Atrás deles, enrolados em peles, vieram três velhos do Lar Comprido, a pé, como vieram sessenta invernos atrás, só que na direção contrária.' }],
      op: [
        { t: 'Cortar os navios para lenha e tirar a tripulação de bordo, para o gelo dos avós', luta: { inim: [['l_baia_tripulante', 4]], ok: 'lenha', fuga: 'recuo' } },
        { t: 'Tirar primeiro a mulher do sino, com cuidado, e só depois deixar os machados bater', teste: { per: 'atletismo', cd: 14, quem: 'melhor' }, ok: 'mae', falha: 'acordam' },
        { t: 'Calar o sino de vez e deixar a frota em paz', ir: 'paz' }
      ]
    },
    acordam: {
      txt: ['O gelo do castelo de proa racha com um estalo, e o sino toca. Nos doze conveses, a tripulação inteira vira a cabeça ao mesmo tempo. O último turno começa.'],
      op: [
        { t: 'Segurar a tripulação enquanto os lenhadores trabalham', luta: { inim: [['l_baia_tripulante', 4]], ok: 'lenha', fuga: 'recuo' } },
        { t: 'Mandar todo mundo recuar', ir: 'recuo' }
      ]
    },
    mae: {
      txt: [
        'A corda do badalo sai do pulso da mulher do sino como se ela tivesse, enfim, deixado. Ela é leve. Os velhos do Lar Comprido a recebem no gelo, enrolam numa pele e não dizem nada, porque no norte não se diz o nome de um morto até o degelo. Mas todos sabem qual é.',
        'Sem ninguém no sino, a tripulação não levanta a cabeça quando os machados começam. Fica nos postos, de olhos abertos, enquanto os navios viram lenha tábua por tábua, e um por um os marujos são levados para o gelo dos avós, deitados de rosto para cima sob um monte de pedras, como se faz com a gente da casa.'
      ],
      fx: [{ flag: 'l_baia_lenha' }, { flag: 'l_baia_mae' }, { ouro: 90 }, { xp: 550 }, { rep: 'povo', v: 2 }, { tira: 'l_baia_diario' }, { missao: 'l_m_baia_navios', fim: 'concluida' }, { log: 'Os navios da baía viraram lenha para o Lar Comprido, e a mulher do sino foi para dentro, enfim.' }],
      op: [
        { t: 'Ajudar a levar o primeiro trenó cheio até o Lar Comprido', fim: true },
        { t: 'Ficar na baía até o último mastro cair', fim: true },
        { t: 'Guardar o badalo do sino como lembrança', fim: true }
      ]
    },
    lenha: {
      txt: [
        'Os tripulantes caem no gelo um a um, e cada um que cai é carregado pelos lenhadores para longe dos cascos, deitado de rosto para cima, com pedras em cima. O sino toca até o fim, cada vez mais devagar, e para quando o mastro do navio do meio cai.',
        'Na cabine do capitão, debaixo da mesa, há um baú com as moedas que doze famílias levaram para o norte. Orm o entrega ao grupo sem abrir. — Isso é de quem trouxe o diário — diz. — A lenha é da casa.'
      ],
      fx: [{ flag: 'l_baia_lenha' }, { ouro: 120 }, { xp: 500 }, { rep: 'povo', v: 1 }, { tira: 'l_baia_diario' }, { missao: 'l_m_baia_navios', fim: 'concluida' }, { log: 'Os navios presos da baía viraram lenha para o Lar Comprido.' }],
      op: [
        { t: 'Dar o baú ao Conselho do Lar Comprido', fx: [{ ouro: -120 }, { rep: 'povo', v: 2 }], fim: true },
        { t: 'Ficar com o baú e seguir viagem', fim: true }
      ]
    },
    paz: {
      txt: [
        'O grupo sobe ao castelo de proa e enrola a corda do badalo no próprio sino, com tantas voltas que ele não pode mais tocar. A mulher do sino continua de pé, com o pulso vazio. A tripulação fica nos postos. A frota fica.',
        'Orm recolhe os machados sem discutir. — Então alguém vai para o Poste antes do degelo — diz, sem raiva, como quem fala do tempo. — A Lei não fala de navio. A Lei fala de boca.'
      ],
      fx: [{ flag: 'l_baia_paz' }, { rep: 'povo', v: -1 }, { xp: 350 }, { tira: 'l_baia_diario' }, { missao: 'l_m_baia_navios', fim: 'concluida' }],
      op: [
        { t: 'Dar ao Lar Comprido o que tiver de comida e de moeda', fx: [{ ouro: -20 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Voltar para o sul sem passar pelo Lar Comprido', fim: true }
      ]
    },
    recuo: {
      txt: [
        'Os lenhadores recuam com o grupo para a beira do gelo. Atrás, a tripulação volta aos postos devagar, e o sino toca o toque comprido do fim do turno. Orm olha o trenó vazio por muito tempo. Depois o vira de cabeça para baixo, como se faz no norte com o trenó de quem não volta.'
      ],
      fx: [{ rep: 'povo', v: -1 }, { missao: 'l_m_baia_navios', fim: 'falhou' }],
      op: [
        { t: 'Ir embora da baía', fim: true },
        { t: 'Prometer a Orm voltar com mais gente', fim: true }
      ]
    }
  }
});
C.acao('m2_baia_navios', { t: 'Decidir o que fazer com os navios presos', cena: 'l_baia_decisao', missao: 'l_m_baia_navios', ico: 'mao', se: { missao: 'l_m_baia_navios', etapa: 2 } });
