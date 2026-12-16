/* Crônicas de Vaelmor — mapa, combate, ficha, nível, mochila, loja, Limiar e finais. */
'use strict';

/* o mapa mora em js/mapa.js */

/* ---------- Combate: fluxo ---------- */
const BATALHA = {
  iniciar(def) {
    if (!H.ativos().length) { RESGATE.levantar(); }
    CB.iniciar(def);
    UI.cbSel = null;
    UI.render();
  },
  executar(acao) {
    const h = H.porId(G.combate.aguardando);
    if (!h) return;
    CB.executar(h, acao);
    UI.cbSel = null;
    if (UI.cbOpc) { delete UI.cbOpc.destruicao; delete UI.cbOpc.atordoante; }
    if (G.combate && G.combate.aguardando !== h.id) UI.cbOpc = {};
    UI.render();
  },
  sair() {
    const st = G.combate;
    const res = st.fim;
    const caidos = (st.caidos || []).slice();
    G.combate = null; CB.st = null; UI.cbSel = null;
    LIMIAR.resolver(caidos, () => {
      if (!H.todos().length) return FINAL.todosMortos();
      if (!H.grupo().length) {
        const outro = H.todos()[0];
        UI.toast('Ninguém do grupo sobreviveu. A crônica segue com quem ficou para trás.', 'mau');
        return GRUPO.assumir(outro.local);
      }
      if (G.cena) return CENA.aposCombate(res);
      UI.render();
    });
  }
};

const LIMIAR = {
  resolver(ids, depois) {
    const fila = ids.map(H.porId).filter(Boolean);
    const proximo = () => {
      const h = fila.shift();
      if (!h) { UI.modais = []; Salvar.gravar(); return depois(); }
      if (G.dificuldade === 'implacavel' || h.limiar) { morrer(h, 'em combate'); UI.modal({ t: 'Morto', travado: 1, html: `<p>${U.esc(h.nome)} não se levanta mais. ${h.limiar ? 'O Limiar já recusou devolvê-l' + H.genero(h, 'o') + ' uma vez. Não há segunda chance.' : 'Neste mundo, nem a Morte quebrada abre exceção para quem joga Implacável.'}</p><p class="mini">${SRD.classes[h.classe].n} de nível ${h.nivel}, ${Math.floor(G.dia)}º dia da crônica.</p><div class="botoes"><button data-a="limiar_seguir">Seguir</button></div>` }); LIMIAR._prox = proximo; return; }
      LIMIAR._h = h; LIMIAR._prox = proximo;
      UI.modal({ t: 'O Limiar', travado: 1, k: 'limiar', html: `<p>${U.esc(h.nome)} morre. Depois, o frio. Depois, uma porta que não fecha direito.</p>
        <p>Do outro lado não há luz nem paz. Há vozes, muitas, que não concordam entre si, e uma fresta por onde ainda dá para voltar. Quem volta pelo Limiar volta marcado. Algo do outro lado aprende o seu nome.</p>
        <div class="botoes"><button data-a="limiar_voltar">Voltar pelo Limiar</button><button class="sec" data-a="limiar_partir">Deixar ${U.esc(h.nome)} partir</button></div>
        <p class="mini">Voltar: ${U.esc(h.nome)} levanta com 1 PV, ganha a Marca do Limiar e +2 de trevas. Na próxima morte, não haverá volta. Partir: morte permanente.</p>` });
    };
    proximo();
  }
};

/* ---------- Combate: tela ---------- */
const CBUI = {
  /* registro do combate; com dados 3D tocando, as linhas aparecem quando os dados delas assentam */
  htmlLog(st) {
    const lim = typeof LANCES !== 'undefined' ? LANCES.limite() : null;
    const vis = lim != null ? st.log.slice(0, lim) : st.log;
    return vis.slice(-60).map(l => `<li class="${l.k}">${U.esc(l.t)}</li>`).join('');
  },
  html() {
    const st = G.combate;
    if (!st) return '';
    CB.st = st;
    const atual = CB.atual();
    const vez = st.aguardando ? H.porId(st.aguardando) : null;
    const sel = UI.cbSel;
    const alvoTipo = sel && sel.precisa;
    const ordem = st.ordem.map((r, i) => { const e = CB.porRef(r); if (!e) return ''; const morto = CB.eHeroi(e) ? e.caiuMorto : e.pv <= 0; return `<li class="${i === st.idx ? 'agora' : ''}${morto ? ' morto' : ''}${CB.lado(e) === 'grupo' ? ' nosso' : ''}">${U.esc(CB.nome(e))}</li>`; }).join('');
    const cardM = m => {
      const pct = U.clamp(m.pv / m.pvMax * 100, 0, 100);
      const clic = (alvoTipo === 'inimigo' || alvoTipo === 'varios_inim') && m.lado === 'inim' && m.pv > 0;
      const clicAl = (alvoTipo === 'aliado' || alvoTipo === 'varios_ali') && m.lado === 'alia' && m.pv > 0;
      const escolhido = sel && sel.escolhidos.includes(m.uid);
      return `<${clic || clicAl ? 'button' : 'div'} class="cbc${m.pv <= 0 ? ' morto' : ''}${m.chefe ? ' chefe' : ''}${clic || clicAl ? ' alvo' : ''}${escolhido ? ' escolhido' : ''}${atual === m ? ' agora' : ''}" ${clic || clicAl ? `data-a="cb_alvo" data-v="${m.uid}"` : ''}>
        ${typeof IMAGEM !== 'undefined' ? IMAGEM.monstro(m.id, 'p', m.chefe ? 'chefe' : '') : ''}<b>${U.esc(m.n)}</b>${!clic && !clicAl && typeof IMAGEM !== 'undefined' ? `<span class="mini-btn sec mon-info" data-a="monstro_ficha" data-v="${m.id}" role="button" tabindex="0">ficha</span>` : ''}<span class="mini">CA ${CB.caDe(m)}${m.chefe ? ' · chefe' : ''}</span>
        <span class="barra pv inim"><i style="width:${pct}%"></i><b>${Math.max(0, m.pv)}/${m.pvMax}</b></span>
        <span class="hm-tags">${CB.conds(m).map(c => `<i class="cond" title="${U.esc(SRD.cond[c.id] ? SRD.cond[c.id].d : '')}">${SRD.cond[c.id] ? SRD.cond[c.id].n : c.id}</i>`).join('')}</span></${clic || clicAl ? 'button' : 'div'}>`;
    };
    const cardH = h => {
      const max = H.pvMax(h);
      const clic = (alvoTipo === 'aliado' || alvoTipo === 'varios_ali') && CB.vivo(h) && (sel.permiteCaido || h.pv > 0) || (alvoTipo === 'caido' && h.pv <= 0 && !h.caiuMorto) || (alvoTipo === 'morto' && h.caiuMorto);
      const escolhido = sel && sel.escolhidos.includes(h.id);
      const forma = h.forma ? `<span class="mini">${h.forma.n}: ${h.forma.pv}/${h.forma.pvMax}</span>` : '';
      return `<${clic ? 'button' : 'div'} class="cbc heroi${h.pv <= 0 ? ' caido' : ''}${h.caiuMorto ? ' morto' : ''}${clic ? ' alvo' : ''}${escolhido ? ' escolhido' : ''}${atual === h ? ' agora' : ''}" ${clic ? `data-a="cb_alvo" data-v="${h.id}"` : ''}>
        ${h.imagem ? `<img class="hm-img" src="${h.imagem}" alt="">` : typeof PALCO !== 'undefined' ? PALCO.miniHeroi(h) : ''}<b>${U.esc(h.nome)}</b><span class="mini">${SRD.classes[h.classe].n} ${h.nivel} · CA ${CB.caDe(h)} · ${h.pos === 'frente' ? 'frente' : 'retaguarda'}</span>
        <span class="barra pv"><i style="width:${U.clamp(h.pv / max * 100, 0, 100)}%"></i><b>${Math.max(0, h.pv)}/${max}${h.pvTemp ? ' +' + h.pvTemp : ''}</b></span>${forma}
        ${h.pv <= 0 && !h.caiuMorto ? `<span class="mini morte">${h.estabilizado ? 'Estável' : `Morte: ${'●'.repeat(h.morte.s)}${'○'.repeat(3 - h.morte.s)} · ${'✕'.repeat(h.morte.f)}${'·'.repeat(3 - h.morte.f)}`}</span>` : ''}
        <span class="hm-tags">${CB.conds(h).map(c => `<i class="cond${SRD.cond[c.id] && SRD.cond[c.id].bom ? ' bom' : ''}" title="${U.esc(SRD.cond[c.id] ? SRD.cond[c.id].d : '')}">${SRD.cond[c.id] ? SRD.cond[c.id].n : c.id}</i>`).join('')}${st.conc[h.id] ? `<i class="cond bom">Concentrado: ${SRD.magias[st.conc[h.id].magia].n}</i>` : ''}</span></${clic ? 'button' : 'div'}>`;
    };
    let painel = '';
    if (st.fim) {
      const tit = st.fim === 'fuga' && st.tregua ? 'Trégua' : { vitoria: 'Vitória', fuga: 'Fuga', derrota: 'Derrota' }[st.fim];
      const corpo = st.fim === 'vitoria'
        ? `<p>${st.xp} XP para cada herói.</p>${typeof SAQUE !== 'undefined' && st.saque ? SAQUE.html(st) : '<div class="cb-botoes"><button data-a="cb_sair" data-foco>Seguir</button><button class="sec" data-a="cb_fim_op" data-v="vigiar">Ficar de vigia mais um pouco</button></div>'}`
        : st.fim === 'derrota'
          ? '<p>O grupo caiu.</p><div class="cb-botoes"><button data-a="cb_sair" data-foco>Abrir os olhos</button><button class="sec" data-a="cb_fim_op" data-v="fingir">Fingir-se de morto (Enganação CD 12)</button></div>'
          : `<p>${st.tregua ? U.esc(st.tregua) : 'Vocês escaparam.'}</p><div class="cb-botoes"><button data-a="cb_sair" data-foco>Seguir em frente</button><button class="sec" data-a="cb_fim_op" data-v="esconder">Esconder-se e cuidar das feridas</button></div>`;
      painel = `<div class="cb-fim ${st.fim}"><h3>${tit}</h3>${corpo}</div>`;
    } else if (vez) painel = CBUI.painel(vez);
    else painel = '<div class="cb-painel"><p class="mini">Os inimigos agem…</p></div>';
    return `<section class="combate${typeof AMBIENTE !== 'undefined' ? ' amb-host' : ''}">${typeof AMBIENTE !== 'undefined' && typeof PALCO === 'undefined' ? AMBIENTE.html(AMBIENTE.doCombate(), 'fundo') : ''}
      ${(cab => typeof PALCO !== 'undefined' ? PALCO.html(st, cab) : cab)(`<header class="cb-cab"><h2>${U.esc(st.titulo)}</h2>${typeof IMAGEM !== 'undefined' && st.inim.some(m => m.chefe && m.pv > 0 && !(typeof PALCO !== 'undefined' && PALCO.videoDe(st) && PALCO.podeVideo())) ? `<div class="cb-chefe-retrato">${IMAGEM.monstro(st.inim.find(m => m.chefe && m.pv > 0).id, 'm', 'chefe')}</div>` : ''}<span class="mini">Rodada ${st.rodada}</span><ol class="ordem">${ordem}</ol></header>`)}
      <div class="cb-campo">
        <div class="cb-lado inim">${st.inim.map(cardM).join('')}</div>
        <div class="cb-lado nosso">${CB.heroisCB().map(cardH).join('')}${st.npc.map(cardM).join('')}</div>
      </div>
      ${painel}
      <ol class="cb-log">${CBUI.htmlLog(st)}</ol>
    </section>`;
  },
  painel(h) {
    const sel = UI.cbSel;
    const t = G.combate.turno;
    if (sel) {
      const n = sel.escolhidos.length;
      const msg = { inimigo: 'Escolha um inimigo.', aliado: 'Escolha um aliado.', varios_inim: `Escolha até ${sel.max} inimigos (${n}).`, varios_ali: `Escolha até ${sel.max} aliados (${n}).`, caido: 'Escolha um aliado caído.', morto: 'Escolha um aliado morto.' }[sel.precisa];
      return `<div class="cb-painel"><p class="cb-vez"><b>${U.esc(h.nome)}</b>: ${U.esc(sel.rotulo)}. ${msg}</p><div class="cb-botoes">${sel.precisa.startsWith('varios') ? `<button data-a="cb_confirmar" ${n ? '' : 'disabled'}>Confirmar</button>` : ''}<button class="sec" data-a="cb_cancelar">Cancelar</button></div></div>`;
    }
    const acoes = CB.acoes(h);
    const grupos = { atk: 'Atacar', mag: 'Magia', hab: 'Habilidades', item: 'Itens', imp: 'Improvisar', def: 'Defesa e movimento', fim: '' };
    const recursos = [`<span class="rec ${t.acao ? 'on' : ''}">Ação</span>`, `<span class="rec ${t.bonus ? 'on' : ''}">Bônus</span>`, `<span class="rec ${t.mov ? 'on' : ''}">Movimento</span>`];
    const extras = [];
    if (h.classe === 'barbaro' && h.nivel >= 2 && !t.ataqueFeito) extras.push(`<label class="chk"><input type="checkbox" id="opc_desc" ${UI.cbOpc && UI.cbOpc.descuidado ? 'checked' : ''} data-a2="cb_opc" data-v="descuidado"> Ataque Descuidado</label>`);
    if (h.classe === 'paladino' && h.nivel >= 2 && CB.slotsLivres(h).length) extras.push(`<label class="chk">Destruição Divina <select id="opc_destr" data-a2="cb_opc" data-v="destruicao"><option value="">não</option>${CB.slotsLivres(h).map(s => `<option value="${s.nv}"${UI.cbOpc && +UI.cbOpc.destruicao === s.nv ? ' selected' : ''}>${s.nv}º círculo (${s.q})</option>`).join('')}</select></label>`);
    if (h.classe === 'monge' && h.nivel >= 5 && h.rec.ki > 0) extras.push(`<label class="chk"><input type="checkbox" id="opc_atord" ${UI.cbOpc && UI.cbOpc.atordoante ? 'checked' : ''} data-a2="cb_opc" data-v="atordoante"> Golpe Atordoante (1 ki)</label>`);
    const blocos = Object.entries(grupos).map(([g, n]) => { const xs = acoes.filter(a => a.grupo === g); if (!xs.length) return ''; return `<div class="cb-grupo">${n ? `<h4>${n}</h4>` : ''}${xs.map(a => `<button class="${a.id === 'fim' ? 'sec' : ''}" data-a="cb_acao" data-v="${a.id}" title="${U.esc(a.desc || '')}">${U.esc(a.n)}${a.custo ? `<small>${a.custo}</small>` : ''}</button>`).join('')}</div>`; }).join('');
    return `<div class="cb-painel"><p class="cb-vez">Vez de <b>${U.esc(h.nome)}</b>${h.jogador ? ` <span class="mini">(${U.esc(h.jogador)})</span>` : ''} ${recursos.join('')}</p>${extras.length ? `<div class="cb-extras">${extras.join('')}</div>` : ''}<div class="cb-acoes">${blocos}</div></div>`;
  },
  /* começa uma ação: decide se precisa de alvo */
  acao(id) {
    const h = H.porId(G.combate.aguardando);
    const lista = CB.acoes(h);
    const a = lista.find(x => x.id === id);
    if (!a) return;
    if (id === 'magia' || id === 'magia_bonus') return CBUI.menuMagias(h, id === 'magia_bonus');
    if (id === 'item') return CBUI.menuItens(h);
    if (id === 'forma') return CBUI.menuFormas(h);
    if (id === 'fonte') return CBUI.menuFonte(h);
    if (id === 'sopro') { UI.cbSel = { acao: { id }, precisa: 'varios_inim', max: 3, escolhidos: [], rotulo: a.n }; return UI.render(); }
    if (a.alvo === 'inimigo') {
      const vivos = CB.inimAtivos();
      if (vivos.length === 1) return BATALHA.executar({ id, alvo: vivos[0].uid, opc: CBUI.opc() });
      UI.cbSel = { acao: { id, opc: CBUI.opc() }, precisa: 'inimigo', escolhidos: [], rotulo: a.n };
      return UI.render();
    }
    if (a.alvo === 'aliado') { UI.cbSel = { acao: { id }, precisa: 'aliado', escolhidos: [], rotulo: a.n }; return UI.render(); }
    BATALHA.executar({ id, opc: CBUI.opc() });
  },
  opc() { const o = Object.assign({}, UI.cbOpc || {}); if (o.destruicao) o.destruicao = +o.destruicao; return o; },
  alvo(ref) {
    const sel = UI.cbSel;
    if (!sel) return;
    if (sel.precisa.startsWith('varios')) {
      const i = sel.escolhidos.indexOf(ref);
      if (i >= 0) sel.escolhidos.splice(i, 1); else if (sel.escolhidos.length < sel.max) sel.escolhidos.push(ref);
      return UI.render();
    }
    const acao = Object.assign({}, sel.acao, { alvo: ref, alvos: [ref] });
    UI.cbSel = null;
    BATALHA.executar(acao);
  },
  confirmar() { const sel = UI.cbSel; const acao = Object.assign({}, sel.acao, { alvos: sel.escolhidos.slice() }); UI.cbSel = null; BATALHA.executar(acao); },
  menuMagias(h, bonus) {
    const ids = H.magiasDisponiveis(h).filter(id => CB.podeConjurar(h, id, bonus).ok || (!bonus && SRD.magias[id].bonus && false));
    const acelerar = !bonus && h.classe === 'feiticeiro' && h.nivel >= 3 && h.rec.feiticaria >= 2 && G.combate.turno.bonus;
    UI.modal({ t: bonus ? 'Magias de ação bônus' : 'Conjurar magia', k: 'largo', html: () => {
      const slots = CB.slotsLivres(h);
      const porNivel = {};
      ids.forEach(id => { const m = SRD.magias[id]; (porNivel[m.nv] = porNivel[m.nv] || []).push(id); });
      return `<p class="mini">Espaços: ${(h.espacos || []).map((q, i) => `${i + 1}º ${q}/${(espacosMax(h)[i] || 0)}`).join(' · ') || 'nenhum'}${h.classe === 'feiticeiro' && h.nivel >= 2 ? ` · pontos de feitiçaria ${h.rec.feiticaria}` : ''}</p>
      ${h.classe === 'feiticeiro' && h.nivel >= 3 ? `<div class="cb-extras"><label class="chk"><input type="checkbox" id="mm_pot" data-a2="cb_meta" data-v="potencializada" ${UI.cbMeta && UI.cbMeta.potencializada ? 'checked' : ''}> Magia Potencializada (1 ponto)</label>${acelerar ? `<label class="chk"><input type="checkbox" id="mm_ace" data-a2="cb_meta" data-v="acelerada" ${UI.cbMeta && UI.cbMeta.acelerada ? 'checked' : ''}> Magia Acelerada (2 pontos, usa a ação bônus)</label>` : ''}</div>` : ''}
      ${Object.keys(porNivel).sort().map(nv => `<h3>${+nv === 0 ? 'Truques' : nv + 'º círculo'}</h3><div class="lista-magias">${porNivel[nv].map(id => { const m = SRD.magias[id]; const niveis = m.nv === 0 ? [] : SRD.classes[h.classe].slots === 'pacto' ? [H.maxCirculo(h)] : slots.filter(s => s.nv >= m.nv).map(s => s.nv); return `<div class="magia"><b>${m.n}${m.conc ? ' <small>concentração</small>' : ''}${m.bonus ? ' <small>ação bônus</small>' : ''}</b><span>${m.desc}</span><div class="niveis">${m.nv === 0 ? `<button data-a="cb_magia" data-v="${id}:0">Conjurar</button>` : niveis.map(n => `<button data-a="cb_magia" data-v="${id}:${n}">${n}º</button>`).join('')}</div></div>`; }).join('')}</div>`).join('') || '<p>Nenhuma magia disponível agora.</p>'}`;
    } });
  },
  escolherMagia(v) {
    const [id, nv] = v.split(':');
    const m = SRD.magias[id];
    UI.modais.pop();
    const h = H.porId(G.combate.aguardando);
    const meta = Object.assign({}, UI.cbMeta || {}); UI.cbMeta = null;
    const usaBonus = m.bonus || meta.acelerada;
    const acao = { id: usaBonus ? 'magia_bonus' : 'magia', magia: id, nivel: +nv, opc: meta };
    const acima = Math.max(0, +nv - m.nv);
    let precisa = null, max = 1;
    switch (m.tipo) {
      case 'ataque': case 'marca': case 'invocar': precisa = 'inimigo'; break;
      case 'dot': precisa = m.aoe ? null : 'inimigo'; break;
      case 'auto': precisa = 'inimigo'; break;
      case 'save': max = (m.alvos || 1) + (m.up && m.up.alvos ? m.up.alvos * acima : 0); precisa = m.alvos >= 99 ? null : max > 1 ? 'varios_inim' : 'inimigo'; break;
      case 'cura': precisa = m.alvo === 'aliados' ? null : 'aliado'; break;
      case 'buff': if (m.alvo === 'si') precisa = null; else if (m.alvo === 'aliados') { precisa = 'varios_ali'; max = (m.alvos || 3) + (m.up && m.up.alvos ? m.up.alvos * acima : 0); } else precisa = 'aliado'; break;
      case 'estabilizar': precisa = 'caido'; break;
      case 'restaurar': precisa = 'aliado'; break;
      case 'reviver': precisa = 'morto'; break;
      default: precisa = null;
    }
    if (precisa === 'inimigo' && CB.inimAtivos().length === 1) { acao.alvos = [CB.inimAtivos()[0].uid]; precisa = null; }
    if (!precisa) return BATALHA.executar(acao);
    UI.cbSel = { acao, precisa, max, escolhidos: [], rotulo: m.n, permiteCaido: m.tipo === 'cura' };
    UI.render();
  },
  menuItens(h) {
    const itens = Object.entries(h.mochila || {}).filter(([id, q]) => q > 0 && SRD.itens[id] && SRD.itens[id].k === 'consumivel');
    UI.modal({ t: 'Usar item', html: `<div class="lista-magias">${itens.map(([id, q]) => `<div class="magia"><b>${SRD.itens[id].n} ×${q}</b><span>${SRD.itens[id].desc || ''}</span><div class="niveis"><button data-a="cb_item" data-v="${id}">Usar</button></div></div>`).join('')}</div>` });
  },
  escolherItem(id) {
    UI.modais.pop();
    const it = SRD.itens[id];
    if (it.arremesso) { UI.cbSel = { acao: { id: 'item', item: id }, precisa: 'inimigo', escolhidos: [], rotulo: it.n }; return UI.render(); }
    UI.cbSel = { acao: { id: 'item', item: id }, precisa: 'aliado', escolhidos: [], rotulo: it.n, permiteCaido: true };
    UI.render();
  },
  menuFormas(h) {
    const fs = SRD.formas.filter(f => h.nivel >= f.nv);
    UI.modal({ t: 'Forma Selvagem', html: `<div class="lista-magias">${fs.map(f => `<div class="magia"><b>${f.n}</b><span>${f.pv} PV · CA ${f.ca} · ${f.multi ? f.multi + ' ataques' : '1 ataque'} de ${f.d} (${U.sinal(f.a)})${f.derruba ? ' · derruba' : ''}</span><div class="niveis"><button data-a="cb_forma" data-v="${f.n}">Assumir</button></div></div>`).join('')}</div>` });
  },
  menuFonte(h) {
    const max = Math.min(5, H.maxCirculo(h));
    UI.modal({ t: 'Fonte de Magia', html: `<p>Pontos de feitiçaria: <b>${h.rec.feiticaria}</b>.</p><h3>Criar espaço</h3><div class="botoes">${[1, 2, 3, 4, 5].filter(n => n <= max).map(n => { const c = { 1: 2, 2: 3, 3: 5, 4: 6, 5: 7 }[n]; return `<button data-a="cb_fonte" data-v="espaco:${n}" ${h.rec.feiticaria < c ? 'disabled' : ''}>${n}º círculo (${c} pontos)</button>`; }).join('')}</div><h3>Desfazer espaço em pontos</h3><div class="botoes">${CB.slotsLivres(h).map(s => `<button class="sec" data-a="cb_fonte" data-v="ponto:${s.nv}">${s.nv}º círculo → ${s.nv} pontos</button>`).join('') || '<span class="mini">Sem espaços livres.</span>'}</div>` });
  }
};

/* ---------- Ficha ---------- */
const FICHA = {
  abrir(h, op = {}) { if (!h) return; UI.modal({ t: h.nome, k: 'ficha', html: () => FICHA.html(h, op) }); },
  html(h, op = {}) {
    const cls = SRD.classes[h.classe], raca = SRD.racas[h.raca], ant = SRD.antecedentes[h.antecedente];
    const prof = H.prof(h);
    const max = H.pvMax(h);
    const atrs = SRD.ATR.map(a => `<div class="atr"><span>${SRD.ab[a]}</span><b>${H.atr(h, a)}</b><i>${U.sinal(H.mod(h, a))}</i></div>`).join('');
    const svs = SRD.ATR.map(a => `<li>${cls.sv.includes(a) ? '●' : '○'} ${SRD.atr[a]} <b>${U.sinal(H.svBonus(h, a))}</b></li>`).join('');
    const pers = Object.keys(SRD.pericias).map(p => { const ap = (h.aptidao || []).includes(p); const pr = (h.pericias || []).includes(p); return `<li class="${pr ? 'prof' : ''}">${ap ? '◉' : pr ? '●' : '○'} ${SRD.pericias[p].n} <small>${SRD.ab[SRD.pericias[p].a]}</small> <b>${U.sinal(H.periciaBonus(h, p))}</b>${H.vantPericia(h, p) ? ' <em>vant.</em>' : ''}</li>`; }).join('');
    const armas = ['arma', 'arma2'].filter(s => h.eq && h.eq[s]).map(s => { const w = CB.infoArma(h, s); return `<li><b>${U.esc(w.n)}</b> ${U.sinal(CB.bonusAtaqueArma(h, w))} · ${w.d}${U.sinal(H.mod(h, w.atr) + w.bonus)} ${SRD.dano[w.t]}${w.prof ? '' : ' <em>sem proficiência</em>'}</li>`; }).join('') + (h.classe === 'monge' ? `<li><b>Golpe desarmado</b> ${U.sinal(H.prof(h) + Math.max(H.mod(h, 'for'), H.mod(h, 'des')))} · ${H.dadoArtesMarciais(h)}${U.sinal(Math.max(H.mod(h, 'for'), H.mod(h, 'des')))} contundente</li>` : '');
    const carac = [];
    for (let n = 1; n <= h.nivel; n++) for (const [nome, d] of cls.carac[n] || []) carac.push(`<li><b>${nome}</b> <small>${n}º</small> — ${d}</li>`);
    const tracosRaca = raca.tracos.map(([n, d]) => `<li><b>${n}</b> — ${d}</li>`).join('');
    const dons = (h.dons || []).map(id => SRD.efeitos[id]).filter(Boolean).map(d => `<li class="dom"><b>${d.n}</b> — ${d.d}</li>`).join('');
    const rec = Object.entries(h.rec || {}).filter(([k]) => ({ furia: 1, inspiracao: 1, canalizar: 1, forma: 1, folego: 1, surto: 1, ki: 1, maos: 1, feiticaria: 1, sopro: 1, implacavel: 1, indomavel: 1, sorte: 1, integridade: 1, recuperacao: 1, intervencao: 1, teimosia: 1 }[k])).map(([k, v]) => { const n = { furia: 'Fúria', inspiracao: 'Inspiração', canalizar: 'Canalizar Divindade', forma: 'Forma Selvagem', folego: 'Retomar o Fôlego', surto: 'Surto de Ação', ki: 'Ki', maos: 'Cura pelas Mãos', feiticaria: 'Pontos de feitiçaria', sopro: 'Arma de Sopro', implacavel: 'Resistência Implacável', indomavel: 'Indomável', sorte: 'Sorte do Obscuro', integridade: 'Integridade Corporal', recuperacao: 'Recuperação', intervencao: 'Intervenção Divina', teimosia: 'Teimosia' }[k]; return `<li>${n} <b>${v}/${recursosMax(h)[k] || v}</b></li>`; }).join('');
    const magias = cls.conj || h.truqueRaca ? FICHA.htmlMagias(h, op) : '';
    const eqLinha = (slot, rot) => { const id = h.eq && h.eq[slot]; return `<li><span>${rot}</span> ${id ? `<b>${SRD.itens[id].n}</b>${op.previa ? '' : ` <button class="mini-btn" data-a="desequipar" data-v="${h.id}:${slot}">tirar</button>`}` : '<i>—</i>'}</li>`; };
    const acess = ((h.eq && h.eq.acess) || []).map(id => `<li><span>Acessório</span> <b>${SRD.itens[id].n}</b>${op.previa ? '' : ` <button class="mini-btn" data-a="desequipar" data-v="${h.id}:acess:${id}">tirar</button>`}</li>`).join('');
    /* a mochila do próprio herói: o que ele tira do corpo vem para cá */
    const bag = h.mochila ? Object.entries(h.mochila) : (h.bolsa || []);
    const mochilaH = bag.filter(([id, q]) => q > 0 && SRD.itens[id]).map(([id, q]) => { const it = SRD.itens[id]; const eqp = ['arma', 'armadura', 'escudo', 'acessorio'].includes(it.k); return `<li><span>${q > 1 ? '×' + q : ''}</span> <b>${it.n}</b>${!op.previa && eqp ? ` <button class="mini-btn" data-a="equipar" data-v="${h.id}:${id}">equipar</button>` : ''}</li>`; }).join('');
    const bolsoTxt = h.moedas ? `${BOLSO.moedasTexto(h.moedas)} (${BOLSO.texto(BOLSO.valor(h))})` : (h.ouroInicial ? `${h.ouroInicial} po` : 'vazio');
    const sobe = !op.previa && H.podeSubir(h);
    const prox = H.xpProximo(h);
    const missaoP = C.missoes && Object.values(C.missoes).find(m => m.tipo === 'pessoal' && m.vinculo === h.vinculo);
    return `<div class="ficha-corpo">
      <header class="ficha-cab"><div><p class="sobre">${raca.n} · ${cls.n} ${h.nivel}${h.nivel >= 3 ? ' · ' + cls.sub : ''} · ${ant.n} · ${h.alinhamento}</p>
        <p class="mini">${h.jogador ? 'Jogador: ' + U.esc(h.jogador) + ' · ' : ''}${h.idade ? U.esc(h.idade) + ' anos · ' : ''}XP ${h.xp}${prox ? ' / ' + prox : ' (máximo)'}</p></div>
        ${sobe ? `<button data-a="subir" data-v="${h.id}">Subir para o nível ${h.nivel + 1}</button>` : ''}</header>
      <div class="ficha-grade">
        <section><div class="numeros"><div><span>CA</span><b>${H.ca(h)}</b></div><div><span>PV</span><b>${Math.max(0, h.pv)}/${max}</b></div><div><span>Dados de vida</span><b>${h.dv}d${cls.dv}</b></div><div><span>Iniciativa</span><b>${U.sinal(H.mod(h, 'des'))}</b></div><div><span>Proficiência</span><b>+${prof}</b></div><div><span>Deslocamento</span><b>${String(raca.desl + (h.classe === 'monge' && h.nivel >= 2 ? 3 : 0) + (h.classe === 'barbaro' && h.nivel >= 5 ? 3 : 0)).replace('.', ',')} m</b></div></div>
          <div class="atrs">${atrs}</div>
          <h4>Salvaguardas</h4><ul class="lista-ficha">${svs}</ul>
          <h4>Trevas</h4><div class="trevas-medidor">${Array.from({ length: 10 }, (_, i) => `<i class="${i < (h.trevas || 0) ? 'on' : ''}"></i>`).join('')}<span>${H.trevasTexto(h.trevas || 0)}</span></div>
          ${rec ? `<h4>Recursos</h4><ul class="lista-ficha">${rec}</ul>` : ''}</section>
        <section><h4>Perícias</h4><ul class="lista-ficha pericias">${pers}</ul></section>
        <section><h4>Ataques</h4><ul class="lista-ficha">${armas || '<li>—</li>'}</ul>
          <h4>Equipamento</h4><ul class="lista-ficha eq">${eqLinha('arma', 'Arma')}${eqLinha('arma2', 'Secundária')}${eqLinha('armadura', 'Armadura')}${eqLinha('escudo', 'Escudo')}${acess}</ul>
          <h4>Mochila de ${U.esc(h.nome.split(' ')[0])}</h4><ul class="lista-ficha eq">${mochilaH || '<li><i>vazia</i></li>'}</ul>
          <p class="mini">Bolso: ${U.esc(bolsoTxt)}</p>
          ${op.previa ? '' : `<p><button class="sec" data-a="mochila" data-v="${h.id}">Bolso e mochila: dar, pedir, trocar</button></p>`}
          ${dons ? `<h4>Dons e marcas</h4><ul class="lista-ficha">${dons}</ul>` : ''}</section>
      </div>
      ${magias}
      <section><h4>Características de classe</h4><ul class="lista-ficha texto">${carac.join('')}</ul>
        <h4>Traços de ${raca.n}</h4><ul class="lista-ficha texto">${tracosRaca}</ul>
        <h4>${ant.car[0]}</h4><p>${ant.car[1]}</p>
        ${h.estilos && h.estilos.length ? `<h4>Estilo de luta</h4><p>${h.estilos.map(e => `<b>${SRD.estilos[e].n}</b> — ${SRD.estilos[e].d}`).join('<br>')}</p>` : ''}</section>
      <section class="lore"><h4>Quem é ${U.esc(h.nome.split(' ')[0])}</h4>
        ${h.aparencia ? `<p><b>Aparência.</b> ${U.esc(h.aparencia)}</p>` : ''}
        <p><b>Traço.</b> ${U.esc(h.tracos.traco || '—')}</p><p><b>Ideal.</b> ${U.esc(h.tracos.ideal || '—')}</p><p><b>Vínculo.</b> ${U.esc(h.tracos.vinculo || '—')}</p><p><b>Defeito.</b> ${U.esc(h.tracos.defeito || '—')}</p>
        ${h.historia ? `<p><b>História.</b> ${U.esc(h.historia)}</p>` : ''}
        ${missaoP && !op.previa ? `<p class="mini">História pessoal: ${U.esc(missaoP.n)} — ${pessoalEtapa(h) >= 99 ? 'encerrada' : `etapa ${pessoalEtapa(h) + 1}`}</p>` : ''}
        ${op.previa ? '' : `<button class="sec" data-a="editar_lore" data-v="${h.id}">Editar história</button>`}</section>
    </div>`;
  },
  htmlMagias(h, op) {
    const cls = SRD.classes[h.classe];
    const maxE = espacosMax(h);
    const truques = [...(h.truques || []), ...(h.truqueRaca ? [h.truqueRaca] : []), ...(h.raca === 'tiefling' ? ['taumaturgia'] : [])];
    const prep = H.magiasDisponiveis(h).filter(id => SRD.magias[id].nv > 0);
    const linha = id => { const m = SRD.magias[id]; const foraOk = !op.previa && !G?.combate && m.nv >= 0 && ['cura', 'cura_fora', 'restaurar', 'reviver', 'util', 'buff'].includes(m.tipo) && (m.fora || m.tipo === 'cura'); return `<li><b>${m.n}</b> <small>${m.nv ? m.nv + 'º' : 'truque'}${m.conc ? ' · concentração' : ''}${m.bonus ? ' · bônus' : ''}</small> — ${m.desc}${foraOk ? ` <button class="mini-btn" data-a="conjurar_fora" data-v="${h.id}:${id}">conjurar</button>` : ''}</li>`; };
    return `<section class="magias-ficha"><h4>Magia · ${SRD.atr[cls.conj || 'int']} · CD ${H.cdMagia(h)} · ataque ${U.sinal(H.atkMagia(h))}</h4>
      ${maxE.length ? `<p class="espacos">${maxE.map((q, i) => q ? `<span>${i + 1}º <b>${h.espacos ? h.espacos[i] || 0 : q}/${q}</b></span>` : '').join('')}</p>` : ''}
      ${truques.length ? `<ul class="lista-ficha texto">${truques.map(linha).join('')}</ul>` : ''}
      ${prep.length ? `<ul class="lista-ficha texto">${prep.map(linha).join('')}</ul>` : ''}
      ${!op.previa && cls.tipoConj === 'preparadas' && H.nPreparadas(h) > 0 && !(G && G.combate) ? `<button class="sec" data-a="preparar" data-v="${h.id}">Trocar magias preparadas (${H.nPreparadas(h)})</button>` : ''}
      ${h.classe === 'mago' && h.grimorio ? `<p class="mini">Grimório: ${h.grimorio.map(id => SRD.magias[id].n).join(', ')}</p>` : ''}</section>`;
  }
};

/* ---------- Subir de nível ---------- */
const NIVEL = {
  abrir(h) {
    const op = opcoesNivel(h);
    UI.nv = { h: h.id, op, esc: { pv: 'media', asi: {}, truques: [], magias: [], aptidao: [], pericias: [], estilo: null, pacto: null, truquesTomo: [] } };
    UI.modal({ t: `${h.nome} chega ao nível ${op.novo}`, k: 'largo', travado: 0, html: () => NIVEL.html() });
  },
  html() {
    const s = UI.nv, h = H.porId(s.h), op = s.op, e = s.esc;
    const cls = SRD.classes[h.classe];
    const somaAsi = Object.values(e.asi).reduce((a, b) => a + b, 0);
    let html = `<p>Novas características:</p><ul class="lista-ficha texto">${op.carac.map(([n, d]) => `<li><b>${n}</b> — ${d}</li>`).join('') || '<li>Melhorias de classe.</li>'}</ul>
      <h4>Pontos de vida</h4><div class="chips"><button class="chip${e.pv === 'media' ? ' sel' : ''}" data-a="nv_pv" data-v="media">Média: +${op.pvMedia} ${U.sinal(H.mod(h, 'con'))}</button><button class="chip${e.pv === 'rolar' ? ' sel' : ''}" data-a="nv_pv" data-v="rolar">Rolar 1d${op.dv} ${U.sinal(H.mod(h, 'con'))}</button></div>`;
    if (op.asi) html += `<h4>Incremento no Valor de Atributo (${somaAsi}/2)</h4><div class="chips">${SRD.ATR.map(a => `<button class="chip${e.asi[a] ? ' sel' : ''}" data-a="nv_asi" data-v="${a}" ${h.at[a] + (e.asi[a] || 0) >= 20 && !e.asi[a] ? 'disabled' : ''}>${SRD.atr[a]} ${h.at[a]}${e.asi[a] ? ' +' + e.asi[a] : ''}</button>`).join('')}</div><p class="mini">Toque duas vezes no mesmo atributo para +2, ou em dois atributos para +1 cada. Máximo 20.</p>`;
    if (op.truques) { const lista = Object.entries(SRD.magias).filter(([id, m]) => m.nv === 0 && m.cls.includes(h.classe) && !(h.truques || []).includes(id)).map(([id]) => id); html += `<h4>Novo truque (${e.truques.length}/${op.truques})</h4><div class="grade-cartoes">${lista.map(id => `<button class="cartao-esc pequeno${e.truques.includes(id) ? ' sel' : ''}" data-a="nv_magia" data-v="truques:${id}"><b>${SRD.magias[id].n}</b><span>${SRD.magias[id].desc}</span></button>`).join('')}</div>`; }
    if (op.magias) { const ja = [...(h.magias || []), ...(h.grimorio || [])]; const lista = H.listaMagiasClasse(h, op.circulo).filter(id => !ja.includes(id)); html += `<h4>${h.classe === 'mago' ? 'Magias para o grimório' : 'Novas magias conhecidas'} (${e.magias.length}/${op.magias}) · até ${op.circulo}º círculo</h4><div class="grade-cartoes">${lista.map(id => `<button class="cartao-esc pequeno${e.magias.includes(id) ? ' sel' : ''}" data-a="nv_magia" data-v="magias:${id}"><b>${SRD.magias[id].n} <small>${SRD.magias[id].nv}º</small></b><span>${SRD.magias[id].desc}</span></button>`).join('')}</div>`; }
    if (op.aptidao) html += `<h4>Aptidão (${e.aptidao.length}/2)</h4><div class="chips">${(h.pericias || []).filter(p => !(h.aptidao || []).includes(p)).map(p => `<button class="chip${e.aptidao.includes(p) ? ' sel' : ''}" data-a="nv_lista" data-v="aptidao:${p}:2">${SRD.pericias[p].n}</button>`).join('')}</div>`;
    if (op.periciasExtras) html += `<h4>Colégio do Conhecimento: 3 perícias (${e.pericias.length}/3)</h4><div class="chips">${Object.keys(SRD.pericias).filter(p => !(h.pericias || []).includes(p)).map(p => `<button class="chip${e.pericias.includes(p) ? ' sel' : ''}" data-a="nv_lista" data-v="pericias:${p}:3">${SRD.pericias[p].n}</button>`).join('')}</div>`;
    if (op.estilo) html += `<h4>Estilo de luta</h4><div class="chips">${SRD.estilosClasse[h.classe].filter(x => !(h.estilos || []).includes(x)).map(x => `<button class="chip${e.estilo === x ? ' sel' : ''}" data-a="nv_estilo" data-v="${x}" title="${SRD.estilos[x].d}">${SRD.estilos[x].n}</button>`).join('')}</div>`;
    if (op.pacto) html += `<h4>Dádiva do Pacto</h4><div class="chips"><button class="chip${e.pacto === 'lamina' ? ' sel' : ''}" data-a="nv_pacto" data-v="lamina">Pacto da Lâmina</button><button class="chip${e.pacto === 'tomo' ? ' sel' : ''}" data-a="nv_pacto" data-v="tomo">Pacto do Tomo</button></div>${e.pacto === 'tomo' ? `<p class="mini">Três truques de qualquer classe (${e.truquesTomo.length}/3):</p><div class="chips">${Object.entries(SRD.magias).filter(([id, m]) => m.nv === 0 && !(h.truques || []).includes(id)).map(([id, m]) => `<button class="chip${e.truquesTomo.includes(id) ? ' sel' : ''}" data-a="nv_lista" data-v="truquesTomo:${id}:3">${m.n}</button>`).join('')}</div>` : ''}`;
    const falta = NIVEL.falta();
    html += `<div class="botoes"><button data-a="nv_ok" ${falta ? 'disabled' : ''}>Confirmar</button><span class="aviso">${falta || ''}</span></div>`;
    void cls;
    return html;
  },
  falta() {
    const { op, esc: e } = UI.nv;
    if (op.asi && Object.values(e.asi).reduce((a, b) => a + b, 0) !== 2) return 'Distribua os 2 pontos de atributo.';
    if (e.truques.length !== op.truques) return 'Escolha o truque novo.';
    if (op.magias && e.magias.length !== op.magias) return 'Escolha as magias novas.';
    if (op.aptidao && e.aptidao.length !== 2) return 'Escolha as perícias da Aptidão.';
    if (op.periciasExtras && e.pericias.length !== 3) return 'Escolha as três perícias.';
    if (op.estilo && !e.estilo) return 'Escolha o estilo de luta.';
    if (op.pacto && !e.pacto) return 'Escolha a Dádiva do Pacto.';
    if (e.pacto === 'tomo' && e.truquesTomo.length !== 3) return 'Escolha os três truques do Tomo.';
    return null;
  },
  confirmar() {
    const s = UI.nv, h = H.porId(s.h);
    const ganho = subirNivel(h, s.esc);
    UI.modais = [];
    UI.toast(`${h.nome} chegou ao nível ${h.nivel} (+${ganho + H.mod(h, 'con')} PV máximos).`, 'bom');
    if (SRD.classes[h.classe].tipoConj === 'preparadas') UI.toast('Lembre de rever as magias preparadas na ficha.');
    Salvar.gravar();
    FICHA.abrir(h);
  }
};

/* ---------- Preparar magias ---------- */
const PREPARO = {
  abrir(h) {
    const max = H.nPreparadas(h);
    const fonte = h.classe === 'mago' ? (h.grimorio || []) : H.listaMagiasClasse(h, H.maxCirculo(h));
    const dom = SRD.classes[h.classe].dominio ? Object.entries(SRD.classes[h.classe].dominio).filter(([n]) => h.nivel >= +n).flatMap(([, l]) => l) : [];
    UI.prep = { h: h.id, sel: (h.magias || []).filter(id => fonte.includes(id)), max, fonte: fonte.filter(id => !dom.includes(id)) };
    UI.modal({ t: `Magias preparadas de ${h.nome}`, k: 'largo', html: () => `<p>Escolha até <b>${UI.prep.max}</b> (${UI.prep.sel.length} escolhidas). ${dom.length ? 'As magias de domínio já estão sempre preparadas.' : ''}</p>
      <div class="grade-cartoes">${UI.prep.fonte.map(id => `<button class="cartao-esc pequeno${UI.prep.sel.includes(id) ? ' sel' : ''}" data-a="prep_t" data-v="${id}"><b>${SRD.magias[id].n} <small>${SRD.magias[id].nv}º</small></b><span>${SRD.magias[id].desc}</span></button>`).join('')}</div>
      <div class="botoes"><button data-a="prep_ok">Salvar</button></div>` });
  }
};

/* ---------- Magia fora de combate ---------- */
const FORA = {
  conjurar(h, id) {
    const m = SRD.magias[id];
    const slots = (h.espacos || []).map((q, i) => ({ nv: i + 1, q })).filter(s => s.q > 0 && s.nv >= m.nv);
    if (m.nv > 0 && !slots.length) { UI.toast('Sem espaços de magia.', 'mau'); return; }
    if (m.comp && !temItem(m.comp)) { UI.toast(`Precisa de ${SRD.itens[m.comp].n}.`, 'mau'); return; }
    const nv = m.nv === 0 ? 0 : (SRD.classes[h.classe].slots === 'pacto' ? H.maxCirculo(h) : slots[0].nv);
    const gastar = () => { if (m.nv > 0) h.espacos[nv - 1]--; if (m.comp) tirarItem(m.comp); };
    const modC = H.mod(h, SRD.classes[h.classe].conj || 'int');
    const curar = (alvo, expr) => { if (temCond(alvo, 'faminto')) return 0; let v = U.rolar(expr).total + modC; if (h.classe === 'clerigo') v += 2 + nv; const antes = alvo.pv; alvo.pv = Math.min(H.pvMax(alvo), Math.max(0, alvo.pv) + v); return alvo.pv - Math.max(0, antes); };
    const up = m.up && m.up.d ? m.up.d * (nv - m.nv) : 0;
    if (m.tipo === 'util') { G.flags['_' + m.efeito] = true; UI.toast(`${m.n}: ${m.desc}`, 'bom'); UI.render(); return; }
    if (m.tipo === 'cura_fora') { gastar(); let pool = m.fixo || 0; const msgs = []; for (const al of H.grupo()) { const v = m.fixo ? Math.min(pool, Math.ceil(m.fixo / H.grupo().length)) : curar(al, `${m.d[0] + up}d${m.d[1]}`); if (m.fixo) { al.pv = Math.min(H.pvMax(al), al.pv + v); pool -= v; } msgs.push(`${al.nome} +${v}`); } UI.toast(`${m.n}: ${msgs.join(', ')}`, 'bom'); UI.render(); return; }
    if (m.alvo === 'aliados' && m.tipo === 'cura') { gastar(); const msgs = H.grupo().map(al => `${al.nome} +${curar(al, `${m.d[0] + up}d${m.d[1]}`)}`); UI.toast(`${m.n}: ${msgs.join(', ')}`, 'bom'); UI.render(); return; }
    if (m.tipo === 'reviver') {
      const mortos = G.herois.filter(x => x.morto && G.dia - ((G.mortos.find(mm => mm.id === x.id) || {}).dia || 0) <= 1);
      if (!mortos.length) { UI.toast('Ninguém morreu há pouco tempo o bastante.', 'mau'); return; }
      UI.escolherHeroi('Trazer quem de volta?', null, alvoId => { const al = H.porId(alvoId); gastar(); al.morto = false; al.pv = 1; al.local = G.local; G.grupo.push(al.id); G.mortos = G.mortos.filter(x => x.id !== al.id); registrar(`${al.nome} foi trazido de volta por ${h.nome}.`, 'dom'); UI.modais = []; UI.toast(`${al.nome} respira de novo.`, 'bom'); UI.render(); }, mortos);
      return;
    }
    UI.escolherHeroi(`${m.n}: em quem?`, null, alvoId => {
      const al = H.porId(alvoId);
      gastar();
      if (m.tipo === 'cura') UI.toast(`${al.nome} recupera ${curar(al, `${m.d[0] + up}d${m.d[1]}`)} PV.`, 'bom');
      else if (m.tipo === 'restaurar') { al.conds = (al.conds || []).filter(c => !['envenenado', 'amedrontado', 'cego', 'faminto', 'envelhecido', 'paralisado'].includes(c.id)); UI.toast(`${al.nome} se sente limp${H.genero(al, 'o')}.`, 'bom'); }
      else if (m.efeito === 'armadura_arcana') { al.armaduraArcana = true; UI.toast(`${al.nome} está sob a Armadura Arcana até o próximo descanso longo.`, 'bom'); }
      else if (m.efeito === 'protecao_morte') { aplicarCondicao(al, 'protecao_morte', 0); al.conds.find(c => c.id === 'protecao_morte').perm = 0; UI.toast(`${al.nome} está protegid${H.genero(al, 'o')} contra a morte.`, 'bom'); }
      UI.render();
    });
  }
};

/* ---------- Finais ---------- */
const FINAL = {
  mostrar() {
    G.cena = null; G.combate = null; G.masmorra = null;
    UI.modais = [];
    registrar('A crônica chegou ao fim.', 'final');
    Salvar.gravar();
    UI.tela = 'final';
    UI.render();
    window.scrollTo(0, 0);
  },
  todosMortos() { G.final = '_todos_mortos'; FINAL.mostrar(); },
  epilogos() {
    const out = [];
    const caiu = pilaresCaidos();
    const renasce = G.final && /renasc|sino/i.test(G.final) && caiu >= 4;
    const imp = {
      ferro: { morto: 'Sem o Pilar da Lei, as promessas de Vaelmor perderam o peso. Contratos viraram papel, juramentos viraram vento. Nas cidades de Durnhal, as forcas ficaram vazias por um mês. Depois, o povo encheu de novo, com os antigos carrascos.', coroado: n => `${n} subiu ao Monte Juramento e não desceu mais. A forja continua acesa, e dizem que a nova Lei tem a voz de quem viu o que a antiga fazia.`, reformado: 'Aurelian Vaskor apagou a brasa do Juramento. Os condenados das minas foram enterrados. O Império de Ferro continua de pé, mais frio e mais justo, e ninguém sabe por quanto tempo.', aliado: 'O Imperador de Ferro manteve a ordem perfeita. As crianças de Durnhal continuam aprendendo a delatar antes de aprender a ler.', reina: 'Em Ferrumgard, as cem forcas continuam enfeitando a avenida.' },
      vida: { morto: 'Sem o Pilar da Vida, as feridas de Vaelmor passaram a fechar mais devagar, e menos crianças nasceram no primeiro ano. Mas nas aldeias de Aelvarin, pela primeira vez em séculos, os avós tinham cabelos brancos porque eram avós.', coroado: n => `${n} sentou no trono de raízes do Coração-de-Seiva. A floresta continua eterna, e o Dízimo, dizem, agora é cobrado de quem pode pagar.`, reformado: 'Sylwen Maraluz parou de beber os anos dos outros. Envelheceu dez anos numa noite e continuou governando, de rugas e de pé.', aliado: 'O Dízimo continuou. Os elfos continuaram belos, e as crianças humanas, velhas.', reina: 'Em Aelvarin, a seiva dourada continua escorrendo pelos canais.' },
      memoria: { morto: 'Sem o Pilar da Memória, Vaelmor começou a esquecer. Primeiro os nomes das ruas, depois os rostos dos mortos. Os Vazios do oásis acordaram um dia lembrando de tudo, e muitos preferiam não ter acordado.', coroado: n => `${n} vestiu a máscara sem rosto de Oth-Ammon. Os espelhos de Sahrim passaram a mostrar o que o povo quis guardar, e não o que pagou.`, reformado: 'Oth-Ammon abriu os frascos do Arquivo. Milhões de lembranças voltaram aos donos numa tempestade de vidro. A Cidade dos Mil Espelhos chorou por três dias, e desta vez ninguém foi punido por isso.', aliado: 'O tributo de lembranças continuou. Os massacres continuaram apagados dos livros.', reina: 'Em Sahrim, o Imperador Sem Rosto continua colecionando o passado dos outros.' },
      veu: { morto: 'Sem o Pilar do Véu, a fronteira entre vivos e mortos ficou fina como papel molhado. Os afogados voltaram para casa andando pela praia. Nenhuma criança foi amarrada a uma pedra na lua nova seguinte.', coroado: n => `${n} desceu ao trono submerso e aceitou ficar com água até o pescoço para sempre. O Véu se mantém. O preço, agora, é outro.`, reformado: 'Morwenna acabou com o Tributo das Marés e soltou o filho que mantinha preso. Os dois desapareceram juntos no mar. O Véu ficou de pé sozinho, por pouco.', aliado: 'A cada lua nova, uma criança de cada ilha continuou descendo para o fundo.', reina: 'Nas Marés Cinzentas, as pedras furadas continuam esperando na praia.' }
    };
    const asp = {
      guerra: { destruido: 'A Guerra foi destruída. Os soldados mortos da Planície Rubra finalmente deitaram. Os vivos continuaram brigando, mas agora as batalhas terminam.', acolhido: 'O Fragmento da Guerra vive em quem o acolheu, e às vezes acorda.', poupado: 'Garrath foi poupado e voltou para a Planície. A linha de frente continua eterna.' },
      inverno: { destruido: 'O Inverno foi destruído. A neve do Ermo derreteu e revelou mil aldeias congeladas no meio do jantar.', acolhido: 'O Frio Paciente espera, agora, dentro de alguém.', poupado: 'Hrimvald continua no lago, esperando.' },
      traicao: { destruido: 'A Traição foi destruída. As pessoas continuam mentindo, mas a mentira não mata mais ninguém por conta própria.', acolhido: 'Quem acolheu a Traição nunca mais foi enganado. Também nunca mais confiou em ninguém.', poupado: 'Caelum sorriu, agradeceu e foi embora. Ninguém sabe para a corte de quem.' },
      fome: { destruido: 'A Fome foi destruída. Ninguém mais morre de fome em Vaelmor. Ninguém mais se sente saciado.', acolhido: 'A Fome mora em alguém agora, e essa pessoa nunca mais deixou um prato pela metade.', poupado: 'Vorragh voltou para a Mesa Longa. A comida nunca falta lá.' },
      peste: { destruido: 'A Peste foi destruída. As fossas de cal foram cobertas de terra e, depois de um ano, de flores.', acolhido: 'Quem acolheu a Peste nunca mais adoeceu. As pessoas ao lado dele, às vezes.', poupado: 'Mãe Sepulcra continua servindo bolo no solar.' },
      velhice: { destruido: 'A Velhice foi destruída. Ninguém mais morre de velho. Os velhos continuam envelhecendo, para sempre.', acolhido: 'A Fiandeira dos Anos fia agora dentro de alguém. Essa pessoa sabe exatamente quantos dias lhe restam.', poupado: 'A roda continua girando na torre de madeira viva.' },
      cinza: { destruido: 'A Cinza foi destruída. Qal-Vitra parou de queimar depois de trezentos anos, e os moradores puderam, enfim, virar pó.', acolhido: 'O Rei-Cinza arde dentro de alguém e não consome nada. Ainda.', poupado: 'Ignar continua dando audiências na cidade em brasa.' },
      desalento: { destruido: 'O Desalento foi destruído. A névoa de Brumafunda continua cinzenta, mas agora as pessoas atravessam.', acolhido: 'O Menino Cinzento foi acolhido. Quem o carrega às vezes para no meio da estrada e não sabe dizer por quê.', poupado: 'O menino continua sentado na pedra do brejo, esperando companhia.' },
      mare: { destruido: 'A Maré foi destruída. O mar continua levando coisas, mas agora às vezes devolve.', acolhido: 'Ondessa vive em alguém que nunca mais perdeu nada, e nunca mais conseguiu largar nada.', poupado: 'Ondessa voltou para a gruta das coisas perdidas.' },
      esquecimento: { destruido: 'O Sem-Nome foi destruído. Vaelmor vai lembrar disso, enquanto houver Vaelmor.', acolhido: 'O Esquecimento foi acolhido. Quem o carrega pode apagar qualquer coisa do mundo, inclusive a si.', poupado: 'O Sem-Nome se afastou. Ninguém lembra para onde.' }
    };
    out.push('<h3>Os Pilares</h3>');
    for (const [k, v] of Object.entries(G.imperadores)) { const t = imp[k][v]; const heroi = G.herois.find(h => h.coroa === k); out.push(`<p>${U.esc(typeof t === 'function' ? t(heroi ? heroi.nome : 'Alguém') : t)}</p>`); }
    out.push('<h3>A Morte</h3>');
    for (const [k, v] of Object.entries(G.aspectos)) if (v !== 'vivo') out.push(`<p>${U.esc(asp[k][v])}</p>`);
    const vivos = Object.entries(G.aspectos).filter(([k, v]) => v === 'vivo' && k !== 'esquecimento').length;
    if (vivos) out.push(`<p>${vivos === 9 ? 'Os nove Aspectos continuam soltos no mundo.' : `${vivos} Aspecto${vivos > 1 ? 's' : ''} da Morte continua${vivos > 1 ? 'm' : ''} solto${vivos > 1 ? 's' : ''} pelo mundo.`}</p>`);
    out.push('<h3>Os heróis</h3>');
    for (const h of G.herois) {
      let t;
      if (h.morto) t = `${h.nome} morreu no ${Math.floor((G.mortos.find(m => m.id === h.id) || {}).dia || G.dia)}º dia. ${(h.trevas || 0) >= 6 ? 'Poucos choraram.' : 'Quem sobreviveu ainda fala no nome.'}`;
      else if (h.coroa) t = `${h.nome} não voltou para casa. Ficou para sustentar o mundo, sozinh${H.genero(h, 'o')}, no alto de um Pilar.`;
      else if ((h.trevas || 0) >= 8) t = `${h.nome} saiu da crônica com trevas demais para caber numa pessoa. Em alguns anos, as aldeias contavam histórias sobre alguém com esse nome, e não eram histórias de herói.`;
      else if ((h.trevas || 0) >= 5) t = `${h.nome} sobreviveu, mas carrega o que fez. Dorme pouco. Não fala sobre a estrada.`;
      else if ((h.trevas || 0) >= 2) t = `${h.nome} voltou com cicatrizes por dentro e por fora, e com o que restou da própria decência.`;
      else t = `${h.nome} atravessou o fim do mundo sem perder a alma. Num mundo como este, isso é quase um milagre.`;
      if ((h.dons || []).includes('marca_limiar')) t += ' Do outro lado do Limiar, alguém ainda espera por essa pessoa.';
      out.push(`<p>${U.esc(t)}</p>`);
    }
    void renasce;
    return out.join('');
  },
  html() {
    const f = G.final === '_todos_mortos' ? { t: 'Ninguém para contar', txt: ['Os corvos de Brumafunda contam os vivos. Nesta crônica, eles terminaram a conta cedo.', 'Os heróis caíram, um por um, e o mundo seguiu sem perceber. Os Pilares continuam de pé. Os Aspectos continuam com fome. Em algum lugar, um sino toca.'] } : C.finais[G.final] || { t: 'Fim', txt: ['A crônica terminou.'] };
    const ps = (Array.isArray(f.txt) ? f.txt : [f.txt]).map(t => textoCena(t, {}));
    for (const e of f.extra || []) if (cond(e.se)) (Array.isArray(e.txt) ? e.txt : [e.txt]).forEach(t => ps.push(textoCena(t, {})));
    return `<main class="final">
      <p class="sobretitulo">${U.esc(G.nome)} · ${Math.floor(G.dia)} dias</p>
      <h1>${U.esc(f.t)}</h1>
      <div class="texto">${ps.map(p => `<p>${U.esc(p)}</p>`).join('')}</div>
      <div class="epilogos">${FINAL.epilogos()}</div>
      <dl class="estat"><dt>Vitórias</dt><dd>${G.estat.vitorias}</dd><dt>Monstros abatidos</dt><dd>${G.estat.monstros}</dd><dt>Ouro ganho</dt><dd>${G.estat.ouroGanho}</dd><dt>Mortes</dt><dd>${G.estat.mortes}</dd><dt>Missões concluídas</dt><dd>${Object.values(G.missoes).filter(m => m.estado === 'concluida').length}</dd></dl>
      <div class="botoes">${H.todos().length ? '<button data-a="novo_ciclo">Começar um novo ciclo com estes heróis</button>' : ''}<button class="sec" data-a="sair_titulo">Voltar ao título</button></div>
      <p class="mini">Num novo ciclo, o mundo renasce do começo: Pilares e Aspectos voltam, as missões recomeçam, e os inimigos ficam mais fortes. Os heróis mantêm nível, itens, trevas e marcas.</p>
    </main>`;
  },
  novoCiclo() {
    const herois = H.todos();
    herois.forEach(h => { prepararHeroi(h); delete h.coroa; h.pessoalEtapa = 0; });
    const ciclo = (G.ciclo || 0) + 1;
    const nome = G.nome.replace(/ · ciclo \d+$/, '') + ` · ciclo ${ciclo + 1}`;
    const dif = G.dificuldade;
    novoJogo(herois, { nome, dificuldade: dif, ciclo });
    G.id = U.uid();
    registrar(`Começa o ciclo ${ciclo + 1}. O mundo renasceu, mas alguém lembra.`, 'final');
    UI.tela = 'jogo'; UI.aba = 'local';
    if (!FLUXO.chegada()) UI.render();
    Salvar.gravar();
  }
};

/* ciclos seguintes deixam os inimigos mais fortes */
const _escalarOriginal = CB.escalar;
CB.escalar = function (m, n, nivel, semEscala) {
  _escalarOriginal.call(CB, m, n, nivel, semEscala);
  const ciclo = (G && G.ciclo) || 0;
  if (ciclo > 0 && m.lado !== 'alia') { const f = 1 + 0.2 * ciclo; m.pvMax = m.pv = Math.round(m.pv * f); m.dmgF = (m.dmgF || 1) * (1 + 0.1 * ciclo); m.atkB = (m.atkB || 0) + ciclo; }
};

/* ---------- Ações da segunda parte ---------- */
const ACOES2 = {
  cb_acao(v) { CBUI.acao(v); },
  cb_alvo(v) { CBUI.alvo(v); },
  cb_confirmar() { CBUI.confirmar(); },
  cb_cancelar() { UI.cbSel = null; UI.render(); },
  cb_magia(v) { CBUI.escolherMagia(v); },
  cb_item(v) { CBUI.escolherItem(v); },
  cb_forma(v) { UI.modais.pop(); BATALHA.executar({ id: 'forma', opc: { forma: v } }); },
  cb_fonte(v) { const [tipo, nv] = v.split(':'); UI.modais.pop(); BATALHA.executar({ id: 'fonte', opc: tipo === 'ponto' ? { converter: 'ponto', nivel: +nv } : { nivel: +nv } }); },
  cb_sair() { BATALHA.sair(); },
  cb_opc(v, el) { UI.cbOpc = UI.cbOpc || {}; UI.cbOpc[v] = el.type === 'checkbox' ? el.checked : el.value; },
  cb_meta(v, el) { UI.cbMeta = UI.cbMeta || {}; UI.cbMeta[v] = el.checked; },
  limiar_voltar() {
    const h = LIMIAR._h;
    h.limiar = true; h.caiuMorto = false; h.pv = 1; h.morte = { s: 0, f: 0 };
    h.dons = h.dons || []; if (!h.dons.includes('marca_limiar')) h.dons.push('marca_limiar');
    h.trevas = U.clamp((h.trevas || 0) + 2, 0, 10);
    registrar(`${h.nome} morreu e voltou pelo Limiar.`, 'morte');
    UI.modais.pop(); LIMIAR._prox();
  },
  limiar_partir() { morrer(LIMIAR._h, 'em combate'); UI.modais.pop(); LIMIAR._prox(); },
  limiar_seguir() { UI.modais.pop(); LIMIAR._prox(); },
  subir(v) { UI.modais = []; NIVEL.abrir(H.porId(v)); },
  nv_pv(v) { UI.nv.esc.pv = v; UI.render(); },
  nv_asi(v) {
    const e = UI.nv.esc, h = H.porId(UI.nv.h);
    const soma = Object.values(e.asi).reduce((a, b) => a + b, 0);
    if (soma < 2 && h.at[v] + (e.asi[v] || 0) < 20) e.asi[v] = (e.asi[v] || 0) + 1;
    else { delete e.asi[v]; }
    UI.render();
  },
  nv_magia(v) {
    const [campo, id] = v.split(':');
    const lista = UI.nv.esc[campo], max = campo === 'truques' ? UI.nv.op.truques : UI.nv.op.magias;
    const i = lista.indexOf(id); if (i >= 0) lista.splice(i, 1); else if (lista.length < max) lista.push(id);
    UI.render();
  },
  nv_lista(v) { const [campo, id, max] = v.split(':'); const lista = UI.nv.esc[campo]; const i = lista.indexOf(id); if (i >= 0) lista.splice(i, 1); else if (lista.length < +max) lista.push(id); UI.render(); },
  nv_estilo(v) { UI.nv.esc.estilo = v; UI.render(); },
  nv_pacto(v) { UI.nv.esc.pacto = v; UI.render(); },
  nv_ok() { if (!NIVEL.falta()) NIVEL.confirmar(); },
  preparar(v) { UI.modais = []; PREPARO.abrir(H.porId(v)); },
  prep_t(v) { const p = UI.prep; const i = p.sel.indexOf(v); if (i >= 0) p.sel.splice(i, 1); else if (p.sel.length < p.max) p.sel.push(v); UI.render(); },
  prep_ok() { const h = H.porId(UI.prep.h); prepararMagias(h, UI.prep.sel); UI.modais = []; UI.toast('Magias preparadas.', 'bom'); Salvar.gravar(); FICHA.abrir(h); },
  equipar(v) {
    const [hid, id] = v.split(':');
    const h = H.porId(hid);
    const it = SRD.itens[id];
    const err = equipar(h, id);
    if (err) UI.toast(err, 'mau');
    else {
      let aviso = '';
      if (it.k === 'arma' && !H.proficienteArma(h, id)) aviso = ' Sem proficiência: não soma o bônus de proficiência.';
      if ((it.k === 'armadura' || it.k === 'escudo') && !H.proficienteArmadura(h, id)) aviso = ' Sem proficiência nesta armadura: desvantagem em ataques com Força e Destreza e não pode conjurar (regra do SRD).';
      UI.toast(`${h.nome} equipou ${it.n}.${aviso}`, aviso ? 'mau' : 'bom');
    }
    UI.render();
  },
  desequipar(v) { const [hid, slot, id] = v.split(':'); desequipar(H.porId(hid), slot, id); UI.render(); },
  conjurar_fora(v) { const [hid, id] = v.split(':'); UI.modais = []; FORA.conjurar(H.porId(hid), id); },
  editar_lore(v) {
    const h = H.porId(v);
    UI.modal({ t: `A história de ${h.nome}`, k: 'largo', html: `<div class="form-grade">
      <label class="largo">Nome<input id="lore_nome" value="${U.esc(h.nome)}" maxlength="40"></label>
      <label>Jogador<input id="lore_jog" value="${U.esc(h.jogador || '')}" maxlength="30"></label>
      <label>Idade<input id="lore_idade" value="${U.esc(h.idade || '')}" maxlength="12"></label>
      <label class="largo">Aparência<textarea id="lore_ap" rows="2">${U.esc(h.aparencia || '')}</textarea></label>
      <label class="largo">Traço<input id="lore_traco" value="${U.esc(h.tracos.traco || '')}"></label>
      <label class="largo">Ideal<input id="lore_ideal" value="${U.esc(h.tracos.ideal || '')}"></label>
      <label class="largo">Vínculo (o texto; a missão pessoal não muda)<input id="lore_vinc" value="${U.esc(h.tracos.vinculo || '')}"></label>
      <label class="largo">Defeito<input id="lore_def" value="${U.esc(h.tracos.defeito || '')}"></label>
      <label class="largo">História<textarea id="lore_hist" rows="6">${U.esc(h.historia || '')}</textarea></label>
    </div><div class="botoes"><button data-a="lore_ok" data-v="${h.id}">Salvar</button></div>` });
  },
  lore_ok(v) {
    const h = H.porId(v); const val = id => (document.getElementById(id) || {}).value || '';
    h.nome = val('lore_nome').trim() || h.nome; h.jogador = val('lore_jog'); h.idade = val('lore_idade'); h.aparencia = val('lore_ap');
    h.tracos.traco = val('lore_traco'); h.tracos.ideal = val('lore_ideal'); h.tracos.vinculo = val('lore_vinc'); h.tracos.defeito = val('lore_def'); h.historia = val('lore_hist');
    UI.modais = []; Salvar.gravar(); FICHA.abrir(h);
  },
  novo_ciclo() { FINAL.novoCiclo(); }
};
