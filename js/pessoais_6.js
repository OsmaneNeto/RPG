/* Crônicas de Vaelmor — missões pessoais dos vínculos (parte 6: mestre). */
'use strict';
C.arquivo('pessoais');

/* ==================== MESTRE: "Meu velho mestre morreu sem morrer, e ainda me espera." ==================== */

C.missao('p_mestre', {
  n: 'A Última Lição', tipo: 'pessoal', vinculo: 'mestre', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Aprender as três lições que o velho mestre deixou por ensinar, e ir até onde ele ainda espera.',
  etapas: [
    'Na Abadia da Morte Una, ouvir o desertor do norte que trouxe um recado do mestre.',
    'Primeira lição, perder: procurar Bastião Calo no Poço do Acampamento Rubro, na Planície Rubra (nível 4).',
    'Segunda lição, ver-se: ir sem companhia a Mil Espelhos, em Sahrim, e achar o espelho da Rua dos Ourives (nível 6).',
    'Terceira lição, deixar ir: subir a Torre de Vigia do Norte, no Ermo Branco, onde o mestre espera de pé (nível 8).'
  ]
});

C.pnj('p_benedita', { n: 'Irmã Benedita Lousa', desc: 'Irmã da Abadia da Morte Una. Tem mãos frias e firmes de quem já fechou muitos olhos.' });
C.pnj('p_jonas', { n: 'Jonas Gelo-Fino', desc: 'Desertor da guarnição da Torre de Vigia do Norte, com os dedos pretos de frio.' });
C.pnj('p_bastiao', { n: 'Bastião Calo', desc: 'Velho dono do Poço, no Acampamento Rubro. Venceu o mestre do herói uma vez, e sabe que não mereceu.' });
C.pnj('p_calamo', { n: 'Mestre Cálamo', desc: 'O velho mestre do herói. Congelou de pé no alto da Torre de Vigia do Norte e ainda mexe os olhos.' });

C.monstro('p_mestre_inquieto', { n: 'O Mestre que Espera', tipo: 'morto-vivo', nd: '6', ca: 16, pv: 90, m: [3, 4, 3, 2, 4, 1], chefe: 1,
  imu: ['ven', 'frio'], cimu: ['envenenado', 'amedrontado'], multi: ['Bastão', 'Bastão'],
  ac: [{ n: 'Bastão', a: 7, d: '1d8+4', t: 'cont' }, { n: 'Lição Dura', sv: 'sab', cd: 14, alvos: 1, c: ['atordoado', 1], rec: 5 }],
  fases: [{ em: 0.5, txt: 'O velho sacode o gelo dos ombros e endireita as costas. Agora, sim, está lutando.', ca: 1, dano: 2 }],
  ouro: '0', desc: 'Um velho mestre congelado de pé, que guarda no corpo tudo o que ensinou.' });
C.monstro('p_acougueiro', { n: 'O Açougueiro do Poço', tipo: 'humanoide', nd: '3', ca: 14, pv: 60, m: [4, 1, 3, -1, 0, 0], multi: ['Cutelo', 'Cutelo'],
  ac: [{ n: 'Cutelo', a: 6, d: '1d10+4', t: 'cort' }], ouro: '3d10', desc: 'Campeão do Poço do Acampamento Rubro. Nunca perdeu, porque nunca deixou ninguém levantar.' });

C.item('p_lembranca_mestre', { n: 'Frasco de Ourives', k: 'chave', $: 0, desc: 'Uma lembrança engarrafada em Mil Espelhos: você, visto pelos olhos do seu mestre.' });
C.item('p_bastao_mestre', { n: 'Bastão do Mestre Cálamo', k: 'arma', base: 'bordao', bonus: 1, x: { d: '1d4', t: 'frio' }, magico: 1, $: 0, desc: 'Bordão +1, gelado como a torre onde ficou dois invernos; +1d4 de frio.' });
C.efeito('p_ultima_licao', { n: 'A Última Lição', d: '+1 nas salvaguardas de Sabedoria e Carisma e vantagem em Intuição. Você sabe deixar ir.', svAtr: { sab: 1, car: 1 }, vantPer: ['intuicao'] });

C.acao('abadia_ilvane', { t: 'Atender ao moribundo que pergunta por você', cena: 'p_mestre_1', vinculo: 'mestre', se: { pessoal: 0, nivel: 2 }, ico: 'fala' });
C.acao('acampamento_rubro', { t: 'Procurar Bastião Calo no Poço', cena: 'p_mestre_2', vinculo: 'mestre', se: { pessoal: 1, nivel: 4 }, ico: 'luta' });
C.acao('mil_espelhos', { t: 'Procurar o espelho da Rua dos Ourives', cena: 'p_mestre_3', vinculo: 'mestre', se: { pessoal: 2, nivel: 6 }, solo: true, ico: 'olho' });
C.acao('torre_norte', { t: 'Subir até o alto da torre, onde o mestre espera', cena: 'p_mestre_4', vinculo: 'mestre', se: { pessoal: 3, nivel: 8 }, ico: 'caveira' });
C.rumor({ reg: 'brumafunda', txt: 'Chegou à Abadia um desertor do norte com os dedos pretos de frio. Antes de morrer, pergunta por alguém que tenha tido um mestre velho.' });

C.cena('p_mestre_1', {
  t: 'O Recado do Desertor',
  nos: {
    ini: {
      txt: [
        'Na Abadia da Morte Una, os moribundos vêm morrer de verdade, nas mãos das irmãs. Os corredores cheiram a cera e a sabão de cinza. Irmã Benedita Lousa, de mãos frias e firmes, leva {dono} até uma cela no fim do claustro.',
        '— Chegou faz três dias — diz. — Desertor da guarnição do norte. Os dedos já se foram de frio, e a febre está subindo. Hoje ao entardecer ele recebe o rito, como pediu. Mas desde que chegou pergunta por alguém que tenha tido um mestre velho, magro, que bate com o bastão na canela de quem erra. Pela sua cara, é você.',
        'Na cela, um rapaz de barba rala, enrolado em cobertores, segura contra o peito um embrulho de couro. Os dedos dele são pretos até a segunda junta.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} ficam no corredor. A irmã fecha a porta na cara deles com delicadeza.' }],
      fx: [{ missao: 'p_mestre', etapa: 0 }],
      op: [
        { t: 'Sentar na beira do catre e perguntar pelo mestre', ir: 'jonas' },
        { t: 'Perguntar à irmã se ele aguenta até o fim da conversa', ir: 'jonas' }
      ]
    },
    jonas: {
      txt: [
        'Ele se chama Jonas. Fala devagar, com os dentes batendo. — O velho Cálamo. Era instrutor na Torre de Vigia do Norte. Ensinava a gente a segurar a lança sem dormir em pé. Dois invernos atrás veio uma noite tão fria que o fogo congelou na lareira. Ele mandou todo mundo ficar em posição de sentido, para não dormir. Dormir era morrer.',
        '— Todo mundo ficou. A guarnição inteira. De sentido, até de manhã, e depois. Eu fugi antes do fim. — Ele chora sem lágrima. — Voltei uma vez, na primavera. Estão lá. Duros. Os corvos comeram os olhos. Menos os dele. Ele mexe os olhos. Quando me viu, me deu isso e disse: "Para quem eu ensinei. Diga que ainda espero."',
        'Lá fora, no fundo do claustro, alguma coisa começa a bater numa porta. Pancadas surdas, regulares, como quem bate com a testa.'
      ],
      op: [
        { t: 'Pegar o embrulho', ir: 'ossario' },
        { t: 'Perguntar à irmã o que está batendo', ir: 'ossario' }
      ]
    },
    ossario: {
      txt: [
        '— O ossário — diz Irmã Benedita, já de pé. — Os que morreram antes de receber o rito. De vez em quando lembram que têm braços. Na hora do rito é sempre pior: eles ouvem.',
        'A porta do ossário estala. Uma tábua salta e uma mão cinzenta passa pela fresta, procurando.',
        '— Eu preciso de meia hora com o rapaz — diz a irmã. — Segure aquela porta.'
      ],
      op: [
        { t: 'Segurar a porta do ossário com a arma na mão', luta: { inim: [['inquieto', 3]], ok: 'rito' } },
        { t: 'Escorar a porta com o corpo e um banco de carvalho', teste: { atr: 'for', cd: 12, quem: 'grupo' }, ok: 'rito', falha: 'rito', falhaFx: [{ dano: '1d6', t: 'cont' }] },
        { t: '[Clérigo ou Acólito] Ajudar a irmã no rito, para que acabe mais depressa', se: { ou: [{ classe: 'clerigo' }, { antecedente: 'acolito' }] }, fx: [{ rep: 'igreja', v: 1 }], ir: 'rito' }
      ]
    },
    rito: {
      txt: [
        'Quando o barulho do ossário para, a cela está quieta. Jonas está deitado de mãos cruzadas, de olhos fechados, com uma moeda de cera em cada pálpebra. Irmã Benedita lava as mãos numa bacia.',
        '— Ele não vai levantar — diz, simples. — Pediu para dizer que sente muito por ter fugido. E que o velho não mandou ninguém ficar para morrer. Mandou ficar para viver. Só que a noite não sabia a diferença.'
      ],
      op: [
        { t: 'Abrir o embrulho ali mesmo', ir: 'carta' },
        { t: 'Esperar para abrir lá fora, longe dos mortos', ir: 'carta' }
      ]
    },
    carta: {
      txt: [
        'Dentro do couro, um papel dobrado em quatro, com a letra miúda e brava do mestre, a mesma das lições de antigamente, a de quem ensinou a {dono} o ofício de {dono.classe}.',
        '"Ficaram três lições por ensinar. A culpa é minha: achei que havia tempo. Perder. Ver-se. Deixar ir. As duas primeiras você aprende no caminho. Para perder, procure Bastião Calo no Poço do Acampamento Rubro: ele me venceu uma vez e sabe por quê. Para se ver, vá a Mil Espelhos, Rua dos Ourives, terceiro espelho depois da fonte seca, e vá sozinh{dono.o}. Perdoe o que vai encontrar lá. A terceira, venha aprender comigo. Estou na torre. Não demore muito. Ou demore. Eu espero."',
        'Embaixo, um desenho torto: um bastão batendo numa canela.'
      ],
      fx: [{ pessoal: 1 }, { missao: 'p_mestre', etapa: 1 }, { xp: 200 }, { log: 'O mestre de {dono} deixou três lições: perder, ver-se, deixar ir. A primeira está no Poço do Acampamento Rubro.' }],
      op: [
        { t: 'Guardar a carta no peito e partir', fim: true },
        { t: 'Deixar uma moeda para o rito de Jonas', fx: [{ ouro: -0.5 }, { rep: 'igreja', v: 1 }], fim: true },
        { t: 'Rir do desenho do bastão, mesmo sem querer', fim: true }
      ]
    }
  }
});

C.cena('p_mestre_2', {
  t: 'Aprender a Perder',
  nos: {
    ini: {
      txt: [
        'O Poço fica no meio do Acampamento Rubro: um buraco redondo cavado na terra vermelha, com arquibancadas de caixote e um cheiro de sangue velho que nem a chuva tira. Aqui se luta por dinheiro. Vivo contra vivo, vivo contra morto, morto contra morto quando falta gente.',
        'Bastião Calo é um velho de pescoço grosso e uma perna de pau, sentado num barril com uma tábua de apostas no colo. Quando {dono} diz o nome do mestre, ele para de escrever.',
        '— O Cálamo. — Ele cospe. — Me venceu? Não. Eu é que venci ele. A única luta que eu não mereci.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} já estão olhando a tábua de apostas. Um deles pergunta quanto paga o campeão.' }],
      op: [
        { t: 'Pedir que ele conte', ir: 'bastiao' },
        { t: 'Dizer que veio aprender a perder', ir: 'bastiao' }
      ]
    },
    bastiao: {
      txt: [
        '— Eu tinha vinte anos e um capitão que tinha apostado a minha vida em mim. Literal: se eu perdesse, ele me mandava para a linha de frente amanhã cedo. O Cálamo era o melhor do Poço. Ninguém tocava nele.',
        '— No terceiro assalto ele deixou eu acertar. Na cara, de propósito, com o povo todo vendo. Caiu, ficou caído, e quando eu passei por ele piscou o olho. Perdeu a bolsa, perdeu o nome, perdeu a fama. Eu ganhei a vida. — Ele bate na perna de pau. — Essa aqui foi outra luta.',
        'Ele aponta o Poço com o queixo. Lá embaixo, uma moça de dezenove anos, magra, de cabelo raspado, aquece os punhos. — Tereza Punhal. Desertora. Deve ao Poço a própria pele. Se ganhar a próxima luta, paga e sai livre. Se perder, volta para a linha. O adversário dela ainda não foi escolhido.',
        'Ele olha {dono} de cima a baixo. — Quer a lição do Cálamo? Desce.'
      ],
      op: [
        { t: 'Descer ao Poço contra Tereza', ir: 'poco' },
        { t: 'Perguntar quem vai lutar com ela se você recusar', ir: 'acougueiro' }
      ]
    },
    acougueiro: {
      txt: 'Bastião aponta um homem enorme sentado na arquibancada, comendo uma perna de frango com casca e tudo. — O Açougueiro. Nunca perdeu, porque nunca deixou ninguém levantar. Se ele descer, a moça não volta nem para a linha.',
      op: [
        { t: 'Descer ao Poço contra Tereza, antes dele', ir: 'poco' },
        { t: 'Desafiar o Açougueiro no lugar dela', luta: { inim: [['p_acougueiro', 1]], ok: 'vencer_acougueiro' } }
      ]
    },
    poco: {
      txt: [
        'A arquibancada grita quando {dono} pula para dentro do Poço. As apostas mudam na tábua de Bastião: um forasteiro armado contra uma desertora magra. Ninguém aposta na moça. Ninguém, nem ela.',
        'Tereza levanta os punhos. Os olhos dela não têm raiva. Têm conta: quanto falta para ela, quanto custa perder.',
        'No primeiro assalto, {dono} percebe que pode vencer quando quiser. Ela é rápida, mas é fome, não é técnica. Um golpe certo e acabou.'
      ],
      op: [
        { t: 'Perder de propósito, de um jeito que pareça de verdade', teste: { per: 'atuacao', cd: 14 }, ok: 'perder', falha: 'perder', falhaFx: [{ flag: 'p_mestre_desconfiaram' }] },
        { t: 'Deixar ela bater até cair, sem defender', fx: [{ dano: '3d6', t: 'cont', em: 'dono' }], ir: 'perder' },
        { t: 'Vencer. Ninguém sobe na vida deixando os outros ganharem', fx: [{ rep: 'povo', v: -1 }], ir: 'vencer' }
      ]
    },
    perder: {
      txt: [
        'O punho de Tereza entra no queixo de {dono} e o mundo vira de lado. {dono} cai e fica caíd{dono.o}, com a terra vermelha na boca, ouvindo a arquibancada vaiar e depois gritar de alegria, porque alguém sempre ganha quando todo mundo perde.',
        'Tereza fica parada no meio do Poço sem acreditar. Bastião bate na tábua e grita o resultado. A dívida dela está paga. Quando passa por {dono}, ela para. Não pisca o olho: não sabe esse truque. Só diz: — Por quê?',
        'Não há resposta que caiba ali. {dono} perdeu a bolsa da aposta, perdeu a cara na frente do acampamento inteiro. E por algum motivo se sente mais leve do que em muito tempo.'
      ],
      extra: [
        { se: { flag: 'p_mestre_desconfiaram' }, txt: 'Não pareceu de verdade. Na arquibancada, um apostador de dente de ouro que pôs tudo em {dono} já está descendo, com dois amigos e uma cara feia.' },
        { se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} perderam o que apostaram. Um deles ri tanto que precisa sentar.' }
      ],
      fx: [{ ouro: -1 }, { flag: 'p_mestre_perdeu' }],
      op: [
        { t: 'Levantar devagar e procurar Bastião', ir: 'final' },
        { t: 'Encarar o apostador que está descendo', luta: { inim: [['bandido', 3]], ok: 'final' } }
      ]
    },
    vencer: {
      txt: [
        'É um golpe só, como {dono} sabia que seria. Tereza cai e não se levanta logo. Quando se levanta, os guardas do Poço já estão com a corrente na mão. Amanhã cedo, ela volta para a linha de frente, de lança e sem nome.',
        'A arquibancada aplaude. Bastião paga a aposta sem olhar para {dono}. — Você ainda não aprendeu — diz, contando as moedas. — Mas a lição continua lá. Talvez mais para a frente ela te ache.'
      ],
      fx: [{ ouro: 2 }, { flag: 'p_mestre_venceu' }],
      op: [
        { t: 'Pegar as moedas', ir: 'final' },
        { t: 'Dar as moedas aos guardas para soltarem a moça', fx: [{ ouro: -2 }, { flag: 'p_mestre_comprou_tereza' }], ir: 'final' }
      ]
    },
    vencer_acougueiro: {
      txt: [
        'O Açougueiro cai como uma árvore, e o Poço inteiro treme. Ninguém aposta mais nada. Tereza, ainda de punhos erguidos, não entende o que aconteceu, e Bastião deixa: a dívida dela está paga, porque o adversário dela não pode mais lutar.',
        '— Você ganhou — diz Bastião. — Não era isso que eu queria te ensinar. Mas também é um jeito de perder: perdeu a chance de aprender. — Ele dá de ombros. — O Cálamo também era teimoso.'
      ],
      fx: [{ flag: 'p_mestre_venceu' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Rir da teimosia de vocês dois', ir: 'final' },
        { t: 'Pedir que ele conte mais do mestre', ir: 'final' }
      ]
    },
    final: {
      txt: [
        'No fim da noite, Bastião tira do barril um pedaço de pano dobrado e entrega a {dono}. Dentro, uma moeda velha, partida ao meio. — Era a bolsa dele, a da luta. Guardei metade para devolver um dia. Ele nunca veio buscar. Leva.',
        '— A próxima lição é em Mil Espelhos, não é? Ele me falou disso, uma vez, bêbado. Disse que tinha pagado um tributo lá de que se arrependia. — Bastião baixa os olhos. — Vai sozinh{dono.o}. Tem coisa que a gente não quer que ninguém veja a gente ver.'
      ],
      extra: [{ se: { flag: 'p_mestre_perdeu' }, txt: 'Tereza Punhal saiu do acampamento a pé, antes do sol, com a dívida paga. Deixou no barril de Bastião um recado para {dono}: um desenho de um olho piscando, mal feito.' }],
      fx: [{ pessoal: 2 }, { missao: 'p_mestre', etapa: 2 }, { xp: 400 }, { log: 'A segunda lição do mestre de {dono} está em Mil Espelhos, na Rua dos Ourives.' }],
      op: [
        { t: 'Guardar a meia moeda junto da carta', fim: true },
        { t: 'Pagar uma bebida a Bastião', fx: [{ ouro: -0.2 }], fim: true },
        { t: 'Ir embora sem olhar o Poço de novo', fim: true }
      ]
    }
  }
});

C.cena('p_mestre_3', {
  t: 'Aprender a Se Ver',
  nos: {
    ini: {
      txt: [
        'Mil Espelhos é toda de vidro e prata, e nenhum espelho mostra quem passa: mostram lembranças que alguém já pagou como tributo. Um homem beijando uma mulher que já morreu. Uma criança aprendendo a nadar. Uma briga de bar de quarenta anos atrás. As pessoas passam sem olhar, como se passa por anúncio.',
        'Na esquina de cada rua, um Guarda do Pranto, de túnica cinza, vigia os rostos. É proibido chorar em público. O Imperador considera desperdício.',
        'Você vai sozinh{dono.o} até a Rua dos Ourives. A fonte seca. Um, dois, três espelhos.'
      ],
      op: [
        { t: 'Olhar o terceiro espelho', ir: 'espelho' },
        { t: 'Respirar fundo, contar até dez, e então olhar', ir: 'espelho' }
      ]
    },
    espelho: {
      txt: [
        'O espelho mostra um pátio de terra batida, visto de cima, por alguém alto. No pátio, uma criança desajeitada segura uma arma de treino do jeito errado e cai de cara no chão. Levanta. Cai de novo. Levanta.',
        'É você. Pequen{dono.o}, brab{dono.o}, de joelho ralado, vist{dono.o} pelos olhos dele. E pelos olhos dele você não é desajeitad{dono.o}: é teimos{dono.o}. Ele está rindo por dentro. Você sente o riso, porque a lembrança é dele. Sente também o medo, grande, quente, de que aquela criança um dia se machuque de verdade e ele não esteja lá.',
        'Na moldura, uma plaquinha: TRIBUTO PAGO POR CÁLAMO, ANDARILHO. TEMA: ALUNO. CEDIDO À CASA DE EXIBIÇÃO DOS OURIVES.',
        'Ele pagou você. Era a única coisa de valor que tinha.'
      ],
      op: [
        { t: 'Segurar o choro, aqui não', teste: { sv: 'sab', cd: 15 }, ok: 'casa', falha: 'pranto' },
        { t: 'Chorar. Que vejam', ir: 'pranto' }
      ]
    },
    pranto: {
      txt: [
        'As lágrimas vêm sem pedir licença. Na esquina, o Guarda do Pranto se vira como cão que ouve o assobio, e vem, de caderno na mão. — Desperdício em via pública — diz, sem raiva. — Multa de duas peças ou recolhimento da lembrança que causou o choro. A escolha é do cidadão.'
      ],
      op: [
        { t: 'Pagar a multa (2 po)', se: { ouro: 2 }, mostrar: 'Falta dinheiro para a multa.', fx: [{ ouro: -2 }], ir: 'casa' },
        { t: 'Empurrar o guarda e sumir na multidão', teste: { per: 'atletismo', cd: 14 }, ok: 'casa', falha: 'casa', falhaFx: [{ dano: '2d6', t: 'cont', em: 'dono' }, { rep: 'memoria', v: -1 }] },
        { t: 'Entregar a lembrança que causou o choro: a de hoje, deste espelho', fx: [{ flag: 'p_mestre_entregou' }, { dom: 'memoria_doada', em: 'dono' }], ir: 'casa' }
      ]
    },
    casa: {
      txt: [
        'A Casa de Exibição dos Ourives fica atrás dos espelhos, numa sala de veludo. O dono, um homem de luvas de seda e nariz fino, recebe você como recebe todo mundo que chora na Rua dos Ourives: com paciência comercial.',
        '— A lembrança do pátio? Muito procurada. As pessoas gostam de crianças teimosas. Posso engarrafar para você: trinta peças. — Ele sorri. — Ou posso deixar no espelho e cobrar dos outros para ver. Eu ganho dos dois jeitos.'
      ],
      extra: [{ se: { flag: 'p_mestre_entregou' }, txt: 'Você já não lembra direito o que viu no espelho. Sabe que era importante. A plaquinha diz que era você.' }],
      op: [
        { t: 'Comprar a lembrança engarrafada (30 po)', se: { ouro: 30 }, mostrar: 'Falta ouro para comprar a lembrança.', fx: [{ ouro: -30 }, { item: 'p_lembranca_mestre', em: 'dono' }], ir: 'final' },
        { t: 'Quebrar o espelho e prender a lembrança num frasco antes que se espalhe', teste: { per: 'arcanismo', cd: 16 }, ok: 'final', falha: 'final', okFx: [{ item: 'p_lembranca_mestre', em: 'dono' }, { rep: 'memoria', v: -1 }], falhaFx: [{ flag: 'p_mestre_perdida' }, { rep: 'memoria', v: -1 }] },
        { t: 'Deixar a lembrança no espelho, para quem quiser ver', fx: [{ flag: 'p_mestre_deixou' }], ir: 'final' }
      ]
    },
    final: {
      txt: [
        'Você sai da Rua dos Ourives com os olhos secos de propósito e a carta do mestre no peito. A segunda lição não era sobre ele. Era sobre você, vist{dono.o} de onde ele estava. Teimos{dono.o}. Desajeitad{dono.o}. Amad{dono.o}, do jeito bravo dele.',
        'Agora falta só a torre.'
      ],
      extra: [
        { se: { item: 'p_lembranca_mestre' }, txt: 'O frasco no bolso está morno. Ele pagou isso para viver mais um ano. Você vai devolver.' },
        { se: { flag: 'p_mestre_perdida' }, txt: 'O espelho estourou e a lembrança escapou como fumaça pela rua, entrando em quem passava. Hoje, em Mil Espelhos, umas vinte pessoas vão sonhar com uma criança teimosa num pátio de terra. Nenhuma delas vai ser você.' },
        { se: { flag: 'p_mestre_deixou' }, txt: 'Atrás de você, uma menina para diante do terceiro espelho e ri da criança que cai e levanta. A mãe puxa a menina pela mão. A lembrança continua lá, cobrando.' }
      ],
      fx: [{ pessoal: 3 }, { missao: 'p_mestre', etapa: 3 }, { xp: 600 }, { log: 'O mestre de {dono} espera no alto da Torre de Vigia do Norte, no Ermo Branco.' }],
      op: [
        { t: 'Partir para o norte', fim: true },
        { t: 'Passar mais uma vez pelo espelho antes de ir', fim: true },
        { t: 'Cuspir na porta da Casa de Exibição', fx: [{ rep: 'memoria', v: -1 }], fim: true }
      ]
    }
  }
});

C.cena('p_mestre_4', {
  t: 'Aprender a Deixar Ir',
  nos: {
    ini: {
      txt: [
        'A Torre de Vigia do Norte é um dedo de pedra apontando para um céu branco. A guarnição está onde Jonas disse: no pátio, nas muralhas, nas escadas, em posição de sentido, cobertos de gelo, de lança em pé. Os corvos comeram os olhos. O vento passa pelas órbitas com um assobio.',
        'Quando {dono} cruza o portão, as cabeças viram. Todas juntas. O gelo estala nos pescoços. Ninguém sai da posição, mas as lanças baixam, devagar, até apontar para quem entrou.',
        'Ainda obedecem à última ordem: sentido, e ninguém passa.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} sacam as armas. As lanças congeladas acompanham o movimento.' }],
      op: [
        { t: 'Abrir caminho até a escada à força', luta: { inim: [['sepulcral', 2], ['esqueleto', 3]], ok: 'topo' } },
        { t: 'Gritar a ordem que ele nunca deu: descansar!', teste: { per: 'intimidacao', cd: 16 }, ok: 'descansar', falha: 'topo', falhaFx: [{ dano: '2d8', t: 'perf' }] },
        { t: '[Soldado de Durnhal] Dar a ordem de descansar do jeito da caserna', se: { antecedente: 'soldado' }, ir: 'descansar' }
      ]
    },
    descansar: {
      txt: [
        'A voz de {dono} bate nas muralhas e volta. Por um momento nada acontece. Depois, um por um, os soldados de gelo baixam a lança, abrem as pernas na largura dos ombros e põem as mãos nas costas. Alguns se sentam no chão do pátio, devagar, como velhos. Um encosta a cabeça no ombro do outro.',
        'Dois invernos de pé. Alguém finalmente mandou parar.'
      ],
      fx: [{ trevas: -1, em: 'dono' }],
      op: [
        { t: 'Subir a escada', ir: 'topo' },
        { t: 'Tirar o gelo do rosto de um deles antes de subir', ir: 'topo' }
      ]
    },
    topo: {
      txt: [
        'No alto da torre, de costas para o vento, de bastão em pé, está o mestre. Magro como sempre foi, mais magro agora, com uma crosta de gelo nos ombros e na barba. Os olhos se mexem. Acompanham {dono} desde o último degrau.',
        'Ele não fala. Talvez não consiga mais. Mas o corpo lembra: endireita as costas, segura o bastão com as duas mãos, e bate uma vez com a ponta no chão. É assim que ele sempre começou as aulas.'
      ],
      extra: [{ se: { item: 'p_lembranca_mestre' }, txt: 'No bolso de {dono}, o frasco da Rua dos Ourives esquenta, como bicho que sentiu o dono perto.' }],
      op: [
        { t: 'Aceitar a aula e lutar com ele', luta: { inim: [['p_mestre_inquieto', 1]], ok: 'vencido', derrota: 'derrota' } },
        { t: 'Devolver a lembrança engarrafada antes de qualquer golpe', se: { item: 'p_lembranca_mestre' }, mostrar: 'Você não trouxe a lembrança da Rua dos Ourives.', ir: 'lembranca' },
        { t: 'Baixar a arma e recusar a aula', ir: 'recusa' }
      ]
    },
    derrota: {
      txt: [
        '{dono} acorda no chão da torre com o bastão do mestre encostado no pescoço, sem pressão. Ele não termina o golpe. Nunca terminava.',
        'Depois de um tempo o bastão sobe, volta para a posição e bate uma vez no chão. Ainda não. Volte quando estiver pront{dono.o}. Ele espera.'
      ],
      fx: [{ cura: '1d8', em: 'todos' }],
      op: [
        { t: 'Descer a torre e voltar outro dia', fim: true },
        { t: 'Ficar sentad{dono.o} ao lado dele até o sol baixar', fim: true }
      ]
    },
    vencido: {
      txt: [
        'O mestre está de joelhos, com o bastão rachado no chão e o gelo dos ombros partido em pedaços. Não tenta levantar. Olha para cima, para {dono}, e espera.',
        'É a terceira lição. Ele não precisa dizer. Basta um golpe agora, no lugar certo, o que ele mesmo ensinou, e o corpo velho para de esperar.'
      ],
      op: [
        { t: 'Dar o último golpe', ir: 'golpe' },
        { t: 'Não. Ajoelhar do lado dele', ir: 'recusa' }
      ]
    },
    golpe: {
      txt: [
        '{dono} dá o golpe. Certo, limpo, no lugar que ele mostrou mil vezes num pátio de terra. O mestre não se mexe para evitar. No último instante, os olhos dele se fecham sozinhos, pela primeira vez em dois invernos.',
        'Ele cai de lado, devagar, e fica. Não levanta de noite. Não levanta de manhã. O vento leva o gelo da barba dele e não traz mais.',
        'Lá embaixo, no pátio, a guarnição inteira se deita no chão ao mesmo tempo, como se alguém tivesse finalmente dado a ordem de dormir.'
      ],
      extra: [{ se: { grupo: [2, 6] }, txt: 'Os companheiros de {dono} ficam na escada, de cabeça baixa. Ninguém sobe até {dono} chamar.' }],
      fx: [{ dom: 'p_ultima_licao', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_mestre', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} aprendeu a última lição no alto da Torre de Vigia do Norte.' }],
      op: [
        { t: 'Fechar a mão dele em volta do bastão rachado', fim: true },
        { t: 'Bater uma vez com a ponta da arma no chão, como ele fazia', fim: true },
        { t: 'Descer sem olhar para trás, como ele mandaria', fim: true }
      ]
    },
    lembranca: {
      txt: [
        '{dono} tira a rolha e encosta o frasco nos lábios gelados do mestre. A luz de fim de tarde entra nele como água em terra seca.',
        'Os olhos dele mudam. Não ficam vivos: ficam cheios. Ele olha {dono} e vê, de repente, a criança do pátio, e a criança de agora, e as duas são a mesma. A boca rachada se mexe. Sai o nome de {dono}, rouco, inteiro, e depois mais uma coisa: — Teimos{dono.o}.',
        'Então ele faz a última lição sozinho. Encosta o bastão no muro, senta na neve com as pernas cruzadas, fecha os olhos e para. Não precisa de golpe nenhum. Só estava esperando ser lembrado por quem ele ensinou.',
        'Ao lado dele, o bastão fica. Ele deixou para alguém.'
      ],
      fx: [{ tira: 'p_lembranca_mestre' }, { dom: 'p_ultima_licao', em: 'dono' }, { item: 'p_bastao_mestre', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_mestre', fim: 'concluida' }, { xp: 1000 }, { log: 'O mestre de {dono} lembrou do aluno e parou de esperar, no alto da torre.' }],
      op: [
        { t: 'Pegar o bastão', fim: true },
        { t: 'Ficar ao lado dele até a neve cobrir os dois ombros', fim: true }
      ]
    },
    recusa: {
      txt: [
        '{dono} não consegue. Ajoelha na neve ao lado do mestre e fica ali, de mãos vazias.',
        'Ele olha um tempo. Depois, devagar, empurra o bastão para as mãos de {dono}, endireita as costas e volta à posição, de frente para o vento. Vai continuar esperando. Talvez o próximo aluno aprenda. Talvez {dono} volte, um dia, com a lição aprendida.',
        'É uma derrota. Ele ensinou a perder também.'
      ],
      fx: [{ item: 'p_bastao_mestre', em: 'dono' }, { pessoal: 'fim' }, { missao: 'p_mestre', fim: 'concluida' }, { xp: 1000 }, { log: '{dono} não conseguiu deixar o mestre ir. Ele continua de pé na torre.' }],
      op: [
        { t: 'Descer a torre com o bastão dele', fim: true },
        { t: 'Prometer que volta', fim: true }
      ]
    }
  }
});
