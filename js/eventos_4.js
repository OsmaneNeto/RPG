/* Crônicas de Vaelmor — eventos e rumores, parte 4: Sahrim e Durnhal. Prefixo e_. */
'use strict';
C.arquivo('eventos');

/* ======================================================================
   SAHRIM (nível 4 a 9)
   ====================================================================== */

/* ---------- O homem que perguntou quem era ---------- */
C.evento({ id: 'e_sahrim_hadi', reg: 'sahrim', p: 2, cena: 'e_sahrim_hadi' });
C.cena('e_sahrim_hadi', {
  t: 'O Homem Que Perguntou Quem Era',
  nos: {
    ini: {
      txt: [
        'Um homem anda em círculos na areia, a pé, sem chapéu, com a pele do rosto descascando. Os rastros formam um anel perfeito em volta de uma pedra. Está assim há horas, talvez dias.',
        'Ele para ao ver o grupo e sorri, aliviado. — Que bom. Alguém. Sabem quem eu sou? — Do bolso sai um papel dobrado e gasto: um recibo de tributo com o selo de vidro do Imperador. Ano entregue: o último que lhe restava.',
        'No outro bolso há uma bolsa de moedas e um desenho de criança.'
      ],
      op: [
        { t: 'Ler o recibo e o desenho e contar a ele o que der para saber', teste: { per: 'investigacao', cd: 13 }, ok: 'nome', falha: 'inventa' },
        { t: 'Inventar para ele uma vida boa', ir: 'inventa' },
        { t: 'Levá-lo até o Oásis dos Vazios, onde vivem os que pagaram demais', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Pegar a bolsa e deixá-lo andando em círculos', fx: [{ ouro: 15 }, { trevas: 1, em: 'escolher' }], fim: true }
      ]
    },
    nome: {
      txt: [
        'No recibo há um nome: Hadi, oleiro, de um bairro baixo da Cidade dos Mil Espelhos. No desenho, um homem de barba, um sol e uma casa com três janelas. Embaixo, numa letra torta: papai.',
        'Hadi escuta tudo com educação. Agradece. Não lembra de nada. Pede para ouvir de novo a parte do desenho.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Contar de novo, quantas vezes ele pedir', fx: [{ rep: 'povo', v: 1 }, { dias: 0.5 }], fim: true },
        { t: 'Levá-lo até a cidade para procurar a casa de três janelas', fx: [{ rep: 'povo', v: 1 }, { log: 'Hadi, oleiro, pagou o último ano de memória que tinha. Num bairro baixo da Cidade dos Mil Espelhos há uma casa de três janelas e uma criança que o desenhou.' }], fim: true }
      ]
    },
    inventa: {
      txt: [
        'Sem decifrar quase nada, alguém começa a inventar, e a história sai fácil: um mercador rico, uma esposa que o espera num oásis, um cachorro chamado Sorte. Hadi chora de alegria. Repete o nome do cachorro várias vezes, para não esquecer.',
        'Ele sai andando em linha reta, finalmente, na direção errada, feliz.'
      ],
      op: [
        { t: 'Deixar que vá, feliz', fim: true },
        { t: 'Correr atrás dele e tentar descobrir a verdade', ir: 'nome' }
      ]
    }
  }
});

/* ---------- Escaravelhos de vidro ---------- */
C.evento({ id: 'e_sahrim_escaravelhos', reg: 'sahrim', p: 2, uma: true, cena: 'e_sahrim_escaravelhos' });
C.cena('e_sahrim_escaravelhos', {
  t: 'A Duna Que Respira',
  nos: {
    ini: {
      txt: [
        'A duna à frente se mexe como pele de bicho. Antes que alguém diga alguma coisa, a areia explode e de dentro saem escaravelhos de vidro do tamanho de cães, com carapaças que devolvem o sol em facas de luz.',
        'Atrás deles, meio enterrada, há uma carroça de caravana tombada, com a lona rasgada. Em cima de um baú, um gnomo de óculos grossos acena com as duas mãos.'
      ],
      op: [
        { t: 'Lutar contra os escaravelhos', luta: { inim: [['escaravelho', 4]], ok: 'gnomo', fuga: 'areia' } },
        { t: 'Ficar imóvel até eles perderem o interesse', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'gnomo', falha: 'areia' },
        { t: 'Deixar o gnomo e contornar a duna', fim: true }
      ]
    },
    gnomo: {
      txt: [
        'O gnomo se chama Quibe Taramelo e é avaliador do Arquivo. Na carroça, entre frascos quebrados, memórias catalogadas escorrem na areia: um líquido prateado que evapora com cheiro de chuva e de pão quente, e some.',
        '— Sete anos de um padeiro — ele lamenta, olhando uma poça. — Perdidos. Que desperdício.',
        'Como pagamento, ele tira do bolso uma lente de vidro de duna, polida até ficar mais limpa que água.'
      ],
      fx: [{ item: 'e_lente_duna' }],
      op: [
        { t: 'Ajudar a salvar os frascos que restam', fx: [{ xp: 50 }, { rep: 'memoria', v: 1 }], fim: true },
        { t: 'Perguntar de quem eram as memórias que evaporaram', fx: [{ log: 'Frascos do Arquivo derramados na areia evaporam com cheiro de chuva e de pão quente. Ninguém pergunta aos donos.' }], fim: true }
      ]
    },
    areia: {
      txt: ['A areia cede debaixo dos pés, e os escaravelhos vêm por baixo. Quem consegue sair da duna sai cheio de cortes finos, como de papel. Lá atrás, o gnomo continua em cima do baú, acenando cada vez menos.'],
      fx: [{ dano: '1d6', t: 'cort', em: 'aleatorio' }],
      op: [
        { t: 'Voltar pelo gnomo', luta: { inim: [['escaravelho', 4]], ok: 'gnomo', fuga: 'areia' } },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* ---------- Os que revendem o passado ---------- */
C.evento({ id: 'e_sahrim_frascos', reg: 'sahrim', p: 2, cena: 'e_sahrim_frascos' });
C.cena('e_sahrim_frascos', {
  t: 'Os Que Revendem o Passado',
  nos: {
    ini: {
      txt: [
        'Num poço seco, cinco salteadores do deserto dividem um saque: dezenas de frascos de vidro com etiquetas do Arquivo, cheios de líquido prateado. Memórias de tributo, roubadas no caminho para a capital.',
        'Uma mulher de véu negocia com eles, de joelhos na areia. Quer comprar de volta um frasco só. — É a voz da minha mãe — diz. — Dei no tributo do ano passado. Não lembro mais como era.',
        'O chefe ri e pede o dobro do que ela tem.'
      ],
      op: [
        { t: 'Pagar a diferença para a mulher (10 po)', se: { ouro: 10 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], ir: 'voz' },
        { t: 'Ameaçar o chefe até ele baixar o preço', teste: { per: 'intimidacao', cd: 14 }, ok: 'voz', falha: 'poco' },
        { t: 'Atacar os salteadores', luta: { inim: [['bandido', 5]], ok: 'frascos', fuga: 'poco' } },
        { t: 'Seguir caminho', fim: true }
      ]
    },
    voz: {
      txt: [
        'A mulher abre o frasco ali mesmo e bebe. Por um momento, nada. Depois ela fecha os olhos e começa a cantar baixinho uma canção de ninar com sotaque do sul, numa voz que não é bem a dela.',
        'Os salteadores ficam quietos. Um deles tira o chapéu.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Esperar a canção terminar e seguir', fim: true },
        { t: 'Comprar o resto dos frascos para procurar os donos (30 po)', se: { ouro: 30 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -30 }, { rep: 'povo', v: 2 }], fim: true },
        { t: 'Acompanhar a mulher até o oásis mais próximo', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    frascos: {
      txt: [
        'O último salteador cai em cima dos frascos e quebra três. O cheiro que sobe é de chuva, de pão, de cabelo de criança. A mulher de véu procura entre os inteiros, lendo as etiquetas, até achar o dela.',
        'Sobram dezenas. Cada um é um pedaço de alguém. O Arquivo paga bem para tê-los de volta. Os donos, se fossem encontrados, pagariam qualquer coisa.'
      ],
      fx: [{ ouro: 12 }],
      op: [
        { t: 'Devolver os frascos ao Arquivo, pela recompensa', fx: [{ ouro: 30 }, { rep: 'memoria', v: 1 }], fim: true },
        { t: 'Quebrar todos, para as memórias voltarem ao ar', fx: [{ rep: 'memoria', v: -1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixar os frascos com a mulher, para ela procurar os donos', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    poco: {
      txt: ['O chefe puxa a faca e o resto vem junto. No meio da confusão, a mulher de véu agarra um frasco qualquer e foge para o deserto, sem saber se é o certo. Do poço o grupo sai com sangue na areia e nada nas mãos.'],
      fx: [{ dano: '1d6', t: 'cort', em: 'aleatorio' }],
      op: [
        { t: 'Voltar ao poço e terminar o que começou', luta: { inim: [['bandido', 5]], ok: 'frascos', fuga: 'poco' } },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* ---------- O reflexo atrasado ---------- */
C.evento({ id: 'e_sahrim_reflexo', reg: 'sahrim', p: 1, se: { nivel: 5 }, cena: 'e_sahrim_reflexo' });
C.cena('e_sahrim_reflexo', {
  t: 'O Reflexo Atrasado',
  nos: {
    ini: {
      txt: [
        'Nas dunas polidas, cada passo aparece refletido no chão, como se o grupo andasse sobre um lago parado. Os reflexos acompanham direitinho. Quase direitinho: um deles demora meio instante a mais para imitar.',
        'Depois de uma hora, demora um instante inteiro. Depois para de imitar e fica olhando para cima, para o original, com uma expressão que ninguém do grupo jamais fez.'
      ],
      op: [
        { t: 'Quebrar o vidro onde o reflexo está', luta: { inim: [['reflexo', 2]], ok: 'quebrado', fuga: 'soltos' } },
        { t: 'Encarar o reflexo e perguntar o que ele quer', teste: { sv: 'sab', cd: 14 }, ok: 'conversa', falha: 'soltos' },
        { t: 'Andar mais depressa, olhando só para o céu', ir: 'soltos' }
      ]
    },
    conversa: {
      txt: [
        'O reflexo responde com a voz de {ator}, só que mais baixa. Sabe coisas que {ator} esqueceu: um nome de infância, uma promessa quebrada, o lugar onde uma faca foi enterrada. — Eu guardo tudo o que você joga fora — diz. — Alguém precisa guardar.',
        'Depois volta a imitar, perfeitamente, como se nada tivesse acontecido.'
      ],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Agradecer ao reflexo e seguir', fim: true },
        { t: 'Pedir que ele devolva uma das coisas esquecidas', fx: [{ dano: '2d6', t: 'psi', em: 'ator' }, { cond: 'inspirado', em: 'ator' }], fim: true }
      ]
    },
    quebrado: {
      txt: [
        'O vidro estoura em mil pedaços, e cada pedaço mostra um rosto do grupo por um instante antes de ficar opaco. A areia volta a ser areia comum.',
        'Durante dias, nenhum espelho mostra direito quem lutou ali. Mostra um pouco atrasado.'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Juntar um caco que ainda brilha', fx: [{ ouro: 5 }], fim: true },
        { t: 'Sair das dunas sem olhar para o chão', fim: true }
      ]
    },
    soltos: {
      txt: ['Os reflexos se soltam do chão, um por um, e levantam do vidro como gente que sai de uma banheira. Têm os rostos certos e as expressões erradas, e vêm atrás.'],
      op: [
        { t: 'Lutar contra si mesmos', luta: { inim: [['reflexo', 2]], ok: 'quebrado', fuga: 'soltos' } },
        { t: 'Correr até o vidro acabar', fx: [{ dano: '2d6', t: 'cort', em: 'aleatorio' }], fim: true }
      ]
    }
  }
});

/* ---------- O saqueador dos reis de sal ---------- */
C.evento({ id: 'e_sahrim_saqueador', reg: 'sahrim', p: 2, uma: true, se: { nivel: 5 }, cena: 'e_sahrim_saqueador' });
C.cena('e_sahrim_saqueador', {
  t: 'O Saqueador de Sal',
  nos: {
    ini: {
      txt: [
        'Uma tempestade de areia passa e deixa à mostra um homem meio enterrado, de pele rachada de sal. Ainda respira. Agarra contra o peito uma bolsa de couro e um mapa desenhado em pele de cabra.',
        '— Os reis de sal — ele diz, com a boca branca. — Os de antes do Imperador. A história esqueceu deles. A tumba não. Eu entrei. Eles acordaram.',
        'Na bolsa, alguma coisa tilinta.'
      ],
      op: [
        { t: 'Dar água e cuidar dele', teste: { per: 'medicina', cd: 13 }, ok: 'mapa', falha: 'morre' },
        { t: 'Pegar o mapa e a bolsa', fx: [{ trevas: 1, em: 'escolher' }], ir: 'morre' },
        { t: 'Seguir caminho', fim: true }
      ]
    },
    mapa: {
      txt: [
        'A água desce pela garganta dele como por areia seca. Depois de um tempo ele consegue falar inteiro. Chama-se Ruben, e o mapa é bom: uma necrópole a leste das Dunas de Vidro, toda de sal, com os reis antigos embalsamados lá dentro.',
        '— Eu não volto lá — diz, e entrega o mapa. — Mas {voces} {tem} cara de quem volta.'
      ],
      fx: [{ descobre: 'tumulos_sal' }, { xp: 50 }],
      op: [
        { t: 'Aceitar o mapa e levar Ruben até um oásis', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Aceitar também uma das moedas antigas da bolsa dele', fx: [{ ouro: 5 }], fim: true }
      ]
    },
    morre: {
      txt: ['Ruben morre no meio de uma frase, com a mão apontando para leste. O sal na pele dele se espalha devagar, como geada. Na areia, atrás de onde ele veio, duas figuras altas e enfaixadas se levantam da duna, cheirando a salmoura e a séculos.'],
      op: [
        { t: 'Lutar contra os reis de sal', luta: { inim: [['mumia', 2]], ok: 'bolsa', fuga: 'bolsa', titulo: 'Os reis de sal' } },
        { t: 'Tirar o mapa da mão dele e correr', ir: 'bolsa' }
      ]
    },
    bolsa: {
      txt: ['Longe dali, com o fôlego de volta, o mapa é aberto na areia. É bom: uma necrópole a leste das Dunas de Vidro, toda de sal. Na bolsa de Ruben há moedas antigas com um rosto raspado de propósito, de algum rei que a história mandou esquecer.'],
      fx: [{ descobre: 'tumulos_sal' }, { ouro: 15 }],
      op: [
        { t: 'Guardar uma moeda como lembrança de Ruben', fim: true },
        { t: 'Voltar e cobrir o corpo de Ruben com areia', fx: [{ rep: 'igreja', v: 1 }], fim: true }
      ]
    }
  }
});

/* ---------- Mundo: o Imperador da Memória morto ---------- */
C.evento({ id: 'e_sahrim_lembram', reg: 'sahrim', p: 3, se: { imp: 'memoria', v: 'morto' }, cena: 'e_sahrim_lembram' });
C.cena('e_sahrim_lembram', {
  t: 'O Dia em Que Todos Lembraram',
  nos: {
    ini: {
      txt: [
        'No Oásis dos Vazios, alguém grita. Depois outra pessoa. Desde que o Imperador Sem Rosto caiu, as lembranças estão voltando para quem as pagou, de uma vez, sem ordem, como água de represa rompida.',
        'Uma mulher que preparava almoço para cinco todos os dias lembra para quem eram os pratos, e onde estão enterrados. Um velho lembra que foi soldado, e do que fez numa cidade que os livros apagaram.',
        'No meio da praça, a multidão cerca um gnomo escrivão do tributo. Alguém traz uma corda.'
      ],
      op: [
        { t: 'Proteger o escrivão', teste: { per: 'persuasao', cd: 15 }, ok: 'escrivao', falha: 'turba' },
        { t: 'Ir até a mulher dos cinco pratos', ir: 'pratos' },
        { t: 'Deixar a multidão fazer o que quiser', fx: [{ rep: 'povo', v: 1 }, { rep: 'memoria', v: -1 }], fim: true }
      ]
    },
    escrivao: {
      txt: [
        'A voz do grupo segura a multidão por um instante, e um instante basta. O gnomo se esconde atrás de quem o defendeu, tremendo. — Eu só anotava — repete. — Eu só anotava.',
        'Ele tem as chaves do depósito do oásis, onde os frascos esperavam transporte. Ninguém precisa mais deles.'
      ],
      fx: [{ xp: 100 }],
      op: [
        { t: 'Abrir o depósito para quem quiser procurar o que perdeu', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Tirar o gnomo do oásis, escondido numa carroça', fx: [{ rep: 'memoria', v: 1 }], fim: true }
      ]
    },
    turba: {
      txt: ['A multidão não escuta. Alguém atira uma pedra, depois outro, e logo o grupo está no meio de uma briga de gente que acabou de lembrar por que odeia. O escrivão escapa na confusão, ou não escapa. Ninguém consegue ver.'],
      fx: [{ dano: '1d6', t: 'cont', em: 'aleatorio' }],
      op: [
        { t: 'Sair da praça antes que a corda suba', fim: true },
        { t: 'Ir até a mulher dos cinco pratos, longe da briga', ir: 'pratos' }
      ]
    },
    pratos: {
      txt: [
        'A mulher está sentada no chão da cozinha, com os cinco pratos na frente. Não chora. Arruma os pratos em fila e diz os nomes, um por um: o marido e os quatro filhos. Diz também o nome da cidade onde ficaram.',
        '— Dei eles no tributo — explica, calma. — Um ano por vez. Achei que era só lembrança.'
      ],
      op: [
        { t: 'Sentar com ela e ouvir os nomes até o fim', fx: [{ rep: 'povo', v: 1 }, { log: 'No dia em que as lembranças voltaram, uma mulher do Oásis dos Vazios disse em voz alta o nome de cinco mortos.' }], fim: true },
        { t: 'Deixar comida para ela e sair em silêncio', se: { item: 'racao' }, fx: [{ tira: 'racao' }], fim: true },
        { t: 'Voltar para a praça', fim: true }
      ]
    }
  }
});

/* ---------- Rumores de Sahrim ---------- */
C.rumor({ reg: 'sahrim', txt: 'Os gnomos guardam as lembranças de milhões em frascos, numa biblioteca escavada numa duna petrificada a leste da capital. Quem quer comprar de volta o próprio passado paga por grama, e o grama é caro.', descobre: 'arquivo_areia' });
C.rumor({ reg: 'sahrim', txt: 'Os reis que vieram antes do Imperador foram embalsamados em sal, numa necrópole a leste das Dunas de Vidro. A história esqueceu o nome deles. A tumba não esqueceu nada.', descobre: 'tumulos_sal' });
C.rumor({ reg: 'sahrim', txt: 'É proibido chorar em público na Cidade dos Mil Espelhos. Os guardas recolhem as lágrimas com um pano e cobram multa pelo desperdício.' });
C.rumor({ reg: 'sahrim', txt: 'No Oásis dos Vazios tem uma mulher que todo dia prepara almoço para cinco e come sozinha. Não lembra para quem são os outros pratos. Ninguém tem coragem de contar.' });
C.rumor({ reg: 'sahrim', txt: 'Dizem que nas Dunas de Vidro cada um encontra o próprio reflexo, e que o reflexo sabe tudo o que você esqueceu. Alguns voltam de lá contentes. Esses são os piores.' });

/* ======================================================================
   DURNHAL (nível 3 a 8)
   ====================================================================== */

/* ---------- A gaiola do poste ---------- */
C.evento({ id: 'e_durn_gaiola', reg: 'durnhal', p: 2, se: { semFlag: 'imp_ferro_morto' }, cena: 'e_durn_gaiola' });
C.cena('e_durn_gaiola', {
  t: 'A Gaiola do Poste',
  nos: {
    ini: {
      txt: [
        'Na beira da estrada, gaiolas de ferro balançam em postes altos, cada uma com sua placa. Quase todas guardam ossos. Uma guarda um homem vivo, encolhido, de lábios rachados. A placa diz: MENTIU A UM JUIZ.',
        '— Água — ele pede. — Só um gole. — Dar de beber a um engaiolado é crime em Durnhal. A pena está escrita no poste, embaixo da placa: a gaiola ao lado.',
        'Ao longe, um sino de patrulha toca.'
      ],
      op: [
        { t: 'Dar água e forçar a tranca da gaiola', teste: { per: 'atletismo', cd: 14 }, ok: 'solto', falha: 'patrulha' },
        { t: 'Dar só a água', fx: [{ rep: 'ferro', v: -1 }, { rep: 'povo', v: 1 }], ir: 'patrulha' },
        { t: 'Seguir sem olhar para cima', fim: true }
      ]
    },
    patrulha: {
      txt: ['Dois juramentados de Ferro dobram a curva a cavalo, com o sino ainda tocando na sela. Veem a gaiola, veem as mãos de quem chegou perto. — Crime de socorro — diz um deles, sem levantar a voz. — Larguem as armas.'],
      op: [
        { t: 'Lutar', luta: { inim: [['juramentado', 2]], ok: 'solto', fuga: 'mato', titulo: 'A patrulha das gaiolas' } },
        { t: 'Pagar a multa de socorro (15 po)', se: { ouro: 15 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -15 }, { rep: 'ferro', v: -1 }], fim: true },
        { t: '[Soldado de Durnhal] Dizer que o grupo estava interrogando o preso por ordem superior', se: { antecedente: 'soldado' }, fim: true },
        { t: 'Correr para o mato', ir: 'mato' }
      ]
    },
    solto: {
      txt: [
        'A tranca cede com um estalo que se ouve longe. O homem desce do poste como um bicho velho e, antes de sumir, conta a mentira que contou: disse ao juiz que o filho estava com ele na noite do roubo. O filho não estava.',
        'O filho foi enforcado mesmo assim. Ele ganhou a gaiola por mentir. Some no mato sem dizer obrigado. Não tem mais para quem voltar.'
      ],
      fx: [{ rep: 'ferro', v: -1 }, { rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Arrancar a placa da gaiola e jogar no mato', fim: true },
        { t: 'Seguir viagem depressa, antes de outra patrulha', fim: true }
      ]
    },
    mato: {
      txt: ['Os cavalos de Ferro não entram no mato fechado. Lá de dentro dá para ouvir quando a patrulha chega na gaiola, e o barulho seco que vem depois. O sino para de tocar.'],
      op: [
        { t: 'Esperar escurecer e seguir por outro caminho', fx: [{ dias: 0.5 }], fim: true },
        { t: 'Voltar para a estrada e enfrentar a patrulha', luta: { inim: [['juramentado', 2]], ok: 'solto', fuga: 'mato', titulo: 'A patrulha das gaiolas' } }
      ]
    }
  }
});

/* ---------- O menino da moeda de cobre ---------- */
C.evento({ id: 'e_durn_delator', reg: 'durnhal', p: 2, se: { semFlag: 'imp_ferro_morto' }, cena: 'e_durn_delator' });
C.cena('e_durn_delator', {
  t: 'O Menino da Moeda de Cobre',
  nos: {
    ini: {
      txt: [
        'Numa aldeia de mineiros, um menino de uns nove anos corre até a patrulha que passa e aponta uma casa. — Meu pai — diz, bem alto, como ensinam na escola. — Ele disse que o Imperador come criança no café da manhã. Eu ouvi.',
        'O juramentado mais velho tira do bolso uma moeda de cobre e dá ao menino, que a aperta com força. A porta da casa abre. Um homem magro sai com as mãos para cima e olha para o grupo, de longe, como quem pede alguma coisa.',
        '— Foi brincadeira — diz o pai. — Foi brincadeira com o menino.'
      ],
      op: [
        { t: 'Dizer aos soldados que o menino entendeu errado', teste: { per: 'enganacao', cd: 14 }, ok: 'solto', falha: 'levado' },
        { t: '[Soldado de Durnhal] Invocar a patente e assumir a custódia do preso', se: { antecedente: 'soldado' }, ir: 'solto' },
        { t: 'Enfrentar a patrulha', luta: { inim: [['juramentado', 2]], ok: 'aldeia', fuga: 'levado' } },
        { t: 'Não se meter', ir: 'levado' }
      ]
    },
    solto: {
      txt: [
        'O juramentado olha muito tempo para o grupo, depois para o menino. — Criança inventa — diz, por fim. Pega a moeda de volta da mão do menino e vai embora.',
        'O menino chora pela moeda. O pai o abraça, e o menino, chorando, olha para o pai como quem decora um rosto para a próxima vez.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Dizer ao pai que tome cuidado com o que fala em casa', fim: true },
        { t: 'Dar ao menino uma moeda de cobre, para ele não precisar ganhar outra', fx: [{ ouro: -0.01 }], fim: true }
      ]
    },
    levado: {
      txt: [
        'Os juramentados amarram as mãos do pai com uma corda que já vem com o nó pronto. Ninguém na aldeia sai de casa. O menino vai atrás da patrulha até a beira da estrada, segurando a moeda, e depois volta sozinho.',
        'Na sexta-feira, na Forca Alta, vai ter feira e quentão.'
      ],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Ir falar com o menino', fx: [{ log: 'Um menino de nove anos de Durnhal entregou o pai por uma moeda de cobre. Disse que é o que ensinam na escola.' }], fim: true },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    aldeia: {
      txt: [
        'Os dois juramentados caem na lama da rua, com o Juramento ainda em brasa por baixo das placas do peito. A aldeia inteira assiste pelas frestas das janelas.',
        'O pai não agradece. Junta a família e uma trouxa em poucos minutos: quem mata soldado de Ferro na porta de uma casa condena a casa. O menino vai junto, de mão dada, e ainda segura a moeda.'
      ],
      fx: [{ rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { ouro: 10 }],
      op: [
        { t: 'Escoltar a família até fora de Durnhal', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Arrastar os corpos para o mato e seguir', fim: true }
      ]
    }
  }
});

/* ---------- O correio de Ferro ---------- */
C.evento({ id: 'e_durn_correio', reg: 'durnhal', p: 2, cena: 'e_durn_correio' });
C.cena('e_durn_correio', {
  t: 'O Correio de Ferro',
  nos: {
    ini: {
      txt: [
        'Um cavaleiro do Correio de Ferro galopa pela estrada com três lobos atrozes nos calcanhares do cavalo. O cavalo tropeça, o cavaleiro cai, rola e se levanta com a espada na mão e a bolsa de cartas no ombro, de costas para uma pedra.',
        '— Em nome do Imperador! — ele grita para os lobos, que não ligam.'
      ],
      op: [
        { t: 'Lutar contra os lobos', luta: { inim: [['lobo_atroz', 3]], ok: 'cartas', fuga: 'vento' } },
        { t: 'Espantar os lobos com tochas e gritos', teste: { per: 'adestrar', cd: 14, quem: 'melhor' }, ok: 'cartas', falha: 'vento' },
        { t: 'Deixar o Correio com os lobos', fim: true }
      ]
    },
    cartas: {
      txt: [
        'O correio sangra de uma mordida na coxa, mas a bolsa está inteira. Ele agradece com uma continência e umas moedas oficiais. — Correspondência do Juramento — diz. — Denúncias para o Inquisitório. Se não chegassem, ia ter gente sem forca nesta semana.',
        'Depois desmaia de dor antes de montar de novo. A bolsa fica no chão, aberta pela metade.'
      ],
      fx: [{ ouro: 10 }, { rep: 'ferro', v: 1 }],
      op: [
        { t: 'Ler as denúncias antes de decidir', ir: 'lidas' },
        { t: 'Amarrar a perna do correio e pôr a bolsa de volta no ombro dele', fx: [{ rep: 'ferro', v: 1 }], fim: true },
        { t: 'Queimar as denúncias enquanto ele dorme', fx: [{ rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }], fim: true }
      ]
    },
    lidas: {
      txt: [
        'São dezenas. Uma mulher denuncia a vizinha por ter pão demais na mesa. Um homem denuncia o irmão por causa de uma herança. Uma carta com letra de criança denuncia a professora, que bateu nela. Todas terminam do mesmo jeito: Pelo Juramento.',
        'Numa delas está o nome de uma aldeia inteira que escondeu grão, com uma lista de cinquenta nomes.'
      ],
      op: [
        { t: 'Queimar só a lista da aldeia', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Queimar todas', fx: [{ rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }], fim: true },
        { t: 'Devolver tudo à bolsa: não cabe ao grupo decidir', fim: true }
      ]
    },
    vento: {
      txt: [
        'Os lobos são rápidos demais. Na retirada, ouve-se o correio gritar o nome do Imperador mais duas vezes. Depois, só os lobos.',
        'De manhã, a bolsa de cartas está rasgada na estrada, e as denúncias se espalham com o vento, de porta em porta.'
      ],
      op: [
        { t: 'Juntar as cartas e queimar', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Deixar o vento entregar a correspondência', fim: true }
      ]
    }
  }
});

/* ---------- Os cobradores da montanha ---------- */
C.evento({ id: 'e_durn_ogros', reg: 'durnhal', p: 1, se: { nivel: 4 }, cena: 'e_durn_ogros' });
C.cena('e_durn_ogros', {
  t: 'Os Cobradores da Montanha',
  nos: {
    ini: {
      txt: [
        'Dois ogros descem a encosta arrastando um carrinho de mina cheio de pedras e batem com ele na porta de uma vila de mineiros. — Dia de pedágio — diz o maior, que fala bem. — Duas ovelhas. Ou uma pessoa gorda. Ou três magras.',
        'O chefe da vila, um anão velho de barba chamuscada, olha para o grupo. A guarnição de Ferro mais próxima fica a dois dias e não vem por menos que uma vila inteira.'
      ],
      op: [
        { t: 'Lutar contra os ogros', luta: { inim: [['ogro', 2]], ok: 'vila', fuga: 'pedagio' } },
        { t: 'Convencer os ogros de que o grupo é caro demais para comer', teste: { per: 'enganacao', cd: 14 }, ok: 'vila', falha: 'pedagio' },
        { t: 'Oferecer comida no lugar das ovelhas (4 rações)', se: { item: 'racao' }, mostrar: 'Sem ração para oferecer.', fx: [{ tira: 'racao', q: 4 }], ir: 'vila' },
        { t: 'Deixar a vila resolver o próprio pedágio', fim: true }
      ]
    },
    vila: {
      txt: [
        'Quando não há mais ogro na porta, a vila sai de casa devagar. O anão velho conta as ovelhas, as pessoas gordas e as magras, e todas estão lá.',
        '— Ano que vem eles voltam — diz. — Ou outros. Mas não este ano.'
      ],
      fx: [{ xp: 100 }, { rep: 'povo', v: 1 }, { ouro: 8 }],
      op: [
        { t: 'Aceitar a cerveja da vila', fx: [{ descanso: 'curto' }], fim: true },
        { t: 'Ensinar os mineiros a montar uma armadilha para o ano que vem', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    pedagio: {
      txt: [
        'Os ogros perdem a paciência, ou ganham a briga. O maior agarra duas ovelhas e um rapaz magro pelo pescoço, e os dois sobem a encosta com o carrinho, sem pressa, conversando sobre tempero.',
        'A vila fecha as portas. O anão velho não olha para o grupo.'
      ],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Subir a encosta atrás do rapaz', luta: { inim: [['ogro', 2]], ok: 'vila', fuga: 'pedagio' } },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* ---------- Mundo: o Imperador de Ferro morto ---------- */
C.evento({ id: 'e_durn_promessas', reg: 'durnhal', p: 3, se: { imp: 'ferro', v: 'morto' }, cena: 'e_durn_promessas' });
C.cena('e_durn_promessas', {
  t: 'Promessa Não Vale Nada',
  nos: {
    ini: {
      txt: [
        'Desde que a forja do Monte Juramento apagou, nenhuma promessa segura em Durnhal. As marcas no peito do povo esfriaram e viraram cicatriz comum. Contratos rasgam sozinhos na gaveta. Quem jurou amor acorda sem saber por quê.',
        'Na estrada, uma aldeia de mineiros que tinha trégua jurada com um bando de salteadores vê o bando descer a encosta: seis homens, rindo. — A gente jurou — diz o chefe da aldeia, sem acreditar. — Eles juraram.',
        'Ninguém mais lembra o que isso queria dizer.'
      ],
      op: [
        { t: 'Defender a aldeia', luta: { inim: [['bandido', 6]], ok: 'defendida', fuga: 'saqueada' } },
        { t: 'Negociar com os salteadores uma nova trégua', teste: { per: 'persuasao', cd: 14 }, ok: 'trato', falha: 'saqueada' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    trato: {
      txt: [
        'O chefe dos salteadores escuta, concorda, aperta a mão de todo mundo e jura pela mãe. Depois vai embora levando só metade do que queria. Todos sabem que ele volta amanhã.',
        'O chefe da aldeia ri, sem graça nenhuma. — E agora? Se ninguém cumpre, para que serve combinar?'
      ],
      fx: [{ xp: 50 }],
      op: [
        { t: 'Dizer que combinar serve para quem quer cumprir', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Dizer que agora vale o mais forte, e seguir', fim: true }
      ]
    },
    defendida: {
      txt: [
        'Os salteadores morrem sem acreditar que alguém lutaria por uma aldeia que não é sua. O último ainda tenta jurar que vai embora e nunca mais volta. Ninguém acredita, nem ele.',
        'A aldeia paga com o que tem e oferece também um juramento de gratidão eterna. O chefe faz a oferta e depois ri de si mesmo.'
      ],
      fx: [{ ouro: 10 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Aceitar o pagamento', fim: true },
        { t: 'Recusar e ajudar a levantar uma paliçada', fx: [{ rep: 'povo', v: 1 }, { dias: 0.5 }], fim: true }
      ]
    },
    saqueada: {
      txt: ['Os salteadores levam o que querem e prometem voltar. Essa promessa, pelo menos, eles vão cumprir. Na saída, o chefe da aldeia está sentado no chão, olhando a cicatriz fria no peito como quem olha uma ferida que parou de doer na hora errada.'],
      fx: [{ rep: 'povo', v: -1 }],
      op: [
        { t: 'Ir atrás dos salteadores', luta: { inim: [['bandido', 6]], ok: 'defendida', fuga: 'saqueada' } },
        { t: 'Seguir viagem', fim: true }
      ]
    }
  }
});

/* ---------- Mundo: reputação com Ferro ---------- */
C.evento({ id: 'e_durn_honra', reg: 'durnhal', p: 3, se: [{ rep: ['ferro', '>=', 3] }, { semFlag: 'imp_ferro_morto' }], cena: 'e_durn_honra' });
C.cena('e_durn_honra', {
  t: 'A Honra de Dar a Ordem',
  nos: {
    ini: {
      txt: [
        'Uma patrulha de Ferro reconhece o grupo e para em posição de sentido. O sargento bate no peito, onde arde o Juramento. — Honra em encontrá-los. Servem à Lei. Vão presenciar.',
        'Eles trazem um rapaz de uns quinze anos com as mãos amarradas. Roubou uma galinha. A lei de Durnhal é clara: roubo é forca, e forca de beira de estrada serve de aviso. Já escolheram a árvore.',
        '— Se quiserem dar a ordem — diz o sargento, oferecendo a ponta da corda —, seria uma honra para a patrulha.'
      ],
      op: [
        { t: 'Pedir clemência para o rapaz', teste: { per: 'persuasao', cd: 14 }, ok: 'clemencia', falha: 'arvore' },
        { t: '[Soldado de Durnhal] Lembrar ao sargento a lei da primeira falta: trabalho, não corda', se: { antecedente: 'soldado' }, ir: 'clemencia' },
        { t: 'Dar a ordem', fx: [{ trevas: 2, em: 'escolher' }, { rep: 'ferro', v: 1 }, { rep: 'povo', v: -1 }], ir: 'arvore' },
        { t: 'Recusar a honra e seguir viagem', ir: 'arvore' }
      ]
    },
    arvore: {
      txt: [
        'A corda sobe. O rapaz chuta o ar por um tempo que parece muito longo, e depois para. Os soldados batem no peito, todos juntos, satisfeitos com o trabalho bem feito.',
        'O sargento pendura uma placa no pé do rapaz: ROUBO. Escreve o nome errado.'
      ],
      op: [
        { t: 'Corrigir o nome na placa', fx: [{ log: 'Na estrada de Durnhal, um rapaz de quinze anos foi enforcado por uma galinha. O nome na placa estava errado.' }], fim: true },
        { t: 'Seguir em silêncio', fim: true }
      ]
    },
    clemencia: {
      txt: [
        'O sargento hesita, olha para os soldados, olha para a corda. — Se garantem por ele — diz, por fim. — A Lei confia em quem a serve.',
        'Cortam a corda das mãos do rapaz. Ele não agradece: sai correndo pelo mato, como se a árvore pudesse ir atrás.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Agradecer ao sargento', fim: true },
        { t: 'Perguntar ao sargento quantos ele já enforcou', fx: [{ log: 'Um sargento de Ferro contou sem orgulho nem vergonha: cento e doze, todos pela Lei.' }], fim: true }
      ]
    }
  }
});

/* ---------- Rumores de Durnhal ---------- */
C.rumor({ reg: 'durnhal', txt: 'Em Ferrumgard, cada forca da avenida tem uma placa com o crime e o nome. As placas são trocadas toda semana. As cordas, só quando arrebentam.' });
C.rumor({ reg: 'durnhal', txt: 'As crianças de Durnhal ganham uma moeda de cobre por denúncia que dá em prisão. Tem menino de dez anos que já comprou uma vaca.' });
C.rumor({ reg: 'durnhal', txt: 'Nas Minas de Durn, os condenados mortos continuam trabalhando ao lado dos vivos. Os vivos dizem que a única diferença é que os mortos não reclamam da comida.' });
C.rumor({ reg: 'durnhal', txt: 'Na última sexta, na Forca Alta, enforcaram um homem por ter prometido casamento a duas moças. O Juramento não perdoa promessa quebrada, nem a de amor. As duas foram à feira.' });
C.rumor({ reg: 'durnhal', txt: 'Na Paliçada de Vigia cobram uma gota de sangue de cada viajante, para registro. Dizem que o sangue vai num frasco para Ferrumgard, e que com ele um inquisidor acha qualquer um, em qualquer lugar.' });
