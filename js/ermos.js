/* Crônicas de Vaelmor — os ermos: pontos de interesse gerados por semente em cada região
   (aldeias, santuários, acampamentos, cemitérios, campos de batalha, cavernas, torres, pontes,
   forcas, poços, moinhos, ruínas e masmorras) e os acontecimentos da travessia pelo campo,
   fora das estradas.

   API (o resto é interno):
     ERMOS.gerar(semente)            cria os pontos da crônica (uma vez, no começo) e grava G.ermos
     ERMOS.restaurar(semente)        regera os mesmos pontos de um save (mesmos ids) e reaplica o estado
     ERMOS.revelarPerto(x, y, raio)  descobre os pontos dentro do raio; devolve os ids novos
     ERMOS.chegada(id)               o grupo chegou ao ponto: abre a cena dele (origem 'chegada')
     ERMOS.eventoCampo(reg, info)    um dia de travessia fora da estrada: talvez abre uma cena (origem 'viagem')
     ERMOS.explorar(x, y)            meio dia vasculhando em volta: revela num raio maior e talvez abre cena
     ERMOS.maisProximo(x, y, so)     ajuda: id do ponto mais próximo (so = 'desconhecido' para só os não descobertos)
     ERMOS.sincronizar(id)           ajuda: reaplica o estado do ponto (serviços e descrição) em LOCAIS

   Regras: tudo o que vai para o save é JSON puro; a geração usa só o gerador com semente;
   dinheiro e itens só pela DSL de efeitos e condições; todo nó tem pelo menos 2 opções.
   As definições dos pontos NÃO vão para o save: saem sempre iguais da semente, direto em LOCAIS (din: 1, ermo: 1).
   No save fica só G.ermos = { v, semente, giro, est: { id: { e: estado, v: visitas, u: dia, c: ciclo } } },
   e só para os pontos tocados. As cenas mudam o estado pelo efeito interno { _int: 'ermos', id, e | c }.
   Efeitos internos registrados em INTERNOS: ermos (estado), ermos_descer (entra na masmorra do ponto
   quando a cena fecha), ermos_ver (revela os pontos em volta). Culturas: COMARCAS > CULTURAS > reserva daqui. */
'use strict';

const ERMOS = (() => {
  /* ---------- Aleatório com semente ---------- */
  const hashTxt = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const gerador = a => { a >>>= 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  let rnd = gerador(1);
  const sorteio = (sem, fn) => { const antes = rnd; rnd = gerador(sem); try { return fn(); } finally { rnd = antes; } };
  const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const pk = a => a[Math.floor(rnd() * a.length)];
  const ch = p => rnd() < p;
  const emb = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const pkN = (a, n) => emb(a).slice(0, n);
  const peso = lista => { const tot = lista.reduce((s, x) => s + (x.p || 1), 0); let r = rnd() * tot; for (const x of lista) { r -= (x.p || 1); if (r <= 0) return x; } return lista[lista.length - 1]; };

  /* ---------- Texto ---------- */
  const limpa = s => String(s == null ? '' : s).replace(/[{}]/g, '').trim();
  /* nome com palavra repetida ("Moinho de Moinho da Placa", "Nicho de Vala da Vala"): sem acento, palavras de 4+ letras */
  const repete = n => { const w = String(n).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().split(/[\s-]+/).filter(x => x.length > 3); return new Set(w).size < w.length; };
  const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
  const frase = s => { s = cap(limpa(s)); return s && !/[.!?…"”]$/.test(s) ? s + '.' : s; };
  const nomeDe = x => (typeof x === 'string' ? x : x && typeof x === 'object' ? (x.n || x.nome || x.t || '') : '');
  const txtDe = x => (typeof x === 'string' ? x : x && typeof x === 'object' ? (x.n ? x.n + (x.desc ? ': ' + x.desc : '') : (x.txt || x.t || '')) : '');
  const gO = g => (g === 'f' ? 'a' : 'o');
  const gEle = g => (g === 'f' ? 'ela' : 'ele');
  const gDele = g => (g === 'f' ? 'dela' : 'dele');
  const gUm = g => (g === 'f' ? 'uma' : 'um');
  /* valor em ouro escrito como as moedas do SRD: 0,5 po vira 5 pp */
  const fmtPo = po => { const pc = Math.round(po * 100); if (pc >= 100 && pc % 100 === 0) return `${pc / 100} po`; if (pc >= 100) return `${(pc / 100).toFixed(1).replace('.', ',')} po`; if (pc % 10 === 0) return `${pc / 10} pp`; return `${pc} pc`; };

  /* ---------- Regiões ---------- */
  const REGS = ['brumafunda', 'vale_putrido', 'terra_magra', 'cinzal', 'sahrim', 'durnhal', 'aelvarin', 'planicie_rubra', 'ermo_branco', 'mares_cinzentas', 'limiar'];
  const nvReg = reg => Math.min(10, ((REGIOES[reg] && REGIOES[reg].nv) || [1])[0] + 1);
  const CDS = reg => { const n = nvReg(reg); return n <= 3 ? [10, 12, 14] : n <= 7 ? [12, 14, 16] : [14, 16, 18]; };
  const tier = reg => Math.max(1, Math.min(5, Math.ceil(nvReg(reg) / 2)));
  /* o poder que manda (ou cobra) em cada região */
  const IMP = {
    ferro: { f: 'ferro', cobr: 'um coletor do Imperador de Ferro, com dois juramentados de escolta', leva: 'o grão e o imposto da estação', guarda: [['juramentado', 1], ['bandido', 2]], patrulha: 'uma patrulha de juramentados', marca: 'a marca do Juramento no peito' },
    vida: { f: 'vida', cobr: 'um sacerdote da Seiva, com a foice curta de colher anos', leva: 'os anos da estação', guarda: [['sacerdote_seiva', 1], ['driade', 1]], patrulha: 'um par de guardiões da Seiva', marca: 'o cabelo branco antes do tempo' },
    memoria: { f: 'memoria', cobr: 'um escriba do tributo, com uma caixa de frascos vazios', leva: 'as lembranças devidas', guarda: [['bandido', 3], ['capitao_bandido', 1]], patrulha: 'uma escolta de escribas armados', marca: 'o olhar vago de quem já pagou demais' },
    veu: { f: 'veu', cobr: 'um arauto da Maré, com a lista das pedras furadas', leva: 'o dízimo de peixe e sal', guarda: [['afogado', 1], ['sahuagin', 2]], patrulha: 'arautos da Maré com arpões', marca: 'o medo da lua nova' },
    nenhum: { f: null, cobr: 'um capataz armado que diz ser dono da terra', leva: 'metade do que a aldeia juntou', guarda: [['bandido', 3], ['capitao_bandido', 1]], patrulha: 'um bando armado', marca: 'o medo de quem não tem senhor' }
  };
  const IMP_REG = { brumafunda: 'ferro', vale_putrido: 'ferro', terra_magra: 'ferro', cinzal: 'nenhum', sahrim: 'memoria', durnhal: 'ferro', aelvarin: 'vida', planicie_rubra: 'ferro', ermo_branco: 'ferro', mares_cinzentas: 'veu', limiar: 'nenhum' };
  const impDe = reg => IMP[IMP_REG[reg] || 'nenhum'];

  /* ---------- Culturas de reserva (usadas quando CULTURAS[reg] não existe ou falta o campo) ---------- */
  const RESERVA = {
    brumafunda: {
      povo: 'gente do brejo', m: ['Amaro', 'Bento', 'Dorvalino', 'Firmino', 'Honório', 'Juvêncio', 'Lauro', 'Quirino', 'Silas', 'Tibúrcio', 'Anselmo', 'Ezequiel'], f: ['Bruna', 'Celeste', 'Dália', 'Ercília', 'Graça', 'Jacira', 'Mirta', 'Olinda', 'Rosalva', 'Zulmira', 'Benta', 'Leocádia'],
      sob: ['do Vau', 'Pé-de-Lama', 'Junqueiro', 'da Cova Rasa', 'Pregador', 'Lodeiro', 'Brejeiro', 'Sete-Pregos', 'da Névoa', 'Taboeiro'],
      saud: ['Que a terra fique quieta com vocês.', 'Entrem antes da névoa, que ela tem dono.', 'Pés secos e mortos deitados.', 'Chegaram inteiros? Então chegaram bem.'],
      desp: ['Enterrem fundo e pisem forte.', 'Que a névoa esqueça o nome de vocês.', 'Prego no tornozelo e reza curta.', 'Voltem pelo mesmo caminho, que o outro afunda.'],
      prov: ['Quem enterra raso cava duas vezes.', 'Morto bom é morto pregado.', 'No brejo, quem corre afunda primeiro.', 'A névoa não mente, só esconde.'],
      apar: ['botas de lama até a coxa e mãos rachadas de cavar', 'olhos fundos de quem dorme pouco e vigia muito', 'um prego de ferro pendurado no pescoço, como amuleto', 'roupas de lã grossa que nunca secam de verdade'],
      comida: ['enguia defumada na fumaça de turfa', 'papa de raiz de junco', 'rã assada no espeto', 'pão escuro de bolota'], bebida: ['aguardente de raiz', 'chá de musgo', 'cerveja turva de cevada velha'],
      fe: 'a Morte Una, rezada às escondidas', rito: 'pregar os tornozelos dos mortos e enterrá-los de bruços', lei: 'quem deixa morto sem prego paga a cova do vizinho',
      lenda: ['Dizem que no fundo do charco grande há uma aldeia inteira afundada, e que nas noites sem vento dá para ouvir o sino dela.', 'Contam de um coveiro que enterrou a própria sombra para não ser seguido, e que nunca mais achou o caminho de casa.', 'Os velhos juram que a névoa só sobe quando alguém mente perto da água.'],
      noite: ['À noite, alguém bate de leve nas tábuas por baixo do assoalho.', 'Lanternas ficam acesas nas portas até o amanhecer, por costume e por medo.'],
      estrada: ['Nas trilhas do brejo, quem pisa fora das tábuas não volta para reclamar.'],
      castigo: { furto: 'Aqui ladrão vai para o tronco da praça, com a lama até os joelhos.', pena: 'tronco', multa: 3 }, mortos: 'Os mortos vão de bruços, com pregos nos tornozelos.'
    },
    vale_putrido: {
      povo: 'gente do vale', m: ['Abílio', 'Cosme', 'Damião', 'Euzébio', 'Galdino', 'Isaías', 'Leandro', 'Nicanor', 'Otaviano', 'Policarpo'], f: ['Alzira', 'Carmelita', 'Dorotéia', 'Elvira', 'Filomena', 'Hermínia', 'Iolanda', 'Lucinda', 'Marta', 'Severina'],
      sob: ['da Cal', 'Febril', 'da Estaca', 'Valado', 'Sem-Febre', 'do Lazareto', 'Panos-Brancos', 'Fervido'],
      saud: ['Não cheguem perto demais, é pelo bem de vocês.', 'Mostrem as mãos e a língua, e então conversamos.', 'Se a febre não veio com vocês, sejam bem-vindos.'],
      desp: ['Lavem as mãos no rio de cima, nunca no de baixo.', 'Que a febre erre o caminho de vocês.', 'Queimem a roupa se tossirem.'],
      prov: ['A febre não mata depressa; ela tem tempo.', 'Cal no morto, vinagre no vivo.', 'Quem tosse à mesa come sozinho.'],
      apar: ['panos amarrados no rosto e mãos esfregadas em vinagre', 'pele amarelada e unhas roxas', 'um saquinho de ervas fedidas pendurado no pescoço', 'cicatrizes de bubões mal fechados no pescoço'],
      comida: ['sopa de urtiga fervida duas vezes', 'peixe do rio de cima, salgado até doer', 'pão de cevada com alho'], bebida: ['vinagre com mel', 'água fervida com casca de salgueiro', 'aguardente de alho'],
      fe: 'o Santo da Cal, que cobre os mortos', rito: 'cobrir os mortos de cal antes que esfriem', lei: 'casa com febre fica fechada por quarenta dias, e quem sair leva pedrada',
      lenda: ['Dizem que o primeiro doente do vale ainda anda pela margem do rio, pedindo água limpa, e que quem dá a água pega a febre.', 'Contam que o Império de Ferro pagou um bispo para abençoar as estacas da cerca, e que o bispo morreu de febre no mesmo mês.'],
      noite: ['À noite, as fogueiras de corpos ficam acesas e ninguém olha para elas.', 'Alguém bate à porta pedindo abrigo, e ninguém abre.'],
      estrada: ['No vale, quem bebe da água de baixo não precisa de mais conselho nenhum.'],
      castigo: { furto: 'Aqui o ladrão é marcado com cal nas costas, para todos saberem.', pena: 'marca', multa: 3 }, mortos: 'Os mortos vão para a vala, cobertos de cal, antes que esfriem.'
    },
    terra_magra: {
      povo: 'lavradores da Terra Magra', m: ['Antero', 'Belmiro', 'Claudino', 'Deolindo', 'Expedito', 'Gaudêncio', 'Jeremias', 'Lindolfo', 'Raimundo', 'Valdemar'], f: ['Albertina', 'Clotilde', 'Deolinda', 'Eulália', 'Francisca', 'Generosa', 'Joaquina', 'Mafalda', 'Rita', 'Vicência'],
      sob: ['Palha-Seca', 'do Sulco', 'Restolho', 'Joeira', 'Magro', 'Espiga', 'do Coletor', 'Farelo'],
      saud: ['Se trouxeram comida, sentem. Se não trouxeram, sentem também.', 'Bem-vindos. Não temos nada, mas é de vocês.', 'Não olhem para a panela.'],
      desp: ['Que o caminho tenha pão.', 'Vão com a barriga cheia, que é o que importa.', 'Não contem ao coletor que passaram aqui.'],
      prov: ['Barriga vazia não tem ouvido.', 'O coletor conta os grãos, mas não conta os mortos.', 'Quem planta para o rei colhe a fome.'],
      apar: ['corpos magros como espantalhos e sorrisos de dentes faltando', 'crianças sentadas sem brincar, economizando força', 'mãos grossas de enxada e braços finos como gravetos', 'roupas largas demais, de quando havia mais carne nos ossos'],
      comida: ['ensopado de origem duvidosa', 'pão de casca de árvore e farelo', 'mingau ralo de cevada podre', 'rato do celeiro assado'], bebida: ['água de poço com gosto de ferrugem', 'cerveja de palha', 'chá de folha de nabo'],
      fe: 'a Espiga Velha, um ídolo de palha', rito: 'queimar a primeira espiga da colheita, quando há colheita', lei: 'quem esconde grão do coletor é pendurado no espantalho',
      lenda: ['Dizem que na Mesa Longa nunca falta comida, e que quem senta lá nunca mais sente fome, nem levanta.', 'Os velhos contam de um ano em que choveu trigo, e de como o coletor levou até o trigo da chuva.'],
      noite: ['À noite, alguém sempre vigia o celeiro, com uma foice no colo.', 'Dá para ouvir os estômagos roncando de casa em casa.'],
      estrada: ['Nas estradas da Terra Magra, quem anda com pão no alforje anda com uma faca nas costas.'],
      castigo: { furto: 'Aqui quem rouba comida apanha na praça, diante de todos.', pena: 'acoite', multa: 3 }, mortos: 'Os mortos são enterrados rasos, e ninguém pergunta por que as covas ficam leves.'
    },
    cinzal: {
      povo: 'catadores do Cinzal', m: ['Brasílio', 'Carvalho', 'Fausto', 'Ígneo', 'Jacó', 'Moisés', 'Pirro', 'Telmo', 'Ulisses', 'Zacarias'], f: ['Aurora', 'Brasa', 'Cinira', 'Fagulha', 'Ígnea', 'Luzia', 'Mírian', 'Sarai', 'Tália', 'Vesta'],
      sob: ['Mão-Queimada', 'do Rescaldo', 'Tição', 'Fuligem', 'Cara-de-Vidro', 'Sem-Sobrancelha', 'da Escória', 'Brasa-Fria'],
      saud: ['Tirem as botas do chão quente e sentem na pedra.', 'Se vieram pelo ouro, cheguem tarde. Já levamos.', 'Água primeiro, conversa depois.'],
      desp: ['Que o fogo não aprenda o nome de vocês.', 'Andem pelas pedras pretas, nunca pelas brilhantes.', 'Voltem com as sobrancelhas.'],
      prov: ['Ouro derretido não pergunta de quem foi.', 'Quem sua no Cinzal está vivo; quem para de suar, não.', 'O fogo nunca dorme, só cochila.'],
      apar: ['queimaduras velhas nas mãos e nos braços', 'rostos sem sobrancelhas e olhos vermelhos de fumaça', 'panos molhados enrolados na cabeça', 'botas de sola tripla, remendadas com couro de quem não precisa mais'],
      comida: ['lagarto de cinza assado na própria pedra', 'pão cozido no chão quente', 'carne seca salgada com cinza'], bebida: ['água de cisterna morna', 'vinho azedo trazido de longe', 'chá de pedra (água fervida com sal)'],
      fe: 'a Chama que Não Come', rito: 'deixar um copo de água na soleira para o fogo beber', lei: 'quem leva brasa para dentro do acampamento é posto para fora',
      lenda: ['Dizem que o rei de Qal-Vitra ainda dá audiências, e que quem leva um pedido justo sai de lá sem queimadura nenhuma.', 'Contam de um catador que achou uma estátua de ouro e descobriu, ao derretê-la, que era a própria irmã.'],
      noite: ['À noite, o horizonte brilha laranja e ninguém dorme de costas para ele.', 'Os queimados que andam aparecem como brasas lentas no escuro.'],
      estrada: ['No Cinzal, a trilha muda de lugar quando o chão derrete.'],
      castigo: { furto: 'Aqui o ladrão é mandado embora a pé, sem água, pelas pedras brilhantes.', pena: 'exilio', multa: 3 }, mortos: 'Os mortos são postos longe do fogo, para não levantarem em brasa.'
    },
    sahrim: {
      povo: 'gente de Sahrim', m: ['Amon', 'Basir', 'Darim', 'Haddu', 'Iskan', 'Jabar', 'Khalem', 'Nasib', 'Qadir', 'Sefu', 'Tarek', 'Zuhar'], f: ['Amira', 'Dalila', 'Farah', 'Hana', 'Imane', 'Layla', 'Nur', 'Rasha', 'Safia', 'Yasmine', 'Zahra', 'Mirela'],
      sob: ['al-Vidro', 'do Oásis', 'Sem-Ano', 'Lembrada', 'Esquecido', 'da Duna', 'Frasco-Vazio', 'Areia-Clara'],
      saud: ['Que a sua memória fique com você.', 'Bebam. A água não cobra tributo.', 'Digam seus nomes duas vezes, para não perder.'],
      desp: ['Lembrem do caminho de volta.', 'Que os espelhos mostrem vocês na hora certa.', 'Guardem os nomes uns dos outros.'],
      prov: ['Quem esquece paga duas vezes.', 'A areia guarda tudo, mas não devolve nada.', 'Espelho que demora a imitar já está pensando.'],
      apar: ['véus claros contra o sol e olhos pintados de preto', 'cordões com contas de vidro, uma para cada ano pago', 'rostos calmos demais, de quem já entregou as lembranças ruins', 'mãos tatuadas com os nomes dos filhos, para não esquecer'],
      comida: ['tâmaras secas e pão chato de cevada', 'carne de cabra com especiarias', 'coalhada azeda com mel de deserto'], bebida: ['chá de menta fervido três vezes', 'leite de cabra', 'água de cisterna com uma gota de limão'],
      fe: 'o Espelho Velado', rito: 'cobrir os espelhos da casa quando alguém morre, para a lembrança não fugir', lei: 'quem mente ao escriba do tributo paga o dobro em anos',
      lenda: ['Dizem que no Arquivo de Areia existe um frasco com a lembrança do primeiro dia do mundo, e que ninguém tem coragem de abrir.', 'Contam de uma mulher que pagou o tributo com a lembrança do próprio marido, e casou com ele de novo sem saber.'],
      noite: ['À noite, o deserto esfria tanto que a areia estala.', 'Os Vazios andam entre as tendas, procurando alguma coisa que não sabem o nome.'],
      estrada: ['Em Sahrim, quem segue a miragem chega a algum lugar, só não é o lugar que viu.'],
      castigo: { furto: 'Aqui o ladrão paga com o que roubou e mais duas vezes, em moedas ou em lembranças.', pena: 'multa', multa: 3 }, mortos: 'Os mortos são enrolados em linho e entregues à areia, com os espelhos cobertos.'
    },
    durnhal: {
      povo: 'súditos de Durnhal', m: ['Aldric', 'Bertram', 'Conrado', 'Dietmar', 'Egon', 'Gerold', 'Hartwig', 'Leopold', 'Otmar', 'Rudger', 'Sigmar', 'Wendel'], f: ['Adelheid', 'Brunhild', 'Gisela', 'Hedwig', 'Irmgard', 'Klara', 'Mechthild', 'Ortrun', 'Rosvita', 'Ute', 'Wilma', 'Gertrudes'],
      sob: ['Vaskmann', 'do Juramento', 'Ferrador', 'Forcado', 'Malhete', 'da Mina', 'Sem-Marca', 'Corrente'],
      saud: ['Mostrem o peito ou mostrem os papéis.', 'A lei é a lei. E vocês, quem são?', 'Bem-vindos, se estão em dia com o Império.'],
      desp: ['Andem na lei e não olhem para as forcas.', 'Que o Juramento não pese mais que vocês.', 'Não deem motivo.'],
      prov: ['Corda e lei não têm nó frouxo.', 'Quem não deve, não teme; quem teme, já deve.', 'Ferro marcado não esquece.'],
      apar: ['a marca do Juramento queimada no peito, à vista sob a camisa aberta', 'rostos duros e olhos que medem tudo', 'roupas escuras e bem remendadas, sem nada fora do lugar', 'mãos de mineiro, com unhas pretas de carvão'],
      comida: ['pão preto de centeio e toucinho', 'sopa de nabo com osso', 'salsicha de sangue'], bebida: ['cerveja escura e amarga', 'aguardente de pera', 'leite de cabra quente'],
      fe: 'o Juramento de Ferro', rito: 'jurar diante da forja e beijar o ferro frio', lei: 'quem quebra uma promessa paga com a mão; quem quebra a lei, com o pescoço',
      lenda: ['Dizem que nas Minas de Durn há um condenado que cava há cem anos, e que a galeria dele já passou por baixo do mar.', 'Contam de um juiz que enforcou o próprio filho por roubar pão e depois se enforcou na mesma corda, para a lei ficar quite.'],
      noite: ['À noite, os sinos de patrulha marcam as horas, e quem está fora de casa precisa de um bom motivo.', 'As gaiolas dos postes rangem com o vento.'],
      estrada: ['Em Durnhal, cada légua tem uma placa de lei, e cada placa tem um enforcado para ilustrar.'],
      castigo: { furto: 'Aqui o ladrão perde a mão direita na praça, e o Juramento é refeito no ferro.', pena: 'mao', multa: 4 }, mortos: 'Os mortos são enterrados com o Juramento lido em voz alta, para não esquecerem a quem devem.'
    },
    aelvarin: {
      povo: 'aldeões do Dízimo', m: ['Aurélio', 'Celso', 'Dário', 'Elói', 'Félix', 'Horácio', 'Ilário', 'Lino', 'Rômulo', 'Teodoro'], f: ['Alva', 'Cândida', 'Dulce', 'Flora', 'Hortênsia', 'Íris', 'Lívia', 'Rosa', 'Silvana', 'Violeta'],
      sob: ['Cabelo-Branco', 'da Clareira', 'Ano-Curto', 'da Cortiça', 'Folha-Seca', 'Sem-Primavera', 'do Dízimo', 'Raiz-Torta'],
      saud: ['Que os anos fiquem com vocês.', 'Bem-vindos. Não reparem nos velhos; eles têm a idade de vocês.', 'Falem baixo, que as árvores escutam.'],
      desp: ['Que a Seiva não sinta o cheiro de vocês.', 'Vão enquanto são jovens.', 'Não comam nada que brilhe.'],
      prov: ['A árvore cresce com o que a aldeia perde.', 'Cabelo branco não é sabedoria aqui; é recibo.', 'Quem foge do Dízimo vira galho.'],
      apar: ['rostos jovens com cabelos brancos e rugas fundas', 'gente que anda devagar, poupando os anos que restam', 'mechas de cabelo cortadas e amarradas no pulso, como oferenda', 'olhos de criança em rostos de velho'],
      comida: ['cogumelos do pé das árvores, os que não brilham', 'pão de castanha', 'mel escuro tirado de colmeia em tronco oco'], bebida: ['chá de casca', 'água de raiz', 'hidromel ralo'],
      fe: 'a Seiva, que dá e cobra', rito: 'pendurar a casca seca dos que pagaram tudo na árvore da praça', lei: 'quem foge do Dízimo é pendurado na borda da floresta',
      lenda: ['Dizem que existe uma clareira onde os anos colhidos caem como folhas, e que quem deita lá acorda criança.', 'Contam de uma mãe que pagou o Dízimo pelos três filhos e acordou com cem anos, no dia do próprio casamento da filha mais velha.'],
      noite: ['À noite, as raízes se mexem debaixo das casas.', 'Ouvem-se passos leves entre as árvores, de quem não pisa em folha seca.'],
      estrada: ['Em Aelvarin, a trilha que parece mais bonita é a que termina numa árvore com gente dentro.'],
      castigo: { furto: 'Aqui o ladrão paga em anos: os sacerdotes colhem uma estação dele na praça.', pena: 'marca', multa: 3 }, mortos: 'Os mortos são devolvidos às raízes, sem caixão, e as árvores fazem o resto.'
    },
    planicie_rubra: {
      povo: 'gente da linha de frente', m: ['Afonso', 'Bartolomeu', 'Crispim', 'Diogo', 'Estevão', 'Gonçalo', 'Lourenço', 'Martim', 'Nuno', 'Rodrigo', 'Simão', 'Vasco'], f: ['Beatriz', 'Constança', 'Guiomar', 'Inês', 'Leonor', 'Mécia', 'Oriana', 'Sancha', 'Teresa', 'Urraca'],
      sob: ['Meia-Perna', 'da Vala', 'Lança-Torta', 'Sem-Bandeira', 'Ferrugem', 'do Estandarte', 'Trincheira', 'Duas-Vezes-Morto'],
      saud: ['De que lado vocês estão? Não respondam; tanto faz.', 'Se não trazem bandeira, entrem.', 'Mais gente viva. Que novidade.'],
      desp: ['Que vocês morram uma vez só.', 'Não voltem para a linha.', 'Contem os dedos antes de dormir.'],
      prov: ['Na Planície, quem morre trabalha dobrado.', 'Bandeira não enche barriga, mas enche vala.', 'O tambor não para porque ninguém mandou parar.'],
      apar: ['homens e mulheres com membros faltando e cicatrizes de lâmina', 'roupas tingidas de vermelho pela terra, que não sai na lavagem', 'pedaços de armadura de dois exércitos diferentes no mesmo corpo', 'olhos que procuram a linha do horizonte o tempo todo'],
      comida: ['carne de cavalo morto em batalha', 'biscoito de soldado duro como pedra', 'sopa de feijão com terra'], bebida: ['vinho de ração', 'água de trincheira fervida', 'aguardente de soldado'],
      fe: 'os Estandartes Caídos', rito: 'fincar a espada do morto no chão, para ele saber onde está', lei: 'desertor é entregue a quem pagar mais',
      lenda: ['Dizem que no centro do Campo das Mil Espadas há uma espada que ninguém fincou, e que ela espera o último soldado.', 'Contam de dois irmãos, um de cada exército, que se matam toda manhã desde que a guerra começou, e que um dia vão se reconhecer.'],
      noite: ['À noite, os mortos da planície levantam e marcham para a linha, em silêncio.', 'Tambores tocam longe, e ninguém sabe de que lado.'],
      estrada: ['Na Planície, toda estrada termina numa trincheira, cedo ou tarde.'],
      castigo: { furto: 'Aqui o ladrão é amarrado num poste na linha de frente, por uma noite.', pena: 'acoite', multa: 3 }, mortos: 'Os mortos voltam para a linha. Os que não voltam são queimados com honra.'
    },
    ermo_branco: {
      povo: 'gente do Ermo', m: ['Arne', 'Bjorn', 'Einar', 'Gunnar', 'Halvar', 'Ivar', 'Leif', 'Orm', 'Ragnar', 'Sten', 'Torvald', 'Ulf'], f: ['Astrid', 'Dagny', 'Gudrun', 'Helga', 'Ingrid', 'Liv', 'Ragna', 'Sigrid', 'Solveig', 'Thora', 'Unn', 'Yrsa'],
      sob: ['Mão-Fria', 'do Fogo Guardado', 'Neve-Funda', 'Barba-de-Gelo', 'Lenhador', 'Sem-Dedos', 'da Brasa', 'Olho-Branco'],
      saud: ['Entrem e fechem a porta, depressa.', 'Fogo aceso, porta fechada, gente viva. Sentem.', 'Mostrem as mãos. Quero ver se ainda têm dedos.'],
      desp: ['Que o fogo dure mais que a noite.', 'Não durmam na neve, por mais cansados que estejam.', 'Contem uns aos outros a cada légua.'],
      prov: ['O frio é paciente; seja mais.', 'Fogo apagado é família perdida.', 'Na neve, quem para de tremer já está indo.'],
      apar: ['barbas e cílios brancos de gelo', 'peles de lobo sobre peles de urso', 'rostos queimados pelo frio, com manchas pretas no nariz', 'dedos faltando nas mãos dos mais velhos'],
      comida: ['peixe seco do lago congelado', 'gordura de foca com sal', 'pão de cevada duro como gelo'], bebida: ['hidromel quente', 'leite de rena', 'aguardente de bétula'],
      fe: 'o Fogo Guardado', rito: 'jogar um pouco de gordura no fogo antes de comer, para ele lembrar de vocês', lei: 'quem deixa o fogo apagar é dado ao frio',
      lenda: ['Dizem que sob o Lago Congelado há uma cidade inteira olhando para cima, esperando o degelo.', 'Contam de uma família que vigiou o fogo por cem anos sem dormir, e que ainda está lá, de olhos abertos.'],
      noite: ['À noite, o frio bate na porta como gente.', 'A aurora verde abre no céu, e os velhos mandam não olhar para ela.'],
      estrada: ['No Ermo, a trilha some a cada nevasca; quem conhece o caminho conhece as pedras.'],
      castigo: { furto: 'Aqui o ladrão é posto para fora da aldeia por uma noite, sem fogo.', pena: 'exilio', multa: 3 }, mortos: 'Os mortos ficam no gelo até a primavera que não vem, e são vigiados como o fogo.'
    },
    mares_cinzentas: {
      povo: 'gente das ilhas', m: ['Adriano', 'Baltasar', 'Cristóvão', 'Duarte', 'Fernão', 'Gaspar', 'Jacinto', 'Marinho', 'Rui', 'Tomé'], f: ['Aldora', 'Brites', 'Celeste', 'Doroteia', 'Ilda', 'Marina', 'Perpétua', 'Salomé', 'Teodora', 'Vitória'],
      sob: ['Cordasal', 'da Maré', 'Rede-Rota', 'Salgado', 'da Pedra Furada', 'Gaivoteiro', 'Sem-Barco', 'Alga'],
      saud: ['O mar trouxe vocês ou foi o barco?', 'Sejam bem-vindos, se não vieram pela lua nova.', 'Sal na língua e pé no chão.'],
      desp: ['Que o mar devolva o que levar.', 'Não contem as pedras da praia.', 'Voltem antes da lua nova, ou não voltem.'],
      prov: ['O mar não tem fundo, nem memória.', 'Quem conta as pedras conta os filhos.', 'Rede rasgada pega mais que rede inteira.'],
      apar: ['pele rachada de sal e olhos vermelhos de vento', 'redes remendadas nos ombros e facas de escamar no cinto', 'ninguém com menos de vinte anos à vista', 'rostos que olham para o mar antes de responder'],
      comida: ['peixe seco ao sol', 'sopa de mariscos', 'pão de alga'], bebida: ['aguardente de peixe', 'água de chuva da cisterna', 'vinho salobro'],
      fe: 'a Maré, que leva e às vezes devolve', rito: 'jogar uma pedra furada no mar por cada um que se foi', lei: 'quem esconde um filho da lista da Maré entrega a casa inteira',
      lenda: ['Dizem que no fundo do mar as crianças do Tributo construíram uma cidade de coral, e que nas noites calmas acendem lanternas.', 'Contam de um pescador que puxou a rede e achou o próprio rosto, afogado, olhando para ele.'],
      noite: ['À noite, cantos sobem do mar, e as mães tapam os ouvidos dos filhos.', 'Luzes passam por baixo da água, devagar.'],
      estrada: ['Nas ilhas, quem anda pela praia na maré baixa precisa saber a hora de voltar.'],
      castigo: { furto: 'Aqui o ladrão passa um dia amarrado numa pedra furada, com a maré subindo até o queixo.', pena: 'tronco', multa: 3 }, mortos: 'Os mortos vão para o mar, amarrados numa pedra, para não voltarem.'
    },
    limiar: {
      povo: 'os que ficaram', m: ['Ninguém', 'Outro', 'Aquele'], f: ['Ninguém', 'Outra', 'Aquela'], sob: ['Sem-Nome', 'do Eco', 'de Antes'],
      saud: ['Nós já nos conhecemos? Desculpem, nós sempre já nos conhecemos.', 'Vocês vieram por alguma coisa. Lembram o quê?'],
      desp: ['Esqueçam-se de nós com cuidado.', 'Levem os nomes de vocês junto.'], prov: ['O que não tem nome não morre.', 'Aqui, lembrar é o mesmo que doer.'],
      apar: ['roupas de todas as épocas, desbotadas até o cinza', 'rostos que vocês esquecem enquanto olham'], comida: ['pão sem gosto', 'uma fruta cinzenta'], bebida: ['água que não mata a sede'],
      fe: 'nada que tenha nome', rito: 'dizer o próprio nome em voz alta ao acordar', lei: 'não há lei, só esquecimento',
      lenda: ['Dizem que quem chega ao centro esquece por que veio, e que isso é uma bênção.'], noite: ['À noite, um sino toca sem tocar.'], estrada: ['Aqui, a trilha lembra de vocês melhor do que vocês dela.'],
      castigo: { furto: 'Ninguém aqui lembra de castigar ninguém.', pena: 'multa', multa: 1 }, mortos: 'Os mortos daqui esquecem de cair.'
    }
  };
  const RES_INIM = { mortos: [['inquieto', 3]], feras: [['lobo', 3]], humanos: [['bandido', 4]] };

  /* fala citada: as culturas trazem frases já entre aspas, às vezes com uma nota depois ("Unhas limpas." (dito ao...)) */
  const citar = s => { s = limpa(txtDe(s)); const m = s.match(/["“]([^"”]{2,160})["”]/); if (m) return m[1].trim(); return s && s.length <= 110 && !s.includes(':') && !/^\(/.test(s) ? s : ''; };
  const primeira = s => { s = limpa(s); const m = s.match(/^(.{20,220}?[.!?])(\s|$)/); return m ? m[1] : s; };
  const minus = s => (s && /^[A-ZÀ-Ú][a-zà-ú]/.test(s) && !/^[A-ZÀ-Ú][a-zà-ú]+ [A-ZÀ-Ú]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
  const COM = id => (typeof COMARCAS !== 'undefined' && COMARCAS && id && COMARCAS[id]) || null;
  /* acesso à cultura: a comarca primeiro (COMARCAS[id]), depois a região (CULTURAS[reg]), depois a reserva deste arquivo */
  function cultura(reg, comarca) {
    const c = (typeof CULTURAS !== 'undefined' && CULTURAS && CULTURAS[reg]) || {};
    const m = COM(comarca) || {};
    const r = RESERVA[reg] || RESERVA.brumafunda;
    const arr = v => (Array.isArray(v) ? v : v ? [v] : []);
    /* junta comarca (peso 2) e região; o que não servir cai na reserva */
    const lista = (vc, vr, res, f) => { f = f || (x => limpa(txtDe(x))); const a = arr(vc).map(f).filter(Boolean), b = arr(vr).map(f).filter(Boolean); const ok = a.concat(a, b); return ok.length ? ok : res; };
    const fe = c.fe && typeof c.fe === 'object' ? c.fe : {};
    const santo = m.santo && typeof m.santo === 'object' ? m.santo : {};
    const cast = c.castigo && typeof c.castigo === 'object' ? c.castigo : {};
    const n = c.nomes && typeof c.nomes === 'object' ? c.nomes : {};
    const povo = limpa(typeof m.povo === 'string' && m.povo ? m.povo : typeof c.povo === 'string' && c.povo ? c.povo : r.povo);
    let senhor = null;
    if (m.senhor && typeof m.senhor === 'object' && m.senhor.n) {
      const n = limpa(m.senhor.n), titulo = limpa(m.senhor.titulo || 'senhor');
      const fem = titulo.split(/\s/)[0].split('-').some(t => /[aã]$/.test(t));
      senhor = { n, titulo, desc: limpa(m.senhor.desc || ''), o: `${fem ? 'a' : 'o'} ${titulo} ${n}`, ao: `${fem ? 'à' : 'ao'} ${titulo} ${n}`, de: `${fem ? 'da' : 'do'} ${titulo} ${n}` };
    }
    return {
      povo: povo.split(/[(;,]/)[0].trim() || r.povo,
      comarca: m.n ? limpa(m.n) : '',
      senhor,
      saud: () => pk(lista(null, c.saudacoes, r.saud, citar)),
      desp: () => pk(lista(null, c.despedidas, r.desp, citar)),
      prov: () => pk(lista(null, c.proverbios, r.prov, citar)),
      expr: () => pk(lista(null, c.expressoes, r.saud, citar)),
      apar: () => frase(pk(lista(null, c.aparencia, r.apar))),
      costume: () => frase(pk(lista(m.costumes, c.valores, r.apar))),
      comida: () => minus(pk(lista(m.prato, c.comidas, r.comida, x => limpa(nomeDe(x))))),
      bebida: () => minus(pk(lista(m.bebida, c.bebidas, r.bebida, x => limpa(nomeDe(x))))),
      fe: () => limpa(santo.n || fe.n || r.fe),
      rito: () => { let s = primeira(pk(lista(santo.rito, fe.ritos, [r.rito]))); const m = s.match(/^([^:]{3,45}):\s+(.+)$/); if (m) s = m[2]; return minus(s.replace(/[.!?]$/, '')); },
      lei: () => frase(primeira(pk(lista(m.lei, c.leis, [r.lei])))),
      conflito: () => (m.conflito ? frase(primeira(m.conflito)) : ''),
      fala: () => (typeof m.fala === 'string' && m.fala ? frase(primeira(m.fala)) : ''),
      lenda: () => frase(pk(lista(m.lendas, c.lendas, r.lenda))),
      pequena: () => frase(pk(lista(m.pequenas, c.pequenas, r.lenda))),
      noite: () => frase(pk(lista(null, c.noite, r.noite))),
      estrada: () => frase(pk(lista(m.estrada, c.estrada, r.estrada))),
      mortos: () => frase(primeira(typeof c.mortos === 'string' && c.mortos ? c.mortos : r.mortos)),
      castigo: () => ({ furto: frase(primeira(cast.furto || r.castigo.furto)), pena: cast.pena || r.castigo.pena, multa: Number(cast.multa) > 0 ? Number(cast.multa) : r.castigo.multa }),
      nome: g => `${pk(lista(null, n[g === 'f' ? 'f' : 'm'], r[g === 'f' ? 'f' : 'm'], x => limpa(nomeDe(x))))} ${pk(lista(null, n.sobrenomes, r.sob, x => limpa(nomeDe(x))))}`,
      marcos: () => arr(m.marcos).filter(x => x && x.n && typeof x.x === 'number' && typeof x.y === 'number'),
      topo: () => (m.toponimos && typeof m.toponimos === 'object' ? m.toponimos : null)
    };
  }

  /* ---------- Nomes de lugares (fonética regional) ---------- */
  const LUGAR = {
    brumafunda: { a: ['Lodo', 'Junco', 'Charco', 'Turfa', 'Musgo', 'Brejo', 'Lama', 'Taboa', 'Garça', 'Sapo'], b: ['-Fundo', '-Preto', '-Velho', '-Mole', '-das-Cruzes', '-dos-Pregos', '-da-Névoa', '-Torto', '-Calado'], q: ['dos Afogados', 'da Viúva', 'dos Pregos', 'do Corvo Manco', 'das Rãs', 'da Névoa', 'do Coveiro', 'das Cruzes Tortas', 'do Sino Pequeno', 'dos Sem-Lápide', 'da Garça Morta', 'de Bruços'] },
    vale_putrido: { a: ['Cal', 'Febre', 'Mosca', 'Vala', 'Estaca', 'Verdete', 'Fel', 'Pano', 'Urtiga'], b: ['-Doce', '-Funda', '-Mansa', '-da-Cerca', '-do-Lazarento', '-dos-Panos', '-Branca', '-Quieta'], q: ['da Febre', 'da Cal', 'dos Panos Vermelhos', 'das Estacas', 'do Médico Morto', 'das Moscas', 'do Rio Verde', 'dos Quarenta Dias', 'da Vala Comum', 'do Bispo'] },
    terra_magra: { a: ['Palha', 'Espiga', 'Joio', 'Sulco', 'Restolho', 'Farelo', 'Cevada', 'Panela', 'Foice'], b: ['-Seca', '-Rala', '-Magra', '-do-Coletor', '-dos-Espantalhos', '-Torta', '-Vazia', '-de-Baixo', '-Sem-Pão'], q: ['dos Espantalhos', 'do Coletor', 'da Panela Vazia', 'do Trigo Cinzento', 'da Fome', 'dos Celeiros', 'da Espiga Velha', 'do Último Pão', 'das Covas Leves', 'do Cão Magro'] },
    cinzal: { a: ['Tição', 'Brasa', 'Fuligem', 'Carvão', 'Escória', 'Rescaldo', 'Fagulha', 'Vidro'], b: ['-Velha', '-Morna', '-de-Qal', '-dos-Catadores', '-Funda', '-Negra', '-que-Arde'], q: ['da Brasa', 'dos Queimados', 'de Qal-Vitra', 'do Vidro Negro', 'dos Catadores', 'da Chama Lenta', 'do Ouro Derretido', 'da Cinza Morna', 'do Rei de Cinzas', 'das Estátuas'] },
    sahrim: { a: ['Qal', 'Nur', 'Zah', 'Kef', 'Sar', 'Ith', 'Mer', 'Osh', 'Tah', 'Ruq', 'Dam', 'Hes'], b: ['ad', 'esh', 'um', 'ir', 'a', 'ammar', 'efa', 'urim', 'ahl'], q: ['das Dunas', 'do Espelho Velado', 'dos Vazios', 'da Areia Cantante', 'dos Frascos', 'do Sol Branco', 'dos Nomes Perdidos', 'da Miragem', 'do Vidro', 'do Tributo'] },
    durnhal: { a: ['Durn', 'Krag', 'Vask', 'Hald', 'Brak', 'Torv', 'Ulm', 'Gorm', 'Dral', 'Eisen', 'Hart', 'Grau'], b: ['hal', 'gard', 'feld', 'mark', 'holt', 'stein', 'berg', 'rode', 'au'], q: ['do Juramento', 'dos Enforcados', 'da Corrente', 'das Gaiolas', 'do Ferro Frio', 'dos Condenados', 'da Lei', 'do Delator', 'da Forja Velha', 'dos Mineiros'] },
    aelvarin: { a: ['Ael', 'Ilen', 'Mira', 'Thal', 'Vae', 'Lun', 'Ser', 'Ori', 'Nym', 'Elar'], b: ['var', 'lis', 'ndor', 'thil', 'riel', 'ane', 'esse', 'wyn', 'ael'], q: ['da Seiva', 'do Dízimo', 'dos Cabelos Brancos', 'das Raízes', 'da Cortiça', 'do Ano Perdido', 'das Folhas Eternas', 'dos Galhos com Gente', 'da Primavera', 'das Mechas'] },
    planicie_rubra: { a: ['Lança', 'Vala', 'Estandarte', 'Corte', 'Ferrugem', 'Trincheira', 'Escudo', 'Tambor', 'Elmo'], b: ['-Rubra', '-Funda', '-Torta', '-dos-Mortos', '-do-Meio', '-Quebrada', '-Sem-Dono', '-Vermelha'], q: ['dos Estandartes', 'dos Sem-Bandeira', 'dos Corvos', 'da Linha', 'do Tambor Mudo', 'das Mil Lanças', 'dos Duas-Vezes-Mortos', 'da Última Carga', 'dos Desertores', 'da Terra Vermelha'] },
    ermo_branco: { a: ['Hrim', 'Isk', 'Skel', 'Kjel', 'Ulf', 'Brann', 'Varg', 'Sval', 'Fjor', 'Tind'], b: ['vik', 'fell', 'mar', 'sted', 'holm', 'heim', 'by', 'nes'], q: ['do Fogo Guardado', 'da Neve Funda', 'dos Congelados', 'da Aurora Verde', 'do Lobo Branco', 'do Frio Paciente', 'dos Dedos Perdidos', 'da Última Lenha', 'do Gelo que Geme', 'das Pegadas'] },
    mares_cinzentas: { a: ['Sal', 'Maré', 'Concha', 'Gaivota', 'Rede', 'Alga', 'Ostra', 'Espuma', 'Arpão'], b: ['-Funda', '-Mansa', '-Negra', '-dos-Afogados', '-da-Lua-Nova', '-de-Pedra', '-Rota', '-Cinza'], q: ['das Pedras Furadas', 'da Lua Nova', 'dos Afogados', 'da Maré', 'das Redes', 'dos Náufragos', 'do Canto do Fundo', 'da Espuma', 'dos Barcos Virados', 'das Mães'] },
    limiar: { a: ['Eco', 'Cinza', 'Antes'], b: ['-Sem-Nome', '-de-Ninguém', '-que-Fica'], q: ['de Ninguém', 'do Eco', 'Sem Nome', 'que Esquece', 'do Que Foi'] }
  };
  const BASE = {
    santuario: ['Santuário', 'Capela', 'Ermida', 'Altar', 'Oratório', 'Nicho'],
    acampamento: ['Acampamento', 'Fogueiras', 'Barracas', 'Pouso'],
    cemiterio: ['Cemitério', 'Campo-Santo', 'Covas', 'Ossário'],
    campo_batalha: ['Campo', 'Vala', 'Colina', 'Trincheira'],
    caverna: ['Gruta', 'Toca', 'Caverna', 'Lapa', 'Buraco'],
    torre: ['Torre', 'Atalaia', 'Torreão', 'Vigia'],
    ponte: ['Ponte', 'Pontilhão', 'Passagem'],
    forca: ['Forca', 'Patíbulo', 'Cadafalso'],
    poco: ['Poço', 'Cacimba', 'Cisterna'],
    moinho: ['Moinho', 'Azenha'],
    ruina: ['Ruínas', 'Escombros', 'Casarão', 'Paredes'],
    masmorra: ['Cripta', 'Catacumba', 'Fosso', 'Jazigo']
  };
  const BASE_REG = {
    sahrim: { torre: ['Torre de Vidro', 'Obelisco'], poco: ['Cisterna', 'Poço'], santuario: ['Nicho', 'Santuário'], masmorra: ['Tumba', 'Necrópole'] },
    mares_cinzentas: { torre: ['Farol', 'Farol Velho'], caverna: ['Gruta', 'Furna'], santuario: ['Pedra', 'Capela'] },
    ermo_branco: { santuario: ['Pedra', 'Santuário'], caverna: ['Gruta de Gelo', 'Toca'] },
    durnhal: { caverna: ['Mina', 'Galeria'], masmorra: ['Galerias', 'Jazigo'] },
    cinzal: { ruina: ['Ruínas', 'Bairro Queimado'], poco: ['Cisterna Seca', 'Poço'] },
    aelvarin: { santuario: ['Árvore Votiva', 'Bosque Votivo'], forca: ['Árvore-Forca', 'Galhos dos Fugitivos'] },
    planicie_rubra: { campo_batalha: ['Campo', 'Vala', 'Colina', 'Trincheira', 'Linha'] }
  };
  const Q_CAMPO = ['dos Estandartes Caídos', 'dos Sem-Bandeira', 'dos Corvos Gordos', 'da Carga Perdida', 'das Lanças Partidas', 'do Tambor Mudo', 'dos Dois Exércitos', 'da Manhã Vermelha'];
  const Q_ACAMP = { refugiados: ['dos Sem-Teto', 'dos Fugidos', 'das Trouxas'], peregrinos: ['dos Peregrinos', 'dos Romeiros', 'dos Pés Descalços'], desertores: ['sem Bandeira', 'dos Calados', 'Escondido'], cacadores: ['dos Caçadores', 'dos Cabeceiros', 'das Estacas'], catadores: ['dos Catadores', 'dos Ossos', 'dos Corvos de Gente'] };

  function nomeAldeia(reg, usados) {
    const L = LUGAR[reg] || LUGAR.brumafunda;
    for (let i = 0; i < 30; i++) {
      const a = pk(L.a), b = pk(L.b);
      let n = b[0] === '-' ? a + b : a + b;
      if (reg === 'limiar') n = pk(['O Lugar Sem Nome', 'Aldeia que Ninguém Lembra', 'Os Que Ficaram']);
      if (!usados.has(n)) { usados.add(n); return n; }
    }
    for (let i = 0; i < 40; i++) { const n = `${pk(L.a)}${pk(L.b)} ${pk(['de Cima', 'de Baixo', 'do Meio', 'de Dentro', 'de Fora', 'Pequena', 'Grande', 'Velha'])}`; if (!usados.has(n)) { usados.add(n); return n; } }
    const n = `${pk(L.a)}${pk(L.b)} ${usados.size}`; usados.add(n); return n;
  }
  function nomeLugar(tipo, reg, usados, extra) {
    const L = LUGAR[reg] || LUGAR.brumafunda;
    const bases = (BASE_REG[reg] && BASE_REG[reg][tipo]) || BASE[tipo] || ['Lugar'];
    for (let i = 0; i < 40; i++) {
      const q = extra && ch(0.6) ? pk(extra) : ch(0.18) ? `de ${pk(L.a)}` : pk(L.q);
      let b = pk(bases);
      /* palavra repetida: a base seguinte da lista, sem sortear de novo (o save regera tudo pela semente) */
      if (repete(`${b} ${q}`)) { const j = bases.indexOf(b); for (let d = 1; d < bases.length; d++) { const c = bases[(j + d) % bases.length]; if (!repete(`${c} ${q}`)) { b = c; break; } } }
      const n = `${b} ${q}`;
      if (!usados.has(n)) { usados.add(n); return n; }
    }
    for (let i = 0; i < 40; i++) { const n = `${pk(bases)} ${pk(L.q)} ${pk(['de Cima', 'de Baixo', 'do Meio', 'de Dentro', 'de Fora', 'Velho', 'Novo', 'do Norte', 'do Sul'])}`; if (!usados.has(n)) { usados.add(n); return n; } }
    const n = `${pk(bases)} ${pk(L.q)} ${usados.size}`; usados.add(n); return n;
  }

  /* ---------- Toques de região ---------- */
  const TOQUE = {
    brumafunda: ['A névoa sobe do charco e apaga o contorno das coisas.', 'O chão cede a cada passo, e a lama devolve um cheiro de folha podre.', 'Cruzes tortas marcam a trilha, cada uma com um prego enferrujado no pé.', 'Os sapos param de cantar quando vocês passam.', 'Uma garça morta boia de barriga para cima num poço escuro.', 'Ao longe, alguém bate um sino pequeno, três vezes, e para.'],
    vale_putrido: ['O rio corre verde e grosso, com bolhas que estouram devagar.', 'Estacas pintadas de cal marcam onde a febre passou.', 'Moscas sobem do capim em nuvens quando vocês pisam.', 'Uma fogueira de corpos fumega numa colina, sem ninguém por perto.', 'O ar tem um gosto doce que fica na língua.', 'Panos vermelhos amarrados nas árvores avisam: aqui tem doença.'],
    terra_magra: ['O trigo cinzento estala ao vento, sem um grão que preste.', 'Espantalhos de pano velho vigiam os campos, e alguns usam sapatos de verdade.', 'A terra rachada parece pele de velho.', 'Um cão magro acompanha vocês por meia légua e desiste.', 'Covas rasas na beira do campo, sem nome, todas do mesmo tamanho.', 'O céu amarelado pesa como tampa de panela.'],
    cinzal: ['Cinza morna cai devagar e gruda no suor.', 'O chão de vidro negro estala sob as botas.', 'Brasas vivas piscam entre as pedras, como olhos.', 'Um vulto queimado anda no horizonte e não chega a lugar nenhum.', 'O calor sobe em ondas e entorta a paisagem.', 'Tudo cheira a cabelo queimado.'],
    sahrim: ['A areia canta baixo quando o vento passa.', 'As dunas brilham como espelhos e devolvem a imagem de vocês um pouco atrasada.', 'O sol é um prego branco cravado no céu.', 'Um frasco de vidro vazio, com a etiqueta apagada, aparece meio enterrado na areia.', 'Uma miragem mostra uma cidade que ninguém lembra.', 'O vento levanta véus de areia fina que entram em tudo.'],
    durnhal: ['O vento desce das montanhas trazendo barulho de correntes.', 'Uma gaiola de ferro balança num poste à beira da trilha, com ossos dentro.', 'Fumaça de forja mancha o céu cinzento.', 'Placas de ferro pregadas nas pedras lembram as leis do Império, uma por légua.', 'O cascalho escorrega sob as botas a cada subida.', 'Um sino de patrulha toca longe, e tudo em volta parece esperar.'],
    aelvarin: ['As árvores são altas demais e velhas demais, e nenhuma folha está seca.', 'Raízes se mexem quando ninguém está olhando.', 'Um perfume doce de flor e carne pesa no ar.', 'Pássaros cantam com vozes que parecem de gente.', 'Mechas de cabelo branco estão amarradas nos galhos baixos.', 'A luz cai em fios verdes, e o chão é macio demais.'],
    planicie_rubra: ['A terra é vermelha até um palmo de fundura.', 'Estandartes podres apontam para lados diferentes.', 'Abutres grandes demais circulam sem pressa.', 'Um tambor toca em algum lugar, e não há ninguém tocando.', 'Pontas de lança aparecem na grama como dentes.', 'O cheiro de ferro é tão forte que dá para sentir na língua.'],
    ermo_branco: ['A neve cai sem som e apaga as pegadas logo atrás de vocês.', 'O frio morde os dedos através das luvas.', 'Uma aurora verde se abre no céu como um olho.', 'Pegadas começam do nada no meio da neve e terminam do nada.', 'O gelo geme debaixo da neve, como um animal grande.', 'O vento corta a pele como faca cega.'],
    mares_cinzentas: ['As ondas cinzentas batem lentas, como óleo.', 'O sal racha os lábios e arde nos olhos.', 'Pedras furadas esperam na praia, cada uma com um pedaço de corda.', 'Gaivotas brigam por alguma coisa na espuma.', 'Uma mão pálida aparece entre as ondas e some.', 'O vento traz um canto que sobe do fundo.'],
    limiar: ['As cores desbotam a cada passo.', 'Por um instante, vocês esquecem o nome de quem está ao lado.', 'O chão está quente como uma ferida.', 'Ecos de um sino que ainda não tocou.']
  };
  const toque = reg => pk(TOQUE[reg] || TOQUE.brumafunda);
  const ACHEGA = ['depois de uma curva da trilha', 'no fundo de um vale raso', 'atrás de uma fileira de árvores mortas', 'no alto de um morro pelado', 'à beira de um córrego sujo', 'entre duas colinas baixas', 'onde a trilha quase some', 'quando a luz começa a cair'];

  /* ---------- Descrições por tipo e modelo ---------- */
  const DESC_ALDEIA = ['Meia dúzia de casas de pau a pique em volta de um poço, com uma paliçada baixa que não seguraria um cão.', 'Uma aldeia pequena, de telhados remendados e janelas gradeadas. A fumaça das chaminés sobe reta, como se tivesse medo de se espalhar.', 'Casas encolhidas umas contra as outras, um celeiro torto e um campo-santo maior que a aldeia.', 'Um povoado de gente desconfiada, com cães magros nas portas e um sino de aviso pendurado num poste.', 'Uma praça de terra batida, uma taverna sem placa e muitos olhos atrás das portas.', 'Uma aldeia que já foi maior: metade das casas está vazia, com as portas pregadas por fora.', 'Um punhado de casas de pedra solta, com hortas cercadas de espinho e um forno comunitário que ainda fumega.'];
  const ALD_REG = {
    brumafunda: 'As casas ficam sobre estacas, por causa do charco, e cada porta tem um prego grande cravado no batente.',
    vale_putrido: 'Panos vermelhos nas portas marcam as casas onde a febre entrou. São muitas.',
    terra_magra: 'Na praça, uma panela comunitária ferve devagar, e ninguém fala sobre o que vai nela.',
    cinzal: 'As casas são de pedra preta e vidro derretido, e todo mundo tem queimaduras velhas nas mãos.',
    sahrim: 'As casas são de barro claro em volta de uma cisterna coberta, e os espelhos ficam virados para a parede.',
    durnhal: 'Na entrada, uma placa de ferro lista as leis da aldeia e os nomes dos últimos enforcados.',
    aelvarin: 'Há velhos de vinte anos sentados nas portas, e uma árvore na praça com cascas penduradas.',
    planicie_rubra: 'Metade dos homens tem uma perna só, e ninguém pergunta de que lado eles lutaram.',
    ermo_branco: 'Cada casa tem uma fogueira acesa dia e noite, e alguém sentado ao lado vigiando.',
    mares_cinzentas: 'Redes secam ao vento, barcos virados servem de telhado, e pedras furadas esperam na praia.',
    limiar: 'As casas parecem desenhadas por alguém que só ouviu falar de casas.'
  };
  const MODELOS = {
    santuario: { ermitao: 'Um santuário pequeno de pedra, com velas acesas e um guardião que não sai de perto.', abandonado: 'Um santuário esquecido, com oferendas antigas apodrecendo no altar e moedas verdes de azinhavre entre as pedras.', doente: 'Um santuário à beira da trilha, onde alguém deitou um doente para morrer perto da fé.', profanado: 'Um santuário com o altar quebrado e marcas de fogueira no chão. Alguém esteve aqui antes, e não foi para rezar.' },
    acampamento: { refugiados: 'Fogueiras baixas e gente demais em volta delas. Trouxas, carroças sem cavalo, crianças quietas demais.', peregrinos: 'Um pouso de peregrinos, com cajados fincados na terra e cantos baixos ao redor do fogo.', desertores: 'Uma fogueira escondida numa dobra do terreno, com armas de soldado empilhadas e nenhuma bandeira.', cacadores: 'Um acampamento de caçadores de recompensa: estacas com cabeças marcadas por nome, e uma jaula de madeira.', catadores: 'Barracas de lona remendada cheias de botas, cintos, dentes e armaduras tiradas dos mortos.' },
    cemiterio: { coveiros: 'Um cemitério de cruzes tortas, onde dois coveiros cansados cavam sem parar.', ladroes: 'Um campo-santo com covas abertas há pouco. A terra revirada não foi obra dos mortos.', inquietos: 'Um cemitério onde a terra de várias covas está revolvida de dentro para fora.', velorio: 'Um cemitério pequeno, com uma cova recém-aberta e uma família reunida em volta.' },
    campo_batalha: { levantam: 'Um campo coberto de mortos de uma batalha recente. Ninguém veio enterrar ninguém.', ferido: 'Uma encosta de cadáveres, com corvos demais e um gemido que não para.', saque: 'Um campo de batalha onde vultos curvados andam entre os corpos, recolhendo o que brilha.', estandarte: 'Um campo de mortos em volta de um estandarte ainda de pé, seguro por um porta-bandeira que não cai.' },
    forca: { fala: 'Uma forca solitária com um enforcado que balança contra o vento.', condenado: 'Uma forca com uma gaiola de ferro ao lado. Dentro da gaiola, alguém ainda se mexe.', corda_nova: 'Uma forca com uma corda nova, sem ninguém pendurado. Ainda.', viuva: 'Uma forca com três corpos e uma mulher sentada embaixo, que não sai dali.' },
    poco: { fundo: 'Um poço de pedra coberto com tábuas pregadas. Alguém riscou na tampa: não abram.', guardado: 'Um poço cercado por uma família armada de forcados.', responde: 'Um poço antigo onde as vozes descem e voltam diferentes.', envenenado: 'Um poço com o balde quebrado e um cheiro ruim subindo do fundo.' },
    moinho: { ossos: 'Um moinho que mói dia e noite, mesmo sem trigo nos campos em volta.', assombrado: 'Um moinho que gira sem vento, com as velas rasgadas e a porta aberta.', grao: 'Um moinho velho com um moleiro nervoso, que olha para a trilha a cada barulho.', bandidos: 'Um moinho com fumaça saindo da janela e cavalos amarrados na porta. Não parecem de moleiro.' },
    ponte: { pedagio: 'Uma ponte estreita com uma corrente atravessada e gente armada esperando quem passa.', debaixo: 'Uma ponte de pedra com ossos roídos amontoados na margem, debaixo dela.', podre: 'Uma ponte de cordas e tábuas podres sobre uma ravina funda.', afogados: 'Uma ponte baixa sobre água escura, com cordas amarradas nos pilares descendo para o fundo.' },
    caverna: { fera: 'A boca de uma caverna com cheiro de fera e ossos roídos na entrada.', eremita: 'Uma caverna funda com um eremita sentado na entrada, que não deixa ninguém passar sem conversa.', sobrevivente: 'Uma caverna com marcas de garras na pedra e um rastro de sangue saindo de dentro.', fumaca: 'Uma caverna de onde sai uma fumaça fina. Alguém mora lá dentro, ou alguma coisa cozinha.' },
    ruina: { solar: 'Um solar arruinado, com os brasões raspados das paredes e o telhado caído para dentro.', templo: 'As ruínas de um templo de uma fé que ninguém mais reza.', aldeia_queimada: 'Os restos de uma aldeia queimada, com o poço entupido de pedras e um porão que ninguém abriu.', fortim: 'Um fortim de pedra abandonado, com a paliçada caída e a bandeira apodrecendo no mastro.' },
    torre: { atalaia: 'Uma atalaia imperial abandonada, com a escada por dentro meio caída.', mago: 'Uma torre estreita de pedra escura, com janelas que acendem sozinhas à noite.', sinos: 'Uma torre de sinos sem badalos, onde o vento faz um barulho de choro.', farol: 'Um farol apagado de pedra salgada, com a porta arrancada pelo mar.' },
    masmorra: { cripta: 'A cripta de uma família nobre que ninguém mais lembra, com a porta de bronze verde entreaberta.', fosso: 'Um fosso de cal onde jogavam os mortos da febre. A cal não deu conta.', catacumba: 'A entrada de catacumbas antigas, escondida sob um monte de pedras.', mina: 'A boca de uma mina abandonada, com trilhos enferrujados que descem para o escuro.' }
  };
  /* modelos permitidos por região (os que não fazem sentido ficam de fora) */
  const MOD_REG = {
    torre: { mares_cinzentas: ['farol', 'sinos', 'atalaia'], '*': ['atalaia', 'mago', 'sinos'] },
    masmorra: { durnhal: ['mina', 'cripta', 'catacumba'], vale_putrido: ['fosso', 'cripta', 'catacumba'], mares_cinzentas: ['cripta', 'catacumba'], '*': ['cripta', 'catacumba', 'fosso', 'mina'] }
  };
  const modelosDe = (tipo, reg) => { const m = MOD_REG[tipo]; return m ? (m[reg] || m['*']) : Object.keys(MODELOS[tipo] || {}); };

  /* quantos de cada tipo por região (proporção; a ordem de sorteio garante variedade) */
  const MIX = {
    brumafunda: { aldeia: 3, santuario: 2, acampamento: 2, cemiterio: 2, caverna: 1, ruina: 1, torre: 1, ponte: 1, forca: 1, poco: 1, moinho: 1, masmorra: 1 },
    vale_putrido: { aldeia: 3, santuario: 1, acampamento: 2, cemiterio: 2, caverna: 1, ruina: 1, torre: 1, ponte: 1, forca: 1, poco: 2, moinho: 1, masmorra: 2 },
    terra_magra: { aldeia: 4, santuario: 1, acampamento: 2, cemiterio: 1, caverna: 1, ruina: 1, torre: 1, ponte: 1, forca: 2, poco: 1, moinho: 2, masmorra: 1 },
    cinzal: { aldeia: 2, santuario: 2, acampamento: 3, cemiterio: 1, caverna: 2, ruina: 3, torre: 1, ponte: 1, forca: 1, poco: 1, masmorra: 1 },
    sahrim: { aldeia: 3, santuario: 2, acampamento: 2, cemiterio: 1, caverna: 1, ruina: 2, torre: 2, forca: 1, poco: 3, masmorra: 1 },
    durnhal: { aldeia: 3, santuario: 1, acampamento: 2, cemiterio: 1, caverna: 2, ruina: 1, torre: 2, ponte: 1, forca: 3, poco: 1, moinho: 1, masmorra: 1 },
    aelvarin: { aldeia: 3, santuario: 3, acampamento: 2, cemiterio: 1, caverna: 1, ruina: 2, torre: 1, ponte: 1, forca: 2, poco: 1, masmorra: 1 },
    planicie_rubra: { aldeia: 2, santuario: 1, acampamento: 3, cemiterio: 1, campo_batalha: 5, caverna: 1, ruina: 1, torre: 1, ponte: 1, forca: 1, poco: 1, masmorra: 1 },
    ermo_branco: { aldeia: 3, santuario: 2, acampamento: 2, cemiterio: 1, caverna: 2, ruina: 2, torre: 2, ponte: 1, forca: 1, poco: 1, masmorra: 1 },
    mares_cinzentas: { aldeia: 2, santuario: 2, torre: 2, caverna: 2, acampamento: 1, cemiterio: 1, ruina: 1, poco: 1, masmorra: 1 }
  };
  const ordemTipos = mix => { const out = []; const max = Math.max(...Object.values(mix)); for (let r = 1; r <= max; r++) for (const t of emb(Object.keys(mix))) if (mix[t] >= r) out.push(t); return out; };

  /* ---------- Masmorras dos pontos (no padrão de LOCAIS[x].mas) ---------- */
  const TEMA = {
    brumafunda: 'pantano', vale_putrido: 'peste', terra_magra: 'fortaleza', cinzal: 'cinzas', sahrim: 'areia', durnhal: 'mina',
    aelvarin: 'floresta', planicie_rubra: 'campo', ermo_branco: 'gelo', mares_cinzentas: 'mar', limiar: 'cripta'
  };
  const TEMA_MOD = { cripta: 'cripta', catacumba: 'cripta', fosso: 'peste', mina: 'mina', templo: 'cripta', farol: 'mar', atalaia: 'fortaleza', fortim: 'fortaleza', solar: 'cripta', mago: 'fortaleza' };
  const NOME_MAS = {
    cripta: ['Os Nichos Esquecidos', 'O Ossário Fundo', 'As Salas dos Pregos', 'A Capela de Baixo', 'Os Jazigos Abertos'],
    pantano: ['O Charco de Dentro', 'As Tocas Alagadas', 'O Lodo Fundo'], peste: ['As Câmaras da Febre', 'O Fundo de Cal', 'As Salas dos Panos'],
    fortaleza: ['Os Porões', 'O Salão Caído', 'As Celas de Baixo', 'Os Andares Tortos'], cinzas: ['As Salas em Brasa', 'O Porão Queimado', 'Os Corredores de Vidro Negro'],
    vidro: ['Os Corredores de Espelho', 'O Labirinto de Vidro'], areia: ['As Câmaras de Sal', 'A Galeria dos Sem-Rosto', 'O Poço de Areia'],
    mina: ['As Galerias Velhas', 'O Veio Morto', 'Os Túneis dos Condenados'], floresta: ['O Coração de Raízes', 'As Tocas Verdes', 'O Oco da Árvore'],
    campo: ['As Trincheiras de Baixo', 'A Vala Funda', 'O Abrigo dos Mortos'], gelo: ['As Salas de Gelo', 'O Fundo Congelado', 'Os Túneis Brancos'],
    mar: ['As Grutas da Maré', 'O Fundo Alagado', 'O Porão do Mar']
  };
  const xpGrupo = g => g.reduce((s, [id, q]) => s + ((SRD.xpND && SRD.xpND[BEST[id].nd]) || 10) * q, 0);
  function encRegiao(reg, nvMax) {
    return ((REGIOES[reg] && REGIOES[reg].enc) || []).filter(e => e.g.every(([id]) => BEST[id]) && !(e.se && (e.se.flag || e.se.missao)) && !(e.nv && e.nv[0] > nvMax));
  }
  function masDe(reg, tipo, mod) {
    let tema = TEMA_MOD[mod] || TEMA[reg] || 'cripta';
    if (tipo === 'torre' && reg === 'sahrim') tema = 'vidro';
    if (tema === 'fortaleza' && reg === 'ermo_branco') tema = 'gelo';
    if (tema === 'fortaleza' && reg === 'cinzal') tema = 'cinzas';
    const nvR = nvReg(reg);
    let enc = encRegiao(reg, nvR + 1);
    if (!enc.length) enc = [{ g: [['inquieto', 3]] }, { g: [['esqueleto', 2]] }];
    const grupos = pkN(enc, Math.min(4, enc.length)).map(e => e.g.map(x => x.slice()));
    while (grupos.length < 3) grupos.push(pk(enc).g.map(x => x.slice()));
    const forte = enc.slice().sort((a, b) => xpGrupo(b.g) - xpGrupo(a.g))[0].g.map(x => x.slice());
    const chefe = forte.length === 1 && ch(0.5) ? [forte[0], [pk(grupos)[0][0], 1]] : forte;
    return { n: pk(NOME_MAS[tema] || NOME_MAS.cripta), nv: Math.max(1, nvR - 1 + ri(0, 1)), salas: ri(4, 6), tema, inim: grupos, chefe, tesouro: tier(reg) };
  }

  /* detalhes que se somam à descrição, para mil lugares não soarem iguais */
  const DETALHE = {
    aldeia: ['Um sino rachado pende de um poste na praça.', 'Há mais cruzes no campo-santo do que casas de pé.', 'Os cães são magros e os gatos, gordos.', 'Uma fogueira de lixo arde na entrada, para espantar o que vem do ermo.', 'As crianças param de brincar quando estranhos chegam.', 'A trilha que entra na aldeia é de pedra; a que sai, de lama.', 'Roupas lavadas secam em varais tortos, todas da mesma cor parda.', 'A taverna é a casa mais bem cuidada, e a única com vidro na janela.'],
    santuario: ['Há fitas de pano amarradas em tudo, uma para cada pedido.', 'Alguém deixou flores frescas, e ninguém sabe quem.', 'As pedras do chão estão gastas de tanto joelho.', 'Uma vela apagada espera quem tenha fogo e fé.', 'No altar há um prato vazio e uma tigela de água turva.'],
    acampamento: ['A fumaça é baixa, para não ser vista de longe.', 'Há um vigia sentado numa pedra, de arma no colo.', 'Panelas penduradas batem umas nas outras com o vento.', 'Um cavalo magro pasta amarrado a uma estaca.'],
    cemiterio: ['O muro é baixo e está caindo, pedra por pedra.', 'Uma pá fincada na terra espera o próximo enterro.', 'Há covas cavadas de antemão, abertas, esperando.', 'O portão tem um cadeado do lado de dentro.'],
    campo_batalha: ['Corvos levantam voo todos juntos quando alguém pisa no lugar errado.', 'Um cavalo morto ainda tem a sela.', 'As armas quebradas apontam todas para o mesmo lado.', 'O chão afunda sob o peso de tanta coisa enterrada às pressas.'],
    forca: ['A madeira é nova, e as cordas, velhas.', 'Uma placa pregada no poste diz o crime, mas a chuva apagou o nome.', 'Há marcas de unha na base do poste.', 'Corvos esperam no travessão, pacientes como juízes.'],
    poco: ['O balde está amarrado a uma corrente, não a uma corda.', 'A borda de pedra tem nomes riscados, muitos.', 'Há um pequeno telhado de madeira por cima, caindo.', 'Em volta, a terra é a única verde do lugar.'],
    moinho: ['As velas estão remendadas com pano de mortalha.', 'A mó range alto o bastante para se ouvir de longe.', 'Há sacos empilhados na porta, e nem todos têm grão.', 'O telhado tem um buraco onde os corvos entram e saem.'],
    ponte: ['As tábuas rangem no meio, onde alguém pintou uma cruz.', 'Há uma placa com o preço da passagem, riscado e reescrito muitas vezes.', 'A água embaixo é funda e não reflete nada.', 'Os pilares têm marcas de cheias antigas, mais altas que um homem.'],
    caverna: ['O ar que sai de dentro é frio e cheira a bicho.', 'Há marcas de tocha antigas no teto da entrada.', 'Ossos pequenos se espalham em volta da boca da caverna.', 'Alguém empilhou pedras na entrada, e alguém as derrubou.'],
    ruina: ['Uma árvore cresceu no meio do salão e levantou o piso.', 'As paredes têm marcas de fogo antigo.', 'Há uma escada que desce e outra que não leva a lugar nenhum.', 'Corvos fazem ninho onde antes havia um brasão.'],
    torre: ['A porta está presa por dentro.', 'Lá no alto, uma janela tem luz às vezes.', 'A escada externa caiu pela metade.', 'Pedras soltas caem de vez em quando, sem vento.'],
    masmorra: ['O frio que sobe da entrada tem cheiro de vela apagada.', 'Há marcas de arrasto na terra, indo para dentro.', 'Alguém escreveu um aviso na pedra, numa língua velha.', 'O silêncio lá dentro é do tipo que escuta.']
  };

  /* ---------- Geometria ---------- */
  const r4 = v => Math.round(v * 10000) / 10000;
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const ILHAS = () => ((typeof TERRENO !== 'undefined' && TERRENO && Array.isArray(TERRENO.ilhas)) ? TERRENO.ilhas : []);
  const naIlha = (u, v) => ILHAS().some(([x, y, r]) => Math.hypot(u - x, v - y) < r * 1.25);
  /* roda fn com o Limiar aberto (o mapa mostra Planície Rubra ali antes disso) e devolve tudo como estava */
  function comLimiar(fn) {
    const f = G.flags; const tinha = Object.prototype.hasOwnProperty.call(f, 'limiar_aberto'); const antes = f.limiar_aberto;
    f.limiar_aberto = true;
    try { return fn(); } finally { if (tinha) f.limiar_aberto = antes; else delete f.limiar_aberto; }
  }
  function regiaoFechada(u, v) { const f = G.flags; const antes = f.limiar_aberto; delete f.limiar_aberto; try { return MAPA.regiao(u, v); } finally { f.limiar_aberto = antes; } }
  /* classificação exata (chamar dentro de comLimiar): terra firme; Marés Cinzentas = as ilhas, ou a região do mapa se ele souber dela */
  function classifica(u, v) {
    const t = MAPA.terra(u, v);
    if (!(t > 0.015)) return null;
    const r1 = MAPA.regiao(u, v);
    if (r1 === 'limiar') return { reg: 'limiar' };
    const ilha = naIlha(u, v);
    if (r1 === 'mares_cinzentas' || ilha) return { reg: 'mares_cinzentas', ilha: ilha ? 1 : 0 };
    if (!REGIOES[r1]) return null;
    if (r1 === 'planicie_rubra' && regiaoFechada(u, v) !== r1) return null;
    return { reg: r1 };
  }
  let IDS = [];
  const idsErmo = () => IDS;
  const visivel = id => { const p = LOCAIS[id]; return !!p && (!p.oculta || !!G.flags[p.oculta]); };

  /* ---------- Candidatos: uma grade grossa classificada e pontos sorteados dentro das células ----------
     Não dependem da semente, então ficam guardados na sessão (o teste cria dezenas de crônicas).
     Célula pura (os 4 cantos na mesma região) gera candidatos sem consultar o mapa; a consulta exata
     só acontece para o candidato que de fato vai virar ponto, e o resultado também fica guardado. */
  const PASSO = 0.02, POR_CEL = 6;
  const hcel = (i, j, k) => { let h = (Math.imul(i + 1, 73856093) ^ Math.imul(j + 1, 19349663) ^ Math.imul(k + 1, 83492791)) >>> 0; h = Math.imul(h ^ (h >>> 16), 2246822519) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489917) >>> 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  let POOL = null;
  function candidatos() {
    const fixos = Object.values(LOCAIS).filter(l => l && !l.din && !l.ermo && typeof l.x === 'number');
    if (POOL && POOL.mapa === MAPA && POOL.ilhas === ILHAS().length && POOL.nFixos === fixos.length) return POOL;
    const N = Math.round(1 / PASSO);
    const nos = new Array((N + 1) * (N + 1));
    comLimiar(() => { for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const c = classifica(i * PASSO, j * PASSO); nos[j * (N + 1) + i] = c ? c.reg : null; } });
    const cand = {};
    const por = (reg, c) => (cand[reg] = cand[reg] || []).push(c);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const cs = [nos[j * (N + 1) + i], nos[j * (N + 1) + i + 1], nos[(j + 1) * (N + 1) + i], nos[(j + 1) * (N + 1) + i + 1]];
      const regs = [...new Set(cs.filter(Boolean))];
      if (!regs.length) continue;
      const puro = cs.every(r => r === cs[0]);
      for (let k = 0; k < POR_CEL; k++) {
        const x = r4((i + hcel(i, j, 2 * k)) * PASSO), y = r4((j + hcel(i, j, 2 * k + 1)) * PASSO);
        if (x <= 0.01 || y <= 0.01 || x >= 0.99 || y >= 0.99) continue;
        const c = { x, y, ok: undefined, puro };
        for (const r of regs) por(r, c);
      }
    }
    /* as ilhas são pequenas para a grade: candidatos em volta de cada centro */
    ILHAS().forEach(([x0, y0, r], n) => {
      const q = Math.ceil(Math.PI * (r * 1.25) ** 2 * 16000);
      for (let k = 0; k < q; k++) { const a = hcel(n, 7, k) * Math.PI * 2, d = Math.sqrt(hcel(n, 9, k)) * r * 1.25; por('mares_cinzentas', { x: r4(x0 + Math.cos(a) * d), y: r4(y0 + Math.sin(a) * d), ok: undefined }); }
    });
    /* longe dos lugares feitos à mão (0,02): marcado uma vez por candidato */
    const gf = new Map();
    for (const l of fixos) { const kx = Math.floor(l.x / 0.02), ky = Math.floor(l.y / 0.02); const kk = kx * 4096 + ky; if (!gf.has(kk)) gf.set(kk, []); gf.get(kk).push(l); }
    for (const lista of Object.values(cand)) for (const c of lista) {
      if (c.fx !== undefined) continue;
      c.fx = false;
      const kx = Math.floor(c.x / 0.02), ky = Math.floor(c.y / 0.02);
      for (let dx = -1; dx <= 1 && !c.fx; dx++) for (let dy = -1; dy <= 1 && !c.fx; dy++) for (const l of gf.get((kx + dx) * 4096 + ky + dy) || []) if (dist(l, c) < 0.02) { c.fx = true; break; }
    }
    POOL = { mapa: MAPA, ilhas: ILHAS().length, nFixos: fixos.length, cand, fixos };
    return POOL;
  }
  const confere = c => { if (c.ok === undefined) c.ok = classifica(c.x, c.y) || false; return c.ok; };

  /* ---------- Geração (a mesma semente sempre dá os mesmos pontos, com os mesmos ids) ---------- */
  const COMARCAS_DE = reg => (typeof COMARCAS !== 'undefined' && COMARCAS ? Object.entries(COMARCAS).filter(([, c]) => c && c.reg === reg && Array.isArray(c.centro)) : []);
  function construir(sem) {
    for (const id of IDS) if (LOCAIS[id] && LOCAIS[id].ermo) delete LOCAIS[id];
    IDS = [];
    const P0 = candidatos(), pool = P0.cand, fixos = P0.fixos;
    const usados = new Set(fixos.map(l => l.n));
    /* grade de vizinhança para a distância mínima */
    const CEL = 0.012, grade = new Map();
    const chave = (x, y) => Math.floor(x / CEL) * 4096 + Math.floor(y / CEL);
    const poe = (g, c) => { const kk = chave(c.x, c.y); const a = g.get(kk); if (a) a.push(c); else g.set(kk, [c]); };
    const perto = (c, d, g2) => { const gx = Math.floor(c.x / CEL), gy = Math.floor(c.y / CEL); for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const kk = (gx + dx) * 4096 + gy + dy; for (const g of [grade, g2]) { const a = g.get(kk); if (a) for (const q of a) if (Math.abs(q.x - c.x) < d && Math.abs(q.y - c.y) < d && dist(q, c) < d) return true; } } return false; };
    const pontos = [];
    comLimiar(() => sorteio(sem, () => {
      for (const reg of REGS) {
        if (!REGIOES[reg]) continue;
        const lista = emb(pool[reg] || []);
        const alvo = reg === 'limiar' ? 3 : ri(100, 130);
        const minimo = reg === 'limiar' ? 3 : 100;
        let escolhidos = [];
        for (const d of reg === 'limiar' ? [0.03] : [0.012, 0.0105, 0.009, 0.008]) {
          escolhidos = []; const g2 = new Map();
          for (const c of lista) {
            if (escolhidos.length >= alvo) break;
            if (c.fx) continue;
            if (perto(c, d, g2)) continue;
            const k = confere(c);
            if (!k || k.reg !== reg) continue;
            escolhidos.push(c); poe(g2, c);
          }
          if (escolhidos.length >= minimo) break;
        }
        for (const c of escolhidos) { poe(grade, c); pontos.push({ reg, c }); }
      }
    }));
    const tiposReg = {};
    const contagem = {};
    pontos.forEach(({ reg, c }, i) => {
      const id = '_e_' + (i + 1);
      if (!tiposReg[reg]) tiposReg[reg] = sorteio(hashTxt(sem + ':' + reg), () => (reg === 'limiar' ? ['aldeia', 'poco', 'forca'] : ordemTipos(MIX[reg])));
      const n = contagem[reg] = (contagem[reg] || 0) + 1;
      const tipo = tiposReg[reg][(n - 1) % tiposReg[reg].length];
      const def = sorteio(hashTxt(sem + ':' + id), () => criarPonto(id, reg, tipo, c, usados));
      def.din = 1; def.ermo = 1;
      LOCAIS[id] = def;
      IDS.push(id);
    });
    return IDS;
  }

  function comarcaDe(reg, c) {
    let melhor = null, d = Infinity;
    for (const [id, m] of COMARCAS_DE(reg)) { const dd = Math.hypot(m.centro[0] - c.x, m.centro[1] - c.y); if (dd < d) { d = dd; melhor = id; } }
    return melhor;
  }
  /* topônimo da comarca: um nome pronto que ainda não foi usado, ou prefixo + sufixo */
  function topoComarca(k, usados) {
    const t = k && k.topo ? k.topo() : null;
    if (!t) return null;
    const nomes = (Array.isArray(t.nomes) ? t.nomes : []).map(x => limpa(nomeDe(x))).filter(x => x && !usados.has(x));
    if (nomes.length && ch(0.7)) return pk(nomes);
    /* o sufixo guarda a forma crua: " da Várzea" (com espaço na frente) é palavra separada; "mira" cola no prefixo.
       O espaço era limpo antes da conferência e saía "Véuda várzea". */
    const pre = (Array.isArray(t.prefixos) ? t.prefixos : []).map(x => String(x == null ? '' : x).replace(/[{}]/g, '')).filter(x => x.trim());
    const suf = (Array.isArray(t.sufixos) ? t.sufixos : []).map(x => String(x == null ? '' : x).replace(/[{}]/g, '')).filter(x => x.trim());
    const junta = (a, b) => {
      const solto = /[- ]$/.test(a) || /^[- ]/.test(b) || / /.test(b.trim());
      return solto ? (/[- ]$/.test(a) || /^[- ]/.test(b) ? a + b : a + ' ' + b).replace(/\s+/g, ' ').trim() : limpa(a) + limpa(b).toLowerCase();
    };
    for (let i = 0; pre.length && suf.length && i < 12; i++) {
      const a = pk(pre); let b = pk(suf);
      /* "Vala da Vala": troca pelo sufixo seguinte da lista, sem sortear de novo (o save regera tudo pela semente) */
      if (repete(junta(a, b))) { const j = suf.indexOf(b); for (let d = 1; d < suf.length; d++) { const c = suf[(j + d) % suf.length]; if (!repete(junta(a, c))) { b = c; break; } } }
      const n = junta(a, b);
      if (!usados.has(n)) return n;
    }
    return nomes.length ? pk(nomes) : null;
  }

  function criarPonto(id, reg, tipo, c, usados) {
    const comarca = comarcaDe(reg, c);
    const cu = cultura(reg, comarca);
    const def = { n: '', reg, x: c.x, y: c.y, tipo, desc: '', serv: [], sem: ri(1, 2147483646) };
    if (comarca) def.comarca = comarca;
    if (reg === 'limiar') {
      const lim = { aldeia: ['Aldeia que Ninguém Lembra', 'Casas onde gente sentada à mesa espera um jantar que ninguém vai servir. Todos sorriem quando alguém chega, como se fosse parente.'], poco: ['Poço do Eco', 'Um poço sem fundo onde as vozes descem e voltam com o sotaque de quem já morreu.'], forca: ['Forca Sem Corda', 'Uma forca onde ninguém está pendurado, e mesmo assim a madeira range com o peso de alguém.'] }[tipo];
      Object.assign(def, { n: lim[0], desc: lim[1], mod: 'limiar', oculta: 'limiar_aberto' });
      def.desc0 = def.desc;
      usados.add(def.n);
      return def;
    }
    if (c.ok && c.ok.ilha) def.ilha = 1;
    /* o marco feito à mão mais perto, para a descrição */
    const marco = cu.marcos().map(mk => ({ mk, d: Math.hypot(mk.x - c.x, mk.y - c.y) })).filter(o => o.d < 0.06).sort((a, b) => a.d - b.d)[0];
    const fimDesc = [];
    if (marco && ch(0.5)) fimDesc.push(`Dali se avista ${limpa(marco.mk.n)}.`);
    if (cu.comarca && ch(0.25)) fimDesc.push(`É terra de ${cu.comarca}${cu.senhor ? `, que obedece ${cu.senhor.ao}` : ''}.`);
    if (tipo === 'aldeia') {
      let n = topoComarca(cu, usados);
      if (!n || usados.has(n)) n = nomeAldeia(reg, usados); else usados.add(n);
      def.n = n;
      def.desc = [pk(DESC_ALDEIA), ALD_REG[reg] || '', ch(0.6) ? pk(DETALHE.aldeia) : '', ...fimDesc].filter(Boolean).join(' ');
      def.serv = ['taverna', 'quadro'];
      if (ch(0.45)) { def.serv.push('loja'); def.loja = 'vila'; }
      def.estalagem = pk(['A Porta Torta', 'O Banco de Pedra', 'A Panela de Ferro', 'O Último Copo', 'A Lareira Baixa', 'O Teto Furado', 'A Mesa Comprida', 'O Cão Deitado', 'A Vela Curta', 'O Prego no Batente', 'A Cruz Torta', 'O Balde de Pregos', 'A Lanterna Acesa', 'O Corvo Calado', 'A Tábua Solta']);
      def.serv0 = def.serv.slice();
      def.mod = 'aldeia';
    } else {
      def.mod = pk(modelosDe(tipo, reg));
      const extra = tipo === 'campo_batalha' ? Q_CAMPO : tipo === 'acampamento' ? Q_ACAMP[def.mod] : null;
      const topo = ch(0.35) ? topoComarca(cu, new Set()) : null;
      let n;
      if (topo) {
        /* "Ponte de Ponte dos Casados": a base seguinte da lista, sem sortear de novo (o save regera tudo pela semente) */
        const bs = (BASE_REG[reg] && BASE_REG[reg][tipo]) || BASE[tipo]; let b = pk(bs);
        if (repete(`${b} de ${topo}`)) { const j = bs.indexOf(b); for (let d = 1; d < bs.length; d++) { const c = bs[(j + d) % bs.length]; if (!repete(`${c} de ${topo}`)) { b = c; break; } } }
        n = `${b} de ${topo}`;
      } else n = nomeLugar(tipo, reg, usados, extra);
      if (usados.has(n)) n = nomeLugar(tipo, reg, usados, extra); else usados.add(n);
      def.n = n;
      const partes = [(MODELOS[tipo] && MODELOS[tipo][def.mod]) || ''];
      if (tipo === 'santuario') partes.push(`É um lugar de reza da gente daqui: ${cu.fe()}.`);
      if (tipo === 'cemiterio' && ch(0.5)) partes.push(cu.mortos());
      if (ch(0.55)) partes.push(pk(DETALHE[tipo] || DETALHE.aldeia));
      partes.push(toque(reg), ...fimDesc);
      def.desc = partes.filter(Boolean).join(' ');
      if (['caverna', 'ruina', 'torre', 'masmorra'].includes(tipo) || (tipo === 'cemiterio' && ch(0.3))) def.mas = masDe(reg, tipo, def.mod);
    }
    def.desc0 = def.desc;
    return def;
  }

  let FEITO = null;
  /* cria os pontos de uma crônica nova */
  function gerar(semente) {
    ganchos();
    if (G.ermos && G.ermos === FEITO && IDS.length && LOCAIS[IDS[0]] && LOCAIS[IDS[0]].ermo) return IDS;
    const sem = (typeof semente === 'number' && isFinite(semente) ? Math.floor(Math.abs(semente)) >>> 0 : hashTxt(semente == null ? G.id : semente)) || 1;
    G.ermos = { v: 2, semente: sem, est: {}, giro: 0 };
    construir(sem);
    FEITO = G.ermos;
    return IDS;
  }
  /* regera os mesmos pontos de um save (Salvar.abrir chama depois de limpar os dinâmicos) e reaplica o estado */
  function restaurar(semente) {
    ganchos();
    if (!G.ermos || typeof G.ermos !== 'object') G.ermos = { v: 2, semente: null, est: {}, giro: 0 };
    if (!G.ermos.est) G.ermos.est = {};
    if (!G.ermos.giro) G.ermos.giro = 0;
    const s = semente != null ? semente : G.ermos.semente != null ? G.ermos.semente : G.id;
    const sem = (typeof s === 'number' && isFinite(s) ? Math.floor(Math.abs(s)) >>> 0 : hashTxt(s)) || 1;
    G.ermos.semente = sem;
    construir(sem);
    FEITO = G.ermos;
    sincronizar();
    return IDS;
  }

  /* ---------- Estado dos pontos ---------- */
  /* G.ermos.est[id] = { e: estado, v: visitas, u: dia da última visita, c: ciclo de problemas }; só para pontos tocados */
  const estPonto = (id, criar) => { const E = G.ermos && G.ermos.est; if (!E) return {}; if (!E[id] && criar) E[id] = {}; return E[id] || {}; };
  const estadoDe = id => String(estPonto(id).e || '');
  const est = (k, v) => [{ _int: 'ermos', id: k.id, e: v }];
  const ciclo = k => ({ _int: 'ermos', id: k.id, c: 1 });
  const NOTA = {
    aldeia: { fechada: 'Para vocês, os portões ficam fechados.', grata: 'Aqui, o grupo é lembrado com gratidão.', temida: 'Aqui, o grupo é lembrado com medo.' },
    santuario: { profanado: 'A pedra foi profanada, e o lugar sabe por quem.', abencoado: 'As velas que vocês acenderam ainda queimam.' },
    acampamento: { sumiu: 'Só restam cinzas frias e marcas de quem partiu.', hostil: 'Há olhos vigiando a trilha, e não são amigos.', aliado: 'Gente que deve um favor ao grupo.' },
    cemiterio: { calmo: 'As covas estão quietas, por enquanto.', saqueado: 'As covas abertas ainda esperam quem as fechou mal.' },
    campo_batalha: { saqueado: 'Os mortos foram revirados, e alguns lembram.', limpo: 'As cinzas da pira ainda marcam o chão.' },
    forca: { solto: 'A forca está vazia, e a corda foi cortada.', enterrado: 'Há uma cova rasa ao pé da forca.', calado: 'A corda balança sozinha.' },
    poco: { limpo: 'A água voltou a ser água.', seco: 'O poço foi entupido de pedras.' },
    moinho: { livre: 'As velas voltaram a girar com o vento.', queimado: 'Do moinho restam vigas pretas.', denunciado: 'O moleiro não está mais lá.' },
    ponte: { livre: 'A passagem está livre.' },
    caverna: { visto: '' }, ruina: { visto: '' }, torre: { visto: '' }, masmorra: { visto: '' }
  };
  /* reaplica o estado do ponto na definição (serviços da aldeia e a nota na descrição) */
  function sincronizar(id) {
    const ids = id ? [id] : Object.keys((G.ermos && G.ermos.est) || {});
    for (const i of ids) {
      for (const p of [LOCAIS[i]].filter(d => d && d.ermo)) {
        const e = estadoDe(i);
        const nota = NOTA[p.tipo] && NOTA[p.tipo][e];
        p.desc = (p.desc0 || p.desc) + (nota ? ' ' + nota : '');
        if (p.tipo === 'aldeia' && Array.isArray(p.serv0)) {
          if (e === 'fechada') p.serv = [];
          else if (e === 'grata') { p.serv = p.serv0.includes('loja') ? p.serv0.slice() : p.serv0.concat('loja'); p.loja = p.loja || 'vila'; }
          else p.serv = p.serv0.slice();
        }
      }
    }
    return [];
  }
  /* cenas deste módulo que ficaram para trás (a derrota sem 'derrota' zera G.cena sem apagar G.cenasDin) */
  function limparCenas() {
    const D = G && G.cenasDin;
    if (!D) return;
    const atual = G.cena && G.cena.id;
    for (const id of Object.keys(D)) if (id.startsWith('_er_') && id !== atual) { delete D[id]; if (typeof C !== 'undefined' && C.cenas) delete C.cenas[id]; }
  }
  /* efeitos internos (o motor chama INTERNOS[f._int]) */
  function ganchos() {
    if (typeof G !== 'undefined' && G) limparCenas();
    if (typeof INTERNOS === 'undefined' || !INTERNOS || INTERNOS.ermos) return;
    INTERNOS.ermos = f => {
      if (!f.id || !LOCAIS[f.id]) return [];
      const s = estPonto(f.id, true);
      if (f.e !== undefined) s.e = f.e;
      if (f.c) s.c = (s.c || 0) + f.c;
      return sincronizar(f.id);
    };
    /* olhar do alto: revela os pontos em volta de um ponto (id) ou de uma posição (x, y) */
    INTERNOS.ermos_ver = f => {
      const p = f.id ? LOCAIS[f.id] : null;
      const x = p ? p.x : f.x, y = p ? p.y : f.y;
      const novos = revelarPerto(x, y, f.r || 0.1);
      return novos.length ? [{ k: 'missao', t: `No mapa: ${listaNomes(novos)}` }] : [{ k: 'n', t: 'Nada de novo à vista.' }];
    };
    INTERNOS.ermos_descer = f => {
      if (typeof MAS !== 'undefined' && LOCAIS[f.id] && LOCAIS[f.id].mas) setTimeout(() => { if (G && !G.cena && !G.combate && !G.masmorra && G.local === f.id) MAS.entrar(); }, 0);
      return [];
    };
  }

  /* ---------- Peças das cenas ---------- */
  let remendos = 0; const ondeRemendo = [];
  const no = (txt, op, extra) => { if (Array.isArray(txt)) { txt = txt.filter(t => typeof t === 'string' && t.trim()); if (txt.length === 1) txt = txt[0]; } const n = { txt, op }; if (extra) for (const [k, v] of Object.entries(extra)) if (v !== undefined && v !== null && !(Array.isArray(v) && !v.length)) n[k] = v; return n; };
  const oIr = (t, ir, fx, x) => Object.assign({ t, ir }, fx && fx.length ? { fx } : {}, x || {});
  const oFim = (t, fx, x) => Object.assign({ t, fim: true }, fx && fx.length ? { fx } : {}, x || {});
  const oTeste = (t, te, ok, falha, x) => Object.assign({ t, teste: te, ok, falha }, x || {});
  const oLuta = (t, inim, ok, fuga, x) => Object.assign({ t, luta: Object.assign({ inim, ok, orcado: true }, fuga ? { fuga } : {}) }, x || {});
  const oPaga = (t, po, ir, fx, x) => Object.assign({ t: `${t} (${fmtPo(po)})`, se: { ouro: po }, mostrar: `Falta dinheiro: ${fmtPo(po)}.`, fx: [{ ouro: -po }].concat(fx || []), ir }, x || {});
  const nomeItem = id => (SRD.itens[id] ? SRD.itens[id].n.toLowerCase() : id === 'racao' ? 'ração de viagem' : id);
  const oItem = (t, item, ir, fx) => ({ t, se: { item }, mostrar: `Ninguém do grupo tem ${nomeItem(item)}.`, fx: [{ tira: item }].concat(fx || []), ir });
  const oLoja = (t, loja) => ({ t, loja });
  const tp = (per, cd, quem) => Object.assign({ per, cd }, quem ? { quem } : {});
  const ts = (sv, cd, quem) => Object.assign({ sv, cd }, quem ? { quem } : {});
  /* ração de viagem (enquanto o item não existir, comer vira cura pequena) */
  const rac = q => (SRD.itens.racao ? { item: 'racao', q: q || 1 } : { cura: '1d4', em: 'todos' });

  /* garante a regra do usuário: todo nó com pelo menos 2 opções sem condição */
  const SAIDAS = ['Seguir caminho', 'Ir embora sem olhar para trás', 'Partir antes que escureça', 'Apertar o passo e não comentar nada', 'Deixar o lugar para os corvos', 'Guardar o lugar na memória e seguir', 'Ajeitar as mochilas e partir em silêncio', 'Partir com a mão no punho da arma'];
  function fechar(def) {
    for (const n of Object.values(def.nos)) {
      if (!Array.isArray(n.op)) n.op = [];
      let livres = n.op.filter(o => !o.se).length;
      const usados = new Set(n.op.map(o => o.t));
      for (const t of SAIDAS) { if (livres >= 2) break; if (usados.has(t)) continue; n.op.push(oFim(t)); livres++; remendos++; if (ondeRemendo.length < 80) ondeRemendo.push(def.t + ' :: ' + (Array.isArray(n.txt) ? n.txt[0] : n.txt).slice(0, 60)); }
    }
    return def;
  }
  const cena = (t, nos) => fechar({ t, nos });
  function saidas(k, n, extra) {
    const ops = pkN(SAIDAS, n || 2).map(t => oFim(t));
    if (k && ch(0.35)) ops.push(oFim(`Despedir-se do jeito daqui: "${k.c.desp()}"`));
    else if (ch(0.3)) ops.push(oFim('Rezar baixo pelos mortos deste lugar'));
    return (extra || []).concat(ops);
  }
  const adeus = (k, txt, extra, x) => no(txt, saidas(k, 2, extra), x);

  /* ---------- Contexto de um ponto ---------- */
  function contexto(id) {
    const p = LOCAIS[id];
    const reg = p.reg;
    const s = estPonto(id);
    return { id, p, reg, R: REGIOES[reg], nv: nvReg(reg), cd: CDS(reg), t: tier(reg), est: String(s.e || ''), vis: s.v || 0, dias: s.u != null ? G.dia - s.u : 999, ciclo: s.c || 0, c: cultura(reg, p.comarca), imp: impDe(reg), n: H.grupo().length || 1 };
  }
  const IDADES = ['jovem', 'adulto', 'adulto', 'velho'];
  /* o papel concorda com o gênero sorteado (regedor/regedora, guardião/guardiã...) */
  const PAPEL_F = { regedor: 'regedora', ferreiro: 'ferreira', coveiro: 'coveira', taberneiro: 'taberneira', guardião: 'guardiã', pastor: 'pastora', catador: 'catadora', romeiro: 'romeira', refugiado: 'refugiada', peregrino: 'peregrina', prisioneiro: 'prisioneira', condenado: 'condenada', 'ladrão': 'ladra', 'viúvo': 'viúva', curandeiro: 'curandeira', desertor: 'desertora', enforcado: 'enforcada', moleiro: 'moleira', dono: 'dona', vendeiro: 'vendeira', contador: 'contadora', 'caçador': 'caçadora', 'ancião': 'anciã', parteiro: 'parteira', procurado: 'procurada', morto: 'morta', acusador: 'acusadora', pastora: 'pastora' };
  const PAPEL_M = Object.fromEntries(Object.entries(PAPEL_F).map(([a, b]) => [b, a]));
  const papelDe = (papel, g) => { const [p0, ...resto] = String(papel).split(' '); const t = g === 'f' ? (PAPEL_F[p0] || p0) : (PAPEL_M[p0] || p0); return [t, ...resto].join(' '); };
  function pessoa(k, papel, g, idade) { g = g || (ch(0.5) ? 'f' : 'm'); return { nome: k.c.nome(g), papel: papelDe(papel, g), g, idade: idade || pk(IDADES), sem: ri(1, 999999999) }; }
  /* a mesma pessoa a cada visita (sorteada só pela semente do ponto) */
  const fixa = (k, n, papel, g, idade) => sorteio((k.p.sem + n * 7919) >>> 0, () => pessoa(k, papel, g, idade));
  const ret = (k, ...ps) => (typeof RETRATOS === 'undefined' ? undefined : ps.filter(Boolean).map(p => ({ pessoa: { nome: p.nome, papel: p.papel, reg: k.reg, genero: p.g, idade: p.idade, semente: p.sem } })));
  const retM = inim => (typeof RETRATOS === 'undefined' || !inim || !inim.length ? undefined : [{ monstro: inim[0][0] }]);

  /* ---------- Recompensas e inimigos ---------- */
  const premio = (k, m) => Math.max(1, Math.round((ri(2, 5) + k.t * ri(1, 3)) * (m == null ? 1 : m)));
  const xpDe = (k, m) => Math.max(10, Math.round(k.nv * 25 * (m == null ? 1 : m) / 5) * 5);
  function achados(k, m) {
    const fx = [{ ouro: premio(k, m == null ? 0.6 : m) }];
    if (ch(0.35)) fx.push(rac(ri(1, 3)));
    if (ch(0.22)) fx.push({ item: k.t >= 4 && ch(0.4) ? 'pocao_maior' : 'pocao' });
    if (ch(0.12)) fx.push({ item: pk(['antidoto', 'agua_benta', 'fogo_alquimico']) });
    if (ch(0.1)) fx.push({ item: pk(['adaga', 'machadinha', 'lanca', 'azagaia', 'dardo', 'maca', 'espada_curta', 'escudo', 'couro']) });
    return fx.filter(f => !f.item || SRD.itens[f.item]);
  }
  const FILTROS = { mortos: t => t === 'morto-vivo', feras: t => ['fera', 'monstruosidade', 'planta', 'gigante'].includes(t), humanos: t => t === 'humanoide' };
  const nivelG = () => { try { return GER.nivelGrupo(); } catch (e) { return 1; } };
  const condOk = se => { try { return cond(se); } catch (e) { return false; } };
  function orcar(lista, k, faixa) {
    lista = lista.filter(([id]) => BEST[id]).map(x => x.slice());
    if (!lista.length) lista = [['bandido', 3]];
    try { const r = GER.orcar(lista, Math.max(nivelG(), REGIOES[k.reg].nv[0]), faixa == null ? 2 : faixa); return r && r.length ? r : lista; } catch (e) { return lista; }
  }
  function inimigos(k, filtro, base, faixa) {
    let lista = base && base.length ? base : null;
    if (!lista) {
      const nvG = nivelG();
      const enc = ((REGIOES[k.reg] && REGIOES[k.reg].enc) || []).filter(e => e.g.every(([id]) => BEST[id]) && (!e.nv || (nvG >= e.nv[0] && nvG <= e.nv[1])) && condOk(e.se) && (!filtro || e.g.every(([id]) => FILTROS[filtro](BEST[id].tipo))));
      lista = enc.length ? peso(enc).g : (RES_INIM[filtro] || RES_INIM.humanos);
    }
    return orcar(lista, k, faixa);
  }
  const descrever = inim => { try { return GER.descreverEncontro(inim); } catch (e) { return 'inimigos'; } };
  const milicia = k => orcar([['bandido', 5]], k, 1);
  /* um ponto ainda não descoberto perto deste (para pistas) */
  function pista(k, raio) {
    const base = k.p || k;
    let melhor = null, d = raio || 0.22;
    for (const id of idsErmo()) {
      if (id === k.id || G.descobertos[id] || !visivel(id)) continue;
      const q = LOCAIS[id];
      const dd = dist(q, base) + (q.reg === k.reg ? 0 : 0.05);
      if (dd < d) { d = dd; melhor = id; }
    }
    return melhor;
  }
  const nomeL = id => (LOCAIS[id] ? LOCAIS[id].n : 'um lugar');
  /* nó de gratidão: a aldeia agradece e o grupo escolhe como receber */
  function noGrato(k, txt, m, extra, semPaga) {
    const fx = est(k, 'grata').concat([{ xp: xpDe(k, m == null ? 1 : m) }, { rep: 'povo', v: 1 }, ciclo(k)], extra || []);
    const po = premio(k, m == null ? 1 : m);
    const ops = semPaga ? [oFim('Comer com eles e partir de manhã', [rac(1)]), oFim('Partir antes que agradeçam demais'), oFim('Pedir que lembrem de vocês quando a coisa apertar')]
      : [oFim(`Aceitar o pagamento (${fmtPo(po)})`, [{ ouro: po }]), oFim('Recusar o dinheiro: a aldeia precisa mais dele', [{ rep: 'povo', v: 1 }]), oFim('Pedir comida para a estrada em vez de moedas', [rac(2)])];
    return no(txt, ops, { fx });
  }
  /* falhar não apaga a gratidão antiga */
  const estFalha = k => (k.est === 'grata' ? [] : est(k, 'aberta'));
  function noFalhou(k, txt) {
    return no(txt, [oFim('Prometer voltar quando puderem'), oFim('Ir embora de cabeça baixa'), oFim('Dizer que a culpa não foi de vocês', [{ rep: 'povo', v: -1 }])], { fx: estFalha(k) });
  }

  /* ================= Aldeia ================= */
  /* Problemas: (k, P, nos) => frase de gancho. Criam os nós p_* (entrada 'p_ini'). P é quem fala pela aldeia. */
  const PROBLEMAS = [
    /* os mortos do campo-santo */
    (k, P, nos) => {
      const inim = inimigos(k, 'mortos');
      nos.p_ini = no([`O campo-santo de ${k.p.n} é pequeno e cheio demais. Há covas abertas de dentro para fora, e marcas de unha na terra em volta das casas.`, `${k.c.mortos()} ${P.nome} conta isso como quem recita. "Mas não adianta mais. Eles saem assim mesmo."`], [
        oLuta('Esperar a noite e acabar com eles', inim, 'p_v', 'p_f'),
        oTeste('Abençoar as covas, uma a uma', tp('religiao', k.cd[1]), 'p_reza', 'p_reza_f'),
        oTeste('Cavar e pregar os mortos de novo, com ferro novo', tp('atletismo', k.cd[0], 'grupo'), 'p_cava', 'p_cava_f'),
        oFim('Dizer que não é problema de vocês', [{ rep: 'povo', v: -1 }])
      ], { retratos: retM(inim) });
      nos.p_v = noGrato(k, ['Quando o sol nasce, o campo-santo está quieto. Os que levantaram estão no chão, desta vez em pedaços, e a aldeia vem juntar os restos com pás e panos no rosto.', `${P.nome} conta as moedas da aldeia numa mesa e empurra o monte para vocês.`]);
      nos.p_f = noFalhou(k, 'Vocês recuam até a cerca enquanto os mortos batem nas portas. A aldeia passa a noite rezando, e ninguém olha para vocês de manhã.');
      nos.p_reza = noGrato(k, `As palavras saem roucas, mas saem. Cova por cova, a terra para de tremer. ${P.nome} chora sem fazer barulho.`, 0.8, [{ rep: 'igreja', v: 1 }]);
      nos.p_reza_f = no('A reza não pega. A terra de uma cova estufa, e uma mão cinzenta sai dela, depois outra.', [oLuta('Lutar ali mesmo, entre as cruzes', inim, 'p_v', 'p_f'), oFim('Fugir antes que saiam todos', estFalha(k))]);
      nos.p_cava = noGrato(k, 'Pá, martelo e prego. Vocês abrem as covas que ainda resistem e pregam os tornozelos dos mortos com ferro da forja. É trabalho sujo e pesado, e no fim ninguém mais fala alto.', 0.8, [{ dias: 0.5 }]);
      nos.p_cava_f = no('O trabalho vira a noite. Antes da última cova, o primeiro morto se senta.', [oLuta('Lutar com as pás na mão', inim, 'p_v', 'p_f'), oFim('Largar as pás e fugir', estFalha(k))]);
      return `${P.nome} aponta para o campo-santo atrás das casas. "Toda noite eles levantam. Os pregos acabaram, e o padre foi embora."`;
    },
    /* o coletor do império */
    (k, P, nos) => {
      const imp = k.c.senhor && !k.imp.f ? Object.assign({}, k.imp, { cobr: `o cobrador ${k.c.senhor.de}` }) : k.imp, guarda = inimigos(k, null, imp.guarda), valor = premio(k, 2);
      const repImp = v => (imp.f ? [{ rep: imp.f, v }] : []);
      nos.p_ini = no([`A aldeia inteira está na praça, contando o que não tem. ${cap(imp.cobr)} já mandou avisar: quem não pagar ${imp.leva} paga de outro jeito.`, imp.f === 'vida' ? 'Alguém aponta para um velho de vinte anos que tosse num banco. "Ele já pagou duas vezes."' : 'Uma mulher esconde um saco de grão debaixo da saia e olha para vocês como quem pede silêncio.'], [
        oPaga('Pagar a dívida da aldeia do próprio bolso', valor, 'p_pago'),
        oTeste('Esperar o coletor e convencê-lo a passar longe', tp('intimidacao', k.cd[2]), 'p_medo', 'p_medo_f'),
        oTeste('Esconder o que a aldeia tem antes que ele chegue', tp('furtividade', k.cd[1], 'grupo'), 'p_esconde', 'p_esconde_f'),
        oIr('Mostrar ao coletor onde está o grão escondido', 'p_delata', [{ trevas: 1, em: 'lider' }]),
        oFim('Não se meter com o Império')
      ]);
      nos.p_pago = no(['O coletor conta as moedas de vocês duas vezes, desconfiado, e vai embora sem levar ninguém. A aldeia demora a entender o que aconteceu.', `${P.nome} segura a mão de quem pagou e não diz nada. Não precisa.`], [oFim('Partir antes que o coletor mude de ideia'), oFim('Pedir só um prato de comida', [rac(1)]), oFim('Dizer que da próxima vez não vai ter quem pague')], { fx: est(k, 'grata').concat([{ xp: xpDe(k) }, { rep: 'povo', v: 2 }, ciclo(k)]) });
      nos.p_medo = noGrato(k, `${cap(imp.cobr)} escuta, mede vocês de cima a baixo e decide que hoje não vale a pena. Vai embora prometendo voltar com mais gente.`, 1, repImp(-1));
      nos.p_medo_f = no('O coletor ri. "Vocês acham que são os primeiros?" A escolta avança.', [oLuta('Lutar contra a escolta', guarda, 'p_luta_v', 'p_f'), oFim('Recuar e deixar a aldeia pagar', estFalha(k).concat([{ rep: 'povo', v: -1 }]))], { retratos: retM(guarda) });
      nos.p_luta_v = noGrato(k, ['A escolta fica estendida na lama da praça. A aldeia olha para os corpos e depois para vocês, sem saber se agradece ou se começa a cavar as próprias covas.', 'Alguém diz baixinho que vão mandar mais. Todo mundo sabe que vão.'], 1.2, repImp(-2));
      nos.p_f = noFalhou(k, 'Vocês fogem pela trilha dos fundos. Atrás, a aldeia paga o que não tem, do jeito que o coletor escolher.');
      nos.p_esconde = noGrato(k, 'Quando o coletor chega, os celeiros estão vazios e as casas cheiram a fome de verdade. Ele leva o pouco que achou e vai embora resmungando.', 0.8);
      nos.p_esconde_f = noFalhou(k, 'O coletor acha o grão debaixo das tábuas em menos de uma hora. Alguém vai pagar por isso, e não são vocês.');
      nos.p_delata = no(['O coletor agradece com um aceno seco e manda arrancar as tábuas. Leva o grão, leva a mulher que o escondeu, e deixa uma moeda para vocês sobre o banco.', 'A aldeia não diz nada. Nunca mais vai dizer nada para vocês.'], [oFim('Pegar a moeda', [{ ouro: premio(k, 0.5) }]), oFim('Deixar a moeda no banco'), oFim('Ir embora antes que alguém jogue uma pedra')], { fx: est(k, 'fechada').concat(repImp(1), [{ rep: 'povo', v: -2 }]) });
      return `"${cap(imp.cobr)} chega amanhã para levar ${imp.leva}", diz ${P.nome}. "Já não temos nada. Vai levar alguém no lugar."`;
    },
    /* as feras da noite */
    (k, P, nos) => {
      const inim = inimigos(k, 'feras'), leve = inimigos(k, 'feras', null, 1);
      nos.p_ini = no(['Há rastros fundos na lama em volta do curral, e um rastro de sangue que vai para o mato.', `Os homens de ${k.p.n} têm forcados e medo, nessa ordem.`], [
        oTeste('Seguir o rastro até o covil', tp('sobrevivencia', k.cd[1]), 'p_covil', 'p_emb'),
        oTeste('Montar uma armadilha com uma cabra de isca', tp('natureza', k.cd[1]), 'p_arm', 'p_emb'),
        oLuta('Vigiar o curral a noite toda', inim, 'p_v', 'p_f'),
        oFim('Desejar sorte e partir')
      ], { retratos: retM(inim) });
      nos.p_covil = no(`O rastro termina numa toca entre pedras, com ossos de cabra e de outras coisas. Lá dentro, ${descrever(leve)} dormem de barriga cheia.`, [oLuta('Atacar de surpresa', leve, 'p_v', 'p_f'), oIr('Defumar a toca e deixar que fujam para longe', 'p_fumo', [{ dias: 0.5 }])]);
      nos.p_fumo = noGrato(k, 'Fumaça de folha verde, pedras na entrada. Os bichos fogem para o outro lado do vale. Vão voltar um dia, mas não tão cedo.', 0.7);
      nos.p_arm = no('A armadilha funciona: um dos bichos fica preso pela pata, uivando, e os outros aparecem para buscá-lo.', [oLuta('Acabar com eles', leve, 'p_v', 'p_f'), oIr('Deixar o preso uivar a noite inteira, como aviso', 'p_fumo')]);
      nos.p_emb = no('O mato fica quieto de repente. Quando vocês percebem, eles já estão em volta.', [oLuta('Lutar', inim, 'p_v', 'p_f'), oFim('Correr de volta para a aldeia', estFalha(k))]);
      nos.p_v = noGrato(k, 'Os bichos ficam no chão, e a aldeia vem esfolar o que dá para aproveitar. Hoje tem carne na panela, e ninguém pergunta de quê.');
      nos.p_f = noFalhou(k, 'Vocês chegam à cerca com as feras nos calcanhares. De manhã falta mais uma cabra, e sobra um silêncio.');
      return `"Alguma coisa vem do mato à noite e leva as cabras. Ontem arrastou o ajudante do ferreiro até a porta e largou." ${P.nome} cospe no chão.`;
    },
    /* a febre e as tochas */
    (k, P, nos) => {
      const fam = k.c.nome('m').split(' ').slice(1).join(' ') || 'do fim da rua';
      nos.p_ini = no(['A casa fica na ponta da aldeia, com um pano vermelho na porta e lenha empilhada contra as paredes. Lá dentro, alguém tosse sem parar.', 'Os vizinhos esperam com tochas apagadas na mão. Ninguém quer ser o primeiro.'], [
        oTeste('Entrar e tratar os doentes', tp('medicina', k.cd[2]), 'p_cura', 'p_cura_f'),
        oItem('Dar um antídoto aos doentes', 'antidoto', 'p_cura2'),
        oTeste('Convencer a aldeia a isolar a casa em vez de queimar', tp('persuasao', k.cd[1]), 'p_isola', 'p_queima'),
        oIr('Acender a primeira tocha', 'p_queima', [{ trevas: 1, em: 'escolher' }]),
        oFim('Ir embora antes de pegar a febre')
      ]);
      nos.p_cura = noGrato(k, ['Água fervida, panos, ervas amargas e paciência. Ao fim de dois dias, a tosse diminui. Um deles não aguenta; os outros três se levantam.', 'A aldeia apaga as tochas, devagar, como quem tem vergonha.'], 1, [{ dias: 1 }]);
      nos.p_cura2 = noGrato(k, 'O antídoto não cura a febre, mas segura o veneno dela por tempo bastante para o corpo lutar. Na manhã seguinte, os doentes bebem água sozinhos.', 0.8);
      nos.p_cura_f = no('Vocês fazem o que sabem, e não é o bastante. A tosse piora, e quem cuidou dos doentes começa a sentir a garganta arder.', [oTeste('Insistir por mais uma noite', tp('medicina', k.cd[1]), 'p_cura', 'p_queima', { falhaFx: [{ cond: 'envenenado', em: 'ator' }] }), oIr('Sair e deixar a aldeia decidir', 'p_queima')]);
      nos.p_isola = noGrato(k, 'A aldeia aceita, de má vontade. Vocês ajudam a pregar as janelas e a deixar comida na soleira. Quarenta dias. Se a febre não sair, a casa fica de pé.', 0.6);
      nos.p_queima = no(['A aldeia acende as tochas. O fogo pega rápido na lenha seca, e os gritos lá dentro duram menos do que deveriam e mais do que dá para esquecer.', `${P.nome} fica olhando as cinzas até o fim. Depois pede que vocês vão embora.`], [oFim('Ir embora sem dizer nada'), oFim('Ficar até o fogo apagar, em silêncio'), oFim('Cuspir nas cinzas e partir', [{ rep: 'povo', v: -1 }])], { fx: estFalha(k) });
      return `"Tem febre na casa dos ${fam}. A aldeia quer queimar a casa com eles dentro." ${P.nome} não olha nos olhos de ninguém.`;
    },
    /* o pastor que não voltou */
    (k, P, nos) => {
      const j = pessoa(k, 'pastor', null, 'jovem'), o = gO(j.g), ele = gEle(j.g);
      const bando = inimigos(k, 'humanos');
      nos.p_ini = no([`${j.nome} saiu pela trilha do norte com o cajado e um pedaço de pão. As cabras voltaram ao anoitecer, assustadas, com sangue que não era delas.`], [
        oTeste('Seguir as pegadas das cabras de volta', tp('sobrevivencia', k.cd[1]), ch(0.5) ? 'p_ravina' : 'p_bando', 'p_perdeu'),
        oTeste('Perguntar a quem viu por último', tp('intuicao', k.cd[0]), 'p_pista', 'p_perdeu'),
        oFim(`Dizer que o ermo já ficou com ${ele}`)
      ], { retratos: ret(k, j) });
      nos.p_pista = no(`Uma velha viu ${ele} conversando com estranhos na beira da trilha. "Gente com corda no cinto", diz. Caçadores de gente.`, [oTeste('Seguir a trilha dos estranhos', tp('sobrevivencia', k.cd[0]), 'p_bando', 'p_perdeu'), oFim('Desistir e voltar para a aldeia', estFalha(k))]);
      nos.p_ravina = no(`As pegadas terminam na beira de uma ravina. Lá embaixo, ${j.nome} está viv${o}, com a perna quebrada e a voz sumindo.`, [oTeste('Descer pela pedra e trazer de volta', tp('atletismo', k.cd[1]), 'p_salvo', 'p_caiu'), oIr('Descer uma corda e içar devagar, com cuidado', 'p_salvo', [{ dias: 0.5 }])]);
      nos.p_caiu = no('A pedra cede. A queda não mata, mas ensina.', [oIr('Subir de novo, mais devagar, com a carga nas costas', 'p_salvo'), oFim('Desistir e voltar sem ninguém', estFalha(k))], { fx: [{ dano: '2d6', t: 'cont', em: 'ator' }] });
      nos.p_bando = no(`O rastro leva a um acampamento pequeno: ${descrever(bando)} em volta de uma fogueira, e ${j.nome} amarrad${o} a uma árvore.`, [oLuta('Atacar', bando, 'p_salvo_l', 'p_f'), oTeste('Soltar as cordas em silêncio enquanto dormem', tp('furtividade', k.cd[1], 'grupo'), 'p_salvo', 'p_bando_f'), oFim('Voltar e dizer que não acharam nada', [{ trevas: 1, em: 'lider' }].concat(estFalha(k)))], { retratos: retM(bando) });
      nos.p_bando_f = no('Um galho estala. Os homens acordam com as facas na mão.', [oLuta('Lutar', bando, 'p_salvo_l', 'p_f'), oFim('Fugir sem o refém', estFalha(k))]);
      nos.p_perdeu = no([`Vocês procuram até o fim do dia. O que acham é um cajado partido e muito sangue na grama. ${j.nome} não vai voltar.`, 'A aldeia agradece assim mesmo. É o que se faz.'], [oFim('Devolver o cajado à família'), oFim('Enterrar o que acharam ali mesmo, com reza', [{ rep: 'igreja', v: 1 }]), oFim('Mentir que foi rápido')], { fx: estFalha(k).concat([{ xp: xpDe(k, 0.2) }]) });
      nos.p_salvo = noGrato(k, `${j.nome} volta nos ombros de vocês, mais mort${o} que viv${o}, mas viv${o}. A família abraça ${ele} e depois abraça vocês, sujos como estão.`);
      nos.p_salvo_l = noGrato(k, [`O acampamento fica em silêncio. ${j.nome} treme tanto que não consegue andar, e vai até a aldeia carregad${o}.`, 'Nas bolsas do bando há coisas roubadas de muita gente.'], 1, achados(k, 0.5));
      nos.p_f = noFalhou(k, 'Vocês recuam feridos, deixando para trás o que vieram buscar. A aldeia entende. Não perdoa, mas entende.');
      return `"${j.nome} foi pastorear as cabras ontem e não voltou", diz ${P.nome}. "As cabras voltaram sozinhas."`;
    },
    /* a velha acusada */
    (k, P, nos) => {
      const v = pessoa(k, 'curandeira', 'f', 'velho'), a = pessoa(k, 'acusador', 'm', 'adulto');
      const turba = milicia(k);
      nos.p_ini = no([`${v.nome} é uma curandeira de mãos manchadas de erva. Está amarrada, com o rosto cortado de pedrada, e não chora.`, `${a.nome} tem uma corda numa mão e uma tocha na outra, e a aldeia atrás dele.`], [
        oTeste('Exigir provas antes de qualquer coisa', tp('persuasao', k.cd[2]), 'p_prova', 'p_turba'),
        oTeste('Olhar bem para o acusador', tp('intuicao', k.cd[1]), 'p_mentira', 'p_turba'),
        oTeste('Pôr-se entre a velha e a multidão, de arma na mão', tp('intimidacao', k.cd[1]), 'p_solta', 'p_turba'),
        oIr('Deixar a aldeia fazer o que quiser', 'p_afoga')
      ], { retratos: ret(k, v, a) });
      nos.p_mentira = no(`${a.nome} não olha para os mortos nem para o poço: olha para a casa da velha. Quem conhece um pouco de gente percebe na hora. Ele deve a ela, ou quer o que ela tem.`, [oIr('Dizer isso em voz alta, para todos ouvirem', 'p_exposto'), oTeste('Chamá-lo de lado e fazê-lo desistir', tp('intimidacao', k.cd[0]), 'p_solta', 'p_turba'), oIr('Guardar para si e deixar acontecer', 'p_afoga')]);
      nos.p_exposto = noGrato(k, [`A aldeia murmura. Alguém lembra da dívida. Alguém lembra da cerca mudada de lugar. A corda passa das mãos da velha para as de ${a.nome}, e ninguém sabe muito bem como.`, `${v.nome} pede que soltem ele também. Ninguém escuta.`], 0.8);
      nos.p_prova = noGrato(k, ['Vocês pedem uma prova e ninguém tem. Pedem um morto que ela tenha tocado e ninguém lembra. A multidão vai se desfazendo em resmungos.', `${v.nome} agradece com um aceno e um frasco de unguento escuro.`], 0.5, [{ item: 'pocao' }]);
      nos.p_solta = noGrato(k, `${a.nome} recua um passo, depois outro. Sem ele, a multidão vira um bando de vizinhos com vergonha. ${v.nome} é desamarrada e volta para casa mancando, sem olhar para ninguém.`, 0.7);
      nos.p_turba = no('A multidão não para. Alguém empurra, alguém grita, e as pedras começam a voar.', [oLuta('Abrir caminho à força', turba, 'p_fuga_v', 'p_f', { fx: [{ trevas: 1, em: 'todos' }] }), oIr('Recuar e deixar acontecer', 'p_afoga')]);
      nos.p_fuga_v = no(['Os aldeões ficam caídos na lama, com dentes a menos e ódio a mais. Vocês saem com a velha nas costas.', `${v.nome} vai ficar numa aldeia longe daqui. Esta nunca mais abre a porta para vocês.`], [oFim('Levar a velha para longe'), oFim('Ouvir o que ela tem a dizer no caminho', [{ item: 'pocao' }]), oFim('Não olhar para trás')], { fx: est(k, 'fechada').concat([{ xp: xpDe(k, 0.5) }]) });
      nos.p_afoga = no([`A aldeia desce ${v.nome} no poço, amarrada a uma pedra. Quando a corda sobe, ela não respira. Dizem que agora os mortos vão ficar quietos.`, 'Os mortos não ficam.'], [oFim('Ir embora sem olhar para o poço'), oFim('Rezar pela velha, de longe'), oFim('Cobrar da aldeia por não terem atrapalhado', [{ trevas: 1, em: 'lider' }, { ouro: premio(k, 0.3) }])], { fx: estFalha(k) });
      nos.p_f = noFalhou(k, 'As pedras vencem. Vocês saem da aldeia sangrando, e a velha fica para trás.');
      return `Uma pequena multidão arrasta ${v.nome} para o poço. "Foi ela que fez os mortos levantarem!", grita ${a.nome}.`;
    },
    /* a água ruim */
    (k, P, nos) => {
      const culp = inimigos(k, null, [['bandido', 3]], 1);
      nos.p_ini = no('O balde sobe com uma água turva que cheira a ovo. Os animais não bebem. As pessoas bebem assim mesmo, porque não há outra.', [
        oTeste('Descer no poço e ver o que tem lá', tp('atletismo', k.cd[1]), 'p_fundo', 'p_fundo_f'),
        oTeste('Estudar a água e o terreno em volta', tp('natureza', k.cd[1]), 'p_fonte', 'p_nada'),
        oFim('Aconselhar a aldeia a ferver a água e partir')
      ]);
      nos.p_fundo = no('Lá embaixo, entalado entre as pedras, há um corpo inchado de semanas, com uma corda no pescoço. Alguém jogou um morto no poço da aldeia.', [oIr('Tirar o corpo e contar à aldeia', 'p_limpo'), oTeste('Descobrir quem era e quem fez isso', tp('investigacao', k.cd[1]), 'p_quem', 'p_limpo')]);
      nos.p_quem = no(`O morto era um forasteiro, e na bolsa dele ainda há moedas. Quem o jogou ali queria esconder o roubo, não envenenar a aldeia. A faca na bainha do vizinho de ${P.nome} ainda tem a corda enrolada no cabo.`, [oIr('Contar tudo à aldeia', 'p_justica'), oIr('Ficar calado e só tirar o corpo', 'p_limpo'), oFim('Ficar com as moedas do morto e não dizer nada', [{ ouro: premio(k, 0.6) }, { trevas: 1, em: 'ator' }].concat(estFalha(k)))]);
      nos.p_justica = noGrato(k, [`A aldeia julga o vizinho naquela mesma noite. ${frase(k.c.castigo().furto)}`, 'O poço é limpo com cal e reza. Em uma semana, a água volta a ser só água.']);
      nos.p_limpo = noGrato(k, 'O corpo vai para o campo-santo e o poço recebe cal e reza. Em uma semana, a água volta a ser só água.', 0.8);
      nos.p_fundo_f = no('A corda escorrega, e a descida vira queda.', [oIr('Tentar de novo, amarrado direito', 'p_fundo', [{ dias: 0.5 }]), oFim('Desistir do poço', estFalha(k))], { fx: [{ dano: '1d10', t: 'cont', em: 'ator' }] });
      nos.p_fonte = no('A água ruim não vem do poço: vem da nascente que o alimenta, morro acima. Lá, alguém despejou cal e carniça para matar a aldeia de sede.', [oIr('Limpar a nascente', 'p_limpo', [{ dias: 0.5 }]), oTeste('Seguir as pegadas de quem fez isso', tp('sobrevivencia', k.cd[1]), 'p_culpados', 'p_limpo')]);
      nos.p_culpados = no(['As pegadas levam a três homens magros de outra aldeia, acampados no morro. Eles não negam.', '"Eles roubaram nosso gado no inverno", diz um. "Nossos filhos morreram primeiro."'], [oLuta('Acabar com eles', culp, 'p_limpo2', 'p_f', { fx: [{ trevas: 1, em: 'todos' }] }), oTeste('Convencê-los a ir embora e esquecer', tp('persuasao', k.cd[1]), 'p_limpo', 'p_culp_f'), oIr('Levá-los à aldeia para serem julgados', 'p_justica')]);
      nos.p_culp_f = no('"Esquecer?", diz o mais velho, e puxa a faca.', [oLuta('Lutar', culp, 'p_limpo2', 'p_f'), oIr('Deixá-los ir e só limpar a nascente', 'p_limpo')]);
      nos.p_limpo2 = noGrato(k, 'Os três ficam no morro, e a nascente é limpa com as mãos de vocês. Na aldeia, ninguém pergunta o que aconteceu lá em cima.', 1);
      nos.p_nada = noFalhou(k, 'Vocês olham a água, o poço e o céu, e não entendem nada. A aldeia continua bebendo.');
      nos.p_f = noFalhou(k, 'Vocês voltam feridos e sem resposta. A aldeia continua bebendo a água que mata devagar.');
      return `"A água do poço ficou ruim", diz ${P.nome}. "Três já morreram com a barriga inchada. Ninguém sabe por quê."`;
    },
    /* o bando que cobra */
    (k, P, nos) => {
      const chefe = `${k.c.nome('m').split(' ')[0]} ${pk(GER.nomes.apelido)}`;
      const bando = inimigos(k, 'humanos'), leve = inimigos(k, 'humanos', null, 1), valor = premio(k, 1.5);
      nos.p_ini = no(`Todo mês, ${chefe} e seus homens levam metade do que a aldeia tem. Este mês, a aldeia não tem nem a metade da metade.`, [
        oLuta('Esperar o bando na entrada da aldeia', bando, 'p_v', 'p_f'),
        oTeste('Ensinar a aldeia a se defender até o pôr do sol', tp('persuasao', k.cd[1]), 'p_milicia', 'p_milicia_f'),
        oTeste('Negociar com o bando quando chegar', tp('persuasao', k.cd[2]), 'p_acordo', 'p_luta'),
        oPaga('Pagar a parte do bando no lugar da aldeia', valor, 'p_pago'),
        oFim('Não é briga de vocês')
      ], { retratos: retM(bando) });
      nos.p_milicia = no('Forcados afiados, uma vala com estacas e um sino para avisar. Quando o bando chega, encontra a aldeia inteira na cerca, com vocês na frente.', [oLuta('Lutar lado a lado com a aldeia', leve, 'p_v', 'p_f'), oTeste('Gritar para o bando desistir', tp('intimidacao', k.cd[1]), 'p_corre', 'p_luta')]);
      nos.p_corre = noGrato(k, `O bando olha a cerca, olha os forcados, olha vocês. ${chefe} cospe, vira o cavalo e vai cobrar de outra aldeia.`, 0.8);
      nos.p_milicia_f = no('A aldeia tem medo demais. Quando o bando aparece, metade some dentro das casas.', [oLuta('Lutar com quem ficou', bando, 'p_v', 'p_f'), oFim('Ir embora antes do sangue', estFalha(k))]);
      nos.p_acordo = noGrato(k, `${chefe} escuta, coça a barba e aceita levar menos e voltar mais tarde. Não é vitória, é fôlego. A aldeia vai ter que achar a parte dele no mês que vem.`, 0.5);
      nos.p_luta = no('As palavras acabam e as facas aparecem.', [oLuta('Lutar', bando, 'p_v', 'p_f'), oFim('Fugir', estFalha(k).concat([{ rep: 'povo', v: -1 }]))]);
      nos.p_pago = no('O bando leva o dinheiro de vocês e vai embora rindo. A aldeia sabe o que vocês fizeram, e não vai esquecer tão cedo.', [oFim('Seguir caminho'), oFim('Avisar ao bando que da próxima vez vai ser aço'), oFim('Pedir à aldeia que guarde um quarto para vocês')], { fx: est(k, 'grata').concat([{ rep: 'povo', v: 2 }, { xp: xpDe(k, 0.5) }, ciclo(k)]) });
      nos.p_v = noGrato(k, ['Os corpos do bando vão para uma vala atrás do celeiro. A aldeia divide as armas deles, e alguém já fala em cobrar dos vizinhos.'], 1, achados(k, 0.4));
      nos.p_f = noFalhou(k, 'Vocês caem para trás, e o bando leva o que quer. Antes de ir, eles queimam o celeiro, para a aldeia lembrar.');
      return `"O bando de ${chefe} volta ao pôr do sol para buscar a parte dele", diz ${P.nome}. "Este mês não temos a parte dele."`;
    },
    /* o desertor no palheiro */
    (k, P, nos) => {
      const d = pessoa(k, 'desertor', 'm', 'jovem'), imp = k.imp;
      const repImp = v => (imp.f ? [{ rep: imp.f, v }] : []);
      const guarda = inimigos(k, null, imp.guarda), rec = premio(k);
      nos.p_ini = no([`${d.nome} tem uns dezessete anos, o uniforme rasgado e os pés em carne viva. Fugiu da Planície Rubra. Diz que não aguentava mais matar gente que levanta de novo.`, 'A aldeia está dividida: metade quer esconder o rapaz, metade quer a recompensa.'], [
        oIr('Entregá-lo à patrulha', 'p_entrega', [{ trevas: 1, em: 'lider' }]),
        oTeste('Levá-lo pelo mato até um lugar seguro', tp('sobrevivencia', k.cd[1]), 'p_fuga', 'p_pego'),
        oTeste('Convencer a aldeia a escondê-lo', tp('persuasao', k.cd[2]), 'p_esconde', 'p_vota'),
        oFim('Deixar a aldeia decidir')
      ], { retratos: ret(k, d) });
      nos.p_entrega = no(['A patrulha chega ao meio-dia e leva o rapaz arrastado. Antes de virar a curva, ele olha para trás, para vocês.', 'O sargento paga a recompensa contando as moedas devagar.'], [oFim('Guardar o dinheiro e partir'), oFim('Beber até esquecer o rosto dele'), oFim('Deixar as moedas na praça e partir', [{ ouro: -rec }], { se: { ouro: rec } })], { fx: [{ ouro: rec }].concat(repImp(1), estFalha(k)) });
      nos.p_fuga = noGrato(k, `Dois dias de mato, frio e silêncio. Vocês deixam ${d.nome} numa trilha de contrabandistas, longe de qualquer bandeira. Ele não agradece; só aperta a mão de cada um, forte demais.`, 0.5, [{ dias: 1 }].concat(repImp(-1)));
      nos.p_pego = no('A patrulha estava mais perto do que se pensava. Vocês ouvem os cavalos antes de ver os elmos.', [oLuta('Lutar contra a patrulha', guarda, 'p_fuga2', 'p_f', { fx: repImp(-1) }), oIr('Entregar o rapaz para salvar a própria pele', 'p_entrega', [{ trevas: 1, em: 'todos' }])], { retratos: retM(guarda) });
      nos.p_fuga2 = noGrato(k, 'A patrulha fica no mato, e o rapaz fica livre. A aldeia vai jurar que nunca viu nada, e vai jurar bem.', 1, repImp(-1));
      nos.p_esconde = noGrato(k, 'A aldeia aceita esconder o rapaz no fundo do poço seco. Quando a patrulha chega, todos juram que nunca viram soldado nenhum. É a primeira mentira da aldeia em muito tempo, e eles gostam do gosto.', 0.6);
      nos.p_vota = no('A aldeia vota de mãos levantadas. Ganha a recompensa. Na manhã seguinte, o rapaz vai embora amarrado num cavalo da patrulha.', [oFim('Ir embora antes de ver'), oFim('Ficar para ver, por respeito ao rapaz'), oFim('Dizer à aldeia o que pensa dela', [{ rep: 'povo', v: -1 }])], { fx: estFalha(k) });
      nos.p_f = noFalhou(k, 'Vocês fogem, e o rapaz não. A patrulha o leva, e leva também dois da aldeia por esconderem.');
      return `"Tem um desertor escondido no palheiro", sussurra ${P.nome}. "A patrulha paga bem e chega amanhã."`;
    },
    /* a fome */
    (k, P, nos) => {
      const valor = premio(k, 1.2);
      nos.p_ini = no('Os celeiros estão abertos e vazios. Nas portas, gente sentada não se levanta para ver quem chegou. Uma panela ferve na praça com água e uma bota velha.', [
        oItem('Dar uma ração de viagem', 'racao', 'p_deu1'),
        oTeste('Caçar para a aldeia', tp('sobrevivencia', k.cd[1], 'grupo'), 'p_caca', 'p_caca_f'),
        oPaga('Comprar grão numa aldeia vizinha para eles', valor, 'p_grao', [{ dias: 1 }]),
        oFim('Seguir caminho com a comida que é de vocês')
      ]);
      nos.p_deu1 = no('A ração some em pedaços pequenos, dividida em vinte bocas. Não mata a fome de ninguém, mas mata a vergonha de alguns.', [oItem('Dar outra ração', 'racao', 'p_deu2'), oFim('É tudo o que podem dar', [{ rep: 'povo', v: 1 }]), oFim('Pedir desculpas por não ter mais')], { fx: [{ xp: xpDe(k, 0.3) }] });
      nos.p_deu2 = noGrato(k, 'Com duas rações e as raízes que vocês ensinam a cavar, a panela da praça ganha cheiro de comida de verdade. As crianças comem primeiro.', 0.5, [], true);
      nos.p_caca = noGrato(k, 'Um cervo magro, duas lebres, raízes que só vocês sabiam que eram de comer. É pouco, mas na praça a panela ferve com carne.', 0.8, [{ dias: 0.5 }], true);
      nos.p_caca_f = noFalhou(k, 'O mato está tão vazio quanto o celeiro. Vocês voltam de mãos abanando, e ninguém se surpreende.');
      nos.p_grao = noGrato(k, 'Um dia de caminhada e dois sacos de grão nas costas. A aldeia recebe os sacos em silêncio, como quem recebe um parente que se dava por morto.', 1, [{ rep: 'povo', v: 1 }], true);
      return `"Não sobrou nada", diz ${P.nome}. "Estamos comendo casca de árvore. Se tiverem comida, qualquer comida…"`;
    },
    /* o morto que senta à mesa */
    (k, P, nos) => {
      const m = pessoa(k, 'morto', null, 'velho'), f = pessoa(k, 'viúva', m.g === 'f' ? 'm' : 'f', 'velho');
      const o = gO(m.g), ele = gEle(m.g), dele = gDele(m.g);
      const morto = inimigos(k, null, [[k.nv >= 4 ? 'carnical' : 'inquieto', 1]], 1);
      nos.p_ini = no([`Na casa, ${m.nome} está sentad${o} à mesa, cinzent${o} e calad${o}, com uma tigela vazia na frente. ${f.nome} penteia o cabelo ${dele} devagar.`, '"Não faz mal a ninguém", diz. "Ainda não."'], [
        oTeste('Rezar para que descanse de verdade', tp('religiao', k.cd[1]), 'p_paz', 'p_acorda'),
        oTeste(`Convencer ${f.nome} a deixar ${ele} ir`, tp('persuasao', k.cd[1]), 'p_adeus', 'p_recusa'),
        oIr('Acabar com aquilo de uma vez', 'p_golpe'),
        oFim('Deixar a família em paz')
      ], { retratos: ret(k, f) });
      nos.p_paz = noGrato(k, `A reza é longa. No meio dela, ${m.nome} fecha os olhos e não abre mais. ${f.nome} chora em cima da mesa, mas é choro de quem enterra, não de quem espera.`, 0.8, [{ rep: 'igreja', v: 1 }]);
      nos.p_acorda = no('No meio da reza, a cabeça do morto vira para vocês. A tigela cai. Os olhos agora têm fome.', [oLuta('Lutar ali mesmo, entre os móveis', morto, 'p_golpe', 'p_f'), oFim('Sair correndo e trancar a porta', estFalha(k))]);
      nos.p_adeus = noGrato(k, `A família leva ${m.nome} até o campo-santo de mãos dadas. Pregam os tornozelos com cuidado, cantando. A cova é funda, desta vez.`, 0.8);
      nos.p_recusa = no(`"Vocês não entendem", diz ${f.nome}, e fecha a porta na cara de vocês.`, [oFim('Ir embora', estFalha(k)), oIr('Arrombar a porta e acabar com aquilo', 'p_golpe', [{ trevas: 1, em: 'escolher' }])]);
      nos.p_golpe = no([`Um golpe, depois outro. ${m.nome} cai sem um som. ${f.nome} grita até perder a voz.`, 'Os vizinhos agradecem baixinho, longe da porta.'], [oFim('Ficar para ajudar a cavar a cova', [{ rep: 'povo', v: 1 }]), oFim('Ir embora antes que a família saia'), oFim('Deixar umas moedas para o enterro', [{ ouro: -1 }], { se: { ouro: 1 } })], { fx: est(k, 'grata').concat([{ xp: xpDe(k, 0.6) }, ciclo(k)]) });
      nos.p_f = noFalhou(k, 'Vocês saem da casa aos tropeções, com o morto batendo na porta por dentro. A família não abre mais para ninguém.');
      return `"${m.nome} morreu no inverno e voltou. Senta à mesa toda noite. A família não deixa ninguém tocar ${dele}." ${P.nome} sacode a cabeça.`;
    },
    /* o ladrão no tronco */
    (k, P, nos) => {
      const l = pessoa(k, 'ladrão', null, 'jovem'), o = gO(l.g), ele = gEle(l.g);
      const cast = k.c.castigo(), multa = Math.max(1, Math.round(k.t * cast.multa));
      const PENA = { tronco: 'Uma noite e um dia no tronco da praça, com a aldeia jogando o que tiver na mão.', acoite: 'Vinte chibatadas na praça, contadas em voz alta.', mao: 'O machado desce uma vez. A mão fica no toco, para todos verem.', marca: 'O ferro em brasa desce na testa. A marca fica para sempre.', exilio: 'Mandam embora a pé, sem água, para o ermo.', forca: 'A corda sobe ao pôr do sol.', divida: 'A família inteira fica devendo à aldeia por três colheitas.', multa: 'A família paga com a única cabra que tinha.' };
      nos.p_ini = no([`${l.nome} tem a idade de quem ainda devia estar crescendo, e o pão que roubou está pendurado no pescoço, como prova.`, frase(cast.furto)], [
        oPaga('Pagar o pão e a multa', multa, 'p_solto'),
        oTeste(`Falar com a aldeia por ${ele}`, tp('persuasao', k.cd[1]), 'p_solto2', 'p_castigo'),
        oTeste('Soltar as cordas à noite', tp('furtividade', k.cd[1]), 'p_fuga', 'p_pego'),
        oIr('Assistir ao castigo', 'p_castigo'),
        oFim('Seguir caminho')
      ], { retratos: ret(k, l) });
      nos.p_solto = noGrato(k, `A aldeia aceita o dinheiro, porque dinheiro é dinheiro. ${l.nome} sai correndo sem olhar para trás.`, 0.4, [], true);
      nos.p_solto2 = noGrato(k, `Vocês falam de fome, de inverno, de pão. A aldeia não muda de ideia por causa das palavras, mas muda por causa de quem as diz. ${l.nome} é solt${o} com uma advertência e um tapa.`, 0.6, [], true);
      nos.p_castigo = no([PENA[cast.pena] || PENA.multa, `${l.nome} não grita até o fim. Depois grita.`], [oFim('Ir embora'), oFim(`Dar água a ${ele} quando acabar`, [{ rep: 'povo', v: 1 }]), oFim('Dizer que a lei é a lei')], { fx: estFalha(k) });
      nos.p_fuga = no(`As cordas cedem. ${l.nome} some no escuro sem dizer obrigado. De manhã, a aldeia encontra o tronco vazio e ninguém pergunta muito.`, [oFim('Partir antes do sol'), oFim('Ficar para o café, com cara de inocente')], { fx: [{ rep: 'povo', v: 1 }, { xp: xpDe(k, 0.3) }] });
      nos.p_pego = no('Um cão late. Lanternas se acendem. Vocês são pegos com a faca na corda.', [oIr('Aceitar o castigo no lugar do ladrão', 'p_castigo', [{ dano: '1d6', t: 'cont', em: 'ator' }]), oPaga('Pagar a multa por ele e por vocês', multa * 2, 'p_solto'), oLuta('Abrir caminho à força', milicia(k), 'p_fugiu_l', 'p_f', { fx: [{ trevas: 1, em: 'todos' }] }), oFim('Largar tudo e fugir', est(k, 'fechada'))]);
      nos.p_fugiu_l = no('Vocês saem da aldeia com o ladrão e com sangue de aldeão nas mãos. Esta porta não abre mais.', [oFim(`Deixar ${l.nome} na primeira encruzilhada`), oFim('Correr até o fôlego acabar')], { fx: est(k, 'fechada') });
      nos.p_f = noFalhou(k, 'Vocês saem da aldeia apanhando, e o ladrão volta para o tronco.');
      return `Na praça, ${l.nome} está amarrad${o} ao tronco. "Roubou pão", diz ${P.nome}. "A sentença é ao pôr do sol."`;
    }
  ];

  /* Ofertas: (k, nos) => texto do botão. Criam os nós o_* (entrada 'o_ini'). */
  const OFERTAS = [
    (k, nos) => {
      const v = pessoa(k, 'vendeiro'), pr = 1.5;
      nos.o_ini = no(`${v.nome} tem um saco de ${k.c.comida()} e pouca vontade de vender. "Por um preço justo", diz, e o preço não é justo.`, [oPaga('Comprar três rações', pr, 'o_ok', [rac(3)]), oTeste('Pechinchar', tp('persuasao', k.cd[1]), 'o_barato', 'o_caro'), oTeste('Trabalhar meio dia no campo em troca', tp('atletismo', k.cd[0], 'grupo'), 'o_trab', 'o_trab_f'), oFim('Recusar e seguir')], { retratos: ret(k, v) });
      nos.o_ok = adeus(k, 'O saco troca de mãos. Pesa menos do que deveria, mas é comida.');
      nos.o_barato = no(`${v.nome} resmunga e baixa o preço. "Só porque vocês têm cara de quem vai morrer longe daqui."`, [oPaga('Comprar três rações', 1, 'o_ok', [rac(3)]), oFim('Agradecer e não comprar'), oFim('Dizer que volta depois, sabendo que não volta')]);
      nos.o_caro = no(`"Agora custa mais", diz ${v.nome}, ofendid${gO(v.g)}.`, [oPaga('Comprar três rações assim mesmo', 2.5, 'o_ok', [rac(3)]), oFim('Ir embora sem comprar'), oFim('Xingar o preço em voz alta e sair')]);
      nos.o_trab = adeus(k, 'Meio dia de enxada debaixo de um céu que não ajuda. No fim, pagam com comida, e pagam direito.', [], { fx: [{ dias: 0.5 }, rac(2)] });
      nos.o_trab_f = adeus(k, 'Meio dia de enxada, mãos em carne viva e quase nada colhido. Pagam com o que dá.', [], { fx: [{ dias: 0.5 }, rac(1)] });
      return 'Comprar comida para a estrada';
    },
    (k, nos) => {
      const c = pessoa(k, 'curandeira', 'f', 'velho');
      nos.o_ini = no(`${c.nome} cura com ervas, cuspe e reza, e não promete nada. "${k.c.prov()}"`, [oPaga('Tratar as feridas do grupo', Math.max(1, k.n), 'o_cura', [{ cura: '2d8', em: 'todos' }]), oPaga('Comprar um unguento (poção de cura)', 25, 'o_pocao', [{ item: 'pocao' }]), oTeste('Trocar conhecimento de ervas', tp('medicina', k.cd[1]), 'o_troca', 'o_nada'), oFim('Agradecer e recusar')], { retratos: ret(k, c) });
      nos.o_cura = adeus(k, 'Os panos ardem, as ervas fedem, e as feridas fecham. Ela não cobra a mais pelo sermão.');
      nos.o_pocao = adeus(k, 'O frasco é de barro, tampado com cera. Ela jura que funciona. Funciona.');
      nos.o_troca = adeus(k, 'Vocês trocam nomes de raízes e jeitos de estancar sangue. Ela fica contente e dá um frasco de antídoto, só porque gostou da conversa.', [], { fx: [{ item: 'antidoto' }] });
      nos.o_nada = adeus(k, 'Ela ouve, ri e diz que vocês não sabem nada. Talvez tenha razão.');
      return 'Procurar quem cure feridas';
    },
    (k, nos) => {
      const g = pessoa(k, 'guia', null, 'adulto'), alvo = pista(k, 0.25);
      if (alvo) {
        nos.o_ini = no(`${g.nome} diz conhecer o ermo como a palma da mão. "Por umas moedas, mostro um lugar onde ninguém vai."`, [oPaga('Pagar pelo caminho', 2, 'o_mostra', [{ descobre: alvo }]), oTeste(`Convencer ${g.nome} a contar de graça`, tp('persuasao', k.cd[1]), 'o_mostra', 'o_recusa', { okFx: [{ descobre: alvo }] }), oFim('Recusar')], { retratos: ret(k, g) });
        nos.o_mostra = adeus(k, `${g.nome} desenha o caminho na terra com um graveto: ${nomeL(alvo)}. "Não digam que fui eu que contei."`);
        nos.o_recusa = adeus(k, `"De graça, só conselho", diz ${g.nome}. "E o conselho é: fiquem nas estradas."`);
      } else {
        nos.o_ini = no(`${g.nome} conhece o ermo e não tem nada de novo para mostrar, mas tem histórias.`, [oIr('Ouvir as histórias', 'o_lenda'), oFim('Recusar e seguir')], { retratos: ret(k, g) });
        nos.o_lenda = adeus(k, [k.c.lenda(), `"${k.c.prov()}", termina ${g.nome}.`], [], { fx: [{ xp: xpDe(k, 0.2) }] });
      }
      return 'Procurar alguém que conheça o ermo';
    },
    (k, nos) => {
      const m = pessoa(k, 'mascate', null, 'adulto');
      nos.o_ini = no(`Um mascate está de passagem, com uma carroça de bugigangas e uma mula que morde. ${m.nome} jura que tudo é de primeira.`, [oLoja('Ver as mercadorias', 'vila'), oPaga('Comprar duas rações de viagem', 1, 'o_ok', [rac(2)]), oFim('Deixar o mascate para os outros')], { retratos: ret(k, m) });
      nos.o_ok = adeus(k, 'O mascate embrulha as rações em pano sujo e conta o troco errado, a favor dele.');
      return 'Ver o mascate que está de passagem';
    },
    (k, nos) => {
      const d = pessoa(k, 'dono do celeiro', 'm', 'velho'), pr = Math.max(0.5, Math.round(k.n * 0.3 * 10) / 10);
      nos.o_ini = no(`${d.nome} aluga o celeiro para quem não pode pagar estalagem. Palha seca, um balde d'água e um cachorro que late para os mortos.`, [oPaga('Dormir no celeiro', pr, 'o_dorme'), oFim('Seguir viagem'), oFim('Dormir ao relento, de graça, encostados na cerca dele')], { retratos: ret(k, d) });
      nos.o_dorme = adeus(k, ['A palha pinica, o cachorro late duas vezes de madrugada e depois se cala. Vocês acordam inteiros.', k.c.noite()], [], { fx: [{ descanso: 'longo' }] });
      return 'Pedir um teto barato para a noite';
    },
    (k, nos) => {
      const v = pessoa(k, 'contador de histórias', null, 'velho'), alvo = pista(k, 0.3);
      nos.o_ini = no(`${v.nome} senta perto do fogo e conta histórias para quem dá ouvidos, em troca de um gole de ${k.c.bebida()}.`, [oPaga('Pagar o gole e ouvir', 0.2, 'o_conta', alvo ? [{ descobre: alvo }] : [{ xp: xpDe(k, 0.2) }]), oIr('Ouvir de graça, de pé, no canto', 'o_pouco'), oFim('Não ter paciência para velhos')], { retratos: ret(k, v) });
      nos.o_conta = adeus(k, [k.c.lenda(), alvo ? `No fim, quase sem querer, fala de ${nomeL(alvo)}, e de como chegar lá.` : `"${k.c.prov()}", diz, e bebe.`]);
      nos.o_pouco = adeus(k, k.c.pequena());
      return 'Ouvir as histórias do lugar';
    }
  ];

  function aldeiaAberta(k) {
    const P = fixa(k, 1, pk(['regedora', 'regedor', 'anciã', 'ferreiro', 'taberneira', 'parteira', 'coveiro']));
    const nos = {};
    const ip = (hashTxt(k.id) + k.ciclo) % PROBLEMAS.length;
    const io = (hashTxt(k.id + 'o') + k.vis) % OFERTAS.length;
    const gancho = PROBLEMAS[ip](k, P, nos);
    const tOferta = OFERTAS[io](k, nos);
    const prim = k.vis === 0;
    nos.ini = no([
      prim ? `${toque(k.reg)} ${k.p.n} aparece ${pk(ACHEGA)}.` : `Vocês voltam a ${k.p.n}. ${pk(['Os cães reconhecem o cheiro de vocês.', 'As mesmas portas, as mesmas caras desconfiadas.', 'Nada mudou, a não ser o que piorou.'])}`,
      k.c.apar(),
      k.c.senhor && ch(0.5) ? `A aldeia paga tributo ${k.c.senhor.ao}${k.c.senhor.desc ? ': ' + minus(primeira(k.c.senhor.desc)) : '.'}` : '',
      `${P.nome}, ${P.papel}, vem ao encontro de vocês. "${k.c.saud()}"`,
      gancho
    ], [
      oIr('Perguntar o que está acontecendo', 'p_ini'),
      oIr(tOferta, 'o_ini'),
      oIr('Sentar na praça e ouvir a aldeia', 'ouvir'),
      oTeste('Roubar o celeiro quando a aldeia dormir', tp('furtividade', k.cd[1], 'grupo'), 'roubo_ok', 'roubo_falha', { okFx: [{ trevas: 1, em: 'lider' }] }),
      oTeste('Exigir comida em troca de não queimar nada', tp('intimidacao', k.cd[1]), 'ameaca_ok', 'ameaca_falha', { okFx: [{ trevas: 1, em: 'ator' }] }),
      oFim('Seguir viagem sem parar')
    ], { retratos: ret(k, P) });
    nos.ouvir = no([`"${k.c.prov()}", diz alguém, e os outros concordam com a cabeça.`, `Servem ${k.c.comida()} e ${k.c.bebida()}. ${k.c.costume()}`, ch(0.5) && k.c.fala() ? k.c.fala() : '', k.c.conflito() || k.c.pequena()], [oIr('Perguntar sobre o que aflige a aldeia', 'p_ini'), oIr(tOferta, 'o_ini'), oFim('Agradecer e seguir')], { fx: [{ cura: '1d4', em: 'todos' }] });
    const cast = k.c.castigo();
    nos.roubo_ok = no(['Vocês saem pelos fundos com sacos nas costas. Ninguém viu. De manhã, a aldeia conta os sacos e entende tudo.', 'Para eles, agora, vocês são o que vem do ermo.'], [oFim('Partir antes do amanhecer'), oFim('Deixar um pão na porta da casa mais pobre')], { fx: est(k, 'fechada').concat([rac(ri(2, 4)), { ouro: premio(k, 0.4) }, { rep: 'povo', v: -1 }]) });
    nos.roubo_falha = no(['Um cão late, uma lanterna se acende, e vocês são pegos com as mãos no grão.', frase(cast.furto)], [
      oPaga('Pagar a multa da lei daqui', Math.max(1, Math.round(k.t * cast.multa)), 'multa', [{ rep: 'povo', v: -1 }]),
      oTeste('Mentir: "foi um engano, estávamos com fome"', tp('enganacao', k.cd[2]), 'mentira', 'castigo'),
      oLuta('Abrir caminho à força', milicia(k), 'roubo_luta', 'roubo_fuga', { fx: [{ trevas: 1, em: 'todos' }] }),
      oIr('Aceitar o castigo', 'castigo')
    ]);
    nos.multa = adeus(k, 'A aldeia aceita o dinheiro, mas não aceita vocês. Amanhã cedo, querem ver as costas do grupo na trilha.', [], { fx: est(k, 'aberta') });
    nos.mentira = adeus(k, 'Vocês falam de fome com cara de fome. A aldeia acredita, ou finge, e manda vocês embora com uma advertência.', [], { fx: est(k, 'aberta') });
    nos.castigo = adeus(k, 'O castigo é dado na praça, diante de todos. Dói, e a dor é o recado. Depois, a aldeia dá as costas.', [], { fx: [{ dano: '2d6', t: 'cont', em: 'ator' }, { rep: 'povo', v: -1 }].concat(est(k, 'aberta')) });
    nos.roubo_luta = adeus(k, 'Os aldeões ficam caídos entre os sacos de grão. Vocês levam o que dá e deixam o resto para os que ainda conseguem chorar.', [], { fx: est(k, 'fechada').concat([rac(ri(2, 4)), { rep: 'povo', v: -2 }]) });
    nos.roubo_fuga = adeus(k, 'Vocês correm com pedras zunindo nas orelhas. Atrás, a aldeia fecha o portão e jura não abrir nunca mais.', [], { fx: est(k, 'fechada') });
    nos.ameaca_ok = adeus(k, ['A aldeia junta o que tem em silêncio: comida, umas moedas, uma galinha amarrada. Ninguém olha nos olhos de vocês.', 'Uma criança chora numa casa e é calada depressa.'], [], { fx: est(k, 'temida').concat([rac(3), { ouro: premio(k, 0.5) }, { rep: 'povo', v: -2 }]) });
    nos.ameaca_falha = no('A aldeia não se curva. Os homens pegam forcados, as mulheres pegam pedras.', [oLuta('Lutar contra a aldeia', milicia(k), 'roubo_luta', 'roubo_fuga', { fx: [{ trevas: 1, em: 'todos' }] }), oFim('Rir e ir embora', est(k, 'fechada'))]);
    return cena(k.p.n, nos);
  }

  function aldeiaGrata(k) {
    const P = fixa(k, 1, pk(['regedora', 'regedor', 'anciã', 'ferreiro', 'taberneira', 'parteira', 'coveiro']));
    const nos = {};
    const ip = (hashTxt(k.id) + k.ciclo) % PROBLEMAS.length;
    const gancho = PROBLEMAS[ip](k, P, nos);
    const alvo = pista(k, 0.25);
    nos.ini = no([`Vocês voltam a ${k.p.n}, e desta vez as portas se abrem antes de vocês baterem. ${P.nome} manda servir ${k.c.comida()}.`, `"${k.c.saud()}"`], [
      oIr('Aceitar a refeição', 'come', [{ cura: '1d8', em: 'todos' }, rac(1)]),
      oIr('Perguntar se há notícias do ermo', 'noticia'),
      oIr('Perguntar se precisam de alguma coisa', 'precisa'),
      oFim('Só passar e seguir')
    ], { retratos: ret(k, P) });
    nos.come = no([`A mesa é pobre e a conversa é boa. Alguém conta uma história velha: ${k.c.lenda()}`, k.c.conflito() || k.c.costume()], [oIr('Perguntar se há notícias do ermo', 'noticia'), oIr('Perguntar se precisam de alguma coisa', 'precisa'), oFim('Agradecer e partir')]);
    nos.noticia = alvo
      ? no(`${P.nome} baixa a voz: "Os pastores falam de ${nomeL(alvo)}. Ninguém daqui vai lá. Vocês, talvez."`, [oIr('Perguntar se precisam de alguma coisa', 'precisa'), oFim('Agradecer e partir'), oFim('Partir na direção que ele apontou')], { fx: [{ descobre: alvo }] })
      : no(`${P.nome} encolhe os ombros. "Nada que vocês não saibam. O ermo come quem anda nele."`, [oIr('Perguntar se precisam de alguma coisa', 'precisa'), oFim('Agradecer e partir')]);
    nos.precisa = no(gancho, [oIr('Ouvir o resto', 'p_ini'), oFim('Dizer que hoje não podem ajudar')]);
    return cena(k.p.n, nos);
  }

  function aldeiaFechada(k) {
    const nos = {}, mil = milicia(k), valor = premio(k, 2);
    nos.ini = no([`Os portões de ${k.p.n} estão fechados. Há gente na paliçada com forcados e pedras, e ninguém responde ao chamado.`, `Alguém grita lá de dentro: "${pk(['Ladrões não entram aqui!', 'Vão embora antes que soltemos os cães!', 'Já levaram o que tinham que levar!', 'Aqui vocês não comem mais!'])}"`], [
      oPaga('Jogar uma bolsa por cima da cerca, como reparação', valor, 'paga'),
      oTeste('Pedir perdão de joelhos, diante do portão', tp('persuasao', k.cd[2]), 'perdao', 'pedra'),
      oLuta('Arrombar o portão', mil, 'arromba', 'fuga', { fx: [{ trevas: 1, em: 'todos' }] }),
      oFim('Ir embora')
    ]);
    nos.paga = adeus(k, 'Silêncio longo. Depois, o portão abre uma fresta, e uma voz diz que a dívida está paga. A amizade, não.', [], { fx: est(k, 'aberta').concat([{ rep: 'povo', v: 1 }]) });
    nos.perdao = adeus(k, 'O portão demora, mas abre. Ninguém sorri. Alguém traz água, e é o bastante.', [], { fx: est(k, 'aberta') });
    nos.pedra = adeus(k, 'Uma pedra acerta o ombro de quem pediu. Depois outra. Perdão, aqui, ainda não.', [], { fx: [{ dano: '1d4', t: 'cont', em: 'ator' }] });
    nos.arromba = no(['O portão cede, e os que estavam atrás dele também. Quando acaba, a aldeia é uma praça de gente caída e janelas fechadas.', 'Ninguém mais vai fechar o portão para vocês. Ninguém mais vai abrir a boca, também.'], [oFim('Levar o que quiserem', achados(k, 0.6)), oFim('Ir embora sem levar nada, com o estrago feito')], { fx: est(k, 'temida').concat([{ rep: 'povo', v: -2 }]) });
    nos.fuga = adeus(k, 'Vocês recuam com pedras e pragas nas costas.');
    return cena(k.p.n, nos);
  }

  function aldeiaTemida(k) {
    const P = fixa(k, 1, 'regedor');
    const nos = {};
    nos.ini = no('A aldeia vê vocês chegando e corre. Quando vocês entram, há comida e moedas deixadas no meio da praça, e nenhuma pessoa à vista.', [
      oFim('Pegar o que deixaram', [rac(2), { ouro: premio(k, 0.4) }, { trevas: 1, em: 'lider' }]),
      oIr('Deixar tudo onde está e chamar por alguém', 'fala'),
      oFim('Ir embora sem tocar em nada')
    ]);
    nos.fala = no(`${P.nome} sai de trás de uma porta, tremendo. "O que mais vocês querem?"`, [oPaga('Devolver em dobro o que levaram', premio(k, 2), 'paz', [{ trevas: -1, em: 'lider' }]), oTeste('Prometer que acabou, e que não voltam a fazer', tp('persuasao', k.cd[2]), 'paz', 'medo'), oFim('Não dizer nada e partir')], { retratos: ret(k, P) });
    nos.paz = adeus(k, `${P.nome} pega o dinheiro com as duas mãos e olha para ele muito tempo. "Talvez", diz, e é o mais perto de perdão que vocês vão ouvir.`, [], { fx: est(k, 'aberta') });
    nos.medo = adeus(k, `${P.nome} faz que sim com a cabeça, e vocês sabem que não acreditou em uma palavra.`);
    return cena(k.p.n, nos);
  }

  function visitaAldeia(k) {
    if (k.p.mod === 'limiar') return visitaLimiar(k);
    if (k.est === 'fechada') return aldeiaFechada(k);
    if (k.est === 'temida') return k.dias >= 2 ? aldeiaTemida(k) : null;
    if (k.est === 'grata') return k.dias >= 3 ? aldeiaGrata(k) : null;
    return k.vis === 0 || k.dias >= 3 ? aldeiaAberta(k) : null;
  }

  /* ================= Santuário ================= */
  /* a facção que se importa com a fé de cada região */
  const FE_REP = { brumafunda: 'igreja', vale_putrido: 'igreja', durnhal: 'ferro', aelvarin: 'vida', sahrim: 'memoria', mares_cinzentas: 'veu', planicie_rubra: 'povo', terra_magra: 'povo', cinzal: 'povo', ermo_branco: 'povo', limiar: 'povo' };
  const bencao = k => [{ cond: 'abencoado', em: 'todos' }, { cura: '1d6', em: 'todos' }];
  function visitaSantuario(k) {
    const fe = k.c.fe(), rito = k.c.rito(), rf = FE_REP[k.reg] || 'povo';
    const nos = {};
    const chegada = k.vis === 0 ? `${toque(k.reg)} ${k.p.n} aparece ${pk(ACHEGA)}.` : `Vocês voltam a ${k.p.n}.`;
    if (k.est === 'profanado') {
      nos.ini = no([`${chegada} As velas se apagam sozinhas quando vocês se aproximam, e o ar fica frio como água de poço.`, `O lugar reconhece quem o profanou. Uma dor fina sobe pelos ossos de alguém do grupo.`], [
        oTeste('Ajoelhar e tentar reparar o que foi feito', tp('religiao', k.cd[2]), 'repara', 'recusa'),
        oPaga('Devolver ao altar o dobro do que foi levado', premio(k, 1.5), 'repara'),
        oFim('Ir embora depressa')
      ], { fx: [{ dano: '1d6', t: 'necro', em: 'aleatorio' }] });
      nos.repara = adeus(k, [`Vocês limpam a pedra, acendem velas novas e repetem o rito daqui: ${rito}. Demora a noite inteira.`, 'De manhã, o frio foi embora. O que vocês fizeram, não.'], [], { fx: est(k, 'abencoado').concat([{ trevas: -1, em: 'lider' }, { rep: rf, v: 1 }, { dias: 0.5 }]) });
      nos.recusa = adeus(k, 'As palavras não pegam. A pedra continua fria, e quem rezou sai de lá com medo de alguma coisa que não sabe dizer o quê.', [], { fx: [{ cond: 'amedrontado', em: 'ator' }] });
      return cena(k.p.n, nos);
    }
    if (k.est === 'abencoado') {
      if (k.dias < 7) return null;
      nos.ini = no([`${chegada} As velas que vocês acenderam da última vez ainda queimam, mais baixas.`, `É um lugar de reza (${fe}), e parece lembrar de vocês com alguma ternura.`], [
        oPaga('Deixar uma oferenda', 0.5, 'bencao'),
        oTeste('Rezar um pouco', tp('religiao', k.cd[0]), 'bencao', 'nada'),
        oFim('Só tocar a pedra e seguir')
      ]);
      nos.bencao = adeus(k, 'Um calor manso passa pelas mãos e pelo peito. Não é muito, mas neste mundo é alguma coisa.', [], { fx: bencao(k) });
      nos.nada = adeus(k, 'Nada responde. Às vezes é assim.');
      return cena(k.p.n, nos);
    }
    const g = fixa(k, 2, pk(['guardião', 'guardiã']), null, 'velho');
    const leva = premio(k, 0.7);
    nos.oferta = adeus(k, [`A moeda tilinta na pedra. O altar não diz nada, mas o lugar fica mais quente.`], [], { fx: bencao(k).concat(est(k, 'abencoado'), [{ rep: rf, v: 1 }]) });
    nos.reza = adeus(k, [`Vocês fazem como se faz aqui: ${rito}. Ninguém sabe se alguém escuta. O peito fica mais leve assim mesmo.`], [], { fx: bencao(k).concat(est(k, 'abencoado'), [{ xp: xpDe(k, 0.3) }]) });
    nos.reza_f = adeus(k, 'As palavras saem tortas e o rito sai errado. Nada acontece, e o silêncio parece uma reprovação.');
    nos.profana = no(['As oferendas vão para as mochilas: moedas, um anel de latão, uma fita de cabelo, um dente de leite embrulhado em pano.', 'Quando vocês saem, as velas se apagam todas de uma vez.'], [oFim('Não olhar para trás'), oFim('Largar a fita de cabelo no chão e ir'), oFim('Rir alto, para espantar o frio')], { fx: est(k, 'profanado').concat([{ ouro: leva }, { rep: rf, v: -1 }, { rep: 'povo', v: -1 }]) });
    const profanar = oIr('Pegar as oferendas do altar', 'profana', [{ trevas: 1, em: 'escolher' }]);
    if (k.p.mod === 'ermitao') {
      nos.ini = no([chegada, `${g.nome} guarda este santuário (${fe}). Tem as mãos queimadas de vela e os olhos de quem não dorme.`, `"${k.c.saud()}"`], [
        oPaga('Deixar uma oferenda no altar', 1, 'oferta'),
        oTeste(`Rezar com ${g.nome}`, tp('religiao', k.cd[1]), 'reza', 'reza_f'),
        oIr('Perguntar sobre o lugar', 'conversa'),
        oTeste('Levar as oferendas quando ninguém estiver olhando', tp('furtividade', k.cd[1]), 'profana', 'pego', { okFx: [{ trevas: 1, em: 'ator' }] }),
        oFim('Seguir caminho')
      ], { retratos: ret(k, g) });
      const alvo = pista(k, 0.25);
      nos.conversa = no([k.c.lenda(), alvo ? `${g.nome} aponta para o horizonte. "Lá para aqueles lados fica ${nomeL(alvo)}. Ninguém volta de lá igual."` : `"${k.c.prov()}", diz ${g.nome}, e volta a cuidar das velas.`], [oPaga('Deixar uma oferenda antes de ir', 1, 'oferta'), oFim('Agradecer e seguir'), oFim('Perguntar se o guardião precisa de alguma coisa, e ouvir que não')], { fx: alvo ? [{ descobre: alvo }] : [{ xp: xpDe(k, 0.2) }] });
      nos.pego = no(`${g.nome} acorda com a mão de alguém no altar. Não grita. Só olha, e o olhar pesa mais que um grito.`, [oFim('Devolver tudo e ir embora com vergonha', [{ rep: rf, v: -1 }]), oIr(`Empurrar ${g.nome} e levar assim mesmo`, 'profana', [{ trevas: 1, em: 'ator' }])]);
    } else if (k.p.mod === 'abandonado') {
      nos.ini = no([chegada, `Ninguém cuida deste santuário (${fe}) há muito tempo. As oferendas apodreceram no altar, e entre as pedras há moedas verdes de azinhavre, deixadas por quem pedia alguma coisa.`], [
        oIr('Limpar o altar e acender velas novas', 'limpa', [{ dias: 0.5 }]),
        oTeste('Rezar no lugar abandonado', tp('religiao', k.cd[1]), 'reza', 'reza_f'),
        profanar,
        oFim('Deixar o santuário como está')
      ]);
      nos.limpa = adeus(k, ['Meio dia de trabalho: folhas podres para fora, pedras no lugar, velas acesas. Quando terminam, alguém do grupo percebe que está cantarolando uma reza que nunca aprendeu.'], [], { fx: bencao(k).concat(est(k, 'abencoado'), [{ rep: rf, v: 1 }, { xp: xpDe(k, 0.4) }]) });
    } else if (k.p.mod === 'doente') {
      const d = fixa(k, 3, 'peregrino doente', null, 'adulto');
      const alvo = pista(k, 0.3);
      nos.ini = no([chegada, `Deitad${gO(d.g)} ao pé do altar, ${d.nome} respira com um chiado de fole furado. Veio de longe para morrer perto da fé daqui (${fe}).`, '"Água", pede, e depois: "Não me deixem levantar depois."'], [
        oTeste('Tratar a doença', tp('medicina', k.cd[1]), 'salvo', 'piora'),
        oItem('Dar uma poção de cura', 'pocao', 'salvo'),
        oTeste(`Rezar com ${d.nome} até o fim`, tp('religiao', k.cd[0]), 'paz', 'paz'),
        oIr('Revistar a trouxa durante o delírio', 'trouxa', [{ trevas: 1, em: 'ator' }]),
        oFim('Seguir caminho')
      ], { retratos: ret(k, d) });
      nos.salvo = adeus(k, [`A febre cede de madrugada. ${d.nome} come um pedaço de pão e chora de vergonha por estar vivo.`, alvo ? `Antes de vocês partirem, conta onde fica ${nomeL(alvo)}, de onde veio fugido.` : 'Promete rezar por vocês. Promessa de pobre, mas promessa.'], [], { fx: [{ xp: xpDe(k, 0.6) }, { rep: 'povo', v: 1 }].concat(alvo ? [{ descobre: alvo }] : [], est(k, 'abencoado')) });
      nos.piora = no(`Não há o que fazer. ${d.nome} aperta a mão de quem tentou e pede de novo para não levantar depois.`, [oIr('Fazer o que ele pediu, quando chegar a hora', 'paz'), oFim('Ir embora antes que aconteça')]);
      nos.paz = adeus(k, [`${d.nome} morre perto do altar, com a mão na pedra. Vocês fazem o que se faz aqui: ${rito}.`, `${cap(gEle(d.g))} não levanta. É uma pequena vitória, e vocês aceitam.`], [], { fx: est(k, 'abencoado').concat([{ rep: rf, v: 1 }, { xp: xpDe(k, 0.3) }]) });
      nos.trouxa = adeus(k, `Na trouxa há umas moedas, um pente e uma carta para alguém que ${gEle(d.g)} nunca vai ver. As moedas vão com vocês.`, [], { fx: [{ ouro: premio(k, 0.3) }] });
    } else {
      const inim = inimigos(k, 'humanos', null, 1);
      nos.ini = no([chegada, `O santuário (${fe}) foi quebrado a pau. Há restos de fogueira no altar e garrafas vazias. Os que fizeram isso ainda estão por perto: ${descrever(inim)}, rindo, dividindo o que sobrou.`], [
        oLuta('Expulsá-los dali', inim, 'venceu', 'fugiu'),
        oTeste('Mandá-los embora no grito', tp('intimidacao', k.cd[1]), 'foram', 'venceu_n'),
        oIr('Sentar com eles e dividir o saque', 'junta', [{ trevas: 1, em: 'todos' }]),
        oFim('Não é problema de vocês')
      ], { retratos: retM(inim) });
      nos.venceu_n = no('Eles não vão. Um deles quebra uma garrafa e vem para cima.', [oLuta('Lutar', inim, 'venceu', 'fugiu'), oFim('Recuar')]);
      nos.venceu = no('Os profanadores ficam no chão, ao lado do que profanaram. Sobra o santuário, quebrado, e o trabalho de consertar.', [oIr('Consertar o altar e acender velas', 'conserta', [{ dias: 0.5 }]), oFim('Pegar o que eles tinham e seguir', achados(k, 0.5)), oFim('Deixar tudo como está')], { fx: [{ rep: rf, v: 1 }] });
      nos.foram = no('Eles juntam as coisas e vão embora resmungando, derrubando mais uma pedra pelo caminho.', [oIr('Consertar o altar e acender velas', 'conserta', [{ dias: 0.5 }]), oFim('Seguir caminho')]);
      nos.conserta = adeus(k, ['O altar fica torto, mas fica de pé. As velas pegam na primeira tentativa, o que todo mundo aqui considera um bom sinal.'], [], { fx: bencao(k).concat(est(k, 'abencoado'), [{ xp: xpDe(k, 0.5) }]) });
      nos.junta = adeus(k, 'Vinho roubado, moedas de oferenda e piadas sobre a fé dos outros. Ao amanhecer, vocês estão mais ricos e alguma coisa olha para vocês do altar quebrado.', [], { fx: est(k, 'profanado').concat([{ ouro: leva }, { rep: rf, v: -1 }]) });
      nos.fugiu = adeus(k, 'Vocês recuam sob pedradas e risadas.');
    }
    return cena(k.p.n, nos);
  }

  /* ================= Acampamento ================= */
  const FUGA = { brumafunda: 'dos mortos que saíram do charco', vale_putrido: 'da febre e das estacas do Império', terra_magra: 'da fome e do coletor', cinzal: 'do fogo que mudou de lugar', sahrim: 'do tributo de lembranças', durnhal: 'das minas, com a marca do Juramento queimada por cima', aelvarin: 'do Dízimo', planicie_rubra: 'da linha de frente', ermo_branco: 'do frio que entrou nas casas', mares_cinzentas: 'da lua nova', limiar: 'de alguma coisa que não sabem dizer' };
  function visitaAcampamento(k) {
    const m = k.p.mod, nos = {};
    const chegada = k.vis === 0 ? `${toque(k.reg)} ${k.p.n} aparece ${pk(ACHEGA)}.` : `Vocês voltam a ${k.p.n}.`;
    const L = fixa(k, 3, { refugiados: 'líder dos refugiados', peregrinos: pk(['romeira', 'romeiro']), desertores: 'sargento desertor', cacadores: 'caçador de cabeças', catadores: pk(['catadora', 'catador']) }[m] || 'líder', null, 'adulto');
    if (k.est === 'vazio') return null;
    if (k.est === 'sumiu' || k.est === 'sumiu_bom' || (k.est === 'aliado' && k.dias >= 6 && m !== 'catadores')) {
      const bom = k.est !== 'sumiu';
      const alvo = bom ? pista(k, 0.3) : null;
      nos.ini = no([chegada, 'O acampamento não está mais aqui. Sobraram cinzas frias, marcas de rodas e um cão que não quis ir junto.', bom ? `Numa pedra, alguém deixou um embrulho com o nome de vocês riscado a carvão.${alvo ? ` Dentro, um desenho tosco do caminho até ${nomeL(alvo)}.` : ''}` : `Na beira da trilha há covas novas, rasas, sem nome. ${L.nome} não está entre os vivos que partiram, ou está entre os que ficaram.`], [
        oFim(bom ? 'Abrir o embrulho e seguir' : 'Seguir caminho', bom ? [rac(2)].concat(alvo ? [{ descobre: alvo }] : []) : []),
        oFim(bom ? 'Deixar o embrulho para quem precisar mais' : 'Enterrar as covas mais fundo', bom ? [{ rep: 'povo', v: 1 }] : [{ rep: 'igreja', v: 1 }, { dias: 0.5 }]),
        oFim('Chamar o cão e ver se ele vem')
      ], { fx: est(k, 'vazio') });
      return cena(k.p.n, nos);
    }
    if (k.est === 'hostil') {
      const inim = inimigos(k, 'humanos');
      nos.ini = no([chegada, `O acampamento está de pé, e eles estavam esperando. ${L.nome} aparece na trilha com ${descrever(inim)}. "Achou que a gente ia esquecer?"`], [
        oLuta('Lutar', inim, 'venceu', 'fugiu'),
        oTeste('Tentar acalmar os ânimos', tp('persuasao', k.cd[2]), 'acalma', 'nao'),
        oPaga('Pagar pelo que fizeram', premio(k, 1.5), 'acalma'),
        oFim('Recuar antes que cheguem perto')
      ], { retratos: ret(k, L) });
      nos.nao = no('Ninguém ali quer conversa.', [oLuta('Lutar', inim, 'venceu', 'fugiu'), oFim('Correr')]);
      nos.venceu = adeus(k, 'Quando acaba, o acampamento é só lona rasgada e gente caída. Ninguém mais vai esperar vocês aqui.', [], { fx: est(k, 'vazio').concat(achados(k, 0.6)) });
      nos.acalma = adeus(k, `${L.nome} cospe no chão, mas guarda a arma. "Some daqui. E não volta."`, [], { fx: est(k, 'sumiu') });
      nos.fugiu = adeus(k, 'Vocês saem correndo, com gritos e flechas atrás.');
      return cena(k.p.n, nos);
    }
    if (k.est === 'aliado') {
      if (k.dias < 2) return null;
      nos.ini = no([chegada, `${L.nome} acena de longe e manda pôr mais água na panela. "${k.c.saud()}"`], [
        oIr('Sentar no fogo com eles', 'fogo', [{ cura: '1d6', em: 'todos' }]),
        m === 'catadores' ? oLoja('Ver o que tiraram dos mortos desta vez', 'vila') : oPaga('Trocar umas moedas por comida', 1, 'fogo', [rac(2)]),
        oFim('Acenar de volta e seguir')
      ], { retratos: ret(k, L) });
      nos.fogo = adeus(k, [`Conversa de fogo. ${k.c.estrada()}`, k.c.noite()]);
      return cena(k.p.n, nos);
    }
    /* primeira visita, por tipo */
    if (m === 'refugiados') {
      const nP = ri(12, 40), proc = pessoa(k, 'procurado', null, 'adulto'), imp = k.imp, rec = premio(k, 2);
      nos.ini = no([chegada, `São ${nP} pessoas fugindo ${FUGA[k.reg] || 'de alguma coisa'}. ${L.nome} fala por elas, com a voz de quem já pediu demais.`, '"Não queremos nada de vocês. Quer dizer: queremos tudo, mas não pedimos."'], [
        oItem('Dar uma ração de viagem', 'racao', 'deu', [{ rep: 'povo', v: 1 }]),
        oPaga('Dar dinheiro para a estrada', 2, 'deu', [{ rep: 'povo', v: 1 }]),
        oTeste('Mostrar o caminho mais seguro para longe daqui', tp('sobrevivencia', k.cd[1]), 'rota', 'rota_f'),
        oIr('Ouvir de onde vieram', 'conta'),
        oIr('Tomar o que eles têm de valor', 'rouba', [{ trevas: 2, em: 'lider' }]),
        oFim('Seguir caminho')
      ], { retratos: ret(k, L) });
      nos.deu = no('Não muda muito, e muda alguma coisa. As crianças comem primeiro, e ninguém briga.', [oItem('Dar mais uma ração', 'racao', 'deu2'), oFim('Desejar boa estrada'), oFim('Partir antes que peçam mais')], { fx: est(k, 'aliado').concat([{ xp: xpDe(k, 0.3) }]) });
      nos.deu2 = adeus(k, `${L.nome} segura a ração com as duas mãos e não diz nada. Vai lembrar de vocês, e vocês vão lembrar disso.`, [], { fx: [{ rep: 'povo', v: 1 }, { trevas: -1, em: 'lider' }] });
      nos.rota = adeus(k, 'Vocês desenham na terra o caminho por onde não passam patrulhas nem mortos. Eles decoram como quem decora reza.', [], { fx: est(k, 'aliado').concat([{ xp: xpDe(k, 0.4) }, { rep: 'povo', v: 1 }]) });
      nos.rota_f = adeus(k, 'Vocês dão o melhor conselho que têm, e não é bom. Eles agradecem assim mesmo.');
      nos.conta = no([`Contam da casa, do campo, dos que ficaram. E contam de ${proc.nome}, que viaja com eles e que tem a cabeça a prêmio: ${rec} po, oferecidos por ${imp.cobr.replace(/^um /, 'um tal ')}.`, `${proc.nome} escuta tudo sem levantar os olhos do fogo.`], [
        oIr(`Entregar ${proc.nome} e ficar com a recompensa`, 'entrega', [{ trevas: 2, em: 'lider' }]),
        oIr(`Avisar ${proc.nome} para fugir antes do amanhecer`, 'avisa'),
        oFim('Não é da conta de vocês')
      ], { retratos: ret(k, proc) });
      nos.entrega = adeus(k, [`${proc.nome} não resiste. Os outros refugiados olham vocês amarrarem as mãos ${gDele(proc.g)} e não dizem nada, porque não podem.`, 'Na manhã seguinte, o acampamento inteiro foi embora antes do sol.'], [], { fx: [{ ouro: rec }, { rep: 'povo', v: -2 }].concat(imp.f ? [{ rep: imp.f, v: 1 }] : [], est(k, 'sumiu')) });
      nos.avisa = adeus(k, `${proc.nome} some antes do amanhecer. ${L.nome} entende o que vocês fizeram e deixa um pedaço de pão a mais na tigela de cada um.`, [], { fx: est(k, 'aliado').concat([{ rep: 'povo', v: 1 }, rac(1)]) });
      nos.rouba = no(['Não é difícil. Ninguém ali tem força para impedir. Umas moedas costuradas em bainhas, uma panela, um anel de casamento.', 'Uma velha amaldiçoa vocês em voz baixa, com uma palavra que vocês não conhecem.'], [oFim('Partir com o saque'), oFim('Devolver o anel e partir com o resto'), oFim('Não olhar para ninguém')], { fx: est(k, 'sumiu').concat([{ ouro: premio(k, 0.8) }, { rep: 'povo', v: -2 }]) });
    } else if (m === 'peregrinos') {
      const fe = k.c.fe(), rf = FE_REP[k.reg] || 'povo', reliq = ch(0.5);
      const mortos = inimigos(k, 'mortos', null, 1);
      nos.ini = no([chegada, `Peregrinos a caminho de um santuário (${fe}), com os pés em sangue e os olhos em festa. ${L.nome} oferece um lugar perto do fogo.`, `"${k.c.saud()}"`], [
        oTeste('Rezar com eles', tp('religiao', k.cd[0]), 'reza', 'reza_f'),
        oIr('Oferecer-se para vigiar o acampamento à noite', 'noite'),
        oPaga('Comprar uma relíquia de um vendedor do grupo', 1, reliq ? 'reliq' : 'falsa'),
        oIr('Roubar as esmolas da caixa dos peregrinos', 'rouba', [{ trevas: 1, em: 'ator' }]),
        oFim('Seguir caminho')
      ], { retratos: ret(k, L) });
      nos.reza = adeus(k, 'As vozes deles são roucas e desafinadas, e por algum motivo isso deixa a reza mais forte.', [], { fx: bencao(k).concat(est(k, 'aliado'), [{ rep: rf, v: 1 }]) });
      nos.reza_f = adeus(k, 'Vocês não sabem as palavras e eles percebem. São gentis demais para dizer.');
      nos.noite = no('No meio da noite, alguma coisa anda em volta do acampamento, devagar, procurando o caminho.', [oLuta('Ir até o escuro e acabar com aquilo', mortos, 'noite_v', 'noite_f'), oTeste('Manter o fogo alto até o amanhecer', tp('sobrevivencia', k.cd[1]), 'noite_ok', 'noite_luta')], { retratos: retM(mortos) });
      nos.noite_luta = no('O fogo baixa por um instante, e é o bastante. Eles entram no círculo.', [oLuta('Lutar', mortos, 'noite_v', 'noite_f'), oFim('Fugir com os peregrinos', est(k, 'sumiu'))]);
      nos.noite_v = adeus(k, 'De manhã, os peregrinos rezam pelos mortos que vocês acabaram de matar de novo. Depois, dividem com vocês o pouco que têm.', [], { fx: est(k, 'aliado').concat([{ xp: xpDe(k, 0.6) }, { item: 'agua_benta' }, { rep: rf, v: 1 }]) });
      nos.noite_ok = adeus(k, 'O fogo dura a noite inteira, e o que estava no escuro desiste antes do sol. Os peregrinos acordam sem saber de nada.', [], { fx: est(k, 'aliado').concat([{ xp: xpDe(k, 0.3) }]) });
      nos.noite_f = adeus(k, 'Vocês recuam para o fogo. Os peregrinos fogem pela trilha no escuro, e nem todos chegam ao amanhecer.', [], { fx: est(k, 'sumiu') });
      nos.reliq = adeus(k, 'O frasco tem água benta de verdade, ou pelo menos água que alguém benzeu. É mais do que se esperava.', [], { fx: [{ item: 'agua_benta' }] });
      nos.falsa = adeus(k, 'A relíquia é um osso de galinha embrulhado num pano bonito. O vendedor jura que é de santo. Talvez a galinha fosse.');
      nos.rouba = adeus(k, 'A caixa das esmolas é leve, como tudo o que é de peregrino. Ninguém vê. Ou todo mundo vê e reza por vocês.', [], { fx: [{ ouro: premio(k, 0.3) }, { rep: rf, v: -1 }] });
    } else if (m === 'desertores') {
      const imp = k.imp, inim = inimigos(k, 'humanos'), alvo = pista(k, 0.3);
      nos.ini = no([chegada, `Cinco ou seis homens e mulheres com restos de uniforme, armas apontadas e nenhuma bandeira. ${L.nome} fala primeiro: "Se vieram pela recompensa, venham buscar."`], [
        oTeste('Mostrar as mãos vazias e pedir lugar no fogo', tp('persuasao', k.cd[1]), 'fogo', 'tenso'),
        oTeste('Fazê-los entregar as armas', tp('intimidacao', k.cd[2]), 'armas', 'tenso'),
        oLuta('Atacar e cobrar a recompensa', inim, 'cacada', 'fugiu', { fx: [{ trevas: 1, em: 'lider' }] }),
        oFim('Recuar devagar e seguir')
      ], { retratos: ret(k, L) });
      nos.fogo = no([`O fogo deles é pequeno e esconde a fumaça. Contam da Planície Rubra, dos mortos que voltam para a linha, dos oficiais que dormem longe. ${L.nome} pede só uma coisa: silêncio.`, alvo ? `Em troca, fala de ${nomeL(alvo)}, onde se esconderam no inverno.` : 'Em troca, divide o vinho.'], [
        oFim('Prometer silêncio', est(k, 'aliado').concat(alvo ? [{ descobre: alvo }] : [])),
        oFim('Avisar que há patrulhas por perto e que devem mudar de lugar', est(k, 'sumiu_bom').concat([{ rep: 'povo', v: 1 }])),
        oFim('Prometer silêncio, e não pretender cumprir', est(k, 'hostil').concat([{ trevas: 1, em: 'lider' }]))
      ]);
      nos.tenso = no('Ninguém gostou do tom. Uma besta é armada, devagar.', [oLuta('Lutar', inim, 'cacada', 'fugiu'), oFim('Recuar com as mãos para cima', est(k, 'hostil'))]);
      nos.armas = adeus(k, 'As armas caem no chão, uma a uma. Vocês levam as melhores. Nos olhos deles fica uma promessa que não é boa.', [], { fx: est(k, 'hostil').concat(achados(k, 0.4)) });
      nos.cacada = adeus(k, ['Quando acaba, há corpos de soldados sem bandeira na lama, e uma recompensa a cobrar de quem pagar.', 'Os dois que fugiram vão contar a história do jeito deles.'], [], { fx: est(k, 'hostil').concat([{ ouro: premio(k, 1.2) }].concat(imp.f ? [{ rep: imp.f, v: 1 }] : [])) });
      nos.fugiu = adeus(k, 'Vocês recuam para o mato. Eles não perseguem: guardam a flecha para depois.', [], { fx: est(k, 'hostil') });
    } else if (m === 'cacadores') {
      const p = pessoa(k, 'prisioneiro', null, ch(0.5) ? 'jovem' : 'adulto'), o = gO(p.g), ele = gEle(p.g);
      const inim = inimigos(k, null, [['capitao_bandido', 1], ['bandido', 3]]), preco = premio(k, 2), alvo = pista(k, 0.3);
      nos.ini = no([chegada, `${L.nome} limpa uma lâmina ao lado da jaula. Dentro dela, ${p.nome} está amarrad${o} e quiet${o}, com a cara inchada de pancada.`, `"Vale ${preco} po em ${k.reg === 'aelvarin' ? 'Coração-de-Seiva' : 'qualquer forte do Império'}", diz ${L.nome}. "Vivo vale mais. Por enquanto."`], [
        oPaga(`Comprar a liberdade de ${p.nome}`, preco, 'livre'),
        oTeste('Convencê-los de que pegaram a pessoa errada', tp('enganacao', k.cd[2]), 'livre', 'tenso'),
        oLuta('Soltar o preso à força', inim, 'luta_v', 'fugiu'),
        oIr('Oferecer-se para a próxima caçada deles', 'junta', [{ trevas: 1, em: 'todos' }]),
        oFim('Não se meter')
      ], { retratos: ret(k, L, p), extra: [{ se: { trevas: 3 }, txt: `${L.nome} olha demorado para um de vocês, como quem compara um rosto com um cartaz.` }] });
      nos.livre = adeus(k, [`${p.nome} sai da jaula sem acreditar. Antes de sumir no mato, ${ele} diz que deve a vida a vocês, e que paga as dívidas.`, alvo ? `E paga: conta como chegar a ${nomeL(alvo)}.` : 'Não diz como.'], [], { fx: est(k, 'aliado').concat([{ xp: xpDe(k, 0.5) }, { rep: 'povo', v: 1 }], alvo ? [{ descobre: alvo }] : []) });
      nos.tenso = no(`${L.nome} ri. "Bonita história. Agora vão embora, ou entram na jaula também."`, [oLuta('Lutar', inim, 'luta_v', 'fugiu'), oFim('Ir embora', [])]);
      nos.luta_v = adeus(k, [`A jaula abre com a chave do morto. ${p.nome} foge sem olhar para trás.`, 'Dois caçadores escaparam pelo mato. Gente desse ofício não esquece rosto.'], [], { fx: est(k, 'hostil').concat(achados(k, 0.7), [{ rep: 'povo', v: 1 }]) });
      nos.junta = adeus(k, [`Dois dias de caçada. O alvo é um velho que fugiu de uma mina, e não corre muito. ${L.nome} divide a recompensa direitinho, como entre colegas.`], [], { fx: est(k, 'aliado').concat([{ ouro: premio(k, 1) }, { dias: 2 }, { rep: 'povo', v: -1 }]) });
      nos.fugiu = adeus(k, 'Vocês recuam. A jaula continua fechada.');
    } else {
      const s = pessoa(k, 'soldado ferido', 'm', 'jovem'), alvo = pista(k, 0.3);
      nos.ini = no([chegada, `Os catadores vivem do que os mortos não usam mais. ${L.nome} vende de tudo: botas, cintos, dentes de ouro, armaduras com o furo ainda aberto.`, `Num canto, ${s.nome}, um soldado ferido, geme. Os catadores esperam ele morrer para tirar as botas.`], [
        oLoja('Ver as mercadorias', 'vila'),
        oPaga('Comprar rações tiradas de mochilas de mortos', 1, 'compra', [rac(3)]),
        oTeste(`Salvar ${s.nome}`, tp('medicina', k.cd[1]), 'salvo', 'morre'),
        oIr('Pagar para que esperem ele morrer em paz', 'espera'),
        oFim('Seguir caminho')
      ], { retratos: ret(k, L, s) });
      nos.compra = adeus(k, 'As rações têm manchas que vocês preferem não estudar. Comida é comida.', [], { fx: est(k, 'aliado') });
      nos.salvo = adeus(k, [`Torniquete, agulha, aguardente. ${s.nome} vai viver, e vai mancar. Os catadores resmungam pelas botas perdidas.`, alvo ? `Ele conta de ${nomeL(alvo)}, onde a companhia dele acampou antes do fim.` : 'Ele não tem nada para dar, a não ser o nome. Dá.'], [], { fx: est(k, 'aliado').concat([{ xp: xpDe(k, 0.5) }, { rep: 'povo', v: 1 }], alvo ? [{ descobre: alvo }] : []) });
      nos.morre = adeus(k, `Não dá. ${s.nome} morre segurando a mão de quem tentou. Os catadores esperam um tempo decente, e tiram as botas.`, [], { fx: est(k, 'aliado') });
      nos.espera = no(`${L.nome} aceita a moeda e manda os outros se afastarem. ${s.nome} morre olhando o céu, sem ninguém puxando as botas antes da hora.`, [oFim('Ficar até o fim'), oFim('Ir embora antes')], { fx: [{ ouro: -0.5 }, { rep: 'povo', v: 1 }].concat(est(k, 'aliado')) });
      nos.ini.op[3].se = { ouro: 0.5 }; nos.ini.op[3].mostrar = 'Falta dinheiro: 5 pp.';
    }
    return cena(k.p.n, nos);
  }

  /* ================= Cemitério ================= */
  function visitaCemiterio(k) {
    const m = k.p.mod, nos = {};
    const chegada = k.vis === 0 ? `${toque(k.reg)} ${k.p.n} aparece ${pk(ACHEGA)}.` : `Vocês voltam a ${k.p.n}.`;
    const mortos = inimigos(k, 'mortos');
    if (k.est === 'saqueado') {
      if (k.dias < 2) return null;
      nos.ini = no([chegada, 'As covas que foram abertas estão vazias. Os donos delas estão de pé entre as cruzes, esperando, como se soubessem quem ia voltar.'], [
        oLuta('Acabar com o que vocês ajudaram a acordar', mortos, 'calmo', 'fugiu'),
        oTeste('Devolver as coisas às covas e rezar', tp('religiao', k.cd[2]), 'calmo', 'fugiu_r'),
        oFim('Dar a volta pelo campo e não passar ali')
      ], { retratos: retM(mortos) });
      nos.fugiu_r = no('Os mortos não querem reza. Querem o que era deles.', [oLuta('Lutar', mortos, 'calmo', 'fugiu'), oFim('Fugir')]);
      nos.calmo = adeus(k, 'As covas são fechadas de novo, desta vez com pregos e com vergonha.', [], { fx: est(k, 'calmo').concat([{ xp: xpDe(k, 0.5) }]) });
      nos.fugiu = adeus(k, 'Vocês recuam por entre as cruzes, e os mortos não seguem além do muro. Ainda.');
      return cena(k.p.n, nos);
    }
    if (k.est === 'calmo') {
      if (k.dias < 10) return null;
      nos.ini = no([chegada, 'A terra de uma cova nova está revolvida de dentro para fora. O sossego daqui durou o que dura um sossego.'], [
        oLuta('Procurar o morto e acabar com ele', inimigos(k, 'mortos', null, 1), 'fim_v', 'fim_f'),
        oTeste('Pregar a cova antes que o resto acorde', tp('atletismo', k.cd[1]), 'fim_v', 'fim_f'),
        oFim('Deixar o cemitério para os coveiros')
      ]);
      nos.fim_v = adeus(k, 'O morto volta para a terra, com prego e reza. O cemitério fica quieto de novo.', [], { fx: [{ xp: xpDe(k, 0.4) }] });
      nos.fim_f = adeus(k, 'Vocês saem dali antes que a noite chegue inteira.');
      return cena(k.p.n, nos);
    }
    const cov = fixa(k, 4, pk(['coveiro', 'coveira']), null, 'velho');
    const alvo = pista(k, 0.25);
    if (m === 'coveiros') {
      nos.ini = no([chegada, `${cov.nome} e o ajudante cavam sem parar. Há mais mortos do que covas, e a noite está chegando. ${frase(k.c.mortos())}`, '"Se quiserem ajudar, peguem uma pá. Se não quiserem, saiam da frente."'], [
        oTeste('Ajudar a cavar e pregar antes da noite', tp('atletismo', k.cd[0], 'grupo'), 'cavou', 'noite'),
        oTeste('Rezar pelas covas novas', tp('religiao', k.cd[1]), 'reza', 'noite'),
        oLuta('Vigiar a noite com eles', mortos, 'vigia', 'fugiu'),
        oIr('Perguntar sobre os mortos daqui', 'conta'),
        oFim('Sair da frente')
      ], { retratos: ret(k, cov) });
      nos.cavou = adeus(k, `Mãos em bolha, costas em brasa, e todos os mortos no chão antes da lua. ${cov.nome} divide com vocês o pão e umas moedas da caixa da paróquia.`, [], { fx: est(k, 'calmo').concat([{ ouro: premio(k, 0.4) }, rac(1), { xp: xpDe(k, 0.4) }, { rep: 'igreja', v: 1 }]) });
      nos.reza = adeus(k, 'A reza não cava cova nenhuma, mas os mortos da noite ficam deitados. Os coveiros fingem que não ficaram impressionados.', [], { fx: est(k, 'calmo').concat([{ xp: xpDe(k, 0.3) }, { rep: 'igreja', v: 1 }]) });
      nos.noite = no('O sol some antes do serviço. Na última fila, um morto senta na beira da própria cova.', [oLuta('Lutar entre as covas', mortos, 'vigia', 'fugiu'), oFim('Largar a pá e correr')]);
      nos.vigia = adeus(k, `De manhã, ${cov.nome} conta os mortos e não falta nenhum. Paga o que prometeu e um pouco mais.`, [], { fx: est(k, 'calmo').concat([{ ouro: premio(k, 0.6) }, { xp: xpDe(k, 0.6) }]) });
      nos.conta = no([`"${k.c.prov()}", diz ${cov.nome}. Conta quem foi enterrado esta semana e de quê, e não há uma morte boa na lista.`, alvo ? `"E tem os de ${nomeL(alvo)}. Lá ninguém enterra ninguém."` : k.c.pequena()], [oIr('Pegar uma pá', 'cavou_t'), oFim('Agradecer e seguir')], { fx: alvo ? [{ descobre: alvo }] : [] });
      nos.cavou_t = no('A pá é pesada e a terra é pior.', [oTeste('Cavar até a noite', tp('atletismo', k.cd[0], 'grupo'), 'cavou', 'noite'), oFim('Desistir antes de começar')]);
      nos.fugiu = adeus(k, 'Vocês recuam até a estrada. Atrás, os coveiros batem com as pás no que levantou.');
    } else if (m === 'ladroes') {
      const lad = inimigos(k, null, [['bandido', 3]], 1);
      nos.ini = no([chegada, 'Dois homens e uma mulher cavam uma cova à luz de lanterna, com sacos ao lado. Dentro dos sacos, alguma coisa tilinta. Eles param quando veem vocês.', '"Tem para todo mundo", diz a mulher. "Os mortos não reclamam."'], [
        oLuta('Expulsá-los à força', lad, 'venceu', 'fugiu'),
        oTeste('Assustá-los para longe', tp('intimidacao', k.cd[1]), 'assusta', 'briga'),
        oIr('Ajudar a cavar e dividir o achado', 'junta', [{ trevas: 1, em: 'todos' }]),
        oFim('Fingir que não viu', est(k, 'saqueado'))
      ], { retratos: retM(lad) });
      nos.briga = no('A mulher cospe no chão. "Então tira, se for homem."', [oLuta('Lutar', lad, 'venceu', 'fugiu'), oFim('Ir embora', est(k, 'saqueado'))]);
      nos.venceu = no('Os ladrões ficam ao lado da cova que abriram. Os sacos deles estão cheios de anéis, dentes de ouro e fivelas.', [oFim('Devolver tudo às covas', est(k, 'calmo').concat([{ rep: 'igreja', v: 1 }, { xp: xpDe(k, 0.4) }])), oFim('Ficar com os sacos', est(k, 'saqueado').concat([{ ouro: premio(k, 0.9) }, { trevas: 1, em: 'lider' }])), oFim('Levar os sacos ao coveiro mais próximo', est(k, 'calmo').concat([{ rep: 'povo', v: 1 }]))]);
      nos.assusta = adeus(k, 'Eles largam as pás e correm, deixando os sacos. Vocês devolvem o que dá às covas certas.', [], { fx: est(k, 'calmo').concat([{ xp: xpDe(k, 0.3) }, { rep: 'igreja', v: 1 }]) });
      nos.junta = adeus(k, 'A noite inteira cavando. Anéis, fivelas, um dente de ouro. A mulher divide certinho. Os mortos, como ela disse, não reclamam. Por enquanto.', [], { fx: est(k, 'saqueado').concat([{ ouro: premio(k, 0.8) }, { rep: 'igreja', v: -1 }]) });
      nos.fugiu = adeus(k, 'Vocês saem do cemitério com os ladrões rindo atrás.', [], { fx: est(k, 'saqueado') });
    } else if (m === 'inquietos') {
      nos.ini = no([chegada, `Várias covas estão abertas de dentro para fora. Entre as cruzes, ${descrever(mortos)} andam em círculos, procurando o caminho de casa.`], [
        oLuta('Acabar com eles', mortos, 'venceu', 'fugiu'),
        oTeste('Rezar até que voltem a deitar', tp('religiao', k.cd[2]), 'reza', 'reza_f'),
        oTeste('Passar longe, em silêncio', tp('furtividade', k.cd[0], 'grupo'), 'passou', 'visto'),
        oFim('Dar meia-volta')
      ], { retratos: retM(mortos) });
      nos.venceu = adeus(k, 'Os mortos voltam ao chão, em pedaços. Vocês fecham as covas como dá, com pedras por cima.', [], { fx: est(k, 'calmo').concat([{ xp: xpDe(k, 0.5) }, { rep: 'igreja', v: 1 }]) });
      nos.reza = adeus(k, 'Um por um, eles param, olham para o céu e se deitam onde estão. Ninguém do grupo consegue explicar o que sentiu.', [], { fx: est(k, 'calmo').concat([{ xp: xpDe(k, 0.6) }, { rep: 'igreja', v: 1 }]) });
      nos.reza_f = no('A reza só chama a atenção deles. Todos viram a cabeça ao mesmo tempo.', [oLuta('Lutar', mortos, 'venceu', 'fugiu'), oFim('Correr')]);
      nos.passou = adeus(k, 'Vocês passam rente ao muro, e os mortos nem viram a cabeça.');
      nos.visto = no('Um galho estala. Uma cabeça vira.', [oLuta('Lutar', mortos, 'venceu', 'fugiu'), oFim('Correr')]);
      nos.fugiu = adeus(k, 'Vocês correm até perder o fôlego. Os mortos não saem do cemitério. Ainda.');
    } else {
      const v = fixa(k, 5, pk(['viúva', 'viúvo']), null, 'adulto'), morto = inimigos(k, null, [[k.nv >= 4 ? 'carnical' : 'inquieto', 1]], 1);
      nos.ini = no([chegada, `Uma família enterra alguém. ${v.nome} segura os pregos numa mão e o martelo na outra, e não tem coragem de usar nenhum dos dois.`, `${frase(k.c.mortos())} "Mas como se faz isso com quem a gente ama?"`], [
        oTeste('Pregar o morto com cuidado, no lugar da família', tp('religiao', k.cd[0]), 'pregou', 'acorda'),
        oIr('Ficar para o velório', 'velorio'),
        oPaga('Dar umas moedas para a cova ser mais funda', 1, 'moedas'),
        oFim('Deixar a família com a sua dor')
      ], { retratos: ret(k, v) });
      nos.pregou = adeus(k, `Vocês fazem o serviço com respeito, e rezam enquanto fazem. ${v.nome} agradece com comida embrulhada num pano de mesa.`, [], { fx: est(k, 'calmo').concat([rac(2), { rep: 'povo', v: 1 }, { xp: xpDe(k, 0.3) }]) });
      nos.velorio = no(['O velório é de vela, choro e aguardente. Lá pela meia-noite, alguém bate na tampa do caixão, de dentro.'], [oLuta('Abrir a tampa e acabar com aquilo', morto, 'pregou', 'fugiu'), oTeste('Rezar até as batidas pararem', tp('religiao', k.cd[1]), 'pregou', 'acorda')], { retratos: retM(morto) });
      nos.acorda = no('O morto senta no caixão. A família grita. Ninguém se mexe, a não ser vocês.', [oLuta('Lutar', morto, 'pregou', 'fugiu'), oFim('Fugir com a família')]);
      nos.moedas = adeus(k, `${v.nome} pega as moedas sem conseguir falar. A cova vai ser funda. Às vezes é o que dá para fazer.`, [], { fx: [{ rep: 'povo', v: 1 }] });
      nos.fugiu = adeus(k, 'Vocês fogem com a família pela estrada, e o morto fica sentado no caixão, esperando quem volte.');
    }
    return cena(k.p.n, nos);
  }

  /* ================= Campo de batalha ================= */
  function visitaCampo(k) {
    const nos = {};
    const chegada = k.vis === 0 ? `${toque(k.reg)} ${k.p.n} aparece ${pk(ACHEGA)}.` : `Vocês voltam a ${k.p.n}.`;
    const mortos = inimigos(k, 'mortos'), fortes = inimigos(k, 'mortos', null, 3);
    if (k.est === 'saqueado') {
      if (k.dias < 2) return null;
      nos.ini = no([chegada, 'Os corpos que vocês reviraram estão de pé, em fila, virados para o lado de onde vocês vieram. Um deles ainda segura o cinto que vocês deixaram cair.'], [oLuta('Lutar contra os que vocês roubaram', mortos, 'v', 'f'), oFim('Dar a volta pelo campo, de longe')], { retratos: retM(mortos) });
      nos.v = adeus(k, 'Eles caem de novo. Desta vez vocês empilham os corpos e põem fogo, por via das dúvidas.', [], { fx: est(k, 'limpo').concat([{ xp: xpDe(k, 0.6) }]) });
      nos.f = adeus(k, 'Vocês correm, e a fila de mortos fica olhando.');
      return cena(k.p.n, nos);
    }
    if (k.est === 'limpo' && k.dias < 12) return null;
    const novo = k.est === 'limpo' ? 'Houve outra batalha aqui desde a última vez. A terra mal teve tempo de beber o sangue antigo e já recebeu o novo. ' : '';
    const m = k.est === 'limpo' ? pk(['levantam', 'ferido', 'saque', 'estandarte']) : k.p.mod;
    if (m === 'levantam') {
      nos.ini = no([chegada, `${novo}Os mortos ainda estão onde caíram: dois exércitos misturados, com as mesmas feridas. O sol está baixo, e todo mundo sabe o que acontece aqui à noite.`], [
        oTeste('Saquear depressa, antes do anoitecer', tp('investigacao', k.cd[1]), 'saque', 'noite'),
        oIr('Juntar os corpos e queimar tudo', 'pira', [{ dias: 0.5 }]),
        oLuta('Esperar a noite e acabar com eles quando levantarem', mortos, 'v', 'f'),
        oFim('Sair dali antes do pôr do sol')
      ], { retratos: retM(mortos) });
      nos.saque = no('Bolsas, anéis, uma faca boa, um pão duro embrulhado em carta de amor. Quando vocês terminam, o primeiro morto mexe os dedos.', [oFim('Sair correndo com o que pegaram'), oFim('Deixar a carta em cima do dono')], { fx: est(k, 'saqueado').concat(achados(k, 0.8), [{ rep: 'igreja', v: -1 }]) });
      nos.noite = no('O sol some antes do serviço. Em volta de vocês, os mortos se sentam, um por um, e procuram as armas.', [oLuta('Lutar no meio deles', mortos, 'v', 'f'), oFim('Largar tudo e fugir')]);
      nos.pira = adeus(k, ['Meio dia arrastando corpos de dois exércitos para a mesma pilha. O fogo pega devagar e fede muito.', 'Ninguém vai levantar daqui. É pouco, mas é alguma coisa.'], [], { fx: est(k, 'limpo').concat([{ xp: xpDe(k, 0.5) }, { rep: 'povo', v: 1 }, { rep: 'igreja', v: 1 }]) });
      nos.v = adeus(k, 'Quando a lua sobe, os mortos estão no chão de novo, e vocês também, de cansaço. O que eles carregavam agora é de vocês.', [], { fx: est(k, 'limpo').concat(achados(k, 0.8), [{ xp: xpDe(k, 0.5) }]) });
      nos.f = adeus(k, 'Vocês fogem pela planície com passos atrás, e só param quando o dia clareia.');
    } else if (m === 'ferido') {
      const s = pessoa(k, 'soldado inimigo', null, 'jovem'), ele = gEle(s.g), o = gO(s.g), alvo = pista(k, 0.3);
      nos.ini = no([chegada, `${novo}O gemido vem de baixo de um cavalo morto. ${s.nome} tem a perna presa e a farda do lado que perdeu. Olha para vocês e não pede nada; já sabe como isso costuma acabar.`], [
        oTeste(`Tirar ${ele} dali e tratar a perna`, tp('medicina', k.cd[1]), 'salvo', 'morre'),
        oIr('Dar o golpe de misericórdia', 'golpe'),
        oIr('Revistar os bolsos antes de qualquer coisa', 'bolsos', [{ trevas: 1, em: 'ator' }]),
        oFim(`Deixar ${ele} para os corvos`, [{ trevas: 1, em: 'lider' }])
      ], { retratos: ret(k, s) });
      nos.salvo = adeus(k, [`Torniquete, tala, água. ${s.nome} vai mancar para sempre, mas vai. Antes de ir embora pela trilha, ${ele} diz o nome da mãe, para vocês saberem a quem devolver o corpo se der errado.`, alvo ? `E conta onde fica ${nomeL(alvo)}, por onde a companhia passou.` : ''].filter(Boolean), [], { fx: [{ xp: xpDe(k, 0.6) }, { rep: 'povo', v: 1 }].concat(alvo ? [{ descobre: alvo }] : []) });
      nos.morre = adeus(k, `Não dá. A perna está preta até a coxa. ${s.nome} morre segurando a mão de quem tentou, e não fica sozinh${o} no fim.`);
      nos.golpe = adeus(k, `Um golpe só, limpo. ${s.nome} fecha os olhos antes. Vocês enterram o corpo raso, com a espada fincada, como se faz aqui.`, [], { fx: [{ rep: 'igreja', v: 1 }] });
      nos.bolsos = adeus(k, `Umas moedas, um dado de osso, uma mecha de cabelo amarrada com fita. ${s.nome} assiste a tudo sem forças para impedir.`, [oFim(`Tratar a perna ${gDele(s.g)} depois, por vergonha`, [{ xp: xpDe(k, 0.3) }])], { fx: [{ ouro: premio(k, 0.3) }] });
    } else if (m === 'saque') {
      const cat = inimigos(k, 'humanos', null, 1);
      nos.ini = no([chegada, `${novo}Vultos curvados andam entre os mortos com sacos e alicates: ${descrever(cat)}. Arrancam dentes, botas e dedos com anel. Param quando veem vocês.`, '"Tem para todo mundo", diz um. "Ou não tem para ninguém."'], [
        oTeste('Negociar uma parte', tp('persuasao', k.cd[1]), 'parte', 'briga'),
        oLuta('Expulsá-los do campo', cat, 'v', 'f'),
        oIr('Saquear junto com eles', 'junto', [{ trevas: 1, em: 'todos' }]),
        oFim('Deixar os mortos para eles')
      ], { retratos: retM(cat) });
      nos.parte = adeus(k, 'Eles resmungam e dão uma parte, a pior. Mesmo a pior parte de um campo desses é muita coisa.', [], { fx: achados(k, 0.4) });
      nos.briga = no('Ninguém quer dividir.', [oLuta('Lutar', cat, 'v', 'f'), oFim('Ir embora')]);
      nos.v = no('Os catadores fogem ou ficam, e os que ficam fazem companhia aos outros mortos. O campo é de vocês.', [oFim('Pegar o que eles juntaram', achados(k, 0.8).concat(est(k, 'saqueado'))), oFim('Enterrar os mortos, em vez disso', est(k, 'limpo').concat([{ dias: 0.5 }, { rep: 'igreja', v: 1 }, { xp: xpDe(k, 0.4) }]))]);
      nos.junto = adeus(k, 'Um dia inteiro de dentes, botas e anéis. Ao fim, as mãos de vocês cheiram como as deles.', [], { fx: est(k, 'saqueado').concat(achados(k, 0.9), [{ rep: 'igreja', v: -1 }]) });
      nos.f = adeus(k, 'Vocês recuam. Os catadores voltam ao serviço como se nada tivesse acontecido.');
    } else {
      nos.ini = no([chegada, `${novo}No meio dos mortos, um estandarte continua de pé. Quem o segura é um porta-bandeira morto há dias, com a haste enfiada na terra e as mãos ainda fechadas nela.`, 'Ninguém tocou no estandarte. Os mortos em volta estão deitados em círculo, como guarda.'], [
        oLuta('Arrancar o estandarte', fortes, 'v', 'f'),
        oTeste('Rezar pelos caídos ao pé da bandeira', tp('religiao', k.cd[2]), 'reza', 'acorda'),
        oTeste('Ler as insígnias e entender quem eram', tp('historia', k.cd[1]), 'le', 'nada'),
        oFim('Deixar a bandeira onde está')
      ], { retratos: retM(fortes) });
      nos.v = adeus(k, ['O círculo se levanta para defender a bandeira e cai de novo, desta vez de vez. O estandarte sai da terra com um som de raiz arrancada.', 'Vale bom dinheiro para quem gosta de troféus, e mais ainda para quem quer esquecer de quem era.'], [], { fx: est(k, 'limpo').concat([{ ouro: premio(k, 1.5) }, { xp: xpDe(k, 0.8) }]) });
      nos.f = adeus(k, 'Os mortos não deixam vocês chegarem perto. Talvez estejam certos.');
      nos.reza = adeus(k, 'As mãos do porta-bandeira se abrem. O estandarte tomba devagar, e o círculo inteiro afunda um palmo na terra, como se finalmente pudesse deitar.', [], { fx: est(k, 'limpo').concat(bencao(k), [{ xp: xpDe(k, 0.6) }, { rep: 'igreja', v: 1 }]) });
      nos.acorda = no('A reza erra o tom. Os mortos do círculo viram a cabeça, todos ao mesmo tempo.', [oLuta('Lutar', fortes, 'v', 'f'), oFim('Recuar devagar')]);
      nos.le = adeus(k, [`As insígnias contam uma companhia inteira mandada para a morte por uma ordem que chegou atrasada. ${k.c.lenda()}`], [], { fx: [{ xp: xpDe(k, 0.4) }] });
      nos.nada = adeus(k, 'As insígnias estão gastas demais. São mortos de alguém, e é tudo o que dá para saber.');
    }
    return cena(k.p.n, nos);
  }

  /* ================= Forca ================= */
  const CRIMES = ['roubar pão do celeiro do senhor', 'esconder o filho da lista do tributo', 'chamar o coletor de ladrão em voz alta', 'enterrar a mãe sem pregos', 'fugir de uma mina', 'dar abrigo a um desertor', 'rezar para a fé errada', 'matar o homem que matou a filha', 'faltar ao Juramento por um dia', 'vender remédio sem licença'];
  function visitaForca(k) {
    if (k.p.mod === 'limiar') return visitaLimiar(k);
    if (k.est && k.dias < 15) return null;
    const nos = {}, imp = k.imp;
    const chegada = k.vis === 0 ? `${toque(k.reg)} ${k.p.n} aparece ${pk(ACHEGA)}.` : `Vocês voltam a ${k.p.n}.`;
    const mods = ['fala', 'condenado', 'corda_nova', 'viuva'];
    const m = k.est ? mods[(mods.indexOf(k.p.mod) + k.ciclo + 1) % mods.length] : k.p.mod;
    const repImp = v => (imp.f ? [{ rep: imp.f, v }] : []);
    const crime = pk(CRIMES);
    const fecha = e => est(k, e).concat([ciclo(k)]);
    if (m === 'fala') {
      const e = pessoa(k, 'enforcado', 'm', 'adulto'), alvo = pista(k, 0.3), morto = inimigos(k, null, [['inquieto', 1]], 1);
      nos.ini = no([chegada, `${e.nome} está pendurado há semanas, com a língua preta e os olhos comidos. Quando vocês passam, a cabeça vira na corda. "Ei", diz. "Vocês aí. Tirem-me daqui."`], [
        oTeste('Perguntar por que foi enforcado', tp('intuicao', k.cd[1]), 'crime', 'mente'),
        oIr('Cortar a corda', 'corta'),
        oTeste('Dar descanso a ele com uma reza', tp('religiao', k.cd[1]), 'paz', 'nao'),
        oIr('Perguntar o que ele sabe do ermo', 'segredo'),
        oFim('Seguir sem responder')
      ], { retratos: ret(k, e) });
      nos.crime = no(`"Diz a placa que foi por ${crime}." Ele ri, e o riso sai pelo buraco do pescoço. Quem perguntou percebe que é verdade, e que ele faria de novo.`, [oIr('Cortar a corda assim mesmo', 'corta'), oTeste('Dar descanso a ele com uma reza', tp('religiao', k.cd[1]), 'paz', 'nao'), oFim('Deixar a lei como está')]);
      nos.mente = no('Ele conta três histórias diferentes, uma atrás da outra, e em nenhuma é culpado.', [oIr('Cortar a corda', 'corta'), oFim('Deixar ele balançando')]);
      nos.corta = no(`A corda cede e ${e.nome} cai de cara na lama. Levanta devagar, torto, com o pescoço comprido demais. Fica um tempo olhando para as mãos.`, [oLuta('Acabar com ele antes que ataque', morto, 'enterra', 'fogem'), oTeste('Convencê-lo a voltar para a terra', tp('persuasao', k.cd[2]), 'enterra', 'ataca')], { fx: repImp(-1) });
      nos.ataca = no('Ele não quer voltar para a terra. Quer o pescoço de alguém.', [oLuta('Lutar', morto, 'enterra', 'fogem'), oFim('Correr')]);
      nos.enterra = adeus(k, `Vocês enterram ${e.nome} ao pé da forca, com pregos e sem placa. Ninguém vai sentir falta da placa.`, [], { fx: fecha('enterrado').concat([{ xp: xpDe(k, 0.4) }]) });
      nos.fogem = adeus(k, 'Vocês recuam, e o enforcado fica sentado na lama, olhando a corda partida.', [], { fx: fecha('solto') });
      nos.paz = adeus(k, `No meio da reza, ${e.nome} fecha o que restou dos olhos e para de falar. Fica só um corpo na corda. É o que ele queria, no fim.`, [], { fx: fecha('calado').concat([{ xp: xpDe(k, 0.4) }, { rep: 'igreja', v: 1 }]) });
      nos.nao = adeus(k, '"Reza não corta corda", ele diz, e cospe um dente.');
      nos.segredo = no([alvo ? `"Daqui de cima eu vejo longe", diz. "Vejo ${nomeL(alvo)}. Corta a corda e eu digo como chegar."` : '"Daqui de cima eu vejo tudo e não vejo nada", diz. "Corta a corda e eu conto."'], [oIr('Cortar a corda em troca', 'corta', alvo ? [{ descobre: alvo }] : []), oTeste('Arrancar o segredo sem cortar nada', tp('intimidacao', k.cd[1]), 'fala_ok', 'nao')]);
      nos.fala_ok = adeus(k, alvo ? `Ele xinga, depois fala. ${nomeL(alvo)} fica no mapa, e o enforcado fica na corda.` : 'Ele xinga, depois fala, e o que fala não serve para nada.', [], { fx: alvo ? [{ descobre: alvo }] : [] });
    } else if (m === 'condenado') {
      const c = pessoa(k, 'condenado', null, ch(0.4) ? 'jovem' : 'adulto'), o = gO(c.g), ele = gEle(c.g);
      const guardas = inimigos(k, null, imp.f === 'ferro' ? imp.guarda : [['bandido', 2], ['capitao_bandido', 1]], 1), suborno = premio(k, 1.2), culpado = ch(0.4);
      nos.ini = no([chegada, `${c.nome} está numa gaiola de ferro ao pé da forca, esperando o carrasco voltar com a corda. ${cap(descrever(guardas))} jogam dados ao lado.`, `A placa diz o crime: ${crime}.`], [
        oLuta(`Soltar ${ele} à força`, guardas, 'solto', 'fogem', { fx: repImp(-1) }),
        oTeste('Convencer o carrasco a adiar', tp('persuasao', k.cd[2]), 'solto_p', 'recusa'),
        oPaga('Subornar os guardas', suborno, 'solto_p'),
        oTeste(`Olhar ${c.nome} nos olhos e saber se é culpad${o}`, tp('intuicao', k.cd[1]), culpado ? 'culpado' : 'inocente', 'duvida'),
        oFim('Não se meter com a justiça dos outros')
      ], { retratos: ret(k, c) });
      nos.culpado = no(`É culpad${o}, e não se arrepende. Vocês sabem disso do jeito que se sabe que vai chover.`, [oLuta('Soltar assim mesmo', guardas, 'solto', 'fogem', { fx: repImp(-1) }), oFim('Deixar a corda fazer o serviço'), oFim('Rezar por quem vai morrer, culpado ou não', [{ rep: 'igreja', v: 1 }])]);
      nos.inocente = no(`${cap(ele)} não fez o que a placa diz. Fez pior, talvez, ou fez nada, mas não aquilo.`, [oLuta('Soltar à força', guardas, 'solto', 'fogem', { fx: repImp(-1) }), oPaga('Subornar os guardas', suborno, 'solto_p'), oFim('Ir embora com isso na consciência', [{ trevas: 1, em: 'lider' }])]);
      nos.duvida = no('Não dá para saber. Nunca dá.', [oLuta('Soltar à força', guardas, 'solto', 'fogem', { fx: repImp(-1) }), oFim('Seguir caminho')]);
      nos.solto = adeus(k, [`A gaiola abre. ${c.nome} sai de joelhos e não consegue ficar de pé. Os guardas não vão contar a história do jeito que aconteceu.`], [], { fx: fecha('solto').concat([{ rep: 'povo', v: 1 }, { xp: xpDe(k, 0.5) }]) });
      nos.solto_p = adeus(k, `Os guardas olham para o outro lado. ${c.nome} some pela trilha antes que alguém mude de ideia.`, [], { fx: fecha('solto').concat([{ rep: 'povo', v: 1 }]) });
      nos.recusa = adeus(k, '"A lei não adia", diz o carrasco, e cospe ao lado das botas de vocês.');
      nos.fogem = adeus(k, 'Vocês recuam. A gaiola continua fechada, e o carrasco vem chegando com a corda.');
    } else if (m === 'corda_nova') {
      const c = pessoa(k, 'condenado', null, 'adulto'), guardas = inimigos(k, null, imp.f === 'ferro' ? imp.guarda : [['bandido', 3]], 1);
      nos.ini = no([chegada, `A forca tem corda nova, e uma placa pregada no poste: amanhã, ao meio-dia, ${c.nome}, por ${crime}.`, 'Em volta, ninguém. Só os corvos, que já sabem o horário.'], [
        oIr('Cortar a corda e quebrar o travessão', 'corta', repImp(-1)),
        oIr('Esperar para ver quem trazem', 'espera', [{ dias: 0.5 }]),
        oFim('Deixar a forca esperando')
      ]);
      nos.corta = adeus(k, 'O travessão cai com um estalo seco. Vão fazer outro, e vai demorar uma semana. Às vezes uma semana é uma vida.', [], { fx: fecha('solto').concat([{ rep: 'povo', v: 1 }]) });
      nos.espera = no(`Ao meio-dia, chegam ${descrever(guardas)} arrastando ${c.nome}, e atrás deles meia aldeia, para ver.`, [oLuta('Atacar a escolta', guardas, 'solto', 'fogem', { fx: repImp(-1) }), oTeste('Pedir clemência diante de todos', tp('persuasao', k.cd[2]), 'clemencia', 'enforca'), oIr('Assistir', 'enforca')], { retratos: ret(k, c) });
      nos.solto = adeus(k, `${c.nome} foge pela multidão, que abre caminho sem ninguém mandar.`, [], { fx: fecha('solto').concat([{ rep: 'povo', v: 2 }, { xp: xpDe(k, 0.5) }]) });
      nos.clemencia = adeus(k, 'A multidão murmura, o carrasco hesita, e o sargento decide que não vale a pena o tumulto. Hoje, não.', [], { fx: fecha('solto').concat([{ rep: 'povo', v: 1 }]) });
      nos.enforca = adeus(k, `A corda sobe. ${c.nome} esperneia um tempo que parece longo. A aldeia volta para casa em silêncio.`, [], { fx: fecha('calado') });
      nos.fogem = adeus(k, 'Vocês recuam, e a corda sobe sem vocês.', [], { fx: fecha('calado') });
    } else {
      const v = pessoa(k, 'viúva', 'f', 'adulto');
      nos.ini = no([chegada, `Três corpos balançam na forca. Embaixo, sentada numa pedra, ${v.nome} não tira os olhos do do meio. "É o meu", diz. "A lei manda deixar até os corvos terminarem. Eu quero enterrar o meu."`], [
        oTeste('Ajudá-la a descer o corpo', tp('atletismo', k.cd[0]), 'desce', 'cai'),
        oTeste('Vigiar a trilha enquanto ela faz o serviço', tp('furtividade', k.cd[1], 'grupo'), 'desce', 'pegos'),
        oPaga('Deixar umas moedas para o enterro', 1, 'moedas'),
        oFim('Dizer que a lei é a lei e seguir')
      ], { retratos: ret(k, v) });
      nos.desce = adeus(k, `O corpo desce devagar, nos braços de vocês. ${v.nome} o enterra ali mesmo, raso, com pregos que trouxe no bolso. Vai ser castigada se descobrirem. Ela sabe.`, [], { fx: fecha('enterrado').concat([{ rep: 'povo', v: 1 }, { xp: xpDe(k, 0.3) }], repImp(-1)) });
      nos.cai = no('A corda corta antes da hora e o corpo cai no chão com um barulho que ela nunca vai esquecer.', [oIr('Ajudar a enterrar assim mesmo', 'desce'), oFim('Pedir desculpas e ir embora')]);
      nos.pegos = no('Uma patrulha aparece na curva antes do serviço acabar.', [oLuta('Lutar', inimigos(k, null, imp.guarda, 1), 'desce', 'fogem', { fx: repImp(-1) }), oFim('Fugir e deixar a viúva explicar', [{ trevas: 1, em: 'lider' }])]);
      nos.moedas = adeus(k, `${v.nome} pega as moedas sem agradecer. Não é o que ela queria. É o que vocês deram.`, [], { fx: [{ rep: 'povo', v: 1 }] });
      nos.fogem = adeus(k, 'Vocês fogem. A viúva fica sentada na pedra.');
    }
    return cena(k.p.n, nos);
  }

  /* ================= Poço ================= */
  function visitaPoco(k) {
    if (k.p.mod === 'limiar') return visitaLimiar(k);
    const nos = {};
    const chegada = k.vis === 0 ? `${toque(k.reg)} ${k.p.n} aparece ${pk(ACHEGA)}.` : `Vocês voltam a ${k.p.n}.`;
    if (k.est === 'seco') return null;
    if (k.est === 'limpo') {
      if (k.dias < 3) return null;
      nos.ini = no([chegada, 'A água sobe fria e limpa. Neste mundo, isso é quase um milagre.'], [oFim('Beber e encher os odres', [{ cura: '1d4', em: 'todos' }]), oFim('Lavar o rosto e seguir')]);
      return cena(k.p.n, nos);
    }
    const m = k.p.mod;
    if (m === 'fundo') {
      const bicho = inimigos(k, 'mortos', [[k.nv >= 4 ? 'carnical' : 'inquieto', 2]], 1), tem = ch(0.5);
      nos.ini = no([chegada, 'O poço foi tapado com tábuas grossas e pregos de caixão. Na madeira, alguém riscou com faca: NÃO ABRAM. Por baixo, a água faz um barulho que não é de água.'], [
        oTeste('Arrancar as tábuas e descer pela corda', tp('atletismo', k.cd[1]), tem ? 'achado' : 'bicho', 'queda'),
        oIr('Jogar uma pedra e escutar', 'escuta'),
        oFim('Respeitar o aviso')
      ]);
      nos.escuta = no('A pedra demora a cair. Quando cai, alguma coisa lá embaixo para de se mexer, e depois começa a subir.', [oLuta('Esperar na borda, de arma na mão', bicho, 'v', 'f'), oFim('Ir embora depressa')], { retratos: retM(bicho) });
      nos.achado = adeus(k, 'No fundo, entre ossos de bicho, há um corpo de gente com uma bolsa de couro ainda amarrada no cinto. Foi jogado ali com o dinheiro. Alguém tinha pressa de esconder.', [], { fx: est(k, 'limpo').concat(achados(k, 0.8)) });
      nos.bicho = no('A corda balança. Lá embaixo, mãos cinzentas sobem pelas pedras, molhadas.', [oLuta('Lutar no fundo do poço', bicho, 'v', 'f'), oFim('Subir correndo')], { retratos: retM(bicho) });
      nos.queda = adeus(k, 'A corda escorrega e a descida vira queda até a água gelada. Subir de volta leva um tempo que parece a noite inteira.', [], { fx: [{ dano: '1d8', t: 'cont', em: 'ator' }] });
      nos.v = adeus(k, 'O que morava no poço não mora mais. Vocês pregam as tábuas de novo, mais fundo, e riscam um aviso melhor.', [], { fx: est(k, 'limpo').concat([{ xp: xpDe(k, 0.5) }]) });
      nos.f = adeus(k, 'Vocês correm. O que saiu do poço não segue para longe dele.');
    } else if (m === 'guardado') {
      const d = fixa(k, 6, 'dono do poço', 'm', 'velho');
      nos.ini = no([chegada, `${d.nome} e a família guardam o poço com forcados e fome. A água é a única coisa que eles têm, e cobram por ela.`, `"${k.c.saud()}", diz o velho, sem baixar o forcado.`], [
        oPaga('Pagar pela água do grupo', 0.2, 'agua', [{ cura: '1d4', em: 'todos' }]),
        oItem('Trocar uma ração por água', 'racao', 'troca'),
        oTeste('Beber de graça, na base do grito', tp('intimidacao', k.cd[1]), 'medo', 'briga', { okFx: [{ trevas: 1, em: 'ator' }] }),
        oFim('Seguir com sede')
      ], { retratos: ret(k, d) });
      nos.agua = adeus(k, 'A água é boa. O velho conta as moedas duas vezes e guarda no peito.');
      nos.troca = adeus(k, `A família divide a ração em cinco pedaços ali mesmo. ${d.nome} enche os odres de vocês até a boca e não cobra mais nada daqui para a frente.`, [], { fx: est(k, 'limpo').concat([{ cura: '1d4', em: 'todos' }, { rep: 'povo', v: 1 }]) });
      nos.medo = adeus(k, 'O forcado baixa. Vocês bebem enquanto as crianças olham de longe, com medo e com sede.', [], { fx: [{ cura: '1d4', em: 'todos' }, { rep: 'povo', v: -1 }] });
      nos.briga = no('O velho não baixa o forcado. Atrás dele, os filhos pegam pedras.', [oLuta('Tomar o poço à força', milicia(k), 'tomado', 'f', { fx: [{ trevas: 1, em: 'todos' }] }), oFim('Ir embora com sede')]);
      nos.tomado = adeus(k, 'O poço é de vocês, pelo tempo de encher os odres. A família assiste de longe, e alguém chora.', [], { fx: est(k, 'seco').concat([{ cura: '1d4', em: 'todos' }, { rep: 'povo', v: -2 }]) });
      nos.f = adeus(k, 'Vocês recuam com uma pedrada no ombro e a garganta seca.');
    } else if (m === 'responde') {
      const sombra = inimigos(k, null, [['sombra', 2]], 1), alvo = pista(k, 0.3);
      nos.ini = no([chegada, 'Quem fala na boca do poço ouve a resposta lá do fundo, um instante depois, com outra voz. Às vezes a voz diz coisas que ninguém falou.'], [
        oPaga('Jogar uma moeda e fazer um pedido', 0.1, 'pedido', alvo ? [{ descobre: alvo }] : [{ cond: 'abencoado', em: 'todos' }]),
        oTeste('Escutar com cuidado o que as vozes dizem', tp('intuicao', k.cd[1]), 'escuta', 'susto'),
        oIr('Descer para ver de onde vem a voz', 'desce'),
        oFim('Não dizer nada e seguir')
      ]);
      nos.pedido = adeus(k, alvo ? `A moeda cai, e a voz lá de baixo diz um nome de lugar: ${nomeL(alvo)}. Depois ri.` : 'A moeda cai, e a voz lá de baixo agradece com a voz de alguém que vocês conheceram.');
      nos.escuta = adeus(k, [`As vozes falam de gente que caiu ali, de gente que foi jogada, de uma criança que nunca foi achada. No fim, uma delas diz: "${k.c.prov()}"`], [], { fx: [{ xp: xpDe(k, 0.3) }] });
      nos.susto = adeus(k, 'A voz lá de baixo diz o nome de quem escutava. Com carinho. Isso é o pior.', [], { fx: [{ cond: 'amedrontado', em: 'ator' }] });
      nos.desce = no('Lá embaixo não há água: há escuro, e o escuro se mexe.', [oLuta('Lutar no escuro', sombra, 'v', 'f'), oFim('Subir antes que ele chegue')], { retratos: retM(sombra) });
      nos.v = adeus(k, 'As sombras se desfazem como fumaça na chuva. A voz do poço fica calada.', [], { fx: est(k, 'limpo').concat([{ xp: xpDe(k, 0.6) }]) });
      nos.f = adeus(k, 'Vocês sobem a corda com as mãos sangrando. O poço ri.');
    } else {
      nos.ini = no([chegada, 'O cheiro vem antes. No fundo do poço, uma carniça inchada boia, e a água tem um brilho de óleo. Quem bebe daqui não sabe, ou não tem escolha.'], [
        oTeste('Tirar a carniça e limpar o poço', tp('atletismo', k.cd[0]), 'limpa', 'enjoo'),
        oTeste('Ferver a água antes de beber', tp('sobrevivencia', k.cd[0]), 'ferve', 'bebe'),
        oIr('Beber assim mesmo', 'bebe'),
        oFim('Seguir com sede')
      ]);
      nos.limpa = adeus(k, 'Meio dia de balde, corda e nojo. Depois, cal e pedra. Em poucos dias a água vai voltar a ser água.', [], { fx: est(k, 'limpo').concat([{ dias: 0.5 }, { rep: 'povo', v: 1 }, { xp: xpDe(k, 0.3) }]) });
      nos.enjoo = adeus(k, 'O cheiro vence. Quem tentou vomita a alma na borda do poço.', [], { fx: [{ cond: 'envenenado', em: 'ator' }] });
      nos.ferve = adeus(k, 'Água fervida, amarga e quente, mas que não mata. Os odres ficam cheios.', [], { fx: [{ cura: '1d4', em: 'todos' }] });
      nos.bebe = no('A água desce como ferrugem. O estômago reclama na hora.', [oTeste('Aguentar firme', ts('con', k.cd[1], 'todos'), 'aguenta', 'aguenta', { falhaFx: [{ cond: 'envenenado', em: 'ator' }] }), oFim('Cuspir tudo e seguir')]);
      nos.aguenta = adeus(k, 'Quem aguentou aguentou. Quem não aguentou vai passar o dia atrás das moitas.');
    }
    return cena(k.p.n, nos);
  }

  /* ================= Moinho ================= */
  function visitaMoinho(k) {
    const nos = {}, imp = k.imp;
    const chegada = k.vis === 0 ? `${toque(k.reg)} ${k.p.n} aparece ${pk(ACHEGA)}.` : `Vocês voltam a ${k.p.n}.`;
    const mo = fixa(k, 7, 'moleiro', 'm', 'velho');
    if (k.est === 'queimado' || k.est === 'denunciado') return null;
    if (k.est === 'livre') {
      if (k.dias < 6) return null;
      nos.ini = no([chegada, `${mo.nome} vem até a porta limpando as mãos de farinha. "Pão para quem salvou o moinho", diz, e não aceita moeda.`], [oFim('Aceitar o pão', [rac(2)]), oFim('Recusar: ele precisa mais'), oFim('Aceitar e deixar uma moeda escondida no saco', [{ ouro: -0.5 }], { se: { ouro: 0.5 } })]);
      return cena(k.p.n, nos);
    }
    const m = k.p.mod, repImp = v => (imp.f ? [{ rep: imp.f, v }] : []);
    if (m === 'ossos') {
      nos.ini = no([chegada, `O moinho mói dia e noite, e não há trigo nos campos em volta. ${mo.nome} vende pão branco e barato, e a fila na porta é de gente magra.`, 'O pão é bom. Bom demais para a terra que tem.'], [
        oPaga('Comprar pão', 0.3, 'pao', [rac(2)]),
        oTeste('Perguntar de onde vem a farinha', tp('intuicao', k.cd[1]), 'verdade', 'mentira'),
        oTeste('Entrar no moinho e ver a mó', tp('furtividade', k.cd[0]), 'verdade', 'pego'),
        oFim('Seguir caminho')
      ], { retratos: ret(k, mo) });
      nos.pao = adeus(k, 'O pão é macio e tem um gosto que vocês não conseguem nomear. Comem assim mesmo.');
      nos.mentira = adeus(k, `"Do norte", diz ${mo.nome}. "Trazem de carroça." Não há marca de carroça nenhuma na trilha.`);
      nos.pego = no(`${mo.nome} pega vocês na porta dos fundos. Não grita. Só fecha a porta devagar.`, [oIr('Empurrar a porta e ver assim mesmo', 'verdade'), oFim('Ir embora')]);
      nos.verdade = no([`Dentro, ao lado da mó, há sacos de ossos limpos. Os mortos do campo-santo, os da estrada, os que ninguém reclamou. ${mo.nome} mói tudo e mistura na farinha ruim.`, '"Os vivos comem", diz ele. "Os mortos não precisam mais."'], [
        oIr('Contar à gente da fila', 'conta'),
        oIr('Pôr fogo no moinho', 'fogo', [{ trevas: 1, em: 'ator' }]),
        oFim('Comprar pão e não pensar mais nisso', [{ ouro: -0.3 }, rac(2)], { se: { ouro: 0.3 } }),
        oFim('Ir embora calado')
      ]);
      nos.conta = adeus(k, 'A fila escuta. Uns vomitam, uns choram, e a maioria continua na fila. A fome escuta pior que os outros.', [], { fx: est(k, 'denunciado').concat([{ rep: 'povo', v: 1 }]) });
      nos.fogo = adeus(k, 'O moinho queima depressa, com farinha e ossos. A fila assiste em silêncio. Amanhã ela vai estar com fome, e vai lembrar de vocês.', [], { fx: est(k, 'queimado').concat([{ rep: 'povo', v: -1 }, { rep: 'igreja', v: 1 }]) });
    } else if (m === 'assombrado') {
      const sombra = inimigos(k, null, [[k.nv >= 4 ? 'espectro' : 'sombra', 2]], 1);
      nos.ini = no([chegada, 'As velas giram sem vento, rangendo. A porta está aberta, e lá dentro a mó gira sozinha, moendo nada. Às vezes, entre um rangido e outro, alguém canta.'], [
        oLuta('Entrar e enfrentar o que mora ali', sombra, 'v', 'f'),
        oTeste('Rezar na soleira até a mó parar', tp('religiao', k.cd[2]), 'paz', 'acorda'),
        oTeste('Descobrir quem morreu aqui', tp('investigacao', k.cd[1]), 'quem', 'nada'),
        oFim('Deixar o moinho girar')
      ], { retratos: retM(sombra) });
      nos.quem = no(`Nas tábuas do chão, riscos de unha e um nome. ${mo.nome}, o moleiro, morreu de fome trancado por dentro, no ano em que o coletor levou até a semente.`, [oTeste('Rezar pelo nome dele', tp('religiao', k.cd[1]), 'paz', 'acorda'), oLuta('Enfrentar o que restou dele', sombra, 'v', 'f')]);
      nos.nada = adeus(k, 'Poeira, farinha velha e rangido. O que está ali não quer ser entendido.');
      nos.acorda = no('A cantoria para. A mó para. E então tudo vem para cima de vocês de uma vez.', [oLuta('Lutar', sombra, 'v', 'f'), oFim('Correr')]);
      nos.v = adeus(k, 'O moinho para de girar. Pela primeira vez em anos, as velas ficam quietas no ar parado.', [], { fx: est(k, 'livre').concat([{ xp: xpDe(k, 0.6) }]) });
      nos.paz = adeus(k, 'A mó vai devagar, devagar, e para. A cantoria vira um suspiro. O vento volta a ser o único a mexer nas velas.', [], { fx: est(k, 'livre').concat([{ xp: xpDe(k, 0.6) }, { rep: 'igreja', v: 1 }]) });
      nos.f = adeus(k, 'Vocês saem tropeçando, e a mó volta a girar atrás.');
    } else if (m === 'grao') {
      nos.ini = no([chegada, `${mo.nome} esconde sacos de grão debaixo do assoalho, longe dos olhos de ${imp.cobr.replace(/^um |^uma /, 'qualquer ')}. Quando vê vocês, sua frio.`, '"Vocês não viram nada", diz. "Por favor."'], [
        oTeste('Ajudar a esconder melhor os sacos', tp('atletismo', k.cd[0]), 'esconde', 'esconde'),
        oPaga('Comprar grão por baixo do pano', 0.5, 'compra', [rac(3)]),
        oIr('Denunciar o moleiro ao coletor', 'denuncia', [{ trevas: 1, em: 'lider' }]),
        oFim('Prometer silêncio e seguir', [{ rep: 'povo', v: 1 }])
      ], { retratos: ret(k, mo) });
      nos.esconde = adeus(k, 'Sacos no fundo falso, palha por cima, um rato morto para disfarçar o cheiro. Quando o coletor vier, vai achar um moinho pobre.', [], { fx: est(k, 'livre').concat([{ rep: 'povo', v: 1 }, { xp: xpDe(k, 0.3) }], repImp(-1)) });
      nos.compra = adeus(k, 'O grão é bom e o preço é honesto. Coisa rara, os dois juntos.');
      nos.denuncia = adeus(k, [`O coletor chega dois dias depois, com a escolta. Leva o grão, leva ${mo.nome}, e deixa uma moeda para quem avisou.`, 'Na aldeia mais perto, ninguém mais vai ter pão neste inverno.'], [], { fx: est(k, 'denunciado').concat([{ ouro: premio(k, 0.8) }, { rep: 'povo', v: -2 }], repImp(1)) });
    } else {
      const bando = inimigos(k, 'humanos');
      nos.ini = no([chegada, `O moinho foi tomado: ${descrever(bando)} comem e bebem lá dentro, e a família de ${mo.nome} está amarrada no depósito de grão.`], [
        oLuta('Invadir o moinho', bando, 'v', 'f'),
        oTeste('Entrar pelos fundos e soltar a família', tp('furtividade', k.cd[1], 'grupo'), 'solta', 'visto'),
        oTeste('Negociar com o bando', tp('persuasao', k.cd[2]), 'acordo', 'visto'),
        oFim('Seguir caminho')
      ], { retratos: retM(bando) });
      nos.visto = no('Um cavalo relincha. Lá dentro, as conversas param.', [oLuta('Lutar', bando, 'v', 'f'), oFim('Fugir')]);
      nos.solta = no(`A família sai pela janela dos fundos, em silêncio. ${mo.nome} aperta a mão de vocês e pede: "Agora tirem eles do meu moinho."`, [oLuta('Invadir o moinho', bando, 'v', 'f'), oFim('Levar a família para longe e deixar o moinho para lá', est(k, 'livre').concat([{ rep: 'povo', v: 1 }]))]);
      nos.acordo = adeus(k, 'O bando aceita ir embora com o que já comeu e uma promessa de que ninguém vai atrás. A família sai do depósito tremendo.', [], { fx: est(k, 'livre').concat([{ rep: 'povo', v: 1 }]) });
      nos.v = adeus(k, `O moinho volta a ser de ${mo.nome}. Ele varre o sangue do chão com a vassoura da farinha, sem dizer nada, e depois chora.`, [], { fx: est(k, 'livre').concat(achados(k, 0.6), [{ xp: xpDe(k, 0.5) }, { rep: 'povo', v: 1 }]) });
      nos.f = adeus(k, 'Vocês recuam. O bando ri lá dentro.');
    }
    return cena(k.p.n, nos);
  }

  /* ================= Ponte ================= */
  const SOB_PONTE = { ermo_branco: ['troll', 1], durnhal: ['ogro', 1], terra_magra: ['ogro', 1], planicie_rubra: ['ogro', 1], brumafunda: ['afogado', 2], vale_putrido: ['carnical', 2], mares_cinzentas: ['afogado', 2], aelvarin: ['arvore_desperta', 1], sahrim: ['escaravelho', 4], cinzal: ['gargula', 1] };
  function visitaPonte(k) {
    const nos = {}, imp = k.imp;
    const chegada = k.vis === 0 ? `${toque(k.reg)} ${k.p.n} aparece ${pk(ACHEGA)}.` : `Vocês voltam a ${k.p.n}.`;
    if (k.est === 'livre' || (k.est === 'pago' && k.dias < 5)) return null;
    const m = k.p.mod;
    if (m === 'pedagio') {
      const cob = inimigos(k, imp.f === 'ferro' ? null : 'humanos', imp.f === 'ferro' ? imp.guarda : null, 1), preco = Math.max(0.1, Math.round(k.n * 0.15 * 10) / 10);
      nos.ini = no([chegada, `Uma corrente atravessa a ponte, e do outro lado ${descrever(cob)} cobram passagem. Ninguém sabe em nome de quem.`], [
        oPaga('Pagar o pedágio', preco, 'pago'),
        oTeste('Negociar a passagem', tp('persuasao', k.cd[1]), 'passa', 'briga'),
        oLuta('Atravessar à força', cob, 'v', 'f'),
        oTeste('Atravessar o rio a nado mais abaixo', tp('atletismo', k.cd[1], 'todos'), 'nado', 'nado', { falhaFx: [{ dano: '1d6', t: 'cont', em: 'ator' }] }),
        oFim('Dar meia-volta')
      ], { retratos: retM(cob) });
      nos.pago = adeus(k, 'A corrente baixa. Os cobradores contam as moedas antes de vocês chegarem do outro lado.', [], { fx: est(k, 'pago') });
      nos.passa = adeus(k, 'Uma conversa sobre parentes em comum, uma mentira sobre um primo sargento, e a corrente baixa de graça.');
      nos.briga = no('"Paga ou volta", diz o maior deles.', [oPaga('Pagar', preco * 2, 'pago'), oLuta('Atravessar à força', cob, 'v', 'f'), oFim('Voltar por onde vieram')]);
      nos.v = adeus(k, 'A corrente vai para o rio, e os cobradores também. A ponte é de quem passa, por enquanto.', [], { fx: est(k, 'livre').concat(achados(k, 0.5), [{ rep: 'povo', v: 1 }]) });
      nos.f = adeus(k, 'Vocês recuam da ponte com flechas na água atrás.');
      nos.nado = adeus(k, 'A água é fria e a corrente puxa. Vocês saem do outro lado mais pesados, mais leves de fôlego, e inteiros.');
    } else if (m === 'debaixo') {
      const [bid, bq] = SOB_PONTE[k.reg] || ['ogro', 1];
      const bicho = orcar([[k.nv < 4 && bid === 'troll' ? 'urso_pardo' : bid, bq]], k, 2);
      const fala = ['troll', 'ogro'].includes(bicho[0][0]);
      nos.ini = no([chegada, fala ? `Debaixo da ponte mora ${descrever(bicho)}, entre ossos roídos. Quando vocês pisam na primeira tábua, ele fala com uma voz de pedra rolando: "Comida ou carne. Escolhe."` : `Debaixo da ponte há ossos roídos e um cheiro de covil. Alguma coisa se mexe ali: ${descrever(bicho)}.`], [
        oItem(fala ? 'Jogar uma ração para ele' : 'Jogar comida para distrair', 'racao', 'passa'),
        oPaga(fala ? 'Jogar moedas, que ele também come' : 'Atravessar correndo, largando moedas para trás', 0.5, 'passa'),
        oLuta('Lutar', bicho, 'v', 'f'),
        oTeste('Atravessar sem fazer barulho', tp('furtividade', k.cd[1], 'grupo'), 'quieto', 'acorda'),
        oFim('Procurar outro caminho', [{ dias: 0.5 }])
      ], { retratos: retM(bicho) });
      nos.passa = adeus(k, fala ? 'Ele mastiga com barulho e não olha mais para vocês. A ponte range, mas segura.' : 'Enquanto ele cuida da comida, vocês passam.', [], { fx: est(k, 'pago') });
      nos.quieto = adeus(k, 'Tábua por tábua, respiração presa. Lá embaixo, ele ronca.');
      nos.acorda = no('Uma tábua estala. O ronco para.', [oLuta('Lutar', bicho, 'v', 'f'), oFim('Correr para o outro lado')]);
      nos.v = adeus(k, 'O covil debaixo da ponte tem ossos de bicho, de gente e as coisas que a gente carregava.', [], { fx: est(k, 'livre').concat(achados(k, 0.9), [{ xp: xpDe(k, 0.5) }]) });
      nos.f = adeus(k, 'Vocês voltam pela margem, com o rugido atrás.');
    } else if (m === 'podre') {
      nos.ini = no([chegada, 'A ponte é de corda e tábua, sobre uma ravina tão funda que o fundo é só barulho de água. Metade das tábuas está podre. A outra metade, também, só que ainda não sabe.'], [
        oTeste('Atravessar com cuidado, um de cada vez', tp('acrobacia', k.cd[1], 'todos'), 'passou', 'passou', { falhaFx: [{ dano: '2d6', t: 'cont', em: 'ator' }] }),
        oIr('Consertar as tábuas antes de passar', 'conserta', [{ dias: 0.5 }]),
        oFim('Dar a volta pela ravina', [{ dias: 1 }])
      ]);
      nos.passou = adeus(k, 'Do outro lado, vocês contam quem chegou. Todo mundo chegou. Uns com mais arranhões que outros.');
      nos.conserta = adeus(k, 'Meio dia de corda nova e tábua arrancada de uma árvore morta. Quem vier depois vai passar sem saber a quem agradecer.', [], { fx: est(k, 'livre').concat([{ rep: 'povo', v: 1 }, { xp: xpDe(k, 0.3) }]) });
    } else {
      const afog = inimigos(k, null, [[['mares_cinzentas', 'brumafunda'].includes(k.reg) ? 'afogado' : 'inquieto', 3]], 1);
      nos.ini = no([chegada, 'Nos pilares da ponte há cordas amarradas que descem para a água escura. Na ponta de cada corda há alguém. Quando vocês pisam na ponte, as cordas esticam.'], [
        oLuta('Esperar que subam e acabar com eles', afog, 'v', 'f'),
        oTeste('Cortar as cordas e rezar pelos que estão embaixo', tp('religiao', k.cd[1]), 'reza', 'sobem'),
        oTeste('Atravessar depressa, antes que subam', tp('atletismo', k.cd[0], 'grupo'), 'passou', 'sobem'),
        oFim('Procurar outro caminho', [{ dias: 0.5 }])
      ], { retratos: retM(afog) });
      nos.sobem = no('Mãos brancas agarram as tábuas pelos lados. Eles sobem.', [oLuta('Lutar na ponte', afog, 'v', 'f'), oFim('Voltar correndo')]);
      nos.v = adeus(k, 'Os que subiram voltam para a água, desta vez sem corda. A ponte fica quieta.', [], { fx: est(k, 'livre').concat([{ xp: xpDe(k, 0.5) }]) });
      nos.reza = adeus(k, 'As cordas caem uma a uma, e o que estava amarrado afunda devagar, sem lutar. A água fica lisa.', [], { fx: est(k, 'livre').concat([{ xp: xpDe(k, 0.5) }, { rep: 'igreja', v: 1 }]) });
      nos.passou = adeus(k, 'Vocês chegam do outro lado com as cordas ainda esticando atrás.');
      nos.f = adeus(k, 'Vocês recuam da ponte, e as cordas afrouxam devagar.');
    }
    return cena(k.p.n, nos);
  }

  /* ================= Entradas de masmorra (caverna, ruína, torre, cripta) ================= */
  /* só a primeira chegada abre cena; depois, a tela do lugar mostra "Explorar" (o motor de masmorras faz o resto) */
  function visitaMasmorra(k) {
    if (!k.p.mas || k.est || k.vis > 0) return null;
    const nos = {}, m = k.p.mod, mas = k.p.mas, tipo = k.p.tipo;
    const chegada = `${toque(k.reg)} ${k.p.n} aparece ${pk(ACHEGA)}.`;
    const descer = () => oFim(`Descer agora: ${mas.n}`, [{ _int: 'ermos_descer', id: k.id }].concat(est(k, 'visto')));
    const depois = () => oFim('Acampar longe da entrada e decidir depois', est(k, 'visto'));
    const volta = () => oFim('Marcar o lugar e voltar outro dia', est(k, 'visto'));
    const fim3 = () => [descer(), depois(), volta()];
    const dentro = descrever(mas.inim[0] || [['inquieto', 2]]);
    const raio = tipo === 'torre' ? 0.12 : 0.08;
    const examinar = oTeste('Examinar a entrada antes de qualquer coisa', tp('percepcao', k.cd[1]), 'olhou', 'armadilha');
    nos.olhou = no(`Marcas no chão, restos de comida, um cheiro conhecido. Pelo que dá para ler na entrada, lá dentro há ${dentro}, pelo menos.`, fim3(), { fx: [{ xp: xpDe(k, 0.2) }] });
    nos.armadilha = no('Uma pedra solta, um fio esticado na altura do tornozelo, e um estalo seco. Alguém já tinha pensado em visitas.', fim3(), { fx: [{ dano: '1d6', t: 'perf', em: 'ator' }] });
    nos.ver = no('Lá de cima, o ermo inteiro se abre: trilhas, fumaças, telhados, o brilho de água parada. Vocês guardam o que dá na memória.', fim3(), { fx: [{ _int: 'ermos_ver', id: k.id, r: raio }, { xp: xpDe(k, 0.2) }] });
    nos.queda = no('A pedra cede no meio da subida. A queda é curta, e o chão é duro.', fim3(), { fx: [{ dano: '1d8', t: 'cont', em: 'ator' }] });
    nos.nada = no('Nada que ajude. A entrada continua ali, esperando.', fim3());
    let txt, extra = [];
    if (tipo === 'caverna') {
      if (m === 'fera') {
        const fera = inimigos(k, 'feras', null, 1);
        txt = 'A boca da caverna fede a bicho e a carne velha. Ossos roídos se espalham na entrada, alguns de gente. Lá dentro, algo grande respira.';
        extra = [oLuta('Atrair o bicho para fora com carne podre', fera, 'fora', 'fugiu')];
        nos.fora = no('A fera morre na luz, longe do covil. Lá dentro, o resto da toca está mais quieto agora.', fim3(), { fx: [{ xp: xpDe(k, 0.4) }] });
        nos.fugiu = no('Vocês recuam para longe da boca da caverna, e o bicho volta para dentro.', fim3());
      } else if (m === 'eremita') {
        const e = fixa(k, 8, 'eremita', null, 'velho');
        txt = `${e.nome} mora na entrada da caverna há tanto tempo que a barba encostou no chão. Diz que guarda a passagem, e não diz de quê. "${k.c.prov()}"`;
        extra = [oPaga('Pagar pelo conselho do eremita', 1, 'conselho'), oTeste(`Convencer ${e.nome} a falar de graça`, tp('persuasao', k.cd[1]), 'conselho', 'calado')];
        nos.conselho = no([`"Lá embaixo tem ${dentro}", diz ${e.nome}. "E tem pior no fundo. Não bebam a água das poças."`, `${cap(gEle(e.g))} dá a vocês um frasco de antídoto, sem explicar por quê.`], fim3(), { fx: [{ item: 'antidoto' }, { xp: xpDe(k, 0.2) }] });
        nos.calado = no(`${e.nome} fecha os olhos e não abre mais. Está vivo; só não está mais conversando.`, fim3());
      } else if (m === 'sobrevivente') {
        const s = pessoa(k, 'sobrevivente', null, 'adulto');
        txt = `Um rastro de sangue sai da caverna e termina em ${s.nome}, encostad${gO(s.g)} numa pedra, com a barriga aberta por garras.`;
        extra = [oTeste(`Tratar ${s.nome}`, tp('medicina', k.cd[1]), 'conta', 'morre')];
        nos.conta = no([`${s.nome} vai viver, se tiver sorte. Antes de dormir, conta o que viu lá dentro: ${dentro}, e uma câmara funda onde ninguém dos seus voltou.`], fim3(), { fx: [{ xp: xpDe(k, 0.4) }, { rep: 'povo', v: 1 }] });
        nos.morre = no(`${s.nome} morre antes de dizer o que tinha lá dentro. Os olhos dizem um pouco.`, fim3());
      } else {
        const bando = inimigos(k, 'humanos', null, 1);
        txt = 'Uma fumaça fina sai da caverna, com cheiro de carne assada. Alguém mora lá dentro, ou alguém está cozinhando alguém.';
        extra = [oTeste('Gritar um aviso para quem está lá dentro', tp('intimidacao', k.cd[1]), 'saem', 'emboscada')];
        nos.saem = no('Três vultos saem correndo pela outra boca da caverna, deixando o fogo aceso e a panela no fogo.', fim3(), { fx: [rac(2)] });
        nos.emboscada = no(`O grito é respondido com flechas. ${cap(descrever(bando))} saem de dentro, armados.`, [oLuta('Lutar na boca da caverna', bando, 'fora', 'fugiu'), oFim('Recuar e voltar outro dia', est(k, 'visto'))]);
        nos.fora = no('Os que saíram não voltam para dentro. A caverna espera, com o resto do que mora nela.', fim3(), { fx: achados(k, 0.4) });
        nos.fugiu = no('Vocês recuam para o mato, e ninguém segue.', fim3());
      }
    } else if (tipo === 'ruina') {
      if (m === 'solar') { txt = 'O solar caiu para dentro de si mesmo. Os brasões foram raspados de todas as paredes, com cuidado, como se alguém quisesse apagar uma família inteira. Uma escada desce para o porão.'; extra = [oTeste('Ler o que restou dos brasões', tp('historia', k.cd[1]), 'brasao', 'nada')]; nos.brasao = no(['Um nome aparece entre os riscos, e uma data. A família foi apagada por ordem de alguém que tinha esse poder.', k.c.lenda()], fim3(), { fx: [{ xp: xpDe(k, 0.3) }] }); }
      else if (m === 'templo') { txt = 'As colunas do templo estão de pé e o telhado não. Ninguém mais reza para o que era rezado aqui, e mesmo assim o altar está limpo.'; extra = [oTeste('Rezar no altar arruinado', tp('religiao', k.cd[1]), 'reza', 'nada')]; nos.reza = no('Uma paz fria desce sobre o grupo, de uma fé que vocês não conhecem.', fim3(), { fx: bencao(k) }); }
      else if (m === 'aldeia_queimada') { txt = 'Paredes pretas, vigas caídas, um poço entupido de pedras. No meio, um alçapão de porão que ninguém abriu desde o fogo.'; extra = [oIr('Ler os nomes riscados na borda do poço', 'nomes')]; nos.nomes = no('São dezenas de nomes, riscados com faca, de famílias inteiras. Alguém voltou para lembrar de todos, um por um.', fim3().concat([oFim('Rezar pelos nomes antes de ir', [{ rep: 'igreja', v: 1 }].concat(est(k, 'visto')))])); }
      else { txt = 'O fortim tem a paliçada caída e uma torre de vigia ainda de pé. A bandeira apodreceu no mastro, e a porta do depósito está aberta para o escuro.'; extra = [oTeste('Subir na torre do fortim e olhar o ermo', tp('atletismo', k.cd[1]), 'ver', 'queda')]; }
    } else if (tipo === 'torre') {
      extra = [oTeste('Subir por fora até o alto e olhar o ermo', tp('atletismo', k.cd[1]), 'ver', 'queda')];
      if (m === 'mago') { txt = 'A torre é estreita e escura, e as janelas acendem e apagam sozinhas, uma de cada vez, de baixo para cima. Ninguém sai, ninguém entra.'; extra.push(oTeste('Estudar o padrão das luzes', tp('arcanismo', k.cd[1]), 'arcano', 'nada')); nos.arcano = no('As luzes seguem um padrão de contagem, como alguém marcando dias. Quem fez isso ainda conta, lá dentro.', fim3(), { fx: [{ xp: xpDe(k, 0.4) }] }); }
      else if (m === 'sinos') { txt = 'É uma torre de sinos sem badalos. O vento passa pelas bocas de bronze e faz um barulho de choro, baixo e comprido.'; extra.push(oTeste('Tocar um dos sinos com a mão', ts('sab', k.cd[1], 'todos'), 'sino', 'sino', { falhaFx: [{ cond: 'amedrontado', em: 'ator' }] })); nos.sino = no('O bronze está quente. O choro para por um instante, e todos ouvem, ao mesmo tempo, um nome que ninguém disse.', fim3()); }
      else if (m === 'farol') { txt = 'O farol está apagado, como todos por aqui. A porta foi arrancada pelo mar, e a escada em espiral sobe para um escuro que cheira a sal e a lamparina.'; }
      else { txt = 'A atalaia foi abandonada às pressas: há uma panela no fogo apagado e botas ao pé das camas. A escada de dentro está meio caída.'; }
    } else {
      if (m === 'mina') { txt = 'Trilhos enferrujados descem para o escuro. Lá embaixo, picaretas batem num ritmo lento, e ninguém vivo trabalha numa mina abandonada.'; extra = [oTeste('Escutar as picaretas e contar quantos são', tp('percepcao', k.cd[0]), 'olhou', 'nada')]; }
      else if (m === 'fosso') { txt = 'O fosso de cal é largo como uma praça. A cal rachou, e por baixo dela a terra se mexe devagar, como quem dorme mal. Uma rampa de tábuas desce até o fundo.'; extra = [oTeste('Jogar cal nova nas rachaduras antes de descer', tp('sobrevivencia', k.cd[1]), 'cal', 'nada')]; nos.cal = no('A cal nova chia ao tocar a terra, e alguma coisa lá embaixo para de se mexer. Por um tempo.', fim3(), { fx: [{ xp: xpDe(k, 0.3) }] }); }
      else if (m === 'catacumba') { txt = 'Um monte de pedras esconde a entrada das catacumbas. Alguém tirou pedras recentemente, e alguém, depois, tentou pôr de volta.'; extra = [oTeste('Achar a passagem certa entre as pedras', tp('investigacao', k.cd[1]), 'olhou', 'armadilha')]; }
      else { txt = 'A porta de bronze da cripta ficou verde de tempo e está entreaberta. Sobre ela, uma inscrição gasta em letras de outro século.'; extra = [oTeste('Ler a inscrição da porta', tp('historia', k.cd[1]), 'inscricao', 'nada')]; nos.inscricao = no(['A inscrição pede que os vivos não entrem e que os mortos não saiam. Alguém riscou o "não" da segunda frase.', k.c.lenda()], fim3(), { fx: [{ xp: xpDe(k, 0.3) }] }); }
    }
    nos.ini = no([chegada, txt, `É ${mas.n.replace(/^(O|A|Os|As) /, m0 => m0.toLowerCase())}, e quem entra encontra, no mínimo, ${dentro}.`], [examinar].concat(extra, [descer(), depois()]), { retratos: retM(mas.inim[0]) });
    return cena(k.p.n, nos);
  }

  /* ================= O Limiar (só depois que ele se abre) ================= */
  function visitaLimiar(k) {
    if (k.vis > 0 && k.dias < 10) return null;
    const nos = {}, t = k.p.tipo;
    const fim3 = () => [oFim('Ir embora antes de esquecer mais'), oFim('Dizer o próprio nome em voz alta e partir'), oFim('Partir de mãos dadas com quem estiver ao lado')];
    if (t === 'aldeia') {
      nos.ini = no(['As casas estão de portas abertas, e em cada uma há gente sentada à mesa, diante de pratos vazios. Quando vocês entram, todos sorriem e chamam vocês por nomes que não são os de vocês.', '"Demoraram", diz uma mulher. "O jantar esfriou."'], [
        oTeste('Sentar à mesa com eles', ts('sab', k.cd[1], 'todos'), 'mesa', 'mesa', { falhaFx: [{ cond: 'esquecido', em: 'ator' }] }),
        oTeste('Perguntar os nomes deles e devolver um nome a cada um', tp('persuasao', k.cd[2]), 'nomes', 'ninguem'),
        oFim('Recuar devagar sem responder')
      ]);
      nos.mesa = no('A comida não existe, e mesmo assim vocês comem. Quando levantam, faltam pedaços da memória de alguém: um rosto, uma rua, uma canção.', fim3(), { fx: [{ xp: xpDe(k, 0.4) }] });
      nos.nomes = no('Ninguém lembra o próprio nome, então vocês dão nomes a todos, um por um. Alguns choram ao ouvir. Um deles sai pela porta e não volta, como se tivesse lembrado para onde ia.', fim3(), { fx: [{ trevas: -1, em: 'lider' }, { xp: xpDe(k, 0.6) }].concat(est(k, 'visto')) });
      nos.ninguem = no('Eles repetem os nomes que vocês dão, e esquecem logo depois. Continuam sorrindo.', fim3());
    } else if (t === 'poco') {
      nos.ini = no(['O poço não tem fundo, ou tem um fundo muito longe. As vozes que sobem dele têm sotaques de lugares que não existem mais, e uma delas chama alguém do grupo pelo nome de infância.'], [
        oTeste('Gritar o nome de um companheiro no poço, para ver o que volta', ts('sab', k.cd[1]), 'eco', 'esquece', { falhaFx: [{ cond: 'esquecido', em: 'ator' }] }),
        oTeste('Escutar as vozes com atenção', tp('intuicao', k.cd[1]), 'escuta', 'esquece'),
        oPaga('Jogar uma moeda, como se faz em qualquer poço', 0.1, 'moeda', [{ cond: 'abencoado', em: 'todos' }]),
        oFim('Não dizer nada perto da borda')
      ]);
      nos.eco = no('O nome volta inteiro, e com ele uma lembrança que o companheiro tinha perdido. Ele não diz qual. Sorri, só.', fim3(), { fx: [{ xp: xpDe(k, 0.4) }] });
      nos.escuta = no('As vozes contam como morreram, e ninguém morreu direito. No fim, uma delas pede: "Lembrem de nós." É o único pedido que vocês podem cumprir.', fim3(), { fx: [{ xp: xpDe(k, 0.5) }] });
      nos.esquece = no('O eco devolve outra coisa no lugar do que foi dito. Alguém do grupo esquece por um instante para que veio, e depois lembra, quase.', fim3());
      nos.moeda = no('A moeda não faz barulho ao cair. Uma mão invisível fecha os dedos de vocês, morna, e solta.', fim3());
    } else {
      nos.ini = no(['A forca não tem corda, e a madeira range com um peso que não está lá. Debaixo dela, a terra está afundada no formato de alguém de pé.'], [
        oTeste('Tocar o travessão', ts('car', k.cd[1]), 'toca', 'dor', { falhaFx: [{ dano: '2d6', t: 'psi', em: 'ator' }] }),
        oTeste('Rezar por quem quer que esteja ali', tp('religiao', k.cd[1]), 'reza', 'dor'),
        oFim('Passar longe da forca')
      ]);
      nos.toca = no('Por um instante, vocês sentem o peso: um corpo, uma corda, uma praça cheia. Depois, só a madeira fria.', fim3(), { fx: [{ xp: xpDe(k, 0.4) }] });
      nos.reza = no('O rangido para. A terra afundada se enche devagar, como se alguém tivesse finalmente sentado.', fim3(), { fx: [{ xp: xpDe(k, 0.5) }, { rep: 'igreja', v: 1 }].concat(est(k, 'visto')) });
      nos.dor = no('A cabeça lateja com uma lembrança que não é de vocês. Alguém, em algum lugar, foi enforcado pelo crime de outra pessoa.', fim3());
    }
    return cena(k.p.n, nos);
  }

  /* qual cena abrir em cada tipo */
  const VISITAS = { aldeia: visitaAldeia, santuario: visitaSantuario, acampamento: visitaAcampamento, cemiterio: visitaCemiterio, campo_batalha: visitaCampo, forca: visitaForca, poco: visitaPoco, moinho: visitaMoinho, ponte: visitaPonte, caverna: visitaMasmorra, ruina: visitaMasmorra, torre: visitaMasmorra, masmorra: visitaMasmorra };

  /* ================= A travessia pelo campo ================= */
  /* terreno ruim de cada região: teste, consequência e o que se perde contornando */
  const TERRENO_RUIM = {
    brumafunda: { t: 'O charco escondido', txt: 'O chão some debaixo das botas: um charco escondido sob o musgo, frio e fundo, que puxa as pernas para baixo.', te: 'atletismo', dano: ['1d6', 'cont'] },
    vale_putrido: { t: 'O brejo da febre', txt: 'A trilha atravessa um brejo de água verde e moscas. O ar arde nos olhos e na garganta, e tem gosto doce.', sv: 'con', cond: 'envenenado' },
    terra_magra: { t: 'O mar de capim', txt: 'Um mar de capim seco, alto como gente, sem trilha nem horizonte. Em algum lugar no meio dele, uma ravina espera.', te: 'percepcao', dano: ['1d8', 'cont'] },
    cinzal: { t: 'A crosta de cinza', txt: 'A crosta de cinza cede sobre brasas vivas. O cheiro de bota queimada sobe antes da dor.', sv: 'des', dano: ['2d6', 'fogo'] },
    sahrim: { t: 'O sol sobre o vidro', txt: 'O sol bate em cima e o vidro das dunas devolve por baixo. Não há sombra até onde a vista alcança, e a água dos odres está quente como sopa.', sv: 'con', dano: ['1d8', 'fogo'] },
    durnhal: { t: 'A encosta solta', txt: 'A encosta é de cascalho solto sobre pedra lisa. Um passo errado e a montanha leva vocês para baixo, inteiros ou não.', te: 'atletismo', dano: ['2d6', 'cont'] },
    aelvarin: { t: 'O mato que fecha', txt: 'O mato fecha atrás e na frente. Raízes agarram os tornozelos, e um pólen dourado e doce paira no ar, dando sono.', sv: 'con', cond: 'envenenado' },
    planicie_rubra: { t: 'As trincheiras velhas', txt: 'O capim vermelho esconde trincheiras velhas, estacas e arame enferrujado. Há ossos no fundo de cada buraco.', te: 'percepcao', dano: ['1d8', 'perf'] },
    ermo_branco: { t: 'A neve funda', txt: 'Neve até a cintura e um vento que corta a pele. O frio entra pelas costuras e não sai mais.', sv: 'con', dano: ['1d6', 'frio'] },
    mares_cinzentas: { t: 'A maré nas pedras', txt: 'A trilha da costa passa por pedras lisas, e a maré está subindo mais rápido do que deveria.', te: 'atletismo', dano: ['1d6', 'cont'] },
    limiar: { t: 'O chão que esquece', txt: 'O chão não lembra onde fica. Cada passo cai um pouco longe de onde deveria.', sv: 'sab', cond: 'esquecido' }
  };
  const TEMPESTADE = { brumafunda: 'Uma névoa grossa desce de uma vez, tão densa que ninguém enxerga a própria mão, e com ela vem uma chuva gelada.', vale_putrido: 'Uma chuva morna e grossa cai do céu amarelo, com cheiro de febre.', terra_magra: 'Uma tempestade de poeira se levanta no horizonte e vem rolando como uma parede marrom.', cinzal: 'O vento vira e traz uma chuva de cinza quente, com brasas pequenas que furam a roupa.', sahrim: 'Uma tempestade de areia cobre o sol. A areia canta alto, e o vidro das dunas corta como faca.', durnhal: 'Raios caem nos picos, e uma chuva de pedra miúda desce a montanha com o vento.', aelvarin: 'Uma tempestade de folhas e pólen sacode a floresta, e as árvores rangem como se falassem.', planicie_rubra: 'Uma tempestade de raios cai sobre a planície, e cada raio ilumina por um instante mortos de pé no campo.', ermo_branco: 'Uma nevasca vem do norte sem aviso. Em minutos, não há mais céu nem chão, só branco.', mares_cinzentas: 'O mar se levanta, e uma tempestade de sal e vento varre a costa.', limiar: 'Uma tempestade sem vento nem chuva: só um barulho de sino, cada vez mais perto.' };
  const BICHOS_TXT = ['Pegadas fundas na lama, de bicho grande, ainda com água dentro.', 'Um uivo responde a outro, e depois a outro, cada vez mais perto.', 'Uma carcaça de cervo aberta no meio da trilha, ainda quente.', 'Olhos brilham no mato, baixos demais para serem de gente.'];

  /* contexto de um acontecimento do campo (não há ponto: há a posição do grupo) */
  function contextoCampo(reg, info) {
    const L = LOCAIS[G.local] || {};
    const pos = { x: typeof L.x === 'number' ? L.x : 0.5, y: typeof L.y === 'number' ? L.y : 0.5 };
    let comarca = null, d = Infinity;
    for (const [id, m] of COMARCAS_DE(reg)) { const dd = Math.hypot(m.centro[0] - pos.x, m.centro[1] - pos.y); if (dd < d) { d = dd; comarca = id; } }
    const c = cultura(reg, comarca);
    const marco = c.marcos().map(mk => ({ mk, d: Math.hypot(mk.x - pos.x, mk.y - pos.y) })).filter(o => o.d < 0.08).sort((a, b) => a.d - b.d)[0];
    const perto = info && info.perto && LOCAIS[info.perto] && !G.descobertos[info.perto] && visivel(info.perto) ? info.perto : null;
    const k = { id: null, p: pos, reg, R: REGIOES[reg], nv: nvReg(reg), cd: CDS(reg), t: tier(reg), est: '', vis: 0, dias: 999, ciclo: 0, c, imp: impDe(reg), n: H.grupo().length || 1, marco: marco ? limpa(marco.mk.n) : '' };
    k.perto = perto || pista(k, 0.1);
    return k;
  }
  const abre = k => `${k.marco && ch(0.4) ? `Perto de ${k.marco}, longe de qualquer estrada. ` : ''}${toque(k.reg)}`;

  const CAMPO = [
    /* perder-se */
    { p: 2, f: k => {
      const nos = {};
      nos.ini = no([abre(k), 'A trilha de bicho que vocês seguiam acaba numa clareira sem saída, e as colinas em volta são todas iguais. Ninguém sabe dizer para que lado fica o rumo.'], [
        oTeste('Ler o terreno e achar o caminho', tp('sobrevivencia', k.cd[1], 'melhor'), 'achou', 'perdido'),
        oTeste('Esperar a noite e seguir as estrelas', tp('natureza', k.cd[1]), 'estrelas', 'perdido', { fx: [{ dias: 0.5 }] }),
        oIr('Voltar pelas próprias pegadas', 'volta', [{ dias: 0.5 }])
      ]);
      nos.achou = adeus(k, k.perto ? `Musgo, sol, a inclinação da água: o rumo aparece. E, no caminho, vocês avistam ${nomeL(k.perto)}.` : 'Musgo, sol, a inclinação da água: o rumo aparece, e vocês não perdem nada além do susto.', [], { fx: k.perto ? [{ descobre: k.perto }] : [] });
      nos.estrelas = adeus(k, 'As estrelas estão onde deviam, o que neste mundo já é muito. De manhã, vocês estão de novo no rumo.');
      nos.perdido = adeus(k, 'Vocês andam em círculos o dia inteiro e acordam no mesmo lugar de onde saíram. Um dia a mais de ermo.', [], { fx: [{ dias: 1 }] });
      nos.volta = adeus(k, 'As pegadas levam de volta à trilha certa. Meio dia perdido, mas perdido com segurança.');
      return { t: 'Perdidos no ermo', nos };
    } },
    /* terreno ruim da região */
    { p: 2, f: k => {
      const T = TERRENO_RUIM[k.reg] || TERRENO_RUIM.brumafunda, nos = {};
      const te = T.te ? tp(T.te, k.cd[1], 'todos') : ts(T.sv, k.cd[1], 'todos');
      const falhaFx = T.dano ? [{ dano: T.dano[0], t: T.dano[1], em: 'ator' }] : [{ cond: T.cond, em: 'ator' }];
      nos.ini = no([abre(k), T.txt], [
        oTeste('Atravessar assim mesmo, com cuidado', te, 'passou', 'passou', { falhaFx }),
        oIr('Contornar pelo caminho mais longo', 'contorna', [{ dias: 0.5 }]),
        oTeste('Procurar uma passagem melhor', tp('sobrevivencia', k.cd[1], 'melhor'), 'achou', 'nao')
      ]);
      nos.passou = adeus(k, 'Do outro lado, vocês param para contar quem chegou e como. Todo mundo chegou. Nem todo mundo inteiro.');
      nos.contorna = adeus(k, 'Meio dia a mais, mas os pés agradecem.');
      nos.achou = adeus(k, 'Uma passagem de bicho, mais firme e mais segura. Quem vive aqui sabe por onde se anda.');
      nos.nao = no('Não há passagem melhor. Só a pior e a mais longa.', [oTeste('Atravessar assim mesmo', te, 'passou', 'passou', { falhaFx }), oIr('Contornar', 'contorna', [{ dias: 0.5 }])]);
      return { t: T.t, nos };
    } },
    /* rastros */
    { p: 1.5, f: k => {
      const tipo = pk(['humanos', 'feras', 'mortos']);
      const inim = inimigos(k, tipo, null, 1), nos = {};
      const rastro = { humanos: 'Pegadas de botas, muitas, e marcas de algo pesado sendo arrastado.', feras: pk(BICHOS_TXT), mortos: 'Pegadas descalças, arrastadas, que não desviam de nada: passam por cima de espinhos, de pedras, de um riacho.' }[tipo];
      nos.ini = no([abre(k), rastro, 'O rastro é fresco.'], [
        oTeste('Seguir o rastro', tp('sobrevivencia', k.cd[1]), 'achou', 'emboscada'),
        oTeste('Apagar as próprias pegadas e desviar', tp('furtividade', k.cd[0], 'grupo'), 'desviou', 'emboscada'),
        oFim('Ignorar e seguir o rumo')
      ]);
      nos.achou = k.perto && tipo !== 'mortos'
        ? adeus(k, `O rastro leva até ${nomeL(k.perto)}. Quem passou por aqui ia para lá, ou vinha de lá.`, [], { fx: [{ descobre: k.perto }, { xp: xpDe(k, 0.2) }] })
        : no(`O rastro termina em ${descrever(inim)}, que ainda não viram vocês.`, [oLuta('Atacar primeiro', inim, 'v', 'f'), oFim('Recuar sem ser visto')], { retratos: retM(inim) });
      nos.emboscada = no(`Quem fez o rastro estava esperando: ${descrever(inim)}.`, [oLuta('Lutar', inim, 'v', 'f'), oFim('Correr')], { retratos: retM(inim) });
      nos.desviou = adeus(k, 'Vocês desviam por um bom pedaço. O que deixou o rastro nunca vai saber que vocês passaram.');
      nos.v = adeus(k, 'Depois, só vento e respiração. Vocês revistam o que dá e seguem.', [], { fx: achados(k, 0.3) });
      nos.f = adeus(k, 'Vocês correm até o rastro ficar para trás.');
      return { t: 'Rastros frescos', nos };
    } },
    /* fogueira apagada */
    { p: 1, f: k => {
      const nos = {}, dono = inimigos(k, 'humanos', null, 1), achou = pk(['racao', 'bilhete', 'corpo']);
      nos.ini = no([abre(k), 'Uma fogueira apagada, ainda morna, numa dobra do terreno. Quem acampou aqui saiu com pressa: há uma panela virada e marcas de botas para todo lado.'], [
        oTeste('Revirar o acampamento', tp('investigacao', k.cd[1]), achou, 'nada'),
        oIr('Esperar o dono voltar, escondidos', 'espera', [{ dias: 0.5 }]),
        oFim('Seguir caminho')
      ]);
      nos.racao = adeus(k, 'Debaixo de uma pedra, um embrulho de comida esquecido. Quem quer que fosse, vai passar fome hoje.', [], { fx: [rac(2)] });
      nos.bilhete = adeus(k, k.perto ? `Preso num galho, um bilhete com um desenho tosco do caminho até ${nomeL(k.perto)} e uma palavra: "esperem".` : 'Preso num galho, um bilhete: "Não voltem pelo mesmo caminho." Não diz para quem.', [], { fx: k.perto ? [{ descobre: k.perto }] : [] });
      nos.corpo = no('Atrás de uma moita, o dono da fogueira: morto, de costas, com a garganta aberta e os bolsos virados.', [oFim('Enterrar o morto', [{ rep: 'igreja', v: 1 }]), oFim('Pregar os tornozelos dele e seguir', [{ rep: 'igreja', v: 1 }]), oFim('Deixar para os corvos')]);
      nos.nada = adeus(k, 'Cinza, ossos de lebre e uma bota furada. Nada que valha.');
      nos.espera = no(`O dono volta ao anoitecer, e não vem sozinho: ${descrever(dono)}.`, [oTeste('Sair das sombras de mãos abertas', tp('persuasao', k.cd[1]), 'conversa', 'luta'), oLuta('Atacar de surpresa', dono, 'v', 'f', { fx: [{ trevas: 1, em: 'lider' }] }), oFim('Ficar escondido até eles dormirem e sair')], { retratos: retM(dono) });
      nos.conversa = adeus(k, [`São viajantes, como vocês, e estão com medo, como vocês. Dividem o fogo e uma história. ${k.c.estrada()}`], [], { fx: [{ xp: xpDe(k, 0.2) }] });
      nos.luta = no('Eles não esperam explicação.', [oLuta('Lutar', dono, 'v', 'f'), oFim('Correr')]);
      nos.v = adeus(k, 'A fogueira volta a ficar apagada, e agora tem mais gente em volta dela, deitada.', [], { fx: achados(k, 0.4) });
      nos.f = adeus(k, 'Vocês somem no escuro.');
      return { t: 'Uma fogueira apagada', nos };
    } },
    /* um morto recente */
    { p: 1.5, f: k => {
      const nos = {}, m = pessoa(k, 'morto', null, 'adulto'), levanta = inimigos(k, null, [['inquieto', 1]], 0);
      const causa = pk(['uma flecha nas costas', 'a garganta aberta de orelha a orelha', 'marcas de dentes que não são de bicho', 'nenhuma ferida, só os lábios azuis', 'a cabeça amassada por uma pedra']);
      nos.ini = no([abre(k), `No meio do capim, um morto de um dia: ${causa}. Pelas roupas, ${m.papel === 'morto' ? 'alguém da região' : m.papel}. Pelos dedos, morreu tentando segurar alguma coisa.`], [
        oTeste('Examinar como morreu', tp('medicina', k.cd[0]), 'examina', 'nada'),
        oIr('Revistar o corpo', 'revista'),
        oIr('Enterrar e pregar o morto', 'enterra', [{ dias: 0.5 }]),
        oFim('Deixar o morto onde está')
      ]);
      nos.examina = no(k.perto ? `Quem matou veio da direção de ${nomeL(k.perto)}, e voltou para lá: as pegadas dizem tudo.` : 'Morreu ontem à noite, e não de doença. Quem matou sabia o que fazia.', [oIr('Enterrar e pregar o morto', 'enterra', [{ dias: 0.5 }]), oIr('Revistar o corpo', 'revista'), oFim('Seguir caminho')], { fx: k.perto ? [{ descobre: k.perto }] : [] });
      nos.revista = no('Umas moedas, uma faca, um retrato pequeno pintado em madeira. Quando vocês viram o corpo, os dedos dele se mexem.', [oLuta('Acabar com ele antes que levante', levanta, 'v', 'f'), oFim('Sair dali com o que pegaram')], { fx: [{ ouro: premio(k, 0.3) }] });
      nos.enterra = adeus(k, `A cova é rasa, mas tem pregos. ${k.c.mortos()}`, [], { fx: [{ rep: 'igreja', v: 1 }, { xp: xpDe(k, 0.2) }] });
      nos.nada = adeus(k, 'Morto é morto. O como fica com ele.');
      nos.v = adeus(k, 'O morto volta a ser só morto. Desta vez vocês enterram, por via das dúvidas.', [], { fx: [{ rep: 'igreja', v: 1 }] });
      nos.f = adeus(k, 'Vocês correm, e o morto se senta no capim para ver vocês irem.');
      return { t: 'Um morto no capim', nos };
    } },
    /* animais */
    { p: 1.5, f: k => {
      const fera = inimigos(k, 'feras'), nos = {};
      nos.ini = no([abre(k), pk(BICHOS_TXT), `São ${descrever(fera)}, e estão com fome.`], [
        oLuta('Lutar', fera, 'v', 'f'),
        oTeste('Passar longe, contra o vento', tp('furtividade', k.cd[1], 'grupo'), 'passou', 'cerco'),
        oTeste('Afastar os bichos com fogo e barulho', tp('adestrar', k.cd[1]), 'passou', 'cerco'),
        oItem('Jogar comida para distrair e sair', 'racao', 'passou')
      ], { retratos: retM(fera) });
      nos.cerco = no('Os bichos fecham o círculo.', [oLuta('Lutar', fera, 'v', 'f'), oFim('Correr para a pedra mais alta e esperar', [{ dias: 0.5 }])]);
      nos.v = adeus(k, 'Carne fresca, mesmo que dura. Hoje se come.', [], { fx: [rac(ri(1, 2)), { xp: xpDe(k, 0.1) }] });
      nos.passou = adeus(k, 'Os bichos ficam para trás, uivando para outra coisa.');
      nos.f = adeus(k, 'Vocês fogem pela encosta, com os bichos desistindo um por um.');
      return { t: 'Bichos com fome', nos };
    } },
    /* mortos vagando */
    { p: 1.5, f: k => {
      const mortos = inimigos(k, 'mortos'), nos = {};
      nos.ini = no([abre(k), `No meio do campo, ${descrever(mortos)} andam sem rumo, de cabeça baixa, como quem procura uma coisa perdida no chão.`, pk(['Um deles ainda usa avental de cozinha.', 'Um deles carrega uma pá.', 'Um deles canta, sem voz.', 'Um deles tem pregos nos tornozelos, tortos.'])], [
        oLuta('Acabar com eles', mortos, 'v', 'f'),
        oTeste('Passar sem ser visto', tp('furtividade', k.cd[1], 'grupo'), 'passou', 'visto'),
        oTeste('Rezar para que deitem', tp('religiao', k.cd[2]), 'deitam', 'visto'),
        oFim('Dar uma volta grande', [{ dias: 0.5 }])
      ], { retratos: retM(mortos) });
      nos.visto = no('Uma cabeça vira. Depois todas.', [oLuta('Lutar', mortos, 'v', 'f'), oFim('Correr')]);
      nos.v = adeus(k, 'Eles caem e ficam. Vocês não têm tempo de enterrar, e isso pesa.', [], { fx: [{ xp: xpDe(k, 0.2) }] });
      nos.deitam = adeus(k, 'Um por um, eles param, ajoelham e deitam no capim, de bruços. Ninguém do grupo fala por um bom pedaço da caminhada.', [], { fx: [{ rep: 'igreja', v: 1 }, { xp: xpDe(k, 0.4) }] });
      nos.passou = adeus(k, 'Vocês passam rente, e os mortos continuam procurando o que perderam.');
      nos.f = adeus(k, 'Vocês correm, e os mortos não têm pressa.');
      return { t: 'Mortos no campo', nos };
    } },
    /* tempestade */
    { p: 1, f: k => {
      const nos = {};
      const dano = { ermo_branco: ['1d6', 'frio'], cinzal: ['1d6', 'fogo'], sahrim: ['1d6', 'cort'], planicie_rubra: ['1d8', 'raio'], durnhal: ['1d6', 'cont'] }[k.reg] || ['1d4', 'cont'];
      nos.ini = no([abre(k), TEMPESTADE[k.reg] || TEMPESTADE.brumafunda], [
        oTeste('Procurar abrigo', tp('sobrevivencia', k.cd[1], 'melhor'), 'abrigo', 'sem'),
        oTeste('Seguir em frente, juntos e amarrados', ts('con', k.cd[1], 'todos'), 'segue', 'segue', { falhaFx: [{ dano: dano[0], t: dano[1], em: 'ator' }] }),
        oIr('Cavar um buraco e esperar passar', 'espera', [{ dias: 0.5 }])
      ]);
      nos.abrigo = adeus(k, k.perto ? `Correndo do tempo, vocês acham abrigo onde não esperavam: ${nomeL(k.perto)}.` : 'Uma pedra grande, um barranco, uma árvore caída: abrigo de pobre, mas abrigo.', [], { fx: k.perto ? [{ descobre: k.perto }] : [] });
      nos.sem = no('Não há abrigo nenhum por perto.', [oTeste('Seguir em frente assim mesmo', ts('con', k.cd[1], 'todos'), 'segue', 'segue', { falhaFx: [{ dano: dano[0], t: dano[1], em: 'ator' }] }), oIr('Esperar encolhidos', 'espera', [{ dias: 0.5 }])]);
      nos.segue = adeus(k, 'Quando a tempestade passa, vocês estão mais longe e mais machucados. É a troca de sempre.');
      nos.espera = adeus(k, 'Meio dia encolhidos, de costas para o vento. Depois, o céu limpa como se nada tivesse acontecido.');
      return { t: 'A tempestade', nos };
    } },
    /* caçadores de cabeças */
    { p: 1, f: k => {
      const cac = inimigos(k, null, [['capitao_bandido', 1], ['bandido', 3]]), nos = {}, preco = premio(k, 1.5);
      nos.ini = no([abre(k), `Cavaleiros cortam o caminho de vocês: caçadores de cabeças, com cartazes enrolados no alforje. O chefe desenrola um e compara o desenho com o rosto de um de vocês, devagar.`], [
        oTeste('Mostrar que não é a mesma pessoa', tp('persuasao', k.cd[1]), 'erro', 'tenso'),
        oPaga('Pagar para eles procurarem em outro lugar', preco, 'pago'),
        oLuta('Lutar', cac, 'v', 'f'),
        oTeste('Mentir: "esse aí morreu na semana passada"', tp('enganacao', k.cd[2]), 'erro', 'tenso')
      ], { retratos: retM(cac), extra: [{ se: { trevas: 4 }, txt: 'O desenho é parecido demais. Talvez não seja coincidência; talvez seja só o rosto que a escuridão dá às pessoas.' }] });
      nos.erro = adeus(k, 'O chefe olha de novo, cospe e enrola o cartaz. "Parecido", diz. "Mas não vale a corda." E vão embora.');
      nos.tenso = no('"A gente leva e o juiz decide", diz o chefe.', [oLuta('Lutar', cac, 'v', 'f'), oPaga('Pagar', preco, 'pago'), oFim('Correr para o mato fechado, onde cavalo não entra')]);
      nos.pago = adeus(k, 'O dinheiro some no alforje, junto com o interesse deles.');
      nos.v = adeus(k, 'Os cartazes voam com o vento. Num deles, o rosto de alguém que vocês nunca viram, valendo mais do que vocês carregam.', [], { fx: achados(k, 0.6) });
      nos.f = adeus(k, 'Vocês fogem para o mato fechado, onde cavalo não entra.');
      return { t: 'Caçadores de cabeças', nos };
    } },
    /* pastor desconfiado */
    { p: 1, se: reg => !['cinzal', 'limiar'].includes(reg), f: k => {
      const ps = pessoa(k, pk(['pastor', 'pastora']), null, 'velho'), nos = {};
      nos.ini = no([abre(k), `${ps.nome} pastoreia meia dúzia de cabras magras e segura o cajado como quem segura uma lança. "${k.c.saud()}", diz, sem sorrir.`], [
        oTeste(`Ganhar a confiança de ${ps.nome}`, tp('persuasao', k.cd[0]), 'fala', 'cala'),
        oPaga('Comprar queijo e leite', 0.3, 'compra', [rac(2)]),
        oTeste('Exigir que diga o que sabe', tp('intimidacao', k.cd[0]), 'medo', 'cala', { okFx: [{ trevas: 1, em: 'ator' }] }),
        oFim('Acenar e seguir')
      ], { retratos: ret(k, ps) });
      nos.fala = adeus(k, [k.perto ? `${ps.nome} aponta com o cajado: "Lá fica ${nomeL(k.perto)}. Eu não vou. Vocês, não sei."` : `"${k.c.prov()}", diz ${ps.nome}, e é tudo o que sabe.`, k.c.conflito() || k.c.pequena()], [], { fx: k.perto ? [{ descobre: k.perto }] : [] });
      nos.compra = adeus(k, 'O queijo é duro e o leite, azedo. Melhor que a fome.');
      nos.medo = adeus(k, k.perto ? `${cap(gEle(ps.g))} fala depressa, com medo: ${nomeL(k.perto)}, por ali. Depois some com as cabras.` : `${cap(gEle(ps.g))} fala depressa, com medo, e não sabe nada que preste.`, [], { fx: k.perto ? [{ descobre: k.perto }] : [] });
      nos.cala = adeus(k, `${ps.nome} dá as costas e vai embora com as cabras. Não deve nada a forasteiro.`);
      return { t: 'Um pastor no caminho', nos };
    } },
    /* achar comida */
    { p: 1.5, f: k => {
      const nos = {}, n = ri(1, 3);
      nos.ini = no([abre(k), pk(['Há sinais de caça por aqui: tocas, fezes frescas, galhos roídos.', 'Uma moita de frutas escuras cresce numa cova antiga.', 'Um riacho raso, com peixes parados na sombra das pedras.', 'Raízes grossas, do tipo que se come se a fome deixar.'])], [
        oTeste('Caçar e colher o que der', tp('sobrevivencia', k.cd[1], 'melhor'), 'muito', 'pouco', { fx: [{ dias: 0.5 }] }),
        oTeste('Arriscar as frutas e as raízes', tp('natureza', k.cd[0]), 'fruta', 'veneno'),
        oFim('Não perder tempo')
      ]);
      nos.muito = adeus(k, 'Meio dia bem gasto: carne, peixe, raízes. A mochila pesa de um jeito bom.', [], { fx: [rac(n + 1)] });
      nos.pouco = adeus(k, 'Meio dia e quase nada: um peixe magro e um punhado de raízes.', [], { fx: [rac(1)] });
      nos.fruta = adeus(k, 'As frutas são boas, as raízes também. Ninguém morre.', [], { fx: [rac(n)] });
      nos.veneno = adeus(k, 'As frutas eram bonitas demais. Quem comeu primeiro passa a tarde dobrado.', [], { fx: [{ cond: 'envenenado', em: 'ator' }] });
      return { t: 'Comida no ermo', nos };
    } },
    /* água ruim */
    { p: 1, f: k => {
      const nos = {};
      nos.ini = no([abre(k), 'Os odres estão quase vazios, e a única água à vista é uma poça parada, com uma película de óleo e um cheiro de coisa morta.'], [
        oTeste('Ferver bem antes de beber', tp('sobrevivencia', k.cd[0], 'melhor'), 'ferve', 'bebe'),
        oTeste('Procurar uma fonte melhor', tp('natureza', k.cd[1]), 'fonte', 'perde'),
        oIr('Beber assim mesmo', 'bebe')
      ]);
      nos.ferve = adeus(k, 'Água fervida, amarga e quente. Não mata.');
      nos.fonte = adeus(k, 'Atrás de uma pedra, um fio de água limpa saindo da rocha. Vocês enchem os odres e bebem até doer.', [], { fx: [{ cura: '1d4', em: 'todos' }] });
      nos.perde = no('Não há fonte melhor por perto, e meio dia se foi procurando.', [oIr('Beber da poça', 'bebe'), oFim('Seguir com sede')], { fx: [{ dias: 0.5 }] });
      nos.bebe = no('A água desce grossa e com gosto de ferrugem.', [oTeste('Aguentar', ts('con', k.cd[1], 'todos'), 'aguenta', 'aguenta', { falhaFx: [{ cond: 'envenenado', em: 'ator' }] }), oFim('Cuspir e seguir com sede')]);
      nos.aguenta = adeus(k, 'Quem aguentou aguentou. Os outros vão lembrar desta poça por uns dias.');
      return { t: 'Água parada', nos };
    } },
    /* viajante perdido */
    { p: 1, f: k => {
      const v = pessoa(k, pk(['refugiada', 'refugiado', 'peregrina', 'mascate']), null, null), nos = {}, o = gO(v.g);
      nos.ini = no([abre(k), `${v.nome} anda sozinh${o} no ermo, com uma trouxa nas costas e os pés enrolados em pano. Fugiu ${FUGA[k.reg] || 'de alguma coisa'}. Pede o caminho, e com os olhos pede comida.`], [
        oItem('Dar uma ração', 'racao', 'deu', [{ rep: 'povo', v: 1 }]),
        oTeste('Mostrar o caminho mais seguro', tp('sobrevivencia', k.cd[0]), 'caminho', 'errado'),
        oIr('Tomar a trouxa', 'rouba', [{ trevas: 2, em: 'lider' }]),
        oFim('Seguir caminho')
      ], { retratos: ret(k, v) });
      nos.deu = adeus(k, [`${v.nome} come ali mesmo, de pé, chorando com a boca cheia.`, k.perto ? `Antes de ir, conta de ${nomeL(k.perto)}, onde dormiu uma noite.` : 'Antes de ir, deseja que a morte esqueça vocês.'], [], { fx: k.perto ? [{ descobre: k.perto }] : [{ xp: xpDe(k, 0.1) }] });
      nos.caminho = adeus(k, 'Vocês desenham o caminho na terra. É pouco, e é muito.', [], { fx: [{ rep: 'povo', v: 1 }] });
      nos.errado = adeus(k, 'Vocês apontam um caminho com segurança demais. Só bem mais tarde alguém do grupo percebe que estava errado.');
      nos.rouba = adeus(k, `A trouxa tem pouco: uma panela, um cobertor, umas moedas costuradas. ${v.nome} fica sentad${o} na trilha, olhando o chão.`, [], { fx: [{ ouro: premio(k, 0.2) }, { rep: 'povo', v: -1 }] });
      return { t: 'Alguém sozinho no ermo', nos };
    } },
    /* patrulha */
    { p: 1, se: reg => !!impDe(reg).f, f: k => {
      const imp = k.imp, guarda = inimigos(k, null, imp.guarda), nos = {}, taxa = premio(k, 0.6);
      const repImp = v => (imp.f ? [{ rep: imp.f, v }] : []);
      nos.ini = no([abre(k), `${cap(imp.patrulha)} aparece no alto de uma colina e desce na direção de vocês. Fora da estrada, aqui, quem anda sem motivo é suspeito.`, '"Papéis, nomes e para onde vão."'], [
        oTeste('Responder com calma e boas mentiras', tp('enganacao', k.cd[1]), 'passa', 'suspeita'),
        oPaga('Pagar a "taxa de travessia"', taxa, 'passa'),
        oTeste('Sumir no mato antes que cheguem', tp('furtividade', k.cd[1], 'grupo'), 'some', 'suspeita'),
        oLuta('Lutar', guarda, 'v', 'f', { fx: repImp(-1) })
      ], { retratos: retM(guarda) });
      nos.passa = adeus(k, 'A patrulha anota alguma coisa num papel, olha para vocês mais um pouco e vai embora.');
      nos.some = adeus(k, 'Quando a patrulha chega ao lugar, só encontra pegadas que não levam a nada.');
      nos.suspeita = no('O sargento não gostou do que ouviu. "Vocês vêm com a gente."', [oPaga('Pagar a multa', taxa * 2, 'passa'), oLuta('Lutar', guarda, 'v', 'f', { fx: repImp(-1) }), oFim('Ir com eles e perder um dia explicando', [{ dias: 1 }].concat(repImp(1)))]);
      nos.v = adeus(k, 'A patrulha fica no capim. Alguém vai sentir falta dela, e alguém vai fazer perguntas.', [], { fx: achados(k, 0.5).concat(repImp(-1)) });
      nos.f = adeus(k, 'Vocês fogem, e a patrulha não insiste. Mas vai lembrar das caras.');
      return { t: 'Uma patrulha', nos };
    } },
    /* um marco antigo */
    { p: 1, f: k => {
      const nos = {};
      nos.ini = no([abre(k), k.marco && ch(0.5) ? `Ao longe se vê ${k.marco}. Mais perto, uma pedra alta, fincada no chão por gente de muito tempo atrás, com marcas que o vento quase apagou.` : 'Uma pedra alta, fincada no chão por gente de muito tempo atrás, com marcas que o vento quase apagou. Ninguém fincaria uma pedra assim sem motivo.'], [
        oTeste('Ler as marcas', tp('historia', k.cd[1]), 'le', 'nada'),
        oTeste('Rezar ao pé da pedra', tp('religiao', k.cd[0]), 'reza', 'nada'),
        oFim('Tocar a pedra e seguir')
      ]);
      nos.le = adeus(k, [`As marcas contam uma história antiga da região. ${k.c.lenda()}`], [], { fx: [{ xp: xpDe(k, 0.3) }] });
      nos.reza = adeus(k, 'A pedra está quente, mesmo à sombra. Por um instante, o cansaço vai embora.', [], { fx: [{ cura: '1d6', em: 'todos' }] });
      nos.nada = adeus(k, 'A pedra não diz nada a quem não sabe ouvir.');
      return { t: 'Uma pedra antiga', nos };
    } },
    /* presságio */
    { p: 0.7, f: k => {
      const nos = {};
      const visao = pk(['Corvos, centenas deles, pousam ao mesmo tempo num campo vazio e ficam olhando para o grupo.', 'No céu do meio-dia, por um instante, aparece uma lua que não devia estar lá.', 'Um cão sem dono acompanha vocês por uma légua e depois deita na trilha, morto, sem ferida nenhuma.', 'Todos os pássaros param de cantar ao mesmo tempo, e depois recomeçam, uma nota abaixo.']);
      nos.ini = no([abre(k), visao], [
        oTeste('Tentar entender o sinal', tp('religiao', k.cd[1]), 'entende', 'medo'),
        oFim('Fingir que não viu nada'),
        oFim('Cuspir três vezes no chão, como faz o povo daqui')
      ]);
      nos.entende = adeus(k, 'Não é para vocês. É sobre o mundo, que está cansado. Saber disso dá uma calma estranha.', [], { fx: [{ xp: xpDe(k, 0.2) }] });
      nos.medo = adeus(k, 'Quem tentou entender passa o resto do dia olhando para trás.', [], { fx: [{ cond: 'amedrontado', em: 'ator' }] });
      return { t: 'Um presságio', nos };
    } },
    /* a noite no campo */
    { p: 1, f: k => {
      const coisa = inimigos(k, null, null, 1), nos = {};
      nos.ini = no([abre(k), `A noite cai longe de qualquer teto. ${k.c.noite()}`, 'Lá pela segunda vigia, alguma coisa anda em volta do acampamento.'], [
        oTeste('Vigiar e ver o que é', tp('percepcao', k.cd[1]), 've', 'ataque'),
        oTeste('Apagar o fogo e ficar quieto', tp('furtividade', k.cd[0], 'grupo'), 'passa', 'ataque'),
        oFim('Acender mais o fogo e esperar o dia')
      ]);
      nos.ve = no(`São ${descrever(coisa)}, rondando sem pressa.`, [oLuta('Atacar antes deles', coisa, 'v', 'f'), oFim('Deixar que passem')], { retratos: retM(coisa) });
      nos.ataque = no('Não deu tempo. Eles estão dentro do círculo.', [oLuta('Lutar', coisa, 'v', 'f'), oFim('Fugir no escuro', [{ dias: 0.5 }])]);
      nos.v = adeus(k, 'O resto da noite passa sem sono, mas passa.', [], { fx: achados(k, 0.2) });
      nos.passa = adeus(k, 'A coisa anda em volta, cheira o ar e vai embora. Ninguém dorme até o sol.');
      nos.f = adeus(k, 'Vocês fogem no escuro, largando as cobertas.');
      return { t: 'Uma noite sem teto', nos };
    } },
    /* o rumo a um lugar escondido */
    { p: 3, se: (reg, k) => !!k.perto, f: k => {
      const nos = {}, alvo = k.perto, L = LOCAIS[alvo];
      const sinal = { aldeia: 'fumaça de chaminé subindo reta no horizonte', santuario: 'um sino pequeno tocando ao longe, três vezes', acampamento: 'fogueiras baixas piscando atrás de uma colina', cemiterio: 'cruzes tortas recortadas contra o céu', campo_batalha: 'abutres circulando em cima de alguma coisa grande', caverna: 'um bafo frio saindo de uma fenda na pedra', torre: 'uma torre escura apontando acima das árvores', ponte: 'o barulho de água correndo e de tábuas rangendo', forca: 'uma silhueta balançando contra o vento', poco: 'uma trilha batida que vai dar num círculo de pedras', moinho: 'velas de moinho girando devagar', ruina: 'paredes caídas cobertas de hera', masmorra: 'um monte de pedras com uma porta no meio' }[L.tipo] || 'alguma coisa feita por gente';
      nos.ini = no([abre(k), `Vocês notam ${sinal}.`], [
        oIr('Desviar um pouco para ver de perto', 've', [{ descobre: alvo }]),
        oTeste('Subir numa pedra alta e olhar em volta', tp('percepcao', k.cd[0]), 'alto', 've', { okFx: [{ descobre: alvo }] }),
        oFim('Seguir o rumo e esquecer')
      ]);
      nos.ve = adeus(k, `É ${L.n}. ${L.desc0 || L.desc}`);
      nos.alto = adeus(k, `É ${L.n}. E de cima da pedra dá para ver mais longe ainda.`, [], { fx: [{ _int: 'ermos_ver', x: k.p.x, y: k.p.y, r: 0.07 }] });
      return { t: 'Algo no horizonte', nos };
    } },
    /* o conflito da comarca (só quando a comarca existe) */
    { p: 1, se: (reg, k) => !!(k.c.comarca && (k.c.conflito() || k.c.senhor)), f: k => {
      const nos = {}, homens = inimigos(k, 'humanos', null, 1), s = k.c.senhor;
      nos.ini = no([abre(k), `Esta é terra de ${k.c.comarca}. ${k.c.conflito() || ''}`.trim(), s ? `Gente ${s.de} vem pela trilha, armada, e para quando vê vocês.` : 'Gente armada vem pela trilha e para quando vê vocês.'], [
        oTeste('Perguntar o que está acontecendo', tp('persuasao', k.cd[1]), 'conta', 'tenso'),
        oTeste('Sair do caminho deles sem conversa', tp('furtividade', k.cd[0], 'grupo'), 'passa', 'tenso'),
        oLuta('Atacar antes que ataquem', homens, 'v', 'f', { fx: [{ trevas: 1, em: 'lider' }] })
      ], { retratos: retM(homens) });
      nos.conta = adeus(k, [`Eles contam a versão deles. ${k.c.costume()}`, s && s.desc ? `Sobre ${s.o}: ${minus(primeira(s.desc))}` : k.c.pequena()], [], { fx: [{ xp: xpDe(k, 0.2) }] });
      nos.tenso = no('Ninguém ali gosta de forasteiro fazendo pergunta.', [oLuta('Lutar', homens, 'v', 'f'), oFim('Recuar devagar')]);
      nos.passa = adeus(k, 'Eles passam, e vocês ficam sem saber de que lado estavam.');
      nos.v = adeus(k, 'Gente da comarca fica no chão da trilha. Alguém vai querer saber quem fez isso.', [], { fx: achados(k, 0.4) });
      nos.f = adeus(k, 'Vocês recuam pela trilha, e eles não seguem.');
      return { t: 'Gente da comarca', nos };
    } }
  ];
  function campo(reg, info) {
    const k = contextoCampo(reg, info);
    const lista = CAMPO.filter(e => !e.se || e.se(reg, k));
    const e = peso(lista);
    const r = e.f(k);
    return cena(r.t, r.nos);
  }

  /* ================= API ================= */
  const listaNomes = ids => { const n = ids.map(i => LOCAIS[i].n); return n.length > 6 ? `${n.slice(0, 6).join(', ')} e mais ${n.length - 6} lugares` : U.lista(n); };

  /* descobre os pontos dentro do raio e devolve os ids novos */
  function revelarPerto(x, y, raio) {
    ganchos();
    const novos = [];
    if (!G || typeof x !== 'number' || typeof y !== 'number') return novos;
    const r = raio > 0 ? raio : 0.04;
    for (const id of IDS) {
      if (G.descobertos[id]) continue;
      const p = LOCAIS[id];
      if (!p || Math.abs(p.x - x) > r || Math.abs(p.y - y) > r || !visivel(id)) continue;
      if (Math.hypot(p.x - x, p.y - y) <= r) { G.descobertos[id] = 1; novos.push(id); }
    }
    if (novos.length) registrar(`${novos.length === 1 ? 'Avistado' : 'Avistados'}: ${listaNomes(novos)}.`, 'mapa');
    return novos;
  }

  /* monta a cena de visita de um ponto, sem abrir (usado por chegada e pelo teste) */
  function cenaDe(id) {
    const p = LOCAIS[id];
    if (!p || !p.ermo || !G || !G.ermos) return null;
    const s = estPonto(id);
    return sorteio(hashTxt(`${p.sem}:${s.v || 0}:${Math.floor(G.dia * 2)}`), () => { const f = VISITAS[p.tipo]; return f ? f(contexto(id)) : null; });
  }

  /* o grupo chegou ao ponto: abre a cena dele (origem 'chegada') */
  function chegada(id) {
    ganchos();
    const p = LOCAIS[id];
    if (!p || !p.ermo || !visivel(id) || !G || !G.ermos) return false;
    G.descobertos[id] = 1;
    const def = cenaDe(id);
    if (!def) return false;
    const s = estPonto(id, true);
    s.v = (s.v || 0) + 1; s.u = G.dia;
    CENA.dinamica('_er_' + U.uid(), def, { origem: 'chegada' });
    return true;
  }

  /* um dia de travessia fora da estrada nessa região: abre uma cena (origem 'viagem') ou devolve false */
  function eventoCampo(reg, info) {
    ganchos();
    if (!G || !G.ermos || !REGIOES[reg]) return false;
    const giro = G.ermos.giro = (G.ermos.giro || 0) + 1;
    const def = sorteio(hashTxt(`${G.ermos.semente}:campo:${giro}`), () => (ch(0.82) ? campo(reg, info || {}) : null));
    if (!def) return false;
    CENA.dinamica('_er_' + U.uid(), def, { origem: 'viagem' });
    return true;
  }

  /* meio dia vasculhando em volta: revela num raio maior e talvez abre uma cena */
  function explorar(x, y) {
    ganchos();
    if (!G || !G.ermos) return false;
    const L = LOCAIS[G.local] || {};
    if (typeof x !== 'number') x = L.x;
    if (typeof y !== 'number') y = L.y;
    if (typeof x !== 'number' || typeof y !== 'number') return false;
    passarDias(0.5);
    const novos = revelarPerto(x, y, 0.09);
    const viz = maisProximo(x, y);
    const reg = viz && dist(LOCAIS[viz], { x, y }) < 0.05 ? LOCAIS[viz].reg : (L.reg && REGIOES[L.reg] ? L.reg : MAPA.regiao(x, y));
    const giro = G.ermos.giro = (G.ermos.giro || 0) + 1;
    const def = sorteio(hashTxt(`${G.ermos.semente}:explora:${giro}`), () => {
      if (novos.length) {
        const k = contextoCampo(reg, {});
        const nos = {};
        nos.ini = no([`Meio dia de caminhada em volta. ${toque(reg)}`, `De cima de uma elevação, vocês avistam: ${listaNomes(novos)}.`], [
          oTeste('Ficar olhando até o anoitecer, para ver mais longe', tp('percepcao', k.cd[1], 'melhor'), 'longe', 'nada'),
          oFim('Guardar os lugares na memória e voltar'),
          oFim('Voltar antes que a luz acabe')
        ]);
        nos.longe = adeus(k, 'Com a luz baixa, as fumaças e os telhados aparecem melhor.', [], { fx: [{ _int: 'ermos_ver', x, y, r: 0.14 }] });
        nos.nada = adeus(k, 'O sol se põe e leva a paisagem junto. É o que dá para ver hoje.');
        return cena('Do alto', nos);
      }
      if (ch(0.6)) return campo(reg, { perto: pista({ id: null, p: { x, y }, reg }, 0.14) });
      if (ch(0.5)) {
        const k = contextoCampo(reg, {});
        const nos = {};
        nos.ini = no([`Meio dia vasculhando os arredores. ${toque(reg)}`, pk(['Uma carroça tombada no barranco, com o dono morto há dias e a carga intacta.', 'Um esconderijo de contrabandista debaixo de uma pedra solta.', 'Um corpo enforcado numa árvore, com a bolsa ainda no cinto.', 'Ervas medicinais crescendo numa cova rasa.', 'Uma cabana de caçador abandonada, com a porta aberta e a despensa fechada.'])], [
          oIr('Pegar o que der', 'pega'),
          oTeste('Colher ervas e tratar os feridos', tp('medicina', k.cd[0], 'melhor'), 'ervas', 'pega'),
          oFim('Deixar tudo como está')
        ]);
        nos.pega = adeus(k, 'Não é muito, mas é de graça, o que no ermo é quase um milagre.', [], { fx: achados(k, 0.4) });
        nos.ervas = adeus(k, 'Folhas amargas, mastigadas e postas nas feridas. Arde, mas fecha.', [], { fx: [{ cura: '2d4', em: 'todos' }] });
        return cena('Os arredores', nos);
      }
      return null;
    });
    if (!def) return false;
    CENA.dinamica('_er_' + U.uid(), def, { origem: 'explorar' });
    return true;
  }

  /* ponto mais próximo de uma posição (so = 'desconhecido': só os ainda não descobertos) */
  function maisProximo(x, y, so) {
    let melhor = null, d = Infinity;
    for (const id of IDS) {
      const p = LOCAIS[id];
      if (!p || !visivel(id) || (so === 'desconhecido' && G.descobertos[id])) continue;
      const dd = Math.hypot(p.x - x, p.y - y);
      if (dd < d) { d = dd; melhor = id; }
    }
    return melhor;
  }

  ganchos();
  if (typeof window !== 'undefined' && window && typeof window.addEventListener === 'function') window.addEventListener('load', ganchos);

  return {
    gerar, restaurar, revelarPerto, chegada, eventoCampo, explorar, maisProximo, sincronizar,
    /* para testes e ferramentas */
    cenaDe, campoDe: (reg, info) => (G && G.ermos ? campo(reg, info || {}) : null), ids: () => IDS.slice(),
    classifica: (u, v) => comLimiar(() => classifica(u, v)), remendos: () => remendos, ondeRemendo: () => ondeRemendo.slice(), TIPOS: Object.keys(VISITAS)
  };
})();
