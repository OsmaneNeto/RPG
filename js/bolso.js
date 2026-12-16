/* Crônicas de Vaelmor — o bolso de cada herói.
   Quem paga as contas, mochila de cada um, loja por comprador, saque depois da luta,
   pedidos e trocas entre os heróis, e furtos (com castigo no ato ou descoberta depois).
   Dinheiro em moedas do SRD (pc, pp, pe, po, pl); a conta é feita em peças de cobre por BOLSO (motor.js). */

const BOLSOUI = {
  nomeCurto: h => (h ? h.nome.split(' ')[0] : ''),
  /* heróis vivos no mesmo lugar que h (para dar, pedir, trocar e furtar é preciso estar junto) */
  juntos: h => H.todos().filter(x => x !== h && x.local === h.local),
  css() {
    if (BOLSOUI._css || typeof document === 'undefined' || !document.createElement) return;
    BOLSOUI._css = 1;
    const s = document.createElement('style');
    s.textContent = `
.bol-abas{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
.bol-abas button{font-size:14px;padding:6px 10px}
.bol-abas button.on{border-color:var(--latao,#c9a25f);color:var(--latao,#c9a25f)}
.bol-cab{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:baseline;margin:0 0 8px}
.bol-cab b{color:var(--latao,#c9a25f)}
.bol-moedas{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}
.bol-moeda{border:1px solid rgba(201,162,95,.35);border-radius:3px;padding:2px 7px;font-size:13px}
.bol-moeda i{font-style:normal;opacity:.7;margin-left:3px}
.bol-sec{margin:12px 0 6px;font-family:"Alegreya Sans SC",sans-serif;letter-spacing:.04em;opacity:.85}
.bol-pedido{border:1px dashed rgba(201,162,95,.5);padding:8px;margin:6px 0;border-radius:3px}
.bol-bens{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px 10px;margin:6px 0}
.bol-bens label{display:flex;justify-content:space-between;gap:6px;align-items:center;font-size:14px}
.bol-bens input{width:64px}
.bol-discreto summary{cursor:pointer;opacity:.75;margin-top:10px}
.bol-aviso{font-size:13px;opacity:.8;border-left:2px solid var(--sangue,#6e231b);padding-left:8px;margin:6px 0}
.bol-grade{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media (max-width:640px){.bol-grade{grid-template-columns:1fr}}
.lista-itens li > div.bol-it:first-child{display:flex;align-items:center;gap:.55em}
.lista-itens .bol-it > div{display:grid;min-width:0;flex:1 1 auto}
.lista-itens .bol-it > :first-child:not(:last-child){flex:0 0 auto}
.lista-itens .bol-it span i{font-style:italic;color:var(--osso2,#b5a892)}
.mini-btn.bol-info{padding:.15em .45em;opacity:.8}
.mini-btn.bol-escuro{border-color:var(--sangue,#6e231b);color:#c9a0a0}
`;
    document.head.appendChild(s);
  },
  /* contrato com a Biblioteca de itens (outro módulo): a miniatura e o botão "ⓘ", só se existirem */
  mini(id) {
    try { return typeof ITENS_IMG !== 'undefined' && ITENS_IMG && typeof ITENS_IMG.html === 'function' ? (ITENS_IMG.html(id, 'p') || '') : ''; } catch (e) { return ''; }
  },
  info(id) {
    return typeof ACOES !== 'undefined' && ACOES.biblioteca_item ? `<button class="mini-btn sec bol-info" data-a="biblioteca_item" data-v="${U.esc(id)}" title="Ver na Biblioteca" aria-label="Ver na Biblioteca">ⓘ</button>` : '';
  },
  /* chamado depois de cada render: avisos do dia, descobertas de furtos */
  aposRender() {
    if (!G || UI.tela !== 'jogo') return;
    BOLSOUI.css();
    if (G.avisos && G.avisos.length && !G.viagem && !G.combate) {
      const lista = G.avisos.splice(0);
      lista.slice(-6).forEach(m => UI.toast(m.t, m.k));
    }
    if ((G.revelacoes || []).length && !UI.modais.length && !G.combate && !G.cena) FURTO.revelar(G.revelacoes.shift());
  },
  pedidosPara: h => (G.pedidos || []).filter(p => p.estado === 'aberto' && p.para === h.id),
  pendentes: () => (G.pedidos || []).filter(p => p.estado === 'aberto').length
};

/* ---------- Bens (itens + moedas) ---------- */
const BENS = {
  vazio: () => ({ itens: {}, moedas: BOLSO.vazio() }),
  vazioQ: b => !Object.values(b.itens || {}).some(q => q > 0) && BOLSO.contagem(b.moedas || {}) === 0,
  texto(b) {
    const it = Object.entries(b.itens || {}).filter(([, q]) => q > 0).map(([id, q]) => `${q > 1 ? q + '× ' : ''}${SRD.itens[id] ? SRD.itens[id].n : id}`);
    const m = MOEDAS_ORDEM.filter(k => (b.moedas || {})[k] > 0).map(k => `${b.moedas[k]} ${k}`);
    return U.lista(it.concat(m.length ? [m.join(' ')] : [])) || 'nada';
  },
  valor: b => Object.entries(b.itens || {}).reduce((s, [id, q]) => s + BOLSO.pc(precoItem(id)) * q, 0) + BOLSO.valorMoedas(b.moedas || {}),
  tem(h, b) {
    for (const [id, q] of Object.entries(b.itens || {})) if (q > 0 && qtdItem(h, id) < q) return false;
    const m = BOLSO.de(h);
    for (const k of MOEDAS_ORDEM) if ((m[k] || 0) < ((b.moedas || {})[k] || 0)) return false;
    return true;
  },
  mover(de, para, b) {
    if (!BENS.tem(de, b)) return false;
    for (const [id, q] of Object.entries(b.itens || {})) if (q > 0) { tirarItem(id, q, de); darItem(id, q, para); }
    BOLSO.tirarMoedas(de, b.moedas || {});
    BOLSO.somar(para, b.moedas || {});
    return true;
  },
  /* tira o que der (para devolver um furto já gasto em parte) */
  moverPossivel(de, para, b) {
    const r = BENS.vazio();
    for (const [id, q] of Object.entries(b.itens || {})) { const n = Math.min(q, qtdItem(de, id)); if (n > 0) { tirarItem(id, n, de); darItem(id, n, para); r.itens[id] = n; } }
    const m = BOLSO.de(de);
    for (const k of MOEDAS_ORDEM) { const n = Math.min((b.moedas || {})[k] || 0, m[k] || 0); m[k] -= n; r.moedas[k] = n; }
    BOLSO.somar(para, r.moedas);
    return r;
  },
  /* formulário: campos numéricos para escolher bens de um herói */
  form(h, lado, soMoedas) {
    const m = BOLSO.de(h);
    const moedas = MOEDAS_ORDEM.filter(k => (m[k] || 0) > 0).map(k => `<label>${MOEDA_NOME[k]} (${k}) <span class="mini">de ${m[k]}</span><input type="number" min="0" max="${m[k]}" value="0" data-bol-lado="${lado}" data-bol-moeda="${k}"></label>`);
    const itens = soMoedas ? [] : Object.entries(mochilaDe(h)).filter(([id, q]) => q > 0 && SRD.itens[id]).map(([id, q]) => `<label>${U.esc(SRD.itens[id].n)} <span class="mini">de ${q}</span><input type="number" min="0" max="${q}" value="0" data-bol-lado="${lado}" data-bol-item="${id}"></label>`);
    const tudo = moedas.concat(itens);
    return tudo.length ? `<div class="bol-bens">${tudo.join('')}</div>` : `<p class="mini">${U.esc(h.nome)} não tem nada para isso.</p>`;
  },
  /* formulário do que se quer de outra pessoa: o que ela tem, sem mostrar quantidades exatas de moedas */
  formPedido(h, lado) {
    const itens = Object.entries(mochilaDe(h)).filter(([id, q]) => q > 0 && SRD.itens[id]).map(([id, q]) => `<label>${U.esc(SRD.itens[id].n)} <span class="mini">tem ${q}</span><input type="number" min="0" max="${q}" value="0" data-bol-lado="${lado}" data-bol-item="${id}"></label>`);
    const moedas = ['po', 'pp', 'pc'].map(k => `<label>${MOEDA_NOME[k]} (${k})<input type="number" min="0" max="9999" value="0" data-bol-lado="${lado}" data-bol-moeda="${k}"></label>`);
    return `<div class="bol-bens">${moedas.concat(itens).join('')}</div>`;
  },
  ler(lado) {
    const b = BENS.vazio();
    if (typeof document === 'undefined' || !document.querySelectorAll) return b;
    document.querySelectorAll(`[data-bol-lado="${lado}"]`).forEach(el => {
      const n = Math.max(0, Math.floor(+el.value || 0));
      if (!n) return;
      if (el.dataset.bolMoeda) b.moedas[el.dataset.bolMoeda] = Math.min(n, +el.max || n);
      if (el.dataset.bolItem) b.itens[el.dataset.bolItem] = Math.min(n, +el.max || n);
    });
    return b;
  }
};

/* ---------- Quem paga ---------- */
const COBRAR = {
  /* op = { pc, cada (pc por cabeça), titulo, motivo, aoEscolher(pagador), aoCancelar }. pagador: id | '_rachar' | '_cada' */
  pedir(op) {
    const g = H.grupo();
    const total = op.cada ? op.pc * g.length : op.pc;
    if (total <= 0) { op.aoEscolher(null); return; }
    if (BOLSO.grupoValor(g) < total) {
      UI.toast(`Falta dinheiro: custa ${BOLSO.texto(total)} e o grupo tem ${BOLSO.texto(BOLSO.grupoValor(g))}.`, 'mau');
      if (op.aoCancelar) op.aoCancelar();
      return;
    }
    if (g.length === 1) { op.aoEscolher(g[0].id); return; }
    COBRAR._op = op;
    UI.modal({ t: op.titulo || 'Quem paga?', travado: 1, html: () => COBRAR.html(op) });
  },
  html(op) {
    const g = H.grupo();
    const total = op.cada ? op.pc * g.length : op.pc;
    const bts = [];
    if (op.cada) {
      const todos = g.every(h => BOLSO.valor(h) >= op.pc);
      bts.push(`<button class="op" data-a="bol_pagador" data-v="_cada" ${todos ? '' : 'disabled'}><b>Cada um paga o seu</b><span>${BOLSO.texto(op.pc)} por cabeça${todos ? '' : ' · nem todos têm'}</span></button>`);
    }
    for (const h of g) {
      const pode = BOLSO.valor(h) >= total;
      bts.push(`<button class="op" data-a="bol_pagador" data-v="${h.id}" ${pode ? '' : 'disabled'}><b>${U.esc(h.nome)} paga ${op.cada ? 'por todos' : ''}</b><span>tem ${BOLSO.texto(BOLSO.valor(h))}${pode ? '' : ' · não alcança'}</span></button>`);
    }
    bts.push(`<button class="op" data-a="bol_pagador" data-v="_rachar"><b>Rachar a conta</b><span>partes iguais; quem não alcança, os outros completam</span></button>`);
    bts.push(`<button class="op sec" data-a="bol_pagador" data-v="_nao"><b>Deixar para lá</b><span>ninguém paga</span></button>`);
    return `<p>${U.esc(op.motivo || 'Conta')}: <b>${BOLSO.texto(total)}</b>.</p><div class="escolha-heroi">${bts.join('')}</div>`;
  },
  escolher(v) {
    const op = COBRAR._op; COBRAR._op = null;
    UI.modais.pop();
    if (!op) { UI.render(); return; }
    if (v === '_nao') { if (op.aoCancelar) op.aoCancelar(); UI.render(); return; }
    op.aoEscolher(v);
  },
  /* cobra de verdade (interface: estalagem, templo, barco) */
  executar(pc, pagador, cada) {
    const g = H.grupo();
    const total = cada ? pc * g.length : pc;
    if (pagador === '_cada') {
      const pagos = []; let falta = 0;
      for (const h of g) { if (BOLSO.pagar(h, pc)) pagos.push({ h, v: pc }); else falta += pc; }
      if (falta) { const r = BOLSO.cobrar(falta, g); falta = r.falta; pagos.push(...r.pagos); }
      return { pagos, falta };
    }
    if (pagador === '_rachar') return BOLSO.rachar(total, g);
    return BOLSO.cobrar(total, g, H.porId(pagador) || g[0]);
  },
  descrever: r => r.pagos.map(x => `${x.h.nome} pagou ${BOLSO.texto(x.v)}`).join('; ') + (r.falta ? `; faltou ${BOLSO.texto(r.falta)}` : ''),
  /* pergunta e já cobra; op.feito(r) depois */
  cobrarUI(op) {
    COBRAR.pedir(Object.assign({}, op, { aoEscolher: pag => { const r = COBRAR.executar(op.pc, pag || (H.grupo()[0] || {}).id, op.cada); if (H.grupo().length > 1) UI.toast(COBRAR.descrever(r)); if (op.feito) op.feito(r); } }));
  }
};

/* ---------- Mochila de cada um ---------- */
const MOCHILA = {
  abrir(hid) {
    BOLSOUI.css();
    const g = H.grupo();
    UI.bolsoSel = hid || (UI.bolsoSel && H.porId(UI.bolsoSel) && !H.porId(UI.bolsoSel).morto ? UI.bolsoSel : (g[0] || H.todos()[0] || {}).id);
    UI.modal({ t: 'Bolsos e mochilas', k: 'largo', html: () => MOCHILA.html() });
  },
  html() {
    const todos = H.todos();
    const h = H.porId(UI.bolsoSel) || todos[0];
    if (!h) return '<p>Ninguém.</p>';
    const abas = todos.map(x => { const n = BOLSOUI.pedidosPara(x).length; return `<button class="sec ${x === h ? 'on' : ''}" data-a="bol_aba" data-v="${x.id}">${U.esc(x.nome)}${x.local !== G.local ? ' <small>(longe)</small>' : ''}${n ? ` <small>· ${n} pedido${n > 1 ? 's' : ''}</small>` : ''}</button>`; }).join('');
    const m = BOLSO.de(h);
    const moedas = MOEDAS_ORDEM.filter(k => (m[k] || 0) > 0).map(k => `<span class="bol-moeda">${m[k]} ${k}<i>${MOEDA_NOME[k]}</i></span>`).join('') || '<span class="mini">bolso vazio</span>';
    const fome = h.fome > 0 ? `<span class="aviso">sem comer há ${h.fome} dia${h.fome > 1 ? 's' : ''}</span>` : '';
    const exa = h.exaustao > 0 ? `<span class="aviso">exaustão ${h.exaustao}</span>` : '';
    const rac = qtdItem(h, 'racao');
    const pedidos = BOLSOUI.pedidosPara(h).map(p => `<div class="bol-pedido">${PEDIDO.texto(p)}<div class="botoes"><button data-a="bol_ped_sim" data-v="${p.id}" ${PEDIDO.possivel(p) ? '' : 'disabled'}>Aceitar</button><button class="sec" data-a="bol_ped_nao" data-v="${p.id}">Recusar</button></div></div>`).join('');
    const meus = (G.pedidos || []).filter(p => p.estado === 'aberto' && p.de === h.id).map(p => `<div class="bol-pedido">${PEDIDO.texto(p)} <span class="mini">· esperando ${U.esc(BOLSOUI.nomeCurto(H.porId(p.para)))}</span><div class="botoes"><button class="sec" data-a="bol_ped_retirar" data-v="${p.id}">Retirar o pedido</button></div></div>`).join('');
    const juntos = BOLSOUI.juntos(h);
    const itens = Object.entries(mochilaDe(h)).filter(([id, q]) => q > 0 && SRD.itens[id]);
    const lista = itens.length ? `<ul class="lista-itens">${itens.map(([id, q]) => {
      const it = SRD.itens[id];
      const acs = [];
      if (['arma', 'armadura', 'escudo', 'acessorio'].includes(it.k)) acs.push(`<button class="mini-btn" data-a="equipar" data-v="${h.id}:${id}">Equipar</button>`);
      if (it.k === 'consumivel' && (it.cura || it.remove)) { acs.push(`<button class="mini-btn" data-a="usar_fora" data-v="${h.id}:${id}:${h.id}">Usar</button>`); juntos.filter(x => x.local === h.local).forEach(x => acs.push(`<button class="mini-btn" data-a="usar_fora" data-v="${h.id}:${id}:${x.id}">em ${U.esc(BOLSOUI.nomeCurto(x))}</button>`)); }
      if (it.k === 'comida') acs.push(`<button class="mini-btn" data-a="bol_comer" data-v="${h.id}">Comer</button>`);
      if (juntos.length) acs.push(`<button class="mini-btn sec" data-a="bol_dar_item" data-v="${h.id}:${id}">Dar…</button>`);
      return LOJA.li(id, `${U.esc(it.n)}${q > 1 ? ' ×' + q : ''}`, U.esc(MOCHILA.descItem(id)), acs.join(''));
    }).join('')}</ul>` : '<p class="mini">A mochila está vazia.</p>';
    const eq = Object.entries(h.eq || {}).flatMap(([slot, v]) => (Array.isArray(v) ? v.map(x => [slot, x]) : v ? [[slot, v]] : [])).filter(([, id]) => SRD.itens[id]);
    const eqHtml = eq.length ? `<ul class="lista-itens">${eq.map(([slot, id]) => LOJA.li(id, U.esc(SRD.itens[id].n), U.esc(MOCHILA.descItem(id)), `<button class="mini-btn sec" data-a="desequipar" data-v="${h.id}:${slot}:${id}">Tirar</button>`)).join('')}</ul>` : '<p class="mini">Nada equipado.</p>';
    const cambio = COMIDA.povoado(h.local) && (LOCAIS[h.local].serv || []).some(s => ['loja', 'ferreiro', 'quadro', 'taverna'].includes(s));
    const acoes = [];
    if (juntos.length) {
      acoes.push(`<button data-a="bol_form" data-v="dar:${h.id}">Dar a alguém</button>`);
      acoes.push(`<button data-a="bol_form" data-v="pedir:${h.id}">Pedir a alguém</button>`);
      acoes.push(`<button data-a="bol_form" data-v="troca:${h.id}">Propor uma troca</button>`);
    }
    if (cambio) acoes.push(`<button class="sec" data-a="bol_cambio" data-v="${h.id}">Trocar moedas com o cambista</button>`);
    if (rac === 0) acoes.push('<span class="aviso">Sem ração. Fora das vilas, quem não carrega comida depende da sorte de quem forrageia.</span>');
    const meusFurtos = (G.furtos || []).filter(f => f.ladrao === h.id && !f.descoberto);
    const discreto = (juntos.length || meusFurtos.length) && !G.combate ? `<details class="bol-discreto"><summary>Ações discretas</summary>
      <p class="bol-aviso">Antes de abrir, peça aos outros jogadores que desviem o olhar.</p>
      <div class="botoes">${juntos.length ? `<button class="sec" data-a="bol_furtar" data-v="${h.id}">Tentar furtar alguém</button>` : ''}${meusFurtos.map(f => `<button class="sec" data-a="bol_confessar" data-v="${f.id}">Confessar o que tirou de ${U.esc(f.vitima === '_grupo' ? 'todos' : BOLSOUI.nomeCurto(H.porId(f.vitima)))}</button>`).join('')}</div></details>` : '';
    const mortos = G.herois.filter(x => x.morto && x.local === h.local && (Object.keys(x.mochila || {}).length || BOLSO.valor(x) > 0 || equipados(x).length));
    const espolio = mortos.length ? `<h4 class="bol-sec">Pertences dos mortos</h4>${mortos.map(x => `<div class="bol-pedido"><b>${U.esc(x.nome)}</b>: ${U.esc(BOLSO.moedasTexto(BOLSO.de(x)))}${Object.keys(x.mochila || {}).length || equipados(x).length ? ', ' + U.esc(U.lista(Object.keys(x.mochila || {}).concat(equipados(x)).filter(id => SRD.itens[id]).map(id => SRD.itens[id].n))) : ''}<div class="botoes"><button data-a="bol_morto" data-v="pegar:${x.id}:${h.id}">${U.esc(BOLSOUI.nomeCurto(h))} recolhe tudo</button><button class="sec" data-a="bol_morto" data-v="dividir:${x.id}:${h.id}">Dividir entre os vivos</button><button class="sec" data-a="bol_morto" data-v="enterrar:${x.id}:${h.id}">Enterrar com os pertences</button></div></div>`).join('')}` : '';
    return `<div class="bol-abas">${abas}</div>
      <div class="bol-cab"><b>${U.esc(h.nome)}</b><span>${BOLSO.texto(BOLSO.valor(h))} no total</span><span class="mini">moedas pesam ${String(Math.round(BOLSO.peso(h) * 10) / 10).replace('.', ',')} lb</span><span class="mini">rações: ${rac}</span>${fome}${exa}${h.inspMesa ? '<span class="mini">tem inspiração da mesa</span>' : ''}</div>
      <div class="bol-moedas">${moedas}</div>
      ${pedidos ? `<h4 class="bol-sec">Pedidos para ${U.esc(BOLSOUI.nomeCurto(h))}</h4>${pedidos}` : ''}
      ${meus ? `<h4 class="bol-sec">Pedidos de ${U.esc(BOLSOUI.nomeCurto(h))}</h4>${meus}` : ''}
      <div class="bol-grade"><div><h4 class="bol-sec">Mochila</h4>${lista}</div><div><h4 class="bol-sec">Equipado</h4>${eqHtml}</div></div>
      ${acoes.length ? `<div class="botoes">${acoes.join('')}</div>` : ''}
      ${espolio}${discreto}`;
  },
  descItem(id) {
    const it = SRD.itens[id];
    if (!it) return '';
    if (it.desc) return it.desc;
    if (it.k === 'arma') { const b = it.base ? SRD.itens[it.base] : it; return `${b.d}${b.dv ? '/' + b.dv : ''} ${SRD.dano[b.t] || ''}${b.p && b.p.length ? ' · ' + b.p.map(p => ({ acuidade: 'acuidade', leve: 'leve', arremesso: 'arremesso', versatil: 'versátil', distancia: 'à distância', duas_maos: 'duas mãos', pesada: 'pesada' }[p] || p)).join(', ') : ''}`; }
    if (it.k === 'armadura') return `CA ${it.ca}${it.tipo === 'leve' ? ' + DES' : it.tipo === 'media' ? ' + DES (máx. 2)' : ''} · ${({ leve: 'leve', media: 'média', pesada: 'pesada' })[it.tipo] || it.tipo}${it.furt ? ' · desvantagem em Furtividade' : ''}${it.forMin ? ' · FOR ' + it.forMin : ''}`;
    if (it.k === 'escudo') return `+${it.ca} na CA`;
    return '';
  },
  /* pertences de um herói morto */
  morto(acao, mid, hid) {
    const x = H.porId(mid), h = H.porId(hid);
    if (!x || !h) return;
    const bens = { itens: Object.assign({}, x.mochila || {}), moedas: Object.assign({}, BOLSO.de(x)) };
    for (const id of equipados(x)) bens.itens[id] = (bens.itens[id] || 0) + 1;
    x.eq = {}; x.mochila = {}; x.moedas = BOLSO.vazio();
    if (acao === 'pegar') { for (const [id, q] of Object.entries(bens.itens)) darItem(id, q, h); BOLSO.somar(h, bens.moedas); UI.toast(`${h.nome} recolhe o que era de ${x.nome}.`); registrar(`${h.nome} recolheu os pertences de ${x.nome}.`); }
    else if (acao === 'dividir') {
      const vivos = H.todos().filter(v => v.local === x.local);
      BOLSO.dividirMoedas(bens.moedas, vivos);
      let i = 0; for (const [id, q] of Object.entries(bens.itens)) for (let k = 0; k < q; k++) darItem(id, 1, vivos[(i++) % vivos.length]);
      UI.toast(`Os pertences de ${x.nome} foram divididos.`); registrar(`Os pertences de ${x.nome} foram divididos entre os vivos.`);
    } else {
      h.trevas = U.clamp((h.trevas || 0) - 1, 0, 10);
      UI.toast(`${x.nome} vai para a cova com o que era seu. ${h.nome} sente o peso diminuir (trevas ${h.trevas}).`, 'bom');
      registrar(`${x.nome} foi enterrado com os seus pertences.`);
    }
    UI.render(); Salvar.gravar();
  }
};

/* ---------- Pedidos e trocas entre os heróis ---------- */
const PEDIDO = {
  texto(p) {
    const de = H.porId(p.de), para = H.porId(p.para);
    if (p.tipo === 'troca') return `<b>${U.esc(de ? de.nome : '?')}</b> propõe a <b>${U.esc(para ? para.nome : '?')}</b>: dá ${U.esc(BENS.texto(p.oferta))} em troca de ${U.esc(BENS.texto(p.pedido))}.${p.msg ? ` <i>“${U.esc(p.msg)}”</i>` : ''}`;
    return `<b>${U.esc(de ? de.nome : '?')}</b> pede a <b>${U.esc(para ? para.nome : '?')}</b>: ${U.esc(BENS.texto(p.bens))}.${p.msg ? ` <i>“${U.esc(p.msg)}”</i>` : ''}`;
  },
  possivel(p) {
    const de = H.porId(p.de), para = H.porId(p.para);
    if (!de || !para || de.morto || para.morto || de.local !== para.local) return false;
    if (p.tipo === 'troca') return BENS.tem(de, p.oferta) && BENS.tem(para, p.pedido);
    return BENS.tem(para, p.bens);
  },
  criar(p) {
    p.id = 'p' + U.uid(); p.dia = G.dia; p.estado = 'aberto';
    G.pedidos = (G.pedidos || []).filter(x => x.estado === 'aberto' || G.dia - x.dia < 30);
    G.pedidos.push(p);
    const para = H.porId(p.para);
    UI.modais = [];
    UI.modal({ t: 'Um pedido', html: () => `<p>${PEDIDO.texto(p)}</p><p class="mini">Passe a vez para quem joga com ${U.esc(para.nome)} responder.</p><div class="botoes"><button data-a="bol_ped_sim" data-v="${p.id}" ${PEDIDO.possivel(p) ? '' : 'disabled'}>${U.esc(BOLSOUI.nomeCurto(para))} aceita</button><button class="sec" data-a="bol_ped_nao" data-v="${p.id}">${U.esc(BOLSOUI.nomeCurto(para))} recusa</button><button class="sec" data-a="fechar_modal">Responder depois</button></div>` });
  },
  aceitar(pid) {
    const p = (G.pedidos || []).find(x => x.id === pid);
    if (!p || p.estado !== 'aberto') return;
    if (!PEDIDO.possivel(p)) { UI.toast('Não dá mais: alguém já não tem o combinado ou não estão juntos.', 'mau'); return; }
    const de = H.porId(p.de), para = H.porId(p.para);
    if (p.tipo === 'troca') { BENS.mover(de, para, p.oferta); BENS.mover(para, de, p.pedido); registrar(`${de.nome} e ${para.nome} trocaram: ${BENS.texto(p.oferta)} por ${BENS.texto(p.pedido)}.`); }
    else { BENS.mover(para, de, p.bens); registrar(`${para.nome} deu a ${de.nome}: ${BENS.texto(p.bens)}.`); }
    p.estado = 'aceito';
    UI.modais = UI.modais.filter(m => m.t !== 'Um pedido');
    UI.toast(p.tipo === 'troca' ? 'Troca feita.' : `${para.nome} atende o pedido.`, 'bom');
    UI.render(); Salvar.gravar();
  },
  recusar(pid) {
    const p = (G.pedidos || []).find(x => x.id === pid);
    if (!p || p.estado !== 'aberto') return;
    p.estado = 'recusado';
    const para = H.porId(p.para);
    UI.modais = UI.modais.filter(m => m.t !== 'Um pedido');
    UI.toast(`${para ? para.nome : 'Ninguém'} recusa.`, 'mau');
    UI.render(); Salvar.gravar();
  },
  retirar(pid) { const p = (G.pedidos || []).find(x => x.id === pid); if (p) p.estado = 'retirado'; UI.render(); },
  /* formulário de dar / pedir / trocar */
  form(modo, hid) {
    const h = H.porId(hid);
    const juntos = BOLSOUI.juntos(h);
    if (!juntos.length) { UI.toast('Não há ninguém junto.', 'mau'); return; }
    UI.bolsoForm = { modo, hid, alvo: (UI.bolsoForm && UI.bolsoForm.hid === hid && juntos.some(x => x.id === UI.bolsoForm.alvo) ? UI.bolsoForm.alvo : juntos[0].id) };
    const tit = { dar: 'Dar a alguém', pedir: 'Pedir a alguém', troca: 'Propor uma troca' }[modo];
    UI.modal({ t: tit, k: 'largo', html: () => {
      const f = UI.bolsoForm, a = H.porId(f.hid), b = H.porId(f.alvo);
      const escolha = BOLSOUI.juntos(a).map(x => `<button class="sec ${x.id === f.alvo ? 'on' : ''}" data-a="bol_form_alvo" data-v="${x.id}">${U.esc(x.nome)}</button>`).join('');
      let corpo;
      if (f.modo === 'dar') corpo = `<h4 class="bol-sec">${U.esc(a.nome)} dá a ${U.esc(b.nome)}</h4>${BENS.form(a, 'a')}`;
      else if (f.modo === 'pedir') corpo = `<h4 class="bol-sec">${U.esc(a.nome)} pede a ${U.esc(b.nome)}</h4>${BENS.formPedido(b, 'b')}`;
      else corpo = `<div class="bol-grade"><div><h4 class="bol-sec">${U.esc(a.nome)} oferece</h4>${BENS.form(a, 'a')}</div><div><h4 class="bol-sec">e quer de ${U.esc(b.nome)}</h4>${BENS.formPedido(b, 'b')}</div></div>`;
      return `<div class="bol-abas">${escolha}</div>${corpo}
        ${f.modo !== 'dar' ? '<label class="largo">Recado (opcional)<input id="bol_msg" maxlength="140" placeholder="“Te pago na próxima cidade.”"></label>' : ''}
        <div class="botoes"><button data-a="bol_form_ok">${f.modo === 'dar' ? 'Dar' : f.modo === 'pedir' ? 'Pedir' : 'Propor'}</button><button class="sec" data-a="fechar_modal">Cancelar</button></div>`;
    } });
  },
  confirmar() {
    const f = UI.bolsoForm; if (!f) return;
    const a = H.porId(f.hid), b = H.porId(f.alvo);
    const msgEl = typeof document !== 'undefined' && document.getElementById ? document.getElementById('bol_msg') : null;
    const msg = msgEl && msgEl.value ? String(msgEl.value).slice(0, 140) : '';
    if (f.modo === 'dar') {
      const bens = BENS.ler('a');
      if (BENS.vazioQ(bens)) { UI.toast('Escolha o que dar.', 'mau'); return; }
      if (!BENS.mover(a, b, bens)) { UI.toast('Não tem tudo isso.', 'mau'); return; }
      registrar(`${a.nome} deu a ${b.nome}: ${BENS.texto(bens)}.`);
      UI.modais.pop(); UI.toast(`${a.nome} dá a ${b.nome}: ${BENS.texto(bens)}.`, 'bom'); UI.render(); Salvar.gravar();
      return;
    }
    if (f.modo === 'pedir') {
      const bens = BENS.ler('b');
      if (BENS.vazioQ(bens)) { UI.toast('Escolha o que pedir.', 'mau'); return; }
      PEDIDO.criar({ tipo: 'pedido', de: a.id, para: b.id, bens, msg });
      return;
    }
    const oferta = BENS.ler('a'), pedido = BENS.ler('b');
    if (BENS.vazioQ(oferta) && BENS.vazioQ(pedido)) { UI.toast('Monte a troca.', 'mau'); return; }
    if (!BENS.tem(a, oferta)) { UI.toast(`${a.nome} não tem tudo o que ofereceu.`, 'mau'); return; }
    PEDIDO.criar({ tipo: 'troca', de: a.id, para: b.id, oferta, pedido, msg });
  }
};

/* ---------- Cambista ---------- */
const CAMBIO = {
  taxa: local => (LOCAIS[local] && (LOCAIS[local].capital || LOCAIS[local].tipo === 'cidade') ? 0 : 0.02),
  abrir(hid) {
    const h = H.porId(hid);
    UI.modal({ t: 'O cambista', html: () => {
      const t = CAMBIO.taxa(h.local);
      return `<p>${U.esc(h.nome)} tem ${U.esc(BOLSO.moedasTexto(BOLSO.de(h)))}.</p><p class="mini">${t ? `Aqui o cambista fica com ${Math.round(t * 100)}% de tudo o que passa pela balança.` : 'Na cidade grande, a troca é de graça; o lucro está nos tolos.'}</p>
      <div class="escolha-heroi">
        <button class="op" data-a="bol_cambio_ok" data-v="${hid}:juntar"><b>Juntar em ouro</b><span>cobre, prata e electro viram peças de ouro (o que sobra fica em prata e cobre)</span></button>
        <button class="op" data-a="bol_cambio_ok" data-v="${hid}:platina"><b>Juntar em platina</b><span>leve de carregar, difícil de trocar em vila pequena</span></button>
        <button class="op" data-a="bol_cambio_ok" data-v="${hid}:miudo"><b>Trocar um ouro em prata miúda</b><span>para pagar pouco sem esperar troco</span></button>
        <button class="op sec" data-a="fechar_modal"><b>Ir embora</b><span>guardar o bolso como está</span></button>
      </div>`;
    } });
  },
  fazer(v) {
    const [hid, modo] = v.split(':');
    const h = H.porId(hid); if (!h) return;
    const m = BOLSO.de(h);
    const t = CAMBIO.taxa(h.local);
    if (modo === 'miudo') { if (m.po < 1) { UI.toast('Não há peça de ouro para trocar.', 'mau'); return; } m.po--; m.pp += 10; UI.render(); return; }
    let total = BOLSO.valor(h);
    const taxa = Math.ceil(total * t);
    total -= taxa;
    const novo = BOLSO.vazio();
    if (modo === 'platina') { novo.pl = Math.floor(total / 1000); total %= 1000; }
    novo.po = Math.floor(total / 100); total %= 100; novo.pp = Math.floor(total / 10); novo.pc = total % 10;
    h.moedas = novo;
    UI.toast(`Feito${taxa ? `; a balança comeu ${BOLSO.texto(taxa)}` : ''}.`);
    UI.render(); Salvar.gravar();
  }
};

/* ---------- Loja: cada um compra com o próprio dinheiro ----------
   Dois jeitos de abrir, com a mesma janela:
   - LOJA.abrir(id): a loja fixa do lugar (LOJAS[id].itens, preço do SRD com o fator do lugar, vende a 50%);
     se LOJAS[id].estoque for uma função, ela devolve um estoque e a loja abre como LOJA.abrirEstoque.
   - LOJA.abrirEstoque(est): estoque de quem passa (o mascate, js/mascate.js):
       { n, id, itens: [{ id, q, preco (pc), nota?, escuro? }], compraFator (padrão 0,5), aviso?, sair?,
         naoCompra?(id), aoComprar?(it, h, q, pc), aoVender?(id, h, pc), aoEscuro?(it, h) -> texto | null }
     A quantidade é do estoque (it.q desce a cada compra; o objeto é o mesmo do save, então a baixa fica).
     escuro: { rotulo, aviso, texto } é um preço alternativo opcional (só para UM item); quem decide é aoEscuro.
   Contrato com a Biblioteca de itens (js/biblioteca*.js, outro módulo): cada <li> de item tem data-item="<id>",
   a miniatura ITENS_IMG.html(id, 'p') e o botão "ⓘ" (data-a="biblioteca_item"), tudo com guarda typeof. */
const LOJA = {
  est: null,
  abrir(id) {
    const L = LOJAS[id];
    if (L && typeof L.estoque === 'function') { const est = L.estoque(); if (est) { LOJA.abrirEstoque(Object.assign({ id }, est)); return; } }
    BOLSOUI.css();
    LOJA.id = id; LOJA.est = null;
    const g = H.grupo();
    if (!UI.lojaHeroi || !g.some(h => h.id === UI.lojaHeroi)) UI.lojaHeroi = (g[0] || {}).id;
    UI.modal({ t: LOJAS[id].n, k: 'largo', html: () => LOJA.html() });
  },
  abrirEstoque(est) {
    if (!est || !Array.isArray(est.itens)) return;
    BOLSOUI.css();
    LOJA.est = est; LOJA.id = est.id || null;
    const g = H.grupo();
    if (!UI.lojaHeroi || !g.some(h => h.id === UI.lojaHeroi)) UI.lojaHeroi = (g[0] || {}).id;
    UI.modal({ t: est.n || 'Mercador', k: 'largo', html: () => LOJA.html() });
  },
  itens: id => ['racao'].concat((LOJAS[id].itens || []).filter(i => i !== 'racao')).filter(i => SRD.itens[i]),
  /* a linha de um item (loja e mochila): miniatura, nome e detalhe, e os botões (o "ⓘ" vai primeiro) */
  li(id, nome, detalhe, botoes) {
    return `<li data-item="${U.esc(id)}"><div class="bol-it">${BOLSOUI.mini(id)}<div><b>${nome}</b>${detalhe ? `<span>${detalhe}</span>` : ''}</div></div><div class="acs">${BOLSOUI.info(id)}${botoes || ''}</div></li>`;
  },
  html() {
    if (LOJA.est) return LOJA.htmlEstoque();
    const L = LOJAS[LOJA.id];
    const g = H.grupo();
    const h = H.porId(UI.lojaHeroi) || g[0];
    if (!h || !L) return '';
    const fat = BOLSO.fatorPreco(G.local, h);
    const nota = fat < 1 ? `Desconto de ${Math.round((1 - fat) * 100)}% hoje.` : fat > 1 ? `Preços ${Math.round((fat - 1) * 100)}% mais altos para ${U.esc(h.nome)}.` : '';
    const abas = g.map(x => `<button class="sec ${x === h ? 'on' : ''}" data-a="bol_loja_heroi" data-v="${x.id}">${U.esc(x.nome)} · ${BOLSO.texto(BOLSO.valor(x))}</button>`).join('');
    const comprar = LOJA.itens(LOJA.id).map(i => {
      const it = SRD.itens[i]; const p = BOLSO.precoCompra(i, G.local, h);
      const pode = BOLSO.valor(h) >= p;
      return LOJA.li(i, U.esc(it.n), U.esc(MOCHILA.descItem(i)), `<button class="mini-btn" data-a="comprar" data-v="${i}:1" ${pode ? '' : 'disabled'}>${BOLSO.texto(p)}</button>${it.k === 'comida' || it.k === 'consumivel' ? `<button class="mini-btn sec" data-a="comprar" data-v="${i}:5" ${BOLSO.valor(h) >= p * 5 ? '' : 'disabled'}>×5</button>` : ''}`);
    }).join('');
    const vender = Object.entries(mochilaDe(h)).filter(([i, q]) => q > 0 && SRD.itens[i] && precoItem(i) > 0 && SRD.itens[i].k !== 'chave');
    const pech = (G.usados || {})[`pech:${G.local}:${h.id}:${Math.floor(G.dia)}`];
    return `<div class="bol-abas">${abas}</div>
      <p class="mini">${U.esc(h.nome)} carrega ${U.esc(BOLSO.moedasTexto(BOLSO.de(h)))}. ${nota}</p>
      <div class="duas-col"><div><h3>Comprar</h3><ul class="lista-itens">${comprar}</ul></div>
      <div><h3>Vender</h3>${vender.length ? `<ul class="lista-itens">${vender.map(([i, q]) => LOJA.li(i, `${U.esc(SRD.itens[i].n)}${q > 1 ? ' ×' + q : ''}`, '', `<button class="mini-btn" data-a="vender" data-v="${i}">+${BOLSO.texto(BOLSO.precoVenda(i))}</button>`)).join('')}</ul>` : '<p class="mini">Nada na mochila para vender. Itens equipados precisam ser tirados antes.</p>'}</div></div>
      <div class="botoes"><button class="sec" data-a="bol_pechinchar" ${pech ? 'disabled' : ''}>${U.esc(BOLSOUI.nomeCurto(h))} pechincha (Persuasão)</button><button class="sec" data-a="fechar_modal">Sair da loja</button></div>`;
  },
  /* ---- estoque dinâmico ---- */
  doEstoque: id => (LOJA.est ? LOJA.est.itens.find(x => x.id === id) : null),
  precoVendaEst: id => Math.floor(BOLSO.pc(precoItem(id)) * (LOJA.est && typeof LOJA.est.compraFator === 'number' ? LOJA.est.compraFator : 0.5)),
  compraEst: id => {
    const it = SRD.itens[id];
    if (!it || !(precoItem(id) > 0) || it.k === 'chave' || it.chave) return false;
    return !(LOJA.est && typeof LOJA.est.naoCompra === 'function' && LOJA.est.naoCompra(id));
  },
  htmlEstoque() {
    const est = LOJA.est;
    const g = H.grupo();
    const h = H.porId(UI.lojaHeroi) || g[0];
    if (!h) return '';
    const abas = g.map(x => `<button class="sec ${x === h ? 'on' : ''}" data-a="bol_loja_heroi" data-v="${x.id}">${U.esc(x.nome)} · ${BOLSO.texto(BOLSO.valor(x))}</button>`).join('');
    const comprar = est.itens.filter(x => SRD.itens[x.id]).map(x => {
      const it = SRD.itens[x.id];
      const q = Math.max(0, x.q || 0);
      const pode = q > 0 && BOLSO.valor(h) >= x.preco;
      const lote = Math.min(q, 5);
      const det = [U.esc(MOCHILA.descItem(x.id)), x.nota ? `<i>${U.esc(x.nota)}</i>` : '', q > 0 ? `resta${q > 1 ? 'm' : ''} ${q}` : 'esgotado'].filter(Boolean).join(' · ');
      let bts = `<button class="mini-btn" data-a="comprar" data-v="${x.id}:1" ${pode ? '' : 'disabled'}>${BOLSO.texto(x.preco)}</button>`;
      if (lote > 1 && (it.k === 'comida' || it.k === 'consumivel')) bts += `<button class="mini-btn sec" data-a="comprar" data-v="${x.id}:${lote}" ${BOLSO.valor(h) >= x.preco * lote ? '' : 'disabled'}>×${lote}</button>`;
      if (x.escuro && !x.escuro.usado && q > 0) bts += `<button class="mini-btn sec bol-escuro" data-a="loja_escuro" data-v="${x.id}" title="${U.esc(x.escuro.aviso || '')}">${U.esc(x.escuro.rotulo || 'outro preço')}</button>`;
      return LOJA.li(x.id, U.esc(it.n), det, bts);
    }).join('');
    const vender = Object.entries(mochilaDe(h)).filter(([i, q]) => q > 0 && SRD.itens[i] && LOJA.compraEst(i));
    return `<div class="bol-abas">${abas}</div>
      <p class="mini">${U.esc(h.nome)} carrega ${U.esc(BOLSO.moedasTexto(BOLSO.de(h)))}.</p>${est.aviso ? `<p class="bol-aviso">${U.esc(est.aviso)}</p>` : ''}
      <div class="duas-col"><div><h3>Comprar</h3>${comprar ? `<ul class="lista-itens">${comprar}</ul>` : '<p class="mini">Nada à venda.</p>'}</div>
      <div><h3>Vender</h3>${vender.length ? `<ul class="lista-itens">${vender.map(([i, q]) => LOJA.li(i, `${U.esc(SRD.itens[i].n)}${q > 1 ? ' ×' + q : ''}`, '', `<button class="mini-btn" data-a="vender" data-v="${i}">+${BOLSO.texto(LOJA.precoVendaEst(i))}</button>`)).join('')}</ul>` : '<p class="mini">Nada na mochila que interesse. Itens equipados precisam ser tirados antes.</p>'}</div></div>
      <div class="botoes"><button class="sec" data-a="fechar_modal">${U.esc(est.sair || 'Sair')}</button></div>`;
  },
  comprarEstoque(id, q) {
    const est = LOJA.est;
    const x = LOJA.doEstoque(id);
    const h = H.porId(UI.lojaHeroi) || H.grupo()[0];
    if (!x || !h || !SRD.itens[id]) return;
    q = Math.max(1, Math.min(q, x.q || 0));
    if (!(x.q > 0)) { UI.toast('Acabou.', 'mau'); return; }
    const p = x.preco * q;
    if (!BOLSO.pagar(h, p)) { UI.toast(`${h.nome} não tem ${BOLSO.texto(p)}.`, 'mau'); return; }
    x.q -= q;
    darItem(id, q, h);
    if (typeof est.aoComprar === 'function') { try { est.aoComprar(x, h, q, p); } catch (e) { console.error(e); } }
    UI.toast(`${h.nome} compra ${q > 1 ? q + '× ' : ''}${SRD.itens[id].n} por ${BOLSO.texto(p)}.`, 'bom');
    UI.render();
  },
  /* o preço escuro: pede confirmação e quem paga é quem está na aba */
  escuro(id) {
    const x = LOJA.doEstoque(id);
    const h = H.porId(UI.lojaHeroi) || H.grupo()[0];
    if (!x || !x.escuro || x.escuro.usado || !h || !(x.q > 0)) return;
    UI.modal({ t: 'O outro preço', html: () => `<p>${U.esc(x.escuro.texto || 'Ele aceita outra coisa no lugar do ouro.')}</p><p class="mini">${U.esc(x.escuro.aviso || '')}</p>
      <div class="botoes"><button class="trevas" data-a="loja_escuro_ok" data-v="${U.esc(id)}">${U.esc(h.nome)} paga assim</button><button class="sec" data-a="fechar_modal">Pagar em ouro, ou não comprar</button></div>` });
  },
  escuroOk(id) {
    const est = LOJA.est;
    const x = LOJA.doEstoque(id);
    const h = H.porId(UI.lojaHeroi) || H.grupo()[0];
    UI.modais.pop();
    if (!est || !x || !x.escuro || x.escuro.usado || !h || !(x.q > 0)) { UI.render(); return; }
    const txt = typeof est.aoEscuro === 'function' ? est.aoEscuro(x, h) : null;
    if (!txt) { UI.render(); return; }
    x.escuro.usado = true; x.q -= 1;
    darItem(id, 1, h);
    UI.toast(txt, 'trevas');
    UI.render(); Salvar.gravar();
  },
  comprar(v) {
    const [id, qs] = String(v).split(':');
    const q = +qs || 1;
    if (LOJA.est) { LOJA.comprarEstoque(id, q); return; }
    const h = H.porId(UI.lojaHeroi) || H.grupo()[0];
    const p = BOLSO.precoCompra(id, G.local, h) * q;
    if (!BOLSO.pagar(h, p)) { UI.toast(`${h.nome} não tem ${BOLSO.texto(p)}.`, 'mau'); return; }
    darItem(id, q, h);
    UI.toast(`${h.nome} compra ${q > 1 ? q + '× ' : ''}${SRD.itens[id].n} por ${BOLSO.texto(p)}.`, 'bom');
    UI.render();
  },
  vender(id) {
    const h = H.porId(UI.lojaHeroi) || H.grupo()[0];
    if (LOJA.est && !LOJA.compraEst(id)) return;
    if (!tirarItem(id, 1, h)) return;
    const p = LOJA.est ? LOJA.precoVendaEst(id) : BOLSO.precoVenda(id);
    BOLSO.receber(h, p);
    if (LOJA.est && typeof LOJA.est.aoVender === 'function') { try { LOJA.est.aoVender(id, h, p); } catch (e) { console.error(e); } }
    UI.toast(`${h.nome} vende ${SRD.itens[id].n} por ${BOLSO.texto(p)}.`);
    UI.render();
  },
  pechinchar() {
    const h = H.porId(UI.lojaHeroi) || H.grupo()[0];
    const k = `pech:${G.local}:${h.id}:${Math.floor(G.dia)}`;
    if (G.usados[k]) return;
    G.usados[k] = 1;
    const r = testeHeroi(h, { per: 'persuasao', cd: 14 });
    G.descontos = G.descontos || {};
    if (r.ok) { G.descontos[G.local] = { pct: 10, ate: G.dia + 3 }; UI.toast(`${r.texto}: o comerciante cede 10% por três dias.`, 'bom'); }
    else if (r.total < 9) { G.descontos[G.local] = { pct: -10, ate: G.dia + 1 }; UI.toast(`${r.texto}: ele se ofende e sobe os preços até amanhã.`, 'mau'); }
    else UI.toast(`${r.texto}: ele não cede um cobre.`);
    UI.render();
  }
};

/* ---------- Saque depois da luta ---------- */
const SAQUE = {
  /* chamado pelo combate ao vencer: guarda as moedas e achados para o grupo decidir */
  preparar(st, pc, tier) {
    st.saque = { m: BOLSO.saque(pc, tier), pocao: Math.random() < 0.18, feito: false };
  },
  html(st) {
    const s = st.saque || { m: BOLSO.vazio() };
    const tem = BOLSO.contagem(s.m) > 0 || s.pocao;
    const g = CB.heroisCB().filter(h => !h.caiuMorto && !h.morto);
    const desc = tem ? `Nos corpos: ${BOLSO.moedasTexto(s.m)}${s.pocao ? ' e um frasco de poção de cura' : ''}.` : 'Os corpos não têm nada que preste.';
    const bts = [];
    if (tem) {
      bts.push(`<button data-a="bol_saque" data-v="dividir" data-foco>${g.length > 1 ? 'Revistar juntos e dividir igualmente' : 'Revistar os corpos'}</button>`);
      if (g.length > 1) bts.push('<button class="sec" data-a="bol_saque" data-v="um">Um de vocês revista</button>');
    }
    bts.push(`<button class="sec" data-a="bol_saque" data-v="queimar"${tem ? '' : ' data-foco'}>Queimar os corpos antes que levantem</button>`);
    bts.push('<button class="sec" data-a="bol_saque" data-v="nada">Não tocar nos mortos e seguir</button>');
    return `<p class="mini">${U.esc(desc)}</p><div class="cb-botoes">${bts.join('')}</div>`;
  },
  vivos: () => (G.combate ? CB.heroisCB().filter(h => !h.caiuMorto && !h.morto) : H.grupo()),
  dividir(st, lista, quemPocao) {
    const s = st.saque;
    if (!s || s.feito) return;
    s.feito = true;
    const r = BOLSO.dividirMoedas(s.m, lista);
    G.estat.ouroGanho += BOLSO.valorMoedas(s.m) / 100;
    let txt = r.length > 1 ? `Saque dividido: ${r.map(x => `${x.h.nome} ${BOLSO.moedasTexto(x.m)}`).join('; ')}.` : `${lista[0] ? lista[0].nome : 'Ninguém'} recolhe ${BOLSO.moedasTexto(s.m)}.`;
    if (s.pocao) {
      const alvo = quemPocao || lista.slice().sort((a, b) => qtdItem(a, 'pocao') - qtdItem(b, 'pocao'))[0];
      if (alvo) { darItem('pocao', 1, alvo); txt += ` A poção fica com ${alvo.nome}.`; }
    }
    CB.log(txt, 'sis');
  },
  escolher(v) {
    const st = G.combate;
    if (!st) return;
    const lista = SAQUE.vivos();
    if (v === 'dividir') { SAQUE.dividir(st, lista); BATALHA.sair(); return; }
    if (v === 'nada') { if (st.saque) st.saque.feito = true; BATALHA.sair(); return; }
    if (v === 'queimar') {
      if (st.saque) st.saque.feito = true;
      passarDias(0.25);
      G.flags._queimou = (G.flags._queimou || 0) + 1;
      if (G.flags._queimou % 5 === 0) aplicarEfeitos([{ rep: 'povo', v: 1 }]);
      UI.toast('O fogo leva a carne e o que havia nos bolsos. Pelo menos estes não voltam.', 'bom');
      BATALHA.sair(); return;
    }
    if (v === 'um') {
      UI.escolherHeroi('Quem revista os corpos?', { per: 'investigacao', cd: 10 }, id => SAQUE.privado(id), lista);
    }
  },
  /* só quem revistou vê o que achou e decide quanto declara */
  privado(id) {
    const st = G.combate; const h = H.porId(id);
    if (!st || !h || !st.saque) return;
    SAQUE._quem = id;
    /* so: na mesa online, só o jogador deste herói vê o conteúdo (js/rede_mesa.js) */
    UI.modal({ t: `Só quem joga com ${h.nome} olha`, travado: 1, so: h.id, html: () => `<p>${U.esc(h.nome)} revista os corpos e acha <b>${U.esc(BOLSO.moedasTexto(st.saque.m))}</b>${st.saque.pocao ? ' e uma poção de cura' : ''}.</p><p class="mini">O que vai dizer aos outros?</p>
      <div class="escolha-heroi">
        <button class="op" data-a="bol_saque_decl" data-v="tudo"><b>Mostrar tudo e dividir</b><span>como combinado</span></button>
        <button class="op trevas" data-a="bol_saque_decl" data-v="metade"><b>Embolsar metade das moedas</b><span>e dividir o resto como se fosse tudo</span></button>
        <button class="op trevas" data-a="bol_saque_decl" data-v="tudo_meu"><b>Dizer que não havia nada</b><span>e ficar com tudo</span></button>
      </div>` });
  },
  declarar(v) {
    const st = G.combate; const h = H.porId(SAQUE._quem);
    UI.modais.pop();
    if (!st || !h) return;
    const s = st.saque;
    const lista = SAQUE.vivos();
    if (v === 'tudo') { SAQUE.dividir(st, lista); BATALHA.sair(); return; }
    const escondido = BOLSO.vazio();
    for (const k of MOEDAS_ORDEM) { const n = v === 'tudo_meu' ? s.m[k] : Math.ceil((s.m[k] || 0) / 2); escondido[k] = n; s.m[k] -= n; }
    BOLSO.somar(h, escondido);
    let pocaoEscondida = false;
    if (v === 'tudo_meu' && s.pocao) { darItem('pocao', 1, h); s.pocao = false; pocaoEscondida = true; }
    const bens = { itens: pocaoEscondida ? { pocao: 1 } : {}, moedas: escondido };
    if (!BENS.vazioQ(bens)) FURTO.registrar({ ladrao: h.id, vitima: '_grupo', bens, rastro: v === 'tudo_meu' ? 3 : 2, como: 'saque' });
    h.trevas = U.clamp((h.trevas || 0) + 1, 0, 10);
    if (BOLSO.contagem(s.m) || s.pocao) SAQUE.dividir(st, lista);
    else { s.feito = true; CB.log(`${h.nome} revista os corpos e diz que não havia nada.`, 'sis'); }
    BATALHA.sair();
  }
};

/* ---------- Furtos entre os heróis ---------- */
const FURTO = {
  registrar(f) {
    f.id = 'f' + U.uid(); f.dia = G.dia; f.descoberto = false;
    f.local = G.local; f.reg = LOCAIS[G.local] ? LOCAIS[G.local].reg : null;
    G.furtos = G.furtos || [];
    G.furtos.push(f);
    return f;
  },
  abrir(hid) {
    const h = H.porId(hid);
    if (G.combate) { UI.toast('Não no meio da luta.', 'mau'); return; }
    if ((G.usados || {})[`furto:${hid}:${Math.floor(G.dia)}`]) { UI.toast(`${h.nome} já tentou hoje. Mais uma e seria burrice.`, 'mau'); return; }
    UI.furtoSel = { hid, vit: null };
    UI.modal({ t: `Só quem joga com ${h.nome} olha`, travado: 1, so: h.id, html: () => FURTO.htmlEscolha() });
  },
  htmlEscolha() {
    const f = UI.furtoSel; const h = H.porId(f.hid);
    const vit = f.vit ? H.porId(f.vit) : null;
    const juntos = BOLSOUI.juntos(h);
    let corpo = `<p>De quem ${U.esc(h.nome)} tenta tirar?</p><div class="escolha-heroi">${juntos.map(x => `<button class="op" data-a="bol_furto_vit" data-v="${x.id}"><b>${U.esc(x.nome)}</b><span>${x.pv <= 0 ? 'caído: não vai perceber' : `atenção (Percepção passiva) ${10 + H.periciaBonus(x, 'percepcao')}`}</span></button>`).join('')}</div>`;
    if (vit) {
      const itens = Object.entries(mochilaDe(vit)).filter(([id, q]) => q > 0 && SRD.itens[id]);
      corpo = `<p>${U.esc(h.nome)} se aproxima de ${U.esc(vit.nome)}. O que tenta tirar?</p><div class="escolha-heroi">
        ${BOLSO.valor(vit) > 0 ? '<button class="op trevas" data-a="bol_furto_ok" data-v="moedas"><b>Um punhado de moedas</b><span>sem escolher quais</span></button>' : ''}
        ${itens.map(([id]) => `<button class="op trevas" data-a="bol_furto_ok" data-v="${id}"><b>${U.esc(SRD.itens[id].n)}</b><span>${['arma', 'armadura', 'escudo'].includes(SRD.itens[id].k) ? 'volumoso: mais difícil' : 'da mochila'}</span></button>`).join('')}
        <button class="op sec" data-a="bol_furto_vit" data-v=""><b>Escolher outra pessoa</b><span>voltar</span></button></div>`;
    }
    return `${corpo}<div class="botoes"><button class="sec" data-a="bol_furto_sair">Desistir</button></div>`;
  },
  tentar(alvo) {
    const f = UI.furtoSel; const h = H.porId(f.hid), v = H.porId(f.vit);
    UI.modais.pop();
    if (!h || !v) return;
    G.usados[`furto:${h.id}:${Math.floor(G.dia)}`] = 1;
    const bens = BENS.vazio();
    if (alvo === 'moedas') {
      const m = BOLSO.de(v);
      for (const k of MOEDAS_ORDEM) if (m[k] > 0) bens.moedas[k] = Math.max(1, Math.floor(m[k] * (0.1 + Math.random() * 0.25)));
    } else bens.itens[alvo] = 1;
    let cd = v.pv <= 0 ? 0 : 10 + H.periciaBonus(v, 'percepcao');
    if (alvo !== 'moedas' && ['arma', 'armadura', 'escudo'].includes((SRD.itens[alvo] || {}).k)) cd += 4;
    const r = testeHeroi(h, { per: 'prestidigitacao', cd, semInsp: 1 });
    const margem = r.total - cd;
    if (r.d20 === 1 || margem <= -5) {
      registrar(`${v.nome} pegou ${h.nome} com a mão nas suas coisas.`, 'mau');
      FURTO.julgar({ ladrao: h.id, vitima: v.id, bens, ato: true });
      return;
    }
    if (margem < 0) {
      UI.modal({ t: `Só quem joga com ${h.nome} olha`, travado: 1, html: `<p>${U.esc(r.texto)}.</p><p>${U.esc(v.nome)} se mexe na hora errada, e ${U.esc(h.nome)} recolhe a mão vazia. Ninguém viu. Talvez.</p><div class="botoes"><button data-a="fechar_modal">Fingir que nada aconteceu</button><button class="sec" data-a="fechar_modal">Prometer a si mesmo nunca mais tentar</button></div>` });
      if (margem <= -3) FURTO._suspeita(v, h);
      return;
    }
    BENS.mover(v, h, bens);
    FURTO.registrar({ ladrao: h.id, vitima: v.id, bens, rastro: margem >= 5 ? 1 : 2, como: 'furto' });
    h.trevas = U.clamp((h.trevas || 0) + 1, 0, 10);
    UI.modal({ t: `Só quem joga com ${h.nome} olha`, travado: 1, html: `<p>${U.esc(r.texto)}.</p><p>Os dedos entram e saem. ${U.esc(h.nome)} agora tem ${U.esc(BENS.texto(bens))} de ${U.esc(v.nome)}. Ninguém viu.</p><p class="mini">Isso pode aparecer depois: quem perde coisas costuma notar, e quem rouba costuma usar o que roubou.</p><div class="botoes"><button data-a="fechar_modal">Guardar e fechar</button><button class="sec" data-a="bol_furto_devolver">Devolver em silêncio</button></div>` });
    Salvar.gravar();
  },
  _suspeita(v, h) { G.suspeitas = G.suspeitas || {}; G.suspeitas[v.id + ':' + h.id] = (G.suspeitas[v.id + ':' + h.id] || 0) + 1; },
  devolverUltimo() {
    UI.modais.pop();
    const f = (G.furtos || []).slice().reverse().find(x => !x.descoberto && x.vitima !== '_grupo');
    if (f) { const l = H.porId(f.ladrao), v = H.porId(f.vitima); if (l && v) BENS.moverPossivel(l, v, f.bens); f.descoberto = 'devolvido'; l.trevas = U.clamp((l.trevas || 0) - 1, 0, 10); }
    UI.render();
  },
  /* a cada dia, o que foi roubado pode aparecer */
  aoNovoDia() {
    for (const f of G.furtos || []) {
      if (f.descoberto) continue;
      const l = H.porId(f.ladrao);
      if (!l || l.morto) { f.descoberto = 'perdido'; continue; }
      let ch = 0.03 * (f.rastro || 1);
      if (Object.keys(f.bens.itens || {}).some(id => equipados(l).includes(id))) ch += 0.05;
      if (f.vitima !== '_grupo') { const v = H.porId(f.vitima); if (!v || v.morto) { f.descoberto = 'perdido'; continue; } if (H.periciaBonus(v, 'investigacao') >= 4) ch += 0.02; }
      if (Math.random() < ch) { f.descoberto = 'pendente'; G.revelacoes = G.revelacoes || []; G.revelacoes.push(f.id); }
    }
  },
  /* descoberta depois: a vítima percebe a falta e tenta saber quem foi */
  revelar(fid) {
    const f = (G.furtos || []).find(x => x.id === fid);
    if (!f) return;
    const l = H.porId(f.ladrao);
    const vit = f.vitima === '_grupo' ? null : H.porId(f.vitima);
    const investigador = vit || H.grupo().filter(x => x !== l).sort((a, b) => H.periciaBonus(b, 'investigacao') - H.periciaBonus(a, 'investigacao'))[0];
    if (!l || !investigador) { f.descoberto = 'perdido'; return; }
    const r = testeHeroi(investigador, { per: 'investigacao', cd: 10 + H.periciaBonus(l, 'enganacao'), semInsp: 1 });
    const oque = BENS.texto(f.bens);
    const quando = Math.max(0, Math.floor(G.dia - f.dia));
    if (!r.ok) {
      f.descoberto = 'suspeita';
      registrar(`${vit ? vit.nome + ' deu falta de ' + oque : 'O grupo desconfia de que alguém escondeu parte do saque'}. Ninguém sabe quem foi.`, 'mau');
      UI.modal({ t: 'Falta alguma coisa', html: `<p>${vit ? `${U.esc(vit.nome)} revira a mochila: sumiram ${U.esc(oque)}, faz uns ${quando} dias.` : 'Alguém conta as moedas do último saque e a conta não fecha.'}</p><p>${U.esc(r.texto)}. As pistas não apontam para ninguém. Alguém aqui está mentindo.</p><div class="botoes"><button data-a="fechar_modal">Engolir a desconfiança</button><button class="sec" data-a="bol_acusar" data-v="${f.id}">Exigir que o culpado confesse</button></div>` });
      return;
    }
    registrar(`${investigador.nome} descobriu que ${l.nome} ${f.vitima === '_grupo' ? 'escondeu parte do saque' : 'roubou ' + oque + ' de ' + vit.nome}.`, 'mau');
    l.trevas = U.clamp((l.trevas || 0) + 1, 0, 10);
    FURTO.julgar({ ladrao: l.id, vitima: f.vitima, bens: f.bens, ato: false, fid: f.id, quem: investigador.id, quando });
  },
  acusar(fid) {
    UI.modais.pop();
    const f = (G.furtos || []).find(x => x.id === fid); if (!f) return;
    const l = H.porId(f.ladrao);
    UI.modal({ t: 'Quem foi?', travado: 1, html: `<p>Vocês exigem a verdade, olho no olho. Quem joga com ${U.esc(l ? l.nome : '?')} decide, em segredo de consciência.</p><div class="botoes"><button data-a="bol_confessar" data-v="${f.id}">Alguém confessa</button><button class="sec" data-a="fechar_modal">Ninguém confessa</button></div>` });
  },
  confessar(fid) {
    UI.modais = [];
    const f = (G.furtos || []).find(x => x.id === fid); if (!f) return;
    registrar(`${(H.porId(f.ladrao) || {}).nome} confessou um furto.`);
    FURTO.julgar({ ladrao: f.ladrao, vitima: f.vitima, bens: f.bens, ato: false, fid: f.id, confessou: true });
  },
  /* o grupo julga: no ato, depois, ou por confissão */
  julgar(j) {
    if (j.fid) { const f = (G.furtos || []).find(x => x.id === j.fid); if (f) f.descoberto = 'julgado'; }
    FURTO._j = j;
    const l = H.porId(j.ladrao);
    const vit = j.vitima === '_grupo' ? null : H.porId(j.vitima);
    const loc = LOCAIS[G.local];
    const cult = loc && typeof CULTURAS !== 'undefined' && CULTURAS[loc.reg] ? CULTURAS[loc.reg] : null;
    const lei = COMIDA.povoado(G.local) ? (cult && cult.castigo ? cult.castigo : { furto: 'A lei daqui cobra três vezes o valor e marca a mão de quem rouba.', pena: 'multa', multa: 3 }) : null;
    const quem = vit ? vit.nome : 'O grupo';
    const abertura = j.ato ? `${U.esc(vit ? vit.nome : 'Alguém')} agarra o pulso de ${U.esc(l.nome)} com ${U.esc(BENS.texto(j.bens))} ainda na mão.`
      : j.confessou ? `${U.esc(l.nome)} confessa: tirou ${U.esc(BENS.texto(j.bens))}${vit ? ' de ' + U.esc(vit.nome) : ' do saque de todos'}.`
      : `Não há mais dúvida: foi ${U.esc(l.nome)}. ${vit ? `Tirou ${U.esc(BENS.texto(j.bens))} de ${U.esc(vit.nome)}` : `Escondeu ${U.esc(BENS.texto(j.bens))} do saque`}${j.quando ? `, há ${j.quando} dias, e calou desde então` : ''}.`;
    const ops = [
      ['perdoar', 'Perdoar', 'devolve o que tirou e fica por isso; a vergonha já é castigo'],
      ['reparar', 'Exigir reparação', 'devolve e paga outro tanto do próprio bolso'],
      ['acoite', 'Castigo do grupo', 'chibatadas diante de todos: 2d6 de dano e exaustão'],
      ['marcar', 'Marcar como ladrão', 'uma marca que não sai: −2 em Persuasão e preços mais altos'],
      ['expulsar', 'Expulsar do grupo', 'devolve e fica para trás, sozinho, neste lugar']
    ];
    if (lei) ops.push(['lei', `Entregar à lei ${cult ? 'de ' + (cult.povo || loc.n) : 'local'}`, lei.furto || 'a lei daqui decide']);
    UI.modal({ t: j.ato ? 'Pego no ato' : 'O julgamento', travado: 1, html: `<p>${abertura}</p><p class="mini">${U.esc(quem)} decide${vit ? ', ou o grupo decide junto' : ''}. Quem joga com ${U.esc(l.nome)} pode argumentar na mesa antes.</p>
      <div class="escolha-heroi">${ops.map(([v, n, d]) => `<button class="op${v === 'perdoar' ? '' : ' trevas'}" data-a="bol_julgar" data-v="${v}"><b>${U.esc(n)}</b><span>${U.esc(d)}</span></button>`).join('')}</div>` });
  },
  sentenca(v) {
    const j = FURTO._j; FURTO._j = null;
    UI.modais.pop();
    if (!j) return;
    const l = H.porId(j.ladrao);
    const vit = j.vitima === '_grupo' ? null : H.porId(j.vitima);
    const devolver = () => {
      if (vit) return BENS.moverPossivel(l, vit, j.bens);
      const r = BENS.vazio();
      const outros = H.grupo().filter(x => x !== l);
      const tirado = BENS.moverPossivel(l, outros[0] || l, j.bens);
      if (outros.length > 1 && outros[0]) { BOLSO.tirarMoedas(outros[0], tirado.moedas); BOLSO.dividirMoedas(tirado.moedas, outros); }
      return tirado || r;
    };
    const valor = BENS.valor(j.bens);
    const msgs = [];
    if (v !== 'lei') devolver();
    if (v === 'perdoar') msgs.push(`${l.nome} foi perdoad${H.genero(l, 'o')}. Desta vez.`);
    if (v === 'reparar') {
      const r = vit ? BOLSO.cobrar(valor, [l]) : BOLSO.cobrar(valor, [l]);
      const pago = valor - r.falta;
      if (vit) BOLSO.receber(vit, pago); else BOLSO.dividir(pago, H.grupo().filter(x => x !== l));
      msgs.push(`${l.nome} paga ${BOLSO.texto(pago)} de reparação${r.falta ? ` e fica devendo ${BOLSO.texto(r.falta)}` : ''}.`);
      if (r.falta) { G.dividas = G.dividas || []; G.dividas.push({ de: l.id, para: vit ? vit.id : '_grupo', pc: r.falta, dia: G.dia }); }
    }
    if (v === 'acoite') FURTO._acoite(l, '2d6', msgs);
    if (v === 'marcar') FURTO._marca(l, msgs);
    if (v === 'expulsar') {
      G.grupo = G.grupo.filter(id => id !== l.id);
      msgs.push(`${l.nome} fica para trás em ${LOCAIS[G.local].n}. O grupo segue sem ${H.genero(l, 'ele')}.`);
    }
    if (v === 'lei') { FURTO.lei(l, vit, j, valor); return; }
    registrar(msgs.join(' '), 'mau');
    msgs.forEach(t => UI.toast(t, 'mau'));
    UI.render(); Salvar.gravar();
  },
  _acoite(l, dados, msgs) {
    const d = U.rolar(dados).total;
    l.pv = Math.max(1, l.pv - d);
    l.exaustao = Math.min(5, (l.exaustao || 0) + 1);
    msgs.push(`${l.nome} leva as chibatadas: −${d} PV e exaustão ${l.exaustao}.`);
  },
  _marca(l, msgs) {
    l.dons = l.dons || [];
    if (!l.dons.includes('marca_ladrao')) l.dons.push('marca_ladrao');
    msgs.push(`${l.nome} carrega agora a marca de ladrão.`);
  },
  /* a lei do lugar (CULTURAS[reg].castigo): pena = mao | marca | multa | acoite | tronco | exilio | divida | forca */
  lei(l, vit, j, valor) {
    const loc = LOCAIS[G.local];
    const cult = typeof CULTURAS !== 'undefined' && CULTURAS[loc.reg] ? CULTURAS[loc.reg] : null;
    const c = (cult && cult.castigo) || { pena: 'multa', multa: 3 };
    const grave = valor >= BOLSO.pc(50);
    let pena = c.pena || 'multa';
    if (pena === 'forca' && !grave) pena = 'acoite';
    const msgs = [];
    BENS.moverPossivel(l, vit || H.grupo().find(x => x !== l) || l, j.bens);
    if (pena === 'multa' || pena === 'divida') {
      const mult = c.multa || 3;
      const r = BOLSO.cobrar(valor * mult, [l]);
      msgs.push(`A lei cobra ${mult} vezes o valor: ${l.nome} paga ${BOLSO.texto(valor * mult - r.falta)}${r.falta ? `; o resto (${BOLSO.texto(r.falta)}) vira dívida anotada no livro da cidade` : ''}.`);
      if (r.falta) { G.dividas = G.dividas || []; G.dividas.push({ de: l.id, para: '_lei:' + G.local, pc: r.falta, dia: G.dia }); if (pena === 'divida' || r.falta > BOLSO.pc(20)) FURTO._marca(l, msgs); }
    } else if (pena === 'acoite') FURTO._acoite(l, '3d6', msgs);
    else if (pena === 'mao' || pena === 'marca') { FURTO._marca(l, msgs); const d = U.rolar('1d6').total; l.pv = Math.max(1, l.pv - d); msgs.push(`O ferro em brasa custa ${d} PV.`); }
    else if (pena === 'tronco') { passarDias(1); l.exaustao = Math.min(5, (l.exaustao || 0) + 1); msgs.push(`${l.nome} passa um dia e uma noite no tronco da praça, com gente jogando o que tiver na mão (exaustão ${l.exaustao}).`); }
    else if (pena === 'exilio') { FURTO._marca(l, msgs); G.grupo = G.grupo.filter(id => id !== l.id); G.flags['exilio_' + loc.reg + '_' + l.id] = G.dia + 30; msgs.push(`${l.nome} é expulso de ${REGIOES[loc.reg].n} e fica para trás, nos limites.`); }
    else if (pena === 'forca') { FURTO.forca(l, valor); return; }
    if (c.furto) msgs.unshift(c.furto);
    registrar(msgs.join(' '), 'mau');
    UI.modal({ t: 'A lei', html: `${msgs.map(m => `<p>${U.esc(m)}</p>`).join('')}<div class="botoes"><button data-a="fechar_modal">Seguir em frente</button><button class="sec" data-a="fechar_modal">Cuspir no chão da praça</button></div>` });
    Salvar.gravar();
  },
  /* furto grave onde a lei enforca: o grupo ainda tem escolha */
  forca(l, valor) {
    const preco = Math.ceil(valor * 10 / 100);
    const nv = GER.nivelGrupo();
    const inim = [['guarda', Math.max(2, Math.min(6, nv))]].filter(([id]) => BEST[id]);
    const luta = inim.length ? inim : GER.encontroOrcado(LOCAIS[G.local].reg) || [];
    CENA.dinamica('_forca_' + U.uid(), {
      t: 'A forca da praça',
      nos: {
        ini: { txt: [`A lei daqui não tem paciência: ${l.nome} vai para a forca ao amanhecer, por um roubo de ${BOLSO.texto(valor)}. A corda já está pendurada, e o povo trouxe pão para assistir.`, 'Há três jeitos de a noite terminar.'],
          op: [
            { t: `Pagar o carrasco (${preco} po)`, se: { ouro: preco }, mostrar: `custa ${preco} po`, fx: [{ ouro: -preco }], ir: 'pago' },
            { t: 'Arrancar o condenado da forca', luta: { inim: luta, ok: 'fugiram', fuga: 'fugiram', orcado: true } },
            { t: 'Deixar a lei seguir', ir: 'enforcado' }
          ] },
        pago: { txt: 'O carrasco conta as moedas duas vezes e solta a corda. O povo vaia, porque perdeu o espetáculo.', op: [{ t: 'Sair da cidade antes que mudem de ideia', fx: [{ dom: 'marca_ladrao', em: 'ator' }], fim: true }, { t: 'Sair de cabeça erguida', fim: true }] },
        fugiram: { txt: `Corda cortada, guardas no chão, e ${l.nome} corre com o pescoço em carne viva. Esta cidade nunca mais vai abrir a porta para vocês.`, op: [{ t: 'Correr para o mato', fx: [{ rep: 'povo', v: -1 }], fim: true }, { t: 'Ir embora devagar, para mostrar que não têm medo', fx: [{ rep: 'povo', v: -2 }], fim: true }] },
        enforcado: { txt: `Ao amanhecer, ${l.nome} sobe os degraus. Ninguém do grupo olha para o outro.`, fx: [{ _int: 'enforcar', id: l.id }], op: [{ t: 'Rezar pela alma', fx: [{ trevas: -1, em: 'todos' }], fim: true }, { t: 'Virar as costas', fx: [{ trevas: 1, em: 'todos' }], fim: true }] }
      }
    }, { origem: 'chegada', escolhido: l.id, ator: l.id });
  }
};
INTERNOS.enforcar = f => { const h = H.porId(f.id); if (h && !h.morto) morrer(h, 'na forca'); return [{ k: 'mau', t: `${h ? h.nome : 'Alguém'} morreu na forca.` }]; };

/* ---------- Tesouro achado (masmorra, arredores): moedas de verdade, divididas ---------- */
const TESOURO = {
  dar(t, tier, rotulo) {
    const g = H.grupo();
    const m = BOLSO.saque(BOLSO.pc(t.ouro || 0), tier || 1);
    const msgs = [];
    if (BOLSO.contagem(m) && g.length) {
      BOLSO.dividirMoedas(m, g);
      G.estat.ouroGanho += t.ouro || 0;
      msgs.push({ k: 'bom', t: `${rotulo}: ${BOLSO.moedasTexto(m)}${g.length > 1 ? ', dividido entre todos' : ''}` });
    }
    for (const i of t.itens || []) { const q = darItem(i); if (q && SRD.itens[i]) msgs.push({ k: 'bom', t: `${SRD.itens[i].n} fica com ${q.nome}` }); }
    if (!msgs.length) msgs.push({ k: 'n', t: `${rotulo}: nada que valha a pena.` });
    return msgs;
  }
};

UI.posRender.push(() => BOLSOUI.aposRender());

/* ---------- Ações da interface ---------- */
Object.assign(ACOES2, {
  bol_pagador(v) { COBRAR.escolher(v); },
  bol_aba(v) { UI.bolsoSel = v; UI.render(); },
  bol_comer(v) {
    const h = H.porId(v);
    if (!tirarItem('racao', 1, h)) return;
    const tinha = h.fome > 0; h.fome = 0;
    UI.toast(tinha ? `${h.nome} come com as duas mãos.` : `${h.nome} come uma ração a mais. Hoje ninguém passa fome.`, 'bom');
    UI.render();
  },
  bol_dar_item(v) { const [hid] = v.split(':'); PEDIDO.form('dar', hid); },
  bol_form(v) { const [modo, hid] = v.split(':'); PEDIDO.form(modo, hid); },
  bol_form_alvo(v) { if (UI.bolsoForm) UI.bolsoForm.alvo = v; UI.render(); },
  bol_form_ok() { PEDIDO.confirmar(); },
  bol_ped_sim(v) { PEDIDO.aceitar(v); },
  bol_ped_nao(v) { PEDIDO.recusar(v); },
  bol_ped_retirar(v) { PEDIDO.retirar(v); },
  bol_cambio(v) { CAMBIO.abrir(v); },
  bol_cambio_ok(v) { CAMBIO.fazer(v); },
  bol_morto(v) { const [a, m, h] = v.split(':'); MOCHILA.morto(a, m, h); },
  bol_loja_heroi(v) { UI.lojaHeroi = v; UI.render(); },
  bol_pechinchar() { LOJA.pechinchar(); },
  comprar(v) { LOJA.comprar(v); },
  vender(v) { LOJA.vender(v); },
  loja_escuro(v) { LOJA.escuro(v); },
  loja_escuro_ok(v) { LOJA.escuroOk(v); },
  bol_saque(v) { SAQUE.escolher(v); },
  /* segunda saída do fim da luta (fuga, derrota, vitória sem saque) */
  cb_fim_op(v) {
    if (!G.combate) return;
    if (v === 'fingir') {
      const quem = H.grupo().slice().sort((a, b) => H.periciaBonus(b, 'enganacao') - H.periciaBonus(a, 'enganacao'))[0];
      const r = quem ? testeHeroi(quem, { per: 'enganacao', cd: 12, semInsp: 1 }) : { ok: false, texto: '' };
      if (r.ok) G.flags._semPerda = true;
      UI.toast(`${quem ? quem.nome : 'Ninguém'} prende a respiração. ${r.texto}: ${r.ok ? 'os saqueadores passam reto.' : 'alguém cutuca as costelas e ri.'}`, r.ok ? 'bom' : 'mau');
    } else if (v === 'esconder') {
      descansoCurto().forEach(m => UI.toast(m.t, m.k));
    } else UI.toast('Nada se mexe. Por enquanto.');
    BATALHA.sair();
  },
  bol_saque_decl(v) { SAQUE.declarar(v); },
  bol_furtar(v) { UI.modais = []; FURTO.abrir(v); },
  bol_furto_vit(v) { UI.furtoSel.vit = v || null; UI.render(); },
  bol_furto_ok(v) { FURTO.tentar(v); },
  bol_furto_sair() { UI.modais.pop(); UI.furtoSel = null; UI.render(); },
  bol_furto_devolver() { FURTO.devolverUltimo(); },
  bol_confessar(v) { FURTO.confessar(v); },
  bol_acusar(v) { FURTO.acusar(v); },
  bol_julgar(v) { FURTO.sentenca(v); },
  usar_fora(v) {
    const [hid, id, aid] = v.split(':');
    const h = H.porId(hid), al = H.porId(aid || hid);
    const it = SRD.itens[id];
    if (!h || !al || !it || !tirarItem(id, 1, h)) return;
    if (it.cura) { const c = temCond(al, 'faminto') ? 0 : U.rolar(it.cura).total; al.pv = Math.min(H.pvMax(al), Math.max(0, al.pv) + c); if (al.pv > 0) al.morte = { s: 0, f: 0 }; UI.toast(`${al === h ? h.nome + ' bebe' : h.nome + ' dá a ' + al.nome} ${it.n}: +${c} PV.`, 'bom'); }
    if (it.remove) { it.remove.forEach(c => tiraCond(al, c)); UI.toast(`${h.nome} usa ${it.n}${al !== h ? ' em ' + al.nome : ''}.`, 'bom'); }
    UI.render();
  }
});
