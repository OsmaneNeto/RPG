/* Crônicas de Vaelmor — conteúdo procedural: contratos, masmorras, encontros de estrada e tesouros. */
'use strict';

const GER = {
  nomes: {
    pre: ['Aldo', 'Bruna', 'Cássio', 'Dália', 'Edmar', 'Fausta', 'Gil', 'Helena', 'Ivo', 'Jacira', 'Lauro', 'Mirta', 'Nestor', 'Olinda', 'Petra', 'Quirino', 'Rosalva', 'Silas', 'Tereza', 'Ubaldo', 'Valéria', 'Zeno', 'Amaro', 'Bento', 'Celeste', 'Dorvalino', 'Ercília', 'Firmino', 'Graça', 'Honório'],
    apelido: ['Dente-Podre', 'Mão-Torta', 'o Manco', 'a Viúva', 'Olho-de-Vidro', 'Boca-de-Sal', 'o Enforcado que Voltou', 'Três-Dedos', 'a Coveira', 'Barba-de-Cinza', 'o Delator', 'Pele-Marcada', 'o Sem-Juramento', 'a Ruiva do Charco', 'Cara-Queimada']
  },
  nomePNJ() { return `${U.pick(GER.nomes.pre)} ${U.pick(GER.nomes.apelido)}`; },

  /* ---------- Tesouro ---------- */
  tesouro(tier) {
    const ouro = U.rolar(`${tier * 2}d10`, { mudo: 1 }).total * (tier >= 4 ? 5 : tier >= 2 ? 2 : 1);
    const itens = [];
    const r = Math.random();
    if (r < 0.5) itens.push(tier >= 4 ? 'pocao_maior' : 'pocao');
    if (r < 0.15 + tier * 0.03) {
      const magicos = Object.entries(SRD.itens).filter(([id, it]) => it.magico && !it.chave && it.$ > 0 && it.$ <= 300 + tier * 350).map(([id]) => id);
      if (magicos.length) itens.push(U.pick(magicos));
    }
    if (Math.random() < 0.2) itens.push(U.pick(['antidoto', 'agua_benta', 'fogo_alquimico']));
    if (tier >= 3 && Math.random() < 0.15) itens.push('diamante');
    return { ouro, itens };
  },

  /* ---------- Encontros ---------- */
  nivelGrupo() { const g = H.ativos(); return g.length ? Math.round(g.reduce((s, h) => s + h.nivel, 0) / g.length) : 1; },
  encontroRegiao(reg) {
    const R = REGIOES[reg];
    const nv = GER.nivelGrupo();
    const lista = R.enc.filter(e => (!e.nv || (nv >= e.nv[0] && nv <= e.nv[1])) && cond(e.se));
    if (!lista.length) return null;
    const e = U.peso(lista);
    /* inimigos acima do nível do grupo ficam mais raros no começo */
    return e.g.map(([id, q]) => [id, q]);
  },
  /* limiares de XP por herói (fácil, médio, difícil, mortal) e multiplicador por número de inimigos */
  XP_NIVEL: { 1: [25, 50, 75, 100], 2: [50, 100, 150, 200], 3: [75, 150, 225, 400], 4: [125, 250, 375, 500], 5: [250, 500, 750, 1100], 6: [300, 600, 900, 1400], 7: [350, 750, 1100, 1700], 8: [450, 900, 1400, 2100], 9: [550, 1100, 1600, 2400], 10: [600, 1200, 1900, 2800] },
  multXP: n => (n <= 1 ? 1 : n === 2 ? 1.5 : n <= 6 ? 2 : n <= 10 ? 2.5 : 3),
  xpAjustado(inim) { const n = inim.reduce((s, [, q]) => s + q, 0); return inim.reduce((s, [id, q]) => s + (SRD.xpND[BEST[id].nd] || 10) * q, 0) * GER.multXP(n); },
  /* ajusta as quantidades para que o encontro fique perto do alvo (difícil por padrão) para o grupo atual */
  orcar(inim, nivelRef, faixa = 2) {
    const g = H.ativos().length || 1;
    const nv = U.clamp(Math.round(nivelRef), 1, 10);
    if (g <= 2 && faixa > 1) faixa--;
    const alvo = GER.XP_NIVEL[nv][faixa] * g * (0.85 + Math.random() * 0.3);
    const lista = inim.map(([id, q]) => [id, q]);
    const total = () => lista.reduce((s, [, q]) => s + q, 0);
    const teto = Math.min(8, 2 * g);
    let guarda = 0;
    while ((GER.xpAjustado(lista) > alvo * 1.15 || total() > teto) && total() > 1 && guarda++ < 30) {
      const i = lista.reduce((mi, x, k) => (x[1] > 0 && (mi < 0 || (SRD.xpND[BEST[x[0]].nd] || 0) * x[1] > (SRD.xpND[BEST[lista[mi][0]].nd] || 0) * lista[mi][1]) ? k : mi), -1);
      lista[i][1]--;
      if (!lista[i][1]) lista.splice(i, 1);
    }
    while (GER.xpAjustado(lista) < alvo * 0.8 && total() < teto && guarda++ < 60) {
      const i = lista.reduce((mi, x, k) => ((SRD.xpND[BEST[x[0]].nd] || 0) < (SRD.xpND[BEST[lista[mi][0]].nd] || 0) ? k : mi), 0);
      const teste = lista.map(x => x.slice()); teste[i][1]++;
      if (GER.xpAjustado(teste) > alvo * 1.25) break;
      lista[i][1]++;
    }
    return lista.filter(x => x[1] > 0);
  },
  encontroOrcado(reg, nivelMin) {
    const nv = U.clamp(Math.max(GER.nivelGrupo(), nivelMin || REGIOES[reg].nv[0]), 1, 10);
    const g = H.ativos().length || 1;
    const limite = GER.XP_NIVEL[nv][g <= 2 ? 2 : 3] * g;
    const R = REGIOES[reg];
    const nvG = GER.nivelGrupo();
    const lista = R.enc.filter(e => (!e.nv || (nvG >= e.nv[0] && nvG <= e.nv[1])) && cond(e.se) && Math.min(...e.g.map(([id]) => SRD.xpND[BEST[id].nd] || 10)) <= limite);
    if (!lista.length) { const e = GER.encontroRegiao(reg); return e ? GER.orcar(e, nv) : null; }
    const e = U.peso(lista);
    /* com poucos heróis, só entram inimigos que cabem sozinhos no orçamento */
    const g2 = e.g.filter(([id]) => (SRD.xpND[BEST[id].nd] || 10) <= limite);
    return GER.orcar(g2.length ? g2 : e.g, nv);
  },
  descreverEncontro(inim) {
    return U.lista(inim.map(([id, q]) => `${q > 1 ? q + ' ' : ''}${BEST[id].n.toLowerCase()}${q > 1 && !BEST[id].n.endsWith('s') ? 's' : ''}`));
  },

  /* ---------- Contratos ---------- */
  contratos(local) {
    G.contratos = G.contratos || {};
    if (G.contratos[local]) return G.contratos[local];
    const L = LOCAIS[local];
    const reg = L.reg;
    const nv = GER.nivelGrupo();
    const n = 2 + (L.tipo === 'cidade' ? 2 : 1);
    const lista = [];
    const vizinhosLonge = GER.locaisProximos(local, 3).filter(id => id !== local);
    for (let i = 0; i < n; i++) {
      const tipo = U.pick(['cacada', 'cacada', 'cabeca', 'escolta', 'masmorra', 'exumacao']);
      const c = GER.gerarContrato(tipo, local, reg, nv, vizinhosLonge);
      if (c) lista.push(c);
    }
    G.contratos[local] = lista;
    return lista;
  },
  locaisProximos(local, saltos) {
    const vistos = new Set([local]);
    let borda = [local];
    for (let s = 0; s < saltos; s++) {
      const nova = [];
      for (const id of borda) for (const [a, b, , o] of ESTRADAS) {
        if (o && (o.oculta || o.mar)) continue;
        const v = a === id ? b : b === id ? a : null;
        if (v && !vistos.has(v) && G.descobertos[v]) { vistos.add(v); nova.push(v); }
      }
      borda = nova;
    }
    return [...vistos];
  },
  gerarContrato(tipo, origem, reg, nv, proximos) {
    const id = 'ct_' + U.uid();
    const destino = U.pick(proximos.length ? proximos : [origem]);
    const regDest = LOCAIS[destino].reg;
    const enc = GER.encontroRegiao(regDest) || [['bandido', 3]];
    const xpBase = enc.reduce((s, [m, q]) => s + (SRD.xpND[BEST[m].nd] || 10) * q, 0);
    const pag = Math.max(15, Math.round(xpBase / 6 + nv * 12 + U.r(20)));
    const cliente = GER.nomePNJ();
    const torcao = Math.random() < 0.35 ? U.pick(GER.torcoes) : null;
    switch (tipo) {
      case 'cacada': {
        const alvo = enc[0][0];
        return { id, tipo, nome: `Caçada: ${BEST[alvo].n}`, cliente, origem, destino, inim: enc, pag, torcao: torcao && torcao.tipos.includes('cacada') ? torcao.id : null,
          desc: `${cliente} paga ${pag} po para acabar com ${GER.descreverEncontro(enc)} que atacam quem passa perto de ${LOCAIS[destino].n}.` };
      }
      case 'cabeca': {
        const bandido = GER.nomePNJ();
        const inim = nv >= 4 ? [['capitao_bandido', 1], ['bandido', 3]] : [['bandido', 3]];
        return { id, tipo, nome: `Recompensa: ${bandido}`, cliente: 'o quadro de avisos', origem, destino, inim, pag: pag + 20, alvoNome: bandido, torcao: torcao && torcao.tipos.includes('cabeca') ? torcao.id : null,
          desc: `Procura-se ${bandido}, vivo ou morto, visto pela última vez perto de ${LOCAIS[destino].n}. ${pag + 20} po pela cabeça. Crimes: ${U.pick(['roubo de cavalos', 'assassinato de um coletor de impostos', 'saque de túmulos', 'deserção', 'heresia da Morte Una', 'esconder fugitivos do Dízimo', 'falsificar atestados de saúde'])}.` };
      }
      case 'escolta': {
        const para = U.pick(proximos.filter(p => ['vila', 'cidade', 'porto'].includes(LOCAIS[p].tipo) && p !== origem)) || destino;
        return { id, tipo, nome: `Escolta até ${LOCAIS[para].n}`, cliente, origem, destino: para, inim: enc, pag: pag + 10, emboscada: 1, torcao: torcao && torcao.tipos.includes('escolta') ? torcao.id : null,
          desc: `${cliente} precisa chegar vivo a ${LOCAIS[para].n} com ${U.pick(['uma carroça de remédios', 'a filha doente', 'um baú trancado que não deixa ninguém tocar', 'três sacos de sal', 'o corpo do marido, para enterrar longe dos Inquietos', 'documentos para o tribunal'])}. Paga ${pag + 10} po na chegada.` };
      }
      case 'masmorra': {
        const comMas = proximos.filter(p => LOCAIS[p].mas);
        if (!comMas.length) return GER.gerarContrato('cacada', origem, reg, nv, proximos);
        const alvo = U.pick(comMas);
        return { id, tipo, nome: `Limpar: ${LOCAIS[alvo].mas.n}`, cliente, origem, destino: alvo, pag: pag * 2, masmorra: 1,
          desc: `${cliente} oferece ${pag * 2} po para quem descer em ${LOCAIS[alvo].mas.n} e matar o que mora no fundo.` };
      }
      case 'exumacao': {
        const morto = GER.nomePNJ();
        const inim = nv >= 3 ? [['carnical', 1], ['inquieto', 2]] : [['inquieto', 2]];
        return { id, tipo, nome: `O morto de ${morto.split(' ')[0]}`, cliente, origem, destino, inim, pag, alvoNome: morto, torcao: torcao && torcao.tipos.includes('exumacao') ? torcao.id : null,
          desc: `${morto} morreu há uma semana e voltou. Está rondando ${LOCAIS[destino].n}. A família paga ${pag} po para alguém acabar com isso, porque ninguém de casa tem coragem.` };
      }
      default: return null;
    }
  },
  torcoes: [
    { id: 'familia_faminta', tipos: ['cabeca'], txt: c => `No esconderijo de ${c.alvoNome} não há bando nenhum. Há uma mulher magra, dois velhos e três crianças dormindo em palha. ${c.alvoNome} se ajoelha: "Roubei para eles. Me levem, mas deixem os pequenos."`, ops: [
      { t: 'Cumprir o contrato. A lei é a lei.', fx: [{ trevas: 1, em: 'todos' }, { rep: 'povo', v: -1 }], pago: 1, txt: 'O choro das crianças acompanha o grupo até a estrada. A recompensa pesa pouco no bolso e muito em outro lugar.' },
      { t: 'Deixar a família ir e mentir para o quadro.', fx: [{ rep: 'povo', v: 1 }], pago: 0, txt: 'Vocês dizem ao quadro que o alvo morreu no pântano. Ninguém paga por um corpo que não viu.' },
      { t: 'Dar ouro à família e seguir.', fx: [{ rep: 'povo', v: 2 }, { trevas: -1, em: 'todos' }, { ouro: -20 }], pago: 0, txt: 'Vinte peças de ouro. O equivalente a uma estação de comida para eles. Vocês não ficam para ver o agradecimento.' }
    ] },
    { id: 'cliente_mente', tipos: ['cacada', 'exumacao'], txt: c => `Os "monstros" perto de ${LOCAIS[c.destino].n} existem, mas ao lado deles há algo pior: covas recentes, com nomes, cavadas pelo próprio ${c.cliente.split(' ')[0]}. Foram os vizinhos que ele denunciou ao Império que acordaram. Eles querem a cabeça dele, não a de vocês.`, ops: [
      { t: 'Matar os mortos e receber.', fx: [{ trevas: 1, em: 'lider' }], pago: 1, luta: 1, txt: 'Os mortos lutam como quem tem razão. Depois, o cliente conta as moedas sem olhar nos olhos de ninguém.' },
      { t: 'Levar o cliente até os mortos.', fx: [{ trevas: 2, em: 'lider' }, { rep: 'povo', v: 1 }], pago: 0, txt: 'Os mortos param de atacar quando veem quem vocês trouxeram. O resto é barulho. Ninguém paga, mas a estrada fica em paz.' },
      { t: 'Acabar com os mortos e denunciar o cliente na vila.', fx: [{ rep: 'povo', v: 1 }], pago: 1, luta: 1, txt: 'A vila ouve. A vila sabe. A vila não faz nada, porque o homem tem amigos em Ferrumgard. Mas agora todos olham para ele de outro jeito.' }
    ] },
    { id: 'carga_viva', tipos: ['escolta'], txt: c => `No meio do caminho, o baú da carroça bate por dentro. ${c.cliente.split(' ')[0]} empalidece. Dentro há uma menina amarrada, que ele levava para vender aos coletores do Dízimo.`, ops: [
      { t: 'Libertar a menina e largar o cliente na estrada.', fx: [{ rep: 'povo', v: 2 }, { trevas: -1, em: 'todos' }], pago: 0, txt: 'Ela não diz o nome. Só aponta para o caminho de volta para casa e corre.' },
      { t: 'Terminar a viagem. Não é da conta de vocês.', fx: [{ trevas: 2, em: 'todos' }], pago: 1, txt: 'As batidas param na metade do caminho. O pagamento é feito em moedas novas, cunhadas em Coração-de-Seiva.' },
      { t: 'Matar o cliente.', fx: [{ trevas: 1, em: 'escolher' }, { rep: 'povo', v: 1 }, { ouro: 15 }], pago: 0, txt: 'Os bolsos dele tinham quinze peças. A menina viu tudo e agora tem medo de vocês também.' }
    ] },
    { id: 'morto_pede', tipos: ['exumacao'], txt: c => `${c.alvoNome} não ataca. Fica parado na beira do caminho, com o queixo caído, e repete o nome de alguém da família. Não é fome. É saudade, ou uma acusação.`, ops: [
      { t: 'Dar paz a ele com rapidez.', fx: [], pago: 1, txt: 'Um golpe, outro, e o nome para no meio. A família paga e não pergunta como foi.' },
      { t: '[Religião] Tentar entender o que ele quer.', teste: { per: 'religiao', cd: 13 }, fx: [{ rep: 'igreja', v: 1 }, { xp: 50 }], pago: 1, txt: 'Ele quer ser enterrado ao lado da filha, não na vala comum onde a família o jogou para economizar. Vocês o enterram direito. Ele fica quieto, enfim.' }
    ] }
  ],

  /* ---------- Masmorras procedurais ---------- */
  temas: {
    cripta: { entrada: ['Degraus de pedra descem para um frio que cheira a vela apagada e a carne velha.', 'A porta da cripta foi pregada por fora. Alguém achou que isso bastava.'], salas: ['Nichos nas paredes, cada um com um corpo enrolado em pano. Alguns panos estão rasgados por dentro.', 'Um ossuário onde os crânios foram empilhados em forma de altar. Alguém reza aqui ainda: há cera fresca.', 'Uma sala de embalsamar com mesas de pedra, ganchos e baldes. O sangue nos baldes não secou.', 'Um corredor estreito de caixões abertos. Todos vazios.'], chefe: 'No fundo, uma capela com o teto desabado. O que dorme ali não está dormindo.' },
    pantano: { entrada: ['A lama engole as botas até a canela. A névoa engole o resto.'], salas: ['Uma ilhota de terra seca com restos de fogueira e um sapato pequeno.', 'Árvores mortas cobertas de fitas de luto amarradas pelos que vieram procurar alguém.', 'Uma poça escura onde boiam rostos que não se mexem.', 'Uma cabana sobre palafitas com a porta arrombada e um diário encharcado.'], chefe: 'O nevoeiro abre como uma cortina, e no centro do brejo há algo esperando por vocês.' },
    peste: { entrada: ['O cheiro chega antes da visão: cal, podridão doce e fumaça de corpos.'], salas: ['Uma vala coberta de cal, onde algo se move devagar por baixo.', 'Macas viradas, panos manchados e um médico morto com a máscara de bico ainda no rosto.', 'Um depósito de corpos esperando a queima, organizados por bairro.', 'Uma capela improvisada onde as rezas foram riscadas a unha nas paredes.'], chefe: 'Na fossa mais funda, a podridão tomou forma.' },
    fortaleza: { entrada: ['Portões de ferro, guardas preguiçosos e o cheiro de pão que ninguém lá fora come.'], salas: ['Um armazém de grão apodrecendo trancado, com ratos gordos como gatos.', 'Uma sala de interrogatório com correntes nas paredes e um livro de confissões assinadas.', 'O alojamento dos guardas, com dados, vinho e um prisioneiro esquecido no canto.', 'O cofre do coletor, cheio de recibos de impostos de aldeias que já morreram de fome.'], chefe: 'O responsável espera no salão de cima, com a espada sobre a mesa.' },
    cinzas: { entrada: ['O calor bate no rosto como uma porta de forno aberta. As ruas brilham de vidro derretido.'], salas: ['Uma praça onde as estátuas são pessoas que viraram carvão no meio do grito.', 'Uma casa onde a mesa ainda está posta e a família ainda está sentada, em brasa.', 'Uma rua de ouro derretido nas sarjetas, e marcas de catadores que não voltaram.', 'Um templo onde o fogo queima sem consumir nada, há trezentos anos.'], chefe: 'No coração das ruas em brasa, as chamas se juntam e olham para vocês.' },
    vidro: { entrada: ['As dunas são espelhos. Cada passo mostra um de vocês um pouco atrasado.'], salas: ['Um vale de espelhos onde seus reflexos estão feridos de um jeito que vocês ainda não estão.', 'Uma caravana cristalizada, mercadores congelados em vidro no meio da conversa.', 'Um poço de areia que canta. A canção sabe o nome de vocês.', 'Uma sala de espelhos quebrados, e no chão os cacos mostram lembranças que não são de ninguém aqui.'], chefe: 'O labirinto termina num círculo de espelhos inteiros. Algo sai de dentro deles.' },
    areia: { entrada: ['A necrópole cheira a sal e a especiarias velhas. O silêncio aqui tem peso.'], salas: ['Uma galeria de reis sem nome, com os rostos raspados das estátuas.', 'Uma câmara de oferendas com jarros de sal, e dentro de cada jarro um coração.', 'Um corredor com afrescos de uma história que foi apagada de todos os livros.', 'A sala dos servos, enterrados vivos para servir na morte.'], chefe: 'O sarcófago do último rei está aberto. Ele ainda governa aqui.' },
    mina: { entrada: ['A galeria desce em espiral. Lá embaixo, picaretas batem sem parar, embora ninguém vivo trabalhe ali.'], salas: ['Um túnel onde os condenados mortos continuam cavando, com as unhas gastas até o osso.', 'Um poço de ventilação com correntes que descem para o escuro.', 'O refeitório dos condenados, com tigelas vazias e nomes riscados nas mesas.', 'Uma veia de ferro-morto que brilha fraco, fria ao toque.'], chefe: 'No fundo da mina, o capataz ainda conta as horas.' },
    floresta: { entrada: ['Os galhos se fecham atrás de vocês. A floresta respira.'], salas: ['Uma clareira de corpos enforcados envolvidos pelos troncos, que cresceram por dentro deles.', 'Um ninho de teias do tamanho de uma casa, com casulos que ainda se mexem.', 'Um riacho de seiva dourada que cheira a mel e a febre.', 'Um círculo de pedras com oferendas de cabelo branco.'], chefe: 'No meio do bosque, a árvore mais velha abre os olhos.' },
    campo: { entrada: ['A linha de frente se estende até o horizonte. Os mortos ainda guardam as trincheiras.'], salas: ['Uma trincheira com soldados de dois exércitos abraçados, mortos no mesmo golpe.', 'Uma tenda de cirurgião com uma pilha de pernas serradas.', 'Um estandarte ainda de pé, com um porta-bandeira que não cai.', 'Uma vala de cavalos mortos e um corvo do tamanho de um cão.'], chefe: 'No centro do campo, um comandante morto organiza a próxima carga.' },
    gelo: { entrada: ['O frio dói nos dentes. O vento traz vozes que pararam de gritar.'], salas: ['Um posto de guarda com soldados congelados em posição de sentido.', 'Uma cozinha com o caldeirão congelado no meio da fervura.', 'Uma escada de gelo onde alguém deixou as botas, e depois os pés.', 'Um depósito de lenha vazio e marcas de unhas na porta.'], chefe: 'No alto da torre, algo grande quebra o gelo para sair.' },
    mar: { entrada: ['A maré baixa abre o caminho por algumas horas. Depois, ele fecha de novo.'], salas: ['Um casco de navio virado, onde o coral cresceu em forma de mãos.', 'Uma gruta de pedras furadas, cada uma com uma corda apodrecida.', 'Um salão alagado até a cintura, cheio de coisas perdidas: anéis, bonecas, cartas.', 'Uma câmara de ar onde os afogados respiram o que não têm.'], chefe: 'A água sobe de repente. O que mora no fundo veio buscar vocês.' },
    fogo: null
  },
  armadilhas: [
    { n: 'Piso falso', te: { sv: 'des', cd: 12 }, d: '2d6', t: 'perf', txt: 'O piso cede sobre estacas.' },
    { n: 'Gás de cadáver', te: { sv: 'con', cd: 12 }, d: '2d8', t: 'ven', cond: 'envenenado', txt: 'Um bolsão de gás pútrido estoura.' },
    { n: 'Lâmina de pêndulo', te: { sv: 'des', cd: 13 }, d: '3d6', t: 'cort', txt: 'Uma lâmina enferrujada desce do teto.' },
    { n: 'Runa de ferro-morto', te: { sv: 'sab', cd: 13 }, d: '2d8', t: 'necro', txt: 'Uma runa no chão drena o calor do corpo.' },
    { n: 'Teto desabando', te: { sv: 'des', cd: 14 }, d: '3d8', t: 'cont', txt: 'O teto range e vem abaixo.' }
  ],
  eventosSala: [
    { n: 'Um prisioneiro acorrentado', txt: 'Um homem acorrentado à parede pede água. Está vivo. Na corrente, uma placa: "Ladrão de crianças".', ops: [
      { t: 'Libertá-lo', fx: [{ rep: 'povo', v: -1 }], res: 'Ele foge sem agradecer. Duas salas adiante, vocês encontram os ossos pequenos que explicam a placa.', trevas: 0 },
      { t: 'Dar água e deixá-lo preso', fx: [], res: 'Ele bebe e chora. A sentença não é de vocês.' },
      { t: 'Acabar com ele', fx: [{ trevas: 1, em: 'escolher' }], res: 'A corrente balança um pouco. Depois para.' }
    ] },
    { n: 'Um altar antigo', txt: 'Um altar de pedra pede uma oferenda em sangue. As marcas no chão dizem que muitos aceitaram.', ops: [
      { t: 'Oferecer sangue (1d8 de dano)', fx: [{ dano: '1d8', t: 'necro', em: 'escolher' }, { trevas: 1, em: 'escolher' }], res: 'O altar bebe. Uma força quente percorre o corpo: +1d8 PV temporários para cada um até o próximo descanso. E algo ali passa a conhecer vocês.', bencao: 1 },
      { t: 'Profanar o altar', fx: [{ rep: 'igreja', v: 1 }], res: 'A pedra racha. Um suspiro sobe do chão, como se algo tivesse se libertado.' },
      { t: 'Seguir em frente', fx: [], res: 'Melhor não mexer.' }
    ] },
    { n: 'Um cadáver de aventureiro', txt: 'Um corpo com armadura boa, mochila e um bilhete na mão: "Não desçam."', ops: [
      { t: 'Saquear o corpo', fx: [], res: 'Ouro e uma poção. O bilhete vocês deixam onde estava.', loot: 1 },
      { t: 'Enterrar e rezar', fx: [{ rep: 'igreja', v: 1 }, { xp: 25 }], res: 'Vocês cobrem o corpo com pedras. Pelo menos este não vai levantar.' }
    ] },
    { n: 'Uma criança chorando', txt: 'No escuro, o choro de uma criança. Muito perto. Muito parado.', ops: [
      { t: 'Ir até o som', luta: [['sombra', 2]], res: 'Não era uma criança. Nunca é.' },
      { t: '[Intuição] Ignorar e passar longe', teste: { per: 'intuicao', cd: 13 }, res: 'O choro segue vocês por um tempo e depois desiste.' }
    ] },
    { n: 'Um baú com cadeado', txt: 'Um baú de ferro com um cadeado complicado e marcas de unhas na tampa, por dentro.', ops: [
      { t: '[Prestidigitação] Abrir o cadeado', teste: { per: 'prestidigitacao', cd: 13 }, res: 'O cadeado cede. Dentro, um tesouro e um dedo seco.', loot: 1 },
      { t: '[Atletismo] Arrombar', teste: { per: 'atletismo', cd: 15 }, res: 'A tampa voa. O barulho ecoa longe.', loot: 1, barulho: 1 },
      { t: 'Deixar quieto', res: 'Algumas coisas ficam melhor fechadas.' }
    ] },
    { n: 'Um eco do passado', txt: 'As paredes desta sala guardam vozes. Se escutarem com atenção, saberão o que aconteceu aqui.', ops: [
      { t: '[História] Escutar as vozes', teste: { per: 'historia', cd: 12 }, res: 'Um massacre, um nome, uma data. Agora vocês sabem um pouco mais deste lugar.', xp: 40 },
      { t: 'Seguir em frente', res: 'O passado não paga as contas.' }
    ] }
  ],

  /* cria a masmorra: lista de salas com dois caminhos por passo */
  novaMasmorra(local) {
    const L = LOCAIS[local];
    const mas = L.mas;
    const tema = GER.temas[mas.tema] || GER.temas.cripta;
    const nv = Math.max(mas.nv, GER.nivelGrupo());
    const salas = [];
    const tipos = ['luta', 'luta', 'luta', 'armadilha', 'tesouro', 'evento', 'evento', 'descanso'];
    for (let i = 0; i < mas.salas; i++) {
      const par = [];
      for (let j = 0; j < 2; j++) {
        let tipo = U.pick(tipos);
        if (i === 0) tipo = j === 0 ? 'luta' : U.pick(['armadilha', 'evento']);
        par.push(GER.montarSala(tipo, mas, tema, nv));
      }
      salas.push(par);
    }
    const st = { local, n: mas.n, nv, tema: mas.tema, passo: 0, salas, chefe: mas.chefe || null, feito: false, ouro: 0, entrada: U.pick(tema.entrada), textoChefe: tema.chefe };
    G.masmorras[local] = { renova: G.dia + 15, limpa: false };
    return st;
  },
  montarSala(tipo, mas, tema, nv) {
    const desc = U.pick(tema.salas);
    switch (tipo) {
      case 'luta': return { tipo, desc, inim: U.pick(mas.inim), dica: 'Vozes e passos arrastados.' };
      case 'armadilha': return { tipo, desc, arm: U.pick(GER.armadilhas), dica: 'Silêncio demais.' };
      case 'tesouro': return { tipo, desc, tesouro: GER.tesouro(mas.tesouro || 1), guarda: Math.random() < 0.4 ? U.pick(mas.inim) : null, dica: 'Um brilho fraco no escuro.' };
      case 'evento': return { tipo, desc, ev: U.pick(GER.eventosSala), dica: 'Algo diferente adiante.' };
      default: return { tipo: 'descanso', desc: 'Uma câmara seca e silenciosa, com uma porta que se tranca por dentro. Um lugar para respirar.', dica: 'Ar parado e seco.' };
    }
  }
};
