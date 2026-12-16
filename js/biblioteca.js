/* Crônicas de Vaelmor — a Biblioteca: os itens (este arquivo) e o Bestiário (js/biblioteca_2.js), em abas na mesma janela.
   O catálogo de tudo o que se carrega por Vaelmor: armas, armaduras, escudos, poções, joias e os objetos das histórias,
   cada um com a imagem de um objeto real de museu (js/acervo_itens.js). Abre pela aba "Biblioteca" da barra, num
   modal largo que serve em qualquer tela (até no meio da luta).

   Duas visões (o Modo do mestre fica em js/mestre.js):
     jogador  vê só o que o grupo já TEVE (na mochila ou no equipamento de alguém, ou forjado pelo grupo); a ficha traz o
              essencial para usar, em palavras: tipo, descrição e o que o item faz. Sem preço de tabela, sem fontes e sem
              números. O resto aparece como "ainda não encontrado", sem nome, descrição nem imagem.
     mestre   vê todos os itens, com a ficha inteira (os números do SRD), o preço e de onde cada um vem: lojas, o mascate,
              tesouros, saque, equipamento inicial e as cenas e missões que o dão (varrendo o fx do conteúdo).
   Ver um item numa loja não conta mais como tê-lo. O que o grupo já viu continua marcado à parte (G.vistos.itens, de
   lojas, do estoque do mascate e de qualquer lista com data-item="<id>"), mas a visão de jogador não usa.

     BIBLIOTECA.obter(ids)        marca como obtidos (G.obtidos = { id: 1 }); devolve quantos eram novos
     BIBLIOTECA.ver(ids)          marca como vistos (G.vistos.itens); devolve quantos eram novos
     BIBLIOTECA.teve(id)          o grupo já teve o item? (obtido ou criado pelo grupo, G.itensCriados)
     BIBLIOTECA.abrir(id?, aba?)  abre a Biblioteca (já na ficha do item, se vier; aba 'itens' ou 'bestiario')
     BIBLIOTECA.visivel(id)       a ficha aparece na visão atual?
     BIBLIOTECA.ficha(id)         jogador: { id, nome, tipo, categoria, magico, forcas: [..], desc, img } | null
                                  mestre:  o mesmo e mais { numeros: [[rótulo, valor]], preco, onde: [..], teve, viu }
     BIBLIOTECA.faltam()          quantos itens o grupo ainda não teve
     BIBLIOTECA.conteudo()        varredura do conteúdo (cacheada): { itens: { id: { txt, reg } }, lutas: { id: { txt, reg } } }
     ACOES.biblioteca_item(id)    abre na ficha do item (data-a="biblioteca_item" data-v="<id>"); item que o grupo ainda
                                  não teve mostra só imagem, nome e tipo (o mesmo que a loja mostra)
     ACOES.biblioteca()           abre a Biblioteca */
'use strict';

const BIBLIOTECA = {
  st: { aba: 'itens', tipo: 'todos', magico: 0, venda: 0, busca: '', sel: null, previa: null },
  GRUPOS: [['arma', 'Armas'], ['armadura', 'Armaduras'], ['escudo', 'Escudos'], ['consumivel', 'Poções e consumíveis'], ['acessorio', 'Acessórios e joias'], ['chave', 'Objetos de missão'], ['provisao', 'Provisões e componentes']],
  TIPO_N: { arma: 'Arma', armadura: 'Armadura', escudo: 'Escudo', consumivel: 'Consumível', acessorio: 'Acessório', chave: 'Objeto de missão', comida: 'Provisão', componente: 'Componente' },
  PROP_N: { acuidade: 'acuidade', leve: 'leve', arremesso: 'arremesso', versatil: 'versátil', distancia: 'à distância', duas_maos: 'duas mãos', pesada: 'pesada' },
  /* descrição dos itens comuns do SRD que não trazem uma */
  DESC: {
    adaga: 'Lâmina curta de dois gumes, que cabe na bota e na manga. A arma de quem não pode carregar outra.',
    bordao: 'Um cajado de madeira dura, da altura de um homem. Serve para caminhar e para quebrar uma cabeça.',
    maca: 'Cabeça de ferro com aletas num cabo curto. Amassa elmo e osso do mesmo jeito.',
    lanca: 'Haste de freixo com ponta de ferro. A arma mais velha das milícias, e ainda a mais comum.',
    azagaia: 'Lança curta e leve, feita para ser atirada antes de o inimigo chegar perto.',
    machadinha: 'Machado de mão, de rachar lenha e de arremessar. Quase toda casa tem uma atrás da porta.',
    dardo: 'Um punhado de pontas emplumadas, atiradas à mão. Pequenas, baratas e fáceis de esconder.',
    funda: 'Duas cordas trançadas e uma bolsa no meio. Pedra de rio não falta em lugar nenhum.',
    besta_leve: 'Arco curto montado numa coronha, armado com as mãos. Qualquer um aprende a disparar numa tarde.',
    arco_curto: 'Arco curto e recurvado, de chifre e tendão. Bom a cavalo e no mato fechado.',
    cimitarra: 'Lâmina curva de um gume só, leve na mão, feita para cortar passando.',
    espada_curta: 'Lâmina curta e larga, de estocar de perto. A espada de quem luta ombro a ombro.',
    espada_longa: 'A espada de cavaleiro: lâmina reta de dois gumes e cabo para uma ou duas mãos.',
    rapieira: 'Lâmina longa e fina, de ponta, com aros de ferro em volta da mão. Arma de duelo e de cidade.',
    machado_batalha: 'Machado de guerra de lâmina larga, para uma mão com escudo ou para as duas.',
    martelo_guerra: 'Cabeça de martelo de um lado e bico de ferro do outro. Feito para atravessar placa.',
    mangual: 'Cabo de madeira, corrente e uma cabeça de ferro. Contorna o escudo de quem se defende.',
    tridente: 'Forcado de três pontas de ferro, de pescador e de guarda de cais.',
    machado_grande: 'Machado de lâmina enorme, de usar com as duas mãos. Corta homem e porta.',
    espada_grande: 'Montante de lâmina comprida, quase da altura de quem a carrega. Abre caminho em fileira de lanças.',
    alabarda: 'Haste longa com lâmina de machado, ponta de lança e gancho. A arma das guardas de muralha.',
    arco_longo: 'Arco da altura de um homem, de madeira inteira. Pede braço forte e anos de treino.',
    besta_mao: 'Uma besta pequena, de uma mão só, para disparar de perto e esconder sob a capa.',
    couro: 'Peitoral e ombreiras de couro fervido em óleo e endurecido. Leve e silencioso.',
    couro_batido: 'Couro duro reforçado com rebites e plaquinhas de metal por dentro.',
    gibao_peles: 'Gibão grosso de peles e couro cru. Esquenta no inverno e segura um corte.',
    camisao_malha: 'Uma camisa de anéis de ferro entrelaçados, que se usa por baixo da roupa.',
    cota_escamas: 'Casaco de couro coberto de escamas de metal sobrepostas, como as de um peixe.',
    meia_armadura: 'Peitoral e espaldar de aço, com proteção nos braços e nas coxas. Deixa as pernas livres.',
    cota_malha: 'Cota de anéis de ferro até os joelhos, com mangas, sobre um gibão acolchoado.',
    cota_talas: 'Tiras de metal rebitadas sobre couro, com malha nas juntas.',
    placas: 'Armadura completa de placas de aço ajustadas ao corpo, da cabeça aos pés.',
    escudo: 'Escudo de madeira com borda de ferro, preso ao braço por correias.'
  },

  /* ---------- dados ---------- */
  itens: () => (typeof SRD !== 'undefined' && SRD.itens) || {},
  novo: id => typeof C !== 'undefined' && !!(C.itensNovos || {})[id],
  grupoDe(it) { return it.k === 'comida' || it.k === 'componente' || !BIBLIOTECA.GRUPOS.some(g => g[0] === it.k) ? 'provisao' : it.k; },
  deMissao: it => it.k === 'chave' || !!it.chave,
  mestre: () => typeof MESTRE !== 'undefined' && !!MESTRE.ativo(),
  temG: () => typeof G !== 'undefined' && !!G,
  vistos() {
    if (!BIBLIOTECA.temG()) return {};
    G.vistos = G.vistos || {};
    G.vistos.itens = G.vistos.itens || {};
    return G.vistos.itens;
  },
  ver(ids) {
    if (!BIBLIOTECA.temG()) return 0;
    const v = BIBLIOTECA.vistos(), S = BIBLIOTECA.itens();
    let n = 0;
    for (const id of [].concat(ids || [])) if (id && S[id] && !v[id]) { v[id] = 1; n++; }
    return n;
  },
  /* o que está agora nas mochilas e no equipamento de todos os heróis (vivos ou não) */
  naBagagem() {
    const ids = [];
    if (!BIBLIOTECA.temG()) return ids;
    for (const h of [].concat(G.herois || [], (G.mortos || []).filter(x => x && typeof x === 'object' && x.mochila))) {
      for (const [id, q] of Object.entries(h.mochila || {})) if (q > 0) ids.push(id);
      for (const v of Object.values(h.eq || {})) for (const id of [].concat(v || [])) if (id) ids.push(id);
    }
    return ids;
  },
  /* G.obtidos nasce com o que já está na bagagem (saves de antes desta regra) */
  obtidos() {
    if (!BIBLIOTECA.temG()) return {};
    if (!G.obtidos || typeof G.obtidos !== 'object') {
      G.obtidos = {};
      const S = BIBLIOTECA.itens();
      for (const id of BIBLIOTECA.naBagagem()) if (S[id]) G.obtidos[id] = 1;
    }
    return G.obtidos;
  },
  obter(ids) {
    if (!BIBLIOTECA.temG()) return 0;
    const o = BIBLIOTECA.obtidos(), S = BIBLIOTECA.itens();
    let n = 0;
    for (const id of [].concat(ids || [])) if (id && S[id] && !o[id]) { o[id] = 1; n++; }
    return n;
  },
  /* itens criados pelo grupo (a forja): G.itensCriados, lista de ids ou de { id }, ou mapa { id: ... } */
  criado(id) {
    if (!BIBLIOTECA.temG() || !G.itensCriados) return false;
    const c = G.itensCriados;
    if (Array.isArray(c)) return c.some(x => x === id || (x && x.id === id));
    return typeof c === 'object' && !!c[id];
  },
  teve: id => !!BIBLIOTECA.obtidos()[id] || BIBLIOTECA.criado(id),
  /* nomes das lojas que vendem o item (o armazém de toda vila conta uma vez) */
  lojasDe(id) {
    if (typeof LOJAS === 'undefined') return [];
    const nomes = [];
    for (const [lid, L] of Object.entries(LOJAS)) {
      let lista = L.itens || [];
      try { if (typeof LOJA !== 'undefined' && LOJA.itens) lista = LOJA.itens(lid) || lista; } catch (e) { /* loja sem estoque padrão */ }
      if (lista.includes(id) && L.n && !nomes.includes(L.n)) nomes.push(L.n);
    }
    return nomes;
  },
  /* o mascate pode trazer este item? Pergunta a MASCATE.podeVender(id), se existir; senão, segue as regras do fardo
     de js/mascate.js: o que é vendável no nível máximo, sem mágico que nenhuma loja venda, só as curiosidades dele,
     armas, armaduras e escudos comuns e os consumíveis de necessidade */
  NECESSIDADES: ['racao', 'pocao', 'pocao_maior', 'pocao_superior', 'antidoto', 'agua_benta', 'fogo_alquimico', 'diamante'],
  mascate(id) {
    if (typeof MASCATE === 'undefined' || !MASCATE) return false;
    try {
      if (typeof MASCATE.podeVender === 'function') return !!MASCATE.podeVender(id);
      const it = BIBLIOTECA.itens()[id];
      if (!it || typeof MASCATE.vendavel !== 'function' || !MASCATE.vendavel(id, (typeof SRD !== 'undefined' && SRD.NIVEL_MAX) || 10)) return false;
      const cur = MASCATE.CURIOSIDADES || {};
      if ([].concat(cur.magicas || [], cur.simples || []).includes(id)) return true;
      if (it.magico) return BIBLIOTECA.lojasDe(id).length > 0;
      if (['arma', 'armadura', 'escudo'].includes(it.k)) return true;
      return BIBLIOTECA.NECESSIDADES.includes(id);
    } catch (e) { /* o mascate ainda não sabe responder */ }
    return false;
  },
  aVenda: id => BIBLIOTECA.lojasDe(id).length > 0 || BIBLIOTECA.mascate(id),
  /* tesouro de masmorra e de contrato (as mesmas regras de GER.tesouro, js/gerador.js) */
  TESOURO_FIXO: ['pocao', 'pocao_maior', 'antidoto', 'agua_benta', 'fogo_alquimico', 'diamante'],
  tesouro(id) { const it = BIBLIOTECA.itens()[id]; return !!it && (BIBLIOTECA.TESOURO_FIXO.includes(id) || (!!it.magico && !it.chave && it.$ > 0 && it.$ <= 1700)); },
  /* equipamento inicial: as classes cujo kit traz o item */
  kits(id) {
    if (typeof SRD === 'undefined' || !SRD.classes) return [];
    if (id === 'racao') return ['todos os heróis'];
    return Object.values(SRD.classes).filter(c => c && c.kit && Object.values(c.kit).flat().includes(id)).map(c => c.n);
  },
  visivel: id => !!BIBLIOTECA.itens()[id] && (BIBLIOTECA.mestre() || BIBLIOTECA.teve(id)),
  faltam() { return Object.keys(BIBLIOTECA.itens()).filter(id => !BIBLIOTECA.teve(id)).length; },
  /* ordem da lista: por grupo; dentro dele, o comum antes do mágico e do que veio das histórias */
  ordem() {
    const S = BIBLIOTECA.itens(), ids = Object.keys(S);
    const peso = id => (S[id].magico || BIBLIOTECA.novo(id) || BIBLIOTECA.deMissao(S[id]) ? 1 : 0);
    const pos = Object.fromEntries(ids.map((id, i) => [id, i]));
    return ids.slice().sort((a, b) => peso(a) - peso(b) || pos[a] - pos[b]);
  },

  /* ---------- varredura do conteúdo (para o mestre e o Bestiário) ---------- */
  /* Quem dá cada item (fx com { item }, ou darItem('id') dentro de função) e quem luta com cada criatura
     (luta: { inim: [[id, n]] }, masmorras, tabelas de encontro). txt: rótulos para a ficha; reg: ids de REGIOES. */
  conteudo() {
    if (BIBLIOTECA._cont) return BIBLIOTECA._cont;
    const itens = {}, lutas = {};
    const S = BIBLIOTECA.itens(), B = typeof BEST !== 'undefined' ? BEST : {};
    const add = (mapa, id, txt, reg) => {
      const e = mapa[id] = mapa[id] || { txt: [], reg: [] };
      if (txt && !e.txt.includes(txt)) e.txt.push(txt);
      for (const r of [].concat(reg || [])) if (r && !e.reg.includes(r)) e.reg.push(r);
    };
    const RX = /darItem\(\s*['"]([a-z0-9_]+)['"]/g;
    const par = x => Array.isArray(x) && typeof x[0] === 'string' && B[x[0]];
    /* anda por um pedaço do conteúdo e anota o que achar com o rótulo dado (txt pode ser função das missões achadas) */
    const andar = (raiz, txt, reg) => {
      const vistos = new Set(), pilha = [raiz], achados = [], ms = [];
      const missoes = (typeof C !== 'undefined' && C && C.missoes) || {};
      while (pilha.length) {
        const o = pilha.pop();
        if (typeof o === 'function') { const s = Function.prototype.toString.call(o); if (s.includes('darItem(')) { let m; RX.lastIndex = 0; while ((m = RX.exec(s))) if (S[m[1]]) achados.push([itens, m[1]]); } continue; }
        if (!o || typeof o !== 'object' || vistos.has(o)) continue;
        vistos.add(o);
        if (Array.isArray(o.fx)) for (const f of o.fx) if (f) { if (typeof f.item === 'string' && S[f.item]) achados.push([itens, f.item]); if (f.missao && missoes[f.missao] && !ms.includes(missoes[f.missao].n)) ms.push(missoes[f.missao].n); }
        const l = o.luta && o.luta.inim ? o.luta.inim : Array.isArray(o.inim) ? o.inim.concat(Array.isArray(o.chefe) ? o.chefe : []) : Array.isArray(o.g) && typeof o.p === 'number' ? o.g : null;
        if (l) for (const x of l) { if (par(x)) achados.push([lutas, x[0]]); else if (Array.isArray(x)) for (const y of x) if (par(y)) achados.push([lutas, y[0]]); }
        if (Array.isArray(o)) { for (const v of o) if (v && (typeof v === 'object' || typeof v === 'function')) pilha.push(v); }
        else for (const k in o) { const v = o[k]; if (v && (typeof v === 'object' || typeof v === 'function')) pilha.push(v); }
      }
      if (!achados.length) return;
      const rot = typeof txt === 'function' ? txt(ms) : txt;
      for (const [mapa, id] of achados) add(mapa, id, rot, reg);
    };
    const L = typeof LOCAIS !== 'undefined' ? LOCAIS : {}, R = typeof REGIOES !== 'undefined' ? REGIOES : {};
    const regDe = l => (L[l] && L[l].reg) || null;
    try {
      if (typeof C !== 'undefined' && C) {
        /* de que regiões cada cena se abre: pelas ações e chegadas dos lugares e pelos eventos de estrada */
        const cenaReg = {};
        const marca = (cid, r) => { if (!cid || !r) return; for (const x of [].concat(r)) (cenaReg[cid] = cenaReg[cid] || []).includes(x) || cenaReg[cid].push(x); };
        for (const fonte of [C.acoes, C.chegadas]) for (const [l, lista] of Object.entries(fonte || {})) for (const a of [].concat(lista || [])) if (a && a.cena) marca(String(a.cena).split('.')[0], regDe(l));
        for (const e of Object.values(C.eventos || {})) if (e && e.cena) marca(String(e.cena).split('.')[0], e.reg);
        for (const [cid, c] of Object.entries(C.cenas || {})) if (c) andar(c, ms => `Cena «${c.t || cid}»${ms.length === 1 ? ` (missão ${ms[0]})` : ''}`, cenaReg[cid]);
        for (const [l, lista] of Object.entries(C.acoes || {})) andar(lista, `Em ${(L[l] && L[l].n) || l}`, regDe(l));
        for (const [l, lista] of Object.entries(C.chegadas || {})) andar(lista, `Ao chegar a ${(L[l] && L[l].n) || l}`, regDe(l));
        for (const e of Object.values(C.eventos || {})) if (e) andar(e, 'Evento de estrada', e.reg);
        if (C.gatilhos) andar(C.gatilhos, 'Acontecimento da história', null);
      }
      for (const [l, def] of Object.entries(L)) if (def && def.mas) andar(def.mas, `Masmorra: ${def.mas.n || 'sem nome'} (${def.n || l})`, def.reg);
      for (const [r, def] of Object.entries(R)) if (def && def.enc) andar(def.enc, `Encontros de estrada em ${def.n || r}`, r);
      if (typeof AMB !== 'undefined' && AMB && typeof AMB.autorais === 'function') {
        for (const aid of AMB.autorais()) {
          let a = null;
          try { a = AMB.resolver(aid); } catch (e) { a = null; }
          if (!a) continue;
          let reg = null;
          try { for (let p = aid; p; p = AMB.pai(p)) { if (/^reg:/.test(p)) { reg = p.slice(4); break; } if (/^lug:/.test(p) && regDe(p.slice(4).split('/')[0])) { reg = regDe(p.slice(4).split('/')[0]); break; } } } catch (e) { /* sem pai */ }
          andar({ pontos: a.pontos, encontros: a.encontros }, `Em ${a.n || aid}`, reg && R[reg] ? reg : null);
        }
      }
      /* as brigas que nascem das conversas (js/dialogo.js) */
      for (const id of Object.keys(B)) if (/^dlg_/.test(id)) add(lutas, id, 'Numa conversa que acaba em briga', null);
    } catch (e) { console.error(e); }
    BIBLIOTECA._cont = { itens, lutas };
    return BIBLIOTECA._cont;
  },

  /* ---------- ficha ---------- */
  dano(t) { const n = (typeof SRD !== 'undefined' && SRD.dano[t]) || t || ''; return ['fogo', 'frio', 'ven', 'ener'].includes(t) ? 'de ' + n : n; },
  lista: l => (typeof U !== 'undefined' ? U.lista(l) : l.join(', ')),
  preco(it) {
    if (!it.$) return '';
    return typeof BOLSO !== 'undefined' ? BOLSO.texto(BOLSO.pc(it.$)) : it.$ + ' po';
  },
  numeros(id) {
    const S = BIBLIOTECA.itens(), it = S[id], out = [];
    if (!it) return out;
    const per = l => BIBLIOTECA.lista(l.map(p => (SRD.pericias[p] || { n: p }).n));
    const cond = l => BIBLIOTECA.lista(l.map(c => ((SRD.cond[c] || { n: c }).n || c).toLowerCase()));
    if (it.k === 'arma') {
      const b = it.base && S[it.base] ? S[it.base] : it;
      const bon = it.bonus ? ' + ' + it.bonus : '';
      out.push(['Dano', `${b.d}${bon} ${BIBLIOTECA.dano(b.t)}${b.dv ? ` (${b.dv}${bon} com as duas mãos)` : ''}`]);
      if (it.x) out.push(['Dano extra', `+${it.x.d} ${BIBLIOTECA.dano(it.x.t)}`]);
      if (it.bonus) out.push(['Bônus', `+${it.bonus} no ataque e no dano`]);
      out.push(['Propriedades', (b.p || []).length ? b.p.map(p => BIBLIOTECA.PROP_N[p] || p).join(', ') : 'nenhuma']);
      if (it.base && S[it.base]) out.push(['Base', S[it.base].n]);
    }
    if (it.k === 'armadura') {
      out.push(['Classe de Armadura', `${it.ca}${it.tipo === 'leve' ? ' + DES' : it.tipo === 'media' ? ' + DES (máx. 2)' : ''}`]);
      if (it.forMin) out.push(['Força mínima', String(it.forMin)]);
      if (it.furt) out.push(['Furtividade', 'desvantagem']);
    }
    if (it.k === 'escudo') out.push(['Classe de Armadura', `+${it.ca}`]);
    if (it.k !== 'armadura' && it.k !== 'escudo' && it.ca) out.push(['Classe de Armadura', `+${it.ca}`]);
    if (it.sv) out.push(['Salvaguardas', `+${it.sv} em todas`]);
    if ((it.res || []).length) out.push(['Resistência', BIBLIOTECA.lista(it.res.map(t => SRD.dano[t] || t))]);
    if ((it.vantPer || []).length) out.push(['Vantagem', 'em ' + per(it.vantPer)]);
    if (it.at) out.push(['Atributo', Object.entries(it.at).map(([a, v]) => `+${v} em ${SRD.atr[a] || a}`).join(', ') + ' (máximo 20)']);
    if (it.atk) out.push(['Ataque', `+${it.atk}`]);
    if (it.cdMagia) out.push(['CD de magia', `+${it.cdMagia}`]);
    if (it.atkMagia) out.push(['Ataque de magia', `+${it.atkMagia}`]);
    if (it.xVs) out.push(['Contra ' + (it.xVs.tipo === 'morto-vivo' ? 'mortos-vivos' : it.xVs.tipo), `+${it.xVs.d} ${BIBLIOTECA.dano(it.xVs.t)} nos ataques com arma`]);
    if (it.cura) out.push(['Cura', `${it.cura} PV`]);
    if ((it.remove || []).length) out.push(['Encerra', cond(it.remove)]);
    if (it.arremesso) {
      const a = it.arremesso;
      out.push(['Arremesso', `${a.d} ${BIBLIOTECA.dano(a.t)}${a.vs ? ' em ' + (a.vs === 'morto-vivo' ? 'um morto-vivo' : a.vs) : ''}${a.cond ? `; o alvo fica ${cond([a.cond])}` : ''}`]);
    }
    return out;
  },
  /* ---------- o que o item faz, em palavras (visão de jogador: sem número nenhum) ---------- */
  DANO_P: { cort: 'cortes', perf: 'estocadas e flechas', cont: 'pancadas', fogo: 'fogo', frio: 'frio', raio: 'raios', trov: 'trovão', acido: 'ácido', ven: 'veneno', necro: 'energia necrótica', rad: 'luz radiante', psi: 'ataques à mente', ener: 'energia mágica' },
  GOLPE: { cort: 'Corta', perf: 'Perfura', cont: 'Esmaga' },
  EXTRA: { fogo: 'queima', frio: 'gela', necro: 'murcha a carne', ven: 'envenena', raio: 'dá choque', rad: 'fere com luz', acido: 'corrói', trov: 'estronda', psi: 'fere a mente', ener: 'fere com magia', cort: 'corta mais fundo', perf: 'fura mais fundo', cont: 'bate mais forte' },
  PROP_P: { acuidade: 'Pede mão ágil: serve a quem luta com destreza.', leve: 'Leve: dá para lutar com uma em cada mão.', arremesso: 'Pode ser arremessada.', versatil: 'Versátil: com as duas mãos, bate mais forte.', distancia: 'Fere de longe.', duas_maos: 'Pede as duas mãos.', pesada: 'Pesada: atrapalha quem é pequeno.' },
  ADJ: { for: 'forte', des: 'ágil', con: 'resistente', int: 'esperto', sab: 'atento', car: 'cativante' },
  intensidade(d) {
    const v = typeof U !== 'undefined' ? U.media(String(d || '').replace(/\s/g, '')) : 0;
    return v <= 2.5 ? 'fraco' : v <= 3.5 ? 'leve' : v <= 4.5 ? 'médio' : v <= 5.5 ? 'forte' : v <= 6.5 ? 'pesado' : 'muito pesado';
  },
  forcas(id) {
    const S = BIBLIOTECA.itens(), it = S[id], out = [];
    if (!it) return out;
    const condN = c => ((typeof SRD !== 'undefined' && SRD.cond[c] && SRD.cond[c].n) || c).toLowerCase();
    if (it.k === 'arma') {
      const b = it.base && S[it.base] ? S[it.base] : it;
      out.push(`${BIBLIOTECA.GOLPE[b.t] || 'Fere'}, com golpe ${BIBLIOTECA.intensidade(b.d)}.`);
      for (const p of b.p || []) if (BIBLIOTECA.PROP_P[p]) out.push(BIBLIOTECA.PROP_P[p]);
      if (it.bonus) out.push('Encantada: acerta e fere melhor que uma comum.');
      if (it.x) out.push(`A cada golpe, também ${BIBLIOTECA.EXTRA[it.x.t] || 'fere mais'}.`);
    }
    if (it.k === 'armadura') {
      out.push({ leve: 'Armadura leve: a agilidade de quem a veste ainda ajuda na defesa.', media: 'Armadura média: a agilidade ajuda só um pouco.', pesada: 'Armadura pesada: a defesa vem toda do metal.' }[it.tipo] || 'Protege o corpo.');
      out.push(it.ca <= 12 ? 'Protege pouco.' : it.ca <= 14 ? 'Protege bem.' : it.ca <= 16 ? 'Protege muito.' : 'Quase nada a atravessa.');
      if (it.forMin) out.push('Pede braço forte: quem é fraco anda mais devagar com ela.');
      if (it.furt) out.push('Faz barulho: atrapalha quem quer andar escondido.');
      if (it.magico) out.push('Encantada: protege mais que uma comum.');
    }
    if (it.k === 'escudo') { out.push('Protege quem o leva no braço.'); if (it.magico || it.ca > 2) out.push('Encantado: protege mais que um comum.'); }
    if (it.k !== 'armadura' && it.k !== 'escudo' && it.ca) out.push('Protege como uma armadura a mais.');
    if (it.sv) out.push('Ajuda a resistir a venenos, feitiços e armadilhas.');
    if ((it.res || []).length) out.push(`Protege de ${BIBLIOTECA.lista(it.res.map(t => BIBLIOTECA.DANO_P[t] || t))}.`);
    if ((it.vantPer || []).length) out.push(`Ajuda em ${BIBLIOTECA.lista(it.vantPer.map(p => ((typeof SRD !== 'undefined' && SRD.pericias[p]) || { n: p }).n))}.`);
    if (it.at) out.push(`Deixa quem o usa mais ${BIBLIOTECA.lista(Object.keys(it.at).map(a => BIBLIOTECA.ADJ[a] || a))}.`);
    if (it.atk) out.push('Ajuda a acertar.');
    if (it.cdMagia || it.atkMagia) out.push('Fortalece as magias de quem o usa.');
    if (it.xVs) out.push(`Fere muito mais os ${it.xVs.tipo === 'morto-vivo' ? 'mortos-vivos' : it.xVs.tipo}.`);
    if (it.cura) { const v = typeof U !== 'undefined' ? U.media(it.cura) : 0; out.push(v <= 4 ? 'Fecha cortes pequenos.' : v <= 8 ? 'Cura feridas leves.' : v <= 16 ? 'Cura feridas sérias.' : 'Cura feridas graves.'); }
    if ((it.remove || []).length) out.push(`Serve a quem está ${BIBLIOTECA.lista(it.remove.map(condN))}.`);
    if (it.arremesso) {
      const a = it.arremesso, efeito = BIBLIOTECA.EXTRA[a.t] || 'fere';
      out.push(`${a.vs ? `Atirado num ${a.vs}` : 'Atirado'}, ${efeito}${a.cond ? ` e deixa o alvo ${condN(a.cond)}` : ''}.`);
    }
    if (it.k === 'comida') out.push('Alimenta na estrada.');
    if (it.k === 'componente') out.push('Serve às magias que pedem um componente caro.');
    if (!out.length && BIBLIOTECA.deMissao(it)) out.push('Um objeto da história: guardem bem.');
    return out;
  },
  categoria(it) {
    const S = BIBLIOTECA.itens();
    if (it.k === 'arma') { const b = it.base && S[it.base] ? S[it.base] : it; return `${b.cat === 'simples' ? 'simples' : 'marcial'}, ${(b.p || []).includes('distancia') ? 'à distância' : 'corpo a corpo'}`; }
    if (it.k === 'armadura') return ({ leve: 'leve', media: 'média', pesada: 'pesada' })[it.tipo] || it.tipo || '';
    if (it.k === 'consumivel') return it.arremesso ? 'de arremesso' : it.cura ? 'de cura' : 'remédio';
    if (it.k === 'chave') return 'da história';
    if (it.k === 'comida') return 'comida de viagem';
    if (it.k === 'componente') return 'componente de magia';
    return it.magico ? '' : 'comum';
  },
  /* de onde o item vem (visão do mestre) */
  onde(id) {
    const out = [], lojas = BIBLIOTECA.lojasDe(id);
    if (lojas.length) out.push(`À venda: ${BIBLIOTECA.lista(lojas)}.`);
    if (BIBLIOTECA.mascate(id)) out.push('Às vezes com um mascate da estrada.');
    const kits = BIBLIOTECA.kits(id);
    if (kits.length) out.push(`Equipamento inicial: ${BIBLIOTECA.lista(kits)}.`);
    if (BIBLIOTECA.tesouro(id)) out.push('Às vezes num tesouro de masmorra ou de contrato.');
    if (id === 'pocao') out.push('Às vezes nos corpos, depois de uma luta vencida.');
    const c = (BIBLIOTECA.conteudo().itens[id] || { txt: [] }).txt;
    if (c.length) out.push(`Dado em: ${BIBLIOTECA.lista(c.slice(0, 10))}${c.length > 10 ? ` e mais ${c.length - 10}` : ''}.`);
    if (BIBLIOTECA.criado(id)) out.push('Forjado pelo grupo.');
    if (!out.length) out.push('Achado pelo caminho.');
    return out;
  },
  /* a descrição na visão de jogador: sem bônus, dado nem termo de regra (o que o item faz já vem em palavras);
     frase que só tinha números sai; sem nada que sobre, a descrição do item comum que serve de base */
  descJogador(id) {
    const S = BIBLIOTECA.itens(), it = S[id];
    if (!it) return '';
    const REGRA = /\d|\b(CA|PV|CD|ND|XP)\b|salvaguarda|vantagem|resist[eê]ncia a dano|condi[cç][aã]o|recupera/i;
    const limpar = d => (String(d || '').match(/[^.!?]+[.!?]*/g) || []).map(s => s.trim()
      .replace(/;\s*[+−-]?\d+d\d+[^.;]*/g, '').replace(/\s*[+−-]\d+(?=[\s.;,:]|$)/g, '').replace(/\s+([.;,])/g, '$1').trim())
      .filter(s => s && !REGRA.test(s) && s.replace(/[.!?;,]/g, '').trim().split(/\s+/).length > 2).join(' ');
    return limpar(it.desc) || limpar(BIBLIOTECA.DESC[id]) || (it.base ? limpar(S[it.base] && S[it.base].desc) || limpar(BIBLIOTECA.DESC[it.base]) : '');
  },
  /* o nome sem o preço que alguns trazem entre parênteses ("Diamante (300 po)"), fora do Modo do mestre */
  nome(it) { const n = String((it && it.n) || ''); return BIBLIOTECA.mestre() ? n : n.replace(/\s*\([^)]*\d[^)]*\)\s*$/, '') || n; },
  ficha(id) {
    const it = BIBLIOTECA.itens()[id];
    if (!it || !BIBLIOTECA.visivel(id)) return null;
    const mestre = BIBLIOTECA.mestre();
    const f = {
      id, nome: BIBLIOTECA.nome(it), tipo: BIBLIOTECA.TIPO_N[it.k] || it.k, categoria: BIBLIOTECA.categoria(it), magico: !!it.magico,
      forcas: BIBLIOTECA.forcas(id), desc: mestre ? it.desc || BIBLIOTECA.DESC[id] || '' : BIBLIOTECA.descJogador(id),
      img: typeof ITENS_IMG !== 'undefined' ? ITENS_IMG.de(id) : null
    };
    if (!mestre) return f;
    const venda = BIBLIOTECA.aVenda(id), preco = BIBLIOTECA.preco(it);
    return Object.assign(f, {
      mestre: 1, numeros: BIBLIOTECA.numeros(id),
      preco: preco ? (venda ? preco : `${preco} (valor; não está à venda)`) : 'sem preço: não se compra nem se vende',
      onde: BIBLIOTECA.onde(id), teve: BIBLIOTECA.teve(id), viu: !!BIBLIOTECA.vistos()[id]
    });
  },
  resumo(it, id) {
    const S = BIBLIOTECA.itens();
    if (!BIBLIOTECA.mestre()) return BIBLIOTECA.categoria(it) || (BIBLIOTECA.TIPO_N[it.k] || '').toLowerCase();
    if (it.k === 'arma') { const b = it.base && S[it.base] ? S[it.base] : it; return `${b.d}${it.bonus ? '+' + it.bonus : ''} ${(SRD.dano[b.t] || '')}`; }
    if (it.k === 'armadura') return `CA ${it.ca}`;
    if (it.k === 'escudo') return `+${it.ca} CA`;
    if (it.cura) return `cura ${it.cura}`;
    if (it.arremesso) return `${it.arremesso.d} ${SRD.dano[it.arremesso.t] || ''}`;
    if (BIBLIOTECA.deMissao(it)) return 'da história';
    return BIBLIOTECA.preco(it) || '';
  },

  /* ---------- tela ---------- */
  norm: s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(),
  esc: s => (typeof U !== 'undefined' ? U.esc(s) : String(s)),
  passa(id, it, vis) {
    const st = BIBLIOTECA.st;
    if (st.tipo !== 'todos' && BIBLIOTECA.grupoDe(it) !== st.tipo) return false;
    if (st.magico && !(it.magico && vis)) return false;
    if (st.venda && !(BIBLIOTECA.mestre() && BIBLIOTECA.aVenda(id))) return false;
    if (st.busca && (!vis || !BIBLIOTECA.norm(it.n).includes(BIBLIOTECA.norm(st.busca)))) return false;
    return true;
  },
  card(id, it, vis) {
    if (!vis) return '<div class="bib-card oculto" aria-label="Item ainda não encontrado"><span class="bib-vazio" aria-hidden="true">?</span><b>Ainda não encontrado</b></div>';
    const img = typeof ITENS_IMG !== 'undefined' ? ITENS_IMG.html(id, 'm') : '';
    const mestre = BIBLIOTECA.mestre(), teve = mestre && BIBLIOTECA.teve(id);
    return `<button class="bib-card${BIBLIOTECA.st.sel === id ? ' sel' : ''}" data-a="bib_sel" data-v="${id}" data-bn="${BIBLIOTECA.esc(BIBLIOTECA.norm(it.n))}">
      <span class="bib-mold">${img || '<span class="bib-vazio" aria-hidden="true">·</span>'}${it.magico ? '<i class="bib-magia" title="Mágico">✦</i>' : ''}${teve ? '<i class="bib-teve" title="O grupo já teve">●</i>' : ''}</span>
      <b>${BIBLIOTECA.esc(BIBLIOTECA.nome(it))}</b><small>${BIBLIOTECA.esc(BIBLIOTECA.resumo(it, id))}</small></button>`;
  },
  /* item que o grupo ainda não teve, aberto pelo botão de uma loja ou lista: só o que a loja já mostra */
  htmlPrevia(id) {
    const it = BIBLIOTECA.itens()[id];
    if (!it) return '';
    return `<article class="bib-ficha-in">
      <button class="sec bib-volta" data-a="bib_sel" data-v="">← Voltar à lista</button>
      ${typeof ITENS_IMG !== 'undefined' && ITENS_IMG.de(id) ? `<div class="bib-palco">${ITENS_IMG.html(id, 'g')}</div>` : ''}
      <p class="sobre">${BIBLIOTECA.esc(BIBLIOTECA.TIPO_N[it.k] || it.k)}</p>
      <h2 class="bib-nome">${BIBLIOTECA.esc(BIBLIOTECA.nome(it))}</h2>
      <p class="bib-desc bib-ainda">Vocês ainda não tiveram este item. A ficha se completa quando ele passar pela mochila de alguém do grupo.</p>
    </article>`;
  },
  htmlFicha(id) {
    const mestre = BIBLIOTECA.mestre();
    if (id && !BIBLIOTECA.visivel(id) && BIBLIOTECA.st.previa === id) return BIBLIOTECA.htmlPrevia(id);
    const f = id && BIBLIOTECA.ficha(id);
    if (!f) {
      const n = BIBLIOTECA.faltam();
      return `<div class="bib-intro"><p class="sobre">A biblioteca</p><h2 class="bib-nome">O que se carrega por Vaelmor</h2>
        ${mestre ? '<p class="bib-desc">Modo do mestre: todos os itens à vista, com os números do SRD, o preço e de onde cada um vem.</p>'
        : '<p class="bib-desc">Cada objeto que passa pelas mãos do grupo, numa mochila ou no corpo de alguém, fica guardado aqui, com a ficha e a imagem. O que vocês ainda não tiveram continua em branco.</p>'}
        <p class="bib-falta">${n ? `${mestre ? 'O grupo ainda não teve' : 'Faltam'} ${n} ${n === 1 ? 'item' : 'itens'}.` : 'Vocês já tiveram tudo o que existe.'}</p>
        <p class="mini">Escolha um item na lista para abrir a ficha.</p></div>`;
    }
    const cred = f.img ? `<p class="bib-cred">${BIBLIOTECA.esc(f.img.credito || '')}${f.img.de ? ' · imagem de um objeto parecido' : ''}</p>` : '';
    const cab = `<button class="sec bib-volta" data-a="bib_sel" data-v="">← Voltar à lista</button>
      ${f.img ? `<div class="bib-palco">${ITENS_IMG.html(id, 'g')}</div>${cred}` : ''}
      <p class="sobre">${[BIBLIOTECA.esc(f.tipo), BIBLIOTECA.esc(f.categoria), f.magico ? '<span class="bib-tag">mágico</span>' : ''].filter(Boolean).join(' · ')}</p>
      <h2 class="bib-nome">${BIBLIOTECA.esc(f.nome)}</h2>`;
    const faz = f.forcas.length ? `<h4>O que faz</h4><ul class="bib-faz">${f.forcas.map(x => `<li>${BIBLIOTECA.esc(x)}</li>`).join('')}</ul>` : '';
    if (!f.mestre) return `<article class="bib-ficha-in">${cab}${f.desc ? `<p class="bib-desc">${BIBLIOTECA.esc(f.desc)}</p>` : ''}${faz}</article>`;
    return `<article class="bib-ficha-in">${cab}
      <dl class="bib-nums">${f.numeros.map(([r, v]) => `<dt>${BIBLIOTECA.esc(r)}</dt><dd>${BIBLIOTECA.esc(v)}</dd>`).join('')}<dt>Preço</dt><dd>${BIBLIOTECA.esc(f.preco)}</dd></dl>
      ${f.desc ? `<p class="bib-desc">${BIBLIOTECA.esc(f.desc)}</p>` : ''}${faz}
      <h4>Onde se encontra</h4><p class="bib-onde">${f.onde.map(BIBLIOTECA.esc).join(' ')}</p>
      <h4>O grupo</h4><p class="bib-onde">${f.teve ? 'Já teve este item.' : f.viu ? 'Já viu este item, mas ainda não o teve.' : 'Ainda não viu nem teve este item.'}</p>
    </article>`;
  },
  htmlItens() {
    const st = BIBLIOTECA.st, S = BIBLIOTECA.itens(), ids = BIBLIOTECA.ordem(), mestre = BIBLIOTECA.mestre();
    if (!mestre) st.venda = 0;
    if (st.sel && !BIBLIOTECA.visivel(st.sel) && st.previa !== st.sel) st.sel = null;
    const vis = Object.fromEntries(ids.map(id => [id, BIBLIOTECA.visivel(id)]));
    const total = ids.length, ocultos = ids.filter(id => !vis[id]).length;
    const chip = (a, v, n, on) => `<button class="bib-chip${on ? ' on' : ''}" data-a="${a}" data-v="${v}" aria-pressed="${on ? 'true' : 'false'}">${n}</button>`;
    const grupos = BIBLIOTECA.GRUPOS.map(([g, n]) => {
      const doGrupo = ids.filter(id => BIBLIOTECA.grupoDe(S[id]) === g);
      const lista = doGrupo.filter(id => BIBLIOTECA.passa(id, S[id], vis[id]));
      if (!lista.length) return '';
      const conhecidos = doGrupo.filter(id => vis[id]).length;
      return `<section class="bib-grupo" data-g="${g}"><h3>${n} <small>${mestre ? doGrupo.length : `${conhecidos} de ${doGrupo.length}`}</small></h3>
        <div class="bib-grade">${lista.map(id => BIBLIOTECA.card(id, S[id], vis[id])).join('')}</div></section>`;
    }).join('');
    const conta = mestre ? `<b>${total}</b> itens · todos à vista` : `<b>${total - ocultos}</b> de ${total} itens conhecidos${ocultos ? ` · <span class="bib-falta">faltam ${ocultos} ${ocultos === 1 ? 'item' : 'itens'}</span>` : ''}`;
    return `<div class="bib-topo">
        <p class="bib-conta">${conta}</p>
        <input type="search" id="bib_busca" class="bib-busca" placeholder="Buscar pelo nome" value="${BIBLIOTECA.esc(st.busca)}" autocomplete="off" aria-label="Buscar item pelo nome">
        <nav class="bib-filtros" aria-label="Tipo de item">${chip('bib_tipo', 'todos', 'Todos', st.tipo === 'todos')}${BIBLIOTECA.GRUPOS.map(([g, n]) => chip('bib_tipo', g, n, st.tipo === g)).join('')}
          <span class="bib-sep"></span>${chip('bib_magico', '', '✦ Só mágicos', st.magico)}${mestre ? chip('bib_venda', '', 'Só à venda', st.venda) : ''}</nav>
      </div>
      <div class="bib-corpo">
        <div class="bib-lista">${grupos || '<p class="mini bib-nada">Nada com esse filtro.</p>'}<p class="mini bib-nada-busca" hidden>Nenhum item conhecido com esse nome.</p></div>
        <aside class="bib-ficha" aria-live="polite">${BIBLIOTECA.htmlFicha(st.sel)}</aside>
      </div>`;
  },
  html() {
    BIBLIOTECA.css();
    const st = BIBLIOTECA.st, temB = typeof BESTIARIO !== 'undefined' && BESTIARIO.corpo;
    if (st.aba === 'bestiario' && !temB) st.aba = 'itens';
    const best = st.aba === 'bestiario';
    const corpo = best ? BESTIARIO.corpo() : BIBLIOTECA.htmlItens();
    const sel = best ? BESTIARIO.st.sel : st.sel;
    const aba = (v, n) => `<button class="bib-aba${st.aba === v ? ' on' : ''}" data-a="bib_aba" data-v="${v}" aria-pressed="${st.aba === v ? 'true' : 'false'}">${n}</button>`;
    return `<div class="bib${sel ? ' com-sel' : ''}${best ? ' bib-best' : ''}">
      ${temB ? `<nav class="bib-abas" aria-label="Seções da Biblioteca">${aba('itens', 'Itens')}${aba('bestiario', 'Bestiário')}${BIBLIOTECA.mestre() ? '<span class="bib-selo" title="Modo do mestre ligado">Mestre</span>' : ''}</nav>` : ''}
      ${corpo}</div>`;
  },
  abrir(id, aba) {
    if (aba) BIBLIOTECA.st.aba = aba;
    if (id) { BIBLIOTECA.st.aba = 'itens'; BIBLIOTECA.st.sel = id; BIBLIOTECA.st.previa = BIBLIOTECA.visivel(id) ? null : id; }
    if (typeof UI === 'undefined') return;
    const topo = UI.modais[UI.modais.length - 1];
    if (topo && topo.bib) { BIBLIOTECA.redesenhar(true); return; }
    UI.modal({ t: 'Biblioteca', k: 'largo bib-modal', bib: 1, html: () => BIBLIOTECA.html() });
    BIBLIOTECA.rolarFicha();
  },
  /* redesenha guardando a rolagem da lista (o innerHTML novo volta tudo para o topo) */
  redesenhar(fichaNoTopo, listaNoTopo) {
    const q = s => (typeof document !== 'undefined' && document.querySelector ? document.querySelector(s) : null);
    const l = q('.bib-lista'), c = q('.bib-modal .modal-corpo');
    const yl = l && !listaNoTopo ? l.scrollTop : 0, yc = c && !listaNoTopo ? c.scrollTop : 0;
    UI.render();
    const l2 = q('.bib-lista'), c2 = q('.bib-modal .modal-corpo');
    if (l2) l2.scrollTop = yl;
    if (c2) c2.scrollTop = yc;
    if (fichaNoTopo) BIBLIOTECA.rolarFicha();
  },
  /* no celular a ficha fica em cima da lista: rola até ela */
  rolarFicha() {
    if (typeof document === 'undefined' || !document.querySelector || typeof window === 'undefined' || !window.matchMedia) return;
    const f = document.querySelector('.bib-ficha');
    if (f && f.scrollIntoView && window.matchMedia('(max-width: 820px)').matches) f.scrollIntoView({ block: 'start' });
    const fi = document.querySelector('.bib-ficha');
    if (fi) fi.scrollTop = 0;
  },
  /* busca enquanto digita: esconde e mostra os cartões sem redesenhar (o campo não perde o foco) */
  buscar(txt) {
    BIBLIOTECA.st.busca = txt || '';
    if (typeof document === 'undefined' || !document.querySelectorAll) return;
    const q = BIBLIOTECA.norm(txt);
    let algum = false;
    document.querySelectorAll('.bib-grupo').forEach(sec => {
      let n = 0;
      sec.querySelectorAll('.bib-card').forEach(c => {
        const ok = !q || (c.dataset.bn || '').includes(q);
        c.hidden = !ok;
        if (ok) n++;
      });
      sec.hidden = !n;
      if (n) algum = true;
    });
    const nada = document.querySelector('.bib-nada-busca');
    if (nada) nada.hidden = algum;
  },
  /* depois de cada desenho: o que está nas mochilas e no equipamento conta como obtido; o que aparece nas listas
     com data-item, como visto */
  aposRender() {
    if (!BIBLIOTECA.temG() || !G.herois) return;
    BIBLIOTECA.obter(BIBLIOTECA.naBagagem());
    if (typeof document !== 'undefined' && document.querySelectorAll) {
      const ids = [];
      document.querySelectorAll('[data-item]').forEach(el => ids.push(el.getAttribute('data-item')));
      BIBLIOTECA.ver(ids);
    }
  },

  css() {
    if (BIBLIOTECA._css || typeof document === 'undefined' || !document.createElement || !document.head) return;
    BIBLIOTECA._css = 1;
    const s = document.createElement('style');
    s.textContent = `
.modal.bib-modal{width:min(1320px,100%);height:calc(100vh - 32px);height:calc(100dvh - 32px)}
.bib-modal .modal-corpo{padding:0;overflow:hidden;display:flex;flex-direction:column}
.bib{display:flex;flex-direction:column;min-height:0;flex:1}
.bib-abas{display:flex;gap:0;align-items:flex-end;padding:.5em 1.1em 0;border-bottom:1px solid var(--linha);background:#181412}
.bib-aba{background:transparent;border:1px solid transparent;border-bottom:0;border-radius:3px 3px 0 0;padding:.35em 1.1em .45em;font-family:var(--f-sc);letter-spacing:.06em;color:var(--osso3);margin-bottom:-1px}
.bib-aba:hover:not(:disabled){color:var(--osso);background:transparent}
.bib-aba.on{color:var(--latao);border-color:var(--linha);background:linear-gradient(180deg,#221c18,#1f1a17)}
.bib-selo{margin-left:auto;align-self:center;font-family:var(--f-sc);letter-spacing:.14em;font-size:.72rem;text-transform:uppercase;color:#d9b26a;border:1px solid rgba(201,162,95,.55);padding:.1em .6em;border-radius:2px;margin-bottom:.35em}
.bib-topo{padding:.8em 1.1em .7em;border-bottom:1px solid var(--linha);display:grid;grid-template-columns:1fr minmax(180px,300px);gap:.5em 1em;align-items:center;background:linear-gradient(180deg,#1f1a17,var(--painel))}
.bib-conta{margin:0;font-family:var(--f-sc);letter-spacing:.05em;color:var(--osso2)}
.bib-conta b{color:var(--latao);font-size:1.1em}
.bib-falta{color:var(--osso3)}
.bib-busca{padding:.4em .6em}
.bib-filtros{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:.35em;align-items:center}
.bib-sep{flex:0 0 .6em}
.bib-chip{background:transparent;border-color:var(--linha);padding:.25em .75em;font-family:var(--f-sc);letter-spacing:.04em;font-size:.88rem;color:var(--osso2)}
.bib-chip:hover:not(:disabled){background:var(--elevado)}
.bib-chip.on{color:var(--latao);border-color:var(--latao);background:#241d17}
.bib-corpo{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,40%)}
.bib-lista{overflow-y:auto;min-height:0;padding:.2em 1.1em 2em;overscroll-behavior:contain}
.bib-grupo h3{margin:1.1em 0 .55em;font-size:1.1rem}
.bib-grupo h3 small{font-family:var(--f-ui);font-variant:normal;text-transform:none;letter-spacing:0;color:var(--osso3);font-weight:400;font-size:.8rem;margin-left:.4em}
.bib-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(124px,1fr));gap:10px}
.bib-card{display:grid;grid-template-rows:auto auto auto;align-content:start;gap:3px;text-align:left;padding:5px 5px 8px;background:#15110f;border:1px solid #2c2520;border-radius:3px;color:var(--osso);min-width:0}
.bib-card:hover:not(:disabled){background:#1d1815;border-color:var(--osso3)}
.bib-card.sel{border-color:var(--latao);box-shadow:0 0 0 1px var(--latao) inset;background:#1f1913}
.bib-card b{font-family:var(--f-texto);font-weight:500;font-size:.93rem;line-height:1.15;margin-top:3px;overflow-wrap:anywhere}
.bib-card small{color:var(--osso3);font-size:.78rem;line-height:1.2}
.bib-card[hidden],.bib-grupo[hidden]{display:none}
.bib-mold{position:relative;display:block}
.bib-mold .item-img{width:100%;height:auto;aspect-ratio:1}
.bib-magia{position:absolute;top:4px;right:6px;font-style:normal;color:var(--magia);text-shadow:0 0 6px rgba(142,134,212,.8),0 1px 0 #000;font-size:.95rem}
.bib-teve{position:absolute;top:5px;left:6px;font-style:normal;color:#8fb07a;font-size:.6rem;text-shadow:0 1px 0 #000}
.bib-card.oculto{opacity:.6;cursor:default;border-style:dashed}
.bib-card.oculto b{color:var(--osso3);font-family:var(--f-sc);font-size:.8rem;letter-spacing:.04em;font-weight:500}
.bib-vazio{display:grid;place-items:center;aspect-ratio:1;width:100%;background:radial-gradient(circle at 50% 45%,#1d1816,#0c0a09 72%);border-radius:3px;font-family:var(--f-titulo);font-size:2.6rem;color:#4a3f36}
.bib-ficha{overflow-y:auto;min-height:0;border-left:1px solid var(--linha);padding:1.1em 1.3em 2em;background:radial-gradient(ellipse at 50% 0%,rgba(110,35,27,.16),transparent 55%),#141110;overscroll-behavior:contain}
.bib-palco{display:grid;place-items:center}
.bib-palco .item-img-g{width:100%;max-width:560px}
.bib-cred{font-size:.74rem;color:var(--osso3);text-align:center;margin:.45em 0 .9em}
.bib-nome{font-family:var(--f-titulo);font-size:clamp(1.9rem,3vw,2.6rem);line-height:1;margin:.1em 0 .2em;color:var(--osso)}
.bib-tag{color:var(--magia)}
.bib-nums{display:grid;grid-template-columns:max-content 1fr;gap:.35em 1em;margin:1em 0;padding:.75em 1em;border:1px solid var(--linha);background:#100d0c;border-radius:3px}
.bib-nums dt{font-family:var(--f-sc);color:var(--osso3);letter-spacing:.05em;font-size:.86rem}
.bib-nums dd{margin:0;font-variant-numeric:tabular-nums}
.bib-desc{font-family:var(--f-texto);font-size:1.08rem;color:var(--osso2);line-height:1.5}
.bib-ainda{color:var(--osso3);font-style:italic}
.bib-faz{margin:.2em 0 1em;padding-left:1.1em;color:var(--osso2);line-height:1.45}
.bib-faz li{margin:.15em 0}
.bib-onde{color:var(--osso2)}
.bib-intro{padding-top:2em}
.bib-intro .bib-falta{font-family:var(--f-sc);letter-spacing:.05em;color:var(--latao)}
.bib-volta{display:none;margin-bottom:.8em}
@media (max-width:820px){
  .bib-modal .modal-corpo{overflow-y:auto;display:block}
  .bib-topo{grid-template-columns:1fr}
  .bib-filtros{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin}
  .bib-chip{white-space:nowrap;flex:none}
  .bib-corpo{display:flex;flex-direction:column}
  .bib-ficha{order:-1;border-left:0;border-bottom:1px solid var(--linha);overflow:visible}
  .bib:not(.com-sel) .bib-ficha{display:none}
  .bib-lista{overflow:visible}
  .bib-volta{display:inline-block}
  .bib-grade{grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}
}`;
    document.head.appendChild(s);
  }
};

/* ---------- ações ---------- */
ACOES.biblioteca = function () { BIBLIOTECA.abrir(); };
ACOES.biblioteca_item = function (id) { BIBLIOTECA.abrir(id); };
Object.assign(typeof ACOES2 !== 'undefined' ? ACOES2 : ACOES, {
  bib_sel(v) { BIBLIOTECA.st.sel = v || null; BIBLIOTECA.st.previa = null; BIBLIOTECA.redesenhar(!!v); },
  bib_tipo(v) { BIBLIOTECA.st.tipo = v || 'todos'; BIBLIOTECA.redesenhar(false, true); },
  bib_magico() { BIBLIOTECA.st.magico = BIBLIOTECA.st.magico ? 0 : 1; BIBLIOTECA.redesenhar(false, true); },
  bib_venda() { BIBLIOTECA.st.venda = BIBLIOTECA.st.venda ? 0 : 1; BIBLIOTECA.redesenhar(false, true); },
  bib_aba(v) { BIBLIOTECA.st.aba = v === 'bestiario' ? 'bestiario' : 'itens'; BIBLIOTECA.st.busca = ''; BIBLIOTECA.redesenhar(false, true); }
});

/* a loja que abre mostra o estoque inteiro: tudo conta como visto (não como obtido) */
if (typeof LOJA !== 'undefined' && LOJA.abrir && !LOJA.abrir._bib) {
  const abrirLoja = LOJA.abrir;
  LOJA.abrir = function (id) { try { if (LOJA.itens) BIBLIOTECA.ver(LOJA.itens(id)); } catch (e) { /* loja sem estoque */ } return abrirLoja.apply(this, arguments); };
  LOJA.abrir._bib = 1;
}
/* o que entra na mochila de alguém conta como obtido na hora (antes mesmo do próximo desenho) */
if (typeof darItem === 'function' && !darItem._bib) {
  const darItem0 = darItem;
  darItem = function (id) { const quem = darItem0.apply(this, arguments); if (quem) { try { BIBLIOTECA.obter(id); } catch (e) { /* sem G */ } } return quem; };
  darItem._bib = 1;
}
if (typeof UI !== 'undefined' && UI.posRender) UI.posRender.push(() => BIBLIOTECA.aposRender());
if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('input', ev => { if (ev.target && ev.target.id === 'bib_busca') BIBLIOTECA.buscar(ev.target.value); });
