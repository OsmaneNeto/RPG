/* Crônicas de Vaelmor — A FORJA: confecção de armas, armaduras, escudos, focos e ferramentas (lógica; a tela fica em
   js/forja_2.js). Números e porquês: docs/FORJA.md. Teste: node tools/teste_forja.js.

   ONDE: num lugar com serviço 'ferreiro' (a forja do lugar), ao lado de um especialista (os PNJs fj_*, cada um na sua
   cidade, com a própria oficina), ou no campo, só com Ferramentas de Ferreiro e a proficiência nelas (o item sai pior).
   O TIPO: qualquer arma do SRD (as que faltavam entram aqui como bases, BASES), armaduras, o escudo, cajados e focos,
   ferramentas e utensílios. Sem limite: toda arma e armadura comum de SRD.itens vira tipo.
   OS MATERIAIS (js/materiais.js): um metal principal (a quantidade é a massa do tipo; cada unidade a mais ajuda no
   teste), e no máximo uma pedra, uma runa e uma coisa mística. O RESULTADO é calculado (montar):
     metal -> qualidade (comum, fino, +1, +2, +3); pedra -> efeito menor; runa -> dano elemental extra ou resistência;
     místico -> efeito de lore (contra mortos-vivos, contra Aspectos), com trevas se for sombrio.
   TETO pelo nível médio do grupo e pela raridade do SRD (o poder): +1 e dado extra até 1d4 no patamar 1 a 4; +2 e
   1d6 do 5º; +3 só do 9º; armadura +3 nunca (lendária). O TESTE: Força com ferramentas de ferreiro (proficiência,
   forja +2, metal a mais, vantagem com o especialista da área) e Arcanismo para runas e coisas místicas, com CD pela
   raridade. Falhar gasta metade do material e não cria o item. TEMPO em dias (G.dia avança) e CUSTO em ouro: aluguel
   da forja, diária do especialista e o ofício, que garante que o item nunca sai mais barato que o mesmo item mágico da
   loja ou do mascate (o PISO: 1,5 vez o preço de tabela, o ágio máximo do mascate).
   O ITEM CRIADO: nome e descrição do jogador, IMAGEM OBRIGATÓRIA (PNG, JPEG ou WebP conferida pelos bytes, até
   ~200 KB, 16 a 1024 px). Fica em G.itensCriados[id] = { def, img, autor, dia } e entra em SRD.itens[id] (com
   img: { src, autor }, que js/acervo_itens.js mostra na loja, na mochila, na ficha e na Biblioteca) quando o save
   abre (embrulho de Salvar.abrir), quando o jogo começa e antes de cada desenho (o espelho da mesa online).
   MESA ONLINE: FORJA.criar(def, img) é a ação de jogo que o anfitrião executa; confere tudo (tipo, materiais, quem,
   onde, teto, ouro, nome e a imagem) e devolve { ok, id, texto } ou { ok: false, erro }. FORJA.previa(def) é o mesmo
   cálculo sem efeito nenhum. */
'use strict';
C.arquivo('forja');
/* caracteres de controle e de direcao (e os sinais de tag), tirados de todo texto que vem do jogador */
const FORJA_CTRL = new RegExp('[' + [[0, 0x1f], [0x7f, 0x9f], [0x200b, 0x200f], [0x2028, 0x2029], [0x202a, 0x202e], [0x2066, 0x2069], [0xfeff, 0xfeff]].map(([a, b]) => String.fromCharCode(a) + '-' + String.fromCharCode(b)).join('') + '<>]', 'g');

/* ---------- os especialistas (nome e lore originais) ---------- */
const FORJA_ESP = {
  fj_orlo: { n: 'Orlo Fole-Negro', papel: 'pregueiro-mor da Forja Funda', local: 'm2_forja_funda', area: 'metal', bonus: 6, diaria: 6, ensina: 1,
    desc: 'Ferreiro velho e surdo, de braços queimados até o cotovelo e avental de couro grosso. Perdeu a audição no martelo e fala com as mãos; um aprendiz traduz. Bate os pregos de Brumafunda há trinta anos e diz que um prego bem feito segura um morto melhor que uma reza.' },
  fj_aulo: { n: 'Aulo Brasaterna', papel: 'armeiro da Forja Imperial', local: 'ferrumgard', area: 'metal', bonus: 9, diaria: 25,
    desc: 'Armeiro homem, velho, de barba chamuscada, com a marca do Juramento no peito que ele mesmo forjou. Faz as lâminas dos juramentados de Ferrumgard e cobra caro de quem não é. Não pergunta para que serve a arma, só quanto o cliente pode pagar.' },
  fj_sefet: { n: 'Sefet dos Mil Selos', papel: 'gravadora de runas', local: 'mil_espelhos', area: 'runa', bonus: 8, diaria: 15,
    desc: 'Gravadora gnoma, mulher de dedos manchados de pó azul, que trabalha numa banca sem espelho na Cidade dos Mil Espelhos. Grava em pedra as marcas que o Arquivo proíbe de escrever em papel. Diz que uma runa é uma lembrança que ninguém consegue cobrar como tributo.' },
  fj_tamis: { n: 'Tâmis Cinza-Fria', papel: 'catador e gravador de runas de fogo', local: 'posto_brasa', area: 'runa', bonus: 6, diaria: 8, oficina: 1,
    desc: 'Catador velho do Posto da Brasa, homem de mãos queimadas, que aprendeu a ler as marcas das ruas de Qal-Vitra. Tem uma bigorna pequena atrás da barraca e grava runas com um prego aquecido. Não entra mais na cidade queimada: diz que da última vez uma estátua chamou o nome dele.' },
  fj_ilvara: { n: 'Ilvara Tolmen', papel: 'alquimista', local: 'coracao_seiva', area: 'mistico', bonus: 8, diaria: 15, oficina: 1,
    desc: 'Alquimista elfa, mulher de cabelo cortado rente, que largou a Botica da Seiva quando descobriu de que eram feitas as gotas que vendia. Mora num porão de raízes em Coração-de-Seiva e trabalha com cinza, sal e osso. Não vende seiva a ninguém, mas sabe pôr numa lâmina o que os mortos temem.' },
  fj_bertolda: { n: 'Bertolda Três-Dedos', papel: 'artífice dos despojos', local: 'm2_despojos', area: 'artificio', bonus: 7, diaria: 10, ensina: 1,
    desc: 'Artífice mulher, viúva de três guerras, com dois dedos a menos na mão esquerda. Faz picaretas, lanternas, ganchos e escudos com o que se tira dos mortos da Planície, e cobra barato de quem traz o próprio ferro.' }
};
for (const [id, e] of Object.entries(FORJA_ESP)) if (!C.pnjs[id]) C.pnj(id, { n: e.n, desc: e.desc });

const FORJA = {
  CFG: {
    PISO_MAGICO: 1.5,       // o item com poder nunca sai por menos que o mascate cobra pelo mesmo poder (1,5x a tabela da loja)
    PISO_COMUM: 0.75,       // o comum e o fino, 75% (a loja ganha no balcão)
    ALUGUEL: 2,             // po por dia de forja do lugar
    FORJA_BONUS: 2,         // a forja boa ajuda no teste
    EXTRA_MAX: 2,           // cada unidade de metal além da massa: +1 no teste, até +2
    CD: { mundano: 10, comum: 12, incomum: 14, raro: 17, muito_raro: 20 },
    PERDA: 0.5,             // a falha gasta metade (arredondada para cima) de cada material
    ENCOMENDA: 2,           // o especialista que faz sozinho cobra duas diárias por dia
    APRENDER: { dias: 10, po: 60 },
    NOME_MAX: 40, DESC_MAX: 200,
    IMG_MAX: 200 * 1024, IMG_LADO: 512, IMG_LADO_MIN: 16, IMG_LADO_MAX: 1024,
    TETO: [{ ate: 4, bonus: 1, dado: '1d4', poder: 3, rar: 'incomum' }, { ate: 8, bonus: 2, dado: '1d6', poder: 6, rar: 'raro' }, { ate: 99, bonus: 3, dado: '1d6', poder: 9, rar: 'muito_raro' }],
    /* pontos de poder (raridade do SRD: 0 mundano, até 1 comum, até 3 incomum, até 6 raro, até 9 muito raro) */
    PODER_BONUS: { arma: [0, 2, 5, 8], escudo: [0, 2, 5, 8], foco: [0, 2, 5, 8], armadura: [0, 4, 7, 99], ferramenta: [0, 0.5, 1, 3, 6] },
    PODER: { fino: 0.5, prata: 0.5, leve: 1, dado: { '1d4': 1, '1d6': 2 }, res: 2, vantPer: 1, caVs: 1, luz: 0 },
    /* valor do mesmo poder nas lojas do mundo (po): a régua do piso */
    VALOR_BONUS: { arma: [0, 500, 1500, 5000], escudo: [0, 500, 1500, 5000], foco: [0, 1200, 3600, 9000], armadura: [0, 1500, 4500, 0], ferramenta: [0, 25, 150, 600, 2000] },
    VALOR: { fino: { arma: 100, armadura: 100, outro: 25 }, prata: 100, leve: 400, x: { '1d4': 250, '1d6': 500 }, xVs: { '1d4': 400, '1d6': 760 }, res: 400, vantPer: 300, caVs: 300, luz: 25 }
  },
  RAR_N: { mundano: 'comum de loja', comum: 'comum', incomum: 'incomum', raro: 'raro', muito_raro: 'muito raro', lendario: 'lendário' },
  ESP: FORJA_ESP,

  /* ---------- as bases que o SRD tem e o jogo ainda não tinha, e os focos e ferramentas ---------- */
  BASES: {
    clava: { n: 'Clava', k: 'arma', cat: 'simples', d: '1d4', t: 'cont', p: ['leve'], $: 0.1, desc: 'Um pedaço de pau duro, engrossado na ponta. A arma de quem não tem outra, e de quem não precisa.' },
    clava_grande: { n: 'Clava Grande', k: 'arma', cat: 'simples', d: '1d8', t: 'cont', p: ['duas_maos'], $: 0.2, desc: 'Um tronco curto e nodoso, cravejado de nós e de pregos tortos. Pede as duas mãos e pouco juízo.' },
    martelo_leve: { n: 'Martelo Leve', k: 'arma', cat: 'simples', d: '1d4', t: 'cont', p: ['leve', 'arremesso'], $: 2, desc: 'Martelo de mão, de cabo curto, bom de bater e de atirar. Todo ferreiro tem três.' },
    foice_curta: { n: 'Foice Curta', k: 'arma', cat: 'simples', d: '1d4', t: 'cort', p: ['leve'], $: 1, desc: 'Lâmina curva de colher trigo, presa num cabo de mão. Nas aldeias, a primeira arma de quem se revolta.' },
    glaive: { n: 'Glaive', k: 'arma', cat: 'marciais', d: '1d10', t: 'cort', p: ['pesada', 'alcance', 'duas_maos'], $: 20, desc: 'Lâmina larga de um gume na ponta de uma haste comprida. Corta de longe, por cima do escudo do vizinho.' },
    lanca_montaria: { n: 'Lança de Montaria', k: 'arma', cat: 'marciais', d: '1d12', t: 'perf', p: ['pesada', 'alcance', 'duas_maos'], $: 10, desc: 'Lança longa e grossa de cavaleiro. Sem cavalo, pede as duas mãos e as costas firmes.' },
    pique: { n: 'Pique', k: 'arma', cat: 'marciais', d: '1d10', t: 'perf', p: ['pesada', 'alcance', 'duas_maos'], $: 5, desc: 'Haste de quase três homens de altura com uma ponta de ferro. Em fileira, para uma carga de cavalos.' },
    malho: { n: 'Malho', k: 'arma', cat: 'marciais', d: '2d6', t: 'cont', p: ['pesada', 'duas_maos'], $: 10, desc: 'Marreta de guerra de cabeça de ferro maciço. Não corta nada: quebra.' },
    maca_estrela: { n: 'Maça-Estrela', k: 'arma', cat: 'marciais', d: '1d8', t: 'perf', p: [], $: 15, desc: 'Cabeça de ferro cravejada de espinhos num cabo de madeira. Fura o elmo e o que está dentro.' },
    picareta_guerra: { n: 'Picareta de Guerra', k: 'arma', cat: 'marciais', d: '1d8', t: 'perf', p: [], $: 5, desc: 'Bico de ferro grosso num cabo curto, feito para atravessar placa e cota. Lembra a ferramenta de mina, e não por acaso.' },
    chicote: { n: 'Chicote', k: 'arma', cat: 'marciais', d: '1d4', t: 'cort', p: ['acuidade', 'alcance'], $: 2, desc: 'Couro trançado com a ponta lastreada. Arma de capataz, de carcereiro e de domador.' },
    zarabatana: { n: 'Zarabatana', k: 'arma', cat: 'marciais', d: '1', t: 'perf', p: ['distancia'], $: 10, desc: 'Um tubo de junco comprido que atira dardos finos com um sopro. Mata pouco, e em silêncio.' },
    besta_pesada: { n: 'Besta Pesada', k: 'arma', cat: 'marciais', d: '1d10', t: 'perf', p: ['distancia', 'pesada', 'duas_maos'], $: 50, desc: 'Besta grande, de arco de aço, armada com manivela. Demora a carregar e atravessa um homem de armadura.' },
    foice_guerra: { n: 'Foice de Guerra', k: 'arma', cat: 'marciais', d: '1d10', t: 'cort', p: ['pesada', 'duas_maos'], $: 15, desc: 'Lâmina curva de foice presa de ponta numa haste, com um espigão de lado para puxar o cavaleiro da sela. Arma de milícia de camponeses, das que se fazem quando os senhores levam as espadas.' },
    acolchoada: { n: 'Armadura Acolchoada', k: 'armadura', tipo: 'leve', ca: 11, furt: 1, $: 5, desc: 'Gibão de várias camadas de pano costuradas, recheado de estopa. Quente, barulhento e melhor que nada.' },
    cota_aneis: { n: 'Cota de Anéis', k: 'armadura', tipo: 'pesada', ca: 14, furt: 1, $: 30, desc: 'Couro grosso com anéis de ferro costurados por cima. Pesa como uma cota de malha e protege menos.' },
    varinha: { n: 'Varinha', k: 'acessorio', foco: 'arcano', $: 10, desc: 'Uma vareta lisa de madeira escura ou de marfim, da medida de um antebraço. Serve de foco a quem conjura.' },
    orbe: { n: 'Orbe de Cristal', k: 'acessorio', foco: 'arcano', $: 20, desc: 'Uma esfera de cristal que cabe na palma da mão. Os magos olham através dela para não olhar direto.' },
    totem: { n: 'Totem de Raiz', k: 'acessorio', foco: 'druidico', $: 1, desc: 'Um pedaço de raiz ou de chifre entalhado e amarrado com tiras de couro. O foco de quem fala com o mato.' },
    picareta: { n: 'Picareta de Mineiro', k: 'acessorio', ferr: 'mina', $: 2, desc: 'Ferramenta de cavar pedra, de cabo de freixo gasto pela mão de outro mineiro. Com ela se tira mais do veio.' },
    lanterna: { n: 'Lanterna Furta-Fogo', k: 'acessorio', luz: 1, $: 10, desc: 'Lanterna de ferro com uma portinhola que esconde a chama. Ilumina para a frente, e só quando se quer.' },
    gancho: { n: 'Gancho de Escalada', k: 'acessorio', ferr: 'ruina', $: 2, desc: 'Gancho de três pontas com um olhal para a corda. Para subir muro de ruína e descer em poço sem fundo.' },
    ferramentas_ferreiro: { n: 'Ferramentas de Ferreiro', k: 'acessorio', ferr: 'forja', $: 20, desc: 'Tenazes, martelos, punções e uma bigorna de mão, enrolados num couro. Sem uma forja de verdade, é o que resta.' }
  },
  /* onde as bases novas e as ferramentas aparecem à venda */
  LOJAS_BASES: {
    vila: ['picareta', 'lanterna', 'gancho', 'clava', 'foice_curta', 'martelo_leve'],
    mercenario: ['ferramentas_ferreiro', 'malho', 'maca_estrela', 'picareta_guerra', 'glaive', 'pique', 'besta_pesada', 'lanca_montaria', 'cota_aneis', 'acolchoada'],
    ferro: ['ferramentas_ferreiro', 'malho', 'maca_estrela', 'glaive', 'besta_pesada'],
    m2_despojos: ['ferramentas_ferreiro', 'picareta', 'lanterna', 'gancho', 'foice_guerra', 'pique', 'chicote', 'clava_grande'],
    espelhos: ['varinha', 'orbe', 'chicote'],
    seiva: ['totem', 'varinha'],
    porto: ['zarabatana', 'gancho', 'lanterna'],
    brasa: ['picareta', 'lanterna', 'ferramentas_ferreiro']
  },
  /* os grupos da tela, na ordem */
  GRUPOS: [['simples', 'Armas simples'], ['marciais', 'Armas marciais'], ['armadura', 'Armaduras'], ['escudo', 'Escudos'], ['foco', 'Cajados e focos'], ['ferramenta', 'Ferramentas e utensílios']],
  MADEIRA: ['bordao', 'clava', 'clava_grande', 'funda', 'dardo', 'chicote', 'zarabatana', 'arco_curto', 'arco_longo', 'azagaia', 'besta_leve', 'besta_mao'],

  /* ---------- tipos ---------- */
  tipos() {
    const out = [];
    for (const [id, it] of Object.entries(SRD.itens)) {
      if (!it || it.magico || it.chave || it.criado || it.mat || !(it.$ > 0)) continue;
      const t = FORJA.tipo(id);
      if (t) out.push(t);
    }
    const ordem = FORJA.GRUPOS.map(g => g[0]);
    return out.sort((a, b) => ordem.indexOf(a.grupo) - ordem.indexOf(b.grupo) || a.n.localeCompare(b.n, 'pt'));
  },
  tipo(id) {
    const it = SRD.itens[id];
    if (!it || it.magico || it.chave || it.criado || it.mat || it.base) return null;
    let cat = null, grupo = null, massa = 1;
    if (it.k === 'arma') {
      cat = 'arma'; grupo = id === 'bordao' ? 'foco' : it.cat === 'simples' ? 'simples' : 'marciais';
      const p = it.p || [];
      massa = FORJA.MADEIRA.includes(id) ? (p.includes('pesada') ? 2 : 1) : p.includes('pesada') ? 3 : p.includes('leve') ? 1 : 2;
    } else if (it.k === 'armadura') {
      cat = 'armadura'; grupo = 'armadura';
      massa = Math.max(1, it.tipo === 'media' ? it.ca - 11 : it.ca - 10);
    } else if (it.k === 'escudo') { cat = 'escudo'; grupo = 'escudo'; massa = 2; }
    else if (it.k === 'acessorio' && it.foco) { cat = 'foco'; grupo = 'foco'; massa = 1; }
    else if (it.k === 'acessorio' && (it.ferr || it.luz)) { cat = 'ferramenta'; grupo = 'ferramenta'; massa = 1; }
    if (!cat) return null;
    return { id, n: id === 'bordao' ? 'Cajado (bordão)' : it.n, cat, grupo, massa, base: it };
  },

  /* ---------- quem, onde ---------- */
  nivel() {
    const g = typeof H !== 'undefined' && G ? H.grupo() : [];
    return g.length ? Math.max(1, Math.round(g.reduce((s, h) => s + (h.nivel || 1), 0) / g.length)) : 1;
  },
  teto: nv => FORJA.CFG.TETO.find(t => nv <= t.ate),
  especialistasAqui: () => (typeof G !== 'undefined' && G ? Object.keys(FORJA_ESP).filter(id => FORJA_ESP[id].local === G.local && LOCAIS[G.local]) : []),
  forjaAqui() {
    if (typeof G === 'undefined' || !G || !LOCAIS[G.local]) return false;
    return (LOCAIS[G.local].serv || []).includes('ferreiro') || FORJA.especialistasAqui().length > 0;
  },
  temFerramentas: h => !!h && (qtdItem(h, 'ferramentas_ferreiro') > 0 || equipados(h).includes('ferramentas_ferreiro') || Object.keys(h.mochila || {}).concat(equipados(h)).some(id => SRD.itens[id] && SRD.itens[id].ferr === 'forja')),
  ferrForja(h) {
    let b = 0;
    for (const id of Object.keys(h.mochila || {}).concat(equipados(h))) { const it = SRD.itens[id]; if (it && it.ferr === 'forja' && (qtdItem(h, id) > 0 || equipados(h).includes(id))) b = Math.max(b, it.ferrB || 0); }
    return b;
  },
  /* proficiência em ferramentas de ferreiro: anões e gnomos de nascença, soldados de Durnhal, e quem aprendeu o ofício */
  proficiente: h => !!h && (['anao', 'gnomo'].includes(h.raca) || h.antecedente === 'soldado' || (h.oficios || []).includes('ferreiro')),
  juntos: h => H.grupo().filter(x => x.local === h.local),
  /* os modos possíveis aqui para o herói: [{ modo, esp?, ok, motivo }] */
  modos(h) {
    const out = [];
    const forja = FORJA.forjaAqui(), esps = FORJA.especialistasAqui();
    const serv = LOCAIS[G.local] && (LOCAIS[G.local].serv || []).includes('ferreiro');
    out.push({ modo: 'forja', ok: forja, motivo: forja ? '' : 'Aqui não há forja.', rot: serv ? 'Na forja do lugar' : 'Na oficina de quem trabalha aqui' });
    for (const e of esps) {
      out.push({ modo: 'ajuda', esp: e, ok: true, rot: `Com a ajuda de ${FORJA_ESP[e].n}` });
      out.push({ modo: 'encomenda', esp: e, ok: true, rot: `Encomendar a ${FORJA_ESP[e].n}` });
    }
    const campo = h && FORJA.proficiente(h) && FORJA.temFerramentas(h);
    out.push({ modo: 'campo', ok: !!campo, rot: 'No campo, com as próprias ferramentas',
      motivo: campo ? '' : !h ? 'Escolha quem forja.' : !FORJA.proficiente(h) ? `${h.nome} não tem o ofício de ferreiro.` : `${h.nome} não carrega Ferramentas de Ferreiro.` });
    return out;
  },

  /* ---------- materiais de quem está junto ---------- */
  qtdJuntos(h, id) { return h ? FORJA.juntos(h).reduce((s, x) => s + qtdItem(x, id), 0) : 0; },
  /* tira primeiro de quem forja, depois dos outros que estão junto; devolve quem cedeu */
  consumir(h, id, q) {
    const cedeu = {};
    for (const x of [h].concat(FORJA.juntos(h).filter(y => y !== h))) {
      while (q > 0 && qtdItem(x, id) > 0) { tirarItem(id, 1, x); q--; cedeu[x.id] = (cedeu[x.id] || 0) + 1; }
      if (q <= 0) break;
    }
    return cedeu;
  },

  /* ---------- parâmetros: def da tela ou da rede -> forma conferida ---------- */
  texto(s, max) {
    if (s == null) return '';
    return String(s).replace(FORJA_CTRL, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  },
  normalizar(d) {
    d = d && typeof d === 'object' ? d : {};
    const id = v => (typeof v === 'string' && /^[a-z0-9_]{1,40}$/.test(v) ? v : null);
    const int = (v, a, b, pad) => (Number.isFinite(+v) ? U.clamp(Math.floor(+v), a, b) : pad);
    const p = {
      tipo: id(d.tipo), hid: typeof d.hid === 'string' ? d.hid.slice(0, 40) : (typeof d.heroi === 'string' ? d.heroi.slice(0, 40) : null),
      modo: ['forja', 'ajuda', 'encomenda', 'campo'].includes(d.modo) ? d.modo : 'forja', esp: id(d.esp),
      metal: id(d.metal), qMetal: int(d.qMetal, 0, 99, 0),
      pedra: id(d.pedra), runa: id(d.runa), qRuna: int(d.qRuna, 1, 2, 1), runaModo: d.runaModo === 'res' ? 'res' : 'dano',
      mistico: id(d.mistico), qMistico: int(d.qMistico, 1, 2, 1),
      nome: FORJA.texto(d.nome, FORJA.CFG.NOME_MAX), desc: FORJA.texto(d.desc, FORJA.CFG.DESC_MAX)
    };
    return p;
  },

  /* ---------- o cálculo (sem efeito nenhum) ---------- */
  raridade: poder => (poder <= 0 ? 'mundano' : poder <= 1 ? 'comum' : poder <= 3 ? 'incomum' : poder <= 6 ? 'raro' : poder <= 9 ? 'muito_raro' : 'lendario'),
  /* monta o item: { def, poder, raridade, valor, valorMat, massa, dias, cd, avisos, erros } (p normalizado) */
  montar(p, nv, maxB) {
    const CF = FORJA.CFG, erros = [], avisos = [];
    const t = p.tipo ? FORJA.tipo(p.tipo) : null;
    if (!t) return { erros: ['Escolha o tipo do item.'], avisos };
    const teto = FORJA.teto(nv || FORJA.nivel());
    const M = id => (id && SRD.itens[id] && SRD.itens[id].mat) || null;
    const metal = M(p.metal), pedra = M(p.pedra), runa = M(p.runa), mist = M(p.mistico);
    if (!metal || metal.g !== 'metal') erros.push('Escolha o metal principal.');
    if (p.pedra && (!pedra || pedra.g !== 'pedra')) erros.push('A pedra escolhida não é uma pedra rara.');
    if (p.runa && (!runa || runa.g !== 'runa')) erros.push('A runa escolhida não é uma runa.');
    if (p.mistico && (!mist || mist.g !== 'mistico')) erros.push('A coisa mística escolhida não é mística.');
    if (erros.length) return { erros, avisos, tipo: t };
    const qMetal = p.qMetal || t.massa;
    if (qMetal < t.massa) erros.push(`${t.n} pede ${t.massa} de ${SRD.itens[p.metal].n} (escolheram ${qMetal}).`);
    const arma = t.cat === 'arma';
    /* o metal: grau (no campo, um abaixo) e o teto do nível */
    let grau = metal.grau || 0;
    if (p.modo === 'campo' && grau > 0) { grau--; avisos.push('No campo, sem forja nem mestre, o metal rende um grau abaixo.'); }
    const def = { n: p.nome || t.n, k: t.base.k, criado: 1 };
    let bonus = 0, fino = false;
    if (t.cat === 'ferramenta') {
      bonus = Math.min(grau, teto.bonus);
      if (bonus < grau) avisos.push(`O metal renderia mais; no nível de vocês a ferramenta sai com grau ${bonus}.`);
    } else {
      bonus = Math.max(0, grau - 1); fino = grau >= 1;
      const max = Math.min(teto.bonus, t.cat === 'armadura' ? 2 : 3);
      if (bonus > max) { avisos.push(`O metal daria +${bonus}; no nível de vocês sai +${max}.`); bonus = max; }
    }
    if (maxB != null && bonus > maxB) bonus = Math.max(0, maxB);
    const leve = metal.traco === 'leve' && t.cat === 'armadura';
    const prata = metal.traco === 'prata' && arma;
    const PB = CF.PODER_BONUS[t.cat];
    const poderMetal = () => PB[bonus] + (fino && !bonus && (arma || t.cat === 'armadura') ? CF.PODER.fino : 0) + (prata ? CF.PODER.prata : 0) + (leve ? CF.PODER.leve : 0);
    while (bonus > 0 && poderMetal() > teto.poder) { bonus--; avisos.push(`No nível de vocês, ${t.cat === 'armadura' ? 'a armadura' : 'o item'} sai ${bonus ? '+' + bonus : 'de obra fina'}.`); }
    /* os opcionais */
    const ef = { x: null, xVs: null, caVs: null, res: [], vantPer: [], luz: !!t.base.luz };
    let poderOp = 0;
    const dado = q => { let d = q >= 2 ? '1d6' : '1d4'; if (d === '1d6' && teto.dado !== '1d6') { avisos.push('No nível de vocês, o dano extra fica em 1d4.'); d = '1d4'; } return d; };
    if (pedra) {
      const e = pedra.ef || {};
      if (e.luz) { if (!ef.luz) { ef.luz = true; } }
      if (e.vantPer) { ef.vantPer = e.vantPer.slice(0, 1); poderOp += CF.PODER.vantPer; }
      if (e.caVs) { ef.caVs = e.caVs; poderOp += CF.PODER.caVs; }
    }
    if (runa) {
      if (arma && p.runaModo !== 'res') { const d = dado(p.qRuna); ef.x = { d, t: runa.t }; poderOp += CF.PODER.dado[d]; }
      else if ((p.qRuna || 1) >= 2) { ef.res.push(runa.t); poderOp += CF.PODER.res; }
      else erros.push('A resistência pede duas runas iguais.');
    }
    if (mist) {
      const e = (!arma && mist.efOutro) ? mist.efOutro : mist.ef;
      if (e.xVs) { const d = dado(p.qMistico); ef.xVs = { tipo: e.xVs, d, t: e.t }; poderOp += CF.PODER.dado[d]; }
      else if (e.caVs) { if (ef.caVs && ef.caVs !== e.caVs) erros.push('A pedra e a coisa mística não cabem juntas: as duas protegem contra um tipo.'); ef.caVs = e.caVs; poderOp += CF.PODER.caVs; }
      else if (e.res) { if (!ef.res.includes(e.res)) { ef.res.push(e.res); poderOp += CF.PODER.res; } }
      else if (e.x) {
        if (!arma) erros.push(`${SRD.itens[p.mistico].n} só serve numa arma.`);
        else if (ef.x) erros.push('A arma já leva o dano extra da runa; o coral não cabe junto.');
        else { const d = dado(p.qMistico); ef.x = { d, t: e.x }; poderOp += CF.PODER.dado[d]; }
      }
    }
    const poder = poderMetal() + poderOp;
    if (poder > teto.poder) erros.push(`Poder demais para o nível de vocês: o grupo (nível ${nv || FORJA.nivel()}) alcança itens até ${FORJA.RAR_N[teto.rar]}. Tirem uma pedra, uma runa ou a coisa mística.`);
    const raridade = FORJA.raridade(poder);
    /* o item */
    if (arma) { def.base = t.id; if (bonus) def.bonus = bonus; if (fino && !bonus) def.atkF = 1; if (prata) def.prata = 1; }
    else if (t.cat === 'armadura') {
      def.tipo = t.base.tipo; def.ca = t.base.ca + bonus;
      if (t.base.forMin && !leve) def.forMin = t.base.forMin;
      if (t.base.furt && !leve && !fino) def.furt = 1;
    } else if (t.cat === 'escudo') def.ca = (t.base.ca || 2) + bonus;
    else if (t.cat === 'foco') { def.foco = t.base.foco; if (bonus) { def.cdMagia = bonus; def.atkMagia = bonus; } }
    else if (t.cat === 'ferramenta') { if (t.base.ferr) def.ferr = t.base.ferr; if (bonus) def.ferrB = bonus; }
    if (ef.x) def.x = ef.x;
    if (ef.xVs) def.xVs = ef.xVs;
    if (ef.caVs) def.caVs = { tipo: ef.caVs, v: 1 };
    if (ef.res.length) def.res = ef.res;
    if (ef.vantPer.length) def.vantPer = ef.vantPer;
    if (ef.luz) def.luz = 1;
    if (poder >= 1 || bonus > 0) def.magico = 1;
    /* valores: o do mesmo poder na loja (o piso) e o do material */
    const VB = CF.VALOR_BONUS[t.cat], V = CF.VALOR;
    let valor = t.base.$ + VB[bonus];
    if (fino && !bonus && t.cat !== 'ferramenta') valor += arma ? V.fino.arma : t.cat === 'armadura' ? V.fino.armadura : V.fino.outro;
    if (prata) valor += V.prata;
    if (leve) valor += V.leve;
    if (ef.x) valor += V.x[ef.x.d];
    if (ef.xVs) valor += V.xVs[ef.xVs.d];
    valor += ef.res.length * V.res + ef.vantPer.length * V.vantPer + (ef.caVs ? V.caVs : 0) + (ef.luz && !t.base.luz ? V.luz : 0);
    const mats = {};
    mats[p.metal] = qMetal;
    if (p.pedra) mats[p.pedra] = 1;
    if (p.runa) mats[p.runa] = (mats[p.runa] || 0) + (p.qRuna || 1);
    if (p.mistico) mats[p.mistico] = (mats[p.mistico] || 0) + (p.qMistico || 1);
    const valorMat = Object.entries(mats).reduce((s, [id, q]) => s + SRD.itens[id].$ * q, 0);
    /* tempo */
    const diasGrau = [0, 0, 1, 2, 4][Math.min(4, bonus + (fino ? 1 : 0))] || 0;
    let dias = Math.max(1, Math.ceil(t.massa / 2)) + diasGrau + (p.runa ? 1 : 0) + (p.mistico ? 1 : 0);
    if (p.modo === 'campo') dias *= 2;
    /* os testes */
    const cd = { metal: CF.CD[raridade === 'lendario' ? 'muito_raro' : raridade] };
    const rarMagico = [runa, mist].filter(Boolean).map(m => m.rar);
    if (rarMagico.length) cd.runa = Math.max(...rarMagico.map(r => CF.CD[r] || 14));
    const sombrio = [metal, pedra, runa, mist].filter(m => m && m.sombrio).length;
    return { def, tipo: t, poder, raridade, valor, valorMat, mats, massa: t.massa, qMetal, extra: Math.min(CF.EXTRA_MAX, Math.max(0, qMetal - t.massa)), dias, cd, bonus, fino, teto, sombrio, avisos, erros };
  },
  /* o custo em ouro (po) de um cálculo, pelo modo: { aluguel, especialista, oficio, ouro, total } */
  custo(c, p) {
    const CF = FORJA.CFG, e = p.esp && FORJA_ESP[p.esp];
    let aluguel = 0, esp = 0;
    if (p.modo === 'forja' || p.modo === 'ajuda') aluguel = CF.ALUGUEL * c.dias;
    if (p.modo === 'ajuda' && e) esp = e.diaria * c.dias;
    if (p.modo === 'encomenda' && e) esp = e.diaria * CF.ENCOMENDA * c.dias;
    const piso = Math.ceil(c.valor * (c.poder >= 1 ? CF.PISO_MAGICO : CF.PISO_COMUM));
    const oficio = p.modo === 'campo' ? 0 : Math.max(0, piso - c.valorMat - aluguel - esp);
    const ouro = aluguel + esp + oficio;
    return { aluguel, especialista: esp, oficio, ouro, total: ouro + c.valorMat, piso };
  },
  /* no campo, sem ninguém para cobrar o ofício, o item nunca vale mais que o material que entrou nele */
  ajustarCampo(p, nv) {
    let c = FORJA.montar(p, nv);
    if (p.modo !== 'campo' || c.erros.length) return c;
    const caro = x => x.poder >= 1 && x.valorMat < Math.ceil(x.valor * FORJA.CFG.PISO_MAGICO);
    let max = c.bonus, caiu = false;
    while (caro(c) && max > 0) { max--; c = FORJA.montar(p, nv, max); caiu = true; }
    if (caiu) c.avisos.push('No campo, sem ninguém que cobre o ofício, o item não sai melhor do que o material que entrou nele.');
    if (caro(c)) c.erros.push('No campo, o material não paga o que este item valeria. Forjem numa forja, ou com um mestre.');
    return c;
  },

  /* ---------- a prévia completa: o cálculo, o custo, quem, onde, a imagem e tudo o que impede ---------- */
  previa(d, img) {
    const p = FORJA.normalizar(d);
    const erros = [];
    if (typeof G === 'undefined' || !G) return { ok: false, erros: ['A crônica ainda não começou.'], p };
    if (G.combate || G.cena) erros.push('Agora não: termine o que está acontecendo.');
    const h = p.hid ? H.porId(p.hid) : null;
    if (!h || h.morto || !H.grupo().includes(h)) erros.push('Escolha um herói do grupo para forjar (é quem fica com o item).');
    else if (h.local !== G.local) erros.push(`${h.nome} não está aqui.`);
    const modo = h ? FORJA.modos(h).find(m => m.modo === p.modo && (!m.esp || m.esp === p.esp)) : null;
    if ((p.modo === 'ajuda' || p.modo === 'encomenda') && (!p.esp || !FORJA_ESP[p.esp] || FORJA_ESP[p.esp].local !== G.local)) erros.push('Esse especialista não está aqui.');
    else if (h && (!modo || !modo.ok)) erros.push(modo ? modo.motivo : 'Esse jeito de forjar não serve aqui.');
    const nv = FORJA.nivel();
    const c = FORJA.ajustarCampo(p, nv);
    erros.push(...(c.erros || []));
    let custo = null;
    if (!c.erros || !c.erros.length) {
      custo = FORJA.custo(c, p);
      if (h) {
        for (const [id, q] of Object.entries(c.mats)) if (FORJA.qtdJuntos(h, id) < q) erros.push(`Falta ${SRD.itens[id].n}: precisam de ${q}, e quem está aqui tem ${FORJA.qtdJuntos(h, id)}.`);
        const bolsa = FORJA.juntos(h).reduce((s, x) => s + BOLSO.valor(x), 0);
        if (BOLSO.pc(custo.ouro) > bolsa) erros.push(`Falta ouro: custa ${BOLSO.texto(BOLSO.pc(custo.ouro))} e quem está aqui tem ${BOLSO.texto(bolsa)}.`);
      }
    }
    if (!p.nome) erros.push('Deem um nome ao item.');
    const vi = FORJA.validarImagem(img);
    if (!vi.ok) erros.push(vi.erro);
    /* quem faz os testes e com o quê */
    const testes = c.cd ? FORJA.bonusTestes(h, p, c) : null;
    return { ok: !erros.length, erros, p, h, calc: c, custo, testes, imagem: vi, nv };
  },
  /* bônus e vantagem de cada teste, pelo modo */
  bonusTestes(h, p, c) {
    const e = p.esp && FORJA_ESP[p.esp];
    const areaMetal = e && (e.area === 'metal' || (e.area === 'artificio' && ['ferramenta', 'foco', 'escudo'].includes(c.tipo.cat)));
    const areaRuna = e && (e.area === 'runa' || e.area === 'mistico');
    const out = {};
    if (p.modo === 'encomenda' && e) {
      out.metal = { quem: e.n, bonus: (areaMetal ? e.bonus : e.area === 'artificio' ? e.bonus - 2 : 2) + c.extra, vant: false, cd: c.cd.metal };
      if (c.cd.runa) out.runa = { quem: e.n, bonus: areaRuna ? e.bonus : 2, vant: false, cd: c.cd.runa };
      return out;
    }
    if (!h) return out;
    const prof = FORJA.proficiente(h);
    const b = H.mod(h, 'for') + (prof ? H.prof(h) : 0) + (p.modo === 'campo' ? 0 : FORJA.CFG.FORJA_BONUS) + c.extra + FORJA.ferrForja(h);
    out.metal = { quem: h.nome, bonus: b, vant: p.modo === 'ajuda' && !!areaMetal, cd: c.cd.metal, prof };
    if (c.cd.runa) out.runa = { quem: h.nome, bonus: H.periciaBonus(h, 'arcanismo'), vant: (p.modo === 'ajuda' && !!areaRuna) || H.vantPericia(h, 'arcanismo'), cd: c.cd.runa, per: 'arcanismo' };
    return out;
  },
  /* chance (0-1) de passar num d20 + bônus contra a CD, com ou sem vantagem */
  chance(t) {
    if (!t) return 1;
    const p1 = U.clamp((21 - (t.cd - t.bonus)) / 20, 0, 1);
    return t.vant ? 1 - (1 - p1) * (1 - p1) : p1;
  },

  /* ---------- a imagem: PNG, JPEG ou WebP de verdade, conferida pelos bytes ---------- */
  validarImagem(url) {
    const CF = FORJA.CFG;
    if (url == null || url === '') return { ok: false, erro: 'Falta a imagem do item: sem imagem, não se forja. Enviem uma imagem (PNG, JPEG ou WebP).' };
    if (typeof url !== 'string') return { ok: false, erro: 'A imagem veio num formato que não serve.' };
    const m = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(url);
    if (!m) return { ok: false, erro: 'A imagem precisa ser PNG, JPEG ou WebP.' };
    if (m[2].length > Math.ceil(CF.IMG_MAX / 3) * 4 + 4) return { ok: false, erro: `Imagem grande demais (até ${Math.round(CF.IMG_MAX / 1024)} KB).` };
    const dec = typeof atob === 'function' ? atob : (typeof Buffer !== 'undefined' ? s => Buffer.from(s, 'base64').toString('binary') : null);
    let bin;
    try { bin = dec(m[2]); } catch (e) { return { ok: false, erro: 'A imagem veio quebrada.' }; }
    if (!bin || bin.length < 24) return { ok: false, erro: 'A imagem veio vazia.' };
    if (bin.length > CF.IMG_MAX) return { ok: false, erro: `Imagem grande demais (até ${Math.round(CF.IMG_MAX / 1024)} KB).` };
    const d = FORJA.dimensoes(bin, m[1]);
    if (!d) return { ok: false, erro: 'O arquivo não é a imagem que diz ser.' };
    if (d.w < CF.IMG_LADO_MIN || d.h < CF.IMG_LADO_MIN || d.w > CF.IMG_LADO_MAX || d.h > CF.IMG_LADO_MAX) return { ok: false, erro: `A imagem precisa ter entre ${CF.IMG_LADO_MIN} e ${CF.IMG_LADO_MAX} px de lado (tem ${d.w}×${d.h}).` };
    return { ok: true, tipo: m[1], w: d.w, h: d.h, bytes: bin.length };
  },
  /* largura e altura lidas do cabeçalho (e o cabeçalho conferido): null se não for o que diz */
  dimensoes(bin, tipo) {
    const b = i => bin.charCodeAt(i) & 255;
    const u16 = i => (b(i) << 8) | b(i + 1), u32 = i => ((b(i) << 24) >>> 0) + (b(i + 1) << 16) + (b(i + 2) << 8) + b(i + 3);
    if (tipo === 'png') {
      if (!(b(0) === 0x89 && bin.slice(1, 4) === 'PNG' && b(4) === 0x0d && b(5) === 0x0a && b(6) === 0x1a && b(7) === 0x0a)) return null;
      if (bin.slice(12, 16) !== 'IHDR') return null;
      return { w: u32(16), h: u32(20) };
    }
    if (tipo === 'jpeg') {
      if (!(b(0) === 0xff && b(1) === 0xd8 && b(2) === 0xff)) return null;
      let i = 2;
      while (i + 9 < bin.length) {
        if (b(i) !== 0xff) return null;
        let mk = b(i + 1);
        while (mk === 0xff && i + 2 < bin.length) { i++; mk = b(i + 1); }
        if (mk === 0xd8 || mk === 0x01 || (mk >= 0xd0 && mk <= 0xd7)) { i += 2; continue; }
        if (mk >= 0xc0 && mk <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(mk)) return { h: u16(i + 5), w: u16(i + 7) };
        if (mk === 0xd9 || mk === 0xda) return null;
        const L = u16(i + 2);
        if (L < 2) return null;
        i += 2 + L;
      }
      return null;
    }
    if (tipo === 'webp') {
      if (!(bin.slice(0, 4) === 'RIFF' && bin.slice(8, 12) === 'WEBP')) return null;
      const ch = bin.slice(12, 16);
      if (ch === 'VP8 ') { if (!(b(23) === 0x9d && b(24) === 0x01 && b(25) === 0x2a)) return null; return { w: (b(26) | (b(27) << 8)) & 0x3fff, h: (b(28) | (b(29) << 8)) & 0x3fff }; }
      if (ch === 'VP8L') { if (b(20) !== 0x2f) return null; return { w: 1 + (((b(22) & 0x3f) << 8) | b(21)), h: 1 + (((b(24) & 0x0f) << 10) | (b(23) << 2) | ((b(22) & 0xc0) >> 6)) }; }
      if (ch === 'VP8X') return { w: 1 + (b(24) | (b(25) << 8) | (b(26) << 16)), h: 1 + (b(27) | (b(28) << 8) | (b(29) << 16)) };
      return null;
    }
    return null;
  },

  /* ---------- os testes de verdade ---------- */
  rolar(h, t) {
    if (!t) return { ok: true };
    if (t.per && h) {
      const r = testeHeroi(h, { per: t.per, cd: t.cd, vant: t.vant });
      return { ok: r.ok, total: r.total, d20: r.d20, texto: `${h.nome}, ${r.texto}` };
    }
    let vant = !!t.vant, desv = false;
    if (h && t.quem === h.nome) {
      desv = (h.exaustao || 0) >= 1 || (h.conds || []).some(c => ['envenenado', 'amedrontado'].includes(c.id));
      if (h.inspMesa && !(vant && !desv)) { vant = true; h.inspMesa = false; }
    }
    const r = rolarD20(vant, desv, h && t.quem === h.nome && SRD.racas[h.raca] && SRD.racas[h.raca].sortudo);
    const total = r.v + t.bonus;
    const ok = total >= t.cd;
    return { ok, total, d20: r.v, texto: `${t.quem}, ferramentas de ferreiro: ${r.dados.join('/')}${r.modo === 'vant' ? ' (vantagem)' : r.modo === 'desv' ? ' (desvantagem)' : ''} ${U.sinal(t.bonus)} = ${total} contra CD ${t.cd}` };
  },

  /* ---------- criar: a ação de jogo (o anfitrião executa; a tela local chama o mesmo) ---------- */
  criar(d, img, opc) {
    opc = opc || {};
    let pr;
    try { pr = FORJA.previa(d, img); } catch (e) { console.error(e); return { ok: false, erro: 'A forja não entendeu o pedido.' }; }
    if (!pr.ok) return { ok: false, erro: pr.erros[0], erros: pr.erros };
    const { p, h, calc: c, custo, testes } = pr;
    /* paga (de quem forja primeiro, depois de quem está junto), o tempo passa, os testes rolam */
    const cobrado = BOLSO.cobrar(BOLSO.pc(custo.ouro), FORJA.juntos(h), h);
    if (cobrado.falta > 0) { for (const x of cobrado.pagos) BOLSO.receber(x.h, x.v); return { ok: false, erro: 'Falta ouro.' }; }
    const rMetal = FORJA.rolar(p.modo === 'encomenda' ? null : h, testes.metal);
    const rRuna = testes.runa ? FORJA.rolar(p.modo === 'encomenda' ? null : h, testes.runa) : null;
    const ok = rMetal.ok && (!rRuna || rRuna.ok);
    passarDias(c.dias);
    const onde = LOCAIS[G.local] ? LOCAIS[G.local].n : 'algum lugar';
    if (!ok) {
      /* a falha: metade de cada material se perde; o ofício não se cobra de quem não recebe nada (volta a quem pagou) */
      const perdeu = {};
      for (const [id, q] of Object.entries(c.mats)) { const n = Math.ceil(q * FORJA.CFG.PERDA); FORJA.consumir(h, id, n); perdeu[id] = n; }
      let volta = BOLSO.pc(custo.oficio);
      for (const x of cobrado.pagos) { if (volta <= 0) break; const v = Math.min(volta, x.v); BOLSO.receber(x.h, v); volta -= v; }
      const txt = `${c.dias} dia${c.dias > 1 ? 's' : ''} de trabalho em ${onde}, e o ${c.tipo.n.toLowerCase()} não sai: ${[rMetal, rRuna].filter(Boolean).map(r => r.texto).join('; ')}. Perderam ${MATERIAIS.textoBens(perdeu)}.`;
      registrar(`${h.nome} tentou forjar ${p.nome} em ${onde} e falhou. Perdeu ${MATERIAIS.textoBens(perdeu)}.`, 'mau');
      if (typeof Salvar !== 'undefined') Salvar.gravar();
      return { ok: false, falhou: true, perdeu, dias: c.dias, testes: [rMetal, rRuna].filter(Boolean), texto: txt, erro: 'A peça não saiu.' };
    }
    const cedeu = {};
    for (const [id, q] of Object.entries(c.mats)) { const r = FORJA.consumir(h, id, q); for (const [hid, n] of Object.entries(r)) if (hid !== h.id) (cedeu[hid] = cedeu[hid] || {})[id] = n; }
    /* o item: id único, guardado no save e registrado em SRD.itens */
    G.itensCriados = G.itensCriados || {};
    G.forjaN = (G.forjaN || 0) + 1;
    let n = G.forjaN, id = `cr_${c.tipo.id}_${n}`;
    while (SRD.itens[id] || G.itensCriados[id]) id = `cr_${c.tipo.id}_${++n}`;
    G.forjaN = n;
    const autor = FORJA.texto(h.jogador || h.nome, 40);
    const def = Object.assign({}, c.def, { n: p.nome, $: Math.max(0, Math.round(c.valorMat * 100) / 100) });
    def.desc = p.desc || `Forjado por ${h.nome} em ${onde}, no dia ${Math.floor(G.dia)}.`;
    def.forja = { autor: h.nome, dia: Math.floor(G.dia), lugar: G.local, mats: c.mats, tipo: c.tipo.id, raridade: c.raridade, poder: c.poder, nv: pr.nv, modo: p.modo, esp: p.esp || null, valor: c.valor };
    G.itensCriados[id] = { def, img, autor, dia: Math.floor(G.dia) };
    FORJA.registrarItem(id, G.itensCriados[id]);
    darItem(id, 1, h);
    if (typeof BIBLIOTECA !== 'undefined') { try { BIBLIOTECA.obter(id); BIBLIOTECA.ver(id); } catch (e) { /* sem Biblioteca */ } }
    if (c.sombrio) aplicarEfeitos([{ trevas: Math.min(2, c.sombrio), em: 'ator' }], { ator: h.id });
    const quemCedeu = Object.entries(cedeu).map(([hid, m]) => `${(H.porId(hid) || {}).nome} cedeu ${MATERIAIS.textoBens(m)}`);
    registrar(`${h.nome} forjou ${p.nome} (${c.tipo.n.toLowerCase()}, ${FORJA.RAR_N[c.raridade]}) em ${onde}${p.esp ? ', com ' + FORJA_ESP[p.esp].n : ''}.${quemCedeu.length ? ' ' + quemCedeu.join('; ') + '.' : ''}`, 'bom');
    if (typeof Salvar !== 'undefined') Salvar.gravar();
    return { ok: true, id, item: SRD.itens[id], dias: c.dias, testes: [rMetal, rRuna].filter(Boolean), custo, sombrio: c.sombrio,
      texto: `${c.dias} dia${c.dias > 1 ? 's' : ''} de fole e martelo em ${onde}. ${p.nome} sai da água fria inteiro.` };
  },

  /* ---------- aprender o ofício com quem ensina ---------- */
  aprender(hid, esp) {
    const h = H.porId(hid), e = FORJA_ESP[esp];
    if (!h || !e || !e.ensina || e.local !== G.local || h.local !== G.local) return { ok: false, erro: 'Aqui ninguém ensina o ofício.' };
    if (FORJA.proficiente(h)) return { ok: false, erro: `${h.nome} já sabe o ofício.` };
    const A = FORJA.CFG.APRENDER;
    if (!BOLSO.pagar(h, BOLSO.pc(A.po))) return { ok: false, erro: `${h.nome} não tem ${A.po} po.` };
    h.oficios = (h.oficios || []).concat('ferreiro');
    passarDias(A.dias);
    registrar(`${h.nome} aprendeu o ofício de ferreiro com ${e.n}.`);
    if (typeof Salvar !== 'undefined') Salvar.gravar();
    return { ok: true, texto: `${A.dias} dias de fole, de queimadura e de ouvir ${e.n} reclamar. ${h.nome} agora sabe usar as ferramentas de ferreiro.` };
  },

  /* ---------- os itens criados: conferidos e registrados em SRD.itens ---------- */
  _reg: new Set(), _g: null,
  /* refaz a def só com os campos conhecidos e dentro dos limites (save importado não injeta nada) */
  conferirDef(def) {
    if (!def || typeof def !== 'object') return null;
    const D = typeof SRD !== 'undefined' ? SRD.dano : {};
    const num = (v, a, b) => (Number.isFinite(+v) ? U.clamp(+v, a, b) : null);
    const out = { k: ['arma', 'armadura', 'escudo', 'acessorio'].includes(def.k) ? def.k : null, criado: 1 };
    if (!out.k) return null;
    out.n = FORJA.texto(def.n, FORJA.CFG.NOME_MAX) || 'Item forjado';
    out.desc = FORJA.texto(def.desc, FORJA.CFG.DESC_MAX + 80);
    out.$ = num(def.$, 0, 100000) || 0;
    if (out.k === 'arma') {
      const b = def.base && SRD.itens[def.base];
      if (!b || b.k !== 'arma' || b.base || b.magico) return null;
      out.base = def.base;
      if (def.bonus) out.bonus = Math.floor(num(def.bonus, 0, 3));
      if (def.atkF) out.atkF = 1;
      if (def.prata) out.prata = 1;
    }
    if (out.k === 'armadura') {
      if (!['leve', 'media', 'pesada'].includes(def.tipo)) return null;
      out.tipo = def.tipo; out.ca = Math.floor(num(def.ca, 10, 20) || 11);
      if (def.forMin) out.forMin = Math.floor(num(def.forMin, 0, 18));
      if (def.furt) out.furt = 1;
    }
    if (out.k === 'escudo') out.ca = Math.floor(num(def.ca, 1, 5) || 2);
    if (out.k === 'acessorio') {
      if (['arcano', 'druidico'].includes(def.foco)) out.foco = def.foco;
      if (['mina', 'ruina', 'forja'].includes(def.ferr)) out.ferr = def.ferr;
      if (def.ferrB) out.ferrB = Math.floor(num(def.ferrB, 0, 4));
      if (def.cdMagia) out.cdMagia = Math.floor(num(def.cdMagia, 0, 3));
      if (def.atkMagia) out.atkMagia = Math.floor(num(def.atkMagia, 0, 3));
    }
    const dado = v => (['1d4', '1d6'].includes(v) ? v : null);
    if (def.x && dado(def.x.d) && D[def.x.t]) out.x = { d: def.x.d, t: def.x.t };
    if (def.xVs && dado(def.xVs.d) && D[def.xVs.t] && typeof def.xVs.tipo === 'string' && /^[a-z-]{2,20}$/.test(def.xVs.tipo)) out.xVs = { tipo: def.xVs.tipo, d: def.xVs.d, t: def.xVs.t };
    if (def.caVs && typeof def.caVs.tipo === 'string' && /^[a-z-]{2,20}$/.test(def.caVs.tipo)) out.caVs = { tipo: def.caVs.tipo, v: 1 };
    if (Array.isArray(def.res)) { const r = def.res.filter(t => D[t]).slice(0, 2); if (r.length) out.res = r; }
    if (Array.isArray(def.vantPer)) { const v = def.vantPer.filter(x => SRD.pericias[x]).slice(0, 1); if (v.length) out.vantPer = v; }
    if (def.luz) out.luz = 1;
    if (def.magico) out.magico = 1;
    if (def.forja && typeof def.forja === 'object') {
      const f = def.forja, mats = {};
      for (const [id, q] of Object.entries(f.mats || {})) if (SRD.itens[id] && SRD.itens[id].mat) mats[id] = Math.floor(num(q, 0, 99) || 0);
      out.forja = { autor: FORJA.texto(f.autor, 60), dia: Math.floor(num(f.dia, 0, 1e6) || 0), lugar: typeof f.lugar === 'string' && LOCAIS[f.lugar] ? f.lugar : null, mats, tipo: typeof f.tipo === 'string' && SRD.itens[f.tipo] ? f.tipo : null, raridade: FORJA.RAR_N[f.raridade] ? f.raridade : 'comum', poder: num(f.poder, 0, 9) || 0, nv: Math.floor(num(f.nv, 1, 20) || 1), modo: ['forja', 'ajuda', 'encomenda', 'campo'].includes(f.modo) ? f.modo : 'forja', esp: FORJA_ESP[f.esp] ? f.esp : null, valor: num(f.valor, 0, 100000) || 0 };
    }
    return out;
  },
  registrarItem(id, reg) {
    if (!/^cr_[a-z0-9_]{1,60}$/.test(id) || !reg) return false;
    const def = FORJA.conferirDef(reg.def);
    const vi = FORJA.validarImagem(reg.img);
    if (!def || !vi.ok) return false;
    if (SRD.itens[id] && !SRD.itens[id].criado) return false;
    SRD.itens[id] = Object.assign(def, { img: { src: reg.img, autor: FORJA.texto(reg.autor, 40) || 'um jogador' } });
    FORJA._reg.add(id);
    if (typeof ITENS_IMG !== 'undefined' && ITENS_IMG._par) ITENS_IMG._par = {};
    return true;
  },
  /* o G mudou (outro save, jogo novo, espelho da mesa): tira os itens do G anterior e põe os deste */
  sincronizar(forcar) {
    const g = typeof G !== 'undefined' ? G : null;
    const lista = g && g.itensCriados && typeof g.itensCriados === 'object' && !Array.isArray(g.itensCriados) ? g.itensCriados : {};
    if (!forcar && g === FORJA._g && Object.keys(lista).every(id => FORJA._reg.has(id) && SRD.itens[id]) && [...FORJA._reg].every(id => lista[id])) return 0;
    for (const id of [...FORJA._reg]) if (!lista[id]) { if (SRD.itens[id] && SRD.itens[id].criado) delete SRD.itens[id]; FORJA._reg.delete(id); }
    let n = 0;
    for (const [id, reg] of Object.entries(lista)) {
      if (FORJA._reg.has(id) && SRD.itens[id] && !forcar) continue;
      if (FORJA.registrarItem(id, reg)) n++;
      else if (g) delete lista[id];
    }
    FORJA._g = g;
    if (n && typeof BIBLIOTECA !== 'undefined') { try { BIBLIOTECA.obter(Object.keys(lista)); } catch (e) { /* sem G */ } }
    return n;
  },

  /* ---------- efeitos no combate e no mundo (embrulhos pequenos, sem editar o motor) ---------- */
  caVs(h, tipo) {
    if (!h || !tipo || typeof H === 'undefined') return 0;
    let v = 0;
    for (const it of H.equipados(h)) if (it.caVs && it.caVs.tipo === tipo) v = Math.max(v, it.caVs.v || 1);
    return v;
  },
  /* alguém leva um item que ilumina (luz: 1)? Os ambientes escuros contam esse item em PORTA.temLuz (js/mundo_adapt.js) */
  temLuz(lista) { return (lista || H.grupo()).some(h => Object.keys(h.mochila || {}).concat(equipados(h)).some(id => SRD.itens[id] && SRD.itens[id].luz && (qtdItem(h, id) > 0 || equipados(h).includes(id)))); },
  instalar() {
    if (FORJA._instalado) return;
    FORJA._instalado = true;
    for (const [id, def] of Object.entries(FORJA.BASES)) if (!SRD.itens[id]) SRD.itens[id] = def;
    if (typeof LOJAS !== 'undefined') for (const [lid, l] of Object.entries(FORJA.LOJAS_BASES)) if (LOJAS[lid]) {
      LOJAS[lid].itens = LOJAS[lid].itens || [];
      for (const id of l) if (SRD.itens[id] && !LOJAS[lid].itens.includes(id)) LOJAS[lid].itens.push(id);
    }
    if (typeof CB !== 'undefined') {
      /* +1 na CA contra um tipo de criatura (pedra ou coisa mística): o atacante da vez é lembrado durante a rolagem */
      if (CB.rolarAtaque && CB.caDe) {
        const r0 = CB.rolarAtaque, c0 = CB.caDe;
        CB.rolarAtaque = function (at) { const antes = FORJA._atk; FORJA._atk = at; try { return r0.apply(this, arguments); } finally { FORJA._atk = antes; } };
        CB.caDe = function (e) { const v = c0.apply(this, arguments); try { if (FORJA._atk && CB.eHeroi(e) && !CB.eHeroi(FORJA._atk)) return v + FORJA.caVs(e, FORJA._atk.tipo); } catch (x) { /* nada */ } return v; };
      }
      /* arma prateada fere como mágica; arma de obra fina acerta melhor (+1 no ataque, sem ser mágica) */
      if (CB.infoArma) { const i0 = CB.infoArma; CB.infoArma = function () { const w = i0.apply(this, arguments); try { const it = w && w.id && SRD.itens[w.id]; if (it && it.prata) w.magico = true; } catch (e) { /* nada */ } return w; }; }
      if (CB.bonusAtaqueArma) { const b0 = CB.bonusAtaqueArma; CB.bonusAtaqueArma = function (h, w) { let b = b0.apply(this, arguments); try { const it = w && w.id && SRD.itens[w.id]; if (it && it.atkF && !w.forma) b += 1; } catch (e) { /* nada */ } return b; }; }
    }
    /* o save: os itens criados voltam a SRD.itens ao abrir e somem num jogo novo */
    if (typeof Salvar !== 'undefined' && Salvar.abrir) {
      const a0 = Salvar.abrir;
      Salvar.abrir = function () { const ok = a0.apply(this, arguments); if (ok && ok !== false) { try { FORJA.sincronizar(true); } catch (e) { console.error(e); } } return ok; };
    }
    if (typeof novoJogo === 'function' && !novoJogo._forja) {
      const n0 = novoJogo;
      novoJogo = function () { const r = n0.apply(this, arguments); try { FORJA.sincronizar(true); } catch (e) { console.error(e); } return r; };
      novoJogo._forja = 1;
    }
    if (typeof UI !== 'undefined' && UI.render && !UI.render._forja) {
      const u0 = UI.render;
      UI.render = function () { try { FORJA.sincronizar(); } catch (e) { console.error(e); } return u0.apply(this, arguments); };
      UI.render._forja = 1;
    }
    /* a Biblioteca: o que as ferramentas, os focos e os itens forjados fazem, em palavras e em números */
    if (typeof BIBLIOTECA !== 'undefined' && !BIBLIOTECA._forja) {
      BIBLIOTECA._forja = 1;
      const B = BIBLIOTECA;
      const tipoN = t => (typeof MATERIAIS !== 'undefined' && MATERIAIS.TIPO_N[t]) || t;
      const emb = (nome, f) => { if (typeof B[nome] === 'function') { const o = B[nome]; B[nome] = function () { return f.call(this, o, ...arguments); }; } };
      emb('forcas', (o, id) => {
        const out = o.call(B, id), it = SRD.itens[id];
        if (!it) return out;
        if (it.caVs) out.push(`Protege mais contra ${tipoN(it.caVs.tipo)}.`);
        if (it.luz) out.push('Ilumina como uma tocha.');
        if (it.prata) out.push('Prateada: fere o que só a magia fere.');
        if (it.atkF) out.push('Obra fina: acerta melhor que uma comum.');
        if (it.ferr === 'mina') out.push('Ajuda a minerar e a quebrar pedra.');
        if (it.ferr === 'ruina') out.push('Ajuda a subir muro, descer poço e mergulhar atrás do que se perdeu.');
        if (it.ferr === 'forja') out.push('Deixa forjar longe de uma forja, para quem sabe o ofício.');
        if (it.ferrB) out.push('Bem forjada: rende mais no ofício.');
        if (it.foco && !it.cdMagia) out.push('Serve de foco para quem conjura.');
        if (it.criado) out.push('Forjado pelo grupo.');
        if (!out.length && it.k === 'acessorio') out.push('Um utensílio de viagem.');
        return out;
      });
      emb('numeros', (o, id) => {
        const out = o.call(B, id), it = SRD.itens[id];
        if (!it) return out;
        if (it.caVs) out.push([`Contra ${tipoN(it.caVs.tipo)}`, `+${it.caVs.v || 1} na CA`]);
        if (it.luz) out.push(['Luz', 'como uma tocha']);
        if (it.prata) out.push(['Prateada', 'conta como arma mágica contra resistência']);
        if (it.atkF) out.push(['Obra fina', '+1 no ataque (não é mágica)']);
        if (it.ferr) out.push(['Ferramenta', { mina: 'vantagem para minerar', ruina: 'vantagem para revirar ruínas e mergulhar', forja: 'forjar no campo' }[it.ferr] + (it.ferrB ? ` · +${it.ferrB} no teste` : '')]);
        if (it.forja) out.push(['Forjado', `${it.forja.autor || 'o grupo'}, dia ${it.forja.dia}${it.forja.lugar && LOCAIS[it.forja.lugar] ? ', ' + LOCAIS[it.forja.lugar].n : ''}`], ['Raridade', FORJA.RAR_N[it.forja.raridade] || '']);
        return out;
      });
      emb('onde', (o, id) => {
        const out = o.call(B, id), it = SRD.itens[id];
        if (it && FORJA.BASES[id] && !out.some(t => /forja/i.test(t))) out.push('Também se forja, numa forja ou com um mestre.');
        if (it && it.criado && it.forja) return [`Forjado por ${it.forja.autor || 'o grupo'} no dia ${it.forja.dia}${it.forja.lugar && LOCAIS[it.forja.lugar] ? ', em ' + LOCAIS[it.forja.lugar].n : ''}, com ${MATERIAIS.textoBens(it.forja.mats)}.`];
        return out;
      });
      emb('categoria', (o, it) => (it && it.criado ? `forjado, ${(FORJA.RAR_N[(it.forja || {}).raridade] || 'comum')}` : it && it.k === 'acessorio' && it.foco ? 'foco' : it && it.k === 'acessorio' && (it.ferr || it.luz) && !it.magico ? 'ferramenta' : o.call(B, it)));
      if (B.TIPO_N) B.TIPO_N.acessorio = B.TIPO_N.acessorio || 'Acessório';
    }
  }
};

FORJA.instalar();
