/* Crônicas de Vaelmor — AMBIENTES AUTORAIS das Terras sem Reino (4/5).
   O Baixo Lodo (Ponte das Redes, Convento das Carpideiras) e os Outeiros da Forca (Encruzilhada da Forca,
   Nó-Cego, Pousada da Corda).
   Só AMB.registrar / AMB.registrarMuitos (docs/MUNDO.md §2). */
'use strict';

/* ======================================================================
   Ponte das Redes
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_ponte_redes': {
    txt: {
      desc: 'A Ponte das Redes é uma ponte de tábuas sobre o Rio Lodo, que desce do Vale Pútrido verde-escuro, lento e gordo, com uma espuma amarela nas margens. De margem a margem, debaixo dela, os redeiros esticam redes de malha grossa, e o que o rio traz fica preso: botas, anéis, dentes de ouro e as visitas, que é como chamam os mortos da peste. No parapeito, de cara para a correnteza, quase sempre há alguém amarrado.',
      clima: ['Uma visita bate na rede, gira devagar, e os redeiros se debruçam para ver se tem bota boa.', 'Um redeiro molha a ponta da rede com uma lágrima antes de lançar, e usa cebola quando não sai.', 'A espuma amarela sobe até as tábuas numa onda, e todo mundo recua.'],
      sentidos: { cheiro: 'água podre, vinagre e lama de rio', som: 'o rio gordo, as redes rangendo e um suspiro no fim de cada frase', luz: 'esverdeada, refletida na espuma' },
      gente: 'Redeiros de mãos cortadas de corda, que vivem do bolso dos mortos e têm medo de que a febre venha junto com os anéis.'
    },
    pontos: [
      { id: 'pr_rede', t: 'Ajudar a esvaziar a rede', teste: { per: 'atletismo', cd: 12 }, desc: 'A rede da ponte está pesada de visitas e de lama, e os redeiros precisam de braço para puxá-la sem rasgar.', ok: { txt: 'A rede sobe pingando. Três visitas, uma bota de couro bom, um anel de cobre e um saquinho de moedas preso no cinto de um homem de unhas pretas. O redeiro mais velho reparte na hora, com a justiça cansada de quem já repartiu mil vezes, e dá a vocês o anel. Antes de soltar as visitas de volta à correnteza, vira o rosto de cada uma para o mar.', fx: [{ ouro: 2 }, { xp: 10 }] }, falha: { txt: 'A rede escorrega, a mão desce até o pulso na água do Lodo, e o redeiro mais velho grita para ninguém tocar em nada. Lavam o braço de quem errou com vinagre, até arder, e não deixam ninguém encostar nele até o fim do dia.', fx: [{ dano: '1d4', t: 'ven' }] } },
      { id: 'pr_amarrado', t: 'Conversar com quem está amarrado no parapeito', txt: 'É um rapaz que riu num enterro. Pela lei do Baixo Lodo, fica amarrado de cara para a correnteza até passar a próxima visita. Ele não ri mais. Conta, sem olhar, que o morto do enterro era o avô, e que o avô tinha pedido para rirem. Ninguém mais lembrou. "Agora eu sou o único que cumpriu", diz, "e sou o único amarrado."' },
      { id: 'pr_cortar', t: 'Sugerir aos redeiros moços cortar as redes', teste: { per: 'persuasao', cd: 14 }, desc: 'Os redeiros moços querem cortar as redes e deixar o rio levar os mortos da febre para o mar; os velhos e o convento proíbem.', ok: { txt: 'A moça que lidera os moços, Jacinta Salgueiro, escuta e depois sorri, pela primeira vez. "Vocês dizem isso porque não vão ficar aqui para ver o que o convento faz", diz. "Mas dizem em voz alta, e isso ajuda." Naquela noite, uma rede da margem de lá amanhece cortada, e ninguém sabe quem foi.', fx: [{ flag: 'amb_pr_rede_cortada' }, { xp: 15 }] }, falha: { txt: 'O mestre redeiro ouve antes dos moços, e cospe no rio. "Quem corta rede corta o pão do convento", diz, "e quem corta o pão do convento chora em dobro." Os moços se afastam de vocês, que agora são problema.' } }
    ],
    v: 1
  },

  'lug:m2_ponte_redes/alto': {
    n: 'O Posto da Correnteza', chamada: 'Subir ao posto de vigia da ponte', estrato: 'alto', variante: 'torre',
    txt: {
      desc: 'No meio da ponte, uma torrezinha de tábuas sobe acima do parapeito, e em cima dela um redeiro vigia o rio para cima, para avisar quando vem visita. Dali se vê o Lodo descendo do Vale Pútrido em curvas preguiçosas, e, nas manhãs de vento, a fumaça das fogueiras do cordão, lá longe, onde os de Ferro queimam o que não conseguem conter.',
      clima: ['Uma visita aparece na curva do rio, depois outra, depois uma fila.', 'O vigia grita "visita!", e a ponte inteira se debruça.'],
      sentidos: { cheiro: 'rio podre e fumaça de longe', som: 'o grito do vigia e o rio', luz: 'cinza-esverdeada, de rio largo' }
    },
    pontos: [
      { id: 'pc_contar', t: 'Contar as visitas que descem numa manhã', teste: { per: 'percepcao', cd: 12 }, desc: 'Os redeiros dizem que o rio anda trazendo mais mortos do que nunca, mas ninguém contou direito.', ok: { txt: 'Trinta e uma numa manhã, quando no ano passado vinham cinco. Onze de unhas pretas. E duas que não são da peste: vêm de mãos amarradas, com um corte limpo no pescoço, e roupa de quem não era pobre. O rio não traz só o que o Vale manda. Traz também o que alguém joga nele.', fx: [{ flag: 'amb_pr_contagem' }, { xp: 15 }] }, falha: { txt: 'As visitas descem, giram, somem debaixo da ponte, e a conta se embaralha. O vigia ri sem graça: "Ninguém conta direito. Se contasse, ia embora."' } },
      { id: 'pc_gritar', t: 'Gritar "visita!" sem ter visita', fx: [{ rep: 'povo', v: -1 }], txt: 'A ponte inteira se debruça no parapeito, as redes se esticam, e o rio passa vazio. O vigia velho tira o chapéu, coça a cabeça e diz, baixinho, que a última pessoa que fez isso foi amarrada de cara para a correnteza três dias.' }
    ],
    substitui: ['pontos'],
    luz: 'dia', perigo: 0, musica: 'alto', v: 1
  },

  'lug:m2_ponte_redes/subsolo': {
    n: 'O Fundo das Redes', chamada: 'Descer pela rede até o fundo do rio', estrato: 'subsolo', variante: 'cisterna',
    txt: {
      desc: 'Debaixo da ponte, onde as estacas das redes entram na lama, há um pilar oco de pedra velha, mais velho que a ponte, com uma escada por dentro que desce até abaixo do leito do rio. Lá embaixo, numa câmara de pedra úmida, os redeiros guardam o que não podem vender às claras: as coisas das visitas que tinham dono importante, e as visitas que alguém pagou para não serem soltas de volta.',
      clima: ['O rio passa por cima, e a câmara inteira treme baixinho.', 'Uma bota de couro fino espera numa prateleira, ao lado de uma etiqueta com um nome riscado.'],
      sentidos: { cheiro: 'lama de rio, vinagre e coisa guardada', som: 'o rio por cima, pesado como um carro de bois', luz: 'só a que vocês trouxerem' }
    },
    pontos: [
      { id: 'fr_guardado', t: 'Revirar o que os redeiros guardam', teste: { per: 'investigacao', cd: 13 }, desc: 'As prateleiras do pilar estão cheias de coisas de mortos com etiqueta, e algumas etiquetas têm um preço e um nome de comprador.', ok: { txt: 'Anéis com brasão de Ferro, um broche de espelho de Sahrim, um livro de rezas élfico molhado, e uma caixinha com seis dentes de ouro etiquetada para "o doutor do porão". O nome não está escrito. Só a palavra porão, e um desenho de uma faca pequena, de cirurgião.', fx: [{ flag: 'amb_fr_doutor' }, { xp: 15 }] }, falha: { txt: 'Uma prateleira cede e despeja na lama tudo o que guardava. Quando vocês terminam de recolher, um redeiro está no alto da escada, olhando, e não diz nada. Mas fica.' } },
      { id: 'fr_visita', t: 'Abrir a visita que alguém pagou para guardar', txt: 'No fundo da câmara, embrulhada em rede, uma visita de roupa boa espera, e não está tão morta quanto devia. Quando a rede afrouxa, ela se senta.', luta: { inim: [['zumbi_peste', 2]], ok: { txt: 'Quando acaba, o cheiro da febre fica na câmara, grosso. Lavem as mãos com vinagre antes de subir, diz a voz do redeiro lá de cima, que não desceu para ajudar.', fx: [{ xp: 25 }] } } }
    ],
    encontros: [{ p: 2, g: [['zumbi_peste', 2]] }, { p: 1, g: [['rato_peste', 2]] }, { p: 1, g: [['srd_gosma_cinzenta', 1]], nv: [2, 10] }],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 2, musica: 'subsolo', v: 1
  }
});

/* ======================================================================
   Convento das Carpideiras
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_carpideiras': {
    txt: {
      desc: 'O Convento das Carpideiras se ouve de longe: um choro que não para, dia e noite, em turnos, saindo de uma capela de pedra junto à foz do Rio Lodo. As irmãs dizem que o choro mantém deitados os mortos do Baixo Lodo, e as terras do Baixo Lodo inteiro pagam o aluguel em horas de choro. A hospedaria fica do lado de fora do muro, e os viajantes dormem nela com algodão nos ouvidos. Aqui o silêncio é o pior som que existe.',
      clima: ['O choro da capela muda de voz: trocou o turno.', 'Uma família de redeiros chega para pagar o mês, de olhos já vermelhos de cebola.', 'Na Praia do Lenço, as irmãs lavam no mar os lenços da noite.', 'Por um instante o choro falha, e o convento inteiro prende a respiração até voltar.'],
      sentidos: { cheiro: 'chá de salgueiro, sal e cera', som: 'choro, choro e choro, sem parar', luz: 'cinza de foz, com o mar ao fundo' },
      gente: 'Carpideiras de véu, redeiros pagando horas de choro, uma abadessa de livro de turnos na mão e viajantes de algodão nos ouvidos.'
    },
    historia: {
      fundacao: 'A primeira carpideira, dizem, chorou sete anos sem parar pela gente do Baixo Lodo, e enquanto ela chorou nenhum morto do delta levantou. Quando ela morreu, outras mulheres continuaram o choro na mesma capela, em turnos, para não deixar o silêncio entrar. O lenço dela está guardado num relicário de vidro, e dizem que ainda está úmido.',
      ferida: 'Num ano de muito silêncio, o convento não teve carpideiras bastantes e o choro parou por uma noite. Os mortos do Baixo Lodo saíram das covas e foram até a capela chorar por si mesmos, sentados nos bancos. Foi o som mais triste que já se ouviu. Desde então, as carpideiras nunca mais faltaram ao turno, e as famílias que faltam perdem a horta.',
      agora: 'O Rio Lodo traz mais mortos de febre do que nunca, e duas aldeias de redeiros já têm gente de unhas pretas. A abadessa manda chorar mais e proíbe cortar as redes, porque o convento vive do que elas pegam. Família que chora mal, sem lágrima de verdade, paga em dobro. E algumas irmãs, à noite, saem do convento de véu furado e voltam de madrugada sem dizer onde foram.',
      segredo: 'Nem todas as carpideiras choram pelos mortos do Baixo Lodo. Algumas choram por alguém que parou de vir há muito tempo, e choram sem som, e quando se perguntam por quem, respondem sempre a mesma coisa.',
      quem: [
        { n: 'Madre Prudência', papel: 'abadessa das carpideiras, senhora das terras do Baixo Lodo', quer: 'que o choro não pare nunca, e que o livro de turnos feche certo', teme: 'o silêncio de uma noite sem carpideira' },
        { n: 'Madre Dores Taboal', papel: 'irmã mais antiga do convento, de voz bonita que ela não usa', quer: 'que alguém volte, e não diz quem', teme: 'que a abadessa abra a porta que fica trancada' },
        { n: 'Irmã Fausta', papel: 'carpideira do turno da madrugada, a que chora mais depressa', quer: 'um turno de dia, uma vez, para ver o sol', teme: 'secar, como já viu acontecer com outras' }
      ]
    },
    pontos: [
      { id: 'cv_pagar', t: 'Pagar uma hora de choro por uma família de redeiros', teste: { sv: 'sab', cd: 12 }, desc: 'Uma família de redeiros deve duas horas de choro ao convento este mês e não tem mais lágrima; o livro de turnos aceita que alguém chore no lugar.', ok: { txt: 'A capela é fria e o banco é duro, e as primeiras lágrimas custam. Depois vêm, por tudo o que vocês viram em Brumafunda, e não param. A irmã do livro anota a hora em nome da família, com um aceno de aprovação: lágrima de verdade. A mãe dos redeiros, na porta, beija as mãos de vocês sem dizer nada.', fx: [{ rep: 'povo', v: 1 }, { xp: 15 }] }, falha: { txt: 'Nada sai. A cebola que a irmã oferece arde e faz chorar, mas o livro não aceita lágrima de cebola de forasteiro. A família vai pagar em dobro no mês que vem, e todos sabem que foi tentativa sincera, o que não ajuda.' } },
      { id: 'cv_praia', t: 'Ajudar as irmãs a lavar os lenços na Praia do Lenço', txt: 'A espuma é salgada demais, e os redeiros dizem que é de lágrima. As irmãs lavam os lenços em silêncio, as únicas horas do dia em que não choram, e algumas sorriem, de leve, olhando o mar. Uma delas conta que é a melhor hora do convento. Outra conta que é a pior, porque é quando lembram por que choram.' },
      { id: 'cv_hospedaria', t: 'Dormir na Hospedaria do Pranto, com algodão nos ouvidos', acao: 'estalagem' }
    ],
    v: 1
  },

  'lug:m2_carpideiras/interior': {
    n: 'A Capela do Choro', chamada: 'Entrar na capela do convento', estrato: 'interior', variante: 'nave',
    txt: {
      desc: 'A capela é estreita e alta, de pedra cinza, com bancos dos dois lados e um corredor no meio que leva ao relicário de vidro, onde está o lenço da Santa Lágrima, dobrado, escuro de umidade. Em cada banco, uma carpideira chora no turno dela, de véu, com um lenço próprio na mão. A capela nunca fica vazia. O choro bate nas paredes e volta, e depois de um tempo lá dentro a gente não sabe mais se está ouvindo choro ou se está chorando.',
      clima: ['Uma carpideira levanta, outra senta no lugar dela, e o choro não falha.', 'Uma gota escorre por dentro do vidro do relicário, devagar.', 'A abadessa passa pelo corredor com o livro de turnos e anota sem olhar.'],
      sentidos: { cheiro: 'cera, sal de lágrima e pedra molhada', som: 'choro em camadas, como chuva em telhado', luz: 'velas baixas e a luz cinza da foz por uma janela alta' },
      gente: 'Carpideiras no turno, redeiros pagando horas, e a abadessa, que passa e anota.'
    },
    pontos: [
      { id: 'cc_relicario', t: 'Olhar o lenço da Santa Lágrima de perto', teste: { per: 'religiao', cd: 13 }, desc: 'O lenço guardado no relicário nunca secou, dizem, porque a santa não chorava pelos mortos, chorava pelos vivos que ficavam.', ok: { txt: 'O vidro do relicário está úmido por dentro, e a umidade vem do lenço, não de fora. Bordado num canto, quase apagado, há um desenho pequeno: uma porta, e uma mão aberta no meio. Não é o sinal do convento. É mais velho. Uma carpideira do banco mais perto para de chorar por um instante, para olhar vocês olhando.', fx: [{ flag: 'amb_cc_porta' }, { xp: 20 }] }, falha: { txt: 'É só um lenço escuro, dobrado, e a umidade do vidro pode ser de qualquer coisa. Mas ficar perto dele dá vontade de chorar, sem motivo, e vocês choram um pouco, sem saber por quê.' } },
      { id: 'cc_rir', t: 'Rir alto dentro da capela', fx: [{ rep: 'povo', v: -1 }, { cond: 'amedrontado' }], txt: 'O riso cai na capela como um prato no chão. Todas as carpideiras param de chorar ao mesmo tempo, e o silêncio que vem é o pior som que existe. Lá fora, no cemitério das irmãs, uma unha começa a raspar madeira. A abadessa chega correndo, de livro na mão, e anota um mês de madrugadas em nome de vocês, que ninguém vai poder pagar, e que ninguém vai esquecer.' },
      { id: 'cc_dores', t: 'Sentar ao lado da irmã que chora sem som', teste: { per: 'intuicao', cd: 14 }, desc: 'No último banco, uma irmã muito velha chora com lágrima de verdade e sem fazer barulho nenhum, enquanto todas as outras soluçam.', ok: { txt: 'Ela não para, mas depois de um tempo encosta o ombro no de vocês, de leve. Quando o turno dela acaba, levanta, ajeita o véu e diz, numa voz tão bonita que dói, a única frase que vai dizer naquele dia: "Não choro pelos de cá." E vai embora pelo corredor, sem se virar. Quem souber perguntar onde, vai achar o caminho.', fx: [{ flag: 'amb_cc_dores' }, { xp: 20 }] }, falha: { txt: 'Ela chora sem som, e vocês não sabem o que fazer com as mãos. Quando o turno acaba, ela sai sem olhar para ninguém, e o banco fica úmido.' } }
    ],
    substitui: ['pontos'],
    luz: 'penumbra', perigo: 0, musica: 'templo', v: 1
  },

  'lug:m2_carpideiras/subsolo': {
    n: 'O Cemitério das Irmãs', chamada: 'Descer à cripta das irmãs', estrato: 'subsolo', variante: 'catacumba',
    txt: {
      desc: 'Debaixo da capela, as carpideiras mortas dormem em nichos de pedra, de véu e lenço na mão, cada uma com o nome do turno que fazia: Madrugada, Vésperas, Meio-Dia. O choro de cima desce pelas frestas e enche a cripta, e é por isso, dizem, que as irmãs mortas nunca raspam: ainda ouvem o turno. No fundo, uma porta de carvalho com três trancas e nenhuma maçaneta, que nenhuma irmã abre e todas olham.',
      clima: ['O choro de cima falha por um instante, e um nicho estala.', 'Uma vela acesa no chão, diante da porta de carvalho, que alguém troca todo dia.', 'O véu de uma irmã morta se mexe sem vento.'],
      sentidos: { cheiro: 'pedra molhada, cera e flor seca', som: 'o choro de cima, abafado, como chuva longe', luz: 'uma vela só, diante da porta trancada' }
    },
    pontos: [
      { id: 'ci_turnos', t: 'Ler os nomes dos turnos nos nichos', txt: 'Madrugada, Madrugada, Vésperas, Madrugada. As de madrugada são as mais numerosas, e as mais novas. Uma das irmãs do turno da madrugada tem, ao lado do nome, uma idade riscada na pedra que é pouco mais que a de uma moça. Debaixo do véu dela, alguém pôs um lenço novo, seco, dobrado com cuidado, para ela não precisar chorar mais.' },
      { id: 'ci_porta', t: 'Examinar a porta de carvalho com três trancas', teste: { per: 'investigacao', cd: 15 }, desc: 'A porta do fundo da cripta não tem maçaneta, e as três trancas estão do lado de cá; quem tranca, tranca alguém do lado de lá.', ok: { txt: 'As trancas são de três épocas diferentes, e a mais nova é desta década. Na madeira, à altura do coração, há um desenho gasto de tanto ser tocado: uma porta pequena, dentro da porta grande, com uma mão aberta no meio. Do outro lado não vem nenhum som. Mas a vela diante da porta inclina a chama para ela, como quem é chamado.', fx: [{ flag: 'amb_ci_porta' }, { xp: 20 }] }, falha: { txt: 'Madeira, ferro e uma vela. Quando vocês se viram, Madre Prudência está no alto da escada da cripta, de livro na mão, e pergunta, muito calma, de que turno vocês são.' } },
      { id: 'ci_silencio', t: 'Esperar o turno falhar, embaixo, no escuro', txt: 'Acontece perto da madrugada: um instante entre uma carpideira e outra em que o choro some. Na cripta, os nichos estalam todos ao mesmo tempo, e algumas irmãs mortas viram a cabeça para a escada.', luta: { inim: [['esqueleto', 2], ['sombra', 1]], ok: { txt: 'O choro volta lá em cima, e as que restam se deitam. Uma carpideira viva desce com uma vela, vê o que aconteceu, e chora em silêncio pelas que precisaram ser deitadas de novo à força.', fx: [{ xp: 25 }] } } }
    ],
    encontros: [{ p: 2, g: [['esqueleto', 2]] }, { p: 1, g: [['sombra', 1]] }, { p: 1, g: [['espectro', 1]], nv: [3, 10] }],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 1, musica: 'subsolo', v: 1
  }
});

/* ======================================================================
   Encruzilhada da Forca
   ====================================================================== */
AMB.registrarMuitos({
  'lug:encruzilhada': {
    txt: {
      desc: 'Quatro estradas se cruzam debaixo de uma forca de quatro braços, um para cada império, cada um apontando para a terra do seu dono: o do Ferro para o leste, o dos Espelhos para o sul, o da Seiva para o oeste, o do Coral para o mar. A forca nunca está vazia. Sobre ela, quatro estandartes desbotados batem no vento, todos rasgados no mesmo lugar, e ao lado, no capim, há o toco serrado de um quinto braço que ninguém sabe para onde apontava.',
      clima: ['Um corvo pousa no braço do Coral e o braço range.', 'Uma carroça de Ferro passa com três caixões amarrados, e nenhum carroceiro olha para cima.', 'O toco do quinto braço range no vento, sem nada pendurado.', 'Pedras empilhadas na beira da estrada marcam onde alguém foi julgado e solto; são poucas.'],
      sentidos: { cheiro: 'corda alcatroada, capim e carne ao sol', som: 'o rangido dos braços e o vento das quatro estradas', luz: 'limpa e dura, acima da névoa' },
      gente: 'Viajantes de quatro impérios, que se olham de lado; vendedoras de pão de forca; cordoeiros de passagem; e os pendentes, que nunca saem.'
    },
    pontos: [
      { id: 'enc_bracos', t: 'Ler as placas penduradas nos enforcados', txt: 'No braço do Ferro, "PERJURO". No dos Espelhos, "LEMBROU O QUE NÃO DEVIA". No da Seiva, "ACENDEU FOGO". No do Coral, a placa mudou de ontem para hoje, e ninguém sabe o que dizia antes. Cada império paga aos Cordoeiros pelo seu morto, e cada placa é escrita pela mão do carrasco, que não sabe ler, copiando uma folha que vem pela estrada.' },
      { id: 'enc_toco', t: 'Examinar o toco do quinto braço', teste: { per: 'historia', cd: 13 }, desc: 'O toco serrado no capim tem a madeira tão velha quanto a da forca, e o corte é limpo, de serrote bom.', ok: { txt: 'O corte é antigo, mas a madeira por baixo ainda está marcada pela corda: o quinto braço foi usado muitas vezes antes de ser serrado. E ele apontava para o oeste, para as Ruínas da Quinta Estrada, para onde nenhum império manda. Quem foi enforcado ali, foi enforcado em nome de quem? O carrasco-mor, se perguntado, muda de assunto.', fx: [{ flag: 'amb_enc_quinto' }, { xp: 15 }] }, falha: { txt: 'É um toco, só isso. Mas quando vocês o tocam, ele range, como se ainda segurasse alguém, e o capim em volta se deita para o lado do oeste sem vento nenhum.' } },
      { id: 'enc_juiz', t: 'Chegar à Encruzilhada antes de qualquer outro estranho, de madrugada', teste: { atr: 'des', cd: 12 }, desc: 'Pelo costume dos Outeiros, o primeiro estranho que passa de manhã é o Juiz Que Passa: recebe pão, sal e uma pergunta, e a resposta vale como sentença.', ok: { txt: 'Vocês chegam com a névoa ainda subindo, e a família que esperava na beira da estrada se ajoelha. Pão, sal, e a pergunta: o filho deles roubou um cordeiro para comer no inverno; deve devolver o cordeiro, ou o inverno? Seja qual for a resposta, eles a cumprem. Antes de ir, a avó coloca na mão de vocês um pedaço de corda velha, "para quando forem juízes de verdade".', fx: [{ flag: 'amb_enc_juiz' }, { xp: 20 }] }, falha: { txt: 'Uma carroça de Durnhal chega um passo antes, e o carroceiro, que não sabia do costume, é o juiz do dia. A família se ajoelha diante dele. Ele olha para vocês, apavorado, pedindo ajuda com os olhos, e vocês não podem dar.' } }
    ],
    v: 1
  },

  'lug:encruzilhada/ceu': {
    n: 'O Céu das Quatro Bordas', chamada: 'Olhar o céu sobre a forca', estrato: 'ceu', variante: 'mitico',
    txt: {
      desc: 'Em nenhum lugar de Vaelmor os quatro céus se encontram tão perto quanto aqui. Bem em cima da forca, numa noite limpa, vê-se a costura: a borda de ferro rebitada do leste encosta no brilho de espelho do sul, que encosta na copa verde do oeste, que encosta no mar cinzento de cima, e no meio, no ponto exato sobre a forca, há um buraco pequeno e escuro, sem estrela nenhuma, onde as bordas não se tocam.',
      clima: ['Uma estrela cai do lado de ferro e some no buraco do meio.', 'O vento de cada estrada traz um cheiro diferente, e lá em cima as bordas estremecem.', 'Uma nuvem passa sobre o buraco escuro e não volta do outro lado.'],
      sentidos: { luz: 'quatro luzes diferentes, nenhuma inteira', som: 'o rangido da forca e um zumbido muito alto, lá em cima', cheiro: 'noite fria de outeiro' }
    },
    pontos: [
      { id: 'cqb_buraco', t: 'Olhar fixo para o buraco escuro do meio', teste: { sv: 'sab', cd: 13 }, desc: 'Os outeireiros dizem que quem olha muito para o meio do céu da Encruzilhada vê o que falta, e que nem todo mundo aguenta.', ok: { txt: 'Por um instante o buraco não é vazio: é uma borda que falta, uma quinta, pálida, que já esteve ali e foi arrancada. Não dá para ver de quem era. Dá para ver que era bonita, e que quem arrancou teve medo dela. Depois a névoa sobe, e o céu volta a ser só quatro.', fx: [{ flag: 'amb_enc_borda' }, { xp: 20 }] }, falha: { txt: 'O buraco olha de volta. É uma sensação física, como mão fria na nuca, e a cabeça gira. Quando passa, vocês estão sentados no capim sem lembrar de ter sentado.', fx: [{ dano: '1d4', t: 'psi' }] } },
      { id: 'cqb_quatro', t: 'Jurar pelos quatro céus ao mesmo tempo', txt: 'Uma jura para o ferro, um nome para o espelho, um sopro para a copa, uma escama para o mar. Nada responde, como sempre. Mas um cordoeiro que passava para, ouve, e diz que isso é o que todo brumeiro faz desde sempre, por garantia. "E pelo quinto?", ele pergunta, rindo. "Por esse ninguém jura. Não tem a quem."' }
    ],
    substitui: ['pontos'],
    luz: 'penumbra', perigo: 0, musica: 'ceu', v: 1
  },

  'lug:encruzilhada/alto': {
    n: 'A Viga da Forca', chamada: 'Subir na viga da forca', estrato: 'alto', variante: 'torre',
    acesso: { teste: { per: 'atletismo', cd: 12 }, fechado: 'O poste da forca é liso de alcatrão e de mãos, e os braços rangem com o peso dos pendentes. Subir até a viga do meio pede braço e estômago.' },
    txt: {
      desc: 'No alto do poste, onde os quatro braços se encontram, há uma viga larga onde os carrascos sentam para ajustar as cordas, e de onde se vê as quatro estradas inteiras, cada uma sumindo na direção do seu império. Os pendentes balançam lá embaixo, à altura dos pés. Os Cordoeiros entalharam na viga, ao longo de sete gerações, um risco para cada enforcado, e a viga está quase toda riscada.',
      clima: ['Um pendente gira devagar com o vento, e o rosto dele passa por vocês, e volta.', 'Os corvos dos braços abrem espaço, com má vontade.'],
      sentidos: { cheiro: 'alcatrão, corda e o que não se diz', som: 'vento e o rangido das cordas', luz: 'a das quatro estradas ao mesmo tempo' }
    },
    pontos: [
      { id: 'vf_riscos', t: 'Contar os riscos de um dos braços', teste: { per: 'investigacao', cd: 12 }, desc: 'Cada braço tem os seus riscos, e os Cordoeiros cobram de cada império pelo seu morto.', ok: { txt: 'O braço do Ferro tem mais riscos que os outros três juntos. O do Coral tem poucos, mas recentes, e na ponta dele alguém entalhou, depois dos riscos, uma frase pequena, de outra mão, que não é de carrasco: "a manhã vem". O canivete que a entalhou ainda está espetado na madeira.', fx: [{ xp: 15 }] }, falha: { txt: 'Os riscos se misturam, e o vento balança a forca inteira. Olhar para baixo é pior do que olhar para os riscos, e a descida é mais rápida do que vocês queriam.', fx: [{ dano: '1d4', t: 'cont' }] } },
      { id: 'vf_estradas', t: 'Olhar as quatro estradas de cima', txt: 'A do norte vai para Durnhal e é reta como régua. A do sul vai para os desertos, cheia de caravanas. A do leste vai para as árvores, e a do oeste, para o mar. E entre elas, saindo do toco do quinto braço, uma quinta, de lajes gastas, que só se vê daqui de cima, e que vai para o oeste e some no capim como quem prefere não ser seguida.' }
    ],
    substitui: ['pontos'],
    luz: 'dia', perigo: 0, musica: 'alto', v: 1
  },

  'lug:encruzilhada/subsolo': {
    n: 'O Paiol das Cordas', chamada: 'Descer ao paiol debaixo da forca', estrato: 'subsolo', variante: 'camara',
    acesso: { teste: { per: 'prestidigitacao', cd: 14 }, fechado: 'Na base da forca há um alçapão de ferro com um cadeado do tamanho de um punho. A chave da corda é do carrasco-mor e de mais ninguém; quem quiser descer sem ela precisa de mão leve.' },
    txt: {
      desc: 'Debaixo da forca, os Cordoeiros têm um paiol de pedra seca onde guardam as cordas de cada braço, enroladas e etiquetadas, e os livros das sentenças de sete gerações. Numa parede, quatro caixas de ferro recebem o pagamento de cada império pelo seu morto; numa quinta caixa, menor e vazia, há só poeira e um nó cego. O cheiro de alcatrão é tão forte que arde no nariz.',
      clima: ['Uma corda nova, ainda sem uso, está enrolada sobre a mesa com uma etiqueta de amanhã.', 'O vento lá em cima faz a forca ranger, e o paiol inteiro range junto.'],
      sentidos: { cheiro: 'alcatrão, cânhamo e papel velho', som: 'a forca rangendo por cima', luz: 'só a que vocês trouxerem' }
    },
    pontos: [
      { id: 'pdc_livros', t: 'Folhear os livros das sentenças', teste: { per: 'historia', cd: 13 }, desc: 'Os livros do paiol registram cada enforcado da Encruzilhada desde o primeiro Cordoeiro, com o império, a acusação e o pagamento.', ok: { txt: 'Sete gerações de mortos e de moedas. E, nos últimos meses, uma coisa nova: sentenças pagas por dois impérios ao mesmo tempo, pelo mesmo morto, e uma carta com selo de Ferro, presa entre as páginas, que oferece soldo fixo à família Cordoeiro em troca de "acabar com a lei da passagem e instalar juiz de toga". A carta está assinada e aceita.', fx: [{ flag: 'amb_pdc_carta' }, { xp: 20 }] }, falha: { txt: 'Nomes, acusações, moedas, nomes. Depois de algumas páginas, todos os nomes parecem o mesmo, e todas as acusações também.' } },
      { id: 'pdc_corda', t: 'Afrouxar a trança da corda de amanhã', fx: [{ trevas: -1 }, { flag: 'amb_pdc_corda_fraca' }], txt: 'Três fios cortados no lugar certo, por dentro da trança, onde não se vê. Corda que arrebenta é sentença desfeita, é lei mais velha que a forca, e a corda de amanhã vai arrebentar. Vocês nunca vão saber o nome de quem ia pendurado nela. Ele vai saber que alguém quis.' },
      { id: 'pdc_caixa', t: 'Abrir a quinta caixa, a vazia', txt: 'Poeira e um nó cego, desses que não se desfazem. Desatado com paciência, o nó guarda, enrolado no meio, um pedaço de papel muito antigo onde se lê um nome de império que não existe mais, ou que nunca existiu, e um preço pago por um enforcado que não tem nome. O papel se desfaz na mão logo depois de lido. O nome some junto.' }
    ],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 0, musica: 'subsolo', v: 1
  }
});

/* ======================================================================
   Nó-Cego
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_no_cego': {
    txt: {
      desc: 'Nó-Cego fica em cima dos Outeiros, acima da névoa, e de lá se vê Brumafunda inteira lá embaixo, branca como um lago de leite. É a aldeia dos cordoeiros, e em cada porta pende uma corda de cânhamo trançado que já serviu na forca da Encruzilhada antes de voltar para casa. Nos galpões abertos se trança corda dia e noite, e o primeiro nó bem dado de cada aprendiz se comemora com sidra e um cobre furado no pescoço.',
      clima: ['Um galpão inteiro trança em silêncio, e só se ouvem os dedos no cânhamo.', 'Uma corda nova estica entre duas estacas e começa a cantar no vento.', 'Um velho testa uma trança puxando com os dentes, e aprova.'],
      sentidos: { cheiro: 'cânhamo, alcatrão e sidra', som: 'cordas cantando no vento e dedos trançando', luz: 'a de cima da névoa, limpa e fria' },
      gente: 'Cordoeiros de dedos vermelhos e calejados, aprendizes de cobre furado no pescoço e a família do carrasco-mor, que todo mundo cumprimenta primeiro.'
    },
    historia: {
      fundacao: 'Nó-Cego nasceu ao mesmo tempo que a forca de quatro braços, porque forca sem corda não serve, e corda boa não se faz no pântano: o cânhamo apodrece. Os primeiros Cordoeiros subiram os Outeiros até onde a névoa não chega, plantaram cânhamo no alto e começaram a trançar. Sete gerações depois, ainda trançam.',
      ferida: 'Os outeireiros juram que a corda de um inocente nunca aperta: escorrega, afrouxa, desfaz o nó sozinha. Por isso, quando um enforcado sobrevive, ninguém o pendura de novo. Mas houve um tempo em que um Cordoeiro trançou cordas que nunca afrouxavam, de propósito, e muitos inocentes subiram e não desceram. Desde então, toda corda de Nó-Cego passa pelas mãos de três trançadores, para que nenhum sozinho decida.',
      agora: 'O Império de Ferro quer pôr um juiz de toga fixo na Encruzilhada e acabar com a lei da passagem, e a casa grande dos Cordoeiros recebe cavaleiros com selo de Ferro que saem com a bolsa vazia. Os cordoeiros pequenos sabem que, com juiz fixo, a forca vai trabalhar todo dia, e que as cordas vão ser conferidas fio por fio, para nunca mais arrebentar.',
      segredo: 'Há cordoeiras em Nó-Cego que trançam, de vez em quando, uma corda fraca por dentro, que arrebenta no primeiro puxão. Ninguém sabe quais são. Ninguém quer saber.',
      quem: [
        { n: 'Rosalina Campa', papel: 'cordoeira que trança a corda do próprio pai', quer: 'que a corda arrebente, e que ninguém confira fio por fio', teme: 'que o sobrinho do carrasco-mor descubra' },
        { n: 'Honório Cordoeiro', papel: 'sobrinho do carrasco-mor, de dentes bons e fala solta, que confere as cordas', quer: 'herdar a chave da corda', teme: 'que o tio escolha outro' },
        { n: 'Velha Inácia Três-Fios', papel: 'a trançadora mais velha, que ensina os aprendizes', quer: 'ensinar um último aprendiz antes de morrer', teme: 'o juiz de toga, que não conhece corda' }
      ]
    },
    pontos: [
      { id: 'nc_no', t: 'Aprender a dar o primeiro nó', teste: { per: 'prestidigitacao', cd: 11 }, desc: 'A velha Inácia ensina a qualquer um que tenha paciência o nó de aprendiz, que é o mesmo que se usa na forca.', ok: { txt: 'O nó fecha certo na terceira tentativa, e a velha o examina contra a luz antes de sorrir. Tira do bolso um cobre furado, passa uma linha por ele e o pendura no pescoço de quem aprendeu. "Agora vocês sabem fazer", diz. "O difícil é saber desfazer." Ela ensina também isso, e é muito mais demorado.', fx: [{ flag: 'amb_nc_no' }, { xp: 10 }] }, falha: { txt: 'O nó escorrega, e a velha ri, de boca banguela. "Corda de inocente", diz. "Não aperta. Vocês têm mão de inocente, que é mão ruim para cordoeiro." Ela não parece achar isso ruim.' } },
      { id: 'nc_mirante', t: 'Olhar Brumafunda de cima da névoa', txt: 'Lá embaixo, a névoa cobre tudo como um lençol, e só aparecem algumas coisas: o campanário torto do Campo dos Sem-Lápide, as pás do Moinho dos Corvos girando, a fumaça das forjas do Malhadal. Daqui de cima, Brumafunda parece quieta e branca, quase bonita. Os cordoeiros dizem que é por isso que eles moram aqui: para não ter de olhar de perto.' },
      { id: 'nc_honorio', t: 'Puxar conversa com o sobrinho do carrasco-mor', teste: { per: 'enganacao', cd: 13 }, desc: 'Honório Cordoeiro fala muito, de tudo, para quem paga sidra, e confere fio por fio as cordas da forca.', ok: { txt: 'Depois da segunda caneca, Honório conta, orgulhoso, que o tio vai receber soldo de Ferro, e que ele vai ser o primeiro carrasco com ordenado da história dos Outeiros. Depois da terceira, conta que o tio está com medo, porque com juiz fixo a forca trabalha todo dia, e o povo de baixo vai culpar quem tem a chave. Depois da quarta, dorme na mesa.', fx: [{ xp: 15 }] }, falha: { txt: 'Honório bebe a sidra de vocês, ri das piadas de vocês e não conta nada, e no fim pergunta, com dentes bons, se vocês têm corda. Pela lei da passagem, quem tem corda pode ser chamado a julgar.' } }
    ],
    v: 1
  },

  'lug:m2_no_cego/interior': {
    estrato: 'interior', variante: 'taverna',
    txt: {
      desc: 'O Laço Frouxo é a taverna de Nó-Cego, e o nome é uma reza: corda frouxa é sentença desfeita. No teto, pendem nós de todos os tipos, um de cada aprendiz que comemorou ali o primeiro nó bem dado, e alguns estão desfeitos, de propósito, pela família de quem desceu vivo da forca. A sidra é servida gelada em caneca de chifre, e é a única bebida de Brumafunda que se toma fria.',
      clima: ['Um aprendiz de cobre furado no pescoço paga a primeira rodada da vida dele, orgulhoso.', 'Alguém desfaz um nó do teto, em silêncio, e a taverna inteira levanta o copo.'],
      sentidos: { cheiro: 'sidra, cânhamo e pão de forca', som: 'brindes, nós sendo dados e desfeitos e o vento lá fora', luz: 'velas de sebo e o branco da névoa na janela' },
      gente: 'Cordoeiros depois do trabalho, carroceiros de Durnhal que sobem para beber sidra e uma família que comemora um enforcado que caiu vivo.'
    },
    pontos: [
      { id: 'comer', t: 'Beber sidra de estrada em caneca de chifre', desc: '1 pp', fx: [{ ouro: -0.1 }, { cura: '1d4' }], txt: 'Gelada, forte, misturada com a aguardente que os carroceiros de Durnhal trazem escondida. Desce como faca e esquenta como lareira. O cordoeiro ao lado brinda "à corda frouxa", e o brinde corre a taverna inteira, até a família do canto, que tem motivo.' },
      { id: 'lf_caiu', t: 'Ouvir a família que comemora o enforcado que caiu vivo', txt: 'O homem que caiu está sentado no meio deles, de pescoço roxo e voz rouca, e não consegue parar de rir. A corda arrebentou no primeiro puxão. Pela lei, ninguém pendura de novo. A mãe dele chora de alegria, o pai paga sidra para todo mundo, e uma cordoeira de dedos vermelhos, num canto, bebe sozinha e não olha para ninguém, e sorri para a caneca.' }
    ],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  },

  'lug:m2_no_cego/alto': {
    n: 'O Varal das Cordas', chamada: 'Subir ao varal das cordas no alto do outeiro', estrato: 'alto', variante: 'telhado',
    txt: {
      desc: 'No alto do outeiro, acima da última casa, os cordoeiros esticam as cordas novas entre estacas para secar e firmar ao vento. São dezenas, paralelas, de vinte passos cada, e quando o vento sopra elas cantam, cada uma numa nota, como as cordas de um instrumento grande demais para qualquer mão. Os cordoeiros sobem aqui para ouvir: dizem que corda que canta errado vai arrebentar.',
      clima: ['O vento muda, e o varal inteiro muda de canção.', 'Uma corda canta uma nota mais aguda que as outras, e uma cordoeira sobe para conferir.'],
      sentidos: { cheiro: 'cânhamo novo e vento', som: 'as cordas cantando, como um coro sem boca', luz: 'o céu inteiro, acima da névoa' }
    },
    pontos: [
      { id: 'vc_ouvir', t: 'Ouvir as cordas para achar a que canta errado', teste: { per: 'percepcao', cd: 13 }, desc: 'Entre as cordas do varal, uma sempre canta errado, e os cordoeiros dizem que é a que vai arrebentar na forca.', ok: { txt: 'É a sétima a contar da esquerda: canta meio tom abaixo das outras, e de perto se vê por quê. Por dentro da trança, três fios foram cortados com cuidado. Na etiqueta presa na ponta, um nome de condenado e a data de amanhã. Quem cortou sabia o que fazia. A pergunta é se vocês vão contar.', fx: [{ flag: 'amb_vc_corda' }, { xp: 15 }] }, falha: { txt: 'Todas cantam iguais, ou todas cantam diferentes. Depois de um tempo, o canto entra na cabeça e fica, e à noite, para dormir, vocês ainda vão ouvir.' } },
      { id: 'vc_tocar', t: 'Tocar as cordas como um instrumento', txt: 'Uma mão em cada corda, e o vento faz o resto. O som que sai é estranho, grave, bonito, e os cordoeiros lá embaixo param de trançar e levantam a cabeça. Ninguém reclama. Uma velha, mais tarde, diz que fazia trinta anos que ninguém tocava o varal, e que da última vez quem tocou foi um juiz de passagem que se recusou a condenar quem quer que fosse.' }
    ],
    substitui: ['pontos'],
    luz: 'dia', perigo: 0, musica: 'alto', v: 1
  }
});

/* ======================================================================
   Pousada da Corda
   ====================================================================== */
AMB.registrarMuitos({
  'lug:m2_pousada_corda': {
    txt: {
      desc: 'A Pousada da Corda é uma casa de pedra na lombada da Serra da Corda, onde os Cordoeiros secam as cordas novas e o vento faz as cordas cantarem. Na porta, todo viajante recebe um pedaço de corda de um palmo: pela lei da passagem, quem tem corda pode ser chamado a julgar, e não pode recusar. No pátio, num banco de pedra, há sempre um condenado sentado, empilhando moedas de cobre ao lado do corpo, uma por hora, pagando para esperar um juiz com mais pena.',
      clima: ['O condenado do banco conta as moedas que sobram, e a pilha está baixa.', 'Uma carroça chega, e o dono da pousada anuncia, como quem anuncia o jantar: "Chegaram juízes."', 'Do alto da serra se vê a névoa inteira lá embaixo, e a forca de quatro braços furando o branco.'],
      sentidos: { cheiro: 'pedra, corda nova e sopa de cevada', som: 'cordas cantando no vento e o tilintar das moedas no banco', luz: 'limpa e alta, de lombada de serra' },
      gente: 'Viajantes de quatro impérios com um pedaço de corda no bolso, um dono de pousada que entrega a corda sorrindo e condenados que pagam por hora para esperar.'
    },
    historia: {
      fundacao: 'A Pousada é mais velha que a lei da passagem, e talvez a lei tenha nascido dela: dizem que o primeiro dono, cansado de ver gente ser enforcada na Encruzilhada sem ninguém ouvir, começou a dar um pedaço de corda a cada hóspede e a chamá-los para ouvir os condenados. Um juiz de passagem, de cada vez, escolhido pela estrada.',
      ferida: 'A lei deixa o condenado pagar para esperar o juiz seguinte, um cobre por hora de estrada. Muitos pobres sobem na forca porque o dinheiro acaba antes de passar alguém com pena. O banco de pedra do pátio tem marcas de moeda gastas na pedra, de séculos de pilhas de cobre, e uma marca mais funda onde as pilhas acabaram.',
      agora: 'Com o Império de Ferro querendo pôr juiz de toga fixo na Encruzilhada, a Pousada pode morrer: sem a lei da passagem, a estrada não para ali, e os outeireiros que vivem de pousada e de julgamento ficam sem nada. O dono continua entregando a corda na porta, sorrindo, e conta as carroças de Ferro que passam sem parar.',
      segredo: 'O dono da Pousada guarda debaixo do balcão uma corda velha, de um palmo, igual às que entrega, e diz que é a primeira, a do primeiro juiz de passagem, e que quem a carregar pode julgar até na Encruzilhada, diante dos quatro braços, e ninguém pode contestar.',
      quem: [
        { n: 'Venâncio Lousada', papel: 'dono da Pousada, que entrega a corda na porta', quer: 'que a lei da passagem não morra com ele', teme: 'o juiz de toga, e a estrada que não para' },
        { n: 'Rufino Lameiro', papel: 'lavrador da Várzea, condenado, sentado no banco do pátio', quer: 'mais uma hora, e depois mais uma', teme: 'que a pilha de cobre acabe antes de passar alguém com pena' },
        { n: 'Cabo Edric Holm', papel: 'soldado de Ferro, testemunha de uma morte na estrada', quer: 'morte por morte, como manda a lei de Ferro', teme: 'que perguntem o que havia na carroça' }
      ]
    },
    pontos: [
      { id: 'pc_corda', t: 'Receber a corda na porta', fx: [{ flag: 'amb_pc_corda' }], txt: 'Venâncio entrega a cada um o pedaço de um palmo, com um sorriso de quem entrega a chave de um quarto. "Lei da passagem", diz. "Quem pousa nos Outeiros pode ser chamado a julgar, e não pode recusar. Bem-vindos, juízes." A corda é áspera e cheira a alcatrão. No bolso, pesa mais do que devia.' },
      { id: 'pc_banco', t: 'Pagar uma hora para o condenado do banco', desc: '5 pc, cinco horas de estrada', fx: [{ ouro: -0.05 }, { rep: 'povo', v: 1 }], txt: 'Cinco cobres na pilha. O condenado olha para as moedas e depois para vocês, sem entender, e depois entende e não consegue dizer nada. Cinco horas a mais de estrada. Talvez passe alguém com pena. Talvez não. Mas são cinco horas em que ele pode olhar o céu, e ele olha.' },
      { id: 'pc_julgar', t: 'Aceitar julgar quem está no banco', teste: { per: 'intuicao', cd: 14 }, desc: 'O condenado do banco matou um carroceiro de Ferro na estrada; a testemunha é o parceiro do morto, e a carroça está no pátio.', ok: { txt: 'Vocês ouvem os dois, e depois olham a carroça. O grão do Rei, por baixo, é palha; por cima da palha, escondidos, sacos de sal de contrabando. O carroceiro não levava grão: levava sal sem selo, e o lavrador, que tinha visto, foi o primeiro a ser atropelado. A sentença de vocês é cumprida no mesmo dia, como manda a lei. O cabo de Ferro vai embora a cavalo, sem olhar para trás.', fx: [{ flag: 'amb_pc_julgou' }, { rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }, { xp: 30 }] }, falha: { txt: 'As duas histórias parecem verdade e nenhuma parece inteira. Vocês dão uma sentença, porque a lei manda dar, e a sentença é cumprida no mesmo dia. Nunca vão saber se foi justa. A corda de um palmo, no bolso, pesa como pedra pelo resto da semana.', fx: [{ trevas: 1 }] } }
    ],
    v: 1
  },

  'lug:m2_pousada_corda/interior': {
    n: 'O Salão dos Juízes', chamada: 'Entrar no salão da Pousada', estrato: 'interior', variante: 'salao',
    txt: {
      desc: 'O salão da Pousada é comprido, de pedra, com uma mesa só no meio e bancos dos dois lados, e na cabeceira uma cadeira mais alta, de madeira escura, gasta nos braços. É ali que se senta o juiz de passagem, quando há julgamento. Nas paredes, pedaços de corda de um palmo estão pregados em fileiras, centenas, cada um com um nome riscado na madeira ao lado: os juízes que passaram e julgaram. Alguns têm dois riscos. Esses se arrependeram.',
      clima: ['Um carroceiro de Durnhal olha a cadeira alta e não senta perto dela.', 'O vento entra pela porta e faz as cordas da parede balançarem juntas.'],
      sentidos: { cheiro: 'sopa de cevada, pedra fria e alcatrão', som: 'conversa baixa e o vento nas cordas da parede', luz: 'lareira grande e janelas estreitas' },
      gente: 'Hóspedes de corda no bolso que evitam olhar uns para os outros, o dono da casa servindo sopa e, às vezes, um condenado que pediu para comer antes.'
    },
    pontos: [
      { id: 'sj_cadeira', t: 'Sentar na cadeira alta do juiz', txt: 'A madeira dos braços está gasta em forma de mão, de séculos de juízes apertando forte. Do alto dela, o salão parece menor, e as pessoas, mais fáceis de julgar. É uma sensação ruim, e é boa demais. Venâncio, servindo sopa, comenta sem olhar que todo hóspede senta uma vez, por curiosidade, e que os que sentam duas são os que ele não quer ver de volta.' },
      { id: 'sj_cordas', t: 'Ler os nomes dos juízes da parede', teste: { per: 'historia', cd: 12 }, desc: 'Cada pedaço de corda da parede é de um juiz de passagem, e alguns nomes são de gente que ficou famosa longe dali.', ok: { txt: 'Entre carroceiros, mascates e peregrinos, há um nome de toga de Ferrumgard, com dois riscos ao lado. Há um elfo, um escriba de Sahrim, uma capitã das Marés. E há uma corda sem nome nenhum, na fileira mais velha, com sete riscos ao lado, todos de mãos diferentes, como se sete pessoas tivessem se arrependido no lugar de quem julgou.', fx: [{ xp: 15 }] }, falha: { txt: 'Os nomes estão gastos, e muitas cordas estão tão velhas que viraram pó, presas só pelo prego. Venâncio passa e diz que um dia ele vai ter de escolher quais guardar.' } },
      { id: 'sj_dormir', t: 'Pedir um quarto, com a corda no bolso', acao: 'estalagem' }
    ],
    substitui: ['pontos'],
    luz: 'penumbra', perigo: 0, musica: 'taverna', v: 1
  },

  'lug:m2_pousada_corda/subsolo': {
    n: 'A Cela da Espera', chamada: 'Descer à cela debaixo da Pousada', estrato: 'subsolo', variante: 'masmorra',
    txt: {
      desc: 'Debaixo da Pousada, uma cela de pedra seca guarda os condenados durante a noite, porque a lei da passagem não deixa julgar no escuro: juiz de noite não vê o rosto de quem julga. As paredes estão cobertas de riscos de giz, contas de horas compradas, e de nomes de juízes que passaram e soltaram alguém. Há mais contas que nomes. Na porta, do lado de fora, um banquinho para quem quiser ficar conversando com quem espera.',
      clima: ['Um condenado risca na parede mais uma hora comprada, e conta as que faltam.', 'Lá em cima, a porta da Pousada abre, e todo mundo na cela prende a respiração para ouvir se chegou juiz.'],
      sentidos: { cheiro: 'pedra seca, giz e pão dormido', som: 'riscos de giz e as cordas cantando lá fora, abafadas', luz: 'um lampião na porta, que o dono deixa aceso a noite inteira' }
    },
    pontos: [
      { id: 'ce_riscos', t: 'Ler as contas e os nomes da parede', teste: { per: 'investigacao', cd: 12 }, desc: 'As paredes da cela guardam as horas que cada condenado comprou e os nomes dos juízes que soltaram alguém.', ok: { txt: 'Duzentas e tantas contas de horas, e quarenta e um nomes de juízes. Num canto, a letra de um mesmo homem aparece em três épocas diferentes, cada vez mais trêmula: um condenado que comprou horas, foi solto, voltou condenado anos depois, comprou de novo, foi solto de novo. Na terceira, não há nome de juiz ao lado. Só a conta, que acaba.', fx: [{ xp: 15 }] }, falha: { txt: 'São riscos demais, e depois de um tempo eles parecem contar alguma coisa que não é hora. Um condenado na cela diz, sem olhar: "Não lê, que dá azar. Conta é para quem espera."' } },
      { id: 'ce_banquinho', t: 'Sentar no banquinho da porta e conversar com quem espera', txt: 'Hoje é uma mulher de Durnhal, presa por perjúrio na estrada, que fala depressa de tudo menos da sentença: dos filhos, da horta, de uma cabra que dá leite azedo. Perto da madrugada ela para de falar e pede que vocês digam, em voz alta, que ela é inocente. Não precisam acreditar. Só dizer, para ela ouvir alguém de fora dizer. Vocês dizem.' }
    ],
    substitui: ['pontos', 'encontros'],
    luz: 'penumbra', perigo: 0, musica: 'subsolo', v: 1
  },

  'lug:m2_no_cego/subsolo': {
    n: 'O Poço do Cânhamo', chamada: 'Descer ao poço onde se curte o cânhamo', estrato: 'subsolo', variante: 'camara',
    txt: {
      desc: 'Debaixo do galpão maior de Nó-Cego, um poço de pedra cheio de água parada serve para curtir o cânhamo antes de trançar: os feixes ficam ali semanas, apodrecendo devagar até a fibra soltar. O cheiro é de matar, e os aprendizes descem amarrados para virar os feixes. No fundo do poço, debaixo dos feixes, os cordoeiros jogam as cordas que arrebentaram na forca, porque corda de sentença desfeita não se usa de novo e não se queima.',
      clima: ['Um feixe de cânhamo sobe à tona sozinho, e um aprendiz o empurra de volta com uma vara.', 'Lá em cima, alguém comemora um primeiro nó, e o riso desce pelo poço.'],
      sentidos: { cheiro: 'cânhamo curtindo, água podre e alcatrão', som: 'água parada e o riso abafado do galpão', luz: 'só a que vocês trouxerem, e a fresta do alçapão' }
    },
    pontos: [
      { id: 'pcn_cordas', t: 'Pescar uma corda arrebentada do fundo do poço', teste: { per: 'atletismo', cd: 12 }, desc: 'As cordas que arrebentaram na forca vão para o fundo do poço do cânhamo, e os cordoeiros dizem que dão sorte a quem as tira, e azar a quem as usa.', ok: { txt: 'Sai uma corda velha, inchada de água, arrebentada no meio. Na ponta, presa com um nó cego, uma tabuinha com um nome e uma data. Alguém caiu vivo da forca com ela, há muitos anos. A velha Inácia, quando vê, sorri e diz que aquele homem casou, teve filhos e morreu de velho, e que a corda dele deve ficar com quem a tirou.', fx: [{ flag: 'amb_pcn_corda' }, { xp: 15 }] }, falha: { txt: 'A água do poço é mais funda e mais fria do que parece, e o cheiro entra pela boca. Vocês sobem sem corda nenhuma, enjoados, e os aprendizes riem com a delicadeza de quem já passou por isso.' } },
      { id: 'pcn_virar', t: 'Virar os feixes de cânhamo com os aprendizes', txt: 'Amarrados pela cintura, de vara na mão, dentro da água até o peito. É o pior trabalho de Nó-Cego, e os aprendizes cantam para aguentar: uma canção de corda, que conta os fios de uma trança de um até sete e começa de novo. No fim, um deles oferece a vocês um cobre furado, como se fosse o primeiro nó. "Para quem aguentou o poço", diz. "Vale o mesmo."' }
    ],
    substitui: ['pontos', 'encontros'],
    luz: 'trevas', perigo: 0, musica: 'subsolo', v: 1
  }
});
