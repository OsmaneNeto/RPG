/* Crônicas de Vaelmor — O MASCATE (prefixo mc_): Fardel, o homem da mula manca.
   Partes: mascate.js (o PNJ, os itens dele, a regra de aparição, o estoque e os ganchos no motor) e
   mascate_2.js (as cenas: o arco de cinco encontros e o encontro de sempre). Carrega no fim dos módulos
   (MODULOS em tools/ordem.js), e o validador lê as duas partes como conteúdo (ORDEM.CONTEUDO_MODULOS).
   Números, medições e o porquê de cada um: docs/MASCATE.md. Teste: node tools/teste_mascate.js.

   ONDE ELE APARECE (nunca dentro de cidade):
     - na estrada da viagem narrada, entre um lugar e outro: antes da parada (VIAGEM.parada) ou da chegada
       (VIAGEM.chegar), e no fim da travessia pelo campo; nunca no barco, nunca no trecho que já teve outro
       acontecimento;
     - no acampamento, quando o grupo acampa longe de povoado (ESTRADA.acampar), antes da noite;
     - nas encruzilhadas (a Encruzilhada da Forca e todo lugar sem povoado e sem serviço onde se cruzam três
       estradas ou mais), com chance maior.
   QUANDO:
     - o primeiro encontro é garantido: o primeiro trecho limpo (ou o primeiro acampamento) depois do prólogo;
     - depois, só passados MIN_DIAS dias fora (estrada, campo, acampamento) e MIN_CALENDARIO dias de calendário
       desde o último; daí em diante, TAXA por dia fora, maior em apuro (ferido sem cura, envenenado sem antídoto,
       herói morto há até 10 dias, comida no fim) e na encruzilhada. Média medida: um encontro a cada 6,4 dias de
       estrada (4,9 em apuro), nunca menos de 3;
     - a decisão e o estoque saem de uma semente (G.id + dia + lugar): recarregar o save não sorteia outra coisa,
       e o estoque sorteado fica guardado em G.mc.atual.
   O ESTOQUE, NESTA ORDEM:
     1. o que falta agora (cura, antídoto, diamante para quem morreu, ração, água benta na terra dos mortos que
        andam, fogo alquímico onde o que mora teme o fogo); o motor não conta munição, então ele não vende;
     2. até duas melhorias de arma, armadura ou escudo que alguém do grupo sabe usar e ainda não tem;
     3. no máximo UM item mágico, só dos que alguma loja do mundo já vende (ele não traz poder novo), com a
        raridade até o teto do nível médio (SRD 5.1: comum e incomum no patamar 1, raro do 5, muito raro do 11,
        lendário e artefato nunca) e só às vezes;
     4. uma curiosidade de sabor sombrio (os itens mc_ abaixo);
     5. do segundo encontro em diante, UM item barato com um preço escuro opcional: uma lembrança, que custa
        trevas +1 a quem paga. Nunca obrigatório, nunca num item mágico, nunca acima de 50 po.
   PREÇO: o do SRD com ágio de 25% a 50% (o mágico, além disso, dentro da faixa de valor da raridade); ele compra
   do grupo a 40% do valor (a loja paga 50%); quantidade contada por item; cada herói paga com a própria bolsa.
   NUNCA VENDE: item de missão (k 'chave' ou chave: 1), item sem preço (prêmio de história), lendário, artefato,
   imunidade, +3 antes do nível 17. */
'use strict';
C.arquivo('mascate');

/* ---------- Ele ---------- */
C.pnj('mc_fardel', { n: 'Fardel, o mascate', desc: 'Mascate da estrada, homem velho, alto e magro, de capuz de lona encerada e chapéu de feltro por cima do capuz, com plaquinhas de estanho costuradas na aba. Um olho é leitoso. Puxa uma mula manca carregada de bolsas que não são dele. Fala pouco, não pechincha e parece saber o que falta na mochila de cada um.' });

/* ---------- O que só ele carrega (curiosidades: equilibradas contra os itens do SRD do mesmo preço) ---------- */
/* metade da cura da poção (2d4 + 2) por um quinto do preço: mais barata por PV, mais fraca por ação, e só dele
   (duas ou três por encontro); é o que um herói de nível 1, com 10 a 15 po no bolso, consegue pagar */
C.item('mc_cera_negra', { n: 'Cera Negra de Fechar Talho', k: 'consumivel', cura: '1d4+1', $: 10,
  desc: 'Um toco de cera escura com cheiro de cravo. Derretida na ferida, fecha o talho e arde como brasa. Recupera 1d4 + 1 PV. Dizem que é das velas que ficam acesas a noite inteira ao lado de quem não acordou.' });
C.item('mc_sal_vigilia', { n: 'Sal de Vigília', k: 'consumivel', arremesso: { d: '1d6', t: 'rad', vs: 'morto-vivo' }, $: 12,
  desc: 'Sal grosso que passou uma noite em cima da tampa de um caixão, na mão de quem vigiava. Jogado num morto que anda: 1d6 radiante.' });
C.item('mc_vela_velorio', { n: 'Vela de Velório, Curta', k: 'consumivel', remove: ['amedrontado'], $: 40,
  desc: 'Um resto de vela de velório, gasto até o meio. Acesa e cheirada de perto, devolve o fôlego a quem está tomado de medo. Encerra a condição amedrontado.' });
C.item('mc_luva_coveiro', { n: 'Luva Esquerda de Coveiro', k: 'acessorio', vantPer: ['medicina'], magico: 1, $: 90,
  desc: 'Couro grosso, gasto no polegar de tanto segurar o cabo da pá, e morno por dentro como se alguém tivesse acabado de tirá-la. Quem a calça sabe onde apertar uma ferida. Vantagem em Medicina.' });
C.item('mc_prumo', { n: 'Prumo de Abrir Cova', k: 'acessorio', vantPer: ['sobrevivencia'], magico: 1, $: 100,
  desc: 'Um peso de chumbo num fio encerado, desses de conferir se a cova ficou reta. Pendurado no dedo, puxa de leve para o lado da água e do caminho de volta. Vantagem em Sobrevivência.' });
C.item('mc_olho_vidro', { n: 'Olho de Vidro Morno', k: 'acessorio', vantPer: ['percepcao'], magico: 1, $: 250,
  desc: 'Um olho de vidro pintado à mão, de íris cinzenta. Esquenta na palma quando alguém se aproxima sem ser visto. Vantagem em Percepção.' });
/* a lembrança do quinto encontro: não se vende, não faz nada; quem carrega sabe que ele sabe onde ela está */
C.item('mc_plaquinha', { n: 'Plaquinha de Estanho em Branco', k: 'chave', $: 0,
  desc: 'Uma das plaquinhas do chapéu do mascate, sem risco nenhum. Fria, e mais pesada do que um pedaço de estanho tem o direito de ser.' });

/* a "loja" do fardo: o estoque é do encontro; LOJA.abrir vê estoque() e abre LOJA.abrirEstoque */
LOJAS.mc_fardo = { n: 'O fardo do mascate', itens: [], estoque: () => (typeof MASCATE !== 'undefined' ? MASCATE.estoqueLoja() : null) };

const MASCATE = {
  CFG: {
    MIN_DIAS: 3,          // dias fora (estrada, campo, acampamento) desde o último encontro
    MIN_CALENDARIO: 3,    // e dias de calendário
    TAXA: 0.3,            // chance por dia fora, passado o mínimo
    TETO_CHANCE: 0.85,
    APURO: 0.75,          // +75% na taxa por apuro (até MAX_APUROS)
    MAX_APUROS: 3,
    CRUZ: 1.75,           // encruzilhada
    AFRONTA: 3,           // quem tentou tomar o fardo à força espera três vezes mais
    AGIO: { urgente: 1.5, previne: 1.35, melhoria: 1.3, magico: 1.5, curiosidade: 1.25, basico: 1.35 },
    AGIO_MIN: 1.25, AGIO_MAX: 1.5,
    COMPRA: 0.4,          // ele paga 40% do valor (a loja paga 50%)
    MAGICO: { 1: 0.25, 2: 0.35, 3: 0.45, 4: 0.45 }, // chance do item mágico no estoque, por patamar
    /* no patamar 1, o item mágico também cabe no bolso do nível (po, já com o ágio; índice = nível): no 1 e no 2
       só as curiosidades mágicas, no 3 o Olho de Vidro, no 4 as incomuns das lojas; do 5 em diante, só o teto de raridade */
    TETO_MAGICO: [150, 150, 300, 500, 800],
    /* teto de preço (po, já com o ágio) de uma melhoria de arma ou armadura, pelo nível médio do grupo;
       calibrado pela riqueza medida por nível (docs/MASCATE.md) */
    TETO_MELHORIA: [60, 60, 100, 160, 350, 800, 1600, 2500, 3500, 5000, 6500],
    TETO_MELHORIA_ALTO: 9000,
    /* faixas de valor por raridade (SRD 5.1), em po */
    FAIXA: { comum: [50, 100], incomum: [101, 500], raro: [501, 5000], muito_raro: [5001, 50000] },
    ESCURO_MAX: 50,       // po: o preço escuro só vale para item de até 50 po no SRD
    ESCURO_TREVAS_MAX: 7, // quem já tem trevas 8 ou mais não paga assim
    MORTO_DIAS: 10        // o diamante interessa enquanto o templo ainda chama de volta (10 dias)
  },
  RARIDADES: ['mundano', 'comum', 'incomum', 'raro', 'muito_raro', 'lendario', 'artefato'],
  NOME_RAR: { mundano: 'de loja', comum: 'comum', incomum: 'incomum', raro: 'raro', muito_raro: 'muito raro', lendario: 'lendário', artefato: 'artefato' },
  /* raridade das poções (SRD 5.1) e das curiosidades; o resto sai das regras de raridade() */
  FIXA: { pocao: 'comum', pocao_maior: 'incomum', pocao_superior: 'raro', mc_cera_negra: 'mundano', mc_sal_vigilia: 'mundano', mc_vela_velorio: 'mundano', mc_luva_coveiro: 'comum', mc_prumo: 'comum', mc_olho_vidro: 'incomum' },
  CURIOSIDADES: { magicas: ['mc_luva_coveiro', 'mc_prumo', 'mc_olho_vidro'], simples: ['mc_cera_negra', 'mc_sal_vigilia', 'mc_vela_velorio'] },
  MARCIAIS: ['barbaro', 'guerreiro', 'paladino', 'patrulheiro', 'ladino'],
  FURTIVOS: ['ladino', 'patrulheiro', 'monge'],
  /* o arco: um passo por encontro, e cada passo espera o nível médio do grupo */
  ARCO: [{ cena: 'mc_m1', nv: 1 }, { cena: 'mc_m2', nv: 1 }, { cena: 'mc_m3', nv: 3 }, { cena: 'mc_m4', nv: 5 }, { cena: 'mc_m5', nv: 7 }],
  CENA_SEMPRE: 'mc_de_novo',
  /* o preço escuro: uma lembrança boa de quem paga (nunca de criança, nunca de nada que não se conte em voz alta) */
  LEMBRANCAS: ['o cheiro do pão numa manhã de inverno', 'a primeira vez que viu o mar', 'o nome do primeiro cavalo que montou', 'uma canção de colheita, inteira, do começo ao fim', 'a cor da porta de uma casa onde dormiu tranquilo', 'o gosto do primeiro vinho', 'o riso de um amigo de taverna que já morreu', 'uma noite de festa sem medo nenhum', 'o calor de um fogo depois de um dia de chuva', 'uma tarde de verão sem nada para fazer'],
  FLAGS: ['mc_aqui_estrada', 'mc_aqui_fogo', 'mc_aqui_cruz', 'mc_ve_ferida', 'mc_ve_veneno', 'mc_ve_morto', 'mc_ve_fome', 'mc_ve_mortos', 'mc_tem_magico', 'mc_tem_escuro', 'mc_lembra_afronta', 'mc_traz_plaquinha'],

  /* ---------- semente ---------- */
  hash(s) { let h = 2166136261 >>> 0; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; },
  rng(chave) {
    let a = MASCATE.hash(chave) || 1;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  },
  semente: extra => `${G.id}|${G.dia}|${G.local}|${extra || ''}`,

  /* ---------- estado no save (G.mc) ---------- */
  st() {
    if (typeof G === 'undefined' || !G) return null;
    const novo = { n: 0, arco: 0, desde: 0, fora: 0, ultimo: null, oferecidos: {}, hist: [], atual: null, seguir: null, gasto: 0, vendido: 0, escuros: 0 };
    if (!G.mc) G.mc = novo;
    else for (const [k, v] of Object.entries(novo)) if (G.mc[k] === undefined) G.mc[k] = v;
    return G.mc;
  },

  /* ---------- raridade (SRD 5.1) ---------- */
  ordemRar: r => MASCATE.RARIDADES.indexOf(r),
  rarPreco: po => (po <= 100 ? 'comum' : po <= 500 ? 'incomum' : po <= 5000 ? 'raro' : po <= 50000 ? 'muito_raro' : 'lendario'),
  patamar: nv => (nv <= 4 ? 1 : nv <= 10 ? 2 : nv <= 16 ? 3 : 4),
  tetoRaridade: nv => (nv >= 11 ? 'muito_raro' : nv >= 5 ? 'raro' : 'incomum'),
  /* o maior entre a raridade pelas regras (arma +1 incomum, +2 raro; armadura +1 rara; escudo +1 incomum;
     anel de proteção e resistência raros...) e a faixa de valor do preço do jogo */
  raridade(id) {
    const it = SRD.itens[id];
    if (!it || it.chave || it.k === 'chave') return 'artefato';
    if (MASCATE.FIXA[id]) return MASCATE.FIXA[id];
    if (!it.magico) return 'mundano';
    let r = 'comum';
    const sobe = x => { if (MASCATE.ordemRar(x) > MASCATE.ordemRar(r)) r = x; };
    if (it.imuDano || it.imuCond) sobe('muito_raro');
    if (it.k === 'arma') {
      const b = it.bonus || 0;
      sobe(b >= 3 ? 'muito_raro' : b >= 2 ? 'raro' : b >= 1 ? 'incomum' : 'comum');
      if (it.x || it.cdMagia) sobe(b >= 2 ? 'muito_raro' : 'raro');
    } else if (it.k === 'armadura') {
      const topo = { leve: 12, media: 15, pesada: 18 }[it.tipo] || it.ca;
      const b = (it.ca || 0) - topo;
      sobe(b >= 3 ? 'lendario' : b >= 2 ? 'muito_raro' : 'raro');
    } else if (it.k === 'escudo') {
      const b = (it.ca || 2) - 2;
      sobe(b >= 3 ? 'muito_raro' : b >= 2 ? 'raro' : 'incomum');
      if ((it.res || []).length) sobe('raro');
    } else if (it.k === 'acessorio') {
      if (it.ca || it.sv || it.svAtr || it.at || (it.res || []).length) sobe('raro');
      if ((it.cdMagia || 0) >= 2 || (it.atkMagia || 0) >= 2) sobe('raro'); else if (it.cdMagia || it.atkMagia) sobe('incomum');
      if (it.xVs) sobe('incomum');
      if ((it.vantPer || []).length >= 2) sobe('incomum');
    }
    sobe(MASCATE.rarPreco(it.$ || 0));
    return r;
  },
  /* pode estar no fardo para um grupo deste nível? */
  vendavel(id, nv) {
    const it = SRD.itens[id];
    if (!it || it.k === 'chave' || it.chave || !(it.$ > 0)) return false;
    if (it.imuDano || it.imuCond) return false;
    const r = MASCATE.raridade(id);
    if (r === 'lendario' || r === 'artefato') return false;
    if (MASCATE.ordemRar(r) > MASCATE.ordemRar(MASCATE.tetoRaridade(nv))) return false;
    if ((it.bonus || 0) >= 3 && nv < 17) return false;
    return true;
  },

  /* ---------- preço ---------- */
  preco(id, cat) {
    const C2 = MASCATE.CFG;
    const base = BOLSO.pc(precoItem(id));
    let p = Math.ceil(base * (C2.AGIO[cat] || 1.35));
    if (p >= 1000) p = Math.ceil(p / 100) * 100; else if (p >= 100) p = Math.ceil(p / 10) * 10;
    p = Math.min(p, Math.floor(base * C2.AGIO_MAX));
    p = Math.max(p, Math.ceil(base * C2.AGIO_MIN));
    const f = C2.FAIXA[MASCATE.raridade(id)];
    if (f) p = Math.min(Math.max(p, f[0] * 100), Math.round(f[1] * 100 * C2.AGIO_MAX));
    return Math.max(1, p);
  },
  tetoMelhoria: nv => (nv >= MASCATE.CFG.TETO_MELHORIA.length ? MASCATE.CFG.TETO_MELHORIA_ALTO : MASCATE.CFG.TETO_MELHORIA[Math.max(1, nv)]),

  /* ---------- o que o grupo é e o que falta ---------- */
  perfil(reg) {
    MASCATE._perfil = MASCATE._perfil || {};
    if (MASCATE._perfil[reg]) return MASCATE._perfil[reg];
    const R = REGIOES[reg];
    let t = 0, m = 0, v = 0, f = 0;
    for (const e of (R && R.enc) || []) for (const [id] of e.g || []) {
      const b = BEST[id], p = e.p || 1;
      t += p;
      if (!b) continue;
      if (b.tipo === 'morto-vivo') m += p;
      if ((b.ac || []).some(a => (a.c && a.c[0] === 'envenenado') || a.t === 'ven' || (a.x || []).some(y => y.t === 'ven'))) v += p;
      if ((b.vul || []).includes('fogo') || b.regen) f += p;
    }
    return (MASCATE._perfil[reg] = { mortos: t ? m / t : 0, veneno: t ? v / t : 0, fogo: t ? f / t : 0 });
  },
  regiao() {
    const v = G.viagem;
    const ult = v && Array.isArray(v.diario) ? v.diario.slice().reverse().find(e => (e.tipo === 'trecho' || e.tipo === 'campo') && REGIOES[e.reg]) : null;
    return (ult && ult.reg) || (LOCAIS[G.local] && LOCAIS[G.local].reg) || 'brumafunda';
  },
  conta(lista, f) { return lista.reduce((s, h) => s + Object.entries(mochilaDe(h)).filter(([id, q]) => q > 0 && SRD.itens[id] && f(SRD.itens[id], id)).reduce((a, [, q]) => a + q, 0), 0); },
  possui(lista, id) { return lista.some(h => qtdItem(h, id) > 0 || equipados(h).includes(id)); },
  analisar() {
    const g = H.grupo();
    const n = g.length || 1;
    const nv = g.length ? Math.max(1, Math.round(g.reduce((s, h) => s + (h.nivel || 1), 0) / g.length)) : 1;
    const reg = MASCATE.regiao();
    const fr = h => (H.pvMax(h) ? h.pv / H.pvMax(h) : 1);
    const feridos = g.filter(h => fr(h) < 0.5).sort((a, b) => fr(a) - fr(b));
    const racoes = g.map(h => qtdItem(h, 'racao'));
    const totalRacoes = racoes.reduce((a, b) => a + b, 0);
    const morte = h => ((G.mortos || []).find(m => m.id === h.id) || { dia: -999 }).dia;
    return {
      g, n, nv, reg, perfil: MASCATE.perfil(reg), feridos,
      curas: MASCATE.conta(g, it => it.k === 'consumivel' && !!it.cura),
      envenenados: g.filter(h => temCond(h, 'envenenado')),
      antidotos: MASCATE.conta(g, it => (it.remove || []).includes('envenenado')),
      mortos: G.herois.filter(h => h.morto && G.dia - morte(h) <= MASCATE.CFG.MORTO_DIAS),
      diamantes: MASCATE.conta(g, (it, id) => id === 'diamante'),
      racoes, totalRacoes, comidaFim: g.length > 0 && (racoes.some(r => r === 0) || totalRacoes < 2 * n),
      aguas: MASCATE.conta(g, it => !!(it.arremesso && it.arremesso.vs === 'morto-vivo')),
      fogos: MASCATE.conta(g, (it, id) => id === 'fogo_alquimico')
    };
  },
  apuros(a) {
    a = a || MASCATE.analisar();
    const l = [];
    if (a.feridos.length && a.curas < a.feridos.length) l.push('ferida');
    if (a.envenenados.length && !a.antidotos) l.push('veneno');
    if (a.mortos.length && !a.diamantes) l.push('morto');
    if (a.comidaFim) l.push('fome');
    return l;
  },
  /* a cura certa para o nível: [id, quantidade], a primeira é a principal */
  curasDoNivel: nv => (nv <= 2 ? [['mc_cera_negra', 2], ['pocao', 1]] : nv <= 4 ? [['pocao', 2], ['mc_cera_negra', 1]] : nv <= 8 ? [['pocao', 2], ['pocao_maior', 1]] : [['pocao_maior', 2], ['pocao_superior', 1]]),

  /* ---------- melhorias: arma, armadura ou escudo que alguém sabe usar e ainda não tem ---------- */
  _listas: null,
  lista(k) {
    if (!MASCATE._listas) {
      MASCATE._listas = {};
      for (const [id, it] of Object.entries(SRD.itens)) if (!it.magico && !it.chave && it.$ > 0 && ['arma', 'armadura', 'escudo'].includes(it.k)) (MASCATE._listas[it.k] = MASCATE._listas[it.k] || []).push(id);
    }
    return MASCATE._listas[k] || [];
  },
  dano(h, id, comEscudo) {
    const it = id && SRD.itens[id];
    if (!it || it.k !== 'arma') return 1 + H.mod(h, 'for');
    const b = it.base ? SRD.itens[it.base] : it;
    const p = b.p || [];
    const dado = !comEscudo && b.dv && !p.includes('distancia') ? b.dv : b.d;
    const mod = p.includes('distancia') && !p.includes('arremesso') ? H.mod(h, 'des') : p.includes('acuidade') ? Math.max(H.mod(h, 'for'), H.mod(h, 'des')) : H.mod(h, 'for');
    return U.media(dado) + mod + (it.bonus || 0) + (it.x ? U.media(it.x.d) : 0);
  },
  melhorias(a) {
    const teto = MASCATE.tetoMelhoria(a.nv) * 100;
    const out = [];
    for (const h of a.g) {
      const eq = h.eq || {};
      let melhor = null;
      const ver = (id, ganho, tipo) => {
        if (!(ganho > 0) || MASCATE.possui(a.g, id) || !MASCATE.vendavel(id, a.nv)) return;
        const p = MASCATE.preco(id, 'melhoria');
        if (p > teto) return;
        const nota = ganho / Math.sqrt(p);
        if (!melhor || nota > melhor.nota) melhor = { h, id, ganho, tipo, p, nota };
      };
      const caAgora = H.ca(h);
      for (const id of MASCATE.lista('armadura')) {
        const it = SRD.itens[id];
        if (!H.proficienteArmadura(h, id) || (it.forMin && H.atr(h, 'for') < it.forMin) || (it.furt && MASCATE.FURTIVOS.includes(h.classe))) continue;
        ver(id, (H.ca(Object.assign({}, h, { eq: Object.assign({}, eq, { armadura: id }) })) - caAgora) * 2, 'armadura');
      }
      const arma = eq.arma && SRD.itens[eq.arma];
      const ab = arma && (arma.base ? SRD.itens[arma.base] : arma);
      const duas = !!(ab && (ab.p || []).includes('duas_maos'));
      if (!eq.escudo && !duas && H.proficienteArmadura(h, 'escudo') && MASCATE.MARCIAIS.concat(['clerigo', 'druida']).includes(h.classe)) ver('escudo', 4 - (ab && ab.dv ? 1 : 0), 'escudo');
      if (MASCATE.MARCIAIS.includes(h.classe)) {
        const longe = !!(ab && (ab.p || []).includes('distancia') && !(ab.p || []).includes('arremesso'));
        const d0 = MASCATE.dano(h, eq.arma, !!eq.escudo);
        for (const id of MASCATE.lista('arma')) {
          const it = SRD.itens[id], p = it.p || [];
          if (!H.proficienteArma(h, id)) continue;
          if ((p.includes('distancia') && !p.includes('arremesso')) !== longe) continue;
          if (eq.escudo && p.includes('duas_maos')) continue;
          ver(id, MASCATE.dano(h, id, !!eq.escudo) - d0, 'arma');
        }
      }
      if (melhor) out.push(melhor);
    }
    return out.sort((x, y) => y.nota - x.nota);
  },

  /* ---------- o item mágico: só o que alguma loja do mundo vende ---------- */
  poolMagico() {
    const s = new Set();
    for (const L of Object.values(LOJAS)) for (const id of L.itens || []) { const it = SRD.itens[id]; if (it && it.magico && !it.chave && it.k !== 'chave' && it.$ > 0) s.add(id); }
    return [...s].sort();
  },
  usavel(h, id) {
    const it = SRD.itens[id], cls = SRD.classes[h.classe] || {};
    if (!it) return false;
    if (it.k === 'arma') return H.proficienteArma(h, id) && (MASCATE.MARCIAIS.includes(h.classe) || (!!it.cdMagia && !!cls.conj));
    if (it.k === 'armadura' || it.k === 'escudo') return H.proficienteArmadura(h, id);
    if (it.cdMagia || it.atkMagia) return !!cls.conj;
    if (it.xVs) return MASCATE.MARCIAIS.includes(h.classe);
    return true;
  },
  /* o item mágico do encontro: dos que as lojas vendem ou uma curiosidade mágica dele, que alguém do grupo use,
     que ninguém tenha ainda, e no patamar 1 dentro do bolso do nível (TETO_MAGICO); repetir oferta pesa menos */
  escolherMagico(a, rnd) {
    const st = MASCATE.st();
    const vivos = G.herois.filter(h => !h.morto);
    const teto = a.nv < MASCATE.CFG.TETO_MAGICO.length ? MASCATE.CFG.TETO_MAGICO[a.nv] * 100 : Infinity;
    const cands = MASCATE.poolMagico().concat(MASCATE.CURIOSIDADES.magicas)
      .filter(id => MASCATE.vendavel(id, a.nv) && !MASCATE.possui(vivos, id) && a.g.some(h => MASCATE.usavel(h, id)) && MASCATE.preco(id, MASCATE.CURIOSIDADES.magicas.includes(id) ? 'curiosidade' : 'magico') <= teto);
    if (!cands.length) return null;
    const pesos = cands.map(id => 1 / (1 + 2 * ((st.oferecidos || {})[id] || 0)));
    let r = rnd() * pesos.reduce((s, p) => s + p, 0);
    for (let i = 0; i < cands.length; i++) { r -= pesos[i]; if (r <= 0) return cands[i]; }
    return cands[cands.length - 1];
  },
  /* a curiosidade de sempre é das simples (a mágica só entra na vaga do item mágico) */
  escolherCuriosidade(a, rnd, tem) {
    const lista = MASCATE.CURIOSIDADES.simples.filter(id => !tem(id) && MASCATE.vendavel(id, a.nv));
    return lista.length ? lista[Math.floor(rnd() * lista.length)] : null;
  },

  /* ---------- o estoque do encontro ---------- */
  gerarEstoque(ponto, a) {
    const st = MASCATE.st();
    a = a || MASCATE.analisar();
    const rnd = MASCATE.rng(MASCATE.semente('estoque|' + st.n));
    const nv = a.nv;
    const itens = [];
    const tem = id => itens.some(x => x.id === id);
    const nome = h => (h ? String(h.nome).split(' ')[0] : '');
    const add = (id, q, cat, nota) => {
      if (!SRD.itens[id] || tem(id) || !(q > 0) || !MASCATE.vendavel(id, nv)) return null;
      const x = { id, q: Math.round(q), cat, preco: MASCATE.preco(id, cat), rar: MASCATE.raridade(id), nota: nota || '' };
      itens.push(x);
      return x;
    };
    /* 1. o que falta agora */
    const curas = MASCATE.curasDoNivel(nv);
    if (a.feridos.length && a.curas < a.feridos.length) curas.forEach(([id, q], i) => add(id, i === 0 ? Math.min(3, Math.max(q, a.feridos.length - a.curas)) : q, 'urgente', i === 0 ? `para a ferida de ${nome(a.feridos[0])}` : ''));
    else if (!a.curas) add(curas[0][0], 1, 'previne', 'ninguém carrega cura');
    if (a.envenenados.length && !a.antidotos) add('antidoto', Math.min(2, a.envenenados.length), 'urgente', `para ${U.lista(a.envenenados.map(nome))}`);
    if (a.mortos.length && !a.diamantes) add('diamante', 1, 'urgente', `para chamar ${nome(a.mortos[0])} de volta`);
    if (a.comidaFim) add('racao', U.clamp(a.n * 3 - a.totalRacoes, 3, 12), 'urgente', 'as mochilas estão murchas');
    if (a.perfil.mortos >= 0.3 && a.aguas < 2) add(nv <= 2 ? 'mc_sal_vigilia' : 'agua_benta', nv <= 2 ? 3 : 2, 'previne', 'nesta terra os mortos andam');
    if (a.perfil.veneno >= 0.15 && !a.antidotos) add('antidoto', 1, 'previne', 'aqui o que morde envenena');
    if (a.perfil.fogo >= 0.09 && !a.fogos) add('fogo_alquimico', 1, 'previne', 'o que mora aqui teme o fogo');
    /* 2. melhorias para o grupo (até duas, uma por herói) */
    for (const m of MASCATE.melhorias(a).slice(0, 2)) add(m.id, 1, 'melhoria', `${nome(m.h)} sabe usar`);
    /* 3. no máximo um item mágico, e só às vezes (a curiosidade mágica dele também ocupa a mesma vaga) */
    let magico = null;
    if (rnd() < MASCATE.CFG.MAGICO[MASCATE.patamar(nv)]) {
      const id = MASCATE.escolherMagico(a, rnd);
      const quem = id ? a.g.find(h => MASCATE.usavel(h, id)) : null;
      const cur = id && MASCATE.CURIOSIDADES.magicas.includes(id);
      if (id) magico = add(id, 1, cur ? 'curiosidade' : 'magico', `${MASCATE.NOME_RAR[MASCATE.raridade(id)]}${cur ? ', curiosidade' : ''}${quem && !cur ? ' · ' + nome(quem) + ' saberia usar' : ''}`);
      if (magico) { magico.magico = 1; st.oferecidos[id] = (st.oferecidos[id] || 0) + 1; }
    }
    /* 4. uma curiosidade simples, se a vaga mágica não trouxe uma */
    if (!(magico && magico.cat === 'curiosidade')) { const cur = MASCATE.escolherCuriosidade(a, rnd, tem); if (cur) add(cur, 2, 'curiosidade', 'curiosidade'); }
    /* 5. o básico, se o fardo ficou magro */
    if (itens.length < 3) add('racao', 3, 'basico', '');
    if (itens.length < 3) add(curas[0][0], 1, 'basico', '');
    /* 6. o preço escuro, do segundo encontro em diante: num item barato, de preferência o mais urgente */
    if (st.n >= 1) {
      const ok = itens.filter(x => !SRD.itens[x.id].magico && SRD.itens[x.id].k === 'consumivel' && precoItem(x.id) <= MASCATE.CFG.ESCURO_MAX);
      const alvo = ok.find(x => x.cat === 'urgente') || ok[Math.floor(rnd() * ok.length)];
      if (alvo) alvo.escuro = { tipo: 'lembranca', trevas: 1, rotulo: 'ou uma lembrança', aviso: 'trevas +1 para quem paga assim; só uma unidade', texto: 'Por este, ele aceita outra coisa no lugar do ouro: uma lembrança boa, contada baixinho, só para ele. Quem conta não esquece que o dia existiu. Esquece o que havia nele.' };
    }
    return { dia: G.dia, local: G.local, tipo: ponto && ponto.tipo || 'estrada', nv, itens, apuros: MASCATE.apuros(a) };
  },
  /* o estoque que a janela da loja mostra (LOJAS.mc_fardo.estoque) */
  estoqueLoja() {
    const st = MASCATE.st();
    if (!st) return null;
    if (!st.atual || !Array.isArray(st.atual.itens)) st.atual = MASCATE.gerarEstoque({ tipo: 'estrada' }, MASCATE.analisar());
    const ids = st.atual.itens.map(x => x.id);
    try { if (typeof BIBLIOTECA !== 'undefined' && BIBLIOTECA && typeof BIBLIOTECA.ver === 'function') BIBLIOTECA.ver(ids); } catch (e) { console.error(e); }
    return {
      n: G.flags.mc_nome_fardel ? 'O fardo de Fardel' : 'O fardo do mascate',
      itens: st.atual.itens,
      compraFator: MASCATE.CFG.COMPRA,
      aviso: 'Ele não pechincha, e paga pouco pelo que compra. O que tem, tem pouco.',
      sair: 'Fechar o fardo',
      aoComprar: (x, h, q, pc) => { st.gasto = (st.gasto || 0) + pc; },
      aoVender: (id, h, pc) => { st.vendido = (st.vendido || 0) + pc; },
      aoEscuro: (x, h) => MASCATE.pagarEscuro(x, h)
    };
  },
  pagarEscuro(x, h) {
    if ((h.trevas || 0) > MASCATE.CFG.ESCURO_TREVAS_MAX) { UI.toast(`Ele olha para ${h.nome} e fecha a mão: — Desse aí eu não tiro mais nada.`, 'mau'); return null; }
    const lem = MASCATE.LEMBRANCAS[Math.floor(MASCATE.rng(MASCATE.semente('lembranca|' + h.id))() * MASCATE.LEMBRANCAS.length)];
    aplicarEfeitos([{ trevas: 1, em: 'ator' }], { ator: h.id });
    registrar(`${h.nome} pagou o mascate com uma lembrança: ${lem}.`);
    const st = MASCATE.st(); st.escuros = (st.escuros || 0) + 1;
    return `${h.nome} conta a ele ${lem}, baixinho, e recebe ${SRD.itens[x.id].n}. Do dia, fica só a certeza de que existiu. Trevas ${h.trevas}.`;
  },

  /* ---------- quando ele aparece ---------- */
  /* a Encruzilhada da Forca, e todo lugar sem povoado e sem serviço (nada de abadia, templo ou estalagem) onde se
     cruzam três estradas ou mais */
  encruzilhada(id) {
    if (id === 'encruzilhada') return true;
    if (!LOCAIS[id] || COMIDA.povoado(id) || (LOCAIS[id].serv || []).length) return false;
    let n = 0;
    for (const [a, b, , o] of ESTRADAS) if ((a === id || b === id) && !(o && (o.mar || o.oculta))) n++;
    return n >= 3;
  },
  temPlaquinha: () => H.grupo().some(h => qtdItem(h, 'mc_plaquinha') > 0),
  /* a chance neste ponto (ponto = { tipo, dias, cruz }); st.desde já conta os dias deste trecho */
  chance(ponto) {
    const st = MASCATE.st(), C2 = MASCATE.CFG;
    if (!st.n) return (ponto.dias || 0) > 0 ? 1 : 0;
    const af = G.flags.mc_afrontado ? C2.AFRONTA : 1;
    if (G.dia - (st.ultimo || 0) < C2.MIN_CALENDARIO * af) return 0;
    const alem = Math.min(ponto.dias || 0, st.desde - C2.MIN_DIAS * af);
    if (alem <= 0) return 0;
    const ap = Math.min(C2.MAX_APUROS, MASCATE.apuros().length);
    const plaq = ap && MASCATE.temPlaquinha() ? 0.5 : 0;
    const taxa = Math.min(C2.TETO_CHANCE, C2.TAXA * (1 + C2.APURO * (ap + plaq)) * (ponto.cruz ? C2.CRUZ : 1));
    return 1 - Math.pow(1 - taxa, alem);
  },
  /* conta os dias fora e decide, com semente; não abre nada (o teste usa direto) */
  decidir(ponto) {
    const st = MASCATE.st();
    if (!st || !G.flags || !G.flags.prologo_fim || G.final) return { aparece: false, chance: 0 };
    const d = Math.max(0, ponto.dias || 0);
    st.desde = Math.round((st.desde + d) * 2) / 2;
    st.fora = Math.round(((st.fora || 0) + d) * 2) / 2;
    if (ponto.sem || !d) return { aparece: false, chance: 0 };
    const chance = MASCATE.chance(ponto);
    const aparece = chance >= 1 || (chance > 0 && MASCATE.rng(MASCATE.semente('aparece|' + ponto.tipo))() < chance);
    return { aparece, chance };
  },
  /* o encontro conta (o teste de frequência chama só isto) */
  registrarEncontro() { const st = MASCATE.st(); st.n++; st.ultimo = G.dia; st.desde = 0; return st.n; },
  /* chamado pelos ganchos: o trecho que acabou (estrada, campo) ou a noite fora (acampamento) */
  tentar(tipo, extra) {
    try {
      if (MASCATE._pular || typeof G === 'undefined' || !G || G.cena || G.combate || G.final) return false;
      let ponto;
      if (tipo === 'acampamento') {
        if (COMIDA.povoado(G.local)) return false;
        ponto = { tipo, dias: 1, cruz: MASCATE.encruzilhada(G.local) };
      } else {
        const v = G.viagem;
        if (!v || !Array.isArray(v.diario)) return false;
        const novos = v.diario.filter(e => (e.tipo === 'trecho' || e.tipo === 'campo') && !e.mc);
        if (!novos.length) return false;
        novos.forEach(e => { e.mc = 1; });
        const ult = novos[novos.length - 1];
        ponto = { tipo: 'estrada', dias: novos.filter(e => !e.mar).reduce((s, e) => s + (e.dias || 0), 0), cruz: MASCATE.encruzilhada(G.local), sem: !!ult.evento || !!ult.mar, ult };
      }
      if (!MASCATE.decidir(ponto).aparece) return false;
      MASCATE.encontro(ponto, extra);
      return true;
    } catch (e) { console.error(e); return false; }
  },
  limparFlags() { if (G && G.flags) for (const f of MASCATE.FLAGS) delete G.flags[f]; },
  marcarFlags(ponto, a, est, lembra) {
    MASCATE.limparFlags();
    const F = G.flags;
    F[ponto.tipo === 'acampamento' ? 'mc_aqui_fogo' : ponto.cruz ? 'mc_aqui_cruz' : 'mc_aqui_estrada'] = true;
    const ap = est.apuros || [];
    if (ap.includes('ferida')) F.mc_ve_ferida = true;
    if (ap.includes('veneno')) F.mc_ve_veneno = true;
    if (ap.includes('morto')) F.mc_ve_morto = true;
    if (ap.includes('fome')) F.mc_ve_fome = true;
    if (a.perfil.mortos >= 0.3) F.mc_ve_mortos = true;
    if (est.itens.some(x => x.cat === 'magico')) F.mc_tem_magico = true;
    if (est.itens.some(x => x.escuro)) F.mc_tem_escuro = true;
    if (lembra) F.mc_lembra_afronta = true;
    if (MASCATE.temPlaquinha()) F.mc_traz_plaquinha = true;
  },
  escolherCena(a) {
    const st = MASCATE.st();
    const p = MASCATE.ARCO[st.arco];
    if (p && a.nv >= p.nv) { st.arco++; if (st.arco >= MASCATE.ARCO.length) G.flags.mc_arco_fim = true; return p.cena; }
    return MASCATE.CENA_SEMPRE;
  },
  encontro(ponto, extra) {
    const st = MASCATE.st();
    const a = MASCATE.analisar();
    const est = MASCATE.gerarEstoque(ponto, a);
    st.atual = est;
    MASCATE.registrarEncontro();
    const lembra = !!G.flags.mc_afrontado;
    delete G.flags.mc_afrontado;
    MASCATE.marcarFlags(ponto, a, est, lembra);
    const cena = MASCATE.escolherCena(a);
    est.cena = cena;
    st.hist.push({ n: st.n, dia: G.dia, local: G.local, tipo: ponto.tipo, cruz: !!ponto.cruz, cena, nv: a.nv, apuros: est.apuros, itens: est.itens.map(x => x.id) });
    if (st.hist.length > 40) st.hist.splice(0, st.hist.length - 40);
    st.seguir = extra && extra.seguir ? extra.seguir : null;
    if (ponto.ult) ponto.ult.evento = C.cenas[cena] ? C.cenas[cena].t : 'O homem da mula manca';
    registrar(ponto.tipo === 'acampamento' ? `No acampamento, perto de ${LOCAIS[G.local].n}, um mascate de mula manca sentou do outro lado do fogo.` : `Na estrada, perto de ${LOCAIS[G.local].n}, um mascate de mula manca esperava o grupo.`);
    if (typeof UI !== 'undefined') UI.aba = 'local';
    CENA.abrir(cena, { origem: ponto.tipo === 'acampamento' ? 'mascate' : 'viagem', ator: (a.feridos[0] || a.g[0] || {}).id || null });
  },
  /* depois da cena dele: a parada, a chegada ou a noite do acampamento seguem como seguiriam */
  seguir(s) {
    MASCATE._pular = true;
    try {
      if (s === 'acampar') { ESTRADA.acampar(); return true; }
      if (!G.viagem) return false;
      if (s === 'chegar') { VIAGEM.chegar(); return true; }
      if (String(s).indexOf('parada:') === 0) { VIAGEM.parada(String(s).slice(7)); return true; }
      return false;
    } finally { MASCATE._pular = false; }
  },

  /* ---------- ganchos (cada um chama a versão anterior) ---------- */
  instalar() {
    if (MASCATE._instalado) return;
    MASCATE._instalado = true;
    if (typeof VIAGEM !== 'undefined') {
      const parada0 = VIAGEM.parada, chegar0 = VIAGEM.chegar;
      VIAGEM.parada = function (id) { if (MASCATE.tentar('estrada', { seguir: 'parada:' + id })) return undefined; return parada0.apply(this, arguments); };
      VIAGEM.chegar = function () { if (MASCATE.tentar('estrada', { seguir: 'chegar' })) return undefined; return chegar0.apply(this, arguments); };
    }
    if (typeof ESTRADA !== 'undefined' && ESTRADA.acampar) {
      const acampar0 = ESTRADA.acampar;
      ESTRADA.acampar = function () { if (MASCATE.tentar('acampamento', { seguir: 'acampar' })) return undefined; return acampar0.apply(this, arguments); };
    }
    if (typeof FLUXO !== 'undefined' && FLUXO.depoisDeCena) {
      const dep0 = FLUXO.depoisDeCena;
      FLUXO.depoisDeCena = function (cn) {
        if (cn && /^mc_/.test(String(cn.id || '')) && typeof G !== 'undefined' && G && G.mc) {
          MASCATE.limparFlags();
          const s = G.mc.seguir;
          G.mc.seguir = null;
          if (s) {
            if (FLUXO.gatilhos()) return undefined;
            if (MASCATE.seguir(s)) return undefined;
          }
        }
        return dep0.apply(this, arguments);
      };
    }
  }
};

if (typeof VIAGEM !== 'undefined' && typeof FLUXO !== 'undefined') MASCATE.instalar();
