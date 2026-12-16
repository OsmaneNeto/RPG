/* Crônicas de Vaelmor — missões secundárias do sul, parte 2: Vale Pútrido. Prefixo s_. */
'use strict';
C.arquivo('secundarias_sul');

/* ======================================================================
   VALE PÚTRIDO (nível 2 a 5)
   ====================================================================== */
C.pnj('s_ravasco', { n: 'Capitã Hilda Ravasco', desc: 'Comandante do Lazareto da Ponte Negra. Assina atestados de saúde e acha que ordem é o mesmo que justiça.' });

/* ---------- A Bênção Paga — julgamento (nível 2) ---------- */
C.pnj('s_gervasio', { n: 'Padre Gervásio Mund', desc: 'Capelão do Lazareto. Vende bênçãos de saúde a trezentas peças e divide o lucro com a capitã.' });
C.pnj('s_taissa', { n: 'Taíssa das Ervas', desc: 'Curandeira do Lazareto. Ferve a água, dá chá de salgueiro e não cobra. Por isso vai para a cal.' });
C.monstro('s_beato', { n: 'Beato da Capela', tipo: 'humanoide', nd: '1/8', ca: 10, pv: 10, m: [1, 0, 1, -1, 0, 0],
  ac: [{ n: 'Porrete', a: 3, d: '1d6+1', t: 'cont' }], ouro: '1d6', desc: 'Doente que comprou bênção fiado e paga servindo ao padre.' });
C.item('s_contas_gervasio', { n: 'Livro de Contas do Padre Gervásio', k: 'chave', $: 0, desc: 'Bênçãos vendidas, a parte do padre, a parte da capitã e vinte peças por semana para O. C.' });
C.efeito('s_licoes_taissa', { n: 'Lições de Taíssa', d: 'Água fervida, casca de salgueiro, vinagre nas feridas. Vantagem em Medicina.', vantPer: ['medicina'] });

C.missao('s_bencao_paga', {
  n: 'A Bênção Paga', tipo: 'secundaria', reg: 'vale_putrido', nv: 2, grupo: 'qualquer',
  desc: 'No Lazareto da Ponte Negra, uma curandeira que não cobra vai ser julgada por bruxaria pelo padre que vende bênçãos.',
  etapas: ['Reunir provas a favor de Taíssa das Ervas no Lazareto.', 'Falar no tribunal da cal, na beira das Fossas.', 'Decidir o que fazer com o que o julgamento revelou.']
});

C.cena('s_bencao_ini', {
  t: 'Trezentas Peças a Bênção',
  nos: {
    ini: {
      txt: [
        'O Lazareto da Ponte Negra é uma cidade de lona e tábua cercada por estacas pontudas. Soldados de Ferro vigiam o portão com panos de vinagre no rosto. Do lado de dentro, a febre-negra tosse em todos os sotaques.',
        'Na frente da capela há uma mesa coberta de veludo. Atrás dela, Padre Gervásio Mund, redondo e rosado, vende bênçãos de saúde. Trezentas peças cada. Sem bênção, a capitã não assina atestado. Sem atestado, ninguém sai.',
        'Ao lado da mesa, numa jaula de galinheiro, está uma mulher de cabelo grisalho e dedos verdes de erva. O padre aponta para ela no meio do sermão. — Taíssa das Ervas! A bruxa que traz a febre nos chás! Amanhã, o tribunal da cal decide!'
      ],
      extra: [{ se: { aspecto: 'peste', v: 'destruido' }, txt: 'Desde que Mãe Sepulcra foi destruída, ninguém mais morre da febre-negra. Os doentes apodrecem devagar e não morrem, e o padre agora vende bênção contra o apodrecer. O preço subiu.' }],
      op: [
        { t: 'Falar com Taíssa pelas grades da jaula', ir: 'taissa' },
        { t: 'Ouvir o que o padre tem a dizer', ir: 'padre' },
        { t: 'Ir embora', fim: true }
      ]
    },
    taissa: {
      txt: [
        '— Eu fervo a água. Faço chá de casca de salgueiro para a febre baixar. Lavo as feridas com vinagre e queimo os panos. É só isso. — Taíssa tem a voz rouca de quem fala com doente a noite inteira. — Meus doentes morrem menos. Os dele morrem abençoados.',
        '— Ele precisa que eu seja bruxa. Se eu curo de graça, quem compra bênção?',
        '— Na Rua das Tinas tem gente viva para contar. E o padre tem um livro de contas que não mostra a ninguém.'
      ],
      op: [
        { t: 'Prometer defendê-la no tribunal', fx: [{ missao: 's_bencao_paga', etapa: 0 }], ir: 'aceita' },
        { t: 'Ouvir o padre antes de decidir', ir: 'padre' },
        { t: 'Deixar Taíssa com o destino dela', fim: true }
      ]
    },
    padre: {
      txt: [
        'Gervásio fala com a mão no ombro de quem estiver mais perto, como um tio. — A febre é castigo, meus filhos. A bênção não se compra: se oferta. A oferta é que tem preço.',
        'Ele aponta a jaula com o queixo. — Aquela ali dá chá de graça. {Voces} acha{m} que remédio de graça funciona? — Baixa a voz. — Amanhã, no tribunal, quem falar contra ela leva a bênção pela metade do preço. Ou cem peças em moeda, se preferir.'
      ],
      op: [
        { t: 'Prometer falar contra Taíssa', fx: [{ missao: 's_bencao_paga', etapa: 0 }, { flag: 's_bencao_vendidos' }], ir: 'vendido' },
        { t: 'Ouvir Taíssa antes de decidir', ir: 'taissa' },
        { t: 'Ir embora', fim: true }
      ]
    },
    aceita: {
      txt: 'Taíssa segura as grades com força. — O tribunal é amanhã, na beira das Fossas. Não há muito tempo.',
      op: [
        { t: 'Prometer que ela não vai para a cal', fim: true },
        { t: 'Dizer só que vai ver o que dá para fazer', fim: true }
      ]
    },
    vendido: {
      txt: 'O padre sorri com todos os dentes. — Amanhã, então. Na beira das Fossas. Deus vê quem ajuda a fé.',
      op: [
        { t: 'Sorrir de volta para o padre', fim: true },
        { t: 'Sair sem olhar para a jaula', fim: true }
      ]
    }
  }
});

C.cena('s_bencao_provas', {
  t: 'Um Dia para Provar',
  nos: {
    ini: {
      txt: [
        'Um dia é pouco. O Lazareto é grande, sujo e cheio de gente com medo de falar alto.',
        'Mas medo também conta histórias, para quem sabe ouvir.'
      ],
      op: [
        { t: 'Começar pelas ruas dos doentes', ir: 'hub' },
        { t: 'Começar pela capela, enquanto o padre janta', ir: 'hub' }
      ]
    },
    hub: {
      txt: 'O sino da capela marca as horas. O tribunal é amanhã cedo.',
      op: [
        { t: 'Visitar os doentes da Rua das Tinas', se: { semFlag: 's_bencao_t1' }, fx: [{ flag: 's_bencao_t1' }], teste: { per: 'medicina', cd: 12 }, ok: 'tinas', falha: 'tinas_mal' },
        { t: 'Entrar na sacristia à noite e achar o livro de contas', se: { semFlag: 's_bencao_t2' }, fx: [{ flag: 's_bencao_t2' }], teste: { per: 'furtividade', cd: 13 }, ok: 'livro', falha: 'beatos' },
        { t: 'Conversar com a capitã Ravasco', se: { semFlag: 's_bencao_t3' }, fx: [{ flag: 's_bencao_t3' }], teste: { per: 'intuicao', cd: 13 }, ok: 'capita', falha: 'capita_mal' },
        { t: 'Ir ao tribunal da cal', fx: [{ missao: 's_bencao_paga', etapa: 1 }], cena: 's_bencao_tribunal' },
        { t: 'Passar pela jaula e dizer a Taíssa que ela não está sozinha', ir: 'jaula' }
      ]
    },
    tinas: {
      txt: [
        'A conta é simples. Na Rua das Tinas, onde Taíssa trabalhava, de cada dez doentes seis levantaram. Na Rua da Capela, de cada dez abençoados, dois.',
        'Uma tecelã de braço enfaixado aceita falar no tribunal. — Ela me deu chá e segurou minha mão. O padre me deu uma bênção e a conta.'
      ],
      fx: [{ flag: 's_bencao_tinas' }],
      op: [
        { t: 'Prometer à tecelã que ninguém vai tocar nela por falar', ir: 'hub' },
        { t: 'Ajudar a trocar as ataduras dela antes de ir', fx: [{ rep: 'povo', v: 1 }], ir: 'hub' }
      ]
    },
    tinas_mal: {
      txt: 'Os doentes tossem, gemem, desconfiam. Ninguém quer falar contra o padre tão perto da capela.',
      op: [
        { t: 'Deixar algumas moedas para o pão e sair', fx: [{ ouro: -5 }], ir: 'hub' },
        { t: 'Desistir da rua e tentar outra coisa', ir: 'hub' }
      ]
    },
    livro: {
      txt: [
        'O livro de contas está debaixo do altar, embrulhado num pano de missa. Bênçãos vendidas, trezentas peças cada. Metade vai para uma coluna marcada G. A outra metade, para uma coluna marcada H. R.',
        'E toda semana, vinte peças para O. C., "pelo elixir do padre". O padre não toma a própria bênção: toma o remédio do alquimista atrás da capela, Orsino Calvo.'
      ],
      fx: [{ flag: 's_bencao_livro' }, { flag: 's_bencao_orsino' }, { item: 's_contas_gervasio' }, { log: 'O padre Gervásio divide o lucro das bênçãos com a capitã Ravasco e compra remédio de Orsino Calvo.' }],
      op: [
        { t: 'Enfiar o livro debaixo da roupa e sair pela janela', ir: 'hub' },
        { t: 'Deixar o pano de missa dobrado no lugar, como estava', ir: 'hub' }
      ]
    },
    beatos: {
      txt: 'A sacristia não está vazia. Quatro beatos dormem no chão, doentes que compraram bênção fiado e pagam servindo. Um acorda, grita, e os outros pegam os porretes.',
      op: [{ t: 'Lutar contra os beatos', luta: { inim: [['s_beato', 4]], ok: 'livro', fuga: 'recua' } },
        { t: 'Pular a janela antes que acordem todos', ir: 'recua' }]
    },
    recua: {
      txt: 'A retirada pela janela da sacristia acaba com as mãos vazias e o padre avisado.',
      op: [
        { t: 'Xingar baixinho e procurar outro caminho', ir: 'hub' },
        { t: 'Ficar de longe vigiando a sacristia', ir: 'hub' }
      ]
    },
    capita: {
      txt: [
        'Hilda Ravasco despreza o padre e não esconde. — Ele vende, eu assino. É assim que se segura um lazareto: com gente que acha que pode sair um dia.',
        'Ela não se importa se Taíssa é bruxa. Não se importa se o padre é ladrão. Importa que ninguém saia sem pagar e que o portão não caia. Se o padre virar problema, ela larga o padre. Se o comércio virar problema, ela fecha o portão.'
      ],
      fx: [{ flag: 's_bencao_capita' }],
      op: [
        { t: 'Agradecer à capitã pela franqueza', ir: 'hub' },
        { t: 'Perguntar quanto ela ganha com cada bênção', ir: 'hub' }
      ]
    },
    capita_mal: {
      txt: 'Ravasco escuta, assente e não diz nada útil. Ela fala com a calma de quem tem trinta soldados.',
      op: [
        { t: 'Despedir-se com a mesma calma', ir: 'hub' },
        { t: 'Contar os soldados no caminho de volta', ir: 'hub' }
      ]
    },
    jaula: {
      txt: [
        'Taíssa está sentada no fundo da jaula, com os joelhos no peito. Quando vê quem chegou, ri baixinho. — Então tem alguém. Já é mais do que eu esperava.'
      ],
      op: [
        { t: 'Dar a ela um pedaço de pão pela grade', ir: 'hub' },
        { t: 'Perguntar o que mais pode ajudar no tribunal', ir: 'hub' }
      ]
    }
  }
});

C.cena('s_bencao_tribunal', {
  t: 'O Tribunal da Cal',
  nos: {
    ini: {
      txt: [
        'O tribunal da cal fica na beira das Fossas: uma tábua comprida estendida sobre a vala, e embaixo a cal branca, borbulhando onde encontra carne.',
        'Taíssa está de pé na ponta da tábua, com as mãos amarradas. O padre preside com um livro de rezas aberto. A capitã Ravasco assiste de longe, com dois soldados. O povo do Lazareto se espreme na beira, com medo da febre e mais medo ainda de perder o espetáculo.',
        'Gervásio abre os braços. — Quem fala por ela?'
      ],
      extra: [{ se: { flag: 's_bencao_vendidos' }, txt: 'O padre procura os olhos dos estrangeiros e faz um sinal discreto com a cabeça. É a hora combinada.' }],
      op: [
        { t: 'Defender Taíssa com os relatos da Rua das Tinas', se: { flag: 's_bencao_tinas' }, teste: { per: 'persuasao', cd: 11 }, ok: 'virada', falha: 'hesita' },
        { t: 'Abrir o livro de contas do padre diante do povo', se: { item: 's_contas_gervasio' }, ir: 'livro_aberto' },
        { t: 'Defender Taíssa só com palavras', teste: { per: 'persuasao', cd: 15 }, ok: 'virada', falha: 'hesita' },
        { t: 'Falar contra Taíssa, como o padre pediu', se: { flag: 's_bencao_vendidos' }, ir: 'vendidos' },
        { t: 'Aceitar a bolsa que o padre oferece por baixo da mesa', se: { semFlag: 's_bencao_vendidos' }, ir: 'vendidos' },
        { t: 'Agarrar Taíssa e fugir pela beira das Fossas', ir: 'agarra' }
      ]
    },
    hesita: {
      txt: 'O povo hesita. O padre não. — Palavras bonitas. A cal decide. — Dois beatos sobem na tábua para empurrar.',
      op: [
        { t: 'Agarrar Taíssa antes que a empurrem', ir: 'agarra' },
        { t: 'Deixar a cal decidir', ir: 'empurrada' }
      ]
    },
    agarra: {
      txt: 'A tábua balança. Os beatos gritam, os soldados de Ravasco correm para a beira da vala.',
      op: [{ t: 'Abrir caminho até o portão', luta: { inim: [['s_beato', 4], ['s_recruta', 2]], ok: 'fuga_taissa', fuga: 'empurrada' } },
        { t: 'Soltar Taíssa e recuar', ir: 'empurrada' }]
    },
    empurrada: {
      txt: [
        'Taíssa cai de costas. A cal se abre e se fecha. Ela grita uma vez, longo, e depois a cal borbulha sozinha.',
        'O padre fecha o livro de rezas. — Deus decidiu.'
      ],
      fx: [{ flag: 's_bencao_morta' }, { rep: 'povo', v: -1 }, { missao: 's_bencao_paga', fim: 'falhou' }, { xp: 50 }],
      op: [
        { t: 'Ficar até a cal parar de borbulhar', fim: true },
        { t: 'Cuspir aos pés do padre e ir embora', fim: true },
        { t: 'Ir à Rua das Tinas contar aos doentes de Taíssa', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    vendidos: {
      txt: [
        'A palavra de estrangeiros vale o dobro num lugar onde todo mundo tem medo de todo mundo. O povo murmura e se afasta da jaula vazia, como se a febre estivesse nela.',
        'Taíssa olha para quem a condenou e entende tudo de uma vez. Não pede nada. Os beatos empurram. A cal borbulha.',
        'Mais tarde, o padre entrega a bolsa sem nem olhar para dentro dela, como quem paga um carreteiro.'
      ],
      fx: [{ trevas: 2, em: 'escolher' }, { ouro: 100 }, { rep: 'povo', v: -2 }, { flag: 's_bencao_morta' }, { missao: 's_bencao_paga', fim: 'concluida' }, { xp: 100 }],
      op: [
        { t: 'Contar a bolsa longe da capela', fim: true },
        { t: 'Sair do Lazareto antes que a Rua das Tinas saiba', fim: true }
      ]
    },
    livro_aberto: {
      txt: [
        'O povo do Lazareto lê devagar, mas lê. Trezentas peças por bênção. Metade para G. Metade para H. R. Vinte por semana para o elixir do padre.',
        'Um homem ri, o riso mais feio que existe. — Ele não toma a própria bênção.'
      ],
      op: [
        { t: 'Erguer o livro bem alto', ir: 'virada' },
        { t: 'Ler a coluna H. R. olhando para a capitã', ir: 'virada' }
      ]
    },
    virada: {
      txt: [
        'O povo puxa Taíssa da tábua e a põe em terra firme. Depois, em silêncio, se vira para o padre.',
        'Gervásio recua até a beira da vala, segurando o livro de rezas como escudo. — Eu sou ungido! Eu sou ungido de Ferro!'
      ],
      fx: [{ missao: 's_bencao_paga', etapa: 2 }],
      op: [
        { t: 'Deixar a multidão fazer com ele o que ele queria fazer com Taíssa', fx: [{ trevas: 1, em: 'escolher' }], ir: 'padre_cal' },
        { t: 'Segurar a multidão e deixar o padre fugir', teste: { per: 'intimidacao', cd: 13 }, ok: 'padre_foge', falha: 'padre_cal' }
      ]
    },
    padre_cal: {
      txt: 'A cal não distingue ungido de bruxa. O padre afunda gritando o preço de cada bênção que vendeu, como se ainda desse tempo de devolver.',
      fx: [{ flag: 's_bencao_padre_morto' }],
      op: [
        { t: 'Assistir até o fim', ir: 'capita' },
        { t: 'Virar o rosto', ir: 'capita' }
      ]
    },
    padre_foge: {
      txt: 'Gervásio corre para o portão com a batina suja de cal. Os soldados deixam passar, porque ninguém deu ordem contrária. Ele some na estrada sem atestado nenhum.',
      fx: [{ flag: 's_bencao_padre_fugiu' }],
      op: [
        { t: 'Deixar que ele corra', ir: 'capita' },
        { t: 'Gritar atrás dele que a estrada também cobra', ir: 'capita' }
      ]
    },
    capita: {
      txt: [
        'Hilda Ravasco desce até a beira da vala, sem pressa. — Sem padre, sem bênção. Sem bênção, sem atestado. O portão do Lazareto está fechado até segunda ordem.',
        'O povo, que um minuto antes era uma turba, vira de novo um amontoado de doentes. A única porta de saída acabou de fechar.'
      ],
      op: [
        { t: 'Mostrar a Ravasco a coluna H. R. do livro de contas', se: { item: 's_contas_gervasio' }, ir: 'chantagem' },
        { t: 'Aceitar: Taíssa está viva, e isso basta por hoje', fx: [{ flag: 's_bencao_portao_fechado' }], ir: 'fim_taissa' },
        { t: 'Cuspir no chão e virar as costas para a capitã', fx: [{ flag: 's_bencao_portao_fechado' }], ir: 'fim_taissa' }
      ]
    },
    chantagem: {
      txt: [
        'Ravasco lê a coluna com o próprio nome. Fecha o livro. Não pede de volta: sabe que haveria cópia.',
        '— Trinta peças por atestado. Preço de papel e tinta. — Ela olha para os estrangeiros como quem decora rostos. — E {voces} some{m} do meu Lazareto.'
      ],
      fx: [{ flag: 's_bencao_chantagem' }, { rep: 'ferro', v: -1 }, { rep: 'povo', v: 2 }, { log: 'A capitã Ravasco passou a cobrar trinta peças pelo atestado. O livro de contas do padre garante a palavra dela.' }],
      op: [
        { t: 'Aceitar o trato da capitã', ir: 'fim_taissa' },
        { t: 'Lembrar a ela que existe cópia', ir: 'fim_taissa' }
      ]
    },
    fim_taissa: {
      txt: [
        'Taíssa volta para a Rua das Tinas no mesmo dia. Não faz discurso. Ferve água.',
        'Antes da partida, ela ensina o que sabe a quem quiser aprender: casca de salgueiro, vinagre, panos queimados, mãos lavadas antes e depois. — Não é milagre — diz. — É só não ter preguiça.',
        'Os doentes da Rua das Tinas juntam quarenta peças em cobre e deixam numa caneca. É tudo o que eles têm.'
      ],
      fx: [{ flag: 's_bencao_taissa_livre' }, { dom: 's_licoes_taissa', em: 'escolher' }, { ouro: 40 }, { missao: 's_bencao_paga', fim: 'concluida' }, { xp: 200 }],
      op: [
        { t: 'Aceitar a caneca de cobre da Rua das Tinas', fim: true },
        { t: 'Devolver as moedas aos doentes', fx: [{ ouro: -40 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    fuga_taissa: {
      txt: [
        'O portão fica para trás, e a estrada também. Taíssa corre de mãos amarradas até não aguentar, depois senta na beira de uma vala e ri, de nervoso.',
        '— Não posso voltar. Vou para a Abadia da Morte Una. As irmãs precisam de quem saiba ferver água.',
        'Antes de ir, ela ensina o que sabe, depressa, na beira da estrada: casca de salgueiro, vinagre, panos queimados. No Lazareto, o padre continua vendendo bênçãos.'
      ],
      fx: [{ flag: 's_bencao_taissa_abadia' }, { flag: 's_bencao_padre_segue' }, { rep: 'ferro', v: -1 }, { dom: 's_licoes_taissa', em: 'escolher' }, { missao: 's_bencao_paga', fim: 'concluida' }, { xp: 200 }],
      op: [
        { t: 'Acompanhar Taíssa até a curva da estrada', fim: true },
        { t: 'Dar a ela o que sobrar de comida', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.acao('lazareto', { t: 'Ver o que a multidão faz diante da capela', cena: 's_bencao_ini', missao: 's_bencao_paga', se: { missao: 's_bencao_paga', estado: 'nova' }, ico: 'fala' });
C.acao('lazareto', { t: 'Procurar provas para o julgamento de Taíssa', cena: 's_bencao_provas', missao: 's_bencao_paga', se: { missao: 's_bencao_paga', etapa: 0 }, ico: 'olho' });
C.acao('lazareto', { t: 'Ir ao tribunal da cal', cena: 's_bencao_tribunal', missao: 's_bencao_paga', se: { missao: 's_bencao_paga', etapa: 1 }, ico: 'caveira' });
C.rumor({ reg: 'vale_putrido', txt: 'No Lazareto, o padre vende bênção a trezentas peças. Sem bênção, a capitã não assina atestado. Amanhã ele julga uma curandeira que não cobra nada.', se: { missao: 's_bencao_paga', estado: 'nova' } });

/* ---------- O Destilador de Febre — investigação (nível 4), aberta por Covas Rasas ou A Bênção Paga ---------- */
C.pnj('s_orsino', { n: 'Mestre Orsino Calvo', desc: 'Alquimista do Lazareto da Ponte Negra. Destila o único remédio que funciona contra a febre-negra, a partir de quem não pode reclamar.' });
C.pnj('s_benedita', { n: 'Irmã Benedita', desc: 'Porteira da Abadia da Morte Una. Sabe que vão queimar a abadia e faz o certo mesmo assim.' });
C.monstro('s_capanga', { n: 'Capanga da Botica', tipo: 'humanoide', nd: '1/2', ca: 13, pv: 22, m: [2, 1, 1, -1, 0, -1],
  ac: [{ n: 'Porrete Ferrado', a: 4, d: '1d8+2', t: 'cont' }], ouro: '2d6' });
C.item('s_elixir_calvo', { n: 'Elixir Calvo', k: 'consumivel', cura: '2d4+2', remove: ['envenenado'], $: 120, desc: 'Remédio destilado de sangue de sobrevivente. Recupera 2d4 + 2 PV e encerra a condição envenenado.' });
C.item('s_notas_orsino', { n: 'Anotações de Orsino Calvo', k: 'chave', $: 0, desc: 'A receita do Elixir Calvo. Na margem: "sangue doado rende igual, mais lento".' });

C.missao('s_destilador', {
  n: 'O Destilador de Febre', tipo: 'secundaria', reg: 'vale_putrido', nv: 4, grupo: 'qualquer',
  desc: 'Orsino Calvo compra mortos de Vau e vende cura aos ricos do Lazareto. O remédio funciona. O preço é outro.',
  etapas: ['Encontrar Orsino Calvo na botica atrás da capela do Lazareto.', 'Entrar à noite pela porta dos fundos da botica.', 'Decidir o destino de Orsino e do remédio dele.', 'Levar as anotações de Orsino à Abadia da Morte Una.']
});

C.cena('s_dest_ini', {
  t: 'A Botica Calvo',
  nos: {
    ini: {
      txt: [
        'A Botica Calvo fica atrás da capela, numa casa de pedra caiada que destoa do resto do Lazareto. Cheira a vinagre, a alecrim e a uma coisa doce por baixo que o alecrim não cobre.',
        'Na fila da porta, gente de capa boa: oficiais de Ferro, mercadores, a mulher do intendente. Do outro lado da cerca, os pobres do Lazareto olham a fila como quem olha uma mesa de banquete.',
        'Orsino Calvo é magro, de luvas, educado. Cantarola enquanto pesa pó numa balança. — Elixir Calvo, duzentas peças a dose. Três doses curam a febre-negra se ela não tiver passado do pescoço. É o único remédio que funciona em Vaelmor. — Ele sorri. — Não é propaganda. É inventário.'
      ],
      extra: [
        { se: { item: 's_livro_bras' }, txt: 'O livro-razão de Brás Lodeiro pesa na bolsa. Quinze peças por corpo, e a mesma inicial na última coluna: O. C.' },
        { se: { aspecto: 'peste', v: 'destruido' }, txt: 'Desde que a Peste foi destruída, a febre-negra não mata mais. Também não vai embora: os doentes apodrecem acordados. O elixir não cura mais nada, só alivia. Orsino cobra o mesmo preço.' }
      ],
      fx: [{ missao: 's_destilador', etapa: 0 }],
      op: [
        { t: 'Fingir que {voces} {tem} corpos frescos para vender', teste: { per: 'enganacao', cd: 13 }, ok: 'lab', falha: 'desconfia' },
        { t: 'Mostrar o livro de Brás e perguntar quanto vale o silêncio', se: { item: 's_livro_bras' }, ir: 'suborno' },
        { t: 'Sair e voltar à noite pelos fundos', fx: [{ missao: 's_destilador', etapa: 1 }], fim: true }
      ]
    },
    lab: {
      txt: [
        'Orsino leva os vendedores ao laboratório como um mercador mostra o armazém. Alambiques de cobre, fogareiros, potes de vidro com etiquetas de letra miúda: "fígado, 19 anos, afogado, Vau". "Fígado, 22 anos, queda, Vau".',
        '— Pago quinze por corpo moço e sem febre. Vinte se vier no sal. — Ele aponta uma porta de ferro no fundo, trancada. — Ali é a enfermaria. Ali, não.'
      ],
      op: [
        { t: 'Forçar a porta da enfermaria agora', fx: [{ missao: 's_destilador', etapa: 1 }], cena: 's_dest_fundos' },
        { t: 'Sair e voltar à noite', fx: [{ missao: 's_destilador', etapa: 1 }], fim: true }
      ]
    },
    desconfia: {
      txt: 'Orsino para de cantarolar. — Quem vende morto não pergunta preço na frente da fila. — Ele faz um gesto, e dois capangas encostam na porta. — Passar bem.',
      fx: [{ flag: 's_dest_alerta' }],
      op: [{ t: 'Sair e voltar à noite', fx: [{ missao: 's_destilador', etapa: 1 }], fim: true },
        { t: 'Dizer aos capangas que voltam para buscar a dose', fx: [{ missao: 's_destilador', etapa: 1 }], fim: true }]
    },
    suborno: {
      txt: [
        'Orsino folheia o livro com as luvas, devagar. — Brás escreve bem para um coveiro.',
        'Ele abre uma gaveta e conta cento e cinquenta peças em cima do balcão, em pilhas de dez. — Pelo livro e pela memória curta de todos. Ninguém sai ferido, e o remédio continua sendo feito.'
      ],
      op: [
        { t: 'Aceitar as peças e queimar o livro', fx: [{ ouro: 150 }, { tira: 's_livro_bras' }, { trevas: 1, em: 'escolher' }, { missao: 's_destilador', fim: 'concluida' }, { xp: 100 }], ir: 'comprado' },
        { t: 'Recusar e exigir ver o que há atrás da porta de ferro', teste: { per: 'intimidacao', cd: 14 }, ok: 'abre', falha: 'desconfia' }
      ]
    },
    abre: {
      txt: 'Orsino pesa as opções como pesa pó. Depois tira uma chave do colete. — Vão odiar o que vão ver. Todo mundo odeia, até entender.',
      op: [{ t: 'Entrar na enfermaria', fx: [{ missao: 's_destilador', etapa: 1 }], cena: 's_dest_fundos' },
        { t: 'Tirar a chave da mão dele e abrir sem esperar', fx: [{ missao: 's_destilador', etapa: 1 }], cena: 's_dest_fundos' }]
    },
    comprado: {
      txt: 'O livro de Brás queima no fogareiro de destilar, página por página. Orsino volta a cantarolar antes da última página virar cinza.',
      op: [
        { t: 'Guardar as peças e sair pela fila de gente rica', fim: true },
        { t: 'Comprar uma dose de elixir com parte do dinheiro', fx: [{ ouro: -120 }, { item: 's_elixir_calvo' }], fim: true }
      ]
    }
  }
});

C.cena('s_dest_fundos', {
  t: 'A Enfermaria dos Fundos',
  nos: {
    ini: {
      txt: [
        'A enfermaria dos fundos é um galpão comprido e limpo, com camas de ferro em fila. Em cada cama, um sobrevivente da febre-negra: pálidos, magros, vivos. Têm os pulsos presos com tiras de couro e um canudo de junco enfiado na veia do braço, pingando numa bacia de cobre.',
        'São nove. Alguns dormem. Um homem de barba conta as gotas em voz baixa, porque não tem mais nada para contar.',
        'Dois capangas jogam dados perto do fogareiro. Um terceiro, maior, cochila numa cadeira com um porrete no colo.'
      ],
      extra: [
        { se: [{ flag: 's_covas_nome' }, { semFlag: 's_covas_bras_livre' }], txt: 'Na última cama, uma moça de cabelo curto levanta a cabeça ao ouvir alguém falar em Vau-das-Lápides. Chama-se Lívia Lodeiro. O pai dela é coveiro.' },
        { se: { flag: 's_dest_alerta' }, txt: 'Orsino reforçou a guarda depois da visita de hoje. Há um capanga a mais na porta.' },
        { se: [{ flag: 's_covas_recado' }, { flag: 's_covas_nome' }, { semFlag: 's_covas_bras_livre' }], txt: 'Quem prometeu a Brás Lodeiro pode cumprir agora: Lívia está ali, e ainda não sabe que o pai tentou.' }
      ],
      op: [
        { t: 'Entrar sem ser visto e soltar os presos', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'soltos', falha: 'guardas' },
        { t: 'Derrubar os capangas', ir: 'guardas' },
        { t: 'Examinar primeiro o que Orsino faz com o sangue', se: { semFlag: 's_dest_t1' }, fx: [{ flag: 's_dest_t1' }], teste: { per: 'medicina', cd: 13 }, ok: 'entende', falha: 'guardas' }
      ]
    },
    entende: {
      txt: [
        'Pelos cadernos pregados na parede: o sangue de quem sobreviveu carrega o que venceu a febre. Orsino mistura com extrato de fígado de gente moça e sã, destilado sete vezes. Funciona em sete de cada dez doentes.',
        'Mas ninguém precisa ficar amarrado para dar sangue. Basta pouco, de muita gente, de vez em quando. Amarrar só é mais barato do que pedir.'
      ],
      fx: [{ flag: 's_dest_entende' }],
      op: [
        { t: 'Entrar sem ser visto e soltar os presos', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'soltos', falha: 'guardas' },
        { t: 'Derrubar os capangas', ir: 'guardas' }
      ]
    },
    guardas: {
      txt: 'Um dado cai no chão. Os capangas se levantam, e o grandão acorda sorrindo, com o porrete já na mão.',
      op: [
        { t: 'Lutar', se: { semFlag: 's_dest_alerta' }, luta: { inim: [['s_capanga', 3], ['capitao_bandido', 1]], ok: 'soltos', fuga: 'recua' } },
        { t: 'Lutar', se: { flag: 's_dest_alerta' }, luta: { inim: [['s_capanga', 4], ['capitao_bandido', 1]], ok: 'soltos', fuga: 'recua' } },
        { t: 'Erguer as mãos e dizer que é inspeção da capitã', teste: { per: 'enganacao', cd: 15 }, ok: 'soltos', falha: 'recua' },
        { t: 'Recuar antes que fechem a porta', ir: 'recua' }
      ]
    },
    recua: {
      txt: 'A retirada é pela mesma porta da entrada, com os capangas gritando atrás. Os presos continuam nas camas. Amanhã a porta estará mais trancada.',
      op: [
        { t: 'Prometer em voz baixa aos presos que vai voltar', fim: true },
        { t: 'Sumir no escuro do Lazareto', fim: true }
      ]
    },
    soltos: {
      txt: [
        'As tiras de couro saem. Os canudos saem com um gemido. Alguns sobreviventes não conseguem ficar de pé; outros choram; o homem de barba continua contando gotas que já não pingam.',
        'Uma lamparina aparece na porta do laboratório. É Orsino, de camisola e luvas.'
      ],
      fx: [{ flag: 's_dest_livres' }, { missao: 's_destilador', etapa: 2 }],
      op: [{ t: 'Encarar Orsino', cena: 's_dest_orsino' },
        { t: 'Pôr-se entre Orsino e os presos', cena: 's_dest_orsino' },
        { t: 'Mandar os presos saírem antes de falar com ele', cena: 's_dest_orsino' }]
    }
  }
});

C.cena('s_dest_orsino', {
  t: 'A Conta de Orsino',
  nos: {
    ini: {
      txt: [
        'Orsino não grita nem foge. Põe a lamparina numa prateleira e tira as luvas, devagar, dedo por dedo.',
        '— Cada um deles salva quarenta. A conta é simples. Nove na cama, trezentos e sessenta de pé lá fora. Eu nunca matei ninguém. Brás desenterra, a febre mata. Eu sou o único que transforma isso em remédio.',
        '— Se eu morrer hoje, quem paga não sou eu. São os quarenta de cada cama. Agora, quem quiser me julgar, que julgue. Mas que julgue de barriga cheia, como os meus fregueses.'
      ],
      op: [
        { t: 'Deixar que ele termine de falar', ir: 'escolha' },
        { t: 'Mostrar a ele os pulsos do homem de barba', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Os sobreviventes soltos assistem das camas, em silêncio.',
      op: [
        { t: 'Procurar as anotações da receita', se: { semFlag: 's_dest_t2' }, fx: [{ flag: 's_dest_t2' }], teste: { per: 'arcanismo', cd: 14 }, ok: 'formula', falha: 'formula_mal' },
        { t: 'Obrigá-lo a vender o elixir pelo preço do vinagre', se: { semFlag: 's_dest_t3' }, fx: [{ flag: 's_dest_t3' }], teste: { per: 'intimidacao', cd: 14 }, ok: 'obriga', falha: 'ri' },
        { t: 'Matar Orsino', se: { semFlag: 's_dest_formula' }, fx: [{ trevas: 1, em: 'escolher' }], ir: 'morto' },
        { t: 'Matar Orsino agora que a receita está salva', se: { flag: 's_dest_formula' }, fx: [{ trevas: 1, em: 'escolher' }], ir: 'morto_receita' },
        { t: 'Deixá-lo vivo, sem a receita e sem os presos', se: { flag: 's_dest_formula' }, ir: 'vivo' },
        { t: 'Aceitar sociedade: metade dos lucros e silêncio', ir: 'socio' },
        { t: 'Entregá-lo à capitã Ravasco', ir: 'capita' }
      ]
    },
    formula: {
      txt: 'Entre frascos e cadernos, as anotações certas: proporções, tempos de destilação, sete passagens pelo alambique. E uma nota na margem, com a letra do próprio Orsino, que ele nunca seguiu: "sangue doado rende igual, mais lento".',
      fx: [{ flag: 's_dest_formula' }, { item: 's_notas_orsino' }],
      op: [
        { t: 'Guardar as anotações e olhar Orsino nos olhos', ir: 'escolha' },
        { t: 'Ler a nota da margem em voz alta para ele', ir: 'escolha' }
      ]
    },
    formula_mal: {
      txt: 'Os cadernos estão em cifra de boticário. Orsino observa a busca com paciência de professor. — Levaria um ano para entender. Eu levei seis.',
      op: [
        { t: 'Largar os cadernos na mesa', ir: 'escolha' },
        { t: 'Perguntar quem ensinou a cifra a ele', ir: 'escolha' }
      ]
    },
    obriga: {
      txt: [
        'Orsino calcula. Dá para ver as contas passando atrás dos olhos. — De graça, não. Pelo preço do vinagre. Vinte peças a dose, para quem não tem as duzentas.',
        'Ele cumpre. Por uma lua, a fila da botica fica comprida e pobre. Depois os estrangeiros vão embora, e o preço volta a subir devagar, de cinco em cinco.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { missao: 's_destilador', fim: 'concluida' }, { xp: 400 }],
      op: [
        { t: 'Avisar que alguém vai voltar para conferir o preço', fim: true },
        { t: 'Comprar a primeira dose barata para o homem de barba', fx: [{ ouro: -20 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    ri: {
      txt: 'Orsino ri, educado. — Ameaça de quem vai embora amanhã não assusta quem fica.',
      op: [
        { t: 'Deixar o sorriso dele morrer sozinho', ir: 'escolha' },
        { t: 'Quebrar um alambique, só para ver o susto', ir: 'escolha' }
      ]
    },
    morto: {
      txt: [
        'Orsino cai entre as bacias de cobre, e o sangue dele se mistura ao dos outros. Ninguém vai destilar nada disso.',
        'Com ele morre a receita. Na semana seguinte, a fila da botica fecha. Na outra, os oficiais de Ferro começam a morrer de febre como todo mundo.'
      ],
      fx: [{ flag: 's_dest_orsino_morto' }, { missao: 's_destilador', fim: 'concluida' }, { xp: 400 }],
      op: [
        { t: 'Levar os sobreviventes até a Rua das Tinas', fim: true },
        { t: 'Apagar a lamparina e sair', fim: true }
      ]
    },
    morto_receita: {
      txt: 'Orsino cai entre as bacias de cobre. As anotações dele estão a salvo, e quem as leva sabe para onde.',
      fx: [{ flag: 's_dest_orsino_morto' }, { missao: 's_destilador', etapa: 3 }, { xp: 200 }],
      op: [
        { t: 'Sair com as anotações apertadas contra o peito', fim: true },
        { t: 'Levar também os sobreviventes para fora do Lazareto', fim: true }
      ]
    },
    vivo: {
      txt: 'Orsino fica no galpão vazio, olhando as camas sem ninguém. — Vou recomeçar — ele diz, sem ameaça, como quem anuncia o tempo. — Sempre tem alguém que sobrevive.',
      fx: [{ missao: 's_destilador', etapa: 3 }, { xp: 200 }],
      op: [
        { t: 'Dizer a ele que, da próxima vez, alguém pergunta antes', fim: true },
        { t: 'Deixar que recomece, se tiver coragem', fim: true }
      ]
    },
    socio: {
      txt: [
        'Orsino estende a mão sem luva. — Metade, paga por lua, aqui mesmo. E ninguém mais entra pela porta dos fundos.',
        'Os capangas voltam com tiras de couro novas. Os nove voltam para as camas. O homem de barba volta a contar as gotas.'
      ],
      fx: [{ ouro: 200 }, { trevas: 2, em: 'escolher' }, { rep: 'povo', v: -2 }, { flag: 's_dest_socio' }, { missao: 's_destilador', fim: 'concluida' }, { xp: 200 }],
      op: [
        { t: 'Apertar a mão dele', fim: true },
        { t: 'Sair sem olhar para as camas', fim: true }
      ]
    },
    capita: {
      txt: [
        'Ravasco chega com quatro soldados, ouve tudo e agradece. Leva Orsino "sob custódia" e os nove sobreviventes "para o quartel, onde serão mais bem guardados".',
        'De manhã, Orsino está de volta à botica. Os nove estão no quartel, com canudos novos e soldados em vez de capangas. A capitã é freguesa.'
      ],
      fx: [{ rep: 'ferro', v: 1 }, { missao: 's_destilador', fim: 'concluida' }, { xp: 200 }],
      op: [
        { t: 'Agradecer à capitã, como ela espera', fim: true },
        { t: 'Prometer em silêncio que isso não acaba aqui', fim: true }
      ]
    }
  }
});

C.cena('s_dest_abadia', {
  t: 'Sangue Dado',
  nos: {
    ini: {
      txt: [
        'Irmã Benedita, a porteira da Abadia da Morte Una, lê as anotações de Orsino devagar, com o dedo seguindo a linha. Lá dentro, moribundos esperam a vez de morrer direito.',
        '— Sangue dado, não tirado. Isso a gente sabe fazer. Vamos pedir a quem sarou. Quem quiser, dá. Quem não quiser, não dá.',
        'Ela fecha o caderno. — Quando a Inquisição souber que hereges da Morte Una curam de graça a febre que os boticários de Ferro vendem caro, vão queimar a abadia com a gente dentro. Vale a pena.'
      ],
      extra: [
        { se: { flag: 's_bencao_taissa_abadia' }, txt: 'Taíssa das Ervas já trabalha aqui, de avental e mangas arregaçadas. Lê a receita por cima do ombro da irmã e sorri pela primeira vez.' },
        { se: { flag: 's_bencao_taissa_livre' }, txt: 'Uma cópia pode chegar a Taíssa das Ervas, na Rua das Tinas do Lazareto. Ela sabe ferver água. Agora vai saber o resto.' }
      ],
      op: [
        { t: 'Deixar as anotações com as irmãs', fx: [{ tira: 's_notas_orsino' }, { rep: 'igreja', v: 2 }, { rep: 'povo', v: 1 }, { item: 's_elixir_calvo', q: 2 }, { missao: 's_destilador', fim: 'concluida' }, { xp: 200 }], ir: 'fim' },
        { t: 'Cobrar das irmãs pelas anotações', fx: [{ tira: 's_notas_orsino' }, { ouro: 60 }, { rep: 'igreja', v: 1 }, { missao: 's_destilador', fim: 'concluida' }, { xp: 200 }], ir: 'cobrado' }
      ]
    },
    fim: {
      txt: 'Nos meses seguintes, uma fila diferente se forma na porta da abadia: gente que sarou, de braço estendido. Benedita manda para os estrangeiros as duas primeiras doses, embrulhadas em pano limpo.',
      op: [
        { t: 'Deixar uma doação para o pão das irmãs', fx: [{ ouro: -20 }, { rep: 'igreja', v: 1 }], fim: true },
        { t: 'Pedir a Benedita que reze pelos nove das camas', fim: true }
      ]
    },
    cobrado: {
      txt: 'Benedita junta sessenta peças em moedas pequenas, o dinheiro do pão do mês, e entrega sem comentar. As irmãs vão comer menos. A receita fica.',
      op: [
        { t: 'Contar as moedas pequenas no portão', fim: true },
        { t: 'Devolver metade e ir embora', fx: [{ ouro: -30 }], fim: true }
      ]
    }
  }
});

C.acao('lazareto', { t: 'Procurar a botica de Orsino Calvo', cena: 's_dest_ini', missao: 's_destilador', se: [{ missao: 's_destilador', estado: 'nova' }, { ou: [{ flag: 's_covas_nome' }, { flag: 's_bencao_orsino' }] }], ico: 'porta' });
C.acao('lazareto', { t: 'Entrar à noite pelos fundos da botica', cena: 's_dest_fundos', missao: 's_destilador', se: { missao: 's_destilador', etapa: 1 }, ico: 'porta' });
C.acao('abadia_ilvane', { t: 'Entregar as anotações de Orsino às irmãs', cena: 's_dest_abadia', missao: 's_destilador', se: { missao: 's_destilador', etapa: 3 }, ico: 'mao' });

/* ---------- Ribeira Verde Arde ao Amanhecer — resgate com dilema (nível 3) ---------- */
C.pnj('s_celeste', { n: 'Dona Celeste', desc: 'A mais velha de Ribeira Verde. Fica com os doentes para que os sãos possam fugir.' });
C.pnj('s_teobaldo', { n: 'Sargento Teobaldo Gris', desc: 'Comanda o cordão em volta de Ribeira Verde. Acredita que morrer em ordem é melhor do que viver em desordem.' });
C.pnj('s_jonas', { n: 'Jonas Vidal', desc: 'Recruta de Ferro de dezessete anos. Chora no Último Gole porque amanhã vai acender o fogo.' });

C.missao('s_ribeira', {
  n: 'Ribeira Verde Arde ao Amanhecer', tipo: 'secundaria', reg: 'vale_putrido', nv: 3, grupo: 'qualquer',
  desc: 'O Império de Ferro vai queimar uma aldeia de quarentena com os moradores dentro. Doze têm febre. Vinte e oito, não.',
  etapas: ['Chegar a Ribeira Verde antes do amanhecer.', 'Tirar da aldeia quem for possível.', 'Levar os sobreviventes para um lugar que os aceite.']
});

C.cena('s_rib_soldado', {
  t: 'O Recruta do Último Gole',
  nos: {
    ini: {
      txt: [
        'O recruta tem dezessete anos e o Juramento ainda em carne viva no peito. Bebe sozinho num canto do Último Gole e chora sem esconder, porque já não tem força para isso.',
        '— Amanhã cedo a gente queima Ribeira Verde. Aldeia de pescador, rio acima. Quarenta pessoas, doze com febre. Ordem da capitã: ninguém entra, ninguém sai, e ao amanhecer, fogo. Morrer em ordem, ela diz.',
        '— Minha prima casou lá. Tem um menino de cinco anos.'
      ],
      op: [
        { t: 'Perguntar onde o cordão é mais fraco', teste: { per: 'persuasao', cd: 11 }, ok: 'brecha', falha: 'medo' },
        { t: 'Ir até Ribeira Verde agora', fx: [{ missao: 's_ribeira', etapa: 0 }], cena: 's_rib_aldeia' },
        { t: 'Denunciar o recruta à capitã por falar demais', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'ferro', v: 1 }], ir: 'denuncia' },
        { t: 'Deixá-lo com a bebida', fim: true }
      ]
    },
    brecha: {
      txt: 'Jonas desenha na mesa com o dedo molhado de cerveja: o cordão, as fogueiras de vigia, e um ponto onde o rio faz curva e os juncos são altos. — Ali fica o Calixto. Ele dorme. Sempre dorme.',
      fx: [{ flag: 's_rib_brecha' }],
      op: [
        { t: 'Ir até Ribeira Verde agora', fx: [{ missao: 's_ribeira', etapa: 0 }], cena: 's_rib_aldeia' },
        { t: 'Deixá-lo com a bebida', fim: true }
      ]
    },
    medo: {
      txt: 'Jonas olha em volta e se cala. Já falou demais para um soldado de Ferro, e sabe disso.',
      op: [
        { t: 'Ir até Ribeira Verde agora', fx: [{ missao: 's_ribeira', etapa: 0 }], cena: 's_rib_aldeia' },
        { t: 'Deixá-lo com a bebida', fim: true }
      ]
    },
    denuncia: {
      txt: 'Ravasco escuta, agradece e manda buscar o recruta. De manhã, Jonas Vidal está no pelourinho do portão, com as costas abertas, e no horizonte Ribeira Verde arde como qualquer outra manhã.',
      fx: [{ flag: 's_rib_queimada' }, { missao: 's_ribeira', etapa: 0 }, { missao: 's_ribeira', fim: 'falhou' }],
      op: [
        { t: 'Passar pelo pelourinho sem olhar', fim: true },
        { t: 'Deixar um cantil de água ao pé do pelourinho', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('s_rib_menino', {
  t: 'O Menino dos Juncos',
  nos: {
    ini: {
      txt: [
        'Um menino sai correndo dos juncos, descalço, com lama até o pescoço. Atrás dele, longe, latidos de cão e uma corneta de Ferro.',
        'Ele se agarra a quem estiver mais perto. — Ribeira Verde. Vão queimar Ribeira Verde amanhã. Minha mãe está lá. Ela não tem febre, eu juro, eu juro.',
        'Os latidos chegam mais perto.'
      ],
      op: [
        { t: 'Esconder o menino dos soldados', teste: { per: 'furtividade', cd: 12 }, ok: 'escondido', falha: 'achado' },
        { t: 'Entregar o menino aos soldados', fx: [{ trevas: 1, em: 'escolher' }], ir: 'entregue' }
      ]
    },
    escondido: {
      txt: 'Dois recrutas e um cão passam a dez passos, xingando a lama. Quando somem, o menino solta o ar. Chama-se Lino. Sabe o caminho pelos juncos até a aldeia.',
      fx: [{ flag: 's_rib_lino' }],
      op: [
        { t: 'Ir com Lino até Ribeira Verde', fx: [{ missao: 's_ribeira', etapa: 0 }], cena: 's_rib_aldeia' },
        { t: 'Mandar Lino se esconder e seguir viagem', fim: true }
      ]
    },
    achado: {
      txt: 'O cão acha primeiro. Dois recrutas chegam atrás, de lança baixa. — Esse aí fugiu do cordão. Devolve.',
      op: [
        { t: 'Proteger o menino', luta: { inim: [['s_recruta', 2], ['lobo', 1]], ok: 'escondido', fuga: 'entregue' } },
        { t: 'Entregar o menino', fx: [{ trevas: 1, em: 'escolher' }], ir: 'entregue' }
      ]
    },
    entregue: {
      txt: 'Lino é arrastado de volta para os juncos, gritando pela mãe até a voz sumir. Ao amanhecer, uma coluna de fumaça sobe rio acima.',
      fx: [{ flag: 's_rib_queimada' }, { missao: 's_ribeira', etapa: 0 }, { missao: 's_ribeira', fim: 'falhou' }],
      op: [
        { t: 'Seguir caminho sem olhar a fumaça', fim: true },
        { t: 'Olhar a fumaça até ela sumir', fim: true }
      ]
    }
  }
});

C.cena('s_rib_aldeia', {
  t: 'O Cordão de Ribeira Verde',
  nos: {
    ini: {
      txt: [
        'Ribeira Verde é um punhado de casas sobre estacas, à beira de um rio verde e lento. Em volta, um cordão de estacas pontudas e fogueiras de vigia. Os recrutas de Ferro empilham feixes de junco seco contra as paredes. Ao amanhecer, é só acender.',
        'O Sargento Teobaldo Gris anda de fogueira em fogueira, contando os feixes. É um homem cansado que acredita em ordem.'
      ],
      extra: [{ se: { flag: 's_rib_lino' }, txt: 'Lino aponta uma casa com redes penduradas na varanda. — É ali. A luz está acesa.' }],
      op: [
        { t: 'Passar pelo cordão sem ser visto', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'dentro', falha: 'cordao' },
        { t: 'Atravessar pela curva do rio, onde o recruta Calixto dorme', se: { flag: 's_rib_brecha' }, teste: { per: 'furtividade', cd: 13, quem: 'grupo', vant: true }, ok: 'dentro', falha: 'cordao' },
        { t: 'Pagar ao sargento para olhar para o outro lado até o amanhecer (50 po)', se: { ouro: 50 }, mostrar: 'Precisa de 50 po.', fx: [{ ouro: -50 }], ir: 'suborno' },
        { t: '[Com o segredo da capitã] Mandar um recado a Ravasco pelo sargento', se: { flag: 's_bencao_chantagem' }, ir: 'adiado' },
        { t: 'Atacar o cordão', ir: 'cordao' }
      ]
    },
    suborno: {
      txt: 'Teobaldo conta as moedas duas vezes. — Até o sol. Depois é fogo, com ou sem {voces} lá dentro. — Ele vira as costas e vai contar feixes do outro lado.',
      op: [
        { t: 'Atravessar o cordão sem pressa', ir: 'dentro' },
        { t: 'Dizer ao sargento que ele vai lembrar desta noite', ir: 'dentro' }
      ]
    },
    cordao: {
      txt: 'Uma tocha se ergue. — Quem vem lá? — O sargento puxa a espada e os recrutas largam os feixes.',
      op: [{ t: 'Lutar contra o cordão', luta: { inim: [['s_sargento', 1], ['s_recruta', 4]], ok: 'rompido', fuga: 'fora' } },
        { t: 'Fugir pelos juncos antes que cerquem', ir: 'fora' }]
    },
    rompido: {
      txt: 'O cordão está quebrado e o sargento no chão, segurando a barriga. Os recrutas que sobraram correm para o Lazareto. Até o meio da manhã, a capitã vai saber.',
      fx: [{ rep: 'ferro', v: -1 }, { flag: 's_rib_cordao_rompido' }],
      op: [
        { t: 'Amarrar o sargento e levar as tochas dele', ir: 'dentro' },
        { t: 'Deixar o sargento sangrando na lama', ir: 'dentro' }
      ]
    },
    fora: {
      txt: 'A fuga pelos juncos termina longe, com as fogueiras de vigia do cordão para trás. Ao amanhecer, a fumaça sobe de Ribeira Verde como prometido.',
      fx: [{ flag: 's_rib_queimada' }, { missao: 's_ribeira', fim: 'falhou' }],
      op: [
        { t: 'Voltar ao Lazareto e beber até esquecer', fim: true },
        { t: 'Ficar na curva do rio olhando o fogo', fx: [{ dias: 1 }], fim: true }
      ]
    },
    adiado: {
      txt: [
        'Teobaldo lê o recado à luz da fogueira, com a boca mexendo. Depois olha para os estrangeiros de outro jeito e manda um cavaleiro ao Lazareto.',
        'Uma hora antes do amanhecer, o cavaleiro volta. Ordem da capitã: queima suspensa. Cal e pão em vez de fogo. Os recrutas desmontam os feixes resmungando.',
        'Dona Celeste, a mais velha de Ribeira, aparece na varanda e fica muito tempo olhando os feixes indo embora.'
      ],
      extra: [{ se: { flag: 's_bencao_taissa_livre' }, txt: 'No dia seguinte chega Taíssa das Ervas, mandada pela capitã a contragosto, com um saco de casca de salgueiro nas costas.' }],
      fx: [{ rep: 'povo', v: 2 }, { flag: 's_rib_salva' }, { missao: 's_ribeira', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Ajudar a desmontar os feixes', fim: true },
        { t: 'Sair antes que a capitã mude de ideia', fim: true }
      ]
    },
    dentro: {
      txt: [
        'Dona Celeste, a mais velha de Ribeira, recebe os estrangeiros na casa de redes como quem espera visita. Já separou os doentes no galpão do defumador. São doze. Os outros vinte e oito estão acordados, com as trouxas prontas e as crianças no colo.',
        '— A gente não tem para onde ir — ela diz. — Mas morrer queimado também não é lugar.'
      ],
      op: [
        { t: 'Separar com cuidado os sãos dos doentes', teste: { per: 'medicina', cd: 13 }, ok: 'triagem', falha: 'triagem_mal' },
        { t: 'Levar todo mundo, doentes e sãos', fx: [{ flag: 's_rib_todos' }], ir: 'saida' },
        { t: 'Ficar e defender a aldeia ao amanhecer', ir: 'defender' }
      ]
    },
    triagem: {
      txt: [
        'A febre-negra começa nas unhas, que escurecem da raiz para a ponta. Vinte e oito sãos, sem dúvida. Doze doentes. Desses doze, quatro talvez aguentem uma noite de caminhada nos juncos. Oito não chegam ao fim do primeiro charco.',
        'Celeste acompanha o exame e não diz nada. Já sabia.'
      ],
      op: [
        { t: 'Levar só os sãos', fx: [{ trevas: 1, em: 'escolher' }, { flag: 's_rib_saos' }], ir: 'celeste' },
        { t: 'Levar os sãos e os quatro que aguentam andar', fx: [{ flag: 's_rib_quatro' }], ir: 'celeste' },
        { t: 'Levar todo mundo, mesmo quem não aguenta', fx: [{ flag: 's_rib_todos' }], ir: 'saida' }
      ]
    },
    triagem_mal: {
      txt: 'Unhas pretas de lama ou de febre? Tosse de frio ou de morte? No escuro, com pressa, não dá para ter certeza de ninguém.',
      op: [
        { t: 'Levar quem parece são', fx: [{ trevas: 1, em: 'escolher' }, { flag: 's_rib_saos' }, { flag: 's_rib_duvida' }], ir: 'celeste' },
        { t: 'Levar todo mundo', fx: [{ flag: 's_rib_todos' }], ir: 'saida' }
      ]
    },
    celeste: {
      txt: [
        'Celeste olha para o galpão do defumador. — Alguém tem que ficar com eles, senão correm atrás de {voces} e levam a febre junto. Eu fico. Sou velha, e eles me conhecem.',
        'Não aceita discussão. Entra no galpão e fecha a porta por dentro.'
      ],
      fx: [{ log: 'Dona Celeste ficou em Ribeira Verde com os doentes.' }],
      op: [
        { t: 'Bater na porta do galpão uma última vez', ir: 'saida' },
        { t: 'Deixar Celeste com eles, sem discutir', ir: 'saida' }
      ]
    },
    defender: {
      txt: 'Ao amanhecer, o sargento acende a primeira tocha e encontra gente armada entre ele e os feixes.',
      op: [{ t: 'Defender Ribeira Verde', luta: { inim: [['s_sargento', 1], ['s_recruta', 5]], ok: 'defendida', fuga: 'fora' } },
        { t: 'Desistir e fugir pelos juncos', ir: 'fora' }]
    },
    defendida: {
      txt: [
        'Ribeira Verde não queima hoje. Os recrutas que sobraram fogem para o Lazareto, e o sargento Teobaldo fica sentado na lama, olhando a tocha apagada como se não entendesse o que ela é.',
        'Mas a capitã vai mandar mais soldados, e depois mais, até queimar. A única saída é sair.'
      ],
      fx: [{ rep: 'ferro', v: -2 }, { rep: 'povo', v: 1 }, { flag: 's_rib_defendida' }],
      op: [{ t: 'Tirar todo mundo da aldeia antes que cheguem mais soldados', fx: [{ flag: 's_rib_todos' }], ir: 'saida' },
        { t: 'Mandar Teobaldo contar à capitã quem fez isso', fx: [{ flag: 's_rib_todos' }, { rep: 'ferro', v: -1 }], ir: 'saida' }]
    },
    saida: {
      txt: 'Os moradores descem das casas de estacas em fila, sem lampião, com as trouxas na cabeça.',
      fx: [{ missao: 's_ribeira', etapa: 1 }],
      op: [{ t: 'Guiar a fila pelos juncos', cena: 's_rib_marcha' },
        { t: 'Ir na frente da fila, abrindo os juncos', cena: 's_rib_marcha' },
        { t: 'Ir no fim da fila, com os que andam devagar', cena: 's_rib_marcha' }]
    }
  }
});

C.cena('s_rib_marcha', {
  t: 'Os Juncos',
  nos: {
    ini: {
      txt: [
        'Os juncos de Ribeira são mais altos que um homem e escondem lama até a cintura. A fila de refugiados avança no escuro, as crianças em silêncio porque as mães mandaram, os doentes tossindo dentro dos panos.',
        'Atrás, rio abaixo, brilham as fogueiras de vigia do cordão.'
      ],
      extra: [{ se: [{ flag: 's_rib_saos' }, { semFlag: 's_rib_duvida' }], txt: 'No galpão do defumador, Celeste canta para os que ficaram. O vento traz o canto por muito tempo.' }],
      op: [
        { t: 'Achar o caminho seco entre os juncos', teste: { per: 'sobrevivencia', cd: 13 }, ok: 'trilha', falha: 'vala' },
        { t: 'Cortar caminho pela vala comum velha', ir: 'vala' }
      ]
    },
    vala: {
      txt: 'O chão cede. A fila está em cima de uma vala comum dos tempos da primeira febre, e quem estava deitado ali não gosta de ser pisado.',
      op: [{ t: 'Proteger a fila', luta: { inim: [['zumbi_peste', 4]], ok: 'trilha', derrota: 'perdas' } },
        { t: 'Mandar a fila correr para os juncos altos', ir: 'perdas' }]
    },
    perdas: {
      txt: 'Quando a última pancada acaba e todos se levantam da lama, faltam seis refugiados. Ninguém sabe dizer se fugiram ou se a vala os puxou. Ninguém volta para procurar.',
      fx: [{ flag: 's_rib_perdas' }],
      op: [
        { t: 'Contar de novo, para ter certeza', ir: 'trilha' },
        { t: 'Seguir em frente sem olhar para trás', ir: 'trilha' }
      ]
    },
    trilha: {
      txt: 'O dia nasce cinza sobre os juncos. Para trás, uma coluna de fumaça sobe de Ribeira Verde.',
      extra: [
        { se: { ou: [{ flag: 's_rib_saos' }, { flag: 's_rib_quatro' }] }, txt: 'Celeste e os que ficaram com ela no galpão do defumador ainda estavam lá dentro quando o fogo pegou.' },
        { se: { flag: 's_rib_lino' }, txt: 'Lino caminha agarrado à saia da mãe e não olha para a fumaça.' }
      ],
      fx: [{ missao: 's_ribeira', etapa: 2 }],
      op: [
        { t: 'Levar os refugiados à Abadia da Morte Una', ir: 'abadia' },
        { t: 'Pedir abrigo no Charco dos Juncos', teste: { per: 'persuasao', cd: 14 }, ok: 'charco', falha: 'charco_nao' },
        { t: 'Entregá-los no portão do Lazareto', ir: 'lazareto' }
      ]
    },
    abadia: {
      txt: 'As irmãs da Morte Una abrem o portão sem perguntar de onde vêm nem quem pagou. Dão sopa, palha seca e um canto para os doentes.',
      extra: [
        { se: { ou: [{ flag: 's_rib_todos' }, { flag: 's_rib_duvida' }] }, txt: 'Mas a febre entra junto. Até o fim da lua, três irmãs e onze refugiados vão para o cemitério da abadia, enterrados de frente e sem pregos, como a fé manda.' },
        { se: [{ semFlag: 's_rib_todos' }, { semFlag: 's_rib_duvida' }], txt: 'Ninguém tosse na fila da sopa. A abadia ganha mãos para a horta.' }
      ],
      fx: [{ rep: 'igreja', v: 1 }, { rep: 'povo', v: 1 }, { missao: 's_ribeira', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Ajudar as irmãs a distribuir a sopa', fim: true },
        { t: 'Ir embora antes do amanhecer', fim: true }
      ]
    },
    charco: {
      txt: 'Os halflings do Charco discutem muito, rindo nervosos, e acabam abrindo as palafitas para os sãos. — Gente que pesca sabe esperar — diz o mais velho. — Um mês de quarentena na jangada, e depois a gente vê.',
      extra: [{ se: { ou: [{ flag: 's_rib_todos' }, { flag: 's_rib_quatro' }] }, txt: 'Os doentes ficam numa jangada amarrada longe das casas. A comida vai na ponta de uma vara comprida. Quem sobrevive à lua, sobe para as palafitas.' }],
      fx: [{ rep: 'povo', v: 2 }, { missao: 's_ribeira', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Ajudar a amarrar a jangada', fim: true },
        { t: 'Agradecer ao halfling mais velho e ir', fim: true }
      ]
    },
    charco_nao: {
      txt: 'Os halflings erguem os arpões, sem rir. — Febre não sobe em palafita. Sentimos muito. Não sobe.',
      op: [
        { t: 'Levar os refugiados à Abadia da Morte Una', ir: 'abadia' },
        { t: 'Entregá-los no portão do Lazareto', ir: 'lazareto' }
      ]
    },
    lazareto: {
      txt: [
        'A capitã Ravasco recebe os refugiados no portão com uma lista e um escrivão. Cada um vai para uma jaula de quarentena. O atestado custa o mesmo para todos.',
        'Estão vivos. É o que dá para dizer.'
      ],
      fx: [{ rep: 'ferro', v: 1 }, { missao: 's_ribeira', fim: 'concluida' }, { xp: 300 }],
      op: [
        { t: 'Olhar cada rosto entrar na jaula', fim: true },
        { t: 'Virar as costas para o portão', fim: true }
      ]
    }
  }
});

C.acao('lazareto', { t: 'Pagar uma bebida ao recruta que chora no Último Gole', cena: 's_rib_soldado', missao: 's_ribeira', se: { missao: 's_ribeira', estado: 'nova' }, ico: 'fala' });
C.acao('lazareto', { t: 'Ir até Ribeira Verde antes do amanhecer', cena: 's_rib_aldeia', missao: 's_ribeira', se: { missao: 's_ribeira', etapa: 0 }, ico: 'porta' });
C.evento({ id: 's_ev_ribeira', reg: 'vale_putrido', p: 2, se: { missao: 's_ribeira', estado: 'nova' }, cena: 's_rib_menino', uma: true });
C.rumor({ reg: 'vale_putrido', txt: 'Ribeira Verde, rio acima, está cercada de estacas e feixes de junco seco. Os soldados dizem que é para a febre não sair. O junco é para outra coisa.', se: { missao: 's_ribeira', estado: 'nova' } });

/* ---------- O Comedor de Cal — caçada a monstro (nível 5) ---------- */
C.pnj('s_damiao', { n: 'Damião Corda', desc: 'Chefe dos carregadores condenados das Fossas. Um olho só e um plano de fuga.' });
C.pnj('s_remigio', { n: 'Remígio', desc: 'Antigo capataz dos carregadores, jogado vivo na cal por pedir água. Voltou grande, e solta os condenados das correntes.' });
C.monstro('s_comedor_cal', { n: 'O Comedor de Cal', tipo: 'morto-vivo', nd: '4', ca: 13, pv: 95, m: [4, 0, 4, -2, 0, -2], imu: ['ven', 'acido'], cimu: ['envenenado', 'amedrontado'], chefe: 1,
  multi: ['Garras', 'Mordida'],
  ac: [{ n: 'Garras', a: 6, d: '2d6+4', t: 'cort' }, { n: 'Mordida', a: 6, d: '2d8+4', t: 'perf', c: ['envenenado', 2, 'con', 13] },
    { n: 'Golfada de Cal', sv: 'des', cd: 13, d: '3d8', t: 'acido', meia: 1, alvos: 3, rec: 5, c: ['cego', 1] }],
  fases: [{ em: 0.5, txt: 'Remígio arranca a argola de ferro do próprio pescoço e a usa como clava.', dano: 2 }],
  ouro: '3d10', desc: 'Um homem inchado de cal, do dobro do tamanho que tinha em vida, com a argola de condenado afundada no pescoço.' });

C.missao('s_comedor_cal', {
  n: 'O Comedor de Cal', tipo: 'secundaria', reg: 'vale_putrido', nv: 5, grupo: 'qualquer',
  desc: 'Uma coisa nas Fossas puxa os carregadores condenados para baixo da cal. A capitã paga pela cabeça dela.',
  etapas: ['Falar com os carregadores na beira das Fossas.', 'Descer às Fossas atrás do Comedor de Cal.', 'Voltar à capitã Ravasco com o que restou da caçada.']
});

C.cena('s_cal_ini', {
  t: 'Duzentas e Cinquenta Peças',
  nos: {
    ini: {
      txt: [
        'O cartaz está pregado no quadro do portão, com letra de escrivão: "Duzentas e cinquenta peças pela cabeça da coisa que puxa os carregadores para dentro da cal. Tratar com a capitã H. Ravasco."',
        'A capitã aparece antes que alguém precise procurá-la. Hilda Ravasco tem cabelo raspado, cicatriz de febre no pescoço e a calma de quem tem trinta soldados.',
        '— Os carregadores são condenados. Quebraram o Juramento e pagam carregando morto para as Fossas. Em duas luas, nove foram puxados para baixo. — Ela dá de ombros. — Carregador é barato. Mas está ficando caro.'
      ],
      extra: [{ se: { aspecto: 'peste', v: 'destruido' }, txt: 'Desde que a Peste foi destruída, os corpos das Fossas pararam de se mexer. Todos, menos um.' }],
      op: [
        { t: 'Aceitar o contrato', fx: [{ missao: 's_comedor_cal', etapa: 0 }], ir: 'aceita' },
        { t: 'Recusar', fim: true }
      ]
    },
    aceita: {
      txt: '— Os carregadores sabem mais do que dizem — diz Ravasco. — Quem arrancar alguma coisa deles ganha tempo. Quem não arrancar, desce assim mesmo.',
      op: [
        { t: 'Perguntar à capitã quantos carregadores sobraram', fim: true },
        { t: 'Ir até a beira das Fossas sem esperar', fim: true }
      ]
    }
  }
});

C.cena('s_cal_beira', {
  t: 'Os Carregadores',
  nos: {
    ini: {
      txt: [
        'Os carregadores trabalham acorrentados de dois em dois, cinzentos de cal da cabeça aos pés. Empurram carroças de corpos até a beira das Fossas e despejam. Os guardas ficam longe, com pano no rosto.',
        'O chefe deles é Damião Corda, um homem de um olho só e mãos que parecem raízes. Fala sem parar de trabalhar.',
        '— A coisa tem nome. Remígio. Era nosso capataz. Pediu água para a gente num dia de sol, e o sargento achou que era motim. Jogaram ele vivo na cal. — Ele despeja um corpo. — Três dias depois ele voltou. Grande.',
        '— Ele não come ninguém. Arranca as correntes. Puxa a gente para baixo para soltar. Só que embaixo da cal não tem como respirar.'
      ],
      op: [
        { t: 'Perguntar o que os carregadores querem', ir: 'plano' },
        { t: 'Ameaçar Damião para saber onde fica a toca', teste: { per: 'intimidacao', cd: 14 }, ok: 'toca', falha: 'cala' }
      ]
    },
    plano: {
      txt: [
        'Damião baixa a voz. — Quando {voces} desce{m} lá embaixo, os guardas vão olhar todos para o buraco. É a primeira vez em anos que eles vão olhar para outro lado.',
        '— Tem um escoadouro velho do outro lado da vala, que o Remígio guarda. A gente sai por ali. Só preciso que {voces} demore{m} lá embaixo. E que ninguém mate o Remígio. Ele guarda a porta para nós.'
      ],
      op: [
        { t: 'Aceitar ajudar a fuga', fx: [{ flag: 's_cal_fuga' }, { missao: 's_comedor_cal', etapa: 1 }], ir: 'pacto' },
        { t: 'Recusar e cumprir o contrato', fx: [{ missao: 's_comedor_cal', etapa: 1 }], ir: 'recusa' },
        { t: 'Contar o plano à capitã', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'ferro', v: 1 }, { flag: 's_cal_delatou' }, { missao: 's_comedor_cal', etapa: 1 }], ir: 'delata' }
      ]
    },
    toca: {
      txt: 'Damião cospe cal. — Escoadouro velho, do outro lado da vala. Ele senta lá. Agora me deixe trabalhar, que o sargento está olhando.',
      fx: [{ flag: 's_cal_toca' }, { missao: 's_comedor_cal', etapa: 1 }],
      op: [{ t: 'Descer às Fossas', cena: 's_cal_fossas' },
        { t: 'Deixar uma moeda na carroça de Damião antes de descer', fx: [{ ouro: -1 }], cena: 's_cal_fossas' }]
    },
    cala: {
      txt: 'Damião continua despejando corpos. Ameaça não assusta quem carrega morto acorrentado.',
      op: [
        { t: 'Perguntar o que os carregadores querem', ir: 'plano' },
        { t: 'Descer assim mesmo', fx: [{ missao: 's_comedor_cal', etapa: 1 }], cena: 's_cal_fossas' }
      ]
    },
    pacto: {
      txt: 'Damião aperta a mão estendida com força de quem não aperta mão de gente livre há anos. A corrente tilinta. — Lá embaixo, sem pressa.',
      op: [{ t: 'Descer às Fossas', cena: 's_cal_fossas' },
        { t: 'Pedir a Damião que reze pelo Remígio', cena: 's_cal_fossas' }]
    },
    recusa: {
      txt: '— Então boa caçada — diz Damião, e volta para a carroça.',
      op: [{ t: 'Descer às Fossas', cena: 's_cal_fossas' },
        { t: 'Dizer a Damião que sente muito', cena: 's_cal_fossas' }]
    },
    delata: {
      txt: 'Ravasco escuta, agradece e manda o sargento. Damião e os dois carregadores mais próximos dele são pendurados nas estacas do portão antes do meio-dia. Damião não grita. Olha para {voces} até o fim.',
      op: [{ t: 'Descer às Fossas', cena: 's_cal_fossas' },
        { t: 'Desviar os olhos das estacas e descer', cena: 's_cal_fossas' }]
    }
  }
});

C.cena('s_cal_fossas', {
  t: 'As Fossas de Cal',
  nos: {
    ini: {
      txt: [
        'As Fossas são lagoas de cal branca sobre lama preta. A crosta estala sob as botas. Embaixo, coisas se mexem devagar, e a cal se fecha sobre elas como pele sobre ferida.',
        'O cheiro arranca lágrimas. Ossos saem da superfície como juncos.'
      ],
      op: [
        { t: 'Atravessar a crosta pelas tábuas podres', teste: { per: 'atletismo', cd: 14, quem: 'todos' }, falhaFx: [{ dano: '2d6', t: 'acido' }], ok: 'fundo', falha: 'fundo' },
        { t: 'Seguir os sulcos dos carregadores arrastados', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'fundo', falha: 'mortos' },
        { t: 'Ir direto ao escoadouro velho', se: { ou: [{ flag: 's_cal_fuga' }, { flag: 's_cal_toca' }] }, ir: 'fundo' }
      ]
    },
    mortos: {
      txt: 'A crosta se abre sob os pés. Mãos brancas de cal agarram tornozelos, e os pestilentos sobem da lama com a boca cheia de cinza molhada.',
      op: [{ t: 'Lutar', luta: { inim: [['zumbi_peste', 4], ['rato_peste', 1]], ok: 'fundo' } },
        { t: 'Correr pela crosta até o escoadouro', fx: [{ dano: '2d6', t: 'acido', em: 'aleatorio' }], ir: 'fundo' }]
    },
    fundo: {
      txt: [
        'O escoadouro velho é um túnel de tijolo meio afundado na cal. Na boca dele, sentado sobre uma pilha de correntes partidas, está Remígio.',
        'Tem o dobro do tamanho de um homem, inchado, a pele branca e rachada como reboco velho. Ainda usa no pescoço a argola de ferro de condenado, agora afundada na carne. Quando respira, a cal escorre da boca.',
        'Ele separa as correntes com cuidado. Elo por elo.'
      ],
      extra: [{ se: { flag: 's_cal_delatou' }, txt: 'Lá no alto, na beira da vala, as estacas do portão estão ocupadas. Remígio olha para elas e range os dentes.' }],
      op: [
        { t: 'Atacar o Comedor de Cal', luta: { inim: [['s_comedor_cal', 1], ['zumbi_peste', 2]], ok: 'morto', fuga: 'foge' } },
        { t: 'Chamá-lo pelo nome', se: { semFlag: 's_cal_fuga' }, teste: { per: 'persuasao', cd: 15 }, ok: 'lembra', falha: 'furia' },
        { t: 'Chamá-lo pelo nome e dizer que Damião manda lembranças', se: { flag: 's_cal_fuga' }, teste: { per: 'persuasao', cd: 15, vant: true }, ok: 'lembra', falha: 'furia' },
        { t: 'Recuar pela crosta antes que ele perceba', ir: 'foge' }
      ]
    },
    furia: {
      txt: 'O nome bate em Remígio como uma pedra. Ele se levanta, e a cal cai dele em placas.',
      op: [{ t: 'Lutar', luta: { inim: [['s_comedor_cal', 1], ['zumbi_peste', 2]], ok: 'morto', fuga: 'foge' } },
        { t: 'Recuar enquanto ele se levanta', ir: 'foge' }]
    },
    foge: {
      txt: 'A retirada pela crosta é uma corrida às cegas, com a cal estalando atrás. Remígio não segue. Volta a sentar nas correntes. Vai estar lá da próxima vez.',
      op: [
        { t: 'Lavar a cal das botas no rio', fim: true },
        { t: 'Contar a Damião que o Remígio ainda está lá', fim: true }
      ]
    },
    lembra: {
      txt: [
        'Remígio para. A boca abre e fecha várias vezes até sair uma palavra, rouca, cheia de cal.',
        '— Água.',
        'Depois, mais devagar: — Eu soltava eles. Eu só soltava. — Ele mostra as mãos, cheias de elos partidos. — Mata eu direito. Lá em cima jogam a gente aqui e a gente não acaba nunca.'
      ],
      op: [
        { t: 'Dar a ele o fim que ele pede', ir: 'misericordia' },
        { t: 'Deixá-lo guardar o escoadouro para os carregadores', se: { flag: 's_cal_fuga' }, ir: 'guarda' },
        { t: 'Dar a ele água do cantil, e depois o fim que ele pede', fx: [{ rep: 'povo', v: 1 }], ir: 'misericordia' }
      ]
    },
    misericordia: {
      txt: [
        'Remígio fecha os olhos. Demora. A carne dele é dura como reboco, e a lâmina precisa voltar mais de uma vez. Ele não reclama.',
        'Quando acaba, a cal em volta fica parada pela primeira vez em duas luas. Ele não levanta. Talvez a cal termine o que a lâmina começou. Talvez a Morte, só desta vez, tenha prestado atenção.'
      ],
      fx: [{ flag: 's_cal_cabeca' }, { flag: 's_cal_paz' }, { missao: 's_comedor_cal', etapa: 2 }],
      op: [{ t: 'Subir com a cabeça de Remígio', cena: 's_cal_volta' },
        { t: 'Fechar os olhos dele antes de ir', cena: 's_cal_volta' }]
    },
    guarda: {
      txt: 'Remígio volta a sentar na boca do escoadouro, de frente para a vala, como um cão de guarda que finalmente sabe o que guarda. Lá em cima, enquanto os guardas olham para o buraco, catorze homens acorrentados correm para o túnel.',
      fx: [{ flag: 's_cal_poupado' }, { missao: 's_comedor_cal', etapa: 2 }],
      op: [{ t: 'Subir de mãos vazias', cena: 's_cal_volta' },
        { t: 'Acenar para Remígio antes de subir', cena: 's_cal_volta' }]
    },
    morto: {
      txt: 'O Comedor de Cal cai de cara na cal, e a cal não o aceita: ele boia, branco, enorme. A cabeça sai em três golpes. Dentro da boca, presos entre os dentes, há elos de corrente.',
      fx: [{ flag: 's_cal_cabeca' }, { missao: 's_comedor_cal', etapa: 2 }],
      op: [{ t: 'Subir com a cabeça', cena: 's_cal_volta' },
        { t: 'Tirar os elos de corrente da boca dele', cena: 's_cal_volta' }]
    }
  }
});

C.cena('s_cal_volta', {
  t: 'O Livro da Capitã',
  nos: {
    ini: {
      txt: 'Na beira das Fossas, a capitã Ravasco espera com o sargento e um livro de registro aberto.',
      extra: [
        { se: [{ flag: 's_cal_fuga' }, { semFlag: 's_cal_delatou' }], txt: 'Os carregadores sumiram. Catorze correntes vazias estão jogadas na beira da vala, todas partidas no mesmo elo. O sargento corre de um lado para o outro gritando nomes.' },
        { se: { flag: 's_cal_delatou' }, txt: 'Nas estacas do portão, Damião Corda continua olhando para a vala.' }
      ],
      op: [
        { t: 'Entregar a cabeça e cobrar a recompensa', se: { flag: 's_cal_cabeca' }, ir: 'paga' },
        { t: 'Dizer que a coisa fugiu pelo escoadouro', se: { semFlag: 's_cal_cabeca' }, teste: { per: 'enganacao', cd: 14 }, ok: 'acredita', falha: 'duvida' },
        { t: 'Contar por onde os carregadores fugiram', se: { flag: 's_cal_fuga' }, fx: [{ trevas: 1, em: 'escolher' }, { rep: 'ferro', v: 1 }], ir: 'trai' },
        { t: 'Ir embora sem cobrar nada', ir: 'sem_cobrar' },
        { t: 'Exigir que a capitã solte os carregadores velhos', teste: { per: 'intimidacao', cd: 16 }, ok: 'soltura', falha: 'sem_cobrar' }
      ]
    },
    paga: {
      txt: 'Ravasco olha a cabeça branca de cal, depois os estrangeiros, e conta duzentas e cinquenta peças em cima do livro.',
      extra: [{ se: { flag: 's_cal_fuga' }, txt: 'Antes de fechar o livro, ela olha para as correntes vazias e anota alguma coisa. Um nome, talvez vários.' }],
      fx: [{ ouro: 250 }, { missao: 's_comedor_cal', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Contar as moedas na frente dela', fim: true },
        { t: 'Deixar parte das peças com os carregadores que ficaram', fx: [{ ouro: -50 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    acredita: {
      txt: '— Espantaram — diz Ravasco. — Meia recompensa por espantar. — Ela conta cento e vinte e cinco peças e não olha mais para ninguém.',
      fx: [{ ouro: 125 }, { missao: 's_comedor_cal', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Guardar as peças e sair', fim: true },
        { t: 'Agradecer com um sorriso que ela não merece', fim: true }
      ]
    },
    duvida: {
      txt: 'Ravasco ri pelo nariz. — Sem cabeça, sem peça. — Ela fecha o livro com força. Os estrangeiros ganharam uma inimiga e nenhuma moeda.',
      fx: [{ rep: 'ferro', v: -1 }, { missao: 's_comedor_cal', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Dar de ombros e ir embora', fim: true },
        { t: 'Avisar que a capitã ainda vai precisar de gente de fora', fim: true }
      ]
    },
    trai: {
      txt: 'Os soldados alcançam os carregadores na saída do escoadouro, ainda arrastando correntes partidas. Antes do anoitecer, as estacas do portão estão cheias. Ravasco paga cinquenta peças a mais, pela informação.',
      extra: [{ se: { flag: 's_cal_poupado' }, txt: 'Lá embaixo, Remígio continua sentado na boca do escoadouro, guardando uma porta por onde ninguém mais vai passar.' }],
      fx: [{ ouro: 50 }, { missao: 's_comedor_cal', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Contar as cinquenta peças', fim: true },
        { t: 'Não olhar para as estacas', fim: true }
      ]
    },
    sem_cobrar: {
      txt: [
        'Ravasco fecha o livro devagar. — Gente que não cobra é gente que vai cobrar depois. — Ela anota um nome. A caçada acabou, e o Lazareto continua igual.'
      ],
      fx: [{ missao: 's_comedor_cal', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Sair pelo portão sem olhar para trás', fim: true },
        { t: 'Deixar a capitã com o livro dela', fim: true }
      ]
    },
    soltura: {
      txt: [
        'Ravasco mede a ameaça, depois o sargento, depois a vala. — Os três mais velhos. Os que já não carregam nada direito. — Os três saem mancando pelo portão, com as correntes partidas na mão, sem saber para onde ir.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { rep: 'ferro', v: -1 }, { missao: 's_comedor_cal', fim: 'concluida' }, { xp: 500 }],
      op: [
        { t: 'Levar os três velhos até a estrada', fim: true },
        { t: 'Dar a eles o que sobrar de comida', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.acao('lazareto', { t: 'Ler o cartaz da recompensa no quadro do portão', cena: 's_cal_ini', missao: 's_comedor_cal', se: { missao: 's_comedor_cal', estado: 'nova' }, ico: 'luta' });
C.acao('lazareto', { t: 'Descer à beira das Fossas e falar com os carregadores', cena: 's_cal_beira', missao: 's_comedor_cal', se: { missao: 's_comedor_cal', etapa: 0 }, ico: 'fala' });
C.acao('lazareto', { t: 'Descer às Fossas atrás do Comedor de Cal', cena: 's_cal_fossas', missao: 's_comedor_cal', se: { missao: 's_comedor_cal', etapa: 1 }, ico: 'caveira' });
C.rumor({ reg: 'vale_putrido', txt: 'Tem coisa nas Fossas que puxa os carregadores para baixo da cal. Os carregadores não reclamam. Isso é o mais estranho.', se: { missao: 's_comedor_cal', estado: 'nova' } });
