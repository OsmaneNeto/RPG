/* Crônicas de Vaelmor — ARRASTAR: controles flutuantes que o jogador pode tirar do caminho.
   Pedido do jogador: "permita movimentar a barra de som, às vezes fica em lugares inconvenientes".
   Vale para o controle de som da tela de título (#trilha_flut) e para o mini player do Menestrel (.menestrel).
   - Arrasta-se pela alça (a barrinha do Menestrel, ou o pontilhado ⠿ do controle de som); botões e o vídeo continuam clicáveis.
   - A posição fica gravada (localStorage, em fração da tela, para valer em qualquer tamanho de janela) e volta na próxima vez.
   - Nunca sai da tela: é presa às bordas ao soltar e quando a janela muda de tamanho (o player do YouTube tem de ficar à vista).
   - Duplo clique na alça devolve ao canto de sempre.
     ARRASTAR.registrar(seletor, { chave, alca })   ARRASTAR.aplicar()   ARRASTAR.resetar(chave) */
'use strict';

const ARRASTAR = (() => {
  const REG = [];
  const PREFIXO = 'vaelmor_pos_';
  const MARGEM = 4;
  const temDom = () => typeof window !== 'undefined' && typeof document !== 'undefined' && !!document.body;
  const ler = k => { try { const v = JSON.parse(localStorage.getItem(PREFIXO + k) || 'null'); return v && isFinite(v.x) && isFinite(v.y) ? v : null; } catch (e) { return null; } };
  const gravar = (k, v) => { try { if (v) localStorage.setItem(PREFIXO + k, JSON.stringify(v)); else localStorage.removeItem(PREFIXO + k); } catch (e) { /* armazenamento bloqueado: só não lembra */ } };

  function css() {
    if (document.getElementById('arrastar-css')) return;
    const s = document.createElement('style'); s.id = 'arrastar-css';
    s.textContent = `
.arr-alca { cursor: grab; touch-action: none; user-select: none; }
.arr-alca:active, .arrastando .arr-alca { cursor: grabbing; }
.arr-pontos { display: inline-block; padding: 0 4px 0 0; opacity: 0.55; font-size: 13px; line-height: 1; letter-spacing: -1px; }
.arr-pontos:hover { opacity: 0.95; }
.arrastando { transition: none !important; opacity: 0.92; }
/* folga: a barra fixa de baixo e o fim da página abrem espaço para o que flutua no rodapé (Menestrel, som, botão Mesa) */
body .cri-rodape, body .rodape-fixo { padding-right: max(16px, env(safe-area-inset-right, 0px), var(--folga-dir, 0px)); padding-left: max(16px, env(safe-area-inset-left, 0px), var(--folga-esq, 0px)); }
#app::after { content: ""; display: block; height: var(--folga-fim, 0px); }`;
    document.head.appendChild(s);
  }
  /* põe o elemento em left/top (px), preso dentro da janela */
  function prender(el, x, y) {
    const r = el.getBoundingClientRect();
    const maxX = Math.max(MARGEM, window.innerWidth - r.width - MARGEM), maxY = Math.max(MARGEM, window.innerHeight - r.height - MARGEM);
    const nx = Math.min(Math.max(MARGEM, x), maxX), ny = Math.min(Math.max(MARGEM, y), maxY);
    el.style.left = nx + 'px'; el.style.top = ny + 'px'; el.style.right = 'auto'; el.style.bottom = 'auto';
    return { nx, ny };
  }
  function restaurar(el, k) {
    const p = ler(k);
    if (!p) { el.style.left = el.style.top = el.style.right = el.style.bottom = ''; return; }
    prender(el, p.x * window.innerWidth, p.y * window.innerHeight);
  }
  function ligar(el, def) {
    css();
    let alca = def.alca ? el.querySelector(def.alca) : null;
    if (!alca) {
      alca = document.createElement('span'); alca.className = 'arr-pontos'; alca.textContent = '⠿';
      el.insertBefore(alca, el.firstChild);
    }
    alca.classList.add('arr-alca');
    alca.title = (alca.title ? alca.title + ' · ' : '') + 'Arraste para mudar de lugar; duplo clique volta ao canto';
    let ini = null;
    alca.addEventListener('pointerdown', ev => {
      if (ev.button !== 0 || (ev.target.closest && ev.target.closest('button, input, select, a, iframe'))) return;
      const r = el.getBoundingClientRect();
      ini = { dx: ev.clientX - r.left, dy: ev.clientY - r.top, id: ev.pointerId };
      try { alca.setPointerCapture(ev.pointerId); } catch (e) { /* nada */ }
      el.classList.add('arrastando');
      ev.preventDefault();
    });
    alca.addEventListener('pointermove', ev => {
      if (!ini || ev.pointerId !== ini.id) return;
      prender(el, ev.clientX - ini.dx, ev.clientY - ini.dy);
    });
    const soltar = ev => {
      if (!ini || (ev && ev.pointerId !== ini.id)) return;
      ini = null; el.classList.remove('arrastando');
      const r = el.getBoundingClientRect();
      gravar(def.chave, { x: r.left / window.innerWidth, y: r.top / window.innerHeight });
      if (typeof def.aoMover === 'function') { try { def.aoMover(el); } catch (e) { /* nada */ } }
      folgas();
    };
    alca.addEventListener('pointerup', soltar);
    alca.addEventListener('pointercancel', soltar);
    alca.addEventListener('dblclick', ev => {
      if (ev.target.closest && ev.target.closest('button, input, select, a, iframe')) return;
      gravar(def.chave, null); restaurar(el, def.chave);
      if (typeof def.aoMover === 'function') { try { def.aoMover(el); } catch (e) { /* nada */ } }
    });
    el._arrastar = def.chave;
    restaurar(el, def.chave);
  }
  /* o que flutua no rodapé e não pode cobrir botão: os controles arrastáveis e o botão Mesa do chat */
  const FLUTUANTES = ['.mesa-botao'];
  const FAIXA = 90;      /* altura da faixa de baixo onde ficam as barras fixas */
  let ultimaFolga = '';
  const visivel = el => { if (!el) return false; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
  const cruza = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  /* nada na frente do player do YouTube (regra do YouTube): o controle de som sai de cima do Menestrel, para o lado ou para cima */
  function afastarDoPlayer() {
    const som = document.querySelector('#trilha_flut'), mn = document.querySelector('.menestrel');
    if (!visivel(som) || !visivel(mn)) return;
    const a = som.getBoundingClientRect(), b = mn.getBoundingClientRect();
    if (!cruza(a, b)) return;
    const W = window.innerWidth;
    let x = b.left - a.width - 8, y = Math.min(a.top, window.innerHeight - a.height - MARGEM);
    if (x < MARGEM) { x = b.right + 8; if (x + a.width > W - MARGEM) { x = Math.min(Math.max(MARGEM, a.left), W - a.width - MARGEM); y = b.top - a.height - 8; if (y < MARGEM) y = b.bottom + 8; } }
    prender(som, x, y);
  }
  function folgas() {
    if (!temDom() || typeof getComputedStyle !== 'function') return;
    afastarDoPlayer();
    const W = window.innerWidth, H = window.innerHeight;
    let dir = 0, esq = 0, fim = 0;
    for (const sel of REG.map(d => d.sel).concat(FLUTUANTES)) {
      const el = document.querySelector(sel); if (!el) continue;
      const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position !== 'fixed') continue;
      const r = el.getBoundingClientRect(); if (!r.width || !r.height || r.bottom < H - FAIXA || r.top > H) continue;
      if (r.left + r.width / 2 >= W / 2) dir = Math.max(dir, W - r.left + 8); else esq = Math.max(esq, r.right + 8);
      fim = Math.max(fim, H - r.top + 8);
    }
    /* tela estreita: a barra não pode ficar sem lugar para os botões */
    if (dir > W * 0.6) dir = 0; if (esq > W * 0.6) esq = 0;
    fim = Math.min(fim, 300);
    const chave = `${Math.round(dir)}|${Math.round(esq)}|${Math.round(fim)}`;
    if (chave === ultimaFolga) return;
    ultimaFolga = chave;
    const b = document.body.style;
    b.setProperty('--folga-dir', Math.round(dir) + 'px'); b.setProperty('--folga-esq', Math.round(esq) + 'px'); b.setProperty('--folga-fim', Math.round(fim) + 'px');
  }
  function aplicar() {
    if (!temDom()) return;
    css();
    for (const def of REG) {
      const el = document.querySelector(def.sel);
      if (el && el._arrastar !== def.chave) ligar(el, def);
    }
    folgas();
  }
  function registrar(sel, def) {
    REG.push(Object.assign({ sel }, def || {}, { chave: (def && def.chave) || sel.replace(/[^a-z0-9]+/gi, '_') }));
    aplicar();
  }
  if (temDom()) {
    window.addEventListener('resize', () => {
      for (const def of REG) { const el = document.querySelector(def.sel); if (el && el._arrastar && ler(def.chave)) restaurar(el, def.chave); }
      folgas();
    });
    /* os controles nascem em momentos diferentes (tela de título, primeiro gesto do Menestrel): confere a cada desenho e de vez em quando */
    if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => { try { aplicar(); } catch (e) { /* nada */ } });
    if (typeof setInterval === 'function') setInterval(() => { try { aplicar(); } catch (e) { /* nada */ } }, 1500);
  }
  return { registrar, aplicar, folgas, resetar: chave => { gravar(chave, null); aplicar(); } };
})();

ARRASTAR.registrar('#trilha_flut', { chave: 'som' });
ARRASTAR.registrar('.menestrel', { chave: 'menestrel', alca: '.mn-barra', aoMover: () => { try { if (typeof MENESTREL !== 'undefined' && MENESTREL._marcar) MENESTREL._marcar(); } catch (e) { /* nada */ } } });

if (typeof module !== 'undefined' && module.exports) module.exports = { ARRASTAR };
