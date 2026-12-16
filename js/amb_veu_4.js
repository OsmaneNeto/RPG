/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império do Véu, parte 4: CATÁBASE, a Cidade das Grutas
   (docs/REINOS.md §13; REINOS_BAIXO.cidades.catabase). Cada entrada de LOCAIS dá num bairro diferente da cidade:
     Gruta da que Não Devolve  -> a Sala das Duas Fontes (+ a Gruta das Redeiras)     Iniciados da Romã
     Recife dos Afogados       -> o Templo da Romã                                    Iniciados da Romã
     os Cascos                 -> o Cais dos Vivos (+ o Porão das Famílias)           Companhia do Barco das Famílias
     Naufrágio do Rei          -> o Teatro Fundo (+ a Feira Funda)                    Órficos do Canto
     Rochedo das Harpias       -> a Galeria das Cantoras                              a Luz Tripla (o Coro Dourado)
   A entrada nunca é óbvia: cada abismo pede a flag que o subsolo do lugar revela (amb_cat_*), às vezes com teste.
   Só texto de jogador: nome, símbolo, sinais, iniciação, o que oferecem e o que cobram. Nada de segredo de bastidor.
   Camada de conteúdo: só AMB.registrarMuitos. Flags: amb_cat_*. Reputação: soc_<id>. */
'use strict';
(() => {
  const LEI = 'A lei da maré: tudo se resolve na vazante, e quem fica depois da enchente fica para sempre.';
  const ENC = {
    fontes: [{ p: 2, g: [['afogado', 2]] }, { p: 1, g: [['s_vigia_coral', 2]] }],
    templo: [{ p: 2, g: [['srd_esqueleto_minotauro', 1]] }, { p: 1, g: [['srd_chuul', 1]] }, { p: 1, g: [['srd_hidra', 1]], nv: [7, 10] }],
    cais: [{ p: 2, g: [['s_vigia_coral', 2]] }, { p: 1, g: [['l_coletor_mares', 1], ['s_vigia_coral', 1]] }],
    teatro: [{ p: 2, g: [['afogado', 3]] }, { p: 1, g: [['afogado_real', 1], ['afogado', 1]] }],
    cantoras: [{ p: 3, g: [['harpia', 3]] }, { p: 1, g: [['srd_acolito', 3], ['harpia', 1]] }]
  };
  /* a maré como escolha absurda, igual em toda Catábase */
  const ficarNaEnchente = id => ({
    id, t: 'Ficar depois da enchente, contra a lei da maré', teste: { sv: 'con', cd: 16 },
    ok: { txt: 'A água sobe até o teto e para a um palmo dele, num bolsão de ar que cheira a pedra velha. A noite inteira no escuro, de rosto encostado no coral, ouvindo a cidade debaixo d\'água: passos, cantos, alguém rindo do outro lado da parede. De manhã, a vazante devolve quem ficou, e quem ficou já não tem medo do fundo.', fx: [{ xp: 150 }, { dias: 1 }] },
    falha: { txt: 'O bolsão de ar é menor do que parecia. A água chega à boca, depois ao nariz, e só a vazante, mais cedo do que devia, devolve quem ficou: roxo, tossindo, com a certeza de que alguém lá embaixo segurou o pé e depois soltou.', fx: [{ dano: '3d6', t: 'cont', em: 'ator' }, { dias: 1 }] }
  });

  AMB.registrarMuitos({
    /* ==================================================================
       A SALA DAS DUAS FONTES (pela Gruta da que Não Devolve)
       ================================================================== */
    'lug:gruta_ondessa/subsolo/abismo': {
      n: 'Catábase: a Sala das Duas Fontes', chamada: 'Descer pela fenda da vazante até as grutas de baixo', estrato: 'abismo', variante: 'cidade',
      acesso: {
        se: { flag: 'amb_cat_ondessa' }, revela: 'amb_cat_ondessa',
        fechado: 'A câmara das coisas perdidas termina numa parede molhada. Se há caminho para baixo, ele só aparece na vazante, para quem já o procurou com cuidado, longe da água parada do fundo.'
      },
      txt: {
        desc: 'A fenda desce em degraus até um salão de coral branco, com bolsões de ar sob o teto e o mar batendo do outro lado das paredes. No meio dele, lado a lado e sem placa nenhuma, duas fontes: uma de água mansa à esquerda, onde todos bebem, e outra, menor, à direita, que quase não se vê. Em volta das fontes vive gente: os iniciados da Romã, de semente na mão, e os que vieram comprar lembrança ou esquecimento.',
        clima: ['Alguém bebe da fonte mansa e sorri sem saber por quê.', 'Uma semente de romã passa de mão em mão.', 'A maré bate do outro lado da parede, contando.', LEI],
        sentidos: { cheiro: 'Romã, menta e água de pedra.', som: 'Duas águas correndo, uma alta e uma baixa, e vozes que nunca passam do sussurro.', luz: 'Algas que brilham nas paredes e lamparinas de óleo de baleia.' },
        gente: 'Sementes e Tochas da Romã, de túnica de vela presa com alfinetes de osso; viúvas que vieram esquecer um nome; um mergulhador que veio lembrar um; e, às vezes, a Hierofante, velha de voz grave que ri de boca fechada.'
      },
      pontos: [
        { id: 'cf_sinal', t: 'Responder ao sinal da Romã', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: 'Uma Tocha põe uma semente de romã na mão do grupo e diz: "Bebi o caldo, comi a semente." A resposta certa é "Desci e voltei". Quem responde ganha um aceno e um lugar perto das fontes. A Tocha explica o que a Romã oferece: o caminho da Fonte da Lembrança, a passagem pelas grutas, a Folha de Ouro, e notícias do palácio. E o que cobra: silêncio, e uma noite embaixo.', fx: [{ rep: 'soc_roma', v: 1 }, { xp: 50 }] },
          falha: { txt: 'A semente fica na mão, e a resposta não vem. A Tocha recolhe a semente com delicadeza e se afasta. Aqui ninguém expulsa ninguém: só para de olhar.' } },
        { id: 'cf_iniciacao', t: 'Pedir a iniciação: descer de olhos vendados e escolher a fonte pelo gosto', se: { rep: ['soc_roma', '>=', 1] }, mostrar: 'A Romã só inicia quem já sabe o sinal.', teste: { per: 'sobrevivencia', cd: 16 },
          ok: { txt: 'Olhos vendados, o caldo da romã ainda na boca, as mãos na pedra. A água da esquerda é mansa e doce, e chama. A da direita é fria e tem gosto de ferro e de sal, como sangue de quem está vivo. Bebe-se a da direita. Na volta, na vazante, alguém chama pelo nome de trás. Não se olha. Na tona, a Hierofante ri de boca fechada e chama de Semente.', fx: [{ rep: 'soc_roma', v: 1 }, { flag: 'amb_cat_roma' }, { xp: 300 }] },
          falha: { txt: 'A água mansa é tão doce que a mão volta para ela antes da cabeça decidir. Um gole só. Quando a venda sai, alguma coisa ficou para trás, e não se sabe o quê: um rosto, um caminho, uma canção. As Tochas não dizem o que foi. Elas também não sabem.', fx: [{ cond: 'esquecido', em: 'ator' }] } },
        { id: 'cf_folha', t: 'Seguir as palavras da Folha de Ouro até a fonte certa', se: { flag: 'amb_cat_folha' }, uma: 1, teste: { sv: 'sab', cd: 11 },
          ok: { txt: '"Passa ao largo da água mansa à esquerda, onde todos bebem. Diz ao guarda da outra fonte: sou filho do sal e do mar de cima; tenho sede; deixa-me beber da Lembrança." Não há guarda nenhum. Mas a água da direita, quando se diz a frase, fica mais fria, e quem bebe lembra, de uma vez, de uma coisa que tinha perdido havia muito tempo.', fx: [{ cura: 'tudo', em: 'ator' }, { xp: 150 }] },
          falha: { txt: 'As palavras saem na ordem errada. A água da direita continua igual, e a da esquerda parece mais perto do que estava.' } },
        { id: 'cf_esquecer', t: 'Beber da água mansa, de propósito, para esquecer uma dor', uma: 1, fx: [{ trevas: -1, em: 'ator' }, { cond: 'esquecido', em: 'ator' }], txt: 'A água é doce como leite de mãe. Desce, e leva junto um peso que estava no peito havia tanto tempo que já parecia osso. Fica mais leve. Fica um pouco menos alguém. As viúvas que bebem aqui saem sorrindo, e as filhas delas nunca as perdoam.' },
        { id: 'cf_hierofante', t: 'Pedir para ouvir a Hierofante falar', se: { rep: ['soc_roma', '>=', 2] }, mostrar: 'A Hierofante só fala com quem já desceu e voltou.', txt: 'Candelária Maresia senta na borda da fonte da direita e fala grave, sem pressa. Fala do fundo como de uma casa, dos mortos como de vizinhos, do medo como de uma roupa que se tira. "Quem passou pela Romã não tem medo do fundo", diz. "E quem não tem medo do fundo aguenta qualquer coisa que o mar pedir." E ri de boca fechada, e não explica o que o mar pede.' },
        ficarNaEnchente('cf_enchente')
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.fontes,
      sociedade: 'roma', musica: 'abismo', luz: 'penumbra', perigo: 2
    },
    'lug:gruta_ondessa/subsolo/abismo/interior': {
      n: 'A Gruta das Redeiras', chamada: 'Entrar na oficina de redes com quatro bancos', estrato: 'interior', variante: 'oficina',
      txt: {
        desc: 'Ao lado da Sala das Duas Fontes, uma gruta baixa é oficina de redes: uma rede enorme, que não acaba, estendida entre estacas de coral, e três velhas de Catábase remendando sem parar, cantando o hino das Redeiras. Há quatro bancos. Três estão gastos de uso. O quarto está limpo, liso, e ninguém senta nele.',
        clima: ['Três agulhas de osso, e um banco vazio.', 'O hino das Redeiras, pela metade, como em toda ilha.', 'A rede não tem ponta nenhuma à vista.'],
        sentidos: { cheiro: 'Corda molhada e sebo.', som: 'Agulhas, e o hino baixinho.', luz: 'Uma lamparina só, pendurada sobre a rede.' },
        gente: 'Três velhas que não dizem o nome, e que todos em Catábase chamam só de "as da rede".'
      },
      pontos: [
        { id: 'gr_banco', t: 'Sentar no quarto banco', teste: { sv: 'sab', cd: 15 },
          ok: { txt: 'O banco está morno, como se alguém tivesse acabado de levantar. As três velhas param de remendar ao mesmo tempo, sem olhar, e depois de um instante continuam, mais devagar. A da ponta, sem levantar os olhos, empurra uma agulha de osso para perto da mão de quem sentou. Ninguém diz nada. Quem levanta leva a agulha.', fx: [{ xp: 200 }, { flag: 'amb_veu_quarta' }] },
          falha: { txt: 'O banco está frio como água funda, e o frio sobe pela espinha. As três velhas dizem juntas, sem raiva: "Esse não." E quem sentou levanta antes de decidir levantar.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'gr_tesoura', t: 'Perguntar às velhas pela tesoura de Temna', teste: { per: 'persuasao', cd: 14 },
          ok: { txt: 'A do meio ri sem dente. "Roubada", diz. "Faz muito. Os fios não se cortam mais: se esgarçam. Por isso os mortos voltam pela borda do pano." Ela mostra a rede: em vários lugares, os fios saem soltos, compridos, desfiados, e alguns se mexem. "Quem roubou não cortou nada com ela", diz a da ponta. "Guardou. Quem guarda tesoura alheia guarda para um dia."', fx: [{ xp: 100 }] },
          falha: { txt: 'As três cantam mais alto o hino, por cima da pergunta, até ela sumir.' } },
        { id: 'gr_remendar', t: 'Ajudar a remendar a rede que não acaba', uma: 1, teste: { per: 'prestidigitacao', cd: 13 },
          ok: { txt: 'Um nó, depois outro. A rede aceita os nós como se esperasse por eles. No fim, a da ponta corta o fio com os dentes, porque não tem tesoura, e diz: "Agora tem um nó teu aí. Não sei de quem é a vida que ele segura. Nem tu."', fx: [{ xp: 100 }, { trevas: -1, em: 'ator' }] },
          falha: { txt: 'O nó desfaz sozinho. A da ponta refaz e diz que nem todo mundo nasceu para a rede, e que está tudo bem.' } }
      ],
      substitui: ['pontos'],
      sociedade: 'roma', musica: 'abismo', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       O TEMPLO DA ROMÃ (pelo Labirinto de Coral)
       ================================================================== */
    'lug:recife_afogados/subsolo/abismo': {
      n: 'Catábase: o Templo da Romã', chamada: 'Descer pelos degraus de mármore aonde os dedos de coral apontam', estrato: 'abismo', variante: 'templo',
      acesso: {
        se: { flag: 'amb_cat_labirinto' }, revela: 'amb_cat_labirinto',
        fechado: 'O labirinto de coral muda a cada maré. Quem não seguiu os dedos na direção certa chega de novo ao mesmo casco, e ao mesmo mugido.'
      },
      txt: {
        desc: 'No fim do labirinto, os degraus de mármore descem até um templo afogado que o mar deixou seco por dentro: colunas de fuste sulcado, capitéis em almofada, um frontão comido de coral com a guerra dos filhos contra o Velho. Este é o templo dos Mistérios da Romã. No chão, uma romã de mármore aberta, com sete sementes de rubi, e em volta dela, gravadas na pedra, as marcas de muitos joelhos.',
        clima: ['Uma Tocha acende as lamparinas uma por uma.', 'O caldo da romã esquenta num caldeirão de bronze.', 'Um mugido abafado, longe, no labirinto.', LEI],
        sentidos: { cheiro: 'Cevada, menta e romã.', som: 'O mar do lado de fora, como um coração grande.', luz: 'Lamparinas de óleo de baleia nas colunas, e o vermelho das sementes de rubi.' },
        gente: 'Iniciados de túnica de vela, Sementes aprendendo as palavras, Tochas guardando a porta, e quem veio de longe pedir para descer.'
      },
      pontos: [
        { id: 'tr_caldo', t: 'Beber o caldo da romã com os iniciados', fx: [{ cura: '2d8', em: 'todos' }], uma: 1, txt: 'Uma papa rala de cevada com menta e sementes de romã, servida numa tigela de barro. Os iniciados bebem antes de descer. Quem bebe sente o frio do fundo ficar menor, como se alguém lá embaixo tivesse acendido uma tocha.' },
        { id: 'tr_frontao', t: 'Ler o frontão do templo', teste: { per: 'historia', cd: 14 },
          ok: { txt: 'A guerra dos filhos contra o Velho, como em todos os templos. Mas este frontão tem uma cena a mais, no canto: uma moça de cabelo escuro, com uma tocha e uma romã, descendo uma escada sozinha, e lá embaixo, esperando por ela, gente sem rosto. É Rhoa, que desceu por vontade própria para levar luz aos afogados.', fx: [{ xp: 100 }] },
          falha: { txt: 'O coral comeu quase tudo. Sobra uma tocha, esculpida, apontada para baixo.' } },
        { id: 'tr_folhas', t: 'Pedir uma Folha de Ouro aos iniciados', se: { rep: ['soc_roma', '>=', 2] }, mostrar: 'A Folha de Ouro é só para quem já desceu e voltou.', uma: 1, fx: [{ flag: 'amb_cat_folha' }], txt: 'Uma folhinha de ouro dobrada em quatro, com palavras gravadas para os mortos. Vai por baixo da roupa, junto da pele. "Para quando for a tua vez", diz a Tocha. "Ou a de alguém que tu ames. Lê para ele no ouvido."' },
        { id: 'tr_joelhos', t: 'Ajoelhar nas marcas em volta da romã de mármore', teste: { per: 'religiao', cd: 13 },
          ok: { txt: 'O mármore está gasto em sete pares de joelhos, um por semente. Ajoelhado ali, o mar do lado de fora deixa de parecer ameaça e começa a parecer casa. É isso que os Mistérios ensinam: não ter medo do fundo. Quem levanta sente que poderia descer a qualquer lugar. E, por um instante, isso também assusta.', fx: [{ xp: 100 }] },
          falha: { txt: 'Os joelhos doem na pedra fria, e o mar lá fora continua sendo o mar. Os Mistérios não abrem para quem só ajoelha.' } },
        { id: 'tr_mugido', t: 'Enfrentar o filho-touro que guarda o labirinto', luta: { inim: [['srd_esqueleto_minotauro', 1]] } },
        ficarNaEnchente('tr_enchente')
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.templo,
      sociedade: 'roma', musica: 'abismo', luz: 'penumbra', perigo: 2
    },

    /* ==================================================================
       O CAIS DOS VIVOS (pelo porão do terceiro navio dos Cascos)
       ================================================================== */
    'lug:m2_cascos/subsolo/abismo': {
      n: 'Catábase: o Cais dos Vivos', chamada: 'Descer pelo rasgo do terceiro casco na maré baixa', estrato: 'abismo', variante: 'cidade',
      acesso: {
        se: { flag: 'amb_cat_cascos' }, teste: { sv: 'con', cd: 12 }, revela: 'amb_cat_cascos',
        fechado: 'O fundo do terceiro navio é do mar, diz o carcereiro, e quem não sabe onde está o rasgo só encontra madeira podre e água subindo. Mesmo achando, é preciso fôlego para passar pelo rasgo antes da enchente.'
      },
      txt: {
        desc: 'Do rasgo do casco, os degraus de água descem até uma gruta comprida onde a maré entra mansa, protegida por um banco de coral. É um cais: de pedra, escondido, com argolas de ferro e um barco de casco preto sem nome amarrado nele, e outros dois menores. Nas paredes, dois risquinhos riscados de tantas mãos que viraram sulco. Aqui ninguém fala alto, e todo mundo conta tudo duas vezes.',
        clima: ['Um barco preto sem nome balança, pronto.', 'Duas batidas de nó de dedo num casco, e duas respondem.', 'Alguém conta mantas, e conta de novo.', LEI],
        sentidos: { cheiro: 'Piche, pão e roupa molhada.', som: 'A maré mansa e vozes de família, baixas.', luz: 'Lamparinas tapadas, que deixam passar um fio só.' },
        gente: 'A Companhia do Barco das Famílias: barqueiros de mãos rachadas, um calafate velho que conta tudo duas vezes, e famílias inteiras esperando a noite sem lua, em silêncio.'
      },
      pontos: [
        { id: 'cv_sinal', t: 'Bater duas vezes com os nós dos dedos no casco preto', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: 'Duas batidas respondem de dentro. Uma voz de velho pergunta: "Quantos no barco?" A resposta é "Conta de novo", e quem a dá é deixado chegar perto. Domingos Calafate, de mãos rachadas, conta o grupo duas vezes e explica sem rodeio: a Companhia oferece barco, esconderijo, mapas das correntes. E cobra duas coisas: levar uma família pelas Marés numa lua nova, e nunca revelar este cais.', fx: [{ rep: 'soc_barco', v: 1 }, { xp: 50 }] },
          falha: { txt: 'Ninguém responde. Depois de um tempo, as lamparinas tapadas se apagam uma a uma, e o cais parece vazio. Não está.' } },
        { id: 'cv_levar', t: 'Levar uma família inteira ao continente numa noite sem lua', se: { rep: ['soc_barco', '>=', 1] }, mostrar: 'A Companhia só confia uma família a quem já sabe o sinal.', uma: 1, teste: { per: 'sobrevivencia', cd: 16 },
          ok: { txt: 'O barco preto sai sem luz, por um caminho de corrente que só Domingos conhece, com uma família de cinco deitada no fundo, coberta de manta e de rede. A noite inteira remando de memória, contando as estrelas, ouvindo as barcas brancas passarem longe, para o sul. Ao amanhecer, a costa de Brumafunda. A mãe desce primeiro, conta os seus duas vezes, e só então chora.', fx: [{ rep: 'soc_barco', v: 2 }, { rep: 'veu', v: -1 }, { trevas: -1, em: 'todos' }, { xp: 400 }, { flag: 'amb_cat_barco_iniciado' }] },
          falha: { txt: 'Uma barca do Coral cruza o caminho cedo demais. O barco preto volta ao cais antes da luz, com todos dentro, vivos, e sem terem saído. A família desce em silêncio. "Outra lua", diz Domingos, e conta todos de novo, duas vezes.', fx: [{ rep: 'soc_barco', v: 1 }] } },
        { id: 'cv_mapas', t: 'Pedir para ver os mapas das correntes', se: { rep: ['soc_barco', '>=', 2] }, mostrar: 'Os mapas são só para quem já levou uma família.', fx: [{ descobre: 'm2_rochedo_lua' }, { descobre: 'm2_harpias' }], txt: 'São cordas com nós, não papel: cada nó uma corrente, cada distância um tempo de remo. Domingos lê os nós de olhos fechados. Explica por onde as barcas brancas passam, e por onde não passam, e onde os Vigias dormem. "Isto vale mais que pérola", diz. "Quem vende isto vende gente."' },
        { id: 'cv_coro', t: 'Perguntar à Companhia o que pensam do Coro Dourado', txt: 'O barqueiro mais novo cospe na água e pede desculpa à água. "Os de olhos pintados", diz. "Descem pelo Rochedo e cantam com as harpias. Dizem que o Grande Rei vê, pesa e cura." Ele aperta o remo. "Nós contamos gente. Eles contam sangue. Quando um deles aparece aqui, a gente muda o cais de lugar." Domingos, de longe, não diz nada, e conta as mantas de novo.' },
        { id: 'cv_luta', t: 'Defender o cais dos Vigias que farejam a maré', luta: { inim: [['s_vigia_coral', 2], ['l_coletor_mares', 1]] } },
        ficarNaEnchente('cv_enchente')
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.cais,
      sociedade: 'barco', musica: 'abismo', luz: 'penumbra', perigo: 1
    },
    'lug:m2_cascos/subsolo/abismo/interior': {
      n: 'O Porão das Famílias', chamada: 'Entrar na gruta onde as famílias esperam a noite sem lua', estrato: 'interior', variante: 'porao',
      txt: {
        desc: 'Atrás do cais, uma gruta seca e baixa, forrada de mantas e redes, onde as famílias esperam a noite sem lua. Ninguém acende fogo. Come-se pão frio e peixe seco, conta-se baixinho, dorme-se de mãos dadas. Na parede do fundo, riscados a carvão, os nomes de todas as ilhas das Marés, e ao lado de cada uma, risquinhos: quantos já passaram por aqui.',
        clima: ['Uma mãe conta os seus em voz baixa, duas vezes.', 'Pão frio passando de mão em mão.', 'Risquinhos a carvão ao lado do nome de cada ilha.'],
        sentidos: { cheiro: 'Lã, pão e medo cansado.', som: 'Respiração de muita gente quieta.', luz: 'Nenhuma, a não ser a lamparina tapada da porta.' },
        gente: 'Famílias de todas as ilhas, que não perguntam o nome de ninguém e não dizem o próprio.'
      },
      pontos: [
        { id: 'pf_pao', t: 'Dividir a comida que se tem com as famílias', fx: [{ ouro: -3 }, { rep: 'soc_barco', v: 1 }, { trevas: -1, em: 'ator' }], uma: 1, txt: 'Não é muito, e é recebido em silêncio, dividido em partes iguais, contadas duas vezes. Um velho de uma ilha do norte, depois de comer, faz um aceno pequeno de cabeça. Aqui, isso é um abraço.' },
        { id: 'pf_riscos', t: 'Ler os risquinhos ao lado do nome de cada ilha', teste: { per: 'investigacao', cd: 12 },
          ok: { txt: 'Muitos ao lado das Algas e das Viúvas. Poucos ao lado dos Sinos Mudos. Nenhum ao lado da ilha da Torre de Coral. E ao lado de uma ilha pequena do sul, um risco só, grosso, refeito muitas vezes a carvão, como quem insiste: alguém dali passou, um dia, e a Companhia não quer esquecer.', fx: [{ xp: 50 }] },
          falha: { txt: 'Riscos a carvão, apagados de mão. Uma mulher pede que não se encoste na parede: ela já perdeu riscos demais.' } },
        { id: 'pf_vigiar', t: 'Fazer a vigia da porta durante a noite', descanso: 'longo' }
      ],
      substitui: ['pontos'],
      sociedade: 'barco', musica: 'interior', luz: 'trevas', perigo: 0
    },

    /* ==================================================================
       O TEATRO FUNDO (pela proa do Naufrágio do Rei)
       ================================================================== */
    'lug:m2_naufragio_rei/subsolo/abismo': {
      n: 'Catábase: o Teatro Fundo', chamada: 'Descer pela gruta debaixo da proa de ouro', estrato: 'abismo', variante: 'cidade',
      acesso: {
        se: { flag: 'amb_cat_naufragio' }, revela: 'amb_cat_naufragio',
        fechado: 'A corte do rei sem nome não deixa ninguém passar do porão. Quem não achou as tábuas soltas debaixo da proa só encontra a fila dos cortesãos, educada, esperando.'
      },
      txt: {
        desc: 'Debaixo da proa, a gruta desce até um teatro escavado no fundo: degraus de pedra em semicírculo, descendo até um palco que a maré cobre e descobre, como o da Ilha dos Cantos, mas maior, mais velho, e debaixo do mar. É aqui que os Órficos cantam a noite inteira para os afogados, até um deles responder. Em volta do teatro, nas grutas laterais, a feira funda de Catábase vende o que não se vende em cima.',
        clima: ['A maré sobe no palco e faz o coro.', 'Alguém canta o primeiro verso de uma canção antiga e para.', 'Um afogado sentado na última fila, escutando.', LEI],
        sentidos: { cheiro: 'Água parada, cera e incenso de alga.', som: 'Canto, e o eco perfeito dos degraus.', luz: 'Pérolas de fôlego em nichos, brilhando fraco, e o palco molhado refletindo.' },
        gente: 'Órficos de lira com uma corda partida, que não comem carne; cantores das ilhas que vieram aprender; compradores da feira; e, nas últimas filas, os que já não respiram e escutam.'
      },
      pontos: [
        { id: 'tf_sinal', t: 'Cantarolar o primeiro verso do Canto de Mirandel', teste: { per: 'atuacao', cd: 13 },
          ok: { txt: 'O verso sobe pelos degraus e volta, e um homem cego, belíssimo, de poucas palavras, vira o rosto para o som. É Hipólito Cantor. Ele explica, sem pressa, o que os Órficos oferecem: canções que acalmam os mortos, passagem pelo Rochedo das Harpias, as Folhas de Ouro verdadeiras. E o que cobram: uma noite de canto com eles, e não comer carne por uma lua.', fx: [{ rep: 'soc_orficos', v: 1 }, { xp: 50 }] },
          falha: { txt: 'O verso sai errado, e o eco dos degraus devolve o erro, inteiro. Os Órficos não riem. Só voltam a cantar, mais baixo.' } },
        { id: 'tf_noite', t: 'Cantar a noite inteira para os afogados, até um responder', se: { rep: ['soc_orficos', '>=', 1] }, mostrar: 'Os Órficos só cantam com quem sabe o primeiro verso.', uma: 1, teste: { sv: 'con', cd: 15 },
          ok: { txt: 'A noite inteira, a voz rachando, a maré subindo e descendo no palco. Perto da manhã, da última fila, um afogado abre a boca e canta o verso seguinte, com uma voz de mulher, limpa, como se nunca tivesse bebido mar. Hipólito Cantor chora sem barulho. Na saída, a garganta de quem cantou tem sede de água salgada, e vai ter por muito tempo.', fx: [{ rep: 'soc_orficos', v: 1 }, { flag: 'amb_cat_orfico' }, { xp: 300 }, { cond: 'exausto', em: 'ator' }] },
          falha: { txt: 'A voz acaba antes da noite. Nenhum afogado responde. Hipólito Cantor põe a mão no ombro de quem tentou e diz só: "Mirandel também não conseguiu na primeira."', fx: [{ cond: 'exausto', em: 'ator' }] } },
        { id: 'tf_hipolito', t: 'Perguntar a Hipólito por que ele canta para o fundo', se: { flag: 'amb_cat_orfico' }, txt: 'Hipólito demora. "A alma é uma faísca presa na carne por um crime antigo", diz, como quem recita. Depois, com outra voz: "E às vezes a faísca de alguém que a gente ama caiu no mar." Não diz mais. Do lado de fora do teatro, alguém começa a cantar três notas iguais, e Hipólito vira o rosto para lá, devagar, como quem ouve uma promessa.' },
        { id: 'tf_afogado', t: 'Sentar ao lado do afogado da última fila', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'Ele não se mexe. Escuta. Tem a roupa de um pescador e uma escama de prata ainda debaixo da língua, que brilha quando a boca abre. Ninguém veio buscá-lo. Ele veio buscar a música.', fx: [{ xp: 50 }] },
          falha: { txt: 'O afogado vira a cabeça e olha, com olhos de água parada. Dá para ver que ele não reconhece mais o que é estar vivo. E dá vontade de esquecer também.', fx: [{ cond: 'amedrontado', em: 'ator' }] } },
        { id: 'tf_luta', t: 'Enfrentar os afogados que sobem do palco com fome', luta: { inim: [['afogado', 3], ['afogado_real', 1]] } },
        ficarNaEnchente('tf_enchente')
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.teatro,
      sociedade: 'orficos', musica: 'abismo', luz: 'penumbra', perigo: 2
    },
    'lug:m2_naufragio_rei/subsolo/abismo/interior': {
      n: 'A Feira Funda', chamada: 'Entrar nas grutas laterais onde se vende o proibido', estrato: 'interior', variante: 'mercado',
      txt: {
        desc: 'Nas grutas em volta do teatro, bancas de pedra e de casco de barco vendem o que Catábase tem: escamas de prata tiradas da língua dos mortos, que aqui são a moeda; pérolas de fôlego, que ainda guardam a respiração de alguém; Folhas de Ouro falsas e verdadeiras; cera de ouvido contra as Cantoras; cartas de afogados; e, numa banca sem dono à vista, lugares no Barco das Famílias. Ninguém grita preço: diz-se no ouvido.',
        clima: ['Uma pérola de fôlego, quando apertada, suspira.', 'Escamas pesadas numa balança, com cuidado de joalheiro.', 'Uma Folha de Ouro dobrada, oferecida em segredo.'],
        sentidos: { cheiro: 'Cera, sal e lamparina.', som: 'Sussurros e o tilintar baixo das escamas.', luz: 'Pérolas de fôlego e lamparinas.' },
        gente: 'Vendedores de todas as ilhas e de nenhuma, compradores de rosto coberto, e Tochas da Romã de olho em tudo.'
      },
      pontos: [
        { id: 'ff_cera', t: 'Comprar cera de ouvido contra as Cantoras', fx: [{ ouro: -2 }, { flag: 'amb_veu_cera' }], txt: 'Cera de abelha com sebo e um pó cinza que a vendedora não explica. "Esta segura até o canto de três vozes", diz. "Quase."' },
        { id: 'ff_folha', t: 'Comprar uma Folha de Ouro de um vendedor de rosto coberto', teste: { per: 'intuicao', cd: 15 },
          ok: { txt: 'Duas folhas iguais na mão do vendedor; uma tem as palavras na ordem certa, a outra tem uma palavra trocada, como as canções dos Cantos. A certa vai para o grupo por vinte escamas. "Passa ao largo da água mansa", diz o vendedor, e some.', fx: [{ ouro: -20 }, { flag: 'amb_cat_folha' }, { xp: 50 }] },
          falha: { txt: 'A folha é bonita, dourada, perfeita. Uma Tocha que passa olha para ela e balança a cabeça: falsa. O vendedor já sumiu, com as vinte escamas.', fx: [{ ouro: -20 }] } },
        { id: 'ff_perola', t: 'Apertar uma pérola de fôlego na banca', teste: { sv: 'sab', cd: 12 },
          ok: { txt: 'A pérola suspira na mão: uma respiração curta, de alguém que mergulhou e não voltou. Os gnomos de Sahrim pagam fortunas por elas. Quem segura uma entende por que os mergulhadores comem carne e dormem mal.', fx: [{ xp: 25 }] },
          falha: { txt: 'O suspiro da pérola entra pela palma e fica no peito, como um fôlego que não é seu. Demora a passar.' } },
        { id: 'ff_carta', t: 'Comprar uma carta de afogado', fx: [{ ouro: -5 }], txt: 'Lacrada, seca por dentro, endereçada a alguém de uma ilha do norte. O vendedor jura que nunca foi aberta. Não foi: o lacre tem a marca de um dente. A carta diz "estou com frio" e, embaixo, numa letra diferente, mais nova, "não estou mais".' },
        { id: 'ff_vender', t: 'Vender uma escama de prata comprada lá em cima', se: { flag: 'amb_veu_escama' }, fx: [{ ouro: 6 }, { limpa: 'amb_veu_escama' }, { trevas: 1, em: 'ator' }], txt: 'Aqui uma escama nova vale o triplo, porque escama de morto é a moeda e nova é rara. O comprador sorri, e o sorriso diz: alguém vai ficar esperando cem anos na praia por causa desta.' },
        { id: 'ff_loja', t: 'Olhar o que mais se vende nas bancas', loja: 'porto' }
      ],
      substitui: ['pontos'],
      sociedade: 'orficos', musica: 'abismo', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       A GALERIA DAS CANTORAS (pela caverna do alto do Rochedo das Harpias)
       ================================================================== */
    'lug:m2_harpias/subsolo/abismo': {
      n: 'Catábase: a Galeria das Cantoras', chamada: 'Descer pela garganta do rochedo até as grutas de cima', estrato: 'abismo', variante: 'templo',
      acesso: {
        se: { flag: 'amb_cat_harpias' }, teste: { sv: 'sab', cd: 13 }, revela: 'amb_cat_harpias',
        fechado: 'A garganta do rochedo é estreita e escura, e o caminho para baixo só aparece para quem seguiu o cheiro de fumaça desde os ninhos. Mesmo achando, o canto de três notas que sobe da pedra tira o rumo de quem não aguenta ouvi-lo.'
      },
      txt: {
        desc: 'A garganta termina nas grutas mais altas de Catábase, onde o coral é branco e o teto é cheio de bolsões de ar. Nas paredes, três luzes pintadas em linha, a do meio maior, sobre um olho aberto. No salão mais fundo canta o Coro das Cantoras: gente de olhos pintados de ouro nas pálpebras e, entre eles, as harpias, de asas fechadas como mantos, cantando a mesma palavra três vezes. O resto de Catábase não desce até aqui, e quem desce volta calado.',
        clima: ['Três notas iguais, e de novo, e de novo.', 'Uma harpia de asas fechadas canta ao lado de uma mulher de olhos dourados.', 'Ouro de dedo nas paredes, à altura dos olhos.', LEI],
        sentidos: { cheiro: 'Incenso doce demais e sebo de lampião.', som: 'O hino de três vozes, que entra até pela cera.', luz: 'Um dourado que não vem de lamparina nenhuma, quente e bonito demais.' },
        gente: 'Ouvintes, Pintados e Pesadores do Coro Dourado; harpias mansas como cachorros de casa; e, às vezes, de passagem, uma Tocha da Romã que olha tudo e não canta, ou um Órfico que escuta com fome.'
      },
      pontos: [
        { id: 'gc_ouvir', t: 'Escutar o hino de longe, sem entrar no salão', teste: { sv: 'sab', cd: 15 },
          ok: { txt: 'Três vozes, a mesma palavra três vezes, numa língua velha que os ilhéus chamam de triságio. É bonito. É bonito de um jeito que dá medo, porque a vontade de chegar mais perto não parece vir de dentro. Quem escuta até o fim sem se mexer entende uma coisa: o hino não pede. Espera.', fx: [{ xp: 150 }] },
          falha: { txt: 'O hino puxa. Os pés vão sozinhos até a boca do salão, e só a mão de alguém do grupo, ou a parede fria contra a testa, impede de entrar. Fica um gosto de mel na boca, que não sai.', fx: [{ trevas: 1, em: 'ator' }] } },
        { id: 'gc_sinais', t: 'Aprender os sinais do Coro com um Ouvinte novo', teste: { per: 'enganacao', cd: 14 },
          ok: { txt: 'O Ouvinte é um moço de uma ilha do norte, feliz como quem achou família. Ensina sem desconfiar: cantar três notas iguais; dizer "Ele vê" e ouvir "E pesa, e cura". Explica que a iniciação é dar sangue diante de uma luz dourada e dizer as três frases: a voz anuncia, o olho pesa, a boca cura. E que eles oferecem cura dourada, e luz que cega, e saber os segredos de todos os reinos. "O Grande Rei vê tudo", diz, sorrindo. "Pelos olhos que a gente pinta."', fx: [{ xp: 100 }] },
          falha: { txt: 'O Ouvinte fica sério e chama um Pesador. O Pesador não faz nada. Só olha o grupo de cima a baixo, como quem pesa, e diz com pena: "Ainda não."' } },
        { id: 'gc_pintar', t: 'Deixar que pintem os olhos de ouro nas pálpebras', fx: [{ trevas: 1, em: 'ator' }, { rep: 'soc_luz_tripla', v: 1 }], txt: 'O ouro é morno e cheira a mel. Com os olhos pintados, mesmo de pálpebra fechada, parece que alguém está olhando por elas, de muito longe e muito de perto ao mesmo tempo. O Coro recebe quem foi pintado com um abraço de família. O ouro sai com água do mar e areia, devagar. A sensação de ser olhado, não tão depressa.' },
        { id: 'gc_outros', t: 'Observar quem mais desce até a galeria', teste: { per: 'percepcao', cd: 14 },
          ok: { txt: 'Uma Tocha da Romã, de semente na mão, que fica na porta do salão sem cantar, olhando quem entra, e vai embora antes do fim: a Hierofante deixa o Coro em paz para saber o que ele quer. Um Órfico de lira partida, de olhos fechados, que escuta o hino como quem ouve uma promessa de travessia. E nenhum barqueiro do Cais dos Vivos. Esses, quando sentem o cheiro do incenso, mudam o cais de lugar.', fx: [{ xp: 100 }] },
          falha: { txt: 'Muita gente, de olhos dourados, cantando. De longe, todos parecem iguais, e isso é o mais assustador.' } },
        { id: 'gc_avisar', t: 'Seguir um Pintado e avisar o Barco por onde ele anda', se: { rep: ['soc_barco', '>=', 1] }, mostrar: 'Só quem já sabe o sinal do Barco sabe a quem avisar.', uma: 1, teste: { per: 'furtividade', cd: 15 },
          ok: { txt: 'O Pintado sobe pela garganta do rochedo, para nos ninhos, conversa com as harpias como com bichos de casa, e marca a parede de ouro num lugar novo, mais perto do Cais. No Cais dos Vivos, Domingos ouve, conta duas vezes, e manda mudar uma argola de lugar. "Obrigado", diz. Ele nunca diz obrigado.', fx: [{ rep: 'soc_barco', v: 1 }, { rep: 'soc_luz_tripla', v: -1 }, { xp: 150 }] },
          falha: { txt: 'O Pintado para no meio da subida, vira e sorri, com os olhos dourados no escuro. "Ele vê", diz, sem raiva. E segue.' } },
        { id: 'gc_luta', t: 'Enfrentar as harpias do Coro', luta: { inim: [['harpia', 3]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.cantoras,
      sociedade: 'luz_tripla', musica: 'abismo', luz: 'penumbra', perigo: 2
    }
  });
})();
