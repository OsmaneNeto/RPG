/* Crônicas de Vaelmor — AMBIENTE: a paisagem de onde o grupo está, em todas as telas.
   Usa os fundos pintados por código (js/fundos.js): região, bioma, tipo do lugar e hora do dia.
   Animação limitada, como em desenho econômico: os planos (céu, longe, meio, frente) andam devagar
   em velocidades diferentes, a névoa respira e poucas partículas (chuva, neve, cinza, vagalumes...)
   correm num canvas a 15 quadros por segundo. Para com a aba escondida e fica parado com
   "reduzir movimento". A imagem nasce depois do desenho da tela (nunca trava o clique) e fica em cache.

   Onde aparece: tela do lugar, cenas (paradas da viagem, encontros na estrada, conversas), chegada
   da viagem (com uma vinheta de cada trecho), combate (ao fundo), masmorra e a prévia no mapa. */
'use strict';

const AMBIENTE = {
  _pend: {},      /* chave -> pedido esperando imagem */
  _fila: [],
  _ocupado: false,
  _parts: [],     /* canvases de partículas vivos */
  _loop: 0,
  _quieto: null,

  quieto() {
    if (AMBIENTE._quieto === null) { try { AMBIENTE._quieto = !!(typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { AMBIENTE._quieto = false; } }
    return AMBIENTE._quieto;
  },
  ok() { return typeof FUNDOS !== 'undefined' && FUNDOS.disponivel && FUNDOS.disponivel(); },

  /* ---------- o que pintar ---------- */
  TIPO: { vila: 'vila', cidade: 'cidade', capital: 'cidade', masmorra: 'masmorra', marco: 'marco', templo: 'templo', porto: 'porto', fortaleza: 'fortaleza', ruina: 'ruina', palacio: 'palacio', aldeia: 'aldeia', santuario: 'santuario', cemiterio: 'cemiterio', campo_batalha: 'campo_batalha', caverna: 'caverna', torre: 'torre', ponte: 'ponte', forca: 'forca', poco: 'poco', moinho: 'moinho', acampamento: 'acampamento', ermo: 'ermo' },
  hora() { return typeof FUNDOS !== 'undefined' ? FUNDOS.hora(G ? G.dia : 1) : 'dia'; },
  comarcaDe(x, y, reg) {
    if (typeof COMARCAS === 'undefined' || x === undefined) return null;
    let melhor = null, d0 = Infinity;
    for (const [id, c] of Object.entries(COMARCAS)) {
      if (!c || c.reg !== reg || !Array.isArray(c.centro)) continue;
      const d = (c.centro[0] - x) ** 2 + (c.centro[1] - y) ** 2;
      if (d < d0) { d0 = d; melhor = id; }
    }
    return melhor;
  },
  doLocal(id, extra = {}) {
    const L = LOCAIS[id];
    if (!L) return null;
    const tipo = AMBIENTE.TIPO[L.capital ? 'capital' : L.tipo] || (L.ermo ? 'ermo' : 'vila');
    return Object.assign({ reg: L.reg, tipo, hora: AMBIENTE.hora(), semente: id, local: id, x: L.x, y: L.y, comarca: L.comarca || AMBIENTE.comarcaDe(L.x, L.y, L.reg) }, extra);
  },
  daEstrada(e, extra = {}) {
    if (!e) return null;
    const A = LOCAIS[e.de], B = LOCAIS[e.para];
    const x = A && B ? (A.x + B.x) / 2 : (e.x !== undefined ? e.x : A ? A.x : undefined);
    const y = A && B ? (A.y + B.y) / 2 : (e.y !== undefined ? e.y : A ? A.y : undefined);
    const reg = e.reg || (B && B.reg) || (A && A.reg);
    return Object.assign({ reg, tipo: e.mar ? 'mar' : e.tipo === 'campo' ? 'campo' : 'estrada', hora: e.dia !== undefined ? FUNDOS.hora(e.dia) : AMBIENTE.hora(), semente: `${e.de || 'campo'}>${e.para || e.dia || ''}`, x, y, comarca: AMBIENTE.comarcaDe(x, y, reg) }, extra);
  },
  /* a cena atual: fundo pedido pela cena, ou a estrada (encontro em viagem), ou o lugar */
  daCena() {
    const cn = G.cena; if (!cn) return null;
    const def = C.cenas[cn.id] || {};
    if (def.fundo && typeof def.fundo === 'object') return Object.assign({ hora: AMBIENTE.hora(), semente: cn.id }, def.fundo);
    if ((cn.origem === 'viagem' || (cn.origem === 'parada' && cn.no === 'ini')) && G.viagem && Array.isArray(G.viagem.diario)) {
      const ult = G.viagem.diario.slice().reverse().find(e => e.tipo === 'trecho' || e.tipo === 'campo');
      if (ult) return AMBIENTE.daEstrada(ult, { semente: cn.id });
    }
    if (G.masmorra && cn.origem === 'masmorra') return AMBIENTE.daMasmorra();
    const p = AMBIENTE.doLocal(G.local);
    if (p && typeof def.fundo === 'string') p.tipo = def.fundo;
    return p;
  },
  daMasmorra() {
    const m = G.masmorra; if (!m) return null;
    const L = LOCAIS[m.local] || LOCAIS[G.local];
    const tipo = L && ['caverna', 'ruina', 'torre', 'cemiterio'].includes(L.tipo) ? (L.tipo === 'ruina' ? 'ruina' : L.tipo) : 'masmorra';
    return AMBIENTE.doLocal(m.local || G.local, { tipo, semente: (m.local || G.local) + ':fundo' });
  },
  doCombate() {
    const st = G.combate; if (!st) return null;
    const o = st.origem || {};
    if (G.masmorra || o.tipo === 'masmorra') return AMBIENTE.daMasmorra();
    if (G.cena) return AMBIENTE.daCena();
    if (G.viagem && Array.isArray(G.viagem.diario)) { const ult = G.viagem.diario[G.viagem.diario.length - 1]; if (ult && (ult.tipo === 'trecho' || ult.tipo === 'campo')) return AMBIENTE.daEstrada(ult); }
    const p = AMBIENTE.doLocal(G.local);
    if (p && ['vila', 'cidade', 'aldeia'].includes(p.tipo) && o.tipo === 'mapa') p.tipo = 'campo';
    return p;
  },
  chave(p) { return p ? [p.reg, p.tipo, p.hora, p.semente, p.local || '', p.bioma || '', p.comarca || ''].join('|') : ''; },

  /* ---------- HTML (o desenho entra depois, no posRender) ---------- */
  /* modo: 'banner' (camadas animadas), 'faixa' (banner baixo das cenas), 'fundo' (atrás do combate), 'mini' (vinheta) */
  html(p, modo = 'banner', conteudo = '') {
    if (!p) return conteudo ? `<div class="amb-sem">${conteudo}</div>` : '';
    const k = AMBIENTE.chave(p) + '#' + modo;
    AMBIENTE._pend[k] = { p, modo };
    const cor = typeof REGIOES !== 'undefined' && REGIOES[p.reg] && REGIOES[p.reg].cor ? REGIOES[p.reg].cor : '#2a2622';
    const classes = String(modo).split(' ').filter(Boolean).map(m => 'amb-' + m).join(' ');
    return `<div class="amb ${classes}" data-amb="${U.esc(k)}" style="--amb-cor:${U.esc(cor)}"><div class="amb-palco" aria-hidden="true"></div>${conteudo ? `<div class="amb-conteudo">${conteudo}</div>` : ''}</div>`;
  },

  /* ---------- depois de cada render: monta o que já tem imagem, agenda o resto ---------- */
  aposRender() {
    if (typeof document === 'undefined' || !document.querySelectorAll) return;
    AMBIENTE._estilo();
    AMBIENTE._parts = AMBIENTE._parts.filter(x => x.cv.isConnected);
    const els = document.querySelectorAll('.amb[data-amb]');
    for (const el of els) {
      if (el.dataset.montado) continue;
      const k = el.getAttribute('data-amb');
      const pd = AMBIENTE._pend[k];
      if (!pd) continue;
      if (!AMBIENTE.ok()) { el.dataset.montado = 'sem'; continue; }
      const pronto = AMBIENTE._pronto(pd);
      if (pronto) AMBIENTE._montar(el, pd, pronto);
      else if (!AMBIENTE._fila.includes(k)) AMBIENTE._fila.push(k);
    }
    AMBIENTE._proximo();
    AMBIENTE._ligarLoop();
  },
  _usaCamadas(modo) { const b = String(modo).split(' ')[0]; return b === 'banner' || b === 'faixa'; },
  /* pintura real em domínio público (js/paisagens.js) vem antes do desenho por código: o desenho é só reserva */
  PART_REG: { brumafunda: 'chuva', vale_putrido: 'moscas', terra_magra: 'poeira', durnhal: 'poeira', cinzal: 'cinza', sahrim: 'areia', aelvarin: 'vagalumes', planicie_rubra: 'poeira', ermo_branco: 'neve', mares_cinzentas: 'chuva', limiar: 'motes' },
  PART_ESTRATO: { subsolo: 'motes', abismo: 'faiscas', interior: 'motes', ceu: null, alto: null },
  real(p) {
    if (typeof PAISAGENS_REAIS === 'undefined' || !PAISAGENS_REAIS.de || !p) return null;
    try {
      const r = PAISAGENS_REAIS.de(p);
      if (!r || !r.src) return null;
      /* dentro e embaixo, uma pintura de paisagem (achada pelo tipo do lugar) seria a vista de fora: só vale a pintura do próprio estrato */
      if (['interior', 'subsolo', 'abismo'].includes(p.estrato) && !String(r.chave || '').includes(p.estrato)) return null;
      const part = r.part !== undefined ? r.part : p.estrato && p.estrato in AMBIENTE.PART_ESTRATO ? AMBIENTE.PART_ESTRATO[p.estrato] : AMBIENTE.PART_REG[p.reg] || null;
      return { real: r, particulas: part, nevoa: typeof r.nevoa === 'number' ? r.nevoa : 0.35 };
    } catch (e) { return null; }
  },
  _pronto(pd) {
    const real = AMBIENTE.real(pd.p);
    if (real) return real;
    const q = FUNDOS.pedido(pd.p);
    if (AMBIENTE._usaCamadas(pd.modo) && !AMBIENTE.quieto()) { const c = FUNDOS.cacheCamadas.get(q.chave); return c ? FUNDOS.camadas(pd.p) : null; }
    return FUNDOS.cache.get(q.chave) ? { url: FUNDOS.url(pd.p) } : null;
  },
  _gerar(pd) {
    if (AMBIENTE._usaCamadas(pd.modo) && !AMBIENTE.quieto()) { const c = FUNDOS.camadas(pd.p); if (c && c.ceu) return c; }
    return { url: FUNDOS.url(pd.p) };
  },
  /* uma imagem por vez, fora do clique */
  _proximo() {
    if (AMBIENTE._ocupado || !AMBIENTE._fila.length) return;
    AMBIENTE._ocupado = true;
    setTimeout(() => {
      const k = AMBIENTE._fila.shift();
      try {
        const pd = AMBIENTE._pend[k];
        const el = pd && document.querySelector(`.amb[data-amb="${CSS && CSS.escape ? CSS.escape(k) : k}"]`);
        if (pd && el && !el.dataset.montado) { const r = AMBIENTE._gerar(pd); if (r && (r.ceu || r.url)) AMBIENTE._montar(el, pd, r, true); else el.dataset.montado = 'sem'; }
        AMBIENTE._ligarLoop();
      } catch (e) { /* um fundo que falha não derruba a tela */ }
      AMBIENTE._ocupado = false;
      AMBIENTE._proximo();
    }, 16);
  },
  _montar(el, pd, r, novo) {
    const palco = el.querySelector('.amb-palco');
    if (!palco) return;
    el.dataset.montado = '1';
    const urlCss = u => `url('${u}')`;
    if (r.real) {
      const R = r.real, f = Array.isArray(R.foco) ? R.foco : [0.5, 0.5];
      const noite = pd.p && (pd.p.hora === 'noite' || pd.p.hora === 'madrugada');
      const tarde = pd.p && (pd.p.hora === 'tarde' || pd.p.hora === 'crepusculo' || pd.p.hora === 'poente');
      const tom = ['amb-tom-' + (R.tom || 'neutro'), noite ? 'amb-noite' : tarde ? 'amb-tarde' : ''].filter(Boolean).join(' ');
      const c = R.credito || {};
      const cred = [c.autor, c.obra, c.ano].filter(Boolean).join(', ');
      const curto = String(pd.modo).split(' ')[0] === 'mini';
      palco.innerHTML = `<div class="amb-plano amb-pintura ${tom}" style="background-image:${urlCss(R.src)};--fx:${(f[0] * 100).toFixed(1)}%;--fy:${(f[1] * 100).toFixed(1)}%"></div><div class="amb-nevoa" style="--amb-nev:${(0.08 + (r.nevoa || 0) * 0.3).toFixed(2)}"></div><canvas class="amb-part"></canvas>${cred && !curto ? `<span class="amb-cred" title="${U.esc(cred + (c.fonte ? ' · ' + c.fonte : ''))}">${U.esc(cred)}</span>` : ''}`;
      if (r.particulas && !AMBIENTE.quieto() && !curto) AMBIENTE._particulas(palco.querySelector('.amb-part'), r.particulas);
    } else if (r.ceu) {
      const W = r.largura || 1434, M = r.margem || 77;
      const larg = (W / (W - 2 * M)) * 100, esq = (M / (W - 2 * M)) * 100;
      const planos = ['ceu', 'longe', 'meio', 'frente'].map((nome, i) => `<div class="amb-plano amb-${nome}" style="background-image:${urlCss(r[nome])};width:${larg.toFixed(2)}%;left:-${esq.toFixed(2)}%;--amb-i:${i}"></div>`).join('');
      const nev = typeof r.nevoa === 'number' ? r.nevoa : 0.5;
      palco.innerHTML = `${planos}<div class="amb-nevoa" style="--amb-nev:${(0.12 + nev * 0.32).toFixed(2)}"></div><canvas class="amb-part"></canvas>`;
      if (r.particulas && !AMBIENTE.quieto()) AMBIENTE._particulas(palco.querySelector('.amb-part'), r.particulas);
    } else if (r.url) {
      palco.innerHTML = `<div class="amb-plano amb-unico" style="background-image:${urlCss(r.url)}"></div>`;
    }
    el.classList.add('amb-pronto');
    if (novo) el.classList.add('amb-novo');
  },

  /* ---------- partículas (15 quadros por segundo, poucas) ---------- */
  PART: {
    chuva: { n: 70, cor: 'rgba(180,195,205,0.35)', vx: -1.2, vy: 9, tam: [8, 14], linha: 1 },
    neve: { n: 55, cor: 'rgba(235,240,245,0.75)', vx: -0.4, vy: 0.9, tam: [1, 2.4], osc: 1 },
    cinza: { n: 45, cor: 'rgba(160,150,145,0.6)', vx: 0.3, vy: 0.6, tam: [1, 2.2], osc: 1 },
    brasas: { n: 22, cor: 'rgba(255,130,60,0.85)', vx: 0.4, vy: -0.8, tam: [1, 2], osc: 1, pisca: 1, baixo: 1 },
    vagalumes: { n: 18, cor: 'rgba(220,240,140,0.9)', vx: 0.15, vy: -0.1, tam: [1.2, 2.2], osc: 2, pisca: 1, baixo: 1 },
    poeira: { n: 30, cor: 'rgba(200,175,130,0.35)', vx: 1.4, vy: 0.1, tam: [1, 2.5], osc: 1 },
    areia: { n: 45, cor: 'rgba(225,205,160,0.4)', vx: 6, vy: 0.4, tam: [4, 9], linha: 1, horiz: 1 },
    moscas: { n: 14, cor: 'rgba(30,30,20,0.85)', vx: 0, vy: 0, tam: [1, 1.6], zigue: 1, baixo: 1 },
    faiscas: { n: 16, cor: 'rgba(255,180,90,0.9)', vx: 0.2, vy: -1.6, tam: [0.8, 1.6], pisca: 1, centro: 1 },
    motes: { n: 26, cor: 'rgba(240,230,200,0.45)', vx: 0.2, vy: -0.15, tam: [0.8, 1.8], osc: 1 }
  },
  _particulas(cv, tipo) {
    const P = AMBIENTE.PART[tipo];
    if (!cv || !P || !cv.getContext) return;
    AMBIENTE._parts.push({ cv, c: cv.getContext('2d'), P, ps: [], w: 0, h: 0 });
  },
  _passo(est) {
    const { cv, c, P } = est;
    const w = cv.clientWidth | 0, h = cv.clientHeight | 0;
    if (!w || !h) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; est.w = w; est.h = h; est.ps = []; }
    const n = Math.round(P.n * Math.min(1.4, w / 900));
    while (est.ps.length < n) est.ps.push(AMBIENTE._nova(P, w, h, true));
    c.clearRect(0, 0, w, h);
    c.fillStyle = P.cor; c.strokeStyle = P.cor; c.lineWidth = 1;
    for (let i = 0; i < est.ps.length; i++) {
      const p = est.ps[i];
      p.f += 0.25;
      let dx = P.vx * p.v, dy = P.vy * p.v;
      if (P.osc) dx += Math.sin(p.f * 0.5) * 0.5 * P.osc;
      if (P.zigue) { dx = (Math.random() - 0.5) * 3; dy = (Math.random() - 0.5) * 3; }
      p.x += dx; p.y += dy;
      const fora = p.y > h + 12 || p.y < -14 || p.x > w + 12 || p.x < -14 || (P.baixo && P.vy < 0 && p.y < h * 0.35);
      if (fora) { est.ps[i] = AMBIENTE._nova(P, w, h, false); continue; }
      let a = 1;
      if (P.pisca) a = 0.35 + 0.65 * Math.abs(Math.sin(p.f * 0.4));
      c.globalAlpha = a;
      if (P.linha) { c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - (P.horiz ? p.t : P.vx * 1.2), p.y - (P.horiz ? 0 : p.t)); c.stroke(); }
      else { c.beginPath(); c.arc(p.x, p.y, p.t, 0, 6.283); c.fill(); }
    }
    c.globalAlpha = 1;
  },
  _nova(P, w, h, ini) {
    const r = Math.random;
    let x = P.centro ? w * (0.38 + r() * 0.24) : r() * w;
    let y;
    if (ini) y = P.baixo ? h * (0.5 + r() * 0.5) : r() * h;
    else if (P.horiz) { x = -8; y = r() * h; }
    else if (P.vy < 0) y = h * (P.baixo ? 0.8 + r() * 0.2 : 1.02);
    else if (P.zigue) y = h * (0.6 + r() * 0.4);
    else y = -8;
    return { x, y, t: P.tam[0] + r() * (P.tam[1] - P.tam[0]), f: r() * 6.28, v: 0.6 + r() * 0.8 };
  },
  _ligarLoop() {
    if (AMBIENTE._loop || !AMBIENTE._parts.length || AMBIENTE.quieto()) return;
    AMBIENTE._loop = setInterval(() => {
      AMBIENTE._parts = AMBIENTE._parts.filter(x => x.cv.isConnected);
      if (!AMBIENTE._parts.length) { clearInterval(AMBIENTE._loop); AMBIENTE._loop = 0; return; }
      if (typeof document !== 'undefined' && document.hidden) return;
      for (const est of AMBIENTE._parts) { try { AMBIENTE._passo(est); } catch (e) { /* nada */ } }
    }, 1000 / 15);
  },
  /* pré-pinta o destino enquanto o grupo ainda lê (sem travar: entra na fila) */
  prepintar(p, modo = 'banner') {
    if (!p || !AMBIENTE.ok()) return;
    const k = AMBIENTE.chave(p) + '#' + modo;
    AMBIENTE._pend[k] = { p, modo };
    setTimeout(() => { try { AMBIENTE._gerar({ p, modo }); } catch (e) { /* nada */ } }, 60);
  },

  /* ---------- estilo ---------- */
  css: `
.amb { position: relative; overflow: hidden; background: linear-gradient(180deg, color-mix(in srgb, var(--amb-cor) 35%, #0d0b0a) 0%, #0d0b0a 85%); isolation: isolate; }
.amb-palco { position: absolute; inset: 0; z-index: 0; }
.amb-plano { position: absolute; top: 0; height: 100%; background-size: cover; background-position: center 32%; background-repeat: no-repeat; will-change: transform; }
.amb-unico { left: 0; width: 100%; }
.amb-novo .amb-palco { animation: amb-entra 0.9s ease-out; }
@keyframes amb-entra { from { opacity: 0; } to { opacity: 1; } }
.amb-longe { animation: amb-deriva 70s ease-in-out infinite alternate; --amb-d: 0.8%; }
.amb-meio { animation: amb-deriva 55s ease-in-out infinite alternate; --amb-d: 1.8%; }
.amb-frente { animation: amb-deriva 42s ease-in-out infinite alternate; --amb-d: 3.2%; }
.amb-ceu { animation: amb-deriva 120s ease-in-out infinite alternate; --amb-d: 0.4%; }
@keyframes amb-deriva { from { transform: translateX(calc(var(--amb-d) * -1)); } to { transform: translateX(var(--amb-d)); } }
.amb-viagem .amb-longe { animation: amb-anda 40s linear infinite alternate; --amb-d: 1.5%; }
.amb-viagem .amb-meio { animation: amb-anda 28s linear infinite alternate; --amb-d: 3%; }
.amb-viagem .amb-frente { animation: amb-anda 18s linear infinite alternate; --amb-d: 5.2%; }
@keyframes amb-anda { from { transform: translateX(var(--amb-d)); } to { transform: translateX(calc(var(--amb-d) * -1)); } }
.amb-nevoa { position: absolute; inset: 35% -10% 0 -10%; background: radial-gradient(ellipse at 30% 70%, rgba(200,200,195,var(--amb-nev)) 0%, transparent 60%), radial-gradient(ellipse at 75% 80%, rgba(200,200,195,calc(var(--amb-nev) * 0.8)) 0%, transparent 55%); mix-blend-mode: screen; animation: amb-respira 23s ease-in-out infinite alternate; pointer-events: none; }
@keyframes amb-respira { from { transform: translateX(-3%); opacity: 0.55; } to { transform: translateX(3%); opacity: 1; } }
.amb-part { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.amb-conteudo { position: relative; z-index: 1; }
.amb::after { content: ''; position: absolute; inset: 0; z-index: 0; pointer-events: none; background: linear-gradient(180deg, rgba(10,8,7,0) 35%, rgba(10,8,7,0.55) 70%, rgba(10,8,7,0.92) 100%); }
.amb-banner { min-height: clamp(320px, 58vh, 720px); box-shadow: 0 18px 40px rgba(0,0,0,0.55), inset 0 0 120px rgba(0,0,0,0.5); display: flex; align-items: flex-end; border: 1px solid var(--linha); border-radius: 4px; margin-bottom: 1rem; }
.amb-banner .amb-conteudo { padding: 1.6rem 1.8rem 1.3rem; background: linear-gradient(180deg, rgba(10,8,7,0) 0%, rgba(10,8,7,0.55) 60%, rgba(10,8,7,0.8) 100%); width: 100%; text-shadow: 0 2px 6px rgba(0,0,0,0.85); }
.amb-banner .local-cab { margin: 0; }
.amb-faixa { height: clamp(230px, 42vh, 520px); box-shadow: 0 14px 32px rgba(0,0,0,0.5), inset 0 0 90px rgba(0,0,0,0.45); border: 1px solid var(--linha); border-radius: 4px; margin: 0 0 0.9rem; }
.amb-faixa::after { background: linear-gradient(180deg, rgba(10,8,7,0) 55%, rgba(10,8,7,0.7) 100%); }
.amb-fundo { position: absolute; inset: 0; z-index: 0; opacity: 0.26; border: 0; pointer-events: none; }
.amb-fundo::after { background: linear-gradient(180deg, rgba(10,8,7,0.2) 0%, rgba(10,8,7,0.85) 75%); }
.amb-fundo .amb-unico { animation: amb-zoom 60s ease-in-out infinite alternate; }
@keyframes amb-zoom { from { transform: scale(1.02); } to { transform: scale(1.09) translateX(-1.5%); } }
/* pintura real: zoom lento centrado no ponto de interesse (Ken Burns), tom do dia e da noite por cima */
.amb-plano.amb-pintura { left: -3%; width: 106%; top: -3%; height: 106%; background-position: var(--fx, 50%) var(--fy, 45%); transform-origin: var(--fx, 50%) var(--fy, 45%); animation: amb-kenburns 80s ease-in-out infinite alternate; filter: saturate(0.88) contrast(1.06); }
@keyframes amb-kenburns { from { transform: scale(1.03) translate(0, 0); } to { transform: scale(1.16) translate(-1.2%, -0.8%); } }
.amb-pintura.amb-tom-frio { filter: saturate(0.8) contrast(1.06) hue-rotate(-6deg); }
.amb-pintura.amb-tom-quente { filter: saturate(0.95) contrast(1.05) sepia(0.12); }
.amb-pintura.amb-tarde { filter: saturate(0.85) contrast(1.06) sepia(0.28) brightness(0.86); }
.amb-pintura.amb-noite { filter: saturate(0.45) contrast(1.1) brightness(0.5) hue-rotate(185deg) sepia(0.15); }
.amb-cred { position: absolute; right: 8px; bottom: 5px; z-index: 3; font-size: 10px; color: rgba(232,221,201,0.55); text-shadow: 0 1px 2px #000; max-width: 46%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: auto; }
.amb-banner .amb-cred { bottom: auto; top: 6px; }
@media (prefers-reduced-motion: reduce) { .amb-plano.amb-pintura { animation: none; } }
.combate.amb-host { position: relative; }
.combate.amb-host > :not(.amb) { position: relative; z-index: 1; }
.amb-mini { height: 84px; border-radius: 3px; border: 1px solid var(--linha); margin: 0.5em 0; }
.amb-mini::after { background: linear-gradient(180deg, rgba(10,8,7,0) 50%, rgba(10,8,7,0.6) 100%); }
.amb-mapa { height: 120px; }
.diario-viagem .amb-mini { height: 70px; }
@media (prefers-reduced-motion: reduce) { .amb-plano, .amb-nevoa, .amb-novo .amb-palco { animation: none !important; } }
`,
  _estilo() {
    if (AMBIENTE._temEstilo || typeof document === 'undefined' || !document.createElement || !document.head) return;
    AMBIENTE._temEstilo = true;
    const st = document.createElement('style'); st.textContent = AMBIENTE.css; document.head.appendChild(st);
  }
};
if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => { try { AMBIENTE.aposRender(); } catch (e) { /* nada */ } });
