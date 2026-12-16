/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Reino do Céu de Jade, parte 4: LANTERNA FUNDA, o Mercado dos Fantasmas
   (docs/REINOS.md §13; REINOS_BAIXO.cidades.lanterna). Cada entrada de LOCAIS dá num bairro diferente da cidade:
     Minas Brancas          -> o Mercado dos Fantasmas Famintos (+ a Casa de Chá dos Dois Lados)
     Buracos de Pesca       -> o Salão das Três Gotas                         Irmandade das Três Gotas
     Lago Congelado         -> a Ponte das Nove Voltas e a Praça da Lanterna   a Luz Tripla (os do Sol Errado)
     Câmara dos que Esperam -> o Arquivo das Tabuletas Perdidas               Guardiões do Edito
     Mosteiro do Sono Frio  -> o Forno de Nove Voltas (+ a Câmara do Manual)   Alquimistas do Forno
   A entrada nunca é óbvia: cada abismo pede a flag que o subsolo do lugar revela (amb_lan_*), às vezes com teste.
   Só texto de jogador: nome, símbolo, sinais, iniciação, o que oferecem e o que cobram. Nada de segredo de bastidor.
   Camada de conteúdo: só AMB.registrarMuitos. Flags: amb_lan_*. Reputação: soc_<id>. */
'use strict';
(() => {
  const LEI = 'A lei do mercado: vivos e mortos negociam de igual para igual, só à noite, e quem vende a própria sombra não volta para a luz.';
  const ENC = {
    mercado: [{ p: 2, g: [['a_rosto', 2]] }, { p: 1, g: [['srd_espiao', 2]] }, { p: 1, g: [['srd_oni', 1]], nv: [7, 10] }],
    salao: [{ p: 2, g: [['bandido', 3]] }, { p: 1, g: [['srd_espiao', 1], ['lobo_inverno', 1]] }],
    ponte: [{ p: 2, g: [['srd_acolito', 3]] }, { p: 1, g: [['srd_mefite_gelo', 3]] }, { p: 1, g: [['a_rosto', 2]] }],
    arquivo: [{ p: 2, g: [['l_degredado', 2]] }, { p: 1, g: [['espectro', 2]] }],
    forno: [{ p: 2, g: [['srd_mefite_gelo', 2], ['srd_mefite_magma', 1]] }, { p: 1, g: [['srd_remorhaz', 1]], nv: [9, 10] }]
  };
  /* a sombra como escolha absurda, igual em toda Lanterna Funda */
  const venderSombra = id => ({
    id, t: 'Oferecer a própria sombra a um comprador morto', teste: { per: 'enganacao', cd: 17 },
    ok: { txt: 'O comprador morto examina a sombra no chão de gelo, mede com os dedos, oferece um preço alto e, no último momento, aceita em vez disso a sombra de um lampião, que é parecida, e que o grupo jura ser a sua. Ele paga em papel de prata, de boa vontade. Lá em cima, a luz vai parecer a mesma. Quase.', fx: [{ ouro: 40 }, { trevas: 1, em: 'ator' }] },
    falha: { txt: 'O comprador morto não aceita imitação. Ele paga, e paga bem, e a sombra sai debaixo dos pés de quem vendeu como água escorrendo. Ninguém mais no mercado olha para quem a vendeu. Lá em cima, a luz do dia vai parecer sempre de outra pessoa.', fx: [{ ouro: 80 }, { trevas: 2, em: 'ator' }, { cond: 'esquecido', em: 'ator' }] }
  });

  AMB.registrarMuitos({
    /* ==================================================================
       O MERCADO DOS FANTASMAS FAMINTOS (pelas Minas Brancas)
       ================================================================== */
    'lug:m2_minas_brancas/subsolo/abismo': {
      n: 'Lanterna Funda: o Mercado dos Fantasmas Famintos', chamada: 'Descer pela galeria inclinada até as luzes amarelas', estrato: 'abismo', variante: 'cidade',
      acesso: {
        se: { flag: 'amb_lan_minas' }, teste: { per: 'atletismo', cd: 12 }, revela: 'amb_lan_minas',
        fechado: 'As galerias de vidro azul se repetem, mineiro após mineiro, e a galeria inclinada não está em mapa nenhum. Só quem seguiu para onde as picaretas apontam a encontra. E no fim dela, o vidro é fino e escorregadio: desce-se de uma vez, ou não se desce.'
      },
      txt: {
        desc: 'Debaixo do Lago Congelado e das Minas Brancas, uma cidade cavada no gelo azul: ruas em zigue-zague, muros de espírito na frente de cada porta, pavilhões de telhado curvo esculpidos no gelo e, no meio de tudo, o mercado, com milhares de lanternas de papel penduradas, de sebo, amarelas. Aqui vivos e mortos negociam de igual para igual, só à noite, e a moeda é o papel de prata que as famílias queimam para os seus mortos. Mais que o papel, vale a lenha.',
        clima: ['Uma lanterna de papel balança sem vento.', 'Um morto de roupa de corte pechincha com um vivo de casaco de pele.', 'Ninguém grita preço: diz-se no ouvido.', LEI],
        sentidos: { cheiro: 'Sebo, chá de pinheiro e bolinho de oferenda requentado.', som: 'Um murmúrio enorme de negócio, e o estalo do gelo.', luz: 'Amarela das lanternas e verde da aurora filtrada pelo gelo, lá em cima.' },
        gente: 'Mortos que vieram fazer compras para a fila das Dez Cortes, vivos que vieram comprar o que não se vende em cima, espíritos famintos de pescoço fino como agulha, contrabandistas da Irmandade, e espiões do Tribunal dos Dez que fingem ser clientes.'
      },
      pontos: [
        { id: 'mf_papel', t: 'Trocar moeda de cima por papel de prata', fx: [{ ouro: -10 }, { flag: 'amb_lan_papel' }], txt: 'Um cambista morto, de chapéu de abas de pedra, conta as moedas duas vezes e entrega um maço de papel de prata dobrado em losango. "Para as taxas das cortes", explica, como se fosse óbvio. "E para tudo o mais. Aqui embaixo, todo mundo paga as cortes, até quem ainda não morreu."' },
        { id: 'mf_selo', t: 'Comprar papel de selo, verdadeiro ou falso', se: { flag: 'amb_lan_papel' }, teste: { per: 'investigacao', cd: 15 },
          ok: { txt: 'Duas folhas, iguais aos olhos. Uma tem o carimbo do Secretariado com a tinta que racha no frio do jeito certo; a outra, não. A certa é salvo-conduto: um morto com ela na testa passa por qualquer fila. O vendedor percebe que o grupo sabe a diferença e baixa o preço, com respeito.', fx: [{ flag: 'amb_lan_selo' }, { xp: 100 }] },
          falha: { txt: 'O selo comprado é bonito e falso. Um espião do Tribunal dos Dez, de mesa ao lado, anota alguma coisa e vai embora sem pagar o chá.' } },
        { id: 'mf_famintos', t: 'Dividir comida com um espírito faminto', fx: [{ trevas: -1, em: 'ator' }], uma: 1, txt: 'Pescoço fino como agulha, barriga enorme, olhos de quem nunca teve família que queimasse papel para ele. Um bolinho na mão dele some antes de chegar à boca, e ele chora de alegria assim mesmo, pelo gesto. Os mortos em volta fingem não ver. Os vivos também.' },
        { id: 'mf_garrafa', t: 'Comprar um espírito faminto engarrafado', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'A garrafa é de vidro de gelo, e dentro dela um espírito faminto bate nas paredes, de boca aberta. O vendedor jura que é bom para espantar rato e ladrão. Quem segura a garrafa entende que ele só quer sair e comer, e que nunca vai conseguir as duas coisas. Ela vai para o fundo da bolsa, e pesa mais do que devia.', fx: [{ ouro: -15 }, { trevas: 1, em: 'ator' }] },
          falha: { txt: 'O espírito da garrafa olha para quem segura, e a fome dele passa pelo vidro. O estômago aperta, e fica apertado o resto da noite.', fx: [{ cond: 'faminto', em: 'ator' }] } },
        { id: 'mf_lenha', t: 'Vender lenha, que aqui vale mais que tudo', se: { flag: 'amb_jade_lenha' }, uma: 1, fx: [{ ouro: 30 }], txt: 'Meio feixe de pinho preto, e o mercado inteiro para de negociar para olhar. Os mortos não precisam de calor, mas todos querem lenha: é a única coisa daqui que se pode queimar sem ser oferenda. O comprador paga em papel de prata e em moeda de cima, e ainda agradece.' },
        venderSombra('mf_sombra')
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.mercado,
      sociedade: 'tresgotas', musica: 'abismo', luz: 'penumbra', perigo: 2
    },
    'lug:m2_minas_brancas/subsolo/abismo/interior': {
      n: 'A Casa de Chá dos Dois Lados', chamada: 'Entrar na casa de chá onde vivos e mortos sentam à mesma mesa', estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'Um pavilhão de gelo de telhado curvo, com muro de espírito na porta e esteiras no chão, onde se serve chá de agulha de pinheiro em xícaras sem asa. Cada mesa tem duas xícaras: uma quente, para quem respira, e uma fria, para quem não. A dona é uma velha que ninguém sabe se está viva, e ela não diz.',
        clima: ['Uma xícara quente e uma fria em cada mesa.', 'Dois jogadores, um vivo e um morto, sobre um tabuleiro de pedras pretas e brancas.', 'A dona serve de alto, sem derramar.'],
        sentidos: { cheiro: 'Chá de pinheiro e incenso.', som: 'Pedras de jogo batendo na madeira, e conversa em voz baixa.', luz: 'Lanternas de papel e o brilho do gelo das paredes.' },
        gente: 'Gente de cima e gente de baixo, sentadas juntas, e uma dona que trata todos igual, que é a lei daqui.'
      },
      pontos: [
        { id: 'cc_morto', t: 'Tomar chá com um morto e ouvir o que ele conta', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'Um mandarim de pavão bordado, morto há oitenta anos, toma a xícara fria devagar e conta que está na fila da quarta corte, que a fila não anda desde a Subida, e que ele vem aqui toda noite porque o chá ainda tem gosto. "Lá em cima o trono espera", diz. "Aqui embaixo, esperamos o trono." E pede outra xícara.', fx: [{ xp: 100 }] },
          falha: { txt: 'O morto olha para a xícara quente do grupo com uma saudade tão grande que é difícil ficar. A dona muda o grupo de mesa sem dizer nada.' } },
        { id: 'cc_jogo', t: 'Jogar pedras pretas e brancas com um morto', teste: { per: 'intuicao', cd: 15 },
          ok: { txt: 'O morto joga devagar, como quem tem todo o tempo do mundo, e tem. Mas perde, por uma pedra. Ele ri, sem fôlego, e paga em papel de prata, e diz que fazia cem anos que não perdia para um vivo.', fx: [{ ouro: 15 }, { xp: 50 }] },
          falha: { txt: 'O morto cerca as pedras brancas uma por uma, educado, sem pressa, e no fim cobra a aposta em papel de prata, e oferece revanche amanhã. E depois de amanhã.', fx: [{ ouro: -10 }] } },
        { id: 'rumores', t: 'Ouvir o que se diz entre uma xícara e outra', acao: 'rumores' },
        { id: 'cc_pausa', t: 'Descansar sobre as esteiras, perto do braseiro', descanso: 'curto' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       O SALÃO DAS TRÊS GOTAS (pelo buraco sem fundo dos Buracos de Pesca)
       ================================================================== */
    'lug:m2_pesqueiro/subsolo/abismo': {
      n: 'Lanterna Funda: o Salão das Três Gotas', chamada: 'Descer pelos degraus de gelo debaixo do buraco sem fundo', estrato: 'abismo', variante: 'cidade',
      acesso: {
        se: { flag: 'amb_lan_pesqueiro' }, teste: { sv: 'con', cd: 13 }, revela: 'amb_lan_pesqueiro',
        fechado: 'A linha do buraco sem fundo desce, desce, e quem não achou os degraus cavados no gelo debaixo d\'água só encontra água preta. E mesmo achando, a descida é debaixo d\'água gelada, vinte braças: o frio fecha o peito de quem não aguenta.'
      },
      txt: {
        desc: 'Os degraus de gelo terminam num salão comprido escavado no gelo azul, com colunas grossas como troncos e, no fundo, numa parede, três gotas vermelhas pintadas em triângulo sobre uma tabuleta sem nome. É o salão da Irmandade das Três Gotas: contrabandistas, carregadores, degredados e órfãos de todo o Ermo, que comem juntos numa mesa comprida e chamam uns aos outros de irmão.',
        clima: ['Chá oferecido com três dedos.', 'Uma ponte de espadas, levantada para uma iniciação.', 'Uma tabuleta sem nome, na parede, com três gotas em cima.', LEI],
        sentidos: { cheiro: 'Vinho de leite, carne seca e ferro.', som: 'Riso alto, raro no Ermo, e juramentos em voz baixa.', luz: 'Braseiros de lenha de verdade, que aqui é luxo e orgulho.' },
        gente: 'Irmãos de Fora e Irmãos de Dentro, três velhos que não falam muito, e o Primeiro Irmão, um ex-carregador forte e gentil que põe a honra acima de tudo.'
      },
      pontos: [
        { id: 'tg_sinal', t: 'Responder à pergunta da porta', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: '"De onde vens?" A resposta é "Do pé da montanha", e quem a dá recebe chá oferecido com três dedos. Um Irmão de Fora explica: a Irmandade oferece proteção em todo o Ermo, contrabando, armas, e notícias do Secretariado. E cobra o juramento de sangue, porque trair a Irmandade é morte. "E um dia", diz, mais baixo, "a morte de um mandarim."', fx: [{ rep: 'soc_tresgotas', v: 1 }, { xp: 50 }] },
          falha: { txt: '"De onde vens?" A resposta errada faz o salão inteiro ficar quieto. Ninguém expulsa ninguém: só param de servir chá, e no Ermo isso é o mesmo que fechar a porta.' } },
        { id: 'tg_juramento', t: 'Fazer o juramento das três gotas', se: { rep: ['soc_tresgotas', '>=', 1] }, mostrar: 'A Irmandade só faz o juramento com quem já sabe a resposta da porta.', uma: 1, teste: { sv: 'car', cd: 14 },
          ok: { txt: 'Três gotas de sangue no vinho de leite, misturadas com as dos irmãos; um juramento diante da tabuleta sem nome; e a passagem, de cabeça baixa, por baixo de uma ponte de espadas levantadas. Do outro lado, um abraço de urso de um ex-carregador. "Agora tens irmãos em todo o Ermo", diz Bao-Shen. "E eles têm a ti. Não esquece a segunda parte."', fx: [{ rep: 'soc_tresgotas', v: 1 }, { flag: 'amb_lan_irmao' }, { trevas: 1, em: 'ator' }, { xp: 200 }] },
          falha: { txt: 'A mão treme na hora da gota, e os Três Velhos trocam um olhar. Bao-Shen põe a mão no ombro de quem tentou: "Não é vergonha. É sangue. Volta quando a mão souber o que quer."' } },
        { id: 'tg_baoshen', t: 'Conversar com o Primeiro Irmão', se: { flag: 'amb_lan_irmao' }, txt: 'Bao-Shen fala de honra, de irmãos, de carregadores que levaram liteiras de mortos ilustres a vida inteira e nunca foram registrados como gente. Fala da família dele, que o Tribunal dos Dez pôs a esperar, sem dizer onde. E fala do céu, que está parado, diz, porque ninguém manda nele. Quando fala do trono vazio, os olhos dele ficam longe, como de quem lembra de um sonho.' },
        { id: 'tg_contrabando', t: 'Levar uma carga de contrabando para os irmãos', se: { rep: ['soc_tresgotas', '>=', 1] }, uma: 1, teste: { per: 'furtividade', cd: 14 },
          ok: { txt: 'Papel de selo, pílulas e uma tabuleta de nome enrolada em pele, pelos túneis, até a boca de uma mina, onde um Irmão de Fora espera com um trenó. Ninguém pergunta o que é. Na volta, Bao-Shen paga em lenha, e no Ermo isso é pagar bem.', fx: [{ rep: 'soc_tresgotas', v: 1 }, { ouro: 25 }, { xp: 100 }] },
          falha: { txt: 'Um espião do Tribunal dos Dez cruza o túnel na hora errada. A carga fica escondida no gelo, e a Irmandade vai ter de buscar outro dia, e lembrar quem perdeu.', fx: [{ rep: 'soc_tresgotas', v: -1 }] } },
        { id: 'tg_luta', t: 'Passar pela prova das espadas sem se ajoelhar', luta: { inim: [['bandido', 3], ['capitao_bandido', 1]] } },
        venderSombra('tg_sombra')
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.salao,
      sociedade: 'tresgotas', musica: 'abismo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       A PONTE DAS NOVE VOLTAS (pela borda norte do Lago Congelado)
       ================================================================== */
    'lug:lago_hrimvald/subsolo/abismo': {
      n: 'Lanterna Funda: a Ponte das Nove Voltas', chamada: 'Seguir o corredor em zigue-zague das lanternas apagadas', estrato: 'abismo', variante: 'cidade',
      acesso: {
        se: { flag: 'amb_lan_lago' }, revela: 'amb_lan_lago',
        fechado: 'Debaixo do gelo dos rostos as galerias se cruzam e se repetem, e o sopro frio do fundo leva quem anda reto para o centro do lago. Só quem achou o caminho das lanternas de papel apagadas, em zigue-zague, chega a algum lugar que não seja o fundo.'
      },
      txt: {
        desc: 'O corredor das lanternas apagadas termina na borda de um lago escuro debaixo do lago, imóvel, sem gelo, preto como tinta. Sobre ele, uma ponte de gelo de nove voltas, para os mortos não passarem em linha reta, liga as duas margens de Lanterna Funda. Do outro lado da ponte, numa praça de gelo, alguém acendeu uma lanterna dourada, grande como uma casa, no lugar onde a lanterna da tradição fica sempre apagada.',
        clima: ['Um morto tenta atravessar a ponte reto, bate na primeira curva e recomeça.', 'Três notas iguais vêm da praça do outro lado.', 'A lanterna dourada se reflete no lago escuro sem tremer.', LEI],
        sentidos: { cheiro: 'Água parada e um incenso doce demais.', som: 'O hino de três notas, e passos na ponte.', luz: 'O amarelo das lanternas de sebo e, do outro lado, um dourado bonito demais.' },
        gente: 'Mortos que atravessam a ponte a custo, vivos que atravessam depressa, e, na praça do outro lado, os do Sol Errado, de olhos pintados de ouro nas pálpebras, cantando.'
      },
      pontos: [
        { id: 'pn_atravessar', t: 'Atravessar a ponte pelas nove voltas, sem pressa', teste: { per: 'acrobacia', cd: 12 },
          ok: { txt: 'Uma volta, outra, nove. Na sexta, um morto vem no sentido contrário, de roupa de corte, e dá passagem com uma reverência. No fim da ponte, a praça da lanterna dourada fica perto demais.', fx: [{ xp: 25 }] },
          falha: { txt: 'O gelo da quinta volta é liso, e por um instante o lago escuro fica muito perto. Ele não reflete quem cai: reflete outra coisa.', fx: [{ dano: '1d6', t: 'frio', em: 'ator' }] } },
        { id: 'pn_lanterna', t: 'Observar de longe a lanterna dourada da praça', teste: { sv: 'sab', cd: 15 },
          ok: { txt: 'Dentro dela não arde óleo nem sebo, e a luz que sai é quente e linda e não esquenta nada. Os do Sol Errado cantam três notas iguais e a chamam pelo nome, com amor. É no lugar da lanterna que deve ficar apagada, para quem não tem nome no registro. Quem olha entende que alguém tomou aquele lugar vazio, e que ninguém deu licença.', fx: [{ xp: 150 }] },
          falha: { txt: 'A luz dourada puxa os olhos e não solta. Por um instante, dá vontade de pintar as pálpebras, para continuar vendo mesmo de olhos fechados.', fx: [{ trevas: 1, em: 'ator' }] } },
        { id: 'pn_reacoes', t: 'Perguntar às outras sociedades o que acham dos do Sol Errado', teste: { per: 'intuicao', cd: 14 },
          ok: { txt: 'Um Leitor do Edito, de mangas escondidas, diz que caça os do Sol Errado onde os acha, porque "o lugar vazio é do edito, não deles". Uma alquimista do Forno ri e diz que vai à praça às vezes, para ver como eles fazem a lanterna arder, e não diz se gostou. Um Irmão das Três Gotas não diz nada: olha a lanterna dourada com os mesmos olhos longe de Bao-Shen quando fala do trono.', fx: [{ xp: 100 }] },
          falha: { txt: 'Ninguém fala dos do Sol Errado perto da ponte. Aqui, as paredes de gelo carregam o som, e a lanterna dourada, dizem, escuta.' } },
        { id: 'pn_sinais', t: 'Aprender os sinais deles com um Ouvinte da praça', teste: { per: 'enganacao', cd: 15 },
          ok: { txt: 'Um moço de Último Fogo, feliz como quem achou fogo que não precisa de lenha, ensina: cantar três notas iguais; dizer "Ele vê" e ouvir "E pesa, e cura". Eles oferecem cura dourada, luz que cega e os segredos de todos os reinos. "O Grande Rei vê tudo", diz. "Até debaixo do gelo."', fx: [{ xp: 100 }] },
          falha: { txt: 'O Ouvinte sorri e chama um Pesador, que olha o grupo de cima a baixo, com pena, e diz: "Ainda não."' } },
        { id: 'pn_pintar', t: 'Deixar que pintem os olhos de ouro nas pálpebras', fx: [{ trevas: 1, em: 'ator' }, { rep: 'soc_luz_tripla', v: 1 }], txt: 'O ouro é morno e cheira a mel. Os do Sol Errado recebem quem foi pintado como família que volta. Mesmo de olhos fechados, agora, parece haver uma luz por trás das pálpebras, olhando. O ouro sai com água e areia, devagar. A luz, não tão depressa.' },
        { id: 'pn_luta', t: 'Enfrentar os Pesadores que guardam a ponte', luta: { inim: [['srd_acolito', 3], ['srd_espiao', 1]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.ponte,
      sociedade: 'luz_tripla', musica: 'abismo', luz: 'penumbra', perigo: 2
    },

    /* ==================================================================
       O ARQUIVO DAS TABULETAS PERDIDAS (pela porta atrás da última fila da Câmara)
       ================================================================== */
    'lug:m2_camara_espera/subsolo/abismo': {
      n: 'Lanterna Funda: o Arquivo das Tabuletas Perdidas', chamada: 'Passar pela fresta em zigue-zague atrás do muro de espírito', estrato: 'abismo', variante: 'cidade',
      acesso: {
        se: { flag: 'amb_lan_camara' }, revela: 'amb_lan_camara',
        fechado: 'A última fila das Filas de Baixo encosta numa parede de gelo como outra qualquer. Só quem procurou atrás do muro de espírito, desviando como se deve, acha a fresta em zigue-zague.'
      },
      txt: {
        desc: 'Do outro lado da fresta, um corredor de estantes de gelo, alto e comprido, cheio de tabuletas de nome: milhares, de mil famílias, roubadas dos altares dos antepassados, perdidas em mudanças, vendidas na fome. Aqui se compram antepassados. Um Leitor de mangas compridas anota cada venda num livro, para que conste, e ao entrar olha primeiro para o lado vazio da sala, onde há um trono desenhado na parede com um traço só.',
        clima: ['Tabuletas de nome em fileiras, cada uma com o chá frio de alguém.', 'Um comprador procura o próprio sobrenome.', 'Um trono vazio desenhado com um traço só, na parede.', LEI],
        sentidos: { cheiro: 'Madeira velha, incenso e tinta.', som: 'Páginas, e um sussurro constante, como se as tabuletas conversassem.', luz: 'Lanternas pequenas em cada estante.' },
        gente: 'Compradores de antepassado, vendedores de família alheia, um Leitor dos Guardiões do Edito que registra tudo, e mortos que vêm procurar a própria tabuleta para saber se ainda constam.'
      },
      pontos: [
        { id: 'at_sinal', t: 'Olhar primeiro para o lado vazio da sala, como o Leitor', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: 'O Leitor percebe, e se aproxima. "O trono espera", diz. A resposta é a mesma. Ele explica, baixo: os Guardiões do Edito oferecem acesso ao Paço e ao Registro, e cargos para quem precisa constar. Cobram que se jure o edito, nunca sentar, e que um dia, diante do trono vazio, se passe uma noite inteira de pé, sem sentar e sem dormir.', fx: [{ rep: 'soc_edito', v: 1 }, { xp: 50 }] },
          falha: { txt: 'O Leitor anota a entrada do grupo como "visitantes sem cargo" e volta ao livro. Aqui, quem não sabe para onde olhar ao entrar não é ninguém.' } },
        { id: 'at_jurar', t: 'Jurar o edito diante do trono de um traço só', se: { rep: ['soc_edito', '>=', 1] }, mostrar: 'Os Guardiões só tomam o juramento de quem já sabe o sinal.', uma: 1, teste: { sv: 'sab', cd: 13 },
          ok: { txt: '"Ninguém senta até ele voltar." A frase sai firme. O Leitor anota no livro, ao lado do nome, o caractere de "juramentado", sem o último traço. Por um instante, o desenho do trono na parede parece mais nítido, e mais vazio. "Agora tu também esperas", diz o Leitor. "É pesado. Vale a pena."', fx: [{ rep: 'soc_edito', v: 1 }, { flag: 'amb_lan_edito' }, { trevas: -1, em: 'ator' }, { xp: 200 }] },
          falha: { txt: 'Na hora de dizer "ninguém senta", a boca hesita, como se uma outra voz quisesse terminar a frase de outro jeito. O Leitor fecha o livro devagar. "Ainda não", diz. "Quem hesita aqui, hesita lá."', fx: [{ trevas: 1, em: 'ator' }] } },
        { id: 'at_comprar', t: 'Comprar de volta uma tabuleta roubada, para devolver à família', se: { flag: 'amb_lan_papel' }, uma: 1, fx: [{ ouro: -20 }, { rep: 'povo', v: 1 }, { trevas: -1, em: 'ator' }], txt: 'Uma tabuleta de Último Fogo, da família Fumeiro, com o nome de uma avó. O vendedor quer papel de prata, muito. O Leitor anota a venda com cuidado e acrescenta: "devolução". Lá em cima, na Câmara, há uma família que vem todo inverno contar novidades a um lugar vazio.' },
        { id: 'at_procurar', t: 'Procurar a tabuleta de algum dos seus', teste: { per: 'investigacao', cd: 16 },
          ok: { txt: 'Numa estante do fundo, entre tabuletas de gente de outros reinos, um nome conhecido, escrito em caracteres de Cima por alguém que ouviu e anotou: um parente, um amigo, um mestre. Como foi parar aqui, ninguém sabe. O Leitor diz que tudo o que morre sem registro acaba constando em algum lugar. Este é o lugar.', fx: [{ xp: 150 }] },
          falha: { txt: 'Milhares de nomes, nenhum conhecido. É um alívio, e não é.' } },
        { id: 'at_luta', t: 'Enfrentar os mortos que vieram buscar a tabuleta à força', luta: { inim: [['l_degredado', 3]] } },
        venderSombra('at_sombra')
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.arquivo,
      sociedade: 'edito', musica: 'abismo', luz: 'penumbra', perigo: 1
    },

    /* ==================================================================
       O FORNO DE NOVE VOLTAS (pelas celas de sono do Mosteiro do Sono Frio)
       ================================================================== */
    'lug:m2_sono_frio/subsolo/abismo': {
      n: 'Lanterna Funda: o Forno de Nove Voltas', chamada: 'Descer pela escada em zigue-zague até o brilho vermelho', estrato: 'abismo', variante: 'templo',
      acesso: {
        se: { flag: 'amb_lan_sono' }, teste: { sv: 'con', cd: 12 }, revela: 'amb_lan_sono',
        fechado: 'Nos beirais enterrados, os nichos vazios do oitavo andar parecem todos iguais, e a escada estreita no fundo de um deles só aparece para quem procurou com cuidado. O frio do caminho, muito abaixo do mosteiro, fecha o peito de quem não respira devagar.'
      },
      txt: {
        desc: 'No fundo da escada, uma câmara redonda de gelo com o único fogo grande de Lanterna Funda: um forno de bronze de nove anéis, aceso há cem anos, onde os alquimistas cozinham a pílula das nove voltas, de cinábrio e ouro, que dá a vida sem fim ou mata, conforme o forno. Em volta, prateleiras de cabaças, frascos, ameixas secas que dizem ser de jade, e gente de olhos vermelhos de não dormir.',
        clima: ['O forno respira, e os anéis de bronze brilham um por um.', 'Uma alquimista prova uma pílula e anota a própria febre.', 'Uma ameixa seca numa redoma de gelo, sem etiqueta.', LEI],
        sentidos: { cheiro: 'Cinábrio, ouro derretido e fumaça doce.', som: 'O borbulhar do forno, e alguém contando: uma, duas, nove.', luz: 'Vermelha do forno, refletida em todo o gelo.' },
        gente: 'Os Alquimistas do Forno de Nove Voltas, curiosos, febris e educados, e a Mestra Yue-Ren, velha com cara de quarenta anos, que pergunta tudo e não sente pena de nada.'
      },
      pontos: [
        { id: 'fn_sinal', t: 'Recusar com educação a pílula vermelha oferecida', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: 'A pílula vermelha não se engole: é o sinal. Quem a devolve, com as duas mãos, ouve "Quantas voltas?" e responde "Nove, e a décima é tua". A Mestra Yue-Ren se aproxima, curiosa, e explica o que o Forno oferece: pílulas de cura, de frio, de alquimia rara; o Manual; e o que eles sabem de como os imortais param de morrer. E o que cobra: cobaias, ou que alguém prove uma pílula nova, ou uma ameixa de jade.', fx: [{ rep: 'soc_forno', v: 1 }, { xp: 50 }] },
          falha: { txt: 'A pílula é engolida por engano. Ela não faz nada, por enquanto. Os alquimistas anotam, interessados, e esperam.', fx: [{ cond: 'envenenado', em: 'ator' }] } },
        { id: 'fn_iniciacao', t: 'Engolir a pílula da primeira volta e aguentar três dias de febre', se: { rep: ['soc_forno', '>=', 1] }, mostrar: 'O Forno só oferece a primeira volta a quem conhece o sinal.', uma: 1, teste: { sv: 'con', cd: 15 },
          ok: { txt: 'Três dias de febre num catre de gelo, vendo o forno girar mesmo de olhos fechados, ouvindo a contagem. No quarto dia, a febre vai embora e leva junto um cansaço que estava ali havia anos. Yue-Ren anota tudo, sem sorrir. "Sobreviveu", diz. "Interessante." É o maior elogio do Forno.', fx: [{ rep: 'soc_forno', v: 1 }, { flag: 'amb_lan_forno' }, { dias: 3 }, { cura: 'tudo', em: 'ator' }, { xp: 300 }] },
          falha: { txt: 'A febre não para no terceiro dia. Nem no quarto. Quem engoliu acorda no sexto, fraco, com o gosto de ouro na boca, e uma alquimista anotando, desapontada, "resistência média".', fx: [{ dias: 5 }, { dano: '3d6', t: 'ven', em: 'ator' }] } },
        { id: 'fn_nova', t: 'Provar uma pílula nova, de efeito ainda desconhecido', teste: { sv: 'con', cd: 14 },
          ok: { txt: 'A pílula queima a garganta, depois esfria, depois nada. Uma hora mais tarde, os dedos param de doer de frio, e não voltam a doer até a manhã seguinte. Yue-Ren paga em papel de prata e pede para voltar daqui a uma lua, "para ver o que sobrou".', fx: [{ ouro: 20 }, { cura: '2d8', em: 'ator' }, { rep: 'soc_forno', v: 1 }] },
          falha: { txt: 'A pílula deixa a língua dormente, depois os lábios, depois a vista. Por uma hora, o mundo inteiro é vermelho de forno. Yue-Ren anota, e paga do mesmo jeito: a ciência também se paga quando dá errado.', fx: [{ ouro: 20 }, { cond: 'envenenado', em: 'ator' }, { dano: '2d6', t: 'ven', em: 'ator' }] } },
        { id: 'fn_ameixa', t: 'Perguntar pela ameixa da redoma', txt: 'Yue-Ren olha a ameixa como quem olha uma pessoa que ama e não suporta. "Dizem que é de jade", diz. "Do pomar do Poente. Dizem que uma, só uma, verdadeira, desceu até aqui." Ela não diz se é esta. Não diz se provou. Diz que as ameixas de jade amadurecem uma vez a cada três mil anos, e que ela tem tempo.' },
        { id: 'fn_luta', t: 'Enfrentar o que escapou do forno', luta: { inim: [['srd_mefite_magma', 2], ['srd_mefite_gelo', 2]] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.forno,
      sociedade: 'forno', musica: 'abismo', luz: 'penumbra', perigo: 1
    },
    'lug:m2_sono_frio/subsolo/abismo/interior': {
      n: 'A Câmara do Manual', chamada: 'Entrar na câmara onde se guarda o Manual do Forno', estrato: 'interior', variante: 'biblioteca',
      txt: {
        desc: 'Atrás do forno, uma câmara pequena e fria, com uma mesa de pedra e, em cima dela, aberto, o Manual do Forno de Nove Voltas, de páginas de seda escritas em vermelho. Dizem que ninguém consegue lê-lo até o fim sem envelhecer. Na parede, retratos de alquimistas que tentaram: cada um mais velho que o anterior, alguns no mesmo ano.',
        clima: ['Páginas de seda vermelha se viram sozinhas, devagar.', 'Retratos de gente que envelheceu lendo.', 'Uma cadeira com o assento gasto, de muito tempo sentado.'],
        sentidos: { cheiro: 'Seda velha e cinábrio.', som: 'Páginas virando, e o forno do outro lado da parede.', luz: 'Uma vela vermelha, que não diminui.' }
      },
      pontos: [
        { id: 'cm_ler', t: 'Ler o Manual até onde aguentar', teste: { per: 'arcanismo', cd: 16 },
          ok: { txt: 'Uma página, duas, nove: a respiração, o frio, o forno, a ordem dos metais. Na décima, a mão para sozinha, porque ela entendeu antes da cabeça que a página seguinte custa um ano. Quem parou a tempo sai sabendo uma coisa que poucos sabem, e com um fio branco novo no cabelo.', fx: [{ xp: 250 }] },
          falha: { txt: 'A leitura não para quando devia. Quando os olhos conseguem sair da seda, as mãos estão mais velhas, as costas doem de outro jeito, e um alquimista, ao lado, já está pintando o retrato.', fx: [{ cond: 'envelhecido', em: 'ator' }, { xp: 100 }] } },
        { id: 'cm_retratos', t: 'Olhar os retratos dos que tentaram', txt: 'Rostos moços que viram velhos em três retratos. Um deles, o último, é de uma mulher de cara de quarenta anos, pintada há cem. Embaixo, numa letra firme: "parei na nona página". Os alquimistas dizem que é a Mestra. Ela, quando perguntam, diz que não lembra de ter posado.' },
        { id: 'cm_pausa', t: 'Descansar na cadeira gasta, de costas para o Manual', descanso: 'curto' }
      ],
      substitui: ['pontos'],
      musica: 'abismo', luz: 'penumbra', perigo: 0
    }
  });
})();
