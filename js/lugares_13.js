/* Crônicas de Vaelmor — lugares do mundo aberto, parte 13: a segunda leva de Terra Magra (o Cinzal está em lugares_14.js).
   Chegadas, rumores e missões dos lugares m2_ de js/mundo_2.js (segunda leva). Prefixo l_.
   Terra Magra: Restolho, Coletoria do Rei, Ermida do Pão que Sobra, Granja Murada, Cemitério de Palha,
   Celeiro Queimado (missão l_m_celeiro_queimado, nv 4) e Cruz do Coletor. */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   Criaturas e objetos desta parte
   ====================================================================== */
C.monstro('l_restolho_meirinho', { n: 'Meirinho do Celeiro', tipo: 'humanoide', nd: '1/2', ca: 13, pv: 18, m: [1, 1, 1, 0, 0, 0],
  ac: [{ n: 'Cacete Ferrado', a: 3, d: '1d6+1', t: 'cont' }, { n: 'Besta Leve', a: 3, d: '1d8+1', t: 'perf', dist: 1 }], ouro: '2d6',
  desc: 'Magrense de farda emprestada, que conta de dois em dois e come de porta fechada.' });
C.monstro('l_celeiro_queimado_coletor', { n: 'Coletor Queimado', tipo: 'morto-vivo', nd: '3', ca: 13, pv: 66, m: [3, 0, 3, -1, 1, -2], imu: ['fogo', 'ven'], cimu: ['envenenado'], chefe: 1,
  multi: ['Gancho de Saco', 'Gancho de Saco'],
  ac: [{ n: 'Gancho de Saco', a: 5, d: '1d8+3', t: 'perf' }, { n: 'Boca de Brasa', sv: 'des', cd: 13, d: '3d6', t: 'fogo', meia: 1, alvos: 2, rec: 5 }], ouro: '3d10',
  desc: 'Um coletor do Rei que queimou trancado no celeiro, com a farda grudada na carne. Ainda conta os sacos, e ainda come o que conta.' });

/* ======================================================================
   TERRA MAGRA
   ====================================================================== */

/* ---------- Restolho (Sombra do Celeiro) ---------- */
C.pnj('l_restolho_sebastiana', { n: 'Sebastiana Farelo', desc: 'Respigadora velha de Restolho, de chapéu de palha e saquinho no pescoço. Segurou no colo um saco do Rei antes que ele batesse no chão.' });
C.pnj('l_restolho_porteiro', { n: 'Porteiro Amâncio Moega', desc: 'Porteiro do Celeiro do Rei, magrense de farda emprestada. Conta tudo de dois em dois e lembra de todos os rostos.' });

C.cena('l_restolho', {
  t: 'Antes do Chão',
  nos: {
    ini: {
      txt: [
        'Restolho fica na beira das terras do Rei, onde a estrada das carroças do Celeiro faz a curva. Na entrada há um poste de madeira com as mãos secas dos que foram pegos, pregadas pelo pulso, uma ao lado da outra, como luvas num varal. Debaixo do poste alguém deixou uma tigela de sopa de respigo, rala, com terra no fundo. É para a Santa Respiga, explica uma mulher sem parar de andar.',
        'Uma carroça do Celeiro passa rangendo, e atrás dela vem a aldeia inteira, curvada, com saquinhos no pescoço. Na curva, um saco rasga. O trigo escorre. Uma velha de chapéu de palha se joga e segura o saco no colo antes que ele bata na lama, para o grão não se perder.',
        'O porteiro do Celeiro, um magrense gordo de farda emprestada, puxa as rédeas e conta nos dedos. — Um, dois. Vi. Pegou antes do chão. — Ele sorri para a velha. — Sebastiana Farelo, você conhece a lei da meirinha. Grão que não tocou o chão é do Rei. Quem pega antes perde as duas.',
        'Dois meirinhos descem da carroça com um cutelo e um balde de piche. A aldeia inteira para e ninguém diz nada. A velha estende os braços sem largar o saco.'
      ],
      fx: [{ flag: 'l_c_restolho' }],
      op: [
        { t: 'Lembrar ao porteiro que ela salvou o grão do Rei, e não roubou nada', teste: { per: 'persuasao', cd: 13 }, ok: 'lei', falha: 'cutelo' },
        { t: 'Oferecer ao porteiro um "imposto de curva" (6 po)', se: { ouro: 6 }, mostrar: 'O porteiro quer 6 po para não ter visto nada', fx: [{ ouro: -6 }], ir: 'pago' },
        { t: 'Ficar entre a velha e o cutelo', luta: { inim: [['l_restolho_meirinho', 3]], ok: 'brigou', fuga: 'cutelo', titulo: 'Os meirinhos do Celeiro' } },
        { t: 'Desviar os olhos: a lei é deles, a terra é deles', ir: 'cutelo' }
      ]
    },
    lei: {
      txt: [
        '— O grão é do Rei — o porteiro repete, devagar, e dá para ver a conta não fechando na cabeça dele. Se a velha salvou o grão do Rei, cortar as mãos dela é castigar quem serviu ao Rei. E a meirinha detesta conta que não fecha.',
        'Ele manda pôr o saco de volta na carroça, menos um punhado que escorre, sem querer, até o chão. A aldeia se ajoelha em cima do punhado antes que a carroça termine a curva. Sebastiana beija a mão de {ator}, com a boca seca de quem não come desde ontem.',
        '— Mas eu vou lembrar do rosto de vocês — o porteiro avisa, já de costas. — A meirinha precisa de dez nomes até a lua.'
      ],
      fx: [{ flag: 'l_restolho_salva' }, { rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Perguntar a Sebastiana de que nomes ele está falando', ir: 'meirinha' },
        { t: 'Aceitar a tigela de sopa de respigo que ela oferece', fim: true },
        { t: 'Seguir viagem antes que o porteiro mude de ideia', fim: true }
      ]
    },
    pago: {
      txt: [
        'O porteiro guarda as moedas sem olhar para elas, como quem guarda um lenço. — Imposto de curva — ele diz, satisfeito com o nome que inventou. — Pago pelos forasteiros. Muito bem. Muito bem. — O saco volta para a carroça, e as mãos de Sebastiana voltam para o saquinho do pescoço.',
        'A aldeia não agradece. Olha para vocês do jeito que olha para quem tem moeda sobrando, que na Terra Magra é o jeito de olhar coletor disfarçado. Só a velha chega perto e diz, baixinho, que vai acender uma vela para vocês na Santa Respiga, se conseguir uma vela.'
      ],
      fx: [{ flag: 'l_restolho_salva' }, { xp: 60 }],
      op: [
        { t: 'Perguntar a Sebastiana por que o porteiro sorria tanto', ir: 'meirinha' },
        { t: 'Ir embora sem esperar a vela', fim: true },
        { t: 'Deixar mais uma moeda na tigela da santa (1 po)', se: { ouro: 1 }, mostrar: 'Ninguém tem uma moeda sobrando', fx: [{ ouro: -1 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    brigou: {
      txt: [
        'Os meirinhos são magrenses como os outros, com a barriga um pouco mais cheia, e caem como magrenses: depressa, sem saber direito o que fazer com o corpo. Um deles chora no chão, segurando o braço quebrado. O porteiro chicoteia os bois e foge na carroça, deixando o saco rasgado para trás.',
        '— A meirinha vai saber disso! — ele grita da curva. — Um, dois, e mais vocês!',
        'A aldeia cerca o saco em silêncio. Ninguém toca nele. Sebastiana olha para vocês com uma pena que não é por ela. — Agora vocês é que são os dez nomes — ela diz. — Mas obrigada.'
      ],
      fx: [{ flag: 'l_restolho_briga' }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }, { xp: 100 }],
      op: [
        { t: 'Dividir o trigo do saco pela aldeia, punhado por punhado', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Perguntar quem é essa meirinha que precisa de nomes', ir: 'meirinha' },
        { t: 'Ir embora antes que mandem mais gente', fim: true }
      ]
    },
    cutelo: {
      txt: [
        'Não é preciso descrever o que se ouve. Basta dizer que o cutelo é pesado e que o meirinho é bom no que faz: duas batidas, e o piche quente em seguida, para o sangue não sujar a estrada do Rei. A velha não grita. Quem grita é a aldeia, depois, quando a carroça já foi.',
        'Na manhã seguinte há duas mãos novas no poste da entrada, pregadas pelo pulso, ao lado das outras. Sebastiana está sentada embaixo delas, com os cotos enrolados em pano, ainda com o saquinho no pescoço. Alguém vai ter de pôr a comida na boca dela agora.'
      ],
      fx: [{ flag: 'l_restolho_cortada' }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Sentar ao lado dela e dar água na boca dela, devagar', fx: [{ trevas: -1, em: 'ator' }], ir: 'meirinha' },
        { t: 'Perguntar à aldeia quem manda nessa lei', ir: 'meirinha' },
        { t: 'Seguir viagem sem olhar para o poste', fim: true }
      ]
    },
    meirinha: {
      txt: [
        'Quem manda na Sombra do Celeiro, contam, é Ermelinda Trigal, a meirinha. Magrense de nascimento, subiu delatando a própria aldeia, e hoje cobra dos sacos que entram pela porta da frente e dos que saem pela dos fundos, à noite. Os ratos do Celeiro estão comendo mais grão do que nunca, os oficiais de Ferro acusam as aldeias, e a meirinha prometeu dez culpados até a próxima lua.',
        '— Os donos daquelas mãos no poste não morreram, não — diz um velho, apontando o sul com o queixo. — Moram nas ruínas do Celeiro Queimado, os Mãos-Secas. Roubam das carroças. Se a meirinha quer dez nomes, ela sabe onde procurar. E nós também sabemos, e não falamos.'
      ],
      fx: [{ descobre: 'm2_celeiro_queimado' }],
      op: [
        { t: 'Prometer à aldeia voltar antes da lua', fx: [{ flag: 'l_restolho_promessa' }], fim: true },
        { t: 'Agradecer e seguir viagem', fim: true }
      ]
    }
  }
});
C.chegada('m2_restolho', { cena: 'l_restolho', uma: 1 });
C.rumor({ reg: 'terra_magra', txt: 'Em Restolho, entre Grãoseco e o Celeiro, quem pega o grão do Rei antes de ele tocar o chão perde as duas mãos. O poste da entrada da aldeia já está cheio.', descobre: 'm2_restolho' });

/* ---------- Coletoria do Rei (Campo da Balança) ---------- */
C.pnj('l_coletoria_cotinha', { n: 'Cotinha Pardo', desc: 'Mãe de Tonico. Espera sentada na escada da Coletoria do Rei com um embrulho de pano no colo.' });
C.pnj('l_coletoria_tonico', { n: 'Tonico Pardo', desc: 'Menino de dez anos do Campo da Balança. Viu o fiel trocar a pedra de aferir e contou alto, na eira.' });
C.pnj('l_coletoria_kessel', { n: 'Capitão Wolfram Kessel', desc: 'Capitão dos coletores na Coletoria do Rei. Homem de Durnhal, de bigode aparado, que chama a crueldade de lógica.' });

C.cena('l_coletoria', {
  t: 'O Menino que Viu a Pedra',
  nos: {
    ini: {
      txt: [
        'A Coletoria do Rei é uma casa-forte quadrada, de pedra sem reboco, com estrebaria para vinte cavalos e um sino de bronze na porta. Quando {voces} chega{m}, o sino está calado, e na escada da frente uma mulher magra espera sentada, com um embrulho de pano no colo, olhando a porta como se ela fosse abrir sozinha.',
        '— Meu filho está lá embaixo — ela diz, antes que alguém pergunte. — Tonico. Dez anos. Viu o fiel da balança, o Januário Debulha, trocar a pedra de aferir na noite antes da pesagem. Contou na eira, alto, na frente de todo mundo. Agora o capitão quer que ele assine que mentiu. Ele não sabe escrever. Vão ensinar.',
        'Pelas seteiras se vê a sala dos livros: estantes de livros de capa de couro, um para cada aldeia do Campo da Balança, com a dívida de cada família escrita até a terceira geração. Numa mesa ao lado, o capitão dos coletores toma sopa de carne. O cheiro sai pela janela, e a mulher fecha os olhos para não sentir.'
      ],
      fx: [{ flag: 'l_c_coletoria' }],
      op: [
        { t: 'Bater na porta e pedir para falar com o capitão', ir: 'capitao' },
        { t: 'Sentar ao lado da mãe e ouvir o que ela sabe da pedra', ir: 'mae' },
        { t: 'Esperar a noite e entrar na sala dos livros pela estrebaria', teste: { per: 'furtividade', cd: 14 }, ok: 'livros', falha: 'preso' },
        { t: 'Ir embora: dívida de aldeia não é assunto de forasteiro', fim: true }
      ]
    },
    mae: {
      txt: [
        'Cotinha Pardo fala baixo, olhando a estrada. A pedra antiga de aferir, a que pesava o certo, está na casa do fiel, debaixo da lareira: o menino viu ele enterrar. A nova é mais pesada que a velha uns quatro dedos. — Quatro dedos de pedra, a cada saca, a cada pesagem, há três anos. Sabe quanta gente subiu no prato largo por quatro dedos de pedra?',
        'Ela desembrulha o pano. É um pão de pedrinha, duro, de joio e palha. — É para o Tonico. Eles não deixam entrar. Se vocês conseguirem entrar, levem.'
      ],
      fx: [{ flag: 'l_coletoria_pedra' }],
      op: [
        { t: 'Bater na porta e falar com o capitão, já sabendo da pedra', ir: 'capitao' },
        { t: 'Esperar a noite e entrar pela estrebaria', teste: { per: 'furtividade', cd: 13 }, ok: 'livros', falha: 'preso' },
        { t: 'Prometer a Cotinha que alguém ainda vai desenterrar aquela pedra', fx: [{ flag: 'l_coletoria_promessa' }], fim: true }
      ]
    },
    capitao: {
      txt: [
        'O capitão Wolfram Kessel recebe {voces} sem levantar da sopa. É um homem de Durnhal de bigode aparado, a marca do Juramento aparecendo na gola aberta. Ele escuta tudo e responde com a paciência de quem explica uma conta a uma criança.',
        '— Ou o menino mentiu ou o fiel roubou. Se o fiel roubou, quem roubou foi a balança do Rei, e o Rei não rouba. Então o menino mentiu. Não é crueldade. É lógica. — Ele molha o pão na sopa. — Se ele assinar, vai para casa amanhã. Se não assinar, a mentira dele vira dívida da família, e a família vai para o prato.'
      ],
      extra: [{ se: { flag: 'l_coletoria_pedra' }, txt: 'Vocês sabem onde a pedra velha está. O capitão não sabe que vocês sabem.' }],
      op: [
        { t: 'Garantir ao capitão que o menino vai se desdizer diante da eira, de boca', teste: { per: 'enganacao', cd: 14 }, ok: 'solto', falha: 'preso' },
        { t: 'Pagar a multa de mentira de criança (10 po)', se: { ouro: 10 }, mostrar: 'A multa é de 10 po', fx: [{ ouro: -10 }], ir: 'solto' },
        { t: 'Exigir, pela lei do Rei, que a pedra de aferir seja conferida diante de todos', teste: { per: 'persuasao', cd: 16 }, ok: 'solto', falha: 'preso', okFx: [{ flag: 'l_coletoria_conferida' }, { rep: 'povo', v: 2 }, { xp: 100 }] },
        { t: 'Sair sem o menino', ir: 'preso' }
      ]
    },
    livros: {
      txt: [
        'A estrebaria dá num corredor, o corredor dá na sala dos livros. À luz de uma vela de sebo, os livros de dívida do Campo da Balança parecem lápides deitadas. O de Palhal está aberto na mesa: três gerações de nomes, e ao lado de cada nome um número, e ao lado de alguns números a palavra "prato".',
        'Na parede, pendurada num gancho, a chave das celas do porão. Lá de baixo vem um choro miúdo, de menino que já cansou de chorar alto.'
      ],
      op: [
        { t: 'Queimar o livro de Palhal na chama da vela, como se queima a lista da quinta-feira', fx: [{ flag: 'l_coletoria_livro' }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }], ir: 'noite' },
        { t: 'Pegar a chave e levar Tonico até a mãe', fx: [{ flag: 'l_coletoria_tonico' }, { rep: 'povo', v: 1 }], ir: 'noite' },
        { t: 'Fazer as duas coisas antes que a ronda passe', teste: { per: 'furtividade', cd: 16 }, ok: 'noite', falha: 'preso', okFx: [{ flag: 'l_coletoria_livro' }, { flag: 'l_coletoria_tonico' }, { rep: 'povo', v: 2 }, { rep: 'ferro', v: -1 }] }
      ]
    },
    noite: {
      txt: [
        'Antes do amanhecer {voces} já {estao} longe da Coletoria, e o sino da porta começa a tocar atrás, comprido, chamando os coletores para o pátio.'
      ],
      extra: [
        { se: { flag: 'l_coletoria_livro' }, txt: 'O livro de Palhal virou um punhado de cinza que o vento leva pela estrada. Os coletores vão ter de refazer a conta de cabeça, e de cabeça a conta de Ferro costuma sair maior. Mas, por um inverno, Palhal não deve nada a ninguém, e sabe disso.' },
        { se: { flag: 'l_coletoria_tonico' }, txt: 'Tonico corre para a mãe sem dizer uma palavra. Cotinha não chora: enfia o pão de pedrinha na mão dele e os dois somem no restolho, na direção contrária à da eira. Vão ter de viver longe da comarca agora. Estão vivos.' }
      ],
      fx: [{ xp: 120 }],
      op: [
        { t: 'Correr sem olhar para trás', fim: true },
        { t: 'Parar no alto do morro e ouvir o sino', fim: true }
      ]
    },
    solto: {
      txt: [
        'Tonico sai pela porta da Coletoria piscando para a luz, magro, de joelhos ralados. Não olha para o capitão. Corre para a mãe, e ela o aperta tanto que o menino tem de bater no ombro dela para respirar.',
        '— A conta fechou — diz o capitão, da janela, e volta para a sopa.'
      ],
      extra: [{ se: { flag: 'l_coletoria_conferida' }, txt: 'E, contra a vontade, ele acrescenta: na próxima pesagem a pedra de aferir vai ser conferida na frente de todos, porque a lei do Rei manda, e ele não pode dizer que não manda. Na eira, o fiel da balança vai ter uma noite comprida.' }],
      fx: [{ flag: 'l_coletoria_tonico' }, { rep: 'povo', v: 1 }, { xp: 120 }],
      op: [
        { t: 'Acompanhar mãe e filho até a estrada de casa', fim: true },
        { t: 'Dar a eles a ração do dia', se: { item: 'racao' }, mostrar: 'Ninguém do grupo tem ração', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora antes que o capitão mude de lógica', fim: true }
      ]
    },
    preso: {
      txt: [
        'Não deu certo. O sino da porta toca, os coletores enchem o pátio, e {voces} sai{m} pela estrada com a sensação de ter piorado tudo. O capitão manda dizer, por um soldado, que a retratação do menino vai ser amanhã, na eira, e que os forasteiros estão convidados a assistir.',
        'Cotinha continua sentada na escada, com o pão de pedrinha no colo. Não olha para vocês. Olha para a porta.'
      ],
      fx: [{ flag: 'l_coletoria_falhou' }],
      op: [
        { t: 'Sentar ao lado dela, em silêncio, até escurecer', fim: true },
        { t: 'Jurar de barriga vazia que isso não fica assim', fim: true },
        { t: 'Ir embora', fim: true }
      ]
    }
  }
});
C.chegada('m2_coletoria', { cena: 'l_coletoria', uma: 1 });
C.rumor({ reg: 'terra_magra', txt: 'Na Coletoria do Rei, perto da Estalagem do Meio-Caminho, guardam um livro de dívida para cada aldeia do Campo da Balança. Dizem que estão com um menino preso no porão porque ele viu o que não devia na eira.', descobre: 'm2_coletoria' });

/* ---------- Ermida do Pão que Sobra (Sombra do Celeiro) ---------- */
C.pnj('l_ermida_onofre', { n: 'Eremita Onofre Migalha', desc: 'O velho que dá pão pela portinhola da Ermida do Pão que Sobra. Não sai da ermida há onze anos e não come o pão que faz.' });

C.cena('l_ermida_pao', {
  t: 'O Pão que Sobra',
  nos: {
    ini: {
      txt: [
        'A Ermida do Pão que Sobra é uma casinha de barro na beira do Cinzal, com uma portinhola na parede e uma fila na frente que começou antes do sol. São cem pessoas, talvez mais: respigadores de saquinho no pescoço, catadores queimados de mãos enfaixadas, dois Vazios de Sahrim que não sabem por que estão ali, um soldado sem companhia.',
        'A portinhola abre. Um braço fino, de pele de papel, entrega um pão redondo e escuro. Depois outro. Depois outro. Um para cada um, sem pressa e sem falta, e quando a fila acaba ainda sobra um para quem chegar atrasado. O povo diz que é a Santa Respiga que manda a farinha.',
        'O pão tem gosto de cinza e de uma coisa doce que não se reconhece. É pesado, e fica no estômago o dia inteiro. Nos fundos da ermida, a terra tem marcas de roda de carroça e um pó branco e fino no batente.'
      ],
      fx: [{ flag: 'l_c_ermida_pao' }],
      op: [
        { t: 'Entrar na fila e comer o pão como todo mundo', fx: [{ cura: '1d8', em: 'todos' }], ir: 'comeu' },
        { t: 'Bater na portinhola e pedir para falar com o eremita', ir: 'eremita' },
        { t: 'Rodear a ermida e olhar os fundos quando escurecer', teste: { per: 'investigacao', cd: 13 }, ok: 'fundos', falha: 'eremita' },
        { t: 'Seguir viagem', fim: true }
      ]
    },
    comeu: {
      txt: [
        'O pão enche como pouca comida enche na Terra Magra. Uma velha da fila, vendo {voces} comer, sorri com a boca sem dentes. — Pão de santo. Onze anos e nunca faltou. Os coletores já vieram três vezes procurar o grão escondido e não acharam nada, porque não tem grão nenhum.',
        'Ela engole o último pedaço e completa, como quem diz uma coisa sem importância: — Quem morre na fila, o eremita manda buscar à noite. Diz que dá enterro. Nunca ninguém viu a cova.'
      ],
      op: [
        { t: 'Rodear a ermida e olhar os fundos à noite', teste: { per: 'investigacao', cd: 12 }, ok: 'fundos', falha: 'eremita' },
        { t: 'Bater na portinhola', ir: 'eremita' },
        { t: 'Agradecer o pão e seguir viagem', fim: true }
      ]
    },
    fundos: {
      txt: [
        'Nos fundos, debaixo de uma lona, há sacos de farinha empilhados, e cada saco tem carimbado a carvão um dente molar: a marca do Moinho dos Ossos. A farinha é branca demais e fina demais, e não cheira a trigo.',
        'Num canto, uma esteira. O eremita dorme nela, magro como um cabo de vassoura, com as costelas aparecendo pela roupa. Ao lado da esteira não há prato, nem caneca, nem casca de pão. Ele não come o que faz.'
      ],
      fx: [{ flag: 'l_ermida_segredo' }],
      op: [
        { t: 'Acordar o eremita com um dos sacos na mão', ir: 'eremita' },
        { t: 'Voltar para a frente e contar à fila o que tem nos sacos', ir: 'contou' },
        { t: 'Guardar o segredo e ir embora antes que ele acorde', fim: true }
      ]
    },
    eremita: {
      txt: [
        'A voz do eremita sai pela portinhola, rouca, sem raiva. Ele sabe por que {voces} {estao} ali. — A farinha vem do Moinho dos Ossos. O moleiro me cobra em gente: os que morrem na minha fila vão para ele, e ele me manda farinha para cem. É a conta. A conta não tem dó, mas também não tem raiva.',
        '— Morto moído não levanta. Vivo com pão não morre. — O braço fino aparece na portinhola, com um pão. — Qual das duas coisas vocês querem que eu pare de fazer?'
      ],
      op: [
        { t: 'Dizer a ele que continue: é pão, e o povo está vivo', fx: [{ flag: 'l_ermida_continua' }, { xp: 80 }], fim: true },
        { t: 'Contar à fila de onde vem a farinha', ir: 'contou' },
        { t: 'Pagar farinha de trigo de verdade para uma semana (15 po)', se: { ouro: 15 }, mostrar: 'Uma semana de farinha honesta custa 15 po', fx: [{ ouro: -15 }], ir: 'semana' },
        { t: 'Pôr fogo nos sacos de farinha de osso', ir: 'queimou' }
      ]
    },
    contou: {
      txt: [
        'A fila escuta. Metade joga o pão no chão. Um rapaz vomita na beira da estrada e chora vomitando. Um catador queimado ri, um riso curto, e continua mastigando. Uma velha guarda o pão no saquinho do pescoço e diz o provérbio que toda criança da Terra Magra aprende antes de andar: — Carne é carne.',
        'No dia seguinte a fila é a metade. No outro, três quartos. No fim da semana, está inteira outra vez, e ninguém olha para vocês quando passam.'
      ],
      fx: [{ flag: 'l_ermida_contou' }, { rep: 'povo', v: -1 }, { xp: 80 }],
      op: [
        { t: 'Aceitar que a verdade não enche barriga', fim: true },
        { t: 'Cuspir no batente da ermida e ir embora', fim: true }
      ]
    },
    semana: {
      txt: [
        'Durante sete dias o pão da portinhola é pão de trigo, de trigo do Cinzal comprado a peso de pingo dos catadores. A fila não percebe a diferença, ou percebe e não diz. O eremita percebe: na última noite, pela portinhola, {voces} o ouve{m} chorar baixinho em cima da massa.',
        'No oitavo dia a farinha volta a ser a do moinho. Mas, por uma semana, nenhum morto da fila foi para lá.'
      ],
      fx: [{ flag: 'l_ermida_semana' }, { rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Partir sem se despedir', fim: true },
        { t: 'Bater três vezes na portinhola, como quem agradece', fim: true }
      ]
    },
    queimou: {
      txt: [
        'Os sacos queimam mal, com uma fumaça branca e um cheiro que ninguém esquece. O eremita não sai. Fica atrás da portinhola, ouvindo o fogo, e quando o fogo acaba diz só uma coisa: — Amanhã alguém morre na fila. E vai para o moinho do mesmo jeito.',
        'Na manhã seguinte a fila espera até o meio-dia. A portinhola não abre. Uma mulher bate até machucar a mão.'
      ],
      fx: [{ flag: 'l_ermida_queimou' }, { rep: 'povo', v: -1 }],
      op: [
        { t: 'Ficar com a fila e esperar com ela', fim: true },
        { t: 'Ir embora antes que alguém pergunte quem queimou a farinha', fim: true }
      ]
    }
  }
});
C.chegada('m2_ermida_pao', { cena: 'l_ermida_pao', uma: 1 });
C.rumor({ reg: ['terra_magra', 'cinzal'], txt: 'Na beira do Cinzal, perto do Posto da Brasa, um eremita dá pão a quem chegar, todo dia, há onze anos, e nunca falta. Ninguém pergunta de onde vem a farinha.', descobre: 'm2_ermida_pao' });

/* ---------- Granja Murada (Searas Pretas) ---------- */
C.pnj('l_granja_inacio', { n: 'Padre Inácio Joio', desc: 'Cura da Seara Negra. Benze o trigo preto e decide quem colhe. Vende à noite o pão dos avós para a Granja Murada.' });
C.pnj('l_granja_lothar', { n: 'Feitor Lothar Weiss', desc: 'Feitor da Granja Murada, homem de Durnhal que paga em prata o pão preto que o intendente de Ferrumgard gosta de comer.' });

C.cena('l_granja_murada', {
  t: 'O Jogo dos Restos',
  nos: {
    ini: {
      txt: [
        'A Granja Murada se vê de longe pela chaminé, que fumega o ano inteiro, e se sente de mais longe ainda pelo cheiro de porco assado que passa por cima do muro. O muro é alto como três homens, com torres de vigia nos cantos e guardas de besta nas torres.',
        'Ao entardecer junta-se gente embaixo do muro: searistas sonolentos de pão preto, respigadores, um catador queimado, mães. Lá em cima, os guardas riem, e um deles grita as apostas. Depois jogam por cima do muro os restos da cozinha: ossos com carne, cascas, um pão branco inteiro. A multidão se move como água. Dois homens chegam juntos ao pão. Os punhos começam.',
        '— Dois no magro! — gritam da torre. — Três no de chapéu!',
        'No postigo lateral, longe da briga, um padre de batina preta com farinha na barra entrega sacos ao feitor da granja. É o cura da Seara Negra, Inácio Joio, que jura aos searistas que prefere queimar o trigo preto a entregá-lo ao Celeiro.'
      ],
      fx: [{ flag: 'l_c_granja_murada' }],
      op: [
        { t: 'Separar os dois homens antes que um mate o outro', teste: { per: 'atletismo', cd: 13 }, ok: 'separou', falha: 'separou', okFx: [{ rep: 'povo', v: 1 }], falhaFx: [{ dano: '1d6', t: 'cont', em: 'ator' }] },
        { t: 'Apostar com os guardas no homem de chapéu (5 po)', se: { ouro: 5 }, mostrar: 'A aposta mínima é de 5 po', fx: [{ ouro: -5 }], ir: 'aposta' },
        { t: 'Seguir o cura até o postigo, pela sombra do muro', teste: { per: 'furtividade', cd: 13 }, ok: 'cura', falha: 'cura', falhaFx: [{ flag: 'l_granja_visto' }] },
        { t: 'Ir embora antes que os guardas comecem a atirar', fim: true }
      ]
    },
    separou: {
      txt: [
        '{ator} enfia o corpo entre os dois e leva no ombro um soco que era para outra cara. O pão branco se parte ao meio na confusão, e cada um sai com uma metade, ofegando, os dois sem entender direito o que aconteceu.',
        'Da torre vem uma vaia e um virote de besta que se crava no chão a um palmo das botas de {ator}. — Estraga-festa! — Por hoje não jogam mais nada. Metade da multidão agradece em voz baixa. A outra metade xinga, porque era a única comida da semana.'
      ],
      op: [
        { t: 'Seguir o cura até o postigo, antes que ele vá embora', teste: { per: 'furtividade', cd: 13 }, ok: 'cura', falha: 'cura', falhaFx: [{ flag: 'l_granja_visto' }] },
        { t: 'Dividir a ração do grupo com quem ficou sem nada', se: { item: 'racao' }, mostrar: 'Ninguém do grupo tem ração', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora antes do segundo virote', fim: true }
      ]
    },
    aposta: {
      txt: [
        'O homem de chapéu ganha. Ganha arrancando com os dentes um pedaço da orelha do outro, que rola na terra segurando a cabeça, com o sangue escorrendo pelos dedos. O pão branco vai embora debaixo do braço do vencedor, e os guardas pagam as apostas jogando moedas lá de cima, rindo.',
        'Dez peças caem perto de {ator}. A multidão olha para vocês do jeito que olha para os guardas.'
      ],
      fx: [{ ouro: 10 }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Seguir o cura até o postigo', teste: { per: 'furtividade', cd: 13 }, ok: 'cura', falha: 'cura', falhaFx: [{ flag: 'l_granja_visto' }] },
        { t: 'Jogar as moedas de volta para a multidão', fx: [{ ouro: -10 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora com o ganho', fim: true }
      ]
    },
    cura: {
      txt: [
        'No postigo, o feitor da granja, um homem de Durnhal de avental limpo, conta prata na mão do cura. Os sacos são de pão preto, o pão dos avós, assado com o trigo da vala da fome. — O intendente gostou tanto que quer o dobro — diz o feitor. — E quer a seara inteira na próxima coleta. Melhor o senhor vender agora, enquanto ainda é seu.',
        'O cura guarda a prata com a mão tremendo. Quando se vira, dá de cara com vocês.'
      ],
      extra: [{ se: { flag: 'l_granja_visto' }, txt: 'Ele já os tinha visto vindo pela sombra do muro, e não fugiu. Talvez quisesse ser pego.' }],
      op: [
        { t: 'Exigir que ele dê os sacos à multidão do muro', teste: { per: 'intimidacao', cd: 14 }, ok: 'dividiu', falha: 'guardas' },
        { t: 'Contar aos searistas que o cura vende o pão dos avós', fx: [{ flag: 'l_granja_cura_exposto' }, { rep: 'povo', v: 1 }, { xp: 80 }], fim: true },
        { t: 'Aceitar a prata que ele oferece para esquecer (10 po)', fx: [{ ouro: 10 }, { trevas: 1, em: 'lider' }, { flag: 'l_granja_cura_pago' }], fim: true },
        { t: 'Deixar o cura com a consciência dele', fx: [{ flag: 'l_granja_cura_visto' }], fim: true }
      ]
    },
    dividiu: {
      txt: [
        'O cura entrega os sacos sem discutir, como quem entrega uma confissão. A multidão do muro recebe o pão preto em silêncio, um pedaço por cabeça, e naquela noite dorme ali mesmo, no chão, encostada no muro da granja, falando dormindo com a voz de gente que já morreu. Os searistas chamam isso de visita.',
        '— Eu não sei de que lado ficar — o cura diz a {lider}, antes de ir. — Pelo menos hoje fiquei de um.'
      ],
      fx: [{ flag: 'l_granja_dividiu' }, { rep: 'povo', v: 2 }, { xp: 120 }],
      op: [
        { t: 'Dormir com a multidão, encostado no muro', fx: [{ descanso: 'curto' }], fim: true },
        { t: 'Ir embora enquanto todos dormem', fim: true }
      ]
    },
    guardas: {
      txt: [
        'O cura grita. O postigo se abre, e quatro guardas da granja saem com porretes e facas de cozinha, de barriga cheia e sem pressa nenhuma. O feitor recua para dentro e tranca a porta, levando a prata e os sacos.'
      ],
      op: [
        { t: 'Enfrentar os guardas e tomar os sacos', luta: { inim: [['bandido', 4]], ok: 'dividiu', titulo: 'Os guardas da Granja Murada' } },
        { t: 'Correr para o escuro do restolho', fx: [{ dano: '1d8', t: 'perf', em: 'aleatorio' }], fim: true }
      ]
    }
  }
});
C.chegada('m2_granja_murada', { cena: 'l_granja_murada', uma: 1 });
C.rumor({ reg: ['terra_magra', 'sahrim'], txt: 'Entre o Celeiro do Rei e a Cidade dos Mil Espelhos há uma granja de muro alto, com porco no espeto o ano inteiro. Ao entardecer os guardas jogam os restos por cima do muro e apostam na briga.', descobre: 'm2_granja_murada' });

/* ---------- Cemitério de Palha (Sombra do Celeiro) ---------- */
C.pnj('l_palha_geralda', { n: 'Geralda Poeira', desc: 'Velha de Grãoseco que morreu de fome no fim do inverno. A família a enterra de pé, enrolada em palha, com um grão na boca.' });

C.cena('l_cemiterio_palha', {
  t: 'A Mortalha de Palha',
  nos: {
    ini: {
      txt: [
        'Os mortos da fome não têm madeira para caixão. São enterrados de pé, enrolados em palha, para caber mais, e o campo ao lado de Grãoseco parece uma plantação de feixes que ninguém colheu. Quando venta, a palha assobia.',
        'Hoje a família Poeira enterra a avó. As vizinhas trançam a palha em volta do corpo magro de Geralda enquanto a filha mais velha põe um grão de trigo na boca dela, para a morta ter o que mastigar e não vir buscar. Ninguém chora. Na Terra Magra, chorar gasta.',
        'Então chega uma carroça do Celeiro, com três carroceiros de forcado. — Ordem da meirinha — diz o mais velho, sem olhar para a cova. — Os ratos comeram o feno do Rei. Este ano a palha é dos cavalos. — E começam a arrancar a palha dos feixes mais antigos.',
        'Debaixo da palha dos mortos do inverno passado aparecem rostos de boca aberta e mãos estendidas, como mendigos numa porta. Uma das mãos se mexe.'
      ],
      fx: [{ flag: 'l_c_cemiterio_palha' }],
      op: [
        { t: 'Mandar os carroceiros largarem a palha dos mortos', teste: { per: 'intimidacao', cd: 13 }, ok: 'largaram', falha: 'mortos' },
        { t: 'Pagar a palha ao carroceiro-chefe, a preço de feno (8 po)', se: { ouro: 8 }, mostrar: 'O carroceiro quer 8 po pela palha do campo', fx: [{ ouro: -8 }], ir: 'largaram' },
        { t: 'Acender a faixa de palha seca entre o cemitério e a aldeia, como manda o costume', ir: 'faixa' },
        { t: 'Ajudar os carroceiros: é só palha, e os cavalos do Rei comem', fx: [{ trevas: 1, em: 'ator' }], ir: 'mortos' }
      ]
    },
    largaram: {
      txt: [
        'Os carroceiros largam os forcados resmungando e cobrem de volta, de qualquer jeito, os rostos que descobriram. O mais velho promete contar tudo à meirinha, e cospe na palha antes de subir na carroça. As mãos estendidas ficam quietas outra vez, uma por uma.',
        'A família termina de enterrar Geralda. A vizinha mais velha passa a mão na palha trançada, alisando. — É a única mortalha que a gente tem — ela diz. — E até a mortalha eles querem.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Ajudar a refazer os feixes arrancados', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Pôr um grão de trigo na boca de cada morto descoberto', fx: [{ flag: 'l_palha_graos' }, { trevas: -1, em: 'ator' }], fim: true },
        { t: 'Ir embora antes que a meirinha mande outra carroça', fim: true }
      ]
    },
    mortos: {
      txt: [
        'Os mortos do inverno saem da palha devagar, magros como varas, de boca aberta. Não vêm atrás de ninguém em especial: vêm atrás do que se come, e o que se come está ali, nos sacos da carroça e na carne dos carroceiros. Um dos homens tenta correr, tropeça no forcado e some debaixo de três deles.',
        'Atrás do campo, do chão onde a terra está fofa, sobem também os vermes da fome, brancos e grossos como braços.'
      ],
      op: [
        { t: 'Enfrentar os mortos da fome', luta: { inim: [['inquieto', 3], ['larva_fome', 2]], ok: 'depois', fuga: 'faixa', titulo: 'Os mortos da palha' } },
        { t: 'Acender a faixa de palha e recuar para trás do fogo', ir: 'faixa' }
      ]
    },
    faixa: {
      txt: [
        'A faixa de palha seca pega fogo de uma vez, entre o campo e as primeiras casas, e o cheiro de trigo queimado sobe grosso. Os mortos param na beira do fogo de mãos estendidas, como se pedissem esmola às chamas, e depois voltam, um por um, para os buracos de onde saíram.',
        'Mas o fogo leva também a palha boa. Não sobra palha para Geralda. Ela é enterrada nua de mortalha, de pé, com o grão na boca, e a filha a cobre de terra com as próprias mãos, depressa, para ninguém ver.'
      ],
      fx: [{ flag: 'l_palha_faixa' }, { xp: 80 }],
      op: [
        { t: 'Ajudar a filha a cobrir a cova', fim: true },
        { t: 'Ficar vigiando o fogo até apagar', fim: true }
      ]
    },
    depois: {
      txt: [
        'Os mortos da palha não levantam mais. Os carroceiros que sobraram foram embora a galope, com metade da carga, e deixaram um deles no campo, que a família Poeira enterra junto com a avó, enrolado na palha que ele veio buscar. Ninguém acha graça nisso, e ninguém acha errado.',
        'A filha mais velha agradece com um aceno de foice, a lâmina virada para trás. — Força — ela diz, e é tudo.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 120 }],
      op: [
        { t: 'Responder "força" com a mão no peito', fim: true },
        { t: 'Ajudar a trançar a palha do carroceiro morto', fim: true }
      ]
    }
  }
});
C.chegada('m2_cemiterio_palha', { cena: 'l_cemiterio_palha', uma: 1 });
C.rumor({ reg: 'terra_magra', txt: 'Ao lado de Grãoseco os mortos da fome são enterrados de pé, enrolados em palha. Quando venta, o campo assobia. Dizem que este ano o Celeiro quer até a palha.', descobre: 'm2_cemiterio_palha' });

/* ---------- Celeiro Queimado (Sombra do Celeiro) · missão As Cinzas do Celeiro ---------- */
C.pnj('l_celeiro_tuta', { n: 'Tuta Mão-Seca', desc: 'Chefe dos Mãos-Secas, os mutilados do poste de Restolho que vivem nas ruínas do Celeiro Queimado. Tem uma mão só e um gancho na outra.' });
C.pnj('l_celeiro_ermelinda', { n: 'Ermelinda Trigal', desc: 'Meirinha do Celeiro do Rei. Magrense que subiu delatando a própria aldeia. Precisa de dez culpados até a lua.' });

C.missao('l_m_celeiro_queimado', {
  n: 'As Cinzas do Celeiro', tipo: 'secundaria', reg: 'terra_magra', nv: 4, grupo: 'qualquer',
  desc: 'A meirinha do Celeiro quer dez culpados pelos ratos. Nas ruínas do Celeiro Queimado, os Mãos-Secas sabem o que anda comendo o grão do Rei.',
  etapas: ['Descer ao porão do Celeiro Queimado com Tuta Mão-Seca e acabar com o que come o grão e os vivos.', 'Levar a prova ao Restolho e procurar a meirinha Ermelinda Trigal.', 'Decidir, diante da meirinha, o que dizer dos Mãos-Secas e dos dez nomes.']
});

C.cena('l_celeiro_queimado', {
  t: 'Os Mãos-Secas',
  nos: {
    ini: {
      txt: [
        'Do Celeiro Queimado sobraram as paredes de pedra, as vigas pretas e o cheiro de grão torrado que nem os anos levaram. Por dentro, nas paredes, a fuligem desenhou formas de gente de braços para cima: os coletores trancados ali na noite do fogo. No pátio há uma árvore seca com cordas podres nos galhos, onde o Império enforcou a aldeia inteira de Grão no Chão.',
        'Um assobio. De trás dos escombros saem homens e mulheres de cotos enrolados em pano, alguns com ganchos de ferro no lugar das mãos. São os donos das mãos pregadas no poste de Restolho. A chefe deles tem uma mão só e um gancho na outra, e se apresenta como Tuta Mão-Seca.',
        '— Vieram pelos dez nomes da meirinha? Aqui tem mais de dez. Escolham. — Ninguém ri. — Mas antes ouçam. Quem come o grão do Celeiro não somos nós, nem os ratos. Lá embaixo, no túnel velho das carroças, os coletores que queimaram aqui ainda andam. Vão até o Celeiro do Rei de noite e comem o que contam. Na lua passada comeram dois dos meus.',
        '— Se vocês descerem com a gente, a meirinha vai ter a prova de que não fomos nós. Ou vai ter as nossas cabeças. Para ela, tanto faz.'
      ],
      fx: [{ flag: 'l_c_celeiro_queimado' }],
      op: [
        { t: 'Aceitar descer ao porão com os Mãos-Secas', fx: [{ missao: 'l_m_celeiro_queimado', etapa: 0 }], ir: 'aceitou' },
        { t: 'Perguntar quanto a meirinha paga pela cabeça de Tuta', ir: 'cabeca' },
        { t: 'Ir embora: guerra de ratos não é guerra de vocês', fim: true }
      ]
    },
    cabeca: {
      txt: [
        'Tuta ri, um riso seco. — Trinta pingos e um nome limpo, diz o aviso pregado em Restolho. — Ela puxa o pano do pescoço e mostra a garganta. — Está aqui. O porteiro do Celeiro está ali na estrada, olhando, se quiserem receber hoje.',
        'Os Mãos-Secas erguem os ganchos, sem pressa. Não parecem com medo. Parecem cansados.'
      ],
      op: [
        { t: 'Dizer que foi só uma pergunta e aceitar descer com eles', fx: [{ missao: 'l_m_celeiro_queimado', etapa: 0 }], ir: 'aceitou' },
        { t: 'Atacar Tuta pela recompensa', luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'traiu', titulo: 'Os Mãos-Secas' } },
        { t: 'Ir embora sem cabeça nenhuma', fim: true }
      ]
    },
    traiu: {
      txt: [
        'Os mutilados lutam mal e morrem depressa. Tuta é a última, com o gancho enfiado na coxa de {ator}, xingando a meirinha e não vocês. O porteiro do Celeiro desce da estrada contando os corpos de dois em dois e paga ali mesmo, em moeda limpa, pela cabeça dela.',
        'Na lua seguinte, a meirinha entrega aos oficiais de Ferro dez nomes, e a cabeça de Tuta conta como um. Lá embaixo, no túnel, alguma coisa continua contando.'
      ],
      fx: [{ flag: 'l_celeiro_traiu' }, { ouro: 30 }, { trevas: 1, em: 'todos' }, { rep: 'povo', v: -2 }, { rep: 'ferro', v: 1 }],
      op: [
        { t: 'Guardar as moedas e não pensar nisso', fim: true },
        { t: 'Enterrar os Mãos-Secas debaixo da árvore seca', fim: true }
      ]
    },
    aceitou: {
      txt: [
        'Tuta conta o que sabe. O túnel velho corre debaixo dos campos até o chão do Celeiro do Rei, e por ele as carroças levavam o grão escondido dos oficiais, nos bons tempos de roubar. O que anda lá embaixo agora é o coletor-chefe da noite do fogo. Os Mãos-Secas o chamam de Contador, porque é a única coisa que ele faz.',
        '— Desçam quando quiserem. A gente vai junto, com as tochas. Mão para segurar tocha ainda temos.'
      ],
      op: [
        { t: 'Descer agora mesmo, antes que alguém mude de ideia', cena: 'l_celeiro_queimado_porao' },
        { t: 'Descer outro dia, com mais força', fim: true }
      ]
    }
  }
});

C.cena('l_celeiro_queimado_aceitar', {
  t: 'De Volta às Ruínas',
  nos: {
    ini: {
      txt: [
        'Tuta Mão-Seca está sentada nos escombros, afiando o gancho numa pedra. Não se levanta. — Voltaram. A meirinha ainda quer os dez nomes, e o Contador ainda conta. Mudaram de ideia?'
      ],
      op: [
        { t: 'Aceitar descer ao porão com os Mãos-Secas', fx: [{ missao: 'l_m_celeiro_queimado', etapa: 0 }], ir: 'pronto' },
        { t: 'Ir embora de novo', fim: true }
      ]
    },
    pronto: {
      txt: ['— Então é hoje ou outro dia. Escolham vocês. — Tuta acende uma tocha no fogo pequeno do pátio.'],
      op: [
        { t: 'Descer agora', cena: 'l_celeiro_queimado_porao' },
        { t: 'Descer outro dia', fim: true }
      ]
    }
  }
});

C.cena('l_celeiro_queimado_porao', {
  t: 'O Contador',
  nos: {
    ini: {
      txt: [
        'O túnel velho das carroças desce em rampa debaixo do pátio e segue para o norte, escorado em vigas que estalam. Tuta e três Mãos-Secas vão na frente com as tochas presas nos cotos por correias. O chão é um tapete de sacos roídos, ossos de rato e, mais adiante, ossos que não são de rato.',
        'E então se ouve. Lá na frente, no escuro, uma voz rouca, paciente, conta: — Um, dois. Um, dois. Um, dois.'
      ],
      op: [
        { t: 'Avançar com as tochas na frente', ir: 'contador' },
        { t: 'Mandar os Mãos-Secas ficarem para trás e avançar sozinhos', fx: [{ flag: 'l_celeiro_sozinhos' }, { rep: 'povo', v: 1 }], ir: 'contador' }
      ]
    },
    contador: {
      txt: [
        'O Contador está sentado no meio do túnel, em cima de uma pilha de sacos do Rei. A farda de coletor grudou na carne na noite do fogo e nunca mais soltou; o rosto é uma crosta preta, e na boca aberta brilham brasas, como num forno. Ele enfia as mãos queimadas num saco, tira um punhado de trigo, conta e come. — Um, dois.',
        'Atrás dele, encostados nas paredes, os outros coletores daquela noite, ou o que sobrou deles, mastigam devagar. Do chão sobem vermes brancos da grossura de um braço.',
        'O Contador ergue a cabeça. — Faltam dez — ele diz, com uma voz de quem não dorme há muitos anos. — A conta não fecha. Faltam dez.'
      ],
      op: [
        { t: 'Acabar com ele e com os que comem junto', luta: { inim: [['l_celeiro_queimado_coletor', 1], ['carnical', 2], ['larva_fome', 2]], ok: 'vencido', fuga: 'fugiu', titulo: 'O Contador' } },
        { t: 'Gritar para ele que a conta fechou, como se queima a lista na vela', teste: { per: 'religiao', cd: 15 }, ok: 'conta', falha: 'furia' },
        { t: 'Recuar pelo túnel', ir: 'fugiu' }
      ]
    },
    furia: {
      txt: ['O Contador não acredita. A boca dele abre mais, as brasas acendem, e ele levanta da pilha de sacos com um gancho de carregar saco em cada mão. — Faltam dez!'],
      op: [
        { t: 'Lutar', luta: { inim: [['l_celeiro_queimado_coletor', 1], ['carnical', 2], ['larva_fome', 2]], ok: 'vencido', fuga: 'fugiu', titulo: 'O Contador' } },
        { t: 'Recuar pelo túnel antes que ele chegue', ir: 'fugiu' }
      ]
    },
    conta: {
      txt: [
        'O Contador para com o punhado de trigo no meio do caminho para a boca. Fica muito tempo assim. Depois põe o trigo de volta no saco, devagar, grão por grão, e diz: — Fechou. — Deita em cima dos sacos, e as brasas da boca vão apagando uma a uma, até ele ser só uma forma de cinza com farda.',
        'Os outros coletores desabam junto, como palha que perdeu o vento. Tuta fica um tempo olhando, e depois arranca da farda do Contador a insígnia do Celeiro, ainda morna. — A prova. A meirinha vai ter de engolir.'
      ],
      fx: [{ flag: 'l_celeiro_prova' }, { flag: 'l_celeiro_conta' }, { xp: 180 }, { missao: 'l_m_celeiro_queimado', etapa: 1 }, { descobre: 'm2_restolho' }],
      op: [
        { t: 'Selar o túnel com pedras antes de sair, para ninguém usar', fx: [{ flag: 'l_celeiro_selado' }], fim: true },
        { t: 'Deixar o túnel aberto: ele dá no chão do Celeiro do Rei', fx: [{ flag: 'l_celeiro_tunel' }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }], fim: true }
      ]
    },
    vencido: {
      txt: [
        'O Contador cai em cima dos sacos e se desfaz em cinza quente, com a farda e tudo. Os outros não demoram. Quando acaba, o túnel fica quieto como uma cova, e as tochas dos Mãos-Secas tremem nos cotos.',
        'Adiante, o túnel termina num alçapão de madeira: o chão do Celeiro do Rei, com o cheiro do pão passando pelas frestas. Tuta arranca a insígnia da farda queimada. — A prova de que os ratos eram eles. E um túnel que dá no Celeiro do Rei. — Ela olha para vocês. — As duas coisas são perigosas. Escolham uma.'
      ],
      fx: [{ flag: 'l_celeiro_prova' }, { xp: 150 }, { missao: 'l_m_celeiro_queimado', etapa: 1 }, { descobre: 'm2_restolho' }],
      op: [
        { t: 'Selar o túnel com pedras, para ninguém usar', fx: [{ flag: 'l_celeiro_selado' }], fim: true },
        { t: 'Deixar o túnel aberto para os Mãos-Secas', fx: [{ flag: 'l_celeiro_tunel' }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }], fim: true }
      ]
    },
    fugiu: {
      txt: [
        '{Voces} recua{m} pelo túnel, e o Contador não segue. Só a voz segue, por muito tempo, contando. Um dos Mãos-Secas não volta. Tuta não diz nada sobre isso. Diz só que o Contador vai estar ali amanhã, e depois de amanhã, e enquanto houver grão para contar.'
      ],
      op: [
        { t: 'Prometer voltar com mais força', fim: true },
        { t: 'Sair das ruínas sem olhar para trás', fim: true }
      ]
    }
  }
});

C.cena('l_celeiro_queimado_meirinha', {
  t: 'Os Dez Nomes',
  nos: {
    ini: {
      txt: [
        'A meirinha Ermelinda Trigal está na praça de Restolho, debaixo do poste das mãos, com o porteiro ao lado e uma folha na mão. É uma mulher pequena, magra como todos ali, mas de botas novas. Ela escuta a história do túnel e do Contador sem interromper, e olha a insígnia queimada como quem olha uma moeda falsa.',
        '— Os ratos eram mortos. Muito bem. — Ela dobra a folha. — Os oficiais de Ferro não querem mortos. Querem dez nomes. Morto não sobe na forca, e forca vazia não mostra nada a ninguém.',
        '— Eu faço um trato. Me deem os nomes dos Mãos-Secas, que são ladrões de qualquer jeito, e Restolho fica em paz. Pago quarenta pingos, e vocês saem daqui como amigos do Celeiro. Ou eu levo dez de Restolho. A escolha é de vocês, e a conta é minha.'
      ],
      extra: [{ se: { flag: 'l_cruz_lista' }, txt: 'No bolso de {lider} está a folha tirada do gravador da Cruz do Coletor: dez nomes escritos com a letra da meirinha, com data de duas luas atrás, antes de os ratos começarem a comer mais.' }],
      fx: [{ missao: 'l_m_celeiro_queimado', etapa: 2 }],
      op: [
        { t: 'Entregar os Mãos-Secas à meirinha', fx: [{ ouro: 40 }, { xp: 300 }, { trevas: 1, em: 'todos' }, { rep: 'ferro', v: 1 }, { rep: 'povo', v: -2 }, { flag: 'l_celeiro_fim_entregou' }, { missao: 'l_m_celeiro_queimado', fim: 'concluida' }], ir: 'entregou' },
        { t: 'Convencer a meirinha a levar a prova aos oficiais: os ratos eram os mortos do celeiro', teste: { per: 'persuasao', cd: 15 }, ok: 'prova', falha: 'dez' },
        { t: 'Mostrar a ela a lista da Cruz do Coletor, escrita antes dos ratos', se: { flag: 'l_cruz_lista' }, ir: 'desmascarada' },
        { t: 'Recusar qualquer trato com a meirinha', ir: 'dez' }
      ]
    },
    entregou: {
      txt: [
        'Na semana seguinte os meirinhos descem às ruínas. Os Mãos-Secas não fogem: estavam esperando. Sobem na forca do Celeiro com placa de cúmplice no peito, dez exatos, Tuta por último, com o gancho ainda no braço porque ninguém conseguiu tirar.',
        'Restolho fica em paz. Ninguém em Restolho olha para vocês. Debaixo do poste das mãos, a tigela da Santa Respiga amanhece virada para baixo.'
      ],
      op: [
        { t: 'Contar as moedas longe dali', fim: true },
        { t: 'Ir embora da Terra Magra por um tempo', fim: true }
      ]
    },
    prova: {
      txt: [
        'A meirinha faz a conta em voz baixa. Uma prova na mão dos oficiais quer dizer túnel, mortos e um coletor-chefe que comeu o grão do Rei durante anos debaixo do nariz deles. Quer dizer que a culpa sobe, e não desce. Ermelinda Trigal sabe quando uma conta é perigosa.',
        '— Eu levo a insígnia — ela diz, por fim. — Nesta lua ninguém sobe na forca. Na próxima, a gente vê. — E vai embora sem se despedir, com o porteiro contando os passos dela.',
        'Restolho não tem moeda para dar. Dá o que tem: dois embrulhos de grão torrado, que só se podem comer depois de chegar, e a mão de cada um no peito.'
      ],
      fx: [{ item: 'racao', q: 2 }, { xp: 400 }, { rep: 'povo', v: 2 }, { flag: 'l_celeiro_fim_prova' }, { missao: 'l_m_celeiro_queimado', fim: 'concluida' }],
      op: [
        { t: 'Responder com a mão no peito: força', fim: true },
        { t: 'Avisar aos Mãos-Secas que, nesta lua, ninguém sobe', fim: true }
      ]
    },
    desmascarada: {
      txt: [
        'A meirinha lê a própria letra e empalidece. Os dez nomes da lista são de famílias que devem a ela, não ao Rei: escolhidos antes dos ratos, antes da conta, antes de qualquer crime. Se os oficiais de Ferro virem essa folha, quem sobe na forca é ela.',
        '— O que vocês querem? — ela pergunta, e pela primeira vez parece magrense de verdade: com medo e com fome. Vocês querem que ninguém suba. Ninguém sobe. Ela rasga a própria lista na frente da praça, e Restolho inteiro vê.',
        'A meirinha vai lembrar de vocês pelo resto da vida, e não com carinho.'
      ],
      fx: [{ xp: 450 }, { rep: 'povo', v: 3 }, { rep: 'ferro', v: -1 }, { flag: 'l_celeiro_fim_lista' }, { missao: 'l_m_celeiro_queimado', fim: 'concluida' }],
      op: [
        { t: 'Guardar a folha da cruz mesmo assim, por garantia', fim: true },
        { t: 'Entregar a folha a Restolho, para que a aldeia guarde', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    dez: {
      txt: [
        'A meirinha dá de ombros. — Então são dez de Restolho. — Ela desdobra a folha e lê os nomes em voz alta, devagar, e a cada nome uma casa da aldeia perde a cor. O porteiro conta: — Um, dois. Um, dois.',
        'A carroça leva os dez no fim da tarde. Na manhã seguinte há uma placa nova na Cruz do Coletor.'
      ],
      fx: [{ rep: 'povo', v: -1 }, { flag: 'l_celeiro_fim_dez' }, { missao: 'l_m_celeiro_queimado', fim: 'falhou' }],
      op: [
        { t: 'Ficar e ver a carroça partir', fim: true },
        { t: 'Ir embora com os dez nomes na cabeça', fim: true }
      ]
    }
  }
});
C.chegada('m2_celeiro_queimado', { cena: 'l_celeiro_queimado', uma: 1 });
C.acao('m2_celeiro_queimado', { t: 'Procurar Tuta Mão-Seca nos escombros', cena: 'l_celeiro_queimado_aceitar', se: [{ flag: 'l_c_celeiro_queimado' }, { semFlag: 'l_celeiro_traiu' }, { missao: 'l_m_celeiro_queimado', estado: 'nova' }], missao: 'l_m_celeiro_queimado', ico: 'fala' });
C.acao('m2_celeiro_queimado', { t: 'Descer ao túnel velho com os Mãos-Secas', cena: 'l_celeiro_queimado_porao', se: { missao: 'l_m_celeiro_queimado', etapa: 0 }, missao: 'l_m_celeiro_queimado', ico: 'porta' });
C.acao('m2_restolho', { t: 'Procurar a meirinha Ermelinda Trigal na praça', cena: 'l_celeiro_queimado_meirinha', se: { missao: 'l_m_celeiro_queimado', etapa: 1 }, missao: 'l_m_celeiro_queimado', ico: 'coroa' });
C.rumor({ reg: ['terra_magra', 'cinzal'], txt: 'Entre a Mesa Longa e o Posto da Brasa estão as ruínas de um celeiro do Rei que os lavradores queimaram com os coletores dentro. Dizem que os Mãos-Secas moram lá, e que alguma coisa mora embaixo deles.', descobre: 'm2_celeiro_queimado' });

/* ---------- Cruz do Coletor (Sombra do Celeiro) ---------- */
C.pnj('l_cruz_ulf', { n: 'Gravador Ulf Brenner', desc: 'Gravador do Império, de Durnhal. Grava nomes em ferro e pedra sem perguntar de quem são. "Pedra não discute. Eu também não."' });
C.pnj('l_cruz_nair', { n: 'Nair Espiga', desc: 'Menina de Restolho, a única da aldeia que sabe ler. Achou o nome do pai na Cruz do Coletor antes de ele morrer.' });

C.cena('l_cruz_coletor', {
  t: 'Os Nomes de Grão no Chão',
  nos: {
    ini: {
      txt: [
        'A Cruz do Coletor é de ferro batido, alta como dois homens, cravada na beira da estrada onde um coletor do Rei foi morto a foiçadas. A aldeia que havia ali, Grão no Chão, foi arrasada, e os nomes de todos os moradores foram gravados na cruz, de cima a baixo, para ninguém esquecer o preço. São duzentos e doze nomes. A ferrugem ainda não apagou nenhum.',
        'Hoje há um homem trabalhando nela. É um gravador do Império, de avental de couro, com martelo e talhadeira, gravando nomes novos na base da cruz, embaixo dos antigos. Já vai no quarto. — Ordem da meirinha — ele diz, sem parar. — Dez de Restolho e arredores. Sobem na forca do Celeiro na lua nova, pelos ratos. A cruz já fica pronta.',
        'Uma menina magra lê os nomes em voz baixa, movendo os lábios, e para no terceiro. É o do pai dela. Ao lado, um velho cospe na cruz, devagar, como quem cumpre uma obrigação.'
      ],
      fx: [{ flag: 'l_c_cruz_coletor' }],
      op: [
        { t: 'Pedir ao gravador que deixe as últimas linhas em branco por uns dias', teste: { per: 'persuasao', cd: 13 }, ok: 'branco', falha: 'gravou' },
        { t: 'Tirar a lista da bolsa do gravador enquanto ele martela', teste: { per: 'prestidigitacao', cd: 14 }, ok: 'lista', falha: 'gravou' },
        { t: 'Tirar o chapéu diante da cruz, como fazem os viajantes', ir: 'chapeu' },
        { t: 'Cuspir na cruz ao lado do velho, como fazem os magrenses', ir: 'cuspe' }
      ]
    },
    chapeu: {
      txt: [
        'O gravador acena com a cabeça, aprovando. O velho para de cuspir e olha para {voces} de cima a baixo. — Quem tira o chapéu para essa cruz tira para quem mandou fazer — ele diz. E volta a cuspir.'
      ],
      op: [
        { t: 'Pedir ao gravador que deixe as últimas linhas em branco', teste: { per: 'persuasao', cd: 13 }, ok: 'branco', falha: 'gravou' },
        { t: 'Pôr o chapéu de volta e seguir viagem', fim: true }
      ]
    },
    cuspe: {
      txt: [
        'O velho aprova com um resmungo e oferece um punhado de grão torrado. Conta, sem que ninguém peça, a história de Grão no Chão: o coletor morto, a ordem do Celeiro, dez de cada casa na forca e o resto na estrada, e o fogo nas casas para não sobrar lugar de voltar. — Eu tinha seis anos. Estava no poço. — Ele aponta um nome na cruz, embaixo de tudo. — Esse sou eu. Eles me contaram como morto. Nunca corrigi.',
        'O gravador finge que não ouve. A bolsa dele está aberta no chão, com uma folha dobrada saindo pela boca.'
      ],
      op: [
        { t: 'Tirar a folha da bolsa enquanto o velho distrai o gravador', teste: { per: 'prestidigitacao', cd: 12 }, ok: 'lista', falha: 'gravou' },
        { t: 'Agradecer o grão torrado e seguir viagem', fim: true }
      ]
    },
    branco: {
      txt: [
        'O gravador para o martelo. Pensa. — Ninguém me disse em que dia a cruz tinha de ficar pronta — admite, e guarda a talhadeira. — Volto daqui a três dias. Pedra não tem pressa.',
        'A menina sai correndo pela estrada antes que ele termine a frase, na direção de Restolho, com o nome do pai na boca. Três dias é tempo para uma família sumir no restolho, se ela tiver para onde ir.'
      ],
      fx: [{ flag: 'l_cruz_branco' }, { rep: 'povo', v: 1 }, { xp: 100 }],
      op: [
        { t: 'Agradecer ao gravador', fim: true },
        { t: 'Ir atrás da menina, para ajudar a família a partir', fim: true }
      ]
    },
    lista: {
      txt: [
        'A folha tem dez nomes, na letra caprichada da meirinha, e uma data no pé: duas luas atrás. Antes de os ratos começarem a comer mais grão. Antes de qualquer culpado. Os dez nomes já estavam escolhidos.',
        'O gravador não percebe nada. Continua gravando de memória o quinto nome, e erra uma letra, e não corrige.'
      ],
      fx: [{ flag: 'l_cruz_lista' }, { xp: 120 }],
      op: [
        { t: 'Guardar a folha: alguém em Restolho vai querer ver isso', fim: true },
        { t: 'Dar a folha à menina, para que as dez famílias sejam avisadas', fx: [{ rep: 'povo', v: 2 }, { flag: 'l_cruz_avisou' }], fim: true },
        { t: 'Queimar a folha ali mesmo', fx: [{ limpa: 'l_cruz_lista' }, { flag: 'l_cruz_queimou' }], fim: true }
      ]
    },
    gravou: {
      txt: [
        'O gravador não para. Os golpes da talhadeira soam pela estrada, um nome, outro nome, até o décimo. Depois ele limpa a cruz com um pano, guarda as ferramentas e vai embora assobiando. A menina não chora. Pede a {voces}, baixinho, que leiam os dez nomes em voz alta, porque ela quer decorar todos.'
      ],
      op: [
        { t: 'Ler os dez nomes em voz alta para ela', fx: [{ xp: 60 }], fim: true },
        { t: 'Ir embora antes do último nome', fim: true }
      ]
    }
  }
});
C.chegada('m2_cruz_coletor', { cena: 'l_cruz_coletor', uma: 1 });
C.rumor({ reg: 'terra_magra', txt: 'Na estrada entre Grãoseco e o Celeiro há uma cruz de ferro com os nomes de uma aldeia inteira. Os viajantes tiram o chapéu, os magrenses cospem. Estão gravando nomes novos nela.', descobre: 'm2_cruz_coletor' });
