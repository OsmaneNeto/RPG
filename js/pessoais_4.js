/* Crônicas de Vaelmor — missões pessoais dos vínculos (parte 4: irmão). */
'use strict';
C.arquivo('pessoais');

/* ==================== IRMÃO: "Protejo um irmão mais novo que não sabe o perigo que corre." ==================== */

C.missao('p_irmao', {
  n: 'O Frio nas Mãos', tipo: 'pessoal', vinculo: 'irmao', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Proteger o irmão mais novo de um perigo que ele não conhece: ele morreu no rio, anos atrás, e voltou sem saber.',
  etapas: [
    'No Charco dos Juncos, visitar o irmão na oficina dos pescadores de ossos.',
    'Ir à Paliçada de Vigia, em Durnhal, onde o irmão foi se alistar e deixou a gota de sangue para registro (nível 4).',
    'Ir sem companhia ao Bosque dos Enforcados, em Aelvarin, onde um sacerdote da Seiva esquenta quem está frio (nível 6).',
    'Subir a Último Fogo, no Ermo Branco, onde o irmão foi se esconder (nível 8).'
  ]
});

C.pnj('p_tula', { n: 'Mestra Tula Remelga', desc: 'Halfling pescadora de mortos do Charco dos Juncos. Braço de estivador, coração mole.' });
C.pnj('p_biel', { n: 'Biel', desc: 'Aprendiz de Tula, de dezenove anos e um olho doente. Denunciou o irmão do herói por dez pratas.' });
C.pnj('p_brack', { n: 'Sargento Wenzel Brack', desc: 'Registrador da Paliçada de Vigia. Não ganha nada com nada. O livro é o livro.' });
C.pnj('p_irethil', { n: 'Irethil Folha-Lenta', desc: 'Sacerdote da Seiva que põe anos dentro de quem está frio, na borda do Bosque dos Enforcados.' });
C.pnj('p_magna', { n: 'Inquisidora Magna Vell', desc: 'Inquisidora de Ferro que caça retornados que pensam. Odeia a mentira mais do que os mortos.' });

C.efeito('p_mao_ombro', { n: 'Mão no Ombro', d: '+1 na CA e vantagem em Percepção. Você aprendeu a dormir com um olho aberto.', ca: 1, vantPer: ['percepcao'] });

C.acao('charco_juncos', { t: 'Visitar o irmão na oficina de Mestra Tula', cena: 'p_irmao_1', vinculo: 'irmao', se: { pessoal: 0, nivel: 2 }, ico: 'fala' });
C.acao('palicada', { t: 'Perguntar pelo recruta da gota preta', cena: 'p_irmao_2', vinculo: 'irmao', se: { pessoal: 1, nivel: 4 }, ico: 'porta' });
C.acao('bosque_enforcados', { t: 'Seguir a trilha do bilhete do irmão', cena: 'p_irmao_3', vinculo: 'irmao', se: { pessoal: 2, nivel: 6 }, solo: true, ico: 'olho' });
C.acao('ultimo_fogo', { t: 'Procurar o irmão entre os que racham lenha', cena: 'p_irmao_4', vinculo: 'irmao', se: { pessoal: 3, nivel: 8 }, ico: 'fala' });
C.rumor({ reg: 'brumafunda', txt: 'No Charco dos Juncos, um aprendiz jura que os mortos do pântano passam reto por um dos pescadores, como se fosse parente.' });

C.cena('p_irmao_1', {
  t: 'Sangue Lento',
  nos: {
    ini: {
      txt: [
        'O Charco dos Juncos é uma aldeia de palafitas onde os halflings pescam mortos com arpão e vendem os ossos para os alquimistas. É o lugar mais alegre de Brumafunda, e isso diz muito sobre Brumafunda.',
        'Seu irmão, o Caçula, trabalha aqui há um ano, na oficina de Mestra Tula Remelga. Quando vê {dono}, larga o arpão e corre pela passarela de tábuas, rindo, de cabelo molhado de charco. Abraça forte. As mãos dele são frias. Sempre são.',
        'Ele tem dezoito anos, fala sem parar e quer ir para a guerra. — A Paliçada de Vigia está pagando soldo e bota nova para quem se alistar. Bota nova! — Ele não sabe de nada. Não sabe do rio de quatro invernos atrás, do tempo que ficou embaixo do gelo, de quanto tempo não respirou nos braços de {dono} antes de abrir os olhos. Ninguém nunca contou a ele. Ninguém nunca contou a ninguém.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Ele cumprimenta os companheiros de {dono} um por um, apertando a mão. Mais de um deles disfarça o arrepio.' }],
      fx: [{ missao: 'p_irmao', etapa: 0 }],
      op: [
        { t: 'Perguntar a Tula como ele tem se saído', ir: 'tula' },
        { t: 'Dizer a ele que guerra não é lugar para ele', fx: [{ flag: 'p_irmao_proibiu' }], ir: 'tula' },
        { t: 'Olhar as mãos dele de perto, sem ele perceber', teste: { per: 'medicina', cd: 12 }, ok: 'tula', falha: 'tula', okFx: [{ flag: 'p_irmao_viu' }] }
      ]
    },
    tula: {
      txt: [
        'Mestra Tula Remelga tem um metro de altura e o braço de um estivador. Puxa {dono} para dentro da oficina, entre ossos lavados e pendurados como roupa no varal, e fecha a porta.',
        '— Eu sei o que ele é — diz, sem rodeio. — Pesco frio há quarenta anos. Ele não sua, não cansa, não sangra direito. Mas é o melhor arpão que eu já tive e é bom menino. Não é problema meu.',
        'Ela baixa a voz. — O problema é o Biel, o outro aprendiz. Viu seu irmão se cortar semana passada e o sangue sair preto e devagar, como mel. Ontem foi até o posto da patrulha de Ferro, na estrada. Retornado que se finge de vivo vale dez pratas de recompensa. A patrulha vem amanhã.'
      ],
      extra: [{ se: { flag: 'p_irmao_viu' }, txt: '{dono} já sabia antes que ela falasse: as unhas dele estão azuladas na raiz, e há um corte no polegar que não fechou nem inflamou. Só ficou lá, aberto, limpo, como corte em carne de açougue.' }],
      op: [
        { t: 'Ir atrás de Biel agora', ir: 'biel' },
        { t: 'Pedir a Tula que esconda seu irmão quando a patrulha vier', fx: [{ flag: 'p_irmao_tula' }], ir: 'biel' }
      ]
    },
    biel: {
      txt: [
        'Biel é um halfling magro de dezenove anos, com um olho meio fechado de uma infecção antiga. Está consertando rede na ponta da passarela e não foge quando vê {dono} chegar. Só aperta a agulha.',
        '— Ele é morto — diz, antes de qualquer pergunta. — Todo mundo sabe e ninguém fala. A mestra gosta mais dele porque ele não cansa. Eu canso. Eu sou vivo e canso, e ela me paga menos. — A voz treme. — Dez pratas. Com dez pratas eu compro remédio para o olho.'
      ],
      op: [
        { t: 'Pagar as dez pratas para ele retirar a denúncia (1 po)', se: { ouro: 1 }, mostrar: 'Falta dinheiro.', fx: [{ ouro: -1 }, { flag: 'p_irmao_biel_pago' }], ir: 'pesca' },
        { t: 'Ameaçar Biel até ele correr para retirar a denúncia', teste: { per: 'intimidacao', cd: 12 }, ok: 'pesca', falha: 'pesca', okFx: [{ flag: 'p_irmao_biel_medo' }], falhaFx: [{ flag: 'p_irmao_biel_firme' }] },
        { t: 'Empurrar Biel no charco e deixar os mortos decidirem', fx: [{ trevas: 2, em: 'dono' }, { flag: 'p_irmao_biel_morto' }], ir: 'pesca' },
        { t: '[Clérigo ou Paladino] Curar o olho dele', se: { ou: [{ classe: 'clerigo' }, { classe: 'paladino' }] }, fx: [{ flag: 'p_irmao_biel_curado' }, { rep: 'povo', v: 1 }], ir: 'pesca' }
      ]
    },
    pesca: {
      txt: [
        'À noite o charco sobe. É hora de pesca. Os halflings acendem lanternas nas palafitas e esperam de arpão na mão as cabeças que começam a aparecer entre os juncos: mortos do pântano, inchados, devagar, subindo para a luz como mariposas.',
        'Seu irmão está na ponta da passarela, rindo, de arpão erguido. Um morto sobe bem do lado dele, agarra a beira da tábua, levanta a cabeça... e para. Olha para o Caçula de perto, como quem olha um parente, e passa reto. Vai atrás do halfling seguinte.',
        'Três pescadores viram. Ninguém diz nada. Por enquanto.'
      ],
      extra: [{ se: { flag: 'p_irmao_biel_morto' }, txt: 'Entre as cabeças que sobem dos juncos, uma tem um olho meio fechado.' }],
      op: [
        { t: 'Defender a passarela junto com os pescadores', luta: { inim: [['inquieto', 4]], ok: 'final' } },
        { t: 'Puxar seu irmão para dentro antes que mais gente veja', fx: [{ flag: 'p_irmao_escondido' }], ir: 'final' },
        { t: 'Gritar que o morto escorregou, para todo mundo ouvir', teste: { per: 'enganacao', cd: 13 }, ok: 'final', falha: 'final', falhaFx: [{ flag: 'p_irmao_visto' }] }
      ]
    },
    final: {
      txt: [
        'De manhã, a patrulha de Ferro não vem, ou vem e vai embora de mãos vazias. Mas seu irmão já decidiu. Está na beira da estrada com uma trouxa nas costas, esperando o recrutador da Paliçada de Vigia.',
        '— Bota nova — diz, rindo, e depois fica sério. — Você acha que eu não vejo como as pessoas me olham? Lá ninguém me conhece. Lá eu começo de novo.',
        'Na Paliçada de Vigia, todo viajante deixa uma gota de sangue para registro. Ele não sabe o que isso significa. {dono} sabe.'
      ],
      extra: [
        { se: { flag: 'p_irmao_proibiu' }, txt: '{dono} proibiu. Ele foi assim mesmo, de madrugada, pela janela, como fazia quando era pequeno.' },
        { se: { flag: 'p_irmao_biel_firme' }, txt: 'Biel não retirou a denúncia. A patrulha levou o nome do seu irmão no livro, e o livro vai chegar à Paliçada antes dele.' },
        { se: { flag: 'p_irmao_biel_curado' }, txt: 'Biel acordou enxergando com os dois olhos. Ficou na porta da oficina olhando para o seu irmão, sem saber o que dizer. Não disse nada à patrulha.' },
        { se: { flag: 'p_irmao_visto' }, txt: 'Os pescadores agora sabem. Tula disse que ele pode voltar quando quiser. Ninguém mais disse isso.' }
      ],
      fx: [{ pessoal: 1 }, { missao: 'p_irmao', etapa: 1 }, { xp: 200 }, { log: 'O irmão de {dono} foi se alistar na Paliçada de Vigia, onde se paga pedágio de sangue.' }],
      op: [
        { t: 'Ir atrás dele pela estrada de Durnhal', fim: true },
        { t: 'Dar a ele o seu manto, para o frio que ele não sente', fim: true },
        { t: 'Contar a verdade a Tula, para mais alguém saber', fx: [{ flag: 'p_irmao_tula_sabe' }], fim: true }
      ]
    }
  }
});

C.cena('p_irmao_2', {
  t: 'A Gota para Registro',
  nos: {
    ini: {
      txt: [
        'A Paliçada de Vigia fecha a estrada do sul com um muro de troncos apontados e uma guarita de pedra. Todo viajante para numa mesa onde um soldado espeta o dedo com uma agulha, pinga uma gota num frasquinho, escreve o nome num livro e arquiva o frasco numa estante. Pedágio de sangue, para registro. Ninguém pergunta para que serve o registro.',
        'Na estante, um frasco está separado dos outros, num pires. A gota dentro dele é preta e não escorreu: ficou parada no fundo, redonda, como conta de rosário.',
        'O Sargento Wenzel Brack, um homem quadrado de bigode branco, vê {dono} olhando o pires. — Parente seu? Chegou para se alistar. Está na cela. A inquisidora Magna Vell passa aqui amanhã cedo e decide. — Ele dá de ombros. — Eu só registro.'
      ],
      extra: [
        { se: { grupo: [2, 6] }, txt: 'O soldado da agulha já espera os companheiros de {dono} com a mão estendida. Ninguém passa da mesa sem deixar a gota.' },
        { se: { flag: 'p_irmao_biel_firme' }, txt: 'O nome do seu irmão já estava no livro antes de ele chegar, com outra letra: denúncia do posto de patrulha de Brumafunda.' }
      ],
      op: [
        { t: 'Pedir para ver o irmão', ir: 'cela' },
        { t: 'Conversar com o sargento sobre a gota preta', ir: 'brack' },
        { t: '[Soldado de Durnhal] Mostrar a insígnia e pedir a custódia do preso', se: { antecedente: 'soldado' }, fx: [{ flag: 'p_irmao_patente' }], ir: 'brack' }
      ]
    },
    cela: {
      txt: [
        'A cela é um buraco de pedra com palha no chão. Seu irmão está sentado num canto, abraçando os joelhos. Não treme. Nunca treme. Mas a voz sai rachada.',
        '— O sargento disse que meu sangue é de morto. Que eu morri e voltei e não sei. — Ele ri, e o riso morre no meio. — É mentira, né? Fala que é mentira. Você estava lá quando eu caí no rio. Você me tirou. Você sabe.'
      ],
      op: [
        { t: 'Contar a verdade: ele não respirava quando saiu do rio', fx: [{ flag: 'p_irmao_sabe' }], ir: 'brack' },
        { t: 'Mentir: é doença do sangue, coisa de família, tem cura', fx: [{ flag: 'p_irmao_mentira' }], ir: 'brack' },
        { t: 'Não responder e segurar a mão fria dele', ir: 'brack' }
      ]
    },
    brack: {
      txt: [
        'Brack tira o pires da estante e gira a gota preta contra a luz. — Já vi três assim. Um padre, uma lavadeira e um menino de recado. A inquisidora queimou os três na praça da Forca Alta. Não foi crueldade: ela é honesta. Retornado com cabeça é o pior tipo, segundo ela. Os outros mortos só andam. Esses mentem.',
        '— Eu não ganho nada com isso — diz, e é verdade. — Mas o livro é o livro. Se o frasco sumir, sou eu que respondo.'
      ],
      extra: [{ se: { flag: 'p_irmao_patente' }, txt: 'Ele bate continência para a insígnia, devagar, contrariado. — Custódia eu dou. Mas o nome fica no livro, e a inquisidora lê o livro.' }],
      op: [
        { t: 'Trocar a gota preta por uma gota sua quando ele virar as costas', teste: { per: 'prestidigitacao', cd: 14 }, ok: 'troca', falha: 'briga' },
        { t: 'Oferecer uma bolsa para o livro ganhar uma página nova (10 po)', se: { ouro: 10 }, mostrar: 'Falta ouro para o suborno.', fx: [{ ouro: -10 }], ir: 'troca' },
        { t: 'Convencer Brack de que o livro pode errar uma vez', teste: { per: 'persuasao', cd: 15 }, ok: 'troca', falha: 'briga' },
        { t: 'Arrombar a cela e sair pela estrada com ele', ir: 'briga' }
      ]
    },
    troca: {
      txt: [
        'No fim, o frasco do pires tem sangue vermelho e vivo, que escorre pelo vidro como deve. Brack olha, franze a testa, olha de novo. — Erro de agulha — diz, para ninguém. — Acontece. — E abre a cela.',
        'Mas o livro já foi copiado. Toda noite um cavaleiro leva a cópia para a Forca Alta. A inquisidora Magna Vell vai ler o nome do seu irmão de qualquer jeito, e vai querer saber por que o frasco mudou de cor.'
      ],
      op: [
        { t: 'Sair da Paliçada sem correr', ir: 'final' },
        { t: 'Agradecer a Brack com um aperto de mão', fx: [{ rep: 'ferro', v: 1 }], ir: 'final' }
      ]
    },
    briga: {
      txt: 'Brack suspira como quem já esperava e puxa a corda do sino da guarita. Dois juramentados saem do alojamento abotoando o gibão, com o Juramento brilhando vermelho no peito aberto.',
      op: [
        { t: 'Lutar no pátio da Paliçada', luta: { inim: [['juramentado', 2]], ok: 'fuga' } },
        { t: 'Arrastar seu irmão pela janela da cela enquanto alguém segura a porta', teste: { per: 'atletismo', cd: 14 }, ok: 'fuga', falha: 'fuga', falhaFx: [{ dano: '2d8', t: 'cort', em: 'ator' }] }
      ]
    },
    fuga: {
      txt: 'A estrada fica para trás, e com ela a Paliçada, com o sino ainda tocando. A partir de hoje, {dono} e o irmão são procurados em todo o Império de Ferro. Não é a pior coisa que pode acontecer a um retornado. A pior ainda vem.',
      fx: [{ rep: 'ferro', v: -2 }, { flag: 'p_irmao_procurado' }],
      op: [
        { t: 'Correr sem olhar para trás', ir: 'final' },
        { t: 'Parar no primeiro riacho para lavar o sangue', ir: 'final' }
      ]
    },
    final: {
      txt: [
        'Numa curva da estrada, um mascate de Aelvarin, de botas de couro verde, vende raízes e conversa. Quando vê as mãos do seu irmão, para de sorrir. — Frio, hein? — diz, baixo. — Conheço o tipo. No Bosque dos Enforcados, na borda de Aelvarin, tem um sacerdote da Seiva que esquenta gente assim. Põe anos dentro. Fica quente, fica corado, fica vivo de novo. Custa caro.',
        'Seu irmão não diz nada. Mas naquela noite, quando {dono} acorda, a trouxa dele não está mais lá. Só um bilhete, na letra torta de quem aprendeu a escrever tarde: "Vou ficar quente. Vem sozinh{dono.o}, se vier. Não quero que mais ninguém me veja assim."'
      ],
      extra: [
        { se: { flag: 'p_irmao_sabe' }, txt: 'Ele sabe agora. Passou o resto do caminho olhando as próprias mãos.' },
        { se: { flag: 'p_irmao_mentira' }, txt: 'Ele acreditou. Ou fingiu acreditar, para {dono} não ter de mentir de novo.' }
      ],
      fx: [{ pessoal: 2 }, { missao: 'p_irmao', etapa: 2 }, { xp: 400 }, { log: 'O irmão de {dono} fugiu para o Bosque dos Enforcados, atrás de um sacerdote da Seiva.' }],
      op: [
        { t: 'Ir atrás dele', fim: true },
        { t: 'Rasgar o bilhete', fim: true },
        { t: 'Guardar o bilhete no bolso de dentro', fim: true }
      ]
    }
  }
});

C.cena('p_irmao_3', {
  t: 'O Preço do Calor',
  nos: {
    ini: {
      txt: [
        'O Bosque dos Enforcados começa sem aviso: num passo há mato, no outro há gente. Homens, mulheres, velhos, pendurados nos galhos há tanto tempo que as árvores cresceram em volta deles. Um braço sai do tronco como um galho a mais. Um rosto aparece na casca, de olhos fechados, com musgo nas pálpebras. Foram pegos fugindo do Dízimo.',
        'Você anda sozinh{dono.o}, como o bilhete pediu. A trilha leva a uma clareira com uma mesa de pedra coberta de raízes, um caldeirão de cobre e um elfo de túnica dourada, bonito como estátua e com mãos de cirurgião. No caldeirão, uma coisa cor de âmbar ferve sem fogo.',
        'Na mesa, deitado, está seu irmão. Sem camisa. Com tubos de raiz entrando pelos braços.'
      ],
      op: [
        { t: 'Correr até a mesa', ir: 'mesa' },
        { t: 'Falar com o elfo antes de qualquer coisa', ir: 'mesa' },
        { t: '[Druida] Ler as raízes que entram nos braços dele', se: { classe: 'druida' }, fx: [{ flag: 'p_irmao_leu' }], ir: 'mesa' }
      ]
    },
    mesa: {
      txt: [
        '— Calma — diz o elfo, sem levantar a voz. Chama-se Irethil Folha-Lenta, sacerdote da Seiva. — Ainda não comecei. Ele veio sozinho, pediu calor e disse que você viria. Esperei. Gosto de fazer as coisas com a família presente.',
        '— Seu irmão está frio por dentro. Posso esquentar: seiva nas veias, anos na seiva. Ele vai corar, vai sentir fome, vai suar, vai sentir frio de verdade pela primeira vez em anos. Uma temporada inteira de vida por dose. — Ele mexe o caldeirão. — A seiva vem de algum lugar, claro. Da colheita das aldeias, que eu compro no Coração. Ou de quem estiver disposto. Anos de quem ama pegam melhor. Não sei explicar. É assim.',
        'Seu irmão vira a cabeça na mesa e olha para você.'
      ],
      extra: [{ se: { flag: 'p_irmao_leu' }, txt: 'As raízes nos braços dele não estão bebendo nada. Estão esperando, como bocas.' }],
      op: [
        { t: 'Perguntar ao seu irmão o que ele quer', ir: 'irmao' },
        { t: 'Dizer ao elfo que ninguém encosta nele sem você decidir', ir: 'irmao' }
      ]
    },
    irmao: {
      txt: [
        'Seu irmão fala devagar, olhando o teto de folhas.',
        'Irethil espera de mãos cruzadas. Em volta da clareira, os rostos na casca das árvores parecem escutar.'
      ],
      extra: [
        { se: { flag: 'p_irmao_sabe' }, txt: '— Eu sou morto — diz, simples. — Eu sei. Pensei a estrada inteira. Quero sentir frio, entende? Frio de verdade. Quero ficar cansado. Quero que me doa alguma coisa. Só uma temporada. Depois a gente vê.' },
        { se: { flag: 'p_irmao_mentira' }, txt: '— Ele disse que não é doença. Disse que eu morri. Você mentiu pra mim. — Não há raiva na voz, e isso é pior. — Eu quero ficar quente. Uma temporada. Depois a gente vê.' },
        { se: [{ semFlag: 'p_irmao_sabe' }, { semFlag: 'p_irmao_mentira' }], txt: '— Ele me contou do rio — diz. — Que eu não respirava. Que você me tirou e eu não estava mais lá, e depois estava. Você nunca me disse nada. — Ele engole em seco. — Eu quero ficar quente. Uma temporada. Depois a gente vê.' }
      ],
      op: [
        { t: 'Dar os seus anos: deitar ao lado dele e deixar as raízes beberem você', ir: 'anos' },
        { t: 'Pagar a dose da colheita (30 po)', se: { ouro: 30 }, mostrar: 'Falta ouro para a dose da colheita.', fx: [{ ouro: -30 }], ir: 'seiva' },
        { t: 'Recusar e levar seu irmão frio embora', ir: 'frio' },
        { t: 'Arrancar as raízes dos braços dele e enfrentar o sacerdote', luta: { inim: [['sacerdote_seiva', 1], ['guardiao_seiva', 2]], ok: 'roubo' } }
      ]
    },
    anos: {
      txt: [
        'Você deita na pedra ao lado dele. Irethil passa uma raiz pelo seu braço com a delicadeza de quem costura seda. Não dói. É como dormir de pé no sol: uma moleza, um peso bom, e alguma coisa indo embora devagar pelas veias.',
        'Quando acaba, você se levanta e o mundo está um pouco mais longe. As mãos estão mais finas. No reflexo do caldeirão há fios brancos no seu cabelo que não estavam lá de manhã. Dez anos, mais ou menos. Você não sabe quais. Talvez os do fim, que ninguém ia viver mesmo.',
        'Seu irmão senta na mesa. Está corado. Está suando. Começa a tremer de frio, de frio de verdade, e ri, e chora, e pede um cobertor, e você nunca ouviu pedido tão bonito.',
        'Irethil limpa as raízes. — Uma temporada — lembra. — Depois esfria. E uma inquisidora de Ferro passou pela borda do bosque ontem, perguntando por um retornado com cabeça. Se eu fosse vocês, ia para onde ninguém pergunta nada. Último Fogo, no Ermo Branco, aceita qualquer um que saiba carregar lenha.'
      ],
      fx: [{ dom: 'anos_pagos', em: 'dono' }, { flag: 'p_irmao_quente' }, { pessoal: 3 }, { missao: 'p_irmao', etapa: 3 }, { xp: 600 }, { log: '{dono} deu dez anos para o irmão ficar quente. Ele foi se esconder em Último Fogo.' }],
      op: [
        { t: 'Pôr o seu manto nos ombros dele', fim: true },
        { t: 'Agradecer ao sacerdote, mesmo sem querer', fim: true },
        { t: 'Olhar os rostos na casca antes de ir', fim: true }
      ]
    },
    seiva: {
      txt: [
        'Irethil conta as moedas sem pressa e enche uma concha de âmbar fervente. — Da colheita da Clareira do Dízimo, deste outono — diz, como quem fala da safra de um vinho. — Três crianças de lá vão fazer dezessete anos de cabelo branco. Não fique pensando nisso. Elas não pensam em você.',
        'A seiva entra pelas raízes. Seu irmão senta na mesa, corado, suando, e começa a tremer de frio, de frio de verdade, e ri, e pede um cobertor.',
        '— Uma temporada — lembra Irethil. — E uma inquisidora de Ferro passou pela borda do bosque ontem, perguntando por um retornado com cabeça. Se eu fosse vocês, ia para Último Fogo, no Ermo Branco. Lá ninguém pergunta nada a quem carrega lenha.'
      ],
      fx: [{ trevas: 2, em: 'dono' }, { flag: 'p_irmao_quente' }, { pessoal: 3 }, { missao: 'p_irmao', etapa: 3 }, { xp: 600 }, { log: '{dono} comprou anos da colheita para o irmão. Ele foi se esconder em Último Fogo.' }],
      op: [
        { t: 'Cobrir seu irmão e ir embora depressa', fim: true },
        { t: 'Perguntar o nome das três crianças', fx: [{ trevas: -1, em: 'dono' }], fim: true }
      ]
    },
    frio: {
      txt: [
        'Você arranca as raízes dos braços dele com cuidado, uma por uma. Não sai sangue. Irethil não impede: só observa, interessado, como quem vê uma escolha rara. — Ele vai continuar frio — avisa. — E vocês vão continuar sendo caçados. Uma inquisidora de Ferro passou pela borda do bosque ontem, perguntando por um retornado com cabeça.',
        'Seu irmão se senta, abotoa a camisa com dedos que não sentem os botões e não diz nada por muito tempo. Depois: — Tudo bem. Eu já estava acostumado.',
        '— Para o norte — diz Irethil, já de costas. — Último Fogo, no Ermo Branco. Lá todo mundo é frio. Ninguém repara em mais um.'
      ],
      fx: [{ flag: 'p_irmao_frio' }, { pessoal: 3 }, { missao: 'p_irmao', etapa: 3 }, { xp: 600 }, { log: '{dono} levou o irmão frio para longe da Seiva. Ele foi se esconder em Último Fogo.' }],
      op: [
        { t: 'Pôr o braço em volta dos ombros dele', fim: true },
        { t: 'Cuspir no caldeirão ao passar', fx: [{ rep: 'vida', v: -1 }], fim: true }
      ]
    },
    roubo: {
      txt: [
        'Você enche a concha do caldeirão como viu Irethil fazer e despeja na raiz. Não sabe a dose. Seu irmão grita, arqueia, sua, e quando para de gritar está quente. Quente demais, por um momento. Depois o calor assenta.',
        'Irethil, caído contra a mesa, respira devagar, com a túnica dourada ficando vermelha. Vai sobreviver: os sacerdotes da Seiva sempre sobrevivem. E vai lembrar do seu rosto. Entre as coisas dele há uma carta de uma inquisidora de Ferro, Magna Vell, pedindo notícias de um retornado com cabeça.',
        'Melhor ir para onde ninguém pergunta nada. Último Fogo, no Ermo Branco, aceita qualquer um que saiba carregar lenha.'
      ],
      fx: [{ trevas: 1, em: 'dono' }, { rep: 'vida', v: -2 }, { flag: 'p_irmao_quente' }, { pessoal: 3 }, { missao: 'p_irmao', etapa: 3 }, { xp: 600 }, { log: '{dono} roubou a seiva do sacerdote para esquentar o irmão. Ele foi se esconder em Último Fogo.' }],
      op: [
        { t: 'Levar seu irmão nas costas até fora do bosque', fim: true },
        { t: 'Derramar o resto do caldeirão no chão', fim: true }
      ]
    }
  }
});

C.cena('p_irmao_4', {
  t: 'Quem Senta no Branco',
  nos: {
    ini: {
      txt: [
        'Último Fogo aceitou seu irmão como aceita qualquer um que saiba carregar lenha: sem perguntas e de olho. Ele mora numa casa da parede do vento e passa os dias rachando toras para a fogueira grande. As crianças da aldeia o adoram, porque ele nunca reclama do frio.',
        'No terceiro dia depois que {dono} chega, uma coluna escura aparece na neve do sul. Cavalos de Ferro. Na frente, uma mulher de armadura cinza, sem elmo, de cabelo raspado e com o Juramento queimado no pescoço, não no peito: a inquisidora Magna Vell. Atrás dela, juramentados e uma carroça com um barril de piche.',
        'Ela para na borda do círculo de luz da fogueira e fala alto, para todos: — Há um retornado com cabeça nesta aldeia. Entreguem e eu vou embora. Não entreguem e eu derramo o piche na lenha de vocês e vou embora do mesmo jeito. O inverno faz o resto.'
      ],
      extra: [
        { se: { flag: 'p_irmao_quente' }, txt: 'A seiva está acabando. Ele ainda cora quando ri, mas as pontas dos dedos voltaram a gelar, e de manhã ele demora para lembrar onde está.' },
        { se: { flag: 'p_irmao_frio' }, txt: 'Ele não sente o vento. Os moradores repararam e decidiram não reparar.' },
        { se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} já estão de armas na mão. A aldeia inteira olha para eles. Depois olha para o seu irmão.' }
      ],
      op: [
        { t: 'Ir até a inquisidora e falar com ela', ir: 'magna' },
        { t: 'Ouvir o que a aldeia quer fazer', ir: 'conselho' },
        { t: 'Atacar a coluna antes que o piche desça da carroça', luta: { inim: [['inquisidor', 1], ['juramentado', 2]], ok: 'escolha' } }
      ]
    },
    conselho: {
      txt: [
        'Os velhos da aldeia se juntam em volta da fogueira e decidem depressa, porque aqui tudo o que demora congela. — A lei é a lei — diz um deles, sem olhar para ninguém. — Quem põe o fogo em risco é dado ao frio. Não vamos entregar o rapaz a Ferro. Vamos dar ele ao Branco. É mais limpo. É nosso.',
        'Seu irmão ouve tudo de pé, com o machado de rachar lenha na mão. Não tenta fugir.'
      ],
      op: [
        { t: 'Dizer que ninguém vai dar ninguém a nada, e ir falar com a inquisidora', ir: 'magna' },
        { t: 'Esperar que ele mesmo decida', ir: 'escolha' }
      ]
    },
    magna: {
      txt: [
        'Magna Vell ouve {dono} sem interromper, com as mãos cruzadas no arção da sela. — Eu não odeio seu irmão — diz por fim. — Eu odeio a mentira. Os mortos que só andam, eu prego no chão e esqueço. Os que pensam aprendem a se passar por gente. Daqui a vinte anos ele vai ter uma casa perto do fogo, mulher, filhos, e nenhum deles vai saber com quem dorme. Isso é pior que um carniçal.',
        'Ela estende a mão enluvada. — Entregue. Eu queimo rápido; ele não sente nada. E dou uma coisa em troca, porque sou justa: uma espada de Ferrumgard, das que esquentam perto da mentira. Você vai precisar.'
      ],
      op: [
        { t: 'Entregar seu irmão à inquisidora', ir: 'entrega' },
        { t: 'Recusar e lutar', luta: { inim: [['inquisidor', 1], ['juramentado', 2]], ok: 'escolha' } },
        { t: '[Paladino] Jurar diante dela que responde por ele, com a própria vida', se: { classe: 'paladino' }, fx: [{ flag: 'p_irmao_jurou' }, { rep: 'ferro', v: 1 }], ir: 'escolha' }
      ]
    },
    escolha: {
      txt: [
        'Quando a neve assenta, seu irmão está sentado na borda do círculo de luz, de costas para a fogueira, de frente para o Branco. Chama {dono} com a mão.',
        '— Lá no Branco, dizem, quem senta fica. Fica quieto. Não levanta de noite. Não precisa de lenha. — Ele sorri, o mesmo sorriso da passarela do Charco. — Você me tirou do rio uma vez. Dessa vez, deixa eu ficar.'
      ],
      extra: [
        { se: { flag: 'p_irmao_jurou' }, txt: 'Magna Vell foi embora com a coluna, levando o seu juramento como quem leva uma refém. Se ele mentir uma vez, ela volta pelos dois.' },
        { se: { flag: 'p_irmao_quente' }, txt: '— A seiva está acabando — diz ele antes. — Eu sinto. Daqui a pouco esfrio de novo, e vou ter de achar mais, e alguém vai pagar. Sempre alguém paga.' },
        { se: { flag: 'p_irmao_frio' }, txt: '— Eu não sinto o fogo — diz ele antes. — Não sinto o frio. Não sinto fome. Eu sinto você, só. É pouco para continuar.' },
        { se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} ficam longe, perto da fogueira. Alguns assuntos não são de grupo.' }
      ],
      op: [
        { t: 'Sentar com ele no Branco até ele parar', ir: 'paz' },
        { t: 'Dizer que não, e levar seu irmão para a estrada, para sempre', ir: 'estrada' }
      ]
    },
    paz: {
      txt: [
        'Vocês dois andam até onde terminam as pegadas. Ele senta na neve de pernas cruzadas, como sentava no chão de casa para ouvir história. {dono} senta do lado.',
        'A noite cai. Ele fala de coisas pequenas: do arpão de Tula, de uma menina do Charco que ria alto, de uma bota nova que nunca chegou a ganhar. A voz vai ficando lenta. A neve cobre os ombros dele e não derrete.',
        'Em algum momento ele para no meio de uma palavra. Fica. De olhos abertos, virado para {dono}, quieto como nunca esteve desde o rio. Não levanta de manhã.',
        '{dono} volta para o fogo, e o frio vai junto o caminho inteiro, e depois para.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} esperaram na borda da luz a noite inteira, sem chamar.' }],
      fx: [{ dom: 'paz_tumulo', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_irmao', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} sentou com o irmão no Branco até ele parar.' }],
      op: [
        { t: 'Deixar o seu manto nos ombros dele', fim: true },
        { t: 'Voltar sem olhar para trás', fim: true },
        { t: 'Contar às crianças da aldeia que ele foi embora para o sul', fim: true }
      ]
    },
    estrada: {
      txt: [
        '— Não — diz {dono}. E ele não discute. Talvez estivesse esperando isso também.',
        'Os dois saem de Último Fogo de madrugada, antes que a aldeia acorde e decida alguma coisa. Na frente, a estrada; atrás, o fogo; em volta, um mundo inteiro que queima gente como ele.',
        'Ele vai precisar de {dono} todos os dias. De alguém que fique de olho, que minta por ele nas paliçadas, que esconda as mãos dele no frio, que ache seiva quando a seiva acabar ou aprenda a viver sem. {dono} vai estar lá. Aprende a dormir com um olho aberto e a mão no ombro dele.'
      ],
      fx: [{ dom: 'p_mao_ombro', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_irmao', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} levou o irmão para a estrada, para sempre.' }],
      op: [
        { t: 'Ensinar a ele a esconder as mãos', fim: true },
        { t: 'Prometer que nunca mais mente para ele', fim: true }
      ]
    },
    entrega: {
      txt: [
        '{dono} dá um passo para o lado. Só isso. Magna Vell entende, e os juramentados também.',
        'Seu irmão não luta. Olha para {dono} uma vez, sem raiva, com uma coisa pior que raiva, que é alívio. Amarram as mãos dele com corda de ferro e o levam para fora do círculo de luz. A fumaça sobe atrás das casas por uma hora. {dono} não olha. A aldeia olha. Ninguém fala depois.',
        'A inquisidora cumpre a palavra: deixa uma espada na neve, ao lado das botas de {dono}, e vai embora com a coluna antes do meio-dia. A lâmina esquenta quando alguém mente. Esquenta quase o tempo todo.'
      ],
      fx: [{ trevas: 3, em: 'dono' }, { item: 'espada_juramento', em: 'dono' }, { rep: 'ferro', v: 2 }, { pessoal: 'fim' }, { missao: 'p_irmao', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} entregou o irmão à inquisidora Magna Vell.' }],
      op: [
        { t: 'Pegar a espada', fim: true },
        { t: 'Deixar a espada na neve e ir embora', fx: [{ tira: 'espada_juramento' }], fim: true }
      ]
    }
  }
});
