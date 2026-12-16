/* Crônicas de Vaelmor — os Mártires da Alva (prefixo mr_). Parte 2: Anselmo Tenaz (Ferro) e Jamila das Mangas
   (Memória). O comum (itens, dons, monstros, missões, mrFora) está em martires.js. */
'use strict';
C.arquivo('martires');

/* =====================================================================
   ANSELMO TENAZ (Ferro): a forca de noite, a oficina sem pregos, a sexta de Forca Alta, a Sexta das Feras
   ===================================================================== */
const MR_ANS_VIVO = [{ semFlag: 'mr_anselmo_morto' }, { semFlag: 'mr_anselmo_salvo' }, { semFlag: 'mr_anselmo_preso' }];
const MR_ANS_LACO = [{ flag: 'mr_anselmo_conhecido' }, { semFlag: 'mr_anselmo_sinal' }].concat(MR_ANS_VIVO);
const MR_ANS_MORRE = [{ flag: 'mr_anselmo_morto' }, { flag: 'mr_anselmo_testemunha' }, { soma: 'mr_mortos', v: 1 }, { soma: 'mr_testemunhos', v: 1 }, { missao: 'mr_anselmo', etapa: 4 }];

/* --- conhecer: o homem que desce os enforcados de noite --- */
C.acao('encruzilhada', { t: 'Esperar a noite e ver quem sobe na forca com uma escada', cena: 'mr_anselmo_noite', se: [{ flag: 'prologo_fim' }, { nivel: 2 }, { semFlag: 'mr_anselmo_noite' }, { semFlag: 'mr_anselmo_sinal' }].concat(MR_ANS_VIVO), uma: true, ico: 'olho' });
C.cena('mr_anselmo_noite', {
  t: 'O Homem da Escada',
  nos: {
    ini: {
      txt: [
        'Na Encruzilhada da Forca, à noite, os enforcados do dia balançam devagar nos quatro braços, um império em cada um, com a placa do crime pendurada no peito. A névoa sobe até os joelhos deles.',
        'Pela estrada do norte vem um homem enorme, de passo lento, com uma escada de mão no ombro e uma pá. Encosta a escada no braço de Ferro, sobe sem pressa, corta a corda de um enforcado e desce com ele nos braços, como quem carrega um bêbado para casa. No chão, tira a placa do pescoço do morto, lê, vira do avesso e, com um toco de carvão, escreve atrás um nome.'
      ],
      extra: [{ se: { flag: 'mr_madrugada' }, txt: 'É o homem do caixão pequeno da madrugada da Turfeira. Ele também os reconhece e acena com a cabeça, sem parar o que está fazendo.' }],
      fx: [{ flag: 'mr_anselmo_noite' }],
      op: [
        { t: 'Segurar a escada para ele', fx: [{ soma: 'mr_anselmo_laco', v: 1 }], ir: 'escada' },
        { t: 'Vigiar a estrada, que pode vir patrulha', teste: { per: 'percepcao', cd: 12 }, ok: 'vigia', falha: 'vigia_mal' },
        { t: 'Perguntar o que ele escreve atrás da placa', ir: 'placa' }
      ]
    },
    escada: {
      txt: 'Ele aceita a ajuda sem agradecer, que em Durnhal agradecer é coisa de quem deve. Desce mais dois. No terceiro, para no alto da escada, olha a cara do morto e diz, baixo: — Este eu conheci. Não fui eu que subi com ele. Já tinha largado. — E desce mais devagar ainda.',
      op: [
        { t: 'Perguntar o que ele largou', ir: 'placa' },
        { t: 'Ajudar a cavar, calado', ir: 'placa' }
      ]
    },
    vigia: {
      txt: 'Lá pela segunda hora, lanternas na estrada do sul: uma patrulha de Ferro. Vocês assobiam, e o homem enorme deita no chão com os mortos, tão quieto que parece um deles. A patrulha passa, conta os enforcados nos braços, não percebe que faltam três e segue. O homem enorme levanta, sacode a terra e diz: — Artigo 2.210: a patrulha conta os braços, não os corpos. Obrigado.',
      op: [
        { t: 'Perguntar o que ele escreve atrás da placa', ir: 'placa' },
        { t: 'Rir do artigo', ir: 'placa' }
      ]
    },
    vigia_mal: {
      txt: 'Vocês não veem a patrulha até as lanternas estarem em cima. O homem enorme se põe na frente de vocês, de pá na mão, e diz ao sargento, com toda a calma: — Estou tirando os mortos para enterrar. Não posso dizer que não. — O sargento o conhece. Todos conhecem. Manda que ele pague a multa da corda e vai embora resmungando.',
      fx: [{ ouro: -2 }],
      op: [
        { t: 'Perguntar por que ele não mentiu', ir: 'placa' },
        { t: 'Ajudar a pagar a multa', fx: [{ soma: 'mr_anselmo_laco', v: 1 }], ir: 'placa' }
      ]
    },
    placa: {
      txt: [
        '— O nome dele — diz o homem, mostrando a placa virada. Na frente está o crime: PERJÚRIO. Atrás, em carvão, um nome de gente: Bruno Sarça. — A placa diz o que ele fez. O nome diz quem era. Em Durnhal só se enterra a placa. Eu enterro o nome.',
        'Ele cava raso no chão da Encruzilhada, deita os três de costas, de mãos cruzadas, sem prego, e põe as placas viradas, com o nome para cima. Depois se apresenta, porque não sabe mentir nem por omissão: — Anselmo Tenaz. Da Vila Carrasca. Doze gerações de carrascos. Eu fui o décimo segundo. Larguei. Agora faço berço e caixão sem prego. — Uma pausa comprida. — Já vi muita gente subir sem pressa. É a única coisa que se faz sem pressa em Durnhal.'
      ],
      fx: [{ flag: 'mr_anselmo_conhecido' }, { descobre: 'm2_vila_carrasca' }, { xp: 40 }, { log: 'Anselmo Tenaz, carrasco aposentado da Vila Carrasca, desce os enforcados da Encruzilhada à noite e os enterra com o nome verdadeiro.' }],
      op: [
        { t: 'Prometer visitar a oficina dele, na Vila Carrasca', fim: true },
        { t: 'Perguntar por que ele largou o capuz', ir: 'capuz' },
        { t: 'Despedir-se e seguir na névoa', fim: true }
      ]
    },
    capuz: {
      txt: '— Porque um dia eu subi com um rapaz de dezenove anos que tinha roubado um pão, e o nó ficou perfeito, e o juiz me elogiou. — Anselmo enxuga a pá na grama. — Naquela noite eu não dormi. Na outra também não. Na terceira, alguém me deu um pedaço de pão de centeio numa capela de junco e eu dormi. Queimei o capuz no dia seguinte.',
      op: [
        { t: 'Ficar calado', fim: true },
        { t: 'Dizer que não foi culpa dele', ir: 'culpa' }
      ]
    },
    culpa: {
      txt: '— Foi — diz Anselmo, sem raiva nenhuma. — O artigo mandava, e eu cumpri. As duas coisas são verdade. Eu não minto, nem para mim. — E vai embora pela estrada do norte, com a escada no ombro.',
      op: [
        { t: 'Ir atrás dele', fim: true },
        { t: 'Deixá-lo ir', fim: true }
      ]
    }
  }
});

/* --- o laço: a oficina sem pregos e a fiança de sangue --- */
C.acao('m2_vila_carrasca', { t: 'Bater na oficina do carpinteiro enorme', cena: 'mr_anselmo_oficina', se: MR_ANS_LACO.concat([{ semFlag: 'mr_anselmo_oficina' }]), ico: 'fala' });
C.cena('mr_anselmo_oficina', {
  t: 'Berços e Caixões sem Pregos',
  trilha: 'conversa',
  nos: {
    ini: {
      txt: [
        'Na Vila Carrasca, onde cada casa tem um capuz pendurado na porta como outras vilas têm ferradura, a oficina de Anselmo é a única sem capuz. Dentro, cheira a pinho e cera. Encostados nas paredes há berços e caixões, um ao lado do outro, do mesmo tamanho às vezes, todos encaixados como mão em luva, sem um prego.',
        '— Berço e caixão são o mesmo ofício — diz Anselmo, alisando uma tábua com a palma. — Os dois guardam alguém que não pode se defender. Artigo nenhum diz isso. Eu acho que devia dizer.',
        'Ele serve cerveja escura em canecas de madeira, sem perguntar se vocês querem, e senta num caixão que ainda não tem dono.'
      ],
      fx: [{ flag: 'mr_anselmo_oficina' }, { flag: 'mr_anselmo_vinculo' }, { soma: 'mr_anselmo_laco', v: 1 }, { missao: 'mr_anselmo', etapa: 0 }],
      op: [
        { t: 'Perguntar pela marca do Juramento no peito dele', ir: 'marca' },
        { t: 'Ajudar a encaixar as tábuas de um berço', teste: { atr: 'des', cd: 12 }, ok: 'berco', falha: 'berco_torto' },
        { t: 'Perguntar se ele não tem medo de ser visto com eles', ir: 'teto' }
      ]
    },
    berco: {
      txt: 'A tábua entra no encaixe com um estalo bom. Anselmo passa a mão por cima, devagar, e acena com a cabeça, que nele vale por um discurso. — Fica. Esse vai para uma mulher da Forca Alta que vai parir no inverno. — Ele pensa um pouco. — Ninguém vai saber que foi você. Mas o berço sabe.',
      op: [
        { t: 'Perguntar pela marca do Juramento no peito dele', ir: 'marca' },
        { t: 'Perguntar se ele não tem medo de ser visto com vocês', ir: 'teto' }
      ]
    },
    berco_torto: {
      txt: 'A tábua entra torta e trava. Anselmo a tira com dois dedos, sem dizer nada, e encaixa de novo, certa. — Artigo primeiro da carpintaria — diz. — A madeira não tem pressa. Quem tem pressa é a gente.',
      op: [
        { t: 'Perguntar pela marca do Juramento no peito dele', ir: 'marca' },
        { t: 'Tentar de novo, mais devagar', ir: 'berco' }
      ]
    },
    marca: {
      txt: [
        'Anselmo abre a camisa sem cerimônia. No peito, como em todo cidadão de número, a marca do Juramento de Ferro, a brasa velha e branca. E, por cima dela, atravessada, mais nova, uma barra com a letra D.',
        '— Fiança de sangue — diz ele. — Lei antiga, quase esquecida, mas está no Código: outra pessoa pode assumir a dívida de um condenado, e recebe a barra com a letra D. Faz trinta anos. Um rapaz devia à Confraria da Fiança o que não ia pagar em três vidas, e ia para as minas. Eu era carrasco, tinha soldo. Assumi. Ainda pago.',
        'Ele fecha a camisa. — Quem assume a dívida de um condenado na hora da sentença desce no lugar dele, para o que for: corda, mina ou arena. Ninguém faz. Ninguém lembra. Os juízes odeiam, porque o artigo é velho demais para revogar sem vergonha.'
      ],
      fx: [{ flag: 'mr_anselmo_fianca' }, { log: 'Anselmo Tenaz ensinou a fiança de sangue: na hora da sentença, outra pessoa pode assumir a dívida de um condenado de Ferro, recebe a barra com a letra D e desce no lugar dele.' }],
      op: [
        { t: 'Perguntar o que aconteceu com o rapaz', ir: 'rapaz' },
        { t: 'Perguntar se ele não tem medo de ser visto com vocês', ir: 'teto' }
      ]
    },
    rapaz: {
      txt: '— Virou ferreiro em Ferrumgard. Casou. Tem três filhos e não sabe meu nome. — Anselmo sorri pela primeira vez, um sorriso pequeno, de canto, que não sabe bem onde ficar. — É o melhor negócio que eu já fiz.',
      op: [
        { t: 'Brindar ao ferreiro que não sabe o nome dele', ir: 'teto' },
        { t: 'Ficar calado olhando a barra', ir: 'teto' }
      ]
    },
    teto: {
      txt: '— Medo eu tenho — diz Anselmo. — Mentir eu não sei. Então, se perguntarem se vocês estiveram aqui, eu digo que sim. Se perguntarem o que vocês fizeram, eu digo que não digo. Isso eles odeiam mais que mentira. — Ele bebe. — Em Ferrumgard, na Rua dos Caldeireiros, há uma porta azul sem registro. Batam três vezes. É de vocês, quando precisarem. Lá ninguém pergunta.',
      op: [
        { t: 'Agradecer com um aperto de mão', fim: true },
        { t: 'Dormir na oficina, entre os berços', descanso: 'longo' },
        { t: 'Perguntar o que ele quer da vida, agora', ir: 'desejo' }
      ]
    },
    desejo: {
      txt: '— Enterrar os do Campo das Placas — diz, sem precisar pensar. — Os enforcados de Durnhal que ficaram no campo, cada um com a placa do crime. Um por um. Com o nome verdadeiro atrás. São onze mil, mais ou menos. Faço dois por semana. — Ele faz a conta de cabeça e não se assusta. — Dá tempo, se eu não morrer antes.',
      fx: [{ descobre: 'm2_placas' }],
      op: [
        { t: 'Prometer ajudar com alguns', fim: true },
        { t: 'Dizer que não dá tempo', fim: true }
      ]
    }
  }
});

/* --- o vínculo de vingança: o livro da alavanca --- */
C.acao('m2_vila_carrasca', { t: 'Pedir para ver o livro das doze gerações', cena: 'mr_anselmo_alavanca', vinculo: 'vinganca', se: [{ flag: 'mr_anselmo_oficina' }, { semFlag: 'mr_anselmo_alavanca' }].concat(MR_ANS_VIVO), ico: 'olho' });
C.cena('mr_anselmo_alavanca', {
  t: 'O Livro da Alavanca',
  nos: {
    ini: {
      txt: [
        'O livro das doze gerações fica numa prateleira alta da oficina, embrulhado em couro. Cada carrasco Tenaz escreveu nele cada nome que subiu, a data e o artigo. Anselmo entrega o livro a {dono} sem perguntar por quê.',
        '{dono} procura a data. Não precisa procurar muito. Lá está, em letra grande e cuidadosa de quem escreve devagar: os nomes da família de {dono}, um embaixo do outro, o artigo da delação, e, ao lado, a assinatura do carrasco daquele dia. Anselmo Tenaz.'
      ],
      fx: [{ flag: 'mr_anselmo_alavanca' }],
      op: [
        { t: 'Perguntar se foi ele', ir: 'foi' },
        { t: 'Fechar o livro e olhar para ele sem dizer nada', ir: 'foi' }
      ]
    },
    foi: {
      txt: [
        'Anselmo não desvia os olhos. Não mente, nem para salvar a si mesmo. — Fui eu. Puxei a alavanca. Artigo 3.002: acobertar crime dá forca à família inteira. Lembro do dia. Chovia, e o juiz tinha pressa.',
        '— Não sei quem os entregou. O Código não conta ao carrasco quem delatou: só manda subir. Os corpos foram vendidos para as minas de Durn, como manda o artigo dos bens. Eu tentei comprar um, para enterrar. Não tinha o dinheiro. — Ele espera. Não pede perdão. Não se defende. Só espera, de mãos abertas sobre os joelhos, do jeito que esperava os condenados subirem.'
      ],
      op: [
        { t: 'Bater nele', fx: [{ trevas: 1, em: 'dono' }, { flag: 'mr_anselmo_golpe' }], ir: 'golpe' },
        { t: 'Dizer que não o perdoa, e ir embora', ir: 'vai' },
        { t: 'Dizer que quem traiu foi outra pessoa', fx: [{ flag: 'mr_anselmo_perdoado' }, { soma: 'mr_anselmo_laco', v: 1 }], ir: 'outro' }
      ]
    },
    golpe: {
      txt: 'O soco pega no queixo, o mesmo queixo das doze gerações. Anselmo não levanta as mãos. Cai sentado num berço, que range e aguenta, porque ele faz berço bem. Fica ali, com sangue no lábio, e diz: — Está certo. — E não diz mais nada.',
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Ficar, e sentar ao lado dele', fx: [{ trevas: -1, em: 'dono' }], ir: 'outro' }
      ]
    },
    vai: {
      txt: 'Anselmo acena com a cabeça, devagar. Quando {dono} está na porta, ele diz, sem levantar a voz: — Os nomes estão no livro. Se um dia você achar quem entregou, o artigo da delação falsa também está. Página quarenta. A mesma corda.',
      op: [
        { t: 'Sair sem responder', fim: true },
        { t: 'Voltar e levar a página quarenta', fim: true }
      ]
    },
    outro: {
      txt: [
        '— Quem traiu foi outra pessoa — diz {dono}. — Você só cumpriu. — Anselmo pensa nisso por muito tempo, do jeito que pensa em tudo. — As duas coisas são verdade — diz, por fim. — Mas obrigado por dizer a primeira.',
        'Ele pega o livro, arranca com cuidado a página da família de {dono} e a entrega. — Fica com você. No livro, ela não serve mais para nada.'
      ],
      op: [
        { t: 'Guardar a página', fim: true },
        { t: 'Queimar a página no fogareiro da oficina', fim: true }
      ]
    }
  }
});

/* --- a sexta de Forca Alta: o nó perfeito e o "não digo" --- */
C.acao('forca_alta', { t: 'Procurar o carpinteiro enorme no dia da forca', cena: 'mr_anselmo_sexta_alta', se: MR_ANS_LACO.concat([{ flag: 'mr_anselmo_vinculo' }, { semFlag: 'mr_anselmo_sexta_alta' }, { nivel: 4 }]), ico: 'caveira' });
C.cena('mr_anselmo_sexta_alta', {
  t: 'A Sexta de Forca Alta',
  nos: {
    ini: {
      txt: [
        'Em Forca Alta, a forca é a mais alta de Durnhal, e já se subiu nela por um pão. Hoje é sexta. O carrasco da vila é um rapaz novo, bêbado desde cedo, que erra o nó e deixa os condenados penando. Anselmo está no pé do cadafalso, de capuz na mão. Um capuz emprestado.',
        '— Me ofereci para fazer a sexta dele — diz, quando os vê. — Não é para enforcar. É para não enforcar mal. Quem sobe aqui hoje é uma mulher que roubou farinha para os filhos. Vai subir de qualquer jeito: o juiz já leu. Pelo menos que suba sem pressa e desça depressa.',
        'Lá em cima, a mulher espera, de mãos amarradas, olhando para longe.'
      ],
      fx: [{ flag: 'mr_anselmo_sexta_alta' }, { soma: 'mr_anselmo_laco', v: 1 }, { missao: 'mr_anselmo', etapa: 1 }],
      op: [
        { t: 'Tentar soltar a mulher antes da hora', teste: { per: 'furtividade', cd: 14, quem: 'melhor' }, ok: 'solta', falha: 'sobe' },
        { t: 'Distrair o juiz com uma petição falsa', teste: { per: 'enganacao', cd: 14 }, ok: 'solta', falha: 'sobe' },
        { t: 'Ficar ao lado de Anselmo, para ele não ficar sozinho lá em cima', ir: 'sobe' }
      ]
    },
    solta: {
      txt: [
        'Na confusão de uma petição que ninguém entende e de um cavalo que alguém soltou, a corda das mãos da mulher aparece cortada, e ela some entre os carroções da feira. O juiz grita. Os guardas correm. E o juiz, vermelho, vira para o único homem que estava no cadafalso: — Você viu quem soltou?',
        'Anselmo pensa. Vocês prendem a respiração. Ele não sabe mentir. — Vi — diz. A praça inteira fica quieta. — E não digo.'
      ],
      op: [
        { t: 'Esperar o que o juiz faz', ir: 'nao_digo' },
        { t: 'Puxar Anselmo para longe do cadafalso', ir: 'nao_digo' }
      ]
    },
    nao_digo: {
      txt: [
        '— Não diz? — O juiz não acredita. Em Durnhal, todo cidadão jura delatar quem quebra a Lei. — O seu Juramento manda dizer! — Anselmo tira o capuz emprestado e devolve ao rapaz bêbado. — Eu jurei aos sete anos. Hoje eu digo sim ou não. Sim, vi. Não, não digo.',
        'O juiz não manda prendê-lo: não há artigo para quem diz a verdade e se recusa a dizer o resto. Mas escreve o nome dele num caderno pequeno, de capa preta, e fecha o caderno com força.'
      ],
      fx: [{ flag: 'mr_anselmo_calou' }, { rep: 'povo', v: 1 }, { xp: 80 }, { log: 'Em Forca Alta, Anselmo Tenaz disse ao juiz que viu quem soltou a condenada e que não diria. O juiz escreveu o nome dele num caderno de capa preta.' }],
      op: [
        { t: 'Agradecer a ele, longe da praça', ir: 'longe' },
        { t: 'Dizer que ele devia ter mentido', ir: 'longe' }
      ]
    },
    sobe: {
      txt: [
        'A mulher sobe. Anselmo sobe com ela, devagar, falando baixo o tempo todo, coisas que vocês não ouvem. Ela para de tremer. Ele ajeita o nó com dedos que fizeram isso mil vezes, e diz alguma coisa no ouvido dela que a faz fechar os olhos.',
        'Vocês olham para o rosto da praça, para as vizinhas da mulher, de mãos dadas, de costas para o cadafalso, como manda o costume de Forca Alta. Quando Anselmo desce, devolve o capuz ao rapaz bêbado e vomita atrás do cadafalso, sem barulho, como faz tudo.'
      ],
      fx: [{ xp: 40 }],
      op: [
        { t: 'Esperar com ele até passar', ir: 'longe' },
        { t: 'Perguntar o que ele disse a ela', ir: 'longe' }
      ]
    },
    longe: {
      txt: '— Disse a ela que a manhã vem — conta Anselmo, depois, na estrada, lavando o rosto num cocho. — Ela não sabia o que era. Mas acreditou. As pessoas acreditam no que um carrasco diz no alto da forca: ninguém mente ali em cima. — Ele enxuga o rosto na manga. — Eu nunca menti em lugar nenhum. É mais fácil assim. Mais caro, também.',
      op: [
        { t: 'Caminhar ao lado dele até a curva', fim: true },
        { t: 'Dizer que um dia isso vai custar a vida dele', fim: true }
      ]
    }
  }
});

/* --- o sinal: a carta em artigos --- */
C.gatilho({ id: 'mr_anselmo_g_sinal', se: [{ flag: 'mr_anselmo_conhecido' }, { nivel: 6 }, { semFlag: 'mr_anselmo_sinal' }].concat(MR_ANS_VIVO), cena: 'mr_anselmo_sinal' });
C.cena('mr_anselmo_sinal', {
  t: 'Uma Carta em Artigos',
  nos: {
    ini: {
      txt: [
        'A carta chega por um tropeiro de Durnhal, em papel de embrulho de pregos, dobrada em quatro. A letra é grande, cuidadosa, de quem escreve devagar. Está escrita como o Código.',
        '"Artigo primeiro: fui chamado a Ferrumgard para renovar o Juramento, como todo cidadão de número a cada vinte anos. Artigo segundo: não vou jurar. Artigo terceiro: a Confraria da Fiança comprou a minha dívida, a da barra, e quer cobrar na arena, que paga melhor que a mina. Artigo quarto: a porta azul da Rua dos Caldeireiros continua de vocês. Artigo quinto: não venham me salvar. Artigo sexto: venham, se quiserem. Não sei mentir nem por escrito."',
        'Embaixo, menor, num canto: "Anselmo Tenaz, carpinteiro."'
      ],
      extra: [{ se: { flag: 'mr_anselmo_calou' }, txt: 'Vocês lembram do caderno pequeno, de capa preta, do juiz de Forca Alta. Cadernos assim, em Durnhal, não se perdem.' }],
      fx: [{ flag: 'mr_anselmo_sinal' }, { missao: 'mr_anselmo', etapa: 2 }, { log: 'Anselmo Tenaz foi chamado a Ferrumgard para renovar o Juramento e escreveu que não vai jurar. A Confraria da Fiança comprou a dívida dele para a arena.' }],
      op: [
        { t: 'Partir para Ferrumgard', ir: 'parte' },
        { t: 'Escrever de volta, pedindo que ele jure de boca e não de coração', ir: 'resposta' },
        { t: 'Ler a carta de novo, devagar, como ele escreveu', ir: 'parte' }
      ]
    },
    resposta: {
      txt: 'A resposta volta pelo mesmo tropeiro, numa linha só, na mesma letra grande: "Artigo único: boca e coração são a mesma coisa em quem não mente." Embaixo, como quem pede desculpa: "Mas obrigado."',
      op: [
        { t: 'Partir para Ferrumgard', ir: 'parte' },
        { t: 'Guardar a carta junto com a primeira', ir: 'parte' }
      ]
    },
    parte: {
      txt: 'Em Ferrumgard, renovar o Juramento é uma fila diante dos Juízes de Brasa: o cidadão põe a mão sobre a marca, repete as palavras e o juiz encosta o ferro frio na marca velha, para ver se ela arde. Quem mente, arde. Anselmo nunca mentiu. E Anselmo não vai dizer as palavras.',
      op: [
        { t: 'Seguir viagem, depressa', fim: true },
        { t: 'Contar aos outros, no caminho, o que é a fiança de sangue', se: { flag: 'mr_anselmo_fianca' }, fim: true },
        { t: 'Seguir calados', fim: true }
      ]
    }
  }
});

C.gatilho({ id: 'mr_anselmo_g_preso', se: [{ flag: 'mr_anselmo_sinal' }, { nivel: 7 }].concat(MR_ANS_VIVO), cena: 'mr_anselmo_preso' });
C.cena('mr_anselmo_preso', {
  t: 'Sim ou Não',
  nos: {
    ini: {
      txt: [
        'Contam em toda Durnhal, nas tavernas e nas filas de pão, como quem conta assombração: na renovação do Juramento, um carpinteiro enorme pôs a mão sobre a marca, olhou para os Juízes de Brasa e disse: — Não juro mais. Digo sim ou não.',
        'O juiz encostou o ferro na marca dele. Não ardeu. Encostou de novo, quente. A marca não queimou. Os juízes se olharam, e nenhum sabia o que fazer com um homem que não mente, porque a Lei de Ferro foi feita inteira para quem mente.',
        'Fizeram o que se faz com o que dá medo: mandaram para a arena. Na próxima Sexta Grande, no Anfiteatro das Sextas, com os lobos do Fojo. Junto com ele, cinco da madrugada que foram presos na mesma semana.'
      ],
      fx: [{ flag: 'mr_anselmo_preso' }, { missao: 'mr_anselmo', etapa: 3 }, { log: 'Anselmo Tenaz recusou o Juramento diante dos Juízes de Brasa, e a marca dele não ardeu. Vai para a Sexta das Feras, no Anfiteatro das Sextas de Ferrumgard.' }],
      op: [
        { t: 'Ir a Ferrumgard antes da Sexta Grande', fim: true },
        { t: 'Bater na mesa e pedir mais uma rodada para pensar', fim: true }
      ]
    }
  }
});

/* --- o martírio: a Sexta das Feras --- */
const MR_ANS_PEND = [{ flag: 'mr_anselmo_preso' }, { semFlag: 'mr_anselmo_morto' }, { semFlag: 'mr_anselmo_salvo' }, { semFlag: 'mr_anselmo_resgatado' }];
C.chegada('ferrumgard', { cena: 'mr_anselmo_arena', se: MR_ANS_PEND, uma: true });
C.acao('ferrumgard', { t: 'Entrar no Anfiteatro das Sextas', cena: 'mr_anselmo_arena', se: MR_ANS_PEND, ico: 'caveira' });
C.cena('mr_anselmo_arena', {
  t: 'A Sexta das Feras',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'O Anfiteatro das Sextas está cheio até a última fila: famílias de placa embaixo, cidadãos de número em cima, vendedores de castanha no meio. No camarote, os Juízes de Brasa, de toga vermelha. Um Leitor de Corvos solta três corvos e lê o voo deles antes da sentença: "favorável".',
        'Na areia, seis condenados de mãos soltas, porque não há para onde fugir. Cinco são gente da madrugada: uma lavadeira, dois mineiros, um velho escrivão, um rapaz. Eles ajoelham em roda, no meio da arena, em volta de dois gravetos amarrados com linha crua, fincados na areia. O sexto é Anselmo, de pé, enorme, de camisa aberta: a marca do Juramento, a barra com a letra D por cima, e as duas não ardem.',
        'O juiz-mor pergunta, uma última vez, para o anfiteatro inteiro ouvir: — Jura? — E Anselmo, sem levantar a voz, que ali em cima se ouve do mesmo jeito: — Não juro mais. Digo sim ou não. — Do fundo da arena, atrás da grade do Fojo, vem o barulho das unhas dos lobos na pedra.'
      ],
      extra: [
        { se: { flag: 'mr_anselmo_calou' }, txt: 'No camarote, ao lado do juiz-mor, está o juiz de Forca Alta, com o caderno de capa preta no colo.' },
        { se: { imp: 'ferro', v: 'morto' }, txt: 'Não há mais Imperador em Ferrumgard, e o céu de Ferro tem uma rachadura que todos veem e ninguém comenta. Quem preside a Sexta são os Fiéis do Arco, de luto, e dizem que a culpa é dos da madrugada.' }
      ],
      op: [
        { t: 'Ficar na arquibancada, onde ele possa ver vocês', ir: 'arquibancada' },
        { t: '[Fiança de sangue] Descer à areia e assumir a dívida dele', se: { flag: 'mr_anselmo_fianca' }, ir: 'fianca' },
        { t: 'Pular na areia antes que abram a grade', ir: 'pula' },
        { t: 'Não ficar para ver', ir: 'longe' }
      ]
    },
    arquibancada: {
      txt: [
        'Anselmo procura vocês na arquibancada, devagar, fileira por fileira, como quem confere uma lista. Acha. Acena com a cabeça uma vez: sem pressa. Depois ajoelha com os outros cinco, em volta dos gravetos.',
        'A grade do Fojo sobe. Os lobos saem: grandes, magros, cinzentos, que comem o que desce das forcas e aprenderam o cheiro dos condenados. Correm pela areia. E param. A dez passos da roda, o primeiro lobo deita. O segundo deita. Os outros andam em volta, cheiram o ar, ganem baixo, e deitam também, de focinho na areia, como cães velhos perto do fogo.',
        'O anfiteatro inteiro se levanta. Milagre ou medo, ninguém sabe. Os lobos do Fojo nunca deitaram para ninguém. No camarote, o juiz-mor grita uma ordem, e um juramentado de lança desce os degraus da arena.'
      ],
      op: [
        { t: 'Rezar com ele, em voz alta, como ele reza', ir: 'reza' },
        { t: 'Gritar para o juramentado não fazer', ir: 'grito' },
        { t: '[O madeiro] Erguer os dois gravetos amarrados, para a roda ver', se: { item: 'mr_madeiro' }, ir: 'madeiro' }
      ]
    },
    madeiro: {
      txt: 'Lá embaixo, na roda, o velho escrivão vê os gravetos erguidos na arquibancada e começa a chorar e a sorrir ao mesmo tempo. Aponta. Os outros olham. Anselmo olha, e por um instante o queixo das doze gerações treme. Depois ele fecha os olhos e começa a rezar em voz alta.',
      fx: [{ soma: 'mr_alva', v: 1 }],
      op: [
        { t: 'Rezar com ele', ir: 'reza' },
        { t: 'Ficar em silêncio, de gravetos erguidos', ir: 'reza' }
      ]
    },
    reza: {
      txt: [
        'Anselmo reza pelos juízes. Pelo nome, um por um, como quem lê artigos: — Pelo juiz Varo, que tem uma filha doente e não dorme. Pelo juiz Cássio, que perdeu a placa da família e finge que não. Pelo juiz-mor, que tem medo de mim e não sabe por quê. — A voz dele é baixa e chega a todas as fileiras. Ninguém no anfiteatro fala.',
        'O juramentado da lança chega perto e para. É moço. A lança treme. Anselmo levanta a cabeça e diz a ele, com a mesma voz: — Faz o teu serviço sem pressa, filho. Eu fiz o meu. — E fecha os olhos.',
        'Vocês não olham para a lança. Olham para os lobos, que não se mexem. Olham para os cinco da roda, que continuam rezando. Olham para o juiz Varo, no camarote, de rosto nas mãos.'
      ],
      fx: MR_ANS_MORRE.concat([{ flag: 'mr_anselmo_paz' }, { log: 'Anselmo Tenaz morreu na Sexta das Feras, no Anfiteatro de Ferrumgard, rezando pelos juízes pelo nome. Os lobos do Fojo deitaram e não tocaram nele.' }]),
      op: [
        { t: 'Rezar até o fim pelo juramentado também', ir: 'lanca' },
        { t: 'Ficar de pé, calado, até o anfiteatro esvaziar', ir: 'lanca' }
      ]
    },
    grito: {
      txt: [
        'Vocês gritam da arquibancada, e outros gritam com vocês, de cima, dos cidadãos de número. O juramentado para, de lança erguida. Anselmo levanta a mão para vocês, devagar, pedindo silêncio. — Não grita com ele — diz, e o anfiteatro inteiro ouve. — Ele não escolheu. Eu também não escolhia.',
        'Depois olha para o juramentado e diz: — Sem pressa, filho. — Vocês desviam os olhos da areia para o rosto dos que gritavam com vocês, que agora choram, e não sabem por quê.'
      ],
      fx: MR_ANS_MORRE.concat([{ flag: 'mr_anselmo_paz' }, { log: 'Anselmo Tenaz morreu na Sexta das Feras, no Anfiteatro de Ferrumgard. Pediu que ninguém gritasse com o juramentado que o matou.' }]),
      op: [
        { t: 'Calar', ir: 'lanca' },
        { t: 'Continuar gritando, mas por ele', ir: 'lanca' }
      ]
    },
    lanca: {
      txt: [
        'Quando acaba, o juramentado fica parado na areia, ao lado dos lobos deitados. Depois joga a lança no chão, com força, e a lança fica cravada de pé ao lado dos dois gravetos. Ele tira o elmo, sobe os degraus da arena sem pedir licença a ninguém, passa pelo camarote dos juízes sem se curvar e sai pela porta grande.',
        'Os cinco da roda não foram tocados. O juiz-mor, sem saber o que fazer com lobos que não comem, manda devolvê-los às minas. À noite, gente da Vila Carrasca vem buscar o corpo de Anselmo pelo túnel dos tratadores, no fundo do Fojo.'
      ],
      op: [
        { t: 'Descer pelo túnel dos tratadores atrás deles', cena: 'mr_anselmo_nichos' },
        { t: 'Esperar na porta azul da Rua dos Caldeireiros', cena: 'mr_anselmo_nichos' }
      ]
    },
    fianca: {
      txt: [
        '{ator} desce os degraus da arena e grita, para o camarote, o artigo velho que Anselmo ensinou: fiança de sangue. Outra pessoa pode assumir a dívida de um condenado na hora da sentença, e desce no lugar dele.',
        'O juiz-mor fica branco. Manda buscar o Código. O escrivão-mor folheia, folheia, e acha, e lê em voz alta, com nojo, porque o artigo é velho demais para revogar sem vergonha. Vale. O anfiteatro inteiro ri e grita. Na areia, Anselmo se levanta da roda, pela primeira vez com pressa: — Não. Ninguém paga por mim.',
        'Mas a lei é a lei, e ele mesmo a ensinou. Um ferreiro traz o ferro da barra, em brasa.'
      ],
      op: [
        { t: 'Abrir a camisa e aguentar a barra sem gritar', teste: { sv: 'con', cd: 14, quem: 'escolher' }, ok: 'barra', falha: 'barra', okFx: [{ dom: 'mr_dom_barra', em: 'ator' }], falhaFx: [{ dom: 'mr_dom_barra', em: 'ator' }, { dano: '2d6', t: 'fogo', em: 'ator' }] },
        { t: 'Desistir antes do ferro', ir: 'arquibancada' }
      ]
    },
    barra: {
      txt: [
        'A barra com a letra D entra na pele de {ator}, por cima de tudo o que havia ali antes. O cheiro sobe até as fileiras de cima. O escrivão-mor anota. A partir de agora, a dívida de Anselmo é de {ator}, e a lei de Ferro nunca mais vai aceitar a fiança de {ator} para ninguém.',
        'O juiz-mor sorri, pela primeira vez no dia. — O fiador desce à areia no lugar do devedor. E pode levar quem quiser descer com ele. — Atrás da grade, os lobos do Fojo arranham a pedra. Ninguém mandou que eles deitassem para vocês.'
      ],
      fx: [{ rep: 'ferro', v: -3 }, { log: '{ator} assumiu a dívida de Anselmo Tenaz pela fiança de sangue e recebeu a barra com a letra D.' }],
      op: [
        { t: 'Enfrentar os lobos do Fojo', luta: { inim: [['lobo_atroz', 3], ['lobo', 3]], ok: 'fianca_vence', derrota: 'cai', titulo: 'Os Lobos do Fojo' } },
        { t: 'Enfrentar os lobos de costas para a roda, protegendo os cinco', luta: { inim: [['lobo_atroz', 3], ['lobo', 3]], ok: 'fianca_vence', derrota: 'cai', titulo: 'Os Lobos do Fojo' } }
      ]
    },
    fianca_vence: {
      txt: [
        'O último lobo cai na areia, e o anfiteatro, que veio ver condenado morrer, fica sem saber se aplaude. Alguns aplaudem. O juiz-mor não. A dívida está paga em sangue, como manda o artigo: ninguém pode cobrar de novo.',
        'Mas a recusa do Juramento continua lá, e para isso o Código tem outra saída. — O carpinteiro vive — diz o juiz-mor — e vai viver no frio. Degredo Branco, no Ermo, até o fim dos dias dele. — Anselmo olha para {ator}, para a barra nova, ainda fumegando, e não diz nada por muito tempo. Depois diz: — Pesa? — E, antes da resposta: — Pesa. Eu sei.'
      ],
      fx: [{ flag: 'mr_anselmo_salvo' }, { flag: 'mr_anselmo_testemunha' }, { missao: 'mr_anselmo', fim: 'concluida' }, { descobre: 'm2_degredo' }, { soma: 'mr_alva', v: 2 }, { rep: 'povo', v: 2 }, { xp: 400 }, { log: 'Anselmo Tenaz vive. A fiança de sangue foi paga na arena, e ele foi degredado para o Degredo Branco, no Ermo.' }],
      op: [
        { t: 'Abraçá-lo na areia, diante dos juízes', fim: true },
        { t: 'Prometer visitá-lo no Degredo Branco', fim: true },
        { t: 'Olhar para o camarote até o juiz-mor desviar os olhos', fim: true }
      ]
    },
    cai: {
      txt: [
        'Vocês caem na areia, um por um, e os lobos não deitam para vocês. O mais velho deles vem para {lider}, de focinho baixo. E então Anselmo sai da roda.',
        'Anda devagar pela areia, sem arma, sem pressa, e se põe entre o lobo e quem caiu, de braços abertos, enorme. — Ninguém paga por mim — diz, para o camarote. — Artigo nenhum manda isso. Eu procurei.',
        'Vocês não veem o resto. Veem o rosto dos cinco da roda, que se levantam e vêm, de mãos dadas, ficar em volta de vocês na areia. Veem o juramentado da lança largando a lança. Ouvem o anfiteatro inteiro ficar calado.'
      ],
      fx: MR_ANS_MORRE.concat([{ flag: 'mr_anselmo_paz' }, { log: 'Anselmo Tenaz morreu na Sexta das Feras, no Anfiteatro de Ferrumgard, entre os lobos e quem tinha descido à areia por ele.' }]),
      op: [
        { t: 'Levantar da areia, quando deixarem', ir: 'lanca' },
        { t: 'Ficar deitado, de olhos abertos', ir: 'lanca' }
      ]
    },
    pula: {
      txt: 'Vocês pulam da mureta para a areia antes que a grade suba. O anfiteatro grita de alegria: mais gente para os lobos. Anselmo olha para vocês com uma tristeza enorme. — Eu escrevi para não virem — diz. — E escrevi para virem. Está certo. — A grade do Fojo sobe. Junto com os lobos desce um juramentado de lança.',
      op: [
        { t: 'Lutar na areia', luta: { inim: [['lobo_atroz', 3], ['juramentado', 1]], ok: 'vivo', derrota: 'cai', titulo: 'A Sexta das Feras' } },
        { t: 'Lutar ao redor da roda, para os lobos não chegarem nos cinco', luta: { inim: [['lobo_atroz', 3], ['juramentado', 1]], ok: 'vivo', derrota: 'cai', titulo: 'A Sexta das Feras' } }
      ]
    },
    vivo: {
      txt: [
        'Os lobos caem, e o juramentado também. Vocês estão de pé na areia, sangrando, com Anselmo vivo atrás de vocês. Por um instante, só um, parece que acabou.',
        'Depois a guarda do anfiteatro entra pelas quatro portas, cem lanças. Ninguém mata vocês: o juiz-mor não quer mais nada de milagre naquela areia. Vocês são postos para fora da cidade a pontapés. Anselmo é preso de novo. No dia seguinte, contam, sai acorrentado numa carroça para o norte: Degredo Branco, no Ermo, onde Ferro manda os que não sabe matar. Lá o frio mata por ela.'
      ],
      fx: [{ flag: 'mr_anselmo_resgatado' }, { flag: 'mr_anselmo_testemunha' }, { rep: 'ferro', v: -2 }, { descobre: 'm2_degredo' }, { log: 'Vocês tiraram Anselmo Tenaz da arena, mas ele foi preso de novo e mandado acorrentado para o Degredo Branco, no Ermo.' }],
      op: [
        { t: 'Partir para o Ermo atrás da carroça', fim: true },
        { t: 'Cuspir na porta da cidade e partir', fim: true }
      ]
    },
    longe: {
      txt: 'Vocês saem do anfiteatro antes da grade subir. Lá dentro, o barulho da multidão vai crescendo, e de repente para, inteiro, de uma vez, como se alguém tivesse fechado uma porta. É um silêncio que se ouve da rua. Ninguém em Ferrumgard sabe dizer depois o que aconteceu primeiro.',
      fx: [{ flag: 'mr_anselmo_morto' }, { soma: 'mr_mortos', v: 1 }, { missao: 'mr_anselmo', etapa: 4 }, { log: 'Anselmo Tenaz morreu na Sexta das Feras, no Anfiteatro de Ferrumgard. Vocês não ficaram para ver.' }],
      op: [
        { t: 'Esperar a noite e procurar o corpo', cena: 'mr_anselmo_nichos' },
        { t: 'Ir embora de Ferrumgard', fim: true }
      ]
    }
  }
});

/* --- o resgatado: o frio do Degredo Branco --- */
C.acao('m2_degredo', { t: 'Procurar o carpinteiro enorme entre os degredados', cena: 'mr_anselmo_degredo', se: [{ flag: 'mr_anselmo_resgatado' }, { semFlag: 'mr_anselmo_morto' }], ico: 'caveira' });
C.cena('mr_anselmo_degredo', {
  t: 'O Frio do Degredo',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'O Degredo Branco é uma fortaleza de pedra cinzenta no meio do gelo, onde Ferro manda os que não sabe matar. Dentro, os degredados dormem amontoados, para não morrer. Anselmo não dorme amontoado: está num canto do pátio, sentado na neve, encaixando tábuas geladas num caixão sem pregos, para um velho que morreu de noite.',
        'Está magro. Os dedos estão pretos nas pontas. Quando os vê, termina o encaixe antes de levantar a cabeça, porque o encaixe não tem pressa. — Vieram — diz. — Eu escrevi para não virem.'
      ],
      extra: [{ se: [{ flag: 'mr_hualin_conhecido' }, { semFlag: 'mr_hualin_morto' }, { semFlag: 'mr_hualin_preso' }], txt: 'Ao lado dele, de luvas e óculos de cristal embaçados, Hua-Lin anota num rolo de papel o nome do velho morto. — Os degredados de Ferro morrem em terra de Jade — explica, sem levantar os olhos — e alguém tem de registrar. Este aqui me corrige a gramática pelo Código de Brasa. Somos insuportáveis juntos.' }],
      op: [
        { t: 'Sentar na neve ao lado dele', ir: 'noite' },
        { t: 'Tentar tirá-lo dali', ir: 'fuga' }
      ]
    },
    fuga: {
      txt: '— Para onde? — Anselmo mostra os dedos pretos. — O frio já entrou. Vai sair comigo ou não vai sair. E aqui tem setenta degredados que precisam de caixão. — Ele volta a encaixar tábuas. — Fiquem esta noite, se quiserem. Uma noite é tempo bastante.',
      op: [
        { t: 'Ficar a noite', ir: 'noite' },
        { t: 'Insistir, e desistir', ir: 'noite' }
      ]
    },
    noite: {
      txt: [
        'A noite no Degredo é comprida e azul. Anselmo fala mais do que falou em todos os encontros juntos: do pai carrasco, do avô carrasco, do rapaz do pão, do ferreiro que não sabe o nome dele, dos onze mil do Campo das Placas, de que já tinha enterrado trezentos e doze com o nome verdadeiro. Conta tudo em artigos, por hábito, e erra a numeração de propósito, para fazer vocês rirem.',
        'Perto do amanhecer, ele para no meio de um artigo. Olha para o céu, que está clareando cinza sobre branco, como clareava na Turfeira. — A manhã vem — diz. Ninguém precisa responder, mas vocês respondem. Ele fecha os olhos, sentado, com a mão sobre o caixão que terminou.'
      ],
      extra: [{ se: [{ flag: 'mr_hualin_conhecido' }, { semFlag: 'mr_hualin_morto' }, { semFlag: 'mr_hualin_preso' }], txt: 'Hua-Lin desenrola um rolo novo, escreve o nome inteiro dele, devagar, sem errar um traço, e diz em voz alta: — Anselmo Tenaz, carpinteiro. Vai em paz. — E assina sem selo.' }],
      fx: MR_ANS_MORRE.concat([{ flag: 'mr_anselmo_paz' }, { log: 'Anselmo Tenaz morreu de frio no Degredo Branco, ao amanhecer, sentado ao lado do último caixão que fez.' }]),
      op: [
        { t: 'Deitá-lo de costas na neve, de mãos cruzadas', cena: 'mr_anselmo_nichos' },
        { t: 'Terminar o artigo que ele deixou pela metade', cena: 'mr_anselmo_nichos' }
      ]
    }
  }
});

/* --- o salvo: o carpinteiro do Degredo --- */
C.acao('m2_degredo', { t: 'Visitar Anselmo no Degredo Branco', cena: 'mr_anselmo_degredado', se: [{ flag: 'mr_anselmo_salvo' }, { semFlag: 'mr_anselmo_visitado' }], ico: 'fala' });
C.cena('mr_anselmo_degredado', {
  t: 'O Carpinteiro do Degredo',
  nos: {
    ini: {
      txt: [
        'No Degredo Branco, onde Ferro manda os que não sabe matar, há uma oficina nova num canto do pátio, coberta de lona. Dentro, Anselmo faz caixões sem pregos para os degredados que o frio leva, e berços para os que ainda nascem ali, que também nascem.',
        'Está mais magro e mais calmo. Quando vê a barra com a letra D, ainda que coberta pela roupa de quem a carrega, sabe onde está. — Pesa? — pergunta. — Pesa — responde ele mesmo. — Eu carreguei trinta anos. Agora você carrega por mim, e eu carrego tábua. É justo. É a coisa mais injusta que já me aconteceu, e é justo.'
      ],
      fx: [{ flag: 'mr_anselmo_visitado' }, { xp: 100 }],
      op: [
        { t: 'Ajudar a fazer um berço', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'berco' },
        { t: 'Perguntar se ele se arrepende de não ter jurado', ir: 'jura' }
      ]
    },
    berco: {
      txt: 'Vocês encaixam as tábuas juntos, sem pressa, na madeira gelada que range. Quando o berço fica pronto, Anselmo passa a mão por cima e diz: — Este vai para uma mulher de Ferro que veio degredada grávida. O primeiro berço do Degredo. Os juízes vão odiar. — Ele quase sorri.',
      op: [
        { t: 'Despedir-se', fim: true },
        { t: 'Prometer voltar', fim: true }
      ]
    },
    jura: {
      txt: '— Não — diz Anselmo. — Se eu jurasse, a marca ia arder, porque seria mentira. E eu teria de viver com uma marca ardendo e um nome que não é o meu. Aqui é frio. Mas é o meu nome. — Ele aponta para fora, para o gelo. — E aqui também tem gente para enterrar direito.',
      op: [
        { t: 'Despedir-se', fim: true },
        { t: 'Ficar mais um dia', fx: [{ dias: 1 }], fim: true }
      ]
    }
  }
});

/* --- depois: a Rua dos Nichos, a barra, a Mesa do Velho --- */
C.acao('ferrumgard', { t: 'Bater três vezes na porta azul da Rua dos Caldeireiros', cena: 'mr_anselmo_nichos', se: [{ flag: 'mr_anselmo_morto' }, { flag: 'mr_anselmo_conhecido' }, { semFlag: 'mr_anselmo_luto' }], ico: 'caveira' });
C.cena('mr_anselmo_nichos', {
  t: 'O Nome Verdadeiro',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'Quem enterra Anselmo são os carrascos da Vila Carrasca, os da madrugada e uns Desmarcados que vivem debaixo da cidade, numa rua de nichos cavados na pedra mole, um morto por nicho e sem placa. Deitam o corpo de costas, de mãos cruzadas, num caixão que ele mesmo tinha feito para si anos atrás e guardado sem contar a ninguém: tábua de pinho, encaixe perfeito, nenhum prego.',
        'Na pedra do nicho não põem placa de crime. Um carrasco velho, de capuz na mão, grava com um prego torto o nome inteiro: Anselmo Tenaz, carpinteiro. E, embaixo, porque alguém pediu: disse sim ou não.'
      ],
      extra: [
        { se: { flag: 'mr_anselmo_resgatado' }, txt: 'Trouxeram o corpo do Degredo Branco num trenó, pelo gelo e depois pelas estradas, dezenove dias, porque a Vila Carrasca não deixou que ele ficasse longe.' },
        { se: { semFlag: 'mr_anselmo_testemunha' }, txt: 'Os carrascos contam a vocês o que aconteceu na areia: os lobos do Fojo deitaram e não tocaram nele. Contam baixo, como quem não quer acreditar no que viu.' }
      ],
      fx: [{ flag: 'mr_anselmo_luto' }, { missao: 'mr_anselmo', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Ajudar a fechar o nicho', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'reliquia' },
        { t: 'Ler em voz alta os onze nomes que ele enterrou na última semana', ir: 'reliquia' }
      ]
    },
    reliquia: {
      txt: [
        'O carrasco velho entrega a vocês um ferro de marcar, embrulhado em pano: o da barra com a letra D. — Ele guardava na oficina — diz. — Deixou escrito, em artigo, claro: "para quem um dia assumir a dívida de alguém". Achamos que são vocês.',
        'Os carrascos contam o que decidiram: na próxima sexta, nenhum carrasco da Vila Carrasca sobe a cadafalso nenhum em Ferrumgard. Nem os bêbados. Por uma semana, nenhuma forca da cidade vai funcionar, e os juízes vão ter de olhar para os condenados sem ter o que fazer com eles.'
      ],
      extra: [{ se: { flag: 'mr_anselmo_perdoado' }, txt: 'Entre as coisas dele, numa caixa, achou-se uma página arrancada de um livro e devolvida: a da família de quem o perdoou. Alguém a dobrou em quatro e escreveu por cima, em letra grande e cuidadosa: obrigado pela primeira verdade.' }],
      op: [
        { t: 'Aceitar o ferro da barra', fx: [{ dom: 'mr_dom_barra', em: 'escolher' }], ir: 'mesa' },
        { t: 'Pedir que o ferro fique no nicho, com ele', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'mesa' }
      ]
    },
    mesa: {
      txt: [
        'Na saída da rua dos nichos, numa gruta lateral, uma mesa comprida está posta. Gente de pálpebras pintadas de ouro sorri para vocês e oferece um copo de vinho escuro. Na cabeceira, uma jarra de barro lacrada. — Areia da arena — explica uma mulher, com amor. — Da sexta do carpinteiro. Sangue de sexta é o mais doce para o Juiz das Três Bocas. Quem morre sem mentir morre por Ele, mesmo sem saber.',
        'Os Desmarcados que enterraram Anselmo param na entrada da gruta e não entram.'
      ],
      op: [
        { t: 'Quebrar a jarra no chão da gruta', ir: 'jarra' },
        { t: 'Dizer que ele morreu dizendo sim ou não, e não por boca nenhuma', teste: { per: 'religiao', cd: 14 }, ok: 'negado', falha: 'sorriem' },
        { t: 'Recusar o vinho e ir embora', fx: [{ flag: 'mr_anselmo_pintado' }], ir: 'fim' }
      ]
    },
    jarra: {
      txt: 'A jarra se parte, e a areia vermelha escorre pela pedra. Os de olhos pintados não gritam. Ajoelham e começam a juntar a areia com as mãos, chorando, cantando três notas iguais. Os Desmarcados entram, sem pressa, e varrem a areia para fora com vassoura de palha, até o último grão.',
      fx: [{ flag: 'mr_anselmo_negado' }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Ajudar os Desmarcados a varrer', fx: [{ trevas: -1, em: 'lider' }], ir: 'fim' },
        { t: 'Ir embora sem olhar para os que choram', ir: 'fim' }
      ]
    },
    negado: {
      txt: '— Ele não morreu por boca nenhuma — diz {ator}. — Morreu porque não jurava a ninguém. Nem a vocês. — A mulher de olhos pintados para de sorrir por um instante, como quem ouviu uma língua que não fala. Depois sorri de novo, mas recolhe a jarra e a leva para dentro, para longe da mesa.',
      fx: [{ flag: 'mr_anselmo_negado' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Sair da gruta', ir: 'fim' },
        { t: 'Esperar na entrada até apagarem as velas', ir: 'fim' }
      ]
    },
    sorriem: {
      txt: 'Eles escutam, de cabeça inclinada, com a paciência de quem ouve criança. — Ele vê você também — diz a mulher, gentil. E continua servindo o vinho.',
      fx: [{ flag: 'mr_anselmo_pintado' }],
      op: [
        { t: 'Ir embora', ir: 'fim' },
        { t: 'Quebrar a jarra, afinal', ir: 'jarra' }
      ]
    },
    fim: {
      txt: 'Lá em cima, em Ferrumgard, a forja não para nunca. Mas na sexta seguinte, contam, os cadafalsos ficaram vazios, e um juramentado sem elmo foi visto na porta azul da Rua dos Caldeireiros, batendo três vezes.',
      op: [
        { t: 'Subir para a cidade', fim: true },
        { t: 'Ficar um pouco na rua dos nichos, em silêncio', fim: true }
      ]
    }
  }
});

C.rumor({ reg: ['durnhal', 'terra_magra', 'vale_putrido'], txt: 'Em Ferrumgard, na Sexta das Feras, os lobos do Fojo deitaram diante de um carpinteiro que não quis jurar. Dizem que ele rezou pelos juízes, pelo nome, e que o juramentado que o matou jogou a lança no chão e foi embora.', se: { flag: 'mr_anselmo_morto' } });
C.rumor({ reg: 'durnhal', txt: 'Os carrascos da Vila Carrasca não subiram às forcas de Ferrumgard por uma semana inteira. Os juízes mandaram buscar carrascos em Forca Alta, e os de Forca Alta também não vieram.', se: [{ flag: 'mr_anselmo_morto' }, { flag: 'mr_anselmo_luto' }] });

mrFora('anselmo', {
  reg: 'durnhal', prazo: 9, pron: 'ele', lugar_n: 'Ferrumgard, à porta azul da Rua dos Caldeireiros',
  longe: [{ nivel: 8 }],
  longe_t: 'Os Lobos que Deitaram',
  longe_txt: [
    'Num pouso de tropeiros, um homem de Durnhal conta, com a voz baixa de quem não quer ser ouvido por juramentado: na Sexta Grande de Ferrumgard, mandaram para os lobos do Fojo um carpinteiro enorme que não quis renovar o Juramento. A marca dele não ardia. Os juízes ficaram com medo.',
    '— E os lobos deitaram — diz o tropeiro. — Juro pela marca. Deitaram na areia como cão velho. Ele rezou pelos juízes, pelo nome de cada um. Um juramentado o matou de lança, e depois jogou a lança no chão.'
  ],
  longe_log: 'Contaram que em Ferrumgard os lobos do Fojo deitaram diante de um carpinteiro que não quis jurar.',
  noticia_t: 'A Porta Azul',
  noticia_txt: [
    'A carta chega pelo mesmo tropeiro de Durnhal, em papel de embrulho de pregos. Não é a letra grande e cuidadosa. É de outra mão, de carrasco velho, e diz pouco.',
    '"Anselmo Tenaz morreu na Sexta das Feras. Os lobos deitaram e não tocaram nele. Rezou pelos juízes pelo nome. Ele procurou vocês na arquibancada, fileira por fileira, e não achou. Depois rezou por vocês também."'
  ],
  noticia_extra: [{ se: { flag: 'mr_anselmo_resgatado' }, txt: 'Embaixo, outra linha: "Não foi na areia. Foi no Degredo Branco, de frio, sentado ao lado do último caixão que fez. A areia não o quis. O gelo quis."' }],
  noticia_log: 'Anselmo Tenaz morreu. Vocês não chegaram a tempo.',
  depois_txt: 'No fim da carta: "Está na rua dos nichos, debaixo da cidade, com o nome verdadeiro. A porta azul continua de vocês."',
  rumor: 'Em Ferrumgard, contam de um carpinteiro que os lobos do Fojo não quiseram tocar. Dizem que ele não jurava: dizia sim ou não.'
});

/* =====================================================================
   JAMILA DAS MANGAS (Memória): a Abadia, a caravana dos Vazios, o Oásis, a Pesagem Pública
   ===================================================================== */
const MR_JAM_VIVO = [{ semFlag: 'mr_jamila_morto' }, { semFlag: 'mr_jamila_salvo' }, { semFlag: 'mr_jamila_preso' }];
const MR_JAM_LACO = [{ flag: 'mr_jamila_conhecido' }, { semFlag: 'mr_jamila_sinal' }].concat(MR_JAM_VIVO);
const MR_JAM_MORRE = [{ flag: 'mr_jamila_morto' }, { flag: 'mr_jamila_testemunha' }, { soma: 'mr_mortos', v: 1 }, { soma: 'mr_testemunhos', v: 1 }, { missao: 'mr_jamila', etapa: 4 }];

/* --- conhecer: os nomes dos moribundos --- */
C.acao('abadia_ilvane', { t: 'Ver o que a moça das mangas bordadas faz na sala dos moribundos', cena: 'mr_jamila_abadia', se: [{ flag: 'prologo_fim' }, { semFlag: 'mr_jamila_abadia' }, { semFlag: 'mr_jamila_sinal' }].concat(MR_JAM_VIVO), uma: true, ico: 'olho' });
C.cena('mr_jamila_abadia', {
  t: 'Os Nomes dos que Vão',
  nos: {
    ini: {
      txt: [
        'Na sala dos moribundos da Abadia da Morte Una, entre catres de palha e o cheiro de vinagre das irmãs, uma moça de mangas bordadas até o cotovelo vai de cama em cama com um caderno e uma agulha espetada no colarinho. Pergunta a cada um o próprio nome, o nome da mãe, o nome da rua onde nasceu. Escreve depressa, em letra de formiga.',
        'Quando um velho de Sahrim, com o rosto liso de quem pagou Tributo demais, não consegue lembrar o nome da mãe, ela segura a mão dele e espera. Ele lembra só a primeira sílaba. Ela borda a sílaba na manga, ali mesmo, com linha vermelha, e diz: — Pronto. Agora tem alguém carregando.',
        'Depois faz uma careta horrível para um escriba de passagem, pelas costas dele, e ri de nervoso quando percebe que vocês viram.'
      ],
      extra: [{ se: { flag: 'mr_madrugada' }, txt: 'É a moça das mangas da madrugada da Turfeira. Ela os reconhece e levanta a agulha, como quem acena.' }],
      fx: [{ flag: 'mr_jamila_abadia' }],
      op: [
        { t: 'Perguntar que careta foi aquela', ir: 'careta' },
        { t: 'Ajudar a ditar para os que não conseguem falar', teste: { per: 'medicina', cd: 12 }, ok: 'ajuda', falha: 'careta' },
        { t: 'Perguntar por que ela borda os nomes', ir: 'porque' }
      ]
    },
    careta: {
      txt: '— Ubbet — diz ela, cobrindo a boca com a manga. — A cara de Ubbet, o que come os corações pesados no Salão da Pena. Os escribas morrem de medo dela, e eu faço pelas costas. Eles são todos "três vias": tudo em três vias, até o bom-dia. — Ela imita um escriba assinando três vezes o ar, e o velho do catre ri sem saber de quê.',
      op: [
        { t: 'Rir com ela', ir: 'porque' },
        { t: 'Perguntar por que ela borda os nomes', ir: 'porque' }
      ]
    },
    ajuda: {
      txt: 'Uma mulher que não fala mais aperta a mão de vocês uma vez para sim e duas para não, e assim, letra por letra, dita o nome da filha. A moça das mangas borda. Quando termina, a mulher fecha os olhos, satisfeita, como quem entregou uma carta no correio certo.',
      fx: [{ soma: 'mr_jamila_laco', v: 1 }],
      op: [
        { t: 'Perguntar por que ela borda os nomes', ir: 'porque' },
        { t: 'Ficar ao lado da mulher até ela dormir', ir: 'porque' }
      ]
    },
    porque: {
      txt: [
        '— São de quem esqueceu — diz a moça, mostrando as mangas: centenas de nomes, um por cima do outro, até o cotovelo. — Em Sahrim, a gente paga o Tributo em lembrança. Quem paga demais esquece o nome da mãe, da rua, o próprio. Alguém tem de carregar.',
        'Ela estende a mão, manchada de tinta. — Jamila. Copista da Torre dos Copistas. Lá a gente copia à mão o que o povo conta antes de pagar, para não sumir. Aqui eu copio o que os que vão morrer ainda lembram. — E, rápido, curiosa demais: — E vocês? De onde são? O nome da mãe? Posso anotar?'
      ],
      fx: [{ flag: 'mr_jamila_conhecido' }, { descobre: 'm2_copistas' }, { xp: 30 }, { log: 'Jamila das Mangas, copista da Torre dos Copistas, borda nas mangas o nome de quem esqueceu.' }],
      op: [
        { t: 'Deixar que ela anote', fx: [{ soma: 'mr_jamila_laco', v: 1 }], fim: true },
        { t: 'Dizer que prefere não dizer', fim: true },
        { t: 'Perguntar se não é perigoso', ir: 'perigo' }
      ]
    },
    perigo: {
      txt: '— Muito — diz Jamila, sorrindo, e cita um verso do Caminho: "Quem pesa leve passa a ponte." — Em Sahrim, gravar nome proibido se paga diante do Grande Espelho. Mas nome de mãe não é proibido. Ainda. — E ri de nervoso.',
      op: [
        { t: 'Deixar que ela anote o nome da sua mãe', fx: [{ soma: 'mr_jamila_laco', v: 1 }], fim: true },
        { t: 'Ir embora preocupado com ela', fim: true }
      ]
    }
  }
});

/* --- o laço: a caravana dos Vazios, a manga, a Canção do Caminho, um ano por um ano --- */
C.acao('estalagem_meio', { t: 'Sentar perto da caravana de olhos claros que vai para Sahrim', cena: 'mr_jamila_caravana', se: MR_JAM_LACO.concat([{ semFlag: 'mr_jamila_caravana' }, { nivel: 3 }]), ico: 'fala' });
C.cena('mr_jamila_caravana', {
  t: 'A Caravana dos Vazios',
  trilha: 'taverna',
  nos: {
    ini: {
      txt: [
        'Na Estalagem do Meio-Caminho, uma caravana de Vazios espera a manhã para seguir para Sahrim: vinte pessoas de olhos claros e rosto liso, que pagaram tanto Tributo que esqueceram para onde iam, e alguém lembra por elas. Quem lembra é Jamila, sentada no meio deles com o caderno no colo, cantando.',
        'É uma canção comprida, em versos, e os Vazios cantam junto as partes que ainda sabem, atrasados, como quem pega a música no meio. — A Canção do Caminho — explica ela, sem parar de cantar. — O que os mortos dizem na ponte, para pesar leve. A gente canta para eles não esquecerem o caminho de casa. Mesmo quem não tem mais casa.'
      ],
      fx: [{ flag: 'mr_jamila_caravana' }, { flag: 'mr_jamila_vinculo' }, { soma: 'mr_jamila_laco', v: 1 }, { missao: 'mr_jamila', etapa: 0 }],
      op: [
        { t: 'Aprender a Canção do Caminho', teste: { per: 'atuacao', cd: 11 }, ok: 'cancao', falha: 'cancao_mal' },
        { t: 'Deixar que ela borde o seu nome na sua manga', ir: 'bordado' },
        { t: 'Perguntar o que acontece com eles em Sahrim', ir: 'lei' }
      ]
    },
    cancao: {
      txt: '"Não roubei o nome de ninguém. Não pesei a balança com o dedo. Não fiz chorar quem não devia." Os versos são simples, e entram na cabeça como água em areia. Quando vocês chegam ao fim sem errar, os Vazios batem palmas, atrasados, e um deles repete o último verso com o nome de vocês no meio, sem saber por quê. Jamila ri de alegria.',
      fx: [{ flag: 'mr_jamila_cancao' }],
      op: [
        { t: 'Deixar que ela borde o seu nome na sua manga', ir: 'bordado' },
        { t: 'Perguntar o que acontece com eles em Sahrim', ir: 'lei' }
      ]
    },
    cancao_mal: {
      txt: 'Vocês trocam os versos, pulam a ponte, põem a balança antes da pena. Os Vazios cantam a versão errada com toda a fé, e fica bonita do mesmo jeito. Jamila corrige, com paciência, três vezes, até a canção entrar.',
      fx: [{ flag: 'mr_jamila_cancao' }],
      op: [
        { t: 'Deixar que ela borde o seu nome na sua manga', ir: 'bordado' },
        { t: 'Perguntar o que acontece com eles em Sahrim', ir: 'lei' }
      ]
    },
    bordado: {
      txt: [
        'Jamila puxa a agulha do colarinho, escolhe uma linha azul e borda, no punho da manga de cada um de vocês, o nome de cada um, em letra de formiga, sem errar um ponto. Leva tempo. Os Vazios olham, quietos, como quem olha alguém tecendo.',
        '— Agora vocês também carregam — diz ela. — Se um dia o espelho tentar levar o nome de vocês, ele vai ter de levar a linha junto. E a linha é minha.'
      ],
      fx: [{ flag: 'mr_jamila_bordou' }, { soma: 'mr_jamila_laco', v: 1 }],
      op: [
        { t: 'Perguntar o que acontece com os Vazios em Sahrim', ir: 'lei' },
        { t: 'Agradecer e beijar a manga dela', ir: 'lei' }
      ]
    },
    lei: {
      txt: [
        '— Em Sahrim, a lei chama os Vazios de "bens sem dono" — diz Jamila, e por um instante não ri. — Quem chegar primeiro pode registrar e levar. Para trabalhar, para vender, para qualquer coisa. A caravana vai para o Oásis, onde ninguém registra ninguém. Eu vou junto, para lembrar o caminho.',
        'Ela baixa a voz. — Tem uma lei velha que ninguém usa: "um ano por um ano". É permitido pagar o Tributo por outra pessoa, diante do espelho, com lembranças próprias. Quase ninguém paga. As pessoas acham que é para não lembrarem de quem foram. Eu acho que é para lembrarem de quem amaram.'
      ],
      fx: [{ flag: 'mr_jamila_lei' }, { log: 'Jamila das Mangas contou da lei "um ano por um ano": em Sahrim, é permitido pagar o Tributo por outra pessoa, diante do espelho, com lembranças próprias.' }],
      op: [
        { t: 'Ir com a caravana até a primeira légua', fx: [{ dias: 1 }], fim: true },
        { t: 'Prometer encontrá-la no Oásis dos Vazios', fim: true },
        { t: 'Pagar a sopa de toda a caravana', se: { ouro: 4 }, mostrar: 'custa 4 peças de ouro', fx: [{ ouro: -4 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

/* --- o vínculo da vila: a manga esquerda --- */
C.acao('estalagem_meio', { t: 'Pedir a Jamila para ler a manga esquerda', cena: 'mr_jamila_manga', vinculo: 'vila', se: [{ flag: 'mr_jamila_caravana' }, { semFlag: 'mr_jamila_manga' }].concat(MR_JAM_VIVO), ico: 'olho' });
C.acao('oasis_vazios', { t: 'Pedir a Jamila para ler a manga esquerda', cena: 'mr_jamila_manga', vinculo: 'vila', se: [{ flag: 'mr_jamila_caravana' }, { semFlag: 'mr_jamila_manga' }].concat(MR_JAM_VIVO), ico: 'olho' });
C.cena('mr_jamila_manga', {
  t: 'A Manga Esquerda',
  nos: {
    ini: {
      txt: [
        'Jamila estica o braço esquerdo sobre a mesa e vai lendo os nomes em voz baixa, com o dedo, do pulso para o cotovelo. São nomes de gente, de rua, de cachorro, de rio. No meio do antebraço, ela para.',
        '— Esse aqui eu bordei faz dois anos, de um Vazio da caravana que lembrava uma única coisa: o nome de uma vila. Não sabia onde ficava, nem se era dele. Só repetia o nome. — Ela vira o braço para {dono} ler. É o nome da vila de {dono}. A vila que não está mais em mapa nenhum.'
      ],
      fx: [{ flag: 'mr_jamila_manga' }, { soma: 'mr_jamila_laco', v: 1 }],
      op: [
        { t: 'Perguntar para onde foi esse Vazio', ir: 'vazio' },
        { t: 'Passar o dedo sobre o bordado, sem dizer nada', ir: 'vazio' }
      ]
    },
    vazio: {
      txt: [
        '— Seguiu para Sahrim, com outra caravana. Não sei mais dele. — Jamila percebe a cara de {dono} e fica séria, o que é raro. — Era da sua vila, não era? — Ela não espera a resposta. — Então ela existe. Pelo menos aqui. — E bate de leve no braço, em cima do bordado.',
        '— Eu não sei para onde a sua vila foi — diz. — Mas sei que alguém lembrava dela até o fim. Isso eu posso dar. O resto é com você.'
      ],
      op: [
        { t: 'Pedir que ela borde o nome da vila também na sua manga', fx: [{ flag: 'mr_jamila_bordou' }], fim: true },
        { t: 'Agradecer e guardar o nome de novo, para si', fim: true }
      ]
    }
  }
});

/* --- o Oásis: devolver os nomes, e o nome que não se diz --- */
C.acao('oasis_vazios', { t: 'Procurar Jamila entre os Vazios, na beira da lagoa', cena: 'mr_jamila_oasis', se: MR_JAM_LACO.concat([{ flag: 'mr_jamila_vinculo' }, { semFlag: 'mr_jamila_oasis' }, { nivel: 5 }]), ico: 'fala' });
C.cena('mr_jamila_oasis', {
  t: 'Devolver os Nomes',
  nos: {
    ini: {
      txt: [
        'No Oásis dos Vazios, Jamila está sentada na beira da lagoa verde com um Vazio de cada lado, lendo a manga direita em voz alta, devagar, nome por nome. Quando um Vazio reconhece um nome, para de olhar para longe. Às vezes só isso. Às vezes chora.',
        '— Faltam quatrocentos e doze — diz ela, quando os vê, sem dizer olá. — Devolvi trinta e um esta lua. Um deles lembrou que tinha um irmão, e o irmão está aqui, no Oásis, há dez anos, a vinte passos dele. Os dois não se reconheceram. Agora se reconhecem. — Ela ri de nervoso e enxuga os olhos com a manga, borrando o nome de alguém.'
      ],
      fx: [{ flag: 'mr_jamila_oasis' }, { soma: 'mr_jamila_laco', v: 1 }, { missao: 'mr_jamila', etapa: 1 }],
      op: [
        { t: 'Ajudar a ler os nomes para os Vazios', teste: { per: 'persuasao', cd: 13 }, ok: 'devolve', falha: 'devolve_mal' },
        { t: 'Perguntar por que ela borrou aquele nome sem ligar', ir: 'segredo' }
      ]
    },
    devolve: {
      txt: 'Vocês leem devagar, olhando nos olhos de cada Vazio. Uma mulher reconhece o próprio nome e repete, e repete, como quem prova comida depois de muito tempo. Um homem não reconhece nada, mas segura a mão de quem leu e não solta. Jamila borda um pontinho preto ao lado de cada nome devolvido.',
      fx: [{ rep: 'povo', v: 1 }, { xp: 80 }],
      op: [
        { t: 'Perguntar a Jamila do que ela tem medo', ir: 'segredo' },
        { t: 'Ficar até o último nome da manga direita', fx: [{ dias: 1 }], ir: 'segredo' }
      ]
    },
    devolve_mal: {
      txt: 'Vocês leem depressa demais, e os nomes passam pelos Vazios como vento. Nenhum para de olhar para longe. Jamila pega o braço de vocês, com delicadeza. — Devagar. Nome é como passarinho: se você grita, ele voa.',
      op: [
        { t: 'Tentar de novo, devagar', ir: 'devolve' },
        { t: 'Perguntar a Jamila do que ela tem medo', ir: 'segredo' }
      ]
    },
    segredo: {
      txt: [
        'Jamila olha em volta, para ver se tem escriba por perto, e levanta a manga direita até o ombro. Por dentro, onde ninguém vê, há um único nome bordado em linha preta. Ela não o lê em voz alta. — Li no Arquivo de Areia, numa cartela raspada. Um nome que alguém arrancou do mundo. Não sei de quem é. Mas achei que ninguém devia ficar sem ninguém para carregar.',
        '— É o único nome proibido que eu tenho — diz, e ri de nervoso. — E eu contei para vocês. Eu conto tudo. — Ela abaixa a manga. — Em Sahrim, gravar nome proibido se paga diante do Grande Espelho. Bordar é gravar? Os escribas vão ter de decidir. Em três vias.'
      ],
      fx: [{ flag: 'mr_jamila_nome_dentro' }],
      op: [
        { t: 'Pedir que ela descosture esse nome', ir: 'descosturar' },
        { t: 'Dizer que vão guardar o segredo', ir: 'selo' }
      ]
    },
    descosturar: {
      txt: '— Não — diz Jamila, simples, sem rir. — Se eu tirar, ninguém mais carrega. — Depois, mais leve: — Mas posso fazer uma coisa por vocês, em troca de não contarem a ninguém. Eu sei imitar selo. Selo de escriba, de três vias. Abre porta em Sahrim que nem ouro abre.',
      op: [
        { t: 'Aceitar o selo falso', ir: 'selo' },
        { t: 'Recusar e insistir que ela tome cuidado', ir: 'selo' }
      ]
    },
    selo: {
      txt: 'Jamila tira do caderno três folhas, pinga lacre de uma vela, aperta com a unha um desenho que ela sabe de cor, e sopra. São três salvo-condutos perfeitos, em três vias. — Para entrar em Mil Espelhos sem pagar a taxa do olhar — diz. — Não usem os três no mesmo dia. Escriba desconfia de quem tem três vias de verdade.',
      fx: [{ flag: 'mr_jamila_selo' }, { ouro: 15 }, { log: 'Jamila das Mangas bordou um nome proibido, lido numa cartela raspada do Arquivo, por dentro da manga direita. Em Sahrim, gravar nome proibido se paga diante do Grande Espelho.' }],
      op: [
        { t: 'Guardar os papéis e se despedir', fim: true },
        { t: 'Ficar para a ceia dos Vazios', fx: [{ cura: '1d8', em: 'todos' }], fim: true }
      ]
    }
  }
});

/* --- o sinal: a Noite dos Nomes nas Paredes --- */
C.gatilho({ id: 'mr_jamila_g_sinal', se: [{ flag: 'mr_jamila_conhecido' }, { nivel: 6 }, { semFlag: 'mr_jamila_sinal' }].concat(MR_JAM_VIVO), cena: 'mr_jamila_sinal' });
C.cena('mr_jamila_sinal', {
  t: 'Os Medidores na Torre',
  nos: {
    ini: {
      txt: [
        'Um Vazio do Oásis os encontra na estrada, sozinho, sem saber como chegou. Tem um pedaço de pano costurado na palma da mão, e no pano, em letra de formiga, um recado: "Os Medidores vieram à Torre dos Copistas. Querem saber quem borda nomes. Não vou descosturar. J."',
        'Nas tavernas contam o resto: em Mil Espelhos, na última Noite dos Nomes nas Paredes, alguém escreveu nomes proibidos nos muros da avenida, nomes de cartelas raspadas. A Guarda Polida procura uma copista de mangas bordadas, porque um escriba disse que viu, por dentro de uma manga, um nome que não se diz.'
      ],
      extra: [{ se: { flag: 'mr_jamila_nome_dentro' }, txt: 'Vocês sabem que nome é esse, ou pelo menos sabem onde ele está: por dentro da manga direita, em linha preta. E sabem que Jamila conta tudo.' }],
      fx: [{ flag: 'mr_jamila_sinal' }, { missao: 'mr_jamila', etapa: 2 }, { descobre: 'm2_copistas' }, { descobre: 'm2_cisterna' }, { log: 'Os Medidores procuram em Sahrim uma copista de mangas bordadas, por um nome proibido. Jamila mandou dizer que não vai descosturar.' }],
      op: [
        { t: 'Ir à Torre dos Copistas avisá-la', ir: 'torre' },
        { t: 'Perguntar ao Vazio se ele sabe onde ela está', ir: 'vazio' }
      ]
    },
    vazio: {
      txt: 'O Vazio não sabe. Não sabe o próprio nome. Mas, quando vocês dizem "Jamila", ele sorri, aponta para a palma costurada e canta, atrasado, um verso da Canção do Caminho: "Quem pesa leve passa a ponte." Depois volta a olhar para longe.',
      op: [
        { t: 'Ir à Torre dos Copistas', ir: 'torre' },
        { t: 'Levar o Vazio de volta ao Oásis antes de seguir', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], ir: 'torre' }
      ]
    },
    torre: {
      txt: [
        'Quando a acham, na sala de cima da Torre, entre os velhos copistas, ela está copiando como se nada fosse. — Eu sei — diz, antes que falem. — Mas eles não sabem que sou eu. Só sabem que é uma copista de mangas. — Ela ri de nervoso. — Somos três na Torre. As outras duas também não vão descosturar.',
        'Vocês pedem que ela fuja. Que esconda as mangas. Que descosture o nome de dentro, só esse. Ela escuta tudo, de agulha parada. — Se eu fugir, quem lembra do caminho para os Vazios? Se eu esconder, quem carrega? — E volta a copiar. — Vou ficar quietinha. Eu não sei ficar quietinha. Mas vou tentar.'
      ],
      op: [
        { t: 'Aceitar e ficar perto, por uns dias', fx: [{ dias: 2 }], fim: true },
        { t: 'Dizer que vão voltar se precisarem', fim: true }
      ]
    }
  }
});

C.gatilho({ id: 'mr_jamila_g_preso', se: [{ flag: 'mr_jamila_sinal' }, { nivel: 7 }].concat(MR_JAM_VIVO), cena: 'mr_jamila_preso' });
C.cena('mr_jamila_preso', {
  t: 'A Copista de Mangas',
  nos: {
    ini: {
      txt: [
        'Ela não conseguiu ficar quietinha. Contam que, quando a Guarda Polida subiu à Torre dos Copistas e perguntou qual das três copistas bordava nomes proibidos, Jamila levantou a mão antes das outras duas, para elas não precisarem.',
        'Vão pesá-la em público, diante do Grande Espelho de Mil Espelhos, no dia do Tributo da lua: o coração dela contra a pena de Ashet, e o espelho levando lembranças até o prato subir. Na Memória não há pena de morte. Há coisa pior, e tem nome bonito.'
      ],
      fx: [{ flag: 'mr_jamila_preso' }, { missao: 'mr_jamila', etapa: 3 }, { log: 'Jamila das Mangas foi presa na Torre dos Copistas. Vai ser pesada em público diante do Grande Espelho de Mil Espelhos.' }],
      op: [
        { t: 'Partir para Mil Espelhos', fim: true },
        { t: 'Repetir em voz baixa os versos da Canção do Caminho, e partir', fim: true }
      ]
    }
  }
});

/* --- o martírio: a Pesagem Pública --- */
const MR_JAM_PEND = [{ flag: 'mr_jamila_preso' }, { semFlag: 'mr_jamila_morto' }, { semFlag: 'mr_jamila_salvo' }, { semFlag: 'mr_jamila_resgatado' }];
const MR_JAM_FIM = 'No fim, quando o prato do coração já subiu quase até a pena, quando não resta nada para levar, Jamila ainda diz uma palavra, baixinho, e o espelho tenta e não consegue levar: — Manhã.';
C.chegada('mil_espelhos', { cena: 'mr_jamila_pesagem', se: MR_JAM_PEND, uma: true });
C.acao('mil_espelhos', { t: 'Ir à praça do Grande Espelho no dia do Tributo', cena: 'mr_jamila_pesagem', se: MR_JAM_PEND, ico: 'caveira' });
C.cena('mr_jamila_pesagem', {
  t: 'A Pesagem Pública',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'Na praça do Grande Espelho, em Mil Espelhos, a cidade inteira se vê ao contrário. O espelho é alto como um templo e liso como água parada, e as Polidoras, de joelhos no vidro do chão, polem a base dele sem levantar os olhos, porque quem olha demais é levado.',
        'Diante do espelho está a balança: num prato, a pena de Ashet, branca, leve; no outro, um coração de barro com o nome de Jamila escrito em três vias, preso ao pulso dela por uma linha vermelha. Ela está de pé, de mãos soltas, com as mangas bordadas até o cotovelo. Não deixaram que descosturasse. Queriam que o espelho levasse tudo.',
        'Um escriba lê o crime: gravar nome proibido. Jamila escuta, cita baixinho um verso do Caminho, e faz para o escriba, pelas costas, a careta de Ubbet. Uma Polidora vê, e quase ri. Depois Jamila procura alguém na multidão.'
      ],
      extra: [{ se: { imp: 'memoria', v: 'morto' }, txt: 'O Imperador Sem Rosto não está mais no trono, e o espelho tem uma rachadura fina de canto a canto. Os Guardiões do Nome pesam assim mesmo, com mais raiva: dizem que a culpa da Queda é dos que lembram o que não devem.' }],
      op: [
        { t: 'Ficar na primeira fila, onde ela possa ver vocês', ir: 'fila' },
        { t: '[Um ano por um ano] Pagar o Tributo dela, diante do espelho', se: { flag: 'mr_jamila_lei' }, ir: 'pagar' },
        { t: 'Derrubar a balança antes que o espelho comece', ir: 'balanca' },
        { t: 'Não ficar para ver', ir: 'longe' }
      ]
    },
    fila: {
      txt: [
        'Jamila os vê. Ri de nervoso e acena com a manga. O espelho começa.',
        'Não há barulho. Só a prata que se move por dentro, devagar, como água debaixo do gelo, e o coração de barro que fica mais leve. A primeira coisa que o espelho leva são vocês: ela olha para a primeira fila com um sorriso educado, de estranha, e pergunta à Polidora mais perto quem é aquela gente. Depois leva a Torre. Depois o Oásis. Depois o próprio nome. O prato do coração sobe um dedo de cada vez.',
        'Os nomes das mangas começam a desbotar, um por um, do cotovelo para o pulso, como tinta na chuva.'
      ],
      op: [
        { t: '[Manga bordada] Erguer a manga com o seu nome, bordado por ela', se: { flag: 'mr_jamila_bordou' }, ir: 'manga' },
        { t: 'Recitar a Canção do Caminho com o nome dela no meio', se: { flag: 'mr_jamila_cancao' }, teste: { per: 'atuacao', cd: 13 }, ok: 'caminho', falha: 'caminho_meio' },
        { t: 'Gritar para ela os nomes das mangas, para o espelho não levar', ir: 'furia' },
        { t: 'Ficar em silêncio, olhando para ela até o fim', ir: 'silencio' }
      ]
    },
    manga: {
      txt: [
        'Vocês erguem os punhos das mangas, com os nomes de vocês bordados em linha azul, em letra de formiga. Jamila já não sabe quem são vocês. Mas olha a linha. Franze a testa, como quem procura uma palavra. — Esse ponto é meu — diz, espantada, para ninguém. — Eu fiz isso. Eu conheço esse ponto.',
        'E sorri. Não lembra de vocês. Lembra das próprias mãos, que é quase a mesma coisa. ' + MR_JAM_FIM
      ],
      fx: MR_JAM_MORRE.concat([{ flag: 'mr_jamila_paz' }, { log: 'Jamila das Mangas foi pesada diante do Grande Espelho. Esqueceu vocês, mas reconheceu o próprio bordado nas mangas de vocês.' }]),
      op: [
        { t: 'Baixar as mangas devagar', ir: 'polidora' },
        { t: 'Continuar com os punhos erguidos', ir: 'polidora' }
      ]
    },
    caminho: {
      txt: [
        'Vocês cantam a Canção do Caminho, alto, na praça onde é proibido cantar durante o Tributo, e no meio do verso da ponte põem o nome dela: "Jamila não roubou o nome de ninguém. Jamila não pesou a balança com o dedo." A Guarda Polida avança, e a multidão, sem querer, fecha o caminho. Uns Vazios que vieram de longe cantam junto, atrasados.',
        'Jamila ouve. O espelho já levou quase tudo, mas o nome volta, pela canção, mais depressa do que a prata consegue levar. Ela repete o próprio nome, baixinho, sorrindo, como quem prova comida depois de muito tempo. Morre lembrando. ' + MR_JAM_FIM
      ],
      fx: MR_JAM_MORRE.concat([{ flag: 'mr_jamila_paz' }, { flag: 'mr_jamila_lembrou' }, { log: 'Jamila das Mangas foi pesada diante do Grande Espelho, e morreu lembrando o próprio nome, que vocês cantaram na Canção do Caminho.' }]),
      op: [
        { t: 'Cantar até a Guarda chegar', ir: 'polidora' },
        { t: 'Calar e olhar para ela', ir: 'polidora' }
      ]
    },
    caminho_meio: {
      txt: 'A voz falha no meio do verso, e a Guarda Polida cala vocês com o cabo das cimitarras. Mas Jamila ouviu o começo. Ela olha para vocês sem saber quem são e repete, baixinho, a única palavra que ouviu inteira: o próprio nome. ' + MR_JAM_FIM,
      fx: MR_JAM_MORRE.concat([{ flag: 'mr_jamila_paz' }, { dano: '1d6', t: 'cont', em: 'todos' }, { log: 'Jamila das Mangas foi pesada diante do Grande Espelho. Ouviu o próprio nome na canção que a Guarda calou.' }]),
      op: [
        { t: 'Levantar do chão da praça', ir: 'polidora' },
        { t: 'Ficar de joelhos no vidro, como as Polidoras', ir: 'polidora' }
      ]
    },
    furia: {
      txt: [
        'Vocês gritam os nomes que lembram das mangas dela: o da mãe do velho de Sahrim, o da filha da mulher muda, o da vila de alguém. Jamila ouve, e alguma coisa nela acorda, com raiva. Arranca a linha vermelha do pulso e grita também, os nomes das mangas, um atrás do outro, o mais alto que pode, de cara para o espelho, até a voz rachar, até a Guarda Polida a segurar pelos braços.',
        'Não para de gritar enquanto o espelho leva. Grita os nomes que ainda tem, e depois grita os que já não tem, sem saber de quem são. ' + MR_JAM_FIM
      ],
      fx: MR_JAM_MORRE.concat([{ flag: 'mr_jamila_furia' }, { log: 'Jamila das Mangas foi pesada diante do Grande Espelho gritando os nomes das mangas, em fúria, até o fim.' }]),
      op: [
        { t: 'Continuar gritando os nomes com ela', ir: 'polidora' },
        { t: 'Calar de repente, sem conseguir mais', ir: 'polidora' }
      ]
    },
    silencio: {
      txt: 'Vocês não dizem nada. Ficam ali, na primeira fila, olhando para ela, para que ela tenha onde pôr os olhos mesmo sem saber de quem são. Ela põe. Olha para vocês o tempo todo, com curiosidade, quase com carinho, como se tentasse lembrar de onde conhece aquelas caras. ' + MR_JAM_FIM,
      fx: MR_JAM_MORRE.concat([{ flag: 'mr_jamila_paz' }, { log: 'Jamila das Mangas foi pesada diante do Grande Espelho, olhando para vocês sem saber quem eram.' }]),
      op: [
        { t: 'Ficar até a praça esvaziar', ir: 'polidora' },
        { t: 'Sair antes que levem o corpo', ir: 'polidora' }
      ]
    },
    polidora: {
      txt: [
        'O escriba registra o resultado em três vias: apagada. Pela lei, o apagado é um Vazio, um bem sem dono, e o bem sem dono teimoso vai para a Cisterna dos Teimosos. Levam Jamila pela mão, mansa, de mangas desbotadas. Ela vai olhando tudo com olhos claros, como quem chega a uma cidade pela primeira vez.',
        'Na base do espelho, uma Polidora para de polir. Fica de joelhos no vidro, de pano na mão, parada, e não recomeça quando a Guarda manda. Não recomeça nunca mais.',
        'Naquela noite, contam os guardas da Cisterna, Jamila morreu. Sem barulho, sem dor que alguém visse, gentil como um copo vazio.'
      ],
      op: [
        { t: 'Ir à Cisterna buscar o corpo', cena: 'mr_jamila_paredes' },
        { t: 'Procurar os copistas da Torre', cena: 'mr_jamila_paredes' }
      ]
    },
    pagar: {
      txt: [
        'Vocês atravessam a praça até a balança e dizem ao escriba a lei velha: um ano por um ano. O escriba arregala os olhos. Procura no rolo, procura no outro, acha, lê, e empalidece: vale. Quem paga o Tributo de outro, diante do espelho, com lembranças próprias, paga a pena dele também, se o espelho aceitar.',
        'O espelho aceita. A prata se move por dentro e olha para vocês, e é como olhar para baixo de uma ponte muito alta. Jamila, de pé ao lado da balança, não entende o que vocês estão fazendo. — Não — diz, sem saber por que diz.'
      ],
      op: [
        { t: 'Um paga sozinho, até o prato parar', teste: { sv: 'sab', cd: 12, quem: 'escolher' }, ok: 'pago', falha: 'pago', okFx: [{ dom: 'mr_lembranca_paga', em: 'ator' }], falhaFx: [{ dom: 'mr_lembranca_paga', em: 'ator' }, { cond: 'esquecido', em: 'ator' }] },
        { t: 'Todos pagam juntos, um pouco de cada um', fx: [{ dom: 'mr_lembranca_paga', em: 'todos' }], ir: 'pago' },
        { t: 'Recuar antes do espelho', ir: 'fila' }
      ]
    },
    pago: {
      txt: [
        'O espelho leva. Não o que vocês escolhem: o que ele escolhe. Uma rua de infância, um rosto, o som de uma voz, o motivo de uma promessa. Quem paga sente o lugar onde aquilo estava ficar liso e frio, como uma pedra lavada pelo mar. O prato do coração de Jamila para de subir. Fica parado no meio, nem leve, nem pesado.',
        'O escriba registra em três vias: Tributo pago por terceiros. A pena está cumprida. Mas o espelho já tinha começado, e o que levou de Jamila não devolve. Ela olha para vocês com olhos claros de Vazio, sorrindo, educada. Não lembra de ninguém. Nem de si.',
        'Antes de a Guarda a soltar, ela puxa a agulha do colarinho, por hábito, sem saber por quê. Olha para a agulha. Olha para as próprias mangas desbotadas. E pergunta, a quem estiver mais perto: — Como é o seu nome? Posso anotar?'
      ],
      fx: [{ flag: 'mr_jamila_salvo' }, { flag: 'mr_jamila_testemunha' }, { rep: 'memoria', v: -2 }, { soma: 'mr_alva', v: 2 }, { missao: 'mr_jamila', fim: 'concluida' }, { xp: 400 }, { log: 'Vocês pagaram ao Grande Espelho o Tributo de Jamila, com lembranças próprias, pela lei "um ano por um ano". Ela vive, sem lembrar de ninguém.' }],
      op: [
        { t: 'Dizer o seu nome, devagar, para ela bordar', fim: true },
        { t: 'Levá-la pela mão até a Torre dos Copistas', fim: true },
        { t: 'Não conseguir dizer nada', fim: true }
      ]
    },
    balanca: {
      txt: 'Vocês avançam pela praça e chutam a balança antes da primeira volta da prata. O coração de barro rola pelo vidro do chão e racha. A Guarda Polida vem de todos os lados, de couraças tão polidas que vocês lutam contra o próprio rosto.',
      op: [
        { t: 'Lutar até Jamila', luta: { inim: [['mr_guarda_espelho', 3]], ok: 'tirada', fuga: 'fila', derrota: 'expulsos', titulo: 'A Guarda Polida' } },
        { t: 'Recuar para a multidão', ir: 'fila' }
      ]
    },
    tirada: {
      txt: 'Vocês a arrancam da praça pela mão, por ruas de espelho onde cada esquina mostra vocês fugindo ao contrário. Ela corre junto, obediente. Mas o espelho já tinha começado antes de a balança cair, e corre mais depressa que vocês. A cada rua, ela pergunta de novo quem vocês são.',
      fx: [{ flag: 'mr_jamila_resgatado' }, { flag: 'mr_jamila_testemunha' }, { rep: 'memoria', v: -1 }],
      op: [
        { t: 'Esconder-se num beco até a noite', cena: 'mr_jamila_beco' },
        { t: 'Correr até não aguentar mais, e parar num beco', cena: 'mr_jamila_beco' }
      ]
    },
    expulsos: {
      txt: [
        'Vocês acordam fora dos portões de Mil Espelhos, no fim da tarde, com o próprio sangue seco no rosto. Ninguém os prendeu: quem luta contra a Guarda Polida e perde é castigado com o que viu. E vocês viram, antes de cair, o espelho começar.',
        'De noite, um velho copista da Torre sai pelo portão dos fundos e vem até vocês, de mangas lisas. — Ela foi para a Cisterna dos Teimosos — diz. — E morreu lá, agora há pouco, gentil como um copo vazio. No fim disse uma palavra que o espelho não levou. Manhã.'
      ],
      fx: MR_JAM_MORRE.concat([{ flag: 'mr_jamila_paz' }, { log: 'Jamila das Mangas foi pesada diante do Grande Espelho e morreu na Cisterna dos Teimosos. A Guarda Polida derrubou vocês antes do fim.' }]),
      op: [
        { t: 'Ir com o copista buscar o corpo', cena: 'mr_jamila_paredes' },
        { t: 'Ficar sentado na poeira do portão', cena: 'mr_jamila_paredes' }
      ]
    },
    longe: {
      txt: 'Vocês saem da praça do Grande Espelho antes da primeira volta da prata, pelas ruas de vidro onde cada esquina mostra vocês indo embora. Ninguém percebe. Mil Espelhos é feita para ninguém perceber quem some.',
      fx: [{ flag: 'mr_jamila_morto' }, { soma: 'mr_mortos', v: 1 }, { missao: 'mr_jamila', etapa: 4 }, { log: 'Jamila das Mangas foi pesada diante do Grande Espelho e morreu na Cisterna dos Teimosos. Vocês não ficaram para ver.' }],
      op: [
        { t: 'Voltar à noite e procurar os copistas', cena: 'mr_jamila_paredes' },
        { t: 'Sair da cidade', fim: true }
      ]
    }
  }
});

/* --- a tirada à força: o beco --- */
C.cena('mr_jamila_beco', {
  t: 'O Beco dos Espelhos Quebrados',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'O beco é de espelhos velhos, rachados, que ninguém pole mais. Jamila senta no chão com as costas na parede e olha para as próprias mangas, desbotadas até o pulso. Restam três nomes, no punho, já claros. Ela não sabe de quem são.',
        '— Quem sou eu? — pergunta, sem medo, com curiosidade. — Vocês sabem? Parece que vocês sabem.'
      ],
      op: [
        { t: 'Contar quem ela é: a copista que carregava os nomes de quem esqueceu', ir: 'conta' },
        { t: 'Cantar para ela a Canção do Caminho', ir: 'conta' }
      ]
    },
    conta: {
      txt: [
        'Ela escuta tudo, de olhos claros, como quem escuta uma história bonita sobre outra pessoa. Quando vocês terminam, ela sorri. — Que moça boa — diz. — Gostaria de ter conhecido. — E, sem saber por quê, puxa a agulha do colarinho e borda um ponto pequeno, torto, no punho da manga de quem está mais perto. Não é letra. É só um ponto.',
        'Depois encosta a cabeça na parede de espelho velho e diz, muito baixo, a única palavra que ficou: — Manhã. — E não diz mais nada, gentil como um copo vazio.'
      ],
      fx: MR_JAM_MORRE.concat([{ flag: 'mr_jamila_paz' }, { log: 'Jamila das Mangas morreu num beco de Mil Espelhos, nos braços de vocês, meio apagada pelo espelho. A última palavra foi manhã.' }]),
      op: [
        { t: 'Ficar com ela até o dia clarear', cena: 'mr_jamila_paredes' },
        { t: 'Levá-la nos braços até a Torre dos Copistas', cena: 'mr_jamila_paredes' }
      ]
    }
  }
});

/* --- o salvo: os nomes bordados do zero --- */
C.acao('m2_copistas', { t: 'Visitar a copista que borda do zero', cena: 'mr_jamila_do_zero', se: [{ flag: 'mr_jamila_salvo' }, { semFlag: 'mr_jamila_visitada' }], ico: 'fala' });
C.acao('oasis_vazios', { t: 'Visitar a copista que borda do zero', cena: 'mr_jamila_do_zero', se: [{ flag: 'mr_jamila_salvo' }, { semFlag: 'mr_jamila_visitada' }], ico: 'fala' });
C.cena('mr_jamila_do_zero', {
  t: 'Do Zero',
  nos: {
    ini: {
      txt: [
        'Jamila mora agora no Oásis dos Vazios, entre os Vazios, e é um deles: não lembra o próprio nome antes de alguém dizer de manhã. Os velhos copistas da Torre vêm toda lua e dizem. Ela anota.',
        'Mas as mãos lembram. As mangas novas, que alguém costurou para ela, já estão bordadas até o meio do antebraço. Não com nomes de quem esqueceu: com os nomes de quem a salvou. Os de vocês. Ela não sabe por que bordou esses primeiro. Diz que foi o primeiro que alguém disse a ela, devagar, depois do espelho.',
        'Quando vocês chegam, ela levanta os olhos claros, educada, curiosa, e pergunta: — Como é o seu nome? Posso anotar?'
      ],
      fx: [{ flag: 'mr_jamila_visitada' }, { xp: 100 }],
      op: [
        { t: 'Dizer o nome, devagar', ir: 'manga' },
        { t: 'Dizer o nome dela, primeiro', ir: 'manga' }
      ]
    },
    manga: {
      txt: 'Ela borda, depressa, em letra de formiga, sem errar um ponto, e depois vira o braço para vocês verem: o nome de vocês já estava lá, bordado antes, mais em cima. Agora está duas vezes. Ela ri de nervoso, sem saber de quê, e faz, pelas costas de um escriba de passagem, uma careta horrível.',
      op: [
        { t: 'Rir com ela', fim: true },
        { t: 'Ficar o dia inteiro dizendo nomes para ela bordar', fx: [{ dias: 1 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

/* --- depois: os nomes nas paredes --- */
C.acao('oasis_vazios', { t: 'Ir à cova sem placa na beira do vidro', cena: 'mr_jamila_paredes', se: [{ flag: 'mr_jamila_morto' }, { flag: 'mr_jamila_conhecido' }, { semFlag: 'mr_jamila_luto' }], ico: 'caveira' });
C.cena('mr_jamila_paredes', {
  t: 'Os Nomes nas Paredes',
  trilha: 'luto',
  nos: {
    ini: {
      txt: [
        'Em Sahrim, todo morto precisa de recibo para ser enterrado, e bem sem dono não tem recibo. Os velhos copistas da Torre falsificam um, perfeito, em três vias, com o selo que Jamila ensinou a imitar. Tiram o corpo da Cisterna dos Teimosos numa carroça de cântaros e levam para o Oásis dos Vazios, onde ninguém registra ninguém.',
        'Enterram Jamila na beira do vidro, de costas, de mãos cruzadas, com as mangas desbotadas. Os Vazios do Oásis vêm, todos, sem saber bem por quê, e ficam em volta da cova olhando para longe. Um deles canta, atrasado, um verso da Canção do Caminho.'
      ],
      extra: [
        { se: { flag: 'mr_jamila_lembrou' }, txt: 'Os copistas dizem que ela morreu lembrando o próprio nome. Dizem isso como quem diz que ela ganhou.' },
        { se: { flag: 'mr_jamila_furia' }, txt: 'Os copistas contam que, no dia seguinte à pesagem, a Guarda Polida raspou as paredes da praça, porque os nomes que ela gritou ficaram ecoando nos espelhos.' },
        { se: { semFlag: 'mr_jamila_testemunha' }, txt: 'Os velhos copistas não perguntam onde vocês estavam. Abrem espaço na beira da cova, como se vocês fossem da Torre.' }
      ],
      fx: [{ flag: 'mr_jamila_luto' }, { missao: 'mr_jamila', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Dizer o nome dela em voz alta, para os Vazios ouvirem', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'reliquia' },
        { t: 'Cantar a Canção do Caminho com o nome dela no meio', ir: 'reliquia' }
      ]
    },
    reliquia: {
      txt: [
        'O mais velho dos copistas corta, com uma tesoura de papel, um pedaço da manga dela, do punho, onde a linha ainda não desbotou de todo, e entrega a vocês. Nele, em letra de formiga, há um nome. É o de vocês, se ela bordou; ou o de alguém que esqueceu, se não bordou. — Ela ia querer que alguém carregasse — diz o velho.',
        'Os copistas contam o que vai acontecer na próxima Noite dos Nomes nas Paredes: em Mil Espelhos, alguém vai escrever um nome nos muros da avenida. Um só. Mil vezes. Já tem gente de mais de uma rua disposta. A Guarda Polida não vai dar conta de raspar.'
      ],
      op: [
        { t: 'Costurar o pedaço de manga no próprio punho', fx: [{ dom: 'mr_dom_nome', em: 'escolher' }], ir: 'olho' },
        { t: 'Deixar o pedaço de manga na cova', fx: [{ soma: 'mr_alva', v: 1 }], ir: 'olho' }
      ]
    },
    olho: {
      txt: [
        'Antes do fim da tarde chega ao Oásis uma mulher de túnica dourada, com olhos de ouro pintados sobre as pálpebras, e se ajoelha na beira da cova sem pedir licença. — A palavra que ela disse no espelho — diz, encantada. — Manhã. Ela viu o segundo sol, o dourado, o que vem do lado do centro do mundo. A Testemunha a pesou e a achou leve. Ela é nossa.',
        'Os Vazios olham para a mulher dourada do jeito que olham para tudo. Os copistas olham para vocês.'
      ],
      op: [
        { t: 'Dizer que a manhã dela não é dourada, e não pesa ninguém', teste: { per: 'religiao', cd: 14 }, ok: 'negado', falha: 'sorri' },
        { t: 'Pedir que ela saia, que ali é chão de quem não registra ninguém', ir: 'negado' },
        { t: 'Deixá-la rezar: os Vazios não se importam', fx: [{ flag: 'mr_jamila_pintado' }], ir: 'reza' }
      ]
    },
    negado: {
      txt: '— A manhã dela não pesa ninguém — diz {ator}. — Não cobra nada. Não pinta olho. — A mulher dourada inclina a cabeça, sem entender, e levanta. Antes de ir, olha para a cova e diz, quase triste: — Então ela vai ficar sozinha. — Um Vazio, do nada, responde: — Não vai. — E volta a olhar para longe.',
      fx: [{ flag: 'mr_jamila_negado' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Ficar até a mulher sumir no vidro', ir: 'fim' },
        { t: 'Agradecer ao Vazio que respondeu', ir: 'fim' }
      ]
    },
    sorri: {
      txt: 'A mulher dourada escuta com um sorriso paciente, como quem escuta criança. — A Testemunha vê você também — diz, e não vai embora. Só quando os copistas da Torre sentam no chão em volta da cova, de mangas arregaçadas, ela levanta, agradece e some no vidro.',
      fx: [{ flag: 'mr_jamila_negado' }],
      op: [
        { t: 'Sentar com os copistas', ir: 'fim' },
        { t: 'Olhar para o leste, para onde ela foi', ir: 'fim' }
      ]
    },
    reza: {
      txt: 'A mulher reza muito tempo, três notas iguais, e antes de ir passa o dedo dourado na terra da cova, como quem pinta um olho no chão. Os Vazios olham o olho de ouro na areia. Um deles, de noite, apaga com o pé, sem saber por quê.',
      op: [
        { t: 'Agradecer ao Vazio que apagou', fx: [{ limpa: 'mr_jamila_pintado' }, { flag: 'mr_jamila_negado' }], ir: 'fim' },
        { t: 'Deixar como está', ir: 'fim' }
      ]
    },
    fim: {
      txt: 'Na volta para a estrada, um Vazio da caravana segue vocês por um bom pedaço, calado, e na hora da despedida estende a mão, aberta. Na palma, alguém bordou com linha preta, num pedaço de pano costurado na pele, uma palavra só, em letra de formiga. Vocês não precisam ler para saber qual é.',
      op: [
        { t: 'Apertar a mão dele', fim: true },
        { t: 'Dizer a palavra em voz alta', fim: true },
        { t: 'Seguir sem conseguir dizer nada', fim: true }
      ]
    }
  }
});

C.rumor({ reg: ['sahrim', 'cinzal', 'terra_magra'], txt: 'Em Mil Espelhos pesaram em público uma copista de mangas bordadas, e o espelho levou tudo dela, menos uma palavra. Uma Polidora parou de polir no meio do Tributo e nunca mais recomeçou.', se: { flag: 'mr_jamila_morto' } });
C.rumor({ reg: 'sahrim', txt: 'Na última Noite dos Nomes nas Paredes, um nome só apareceu nos muros da avenida dos espelhos, mil vezes, em letra miúda, de formiga. A Guarda Polida raspou durante três dias. Na quarta noite, apareceu de novo.', se: [{ flag: 'mr_jamila_morto' }, { flag: 'mr_jamila_luto' }] });

mrFora('jamila', {
  reg: 'sahrim', prazo: 9, pron: 'ela', lugar_n: 'o Oásis dos Vazios',
  longe: [{ nivel: 8 }],
  longe_t: 'A Palavra que o Espelho Não Levou',
  longe_txt: [
    'Num poço de caravana, uma vendedora de tâmaras de Sahrim conta que em Mil Espelhos pesaram em público uma copista que bordava nomes nas mangas. O espelho levou tudo: os amigos, a casa, o nome, os nomes das mangas, que desbotaram como tinta na chuva.',
    '— Tudo menos uma palavra — diz a vendedora. — No fim ela disse uma palavra, e o espelho não conseguiu levar. Manhã. Ela disse manhã. Uma Polidora parou de polir ali mesmo.'
  ],
  longe_log: 'Contaram que em Mil Espelhos pesaram uma copista de mangas bordadas, e que o espelho não conseguiu levar a última palavra dela.',
  noticia_t: 'A Palma Costurada',
  noticia_txt: [
    'O Vazio chega sozinho, sem saber como chegou, de mão estendida. Na palma, num pedaço de pano costurado, em letra de formiga, alguém da Torre escreveu.',
    '"Pesaram Jamila diante do Grande Espelho. Ela procurou vocês na praça antes de o espelho começar. Depois esqueceu que procurava. No fim disse manhã, e o espelho não levou. Morreu na Cisterna, à noite, gentil como um copo vazio."'
  ],
  noticia_log: 'Jamila das Mangas foi pesada diante do Grande Espelho e morreu na Cisterna dos Teimosos. Vocês não chegaram a tempo.',
  depois_txt: 'Embaixo, menor: "Está no Oásis dos Vazios, na beira do vidro. Os Vazios cuidam."',
  rumor: 'Em Sahrim, contam de uma copista que o Grande Espelho apagou inteira, menos uma palavra. Os copistas da Torre não dizem que palavra foi. Dizem que todo mundo sabe.'
});
