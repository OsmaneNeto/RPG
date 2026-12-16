/* Crônicas de Vaelmor — missões secundárias do norte, parte 2: Aelvarin. Prefixo n_. */
'use strict';
C.arquivo('secundarias_norte');

/* ---------- PNJs ---------- */
C.pnj('n_bertila', { n: 'Bertila Arrudo', desc: 'Tem trinta e um anos e parece ter oitenta. Já pagou quase todos os anos que tinha.' });
C.pnj('n_joran', { n: 'Joran Arrudo', desc: 'Filho de Bertila, vinte e quatro anos, cabelo grisalho, mãos de lenhador.' });
C.pnj('n_tobias', { n: 'Tobias Arrudo', desc: 'Nove anos, cabelo branco como algodão. Talha passarinhos de madeira para não pensar.' });
C.pnj('n_varo', { n: 'Varo Quintal', desc: 'Caçador de fugitivos do Dízimo. Já fugiu um dia. Cada cabeça que entrega compra mais um ano de cabelo castanho para a filha.' });
C.pnj('n_pirro', { n: 'Pirro', desc: 'Menino de doze anos da Clareira do Dízimo, cabelo branco, órfão. Esconde-se dentro da árvore da praça.' });
C.pnj('n_aldo', { n: 'Aldo Vime', desc: 'Mordomo da Colheita da Clareira. Quarenta anos com cara de quarenta, o que ali é quase um crime.' });
C.pnj('n_thaemir', { n: 'Thaemir', desc: 'Sacerdote élfico da Seiva. Faz a colheita de anos com mãos delicadas e sem pressa.' });
C.pnj('n_nell', { n: 'Nell Raiz', desc: 'Líder de uma célula das Raízes Partidas, rebeldes humanos de Coração-de-Seiva. Trinta anos, rosto de sessenta.' });
C.pnj('n_bram', { n: 'Bram Raiz', desc: 'Irmão mais novo de Nell. Ama a irmã mais do que ama a causa.' });
C.pnj('n_calvino', { n: 'Mestre-Mordomo Calvino Teixo', desc: 'O humano mais poderoso de Coração-de-Seiva. Escolhe quem paga o Dízimo em nome dos elfos e nunca pagou um dia.' });
C.pnj('n_sabel', { n: 'Sabel Grota', desc: 'Chefe dos caçadores do Dízimo na Clareira. Bebe para dormir e não dorme.' });

/* ---------- Monstros, itens e dons ---------- */
C.monstro('n_cacador_dizimo', { n: 'Caçador do Dízimo', tipo: 'humanoide', nd: '1/2', ca: 13, pv: 22, m: [1, 2, 1, 0, 1, 0],
  ac: [{ n: 'Machadinha', a: 3, d: '1d6+1', t: 'cort' }, { n: 'Arco Curto', a: 4, d: '1d6+2', t: 'perf', dist: 1 }, { n: 'Rede', sv: 'des', cd: 11, alvos: 1, c: ['contido', 1, 'for', 11], rec: 5 }],
  ouro: '2d6', desc: 'Humanos pagos por cabeça para trazer de volta quem foge do Dízimo.' });
C.monstro('n_varo', { n: 'Varo Quintal', tipo: 'humanoide', nd: '3', ca: 15, pv: 60, m: [2, 3, 2, 1, 2, 0], chefe: 1, multi: ['Espada Curta', 'Espada Curta'],
  ac: [{ n: 'Espada Curta', a: 5, d: '1d6+3', t: 'perf' }, { n: 'Arco Longo', a: 5, d: '1d8+3', t: 'perf', dist: 1 }, { n: 'Rede Pesada', sv: 'des', cd: 13, alvos: 1, c: ['contido', 2, 'for', 13], rec: 4 }],
  ouro: '4d10' });
C.monstro('n_enforcada', { n: 'A Enforcada em Flor', tipo: 'planta', nd: '6', ca: 15, pv: 115, m: [4, 1, 3, 0, 2, 2], chefe: 1, vul: ['fogo'], res: ['cont', 'perf'], cimu: ['amedrontado', 'caido'],
  multi: ['Galho', 'Galho'],
  ac: [{ n: 'Galho', a: 7, d: '2d8+4', t: 'cont' }, { n: 'Laço de Raiz', sv: 'for', cd: 15, d: '2d6', t: 'cont', alvos: 2, c: ['contido', 2, 'for', 15], rec: 5 },
    { n: 'Canção de Ninar', sv: 'sab', cd: 14, alvos: 3, c: ['adormecido', 1], rec: 6, magia: 1 }],
  fases: [{ em: 0.5, txt: 'As flores da Enforcada abrem todas de uma vez. O perfume é de leite azedo e terra de cova.', inv: [['driade', 1]] }],
  ouro: '3d10', desc: 'Uma mulher enforcada por fugir do Dízimo, que a árvore engoliu e a seiva não deixou morrer.' });

C.item('n_passaro_tobias', { n: 'Passarinho de Madeira', k: 'chave', $: 0, desc: 'Talhado por Tobias Arrudo, nove anos, cabelo branco. Tem uma asa maior que a outra.' });
C.item('n_calice_seiva', { n: 'Cálice de Seiva', k: 'consumivel', cura: '4d4+4', $: 400, desc: 'Anos humanos destilados, roubados do Banquete da Seiva. Beber cura feridas. Também é beber alguém.' });
C.item('n_broche_raiz', { n: 'Broche da Raiz Partida', k: 'acessorio', vantPer: ['enganacao', 'intuicao'], magico: 1, $: 600, desc: 'Uma raiz rachada em prata de servo. Vantagem em Enganação e Intuição.' });
C.item('n_laco_florido', { n: 'Laço Florido', k: 'acessorio', res: ['ven'], vantPer: ['sobrevivencia'], magico: 1, $: 650, desc: 'A corda da Enforcada, coberta de flores que não murcham. Resistência a veneno e vantagem em Sobrevivência.' });
C.efeito('n_anos_dados', { n: 'Anos Dados', d: 'Você deu dez anos da sua vida para tirar um nome da lista. Vantagem em Intuição.', vantPer: ['intuicao'] });

/* ---------- Missões ---------- */
C.missao('n_escolta', {
  n: 'Os Que Fogem do Dízimo', tipo: 'secundaria', reg: 'aelvarin', nv: 4, grupo: 'qualquer',
  desc: 'Uma família da Clareira do Dízimo quer fugir antes da colheita. Os caçadores de fugitivos já sabem.',
  etapas: ['Encontrar a família Arrudo n’O Ano Perdido, na Clareira do Dízimo.', 'Atravessar o Bosque dos Enforcados com a família.', 'Lidar com os caçadores de Varo Quintal.', 'Deixar a família na Estalagem do Meio-Caminho.']
});
C.missao('n_cascas', {
  n: 'A Árvore que Sussurra', tipo: 'secundaria', reg: 'aelvarin', nv: 3, grupo: 'qualquer',
  desc: 'Na Clareira do Dízimo, os restos pendurados na árvore da praça sussurram à noite os nomes dos próximos colhidos. Nunca erram.',
  etapas: ['Passar a noite na praça da Clareira do Dízimo e ouvir a árvore.', 'Descobrir de onde vêm os nomes sussurrados.', 'Decidir o que fazer na manhã da colheita.']
});
C.missao('n_raizes', {
  n: 'Raízes Partidas', tipo: 'secundaria', reg: 'aelvarin', nv: 6, grupo: 'qualquer',
  desc: 'No bairro dos servos de Coração-de-Seiva, os Mordomos do Dízimo e os rebeldes das Raízes Partidas disputam a mesma gente.',
  etapas: ['Encontrar quem procura estrangeiros no bairro dos servos de Coração-de-Seiva.', 'Descobrir quem entrega os rebeldes das Raízes Partidas aos Mordomos.', 'Escolher um lado na noite do Banquete da Seiva.', 'Ver quem paga pela escolha.']
});
C.missao('n_florido', {
  n: 'A Enforcada em Flor', tipo: 'secundaria', reg: 'aelvarin', nv: 7, grupo: 'qualquer',
  desc: 'No Bosque dos Enforcados, uma árvore com uma mulher dentro desceu dos galhos e caça os caçadores do Dízimo.',
  etapas: ['Ouvir Sabel Grota, chefe dos caçadores, na Clareira do Dízimo.', 'Seguir o rastro da Enforcada pelo Bosque dos Enforcados.', 'Encontrar a árvore de onde ela desceu.', 'Acabar com a caçada, de um jeito ou de outro.']
});

/* ---------- Ganchos ---------- */
C.acao('clareira_dizimo', { t: 'Sentar perto da velha que observa da mesa do canto', cena: 'n_escolta_noite', missao: 'n_escolta', ico: 'fala',
  se: { ou: [{ missao: 'n_escolta', estado: 'nova' }, { missao: 'n_escolta', etapa: 0 }] } });
C.acao('bosque_enforcados', { t: 'Atravessar o bosque com a família Arrudo', cena: 'n_escolta_bosque', missao: 'n_escolta', ico: 'porta',
  se: [{ missao: 'n_escolta', estado: 'ativa' }, { missao: 'n_escolta', etapa: 1 }] });
C.acao('bosque_enforcados', { t: 'Enfrentar os caçadores na borda do bosque', cena: 'n_escolta_varo', missao: 'n_escolta', ico: 'luta',
  se: [{ missao: 'n_escolta', estado: 'ativa' }, { missao: 'n_escolta', etapa: 2 }] });
C.acao('estalagem_meio', { t: 'Pedir abrigo para a família Arrudo', cena: 'n_escolta_meio', missao: 'n_escolta', ico: 'porta',
  se: [{ missao: 'n_escolta', estado: 'ativa' }, { missao: 'n_escolta', etapa: 3 }] });

C.acao('clareira_dizimo', { t: 'Esperar a meia-noite na praça da árvore', cena: 'n_cascas_praca', missao: 'n_cascas', ico: 'olho',
  se: { ou: [{ missao: 'n_cascas', estado: 'nova' }, { missao: 'n_cascas', etapa: 0 }] } });
C.acao('clareira_dizimo', { t: 'Investigar a lista da colheita', cena: 'n_cascas_lista', missao: 'n_cascas', ico: 'olho',
  se: [{ missao: 'n_cascas', estado: 'ativa' }, { missao: 'n_cascas', etapa: 1 }] });
C.acao('clareira_dizimo', { t: 'Estar na praça na manhã da colheita', cena: 'n_cascas_colheita', missao: 'n_cascas', ico: 'caveira',
  se: [{ missao: 'n_cascas', estado: 'ativa' }, { missao: 'n_cascas', etapa: 2 }] });

C.acao('coracao_seiva', { t: 'Descer ao bairro dos servos, nas raízes da cidade', cena: 'n_raizes_bairro', missao: 'n_raizes', ico: 'fala',
  se: { ou: [{ missao: 'n_raizes', estado: 'nova' }, { missao: 'n_raizes', etapa: 0 }] } });
C.acao('coracao_seiva', { t: 'Atender ao chamado do Mestre-Mordomo', cena: 'n_raizes_mordomo', missao: 'n_raizes', ico: 'coroa',
  se: [{ missao: 'n_raizes', estado: 'ativa' }, { missao: 'n_raizes', etapa: 1 }] });
C.acao('coracao_seiva', { t: 'Ir ao Banquete da Seiva', cena: 'n_raizes_banquete', missao: 'n_raizes', ico: 'mao',
  se: [{ missao: 'n_raizes', estado: 'ativa' }, { missao: 'n_raizes', etapa: 2 }] });
C.acao('coracao_seiva', { t: 'Ver o que o Banquete deixou', cena: 'n_raizes_depois', missao: 'n_raizes', ico: 'caveira',
  se: [{ missao: 'n_raizes', estado: 'ativa' }, { missao: 'n_raizes', etapa: 3 }] });

C.acao('clareira_dizimo', { t: 'Ver a carroça de caçadores mortos', cena: 'n_florido_contrato', missao: 'n_florido', ico: 'caveira',
  se: [{ ou: [{ missao: 'n_florido', estado: 'nova' }, { missao: 'n_florido', etapa: 0 }] }, { nivel: 5 }] });
C.acao('bosque_enforcados', { t: 'Seguir o rastro de pétalas da Enforcada', cena: 'n_florido_rastro', missao: 'n_florido', ico: 'olho',
  se: [{ missao: 'n_florido', estado: 'ativa' }, { missao: 'n_florido', etapa: 1 }] });
C.acao('bosque_enforcados', { t: 'Procurar a árvore vazia', cena: 'n_florido_arvore', missao: 'n_florido', ico: 'olho',
  se: [{ missao: 'n_florido', estado: 'ativa' }, { missao: 'n_florido', etapa: 2 }] });
C.acao('bosque_enforcados', { t: 'Encontrar a Enforcada', cena: 'n_florido_fim', missao: 'n_florido', ico: 'luta',
  se: [{ missao: 'n_florido', estado: 'ativa' }, { missao: 'n_florido', etapa: 3 }] });

C.rumor({ reg: 'aelvarin', txt: 'Na Clareira do Dízimo, uma família quer fugir antes da colheita. Os caçadores de Varo Quintal já estão remendando as redes.', missao: 'n_escolta', se: { missao: 'n_escolta', estado: 'nova' } });
C.rumor({ reg: 'aelvarin', txt: 'A árvore da praça da Clareira sussurra à noite o nome dos próximos colhidos. Nunca errou. O Mordomo diz que é a vontade da floresta.', missao: 'n_cascas', se: { missao: 'n_cascas', estado: 'nova' } });
C.rumor({ reg: 'aelvarin', txt: 'No bairro dos servos de Coração-de-Seiva, alguém procura estrangeiros que não devam nada aos Mordomos. Quem procura assim costuma acabar pendurado no Bosque.', missao: 'n_raizes', se: { missao: 'n_raizes', estado: 'nova' } });
C.rumor({ reg: ['aelvarin', 'planicie_rubra'], txt: 'Uma enforcada desceu da árvore no Bosque dos Enforcados. Já matou sete caçadores do Dízimo. Os fugitivos chamam ela de Mãe dos Galhos e deixam flores na trilha.', missao: 'n_florido', se: { missao: 'n_florido', estado: 'nova' } });
C.rumor({ reg: 'aelvarin', txt: 'Queimaram o canal do Banquete da Seiva. No dia seguinte, os elfos penduraram vinte servos no Bosque e dobraram a cota da Clareira. Ninguém sabe se valeu a pena. Os vinte não podem dizer.', se: { flag: 'n_raizes_queimou' } });
C.rumor({ reg: 'aelvarin', txt: 'Desde que a Imperatriz Verdejante caiu, as feridas demoram a fechar em Aelvarin, e as árvores perdem as folhas. Mas os sacerdotes ainda colhem anos nas aldeias. Agora vendem a seiva para quem pagar.', se: { imp: 'vida', v: 'morto' } });

/* =====================================================================
   OS QUE FOGEM DO DÍZIMO (n_escolta) — escolta, Clareira → Estalagem do Meio-Caminho
   ===================================================================== */
C.cena('n_escolta_noite', {
  t: 'O Ano Perdido',
  nos: {
    ini: {
      txt: [
        'N’O Ano Perdido, a estalagem da Clareira do Dízimo, ninguém tem a idade que aparenta. Uma mulher de cabelo ralo e branco, curvada como um galho seco, senta ao lado de {voces} sem pedir licença. As mãos dela tremem. A voz, não.',
        '— Bertila Arrudo. Trinta e um anos. — Ela espera que a conta seja feita, olhando para o rosto dela. — Meu filho Joran tem vinte e quatro e já está grisalho. Meu neto Tobias tem nove. Daqui a três dias, os sacerdotes vão tirar dez anos dele, porque anos de criança rendem mais seiva. Ele não vai chegar aos vinte.',
        '— Queremos fugir para a Estalagem do Meio-Caminho, onde a lei é que ninguém mata ninguém. De lá, para o sul. Mas os caçadores de Varo Quintal pegam todo mundo que tenta. Pagam por cabeça.'
      ],
      extra: [
        { se: { imp: 'vida', v: 'morto' }, txt: '— A Imperatriz morreu, dizem — acrescenta Bertila. — O Dízimo devia ter morrido com ela. Os sacerdotes continuam colhendo, agora por conta própria. A seiva nunca valeu tanto.' },
        { se: { flag: 'n_raizes_aliadas' }, txt: 'Na mesa ao lado, uma mulher com uma raiz rachada bordada na manga levanta o copo para {voces}. — A Nell mandou dizer que há uma trilha pelas raízes que os caçadores não conhecem.' },
        { se: { flag: 'n_raizes_traidas' }, txt: 'O estalajadeiro passa e fala baixo, sem parar de limpar a mesa: — Depois que entregaram os rebeldes da capital, os caçadores conhecem todas as trilhas dos fugitivos. Todas.' }
      ],
      op: [
        { t: 'Perguntar sobre Varo Quintal', ir: 'varo' },
        { t: 'Aceitar levar a família', ir: 'aceito' },
        { t: 'Dizer que não podem', fim: true }
      ]
    },
    varo: {
      txt: '— Varo já fugiu um dia, como nós — diz Bertila. — Pegaram ele no Bosque. Em vez de pendurar, ofereceram um trabalho. Ele é bom porque sabe como fugitivo pensa. Dizem que tem uma filha de cabelo castanho. Castanho, imaginem. Aqui.',
      op: [
        { t: 'Aceitar levar a família', ir: 'aceito' },
        { t: 'Dizer que não podem', fim: true }
      ]
    },
    aceito: {
      txt: [
        'Bertila tira do dedo uma aliança fina, gasta até virar quase um fio. Põe na mesa e não diz nada. Joran aparece na porta dos fundos com uma trouxa e um machado de lenha. Atrás dele, um menino de cabelo branco como algodão segura um passarinho de madeira.',
        'Saem depois da meia-noite. Na borda da aldeia, perto da árvore da praça, um sacerdote da Seiva vigia a estrada com uma dríade a seu lado, imóvel como uma estátua de casca.'
      ],
      fx: [{ missao: 'n_escolta', etapa: 0 }, { missao: 'n_escolta', etapa: 1 }],
      op: [
        { t: 'Passar pelos vigias em silêncio', teste: { per: 'furtividade', cd: 13, quem: 'grupo' }, ok: 'fora', falha: 'vigias' },
        { t: '[Raízes Partidas] Seguir a trilha das raízes indicada pela rebelde', se: { flag: 'n_raizes_aliadas' }, ir: 'fora' },
        { t: 'Esperar a troca da vigia e passar depois', teste: { per: 'percepcao', cd: 13 }, ok: 'fora', falha: 'vigias' }
      ]
    },
    vigias: {
      txt: 'Tobias pisa num galho seco. A dríade vira a cabeça inteira, sem mexer o corpo. O sacerdote levanta a mão, e a luz da Seiva acende nos dedos dele.',
      op: [{ t: 'Lutar antes que deem o alarme', luta: { inim: [['sacerdote_seiva', 1], ['driade', 1]], ok: 'fora', fuga: 'fora_alarme' } }, { t: 'Correr com a família para o mato, sem lutar', ir: 'fora_alarme' }]
    },
    fora_alarme: {
      txt: 'Todos correm. O sino da colheita toca atrás de {voces}, chamando os caçadores. Varo vai saber antes do amanhecer.',
      fx: [{ flag: 'n_escolta_atraso' }],
      op: [
        { t: 'Correr mais', ir: 'fora' },
        { t: 'Carregar o menino nas costas', ir: 'fora' }
      ]
    },
    fora: {
      txt: 'A Clareira fica para trás. O Bosque dos Enforcados está a um dia de caminhada, e as trilhas de fugitivos passam por dentro dele. Pela estrada, ninguém chega vivo à Estalagem: a estrada é dos caçadores.',
      op: [
        { t: 'Seguir para o Bosque dos Enforcados', fim: true },
        { t: 'Deixar a família descansar uma hora antes', fim: true }
      ]
    }
  }
});

C.cena('n_escolta_bosque', {
  t: 'Rostos na Madeira',
  nos: {
    ini: {
      txt: [
        'No Bosque dos Enforcados, as árvores cresceram em volta dos corpos. Há rostos na casca, bocas abertas na madeira, mãos que viraram galho. Algumas árvores ainda respiram, devagar, um som de fole furado. Em Aelvarin nada morre direito, e quem foge do Dízimo é pendurado aqui para que os outros vejam.',
        'No meio da trilha, Bertila para. Na árvore à frente dela, um rosto de homem com uma cicatriz no queixo, os olhos fechados na madeira.',
        '— Abel — diz ela. — Meu marido. Fugiu sozinho, há doze anos, para buscar ajuda no sul. Só um pouco. Eu só quero falar com ele um pouco.'
      ],
      op: [
        { t: 'Deixar Bertila se despedir', fx: [{ flag: 'n_escolta_atraso' }], ir: 'despedida' },
        { t: 'Convencer Bertila de que não há tempo', teste: { per: 'persuasao', cd: 13 }, ok: 'segue', falha: 'despedida', falhaFx: [{ flag: 'n_escolta_atraso' }] }
      ]
    },
    despedida: {
      txt: [
        'Bertila encosta a testa na casca e fala baixinho. Conta do neto, do filho grisalho, da colheita. Os lábios de madeira se mexem. Sai deles uma palavra só, áspera como serragem: — Corre.',
        'Ela beija a árvore e volta para a trilha sem chorar. O sol já está alto. Dianteira perdida não se recupera.'
      ],
      op: [
        { t: 'Ajudar Bertila a voltar para a trilha', ir: 'aranhas' },
        { t: 'Tocar a casca também, em silêncio', ir: 'aranhas' }
      ]
    },
    segue: {
      txt: 'Bertila anda. Chora sem som, com Tobias segurando a mão dela, e não olha para trás nenhuma vez. É a coisa mais corajosa que alguém faz naquele dia.',
      op: [
        { t: 'Andar ao lado de Bertila', ir: 'aranhas' },
        { t: 'Ir na frente, abrindo caminho', ir: 'aranhas' }
      ]
    },
    aranhas: {
      txt: 'Mais adiante, a trilha se perde num emaranhado de teias grossas como corda, presas entre os enforcados. Algumas teias têm coisas embrulhadas. Do tamanho de gente.',
      op: [
        { t: 'Achar um caminho em volta dos ninhos', teste: { per: 'sobrevivencia', cd: 13 }, ok: 'borda', falha: 'ninho' },
        { t: 'Cortar caminho pelas teias', ir: 'ninho' }
      ]
    },
    ninho: {
      txt: 'Uma teia vibra. Depois outra. Elas descem dos galhos devagar, sem pressa nenhuma, porque sabem que a família não corre.',
      op: [{ t: 'Proteger a família', luta: { inim: [['aranha_gigante', 3]], ok: 'borda' } }, { t: 'Queimar as teias com uma tocha e correr', teste: { per: 'sobrevivencia', cd: 14 }, ok: 'borda', falha: 'borda', falhaFx: [{ dano: '2d8', t: 'ven', em: 'ator' }] }]
    },
    borda: {
      txt: [
        'Na borda do bosque, onde as árvores começam a rarear e a terra fica vermelha, um berrante soa. Depois outro, do lado oposto.',
        'Varo Quintal chegou.'
      ],
      fx: [{ missao: 'n_escolta', etapa: 2 }],
      op: [{ t: 'Encarar os caçadores', cena: 'n_escolta_varo' }, { t: 'Esconder a família atrás das raízes antes', cena: 'n_escolta_varo' }]
    }
  }
});

C.cena('n_escolta_varo', {
  t: 'O Preço por Cabeça',
  nos: {
    ini: {
      txt: [
        'São seis caçadores, de arcos curtos e redes de corda trançada com espinho. O chefe tem uns trinta e cinco anos e cara de sessenta. Não saca a espada. Senta numa pedra.',
        '— Ninguém precisa morrer — diz Varo Quintal. — A Seiva paga por cabeça, não por corpo inteiro. A velha já pagou quase tudo, a seiva dela é rala, mas cabeça é cabeça. Me deem a velha e eu digo que os outros morreram nas aranhas. Uma cabeça, e eu vou embora.',
        'Bertila dá um passo à frente antes que alguém diga qualquer coisa. — Eu vou.'
      ],
      extra: [
        { se: { flag: 'n_escolta_atraso' }, txt: 'Os caçadores cercam {voces} por três lados. A dianteira perdida custou caro: não há por onde correr.' },
        { se: { flag: 'n_raizes_traidas' }, txt: 'Entre os caçadores, {voces} reconhece{m} um homem do bairro dos servos de Coração-de-Seiva. Ele também sabe quem {voces} {sao}.' }
      ],
      op: [
        { t: 'Segurar Bertila pelo braço', ir: 'meio' },
        { t: 'Deixar Bertila falar', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'Joran segura a mãe pelo braço. Tobias aperta o passarinho de madeira. Varo espera.',
      op: [
        { t: 'Perguntar a Varo por que ele faz isso', se: { semFlag: 'n_escolta_lise' }, fx: [{ flag: 'n_escolta_lise' }], ir: 'lise' },
        { t: 'Deixar Bertila ir, como ela quer', ir: 'bertila' },
        { t: 'Pagar a Varo para dizer que não achou ninguém (100 po)', se: { ouro: 100 }, fx: [{ ouro: -100 }], ir: 'pago' },
        { t: 'Mentir: os outros já morreram, só sobrou a velha, e ela não vale nada', teste: { per: 'enganacao', cd: 15 }, ok: 'enganado', falha: 'luta_forcada' },
        { t: 'Lutar', luta: { inim: [['n_varo', 1], ['n_cacador_dizimo', 2]], ok: 'varo_caido', titulo: 'Os Caçadores do Dízimo' } }
      ]
    },
    lise: {
      txt: [
        '— Minha filha Lise tem dez anos e cabelo castanho — diz Varo. — Castanho. Na Clareira inteira, ela é a única. Cada cabeça que eu entrego compra mais um ano de cabelo castanho para ela.',
        'Ele olha para Tobias, para o cabelo branco do menino, e depois desvia os olhos. — Qualquer um faria diferente. Até ter uma filha.'
      ],
      op: [
        { t: 'Dizer que entende', ir: 'meio' },
        { t: 'Dizer que isso não muda nada', ir: 'meio' }
      ]
    },
    bertila: {
      txt: [
        'Bertila beija o neto na testa, ajeita a gola do filho e anda até Varo sem olhar para trás. Ele amarra as mãos dela com cuidado, quase com delicadeza. Joran grita até perder a voz.',
        '— Ela vai para a colheita completa em Coração-de-Seiva — diz Varo, já de costas. — Não dói, dizem. Eu nunca perguntei a ninguém que tenha passado.'
      ],
      fx: [{ flag: 'n_escolta_bertila_dada' }, { flag: 'n_escolta_varo_vivo' }, { trevas: 1, em: 'lider' }],
      op: [
        { t: 'Ver Bertila sumir entre as árvores', ir: 'segue_fim' },
        { t: 'Segurar Joran, que não para de gritar', ir: 'segue_fim' }
      ]
    },
    pago: {
      txt: 'Varo conta as moedas uma por uma, devagar. Depois guarda tudo e se levanta. — Isso compra um ano para a Lise. Ninguém precisa saber de mim. — Os caçadores somem no bosque como se nunca tivessem estado ali.',
      fx: [{ flag: 'n_escolta_varo_vivo' }],
      op: [
        { t: 'Guardar a espada', ir: 'segue_fim' },
        { t: 'Seguir antes que ele mude de ideia', ir: 'segue_fim' }
      ]
    },
    enganado: {
      txt: 'Varo olha para Bertila, depois para a trilha, depois para {ator}, muito tempo. Talvez acredite. Talvez só esteja cansado. — Uma velha não paga a viagem de volta — diz, e manda os homens embora.',
      fx: [{ flag: 'n_escolta_varo_vivo' }],
      op: [
        { t: 'Não respirar até eles sumirem', ir: 'segue_fim' },
        { t: 'Agradecer a Bertila com os olhos', ir: 'segue_fim' }
      ]
    },
    luta_forcada: {
      txt: 'Varo ri pela primeira vez. — Eu já fui fugitivo. Conheço todas as mentiras. — Ele se levanta e puxa a rede do ombro.',
      op: [{ t: 'Lutar', luta: { inim: [['n_varo', 1], ['n_cacador_dizimo', 2]], ok: 'varo_caido' } }, { t: 'Pegar Tobias no colo e correr para a borda', teste: { per: 'atletismo', cd: 15, quem: 'grupo' }, ok: 'segue_fim', falha: 'luta_forcada', falhaFx: [{ dano: '1d8', t: 'perf', em: 'ator' }] }]
    },
    varo_caido: {
      txt: [
        'Varo está no chão de terra vermelha, com sangue saindo pela boca a cada respiração. Os caçadores que sobraram correm. Ele olha para o céu entre os galhos.',
        '— A Lise — diz ele. — Quem vai pagar por ela agora?'
      ],
      op: [
        { t: 'Acabar com ele', fx: [{ flag: 'n_escolta_varo_morto' }, { trevas: 1, em: 'escolher' }], ir: 'varo_morto' },
        { t: 'Deixá-lo vivo, sem as redes e sem o arco', fx: [{ flag: 'n_escolta_varo_vivo' }], ir: 'varo_vivo' }
      ]
    },
    varo_morto: {
      txt: 'Ele não pede misericórdia. Morre olhando para cima, com a mão aberta, como quem ainda espera receber alguma coisa. Na Clareira, ninguém vai comprar mais nenhum ano de cabelo castanho.',
      op: [
        { t: 'Fechar os olhos dele', ir: 'segue_fim' },
        { t: 'Quebrar o arco dele no joelho', ir: 'segue_fim' }
      ]
    },
    varo_vivo: {
      txt: 'Varo se arrasta até uma árvore e fica ali, encostado num enforcado, com a mão no ferimento. Vai sobreviver. Vai voltar a caçar. A filha dele vai continuar com cabelo castanho, e alguém vai pagar por isso.',
      op: [
        { t: 'Jogar a rede dele no mato', ir: 'segue_fim' },
        { t: 'Deixar um pano para o ferimento', ir: 'segue_fim' }
      ]
    },
    segue_fim: {
      txt: 'Fora do bosque, por trilhas de caça, longe da estrada, {voces} leva{m} dois dias até a Estalagem do Meio-Caminho. A família dorme pouco e não reclama de nada.',
      fx: [{ missao: 'n_escolta', etapa: 3 }, { dias: 2 }, { viajar: 'estalagem_meio' }],
      op: [
        { t: 'Seguir pelas trilhas de caça', fim: true },
        { t: 'Ir na frente, vigiando a estrada', fim: true }
      ]
    }
  }
});

C.cena('n_escolta_meio', {
  t: 'Dentro Ninguém Mata Ninguém',
  nos: {
    ini: {
      txt: [
        'A Estalagem do Meio-Caminho não pertence a ninguém e atende a todos. Na porta, uma placa de madeira mais velha que os impérios: AQUI DENTRO, NINGUÉM. Do lado de fora, os caçadores podem esperar o quanto quiserem. Lá dentro, uma família de fugitivos come sopa quente pela primeira vez em anos.',
        'Tobias fica olhando o fogo da lareira, que não é um fogo de colheita nem um fogo de vigia. É só um fogo.'
      ],
      extra: [
        { se: { flag: 'n_escolta_bertila_dada' }, txt: 'São só dois à mesa. Tobias pergunta pela avó duas vezes antes de parar de perguntar.' },
        { se: { flag: 'n_cascas_pirro_escolta' }, txt: 'Pirro, o menino da árvore da Clareira, senta ao lado de Tobias. Os dois têm o mesmo cabelo branco e quase não falam. Não precisam.' },
        { se: { imp: 'vida', v: 'morto' }, txt: 'O estalajadeiro conta que, desde que a Imperatriz caiu, as crianças da Planície voltaram a nascer com cabelo de criança. Joran escuta como quem escuta um conto de fadas.' }
      ],
      op: [
        { t: 'Pagar uma semana de quarto para a família (20 po)', se: { ouro: 20 }, fx: [{ ouro: -20 }, { rep: 'povo', v: 1 }], ir: 'fim' },
        { t: 'Despedir-se', ir: 'fim' },
        { t: 'Dividir a última sopa com eles', ir: 'fim' }
      ]
    },
    fim: {
      txt: [
        'Joran aperta a mão de cada um com a mão grande de lenhador. Põe na mesa uma bolsa pequena: tudo que a família economizou em vinte anos.',
        'Tobias entrega a {lider} um passarinho de madeira com uma asa maior que a outra. — É para lembrar da gente — diz. — Ninguém lembra de quem foge.'
      ],
      extra: [{ se: { semFlag: 'n_escolta_bertila_dada' }, txt: 'Bertila, sentada perto do fogo, devolve a aliança que tinha posto na mesa n’O Ano Perdido. — Isso fica comigo — diz, e sorri pela primeira vez. — Ainda tenho uns anos para usar.' }],
      fx: [{ item: 'n_passaro_tobias' }, { ouro: 80 }, { xp: 400 }, { rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }, { missao: 'n_escolta', fim: 'concluida' }],
      op: [
        { t: 'Guardar o passarinho', fim: true },
        { t: 'Prometer lembrar deles', fim: true }
      ]
    }
  }
});

/* =====================================================================
   A ÁRVORE QUE SUSSURRA (n_cascas) — mistério sobrenatural, Clareira do Dízimo
   ===================================================================== */
C.cena('n_cascas_praca', {
  t: 'Os Nomes da Meia-Noite',
  nos: {
    ini: {
      txt: [
        'Na praça da Clareira do Dízimo, uma árvore de casca branca e lisa sustenta o que sobrou de quem pagou tudo: corpos secos, leves como papel, pendurados pelos pulsos. O vento faz girar devagar. De longe, parecem roupas no varal.',
        'Dizem que à meia-noite a árvore sussurra. Diz nomes. Quem ouve o próprio nome é levado na manhã da colheita. Nunca errou, em dois anos.'
      ],
      extra: [{ se: { imp: 'vida', v: 'morto' }, txt: 'A árvore está secando. Desde que a Imperatriz caiu, nada cresce direito em Aelvarin. Alguns restos já se desfizeram no vento e pararam de sussurrar.' }],
      op: [
        { t: 'Perguntar ao estalajadeiro desde quando a árvore fala', ir: 'estalajadeiro' },
        { t: 'Esperar a meia-noite embaixo da árvore', ir: 'meianoite' },
        { t: 'Ir dormir', fim: true }
      ]
    },
    estalajadeiro: {
      txt: '— Começou há dois anos — diz o estalajadeiro, sem tirar os olhos do copo que limpa. — Antes, o Mordomo da Colheita escolhia quem pagava, e todo mundo sabia que era ele. Agora a árvore escolhe. É melhor assim. Ninguém pode ter raiva de uma árvore.',
      op: [{ t: 'Esperar a meia-noite embaixo da árvore', ir: 'meianoite' }, { t: 'Pedir um quarto e ouvir da janela', ir: 'meianoite' }]
    },
    meianoite: {
      txt: [
        'A aldeia apaga as velas. Ninguém sai, mas todo mundo escuta, de dentro das casas, com o ouvido colado na madeira.',
        'À meia-noite, começa. Um chiado seco, como folhas arrastadas. E, no meio dele, nomes, um de cada vez. — Hanna Tecelã. Os dois de Bruno Cal. Ida, filha de Ida. — Numa casa do outro lado da praça, alguém começa a chorar baixinho.'
      ],
      op: [
        { t: 'Escutar com atenção de onde vem a voz', teste: { per: 'percepcao', cd: 12 }, ok: 'voz', falha: 'arrepio' },
        { t: '[Clérigo] Rezar para os restos pendurados', se: { classe: 'clerigo' }, teste: { per: 'religiao', cd: 12 }, ok: 'restos', falha: 'arrepio' },
        { t: '[Acólito] Rezar para os restos pendurados', se: { antecedente: 'acolito' }, teste: { per: 'religiao', cd: 12 }, ok: 'restos', falha: 'arrepio' },
        { t: 'Seguir a voz no escuro, até a árvore', teste: { per: 'furtividade', cd: 12 }, ok: 'voz', falha: 'arrepio' }
      ]
    },
    restos: {
      txt: [
        'A reza abre os ouvidos de {ator} para outra coisa. Os restos na árvore também sussurram, mas não nomes de outros: cada um repete o próprio nome, sem parar, baixinho, como quem tenta não esquecer. Em Aelvarin, a Morte não leva nem os que pagaram tudo.',
        'Só um deles diz um nome que não é o dele. Uma mulher, no galho mais baixo, repete: — Pirro. Pirro. Pirro. — E, logo abaixo dela, entre as raízes, há um buraco no tronco do tamanho de uma criança.'
      ],
      op: [
        { t: 'Afastar o musgo da abertura', ir: 'voz' },
        { t: 'Chamar baixinho pelo nome Pirro', ir: 'voz' }
      ]
    },
    arrepio: {
      txt: [
        'O sussurro parece vir de todos os lados ao mesmo tempo, dos galhos, dos restos, da própria terra. {ator} sente a nuca gelar e, por um instante, tem certeza de que ouviu o próprio nome.',
        'Quando o silêncio volta, não há nada a fazer além de esperar o dia. Alguém nesta aldeia sabe de onde vêm os nomes.'
      ],
      fx: [{ missao: 'n_cascas', etapa: 0 }, { missao: 'n_cascas', etapa: 1 }],
      op: [
        { t: 'Ir dormir sem fechar os olhos', fim: true },
        { t: 'Ficar acordado até o amanhecer', fim: true }
      ]
    },
    voz: {
      txt: [
        'A voz vem de dentro do tronco. Entre as raízes, escondida por um tufo de musgo, uma abertura do tamanho de uma criança. Lá dentro, encolhido, um menino de uns doze anos, cabelo branco, os joelhos no queixo.',
        'Ele se chama Pirro. Treme tanto que os dentes batem. — Eu escuto o Mordomo — diz, quando consegue. — Ele escreve a lista toda noite antes da colheita, na janela de casa, em voz alta, para não errar a conta. Eu fico embaixo da janela. Depois eu venho aqui e digo os nomes. Para eles poderem fugir.',
        '— Mas ninguém foge. — Pirro olha para cima, para o galho mais baixo, onde uma mulher seca gira devagar. — Eles acham que é a árvore. Que a árvore escolheu. E aí aceitam.'
      ],
      fx: [{ flag: 'n_cascas_pirro' }, { missao: 'n_cascas', etapa: 0 }, { missao: 'n_cascas', etapa: 1 }],
      op: [
        { t: 'Perguntar pela mulher no galho', ir: 'mae' },
        { t: 'Prometer guardar o segredo dele', ir: 'segredo' }
      ]
    },
    mae: {
      txt: '— Minha mãe. Ela chamou o Mordomo de ladrão na frente de todo mundo, na praça. Na colheita seguinte, o nome dela estava na lista três vezes. — Pirro esfrega os olhos com força. — Ela ainda fala. Só o meu nome. Eu venho para ela não ficar sozinha.',
      op: [
        { t: 'Dizer que ela não está sozinha', ir: 'segredo' },
        { t: 'Ficar em silêncio com o menino', ir: 'segredo' }
      ]
    },
    segredo: {
      txt: 'Pirro pede um juramento pelo que for mais sagrado. Depois some para dentro do tronco. A colheita é em poucos dias, e a lista do Mordomo já está escrita.',
      op: [
        { t: 'Jurar e ir embora', fim: true },
        { t: 'Deixar um pedaço de pão perto do tronco', fim: true }
      ]
    }
  }
});

C.cena('n_cascas_lista', {
  t: 'Quem Escolhe',
  nos: {
    ini: {
      txt: [
        'De dia, a Clareira é uma aldeia de velhos jovens: avós de vinte e poucos anos, crianças com rugas, todos trabalhando devagar para gastar menos o que resta. Só uma pessoa ali anda depressa: Aldo Vime, o Mordomo da Colheita, quarenta anos com cara de quarenta, cabelo escuro e dentes bons.'
      ],
      extra: [
        { se: { flag: 'n_escolta_varo_morto' }, txt: 'Na praça, comentam um nome novo para a próxima colheita: Lise Quintal, dez anos, cabelo castanho. A isenção que o pai comprava com cabeças acabou quando ele morreu no Bosque.' },
        { se: { flag: 'n_raizes_queimou' }, txt: 'Depois que queimaram o canal do Banquete na capital, os sacerdotes dobraram a cota da Clareira. A lista desta vez tem o dobro de nomes.' },
        { se: { flag: 'n_raizes_traidas' }, txt: 'O Mestre-Mordomo da capital mandou uma isenção para a Clareira, em pagamento por um favor. Aldo Vime está vendendo a isenção de porta em porta.' }
      ],
      op: [
        { t: 'Observar o Mordomo de longe', ir: 'meio' },
        { t: 'Cumprimentar o Mordomo com um sorriso', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'A colheita se aproxima. Os sacerdotes chegam em poucos dias.',
      op: [
        { t: 'Vigiar a árvore de novo à meia-noite', se: { semFlag: 'n_cascas_pirro' }, teste: { per: 'percepcao', cd: 10 }, ok: 'pirro', falha: 'nada' },
        { t: 'Reparar em quem nunca aparece na lista', se: { semFlag: 'n_cascas_obs' }, fx: [{ flag: 'n_cascas_obs' }], teste: { per: 'intuicao', cd: 12 }, ok: 'obs_ok', falha: 'obs_falha' },
        { t: 'Espiar a janela do Mordomo na noite da lista', se: { semFlag: 'n_cascas_janela' }, fx: [{ flag: 'n_cascas_janela' }], teste: { per: 'furtividade', cd: 13 }, ok: 'livro', falha: 'pego' },
        { t: 'Conversar com o Mordomo', se: { semFlag: 'n_cascas_conversa' }, fx: [{ flag: 'n_cascas_conversa' }], ir: 'aldo' },
        { t: 'Esperar a manhã da colheita', se: [{ flag: 'n_cascas_pirro' }, { ou: [{ flag: 'n_cascas_livro' }, { flag: 'n_cascas_obs_ok' }] }], mostrar: 'Ainda falta entender quem sussurra e quem escolhe.', fx: [{ missao: 'n_cascas', etapa: 2 }], cena: 'n_cascas_colheita' },
        { t: 'Voltar depois', fim: true },
        { t: 'Descansar uma noite n’O Ano Perdido (5 po)', descanso: 'longo', custo: 5 }
      ]
    },
    pirro: {
      txt: 'Desta vez {ator} sabe o que procura. O sussurro vem do tronco, entre as raízes. Lá dentro, um menino de cabelo branco, Pirro, encolhido, repetindo nomes que ouviu embaixo de uma janela. A mãe dele gira no galho de cima, sussurrando o nome do filho.',
      fx: [{ flag: 'n_cascas_pirro' }],
      op: [
        { t: 'Prometer tirá-lo dali', ir: 'meio' },
        { t: 'Deixá-lo com a mãe por enquanto', ir: 'meio' }
      ]
    },
    nada: {
      txt: 'Os nomes vêm, a aldeia chora atrás das portas, e {ator} não consegue dizer de onde vem a voz. Uma noite perdida.',
      fx: [{ dias: 1 }],
      op: [
        { t: 'Tentar de novo outra noite', ir: 'meio' },
        { t: 'Ir dormir com frio', ir: 'meio' }
      ]
    },
    obs_ok: {
      txt: [
        'Não é difícil, depois que se presta atenção. Algumas famílias nunca estão na lista: a do Mordomo, claro, e as que levam ovos, pano ou lenha à casa dele toda semana. Os filhos dessas famílias têm cabelo de criança.',
        'As que estão sempre na lista são as que não têm nada para levar. Ou que, um dia, disseram alguma coisa em voz alta.'
      ],
      fx: [{ flag: 'n_cascas_obs_ok' }],
      op: [
        { t: 'Guardar os nomes das famílias', ir: 'meio' },
        { t: 'Contar as galinhas no quintal do Mordomo', ir: 'meio' }
      ]
    },
    obs_falha: {
      txt: 'Todos parecem igualmente gastos, igualmente calados. Se há um padrão, a aldeia o esconde bem, porque esconder é o que mantém vivo quem ainda está vivo.',
      op: [
        { t: 'Desistir de olhar', ir: 'meio' },
        { t: 'Perguntar direto a uma avó de vinte anos', ir: 'meio' }
      ]
    },
    livro: {
      txt: [
        'Aldo Vime escreve a lista à luz de vela, em voz alta, como Pirro disse, contando nos dedos. "Cota da colheita: cinquenta anos." Ao lado da lista, um caderno de contas: "Família Cal, duas galinhas por mês, isenção do mais velho. Família Tecelã, nada. Hanna, dez anos."',
        'Num canto da página, rabiscado e riscado: "A árvore fala de novo. Ótimo. Ninguém reclama da árvore. Achar quem é antes que descubram."'
      ],
      fx: [{ flag: 'n_cascas_livro' }],
      op: [
        { t: 'Decorar a página', ir: 'meio' },
        { t: 'Arrancar a página e levar', ir: 'meio' }
      ]
    },
    pego: {
      txt: 'Um cachorro late. A vela do Mordomo apaga. Quando {ator} se esconde, Aldo já está na porta, sorrindo para o escuro. — O sacerdote Thaemir vai gostar de saber que temos estrangeiros curiosos.',
      fx: [{ flag: 'n_cascas_aviso' }],
      op: [
        { t: 'Fugir pelos fundos', ir: 'meio' },
        { t: 'Ficar imóvel até ele entrar', ir: 'meio' }
      ]
    },
    aldo: {
      txt: [
        'Aldo Vime recebe {voces} na porta de casa com pão fresco e um sorriso de dentes inteiros. — A árvore escolhe, eu só anoto — diz. — É uma honra pesada. Ninguém quer ser Mordomo. Eu aceitei pelo bem da aldeia.',
        'Atrás dele, os dois filhos brincam no quintal. Correm. Ninguém mais corre na Clareira.'
      ],
      op: [
        { t: 'Perceber a mentira', teste: { per: 'intuicao', cd: 11 }, ok: 'aldo_mente', falha: 'meio' },
        { t: 'Agradecer o pão e sair', ir: 'meio' }
      ]
    },
    aldo_mente: {
      txt: 'Ele não acredita em árvore nenhuma. Os olhos dele vão para a praça a cada frase, como quem conta uma moeda que pode sumir. Aldo Vime está com medo de uma coisa só: de que a árvore pare de falar e as pessoas voltem a olhar para ele.',
      fx: [{ flag: 'n_cascas_obs_ok' }],
      op: [
        { t: 'Agradecer o pão', ir: 'meio' },
        { t: 'Dizer que árvores às vezes param de falar', ir: 'meio' }
      ]
    }
  }
});

C.cena('n_cascas_colheita', {
  t: 'A Manhã da Colheita',
  nos: {
    ini: {
      txt: [
        'O sacerdote Thaemir chega ao amanhecer, alto, dourado, sem idade. Duas dríades o acompanham carregando frascos vazios. Os nomes da lista esperam em fila na praça, sentados no chão, já despidos dos braços para a agulha da colheita.',
        'Aldo Vime lê os nomes em voz alta. Thaemir escuta como quem escuta uma lista de compras. Para ele não importa quem paga. Importa que a cota feche.'
      ],
      extra: [
        { se: { flag: 'n_cascas_aviso' }, txt: 'Antes de começar, Aldo fala alguma coisa ao ouvido do sacerdote e aponta para {voces}. Thaemir sorri, educado, como se aponta para um cão bonito.' },
        { se: { flag: 'n_escolta_varo_morto' }, txt: 'Na fila, uma menina de cabelo castanho segura a mão da mãe com força. É Lise Quintal. Está na lista pela primeira vez.' },
        { se: { imp: 'vida', v: 'morto' }, txt: 'A agulha do sacerdote brilha menos do que deveria. Desde que a Imperatriz caiu, a colheita rende pouco e cansa muito. Thaemir compensa colhendo mais de cada um.' }
      ],
      op: [
        { t: 'Mostrar à aldeia o caderno do Mordomo', se: { flag: 'n_cascas_livro' }, teste: { per: 'persuasao', cd: 12 }, ok: 'turba', falha: 'descrenca' },
        { t: 'Dizer à aldeia que a árvore nunca escolheu nada', se: { semFlag: 'n_cascas_livro' }, teste: { per: 'persuasao', cd: 16 }, ok: 'turba', falha: 'descrenca' },
        { t: 'Oferecer os próprios anos no lugar de um nome da lista', ir: 'anos' },
        { t: '[Cálice de Seiva] Devolver à aldeia os anos roubados do Banquete', se: { item: 'n_calice_seiva' }, fx: [{ tira: 'n_calice_seiva' }, { rep: 'povo', v: 2 }], ir: 'calice' },
        { t: 'Contar ao sacerdote sobre o menino que sussurra na árvore', se: { flag: 'n_cascas_pirro' }, ir: 'delata' },
        { t: 'Não fazer nada', ir: 'nada' }
      ]
    },
    turba: {
      txt: [
        'Primeiro, silêncio. Depois, Hanna Tecelã se levanta da fila. Depois Bruno Cal. Depois todos. Aldo Vime recua até a árvore da praça, e a árvore não o protege.',
        'Penduram o Mordomo pelos pulsos, no galho mais baixo, ao lado dos restos que ele mesmo mandou para lá. E então alguém grita que a cota ainda não fechou. Que os filhos do Mordomo têm anos de sobra, anos gordos, de criança que corre.',
        'Thaemir dá de ombros. Anos são anos.'
      ],
      op: [
        { t: 'Pôr-se entre a turba e os filhos do Mordomo', teste: { per: 'intimidacao', cd: 13 }, ok: 'filhos_salvos', falha: 'filhos_colhidos' },
        { t: 'Deixar a aldeia cobrar o que acha justo', fx: [{ trevas: 1, em: 'todos' }], ir: 'filhos_colhidos' }
      ]
    },
    filhos_salvos: {
      txt: 'A turba para diante de {ator}. Não por respeito: por cansaço. Os filhos do Mordomo são levados para a casa de uma tia, chorando. A cota fecha do jeito de sempre, com quem já estava na fila, mas desta vez a aldeia escolhe junta, em voz alta, quem tem menos a perder. Não é justiça. É o mais perto disso que a Clareira já chegou.',
      fx: [{ flag: 'n_cascas_aldo_caiu' }, { rep: 'povo', v: 2 }, { rep: 'vida', v: -1 }],
      op: [
        { t: 'Deixar a turba se dispersar', ir: 'pirro' },
        { t: 'Olhar o Mordomo pendurado na árvore', ir: 'pirro' }
      ]
    },
    filhos_colhidos: {
      txt: 'Os dois filhos do Mordomo vão para a fila. Saem dela com o cabelo branco e as mãos tremendo, andando devagar, como todo mundo. A aldeia olha e sente uma coisa parecida com satisfação, e depois uma coisa parecida com vergonha, e depois volta ao trabalho.',
      fx: [{ flag: 'n_cascas_aldo_caiu' }, { rep: 'povo', v: 1 }, { rep: 'vida', v: -1 }],
      op: [
        { t: 'Desviar o olhar das crianças', ir: 'pirro' },
        { t: 'Encarar a turba, uma pessoa por vez', ir: 'pirro' }
      ]
    },
    descrenca: {
      txt: 'A aldeia escuta em silêncio e não acredita. Ou acredita e prefere não acreditar: uma árvore que escolhe é mais fácil de suportar que um vizinho que escolhe. A colheita começa. Aldo Vime lê os nomes um pouco mais alto do que antes.',
      op: [
        { t: 'Calar-se', ir: 'pirro' },
        { t: 'Repetir em voz alta o nome do Mordomo', ir: 'pirro' }
      ]
    },
    anos: {
      txt: [
        'Thaemir inclina a cabeça, interessado pela primeira vez. — Anos de estrangeiro — diz. — Raros. Fortes. Dez anos tiram um nome da lista.',
        'A agulha da colheita é fria e fina. Entra no braço sem dor. A dor vem depois, quando o sangue volta mais lento e as mãos ficam um pouco mais finas. Quem der os anos sente cada um deles saindo, como degraus de uma escada descendo no escuro.'
      ],
      extra: [{ se: { flag: 'n_escolta_varo_morto' }, txt: 'O nome que sai da lista é o de Lise Quintal. A menina olha para {voces} sem entender. A mãe entende.' }],
      fx: [{ dom: 'n_anos_dados', em: 'escolher' }, { cond: 'envelhecido', em: 'ator' }, { rep: 'povo', v: 2 }, { log: 'Dez anos de vida dados ao Dízimo, na Clareira.' }],
      op: [
        { t: 'Sentir os anos irem embora em silêncio', ir: 'pirro' },
        { t: 'Rir, para não chorar', ir: 'pirro' }
      ]
    },
    calice: {
      txt: 'O cálice dourado passa de mão em mão até chegar às crianças mais velhas da fila. Cada uma toma um gole. O cabelo não escurece, as rugas não somem, mas os passos ficam mais leves, e uma delas ri, de surpresa, um riso que ninguém ouvia ali havia meses. Thaemir observa de longe e anota alguma coisa.',
      op: [
        { t: 'Ver as crianças andarem', ir: 'pirro' },
        { t: 'Encarar Thaemir até ele parar de anotar', ir: 'pirro' }
      ]
    },
    delata: {
      txt: [
        'Thaemir escuta e sorri, agradecido de verdade. Manda as dríades até a árvore. Elas puxam Pirro do tronco pelos tornozelos, gentis como quem colhe uma fruta.',
        '— Uma criança que fala com os mortos — diz o sacerdote. — Os anos dela devem ter um gosto interessante. — Pirro vai para Coração-de-Seiva, para a colheita completa. Ninguém na Clareira volta a ver o menino. A árvore da praça para de sussurrar.',
        'Thaemir deixa uma bolsa de ouro aos pés de {voces}, por gentileza. Aldo Vime agradece com os olhos.'
      ],
      fx: [{ flag: 'n_cascas_pirro_levado' }, { ouro: 60 }, { rep: 'vida', v: 2 }, { trevas: 2, em: 'escolher' }, { xp: 200 }, { missao: 'n_cascas', fim: 'concluida' }],
      op: [
        { t: 'Pegar o ouro', fim: true },
        { t: 'Chutar a bolsa para longe', fx: [{ ouro: -60 }], fim: true }
      ]
    },
    nada: {
      txt: 'A agulha entra e sai, entra e sai. Hanna Tecelã é a primeira. Os dois de Bruno Cal, depois. Quando a cota fecha, a fila se levanta, mais velha, e volta para casa devagar. A árvore balança os restos ao vento.',
      op: [
        { t: 'Ficar até o fim', ir: 'pirro' },
        { t: 'Ir embora no meio da fila', ir: 'pirro' }
      ]
    },
    pirro: {
      txt: 'Depois da colheita, Pirro sai do tronco quando a praça esvazia. Fica embaixo do galho da mãe, olhando para {voces}. Se ficar, a próxima lista vai ter o nome dele, assim que alguém descobrir quem sussurra.',
      op: [
        { t: 'Mandar Pirro junto com a família Arrudo, que vai fugir', se: [{ flag: 'n_cascas_pirro' }, { missao: 'n_escolta', estado: 'ativa' }], fx: [{ flag: 'n_cascas_pirro_escolta' }], ir: 'pirro_fora' },
        { t: 'Levar Pirro para fora da Clareira, até a Estalagem do Meio-Caminho', se: { flag: 'n_cascas_pirro' }, fx: [{ flag: 'n_cascas_pirro_fora' }, { dias: 2 }], ir: 'pirro_fora' },
        { t: 'Deixar Pirro com a mãe', ir: 'pirro_fica' }
      ]
    },
    pirro_fora: {
      txt: [
        'Pirro sobe na árvore uma última vez e fala alguma coisa ao ouvido do resto seco da mãe. Quando desce, tem o rosto molhado e uma decisão tomada. Leva só a roupa do corpo.',
        'Naquela noite, pela primeira vez em dois anos, a árvore da Clareira fica em silêncio. Só os restos continuam, cada um repetindo o próprio nome. E um deles, no galho mais baixo, ainda diz Pirro.'
      ],
      fx: [{ xp: 300 }, { rep: 'povo', v: 1 }, { missao: 'n_cascas', fim: 'concluida' }],
      op: [
        { t: 'Ir embora com Pirro', fim: true },
        { t: 'Olhar uma última vez para a árvore', fim: true }
      ]
    },
    pirro_fica: {
      txt: 'Pirro volta para dentro do tronco. Talvez continue sussurrando. Talvez agora alguém fuja de verdade, ao ouvir o próprio nome. Talvez a próxima voz da árvore seja outra, e o nome dele esteja entre os que ela diz.',
      fx: [{ xp: 250 }, { missao: 'n_cascas', fim: 'concluida' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Deixar um cobertor no tronco', fim: true }
      ]
    }
  }
});

/* =====================================================================
   RAÍZES PARTIDAS (n_raizes) — intriga entre facções humanas, Coração-de-Seiva
   ===================================================================== */
C.cena('n_raizes_bairro', {
  t: 'O Bairro das Raízes',
  nos: {
    ini: {
      txt: [
        'Coração-de-Seiva é uma cidade construída dentro de uma árvore do tamanho de uma montanha. Os elfos moram nos galhos altos, onde a luz é dourada. Os humanos que os servem moram nas raízes, em túneis úmidos que cheiram a terra e a seiva fermentada. Ali, um carregador de vinte anos tem as costas de um velho.',
        'Uma mulher de rosto enrugado e olhos jovens puxa {voces} para um nicho entre duas raízes. Tem uma raiz rachada tatuada no pulso.',
        '— Nell Raiz. Sou das Raízes Partidas. — Ela fala rápido, olhando para a entrada do nicho. — Gente de fora não deve nada aos Mordomos. É disso que eu preciso.'
      ],
      op: [
        { t: 'Perguntar quem são os Mordomos', ir: 'mordomos' },
        { t: 'Perguntar o que ela quer', ir: 'plano' }
      ]
    },
    mordomos: {
      txt: [
        '— Os elfos não tocam em humano. Acham sujo. Quem escolhe quem paga o Dízimo são humanos como nós: os Mordomos. Têm isenção, comem pão de trigo, os filhos crescem com cabelo de criança. Em troca, decidem quem envelhece.',
        '— O chefe deles na cidade é Calvino Teixo, o Mestre-Mordomo. Nunca pagou um dia. Tem setenta anos e parece ter cinquenta. Ele senta à mesa dos elfos no Banquete, no último lugar. É o lugar mais alto que um humano já chegou em Aelvarin.'
      ],
      op: [
        { t: 'Perguntar o que ela quer', ir: 'plano' },
        { t: 'Dizer que Calvino parece útil', ir: 'plano' }
      ]
    },
    plano: {
      txt: [
        '— Daqui a três noites é o Banquete da Seiva. Os elfos bebem a seiva do ano inteiro, os anos de todas as aldeias destilados num canal de ouro que desce pelo tronco até o salão. Nós vamos queimar o canal antes que bebam. Melhor queimado do que bebido.',
        '— Mas alguém está nos entregando. Três células foram enforcadas no último mês, no Bosque. Alguém de dentro. Preciso que gente de fora descubra quem, antes do Banquete.'
      ],
      extra: [{ se: { imp: 'vida', v: 'morto' }, txt: '— A Imperatriz caiu e a corte nem notou — diz Nell, com raiva. — Continuam bebendo. Agora brigam entre eles por quem bebe primeiro.' }],
      op: [
        { t: 'Aceitar descobrir o traidor', fx: [{ missao: 'n_raizes', etapa: 0 }, { missao: 'n_raizes', etapa: 1 }, { item: 'fogo_alquimico', q: 2 }], ir: 'aceito' },
        { t: 'Recusar e ir embora', fim: true }
      ]
    },
    aceito: {
      txt: 'Nell entrega dois frascos de fogo alquímico embrulhados em pano. — Para o caso de precisarem. — Ela sai do nicho primeiro. Na entrada do túnel, um menino de recados com o brasão dos Mordomos no peito já está esperando. O Mestre-Mordomo quer uma conversa. Agora.',
      op: [
        { t: 'Seguir o menino de recados', fim: true },
        { t: 'Mandar dizer que a visita fica para depois', fim: true }
      ]
    }
  }
});

C.cena('n_raizes_mordomo', {
  t: 'O Último Lugar à Mesa',
  nos: {
    ini: {
      txt: [
        'A Casa dos Mordomos fica na metade do tronco, exatamente entre as raízes e os galhos. Tem janelas de vidro de verdade. Calvino Teixo recebe {voces} num escritório que cheira a tinta e a pão de trigo.',
        '— Nell Raiz falou com estrangeiros hoje — diz ele, sem perguntar. — Eu sei do plano do canal. Sei de quase tudo. Trezentas peças de ouro e uma colheita de isenção para a aldeia que for escolhida, em troca do caminho que as Raízes vão usar no Banquete.',
        'Ele junta as mãos sobre a mesa. As mãos tremem muito pouco.'
      ],
      op: [
        { t: 'Perceber o que ele não está dizendo', teste: { per: 'intuicao', cd: 13 }, ok: 'medo', falha: 'calmo' },
        { t: 'Aceitar a proposta de Calvino', fx: [{ flag: 'n_raizes_calvino_sim' }], ir: 'aceita' },
        { t: 'Recusar por enquanto', ir: 'recusa' }
      ]
    },
    medo: {
      txt: [
        'Calvino está apavorado. Se o canal queimar, os elfos não vão punir os rebeldes primeiro. Vão punir os Mordomos que deixaram acontecer. Calvino Teixo é o último lugar à mesa: o primeiro a ser servido, quando a mesa tiver fome.',
        '— Eu também sou humano — diz ele, baixo, quando percebe que {ator} percebeu. — A diferença entre mim e Nell é que eu sei contar.'
      ],
      op: [
        { t: 'Guardar o que percebeu', ir: 'recusa' },
        { t: 'Dizer que ele também sabe ter medo', ir: 'recusa' }
      ]
    },
    calmo: {
      txt: 'Calvino sorri como um homem que nunca perdeu uma negociação. — O prazo é o Banquete.',
      op: [
        { t: 'Despedir-se', ir: 'recusa' },
        { t: 'Pegar um pão de trigo da mesa ao sair', ir: 'recusa' }
      ]
    },
    aceita: {
      txt: 'Calvino assente. — Ótimo. Quero o caminho na noite do Banquete. Meu informante entre as Raízes me diz o resto. — Ele deixou escapar uma coisa: tem um informante. Ainda tem.',
      op: [
        { t: 'Fingir não ter notado', ir: 'recusa' },
        { t: 'Sorrir para Calvino', ir: 'recusa' }
      ]
    },
    recusa: {
      txt: 'Ao sair da Casa dos Mordomos, {voces} {tem} três noites e uma pergunta: quem, entre as Raízes, fala com Calvino Teixo?',
      op: [
        { t: 'Descer para as raízes', ir: 'meio' },
        { t: 'Pensar no caminho', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'O bairro das raízes é um labirinto onde todo mundo vigia todo mundo.',
      op: [
        { t: 'Seguir o menino de recados de Calvino', se: { semFlag: 'n_raizes_t_recado' }, fx: [{ flag: 'n_raizes_t_recado' }], teste: { per: 'furtividade', cd: 14 }, ok: 'bram', falha: 'recado_falha' },
        { t: 'Descobrir quem conhecia as três células enforcadas', se: { semFlag: 'n_raizes_t_celulas' }, fx: [{ flag: 'n_raizes_t_celulas' }], teste: { per: 'investigacao', cd: 14 }, ok: 'bram', falha: 'celulas_falha' },
        { t: 'Observar os rebeldes de Nell quando ela não está olhando', se: { semFlag: 'n_raizes_t_olhar' }, fx: [{ flag: 'n_raizes_t_olhar' }], teste: { per: 'intuicao', cd: 13 }, ok: 'bram', falha: 'olhar_falha' },
        { t: 'Ir ao Banquete sem saber quem é o traidor', fx: [{ missao: 'n_raizes', etapa: 2 }], ir: 'sem_saber' },
        { t: 'Descansar numa estalagem das raízes (5 po)', descanso: 'longo', custo: 5 }
      ]
    },
    recado_falha: {
      txt: 'O menino entra num túnel, depois em outro, depois desaparece numa fenda onde só passa criança. Ele é bom no que faz. Foi treinado para isso desde os seis anos.',
      op: [
        { t: 'Voltar ao bairro', ir: 'meio' },
        { t: 'Esperar o menino passar de novo', ir: 'meio' }
      ]
    },
    celulas_falha: {
      txt: 'Ninguém fala dos enforcados. Os parentes negam ter parentes. Nas raízes, lembrar de um rebelde é virar um.',
      op: [
        { t: 'Desistir dessa pista', ir: 'meio' },
        { t: 'Deixar uma moeda na porta de uma mãe (1 po)', fx: [{ ouro: -1 }], ir: 'meio' }
      ]
    },
    olhar_falha: {
      txt: 'Os rebeldes de Nell olham para {voces} com a mesma desconfiança com que olham uns para os outros. Qualquer um pode ser. Todos parecem.',
      op: [
        { t: 'Parar de olhar', ir: 'meio' },
        { t: 'Desconfiar de todos', ir: 'meio' }
      ]
    },
    bram: {
      txt: [
        'O rastro leva sempre ao mesmo lugar: Bram Raiz, irmão mais novo de Nell. Vinte e seis anos com rosto de cinquenta, o único que sabia das três células, o único que o menino de recados procura.',
        '{Voces} encontra{m} Bram sozinho, num túnel de raízes, e ele não nega nada. — Calvino prometeu que a Nell não sobe na árvore — diz. — Cada célula que eu entrego compra a vida dela. Ela é tudo que eu tenho. A causa tem gente de sobra. Eu tenho uma irmã só.'
      ],
      fx: [{ flag: 'n_raizes_bram' }, { missao: 'n_raizes', etapa: 2 }],
      op: [{ t: 'Deixar Bram ir, por enquanto', ir: 'fim' }, { t: 'Dizer a Bram que Nell vai saber', ir: 'fim' }]
    },
    sem_saber: {
      txt: 'Às vezes não se descobre. Às vezes o Banquete chega antes.',
      op: [
        { t: 'Ir ao Banquete', fim: true },
        { t: 'Afiar as armas antes', fim: true }
      ]
    },
    fim: {
      txt: 'O Banquete da Seiva é na noite seguinte. Nell espera {voces} no túnel do canal. Calvino espera {voces} também. Bram espera para ver qual dos dois chega primeiro.',
      op: [
        { t: 'Procurar Nell no túnel', fim: true },
        { t: 'Passar antes na Casa dos Mordomos', fim: true }
      ]
    }
  }
});

C.cena('n_raizes_banquete', {
  t: 'O Banquete da Seiva',
  nos: {
    ini: {
      txt: [
        'O salão do Banquete fica no coração do tronco. Um canal de ouro desce pela parede em espiral, levando seiva âmbar, morna e perfumada, até uma fonte no centro. Duzentos elfos esperam em silêncio, belos e eternos, com taças de cristal vazias. Servos humanos de cabelo branco esperam atrás deles, de cabeça baixa.',
        'Cada gota que desce pelo canal é um dia de alguém. Uma criança que não vai correr, uma mãe que vai ficar velha antes de o filho crescer. O cheiro é doce demais, de flor e carne.',
        'No último lugar da mesa, Calvino Teixo olha para {voces} e espera.'
      ],
      op: [
        { t: 'Sustentar o olhar de Calvino', ir: 'meio' },
        { t: 'Subir ao túnel do canal', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'Lá em cima, no túnel atrás do canal, as Raízes esperam o sinal.',
      op: [
        { t: 'Contar a Nell que o irmão dela é o informante', se: [{ flag: 'n_raizes_bram' }, { semFlag: 'n_raizes_contou' }], fx: [{ flag: 'n_raizes_contou' }], ir: 'nell' },
        { t: 'Roubar um cálice de seiva durante o brinde', se: { semFlag: 'n_raizes_t_calice' }, fx: [{ flag: 'n_raizes_t_calice' }], teste: { per: 'prestidigitacao', cd: 15 }, ok: 'calice', falha: 'calice_falha' },
        { t: 'Seguir com o plano das Raízes e queimar o canal', se: { flag: 'n_raizes_rota_nova' }, ir: 'canal_facil' },
        { t: 'Seguir com o plano das Raízes e queimar o canal', se: { semFlag: 'n_raizes_rota_nova' }, ir: 'canal_armadilha' },
        { t: 'Entregar as Raízes a Calvino', ir: 'traicao' }
      ]
    },
    nell: {
      txt: [
        'Nell escuta sem piscar. Bram está atrás dela, e não foge. — É verdade — diz ele. — Por você.',
        'Nell fecha os olhos. Quando abre, já está com a faca na mão. A regra das Raízes é uma só para traidores, e foi ela quem escreveu.'
      ],
      op: [
        { t: 'Pedir que ela poupe o irmão', teste: { per: 'persuasao', cd: 14 }, ok: 'bram_exilado', falha: 'bram_morto' },
        { t: 'Não interferir', ir: 'bram_morto' }
      ]
    },
    bram_exilado: {
      txt: 'A faca desce, mas corta só a tatuagem do pulso de Bram, a raiz rachada, num talho que vai deixar cicatriz. — Some — diz Nell. — Se eu vir você de novo, não paro. — Bram some. Nell muda o caminho do ataque na mesma hora: Calvino espera as Raízes no lugar errado.',
      fx: [{ flag: 'n_raizes_rota_nova' }, { flag: 'n_raizes_bram_vivo' }],
      op: [
        { t: 'Ver Bram sumir', ir: 'meio' },
        { t: 'Ajudar Nell a refazer o plano', ir: 'meio' }
      ]
    },
    bram_morto: {
      txt: 'É rápido. Bram não se defende. Nell segura o irmão enquanto ele cai, e fica um tempo assim, ajoelhada, com o rosto no cabelo dele. Depois se levanta e muda o caminho do ataque. Ninguém no túnel diz nada.',
      fx: [{ flag: 'n_raizes_rota_nova' }, { flag: 'n_raizes_bram_morto' }],
      op: [
        { t: 'Fechar os olhos de Bram', ir: 'meio' },
        { t: 'Deixar Nell sozinha um instante', ir: 'meio' }
      ]
    },
    calice: {
      txt: 'Durante o primeiro brinde, quando duzentos elfos fecham os olhos para sentir o gosto, {ator} troca uma taça cheia por uma vazia na bandeja de um servo. O servo vê. Não diz nada. Sorri, até.',
      fx: [{ item: 'n_calice_seiva' }],
      op: [
        { t: 'Sorrir de volta para o servo', ir: 'meio' },
        { t: 'Esconder o cálice na roupa', ir: 'meio' }
      ]
    },
    calice_falha: {
      txt: 'Um elfo abre os olhos no meio do brinde e encontra a mão de {ator} na bandeja. Não grita: elfos não gritam. Só faz um gesto, e dois guardiões de casca e vinha se movem na direção de {voces}.',
      op: [{ t: 'Sair do salão às pressas', luta: { inim: [['guardiao_seiva', 1]], ok: 'meio', fuga: 'meio' } }, { t: 'Fingir ser um servo bêbado', teste: { per: 'atuacao', cd: 14 }, ok: 'meio', falha: 'meio', falhaFx: [{ rep: 'vida', v: -1 }] }]
    },
    canal_facil: {
      txt: 'Pelo caminho novo, as Raízes chegam ao canal sem encontrar os homens de Calvino. Só um guardião da Seiva e um sacerdote vigiam o túnel.',
      op: [{ t: 'Abrir caminho até o canal', luta: { inim: [['guardiao_seiva', 1], ['sacerdote_seiva', 1]], ok: 'queimou' } }, { t: 'Atrair os guardas para longe com barulho', teste: { per: 'enganacao', cd: 14 }, ok: 'queimou', falha: 'canal_armadilha' }]
    },
    canal_armadilha: {
      txt: [
        'No túnel do canal, os homens de Calvino já estão esperando, com dois guardiões da Seiva e os sacerdotes do Banquete. Alguém contou o caminho. Os rebeldes de Nell recuam contra a parede.',
        '— Eu avisei — diz Calvino, lá de baixo, sem levantar da cadeira.'
      ],
      op: [
        { t: 'Lutar para chegar ao canal', luta: { inim: [['guardiao_seiva', 2], ['sacerdote_seiva', 2]], ok: 'queimou', fuga: 'fuga', titulo: 'O Túnel do Canal' } },
        { t: 'Recuar com os rebeldes que conseguirem', ir: 'fuga' }
      ]
    },
    queimou: {
      txt: [
        'O fogo alquímico pega no ouro do canal e a seiva ferve. Sobe uma fumaça doce e grossa, e o salão inteiro se enche de um cheiro de bolo queimado e de cabelo. Anos de milhares de pessoas viram vapor em segundos.',
        'Pela primeira vez em séculos, duzentos elfos assistem a alguma coisa acabar. Alguns choram. Não por quem pagou: pelo gosto que não vão sentir.'
      ],
      fx: [{ flag: 'n_raizes_queimou' }, { flag: 'n_raizes_aliadas' }, { rep: 'vida', v: -2 }, { rep: 'povo', v: 1 }, { missao: 'n_raizes', etapa: 3 }],
      op: [{ t: 'Fugir pelas raízes', cena: 'n_raizes_depois' }, { t: 'Ficar mais um instante vendo o ouro derreter', cena: 'n_raizes_depois' }]
    },
    traicao: {
      txt: [
        'Basta um gesto para Calvino. Os homens dele sobem ao túnel do canal. Lá de cima vem um barulho de luta curta, e depois de gente sendo arrastada.',
        'Nell Raiz passa pelo salão amarrada, entre dois guardiões. Olha para {voces} uma vez só. Os elfos não interrompem o brinde.'
      ],
      fx: [{ flag: 'n_raizes_traidas' }, { ouro: 300 }, { rep: 'vida', v: 2 }, { rep: 'povo', v: -2 }, { trevas: 1, em: 'todos' }, { missao: 'n_raizes', etapa: 3 }],
      op: [{ t: 'Receber o pagamento de Calvino', cena: 'n_raizes_depois' }, { t: 'Recusar o ouro e sair', fx: [{ ouro: -300 }], cena: 'n_raizes_depois' }]
    },
    fuga: {
      txt: 'Não dá. {Voces} recua{m} pelas raízes, deixando para trás os rebeldes encurralados. Os gritos acompanham {voces} por muito tempo nos túneis.',
      fx: [{ flag: 'n_raizes_fracasso' }, { missao: 'n_raizes', etapa: 3 }],
      op: [{ t: 'Sair da cidade', cena: 'n_raizes_depois' }, { t: 'Voltar para tentar salvar alguém', fx: [{ dano: '2d8', t: 'cort', em: 'escolher' }], cena: 'n_raizes_depois' }]
    }
  }
});

C.cena('n_raizes_depois', {
  t: 'Quem Paga',
  nos: {
    ini: {
      txt: 'Em Coração-de-Seiva, a conta sempre chega no dia seguinte. E sempre para quem mora nas raízes.',
      op: [
        { t: 'Ver o que os elfos fazem depois do canal queimado', se: { flag: 'n_raizes_queimou' }, ir: 'castigo' },
        { t: 'Ver o que fazem com as Raízes', se: { flag: 'n_raizes_traidas' }, ir: 'enforcamento' },
        { t: 'Ver o que fazem com as Raízes', se: { flag: 'n_raizes_fracasso' }, ir: 'fracasso' },
        { t: 'Voltar mais tarde', fim: true }
      ]
    },
    castigo: {
      txt: [
        'Ao meio-dia, Calvino Teixo escolhe vinte servos ao acaso, nas raízes, para pendurar no Bosque dos Enforcados. Ele lê a lista com a voz firme. É a última lista que lê: no fim da tarde, os elfos acrescentam o nome dele, no último lugar.',
        'A cota da Clareira do Dízimo e das outras aldeias dobra na colheita seguinte, para repor o canal. Os anos queimados vão ser pagos duas vezes.',
        'Nell encontra {voces} num túnel escuro. Tem fuligem no rosto e não está sorrindo. — Valeu a pena?'
      ],
      op: [
        { t: 'Dizer que sim', ir: 'castigo_fim' },
        { t: 'Dizer que não sabem', ir: 'castigo_fim' }
      ]
    },
    castigo_fim: {
      txt: [
        'Nell assente, como se qualquer resposta servisse. Tira do pescoço um broche de prata de servo, uma raiz rachada ao meio. — Quem tem isso é das Raízes. Nem sempre é bom ser. Hoje é.',
        '— Eles nunca tinham visto nada acabar — diz ela, já indo embora. — Agora viram. Isso não se desaprende.'
      ],
      extra: [{ se: { flag: 'n_raizes_bram_vivo' }, txt: 'Nas raízes, dizem que um homem com um talho no pulso foi visto subindo a estrada do norte, sozinho.' }],
      fx: [{ item: 'n_broche_raiz' }, { xp: 600 }, { missao: 'n_raizes', fim: 'concluida' }],
      op: [
        { t: 'Prender o broche por dentro da roupa', fim: true },
        { t: 'Ir embora pelas raízes', fim: true }
      ]
    },
    enforcamento: {
      txt: [
        'Calvino paga em moedas novas, cunhadas com a folha da Seiva. Escreve a isenção prometida num papel com selo dourado. — Uma colheita sem pagar. Para a Clareira, sugiro. É a mais pobre.',
        'No Bosque dos Enforcados, na mesma tarde, penduram as Raízes de Nell, uma ao lado da outra, pelos pulsos, como manda a lei élfica para quem foge ou se rebela. Nell é a última.',
        'As árvores vão crescer em volta deles. Em alguns anos, vão ser rostos na casca.'
      ],
      extra: [
        { se: { semFlag: 'n_raizes_contou' }, txt: 'Calvino tinha prometido a Bram que a irmã não subiria na árvore. Bram assiste da multidão enquanto ela sobe. Calvino não olha para ele.' },
        { se: { flag: 'n_raizes_bram_morto' }, txt: 'Bram não está ali para ver. Ele já pagou.' }
      ],
      fx: [{ flag: 'n_raizes_isencao' }, { xp: 500 }, { missao: 'n_raizes', fim: 'concluida' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Jogar o ouro de Calvino no chão do bairro dos servos', fx: [{ ouro: -300 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    },
    fracasso: {
      txt: [
        'As Raízes de Nell são penduradas no Bosque dos Enforcados antes do anoitecer. Calvino Teixo assiste com um lenço no nariz, por causa do cheiro.',
        'Ninguém paga {voces}. Ninguém agradece. No bairro dos servos, quem viu {voces} correndo pelos túneis desvia o olhar.'
      ],
      fx: [{ rep: 'povo', v: -1 }, { xp: 300 }, { missao: 'n_raizes', fim: 'falhou' }],
      op: [
        { t: 'Sair da cidade', fim: true },
        { t: 'Ir ao Bosque ver os enforcados', fim: true }
      ]
    }
  }
});

/* =====================================================================
   A ENFORCADA EM FLOR (n_florido) — caçada a monstro, Bosque dos Enforcados
   ===================================================================== */
C.cena('n_florido_contrato', {
  t: 'Flores nos Olhos',
  nos: {
    ini: {
      txt: [
        'Uma carroça entra na Clareira do Dízimo puxada por dois caçadores a pé. Na carroça, três homens mortos, enrolados em raízes como num casulo. As raízes entram pela boca e saem pelo peito. Nas órbitas, no lugar dos olhos, nasceram flores brancas, pequenas e perfeitas.',
        'O chefe dos caçadores do Dízimo é Sabel Grota, um homem de vinte e oito anos que parece ter quarenta e cinco. Cheira a aguardente às dez da manhã. — Sete, com esses três — diz ele. — Uma coisa desceu das árvores no Bosque dos Enforcados. Uma mulher de madeira, com uma corda no pescoço. Só mata caçador. Os sacerdotes pagam quinhentas peças pela cabeça dela.'
      ],
      op: [
        { t: 'Perceber o que Sabel não diz', teste: { per: 'intuicao', cd: 15 }, ok: 'segredo', falha: 'nada' },
        { t: 'Aceitar a caçada', ir: 'aceito' },
        { t: 'Recusar', fim: true }
      ]
    },
    segredo: {
      txt: 'Sabel fala da coisa como quem fala de alguém. Não diz "aquilo"; diz "ela". E, quando fala do Bosque, aperta o lado esquerdo do peito, como se lá dentro tivesse um espinho velho.',
      fx: [{ flag: 'n_florido_suspeita' }],
      op: [
        { t: 'Não dizer nada', ir: 'aceito' },
        { t: 'Perguntar a Sabel quem ele perdeu', ir: 'aceito' }
      ]
    },
    nada: {
      txt: 'Sabel bebe outro gole e cospe na terra vermelha. — E então?',
      op: [
        { t: 'Responder que sim', ir: 'aceito' },
        { t: 'Pedir metade adiantado', ir: 'aceito' }
      ]
    },
    aceito: {
      txt: '— O rastro começa onde acharam os três — diz Sabel. — Pétalas brancas. Ela deixa pétalas por onde passa, como quem marca o caminho para alguém seguir. — Ele não vai junto. Diz que alguém precisa ficar com a carroça.',
      op: [
        { t: 'Partir para o Bosque', fx: [{ missao: 'n_florido', etapa: 0 }, { missao: 'n_florido', etapa: 1 }], fim: true },
        { t: 'Pensar melhor', fim: true }
      ]
    }
  }
});

C.cena('n_florido_rastro', {
  t: 'O Rastro de Pétalas',
  nos: {
    ini: {
      txt: [
        'O rastro é fácil de achar e difícil de seguir. Pétalas brancas no chão do Bosque, aqui e ali, como migalhas de pão. Elas não murcham. Entre os enforcados das árvores, alguns rostos na casca parecem virar para acompanhar {voces}.',
        'No meio do caminho, o rastro se divide: pétalas para um lado, sangue de caçador para o outro.'
      ],
      extra: [{ se: { imp: 'vida', v: 'morto' }, txt: 'O Bosque está morrendo. Desde que a Imperatriz caiu, as folhas caem e não voltam, e os enforcados presos nas árvores começam a aparecer de novo, ossos saindo da casca podre.' }],
      op: [
        { t: 'Seguir as pétalas', teste: { per: 'sobrevivencia', cd: 15 }, ok: 'acampamento', falha: 'lobos' },
        { t: 'Seguir o sangue', ir: 'lobos' }
      ]
    },
    lobos: {
      txt: 'O sangue atraiu outros caçadores, de quatro patas. Lobos grandes como pôneis saem de entre as árvores, de focinho vermelho.',
      op: [{ t: 'Lutar', luta: { inim: [['lobo_atroz', 4]], ok: 'acampamento' } }, { t: 'Subir nas árvores e esperar os lobos passarem', teste: { per: 'atletismo', cd: 14, quem: 'grupo' }, ok: 'acampamento', falha: 'acampamento', falhaFx: [{ dano: '2d6', t: 'perf', em: 'ator' }] }]
    },
    acampamento: {
      txt: [
        'As pétalas levam a uma clareira escondida onde vivem uns quinze fugitivos do Dízimo, em tendas de casca. Crianças de cabelo branco, velhos de vinte anos. Quando veem armas, se encolhem; quando percebem que {voces} não {sao} caçadores, se encolhem um pouco menos.',
        'Um homem magro, o velho Osk, explica: — A Mãe dos Galhos cuida da gente. Os caçadores entram, ela pega. Nunca tocou num fugitivo, nunca. Só num, uma vez: o Dário, que ia vender a gente a Varo Quintal por uma isenção. Ela sabia. Ela sempre sabe.',
        'No centro do acampamento, os fugitivos deixaram flores num toco, como num altar.'
      ],
      op: [
        { t: 'Perguntar onde ela dorme', ir: 'onde' },
        { t: 'Entregar o acampamento a Sabel Grota, por um bom preço', ir: 'entregar' }
      ]
    },
    onde: {
      txt: '— Na árvore velha, no fundo do Bosque — diz Osk. — A árvore de onde ela desceu. Está vazia agora, com um buraco do tamanho de gente. Que ninguém faça mal a ela. Por favor. Ela é a única coisa nesta floresta que cuida de alguém.',
      fx: [{ missao: 'n_florido', etapa: 2 }],
      op: [
        { t: 'Prometer', fim: true },
        { t: 'Não prometer nada', fim: true }
      ]
    },
    entregar: {
      txt: [
        'Não é preciso fazer nada. Basta voltar à Clareira e contar a Sabel o caminho. Os caçadores vêm no dia seguinte, com redes. Quinze cabeças, dez peças cada, pagas pela Seiva.',
        'Osk não entende de imediato. Depois entende, e não diz nada, porque não há nada para dizer.'
      ],
      op: [
        { t: 'Entregar', fx: [{ flag: 'n_florido_fugitivos_entregues' }, { ouro: 150 }, { rep: 'vida', v: 1 }, { rep: 'povo', v: -2 }, { trevas: 2, em: 'todos' }, { missao: 'n_florido', etapa: 2 }], ir: 'entregue' },
        { t: 'Desistir da ideia', ir: 'onde' }
      ]
    },
    entregue: {
      txt: 'Os caçadores levam quinze pessoas amarradas pela trilha. As crianças por último. O toco com flores fica no meio do acampamento vazio. Na noite seguinte, dois dos caçadores que participaram da captura aparecem com flores brancas nos olhos.',
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Contar as moedas', fim: true }
      ]
    }
  }
});

C.cena('n_florido_arvore', {
  t: 'A Árvore Vazia',
  nos: {
    ini: {
      txt: [
        'No fundo do Bosque, uma árvore velha e enorme tem um buraco no tronco do tamanho e da forma de uma mulher, com os braços abertos. A madeira das bordas é lisa, como se alguém tivesse saído de dentro dela devagar, durante muitos anos.',
        'Dentro do buraco, a casca está riscada. Riscos de unha, milhares, em grupos de cinco: dias contados. E, por cima de tudo, uma palavra só, repetida até o fundo: SABEL. SABEL. SABEL.'
      ],
      op: [
        { t: 'Examinar a árvore e os arredores', teste: { per: 'investigacao', cd: 14 }, ok: 'registro', falha: 'sapato' },
        { t: 'Ler a madeira, como se lê uma árvore', teste: { per: 'natureza', cd: 14 }, ok: 'registro', falha: 'sapato' }
      ]
    },
    sapato: {
      txt: 'Na raiz da árvore, meio engolido pela casca, há um sapato de criança, de couro, pequeno. Alguém deixou ali há muitos anos, ou alguém o perdeu correndo. Mais adiante, presa num prego enferrujado no tronco, uma placa de caçador.',
      op: [
        { t: 'Ler a placa', ir: 'registro' },
        { t: 'Tirar o sapato da casca', ir: 'registro' }
      ]
    },
    registro: {
      txt: [
        'Pregada no tronco, quase coberta pela casca, há uma placa de cobre dos caçadores do Dízimo, do tipo que se pendura em quem é enforcado por fuga. "IONE JUNCO. FUGITIVA. ENTREGUE PELO FILHO, SABEL, DOZE ANOS. ISENÇÃO CONCEDIDA AO DELATOR."',
        'Dezesseis anos atrás, um menino de doze anos apontou para os caçadores onde a mãe estava escondida, porque prometeram que ele não seria pendurado junto. Ela foi pendurada nesta árvore. A árvore cresceu em volta dela. E o menino cresceu, e virou caçador.'
      ],
      fx: [{ flag: 'n_florido_verdade' }, { missao: 'n_florido', etapa: 3 }],
      op: [
        { t: 'Arrancar a placa do tronco', ir: 'sabel' },
        { t: 'Deixar a placa onde está', ir: 'sabel' }
      ]
    },
    sabel: {
      txt: [
        'Um galho estala atrás de {voces}. Sabel Grota seguiu o grupo desde a Clareira. Está pálido e sóbrio pela primeira vez em muito tempo, olhando para o próprio nome riscado mil vezes dentro da árvore.',
        '— Eu tinha doze anos — diz ele. — Eu tinha medo. Eles disseram que iam me pendurar junto. Eu só apontei. — Ao longe, entre as árvores, alguém começa a cantar uma canção de ninar.'
      ],
      op: [
        { t: 'Levar Sabel até ela', fx: [{ flag: 'n_florido_sabel_junto' }], cena: 'n_florido_fim' },
        { t: 'Mandar Sabel de volta à Clareira e ir sem ele', cena: 'n_florido_fim' }
      ]
    }
  }
});

C.cena('n_florido_fim', {
  t: 'A Mãe dos Galhos',
  nos: {
    ini: {
      txt: [
        'Ela está no meio de uma clareira de flores brancas. É alta, mais alta que qualquer pessoa, de casca escura e lisa. O rosto é de mulher, e ainda tem a corda no pescoço, coberta de flores. Em vez de pés, raízes que entram e saem da terra a cada passo. Canta baixo, uma canção de ninar de aldeia.',
        'Quando vê {voces}, para de cantar.'
      ],
      extra: [
        { se: { flag: 'n_florido_sabel_junto' }, txt: 'Quando vê Sabel, a Enforcada fica imóvel. As flores do corpo dela fecham todas ao mesmo tempo, como mãos.' },
        { se: { imp: 'vida', v: 'morto' }, txt: 'Metade da casca dela está podre, caindo em lascas. Sem a lei da Vida segurando o Bosque, ela está morrendo devagar, como deveria ter morrido dezesseis anos atrás.' },
        { se: { flag: 'n_florido_fugitivos_entregues' }, txt: 'As flores dela estão vermelhas. Ela sabe o que foi feito com o acampamento. Ela sempre sabe.' }
      ],
      op: [
        { t: 'Deixar Sabel falar com ela', se: { flag: 'n_florido_sabel_junto' }, ir: 'encontro' },
        { t: 'Lutar contra a Enforcada', luta: { inim: [['n_enforcada', 1], ['driade', 2]], ok: 'morta', titulo: 'A Enforcada em Flor' } },
        { t: 'Procurar a raiz-coração da árvore e queimá-la', teste: { per: 'natureza', cd: 16 }, ok: 'queima', falha: 'queima_falha' },
        { t: 'Baixar as armas e ir embora', se: { semFlag: 'n_florido_fugitivos_entregues' }, ir: 'poupada' }
      ]
    },
    encontro: {
      txt: [
        'Sabel anda até ela de mãos vazias e se ajoelha na terra, entre as flores. Não diz nada. Não precisa: ela sabe.',
        'A Enforcada se abaixa, devagar, com estalos de madeira. As raízes dela envolvem Sabel pelos ombros, pelos braços, pela cintura. Ele não resiste. Fecha os olhos.'
      ],
      op: [
        { t: 'Não interferir', ir: 'unidos' },
        { t: 'Arrancar Sabel das raízes', luta: { inim: [['n_enforcada', 1], ['driade', 2]], ok: 'morta', titulo: 'A Enforcada em Flor' } }
      ]
    },
    unidos: {
      txt: [
        'As raízes se fecham. Por um instante, é só um abraço. Depois a casca cresce sobre os dois, rápido, como água congelando, e onde havia uma mulher e um homem ajoelhado há uma árvore nova, de tronco duplo, com flores brancas.',
        'A canção de ninar continua por mais um tempo, abafada, de dentro da madeira. Depois para. Na casca, à altura do peito, uma corda coberta de flores fica pendurada num galho baixo, como quem deixa um presente na porta.'
      ],
      fx: [{ flag: 'n_florido_unidos' }, { item: 'n_laco_florido' }, { rep: 'povo', v: 1 }, { xp: 700 }, { missao: 'n_florido', fim: 'concluida' }],
      op: [
        { t: 'Pegar a corda florida do galho', fim: true },
        { t: 'Ir embora antes que a árvore cante de novo', fim: true }
      ]
    },
    morta: {
      txt: [
        'A Enforcada cai como cai uma árvore: devagar no começo, depois de uma vez. A madeira racha ao meio, e de dentro sai um cheiro de seiva e de leite azedo. O rosto de mulher fica olhando para cima, com a boca aberta no meio de uma nota da canção.',
        'A corda do pescoço dela, coberta de flores que não murcham, fica no chão entre as lascas.'
      ],
      extra: [
        { se: { flag: 'n_florido_sabel_junto' }, txt: 'Sabel não se levanta da terra. Fica ali, abraçado a um pedaço de casca, por muito tempo. Quando os sacerdotes pagam a recompensa, ele entrega tudo a {voces} sem contar e vai embora pela trilha, sem as armas.' },
        { se: { semFlag: 'n_florido_sabel_junto' }, txt: 'Na Clareira, Sabel paga a recompensa dos sacerdotes sem perguntar nada. As mãos dele tremem ao contar as moedas, e não é de bebida.' }
      ],
      fx: [{ flag: 'n_florido_morta' }, { item: 'n_laco_florido' }, { ouro: 500 }, { rep: 'vida', v: 1 }, { xp: 700 }, { missao: 'n_florido', fim: 'concluida' }],
      op: [
        { t: 'Recolher a corda', fim: true },
        { t: 'Fechar a boca de madeira dela', fim: true }
      ]
    },
    queima: {
      txt: [
        'A raiz-coração está enterrada sob a árvore vazia, grossa como uma coxa, pulsando devagar. O fogo pega nela com dificuldade, depois com fome. Na clareira de flores, a Enforcada para no meio de um passo e começa a cantar mais alto, e depois mais baixo, e depois nada.',
        'Ela não cai. Fica de pé, seca, no meio das flores, com os braços abertos e a corda no pescoço. Um dia o vento derruba.'
      ],
      fx: [{ flag: 'n_florido_morta' }, { item: 'n_laco_florido' }, { ouro: 500 }, { rep: 'vida', v: 1 }, { xp: 700 }, { missao: 'n_florido', fim: 'concluida' }],
      op: [
        { t: 'Ir embora', fim: true },
        { t: 'Ficar até a última brasa', fim: true }
      ]
    },
    queima_falha: {
      txt: 'Há raízes demais, e todas pulsam. Enquanto {voces} cava{m}, a canção de ninar para. Ela está atrás de {voces}.',
      op: [{ t: 'Lutar', luta: { inim: [['n_enforcada', 1], ['driade', 2]], ok: 'morta' } }, { t: 'Lutar recuando, pronto para fugir', luta: { inim: [['n_enforcada', 1], ['driade', 2]], ok: 'morta', fuga: 'poupada' } }]
    },
    poupada: {
      txt: [
        'A Enforcada observa o recuo sem se mexer. Depois volta a cantar.',
        'Na Clareira, {voces} conta{m} a Sabel que não acharam nada. Ele sabe que é mentira e não pergunta. Desde então, os caçadores do Dízimo evitam o Bosque dos Enforcados. Os fugitivos, não. Eles deixam flores na trilha, e a trilha continua.'
      ],
      fx: [{ flag: 'n_florido_poupada' }, { rep: 'povo', v: 2 }, { rep: 'vida', v: -1 }, { xp: 600 }, { missao: 'n_florido', fim: 'concluida' }],
      op: [
        { t: 'Deixar flores na trilha', fim: true },
        { t: 'Ir embora sem olhar para trás', fim: true }
      ]
    }
  }
});
