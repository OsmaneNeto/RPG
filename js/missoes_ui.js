/* Crônicas de Vaelmor — missões clicáveis: de qualquer lugar onde uma missão aparece (rumores, cenas, diário),
   o jogador abre a missão, vê a etapa, onde ela continua, e pode marcar no mapa, viajar ou acompanhar. */
'use strict';

const MISSOES = {
  TIPO: { principal: 'Trama principal', imperio: 'Os quatro tronos', aspecto: 'O que não morre', pessoal: 'História pessoal', secundaria: 'Missão secundária' },
  GRUPO: { solo: 'Um herói sozinho', dupla: 'Exatamente dois heróis', max2: 'No máximo dois heróis', max3: 'No máximo três heróis' },
  /* lugares onde a missão tem o que fazer; primeiro os que valem agora (a condição da ação é verdadeira) */
  onde(id) {
    const agora = [], todos = [];
    for (const [loc, lista] of Object.entries(C.acoes || {})) {
      if (!LOCAIS[loc]) continue;
      for (const a of lista) {
        if (a.missao !== id) continue;
        if (!todos.includes(loc)) todos.push(loc);
        let vale = false;
        try { vale = cond(a.se, a.vinculo ? { dono: (H.grupo().find(h => h.vinculo === a.vinculo) || {}).id } : {}); } catch (e) { vale = false; }
        if (vale && !agora.includes(loc)) agora.push(loc);
      }
    }
    return { agora, todos };
  },
  /* quando uma missão é anunciada, o lugar onde ela começa entra no mapa */
  revelarInicio(id) {
    const o = MISSOES.onde(id);
    const loc = o.agora[0] || o.todos[0];
    if (loc && !G.descobertos[loc]) { G.descobertos[loc] = 1; registrar(`No mapa: ${LOCAIS[loc].n}.`, 'mapa'); return loc; }
    return null;
  },
  abrir(id) {
    const m = C.missoes[id];
    if (!m) return;
    UI.modal({ t: m.n, k: 'largo', html: () => MISSOES.html(id) });
  },
  html(id) {
    const m = C.missoes[id];
    const r = G.missoes[id] || { estado: 'nova', etapa: 0 };
    const etapa = m.etapas && m.etapas[r.etapa];
    const o = MISSOES.onde(id);
    const lista = (o.agora.length ? o.agora : o.todos);
    const locs = lista.map(loc => {
      const L = LOCAIS[loc];
      if (!G.descobertos[loc]) return `<li><b>Um lugar que vocês ainda não conhecem</b><span class="mini"> · ${U.esc(REGIOES[L.reg] ? REGIOES[L.reg].n : '')}</span></li>`;
      const aqui = loc === G.local;
      const rt = aqui ? null : rota(G.local, loc);
      const campo = aqui || rt ? null : VIAGEM.planoCampo({ local: loc });
      const ir = aqui ? '<span class="mini">Vocês estão aqui.</span>'
        : rt ? `<button class="mini-btn" data-a="missao_viajar" data-v="${loc}">Viajar · ${String(rt.dias).replace('.', ',')} dia${rt.dias !== 1 ? 's' : ''}</button>`
        : campo && !campo.mar && !campo.proibido ? `<button class="mini-btn" data-a="missao_campo" data-v="${loc}">Cortar pelo campo · ${String(campo.dias).replace('.', ',')} dias</button>` : '<span class="mini">sem caminho conhecido</span>';
      return `<li><b>${U.esc(L.n)}</b><span class="mini"> · ${U.esc(REGIOES[L.reg] ? REGIOES[L.reg].n : '')}</span><div class="acs"><button class="mini-btn sec" data-a="missao_mapa" data-v="${loc}">Ver no mapa</button>${ir}</div></li>`;
    }).join('');
    const foco = G.missaoFoco === id;
    const estado = { ativa: 'em andamento', concluida: 'concluída', fracassada: 'fracassada', nova: 'ainda não começada' }[r.estado] || r.estado;
    return `<p class="sobre">${U.esc(MISSOES.TIPO[m.tipo] || 'Missão')}${m.reg && REGIOES[m.reg] ? ' · ' + U.esc(REGIOES[m.reg].n) : ''}${m.nv ? ' · nível sugerido ' + m.nv : ''} · ${estado}</p>
      ${m.desc ? `<p>${U.esc(m.desc)}</p>` : ''}
      ${m.grupo && MISSOES.GRUPO[m.grupo] ? `<p class="aviso">${MISSOES.GRUPO[m.grupo]}. Para dividir o grupo, use o botão Grupo.</p>` : ''}
      ${etapa && r.estado === 'ativa' ? `<h4>Agora</h4><p>${U.esc(etapa)}</p>` : ''}
      ${m.etapas && r.estado === 'ativa' && r.etapa > 0 ? `<details><summary class="mini">Etapas cumpridas</summary><ol class="mini">${m.etapas.slice(0, r.etapa).map(e => `<li>${U.esc(e)}</li>`).join('')}</ol></details>` : ''}
      ${locs ? `<h4>Onde</h4><ul class="lista-itens">${locs}</ul>` : '<p class="mini">O próximo passo não está preso a um lugar: ele acontece pelo caminho, ou depende de algo que ainda não aconteceu.</p>'}
      <div class="botoes">${r.estado === 'ativa' ? `<button class="${foco ? 'sec' : ''}" data-a="missao_foco" data-v="${foco ? '' : id}">${foco ? 'Deixar de acompanhar' : 'Acompanhar esta missão'}</button>` : ''}<button class="sec" data-a="missao_diario">Abrir o diário</button><button class="sec" data-a="fechar_modal">Fechar</button></div>`;
  },
  /* faixa no topo do lugar: a missão acompanhada e o próximo passo */
  faixa() {
    const id = G && G.missaoFoco;
    const m = id && C.missoes[id];
    const r = m && G.missoes[id];
    if (!m || !r || r.estado !== 'ativa') return '';
    const o = MISSOES.onde(id);
    const loc = (o.agora.length ? o.agora : o.todos).find(l => G.descobertos[l]);
    return `<div class="faixa missao-foco"><span>Acompanhando <b>${U.esc(m.n)}</b>: ${U.esc((m.etapas || [])[r.etapa] || '')}${loc && loc !== G.local ? ` · em ${U.esc(LOCAIS[loc].n)}` : ''}</span><button class="mini-btn" data-a="missao_ver" data-v="${id}">Detalhes</button></div>`;
  },
  botao: (id, rotulo) => `<button class="link-missao" data-a="missao_ver" data-v="${id}">${U.esc(rotulo)}</button>`
};

Object.assign(ACOES2, {
  missao_ver(v) { MISSOES.abrir(v); },
  missao_mapa(v) { UI.modais = []; G.cena = G.cena || null; UI.aba = 'mapa'; UI.selMapa = v; UI.selPonto = null; UI.render(); },
  missao_viajar(v) { UI.modais = []; if (G.cena || G.combate) { UI.toast('Terminem o que estão fazendo primeiro.', 'mau'); UI.render(); return; } VIAGEM.partir(v); },
  missao_campo(v) { UI.modais = []; if (G.cena || G.combate) { UI.toast('Terminem o que estão fazendo primeiro.', 'mau'); UI.render(); return; } VIAGEM.partirCampo({ local: v }); },
  missao_foco(v) { G.missaoFoco = v || null; UI.toast(v ? 'Missão acompanhada: aparece no topo do lugar.' : 'Missão deixada de lado.'); UI.render(); },
  missao_diario() { UI.modais = []; if (!G.cena && !G.combate) { UI.aba = 'diario'; UI.abaDiario = 'missoes'; } UI.render(); }
});

/* estilo dos links de missão */
(function () {
  if (typeof document === 'undefined' || !document.createElement || !document.head) return;
  const s = document.createElement('style');
  s.textContent = `.link-missao{display:block;width:100%;text-align:left;background:transparent;border:1px solid rgba(201,162,95,.35);color:var(--latao,#c9a25f);padding:10px 14px;margin:6px 0;cursor:pointer;font:inherit}
.link-missao:hover,.link-missao:focus{background:rgba(201,162,95,.08);border-color:var(--latao,#c9a25f)}
.link-missao::after{content:' ›';opacity:.7}
.missao-foco{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
ul.msgs li.missao .link-missao{margin:0;padding:6px 10px}`;
  document.head.appendChild(s);
})();
