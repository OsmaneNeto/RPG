/* Crônicas de Vaelmor — AMBIENTES AUTORAIS DO REINO DA VIDA, parte 4: o Mundo de Baixo.
   Kundavar, a Cidade dos Anelados (REINOS_BAIXO.cidades.kundavar), entre as raízes da árvore do mundo.
   Cada uma das cinco entradas desce a um bairro diferente da cidade secreta:
     Prisão de Âmbar      -> o Lago das Joias            (o Conselho dos Anéis, a lei do hóspede)
     Bosque dos Enforcados -> o Palácio das Mil Cabeças   (a corte da Rainha e o Ninho)
     O Alambique          -> o Mercado das Taças          (a Taça Funda)
     Roca da Fiandeira    -> a Raiz que Bate
     Pântano de Sangue    -> os Túneis Mornos            (os Ascetas da Cinza Branca)
   Em cada entrada, o subsolo esconde a passagem (ponto "ar"), e o abismo só abre com a flag certa e um teste.
   Regra de camada: este arquivo só chama AMB.registrarMuitos. Flags escritas daqui começam com amb_. */
'use strict';

AMB.registrarMuitos({
  /* =====================================================================
     1. PRISÃO DE ÂMBAR -> O LAGO DAS JOIAS
     ===================================================================== */
  'lug:m2_ambar/subsolo': {
    n: 'As Galerias que Descem',
    chamada: 'Descer às galerias mais velhas',
    variante: 'catacumba',
    txt: {
      desc: 'Abaixo das galerias de visita, a árvore morta guarda as mais velhas: âmbar escuro, quase marrom, com presos de quinhentos anos que já não piscam com os dois olhos, só com um. As galerias sobem e descem pelo tronco como veias, todas para cima, para a luz. Todas menos uma.',
      clima: ['Um preso de quinhentos anos pisca um olho só, devagar.', 'O âmbar aqui é morno, e mais morno quanto mais se desce.', 'Um fio de ar quente vem de baixo, com cheiro de flor e de ovo.'],
      sentidos: { cheiro: 'resina velha, flor e ovo', som: 'o estalo do âmbar e, muito embaixo, água', luz: 'âmbar escuro, que devolve a tocha cor de mel' },
      gente: 'Ninguém vivo. Os carcereiros não descem até aqui: dizem que as galerias velhas mudam de direção.'
    },
    pontos: [
      { id: 'ar', t: 'Seguir a galeria que desce em vez de subir', desc: 'Todas as galerias da árvore sobem para a luz, menos uma, que desce, e que os carcereiros juram que não existe.', teste: { per: 'percepcao', cd: 15 }, ok: { txt: 'No fim de uma galeria comum, o âmbar do chão tem marcas: um rastro largo, liso, sinuoso, de alguma coisa que se arrastou sem pés, muitas vezes. O rastro passa por uma fenda e começa a descer, em espiral. O ar que sobe dali é quente e tem cheiro de lago.', fx: [{ xp: 30 }, { flag: 'amb_kund_ambar' }] }, falha: { txt: 'Todas as galerias sobem. Vocês têm certeza. Quase.' } },
      { id: 'velhos', t: 'Olhar nos olhos os presos mais velhos', txt: 'Eles piscam um olho só, os mais velhos, e piscam todos a mesma coisa, de galeria em galeria, há séculos, para quem passar: curta, longa, curta. Embaixo, não. Embaixo, não. Embaixo, não.' },
      { id: 'resina', t: 'Amolecer o âmbar de um preso com calor', desc: 'O âmbar amolece com calor. O calor, em Aelvarin, é crime.', teste: { per: 'arcanismo', cd: 17 }, ok: { txt: 'Com o calor das mãos, de uma lanterna fechada e de muita paciência, o âmbar de um preso de quinhentos anos amolece no rosto. Ele respira, pela primeira vez em cinco séculos, e o primeiro ar é um grito sem som. Depois, devagar, ele fecha os olhos, os dois, e não abre mais. Morreu em paz, ou dormiu. Os outros presos, em volta, piscam depressa.', fx: [{ xp: 40 }, { trevas: 1 }, { rep: 'vida', v: -1 }] }, falha: { txt: 'O âmbar não amolece, e o calor faz a resina estalar alto, e a árvore morta inteira estala de volta.', fx: [{ dano: '1d6', t: 'fogo' }] }, uma: 1 }
    ],
    encontros: [
      { p: 2, g: [['driade', 2]] },
      { p: 1, g: [['guardiao_seiva', 1]], nv: [4, 10], se: { semFlag: 'imp_vida_morto' } },
      { p: 1, g: [['arvore_desperta', 1], ['driade', 1]] }
    ],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 2
  },
  'lug:m2_ambar/subsolo/abismo': {
    n: 'Kundavar: o Lago das Joias',
    chamada: 'Descer pela galeria em espiral',
    variante: 'cidade',
    txt: {
      desc: 'A espiral termina numa caverna sem teto à vista, onde um lago subterrâneo, liso como vidro, brilha por dentro: no fundo, joias de cabeça, centenas, acesas sozinhas. Nas margens, flores pálidas que só abrem no escuro, e ruas em túneis espirais subindo pelas paredes. Os Anelados vêm beber e se banhar: tronco de gente, do umbigo para baixo corpo de serpente, e na testa uma joia que alumia o caminho.',
      clima: ['Um Anelado desliza para dentro do lago sem fazer onda.', 'Uma flor pálida se abre quando a tocha se afasta.', 'Um sibilo de três tempos atravessa a caverna, e outro responde.'],
      sentidos: { cheiro: 'água parada, flor de escuro e leite de raiz', som: 'sibilos que conversam e água que não pinga', luz: 'das joias, no fundo do lago e nas testas' },
      gente: 'Anelados de escamas verdes e cobre, que olham os de cima com uma educação faminta; criados humanos de olhar baixo, que um dia fugiram do Dízimo; e, nas margens, vendedores de leite de raiz. Aqui a lei é uma só: o hóspede não é comido.'
    },
    acesso: {
      se: { ou: [{ flag: 'amb_kund_ambar' }, { flag: 'amb_vida_piscar' }] },
      teste: { per: 'atletismo', cd: 14 },
      fechado: 'A galeria que desce não se mostra a quem não a procurou. E, achada, é uma espiral de âmbar liso que escorrega como gelo, descendo no escuro: é preciso força e pé firme para chegar inteiro lá embaixo.',
      revela: 'amb_kund_ambar'
    },
    substitui: ['pontos', 'encontros'],
    pontos: [
      { id: 'hospede', t: 'Declarar-se hóspede da Rainha', desc: 'Em Kundavar, quem chega de fora tem duas escolhas: ser hóspede da Rainha Anelada, ou ser outra coisa. O hóspede precisa ser aceito.', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'Um Anelado de escamas de cobre ouve, inclina a cabeça, sibila três vezes e toca a testa de cada um de vocês com a ponta da cauda, morna e seca. Pronto: hóspedes. Os olhares famintos das margens viram olhares educados. — Hóspede sai quando a Rainha deixa — lembra ele, gentil.', fx: [{ flag: 'amb_kund_hospede' }, { rep: 'soc_aneis', v: 1 }, { xp: 30 }] }, falha: { txt: 'O Anelado ouve e não toca ninguém. Só abre a boca, devagar, mais do que uma boca devia abrir, e fecha. Vocês entendem que ainda não são hóspedes.', fx: [{ cond: 'amedrontado' }] } },
      { id: 'sibilo', t: 'Aprender o sibilo de três tempos', desc: 'O sinal do Conselho dos Anéis é um sibilo de três tempos, e a palma da mão mostrada com um anel de três voltas.', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Curto, curto, longo, e a língua no dente. Depois de uma hora vocês sibilam como gente da casa, e uma anciã de escamas brancas responde da água, satisfeita, e mostra a palma: três voltas tatuadas em volta do dedo do meio.', fx: [{ rep: 'soc_aneis', v: 1 }, { flag: 'amb_kund_sibilo' }] }, falha: { txt: 'O sibilo de vocês sai em dois tempos, e no Lago das Joias dois tempos quer dizer outra coisa, mal-educada. Uma família inteira de Anelados vira as costas.' }, uma: 1 },
      { id: 'joia', t: 'Mergulhar atrás de uma joia de cabeça', desc: 'No fundo do lago brilham joias de cabeça, as que os Anelados trazem na testa e que dão vista no escuro. Tirá-las do lago é roubo de morto.', teste: { per: 'atletismo', cd: 16 }, ok: { txt: 'A água é fria como uma faca e funda como um poço. A mão acha uma joia verde, morna, do tamanho de um ovo de pomba, e ela acende mais quando vocês a seguram. Vale uma fortuna em cima. Aqui embaixo, vale uma vida, se alguém viu.', fx: [{ ouro: 20 }, { trevas: 1 }, { rep: 'soc_aneis', v: -1 }] }, falha: { txt: 'O fundo é mais fundo do que parece, e o frio fecha o peito. E, quando vocês sobem, há três cabeças de Anelado na água, perto, olhando.', fx: [{ dano: '1d8', t: 'frio' }, { rep: 'soc_aneis', v: -1 }] }, uma: 1 },
      { id: 'fugitivo', t: 'Falar com um criado humano das margens', desc: 'Os criados humanos do lago são fugitivos do Dízimo que chegaram aqui e ficaram. Ou que foram vendidos para cá.', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'Ele fugiu da Clareira há oito anos e foi achado na trilha do Bosque por alguém que prometeu esconderijo. Aqui embaixo ele não paga Dízimo: serve. Diz que é melhor, e diz isso olhando para as joias do lago, que são frias, e para as testas dos Anelados, que não. Pede que vocês não digam o nome dele lá em cima, para ninguém. Para a mãe, só que está vivo.', fx: [{ xp: 30 }] }, falha: { txt: 'O criado não fala com os de cima. Abaixa os olhos e continua a carregar o leite.' }, uma: 1 },
      { id: 'flores', t: 'Comprar leite de raiz na margem', txt: 'O leite de raiz é branco, grosso, doce de um jeito pesado, e vem numa tigela de casca. Mata a fome por um dia inteiro e deixa a língua dormente. O vendedor Anelado avisa, com cortesia, que não se deve beber mais de uma tigela antes de saber o caminho de volta.', fx: [{ ouro: -0.5 }, { cura: '1d8' }] }
    ],
    encontros: [
      { p: 2, g: [['srd_serpente_venenosa', 3]] },
      { p: 1, g: [['srd_espiao', 2], ['srd_serpente_venenosa', 2]] },
      { p: 1, g: [['guardiao_seiva', 2]], nv: [6, 10], se: { semFlag: 'imp_vida_morto' } }
    ],
    sociedade: 'aneis',
    musica: 'abismo',
    luz: 'penumbra',
    perigo: 2
  },
  'lug:m2_ambar/subsolo/abismo/interior': {
    n: 'A Casa dos Hóspedes',
    chamada: 'Entrar na casa dos hóspedes da Rainha',
    variante: 'salao',
    txt: {
      desc: 'Uma raiz oca do tamanho de um palácio, dividida em quartos de paredes lisas e camas de musgo seco, com tigelas de leite de raiz sempre cheias e frutas que amadurecem no escuro. É confortável, quente, tranquila. Alguns hóspedes estão aqui há décadas, gordos, sorridentes e pálidos, e não se lembram mais do caminho de saída.',
      clima: ['Um hóspede de barba branca ri sozinho de uma piada antiga.', 'Uma tigela vazia se enche enquanto ninguém olha.', 'Uma porta, no fundo, que nenhum hóspede abre.'],
      sentidos: { cheiro: 'musgo, leite e fruta madura', som: 'risos baixos e um sibilo gentil no corredor', luz: 'de fungo azul, macia' },
      gente: 'Hóspedes de todas as terras, que chegaram como vocês e ficaram, e criados Anelados que servem com cortesia e contam os hóspedes toda noite.'
    },
    substitui: ['pontos'],
    pontos: [
      { id: 'velho', t: 'Conversar com o hóspede mais velho', txt: 'Ele chegou há quarenta anos, mercador de Ferro, procurando joias. Foi aceito como hóspede, comeu bem, dormiu bem, e quando pediu para ir embora, a Rainha disse que ainda não. Pediu de novo dez anos depois. Ainda não. Não pede mais. Diz que é feliz, e ri, e vocês percebem que ele não sabe mais o próprio nome.' },
      { id: 'saida', t: 'Pedir licença à Rainha para sair, quando quiserem', desc: 'Em Kundavar, o hóspede sai se a Rainha deixar. É melhor pedir antes de precisar.', teste: { per: 'persuasao', cd: 16 }, ok: { txt: 'O criado Anelado leva o pedido e volta com uma fita de casca trançada em três voltas, que vocês amarram no pulso. Com ela, o hóspede sai quando quiser. Ele avisa, com um sorriso, que a fita é emprestada, e que um dia a Rainha vai pedir alguma coisa em troca.', fx: [{ flag: 'amb_kund_saida' }, { rep: 'soc_aneis', v: 1 }, { xp: 30 }] }, falha: { txt: 'O criado volta e diz, com toda a cortesia: ainda não. Depois enche as tigelas de vocês, para que vocês esperem confortáveis.', fx: [{ cond: 'amedrontado' }] }, uma: 1 },
      { id: 'dormir', t: 'Dormir numa cama de musgo de hóspede', descanso: 'longo', desc: 'Uma noite sem medo, a um preço que ainda não foi dito' },
      { id: 'porta', t: 'Abrir a porta do fundo que nenhum hóspede abre', desc: 'No fundo da casa há uma porta de raiz que nenhum hóspede abre. Os criados não a trancam: não precisam.', teste: { per: 'furtividade', cd: 15 }, ok: { txt: 'Atrás da porta, uma despensa: tigelas, frutas, leite, e, num canto, roupas dobradas com cuidado, de muitos tamanhos e muitas terras, com os bolsos esvaziados. Vocês fecham a porta e decidem não comer mais nada aqui que não tenham visto nascer.', fx: [{ xp: 35 }] }, falha: { txt: 'Um criado Anelado aparece no corredor, sem barulho, e pergunta, gentil, se os hóspedes precisam de alguma coisa.' }, uma: 1 }
    ],
    musica: 'interior',
    luz: 'penumbra',
    perigo: 0
  },

  /* =====================================================================
     2. BOSQUE DOS ENFORCADOS -> O PALÁCIO DAS MIL CABEÇAS
     ===================================================================== */
  'lug:bosque_enforcados/subsolo': {
    n: 'Entre os Pés que Viraram Raiz',
    chamada: 'Descer entre as raízes do Bosque',
    variante: 'raizes',
    txt: {
      desc: 'Por baixo do Bosque, os pés dos enforcados que viraram raiz descem pela terra junto com as raízes de verdade, e é difícil dizer qual é qual. Elas sussurram. Uma das árvores, mais velha, abraçou o seu enforcado há tanto tempo que os dois são uma coisa só, e as raízes dela descem muito mais fundo que as outras, retas, como uma escada.',
      clima: ['Uma raiz que foi pé mexe os dedos.', 'Um sussurro de nome, vindo de dentro da terra.', 'Lá embaixo, longe, uma luz de joia pisca e some.'],
      sentidos: { cheiro: 'terra molhada e flor branca', som: 'sussurros de raiz', luz: 'só a que vocês trouxerem' },
      gente: 'Às vezes, de noite, Podadores que se escondem aqui com machados enrolados em pano, esperando a hora.'
    },
    pontos: [
      { id: 'ar', t: 'Procurar as raízes da árvore que abraçou o enforcado', desc: 'Os fugitivos contam de uma árvore do Bosque que abraçou o seu enforcado com tanta força que as raízes dela descem até outro lugar.', teste: { per: 'sobrevivencia', cd: 14 }, ok: { txt: 'Vocês acham: raízes grossas e retas, descendo como degraus, com um rosto de homem talhado na madeira da primeira, de olhos fechados e sorrindo. Entre os degraus, o ar sobe morno, com cheiro de flor e de leite, e lá embaixo, muito embaixo, alguém canta três notas iguais.', fx: [{ xp: 30 }, { flag: 'amb_kund_bosque' }] }, falha: { txt: 'As raízes se misturam com os pés, os pés com as raízes, e vocês sobem antes de pisar num rosto.' } },
      { id: 'podadores', t: 'Achar o esconderijo dos Podadores', desc: 'Corre que os Podadores, os que dizem que árvore é madeira, guardam machados e pederneiras nas raízes do Bosque.', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'Numa cavidade entre raízes, machados enrolados em pano, potes de óleo, pederneiras e uma folha de casca com um verso: "árvore é madeira, madeira queima". Ao lado, num pote de barro tampado, cinza branca, muito fina, e três traços dela riscados na tampa.', fx: [{ xp: 30 }, { flag: 'amb_vida_podadores' }, { item: 'fogo_alquimico' }] }, falha: { txt: 'Vocês acham só um machado enferrujado e a sensação forte de que alguém, no escuro, prendeu a respiração.' }, uma: 1 },
      { id: 'nomes', t: 'Escutar o que os pés-raiz sussurram', txt: 'Nomes, e não os próprios: os nomes de quem os entregou. O delator do fugitivo ganha isenção, diz a lei. Aqui embaixo, os pés-raiz repetem o nome do delator, um por um, sem parar, como quem reza.' }
    ],
    encontros: [
      { p: 2, g: [['aranha_gigante', 2]] },
      { p: 1, g: [['arvore_desperta', 1]] },
      { p: 1, g: [['srd_serpente_venenosa', 2]] }
    ],
    musica: 'subsolo',
    luz: 'trevas',
    perigo: 2
  },
  'lug:bosque_enforcados/subsolo/abismo': {
    n: 'Kundavar: o Palácio das Mil Cabeças',
    chamada: 'Descer pela escada de raízes',
    variante: 'cidade',
    txt: {
      desc: 'A escada de raízes desce até um palácio entalhado dentro de uma raiz oca do tamanho de uma montanha virada. Todas as paredes, todos os arcos, todas as colunas são relevos de serpentes de muitas cabeças, enroladas umas nas outras, e as cabeças olham todas para o mesmo ponto, no fundo. A corte da Rainha Anelada desliza pelos salões em silêncio, de joia na testa, e o palácio inteiro cheira a flor, a ovo e a mel.',
      clima: ['Um sibilo de três tempos ecoa nos arcos, e os relevos parecem responder.', 'Uma Cabeça do Conselho passa, de anéis de ouro na cauda.', 'Atrás de uma cortina de raiz trançada, três notas iguais, cantadas.'],
      sentidos: { cheiro: 'flor, ovo e mel', som: 'sibilos, caudas no chão polido e um canto de três notas', luz: 'das joias de testa e de fungos azuis nas cornijas' },
      gente: 'A corte do Conselho dos Anéis: Escamas, que são humanos com escamas na nuca; Anéis; as Cabeças; e, no fundo de tudo, a Rainha Vashura, anciã de corpo de serpente e tronco de mulher, de joia vermelha na testa, maternal e paciente.'
    },
    acesso: {
      se: { ou: [{ flag: 'amb_kund_bosque' }, { flag: 'amb_vida_podadores' }] },
      teste: { per: 'atletismo', cd: 15 },
      fechado: 'As raízes do Bosque descem por toda parte, e só uma leva a algum lugar. É preciso achar a árvore que abraçou o enforcado, e depois descer a escada de raízes, retas e escorregadias, sem cair no escuro.',
      revela: 'amb_kund_bosque'
    },
    substitui: ['pontos', 'encontros'],
    pontos: [
      { id: 'rainha', t: 'Pedir audiência à Rainha Anelada', desc: 'A Rainha Vashura recebe quem os Anéis apresentam. Ela oferece joias de cabeça, venenos, seiva e caminhos. Ela cobra.', teste: { per: 'persuasao', cd: 16 }, ok: { txt: 'Ela recebe vocês enrolada num estrado de raiz, como uma avó num banco, e pergunta pela viagem, pela comida, se dormiram bem. Ouve tudo. Diz que gosta de gente de cima que desce sem ser empurrada. Oferece o que tem: joias, venenos, o caminho secreto até o coração da árvore. E pede, como quem pede um favor pequeno, que um de vocês carregue um ovo de ouro por uma lua.', fx: [{ rep: 'soc_aneis', v: 1 }, { xp: 40 }, { flag: 'amb_kund_rainha' }] }, falha: { txt: 'Uma Cabeça do Conselho diz que a Rainha está descansando, e que hóspedes esperam. Vocês esperam. Ela continua descansando.' }, uma: 1 },
      { id: 'ovo', t: 'Aceitar carregar um ovo de ouro por uma lua', se: { flag: 'amb_kund_rainha' }, mostrar: 'Só a Rainha oferece os ovos', txt: 'O ovo é pesado como uma pedra e morno como um bicho, do tamanho de um punho fechado, de ouro liso. Ele é amarrado junto do corpo, por baixo da roupa, e a pele em volta dele fica com escamas finas em três dias. À noite, ele bate, devagar, no compasso de alguma coisa muito longe e muito embaixo.', fx: [{ flag: 'amb_kund_ovo' }, { rep: 'soc_aneis', v: 2 }, { trevas: 1 }] },
      { id: 'veneno', t: 'Beber o veneno da iniciação dos Anéis', desc: 'A iniciação do Conselho dos Anéis para quem não é Anelado é beber o veneno e sobreviver. Quem sobrevive ganha escamas na nuca.', teste: { sv: 'con', cd: 16 }, ok: { txt: 'O veneno queima de dentro para fora, e por uma noite inteira vocês sonham com escamas, com ovos, com uma voz muito velha que conta até três. De manhã, na nuca, uma faixa de escamas verdes, finas, frias. Os Anelados da corte passam a cumprimentar vocês primeiro.', fx: [{ flag: 'amb_kund_escamas' }, { rep: 'soc_aneis', v: 2 }, { xp: 50 }, { trevas: 1 }] }, falha: { txt: 'O veneno derruba. Vocês acordam dois dias depois, num quarto de hóspede, sem escamas, com o corpo inteiro doendo e uma criada Anelada sorrindo ao lado da cama: quase.', fx: [{ dano: '3d6', t: 'ven' }, { cond: 'envenenado' }, { dias: 2 }] }, uma: 1 },
      { id: 'relevos', t: 'Contar as cabeças das serpentes dos relevos', desc: 'Todos os relevos do palácio são de serpentes de muitas cabeças. Os mais antigos estão no fundo, perto do estrado da Rainha.', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'Quanto mais antigo o relevo, menos cabeças. Os mais novos têm sete, nove, doze. Os mais antigos, lá no fundo, têm três, e sobre as três cabeças há sempre a mesma coisa talhada: um sol. E todas as cabeças de todos os relevos do palácio, novas e velhas, olham para baixo.', fx: [{ xp: 40 }] }, falha: { txt: 'Cabeças, cabeças, cabeças. Depois de um tempo, vocês sentem que são elas que estão contando vocês.' }, uma: 1 },
      { id: 'ninho', t: 'Espiar pela cortina de raiz trançada', txt: 'Atrás da cortina, um bojo de raiz trançada, como um ninho de pássaro do tamanho de um salão, e no meio, sobre palha dourada, ovos de ouro do tamanho de gente encolhida. Em volta, fiéis de olhos de ouro pintados sobre as pálpebras cantam três notas iguais, sem parar. Um deles diz, baixo: — Ele vê. — E os outros respondem: — E pesa, e cura. — Os Anelados da corte que passam abaixam a cabeça diante da cortina, como diante da Rainha.' }
    ],
    encontros: [
      { p: 2, g: [['srd_espiao', 2], ['srd_serpente_venenosa', 2]] },
      { p: 1, g: [['srd_serpente_venenosa', 4]] },
      { p: 1, g: [['srd_assassino', 1], ['srd_espiao', 2]], nv: [8, 10] },
      { p: 1, g: [['srd_hidra', 1]], nv: [8, 10] }
    ],
    sociedade: 'aneis',
    musica: 'abismo',
    luz: 'penumbra',
    perigo: 2
  },
  'lug:bosque_enforcados/subsolo/abismo/interior': {
    n: 'O Salão do Conselho dos Anéis',
    chamada: 'Entrar no salão do Conselho',
    variante: 'salao',
    txt: {
      desc: 'Uma câmara redonda no coração do palácio, de bancos em anel cavados na raiz, um acima do outro, onde o Conselho dos Anéis se reúne enrolado em três voltas: as Escamas no anel de baixo, os Anéis no do meio, as Cabeças no de cima. No centro, vazio, um estrado de três serpentes enroladas num ovo de ouro, de madeira escura polida por mil anos de caudas.',
      clima: ['Uma sessão do Conselho em sibilos, sem uma palavra.', 'Uma Escama humana, de nuca verde, toma notas numa casca.'],
      sentidos: { cheiro: 'madeira polida e mel', som: 'sibilos que discutem', luz: 'de joias de testa, em anéis' },
      gente: 'Os três anéis do Conselho e, às vezes, a própria Rainha, que escuta tudo de olhos fechados e decide com um só sibilo.'
    },
    substitui: ['pontos'],
    pontos: [
      { id: 'sessao', t: 'Assistir a uma sessão do Conselho', desc: 'As sessões do Conselho são em sibilo. Quem sabe o sibilo de três tempos entende metade.', teste: { per: 'intuicao', cd: 15 }, ok: { txt: 'Discutem preços: de seiva, de joias, de gente de cima. E discutem, com carinho, como quem fala de um avô doente, de alguém que dorme embaixo de tudo e que vai acordar com fome. Falam do dia em que ele acordar como de uma festa. Uma Escama humana anota tudo e, quando vê que vocês entendem, sorri.', fx: [{ xp: 40 }] }, falha: { txt: 'Sibilos, longos e curtos, e a sensação de que a conversa é sobre vocês, e de que o preço é bom.' }, uma: 1 },
      { id: 'escama', t: 'Conversar com uma Escama humana', txt: 'Ela era de Folhavelha, foi servir na capital, fugiu da capital e desceu. Bebeu o veneno e sobreviveu. Tem escamas até as orelhas. Diz que aqui embaixo ninguém conta os anos dela, e que a Rainha a chama de filha. Diz que, quando o de baixo acordar, os de escama vão ser os primeiros a ver. Diz isso feliz.' },
      { id: 'sinal', t: 'Mostrar a palma com o sinal das três voltas', se: { ou: [{ flag: 'amb_kund_sibilo' }, { flag: 'amb_kund_escamas' }] }, mostrar: 'Vocês ainda não sabem os sinais dos Anéis', txt: 'O anel de baixo do Conselho inteiro mostra a palma de volta. Um Anel do meio desce, enrolado, e oferece, como presente de iniciado, um frasco de veneno de Anelado diluído, que cura o que outros venenos fazem.', fx: [{ item: 'antidoto' }, { rep: 'soc_aneis', v: 1 }] }
    ],
    musica: 'palacio',
    luz: 'penumbra',
    perigo: 0
  },

  /* =====================================================================
     3. O ALAMBIQUE -> O MERCADO DAS TAÇAS
     ===================================================================== */
  'lug:m2_alambique/subsolo': {
    n: 'A Adega dos Barris que Não Acabam',
    chamada: 'Descer à adega do Alambique',
    variante: 'porao',
    txt: {
      desc: 'Debaixo das caldeiras, uma adega de raiz onde os barris de seiva pronta esperam a carroça da capital. Os mais velhos, do fundo, os destiladores chamam de barris que não acabam: tiram e tiram, e eles nunca esvaziam. Ninguém pergunta. No chão, debaixo de cada um deles, há um tubo fino de madeira viva que entra na terra.',
      clima: ['Um barril do fundo borbulha, como quem é enchido.', 'Um tubo no chão pulsa, quente.', 'O cheiro aqui não é de pão: é de pedra e de ovo.'],
      sentidos: { cheiro: 'seiva, pedra e ovo', som: 'o borbulhar das caldeiras, em cima, e um gorgolejar embaixo', luz: 'de lanterna de vaga-lume, fraca' },
      gente: 'Um criado humano que conta os barris e um destilador élfico que desce uma vez por dia e não olha para o fundo.'
    },
    pontos: [
      { id: 'ar', t: 'Seguir o tubo de um barril que não acaba', desc: 'Debaixo dos barris que não acabam há tubos de madeira viva que entram na terra. Ninguém do Alambique os plantou.', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'O tubo desce pela terra até uma laje de raiz, e a laje tem um puxador em forma de serpente. Por baixo dela, uma escada estreita, e um cheiro de feira, de gente, de seiva fresca e de dinheiro. Os barris não acabam porque alguém, lá embaixo, enche. E cobra de alguém.', fx: [{ xp: 30 }, { flag: 'amb_kund_alambique' }] }, falha: { txt: 'O tubo some na terra dura, e o destilador élfico, na escada, pergunta o que vocês estão fazendo no fundo da adega.' } },
      { id: 'gosto', t: 'Provar a seiva de um barril que não acaba', txt: 'Não tem gosto de pão, nem de leite, nem de dia de sol. Tem gosto de pedra molhada e de ovo, e no fundo, muito no fundo, de outra coisa, antiga, que a língua não reconhece e o corpo inteiro reconhece. As feridas fecham. A vontade de descer fica.', fx: [{ cura: '2d6' }, { trevas: 1 }] },
      { id: 'criado', t: 'Perguntar ao criado que conta os barris', txt: 'Ele conta trinta e um barris todo dia, e todo dia são trinta e um, e todo dia saem cinco para a capital. Faz as contas para vocês, nos dedos, e chega no mesmo número: alguém enche cinco barris por noite. Ele diz que não quer saber quem. Diz isso duas vezes.' }
    ],
    encontros: [
      { p: 2, g: [['guardiao_seiva', 1]], nv: [4, 10], se: { semFlag: 'imp_vida_morto' } },
      { p: 1, g: [['sacerdote_seiva', 1], ['driade', 1]], se: { semFlag: 'imp_vida_morto' } },
      { p: 1, g: [['srd_rato_gigante', 4]] }
    ],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 1
  },
  'lug:m2_alambique/subsolo/abismo': {
    n: 'Kundavar: o Mercado das Taças',
    chamada: 'Descer pela laje do puxador de serpente',
    variante: 'cidade',
    txt: {
      desc: 'Uma caverna larga de teto baixo, cheia de bancas de raiz e de pingos: dos tubos do teto, que vêm do Alambique, pinga seiva em taças, e a seiva é vendida ali mesmo, ao copinho, ao jarro, ao barril. Vende-se aqui tudo o que se tira dos canais e das caldeiras: anos em garrafa, joias de cabeça, veneno de Anelado, ovos de serpente. E gente: numa banca do fundo, fugitivos do Dízimo, acorrentados pelo tornozelo, esperando quem pague mais.',
      clima: ['Um pingo de seiva cai do teto numa taça, e três compradores estendem a mão.', 'Uma taça de casca de boca para baixo pendurada sobre as melhores bancas.', 'Um caçador élfico do Pouso, sem o manto, regateia um fugitivo.'],
      sentidos: { cheiro: 'seiva, ovo e dinheiro', som: 'regateio no ouvido, pingos e correntes', luz: 'de lanternas tapadas e joias à venda' },
      gente: 'Anelados vendedores, humanos que bebem seiva roubada e têm cara de moços, caçadores do Dízimo à paisana e, no meio de tudo, a gente da Taça Funda, que não manda em nada e recebe de todos.'
    },
    acesso: {
      se: { ou: [{ flag: 'amb_kund_alambique' }, { flag: 'amb_vida_copinho' }] },
      teste: { per: 'enganacao', cd: 13 },
      fechado: 'Debaixo dos barris que não acabam há uma laje com um puxador de serpente, e quem não sabe que ela existe não a vê. Quem sabe ainda precisa passar pelo vigia da escada, que só abre para quem pede, do jeito certo, um copinho de casca.',
      revela: 'amb_kund_alambique'
    },
    substitui: ['pontos', 'encontros'],
    pontos: [
      { id: 'copinho', t: 'Pedir um copinho de casca à gente da Taça Funda', desc: 'A Taça Funda não tem banca: tem gente em todas as bancas. O sinal é pedir um copinho de casca. A iniciação é beber seiva roubada e passar a noite acordado.', teste: { sv: 'con', cd: 14 }, ok: { txt: 'Vocês bebem e não dormem. A noite inteira, de olhos abertos, ouvindo o mercado regatear, e de manhã a gente da Taça Funda sabe o nome de vocês, a dívida de vocês e o tamanho da bolsa de vocês. Agora vocês são clientes. Na Taça Funda, é a mesma coisa que amigos.', fx: [{ rep: 'soc_taca', v: 2 }, { cura: '2d8' }, { trevas: 1 }] }, falha: { txt: 'Vocês dormem no meio da noite, de cara na banca, e acordam com a bolsa mais leve e um copinho de casca vazio na mão, como recibo.', fx: [{ ouro: -3 }, { rep: 'soc_taca', v: 1 }] }, uma: 1 },
      { id: 'seiva', t: 'Comprar um jarro pequeno de seiva roubada', txt: 'Um jarro do tamanho de uma mão, lacrado com cera roubada do Alambique, com o selo do mastodonte por cima. Cada gole devolve uns dias, fecha uma ferida, apaga uma ruga. O vendedor jura que é dos canais da capital. O cheiro diz que é de mais embaixo.', fx: [{ ouro: -6 }, { item: 'pocao' }, { trevas: 1 }] },
      { id: 'veneno', t: 'Comprar veneno de Anelado diluído', txt: 'O veneno de Anelado cura ou mata, diz a vendedora, depende de quanto. Ela dilui na frente de vocês, gota a gota, numa água de raiz, até ficar do jeito que cura veneno de qualquer outro bicho. Cobra caro, e dá conselho de graça: nunca beber puro, nunca beber dois, nunca beber de mão de Anelado.', fx: [{ ouro: -3 }, { item: 'antidoto' }] },
      { id: 'fugitivos', t: 'Seguir a fila dos fugitivos acorrentados', desc: 'Na banca do fundo, fugitivos do Dízimo esperam comprador. Ninguém no mercado diz de onde eles vêm.', teste: { per: 'furtividade', cd: 15 }, ok: { txt: 'Eles vêm de cima, da bodega escondida entre o Bosque e a Clareira, e de outras como ela: gente que fugiu e pediu esconderijo a quem vende seiva. Quando a seiva falta, a senhora de cara de moça que manda na Taça Funda paga o barril com eles, e os caçadores do Pouso compram de volta, em folha dourada. Vocês veem a senhora contar o dinheiro. Ela vê vocês vendo, e sorri.', fx: [{ xp: 45 }, { flag: 'amb_kund_cidra' }, { rep: 'soc_taca', v: -1 }] }, falha: { txt: 'Um Anelado grande se põe entre vocês e a banca do fundo, educado, enorme, e pergunta se os hóspedes procuram alguma coisa que se possa vender.' }, uma: 1 },
      { id: 'libertar', t: 'Comprar a liberdade de um fugitivo', txt: 'Uma moça de cabelo branco e vinte anos, que fugiu da Clareira do Dízimo. Vocês pagam o preço do caçador, mais o da Taça Funda, e tiram a corrente com as próprias mãos. Ela não agradece: pergunta se vocês vão vendê-la também. Quando entende que não, senta no chão do mercado e não consegue levantar por muito tempo.', fx: [{ ouro: -12 }, { rep: 'povo', v: 2 }, { rep: 'soc_taca', v: 1 }, { xp: 40 }] },
      { id: 'olhos', t: 'Reparar no comprador de olhos pintados', txt: 'Um homem de manto bom, com olhos de ouro pintados sobre as pálpebras, compra jarros de sangue de banca em banca, e a gente da Taça Funda vende para ele sorrindo, e depois, quando ele vira as costas, cospe no chão. Vende para os dois lados de tudo, a Taça Funda. Para quem paga.' }
    ],
    encontros: [
      { p: 2, g: [['srd_espiao', 2]] },
      { p: 2, g: [['bandido', 3], ['capitao_bandido', 1]] },
      { p: 1, g: [['l_bodega_cacador', 2]] },
      { p: 1, g: [['srd_serpente_venenosa', 3]] }
    ],
    sociedade: 'taca',
    musica: 'abismo',
    luz: 'penumbra',
    perigo: 2
  },
  'lug:m2_alambique/subsolo/abismo/interior': {
    n: 'A Taça Funda',
    chamada: 'Entrar na Taça Funda',
    variante: 'taverna',
    txt: {
      desc: 'Atrás das bancas, uma taverna cavada na raiz, com uma taça de casca enorme pendurada de boca para baixo sobre o balcão, e embaixo dela a dona: uma humana velha com cara de moça, de pele lisa demais e mãos de avó, que bebe seiva roubada há mais anos do que confessa. Ela serve, empresta, compra e vende, e anota tudo de cabeça.',
      clima: ['A dona ri de uma piada que ninguém contou.', 'Um caçador do Pouso e um fugitivo bebem na mesma mesa, sem saber.', 'Uma bolsa de folha dourada muda de mão por baixo da mesa.'],
      sentidos: { cheiro: 'seiva quente e perfume de flor de carne', som: 'cochichos e moedas', luz: 'de lanterna tapada, dourada' },
      gente: 'A dona da Taça Funda, generosa com quem paga, e os clientes dela, que vêm de cima e de baixo e não perguntam uns aos outros de onde.'
    },
    substitui: ['pontos'],
    pontos: [
      { id: 'cidra', t: 'Sentar com a dona da Taça Funda', desc: 'A dona da Taça Funda oferece seiva, rotas pela floresta e notícias dos Mordomos. Cobra em ouro, em anos ou em gente.', teste: { per: 'persuasao', cd: 14 }, ok: { txt: 'Ela gosta de vocês, ou do que vocês carregam. Conta que os Mordomos vão dobrar a lista da Clareira na próxima colheita, que o Pouso vai soltar as corujas na lua cheia e que há uma trilha pelo Raizal que nenhum caçador conhece. Cobra uma moeda por notícia, e dá a última de graça: que vocês não confiem nela.', fx: [{ ouro: -3 }, { rep: 'soc_taca', v: 1 }, { flag: 'amb_vida_rotas' }, { xp: 25 }] }, falha: { txt: 'Ela sorri, serve, cobra e não conta nada que valha. Na Taça Funda, quem chega sem saber o que perguntar paga para aprender.', fx: [{ ouro: -1 }] }, uma: 1 },
      { id: 'anos', t: 'Pagar a dona com um ano de vida', desc: 'Na Taça Funda, um ano de estrangeiro vale mais que ouro. A dona tem um espinho de medir debaixo do balcão.', teste: { sv: 'con', cd: 12 }, ok: { txt: 'O espinho bebe, e vocês sentem um ano sair pelo pulso como um fio puxado. Os cabelos de quem pagou ganham fios brancos. A dona sorri, guarda o espinho num tubinho e, a partir de hoje, chama vocês pelo primeiro nome.', fx: [{ cond: 'envelhecido', em: 'escolher' }, { rep: 'soc_taca', v: 2 }, { ouro: 15 }] }, falha: { txt: 'O espinho bebe mais do que devia, e a dona tira depressa, com uma pena que parece verdadeira. Paga mesmo assim.', fx: [{ cond: 'envelhecido', em: 'escolher' }, { cond: 'exausto', em: 'escolher' }, { ouro: 10 }] }, uma: 1 },
      { id: 'segredo', t: 'Dizer à dona o que vocês viram na banca do fundo', se: { flag: 'amb_kund_cidra' }, mostrar: 'Vocês ainda não sabem de onde vêm os fugitivos da banca', txt: 'Ela não para de sorrir. — Quando a seiva falta, alguém paga o barril — diz. — Eu pago com quem pediu esconderijo a quem não devia. Vocês preferem que eu pague com vocês? — Depois serve três copinhos, por conta da casa, e diz que é bom ter clientes que sabem das coisas: duram mais.', fx: [{ rep: 'soc_taca', v: -1 }, { trevas: 1 }] },
      { id: 'pausa', t: 'Beber devagar num canto e não pensar em nada', descanso: 'curto', desc: 'Descanso curto' }
    ],
    musica: 'taverna',
    luz: 'penumbra',
    perigo: 0
  },

  /* =====================================================================
     4. ROCA DA FIANDEIRA -> A RAIZ QUE BATE
     ===================================================================== */
  'lug:roca_fiandeira/subsolo': {
    n: 'O Poço da Roda',
    chamada: 'Descer ao poço debaixo da roda',
    variante: 'raizes',
    txt: {
      desc: 'Debaixo da torre em espiral, onde a roda de fiar não para, há um poço de raiz, redondo, que desce reto para o escuro, e pelo poço descem fios brancos, finos como cabelo, que vêm de cima, da roda, e somem lá embaixo. O som da roda aqui é mais alto, como se o poço fosse a caixa de uma viola. No fundo da parede, cascas desfiadas, só a forma, sem nada dentro.',
      clima: ['Tec, tec, tec, por cima, e o fio branco estremece.', 'Uma casca desfiada cai do alto, leve como pena.', 'O ar sobe morno do fundo do poço, batendo.'],
      sentidos: { cheiro: 'lã velha e seiva', som: 'a roda de fiar, enorme, e uma batida mais funda', luz: 'nenhuma; os fios brancos brilham um pouco' },
      gente: 'Ninguém desce. Nas paredes do poço, marcas de unha de quem tentou subir.'
    },
    pontos: [
      { id: 'ar', t: 'Descer pelo poço da roda, seguindo os fios', desc: 'Os fios brancos que descem da roda passam pelo poço e somem lá embaixo. O poço não tem degrau nem corda.', teste: { per: 'atletismo', cd: 15 }, ok: { txt: 'Mão na raiz, pé na raiz, e os fios brancos roçando o rosto, mornos, como cabelo de gente. Depois de muito tempo, o poço se abre num vazio enorme, e os fios descem pelo vazio até se enrolar em alguma coisa que bate: uma raiz da grossura de uma torre, descendo pela escuridão. Vocês sabem agora o caminho, e voltam para respirar.', fx: [{ xp: 35 }, { flag: 'amb_kund_roca' }] }, falha: { txt: 'A raiz escorrega, e vocês sobem de volta com as mãos esfoladas e um fio branco enrolado no pulso, que se desfaz quando vocês tentam tirar.', fx: [{ dano: '1d6', t: 'cont' }] } },
      { id: 'cascas', t: 'Examinar as cascas desfiadas do fundo', desc: 'No fundo da parede do poço há cascas vazias, desfiadas, só a forma de gente, sem nada dentro.', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Cada casca desfiada tem, ainda presa, a fita da família, e na fita, um nome que o grupo talvez tenha ouvido sussurrar nas praças. Lá em cima, nas árvores das aldeias, uma casca a menos sussurra ao anoitecer. Aqui embaixo, ninguém sussurra nada.', fx: [{ xp: 25 }] }, falha: { txt: 'A casca se desfaz em fio quando vocês tocam, e o fio sobe, devagar, de volta para a roda.' }, uma: 1 },
      { id: 'cortar', t: 'Cortar um fio branco', desc: 'Os fios que descem da roda são finos, mornos, e esticados como corda de viola.', teste: { sv: 'sab', cd: 14 }, ok: { txt: 'A lâmina passa e o fio parte com uma nota aguda, que sobe pelo poço até a roda. Lá em cima, a roda para. Uma vez. Depois volta, mais depressa, e um fio novo desce pelo poço para tomar o lugar do outro. Em algum lugar, alguém recebeu de volta um dia.', fx: [{ xp: 30 }] }, falha: { txt: 'O fio não parte: enrola na lâmina e puxa, e por um instante alguém do grupo sente a idade escorrer pelo braço.', fx: [{ cond: 'envelhecido' }] }, uma: 1 }
    ],
    encontros: [
      { p: 2, g: [['aranha_gigante', 2]] },
      { p: 1, g: [['driade', 2]] },
      { p: 1, g: [['srd_enxame_morcegos', 2]] }
    ],
    musica: 'subsolo',
    luz: 'trevas',
    perigo: 2
  },
  'lug:roca_fiandeira/subsolo/abismo': {
    n: 'Kundavar: a Raiz que Bate',
    chamada: 'Descer pelos fios até a raiz que bate',
    variante: 'templo',
    txt: {
      desc: 'No meio de Kundavar, atravessando a cidade de cima a baixo como uma coluna, passa a raiz do coração da árvore: grossa como uma torre, morna, viva, batendo uma vez a cada dez respirações, tão forte que as ruas espirais em volta dela tremem. Os fios brancos que descem da Roca se enrolam nela como faixas num braço ferido. Ela não para aqui. Continua descendo para o escuro, e ninguém de Kundavar desce atrás.',
      clima: ['A raiz bate, e todas as joias de testa da cidade piscam juntas.', 'Um peregrino Anelado enrolado na raiz, de olhos fechados, escutando.', 'Lá embaixo, depois da última rua, a raiz some num escuro quente.'],
      sentidos: { cheiro: 'seiva quente, lã e pedra', som: 'a batida, enorme, por dentro de tudo', luz: 'joias de testa em volta da raiz, como velas num altar' },
      gente: 'Peregrinos Anelados que vêm de toda Kundavar ouvir a raiz, enrolados nela em três voltas, e guardiões do Conselho que não deixam ninguém descer além da última rua.'
    },
    acesso: {
      se: { flag: 'amb_kund_roca' },
      teste: { per: 'atletismo', cd: 16 },
      fechado: 'Debaixo da Roca, os fios brancos descem por um poço sem degrau, e o poço se abre num vazio. Só quem já desceu uma vez sabe que os fios aguentam o peso de uma pessoa, e mesmo sabendo é preciso coragem nos braços.',
      revela: 'amb_kund_roca'
    },
    substitui: ['pontos', 'encontros'],
    pontos: [
      { id: 'escutar', t: 'Enrolar-se na raiz com os peregrinos e escutar', desc: 'Os peregrinos Anelados se enrolam na raiz em três voltas e ficam horas escutando. Os humanos fazem o que podem com os braços.', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'De braços em volta da raiz, de ouvido colado, vocês ouvem a batida, e entre uma batida e outra, mais fundo, outra, mais lenta, muito mais lenta, que a raiz segue como um filho segue o passo do pai. Um peregrino de escamas brancas abre os olhos, vê o que vocês ouviram, e sorri com uma alegria de quem espera uma visita.', fx: [{ xp: 40 }, { rep: 'soc_aneis', v: 1 }] }, falha: { txt: 'A batida entra pelos braços e desarruma o coração. Vocês soltam a raiz com o peito dando saltos fora do compasso.', fx: [{ dano: '1d8', t: 'psi' }] }, uma: 1 },
      { id: 'fios', t: 'Seguir com os olhos os fios brancos na raiz', txt: 'Eles vêm de cima, da Roca, e se enrolam na raiz, volta por volta, como faixas, e vão descendo com ela para o escuro. Os Anelados dizem que são fios de anos, que lá em cima alguém fia os anos dos homens e manda para baixo, para a raiz beber, e que a raiz bebe e leva para baixo, para quem tem fome.' },
      { id: 'descer', t: 'Descer pela raiz além da última rua', desc: 'Depois da última rua de Kundavar a raiz continua descendo para um escuro quente, e os guardiões do Conselho não deixam ninguém passar.', teste: { per: 'furtividade', cd: 17 }, ok: { txt: 'Vocês passam pelos guardiões e descem, agarrados à raiz, até onde o escuro fica quente como o lado de dentro de uma boca. Ali, embaixo, a raiz entra num vão onde a madeira acaba e começa outra coisa, lisa, que brilha como escama dourada ao lado da luz. Vocês não descem mais. Quando sobem, ninguém diz nada por muito tempo, e um de vocês reza baixo para um deus qualquer.', fx: [{ xp: 70 }, { flag: 'amb_kund_escama' }] }, falha: { txt: 'Um guardião do Conselho se desenrola na frente de vocês, enorme, e diz, com uma cortesia que é ameaça: abaixo daqui, só quem é chamado.', fx: [{ cond: 'amedrontado' }, { rep: 'soc_aneis', v: -1 }] }, uma: 1 },
      { id: 'caminho', t: 'Pedir aos Anéis o caminho até o coração da árvore', se: { rep: ['soc_aneis', '>=', 2] }, mostrar: 'Os Anéis ainda não confiam o bastante em vocês', txt: 'Um Anel do Conselho mostra, na raiz, uma fenda que só se abre com o sibilo de três tempos, e por dentro dela uma escada em espiral que sobe, por dentro da raiz, até o coração de Coração-de-Seiva. É o único caminho até lá que não passa por nenhum guarda élfico. — A Rainha empresta — diz. — Um dia ela cobra.', fx: [{ flag: 'amb_kund_caminho_coracao' }, { xp: 40 }] }
    ],
    encontros: [
      { p: 2, g: [['guardiao_seiva', 2]], nv: [6, 10], se: { semFlag: 'imp_vida_morto' } },
      { p: 1, g: [['srd_monte_rastejante', 1]], nv: [6, 10] },
      { p: 1, g: [['aranha_gigante', 3]] },
      { p: 1, g: [['srd_arvore_ancia', 1]], nv: [8, 10] }
    ],
    sociedade: 'aneis',
    musica: 'abismo',
    luz: 'penumbra',
    perigo: 3
  },
  'lug:roca_fiandeira/subsolo/abismo/interior': {
    n: 'O Santuário da Batida',
    chamada: 'Entrar no santuário cavado na raiz',
    variante: 'nave',
    txt: {
      desc: 'Um santuário cavado dentro da raiz que bate, onde a batida se sente nos pés, nas mãos e nos dentes. As paredes contam o Batimento do Mar de Seiva como os Anelados contam: do ponto de vista da corda. A Serpente aparece enrolada na Montanha Verde, puxada pelos deuses de um lado e pelos Sem-Taça do outro, e em cada cena os olhos dela estão abertos, e lembram.',
      clima: ['A batida faz cair poeira de seiva do teto, dourada.', 'Uma sacerdotisa Anelada canta, sem palavras, no compasso da raiz.'],
      sentidos: { cheiro: 'seiva quente e incenso de raiz', som: 'a batida e um canto sem palavras', luz: 'de joias embutidas nos olhos das serpentes talhadas' },
      gente: 'Uma sacerdotisa Anelada velha, de escamas quase brancas, e os peregrinos que vêm ouvir o mito contado do lado certo, como eles dizem.'
    },
    substitui: ['pontos'],
    pontos: [
      { id: 'mito', t: 'Ouvir o Batimento contado do lado da corda', desc: 'A sacerdotisa conta o mito do Batimento do Mar de Seiva como os Anelados contam, para quem pedir com respeito.', teste: { per: 'religiao', cd: 13 }, ok: { txt: 'Os deuses puxaram a cauda, os Sem-Taça puxaram as cabeças, e a corda era viva, e doeu. O veneno que saiu do mar primeiro, diz ela, não era do mar: era da corda, que sangrou. E a taça que Ishvel roubou, no fim, não saiu do mar: saiu do ovo que a corda guardava. Ela conta isso sem raiva, como quem conta uma dívida antiga que um dia vai ser paga.', fx: [{ xp: 40 }] }, falha: { txt: 'A sacerdotisa conta, mas em sibilo, e vocês só entendem que a história é a mesma, e que não é.' }, uma: 1 },
      { id: 'olhos', t: 'Tocar os olhos de joia das serpentes talhadas', txt: 'São joias de cabeça de verdade, de Anelados que morreram velhos, embutidas nos olhos das serpentes talhadas para que o mito continue a ser visto. Mornas. Quando vocês tocam, a batida da raiz parece vir um instante antes do que devia, como quem se assusta.' },
      { id: 'oferenda', t: 'Deixar uma oferenda no pé da raiz', txt: 'No pé da raiz, dentro do santuário, há oferendas dos peregrinos: leite de raiz, flores de escuro, cascas de ovo de serpente. Nenhuma oferenda é de ouro. A sacerdotisa explica que ouro, aqui, é o que se recebe, não o que se dá.', fx: [{ ouro: -0.5 }, { cond: 'abencoado' }] }
    ],
    musica: 'templo',
    luz: 'penumbra',
    perigo: 0
  },

  /* =====================================================================
     5. PÂNTANO DE SANGUE -> OS TÚNEIS MORNOS
     ===================================================================== */
  'lug:m2_pantano_sangue/subsolo': {
    n: 'A Lama de Baixo',
    chamada: 'Descer por baixo da lama quente',
    variante: 'gruta',
    txt: {
      desc: 'Por baixo da baixada, a lama vermelha escorre por fendas para dentro de túneis quentes, e os túneis são vermelhos até onde a tocha alcança. O calor aqui é de corpo, úmido, e a lama do chão borbulha devagar. Nas paredes, ninhos de barro moles, abertos, de onde saíram coisas do tamanho de um cão.',
      clima: ['Um ninho de barro se abre sozinho, com um barulho molhado.', 'A lama do chão sobe pelos tornozelos, morna.', 'Longe, um tambor de cintura bate duas vezes.'],
      sentidos: { cheiro: 'ferro, barro e carne passada', som: 'borbulhar, e de vez em quando duas batidas de tambor', luz: 'vermelha, das fendas de lama' },
      gente: 'Ninguém vivo, a não ser, às vezes, um asceta coberto de cinza branca, que passa sem medo nenhum, rindo.'
    },
    pontos: [
      { id: 'ar', t: 'Seguir o tambor de cintura pela lama quente', desc: 'Pelos túneis quentes debaixo do pântano vem, de vez em quando, um som de tambor de cintura: duas batidas. Os mercenários dizem que é o Dançarino.', teste: { sv: 'con', cd: 14 }, ok: { txt: 'Vocês andam pela lama quente até o calor ficar de forno e as botas fumegarem. Numa curva, numa pedra seca, três traços de cinza riscados, e depois deles o túnel muda: não é mais de lama, é de raiz, e a raiz é morna, e lá na frente brilham joias de testa e fogo. Fogo de verdade, debaixo de Aelvarin.', fx: [{ xp: 35 }, { flag: 'amb_kund_pantano' }] }, falha: { txt: 'O calor sobe à cabeça e vocês voltam cambaleando, com a lama até a cintura e o tambor rindo, longe.', fx: [{ dano: '1d8', t: 'fogo' }, { cond: 'exausto' }] } },
      { id: 'ninhos', t: 'Destruir os ninhos de barro antes que se abram', desc: 'Nos ninhos de barro das paredes crescem as crias da lama, as que os cantos chamam de filhos da gota.', teste: { per: 'atletismo', cd: 13 }, ok: { txt: 'Vocês quebram os ninhos um por um, e de dentro escorre uma coisa vermelha, mole, que ainda não tinha forma e não chega a ter. Onze ninhos. Amanhã a lama vai fazer outros, mas não estes.', fx: [{ xp: 30 }] }, falha: { txt: 'Um ninho se abre antes da pancada, e o que sai dele morde.', fx: [{ dano: '1d6', t: 'perf' }] }, uma: 1 },
      { id: 'cinza', t: 'Esperar o asceta que passa rindo', txt: 'Ele aparece do vapor, magro, coberto de cinza branca, de cabelo emaranhado preso com uma folha em meia-lua, e para diante de vocês. — Árvore é madeira — diz. Se vocês não souberem o resto, ele ri, gentil, e diz que a madeira dança, e que o caminho da dança é por ali, apontando para o fundo do túnel, para o calor.' }
    ],
    encontros: [
      { p: 3, g: [['srd_dretch', 4]] },
      { p: 1, g: [['carnical', 2], ['zumbi_peste', 2]] },
      { p: 1, g: [['brasa_viva', 2]] }
    ],
    musica: 'subsolo',
    luz: 'penumbra',
    perigo: 2
  },
  'lug:m2_pantano_sangue/subsolo/abismo': {
    n: 'Kundavar: os Túneis Mornos',
    chamada: 'Seguir o calor até os túneis de raiz',
    variante: 'cidade',
    txt: {
      desc: 'A ponta de Kundavar que chega à Planície é um labirinto de túneis de raiz aquecidos pela lama de cima, longe da corte e longe do Lago, onde nenhum Anelado gosta de vir. Aqui moram os que a cidade não quer: as crias da lama, que andam em bando pelos túneis mais baixos, e os Ascetas da Cinza Branca, que acendem fogo nos túneis mais altos e dançam em volta dele, rindo.',
      clima: ['Duas batidas de tambor de cintura, e outras duas respondem.', 'Um fogo pequeno, de verdade, numa cavidade de raiz, e ninguém o apaga.', 'Nas paredes, três traços de cinza, de túnel em túnel.'],
      sentidos: { cheiro: 'fumaça, cinza e lama quente', som: 'tambores, risos e o crepitar de um fogo livre', luz: 'de fogo, alaranjada, a única de Aelvarin que não é proibida aqui embaixo' },
      gente: 'Ascetas de pano na cintura, colar de contas de bolota e cinza branca no corpo inteiro, que não comem nada cozido e riem de tudo, e as crias da lama, que não riem.'
    },
    acesso: {
      se: { ou: [{ flag: 'amb_kund_pantano' }, { flag: 'amb_vida_queima' }] },
      teste: { sv: 'con', cd: 14 },
      fechado: 'Debaixo do Pântano de Sangue a lama quente esconde os túneis, e só quem segue o tambor de cintura, ou conhece o sinal dos três traços de cinza, sabe para que lado ir. E o calor do caminho derruba quem não tem fôlego.',
      revela: 'amb_kund_pantano'
    },
    substitui: ['pontos', 'encontros'],
    pontos: [
      { id: 'senha', t: 'Responder ao asceta: "e a madeira dança"', desc: 'O sinal dos Ascetas da Cinza Branca são três traços de cinza na testa, duas batidas de tambor de cintura e uma resposta. Um asceta diz: "Árvore é madeira."', teste: { per: 'religiao', cd: 13 }, ok: { txt: '— E a madeira dança — vocês respondem, e batem duas vezes no peito, como tambor. O asceta gargalha de alegria, pinta três traços de cinza na testa de cada um com o polegar e leva vocês pela mão até o fogo.', fx: [{ rep: 'soc_cinza', v: 1 }, { xp: 25 }] }, falha: { txt: 'Vocês respondem errado, e o asceta ri do mesmo jeito, e diz que um dia vocês vão saber o resto, e não leva ninguém a lugar nenhum.' }, uma: 1 },
      { id: 'anel', t: 'Sentar dentro do anel de brasas, do anoitecer ao amanhecer', desc: 'A iniciação dos Ascetas é sentar dentro de um anel de brasas do anoitecer ao amanhecer, sem se mexer.', teste: { sv: 'con', cd: 16 }, ok: { txt: 'A noite inteira dentro do anel, o calor batendo no rosto, os pés dormentes, os tambores em volta. Lá pela metade da noite, o calor para de doer e começa a falar, e vocês entendem por que eles riem. De manhã, Ruvo Sem-Pele em pessoa sopra a cinza das brasas sobre vocês e diz que agora vocês dançam.', fx: [{ flag: 'amb_kund_cinza' }, { rep: 'soc_cinza', v: 2 }, { xp: 50 }] }, falha: { txt: 'Lá pela meia-noite alguém do grupo se mexe, e uma brasa rola para dentro da bota. Os ascetas aplaudem a tentativa e passam unguento de cinza na queimadura.', fx: [{ dano: '2d6', t: 'fogo' }, { rep: 'soc_cinza', v: 1 }] }, uma: 1 },
      { id: 'cria', t: 'Limpar com os ascetas um túnel tomado pelas crias da lama', desc: 'Os túneis mais baixos estão cheios de crias da lama, que nascem do Pântano e sobem atrás de calor e de ódio.', luta: { inim: [['srd_dretch', 6]], ok: { txt: 'O túnel fica vazio, e os ascetas jogam brasas nos ninhos que sobraram, cantando o refrão: árvore é madeira, madeira queima. Ruvo diz que a lama vai fazer outras, e que eles vão queimar outras, e que é assim que se dança.', fx: [{ xp: 45 }, { rep: 'soc_cinza', v: 1 }] } } },
      { id: 'caca', t: 'Acompanhar os ascetas numa caçada aos de olhos pintados', desc: 'Os Ascetas caçam os fiéis de olhos de ouro pintados sobre as pálpebras, que atravessam os túneis levando jarros para o palácio.', teste: { per: 'furtividade', cd: 15 }, ok: { txt: 'Numa curva, dois homens de olhos pintados carregam um jarro selado, cantando três notas iguais. Os ascetas saltam do escuro, rindo, e quebram o jarro no chão: é sangue, ainda morno. Os de olhos pintados não lutam; fogem dizendo que Ele vê. Os ascetas cospem no sangue e jogam cinza em cima, até ficar cinza.', fx: [{ xp: 45 }, { rep: 'soc_cinza', v: 1 }, { rep: 'soc_aneis', v: -1 }] }, falha: { txt: 'Os de olhos pintados ouvem vocês e somem com o jarro por um túnel que só eles conhecem, cantando mais alto.' }, uma: 1 },
      { id: 'ovo_chocar', t: 'Deixar o ovo de ouro na lama quente, para chocar', se: [{ flag: 'amb_kund_ovo' }, { semFlag: 'amb_kund_ovo_fim' }], txt: 'Vocês tiram o ovo de ouro do corpo e o deixam na lama mais quente, como os Anelados pediram em sibilo. A lama se fecha em volta dele, devagar, com cuidado, como uma mão. O ovo bate mais depressa. Os ascetas, de longe, param de rir pela primeira vez.', fx: [{ flag: 'amb_kund_ovo_fim' }, { flag: 'amb_kund_ovo_chocou' }, { rep: 'soc_aneis', v: 2 }, { rep: 'soc_cinza', v: -2 }, { trevas: 1 }] },
      { id: 'ovo_quebrar', t: 'Quebrar o ovo de ouro na pedra dos ascetas', se: [{ flag: 'amb_kund_ovo' }, { semFlag: 'amb_kund_ovo_fim' }], txt: 'O ovo de ouro estala na pedra como um sino rachado. Dentro não há nada: só uma névoa vermelha, que sobe, procura o caminho do leste e se desfaz. A pele em volta de onde o ovo estava perde as escamas em uma noite. Os ascetas dançam até de manhã. Muito longe, no palácio, alguém sibila uma vez, alto, e o sibilo chega até aqui.', fx: [{ flag: 'amb_kund_ovo_fim' }, { flag: 'amb_kund_ovo_quebrado' }, { rep: 'soc_cinza', v: 2 }, { rep: 'soc_aneis', v: -3 }, { xp: 50 }] }
    ],
    encontros: [
      { p: 3, g: [['srd_dretch', 5]] },
      { p: 1, g: [['srd_monte_rastejante', 1]], nv: [6, 10] },
      { p: 1, g: [['brasa_viva', 3]] },
      { p: 1, g: [['srd_acolito', 2], ['srd_espiao', 1]] }
    ],
    sociedade: 'cinza',
    musica: 'abismo',
    luz: 'penumbra',
    perigo: 3
  },
  'lug:m2_pantano_sangue/subsolo/abismo/interior': {
    n: 'O Anel de Brasas',
    chamada: 'Entrar no anel de brasas dos ascetas',
    variante: 'nave',
    txt: {
      desc: 'Uma cavidade larga de raiz enegrecida, onde um fogo grande, de verdade, queima no meio de um anel de brasas, e a fumaça sobe por uma fenda que sai lá longe, na lama do Pântano, onde ninguém a vê. Em volta, ascetas dançam com tambores de cintura, e nas paredes há pés pintados com cinza, de quem dançou aqui antes. Num nicho, uma pedra do tamanho de uma mulher, de pé, envolta em pano, diante da qual ninguém dança de costas.',
      clima: ['Uma brasa estala, e todos os tambores respondem.', 'Ruvo Sem-Pele gargalha, sozinho, de uma piada com o fogo.', 'A pedra envolta em pano parece mais quente que o fogo.'],
      sentidos: { cheiro: 'fumaça livre e cinza', som: 'tambores de cintura e gargalhadas', luz: 'de fogo inteiro, a mais forte de Aelvarin' },
      gente: 'Os Ascetas da Cinza Branca, que não comem cozido e não têm medo de nada, e o Dançarino deles, Ruvo Sem-Pele, magro, gargalhante, coberto de cinza, que fala em enigmas.'
    },
    substitui: ['pontos'],
    pontos: [
      { id: 'ruvo', t: 'Sentar diante de Ruvo Sem-Pele', desc: 'Ruvo Sem-Pele oferece o fogo, a queima que dá morte inteira em Aelvarin e o esconderijo dos Podadores. Cobra que se queime alguma coisa sagrada de verdade.', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Ele fala em enigmas, rindo: que a árvore bebe e não devolve, que a Roda emperrou porque alguém segurou o eixo, que a dança do fim não é o fim, é a primavera do lado de lá. Entre um enigma e outro, vocês entendem o que ele quer: que um dia, quando a hora vier, alguém de fora ajude a acender Coração-de-Seiva. Ele diz isso olhando o fogo, com uma ternura que dá medo.', fx: [{ xp: 40 }, { rep: 'soc_cinza', v: 1 }] }, falha: { txt: 'Os enigmas giram, giram, e vocês saem com a cabeça cheia de fumaça e a certeza de que ele riu de vocês com carinho.' }, uma: 1 },
      { id: 'queima', t: 'Pedir a queima que dá morte inteira para uma casca', desc: 'Os Ascetas queimam, às escondidas, as cascas que lhes trazem, e a cinza vai para o vento do centro do mundo. É o pior crime da Vida, e a única morte inteira que sobrou.', teste: { per: 'religiao', cd: 12 }, ok: { txt: 'Eles queimam com cuidado, cantando o hino velho do Dançarino, e a casca vira fogo e o fogo vira cinza, branca, fina. Ruvo sopra a cinza para a fenda da fumaça, na direção do centro do mundo, e diz o nome de quem foi, uma vez, alto. Lá em cima, numa praça qualquer, um sussurro se cala.', fx: [{ xp: 40 }, { rep: 'vida', v: -1 }, { rep: 'soc_cinza', v: 1 }] }, falha: { txt: 'Ruvo pergunta de quem é a casca, e vocês não sabem dizer o nome, e ele ri e diz que sem nome não há queima: há só fogo.' }, uma: 1 },
      { id: 'pedra', t: 'Pedir para ver a pedra envolta em pano', se: { flag: 'amb_kund_cinza' }, mostrar: 'Só os que sentaram no anel de brasas podem pedir', txt: 'Ruvo desenrola só um canto do pano, e só para vocês. É pedra lisa, raspada, alisada a cinzel até não ter mais nada, do tamanho e da forma de uma mulher de pé. Em volta dela, no nicho, a marca de um braço esquerdo de pedra, que um dia a abraçou e foi quebrado. — A Metade — diz Ruvo, e não ri. Depois cobre de novo, e ri de novo, e chora.', fx: [{ xp: 50 }, { flag: 'amb_vida_metade_vista' }] },
      { id: 'fogo', t: 'Aquecer as mãos num fogo livre', descanso: 'curto', desc: 'Descanso curto junto ao único fogo livre de Aelvarin' }
    ],
    musica: 'templo',
    luz: 'dia',
    perigo: 0
  }
});
