/* Crônicas de Vaelmor — GRAVURA: a grande imagem vertical dos momentos de Queda, à maneira das gravuras
   do século XIX (luz em cima, caos embaixo, diagonais fortes). Tudo pintado por código, com semente.
   Animação limitada (12 quadros por segundo): a luz pulsa, a hoste gira devagar em volta dela, o general
   da hoste desce e sobe um palmo, os caídos afundam devagar, poeira e brasa sobem. Para com a aba escondida;
   parada com "reduzir movimento".

     GRAVURA.html(opc)  -> '<div class="gravura" data-gravura="...">' (o desenho entra no posRender)
     GRAVURA.modal(opc, titulo, textos, botoes) -> abre um modal com a gravura e o texto
     opc: { reino: 'ferro'|'memoria'|'vida'|'veu'|'jade'|null, semente, caidos: [...] (opcional) }

   O que cai em cada reino vem de REINOS (js/culturas_4.js), quando existir: REINOS[id].queda (descrição)
   e REINOS[id].deuses (os primeiros viram as figuras grandes). Sem isso, usa os motivos de cada reino. */
'use strict';

const GRAVURA = {
  W: 720, H: 1000,
  _vivos: [], _loop: 0, _cache: new Map(),

  /* motivos visuais dos que caem, por reino (atributos nas mãos e na cabeça) */
  MOTIVOS: {
    ferro: { cor: [150, 40, 30], cab: 'elmo', mao: 'raio', extra: ['aguia', 'estandarte', 'coluna'] },
    memoria: { cor: [170, 130, 60], cab: 'chacal', mao: 'cetro', extra: ['obelisco', 'disco', 'barca'] },
    vida: { cor: [60, 110, 70], cab: 'coroa', mao: 'bracos', extra: ['roda', 'lotus', 'raizes'] },
    veu: { cor: [50, 90, 120], cab: 'louros', mao: 'tridente', extra: ['anfora', 'coluna', 'onda'] },
    jade: { cor: [70, 120, 100], cab: 'chapeu', mao: 'leque', extra: ['dragao', 'pagode', 'lanterna'] },
    _: { cor: [120, 60, 40], cab: 'coroa', mao: 'raio', extra: ['coluna', 'trono'] }
  },

  rng(s) { let a = 0; s = String(s); for (let i = 0; i < s.length; i++) a = (Math.imul(a ^ s.charCodeAt(i), 2654435761) + i) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; },
  ok() { try { if (typeof document === 'undefined' || !document.createElement) return false; const c = document.createElement('canvas'); return !!(c && c.getContext && c.getContext('2d') && typeof Path2D === 'function'); } catch (e) { return false; } },
  tela(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; },
  quieto() { try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } },

  /* ---------- camadas (pintadas uma vez por semente e reino) ---------- */
  camadas(opc) {
    const chave = `${opc.reino || '_'}|${opc.semente || ''}|${opc.final ? 'f' : ''}`;
    if (GRAVURA._cache.has(chave)) return GRAVURA._cache.get(chave);
    const W = GRAVURA.W, H = GRAVURA.H, r = GRAVURA.rng(chave);
    const M = GRAVURA.MOTIVOS[opc.reino] || GRAVURA.MOTIVOS._;
    const L = { fundo: GRAVURA.tela(W, H), hoste: GRAVURA.tela(W, H), general: GRAVURA.tela(W, H), caidos: GRAVURA.tela(W, H + 80), frente: GRAVURA.tela(W, H), luzX: W * 0.5, luzY: H * 0.17, final: !!opc.final };
    GRAVURA.fundo(L.fundo.getContext('2d'), W, H, r, L);
    GRAVURA.hoste(L.hoste.getContext('2d'), W, H, r, L);
    GRAVURA.general(L.general.getContext('2d'), W, H, r, L);
    GRAVURA.caidos(L.caidos.getContext('2d'), W, H, r, M, opc);
    GRAVURA.frente(L.frente.getContext('2d'), W, H, r, M);
    GRAVURA._cache.set(chave, L);
    if (GRAVURA._cache.size > 6) GRAVURA._cache.delete(GRAVURA._cache.keys().next().value);
    return L;
  },
  fundo(c, W, H, r, L) {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#2a2313'); g.addColorStop(0.35, '#1d1810'); g.addColorStop(0.6, '#120f0b'); g.addColorStop(1, '#070605');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    /* a grande luz */
    let rg = c.createRadialGradient(L.luzX, L.luzY, 10, L.luzX, L.luzY, H * 0.55);
    rg.addColorStop(0, 'rgba(255,246,210,1)'); rg.addColorStop(0.08, 'rgba(250,228,160,0.95)'); rg.addColorStop(0.25, 'rgba(214,170,90,0.6)'); rg.addColorStop(0.55, 'rgba(120,90,40,0.18)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = rg; c.fillRect(0, 0, W, H);
    /* nuvens de gravura: traços curvos em hachura */
    c.lineWidth = 1;
    for (let i = 0; i < 900; i++) {
      const ang = r() * Math.PI * 2, dist = 60 + Math.pow(r(), 0.7) * H * 0.5;
      const x = L.luzX + Math.cos(ang) * dist * 1.25, y = L.luzY + Math.sin(ang) * dist * 0.75 + dist * 0.25;
      if (y > H * 0.62) continue;
      const claro = Math.max(0, 1 - dist / (H * 0.5));
      c.strokeStyle = `rgba(${200 + 55 * claro | 0},${170 + 60 * claro | 0},${110 + 60 * claro | 0},${0.05 + claro * 0.18})`;
      c.beginPath(); c.arc(L.luzX, L.luzY + dist * 0.25, dist, ang, ang + 0.08 + r() * 0.16); c.stroke();
    }
    /* trevas embaixo: massas de fumaça */
    for (let i = 0; i < 60; i++) {
      const x = r() * W, y = H * (0.55 + r() * 0.5), rr = 40 + r() * 140;
      const s = c.createRadialGradient(x, y, 0, x, y, rr);
      s.addColorStop(0, `rgba(${30 + r() * 25 | 0},${22 + r() * 15 | 0},${14},${0.35})`); s.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = s; c.fillRect(x - rr, y - rr, rr * 2, rr * 2);
    }
    /* um clarão de fogo lá no fundo, à direita */
    const f = c.createRadialGradient(W * 0.78, H * 0.62, 0, W * 0.78, H * 0.62, 180);
    f.addColorStop(0, 'rgba(200,90,30,0.35)'); f.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = f; c.fillRect(0, 0, W, H);
  },
  /* um ser alado em silhueta: corpo, cabeça, duas asas, às vezes uma espada */
  alado(c, x, y, s, ang, cor, espada, r) {
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
    c.fillStyle = cor;
    /* asas */
    for (const lado of [-1, 1]) {
      c.beginPath(); c.moveTo(0, -4);
      c.bezierCurveTo(lado * 10, -22, lado * 30, -26, lado * (34 + r() * 8), -14);
      c.bezierCurveTo(lado * 26, -12, lado * 22, -4, lado * 26, 2);
      c.bezierCurveTo(lado * 16, 0, lado * 8, 2, 0, 4); c.fill();
    }
    /* corpo e manto */
    c.beginPath(); c.moveTo(-4, -6); c.quadraticCurveTo(-7, 12, -3 + r() * 2, 26); c.lineTo(5, 26); c.quadraticCurveTo(7, 10, 4, -6); c.fill();
    c.beginPath(); c.arc(0, -10, 4, 0, 6.283); c.fill();
    if (espada) { c.strokeStyle = 'rgba(255,245,220,0.9)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(4, 2); c.lineTo(22, 18); c.stroke(); }
    c.restore();
  },
  hoste(c, W, H, r, L) {
    /* anéis de alados em espiral à volta da luz, maiores e mais escuros para fora */
    const aneis = [[70, 14, 0.35], [120, 22, 0.5], [175, 30, 0.65], [235, 38, 0.82], [300, 44, 1]];
    for (const [raio, n, k] of aneis) {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + r() * 0.2;
        const x = L.luzX + Math.cos(a) * raio * 1.3, y = L.luzY + Math.sin(a) * raio * 0.62 + raio * 0.35;
        if (y > H * 0.6) continue;
        const claro = 1 - k * 0.55;
        const cor = `rgba(${210 * claro + 40 | 0},${180 * claro + 30 | 0},${120 * claro + 20 | 0},${0.55 + 0.4 * (1 - claro)})`;
        GRAVURA.alado(c, x, y, 0.35 + k * 0.75, a + Math.PI / 2 + (r() - 0.5) * 0.6, cor, k > 0.6 && r() < 0.5, r);
      }
    }
    /* a figura de luz e o estandarte (um disco de sol no alto de uma haste, não uma cruz) */
    c.save(); c.translate(L.luzX, L.luzY);
    c.fillStyle = 'rgba(255,250,232,0.92)';
    c.beginPath(); c.moveTo(-14, -8); c.quadraticCurveTo(-26, 50, -20, 92); c.lineTo(20, 92); c.quadraticCurveTo(26, 50, 14, -8); c.closePath(); c.fill();
    c.beginPath(); c.arc(0, -18, 10, 0, 6.283); c.fill();
    c.fillStyle = 'rgba(70,52,22,0.8)';
    if (L.final) { c.fillRect(22, -96, 6, 186); c.fillRect(6, -66, 38, 6); }
    else {
      c.fillRect(22, -70, 4, 160);
      c.strokeStyle = 'rgba(70,52,22,0.85)'; c.lineWidth = 4; c.beginPath(); c.arc(24, -80, 14, 0, 6.283); c.stroke();
      for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.beginPath(); c.moveTo(24 + Math.cos(a) * 17, -80 + Math.sin(a) * 17); c.lineTo(24 + Math.cos(a) * 25, -80 + Math.sin(a) * 25); c.stroke(); }
    }
    c.restore();
  },
  general(c, W, H, r, L) {
    /* o general da hoste mergulha de cabeça para baixo, espada à frente: a grande diagonal */
    const x = W * 0.47, y = H * 0.5;
    c.save(); c.translate(x, y); c.rotate(Math.PI * 0.96);
    const lum = c.createRadialGradient(0, 0, 0, 0, 0, 90); lum.addColorStop(0, 'rgba(255,240,200,0.35)'); lum.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = lum; c.fillRect(-90, -90, 180, 180);
    c.fillStyle = 'rgba(236,222,180,0.95)';
    for (const lado of [-1, 1]) { c.beginPath(); c.moveTo(0, -10); c.bezierCurveTo(lado * 30, -50, lado * 80, -62, lado * 96, -30); c.bezierCurveTo(lado * 70, -30, lado * 56, -10, lado * 62, 6); c.bezierCurveTo(lado * 36, 2, lado * 18, 6, 0, 8); c.fill(); }
    c.beginPath(); c.moveTo(-10, -12); c.quadraticCurveTo(-14, 30, -8, 66); c.lineTo(10, 66); c.quadraticCurveTo(14, 30, 10, -12); c.fill();
    c.beginPath(); c.arc(0, -22, 9, 0, 6.283); c.fill();
    c.strokeStyle = 'rgba(255,250,240,1)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, -30); c.lineTo(0, -120); c.stroke();
    c.restore();
  },
  /* um deus caindo: corpo grande em pose quebrada, atributo na mão, manto de cor */
  deus(c, x, y, s, ang, M, r, i) {
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
    const pele = `rgb(${120 + r() * 40 | 0},${90 + r() * 25 | 0},${62 + r() * 20 | 0})`;
    c.fillStyle = pele;
    c.beginPath(); c.ellipse(0, 0, 16, 26, 0, 0, 6.283); c.fill();                 /* torso */
    c.beginPath(); c.arc(0, -34, 9, 0, 6.283); c.fill();                           /* cabeça */
    c.lineCap = 'round'; c.strokeStyle = pele; c.lineWidth = 7;
    const br = M.mao === 'bracos' ? 4 : 2;
    for (let k = 0; k < br; k++) { const a = -2.2 + k * (br === 2 ? 4.4 : 1.4) + (r() - 0.5) * 0.6; c.beginPath(); c.moveTo(0, -14); c.quadraticCurveTo(Math.cos(a) * 20, -14 + Math.sin(a) * 20, Math.cos(a) * 34, -14 + Math.sin(a) * 34 - 6); c.stroke(); }
    c.lineWidth = 8; c.beginPath(); c.moveTo(-6, 20); c.lineTo(-18, 52 + r() * 8); c.moveTo(6, 20); c.lineTo(22, 46 + r() * 10); c.stroke();
    /* manto */
    c.fillStyle = `rgba(${M.cor[0]},${M.cor[1]},${M.cor[2]},0.92)`;
    c.beginPath(); c.moveTo(-16, 4); c.bezierCurveTo(-40, 20, -30, 50, -50, 70); c.lineTo(10, 40); c.lineTo(18, 10); c.fill();
    /* atributo */
    c.strokeStyle = 'rgba(240,220,150,0.95)'; c.lineWidth = 3;
    if (M.mao === 'raio' && i === 0) { c.beginPath(); c.moveTo(30, -60); c.lineTo(40, -40); c.lineTo(32, -38); c.lineTo(44, -14); c.stroke(); }
    else if (M.mao === 'tridente') { c.beginPath(); c.moveTo(28, -48); c.lineTo(36, 10); c.moveTo(22, -50); c.lineTo(28, -62); c.lineTo(34, -50); c.moveTo(28, -62); c.lineTo(28, -66); c.stroke(); }
    else if (M.mao === 'cetro') { c.beginPath(); c.moveTo(30, -56); c.lineTo(36, 10); c.stroke(); c.beginPath(); c.arc(29, -60, 5, 0, 6.283); c.stroke(); }
    else if (M.mao === 'leque') { c.beginPath(); c.moveTo(30, -44); c.arc(30, -44, 14, -2.6, -0.6); c.closePath(); c.stroke(); }
    /* cabeça */
    c.fillStyle = 'rgba(200,170,90,0.9)';
    if (M.cab === 'elmo') { c.beginPath(); c.arc(0, -36, 10, Math.PI, 0); c.fill(); c.fillRect(-2, -54, 4, 10); }
    else if (M.cab === 'chacal') { c.fillStyle = 'rgba(40,30,20,0.95)'; c.beginPath(); c.moveTo(-8, -38); c.lineTo(-4, -56); c.lineTo(0, -42); c.lineTo(4, -56); c.lineTo(8, -38); c.lineTo(14, -32); c.lineTo(0, -28); c.fill(); }
    else if (M.cab === 'louros') { c.strokeStyle = 'rgba(160,170,90,0.9)'; c.lineWidth = 2; c.beginPath(); c.arc(0, -36, 10, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    else if (M.cab === 'chapeu') { c.fillRect(-12, -46, 24, 4); c.fillRect(-6, -52, 12, 6); }
    else { for (let k = -2; k <= 2; k++) c.fillRect(k * 4 - 1, -48 - Math.abs(k) * -1, 2, 8); }
    c.restore();
  },
  caidos(c, W, H, r, M, opc) {
    const n = 5;
    const pos = [[0.42, 0.66, 1.25, 0.35], [0.22, 0.7, 0.95, -0.9], [0.7, 0.68, 1.0, 2.4], [0.33, 0.83, 0.85, 1.8], [0.62, 0.86, 0.9, -2.2]];
    for (let i = 0; i < n; i++) { const [x, y, s, a] = pos[i]; GRAVURA.deus(c, W * x + (r() - 0.5) * 30, H * y, s * (0.9 + r() * 0.2), a + (r() - 0.5) * 0.4, M, r, i); }
    /* corpos menores, cavalos e feras tombando */
    for (let i = 0; i < 26; i++) {
      const x = r() * W, y = H * (0.62 + r() * 0.4), s = 0.25 + r() * 0.45;
      c.save(); c.translate(x, y); c.rotate(r() * 6.283); c.scale(s, s);
      c.fillStyle = `rgba(${70 + r() * 50 | 0},${50 + r() * 30 | 0},${35 + r() * 20 | 0},0.85)`;
      c.beginPath(); c.ellipse(0, 0, 18, 9, 0, 0, 6.283); c.fill(); c.beginPath(); c.arc(20, -4, 6, 0, 6.283); c.fill();
      c.restore();
    }
    if (opc.final) GRAVURA.pai(c, W, H, r);
    /* uma fera alada escura (o dragão de baixo do quadro), de asas abertas */
    c.save(); c.translate(W * 0.52, H * 0.78); c.rotate(0.3);
    c.fillStyle = 'rgba(30,22,16,0.95)';
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(60, -50, 120, -30, 150, 20); c.lineTo(110, 10); c.lineTo(100, 40); c.lineTo(70, 20); c.lineTo(50, 50); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-30, 30, -10, 60, -40, 90); c.lineTo(-20, 92); c.bezierCurveTo(0, 60, 20, 30, 10, 4); c.fill();
    c.restore();
  },
  /* embaixo de todos: a figura escura que foge, de costas, com o braço sobre a cabeça; a coroa escapa e cai */
  pai(c, W, H, r) {
    const x = W * 0.3, y = H * 0.9;
    c.save(); c.translate(x, y); c.rotate(-0.35);
    c.fillStyle = 'rgba(18,12,10,0.97)';
    for (const lado of [-1, 1]) { c.beginPath(); c.moveTo(0, -30); c.bezierCurveTo(lado * 40, -90, lado * 110, -96, lado * 130, -50); c.lineTo(lado * 108, -52); c.lineTo(lado * 112, -24); c.lineTo(lado * 86, -34); c.lineTo(lado * 84, -6); c.lineTo(lado * 56, -18); c.lineTo(0, -4); c.fill(); }
    c.beginPath(); c.moveTo(-22, -40); c.quadraticCurveTo(-34, 20, -26, 80); c.lineTo(26, 80); c.quadraticCurveTo(34, 20, 22, -40); c.fill();
    c.beginPath(); c.arc(0, -52, 14, 0, 6.283); c.fill();
    c.beginPath(); c.moveTo(-10, -60); c.quadraticCurveTo(-20, -82, -8, -90); c.quadraticCurveTo(-12, -76, -4, -64); c.fill();
    c.beginPath(); c.moveTo(10, -60); c.quadraticCurveTo(20, -82, 8, -90); c.quadraticCurveTo(12, -76, 4, -64); c.fill();
    c.strokeStyle = 'rgba(18,12,10,0.97)'; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(12, -34); c.quadraticCurveTo(34, -60, 6, -74); c.stroke();
    c.restore();
    /* a coroa, já solta no ar */
    c.save(); c.translate(x + 70, y - 120); c.rotate(0.9);
    c.fillStyle = 'rgba(214,168,70,0.95)';
    c.fillRect(-20, 0, 40, 8);
    for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-20 + i * 10, 0); c.lineTo(-15 + i * 10, -14); c.lineTo(-10 + i * 10, 0); c.fill(); }
    c.restore();
  },
  frente(c, W, H, r, M) {
    /* estátuas quebradas, colunas tombadas, um trono virado e o atributo do reino no chão */
    const g = c.createLinearGradient(0, H * 0.82, 0, H);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(5,4,3,0.95)');
    c.fillStyle = g; c.fillRect(0, H * 0.8, W, H * 0.2);
    c.fillStyle = 'rgba(58,48,36,0.95)';
    /* coluna tombada */
    c.save(); c.translate(W * 0.12, H * 0.95); c.rotate(-0.25); c.fillRect(0, -18, 200, 36); for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(40,32,24,0.9)'; c.fillRect(10 + i * 32, -18, 3, 36); } c.restore();
    /* cabeça de estátua no chão */
    c.fillStyle = 'rgba(80,70,56,0.95)'; c.beginPath(); c.ellipse(W * 0.78, H * 0.94, 46, 38, 0.4, 0, 6.283); c.fill();
    c.fillStyle = 'rgba(30,24,18,0.9)'; c.beginPath(); c.ellipse(W * 0.77, H * 0.93, 8, 4, 0.4, 0, 6.283); c.fill(); c.beginPath(); c.ellipse(W * 0.8, H * 0.95, 8, 4, 0.4, 0, 6.283); c.fill();
    /* trono virado */
    c.save(); c.translate(W * 0.5, H * 0.97); c.rotate(1.1); c.fillStyle = 'rgba(60,46,30,0.95)'; c.fillRect(-30, -50, 60, 70); c.fillRect(-36, -90, 10, 50); c.fillRect(26, -90, 10, 50); c.restore();
    /* uma coroa caída */
    c.strokeStyle = 'rgba(210,170,80,0.85)'; c.lineWidth = 3; c.beginPath(); c.ellipse(W * 0.36, H * 0.965, 16, 6, 0, 0, 6.283); c.stroke();
    /* vinheta */
    const v = c.createRadialGradient(W / 2, H * 0.45, H * 0.3, W / 2, H * 0.5, H * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.7)');
    c.fillStyle = v; c.fillRect(0, 0, W, H);
  },

  /* ---------- quadro animado ---------- */
  quadro(est, t) {
    const { c, L } = est, W = GRAVURA.W, H = GRAVURA.H;
    c.drawImage(L.fundo, 0, 0);
    /* a luz pulsa */
    const p = 0.85 + 0.15 * Math.sin(t * 0.9);
    const rg = c.createRadialGradient(L.luzX, L.luzY, 0, L.luzX, L.luzY, 200 * p);
    rg.addColorStop(0, `rgba(255,250,225,${0.35 * p})`); rg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = rg; c.fillRect(0, 0, W, H * 0.5);
    /* a hoste gira devagar, para lá e para cá */
    c.save(); c.translate(L.luzX, L.luzY + 60); c.rotate(Math.sin(t * 0.12) * 0.035); c.translate(-L.luzX, -L.luzY - 60); c.drawImage(L.hoste, 0, 0); c.restore();
    /* os caídos afundam devagar e voltam (laço de 20 s) */
    const desce = (t % 20) / 20 * 40;
    c.globalAlpha = 1; c.drawImage(L.caidos, 0, -40 + desce);
    /* o general desce e sobe um palmo */
    c.drawImage(L.general, 0, Math.sin(t * 0.7) * 8);
    c.drawImage(L.frente, 0, 0);
    /* brasa e poeira subindo */
    for (const b of est.brasas) {
      b.y -= b.v; b.x += Math.sin(t * 2 + b.f) * 0.4;
      if (b.y < H * 0.55) { b.y = H * (0.9 + Math.random() * 0.1); b.x = Math.random() * W; }
      c.fillStyle = b.q ? `rgba(255,150,60,${0.5 + 0.5 * Math.abs(Math.sin(t * 3 + b.f))})` : 'rgba(180,160,130,0.35)';
      c.fillRect(b.x, b.y, b.q ? 2 : 1.5, b.q ? 2 : 1.5);
    }
  },

  /* ---------- HTML e montagem ---------- */
  _pend: {},
  html(opc = {}) {
    const k = `${opc.reino || '_'}|${opc.semente || ''}`;
    GRAVURA._pend[k] = opc;
    GRAVURA._estilo();
    return `<div class="gravura" data-gravura="${U.esc(k)}"><canvas width="${GRAVURA.W}" height="${GRAVURA.H}" aria-label="Gravura: a luz desce e os deuses antigos caem"></canvas></div>`;
  },
  modal(opc, titulo, textos = [], botoes = '') {
    const bts = botoes || '<div class="botoes"><button data-a="fechar_modal">Seguir</button><button class="sec" data-a="fechar_modal">Ficar olhando mais um pouco</button></div>';
    UI.modal({ t: titulo || 'A Queda', k: 'largo gravura-modal', html: () => `<div class="gravura-caixa">${GRAVURA.html(opc)}<div class="texto">${textos.map(t => `<p>${U.esc(t)}</p>`).join('')}${bts}</div></div>` });
  },
  aposRender() {
    if (typeof document === 'undefined' || !document.querySelectorAll) return;
    GRAVURA._vivos = GRAVURA._vivos.filter(e => e.cv.isConnected);
    for (const el of document.querySelectorAll('.gravura[data-gravura]')) {
      const cv = el.querySelector('canvas');
      if (!cv || cv.dataset.vivo) continue;
      const opc = GRAVURA._pend[el.getAttribute('data-gravura')];
      if (!opc || !GRAVURA.ok()) continue;
      cv.dataset.vivo = '1';
      const L = GRAVURA.camadas(opc);
      const est = { cv, c: cv.getContext('2d'), L, brasas: Array.from({ length: 70 }, (_, i) => ({ x: Math.random() * GRAVURA.W, y: GRAVURA.H * (0.55 + Math.random() * 0.45), v: 0.4 + Math.random() * 1.2, f: Math.random() * 6, q: i % 3 === 0 })) };
      GRAVURA.quadro(est, 0);
      if (!GRAVURA.quieto()) GRAVURA._vivos.push(est);
    }
    if (!GRAVURA._loop && GRAVURA._vivos.length) {
      const t0 = Date.now();
      GRAVURA._loop = setInterval(() => {
        GRAVURA._vivos = GRAVURA._vivos.filter(e => e.cv.isConnected);
        if (!GRAVURA._vivos.length) { clearInterval(GRAVURA._loop); GRAVURA._loop = 0; return; }
        if (document.hidden) return;
        const t = (Date.now() - t0) / 1000;
        for (const e of GRAVURA._vivos) { try { GRAVURA.quadro(e, t); } catch (x) { /* nada */ } }
      }, 1000 / 12);
    }
  },
  css: `
.gravura { position: relative; width: 100%; max-width: 520px; margin: 0 auto; aspect-ratio: 720 / 1000; border: 1px solid var(--linha); box-shadow: 0 0 40px rgba(0,0,0,0.6) inset; background: #0a0806; }
.gravura canvas { width: 100%; height: 100%; display: block; filter: sepia(0.25) contrast(1.05); }
.gravura-caixa { display: grid; grid-template-columns: minmax(240px, 420px) 1fr; gap: 1.2rem; align-items: start; }
@media (max-width: 760px) { .gravura-caixa { grid-template-columns: 1fr; } }
`,
  _estilo() {
    if (GRAVURA._temEstilo || typeof document === 'undefined' || !document.head) return;
    GRAVURA._temEstilo = true;
    const s = document.createElement('style'); s.textContent = GRAVURA.css; document.head.appendChild(s);
  }
};
if (typeof UI !== 'undefined' && Array.isArray(UI.posRender)) UI.posRender.push(() => { try { GRAVURA.aposRender(); } catch (e) { /* nada */ } });
