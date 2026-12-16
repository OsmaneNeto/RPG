/* Crônicas de Vaelmor — lugares do mundo aberto, parte 1: Brumafunda (a outra metade em lugares_10.js).
   Chegadas, rumores e missões dos lugares m2_ de js/mundo_2.js. Prefixo l_.
   Comarcas usadas (js/comarcas.js): Malhadal, Turfal do Vau, Outeiros da Forca, Juncal Fundo, Várzea dos Noivos, Baixo Lodo.
   Missões: l_m_pregaria (nv 1), l_m_mortalhas (nv 2), l_m_cartorio (nv 2, em lugares_10.js). */
'use strict';
C.arquivo('lugares');

/* ======================================================================
   Objetos desta parte
   ====================================================================== */
C.item('l_pregaria_prego', { n: 'Prego de ferro arrancado', k: 'chave', $: 0, desc: 'Um prego de tornozelo comprido, de ferro bom, com a marca da Forja Funda na cabeça e terra de cova grudada na ponta. Saiu de um morto que não pagou.' });
C.item('l_mortalhas_copo', { n: 'Copo de chá do corretor', k: 'chave', $: 0, desc: 'Um copo de barro com um resto de chá escuro no fundo. Cheira a salgueiro e, por baixo, a amêndoa amarga.' });

/* ======================================================================
   PREGARIA (Malhadal) — missão Dente de Leite
   ====================================================================== */
C.pnj('l_pregaria_belmiro', { n: 'Belmiro Cravelho', desc: 'Pregueiro pequeno de Pregaria, surdo de vinte anos de bigorna. Bateu pregos de osso para os pobres do Sem-Lápide quando o ferro triplicou.' });
C.pnj('l_pregaria_albertina', { n: 'Albertina Cravelho', desc: 'Mulher de Belmiro. Fala pelo marido, porque ele não ouve e ela não tem medo.' });
C.pnj('l_pregaria_duarte', { n: 'Duarte Fornalha', desc: 'Pregueiro-mor do Malhadal, dono da Forja Funda e do contrato de ferro com Durnhal. Grita porque é surdo e porque pode.' });

C.missao('l_m_pregaria', {
  n: 'Dente de Leite', tipo: 'secundaria', reg: 'brumafunda', nv: 1, grupo: 'qualquer',
  desc: 'Em Pregaria, as covas que raspam no Campo dos Sem-Lápide não são as de prego de osso. Alguém está arrancando o ferro dos mortos.',
  etapas: ['Vigiar à noite o Campo dos Sem-Lápide, onde as covas de prego de ferro estão raspando.', 'Levar o prego arrancado à Forja Funda e perguntar ao pregueiro-mor de onde vem o ferro dele.', 'Voltar à praça de Pregaria e contar o que se descobriu.']
});

C.cena('l_pregaria', {
  t: 'O Martelo que Parou',
  nos: {
    ini: {
      txt: [
        'Pregaria se ouve antes de se ver: dezenas de martelos batendo na névoa, cada um no seu ritmo, como um coração de muitos lados. Nos batentes das portas, pregos cravados do chão para cima marcam a idade dos filhos, um por inverno. No meio da praça, rachada ao meio, fica a bigorna de Mestre Bigorna, que ninguém usa.',
        'Então um martelo para. A rua inteira para junto. Em Pregaria, martelo calado quer dizer vigia dormindo ou morto andando, e as portas se abrem todas ao mesmo tempo.',
        'Não é nem uma coisa nem outra. Diante da forja de Belmiro Cravelho, quatro malhadeiros seguram o próprio Belmiro pelos braços, e um quinto despeja na lama um cesto de pregos brancos, lisos, compridos. Dente de leite: prego de osso, vendido como se fosse de ferro.',
        '— Mão na mesa! — grita alguém, e a praça repete, porque é a lei do Malhadal: quem vende osso por ferro passa um dia inteiro com a mão pregada à mesa da forja, com um prego feito por ele mesmo. A mulher de Belmiro, Albertina, se ajoelha na lama. — Eram para os do Sem-Lápide! Ninguém mais prega pobre desde que o ferro triplicou!'
      ],
      fx: [{ flag: 'l_c_pregaria' }],
      op: [
        { t: 'Pedir que a praça ouça Belmiro antes de pregar a mão dele', teste: { per: 'persuasao', cd: 12 }, ok: 'ouvir', falha: 'lei' },
        { t: 'Pagar a dúzia de pregos de ferro que ele devia ter usado (5 po)', se: { ouro: 5 }, mostrar: 'A dúzia de ferro custa 5 po', fx: [{ ouro: -5 }], ir: 'pago' },
        { t: '[Coveiro de Brumafunda] Examinar os pregos de osso caídos na lama', se: { antecedente: 'coveiro' }, ir: 'exame' },
        { t: 'Deixar a lei do Malhadal seguir o seu curso', ir: 'lei' }
      ]
    },
    exame: {
      txt: [
        'O osso é de boi, serrado reto, a ponta temperada no fogo até ficar dura como chifre. É trabalho bom. Um prego desses segura um morto magro por um ano, talvez dois. Não é isso que solta mortos em uma semana.',
        'Belmiro vê que {ator} entende do ofício e grita, alto como todo surdo: — Os de osso estão segurando! Os que cedem no Sem-Lápide são os de FERRO! Fui lá ver com estes olhos!'
      ],
      fx: [{ flag: 'l_pregaria_exame' }],
      op: [
        { t: 'Dizer à praça, com autoridade de coveiro, que o prego é bom', ir: 'ouvir' },
        { t: 'Perguntar a Belmiro como um prego de ferro pode ceder', ir: 'ouvir' }
      ]
    },
    pago: {
      txt: [
        'O mestre da ronda conta as moedas, morde uma e as guarda no avental. — Ferro pago é falta paga — diz, e os malhadeiros soltam os braços de Belmiro com a má vontade de quem queria ver sangue antes do almoço.',
        'Albertina não agradece. Segura a mão do marido, a mão que ia para a mesa, e a aperta contra o peito. Belmiro olha {voces} com a cabeça torta de quem ouve pouco e quer falar muito.'
      ],
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Ouvir o que Belmiro quer dizer', ir: 'ouvir' },
        { t: 'Ir embora antes que agradeçam', fim: true }
      ]
    },
    ouvir: {
      txt: [
        'Belmiro fala gritando e cortando as palavras, e Albertina completa as frases. O ferro de Durnhal triplicou de preço neste ano. O pregueiro-mor, Duarte Fornalha, repassou tudo. Os pobres do Campo dos Sem-Lápide vão para a vala sem prego nenhum, e quem vai sem prego volta.',
        '— Eu batia dente de leite e dava. Dava! Nunca vendi por ferro! — Ele bate na mesa, três vezes. — E escutem: as covas que raspam lá no Sem-Lápide não são as minhas. São as de prego de ferro, de gente que pagou. Fui olhar a terra. Está mexida por cima. Alguém cava de noite e leva o ferro dos mortos.',
        'A praça ficou quieta. Em Pregaria, roubar o prego de um morto é pior que matar um vivo: o vivo morre sozinho, o morto solto pode levar a aldeia inteira.'
      ],
      fx: [{ xp: 25 }],
      op: [
        { t: 'Prometer vigiar o Campo dos Sem-Lápide e achar quem arranca o ferro', fx: [{ missao: 'l_m_pregaria', etapa: 0 }], fim: true },
        { t: 'Dizer que isso é assunto da guilda, não de forasteiros', fim: true },
        { t: 'Deixar uma moeda na mesa de Belmiro, para ferro novo (1 po)', se: { ouro: 1 }, mostrar: 'Falta 1 po', fx: [{ ouro: -1 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    lei: {
      txt: [
        'O martelo sobe e desce três vezes, sem pressa, com a precisão de quem bate prego desde menino. Depois Belmiro fica sentado ao lado da mesa da forja, muito quieto, olhando a própria mão como se fosse de outro homem. Quem passa confere se o prego segura. Segura.',
        'Albertina vem até {voces}, de vestido sujo de lama até a cintura. — Ele disse que os de ferro é que cedem. Que alguém arranca o ferro das covas de noite. Ninguém ouviu, porque ninguém ouve o que grita um surdo.'
      ],
      op: [
        { t: 'Prometer a Albertina vigiar o Campo dos Sem-Lápide', fx: [{ missao: 'l_m_pregaria', etapa: 0 }], fim: true },
        { t: 'Dar a ela um pano limpo para a mão de Belmiro', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Dizer que a lei é a lei e seguir caminho', fim: true }
      ]
    }
  }
});
C.chegada('m2_pregaria', { cena: 'l_pregaria', uma: 1 });

C.cena('l_pregaria_aceitar', {
  t: 'A Forja de Belmiro',
  nos: {
    ini: {
      txt: [
        'A forja de Belmiro Cravelho está fria. Ele bate dente de leite agora às claras, de mão enfaixada, e diz a quem quiser ouvir que não vende, dá. Albertina varre as aparas de osso para um balde.',
        '— As covas de ferro continuam raspando — ela diz. — Toda noite uma. Ninguém da guilda vai lá olhar. Quem vai olhar um morto que já pagou?'
      ],
      op: [
        { t: 'Prometer vigiar o Campo dos Sem-Lápide esta noite', fx: [{ missao: 'l_m_pregaria', etapa: 0 }], fim: true },
        { t: 'Dizer que talvez outro dia', fim: true }
      ]
    }
  }
});
C.acao('m2_pregaria', { t: 'Procurar Belmiro Cravelho na forja dele', cena: 'l_pregaria_aceitar', se: [{ flag: 'l_c_pregaria' }, { missao: 'l_m_pregaria', estado: 'nova' }], missao: 'l_m_pregaria', ico: 'fala' });

C.cena('l_pregaria_vigia', {
  t: 'Os Cavadores de Ferro',
  nos: {
    ini: {
      txt: [
        'O Campo dos Sem-Lápide de noite é um mar de cruzes tortas com números pintados: quantos pregos cada morto custou. A névoa sobe até a cintura. De vez em quando, de algum lugar embaixo da terra, uma unha raspa madeira, devagar, como quem tem tempo.',
        'Perto da meia-noite aparecem duas lanternas tapadas. São dois homens com pá, torquês e um saco. Vão direto a uma cova de cruz pintada com o número doze, cavam até a tampa, abrem só a ponta de baixo e arrancam, um a um, os pregos dos tornozelos. No lugar, cravam pregos brancos, finos, de osso ruim. Depois fecham tudo e alisam a terra com o pé.',
        'O saco tilinta. Ferro bom não faz o mesmo barulho que osso.'
      ],
      op: [
        { t: 'Gritar "Pega!", como manda o costume de Brumafunda', ir: 'pega' },
        { t: 'Cair em cima dos dois antes que fujam', luta: { inim: [['bandido', 2]], ok: 'pegou', fuga: 'fugiram' } },
        { t: 'Segui-los em silêncio até onde levam o saco', teste: { per: 'furtividade', cd: 12 }, ok: 'seguiu', falha: 'pega' }
      ]
    },
    pega: {
      txt: [
        'O grito corre pela névoa e volta multiplicado: em Vau, no Moinho, nas casas da beira do campo, alguém responde "pega!" e acende uma lanterna. Os dois cavadores largam o saco e correm para o brejo como lebres.',
        'O saco fica. Dentro há quarenta pregos de ferro bons, ainda com terra de cova, e todos têm na cabeça a mesma marca: um fole pequeno, gravado a punção. A marca da Forja Funda.'
      ],
      fx: [{ item: 'l_pregaria_prego' }, { rep: 'povo', v: 1 }, { missao: 'l_m_pregaria', etapa: 1 }, { xp: 50 }],
      op: [
        { t: 'Pregar de novo, com os pregos de ferro, a cova que eles abriram', luta: { inim: [['inquieto', 1]], ok: 'pregada' } },
        { t: 'Entregar o saco aos coveiros que chegam com as lanternas', fim: true },
        { t: 'Guardar o saco e partir para a Forja Funda ao amanhecer', fim: true }
      ]
    },
    pegou: {
      txt: [
        'Um deles foge pela névoa, sangrando. O outro fica no chão, de mãos na cabeça, um rapaz de nariz quebrado que não deve ter vinte anos. — Não mata, não mata! É o Damásio da Forja Funda que paga! Por quilo! Morto de vala não precisa de ferro, ele diz, que ferro de morto de vala é da guilda!',
        'No saco, quarenta pregos de ferro bons, com terra de cova e a marca da Forja Funda na cabeça: um fole pequeno, gravado a punção.'
      ],
      fx: [{ item: 'l_pregaria_prego' }, { missao: 'l_m_pregaria', etapa: 1 }, { xp: 50 }],
      op: [
        { t: 'Soltar o rapaz: ele é só um pobre a soldo', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Amarrá-lo e deixá-lo no poste da praça de Pregaria', fx: [{ flag: 'l_pregaria_cavador_preso' }], fim: true },
        { t: 'Pregar de novo a cova aberta antes de qualquer coisa', luta: { inim: [['inquieto', 1]], ok: 'pregada' } }
      ]
    },
    fugiram: {
      txt: [
        'Os dois somem no brejo levando o saco. Mas, na pressa, um deles derrubou um prego na beira da cova aberta: ferro bom, com terra de cova, e na cabeça a marca de um fole pequeno gravado a punção. Qualquer malhadeiro sabe de que forja é.'
      ],
      fx: [{ item: 'l_pregaria_prego' }, { missao: 'l_m_pregaria', etapa: 1 }],
      op: [
        { t: 'Fechar a cova aberta com terra e pedra, do jeito que der', fim: true },
        { t: 'Ir embora antes que o morto de baixo termine de acordar', fim: true }
      ]
    },
    seguiu: {
      txt: [
        'Os cavadores seguem pela estrada da costa, sem lanterna, até o galpão comprido da Forja Funda, onde os foles nunca param. Um capataz de avental de couro abre a porta dos fundos, pesa o saco numa balança de gancho e paga em cobre, contando alto, como os surdos contam.',
        'Na saída, um prego cai do saco e rola até a sarjeta. {Voces} o pega{m} quando a porta fecha: ferro bom, terra de cova, e a marca de um fole pequeno na cabeça.'
      ],
      fx: [{ item: 'l_pregaria_prego' }, { missao: 'l_m_pregaria', etapa: 1 }, { xp: 75 }, { flag: 'l_pregaria_viu_capataz' }],
      op: [
        { t: 'Esperar o dia para falar com o pregueiro-mor', fim: true },
        { t: 'Voltar ao Sem-Lápide e fechar a cova que eles abriram', fim: true }
      ]
    },
    pregada: {
      txt: [
        'O morto da cova doze já tinha meio corpo para fora quando a pá o achatou de volta. Depois são doze pregos de ferro, doze batidas, e o "fica" que todo brumeiro diz junto. A terra se acalma. Na cruz torta, alguém risca o doze e escreve vinte e quatro.'
      ],
      fx: [{ xp: 25 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Dizer "fica" mais uma vez, por garantia', fim: true },
        { t: 'Limpar as mãos na névoa e seguir', fim: true }
      ]
    }
  }
});
C.acao('cemiterio_velho', { t: 'Vigiar de noite as covas de ferro que raspam', cena: 'l_pregaria_vigia', se: { missao: 'l_m_pregaria', etapa: 0 }, missao: 'l_m_pregaria', ico: 'olho' });

C.cena('l_pregaria_forja', {
  t: 'O Ferro dos que Não Pagam',
  nos: {
    ini: {
      txt: [
        'Duarte Fornalha recebe {voces} entre dois foles, de braços cruzados sobre a barriga, um homem largo como uma porta, de barba queimada nas pontas. Pega o prego da mão de {lider}, olha a marca, cheira a terra e devolve.',
        '— É MEU! — grita, porque é surdo e porque pode. — Ferro da guilda! Morto de vala não paga dúzia, não paga cova, não paga nada! O ferro que está nele é emprestado! O Império triplicou o preço e alguém tem de pagar a diferença, e não vai ser o meu forno!',
        'Atrás dele, um capataz magro, de avental de couro, finge que não está escutando. É Damásio Enxó, que paga os cavadores por quilo.'
      ],
      op: [
        { t: 'Dizer que cada morto solto no Sem-Lápide é culpa dele, e exigir que pregue de novo, com ferro dele', teste: { per: 'persuasao', cd: 13 }, ok: 'acordo', falha: 'expulsos' },
        { t: 'Lembrar a lei do Malhadal: quem engana no prego tem a mão pregada à mesa', teste: { per: 'intimidacao', cd: 13 }, ok: 'medo', falha: 'expulsos' },
        { t: 'Ouvir a proposta que ele está doido para fazer', ir: 'proposta' }
      ]
    },
    proposta: {
      txt: [
        'Duarte baixa a voz, o que para um surdo quer dizer gritar um pouco menos. — Quinze peças para cada um. Vocês acharam um saco perdido, devolveram ao dono, e o Sem-Lápide se arranja. Ou acham que os pequenos de Pregaria vão pagar ferro com o quê? Com dente de leite?'
      ],
      op: [
        { t: 'Aceitar o dinheiro e esquecer o Sem-Lápide', fx: [{ ouro: 15 }, { trevas: 1, em: 'lider' }, { flag: 'l_pregaria_suborno' }, { missao: 'l_m_pregaria', etapa: 2 }], fim: true },
        { t: 'Recusar e dizer que a praça de Pregaria vai saber de tudo', fx: [{ flag: 'l_pregaria_recusou' }, { missao: 'l_m_pregaria', etapa: 2 }], fim: true },
        { t: 'Tentar convencê-lo a pregar de novo as covas, em vez de pagar', teste: { per: 'persuasao', cd: 14 }, ok: 'acordo', falha: 'expulsos' }
      ]
    },
    acordo: {
      txt: [
        'Duarte olha para os foles, para os leprosos que os puxam cantando, para a porta por onde entram os barris de ferro de Durnhal. Faz uma conta de cabeça e não gosta do resultado.',
        '— O Damásio prega de novo. Com ferro meu. Cova por cova. — O capataz empalidece. — E vocês dizem na praça que foi coisa de cavador ladrão, não da Forja. Combinado? Combinado.'
      ],
      fx: [{ flag: 'l_pregaria_acordo' }, { missao: 'l_m_pregaria', etapa: 2 }, { xp: 50 }],
      op: [
        { t: 'Apertar a mão dele, que é dura como bigorna', fim: true },
        { t: 'Não prometer nada sobre o que vão dizer na praça', fx: [{ flag: 'l_pregaria_sem_promessa' }], fim: true }
      ]
    },
    medo: {
      txt: [
        'A palavra "mesa" faz o pregueiro-mor piscar. Ele sabe que a praça de Pregaria grita "mão na mesa" para qualquer um, e que quarenta malhadeiros com martelo não fazem diferença entre pequeno e grande quando o assunto é morto solto.',
        '— Damásio! — ele urra, sem tirar os olhos de {voces}. — Amanhã você leva doze dúzias de ferro ao Sem-Lápide. Doze! E prega com as suas mãos!'
      ],
      fx: [{ flag: 'l_pregaria_acordo' }, { missao: 'l_m_pregaria', etapa: 2 }, { xp: 50 }],
      op: [
        { t: 'Dizer que vão conferir cova por cova', fim: true },
        { t: 'Sair sem virar as costas para os foles', fim: true }
      ]
    },
    expulsos: {
      txt: [
        'Duarte ri, um riso de fole, e faz um gesto. Seis malhadeiros de martelo na mão se levantam ao mesmo tempo, sem uma palavra, porque não ouviram nenhuma. A porta da Forja Funda se fecha atrás de {voces} com um estrondo que deve ter acordado algum morto.',
        'Fica o prego no bolso. Fica a praça de Pregaria, que ainda não sabe de nada.'
      ],
      fx: [{ flag: 'l_pregaria_recusou' }, { missao: 'l_m_pregaria', etapa: 2 }],
      op: [
        { t: 'Ir direto para Pregaria', fim: true },
        { t: 'Cuspir na porta da Forja Funda e ir embora', fim: true }
      ]
    }
  }
});
C.acao('m2_forja_funda', { t: 'Mostrar o prego arrancado a Duarte Fornalha', cena: 'l_pregaria_forja', se: { missao: 'l_m_pregaria', etapa: 1 }, missao: 'l_m_pregaria', ico: 'fala' });

C.cena('l_pregaria_praca', {
  t: 'Mão na Mesa',
  nos: {
    ini: {
      txt: [
        'A praça de Pregaria se enche antes que {voces} termine{m} de falar. Os martelos param um a um, e o silêncio é tão grande que se ouvem os corvos do moinho, longe. Belmiro, de mão enfaixada, está na frente, com Albertina segurando o braço dele.',
        'O prego passa de mão em mão. Cada malhadeiro reconhece a marca do fole pequeno, e cada um faz a mesma conta: quantos pregos meus foram vendidos de novo, quantas covas que eu paguei estão raspando.'
      ],
      extra: [
        { se: { flag: 'l_pregaria_acordo' }, txt: 'De manhã, viram Damásio Enxó no Sem-Lápide com um barril de ferro e uma pá, pregando cova por cova, de cara amarrada. A praça sabe disso também.' },
        { se: { flag: 'l_pregaria_suborno' }, txt: 'O bolso de {lider} pesa quinze peças da Forja Funda. Ninguém na praça sabe. Ainda.' }
      ],
      op: [
        { t: 'Contar tudo, com o nome do pregueiro-mor e do capataz', ir: 'tudo' },
        { t: 'Culpar só o capataz Damásio, para não pôr a aldeia contra quem vende o ferro', ir: 'capataz' },
        { t: 'Dizer que foram cavadores ladrões e que o assunto acabou', ir: 'mentira' }
      ]
    },
    tudo: {
      txt: [
        'Quando o nome de Duarte Fornalha cai na praça, ninguém grita. Pregaria inteira pega os martelos e sai em fila pela estrada da costa, rumo à Forja Funda, batendo no ritmo do martelo de vigia: uma batida por respiração.',
        'O que acontece lá não é com {voces}. Dizem depois que o pregueiro-mor passou um dia com a mão na mesa da própria forja, e que o ferro de Durnhal parou de chegar a Pregaria naquela mesma semana. Os malhadeiros voltaram a bater dente de leite, às claras, e a dar.',
        'Belmiro aperta a mão de {lider} com a mão boa. — Bons pregos — diz, a saudação de casa de luto, e é a coisa mais bonita que um surdo de Pregaria sabe dizer.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 125 }, { ouro: 10 }, { flag: 'l_pregaria_duarte_pregado' }, { missao: 'l_m_pregaria', fim: 'concluida' }],
      op: [
        { t: 'Responder "bons pregos" e partir', fim: true },
        { t: 'Ficar para ver a fila de martelos sumir na névoa', fim: true }
      ]
    },
    capataz: {
      txt: [
        'Damásio Enxó é arrastado da Forja Funda ao meio-dia e passa a tarde na mesa da forja de Belmiro, com um prego de ferro bom atravessando a mão. Duarte Fornalha manda dizer que não sabia de nada e que, por bondade, vai vender ferro mais barato aos pequenos por uma estação.',
        'Todo mundo sabe que ele sabia. Todo mundo aceita o ferro barato. É Brumafunda: trato não precisa de tristeza para ser cumprido.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 100 }, { ouro: 10 }, { flag: 'l_pregaria_capataz' }, { missao: 'l_m_pregaria', fim: 'concluida' }],
      op: [
        { t: 'Aceitar a moeda que Albertina insiste em dar', fim: true },
        { t: 'Olhar para Damásio na mesa e não sentir nada', fim: true }
      ]
    },
    mentira: {
      txt: [
        'A praça aceita, porque quer aceitar. Cavadores ladrões, gente de fora, coisa que acontece. Os martelos voltam ao ritmo. Belmiro olha {voces} por muito tempo, com a cabeça torta, e não diz nada, o que para um surdo de Pregaria é dizer tudo.',
        'No Sem-Lápide, as covas de ferro continuam raspando. Menos, depois que alguém prega de novo as piores. Mas continuam.'
      ],
      fx: [{ xp: 50 }, { trevas: 1, em: 'lider' }, { rep: 'povo', v: -1 }, { missao: 'l_m_pregaria', fim: 'falhou' }],
      op: [
        { t: 'Ir embora sem olhar para a forja de Belmiro', fim: true },
        { t: 'Deixar a bolsa da Forja Funda na bigorna rachada da praça', se: { flag: 'l_pregaria_suborno' }, fx: [{ ouro: -15 }, { trevas: -1, em: 'lider' }], fim: true },
        { t: 'Dizer a si mesmo que paz também é um prego', fim: true }
      ]
    }
  }
});
C.acao('m2_pregaria', { t: 'Contar à praça de Pregaria quem arranca o ferro dos mortos', cena: 'l_pregaria_praca', se: { missao: 'l_m_pregaria', etapa: 2 }, missao: 'l_m_pregaria', ico: 'mao' });

/* ======================================================================
   FEIRA DAS MORTALHAS (Turfal do Vau) — missão O Corretor de Mortalhas
   ====================================================================== */
C.pnj('l_mortalhas_narciso', { n: 'Narciso Sepúlveda', desc: 'Corretor de corpos da Feira das Mortalhas. Compra adiantado o corpo de qualquer um, para alquimistas e pregueiros, e as entregas dele chegam cedo demais.' });
C.pnj('l_mortalhas_urbano', { n: 'Urbano Turfeiro', desc: 'Filho de um prometido que morreu três dias depois de assinar, são como um boi.' });
C.pnj('l_mortalhas_engracia', { n: 'Engrácia Charneca', desc: 'Velha turfeira que vendeu o próprio corpo para pagar casa paga ao marido.' });

C.missao('l_m_mortalhas', {
  n: 'O Corretor de Mortalhas', tipo: 'secundaria', reg: 'brumafunda', nv: 2, grupo: 'qualquer',
  desc: 'Na Feira das Mortalhas, os prometidos do corretor Narciso Sepúlveda morrem cedo demais, sempre depois de um chá.',
  etapas: ['Perguntar na Feira das Mortalhas como morreram os outros prometidos do corretor.', 'Ler no Cartório das Promessas os nomes prometidos a Narciso Sepúlveda.', 'Vigiar de noite a casa do próximo prometido, perto da Feira.', 'Decidir o destino de Narciso Sepúlveda.']
});

C.cena('l_feira_mortalhas', {
  t: 'A Fita Parda',
  nos: {
    ini: {
      txt: [
        'A Feira das Mortalhas é uma rua de barracas de lona cinzenta na beira da estrada, e tudo o que se vende nela serve a um morto: mortalhas dobradas em pilhas, pregos por dúzia, velas grossas, tábuas de caixão com travessa de ferro. Num banco, sete carpideiras de aluguel esperam freguês, de lenço no colo, olhando o tempo.',
        'No fim da rua, debaixo de um toldo, um homem magro de casaco bom anota nomes num livro de capa de couro, com um maço de fitas pardas pendurado no braço. É Narciso Sepúlveda, o corretor. Diante dele, uma velha turfeira, Engrácia Charneca, assina com o dedo. Vendeu o corpo para pagar casa paga ao marido: uma cova seca, que não alaga. Narciso lhe amarra uma fita parda no tornozelo e paga seis peças. A cova custa nove.',
        'Ao lado do toldo, um homem forte, de fita parda no tornozelo, sua e treme sentado num caixote. Narciso lhe estende um copo de barro, com um sorriso. — Chá de salgueiro. Para os nervos. Prometido nervoso estraga a carne.'
      ],
      fx: [{ flag: 'l_c_feira_mortalhas' }],
      op: [
        { t: 'Cobrir o que falta para a cova do marido de Engrácia (3 po)', se: { ouro: 3 }, mostrar: 'Faltam 3 po', fx: [{ ouro: -3 }], ir: 'engracia' },
        { t: 'Ficar de olho no homem do chá', ir: 'cha' },
        { t: 'Passear pelas barracas', loja: 'm2_mortalhas' },
        { t: 'Seguir viagem: a Feira não é lugar de ficar', fim: true }
      ]
    },
    engracia: {
      txt: [
        'Engrácia conta as moedas três vezes, como quem não acredita, e corre até a barraca da tabeliã para garantir a cova antes que alguém mude de ideia. A fita parda continua no tornozelo dela. Prometido não se desfaz, se troca, diz Narciso, de bom humor. — Outro dia, avó. Eu espero. Eu sempre espero.',
        'Nesse instante o homem do caixote se dobra ao meio e vomita uma coisa escura na lama.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 25 }],
      op: [
        { t: 'Correr até o homem', ir: 'cha' },
        { t: 'Olhar para o corretor, que nem se mexeu', ir: 'cha' }
      ]
    },
    cha: {
      txt: [
        'O homem do chá cai do caixote e se debate na lama, de olhos revirados, e em pouco tempo para. Era Anacleto Turfeiro, cortador de turfa, quarenta anos, braços de boi. Vendeu o corpo três dias atrás, para pagar uma dívida de ferro.',
        'Um rapaz atravessa a feira correndo e se joga ao lado do corpo. É Urbano, o filho. Ele começa a chorar alto, e a feira inteira se encolhe: em Brumafunda não se chora com barulho, e chorar prometido é proibido. Narciso já está de pé, com dois carregadores e um carrinho de mão.',
        '— Prometido é do comprador desde a hora da morte — diz o corretor, com toda a calma. — E choro de prometido paga multa. Anoto em seu nome, rapaz?'
      ],
      op: [
        { t: 'Pegar o copo de chá caído e cheirar', teste: { per: 'medicina', cd: 12 }, ok: 'veneno', falha: 'levado' },
        { t: 'Encarar o corretor até ele deixar o filho chorar o pai em paz', teste: { per: 'intimidacao', cd: 13 }, ok: 'choro', falha: 'levado' },
        { t: 'Não se meter: a lei do Turfal é clara', ir: 'levado' }
      ]
    },
    veneno: {
      txt: [
        'Por baixo do cheiro de salgueiro há outro, de amêndoa amarga, que todo boticário conhece e nenhum vende de boa vontade. {ator} guarda o copo na roupa antes que um carregador o recolha.',
        'Urbano vê e entende. Para de chorar de uma vez, como quem fecha uma porta. — Meu pai estava são — diz, baixo, para {voces}. — Os prometidos dele morrem todos assim. Alguém precisa perguntar quantos.'
      ],
      fx: [{ item: 'l_mortalhas_copo' }, { xp: 25 }, { flag: 'l_mortalhas_copo' }],
      op: [
        { t: 'Prometer a Urbano descobrir quantos morreram e como', fx: [{ missao: 'l_m_mortalhas', etapa: 0 }], fim: true },
        { t: 'Devolver o copo ao chão e dizer que não é assunto de vocês', fx: [{ tira: 'l_mortalhas_copo' }], fim: true }
      ]
    },
    choro: {
      txt: [
        'Narciso sustenta o olhar por um instante, depois sorri e fecha o livro. — Hoje é dia de bondade — diz, e manda os carregadores esperarem. Urbano chora o pai até a voz acabar, e ninguém na feira o manda calar.',
        'Quando o carrinho finalmente leva o corpo, Urbano se levanta, limpa a cara com a manga e diz, baixinho: — Ele estava são. Os prometidos desse homem morrem todos de barriga. Alguém precisa contar quantos.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 25 }],
      op: [
        { t: 'Prometer a Urbano contar quantos, e descobrir como', fx: [{ missao: 'l_m_mortalhas', etapa: 0 }], fim: true },
        { t: 'Dizer a ele que vá para casa e se cuide', fim: true }
      ]
    },
    levado: {
      txt: [
        'Os carregadores põem Anacleto no carrinho de mão como se põe um saco de turfa, e Narciso anota a multa do choro no nome de Urbano, com letra bonita. A feira volta a vender velas.',
        'Urbano fica sozinho na lama, com as mãos vazias. Quando {voces} passa{m}, ele segura a manga de {lider}. — Meu pai estava são. Os prometidos desse homem morrem todos assim. Ninguém pergunta, porque ninguém tem coragem de perguntar quanto vale um pobre.'
      ],
      op: [
        { t: 'Prometer perguntar', fx: [{ missao: 'l_m_mortalhas', etapa: 0 }], fim: true },
        { t: 'Soltar a manga e seguir caminho', fim: true },
        { t: 'Pagar a multa do choro de Urbano (1 po)', se: { ouro: 1 }, mostrar: 'Falta 1 po', fx: [{ ouro: -1 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});
C.chegada('m2_feira_mortalhas', { cena: 'l_feira_mortalhas', uma: 1 });

C.cena('l_mortalhas_aceitar', {
  t: 'O Filho do Prometido',
  nos: {
    ini: {
      txt: [
        'Urbano Turfeiro passa os dias sentado num caixote em frente ao toldo do corretor, sem dizer nada, só contando. Toda vez que Narciso amarra uma fita parda num tornozelo, Urbano faz um risco na tábua que leva no colo. A tábua já está cheia.',
        '— Vocês voltaram — ele diz, sem tirar os olhos do toldo. — Ninguém mais voltou.'
      ],
      op: [
        { t: 'Dizer que vão descobrir o que há no chá do corretor', fx: [{ missao: 'l_m_mortalhas', etapa: 0 }], fim: true },
        { t: 'Dizer que só estão de passagem', fim: true }
      ]
    }
  }
});
C.acao('m2_feira_mortalhas', { t: 'Falar com Urbano Turfeiro, que conta os prometidos', cena: 'l_mortalhas_aceitar', se: [{ flag: 'l_c_feira_mortalhas' }, { missao: 'l_m_mortalhas', estado: 'nova' }], missao: 'l_m_mortalhas', ico: 'fala' });

C.cena('l_mortalhas_carpideiras', {
  t: 'As que Choram por Hora',
  nos: {
    ini: {
      txt: [
        'As carpideiras de aluguel da Feira choram em todo enterro do Turfal, e quem chora em todos os enterros conta os mortos melhor que qualquer escrivão. A mais velha, Zulmira Atoleiro, tem o rosto marcado de tanto sal e não levanta os olhos do lenço. — Pergunta é coisa que se paga, aqui. Lágrima também.'
      ],
      op: [
        { t: 'Pagar uma hora de choro a Zulmira, para ela falar (1 po)', se: { ouro: 1 }, mostrar: 'Uma hora custa 1 po', fx: [{ ouro: -1 }], ir: 'conta' },
        { t: 'Convencê-la de que os mortos do corretor merecem quem fale por eles', teste: { per: 'persuasao', cd: 12 }, ok: 'conta', falha: 'calada' },
        { t: '[Artista] Sentar no banco e chorar junto, como colega de ofício', se: { antecedente: 'artista' }, ir: 'conta' },
        { t: 'Deixar as carpideiras em paz e perguntar nas barracas', ir: 'calada' }
      ]
    },
    conta: {
      txt: [
        'Zulmira dobra o lenço em quatro. — Os prometidos do Narciso morrem de barriga, sempre, e sempre antes de uma lua. Eu chorei vinte e três desde a Feira do Pão de Centeio. Gente forte. Gente que ia durar. Ele compra barato porque é gente pobre, e entrega cedo porque é gente forte: corpo forte vale mais para os alquimistas do Porto dos Ossos.',
        '— Quer os nomes? Estão todos escritos no Livro das Promessas, no Cartório, com o dia da assinatura e o dia da entrega. A tabeliã escreve tudo. Ela não pergunta nada. É o jeito dela de ser honesta.'
      ],
      fx: [{ missao: 'l_m_mortalhas', etapa: 1 }, { descobre: 'm2_cartorio' }, { xp: 25 }],
      op: [
        { t: 'Agradecer e ir ao Cartório das Promessas', fim: true },
        { t: 'Perguntar se ela já chorou alguém que não merecia', ir: 'zulmira' }
      ]
    },
    zulmira: {
      txt: [
        'Zulmira olha {voces} pela primeira vez. — Eu choro todo mundo igual. É o ofício. — Depois, mais baixo: — Mas quando foi o Anacleto, chorei de verdade. Faz tempo que eu não sabia que ainda tinha disso.'
      ],
      op: [
        { t: 'Deixar uma moeda no lenço dela (1 po)', se: { ouro: 1 }, mostrar: 'Falta 1 po', fx: [{ ouro: -1 }, { rep: 'povo', v: 1 }], fim: true },
        { t: 'Seguir para o Cartório', fim: true },
        { t: 'Dizer a ela que lágrima de verdade não se cobra', fim: true }
      ]
    },
    calada: {
      txt: [
        'Zulmira não responde. Começa a chorar, alto, de propósito, e as outras seis a acompanham, e o choro de sete carpideiras é uma parede que não se atravessa. Na barraca ao lado, um velho sussurra: — Os nomes estão no Livro das Promessas, no Cartório. Mas não diga que fui eu.'
      ],
      fx: [{ missao: 'l_m_mortalhas', etapa: 1 }, { descobre: 'm2_cartorio' }],
      op: [
        { t: 'Agradecer ao velho com um aceno e ir ao Cartório', fim: true },
        { t: 'Esperar o choro acabar, só para ver se acaba', fim: true }
      ]
    }
  }
});
C.acao('m2_feira_mortalhas', { t: 'Perguntar às carpideiras de aluguel pelos prometidos do corretor', cena: 'l_mortalhas_carpideiras', se: { missao: 'l_m_mortalhas', etapa: 0 }, missao: 'l_m_mortalhas', ico: 'fala' });

C.cena('l_mortalhas_livro', {
  t: 'As Páginas de Narciso',
  nos: {
    ini: {
      txt: [
        'A tabeliã Leocádia Bastião não usa soldados. Usa um livro. Recebe {voces} atrás de uma mesa de pinho, de mãos cruzadas sobre o Livro das Promessas, que é grosso como um tronco e cheira a cera e a turfa.',
        '— O livro é público para quem tem promessa nele — diz. — Para os outros, é público por um preço. Ou por um bom motivo. Os motivos costumam ser piores que o preço.'
      ],
      op: [
        { t: 'Pagar o preço da consulta (3 po)', se: { ouro: 3 }, mostrar: 'A consulta custa 3 po', fx: [{ ouro: -3 }], ir: 'leitura' },
        { t: 'Mostrar o copo de chá e explicar o motivo', se: { item: 'l_mortalhas_copo' }, ir: 'leitura' },
        { t: 'Convencê-la de que um corretor que mata estraga o livro dela', teste: { per: 'persuasao', cd: 13 }, ok: 'leitura', falha: 'espiar' },
        { t: 'Agradecer e fingir que vai embora', ir: 'espiar' }
      ]
    },
    leitura: {
      txt: [
        'Leocádia abre o livro na letra S sem precisar procurar. As páginas de Narciso Sepúlveda são muitas, com letra miúda e regular: nome, idade, aldeia, dia da assinatura, dia da entrega. Vinte e três entregas em um ano. Nenhuma passou de quarenta dias. Todas gente de braço forte.',
        'A última linha tem tinta fresca: Hermínia Lajedo, vinte e oito anos, Casal das Fitas, à beira da Feira, assinou anteontem.',
        '— Eu registro — diz a tabeliã, fechando o livro. — Não pergunto. Se perguntasse, ninguém mais vinha.'
      ],
      fx: [{ missao: 'l_m_mortalhas', etapa: 2 }, { xp: 50 }],
      op: [
        { t: 'Perguntar se ela vai fazer alguma coisa', ir: 'leocadia' },
        { t: 'Ir avisar Hermínia Lajedo antes do anoitecer', fim: true }
      ]
    },
    leocadia: {
      txt: [
        'Leocádia pensa um pouco. — Vou fazer o que a lei manda. Se alguém me trouxer um ladrão de prometido, eu escrevo o corpo dele no lugar do que ele roubou. — E acrescenta, sem mudar a voz: — Matar um prometido antes da hora é roubar do livro.'
      ],
      fx: [{ flag: 'l_mortalhas_lei_turfal' }],
      op: [
        { t: 'Guardar isso na memória e ir para a Feira', fim: true },
        { t: 'Dizer que a lei dela é tão fria quanto o livro', fim: true }
      ]
    },
    espiar: {
      txt: [
        'A tabeliã nega com a cabeça e chama o escrivão para acompanhar {voces} até a porta. Mas o livro ficou aberto, e de pé, por cima do ombro do escrivão, dá para ler a última linha da página de Narciso, de tinta ainda fresca: Hermínia Lajedo, vinte e oito anos, Casal das Fitas, à beira da Feira.'
      ],
      fx: [{ missao: 'l_m_mortalhas', etapa: 2 }],
      op: [
        { t: 'Sair sem discutir e ir direto à Feira', fim: true },
        { t: 'Agradecer à tabeliã pela gentileza, com ironia', fim: true }
      ]
    }
  }
});
C.acao('m2_cartorio', { t: 'Pedir para ler as páginas de Narciso Sepúlveda no Livro das Promessas', cena: 'l_mortalhas_livro', se: { missao: 'l_m_mortalhas', etapa: 1 }, missao: 'l_m_mortalhas', ico: 'olho' });

C.cena('l_mortalhas_noite', {
  t: 'Chá para os Nervos',
  nos: {
    ini: {
      txt: [
        'O Casal das Fitas são quatro casas de turfa atrás das barracas da Feira, e em todas as portas há pelo menos uma fita parda pendurada no prego. Hermínia Lajedo mora na última, com a mãe velha e dois cabritos. Assinou para pagar o inverno.',
        'Perto da meia-noite, uma lanterna vem pela trilha. É Narciso Sepúlveda, sozinho, de casaco bom, com uma chaleira de barro embrulhada num pano. Bate de leve. — Hermínia? Trouxe chá de salgueiro, minha querida. Para os nervos. Prometido nervoso estraga a carne.',
        'Atrás dele, na névoa, duas sombras grandes esperam com um carrinho de mão. Ninguém vem buscar um corpo com carrinho antes de haver um corpo.'
      ],
      op: [
        { t: 'Esperar ele entrar e servir o chá, para pegá-lo no ato', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'ato', falha: 'luta_noite' },
        { t: 'Sair da sombra e mandar que ele beba o próprio chá', ir: 'confronto' },
        { t: 'Atacar os carregadores primeiro', luta: { inim: [['bandido', 3]], ok: 'preso', fuga: 'fugiu' } }
      ]
    },
    ato: {
      txt: [
        'Pela fresta da porta, {voces} vê{m} Narciso servir o chá numa caneca, soprar para esfriar e oferecer com as duas mãos, como um filho. Hermínia leva a caneca à boca.',
        'A porta se abre com um chute. A caneca cai e quebra no chão de terra, e o chá chia na turfa como água no ferro quente. Narciso não grita. Fica muito branco e muito educado, e olha para trás, para os carregadores, que já vêm correndo.'
      ],
      fx: [{ flag: 'l_mortalhas_no_ato' }],
      op: [
        { t: 'Enfrentar os carregadores', luta: { inim: [['bandido', 3]], ok: 'preso' } },
        { t: 'Gritar "Pega!" para acordar o Casal das Fitas inteiro', ir: 'pega' }
      ]
    },
    pega: {
      txt: [
        'O grito acende quatro portas ao mesmo tempo. Gente de fita parda no tornozelo sai das casas com pás, foices e a raiva de quem fez a conta e entendeu tudo de uma vez. Os carregadores largam o carrinho e somem no brejo. Narciso fica, cercado, com a chaleira ainda na mão.'
      ],
      fx: [{ rep: 'povo', v: 1 }],
      op: [
        { t: 'Segurar Narciso antes que o Casal o mate', ir: 'preso' },
        { t: 'Deixar o Casal decidir', ir: 'casal' }
      ]
    },
    luta_noite: {
      txt: [
        'Um galho estala. Os carregadores veem {voces} antes da hora e vêm de porrete, e Narciso tenta correr com a chaleira.'
      ],
      op: [
        { t: 'Lutar', luta: { inim: [['bandido', 3]], ok: 'preso', fuga: 'fugiu' } },
        { t: 'Correr atrás de Narciso e deixar os carregadores para depois', teste: { per: 'atletismo', cd: 12 }, ok: 'preso', falha: 'fugiu' }
      ]
    },
    confronto: {
      txt: [
        'Narciso não se assusta. Sorri e estende a chaleira. — Vocês estão cansados. Querem um chá? — Os carregadores se aproximam pelas costas. Hermínia abre a porta e olha, sem entender.',
        '— Bebe — diz {lider}. O corretor olha para a chaleira, olha para {voces} e, pela primeira vez, para de sorrir.'
      ],
      op: [
        { t: 'Não deixar que ele largue a chaleira', teste: { per: 'intimidacao', cd: 13 }, ok: 'confissao', falha: 'luta_noite' },
        { t: 'Arrancar a chaleira da mão dele e cuidar dos carregadores', luta: { inim: [['bandido', 3]], ok: 'preso' } }
      ]
    },
    confissao: {
      txt: [
        'Narciso pousa a chaleira no chão, com cuidado. — Corpo forte vale o dobro no Porto dos Ossos, e o Porto paga na entrega, não na promessa. Eu só apresso o que vai acontecer de qualquer jeito. Todo mundo morre. Eu só escolho a estação.',
        'Os carregadores, ouvindo isso, decidem que não foram pagos para tanto, e vão embora pela névoa.'
      ],
      fx: [{ flag: 'l_mortalhas_no_ato' }, { xp: 25 }],
      op: [
        { t: 'Amarrar as mãos dele', ir: 'preso' },
        { t: 'Chamar o Casal das Fitas para ouvir também', ir: 'casal' }
      ]
    },
    fugiu: {
      txt: [
        'Narciso some na névoa com os carregadores e o carrinho vazio. De manhã, o toldo dele na Feira está desmontado, e o livro de capa de couro foi junto. Hermínia está viva, com a fita parda no tornozelo e a promessa ainda no Livro, de um comprador que não aparece mais.',
        'Urbano Turfeiro risca a tábua uma última vez, de cima a baixo. — Pelo menos não entrega mais nenhum aqui — diz. Não parece consolo.'
      ],
      fx: [{ xp: 100 }, { missao: 'l_m_mortalhas', fim: 'falhou' }],
      op: [
        { t: 'Prometer a Urbano que, se encontrarem Narciso, ele vai saber', fim: true },
        { t: 'Ir embora da Feira de cabeça baixa', fim: true }
      ]
    },
    casal: {
      txt: [
        'O Casal das Fitas não tem lei além da do Turfal, e a do Turfal é velha e simples. Levam Narciso até a beira do brejo, onde a terra é mole e os mortos voltam, e o enterram ali mesmo, sem prego, de rosto para cima, vivo ou quase. Ninguém chora. Chorar prometido dá multa.',
        'Quando voltam, Hermínia corta a fita parda do próprio tornozelo com a faca de cortar turfa. — Comprador morto, promessa morta — diz. Ninguém discute.'
      ],
      fx: [{ trevas: 1, em: 'lider' }, { xp: 200 }, { ouro: 10 }, { rep: 'povo', v: 1 }, { flag: 'l_mortalhas_enterrado' }, { missao: 'l_m_mortalhas', etapa: 3 }, { missao: 'l_m_mortalhas', fim: 'concluida' }],
      op: [
        { t: 'Não olhar para o brejo quando a terra se mexer', fim: true },
        { t: 'Dizer "fica" para a cova sem prego, por costume', fim: true }
      ]
    },
    preso: {
      txt: [
        'Narciso Sepúlveda está de joelhos na lama do Casal das Fitas, de mãos amarradas, com o casaco bom rasgado no ombro. A chaleira está ao lado dele, inteira. Hermínia está viva. A mãe dela reza alto, contra todos os costumes.',
        'O que fazer com ele é a única pergunta que sobra na noite.'
      ],
      fx: [{ missao: 'l_m_mortalhas', etapa: 3 }],
      op: [
        { t: 'Levá-lo à tabeliã: pela lei do Turfal, o corpo dele paga os que roubou', ir: 'tabelia' },
        { t: 'Levá-lo à forca da Encruzilhada, para o juiz da estrada', ir: 'forca' },
        { t: 'Fazer com que ele beba o próprio chá', ir: 'bebe' },
        { t: 'Soltá-lo em troca da bolsa dele', ir: 'bolsa' }
      ]
    },
    tabelia: {
      txt: [
        'Leocádia Bastião ouve tudo sem levantar a voz, abre o Livro das Promessas numa página nova e escreve, com a mesma letra miúda de sempre: Narciso Sepúlveda, prometido aos vinte e três que roubou, entrega imediata a cada família, um pedaço por vez. Depois risca a promessa de Hermínia.',
        'Narciso passa o resto da vida com uma fita parda em cada tornozelo, servindo de carregador às famílias que roubou, para pagar em trabalho o que ainda não pode pagar em corpo. No Turfal, isso é justiça. Ninguém diz que é bonito.',
        'Urbano Turfeiro risca a tábua uma última vez e a joga no fogo. Depois aperta a mão de cada um de {voces}, com força.'
      ],
      fx: [{ xp: 250 }, { ouro: 20 }, { rep: 'povo', v: 2 }, { flag: 'l_mortalhas_tabelia' }, { missao: 'l_m_mortalhas', fim: 'concluida' }],
      op: [
        { t: 'Dizer a Urbano que o pai dele está pago', fim: true },
        { t: 'Ir embora antes que a tabeliã ofereça uma cova seca', fim: true }
      ]
    },
    forca: {
      txt: [
        'Na Encruzilhada da Forca, pela lei da estrada, quem chega primeiro julga. Chega primeiro um carroceiro de Durnhal com pressa, que ouve a história, cospe e sentencia. O carrasco Cordoeiro faz o resto antes do almoço.',
        'Narciso sobe sem dizer nada. No Turfal, depois, dizem que foi uma pena: o corpo de um enforcado na Encruzilhada é dos Cordoeiros, não do Livro, e nenhuma família roubada recebeu nada.'
      ],
      fx: [{ xp: 200 }, { ouro: 10 }, { rep: 'povo', v: 1 }, { flag: 'l_mortalhas_forca' }, { missao: 'l_m_mortalhas', fim: 'concluida' }],
      op: [
        { t: 'Olhar o pendente até ele parar de balançar', fim: true },
        { t: 'Voltar para a Feira e contar a Urbano', fim: true }
      ]
    },
    bebe: {
      txt: [
        'Narciso bebe devagar, olhando {voces} por cima da caneca, como se bebesse com amigos. Demora o que o chá demora. Hermínia vira o rosto. A mãe dela, não.',
        'Antes que esfrie, a mãe de Hermínia amarra uma fita parda no tornozelo dele, com um nó de três voltas e uma laçada. — Para não esquecer de quem é o corpo — diz. E o empurra para o carrinho de mão.'
      ],
      fx: [{ trevas: 1, em: 'lider' }, { xp: 200 }, { ouro: 10 }, { flag: 'l_mortalhas_bebeu' }, { missao: 'l_m_mortalhas', fim: 'concluida' }],
      op: [
        { t: 'Lavar as mãos no cocho dos cabritos', fim: true },
        { t: 'Dizer que foi ele quem escolheu a estação', fim: true }
      ]
    },
    bolsa: {
      txt: [
        'A bolsa de Narciso é gorda: o pagamento do Porto dos Ossos por vinte e três corpos fortes, menos as seis peças de cada um. Ele a entrega sem discutir e some na névoa, rindo baixinho, para comprar barato em outra feira.',
        'Hermínia fica com a fita no tornozelo. Urbano, quando souber, não vai perguntar quanto vale um pobre. Vai saber.'
      ],
      fx: [{ ouro: 40 }, { trevas: 2, em: 'lider' }, { rep: 'povo', v: -2 }, { xp: 100 }, { missao: 'l_m_mortalhas', fim: 'falhou' }],
      op: [
        { t: 'Dividir o dinheiro sem olhar para Hermínia', fim: true },
        { t: 'Deixar algumas moedas na porta dela (10 po)', fx: [{ ouro: -10 }, { trevas: -1, em: 'lider' }], fim: true }
      ]
    }
  }
});
C.acao('m2_feira_mortalhas', { t: 'Vigiar de noite a casa de Hermínia Lajedo, no Casal das Fitas', cena: 'l_mortalhas_noite', se: { missao: 'l_m_mortalhas', etapa: 2 }, missao: 'l_m_mortalhas', ico: 'luta' });

/* ======================================================================
   TURFEIRA DO SANTO (Turfal do Vau)
   ====================================================================== */
C.pnj('l_turfeira_teodosio', { n: 'Teodósio Turfeiro', desc: 'O mais velho dos cortadores da Turfeira do Santo. Reza todo dia para morrer inteiro e quieto, como o santo.' });
C.pnj('l_turfeira_nasir', { n: 'Nasir Vel-Hadan', desc: 'Mercador de relíquias da Cidade dos Mil Espelhos, com um caixão de vidro e uma bolsa pesada.' });

C.cena('l_turfeira', {
  t: 'O Santo da Turfeira',
  nos: {
    ini: {
      txt: [
        'A Turfeira do Santo é um punhado de casas de turfa em volta de uma capela de junco trançado. Dentro, deitado num estrado de tábuas, está o homem que os cortadores tiraram inteiro do brejo há três gerações: pele de couro escuro, cabelo ruivo de lama, um laço de corda no pescoço e o rosto em paz. Ninguém sabe o nome dele. Ele nunca levantou.',
        'Hoje há gente estranha na capela: um mercador de turbante branco, Nasir Vel-Hadan, da Cidade dos Mil Espelhos, com dois carregadores e um caixão de vidro. Oferece cento e vinte peças pelo santo. É mais dinheiro do que a aldeia inteira viu junta na vida.',
        'O velho Teodósio Turfeiro, de joelhos diante do estrado, não responde. Os moços, de costelas à mostra, respondem por ele com os olhos. O inverno está chegando, e a turfa da última leva teve cheiro doce: as famílias andam dormindo fora de casa.'
      ],
      fx: [{ flag: 'l_c_turfeira' }],
      op: [
        { t: 'Falar a favor da venda: a aldeia precisa passar o inverno', ir: 'venda' },
        { t: 'Falar contra: o santo é a única coisa que é deles', teste: { per: 'persuasao', cd: 12 }, ok: 'guardado', falha: 'venda' },
        { t: '[Religião] Examinar o santo de perto antes de dizer qualquer coisa', teste: { per: 'religiao', cd: 13 }, ok: 'exame', falha: 'exame_nada' },
        { t: 'Propor que o mercador pague só para desenhar o rosto do santo', teste: { per: 'persuasao', cd: 14 }, ok: 'desenho', falha: 'venda' }
      ]
    },
    exame: {
      txt: [
        'Não há marca de prego nos tornozelos, nem de corrente, nem de dente. O laço do pescoço é antigo e foi posto com cuidado, como se pôs depois de tudo. Seja do que for que morreu, ele morreu, e ficou. Não raspou, não esperou, não voltou.',
        'É a coisa mais estranha de Brumafunda: uma morte que terminou. {ator} sente, sem saber explicar, que tirá-lo dali seria como arrancar o último prego bom de uma tampa.'
      ],
      fx: [{ xp: 25 }, { flag: 'l_turfeira_examinou' }],
      op: [
        { t: 'Dizer à aldeia que o santo deve ficar', ir: 'guardado' },
        { t: 'Dizer que um morto em paz não precisa de capela: precisa de quem viva', ir: 'venda' }
      ]
    },
    exame_nada: {
      txt: [
        'É um morto. Couro, osso, um laço velho no pescoço. Os turfeiros olham {ator} de lado, como quem olha quem pisou numa cova sem pedir licença em voz baixa.'
      ],
      op: [
        { t: 'Pedir desculpas em voz baixa, à moda de Brumafunda', ir: 'guardado' },
        { t: 'Dar de ombros e apoiar a venda', ir: 'venda' }
      ]
    },
    venda: {
      txt: [
        'A aldeia vota com as mãos levantadas, e as mãos dos moços são mais. Teodósio não levanta a sua. Os carregadores de Nasir põem o santo no caixão de vidro com luvas brancas, e a capela de junco fica vazia, com a marca do corpo no estrado.',
        'Os velhos não choram com barulho, porque é Brumafunda. Choram de costas, para a parede. À noite há sopa de toucinho em todas as casas, pela primeira vez em um ano, e as crianças dormem de barriga cheia.'
      ],
      fx: [{ flag: 'l_turfeira_vendido' }, { xp: 25 }],
      op: [
        { t: 'Aceitar a tigela de sopa que oferecem', fim: true },
        { t: 'Sentar um pouco ao lado de Teodósio, na capela vazia', fx: [{ rep: 'povo', v: 1 }], fim: true },
        { t: 'Ir embora antes do jantar', fim: true }
      ]
    },
    guardado: {
      txt: [
        'Teodósio se levanta, devagar, e põe a mão no estrado. — Ele fica. — Os moços baixam a cabeça. Ninguém em Brumafunda contraria um velho diante de um morto. Nasir Vel-Hadan faz uma reverência elegante e vai embora com o caixão vazio, dizendo que volta na primavera, quando a fome tiver falado mais alto.',
        'A aldeia vai passar o inverno com o santo e sem sopa.'
      ],
      fx: [{ flag: 'l_turfeira_guardado' }, { xp: 25 }],
      op: [
        { t: 'Deixar dinheiro para a sopa do inverno (10 po)', se: { ouro: 10 }, mostrar: 'Faltam 10 po', fx: [{ ouro: -10 }, { rep: 'povo', v: 2 }], fim: true },
        { t: 'Rezar com Teodósio para morrer inteiro e quieto', fim: true },
        { t: 'Ir embora pensando no caixão de vidro', fim: true }
      ]
    },
    desenho: {
      txt: [
        'Nasir pensa, alisa a barba e acaba rindo. — Um retrato de quem morreu em paz vale bem em Sahrim, onde ninguém lembra direito de quem morreu. — Paga vinte peças, e o escrivão dele passa a tarde desenhando o rosto do santo em papel fino, com carvão.',
        'Não é a fortuna. É sopa para o inverno, e o santo continua no estrado. Teodósio aceita o dinheiro sem tocar nele, e manda guardar na capela.'
      ],
      fx: [{ flag: 'l_turfeira_desenho' }, { rep: 'povo', v: 1 }, { xp: 50 }],
      op: [
        { t: 'Olhar o desenho antes que ele seja enrolado', fim: true },
        { t: 'Partir junto com o mercador e os carregadores', fim: true }
      ]
    }
  }
});
C.chegada('m2_turfeira', { cena: 'l_turfeira', uma: 1 });

/* ======================================================================
   GAFARIA DA NÉVOA (Malhadal)
   ====================================================================== */
C.pnj('l_gafaria_filomena', { n: 'Filomena Taboal', desc: 'Leprosa da Gafaria da Névoa há quarenta anos. Tem a voz mais bonita dos foles do Malhadal e quer morrer com as irmãs da Abadia.' });
C.pnj('l_gafaria_macario', { n: 'Macário Musgueira', desc: 'Guarda da Gafaria. Recebe das forjas por cada leproso que puxa fole cantando.' });

C.cena('l_gafaria', {
  t: 'A Melhor Voz dos Foles',
  nos: {
    ini: {
      txt: [
        'A Gafaria da Névoa é um pátio de casas baixas atrás de um muro que mal chega ao peito, com um sino de aviso pendurado no portão. Do lado de dentro andam devagar os leprosos de Brumafunda, de panos nas mãos e no rosto. Aqui a lepra não mata: só come. Há gente que apodrece neste pátio há quarenta anos, rezando por uma morte que não vem.',
        'De manhã, as carroças das forjas do Malhadal levam os que ainda têm braço para puxar fole. Eles cantam enquanto puxam, e os malhadeiros juram que ferro batido ao som daquele canto segura morto o dobro.',
        'Encostada no muro, uma mulher sem nariz e com a voz mais limpa que {voces} já ouvi{m} chama baixinho. É Filomena Taboal. — Me levem à Abadia. Eu quero morrer com as irmãs, de frente para o céu, sem prego. Quarenta anos é muito tempo para esperar a vez.',
        'O guarda, Macário Musgueira, aparece no portão com um cajado. — Leproso não sai. É lei. E essa aí é a melhor voz dos foles: sem ela, metade dos pregos de Pregaria segura pela metade. Quem paga o prejuízo?'
      ],
      fx: [{ flag: 'l_c_gafaria' }],
      op: [
        { t: 'Pedir ao guarda que a deixe ir por bondade', teste: { per: 'persuasao', cd: 13 }, ok: 'liberada', falha: 'recusa' },
        { t: 'Pagar a Macário o que a voz dela vale (8 po)', se: { ouro: 8 }, mostrar: 'Ele quer 8 po', fx: [{ ouro: -8 }], ir: 'comprada' },
        { t: 'Voltar de noite e tirá-la pelo muro dos fundos', teste: { per: 'furtividade', cd: 12, quem: 'grupo' }, ok: 'fuga', falha: 'pegos' },
        { t: 'Dizer a Filomena que não podem fazer nada', ir: 'recusa' }
      ]
    },
    liberada: {
      txt: [
        'Macário resmunga, coça a barba e acaba abrindo o portão, mais por cansaço do que por pena. — Ela volta se a Abadia não quiser. E ninguém aqui viu nada.',
        'Filomena passa pelo portão sozinha, sem ajuda, devagar. Na estrada, uma irmã da Abadia já vem buscá-la numa carroça de pão: a notícia corre mais depressa que uma leprosa. Antes de subir, Filomena canta uma estrofe da canção dos foles, só para {voces}, e é a coisa mais bonita que se ouve em Brumafunda em muitos anos.'
      ],
      fx: [{ rep: 'igreja', v: 1 }, { xp: 50 }, { flag: 'l_gafaria_filomena_livre' }],
      op: [
        { t: 'Ficar até a carroça sumir na névoa', fim: true },
        { t: 'Pedir a ela o nome da canção', fim: true }
      ]
    },
    comprada: {
      txt: [
        'Macário conta as moedas na palma da mão enfaixada e abre o portão. — Preço justo. Voz boa é cara. — Filomena sai de cabeça erguida, e duas irmãs da Abadia que esperavam na estrada, porque sempre esperam, a recebem na carroça.',
        'Na Forja Funda, no dia seguinte, os foles cantam pior, e o pregueiro-mor manda perguntar quem foi que comprou a melhor voz do Malhadal.'
      ],
      fx: [{ rep: 'igreja', v: 1 }, { xp: 50 }, { flag: 'l_gafaria_filomena_livre' }],
      op: [
        { t: 'Dizer que foi gente de passagem', fim: true },
        { t: 'Não se importar com o que o pregueiro-mor pergunta', fim: true }
      ]
    },
    fuga: {
      txt: [
        'O muro dos fundos é baixo, e Filomena é leve como palha. Ela passa por cima rindo, sem barulho, nos braços de {lider}, e na estrada da Abadia pede para andar sozinha o último pedaço. — Eu quero chegar de pé.',
        'De manhã, na Gafaria, Macário dá pela falta e solta os cães atrás de ninguém. Os leprosos dos foles cantam o dia inteiro uma canção de despedida, e os pregos daquele dia, dizem os malhadeiros, saíram tortos.'
      ],
      fx: [{ rep: 'igreja', v: 1 }, { rep: 'povo', v: 1 }, { xp: 75 }, { flag: 'l_gafaria_filomena_livre' }, { flag: 'l_gafaria_fugida' }],
      op: [
        { t: 'Esperar na estrada até ela chegar ao portão da Abadia', fim: true },
        { t: 'Voltar logo, antes que os cães encontrem o rastro', fim: true }
      ]
    },
    pegos: {
      txt: [
        'O sino de aviso toca no meio da noite. Os cães de Macário chegam antes de Filomena alcançar o muro, e o guarda a arrasta de volta pelo braço que ainda tem. Depois empurra {voces} para a estrada com o cajado, gritando "lepra! lepra!" para a vizinhança, e o grito basta: em Brumafunda, ninguém chega perto de quem foi tocado por leproso.',
        'Por cima do muro, Filomena não chora. Canta.'
      ],
      fx: [{ flag: 'l_gafaria_pegos' }],
      op: [
        { t: 'Prometer, por cima do muro, que voltam', fx: [{ flag: 'l_gafaria_promessa' }], fim: true },
        { t: 'Ir embora com o canto nas costas', fim: true }
      ]
    },
    recusa: {
      txt: [
        'Filomena encolhe os ombros como quem já ouviu isso muitas vezes. — Então escutem pelo menos. De graça. — E canta, encostada no muro, a canção que os leprosos cantam nos foles: uma canção sem palavras, de subir e descer, como o fole, como o peito, como alguém que respira há quarenta anos sem querer.',
        'Macário escuta também, de cajado na mão. Ninguém diz nada até ela terminar.'
      ],
      op: [
        { t: '[Clérigo] Dar a ela, por cima do muro, a bênção dos que vão morrer', se: { classe: 'clerigo' }, fx: [{ rep: 'igreja', v: 1 }, { xp: 25 }], fim: true },
        { t: 'Deixar uma moeda na pedra do muro (1 po)', se: { ouro: 1 }, mostrar: 'Falta 1 po', fx: [{ ouro: -1 }], fim: true },
        { t: 'Agradecer a canção e partir', fim: true },
        { t: 'Ir embora antes que a canção termine', fim: true }
      ]
    }
  }
});
C.chegada('m2_gafaria', { cena: 'l_gafaria', uma: 1 });

/* ======================================================================
   FORJA FUNDA (Malhadal)
   ====================================================================== */
C.pnj('l_forja_eulalia', { n: 'Eulália Enxó', desc: 'Pregueira pequena do Malhadal que lidera os que batem dente de leite. Irmã do capataz da Forja Funda, e não fala com ele.' });

C.cena('l_forja_funda', {
  t: 'Quarenta Foles',
  nos: {
    ini: {
      txt: [
        'A Forja Funda é um galpão de pedra preta do tamanho de uma igreja, em cima da Costa das Escórias, onde o mar devolve em pedrinhas lisas a escória de cem anos. Quarenta foles sopram lá dentro, puxados pelos leprosos da Gafaria, que cantam para marcar o ritmo. Os malhadeiros batem pregos em fila, surdos, de olhos baixos. Quando {voces} entra{m}, as mãos continuam, mas as bocas param.',
        'O pregueiro-mor, Duarte Fornalha, vem receber pessoalmente: um homem largo como uma porta, de barba chamuscada nas pontas, que grita tudo o que diz. — FORASTEIRO COM ESPADA! ÓTIMO! — Ele precisa de escolta. Amanhã chega pela Ribeira Ferrugenta a carroça de ferro de Durnhal, e há na região um bando de pequenos que batem dente de leite e andam dizendo que o ferro é de todo mundo.',
        '— Quinze peças para cada um! Por uma carroça! O ferro triplicou, e eles querem levar de graça!'
      ],
      fx: [{ flag: 'l_c_forja_funda' }],
      op: [
        { t: 'Aceitar a escolta da carroça de ferro', ir: 'emboscada' },
        { t: 'Perguntar quanto custa agora a dúzia de pregos para os pobres', ir: 'preco' },
        { t: 'Recusar e ir embora', ir: 'recusa' }
      ]
    },
    preco: {
      txt: [
        'Duarte responde sem vergonha nenhuma. A dúzia que custava um cobre agora custa três. O que custava três, nove. — E quem não pode pagar que prenda os seus com corda, como os de cima! Ferro não é caridade! Caridade é a Abadia, e olhem como ela anda!',
        'Um leproso nos foles erra o ritmo do canto por um instante. Ninguém olha para ele. Todos ouviram.'
      ],
      op: [
        { t: 'Aceitar a escolta mesmo assim', ir: 'emboscada' },
        { t: 'Dizer que não protegem ferro de quem não deixa os pobres pregarem os seus', ir: 'recusa' }
      ]
    },
    emboscada: {
      txt: [
        'A carroça vem devagar pela Ribeira Ferrugenta, de água cor de ferrugem, com dois bois cansados e um carroceiro de Durnhal que não fala a língua da região. No passo do Brejo dos Foles, oito figuras saem da névoa de martelo na mão e pano no rosto.',
        'Não são bandidos. São malhadeiros pequenos, magros, de avental remendado. A que vai na frente, Eulália Enxó, tira o pano. — Só um terço. Um terço do ferro, e ninguém se machuca. Com um terço a gente prega os pobres do Sem-Lápide por um ano inteiro. Com nada, a gente prega com dente de leite, e vocês viram o que está raspando lá.'
      ],
      op: [
        { t: 'Defender a carroça: foram pagos para isso', luta: { inim: [['bandido', 4]], ok: 'defendida', fuga: 'fuga' } },
        { t: 'Deixar que levem um terço e dizer ao pregueiro-mor que foi o preço da estrada', ir: 'terco' },
        { t: 'Entregar a carroça inteira a eles', ir: 'toda' }
      ]
    },
    defendida: {
      txt: [
        'Malhadeiro pequeno sabe bater prego, não sabe lutar. Quando acaba, há três deles no chão do passo, de cabeça aberta, e o resto foge pelo brejo. Eulália não foge: está sentada na lama segurando a mão de um rapaz que não vai levantar, a não ser do jeito errado. — Prega ele — ela pede. — Com o ferro da carroça. Ao menos isso.',
        'A carroça chega inteira à Forja Funda. Duarte paga as quinze peças sem contar e dá um tapa nas costas de {lider} que dói por dois dias.'
      ],
      fx: [{ ouro: 15 }, { trevas: 1, em: 'lider' }, { rep: 'povo', v: -1 }, { flag: 'l_forja_defendida' }, { xp: 50 }],
      op: [
        { t: 'Pregar o rapaz com ferro da carroça, como Eulália pediu', fx: [{ trevas: -1, em: 'lider' }], fim: true },
        { t: 'Deixar o corpo para os de Eulália', fim: true }
      ]
    },
    terco: {
      txt: [
        'Os pequenos descarregam um terço das barras em silêncio, em fila, como trabalham na forja, e somem na névoa com elas nas costas. Eulália, por último, encosta o martelo no peito em sinal de trato.',
        'Duarte Fornalha urra quando vê a carroça leve, mas paga cinco peças em vez de quinze. — Estrada é estrada — diz, e não pergunta mais, porque também é surdo para o que não quer saber.'
      ],
      fx: [{ ouro: 5 }, { rep: 'povo', v: 1 }, { flag: 'l_forja_terco' }, { xp: 50 }],
      op: [
        { t: 'Aceitar as cinco peças sem discutir', fim: true },
        { t: 'Dizer a ele que o terço foi bem gasto', fim: true }
      ]
    },
    toda: {
      txt: [
        'Eulália olha para {voces} como quem não entende, e depois entende. Os pequenos levam a carroça inteira, com os bois e o carroceiro de Durnhal, que vai junto sem protestar porque ninguém lhe explica nada.',
        'No Malhadal, naquele inverno, os pobres do Sem-Lápide são pregados com ferro bom. Na Forja Funda, o nome de {voces} é gritado de um jeito que não é elogio, e os foles param de cantar quando ele é dito.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { flag: 'l_forja_ferro_dado' }, { xp: 50 }],
      op: [
        { t: 'Ir embora do Malhadal por uns tempos', fim: true },
        { t: 'Ficar para ver o primeiro enterro com prego de ferro', fim: true }
      ]
    },
    fuga: {
      txt: [
        'Os pequenos são muitos e sabem onde pisar no brejo. A carroça fica com eles. Duarte não paga nada e manda dizer que forasteiro que corre de malhadeiro não serve nem para puxar fole.'
      ],
      op: [
        { t: 'Engolir o insulto', fim: true },
        { t: 'Rir: eles levaram o ferro para quem precisava', fx: [{ rep: 'povo', v: 1 }], fim: true }
      ]
    },
    recusa: {
      txt: [
        'Duarte dá de ombros, um movimento que faz tremer a barriga e os foles. — Então saiam, que forja não é feira! — Os malhadeiros voltam a bater, e os leprosos voltam a cantar, mais alto, como quem fecha uma porta.'
      ],
      op: [
        { t: 'Sair do galpão', fim: true },
        { t: 'Olhar os leprosos dos foles antes de ir', fim: true }
      ]
    }
  }
});
C.chegada('m2_forja_funda', { cena: 'l_forja_funda', uma: 1 });

/* ======================================================================
   TRÊS ARPÕES (Juncal Fundo)
   ====================================================================== */
C.pnj('l_arpoes_caca', { n: 'Cacá Arpoeiro', desc: 'Arpoadora halfling de Três Arpões. Quer afundar as balanças do mestre do cais numa noite de névoa.' });
C.pnj('l_arpoes_custodio', { n: 'Custódio Baleeiro', desc: 'Mestre do cais do Porto dos Ossos e dono das balanças onde se pesa osso de morto. Baixou o preço pela metade.' });

C.cena('l_tres_arpoes', {
  t: 'O Enterro Sem Riso',
  nos: {
    ini: {
      txt: [
        'Três Arpões são vinte palafitas na ponta do Charco, onde o mar entra no brejo e os mortos chegam salgados. Os juncais, pequenos e descalços, de colar de dentes de peixe, estão todos reunidos numa jangada larga no meio do canal, em volta de um corpo pequeno enrolado em rede: Mumu Caniço, arpoador. Afogou-se semana passada, depois que o mestre do cais lhe tomou o barco por vender osso fora da balança.',
        'É costume dos juncais contar ao morto a piada preferida dele, e o enterro só começa quando alguém ri de verdade. Já contaram a piada onze vezes. Ninguém riu. Os juncais estão com raiva demais para rir, e um halfling que para de rir, dizem no Charco, já está de luto.',
        'Uma arpoadora de braços cheios de cicatriz de anzol, Cacá Arpoeiro, olha {voces} subir na jangada. — Gente grande. Ótimo. Precisamos de duas coisas: alguém que faça este enterro rir, e braço grande para carregar balança.'
      ],
      fx: [{ flag: 'l_c_tres_arpoes' }],
      op: [
        { t: 'Tentar contar uma piada digna de enterro', ir: 'piada' },
        { t: '[Artista] Contar a piada do morto que pediu troco, do jeito certo', se: { antecedente: 'artista' }, fx: [{ flag: 'l_arpoes_artista' }], ir: 'piada' },
        { t: 'Perguntar para que querem carregar balança', ir: 'plano' }
      ]
    },
    piada: {
      txt: [
        'A piada sai torta, como sai toda piada de gente grande no Charco, e cai na água do canal sem fazer onda. Silêncio. Então Cacá olha a cara de {lider} depois da piada, aquela cara de quem esperava um riso, e começa a rir. Ri tanto que precisa se segurar no ombro do vizinho. O vizinho ri dela. Em pouco tempo a jangada inteira chora de rir, e o enterro começa.',
        'Mumu Caniço desce para o canal com o arpão dele, que tem o nome do avô. Alguém grita o nome do avô em voz alta. Os juncais cantam.'
      ],
      extra: [{ se: { flag: 'l_arpoes_artista' }, txt: 'Depois, Cacá admite que a piada até era boa. Mas a cara foi melhor.' }],
      fx: [{ rep: 'povo', v: 1 }, { xp: 25 }],
      op: [
        { t: 'Perguntar agora pelas balanças', ir: 'plano' },
        { t: 'Beber um gole de aguardente de taboa pelo morto e ir embora', fim: true }
      ]
    },
    plano: {
      txt: [
        'Cacá explica com as mãos, como quem desenha numa mesa. As três balanças do Porto dos Ossos ficam na ponta do cais grande, de ferro e madeira, presas em estacas. Com elas no fundo, o mestre do cais, Custódio Baleeiro, não pesa osso por uma estação, e vai ter de comprar no olho, como antigamente, a preço de gente.',
        '— Hoje à noite tem névoa grossa. Os guardas do cais dormem bêbados. A gente solta as estacas, vocês empurram. Pronto. — Embaixo do assoalho de cada palafita, há semanas, ossos guardados esperam esse dia. Dá para ouvir as tábuas rangendo.'
      ],
      op: [
        { t: 'Ajudar a afundar as balanças esta noite', luta: { inim: [['bandido', 3]], ok: 'afundadas' } },
        { t: 'Propor falar antes com o mestre do cais', teste: { per: 'persuasao', cd: 13 }, ok: 'acordo', falha: 'recusa' },
        { t: 'Avisar Custódio Baleeiro em troca de recompensa', ir: 'traicao' },
        { t: 'Não se meter nas brigas do Charco', fim: true }
      ]
    },
    afundadas: {
      txt: [
        'Os guardas do cais não estavam tão bêbados, mas também não estavam tão sóbrios. Quando o último cai na água, os juncais soltam as estacas em silêncio, e as três balanças tombam para o canal uma depois da outra, com um barulho de sino rachado que se ouve até em Vau.',
        'Na manhã seguinte, Custódio Baleeiro olha da ponta do cais para a água preta e não diz nada por muito tempo. Depois compra osso a olho, a preço de gente, porque os alquimistas não esperam. Em Três Arpões, os assoalhos param de ranger.'
      ],
      fx: [{ rep: 'povo', v: 2 }, { xp: 75 }, { flag: 'l_arpoes_balancas' }],
      op: [
        { t: 'Rir junto com os juncais, de verdade', fim: true },
        { t: 'Ir embora antes que o mestre do cais saiba quem empurrou', fim: true }
      ]
    },
    acordo: {
      txt: [
        'Custódio Baleeiro recebe {voces} no escritório do cais, cercado de balanças pequenas e de vidros de dentes. Escuta, faz contas e entende uma coisa que os mestres de cais entendem cedo: balança afundada custa mais caro que preço justo. — Três quartos do preço antigo, por um inverno inteiro. E o barco do Mumu volta para a família.',
        'Cacá aceita com cara de quem queria afundar alguma coisa mesmo assim. Os juncais vendem os ossos guardados no mesmo dia.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 75 }, { flag: 'l_arpoes_acordo' }],
      op: [
        { t: 'Apertar a mão de Custódio, que é fria e úmida', fim: true },
        { t: 'Dizer a Cacá que balança no fundo não paga barco', fim: true }
      ]
    },
    recusa: {
      txt: [
        'Custódio ri, um riso molhado. — Os pequenos sempre ameaçam afundar alguma coisa. Nunca afundam nada além deles mesmos. — E manda dois guardas acompanharem {voces} até a ponta do cais, onde a água é funda e a névoa, grossa.'
      ],
      op: [
        { t: 'Voltar a Três Arpões e ajudar a afundar as balanças', luta: { inim: [['bandido', 3]], ok: 'afundadas' } },
        { t: 'Desistir e deixar o Charco com os seus problemas', fim: true }
      ]
    },
    traicao: {
      txt: [
        'Custódio paga bem pela notícia. Naquela noite, quando os juncais chegam ao cais na névoa, os guardas estão acordados e esperando com redes. Cacá e quatro outros passam o dia seguinte amarrados na ponta do cais, até a maré baixar, como manda a lei do Juncal Fundo.',
        'Ninguém em Três Arpões ri por muito tempo. Quando alguém finalmente ri, é de {voces}, e não é um riso bom.'
      ],
      fx: [{ ouro: 15 }, { trevas: 1, em: 'lider' }, { rep: 'povo', v: -2 }, { flag: 'l_arpoes_traidos' }],
      op: [
        { t: 'Contar as moedas longe do Charco', fim: true },
        { t: 'Passar pela ponta do cais e não olhar para os amarrados', fim: true }
      ]
    }
  }
});
C.chegada('m2_tres_arpoes', { cena: 'l_tres_arpoes', uma: 1 });

/* ======================================================================
   Rumores desta parte
   ====================================================================== */
C.rumor({ reg: 'brumafunda', txt: 'Em Pregaria o martelo não para nunca, nem de noite. Quando para, é porque o vigia dormiu ou porque um morto saiu andando. Dizem que, desde que o ferro de Durnhal triplicou, os pequenos andam batendo dente de leite escondidos.' });
C.rumor({ reg: 'brumafunda', txt: 'Na Feira das Mortalhas tem um corretor magro que compra o corpo de qualquer um, adiantado, e amarra uma fita parda no tornozelo. Os prometidos dele não duram uma lua. Pelo menos os fortes.' });
C.rumor({ reg: ['brumafunda', 'vale_putrido'], txt: 'Na Turfeira do Santo guardam um morto do brejo que nunca levantou. Os turfeiros rezam para morrer como ele: inteiros e quietos. Um mercador de Sahrim anda querendo comprá-lo.', se: { semFlag: 'l_c_turfeira' } });
C.rumor({ reg: 'brumafunda', txt: 'Os leprosos da Gafaria da Névoa puxam os foles das forjas do Malhadal, cantando, e os malhadeiros juram que prego batido com aquele canto segura morto o dobro. Lá dentro há gente apodrecendo há quarenta anos, sem morrer.', descobre: 'm2_gafaria' });
C.rumor({ reg: ['brumafunda', 'durnhal'], txt: 'Na Costa das Escórias fica a Forja Funda, do pregueiro-mor Duarte Fornalha: quarenta foles e o único contrato de ferro com Durnhal. Ele paga bem quem escolta a carroça de ferro, porque os pequenos andam dizendo que ferro é de todo mundo.', descobre: 'm2_forja_funda' });
C.rumor({ reg: 'brumafunda', txt: 'Os pequenos de Três Arpões, na ponta do Charco, estão guardando osso debaixo do assoalho em vez de vender ao mestre do cais. Dizem que um deles se afogou depois de perder o barco, e que o enterro ainda não começou porque ninguém consegue rir.', descobre: 'm2_tres_arpoes' });
C.rumor({ reg: 'brumafunda', txt: 'Contam no Porto dos Ossos que as balanças do cais grande amanheceram no fundo do canal, e que o mestre do cais agora compra osso a olho, a preço de gente. Os pequenos do Charco estão rindo de novo.', se: { flag: 'l_arpoes_balancas' } });
C.rumor({ reg: 'brumafunda', txt: 'Dizem que o pregueiro-mor do Malhadal passou um dia inteiro com a mão pregada à mesa da própria forja, e que Pregaria agora bate dente de leite às claras, e dá.', se: { flag: 'l_pregaria_duarte_pregado' } });
C.rumor({ reg: 'brumafunda', txt: 'No Turfal contam que o corretor da Feira das Mortalhas virou prometido de vinte e três famílias, e que passa os dias carregando turfa para elas, de fita parda nos dois tornozelos.', se: { flag: 'l_mortalhas_tabelia' } });
