/* Crônicas de Vaelmor — recorte manual do fundo das imagens (heróis e o que mais pedir).
   O jogador escolhe a foto e tira o fundo à mão, num editor próprio:
     varinha  (clique no fundo: sai a cor parecida que encosta no clique; Alt+clique devolve),
     laço     (contorno à mão livre: tira o de dentro ou guarda só o de dentro),
     borracha e pincel de volta (retoque), mão (olhar a imagem ampliada).
   Depois enquadra na moldura (arrastar e tamanho), com prévias da ficha e da luta.
   Tudo no navegador, num <canvas>; a imagem não sai da máquina (na mesa online, segue o caminho
   de sempre, já recortada). Saída: webp (ou png) com transparência; jpeg, se o fundo ficou.
   Uso: RECORTE.abrir({ arquivo | src, larg, alt, titulo, fundoCor, maxBytes, tipo: 'heroi' | 'item' }, url => ...) */
'use strict';

const RECORTE = (() => {
  const TRAB = 960;              /* lado maior da área de trabalho, em pixels */
  const HIST = 30;               /* passos de desfazer */
  const SAIDA = { larg: 320, alt: 400 };
  const originais = new Map();   /* url guardada -> a foto inteira e a máscara (só nesta aba, para retocar depois) */
  let S = null;                  /* a sessão aberta */

  const limitar = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = t => (typeof U !== 'undefined' && U.esc ? U.esc(t) : String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const avisar = (t, k) => { if (typeof UI !== 'undefined' && UI.toast) UI.toast(t, k); };

  /* ================= algoritmos (puros; tools/teste_recorte.js) ================= */
  /* distância de cor com peso do olho (verde pesa mais), na escala 0–255 */
  function distCor(px, k, r, g, b) { const dr = px[k] - r, dg = px[k + 1] - g, db = px[k + 2] - b; return Math.sqrt((2 * dr * dr + 4 * dg * dg + 3 * db * db) / 9); }
  const limiar = tol => limitar(+tol || 0, 0, 100) * 2.2;
  /* varinha: 1 nos pixels de cor parecida com a do clique (contíguos, ou em toda a imagem) */
  function varinha(px, W, H, x, y, tol, contiguo) {
    x = Math.floor(x); y = Math.floor(y);
    const sel = new Uint8Array(W * H);
    if (x < 0 || y < 0 || x >= W || y >= H) return sel;
    const s = (y * W + x) * 4, r = px[s], g = px[s + 1], b = px[s + 2], lim = limiar(tol);
    if (!contiguo) { for (let i = 0, n = W * H; i < n; i++) if (distCor(px, i * 4, r, g, b) <= lim) sel[i] = 1; return sel; }
    const pilha = new Int32Array(W * H); let topo = 0;
    const tenta = q => { if (!sel[q] && distCor(px, q * 4, r, g, b) <= lim) { sel[q] = 1; pilha[topo++] = q; } };
    sel[y * W + x] = 1; pilha[topo++] = y * W + x;
    while (topo) {
      const p = pilha[--topo], cx = p % W;
      if (cx > 0) tenta(p - 1);
      if (cx < W - 1) tenta(p + 1);
      if (p >= W) tenta(p - W);
      if (p < W * (H - 1)) tenta(p + W);
    }
    return sel;
  }
  /* laço: polígono fechado (regra par-ímpar), 1 nos pixels cujo centro cai dentro */
  function poligono(pts, W, H) {
    const sel = new Uint8Array(W * H), n = pts.length;
    if (n < 3) return sel;
    let y0 = Infinity, y1 = -Infinity;
    for (const p of pts) { if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }
    y0 = Math.max(0, Math.floor(y0)); y1 = Math.min(H - 1, Math.ceil(y1));
    const xs = [];
    for (let y = y0; y <= y1; y++) {
      const cy = y + 0.5; xs.length = 0;
      for (let i = 0, j = n - 1; i < n; j = i++) {
        const a = pts[i], b = pts[j];
        if ((a[1] > cy) !== (b[1] > cy)) xs.push(a[0] + (cy - a[1]) * (b[0] - a[0]) / (b[1] - a[1]));
      }
      xs.sort((p, q) => p - q);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const xa = Math.max(0, Math.ceil(xs[k] - 0.5)), xb = Math.min(W - 1, Math.ceil(xs[k + 1] - 0.5) - 1);
        for (let x = xa; x <= xb; x++) sel[y * W + x] = 1;
      }
    }
    return sel;
  }
  /* pincel redondo: grava val na máscara; devolve a caixa mexida [x0, y0, x1, y1] */
  function pincel(mask, W, H, cx, cy, r, val) {
    const x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(W - 1, Math.ceil(cx + r));
    const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(H - 1, Math.ceil(cy + r));
    const r2 = r * r;
    for (let y = y0; y <= y1; y++) { const dy = y + 0.5 - cy; for (let x = x0; x <= x1; x++) { const dx = x + 0.5 - cx; if (dx * dx + dy * dy <= r2) mask[y * W + x] = val; } }
    return [x0, y0, x1, y1];
  }
  /* aparar: encolhe o que fica em r pixels (tira a franja da cor do fundo) */
  function aparar(a, W, H, r) {
    r = Math.round(r || 0); if (r <= 0) return a;
    const t = new Uint8Array(W * H), o = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) { const b = y * W; for (let x = 0; x < W; x++) { let m = 255; for (let k = -r; k <= r; k++) { const v = a[b + limitar(x + k, 0, W - 1)]; if (v < m) m = v; } t[b + x] = m; } }
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) { let m = 255; for (let k = -r; k <= r; k++) { const v = t[limitar(y + k, 0, H - 1) * W + x]; if (v < m) m = v; } o[y * W + x] = m; }
    return o;
  }
  /* borda suave: média móvel em caixa, nos dois sentidos */
  function borrar(a, W, H, r) {
    r = Math.round(r || 0); if (r <= 0) return a;
    const t = new Float32Array(W * H), o = new Uint8Array(W * H), d = 2 * r + 1;
    for (let y = 0; y < H; y++) {
      const b = y * W; let s = 0;
      for (let k = -r; k <= r; k++) s += a[b + limitar(k, 0, W - 1)];
      for (let x = 0; x < W; x++) { t[b + x] = s / d; s += a[b + Math.min(W - 1, x + r + 1)] - a[b + Math.max(0, x - r)]; }
    }
    for (let x = 0; x < W; x++) {
      let s = 0;
      for (let k = -r; k <= r; k++) s += t[limitar(k, 0, H - 1) * W + x];
      for (let y = 0; y < H; y++) { o[y * W + x] = Math.round(s / d); s += t[Math.min(H - 1, y + r + 1) * W + x] - t[Math.max(0, y - r) * W + x]; }
    }
    return o;
  }
  /* a caixa do que ficou visível (alfa acima de lim), ou null */
  function caixa(a, W, H, lim) {
    lim = lim == null ? 24 : lim;
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (a[y * W + x] > lim) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return x1 < 0 ? null : { x0, y0, x1, y1 };
  }
  function temTransp(a) { for (let i = 0; i < a.length; i++) if (a[i] < 250) return true; return false; }
  /* enquadramento automático: recortado fica de pé, centrado e com os pés na base; com fundo, cobre a moldura */
  function enquadrar(W, H, L, A, cx, transp) {
    if (transp && cx) {
      const bw = cx.x1 - cx.x0 + 1, bh = cx.y1 - cx.y0 + 1, s = Math.min(L * 0.94 / bw, A * 0.95 / bh);
      return { s, base: s, ox: L / 2 - (cx.x0 + bw / 2) * s, oy: A * 0.985 - (cx.y1 + 1) * s };
    }
    const s = Math.max(L / W, A / H);
    return { s, base: s, ox: (L - W * s) / 2, oy: (A - H * s) / 2.6 };
  }
  const bytesDe = u => Math.floor((u.length - u.indexOf(',') - 1) * 3 / 4);

  /* ================= o editor ================= */
  const pode = () => { try { return typeof document !== 'undefined' && !!document.body && !!document.createElement('canvas').getContext('2d'); } catch (e) { return false; } };
  const DICAS = {
    varinha: 'Clique no fundo: sai a cor parecida que encosta no clique. Sobrou fundo? Aumente a tolerância. Comeu o herói? Diminua, ou Alt+clique para devolver.',
    laco: 'Segure e contorne à mão livre; ao soltar, o laço fecha sozinho.',
    borracha: 'Pinte o que ainda deve sair. As teclas [ e ] mudam o tamanho do pincel.',
    volta: 'Pinte onde saiu demais: a imagem volta.',
    mao: 'Arraste para olhar a imagem ampliada. Segurar Espaço também vira mão.'
  };

  function carregar(op, ok, falha) {
    const usar = (src, soltar) => {
      const img = new Image();
      img.onload = () => { if (soltar) soltar(); ok(img); };
      img.onerror = () => { if (soltar) soltar(); falha('Não consegui abrir essa imagem (HEIC e RAW o navegador não lê; tente JPG ou PNG).'); };
      img.src = src;
    };
    const f = op.arquivo;
    if (f) {
      if (!/^image\//.test(f.type || '')) return falha('Escolha um arquivo de imagem.');
      if (f.size > 40e6) return falha('Imagem grande demais (até 40 MB).');
      /* data: e não blob: a política de segurança da página (CSP img-src) só aceita data: e o próprio site */
      const fr = new FileReader(); fr.onload = () => usar(fr.result); fr.onerror = () => falha('Não consegui ler o arquivo.'); fr.readAsDataURL(f); return;
    }
    if (op.src) return usar(op.src);
    falha('Sem imagem para recortar.');
  }

  function abrir(op, cb) {
    op = Object.assign({ tipo: 'heroi', titulo: 'Recortar o fundo', fundoCor: '#121010', maxBytes: 450000 }, op || {});
    if (!pode()) { avisar('Este navegador não tem como recortar a imagem.', 'mau'); return false; }
    if (S) fechar(false);
    const ret = op.retomar || (op.src && originais.get(op.src));
    if (ret) { iniciar(op, cb, ret.px, ret.W, ret.H, ret.mask, ret); return true; }
    carregar(op, img => {
      const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
      if (!iw || !ih) return avisar('Imagem vazia.', 'mau');
      const k = Math.min(1, TRAB / Math.max(iw, ih)), W = Math.max(1, Math.round(iw * k)), H = Math.max(1, Math.round(ih * k));
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(img, 0, 0, W, H);
      let px;
      try { px = c.getImageData(0, 0, W, H).data; } catch (e) { return avisar('Essa imagem não pode ser recortada aqui.', 'mau'); }
      const mask = new Uint8Array(W * H).fill(255);
      for (let i = 0; i < W * H; i++) { const a = px[i * 4 + 3]; if (a < 255) { mask[i] = a; px[i * 4 + 3] = 255; } }
      iniciar(op, cb, px, W, H, mask, null);
    }, msg => avisar(msg, 'mau'));
    return true;
  }

  function iniciar(op, cb, px, W, H, mask, ret) {
    css();
    const saida = { larg: Math.round(op.larg || SAIDA.larg), alt: Math.round(op.alt || SAIDA.alt) };
    S = {
      op, cb, px, W, H, mask: mask.slice(), saida, hist: [], refazer: [], versao: 0,
      ferr: 'varinha', tol: 20, contiguo: true, lacoModo: 'dentro', pin: Math.max(4, Math.round(Math.max(W, H) / 40)),
      suave: ret && ret.suave != null ? ret.suave : 1, aparar: ret && ret.aparar != null ? ret.aparar : 1,
      vista: 'xadrez', fantasma: false, z: 1, etapa: 1, enq: ret && ret.enq ? Object.assign({}, ret.enq) : null, enqVersao: ret && ret.enq ? 0 : -1,
      mexeu: false, escAvisado: false, espaco: false, arrasto: null, foco: document.activeElement
    };
    montar();
    requestAnimationFrame(() => { if (S) { caber(); pintarTudo(); } });
  }

  function montar() {
    const op = S.op, item = op.tipo === 'item';
    const el = document.createElement('div');
    el.className = 'rc-fundo'; el.tabIndex = -1;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', op.titulo);
    const ferr = (f, n, t) => `<button type="button" class="sec${f === 'varinha' ? ' on' : ''}" data-rc-f="${f}" aria-pressed="${f === 'varinha'}" title="${esc(t)}">${n}</button>`;
    const vista = (v, n) => `<button type="button" class="sec${v === 'xadrez' ? ' on' : ''}" data-rc-v="${v}" aria-pressed="${v === 'xadrez'}">${n}</button>`;
    el.innerHTML = `<div class="rc-janela">
  <div class="rc-topo"><b class="rc-tit">${esc(op.titulo)}</b>
    <ol class="rc-etapas"><li class="on" data-rc-etapa="1">1 · tirar o fundo</li><li data-rc-etapa="2">2 · enquadrar</li></ol>
    <button type="button" class="rc-x" data-rc="cancelar" title="Fechar sem guardar (Esc)" aria-label="Fechar sem guardar">✕</button></div>
  <div class="rc-corpo">
    <div class="rc-area">
      <div class="rc-palco rc-v-xadrez"><canvas class="rc-tela"></canvas><canvas class="rc-laco"></canvas><div class="rc-cursor"></div></div>
      <div class="rc-moldura rc-v-xadrez" hidden><canvas class="rc-quadro"></canvas></div>
    </div>
    <div class="rc-lado">
      <section class="rc-p1">
        <div class="rc-grupo"><span class="rc-rot">Ferramenta</span><div class="rc-ferr">
          ${ferr('varinha', 'Varinha', 'Varinha (V): clique no fundo. Alt+clique devolve.')}${ferr('laco', 'Laço', 'Laço (L): contorne à mão livre.')}
          ${ferr('borracha', 'Borracha', 'Borracha (E): pinta o que sai.')}${ferr('volta', 'De volta', 'Pincel de volta (P): pinta o que volta.')}
          ${ferr('mao', 'Mão', 'Mão (M, ou segure Espaço): arrasta a imagem ampliada.')}</div></div>
        <div class="rc-grupo" data-rc-so="varinha">
          <label><span>Tolerância <output data-rc-o="tol">${S.tol}</output></span><input type="range" min="1" max="100" value="${S.tol}" data-rc-r="tol"></label>
          <label class="rc-chk"><input type="checkbox" data-rc-c="contiguo" checked> só o que encosta no clique</label></div>
        <div class="rc-grupo" data-rc-so="laco" hidden><span class="rc-rot">O laço</span><div class="rc-par">
          <button type="button" class="sec on" data-rc-l="dentro" aria-pressed="true">tira o de dentro</button><button type="button" class="sec" data-rc-l="fora" aria-pressed="false">guarda só o de dentro</button></div></div>
        <div class="rc-grupo" data-rc-so="borracha volta" hidden>
          <label><span>Pincel <output data-rc-o="pin">${S.pin}</output></span><input type="range" min="1" max="200" value="${S.pin}" data-rc-r="pin"></label></div>
        <div class="rc-grupo"><span class="rc-rot">Ver por trás</span><div class="rc-par rc-vistas">${vista('xadrez', 'xadrez')}${vista('escuro', 'escuro')}${vista('claro', 'claro')}${vista('sangue', 'rubro')}</div>
          <label class="rc-chk"><input type="checkbox" data-rc-c="fantasma"> mostrar em rubro o que saiu</label></div>
        <div class="rc-grupo"><span class="rc-rot">Zoom</span><div class="rc-par rc-zoom">
          <button type="button" class="sec" data-rc="menos" title="Afastar (−)">−</button><output data-rc-o="zoom">100%</output><button type="button" class="sec" data-rc="mais" title="Aproximar (+)">+</button><button type="button" class="sec" data-rc="caber" title="Caber na janela (0)">caber</button></div></div>
        <div class="rc-grupo"><div class="rc-par rc-hist">
          <button type="button" class="sec" data-rc="desfazer" title="Desfazer (Ctrl+Z)">↶ desfazer</button><button type="button" class="sec" data-rc="refazer" title="Refazer (Ctrl+Y)">↷ refazer</button>
          <button type="button" class="sec" data-rc="inverter" title="Troca o que fica pelo que sai">inverter</button><button type="button" class="sec" data-rc="recomecar" title="A imagem volta inteira">recomeçar</button></div></div>
      </section>
      <section class="rc-p2" hidden>
        <div class="rc-grupo"><label><span>Tamanho <output data-rc-o="escala">100%</output></span><input type="range" min="20" max="400" value="100" data-rc-r="escala"></label>
          <div class="rc-par"><button type="button" class="sec" data-rc="ajustar">ajustar sozinho</button><button type="button" class="sec" data-rc="centrar">centralizar</button></div></div>
        <div class="rc-grupo" data-rc-so2="transp"><label><span>Borda suave <output data-rc-o="suave">${S.suave}</output></span><input type="range" min="0" max="8" value="${S.suave}" data-rc-r="suave"></label>
          <label><span>Aparar a borda <output data-rc-o="aparar">${S.aparar}</output></span><input type="range" min="0" max="4" value="${S.aparar}" data-rc-r="aparar"></label></div>
        <div class="rc-grupo"><span class="rc-rot">Ver por trás</span><div class="rc-par rc-vistas">${vista('xadrez', 'xadrez')}${vista('escuro', 'escuro')}${vista('claro', 'claro')}${vista('sangue', 'rubro')}</div></div>
        <div class="rc-previas"><figure><div class="rc-pv-ficha"><canvas></canvas></div><figcaption>${item ? 'na mochila' : 'na ficha'}</figcaption></figure>
          ${item ? '' : '<figure><div class="rc-pv-luta"><canvas></canvas></div><figcaption>na luta</figcaption></figure>'}</div>
      </section>
      <p class="rc-dica mini"></p>
    </div>
  </div>
  <div class="rc-pe">
    <button type="button" class="sec" data-rc="cancelar">Cancelar</button><span class="rc-esp"></span>
    <button type="button" class="sec" data-rc="voltar" hidden>← voltar ao recorte</button>
    <button type="button" data-rc="seguir">Enquadrar →</button>
    <button type="button" data-rc="guardar" hidden>Guardar a imagem</button>
  </div>
</div>`;
    document.body.appendChild(el);
    document.body.classList.add('rc-aberto');
    const q = s => el.querySelector(s);
    Object.assign(S, {
      el, area: q('.rc-area'), palco: q('.rc-palco'), cv: q('.rc-tela'), lacoCv: q('.rc-laco'), cursor: q('.rc-cursor'),
      moldura: q('.rc-moldura'), qcv: q('.rc-quadro'), dica: q('.rc-dica'),
      pvFicha: q('.rc-pv-ficha canvas'), pvLuta: q('.rc-pv-luta canvas')
    });
    S.cv.width = S.lacoCv.width = S.W; S.cv.height = S.lacoCv.height = S.H;
    S.ctx = S.cv.getContext('2d'); S.lctx = S.lacoCv.getContext('2d');
    S.vis = S.ctx.createImageData(S.W, S.H);
    S.qcv.width = S.saida.larg; S.qcv.height = S.saida.alt; S.qctx = S.qcv.getContext('2d');
    const L = S.saida.larg, A = S.saida.alt, pf = q('.rc-pv-ficha');
    const fw = item ? 72 : 96, fh = Math.round(fw * A / L);
    pf.style.width = fw + 'px'; pf.style.height = fh + 'px';
    S.pvFicha.width = fw * 2; S.pvFicha.height = fh * 2;
    if (S.pvLuta) { S.pvLuta.width = L; S.pvLuta.height = A; }
    el.addEventListener('click', aoClicar);
    el.addEventListener('input', aoMudar);
    el.addEventListener('change', aoMudar);
    S.area.addEventListener('pointerdown', aoDescer);
    S.area.addEventListener('pointermove', aoMover);
    S.area.addEventListener('pointerup', aoSubir);
    S.area.addEventListener('pointercancel', aoSubir);
    S.area.addEventListener('pointerleave', () => { if (S && !S.arrasto) S.cursor.style.display = 'none'; });
    S.area.addEventListener('wheel', aoRoda, { passive: false });
    S.area.addEventListener('contextmenu', e => e.preventDefault());
    window.addEventListener('keydown', aoTecla, true);
    window.addEventListener('keyup', aoSoltarTecla, true);
    window.addEventListener('resize', aoRedimensionar);
    ferramenta('varinha');
    try { el.focus({ preventScroll: true }); } catch (e) { /* nada */ }
  }

  function fechar(guardou, url) {
    if (!S) return;
    const s = S; S = null;
    window.removeEventListener('keydown', aoTecla, true);
    window.removeEventListener('keyup', aoSoltarTecla, true);
    window.removeEventListener('resize', aoRedimensionar);
    if (s.el && s.el.parentNode) s.el.parentNode.removeChild(s.el);
    document.body.classList.remove('rc-aberto');
    try { if (s.foco && s.foco.focus && document.contains(s.foco)) s.foco.focus({ preventScroll: true }); } catch (e) { /* nada */ }
    if (guardou && url) {
      originais.set(url, { px: s.px, W: s.W, H: s.H, mask: s.mask.slice(), suave: s.suave, aparar: s.aparar, enq: s.enq ? Object.assign({}, s.enq) : null });
      while (originais.size > 12) originais.delete(originais.keys().next().value);
      try { s.cb(url); } catch (e) { console.error(e); }
    } else if (s.op.aoCancelar) { try { s.op.aoCancelar(); } catch (e) { console.error(e); } }
  }

  /* ---------- tela ---------- */
  function pintar(x0, y0, x1, y1) {
    const { W, H, px, mask, vis } = S, d = vis.data, fant = S.fantasma;
    x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(W - 1, Math.ceil(x1)); y1 = Math.min(H - 1, Math.ceil(y1));
    if (x1 < x0 || y1 < y0) return;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * W + x, k = i * 4, a = mask[i];
      if (fant && a < 128) { d[k] = (px[k] >> 1) + 110; d[k + 1] = px[k + 1] * 0.3; d[k + 2] = px[k + 2] * 0.3; d[k + 3] = 120; }
      else { d[k] = px[k]; d[k + 1] = px[k + 1]; d[k + 2] = px[k + 2]; d[k + 3] = a; }
    }
    S.ctx.putImageData(vis, 0, 0, x0, y0, x1 - x0 + 1, y1 - y0 + 1);
  }
  const pintarTudo = () => pintar(0, 0, S.W - 1, S.H - 1);
  function saida(nome, txt) { const o = S.el.querySelector(`[data-rc-o="${nome}"]`); if (o) o.textContent = txt; }
  function dica(t) { S.dica.textContent = t || ''; }

  function aplicarZoom() {
    const w = Math.max(1, Math.round(S.W * S.z)), h = Math.max(1, Math.round(S.H * S.z));
    S.palco.style.width = w + 'px'; S.palco.style.height = h + 'px';
    S.cv.classList.toggle('pixel', S.z >= 3);
    saida('zoom', Math.round(S.z * 100) + '%');
    if (S.arrasto && S.arrasto.tipo === 'laco') desenharLaco();
  }
  function zoom(z, cx, cy) {
    z = limitar(z, 0.05, 12);
    const ar = S.area.getBoundingClientRect(), r = S.cv.getBoundingClientRect();
    if (cx == null) { cx = ar.left + ar.width / 2; cy = ar.top + ar.height / 2; }
    const ix = (cx - r.left) / S.z, iy = (cy - r.top) / S.z;
    S.z = z; aplicarZoom();
    const r2 = S.cv.getBoundingClientRect();
    S.area.scrollLeft += r2.left + ix * z - cx; S.area.scrollTop += r2.top + iy * z - cy;
  }
  function caber() {
    const ar = S.area.getBoundingClientRect();
    S.z = limitar(Math.min((ar.width - 28) / S.W, (ar.height - 28) / S.H), 0.05, 4);
    aplicarZoom();
  }
  function ponto(e) { const r = S.cv.getBoundingClientRect(); return [(e.clientX - r.left) * S.W / r.width, (e.clientY - r.top) * S.H / r.height]; }

  function ferramenta(f) {
    S.ferr = f;
    S.el.querySelectorAll('[data-rc-f]').forEach(b => { const on = b.dataset.rcF === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    S.el.querySelectorAll('[data-rc-so]').forEach(g => { g.hidden = !g.dataset.rcSo.split(' ').includes(f); });
    S.area.dataset.ferr = f;
    S.cursor.style.display = 'none';
    if (S.etapa === 1) dica(DICAS[f]);
  }
  function mudarVista(v) {
    S.vista = v;
    S.el.querySelectorAll('[data-rc-v]').forEach(b => { const on = b.dataset.rcV === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    for (const alvo of [S.palco, S.moldura]) { alvo.className = alvo.className.replace(/\brc-v-\w+/g, '').trim() + ' rc-v-' + v; }
  }

  /* ---------- máscara e histórico ---------- */
  function empilhar() { S.hist.push(S.mask.slice()); if (S.hist.length > HIST) S.hist.shift(); S.refazer.length = 0; S.versao++; S.mexeu = true; S.escAvisado = false; }
  function desfazer() { if (!S.hist.length) return dica('Nada para desfazer.'); S.refazer.push(S.mask); S.mask = S.hist.pop(); S.versao++; pintarTudo(); }
  function refazer() { if (!S.refazer.length) return dica('Nada para refazer.'); S.hist.push(S.mask); S.mask = S.refazer.pop(); S.versao++; pintarTudo(); }
  function aplicarSel(sel, val, fora) {
    let n = 0; for (let i = 0; i < sel.length; i++) if (fora ? !sel[i] : sel[i]) n++;
    if (!n) return dica('Nada foi pego aí.');
    empilhar();
    const m = S.mask; for (let i = 0; i < sel.length; i++) if (fora ? !sel[i] : sel[i]) m[i] = val;
    pintarTudo();
    const pct = Math.round(100 * n / sel.length);
    dica(val ? `Voltou ${pct}% da imagem.` : `Saiu ${pct}% da imagem. Desfazer: Ctrl+Z.`);
  }
  function carimbar(xa, ya, xb, yb, val) {
    const r = S.pin / 2, dist = Math.hypot(xb - xa, yb - ya), passos = Math.max(1, Math.ceil(dist / Math.max(1, r / 3)));
    let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
    for (let i = 0; i <= passos; i++) {
      const t = i / passos, c = pincel(S.mask, S.W, S.H, xa + (xb - xa) * t, ya + (yb - ya) * t, r, val);
      if (c[0] < bx0) bx0 = c[0]; if (c[1] < by0) by0 = c[1]; if (c[2] > bx1) bx1 = c[2]; if (c[3] > by1) by1 = c[3];
    }
    pintar(bx0, by0, bx1, by1);
  }
  function desenharLaco() {
    const c = S.lctx, pts = S.arrasto && S.arrasto.pts; c.clearRect(0, 0, S.W, S.H);
    if (!pts || pts.length < 2) return;
    const tra = () => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); };
    const w = 1 / S.z;
    tra(); c.fillStyle = S.lacoModo === 'dentro' ? 'rgba(160,20,20,0.18)' : 'rgba(201,162,95,0.14)'; c.fill();
    c.setLineDash([]); c.lineWidth = 3.2 * w; c.strokeStyle = 'rgba(0,0,0,0.9)'; tra(); c.stroke();
    c.setLineDash([6 * w, 4 * w]); c.lineWidth = 1.6 * w; c.strokeStyle = '#f2e6c8'; tra(); c.stroke();
  }
  function atualizarCursor(e) {
    const pin = S.etapa === 1 && (S.ferr === 'borracha' || S.ferr === 'volta') && !S.espaco;
    if (!pin) { S.cursor.style.display = 'none'; return; }
    const r = S.cv.getBoundingClientRect(), d = S.pin * S.z;
    S.cursor.style.display = 'block'; S.cursor.style.width = S.cursor.style.height = d + 'px';
    S.cursor.style.left = (e.clientX - r.left - d / 2) + 'px'; S.cursor.style.top = (e.clientY - r.top - d / 2) + 'px';
  }

  /* ---------- ponteiro ---------- */
  function aoDescer(e) {
    if (!S) return;
    if (e.target === S.area && (e.offsetX > S.area.clientWidth || e.offsetY > S.area.clientHeight)) return; /* barra de rolagem */
    if (S.etapa === 2) { if (e.button !== 0) return; S.area.setPointerCapture(e.pointerId); S.arrasto = { tipo: 'mover', x: e.clientX, y: e.clientY }; return; }
    if (e.button === 1 || e.button === 2 || S.ferr === 'mao' || S.espaco) {
      S.area.setPointerCapture(e.pointerId);
      S.arrasto = { tipo: 'pan', x: e.clientX, y: e.clientY, sl: S.area.scrollLeft, st: S.area.scrollTop }; S.area.classList.add('pegando'); return;
    }
    if (e.button !== 0) return;
    const [x, y] = ponto(e);
    if (S.ferr === 'varinha') {
      if (x < 0 || y < 0 || x >= S.W || y >= S.H) return;
      const val = e.altKey ? 255 : 0;
      aplicarSel(varinha(S.px, S.W, S.H, x, y, S.tol, S.contiguo), val);
      return;
    }
    S.area.setPointerCapture(e.pointerId);
    if (S.ferr === 'laco') { S.arrasto = { tipo: 'laco', pts: [[x, y]] }; return; }
    const val = S.ferr === 'borracha' ? 0 : 255;
    empilhar(); S.arrasto = { tipo: 'pincel', val, ult: [x, y] }; carimbar(x, y, x, y, val);
  }
  function aoMover(e) {
    if (!S) return;
    atualizarCursor(e);
    const a = S.arrasto; if (!a) return;
    if (a.tipo === 'pan') { S.area.scrollLeft = a.sl - (e.clientX - a.x); S.area.scrollTop = a.st - (e.clientY - a.y); return; }
    if (a.tipo === 'mover') {
      const k = S.saida.larg / S.qcv.getBoundingClientRect().width;
      S.enq.ox += (e.clientX - a.x) * k; S.enq.oy += (e.clientY - a.y) * k; a.x = e.clientX; a.y = e.clientY; redesenharQuadro(); return;
    }
    const [x, y] = ponto(e);
    if (a.tipo === 'laco') { const u = a.pts[a.pts.length - 1]; if (Math.hypot(x - u[0], y - u[1]) * S.z >= 3) { a.pts.push([limitar(x, -1, S.W + 1), limitar(y, -1, S.H + 1)]); desenharLaco(); } return; }
    if (a.tipo === 'pincel') { carimbar(a.ult[0], a.ult[1], x, y, a.val); a.ult = [x, y]; }
  }
  function aoSubir(e) {
    if (!S) return;
    const a = S.arrasto; S.arrasto = null; S.area.classList.remove('pegando');
    try { S.area.releasePointerCapture(e.pointerId); } catch (er) { /* nada */ }
    if (!a) return;
    if (a.tipo === 'laco') {
      S.lctx.clearRect(0, 0, S.W, S.H);
      if (a.pts.length < 3) return dica('O laço precisa de um contorno: segure e arraste.');
      const sel = poligono(a.pts, S.W, S.H);
      aplicarSel(sel, 0, S.lacoModo === 'fora');
    }
    if (a.tipo === 'mover') sincronizarEscala();
  }
  function aoRoda(e) {
    if (!S) return;
    if (S.etapa === 2) {
      e.preventDefault();
      const r = S.qcv.getBoundingClientRect(), k = S.saida.larg / r.width, cx = (e.clientX - r.left) * k, cy = (e.clientY - r.top) * k;
      escalarEm(S.enq.s * Math.exp(-e.deltaY * 0.0015), cx, cy); return;
    }
    if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoom(S.z * Math.exp(-e.deltaY * 0.0025), e.clientX, e.clientY); }
  }
  function aoRedimensionar() { if (S && S.etapa === 2) medirQuadro(); }

  /* ---------- teclado (o jogo não ouve nada enquanto o editor está aberto) ---------- */
  function aoTecla(e) {
    if (!S) return;
    e.stopPropagation();
    const k = e.key, ctrl = e.ctrlKey || e.metaKey, emCampo = e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'range' && e.target.type !== 'checkbox';
    if (k === 'Escape') {
      e.preventDefault();
      if (S.arrasto && S.arrasto.tipo === 'laco') { S.arrasto = null; S.lctx.clearRect(0, 0, S.W, S.H); return dica('Laço desfeito.'); }
      if (S.mexeu && !S.escAvisado) { S.escAvisado = true; return dica('Esc de novo fecha sem guardar.'); }
      return fechar(false);
    }
    if (emCampo) return;
    if (ctrl && (k === 'z' || k === 'Z')) { e.preventDefault(); return e.shiftKey ? refazer() : desfazer(); }
    if (ctrl && (k === 'y' || k === 'Y')) { e.preventDefault(); return refazer(); }
    if (ctrl || e.altKey) return;
    if (k === ' ') { e.preventDefault(); if (!S.espaco) { S.espaco = true; S.area.classList.add('mao'); } return; }
    if (k === 'Enter' && !(e.target && e.target.tagName === 'BUTTON')) { e.preventDefault(); return S.etapa === 1 ? irEtapa(2) : guardar(); }
    if (S.etapa !== 1) return;
    const atalho = { v: 'varinha', l: 'laco', e: 'borracha', p: 'volta', m: 'mao' }[k.toLowerCase()];
    if (atalho) { e.preventDefault(); return ferramenta(atalho); }
    if (k === '[' || k === ']') { e.preventDefault(); S.pin = limitar(Math.round(S.pin * (k === ']' ? 1.25 : 0.8)) + (k === ']' ? 1 : 0), 1, 200); sincronizar('pin', S.pin); return; }
    if (k === '+' || k === '=') { e.preventDefault(); return zoom(S.z * 1.25); }
    if (k === '-' || k === '_') { e.preventDefault(); return zoom(S.z / 1.25); }
    if (k === '0') { e.preventDefault(); return caber(); }
  }
  function aoSoltarTecla(e) { if (!S) return; e.stopPropagation(); if (e.key === ' ') { S.espaco = false; S.area.classList.remove('mao'); } }
  function sincronizar(nome, v) { const r = S.el.querySelector(`[data-rc-r="${nome}"]`); if (r) r.value = v; saida(nome, v); }

  /* ---------- botões e controles ---------- */
  function aoClicar(e) {
    if (!S) return;
    const b = e.target.closest && e.target.closest('button'); if (!b || !S.el.contains(b)) return;
    if (b.dataset.rcF) return ferramenta(b.dataset.rcF);
    if (b.dataset.rcV) return mudarVista(b.dataset.rcV);
    if (b.dataset.rcL) {
      S.lacoModo = b.dataset.rcL;
      S.el.querySelectorAll('[data-rc-l]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      return;
    }
    switch (b.dataset.rc) {
      case 'cancelar': return fechar(false);
      case 'seguir': return irEtapa(2);
      case 'voltar': return irEtapa(1);
      case 'guardar': return guardar();
      case 'desfazer': return desfazer();
      case 'refazer': return refazer();
      case 'inverter': { empilhar(); const m = S.mask; for (let i = 0; i < m.length; i++) m[i] = 255 - m[i]; pintarTudo(); return dica('Invertido: o que ficava saiu, o que saiu ficou.'); }
      case 'recomecar': { if (!temTransp(S.mask)) return dica('A imagem já está inteira.'); empilhar(); S.mask.fill(255); pintarTudo(); return dica('A imagem voltou inteira. Desfazer: Ctrl+Z.'); }
      case 'mais': return zoom(S.z * 1.25);
      case 'menos': return zoom(S.z / 1.25);
      case 'caber': return caber();
      case 'ajustar': S.enq = enquadrar(S.W, S.H, S.saida.larg, S.saida.alt, S.caixa, S.transp); sincronizarEscala(); return redesenharQuadro();
      case 'centrar': { const L = S.saida.larg, A = S.saida.alt, c = S.transp && S.caixa ? S.caixa : { x0: 0, y0: 0, x1: S.W - 1, y1: S.H - 1 };
        S.enq.ox = L / 2 - ((c.x0 + c.x1 + 1) / 2) * S.enq.s; S.enq.oy = A / 2 - ((c.y0 + c.y1 + 1) / 2) * S.enq.s; return redesenharQuadro(); }
    }
  }
  function aoMudar(e) {
    if (!S) return;
    const t = e.target, r = t.dataset && t.dataset.rcR, c = t.dataset && t.dataset.rcC;
    if (r) {
      const v = +t.value;
      if (r === 'tol') { S.tol = v; saida('tol', v); }
      else if (r === 'pin') { S.pin = v; saida('pin', v); }
      else if (r === 'escala') { const L = S.saida.larg, A = S.saida.alt; escalarEm(S.enq.base * v / 100, L / 2, A / 2, true); }
      else if ((r === 'suave' || r === 'aparar') && e.type === 'change') { S[r] = v; saida(r, v); construirCorte(); redesenharQuadro(); }
      else if (r === 'suave' || r === 'aparar') saida(r, v);
      return;
    }
    if (e.type !== 'change') return;
    if (c === 'contiguo') S.contiguo = t.checked;
    if (c === 'fantasma') { S.fantasma = t.checked; pintarTudo(); }
  }

  /* ---------- etapa 2: enquadrar ---------- */
  function construirCorte() {
    const { W, H, px } = S;
    S.transp = temTransp(S.mask);
    const alfa = S.transp ? borrar(aparar(S.mask, W, H, S.aparar), W, H, S.suave) : S.mask;
    const cv = S.corte || document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d'), img = c.createImageData(W, H), d = img.data;
    for (let i = 0; i < W * H; i++) { const k = i * 4; d[k] = px[k]; d[k + 1] = px[k + 1]; d[k + 2] = px[k + 2]; d[k + 3] = alfa[i]; }
    c.putImageData(img, 0, 0);
    S.corte = cv; S.caixa = caixa(alfa, W, H, 24);
  }
  function irEtapa(n) {
    if (n === 2) {
      construirCorte();
      if (S.transp && !S.caixa) return dica('Não sobrou nada da imagem. Desfaça ou use o pincel de volta.');
      if (!S.enq || S.enqVersao !== S.versao) { S.enq = enquadrar(S.W, S.H, S.saida.larg, S.saida.alt, S.caixa, S.transp); S.enqVersao = S.versao; }
    }
    S.etapa = n;
    const um = n === 1;
    S.palco.hidden = !um; S.moldura.hidden = um;
    S.el.querySelector('.rc-p1').hidden = !um; S.el.querySelector('.rc-p2').hidden = um;
    S.el.querySelector('[data-rc="seguir"]').hidden = !um; S.el.querySelector('[data-rc="guardar"]').hidden = um; S.el.querySelector('[data-rc="voltar"]').hidden = um;
    S.el.querySelectorAll('[data-rc-etapa]').forEach(li => li.classList.toggle('on', +li.dataset.rcEtapa === n));
    S.el.querySelectorAll('[data-rc-so2="transp"]').forEach(g => { g.hidden = !S.transp; });
    S.area.dataset.etapa = n; S.cursor.style.display = 'none';
    if (um) { ferramenta(S.ferr); return; }
    dica(S.transp ? 'Arraste para mover; a roda do mouse muda o tamanho. Se ficou franja da cor do fundo, aumente "aparar a borda".' : 'O fundo fica (nada foi tirado). Arraste para escolher o pedaço da foto; a roda do mouse muda o tamanho.');
    medirQuadro(); sincronizarEscala(); redesenharQuadro();
  }
  function medirQuadro() {
    const ar = S.area.getBoundingClientRect(), L = S.saida.larg, A = S.saida.alt;
    const k = Math.min((ar.width - 40) / L, (ar.height - 40) / A, 2.2);
    S.moldura.style.width = Math.round(L * k) + 'px'; S.moldura.style.height = Math.round(A * k) + 'px';
  }
  function escalarEm(s, cx, cy, doControle) {
    const e = S.enq; s = limitar(s, e.base * 0.2, e.base * 4);
    const ix = (cx - e.ox) / e.s, iy = (cy - e.oy) / e.s;
    e.s = s; e.ox = cx - ix * s; e.oy = cy - iy * s;
    if (!doControle) sincronizarEscala(); else saida('escala', Math.round(100 * s / e.base) + '%');
    redesenharQuadro();
  }
  function sincronizarEscala() { const p = Math.round(100 * S.enq.s / S.enq.base); sincronizar('escala', p); saida('escala', p + '%'); }
  function desenharEm(c, w, h, fundo) {
    const k = w / S.saida.larg, e = S.enq;
    c.clearRect(0, 0, w, h);
    if (fundo) { c.fillStyle = fundo; c.fillRect(0, 0, w, h); }
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(S.corte, e.ox * k, e.oy * k, S.W * e.s * k, S.H * e.s * k);
  }
  function redesenharQuadro() {
    if (!S || !S.enq) return;
    const L = S.saida.larg, A = S.saida.alt, fundo = S.transp ? null : S.op.fundoCor;
    desenharEm(S.qctx, L, A, fundo);
    const pf = S.pvFicha.getContext('2d'); pf.clearRect(0, 0, S.pvFicha.width, S.pvFicha.height);
    pf.fillStyle = '#0d0b0b'; pf.fillRect(0, 0, S.pvFicha.width, S.pvFicha.height);
    pf.drawImage(S.qcv, 0, 0, S.pvFicha.width, S.pvFicha.height);
    if (S.pvLuta) { const pl = S.pvLuta.getContext('2d'); pl.clearRect(0, 0, L, A); pl.drawImage(S.qcv, 0, 0); }
  }
  function exportar() {
    const L = S.saida.larg, A = S.saida.alt, max = S.op.maxBytes, fundo = S.transp ? null : S.op.fundoCor;
    for (const k of [1, 0.8, 0.64, 0.5, 0.4]) {
      const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(L * k)); c.height = Math.max(1, Math.round(A * k));
      desenharEm(c.getContext('2d'), c.width, c.height, fundo);
      if (!S.transp) { for (const q of [0.86, 0.72, 0.58]) { const u = c.toDataURL('image/jpeg', q); if (bytesDe(u) <= max) return u; } continue; }
      const w = c.toDataURL('image/webp', 0.9);
      if (/^data:image\/webp;/.test(w)) { if (bytesDe(w) <= max) return w; for (const q of [0.8, 0.68, 0.55]) { const u = c.toDataURL('image/webp', q); if (bytesDe(u) <= max) return u; } continue; }
      const u = c.toDataURL('image/png'); if (bytesDe(u) <= max) return u;
    }
    return null;
  }
  function guardar() {
    if (S.etapa !== 2) return irEtapa(2);
    const url = exportar();
    if (!url) return dica('A imagem ficou pesada demais para guardar. Diminua o tamanho ou recorte mais.');
    fechar(true, url);
  }

  /* ---------- estilo (entra na primeira abertura) ---------- */
  let cssFeito = false;
  function css() {
    if (cssFeito || typeof document === 'undefined' || !document.head) return; cssFeito = true;
    const s = document.createElement('style'); s.id = 'recorte_css';
    s.textContent = `
.rc-fundo{position:fixed;inset:0;z-index:25;background:rgba(6,5,5,.9);display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:max(12px,env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px)) max(12px,env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px));outline:none}
.rc-fundo [hidden]{display:none!important}
@media (min-width:901px){body.com-menestrel .rc-fundo{padding-right:236px}body.com-menestrel-esq .rc-fundo{padding-left:236px}}
@media (max-width:900px){body.com-menestrel .rc-fundo,body.com-menestrel-esq .rc-fundo{padding-bottom:262px}body.com-menestrel-cima .rc-fundo{padding-bottom:12px;padding-top:262px}}
body.rc-aberto #trilha_flut,body.rc-aberto #trilha_cred{visibility:hidden}
.rc-janela{box-sizing:border-box;flex:none;width:min(1320px,100%);height:min(940px,100%);display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:var(--painel,#181513);border:1px solid var(--linha,#3b322b);box-shadow:0 24px 70px rgba(0,0,0,.75)}
.rc-topo{display:flex;align-items:center;gap:16px;padding:10px 14px;border-bottom:1px solid var(--linha,#3b322b)}
.rc-tit{color:var(--latao,#c9a25f);letter-spacing:.04em;font-weight:600}
.rc-etapas{display:flex;gap:14px;list-style:none;margin:0 auto 0 0;padding:0;font-size:12px}
.rc-etapas li{opacity:.45}.rc-etapas li.on{opacity:1;color:var(--latao,#c9a25f)}
.rc-x{all:unset;cursor:pointer;width:28px;height:28px;display:grid;place-items:center;border-radius:4px;opacity:.55}
.rc-x:hover,.rc-x:focus-visible{opacity:1;background:rgba(255,255,255,.07)}
.rc-corpo{display:grid;grid-template-columns:minmax(0,1fr) 300px;min-height:0}
.rc-area{position:relative;display:flex;overflow:auto;min-height:0;background:#0b0909;background-image:radial-gradient(ellipse at 50% 40%,rgba(80,60,40,.18),transparent 70%);touch-action:none;overscroll-behavior:contain;cursor:crosshair}
.rc-area[data-ferr="mao"],.rc-area.mao{cursor:grab}.rc-area.pegando{cursor:grabbing}
.rc-area[data-ferr="borracha"],.rc-area[data-ferr="volta"]{cursor:none}
.rc-area[data-etapa="2"]{cursor:move}
.rc-palco,.rc-moldura{position:relative;margin:auto;flex:none;box-shadow:0 0 0 1px rgba(201,162,95,.4),0 12px 36px rgba(0,0,0,.65)}
.rc-palco canvas,.rc-moldura canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.rc-tela.pixel{image-rendering:pixelated}
.rc-laco{pointer-events:none}
.rc-cursor{position:absolute;pointer-events:none;border-radius:50%;border:1px solid #f4ead2;box-shadow:0 0 0 1px rgba(0,0,0,.85),inset 0 0 0 1px rgba(0,0,0,.6);display:none}
.rc-v-xadrez{background-color:#2b2725;background-image:linear-gradient(45deg,#403a37 25%,transparent 25%,transparent 75%,#403a37 75%),linear-gradient(45deg,#403a37 25%,transparent 25%,transparent 75%,#403a37 75%);background-size:18px 18px;background-position:0 0,9px 9px}
.rc-v-escuro{background:#070606}.rc-v-claro{background:#ece5d6}.rc-v-sangue{background:#5a1010}
.rc-lado{overflow:auto;padding:12px 14px;border-left:1px solid var(--linha,#3b322b);display:grid;gap:14px;align-content:start;font-size:13px}
.rc-lado section{display:grid;gap:14px}
.rc-grupo{display:grid;gap:7px}
.rc-rot{font-size:11px;text-transform:uppercase;letter-spacing:.09em;opacity:.6}
.rc-ferr{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.rc-par{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.rc-lado button{padding:5px 9px;font-size:12px;min-height:0}
.rc-lado button.on{border-color:var(--latao,#c9a25f);color:var(--latao,#c9a25f);background:rgba(201,162,95,.13)}
.rc-lado label{display:grid;gap:4px}
.rc-lado label>span{display:flex;justify-content:space-between}
.rc-lado output{opacity:.8;font-variant-numeric:tabular-nums}
.rc-lado input[type=range]{width:100%;accent-color:var(--latao,#c9a25f)}
.rc-lado label.rc-chk{display:flex;gap:8px;align-items:center;cursor:pointer;justify-content:flex-start}
.rc-lado .rc-chk input{width:auto;flex:none;margin:0}
.rc-zoom output{min-width:3.4em;text-align:center}
.rc-dica{margin:0;opacity:.75;line-height:1.45;min-height:3em}
.rc-previas{display:flex;gap:14px;align-items:flex-end;flex-wrap:wrap}
.rc-previas figure{margin:0;display:grid;gap:5px;justify-items:center;font-size:11px;opacity:.85}
.rc-pv-ficha{border:1px solid var(--latao,#c9a25f);background:#0d0b0b;overflow:hidden}
.rc-pv-ficha canvas{width:100%;height:100%;display:block}
.rc-pv-luta{width:150px;height:170px;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;border:1px solid var(--linha,#3b322b);background:linear-gradient(180deg,#120e0d 0%,#2a1f19 58%,#3b2b1f 60%,#140f0c 100%)}
.rc-pv-luta canvas{height:86%;width:auto;margin-bottom:6%;filter:drop-shadow(0 9px 7px rgba(0,0,0,.8)) sepia(.18)}
.rc-pe{display:flex;gap:10px;align-items:center;padding:10px 14px;border-top:1px solid var(--linha,#3b322b)}
.rc-esp{flex:1}
@media (max-width:820px){.rc-corpo{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) minmax(0,1fr)}.rc-lado{border-left:0;border-top:1px solid var(--linha,#3b322b)}}
@media (max-width:520px){.rc-etapas{display:none}.rc-topo,.rc-pe{padding:8px 10px}.rc-tit{font-size:.95em}}
`;
    document.head.appendChild(s);
  }

  return {
    abrir, pode, fechar: () => fechar(false), aberto: () => !!S,
    original: url => originais.get(url) || null,
    _algo: { varinha, poligono, pincel, aparar, borrar, caixa, temTransp, enquadrar, distCor, limiar, bytesDe },
    _estado: () => S
  };
})();

/* ---------- a imagem do herói passa pelo editor ---------- */
(function () {
  if (typeof IMAGEM === 'undefined') return;
  const lerDireto = IMAGEM.ler;
  IMAGEM.lerDireto = lerDireto;
  /* png/webp = recortada (tem transparência); jpeg = foto com fundo */
  IMAGEM.recortada = url => /^data:image\/(png|webp);/.test(String(url || ''));
  IMAGEM.ler = function (arquivo, cb, op) {
    if (!RECORTE.pode()) return lerDireto.call(IMAGEM, arquivo, cb);
    if (!arquivo || !/^image\//.test(arquivo.type || '')) { if (typeof UI !== 'undefined') UI.toast('Escolha um arquivo de imagem.', 'mau'); return; }
    RECORTE.abrir(Object.assign({ arquivo, titulo: 'Imagem do herói — tirar o fundo' }, op || {}), cb);
  };
  const espelho = () => typeof REDE_MESA !== 'undefined' && REDE_MESA.papel && REDE_MESA.papel() === 'espelho';
  const podeAqui = alvo => alvo === 'novo' || !espelho() || (typeof REDE_MESA !== 'undefined' && typeof REDE_MESA.enviarImagemHeroi === 'function');
  const campo = IMAGEM.campo;
  IMAGEM.campo = function (h, alvo) {
    let html = campo.call(IMAGEM, h, alvo);
    if (h && h.imagem && RECORTE.pode() && podeAqui(alvo)) {
      const t = IMAGEM.recortada(h.imagem) ? 'Retocar o recorte' : 'Recortar o fundo';
      html = html.replace('</label>', `</label><button type="button" class="sec" data-rc-recortar="${U.esc(alvo)}" title="Abre a imagem para tirar ou retocar o fundo à mão">${t}</button>`);
    }
    return html.replace('Fica só neste save.', 'Ao escolher, você tira o fundo à mão (ou deixa como está). Fica só neste save.');
  };
  function heroiDe(alvo) { return alvo === 'novo' ? (typeof CRI !== 'undefined' && CRI.st && CRI.st.h) : (typeof H !== 'undefined' && H.porId(alvo)); }
  function aplicar(alvo, url) {
    const h = heroiDe(alvo); if (!h) return;
    if (alvo !== 'novo' && espelho()) {
      const ok = REDE_MESA.enviarImagemHeroi && REDE_MESA.enviarImagemHeroi(alvo, url);
      if (!ok) UI.toast('A imagem não foi para a mesa. Tente de novo.', 'mau');
      return;
    }
    h.imagem = url;
    if (alvo !== 'novo' && typeof Salvar !== 'undefined') Salvar.gravar();
    UI.render();
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('click', ev => {
      const b = ev.target && ev.target.closest && ev.target.closest('[data-rc-recortar]'); if (!b) return;
      ev.preventDefault(); ev.stopPropagation();
      const alvo = b.dataset.rcRecortar, h = heroiDe(alvo);
      if (!h || !h.imagem) return;
      RECORTE.abrir({ src: h.imagem, titulo: `Recortar o fundo — ${h.nome || 'herói'}` }, url => aplicar(alvo, url));
    }, true);
  }
})();
