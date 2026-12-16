/* Crônicas de Vaelmor — classe homebrew: Necromante (parte 2: interface).
   Painel de vitória (Colher a Sombra), batismo, Procissão cheia, seção da ficha, lateral, ações de combate,
   o templo e o retrato escurecido das sombras. Regras em js/necromante.js.
   Toda escolha mostrada tem pelo menos duas opções. */
'use strict';

const NEC_UI = {
  _sug: null, _livres: [], _feito: false,
  esc: s => U.esc(s == null ? '' : s),
  primeiro: h => U.esc(String(h.nome || '').split(' ')[0]),
  estadoTxt: s => (s.campo ? 'na luta' : s.estado === 'caida' ? 'caída: volta no descanso longo' : s.pv < s.pvMax ? 'ferida' : 'pronta'),

  /* ganchos que dependem de módulos carregados depois deste (js/imagens.js) */
  tardio() {
    if (NEC_UI._feito) return;
    if (typeof IMAGEM === 'undefined' || typeof ACOES2 === 'undefined' || !ACOES2.monstro_ficha) return;
    NEC_UI._feito = true;
    const mon = IMAGEM.monstro;
    IMAGEM.monstro = function (id, tam, classe) {
      if (typeof id === 'string' && id.startsWith('nec:')) return mon.call(IMAGEM, id.slice(4), tam, ((classe || '') + ' nec-sombra').trim());
      return mon.apply(IMAGEM, arguments);
    };
    const mf = ACOES2.monstro_ficha;
    ACOES2.monstro_ficha = function (v) {
      if (typeof v === 'string' && v.startsWith('nec:')) return NEC_UI.fichaSombra(v.slice(4));
      return mf.apply(this, arguments);
    };
  },
  retrato(id, tam) { return typeof IMAGEM !== 'undefined' ? IMAGEM.monstro(id, tam || 'p', '') : ''; },

  /* ---------- painel de vitória ---------- */
  painelVitoria(st) {
    const hs = CB.heroisCB().filter(h => NEC.eNec(h) && !h.caiuMorto);
    if (!hs.length) return '';
    const partes = [];
    for (const h of hs) {
      const cands = NEC.candidatos(h);
      const nOk = cands.filter(x => x.ok).length;
      const pend = st.necPendente && st.necPendente.hid === h.id;
      const feitos = st.inim.filter(m => m.necQuem === h.id);
      let linha = '';
      if (pend) linha = `<div class="cb-botoes"><button data-a="nec_cheia" data-v="${h.id}">${NEC_UI.primeiro(h)}: decidir onde fica a sombra nova</button><button class="sec" data-a="nec_cap_soltar" data-v="${h.id}">Soltar a sombra nova</button></div>`;
      else if (nOk) linha = `<p><button class="sec" data-a="nec_colheita" data-v="${h.id}">Colher a Sombra · ${NEC_UI.primeiro(h)} (${nOk} corpo${nOk > 1 ? 's' : ''})</button></p>`;
      else if (cands.length && !feitos.length) linha = `<p class="mini">Nenhum destes mortos tem sombra que ${NEC_UI.primeiro(h)} possa colher.</p>`;
      const res = feitos.map(m => `${NEC_UI.esc(m.n)}: ${m.necColheita === 'colhida' ? 'colhida' : 'cinza'}`);
      if (linha || res.length) partes.push(`${linha}${res.length ? `<p class="mini">Colheita de ${NEC_UI.primeiro(h)}: ${res.join(' · ')}.</p>` : ''}`);
    }
    return partes.length ? `<div class="nec-vitoria">${partes.join('')}</div>` : '';
  },

  /* ---------- a colheita ---------- */
  abrirColheita(hid) {
    const h = H.porId(hid);
    if (!h) return;
    UI.modal({ t: `Colher a Sombra · ${h.nome}`, k: 'largo nec-colheita', html: () => NEC_UI.htmlColheita(hid) });
  },
  htmlColheita(hid) {
    const h = H.porId(hid);
    if (!h) return '<p>Ninguém para colher.</p><div class="botoes"><button data-a="nec_colheita_fim">Voltar</button><button class="sec" data-a="nec_colheita_fim">Seguir</button></div>';
    const cands = NEC.candidatos(h);
    const ops = cands.map(x => {
      const m = x.m;
      const rt = NEC_UI.retrato(m.id, 'p');
      if (x.ok) {
        const extra = [`ND ${x.nd}`, `CD ${x.cd}`, `você rola d20 ${U.sinal(x.bonus)}${x.vant ? ' com vantagem (foi derrubado por você ou pela Procissão)' : ''}`, x.gente ? 'colher gente custa mais trevas' : 'custa um pouco de trevas'];
        if (!x.cabe) extra.push('a Procissão está cheia: será preciso dispensar alguém');
        return `<button class="op trevas nec-corpo" data-a="nec_colher" data-v="${h.id}:${m.uid}">${rt}<b>Colher a sombra de ${NEC_UI.esc(m.n)}</b><span>${extra.join(' · ')}</span></button>`;
      }
      return `<div class="op bloq nec-corpo">${rt}<b>${NEC_UI.esc(m.n)}</b><span>${NEC_UI.esc(x.motivo || '')}</span></div>`;
    }).join('');
    return `<p class="nec-formula">"${NEC_UI.esc(NEC.FORMULA)}"</p>
      <p class="mini">Teto de ${NEC_UI.esc(h.nome)}: ND ${NEC.ndTxt(NEC.teto(h))}. Procissão: ${NEC.lista(h).length}/${NEC.guardaMax(h)} sombras, ND ${NEC.ndTxt(NEC.usado(h))} de ${NEC.ndTxt(NEC.orcamento(h))}. Uma tentativa por corpo; se falhar, vira cinza.</p>
      <div class="escolha-heroi">${ops}<button class="op sec" data-a="nec_colheita_fim"><b>Deixar os mortos em paz</b><span>voltar ao saque</span></button></div>`;
  },
  colher(hid, uid) {
    const h = H.porId(hid);
    if (!h || !G.combate) return;
    const fn = typeof LANCES !== 'undefined' && LANCES.capturar ? LANCES.capturar(NEC.colher) : NEC.colher;
    const r = fn.call(NEC, h, uid);
    const m = G.combate.inim.find(x => x.uid === uid);
    if (m && m.necColheita) m.necQuem = h.id;
    const restam = NEC.candidatos(h).some(x => x.ok);
    const topo = UI.modais[UI.modais.length - 1];
    if (!restam && topo && /nec-colheita/.test(topo.k || '')) UI.modais.pop();
    if (!r.ok) { UI.toast(r.texto, 'mau'); UI.render(); return r; }
    UI.toast(r.texto, 'trevas');
    for (const x of r.msgs || []) UI.toast(x.t, x.k);
    if (r.cabe) { NEC.guardar(h, r.s); NEC_UI.abrirNome(h.id, r.s.id, true); }
    else { G.combate.necPendente = { hid: h.id, s: r.s }; NEC_UI.abrirCheia(h.id); }
    UI.render();
    return r;
  },

  /* ---------- batismo ---------- */
  abrirNome(hid, sid, nova) {
    const h = H.porId(hid), s = h && NEC.sombra(h, sid);
    if (!s) return;
    NEC_UI._sug = s.nome;
    UI.modal({ t: nova ? 'Batizar a sombra' : `Outro nome para ${s.nome}`, travado: nova ? 1 : 0, k: 'nec-nome', html: () => {
      const b = BEST[s.base] || { n: '?' };
      return `<div class="nec-batismo">${NEC_UI.retrato('nec:' + s.base, 'm')}<div>
        <p>${nova ? `A sombra de ${NEC_UI.esc(b.n.toLowerCase())} espera um nome. Quem dá o nome segura a coleira.` : `Como ${NEC_UI.esc(h.nome)} chama esta sombra de ${NEC_UI.esc(b.n.toLowerCase())}?`}</p>
        <label>Nome<input id="nec_nome" maxlength="30" value="${NEC_UI.esc(NEC_UI._sug || s.nome)}" placeholder="${NEC_UI.esc(NEC_UI._sug || s.nome)}"></label>
        <p class="mini">Sombra de ${NEC_UI.esc(b.n)} · ND ${NEC_UI.esc(s.nd)} · ${s.pvMax} PV · ${s.escolta ? 'vai na escolta para a próxima luta' : 'fica guardada (a escolta está cheia)'}</p></div></div>
        <div class="botoes"><button data-a="nec_nome_ok" data-v="${hid}:${sid}">${nova ? 'Batizar' : 'Salvar o nome'}</button><button class="sec" data-a="nec_nome_outro" data-v="${hid}:${sid}">Sortear outro nome</button></div>`;
    } });
  },
  /* ---------- Procissão cheia ---------- */
  abrirCheia(hid) {
    NEC_UI._livres = [];
    UI.modal({ t: 'A Procissão está cheia', travado: 1, k: 'largo nec-cheia', html: () => NEC_UI.htmlCheia(hid) });
  },
  htmlCheia(hid) {
    const h = H.porId(hid);
    const p = G.combate && G.combate.necPendente;
    if (!h || !p || p.hid !== hid) return '<p>Nada a decidir.</p><div class="botoes"><button data-a="fechar_modal">Voltar</button><button class="sec" data-a="fechar_modal">Seguir</button></div>';
    const s = p.s;
    const cabe = NEC.cabeGuardar(h, s, NEC_UI._livres);
    const lista = NEC.lista(h).map(x => `<button class="chip${NEC_UI._livres.includes(x.id) ? ' sel' : ''}" data-a="nec_cap_t" data-v="${x.id}">${NEC_UI.esc(x.nome)} <small>ND ${NEC_UI.esc(x.nd)} · ${x.pv}/${x.pvMax} PV</small></button>`).join('');
    return `<p>A sombra nova (${NEC_UI.esc((BEST[s.base] || {}).n || '?')}, ND ${NEC_UI.esc(s.nd)}) não cabe: a Procissão de ${NEC_UI.esc(h.nome)} carrega ND ${NEC.ndTxt(NEC.usado(h))} de ${NEC.ndTxt(NEC.orcamento(h))}, com ${NEC.lista(h).length} de ${NEC.guardaMax(h)} sombras.</p>
      <p class="mini">Marque quem deita para sempre e abre lugar, ou solte a nova.</p>
      <div class="chips">${lista}</div>
      <div class="botoes"><button data-a="nec_cap_ok" data-v="${hid}" ${cabe ? '' : 'disabled'}>Dispensar as marcadas e guardar a nova</button><button class="sec" data-a="nec_cap_soltar" data-v="${hid}">Soltar a nova: ela deita e não anda mais</button></div>`;
  },

  /* ---------- ficha ---------- */
  secaoFicha(h, op) {
    const previa = op && op.previa;
    const lista = NEC.lista(h);
    const rec = [];
    if (h.nivel >= 6) rec.push(`Passo da Sombra <b>${(h.rec && h.rec.passo) || 0}/1</b>`);
    if (h.nivel >= 10) rec.push(`Cortejo <b>${(h.rec && h.rec.cortejo) || 0}/1</b>`);
    const mort = (h.nivel >= 3 && !previa ? `<div class="chips"><button class="chip${h.necMortalha !== false ? ' sel' : ''}" data-a="nec_mortalha" data-v="${h.id}:1">Mortalha ligada</button><button class="chip${h.necMortalha === false ? ' sel' : ''}" data-a="nec_mortalha" data-v="${h.id}:0">Mortalha desligada</button></div>` : '')
      + (previa ? '' : `<div class="chips"><button class="chip${h.necSozinhas ? '' : ' sel'}" data-a="nec_modo" data-v="${h.id}:0" title="No turno de cada sombra, você escolhe o que ela faz.">Você dá as ordens às sombras</button><button class="chip${h.necSozinhas ? ' sel' : ''}" data-a="nec_modo" data-v="${h.id}:1" title="As sombras agem sozinhas, mais rápido.">Sombras agem sozinhas</button></div>`);
    const emLuta = !!(G && G.combate && !G.combate.fim);
    const itens = lista.map(s => {
      const b = BEST[s.base] || { n: '?' };
      const bts = previa ? '' : `<div class="chips"><button class="chip${s.escolta ? ' sel' : ''}" data-a="nec_escolta" data-v="${h.id}:${s.id}:1">Leva para a luta</button><button class="chip${s.escolta ? '' : ' sel'}" data-a="nec_escolta" data-v="${h.id}:${s.id}:0">Fica guardada</button>
        <button class="mini-btn sec" data-a="nec_renomear" data-v="${h.id}:${s.id}">renomear</button>${s.campo || emLuta ? '' : `<button class="mini-btn sec" data-a="nec_dispensar" data-v="${h.id}:${s.id}">dispensar</button>`}</div>`;
      return `<li class="${s.estado === 'caida' ? 'caida' : ''}">${NEC_UI.retrato('nec:' + s.base, 'p')}<div><b>${NEC_UI.esc(s.nome)}</b> <small>sombra de ${NEC_UI.esc(b.n.toLowerCase())} · ND ${NEC_UI.esc(s.nd)} · PV ${s.pv}/${s.pvMax} · ${NEC_UI.estadoTxt(s)}${s.abates ? ` · ${s.abates} abate${s.abates > 1 ? 's' : ''}` : ''}</small>${bts}</div></li>`;
    }).join('');
    return `<section class="nec-ficha"><h4>A Procissão</h4>
      <p class="mini">Teto da colheita: ND ${NEC.ndTxt(NEC.teto(h))} · guarda ${lista.length}/${NEC.guardaMax(h)} sombras, ND ${NEC.ndTxt(NEC.usado(h))} de ${NEC.ndTxt(NEC.orcamento(h))} · em campo até ${NEC.campoMax(h)}, com ND somado até ${NEC.ndTxt(NEC.teto(h))} · cinza na alma ${h.necCinza || 0}/3</p>
      ${rec.length ? `<p class="mini">${rec.join(' · ')}</p>` : ''}${mort}
      ${lista.length ? `<ul class="nec-lista">${itens}</ul>` : `<p class="mini">Ninguém anda atrás de ${NEC_UI.esc(h.nome)} ainda. Vença uma luta e colha uma sombra.</p>`}
      <p class="nec-formula">"${NEC_UI.esc(NEC.FORMULA)}"</p></section>`;
  },
  abrirDispensar(hid, sid) {
    const h = H.porId(hid), s = h && NEC.sombra(h, sid);
    if (!s) return;
    UI.modal({ t: `Dispensar ${s.nome}?`, html: `<p>${NEC_UI.esc(s.nome)} deita onde está e não anda mais. Libera ND ${NEC_UI.esc(s.nd)} na Procissão de ${NEC_UI.esc(h.nome)}. Não dá para desfazer.</p>
      <div class="botoes"><button data-a="nec_dispensar_ok" data-v="${hid}:${sid}">Dispensar ${NEC_UI.esc(s.nome)}</button><button class="sec" data-a="fechar_modal">Manter na Procissão</button></div>` });
  },

  /* ---------- lateral ---------- */
  lateral() {
    if (!G) return '';
    return NEC.necros().filter(h => NEC.lista(h).length).map(h => `<h4 class="lat-tit">Procissão de ${NEC_UI.primeiro(h)}</h4>${NEC.lista(h).map(s => `<div class="npc-mini nec-mini${s.estado === 'caida' ? ' caida' : ''}" title="Sombra de ${NEC_UI.esc((BEST[s.base] || { n: '?' }).n)} · ${NEC_UI.estadoTxt(s)}">${s.escolta ? '◆ ' : ''}${NEC_UI.esc(s.nome)} <small>${s.pv}/${s.pvMax}</small></div>`).join('')}`).join('');
  },

  /* ---------- combate ---------- */
  /* o painel do turno de uma sombra: os comandos dela, para o jogador dono da necromante */
  painelSombra(h, m) {
    const sel = UI.cbSel;
    const nome = NEC_UI.esc(m ? m.n : 'A sombra');
    const de = `sombra de ${NEC_UI.esc(h.nome)}`;
    const jog = h.jogador ? ` <span class="mini">(${NEC_UI.esc(h.jogador)})</span>` : '';
    if (!m || !NEC.vezValida(m)) {
      return `<div class="cb-painel nec-vez"><p class="cb-vez">Turno de <b>${nome}</b> (${de})${jog}</p><p class="mini">A sombra saiu da luta antes de agir.</p>
        <div class="cb-botoes"><button data-a="cb_acao" data-v="fim" data-foco>Seguir</button><button class="sec" data-a="ficha" data-v="${h.id}">Ver a ficha de ${NEC_UI.primeiro(h)}</button></div></div>`;
    }
    if (sel) {
      const n = sel.escolhidos.length;
      const msg = { inimigo: 'Escolha um inimigo.', aliado: 'Escolha um aliado.', varios_inim: `Escolha até ${sel.max} inimigos (${n}).`, varios_ali: `Escolha até ${sel.max} aliados (${n}).` }[sel.precisa] || '';
      return `<div class="cb-painel nec-vez"><p class="cb-vez">Turno de <b>${nome}</b> (${de}): ${NEC_UI.esc(sel.rotulo)}. ${msg}</p>
        <div class="cb-botoes">${String(sel.precisa).startsWith('varios') ? `<button data-a="cb_confirmar" ${n ? '' : 'disabled'}>Confirmar</button>` : ''}<button class="sec" data-a="cb_cancelar">Cancelar</button></div></div>`;
    }
    const acoes = CB.acoes(h);
    const grupos = { atk: 'Atacar', hab: 'Habilidades da sombra', def: 'Defesa', fim: '' };
    const blocos = Object.entries(grupos).map(([g, n]) => {
      const xs = acoes.filter(a => a.grupo === g);
      if (!xs.length) return '';
      return `<div class="cb-grupo">${n ? `<h4>${n}</h4>` : ''}${xs.map(a => `<button class="${a.id === 'fim' ? 'sec' : ''}" data-a="cb_acao" data-v="${a.id}" title="${NEC_UI.esc(a.desc || '')}">${NEC_UI.esc(a.n)}${a.custo ? `<small>${a.custo}</small>` : ''}</button>`).join('')}</div>`;
    }).join('');
    const al = NEC.apontado(h);
    const info = [NEC_UI.esc(m.sombraDe || ''), `CA ${CB.caDe(m)}`, `PV ${Math.max(0, m.pv)}/${m.pvMax}`];
    if (al) info.push(`apontada para ${NEC_UI.esc(al.n)}`);
    for (const a of NEC.semFolego(m)) info.push(`${NEC_UI.esc(a.n)}: sem fôlego`);
    return `<div class="cb-painel nec-vez"><p class="cb-vez">Turno de <b>${nome}</b> (${de})${jog} <span class="rec on">Ação</span></p>
      <div class="nec-vez-quem">${NEC_UI.retrato(m.id, 'p')}<span class="mini">${info.join(' · ')}</span></div>
      <div class="cb-acoes">${blocos}</div>
      <div class="chips nec-modo"><button class="chip sel" data-a="nec_modo" data-v="${h.id}:0">${NEC_UI.primeiro(h)} dá as ordens</button><button class="chip" data-a="nec_modo" data-v="${h.id}:1">Sombras agem sozinhas</button></div></div>`;
  },
  menuCombate(h, id) {
    if (!h) return;
    const ops = id === 'nec_chamar'
      ? NEC.chamaveis(h).map(s => `<button class="op" data-a="nec_cb" data-v="chamar:${s.id}"><b>Chamar ${NEC_UI.esc(s.nome)}</b><span>sombra de ${NEC_UI.esc((BEST[s.base] || { n: '?' }).n.toLowerCase())} · ND ${NEC_UI.esc(s.nd)} · ${s.pv}/${s.pvMax} PV</span></button>`)
      : NEC.emCampo(h).map(m => `<button class="op" data-a="nec_cb" data-v="passo:${m.uid}"><b>Trocar de lugar com ${NEC_UI.esc(m.n)}</b><span>${m.pv}/${m.pvMax} PV</span></button>`);
    if (!ops.length) { UI.toast('Nenhuma sombra para isso agora.', 'mau'); return; }
    UI.modal({ t: id === 'nec_chamar' ? 'Chamar a Sombra' : 'Passo da Sombra', html: `<div class="escolha-heroi">${ops.join('')}<button class="op sec" data-a="fechar_modal"><b>Cancelar</b><span>fazer outra coisa</span></button></div>` });
  },
  fichaSombra(base) {
    const b = BEST[base];
    if (!b) return;
    const dona = NEC.necros()[0] || { nivel: 1 };
    const pvMax = NEC.pvSombra(b, NEC.necros()[0]);
    const m = NEC.fichaCombate(dona, { id: 'x', base, nome: 'Sombra de ' + b.n, pvMax, pv: pvMax, nd: b.nd });
    const atk = m.ac.map(a => `<li><b>${NEC_UI.esc(a.n)}</b> ${a.a !== undefined ? U.sinal(a.a) + ' para acertar' : ''}${a.sv ? `salvaguarda de ${SRD.ab[a.sv]} CD ${a.cd}` : ''}${a.d ? ` · ${a.d} ${SRD.dano[a.t] || ''} (× ${String(Math.round(m.dmgF * 100) / 100).replace('.', ',')})` : ''}${a.rec ? ' · recarga' : ''}</li>`).join('');
    const lista = (t, xs) => (xs && xs.length ? `<p class="mini">${t}: ${xs.map(x => SRD.dano[x] || x).join(', ')}</p>` : '');
    UI.modal({ t: `Sombra de ${b.n}`, k: 'largo', html: () => `<div class="ficha-monstro">${NEC_UI.retrato('nec:' + base, 'g')}<div>
      <p><b>Sombra de ${NEC_UI.esc(b.n)}</b> · morta-viva da Procissão · colhida com ND ${NEC_UI.esc(b.nd)}</p>
      <p>CA ${m.ca} · PV máximos ${pvMax} (${Math.round(NEC.fatores(b.nd).pv * 100)}% de quem foi) · bate com ${Math.round(NEC.fatores(b.nd).dano * 100)}% da força</p>
      <ul class="lista-ficha texto">${atk}</ul>${lista('Vulnerável', m.vul)}${lista('Resistente', m.res)}${lista('Imune', m.imu)}
      <p class="mini">Não regenera, não cura, não chama ninguém, e os poderes de recarga entram na luta gastos. Curas comuns fecham só metade nela. Se cair, volta no descanso longo; se a luz radiante a derrubar, se desfaz de vez.</p></div></div>
      <div class="botoes"><button class="sec" data-a="fechar_modal">Voltar à luta</button><button class="sec" data-a="nec_ficha_viva" data-v="${base}">Ver quem ela foi em vida</button></div>` });
  },

  /* ---------- templo ---------- */
  avisoTemplo(nec) {
    const nomes = U.lista(nec.map(h => h.nome));
    return `<p class="nec-aviso">As irmãs param a reza quando ${NEC_UI.esc(nomes)} entra. Uma delas risca no ar o sinal dos pregos. Atendem, mas não olham para o que vem atrás.</p>
      <div class="menu-lista"><button data-a="nec_templo">Pedir que preguem uma sombra<span>As irmãs devolvem à terra uma sombra da Procissão. Gente devolvida alivia a alma: −1 de trevas.</span></button></div>`;
  },
  abrirTemplo() {
    const ops = [];
    for (const h of NEC.necros()) for (const s of NEC.lista(h)) if (!s.campo) ops.push(`<button class="op" data-a="nec_templo_ok" data-v="${h.id}:${s.id}"><b>Pregar ${NEC_UI.esc(s.nome)}</b><span>da Procissão de ${NEC_UI.esc(h.nome)} · sombra de ${NEC_UI.esc((BEST[s.base] || { n: '?' }).n.toLowerCase())}${NEC.GENTE.includes(s.tipo) ? ' · gente: −1 de trevas' : ''}</span></button>`);
    if (!ops.length) { UI.toast('Não há sombra para entregar.', 'mau'); return; }
    UI.modal({ t: 'Os pregos das irmãs', html: `<p>Uma irmã velha traz o martelo e três pregos de ferro frio. "Diga qual. A gente faz o resto."</p><div class="escolha-heroi">${ops.join('')}<button class="op sec" data-a="fechar_modal"><b>Voltar</b><span>ninguém deita hoje</span></button></div>` });
  },

  css() {
    if (typeof document === 'undefined' || !document.createElement || !document.head || NEC_UI._css) return;
    NEC_UI._css = true;
    const s = document.createElement('style');
    s.textContent = `
.retrato.nec-sombra img{filter:grayscale(1) brightness(.5) contrast(1.4) sepia(.3) hue-rotate(205deg) drop-shadow(0 0 4px rgba(120,90,170,.6))}
.retrato.nec-sombra{opacity:.92}
.nec-ficha .nec-lista{list-style:none;padding:0;margin:.4em 0}
.nec-ficha .nec-lista li{display:flex;gap:10px;align-items:flex-start;margin:6px 0;border-left:2px solid var(--trevas,#6b4f8a);padding-left:8px}
.nec-ficha .nec-lista li.caida{opacity:.6}
.nec-ficha .retrato img,.nec-corpo .retrato img{width:44px;height:55px;object-fit:cover;display:block}
.nec-corpo .retrato{float:left;margin:0 10px 0 0}
.nec-mini.caida{opacity:.5;text-decoration:line-through}
.nec-vitoria{margin:4px 0 10px;border-left:3px solid var(--trevas,#6b4f8a);padding-left:10px}
.nec-formula{font-style:italic;opacity:.85}
.nec-batismo{display:flex;gap:14px;align-items:flex-start}
.nec-batismo .retrato img{width:96px;height:120px;object-fit:cover;display:block}
.nec-aviso{font-style:italic;border-left:3px solid var(--trevas,#6b4f8a);padding-left:10px}
.cb-painel.nec-vez{border-left:3px solid var(--trevas,#6b4f8a);background:linear-gradient(90deg,rgba(107,79,138,.16),transparent 60%)}
.nec-vez-quem{display:flex;gap:10px;align-items:center;margin:2px 0 6px}
.nec-vez-quem .retrato img{width:40px;height:50px;object-fit:cover;display:block}
.nec-modo{margin-top:6px}
`;
    document.head.appendChild(s);
  }
};

/* ---------- ganchos de interface (cada um chama a versão anterior) ---------- */
(function () {
  if (typeof SAQUE !== 'undefined' && SAQUE.html) {
    const html = SAQUE.html;
    SAQUE.html = function (st) {
      const base = html.apply(this, arguments);
      try { return NEC_UI.painelVitoria(st) + base; } catch (e) { console.error(e); return base; }
    };
  }
  if (typeof CBUI !== 'undefined') {
    const cbHtml = CBUI.html;
    CBUI.html = function () { NEC_UI.tardio(); return cbHtml.apply(this, arguments); };
    /* no turno de uma sombra, o painel mostra os comandos dela */
    const painel = CBUI.painel;
    CBUI.painel = function (h) {
      try { if (NEC.vezPendente() && h && CB.st.aguardando === h.id) return NEC_UI.painelSombra(h, NEC.vezSombra()); } catch (e) { console.error(e); }
      return painel.apply(this, arguments);
    };
    const acao = CBUI.acao;
    CBUI.acao = function (id) {
      if (id === 'nec_chamar' || id === 'nec_passo') {
        const h = H.porId(G.combate && G.combate.aguardando);
        const lista = CB.acoes(h);
        if (!lista.some(a => a.id === id)) return undefined;
        return NEC_UI.menuCombate(h, id);
      }
      return acao.apply(this, arguments);
    };
  }
  if (typeof FICHA !== 'undefined' && FICHA.html) {
    const fh = FICHA.html;
    FICHA.html = function (h, op) {
      const corpo = fh.apply(this, arguments);
      if (!h || h.classe !== NEC.ID) return corpo;
      try {
        NEC_UI.tardio();
        const sec = NEC_UI.secaoFicha(h, op || {});
        const marca = '<section><h4>Características de classe</h4>';
        return corpo.includes(marca) ? corpo.replace(marca, sec + marca) : corpo.replace(/<\/div>\s*$/, sec + '</div>');
      } catch (e) { console.error(e); return corpo; }
    };
  }
  if (typeof UI !== 'undefined' && UI.htmlHerois) {
    const lat = UI.htmlHerois;
    UI.htmlHerois = function () {
      const base = lat.apply(this, arguments);
      try {
        const extra = NEC_UI.lateral();
        if (!extra) return base;
        const i = ['<h4 class="lat-tit">Em outro lugar', '<h4 class="lat-tit">Os que se foram'].map(m => base.indexOf(m)).filter(x => x >= 0).sort((a, b) => a - b)[0];
        return i === undefined ? base + extra : base.slice(0, i) + extra + base.slice(i);
      } catch (e) { console.error(e); return base; }
    };
  }
  if (typeof SERV !== 'undefined' && SERV.templo) {
    const tpl = SERV.templo;
    SERV.templo = function () {
      const r = tpl.apply(this, arguments);
      try {
        const nec = NEC.necros().filter(h => NEC.lista(h).length);
        const m = UI.modais[UI.modais.length - 1];
        if (nec.length && m && /^Templo/.test(m.t || '') && !m._nec) {
          const orig = m.html;
          m._nec = 1;
          m.html = () => NEC_UI.avisoTemplo(nec) + (typeof orig === 'function' ? orig() : orig);
          UI.render();
        }
      } catch (e) { console.error(e); }
      return r;
    };
  }
  NEC_UI.css();
  if (typeof document !== 'undefined' && document.readyState === 'loading' && document.addEventListener) document.addEventListener('DOMContentLoaded', () => NEC_UI.tardio());
  else NEC_UI.tardio();
})();

/* ---------- ações ---------- */
if (typeof ACOES2 !== 'undefined') {
  const par = v => String(v || '').split(':');
  Object.assign(ACOES2, {
    nec_colheita(v) { NEC_UI.abrirColheita(v); },
    nec_colheita_fim() { const t = UI.modais[UI.modais.length - 1]; if (t && /nec-colheita/.test(t.k || '')) UI.modais.pop(); UI.render(); },
    nec_colher(v) { const [hid, uid] = par(v); NEC_UI.colher(hid, uid); },
    nec_nome_ok(v) {
      const [hid, sid] = par(v);
      const h = H.porId(hid);
      const el = typeof document !== 'undefined' && document.getElementById ? document.getElementById('nec_nome') : null;
      const txt = (el && el.value) || NEC_UI._sug || '';
      if (h) NEC.renomear(h, sid, txt);
      const s = h && NEC.sombra(h, sid);
      UI.modais.pop();
      if (s) { UI.toast(`${s.nome} anda atrás de ${h.nome}.`, 'trevas'); registrar(`${h.nome} chamou a sombra nova de ${s.nome}.`, 'n'); }
      Salvar.gravar();
      UI.render();
    },
    nec_nome_outro(v) { const [hid, sid] = par(v); const h = H.porId(hid), s = h && NEC.sombra(h, sid); if (s) NEC_UI._sug = NEC.sugerirNome(BEST[s.base], h); UI.render(); },
    nec_cheia(v) { NEC_UI.abrirCheia(v); },
    nec_cap_t(v) { const l = NEC_UI._livres; const i = l.indexOf(v); if (i >= 0) l.splice(i, 1); else l.push(v); UI.render(); },
    nec_cap_ok(v) {
      const h = H.porId(v), p = G.combate && G.combate.necPendente;
      if (!h || !p || p.hid !== v || !NEC.cabeGuardar(h, p.s, NEC_UI._livres)) return;
      NEC.guardar(h, p.s, NEC_UI._livres.slice());
      delete G.combate.necPendente;
      NEC_UI._livres = [];
      const t = UI.modais[UI.modais.length - 1];
      if (t && /nec-cheia/.test(t.k || '')) UI.modais.pop();
      NEC_UI.abrirNome(h.id, p.s.id, true);
      UI.render();
    },
    nec_cap_soltar(v) {
      const h = H.porId(v), p = G.combate && G.combate.necPendente;
      if (p && p.hid === v) { delete G.combate.necPendente; CB.st = G.combate; CB.log(`${h ? h.nome : 'A necromante'} solta a sombra nova. Ela deita no chão e não anda mais.`, 'sis'); }
      NEC_UI._livres = [];
      const t = UI.modais[UI.modais.length - 1];
      if (t && /nec-cheia/.test(t.k || '')) UI.modais.pop();
      UI.render();
    },
    nec_escolta(v) {
      const [hid, sid, q] = par(v);
      const h = H.porId(hid);
      if (!h) return;
      if (!NEC.alternarEscolta(h, sid, q === '1')) UI.toast(`Não cabe na escolta: em campo, até ${NEC.campoMax(h)} sombra${NEC.campoMax(h) > 1 ? 's' : ''} com ND somado até ${NEC.ndTxt(NEC.teto(h))}.`, 'mau');
      UI.render();
    },
    nec_renomear(v) { const [hid, sid] = par(v); NEC_UI.abrirNome(hid, sid, false); },
    nec_dispensar(v) { const [hid, sid] = par(v); NEC_UI.abrirDispensar(hid, sid); },
    nec_dispensar_ok(v) { const [hid, sid] = par(v); const h = H.porId(hid); const s = h && NEC.dispensar(h, sid); UI.modais.pop(); if (s) UI.toast(`${s.nome} deita e não anda mais.`); Salvar.gravar(); UI.render(); },
    nec_mortalha(v) { const [hid, q] = par(v); const h = H.porId(hid); if (h) h.necMortalha = q === '1'; UI.render(); },
    /* "Sombras agem sozinhas" (1) ou o jogador dá as ordens (0); no meio do turno de uma sombra, a IA faz esse turno */
    nec_modo(v) {
      const [hid, q] = par(v);
      const h = H.porId(hid);
      if (!h) return;
      if (G && G.combate) CB.st = G.combate;
      NEC.modo(h, q === '1');
      UI.cbSel = null;
      UI.toast(q === '1' ? `As sombras de ${h.nome} agem sozinhas.` : `${h.nome} dá as ordens às sombras.`);
      UI.render();
    },
    nec_cb(v) {
      const [k, x] = par(v);
      UI.modais.pop();
      if (k === 'chamar') BATALHA.executar({ id: 'nec_chamar', opc: { sid: x } });
      else if (k === 'passo') BATALHA.executar({ id: 'nec_passo', opc: { uid: x } });
      else UI.render();
    },
    nec_ficha_viva(v) { UI.modais.pop(); const b = BEST[v]; if (!b) return UI.render(); UI.modal({ t: b.n, k: 'largo', html: () => `<div class="ficha-monstro">${NEC_UI.retrato(v, 'g')}${typeof IMAGEM !== 'undefined' ? IMAGEM.bloco(v) : ''}</div><div class="botoes"><button class="sec" data-a="fechar_modal">Voltar</button><button class="sec" data-a="monstro_ficha" data-v="nec:${v}">Ver a sombra</button></div>` }); },
    nec_templo() { NEC_UI.abrirTemplo(); },
    nec_templo_ok(v) {
      const [hid, sid] = par(v);
      const h = H.porId(hid);
      const s = h && NEC.dispensar(h, sid, 'no templo, pelas mãos das irmãs');
      UI.modais.pop();
      if (!s) return UI.render();
      const fx = NEC.GENTE.includes(s.tipo) ? [{ trevas: -1 }] : [];
      if (s.tipo === 'humanoide') fx.push({ rep: 'igreja', v: 1 });
      UI.toast(`As irmãs pregam os tornozelos de ${s.nome}. A sombra deita e fica.`, 'bom');
      for (const m of fx.length ? aplicarEfeitos(fx, { ator: h.id }) : []) UI.toast(m.t, m.k);
      Salvar.gravar();
      UI.render();
    }
  });
}
