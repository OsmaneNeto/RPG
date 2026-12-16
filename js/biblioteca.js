/* Crônicas de Vaelmor — a Biblioteca de itens.
   O catálogo de tudo o que se carrega por Vaelmor: armas, armaduras, escudos, poções, joias e os objetos das histórias,
   cada um com a imagem de um objeto real de museu (js/acervo_itens.js), a ficha com os números do SRD, o preço e onde
   se encontra. Abre pela aba "Biblioteca" da barra, num modal largo que serve em qualquer tela (até no meio da luta).

   Sem spoiler: item comum do SRD e item à venda (loja ou mascate) aparecem sempre; item mágico fora de loja, item de
   missão (k: 'chave' ou chave: 1) e os itens criados pelo conteúdo só aparecem depois que o grupo os viu. Os vistos
   ficam em G.vistos.itens = { id: 1 }, marcados quando o item entra na mochila (ou no equipamento) de alguém, quando
   uma loja abre, ou quando aparece em qualquer lista com data-item="<id>" (lojas, mochila, estoque do mascate).
   Até lá cada um aparece como "ainda não encontrado", sem nome, descrição nem imagem.

     BIBLIOTECA.ver(ids)          marca como vistos (id ou lista); devolve quantos eram novos
     BIBLIOTECA.abrir(id?)        abre a Biblioteca (já na ficha do item, se vier)
     BIBLIOTECA.visivel(id)       o grupo pode ver a ficha?
     BIBLIOTECA.ficha(id)         { id, nome, tipo, categoria, magico, numeros: [[rótulo, valor]], preco, desc, onde: [..], img } ou null
     BIBLIOTECA.faltam()          quantos itens ainda estão ocultos
     ACOES.biblioteca_item(id)    abre na ficha do item e o marca como visto (data-a="biblioteca_item" data-v="<id>")
     ACOES.biblioteca()           abre a Biblioteca

   Mascate (js/mascate*.js, de outro módulo): se existir MASCATE.podeVender(id) -> bool, ou uma lista de ids em
   MASCATE.itens / MASCATE.pool / MASCATE.mercadorias, a ficha diz "às vezes com um mascate da estrada". */
'use strict';

const BIBLIOTECA = {
  st: { tipo: 'todos', magico: 0, venda: 0, busca: '', sel: null },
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
  vistos() {
    if (typeof G === 'undefined' || !G) return {};
    G.vistos = G.vistos || {};
    G.vistos.itens = G.vistos.itens || {};
    return G.vistos.itens;
  },
  ver(ids) {
    if (typeof G === 'undefined' || !G) return 0;
    const v = BIBLIOTECA.vistos(), S = BIBLIOTECA.itens();
    let n = 0;
    for (const id of [].concat(ids || [])) if (id && S[id] && !v[id]) { v[id] = 1; n++; }
    return n;
  },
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
  /* item comum do SRD ou à venda: sempre visível */
  sempre(id) {
    const it = BIBLIOTECA.itens()[id];
    if (!it) return false;
    if (BIBLIOTECA.aVenda(id)) return true;
    return !it.magico && !BIBLIOTECA.deMissao(it) && !BIBLIOTECA.novo(id);
  },
  visivel: id => !!BIBLIOTECA.itens()[id] && (BIBLIOTECA.sempre(id) || !!BIBLIOTECA.vistos()[id]),
  faltam() { return Object.keys(BIBLIOTECA.itens()).filter(id => !BIBLIOTECA.visivel(id)).length; },
  /* ordem da lista: por grupo; dentro dele, o comum antes do mágico e do que veio das histórias */
  ordem() {
    const S = BIBLIOTECA.itens(), ids = Object.keys(S);
    const peso = id => (S[id].magico || BIBLIOTECA.novo(id) || BIBLIOTECA.deMissao(S[id]) ? 1 : 0);
    const pos = Object.fromEntries(ids.map((id, i) => [id, i]));
    return ids.slice().sort((a, b) => peso(a) - peso(b) || pos[a] - pos[b]);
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
  onde(id) {
    const out = [], lojas = BIBLIOTECA.lojasDe(id);
    if (lojas.length) out.push(`À venda: ${BIBLIOTECA.lista(lojas)}.`);
    if (BIBLIOTECA.mascate(id)) out.push('Às vezes com um mascate da estrada.');
    if (!out.length) out.push('Achado pelo caminho.');
    return out;
  },
  ficha(id) {
    const it = BIBLIOTECA.itens()[id];
    if (!it || !BIBLIOTECA.visivel(id)) return null;
    const venda = BIBLIOTECA.aVenda(id);
    const preco = BIBLIOTECA.preco(it);
    return {
      id, nome: it.n, tipo: BIBLIOTECA.TIPO_N[it.k] || it.k, categoria: BIBLIOTECA.categoria(it), magico: !!it.magico,
      numeros: BIBLIOTECA.numeros(id),
      preco: preco ? (venda ? preco : `${preco} (valor; não está à venda)`) : 'sem preço: não se compra nem se vende',
      desc: it.desc || BIBLIOTECA.DESC[id] || '', onde: BIBLIOTECA.onde(id),
      img: typeof ITENS_IMG !== 'undefined' ? ITENS_IMG.de(id) : null
    };
  },
  resumo(it, id) {
    const S = BIBLIOTECA.itens();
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
    if (st.magico && !it.magico) return false;
    if (st.venda && !BIBLIOTECA.aVenda(id)) return false;
    if (st.busca && (!vis || !BIBLIOTECA.norm(it.n).includes(BIBLIOTECA.norm(st.busca)))) return false;
    return true;
  },
  card(id, it, vis) {
    if (!vis) return '<div class="bib-card oculto" aria-label="Item ainda não encontrado"><span class="bib-vazio" aria-hidden="true">?</span><b>Ainda não encontrado</b></div>';
    const img = typeof ITENS_IMG !== 'undefined' ? ITENS_IMG.html(id, 'm') : '';
    return `<button class="bib-card${BIBLIOTECA.st.sel === id ? ' sel' : ''}" data-a="bib_sel" data-v="${id}" data-bn="${BIBLIOTECA.esc(BIBLIOTECA.norm(it.n))}">
      <span class="bib-mold">${img || '<span class="bib-vazio" aria-hidden="true">·</span>'}${it.magico ? '<i class="bib-magia" title="Mágico">✦</i>' : ''}</span>
      <b>${BIBLIOTECA.esc(it.n)}</b><small>${BIBLIOTECA.esc(BIBLIOTECA.resumo(it, id))}</small></button>`;
  },
  htmlFicha(id) {
    const f = id && BIBLIOTECA.ficha(id);
    if (!f) {
      const n = BIBLIOTECA.faltam();
      return `<div class="bib-intro"><p class="sobre">A biblioteca</p><h2 class="bib-nome">O que se carrega por Vaelmor</h2>
        <p class="bib-desc">Cada objeto que o grupo vê pelas estradas, numa mochila, num balcão ou nas mãos de um morto, fica guardado aqui, com a ficha e a imagem. O que vocês ainda não viram continua em branco.</p>
        <p class="bib-falta">${n ? `Faltam ${n} ${n === 1 ? 'item' : 'itens'}.` : 'Vocês já viram tudo o que existe.'}</p>
        <p class="mini">Escolha um item na lista para abrir a ficha.</p></div>`;
    }
    const cred = f.img ? `<p class="bib-cred">${BIBLIOTECA.esc(f.img.credito || '')}${f.img.de ? ' · imagem de um objeto parecido' : ''}</p>` : '';
    return `<article class="bib-ficha-in">
      <button class="sec bib-volta" data-a="bib_sel" data-v="">← Voltar à lista</button>
      ${f.img ? `<div class="bib-palco">${ITENS_IMG.html(id, 'g')}</div>${cred}` : ''}
      <p class="sobre">${[BIBLIOTECA.esc(f.tipo), BIBLIOTECA.esc(f.categoria), f.magico ? '<span class="bib-tag">mágico</span>' : ''].filter(Boolean).join(' · ')}</p>
      <h2 class="bib-nome">${BIBLIOTECA.esc(f.nome)}</h2>
      ${f.numeros.length ? `<dl class="bib-nums">${f.numeros.map(([r, v]) => `<dt>${BIBLIOTECA.esc(r)}</dt><dd>${BIBLIOTECA.esc(v)}</dd>`).join('')}<dt>Preço</dt><dd>${BIBLIOTECA.esc(f.preco)}</dd></dl>` : `<dl class="bib-nums"><dt>Preço</dt><dd>${BIBLIOTECA.esc(f.preco)}</dd></dl>`}
      ${f.desc ? `<p class="bib-desc">${BIBLIOTECA.esc(f.desc)}</p>` : ''}
      <h4>Onde se encontra</h4><p class="bib-onde">${f.onde.map(BIBLIOTECA.esc).join(' ')}</p>
    </article>`;
  },
  html() {
    BIBLIOTECA.css();
    const st = BIBLIOTECA.st, S = BIBLIOTECA.itens(), ids = BIBLIOTECA.ordem();
    if (st.sel && !BIBLIOTECA.visivel(st.sel)) st.sel = null;
    const vis = Object.fromEntries(ids.map(id => [id, BIBLIOTECA.visivel(id)]));
    const total = ids.length, ocultos = ids.filter(id => !vis[id]).length;
    const chip = (a, v, n, on) => `<button class="bib-chip${on ? ' on' : ''}" data-a="${a}" data-v="${v}" aria-pressed="${on ? 'true' : 'false'}">${n}</button>`;
    const grupos = BIBLIOTECA.GRUPOS.map(([g, n]) => {
      const doGrupo = ids.filter(id => BIBLIOTECA.grupoDe(S[id]) === g);
      const lista = doGrupo.filter(id => BIBLIOTECA.passa(id, S[id], vis[id]));
      if (!lista.length) return '';
      const conhecidos = doGrupo.filter(id => vis[id]).length;
      return `<section class="bib-grupo" data-g="${g}"><h3>${n} <small>${conhecidos} de ${doGrupo.length}</small></h3>
        <div class="bib-grade">${lista.map(id => BIBLIOTECA.card(id, S[id], vis[id])).join('')}</div></section>`;
    }).join('');
    return `<div class="bib${st.sel ? ' com-sel' : ''}">
      <div class="bib-topo">
        <p class="bib-conta"><b>${total - ocultos}</b> de ${total} itens conhecidos${ocultos ? ` · <span class="bib-falta">faltam ${ocultos} ${ocultos === 1 ? 'item' : 'itens'}</span>` : ''}</p>
        <input type="search" id="bib_busca" class="bib-busca" placeholder="Buscar pelo nome" value="${BIBLIOTECA.esc(st.busca)}" autocomplete="off" aria-label="Buscar item pelo nome">
        <nav class="bib-filtros" aria-label="Tipo de item">${chip('bib_tipo', 'todos', 'Todos', st.tipo === 'todos')}${BIBLIOTECA.GRUPOS.map(([g, n]) => chip('bib_tipo', g, n, st.tipo === g)).join('')}
          <span class="bib-sep"></span>${chip('bib_magico', '', '✦ Só mágicos', st.magico)}${chip('bib_venda', '', 'Só à venda', st.venda)}</nav>
      </div>
      <div class="bib-corpo">
        <div class="bib-lista">${grupos || '<p class="mini bib-nada">Nada com esse filtro.</p>'}<p class="mini bib-nada-busca" hidden>Nenhum item conhecido com esse nome.</p></div>
        <aside class="bib-ficha" aria-live="polite">${BIBLIOTECA.htmlFicha(st.sel)}</aside>
      </div></div>`;
  },
  abrir(id) {
    if (id) { BIBLIOTECA.ver(id); BIBLIOTECA.st.sel = BIBLIOTECA.visivel(id) ? id : null; }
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
  /* depois de cada desenho: o que está nas mochilas e o que aparece nas listas com data-item conta como visto */
  aposRender() {
    if (typeof G === 'undefined' || !G || !G.herois) return;
    const ids = [];
    for (const h of G.herois) {
      for (const [id, q] of Object.entries(h.mochila || {})) if (q > 0) ids.push(id);
      for (const v of Object.values(h.eq || {})) for (const id of [].concat(v || [])) if (id) ids.push(id);
    }
    if (typeof document !== 'undefined' && document.querySelectorAll) document.querySelectorAll('[data-item]').forEach(el => ids.push(el.getAttribute('data-item')));
    BIBLIOTECA.ver(ids);
  },

  css() {
    if (BIBLIOTECA._css || typeof document === 'undefined' || !document.createElement || !document.head) return;
    BIBLIOTECA._css = 1;
    const s = document.createElement('style');
    s.textContent = `
.modal.bib-modal{width:min(1320px,100%);height:calc(100vh - 32px);height:calc(100dvh - 32px)}
.bib-modal .modal-corpo{padding:0;overflow:hidden;display:flex;flex-direction:column}
.bib{display:flex;flex-direction:column;min-height:0;flex:1}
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
  bib_sel(v) { BIBLIOTECA.st.sel = v || null; if (v) BIBLIOTECA.ver(v); BIBLIOTECA.redesenhar(!!v); },
  bib_tipo(v) { BIBLIOTECA.st.tipo = v || 'todos'; BIBLIOTECA.redesenhar(false, true); },
  bib_magico() { BIBLIOTECA.st.magico = BIBLIOTECA.st.magico ? 0 : 1; BIBLIOTECA.redesenhar(false, true); },
  bib_venda() { BIBLIOTECA.st.venda = BIBLIOTECA.st.venda ? 0 : 1; BIBLIOTECA.redesenhar(false, true); }
});

/* a loja que abre mostra o estoque inteiro: tudo conta como visto (mesmo se o LOJA.abrir for trocado depois, o
   data-item das listas também marca) */
if (typeof LOJA !== 'undefined' && LOJA.abrir && !LOJA.abrir._bib) {
  const abrirLoja = LOJA.abrir;
  LOJA.abrir = function (id) { try { if (LOJA.itens) BIBLIOTECA.ver(LOJA.itens(id)); } catch (e) { /* loja sem estoque */ } return abrirLoja.apply(this, arguments); };
  LOJA.abrir._bib = 1;
}
if (typeof UI !== 'undefined' && UI.posRender) UI.posRender.push(() => BIBLIOTECA.aposRender());
if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('input', ev => { if (ev.target && ev.target.id === 'bib_busca') BIBLIOTECA.buscar(ev.target.value); });
