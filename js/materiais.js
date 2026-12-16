/* Crônicas de Vaelmor — MATERIAIS de forja (k: 'material', prefixo mat_): metais, pedras raras, runas e coisas místicas.
   Cada material tem raridade (SRD 5.1: comum, incomum, raro, muito raro), um peso no poder do item forjado e preço
   por unidade. O que cada um faz na forja mora em SRD.itens[id].mat (lido por js/forja.js):
     metal    { g: 'metal', rar, grau, traco?, sombrio? }  grau 0 comum, 1 fino, 2 +1, 3 +2, 4 +3; traco 'prata' (prateada,
              fere como arma mágica) ou 'leve' (armadura sem desvantagem em Furtividade e sem Força mínima)
     pedra    { g: 'pedra', rar, ef }                       ef: { vantPer: [perícia] } | { caVs: tipo } | { luz: 1 }
     runa     { g: 'runa', rar, t }                         na arma, dano extra do tipo t; no resto, resistência a t
     mistico  { g: 'mistico', rar, ef, efOutro?, sombrio? } ef: { xVs: tipo, t } | { caVs: tipo } | { res: t } | { x: t }
   sombrio: quem forja (ou encomenda) com ele ganha trevas +1.
   ONDE SE ACHA (docs/FORJA.md):
     - no saque dos monstros, pelo tipo e pelo nível de desafio (constructos e armados dão metal; elementais, gigantes e
       bichos de caverna, pedras; cultistas e ruínas, runas; mortos-vivos e Aspectos, coisas místicas): entra no SAQUE de
       js/bolso.js por embrulho (SAQUE.preparar, html, dividir e declarar), sem mexer no arquivo;
     - coletando ou minerando nos lugares que fazem sentido (minas, ruínas, cavernas, a vidraria, o recife), com teste
       de perícia e uma vez por dia em cada lugar (COLETA, abaixo; a tela fica em js/forja_2.js);
     - os comuns nas lojas (LOJAS[*].itens) e com o mascate (embrulho de MASCATE.gerarEstoque: um material por encontro,
       às vezes). As imagens são reais (js/acervo_materiais.js; créditos em docs/CREDITOS_MATERIAIS.md). */
'use strict';
C.arquivo('materiais');

const MATERIAIS = {
  GRUPO_N: { metal: 'Metal', pedra: 'Pedra rara', runa: 'Runa', mistico: 'Coisa mística' },
  GRUPOS_N: { metal: 'Metais', pedra: 'Pedras raras', runa: 'Runas', mistico: 'Coisas místicas' },
  RAR: ['comum', 'incomum', 'raro', 'muito_raro'],
  RAR_N: { comum: 'comum', incomum: 'incomum', raro: 'raro', muito_raro: 'muito raro' },
  GRAU_N: ['comum', 'fino', '+1', '+2', '+3'],
  TIPO_N: { 'morto-vivo': 'mortos-vivos', aspecto: 'Aspectos', fera: 'feras', elemental: 'elementais', corruptor: 'ínferos', constructo: 'constructos', humanoide: 'humanoides' },
  DEF: {
    /* ---------- metais: o principal; o grau dá a qualidade ---------- */
    mat_ferro: { n: 'Lingote de Ferro', g: 'metal', rar: 'comum', $: 2, grau: 0,
      desc: 'Uma barra de ferro de fundição, áspera e escura, do tamanho de um antebraço. É o que sobra quando as minas de Durnhal mandam o minério para o fogo. Sozinho não faz milagre: faz pregos, grades e espadas comuns.' },
    mat_aco: { n: 'Barra de Aço Temperado', g: 'metal', rar: 'comum', $: 15, grau: 1,
      desc: 'Aço dobrado e temperado em óleo na Forja Imperial de Ferrumgard, com a marca do Império batida a frio na ponta. Uma lâmina deste aço corta melhor e entorta menos.' },
    mat_prata: { n: 'Barra de Prata de Lei', g: 'metal', rar: 'incomum', $: 40, grau: 1, traco: 'prata',
      desc: 'Prata das galerias de Azhar, fundida em barra e carimbada pelo Arquivo. Os mortos e os bichos que mudam de pele não gostam dela: o fio prateado fere o que o ferro não fere.' },
    mat_ferro_morto: { n: 'Ferro-Morto', g: 'metal', rar: 'incomum', $: 120, grau: 2, sombrio: 1,
      desc: 'Um lingote escuro, fundido do minério que os condenados das Minas de Durn arrancam depois de mortos, porque a Morte não os quer, com as marcas dos capatazes batidas na face. É frio ao toque mesmo saído do fogo e nunca enferruja. Quem forja com ele usa o trabalho de quem não pode parar.' },
    mat_mithral: { n: 'Veio de Mithral', g: 'metal', rar: 'raro', $: 300, grau: 2, traco: 'leve',
      desc: 'Um punhado de mithral como sai da rocha, em fios crespos e claros como a lua, leve como madeira seca e mais duro que o aço. Vem dos veios mais fundos de Durnhal, onde os anões ainda cavam sem contar a ninguém. Uma armadura de mithral não faz barulho nem pesa nos ombros.' },
    mat_ferro_ceu: { n: 'Ferro-do-Céu', g: 'metal', rar: 'raro', $: 900, grau: 3,
      desc: 'Ferro de pedra caída do céu, crivado de buracos e de brilho de estrela. Os ferreiros velhos dizem que ele lembra de onde veio, e que a lâmina feita dele não aceita perder.' },
    mat_coracao_estrela: { n: 'Coração de Estrela', g: 'metal', rar: 'muito_raro', $: 3000, grau: 4,
      desc: 'O miolo de uma pedra do céu, cortado e polido, com um desenho de cristais cruzados que nenhum ferreiro consegue imitar. Ainda esquenta na mão de quem o segura muito tempo. Poucos mestres em Vaelmor aceitam tocar nele.' },

    /* ---------- pedras raras: um efeito menor ---------- */
    mat_vidro_morno: { n: 'Vidro Morno de Qal-Vitra', g: 'pedra', rar: 'comum', $: 10, ef: { luz: 1 },
      desc: 'Um caco grosso do vidro em que viraram as ruas da cidade queimada. Nunca esfria, e no escuro solta um brilho alaranjado, fraco como brasa coberta. Os catadores o vendem a quem precisa de luz e não quer carregar fogo.' },
    mat_granada: { n: 'Granada da Planície', g: 'pedra', rar: 'comum', $: 25, ef: { vantPer: ['intimidacao'] },
      desc: 'Pedra vermelho-escura que os despojadores catam no Campo das Mil Espadas, entre os ossos. Dizem que é sangue que a terra não conseguiu beber. Quem a leva no punho tem um olhar que faz os outros recuarem.' },
    mat_hematita: { n: 'Hematita de Durn', g: 'pedra', rar: 'comum', $: 30, ef: { caVs: 'fera' },
      desc: 'Pedra pesada, negra e espelhada, que solta um pó vermelho quando raspada. Os caçadores de Durnhal a prendem na armadura: os bichos sentem cheiro de ferro e erram o bote.' },
    mat_ambar: { n: 'Âmbar da Prisão', g: 'pedra', rar: 'incomum', $: 60, ef: { vantPer: ['intuicao'] },
      desc: 'Uma lasca de âmbar tirada das galerias onde os elfos selam os condenados vivos. Dentro há um inseto, ou um pedaço de alguém. Quem olha através dela percebe o que os outros tentam esconder.' },
    mat_lapis: { n: 'Lápis-lazúli de Sahrim', g: 'pedra', rar: 'incomum', $: 60, ef: { vantPer: ['investigacao'] },
      desc: 'Pedra azul-noite com pontos de ouro, da cor do teto dos túmulos reais. Os escribas de Sahrim moem um pouco dela na tinta para que as letras durem. Ajuda os olhos a achar o que está fora do lugar.' },
    mat_obsidiana: { n: 'Obsidiana do Poço', g: 'pedra', rar: 'incomum', $: 70, ef: { caVs: 'elemental' },
      desc: 'Vidro negro de vulcão, catado na boca do Poço das Brasas. Racha em lascas que cortam mais fundo que navalha. O fogo e a pedra viva reconhecem nela um parente e hesitam antes de bater.' },
    mat_jade: { n: 'Jade do Céu', g: 'pedra', rar: 'incomum', $: 80, ef: { caVs: 'corruptor' },
      desc: 'Jade verde-leite do Ermo Branco, polida num disco furado no meio, como os do Céu de Jade. Os monges de lá penduram um disco na porta para que nada de baixo entre. As coisas que sobem dos fossos de fogo não gostam de olhar para ela.' },
    mat_perola_negra: { n: 'Pérola Baça das Marés', g: 'pedra', rar: 'raro', $: 150, ef: { vantPer: ['percepcao'] },
      desc: 'Uma pérola baça, cinzenta como água de poço, que só nasce nas ostras do Recife dos Afogados; os mergulhadores a prendem num gancho de ouro para o mar não a pegar de volta. Os pescadores juram que ela escuta. Quem a carrega ouve o passo antes do passo.' },

    /* ---------- runas: dano elemental extra pequeno (na arma) ou resistência (no resto) ---------- */
    mat_runa_brasa: { n: 'Runa da Brasa', g: 'runa', rar: 'incomum', $: 75, t: 'fogo',
      desc: 'Uma pedra vermelha gravada com a marca do fogo, copiada dos selos de bronze do Portão de Qal-Vitra. Esquenta quando alguém por perto está com raiva.' },
    mat_runa_geada: { n: 'Runa da Geada', g: 'runa', rar: 'incomum', $: 75, t: 'frio',
      desc: 'Cristal de rocha gravado com o sinal do frio, que embaça o ar em volta. As sentinelas da Torre do Norte guardavam uma em cada bolso, e foram achadas congeladas assim mesmo.' },
    mat_runa_trovao: { n: 'Runa do Trovão', g: 'runa', rar: 'incomum', $: 75, t: 'trov',
      desc: 'Pedra-sangue gravada em volta, como um selo de rolar, com a marca que imita o som do trovão. Quando o chão treme, ela zumbe baixinho na mão.' },
    mat_runa_relampago: { n: 'Runa do Relâmpago', g: 'runa', rar: 'incomum', $: 75, t: 'raio',
      desc: 'Um cilindro de barro duro como pedra, gravado em volta com riscos em zigue-zague, achado nas ruínas de Ilim-Sar. Arrepia os pelos do braço de quem o segura e estala no escuro.' },
    mat_runa_cal: { n: 'Runa da Cal', g: 'runa', rar: 'incomum', $: 75, t: 'acido',
      desc: 'Um bloco de calcário das Caieiras, gravado com a palavra que os condenados riscam na parede antes de cair nos fornos. A cal da gravura nunca seca e come a pele de quem a esfrega.' },
    mat_runa_febre: { n: 'Runa da Febre', g: 'runa', rar: 'incomum', $: 75, t: 'ven',
      desc: 'Amuleto de pedra verde, gravado com a marca que se pinta na porta das casas fechadas pela febre no Vale Pútrido. Quem o carrega sua frio, mas não adoece.' },

    /* ---------- coisas místicas: efeito de lore, quase sempre com preço ---------- */
    mat_cinza_aspecto: { n: 'Cinza de Aspecto', g: 'mistico', rar: 'raro', $: 400, ef: { xVs: 'aspecto', t: 'ener' }, sombrio: 1,
      desc: 'O que sobra de um Aspecto quando ele cai: uma cinza fina que não suja os dedos e não se mistura ao vento. Guardada numa urna, pesa mais do que deveria. Uma lâmina temperada nela lembra a Morte de como se morre.' },
    mat_osso_sombra: { n: 'Osso de Sombra', g: 'mistico', rar: 'incomum', $: 80, ef: { caVs: 'morto-vivo' }, sombrio: 1,
      desc: 'Um osso fino e cinzento que fica onde uma sombra se desfez, leve como casca de ovo e frio como poço. Os mortos que andam não enxergam direito quem leva um dos deles. Quem o usa sonha com os que ainda estão presos.' },
    mat_lagrima: { n: 'Lágrima de Carpideira', g: 'mistico', rar: 'incomum', $: 100, ef: { xVs: 'morto-vivo', t: 'rad' },
      desc: 'Lágrimas de quem chora os mortos por ofício, secas num frasco de vidro até virarem sal claro. As carpideiras dizem que choram por quem não teve ninguém. Esfregadas numa lâmina, fazem os mortos que andam se lembrarem de que deviam estar deitados.' },
    mat_seiva: { n: 'Seiva Destilada', g: 'mistico', rar: 'raro', $: 250, ef: { res: 'necro' }, sombrio: 1,
      desc: 'Uma gota grossa e dourada da seiva que a Botica vende em Coração-de-Seiva. Todo mundo sabe de onde ela vem, e ninguém diz: dos anos colhidos nas aldeias humanas. Quem a leva junto do corpo resiste ao toque da morte, e alguém em algum lugar envelheceu por isso.' },
    mat_coral_negro: { n: 'Coral Negro', g: 'mistico', rar: 'incomum', $: 90, ef: { x: 'necro' }, efOutro: { res: 'frio' }, sombrio: 1,
      desc: 'Um ramo de coral negro do Recife dos Afogados, que cresce no escuro sobre os navios do fundo e abre os galhos como penas pretas. A ferida que ele faz apodrece por dentro. Quem o veste não sente mais o frio da água.' },
    mat_vidro_memoria: { n: 'Vidro de Memória', g: 'mistico', rar: 'raro', $: 200, ef: { caVs: 'aspecto' }, sombrio: 1,
      desc: 'Um espelho de mão de Sahrim, já sem moldura, que guarda a última lembrança de quem pagou o tributo diante dele. Às vezes o reflexo pisca fora de hora. Os Aspectos, quando olham, veem nele alguém que já levaram, e hesitam.' }
  },

  /* ---------- saque: o primeiro grupo que casa com o monstro dá a chance e a lista (peso) ---------- */
  CULTISTA: /cultista|sineiro|sacerdote|mago|bruxa|feiticeir|profet|necromant|acolit|clerig|vidente|devot|pregador|oracul|seita|xama/i,
  ARMA_NOME: /espada|lan[cç]a|machad|ma[cç]a|martelo|alabarda|besta|arco|mangual|tridente|adaga|cimitarra|rapieira|pique|clava|glaive|foice|faca/i,
  armado(m) { return m.tipo === 'humanoide' && (m.ac || []).some(a => a && a.a !== undefined && MATERIAIS.ARMA_NOME.test(a.n || '')); },
  SAQUE: [
    { se: m => m.tipo === 'aspecto', p: 1, q: '1d2', l: [['mat_cinza_aspecto', 1]] },
    { se: m => m.tipo === 'morto-vivo' && /sombra|espectro|aparicao|livido|fantasma|alma|vulto/.test(m.id), p: 0.4, l: [['mat_osso_sombra', 3], ['mat_lagrima', 1]] },
    { se: m => /afogad/.test(m.id), p: 0.35, l: [['mat_coral_negro', 3], ['mat_perola_negra', 1]] },
    { se: m => m.tipo === 'morto-vivo', p: 0.16, l: [['mat_osso_sombra', 2], ['mat_lagrima', 2]] },
    { se: m => /reflexo|vidro|espelho/.test(m.id), p: 0.5, l: [['mat_vidro_memoria', 2], ['mat_vidro_morno', 2], ['mat_prata', 1]] },
    { se: m => m.tipo === 'constructo', p: 0.5, l: [['mat_ferro', 6], ['mat_aco', 4], ['mat_ferro_morto', 2], ['mat_mithral', 1], ['mat_ferro_ceu', 0.4]] },
    { se: m => m.tipo === 'dragao', p: 0.85, l: [['mat_ferro_ceu', 2], ['mat_coracao_estrela', 1], ['mat_granada', 2], ['mat_obsidiana', 2]] },
    { se: m => /fogo|brasa|magma|salamandra|chamas|cinza/.test(m.id), p: 0.45, l: [['mat_vidro_morno', 3], ['mat_obsidiana', 2], ['mat_runa_brasa', 1]] },
    { se: m => /gelo|inverno|neve|geada/.test(m.id), p: 0.4, l: [['mat_runa_geada', 2], ['mat_jade', 1]] },
    { se: m => m.tipo === 'elemental' || /gargula|pedra|terra/.test(m.id), p: 0.45, l: [['mat_hematita', 3], ['mat_granada', 3], ['mat_obsidiana', 2], ['mat_jade', 1]] },
    { se: m => m.tipo === 'gigante', p: 0.35, l: [['mat_granada', 2], ['mat_hematita', 2], ['mat_ferro', 3], ['mat_aco', 1]] },
    { se: m => m.tipo === 'corruptor', p: 0.4, l: [['mat_runa_brasa', 2], ['mat_osso_sombra', 1], ['mat_jade', 1]] },
    { se: m => /seiva/.test(m.id) || m.tipo === 'planta', p: 0.3, l: [['mat_ambar', 3], ['mat_seiva', 1]] },
    { se: m => m.tipo === 'gosma' || m.tipo === 'aberracao', p: 0.25, l: [['mat_runa_cal', 2], ['mat_perola_negra', 1], ['mat_obsidiana', 1]] },
    { se: m => m.tipo === 'humanoide' && MATERIAIS.CULTISTA.test(`${m.id} ${m.n || ''}`), p: 0.22, l: [['mat_runa_brasa', 1], ['mat_runa_geada', 1], ['mat_runa_trovao', 1], ['mat_runa_relampago', 1], ['mat_runa_cal', 1], ['mat_runa_febre', 1]] },
    { se: m => MATERIAIS.armado(m), p: 0.15, l: [['mat_ferro', 5], ['mat_aco', 3], ['mat_granada', 1], ['mat_prata', 1]] }
  ],
  /* a raridade que o nível de desafio do monstro pode dar */
  ND_RAR: { comum: 0, incomum: 0.5, raro: 3, muito_raro: 8 },

  /* ---------- coleta: lugar -> o que se acha, a CD e a quantidade; dois jeitos de tentar por tipo de lugar ---------- */
  JEITOS: {
    mina: [['atletismo', 'Cavar o veio à força', 'mina'], ['natureza', 'Procurar o veio certo', 'mina']],
    ruina: [['investigacao', 'Revirar os escombros', 'ruina'], ['arcanismo', 'Ler as marcas nas pedras', '']],
    tumulo: [['religiao', 'Pedir licença aos mortos e recolher', ''], ['medicina', 'Separar o que serve dos restos', '']],
    mar: [['atletismo', 'Mergulhar no recife', 'ruina'], ['sobrevivencia', 'Esperar a maré baixa', '']],
    vidro: [['percepcao', 'Catar o que brilha', ''], ['atletismo', 'Quebrar e carregar', 'mina']],
    templo: [['religiao', 'Ajudar no velório e recolher', ''], ['persuasao', 'Pedir às carpideiras', '']],
    escoria: [['atletismo', 'Revirar a escória', 'mina'], ['investigacao', 'Procurar o que o fogo esqueceu', '']]
  },
  COLETA: {
    minas_durn: { t: 'Minerar nas galerias', tipo: 'mina', l: [['mat_ferro', 8, '1d4'], ['mat_hematita', 12, '1'], ['mat_ferro_morto', 15, '1'], ['mat_mithral', 19, '1']],
      txt: 'Ao lado de vocês, os mortos cavam sem parar e sem olhar para ninguém.' },
    m2_minas_prata: { t: 'Minerar na prata de Azhar', tipo: 'mina', l: [['mat_prata', 12, '1d2'], ['mat_lapis', 15, '1'], ['mat_mithral', 20, '1']],
      txt: 'Vocês trabalham no escuro, como os mineiros, para a prata não mostrar nada.' },
    m2_minas_brancas: { t: 'Minerar nos veios de gelo', tipo: 'mina', l: [['mat_ferro', 8, '1d3'], ['mat_jade', 14, '1'], ['mat_runa_geada', 16, '1'], ['mat_ferro_ceu', 20, '1']],
      txt: 'Dentro de cada parede de gelo há um homem de picareta erguida. Vocês cavam em volta.' },
    m2_ambar: { t: 'Lascar o âmbar das galerias', tipo: 'mina', l: [['mat_ambar', 12, '1d2'], ['mat_seiva', 18, '1']],
      txt: 'O âmbar cede em lascas. Vocês evitam olhar para o que está dentro dos blocos maiores.' },
    dunas_vidro: { t: 'Catar vidro nas dunas', tipo: 'vidro', l: [['mat_vidro_morno', 9, '1d3'], ['mat_vidro_memoria', 17, '1']],
      txt: 'Cada caco devolve um rosto. Às vezes não é o de quem está olhando.' },
    m2_poco_brasas: { t: 'Catar obsidiana na boca do poço', tipo: 'vidro', l: [['mat_vidro_morno', 9, '1d2'], ['mat_obsidiana', 13, '1d2'], ['mat_runa_brasa', 16, '1']],
      txt: 'O calor sobe do fundo com cheiro de cabelo queimado. Lá embaixo alguém grita há anos.' },
    qal_vitra: { t: 'Revirar as ruas de vidro', tipo: 'ruina', l: [['mat_vidro_morno', 9, '1d3'], ['mat_obsidiana', 13, '1'], ['mat_runa_brasa', 15, '1']],
      txt: 'As estátuas que eram gente acompanham vocês com os olhos de vidro.' },
    m2_vidrados: { t: 'Catar vidro no campo', tipo: 'vidro', l: [['mat_vidro_morno', 8, '1d3'], ['mat_obsidiana', 15, '1']],
      txt: 'Vocês catam só o que já está no chão. Quebrar uma das figuras seria outra coisa.' },
    campo_espadas: { t: 'Revirar o Campo das Mil Espadas', tipo: 'ruina', l: [['mat_ferro', 8, '1d3'], ['mat_aco', 11, '1d2'], ['mat_granada', 12, '1'], ['mat_runa_trovao', 16, '1']],
      txt: 'Algumas espadas ainda têm a mão agarrada no punho. Vocês deixam essas onde estão.' },
    torre_norte: { t: 'Revirar a torre congelada', tipo: 'ruina', l: [['mat_ferro', 8, '1d2'], ['mat_runa_geada', 14, '1'], ['mat_runa_relampago', 16, '1']],
      txt: 'A guarnição continua em posição de sentido. Ninguém do grupo encosta neles.' },
    m2_portao_selos: { t: 'Procurar nos arcos do portão', tipo: 'ruina', l: [['mat_ferro', 9, '1d2'], ['mat_runa_brasa', 14, '1'], ['mat_runa_trovao', 16, '1']],
      txt: 'Do outro lado das folhas de ferro, alguém bate, devagar, de tempos em tempos.' },
    m2_ilim_sar: { t: 'Procurar nas ruas apagadas', tipo: 'ruina', l: [['mat_lapis', 13, '1'], ['mat_runa_relampago', 15, '1'], ['mat_vidro_memoria', 18, '1']],
      txt: 'Nas paredes, a mesma palavra riscada mil vezes. Ninguém do grupo consegue lembrar qual era depois.' },
    tumulos_sal: { t: 'Recolher nos túmulos de sal', tipo: 'tumulo', l: [['mat_lapis', 13, '1'], ['mat_osso_sombra', 15, '1']],
      txt: 'Os reis apagados da história continuam deitados, de boca costurada.' },
    m2_caieiras: { t: 'Procurar nas pedreiras de cal', tipo: 'ruina', l: [['mat_runa_cal', 13, '1'], ['mat_hematita', 11, '1']],
      txt: 'A cal come as solas das botas. Os condenados nem levantam a cabeça.' },
    fossas: { t: 'Procurar nas fossas', tipo: 'tumulo', l: [['mat_runa_febre', 14, '1'], ['mat_osso_sombra', 16, '1']],
      txt: 'O cheiro da cal e da febre fica na roupa por dias.' },
    cemiterio_velho: { t: 'Recolher no campo dos sem-lápide', tipo: 'tumulo', l: [['mat_lagrima', 12, '1'], ['mat_osso_sombra', 14, '1']],
      txt: 'Ninguém aqui teve nome na pedra. Vocês pisam devagar.' },
    recife_afogados: { t: 'Mergulhar no recife', tipo: 'mar', l: [['mat_coral_negro', 13, '1'], ['mat_perola_negra', 17, '1']],
      txt: 'O coral tem forma de dedos, e a água em volta dele é fria demais para o mês.' },
    m2_carpideiras: { t: 'Recolher lágrimas com as carpideiras', tipo: 'templo', l: [['mat_lagrima', 12, '1d2']],
      txt: 'As carpideiras choram em turnos. Quando uma para, a outra começa.' },
    m2_sinos_enterrados: { t: 'Procurar entre os sinos enterrados', tipo: 'ruina', l: [['mat_runa_trovao', 15, '1']],
      txt: 'O chão treme, e todos os sinos soam a mesma nota, baixinho.' },
    m2_forja_funda: { t: 'Revirar a escória da Costa', tipo: 'escoria', l: [['mat_ferro', 8, '1d3'], ['mat_aco', 13, '1']],
      txt: 'Os foles sopram atrás de vocês. Os ferreiros surdos riem com as mãos da sujeira que vocês fazem.' }
  },
  /* ---------- lojas: os comuns em toda parte, alguns incomuns nas capitais que fazem sentido ---------- */
  LOJAS: {
    vila: ['mat_ferro'],
    porto: ['mat_ferro'],
    mercenario: ['mat_ferro', 'mat_aco'],
    ferro: ['mat_ferro', 'mat_aco', 'mat_hematita'],
    espelhos: ['mat_prata', 'mat_lapis', 'mat_vidro_morno'],
    seiva: ['mat_ambar'],
    brasa: ['mat_vidro_morno', 'mat_obsidiana'],
    farol: ['mat_ferro', 'mat_coral_negro'],
    m2_despojos: ['mat_ferro', 'mat_aco', 'mat_granada'],
    m2_caravana: ['mat_vidro_morno', 'mat_lapis'],
    m2_gelo: ['mat_ferro', 'mat_jade']
  },
  /* o mascate: só os comuns, uma unidade, às vezes */
  MASCATE: ['mat_ferro', 'mat_aco', 'mat_vidro_morno', 'mat_granada', 'mat_hematita'],
  MASCATE_CHANCE: 0.55,

  /* ---------- consultas ---------- */
  ids: () => Object.keys(MATERIAIS.DEF),
  de: id => (typeof SRD !== 'undefined' && SRD.itens[id] && SRD.itens[id].mat) || null,
  eh: id => !!MATERIAIS.de(id),
  doGrupo: g => MATERIAIS.ids().filter(id => MATERIAIS.DEF[id].g === g),
  ordemRar: r => MATERIAIS.RAR.indexOf(r),
  /* o que o material faz, em palavras, para a arma (arma: true) ou para o resto */
  efeitoTexto(id, arma) {
    const m = MATERIAIS.DEF[id];
    if (!m) return '';
    const dano = t => (typeof SRD !== 'undefined' && SRD.dano[t]) || t;
    const tipo = t => MATERIAIS.TIPO_N[t] || t;
    const per = l => l.map(p => (typeof SRD !== 'undefined' && SRD.pericias[p] ? SRD.pericias[p].n : p)).join(', ');
    if (m.g === 'metal') return `qualidade ${MATERIAIS.GRAU_N[m.grau]}${m.traco === 'prata' ? ', prateada (fere como arma mágica)' : m.traco === 'leve' ? ', leve (armadura sem desvantagem em Furtividade e sem Força mínima)' : ''}`;
    if (m.g === 'runa') return arma ? `dano extra ${dano(m.t)} (1d4 com uma runa; 1d6 com duas, do 5º nível em diante), ou resistência a ${dano(m.t)} com duas` : `resistência a ${dano(m.t)} (duas runas)`;
    const ef = !arma && m.efOutro ? m.efOutro : m.ef;
    if (ef.luz) return 'brilha como uma tocha';
    if (ef.vantPer) return `vantagem em ${per(ef.vantPer)}`;
    if (ef.caVs) return `+1 na CA contra ${tipo(ef.caVs)}`;
    if (ef.xVs) return `dano extra ${dano(ef.t)} contra ${tipo(ef.xVs)} (1d4; 1d6 com dois, do 5º nível em diante)`;
    if (ef.res) return `resistência a ${dano(ef.res)}`;
    if (ef.x) return arma ? `dano extra ${dano(ef.x)} (1d4; 1d6 com dois, do 5º nível em diante)` : '';
    return '';
  },
  /* o mesmo, sem número nenhum (a ficha de jogador da Biblioteca) */
  forcas(id) {
    const m = MATERIAIS.DEF[id];
    if (!m) return [];
    const out = [`${MATERIAIS.GRUPO_N[m.g]} de forja: entra num item feito numa forja ou por um mestre.`];
    const D = typeof BIBLIOTECA !== 'undefined' && BIBLIOTECA.DANO_P ? BIBLIOTECA.DANO_P : {};
    const tipo = t => MATERIAIS.TIPO_N[t] || t;
    if (m.g === 'metal') out.push(['Dá um item comum.', 'Dá um item de obra fina.', 'Dá um item encantado.', 'Dá um item muito encantado.', 'Dá um item lendário de tão encantado.'][m.grau] || 'Dá a qualidade do item.');
    if (m.traco === 'prata') out.push('O fio prateado fere o que só a magia fere.');
    if (m.traco === 'leve') out.push('A armadura feita dele não faz barulho nem pesa.');
    if (m.g === 'runa') out.push(`Na arma, cada golpe também fere com ${D[m.t] || m.t}; no resto, protege de ${D[m.t] || m.t}.`);
    const ef = m.ef || {};
    if (ef.luz) out.push('O item feito com ela brilha como uma tocha.');
    if (ef.vantPer) out.push(`Ajuda em ${ef.vantPer.map(p => (typeof SRD !== 'undefined' && SRD.pericias[p] ? SRD.pericias[p].n : p)).join(', ')}.`);
    if (ef.caVs) out.push(`Protege mais contra ${tipo(ef.caVs)}.`);
    if (ef.xVs) out.push(`Fere muito mais ${tipo(ef.xVs)}.`);
    if (ef.res) out.push(`Protege de ${D[ef.res] || ef.res}.`);
    if (ef.x) out.push(`Na arma, a ferida também se enche de ${D[ef.x] || ef.x}${m.efOutro && m.efOutro.res ? `; no resto, protege de ${D[m.efOutro.res] || m.efOutro.res}` : ''}.`);
    if (m.sombrio) out.push('Tem um preço: quem forja com ele afunda um pouco nas trevas.');
    return out;
  },
  /* onde se acha (para o mestre na Biblioteca e para docs/FORJA.md) */
  fontes(id) {
    const out = [];
    const L = typeof LOCAIS !== 'undefined' ? LOCAIS : {};
    const lugares = Object.entries(MATERIAIS.COLETA).filter(([l, c]) => L[l] && c.l.some(x => x[0] === id)).map(([l]) => L[l].n);
    if (lugares.length) out.push(`Coleta: ${lugares.join(', ')}.`);
    const tipos = [];
    for (const r of MATERIAIS.SAQUE) if (r.l.some(x => x[0] === id)) tipos.push(r);
    if (tipos.length) out.push('Às vezes no saque de monstros (pelo tipo da criatura).');
    const lojas = Object.entries(MATERIAIS.LOJAS).filter(([lid, l]) => l.includes(id) && typeof LOJAS !== 'undefined' && LOJAS[lid]).map(([lid]) => LOJAS[lid].n);
    if (lojas.length) out.push(`À venda: ${[...new Set(lojas)].join(', ')}.`);
    if (MATERIAIS.MASCATE.includes(id)) out.push('Às vezes com o mascate da estrada.');
    return out;
  },

  /* ---------- saque ---------- */
  rarOk(rar, nd) { return (typeof U !== 'undefined' ? U.ndNum(nd) : +nd || 0) >= (MATERIAIS.ND_RAR[rar] || 0); },
  sortear(l, rnd) {
    const tot = l.reduce((s, x) => s + x[1], 0);
    let r = rnd() * tot;
    for (const x of l) { r -= x[1]; if (r <= 0) return x[0]; }
    return l[l.length - 1][0];
  },
  /* o material de um monstro (instância do combate ou ficha do bestiário com id), ou null */
  regraDe(m) { return (m && MATERIAIS.SAQUE.find(r => { try { return r.se(m); } catch (e) { return false; } })) || null; },
  /* a chance da regra, menor nos monstros fracos (ND abaixo de 1): o material não infla a renda dos primeiros níveis */
  chanceDe(regra, m) {
    if (!regra) return 0;
    if (regra.p >= 1) return 1;
    const nd = typeof U !== 'undefined' && U.ndNum ? U.ndNum(m.nd) : 1;
    return regra.p * Math.max(0.25, Math.min(1, nd));
  },
  /* o valor médio (po, preço de tabela) do material que um monstro deixa: a régua do saque (tools/teste_forja.js) */
  esperado(m) {
    const regra = MATERIAIS.regraDe(m);
    if (!regra || m.invocado) return 0;
    const lista = regra.l.filter(([id]) => MATERIAIS.DEF[id] && MATERIAIS.rarOk(MATERIAIS.DEF[id].rar, m.nd));
    if (!lista.length) return 0;
    const tot = lista.reduce((s, x) => s + x[1], 0);
    const media = lista.reduce((s, [id, w]) => s + (w / tot) * MATERIAIS.DEF[id].$, 0);
    const nd = typeof U !== 'undefined' && U.ndNum ? U.ndNum(m.nd) : 1;
    const q = regra.q ? (typeof U !== 'undefined' && U.media ? U.media(regra.q) : 1.5) : nd >= 5 ? 1.4 : 1;
    return MATERIAIS.chanceDe(regra, m) * media * q;
  },
  doMonstro(m, rnd) {
    rnd = rnd || Math.random;
    if (!m || m.invocado) return null;
    const regra = MATERIAIS.SAQUE.find(r => { try { return r.se(m); } catch (e) { return false; } });
    if (!regra) return null;
    const lista = regra.l.filter(([id]) => MATERIAIS.DEF[id] && MATERIAIS.rarOk(MATERIAIS.DEF[id].rar, m.nd));
    if (!lista.length || rnd() >= MATERIAIS.chanceDe(regra, m)) return null;
    const id = MATERIAIS.sortear(lista, rnd);
    let q = 1;
    if (regra.q) q = Math.max(1, Math.round(typeof U !== 'undefined' ? U.rolar(regra.q).total : 1));
    else if ((typeof U !== 'undefined' ? U.ndNum(m.nd) : 0) >= 5 && rnd() < 0.4) q = 2;
    return { id, q };
  },
  saqueDe(lista, rnd) {
    const out = {};
    for (const m of lista || []) { const r = MATERIAIS.doMonstro(m, rnd); if (r) out[r.id] = (out[r.id] || 0) + r.q; }
    return out;
  },
  textoBens(m) {
    return Object.entries(m || {}).filter(([, q]) => q > 0).map(([id, q]) => `${q > 1 ? q + '× ' : ''}${SRD.itens[id] ? SRD.itens[id].n : id}`).join(', ');
  },
  /* dá os materiais em rodízio, começando por quem tem menos */
  dividir(m, lista) {
    const vivos = (lista || []).filter(Boolean);
    if (!vivos.length) return [];
    const recebidos = vivos.map(h => ({ h, itens: {} }));
    let i = Math.floor(Math.random() * vivos.length);
    for (const [id, q] of Object.entries(m || {})) for (let k = 0; k < q; k++) { const r = recebidos[i % vivos.length]; darItem(id, 1, r.h); r.itens[id] = (r.itens[id] || 0) + 1; i++; }
    return recebidos.filter(r => Object.keys(r.itens).length);
  },

  /* ---------- coleta ---------- */
  coletaAqui() { return typeof G !== 'undefined' && G && LOCAIS[G.local] ? MATERIAIS.COLETA[G.local] || null : null; },
  chaveDia: () => `coleta:${G.local}:${Math.floor(G.dia)}`,
  coletouHoje: () => !!(G.usados || {})[MATERIAIS.chaveDia()],
  ferramentaBonus(h, uso) {
    /* a ferramenta certa no bolso ou no corpo: vantagem; a forjada soma o grau */
    let vant = false, b = 0;
    for (const id of Object.keys(h.mochila || {}).concat(typeof equipados === 'function' ? equipados(h) : [])) {
      const it = SRD.itens[id];
      if (!it || !it.ferr || it.ferr !== uso) continue;
      vant = true; b = Math.max(b, it.ferrB || 0);
    }
    return { vant, b };
  },
  /* uma tentativa de um herói; jeito = índice em JEITOS[tipo]. Devolve { h, r, achado: { id, q } | null, ferido } */
  tentar(h, jeito) {
    const c = MATERIAIS.coletaAqui();
    if (!c || !h) return null;
    const j = (MATERIAIS.JEITOS[c.tipo] || [])[jeito] || (MATERIAIS.JEITOS[c.tipo] || [])[0];
    if (!j) return null;
    const fe = j[2] ? MATERIAIS.ferramentaBonus(h, j[2]) : { vant: false, b: 0 };
    const r = testeHeroi(h, { per: j[0], cd: 0, vant: fe.vant });
    const total = r.total + fe.b;
    let achado = null, ferido = 0;
    if (r.d20 === 1) {
      ferido = typeof U !== 'undefined' ? U.rolar('1d6').total : 3;
      h.pv = Math.max(1, (h.pv || 1) - ferido);
    } else {
      const possiveis = c.l.filter(x => MATERIAIS.DEF[x[0]] && total >= x[1]).sort((a, b) => b[1] - a[1]);
      if (possiveis.length) {
        const x = possiveis[0];
        let q = Math.max(1, U.rolar(x[2]).total);
        if (total >= x[1] + 5 && x[2] === '1') q++;
        achado = { id: x[0], q };
        darItem(x[0], q, h);
      }
    }
    return { h, r, total, bonus: fe.b, vant: fe.vant, achado, ferido, jeito: j };
  },
  /* o dia de coleta: quem trabalha (ids) e o jeito de cada um ({ hid: índice }); marca o dia e passa meio dia */
  coletar(hids, jeitos) {
    const c = MATERIAIS.coletaAqui();
    if (!c) return { erro: 'Aqui não há o que coletar.' };
    if (G.combate || G.cena) return { erro: 'Agora não.' };
    if (MATERIAIS.coletouHoje()) return { erro: 'Vocês já reviraram este lugar hoje. Amanhã o veio descansa.' };
    const juntos = H.grupo().filter(h => h.local === G.local && h.pv > 0);
    const quem = (hids && hids.length ? hids : juntos.map(h => h.id)).map(id => H.porId(id)).filter(h => h && juntos.includes(h));
    if (!quem.length) return { erro: 'Ninguém em condição de trabalhar.' };
    G.usados = G.usados || {};
    G.usados[MATERIAIS.chaveDia()] = 1;
    const res = quem.map(h => MATERIAIS.tentar(h, (jeitos || {})[h.id] || 0)).filter(Boolean);
    passarDias(0.5);
    for (const x of res) registrar(x.achado ? `${x.h.nome} coletou ${x.achado.q > 1 ? x.achado.q + '× ' : ''}${SRD.itens[x.achado.id].n} em ${LOCAIS[G.local].n}.` : x.ferido ? `${x.h.nome} se feriu coletando em ${LOCAIS[G.local].n}.` : `${x.h.nome} não achou nada que preste em ${LOCAIS[G.local].n}.`);
    if (typeof Salvar !== 'undefined') Salvar.gravar();
    return { res, c };
  },

  /* ---------- registro (itens, lojas, embrulhos) ---------- */
  registrar() {
    for (const [id, m] of Object.entries(MATERIAIS.DEF)) {
      const mat = { g: m.g, rar: m.rar };
      for (const k of ['grau', 'traco', 'ef', 'efOutro', 't', 'sombrio']) if (m[k] !== undefined) mat[k] = m[k];
      if (!SRD.itens[id]) C.item(id, { n: m.n, k: 'material', $: m.$, desc: m.desc, mat });
    }
    if (typeof LOJAS !== 'undefined') for (const [lid, l] of Object.entries(MATERIAIS.LOJAS)) if (LOJAS[lid]) {
      LOJAS[lid].itens = LOJAS[lid].itens || [];
      for (const id of l) if (!LOJAS[lid].itens.includes(id)) LOJAS[lid].itens.push(id);
    }
  },
  instalar() {
    if (MATERIAIS._instalado) return;
    MATERIAIS._instalado = true;
    /* o saque: os corpos guardam também o material, e o grupo decide junto com as moedas */
    if (typeof SAQUE !== 'undefined') {
      const prep0 = SAQUE.preparar, html0 = SAQUE.html, div0 = SAQUE.dividir, decl0 = SAQUE.declarar, priv0 = SAQUE.privado;
      SAQUE.preparar = function (st) {
        const r = prep0.apply(this, arguments);
        try { if (st && st.saque) { const m = MATERIAIS.saqueDe((st.inim || []).filter(x => !x.invocado)); if (Object.keys(m).length) st.saque.mat = m; } } catch (e) { console.error(e); }
        return r;
      };
      SAQUE.html = function (st) {
        let h = html0.apply(this, arguments);
        try {
          const s = st && st.saque;
          if (s && s.mat && Object.keys(s.mat).length && !s.feito) {
            const linha = `<p class="mini mat-saque">Material de forja nos restos: ${U.esc(MATERIAIS.textoBens(s.mat))}.</p>`;
            h = h.replace(/(<p class="mini">[^]*?<\/p>)/, `$1${linha}`);
            if (!/data-v="dividir"/.test(h)) h = h.replace('<div class="cb-botoes">', '<div class="cb-botoes"><button data-a="bol_saque" data-v="dividir" data-foco>Recolher o material</button>');
          }
        } catch (e) { console.error(e); }
        return h;
      };
      SAQUE.dividir = function (st, lista) {
        const s = st && st.saque;
        const mat = s && !s.feito && s.mat ? s.mat : null;
        if (mat) delete s.mat;
        const soMat = mat && s && BOLSO.contagem(s.m || {}) === 0 && !s.pocao;
        let r;
        if (soMat) s.feito = true; else r = div0.apply(this, arguments);
        if (mat) {
          const rec = MATERIAIS.dividir(mat, lista);
          if (rec.length && typeof CB !== 'undefined' && CB.log) CB.log(`Material de forja: ${rec.map(x => `${x.h.nome} fica com ${MATERIAIS.textoBens(x.itens)}`).join('; ')}.`, 'sis');
        }
        return r;
      };
      /* quem revista sozinho vê o material também; se diz que não havia nada, fica com ele */
      SAQUE.privado = function () {
        const r = priv0.apply(this, arguments);
        try {
          const st = G.combate, m = UI.modais[UI.modais.length - 1];
          if (st && st.saque && st.saque.mat && m && typeof m.html === 'function' && !m._mat) {
            const h0 = m.html; m._mat = 1;
            m.html = () => h0().replace('</b>', `</b>, e também ${U.esc(MATERIAIS.textoBens(st.saque.mat))}`);
          }
        } catch (e) { console.error(e); }
        return r;
      };
      SAQUE.declarar = function (v) {
        const st = G.combate, s = st && st.saque, quem = H.porId(SAQUE._quem);
        let mat = null;
        if (v === 'tudo_meu' && s && s.mat && quem) { mat = s.mat; delete s.mat; for (const [id, q] of Object.entries(mat)) darItem(id, q, quem); }
        const n0 = (G.furtos || []).length;
        const r = decl0.apply(this, arguments);
        if (mat) {
          const f = (G.furtos || []).slice(n0).find(x => x.ladrao === quem.id);
          if (f && f.bens) { f.bens.itens = f.bens.itens || {}; for (const [id, q] of Object.entries(mat)) f.bens.itens[id] = (f.bens.itens[id] || 0) + q; }
          else if (typeof FURTO !== 'undefined') FURTO.registrar({ ladrao: quem.id, vitima: '_grupo', bens: { itens: Object.assign({}, mat), moedas: BOLSO.vazio() }, rastro: 3, como: 'saque' });
        } else if (s && s.mat && v !== 'tudo_meu') {
          /* as moedas acabaram na mão de quem revistou, mas o material ficou à vista: vai para todos */
          const sobra = s.mat; delete s.mat;
          MATERIAIS.dividir(sobra, SAQUE.vivos ? SAQUE.vivos() : H.grupo());
        }
        return r;
      };
    }
    /* a Biblioteca: um grupo próprio, o que cada material faz em palavras e de onde vem */
    if (typeof BIBLIOTECA !== 'undefined' && !BIBLIOTECA._mat) {
      BIBLIOTECA._mat = 1;
      const B = BIBLIOTECA;
      if (Array.isArray(B.GRUPOS) && !B.GRUPOS.some(g => g[0] === 'material')) {
        const i = B.GRUPOS.findIndex(g => g[0] === 'provisao');
        B.GRUPOS.splice(i < 0 ? B.GRUPOS.length : i, 0, ['material', 'Materiais de forja']);
      }
      if (B.TIPO_N) B.TIPO_N.material = 'Material de forja';
      const emb = (nome, f) => { if (typeof B[nome] === 'function') { const o = B[nome]; B[nome] = function () { return f.call(this, o, ...arguments); }; } };
      emb('forcas', (o, id) => { const it = SRD.itens[id]; return it && it.k === 'material' ? MATERIAIS.forcas(id) : o.call(B, id); });
      emb('categoria', (o, it) => (it && it.k === 'material' && it.mat ? `${(MATERIAIS.GRUPO_N[it.mat.g] || '').toLowerCase()}, ${MATERIAIS.RAR_N[it.mat.rar] || ''}` : o.call(B, it)));
      emb('numeros', (o, id) => {
        const out = o.call(B, id), it = SRD.itens[id];
        if (it && it.k === 'material' && it.mat) {
          out.push(['Grupo', MATERIAIS.GRUPO_N[it.mat.g]], ['Raridade', MATERIAIS.RAR_N[it.mat.rar]]);
          out.push(['Na arma', MATERIAIS.efeitoTexto(id, true) || 'nada']);
          if (it.mat.g !== 'metal') out.push(['No resto', MATERIAIS.efeitoTexto(id, false) || 'nada']);
          if (it.mat.sombrio) out.push(['Preço na alma', 'trevas +1 para quem forja com ele']);
        }
        return out;
      });
      emb('onde', (o, id) => (MATERIAIS.eh(id) ? MATERIAIS.fontes(id).concat(o.call(B, id).filter(t => !/^À venda|Achado pelo caminho/.test(t))) : o.call(B, id)));
      emb('resumo', (o, it, id) => (it && it.k === 'material' && it.mat && B.mestre && B.mestre() ? `${MATERIAIS.RAR_N[it.mat.rar]} · ${BOLSO.texto(BOLSO.pc(it.$))}` : o.call(B, it, id)));
    }
    /* o mascate: às vezes um material comum, uma unidade, com o ágio dele */
    if (typeof MASCATE !== 'undefined' && MASCATE.gerarEstoque && !MASCATE.gerarEstoque._mat) {
      const g0 = MASCATE.gerarEstoque;
      MASCATE.gerarEstoque = function () {
        const est = g0.apply(this, arguments);
        try { MATERIAIS.noFardo(est); } catch (e) { console.error(e); }
        return est;
      };
      MASCATE.gerarEstoque._mat = 1;
    }
  },
  noFardo(est) {
    if (!est || !Array.isArray(est.itens) || est.itens.length >= 10 || typeof MASCATE === 'undefined') return;
    const st = MASCATE.st();
    const rnd = MASCATE.rng(MASCATE.semente('material|' + (st ? st.n : 0)));
    if (rnd() >= MATERIAIS.MASCATE_CHANCE) return;
    const lista = MATERIAIS.MASCATE.filter(id => SRD.itens[id] && !est.itens.some(x => x.id === id));
    if (!lista.length) return;
    const id = lista[Math.floor(rnd() * lista.length)];
    est.itens.push({ id, q: 1, cat: 'curiosidade', preco: MASCATE.preco(id, 'curiosidade'), rar: MASCATE.raridade(id), nota: 'para a forja' });
  }
};

MATERIAIS.registrar();
MATERIAIS.instalar();
