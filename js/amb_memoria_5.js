/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Império da Memória (5/5): Qasr-Velado (a cidade sem espelhos,
   com os seus bairros) e o MUNDO DE BAIXO da Memória.
   Natrão, a Cidade dos Embalsamadores, tem cinco entradas (REINOS_BAIXO.cidades.natrao.entradas), e cada uma desce a
   um bairro diferente da mesma cidade secreta, com sociedade, gente e perigos próprios:
     Túmulos de Sal     -> a Rua das Portas Falsas (e a Câmara de Ankaret)
     Arquivo de Areia   -> a Feira Funda dos Nomes (e a Tenda Sem Manga) · os Ladrões de Nomes
     Minas de Azhar     -> o Poço do Raio Emprestado (e o Pote Emborcado) · o Olho de Ouro
     Salinas de Tamar   -> o Bairro dos Salgadores (e o Salão das Mesas Inclinadas)
     Cisterna           -> a Rua da Balança (e a Casa da Pena) · a Casa da Pena
   Também os abismos da capital (o templo de antes do vidro) e de Qasr (o poço dos espelhos quebrados).
   Contrato: docs/MUNDO.md §4. Só AMB.registrar e AMB.registrarMuitos; flags com prefixo amb_. */
'use strict';

(() => {
  AMB.registrarMuitos({
    /* ==================================================================
       QASR-VELADO, A CIDADE SEM ESPELHOS
       ================================================================== */
    'lug:m2_qasr': {
      txt: {
        desc: 'Qasr-Velado aparece no meio das dunas como um punhado de cubos de barro sem janelas, ligados por passagens cobertas. Não há um espelho em lugar nenhum: os poços são cobertos, as jarras são de barro opaco, até as facas são foscas, raspadas com areia. Homens e mulheres andam de rosto coberto, e nas paredes há olhos riscados a carvão. Os velados dizem que o espelho é a boca por onde o Imperador come, e o tributo de Qasr chega sempre completo, e ninguém sabe como.',
        clima: ['Um guarda de véu azul estende um pano a quem chega.', 'Uma passagem coberta, fresca e escura, cheira a cominho e a barro molhado.', 'Dois velados se cumprimentam tocando a testa, sem ver o rosto um do outro, e se reconhecem pela voz.'],
        sentidos: { cheiro: 'barro molhado, cominho e lã', som: 'vozes abafadas por véu e passos em passagens cobertas', luz: 'penumbra de passagem coberta e sol branco nas praças' },
        gente: 'Velados de véu azul, verde, cinza e negro, uma cor para cada família; o conselho das anciãs; os Vasos, que vivem numa casa atrás do poço e sorriem; e caravaneiros de farinha que chegam da Terra Magra e não perguntam nada.'
      },
      historia: {
        fundacao: 'Qasr foi fundada por uma família de polidoras que fugiu de Mil Espelhos depois de ver, num espelho que polia, a própria mãe sendo levada. Elas quebraram todos os espelhos que tinham e cobriram o rosto, e a lei antiga da cidade nasceu numa noite: nenhum espelho, nenhum rosto à mostra.',
        ferida: 'O Império aceitou uma cidade sem espelhos porque o tributo de Qasr chega sempre completo, em dia. Qasr paga pelos Vasos: a cada lua, alguém sorteado passa uma noite ouvindo a cidade inteira contar o que deve, e de manhã entrega tudo ao escrivão, de uma vez, e fica vazio como jarro lavado.',
        agora: 'O sorteio da pedra branca está ficando difícil de aceitar. Há jovens que fogem antes da lua, há famílias que escondem os seus no dia do saco de couro, e o conselho das anciãs, que sempre chamou aquilo de aritmética, começou a discutir em voz baixa.',
        segredo: 'Debaixo dos esgotos de Qasr há um poço tapado com uma laje, cheio dos cacos de todos os espelhos que a cidade quebrou em gerações. Os velados juram que não há um espelho inteiro em Qasr. Há um, lá embaixo, e alguém troca o véu dele.',
        quem: [
          { n: 'Sitt Wardah', papel: 'anciã do conselho, de véu negro', quer: 'que a cidade continue de pé e o tributo continue completo', teme: 'que alguém de fora pergunte, em voz alta, como' },
          { n: 'Yusra da Pedra Branca', papel: 'antiga Vaso, a única que voltou a lembrar um pouco', quer: 'contar à cidade o que se ouve na noite da contagem', teme: 'que a cidade não queira ouvir' },
          { n: 'Karim Fosco', papel: 'ferreiro que raspa as facas com areia até perderem o brilho', quer: 'fazer uma lâmina que corte sem brilhar', teme: 'o reflexo na lâmina de um forasteiro' }
        ]
      },
      pontos: [
        { id: 'veu', t: 'Aceitar o véu e cobrir o rosto', txt: 'O pano é de lã leve, azul, e tem cheiro de casa. Com ele, a cidade muda: as pessoas param de desviar, cumprimentam com dois dedos na testa, e uma mulher oferece água sem ver de quem é o rosto. Em Qasr, quem cobre o rosto é de casa.' },
        { id: 'olhos', t: 'Ler os olhos riscados a carvão nas paredes', teste: { per: 'investigacao', cd: 13 }, ok: { txt: 'Não são olhos abertos: são olhos fechados, todos, riscados com cuidado, com cílios. Um velado diz que é para o Imperador, se vier pela parede, achar a cidade dormindo. E ri, por trás do véu.', fx: [{ xp: 15 }] }, falha: { txt: 'Olhos e mais olhos, a carvão, e a sensação de que algum deles está aberto.' } },
        { id: 'vasos', t: 'Perguntar pelos Vasos', txt: 'Ninguém responde direito. Uma velha aponta com o queixo uma casa atrás do poço, de porta azul, de onde sai um cheiro de pão e um silêncio de gente feliz demais. "Eles pagam por nós", diz. "Nós penteamos o cabelo deles." E vai embora, porque é tudo o que se diz.' },
        { id: 'rosto', t: 'Tirar o véu no meio da praça, de propósito', teste: { per: 'atuacao', cd: 14 }, ok: { txt: 'A rua inteira vira as costas, como uma onda. Mas uma moça de véu verde, depois de muito tempo, vira de volta, e olha, e não diz nada. Pela fresta do véu, você acha que viu um sorriso.' }, falha: { txt: 'A rua vira as costas e não volta. Por um dia, ninguém em Qasr vende nada a você.', fx: [{ rep: 'povo', v: -1 }] } }
      ]
    },
    'lug:m2_qasr/ceu': {
      n: 'O Céu Sem Reflexo', variante: 'aereo', chamada: 'Olhar o céu de Qasr',
      substitui: ['pontos'],
      txt: {
        desc: 'Em Qasr os poços são cobertos e as jarras são opacas, e por isso o céu não se repete em lugar nenhum: existe só lá em cima, uma vez. Os velados levantam a ponta do véu para olhar as estrelas, e baixam depressa, como quem rouba. Dizem que, de todas as coisas que brilham, só as estrelas não comem, porque estão longe demais.',
        clima: ['Um velado levanta a ponta do véu, olha o céu e baixa.', 'Nenhum poço, nenhuma jarra, nenhuma faca devolve a lua.']
      },
      pontos: [
        { id: 'olhar', t: 'Olhar o céu com um velado, de véu levantado', txt: 'Ele levanta o véu só até os olhos e aponta a lua: "Lá. O olho de Sahr que ele perdeu. Olho que não vê." Diz que é a única coisa redonda e brilhante de que Qasr gosta, e baixa o véu antes que alguém veja os olhos dele, que são castanhos e cansados.' },
        { id: 'estrela', t: 'Procurar no céu a estrela que os velados chamam de Primeira', teste: { per: 'natureza', cd: 14 }, ok: { txt: 'É uma estrela pequena, ao sul, que só aparece na lua nova. Os velados dizem que é a polidora que quebrou o primeiro espelho, e que ela olha a cidade de cima para garantir que ninguém conserte nenhum.', fx: [{ xp: 15 }] }, falha: { txt: 'Muitas estrelas pequenas ao sul. Nenhuma diferente das outras.' } }
      ],
      luz: 'dia', perigo: 0, musica: 'ceu'
    },
    'lug:m2_qasr/alto': {
      n: 'Os Telhados Ligados', variante: 'telhado', chamada: 'Subir aos telhados de Qasr',
      substitui: ['pontos'],
      txt: {
        desc: 'Os cubos de barro de Qasr têm telhados planos ligados por pranchas, e à noite os velados andam por cima da cidade em vez de por dentro, de casa em casa, levando recados e comida. Lá de cima, sem janela nenhuma, a cidade parece um tabuleiro de dados sem pontos, e as passagens cobertas, por baixo, são as veias.',
        clima: ['Uma prancha range, e uma sombra de véu atravessa de um telhado para outro.', 'O vento das dunas sobe pelos telhados e levanta as pontas dos véus estendidos para secar.']
      },
      pontos: [
        { id: 'recado', t: 'Levar um recado de telhado em telhado', teste: { per: 'acrobacia', cd: 13 }, ok: { txt: 'O recado é uma pedrinha embrulhada em pano, de uma casa de véu verde para uma de véu cinza. Você não sabe o que diz. Quando entrega, a velha de véu cinza segura a sua mão um instante e diz: "Ele foi antes da lua." E chora sem som, de alívio.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'A prancha vira, e você desce por dentro de uma casa que não é sua, pelo teto, no meio do jantar de uma família inteira, que não mostra o rosto nem para se assustar.', fx: [{ dano: '1d4', t: 'cont' }] } },
        { id: 'tabuleiro', t: 'Olhar a cidade lá de cima', txt: 'Um tabuleiro de cubos sem janelas, e no meio, a praça do poço coberto, e atrás dele uma casa de porta azul, a única de Qasr que tem uma fresta no telhado, por onde sobe fumaça de pão. Os Vasos têm o único fogão que se vê de cima.' }
      ],
      luz: 'dia', perigo: 0, musica: 'alto'
    },
    'lug:m2_qasr/interior': {
      n: 'O Véu Pesado', variante: 'taverna', chamada: 'Entrar n’O Véu Pesado',
      substitui: ['pontos'],
      txt: {
        desc: 'A taverna de Qasr é escura de propósito, com tapetes no chão e almofadas em roda, e uma regra pintada na porta: aqui não se olha para o rosto de ninguém. Come-se levantando o véu por baixo, de lado, com a mão esquerda, e os velados fazem isso com uma elegância que leva anos para aprender. Os forasteiros derramam a sopa.',
        clima: ['Alguém ri por trás do véu, e a almofada inteira ri junto.', 'Um forasteiro derrama a sopa no véu emprestado, e ninguém olha, por educação.'],
        sentidos: { cheiro: 'sopa de lentilha, pão e lã', som: 'colheres de barro e risos abafados', luz: 'pouca, de propósito, e nenhuma que reflita' },
        gente: 'Velados de todas as cores, caravaneiros de farinha e o taverneiro, de véu negro, que reconhece cada um pela voz e pelo jeito de sentar.'
      },
      pontos: [
        { id: 'sopa', t: 'Comer sopa levantando o véu por baixo', teste: { atr: 'des', cd: 12 }, ok: { txt: 'Você acerta o jeito: o véu de lado, a colher por baixo, sem mostrar mais que o queixo. Uma velha de véu cinza aplaude batendo os dedos na almofada. Diz que você come como gente de Qasr.', fx: [{ cura: '1d6' }, { rep: 'povo', v: 1 }] }, falha: { txt: 'A sopa vai no véu, no colo e no tapete. Ninguém olha. Alguém, sem olhar, passa um pano.', fx: [{ cura: '1d4' }] } },
        { id: 'farinha', t: 'Sentar com os caravaneiros da farinha', teste: { per: 'intuicao', cd: 15 }, ok: { txt: 'A farinha vem do Moinho dos Ossos, na Terra Magra, e é boa, branca e barata. Os caravaneiros falam de tudo, menos do moinho. Quando você pergunta, um deles diz que farinha é farinha, e o outro, depois de muito tempo, diz baixinho que em Qasr ninguém pergunta do que ela é feita, e que é por isso que eles vendem aqui.', fx: [{ xp: 20 }, { descobre: 'm2_moinho_ossos' }] }, falha: { txt: 'Eles falam de estrada e de preço, e oferecem um saco de farinha barata.' } },
        { id: 'rumores', t: 'Ouvir as vozes sem rosto', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir n’O Véu Pesado', acao: 'estalagem' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },
    'lug:m2_qasr/subsolo': {
      n: 'Os Esgotos Foscos', variante: 'esgoto', chamada: 'Descer aos esgotos de Qasr',
      substitui: ['pontos', 'encontros'],
      txt: {
        desc: 'Até o esgoto de Qasr é fosco: a água corre em canaletas cobertas por placas de barro, para não refletir nada, e as paredes foram raspadas com areia. Lá embaixo os velados descem sem véu, porque no escuro não há rosto, e é o único lugar da cidade onde se ouve gente falando de cara limpa. No fundo de um corredor, uma laje pesada, com um olho fechado riscado a carvão.',
        clima: ['Uma voz sem véu ri no escuro, alta, e se cala de vergonha.', 'A água corre debaixo das placas de barro com um som de conversa.', 'A laje do fundo está fria, e o olho riscado nela parece mais fundo que os outros.'],
        sentidos: { cheiro: 'água de esgoto e barro', som: 'água escondida e vozes sem véu', luz: 'nenhuma' }
      },
      pontos: [
        { id: 'vozes', t: 'Escutar as vozes sem véu no escuro', txt: 'Duas pessoas conversam no escuro, de cara limpa, sobre o sorteio da lua. Uma diz que vai fugir. A outra diz que, se ela fugir, a pedra branca cai para outra pessoa, e que a outra pessoa pode ser ela. Ficam em silêncio. Depois, uma diz: "Vamos as duas, então." E riem baixinho, as duas, de cara limpa.' },
        { id: 'laje', t: 'Examinar a laje com o olho riscado', teste: { per: 'investigacao', cd: 14 }, ok: { txt: 'A laje foi mexida há pouco tempo: há marcas de alavanca na borda e pó de vidro nas frestas. Alguém de Qasr desce aqui, por baixo da laje, e volta.', fx: [{ flag: 'amb_qasr_laje' }, { xp: 25 }] }, falha: { txt: 'Uma laje pesada e um olho riscado. Mais nada.' } }
      ],
      encontros: [{ p: 2, g: [['srd_rato_gigante', 3]] }, { p: 1, g: [['srd_enxame_insetos', 2]] }, { p: 1, g: [['srd_gosma_cinzenta', 1]] }],
      luz: 'trevas', perigo: 1, musica: 'subsolo'
    },
    'lug:m2_qasr/subsolo/abismo': {
      n: 'O Poço dos Espelhos Quebrados', variante: 'escadaria', chamada: 'Levantar a laje e descer ao poço',
      substitui: ['pontos', 'encontros'],
      acesso: { teste: { atr: 'for', cd: 15 }, fechado: 'No fundo dos esgotos de Qasr há uma laje pesada com um olho fechado riscado a carvão. Os velados dizem que ali embaixo não se desce, e a laje é pesada como uma lei.', revela: 'amb_qasr_laje' },
      txt: {
        desc: 'Debaixo da laje, uma escadaria em caracol desce por dentro de um poço largo, e o poço está cheio, do fundo até quase a boca, de cacos de espelho: todos os espelhos de Qasr, quebrados por lei em gerações e jogados aqui. A escada desce entre eles, e de cada caco um pedaço de lembrança paga olha para cima: um olho, uma boca, uma mão. Os velados dizem que espelho quebrado não come. Aqui embaixo, parece que mastiga.',
        clima: ['Mil cacos refletem a tocha, e o poço inteiro vira um olho de inseto.', 'Um caco escorrega sozinho, e outros escorregam atrás dele, como areia.', 'Da parte mais funda vem um som de vidro esfregado em vidro.'],
        sentidos: { cheiro: 'pó de vidro e ar parado', som: 'vidro em vidro, devagar', luz: 'a tocha, devolvida em mil pedaços' },
        gente: 'Ninguém. Ou ninguém que admita ter descido.'
      },
      pontos: [
        { id: 'cacos', t: 'Olhar os pedaços de lembrança nos cacos', teste: { sv: 'sab', cd: 15 }, ok: { txt: 'Pedaços. Um sorriso, metade de uma porta, a mão de um velho num rosto. Nenhum caco tem uma lembrança inteira, e por isso, você entende, nenhum pode ser levado: espelho quebrado não consegue juntar o que mostra. É isso que Qasr fez. Quebrou o prato.', fx: [{ xp: 40 }] }, falha: { txt: 'Os pedaços entram pelos olhos um por um, e por uma hora você é um mosaico de gente que não conhece.', fx: [{ cond: 'esquecido' }] } },
        { id: 'fundo', t: 'Descer até onde a escada some nos cacos', teste: { per: 'acrobacia', cd: 15 }, ok: { txt: 'No fundo, a escada termina numa laje, e em cima dela, deitado de face para cima, um espelho inteiro, do tamanho de uma porta: o único espelho inteiro de Qasr. Está coberto com um véu azul, e o véu foi trocado há pouco tempo.', fx: [{ flag: 'amb_qasr_espelho' }, { xp: 30 }] }, falha: { txt: 'Os cacos escorregam, e você escorrega com eles, e chega ao fundo mais depressa e mais cortado do que queria.', fx: [{ dano: '2d4', t: 'cort' }, { flag: 'amb_qasr_espelho' }] } },
        { id: 'veu', t: 'Levantar o véu azul do espelho inteiro', se: { flag: 'amb_qasr_espelho' }, uma: 1, teste: { sv: 'sab', cd: 16 }, ok: { txt: 'Debaixo do véu, o espelho não mostra lembrança paga. Mostra a praça do poço de Qasr, lá em cima, agora, e na praça, sentados em fila, de olhos fechados, os Vasos. Um deles abre os olhos e olha para você através do vidro. Você baixa o véu. Agora sabe por onde o tributo de Qasr sobe completo, e não sabe o que fazer com isso.', fx: [{ xp: 60 }, { trevas: 1 }, { flag: 'amb_qasr_segredo' }] }, falha: { txt: 'O espelho mostra você, de frente, de rosto nu, no fundo de um poço de cacos, e isso é pior do que qualquer lembrança.', fx: [{ cond: 'amedrontado' }] } },
        { id: 'reflexos', t: 'Enfrentar os reflexos que se juntam dos cacos', uma: 1, txt: 'Os cacos se mexem, se juntam, e se levantam em forma de gente, feitos de mil pedaços de mil lembranças, com a sua silhueta.', luta: { inim: [['reflexo', 3]], ok: { txt: 'Os reflexos se desfazem de novo em cacos, e o poço fica quieto, um pouco mais fundo do que antes.', fx: [{ xp: 50 }] } } }
      ],
      encontros: [{ p: 2, g: [['reflexo', 2]] }, { p: 1, g: [['srd_enxame_insetos', 2]] }],
      luz: 'trevas', perigo: 2, musica: 'abismo'
    },

    /* ---------------------------- os bairros de Qasr ---------------------------- */
    'lug:m2_qasr/b:mercado': {
      n: 'O Mercado Fosco', variante: 'mercado', chamada: 'Andar até o Mercado Fosco',
      txt: {
        desc: 'O mercado de Qasr é uma passagem coberta comprida, com bancas dos dois lados, e nada nele brilha: jarras de barro opaco, facas raspadas com areia, panelas de cobre enegrecido de propósito, contas de osso em vez de vidro. Os véus são a mercadoria mais bonita, de lã e de linho, de todas as cores, e quem compra um véu escolhe pela cor da família que quer parecer.',
        clima: ['Uma vendedora de véus esfrega um pano entre os dedos de um freguês para ele sentir a lã.', 'Um ferreiro raspa uma lâmina nova com areia até ela ficar cinzenta.'],
        gente: 'Vendedores velados, caravaneiros de passagem e forasteiros que querem um véu para atravessar a cidade sem que todo mundo vire as costas.'
      },
      pontos: [
        { id: 'loja', t: 'Negociar nas bancas do Mercado Fosco', loja: 'm2_caravana' },
        { id: 'veu', t: 'Escolher um véu de cor de família', txt: 'Azul para os da água, verde para os do campo, cinza para os da pedra, negro para os do conselho. A vendedora pergunta de que família você quer parecer. Você escolhe uma, e ela ri, e diz que é a da avó dela, e que agora você tem uma avó em Qasr.' },
        { id: 'faca', t: 'Pedir ao ferreiro uma faca que não brilha', teste: { per: 'persuasao', cd: 13 }, ok: { txt: 'Ele raspa a sua faca com areia fina, devagar, até ela ficar cinzenta como pedra. Diz que corta igual, e que agora nenhum espelho vê a sua mão chegando. Não cobra: diz que gosta de forasteiro que pede isso.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'Ele raspa e cobra, e diz que forasteiro não precisa de faca fosca, precisa de juízo.', fx: [{ ouro: -1 }] } }
      ]
    },
    'lug:m2_qasr/b:templos': {
      n: 'O Pátio dos Olhos Fechados', variante: 'templos', chamada: 'Andar até o Pátio dos Olhos Fechados',
      txt: {
        desc: 'Qasr não tem repartição de reza nem frasco de deus. Tem um pátio quadrado, cercado de paredes cobertas de olhos fechados riscados a carvão, milhares, de todas as mãos e todas as idades, e ali os velados rezam de olhos fechados, sem estátua, sem selo e sem taxa. Os escribas do Império chamam isso de heresia. Qasr chama de silêncio.',
        clima: ['Uma velha risca mais um olho fechado na parede, devagar, com cílios.', 'Vinte velados de joelhos, de olhos fechados, e nenhum som.'],
        gente: 'Velados de joelhos, de todas as cores, e de vez em quando um viajante de Mil Espelhos que reza aqui escondido, porque aqui ninguém anota.'
      },
      pontos: [
        { id: 'rezar', t: 'Rezar de olhos fechados com os velados', acao: 'templo' },
        { id: 'riscar', t: 'Riscar um olho fechado na parede', uma: 1, fx: [{ cond: 'abencoado' }, { flag: 'amb_qasr_olho' }], txt: 'Uma velha estende o carvão. Você risca, e ela corrige os cílios do seu olho com o dedo, com cuidado. "Agora você também está dormindo para ele", diz. "Durma bem."' },
        { id: 'escriba', t: 'Falar com o viajante de Mil Espelhos que reza escondido', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'É um escriba de lenço listrado, sem lenço. Conta que vem aqui uma vez por ano para rezar sem frasco, e que é a única reza dele que ninguém guarda. Pede que você não diga o rosto dele a ninguém. Você não viu o rosto dele.', fx: [{ xp: 20 }] }, falha: { txt: 'Ele se levanta e vai embora antes que você chegue perto.' } }
      ]
    },
    'lug:m2_qasr/b:templos/interior': {
      n: 'A Sala das Pálpebras', variante: 'nave', chamada: 'Entrar na sala escura do pátio',
      substitui: ['pontos'],
      txt: {
        desc: 'No fundo do pátio, uma sala sem luz nenhuma, onde se entra de olhos fechados e de mão na parede. As paredes são cobertas de pálpebras esculpidas no barro, em relevo, para serem lidas com os dedos como letras, e quem passa a mão sente cílios, rugas e lágrimas de barro. Dizem que é a única oração escrita de Qasr, e que diz uma coisa só, repetida: não olhe.',
        clima: ['Os dedos de alguém passam nas pálpebras de barro, devagar, no escuro.', 'Uma respiração, perto, de alguém que você não vê e que não vê você.'],
        sentidos: { luz: 'nenhuma, de propósito' }
      },
      pontos: [
        { id: 'ler', t: 'Ler com os dedos as pálpebras de barro', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Não é só "não olhe". No meio das pálpebras há uma diferente: aberta, só uma, pequena, com uma porta desenhada dentro da pupila. Os dedos voltam a ela duas vezes. Ninguém em Qasr fala dela.', fx: [{ xp: 35 }] }, falha: { txt: 'Cílios, rugas, lágrimas, e os dedos cansam antes de entender.' } },
        { id: 'ficar', t: 'Ficar no escuro, de olhos fechados, sem fazer nada', descanso: 'curto' }
      ],
      luz: 'trevas', perigo: 0, musica: 'templo'
    },
    'lug:m2_qasr/b:nobre': {
      n: 'As Casas do Conselho', variante: 'nobre', chamada: 'Andar até as Casas do Conselho',
      txt: {
        desc: 'As famílias mais velhas de Qasr moram em cubos maiores, de barro mais grosso, em volta de um pátio onde o conselho das anciãs se reúne no escuro, de véu negro, sem que uma veja o rosto da outra. Dizem que é por isso que o conselho é justo: ninguém vota pela cara de ninguém. Os forasteiros dizem que é por isso que ninguém sabe quem decidiu.',
        clima: ['Vozes velhas discutem no escuro do pátio, sem pressa, como quem discute a chuva.', 'Uma anciã atravessa o pátio de véu negro, e todos os outros véus se inclinam.'],
        gente: 'Anciãs de véu negro, criados de véu cinza e, nos dias de sorteio, as famílias que vêm pedir que a pedra branca não caia para os seus.'
      },
      pontos: [
        { id: 'conselho', t: 'Ouvir de longe o conselho das anciãs', teste: { per: 'furtividade', cd: 14 }, ok: { txt: 'Discutem o sorteio. Uma diz que é aritmética: um paga por mil. Outra diz, mais baixo, que a aritmética está errada, porque o um também é mil, por dentro, e que ninguém nunca contou isso. Silêncio. Depois votam, e você não sabe quem ganhou.', fx: [{ xp: 30 }] }, falha: { txt: 'Uma criada de véu cinza aparece do seu lado e pede, educada, que você ouça outra coisa.' } },
        { id: 'pedir', t: 'Ver as famílias que vêm pedir ao conselho', txt: 'Uma mãe, de véu azul, de joelhos no pátio, diz o nome do filho em voz alta, que em Qasr é quase gritar. Pede que a pedra não caia para ele. O conselho, no escuro, não responde. A mãe se levanta e vai embora. Ninguém sabe se o pedido conta.' }
      ]
    },
    'lug:m2_qasr/b:cortico': {
      n: 'As Passagens Cobertas', variante: 'cortico', chamada: 'Andar pelas passagens cobertas',
      txt: {
        desc: 'A Qasr dos pobres é um labirinto de passagens cobertas, tão estreitas que dois velados se cruzam de lado, e tão escuras que de dia se anda pelo som. Aqui as famílias moram em cubos pequenos, um encostado no outro, e à noite cantam de porta em porta, de véu levantado, porque no escuro ninguém vê. É o lugar mais alegre da cidade e o único onde se ouve canto.',
        clima: ['Uma canção passa de porta em porta, cada casa cantando um verso.', 'Alguém tropeça no escuro e pede desculpas a uma parede.'],
        sentidos: { som: 'canto à noite, sem véu, de porta em porta' },
        gente: 'Tecelões, oleiros, carregadores e os velhos que sabem o caminho de cada passagem de cor.'
      },
      pontos: [
        { id: 'cantar', t: 'Cantar um verso quando a canção passar pela sua porta', teste: { per: 'atuacao', cd: 12 }, ok: { txt: 'A canção chega, e você canta o verso que inventa, e a casa seguinte responde, e a canção leva o seu verso embora pelas passagens, e você ouve, muito longe, alguém cantar de novo o que você cantou.', fx: [{ rep: 'povo', v: 1 }, { cond: 'inspirado' }] }, falha: { txt: 'Você erra o verso, e a casa seguinte ri, e canta o certo, e a canção segue sem você.' } },
        { id: 'guia', t: 'Pedir a um velho que guie vocês pelas passagens', txt: 'Ele anda na frente de mão na parede, contando portas em voz baixa, e conta a vida de cada uma: aqui morou a polidora que fundou a cidade, aqui casaram dois que não se viram o rosto até a noite de núpcias, aqui alguém tirou a pedra branca e foi embora antes da lua. "Esta passagem não acaba", diz, no fim. "Só muda de nome."' }
      ]
    },
    'lug:m2_qasr/b:portao': {
      n: 'A Porta dos Panos', variante: 'portao', chamada: 'Andar até a Porta dos Panos',
      txt: {
        desc: 'Na porta de Qasr, um guarda de véu azul estende um pano a cada um que chega, e ao lado dele há um cesto com véus de todas as cores, lavados, para emprestar. Na saída oeste esperam as caravanas de farinha da Terra Magra, de sacos brancos empilhados, e ninguém pergunta do que é feita a farinha. É a única porta do deserto onde não há escrivão pedindo lembrança.',
        clima: ['O guarda estende um pano, e um forasteiro hesita antes de pegar.', 'Uma caravana de farinha sai em silêncio, e o pó branco fica no ar.'],
        gente: 'Guardas de véu azul, caravaneiros de farinha, e viajantes que pararam em Qasr justamente porque aqui ninguém anota nada.'
      },
      pontos: [
        { id: 'pano', t: 'Aceitar o pano do guarda da porta', txt: '"O rosto aqui não se mostra", diz ele, como diz a cada um. "Rosto mostrado é rosto que alguém pode lembrar, e o que se lembra se cobra." Você cobre o rosto, e ele acena com a cabeça, e o cesto de véus fica um pouco mais leve.' },
        { id: 'sacos', t: 'Examinar um saco de farinha da caravana', teste: { per: 'medicina', cd: 15 }, ok: { txt: 'É farinha boa, fina e branca. No fundo do saco, misturado, um grão mais duro, poroso, que não é de trigo. Você não sabe o que é. O caravaneiro vê o grão na sua mão e vira as costas.', fx: [{ xp: 25 }, { descobre: 'm2_moinho_ossos' }] }, falha: { txt: 'Farinha. Branca, fina, barata. O caravaneiro oferece um saco pela metade do preço.' } }
      ]
    },

    /* ==================================================================
       O TEMPLO DE ANTES, debaixo da Cidade dos Mil Espelhos
       ================================================================== */
    'lug:mil_espelhos/subsolo/abismo': {
      n: 'O Templo de Antes do Vidro', variante: 'templo', chamada: 'Passar pela grade de bronze da cisterna mais funda',
      substitui: ['pontos', 'encontros'],
      acesso: { teste: { per: 'investigacao', cd: 16 }, fechado: 'No fim da cisterna mais funda, depois da última estatueta de gata, a água some por uma grade de bronze velho. Do outro lado há degraus, mas a grade não tem tranca à vista, e quem não achar onde ela cede fica olhando o escuro.', revela: 'amb_mil_templo' },
      txt: {
        desc: 'Debaixo das cisternas há um templo que a cidade esqueceu de catalogar: uma sala de colunas de pedra amarela, mais velha que o vidro, afundada na terra quando Mil Espelhos foi coberta de prata. As estátuas dos deuses ainda estão de pé, e têm rosto: rostos de pedra pintados, de olhos de verdade, os únicos rostos inteiros de toda a capital. Henut de asas abertas, Khaurem de pele verde, o Íbis de paleta na mão, a Gata sentada. E ao lado de Henut, um pedestal vazio.',
        clima: ['Uma gota cai de uma coluna e escorre pelo rosto pintado de Henut como lágrima.', 'As estátuas olham para a entrada, e você tem a impressão de que olham para você.', 'Lá em cima, através da pedra, o tilintar de frascos de uma cidade inteira.'],
        sentidos: { cheiro: 'terra úmida, pedra velha e um incenso que ninguém acende há muito tempo', som: 'água pingando e um silêncio de lugar sagrado', luz: 'nenhuma: a tocha mostra os rostos um por um, e cada rosto parece acordar' },
        gente: 'Ninguém. Às vezes, uma viúva que desce pelas cisternas com uma vela, ajoelha diante de Henut e sobe antes de amanhecer.'
      },
      pontos: [
        { id: 'rostos', t: 'Olhar os rostos dos deuses, um por um', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Sahr de cabeça de gavião, com os dois olhos ainda inteiros. Henut chorando de olhos abertos. Khaurem, verde e cansado. O Íbis, de cálamo no ar, no meio de uma palavra. Rostos feitos para serem olhados, numa cidade onde é crime fazer rosto. Você entende de repente por que enterraram o templo: não por causa dos deuses, por causa das caras.', fx: [{ xp: 40 }] }, falha: { txt: 'A tocha tremula, e os rostos se mexem, ou parecem, e você recua até a parede.', fx: [{ cond: 'amedrontado' }] } },
        { id: 'pedestal', t: 'Examinar o pedestal vazio ao lado de Henut', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'A placa foi raspada a cinzel, como nos Túmulos de Sal: sobrou só o fim, o sinal de deusa e uma pequena porta aberta. No chão, diante do pedestal, alguém deixou há pouco um fio de cabelo amarrado num caco de vidro, como as viúvas fazem nas colunas de Henut. Há quem ainda reze para o pedestal vazio.', fx: [{ flag: 'amb_mil_pedestal' }, { xp: 40 }] }, falha: { txt: 'Uma placa raspada até ficar lisa. Mais nada.' } },
        { id: 'viuva', t: 'Esperar a viúva que desce de madrugada', txt: 'Ela desce com uma vela, ajoelha diante de Henut e canta o Lamento da Viúva sem som, só com a boca. Quando termina, vira para o pedestal vazio e faz uma reverência pequena, de lado, como a uma vizinha. Depois sobe, sem ver você, ou fingindo.' },
        { id: 'gata', t: 'Deixar uma tâmara aos pés da Gata do Pátio', uma: 1, fx: [{ cond: 'abencoado' }], txt: 'A estátua de Tamiu é a mais gasta: há gerações as mães passam a mão nela. Você deixa a tâmara. No escuro, uma gata de verdade vem, come, e se senta ao lado da de pedra, exatamente na mesma posição.' },
        { id: 'guardioes', t: 'Enfrentar os guardiões de pedra que acordam com a luz', uma: 1, txt: 'Nos cantos do templo, figuras de pedra de cabeça de chacal, que você tinha tomado por colunas, viram a cabeça para a tocha.', luta: { inim: [['gargula', 3]], ok: { txt: 'Os guardiões caem em pedaços aos pés dos deuses. Os rostos pintados não mudam, mas o silêncio do templo fica mais leve, como de quem agradece.', fx: [{ xp: 60 }] } } }
      ],
      encontros: [{ p: 1, g: [['gargula', 2]] }, { p: 1, g: [['sombra', 3]] }],
      luz: 'trevas', perigo: 1, musica: 'templo'
    },

    /* ==================================================================
       NATRÃO, A CIDADE DOS EMBALSAMADORES
       ================================================================== */

    /* ---------- pelos Túmulos de Sal: a Rua das Portas Falsas ---------- */
    'lug:tumulos_sal/subsolo/abismo': {
      n: 'Natrão: a Rua das Portas Falsas', variante: 'cidade', chamada: 'Descer atrás do sarcófago do rei raspado',
      substitui: ['pontos', 'encontros'],
      acesso: { teste: { per: 'investigacao', cd: 15 }, fechado: 'Atrás do sarcófago do rei raspado, o sal é mais escuro, e o ar que vem dali é quente e cheira a pão. Mas a parede é parede, e quem não souber onde empurrar fica do lado de cá.', revela: 'amb_natrao_portas' },
      sociedade: 'pena',
      txt: {
        desc: 'Atrás do sarcófago, degraus de sal descem até uma rua larga e escura de túmulos-capela, e cada túmulo tem na fachada uma porta falsa pintada: batente, tranca e tudo, uma porta por onde só os mortos passam. Os vivos de Natrão moram dentro dos túmulos, ao lado dos donos, e estendem roupa entre as portas falsas. Lá no alto, um raio de sol que desce por um poço é passado de espelho em espelho, e a rua inteira vive de luz emprestada.',
        clima: ['Um espelho de esquina gira, o raio emprestado passa para a rua seguinte, e esta fica no escuro.', 'Uma mulher repinta a porta falsa do túmulo onde mora, com o cuidado de quem pinta a porta de casa.', 'Alguém pergunta o seu nome, e você percebe que é uma pergunta de preço.'],
        sentidos: { cheiro: 'natrão, resina, pão de tumba e cerveja de pote', som: 'negócios fechados no ouvido e o rangido dos espelhos girando', luz: 'o raio emprestado, que vai e vem, e lamparinas de gordura de camelo' },
        gente: 'Embalsamadores, ladrões de tumba aposentados, vendedores de nome e gente que fugiu de cima sem nome nenhum. Paga-se em nomes e em frascos sem selo, e a lei é uma só: não se rouba nome de morto do próprio bairro.'
      },
      pontos: [
        { id: 'porta', t: 'Bater numa porta falsa', teste: { per: 'religiao', cd: 13 }, ok: { txt: 'Você bate três vezes na pedra pintada. Lá dentro, a mulher que mora no túmulo para de cozinhar e responde com três batidas, séria, como manda a cortesia daqui: as portas falsas são dos mortos, mas quem bate é visita, e visita se recebe. Ela abre a porta de verdade, ao lado, e oferece cerveja de pote.', fx: [{ cura: '1d6' }, { rep: 'povo', v: 1 }] }, falha: { txt: 'Do outro lado da pedra não responde ninguém. Um velho na rua diz que é falta de educação bater na porta de quem não pode atender.' } },
        { id: 'nome', t: 'Responder quando perguntam o seu nome', teste: { per: 'enganacao', cd: 14 }, ok: { txt: 'Você diz um nome qualquer, e depois outro, para outra pessoa. Na terceira vez, alguém sorri e toca a manga e a testa na ordem ao contrário. É um sinal, e você o aprendeu sem querer.', fx: [{ rep: 'soc_nomes', v: 1 }] }, falha: { txt: 'Você diz o seu nome verdadeiro, por hábito. Três pessoas anotam. Por uma semana, alguém em Natrão vai responder por ele.', fx: [{ flag: 'amb_natrao_nome_dito' }, { cond: 'esquecido' }] } },
        { id: 'pena', t: 'Soprar uma pena e ver para onde cai', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'A pena cai devagar e para no sapato de uma velha cega que passava. Ela se abaixa, apanha a pena sem procurar, e diz: "Que a pena te ache leve." Você não sabe a resposta. Ela diz por você: "E a balança, justa." E vai embora, deixando a pena na sua mão.', fx: [{ rep: 'soc_pena', v: 1 }, { flag: 'amb_pena_sinal' }] }, falha: { txt: 'A pena cai na lama de natrão e gruda. Ninguém olha.' } },
        { id: 'ankaret', t: 'Pedir o caminho para a Câmara de Ankaret', se: { rep: ['soc_pena', '>=', 1] }, mostrar: 'Só quem a Casa da Pena manda acha o caminho da câmara da rainha.', fx: [{ flag: 'amb_ankaret_caminho' }], txt: 'Uma mulher de pena branca bordada na manga leva vocês até o fim da rua, onde há uma porta falsa maior que as outras, pintada de verde de junco, com um diadema fino desenhado em cima. "Não se abre", diz. "Encosta-se a testa e diz-se o nome dela. Quem lembra, entra."' },
        { id: 'tamaras', t: 'Comprar tâmaras de oferenda tiradas das tumbas', fx: [{ ouro: -1 }, { cura: '1d6' }], txt: 'Doces, secas e muito velhas, e boas. O vendedor jura que os mortos não se importam, porque ele deixa uma no lugar de cada três que tira. É a aritmética de Natrão.' },
        { id: 'mortos', t: 'Enfrentar os donos dos túmulos que saem pelas portas falsas', uma: 1, txt: 'Alguém roubou nome de morto do bairro, e o bairro inteiro sabe, e os mortos também. Pelas portas falsas, que não abrem, os donos dos túmulos saem assim mesmo, salgados e secos, procurando o ladrão em quem estiver na rua.', luta: { inim: [['mumia', 2], ['s_estatua_sal', 2]], ok: { txt: 'Os mortos voltam a ser pó de sal diante das portas falsas. O bairro aplaude de dentro dos túmulos, e alguém aponta o ladrão, que já está fugindo para a Feira Funda.', fx: [{ xp: 70 }, { rep: 'povo', v: 1 }] } } }
      ],
      encontros: [{ p: 2, g: [['mumia', 1], ['s_estatua_sal', 1]] }, { p: 1, g: [['srd_escorpiao_gigante', 1]] }, { p: 1, g: [['l_medidores_guarda', 2]], nv: [6, 10] }],
      luz: 'penumbra', perigo: 2, musica: 'abismo'
    },
    'lug:tumulos_sal/subsolo/abismo/interior': {
      n: 'A Câmara de Ankaret', variante: 'cripta', chamada: 'Encostar a testa na porta verde e dizer o nome da rainha',
      substitui: ['pontos'],
      acesso: { se: { ou: [{ rep: ['soc_pena', '>=', 2] }, { flag: 'amb_ankaret_caminho' }] }, fechado: 'No fim da Rua das Portas Falsas há uma porta falsa maior que as outras, pintada de verde de junco, com um diadema fino desenhado em cima. Não tem tranca nem fresta. Quem não sabe por onde se entra numa porta que não abre, não entra.' },
      txt: {
        desc: 'Atrás da porta verde, uma câmara baixa de sal onde a rainha mais velha de que se tem notícia foi salgada, há mais tempo que qualquer calendário. O leito de natrão ainda está ali, gasto no meio, e nas paredes o nome dela está escrito inteiro, sem uma raspa: Ankaret, Ankaret, mil vezes, porque os raspadores do Arquivo nunca acharam a porta. Em cima de uma mesa de sal, em pilhas, moedas que nenhum cambista reconhece, com o rosto de uma mulher magra de diadema fino.',
        clima: ['As moedas da mesa estão mornas, como se alguém tivesse acabado de pagar com elas.', 'O nome nas paredes brilha quando a tocha passa, inteiro, desafiador.'],
        sentidos: { cheiro: 'natrão seco e resina doce', som: 'nenhum, a não ser o sal estalando com o calor da tocha', luz: 'a tocha, e o nome que brilha' }
      },
      pontos: [
        { id: 'nome', t: 'Ler o nome da rainha em voz alta', teste: { per: 'historia', cd: 14 }, ok: { txt: 'Você diz "Ankaret", e a câmara inteira devolve o nome em eco, mais alto, como se mil bocas tivessem esperado alguém começar. Lá em cima, nos Túmulos, em algum trono de sal, uma rainha magra deve ter virado a cabeça.', fx: [{ flag: 'amb_ankaret_nome' }, { xp: 40 }, { cond: 'abencoado' }] }, falha: { txt: 'O nome sai torto, e o eco o corrige, frio, uma vez só.' } },
        { id: 'trocar', t: 'Trocar uma moeda sua por uma moeda dela', uma: 1, fx: [{ ouro: -1 }, { flag: 'amb_ankaret_moeda' }], txt: 'Você deixa uma moeda sua na mesa de sal e pega uma dela. É troca, não roubo, e a câmara aceita: o sal não estala. A moeda da rainha pesa na bolsa como uma promessa que alguém fez há muito tempo e ainda vai cumprir.' },
        { id: 'leito', t: 'Deitar no leito de natrão da rainha', teste: { sv: 'con', cd: 14 }, ok: { txt: 'O natrão é frio e seco e tira a água da pele. Deitado onde uma rainha virou sal, você entende a escolha dela: não esquecer custa o corpo inteiro. Você levanta inteiro. Ela não levantou.', fx: [{ cond: 'inspirado' }] }, falha: { txt: 'O natrão puxa a água do seu corpo como mão, e você levanta tonto, de boca rachada.', fx: [{ dano: '1d6', t: 'necro' }] } },
        { id: 'roubar', t: 'Encher a bolsa com as moedas da mesa', uma: 1, txt: 'Assim que a primeira moeda sai da mesa sem troca, o sal dos cantos estala, e os guardiões que a rainha deixou de pé nas paredes, salgados como ela, descem dos nichos.', luta: { inim: [['s_estatua_sal', 3], ['mumia', 1]], ok: { txt: 'Os guardiões caem, e a bolsa fica pesada de moedas que nenhum cambista reconhece. Lá em cima, nos Túmulos, ninguém vai esquecer o seu rosto.', fx: [{ ouro: 30 }, { trevas: 1 }, { xp: 60 }] } } }
      ],
      luz: 'trevas', perigo: 1, musica: 'abismo'
    },

    /* ---------- pelo Corredor Dezessete: a Feira Funda dos Nomes ---------- */
    'lug:arquivo_areia/subsolo/abismo': {
      n: 'Natrão: a Feira Funda dos Nomes', variante: 'cidade', chamada: 'Descer pelo Corredor Dezessete',
      substitui: ['pontos', 'encontros'],
      acesso: { se: { ou: [{ flag: 'amb_corredor_17' }, { rep: ['soc_nomes', '>=', 1] }] }, fechado: 'Entre o corredor dezesseis e o dezoito há uma estante encostada na parede, grande demais, e nada mais. O Corredor Dezessete não consta em índice nenhum, e quem não sabe contar os corredores, ou não conhece quem saiba, não acha porta nenhuma.', revela: 'amb_corredor_17' },
      sociedade: 'nomes',
      txt: {
        desc: 'O Corredor Dezessete desce em espiral por baixo do Arquivo até uma praça funda, de teto de pedra-areia, onde se faz a Feira Funda dos Nomes. Não se grita preço: diz-se tudo no ouvido. Nas bancas, nomes inteiros, com o bordado da manga dobrado em cima como roupa de defunto; frascos sem selo roubados das estantes de cima; recibos falsos do Tributo; mapas de tumba. O raio emprestado só chega aqui ao meio-dia, por um espelho torto, e o resto do tempo é lamparina.',
        clima: ['Um comprador encosta a boca no ouvido de um vendedor, e o vendedor faz que não, e depois que sim.', 'Uma banca vende uma manga bordada até o cotovelo, e o preço é dito baixinho, como reza.', 'Um gnomo de luvas brancas atravessa a praça olhando para o chão, fingindo não estar aqui.'],
        sentidos: { cheiro: 'sebo de lamparina, linho velho e o vidro frio dos frascos', som: 'sussurros, só sussurros, de centenas de bocas', luz: 'lamparinas de gordura de camelo e, ao meio-dia, um raio torto' },
        gente: 'Os Mangas Vazias, de manga sem bordado, que dizem um nome diferente cada vez que alguém pergunta; compradores de cima que vieram de capuz; e gnomos que fingem não estar aqui.'
      },
      pontos: [
        { id: 'soc_nomes', t: 'Procurar os Ladrões de Nomes', teste: { per: 'intuicao', cd: 14 }, ok: { txt: 'Uma manga sem bordado roça a sua. Você toca a manga e a testa na ordem ao contrário, como viu alguém fazer, e o dono da manga sorri. É um homem simpático, que diz se chamar Hakim, e depois diz se chamar outra coisa, e ri. Oferece identidades, lembranças e uma porta para o Arquivo. Cobra um nome por favor.', fx: [{ rep: 'soc_nomes', v: 1 }] }, falha: { txt: 'Você faz o sinal na ordem certa, que aqui é a errada. A banca fecha, e dois homens de manga vazia passam a seguir vocês de longe.' } },
        { id: 'identidade', t: 'Comprar uma identidade inteira, com bordado e tudo', se: { rep: ['soc_nomes', '>=', 1] }, mostrar: 'Só os Mangas Vazias vendem um nome que aguente o Pedágio e os Medidores.', uma: 1, fx: [{ ouro: -10 }, { flag: 'amb_natrao_identidade' }, { rep: 'soc_nomes', v: 1 }], txt: 'Um nome de caravaneiro de Azhar, limpo, sem dívida, com uma manga bordada por mão boa e uma história de três linhas para decorar. O vendedor faz você repetir até sair natural. "Diga devagar", ensina. "Nome de verdade a gente diz devagar."' },
        { id: 'pagar', t: 'Pagar um favor com o nome de alguém que confiou em você', uma: 1, fx: [{ trevas: 1 }, { rep: 'soc_nomes', v: 1 }], txt: 'Você diz um nome que não é seu. O Manga Vazia anota com uma caligrafia linda e agradece. Em algum lugar, amanhã, alguém vai responder por uma coisa que não fez.' },
        { id: 'frasco', t: 'Procurar entre os frascos sem selo um que possa voltar ao dono', teste: { per: 'investigacao', cd: 15 }, ok: { txt: 'Um frasco com uma etiqueta à mão: "Oásis dos Vazios, um casamento, sem selo". Roubado de cima para vender embaixo. Você paga e leva, e no oásis alguém vai ganhar de volta um casamento.', fx: [{ ouro: -5 }, { rep: 'povo', v: 2 }, { xp: 30 }] }, falha: { txt: 'Milhares de frascos, nenhum de alguém que você conheça.' } },
        { id: 'pintados', t: 'Reparar nos compradores de pálpebras pintadas', txt: 'Dois compradores de pálpebras pintadas de ouro compram nomes de copistas e de velados, e pagam bem. Os Mangas Vazias vendem para eles com o mesmo sorriso com que vendem a quem os persegue. "Nome não tem lado", diz um vendedor, e pisca devagar, imitando o olho pintado, e a banca ri, menos os dois.' },
        { id: 'cerveja', t: 'Provar a cerveja do esquecimento', fx: [{ ouro: -2 }, { cond: 'esquecido' }, { cura: '2d6' }], txt: 'É grossa como a de pote e amarga no fim. Tira uma lembrança sem espelho, e não diz qual. Leva junto a dor de uma ferida antiga, porque a dor era a lembrança. Você fica mais leve e não sabe de quê.' }
      ],
      encontros: [{ p: 2, g: [['bandido', 3], ['capitao_bandido', 1]] }, { p: 1, g: [['srd_espiao', 2]] }, { p: 1, g: [['l_medidores_guarda', 2]], nv: [6, 10] }],
      luz: 'penumbra', perigo: 2, musica: 'abismo'
    },
    'lug:arquivo_areia/subsolo/abismo/interior': {
      n: 'A Tenda Sem Manga', variante: 'mercado', chamada: 'Entrar na tenda do fundo da Feira',
      substitui: ['pontos'],
      acesso: { se: { rep: ['soc_nomes', '>=', 1] }, fechado: 'A tenda do fundo da Feira não tem porta: tem um homem de manga vazia na frente, que pergunta o seu nome. Qualquer resposta é errada, se ele não conhece você.' },
      txt: {
        desc: 'No fundo da Feira, uma tenda de linho velho onde o chefe dos Mangas Vazias recebe. Lá dentro, em vez de cadeiras, mangas: centenas de mangas descosturadas, cada uma com um nome bordado, penduradas em varais como roupa de festa. Ele muda de nome toda semana e escolhe do varal, e hoje usa um que fica bem nele.',
        clima: ['Um varal de mangas balança com a corrente de ar do corredor.', 'O chefe experimenta um nome na boca, como quem prova vinho, e faz que não.'],
        gente: 'O chefe dos Mangas Vazias, simpático, de manga lisa, e dois guardas que não dizem nome nenhum.'
      },
      pontos: [
        { id: 'varal', t: 'Ler os nomes do varal de mangas', txt: 'Nomes de escribas, de polidoras, de reis de sal, de copistas, de gente que você talvez tenha conhecido lá em cima. Num canto, separado, um nome com bordado de três vias e uma etiqueta de frasco costurada embaixo, como de quem foi catalogado. Ele vê você ler e diz: "Esse é de colecionador."' },
        { id: 'arquivo', t: 'Pedir a entrada para o Arquivo por baixo', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'Ele concorda, por um nome. Você oferece o de um inimigo, ou uma lembrança sua, e ele escolhe a lembrança: uma tarde de sol, de quando você era mais novo. Em troca, ensina por que estante do Corredor Dezessete se sobe até as alas seladas sem passar pelo balcão.', fx: [{ rep: 'soc_nomes', v: 1 }, { flag: 'amb_nomes_arquivo' }, { cond: 'esquecido' }] }, falha: { txt: 'Ele ri: "Não hoje. Hoje eu me chamo outra coisa, e esse outro não gosta de você."' } },
        { id: 'nome_dele', t: 'Perguntar a ele qual é o nome verdadeiro dele', txt: 'Ele sorri, pensa, e diz um nome. Depois diz outro. Depois fica quieto um instante a mais do que devia, olhando o varal, como quem procura alguma coisa que pendurou ali há muito tempo e não acha mais. "Escolhe você", diz, por fim. "Qualquer um serve."' },
        { id: 'sair', t: 'Ir embora sem dever nada', txt: 'Ele acena da tenda, simpático. "Ninguém sai da Feira sem dever nada", diz. "Mas pode sair achando que sim. É um serviço que a gente oferece de graça."' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'abismo'
    },

    /* ---------- pelas Minas de Azhar: o Poço do Raio Emprestado ---------- */
    'lug:m2_minas_prata/subsolo/abismo': {
      n: 'Natrão: o Poço do Raio Emprestado', variante: 'cidade', chamada: 'Descer pela galeria onde os mineiros esquecem',
      substitui: ['pontos', 'encontros'],
      acesso: { se: { flag: 'amb_minas_cordao' }, fechado: 'A galeria velha onde ninguém canta desce no escuro e vira, e vira de novo, e quem desce sem um cordão no pulso esquece na terceira curva para onde ia, e sobe sem lembrar de ter descido. Primeiro o cordão, dizem as mineiras de Azhar. Depois o fundo.', revela: 'amb_minas_cordao' },
      sociedade: 'olho',
      txt: {
        desc: 'No fim da galeria escura, a mina abre num poço enorme, alto como uma torre, e lá do topo desce, por uma fenda da rocha, um único raio de sol. No meio do poço, num pedestal, um espelho de prata o apanha e o passa a outro, e a outro, por túneis abertos em todas as direções, e é assim que Natrão inteira tem luz: emprestada, de espelho em espelho. Os espelheiros giram as manivelas a toda hora e cantam os números das ruas.',
        clima: ['O raio passa para outro túnel, o poço fica escuro, e alguém canta um número.', 'Em volta do pedestal, uma roda de gente de pálpebras pintadas olha o raio sem piscar.', 'O espelho do pedestal brilha tanto que todo mundo olha para os pés.'],
        sentidos: { cheiro: 'prata, rocha quente e pão de tumba', som: 'manivelas, o canto dos números e, na roda do pedestal, três notas iguais cantaroladas', luz: 'o raio, branco e duro, quando passa; escuro quando não passa' },
        gente: 'Espelheiros de cordão no pulso, mineiros esquecidos que acharam aqui uma casa e, em volta do pedestal, os do Olho de Ouro, que cantarolam três notas iguais e olham o raio como quem olha um rosto.'
      },
      pontos: [
        { id: 'manivela', t: 'Ajudar um espelheiro a passar o raio adiante', teste: { atr: 'des', cd: 13 }, ok: { txt: 'Você gira a manivela no ritmo do canto, e o raio sai do poço e vai para a Rua das Portas Falsas. Lá longe, alguém agradece batendo numa panela. O espelheiro diz que é o ofício mais bonito do mundo: dar luz a quem mora embaixo da terra, sem cobrar nada, e esquecer a quem deu.', fx: [{ rep: 'povo', v: 1 }] }, falha: { txt: 'O raio escapa e bate de frente em você, e por um instante você vê um disco branco com um prego no meio.', fx: [{ cond: 'cego' }] } },
        { id: 'soc_olho', t: 'Sentar com os de olhos pintados em volta do pedestal', teste: { per: 'religiao', cd: 14 }, ok: { txt: 'Eles piscam devagar, mostrando o olho pintado em cada pálpebra, e cantarolam três notas iguais. Um homem belo, de voz linda e sorriso calmo, se apresenta como Imran, Sacerdote do Olho, e diz que eles esperam o sol que vem devorar o espelho. Oferece cura dourada e um caminho até o Imperador. Pede só que você pinte os olhos.', fx: [{ rep: 'soc_olho', v: 1 }] }, falha: { txt: 'Eles param de cantar ao mesmo tempo e esperam você ir embora. Não há ameaça. Há paciência, que é pior.' } },
        { id: 'pintar', t: 'Deixar que pintem os seus olhos de ouro', se: { rep: ['soc_olho', '>=', 1] }, mostrar: 'Só os do Olho pintam, e só em quem eles aceitam.', uma: 1, fx: [{ trevas: 1 }, { rep: 'soc_olho', v: 1 }, { cura: 'tudo' }], txt: 'O pincel é frio, e a tinta cheira a mel. Quando você abre os olhos, o raio emprestado parece mais quente e mais perto, e por um instante você ouve, por baixo do canto dos espelheiros, uma outra voz, de três tons, que diz a mesma palavra três vezes. As suas feridas fecham. Você não sabe o que pagou.' },
        { id: 'vigia_pena', t: 'Reparar na velha que vigia a roda dos pintados', txt: 'Encostada na boca de um túnel, uma velha de pena branca bordada na manga anota num pedaço de linho o rosto de cada pintado da roda. Quando vê você olhando, sopra uma pena, devagar, e a pena cai na direção oposta à do pedestal. A Casa da Pena caça os do Olho. Aqui, caça com paciência.' },
        { id: 'esquecidos', t: 'Perguntar aos mineiros esquecidos por que ficaram', txt: 'Lá em cima, ninguém sabe o nome deles. Aqui embaixo também não, mas aqui ninguém pergunta, e tem luz, e tem pão de tumba, e tem manivela para girar. "Aqui a gente é quem gira", diz um. "Lá em cima a gente era quem esqueceu."' },
        { id: 'reflexos', t: 'Enfrentar os reflexos que nascem do espelho do pedestal', uma: 1, txt: 'Quando o raio fica tempo demais num espelho só, o espelho devolve gente. Três figuras de prata saem do pedestal, com o rosto de quem estava olhando.', luta: { inim: [['reflexo', 3]], ok: { txt: 'Os reflexos voltam a ser luz e se espalham pelos túneis. Os espelheiros agradecem e retomam o canto dos números, um pouco mais depressa.', fx: [{ xp: 50 }] } } }
      ],
      encontros: [{ p: 2, g: [['reflexo', 2]] }, { p: 1, g: [['l_mineiro_esquecido', 3]] }, { p: 1, g: [['srd_acolito', 3]] }],
      luz: 'penumbra', perigo: 2, musica: 'abismo'
    },
    'lug:m2_minas_prata/subsolo/abismo/interior': {
      n: 'O Pote Emborcado', variante: 'taverna', chamada: 'Entrar no Pote Emborcado',
      substitui: ['pontos'],
      txt: {
        desc: 'Numa capela de túmulo largo, perto do poço, alguém abriu uma taverna: o Pote Emborcado, de mesas feitas de tampas de sarcófago e bancos de vasos de vidro quebrados, onde se bebe a cerveja de pote, grossa, que é a bebida dos vivos e dos mortos. O taverneiro é um embalsamador aposentado de mãos brancas de sal, que serve a primeira rodada aos mortos do túmulo, num pote na porta falsa, e a segunda a quem tiver nome para pagar.',
        clima: ['O pote da porta falsa amanhece vazio, como sempre.', 'Uma mesa inteira canta a Canção do Caminho, alto, porque aqui embaixo ninguém anota.', 'O raio emprestado passa pela porta, e todo mundo ergue o copo para ele.'],
        sentidos: { cheiro: 'cerveja de pão, pão de tumba e resina', som: 'risos, canudos de junco e a Canção do Caminho cantada inteira', luz: 'lamparinas e o raio que passa de hora em hora' },
        gente: 'Espelheiros, embalsamadores de folga, mineiros esquecidos, um ou outro Manga Vazia, e gente de cima que veio beber num lugar onde ninguém pergunta o nome.'
      },
      pontos: [
        { id: 'cerveja', t: 'Beber cerveja de pote com os vivos e os mortos', fx: [{ cura: '1d8' }], txt: 'Grossa, azeda e boa, pelo canudo de junco. O taverneiro explica que a cerveja de pote é a única coisa de Sahrim que os mortos e os vivos tomam igual, e que por isso, aqui, ninguém é mais morto nem mais vivo que ninguém, pelo menos até a segunda rodada.' },
        { id: 'cancao', t: 'Cantar a Canção do Caminho inteira, com a mesa', teste: { per: 'atuacao', cd: 12 }, ok: { txt: 'Aqui embaixo ela é cantada inteira, com as palavras de cada porteiro da noite e a confissão diante da balança, e no fim a mesa inteira bate duas vezes na tampa do sarcófago. Você sai sabendo um pedaço do Livro do Caminho que lá em cima ninguém ousa dizer.', fx: [{ xp: 30 }, { cond: 'inspirado' }] }, falha: { txt: 'Você erra a ordem dos porteiros, e um embalsamador corrige, rindo, e diz que se errar assim no Salão da Pena o morto fica de castigo na porta.' } },
        { id: 'nome', t: 'Tentar pagar a rodada com um nome', txt: 'O taverneiro ri tanto que derrama a cerveja. "Nome eu já tenho, e não me serve de nada." Aceita prata. Diz que, se um dia quiser vender o seu, venda para os Mangas, não para ele: ele tem a mania de esquecer de quem comprou.' },
        { id: 'rumores', t: 'Ouvir o que se conta no Pote Emborcado', acao: 'rumores' },
        { id: 'dormir', t: 'Dormir num banco de vaso quebrado', descanso: 'longo' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'taverna'
    },

    /* ---------- pelas Salinas de Tamar: o Bairro dos Salgadores ---------- */
    'lug:m2_salinas/subsolo/abismo': {
      n: 'Natrão: o Bairro dos Salgadores', variante: 'cidade', chamada: 'Descer pela escada de sal da cova mais velha',
      substitui: ['pontos', 'encontros'],
      acesso: { teste: { per: 'furtividade', cd: 14 }, fechado: 'Os degraus atrás do leito vazio da cova mais velha descem para o escuro, e um salgador de máscara de chacal está sentado no primeiro deles, de faca de sílex no colo. Para passar, é preciso que ele não veja, ou que não queira ver.', revela: 'amb_sal_escada' },
      txt: {
        desc: 'A escada de sal desce até o bairro dos embalsamadores de Natrão: ruas estreitas de oficinas cavadas no sal, com mesas de pedra inclinadas, canaletas e vasos de vidro empilhados até o teto. Aqui a guilda trabalha sem escrivão nenhum olhando, e salga-se de tudo: os mortos ricos de cima, os pobres de baixo, os que pediram para não ser achados, e corpos para estudo, vendidos a peso. O Primeiro Salgador governa daqui, e os chefes de quadrilha pagam a ele.',
        clima: ['Uma canaleta leva para o ralo um líquido escuro, e ninguém olha.', 'Um aprendiz carrega quatro vasos com tampas de bicho equilibrados na cabeça.', 'Numa praça, um homem enterrado em sal até o pescoço reclama do preço da cerveja com quem passa.'],
        sentidos: { cheiro: 'natrão, resina, linho e um doce pesado que gruda na roupa', som: 'facas de sílex, sal sendo espalhado e conversa de ofício', luz: 'lamparinas de gordura em cada oficina e o raio emprestado, de passagem' },
        gente: 'Salgadores de avental e máscara de chacal, aprendizes de mãos brancas, chefes de quadrilha que vêm pagar o Primeiro Salgador e, às vezes, uma família de cima que desceu para salgar alguém sem recibo.'
      },
      pontos: [
        { id: 'condenado', t: 'Falar com o homem enterrado em sal até o pescoço', txt: 'Roubou nome de morto do próprio bairro, e a lei é essa. Está enterrado em sal até o queixo, vivo, e pede que você coce o nariz dele. Fica três dias. Depois, se ainda lembrar o próprio nome, solta-se. Se não lembrar, o bairro dá um nome a ele, e ele começa de novo. "Dá azar, mas não mata", diz. "Quase nada aqui mata."' },
        { id: 'salgador', t: 'Pedir audiência ao Primeiro Salgador', teste: { per: 'persuasao', cd: 15 }, ok: { txt: 'Ele recebe de avental, entre duas mesas inclinadas: um velho enorme de mãos brancas de sal e voz de quem fala baixo há cinquenta anos. Escuta, pesa você como peso morto, e oferece o que a guilda tem: mapas de tumba, um corpo para quem precisa de um, e silêncio, que é o que ela vende mais caro.', fx: [{ flag: 'amb_salgador' }, { xp: 30 }] }, falha: { txt: 'Um chefe de quadrilha avisa, educado, que o Primeiro Salgador não recebe pele de cima. Não neste ano.' } },
        { id: 'mapa', t: 'Comprar um mapa de tumba da guilda', se: { flag: 'amb_salgador' }, mostrar: 'A guilda só vende mapa a quem o Primeiro Salgador recebeu.', uma: 1, fx: [{ ouro: -8 }, { flag: 'amb_mapa_tumba' }, { xp: 20 }], txt: 'Um couro fino com uma tumba desenhada por dentro: corredores, câmaras, armadilhas, e um X onde o dono foi enterrado com as moedas dele. A tumba é nos Túmulos de Sal, lá em cima, e o salgador que vende diz que o dono não vai se importar, porque já se importou o bastante.' },
        { id: 'cerveja', t: 'Comprar um pote da cerveja do esquecimento, para usar depois', uma: 1, fx: [{ ouro: -6 }, { flag: 'amb_cerveja_esquecimento' }], txt: 'Um pote pequeno, lacrado com cera preta. Tira uma lembrança sem espelho, diz o salgador que vende: a primeira em que a pessoa pensar depois de beber. "Para servir em banquete", aconselha. "É onde ela rende mais."' },
        { id: 'escorpioes', t: 'Limpar as covas dos escorpiões que adoram natrão', uma: 1, txt: 'Os escorpiões de Natrão crescem no natrão quente das covas, e uma oficina inteira parou de trabalhar porque há dois do tamanho de um escudo debaixo das mesas.', luta: { inim: [['srd_escorpiao_gigante', 2]], ok: { txt: 'A oficina volta ao trabalho, e o mestre salgador paga em prata e num conselho: nunca se deite em natrão que não foi peneirado.', fx: [{ ouro: 12 }, { xp: 50 }] } } }
      ],
      encontros: [{ p: 2, g: [['srd_escorpiao_gigante', 1]] }, { p: 1, g: [['mumia', 2]] }, { p: 1, g: [['bandido', 3], ['capitao_bandido', 1]] }],
      luz: 'penumbra', perigo: 2, musica: 'abismo'
    },
    'lug:m2_salinas/subsolo/abismo/interior': {
      n: 'O Salão das Mesas Inclinadas', variante: 'oficina', chamada: 'Entrar no salão de embalsamar mais velho',
      substitui: ['pontos'],
      txt: {
        desc: 'O salão de embalsamar mais velho de Natrão é uma nave comprida de sal, com cinquenta mesas de pedra inclinadas em fila, cada uma com a sua canaleta, e nas paredes prateleiras de vasos de vidro com tampas de cabeça de chacal, de falcão, de babuíno e de homem. Os salgadores trabalham em silêncio, de máscara, e no fundo do salão há uma mesa vazia, a mais velha, que ninguém usa, com o formato de um corpo gasto na pedra.',
        clima: ['Uma faca de sílex abre a boca de um morto, e o salgador encosta o ouvido para ouvir.', 'Cinquenta lamparinas, uma por mesa, e a mesa do fundo sem nenhuma.'],
        sentidos: { cheiro: 'natrão, resina e linho', som: 'só o trabalho, e nenhuma voz', luz: 'cinquenta lamparinas em fila' },
        gente: 'Mestres salgadores e aprendizes, e às vezes um morto que vai sair daqui melhor do que entrou.'
      },
      pontos: [
        { id: 'mesa', t: 'Examinar a mesa vazia do fundo', teste: { per: 'religiao', cd: 15 }, ok: { txt: 'Gasto na pedra, por séculos, o formato de um corpo deitado, mas com um pedaço faltando: o corpo da mesa não está inteiro. Os salgadores dizem que foi aqui que Hapsed ensinou a Viúva a costurar o marido, e que a mesa espera o último pedaço há mais tempo que a cidade existe.', fx: [{ flag: 'amb_mesa_rei' }, { xp: 40 }] }, falha: { txt: 'Pedra fria, gasta. Um salgador tira a sua mão da mesa com delicadeza e balança a cabeça.' } },
        { id: 'aprender', t: 'Aprender a salga com um mestre salgador', teste: { per: 'medicina', cd: 14 }, ok: { txt: 'Os quatro vasos, a ordem, o linho, a faca de sílex. O mestre diz que você tem mão boa para isso, o que em Natrão é um elogio enorme, e dá a você um amuleto de cera em forma de chacal, para os mortos saberem que você é de casa.', fx: [{ xp: 30 }, { cond: 'abencoado' }] }, falha: { txt: 'Você erra a ordem dos vasos, e o mestre suspira por trás da máscara e recomeça do princípio, sem pressa, como quem tem toda a morte do mundo.' } },
        { id: 'rostos', t: 'Ler as tampas da prateleira mais alta', txt: 'Na prateleira mais alta, vasos cujas tampas não são de bicho: são rostos de gente, pintados, proibidos lá em cima pela lei do rosto. São os vasos dos reis de sal, salgados antes da lei. Aqui embaixo os rostos ficaram, e olham o salão de cima, como quem supervisiona.' },
        { id: 'descanso', t: 'Descansar num banco de salgador', descanso: 'curto' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'abismo'
    },

    /* ---------- pela Cisterna dos Teimosos: a Rua da Balança ---------- */
    'lug:m2_cisterna/subsolo/abismo': {
      n: 'Natrão: a Rua da Balança', variante: 'cidade', chamada: 'Descer pela rachadura do fundo da cisterna',
      substitui: ['pontos', 'encontros'],
      acesso: { se: { flag: 'amb_cist_rachadura' }, fechado: 'No meio da roda dos teimosos há uma rachadura no chão de pedra que sopra um ar quente com cheiro de resina. Para quem não olhou de perto, é só uma rachadura. Para quem olhou, é uma garganta com degraus.', revela: 'amb_cist_rachadura' },
      sociedade: 'pena',
      txt: {
        desc: 'A rachadura desce em degraus gastos até um bairro pequeno e limpo de Natrão, de túmulos-capela caiados por dentro, onde se ouve pouco e se fala ainda menos. Aqui não se vende nome nem frasco. Aqui mora a Casa da Pena, a velha casa de Ashet, e quem chega de cima é recebido com água e com uma pergunta: quanto você já pagou?',
        clima: ['Uma pena branca desce de uma fresta do teto, e ninguém a apanha.', 'Na entrada do bairro, uma bacia de água limpa e um pano: lava-se o rosto antes de passar.', 'Um homem de pena bordada na manga lava as pálpebras de um recém-chegado, devagar, até o ouro sair.'],
        sentidos: { cheiro: 'cal, água limpa e resina', som: 'quase nada: passos, água, uma voz baixa recitando', luz: 'o raio emprestado chega aqui branco, por um espelho limpo, e as paredes caiadas o devolvem' },
        gente: 'Penas e Pratos da Casa da Pena, de pena branca bordada na manga, gente que fugiu do Tributo, e de vez em quando um teimoso da cisterna de cima que desceu e não quis voltar.'
      },
      pontos: [
        { id: 'soc_pena', t: 'Procurar a porta da Casa da Pena', teste: { per: 'intuicao', cd: 13 }, ok: { txt: 'Na porta de um túmulo-capela, uma pena branca sobre uma balança, pintada pequena. Você sopra uma pena, como viu fazer, e ela cai para dentro. De lá alguém diz: "Que a pena te ache leve." Você responde: "E a balança, justa." A porta se abre um palmo.', fx: [{ rep: 'soc_pena', v: 1 }, { flag: 'amb_pena_sinal' }] }, falha: { txt: 'A pena cai para fora. Uma voz de dentro diz que hoje não, com gentileza, e a porta continua fechada.' } },
        { id: 'bacia', t: 'Lavar o rosto na bacia da entrada', fx: [{ cura: '1d4' }], txt: 'A água é fria e limpa, e o homem que segura o pano olha as suas pálpebras com atenção antes de deixar você passar. Explica que aqui ninguém entra de olho pintado de ouro: a Casa caça os pintados, e os que se arrependem ela lava. "Lavar dói menos", diz.' },
        { id: 'teimoso', t: 'Conversar com um teimoso que desceu e ficou', txt: 'Ele estava na roda lá em cima, guardando a vida do vizinho. Desceu numa noite em que o murmúrio parou. "Lá em cima eu lembrava dos outros. Aqui embaixo me devolveram uma coisa minha." Não diz o quê. Sorri como quem achou um bolso que não sabia que tinha.' },
        { id: 'instrucoes', t: 'Pedir para ouvir as Instruções da Pena', se: { rep: ['soc_pena', '>=', 1] }, mostrar: 'Só os da Pena recitam as Instruções a quem chega.', uma: 1, fx: [{ xp: 30 }, { cond: 'inspirado' }], txt: 'Um velho de manga de pena recita, devagar: "Não digas o que não viste; não pagues o que não deves; não esqueças o que te pediram para lembrar." São conselhos de um escriba ao filho, mais velhos que o Tributo. Ditos aqui embaixo, parecem acusação.' },
        { id: 'medidores', t: 'Expulsar os Medidores que desceram atrás de vocês', uma: 1, txt: 'Pela rachadura descem, sem barulho, duas Guardas Polidas e um homem de capuz com um espelho de bolso na mão. A Casa da Pena apaga as lamparinas e fica olhando o que vocês vão fazer.', luta: { inim: [['l_medidores_guarda', 2], ['srd_espiao', 1]], ok: { txt: 'Os Medidores fogem pela rachadura, sem o espelho de bolso, que fica no chão, rachado. A Casa da Pena acende as lamparinas de novo, e uma mulher de pena bordada beija a sua mão.', fx: [{ rep: 'soc_pena', v: 1 }, { xp: 50 }] } } }
      ],
      encontros: [{ p: 2, g: [['l_medidores_guarda', 2]] }, { p: 1, g: [['srd_espiao', 2]] }],
      luz: 'penumbra', perigo: 1, musica: 'abismo'
    },
    'lug:m2_cisterna/subsolo/abismo/interior': {
      n: 'A Casa da Pena', variante: 'nave', chamada: 'Entrar na casa da balança',
      substitui: ['pontos'],
      acesso: { se: { ou: [{ rep: ['soc_pena', '>=', 1] }, { flag: 'amb_pena_sinal' }] }, fechado: 'A porta do túmulo-capela da balança está fechada, e a pena pintada em cima dela parece olhar. Sem o sinal certo, ninguém lá dentro responde.' },
      txt: {
        desc: 'Dentro, o túmulo-capela é a casa de Ashet mais velha que sobrou no mundo: uma sala de colunas pequena, de vidro fosco, com uma balança de bronze no meio, de pratos largos, e numa almofada ao lado, de olhos brancos, uma velha cega que pesa as pessoas segurando as mãos delas. Os da Casa a chamam de a Pesadora. Dizem que esta é a balança verdadeira, e que o Tributo é roubo.',
        clima: ['Os pratos da balança se mexem sozinhos, de leve, quando alguém entra.', 'A Pesadora passa o polegar numa pedra lisa que tem no colo, como quem reza.'],
        sentidos: { cheiro: 'bronze, cal e um incenso de flor de junco', som: 'a respiração da Pesadora e o rangido leve dos pratos', luz: 'uma lamparina só, ao pé da balança' },
        gente: 'A Pesadora Basma Hennet, cega e velha, os Pratos da Casa, que guardam a porta, e às vezes alguém de joelhos diante da balança, esperando a vez.'
      },
      pontos: [
        { id: 'maos', t: 'Deixar que a Pesadora segure as suas mãos', fx: [{ flag: 'amb_pesadora' }], txt: 'Ela segura as suas mãos muito tempo, sem dizer nada, e depois diz uma coisa sua que ninguém sabe, uma só, pequena e verdadeira, e solta. "Você é leve de um lado e pesado do outro", diz. "Como todo mundo que ainda vale a pena." E pergunta o que você veio buscar.' },
        { id: 'pesagem', t: 'Ser pesado na balança verdadeira', desc: 'A Pesadora avisa: a balança verdadeira devolve de uma vez tudo o que o Tributo tirou, e também o que você preferia não ter. Quem passa é uma Pena. Quem não passa, passa também, só que de joelhos.', uma: 1, teste: { sv: 'sab', cd: 15 }, ok: { txt: 'A balança devolve, de uma vez, tudo o que o Tributo tirou de você ao longo da vida, e mais coisas que você preferia não ter. Dói como febre. Quando acaba, você lembra do rosto de alguém que tinha esquecido, e chora como no Oásis das Lágrimas, de graça. A Pesadora sorri. "Agora você é uma Pena."', fx: [{ dano: '2d6', t: 'psi' }, { rep: 'soc_pena', v: 1 }, { xp: 60 }, { cond: 'abencoado' }] }, falha: { txt: 'A balança devolve demais, depressa demais, e você cai de joelhos, cheio de lembranças que não cabem. A Pesadora segura a sua cabeça até passar. Quando passa, você é uma Pena do mesmo jeito: de joelhos, que é como a maioria entra.', fx: [{ dano: '3d6', t: 'psi' }, { rep: 'soc_pena', v: 1 }, { xp: 40 }] } },
        { id: 'segredo', t: 'Pedir à balança que revele o segredo de alguém', se: { rep: ['soc_pena', '>=', 2] }, mostrar: 'A balança só revela segredos aos iniciados da Casa.', uma: 1, fx: [{ cond: 'esquecido' }, { xp: 50 }, { flag: 'amb_pena_segredo' }], txt: 'Você diz um nome. A Pesadora põe uma pena num prato e a sua mão no outro, e a balança pende, e ela diz, baixo, uma coisa que aquela pessoa nunca contou a ninguém. Depois cobra: uma lembrança feliz, sua, que a balança leva para sempre. Você nem sente qual foi. Só sente o lugar.' },
        { id: 'senhora', t: 'Perguntar sobre a Senhora da Porta', txt: '"É como a gente chama a da cartela raspada", diz um Prato da Casa, baixo. "Ao lado de Henut, sempre ao lado. A porta pequena aberta." A Pesadora, na almofada, não diz nada. Continua passando o polegar na pedra lisa do colo, devagar, de um lado para o outro, como quem lê.' },
        { id: 'olho', t: 'Perguntar à Casa o que pensa do Olho de Ouro', txt: '"A luz contra a verdade", diz a Pesadora, e é a primeira vez que a voz dela endurece. "Eles olham o sol até cegar e chamam isso de ver. Nós pesamos no escuro." Ela pede que, se você encontrar um deles arrependido, traga para a bacia. E que, se encontrar um que não está, não traga.' },
        { id: 'dormir', t: 'Dormir na Casa da Pena', descanso: 'longo' }
      ],
      luz: 'penumbra', perigo: 0, musica: 'templo'
    }
  });
})();
