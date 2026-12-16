/* Crônicas de Vaelmor — AMBIENTES AUTORAIS do Reino do Céu de Jade, parte 1 (docs/MUNDO.md §4).
   O reino, o Ermo Branco, as sete comarcas e o coração do Ermo: Último Fogo (céu, telhados, a Brasa que Resta,
   os túneis da lenha, o Pátio dos de Cima e a Borda da Luz), o Abrigo do Passo, a Cabana dos Lobeiros e o Lar Comprido.
   Os fogueiros são "os de Baixo": constam nos livros de Jade sem saber. O Céu de Jade não tem soberano: o trono espera.
   Camada de conteúdo: só AMB.registrarMuitos. Flags: amb_jade_*. Fonte: docs/REINOS.md §8 e REINOS.jade. */
'use strict';
(() => {
  const ENC = {
    neve: [{ p: 2, g: [['lobo_inverno', 2]] }, { p: 2, g: [['lobo_atroz', 3]] }, { p: 1, g: [['srd_mefite_gelo', 3]] }],
    tunel: [{ p: 1, g: [['srd_mefite_gelo', 3]] }, { p: 1, g: [['espectro', 1]] }],
    lobos: [{ p: 2, g: [['lobo_atroz', 3]] }, { p: 1, g: [['srd_lobisomem', 1], ['lobo_atroz', 1]], nv: [5, 10] }, { p: 1, g: [['lobo_inverno', 1]] }]
  };

  AMB.registrarMuitos({
    /* ==================================================================
       O REINO E A REGIÃO
       ================================================================== */
    'reino:jade': {
      n: 'Reino do Céu de Jade',
      chamada: 'Subir para os domínios da Corte de Cima',
      txt: {
        desc: 'Acima da neve funciona o resto de um reino que não morreu: mandarins vivos e mortos, mosteiros cavados no gelo e um trono vazio há mil anos. O Imperador subiu a escada da montanha para pedir socorro acima do nono céu e deixou um edito só, gravado em jade sobre a porta: "Ninguém senta até eu voltar." Desde então a Corte de Cima obedece, registra, carimba e espera, e os mortos fazem fila.',
        clima: ['O luto aqui é branco, e o Ermo inteiro está de luto.', 'Uma ponte de nove voltas, para os mortos não passarem em linha reta.', 'Um mandarim anota o nome de quem chega, e depois o de quem morre.', 'Os mortos esperam de pé, com uma tabuleta no pescoço.'],
        sentidos: { cheiro: 'Neve, incenso de pinheiro e tinta que congela.', som: 'Vento sem árvore, e um carimbo batendo em papel.', luz: 'Branco de neve, verde de jade, vermelho de selo.' },
        gente: 'Mandarins de quadro bordado no peito, monges de cabeça raspada coberta de geada, carregadores de chapéu de palha cônico, e os mortos ilustres nas liteiras, de olhos abertos.'
      },
      pontos: [
        { id: 'jd_edito', t: 'Ouvir o edito do trono vazio', txt: 'Uma frase só, que todo mandarim sabe de cor e que os carregadores repetem sem entender: "Ninguém senta até eu voltar." Tocar o trono é crime contra o céu. Toda manhã, diante dele, um mandarim de primeira classe lê em voz alta o relatório do dia, e espera um minuto pela resposta.' },
        { id: 'jd_tabu', t: 'Aprender o tabu do nome', teste: { per: 'historia', cd: 13 },
          ok: { txt: 'Os caracteres do nome do Imperador e os da Remendadora, a que consertou o céu quando a coluna quebrou, nunca se escrevem inteiros: escreve-se sem o último traço. Quem escreve inteiro comete crime contra o céu. Ninguém sabe por que o tabu da Remendadora existe. Todos o cumprem.', fx: [{ xp: 100 }, { flag: 'amb_jade_tabu' }] },
          falha: { txt: 'Um mandarim corrige a pronúncia de um nome que o grupo nem disse inteiro, e vai embora sem explicar o que estava errado.' } },
        { id: 'jd_saudacao', t: 'Aprender a saudação dos de Cima', txt: '"Que o teu nome conste", diz quem chega. Responde-se: "E o teu também, nas dez cortes." Na despedida, os monges dizem "O trono espera", e os fogueiros, por costume, também, sem saber o que estão dizendo.' },
        { id: 'jd_mortos', t: 'Perguntar por que os mortos não ficam deitados', txt: 'Os tribunais dos mortos estão parados desde que o Imperador subiu. Sem o selo do trono, nenhuma sentença vale, e os mortos esperam de pé na fila das Dez Cortes, ou voltam para casa para esperar perto da família. Os mortos da Câmara não esperam o degelo, dizem os monges. Esperam a audiência.' }
      ]
    },

    'reg:ermo_branco': {
      n: 'Ermo Branco',
      chamada: 'Entrar na neve do Ermo Branco',
      txt: {
        desc: 'O norte congelado, onde o inverno não termina, só descansa. Embaixo, os fogueiros vivem em volta de um fogo que não pode apagar e medem tudo em lenha, até o afeto. Em cima, acima da linha da neve, os mosteiros e as câmaras de gelo guardam o que sobrou do Céu de Jade, que anota os fogueiros como tributários há novecentos invernos sem que eles saibam.',
        clima: ['A respiração congela na barba.', 'Neve sem som.', 'Pegadas que começam do nada.', 'Uma aurora verde que parece um olho.', 'Um carregador desce a trilha com um morto sentado na liteira.'],
        sentidos: { cheiro: 'Neve, pinho preto queimado e sebo.', som: 'Toras estalando ao longe, e o gelo dos lagos batendo como porta.', luz: 'Branco que cega de dia, verde de aurora à noite.' },
        gente: 'Fogueiros duros e calados, lobeiros que já não são exatamente homens, degredados de Ferro, ceeiros que jantam com os mortos, e, mais acima, a gente de Cima.'
      },
      pontos: [
        { id: 'eb_frio', t: 'Aprender a andar no frio como os fogueiros', uma: 1, teste: { per: 'sobrevivencia', cd: 13 },
          ok: { txt: 'Não se fala andando, porque fala gasta calor. Não se sua, porque suor congela. Não se tira a luva para nada. E não se dorme sozinho: no Ermo, quem dorme sozinho não acorda. Uma velha fogueira ensina tudo isso em seis palavras e um gesto.', fx: [{ flag: 'amb_jade_frio' }, { xp: 50 }] },
          falha: { txt: 'Os dedos ficam brancos em meia hora. A velha que ia ensinar balança a cabeça: "Pele de sul." E não ensina.', fx: [{ dano: '1d4', t: 'frio', em: 'ator' }] } },
        { id: 'eb_explorar', t: 'Seguir uma trilha de trenó pela neve', acao: 'explorar' },
        { id: 'eb_acampar', t: 'Fazer abrigo de neve e dormir encostados', acao: 'acampar' }
      ]
    },

    /* ==================================================================
       AS COMARCAS
       ================================================================== */
    'com:erm_anel_fogo': {
      txt: {
        desc: 'O coração do Ermo é um fogo do tamanho de uma casa e as léguas de neve e pinhal preto que o alimentam. Tudo aqui gira em volta da lenha: as estradas são de trenó, as conversas são de pilha, e a Lei da Lenha, lida todo inverno de um couro gasto, diz o que acontece quando ela não chega ao degelo. Os fogueiros têm orgulho de novecentos invernos sem que o fogo apagasse, e esse orgulho custou caro a muitos viajantes.',
        clima: ['A coluna de fumaça se vê de um dia de distância.', 'Um trenó de lenha passa sem parar.', 'Além da última casa, o Poste do Frio, preto de gelo.']
      },
      pontos: [
        { id: 'caf_lenha', t: 'Ajudar um trenó de lenha atolado', uma: 1, teste: { per: 'atletismo', cd: 13 },
          ok: { txt: 'O trenó sai da neve funda com um tranco, e o lenhador mede com a mão a pilha que não caiu. Não agradece: anota de cabeça. Na aldeia, o nome do grupo vai ser dito na conta da lenha como gente que ajudou, e aqui isso vale mais que ouro.', fx: [{ rep: 'povo', v: 1 }, { xp: 50 }] },
          falha: { txt: 'A pilha desaba na neve. O lenhador recolhe as toras uma por uma, contando, e não olha mais para o grupo.' } },
        { id: 'caf_explorar', t: 'Andar pelo pinhal preto atrás de lenha', acao: 'explorar' }
      ]
    },
    'com:erm_margem_rostos': {
      txt: {
        desc: 'A costa norte do Ermo, em volta do Lago Congelado, onde debaixo do gelo há milhares de rostos olhando para cima. Quase toda família tem um parente lá embaixo, e ninguém tem coragem de quebrar o gelo para tirá-lo. Os margeiros pescam por buracos ao lado dos rostos, cumprimentam antes de jogar a linha, e leem neles o tempo: quando os rostos sorriem, vem nevasca.',
        clima: ['Um rosto conhecido debaixo do gelo, de olhos abertos.', 'Linhas de pesca descendo por buracos redondos.', 'O gelo do lago estala como porta batendo.']
      },
      pontos: [
        { id: 'cmr_rostos', t: 'Ler o tempo nos rostos do gelo, como os margeiros', teste: { per: 'natureza', cd: 13 },
          ok: { txt: 'Os rostos estão sérios hoje: tempo firme até amanhã. Um margeiro aprova com a cabeça e diz o nome do rosto mais perto, como quem apresenta um tio. "O avô está olhando desde o inverno grande."', fx: [{ xp: 50 }] },
          falha: { txt: 'Rostos e mais rostos, e nenhum diz nada a quem não é daqui. Um deles parece sorrir. Os margeiros recolhem as linhas depressa.' } },
        { id: 'cmr_explorar', t: 'Andar pela margem do lago', acao: 'explorar' }
      ]
    },
    'com:erm_jantares_frios': {
      txt: {
        desc: 'Uma península de gelo e pedra no noroeste, onde aldeias inteiras foram encontradas congeladas no meio do jantar, de colher na mão, com o fogo aceso na lareira e o gelo por cima de tudo. Os vivos daqui visitam os jantares uma noite por mês e põem prato para si mesmos, para não serem convidados de outro jeito. O frio, dizem os ceeiros, só leva quem janta sozinho.',
        clima: ['Uma mesa posta debaixo do gelo, ao longe.', 'Uma torre de Ferro com a guarnição em posição de sentido.', 'Mastros saindo do gelo da baía como árvores sem folha.']
      },
      pontos: [
        { id: 'cjf_prato', t: 'Levar um prato para a visita do mês', fx: [{ rep: 'povo', v: 1 }], uma: 1, txt: 'Os ceeiros aceitam o prato como quem aceita um parente. Oddny Tição, a anfitriã, escolhe a mesa onde o grupo vai sentar, e explica a regra: come-se devagar, conversa-se com os congelados como com vivos, e ninguém levanta antes dela. O frio convidou Oddny três vezes. Ela recusou com educação.' },
        { id: 'cjf_explorar', t: 'Atravessar a península gelada', acao: 'explorar' }
      ]
    },
    'com:erm_terra_lobeiros': {
      txt: {
        desc: 'O oeste do Ermo é pinhal preto e neve funda ao longo da estrada que sobe para o Monte Juramento, onde os lobos do inverno não são mais só lobos. Os lobeiros caçam para Ferro, que paga por pele entregue, e com os anos ficaram parecidos com a caça: dormem de dia, uivam na caçada e envelhecem de um jeito que ninguém mais envelhece.',
        clima: ['Um uivo, depois outro, e o terceiro não é de lobo.', 'Pegadas de lobo grandes demais.', 'Uma pele estendida num varal, com olhos de gente.']
      },
      pontos: [
        { id: 'ctl_pegadas', t: 'Examinar as pegadas grandes demais', teste: { per: 'sobrevivencia', cd: 14 },
          ok: { txt: 'Lobo, mas pesado como homem, e com um passo que às vezes pisa só com as patas de trás. As pegadas vão até a estrada, andam ao lado dela um tempo, como quem acompanha um viajante, e voltam para o pinhal.', fx: [{ xp: 50 }] },
          falha: { txt: 'A neve apaga tudo enquanto se olha. Lá no pinhal, alguma coisa ri, ou late.' } },
        { id: 'ctl_explorar', t: 'Seguir a estrada do Monte Juramento', acao: 'explorar' }
      ]
    },
    'com:erm_campos_degredo': {
      txt: {
        desc: 'O planalto gelado ao sul do lago, para onde o Império de Ferro manda quem não merece a forca. Não há muros: o frio é o muro. Com o tempo o Degredo virou terra, com aldeias de bloco, casamentos, uma lei dura como a de Último Fogo, e filhos que nunca foram condenados por nada e mesmo assim são contados na primavera com os pais.',
        clima: ['Celas de gelo em fileira no branco.', 'Fumaça fina de turfa.', 'Um trenó de guardas, ao longe, na primavera.']
      },
      pontos: [
        { id: 'ccd_bloco', t: 'Perguntar pela lei do bloco', txt: 'Quem chega corta o seu bloco antes de comer. Quem rouba bloco dorme fora. Quem foge não é perseguido: o frio persegue. E na primavera, quando os guardas sobem para contar, todo mundo fica em fila, até os pequenos, porque quem falta na conta deixa a ração dos outros menor.' },
        { id: 'ccd_explorar', t: 'Andar pelo planalto branco', acao: 'explorar' }
      ]
    },
    'com:erm_beira_fenda': {
      txt: {
        desc: 'Terra de gelo rachado em volta da Ponte de Gelo, a ponte azul que cresceu sozinha sobre uma fenda sem fundo. Quem cai congela agarrado às bordas, e a ponte engrossa. Os fendeiros cobram passagem, guiam viajantes, conhecem cada agarrado pelo nome, e nunca dizem em voz alta que uma ponte grossa é uma ponte segura.',
        clima: ['O gelo range debaixo dos pés.', 'Uma vara marcada medindo a grossura da ponte.', 'Ao norte, um rochedo de onde a aurora parece um olho.']
      },
      pontos: [
        { id: 'cbf_vara', t: 'Ver o mestre da ponte medir a grossura do gelo', txt: 'Asgrim Gelo-Fundo enfia a vara marcada num buraco na borda e lê, sem pressa. Se a ponte afinou, ele escolhe quem vai para a borda, e chama isso de manutenção. Hoje a vara diz que a ponte está boa. Os fendeiros respiram, e ninguém comenta por quê.' },
        { id: 'cbf_explorar', t: 'Andar pela terra rachada', acao: 'explorar' }
      ]
    },
    'com:erm_costa_dormentes': {
      txt: {
        desc: 'O nordeste do Ermo, entre o Mosteiro do Sono Frio e as Minas Brancas, onde os monges dormem no gelo para chegar perto do inverno sem morrer e os velhos das aldeias vão deitar com eles, porque preferem dormir a morrer, e ninguém sabe dizer qual dos dois estão fazendo. Nas minas abandonadas, os túneis viraram vidro azul, e em cada parede há um homem de picareta erguida.',
        clima: ['Um espelho pequeno embaçando, ou não.', 'Uma torre de nove beirais quase toda enterrada na neve.', 'Um brilho azul saindo da boca de uma mina.']
      },
      pontos: [
        { id: 'ccdo_velho', t: 'Acompanhar um velho que vai deitar no mosteiro', teste: { per: 'intuicao', cd: 12 },
          ok: { txt: 'O velho anda devagar, de mão dada com a neta, e conversa sobre o tempo. Na porta do mosteiro, solta a mão dela. "Vou dormir um pouco", diz. "Se eu acordar, conto." A neta volta sozinha, sem chorar, porque choro é lenha desperdiçada, e chora no caminho mesmo assim.', fx: [{ xp: 50 }] },
          falha: { txt: 'O velho prefere ir sozinho, e diz isso com uma palavra só. Respeita-se.' } },
        { id: 'ccdo_explorar', t: 'Seguir a costa gelada', acao: 'explorar' }
      ]
    },

    /* ==================================================================
       ÚLTIMO FOGO
       ================================================================== */
    'lug:ultimo_fogo': {
      txt: {
        desc: 'A aldeia mais ao norte do mundo é um anel de casas de pedra meio enterradas em volta de uma fogueira do tamanho de uma casa, com as portas viradas para o fogo e as costas para o frio. Cada família vigia o fogo um dia por mês. Além da última casa, onde a luz da fogueira acaba, fica o Poste do Frio, um tronco preto de gelo com cordas novas amarradas sobre cordas velhas.',
        clima: ['Uma família passa a vigia dizendo: fogo aceso, lenha contada.', 'Ninguém conversa enquanto trabalha.', 'A régua do medidor desce sobre uma pilha de lenha.', 'O fogo estala, e por um instante parece uma palavra.'],
        sentidos: { cheiro: 'Pinho preto queimado, sebo e lã chamuscada.', som: 'O fogo, sempre, e o silêncio de quem economiza fala.', luz: 'Laranja no anel, branco depois dele, e preto onde o Poste está.' },
        gente: 'Fogueiros de frases de três palavras, um medidor de régua na mão, o Conselho da Brasa nos sete bancos, e, uma vez por lua, um escrivão de Cima que sobe para anotar o que ninguém sabe que ele anota.'
      },
      historia: {
        fundacao: 'Há novecentos invernos, quando o inverno desceu e não subiu mais, a gente de fronteira acendeu aqui a Brasa-Mãe e jurou não deixar apagar. Alguns velhos dizem que ela já ardia quando os mortos ainda ficavam deitados. Outros, mais velhos, dizem que esse tempo nunca existiu.',
        ferida: 'Da última vez que uma família deixou o fogo apagar, ainda que por uma noite, a aldeia a deu ao frio inteira, amarrada ao Poste. Desde então ninguém dorme na vigia, e ninguém fala o nome daquela família.',
        agora: 'A Lei da Lenha é lida todo inverno de um couro gasto: quando a lenha não chega ao degelo, a aldeia conta as bocas, e a boca que sobra vai para o frio. O medidor-mor diz em voz alta quantos dias de fogo restam, e o Conselho nunca discordou de uma conta dele.',
        segredo: 'Numa arca do Conselho há um livro de capa vermelha, deixado por gente de Cima há muito tempo, onde cada família de Último Fogo consta como tributária do Céu de Jade. Ninguém aqui lê aquela letra. Todo ano, alguém de Cima vem e acrescenta uma página.',
        quem: [
          { n: 'Bersi Rachalenha', papel: 'medidor-mor da lenha', quer: 'que a conta feche sem que ele tenha de dizer um nome', teme: 'o dia em que a conta der o nome dele' },
          { n: 'Ivra Neve-Funda', papel: 'velha que guarda o couro da Lei, com dois dedos a menos em cada mão', quer: 'que a Lei seja lida sem gaguejar até o último inverno', teme: 'que alguém leia o que está escrito no verso do couro' },
          { n: 'Ji-Wen', papel: 'escrivão de Cima, de sétimo grau, que sobe uma vez por lua', quer: 'que o registro de Último Fogo bata com o relatório da Senhora da Lareira', teme: 'que os fogueiros descubram que constam' }
        ]
      },
      pontos: [
        { id: 'uf_vigia', t: 'Pedir para ficar uma hora na vigia do fogo', uma: 1, teste: { sv: 'con', cd: 12 },
          ok: { txt: 'Uma hora de olhos no fogo, sem dormir, sem falar. O fogo estala em palavras, e a regra é não responder. Não se responde. No fim, a família da vez passa a vigia de volta com a frase de costume, e acrescenta, baixinho: "Boa vigia." É o máximo que um fogueiro diz.', fx: [{ rep: 'povo', v: 1 }, { xp: 50 }] },
          falha: { txt: 'O calor e o silêncio pesam, e os olhos fecham por um instante. A família da vez acorda o grupo com um tapa na nuca, sem raiva. "Aqui ninguém dorme na vigia", diz. "Nem quem é de fora."' } },
        { id: 'uf_poste', t: 'Olhar o Poste do Frio de longe', txt: 'Um tronco preto de gelo, mais alto que um homem, com cordas novas amarradas sobre cordas velhas. Os fogueiros juram que ele cresce um palmo a cada boca que recebe, e o medidor-mor mede o Poste também, e não diz a ninguém o número. Ninguém leva casaco para quem está amarrado nele. É proibido.' },
        { id: 'uf_lei', t: 'Ouvir a Lei da Lenha', txt: '"Quando a lenha não chega ao degelo, a aldeia conta as bocas. A boca que sobra vai para o frio, amarrada ao Poste, na noite mais escura. Quem não é daqui pesa menos." A velha que lê não gagueja. Ninguém olha para os de fora. Todo mundo sabe para quem olharia.' },
        { id: 'uf_loja', t: 'Ver o que os catadores trocam por lenha', loja: 'brasa' },
        { id: 'uf_quadro', t: 'Ler os pedidos riscados na casa do Conselho', acao: 'quadro' }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:ultimo_fogo/ceu': {
      n: 'Os Nove Terraços sobre o Fogo', chamada: 'Olhar o céu por cima da coluna de fumaça', estrato: 'ceu', variante: 'mitico',
      txt: {
        desc: 'O frio deixa o céu tão limpo que, nas noites de aurora, os de Cima dizem que se veem os nove terraços de jade: faixas de verde-claro, de verde-escuro e de branco, empilhadas até onde o olho dói, com telhados de beiral curvo para cima e pontes de nove voltas entre eles. A coluna de fumaça do fogo sobe reta até o primeiro terraço, como um relatório. E ao norte, enrolado em volta da estrela fixa, o Dragão.',
        clima: ['A aurora se abre como um olho, olha para baixo, e se fecha.', 'Uma ponte de luz verde, de nove voltas, entre duas faixas do céu.', 'Ao entardecer, para o sul, o céu doura demais: os de Cima chamam isso de Sol Errado.'],
        sentidos: { cheiro: 'Fumaça subindo reta.', som: 'Nada, o silêncio grande do frio limpo.', luz: 'Verde e branco, como jade e luto.' }
      },
      pontos: [
        { id: 'ufc_terracos', t: 'Contar os terraços na aurora', teste: { per: 'religiao', cd: 14 },
          ok: { txt: 'Um, dois, sete, nove. No último, lá em cima, um quadrado de estrelas sem nada no meio: o trono do Imperador do Céu, vazio também, desde a Subida. E ao lado dele, mais fraco, um quadrado menor de estrelas apagadas, como a marca de um móvel que foi arrastado.', fx: [{ xp: 150 }, { flag: 'amb_jade_terracos' }] },
          falha: { txt: 'A aurora mexe demais. São faixas verdes, e só. Um fogueiro que passa diz que os terraços são coisa dos de Cima, e que aqui embaixo o céu é só frio.' } },
        { id: 'ufc_dragao', t: 'Procurar o Dragão enrolado na estrela fixa', txt: 'Estrelas em espiral em volta da estrela que não se mexe, como um bicho enrolado dormindo. Os de Cima dizem que é o Rei-Dragão do norte, que choveu sem ordem para salvar uma aldeia e foi condenado a dormir debaixo do gelo. Por isso no Ermo não chove: neva.' },
        { id: 'ufc_sol', t: 'Olhar o Sol Errado ao entardecer', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'Um dourado bonito demais sobe no sul, para o lado do centro do mundo, e fica tempo demais. Os fogueiros não olham: dizem que fogo que não aquece é mentira. Quem olha até o fim sem baixar os olhos ouve, ou acha que ouve, três vozes longe dizendo a mesma palavra.', fx: [{ xp: 50 }] },
          falha: { txt: 'O dourado é tão bonito que esquenta por dentro, e esse calor não tem lenha nenhuma por trás. Um fogueiro puxa o grupo para perto do fogo de verdade sem dizer por quê.', fx: [{ trevas: 1, em: 'ator' }] } }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:ultimo_fogo/alto': {
      n: 'Os Telhados de Neve', chamada: 'Subir aos telhados enterrados na neve', estrato: 'alto', variante: 'telhado',
      txt: {
        desc: 'As casas são meio enterradas, e os telhados baixos, cobertos de neve, formam um segundo chão em volta do fogo. Os fogueiros sobem neles para tirar o excesso de neve e para olhar a estrada dos trenós. Lá de cima se vê o anel inteiro, a coluna de fumaça subindo reta, e, além da última casa, o Poste do Frio contra o branco.',
        clima: ['Neve até os joelhos em cima do telhado.', 'A fumaça sobe reta como um fio.', 'Um trenó aparece no horizonte, pequeno como um piolho.']
      },
      pontos: [
        { id: 'ufa_neve', t: 'Ajudar a tirar a neve dos telhados', uma: 1, fx: [{ rep: 'povo', v: 1 }, { xp: 25 }], txt: 'Pá, neve, pá. Os fogueiros trabalham sem falar, e o grupo também. No fim, a dona da casa traz leite de cabra esquentado com uma pedra do fogo. Não diz obrigado. Diz: "Neve mansa."' },
        { id: 'ufa_trenos', t: 'Vigiar a estrada dos trenós de lenha', teste: { per: 'percepcao', cd: 13 },
          ok: { txt: 'Três trenós voltando, um mais carregado que os outros. Atrás do último, longe, uma liteira carregada por quatro homens de chapéu de palha cônico, subindo para o norte, para os mosteiros. Dentro dela, sentado, alguém que não se mexe.', fx: [{ xp: 25 }] },
          falha: { txt: 'O branco cega. Só depois, quando os trenós chegam, dá para contar.' } }
      ],
      substitui: ['pontos'],
      musica: 'alto', luz: 'dia', perigo: 0
    },
    'lug:ultimo_fogo/interior': {
      n: 'A Brasa que Resta', chamada: 'Entrar na Brasa que Resta', estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'A estalagem de Último Fogo é uma sala baixa com uma lareira pequena, onde o estalajadeiro mede com uma régua cada tora antes de jogar, e anota. A sopa vem na medida de uma concha marcada; quem quer mais paga em lenha. Os fregueses sentam virados para a lareira e de costas uns para os outros, e ninguém acha isso estranho. Numa prateleira, uma panela de barro tampada que ninguém toca.',
        clima: ['A régua desce sobre uma tora.', 'Ninguém conversa enquanto come. Depois de comer, também não.', 'Uma velha dá sopa a quem acaba de chegar, e os outros olham.'],
        sentidos: { cheiro: 'Sopa de cabra e lã secando.', som: 'O estalo da tora medida e mais nada.', luz: 'A lareira pequena e os rostos laranja.' },
        gente: 'Lenhadores, um viajante do sul tirando as luvas, e o estalajadeiro, que pergunta se o grupo está armado antes de perguntar o nome.'
      },
      pontos: [
        { id: 'bqr_panela', t: 'Perguntar o que há na panela tampada', txt: 'O estalajadeiro não precisa abrir. "Pedras", diz. "Brancas. E uma preta." É assim que se tira a sorte quando a lenha não chega e não se sabe quem conta. Viajante armado não entra na conta. O desarmado tira a pedra. Ele diz isso olhando as armas do grupo, e parece aliviado.' },
        { id: 'bqr_velha', t: 'Aceitar a sopa da velha que dá sopa', fx: [{ cura: '1d8', em: 'todos' }], uma: 1, txt: 'Ela serve sem perguntar, a única na aldeia que faz isso, e os outros a olham como quem olha uma desperdiçadora. "Eu já fui de fora", diz, e não explica. A sopa é rala e quente, e ninguém nunca comeu nada melhor.' },
        { id: 'rumores', t: 'Ouvir o pouco que se diz', acao: 'rumores' },
        { id: 'dormir', t: 'Pagar em lenha um canto perto da lareira', acao: 'estalagem' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },
    'lug:ultimo_fogo/subsolo': {
      n: 'Os Túneis da Lenha', chamada: 'Descer aos túneis cavados debaixo da neve', estrato: 'subsolo', variante: 'gelo',
      txt: {
        desc: 'Debaixo da neve, os fogueiros cavaram túneis entre as casas e as pilhas de lenha, para andar no inverno grande sem sair para o vento. São baixos, de paredes de gelo azul, escorados com tábuas, e cheiram a pinho guardado. Cada pilha tem uma marca de família e uma régua pendurada. Mais para longe, onde o túnel passa por baixo do Poste, ninguém vai.',
        clima: ['Uma régua pendurada ao lado de cada pilha.', 'Gelo azul que estala com o calor de quem passa.', 'Um túnel que vai para o lado do Poste, sem tábua nenhuma.'],
        sentidos: { cheiro: 'Pinho guardado e terra congelada.', som: 'O fogo, abafado, lá em cima, como um coração.', luz: 'Azul do gelo, e a vela de quem passa.' }
      },
      pontos: [
        { id: 'tl_pilha', t: 'Contar uma pilha de lenha com a régua', teste: { per: 'investigacao', cd: 12 },
          ok: { txt: 'A pilha da família Fagulha tem meio palmo a menos do que a marca na régua. Alguém tirou, ou alguém marcou errado. Aqui embaixo, quem esconde lenha esconde vida, e quem acha lenha escondida tem de decidir se conta.', fx: [{ xp: 50 }, { flag: 'amb_jade_lenha' }] },
          falha: { txt: 'As toras são todas iguais, e a régua não faz sentido nas mãos de quem é de fora.' } },
        { id: 'tl_contar', t: 'Contar ao medidor-mor a lenha que falta', se: { flag: 'amb_jade_lenha' }, uma: 1, fx: [{ rep: 'povo', v: -1 }, { trevas: 1, em: 'ator' }], txt: 'Bersi Rachalenha ouve, anota, e agradece. Naquela noite, o Conselho se reúne nos sete bancos. Ninguém conta ao grupo o que decidiram. De manhã, uma família não está na roda do fogo, e as casas em volta não dizem nada.' },
        { id: 'tl_calar', t: 'Guardar segredo sobre a lenha que falta', se: { flag: 'amb_jade_lenha' }, uma: 1, fx: [{ trevas: -1, em: 'ator' }], txt: 'Não se diz nada. Na volta, uma mulher da família Fagulha cruza com o grupo no túnel, vê de onde ele veio, e baixa os olhos. Depois, sem levantar, deixa uma lasca de queijo defumado na mão de quem passou por ela.' },
        { id: 'tl_poste', t: 'Seguir o túnel que passa debaixo do Poste', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'O túnel acaba num lugar onde o gelo do teto é transparente, e lá em cima, contra o céu, a base do Poste, com as cordas descendo. Na parede do túnel, riscados com unha, nomes. Muitos. Alguém de baixo veio aqui, durante anos, escrever o nome de cada boca que foi para o frio, para não ficar sem nome.', fx: [{ xp: 100 }] },
          falha: { txt: 'O frio do túnel não é o frio do gelo. É outro, que entra pelos olhos. Quem foi volta depressa, com a sensação de que alguém amarrado lá em cima olhou para baixo.', fx: [{ dano: '1d6', t: 'frio', em: 'ator' }] } }
      ],
      substitui: ['pontos', 'encontros'],
      encontros: ENC.tunel,
      musica: 'subsolo', luz: 'penumbra', perigo: 1
    },
    'lug:ultimo_fogo/b:cima': {
      n: 'O Pátio dos de Cima', chamada: 'Andar até o pátio quadrado onde o escrivão de Cima se instala', variante: 'templos',
      txt: {
        desc: 'Na ponta norte do anel, longe do fogo comum, há um pátio quadrado com quatro casas viradas para dentro, de telhado de beiral curvo para cima, que os fogueiros chamam de casa dos de Cima e não usam. Na frente da porta, um muro solto obriga a entrar desviando, porque os mortos só andam em linha reta. No meio do pátio, um altar de tabuletas de nome; na cozinha, acima do fogão, uma imagem de papel de uma mulher gorda e risonha, com a boca untada de mel.',
        clima: ['Um muro na frente da porta, para os mortos baterem nele.', 'Tabuletas de nome com chá frio na frente.', 'A imagem de papel acima do fogão parece sorrir mais quando ninguém olha.'],
        sentidos: { cheiro: 'Incenso de pinheiro, tinta e mel.', som: 'O carimbo do escrivão, quando ele está, e o vento no beiral.', luz: 'Branco de neve no pátio, e o vermelho dos selos.' },
        gente: 'Uma vez por lua, Ji-Wen, escrivão de sétimo grau, com o quadro bordado no peito e o livro de capa vermelha. No resto do tempo, ninguém, a não ser quem vem acender incenso escondido.'
      },
      pontos: [
        { id: 'pc_muro', t: 'Entrar desviando do muro de espírito, como manda o costume', fx: [{ trevas: -1, em: 'ator' }], uma: 1, txt: 'Um passo para o lado, outro para a frente. Os mortos andam em linha reta e batem no muro; os vivos desviam. É por isso que as pontes de Jade têm nove voltas e os caminhos dos mosteiros fazem zigue-zague. Lá dentro, o pátio está varrido, como se alguém esperasse visita.' },
        { id: 'pc_mel', t: 'Untar de mel a boca da imagem acima do fogão', teste: { per: 'religiao', cd: 12 },
          ok: { txt: 'É Lu-Huo, a Senhora da Lareira, que mora no fogão de cada casa e vê tudo o que a família faz. No fim do ano subia ao céu para dar o relatório, e as famílias untavam a boca dela com mel para que só dissesse coisas doces. Desde o Céu Inclinado, dizem os de Cima, ela não sobe mais: ficou no fogo, ouvindo, e cobrando. O mel brilha na boca de papel. Por um instante, o fogão frio parece morno.', fx: [{ xp: 50 }, { cura: '1d6', em: 'ator' }] },
          falha: { txt: 'O mel escorre e mancha o papel. Na volta do escrivão, alguém vai ter de explicar isso num formulário em três cópias.' } },
        { id: 'pc_escrivao', t: 'Esperar o escrivão de Cima e perguntar o que ele anota', se: { nivel: 3 }, teste: { per: 'persuasao', cd: 15 },
          ok: { txt: 'Ji-Wen ajusta os óculos de cristal e explica, com paciência de quem ensina a um aprendiz: as famílias de Último Fogo são tributárias do Céu de Jade há novecentos invernos. Cada lua ele anota as lembranças quentes que cada família entrega ao fogo, que para os de Cima é o relatório da Senhora da Lareira caída. "Vocês também constam agora", diz, e carimba alguma coisa.', fx: [{ xp: 100 }, { flag: 'amb_jade_consta' }] },
          falha: { txt: 'O escrivão não responde a quem não consta. Escreve alguma coisa no livro de capa vermelha, olhando para o grupo, e fecha.' } }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'dia', perigo: 0
    },
    'lug:ultimo_fogo/b:cima/interior': {
      n: 'A Casa de Chá do Escrivão', chamada: 'Entrar na casa principal do pátio, onde o escrivão serve chá', estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'A casa ao norte do pátio, a principal, tem esteiras no chão, uma mesa baixa e um braseiro de carvão que o escrivão acende só quando está. Ele serve chá de agulha de pinheiro em xícaras sem asa, e o chá é a única coisa quente que os de Cima fazem com cerimônia. Nas paredes, rolos de papel com caracteres que terminam todos um traço antes do fim.',
        clima: ['Chá servido em três tempos, sem pressa.', 'Um caractere sem o último traço, pendurado na parede.', 'O braseiro aceso, e o escrivão de luvas assim mesmo.'],
        sentidos: { cheiro: 'Chá de pinheiro e carvão.', som: 'A água sendo servida de alto, como manda o ritual.', luz: 'O braseiro e a neve na janela de papel.' }
      },
      pontos: [
        { id: 'cce_cha', t: 'Beber o chá com a cerimônia de Cima', teste: { per: 'intuicao', cd: 12 },
          ok: { txt: 'A xícara se recebe com as duas mãos, se olha antes de beber, se bebe em três goles. Ji-Wen aprova sem sorrir, que é o jeito dos de Cima. "O ritual é a ponte entre os vivos e os mortos", recita, dos Ditos do Mestre Ho. "Quem a deixa apodrecer não pode reclamar dos fantasmas."', fx: [{ cura: '1d6', em: 'todos' }, { xp: 25 }] },
          falha: { txt: 'A xícara vai à boca com uma mão só, e o escrivão anota alguma coisa num papel à parte. Não diz o quê.' } },
        { id: 'cce_rolos', t: 'Ler os rolos da parede', se: { flag: 'amb_jade_tabu' }, txt: 'São os nomes dos postos do céu: o Regente de Ouro no alto, as noventa e nove repartições embaixo, os Dez Juízes, os Reis-Dragão. Todos os caracteres de nome sem o último traço. Um rolo, no canto, tem só um caractere, e falta nele mais do que um traço: falta a metade.' },
        { id: 'cce_pausa', t: 'Ficar perto do braseiro enquanto o escrivão escreve', descanso: 'curto' }
      ],
      substitui: ['pontos'],
      musica: 'interior', luz: 'penumbra', perigo: 0
    },
    'lug:ultimo_fogo/b:borda': {
      n: 'A Borda da Luz', chamada: 'Andar até onde a luz do fogo acaba', variante: 'execucao',
      txt: {
        desc: 'Depois da última casa, a luz da fogueira vai ficando mais fraca na neve até virar nada, e é nessa linha, exata, que fica o Poste do Frio. Ninguém mora na borda. Os fogueiros passam por ali de olhos baixos para buscar lenha, e as crianças não chegam perto, porque aqui é onde a conta das bocas termina.',
        clima: ['A sombra do Poste comprida na neve.', 'Cordas novas sobre cordas velhas.', 'Do lado de lá da luz, o branco não tem fim.'],
        sentidos: { cheiro: 'Neve limpa demais.', som: 'O fogo, de longe, e o vento.', luz: 'A última luz laranja e, depois, nada.' },
        gente: 'Ninguém. Às vezes uma figura sozinha, de costas para a aldeia, olhando o Poste, que volta para casa antes de amanhecer.'
      },
      pontos: [
        { id: 'bl_olhar', t: 'Ficar parado na linha onde a luz acaba', teste: { sv: 'sab', cd: 14 },
          ok: { txt: 'De um lado, o calor do anel, as portas viradas para o fogo, o cheiro de sopa. Do outro, o branco sem fim. Ficar na linha é sentir as duas coisas ao mesmo tempo, e entender a Lei da Lenha de dentro: não é crueldade, é conta. E a conta é a coisa mais cruel que existe.', fx: [{ xp: 100 }] },
          falha: { txt: 'O frio do lado de lá puxa. Um passo para fora da luz, e o calor some como se nunca tivesse existido. Voltar custa.', fx: [{ dano: '1d6', t: 'frio', em: 'ator' }] } },
        { id: 'bl_figura', t: 'Falar com a figura que olha o Poste', teste: { per: 'persuasao', cd: 13 },
          ok: { txt: 'É uma moça de Último Fogo, de capuz. Não diz o nome. Diz que vem aqui toda noite mais escura, desde o inverno em que o Poste recebeu alguém dela, e que não leva casaco porque é proibido. "Mas eu fico", diz. "A Lei não diz nada sobre ficar."', fx: [{ xp: 50 }] },
          falha: { txt: 'A figura vira de costas e volta para a luz sem pressa. Na borda, não se conversa.' } }
      ],
      substitui: ['pontos'],
      musica: 'luto', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       ABRIGO DO PASSO
       ================================================================== */
    'lug:m2_abrigo_passo': {
      txt: {
        desc: 'Uma cabana de pedra seca no passo entre Durnhal e o Ermo, sem janela, com uma porta de tábua grossa e uma lei mais velha que os impérios: quem usa a lenha do abrigo deixa lenha para o próximo. Nas paredes de dentro, os nomes dos que cumpriram, riscados a faca. Na porta, por fora, os de quem não cumpriu, e os do viajante seguinte, que chegou e não achou nada.',
        clima: ['Vento no passo, sem parar.', 'Uma fumaça fina saindo do buraco do teto, ou nenhuma.', 'Nomes riscados com raiva na porta.'],
        sentidos: { cheiro: 'Pedra fria e cinza velha.', som: 'O vento empurrando a porta.', luz: 'Branco do passo, cinza dentro.' },
        gente: 'Viajantes que sobem e descem entre o Ferro e o gelo, e ninguém mais.'
      },
      pontos: [
        { id: 'ap_lenha', t: 'Cortar lenha no pinhal da encosta para o próximo', uma: 1, teste: { per: 'atletismo', cd: 13 },
          ok: { txt: 'Três feixes de pinho preto, secos o bastante, encostados na parede de dentro. Depois, o ritual: riscar o nome na parede de dentro, ao lado dos outros, com a faca. Quem riscou entende por que as pessoas fazem isso: é a única assinatura que vale no Ermo.', fx: [{ rep: 'povo', v: 1 }, { trevas: -1, em: 'ator' }, { xp: 50 }] },
          falha: { txt: 'O pinhal é longe e o frio é perto. Volta-se com um feixe só, verde demais para queimar.' } },
        { id: 'ap_altar', t: 'Ler a dedicatória do altar velho ao lado da porta', teste: { per: 'historia', cd: 14 },
          ok: { txt: 'Um altar de pedra do tamanho de uma caixa, como os dos Velhos da Terra das aldeias de Cima, mas a dedicatória está na língua de Ferro, antiga, e termina com "seja deus, seja deusa". Alguém bateu um bastão três vezes no chão, na frente dele, há pouco: as marcas estão frescas na neve.', fx: [{ xp: 100 }] },
          falha: { txt: 'Letras gastas de vento. Um altar pequeno que ninguém sabe a quem é.' } },
        { id: 'ap_explorar', t: 'Seguir pelo passo', acao: 'explorar' }
      ],
      substitui: ['pontos'],
      encontros: ENC.neve,
      musica: 'explorar', luz: 'dia', perigo: 1
    },
    'lug:m2_abrigo_passo/ceu': {
      n: 'O Céu do Passo', chamada: 'Olhar o céu entre as duas montanhas do passo', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'No passo, o céu é uma faixa estreita entre duas montanhas, e muda de dono no meio: ao sul, o céu de Ferro, que os juramentados dizem ser uma abóbada rebitada de estrelas; ao norte, o céu de Jade, verde de aurora. Quem fica parado no meio do passo, à noite, vê as duas coisas ao mesmo tempo, e não sabe a qual pertence.',
        clima: ['Estrelas firmes ao sul, aurora ao norte.', 'O vento muda de lado no meio do passo.', 'Uma estrela cai bem na linha do meio.']
      },
      pontos: [
        { id: 'apc_meio', t: 'Ficar na linha do meio do passo, à noite', teste: { sv: 'sab', cd: 13 },
          ok: { txt: 'Ao sul, pontos de luz em fileira, retos como rebites. Ao norte, faixas de verde que se mexem como cortina. Entre os dois, nada: uma linha escura, limpa, onde nenhum céu manda. Por um instante, quem está ali não deve nada a ninguém.', fx: [{ xp: 50 }] },
          falha: { txt: 'O frio do passo não deixa ficar parado o tempo que seria preciso.', fx: [{ dano: '1d4', t: 'frio', em: 'ator' }] } },
        { id: 'apc_vento', t: 'Ler o vento para saber o tempo de amanhã', teste: { per: 'sobrevivencia', cd: 12 },
          ok: { txt: 'Vento do norte firme, sem rajada: amanhã o passo está aberto. Com rajada, ninguém sobe. Quem sabe ler isso chega ao outro lado.', fx: [{ xp: 25 }] },
          falha: { txt: 'O vento diz tudo e nada. Amanhã se descobre.' } }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_abrigo_passo/interior': {
      n: 'Dentro do Abrigo', chamada: 'Entrar na cabana de pedra', estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'Lá dentro, uma sala só, de pedra seca, com um buraco no teto para a fumaça e um banco encostado na parede. As paredes estão cobertas de nomes riscados a faca, centenas, alguns tão antigos que viraram só sulcos. O chão tem a marca preta de mil fogueiras pequenas, sempre no mesmo lugar.',
        clima: ['Nomes riscados até onde a mão alcança.', 'A cinza da última fogueira ainda morna, ou não.', 'O vento empurra a porta por fora.'],
        sentidos: { cheiro: 'Cinza e pedra.', som: 'O vento lá fora, e o próprio fôlego.', luz: 'Cinza, e o fogo que se acender.' }
      },
      pontos: [
        { id: 'api_nomes', t: 'Ler os nomes mais antigos das paredes', teste: { per: 'investigacao', cd: 13 },
          ok: { txt: 'Nomes de Ferro, nomes de fogueiros, e, embaixo de todos, quase apagados, caracteres de Cima sem o último traço, de quando os de Jade ainda desciam até aqui. Um deles é de um carregador: tem uma liteira desenhada ao lado, e a liteira está vazia.', fx: [{ xp: 50 }] },
          falha: { txt: 'Riscos sobre riscos. As paredes guardam mais gente do que dá para ler numa noite.' } },
        { id: 'api_descanso', t: 'Acender o fogo com a lenha do abrigo e dormir', descanso: 'longo' },
        { id: 'api_riscar', t: 'Riscar o próprio nome na parede de dentro', fx: [{ trevas: -1, em: 'ator' }], uma: 1, txt: 'A faca encontra um lugar vago, entre um nome de Ferro e um de fogueiro. O nome fica ali, pequeno e torto. Daqui a cem anos, alguém vai ler e não vai saber quem foi, e vai saber que cumpriu.' }
      ],
      substitui: ['pontos'],
      musica: 'descanso', luz: 'penumbra', perigo: 0
    },

    /* ==================================================================
       CABANA DOS LOBEIROS
       ================================================================== */
    'lug:m2_lobeiros': {
      txt: {
        desc: 'Um salão comprido de troncos inteiros, forrado de peles de lobo do chão ao teto, onde vivem os caçadores que mantêm os lobos longe da estrada do Monte Juramento. Algumas peles são grandes demais para lobo. Os lobos do Ermo não são mais só lobos, e os lobeiros também não são mais exatamente homens.',
        clima: ['Um caçador de olhos amarelos dorme ao sol, de dia.', 'Peles estendidas em varais, com olhos de gente.', 'Um uivo de dentro do salão, e ninguém se assusta.'],
        sentidos: { cheiro: 'Gordura, fumaça e bicho molhado.', som: 'Ronco de dia, uivo de noite.', luz: 'O fogo baixo do salão, e olhos que brilham.' },
        gente: 'Lobeiros de dentes longos que comem cru, uma Mãe-Lobeira que dá prato antes de perguntar, e um chefe de matilha que quase nunca está.'
      },
      historia: {
        fundacao: 'Conta-se que o primeiro lobeiro foi largado na neve pela Lei da Lenha, ainda muito pequeno, e que a Loba Velha o achou, o aqueceu e o criou. Quando ele cresceu, voltou a Último Fogo e não fez mal a ninguém: só olhou, um por um, os que tinham feito a conta. Desde então, dizem os lobeiros, a Lei nunca mais pôs na conta alguém daquele tamanho.',
        ferida: 'O Império de Ferro paga por pele de lobo entregue, e os lobeiros caçam para pagar o sal, o ferro e o silêncio de Ferro. Os lobos que caçam têm olhos de gente, e os lobeiros não comentam isso. Alguns lobeiros, um dia, saem para a caçada e voltam correndo com os irmãos, e não voltam mais para o salão.',
        agora: 'A Mãe-Lobeira governa o salão; o chefe da matilha governa a caçada, e caça sozinho nas noites de nevasca. Quem nasce com pelo nas costas é chamado de irmão, e um dia escolhe: o salão ou a neve.',
        segredo: 'Debaixo do salão há uma toca onde dormem os irmãos que ainda não escolheram, e a Mãe-Lobeira desce toda noite para contar a eles uma história em língua de gente, para que não esqueçam como se fala.',
        quem: [
          { n: 'Brynja Pele-de-Lobo', papel: 'Mãe-Lobeira, que governa o salão', quer: 'que nenhum dos dela vire caça de outro lobeiro', teme: 'o dia em que ela mesma tiver de escolher' },
          { n: 'Gunnulf Lã-Grossa', papel: 'chefe da matilha, de olhos amarelos', quer: 'que Ferro continue pagando e continue sem perguntar', teme: 'esquecer o próprio nome numa noite de nevasca' },
          { n: 'Sölvi', papel: 'rapaz de dezessete anos com pelo cinzento nas costas', quer: 'saber o que se sente correndo na neve com os irmãos', teme: 'gostar' }
        ]
      },
      pontos: [
        { id: 'lb_prato', t: 'Aceitar o prato antes de qualquer pergunta', fx: [{ cura: '1d8', em: 'todos' }], uma: 1, txt: 'Carne quase crua e gordura, num prato de pau. No Ermo, pergunta se faz depois que a pessoa comeu, e Brynja espera o grupo terminar para perguntar de onde veio. Só uma pergunta. A resposta não importa muito: o prato já foi dado.' },
        { id: 'lb_peles', t: 'Examinar as peles grandes demais', teste: { per: 'natureza', cd: 14 },
          ok: { txt: 'Pele de lobo, mas o pelo das patas da frente é curto, e as unhas são achatadas, como de mão. Numa delas, presa no pelo do pescoço, uma conta de osso furada, de colar. Ninguém no salão diz de quem era.', fx: [{ xp: 50 }] },
          falha: { txt: 'Peles, muitas, e o cheiro não deixa pensar.' } },
        { id: 'lb_cacada', t: 'Sair numa caçada com os lobeiros', luta: { inim: [['lobo_atroz', 3], ['lobo_inverno', 1]] } },
        { id: 'lb_quadro', t: 'Ver as encomendas de pele de Ferro pregadas na porta', acao: 'quadro' }
      ],
      substitui: ['pontos'],
      encontros: ENC.lobos,
      musica: 'cidade', luz: 'dia', perigo: 1
    },
    'lug:m2_lobeiros/ceu': {
      n: 'O Céu da Caçada', chamada: 'Olhar o céu das noites de caça', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'Os lobeiros caçam pela lua, e o céu do pinhal é deles: sabem que lua traz o lobo do inverno e que lua traz o outro. Nas noites de nevasca não há céu nenhum, e é nessas que o chefe da matilha sai sozinho. Nas noites limpas, a aurora verde passa por cima do pinhal preto como uma loba enorme, devagar.',
        clima: ['A aurora corre por cima do pinhal.', 'Um uivo sobe e outro responde, longe.', 'A lua com um halo largo: noite de caça.']
      },
      pontos: [
        { id: 'lbc_lua', t: 'Aprender a ler a lua de caça', teste: { per: 'sobrevivencia', cd: 13 },
          ok: { txt: 'Halo largo é lobo do inverno; halo nenhum é lobo comum; lua vermelha é noite de ficar no salão, porque é a noite dos irmãos. Um lobeiro velho ensina, de dente à mostra, e depois diz que é tudo mentira, e ri, e não é.', fx: [{ xp: 50 }] },
          falha: { txt: 'A lua é a lua. O lobeiro dá de ombros: "Então fica no salão sempre."' } },
        { id: 'lbc_uivo', t: 'Uivar de volta para o pinhal', teste: { per: 'atuacao', cd: 14 },
          ok: { txt: 'O uivo sai, desajeitado, e o pinhal responde: um, depois três, depois um que não é de lobo e ri. Os lobeiros do salão saem para a porta e olham o grupo de um jeito novo. Não é respeito. É reconhecimento.', fx: [{ xp: 50 }] },
          falha: { txt: 'O uivo sai como tosse. No pinhal, silêncio. No salão, risada de verdade, a primeira da noite.' } }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_lobeiros/interior': {
      n: 'O Salão de Peles', chamada: 'Entrar no salão forrado de peles', estrato: 'interior', variante: 'taverna',
      txt: {
        desc: 'Lá dentro, pele no chão, nas paredes, nas camas e no teto, e o fogo baixo no meio. Os caçadores comem em volta, calados, de mãos sujas. Dorme-se de dia, encostados, e de noite o salão fica quase vazio. Num canto, presa a um poste, uma corrente frouxa que não segura nada há muito tempo, e ninguém tira.',
        clima: ['Um caçador rói um osso como quem pensa.', 'Uma corrente frouxa presa a um poste.', 'Olhos amarelos refletindo o fogo.'],
        sentidos: { cheiro: 'Gordura, pele curtida e fumaça.', som: 'Respiração pesada de muita gente dormindo.', luz: 'Brasa baixa.' }
      },
      pontos: [
        { id: 'lbi_corrente', t: 'Perguntar pela corrente frouxa no canto', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: 'Brynja demora. "Era para os que estavam virando", diz. "Para segurar até passar." Tira os olhos da corrente. "Não passa. Agora a gente deixa ir." Ela fala como quem já deixou ir alguém, e não diz quem.', fx: [{ xp: 50 }] },
          falha: { txt: 'Ninguém responde. Um caçador de olhos amarelos se levanta e vai dormir mais longe.' } },
        { id: 'lbi_dormir', t: 'Dormir encostado nos lobeiros, como se dorme no Ermo', acao: 'estalagem' },
        { id: 'rumores', t: 'Ouvir o que os caçadores contam da estrada', acao: 'rumores' }
      ],
      substitui: ['pontos'],
      musica: 'taverna', luz: 'penumbra', perigo: 0
    },
    'lug:m2_lobeiros/subsolo': {
      n: 'A Toca dos Irmãos', chamada: 'Descer à toca debaixo do salão', estrato: 'subsolo', variante: 'gruta',
      acesso: {
        teste: { per: 'persuasao', cd: 15 }, revela: 'amb_jade_toca',
        fechado: 'Brynja Pele-de-Lobo fica na frente do alçapão, sem dizer nada, com a mão no cabo da faca. A toca é dos irmãos, e quem desce sem a licença dela desce como caça.'
      },
      txt: {
        desc: 'Debaixo do salão, uma toca cavada na terra congelada, forrada de palha e de pele, quente de corpo. Aqui dormem os irmãos que ainda não escolheram: moços e moças com pelo nas costas, alguns já de focinho, que acordam quando a luz entra e olham de olhos amarelos. Ninguém ataca. Esperam a história da noite.',
        clima: ['Olhos amarelos se abrindo na palha.', 'Um rosnado que vira bocejo.', 'Uma voz de moça perguntando, devagar, como quem esqueceu a palavra.'],
        sentidos: { cheiro: 'Palha, pelo e leite.', som: 'Respiração, e um rosnado baixo e manso.', luz: 'Nenhuma, a não ser a do alçapão.' }
      },
      pontos: [
        { id: 'tt_historia', t: 'Contar uma história em língua de gente', teste: { per: 'atuacao', cd: 13 },
          ok: { txt: 'Uma história qualquer, de estrada. Os irmãos se ajeitam na palha e escutam, e quando a história tem um nome, repetem o nome baixinho, devagar, como quem guarda. No fim, uma moça de focinho meio feito diz uma palavra inteira, "obrigada", e se espanta com ela.', fx: [{ trevas: -1, em: 'ator' }, { xp: 100 }] },
          falha: { txt: 'A história se perde no meio. Os irmãos se cansam e voltam a dormir, e um deles rosna, sem raiva, como quem diz "amanhã".' } },
        { id: 'tt_solvi', t: 'Conversar com Sölvi, que ainda fala bem', txt: 'Sölvi tem dezessete anos e pelo cinzento nas costas. Fala bem ainda, e fala muito, como quem tem pressa. Diz que à noite sonha que corre e que acorda com os pés sujos de neve. Pergunta se o grupo acha que ele deveria ir. Não espera resposta. Ninguém daqui espera.' }
      ],
      substitui: ['pontos'],
      musica: 'subsolo', luz: 'trevas', perigo: 0
    },

    /* ==================================================================
       LAR COMPRIDO
       ================================================================== */
    'lug:m2_lar_comprido': {
      txt: {
        desc: 'Uma aldeia que é uma casa só: um salão de troncos de cem passos onde a aldeia inteira dorme junta, em volta de um fogo único, longo como uma vala, para não gastar lenha. Os velhos e os pequenos dormem no meio, perto das brasas. Quem quebrou a lei da aldeia dorme na ponta, junto à porta, onde o gelo entra pelas frestas.',
        clima: ['Fumaça saindo de doze buracos no telhado comprido.', 'Um machado batendo longe, na baía dos navios.', 'Alguém sai da ponta da casa para urinar e volta correndo.'],
        sentidos: { cheiro: 'Lenha, gente e sopa.', som: 'Respiração de uma aldeia inteira, à noite.', luz: 'O fogo longo, e o branco lá fora.' },
        gente: 'Sete famílias em sete bancos, uma anciã com a régua da lenha no colo, lenhadores que trazem tábua de navio, e quem dorme na ponta.'
      },
      historia: {
        fundacao: 'Num inverno de lenha curta, sete casas decidiram queimar seis e morar todas na sétima. O inverno passou, a lenha voltou, e as sete famílias não quiseram mais se separar. Foram aumentando a casa a cada geração, até os cem passos.',
        ferida: 'A pilha deste inverno não chega ao degelo, e os lenhadores começaram a cortar a madeira dos navios presos na baía. O sino de um dos navios toca a cada machadada, e nos conveses a tripulação congelada começou a mexer.',
        agora: 'O Conselho se reúne em volta do fogo, a anciã lê o couro da Lei, e quem esconde lenha é julgado ali mesmo, diante da aldeia inteira acordada. Na primavera, às vezes, a ponta da casa está vazia.',
        segredo: 'Os pequenos do meio, que dormem perto das brasas, aprenderam um jogo: na hora em que todos dormem, passam de mão em mão, pelo chão, uma brasa pequena enrolada em pano, até a ponta da casa, para quem está ali não passar tanto frio. Os adultos sabem. Ninguém nunca viu.',
        quem: [
          { n: 'Ingunn Lareira', papel: 'anciã do Conselho, com a régua da lenha no colo', quer: 'que a aldeia chegue inteira ao degelo', teme: 'ter de ler o próprio nome na conta' },
          { n: 'Freydis Sebo', papel: 'velha acusada de esconder meio palmo de lenha', quer: 'que alguém pergunte por que ela escondeu', teme: 'dormir na ponta' },
          { n: 'Orm Rachalenha', papel: 'chefe dos lenhadores que cortam os navios', quer: 'lenha para o inverno inteiro, de qualquer jeito', teme: 'o sino do navio do meio' }
        ]
      },
      pontos: [
        { id: 'lc_conselho', t: 'Sentar ao lado do Conselho em volta do fogo', teste: { per: 'intuicao', cd: 13 },
          ok: { txt: 'A anciã lê, a régua mede, os bancos ouvem. Nada é decidido em voz baixa: tudo é dito diante de todos, e é isso que torna tão difícil. Quando a conta não fecha, os olhos não vão para ninguém. Vão para o fogo, que é mais fácil.', fx: [{ xp: 50 }] },
          falha: { txt: 'O Conselho fala de lenha e de dias, e de mais nada, enquanto o grupo está perto.' } },
        { id: 'lc_lenha', t: 'Pagar em moeda a lenha que falta à aldeia', fx: [{ ouro: -25 }, { rep: 'povo', v: 2 }, { trevas: -1, em: 'ator' }], uma: 1, txt: 'Ingunn Lareira olha as moedas muito tempo antes de aceitar. Moeda não queima. Mas compra lenha de quem tem, no sul, e trenó para trazer. Ela anota no couro, ao lado do nome da aldeia, um risco e uma palavra que o grupo não lê. Naquela noite ninguém dorme na ponta.' },
        { id: 'lc_ponta', t: 'Dormir na ponta, junto à porta, por escolha', descanso: 'longo' }
      ],
      substitui: ['pontos'],
      musica: 'cidade', luz: 'dia', perigo: 0
    },
    'lug:m2_lar_comprido/ceu': {
      n: 'O Céu dos Doze Buracos', chamada: 'Olhar o céu pelos buracos de fumaça do telhado', estrato: 'ceu', variante: 'aereo',
      txt: {
        desc: 'De dentro da casa comprida, o céu se vê por doze buracos de fumaça, um por fogo do antigo vilarejo. Os pequenos do meio contam estrelas por eles antes de dormir, cada um no seu buraco, e brigam por quem fica com o buraco da aurora.',
        clima: ['Um quadrado de estrelas em cada buraco do telhado.', 'A aurora passa de um buraco para o outro.', 'A fumaça sobe e apaga uma estrela, e devolve.']
      },
      pontos: [
        { id: 'lcc_contar', t: 'Contar estrelas pelo buraco da aurora', fx: [{ cura: '1d4', em: 'ator' }], txt: 'Doze, depois quarenta, depois a aurora passa e não se conta mais nada. Do banco do meio, uma voz pequena reclama que o buraco era dele. Do banco dos velhos, uma voz grande manda todo mundo dormir. O céu fica.' },
        { id: 'lcc_tempo', t: 'Ler pela fumaça o tempo de amanhã', teste: { per: 'natureza', cd: 12 },
          ok: { txt: 'A fumaça sobe reta: frio firme, sem neve. Bom dia para cortar lenha, e mau dia para quem dorme na ponta.', fx: [{ xp: 25 }] },
          falha: { txt: 'A fumaça vai para todos os lados ao mesmo tempo, como a aldeia quando discute.' } }
      ],
      substitui: ['pontos'],
      musica: 'ceu', luz: 'trevas', perigo: 0
    },
    'lug:m2_lar_comprido/interior': {
      n: 'O Salão de Cem Passos', chamada: 'Entrar na casa comprida', estrato: 'interior', variante: 'salao',
      txt: {
        desc: 'Cem passos de troncos, sete bancos de família, um fogo longo como uma vala no meio e, nas duas pontas, a porta e o frio. A aldeia inteira mora aqui: dorme, come, briga, faz filho e decide. Quem é de fora dorme na ponta, junto à porta, e entende rápido por que ninguém quer quebrar a lei.',
        clima: ['Sete bancos, sete famílias, um fogo.', 'O couro da Lei aberto nos joelhos da anciã.', 'O gelo entrando pela fresta da porta, na ponta.'],
        sentidos: { cheiro: 'Gente, sopa e fumaça.', som: 'Conversa baixa, choro de bebê e o fogo comprido.', luz: 'Laranja no meio, azul nas pontas.' }
      },
      pontos: [
        { id: 'lci_freydis', t: 'Perguntar a Freydis por que escondeu a lenha', teste: { per: 'persuasao', cd: 13 },
          ok: { txt: 'A velha Freydis demora, e depois mostra: debaixo do banco, enrolado no meio palmo de lenha, um embrulho de pano com cinzas. "Do meu homem", diz. "Ele pediu para ser queimado num fogo só dele. Não num fogo de todos." Ela ia acender o meio palmo na primavera, longe da casa, e espalhar as cinzas com ele. Ninguém do Conselho perguntou.', fx: [{ xp: 100 }, { flag: 'amb_jade_freydis' }] },
          falha: { txt: 'Freydis aperta os lábios e olha para o fogo. No Ermo, o que se esconde se esconde até o fim.' } },
        { id: 'lci_falar', t: 'Falar por Freydis diante do Conselho', se: { flag: 'amb_jade_freydis' }, uma: 1, teste: { per: 'persuasao', cd: 14 },
          ok: { txt: 'O Conselho ouve a história do embrulho de cinzas. A anciã mede com a régua o meio palmo, devagar, e anota no couro: "lenha de morto, não de vivo". Freydis volta para o banco dela, no meio. Na primavera, ela vai acender o meio palmo longe da casa.', fx: [{ rep: 'povo', v: 1 }, { trevas: -1, em: 'ator' }, { xp: 100 }] },
          falha: { txt: 'A anciã ouve e não muda nada. "A Lei não pergunta por quê", diz. "É por isso que ela funciona." Freydis vai para a ponta da casa, e não reclama.' } },
        { id: 'dormir', t: 'Pedir um lugar para dormir, onde a aldeia mandar', acao: 'estalagem' }
      ],
      substitui: ['pontos'],
      musica: 'interior', luz: 'penumbra', perigo: 0
    },
    'lug:m2_lar_comprido/subsolo': {
      n: 'A Cova de Neve', chamada: 'Descer à cova de neve debaixo da ponta da casa', estrato: 'subsolo', variante: 'gelo',
      txt: {
        desc: 'Debaixo da ponta da casa, junto à porta, há uma cova cavada na neve dura, onde se guarda a carne congelada e onde, nos invernos de lenha muito curta, quem dorme na ponta desce para se esconder do vento. As paredes de gelo têm marcas de mãos, e num canto, encostado, um cobertor velho que alguém sempre deixa ali, de propósito.',
        clima: ['Carne de cabra pendurada, dura como pedra.', 'Um cobertor velho dobrado num canto.', 'Marcas de mãos no gelo, à altura do rosto.'],
        sentidos: { cheiro: 'Carne fria e neve.', som: 'O fogo da casa, abafado, lá em cima.', luz: 'Nenhuma.' }
      },
      pontos: [
        { id: 'cn_cobertor', t: 'Deixar algo quente junto ao cobertor do canto', fx: [{ trevas: -1, em: 'ator' }], uma: 1, txt: 'Uma luva, um gorro, uma ração. Quem deixa não vai saber quem achou. Na casa comprida, ninguém nunca perguntou quem deixa o cobertor. Todo mundo já precisou dele uma vez.' },
        { id: 'cn_maos', t: 'Encostar a mão nas marcas do gelo', teste: { sv: 'sab', cd: 12 },
          ok: { txt: 'Mãos de gente grande e de gente pequena, algumas uma em cima da outra, como quem se apoiava para não cair. O frio das marcas é diferente do resto do gelo: mais manso. Como se alguém tivesse esquentado aquela parede com as mãos, inverno após inverno.', fx: [{ xp: 25 }] },
          falha: { txt: 'O gelo queima a palma. Tirar a mão custa um pedaço de pele.', fx: [{ dano: '1d4', t: 'frio', em: 'ator' }] } }
      ],
      substitui: ['pontos'],
      musica: 'subsolo', luz: 'trevas', perigo: 0
    }
  });
})();
