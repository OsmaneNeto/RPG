/* Crônicas de Vaelmor — a pintura animada da tela de título.
   Animação limitada: os planos (céu, serras, cidade, chão) são pintados uma vez; só o que se mexe é redesenhado,
   a 15 quadros por segundo: nuvens e névoa derivando, corvos de dois quadros, o enforcado e o sino balançando,
   janelas tremendo, fumaça subindo, cinza caindo. Pausa quando a tela some ou a aba fica oculta. */
'use strict';

const ARTE = {
  FPS: 15,
  W: 1200, H: 520,
  planos: null,
  rodando: false,
  ultimo: 0,
  t0: 0,
  menosMovimento: () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  tela: () => (typeof document !== 'undefined' && document.getElementById ? document.getElementById('arte_titulo') : null),
  novoCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; },

  /* ---------- pintura dos planos, uma vez só ---------- */
  pintar() {
    const W = ARTE.W, Hh = ARTE.H;
    let sem = 1337;
    const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
    const fbm = (x, y, o) => MAPA.fbm(x, y, o);
    const P = { W, H: Hh, janelas: [], fumaca: [], corvos: [], cinza: [] };

    /* céu: gradiente do poente e lua, sem nuvens (elas andam) */
    const ceu = ARTE.novoCanvas(W, Hh); let c = ceu.getContext('2d');
    let g = c.createLinearGradient(0, 0, 0, Hh * 0.75);
    g.addColorStop(0, '#0e0c0d'); g.addColorStop(0.55, '#1d1416'); g.addColorStop(0.85, '#4a1f1a'); g.addColorStop(1, '#6a2a1e');
    c.fillStyle = g; c.fillRect(0, 0, W, Hh);
    const lx = W * 0.23, ly = Hh * 0.24, lr = Hh * 0.065;
    P.lua = { x: lx, y: ly, r: lr };
    g = c.createRadialGradient(lx, ly, lr * 0.6, lx, ly, lr * 6);
    g.addColorStop(0, 'rgba(232,222,204,0.22)'); g.addColorStop(1, 'rgba(232,222,204,0)');
    c.fillStyle = g; c.fillRect(0, 0, W, Hh);
    c.fillStyle = '#d8cfbe'; c.beginPath(); c.arc(lx, ly, lr, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(128,116,104,0.32)';
    for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(lx + (rnd() - 0.5) * lr * 1.3, ly + (rnd() - 0.5) * lr * 1.3, lr * (0.07 + rnd() * 0.14), 0, Math.PI * 2); c.fill(); }
    P.ceu = ceu;

    /* nuvens: textura que emenda nas bordas, com o dobro da largura (deriva sem costura) */
    const NW = Math.ceil(W / 2), NH = Math.ceil(Hh * 0.8 / 2), PER = NW * 2;
    const nuv = ARTE.novoCanvas(PER, NH); c = nuv.getContext('2d');
    const img = c.createImageData(PER, NH); const d = img.data;
    const ruidoN = (x, y) => fbm(x / NW * 5.5, y / NH * 3.2 + 7, 5);
    for (let y = 0; y < NH; y++) for (let x = 0; x < PER; x++) {
      const k = x / PER;
      const n = ruidoN(x, y) * (1 - k) + ruidoN(x - PER, y) * k;
      const v = y / NH, hor = Math.pow(v, 2.2);
      const a = Math.max(0, Math.min(1, (n - 0.42) * 2.6));
      const borda = Math.max(0, 0.07 - Math.abs(n - 0.47)) * 12 * hor;
      const i = (y * PER + x) * 4;
      d[i] = 20 + hor * 40 + borda * 90; d[i + 1] = 16 + hor * 14 + borda * 30; d[i + 2] = 16 + hor * 8 + borda * 10;
      d[i + 3] = Math.min(255, a * 210 + borda * 120);
    }
    c.putImageData(img, 0, 0);
    P.nuvens = nuv; P.nuvensEsc = 2;

    /* névoa: listras horizontais que emendam */
    const FW = 600, FH = 60;
    const nev = ARTE.novoCanvas(FW * 2, FH); c = nev.getContext('2d');
    const imgF = c.createImageData(FW * 2, FH); const df = imgF.data;
    const ruidoF = (x, y) => fbm(x / 90, y / 14 + 3, 4);
    for (let y = 0; y < FH; y++) for (let x = 0; x < FW * 2; x++) {
      const k = x / (FW * 2);
      const n = ruidoF(x, y) * (1 - k) + ruidoF(x - FW * 2, y) * k;
      const perfil = Math.sin(Math.PI * y / FH);
      const i = (y * FW * 2 + x) * 4;
      df[i] = 92; df[i + 1] = 76; df[i + 2] = 72; df[i + 3] = Math.max(0, Math.min(255, (n - 0.3) * 260 * perfil));
    }
    c.putImageData(imgF, 0, 0);
    P.nevoa = nev;

    /* serra ao longe */
    const serra = (ctx, base, amp, freq, cor, s, asp) => {
      ctx.fillStyle = cor; ctx.beginPath(); ctx.moveTo(0, Hh);
      for (let x = 0; x <= W; x += 3) {
        const u = x / W;
        const crista = Math.pow(1 - Math.abs(fbm(u * freq + s, s * 0.37, 5) * 2 - 1), 1.7);
        const dente = 1 - Math.abs(fbm(u * freq * 4 + s * 3, 2.3, 3) * 2 - 1);
        ctx.lineTo(x, Hh * base - amp * Hh * (crista * 0.85 + dente * asp));
      }
      ctx.lineTo(W, Hh); ctx.closePath(); ctx.fill();
    };
    const longe = ARTE.novoCanvas(W, Hh); c = longe.getContext('2d');
    serra(c, 0.6, 0.36, 2.6, '#33282a', 11, 0.22);
    P.longe = longe;

    /* plano do meio e da frente: serra perto, colina com a cidade, chão, cemitério, forca, árvore */
    const perto = ARTE.novoCanvas(W, Hh); c = perto.getContext('2d');
    serra(c, 0.7, 0.24, 3.6, '#211a1b', 23, 0.26);
    const colinaY = x => {
      const u = (x - W * 0.46) / (W * 0.54);
      const topo = Hh * 0.765 - Math.sin(Math.max(0, Math.min(1, u)) * Math.PI * 0.92) * Hh * 0.11 - fbm(u * 6, 9, 3) * Hh * 0.025;
      if (x >= W * 0.46) return topo;
      const k = Math.max(0, Math.min(1, (x - W * 0.26) / (W * 0.2))), s = k * k * (3 - 2 * k);
      return Hh * 0.9 + (topo - Hh * 0.9) * s;
    };
    P.colinaY = colinaY;
    const preto = '#100c0c';
    c.fillStyle = preto; c.beginPath(); c.moveTo(W * 0.26, Hh);
    for (let x = W * 0.26; x <= W; x += 3) c.lineTo(x, colinaY(x));
    c.lineTo(W, Hh); c.closePath(); c.fill();
    const janela = (x, y) => P.janelas.push({ x, y, f: rnd() * 10, v: 0.6 + rnd() * 1.6 });
    const ponta = (x, y, larg, alt) => { c.beginPath(); c.moveTo(x - larg * 0.62, y); c.lineTo(x, y - alt); c.lineTo(x + larg * 0.62, y); c.closePath(); c.fill(); };
    const torre = (x, larg, alt, pt) => {
      const y = colinaY(x) + 4;
      c.fillRect(x - larg / 2, y - alt, larg, alt);
      if (pt) ponta(x, y - alt, larg, larg * pt);
      else for (let k = -larg / 2; k < larg / 2; k += larg / 4) c.fillRect(x + k, y - alt - larg * 0.18, larg / 8, larg * 0.18);
      if (rnd() < 0.7) janela(x - larg * 0.12, y - alt * (0.4 + rnd() * 0.4));
    };
    c.fillStyle = preto;
    const m0 = W * 0.6, m1 = W * 0.985;
    c.beginPath(); c.moveTo(m0, colinaY(m0) + 6);
    for (let x = m0; x <= m1; x += 3) c.lineTo(x, colinaY(x) - Hh * 0.04);
    for (let x = m1; x >= m0; x -= 3) c.lineTo(x, colinaY(x) + 6);
    c.fill();
    for (let x = m0; x <= m1; x += 11) c.fillRect(x, colinaY(x) - Hh * 0.04 - 6, 6, 7);
    for (let x = m0 + 10; x < m1 - 10; x += 14 + rnd() * 16) {
      const y = colinaY(x) - Hh * 0.035, hc = 14 + rnd() * 22, lc = 12 + rnd() * 14;
      c.fillRect(x - lc / 2, y - hc, lc, hc + 6);
      ponta(x, y - hc, lc, lc * (0.6 + rnd() * 0.5));
      if (rnd() < 0.45) janela(x - 2 + rnd() * 3, y - hc * 0.5);
    }
    torre(W * 0.63, 22, 70, 1.4); torre(W * 0.705, 18, 52, 0); torre(W * 0.93, 24, 78, 1.6); torre(W * 0.97, 16, 46, 0);
    /* catedral */
    const cx = W * 0.84, cy = colinaY(cx) - Hh * 0.03;
    c.fillRect(cx - 46, cy - 56, 92, 60); ponta(cx, cy - 56, 92, 30);
    c.fillRect(cx + 30, cy - 120, 22, 120); ponta(cx + 41, cy - 120, 22, 92);
    c.fillRect(cx + 40.3, cy - 232, 1.4, 22);
    P.vitrais = [];
    for (let k = -36; k <= 20; k += 14) P.vitrais.push({ x: cx + k, y: cy, f: rnd() * 10 });
    /* campanário: a arcada mostra o céu; o sino é desenhado à parte, porque balança */
    c.fillStyle = preto;
    const bx = W * 0.755, by = colinaY(bx) + 4, bl = 46, ba = 170;
    c.fillRect(bx - bl / 2 - 4, by - 34, bl + 8, 34);
    c.fillRect(bx - bl / 2, by - ba, bl, ba - 30);
    const arcY = by - ba + 8, arcH = 40;
    c.fillRect(bx - bl / 2 - 5, by - ba - 4, bl + 10, 6);
    ponta(bx, by - ba - 4, bl + 14, 96);
    c.fillRect(bx - 0.8, by - ba - 112, 1.6, 18);
    g = c.createLinearGradient(0, arcY, 0, arcY + arcH);
    g.addColorStop(0, '#4b2c26'); g.addColorStop(1, '#5e3227');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(bx - 15, arcY + arcH); c.lineTo(bx - 15, arcY + 12); c.quadraticCurveTo(bx - 15, arcY, bx, arcY - 2); c.quadraticCurveTo(bx + 15, arcY, bx + 15, arcY + 12); c.lineTo(bx + 15, arcY + arcH); c.closePath(); c.fill();
    c.fillStyle = preto;
    c.fillRect(bx - 15, arcY + 6, 30, 2.4);
    c.fillRect(bx - bl / 2, arcY + arcH, bl, 4);
    P.sino = { x: bx, y: arcY + 7.5, h: 24, w: 22 };
    janela(bx - 3, by - ba * 0.45); janela(bx - 3, by - ba * 0.3);
    for (let i = 0; i < 5; i++) { const fx = W * (0.64 + rnd() * 0.3); P.fumaca.push({ x: fx, y: colinaY(fx) - Hh * 0.08, f: rnd() }); }
    /* chão da frente e estrada */
    const chaoY = x => Hh * 0.83 + Math.sin(x / 140) * 10 + fbm(x / 70, 4, 3) * 22;
    P.chaoY = chaoY;
    const frente = ARTE.novoCanvas(W, Hh); const f = frente.getContext('2d');
    f.fillStyle = '#0a0808'; f.beginPath(); f.moveTo(0, Hh);
    for (let x = 0; x <= W; x += 3) f.lineTo(x, chaoY(x));
    f.lineTo(W, Hh); f.closePath(); f.fill();
    g = f.createLinearGradient(0, Hh, 0, colinaY(W * 0.62));
    g.addColorStop(0, 'rgba(58,46,40,0.30)'); g.addColorStop(1, 'rgba(58,46,40,0.04)');
    f.fillStyle = g;
    f.beginPath(); f.moveTo(W * 0.43, Hh);
    f.bezierCurveTo(W * 0.5, Hh * 0.95, W * 0.45, Hh * 0.89, W * 0.53, Hh * 0.855);
    f.bezierCurveTo(W * 0.585, Hh * 0.83, W * 0.6, colinaY(W * 0.6) + 14, W * 0.607, colinaY(W * 0.607) + 6);
    f.lineTo(W * 0.613, colinaY(W * 0.613) + 6);
    f.bezierCurveTo(W * 0.606, colinaY(W * 0.6) + 16, W * 0.595, Hh * 0.838, W * 0.545, Hh * 0.865);
    f.bezierCurveTo(W * 0.48, Hh * 0.9, W * 0.54, Hh * 0.95, W * 0.49, Hh); f.closePath(); f.fill();
    f.fillStyle = '#0a0808'; f.strokeStyle = '#0a0808';
    for (let i = 0; i < 11; i++) {
      const x = W * (0.03 + rnd() * 0.3), y = chaoY(x) + 2 + rnd() * 6, s = 0.6 + rnd() * 0.6, ang = (rnd() - 0.5) * 0.5;
      f.save(); f.translate(x, y); f.rotate(ang);
      /* estaca de cova com ponta e um prego torto (nada de cruz: símbolo cristão só no epílogo) */
      if (rnd() < 0.6) { f.fillRect(-2 * s, -27 * s, 4 * s, 27 * s); f.beginPath(); f.moveTo(-2 * s, -27 * s); f.lineTo(0, -32 * s); f.lineTo(2 * s, -27 * s); f.closePath(); f.fill(); f.fillRect(1 * s, -19 * s, 4 * s, 1.4 * s); }
      else { f.beginPath(); f.moveTo(-7 * s, 0); f.lineTo(-7 * s, -14 * s); f.quadraticCurveTo(0, -24 * s, 7 * s, -14 * s); f.lineTo(7 * s, 0); f.closePath(); f.fill(); }
      f.restore();
    }
    const fx0 = W * 0.36, fy0 = chaoY(fx0) + 4;
    f.lineWidth = 5; f.beginPath(); f.moveTo(fx0, fy0); f.lineTo(fx0, fy0 - 118); f.lineTo(fx0 + 54, fy0 - 118); f.stroke();
    f.lineWidth = 3; f.beginPath(); f.moveTo(fx0, fy0 - 92); f.lineTo(fx0 + 24, fy0 - 118); f.stroke();
    P.forca = { x: fx0 + 46, y: fy0 - 118 };
    const galho = (x, y, ang, len, w, n) => {
      if (n <= 0 || len < 4) return;
      const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      f.lineWidth = w; f.beginPath(); f.moveTo(x, y); f.lineTo(x2, y2); f.stroke();
      galho(x2, y2, ang - 0.35 - rnd() * 0.35, len * (0.66 + rnd() * 0.12), w * 0.66, n - 1);
      if (rnd() < 0.8) galho(x2, y2, ang + 0.3 + rnd() * 0.4, len * (0.6 + rnd() * 0.14), w * 0.62, n - 1);
    };
    f.lineCap = 'round'; galho(W * 0.11, chaoY(W * 0.11) + 6, -Math.PI / 2 - 0.08, 74, 11, 7); f.lineCap = 'butt';
    for (let i = 0; i < 3; i++) { const x = W * (0.07 + rnd() * 0.08), y = chaoY(W * 0.11) - 60 - rnd() * 40; f.beginPath(); f.ellipse(x, y, 4, 3, 0, 0, Math.PI * 2); f.fill(); f.beginPath(); f.arc(x + 3.5, y - 3, 2, 0, Math.PI * 2); f.fill(); }
    P.perto = perto; P.frente = frente;
    /* corvos voando: cada um com rota, altura, velocidade e fase de asa */
    for (let i = 0; i < 11; i++) P.corvos.push({ x: rnd(), y: Hh * (0.1 + rnd() * 0.32), s: 4 + rnd() * 6, v: 0.004 + rnd() * 0.01, fase: rnd() * 6, sobe: rnd() * 6 });
    for (let i = 0; i < 80; i++) P.cinza.push({ x: rnd() * W, y: rnd() * Hh, v: 6 + rnd() * 14, a: 0.05 + rnd() * 0.14, o: rnd() * 6 });
    /* vinheta */
    const vin = ARTE.novoCanvas(W, Hh); c = vin.getContext('2d');
    g = c.createRadialGradient(W * 0.5, Hh * 0.55, Hh * 0.35, W * 0.5, Hh * 0.55, W * 0.72);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.6)');
    c.fillStyle = g; c.fillRect(0, 0, W, Hh);
    P.vinheta = vin;
    return P;
  },

  /* ---------- um quadro ---------- */
  quadro(cv, t) {
    const P = ARTE.planos, W = P.W, Hh = P.H;
    const c = cv.getContext('2d');
    c.drawImage(P.ceu, 0, 0);
    /* nuvens: duas cópias da textura emendada, andando para a esquerda */
    const esc = P.nuvensEsc, larg = P.nuvens.width * esc;
    const dx = -((t * 5) % larg);
    c.globalAlpha = 0.95;
    c.drawImage(P.nuvens, dx, 0, larg, P.nuvens.height * esc);
    c.drawImage(P.nuvens, dx + larg, 0, larg, P.nuvens.height * esc);
    c.globalAlpha = 1;
    /* a lua aparece e some atrás das nuvens: o halo respira de leve */
    const L = P.lua;
    c.fillStyle = `rgba(232,222,204,${0.03 + 0.02 * Math.sin(t * 0.4)})`;
    c.beginPath(); c.arc(L.x, L.y, L.r * 2.2, 0, Math.PI * 2); c.fill();
    c.drawImage(P.longe, 0, 0);
    ARTE.faixa(c, P.nevoa, Hh * 0.56, 60, t * 9, 0.55);
    c.drawImage(P.perto, 0, 0);
    /* janelas e vitrais tremendo como vela (muda de valor a cada 2 quadros: "em dois") */
    const tq = Math.floor(t * ARTE.FPS / 2);
    for (const j of P.janelas) {
      const a = 0.55 + 0.35 * Math.abs(Math.sin(tq * 0.7 * j.v + j.f));
      c.fillStyle = `rgba(214,150,70,${a})`; c.fillRect(j.x, j.y, 3, 5);
      c.fillStyle = `rgba(214,150,70,${a * 0.16})`; c.beginPath(); c.arc(j.x + 1.5, j.y + 2.5, 7, 0, Math.PI * 2); c.fill();
    }
    for (const v of P.vitrais) {
      const a = 0.38 + 0.18 * Math.abs(Math.sin(tq * 0.45 + v.f));
      c.fillStyle = `rgba(176,110,52,${a})`;
      c.beginPath(); c.moveTo(v.x, v.y - 18); c.lineTo(v.x, v.y - 34); c.lineTo(v.x + 4, v.y - 40); c.lineTo(v.x + 8, v.y - 34); c.lineTo(v.x + 8, v.y - 18); c.fill();
    }
    /* o sino balança devagar na trave */
    const S = P.sino;
    c.save(); c.translate(S.x, S.y); c.rotate(Math.sin(t * 0.9) * 0.09);
    c.fillStyle = '#100c0c';
    const w = S.w, h = S.h;
    c.beginPath(); c.moveTo(-w * 0.2, 1.5);
    c.quadraticCurveTo(-w * 0.26, h * 0.55, -w * 0.4, h * 0.82); c.quadraticCurveTo(-w * 0.54, h * 0.94, -w * 0.52, h);
    c.lineTo(w * 0.52, h); c.quadraticCurveTo(w * 0.54, h * 0.94, w * 0.4, h * 0.82); c.quadraticCurveTo(w * 0.26, h * 0.55, w * 0.2, 1.5);
    c.closePath(); c.fill();
    c.fillRect(-1.5, h, 3, 4);
    c.restore();
    /* fumaça das chaminés */
    for (const s of P.fumaca) for (let k = 0; k < 12; k++) {
      const ciclo = (t * 0.06 + s.f + k / 12) % 1;
      const yy = s.y - ciclo * 120, xx = s.x + ciclo * 40 + Math.sin(ciclo * 6 + s.f * 9) * 5;
      c.fillStyle = `rgba(40,32,30,${0.11 * (1 - ciclo)})`;
      c.beginPath(); c.arc(xx, yy, 5 + ciclo * 22, 0, Math.PI * 2); c.fill();
    }
    ARTE.faixa(c, P.nevoa, Hh * 0.78, 52, t * 16 + 300, 0.75);
    c.drawImage(P.frente, 0, 0);
    /* o enforcado gira na corda, devagar */
    const F = P.forca;
    c.save(); c.translate(F.x, F.y); c.rotate(Math.sin(t * 0.7) * 0.05);
    c.strokeStyle = '#0a0808'; c.fillStyle = '#0a0808'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 26); c.stroke();
    c.translate(0, 26);
    c.beginPath(); c.arc(0, 5, 5, 0, Math.PI * 2); c.fill();
    const giro = 0.75 + 0.25 * Math.cos(t * 0.35);
    c.scale(giro, 1);
    c.beginPath(); c.moveTo(-6, 10); c.lineTo(6, 10); c.lineTo(5, 34); c.lineTo(-5, 34); c.closePath(); c.fill();
    c.fillRect(-4.5, 34, 3.5, 18); c.fillRect(1, 34, 3.5, 17);
    c.restore();
    /* corvos: asa para cima e para baixo, dois quadros */
    c.fillStyle = '#0a0808';
    for (const k of P.corvos) {
      const x = ((k.x + t * k.v) % 1.15 - 0.075) * W;
      const y = k.y + Math.sin(t * 0.5 + k.sobe) * 6;
      const asa = Math.floor(t * 6 + k.fase) % 2 === 0;
      ARTE.corvo(c, x, y, k.s, asa);
    }
    /* cinza caindo de viés */
    for (const p of P.cinza) {
      const y = (p.y + t * p.v) % Hh, x = (p.x + t * p.v * 0.6 + Math.sin(t + p.o) * 3) % W;
      c.fillStyle = `rgba(200,180,160,${p.a})`; c.fillRect(x, y, 1.6, 1.6);
    }
    ARTE.faixa(c, P.nevoa, Hh * 0.95, 70, t * 22 + 700, 0.6);
    c.drawImage(P.vinheta, 0, 0);
  },
  faixa(c, tex, yc, h, desloc, a) {
    const larg = ARTE.W * 2;
    const dx = -(desloc % larg);
    c.globalAlpha = a;
    c.drawImage(tex, dx, yc - h / 2, larg, h);
    c.drawImage(tex, dx + larg, yc - h / 2, larg, h);
    c.globalAlpha = 1;
  },
  corvo(c, x, y, s, asaAlta) {
    c.beginPath();
    if (asaAlta) { c.moveTo(x - s, y - s * 0.55); c.quadraticCurveTo(x - s * 0.4, y - s * 0.2, x, y); c.quadraticCurveTo(x + s * 0.4, y - s * 0.2, x + s, y - s * 0.55); c.quadraticCurveTo(x + s * 0.4, y + s * 0.05, x, y + s * 0.18); c.quadraticCurveTo(x - s * 0.4, y + s * 0.05, x - s, y - s * 0.55); }
    else { c.moveTo(x - s, y + s * 0.35); c.quadraticCurveTo(x - s * 0.45, y - s * 0.1, x, y); c.quadraticCurveTo(x + s * 0.45, y - s * 0.1, x + s, y + s * 0.35); c.quadraticCurveTo(x + s * 0.4, y + s * 0.1, x, y + s * 0.18); c.quadraticCurveTo(x - s * 0.4, y + s * 0.1, x - s, y + s * 0.35); }
    c.fill();
  },

  /* ---------- laço ---------- */
  iniciar() {
    const cv = ARTE.tela();
    if (!cv || !cv.getContext || typeof document === 'undefined' || !document.createElement) return;
    try { if (!ARTE.planos) ARTE.planos = ARTE.pintar(); } catch (e) { console.error(e); return; }
    if (!ARTE.t0) ARTE.t0 = (typeof performance !== 'undefined' ? performance.now() : Date.now());
    if (ARTE.menosMovimento() || typeof requestAnimationFrame !== 'function') { try { ARTE.quadro(cv, 8); } catch (e) { console.error(e); } return; }
    if (ARTE.rodando) return;
    ARTE.rodando = true;
    const passo = agora => {
      const tela = ARTE.tela();
      if (!tela || (typeof UI !== 'undefined' && UI.tela !== 'titulo')) { ARTE.rodando = false; return; }
      if (!(typeof document !== 'undefined' && document.hidden) && agora - ARTE.ultimo >= 1000 / ARTE.FPS) {
        ARTE.ultimo = agora;
        try { ARTE.quadro(tela, (agora - ARTE.t0) / 1000); } catch (e) { console.error(e); ARTE.rodando = false; return; }
      }
      requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }
};
UI.arteTitulo = () => ARTE.iniciar();
UI.posRender.push(() => { if (UI.tela === 'titulo') ARTE.iniciar(); });
