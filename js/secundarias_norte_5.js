/* Crônicas de Vaelmor — missões secundárias do norte, parte 5: Sahrim. Prefixo n_. */
'use strict';
C.arquivo('secundarias_norte');

/* ---------- PNJs ---------- */
C.pnj('n_kadir', { n: 'Kadir', desc: 'Menino de dez anos do Bairro dos Polidores. Diz o próprio nome para a mãe toda manhã, porque ela esquece.' });
C.pnj('n_nadia', { n: 'Nadia Polidora', desc: 'Polidora de espelhos de Mil Espelhos. Alguém arrancou dela as lembranças do filho e vendeu no Bazar.' });
C.pnj('n_iskar', { n: 'Mestre Iskar Velado', desc: 'Ex-escriba do Tributo, expulso por excesso de zelo. Faz por conta própria o que o Império faz por lei.' });
C.pnj('n_safira', { n: 'Dona Safira', desc: 'Vendedora do Bazar de Vidro. Vende colo de mãe a quatro peças o frasco.' });
C.pnj('n_ahmar', { n: 'Ahmar Vidal', desc: 'Estalajadeiro d’O Poço Sem Nome. Foi escriba do Tributo até o dia em que contou quantos Vazios ajudou a fazer.' });
C.pnj('n_zaida', { n: 'Senhora Zaida Ferrete', desc: 'Dona da Corrente de Vidro, que recolhe Vazios como bens sem dono e os vende como servos que não reclamam.' });
C.pnj('n_yasmin', { n: 'Yasmin', desc: 'Uma Vazia do oásis que entrou no Arquivo de Areia para procurar a si mesma e não voltou.' });
C.pnj('n_pell', { n: 'Arquivista Pell Quillon', desc: 'Gnomo do Arquivo de Areia. Acredita sinceramente que guardar é proteger.' });
C.pnj('n_recitador', { n: 'O Recitador', desc: 'Um Vazio velho que repete nomes de reis que ninguém mais conhece.' });

/* ---------- Monstros, itens e dons ---------- */
C.monstro('n_iskar', { n: 'Mestre Iskar Velado', tipo: 'humanoide', nd: '3', ca: 13, pv: 45, m: [0, 2, 1, 3, 1, 1], chefe: 1,
  ac: [{ n: 'Lâmina de Espelho', a: 5, d: '1d8+2', t: 'cort' }, { n: 'Arrancar Lembrança', sv: 'int', cd: 13, d: '3d8', t: 'psi', meia: 1, alvos: 1, c: ['esquecido', 1], rec: 4, magia: 1 }],
  ouro: '4d10' });
C.monstro('n_zaida', { n: 'Zaida Ferrete', tipo: 'humanoide', nd: '4', ca: 16, pv: 70, m: [2, 3, 2, 1, 1, 3], chefe: 1, multi: ['Chicote de Vidro', 'Chicote de Vidro'],
  ac: [{ n: 'Chicote de Vidro', a: 6, d: '1d8+3', t: 'cort', c: ['contido', 1, 'for', 13] }, { n: 'Besta de Mão', a: 6, d: '1d6+3', t: 'perf', dist: 1 }], ouro: '6d10' });
C.monstro('n_rei_sal', { n: 'Ankaret, Rainha de Sal', tipo: 'morto-vivo', nd: '8', ca: 16, pv: 150, m: [4, 0, 4, 3, 3, 4], chefe: 1, lend: 1, vul: ['fogo'], res: ['cort', 'perf', 'cont'], imu: ['necro', 'ven'], cimu: ['envenenado', 'amedrontado', 'paralisado'],
  multi: ['Mão de Sal', 'Mão de Sal'],
  ac: [{ n: 'Mão de Sal', a: 8, d: '2d8+4', t: 'cont', x: [{ d: '2d6', t: 'necro' }] }, { n: 'Nome Esquecido', sv: 'sab', cd: 15, d: '4d8', t: 'psi', meia: 1, alvos: 99, rec: 5, c: ['amedrontado', 1], magia: 1 }],
  fases: [{ em: 0.5, txt: 'Ankaret grita o próprio nome, e as paredes de sal respondem com os nomes dos outros reis. Dois deles se levantam dos sarcófagos.', inv: [['mumia', 2]] }],
  ouro: '10d10', desc: 'A mais velha dos reis que alguém mandou esquecer.' });
C.monstro('n_vigia_estante', { n: 'Vigia das Estantes', tipo: 'constructo', nd: '4', ca: 15, pv: 62, m: [3, 1, 3, -3, 1, -5], imu: ['ven', 'psi'], vul: ['cont'], cimu: ['envenenado', 'amedrontado', 'dominado'],
  multi: ['Braço de Vidro', 'Braço de Vidro'],
  ac: [{ n: 'Braço de Vidro', a: 6, d: '1d10+3', t: 'cort' }], ouro: '0', desc: 'Um gnomo de vidro, do tamanho de um homem, que conta corações e frascos.' });

C.item('n_frasco_nadia', { n: 'Frasco: Noite de Febre', k: 'chave', $: 0, desc: 'Etiqueta: "Colo de mãe. Mão na testa. O filho, Kadir, dormindo." Comprado no Bazar de Vidro.' });
C.item('n_frascos_polidoras', { n: 'Caixa de Frascos Roubados', k: 'chave', $: 0, desc: 'Trinta e nove lembranças arrancadas das mães do Bairro dos Polidores.' });
C.item('n_frasco_hesma', { n: 'Frasco Lacrado: Hesma', k: 'chave', $: 0, desc: 'Um frasco de cera preta de uma prateleira que não devia existir. Etiqueta: "Hesma. Não catalogar."' });
C.item('n_frasco_yasmin', { n: 'Frasco: Yasmin, Filha de Hesma', k: 'chave', $: 0, desc: 'Cera preta, etiqueta escrita à mão: "Sobrevivente. Tributo integral." Dentro, uma vida inteira.' });
C.item('n_coroa_sal', { n: 'Diadema de Sal', k: 'acessorio', sv: 1, vantPer: ['historia'], magico: 1, $: 1500, desc: 'Diadema de uma rainha esquecida. +1 nas salvaguardas e vantagem em História.' });
C.item('n_lampada_leitor', { n: 'Lâmpada de Leitor', k: 'acessorio', vantPer: ['investigacao', 'arcanismo'], magico: 1, $: 800, desc: 'Lâmpada de vidro do Arquivo de Areia. Vantagem em Investigação e Arcanismo.' });
C.efeito('n_portador_nomes', { n: 'Portador de Nomes', d: 'Você carrega os nomes de reis que ninguém lembra. Vantagem em História e +1 em salvaguardas de Inteligência.', vantPer: ['historia'], svAtr: { int: 1 } });

/* ---------- Missões ---------- */
C.missao('n_maes', {
  n: 'Lembranças de Mãe', tipo: 'secundaria', reg: 'sahrim', nv: 5, grupo: 'qualquer',
  desc: 'No Bazar de Vidro vendem lembranças de mães. Alguém as arranca de mulheres vivas do Bairro dos Polidores.',
  etapas: ['Ouvir o menino que procura a mãe no Bazar de Vidro, em Mil Espelhos.', 'Descobrir quem arranca lembranças das mães do Bairro dos Polidores.', 'Invadir o depósito do extrator.', 'Levar as lembranças roubadas ao Oásis dos Vazios.']
});
C.missao('n_reis', {
  n: 'Os Reis Apagados', tipo: 'secundaria', reg: 'sahrim', nv: 9, grupo: 'qualquer',
  desc: 'Nos Túmulos de Sal, reis que ninguém lembra oferecem um pacto: lembrem os nossos nomes, e lembraremos os seus.',
  etapas: ['Ouvir o Vazio que recita nomes no Oásis dos Vazios.', 'Descer aos Túmulos de Sal.', 'Chegar à câmara dos reis.', 'Aceitar, recusar ou virar o pacto dos reis.', 'Gravar os nomes dos reis nos espelhos de Mil Espelhos.']
});
C.missao('n_oasis', {
  n: 'O Cerco do Poço Sem Nome', tipo: 'secundaria', reg: 'sahrim', nv: 6, grupo: 'qualquer',
  desc: 'A Corrente de Vidro vem buscar os Vazios do oásis com uma carta de posse. É preciso segurar o poço até a tempestade.',
  etapas: ['Ouvir Ahmar n’O Poço Sem Nome, no Oásis dos Vazios.', 'Preparar o oásis antes que a Corrente de Vidro chegue.', 'Segurar o poço durante a noite.', 'Decidir o que fazer com Zaida Ferrete e a carta de posse.']
});
C.missao('n_arquivo', {
  n: 'Um Frasco na Estante Errada', tipo: 'secundaria', reg: 'sahrim', nv: 8, grupo: 'solo',
  desc: 'Uma Vazia entrou nas estantes seladas do Arquivo de Areia para procurar a si mesma. Lá dentro só entra um leitor, e só sai um frasco.',
  etapas: ['Ouvir o pedido no Oásis dos Vazios.', 'Falar com o arquivista no balcão do Arquivo de Areia.', 'Entrar sozinho nas estantes seladas.', 'Voltar ao Oásis dos Vazios com o que saiu das estantes.']
});

/* ---------- Ganchos ---------- */
C.acao('mil_espelhos', { t: 'Falar com o menino parado diante da banca de frascos', cena: 'n_maes_bazar', missao: 'n_maes', ico: 'fala',
  se: { ou: [{ missao: 'n_maes', estado: 'nova' }, { missao: 'n_maes', etapa: 0 }] } });
C.acao('mil_espelhos', { t: 'Procurar quem arranca lembranças no Bairro dos Polidores', cena: 'n_maes_rastro', missao: 'n_maes', ico: 'olho',
  se: [{ missao: 'n_maes', estado: 'ativa' }, { missao: 'n_maes', etapa: 1 }] });
C.acao('mil_espelhos', { t: 'Invadir o depósito do extrator', cena: 'n_maes_deposito', missao: 'n_maes', ico: 'luta',
  se: [{ missao: 'n_maes', estado: 'ativa' }, { missao: 'n_maes', etapa: 2 }] });
C.acao('oasis_vazios', { t: 'Levar as lembranças roubadas a Kadir e à mãe', cena: 'n_maes_oasis', missao: 'n_maes', ico: 'mao',
  se: [{ missao: 'n_maes', estado: 'ativa' }, { missao: 'n_maes', etapa: 3 }] });

C.acao('oasis_vazios', { t: 'Escutar o velho que recita nomes', cena: 'n_reis_vazio', missao: 'n_reis', ico: 'fala',
  se: [{ ou: [{ missao: 'n_reis', estado: 'nova' }, { missao: 'n_reis', etapa: 0 }] }, { nivel: 7 }] });
C.acao('tumulos_sal', { t: 'Descer pela escadaria de sal', cena: 'n_reis_descida', missao: 'n_reis', ico: 'porta',
  se: [{ missao: 'n_reis', estado: 'ativa' }, { missao: 'n_reis', etapa: 1 }] });
C.acao('tumulos_sal', { t: 'Entrar na câmara dos reis', cena: 'n_reis_camara', missao: 'n_reis', ico: 'coroa',
  se: [{ missao: 'n_reis', estado: 'ativa' }, { ou: [{ missao: 'n_reis', etapa: 2 }, { missao: 'n_reis', etapa: 3 }] }] });
C.acao('mil_espelhos', { t: 'Gravar os nomes dos reis nos espelhos da praça', cena: 'n_reis_gravar', missao: 'n_reis', ico: 'mao',
  se: [{ missao: 'n_reis', estado: 'ativa' }, { missao: 'n_reis', etapa: 4 }] });

C.acao('oasis_vazios', { t: 'Falar com o estalajadeiro d’O Poço Sem Nome', cena: 'n_oasis_ahmar', missao: 'n_oasis', ico: 'fala',
  se: { ou: [{ missao: 'n_oasis', estado: 'nova' }, { missao: 'n_oasis', etapa: 0 }] } });
C.acao('oasis_vazios', { t: 'Preparar o oásis para a Corrente de Vidro', cena: 'n_oasis_preparo', missao: 'n_oasis', ico: 'mao',
  se: [{ missao: 'n_oasis', estado: 'ativa' }, { missao: 'n_oasis', etapa: 1 }] });
C.acao('oasis_vazios', { t: 'Segurar o poço', cena: 'n_oasis_noite', missao: 'n_oasis', ico: 'luta',
  se: [{ missao: 'n_oasis', estado: 'ativa' }, { missao: 'n_oasis', etapa: 2 }] });
C.acao('oasis_vazios', { t: 'Ver o que a tempestade deixou', cena: 'n_oasis_amanhecer', missao: 'n_oasis', ico: 'olho',
  se: [{ missao: 'n_oasis', estado: 'ativa' }, { missao: 'n_oasis', etapa: 3 }] });

C.acao('oasis_vazios', { t: 'Ouvir quem procura uma Vazia que entrou no Arquivo', cena: 'n_arquivo_pedido', ico: 'fala',
  se: { ou: [{ missao: 'n_arquivo', estado: 'nova' }, { missao: 'n_arquivo', etapa: 0 }] } });
C.acao('arquivo_areia', { t: 'Pedir leitura no balcão do Arquivo', cena: 'n_arquivo_balcao', ico: 'fala',
  se: [{ missao: 'n_arquivo', estado: 'ativa' }, { missao: 'n_arquivo', etapa: 1 }] });
C.acao('arquivo_areia', { t: 'Entrar sozinho nas estantes seladas', cena: 'n_arquivo_estantes', missao: 'n_arquivo', ico: 'porta', solo: true,
  se: [{ missao: 'n_arquivo', estado: 'ativa' }, { missao: 'n_arquivo', etapa: 2 }] });
C.acao('oasis_vazios', { t: 'Voltar com o que saiu das estantes', cena: 'n_arquivo_volta', ico: 'mao',
  se: [{ missao: 'n_arquivo', estado: 'ativa' }, { missao: 'n_arquivo', etapa: 3 }] });

C.rumor({ reg: 'sahrim', txt: 'No Bazar de Vidro vendem frascos de colo de mãe. Um menino de dez anos fica na frente da banca o dia inteiro, olhando um deles, sem chorar, porque chorar em público é proibido.', missao: 'n_maes', se: { missao: 'n_maes', estado: 'nova' } });
C.rumor({ reg: 'sahrim', txt: 'No Oásis dos Vazios tem um velho que recita nomes de reis que ninguém conhece. A guarda dos espelhos já tentou fazer ele parar. Ele não lembra de parar.', missao: 'n_reis', se: [{ missao: 'n_reis', estado: 'nova' }, { nivel: 7 }] });
C.rumor({ reg: 'sahrim', txt: 'A Corrente de Vidro vem buscar os Vazios do oásis com uma carta de posse. Pela lei, quem não tem nome não tem dono. Ahmar, do Poço Sem Nome, procura quem segure o poço por uma noite.', missao: 'n_oasis', se: { missao: 'n_oasis', estado: 'nova' } });
C.rumor({ reg: 'sahrim', txt: 'Nas estantes seladas do Arquivo de Areia só entra um leitor por vez. Uma Vazia entrou lá para procurar a si mesma e não saiu. Os gnomos dizem que ela está sendo bem guardada.', missao: 'n_arquivo', descobre: 'arquivo_areia', se: { missao: 'n_arquivo', estado: 'nova' } });
C.rumor({ reg: 'sahrim', txt: 'Nas paredes de Mil Espelhos alguém escreveu um nome que não existe: Hesma. A guarda raspa de manhã. À noite, aparece de novo, em outra parede.', se: { flag: 'n_arquivo_hesma' } });
C.rumor({ reg: 'sahrim', txt: 'Apareceram nomes de reis gravados nos espelhos da praça de Mil Espelhos. Ninguém sabe quem eram. Os velhos dizem que sabiam, e esqueceram, e que isso é pior.', se: { flag: 'n_reis_gravados' } });
C.rumor({ reg: 'sahrim', txt: 'Dizem que o Sem Rosto caiu. Desde então, os espelhos das ruas mostram coisas que ninguém pagou, e alguns frascos do Bazar amanheceram vazios. Ninguém sabe se uma coisa tem a ver com a outra.', se: { imp: 'memoria', v: 'morto' } });

/* =====================================================================
   LEMBRANÇAS DE MÃE (n_maes) — investigação de crime, Mil Espelhos
   ===================================================================== */
C.cena('n_maes_bazar', {
  t: 'Colo de Mãe, Quatro Peças',
  nos: {
    ini: {
      txt: [
        'O Bazar de Vidro de Mil Espelhos vende de tudo que brilha. Numa banca forrada de veludo, frascos do tamanho de um dedo, cada um com uma etiqueta caprichada: "Colo de mãe." "Canção de ninar, voz grave." "Mão na testa, noite de febre." Quatro peças cada. Quem compra cheira o frasco e chora escondido, porque em Mil Espelhos chorar em público é desperdício e dá multa.',
        'Na frente da banca, um menino de uns dez anos olha para um frasco só, sem piscar. Quando percebe {voces}, aponta a etiqueta com o dedo sujo.',
        '"Noite de febre. A mão na testa. O filho, Kadir, dormindo no colo." — Kadir sou eu — diz o menino. — Isso é da minha mãe.'
      ],
      op: [
        { t: 'Perguntar o que aconteceu com a mãe dele', ir: 'kadir' },
        { t: 'Perguntar à vendedora de onde vem o frasco', ir: 'safira' }
      ]
    },
    kadir: {
      txt: [
        '— Ela sumiu faz oito dias — diz Kadir. — Eu achei ela no Oásis dos Vazios. Ela estava bem. Penteada. Mas não sabia meu nome. Eu disse. Ela disse que era um nome bonito.',
        '— Agora eu vou lá toda manhã e digo de novo. Ela gosta de ouvir. Mas no outro dia esquece. — Ele não chora. Aperta os olhos com força até a vontade passar. — Alguém tirou ela de dentro dela e vendeu aqui.'
      ],
      op: [
        { t: 'Prometer descobrir quem fez isso', fx: [{ missao: 'n_maes', etapa: 0 }, { missao: 'n_maes', etapa: 1 }], ir: 'promessa' },
        { t: 'Comprar o frasco para ele (40 po)', se: [{ ouro: 40 }, { semFlag: 'n_maes_comprou' }], fx: [{ ouro: -40 }, { item: 'n_frasco_nadia' }, { flag: 'n_maes_comprou' }], ir: 'comprou' },
        { t: 'Perguntar à vendedora de onde vem o frasco', ir: 'safira' }
      ]
    },
    comprou: {
      txt: 'A vendedora embrulha o frasco num papel de seda, sem pressa, e cobra dez vezes o preço da etiqueta, porque viu o menino. Kadir segura o embrulho com as duas mãos e não abre. — Não é para mim — diz. — É para quando ela puder.',
      op: [
        { t: 'Deixar Kadir segurar o embrulho do jeito dele', ir: 'kadir' },
        { t: 'Olhar a vendedora até ela desviar os olhos', ir: 'kadir' }
      ]
    },
    safira: {
      txt: [
        'Dona Safira, a vendedora, sorri para {voces} como quem sorri para clientes. — Tudo legal, tudo com selo. Lembrança de mãe é o que mais sai. Gente que pagou tributo demais quer lembrar como é ser amada, e quem pode, paga.',
        '— De onde vem? De quem tem para vender, ora.'
      ],
      op: [
        { t: 'Fazê-la dizer o nome do fornecedor', teste: { per: 'intimidacao', cd: 13 }, ok: 'velado', falha: 'safira_cala' },
        { t: 'Fingir ser comprador grande, interessado em fornecimento', teste: { per: 'enganacao', cd: 13 }, ok: 'velado', falha: 'safira_cala' }
      ]
    },
    velado: {
      txt: 'Safira baixa a voz. — Um homem de véu. Ex-escriba do Tributo, dizem, desses que sabem fazer o rito. Chamam de Velado. Entrega toda semana, sempre lembrança boa, sempre de mãe. Mora para os lados do Bairro dos Polidores. Eu não pergunto mais nada, e ninguém devia.',
      fx: [{ flag: 'n_maes_velado' }, { missao: 'n_maes', etapa: 0 }, { missao: 'n_maes', etapa: 1 }],
      op: [
        { t: 'Sair do Bazar sem olhar para trás', ir: 'promessa' },
        { t: 'Avisar Safira que vão voltar para conferir as etiquetas', ir: 'promessa' }
      ]
    },
    safira_cala: {
      txt: 'Safira chama um guarda dos espelhos com um gesto discreto. O guarda fica parado perto da banca, olhando fixo até a conversa acabar. Mas Kadir sabe onde a mãe morava: no Bairro dos Polidores.',
      fx: [{ missao: 'n_maes', etapa: 0 }, { missao: 'n_maes', etapa: 1 }],
      op: [
        { t: 'Ir embora antes que o guarda se mexa', ir: 'promessa' },
        { t: 'Encarar o guarda de volta', ir: 'promessa' }
      ]
    },
    promessa: {
      txt: 'Kadir segura a manga de {lider} com força. — A minha mãe se chama Nadia. Nadia Polidora. Polia os espelhos da rua do Tributo. Se acharem quem foi, digam o nome dela para ele. Quero que ele saiba de quem tirou.',
      op: [
        { t: 'Prometer dizer o nome de Nadia a quem fez isso', fim: true },
        { t: 'Soltar a mão de Kadir com cuidado e seguir para o Bairro dos Polidores', fim: true },
        { t: 'Dar a Kadir umas moedas para comer (2 po)', se: { ouro: 2 }, fx: [{ ouro: -2 }, { rep: 'povo', v: 1 }], fim: true }
      ]
    }
  }
});

C.cena('n_maes_rastro', {
  t: 'O Bairro dos Polidores',
  nos: {
    ini: {
      txt: 'O Bairro dos Polidores fica atrás das avenidas de vidro: casas baixas de tijolo, onde mora quem passa o dia esfregando a cidade para ela brilhar. As mulheres trabalham de joelhos. As crianças, também.',
      op: [
        { t: 'Andar pelo bairro de cabeça baixa, como quem trabalha', ir: 'meio' },
        { t: 'Reparar nas portas que se fecham à passagem de estranhos', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'Em algum lugar do bairro, alguém está preparando chá para a próxima mãe.',
      op: [
        { t: 'Conversar com as famílias das mulheres que sumiram', se: { semFlag: 'n_maes_t_familias' }, fx: [{ flag: 'n_maes_t_familias' }], teste: { per: 'intuicao', cd: 13 }, ok: 'familias', falha: 'familias_falha' },
        { t: 'Perguntar no Escritório do Tributo por um escriba expulso', se: { semFlag: 'n_maes_t_tributo' }, fx: [{ flag: 'n_maes_t_tributo' }], teste: { per: 'investigacao', cd: 14 }, ok: 'tributo', falha: 'tributo_falha' },
        { t: '[Erudito dos Espelhos] Consultar os registros de escribas pelo nome da guilda', se: [{ antecedente: 'erudito' }, { semFlag: 'n_maes_p_tributo' }], ir: 'tributo' },
        { t: 'Seguir o menino que entrega frascos ao Bazar', se: { semFlag: 'n_maes_t_seguir' }, fx: [{ flag: 'n_maes_t_seguir' }], teste: { per: 'furtividade', cd: 14 }, ok: 'seguir', falha: 'seguir_falha' },
        { t: 'Invadir o depósito do extrator', se: { cont: ['n_maes_pistas', '>=', 2] }, mostrar: 'Ainda não se sabe onde ele trabalha. Sigam pelo menos duas pistas.', fx: [{ missao: 'n_maes', etapa: 2 }], cena: 'n_maes_deposito' },
        { t: 'Voltar depois', fim: true },
        { t: 'Tomar um chá numa banca do bairro e recuperar o fôlego', descanso: 'curto' }
      ]
    },
    familias: {
      txt: [
        'Cinco mulheres em um mês. Todas mães de criança pequena, todas pobres, todas polidoras. Todas voltaram, de um jeito ou de outro: penteadas, limpas, gentis, sem saber o nome dos filhos. Uma delas foi encontrada sentada na beira do Oásis dos Vazios, cantando uma canção que não lembrava de onde vinha.',
        'Uma sexta mulher escapou. Lembra de um homem de véu que oferecia trabalho bem pago, de uma xícara de chá de lótus, e de uma sala cheia de espelhos virados uns para os outros. Lembra de um cheiro de areia molhada. — Perto do canal velho — diz. — Onde lavam areia para fazer vidro.'
      ],
      fx: [{ soma: 'n_maes_pistas', v: 1 }],
      op: [
        { t: 'Agradecer à mulher que escapou', ir: 'meio' },
        { t: 'Prometer que ela não vai precisar fugir de novo', ir: 'meio' }
      ]
    },
    familias_falha: {
      txt: 'As portas se fecham antes das perguntas. No Bairro dos Polidores, ninguém confia em quem chega bem vestido: os que chegam bem vestidos costumam vir cobrar.',
      op: [
        { t: 'Deixar as portas fechadas', ir: 'meio' },
        { t: 'Deixar uma moeda na soleira da última casa (1 po)', se: { ouro: 1 }, fx: [{ ouro: -1 }], ir: 'meio' },
        { t: 'Tirar o casaco bom antes de tentar outra rua', ir: 'meio' }
      ]
    },
    tributo: {
      txt: [
        'No Escritório do Tributo, um escriba de luvas brancas confirma, depois de muita insistência: Iskar Velado, expulso há dois anos por excesso de zelo. Colhia mais do que a cota. Dizia que o Império desperdiçava lembranças boas com gente que não sabia usá-las.',
        '— Ele sabe fazer o rito sem selo — diz o escriba, quase com admiração. — O rito é simples. O selo é que é difícil.'
      ],
      fx: [{ soma: 'n_maes_pistas', v: 1 }, { flag: 'n_maes_p_tributo' }],
      op: [
        { t: 'Guardar o nome de Iskar Velado', ir: 'meio' },
        { t: 'Perguntar ao escriba se ele também sabe o rito', ir: 'meio' }
      ]
    },
    tributo_falha: {
      txt: 'O escriba de luvas brancas pede o preenchimento de um formulário de consulta em três vias, com prazo de resposta de quarenta dias. Mil Espelhos tem burocracia para esquecer qualquer coisa.',
      op: [
        { t: 'Deixar o formulário em cima do balcão', ir: 'meio' },
        { t: 'Preencher as três vias mesmo assim, por teimosia', ir: 'meio' }
      ]
    },
    seguir: {
      txt: 'O menino de entregas atravessa o bairro com uma caixa de madeira nas costas, para numa casa de lavar areia, perto do canal velho, bate três vezes e entra. Lá de dentro vem um reflexo de lamparina batendo em muitos espelhos ao mesmo tempo.',
      fx: [{ soma: 'n_maes_pistas', v: 1 }],
      op: [
        { t: 'Guardar o caminho até a casa de lavar areia', ir: 'meio' },
        { t: 'Esperar um pouco para ver quem sai', ir: 'meio' }
      ]
    },
    seguir_falha: {
      txt: 'O menino percebe {voces} na terceira esquina, larga a caixa e some. Na caixa, só frascos vazios, esperando.',
      op: [
        { t: 'Deixar a caixa onde está', ir: 'meio' },
        { t: 'Contar os frascos vazios da caixa', ir: 'meio' }
      ]
    }
  }
});

C.cena('n_maes_deposito', {
  t: 'A Sala dos Espelhos Virados',
  nos: {
    ini: {
      txt: [
        'A casa de lavar areia, perto do canal velho, tem cheiro de areia molhada e de chá de lótus. Lá dentro, uma sala redonda com doze espelhos virados uns para os outros, e uma mesa no meio.',
        'Na mesa está deitada uma mulher jovem, de olhos abertos, sorrindo para o teto. Um homem de véu fino sobre o rosto segura um frasco aberto perto da boca dela. Sai da boca dela um fio de luz quente, cor de mel, que entra no frasco. Ela está esquecendo, agora.',
        'Quatro homens de faca se levantam dos cantos.'
      ],
      op: [
        { t: 'Quebrar o círculo de espelhos sem machucar a mulher', teste: { per: 'arcanismo', cd: 14 }, ok: 'circulo_ok', falha: 'circulo_falha' },
        { t: 'Atacar antes que ele termine', luta: { inim: [['n_iskar', 1], ['bandido', 3], ['reflexo', 1]], ok: 'vitoria', titulo: 'O Extrator' } }
      ]
    },
    circulo_ok: {
      txt: 'Um espelho girado na hora certa, um ângulo quebrado, e o fio de luz volta para a boca da mulher como água descendo por um ralo ao contrário. Ela pisca e começa a gritar. Iskar Velado tira o véu, e por baixo dele tem um rosto muito comum.',
      fx: [{ flag: 'n_maes_salvou_mulher' }],
      op: [{ t: 'Lutar', luta: { inim: [['n_iskar', 1], ['bandido', 3], ['reflexo', 1]], ok: 'vitoria', titulo: 'O Extrator' } }, { t: 'Gritar para a mulher correr e só então lutar', luta: { inim: [['n_iskar', 1], ['bandido', 3], ['reflexo', 1]], ok: 'vitoria', titulo: 'O Extrator' } }]
    },
    circulo_falha: {
      txt: 'Um espelho cai e se parte, e o fio de luz se rompe no meio. Metade volta para a mulher, metade se perde no ar como fumaça doce. Ela vai lembrar de alguma coisa. Não de tudo.',
      op: [{ t: 'Lutar', luta: { inim: [['n_iskar', 1], ['bandido', 3], ['reflexo', 1]], ok: 'vitoria', titulo: 'O Extrator' } }, { t: 'Ir direto para Iskar, sem olhar para os capangas', luta: { inim: [['n_iskar', 1], ['bandido', 3], ['reflexo', 1]], ok: 'vitoria', titulo: 'O Extrator' } }]
    },
    vitoria: {
      txt: [
        'Iskar Velado está de joelhos entre cacos de espelho, com sangue escorrendo da testa para dentro do véu caído. Não pede perdão. Explica, como se explica a uma criança.',
        '— Eu faço o que o Império faz, mais barato. O Tributo leva um ano de cada um a cada década, e joga na estante. Eu levo só o que vende. Lembrança de mãe não serve para nada a uma polidora: ela vai esquecer mesmo, de cansaço. Para quem compra, é a única coisa boa que vai sentir no ano.',
        'Nas prateleiras dos fundos, trinta e nove frascos com etiquetas de letra caprichada. E um livro de contas.'
      ],
      op: [
        { t: 'Examinar o livro de contas', ir: 'livro' },
        { t: 'Mandar Iskar calar a boca e abrir o livro', ir: 'livro' }
      ]
    },
    livro: {
      txt: [
        'Vendas ao Bazar de Vidro, semana a semana. E vendas maiores, a cada lua, a um comprador só, com recibo carimbado: o selo do Arquivo de Areia, uma ampulheta com uma chave. "Excedente para preservação. Lembranças de menor valor comercial. Pagas a peso."',
        'Na lista do último recibo: "N. Polidora, mãe de K. Nascimento do filho, primeira palavra, primeiros passos. Catalogado." O resto de Nadia já está nas estantes do Arquivo.'
      ],
      fx: [{ flag: 'n_maes_recibo' }, { descobre: 'arquivo_areia' }, { item: 'n_frascos_polidoras' }],
      op: [
        { t: 'Entregar Iskar à guarda dos espelhos', ir: 'guarda' },
        { t: 'Obrigar Iskar a dizer o nome de cada dona dos frascos', teste: { per: 'intimidacao', cd: 13 }, ok: 'nomes', falha: 'iskar_cala' },
        { t: 'Acabar com Iskar ali mesmo', fx: [{ flag: 'n_maes_iskar_morto' }, { trevas: 1, em: 'escolher' }], ir: 'morto' }
      ]
    },
    guarda: {
      txt: 'A guarda dos espelhos leva Iskar com educação. Roubo de lembrança, explica o capitão, é crime contra o Tributo: a pena é pagar o Tributo em dobro. Iskar vai ficar sem dez anos da própria vida, que vão para uma estante. Ele sai sorrindo. Sabe que vai esquecer o que fez, e acha isso justo.',
      fx: [{ flag: 'n_maes_iskar_preso' }, { rep: 'memoria', v: 1 }, { missao: 'n_maes', etapa: 3 }],
      op: [
        { t: 'Ir ao Oásis dos Vazios contar a Kadir', fim: true },
        { t: 'Ficar olhando a guarda levar Iskar até a última esquina', fim: true }
      ]
    },
    nomes: {
      txt: 'Iskar recita trinta e nove nomes de memória, um para cada frasco, com rua e número da casa. Ele lembra de todas. É o que dá mais nojo: ele lembra de todas. Depois disso, a guarda dos espelhos leva o que sobrou dele.',
      fx: [{ flag: 'n_maes_lista' }, { flag: 'n_maes_iskar_preso' }, { missao: 'n_maes', etapa: 3 }],
      op: [
        { t: 'Guardar a lista de nomes', fim: true },
        { t: 'Lavar as mãos no canal velho antes de ir', fim: true }
      ]
    },
    iskar_cala: {
      txt: 'Iskar ri. — Eu já esqueci. Esqueço de propósito: é mais limpo. — Pode ser mentira. Não há como saber. A guarda dos espelhos o leva assim mesmo.',
      fx: [{ flag: 'n_maes_iskar_preso' }, { missao: 'n_maes', etapa: 3 }],
      op: [
        { t: 'Deixar a guarda levá-lo', fim: true },
        { t: 'Virar os espelhos para a parede antes de sair', fim: true }
      ]
    },
    morto: {
      txt: 'Iskar morre entre os espelhos virados, e por um instante cada um deles mostra uma mulher diferente olhando para o corpo. Depois mostram só a sala. Kadir está esperando no Oásis dos Vazios.',
      fx: [{ missao: 'n_maes', etapa: 3 }],
      op: [
        { t: 'Ir até Kadir, no Oásis dos Vazios', fim: true },
        { t: 'Cobrir o rosto de Iskar com o véu dele', fim: true }
      ]
    }
  }
});

C.cena('n_maes_oasis', {
  t: 'Um Nome Bonito',
  nos: {
    ini: {
      txt: [
        'No Oásis dos Vazios, Nadia Polidora está sentada na beira do poço, penteando o cabelo de outra Vazia com os dedos, devagar. Kadir está ao lado dela. Quando vê {voces}, levanta tão rápido que quase cai.',
        '— Nadia — diz ele para a mãe. — Eu sou o Kadir. — Ela sorri. — Que nome bonito.'
      ],
      extra: [{ se: { imp: 'memoria', v: 'morto' }, txt: 'Os frascos na caixa parecem mais baços do que antes, como se a luz dentro deles cansasse. Desde que o Sem Rosto caiu, dizem, lembrança engarrafada não dura como durava.' }],
      op: [
        { t: 'Dar a Nadia o frasco comprado no Bazar', se: { item: 'n_frasco_nadia' }, fx: [{ tira: 'n_frasco_nadia' }, { flag: 'n_maes_nadia_febre' }], ir: 'febre' },
        { t: 'Procurar entre os trinta e nove frascos os que são de Nadia', ir: 'procura' },
        { t: 'Dizer a Nadia o nome do filho mais uma vez', ir: 'procura' }
      ]
    },
    febre: {
      txt: [
        'Nadia abre o frasco e respira. O fio de luz cor de mel entra pela boca dela. Ela fica imóvel. Depois põe a mão na testa de Kadir, sem saber por quê, como se ele tivesse febre.',
        '— Você dormia no meu colo — diz, devagar. — Numa noite quente. Eu achei que você ia morrer. — Ela não lembra o nome dele. Mas lembra que ele é dela.'
      ],
      op: [
        { t: 'Deixar os dois quietos um momento', ir: 'procura' },
        { t: 'Abrir a caixa de frascos', ir: 'procura' }
      ]
    },
    procura: {
      txt: [
        'Na caixa, só há mais um frasco com as iniciais dela: "Mãos na água do canal, rindo." Pequeno. É o que sobrou de Nadia na casa de Iskar. O nascimento, a primeira palavra, os primeiros passos foram vendidos ao Arquivo de Areia, catalogados, guardados em alguma estante selada.',
        'Os outros trinta e oito frascos são de outras mães do Bairro dos Polidores.'
      ],
      op: [
        { t: 'Dar a Nadia o frasco pequeno', fx: [{ flag: 'n_maes_nadia_parcial' }], ir: 'nadia' },
        { t: 'Pôr o frasco na mão de Kadir, para ele dar à mãe', fx: [{ flag: 'n_maes_nadia_parcial' }], ir: 'nadia' }
      ]
    },
    nadia: {
      txt: 'Nadia respira o frasco pequeno e ri, de repente, um riso de canal, de água fria, de juventude. Depois olha para Kadir e diz o nome dele. Errado, primeiro. Depois certo. Kadir não chora. Aperta os olhos com força. Não adianta.',
      op: [
        { t: 'Devolver os outros frascos às famílias do Bairro dos Polidores', se: { flag: 'n_maes_lista' }, ir: 'devolve' },
        { t: 'Procurar as donas dos outros frascos sem saber os nomes', se: { semFlag: 'n_maes_lista' }, teste: { per: 'investigacao', cd: 14 }, ok: 'devolve', falha: 'devolve_parte' },
        { t: 'Vender os frascos ao Bazar de Vidro', ir: 'vende' },
        { t: 'Entregar os frascos ao Arquivo de Areia, para preservação', ir: 'arquivo' },
        { t: 'Quebrar os frascos no oásis e deixar as lembranças soltas', ir: 'quebra' }
      ]
    },
    devolve: {
      txt: [
        'Leva dias. Casa por casa no Bairro dos Polidores, frasco por frasco, mãe por mãe. Algumas lembram dos filhos e choram trancadas, para não pagar multa. Uma não quer de volta: diz que estava mais feliz sem. Os filhos dela ficam com o frasco, por via das dúvidas.',
        'Na última casa, uma mulher oferece a {lider} a única coisa que tem: um caco de espelho polido até ficar perfeito. Não tem valor nenhum. É tudo.'
      ],
      fx: [{ flag: 'n_maes_devolvidos' }, { tira: 'n_frascos_polidoras' }, { dias: 2 }, { rep: 'povo', v: 2 }, { rep: 'memoria', v: -1 }],
      op: [
        { t: 'Guardar o caco de espelho', ir: 'fim' },
        { t: 'Recusar o presente, com gentileza', ir: 'fim' }
      ]
    },
    devolve_parte: {
      txt: 'Sem os nomes, só dá para achar metade das donas. As outras lembranças ficam numa caixa na estalagem do oásis, com um bilhete: "Se você é polidora e esqueceu um filho, procure aqui." Toda semana, alguém vem olhar.',
      fx: [{ flag: 'n_maes_devolvidos' }, { tira: 'n_frascos_polidoras' }, { dias: 2 }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Escrever o bilhete com letra caprichada', ir: 'fim' },
        { t: 'Deixar a caixa aos cuidados do estalajadeiro', ir: 'fim' }
      ]
    },
    vende: {
      txt: 'Dona Safira paga trezentas peças pela caixa inteira, sem pechinchar. Na semana seguinte, a banca do Bazar tem trinta e oito frascos novos com etiquetas caprichadas. Colo de mãe, quatro peças. Alguém compra todos antes do meio-dia.',
      fx: [{ flag: 'n_maes_vendidos' }, { tira: 'n_frascos_polidoras' }, { ouro: 300 }, { trevas: 2, em: 'todos' }],
      op: [
        { t: 'Contar o ouro', ir: 'fim' },
        { t: 'Não passar mais na frente da banca', ir: 'fim' }
      ]
    },
    arquivo: {
      txt: 'Os gnomos do Arquivo de Areia recebem a caixa com luvas e gratidão sincera. Pagam cento e cinquenta peças, a peso, e prometem catalogar tudo com cuidado. As lembranças vão ficar guardadas para sempre, intactas, longe de quem as perdeu. O arquivista anota o nome de {lider} como amigo da casa.',
      fx: [{ flag: 'n_maes_arquivo_amigo' }, { tira: 'n_frascos_polidoras' }, { ouro: 150 }, { rep: 'memoria', v: 1 }],
      op: [
        { t: 'Assinar o livro de amigos da casa', ir: 'fim' },
        { t: 'Perguntar quando as donas poderão ver as lembranças', ir: 'fim' }
      ]
    },
    quebra: {
      txt: [
        'Os frascos se partem na pedra da beira do poço, um depois do outro. Os fios de luz cor de mel sobem, se misturam e descem sobre o oásis como uma chuva que não molha.',
        'Os Vazios levantam a cabeça. Uma velha começa a cantar uma canção de ninar que nunca foi dela. Um homem segura a própria mão como se fosse a de um filho. Por uma noite, o Oásis dos Vazios lembra de ser amado, todo mundo um pouco, ninguém de verdade. De manhã, esquecem de novo. Quase todos.'
      ],
      fx: [{ flag: 'n_maes_quebrados' }, { tira: 'n_frascos_polidoras' }, { rep: 'povo', v: 1 }, { rep: 'memoria', v: -1 }],
      op: [
        { t: 'Ficar acordado olhando o oásis', ir: 'fim' },
        { t: 'Dormir no meio dos Vazios', ir: 'fim' }
      ]
    },
    fim: {
      txt: 'Kadir segura a mão da mãe. Ela deixa. — O resto dela está no Arquivo de Areia — diz ele, olhando para {lider}. — Eu sei que está. Um dia eu vou lá buscar.',
      fx: [{ xp: 500 }, { missao: 'n_maes', fim: 'concluida' }],
      op: [
        { t: 'Dizer a Kadir que o Arquivo é longe e perigoso', fim: true },
        { t: 'Deixar mãe e filho em paz', fim: true },
        { t: 'Prometer a Kadir que um dia vão juntos', fim: true }
      ]
    }
  }
});

/* =====================================================================
   OS REIS APAGADOS (n_reis) — pacto com algo antigo, Túmulos de Sal
   ===================================================================== */
C.cena('n_reis_vazio', {
  t: 'O Recitador',
  nos: {
    ini: {
      txt: [
        'Na sombra de uma palmeira do Oásis dos Vazios, um velho de olhos leitosos recita nomes, sem parar, com a cadência de quem reza. — Ankaret. Ser-Hapu. Nefri-Sabel. Ottaru, o Manco. Ankaret. Ser-Hapu. — Os outros Vazios passam por ele como se ele fosse o vento.',
        'Ninguém em Sahrim conhece esses nomes. Nenhum livro de Mil Espelhos os tem. E, no entanto, quando o velho diz "Ankaret", a areia em volta dos pés dele estremece.'
      ],
      op: [
        { t: 'Perguntar ao velho quem são', teste: { per: 'persuasao', cd: 14 }, ok: 'reis', falha: 'repete' },
        { t: 'Reconhecer os nomes de alguma história proibida', teste: { per: 'historia', cd: 17 }, ok: 'reis', falha: 'repete' },
        { t: 'Deixar o velho em paz', fim: true }
      ]
    },
    repete: {
      txt: 'O velho não responde. Só repete. Mas, na terceira volta, aponta com a mão trêmula para o leste, para além das Dunas de Vidro, onde o sal brilha no horizonte.',
      op: [
        { t: 'Olhar para o leste, onde o sal brilha', ir: 'reis' },
        { t: 'Repetir os nomes junto com ele', ir: 'reis' }
      ]
    },
    reis: {
      txt: [
        '— Eles me pediram — diz o velho, de repente, numa voz clara que não parece a dele. — Quando eu ainda tinha tudo, eu era guarda dos túmulos. Eles me pediram para lembrar. Eu dei tudo o resto ao Tributo. Meu nome, minha mulher, meu rosto. Isso eu não dei.',
        '— Túmulos de Sal. A leste. Eles esperam alguém que lembre. Estão ficando fracos de tanto ninguém lembrar. — Ele volta a recitar, como se nunca tivesse parado.'
      ],
      extra: [{ se: { sino: 4 }, txt: 'Antes de voltar à reza, o velho inclina a cabeça, como quem escuta um sino muito longe. — Eles têm pressa agora — diz. — Ouviram o dobre.' }],
      fx: [{ descobre: 'tumulos_sal' }, { missao: 'n_reis', etapa: 0 }, { missao: 'n_reis', etapa: 1 }],
      op: [
        { t: 'Partir para os Túmulos de Sal', fim: true },
        { t: 'Deixar água e pão ao lado do velho', fim: true }
      ]
    }
  }
});

C.cena('n_reis_descida', {
  t: 'A Escadaria de Sal',
  nos: {
    ini: {
      txt: [
        'A entrada dos Túmulos de Sal é um buraco quadrado no chão branco, tão liso que reflete o céu. A escadaria desce em espiral, talhada em sal puro. Nas paredes, havia inscrições. Foram raspadas com cuidado, letra por letra, por alguém que tinha muito tempo e nenhuma pressa.',
        'Quanto mais fundo, mais frio. O sal suga a umidade da boca, dos olhos, da pele. Nos degraus, pegadas antigas de sandália, todas descendo. Nenhuma subindo.'
      ],
      op: [
        { t: 'Descer com cuidado, procurando armadilhas', teste: { per: 'investigacao', cd: 15, quem: 'melhor' }, ok: 'salao', falha: 'armadilha' },
        { t: 'Descer depressa', ir: 'armadilha' }
      ]
    },
    armadilha: {
      txt: 'Um degrau cede. Do teto despenca uma cortina de sal grosso, afiado como vidro moído, que corta a pele e entra nos cortes. Arde como se cada ferida fosse temperada.',
      fx: [{ dano: '4d6', t: 'cort', em: 'todos' }],
      op: [
        { t: 'Sacudir o sal das feridas e seguir', ir: 'salao' },
        { t: 'Lavar os cortes com a água do cantil', ir: 'salao' }
      ]
    },
    salao: {
      txt: [
        'No fim da escadaria, um salão de colunas de sal, com sarcófagos de pé encostados nas paredes. São servos: carregadores, cozinheiras, tecelões, embalsamados em sal com as ferramentas na mão, para servir os reis do outro lado.',
        'Os sarcófagos se abrem quando {voces} passa{m}. Os servos saem devagar, com as ferramentas, porque o serviço deles é impedir que alguém incomode os reis.'
      ],
      op: [
        { t: 'Lutar contra os servos de sal', luta: { inim: [['mumia', 2], ['escaravelho', 3]], ok: 'porta', titulo: 'Os Servos do Sal' } },
        { t: '[Clérigo] Dizer aos servos que o serviço acabou', se: { classe: 'clerigo' }, teste: { per: 'religiao', cd: 16 }, ok: 'servos_param', falha: 'servos_lutam' },
        { t: 'Passar entre os servos sem tocar em nenhum', teste: { per: 'furtividade', cd: 16, quem: 'grupo' }, ok: 'porta', falha: 'servos_lutam' }
      ]
    },
    servos_param: {
      txt: 'Os servos param. Um por um, baixam as ferramentas e voltam para os sarcófagos, de costas, como servos saem de uma sala onde estão os senhores. Uma das cozinheiras, antes de fechar a tampa, olha para {ator} com olhos de sal, e parece agradecer.',
      fx: [{ flag: 'n_reis_servos_ouviram' }],
      op: [
        { t: 'Agradecer à cozinheira, baixinho', ir: 'porta' },
        { t: 'Seguir em silêncio até o fundo do salão', ir: 'porta' }
      ]
    },
    servos_lutam: {
      txt: 'A voz de {ator} ecoa no salão, e os servos não escutam: quem manda neles está mais adiante, e grita mais alto.',
      op: [{ t: 'Lutar', luta: { inim: [['mumia', 2], ['escaravelho', 3]], ok: 'porta', titulo: 'Os Servos do Sal' } }, { t: 'Recuar pela escadaria e voltar outra hora', fim: true }]
    },
    porta: {
      txt: 'No fundo do salão, uma porta de sal da altura de três homens, sem maçaneta nem fechadura. No centro dela, um único nome que ninguém conseguiu raspar, porque foi escrito por dentro: ANKARET.',
      fx: [{ missao: 'n_reis', etapa: 2 }],
      op: [{ t: 'Dizer o nome em voz alta', cena: 'n_reis_camara' }, { t: 'Voltar à superfície antes de dizer o nome', fim: true }]
    }
  }
});

C.cena('n_reis_camara', {
  t: 'Os Que Ninguém Lembra',
  nos: {
    ini: {
      txt: [
        'A porta se abre para dentro, com um som de areia escorrendo. A câmara é redonda e alta. Sete tronos de sal, em círculo. Em cada um, um rei embalsamado, coroado, de olhos fechados. A pele deles brilha como o chão de uma salina ao sol.',
        'Quando {voces} entra{m}, os sete abrem os olhos.',
        'Quem fala é a do trono mais alto, uma mulher magra de diadema fino. A voz dela é de sal raspando sal. — Eu sou Ankaret. Fomos reis de Sahrim antes de Sahrim ter este nome. Quem veio depois de nós mandou raspar os nossos nomes das paredes, dos livros, das bocas. Não nos matou: apagou. É pior.'
      ],
      extra: [{ se: { sino: 4 }, txt: '— Escutamos um dobre lá em cima — diz Ankaret. — Não sabemos o que é. Sabemos que tem pressa. Queremos ser lembrados antes que o silêncio chegue para todos.' }],
      op: [
        { t: 'Esperar que a rainha continue', ir: 'meio' },
        { t: 'Dizer aos reis o próprio nome, para que saibam com quem falam', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'Os sete reis esperam. O sal das paredes range baixinho, como se houvesse alguém do outro lado.',
      op: [
        { t: 'Perguntar o que eles querem', se: { semFlag: 'n_reis_t_pedido' }, fx: [{ flag: 'n_reis_t_pedido' }], ir: 'pedido' },
        { t: 'Perguntar quem os apagou', se: { semFlag: 'n_reis_t_quem' }, fx: [{ flag: 'n_reis_t_quem' }], ir: 'quem' },
        { t: 'Escutar o rangido das paredes', se: { semFlag: 'n_reis_t_paredes' }, fx: [{ flag: 'n_reis_t_paredes' }], teste: { per: 'percepcao', cd: 14 }, ok: 'paredes', falha: 'paredes_falha' },
        { t: 'Dar uma resposta aos reis', se: { flag: 'n_reis_t_pedido' }, mostrar: 'Primeiro é preciso saber o que eles querem.', fx: [{ missao: 'n_reis', etapa: 3 }], ir: 'decisao' },
        { t: 'Sentar no chão de sal e recuperar o fôlego', descanso: 'curto' },
        { t: 'Voltar à superfície por ora', fim: true }
      ]
    },
    pedido: {
      txt: [
        '— Nomes não lembrados enfraquecem — diz Ankaret. — Nós estamos acabando. Queremos voltar a ser ditos. Levem os nossos nomes para cima. Gravem nos espelhos da cidade nova, onde todo mundo passa. Digam em voz alta.',
        '— Em troca, quem aceitar leva o meu diadema, e carrega dentro de si os nossos nomes. Quem carrega um nome de rei não esquece mais nada. Nem quer.'
      ],
      op: [
        { t: 'Pensar no preço em silêncio', ir: 'meio' },
        { t: 'Perguntar se dói carregar um nome de rei', ir: 'meio' }
      ]
    },
    quem: {
      txt: [
        'Ankaret demora a responder. — Não sabemos o rosto dele — diz por fim. — Talvez não tenha rosto. Nós cobrávamos ouro e trigo. Ele cobra lembrança. Quem cobra lembrança não precisa de exército: o povo esquece sozinho que um dia foi outra coisa.',
        'Os outros seis reis repetem a última frase, um depois do outro, como um eco que demora a morrer.'
      ],
      op: [
        { t: 'Esperar o eco morrer', ir: 'meio' },
        { t: 'Não perguntar mais nada sobre isso', ir: 'meio' }
      ]
    },
    paredes: {
      txt: [
        'Atrás do sal das paredes, há gente. Centenas. Os servos que foram murados vivos com os reis, para servi-los para sempre. Não têm nome nenhum: os reis não deixaram que os nomes deles fossem escritos, porque servo não tem nome.',
        'Eles sussurram, todos juntos, uma frase só: — Esqueçam eles. Lembrem de nós.'
      ],
      fx: [{ flag: 'n_reis_servos' }],
      op: [
        { t: 'Pôr a mão na parede de sal', ir: 'meio' },
        { t: 'Fingir que não ouviu, diante dos reis', ir: 'meio' }
      ]
    },
    paredes_falha: {
      txt: 'É o sal. Só o sal, encolhendo no frio. Ou é o que {ator} prefere pensar.',
      op: [
        { t: 'Acreditar que é só o sal', ir: 'meio' },
        { t: 'Afastar-se da parede mesmo assim', ir: 'meio' }
      ]
    },
    decisao: {
      txt: 'Ankaret estende a mão de sal na direção de {voces}. No dedo dela, o diadema brilha como gelo.',
      op: [
        { t: 'Aceitar o pacto: levar os nomes dos reis para cima', ir: 'pacto' },
        { t: 'Virar o pacto: libertar os servos murados, contra os reis', se: { flag: 'n_reis_servos' }, ir: 'servos' },
        { t: 'Vender o lugar dos túmulos à guarda dos espelhos', ir: 'vende' },
        { t: 'Recusar e deixar os reis acabarem sozinhos', ir: 'recusa' }
      ]
    },
    pacto: {
      txt: [
        'Ankaret sorri, e o sal do rosto dela racha nos cantos da boca. Põe o diadema na mão de quem aceitou carregar os nomes. Os sete reis dizem os próprios nomes, um por um, e cada nome entra pelos ouvidos e fica, pesado, quente, impossível de esquecer.',
        '— Agora, os espelhos — diz a rainha. — Prometeram. Estamos ouvindo.'
      ],
      fx: [{ dom: 'n_portador_nomes', em: 'escolher' }, { item: 'n_coroa_sal' }, { flag: 'n_reis_pacto' }, { missao: 'n_reis', etapa: 4 }],
      op: [
        { t: 'Pôr o diadema na cabeça', ir: 'pacto_fim' },
        { t: 'Guardar o diadema na bolsa, sem olhar para ele', ir: 'pacto_fim' }
      ]
    },
    pacto_fim: {
      txt: 'Quando {voces} sobe{m} a escadaria de sal, atrás, nas paredes, os servos murados param de sussurrar. Talvez tenham desistido. Talvez estejam esperando para ver se alguém cumpre.',
      op: [
        { t: 'Subir até Mil Espelhos com os nomes', fim: true },
        { t: 'Olhar uma última vez para as paredes', fim: true }
      ]
    },
    servos: {
      txt: [
        '— Traidores — diz Ankaret, sem raiva, como quem constata. Os sete reis se levantam dos tronos ao mesmo tempo. O sal estala. A rainha arranca o diadema da própria testa e o crava no chão como uma faca.',
        'Atrás das paredes, os servos começam a bater. Querem sair.'
      ],
      op: [{ t: 'Lutar contra os reis', luta: { inim: [['n_rei_sal', 1], ['mumia', 2]], ok: 'servos_livres', titulo: 'Os Reis Apagados' } }, { t: 'Fugir pela porta de sal antes que os reis desçam dos tronos', fim: true }]
    },
    servos_livres: {
      txt: [
        'Ankaret cai do trono e se desfaz em sal grosso, que escorre pelos degraus como areia de ampulheta. Os outros reis desabam com ela. Nas paredes, as rachaduras se abrem, e de dentro saem corpos secos, de mãos dadas, que se deitam no chão da câmara um ao lado do outro e ficam quietos pela primeira vez em muitos séculos.',
        'Não há nomes para gravar em lugar nenhum. Ninguém vai lembrar deles. Mas eles também não servem mais ninguém. No chão, entre o sal, o diadema da rainha brilha.'
      ],
      fx: [{ flag: 'n_reis_servos_livres' }, { item: 'n_coroa_sal' }, { rep: 'povo', v: 2 }, { xp: 1200 }, { ouro: 400 }, { missao: 'n_reis', fim: 'concluida' }],
      op: [
        { t: 'Recolher o diadema e subir', fim: true },
        { t: 'Arrumar os mortos lado a lado antes de sair', fim: true }
      ]
    },
    vende: {
      txt: [
        'A guarda dos espelhos paga quatrocentas peças pela localização e pelos nomes, num escritório sem janelas, e sugere esquecer o que foi visto. Literalmente: oferecem o rito de graça. Ninguém aceita.',
        'Na mesma semana, carroças de sal grosso descem para os túmulos. A entrada é soterrada. Em algum lugar lá embaixo, sete reis acabam de acabar. O velho do oásis, dizem, parou de recitar no mesmo dia e morreu sentado à sombra da palmeira.'
      ],
      fx: [{ flag: 'n_reis_vendidos' }, { ouro: 400 }, { rep: 'memoria', v: 2 }, { trevas: 1, em: 'todos' }, { xp: 900 }, { missao: 'n_reis', fim: 'concluida' }],
      op: [
        { t: 'Contar as quatrocentas peças', fim: true },
        { t: 'Ir ao oásis ver o velho uma última vez', fim: true }
      ]
    },
    recusa: {
      txt: [
        'Os reis não insistem. Fecham os olhos, um por um, como velas que alguém vai apagando ao longo de uma mesa. Ankaret é a última. Antes de fechar os olhos, diz o próprio nome, baixinho, para ninguém.',
        'Quando {voces} sobe{m}, o sal das paredes já não range. Lá em cima, no Oásis dos Vazios, o velho recitador ainda diz os nomes, mas cada dia diz um a menos.'
      ],
      fx: [{ flag: 'n_reis_recusa' }, { xp: 900 }, { missao: 'n_reis', fim: 'concluida' }],
      op: [
        { t: 'Subir em silêncio', fim: true },
        { t: 'Dizer o nome de Ankaret, baixinho, para ninguém', fim: true }
      ]
    }
  }
});

C.cena('n_reis_gravar', {
  t: 'Nomes nos Espelhos',
  nos: {
    ini: {
      txt: [
        'A praça do Tributo, em Mil Espelhos, tem mil espelhos de prata do tamanho de portas. Eles não refletem quem passa: mostram lembranças que alguém já pagou. A guarda dos espelhos vigia em pares.',
        'Gravar um nome proibido num espelho do Tributo é crime contra a Memória. Os nomes dos sete reis pesam dentro de quem os carrega, quentes, pedindo para sair.'
      ],
      op: [
        { t: 'Gravar os nomes à noite, sem ser visto', teste: { per: 'furtividade', cd: 16, quem: 'grupo' }, ok: 'gravado', falha: 'pegos' },
        { t: 'Gravar os nomes de dia, e dizê-los em voz alta para a praça', ir: 'em_voz_alta' },
        { t: 'Desistir da promessa', ir: 'quebra' }
      ]
    },
    gravado: {
      txt: [
        'Uma ponta de diamante, sete nomes, sete espelhos. Ankaret. Ser-Hapu. Nefri-Sabel. Ottaru, o Manco. E os outros. Quando o último risco termina, os espelhos tremem, e por um instante mostram uma mulher magra de diadema, sorrindo com a boca rachada.',
        'De manhã, a guarda tenta raspar os nomes. Não consegue: eles foram gravados por dentro do vidro. E, na bolsa de quem carregava os nomes, há moedas de ouro antigas, de um cunho que nenhum cambista de Sahrim reconhece.'
      ],
      fx: [{ flag: 'n_reis_gravados' }, { rep: 'memoria', v: -2 }, { ouro: 450 }, { xp: 1200 }, { missao: 'n_reis', fim: 'concluida' }],
      op: [
        { t: 'Guardar as moedas antigas', ir: 'fim' },
        { t: 'Ficar para ver a guarda tentar raspar os nomes', ir: 'fim' }
      ]
    },
    em_voz_alta: {
      txt: [
        'Quem carrega os nomes sobe na base do maior espelho da praça e os diz, um por um, alto, para quem estiver passando. Algumas pessoas param. Uma velha repete o primeiro nome sem saber por quê, e depois cobre a boca, assustada. A guarda chega correndo.',
        'Mas os nomes já foram ditos, e quem ouviu vai repetir em casa, baixinho, sem saber o que está repetindo.'
      ],
      op: [{ t: 'Enfrentar a guarda dos espelhos', luta: { inim: [['sentinela_vidro', 1], ['reflexo', 2]], ok: 'voz_fim', fuga: 'voz_fim', titulo: 'A Guarda dos Espelhos' } }, { t: 'Descer e sumir na multidão antes que a guarda chegue', teste: { per: 'furtividade', cd: 15, quem: 'grupo' }, ok: 'voz_fim', falha: 'voz_fim', falhaFx: [{ dano: '3d6', t: 'cort', em: 'todos' }] }]
    },
    voz_fim: {
      txt: 'Quando a praça esvazia, há sete nomes riscados às pressas em sete espelhos, e um monte de gente em Mil Espelhos com uma palavra estranha na boca. Na bolsa de quem carregava os nomes, aparecem moedas de ouro antigas, de um cunho que ninguém reconhece.',
      fx: [{ flag: 'n_reis_gravados' }, { rep: 'memoria', v: -3 }, { rep: 'povo', v: 1 }, { ouro: 450 }, { xp: 1300 }, { missao: 'n_reis', fim: 'concluida' }],
      op: [
        { t: 'Guardar as moedas antigas', ir: 'fim' },
        { t: 'Repetir os nomes baixinho, como a velha', ir: 'fim' }
      ]
    },
    pegos: {
      txt: 'Um par de guardas aparece no meio do terceiro nome. Ninguém grita: em Mil Espelhos, a guarda não precisa gritar.',
      op: [{ t: 'Lutar para terminar os nomes', luta: { inim: [['sentinela_vidro', 1], ['reflexo', 2]], ok: 'gravado', fuga: 'quebra', titulo: 'A Guarda dos Espelhos' } }, { t: 'Largar a ponta de diamante e fugir', ir: 'quebra' }]
    },
    quebra: {
      txt: [
        'Os nomes ficam dentro de quem os carrega, sem sair. Pesam mais a cada dia. À noite, quem os carrega sonha com sete tronos de sal, todos vazios, e uma mulher de diadema dizendo uma palavra só: prometeram.',
        'Lá embaixo, nos Túmulos de Sal, alguém para de esperar.'
      ],
      fx: [{ flag: 'n_reis_promessa_quebrada' }, { trevas: 1, em: 'todos' }, { xp: 800 }, { missao: 'n_reis', fim: 'concluida' }],
      op: [
        { t: 'Carregar o peso calado', fim: true },
        { t: 'Ir embora de Mil Espelhos sem olhar os espelhos', fim: true }
      ]
    },
    fim: {
      txt: 'No Oásis dos Vazios, o velho recitador para de recitar no mesmo dia. Sorri, pela primeira vez, e diz o próprio nome. Ninguém sabia que ele tinha um.',
      op: [
        { t: 'Perguntar ao velho o nome dele', fim: true },
        { t: 'Deixar o velho sozinho com o nome dele', fim: true }
      ]
    }
  }
});

/* =====================================================================
   O CERCO DO POÇO SEM NOME (n_oasis) — cerco, Oásis dos Vazios
   ===================================================================== */
C.cena('n_oasis_ahmar', {
  t: 'O Poço Sem Nome',
  nos: {
    ini: {
      txt: [
        'A estalagem do Oásis dos Vazios se chama O Poço Sem Nome, e o estalajadeiro é um homem magro de dedos manchados de tinta antiga. Ahmar Vidal foi escriba do Tributo por vinte anos. Um dia contou quantos Vazios tinha ajudado a fazer. Parou de contar e veio cuidar deles.',
        '— A Corrente de Vidro chega amanhã à noite — diz ele. — Vinte homens, carroças, correntes. E uma carta de posse com selo do Tributo.',
        '— A lei de Sahrim diz que quem não tem nome nem memória é bem sem dono. Bem sem dono pode ser registrado por quem chegar primeiro. A Senhora Zaida Ferrete chega primeiro. Ela vende Vazios como servos que não reclamam, porque não lembram de reclamar.'
      ],
      extra: [{ se: { imp: 'memoria', v: 'morto' }, txt: '— Dizem que o Sem Rosto caiu — acrescenta Ahmar. — A carta continua valendo. A lei não precisa de quem a fez. Precisa só de quem a cumpra, e escriba é o que não falta.' }],
      op: [
        { t: 'Perguntar como segurar o oásis', ir: 'como' },
        { t: 'Recusar', fim: true }
      ]
    },
    como: {
      txt: [
        '— Uma tempestade de areia chega ao amanhecer de depois de amanhã. Sei ler o céu, foi a única coisa útil que aprendi no Tributo. Se segurarmos o poço por uma noite, a tempestade espalha a Corrente pelo deserto. Eles não voltam antes da próxima lua.',
        '— Não tenho dinheiro. Tenho comida, água, uma cama e quarenta e três pessoas que não lembram do próprio nome. Uma delas, a Mulher do Lenço Azul, faz um chá muito bom. Ela não sabe que faz.'
      ],
      op: [
        { t: 'Aceitar segurar o Poço Sem Nome', fx: [{ missao: 'n_oasis', etapa: 0 }, { missao: 'n_oasis', etapa: 1 }], ir: 'aceito' },
        { t: 'Recusar', fim: true }
      ]
    },
    aceito: {
      txt: 'Ahmar não agradece. Abre um livro grande, de capa de couro, e escreve a data de hoje no alto de uma página em branco. — Um dia de preparação — diz. — Depois, a noite.',
      op: [
        { t: 'Começar os preparativos', fim: true },
        { t: 'Perguntar a Ahmar quantos ele já perdeu', fim: true }
      ]
    }
  }
});

C.cena('n_oasis_preparo', {
  t: 'Um Dia de Preparação',
  nos: {
    ini: {
      txt: 'O oásis é um poço de pedra, um palmeiral, uma estalagem e uma dúzia de tendas, cercados por areia aberta para todos os lados. Os Vazios andam entre as palmeiras sem pressa, cumprimentam {voces} com gentileza e esquecem que cumprimentaram.',
      op: [
        { t: 'Andar entre os Vazios e aprender os rostos', ir: 'meio' },
        { t: 'Medir o oásis com os olhos, como quem mede um campo de batalha', ir: 'meio' }
      ]
    },
    meio: {
      txt: 'Há tempo para duas ou três coisas antes do anoitecer.',
      op: [
        { t: 'Erguer uma barricada de troncos e carroças no palmeiral', se: { semFlag: 'n_oasis_t_barricada' }, fx: [{ flag: 'n_oasis_t_barricada' }], teste: { per: 'atletismo', cd: 13, quem: 'grupo' }, ok: 'barricada', falha: 'barricada_falha' },
        { t: 'Ensinar nomes aos Vazios e registrá-los no livro de Ahmar', se: { semFlag: 'n_oasis_t_nomes' }, fx: [{ flag: 'n_oasis_t_nomes' }], teste: { per: 'persuasao', cd: 14, quem: 'grupo' }, ok: 'nomes', falha: 'nomes_falha' },
        { t: '[Artista de Estrada] Fazer dos nomes uma canção, para que fiquem', se: [{ antecedente: 'artista' }, { semFlag: 'n_oasis_nomes' }], ir: 'nomes' },
        { t: 'Esconder os Vazios na cisterna velha, embaixo da estalagem', se: { semFlag: 'n_oasis_t_cisterna' }, fx: [{ flag: 'n_oasis_t_cisterna' }], teste: { per: 'sobrevivencia', cd: 13 }, ok: 'cisterna', falha: 'cisterna_falha' },
        { t: 'Envenenar o poço de água da estrada, onde a Corrente vai parar', se: { semFlag: 'n_oasis_veneno' }, ir: 'veneno' },
        { t: 'Esperar a noite', fx: [{ missao: 'n_oasis', etapa: 2 }], cena: 'n_oasis_noite' },
        { t: 'Cochilar à sombra do palmeiral antes do anoitecer', descanso: 'curto' }
      ]
    },
    barricada: {
      txt: 'Troncos de palmeira derrubados, carroças viradas, sacos de areia. Não para um exército, mas obriga um bando a vir por um caminho só.',
      fx: [{ flag: 'n_oasis_barricada' }],
      op: [
        { t: 'Conferir o caminho que sobrou', ir: 'meio' },
        { t: 'Deixar os Vazios ajudarem a carregar os sacos', ir: 'meio' }
      ]
    },
    barricada_falha: {
      txt: 'A areia engole os troncos tão rápido quanto são postos. Sobra uma meia parede torta que serve mais para esconder do que para segurar.',
      op: [
        { t: 'Aproveitar a meia parede para esconder alguém', ir: 'meio' },
        { t: 'Desistir dos troncos', ir: 'meio' }
      ]
    },
    nomes: {
      txt: [
        'Ahmar explica a lei: um Vazio que tem nome escrito no registro, e sabe dizer o próprio nome quando perguntado, deixa de ser bem sem dono. É uma brecha que o Tributo esqueceu de fechar, porque nunca imaginou que alguém fosse usá-la.',
        'O dia inteiro, {voces} repete{m} nomes para gente que esquece. A Mulher do Lenço Azul vira Safa. O Homem que Conta Pedras vira Doru. Ahmar escreve cada um no livro. Ao anoitecer, metade ainda lembra. É metade.'
      ],
      fx: [{ flag: 'n_oasis_nomes' }],
      op: [
        { t: 'Repetir o nome de Safa mais uma vez', ir: 'meio' },
        { t: 'Ver Ahmar fechar o livro com cuidado', ir: 'meio' }
      ]
    },
    nomes_falha: {
      txt: 'Os Vazios repetem os nomes com prazer e esquecem em minutos, sorrindo, educados. Ahmar escreve mesmo assim. Talvez um ou outro lembre.',
      op: [
        { t: 'Deixar Ahmar escrever', ir: 'meio' },
        { t: 'Tentar mais uma vez com um só, o mais novo', ir: 'meio' }
      ]
    },
    cisterna: {
      txt: 'A cisterna velha é escura, úmida e cabe todo mundo, se ninguém se mexer. Os Vazios descem sem reclamar. Reclamar exige lembrar de como era antes.',
      fx: [{ flag: 'n_oasis_cisterna' }],
      op: [
        { t: 'Fechar a tampa da cisterna devagar', ir: 'meio' },
        { t: 'Deixar uma lamparina acesa lá embaixo', ir: 'meio' }
      ]
    },
    cisterna_falha: {
      txt: 'A cisterna está meio desabada. Cabem uns poucos, os mais velhos. Os outros vão ter de ficar em cima.',
      op: [
        { t: 'Descer os mais velhos primeiro', ir: 'meio' },
        { t: 'Pensar em onde pôr os outros', ir: 'meio' }
      ]
    },
    veneno: {
      txt: 'O poço da estrada é onde a Corrente vai dar água aos cavalos e aos homens antes do ataque. Um saco de folha-de-areia, vendida em qualquer bazar, e metade deles chega doente. Também é onde param caravanas, pastores, crianças de passagem.',
      op: [
        { t: 'Envenenar', fx: [{ flag: 'n_oasis_veneno' }, { trevas: 1, em: 'escolher' }], ir: 'meio' },
        { t: 'Não', ir: 'meio' }
      ]
    }
  }
});

C.cena('n_oasis_noite', {
  t: 'A Corrente de Vidro',
  nos: {
    ini: {
      txt: [
        'A Corrente de Vidro chega ao pôr do sol: carroças de grade, cavalos magros, correntes com elos de vidro fundido que tilintam como sinos. Os homens de Zaida Ferrete acendem tochas em círculo em volta do oásis.',
        'Zaida não vem na frente. Manda primeiro os homens.'
      ],
      extra: [
        { se: { flag: 'n_oasis_veneno' }, txt: 'Metade dos homens está pálida e se dobra de cólica. Alguns vomitam na areia. Nas carroças, uma criança de caravana, que viajava com eles para vender água, chora de dor também.' },
        { se: { flag: 'n_oasis_barricada' }, txt: 'A barricada obriga a Corrente a vir pelo caminho do palmeiral, um de cada vez.' }
      ],
      op: [
        { t: 'Segurar o palmeiral', se: { ou: [{ flag: 'n_oasis_barricada' }, { flag: 'n_oasis_veneno' }] }, luta: { inim: [['bandido', 4], ['capitao_bandido', 1]], ok: 'zaida', titulo: 'A Corrente de Vidro' } },
        { t: 'Sair ao encontro da Corrente inteira, em campo aberto', luta: { inim: [['bandido', 6], ['capitao_bandido', 2]], ok: 'zaida', titulo: 'A Corrente de Vidro' } },
        { t: 'Desistir do poço antes da primeira tocha', fx: [{ trevas: 1, em: 'todos' }], ir: 'fuga' }
      ]
    },
    zaida: {
      txt: [
        'Quando os homens recuam, Zaida Ferrete aparece. Alta, de manto cor de areia, chicote de vidro enrolado no braço. Traz a carta de posse dobrada na mão, como quem traz um lenço.',
        '— A lei está comigo — diz ela. — Dá para matar meus homens. Não dá para matar a lei. Proponho um acordo: eu levo só os inúteis. Os velhos, os que não servem nem para lembrar o caminho de casa. Dez. Os outros ficam com o estalajadeiro.'
      ],
      extra: [{ se: { flag: 'n_oasis_nomes' }, txt: 'Ahmar se adianta com o livro aberto. — Estes têm nome — diz, e lê. Safa. Doru. E outros. Zaida pergunta o nome a uma das Vazias. A Vazia responde: — Safa. — Zaida fecha a cara.' }],
      op: [
        { t: 'Mostrar a lei dos nomes a Zaida', se: { flag: 'n_oasis_nomes' }, teste: { per: 'persuasao', cd: 13 }, ok: 'lei', falha: 'duelo' },
        { t: 'Aceitar o acordo: dez velhos, e o resto fica', fx: [{ flag: 'n_oasis_dez' }, { trevas: 2, em: 'todos' }, { missao: 'n_oasis', etapa: 3 }], cena: 'n_oasis_amanhecer' },
        { t: 'Recusar e lutar contra Zaida', ir: 'duelo' }
      ]
    },
    lei: {
      txt: [
        'Zaida lê a página do livro duas vezes. Conhece a lei melhor do que ninguém: vive dela. Os que têm nome e sabem dizê-lo não são bens sem dono. São gente, por mais estranho que isso seja para ela.',
        '— Os que não lembram, então — diz ela. Ainda são muitos.'
      ],
      op: [
        { t: 'Recusar e lutar pelos que não lembram', ir: 'duelo' },
        { t: 'Deixar que leve os que não lembram', fx: [{ flag: 'n_oasis_sem_nome_levados' }, { trevas: 1, em: 'todos' }, { missao: 'n_oasis', etapa: 3 }], cena: 'n_oasis_amanhecer' }
      ]
    },
    duelo: {
      txt: 'Zaida desenrola o chicote. Os elos de vidro cantam no ar. O que sobrou da Corrente vem atrás dela, gritando para ter coragem.',
      op: [{ t: 'Lutar', luta: { inim: [['n_zaida', 1], ['bandido', 3]], ok: 'vitoria', fuga: 'fuga', titulo: 'Zaida Ferrete' } }, { t: 'Aceitar o acordo, afinal: dez velhos, e o resto fica', fx: [{ flag: 'n_oasis_dez' }, { trevas: 2, em: 'todos' }, { missao: 'n_oasis', etapa: 3 }], cena: 'n_oasis_amanhecer' }]
    },
    vitoria: {
      txt: 'Zaida cai de joelhos na areia, com o chicote partido. Os homens dela fogem para as carroças. No horizonte, o céu fica marrom: a tempestade está chegando antes do que Ahmar disse.',
      fx: [{ flag: 'n_oasis_zaida_vencida' }, { missao: 'n_oasis', etapa: 3 }],
      op: [{ t: 'Esperar a tempestade', cena: 'n_oasis_amanhecer' }, { t: 'Amarrar Zaida ao poço antes que a areia chegue', cena: 'n_oasis_amanhecer' }]
    },
    fuga: {
      txt: 'O oásis cai. A Corrente enche duas carroças de gente gentil, que entra nas grades sem resistir, porque ninguém se lembra de ter medo. Depois a tempestade chega, e tudo vira areia.',
      fx: [{ flag: 'n_oasis_perdido' }, { missao: 'n_oasis', etapa: 3 }],
      op: [{ t: 'Sair da areia depois da tempestade', cena: 'n_oasis_amanhecer' }, { t: 'Cavar até a cisterna, atrás de quem se escondeu', cena: 'n_oasis_amanhecer' }]
    }
  }
});

C.cena('n_oasis_amanhecer', {
  t: 'Depois da Tempestade',
  nos: {
    ini: {
      txt: 'A tempestade passa sobre o oásis como uma mão que apaga uma lousa. Quando acaba, as palmeiras estão tortas, o poço está cheio de areia até a metade e o deserto em volta está liso, sem rastro de ninguém.',
      op: [
        { t: 'Decidir o destino de Zaida Ferrete', se: { flag: 'n_oasis_zaida_vencida' }, ir: 'zaida' },
        { t: 'Ver quem sobrou', se: { flag: 'n_oasis_dez' }, ir: 'dez' },
        { t: 'Ver quem sobrou', se: { flag: 'n_oasis_sem_nome_levados' }, ir: 'sem_nome' },
        { t: 'Ver quem sobrou', se: { flag: 'n_oasis_perdido' }, ir: 'perdido' },
        { t: 'Dormir até o sol baixar', descanso: 'curto' },
        { t: 'Voltar mais tarde', fim: true }
      ]
    },
    zaida: {
      txt: [
        'Zaida Ferrete está amarrada ao poço, coberta de areia, com a carta de posse ainda no cinto. Não implora. Faz uma oferta: o ouro da bolsa dela pela liberdade. É muito ouro.',
        'Ahmar olha para a carta no cinto dela, e depois para {voces}.'
      ],
      op: [
        { t: 'Queimar a carta e soltar Zaida no deserto, sem cavalo', fx: [{ flag: 'n_oasis_carta_queimada' }, { rep: 'memoria', v: -1 }], ir: 'zaida_solta' },
        { t: 'Aceitar o ouro e deixá-la ir com a carta', fx: [{ ouro: 300 }, { trevas: 1, em: 'lider' }, { flag: 'n_oasis_zaida_paga' }], ir: 'zaida_paga' },
        { t: 'Entregar Zaida aos Vazios, que não sabem o que fazer com ela', ir: 'zaida_vazios' },
        { t: 'Acabar com Zaida', fx: [{ trevas: 1, em: 'escolher' }, { flag: 'n_oasis_zaida_morta' }], ir: 'zaida_morta' }
      ]
    },
    zaida_solta: {
      txt: 'A carta de posse queima na areia, com selo e tudo. Zaida vai embora a pé, em direção a Mil Espelhos, sem olhar para trás. Vai voltar um dia, com outra carta: escriba não falta. Mas hoje, não.',
      op: [
        { t: 'Ver Zaida sumir no horizonte', ir: 'fim' },
        { t: 'Espalhar as cinzas da carta com o pé', ir: 'fim' }
      ]
    },
    zaida_paga: {
      txt: 'Zaida conta o ouro na mão de {lider}, peça por peça, e vai embora com a carta no cinto. Na próxima lua, a Corrente de Vidro passa por outro oásis, menor, onde ninguém segura poço nenhum.',
      op: [
        { t: 'Guardar o ouro', ir: 'fim' },
        { t: 'Não olhar para Ahmar', ir: 'fim' }
      ]
    },
    zaida_vazios: {
      txt: [
        'Os Vazios se juntam em volta de Zaida, curiosos. Uma delas, Safa, oferece chá. Outro penteia o cabelo dela com os dedos. Ninguém faz mal a ela. Ninguém lembra que deveria.',
        'Zaida aguenta uma hora. Depois começa a chorar, sem saber por quê, e chorar em público é proibido em Sahrim. Ahmar a solta ao anoitecer. Ela vai embora sem a carta, que esqueceu no poço.'
      ],
      fx: [{ flag: 'n_oasis_carta_queimada' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Guardar a carta esquecida no poço', ir: 'fim' },
        { t: 'Aceitar o chá de Safa', ir: 'fim' }
      ]
    },
    zaida_morta: {
      txt: 'Zaida morre na areia do oásis, e a tempestade da tarde cobre o corpo antes que alguém tenha de decidir onde enterrá-la. A carta de posse fica com Ahmar, que a guarda no livro, entre os nomes.',
      op: [
        { t: 'Deixar a areia trabalhar', ir: 'fim' },
        { t: 'Ajudar Ahmar a guardar a carta no livro', ir: 'fim' }
      ]
    },
    dez: {
      txt: [
        'A Corrente levou dez antes da tempestade. Os mais velhos. Entre eles, o Homem que Conta Pedras, que contava pedras até a carroça sumir na poeira, e a Mulher do Lenço Azul, que acenou com o lenço como quem se despede de visita.',
        'Ahmar risca dez linhas no livro, uma por uma, com a mão firme. Não diz nada a {voces}. Nunca mais diz.'
      ],
      fx: [{ xp: 400 }, { missao: 'n_oasis', fim: 'concluida' }],
      op: [
        { t: 'Ir embora sem dizer nada', fim: true },
        { t: 'Ficar ao lado de Ahmar até ele fechar o livro', fim: true }
      ]
    },
    sem_nome: {
      txt: [
        'Os que tinham nome ficaram. Os que não lembraram do próprio nome a tempo foram nas carroças. Safa ficou: lembrou. Doru, não. Ahmar fica muito tempo olhando para a página do livro onde o nome de Doru está escrito, inútil.',
        '— A lei funcionou — diz ele. — Para metade. É mais do que a lei costuma fazer.'
      ],
      fx: [{ rep: 'povo', v: 1 }, { xp: 500 }, { missao: 'n_oasis', fim: 'concluida' }],
      op: [
        { t: 'Dizer o nome de Doru em voz alta, uma vez', fim: true },
        { t: 'Ir embora do oásis', fim: true }
      ]
    },
    perdido: {
      txt: 'Ahmar sai da cisterna com os poucos que se esconderam lá. Olha para o oásis vazio, para o poço meio cheio de areia, para o livro de nomes que ninguém vai poder dizer. Senta na pedra e começa a escrever, mesmo assim, a data de hoje no alto de uma página nova.',
      fx: [{ rep: 'povo', v: -1 }, { xp: 300 }, { missao: 'n_oasis', fim: 'falhou' }],
      op: [
        { t: 'Sentar ao lado de Ahmar enquanto ele escreve', fim: true },
        { t: 'Ir embora pela areia lisa', fim: true }
      ]
    },
    fim: {
      txt: [
        'O Poço Sem Nome amanhece com as palmeiras tortas e todo mundo dentro. Os Vazios não sabem o que aconteceu. Safa faz chá para todos. Doru conta pedras.',
        'Ahmar escreve alguma coisa no livro e mostra a {lider}. Na página de hoje, abaixo da data, há os nomes de {grupo}. — Para alguém aqui lembrar — diz. — Eu lembro por eles.'
      ],
      extra: [{ se: { flag: 'n_oasis_veneno' }, txt: 'Dias depois, uma caravana chega ao oásis com uma criança doente, envenenada pela água da estrada. Ahmar cuida dela. Não pergunta quem envenenou o poço. Não precisa.' }],
      fx: [{ rep: 'povo', v: 2 }, { xp: 600 }, { ouro: 80 }, { missao: 'n_oasis', fim: 'concluida' }],
      op: [
        { t: 'Tomar o chá de Safa', fim: true },
        { t: 'Ajudar Doru a contar as pedras', fim: true },
        { t: 'Partir antes que alguém agradeça', fim: true }
      ]
    }
  }
});

/* =====================================================================
   UM FRASCO NA ESTANTE ERRADA (n_arquivo) — resgate com dilema, solo, Arquivo de Areia
   ===================================================================== */
C.cena('n_arquivo_pedido', {
  t: 'Quem Foi Procurar a Si Mesma',
  nos: {
    ini: {
      txt: [
        'No Oásis dos Vazios, Ahmar Vidal, o estalajadeiro d’O Poço Sem Nome, chama {voces} para perto do poço. — Yasmin, uma das minhas, foi ao Arquivo de Areia faz cinco dias. Ela tinha um papel na mão, com uma palavra só, que encontrou costurada na barra do próprio vestido: Hesma.',
        '— Disse que ia procurar a si mesma. Não voltou. Os gnomos mandaram dizer que ela está sendo bem guardada.',
        '— Quem entra nas estantes seladas sem autorização fica na Sala de Espera até esquecer o suficiente para sair como Vazio. Yasmin já era Vazia. Não sei o que acontece quando alguém que já esqueceu tudo continua esquecendo.'
      ],
      extra: [{ se: { flag: 'n_maes_recibo' }, txt: 'Kadir está ao lado de Ahmar, com a mão da mãe na dele. — O resto da Nadia também está lá — diz. — Eu vi o recibo. Nascimento do filho. Primeira palavra. Primeiros passos.' }],
      op: [
        { t: 'Aceitar ir ao Arquivo', fx: [{ missao: 'n_arquivo', etapa: 0 }, { missao: 'n_arquivo', etapa: 1 }, { descobre: 'arquivo_areia' }], ir: 'aceito' },
        { t: 'Recusar', fim: true }
      ]
    },
    aceito: {
      txt: 'Ahmar escreve num papel o nome de Yasmin e a palavra que estava no vestido dela. — Hesma. Não sei o que é. Procurei nos registros do Tributo quando era escriba e não achei. Uma coisa que não está em registro nenhum de Sahrim é uma coisa que alguém tirou de lá.',
      op: [
        { t: 'Guardar o papel com o nome de Yasmin', fim: true },
        { t: 'Repetir a palavra Hesma, para não esquecer', fim: true }
      ]
    }
  }
});

C.cena('n_arquivo_balcao', {
  t: 'O Balcão do Arquivo',
  nos: {
    ini: {
      txt: [
        'O Arquivo de Areia é uma duna petrificada escavada por dentro. Corredores de estantes descem até onde a luz não chega. Em cada estante, milhares de frascos etiquetados, cada um com uma luz pequena e quente dentro. O silêncio é de biblioteca e de cemitério ao mesmo tempo.',
        'No balcão, o Arquivista Pell Quillon, um gnomo de óculos grossos e luvas brancas, escuta o pedido com atenção sincera. — Yasmin, sim. Na Sala de Espera. Está muito bem cuidada. Entrou sem autorização, sabe? Não podemos deixar que as pessoas mexam nas lembranças como quem mexe em fruta na feira.'
      ],
      extra: [{ se: { flag: 'n_maes_arquivo_amigo' }, txt: 'Pell reconhece o nome de {lider} no livro de amigos da casa e se anima. — Ah, os amigos que nos trouxeram as lembranças das polidoras! Preservação exemplar. Para amigos, a autorização sai hoje mesmo.' }],
      op: [
        { t: 'Pedir autorização de leitor para as estantes seladas', se: { semFlag: 'n_maes_arquivo_amigo' }, teste: { per: 'persuasao', cd: 15 }, ok: 'autorizado', falha: 'taxa' },
        { t: 'Receber a autorização de amigo da casa', se: { flag: 'n_maes_arquivo_amigo' }, ir: 'autorizado' },
        { t: '[Erudito dos Espelhos] Apresentar-se como pesquisador', se: { antecedente: 'erudito' }, ir: 'autorizado' },
        { t: 'Pagar a taxa de leitura (100 po)', se: { ouro: 100 }, fx: [{ ouro: -100 }], ir: 'autorizado' },
        { t: 'Pagar com uma lembrança em vez de ouro', fx: [{ cond: 'esquecido', em: 'lider' }], ir: 'autorizado' },
        { t: 'Voltar depois', fim: true }
      ]
    },
    taxa: {
      txt: '— Autorização exige motivo de pesquisa ou taxa de leitura — diz Pell, gentil. — Cem peças. É para a manutenção das lâmpadas. Lembrança no escuro azeda.',
      op: [
        { t: 'Pagar a taxa (100 po)', se: { ouro: 100 }, fx: [{ ouro: -100 }], ir: 'autorizado' },
        { t: 'Voltar depois', fim: true },
        { t: 'Pagar com uma lembrança em vez de ouro', fx: [{ cond: 'esquecido', em: 'lider' }], ir: 'autorizado' }
      ]
    },
    autorizado: {
      txt: [
        'Pell carimba um cartão de leitor com uma ampulheta e uma chave. Explica as regras com o cuidado de quem as ama.',
        '— Um leitor, uma lâmpada, um frasco. Só entra uma pessoa nas estantes seladas por vez: os vigias contam os corações, e dois corações fecham as portas. E só sai um frasco por leitor. Os vigias contam os frascos também. A Sala de Espera fica no fim do corredor de Hesma.',
        'Ele para. Pisca. — Quer dizer, no fim do corredor dezessete. Eu disse dezessete.'
      ],
      fx: [{ flag: 'n_arquivo_autorizado' }, { missao: 'n_arquivo', etapa: 2 }],
      op: [
        { t: 'Guardar o cartão de leitor', fim: true },
        { t: 'Fingir que não ouviu o nome que ele disse', fim: true }
      ]
    }
  }
});

C.cena('n_arquivo_estantes', {
  t: 'As Estantes Seladas',
  nos: {
    ini: {
      txt: [
        '{lider} desce sozinh{lider.o}, com a lâmpada do leitor na mão. As portas de vidro se fecham atrás, contando um coração só. Os corredores das estantes seladas descem em espiral pela duna. Vigias de vidro do tamanho de homens ficam parados nas esquinas, com as cabeças girando devagar, como corujas.',
        'Em cada frasco, uma luz pequena. Ouvidas de perto, algumas sussurram.'
      ],
      op: [
        { t: 'Procurar o corredor dezessete', teste: { per: 'investigacao', cd: 14 }, ok: 'corredor', falha: 'perdido' },
        { t: 'Seguir os sussurros que dizem a mesma palavra', teste: { per: 'percepcao', cd: 14 }, ok: 'corredor', falha: 'perdido' }
      ]
    },
    perdido: {
      txt: 'As estantes são todas iguais, e a espiral não tem fim. Horas passam. A lâmpada do leitor fica mais fraca. Quando {lider} finalmente encontra o corredor dezessete, tem a sensação horrível de ter esquecido alguma coisa no caminho, e não sabe o quê.',
      fx: [{ cond: 'esquecido', em: 'lider' }],
      op: [
        { t: 'Segurar a lâmpada mais perto do rosto', ir: 'corredor' },
        { t: 'Repetir em voz baixa o nome de Yasmin', ir: 'corredor' }
      ]
    },
    corredor: {
      txt: [
        'O corredor dezessete não tem número na parede. Tem uma placa raspada, onde ainda dá para ler, de perto: HESMA. As estantes ali são diferentes: frascos lacrados com cera preta, sem etiqueta de nome, só de data. Todos do mesmo dia, há trinta anos.',
        'Quando {lider} chega perto, os frascos sussurram todos juntos. Fogo. Soldados de espelho no rosto. Uma aldeia inteira gritando os nomes dos filhos. Depois, silêncio, e uma voz de escriba dizendo: "Tributo integral. Catalogar e selar."',
        'Alguém apagou uma aldeia da história de Sahrim, e guardou a lembrança do apagamento numa estante, com cuidado, para não estragar.'
      ],
      fx: [{ flag: 'n_arquivo_viu_hesma' }],
      op: [
        { t: 'Seguir até o fim do corredor', ir: 'sala' },
        { t: 'Encostar a mão num frasco de cera preta', ir: 'sala' }
      ]
    },
    sala: {
      txt: [
        'No fim do corredor, a Sala de Espera: uma sala redonda e branca, com bancos de pedra e uma fonte que não faz barulho. Sentada num banco, uma mulher de uns quarenta anos olha para a fonte. É Yasmin. Não reconhece o nome dela. Não reconhece a palavra Hesma. Sorri, educada, como quem espera alguém que não sabe quem é.',
        'Na estante do lado de fora da sala, um frasco de cera preta tem uma etiqueta a mais, escrita à mão: "Yasmin, filha de Hesma. Sobrevivente. Tributo integral."'
      ],
      extra: [{ se: { flag: 'n_maes_recibo' }, txt: 'E, numa estante comum do corredor vizinho, com etiqueta caprichada: "N. Polidora, mãe de K. Nascimento do filho, primeira palavra, primeiros passos." O resto de Nadia.' }],
      op: [
        { t: 'Sentar ao lado de Yasmin', ir: 'escolha' },
        { t: 'Olhar os vigias da esquina', ir: 'escolha' }
      ]
    },
    escolha: {
      txt: 'Um leitor, um frasco. Os vigias de vidro, na esquina do corredor, viram a cabeça para {lider} e esperam.',
      op: [
        { t: 'Levar o frasco de Yasmin, para que ela possa sair junto', ir: 'yasmin' },
        { t: 'Levar o frasco de Nadia, para Kadir', se: { flag: 'n_maes_recibo' }, ir: 'nadia' },
        { t: 'Levar um frasco lacrado de Hesma, como prova do que foi apagado', ir: 'hesma' },
        { t: 'Dar o frasco a Yasmin para beber ali mesmo, e ainda levar outro', teste: { per: 'intuicao', cd: 15 }, ok: 'brecha', falha: 'brecha_falha' },
        { t: 'Levar tudo e enfrentar os vigias', ir: 'tudo' }
      ]
    },
    yasmin: {
      txt: [
        'Com o frasco dela na mão de {lider}, os vigias deixam Yasmin passar: ela agora tem uma lembrança catalogada saindo junto, e para o Arquivo isso a torna alguém. Ela segue {lider} pelos corredores como uma criança segue um adulto num mercado, sem perguntar para onde.',
        'Atrás, os frascos de Hesma continuam sussurrando, cada vez mais longe.'
      ],
      fx: [{ item: 'n_frasco_yasmin' }, { flag: 'n_arquivo_yasmin' }, { missao: 'n_arquivo', etapa: 3 }],
      op: [
        { t: 'Segurar a mão de Yasmin', ir: 'saida' },
        { t: 'Não olhar para trás', ir: 'saida' }
      ]
    },
    nadia: {
      txt: [
        'O frasco de Nadia é quente na mão, mais quente que os outros. Os vigias contam: um leitor, um frasco. Deixam passar.',
        'Na porta da Sala de Espera, Yasmin vê {lider} ir embora e acena, educada, como quem se despede de visita. Ela vai continuar esperando ali. Vai continuar esquecendo, mesmo sem ter mais nada para esquecer.'
      ],
      fx: [{ flag: 'n_arquivo_nadia' }, { trevas: 1, em: 'lider' }, { missao: 'n_arquivo', etapa: 3 }],
      op: [
        { t: 'Acenar de volta para Yasmin', ir: 'saida' },
        { t: 'Não olhar para trás', ir: 'saida' }
      ]
    },
    hesma: {
      txt: [
        'O frasco de cera preta é frio, e pesa mais do que deveria. Dentro dele, uma aldeia inteira grita, baixinho. Os vigias contam: um leitor, um frasco. Deixam passar.',
        'Yasmin fica. Acena da Sala de Espera, educada. Ela é a última pessoa viva de Hesma e não sabe disso, e agora a prova de que Hesma existiu está saindo do Arquivo sem ela.'
      ],
      fx: [{ item: 'n_frasco_hesma' }, { flag: 'n_arquivo_hesma' }, { trevas: 1, em: 'lider' }, { missao: 'n_arquivo', etapa: 3 }],
      op: [
        { t: 'Acenar de volta para Yasmin', ir: 'saida' },
        { t: 'Apertar o frasco contra o peito e seguir', ir: 'saida' }
      ]
    },
    brecha: {
      txt: [
        'Os vigias contam frascos. Não contam o que está dentro das pessoas. {lider} abre o frasco de Yasmin e o põe nas mãos dela.',
        'Yasmin bebe. Fica muito quieta. Depois grita, um grito que ecoa pelas estantes seladas inteiras: os nomes dos filhos, o fogo, os soldados com espelhos no rosto, a voz do escriba. Ela se lembra de tudo, de uma vez, trinta anos depois. Cai no chão e chora de um jeito que em Sahrim dá multa.',
        'Quando consegue ficar de pé, olha para {lider}. — Hesma — diz. — Era o nome. Eu era de lá. — Os vigias a deixam passar: ela não carrega frasco nenhum. E na mão de {lider} ainda cabe um.'
      ],
      fx: [{ flag: 'n_arquivo_yasmin' }, { flag: 'n_arquivo_yasmin_lembra' }],
      op: [
        { t: 'Levar também um frasco lacrado de Hesma', fx: [{ item: 'n_frasco_hesma' }, { flag: 'n_arquivo_hesma' }, { missao: 'n_arquivo', etapa: 3 }], ir: 'saida' },
        { t: 'Levar também o frasco de Nadia, para Kadir', se: { flag: 'n_maes_recibo' }, fx: [{ flag: 'n_arquivo_nadia' }, { missao: 'n_arquivo', etapa: 3 }], ir: 'saida' },
        { t: 'Sair só com Yasmin, de mãos vazias', fx: [{ missao: 'n_arquivo', etapa: 3 }], ir: 'saida' }
      ]
    },
    brecha_falha: {
      txt: 'A ideia aparece e some antes de ganhar forma. As estantes seladas fazem isso com quem fica tempo demais: os pensamentos ficam escorregadios. Os vigias continuam esperando.',
      op: [
        { t: 'Levar o frasco de Yasmin', ir: 'yasmin' },
        { t: 'Levar o frasco de Nadia', se: { flag: 'n_maes_recibo' }, ir: 'nadia' },
        { t: 'Levar um frasco de Hesma', ir: 'hesma' },
        { t: 'Levar tudo e enfrentar os vigias', ir: 'tudo' }
      ]
    },
    tudo: {
      txt: 'Um frasco a mais na bolsa, e os vigias de vidro param de girar a cabeça. Todos ao mesmo tempo. As portas de vidro do corredor se fecham com um som de taça partida.',
      op: [{ t: 'Lutar contra o vigia que bloqueia o corredor', luta: { inim: [['n_vigia_estante', 1]], ok: 'tudo_ok', fuga: 'tudo_fuga', titulo: 'O Vigia das Estantes' } }, { t: 'Devolver os frascos a mais à estante', ir: 'escolha' }]
    },
    tudo_ok: {
      txt: [
        'O vigia de vidro se estilhaça no chão do corredor, e os cacos ainda giram por um tempo, contando. {lider} sai com Yasmin pela mão, o frasco dela, um frasco de Hesma e, se havia, o de Nadia, enquanto os sinos de alarme do Arquivo tocam em todos os andares.',
        'Os gnomos não perseguem ninguém. Gnomo não persegue. Gnomo anota. O nome de {lider} vai para um livro de onde não sai mais.'
      ],
      fx: [{ item: 'n_frasco_yasmin' }, { item: 'n_frasco_hesma' }, { flag: 'n_arquivo_yasmin' }, { flag: 'n_arquivo_hesma' }, { flag: 'n_arquivo_banido' }, { rep: 'memoria', v: -2 }, { missao: 'n_arquivo', etapa: 3 }],
      op: [
        { t: 'Sair com o frasco de Nadia também', se: { flag: 'n_maes_recibo' }, fx: [{ flag: 'n_arquivo_nadia' }], ir: 'saida' },
        { t: 'Sair', ir: 'saida' },
        { t: 'Passar pelo balcão de cabeça erguida', ir: 'saida' }
      ]
    },
    tudo_fuga: {
      txt: '{lider} recua para a escada com a bolsa vazia. O vigia recolhe os frascos do chão um por um, com cuidado, e os devolve às estantes. Yasmin continua na Sala de Espera, olhando para a fonte. Vai ser preciso voltar.',
      op: [
        { t: 'Subir a escada sem olhar para trás', fim: true },
        { t: 'Prometer a si mesmo voltar por Yasmin', fim: true }
      ]
    },
    saida: {
      txt: 'Na escada de saída, a lâmpada de leitor continua acesa na mão de {lider}, mais quente do que quando entrou. Ninguém pede de volta.',
      extra: [
        { se: { semFlag: 'n_arquivo_banido' }, txt: 'No balcão, Pell Quillon carimba a saída sem levantar os olhos. — Espero que tenha encontrado o que procurava — diz, com sinceridade. — É para isso que guardamos.' },
        { se: { flag: 'n_arquivo_banido' }, txt: 'No balcão, Pell Quillon não carimba nada. Escreve. Quando {lider} passa, ele diz, sem raiva: — Leitores levam um frasco. Ladrões levam o resto. Agora eu sei qual dos dois.' }
      ],
      fx: [{ item: 'n_lampada_leitor' }],
      op: [
        { t: 'Subir para a luz do deserto', fim: true },
        { t: 'Apagar a lâmpada antes de sair', fim: true }
      ]
    }
  }
});

C.cena('n_arquivo_volta', {
  t: 'O Que Saiu das Estantes',
  nos: {
    ini: {
      txt: 'No Oásis dos Vazios, Ahmar espera na beira do poço, com o livro de nomes aberto no colo.',
      extra: [
        { se: { flag: 'n_arquivo_yasmin_lembra' }, txt: 'Yasmin chega andando sozinha. Lembra do caminho. Lembra de tudo. Senta na beira do poço e diz o nome de três crianças, um depois do outro, e depois fica em silêncio por muito tempo.' },
        { se: [{ flag: 'n_arquivo_yasmin' }, { semFlag: 'n_arquivo_yasmin_lembra' }], txt: 'Yasmin chega segurando a manga de {lider}, gentil e vazia, e senta na beira do poço como se nunca tivesse saído. O frasco dela está na bolsa, lacrado.' },
        { se: { flag: 'n_arquivo_nadia' }, txt: 'Kadir corre até {lider} antes que alguém diga qualquer coisa. Pega o frasco da mãe com as duas mãos, como quem pega um passarinho.' }
      ],
      op: [
        { t: 'Sentar na beira do poço com Ahmar', ir: 'depois' },
        { t: 'Contar a Ahmar o que havia lá embaixo', ir: 'depois' }
      ]
    },
    depois: {
      txt: 'O vento do deserto mexe as folhas das palmeiras. Ainda há coisas a decidir antes de ir embora.',
      op: [
        { t: 'Ver Nadia abrir o frasco', se: [{ flag: 'n_arquivo_nadia' }, { semFlag: 'n_arquivo_v_nadia' }], fx: [{ flag: 'n_arquivo_v_nadia' }], ir: 'nadia' },
        { t: 'Dar a Yasmin o frasco dela', se: [{ flag: 'n_arquivo_yasmin' }, { semFlag: 'n_arquivo_yasmin_lembra' }, { semFlag: 'n_arquivo_v_yasmin' }], fx: [{ flag: 'n_arquivo_v_yasmin' }], ir: 'yasmin_bebe' },
        { t: 'Guardar o frasco e deixar Yasmin em paz, vazia e tranquila', se: [{ flag: 'n_arquivo_yasmin' }, { semFlag: 'n_arquivo_yasmin_lembra' }, { semFlag: 'n_arquivo_v_yasmin' }], fx: [{ flag: 'n_arquivo_v_yasmin' }], ir: 'yasmin_paz' },
        { t: 'Decidir o que fazer com Hesma', se: [{ ou: [{ flag: 'n_arquivo_hesma' }, { flag: 'n_arquivo_yasmin_lembra' }] }, { semFlag: 'n_arquivo_v_hesma' }], fx: [{ flag: 'n_arquivo_v_hesma' }], ir: 'hesma' },
        { t: 'Encerrar e deixar o oásis', ir: 'fim' },
        { t: 'Dormir uma noite n’O Poço Sem Nome', descanso: 'longo' }
      ]
    },
    yasmin_bebe: {
      txt: [
        'Yasmin abre o frasco com dedos que não lembram como se abre uma coisa. Bebe. E se lembra: o fogo, os soldados com espelhos no rosto, os nomes dos filhos. Grita até perder a voz. Os outros Vazios se juntam em volta dela, sem entender, e fazem carinho no cabelo dela, porque é o que sabem fazer.',
        'De madrugada, ela para. — Hesma — diz a {lider}, rouca. — Era o nome. Eu era de lá. Agora alguém lembra.'
      ],
      fx: [{ tira: 'n_frasco_yasmin' }, { flag: 'n_arquivo_yasmin_lembra' }],
      op: [
        { t: 'Ficar ao lado dela até o sol nascer', ir: 'depois' },
        { t: 'Deixar os Vazios cuidarem dela', ir: 'depois' }
      ]
    },
    yasmin_paz: {
      txt: 'Yasmin sorri para a água do poço, tranquila. Não lembra de nada, e nada dói. Ahmar olha para o frasco lacrado na bolsa de {lider} e não diz se concorda. O frasco fica guardado. Um dia, talvez, alguém o abra. Talvez seja melhor que não.',
      fx: [{ flag: 'n_arquivo_yasmin_paz' }],
      op: [
        { t: 'Guardar o frasco no fundo da bolsa', ir: 'depois' },
        { t: 'Olhar Yasmin sorrindo para a água', ir: 'depois' }
      ]
    },
    nadia: {
      txt: [
        'Nadia abre o frasco devagar. Respira. O fio de luz cor de mel entra pela boca dela, e o rosto dela muda: a dor do parto, o primeiro choro, a primeira palavra, que foi "água", os primeiros passos na rua do Tributo, entre espelhos.',
        'Ela olha para Kadir e diz o nome dele. Certo, de primeira. Depois diz de novo, e de novo, como quem confere se ainda está ali.'
      ],
      extra: [{ se: { semFlag: 'n_arquivo_yasmin' }, txt: 'Do outro lado do poço, Ahmar olha para a estrada do Arquivo. Yasmin continua lá dentro, esperando, esquecendo.' }],
      fx: [{ flag: 'n_arquivo_nadia_inteira' }, { rep: 'povo', v: 1 }],
      op: [
        { t: 'Deixar mãe e filho sozinhos', ir: 'depois' },
        { t: 'Olhar para a estrada do Arquivo', ir: 'depois' }
      ]
    },
    hesma: {
      txt: [
        'Hesma pesa. Uma aldeia inteira apagada da história de Sahrim por se recusar a pagar o Tributo, como dizem que já aconteceu com outra cidade, muito tempo atrás. Os soldados tinham espelhos no rosto. Os escribas catalogaram tudo e selaram numa estante.',
        'Ahmar fecha o livro. — Eu conheço gente que lembra coisas que não devia — diz. — Os Que Lembram. Escrevem nas paredes de Mil Espelhos à noite. A guarda raspa de manhã. Se isso chegar a eles, Hesma vai voltar a existir. E a guarda vai vir aqui perguntar quem trouxe.'
      ],
      extra: [{ se: { flag: 'n_arquivo_yasmin_lembra' }, txt: 'Yasmin escuta tudo da beira do poço. — Eu conto — diz. — Para quem quiser ouvir. Já me tiraram tudo uma vez. Não tem mais o que tirar.' }],
      op: [
        { t: 'Levar Hesma aos Que Lembram', fx: [{ flag: 'n_arquivo_hesma_solta' }, { rep: 'memoria', v: -2 }, { rep: 'povo', v: 1 }], ir: 'fim_hesma' },
        { t: 'Enterrar o frasco embaixo da palmeira mais velha do oásis', se: { item: 'n_frasco_hesma' }, fx: [{ tira: 'n_frasco_hesma' }, { flag: 'n_arquivo_hesma_enterrada' }], ir: 'depois' },
        { t: 'Devolver o frasco ao Arquivo, em troca de perdão e ouro', se: { item: 'n_frasco_hesma' }, fx: [{ tira: 'n_frasco_hesma' }, { flag: 'n_arquivo_hesma_devolvida' }, { ouro: 300 }, { rep: 'memoria', v: 2 }, { trevas: 1, em: 'lider' }], ir: 'depois' },
        { t: 'Pedir a Yasmin que guarde silêncio, para a guarda não vir', se: [{ flag: 'n_arquivo_yasmin_lembra' }, { nao: { item: 'n_frasco_hesma' } }], fx: [{ flag: 'n_arquivo_silencio' }], ir: 'depois' },
        { t: 'Guardar Hesma sem contar a ninguém, por enquanto', fx: [{ flag: 'n_arquivo_hesma_guardada' }], ir: 'depois' }
      ]
    },
    fim_hesma: {
      txt: 'Uma semana depois, a palavra Hesma aparece escrita em vinte paredes de Mil Espelhos na mesma noite. A guarda raspa todas de manhã. Na noite seguinte, são quarenta.',
      fx: [{ tira: 'n_frasco_hesma' }],
      op: [
        { t: 'Ir ver as paredes de noite', ir: 'depois' },
        { t: 'Ficar longe de Mil Espelhos por uns tempos', ir: 'depois' }
      ]
    },
    fim: {
      txt: 'Ahmar escreve no livro de nomes, numa página nova: Yasmin, de Hesma. Abaixo, o nome de {lider}. — Para alguém lembrar — diz.',
      fx: [{ xp: 900 }, { ouro: 120 }, { missao: 'n_arquivo', fim: 'concluida' }],
      op: [
        { t: 'Ir embora do oásis', fim: true },
        { t: 'Escrever o nome de Hesma no livro também', fim: true }
      ]
    }
  }
});
