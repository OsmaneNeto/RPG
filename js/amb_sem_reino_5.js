/* Crônicas de Vaelmor — AMBIENTES AUTORAIS das Terras sem Reino (5/5).
   O Limiar: a Cratera do Primeiro Corte, a Torre do Último Sino (só o que se vê de fora), o Ossário dos que
   Subiram, o Acampamento dos Esquecidos, o Campo dos Sinos Enterrados, as Pegadas de Ninguém, e as quatro
   entradas de Sem-Data, a cidade debaixo da cratera.
   Só AMB.registrar / AMB.registrarMuitos (docs/MUNDO.md §2). */
'use strict';

/* ======================================================================
   Cratera do Primeiro Corte
   ====================================================================== */
AMB.registrarMuitos({
  'lug:cratera': {
    txt: {
      desc: 'A cratera é uma ferida na terra, perfeitamente redonda, como se alguém tivesse apertado um copo enorme no chão do mundo e tirado. Nada cresce. A terra é lisa, morna, de um cinza sem nome, e a borda escorre nas noites de lua cheia uma seiva escura que não seca. Quanto mais para o centro, mais fina a terra parece, e menos se lembra do motivo de ter vindo.',
      clima: ['A seiva escura brilha nas bordas, e não reflete nada.', 'Um passo para o centro, e um nome de família escapa da cabeça por um instante.', 'O chão vibra baixinho, como um sino que ainda não tocou.', 'O vento sopra sempre para dentro, nunca para fora.'],
      sentidos: { cheiro: 'terra quente e um metal velho', som: 'um zumbido baixo que se sente nos dentes', luz: 'cinza desbotada, que tira a cor de tudo' },
      gente: 'Ninguém mora aqui. Passam peregrinos amarrados por corda, guias de borda que não chegam perto do centro e, às vezes, os de capuz e sineta, que não olham para ninguém.'
    },
    pontos: [
      { id: 'cr_seiva', t: 'Olhar a seiva escura da borda sem tocar', txt: 'É grossa como sangue velho e escura como tinta, e quando a luz bate nela não volta nada: não há reflexo, não há brilho, não há fundo. Os da Borda dizem que a mestra da tinta faz a sua tinta com isso, e que por isso o que se escreve com ela não sai nunca. Olhando de perto, a seiva parece se mexer na direção do centro, devagar, como tudo aqui.' },
      { id: 'cr_centro', t: 'Andar para o centro, contando os passos', teste: { sv: 'sab', cd: 15 }, desc: 'Os guias de borda dizem que quem anda para o centro contando os passos em voz alta esquece primeiro os números, depois os nomes, e por último o caminho de volta.', ok: { txt: 'Duzentos passos, e a conta continua firme. No duzentos e um, a terra muda: fica fina, morna demais, e por baixo dela alguma coisa enorme parece respirar. Vocês param ali, e voltam, contando para trás. Na borda, um guia que esperava escreve no braço de vocês o número a que chegaram. É o maior que ele já escreveu.', fx: [{ flag: 'amb_cr_passos' }, { xp: 100 }] }, falha: { txt: 'Lá pelo setenta, os números escorregam, e depois o nome de um companheiro, e depois o motivo. Quando vocês dão por si, estão sentados na terra morna, sorrindo, e um guia de borda está puxando a corda amarrada na cintura de alguém. Não lembram de terem sido amarrados.', fx: [{ dano: '2d6', t: 'psi' }] } },
      { id: 'cr_nome', t: 'Gritar o próprio nome para dentro da cratera', txt: 'A cratera não devolve eco. O nome sai e não volta, como pedra jogada num poço sem fundo. Por um instante, quem gritou sente um vazio pequeno no peito, do tamanho de uma palavra. Um guia de borda, de longe, balança a cabeça e escreve alguma coisa no próprio braço, como quem registra uma perda.' }
    ],
    v: 1
  },

  'lug:cratera/ceu': {
    n: 'O Céu sobre a Ferida', chamada: 'Olhar o céu sobre a cratera', estrato: 'ceu', variante: 'mitico',
    txt: {
      desc: 'O céu sobre a cratera é o mesmo céu de todo lugar, e não é: as estrelas aqui ficam mais juntas, como gente se apertando para ver um acidente, e no ponto exato sobre o centro não há estrela nenhuma. Às vezes, no crepúsculo, aquele pedaço de céu fica dourado demais, e quem está na borda ouve um canto de três vozes que diz a mesma palavra três vezes. Os da Borda tapam os ouvidos e olham para o chão até passar.',
      clima: ['O pedaço de céu sobre o centro escurece mais, como uma pupila que se abre.', 'Uma estrela atravessa o céu inteiro e desce, devagar demais, para dentro da cratera.', 'O dourado chega por um instante, e alguém da Borda começa a cantar junto sem querer.'],
      sentidos: { luz: 'estrelas apertadas e um buraco escuro no meio', som: 'às vezes, um canto bonito demais', cheiro: 'noite quente, metal' }
    },
    pontos: [
      { id: 'cc_tres', t: 'Ouvir o canto de três vozes até o fim', teste: { sv: 'sab', cd: 16 }, desc: 'Quando o céu sobre o centro fica dourado, um canto de três vozes desce, e os da Borda dizem que quem ouve até o fim nunca mais é o mesmo.', ok: { txt: 'O canto é a coisa mais bonita que vocês já ouviram, e é isso que dá medo. Três vozes, uma palavra, três vezes. A palavra não se guarda: escorrega da memória assim que termina, e deixa um gosto de mel e de ferro na boca. Vocês continuam inteiros. Mas, pelo resto da noite, a vontade de olhar para cima é tão grande que dói.', fx: [{ flag: 'amb_cc_canto' }, { xp: 80 }] }, falha: { txt: 'A segunda vez que a palavra é cantada, vocês já estão cantando junto, de olhos fechados, de rosto para cima, sorrindo. É um guia de borda que tapa a boca de vocês com a mão, com força, e só solta quando o dourado vai embora. Ele está chorando.', fx: [{ trevas: 1 }] } },
      { id: 'cc_chao', t: 'Olhar para o chão até o dourado passar, como fazem os da Borda', txt: 'A terra morna, cinza, sem nada. Os pés de vocês. As pegadas. E, sem querer, o olho encontra a mão, e na mão está escrito, a carvão, o nome de vocês, que alguém escreveu ali sem vocês perceberem. Quando o dourado passa, o guia de borda que escreveu dá um tapinha no ombro e vai embora, sem dizer nada.' }
    ],
    substitui: ['pontos'],
    luz: 'penumbra', perigo: 0, musica: 'ceu', v: 1
  },

  'lug:cratera/subsolo': {
    n: 'A Terra Fina', chamada: 'Descer onde a terra fica fina', estrato: 'subsolo', variante: 'gruta',
    txt: {
      desc: 'Perto do centro, a terra da cratera cede debaixo do pé como pão velho, e por baixo dela há uma camada oca, quente, onde dá para descer de gatinhas por galerias que ninguém cavou. As paredes são lisas como vidro escuro e mornas como pele. Lá embaixo, muito longe, alguma coisa brilha, e o calor sobe em ondas, no ritmo lento de uma respiração enorme.',
      clima: ['A parede de vidro escuro reflete um rosto que não é o de quem olha.', 'O calor sobe, para, e sobe de novo, devagar.', 'Uma pegada descalça, recente, desce na frente de vocês, e não há nenhuma voltando.'],
      sentidos: { cheiro: 'vidro quente e metal', som: 'uma respiração muito longe, que não é de vento', luz: 'um brilho fraco que vem de baixo' }
    },
    pontos: [
      { id: 'tf_parede', t: 'Olhar o rosto refletido na parede de vidro', teste: { sv: 'sab', cd: 15 }, desc: 'As paredes da terra fina refletem rostos que não são os de quem olha, e os da Borda dizem que são de quem desceu antes.', ok: { txt: 'O rosto é de uma mulher da Borda, de braço escrito do pulso ao ombro, que sorri e mexe os lábios devagar. Diz um nome. Não é o dela: é o de alguém que ela deixou segurando a outra ponta da corda, lá em cima, há muitos anos. Quando vocês saírem, se acharem alguém com esse nome no braço, vão saber o que dizer.', fx: [{ flag: 'amb_tf_recado' }, { xp: 60 }] }, falha: { txt: 'O rosto é o de vocês, mas mais velho, e mais calmo, e sem nada escrito no braço. Ele sorri, e a vontade de ficar para ficar calmo assim é tão grande que é preciso recuar de costas, sem olhar, até a galeria de cima.', fx: [{ dano: '2d6', t: 'psi' }] } },
      { id: 'tf_pegada', t: 'Seguir a pegada descalça que desce na frente', teste: { per: 'sobrevivencia', cd: 16 }, desc: 'Uma pegada recente, de pé descalço, desce pela galeria de vidro escuro, e nenhuma volta.', ok: { txt: 'As pegadas descem, viram, descem de novo, e terminam na beira de um poço de ar quente que puxa para baixo, devagar. Lá no fundo, de cabeça para baixo, há telhados, ruas, panelas no fogo. A dona das pegadas não está em lugar nenhum. O caminho, sim.', fx: [{ flag: 'amb_rev_cratera_abismo' }, { xp: 80 }] }, falha: { txt: 'A pegada some numa curva onde o vidro reflete dez galerias iguais. Vocês voltam pelo nome riscado na parede, e ele está mais apagado do que estava.', fx: [{ dano: '1d6', t: 'psi' }] } },
      { id: 'tf_marcar', t: 'Riscar o próprio nome na parede, para o caminho de volta', txt: 'O vidro escuro aceita o risco da faca com um chiado, como carne. O nome fica. Logo abaixo dele, outros nomes, centenas, de outras facas e outras línguas, todos riscados à altura dos olhos, todos com a mesma intenção: lembrar o caminho de volta. Muitos estão riscados duas vezes. Esses, dizem os da Borda, voltaram.' }
    ],
    encontros: [{ p: 2, g: [['aparicao', 1]] }, { p: 1, g: [['reflexo', 2]] }, { p: 1, g: [['srd_fantasma', 1]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 2, musica: 'subsolo', v: 1
  },

  'lug:cratera/subsolo/abismo': {
    n: 'Sem-Data: a Rua das Panelas', chamada: 'Descer pelo centro, onde a terra acaba', estrato: 'abismo', variante: 'cidade', sociedade: 'corda',
    acesso: { teste: { sv: 'sab', cd: 16 }, fechado: 'No fim da terra fina, a galeria se abre num poço de ar quente que puxa para baixo, devagar, como uma mão paciente. Quem desce sem firmeza esquece no meio do caminho que estava descendo. É preciso segurar o próprio nome com força.' },
    txt: {
      desc: 'Debaixo do centro da cratera, Sem-Data se abre de cabeça para baixo: ruas de pedra que nenhum povo sabe fazer penduradas no teto da caverna, casas com o chão para cima e as panelas no fogo, e ninguém dentro. Esta é a rua mais perto da terra fina, a primeira de quem desce pelo centro, e é a mais cheia de panelas: uma em cada casa, borbulhando para sempre. Lá longe, onde as ruas invertidas descem todas para o mesmo ponto, o ar treme de calor, e de lá vêm, de vez em quando, três notas iguais.',
      clima: ['Três notas iguais chegam de longe, do lado onde as ruas descem, e as panelas penduradas respondem com um zumbido.', 'Uma porta de casa, lá no teto, se abre sozinha, e lá dentro há uma mesa posta para ninguém.', 'Um fio de névoa avermelhada passa rente ao chão, devagar, sempre na direção do fundo.', 'Alguém de pálpebras pintadas cruza a rua sem olhar para os lados, a caminho do fundo, e sorri para as panelas.'],
      sentidos: { cheiro: 'pedra quente, comida que ninguém come e alguma coisa doce que não se reconhece', som: 'panelas borbulhando e, longe, três notas iguais', luz: 'o brilho do chão quente e, lá no fundo, um dourado que tremula' },
      gente: 'Quase ninguém. Um Guardião da Corda de vigia na esquina, que avisa quem desce; os que ficaram e esqueceram de comer; e, de passagem, gente de olhos pintados que não para.'
    },
    pontos: [
      { id: 'pq_lei', t: 'Perguntar a lei de Sem-Data ao Guardião da esquina', txt: 'Ele não diz o próprio nome, nem pergunta o de vocês. Aqui não se diz o próprio nome, explica, porque a cidade guarda quem diz. Guarda como? Ele aponta as casas penduradas no teto, todas com panela no fogo e ninguém dentro. "Eles disseram." Depois aponta o lado de onde vêm as três notas. "E não vão para lá. Quem vai para lá diz o nome de outra pessoa, que é pior."' },
      { id: 'pq_casas', t: 'Olhar dentro das casas invertidas', teste: { per: 'investigacao', cd: 15 }, desc: 'Cada casa da rua tem uma panela no fogo, uma mesa posta e alguma coisa deixada pelo dono antes de dizer o nome.', ok: { txt: 'Numa, um par de botas de Ferro alinhado sob a mesa, de cabeça para baixo. Noutra, um bordado de Sahrim pela metade, com a agulha ainda presa. Noutra, um cordão de nós da Borda, com o último nó por dar. Em todas, a panela ferve com a comida da terra de quem morou ali. É uma rua de gente de todos os reinos, que desceu, disse o próprio nome, e ficou.', fx: [{ xp: 80 }] }, falha: { txt: 'As casas se parecem tanto que depois de três vocês não sabem mais em qual entraram primeiro. Numa delas, por um instante, a mesa posta tem o número exato de pratos do grupo.', fx: [{ dano: '2d6', t: 'psi' }] } },
      { id: 'pq_fundo', t: 'Olhar de longe para onde as ruas descem', txt: 'O ar treme de calor no fim da rua, e lá embaixo, onde todas as ruas invertidas se encontram, há um clarão dourado e uma roda de gente que não se mexe, ouvindo. Daqui não se vê quem canta. Vê-se só que ninguém da roda olha para trás. O Guardião da esquina puxa a manga de vocês, duas vezes, sem dizer nada, e vocês entendem que é para parar de olhar.' },
      { id: 'pq_comer', t: 'Lembrar de comer alguém que esqueceu', teste: { per: 'medicina', cd: 15 }, desc: 'Sentado na soleira de uma casa invertida, um homem magro de braço escrito esqueceu de comer há tempo demais, e sorri para a panela sem tocar nela.', ok: { txt: 'Pão de cima, duro, partido em pedaços pequenos, e a mão dele guiada até a boca, uma vez, duas. Na terceira ele mastiga sozinho, e chora, e lê em voz alta o próprio braço, devagar, até achar o nome. Não diz o nome. Mas levanta, e o Guardião da esquina amarra uma corda na cintura dele e o leva de volta para cima.', fx: [{ tira: 'racao' }, { rep: 'povo', v: 1 }, { xp: 100 }] }, falha: { txt: 'Ele sorri, agradece, e não come. A panela da casa dele borbulha mais alto, como quem ri. O Guardião balança a cabeça: "Esse já disse o nome. Agora a cidade cuida dele."' } }
    ],
    encontros: [{ p: 2, g: [['sombra', 3]] }, { p: 1, g: [['aparicao', 1]] }, { p: 1, g: [['espectro', 2]] }, { p: 1, g: [['srd_fantasma', 1]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 2, musica: 'abismo', v: 1
  }
});

/* ======================================================================
   Torre do Último Sino (só o que se vê de fora)
   ====================================================================== */
AMB.registrarMuitos({
  'lug:torre_sino': {
    txt: {
      desc: 'A Torre do Último Sino sobe do centro da cratera até as nuvens, feita de ossos: fêmures encaixados como tijolos, costelas como vigas, crânios em fileiras onde deviam estar janelas. Os da Borda dizem que ela cresce um osso por noite. Na base, cercada de ossos miúdos e de cordas cortadas, o chão vibra baixinho, como um sino que ainda não tocou, e um irmão de capuz cinzento e sineta no cinto guarda a única porta.',
      clima: ['Uma corda cortada, presa a um osso da base, balança sem vento.', 'O porteiro toca de leve a sineta do cinto, e todos os guias de borda ao longe tapam os ouvidos.', 'Lá no alto, entre as nuvens, alguma coisa de bronze brilha uma vez.', 'Um osso novo, branco demais, está encaixado na base desde ontem.'],
      sentidos: { cheiro: 'osso seco, cal e bronze', som: 'o chão vibrando e, de vez em quando, uma sineta pequena', luz: 'cinza, com a torre cortando o céu em dois' },
      gente: 'O porteiro da torre, de capuz cinzento, e os peregrinos que ele escolhe; os que ele não escolhe sentam na base e esperam.'
    },
    pontos: [
      { id: 'ts_porteiro', t: 'Falar com o porteiro de capuz cinzento', teste: { per: 'intuicao', cd: 16 }, desc: 'Irmão Anselmo Cinzento guarda a porta da Torre e decide quem pode subir; dizem que ele agradece tocando a sineta, e que a Borda teme a sineta mais do que esquecer.', ok: { txt: 'Ele fala baixo e devagar, com a gentileza de quem já perdoou o mundo inteiro por existir. Pergunta por que vocês vieram, e quando vocês respondem, ele escuta com atenção verdadeira. Mas os dedos dele não saem de perto da sineta do cinto, nem por um instante, e vocês entendem que ele sabe exatamente o que aconteceria se a tocasse por inteiro.', fx: [{ xp: 60 }] }, falha: { txt: 'Ele sorri, inclina a cabeça e toca a sineta uma vez, de leve. É um som pequeno. Mesmo assim, por um instante, vocês esquecem onde estão, e quando lembram, estão de costas para a Torre, a vinte passos, sem saber como chegaram ali.', fx: [{ dano: '2d6', t: 'psi' }] } },
      { id: 'ts_cordas', t: 'Examinar as cordas cortadas da base', txt: 'São cordas de guia de borda, com os mesmos nós da cintura, cortadas a faca, limpas. Algumas têm ainda, no fim, um pedaço de pano de roupa. Os guias dizem que, desde que o porteiro mandou levar os peregrinos até o sopé, as cordas que voltam, voltam assim. Alguém amarrou todas juntas num osso da base, com cuidado, como quem faz um ramo de flores.' },
      { id: 'ts_osso', t: 'Encostar a mão num osso da Torre', txt: 'O osso é morno, e vibra, e a vibração sobe pelo braço até os dentes. Por um instante vem uma lembrança que não é de vocês: uma escada subindo, subindo, o cansaço, a vontade de chegar, e o topo que não vem nunca. Depois, nada. Quando a mão sai, o osso tem a marca dela, de leve, como num pão. Amanhã, dizem os da Borda, haverá outro em cima dele.' }
    ],
    v: 1
  },

  'lug:torre_sino/ceu': {
    n: 'Onde a Torre Some', chamada: 'Olhar para onde a Torre some nas nuvens', estrato: 'ceu', variante: 'mitico',
    txt: {
      desc: 'Do pé da Torre, olhando para cima, os ossos sobem em espiral até as nuvens baixas e entram nelas, e as nuvens ali giram devagar em volta da Torre, como água em volta de um ralo. Às vezes, quando o vento abre um buraco, aparece lá no alto, muito longe, uma boca de bronze enorme, sem badalo, virada para baixo, esperando. Ninguém da Borda olha para cima por muito tempo.',
      clima: ['As nuvens giram em volta da Torre, sempre para o mesmo lado.', 'Uma ave cinzenta sobe em espiral pela Torre e some nas nuvens.', 'O bronze lá no alto brilha uma vez, e o chão inteiro estremece.'],
      sentidos: { luz: 'cinza rodando, e um brilho de bronze', som: 'vento girando e um zumbido grave', cheiro: 'chuva que não cai' }
    },
    pontos: [
      { id: 'otn_sino', t: 'Esperar o vento abrir as nuvens', teste: { per: 'percepcao', cd: 15 }, desc: 'Os guias de borda dizem que, quando o vento abre as nuvens sobre a Torre, se vê o Último Sino, e que o Sino olha de volta.', ok: { txt: 'O buraco se abre por um instante, e lá está: uma boca de bronze maior que uma casa, verde de tempo, feita de muitos sinos fundidos, com as marcas de cada um ainda visíveis no metal, brasões de cidades que já não existem. Não tem badalo. O silêncio dele é tão grande que pesa no peito. Depois as nuvens fecham.', fx: [{ xp: 60 }] }, falha: { txt: 'As nuvens giram, e girar com elas dá tontura, e a tontura dá uma vontade estranha de subir, só para ver. Vocês baixam os olhos antes de dar o primeiro passo para a porta.' } },
      { id: 'otn_contar', t: 'Contar as voltas da espiral de ossos até as nuvens', txt: 'Trinta e três voltas visíveis antes das nuvens. Os da Borda dizem que eram trinta e duas no ano passado, e trinta e uma no outro. Um guia velho jura que, quando a Torre chegar às nuvens de verdade, o Sino vai poder tocar, e que ele prefere não estar aqui para ouvir.' }
    ],
    substitui: ['pontos'],
    luz: 'penumbra', perigo: 0, musica: 'ceu', v: 1
  },

  'lug:torre_sino/subsolo': {
    n: 'As Raízes de Osso', chamada: 'Descer entre as raízes da Torre', estrato: 'subsolo', variante: 'raizes',
    txt: {
      desc: 'A Torre não termina no chão. Por baixo da base, os ossos continuam descendo em raízes, como as de uma árvore, espalhadas pela terra morna em todas as direções, e é possível descer entre elas por um labirinto de costelas e vértebras. As raízes são mais velhas que a Torre: os ossos aqui embaixo estão gastos, lisos, e alguns não parecem de gente nenhuma que se conheça.',
      clima: ['Uma raiz de osso estala, e outra se mexe para ocupar o lugar dela.', 'O zumbido do Sino desce pelas raízes e faz os ossos tinirem.', 'Uma vértebra do tamanho de uma roda de carroça serve de degrau.'],
      sentidos: { cheiro: 'osso velho e terra quente', som: 'tinido de osso e um zumbido grave', luz: 'só a que vocês trouxerem' }
    },
    pontos: [
      { id: 'ro_velhos', t: 'Examinar os ossos mais velhos das raízes', teste: { per: 'historia', cd: 16 }, desc: 'Nas raízes mais fundas, há ossos enormes e lisos que não parecem de gente.', ok: { txt: 'São ossos de bicho, mas de nenhum bicho que exista: uma vértebra larga como uma mesa, uma costela curva como um arco de ponte. E encaixados entre eles, com cuidado, ossos de gente, como quem remenda uma coisa grande com pedaços pequenos. A Torre foi começada sobre o que já estava aqui, e quem a começou sabia disso.', fx: [{ xp: 80 }] }, falha: { txt: 'Ossos e mais ossos, e o labirinto das raízes se fecha atrás de vocês. Leva tempo achar a subida, e quando acham, as costas estão arranhadas de costela e a mente, de cansaço.', fx: [{ dano: '2d6', t: 'cort' }] } },
      { id: 'ro_vigias', t: 'Enfrentar o que vigia as raízes', txt: 'Nas raízes mais fundas, de pé entre os ossos, estão os que tentaram subir e não chegaram: sepulcrais de olhos frios, presos ao lugar.', luta: { inim: [['sepulcral', 3]], ok: { txt: 'Eles caem e se desfazem nas raízes, e os ossos deles são puxados devagar para dentro da Torre, como água por uma esponja. Lá em cima, na base, amanhã, haverá ossos novos.', fx: [{ xp: 150 }] } } }
    ],
    encontros: [{ p: 2, g: [['sepulcral', 3]] }, { p: 1, g: [['aparicao', 1]] }, { p: 1, g: [['srd_cria_vampirica', 1], ['sepulcral', 2]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 2, musica: 'subsolo', v: 1
  }
});

/* ======================================================================
   Ossário dos que Subiram
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_ossario': {
    txt: {
      desc: 'Na encosta da cratera, uma colina de ossos arrumados com cuidado: crânios em fileiras, de frente para a Torre; fêmures empilhados como lenha boa; costelas encaixadas como cestos; as mãos em montinhos, com os dedos todos no lugar. São os que tentaram subir a Torre antes, com as armaduras dobradas ao lado de cada pilha e as espadas de punho para cima. Alguém arruma tudo, toda noite. Ninguém viu quem.',
      clima: ['Um crânio da fileira de cima está virado meio palmo, e de manhã estará no lugar.', 'O vento da cratera não faz barulho aqui.', 'Uma armadura de Ferro dobrada com capricho tem uma flor seca no elmo.'],
      sentidos: { cheiro: 'osso limpo e cal', som: 'nenhum, nem o vento', luz: 'branca, refletida em mil ossos' },
      gente: 'Ninguém, de dia. Os da Encosta deixam comida ao pé da colina à noite, e de manhã ela está arrumada também, mas não comida.'
    },
    pontos: [
      { id: 'os_familia', t: 'Deixar um osso no pé da colina, com um nome a carvão', txt: 'É o rito da Encosta: quando alguém morre longe e só um osso dele volta, a família o deixa no pé do Ossário com o nome escrito, e de manhã o osso está no monte certo. Vocês deixam um osso de outro, achado no caminho, e escrevem um nome inventado. De manhã, o osso não está no pé da colina, nem em monte nenhum. Está de volta onde vocês o acharam.' },
      { id: 'os_vigiar', t: 'Esperar a noite escondido para ver quem arruma', teste: { per: 'furtividade', cd: 17 }, desc: 'Os da Encosta chamam de O Que Arruma quem quer que seja que arruma os ossos à noite, e dizem que quem tenta ver acorda arrumado também.', ok: { txt: 'Perto da madrugada, uma figura magra sobe a colina sem tocha, devagar, e começa a arrumar: vira um crânio, alinha um fêmur, junta os dedos de uma mão. Trabalha com a ternura de quem cuida de uma criação. Não tem rosto que se lembre. Quando termina, olha direto para onde vocês estão escondidos, acena com a cabeça, como quem agradece a visita, e desce para dentro da colina.', fx: [{ flag: 'amb_os_arrumador' }, { xp: 120 }] }, falha: { txt: 'O sono vem como um pano. De manhã, vocês acordam deitados de costas no pé da colina, de mãos juntas no peito, com as botas alinhadas ao lado e as armas de punho para cima. Ninguém tocou em vocês. Tudo está arrumado.', fx: [{ cond: 'exausto' }] } },
      { id: 'os_desmanchar', t: 'Desmanchar uma pilha, de propósito', txt: 'Os ossos caem com um barulho seco, o único barulho do Ossário. Por um momento, nada. Depois, das fileiras de crânios, todos de frente para a Torre, alguns se viram, devagar, para vocês.', luta: { inim: [['aparicao', 1], ['sepulcral', 2]], ok: { txt: 'Quando acaba, a pilha desmanchada continua no chão. Na manhã seguinte, ela está arrumada de novo, e há ao lado dela um espaço alisado na terra, com o tamanho exato de um corpo.', fx: [{ xp: 150 }] } } }
    ],
    v: 1
  },

  'lug:m2_ossario/subsolo': {
    n: 'Debaixo dos Ossos Arrumados', chamada: 'Descer por baixo da colina de ossos', estrato: 'subsolo', variante: 'ossuario',
    txt: {
      desc: 'A colina de ossos é oca. Por baixo das fileiras de crânios, uma galeria desce em espiral, e as paredes dela também são de ossos arrumados, mais velhos, mais gastos, cada vez mais antigos à medida que se desce. Lá embaixo, onde a espiral se estreita, os ossos já não estão arrumados por ninguém: estão de cabeça para baixo, todos, como se o chão e o teto tivessem trocado de lugar.',
      clima: ['Um crânio da parede está quente ao toque, como se tivessem acabado de arrumá-lo.', 'Lá embaixo, onde os ossos viram de cabeça para baixo, uma panela borbulha sem fogo.'],
      sentidos: { cheiro: 'osso e pedra quente', som: 'nenhum, e depois um borbulhar lá embaixo', luz: 'um brilho fraco que vem do chão, lá no fundo' }
    },
    pontos: [
      { id: 'dob_espiral', t: 'Descer a espiral contando as voltas', teste: { sv: 'sab', cd: 15 }, desc: 'A espiral debaixo do Ossário desce até onde os ossos ficam de cabeça para baixo, e ali começa outra coisa.', ok: { txt: 'Sete voltas. Na sétima, a parede de ossos termina e o chão vira teto: vocês estão descendo uma escada que agora sobe, e por uma abertura no que era o chão se vê uma praça de pedra, de cabeça para baixo, cheia de gente que não olha para cima. O caminho está ali.', fx: [{ flag: 'amb_sd_ossario' }, { xp: 80 }] }, falha: { txt: 'As voltas se repetem, e depois de um tempo vocês não sabem se estão descendo ou subindo. Quando saem da espiral, estão de volta ao pé da colina, e o sol mudou de lugar no céu.', fx: [{ dano: '2d6', t: 'psi' }] } },
      { id: 'dob_comida', t: 'Deixar comida no fundo da espiral, como fazem os da Encosta', desc: 'uma ração', fx: [{ tira: 'racao' }, { flag: 'amb_sd_ossario' }], txt: 'A comida fica no último degrau. Vocês sobem uma volta e esperam. Quando descem, a comida está arrumada: o pão cortado em fatias iguais, o queijo em cubos, tudo em fileira, como os ossos. E ao lado, um degrau que não estava ali antes, descendo para onde os ossos viram de cabeça para baixo.' }
    ],
    encontros: [{ p: 2, g: [['sepulcral', 2]] }, { p: 1, g: [['aparicao', 1]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 1, musica: 'subsolo', v: 1
  },

  'lug:m2_ossario/subsolo/abismo': {
    n: 'Sem-Data: a Praça de Cabeça para Baixo', chamada: 'Descer até onde o chão vira teto', estrato: 'abismo', variante: 'cidade', sociedade: 'corda',
    acesso: { se: { flag: 'amb_sd_ossario' }, fechado: 'A espiral de ossos se repete e se repete, e nenhuma volta parece levar mais fundo que a anterior. É preciso descer de outro jeito, ou com mais firmeza.', revela: 'amb_sd_ossario' },
    txt: {
      desc: 'Sem-Data é uma cidade de cabeça para baixo. A praça onde a espiral termina tem o calçamento lá em cima, no teto, e os passantes andam por ele de cabeça para baixo, sem cair e sem pressa; as casas em volta têm o chão para o alto e as portas abertas, e em todas há uma panela no fogo e ninguém dentro. O chão de verdade, aqui embaixo, é quente e brilha. Ninguém diz o próprio nome. Duas sociedades disputam as ruas sem levantar a voz.',
      clima: ['Alguém lá no teto da praça olha para baixo, para vocês, e acena, de cabeça para baixo.', 'Um homem passa com uma corda enrolada no ombro, e para quem cruza com ele puxa a corda duas vezes.', 'Três notas iguais vêm de uma rua que desce, e quem estava na praça muda de lado.', 'Uma panela, numa casa invertida, transborda para cima.'],
      sentidos: { cheiro: 'pedra quente, comida que ninguém come e um metal velho', som: 'passos no teto e nenhuma voz dizendo nome nenhum', luz: 'o brilho do chão quente, que vem de baixo dos pés' },
      gente: 'Os Guardiões da Corda, de nó corrediço no pulso, que esperam alguém que ainda não puxou; os do Coro, de pálpebras pintadas, que esperam alguém que já está vindo; e os que ficaram, que esqueceram de comer.'
    },
    pontos: [
      { id: 'pcb_corda', t: 'Responder ao homem que puxa a corda duas vezes', teste: { per: 'intuicao', cd: 15 }, desc: 'Os Guardiões da Corda se reconhecem puxando duas vezes uma corda, e perguntando "Quem puxou?".', ok: { txt: '"Quem puxou?", ele pergunta. Vocês respondem o que é certo responder: "Ninguém ainda." Ele sorri, cansado, e enrola a corda de novo. Leva vocês até uma casa invertida onde os Guardiões descansam, sentados no teto, e oferece água de orvalho. Ninguém diz nome. Mas todos ali escreveram no braço o nome de quem segura a outra ponta.', fx: [{ flag: 'amb_sd_corda' }, { xp: 100 }] }, falha: { txt: 'Vocês dizem um nome, por reflexo, o próprio. O homem da corda fecha os olhos, como quem ouve uma porta bater. Numa das casas invertidas em volta da praça, uma panela nova começa a ferver, sozinha. Ele se afasta sem dizer nada.', fx: [{ trevas: 1 }] } },
      { id: 'pcb_teto', t: 'Subir pelo calçamento do teto, como os passantes', teste: { per: 'acrobacia', cd: 16 }, desc: 'Os passantes de Sem-Data andam pelo calçamento do teto como se fosse chão, e dizem que quem não pensa em cair não cai.', ok: { txt: 'O primeiro passo é o pior. Depois o estômago vira, e o teto vira chão, e a praça lá embaixo vira céu, um céu quente, brilhante, cheio de gente. Daqui de cima, Sem-Data faz sentido: é uma cidade comum, de casas comuns, só que ninguém mais mora nela. Uma senhora passa, de cabeça para baixo para vocês, e diz bom dia sem nome.', fx: [{ xp: 80 }] }, falha: { txt: 'O pensamento de cair chega um passo antes do teto, e vocês caem, mas para cima, e o chão quente aparece de repente debaixo das costas, com toda a força.', fx: [{ dano: '3d6', t: 'cont' }] } },
      { id: 'pcb_disputa', t: 'Ver como o Coro e a Corda disputam as ruas', txt: 'Não há briga. Há esquinas. Quando um do Coro chega cantando três notas, os da Corda que estavam na rua puxam duas vezes as cordas e saem por outro lado. Quando um da Corda passa com a corda no ombro, os do Coro param de cantar até ele virar a esquina. Mas há casas invertidas, aqui e ali, onde os da Corda pregaram um nó corrediço na porta. Os do Coro não entram nelas, e não dizem por quê.' },
      { id: 'pcb_soltos', t: 'Encarar os que ficaram e esqueceram de ir embora', txt: 'Saem de uma casa invertida, devagar, de rosto lavado de qualquer lembrança, e não sabem que estão mortos, nem que vocês estão vivos, nem que existe diferença.', luta: { inim: [['espectro', 2], ['sombra', 3]], ok: { txt: 'Quando o último se desfaz, a panela da casa de onde eles saíram para de ferver pela primeira vez, e esfria. Um Guardião da Corda que assistia de longe tira o chapéu.', fx: [{ xp: 120 }] } } }
    ],
    encontros: [{ p: 2, g: [['sombra', 3]] }, { p: 1, g: [['espectro', 2]] }, { p: 1, g: [['aparicao', 1]] }, { p: 1, g: [['srd_fantasma', 1]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 2, musica: 'abismo', v: 1
  }
});

/* ======================================================================
   Acampamento dos Esquecidos
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_esquecidos': {
    txt: {
      desc: 'As barracas são de todos os jeitos: lona de soldado, couro de pastor, seda élfica rasgada, uma vela de barco. Gente de todos os cantos do mundo cozinha em panelas que não combinam, remenda roupa e canta canções sem letra, na borda da cratera. Ninguém está triste. Ninguém está com pressa. Todos vieram de longe com um motivo forte e esqueceram qual era, e sorriem para quem chega perguntando se, por acaso, alguém sabe o nome deles.',
      clima: ['Uma mulher de lenço vermelho abre e fecha um papel dobrado que já não sabe ler.', 'Alguém começa uma canção sem letra, e a barraca vizinha completa com palavras diferentes.', 'Um homem lê no próprio braço quanto deve à estalagem e sorri, conformado.', 'Os varais dos cordões de nós batem com o vento, como contas.'],
      sentidos: { cheiro: 'ensopado de raízes, fumaça e lona velha', som: 'canções sem letra e perguntas gentis', luz: 'dourada de fogueira à noite, pálida de dia' },
      gente: 'Peregrinos de quatro impérios e de lugar nenhum, gentis e sem pressa, e uma estalajadeira que dá cama, comida e um nome emprestado a cada um, e escreve a conta no braço.'
    },
    historia: {
      fundacao: 'Contam que a primeira esquecida foi a própria dona da estalagem, que chegou à borda da cratera com um motivo enorme e acordou um dia sem ele, e que escreveu no próprio braço a primeira conta: uma dívida grande, com alguém que ela não lembra. Os outros foram chegando, e ela foi dando cama a cada um.',
      ferida: 'Os esquecidos não vão embora. Quem tenta ir embora devendo é trazido de volta pelos outros, que também devem, e a dívida escrita no braço se paga em trabalho, mesmo quando não se lembra de ter contraído. Está escrito. No acampamento, isso é lei, e é a única coisa que ninguém esquece.',
      agora: 'Os de capuz cinzento começaram a pagar a dona da estalagem para ceder esquecidos que cavem no Campo dos Sinos Enterrados, e os esquecidos cavam sem saber o que fazem, porque está escrito no braço. Os da Borda querem expulsar os cavadores a pedradas, mas os cavadores são os mesmos esquecidos que eles acolheram, e sorriem para quem atira.',
      segredo: 'Ninguém nunca leu o braço da dona da estalagem. Os que tentaram, dizem, viram só uma palavra, repetida do pulso ao ombro, e esqueceram qual era antes de terminar de ler.',
      quem: [
        { n: 'Dona Ninguém', papel: 'estalajadeira da Lugar Nenhum, que empresta nomes e escreve dívidas', quer: 'pagar a conta do próprio braço', teme: 'que alguém leia o braço dela' },
        { n: 'Gaspar da Sopa', papel: 'esquecido de barba grisalha que serve sopa a quem chega', quer: 'lembrar o porquê, que ele tem certeza de que era muito bom', teme: 'o som de bronze com que às vezes acorda' },
        { n: 'A Moça do Lenço Vermelho', papel: 'esquecida que carrega um papel com o próprio nome e não sabe mais ler', quer: 'que alguém leia o papel para ela', teme: 'que o papel diga um nome que ela não reconhece' },
        { n: 'Pia Três-Nós', papel: 'mulher da Borda, de braço escrito do pulso ao ombro, que vigia os cavadores', quer: 'que o Campo dos Sinos fique enterrado', teme: 'atirar pedra em quem ela mesma acolheu' }
      ]
    },
    pontos: [
      { id: 'eq_papel', t: 'Ler o papel da moça do lenço vermelho', txt: 'O papel é uma carta de alguém para ela, gasta de tanto ser aberta e fechada. Começa com o nome dela, que vocês leem em voz alta. Ela fica muito quieta. Depois diz o nome de volta, devagar, provando, e sorri como quem reencontra uma coisa perdida no fundo de uma gaveta. Antes de dormir, ela já vai ter esquecido de novo. Mas agora, nesta hora, sabe.' },
      { id: 'eq_porque', t: 'Perguntar ao homem da sopa há quanto tempo está ali', teste: { per: 'intuicao', cd: 15 }, desc: 'Gaspar serve sopa a quem chega e diz que veio por um motivo muito bom, e que às vezes acorda com um som de bronze no ouvido.', ok: { txt: 'Pelo braço dele, onze anos de conta. Pelas mãos, ele foi ferreiro. Pela fivela do cinto, era de uma cidade de Ferro que vocês conhecem de nome. E pelo som de bronze com que ele acorda, e pela direção para onde ele olha sem perceber, o motivo dele tinha a ver com a Torre. Vocês não contam. Ele não ia lembrar amanhã, e hoje ia doer.', fx: [{ xp: 80 }] }, falha: { txt: '"Faz pouco tempo", ele diz, sorrindo, enquanto o braço dele mostra uma conta de anos. "Cheguei ontem, acho. Ou foi no inverno? Toma mais sopa."' } },
      { id: 'eq_cordao', t: 'Escolher um cordão de nós do varal dos mortos', txt: 'Vocês escolhem um ao acaso, de doze nós, de um esquecido que morreu ali. Cada nó guardava uma coisa, e ninguém sabe o quê. Pelo costume, quem não tem cordão próprio leva um do varal e adivinha. Vocês adivinham: uma casa, uma pessoa, um cachorro, uma estrada, um medo. No décimo segundo nó, não adivinham nada, e ele fica assim, para alguém desfazer um dia.' }
    ],
    v: 1
  },

  'lug:m2_esquecidos/interior': {
    estrato: 'interior', variante: 'taverna',
    txt: {
      desc: 'A Lugar Nenhum é uma barraca enorme de lona remendada, maior que qualquer casa da Borda, com uma panela no meio que nunca esvazia e mesas compridas onde os esquecidos comem lado a lado sem saber quem é o vizinho. A comida é boa, quente e cara, e é escrita no braço de quem come, com uma tinta que não sai. A dona passa entre as mesas com um pincel e um vidro de tinta escura, sorrindo, e não deixa ninguém ver o braço dela, que está sempre coberto.',
      clima: ['A dona escreve no braço de um esquecido um número, e ele agradece.', 'Alguém pergunta ao vizinho de mesa como ele se chama, e o vizinho pergunta de volta.', 'A panela do meio borbulha, e todo mundo levanta a tigela ao mesmo tempo, sem combinar.'],
      sentidos: { cheiro: 'ensopado de raízes, aguardente de grão e tinta', som: 'colheres, conversa gentil e uma canção sem letra', luz: 'fogo de panela e lampiões de sebo' },
      gente: 'Esquecidos comendo, a dona com o pincel, e às vezes um de capuz cinzento sentado sozinho no fundo, que paga em moeda e não come.'
    },
    pontos: [
      { id: 'ln_comer', t: 'Comer da panela da Dona e deixar escrever no braço', fx: [{ cura: '2d8' }, { flag: 'amb_ln_conta' }], txt: 'É o melhor ensopado da Borda, quente até os ossos. A dona molha o pincel e escreve no braço de quem comeu um número pequeno, com uma letra bonita e firme. A tinta arde um pouco e depois para de arder. Não sai com água. Não sai com nada. "Não precisa pagar agora", ela diz, gentil. "Ninguém aqui paga agora."' },
      { id: 'ln_braco', t: 'Tentar ler o braço da dona da estalagem', teste: { per: 'prestidigitacao', cd: 18 }, desc: 'Dona Ninguém nunca descobre o braço, e dizem que quem lê o que está escrito nele esquece antes de terminar.', ok: { txt: 'A manga escorrega por um instante quando ela se debruça sobre a panela. O braço dela está escrito do pulso ao ombro com uma palavra só, repetida centenas de vezes, em letras de tamanhos diferentes, como quem escreve para não esquecer. Vocês leem a palavra. E, como dizem, antes de chegar ao fim da leitura, já não sabem qual era. Só sabem que era um pedido de desculpas.', fx: [{ flag: 'amb_ln_braco' }, { xp: 100 }] }, falha: { txt: 'A dona segura a manga sem olhar, com uma rapidez que não combina com a gentileza dela. "Não", diz, sorrindo. Só isso. E escreve no braço de vocês, ali mesmo, um número maior que o da comida.', fx: [{ flag: 'amb_ln_conta' }] } },
      { id: 'ln_dormir', t: 'Pedir uma cama e um nome emprestado para a noite', acao: 'estalagem' }
    ],
    substitui: ['pontos'],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  },

  'lug:m2_esquecidos/ceu': {
    n: 'O Céu sem Nome', chamada: 'Deitar e olhar o céu do acampamento', estrato: 'ceu', variante: 'aereo',
    txt: {
      desc: 'À noite, os esquecidos deitam fora das barracas, no Campo do Orvalho, sobre panos estendidos para recolher a água, e olham o céu. Eles dão nomes às estrelas, todas as noites, nomes novos, porque esqueceram os da noite anterior, e ninguém dá o mesmo nome à mesma estrela. Os da Borda dizem que, de tanto ser nomeado, o céu do acampamento é o mais cheio de nomes do mundo, e o que menos sabe como se chama.',
      clima: ['Uma esquecida aponta uma estrela e lhe dá o nome da mãe, que acabou de lembrar.', 'O orvalho cai nos panos, e de madrugada o campo parece coberto de lençóis.'],
      sentidos: { luz: 'estrelas e brasas de fogueira', som: 'nomes ditos para o alto em voz baixa', cheiro: 'orvalho e lona molhada' }
    },
    pontos: [
      { id: 'csn_nomear', t: 'Dar nome a uma estrela, como os esquecidos', txt: 'Vocês escolhem uma, pequena, fraca, à direita da Torre, e lhe dão um nome. Um esquecido deitado ao lado repete o nome, para ajudar a lembrar, e depois outro, e depois a fileira inteira de panos, até o nome estar sendo dito por vinte bocas. Amanhã ninguém vai lembrar. Esta noite, aquela estrela é a mais chamada do céu.' },
      { id: 'csn_orvalho', t: 'Recolher água de orvalho nos panos até a madrugada', teste: { per: 'sobrevivencia', cd: 13 }, desc: 'É a única água limpa da Borda, e os esquecidos ensinam a quem quiser como estender os panos para não perder nenhuma gota.', ok: { txt: 'De madrugada, os panos estão pesados, e torcidos numa tigela dão água limpa e fria, que tem gosto de céu. Um guia de borda que passava bebe um gole da tigela de vocês, agradece, e escreve no próprio braço que hoje bebeu água boa. É a primeira coisa que ele vai ler amanhã.', fx: [{ cura: '1d8' }, { xp: 40 }] }, falha: { txt: 'Os panos ficam mal estendidos, o vento vira a metade, e a tigela de manhã tem água para um gole só. Uma esquecida divide a tigela dela com vocês, sorrindo, sem lembrar de ter feito isso antes, e sem nunca ter deixado de fazer.' } }
    ],
    substitui: ['pontos'],
    luz: 'penumbra', perigo: 0, musica: 'ceu', v: 1
  },

  'lug:m2_esquecidos/subsolo': {
    n: 'O Alambique da Dona', chamada: 'Descer ao alambique debaixo da Lugar Nenhum', estrato: 'subsolo', variante: 'gruta',
    txt: {
      desc: 'Debaixo da barraca grande, uma gruta de terra morna guarda o alambique da Dona: um caldeirão de cobre, uma serpentina e sacos de grão, os grãos de oferenda que os peregrinos deixam nas pedras da Borda, recolhidos toda manhã. Dali sai a aguardente sem nome, que se bebe em copinhos sem marca. Nas paredes, de alto a baixo, a Dona risca a giz, em fila, um traço para cada esquecido que chegou. No fundo da gruta, atrás dos sacos, uma escada desce para um escuro que esquenta.',
      clima: ['O alambique pinga devagar, e cada gota cheira a grão e a esquecimento.', 'Um traço de giz novo na parede, ainda com pó embaixo.', 'Do fundo, atrás dos sacos, sobe um ar quente que faz a chama do lampião se deitar.'],
      sentidos: { cheiro: 'aguardente, grão fermentado e terra quente', som: 'o pingo do alambique e, lá em cima, colheres em tigelas', luz: 'a brasa do alambique e um lampião de sebo' }
    },
    pontos: [
      { id: 'ad_tracos', t: 'Contar os traços de giz da parede', teste: { per: 'investigacao', cd: 15 }, desc: 'A Dona risca um traço para cada esquecido que chega, e as paredes do alambique estão cheias deles.', ok: { txt: 'São milhares, em fileiras de dez, e os mais antigos estão quase apagados. Mas não são todos iguais: alguns traços têm um pequeno risco cruzado por cima, e esses são os que foram embora. Pelas contas de vocês, um em cada trezentos. E o primeiro traço de todos, no canto mais alto, sozinho, não tem risco nenhum. É o da própria Dona.', fx: [{ xp: 80 }] }, falha: { txt: 'Os traços se repetem, de dez em dez, e lá pela décima fileira a cabeça começa a contar sozinha, sem vocês. Quando param, não sabem mais se contavam traços ou anos.', fx: [{ dano: '1d6', t: 'psi' }] } },
      { id: 'ad_provar', t: 'Provar a aguardente sem nome direto do alambique', fx: [{ cura: '1d8' }, { flag: 'amb_ad_aguardente' }], txt: 'Desce quente e limpa, com gosto de grão e de pedra. No segundo gole, alguma coisa pequena escapa da memória, um nome de rua, a cor de uma porta de casa, e no lugar fica uma paz morna, sem pressa. Ninguém toma o terceiro, dizem os esquecidos. Lá em cima, quando vocês sobem, a Dona já escreveu no braço de vocês o preço dos dois.' },
      { id: 'ad_escada', t: 'Espiar a escada atrás dos sacos de grão', fx: [{ flag: 'amb_rev_m2_esquecidos_abismo' }], txt: 'A escada é de pedra, de degraus gastos, e desce reto para baixo, cada vez mais quente. Não tem corda presa em lugar nenhum, nem estaca, nem marca de guia de borda. Quem desce por ali, desce sozinho. Na parede, ao lado do primeiro degrau, alguém riscou a giz uma pergunta, numa letra muito antiga e muito firme: "porquê?"' }
    ],
    encontros: [{ p: 1, g: [['aparicao', 1]] }, { p: 1, g: [['sombra', 2]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 1, musica: 'subsolo', v: 1
  }
});

/* ======================================================================
   Campo dos Sinos Enterrados
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_sinos_enterrados': {
    txt: {
      desc: 'O campo é uma encosta de terra morna, e da terra saem bocas de bronze: centenas de sinos enterrados até a borda, grandes como carroças, pequenos como punhos, verdes de tempo, de cidades que já não existem. Nenhum tem badalo. O chão treme de leve, como a pele de um bicho que dorme, e quando treme mais forte os sinos soam todos ao mesmo tempo, baixinho, uma nota só, e o acampamento inteiro para e chora sem saber por quê.',
      clima: ['O chão treme, e a nota sai de centenas de bocas ao mesmo tempo, baixa como um suspiro.', 'Na encosta de cima, figuras de capuz cinzento cavam em volta de um sino grande.', 'Uma mulher da Borda passa com uma pedra em cada mão, sem tirar os olhos dos cavadores.'],
      sentidos: { cheiro: 'bronze, terra quente e azinhavre', som: 'uma nota só, quando o chão treme, e o silêncio depois', luz: 'esverdeada, de bronze velho ao sol cinza' },
      gente: 'Esquecidos que cavam sem saber por quê, porque está escrito no braço; os de capuz que mandam cavar; e os da Borda que querem os sinos enterrados.'
    },
    pontos: [
      { id: 'se_brasao', t: 'Ler os brasões dos sinos', teste: { per: 'historia', cd: 15 }, desc: 'Cada sino enterrado tem, na borda, o brasão de uma cidade, e dizem que são todas cidades que acabaram.', ok: { txt: 'Um tem o brasão de uma cidade de Ferro que os mapas ainda mostram, e que, pelo que se sabe, ainda existe. Outro, de um porto das Marés que também existe. Vocês leem de novo. Não estão enganados. Alguns sinos são de cidades que ainda estão de pé, e os da Borda, quando ouvem isso, empalidecem e dizem que esses foram enterrados cedo demais.', fx: [{ flag: 'amb_se_brasoes' }, { xp: 100 }] }, falha: { txt: 'O azinhavre comeu as letras, e os brasões viraram manchas verdes. Mas as manchas têm formas, e uma delas parece demais com um olho aberto, e vocês param de olhar.' } },
      { id: 'se_cavadores', t: 'Perguntar aos de capuz para que querem o sino grande', teste: { per: 'persuasao', cd: 16 }, desc: 'Os de capuz cinzento cavam em volta do maior sino do campo, com pás, cordas e esquecidos.', ok: { txt: 'Um deles responde, gentil, sem parar de cavar: o sino grande vai para a Torre, para o bronze dele se juntar ao do Último. "Todos os sinos de todas as cidades", diz, "num só. E quando ele tocar, todos vão ouvir ao mesmo tempo, e ninguém mais vai precisar sofrer." Ele diz isso com tanta ternura que é difícil não acreditar que ele acredita.', fx: [{ xp: 80 }] }, falha: { txt: 'O de capuz para de cavar, endireita as costas e toca de leve a sineta do cinto. É um som pequeno. Os esquecidos que cavam com ele levantam a cabeça todos ao mesmo tempo e olham para vocês, sorrindo, e continuam olhando até vocês irem embora.' } },
      { id: 'se_enterrar', t: 'Ajudar a mulher da Borda a enterrar um sino mais fundo', txt: 'Pá, terra morna, e um sino pequeno, do tamanho de uma cabeça, que os cavadores já tinham desenterrado pela metade. Pia Três-Nós cava ao lado sem falar, e quando a boca do sino some debaixo da terra, ela escreve no braço, a carvão, mais uma marca. São muitas. "Eles desenterram de dia", diz. "Eu enterro de noite. Um de nós vai cansar primeiro." Ela não parece achar que vai ser ela.' },
      { id: 'se_luta', t: 'Impedir à força que soltem o sino grande', txt: 'Os de capuz largam as pás e soltam as sinetas do cinto, todos juntos, e os esquecidos que cavavam recuam sem saber por quê.', luta: { inim: [['sineiro', 3], ['mago_inimigo', 1]], ok: { txt: 'O sino grande fica onde estava, com metade da boca de fora. Os esquecidos que cavavam olham para as próprias mãos, sujas de terra, e não sabem o que estavam fazendo. Pia Três-Nós larga as pedras e começa a cobrir o sino de novo, sozinha, sem pedir ajuda, e aceita quando oferecem.', fx: [{ flag: 'amb_se_sino_salvo' }, { xp: 150 }] } } }
    ],
    v: 1
  },

  'lug:m2_sinos_enterrados/subsolo': {
    n: 'Dentro do Sino de Boca para Baixo', chamada: 'Descer pelo sino virado', estrato: 'subsolo', variante: 'camara',
    acesso: { teste: { per: 'investigacao', cd: 15 }, fechado: 'Entre as centenas de sinos, há um enterrado ao contrário, de boca para baixo, com a coroa rente ao chão. Ninguém sabe qual. É preciso procurar entre todos, e muitos se parecem.' },
    txt: {
      desc: 'O sino de boca para baixo é oco por dentro como um poço, e quem entra pela coroa rachada desce por uma escada de ferro presa no bronze, no escuro, com o metal vibrando em volta como um tambor. Lá embaixo, onde a boca do sino encontra a terra, a escada continua, e o bronze dá lugar à pedra, e a pedra fica quente.',
      clima: ['O bronze em volta vibra, e a vibração entra pelos dentes.', 'Um degrau de ferro está gasto no meio, de muitos pés.'],
      sentidos: { cheiro: 'bronze e pedra quente', som: 'a vibração do sino, que nunca para de todo', luz: 'só a que vocês trouxerem' }
    },
    pontos: [
      { id: 'dsb_vibrar', t: 'Encostar a cabeça no bronze e escutar', teste: { sv: 'con', cd: 15 }, desc: 'O bronze por dentro do sino vibra o tempo todo, e quem escuta de perto diz que ouve as cidades.', ok: { txt: 'Por baixo da vibração há sons: um mercado, um choro de criança que se acalma, uma porta, o sino de uma capela de vila, de outro jeito, mais alegre. É uma cidade inteira, gravada no bronze, tocando baixinho. Depois a vibração muda e a cidade some, e vem outra, e outra. São todas as cidades dos sinos do campo, uma por vez.', fx: [{ xp: 80 }] }, falha: { txt: 'A vibração entra pela cabeça e não sai. Por horas depois, todo som que vocês ouvem tem uma nota de bronze por baixo, e a nota é sempre a mesma.', fx: [{ dano: '2d6', t: 'trov' }] } },
      { id: 'dsb_descer', t: 'Descer até onde a escada encontra a pedra quente', fx: [{ flag: 'amb_sd_sino' }], txt: 'Cem degraus de ferro, cento e cinquenta, e o bronze acaba. A escada continua, cravada em pedra que vai esquentando até ficar desconfortável na mão. Lá embaixo, uma luz que vem do chão, e um cheiro de comida, de panela no fogo, que não combina com nada que se espera encontrar debaixo de um campo de sinos.' }
    ],
    encontros: [{ p: 1, g: [['aparicao', 1]] }, { p: 1, g: [['srd_fantasma', 1]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 1, musica: 'subsolo', v: 1
  }
});

AMB.registrar('lug:m2_sinos_enterrados/subsolo/abismo', {
  n: 'Sem-Data: a Casa da Panela Acesa', chamada: 'Descer até a casa da panela acesa', estrato: 'abismo', variante: 'cidade', sociedade: 'corda',
  acesso: { se: { flag: 'amb_sd_sino' }, fechado: 'A escada de ferro do sino desce, desce, e a certa altura o escuro fica tão quente e tão parado que dá vontade de voltar. É preciso descer até o fim da escada antes de procurar o que há embaixo.', revela: 'amb_sd_sino' },
  txt: {
    desc: 'A escada do sino termina dentro de uma casa. É uma casa comum, de cozinha e mesa, com cadeiras e um banco, e uma panela no fogo, borbulhando, cheirando a comida boa; só que o chão da casa está lá em cima, no teto, e a mesa e as cadeiras estão penduradas nele, de pernas para o ar, e a panela ferve virada para baixo sem derramar. Pela janela, a rua de Sem-Data continua, invertida, cheia de casas iguais. Esta é a única em que alguém mexeu a panela.',
    clima: ['A panela borbulha, e o cheiro de comida enche a casa, e ninguém tem fome.', 'Uma colher pendurada no teto gira sozinha dentro da panela, devagar.', 'Lá fora, pela janela, alguém passa de cabeça para baixo e espia, sem entrar.'],
    sentidos: { cheiro: 'comida boa, de casa, de mãe', som: 'a panela borbulhando, e mais nada', luz: 'o brilho quente do chão e o fogo da panela' },
    gente: 'Ninguém mora na Casa da Panela Acesa. Mas os Guardiões da Corda passam por ela todo dia, para ver quem mexeu a colher.'
  },
  pontos: [
    { id: 'cpa_provar', t: 'Provar a comida da panela', teste: { sv: 'sab', cd: 16 }, desc: 'Os Guardiões da Corda dizem que quem come da panela de Sem-Data esquece de ir embora, e que a comida é a melhor do mundo.', ok: { txt: 'É a comida de casa, de quando vocês eram pequenos, exatamente aquela, com o mesmo cheiro e o mesmo gosto, e por isso é insuportável. Vocês param na primeira colher, de olhos cheios de água, e põem a colher de volta na panela invertida. Ela continua girando. A vontade de ficar passa devagar, como febre.', fx: [{ cura: '3d8' }, { xp: 80 }] }, falha: { txt: 'Uma colher, depois outra, depois uma cadeira, ainda que a cadeira esteja no teto, e vocês sentam nela, de cabeça para baixo, sem estranhar. Quem acorda vocês, horas depois, é um Guardião da Corda, puxando duas vezes uma corda amarrada no pulso de vocês que vocês não lembram de ter amarrado.', fx: [{ dano: '2d6', t: 'psi' }, { flag: 'amb_sd_corda' }] } },
    { id: 'cpa_colher', t: 'Esperar para ver quem mexe a colher', txt: 'Ninguém entra. A colher continua girando, devagar, no mesmo ritmo, como se uma mão paciente a segurasse do lado de dentro do ar. Um Guardião da Corda que entra para ver diz que foi sempre assim, desde antes de qualquer um deles, e que eles acham que é a mão de quem puxa a corda do outro lado. "Firme", diz. "E sem pressa nenhuma."' },
    { id: 'cpa_janela', t: 'Sair pela janela para a rua invertida', txt: 'A rua de Sem-Data, vista da janela da casa, é igual a ela: casas com o chão no teto e a panela no fogo, uma depois da outra, até sumir de vista. Em nenhuma outra a colher gira. Nelas, as panelas fervem paradas, para sempre, e ninguém mexe. Os Guardiões dizem que essas são as casas dos que disseram o próprio nome.' }
  ],
  encontros: [{ p: 1, g: [['sombra', 2]] }, { p: 1, g: [['espectro', 1]] }],
  substitui: ['pontos', 'encontros'],
  luz: 'penumbra', perigo: 1, musica: 'abismo', v: 1
});

/* ======================================================================
   Pegadas de Ninguém e a Ponta da Corda Sem Fim
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_pegadas': {
    txt: {
      desc: 'A terra da borda oeste é mole e morna, e guarda pegadas: milhares, descendo em direção ao centro da cratera. Pés descalços, botas, sandálias, cascos, patas, uma roda de carroça. Nenhuma volta. As mais antigas são rasas e lisas como cicatriz; as mais novas ainda estão úmidas. Na última pedra branca, uma mulher da Borda segura uma corda que desce pela encosta e some na névoa cinzenta.',
      clima: ['Uma pegada nova aparece na terra mole, sem ninguém por perto, descendo.', 'A corda da guia estica de repente, e depois afrouxa, e ela não solta.', 'O vento sopra para dentro da cratera, e as pegadas parecem andar com ele.'],
      sentidos: { cheiro: 'terra úmida e morna', som: 'o canto baixo da guia, para quem desceu ter uma voz para seguir', luz: 'cinza lavada, mais pálida para o centro' },
      gente: 'Guias de borda que seguram cordas, e de vez em quando alguém que chega sozinho e começa a descer, sorrindo, sem corda nenhuma.'
    },
    pontos: [
      { id: 'pn_segurar', t: 'Segurar a corda junto com a guia', teste: { atr: 'for', cd: 14 }, desc: 'A guia segura há um dia a corda do irmão, que desceu atrás do próprio porquê, e não sabe se ele soltou ou esqueceu que estava amarrado.', ok: { txt: 'Quatro mãos na corda, e a corda responde: um puxão, fraco, depois outro. Vocês puxam junto com a guia, devagar, cantando para quem está lá embaixo ter uma voz para seguir. Depois de uma hora, um vulto sobe da névoa, de mãos na corda, sem saber o próprio nome. A guia lê o braço dele em voz alta, chorando, até ele lembrar.', fx: [{ rep: 'povo', v: 1 }, { xp: 100 }] }, falha: { txt: 'A corda pesa como se do outro lado houvesse uma montanha, e depois, de repente, não pesa nada. Vem frouxa. A guia puxa o resto da corda, devagar, até a ponta, que está limpa, sem nó, sem corte, como se alguém tivesse desfeito o nó do outro lado com paciência.' } },
      { id: 'pn_pisar', t: 'Pôr o pé numa pegada que desce, para ver se cabe', txt: 'Cabe. É do tamanho exato. E a próxima também, e a outra, como se alguém tivesse andado ali antes com os pés de vocês. A guia de borda grita, e a voz dela chega de longe, e só então vocês percebem que já desceram dez passos sem decidir descer. Voltar dá mais trabalho do que devia.' },
      { id: 'pn_escrever', t: 'Deixar a guia escrever no braço de vocês o porquê', txt: 'Ela pergunta por que vocês vieram, que é a pergunta da Borda, e escreve a resposta no braço, a carvão, em letra grande. "Agora, se esquecerem lá embaixo, está escrito", diz. "Lê antes de descer mais. Se não reconhecer a letra, volta." É a regra mais simples da Borda, e a que mais salva gente.' }
    ],
    v: 1
  },

  'lug:m2_pegadas/subsolo': {
    n: 'Onde as Pegadas Continuam', chamada: 'Seguir as pegadas por baixo da terra', estrato: 'subsolo', variante: 'gruta',
    txt: {
      desc: 'No fundo da encosta, onde a terra mole fica mais funda, as pegadas não param: continuam para dentro da terra, por uma fenda baixa, e lá embaixo seguem marcadas na pedra quente de uma galeria, como se a pedra fosse tão mole quanto a lama de cima. Milhares de pegadas, todas descendo, todas do mesmo lado. Pelo chão, presas em estacas, cordas de guia cortadas, desfeitas, ou simplesmente terminadas.',
      clima: ['Uma pegada úmida, recente, brilha na pedra à frente.', 'Uma corda presa numa estaca está esticada, descendo, e treme.'],
      sentidos: { cheiro: 'pedra quente e suor velho', som: 'passos que não são de vocês, muito à frente', luz: 'um brilho fraco que vem do fundo' }
    },
    pontos: [
      { id: 'opc_corda', t: 'Seguir a corda que ainda treme', teste: { per: 'sobrevivencia', cd: 15 }, desc: 'Entre as cordas soltas da galeria, uma ainda está esticada, descendo, e treme como se alguém a segurasse do outro lado.', ok: { txt: 'A corda desce pela galeria, de estaca em estaca, cada vez mais funda, e vocês seguem de mão nela. No fim, ela não acaba: entra por uma abertura no chão e continua, para baixo, para uma praça de cabeça para baixo, e lá embaixo há gente segurando a outra ponta, sentada, em fila, esperando.', fx: [{ flag: 'amb_sd_pegadas' }, { xp: 80 }] }, falha: { txt: 'A corda treme, e treme, e de repente fica parada. Quando vocês puxam, ela vem, metros e metros, sem peso, até a ponta, limpa. Quem segurava do outro lado soltou. Ou foi solto.' } },
      { id: 'opc_contar', t: 'Contar as cordas cortadas da galeria', txt: 'Trezentas e onze, presas em estacas, cada uma com o nó da cintura de um guia de borda. Algumas foram cortadas a faca, outras desfeitas, outras apodreceram. Numa delas, presa na ponta, há uma tabuinha com um nome escrito a carvão, e embaixo do nome, de outra mão, a palavra "voltou". É a única.' }
    ],
    encontros: [{ p: 2, g: [['aparicao', 1]] }, { p: 1, g: [['srd_fantasma', 1]] }, { p: 1, g: [['reflexo', 2]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 1, musica: 'subsolo', v: 1
  },

  'lug:m2_pegadas/subsolo/abismo': {
    n: 'Sem-Data: a Ponta da Corda Sem Fim', chamada: 'Descer até a ponta da corda', estrato: 'abismo', variante: 'cidade', sociedade: 'corda',
    acesso: { se: { flag: 'amb_sd_pegadas' }, fechado: 'A galeria das pegadas desce em curvas, e as cordas se cruzam, e nenhuma leva a lugar nenhum que se veja. Uma delas, dizem os guias, ainda está esticada. É preciso achar qual.', revela: 'amb_sd_pegadas' },
    txt: {
      desc: 'Num largo de Sem-Data, debaixo das casas invertidas, uma corda grossa sai de um buraco no chão quente e sobe até sumir no teto de pedra, esticada, sem fim para nenhum dos lados. Em volta dela, sentados no chão em roda, os Guardiões da Corda se revezam segurando-a, de nó corrediço no pulso, em silêncio. A corda não se mexe. De vez em quando, uma vez a cada muitos anos, dizem eles, alguém puxa do outro lado.',
      clima: ['Um Guardião passa a corda para o próximo da roda sem soltar um instante.', 'A corda estala, de leve, e a roda inteira prende a respiração.', 'Um velho na roda fala baixinho com a corda, como quem fala com um cavalo.'],
      sentidos: { cheiro: 'cânhamo velho e pedra quente', som: 'nenhum, a não ser a respiração da roda', luz: 'o chão quente, e nada mais' },
      gente: 'Os Guardiões da Corda, em roda, e o Velho Achado, um homem da Borda que não lembra de nada além da corda.'
    },
    pontos: [
      { id: 'pcsf_velho', t: 'Sentar ao lado do Velho Achado', txt: 'Ele não sabe o próprio nome, nem de onde veio, nem quanto tempo faz. Sabe a corda. Sabe cada fio, cada nó, cada vez que ela estalou. Quando vocês perguntam quem puxa do outro lado, ele sorri, pela primeira vez, e diz só que é uma mão firme. "Sem pressa nenhuma", acrescenta. "Como quem sabe que vai chegar." E volta a olhar a corda, como quem olha a porta por onde alguém querido vai entrar.' },
      { id: 'pcsf_segurar', t: 'Segurar a Corda Sem Fim uma noite inteira', uma: 1, teste: { sv: 'sab', cd: 16 }, desc: 'É a iniciação dos Guardiões: segurar a corda uma noite inteira e não soltar quando alguém puxar do outro lado.', ok: { txt: 'A noite é longa, quente e quieta, e a corda não se mexe. Até que, perto do que lá em cima seria a madrugada, ela puxa. Uma vez. De leve. Com uma firmeza que não tem pressa nenhuma, como uma mão que segura a outra no escuro para dizer que está ali. Vocês não soltam. A roda inteira chora, sem som, e o Velho Achado põe no pulso de vocês um nó corrediço.', fx: [{ flag: 'amb_pcsf_guardiao' }, { xp: 200 }] }, falha: { txt: 'No meio da noite, a corda puxa, forte, de repente, e a mão abre sozinha, de susto. A corda escorrega um palmo antes de o Guardião do lado segurar. Ninguém acusa. Mas por dias depois disso, vocês vão esquecer coisas pequenas: um nome, um caminho, uma palavra no meio da frase.', fx: [{ dano: '2d6', t: 'psi' }, { trevas: 1 }] } },
      { id: 'pcsf_coro', t: 'Perguntar à roda o que pensam do Coro dourado', txt: '"Eles esperam alguém que já está vindo", diz uma Guardiã, sem tirar as mãos da corda. "Nós esperamos alguém que ainda não puxou. É diferente." Ela pensa. "Quem já está vindo não precisa que se espere por ele. Vem de qualquer jeito. Quem ainda não puxou, sim. Precisa de alguém na outra ponta." E, mais baixo: "Quando um deles chega perto da corda, a gente pega pedra. Não por ódio. Por cuidado."' },
      { id: 'pcsf_guia', t: 'Pedir aos Guardiões uma corda para andar na cratera', se: { flag: 'amb_pcsf_guardiao' }, fx: [{ flag: 'amb_pcsf_corda' }], txt: 'O Velho Achado corta um pedaço da própria corda, a que ele usa amarrada na cintura, e entrega com as duas mãos. É cânhamo velho, macio de tanta mão, com um nó corrediço na ponta. "Amarrem na cintura quando descerem", diz. "E deixem alguém lá em cima com a outra ponta. Se esquecerem quem são, a corda lembra." E volta para a roda.' }
    ],
    encontros: [{ p: 1, g: [['sombra', 2]] }, { p: 1, g: [['aparicao', 1]] }, { p: 1, g: [['sineiro', 2], ['mago_inimigo', 1]] }],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 1, musica: 'abismo', v: 1
  }
});
