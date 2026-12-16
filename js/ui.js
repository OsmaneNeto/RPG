/* Crônicas de Vaelmor — interface: telas, mapa, viagem, cenas, masmorras, contratos e grupo. */
'use strict';

const UI = {
  tela: 'titulo', aba: 'local', modais: [], toasts: [], selMapa: null, zoom: 1, criandoPara: null, novosHerois: [],

  /* ---------- Renderização ---------- */
  render() {
    const raiz = document.getElementById('app');
    let html = '';
    if (UI.tela === 'titulo') html = UI.telaTitulo();
    else if (UI.tela === 'criacao') html = CRI.render();
    else if (UI.tela === 'grupo_inicial') html = UI.telaGrupoInicial();
    else if (UI.tela === 'final') html = FINAL.html();
    else if (UI.tela === 'prologo' && typeof PROLOGO !== 'undefined') html = PROLOGO.html();
    else html = UI.telaJogo();
    raiz.innerHTML = html + UI.htmlModais() + UI.htmlToasts();
    if (UI.tela === 'jogo' && UI.vista() === 'mapa') MAPA.montar();
    const log = document.querySelector('.cb-log');
    if (log) log.scrollTop = log.scrollHeight;
    const foco = document.querySelector('[data-foco]');
    if (foco) foco.focus({ preventScroll: true });
    /* módulos que precisam agir depois de cada desenho (bolso, mesa, dados, retratos) */
    for (const f of UI.posRender) { try { f(); } catch (e) { console.error(e); } }
  },
  posRender: [],
  vista() {
    if (!G) return 'local';
    if (G.combate) return 'combate';
    if (G.cena) return 'cena';
    if (G.masmorra && !G.masmorra.pausa) return 'masmorra';
    return UI.aba;
  },
  toast(t, k = 'n') {
    const id = U.uid();
    UI.toasts.push({ id, t, k });
    setTimeout(() => { UI.toasts = UI.toasts.filter(x => x.id !== id); const el = document.getElementById('t_' + id); if (el) el.remove(); }, 4200);
    const box = document.querySelector('.toasts');
    if (box) box.insertAdjacentHTML('beforeend', `<div class="toast ${k}" id="t_${id}">${U.esc(t)}</div>`);
  },
  htmlToasts() { return `<div class="toasts" aria-live="polite">${UI.toasts.map(x => `<div class="toast ${x.k}" id="t_${x.id}">${U.esc(x.t)}</div>`).join('')}</div>`; },

  /* ---------- Título ---------- */
  telaTitulo() {
    const saves = Salvar.lista();
    return `<main class="titulo">
      <div class="titulo-arte" aria-hidden="true"><canvas id="arte_titulo" width="1200" height="520"></canvas></div>
      <div class="titulo-txt">
        <p class="sobretitulo">Um RPG de mesa para 1 a 6 jogadores</p>
        <h1>Crônicas de Vaelmor</h1>
        <p class="lead">Em Vaelmor, os mortos não ficam enterrados e os vivos são piores do que eles. Junte seu grupo, escolha seu caminho e descubra o que apodreceu no mundo.</p>
        <div class="botoes">
          <button data-a="nova" data-foco>Nova crônica</button>
          <button class="sec" data-a="importar">Importar save</button>
          ${typeof REDE_MESA_UI !== 'undefined' ? '<button class="sec" data-a="rede_painel">Mesa online</button>' : ''}
          <button class="sec" data-a="ajuda">Como jogar</button>
        </div>
        ${saves.length ? `<h3>Continuar</h3><ul class="saves">${saves.map(s => `<li><button class="save" data-a="carregar" data-v="${U.esc(s.chave)}"><b>${U.esc(s.nome)}</b><span>Dia ${s.dia} · ${U.esc(s.herois.join(', '))}${s.final ? ' · encerrada' : ''}</span><small>${new Date(s.quando).toLocaleString('pt-BR')}</small></button>${typeof GUARDA_UI !== 'undefined' ? `<button class="icone" data-a="sv_pontos" data-v="${U.esc(s.gid || String(s.chave).slice(SAVE_PREFIXO.length))}" aria-label="Pontos de restauração de ${U.esc(s.nome)}" title="Pontos de restauração">⟲</button>` : ''}<button class="icone" data-a="apagar_save" data-v="${U.esc(s.chave)}" aria-label="Apagar ${U.esc(s.nome)}">×</button></li>`).join('')}</ul>` : ''}
        <p class="creditos">Regras baseadas no System Reference Document 5.1 da Wizards of the Coast, sob licença CC BY 4.0. O mundo de Vaelmor, sua história e personagens são originais.</p>
      </div>
    </main>`;
  },
  /* pintura da tela de título: poente doente, serras, cidade murada com campanário, cemitério e forca */
  arteTitulo() {
    const cv = typeof document !== 'undefined' && document.getElementById('arte_titulo');
    if (!cv || !cv.getContext) return;
    const c = cv.getContext('2d');
    if (!c || !c.createImageData) return;
    const W = cv.width, Hh = cv.height;
    let sem = 1337;
    const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
    const fbm = (x, y, o) => MAPA.fbm(x, y, o);
    /* céu em meia resolução: nuvens iluminadas de baixo pelo poente */
    const sw = Math.ceil(W / 2), sh = Math.ceil(Hh / 2);
    const off = document.createElement('canvas'); off.width = sw; off.height = sh;
    const oc = off.getContext('2d');
    const img = oc.createImageData(sw, sh); const d = img.data;
    const luaX = 0.23, luaY = 0.24;
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
      const u = x / sw, v = y / sh;
      const n = fbm(u * 5.5, v * 3.4 + 7, 5), n2 = fbm(u * 13 + 3, v * 8, 3);
      const hor = Math.pow(v, 2.4);
      const dl = Math.hypot((u - luaX) * 2.3, v - luaY), halo = Math.max(0, 1 - dl * 3);
      const nuvem = Math.max(0, n - 0.47) * 2.4;
      const borda = Math.max(0, 0.08 - Math.abs(n - 0.5)) * 10 * hor;
      let r = 13 + hor * 78 + n * 22 + borda * 40, g = 11 + hor * 24 + n * 16 + borda * 14, bl = 13 + hor * 16 + n * 17;
      r -= nuvem * 20 + n2 * 6; g -= nuvem * 15 + n2 * 4; bl -= nuvem * 10;
      r += halo * halo * 62; g += halo * halo * 58; bl += halo * halo * 52;
      const i = (y * sw + x) * 4; d[i] = r; d[i + 1] = g; d[i + 2] = bl; d[i + 3] = 255;
    }
    oc.putImageData(img, 0, 0);
    c.imageSmoothingEnabled = true;
    c.drawImage(off, 0, 0, W, Hh);
    /* lua velada */
    const lx = W * luaX, ly = Hh * luaY, lr = Hh * 0.065;
    let gr = c.createRadialGradient(lx, ly, lr * 0.6, lx, ly, lr * 6);
    gr.addColorStop(0, 'rgba(232,222,204,0.20)'); gr.addColorStop(1, 'rgba(232,222,204,0)');
    c.fillStyle = gr; c.fillRect(0, 0, W, Hh);
    c.fillStyle = '#d8cfbe'; c.beginPath(); c.arc(lx, ly, lr, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(128,116,104,0.32)';
    for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(lx + (rnd() - 0.5) * lr * 1.3, ly + (rnd() - 0.5) * lr * 1.3, lr * (0.07 + rnd() * 0.14), 0, Math.PI * 2); c.fill(); }
    c.fillStyle = 'rgba(22,17,16,0.62)';
    c.beginPath(); c.ellipse(lx + lr * 0.7, ly + lr * 0.32, lr * 2.6, lr * 0.26, -0.06, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(lx - lr * 1.4, ly - lr * 0.5, lr * 1.8, lr * 0.16, 0.04, 0, Math.PI * 2); c.fill();
    /* névoa em faixa */
    const nevoa = (y0, h, a, cor) => { const g = c.createLinearGradient(0, y0 - h, 0, y0 + h); g.addColorStop(0, `rgba(${cor},0)`); g.addColorStop(0.5, `rgba(${cor},${a})`); g.addColorStop(1, `rgba(${cor},0)`); c.fillStyle = g; c.fillRect(0, y0 - h, W, h * 2); };
    /* serras: cristas ásperas, mais claras ao longe */
    const serra = (base, amp, freq, cor, s, asp) => {
      c.fillStyle = cor; c.beginPath(); c.moveTo(0, Hh);
      for (let x = 0; x <= W; x += 3) {
        const u = x / W;
        const crista = Math.pow(1 - Math.abs(fbm(u * freq + s, s * 0.37, 5) * 2 - 1), 1.7);
        const dente = 1 - Math.abs(fbm(u * freq * 4 + s * 3, 2.3, 3) * 2 - 1);
        c.lineTo(x, Hh * base - amp * Hh * (crista * 0.85 + dente * asp));
      }
      c.lineTo(W, Hh); c.closePath(); c.fill();
    };
    serra(0.60, 0.36, 2.6, '#33282a', 11, 0.22);
    nevoa(Hh * 0.58, Hh * 0.05, 0.22, '92,70,66');
    serra(0.70, 0.24, 3.6, '#211a1b', 23, 0.26);
    nevoa(Hh * 0.68, Hh * 0.05, 0.28, '70,56,54');
    /* colina da cidade, à direita */
    const colinaY = x => {
      const u = (x - W * 0.46) / (W * 0.54);
      const topo = Hh * 0.765 - Math.sin(Math.max(0, Math.min(1, u)) * Math.PI * 0.92) * Hh * 0.11 - fbm(u * 6, 9, 3) * Hh * 0.025;
      if (x >= W * 0.46) return topo;
      const k = Math.max(0, Math.min(1, (x - W * 0.26) / (W * 0.2))), s = k * k * (3 - 2 * k);
      return Hh * 0.9 + (topo - Hh * 0.9) * s;
    };
    const preto = '#100c0c';
    c.fillStyle = preto; c.beginPath(); c.moveTo(W * 0.26, Hh);
    for (let x = W * 0.26; x <= W; x += 3) c.lineTo(x, colinaY(x));
    c.lineTo(W, Hh); c.closePath(); c.fill();
    /* cidade murada */
    const janelas = [];
    const janela = (x, y) => janelas.push([x, y]);
    const telhadoPonta = (x, y, larg, alt) => { c.beginPath(); c.moveTo(x - larg * 0.62, y); c.lineTo(x, y - alt); c.lineTo(x + larg * 0.62, y); c.closePath(); c.fill(); };
    const torre = (x, larg, alt, ponta) => {
      const y = colinaY(x) + 4;
      c.fillRect(x - larg / 2, y - alt, larg, alt);
      if (ponta) telhadoPonta(x, y - alt, larg, larg * ponta);
      else for (let k = -larg / 2; k < larg / 2; k += larg / 4) c.fillRect(x + k, y - alt - larg * 0.18, larg / 8, larg * 0.18);
      if (rnd() < 0.7) janela(x - larg * 0.12, y - alt * (0.4 + rnd() * 0.4));
    };
    c.fillStyle = preto;
    /* muralha com ameias */
    const m0 = W * 0.6, m1 = W * 0.985;
    c.beginPath(); c.moveTo(m0, colinaY(m0) + 6);
    for (let x = m0; x <= m1; x += 3) c.lineTo(x, colinaY(x) - Hh * 0.04);
    for (let x = m1; x >= m0; x -= 3) c.lineTo(x, colinaY(x) + 6);
    c.fill();
    for (let x = m0; x <= m1; x += 11) c.fillRect(x, colinaY(x) - Hh * 0.04 - 6, 6, 7);
    /* casas e torres atrás da muralha */
    for (let x = m0 + 10; x < m1 - 10; x += 14 + rnd() * 16) {
      const y = colinaY(x) - Hh * 0.035, hc = 14 + rnd() * 22, lc = 12 + rnd() * 14;
      c.fillRect(x - lc / 2, y - hc, lc, hc + 6);
      telhadoPonta(x, y - hc, lc, lc * (0.6 + rnd() * 0.5));
      if (rnd() < 0.45) janela(x - 2 + rnd() * 3, y - hc * 0.5);
    }
    torre(W * 0.63, 22, 70, 1.4);
    torre(W * 0.705, 18, 52, 0);
    torre(W * 0.93, 24, 78, 1.6);
    torre(W * 0.97, 16, 46, 0);
    /* catedral: nave longa e agulha fina */
    const cx = W * 0.84, cy = colinaY(cx) - Hh * 0.03;
    c.fillRect(cx - 46, cy - 56, 92, 60);
    telhadoPonta(cx, cy - 56, 92, 30);
    c.fillRect(cx + 30, cy - 120, 22, 120);
    telhadoPonta(cx + 41, cy - 120, 22, 92);
    c.fillRect(cx + 40.3, cy - 232, 1.4, 22);
    c.fillRect(cx + 36, cy - 226, 10, 1.4);
    for (let k = -36; k <= 20; k += 14) { c.beginPath(); c.moveTo(cx + k, cy - 18); c.lineTo(cx + k, cy - 34); c.lineTo(cx + k + 4, cy - 40); c.lineTo(cx + k + 8, cy - 34); c.lineTo(cx + k + 8, cy - 18); c.fillStyle = 'rgba(176,110,52,0.5)'; c.fill(); }
    c.fillStyle = preto;
    /* campanário: torre larga, arcada aberta com o sino, telhado em ponta */
    const bx = W * 0.755, by = colinaY(bx) + 4, bl2 = 46, ba = 170;
    c.fillRect(bx - bl2 / 2 - 4, by - 34, bl2 + 8, 34);
    c.fillRect(bx - bl2 / 2, by - ba, bl2, ba - 30);
    const arcY = by - ba + 8, arcH = 40;
    c.fillRect(bx - bl2 / 2 - 5, by - ba - 4, bl2 + 10, 6);
    telhadoPonta(bx, by - ba - 4, bl2 + 14, 96);
    c.fillRect(bx - 0.8, by - ba - 112, 1.6, 18);
    /* arcada: o céu aparece por dentro, e o sino pendurado na trave */
    const ceu = c.createLinearGradient(0, arcY, 0, arcY + arcH);
    ceu.addColorStop(0, '#4b2c26'); ceu.addColorStop(1, '#5e3227');
    c.fillStyle = ceu;
    c.beginPath(); c.moveTo(bx - 15, arcY + arcH); c.lineTo(bx - 15, arcY + 12); c.quadraticCurveTo(bx - 15, arcY, bx, arcY - 2); c.quadraticCurveTo(bx + 15, arcY, bx + 15, arcY + 12); c.lineTo(bx + 15, arcY + arcH); c.closePath(); c.fill();
    c.fillStyle = preto;
    c.fillRect(bx - 15, arcY + 6, 30, 2.4);
    const sx = bx, sy = arcY + 9, sh2 = 24, sw2 = 22;
    c.beginPath();
    c.moveTo(sx - sw2 * 0.2, sy);
    c.quadraticCurveTo(sx - sw2 * 0.26, sy + sh2 * 0.55, sx - sw2 * 0.4, sy + sh2 * 0.82);
    c.quadraticCurveTo(sx - sw2 * 0.54, sy + sh2 * 0.94, sx - sw2 * 0.52, sy + sh2);
    c.lineTo(sx + sw2 * 0.52, sy + sh2);
    c.quadraticCurveTo(sx + sw2 * 0.54, sy + sh2 * 0.94, sx + sw2 * 0.4, sy + sh2 * 0.82);
    c.quadraticCurveTo(sx + sw2 * 0.26, sy + sh2 * 0.55, sx + sw2 * 0.2, sy);
    c.closePath(); c.fill();
    c.fillRect(sx - 1.5, sy + sh2, 3, 4);
    c.fillRect(bx - bl2 / 2, arcY + arcH, bl2, 4);
    janela(bx - 3, by - ba * 0.45); janela(bx - 3, by - ba * 0.3);
    /* janelas acesas */
    for (const [x, y] of janelas) { c.fillStyle = 'rgba(214,150,70,0.75)'; c.fillRect(x, y, 3, 5); c.fillStyle = 'rgba(214,150,70,0.12)'; c.beginPath(); c.arc(x + 1.5, y + 2.5, 7, 0, Math.PI * 2); c.fill(); }
    /* fumaça subindo da cidade */
    for (let i = 0; i < 5; i++) {
      const fx = W * (0.64 + rnd() * 0.3), fy = colinaY(fx) - Hh * 0.08;
      for (let k = 0; k < 14; k++) { c.fillStyle = `rgba(40,32,30,${0.10 - k * 0.006})`; c.beginPath(); c.arc(fx + k * 4 + Math.sin(k) * 4, fy - k * 9, 5 + k * 1.6, 0, Math.PI * 2); c.fill(); }
    }
    nevoa(Hh * 0.79, Hh * 0.045, 0.35, '58,46,44');
    /* chão da frente, estrada para a cidade */
    const chaoY = x => Hh * 0.83 + Math.sin(x / 140) * 10 + fbm(x / 70, 4, 3) * 22;
    c.fillStyle = '#0a0808';
    c.beginPath(); c.moveTo(0, Hh);
    for (let x = 0; x <= W; x += 3) c.lineTo(x, chaoY(x));
    c.lineTo(W, Hh); c.closePath(); c.fill();
    const est = c.createLinearGradient(0, Hh, 0, colinaY(W * 0.62));
    est.addColorStop(0, 'rgba(58,46,40,0.30)'); est.addColorStop(1, 'rgba(58,46,40,0.04)');
    c.fillStyle = est;
    /* estrada de terra serpenteando até o portão */
    c.beginPath(); c.moveTo(W * 0.43, Hh);
    c.bezierCurveTo(W * 0.5, Hh * 0.95, W * 0.45, Hh * 0.89, W * 0.53, Hh * 0.855);
    c.bezierCurveTo(W * 0.585, Hh * 0.83, W * 0.6, colinaY(W * 0.6) + 14, W * 0.607, colinaY(W * 0.607) + 6);
    c.lineTo(W * 0.613, colinaY(W * 0.613) + 6);
    c.bezierCurveTo(W * 0.606, colinaY(W * 0.6) + 16, W * 0.595, Hh * 0.838, W * 0.545, Hh * 0.865);
    c.bezierCurveTo(W * 0.48, Hh * 0.9, W * 0.54, Hh * 0.95, W * 0.49, Hh); c.closePath(); c.fill();
    /* cemitério torto */
    c.fillStyle = '#0a0808'; c.strokeStyle = '#0a0808';
    for (let i = 0; i < 11; i++) {
      const x = W * (0.03 + rnd() * 0.3), y = chaoY(x) + 2 + rnd() * 6, s = 0.6 + rnd() * 0.6, ang = (rnd() - 0.5) * 0.5;
      c.save(); c.translate(x, y); c.rotate(ang);
      if (rnd() < 0.6) { c.fillRect(-2 * s, -30 * s, 4 * s, 30 * s); c.fillRect(-9 * s, -24 * s, 18 * s, 4 * s); }
      else { c.beginPath(); c.moveTo(-7 * s, 0); c.lineTo(-7 * s, -14 * s); c.quadraticCurveTo(0, -24 * s, 7 * s, -14 * s); c.lineTo(7 * s, 0); c.closePath(); c.fill(); }
      c.restore();
    }
    /* forca com um enforcado */
    const fx0 = W * 0.36, fy0 = chaoY(fx0) + 4;
    c.lineWidth = 5; c.beginPath(); c.moveTo(fx0, fy0); c.lineTo(fx0, fy0 - 118); c.lineTo(fx0 + 54, fy0 - 118); c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(fx0, fy0 - 92); c.lineTo(fx0 + 24, fy0 - 118); c.stroke();
    c.lineWidth = 1.4; c.beginPath(); c.moveTo(fx0 + 46, fy0 - 118); c.lineTo(fx0 + 46, fy0 - 92); c.stroke();
    c.save(); c.translate(fx0 + 46, fy0 - 92); c.rotate(0.06);
    c.beginPath(); c.arc(0, 5, 5, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(-6, 10); c.lineTo(6, 10); c.lineTo(5, 34); c.lineTo(-5, 34); c.closePath(); c.fill();
    c.fillRect(-4.5, 34, 3.5, 18); c.fillRect(1, 34, 3.5, 17);
    c.restore();
    /* árvore morta */
    const galho = (x, y, ang, len, w, n) => {
      if (n <= 0 || len < 4) return;
      const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
      galho(x2, y2, ang - 0.35 - rnd() * 0.35, len * (0.66 + rnd() * 0.12), w * 0.66, n - 1);
      if (rnd() < 0.8) galho(x2, y2, ang + 0.3 + rnd() * 0.4, len * (0.6 + rnd() * 0.14), w * 0.62, n - 1);
    };
    c.lineCap = 'round';
    galho(W * 0.11, chaoY(W * 0.11) + 6, -Math.PI / 2 - 0.08, 74, 11, 7);
    c.lineCap = 'butt';
    /* corvos pousados e voando */
    const corvo = (x, y, s) => { c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s * 0.45, y - s * 0.55, x, y - s * 0.1); c.quadraticCurveTo(x + s * 0.45, y - s * 0.55, x + s, y); c.quadraticCurveTo(x + s * 0.4, y - s * 0.25, x, y + s * 0.15); c.quadraticCurveTo(x - s * 0.4, y - s * 0.25, x - s, y); c.fill(); };
    for (let i = 0; i < 12; i++) corvo(W * (0.42 + rnd() * 0.34), Hh * (0.12 + rnd() * 0.3), 4 + rnd() * 6);
    for (let i = 0; i < 3; i++) { const x = W * (0.07 + rnd() * 0.08), y = chaoY(W * 0.11) - 60 - rnd() * 40; c.beginPath(); c.ellipse(x, y, 4, 3, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(x + 3.5, y - 3, 2, 0, Math.PI * 2); c.fill(); }
    /* cinza no ar */
    for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(200,180,160,${0.05 + rnd() * 0.12})`; c.fillRect(rnd() * W, rnd() * Hh * 0.9, 1.5, 1.5); }
    nevoa(Hh * 0.95, Hh * 0.06, 0.3, '40,32,30');
    /* vinheta */
    gr = c.createRadialGradient(W * 0.5, Hh * 0.55, Hh * 0.35, W * 0.5, Hh * 0.55, W * 0.72);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.6)');
    c.fillStyle = gr; c.fillRect(0, 0, W, Hh);
  },

  /* ---------- Grupo inicial ---------- */
  telaGrupoInicial() {
    const hs = UI.novosHerois;
    return `<main class="grupo-ini">
      <header><h2>Seu grupo</h2><p>Até 6 heróis. Cada jogador controla o seu; numa mesa só, passem o mouse ou o celular de mão em mão.</p></header>
      <div class="lista-herois">${hs.map((h, i) => `<article class="hcard"><div><b>${U.esc(h.nome)}</b><span>${SRD.racas[h.raca].n} · ${SRD.classes[h.classe].n}</span><small>${h.jogador ? 'Jogador: ' + U.esc(h.jogador) : ''}</small></div><div class="hcard-ac"><button class="sec" data-a="ver_novo" data-v="${i}">Ficha</button><button class="sec" data-a="tirar_novo" data-v="${i}">Remover</button></div></article>`).join('')}
        ${hs.length < 6 ? `<div class="add"><button data-a="criar_heroi">Criar herói</button><button class="sec" data-a="heroi_rapido">Herói aleatório</button></div>` : ''}</div>
      <section class="config">
        <label>Nome da crônica<input id="cfg_nome" value="${U.esc(UI.cfgNome || 'A Crônica de ' + (hs[0] ? hs[0].nome.split(' ')[0] : 'Vaelmor'))}" maxlength="50"></label>
        <fieldset class="dific"><legend>Dificuldade</legend>
          ${[['narrativa', 'Narrativa', 'Inimigos mais fracos. Para quem quer a história.'], ['padrao', 'Padrão', 'As regras do SRD como são.'], ['implacavel', 'Implacável', 'Inimigos mais fortes. A morte é permanente: ninguém volta pelo Limiar.']].map(([v, n, d]) => `<label class="radio"><input type="radio" name="dif" value="${v}"${(UI.cfgDif || 'padrao') === v ? ' checked' : ''}><b>${n}</b><span>${d}</span></label>`).join('')}
        </fieldset>
      </section>
      <footer class="rodape-fixo"><button class="sec" data-a="voltar_titulo">Voltar</button><button data-a="comecar" ${hs.length ? '' : 'disabled'}>Começar a crônica</button></footer>
    </main>`;
  },
  fecharCriacao() { UI.tela = UI.criandoPara === 'jogo' ? 'jogo' : 'grupo_inicial'; UI.render(); },
  confirmarHeroi(h) {
    if (UI.criandoPara === 'jogo') {
      const alvo = Math.max(1, Math.round(H.todos().reduce((s, x) => s + x.nivel, 0) / Math.max(1, H.todos().length)) - 1);
      autoNivel(h, alvo);
      h.local = G.local; aprontarBagagem(h);
      G.herois.push(h); G.grupo.push(h.id);
      registrar(`${h.nome} se junta à crônica no nível ${h.nivel}.`);
      UI.tela = 'jogo'; Salvar.gravar();
      UI.toast(`${h.nome} entrou no grupo (nível ${h.nivel}).`, 'bom');
    } else { UI.novosHerois.push(h); UI.tela = 'grupo_inicial'; }
    UI.render();
  },

  /* ---------- Tela de jogo ---------- */
  telaJogo() {
    const v = UI.vista();
    let main = '';
    if (v === 'combate') main = CBUI.html();
    else if (v === 'cena') main = UI.htmlCena();
    else if (v === 'masmorra') main = UI.htmlMasmorra();
    else if (v === 'mapa') main = UI.htmlMapa();
    else if (v === 'diario') main = UI.htmlDiario();
    else main = UI.htmlLocal();
    const bloqueado = ['combate', 'cena', 'masmorra'].includes(v);
    const abas = [['local', 'Local'], ['mapa', 'Mapa'], ['diario', 'Diário']];
    return `<div class="jogo v-${v}">
      <header class="topo">
        <div class="marca"><b>Vaelmor</b><span>${U.esc(G.nome)}</span></div>
        <nav class="abas">${abas.map(([id, n]) => `<button class="aba${UI.aba === id && !bloqueado ? ' ativa' : ''}" data-a="aba" data-v="${id}" ${bloqueado ? 'disabled' : ''}>${n}</button>`).join('')}
          <button class="aba" data-a="mochila">Bolsos${typeof BOLSOUI !== 'undefined' && BOLSOUI.pendentes() ? ' <small>(' + BOLSOUI.pendentes() + ')</small>' : ''}</button>${typeof BIBLIOTECA !== 'undefined' ? '<button class="aba" data-a="biblioteca">Biblioteca</button>' : ''}<button class="aba" data-a="gerir_grupo" ${bloqueado ? 'disabled' : ''}>Grupo</button></nav>
        <div class="estado"><span title="Dia da crônica">Dia <b>${Math.floor(G.dia)}</b></span><span title="O dinheiro de todos somado (cada um tem o seu bolso)"><b>${BOLSO.texto(BOLSO.grupoValor())}</b></span>
          ${G.sino > 0 ? `<span class="sino" title="Algo dobra ao longe">${Array.from({ length: 10 }, (_, i) => `<i class="${i < G.sino ? 'on' : ''}"></i>`).join('')}</span>` : ''}
          <button class="icone" data-a="menu" aria-label="Menu">☰</button></div>
      </header>
      <main class="palco">${main}</main>
      <aside class="lateral">${UI.htmlHerois()}</aside>
    </div>`;
  },
  htmlHerois() {
    const grupo = H.grupo();
    const outros = H.todos().filter(h => !G.grupo.includes(h.id));
    const card = (h, ativo) => {
      const max = H.pvMax(h);
      const pct = U.clamp(h.pv / max * 100, 0, 100);
      const sobe = H.podeSubir(h);
      const prox = H.xpProximo(h);
      const xpPct = prox ? U.clamp((h.xp - SRD.XP[h.nivel - 1]) / (prox - SRD.XP[h.nivel - 1]) * 100, 0, 100) : 100;
      const vez = G.combate && G.combate.aguardando === h.id;
      return `<button class="hmini${ativo ? '' : ' longe'}${vez ? ' vez' : ''}${h.pv <= 0 ? ' caido' : ''}" data-a="ficha" data-v="${h.id}">
        ${h.imagem ? `<img class="hm-img" src="${h.imagem}" alt="">` : ''}<span class="hm-nome">${U.esc(h.nome)}${sobe ? ' <em class="sobe">nível!</em>' : ''}</span>
        <span class="hm-sub">${SRD.classes[h.classe].n} ${h.nivel}${h.jogador ? ' · ' + U.esc(h.jogador) : ''}${ativo ? '' : ' · ' + LOCAIS[h.local].n}</span>
        <span class="barra pv"><i style="width:${pct}%"></i><b>${Math.max(0, h.pv)}/${max}${h.pvTemp ? ' +' + h.pvTemp : ''}</b></span>
        <span class="barra xp"><i style="width:${xpPct}%"></i></span>
        <span class="hm-bolso">${U.esc(BOLSO.texto(BOLSO.valor(h)))} · ${qtdItem(h, 'racao')} raç.</span>
        <span class="hm-tags">${h.alcunha ? `<i class="cond alcunha" title="Como a estrada chama ${U.esc(h.nome)}">${U.esc(h.alcunha)}</i>` : ''}${h.inspMesa ? '<i class="cond bom" title="Inspiração dada pela mesa: vantagem no próximo teste">inspirado</i>' : ''}${h.fome > 0 ? `<i class="cond" title="Dias sem comer. Passando de ${COMIDA.limite(h)}, cada dia dá um nível de exaustão.">fome ${h.fome}</i>` : ''}${h.exaustao > 0 ? `<i class="cond" title="Exaustão (SRD): 1 desvantagem em testes de atributo; 3 também em ataques e salvaguardas; 4 PV máximos pela metade; 6 morte.">exaustão ${h.exaustao}</i>` : ''}${(h.dons || []).includes('marca_ladrao') ? '<i class="cond" title="Marca de ladrão">marcado</i>' : ''}${h.trevas ? `<i class="trevas" title="Trevas ${h.trevas}">◆${h.trevas}</i>` : ''}${(h.conds || []).map(c => `<i class="cond${SRD.cond[c.id] && SRD.cond[c.id].bom ? ' bom' : ''}" title="${U.esc(SRD.cond[c.id] ? SRD.cond[c.id].d : '')}">${SRD.cond[c.id] ? SRD.cond[c.id].n : c.id}</i>`).join('')}${h.forma ? `<i class="cond bom">${h.forma.n}</i>` : ''}</span>
      </button>`;
    };
    const npc = G.aliados.map(a => BEST[a] ? `<div class="npc-mini">${BEST[a].n}</div>` : '').join('');
    return `<h3 class="lat-tit">Grupo em ${LOCAIS[G.local].n}</h3>${grupo.map(h => card(h, true)).join('')}${npc ? `<h4 class="lat-tit">Aliados</h4>${npc}` : ''}
      ${outros.length ? `<h4 class="lat-tit">Em outro lugar</h4>${outros.map(h => card(h, false)).join('')}` : ''}
      ${G.mortos.length ? `<h4 class="lat-tit">Os que se foram</h4><ul class="mortos">${G.mortos.map(m => `<li>${U.esc(m.nome)} <small>dia ${Math.floor(m.dia)}</small></li>`).join('')}</ul>` : ''}`;
  },

  /* ---------- Local ---------- */
  acoesLocal() {
    const L = LOCAIS[G.local];
    const g = H.grupo();
    const out = [];
    for (const [i, a] of (C.acoes[G.local] || []).entries()) {
      const chave = `a:${G.local}:${i}`;
      if (a.uma && G.usados[chave]) continue;
      let dono = null;
      if (a.vinculo) {
        const cands = g.filter(h => h.vinculo === a.vinculo);
        dono = cands.find(h => cond(a.se, { dono: h.id, vinculo: a.vinculo }));
        if (!dono) continue;
      } else if (!cond(a.se)) continue;
      let bloq = null;
      const m = a.missao && C.missoes[a.missao];
      const regra = a.solo ? 'solo' : a.dupla ? 'dupla' : m ? m.grupo : null;
      if (regra === 'solo' && g.length !== 1) bloq = dono ? `${dono.nome} precisa ir sozinh${H.genero(dono, 'o')}. Deixe o resto do grupo para trás (botão Grupo).` : 'Só pode ser feito por um herói sozinho. Divida o grupo no botão Grupo.';
      if (regra === 'dupla' && g.length !== 2) bloq = 'Precisa de exatamente dois heróis. Divida o grupo no botão Grupo.';
      if (regra === 'max2' && g.length > 2) bloq = 'No máximo dois heróis. Divida o grupo no botão Grupo.';
      if (regra === 'max3' && g.length > 3) bloq = 'No máximo três heróis. Divida o grupo no botão Grupo.';
      if (a.solo && dono && g.length === 1 && g[0].id !== dono.id) bloq = `Só ${dono.nome} pode fazer isso.`;
      out.push({ chave, a, dono: dono ? dono.id : null, bloq, pessoal: !!a.vinculo });
    }
    return out;
  },
  htmlLocal() {
    /* fora da superfície (céu, alto, interior, subsolo, abismo, bairro), a tela é a do ambiente (js/mundo_adapt.js) */
    const telaAmb = typeof AMB_ADAPT !== 'undefined' ? AMB_ADAPT.ui.local() : null;
    if (telaAmb) return telaAmb;
    const L = LOCAIS[G.local];
    const R = REGIOES[L.reg];
    const acoes = UI.acoesLocal();
    const serv = L.serv || [];
    const btn = (a, v, t, desc, k = '') => `<button class="acao ${k}" data-a="${a}" data-v="${U.esc(v || '')}"><b>${t}</b>${desc ? `<span>${desc}</span>` : ''}</button>`;
    let html = `<section class="local">
      ${(() => { const cab = `<header class="local-cab"><p class="sobre">${R.n}${L.capital ? ' · capital' : ''}</p><h2>${L.n}</h2><p class="clima">${U.pick(R.clima)}</p></header>`; return typeof AMBIENTE !== 'undefined' ? AMBIENTE.html(AMBIENTE.doLocal(G.local), 'banner', cab) : cab; })()}
      ${G.viagem ? `<div class="faixa">Em viagem para <b>${G.viagem.destino && LOCAIS[G.viagem.destino] ? LOCAIS[G.viagem.destino].n : 'o campo aberto'}</b>. <button data-a="continuar_viagem">Continuar viagem</button><button class="sec" data-a="parar_viagem">Parar aqui</button></div>` : ''}
      ${typeof MISSOES !== 'undefined' ? MISSOES.faixa() : ''}
      <p class="desc">${L.desc}</p>`;
    const historia = acoes.filter(x => !x.pessoal);
    const pessoais = acoes.filter(x => x.pessoal);
    if (historia.length) html += `<h3>O que chama a atenção</h3><div class="acoes">${historia.map(x => x.bloq ? `<div class="acao bloq"><b>${U.esc(x.a.t)}</b><span>${U.esc(x.bloq)}</span></div>` : btn('acao_local', x.chave, U.esc(x.a.t), x.a.missao && C.missoes[x.a.missao] ? C.missoes[x.a.missao].n : '', 'hist')).join('')}</div>`;
    if (pessoais.length) html += `<h3>Histórias pessoais</h3><div class="acoes">${pessoais.map(x => x.bloq ? `<div class="acao bloq"><b>${U.esc(x.a.t)}</b><span>${U.esc(x.bloq)}</span></div>` : btn('acao_local', x.chave, U.esc(x.a.t), `A história de ${U.esc(H.porId(x.dono).nome)}`, 'pess')).join('')}</div>`;
    const cts = (G.contratoAtivo || []).filter(c => c.destino === G.local && !c.masmorra);
    if (cts.length) html += `<h3>Contratos</h3><div class="acoes">${cts.map(c => btn('cumprir', c.id, `Cumprir: ${U.esc(c.nome)}`, U.esc(c.desc), 'ct')).join('')}</div>`;
    const sv = [];
    if (serv.includes('taverna')) { sv.push(btn('estalagem', '', `Dormir em ${L.estalagem || 'na estalagem'}`, `Descanso longo seguro · de ${BOLSO.texto(10)} a ${BOLSO.texto(200)} por cabeça`)); sv.push(btn('rumores', '', 'Ouvir rumores', 'O que se fala nas mesas')); }
    if (serv.includes('templo')) sv.push(btn('templo', '', 'Templo', 'Cura, purificação e os mortos'));
    if (serv.includes('loja') && L.loja) sv.push(btn('loja', L.loja, LOJAS[L.loja].n, 'Comprar e vender'));
    if (serv.includes('ferreiro')) sv.push(btn('loja', 'mercenario', 'Ferreiro', 'Armas e armaduras'));
    if (serv.includes('quadro')) sv.push(btn('quadro', '', 'Quadro de avisos', 'Contratos e recompensas'));
    if (serv.includes('porto')) sv.push(btn('aba', 'mapa', 'Cais', 'Barcos para as ilhas (veja as rotas no mapa)'));
    if (L.mas) {
      const ms = G.masmorras[G.local];
      const limpa = ms && ms.limpa && G.dia < ms.renova;
      sv.push(limpa ? `<div class="acao bloq"><b>${L.mas.n}</b><span>Vocês já limparam este lugar. Algo vai voltar a morar lá em ${Math.ceil(ms.renova - G.dia)} dias.</span></div>` : btn('masmorra', '', `Explorar: ${L.mas.n}`, `Masmorra · nível ${L.mas.nv}+ · ${L.mas.salas} salas`, 'mas'));
    }
    if (sv.length) html += `<h3>${serv.length ? 'Serviços' : 'Lugares'}</h3><div class="acoes">${sv.join('')}</div>`;
    const proprio = [typeof DIALOGO !== 'undefined' && DIALOGO.botaoLocal ? DIALOGO.botaoLocal() : '', typeof IMPROVISO !== 'undefined' ? IMPROVISO.botaoLocal() : ''].filter(Boolean);
    if (proprio.length) html += `<h3>Por conta de vocês</h3><div class="acoes">${proprio.join('')}</div>`;
    /* os ambientes do lugar (js/mundo_adapt.js): o relato, os pontos e o painel "Para onde" */
    if (typeof AMB_ADAPT !== 'undefined') html += AMB_ADAPT.ui.superficie();
    html += `<h3>No caminho</h3><div class="acoes">
      ${btn('explorar', '', 'Explorar os arredores', 'Meio dia de caminhada: achados, encontros, perigos')}
      ${!serv.includes('taverna') ? btn('acampar', '', 'Acampar', 'Descanso longo ao relento · risco de emboscada') : ''}
      ${btn('descanso_curto', '', 'Descanso curto', 'Uma hora para enfaixar feridas e gastar dados de vida')}
      ${btn('aba', 'mapa', 'Viajar', 'Abrir o mapa')}
    </div></section>`;
    return html;
  },

  /* ---------- Mapa ---------- */
  htmlMapa() {
    const sel = UI.selMapa && LOCAIS[UI.selMapa];
    const dias = d => `${String(d).replace('.', ',')} dia${d !== 1 ? 's' : ''}`;
    const campo = alvo => {
      const pl = VIAGEM.planoCampo(alvo);
      if (!pl) return '';
      if (pl.mar) return '<p class="mini">Pelo campo, não dá: há mar no caminho.</p>';
      if (pl.proibido) return '<p class="mini">Pelo campo, algo nesse rumo faz os pés pararem sozinhos.</p>';
      return `<button class="sec" data-a="viajar_campo" data-v="${alvo.local || alvo.x + ',' + alvo.y}">Cortar pelo campo · ${dias(pl.dias)} sem estrada</button>`;
    };
    /* o reino do lugar ou do ponto escolhido (macromapa): no zoom afastado vem primeiro e maior */
    const reinoDe = (x, y, reg) => { try { if (typeof MAPA !== 'undefined' && MAPA.reinoEm && x != null) { const r = MAPA.reinoEm(x, y); if (r) return r; } } catch (e) { /* */ } return reg && typeof REINOS !== 'undefined' ? (Object.keys(REINOS).find(id => (REINOS[id].regioes || []).includes(reg)) || 'sem_reino') : null; };
    const blocoReino = (id, grande) => {
      if (!id || typeof REINOS === 'undefined') return '';
      const R = REINOS[id], n = R ? R.n : 'Terras sem Reino', tit = R ? R.titulo || '' : 'onde nenhum Pilar governa';
      return `<div class="mapa-reino${grande ? ' grande' : ''}"><p class="sobre">${grande ? 'Reino' : 'No reino'}</p><b>${U.esc(n)}</b>${tit ? `<span>${U.esc(tit)}</span>` : ''}<button class="sec" data-a="mapa_reino" data-v="${U.esc(id)}">Conhecer o reino</button></div>`;
    };
    const afastado = typeof MAPA !== 'undefined' && MAPA.vistaDeReinos && MAPA.vistaDeReinos();
    let info = '<p class="mini">Toque num lugar do mapa, ou em qualquer ponto de terra para atravessar o campo até lá. Estradas pontilhadas cruzam o mar e exigem barco.</p>' + '<p class="mini">Com o mapa bem afastado, aparecem os reinos: toque no território de um para conhecê-lo.</p>';
    if (sel) {
      const r = UI.selMapa === G.local ? null : rota(G.local, UI.selMapa);
      const custo = r ? BOLSO.pc(custoBarco(r)) : 0;
      const falta = custo > BOLSO.grupoValor();
      const pelaEstrada = r ? `<p class="mini">${dias(r.dias)} de viagem${r.mar ? ', parte por mar' : ''}${custo ? ` · passagem ${BOLSO.texto(custo)}` : ''} · ${r.passos.length - 1 > 0 ? `passa por ${r.passos.length - 1} parada${r.passos.length - 1 !== 1 ? 's' : ''}` : 'direto, sem paradas'}</p><button data-a="viajar" data-v="${UI.selMapa}" ${falta ? 'disabled' : ''}>Pela estrada até ${sel.n}</button>${falta ? '<p class="aviso">Falta dinheiro para a passagem.</p>' : ''}` : '<p class="mini">Vocês não conhecem uma estrada até lá.</p>';
      info = `<h3>${sel.n}</h3>${typeof AMBIENTE !== 'undefined' ? AMBIENTE.html(AMBIENTE.doLocal(UI.selMapa), 'mini mapa') : ''}<p class="sobre">${REGIOES[sel.reg].n} · nível sugerido ${REGIOES[sel.reg].nv.join('–')}</p><p>${sel.desc || ''}</p>${blocoReino(reinoDe(null, null, sel.reg), false)}
        ${UI.selMapa === G.local ? '<p class="mini">Vocês estão aqui.</p>' : `<div class="botoes">${pelaEstrada}${campo({ local: UI.selMapa })}</div>`}`;
    } else if (UI.selPonto) {
      const pt = UI.selPonto;
      const reg = MAPA.regiao(pt.x, pt.y);
      const R = REGIOES[reg];
      const rid = reinoDe(pt.x, pt.y, reg);
      info = `${afastado ? blocoReino(rid, true) : ''}<h3>Campo aberto</h3>${typeof AMBIENTE !== 'undefined' && reg ? AMBIENTE.html({ reg, tipo: 'campo', hora: AMBIENTE.hora(), semente: 'campo:' + pt.x.toFixed(2) + ',' + pt.y.toFixed(2), x: pt.x, y: pt.y, comarca: AMBIENTE.comarcaDe(pt.x, pt.y, reg) }, 'mini mapa') : ''}<p class="sobre">${R ? R.n + ' · nível sugerido ' + R.nv.join('–') : ''}</p><p>${R ? U.esc(String(R.desc || '').split(/(?<=[.!?])\s/)[0]) : ''}</p>
        ${afastado ? '' : blocoReino(rid, false)}<div class="botoes">${campo({ x: pt.x, y: pt.y })}<button class="sec" data-a="mapa_limpar">Escolher outro ponto</button></div>`;
    }
    return `<section class="mapa">
      <div class="mapa-ferr"><span class="mini">Dia ${Math.floor(G.dia)} · ${Object.keys(G.descobertos).filter(id => LOCAIS[id] && LOCAIS[id].tipo !== 'ermo').length} lugares conhecidos</span></div>
      <div class="mapa-rolagem"><canvas id="mapa" width="${MAPA.W}" height="${MAPA.H}" aria-label="Mapa de Vaelmor"></canvas></div>
      <aside class="mapa-info">${info}</aside>
    </section>`;
  },

  /* ---------- Cenas ---------- */
  htmlCena() {
    const cn = G.cena, def = C.cenas[cn.id];
    if (!def) { G.cena = null; return UI.htmlLocal(); }
    const no = def.nos[cn.no];
    if (!no) return '';
    const ctx = { ator: cn.ator, dono: cn.dono };
    const paras = (Array.isArray(no.txt) ? no.txt : [no.txt]).map(t => textoCena(t, ctx));
    for (const e of no.extra || []) if (cond(e.se, ctx)) (Array.isArray(e.txt) ? e.txt : [e.txt]).forEach(t => paras.push(textoCena(t, ctx)));
    const msgs = (cn.msgs || []).map(m => (m && m.missao && typeof MISSOES !== 'undefined') ? `<li class="missao">${MISSOES.botao(m.missao, m.t)}</li>` : `<li class="${m.k}">${U.esc(typeof m === 'string' ? m : m.t)}</li>`).join('');
    const ops = CENA.opcoes();
    const opsHtml = ops.length ? ops.map(o => o.desab ? `<div class="op bloq"><b>${U.esc(textoCena(o.op.t, ctx))}</b><span>${U.esc(o.desab)}</span></div>` : `<button class="op${o.op.teste ? ' teste' : ''}${o.op.luta ? ' luta' : ''}${CENA.temTrevas(o.op) ? ' trevas' : ''}" data-a="opcao" data-v="${o.i}"><b>${U.esc(textoCena(o.op.t, ctx))}</b>${CENA.rotuloOp(o.op)}</button>`).join('')
      : `<button class="op" data-a="${no.ir ? 'cena_ir' : 'cena_fim'}" data-foco><b>Continuar</b></button>`;
    /* nunca uma saída só: o "Fazer outra coisa…" conta; se nem ele couber, uma pausa de verdade (descanso curto) */
    const livreBtn = typeof LIVRE !== 'undefined' && LIVRE.botaoCena ? LIVRE.botaoCena() : '';
    const visiveis = ops.filter(o => !o.desab).length || 1;
    const pausa = visiveis + (livreBtn ? 1 : 0) < 2 && cn.pausa !== cn.no ? '<button class="op sec" data-a="cena_pausa"><b>Parar um pouco antes de decidir</b><span>Descanso curto: uma hora para respirar e pensar</span></button>' : '';
    return `<section class="cena">
      <header><p class="sobre">${U.esc(LOCAIS[G.local].n)}${cn.dono ? ' · a história de ' + U.esc(H.porId(cn.dono) ? H.porId(cn.dono).nome : '') : ''}</p><h2>${U.esc(textoCena(def.t || '', ctx))}</h2></header>
      ${typeof AMBIENTE !== 'undefined' ? AMBIENTE.html(AMBIENTE.daCena(), cn.origem === 'viagem' || (cn.origem === 'parada' && cn.no === 'ini') ? 'faixa viagem' : 'faixa') : ''}
      ${msgs ? `<ul class="msgs">${msgs}</ul>` : ''}
      ${typeof IMAGEM !== 'undefined' ? IMAGEM.cena(def, no, paras) : ''}
      <div class="texto">${paras.map(p => `<p>${U.esc(p)}</p>`).join('')}</div>
      <div class="opcoes">${opsHtml}${livreBtn}${pausa}</div>
    </section>`;
  },

  /* ---------- Masmorra ---------- */
  htmlMasmorra() {
    const m = G.masmorra;
    const passo = m.passo;
    const total = m.salas.length;
    const prog = `<div class="prog">${Array.from({ length: total + (m.chefe ? 1 : 0) }, (_, i) => `<i class="${i < passo ? 'feito' : i === passo ? 'aqui' : ''}${m.chefe && i === total ? ' chefe' : ''}"></i>`).join('')}</div>`;
    let corpo = '';
    if (m.resultado) {
      corpo = `<div class="texto">${m.resultado.map(p => `<p>${U.esc(p)}</p>`).join('')}</div><div class="opcoes"><button class="op" data-a="mas_seguir" data-foco><b>Seguir em frente</b></button>${UI.opImproviso()}</div>`;
    } else if (passo < total) {
      const par = m.salas[passo];
      corpo = `<div class="texto"><p>${U.esc(passo === 0 ? m.entrada : 'O caminho se divide.')}</p></div>
      <div class="opcoes">${par.map((s, i) => `<button class="op" data-a="mas_porta" data-v="${i}"><b>${i === 0 ? 'Pela esquerda' : 'Pela direita'}</b><span>${U.esc(s.dica)}</span></button>`).join('')}<button class="op sec" data-a="mas_sair"><b>Sair da masmorra</b><span>O progresso se perde.</span></button></div>`;
    } else if (m.chefe && !m.feito) {
      corpo = `<div class="texto"><p>${U.esc(m.textoChefe)}</p></div><div class="opcoes"><button class="op luta" data-a="mas_chefe" data-foco><b>Enfrentar</b><span>${U.esc(GER.descreverEncontro(m.chefe))}</span></button><button class="op sec" data-a="mas_sair"><b>Recuar e sair</b></button></div>`;
    } else {
      corpo = `<div class="texto"><p>Não há mais nada vivo aqui embaixo, ou quase nada. ${U.esc(LOCAIS[m.local].n)} fica em silêncio atrás de vocês.</p></div><div class="opcoes"><button class="op" data-a="mas_sair" data-foco><b>Voltar à superfície</b></button>${UI.opImproviso()}</div>`;
    }
    return `<section class="cena masmorra"><header><p class="sobre">${U.esc(LOCAIS[m.local].n)} · sala ${Math.min(passo + 1, total + 1)}</p><h2>${U.esc(m.n)}</h2>${prog}</header>${typeof AMBIENTE !== 'undefined' ? AMBIENTE.html(AMBIENTE.daMasmorra(), 'faixa') : ''}
      ${m.msgs && m.msgs.length ? `<ul class="msgs">${m.msgs.map(x => `<li class="${x.k}">${U.esc(x.t)}</li>`).join('')}</ul>` : ''}${corpo}</section>`;
  },

  /* segunda saída das telas que só tinham uma: a ação livre (ou uma pausa, se ninguém mais pode) */
  opImproviso() {
    if (typeof IMPROVISO !== 'undefined' && IMPROVISO.disponivelFora()) return '<button class="op livre" data-a="imp_abrir"><b>Fazer outra coisa…</b><span>Descrevam com as próprias palavras o que tentam</span></button>';
    return '<button class="op sec" data-a="descanso_curto"><b>Parar uma hora para respirar</b><span>Descanso curto</span></button>';
  },

  /* ---------- Diário ---------- */
  htmlDiario() {
    const aba = UI.abaDiario || 'missoes';
    const tabs = [['missoes', 'Missões'], ['mundo', 'O mundo'], ...(typeof AMB_ADAPT !== 'undefined' ? [['atlas', 'Atlas']] : []), ['viagens', 'Viagens'], ['proezas', 'Proezas'], ['cronica', 'Crônica']];
    let corpo = '';
    if (aba === 'missoes') {
      const lista = Object.entries(G.missoes).map(([id, r]) => ({ id, r, m: C.missoes[id] })).filter(x => x.m);
      const grupoN = { principal: 'Trama principal', imperio: 'Os quatro tronos', aspecto: 'O que não morre', pessoal: 'Histórias pessoais', secundaria: 'Missões secundárias' };
      const ativas = lista.filter(x => x.r.estado === 'ativa');
      corpo = ativas.length ? Object.entries(grupoN).map(([tipo, n]) => { const xs = ativas.filter(x => x.m.tipo === tipo); return xs.length ? `<h3>${n}</h3>${xs.map(x => `<article class="missao"><h4>${U.esc(x.m.n)} <button class="mini-btn sec" data-a="missao_ver" data-v="${x.id}">detalhes e onde ir</button></h4><p class="mini">${x.m.reg ? REGIOES[x.m.reg].n : ''}${x.m.nv ? ' · nível ' + x.m.nv : ''}${x.m.grupo && x.m.grupo !== 'qualquer' ? ' · ' + { solo: 'sozinho', dupla: 'em dupla', max2: 'até 2 heróis', max3: 'até 3 heróis' }[x.m.grupo] : ''}</p><p>${U.esc(x.m.etapas[x.r.etapa] || x.m.desc || '')}</p>${x.r.etapa > 0 ? `<details><summary>Etapas anteriores</summary><ol>${x.m.etapas.slice(0, x.r.etapa).map(e => `<li>${U.esc(e)}</li>`).join('')}</ol></details>` : ''}</article>`).join('')}` : ''; }).join('') : '<p class="mini">Nenhuma missão ativa. Ouça rumores nas tavernas, leia os quadros de aviso e converse com quem cruzar o caminho.</p>';
      const feitas = lista.filter(x => x.r.estado !== 'ativa');
      if (feitas.length) corpo += `<h3>Encerradas</h3><ul class="feitas">${feitas.map(x => `<li class="${x.r.estado}">${U.esc(x.m.n)} <small>${x.r.estado === 'concluida' ? 'concluída' : 'fracassada'}</small></li>`).join('')}</ul>`;
      if ((G.contratoAtivo || []).length) corpo += `<h3>Contratos aceitos</h3>${G.contratoAtivo.map(c => `<article class="missao"><h4>${U.esc(c.nome)}</h4><p>${U.esc(c.desc)}</p><p class="mini">Destino: ${LOCAIS[c.destino].n}</p></article>`).join('')}`;
    } else if (aba === 'mundo') {
      const rotImp = { reina: 'Reina', morto: 'Caído', coroado: 'Coroado', reformado: 'Reformado', aliado: 'Aliado' };
      const rotAsp = { vivo: 'Solto no mundo', destruido: 'Destruído', acolhido: 'Acolhido', poupado: 'Poupado' };
      const impN = { ferro: 'Aurelian Vaskor, o Imperador de Ferro', vida: 'Sylwen Maraluz, a Imperatriz Verdejante', memoria: 'Oth-Ammon, o Imperador Sem Rosto', veu: 'Morwenna, a Imperatriz Afogada' };
      rotImp.reina = 'No trono';
      const enfrentados = Object.entries(G.aspectos).filter(([, v]) => v !== 'vivo');
      const reps = Object.entries(G.rep).filter(([, v]) => v !== 0);
      corpo = `<h3>Os soberanos</h3><div class="estado-mundo">${Object.entries(G.imperadores).map(([k, v]) => `<div class="em ${v === 'reina' ? '' : v}"><b>${C.FACCOES[k]}</b><span>${impN[k]}</span><i>${rotImp[v]}${v === 'coroado' ? ': ' + U.esc((G.herois.find(h => h.coroa === k) || {}).nome || '') : ''}</i></div>`).join('')}</div>
        ${enfrentados.length ? `<h3>O que vocês enfrentaram</h3><div class="estado-mundo">${enfrentados.map(([k, v]) => `<div class="em ${v}"><b>${C.ASPECTOS[k]}</b><i>${rotAsp[v]}${v === 'acolhido' ? ': ' + U.esc((G.herois.find(h => (h.fragmentos || []).includes(k)) || {}).nome || '') : ''}</i></div>`).join('')}</div>` : ''}
        ${G.sino > 0 ? `<h3>Os dobres</h3><p>${G.sino >= 8 ? 'O mundo range como madeira podre.' : G.sino >= 5 ? 'Os mortos andam em plena luz do dia.' : G.sino >= 2 ? 'Há sinos tocando onde não há sinos.' : 'Um sino tocou em algum lugar. Ninguém sabe onde.'}</p>` : ''}
        <h3>Reputação</h3>${reps.length ? `<table class="tab-rep">${reps.map(([k, v]) => `<tr><td>${C.FACCOES[k]}</td><td class="num">${v > 0 ? '+' : ''}${v}</td><td>${v >= 5 ? 'Venerados' : v >= 2 ? 'Bem-vindos' : v <= -5 ? 'Caçados' : v <= -2 ? 'Malvistos' : 'Conhecidos'}</td></tr>`).join('')}</table>` : '<p class="mini">Ninguém conhece vocês ainda.</p>'}`;
    } else if (aba === 'atlas' && typeof AMB_ADAPT !== 'undefined') {
      corpo = AMB_ADAPT.ui.atlas();
    } else if (aba === 'proezas') {
      corpo = typeof IMPROVISO !== 'undefined' ? IMPROVISO.htmlDiario() : '<p class="mini">Nada ainda.</p>';
    } else if (aba === 'viagens') {
      const vs = (G.viagens || []).slice().reverse();
      corpo = vs.length ? vs.map(v => `<article class="missao"><h4>${U.esc(LOCAIS[v.de] ? LOCAIS[v.de].n : 'algum lugar')} → ${U.esc(LOCAIS[v.para] ? LOCAIS[v.para].n : 'algum lugar')}</h4><p class="mini">do dia ${Math.floor(v.inicio || 0)} ao dia ${Math.floor(v.fim || 0)}</p><details><summary>O diário da viagem</summary>${VIAGEM.htmlDiario(v)}</details></article>`).join('') : '<p class="mini">Nenhuma viagem longa ainda. Cada viagem pelo mapa, com as paradas e o que aconteceu no caminho, fica guardada aqui.</p>';
    } else {
      corpo = `<ol class="cronica">${G.log.slice().reverse().slice(0, 250).map(l => `<li class="${l.k}"><small>dia ${Math.floor(l.d)}</small> ${U.esc(l.t)}</li>`).join('')}</ol>`;
    }
    return `<section class="diario"><nav class="sub-abas">${tabs.map(([id, n]) => `<button class="${aba === id ? 'ativa' : ''}" data-a="aba_diario" data-v="${id}">${n}</button>`).join('')}</nav>${corpo}</section>`;
  },

  /* ---------- Modais ---------- */
  modal(m) { UI.modais.push(m); UI.render(); },
  fecharModal() { UI.modais.pop(); UI.render(); },
  htmlModais() {
    if (!UI.modais.length) return '';
    const m = UI.modais[UI.modais.length - 1];
    let corpo = typeof m.html === 'function' ? m.html() : m.html;
    return `<div class="fundo-modal" data-a="${m.travado ? '' : 'fechar_modal_fundo'}"><div class="modal ${m.k || ''}" role="dialog" aria-modal="true" aria-label="${U.esc(m.t || '')}">
      <header><h2>${U.esc(m.t || '')}</h2>${m.travado ? '' : '<button class="icone" data-a="fechar_modal" aria-label="Fechar">×</button>'}</header>
      <div class="modal-corpo">${corpo}</div></div></div>`;
  },
  escolherHeroi(titulo, teste, cb, lista) {
    const g = lista || H.grupo();
    if (g.length === 1) { cb(g[0].id); return; }
    UI._cbHeroi = cb;
    UI.modal({ t: titulo, travado: 1, html: () => `<div class="escolha-heroi">${g.map(h => `<button class="op" data-a="heroi_escolhido" data-v="${h.id}"><b>${U.esc(h.nome)}</b><span>${SRD.classes[h.classe].n} ${h.nivel}${teste ? ` · ${U.sinal(bonusTeste(h, teste))}${H.vantPericia(h, teste.per) ? ' com vantagem' : ''}` : ` · ${Math.max(0, h.pv)}/${H.pvMax(h)} PV`}</span></button>`).join('')}</div>` });
  },
  menu() {
    UI.modal({ t: 'Menu', html: `<div class="menu-lista">
      <button data-a="salvar">Salvar agora</button>
      <button data-a="exportar">Exportar save</button>
      ${typeof REDE_MESA_UI !== 'undefined' ? '<button data-a="rede_painel">Mesa online</button>' : ''}
      ${typeof GUARDA_UI !== 'undefined' ? '<button class="sec" data-a="sv_pontos">Pontos de restauração</button>' : ''}
      <button data-a="ajuda">Como jogar</button>
      <button data-a="mundo_vaelmor">O mundo de Vaelmor</button>
      ${typeof DADOS3D !== 'undefined' ? `<button class="sec" data-a="dados_modo">Dados na tela: ${{ completo: 'todas as rolagens', herois: 'só as dos heróis', desligado: 'desligados' }[DADOS3D.modo] || DADOS3D.modo}</button>` : ''}
      <button data-a="novo_heroi_jogo">Adicionar herói ao grupo</button>
      <button class="sec" data-a="sair_titulo">Voltar ao título</button></div>
      <p class="mini">O jogo salva sozinho a cada 2 minutos e nos marcos (fim de luta e de cena, chegada, nível, descanso, compra), neste navegador, e guarda os 8 últimos pontos de restauração. Exporte o save para guardar uma cópia ou levar para outro aparelho.</p>` });
  },
  ajuda() {
    UI.modal({ t: 'Como jogar', k: 'largo', html: `<div class="ajuda">
      <h3>A mesa</h3><p>Crônicas de Vaelmor é um RPG para 1 a 6 jogadores na mesma tela. Cada jogador cria um herói e decide por ele. Nas cenas, o grupo conversa e escolhe junto; quando um teste aparece, vocês escolhem quem tenta. No combate, cada herói age no seu turno, e o nome do jogador aparece na tela.</p>
      <h3>As regras</h3><p>Tudo segue o SRD 5.1: um d20 mais o modificador e a proficiência contra uma Classe de Dificuldade (CD) ou Classe de Armadura (CA). Vantagem rola dois d20 e fica com o maior; desvantagem, com o menor. A 0 PV, o herói cai e faz salvaguardas contra a morte: três sucessos estabilizam, três falhas matam.</p>
      <h3>O mundo é aberto</h3><p>Não existe ordem certa. Viagem pelo mapa para qualquer lugar que vocês conheçam. Cada dia de estrada pode trazer um encontro. Rumores, quadros de aviso e conversas revelam lugares escondidos. Regiões perigosas mostram o nível sugerido: dá para ir antes, mas a morte é real.</p>
      <h3>Dividir o grupo</h3><p>No botão Grupo, escolham quem segue e quem fica. Missões pessoais às vezes exigem que um herói vá sozinho, e algumas missões são para duplas. Grupos de um ou dois ganham 25% a mais de XP. Os chefes se ajustam ao tamanho do grupo.</p>
      <h3>Trevas</h3><p>Crueldades deixam marcas. Cada herói tem trevas de 0 a 10. Trevas altas abrem caminhos e fecham outros, e mudam o fim da crônica.</p>
      <h3>O Limiar</h3><p>Neste mundo, a morte nem sempre é o fim. Quem morre pela primeira vez pode voltar, marcado e mais escuro. Na segunda vez, não há volta, a não ser por magia. No modo Implacável, ninguém volta.</p>
      <h3>As escolhas</h3><p>O que vocês fazem muda o mundo, e nem tudo dá para desfazer. Não existe final certo: existem vários, e cada um custa alguma coisa.</p>
      <h3>Descanso</h3><p>Descanso curto: gasta dados de vida e recupera algumas habilidades. Descanso longo: recupera tudo, e quem prepara magias escolhe de novo. Em estalagens é seguro; ao relento, pode haver emboscada.</p></div>` });
  }
};

/* ---------- Mecânica de cena ---------- */
const CENA = {
  abrir(ref, ctx = {}) {
    const [cid, no] = String(ref).split('.');
    const c = C.cenas[cid];
    if (!c) { UI.toast(`Cena ausente: ${cid}`, 'mau'); return; }
    const msgs = (G.cena && G.cena.msgsNext) || [];
    G.cena = { id: cid, no: null, dono: ctx.dono || null, ator: ctx.ator || null, msgs: [], msgsNext: msgs, retorno: null, origem: ctx.origem || null };
    CENA.entrar(no || c.ini || 'ini');
  },
  def: () => C.cenas[G.cena.id],
  no: () => CENA.def().nos[G.cena.no],
  ctx: () => ({ ator: G.cena.ator, dono: G.cena.dono, escolhido: G.cena.escolhido, pagador: G.cena.pagador }),
  entrar(no) {
    G.cena.no = no;
    G.cena.msgs = G.cena.msgsNext || [];
    G.cena.msgsNext = [];
    const n = CENA.no();
    if (!n) { CENA.fim(); return; }
    const depois = () => { if (G.final) return FINAL.mostrar(); UI.render(); Salvar.gravar(); };
    if (n.fx && n.fx.length) CENA.comEscolha(n.fx, () => { G.cena.msgs.push(...aplicarEfeitos(n.fx, CENA.ctx())); depois(); }, 'Quem?');
    else depois();
  },
  comEscolha(fx, cont, titulo) {
    if (precisaEscolher(fx) && H.grupo().length > 1) UI.escolherHeroi(titulo || 'Quem?', null, id => { G.cena.escolhido = id; G.cena.ator = id; cont(); });
    else { if (precisaEscolher(fx)) G.cena.escolhido = H.grupo()[0] && H.grupo()[0].id; cont(); }
  },
  opcoes() {
    const n = CENA.no();
    if (!n || !n.op) return [];
    const ctx = CENA.ctx();
    const out = [];
    n.op.forEach((op, i) => {
      if (cond(op.se, ctx)) out.push({ op, i });
      else if (op.mostrar) out.push({ op, i, desab: op.mostrar });
    });
    return out;
  },
  temTrevas: op => (op.fx || []).some(f => f.trevas > 0) || (op.okFx || []).some(f => f.trevas > 0),
  rotuloOp(op) {
    if (op.teste) { const te = op.teste; const n = te.per ? SRD.pericias[te.per].n : te.atr ? SRD.atr[te.atr] : 'Salvaguarda de ' + SRD.atr[te.sv]; return `<span>${n} · CD ${te.cd}${te.quem === 'grupo' ? ' · todo o grupo' : te.quem === 'todos' ? ' · cada um' : ''}</span>`; }
    if (op.luta) return `<span>Combate: ${U.esc(GER.descreverEncontro(op.luta.inim))}</span>`;
    if (op.loja) return `<span>${LOJAS[op.loja].n}</span>`;
    if (op.descanso) return `<span>Descanso ${op.descanso}${op.custo ? ` · ${op.custo} po` : ''}</span>`;
    return '';
  },
  escolher(i) {
    const op = CENA.no().op[i];
    if (!op) return;
    const seguir = () => {
      if (op.fx) G.cena.msgsNext.push(...aplicarEfeitos(op.fx, CENA.ctx()));
      if (G.final) return FINAL.mostrar();
      if (op.teste) return CENA.teste(op);
      if (op.luta) return CENA.luta(op);
      if (op.loja) { LOJA.abrir(op.loja); return; }
      if (op.descanso) {
        if (op.custo) { const r = COBRAR.executar(BOLSO.pc(op.custo), G.cena.pagador || (H.grupo()[0] || {}).id); if (r.falta) { UI.toast('Falta dinheiro.', 'mau'); return; } }
        G.cena.msgs = op.descanso === 'longo' ? descansoLongo(true) : descansoCurto();
        if (op.descanso === 'longo') PREP.depoisDescanso();
        UI.render(); return;
      }
      if (op.cena) return CENA.abrir(op.cena, { dono: G.cena.dono, ator: G.cena.ator, origem: G.cena.origem });
      if (op.fim) return CENA.fim();
      if (op.ir) return CENA.entrar(op.ir);
      CENA.fim();
    };
    const comHeroi = () => { if (op.fx && precisaEscolher(op.fx)) CENA.comEscolha(op.fx, seguir, textoCena(op.t, CENA.ctx())); else seguir(); };
    /* opção que custa dinheiro: o grupo escolhe quem paga (ou racha) */
    const custo = custoEfeitos(op.fx) + (op.descanso && op.custo ? BOLSO.pc(op.custo) : 0);
    G.cena.pagador = null;
    if (custo > 0 && H.grupo().length > 1 && typeof COBRAR !== 'undefined') COBRAR.pedir({ pc: custo, titulo: 'Quem paga?', motivo: textoCena(op.t, CENA.ctx()), aoEscolher: pag => { if (G.cena) G.cena.pagador = pag; comHeroi(); } });
    else comHeroi();
  },
  teste(op) {
    const te = op.teste;
    const quem = te.quem || 'escolher';
    const g = H.grupo();
    /* grupo vazio (a fome levou todo mundo antes do teste): segue pela falha, sem quebrar */
    if (!g.length) { if (G.final) return FINAL.mostrar(); return CENA.entrar(op.falha || op.ok); }
    if (quem === 'escolher' && g.length > 1) { UI.escolherHeroi('Quem tenta?', te, id => CENA.resolverTeste(op, [id], 'um')); return; }
    if (quem === 'melhor' || g.length === 1) { const melhor = g.slice().sort((a, b) => bonusTeste(b, te) - bonusTeste(a, te))[0]; CENA.resolverTeste(op, [melhor.id], 'um'); return; }
    CENA.resolverTeste(op, g.map(h => h.id), quem);
  },
  resolverTeste(op, ids, modo) {
    const te = op.teste;
    const msgs = G.cena.msgsNext;
    const res = ids.map(id => { const h = H.porId(id); const r = testeHeroi(h, te); msgs.push({ k: r.ok ? 'bom' : 'mau', t: `${h.nome} — ${r.texto}: ${r.ok ? 'sucesso' : 'falha'}` }); return { id, r }; });
    let ok;
    if (modo === 'um') { ok = res[0].r.ok; G.cena.ator = ids[0]; }
    else if (modo === 'todos') {
      const sucessos = res.filter(x => x.r.ok).length;
      for (const x of res.filter(y => !y.r.ok)) if (op.falhaFx) msgs.push(...aplicarEfeitos(op.falhaFx, { ator: x.id, dono: G.cena.dono }));
      ok = op.falha ? sucessos * 2 > res.length : true;
      G.cena.ator = (res.find(x => !x.r.ok) || res[0]).id;
    } else {
      const sucessos = res.filter(x => x.r.ok).length;
      ok = sucessos * 2 >= res.length;
      G.cena.ator = res.slice().sort((a, b) => b.r.total - a.r.total)[0].id;
      msgs.push({ k: ok ? 'bom' : 'mau', t: `O grupo ${ok ? 'consegue' : 'falha'} (${sucessos} de ${res.length}).` });
    }
    const extra = ok ? op.okFx : (modo === 'todos' ? null : op.falhaFx);
    const seguir = () => {
      if (extra) msgs.push(...aplicarEfeitos(extra, CENA.ctx()));
      if (G.final) return FINAL.mostrar();
      CENA.entrar(ok ? op.ok : (op.falha || op.ok));
    };
    if (extra && precisaEscolher(extra)) CENA.comEscolha(extra, seguir); else seguir();
  },
  luta(op) {
    const l = op.luta;
    G.cena.retorno = { ok: l.ok, fuga: l.fuga, derrota: l.derrota };
    BATALHA.iniciar({ inim: l.inim, titulo: l.titulo || textoCena(CENA.def().t || 'Combate', CENA.ctx()), fuga: !!l.fuga, semEscala: l.semEscala, orcado: l.orcado, aliados: l.aliados, origem: { tipo: 'cena' } });
  },
  aposCombate(res) {
    const r = G.cena.retorno || {};
    if (res === 'vitoria') return CENA.entrar(r.ok);
    if (res === 'fuga') return r.fuga ? CENA.entrar(r.fuga) : CENA.fim();
    if (r.derrota) { RESGATE.levantar(); return CENA.entrar(r.derrota); }
    /* cena dinamica que acaba na derrota nao fica no save */
    if (G.cena && G.cena.id && G.cena.id.startsWith('_')) delete G.cenasDin[G.cena.id];
    G.cena = null;
    RESGATE.padrao();
  },
  fim() {
    const cn = G.cena;
    G.cena = null;
    if (cn && cn.id.startsWith('_')) { delete G.cenasDin[cn.id]; }
    if (cn && cn.origem === 'masmorra' && G.masmorra) { G.masmorra.pausa = false; }
    if (G.final) return FINAL.mostrar();
    FLUXO.depoisDeCena(cn);
  },
  /* cena criada em tempo de jogo (contratos, encontros, salas) */
  dinamica(id, def, ctx) {
    def.id = id;
    C.cenas[id] = def;
    G.cenasDin[id] = def;
    CENA.abrir(id, ctx || {});
  }
};

/* ---------- Efeitos internos usados pelas cenas dinâmicas ---------- */
const INTERNOS = {
  pagar_contrato(f) {
    const c = (G.contratoAtivo || []).find(x => x.id === f.id);
    if (!c) return [];
    G.contratoAtivo = G.contratoAtivo.filter(x => x.id !== f.id);
    const msgs = [];
    if (f.pago !== 0) { msgs.push({ k: 'bom', t: 'Contrato cumprido.' }); msgs.push(...efeitoOuro({ ouro: c.pag }, {}, () => [])); }
    const xp = 40 * GER.nivelGrupo();
    darXP(xp); msgs.push({ k: 'bom', t: `+${xp} XP para cada herói` });
    registrar(`Contrato encerrado: ${c.nome}.`, 'missao');
    return msgs;
  },
  continuar_viagem() { setTimeout(() => VIAGEM.continuar(), 0); return []; },
  tesouro(f) { const t = GER.tesouro(f.tier || 1); return TESOURO.dar(t, f.tier || 1, 'Achado'); },
  pvTemp(f) { const msgs = []; for (const h of H.grupo()) { const v = U.rolar(f.d || '1d8').total; h.pvTemp = Math.max(h.pvTemp || 0, v); msgs.push({ k: 'bom', t: `${h.nome}: +${v} PV temporários` }); } return msgs; },
  pedagio(f, ctx) { return efeitoOuro({ ouro: -(f.v || 10) }, ctx || {}, () => []); }
};

/* ---------- Fluxo geral: chegadas, gatilhos, viagem ---------- */
const FLUXO = {
  depoisDeCena(cn) {
    if (FLUXO.gatilhos()) return;
    if (G.masmorra && !G.masmorra.pausa && cn && cn.origem === 'masmorra') { UI.render(); Salvar.gravar(); return; }
    if (cn && cn.origem === 'parada') { if (G.viagem && G.viagem.acao === 'seguir') { delete G.viagem.acao; VIAGEM.continuar(); return; } UI.aba = 'local'; Salvar.gravar(); UI.render(); return; }
    if (cn && cn.origem === 'viagem' && G.viagem) { VIAGEM.depoisEvento(); return; }
    UI.aba = 'local';
    Salvar.gravar();
    UI.render();
  },
  gatilhos() {
    for (const g of C.gatilhos) {
      const k = 'g:' + g.id;
      if (g.uma !== false && G.usados[k]) continue;
      if (!cond(g.se)) continue;
      G.usados[k] = 1;
      CENA.abrir(g.cena, {});
      return true;
    }
    return false;
  },
  chegada() {
    for (const [i, c] of (C.chegadas[G.local] || []).entries()) {
      const k = `c:${G.local}:${i}`;
      if (c.uma && G.usados[k]) continue;
      if (!cond(c.se)) continue;
      G.usados[k] = 1;
      CENA.abrir(c.cena, { origem: 'chegada' });
      return true;
    }
    return FLUXO.gatilhos();
  }
};

/* ---------- Viagem: trecho a trecho, com as paradas do caminho e as travessias pelo campo ---------- */
const VIAGEM = {
  /* quanto o terreno pesa fora da estrada (1 = planície) */
  FATOR_CAMPO: { brumafunda: 1.5, vale_putrido: 1.3, terra_magra: 1.0, cinzal: 1.6, sahrim: 1.5, durnhal: 1.4, aelvarin: 1.3, planicie_rubra: 1.0, ermo_branco: 1.7, mares_cinzentas: 1.2, limiar: 2.0 },
  DIAS_POR_UNIDADE: 11, // a mediana das estradas do mapa
  partir(dest) {
    const r = rota(G.local, dest);
    if (!r) { VIAGEM.partirCampo({ local: dest }); return; }
    if (typeof AMBIENTE !== 'undefined') AMBIENTE.prepintar(AMBIENTE.doLocal(dest), 'faixa');
    const custo = BOLSO.pc(custoBarco(r));
    const vai = () => {
      G.viagem = { passos: r.passos, i: 0, destino: dest, origem: G.local, inicio: G.dia, diario: [] };
      UI.selMapa = null; UI.selPonto = null;
      registrar(`Partida de ${LOCAIS[G.local].n} para ${LOCAIS[dest].n}.`);
      VIAGEM.continuar();
    };
    if (custo > 0) COBRAR.cobrarUI({ pc: custo, titulo: 'Quem paga a passagem?', motivo: 'Passagem de barco', feito: res => { if (res.falta) { UI.toast('Falta dinheiro para a passagem.', 'mau'); return; } registrar(`Passagem de barco paga: ${BOLSO.texto(custo)}.`); vai(); } });
    else vai();
  },
  /* cor do caminho: clima da região, costumes vistos da estrada, festa do dia */
  cor(reg, mar) {
    const R = REGIOES[reg];
    const out = [];
    if (R && R.clima) out.push(U.pick(R.clima));
    const cult = typeof CULTURAS !== 'undefined' ? CULTURAS[reg] : null;
    if (cult && cult.estrada && cult.estrada.length && !mar) out.push(U.pick(cult.estrada));
    const f = typeof FESTA !== 'undefined' ? FESTA.hoje(reg) : null;
    if (f) out.push(`Pelo caminho, gente a caminho de ${f.n}.`);
    return out;
  },
  perigoFesta(reg) { const f = typeof FESTA !== 'undefined' ? FESTA.hoje(reg) : null; return f && f.perigo ? Math.max(0.3, 1 + f.perigo * 0.25) : 1; },
  revelar(x, y, raio) {
    if (typeof ERMOS === 'undefined' || !ERMOS.revelarPerto) return [];
    try { return (ERMOS.revelarPerto(x, y, raio) || []).filter(id => LOCAIS[id]).map(id => LOCAIS[id].n); } catch (e) { console.error(e); return []; }
  },
  revelarNoCaminho(A, B, mar) {
    if (mar) return [];
    const out = [];
    for (const t of [0.25, 0.5, 0.75]) out.push(...VIAGEM.revelar(A.x + (B.x - A.x) * t, A.y + (B.y - A.y) * t, 0.03));
    return out;
  },
  rastro(x, y) {
    G.rastro = G.rastro || [];
    G.rastro.push([Math.round(x * 1000) / 1000, Math.round(y * 1000) / 1000]);
    if (G.rastro.length > 3000) G.rastro.splice(0, G.rastro.length - 3000);
  },
  continuar() {
    const v = G.viagem;
    if (!v) { UI.render(); return; }
    if (v.campo) { VIAGEM.continuarCampo(); return; }
    while (v.i < v.passos.length) {
      const p = v.passos[v.i++];
      const de = G.local;
      if (p.de && p.de !== de) { G.viagem = null; UI.toast('O caminho mudou: a viagem foi interrompida.', 'mau'); Salvar.gravar(); UI.render(); return; }
      const A = LOCAIS[de], B = LOCAIS[p.id];
      const reg = B.reg === A.reg ? A.reg : (Math.random() < 0.5 ? A.reg : B.reg);
      G._estrada = true; G.avisos = [];
      passarDias(p.dias);
      G._estrada = false;
      const comida = (G.avisos || []).splice(0);
      if (!G.viagem) return;
      moverGrupo(p.id);
      const achados = VIAGEM.revelarNoCaminho(A, B, p.mar);
      VIAGEM.rastro((A.x + B.x) / 2, (A.y + B.y) / 2);
      const trecho = { tipo: 'trecho', de, para: p.id, dias: p.dias, mar: !!p.mar, reg: p.mar ? 'mares_cinzentas' : reg, cor: VIAGEM.cor(p.mar ? 'mares_cinzentas' : reg, p.mar), comida, achados, dia: Math.floor(G.dia) };
      v.diario.push(trecho);
      const ultimo = v.i >= v.passos.length;
      const chance = Math.min(0.6, (0.16 + G.sino * 0.02) * Math.max(1, p.dias)) * (p.mar ? 0.8 : 1) * VIAGEM.perigoFesta(reg);
      if (Math.random() < chance) {
        UI.aba = 'local';
        ESTRADA.evento(p.mar ? 'mares_cinzentas' : reg, B.n);
        if (G.cena && C.cenas[G.cena.id]) trecho.evento = textoCena(C.cenas[G.cena.id].t || 'Um encontro', {});
        return;
      }
      if (!ultimo) { VIAGEM.parada(p.id); return; }
    }
    VIAGEM.chegar();
  },
  /* de passagem por um lugar no meio do caminho: o que acontece ali, e o que o grupo faz */
  parada(id) {
    const v = G.viagem;
    const L = LOCAIS[id];
    UI.aba = 'local';
    if ((C.chegadas[id] || []).some((c, i) => !(c.uma && G.usados[`c:${id}:${i}`]) && cond(c.se))) {
      v.diario.push({ tipo: 'parada', local: id, txt: 'Algo prende o grupo aqui.' });
      FLUXO.chegada();
      return;
    }
    const cult = typeof CULTURAS !== 'undefined' ? CULTURAS[L.reg] : null;
    const f = typeof FESTA !== 'undefined' ? FESTA.hoje(L.reg) : null;
    const desc = String(L.desc || '').split(/(?<=[.!?])\s/)[0];
    const cena = [];
    if (f) cena.push(`É dia de ${f.n}. ${f.costume || f.desc || ''}`.trim());
    if (cult && cult.pequenas && cult.pequenas.length) cena.push(U.pick(cult.pequenas));
    else if (cult && cult.estalagem && cult.estalagem.length && (L.serv || []).includes('taverna')) cena.push(U.pick(cult.estalagem));
    else cena.push(U.pick(['Um cão magro segue o grupo até a saída e desiste.', 'Gente olha da janela e fecha a janela.', 'Um vendedor de água oferece o balde, e cobra pelo balde.', 'Na beira do caminho, alguém cava uma cova pequena e não levanta os olhos.']));
    const dest = v.destino && LOCAIS[v.destino] ? LOCAIS[v.destino].n : 'o destino';
    const n = H.grupo().length;
    const preco = Math.round(0.8 * n * 100) / 100;
    const seguir = { t: `Seguir para ${dest}`, fx: [{ _int: 'viagem_seguir' }], fim: true };
    const ficar = { t: `Ficar em ${L.n}`, fx: [{ _int: 'viagem_parar' }], fim: true };
    const ops = [seguir];
    if ((L.serv || []).includes('loja') && L.loja && LOJAS[L.loja]) ops.push({ t: 'Comprar mantimentos antes de seguir', loja: L.loja });
    if ((L.serv || []).includes('taverna')) ops.push({ t: `Pernoitar e seguir de manhã (${BOLSO.texto(80)} por cabeça)`, se: { ouro: preco }, mostrar: `custa ${BOLSO.texto(80)} por cabeça`, fx: [{ ouro: -preco }, { _int: 'viagem_pernoite' }], ir: 'manha' });
    ops.push({ t: 'Descansar uma hora e seguir', descanso: 'curto' });
    ops.push(ficar);
    v.diario.push({ tipo: 'parada', local: id, txt: [desc].concat(cena).join(' ') });
    CENA.dinamica('_par_' + U.uid(), {
      t: `De passagem: ${L.n}`,
      nos: {
        ini: { txt: [VIAGEM.textoTrecho(v), `O caminho para ${dest} passa por ${L.n}. ${desc}`].filter(Boolean).concat(cena), op: ops },
        manha: { txt: [U.pick(['De manhã, a cidade cheira a pão velho e a cinza da noite.', 'A noite passa sem ninguém morrer, o que aqui é motivo de conversa.', 'Acordam com o barulho da rua e com o corpo menos pesado.'])], op: [seguir, ficar] }
      }
    }, { origem: 'parada' });
  },
  /* o trecho que o grupo acabou de andar, contado na chegada a uma parada */
  textoTrecho(v) {
    const tr = v && (v.diario || []).slice().reverse().find(e => e.tipo === 'trecho');
    if (!tr) return '';
    const d = `${String(tr.dias).replace('.', ',')} dia${tr.dias !== 1 ? 's' : ''}`;
    const por = REGIOES[tr.reg] ? ` por ${REGIOES[tr.reg].n}` : '';
    const vis = (tr.achados || []).length ? ` Ao longe, vocês notam: ${U.lista(tr.achados.slice(0, 4))}.` : '';
    return `${tr.mar ? 'Depois de ' + d + ' de barco' : 'Depois de ' + d + ' de estrada' + por}. ${(tr.cor || []).join(' ')}${vis}`.trim();
  },
  /* depois de um acontecimento na estrada: chegar, parar no próximo lugar ou seguir pelo campo */
  depoisEvento() {
    const v = G.viagem;
    if (!v) { UI.aba = 'local'; Salvar.gravar(); UI.render(); return; }
    if (v.campo) {
      if (v.campo.parada && G.local !== v.campo.parada) { G.viagem = null; UI.toast('O caminho mudou: a travessia foi interrompida.', 'mau'); Salvar.gravar(); UI.render(); return; }
      VIAGEM.continuarCampo(); return;
    }
    const esperado = v.passos[v.i - 1] && v.passos[v.i - 1].id;
    if (esperado && G.local !== esperado) { G.viagem = null; UI.toast('O caminho mudou: a viagem foi interrompida.', 'mau'); Salvar.gravar(); UI.render(); return; }
    if (v.i >= v.passos.length) VIAGEM.chegar(); else VIAGEM.parada(G.local);
  },
  chegar() {
    const v = G.viagem;
    G.viagem = null;
    UI.aba = 'local';
    registrar(`Chegada a ${LOCAIS[G.local].n}.`);
    if (v && v.diario && v.diario.length) {
      v.fim = G.dia; v.para = G.local;
      G.viagens = (G.viagens || []).concat([{ de: v.origem, para: G.local, inicio: v.inicio, fim: G.dia, diario: v.diario }]).slice(-25);
      VIAGEM._ultima = v;
      UI.viaSel = null;
      UI.modal({ t: `De ${LOCAIS[v.origem] ? LOCAIS[v.origem].n : '?'} a ${LOCAIS[G.local].n}`, k: 'largo', travado: 1, html: () => `${VIAGEM.htmlChegada(v)}<div class="botoes"><button data-a="viagem_entrar" data-foco>Entrar em ${U.esc(LOCAIS[G.local].n)}</button><button class="sec" data-a="viagem_entrar" data-v="curto">Descansar uma hora antes</button></div>` });
      Salvar.gravar();
      return;
    }
    VIAGEM.aoChegar();
  },
  aoChegar() {
    const L = LOCAIS[G.local];
    if (FLUXO.chegada()) return;
    if (L && L.ermo && typeof ERMOS !== 'undefined' && ERMOS.chegada) { try { if (ERMOS.chegada(G.local)) return; } catch (e) { console.error(e); } }
    Salvar.gravar(); UI.render();
  },
  /* diário de uma viagem: cada trecho, cada parada */
  /* a chegada: uma vinheta por trecho numa faixa, o trecho escolhido aberto, setas para andar */
  htmlChegada(v) {
    const nome = id => (LOCAIS[id] ? LOCAIS[id].n : 'algum lugar');
    const ps = (v.diario || []).filter(e => ['trecho', 'parada', 'campo'].includes(e.tipo));
    const fim = { tipo: 'chegada', local: G.local };
    const todos = ps.concat([fim]);
    let i = UI.viaSel; if (typeof i !== 'number' || !(i >= 0 && i < todos.length)) i = todos.length - 1;
    const AMB = typeof AMBIENTE !== 'undefined';
    const pedido = e => !AMB ? null : e.tipo === 'parada' || e.tipo === 'chegada' ? AMBIENTE.doLocal(e.local) : AMBIENTE.daEstrada(e);
    const rot = e => e.tipo === 'trecho' ? `${nome(e.de)} → ${nome(e.para)}` : e.tipo === 'campo' ? `Campo · dia ${e.dia}` : e.tipo === 'parada' ? `Em ${nome(e.local)}` : `Chegada: ${nome(e.local)}`;
    const linha = todos.map((e, k) => `<button class="${k === i ? 'ativo' : ''}" data-a="via_sel" data-v="${k}" title="${U.esc(rot(e))}">${AMB ? AMBIENTE.html(pedido(e), 'mini') : ''}<small>${U.esc(rot(e))}</small></button>`).join('');
    const e = todos[i];
    const lista = xs => { xs = xs || []; return xs.length > 5 ? `${U.lista(xs.slice(0, 5))} e mais ${xs.length - 5}` : U.lista(xs); };
    let corpo = '';
    if (e.tipo === 'chegada') {
      const L = LOCAIS[e.local];
      corpo = `<h4>${U.esc(L ? L.n : '')}</h4>${AMB ? AMBIENTE.html(pedido(e), 'faixa') : ''}<p>${U.esc(String((L && L.desc) || '').split(/(?<=[.!?])\s/)[0])}</p><p class="mini">${ps.length} etapa${ps.length !== 1 ? 's' : ''} desde ${U.esc(nome(v.origem))}, ${Math.max(1, Math.round((G.dia - (v.inicio || G.dia)) * 2) / 2).toString().replace('.', ',')} dias de caminho.</p>`;
    } else {
      const comida = e.comida || [];
      const ruins = comida.filter(m => m.k === 'mau').length;
      const resumo = comida.length ? (ruins ? `Comida: ${ruins} aperto${ruins !== 1 ? 's' : ''} no caminho` : 'Comida: todos comeram') : '';
      corpo = `<h4>${U.esc(rot(e))}</h4>${AMB ? AMBIENTE.html(pedido(e), e.tipo === 'parada' ? 'faixa' : 'faixa viagem') : ''}
        ${e.tipo === 'trecho' ? `<p class="sobre">${String(e.dias).replace('.', ',')} dia${e.dias !== 1 ? 's' : ''} ${e.mar ? 'de barco' : 'de estrada'} · ${U.esc(REGIOES[e.reg] ? REGIOES[e.reg].n : '')}</p>` : e.tipo === 'campo' ? `<p class="sobre">pelo campo · ${U.esc(REGIOES[e.reg] ? REGIOES[e.reg].n : '')}</p>` : ''}
        <p>${U.esc(e.tipo === 'parada' ? (e.txt || '') : (e.cor || []).join(' '))}</p>
        ${e.feito ? `<p class="mini">${U.esc(e.feito)}</p>` : ''}
        ${e.evento ? `<p class="mini">No caminho: ${U.esc(e.evento === true ? 'um encontro' : e.evento)}.</p>` : ''}
        ${(e.achados || []).length ? `<p class="mini">Ao longe, vocês notam: ${U.esc(lista(e.achados))}.</p>` : ''}
        ${resumo ? `<details class="via-comida"><summary>${resumo}</summary><ul class="msgs">${comida.map(m => `<li class="${m.k || ''}">${U.esc(m.t)}</li>`).join('')}</ul></details>` : ''}`;
    }
    const nav = `<div class="via-nav"><button class="sec" data-a="via_sel" data-v="${Math.max(0, i - 1)}" ${i === 0 ? 'disabled' : ''}>◀ Antes</button><span>${i + 1} de ${todos.length}</span><button class="sec" data-a="via_sel" data-v="${Math.min(todos.length - 1, i + 1)}" ${i === todos.length - 1 ? 'disabled' : ''}>Depois ▶</button></div>`;
    return `<div class="via-linha">${linha}</div><div class="via-passo">${corpo}</div>${nav}`;
  },
  htmlDiario(v, comImagens) {
    const nome = id => (LOCAIS[id] ? LOCAIS[id].n : 'algum lugar');
    const vinheta = e => (comImagens && typeof AMBIENTE !== 'undefined' ? AMBIENTE.html(AMBIENTE.daEstrada(e), 'mini') : '');
    const partes = (v.diario || []).map(e => {
      const comida = (e.comida || []).map(m => `<li class="${m.k || ''}">${U.esc(m.t)}</li>`).join('');
      const vis = (e.achados || []).length ? `<p class="mini">Ao longe, vocês notam: ${U.esc(U.lista(e.achados))}.</p>` : '';
      const ev = e.evento ? `<p class="mini">No caminho: ${U.esc(e.evento === true ? 'um encontro' : e.evento)}.</p>` : '';
      if (e.tipo === 'trecho') return `<h4>${U.esc(nome(e.de))} → ${U.esc(nome(e.para))}</h4>${vinheta(e)}<p class="sobre">${String(e.dias).replace('.', ',')} dia${e.dias !== 1 ? 's' : ''} ${e.mar ? 'de barco' : 'de estrada'} · ${U.esc(REGIOES[e.reg] ? REGIOES[e.reg].n : '')}</p><p>${U.esc((e.cor || []).join(' '))}</p>${ev}${vis}${comida ? `<ul class="msgs">${comida}</ul>` : ''}`;
      if (e.tipo === 'parada') return `<h4>Em ${U.esc(nome(e.local))}</h4><p>${U.esc(e.txt || '')}</p>${e.feito ? `<p class="mini">${U.esc(e.feito)}</p>` : ''}`;
      if (e.tipo === 'campo') return `<h4>Pelo campo · ${U.esc(REGIOES[e.reg] ? REGIOES[e.reg].n : '')}</h4>${vinheta(e)}<p class="sobre">dia ${e.dia}</p><p>${U.esc((e.cor || []).join(' '))}</p>${ev}${vis}${comida ? `<ul class="msgs">${comida}</ul>` : ''}`;
      return '';
    });
    return `<div class="diario-viagem">${partes.join('')}</div>`;
  },

  /* ---------- Pelo campo, sem estrada ---------- */
  planoCampo(alvo) {
    const A = LOCAIS[G.local];
    const B = alvo.local ? LOCAIS[alvo.local] : alvo;
    if (!A || !B) return null;
    const dist = Math.hypot(B.x - A.x, B.y - A.y);
    if (dist < 0.004) return null;
    const N = Math.max(4, Math.ceil(dist / 0.008));
    let soma = 0, k = 0;
    const regs = {};
    for (let i = 1; i < N; i++) {
      const t = i / N, x = A.x + (B.x - A.x) * t, y = A.y + (B.y - A.y) * t;
      if (MAPA.terra(x, y) <= 0) return { mar: true };
      const r = MAPA.regiao(x, y);
      regs[r] = (regs[r] || 0) + 1;
      soma += VIAGEM.FATOR_CAMPO[r] || 1.3; k++;
    }
    if (regs.limiar && !G.flags.limiar_aberto) return { proibido: true };
    const fator = k ? soma / k : 1.3;
    const dias = Math.max(0.5, Math.round(dist * VIAGEM.DIAS_POR_UNIDADE * 1.5 * fator * 2) / 2);
    return { dias, dist, regs: Object.keys(regs) };
  },
  partirCampo(alvo) {
    const pl = VIAGEM.planoCampo(alvo);
    if (!pl) { UI.toast('Vocês já estão aí.', 'mau'); return; }
    if (pl.mar) { UI.toast('Há mar no caminho. Por fora da estrada só se vai a pé; procurem um porto.', 'mau'); return; }
    if (pl.proibido) { UI.toast('Algo nesse rumo faz os pés pararem sozinhos. Ainda não.', 'mau'); return; }
    const A = LOCAIS[G.local];
    const B = alvo.local ? LOCAIS[alvo.local] : alvo;
    G.viagem = { campo: { de: [A.x, A.y], para: [B.x, B.y], local: alvo.local || null, dias: pl.dias, feito: 0, parada: null }, destino: alvo.local || null, origem: G.local, inicio: G.dia, diario: [] };
    UI.selMapa = null; UI.selPonto = null;
    registrar(`O grupo sai da estrada em ${A.n} e corta pelo campo${alvo.local ? ' rumo a ' + B.n : ''} (${String(pl.dias).replace('.', ',')} dias).`);
    VIAGEM.continuarCampo();
  },
  continuarCampo() {
    const v = G.viagem;
    if (!v || !v.campo) return;
    const c = v.campo;
    while (c.feito < c.dias) {
      const passo = Math.min(1, c.dias - c.feito);
      c.feito = Math.round((c.feito + passo) * 2) / 2;
      const t = c.feito / c.dias;
      const x = c.de[0] + (c.para[0] - c.de[0]) * t, y = c.de[1] + (c.para[1] - c.de[1]) * t;
      const reg = MAPA.regiao(x, y);
      G._estrada = true; G.avisos = [];
      passarDias(passo);
      G._estrada = false;
      if (!G.viagem) return;
      VIAGEM.rastro(x, y);
      const entrada = { tipo: 'campo', reg, dias: passo, cor: VIAGEM.cor(reg), comida: (G.avisos || []).splice(0), achados: VIAGEM.revelar(x, y, 0.045), dia: Math.floor(G.dia) };
      v.diario.push(entrada);
      const fim = c.feito >= c.dias;
      if (!fim && Math.random() < 0.3 + G.sino * 0.02) {
        c.parada = VIAGEM.pararNoCampo(x, y, reg);
        UI.aba = 'local';
        let abriu = false;
        if (typeof ERMOS !== 'undefined' && ERMOS.eventoCampo) { try { abriu = ERMOS.eventoCampo(reg, { dia: G.dia, onde: REGIOES[reg] ? REGIOES[reg].n : '', perto: VIAGEM.pontoPerto(x, y) }); } catch (e) { console.error(e); } }
        if (!abriu) ESTRADA.evento(reg, REGIOES[reg] ? REGIOES[reg].n : 'o ermo');
        if (G.cena && C.cenas[G.cena.id]) entrada.evento = textoCena(C.cenas[G.cena.id].t || 'Um encontro', {});
        return;
      }
    }
    if (c.local) moverGrupo(c.local);
    else VIAGEM.pararNoCampo(c.para[0], c.para[1], MAPA.regiao(c.para[0], c.para[1]));
    VIAGEM.chegar();
  },
  /* o ponto ainda escondido mais perto (para os acontecimentos do campo apontarem para ele) */
  pontoPerto(x, y) {
    let melhor = null, d = 0.08;
    for (const [id, L] of Object.entries(LOCAIS)) {
      if (!L.ermo || G.descobertos[id]) continue;
      const dd = Math.hypot(L.x - x, L.y - y);
      if (dd < d) { d = dd; melhor = id; }
    }
    return melhor;
  },
  /* uma parada no meio do nada vira um lugar do mapa (o grupo pode acampar, explorar, voltar) */
  pararNoCampo(x, y, reg) {
    const R = REGIOES[reg] || { n: 'Vaelmor', clima: [''] };
    const cult = typeof CULTURAS !== 'undefined' ? CULTURAS[reg] : null;
    const id = '_c_' + U.uid();
    registrarLocalDin(id, {
      n: U.pick(['Campo aberto', 'Ermo', 'Lugar sem nome', 'Descampado', 'Trilha de bicho']) + ' · ' + R.n,
      reg, x: Math.round(x * 1000) / 1000, y: Math.round(y * 1000) / 1000, tipo: 'ermo', serv: [],
      desc: [U.pick(R.clima || ['']), cult && cult.noite && cult.noite.length ? U.pick(cult.noite) : 'Nenhuma estrada, nenhum muro, nenhum nome.'].join(' ').trim()
    });
    const velho = G.local;
    moverGrupo(id);
    /* apaga paradas antigas no campo onde não há mais ninguém */
    const paradas = Object.keys(G.locaisDin || {}).filter(k => k.startsWith('_c_'));
    if (paradas.length > 25) for (const k of paradas.slice(0, paradas.length - 25)) if (k !== id && k !== velho && !G.herois.some(h => h.local === k)) { delete G.locaisDin[k]; delete LOCAIS[k]; delete G.descobertos[k]; delete G.visitados[k]; }
    return id;
  }
};
Object.assign(INTERNOS, {
  viagem_seguir() { const v = G.viagem; if (v) { v.acao = 'seguir'; const u = v.diario[v.diario.length - 1]; if (u && u.tipo === 'parada') u.feito = 'O grupo seguiu viagem.'; } return []; },
  viagem_parar() { const v = G.viagem; if (v) { const u = v.diario[v.diario.length - 1]; if (u && u.tipo === 'parada') u.feito = 'O grupo parou aqui.'; G.viagens = (G.viagens || []).concat([{ de: v.origem, para: G.local, inicio: v.inicio, fim: G.dia, diario: v.diario }]).slice(-25); registrar(`A viagem para em ${LOCAIS[G.local].n}.`); } G.viagem = null; return []; },
  viagem_pernoite() { G._refeicaoPaga = G.grupo.slice(); const msgs = descansoLongo(true); G._refeicaoPaga = null; const v = G.viagem; if (v) { const u = v.diario[v.diario.length - 1]; if (u && u.tipo === 'parada') u.feito = 'O grupo passou a noite e seguiu de manhã.'; } return msgs; }
});

/* ---------- Estrada e arredores ---------- */
const ESTRADA = {
  eventoConteudo(reg) {
    const lista = C.eventos.filter(e => {
      const ok = e.reg === '*' || e.reg === reg || (Array.isArray(e.reg) && e.reg.includes(reg));
      return ok && !(e.uma && G.eventosVistos[e.id]) && cond(e.se);
    });
    if (!lista.length) return null;
    /* eventos já vistos ficam menos prováveis */
    const pesos = lista.map(e => Object.assign({}, e, { p: (e.p || 1) / (1 + 2 * (G.eventosVistos[e.id] || 0)) }));
    return U.peso(pesos);
  },
  evento(reg, onde) {
    const ev = Math.random() < 0.55 ? ESTRADA.eventoConteudo(reg) : null;
    if (ev) { G.eventosVistos[ev.id] = (G.eventosVistos[ev.id] || 0) + 1; CENA.abrir(ev.cena, { origem: 'viagem' }); return; }
    ESTRADA.encontro(reg, onde);
  },
  encontro(reg, onde, motivo) {
    const inim = GER.encontroOrcado(reg);
    if (!inim || !inim.length) { UI.render(); return; }
    const humanos = inim.every(([id]) => BEST[id].tipo === 'humanoide');
    const desc = GER.descreverEncontro(inim);
    const intro = motivo ? motivo(desc) : `Na estrada perto de ${onde}, ${U.pick(['algo se move entre as árvores', 'os cavalos se assustam', 'o vento traz o cheiro antes', 'um silêncio estranho cai sobre o caminho', 'pegadas frescas cruzam a trilha'])}. São ${desc}.`;
    const nv = GER.nivelGrupo();
    const ops = [
      { t: 'Lutar', luta: { inim, ok: 'venceu', fuga: 'fugiu', orcado: true } },
      { t: 'Tentar passar sem ser visto', teste: { per: 'furtividade', cd: 10 + Math.ceil(inim.reduce((s, x) => s + x[1], 0) / 2), quem: 'grupo' }, ok: 'evitou', falha: 'visto' }
    ];
    if (humanos) ops.push({ t: 'Negociar a passagem', teste: { per: 'persuasao', cd: 13 + Math.floor(nv / 3) }, ok: 'acordo', falha: 'visto' });
    if (humanos) ops.push({ t: `Pagar para passar (${5 * H.grupo().length} po)`, se: { ouro: 5 * H.grupo().length }, mostrar: `pedem ${5 * H.grupo().length} po`, fx: [{ ouro: -5 * H.grupo().length }], ir: 'pagou' });
    ops.push({ t: 'Voltar pelo caminho e esperar que passem', teste: { per: 'sobrevivencia', cd: 12, quem: 'melhor' }, ok: 'esperou', falha: 'visto', okFx: [{ dias: 0.5 }] });
    CENA.dinamica('_enc_' + U.uid(), {
      t: 'Encontro na estrada', nos: {
        ini: { txt: [intro], op: ops },
        visto: { txt: 'Não deu. Eles avançam.', op: [{ t: 'Lutar', luta: { inim, ok: 'venceu', fuga: 'fugiu', orcado: true } }, { t: 'Correr sem olhar para trás', teste: { atr: 'des', cd: 12, quem: 'todos' }, ok: 'fugiu', falha: 'cercados', falhaFx: [{ dano: '1d6', t: 'cort' }] }] },
        cercados: { txt: 'Quem tropeçou fica para trás, e quem não tropeçou volta para buscar. Agora não há mais para onde correr.', op: [{ t: 'Lutar de costas uns para os outros', luta: { inim, ok: 'venceu', orcado: true } }, { t: 'Largar as bolsas no chão e se render', fx: [{ ouro: -5 * H.grupo().length }], ir: 'pagou' }] },
        venceu: { txt: U.pick(['Os corpos ficam na estrada. Daqui a uma noite, alguns vão levantar.', 'O caminho fica livre, por enquanto.', 'Vocês limpam as armas na grama e seguem.']), op: [{ t: 'Seguir viagem', fim: true }, { t: 'Parar uma hora para enfaixar as feridas', descanso: 'curto' }] },
        fugiu: { txt: 'Vocês correm até perder o fôlego, e então correm mais um pouco.', op: [{ t: 'Seguir, olhando para trás a cada curva', fim: true }, { t: 'Esconder-se no mato e recuperar o fôlego', descanso: 'curto' }] },
        evitou: { txt: 'Vocês passam rentes ao perigo, sem um ruído. Ninguém percebe.', op: [{ t: 'Seguir em silêncio', fim: true }, { t: 'Segui-los de longe para ver o que carregam', teste: { per: 'furtividade', cd: 14, quem: 'grupo' }, ok: 'rastro', falha: 'visto' }] },
        rastro: { txt: 'Eles acampam num barranco e bebem até cair. A bolsa de um deles ficou longe do fogo.', op: [{ t: 'Pegar a bolsa e sumir', fx: [{ _int: 'tesouro', tier: 1 }, { trevas: 1 }], fim: true }, { t: 'Deixar quieto e seguir', fim: true }] },
        esperou: { txt: 'Meio dia escondidos num valo, com a lama até a cintura. Eles passam cantando. Ninguém olha para baixo.', op: [{ t: 'Sair do valo e seguir', fim: true }, { t: 'Revistar o caminho por onde eles vieram', teste: { per: 'investigacao', cd: 13 }, ok: 'rastro', falha: 'nada' }] },
        nada: { txt: 'Pegadas, um dente, uma bota furada. Nada que valha a lama.', op: [{ t: 'Seguir viagem', fim: true }, { t: 'Rir da própria sorte e seguir', fim: true }] },
        acordo: { txt: 'Algumas palavras certas, algumas mentiras melhores ainda. Eles deixam vocês passar.', op: [{ t: 'Seguir antes que mudem de ideia', fim: true }, { t: 'Perguntar o que há no caminho adiante', teste: { per: 'intuicao', cd: 12 }, ok: 'aviso', falha: 'mentira' }] },
        aviso: { txt: 'Um deles, o mais novo, fala mais do que devia: há mortos andando na próxima ponte, e ninguém de bom senso passa por lá de noite.', op: [{ t: 'Agradecer e seguir', fim: true }, { t: 'Dar uma moeda pelo aviso', fx: [{ ouro: -0.1 }, { rep: 'povo', v: 1 }], fim: true }] },
        mentira: { txt: 'Eles riem e contam uma história de tesouro enterrado que não convence nem o cavalo.', op: [{ t: 'Seguir viagem', fim: true }, { t: 'Fingir que acreditou', fim: true }] },
        pagou: { txt: 'O dinheiro troca de mãos. Eles riem e abrem caminho.', op: [{ t: 'Seguir de cabeça baixa', fim: true }, { t: 'Guardar o rosto de cada um para depois', fx: [{ trevas: 1, em: 'lider' }], fim: true }] }
      }
    }, { origem: 'viagem' });
  },
  explorar() {
    const reg = LOCAIS[G.local].reg;
    passarDias(0.5);
    const r = Math.random();
    if (r < 0.4) { const ev = ESTRADA.eventoConteudo(reg); if (ev) { G.eventosVistos[ev.id] = (G.eventosVistos[ev.id] || 0) + 1; CENA.abrir(ev.cena, {}); return; } }
    if (r < 0.7) { ESTRADA.encontro(reg, LOCAIS[G.local].n, desc => `Explorando os arredores de ${LOCAIS[G.local].n}, vocês dão de cara com ${desc}.`); return; }
    if (r < 0.9) {
      const t = GER.tesouro(Math.max(1, Math.floor(REGIOES[reg].nv[0] / 2)));
      CENA.dinamica('_exp_' + U.uid(), { t: 'Os arredores', nos: { ini: { txt: [U.pick(['Uma carroça tombada no barranco, com o dono morto há dias e a carga intacta.', 'Um esconderijo de contrabandista debaixo de uma pedra solta.', 'Um corpo enforcado numa árvore, com a bolsa ainda no cinto.', 'Ervas medicinais crescendo numa cova rasa.'])], op: [{ t: 'Pegar o que der', fx: [{ _int: 'tesouro', tier: Math.max(1, Math.floor(REGIOES[reg].nv[0] / 2)) }], ir: 'fim' }, { t: '[Medicina] Colher ervas e tratar os feridos', teste: { per: 'medicina', cd: 12, quem: 'melhor' }, ok: 'ervas', falha: 'fim' }] }, ervas: { txt: 'Folhas amargas, mastigadas e postas nas feridas. Arde, mas fecha.', fx: [{ cura: '2d4', em: 'todos' }] }, fim: { txt: 'Vocês voltam antes do anoitecer.' } } });
      void t; return;
    }
    UI.toast('Meio dia de caminhada. Nada além de vento e corvos.');
    UI.render();
  },
  acampar() {
    const reg = LOCAIS[G.local].reg;
    const risco = 0.25 + G.sino * 0.03;
    if (Math.random() < risco) {
      const inim = GER.encontroOrcado(reg);
      if (inim && inim.length) {
        CENA.dinamica('_acamp_' + U.uid(), { t: 'Emboscada no acampamento', nos: { ini: { txt: [`No meio da noite, o vigia ouve o mato se mexer. ${U.pick(['Tarde demais.', 'Há olhos entre as árvores.', 'Alguma coisa pisou nas brasas.'])} São ${GER.descreverEncontro(inim)}.`], op: [{ t: 'Defender o acampamento', luta: { inim, ok: 'fim', fuga: 'fuga', orcado: true } }] }, fim: { txt: 'Depois do sangue, o resto da noite passa em silêncio. Vocês dormem pouco, mas dormem.', fx: [{ descanso: 'longo' }] }, fuga: { txt: 'Vocês fogem deixando as cobertas para trás. Ninguém dorme.' } } });
        return;
      }
    }
    const msgs = descansoLongo(false);
    msgs.forEach(m => UI.toast(m.t, m.k));
    PREP.depoisDescanso();
    Salvar.gravar(); UI.render();
  }
};

/* ---------- Resgate após derrota ---------- */
const RESGATE = {
  levantar() { for (const h of H.grupo()) if (!h.caiuMorto && h.pv <= 0) { h.pv = 1; h.morte = { s: 0, f: 0 }; } },
  padrao() {
    RESGATE.levantar();
    G.viagem = null;
    const destino = RESGATE.refugio();
    /* quem acha os caídos leva uma parte de cada bolso */
    let perda = 0;
    if (!G.flags._semPerda) for (const h of H.grupo()) { const m = BOLSO.de(h); for (const k of MOEDAS_ORDEM) { const n = Math.floor((m[k] || 0) * 0.3); m[k] -= n; perda += n * MOEDA[k]; } }
    delete G.flags._semPerda;
    passarDias(1);
    moverGrupo(destino);
    registrar(`O grupo foi derrotado e acordou em ${LOCAIS[destino].n}.`, 'morte');
    CENA.dinamica('_resg_' + U.uid(), { t: 'Depois da queda', nos: { ini: { txt: [`Escuridão. Depois, o cheiro de palha e de unguento. Vocês acordam em ${LOCAIS[destino].n}, enfaixados e mais pobres: ${perda ? BOLSO.texto(perda) + ' sumiram dos bolsos' : 'só a dignidade sumiu'}.`, U.pick(['Um pastor achou vocês na estrada e cobrou pelo transporte antes que acordassem.', 'Saqueadores levaram o que puderam e deixaram os corpos para os corvos. Os corvos foram mais gentis.', 'Alguém arrastou vocês até aqui. Ninguém sabe dizer quem.'])] } } });
  },
  refugio() {
    const com = Object.keys(LOCAIS).filter(id => G.descobertos[id] && (LOCAIS[id].serv || []).some(s => s === 'templo' || s === 'taverna'));
    let melhor = 'vau_lapides', dist = Infinity;
    for (const id of com) { const r = id === G.local ? { dias: 0 } : rota(G.local, id); if (r && r.dias < dist) { dist = r.dias; melhor = id; } }
    return melhor;
  }
};

/* ---------- Masmorra ---------- */
const MAS = {
  entrar() {
    const ms = G.masmorras[G.local];
    G.masmorra = GER.novaMasmorra(G.local);
    if (ms) G.masmorras[G.local].limpa = false;
    G.masmorra.msgs = [];
    registrar(`O grupo desceu em ${G.masmorra.n}.`);
    UI.render();
  },
  porta(i) {
    const m = G.masmorra;
    const sala = m.salas[m.passo][i];
    m.msgs = [];
    m.sala = sala;
    const desc = sala.desc;
    const nvRef = Math.max(GER.nivelGrupo(), m.nv);
    if (sala.inim && !sala.orcado) { sala.inim = GER.orcar(sala.inim, nvRef); sala.orcado = 1; }
    if (sala.guarda && !sala.orcado) { sala.guarda = GER.orcar(sala.guarda, nvRef, 1); sala.orcado = 1; }
    switch (sala.tipo) {
      case 'luta':
        m.pausa = true;
        CENA.dinamica('_sala_' + U.uid(), { t: m.n, nos: { ini: { txt: [desc, `Algo se mexe no escuro: ${GER.descreverEncontro(sala.inim)}.`], op: [{ t: 'Lutar', luta: { inim: sala.inim, ok: 'fim', fuga: 'fuga', orcado: true } }] }, fim: { txt: 'A sala fica quieta.', fx: [{ _int: 'mas_ok' }] }, fuga: { txt: 'Vocês recuam pelo corredor e voltam por onde vieram.', fx: [{ _int: 'mas_fuga' }] } } }, { origem: 'masmorra' });
        return;
      case 'armadilha': {
        const a = sala.arm;
        m.pausa = true;
        CENA.dinamica('_sala_' + U.uid(), { t: m.n, nos: {
          ini: { txt: [desc], op: [{ t: 'Avançar com cuidado', teste: { per: 'percepcao', cd: a.te.cd, quem: 'melhor' }, ok: 'viu', falha: 'caiu' }] },
          viu: { txt: `Vocês percebem a tempo: ${a.n.toLowerCase()}. ${a.txt}`, op: [{ t: '[Investigação] Desarmar', teste: { per: 'investigacao', cd: a.te.cd, quem: 'melhor' }, ok: 'desarmou', falha: 'caiu' }, { t: 'Contornar com cuidado', teste: { per: 'acrobacia', cd: a.te.cd - 2, quem: 'todos' }, ok: 'passou', falhaFx: [{ dano: a.d, t: a.t, em: 'ator' }] }] },
          caiu: { txt: `${a.txt}`, op: [{ t: 'Reagir', teste: Object.assign({ quem: 'todos' }, a.te), ok: 'passou', falhaFx: [{ dano: a.d, t: a.t, em: 'ator' }].concat(a.cond ? [{ cond: a.cond, em: 'ator' }] : []) }] },
          desarmou: { txt: 'O mecanismo estala e para. Pelo menos esta não pega ninguém.', fx: [{ xp: 30 }, { _int: 'mas_ok' }] },
          passou: { txt: 'Vocês passam, com algumas marcas novas.', fx: [{ _int: 'mas_ok' }] }
        } }, { origem: 'masmorra' });
        return;
      }
      case 'tesouro': {
        m.pausa = true;
        const nos = { ini: { txt: [desc, 'No canto, um brilho: alguém guardou coisas aqui e não voltou para buscar.'], op: sala.guarda ? [{ t: 'Pegar o tesouro', luta: { inim: sala.guarda, ok: 'pega', fuga: 'fuga', orcado: true } }] : [{ t: 'Pegar o tesouro', ir: 'pega' }] }, pega: { txt: 'Moedas, frascos e coisas que valem mais do que parecem.', fx: [{ _int: 'tesouro', tier: G.masmorra ? Math.ceil(G.masmorra.nv / 2) : 1 }, { _int: 'mas_ok' }] }, fuga: { txt: 'Vocês fogem de mãos vazias.', fx: [{ _int: 'mas_fuga' }] } };
        if (sala.guarda) nos.ini.txt.push(`Mas há guardas: ${GER.descreverEncontro(sala.guarda)}.`);
        CENA.dinamica('_sala_' + U.uid(), { t: m.n, nos }, { origem: 'masmorra' });
        return;
      }
      case 'evento': {
        m.pausa = true;
        const ev = sala.ev;
        const nos = { ini: { txt: [desc, ev.txt], op: [] } };
        ev.ops.forEach((o, k) => {
          const fim = 'r' + k;
          nos[fim] = { txt: o.res, fx: [...(o.fx || []), ...(o.loot ? [{ _int: 'tesouro', tier: Math.ceil(m.nv / 2) }] : []), ...(o.xp ? [{ xp: o.xp }] : []), ...(o.bencao ? [{ _int: 'pvTemp', d: '1d8' }] : []), { _int: 'mas_ok' }] };
          if (o.luta) { nos.ini.op.push({ t: o.t, luta: { inim: o.luta, ok: fim, fuga: 'fuga' } }); nos.fuga = { txt: 'Vocês recuam.', fx: [{ _int: 'mas_fuga' }] }; }
          else if (o.teste) { nos.ini.op.push({ t: o.t, teste: Object.assign({ quem: 'escolher' }, o.teste), ok: fim, falha: 'falhou' + k }); nos['falhou' + k] = { txt: 'Não funciona. Vocês seguem, mais nervosos.', fx: o.barulho ? [{ _int: 'mas_ok' }] : [{ _int: 'mas_ok' }] }; }
          else nos.ini.op.push({ t: o.t, ir: fim });
        });
        CENA.dinamica('_sala_' + U.uid(), { t: m.n, nos }, { origem: 'masmorra' });
        return;
      }
      default:
        m.resultado = [desc];
        m.passo++;
        m.msgs = descansoCurto();
        UI.render();
    }
  },
  ok() { const m = G.masmorra; if (!m) return []; m.passo++; m.pausa = false; return []; },
  fuga() { G.masmorra = null; return [{ k: 'mau', t: 'Vocês saem da masmorra.' }]; },
  seguir() { G.masmorra.resultado = null; G.masmorra.msgs = []; UI.render(); },
  chefe() {
    const m = G.masmorra;
    m.pausa = true;
    const inim = GER.orcar(m.chefe, Math.max(GER.nivelGrupo(), m.nv), 3);
    CENA.dinamica('_chefe_' + U.uid(), { t: m.n, nos: { ini: { txt: [m.textoChefe], op: [{ t: 'Lutar', luta: { inim, ok: 'fim', fuga: 'fuga', titulo: m.n, orcado: true } }] }, fim: { txt: 'O último inimigo cai. No silêncio que vem depois, vocês ouvem a própria respiração e mais nada.', fx: [{ _int: 'mas_chefe' }] }, fuga: { txt: 'Vocês fogem para a superfície.', fx: [{ _int: 'mas_fuga' }] } } }, { origem: 'masmorra' });
  },
  vencerChefe() {
    const m = G.masmorra;
    if (!m) return [];
    m.feito = true; m.pausa = false;
    G.masmorras[m.local] = { renova: G.dia + 15, limpa: true };
    const tier = Math.ceil(m.nv / 2) + 1;
    const t = GER.tesouro(tier);
    const xp = 60 * m.nv; darXP(xp);
    const msgs = TESOURO.dar(t, tier, 'Tesouro do fundo').concat([{ k: 'bom', t: `+${xp} XP para cada herói` }]);
    for (const c of (G.contratoAtivo || []).filter(x => x.masmorra && x.destino === m.local)) msgs.push(...INTERNOS.pagar_contrato({ id: c.id }));
    registrar(`${m.n} foi limpa.`, 'missao');
    return msgs;
  },
  sair() { G.masmorra = null; UI.render(); Salvar.gravar(); }
};
INTERNOS.mas_ok = () => MAS.ok();
INTERNOS.mas_fuga = () => MAS.fuga();
INTERNOS.mas_chefe = () => MAS.vencerChefe();

/* ---------- Contratos ---------- */
const QUADRO = {
  abrir() {
    const lista = GER.contratos(G.local);
    UI.modal({ t: `Quadro de avisos · ${LOCAIS[G.local].n}`, k: 'largo', html: () => {
      const ativos = G.contratoAtivo || [];
      return `<p class="mini">Até 3 contratos ao mesmo tempo. Os avisos são trocados a cada 10 dias.</p>
      ${lista.map(c => { const aceito = ativos.some(a => a.id === c.id); return `<article class="contrato"><h3>${U.esc(c.nome)}</h3><p>${U.esc(c.desc)}</p><p class="mini">Destino: ${LOCAIS[c.destino].n}${c.destino === G.local ? ' (aqui)' : ''} · ${c.pag * (c.masmorra ? 1 : 1)} po</p>${aceito ? '<span class="selo">Aceito</span>' : `<button data-a="aceitar_ct" data-v="${c.id}" ${ativos.length >= 3 ? 'disabled' : ''}>Aceitar</button>`}</article>`; }).join('')}`;
    } });
  },
  aceitar(id) {
    const c = (G.contratos[G.local] || []).find(x => x.id === id);
    if (!c) return;
    G.contratoAtivo = G.contratoAtivo || [];
    if (G.contratoAtivo.length >= 3) return;
    G.contratoAtivo.push(c);
    G.contratos[G.local] = G.contratos[G.local].filter(x => x.id !== id);
    G.descobertos[c.destino] = 1;
    registrar(`Contrato aceito: ${c.nome}.`, 'missao');
    UI.toast(`Contrato aceito: ${c.nome}`, 'bom');
    UI.render();
  },
  cumprir(id) {
    let c = G.contratoAtivo.find(x => x.id === id);
    if (!c) return;
    const nos = {};
    const pagar = (pago) => [{ _int: 'pagar_contrato', id: c.id, pago }];
    const torcao = c.torcao && GER.torcoes.find(t => t.id === c.torcao);
    c = Object.assign({}, c, { inim: GER.orcar(c.inim, Math.max(GER.nivelGrupo(), REGIOES[LOCAIS[c.destino].reg].nv[0])) });
    if (c.tipo === 'escolta') {
      nos.ini = { txt: [`A viagem com ${c.cliente.split(' ')[0]} chega ao fim em ${LOCAIS[c.destino].n}. Mas antes da última curva, o mato se mexe.`], op: [{ t: 'Proteger o cliente', luta: { orcado: true, inim: c.inim, ok: torcao ? 'torcao' : 'pago', fuga: 'perdeu' } }] };
      nos.perdeu = { txt: 'Vocês fogem. O cliente não. O contrato morre com ele.', fx: [{ _int: 'pagar_contrato', id: c.id, pago: 0 }] };
    } else {
      nos.ini = { txt: [c.desc, torcao && c.tipo !== 'cacada' ? 'Vocês encontram o alvo.' : `Vocês encontram ${GER.descreverEncontro(c.inim)}.`], op: torcao ? [{ t: 'Aproximar-se', ir: 'torcao' }] : [{ t: 'Atacar', luta: { orcado: true, inim: c.inim, ok: 'pago', fuga: 'fugiu' } }] };
      nos.fugiu = { txt: 'Vocês recuam. O contrato continua aberto.' };
    }
    nos.pago = { txt: U.pick(['Serviço feito. A prova vai num saco, e o pagamento vem em moedas sujas.', 'Mais um nome riscado no quadro. Ninguém pergunta como foi.', 'Vocês voltam com sangue nas botas e ouro no bolso.']), fx: pagar(1) };
    if (torcao) {
      nos.torcao = { txt: [torcao.txt(c)], op: torcao.ops.map((o, k) => {
        const fim = 'tc' + k;
        nos[fim] = { txt: o.txt, fx: [...o.fx, ...pagar(o.pago)] };
        if (o.luta) return { t: o.t, luta: { orcado: true, inim: c.inim, ok: fim, fuga: 'fugiu' } };
        if (o.teste) { nos['tf' + k] = { txt: 'Não funciona. Vocês fazem o serviço do jeito antigo.', fx: pagar(1) }; return { t: o.t, teste: o.teste, ok: fim, falha: 'tf' + k }; }
        return { t: o.t, ir: fim };
      }) };
      if (!nos.fugiu) nos.fugiu = { txt: 'Vocês recuam. O contrato continua aberto.' };
    }
    CENA.dinamica('_ct_' + U.uid(), { t: c.nome, nos }, {});
  }
};

/* ---------- Taverna e templo ---------- */
const SERV = {
  /* pouso em três níveis, com preços do SRD (diária + refeição) */
  POUSOS: {
    estabulo: { n: 'Palha no estábulo', pc: 10, d: 'descanso longo entre cavalos; a comida é por conta de cada um' },
    modesto: { n: 'Quarto modesto e uma refeição quente', pc: 80, d: 'descanso longo, com sopa, pão e cerveja rala', come: 1 },
    bom: { n: 'Quarto bom, banho quente e vinho', pc: 200, d: 'descanso longo, refeição farta e 1d8 PV temporários', come: 1, pvTemp: '1d8' }
  },
  estalagem() {
    const L = LOCAIS[G.local];
    UI.modal({ t: L.estalagem || 'Estalagem', html: () => `<p class="mini">Preço por cabeça. Quem paga e como dividir, vocês decidem.</p><div class="escolha-heroi">${Object.entries(SERV.POUSOS).map(([id, p]) => `<button class="op" data-a="pousar" data-v="${id}" ${BOLSO.grupoValor() < p.pc * H.grupo().length ? 'disabled' : ''}><b>${p.n}</b><span>${BOLSO.texto(p.pc)} por cabeça · ${p.d}</span></button>`).join('')}<button class="op sec" data-a="fechar_modal"><b>Ir embora</b><span>dormir outro dia, ou no mato</span></button></div>` });
  },
  pousar(tipo) {
    const p = SERV.POUSOS[tipo];
    if (!p) return;
    UI.modais.pop();
    COBRAR.cobrarUI({ pc: p.pc, cada: true, titulo: 'Quem paga o pouso?', motivo: p.n, feito: r => {
      if (r.falta) { UI.toast('A estalagem não fia.', 'mau'); UI.render(); return; }
      if (p.come) G._refeicaoPaga = G.grupo.slice();
      const msgs = descansoLongo(true);
      G._refeicaoPaga = null;
      if (p.pvTemp) for (const h of H.grupo()) h.pvTemp = Math.max(h.pvTemp || 0, U.rolar(p.pvTemp).total);
      msgs.forEach(m => UI.toast(m.t, m.k));
      PREP.depoisDescanso();
      Salvar.gravar(); UI.render();
    } });
  },
  /* rumores do dia; "mais" = uma rodada paga, mais um boato */
  rumores(mais) {
    const reg = LOCAIS[G.local].reg;
    const vizinhas = new Set([reg]);
    for (const v of vizinhos(G.local)) vizinhas.add(LOCAIS[v.id].reg);
    const chave = `rum:${G.local}:${Math.floor(G.dia)}`;
    let lista = C.rumores.filter(r => (r.reg === '*' || vizinhas.has(r.reg) || (Array.isArray(r.reg) && r.reg.some(x => vizinhas.has(x)))) && cond(r.se));
    const novos = lista.filter(r => !G.rumoresOuvidos[C.rumores.indexOf(r)]);
    if (novos.length) lista = novos;
    const escolhidos = mais ? U.embaralha(novos).slice(0, 1) : (G.usados[chave] ? [] : U.embaralha(lista).slice(0, 3));
    G.usados[chave] = 1;
    const msgs = [];
    for (const r of escolhidos) {
      G.rumoresOuvidos[C.rumores.indexOf(r)] = 1;
      if (r.descobre && !G.descobertos[r.descobre]) { G.descobertos[r.descobre] = 1; msgs.push({ t: `No mapa: ${LOCAIS[r.descobre].n}` }); registrar(`Um rumor revelou ${LOCAIS[r.descobre].n}.`, 'mapa'); }
      if (r.missao && estadoMissao(r.missao) === 'nova' && C.missoes[r.missao]) {
        G.missoes[r.missao] = { estado: 'ativa', etapa: 0, dia: G.dia };
        registrar(`Nova missão: ${C.missoes[r.missao].n}.`, 'missao');
        msgs.push({ missao: r.missao, t: `Nova missão: ${C.missoes[r.missao].n}` });
        if (typeof MISSOES !== 'undefined') { const loc = MISSOES.revelarInicio(r.missao); if (loc) msgs.push({ t: `No mapa: ${LOCAIS[loc].n}` }); }
      }
    }
    const linha = m => (m.missao && typeof MISSOES !== 'undefined') ? `<li class="missao">${MISSOES.botao(m.missao, m.t + ' (toque para ver)')}</li>` : `<li class="missao">${U.esc(m.t)}</li>`;
    const restam = C.rumores.some(r => (r.reg === '*' || vizinhas.has(r.reg) || (Array.isArray(r.reg) && r.reg.some(x => vizinhas.has(x)))) && cond(r.se) && !G.rumoresOuvidos[C.rumores.indexOf(r)]);
    const pagou = G.usados[chave + ':rodada'];
    const proeza = !mais && typeof IMPROVISO !== 'undefined' ? IMPROVISO.boato(G.local) : '';
    const corpo = escolhidos.length ? `<ul class="rumores">${escolhidos.map(r => `<li>${U.esc(textoCena(r.txt, {}))}</li>`).join('')}</ul>${msgs.length ? `<ul class="msgs">${msgs.map(linha).join('')}</ul>` : ''}` : '<p>Hoje ninguém tem nada de novo para contar.</p>';
    const bts = `<div class="botoes">${restam && !pagou ? '<button data-a="rumor_rodada">Pagar uma rodada e ouvir mais (2 pp)</button>' : ''}<button class="sec" data-a="fechar_modal">Voltar à mesa</button>${!restam || pagou ? '<button class="sec" data-a="fechar_modal">Voltar amanhã</button>' : ''}</div>`;
    UI.modal({ t: `Rumores em ${LOCAIS[G.local].estalagem || LOCAIS[G.local].n}`, html: corpo + (proeza ? `<p class="boato">${U.esc(proeza)}</p>` : '') + bts });
  },
  templo() {
    const n = H.grupo().length;
    const mortos = G.herois.filter(h => h.morto && G.dia - (G.mortos.find(m => m.id === h.id) || {}).dia <= 10);
    UI.modal({ t: `Templo · ${LOCAIS[G.local].n}`, html: () => `<div class="menu-lista">
      <button data-a="tpl_curar" ${BOLSO.grupoValor() < BOLSO.pc(10 * n) ? 'disabled' : ''}>Tratar os feridos · 10 po por cabeça<span>Todos recuperam os PV.</span></button>
      <button data-a="tpl_purificar" ${BOLSO.grupoValor() < BOLSO.pc(25) ? 'disabled' : ''}>Purificação · 25 po<span>Remove venenos, medo, fome e maldições menores do grupo, e a exaustão.</span></button>
      ${mortos.map(h => `<button data-a="tpl_reviver" data-v="${h.id}" ${BOLSO.grupoValor() < BOLSO.pc(500) || !temItem('diamante') ? 'disabled' : ''}>Chamar ${U.esc(h.nome)} de volta · 500 po e um diamante<span>Às vezes, aqui, os mortos voltam quando chamados. O que volta, volta mais escuro.</span></button>`).join('')}
    </div><p class="mini">Os sacerdotes cobram adiantado. Sempre.</p>` });
  }
};

/* ---------- Gestão do grupo ---------- */
const GRUPO = {
  abrir() {
    UI.modal({ t: 'O grupo', k: 'largo', html: () => {
      const aqui = H.todos().filter(h => h.local === G.local);
      const longe = H.todos().filter(h => h.local !== G.local);
      const locais = [...new Set(longe.map(h => h.local))];
      return `<p class="mini">Escolham quem segue no grupo ativo. Quem fica para trás espera neste lugar. Para jogar com quem ficou em outro lugar, assumam aquele grupo.</p>
      <h3>Em ${LOCAIS[G.local].n}</h3><div class="lista-sel">${aqui.map(h => `<label class="sel-heroi"><input type="checkbox" id="g_${h.id}" data-a2="grupo_toggle" data-v="${h.id}" ${G.grupo.includes(h.id) ? 'checked' : ''}> <b>${U.esc(h.nome)}</b> <span>${SRD.classes[h.classe].n} ${h.nivel}</span></label>`).join('')}</div>
      ${locais.map(l => `<h3>Em ${LOCAIS[l].n}</h3><p>${longe.filter(h => h.local === l).map(h => U.esc(h.nome)).join(', ')}</p><button class="sec" data-a="assumir" data-v="${l}">Jogar com este grupo</button>`).join('')}
      <p><button class="sec" data-a="novo_heroi_jogo">Criar novo herói</button></p>`;
    } });
  },
  toggle(id, on) {
    if (on) { if (!G.grupo.includes(id)) G.grupo.push(id); }
    else if (G.grupo.length > 1) G.grupo = G.grupo.filter(x => x !== id);
    else UI.toast('O grupo precisa de pelo menos um herói.', 'mau');
    UI.render();
  },
  assumir(local) {
    G.local = local;
    G.grupo = H.todos().filter(h => h.local === local).map(h => h.id);
    G.viagem = null; G.masmorra = null;
    registrar(`A crônica segue com ${U.lista(H.grupo().map(h => h.nome))}, em ${LOCAIS[local].n}.`);
    UI.modais = []; UI.aba = 'local'; UI.render();
  }
};

/* ---------- Preparação de magias depois do descanso ---------- */
const PREP = {
  depoisDescanso() {
    const prep = H.grupo().filter(h => SRD.classes[h.classe].tipoConj === 'preparadas' && H.nPreparadas(h) > 0);
    if (prep.length) UI.toast(`${U.lista(prep.map(h => h.nome))} pode${prep.length > 1 ? 'm' : ''} trocar as magias preparadas na ficha.`);
    for (const h of H.grupo()) if (H.podeSubir(h)) UI.toast(`${h.nome} pode subir de nível! Abra a ficha.`, 'bom');
  }
};

/* ---------- Eventos de interface ---------- */
const ACOES = {
  nova() { UI.novosHerois = []; UI.cfgNome = ''; UI.tela = 'grupo_inicial'; UI.render(); },
  voltar_titulo() { UI.tela = 'titulo'; UI.render(); setTimeout(UI.arteTitulo, 0); },
  criar_heroi() { UI.criandoPara = 'grupo'; CRI.novo('grupo'); UI.tela = 'criacao'; UI.render(); },
  heroi_rapido() { UI.novosHerois.push(CRI.aleatorio()); UI.render(); },
  ver_novo(v) { FICHA.abrir(UI.novosHerois[+v], { previa: true }); },
  tirar_novo(v) { UI.novosHerois.splice(+v, 1); UI.render(); },
  comecar() {
    const nome = (document.getElementById('cfg_nome') || {}).value || 'A Crônica de Vaelmor';
    const dif = (document.querySelector('input[name="dif"]:checked') || {}).value || 'padrao';
    novoJogo(UI.novosHerois, { nome, dificuldade: dif });
    UI.novosHerois = [];
    UI.tela = 'jogo'; UI.aba = 'local';
    if (!FLUXO.chegada()) UI.render();
    Salvar.gravar();
  },
  /* com o IndexedDB (js/guarda.js), carregar devolve uma Promise */
  carregar(v) { const vai = ok => { if (ok) { UI.tela = G.final ? 'final' : 'jogo'; UI.aba = 'local'; if (G.combate) CB.st = G.combate; UI.render(); } else UI.toast('Não consegui abrir este save.', 'mau'); }; const r = Salvar.carregar(v); if (r && typeof r.then === 'function') r.then(vai); else vai(r); },
  apagar_save(v) { UI.modal({ t: 'Apagar crônica?', html: `<p>Esta crônica vai sumir deste navegador. Não dá para desfazer.</p><div class="botoes"><button class="perigo" data-a="apagar_ok" data-v="${U.esc(v)}">Apagar</button><button class="sec" data-a="fechar_modal">Cancelar</button></div>` }); },
  apagar_ok(v) { Salvar.apagar(v); UI.modais = []; UI.render(); setTimeout(UI.arteTitulo, 0); },
  importar() { UI.modal({ t: 'Importar save', html: `<p>Cole o código exportado ou escolha um arquivo <code>.vaelmor</code>.</p><textarea id="imp_txt" rows="6" placeholder="VAELMOR1:..."></textarea><p><input type="file" id="imp_arq" accept=".vaelmor,.txt,.json"></p><div class="botoes"><button data-a="importar_ok">Importar</button></div>` }); },
  importar_ok() {
    const txt = (document.getElementById('imp_txt') || {}).value;
    if (txt && Salvar.importar(txt)) { Salvar.gravar(); UI.modais = []; UI.tela = 'jogo'; UI.render(); UI.toast('Save importado.', 'bom'); }
    else UI.toast('Código inválido.', 'mau');
  },
  ajuda() { UI.ajuda(); },
  menu() { UI.menu(); },
  salvar() { UI.toast(Salvar.gravar() ? 'Crônica salva neste navegador.' : 'O navegador não deixou salvar. Use Exportar.', Salvar.gravar() ? 'bom' : 'mau'); },
  exportar() {
    const cod = Salvar.exportar();
    UI.modal({ t: 'Exportar save', html: `<p>Guarde este código. Ele contém a crônica inteira.</p><textarea id="exp_txt" rows="7" readonly>${cod}</textarea><div class="botoes"><button data-a="copiar_save">Copiar código</button><button class="sec" data-a="baixar_save">Baixar arquivo</button></div><p class="mini">Se o botão de baixar não funcionar aqui, use Copiar e cole num arquivo de texto.</p>` });
  },
  copiar_save() {
    const el = document.getElementById('exp_txt');
    const ok = () => UI.toast('Copiado.', 'bom');
    try { navigator.clipboard.writeText(el.value).then(ok, () => { el.select(); UI.toast('Selecionei o texto: copie com Ctrl+C.'); }); } catch (e) { el.select(); UI.toast('Selecionei o texto: copie com Ctrl+C.'); }
  },
  baixar_save() {
    try {
      const blob = new Blob([Salvar.exportar()], { type: 'text/plain' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${G.nome.replace(/[^\w\- ]+/g, '').trim() || 'cronica'}.vaelmor`; document.body.appendChild(a); a.click(); a.remove();
    } catch (e) { UI.toast('Este ambiente não permite baixar. Use Copiar.', 'mau'); }
  },
  sair_titulo() { Salvar.gravar(); G = null; UI.modais = []; UI.tela = 'titulo'; UI.render(); setTimeout(UI.arteTitulo, 0); },
  novo_heroi_jogo() { UI.modais = []; UI.criandoPara = 'jogo'; CRI.novo('jogo'); UI.tela = 'criacao'; UI.render(); },
  fechar_modal() { UI.fecharModal(); },
  fechar_modal_fundo(v, el, ev) { if (ev.target === el) UI.fecharModal(); },
  aba(v) { UI.aba = v; if (v !== 'mapa') { UI.selMapa = null; UI.selPonto = null; } UI.render(); },
  mapa_limpar() { UI.selMapa = null; UI.selPonto = null; UI.render(); },
  /* o macroambiente do reino a partir do mapa. Só o que se sabe no mundo: nada de queda, profecia nem deus apagado. */
  mapa_reino(id) {
    if (typeof REINOS === 'undefined') return;
    const R = REINOS[id] || null, regs = R ? R.regioes || [] : Object.keys(REGIOES).filter(r => !Object.values(REINOS).some(x => (x.regioes || []).includes(r)));
    let autoral = null;
    try { if (typeof AMB !== 'undefined' && AMB.resolver) autoral = AMB.resolver('reino:' + (R ? id : 'sem_reino')); } catch (e) { autoral = null; }
    const desc = (autoral && autoral.txt && autoral.txt.desc) || (R ? R.resumo : regs.map(r => String(REGIOES[r].desc || '').split(/(?<=[.!?])\s/)[0]).join(' '));
    const frase = s => `<q>${U.esc(String(s).replace(/^"|"$/g, ''))}</q>`;
    const cap = R && R.capital && LOCAIS[R.capital] ? R.capital : null;
    const cidades = Object.keys(LOCAIS).filter(k => { const L = LOCAIS[k]; return L && !L.ermo && regs.includes(L.reg) && G.descobertos[k] && ['cidade', 'vila', 'palacio', 'fortaleza', 'templo', 'porto'].includes(L.tipo); }).sort((a, b) => (LOCAIS[b].capital ? 1 : 0) - (LOCAIS[a].capital ? 1 : 0) || LOCAIS[a].n.localeCompare(LOCAIS[b].n));
    const sec = (t, h) => (h ? `<h4>${t}</h4>${h}` : '');
    UI.modal({
      t: R ? R.n : 'Terras sem Reino', k: 'largo',
      html: () => `<div class="reino-ficha">
        ${typeof AMBIENTE !== 'undefined' && (cap || cidades[0]) ? AMBIENTE.html(AMBIENTE.doLocal(cap || cidades[0]), 'faixa') : ''}
        <div class="rf-cab"><b>${U.esc(R ? R.n : 'Terras sem Reino')}</b><span class="mini">${U.esc(R ? R.titulo || '' : 'onde nenhum Pilar governa')} · ${regs.map(r => U.esc(REGIOES[r] ? REGIOES[r].n : r)).join(', ')}</span></div>
        <p>${U.esc(desc || '')}</p>
        ${R && R.soberano ? sec('Quem governa', `<p><b>${U.esc(R.soberano.n)}</b>, ${U.esc(R.soberano.titulo || '')}.${cap ? ` Corte em <b>${U.esc(LOCAIS[cap].n)}</b>.` : ''}</p>`) : ''}
        ${R && R.emblema ? `<p class="mini">Emblema: ${U.esc(R.emblema)}.</p>` : ''}
        ${R && Array.isArray(R.deuses) ? sec('Os deuses', `<div class="rf-deuses">${R.deuses.slice(0, 8).map(d => `<p><b>${U.esc(d.n)}</b>${d.epiteto ? `, ${U.esc(d.epiteto)}` : ''}${d.dominio ? `<br><span class="mini">${U.esc(d.dominio)}</span>` : ''}</p>`).join('')}</div>`) : ''}
        ${R ? sec('Como se vive', [Array.isArray(R.ritos) && R.ritos[0] ? `<p>${U.esc(R.ritos[0])}</p>` : '', R.comida ? `<p><b>À mesa:</b> ${U.esc(R.comida)}</p>` : '', R.arquitetura ? `<p><b>As casas e os templos:</b> ${U.esc(String(R.arquitetura).split(/(?<=[.!?])\s/).slice(0, 2).join(' '))}</p>` : ''].join('')) : ''}
        ${R ? sec('Como se fala', [...(R.saudacoes || []).slice(0, 2), ...(R.juramentos || []).slice(0, 1), ...(R.ditados || []).slice(0, 2)].map(frase).join(' · ')) : ''}
        ${sec('Cidades que vocês conhecem', cidades.length ? `<div class="rf-cidades">${cidades.slice(0, 24).map(k => `<button class="sec" data-a="mapa_ver_lugar" data-v="${U.esc(k)}">${U.esc(LOCAIS[k].n)}${LOCAIS[k].capital ? ' ★' : ''}</button>`).join('')}</div>` : '<p class="mini">Nenhuma ainda. O reino se mostra a quem anda por ele.</p>')}
      </div><div class="botoes">${cap && G.descobertos[cap] ? `<button data-a="mapa_ver_lugar" data-v="${U.esc(cap)}">Ver a capital no mapa</button>` : ''}<button class="sec" data-a="fechar_modal">Voltar ao mapa</button></div>`
    });
  },
  /* fecha a ficha do reino e mostra o lugar no mapa, aproximado */
  mapa_ver_lugar(id) {
    const L = LOCAIS[id]; if (!L) return;
    UI.modais = []; UI.aba = 'mapa'; UI.selMapa = id; UI.selPonto = null;
    if (typeof MAPA !== 'undefined' && MAPA.vista) { MAPA.vista.cx = L.x; MAPA.vista.cy = L.y; MAPA.vista.z = Math.max(MAPA.vista.z || 1, 3); }
    UI.render();
  },
  aba_diario(v) { UI.abaDiario = v; UI.render(); },
  zoom(v) { UI.zoom = +v; UI.render(); },
  viajar(v) { VIAGEM.partir(v); },
  continuar_viagem() { VIAGEM.continuar(); },
  viajar_campo(v) { if (LOCAIS[v]) VIAGEM.partirCampo({ local: v }); else { const [x, y] = String(v).split(',').map(Number); VIAGEM.partirCampo({ x, y }); } },
  viagem_entrar(v) { UI.modais.pop(); if (v === 'curto') descansoCurto().forEach(m => UI.toast(m.t, m.k)); VIAGEM.aoChegar(); },
  via_sel(v) { UI.viaSel = +v; UI.render(); },
  parar_viagem() { if (G.viagem) INTERNOS.viagem_parar(); G.viagem = null; UI.render(); },
  acao_local(v) {
    const x = UI.acoesLocal().find(a => a.chave === v);
    if (!x || x.bloq) return;
    if (x.a.uma) G.usados[x.chave] = 1;
    CENA.abrir(x.a.cena, { dono: x.dono });
  },
  opcao(v) { CENA.escolher(+v); },
  cena_ir() { CENA.entrar(CENA.no().ir); },
  cena_fim() { CENA.fim(); },
  heroi_escolhido(v) { const cb = UI._cbHeroi; UI._cbHeroi = null; UI.modais.pop(); cb(v); },
  estalagem() { SERV.estalagem(); },
  rumores() { SERV.rumores(); },
  rumor_rodada() { const chave = `rum:${G.local}:${Math.floor(G.dia)}:rodada`; UI.modais.pop(); COBRAR.cobrarUI({ pc: 20, titulo: 'Quem paga a rodada?', motivo: 'Uma rodada para a mesa', feito: r => { if (r.falta) return; G.usados[chave] = 1; SERV.rumores(true); } }); },
  templo() { SERV.templo(); },
  pousar(v) { SERV.pousar(v); },
  tpl_curar() { UI.modais = []; COBRAR.cobrarUI({ pc: 1000, cada: true, titulo: 'Quem paga as irmãs?', motivo: 'Tratar os feridos', feito: r => { if (r.falta) return; H.grupo().forEach(h => { h.pv = H.pvMax(h); h.morte = { s: 0, f: 0 }; }); UI.toast('As irmãs costuram o que dá para costurar.', 'bom'); UI.render(); } }); },
  tpl_purificar() { UI.modais = []; COBRAR.cobrarUI({ pc: 2500, titulo: 'Quem paga a purificação?', motivo: 'Purificação', feito: r => { if (r.falta) return; H.grupo().forEach(h => { h.conds = (h.conds || []).filter(c => !['envenenado', 'amedrontado', 'faminto', 'envelhecido', 'esquecido', 'exausto'].includes(c.id)); h.exaustao = 0; }); UI.toast('Incenso, água fria e orações. O peso sai do corpo.', 'bom'); UI.render(); } }); },
  tpl_reviver(v) {
    const h = H.porId(v); if (!h || BOLSO.grupoValor() < BOLSO.pc(500) || !temItem('diamante')) return;
    UI.modais = [];
    COBRAR.cobrarUI({ pc: 50000, titulo: 'Quem paga o preço?', motivo: `Chamar ${h.nome} de volta`, feito: r => { if (r.falta || !tirarItem('diamante')) return; ACOES.tpl_reviver_fim(h); } });
  },
  tpl_reviver_fim(h) {
    h.morto = false; h.caiuMorto = false; h.pv = 1; h.local = G.local; G.grupo.push(h.id); h.trevas = U.clamp((h.trevas || 0) + 1, 0, 10);
    G.mortos = G.mortos.filter(m => m.id !== h.id);
    registrar(`${h.nome} foi chamado de volta da morte.`, 'dom');
    UI.modais = []; UI.toast(`${h.nome} respira de novo.`, 'bom'); UI.render();
  },
  loja(v) { LOJA.abrir(v); },
  quadro() { QUADRO.abrir(); },
  aceitar_ct(v) { QUADRO.aceitar(v); },
  cumprir(v) { QUADRO.cumprir(v); },
  masmorra() { MAS.entrar(); },
  mas_porta(v) { MAS.porta(+v); },
  mas_seguir() { MAS.seguir(); },
  mas_chefe() { MAS.chefe(); },
  mas_sair() { MAS.sair(); },
  explorar() { ESTRADA.explorar(); },
  acampar() { ESTRADA.acampar(); },
  descanso_curto() { const msgs = descansoCurto(); msgs.forEach(m => UI.toast(m.t, m.k)); Salvar.gravar(); UI.render(); },
  gerir_grupo() { GRUPO.abrir(); },
  assumir(v) { GRUPO.assumir(v); },
  ficha(v) { FICHA.abrir(H.porId(v)); },
  mochila(v) { MOCHILA.abrir(v); }
};

function iniciarInterface() {
  document.addEventListener('click', ev => {
    const el = ev.target.closest('[data-a]');
    if (!el || el.disabled) return;
    const a = el.dataset.a;
    if (!a) return;
    /* mesa online (js/rede_mesa.js): decide se a ação roda aqui, vai ao anfitrião ou vira voto */
    if (typeof REDE_MESA !== 'undefined' && REDE_MESA.interceptar(a, el.dataset.v, el, ev)) return;
    if (a.startsWith('cri_')) return CRI.acao(a, el.dataset.v, el);
    const fn = ACOES[a] || (typeof ACOES2 !== 'undefined' && ACOES2[a]);
    /* o clique sem querer: foto antes, "↶ desfazer" depois (js/desfazer.js) */
    if (fn) { ev.preventDefault(); if (typeof DESFAZER !== 'undefined') DESFAZER.rodar(a, () => fn(el.dataset.v, el, ev)); else fn(el.dataset.v, el, ev); }
  });
  document.addEventListener('input', ev => {
    const el = ev.target;
    if (UI.tela === 'criacao' && (el.dataset.campo || el.dataset.trc)) {
      CRI.campo(el);
      const prob = CRI.problema(CRI.st.passo);
      const av = document.querySelector('.cri-rodape .aviso');
      const bt = document.querySelector('[data-a="cri_avancar"]');
      if (av) av.textContent = prob || '';
      if (bt) bt.disabled = !!prob;
    }
  });
  document.addEventListener('change', ev => {
    const el = ev.target;
    if (UI.tela === 'criacao') { const r = CRI.campo(el); if (r === 'render') UI.render(); else if (el.tagName === 'SELECT' && r) UI.render(); return; }
    if (typeof REDE_MESA !== 'undefined' && REDE_MESA.interceptarTroca(el, ev)) return;
    if (el.dataset.a2 === 'grupo_toggle') GRUPO.toggle(el.dataset.v, el.checked);
    if (el.id === 'imp_arq' && el.files[0]) { const fr = new FileReader(); fr.onload = () => { document.getElementById('imp_txt').value = fr.result; }; fr.readAsText(el.files[0]); }
    if (typeof ACOES2 !== 'undefined' && el.dataset.a2 && ACOES2[el.dataset.a2]) ACOES2[el.dataset.a2](el.dataset.v, el);
  });
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && UI.modais.length && !UI.modais[UI.modais.length - 1].travado) UI.fecharModal();
  });
  window.addEventListener('resize', () => { if (UI.tela === 'jogo' && UI.vista() === 'mapa') MAPA.desenhar(); });
}
